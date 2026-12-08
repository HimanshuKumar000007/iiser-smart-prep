import { useState } from 'react';
import { ChevronDown, ChevronUp, AlertTriangle, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { SIG_FIG_SOLVED_EXAMPLES, SigFigSolvedExample } from './sigFigDetailedReadData';

export function SigFigSolvedExamplesAccordion() {
  const [showAll, setShowAll] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>('sf-ex-1');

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
    ? SIG_FIG_SOLVED_EXAMPLES
    : SIG_FIG_SOLVED_EXAMPLES.slice(0, 4);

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
                  : 'bg-[#0B0F20] border-white/5 hover:border-white/10'
              }`}
            >
              {/* Card Header */}
              <button
                onClick={() => toggleExpand(ex.id)}
                className="w-full p-4 sm:p-5 flex items-start sm:items-center justify-between text-left gap-3 cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                      Example {ex.number}
                    </span>
                    <span className="text-[11px] font-semibold text-white/50 uppercase tracking-wider">
                      {ex.category}
                    </span>
                    <span
                      className={`text-[10.5px] px-2 py-0.5 rounded font-semibold ${
                        ex.difficulty === 'Easy'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : ex.difficulty === 'Medium'
                          ? 'bg-amber-500/10 text-amber-400'
                          : 'bg-violet-500/10 text-violet-400'
                      }`}
                    >
                      {ex.difficulty}
                    </span>
                  </div>
                  <h4 className="text-[15px] sm:text-[16px] font-bold text-white font-heading">
                    {ex.title}
                  </h4>
                </div>
                <div className="p-2 rounded-xl bg-white/5 text-white/70 hover:text-white shrink-0 mt-1 sm:mt-0">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {/* Card Body */}
              {isExpanded && (
                <div className="px-4 pb-5 sm:px-6 sm:pb-6 space-y-4 border-t border-white/5 pt-4">
                  {/* Problem Statement */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[#070A16] border border-white/5 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block font-heading">
                      Problem Statement
                    </span>
                    <p className="text-[14px] text-white/90 leading-relaxed whitespace-pre-line font-normal">
                      {ex.problemStatement}
                    </p>
                  </div>

                  {/* Given Data Chips */}
                  <div className="flex flex-wrap gap-2">
                    {ex.givenData.map((g, idx) => (
                      <div
                        key={idx}
                        className="px-3 py-1.5 rounded-lg bg-[#070A16] border border-white/5 text-[12px] flex items-center gap-1.5"
                      >
                        <span className="text-white/40 font-medium">{g.label}:</span>
                        <span className="text-cyan-300 font-mono font-bold">{g.value}</span>
                        <span className="text-white/30 text-[10.5px]">({g.sfOrDp})</span>
                      </div>
                    ))}
                  </div>

                  {/* Governing Rule */}
                  <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-[12.5px] text-cyan-200/90 flex items-start gap-2">
                    <BookOpen className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Governing Rule:</strong> {ex.governingRule}
                    </span>
                  </div>

                  {/* Step-by-Step Breakdown */}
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
                              className="py-1.5 px-3 rounded-lg bg-[#070D1F] border border-cyan-500/20 text-cyan-200 text-[13.5px] overflow-x-auto inline-block max-w-full"
                              dangerouslySetInnerHTML={{ __html: renderMath(st.mathExpression, false) }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Final Answer Badge */}
                  <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span className="text-[12.5px] font-bold font-heading uppercase tracking-wider">
                        Final Scientific Answer
                      </span>
                    </div>
                    <span className="text-[16px] font-mono font-bold text-white tracking-wide">
                      {ex.finalAnswer.value} {ex.finalAnswer.unit || ''}
                    </span>
                  </div>

                  {/* Important Learning Insight */}
                  <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 flex items-start gap-2.5 text-[12.5px] text-cyan-200/90 leading-relaxed">
                    <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-cyan-300 block mb-0.5">
                        Important Learning Insight:
                      </strong>
                      <span>{ex.examTrapInsight}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Expand/Collapse 6 More Solved Examples Button */}
      <div className="text-center pt-2">
        <button
          onClick={() => setShowAll(prev => !prev)}
          className="px-6 py-3 rounded-xl bg-[#0C1126] hover:bg-[#121938] border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 font-bold text-[13px] transition-all cursor-pointer inline-flex items-center gap-2 shadow-lg shadow-cyan-500/10"
        >
          {showAll ? (
            <>
              <span>Collapse to 4 Essential Examples</span>
              <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              <span>View 6 More Solved Examples (10 Total Master Exemplars)</span>
              <ChevronDown className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
