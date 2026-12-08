import { useState } from 'react';
import { AlertOctagon, CheckCircle2, ChevronDown, ChevronUp, Sparkles, Lightbulb } from 'lucide-react';
import { MISCONCEPTIONS_LIST, MisconceptionItem } from './siDetailedReadData';

export function SiMisconceptionDeck() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4 my-6">
      <div className="p-4 rounded-xl bg-gradient-to-r from-rose-950/20 via-[#0E1428] to-transparent border border-rose-500/20 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <AlertOctagon className="w-5 h-5 text-rose-400 shrink-0" />
          <div>
            <h4 className="text-[14px] font-bold text-white font-heading">
              10 Fatal Conceptual Traps in SI Units
            </h4>
            <p className="text-[12px] text-white/60">
              Tested year-after-year in competitive aptitude examinations. Click any card to read the underlying physical reasoning.
            </p>
          </div>
        </div>
        <span className="text-[11px] font-mono text-rose-300 bg-rose-950/40 px-2.5 py-1 rounded-full border border-rose-500/20">
          Negative Mark Busters
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {MISCONCEPTIONS_LIST.map((item) => {
          const isExpanded = expandedId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-white/10 bg-[#0C1124] p-4 sm:p-5 flex flex-col justify-between space-y-3.5 hover:border-white/20 transition-all shadow-md group"
            >
              <div className="space-y-3">
                {/* Incorrect belief */}
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                    ✕
                  </span>
                  <div className="text-[13px] text-rose-200/90 leading-snug">
                    <span className="text-[10px] uppercase font-bold text-rose-400 tracking-wider block font-heading">
                      Incorrect Student Belief #{item.id}
                    </span>
                    <span className="line-through decoration-rose-500/60">{item.incorrectBelief}</span>
                  </div>
                </div>

                {/* Correct understanding */}
                <div className="flex items-start gap-2.5 bg-emerald-950/20 rounded-xl p-3 border border-emerald-500/20">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-[12.5px] text-white/95 leading-snug">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider block font-heading">
                      Scientifically Correct Understanding
                    </span>
                    <span>{item.correctUnderstanding}</span>
                  </div>
                </div>

                {/* One line explanation */}
                <p className="text-[12px] text-white/60 italic pl-6 leading-relaxed">
                  "{item.oneLineExplanation}"
                </p>
              </div>

              {/* Expandable detailed analysis */}
              <div>
                {isExpanded && (
                  <div className="mt-2 pt-3 border-t border-white/5 text-[12px] text-white/75 leading-relaxed bg-[#060914] p-3 rounded-xl border border-white/5 animate-in fade-in duration-150">
                    <span className="text-[10px] uppercase font-bold text-cyan-400 block mb-1 font-heading">
                      Deep Dive Analysis:
                    </span>
                    {item.detailedAnalysis}
                  </div>
                )}

                <button
                  onClick={() => toggleExpand(item.id)}
                  className="mt-2 w-full py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] text-[11px] text-white/50 hover:text-white transition-colors flex items-center justify-center gap-1 cursor-pointer font-medium"
                >
                  <span>{isExpanded ? 'Hide Physics Analysis' : 'Why Students Make This Error'}</span>
                  {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
