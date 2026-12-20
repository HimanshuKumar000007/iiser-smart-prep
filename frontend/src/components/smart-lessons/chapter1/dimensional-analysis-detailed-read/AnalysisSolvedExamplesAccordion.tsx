import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, AlertTriangle, Sparkles, BookOpen } from 'lucide-react';
import 'katex/dist/katex.min.css';
import { renderAccessibleKatex } from '../../shared/katexAccessibility';
import { ANALYSIS_SOLVED_EXAMPLES, AnalysisSolvedExample } from './dimensionalAnalysisDetailedReadData';

export function AnalysisSolvedExamplesAccordion() {
  const [showAll, setShowAll] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>('analysis-ex-1');

  const renderMath = (latexStr: string, isBlock = false) => {
    try {
      return renderAccessibleKatex(latexStr, isBlock);
    } catch {
      return `<span class="font-mono text-cyan-300">${latexStr}</span>`;
    }
  };

  const visibleExamples = showAll
    ? ANALYSIS_SOLVED_EXAMPLES
    : ANALYSIS_SOLVED_EXAMPLES.filter(e => e.isCore);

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
                      Application {String(displayNum).padStart(2, '0')}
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

                  {/* Physical Assumptions if present */}
                  {ex.physicalAssumptions && ex.physicalAssumptions.length > 0 && (
                    <div className="p-3 rounded-xl bg-[#070A16] border border-amber-500/20 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block font-heading">
                        Key Assumptions & Dimensionless Constants
                      </span>
                      <ul className="list-disc list-inside space-y-1 text-[12.5px] text-white/80">
                        {ex.physicalAssumptions.map((asmp, idx) => (
                          <li key={idx}>{asmp}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Starting Physical Equation / Formula */}
                  <div className="p-3 rounded-xl bg-[#070A16] border border-white/5 space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
                      Starting Hypothesis / Relation
                    </span>
                    <div
                      className="text-cyan-300 text-[14px] font-mono overflow-x-auto"
                      dangerouslySetInnerHTML={{ __html: renderMath(ex.equationLatex, false) }}
                    />
                  </div>

                  {/* Step-by-Step Derivation */}
                  <div className="space-y-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block font-heading">
                      Step-by-Step Solution Logic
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
                              className="py-1.5 px-3 rounded-lg bg-[#070D1F] border border-cyan-500/20 text-cyan-200 text-[13px] overflow-x-auto inline-block max-w-full font-mono"
                              dangerouslySetInnerHTML={{ __html: renderMath(st.mathExpression, false) }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Final Result Deduction */}
                  <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span className="text-[12.5px] font-bold font-heading uppercase tracking-wider">
                        Deduction Result
                      </span>
                    </div>
                    <div className="text-right">
                      <span
                        className="text-[15px] font-mono font-bold text-white tracking-wide block"
                        dangerouslySetInnerHTML={{ __html: renderMath(ex.finalResult.deductionLatex, false) }}
                      />
                      <span className="text-[12px] text-emerald-300/80">
                        {ex.finalResult.deduction}
                      </span>
                    </div>
                  </div>

                  {/* What it Proves & What it Does NOT Prove */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[12px]">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>What Dimensional Analysis Proves</span>
                      </div>
                      <p className="text-[12px] text-white/70 leading-relaxed">
                        {ex.whatItProvesAndDoesNotProve.whatItProves}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1">
                      <div className="flex items-center gap-1.5 text-rose-400 font-semibold text-[12px]">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>What It CANNOT Prove</span>
                      </div>
                      <p className="text-[12px] text-white/70 leading-relaxed">
                        {ex.whatItProvesAndDoesNotProve.whatItDoesNotProve}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Show More / Show Less Toggle Button */}
      {ANALYSIS_SOLVED_EXAMPLES.length > 4 && (
        <div className="pt-2 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[13px] font-medium transition-all cursor-pointer shadow-sm"
          >
            {showAll ? (
              <>
                <ChevronUp className="w-4 h-4 text-cyan-400" />
                <span>Show Core 4 Examples Only</span>
              </>
            ) : (
              <>
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>View All {ANALYSIS_SOLVED_EXAMPLES.length} Solved Applications (+{ANALYSIS_SOLVED_EXAMPLES.length - 4} Advanced)</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
