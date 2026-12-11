/**
 * Centralized Cloudinary-Ready Product Showcase Controller
 * Ambient Mode (default): always-playing seamless muted loop across desktop & mobile with zero play/pause buttons
 * State A (enabled: false): static poster only (0 video downloads)
 * State B (enabled: true, hideControls: false): interactive Play/Pause/Replay controls
 * State C (video error or missing URL): seamless static poster fallback with zero error UI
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
      autoplayMobile: true,
      ambientLoop: true,
      hideControls: true,
      pauseWhenOffscreen: false,
      muted: true,
      loop: true,
      playsInline: true,
      preload: 'auto'
    }
  };

  window.RESULT_ANALYSIS_SHOWCASE = {
    enabled: true,
    provider: 'cloudflare-cdn',

    video: {
      webmUrl: '/assets/seo/iat-result-motion-demo.webm',
      mp4Url: '/assets/seo/iat-result-motion-demo.mp4'
    },

    poster: {
      desktop: '/assets/seo/mock-test-analysis-preview.webp',
      mobile: '/assets/seo/mock-test-analysis-preview.webp'
    },

    title: 'IISER SmartPrep Result Analysis & Dashboard Experience',

    description:
      'Illustrative post-mock score report walkthrough: Total Score breakdown, Performance Mentor diagnostics, Subject & Chapter priorities, IISER Predictor, and written solutions.',

    caption:
      'Illustrative Sample View: Post-test score breakdown, Performance Mentor diagnostics, IISER Predictor, and written solutions.',

    badge: 'Result & Dashboard Demo',
    fallbackCaption: 'Illustrative Sample View: Post-test score breakdown, Performance Mentor insights, and subject priorities',
    fallbackBadge: 'Analytics Interface Preview',

    playback: {
      autoplayDesktop: true,
      autoplayMobile: true,
      ambientLoop: true,
      hideControls: true,
      pauseWhenOffscreen: false,
      lazyPlayWhenNearViewport: true,
      muted: true,
      loop: true,
      playsInline: true,
      preload: 'metadata'
    }
  };

  function isSafeVideoUrl(url) {
    if (typeof url !== 'string') return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    return /^https:\/\//i.test(trimmed) || (trimmed.startsWith('/') && !trimmed.startsWith('//'));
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
    const cfgKey = container.getAttribute ? container.getAttribute('data-spv-config') : '';
    const cfg = customConfig || (cfgKey && window[cfgKey]) || window.MOCK_TEST_SHOWCASE;
    const pb = cfg.playback || {};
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
    const isAmbient = Boolean(pb.ambientLoop || pb.hideControls);

    function enterStaticOrFallback(stateName) {
      container.setAttribute('data-spv-state', stateName);
      if (container.classList) container.classList.remove('spv-ambient');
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
      if (captionEl) captionEl.textContent = cfg.fallbackCaption || 'SmartPrep computer-based mock test interface';
      if (badgeEl) badgeEl.textContent = cfg.fallbackBadge || 'CBT Interface Preview';
    }

    if (!hasValidVideo) {
      enterStaticOrFallback(cfg.enabled ? 'fallback' : 'static');
      return { state: cfg.enabled ? 'fallback' : 'static' };
    }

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
    videoEl.muted = pb.muted !== false;
    videoEl.loop = pb.loop !== false;
    videoEl.playsInline = pb.playsInline !== false;
    videoEl.autoplay = Boolean(isAmbient || pb.autoplayDesktop || pb.autoplayMobile);
    videoEl.preload = pb.preload || (isAmbient ? 'auto' : 'none');
    videoEl.poster = (cfg.poster && cfg.poster.desktop) || '';
    if (videoEl.muted) videoEl.setAttribute('muted', '');
    if (videoEl.loop) videoEl.setAttribute('loop', '');
    if (videoEl.playsInline) videoEl.setAttribute('playsinline', '');
    if (videoEl.autoplay) videoEl.setAttribute('autoplay', '');
    videoEl.setAttribute('aria-label', cfg.title || 'SmartPrep Mock Test Product Demo');
    stage.appendChild(videoEl);

    if (isAmbient) {
      if (container.classList) container.classList.add('spv-ambient');
      if (controlsWrap) controlsWrap.hidden = true;
      if (centerBtn) centerBtn.hidden = true;
      container.setAttribute('data-spv-state', 'ready');
      if (captionEl) captionEl.textContent = cfg.caption || 'SmartPrep computer-based mock test interface';
      if (badgeEl) badgeEl.textContent = cfg.badge || 'CBT Interface Demo';
    } else {
      if (controlsWrap) controlsWrap.hidden = false;
      if (centerBtn) centerBtn.hidden = false;
      container.setAttribute('data-spv-state', 'ready');
      if (captionEl) captionEl.textContent = 'SmartPrep CBT & Analytics Demo';
      if (badgeEl) badgeEl.textContent = '0:24 · Muted Loop';
    }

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
      if (!isAmbient && toggleBtn) {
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

    if (!isAmbient) {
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
          try { videoEl.currentTime = 0; } catch (_) {}
          startPlayback(false);
        });
      }
    }

    videoEl.addEventListener('play', function () {
      updateControls(true);
      trackShowcaseEvent('mock_showcase_play', { provider: cfg.provider || 'cloudflare-cdn' });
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

    if (pb.pauseWhenOffscreen && 'IntersectionObserver' in window) {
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

    const desktopAuto = (isAmbient || pb.autoplayDesktop) && window.innerWidth >= 768;
    const mobileAuto = (isAmbient || pb.autoplayMobile) && window.innerWidth < 768;
    if ((desktopAuto || mobileAuto) && !prefersReducedMotion()) {
      if (pb.lazyPlayWhenNearViewport && 'IntersectionObserver' in window && typeof Element !== 'undefined' && container instanceof Element) {
        const nearObserver = new IntersectionObserver(function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              nearObserver.disconnect();
              startPlayback(true);
              break;
            }
          }
        }, { rootMargin: '450px 0px', threshold: 0.01 });
        nearObserver.observe(container);
        return { state: 'ready', triggerFallback: triggerFallback };
      }
      startPlayback(true);
      return { state: videoEl.paused ? 'ready' : 'playing', triggerFallback: triggerFallback };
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
