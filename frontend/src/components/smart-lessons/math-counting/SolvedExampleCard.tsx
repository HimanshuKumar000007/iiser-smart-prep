import React, { useState } from 'react';
import { ChevronDown, CheckCircle, HelpCircle, Lightbulb, Award } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export interface SolvedExampleData {
  id: string | number;
  title: string;
  difficulty?: 'Standard' | 'Advanced' | 'IISER IAT High-Yield' | 'JEE Main / IAT';
  targetExam?: string;
  problem: string;
  problemMath?: string;
  strategy?: string;
  steps: {
    title: string;
    description: string;
    math?: string;
  }[];
  keyTakeaway?: string;
  finalAnswer: string;
}

export function SolvedExampleCard({
  example,
  defaultExpanded = false,
}: {
  example: SolvedExampleData;
  defaultExpanded?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const getDifficultyColor = (diff?: string) => {
    switch (diff) {
      case 'IISER IAT High-Yield':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Advanced':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'JEE Main / IAT':
        return 'bg-violet-500/20 text-violet-300 border-violet-500/40';
      default:
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
    }
  };

  return (
    <div className="rounded-2xl bg-[#090D22] border border-white/10 overflow-hidden shadow-lg transition-all hover:border-white/20">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
      >
        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-white/10 text-white/80 border border-white/10">
              Example {example.id}
            </span>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${getDifficultyColor(
                example.difficulty
              )}`}
            >
              {example.difficulty || 'Standard'}
            </span>
            {example.targetExam && (
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20">
                {example.targetExam}
              </span>
            )}
          </div>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">{example.title}</h4>
        </div>
        <div className="flex items-center gap-2 shrink-0 pt-1">
          <span className="text-xs text-white/40 font-mono hidden sm:inline">
            {isExpanded ? 'Collapse' : 'Show Solution'}
          </span>
          <div
            className={`w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center transition-transform duration-200 ${
              isExpanded ? 'rotate-180 bg-amber-500/20 border-amber-500/40 text-amber-300' : 'text-white/60'
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </button>

      {/* Problem Prompt */}
      <div className="px-4 sm:px-5 pb-4 pt-1 border-b border-white/5 bg-[#060918]/60">
        <div className="flex items-start gap-2.5">
          <HelpCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-[13.5px] text-white/85 leading-relaxed">
            <p className="font-sans">{example.problem}</p>
            {example.problemMath && <BlockMath math={example.problemMath} />}
          </div>
        </div>
      </div>

      {/* Expanded Solution Body */}
      {isExpanded && (
        <div className="p-4 sm:p-5 space-y-4 bg-[#070B1E]/90 animate-fadeIn">
          {example.strategy && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-[13px] text-amber-200/90 leading-relaxed">
                <span className="font-bold text-amber-300">Solution Strategy: </span>
                {example.strategy}
              </div>
            </div>
          )}

          {/* Step-by-Step Breakdown */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono uppercase tracking-wider text-white/50 font-bold">Step-by-Step Derivation</h5>
            {example.steps.map((step, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 hover:border-white/10 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <h6 className="text-xs sm:text-[13px] font-bold text-white/90">{step.title}</h6>
                </div>
                <p className="text-xs sm:text-[13px] text-white/70 pl-7 leading-relaxed font-sans">{step.description}</p>
                {step.math && (
                  <div className="pl-7 pt-1">
                    <BlockMath math={step.math} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Final Answer Banner */}
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block">Final Result</span>
                <span className="text-xs sm:text-sm font-bold text-white font-mono">{example.finalAnswer}</span>
              </div>
            </div>
          </div>

          {/* Key Takeaway */}
          {example.keyTakeaway && (
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-2 text-xs text-white/70">
              <Award className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-white/90">IISER IAT Tip: </strong>
                {example.keyTakeaway}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function SolvedExamplesAccordion({ examples }: { examples: SolvedExampleData[] }) {
  return (
    <div className="space-y-4">
      {examples.map((ex, idx) => (
        <SolvedExampleCard key={ex.id} example={ex} defaultExpanded={idx === 0} />
      ))}
    </div>
  );
}
