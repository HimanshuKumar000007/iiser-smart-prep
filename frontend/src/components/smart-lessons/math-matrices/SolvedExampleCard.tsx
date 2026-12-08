import { useState } from 'react';
import { ChevronDown, Lightbulb, CheckCircle2, AlertTriangle } from 'lucide-react';
import { FormattedMathText } from './MathView';

export interface SolvedExampleData {
  id: string;
  title: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard' | 'IISER IAT Focus';
  problem: string;
  concept: string;
  steps: {
    stepNumber: number;
    explanation: string;
    math?: string;
  }[];
  finalAnswer: string;
  verification?: string;
  trap?: string;
}

export function SolvedExampleCard({ example, defaultOpen = false }: { example: SolvedExampleData; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl border border-cyan-500/20 bg-[#080D1D] overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 cursor-pointer bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
      >
        <div className="space-y-1 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Representative Worked Example
            </span>
            {example.difficulty && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
                {example.difficulty}
              </span>
            )}
          </div>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            {example.title}
          </h4>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono text-white/50 shrink-0 pt-1">
          <span className="hidden sm:inline">{isOpen ? 'Hide' : 'View Solution'}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180 text-cyan-400' : ''}`} />
        </div>
      </button>

      <div className="px-4 sm:px-5 pb-4 pt-1 text-xs sm:text-[13.5px] text-white/85 border-t border-white/5">
        <div className="p-3 sm:p-4 rounded-xl bg-[#050711] border border-white/5 leading-relaxed">
          <FormattedMathText text={example.problem} />
        </div>
      </div>

      {isOpen && (
        <div className="p-4 sm:p-5 pt-2 space-y-4 text-xs sm:text-[13px] text-white/80 border-t border-white/10 bg-[#060916]/60">
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-cyan-200">
            <Lightbulb className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-cyan-300 font-heading">Key Strategy: </strong>
              <FormattedMathText text={example.concept} />
            </div>
          </div>

          <div className="space-y-2.5">
            {example.steps.map((step) => (
              <div key={step.stepNumber} className="flex gap-3 p-3 rounded-xl bg-[#090D22] border border-white/5">
                <span className="w-5 h-5 rounded-full bg-cyan-500/15 text-cyan-300 text-[11px] font-mono font-bold flex items-center justify-center shrink-0 border border-cyan-500/30">
                  {step.stepNumber}
                </span>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <p className="text-white/85 leading-relaxed">
                    <FormattedMathText text={step.explanation} />
                  </p>
                  {step.math && (
                    <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-cyan-200 font-mono text-[12px] overflow-x-auto no-scrollbar">
                      <FormattedMathText text={step.math} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-mono text-emerald-300 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              Final Result:
            </span>
            <div className="font-mono font-bold text-white overflow-x-auto no-scrollbar">
              <FormattedMathText text={example.finalAnswer} />
            </div>
          </div>

          {example.verification && (
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-white/75">
              <strong className="text-cyan-300 font-heading">Verification: </strong>
              <FormattedMathText text={example.verification} />
            </div>
          )}

          {example.trap && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-200 text-xs">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-rose-300 font-heading">Watch Out: </strong>
                <FormattedMathText text={example.trap} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
