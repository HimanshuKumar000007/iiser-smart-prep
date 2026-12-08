import React from 'react';
import { CheckCircle2, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { CHEM_CH19_MODULES } from './chemBiomoleculesData';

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
  const current = CHEM_CH19_MODULES[currentIndex];
  const prevMod = currentIndex > 0 ? CHEM_CH19_MODULES[currentIndex - 1] : null;
  const nextMod =
    currentIndex < CHEM_CH19_MODULES.length - 1 ? CHEM_CH19_MODULES[currentIndex + 1] : null;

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
            Module {String(current.moduleNumber).padStart(2, '0')} of {CHEM_CH19_MODULES.length}
          </div>
          <div className="text-base font-semibold text-white mt-0.5 font-heading">
            {current.title}
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleComplete}
          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer shrink-0 ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
              : 'bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold hover:brightness-110 shadow-lg'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? 'Completed (Click to Undo)' : 'Mark Module as Complete'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {prevMod ? (
          <button
            type="button"
            onClick={() => onNavigate(currentIndex - 1)}
            className="flex items-center gap-3 p-4 rounded-xl border border-white/10 bg-[#0B1122] hover:border-white/25 hover:bg-white/[0.04] transition-all text-left cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">
                Previous Module
              </div>
              <div className="text-sm font-medium text-white truncate">
                {String(prevMod.moduleNumber).padStart(2, '0')} · {prevMod.title}
              </div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextMod && (
          <button
            type="button"
            onClick={() => onNavigate(currentIndex + 1)}
            className="flex items-center justify-end gap-3 p-4 rounded-xl border border-amber-500/25 bg-[#12101A] hover:border-amber-500/50 hover:bg-amber-500/10 transition-all text-right cursor-pointer"
          >
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wider text-amber-300">Next Module</div>
              <div className="text-sm font-medium text-white truncate">
                {String(nextMod.moduleNumber).padStart(2, '0')} · {nextMod.title}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
};
