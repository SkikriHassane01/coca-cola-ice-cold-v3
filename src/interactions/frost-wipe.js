/**
 * Interactive Condensation Frost-Wipe (WOW-1)
 * Tracks cleared grid cells across pointer/touch strokes and supports
 * full keyboard & reduced-motion accessibility.
 */

export function createFrostCoverageTracker({
  width = 400,
  height = 300,
  cols = 20,
  rows = 14,
  threshold = 0.6,
  onProgress = null,
  onComplete = null,
} = {}) {
  const total = cols * rows;
  const cells = new Uint8Array(total);
  let clearedCount = 0;
  let completed = false;

  function markCell(idx) {
    if (cells[idx] === 0) {
      cells[idx] = 1;
      clearedCount += 1;
    }
  }

  function notify() {
    const ratio = clearedCount / total;
    const pct = Math.min(100, Math.round(ratio * 100));
    if (onProgress) onProgress(pct, completed);
    if (!completed && ratio >= threshold) {
      completed = true;
      if (onComplete) onComplete(pct);
    }
  }

  return {
    paintAt(x, y, radius = 56) {
      if (width <= 0 || height <= 0) return;
      const cellW = width / cols;
      const cellH = height / rows;
      const minCol = Math.max(0, Math.floor((x - radius) / cellW));
      const maxCol = Math.min(cols - 1, Math.floor((x + radius) / cellW));
      const minRow = Math.max(0, Math.floor((y - radius) / cellH));
      const maxRow = Math.min(rows - 1, Math.floor((y + radius) / cellH));
      const rSq = radius * radius;

      for (let row = minRow; row <= maxRow; row++) {
        const cy = (row + 0.5) * cellH;
        for (let col = minCol; col <= maxCol; col++) {
          const cx = (col + 0.5) * cellW;
          const dx = cx - x;
          const dy = cy - y;
          if (dx * dx + dy * dy <= rSq) {
            markCell(row * cols + col);
          }
        }
      }
      notify();
    },

    clearAll() {
      cells.fill(1);
      clearedCount = total;
      const wasCompleted = completed;
      completed = true;
      if (onProgress) onProgress(100, true);
      if (!wasCompleted && onComplete) onComplete(100);
    },

    reset() {
      cells.fill(0);
      clearedCount = 0;
      completed = false;
      if (onProgress) onProgress(0, false);
    },

    percent() {
      return Math.min(100, Math.round((clearedCount / total) * 100));
    },

    isCleared() {
      return completed;
    },
  };
}

