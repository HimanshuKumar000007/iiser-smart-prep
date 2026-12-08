import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ConceptNavigatorProps {
  currentIndex: number;
  totalCount: number;
  onSelect: (index: number) => void;
  completedIds?: string[];
  conceptIds?: string[];
}

export const ConceptNavigator: React.FC<ConceptNavigatorProps> = ({
  currentIndex,
  totalCount,
  onSelect,
  completedIds = [],
  conceptIds = [],
}) => {
  const canPrev = currentIndex > 0;
  const canNext = currentIndex < totalCount - 1;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B1122]/90 px-4 py-3 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-300">
          CONCEPT {currentIndex + 1} OF {totalCount}
        </span>
        <div className="hidden sm:flex items-center gap-1.5">
          {Array.from({ length: totalCount }).map((_, idx) => {
            const active = idx === currentIndex;
            const id = conceptIds[idx];
            const done = id ? completedIds.includes(id) : false;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Jump to Module ${idx + 1}`}
                onClick={() => onSelect(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  active
                    ? 'w-7 bg-cyan-400 shadow-sm shadow-cyan-400/50'
                    : done
                    ? 'w-2.5 bg-emerald-400/80 hover:bg-emerald-300'
                    : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                }`}
              />
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <button
          type="button"
          onClick={() => canPrev && onSelect(currentIndex - 1)}
          disabled={!canPrev}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium border border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/[0.08] disabled:opacity-35 disabled:pointer-events-none transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          Prev
        </button>
        <button
          type="button"
          onClick={() => canNext && onSelect(currentIndex + 1)}
          disabled={!canNext}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium border border-cyan-400/30 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25 disabled:opacity-35 disabled:pointer-events-none transition-colors"
        >
          Next
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
