import { ArrowLeft, ArrowRight, CheckCircle2, Check } from 'lucide-react';
import { CONCEPTS } from './chapter1Data';

interface LessonNavigationProps {
  currentConceptIndex: number;
  totalConcepts: number;
  isCompleted: boolean;
  onSelectConcept: (index: number) => void;
  onToggleComplete: () => void;
}

export function LessonNavigation({
  currentConceptIndex,
  totalConcepts,
  isCompleted,
  onSelectConcept,
  onToggleComplete,
}: LessonNavigationProps) {
  const hasPrevious = currentConceptIndex > 0;
  const hasNext = currentConceptIndex < totalConcepts - 1;
  const nextConcept = hasNext ? CONCEPTS[currentConceptIndex + 1] : null;

  return (
    <div className="pt-4 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 mt-6 sm:mt-10">
      {/* Top Mobile Row: Status & Quick Toggle */}
      <div className="flex sm:hidden items-center justify-between w-full pb-1 border-b border-white/5">
        <span className="text-[11.5px] font-bold text-white/60 font-mono tabular-nums">
          Concept {currentConceptIndex + 1} of {totalConcepts}
        </span>
        <button
          onClick={onToggleComplete}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11.5px] font-bold transition-all cursor-pointer font-heading ${
            isCompleted
              ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/30'
              : 'bg-white/5 hover:bg-white/10 text-white/80 border border-white/10'
          }`}
        >
          <Check className="w-3.5 h-3.5" />
          <span>{isCompleted ? 'Lesson Completed' : 'Mark Lesson Complete'}</span>
        </button>
      </div>

      {/* Previous Button */}
      {hasPrevious ? (
        <button
          onClick={() => onSelectConcept(currentConceptIndex - 1)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-extrabold text-[12.5px] sm:text-[13px] transition-all shadow-sm cursor-pointer font-heading active:scale-95"
        >
          <ArrowLeft className="h-4 w-4 text-white/60" />
          <span>Previous Concept</span>
        </button>
      ) : (
        <div className="hidden sm:block" />
      )}

      {/* Center Status & Quick Toggle (Desktop only) */}
      <div className="hidden sm:flex items-center gap-3">
        <span className="text-[12px] font-bold text-white/50 font-mono tabular-nums">
          Concept {currentConceptIndex + 1} of {totalConcepts}
        </span>
        <button
          onClick={onToggleComplete}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold transition-all cursor-pointer font-heading ${
            isCompleted
              ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/30'
              : 'bg-white/5 hover:bg-white/10 text-white/70 border border-white/10'
          }`}
        >
          <Check className="w-3.5 h-3.5" />
          <span>{isCompleted ? 'Lesson Completed' : 'Mark Lesson Complete'}</span>
        </button>
      </div>

      {/* Next Button */}
      {hasNext ? (
        <button
          onClick={() => onSelectConcept(currentConceptIndex + 1)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-extrabold text-[12.5px] sm:text-[13px] transition-all shadow-lg shadow-cyan-500/10 cursor-pointer font-heading active:scale-95"
        >
          <span className="truncate max-w-[240px] sm:max-w-none">Next: {nextConcept?.title}</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </button>
      ) : (
        <button
          onClick={onToggleComplete}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white font-extrabold text-[12.5px] sm:text-[13px] transition-all shadow-lg shadow-emerald-500/10 cursor-pointer font-heading active:scale-95"
        >
          <span>{isCompleted ? 'Final Module Completed' : 'Complete Final Module'}</span>
          <CheckCircle2 className="h-4 w-4 shrink-0" />
        </button>
      )}
    </div>
  );
}
