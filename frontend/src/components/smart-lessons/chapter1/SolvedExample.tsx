import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, Calculator, Sparkles } from 'lucide-react';
import katex from 'katex';
import { SolvedExampleItem } from './chapter1Data';

export function SolvedExample({ example }: { example: SolvedExampleItem }) {
  const [isOpen, setIsOpen] = useState(true);

  const renderMath = (latexStr: string, isBlock = false) => {
    try {
      return katex.renderToString(latexStr, {
        displayMode: isBlock,
        throwOnError: false,
      });
    } catch {
      return latexStr;
    }
  };

  return (
    <div className="rounded-xl border border-white/10 bg-[#101527] overflow-hidden transition-all duration-300 hover:border-white/20">
      {/* Header Banner */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between p-4 bg-gradient-to-r from-violet-950/30 to-transparent cursor-pointer select-none border-b border-white/5 hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400 shrink-0">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10.5px] sm:text-[10px] font-bold uppercase tracking-wider text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20 font-heading">
                Solved Exemplar
              </span>
              {example.examTag && (
                <span className="text-[10.5px] sm:text-[10px] font-semibold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20 font-mono">
                  {example.examTag}
                </span>
              )}
            </div>
            <h4 className="text-[14.5px] sm:text-[14.5px] font-semibold text-white mt-1 leading-snug font-heading">
              {example.title}
            </h4>
          </div>
        </div>

        <button className="p-1.5 rounded-lg text-white/40 hover:text-white transition-colors">
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Problem Statement & Body */}
      {isOpen && (
        <div className="p-3.5 sm:p-5 space-y-4 text-[13.5px] sm:text-[13px] leading-relaxed">
          {/* Problem */}
          <div className="p-3 sm:p-3.5 rounded-xl bg-[#070A18] border border-white/5 text-white/95">
            <span className="text-[11px] sm:text-[10.5px] font-bold text-white/40 uppercase tracking-wider block mb-1 font-heading">
              Problem Statement
            </span>
            <p className="font-medium text-[13.5px] sm:text-[13.5px] leading-relaxed">{example.problem}</p>
          </div>

          {/* Stepped Solution: Given -> Formula -> Substitution -> Final Answer */}
          <div className="space-y-3 pt-1">
            {/* 1. GIVEN */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11.5px] sm:text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Step 1: Given Data</span>
              </div>
              <ul className="pl-4 space-y-1 list-disc text-white/80 text-[13px] sm:text-[12.5px]">
                {example.given.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            {/* 2. FORMULA */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11.5px] sm:text-[11px] font-bold uppercase tracking-wider text-violet-400 font-heading">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                <span>Step 2: Governing Formula</span>
              </div>
              <div className="p-3 rounded-lg bg-[#080B1A] border border-violet-500/20 text-center overflow-x-auto">
                <div
                  className="katex-formula text-[15px] sm:text-[14.5px] text-violet-200"
                  dangerouslySetInnerHTML={{ __html: renderMath(example.formula, true) }}
                />
              </div>
            </div>

            {/* 3. SUBSTITUTION */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11.5px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-400 font-heading">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Step 3: Algebraic Substitution</span>
              </div>
              <div className="p-3 rounded-lg bg-[#080B1A] border border-amber-500/20 text-center overflow-x-auto">
                <div
                  className="katex-formula text-[14.5px] sm:text-[14px] text-amber-200"
                  dangerouslySetInnerHTML={{ __html: renderMath(example.substitution, true) }}
                />
              </div>
            </div>

            {/* 4. FINAL ANSWER */}
            <div className="p-3.5 rounded-lg bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[11.5px] sm:text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  Final Answer:
                </span>
              </div>
              <div
                className="text-right text-[14.5px] sm:text-[14px] font-bold text-emerald-300"
                dangerouslySetInnerHTML={{ __html: renderMath(example.answer, false) }}
              />
            </div>

            {/* Explanation Note */}
            {example.explanation && (
              <p className="text-[12.5px] sm:text-[12px] text-white/50 italic pt-1">
                <strong className="text-white/70 font-medium not-italic">Key Insight:</strong> {example.explanation}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
