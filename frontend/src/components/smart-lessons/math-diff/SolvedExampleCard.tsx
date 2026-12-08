import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles, CheckCircle2 } from 'lucide-react';
import { FormattedMathText } from './MathView';

export interface ExampleStep {
  label: string;
  content: string;
}

export interface SolvedExampleCardProps {
  title: string;
  principle?: string;
  problem: string;
  steps: ExampleStep[];
  answer: string;
  insight?: string;
  defaultOpen?: boolean;
}

export const SolvedExampleCard: React.FC<SolvedExampleCardProps> = ({
  title,
  principle,
  problem,
  steps,
  answer,
  insight,
  defaultOpen = true,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0F172E] via-[#0A1020] to-[#070A16] overflow-hidden shadow-lg shadow-black/30">
      <div className="px-5 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-white/[0.02]">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-400/25">
            <Sparkles className="w-3.5 h-3.5" />
            Representative Worked Example
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">{title}</h4>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 transition-colors cursor-pointer"
        >
          {isOpen ? (
            <>
              Hide Solution <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              Show Solution <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className="rounded-xl bg-[#070B16]/85 border border-white/10 p-4 text-[15px] text-[#DCE6F7] leading-relaxed">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Problem Statement
          </div>
          <FormattedMathText text={problem} />
        </div>

        {principle && (
          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/20 px-4 py-3 text-[13.5px] text-cyan-100 leading-relaxed">
            <span className="font-bold uppercase tracking-wider text-[11px] text-cyan-300 block mb-1">
              Relevant Mathematical Principle
            </span>
            <FormattedMathText text={principle} />
          </div>
        )}

        {isOpen && (
          <div className="space-y-3 pt-1">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-white/[0.025] border border-white/10 p-4 text-[14.5px] sm:text-[15px] text-[#CAD4E5] leading-relaxed"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-1.5">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/15 border border-cyan-400/30 inline-flex items-center justify-center text-[11px]">
                    {idx + 1}
                  </span>
                  <span>{step.label}</span>
                </div>
                <FormattedMathText text={step.content} />
              </div>
            ))}

            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 text-[15px] text-emerald-100">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 mb-1">
                <CheckCircle2 className="w-4 h-4" />
                Final Answer
              </div>
              <FormattedMathText text={answer} />
            </div>

            {insight && (
              <div className="rounded-xl bg-amber-500/10 border border-amber-400/20 px-4 py-3 text-[13.5px] text-amber-100/90 leading-relaxed">
                <span className="font-semibold text-amber-300">Mathematical Verification: </span>
                <FormattedMathText text={insight} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
