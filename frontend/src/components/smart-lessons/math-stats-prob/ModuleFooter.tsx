import React from 'react';
import { CheckCircle2, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { MATH_STATS_PROB_MODULES } from './mathStatsProbData';

interface ModuleFooterProps {
  currentIndex: number;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
  synthesis?: string;
}

export const ModuleFooter: React.FC<ModuleFooterProps> = ({
  currentIndex,
  isCompleted,
  onToggleComplete,
  onNavigate,
  synthesis,
}) => {
  const current = MATH_STATS_PROB_MODULES[currentIndex];
  const prevMod = currentIndex > 0 ? MATH_STATS_PROB_MODULES[currentIndex - 1] : null;
  const nextMod =
    currentIndex < MATH_STATS_PROB_MODULES.length - 1 ? MATH_STATS_PROB_MODULES[currentIndex + 1] : null;

  return (
    <div className="mt-10 pt-8 border-t border-white/10 space-y-5">
      {synthesis && (
        <div className="rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0F1830] to-[#080D1B] p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-300 mb-2">
            <Sparkles className="w-4 h-4" />
            Module {String(current.moduleNumber).padStart(2, '0')} Synthesis
          </div>
          <p className="text-[14.5px] sm:text-[15px] text-[#CAD4E5] leading-relaxed">
            {synthesis}
          </p>
        </div>
      )}

      <div className="rounded-2xl border border-white/10 bg-[#0B1122] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Module {String(current.moduleNumber).padStart(2, '0')} of {MATH_STATS_PROB_MODULES.length}
          </div>
          <div className="text-base font-semibold text-white mt-0.5 font-heading">{current.title}</div>
        </div>
        <button
          type="button"
          onClick={onToggleComplete}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
            isCompleted
              ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/30'
              : 'bg-amber-500/15 border-amber-400/35 text-amber-200 hover:bg-amber-500/25'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? 'Completed Module' : 'Mark Module Complete'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {prevMod ? (
          <button
            type="button"
            onClick={() => onNavigate(currentIndex - 1)}
            className="text-left rounded-2xl border border-white/10 bg-white/[0.025] hover:bg-white/[0.06] p-4 transition-colors group cursor-pointer"
          >
            <div className="flex items-center gap-1.5 text-xs text-slate-400 group-hover:text-cyan-300">
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous Module
            </div>
            <div className="text-sm font-semibold text-white mt-1">
              {String(prevMod.moduleNumber).padStart(2, '0')} · {prevMod.title}
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextMod ? (
          <button
            type="button"
            onClick={() => onNavigate(currentIndex + 1)}
            className="text-right rounded-2xl border border-amber-500/25 bg-amber-500/[0.07] hover:bg-amber-500/[0.14] p-4 transition-colors group cursor-pointer"
          >
            <div className="flex items-center justify-end gap-1.5 text-xs text-amber-300">
              Next Module
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
            <div className="text-sm font-semibold text-white mt-1">
              {String(nextMod.moduleNumber).padStart(2, '0')} · {nextMod.title}
            </div>
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};
