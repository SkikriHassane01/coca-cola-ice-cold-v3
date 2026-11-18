/**
 * ScrollScrubEngine — scroll position -> video time, smooth and self-healing.
 * Adapted from scroll-landing/references/scrub-engine.js with V3 deferred idle/intent loading
 * so hero video never blocks first paint.
 */

export const STATIC_GATES = [
  '(max-width: 720px)',
  '(orientation: portrait) and (max-width: 1024px)',
  '(orientation: portrait) and (pointer: coarse)',
  '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
  '(prefers-reduced-motion: reduce)',
];

const RING_CIRCUMFERENCE = 126;

const clamp01 = (n) => (n < 0 ? 0 : n > 1 ? 1 : n);

/**
 * Eased visibility for a caption band [a, b] in progress units.
 * Ramps are capped at 0.02 of progress.
 */
export function band(progress, [a, b], maxRamp = 0.02) {
  const ramp = Math.min(maxRamp, (b - a) / 3);
  if (progress <= a || progress >= b) return 0;
  const up = clamp01((progress - a) / ramp);
  const down = clamp01((b - progress) / ramp);
  const t = Math.min(up, down);
  return t * t * (3 - 2 * t);
}

export class ScrollScrubEngine {
  constructor(o) {
    this.video = o.video;
    this.hero = o.hero;
    this.stage = o.stage || o.hero;
    this.src = o.src;
    // Optional small first tier: scrubbing starts on it, the full-quality `src` is swapped in later.
    this.srcLite = o.srcLite || '';
    this.bytesLite = o.bytesLite || 0;
    this.upgradeBlocked = o.upgradeBlocked || (() => false);
    this.tier = this.srcLite ? 'lite' : 'hd';
    this.poster = o.poster || '';
    this.bytes = o.bytes || 0;
    this.ring = o.ring || null;
    this.gates = o.gates || STATIC_GATES;
    this.k = o.smoothing ?? 0.16;
    this.blocked = o.blocked || (() => false);
    this.deferUntilIdle = o.deferUntilIdle ?? false;
    this.idleDelayMs = o.idleDelayMs ?? 1200;
    this.seekTimeoutMs = o.seekTimeoutMs ?? 400;
    this.stallMs = o.stallMs ?? 20000;
    this.onProgress = o.onProgress || null;
    this.onState = o.onState || null;
    this.onTier = o.onTier || null;

    this.target = 0;
    this.shown = 0;
    this.state = 'idle';

    this._raf = null;
    this._lastTick = 0;
    this._onScreen = true;
    this._armed = false;
    this._loadStarted = false;
    this._fetchTriggered = false;
    this._busy = false;
    this._busyTimer = null;
    this._idleHandle = null;
    this._deferTimer = null;
    this._intentCleanup = null;
    this._wanted = 0;
    this._lastReported = -1;
    this._objectUrl = null;
    this._upgradeStarted = false;
    this._upgradeTimer = null;
    this._abort = null;
    this._mqls = [];
    this._io = null;

    this._onScroll = this._onScroll.bind(this);
    this._tick = this._tick.bind(this);
    this._applyMode = this._applyMode.bind(this);
    this._onSeeked = this._onSeeked.bind(this);
    this._onVideoError = this._onVideoError.bind(this);
  }

  get idle() {
    return this._raf === null && !this._busy;
  }

  start() {
    this._mqls = this.gates.map((q) => matchMedia(q));
    this._mqls.forEach((m) => m.addEventListener('change', this._applyMode));
    this.video.addEventListener('seeked', this._onSeeked);
    this.video.addEventListener('error', this._onVideoError);
    this._io = new IntersectionObserver(([e]) => {
      this._onScreen = e.isIntersecting;
      this.target = this._heroProgress();
      this._kick();
    });
    this._io.observe(this.hero);
    this._applyMode();
  }

  destroy() {
    this._disarm();
    this._clearDefer();
    this._mqls.forEach((m) => m.removeEventListener('change', this._applyMode));
    this.video.removeEventListener('seeked', this._onSeeked);
    this.video.removeEventListener('error', this._onVideoError);
    if (this._io) this._io.disconnect();
    if (this._abort) this._abort.abort();
    if (this._objectUrl) URL.revokeObjectURL(this._objectUrl);
    clearTimeout(this._busyTimer);
    clearTimeout(this._upgradeTimer);
  }

  _onVideoError() {
    if (this._loadStarted && this.state === 'ready') this._release();
  }

  _applyMode() {
    if (this.blocked() || this.gates.some((q) => matchMedia(q).matches)) {
      this._disarm();
      this._clearDefer();
      this._setState('static');
    } else {
      this._arm();
    }
  }

  _arm() {
    if (this._armed) return;
    this._armed = true;
    addEventListener('scroll', this._onScroll, { passive: true });
    addEventListener('resize', this._onScroll, { passive: true });
    if (this.state === 'ready') this._setState('ready');
    else if (this.state !== 'failed') this._load();
    this.target = this._heroProgress();
    this._kick();
  }

