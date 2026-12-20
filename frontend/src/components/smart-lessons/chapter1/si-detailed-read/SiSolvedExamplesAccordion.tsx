import { useState, useMemo } from 'react';
import { Calculator, ChevronDown, ChevronUp, CheckCircle, Sparkles, Filter, ShieldAlert } from 'lucide-react';
import 'katex/dist/katex.min.css';
import { renderAccessibleKatex } from '../../shared/katexAccessibility';
import { SOLVED_EXAMPLES_DETAILED, SolvedExampleDetailed } from './siDetailedReadData';

export function SiSolvedExamplesAccordion() {
  const [showAllMore, setShowAllMore] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Level 1' | 'Level 2' | 'Level 3'>('All');
  const [openMap, setOpenMap] = useState<Record<string, boolean>>(() => {
    // Default open first 2 essential examples
    return { 'ex-01': true, 'ex-03': false, 'ex-05': false, 'ex-06': false };
  });

  const CORE_EXAMPLE_IDS = ['ex-01', 'ex-03', 'ex-05', 'ex-06'];

  const toggleExample = (id: string) => {
    setOpenMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const allOpen: Record<string, boolean> = {};
    SOLVED_EXAMPLES_DETAILED.forEach((e) => (allOpen[e.id] = true));
    setOpenMap(allOpen);
  };

  const collapseAll = () => {
    setOpenMap({});
  };

  const displayedExamples = useMemo(() => {
    if (!showAllMore) {
      // 4 essential examples
      return CORE_EXAMPLE_IDS.map((id) =>
        SOLVED_EXAMPLES_DETAILED.find((e) => e.id === id)
      ).filter(Boolean) as SolvedExampleDetailed[];
    }
    return SOLVED_EXAMPLES_DETAILED.filter((e) => {
      if (activeFilter === 'All') return true;
      if (activeFilter === 'Level 1') return e.level.includes('Level 1');
      if (activeFilter === 'Level 2') return e.level.includes('Level 2');
      if (activeFilter === 'Level 3') return e.level.includes('Level 3');
      return true;
    });
  }, [showAllMore, activeFilter]);

  const renderMath = (latexStr: string, isBlock = false) => {
    try {
      return renderAccessibleKatex(latexStr, isBlock);
    } catch {
      return `<span class="font-mono text-cyan-300">${latexStr}</span>`;
    }
  };

  return (
    <div className="space-y-5 my-6">
      {/* Filter and Expand Controls */}
      {showAllMore ? (
        <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-white/10">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11.5px] font-bold uppercase text-white/50 tracking-wider font-heading mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-cyan-400" />
              Filter:
            </span>
            {(['All', 'Level 1', 'Level 2', 'Level 3'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setActiveFilter(lvl)}
                className={`px-3 py-1 rounded-xl text-[12px] font-medium transition-all cursor-pointer border ${
                  activeFilter === lvl
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 font-bold'
                    : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10 hover:text-white'
                }`}
              >
                {lvl === 'All' ? 'All (10 Solved Examples)' : lvl}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={expandAll}
              className="text-[11.5px] text-white/50 hover:text-cyan-300 transition-colors cursor-pointer"
            >
              Expand All
            </button>
            <span className="text-white/20">•</span>
            <button
              onClick={collapseAll}
              className="text-[11.5px] text-white/50 hover:text-cyan-300 transition-colors cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[12px] text-white/60">
          <span className="font-heading font-semibold text-cyan-300">
            4 Core Solved Examples (Initially Visible)
          </span>
          <button
            onClick={() => setShowAllMore(true)}
            className="text-[11.5px] text-cyan-400 hover:text-cyan-300 underline underline-offset-4 cursor-pointer"
          >
            View all 10 examples →
          </button>
        </div>
      )}

      {/* Accordion List */}
      <div className="space-y-4">
        {displayedExamples.map((ex, displayIdx) => {
          const isOpen = !!openMap[ex.id];
          const displayNum = showAllMore ? ex.number : displayIdx + 1;
          const isLvl1 = ex.level.includes('Level 1');
          const isLvl2 = ex.level.includes('Level 2');
          const isLvl3 = ex.level.includes('Level 3');

          const badgeColor = isLvl1
            ? 'text-cyan-400 bg-cyan-950/40 border-cyan-500/20'
            : isLvl2
            ? 'text-violet-400 bg-violet-950/40 border-violet-500/20'
            : 'text-amber-400 bg-amber-950/40 border-amber-500/20';

          return (
            <div
              key={ex.id}
              className="rounded-2xl border border-white/10 bg-[#0C1224] overflow-hidden transition-all duration-200 hover:border-white/20 shadow-md"
            >
              {/* Header Accordion Bar */}
              <div
                onClick={() => toggleExample(ex.id)}
                className="flex items-center justify-between p-4 sm:p-5 bg-gradient-to-r from-white/[0.02] to-transparent cursor-pointer select-none hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400 shrink-0 font-bold font-mono text-[13px]">
                    {String(displayNum).padStart(2, '0')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border font-heading ${badgeColor}`}>
                        {ex.level}
                      </span>
                    </div>
                    <h4 className="text-[14.5px] sm:text-[15px] font-bold text-white mt-1 leading-snug font-heading">
                      {ex.title}
                    </h4>
                  </div>
                </div>

                <button className="p-1.5 rounded-lg text-white/40 hover:text-white transition-colors">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* Body */}
              {isOpen && (
                <div className="p-4 sm:p-6 border-t border-white/10 space-y-4 text-[13.5px] leading-relaxed bg-[#080D1D]/90">
                  {/* Problem Statement */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[#0F162D] border border-white/5 space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
                      Problem Statement
                    </span>
                    <p className="text-white/95 font-medium whitespace-pre-line text-[14px]">
                      {ex.problem}
                    </p>
                  </div>

                  {/* Given Data & Concept */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#090E20] border border-white/5 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-white/50 block font-heading">
                        Given Information
                      </span>
                      <ul className="pl-4 list-disc space-y-1 text-white/80 text-[12.5px]">
                        {ex.given.map((g, idx) => (
                          <li key={idx}>{g}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#090E20] border border-white/5 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-violet-400 block font-heading">
                        Governing Physics Concept
                      </span>
                      <p className="text-[12.5px] text-white/80 leading-relaxed">
                        {ex.concept}
                      </p>
                    </div>
                  </div>

                  {/* Formula Display */}
                  {ex.formulaLatex && (
                    <div className="p-3 rounded-xl bg-[#060914] border border-violet-500/20 text-center overflow-x-auto">
                      <span className="text-[10px] text-violet-400 uppercase font-bold block mb-1 font-heading">
                        Working Formula
                      </span>
                      <div
                        className="katex-formula text-[15px] sm:text-[16px] text-cyan-200 inline-block font-mono"
                        dangerouslySetInnerHTML={{ __html: renderMath(ex.formulaLatex, true) }}
                      />
                    </div>
                  )}

                  {/* Step-by-Step Solution */}
                  <div className="space-y-3 pt-1">
                    <span className="text-[11.5px] font-bold uppercase tracking-wider text-white/50 block font-heading">
                      Step-by-Step Solution:
                    </span>
                    {ex.solutionSteps.map((step) => (
                      <div
                        key={step.stepNumber}
                        className="p-3.5 rounded-xl bg-[#0B1024] border border-white/5 space-y-2"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-[11px] flex items-center justify-center font-mono shrink-0">
                            {step.stepNumber}
                          </span>
                          <h5 className="text-[13px] font-bold text-white font-heading">
                            {step.stepTitle}
                          </h5>
                        </div>
                        <p className="text-[13px] text-white/80 whitespace-pre-line pl-7">
                          {step.explanation}
                        </p>
                        {step.mathLatex && (
                          <div className="pl-7 py-1 text-cyan-200 overflow-x-auto font-mono text-[13.5px]">
                            <div
                              dangerouslySetInnerHTML={{ __html: renderMath(step.mathLatex, true) }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Final Answer Banner */}
                  <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/40 via-[#0A1224] to-emerald-950/20 border border-emerald-500/30 flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                      <div>
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-400 block font-heading">
                          Final Answer
                        </span>
                        <span className="text-[15px] font-bold text-white font-mono">
                          {ex.finalAnswer}
                        </span>
                      </div>
                    </div>
                    {ex.finalAnswerLatex && (
                      <div
                        className="text-emerald-300 font-mono text-[14px]"
                        dangerouslySetInnerHTML={{ __html: renderMath(ex.finalAnswerLatex) }}
                      />
                    )}
                  </div>

                  {/* Exam Insight & Trap */}
                  <div className="p-3 rounded-xl bg-violet-950/20 border border-violet-500/25 flex items-start gap-2.5 text-[12.5px] text-violet-200/90">
                    <Sparkles className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-violet-300">Exam-Style Insight & Trap:</strong> {ex.examInsight}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Expand / Collapse Button for 6 Additional Solved Examples */}
      <div className="pt-2">
        {!showAllMore ? (
          <button
            onClick={() => setShowAllMore(true)}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-[#10182A] to-violet-950/40 hover:from-cyan-950/60 hover:to-violet-950/60 border border-cyan-500/30 hover:border-cyan-400 text-cyan-200 hover:text-white font-bold text-[13.5px] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md font-heading group"
          >
            <Sparkles className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>View 6 More Solved Examples (Force, Joule, Volt, Ohm, Scaling & Writing Traps)</span>
            <ChevronDown className="w-4 h-4 text-cyan-400 ml-1 group-hover:translate-y-0.5 transition-transform" />
          </button>
        ) : (
          <div className="flex justify-center pt-2">
            <button
              onClick={() => setShowAllMore(false)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white text-[12.5px] font-medium flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <ChevronUp className="w-4 h-4 text-white/50" />
              <span>Show Fewer Examples (Return to 4 Core Problems)</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
