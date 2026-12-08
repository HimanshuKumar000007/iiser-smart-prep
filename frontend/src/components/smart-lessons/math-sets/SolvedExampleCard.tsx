import React, { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, AlertTriangle, Sparkles, BookOpen } from 'lucide-react';
import { BlockMath, InlineMath, FormattedMathText } from './MathView';

export interface SolvedExampleData {
  id: string;
  number: number;
  title: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  isCore?: boolean;
  problem: string;
  givenData?: string[];
  requiredResult?: string;
  formulaUsed?: string;
  stepByStep: {
    step: string;
    explanation: string;
    math?: string;
  }[];
  finalAnswer: string;
  verificationReasoning?: string;
  commonTrapCallout?: string;
}

interface SolvedExamplesAccordionProps {
  examples: SolvedExampleData[];
  title?: string;
  subtitle?: string;
}

export const SolvedExamplesAccordion: React.FC<SolvedExamplesAccordionProps> = ({
  examples,
  title = 'Fully Solved Instructional Examples',
  subtitle = 'Rigorous, step-by-step mathematical solutions demonstrating proof techniques, algebraic computations, and IISER IAT exam strategies.',
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(examples[0]?.id || null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h4 className="text-lg sm:text-xl font-bold text-white font-heading">{title}</h4>
        <p className="text-[13px] sm:text-[13.5px] text-white/70 leading-relaxed">{subtitle}</p>
      </div>

      <div className="space-y-3.5">
        {examples.map((ex) => {
          const isExpanded = expandedId === ex.id;
          return (
            <div
              key={ex.id}
              className={`rounded-2xl transition-all border ${
                isExpanded
                  ? 'bg-[#0E1428] border-cyan-500/30 shadow-lg'
                  : 'bg-[#070A18] border-white/5 hover:border-white/10'
              }`}
            >
              {/* Header Bar */}
              <div
                onClick={() => toggleExpand(ex.id)}
                className="p-3.5 sm:p-5 flex items-start sm:items-center justify-between gap-2.5 sm:gap-3 cursor-pointer select-none"
              >
                <div className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5 sm:mt-0 ${
                      ex.isCore
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    }`}
                  >
                    {ex.number}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
                      <span className="text-[10px] sm:text-[11px] font-mono text-white/40 uppercase tracking-wider">
                        {ex.category}
                      </span>
                      <span
                        className={`text-[9.5px] sm:text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          ex.difficulty === 'Easy'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : ex.difficulty === 'Medium'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}
                      >
                        {ex.difficulty}
                      </span>
                      {ex.isCore && (
                        <span className="text-[9.5px] sm:text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                          Core IAT
                        </span>
                      )}
                    </div>
                    <h4 className="text-[13.5px] sm:text-[15.5px] font-bold text-white font-heading leading-snug">
                      {ex.title}
                    </h4>
                  </div>
                </div>
                <div className="text-white/40 pt-1 sm:pt-0 shrink-0">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                </div>
              </div>

              {/* Collapsible Content */}
              {isExpanded && (
                <div className="px-3 pb-4 sm:px-6 sm:pb-6 space-y-4 border-t border-white/5 pt-3 sm:pt-4">
                  {/* Problem Context */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[#060814] border border-white/5 space-y-2">
                    <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
                      Problem Statement
                    </span>
                    <p className="text-[13.5px] sm:text-[14px] text-white/90 leading-relaxed font-sans">
                      <FormattedMathText text={ex.problem} />
                    </p>
                  </div>

                  {/* Given & Target Metadata */}
                  {(ex.givenData || ex.requiredResult || ex.formulaUsed) && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[12px] sm:text-[12.5px]">
                      {ex.givenData && (
                        <div className="p-3 rounded-lg bg-[#060914] border border-white/5 space-y-1">
                          <span className="text-white/40 uppercase text-[10px] font-mono font-bold block">
                            Given Data
                          </span>
                          <ul className="space-y-0.5 text-white/80">
                            {ex.givenData.map((d, i) => (
                              <li key={i}>• <FormattedMathText text={d} /></li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {ex.requiredResult && (
                        <div className="p-3 rounded-lg bg-[#060914] border border-white/5 space-y-1">
                          <span className="text-white/40 uppercase text-[10px] font-mono font-bold block">
                            Required Result
                          </span>
                          <p className="text-amber-300 font-medium">
                            <FormattedMathText text={ex.requiredResult} />
                          </p>
                        </div>
                      )}
                      {ex.formulaUsed && (
                        <div className="p-3 rounded-lg bg-[#060914] border border-white/5 space-y-1">
                          <span className="text-white/40 uppercase text-[10px] font-mono font-bold block">
                            Key Theorem / Identity
                          </span>
                          <p className="text-cyan-300 font-mono text-[11.5px]">
                            <InlineMath math={ex.formulaUsed} />
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Step by step derivation */}
                  <div className="space-y-2.5 pt-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/50 block font-heading">
                      Step-by-Step Solution
                    </span>
                    <div className="space-y-2">
                      {ex.stepByStep.map((s, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-[#070B1A] border border-white/5 space-y-1.5"
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-cyan-500/15 text-cyan-300 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <span className="text-[13px] font-bold text-white font-heading">
                              {s.step}
                            </span>
                          </div>
                          <p className="text-[13px] text-white/80 pl-7 leading-relaxed font-sans">
                            <FormattedMathText text={s.explanation} />
                          </p>
                          {s.math && (
                            <div className="pl-7 pt-1">
                              <BlockMath math={s.math} />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Final Answer Banner */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-[#07131F] to-[#0A1728] border border-emerald-500/30 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block font-mono">
                        Final Answer / Result
                      </span>
                      <p className="text-[14px] font-bold text-white">
                        <FormattedMathText text={ex.finalAnswer} />
                      </p>
                    </div>
                  </div>

                  {/* Verification Reasoning */}
                  {ex.verificationReasoning && (
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[12.5px] text-white/70 flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white/90">Mathematical Check / Reasoning: </strong>
                        <FormattedMathText text={ex.verificationReasoning} />
                      </div>
                    </div>
                  )}

                  {/* Common Trap */}
                  {ex.commonTrapCallout && (
                    <div className="p-3 rounded-xl bg-rose-500/5 border border-rose-500/20 text-[12.5px] text-rose-300/90 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-rose-400 uppercase font-mono text-[10.5px] block">
                          Common IISER IAT Trap
                        </strong>
                        <FormattedMathText text={ex.commonTrapCallout} />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
