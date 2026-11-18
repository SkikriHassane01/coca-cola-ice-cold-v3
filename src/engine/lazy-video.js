/**
 * Lazy-load a short looping video as a single Blob once near the viewport,
 * avoiding HTTP Range abort noise and working on hosts without Range support.
 */
const blobCache = new Map();

export function loadLazyVideo(videoEl, onReady) {
  if (!videoEl) return;
  const src = videoEl.dataset.src;
  if (!src || videoEl.dataset.loading === '1') return;

  if (blobCache.has(src)) {
    if (!videoEl.src) {
      videoEl.src = blobCache.get(src);
      videoEl.addEventListener('canplay', () => onReady?.(), { once: true });
    }
    videoEl.play?.().catch(() => {});
    return;
  }

  videoEl.dataset.loading = '1';
  fetch(src, { priority: 'low' })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.blob();
    })
    .then((blob) => {
      const objUrl = URL.createObjectURL(blob);
      blobCache.set(src, objUrl);
      videoEl.src = objUrl;
      videoEl.addEventListener(
        'canplay',
        () => {
          onReady?.();
        },
        { once: true }
      );
      videoEl.play?.().catch(() => {});
    })
    .catch(() => {
      // Poster image carries the frame cleanly if video fails
    });
}
