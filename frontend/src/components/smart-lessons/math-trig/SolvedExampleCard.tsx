import { useState } from 'react';
import { ChevronDown, ChevronUp, AlertCircle, CheckCircle2, Lightbulb } from 'lucide-react';
import { FormattedMathText } from './MathView';

export interface SolvedExampleData {
  id: string;
  title: string;
  problem: string;
  given?: string[];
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

      {isOpen && (
        <div className="p-4 sm:p-5 pt-0 sm:pt-0 space-y-4 text-xs sm:text-[13px] text-white/80 border-t border-white/5">
          {/* Problem Statement */}
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block font-bold">
              Problem Statement
            </span>
            <p className="text-white/90 leading-relaxed font-sans">
              <FormattedMathText text={example.problem} />
            </p>
          </div>

          {/* Given Information */}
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

          {/* Core Concept / Principle */}
          <div className="flex items-start gap-2 p-2.5 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-cyan-200">
            <Lightbulb className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div className="text-[12px]">
              <strong className="text-cyan-300 font-heading">Concept Selection: </strong>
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
                      <div className="p-2 rounded bg-black/40 text-amber-300 font-mono text-[11px] sm:text-xs overflow-x-auto">
                        <FormattedMathText text={step.math} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Final Answer */}
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/40 to-[#090D22] border border-emerald-500/30 flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 block font-bold">
                Final Result
              </span>
              <div className="text-emerald-200 font-bold font-heading text-sm sm:text-base">
                <FormattedMathText text={example.finalAnswer} />
              </div>
            </div>
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          </div>

          {/* Verification (Optional) */}
          {example.verification && (
            <div className="text-[11px] text-white/60 p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
              <strong className="text-white/80 font-heading">Verification: </strong>
              <FormattedMathText text={example.verification} />
            </div>
          )}

          {/* Conceptual Trap (Optional) */}
          {example.trap && (
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-rose-950/20 border border-rose-500/20 text-rose-200 text-[11px]">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-rose-300 font-heading">Conceptual Trap: </strong>
                <FormattedMathText text={example.trap} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
