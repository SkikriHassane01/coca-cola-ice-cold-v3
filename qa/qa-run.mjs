import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const PORT = 4192, URL = `http://127.0.0.1:${PORT}/`;
const CHROME = '/home/hassane/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome';
const prev = spawn('npx', ['vite','preview','--outDir',process.env.QA_DIST||'dist','--host','127.0.0.1','--port',String(PORT),'--strictPort'],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,3500));
const browser = await chromium.launch({executablePath:CHROME,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const VPS=[['1440x900',1440,900,false,false],['1366x768',1366,768,false,false],['1280x720',1280,720,false,false],['390x844',390,844,true,false],['reduced-1440x900',1440,900,false,true]];
const out={};
for (const [name,w,h,mobile,reduced] of VPS){
  const ctx = await browser.newContext({viewport:{width:w,height:h},hasTouch:mobile,isMobile:mobile,reducedMotion:reduced?'reduce':'no-preference'});
  const page = await ctx.newPage();
  const errs=[], failed=[];
  page.on('console',m=>{if(['error','warning'].includes(m.type()))errs.push(m.text())});
  page.on('pageerror',e=>errs.push(e.message));
  page.on('requestfailed',r=>{if(!r.url().startsWith('blob:'))failed.push(r.url())});
  await page.goto(URL,{waitUntil:'load'}); await page.waitForTimeout(1800);
  const maxY = await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
  const r={maxY,steps:{}};
  for (const p of [0,25,50,75,100]){
    await page.evaluate(y=>window.scrollTo(0,y),Math.round(maxY*p/100));
    await page.waitForTimeout(1300);
    await page.screenshot({path:`qa/shots/${name}-${String(p).padStart(3,'0')}.png`});
    r.steps[p]=await page.evaluate(()=>{
      const vw=innerWidth,vh=innerHeight;
      const rail=document.querySelector('#chapter-rail')?.getBoundingClientRect();
      const rv=rail&&getComputedStyle(document.querySelector('#chapter-rail')).display!=='none'&&rail.width>0;
      const hits=[];
      if(rv){
        for(const el of document.querySelectorAll('h1,h2,h3,p,.cc-btn,button,a.cc-btn,canvas,img,.showcase-plate,input,label')){
          if(el.closest('#chapter-rail'))continue;
          const b=el.getBoundingClientRect(); if(!b.width||!b.height)continue;
          const cs=getComputedStyle(el); if(cs.visibility==='hidden'||+cs.opacity<0.05)continue;
          if(b.right>rail.left&&b.left<rail.right&&b.bottom>rail.top&&b.top<rail.bottom&&b.bottom>0&&b.top<vh) hits.push((el.className||el.tagName).toString().slice(0,40)+' '+(el.textContent||'').trim().slice(0,25));
        }
      }
      const clipped=[...document.querySelectorAll('.cc-btn')].filter(e=>{const b=e.getBoundingClientRect();const cs=getComputedStyle(e);return b.width&&cs.visibility!=='hidden'&&+cs.opacity>0.5&&b.top<vh&&b.bottom>0&&(b.right>vw+1||b.left<-1)}).map(e=>e.textContent.trim());
      const clippedV=[...document.querySelectorAll('.cc-btn')].filter(e=>{const b=e.getBoundingClientRect();const cs=getComputedStyle(e);return b.width&&cs.visibility!=='hidden'&&+cs.opacity>0.5&&b.top<vh&&b.bottom>vh+1&&b.top>0&&!e.closest('[hidden]')}).map(e=>e.textContent.trim()+'@'+Math.round(e.getBoundingClientRect().bottom));
      return {scrollY:Math.round(scrollY),overflowX:document.documentElement.scrollWidth>vw,railHits:hits.slice(0,6),btnClippedX:clipped,btnCutAtBottom:clippedV,
        brokenImgs:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src.split('/').pop()),
        videoT:+(document.getElementById('hero-video')?.currentTime||0).toFixed(2),
        heroState:document.getElementById('hero')?.className};
    });
  }
  r.h1=await page.evaluate(()=>{scrollTo(0,0);const e=document.querySelector('h1').getBoundingClientRect();return [Math.round(e.top),Math.round(e.bottom),+getComputedStyle(document.querySelector('h1')).opacity]});
  r.errs=errs; r.failed=failed;
  out[name]=r; await ctx.close();
}
fs.writeFileSync('qa/qa-metrics.json',JSON.stringify(out,null,1));
await browser.close(); prev.kill();
console.log(JSON.stringify(out,null,1));
