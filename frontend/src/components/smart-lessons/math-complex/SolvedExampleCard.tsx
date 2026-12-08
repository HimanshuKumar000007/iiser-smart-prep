import { useState } from 'react';
import { ChevronDown, Sparkles, CheckCircle2, Lightbulb, Check } from 'lucide-react';
import { FormattedMathText, BlockMath } from './MathView';

export interface SolvedExampleProps {
  id: string;
  number: number;
  title: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard' | 'IISER IAT Focus';
  problem: string;
  conceptUsed: string;
  stepByStepSolution: {
    stepNumber: number;
    explanation: string;
    math?: string;
  }[];
  finalAnswer: string;
  verification?: string;
  conceptualTakeaway?: string;
}

export function SolvedExampleCard({ example }: { example: SolvedExampleProps }) {
  const [isOpen, setIsOpen] = useState(false);

  const getDifficultyBadge = (diff?: string) => {
    switch (diff) {
      case 'Easy':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'Medium':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'Hard':
        return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
      case 'IISER IAT Focus':
      default:
        return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30';
    }
  };

  return (
    <div className="rounded-2xl bg-[#090D22]/80 border border-white/10 overflow-hidden transition-all duration-200 hover:border-white/20">
      {/* Header bar / Clickable summary */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-4 sm:p-5 flex items-start sm:items-center justify-between gap-3 cursor-pointer select-none transition-colors hover:bg-white/5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 flex-1 min-w-0">
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Example {example.number}
            </span>
            {example.difficulty && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase border ${getDifficultyBadge(example.difficulty)}`}>
                {example.difficulty}
              </span>
            )}
          </div>
          <h4 className="text-sm sm:text-base font-semibold text-white font-heading truncate">
            {example.title}
          </h4>
        </div>

        <div className="flex items-center gap-2 shrink-0 text-white/50 text-xs font-mono">
          <span className="hidden sm:inline">{isOpen ? 'Hide Solution' : 'View Solution'}</span>
          <div className={`p-1 rounded-lg bg-white/5 transition-transform duration-200 ${isOpen ? 'rotate-180 text-amber-400' : ''}`}>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </button>

      {/* Problem Statement Preview (Always Visible) */}
      <div className="px-4 sm:px-5 pb-4 pt-1 text-xs sm:text-[13.5px] text-white/80 border-t border-white/5">
        <div className="font-medium text-white/90 leading-relaxed bg-[#060916]/50 p-3 sm:p-4 rounded-xl border border-white/5">
          <FormattedMathText text={example.problem} />
        </div>
      </div>

      {/* Collapsible Detailed Solution Body */}
      {isOpen && (
        <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-white/10 bg-[#060916]/40 space-y-4 sm:space-y-5 animate-in fade-in-50 duration-200">
          {/* Concept Used Banner */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs sm:text-[13px]">
            <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-amber-300 font-heading">Key Concept &amp; Approach: </span>
              <FormattedMathText text={example.conceptUsed} />
            </div>
          </div>

          {/* Step-by-Step Breakdown */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono font-semibold uppercase tracking-wider text-white/50">
              Step-by-Step Working:
            </h5>
            <div className="space-y-2.5">
              {example.stepByStepSolution.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-3 sm:p-3.5 rounded-xl bg-[#090D22] border border-white/5 text-xs sm:text-[13px] text-white/85"
                >
                  <div className="flex items-center gap-2 mb-1.5 font-mono text-[11px] text-amber-300 font-semibold">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-[10px]">
                      {step.stepNumber}
                    </span>
                    <span>Step {step.stepNumber}</span>
                  </div>
                  <p className="leading-relaxed">
                    <FormattedMathText text={step.explanation} />
                  </p>
                  {step.math && <BlockMath math={step.math} />}
                </div>
              ))}
            </div>
          </div>

          {/* Final Answer Banner */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-emerald-500/15 border border-emerald-500/30 text-emerald-200">
            <div className="flex items-center gap-2 mb-1 text-emerald-300 font-heading font-semibold text-xs sm:text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Final Solution:</span>
            </div>
            <div className="font-mono text-sm sm:text-base text-white font-bold pl-6">
              <FormattedMathText text={example.finalAnswer} />
            </div>
          </div>

          {/* Verification (if provided) */}
          {example.verification && (
            <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-cyan-200 text-xs">
              <span className="font-semibold text-cyan-300 font-heading">Verification: </span>
              <FormattedMathText text={example.verification} />
            </div>
          )}

          {/* Conceptual Takeaway / Examination Insight */}
          {example.conceptualTakeaway && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-200 text-xs">
              <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-purple-300 font-heading">IISER IAT Tip: </span>
                <FormattedMathText text={example.conceptualTakeaway} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
