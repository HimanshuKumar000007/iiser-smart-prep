import React from 'react';
import { BookOpen, Compass, HelpCircle, X } from 'lucide-react';
import type { ConceptNavigationTarget } from '../../../data/conceptNavigationMap';

interface ConceptTargetBannerProps {
  target: ConceptNavigationTarget | null;
  onDismiss?: () => void;
  onOpenQuizExplanation?: () => void;
  className?: string;
}

/**
 * Displays transparent feedback when navigating directly to a concept section
 * OR when no exact section bookmark exists and the chapter overview is shown instead.
 */
export const ConceptTargetBanner: React.FC<ConceptTargetBannerProps> = ({
  target,
  onDismiss,
  onOpenQuizExplanation,
  className = '',
}) => {
  if (!target || !target.topicId) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="concept-target-banner"
      data-exact-match={target.exactMatch ? 'true' : 'false'}
      className={`rounded-2xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs ${
        target.exactMatch
          ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-100'
          : 'bg-amber-500/10 border-amber-500/30 text-amber-100'
      } ${className}`.trim()}
    >
      <div className="flex items-start gap-2.5 min-w-0 flex-1">
        {target.exactMatch ? (
          <Compass className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        ) : (
          <HelpCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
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
                {target.sectionLabel ? ` (${target.sectionLabel})` : ''}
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

      <div className="flex items-center gap-2 shrink-0">
        {!target.exactMatch && onOpenQuizExplanation && (
          <button
            type="button"
            onClick={onOpenQuizExplanation}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-semibold text-[11.5px] cursor-pointer transition-colors"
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
            className="p-1.5 rounded-lg hover:bg-white/10 opacity-75 hover:opacity-100 cursor-pointer transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