export function initFrostWipe({
  stage,
  canvas,
  toggleBtn,
  progressEl,
  statusEl,
  affordanceEl,
  onClearChange = null,
}) {
  if (!stage || !canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reducedMql = matchMedia('(prefers-reduced-motion: reduce)');
  let logicalW = 800;
  let logicalH = 520;
  let drawing = false;
  let lastPt = null;

  const tracker = createFrostCoverageTracker({
    width: logicalW,
    height: logicalH,
    cols: 20,
    rows: 14,
    threshold: 0.6,
    onProgress(pct, done) {
      if (progressEl) progressEl.textContent = `${done ? 100 : pct}% clear`;
    },
    onComplete() {
      applyClearedUI(true);
    },
  });

  function applyClearedUI(cleared) {
    stage.classList.toggle('is-frost-cleared', cleared);
    if (statusEl) {
      statusEl.textContent = cleared ? '37°F Frost Cleared' : '36°F–38°F Frost Layer';
      statusEl.classList.toggle('is-cleared', cleared);
    }
    if (toggleBtn) {
      toggleBtn.textContent = cleared ? 'Reset Frost' : 'Wipe Frost Clean';
      toggleBtn.setAttribute('aria-pressed', String(cleared));
    }
    if (progressEl) {
      progressEl.textContent = cleared ? '100% clear' : '0% clear';
    }
    if (affordanceEl) {
      const coarse = matchMedia('(pointer: coarse)').matches;
      affordanceEl.textContent = coarse ? 'Swipe to clear frost' : 'Drag to clear frost';
    }
    if (onClearChange) onClearChange(cleared);
  }

  function paintFrostCoat() {
    const rect = canvas.getBoundingClientRect();
    logicalW = Math.max(320, Math.round(rect.width || 800));
    logicalH = Math.max(240, Math.round(rect.height || 520));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(logicalW * dpr);
    canvas.height = Math.round(logicalH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, logicalW, logicalH);

    // Opaque-enough frost condensation layer (0.56+ base per V3 direction.md)
    const grad = ctx.createLinearGradient(0, 0, logicalW, logicalH);
    grad.addColorStop(0, 'rgba(200, 232, 250, 0.62)');
    grad.addColorStop(0.5, 'rgba(186, 224, 248, 0.56)');
    grad.addColorStop(1, 'rgba(16, 24, 34, 0.72)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, logicalW, logicalH);

    // Crystalline frost flecks & condensation droplets
    for (let i = 0; i < 240; i++) {
      const x = ((i * 73 + 19) % 1000) * 0.001 * logicalW;
      const y = ((i * 137 + 41) % 1000) * 0.001 * logicalH;
      const r = 1.1 + (i % 6) * 1.05;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 255, 255, 0.44)' : 'rgba(56, 189, 248, 0.34)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function eraseStroke(x, y) {
    const radius = 58;
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const g = ctx.createRadialGradient(x, y, radius * 0.16, x, y, radius);
    g.addColorStop(0, 'rgba(0, 0, 0, 1)');
    g.addColorStop(0.65, 'rgba(0, 0, 0, 0.85)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    tracker.paintAt(x, y, radius);
  }

  function pointerCoords(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / Math.max(1, r.width)) * logicalW,
      y: ((e.clientY - r.top) / Math.max(1, r.height)) * logicalH,
    };
  }

  function onPointerDown(e) {
    if (tracker.isCleared()) return;
    drawing = true;
    canvas.setPointerCapture?.(e.pointerId);
    const pt = pointerCoords(e);
    lastPt = pt;
    eraseStroke(pt.x, pt.y);
  }

  function onPointerMove(e) {
    if (!drawing || tracker.isCleared()) return;
    const pt = pointerCoords(e);
    if (lastPt) {
      const dx = pt.x - lastPt.x;
      const dy = pt.y - lastPt.y;
      const dist = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(dist / 18));
      for (let i = 1; i <= steps; i++) {
        eraseStroke(lastPt.x + (dx * i) / steps, lastPt.y + (dy * i) / steps);
      }
    } else {
      eraseStroke(pt.x, pt.y);
    }
    lastPt = pt;
  }

  function onPointerUp() {
    drawing = false;
    lastPt = null;
  }

  function onToggleClick() {
    if (tracker.isCleared()) {
      tracker.reset();
      paintFrostCoat();
      applyClearedUI(false);
    } else {
      tracker.clearAll();
      ctx.clearRect(0, 0, logicalW, logicalH);
      applyClearedUI(true);
    }
  }

  function onReducedChange() {
    if (reducedMql.matches) {
      tracker.clearAll();
      ctx.clearRect(0, 0, logicalW, logicalH);
      applyClearedUI(true);
    } else {
      tracker.reset();
      paintFrostCoat();
      applyClearedUI(false);
    }
  }

  paintFrostCoat();
  if (reducedMql.matches) {
    tracker.clearAll();
    ctx.clearRect(0, 0, logicalW, logicalH);
    applyClearedUI(true);
  } else {
    applyClearedUI(false);
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  toggleBtn?.addEventListener('click', onToggleClick);
  reducedMql.addEventListener('change', onReducedChange);

  const onResize = () => {
    if (!tracker.isCleared()) paintFrostCoat();
  };
  addEventListener('resize', onResize, { passive: true });

  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => {
      if (tracker.isCleared()) return;
      const r = canvas.getBoundingClientRect();
      if (Math.abs(Math.round(r.width) - logicalW) > 2 || Math.abs(Math.round(r.height) - logicalH) > 2) {
        paintFrostCoat();
      }
    });
    ro.observe(stage);
  }

  return () => {
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointercancel', onPointerUp);
    toggleBtn?.removeEventListener('click', onToggleClick);
    reducedMql.removeEventListener('change', onReducedChange);
    removeEventListener('resize', onResize);
    ro?.disconnect();
  };
}
