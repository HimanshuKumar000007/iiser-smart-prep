import { useEffect } from 'react';

interface UseConceptTargetScrollOptions {
  anchorId?: string | null;
  topicId?: string | null;
  enabled?: boolean;
  /** Key identifying the currently active module/view so scroll fires right after module renders */
  activeKey?: string | number;
  highlightDurationMs?: number;
}

/**
 * Scrolls to a targeted section anchor inside a Smart Lesson module and temporarily
 * highlights the section element with `.lr-concept-highlight` so returning from
 * Weak Areas / Smart Coach / Quiz Results lands on the exact concept cleanly.
 */
export function useConceptTargetScroll({
  anchorId,
  topicId,
  enabled = true,
  activeKey,
  highlightDurationMs = 3400,
}: UseConceptTargetScrollOptions) {
  useEffect(() => {
    if (!enabled || !anchorId) return;

    let cancelled = false;
    let attempts = 0;
    const maxAttempts = 12;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let cleanupHighlightTimer: ReturnType<typeof setTimeout> | null = null;

    const tryScroll = () => {
      if (cancelled) return;
      const el = document.getElementById(anchorId);
      if (!el) {
        attempts += 1;
        if (attempts < maxAttempts) {
          retryTimer = setTimeout(tryScroll, 80);
        }
        return;
      }

      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.classList.add('lr-concept-highlight');
      el.setAttribute('data-concept-highlighted', topicId || anchorId);

      cleanupHighlightTimer = setTimeout(() => {
        el.classList.remove('lr-concept-highlight');
        el.removeAttribute('data-concept-highlighted');
      }, highlightDurationMs);
    };

    // Delay past App.tsx shell navigation transitions so smooth scroll is not overridden
    retryTimer = setTimeout(tryScroll, 140);

    return () => {
      cancelled = true;
      if (retryTimer) clearTimeout(retryTimer);
      if (cleanupHighlightTimer) clearTimeout(cleanupHighlightTimer);
      if (anchorId) {
        const el = document.getElementById(anchorId);
        el?.classList.remove('lr-concept-highlight');
      }
    };
  }, [anchorId, topicId, enabled, activeKey, highlightDurationMs]);
}
