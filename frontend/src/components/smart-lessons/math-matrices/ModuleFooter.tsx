import { CheckCircle2, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { MATH_MATRICES_MODULES } from './mathMatricesData';

interface ModuleFooterProps {
  moduleIndex: number; // 0-indexed (0..11)
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
  summaryPoints: { title: string; detail: string }[];
}

export function ModuleFooter({
  moduleIndex,
  isCompleted,
  onToggleComplete,
  onSelectConcept,
  summaryPoints,
}: ModuleFooterProps) {
  const current = MATH_MATRICES_MODULES[moduleIndex];
  const hasPrev = moduleIndex > 0;
  const hasNext = moduleIndex < MATH_MATRICES_MODULES.length - 1;
  const next = hasNext ? MATH_MATRICES_MODULES[moduleIndex + 1] : null;

  return (
    <section className="space-y-6 pt-4">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan-400" />
        <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
          Module Synthesis &amp; Completion
        </h2>
      </div>

      <div className="p-5 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 space-y-6 shadow-2xl">
        <div className="space-y-1.5">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Module {String(current.moduleNumber).padStart(2, '0')} Synthesis: {current.shortTitle}
          </h3>
          <p className="text-[13.5px] text-white/70 leading-relaxed">
            {current.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {summaryPoints.map((pt, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#070A16] border border-white/5 space-y-1">
              <h4 className="text-[13.5px] font-bold text-cyan-300 font-heading">{pt.title}</h4>
              <p className="text-[12.5px] text-white/70 leading-relaxed">{pt.detail}</p>
            </div>
          ))}
        </div>

        {/* Completion Action Banner matching Physics Chapter 2 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-violet-500/15 border border-emerald-500/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${
                isCompleted
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : 'bg-white/5 border-white/10 text-white/50'
              }`}
            >
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[14.5px] sm:text-[15px] font-bold text-white font-heading">
                {isCompleted ? 'Module Completed' : "You've finished this module."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? `Module ${String(current.moduleNumber).padStart(2, '0')} progress saved.`
                  : "Mark this module complete to update your Chapter 06 progress."}
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center justify-center sm:justify-end">
            <button
              type="button"
              onClick={onToggleComplete}
              className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                  : 'bg-emerald-500 text-black hover:bg-emerald-400 font-bold'
              }`}
            >
              {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : null}
              <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/5">
          {hasPrev ? (
            <button
              type="button"
              onClick={() => onSelectConcept(moduleIndex - 1)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#070A18] hover:bg-[#101730] border border-white/10 text-white/80 hover:text-white font-medium text-[12.5px] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Module</span>
            </button>
          ) : (
            <div />
          )}

          {hasNext && next ? (
            <button
              type="button"
              onClick={() => onSelectConcept(moduleIndex + 1)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Next: Module {String(next.moduleNumber).padStart(2, '0')} • {next.shortTitle}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <span className="text-xs font-mono text-emerald-300 font-bold px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-center">
              Chapter 06 Complete • All 12 Modules Mastered
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
