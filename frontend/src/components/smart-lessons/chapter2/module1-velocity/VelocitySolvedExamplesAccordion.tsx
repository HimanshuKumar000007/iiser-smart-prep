import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, AlertTriangle, Sparkles, BookOpen } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { VELOCITY_SOLVED_EXAMPLES, VelocitySolvedExample } from './velocityDetailedReadData';

export function VelocitySolvedExamplesAccordion() {
  const [showAll, setShowAll] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>('vel-ex-1');

  const renderMath = (latexStr: string, isBlock = false) => {
    try {
      return katex.renderToString(latexStr, {
        displayMode: isBlock,
        throwOnError: false,
        output: 'html',
      });
    } catch {
      return `<span class="font-mono text-cyan-300">${latexStr}</span>`;
    }
  };

  const visibleExamples = showAll
    ? VELOCITY_SOLVED_EXAMPLES
    : VELOCITY_SOLVED_EXAMPLES.filter(e => e.isCore);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4">
      {/* Examples List */}
      <div className="space-y-3.5">
        {visibleExamples.map((ex) => {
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
                className="p-3 sm:p-5 flex items-start sm:items-center justify-between gap-2.5 sm:gap-3 cursor-pointer select-none"
              >
                <div className="flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5 sm:mt-0 ${
                      ex.isCore
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                        : 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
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
                          Core
                        </span>
                      )}
                    </div>
                    <h4 className="text-[13.5px] sm:text-[15.5px] font-bold text-white font-heading leading-snug">
                      {ex.title}
                    </h4>
                  </div>
                </div>
                <div className="text-white/40 pt-1 sm:pt-0 shrink-0">
                  {isExpanded ? <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" /> : <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />}
                </div>
              </div>

              {/* Collapsible Content */}
              {isExpanded && (
                <div className="px-2.5 pb-4 sm:px-6 sm:pb-6 space-y-3 sm:space-y-4 border-t border-white/5 pt-3 sm:pt-4">
                  {/* Problem Statement */}
                  <div className="p-3 sm:p-4 rounded-xl bg-[#060814] border border-white/5 space-y-1.5">
                    <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
                      Problem Context & Questions
                    </span>
                    <p className="text-[13.5px] text-white/90 leading-relaxed whitespace-pre-line">
                      {ex.problemStatement}
                    </p>
                  </div>

                  {/* Physical Assumptions */}
                  <div className="p-3.5 rounded-xl bg-[#080D20] border border-white/5 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block font-heading">
                      Physical Setup & Known Values
                    </span>
                    <ul className="space-y-1 text-[12.5px] text-white/70">
                      {ex.physicalAssumptions.map((p, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Step-by-Step Derivation */}
                  <div className="space-y-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block font-heading">
                      Step-by-Step Derivation & Verification
                    </span>
                    {ex.steps.map((st) => (
                      <div
                        key={st.stepNumber}
                        className="p-3.5 rounded-xl bg-[#070A16] border border-white/5 space-y-2"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-[11px] flex items-center justify-center shrink-0">
                            {st.stepNumber}
                          </span>
                          <span className="text-[13.5px] font-semibold text-white">
                            {st.title}
                          </span>
                        </div>
                        <p className="text-[13px] text-white/75 leading-relaxed pl-7">
                          {st.detail}
                        </p>
                        {st.mathExpression && (
                          <div className="pl-7 pt-1">
                            <div
                              className="py-1.5 px-3 rounded-lg bg-[#070D1F] border border-cyan-500/20 text-cyan-200 text-[13.5px] overflow-x-auto inline-block max-w-full font-mono"
                              dangerouslySetInnerHTML={{ __html: renderMath(st.mathExpression, false) }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Final Result Card */}
                  <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 space-y-1.5">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span className="text-[12.5px] font-bold font-heading uppercase tracking-wider">
                        Final Scientific Answer
                      </span>
                    </div>
                    <div className="text-[15px] sm:text-[16px] font-mono font-bold text-white tracking-wide pl-7">
                      {ex.finalResult.value}
                    </div>
                    <p className="text-[12px] text-emerald-200/80 leading-relaxed pl-7">
                      {ex.finalResult.interpretation}
                    </p>
                  </div>

                  {/* Exam Trap Insight */}
                  <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 flex items-start gap-2.5 text-[12.5px] text-cyan-200/90 leading-relaxed">
                    <AlertTriangle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{ex.examTrapInsight}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Expand More Examples Control */}
      <div className="text-center pt-2">
        <button
          onClick={() => setShowAll(!showAll)}
          className="px-5 py-2.5 rounded-xl bg-[#090D20] hover:bg-[#101732] border border-cyan-500/30 text-cyan-300 font-medium text-[13px] transition-all cursor-pointer shadow-md inline-flex items-center gap-2"
        >
          <BookOpen className="w-4 h-4" />
          <span>
            {showAll
              ? 'Collapse to Core 4 Examples'
              : `Explore ${VELOCITY_SOLVED_EXAMPLES.length - 4} Additional Advanced Solved Applications`}
          </span>
          {showAll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
