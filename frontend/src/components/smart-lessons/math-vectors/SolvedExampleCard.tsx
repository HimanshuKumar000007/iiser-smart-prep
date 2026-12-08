import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, Lightbulb, AlertTriangle } from 'lucide-react';
import { FormattedMathText } from './MathView';

export interface SolvedExampleData {
  id: string;
  title: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard' | 'IISER IAT Focus';
  problem: string;
  given?: string[];
  required?: string;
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

interface SolvedExampleCardProps {
  example: SolvedExampleData;
  defaultOpen?: boolean;
}

export function SolvedExampleCard({ example, defaultOpen = false }: SolvedExampleCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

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
    <div className="rounded-2xl border border-white/10 bg-[#090D22] overflow-hidden transition-all duration-200 hover:border-amber-500/30">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 cursor-pointer bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
      >
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
              {example.id}
            </span>
            {example.difficulty && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase border ${getDifficultyBadge(example.difficulty)}`}>
                {example.difficulty}
              </span>
            )}
            <span className="text-[11px] text-white/40 font-mono">Worked Problem</span>
          </div>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            {example.title}
          </h4>
        </div>
        <div className="p-1.5 rounded-lg bg-white/5 text-white/60 shrink-0 mt-0.5">
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Problem Statement Preview */}
      <div className="px-4 sm:px-5 pb-4 pt-0 text-xs sm:text-[13.5px] text-white/80 border-t border-white/5">
        <div className="font-medium text-white/90 leading-relaxed bg-[#060916]/50 p-3 sm:p-4 rounded-xl border border-white/5">
          <FormattedMathText text={example.problem} />
        </div>
      </div>

      {isOpen && (
        <div className="p-4 sm:p-5 pt-0 sm:pt-0 space-y-4 text-xs sm:text-[13px] text-white/80 border-t border-white/5">
          {/* Given & Required Information */}
          {example.given && example.given.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400/80 block font-bold">
                Given Information
              </span>
              <ul className="list-disc pl-5 space-y-0.5 text-white/70">
                {example.given.map((item, idx) => (
                  <li key={idx}>
                    <FormattedMathText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {example.required && (
            <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-xs text-white/75">
              <strong className="text-amber-300">Required: </strong>
              <FormattedMathText text={example.required} />
            </div>
          )}

          {/* Core Concept / Principle */}
          <div className="flex items-start gap-2 p-2.5 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-cyan-200">
            <Lightbulb className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div className="text-[12px]">
              <strong className="text-cyan-300 font-heading">Key Concept &amp; Strategy: </strong>
              <FormattedMathText text={example.concept} />
            </div>
          </div>

          {/* Step-by-Step Solution */}
          <div className="space-y-2.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block font-bold">
              Step-by-Step Mathematical Solution
            </span>
            <div className="space-y-2">
              {example.steps.map((step) => (
                <div key={step.stepNumber} className="flex gap-3 p-2.5 rounded-lg bg-white/[0.015] border border-white/5">
                  <span className="w-5 h-5 rounded-full bg-amber-500/10 text-amber-300 text-[11px] font-mono font-bold flex items-center justify-center shrink-0 border border-amber-500/20">
                    {step.stepNumber}
                  </span>
                  <div className="space-y-1 flex-1 min-w-0">
                    <p className="text-white/80 leading-relaxed font-sans">
                      <FormattedMathText text={step.explanation} />
                    </p>
                    {step.math && (
                      <div className="p-2 rounded bg-black/40 border border-white/5 text-amber-200 font-mono text-[12px] overflow-x-auto no-scrollbar">
                        <FormattedMathText text={step.math} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Final Answer Banner */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between gap-3 text-xs sm:text-[13px]">
            <span className="font-mono text-amber-300 font-bold uppercase tracking-wider text-[11px]">
              Final Answer:
            </span>
            <span className="font-mono font-bold text-white text-right">
              <FormattedMathText text={example.finalAnswer} />
            </span>
          </div>

          {/* Verification & Trap */}
          {(example.verification || example.trap) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {example.verification && (
                <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-[11px] text-emerald-200/90 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-400 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Cross-Check &amp; Verification</span>
                  </div>
                  <p className="leading-relaxed">
                    <FormattedMathText text={example.verification} />
                  </p>
                </div>
              )}
              {example.trap && (
                <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/20 text-[11px] text-rose-200/90 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-rose-400 font-mono">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Common Conceptual Trap</span>
                  </div>
                  <p className="leading-relaxed">
                    <FormattedMathText text={example.trap} />
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
