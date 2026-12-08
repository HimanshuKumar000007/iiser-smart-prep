import { useState } from 'react';
import { ChevronDown, ChevronUp, Check, ListChecks } from 'lucide-react';
import { LEARNING_OUTCOMES } from './chapter1Data';

export function WhatYouWillLearn() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="rounded-xl border border-white/5 bg-[#0A0D1E] overflow-hidden transition-all duration-300">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-3.5 px-4 text-left hover:bg-white/[0.02] transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <ListChecks className="w-4 h-4 text-cyan-400" />
          <span className="text-[13px] font-semibold text-white/90">
            What You'll Learn in this Chapter
          </span>
          <span className="text-[11px] text-white/40 hidden sm:inline">
            ({LEARNING_OUTCOMES.length} key competencies)
          </span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-white/50">
          <span>{isExpanded ? 'Hide' : 'View'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </div>
      </button>

      {isExpanded && (
        <div className="p-4 pt-1 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[12.5px] text-white/70">
          {LEARNING_OUTCOMES.map((outcome, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <div className="w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-2.5 h-2.5 text-emerald-400" />
              </div>
              <span className="leading-snug">{outcome}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
