import React, { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Compass, HelpCircle, X } from 'lucide-react';
import type { ConceptNavigationTarget } from '../../../data/conceptNavigationMap';
import { getApiBase } from '../../../lib/utils';
import { invalidateStudentResources } from '../../../hooks/useStudentResource';

interface ConceptTargetBannerProps {
  target: ConceptNavigationTarget | null;
  onDismiss?: () => void;
  onOpenQuizExplanation?: () => void;
  className?: string;
}

/**
 * Displays transparent feedback when navigating directly to a concept section
 * OR when no exact section bookmark exists and the chapter overview is shown instead.
 * Includes an explicit student-initiated "Mark concept reviewed" action (passive opening
 * never marks a concept revised or cleared).
 */
export const ConceptTargetBanner: React.FC<ConceptTargetBannerProps> = ({
  target,
  onDismiss,
  onOpenQuizExplanation,
  className = '',
}) => {
  const [marking, setMarking] = useState(false);
  const [marked, setMarked] = useState(false);

  useEffect(() => {
    setMarked(false);
    setMarking(false);
  }, [target?.chapterId, target?.topicId]);

  if (!target || !target.topicId) return null;

  async function handleMarkReviewed() {
    if (!target || marking || marked) return;
    const token = typeof window !== 'undefined' ? localStorage.getItem('IAT_TOKEN') : null;
    if (!token) {
      setMarked(true);
      return;
    }
    setMarking(true);
    try {
      const res = await fetch(`${getApiBase()}/api/recovery/revision-complete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          chapterId: target.chapterId,
          topicId: target.topicId,
          subject: target.subject || undefined,
          moduleId: target.moduleId || undefined,
          idempotencyKey: `rev_${target.chapterId}_${target.topicId}_${new Date().toISOString().slice(0, 10)}`,
        }),
      });
      if (res.ok) {
        setMarked(true);
        invalidateStudentResources('/api/student/performance-insights');
        invalidateStudentResources('/api/sls/');
      }
    } catch {
      // Non-blocking fallback
    } finally {
      setMarking(false);
    }
  }

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="concept-target-banner"
      data-exact-match={target.exactMatch ? 'true' : 'false'}
      className={`rounded-2xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs ${
        target.exactMatch
          ? 'bg-cyan-500/10 border-cyan-500/30 text-slate-900 dark:text-cyan-100'
          : 'bg-amber-500/10 border-amber-500/30 text-slate-900 dark:text-amber-100'
      } ${className}`.trim()}
    >
      <div className="flex items-start gap-2.5 min-w-0 flex-1">
        {target.exactMatch ? (
          <Compass className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
        ) : (
          <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        )}
        <div className="min-w-0 space-y-0.5">
          {target.exactMatch ? (
            <>
              <p className="font-bold text-[12.5px] leading-snug">
                Focused revision: {target.topicTitle}
              </p>
              <p className="opacity-80 text-[11.5px] leading-snug">
                Opened Module {String(target.moduleNumber ?? 1).padStart(2, '0')}
                {target.moduleTitle ? ` · ${target.moduleTitle}` : ''}
                {target.sectionLabel ? ` (${target.sectionLabel})` : ''} · Answer a fresh question after reviewing to confirm recovery
              </p>
            </>
          ) : (
            <>
              <p className="font-bold text-[12.5px] leading-snug">
                Chapter overview opened for {target.topicTitle}
              </p>
              <p className="opacity-85 text-[11.5px] leading-snug">
                {target.fallbackNote ||
                  `No exact section bookmark is mapped yet for "${target.topicTitle}". Review the chapter modules or inspect the quiz explanation directly.`}
              </p>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          disabled={marking || marked}
          onClick={handleMarkReviewed}
          data-testid="mark-concept-reviewed-btn"
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-semibold text-[11.5px] transition-colors ${
            marked
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-200 cursor-default'
              : 'bg-cyan-500/15 hover:bg-cyan-500/25 border-cyan-500/40 text-cyan-800 dark:text-cyan-200 cursor-pointer'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{marked ? 'Revision logged' : marking ? 'Saving…' : 'Mark concept reviewed'}</span>
        </button>
        {!target.exactMatch && onOpenQuizExplanation && (
          <button
            type="button"
            onClick={onOpenQuizExplanation}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-800 dark:text-amber-200 font-semibold text-[11.5px] cursor-pointer transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Open Quiz &amp; Explanations</span>
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss concept revision banner"
            className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 opacity-75 hover:opacity-100 cursor-pointer transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};