  _disarm() {
    if (!this._armed) return;
    this._armed = false;
    removeEventListener('scroll', this._onScroll);
    removeEventListener('resize', this._onScroll);
    if (this._raf !== null) cancelAnimationFrame(this._raf);
    this._raf = null;
    this._lastTick = 0;
  }

  _clearDefer() {
    if (this._idleHandle !== null && typeof cancelIdleCallback === 'function') {
      cancelIdleCallback(this._idleHandle);
      this._idleHandle = null;
    }
    if (this._deferTimer !== null) {
      clearTimeout(this._deferTimer);
      this._deferTimer = null;
    }
    if (this._intentCleanup) {
      this._intentCleanup();
      this._intentCleanup = null;
    }
  }

  _load() {
    if (this._loadStarted) {
      if (this.state !== 'failed') this._setState(this.video.src ? 'ready' : 'loading');
      return;
    }
    this._loadStarted = true;
    this._setState('loading');
    if (this.poster) this.video.poster = this.poster;

    let intentFired = false;
    let posterDone = false;

    const startFetch = () => {
      if (this._fetchTriggered || !this._armed) return;
      this._fetchTriggered = true;
      this._clearDefer();
      this._fetchBlob().catch(() => this._fail());
    };

    const armDeferred = () => {
      if (!this.deferUntilIdle || intentFired) {
        startFetch();
        return;
      }
      const armIdle = () => {
        if (intentFired) {
          startFetch();
          return;
        }
        const scheduleIdle = () => {
          this._deferTimer = setTimeout(() => {
            if (intentFired) {
              startFetch();
              return;
            }
            if (typeof requestIdleCallback === 'function') {
              this._idleHandle = requestIdleCallback(() => startFetch(), { timeout: this.idleDelayMs });
            } else {
              startFetch();
            }
          }, 900);
        };
        if (typeof document !== 'undefined' && document.readyState !== 'complete') {
          addEventListener('load', scheduleIdle, { once: true });
        } else {
          scheduleIdle();
        }
      };

      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => requestAnimationFrame(armIdle));
      } else {
        this._deferTimer = setTimeout(armIdle, 16);
      }
    };

    if (this.deferUntilIdle) {
      const wake = () => {
        intentFired = true;
        if (posterDone) startFetch();
      };
      const events = ['scroll', 'wheel', 'touchstart', 'pointerdown'];
      events.forEach((ev) => addEventListener(ev, wake, { passive: true, once: true }));
      this._intentCleanup = () => {
        events.forEach((ev) => removeEventListener(ev, wake));
      };
    }

    if (this.poster) {
      let settled = false;
      const onPosterReady = () => {
        if (settled) return;
        settled = true;
        posterDone = true;
        armDeferred();
      };
      const img = new Image();
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(onPosterReady, onPosterReady);
        } else {
          onPosterReady();
        }
      };
      img.onerror = onPosterReady;
      img.src = this.poster;
      setTimeout(onPosterReady, 4000);
    } else {
      posterDone = true;
      armDeferred();
    }
  }

  /** Download one file as a Blob; the progress ring follows it when `ring` is true. */
  async _download(url, expectedBytes, ring) {
    this._abort = new AbortController();
    let dog = setTimeout(() => this._abort.abort(), this.stallMs);
    const res = await fetch(url, { priority: 'low', signal: this._abort.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const total = Number(res.headers.get('Content-Length')) || expectedBytes;
    let blob;
    if (res.body && total) {
      const reader = res.body.getReader();
      const chunks = [];
      let got = 0;
      let lastRing = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        clearTimeout(dog);
        dog = setTimeout(() => this._abort.abort(), this.stallMs);
        chunks.push(value);
        got += value.length;
        const now = performance.now();
        if (ring && now - lastRing > 100) {
          lastRing = now;
          this._setRing(Math.min(1, got / total));
        }
      }
      blob = new Blob(chunks, { type: 'video/mp4' });
    } else {
      blob = await res.blob();
    }
    clearTimeout(dog);
    if (ring) this._setRing(1);
    return blob;
  }

  async _fetchBlob() {
    const first = this.srcLite || this.src;
    const blob = await this._download(first, this.srcLite ? this.bytesLite : this.bytes, true);

    this._objectUrl = URL.createObjectURL(blob);
    this.video.src = this._objectUrl;
    await new Promise((resolve, reject) => {
      this.video.addEventListener('loadedmetadata', resolve, { once: true });
      this.video.addEventListener('error', () => reject(new Error('decode')), { once: true });
      this.video.load();
    });
    if (!this._armed && this.state === 'static') return;
    this._setState('ready');
    this.target = this._heroProgress();
    this.shown = this.target;
    this._wanted = this.shown * this.video.duration;
    this._requestSeek(this._wanted);
    this._kick();
    if (this.srcLite) this._scheduleUpgrade();
  }

  /** After the lite tier is scrubbing, fetch the full-quality file in the background (never blocks scrubbing). */
  _scheduleUpgrade() {
    if (this._upgradeStarted || this.upgradeBlocked()) return;
    const go = () => this._upgrade().catch(() => {});
    this._upgradeTimer = setTimeout(() => {
      if (typeof requestIdleCallback === 'function') requestIdleCallback(go, { timeout: 2000 });
      else go();
    }, 300);
  }

  async _upgrade() {
    if (this._upgradeStarted || this.tier === 'hd') return;
    this._upgradeStarted = true;
    const blob = await this._download(this.src, this.bytes, false);
    if (this.state !== 'ready' && this.state !== 'loading') return;
    const url = URL.createObjectURL(blob);
    const old = this.video;
    const next = document.createElement('video');
    next.className = old.className;
    next.muted = true;
    next.playsInline = true;
    next.preload = 'auto';
    for (const a of ['aria-hidden', 'tabindex']) {
      if (old.hasAttribute(a)) next.setAttribute(a, old.getAttribute(a));
    }
    next.src = url;
    old.after(next);
    try {
      await new Promise((resolve, reject) => {
        next.addEventListener('loadedmetadata', resolve, { once: true });
        next.addEventListener('error', () => reject(new Error('decode')), { once: true });
        next.load();
      });
      // Show the same frame on the new element before it replaces the old one (no flash, no jump).
      const t = Math.max(0, Math.min(next.duration - 0.001, this._wanted || old.currentTime || 0));
      await new Promise((resolve) => {
        const done = () => resolve();
        next.addEventListener('seeked', done, { once: true });
        setTimeout(done, 1500);
        next.currentTime = t;
      });
    } catch (e) {
      next.remove();
      URL.revokeObjectURL(url);
      throw e;
    }
    old.removeEventListener('seeked', this._onSeeked);
    old.removeEventListener('error', this._onVideoError);
    const id = old.id;
    old.remove();
    old.removeAttribute('src');
    if (id) next.id = id;
    if (this._objectUrl) URL.revokeObjectURL(this._objectUrl);
    this._objectUrl = url;
    this.video = next;
    this.tier = 'hd';
    next.addEventListener('seeked', this._onSeeked);
    next.addEventListener('error', this._onVideoError);
    this._busy = false;
    clearTimeout(this._busyTimer);
    this._requestSeek(this._wanted);
    this._kick();
    if (this.onTier) this.onTier('hd');
  }

  _fail() {
    this._setState('failed');
  }

  _setRing(frac) {
    if (this.ring) {
      this.ring.style.setProperty('--ld', String(Math.round(RING_CIRCUMFERENCE * (1 - frac))));
    }
  }

  _heroProgress() {
    const r = this.hero.getBoundingClientRect();
    const range = r.height - innerHeight;
    return range <= 0 ? 0 : clamp01(-r.top / range);
  }

  _onScroll() {
    const r = this.hero.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) {
      this._onScreen = true;
    }
    if (!this._onScreen) return;
    this.target = this._heroProgress();
    this._kick();
  }

  _kick() {
    if (this._raf === null && this._armed && this.state === 'ready') {
      this._raf = requestAnimationFrame(this._tick);
    }
  }

  _tick(now) {
    const dt = Math.min(100, now - (this._lastTick || now));
    this._lastTick = now;
    this.shown += (this.target - this.shown) * (1 - Math.pow(1 - this.k, dt / 16.667));

    const converged = Math.abs(this.target - this.shown) < 0.0005;
    if (converged) this.shown = this.target;

    this._requestSeek(this.shown * this.video.duration);

    if (this.onProgress && Math.abs(this.shown - this._lastReported) > 0.0005) {
      this._lastReported = this.shown;
      this.onProgress(this.shown);
    }

    if (converged) {
      this._raf = null;
      this._lastTick = 0;
    } else {
      this._raf = requestAnimationFrame(this._tick);
    }
  }

  _requestSeek(t) {
    const d = this.video.duration;
    if (!isFinite(d) || d <= 0) return;
    this._wanted = Math.max(0, Math.min(d - 0.001, t));
    if (this._busy) return;
    if (Math.abs(this.video.currentTime - this._wanted) < 0.02) return;
    this._busy = true;
    this._busyTimer = setTimeout(() => this._release(), this.seekTimeoutMs);
    this.video.currentTime = this._wanted;
  }

  _onSeeked() {
    this._release();
  }

  _release() {
    clearTimeout(this._busyTimer);
    this._busy = false;
    this._requestSeek(this._wanted);
  }

  _setState(s) {
    if (s === this.state) return;
    this.state = s;
    for (const name of ['static', 'loading', 'ready', 'failed']) {
      this.stage.classList.toggle(`scrub-${name}`, name === s);
    }
    if (this.onState) this.onState(s);
  }
}
