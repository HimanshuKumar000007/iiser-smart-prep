/**
 * SmartPrep Reusable Motion Video Controller
 * Handles deferred desktop autoplay, mobile tap-to-play, IntersectionObserver pause,
 * prefers-reduced-motion, Save-Data gating, and graceful static poster fallback.
 */
(function () {
  function isConstrainedConnection() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return false;
    if (conn.saveData) return true;
    return conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g';
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function isDesktopViewport() {
    return window.innerWidth >= 768;
  }

  function attachSources(videoEl, primarySrc, fallbackSrc, onFail) {
    if (videoEl.dataset.loaded === '1') return;
    videoEl.innerHTML = '';
    const sources = [];
    if (primarySrc) {
      const s1 = document.createElement('source');
      s1.src = primarySrc;
      sources.push(s1);
      videoEl.appendChild(s1);
    }
    if (fallbackSrc) {
      const s2 = document.createElement('source');
      s2.src = fallbackSrc;
      s2.type = 'video/mp4';
      sources.push(s2);
      videoEl.appendChild(s2);
    }
    if (sources.length && typeof onFail === 'function') {
      sources[sources.length - 1].addEventListener('error', onFail, { once: true });
    }
    videoEl.dataset.loaded = '1';
    videoEl.load();
  }

  function initMotionPlayer(container) {
    const video = container.querySelector('.spv-video');
    const centerBtn = container.querySelector('.spv-center-play');
    const toggleBtn = container.querySelector('[data-spv-toggle]');
    const statusEl = container.querySelector('[data-spv-status]');
    if (!video || !toggleBtn) return;

    const desktopPrimary = container.dataset.desktopSrc || '';
    const desktopFallback = container.dataset.desktopFallback || '';
    const mobilePrimary = container.dataset.mobileSrc || desktopPrimary;
    const mobileFallback = container.dataset.mobileFallback || desktopFallback;

    let userPaused = false;
    let inViewport = true;

    function setPlayingUI(playing) {
      container.classList.toggle('is-playing', playing);
      toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      toggleBtn.textContent = playing ? 'Pause Demo' : 'Play Demo';
    }

    function activateFallback(reason) {
      container.classList.add('is-fallback');
      container.classList.remove('is-playing');
      toggleBtn.disabled = true;
      toggleBtn.textContent = 'Static Preview';
      if (statusEl) statusEl.textContent = reason || 'Interface preview ready';
    }

    function loadAndPlay(isAuto) {
      if (container.classList.contains('is-fallback')) return;
      const useDesktop = isDesktopViewport();
      const src = useDesktop ? desktopPrimary : mobilePrimary;
      const fb = useDesktop ? desktopFallback : mobileFallback;
      if (!src && !fb) {
        activateFallback();
        return;
      }
      attachSources(video, src, fb, () => activateFallback('Interface preview active'));
      const p = video.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          setPlayingUI(true);
          if (statusEl && !isAuto) statusEl.textContent = 'Playing product walkthrough';
        }).catch(() => {
          setPlayingUI(false);
        });
      }
    }

    function pauseVideo(byUser) {
      if (byUser) userPaused = true;
      video.pause();
      setPlayingUI(false);
    }

    toggleBtn.addEventListener('click', () => {
      if (video.paused) {
        userPaused = false;
        loadAndPlay(false);
      } else {
        pauseVideo(true);
      }
    });

    if (centerBtn) {
      centerBtn.addEventListener('click', () => {
        userPaused = false;
        loadAndPlay(false);
      });
    }

    video.addEventListener('playing', () => setPlayingUI(true));
    video.addEventListener('pause', () => setPlayingUI(false));
    video.addEventListener('error', () => activateFallback('Interface preview active'));

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          inViewport = entry.isIntersecting;
          if (!inViewport && !video.paused) {
            video.pause();
          } else if (
            inViewport &&
            !userPaused &&
            video.dataset.loaded === '1' &&
            isDesktopViewport() &&
            !prefersReducedMotion() &&
            !isConstrainedConnection()
          ) {
            video.play().catch(() => {});
          }
        });
      }, { threshold: 0.2 });
      obs.observe(container);
    }

    function scheduleDesktopAutoplay() {
      if (!isDesktopViewport() || prefersReducedMotion() || isConstrainedConnection()) {
        setPlayingUI(false);
        return;
      }
      const run = () => {
        if (inViewport && !userPaused) loadAndPlay(true);
      };
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(run, { timeout: 1200 });
      } else {
        setTimeout(run, 350);
      }
    }

    if (document.readyState === 'complete') {
      scheduleDesktopAutoplay();
    } else {
      window.addEventListener('load', scheduleDesktopAutoplay, { once: true });
    }
  }

  window.SmartPrepMotionVideo = { initAll: () => document.querySelectorAll('[data-spv-player]').forEach(initMotionPlayer) };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.SmartPrepMotionVideo.initAll());
  } else {
    window.SmartPrepMotionVideo.initAll();
  }
})();
