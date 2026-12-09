/**
 * Centralized Cloudinary-Ready Product Showcase Controller
 * State A: enabled = false -> static poster only (0 video downloads)
 * State B: enabled = true + valid video URL -> accessible playback controls + deferred desktop motion
 * State C: video error or missing URL fallback -> seamless static poster fallback with zero error UI
 */
(function () {
  window.MOCK_TEST_SHOWCASE = {
    enabled: true,
    provider: 'cloudflare-cdn',

    video: {
      webmUrl: '/assets/seo/iat-cbt-motion-demo.webm',
      mp4Url: '/assets/seo/iat-cbt-motion-demo.mp4'
    },

    poster: {
      desktop: '/assets/seo/mock-test-showcase-desktop.webp',
      mobile: '/assets/seo/mock-test-showcase-mobile.webp'
    },

    title: 'IISER SmartPrep Mock Test Experience',

    description:
      'SmartPrep computer-based mock test interface walkthrough: timed question navigation, palette updates, solution review, and score analytics.',

    playback: {
      autoplayDesktop: true,
      autoplayMobile: false,
      muted: true,
      loop: true,
      playsInline: true,
      preload: 'none'
    }
  };

  function isSafeVideoUrl(url) {
    if (typeof url !== 'string') return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    return /^https:\/\//i.test(trimmed) || (trimmed.startsWith('/') && !trimmed.startsWith('//'));
  }

  function isConstrainedConnection() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return false;
    return Boolean(conn.saveData) || conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g';
  }

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function trackShowcaseEvent(eventName, props) {
    try {
      if (typeof window.smartPrepTrack === 'function') {
        window.smartPrepTrack(eventName, props || {});
      }
    } catch (_) {}
  }

  function initPlayer(container, customConfig) {
    if (!container) return null;
    const cfg = customConfig || window.MOCK_TEST_SHOWCASE;
    const posterImg = container.querySelector('.spv-poster');
    const mobileSource = container.querySelector('.spv-poster-mobile');
    const centerBtn = container.querySelector('.spv-center-play');
    const controlsWrap = container.querySelector('[data-spv-controls]');
    const toggleBtn = container.querySelector('[data-spv-toggle]');
    const replayBtn = container.querySelector('[data-spv-replay]');
    const captionEl = container.querySelector('[data-spv-caption]');
    const badgeEl = container.querySelector('[data-spv-badge]');
    const stage = container.querySelector('.spv-stage');

    if (posterImg && cfg.poster && cfg.poster.desktop) {
      posterImg.src = cfg.poster.desktop;
    }
    if (mobileSource && cfg.poster && cfg.poster.mobile) {
      mobileSource.srcset = cfg.poster.mobile;
    }

    const webmUrl = cfg.video && isSafeVideoUrl(cfg.video.webmUrl) ? cfg.video.webmUrl.trim() : '';
    const mp4Url = cfg.video && isSafeVideoUrl(cfg.video.mp4Url) ? cfg.video.mp4Url.trim() : '';
    const hasValidVideo = Boolean(cfg.enabled) && Boolean(webmUrl || mp4Url);

    function enterStaticOrFallback(stateName) {
      container.setAttribute('data-spv-state', stateName);
      if (controlsWrap) controlsWrap.hidden = true;
      if (centerBtn) centerBtn.hidden = true;
      const existingVideo = stage ? stage.querySelector('video.spv-video') : null;
      if (existingVideo) {
        try {
          existingVideo.pause();
          existingVideo.removeAttribute('src');
          existingVideo.innerHTML = '';
        } catch (_) {}
      }
      if (captionEl) captionEl.textContent = 'SmartPrep computer-based mock test interface';
      if (badgeEl) badgeEl.textContent = 'CBT Interface Preview';
    }

    // State A (disabled) or missing URLs when enabled -> strictly static zero-network state
    if (!hasValidVideo) {
      enterStaticOrFallback(cfg.enabled ? 'fallback' : 'static');
      return { state: cfg.enabled ? 'fallback' : 'static' };
    }

    // State B: Valid video URL provided & enabled === true
    let hasFailed = false;
    let videoAttached = false;
    let inViewport = true;
    let userPaused = false;
    let pausedByScroll = false;
    let completedTracked = false;

    const videoEl = document.createElement('video');
    videoEl.className = 'spv-video';
    videoEl.width = 1280;
    videoEl.height = 720;
    videoEl.muted = cfg.playback ? cfg.playback.muted !== false : true;
    videoEl.loop = Boolean(cfg.playback && cfg.playback.loop);
    videoEl.playsInline = cfg.playback ? cfg.playback.playsInline !== false : true;
    videoEl.preload = (cfg.playback && cfg.playback.preload) || 'none';
    videoEl.poster = (cfg.poster && cfg.poster.desktop) || '';
    videoEl.setAttribute('aria-label', cfg.title || 'SmartPrep Mock Test Product Demo');
    stage.appendChild(videoEl);

    if (controlsWrap) controlsWrap.hidden = false;
    if (centerBtn) centerBtn.hidden = false;
    container.setAttribute('data-spv-state', 'ready');
    if (captionEl) captionEl.textContent = 'SmartPrep CBT & Analytics Demo';
    if (badgeEl) badgeEl.textContent = '0:24 · Muted Loop';

    function triggerFallback() {
      if (hasFailed) return;
      hasFailed = true;
      enterStaticOrFallback('fallback');
    }

    function attachSourcesOnce() {
      if (videoAttached || hasFailed) return;
      videoAttached = true;
      const list = [];
      if (webmUrl) {
        const s1 = document.createElement('source');
        s1.src = webmUrl;
        s1.type = 'video/webm';
        list.push(s1);
        videoEl.appendChild(s1);
      }
      if (mp4Url) {
        const s2 = document.createElement('source');
        s2.src = mp4Url;
        s2.type = 'video/mp4';
        list.push(s2);
        videoEl.appendChild(s2);
      }
      if (list.length > 0) {
        list[list.length - 1].addEventListener('error', triggerFallback, { once: true });
      }
      videoEl.load();
    }

    function updateControls(playing) {
      if (hasFailed) return;
      container.setAttribute('data-spv-state', playing ? 'playing' : (videoAttached ? 'paused' : 'ready'));
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        toggleBtn.textContent = playing ? 'Pause Video' : 'Play Video';
      }
    }

    function startPlayback(isAuto) {
      if (hasFailed) return;
      attachSourcesOnce();
      try {
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.then(function () {
            updateControls(true);
          }).catch(function (err) {
            if (isAuto && (!err || err.name === 'NotAllowedError')) {
              updateControls(false);
            } else {
              triggerFallback();
            }
          });
        }
      } catch (_) {
        triggerFallback();
      }
    }

    if (centerBtn) {
      centerBtn.addEventListener('click', function () {
        userPaused = false;
        startPlayback(false);
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        if (hasFailed) return;
        if (videoEl.paused) {
          userPaused = false;
          startPlayback(false);
        } else {
          userPaused = true;
          videoEl.pause();
          updateControls(false);
        }
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        if (hasFailed) return;
        userPaused = false;
        attachSourcesOnce();
        try {
          videoEl.currentTime = 0;
        } catch (_) {}
        startPlayback(false);
      });
    }

    videoEl.addEventListener('play', function () {
      updateControls(true);
      trackShowcaseEvent('mock_showcase_play', { provider: cfg.provider || 'cloudinary' });
    });

    videoEl.addEventListener('pause', function () {
      if (!videoEl.ended && !hasFailed) {
        updateControls(false);
        trackShowcaseEvent('mock_showcase_pause', { currentTime: Math.round(videoEl.currentTime || 0) });
      }
    });

    videoEl.addEventListener('ended', function () {
      updateControls(false);
      if (!completedTracked) {
        completedTracked = true;
        trackShowcaseEvent('mock_showcase_complete', { duration: Math.round(videoEl.duration || 0) });
      }
    });

    videoEl.addEventListener('error', triggerFallback);

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inViewport = entry.isIntersecting;
          if (!inViewport && !videoEl.paused) {
            pausedByScroll = true;
            videoEl.pause();
          } else if (inViewport && pausedByScroll && !userPaused && !hasFailed) {
            pausedByScroll = false;
            startPlayback(true);
          }
        });
      }, { threshold: 0.2 });
      observer.observe(container);
    }

    const desktopAuto = cfg.playback && cfg.playback.autoplayDesktop && window.innerWidth >= 768;
    const mobileAuto = cfg.playback && cfg.playback.autoplayMobile && window.innerWidth < 768;
    if ((desktopAuto || mobileAuto) && !prefersReducedMotion() && !isConstrainedConnection()) {
      const defer = function () {
        if (inViewport && !userPaused && !hasFailed) startPlayback(true);
      };
      if (document.readyState === 'complete') {
        if ('requestIdleCallback' in window) {
          window.requestIdleCallback(defer, { timeout: 900 });
        } else {
          setTimeout(defer, 250);
        }
      } else {
        window.addEventListener('load', function () {
          if ('requestIdleCallback' in window) {
            window.requestIdleCallback(defer, { timeout: 900 });
          } else {
            setTimeout(defer, 250);
          }
        }, { once: true });
      }
    }

    return { state: 'ready', triggerFallback: triggerFallback };
  }

  window.SmartPrepMotionVideo = {
    init: initPlayer,
    initAll: function () {
      document.querySelectorAll('[data-spv-player]').forEach(function (el) {
        initPlayer(el);
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.SmartPrepMotionVideo.initAll);
  } else {
    window.SmartPrepMotionVideo.initAll();
  }
})();
