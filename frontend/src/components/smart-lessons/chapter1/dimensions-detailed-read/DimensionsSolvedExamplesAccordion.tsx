import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';
import 'katex/dist/katex.min.css';
import { renderAccessibleKatex } from '../../shared/katexAccessibility';
import { DIMENSIONS_SOLVED_EXAMPLES, DimensionSolvedExample } from './dimensionsDetailedReadData';

export function DimensionsSolvedExamplesAccordion() {
  const [showAll, setShowAll] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>('dim-ex-1');

  const renderMath = (latexStr: string, isBlock = false) => {
    try {
      return renderAccessibleKatex(latexStr, isBlock);
    } catch {
      return `<span class="font-mono text-cyan-300">${latexStr}</span>`;
    }
  };

  const visibleExamples = showAll
    ? DIMENSIONS_SOLVED_EXAMPLES
    : DIMENSIONS_SOLVED_EXAMPLES.filter(e => e.isCore);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4">
      {/* Examples List */}
      <div className="space-y-3.5">
        {visibleExamples.map((ex, idx) => {
          const isExpanded = expandedId === ex.id;
          const displayNum = showAll ? ex.number : idx + 1;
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
                className="w-full p-4 sm:p-5 flex items-start sm:items-center justify-between text-left gap-3 cursor-pointer select-none"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 font-mono text-[11px] font-bold uppercase tracking-wider border border-cyan-500/20">
                      Example {String(displayNum).padStart(2, '0')}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-violet-500/10 text-violet-300 text-[11px] font-medium border border-violet-500/20">
                      {ex.category}
                    </span>
                    <span className="text-[11px] text-white/40">
                      • {ex.difficulty}
                    </span>
                  </div>
                  <h4 className="text-[14.5px] sm:text-[15.5px] font-bold text-white font-heading">
                    {ex.title}
                  </h4>
                </div>

                <div className="p-2 rounded-xl bg-white/5 text-white/70 hover:text-white transition-colors shrink-0">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {/* Card Body */}
              {isExpanded && (
                <div className="px-4 pb-5 sm:px-5 sm:pb-6 space-y-5 border-t border-white/5 pt-4">
                  {/* Problem Statement */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[#070A16] border border-white/5 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block font-heading">
                      Problem Statement
                    </span>
                    <p className="text-[13.5px] sm:text-[14px] text-white/90 leading-relaxed whitespace-pre-line">
                      {ex.problemStatement}
                    </p>
                  </div>

                  {/* Given Quantities & Formula */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-[#070A16] border border-white/5 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
                        Given Quantities & Dimensions
                      </span>
                      <ul className="text-[12.5px] text-white/80 space-y-1">
                        {ex.givenData.map((g, idx) => (
                          <li key={idx} className="flex items-center justify-between">
                            <span>{g.label}:</span>
                            <span className="font-mono text-cyan-300 font-bold">{g.dimension}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3 rounded-xl bg-[#070A16] border border-white/5 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-violet-400 block font-heading">
                        Governing Formula
                      </span>
                      <p className="text-[12.5px] text-white/80">
                        {ex.governingFormula}
                      </p>
                      <div
                        className="text-cyan-300 text-[14px] pt-0.5 font-mono"
                        dangerouslySetInnerHTML={{ __html: renderMath(ex.formulaLatex, false) }}
                      />
                    </div>
                  </div>

                  {/* Step-by-Step Derivation */}
                  <div className="space-y-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block font-heading">
                      Step-by-Step Dimensional Derivation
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
                        Final Dimensional Formula & SI Unit
                      </span>
                    </div>
                    <div className="text-right">
                      <span
                        className="text-[16px] font-mono font-bold text-white tracking-wide block"
                        dangerouslySetInnerHTML={{ __html: renderMath(ex.finalAnswer.dimensionalLatex, false) }}
                      />
                      <span className="text-[11.5px] text-white/50 font-mono">
                        SI Unit: {ex.finalAnswer.siUnit}
                      </span>
                    </div>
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

      {/* Show More / Less Toggle */}
      <div className="text-center pt-2">
        <button
          onClick={() => setShowAll(!showAll)}
          className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-cyan-300 hover:text-cyan-200 border border-white/10 text-[13px] font-bold transition-all inline-flex items-center gap-2 cursor-pointer font-heading"
        >
          <span>{showAll ? 'Show Fewer Examples (4 Core)' : '+ 2 More Solved Teaching Examples (Density & Power)'}</span>
          {showAll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
