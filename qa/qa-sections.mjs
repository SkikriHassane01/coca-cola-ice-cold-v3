import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
const PORT=4193,URL=`http://127.0.0.1:${PORT}/`;
const prev=spawn('npx',['vite','preview','--outDir',process.env.QA_DIST||'dist','--host','127.0.0.1','--port',String(PORT),'--strictPort'],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,3500));
const b=await chromium.launch({executablePath:'/home/hassane/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome',headless:true,args:['--no-sandbox']});
const res={};
for(const [n,w,h] of [['1440x900',1440,900],['1366x768',1366,768],['1280x720',1280,720]]){
  const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage();
  await p.goto(URL,{waitUntil:'load'});await p.waitForTimeout(1500);
  const secs=await p.evaluate(()=>['hero','craft-wipe','showcase','moments','locator','footer'].map(id=>{const e=document.getElementById(id);const r=e.getBoundingClientRect();return [id,Math.round(r.top+scrollY),Math.round(r.height)]}));
  res[n]=secs;
  for(const [id,top,hh] of secs){ if(id==='hero'||id==='footer')continue;
    for(const f of [0.0,0.5]){ const y=Math.max(0,top+Math.round((hh-h)*f)-(f===0?0:0)); 
      await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(1200);
      await p.screenshot({path:`qa/shots/sec-${n}-${id}-${f===0?'top':'mid'}.png`});}
  }
}
console.log(JSON.stringify(res));
await b.close();prev.kill();
