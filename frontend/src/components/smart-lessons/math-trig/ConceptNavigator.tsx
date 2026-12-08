import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { MATH_TRIG_MODULES } from './mathTrigData';

interface ConceptNavigatorProps {
  currentIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

export function ConceptNavigator({
  currentIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}: ConceptNavigatorProps) {
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < MATH_TRIG_MODULES.length - 1;
  const current = MATH_TRIG_MODULES[currentIndex];
  const next = hasNext ? MATH_TRIG_MODULES[currentIndex + 1] : null;

  return (
    <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Mark Complete Button */}
      <button
        onClick={onToggleComplete}
        className={`w-full sm:w-auto px-4 py-2.5 rounded-xl font-heading font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
          isCompleted
            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
            : 'bg-white/5 text-white/70 hover:text-white border border-white/10 hover:bg-white/10'
        }`}
      >
        <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-emerald-400' : 'text-white/40'}`} />
        <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
      </button>

      {/* Navigation Buttons */}
      <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
        {hasPrev ? (
          <button
            onClick={() => onSelectConcept(currentIndex - 1)}
            className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-xs font-semibold font-heading flex items-center gap-1.5 border border-white/10 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden xs:inline">Previous:</span>
            <span>M{currentIndex}</span>
          </button>
        ) : (
          <div />
        )}

        {hasNext ? (
          <button
            onClick={() => onSelectConcept(currentIndex + 1)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-bold font-heading flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
          >
            <span>Next: {next?.shortTitle || `M${currentIndex + 2}`}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            All 12 Modules Completed
          </span>
        )}
      </div>
    </div>
  );
}
