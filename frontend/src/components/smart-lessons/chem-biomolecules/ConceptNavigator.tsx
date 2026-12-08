import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CHEM_CH19_MODULES } from './chemBiomoleculesData';

interface ConceptNavigatorProps {
  currentIndex: number;
  totalCount: number;
  onSelect: (index: number) => void;
}

export const ConceptNavigator: React.FC<ConceptNavigatorProps> = ({
  currentIndex,
  totalCount,
  onSelect,
}) => {
  const current = CHEM_CH19_MODULES[currentIndex];
  const partColor =
    current.part === 'Part A'
      ? 'text-amber-300'
      : current.part === 'Part B'
      ? 'text-cyan-300'
      : 'text-emerald-300';

  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0B1122] px-3 py-2 text-xs">
      <button
        type="button"
        disabled={currentIndex === 0}
        onClick={() => onSelect(Math.max(0, currentIndex - 1))}
        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-slate-300 font-heading"
      >
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="hidden xs:inline">Prev</span>
      </button>

      <div className="flex items-center gap-2 truncate font-mono">
        <span className={partColor}>{current.part}</span>
        <span className="text-white/30">|</span>
        <span className="text-white font-semibold truncate">
          {String(current.moduleNumber).padStart(2, '0')} / {totalCount} · {current.shortTitle}
        </span>
      </div>

      <button
        type="button"
        disabled={currentIndex === totalCount - 1}
        onClick={() => onSelect(Math.min(totalCount - 1, currentIndex + 1))}
        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-slate-300 font-heading"
      >
        <span className="hidden xs:inline">Next</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
