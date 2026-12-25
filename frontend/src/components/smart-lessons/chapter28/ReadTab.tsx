import React from 'react';
import { EnergyBandDetailedRead } from './module1-classification/EnergyBandDetailedRead';
import { IntrinsicSemiconductorDetailedRead } from './module2-intrinsic/IntrinsicSemiconductorDetailedRead';
import { DopingDetailedRead } from './module3-extrinsic/DopingDetailedRead';
import { PnJunctionDetailedRead } from './module4-pn-junction/PnJunctionDetailedRead';
import { DiodeBiasingDetailedRead } from './module5-diode/DiodeBiasingDetailedRead';
import { RectifierDetailedRead } from './module6-rectifier/RectifierDetailedRead';
import { CONCEPTS } from './chapter28Data';
import { ChevronLeft, ChevronRight, CheckCircle2, Award } from 'lucide-react';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  completedConcepts: boolean[];
  onToggleComplete: (index: number) => void;
}

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  completedConcepts,
  onToggleComplete,
}) => {
  const safeIndex = currentConceptIndex >= 0 && currentConceptIndex < CONCEPTS.length ? currentConceptIndex : 0;
  const currentConcept = CONCEPTS[safeIndex] || CONCEPTS[0];
  const isCompleted = completedConcepts[safeIndex];

  const handlePrev = () => {
    if (safeIndex > 0) {
      onSelectConcept(safeIndex - 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (safeIndex < CONCEPTS.length - 1) {
      onSelectConcept(safeIndex + 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Top Concept Navigator (Prev / Next & Current Concept Pill) */}
      <div className="w-full">
        <div className="flex items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl bg-white/[0.03] border border-white/5">
          <button
            onClick={handlePrev}
            disabled={safeIndex === 0}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              safeIndex === 0
                ? 'opacity-30 cursor-not-allowed text-white/40'
                : 'hover:bg-white/10 text-white/80 hover:text-white'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          <div className="text-center">
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-amber-400 block font-semibold">
              Concept {safeIndex + 1} of {CONCEPTS.length}
            </span>
            <span className="text-xs sm:text-sm md:text-base font-bold text-white font-heading truncate max-w-[200px] sm:max-w-xs md:max-w-md block">
              {currentConcept.title}
            </span>
          </div>

          <button
            onClick={handleNext}
            disabled={safeIndex === CONCEPTS.length - 1}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              safeIndex === CONCEPTS.length - 1
                ? 'opacity-30 cursor-not-allowed text-white/40'
                : 'bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold shadow-md hover:brightness-110'
            }`}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Module Content */}
      <div className="min-h-[500px]">
        {safeIndex === 0 && <EnergyBandDetailedRead onNext={handleNext} />}
        {safeIndex === 1 && <IntrinsicSemiconductorDetailedRead />}
        {safeIndex === 2 && <DopingDetailedRead />}
        {safeIndex === 3 && <PnJunctionDetailedRead />}
        {safeIndex === 4 && <DiodeBiasingDetailedRead />}
        {safeIndex === 5 && <RectifierDetailedRead />}
      </div>

      {/* Bottom Sticky Action Bar: Prev / Mark Completed / Next */}
      <div className="mt-12 pt-6 border-t border-[#272B4B] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#080C1F]/60 p-4 rounded-2xl backdrop-blur-sm">
        <button
          onClick={handlePrev}
          disabled={safeIndex === 0}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            safeIndex > 0
              ? 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
              : 'opacity-30 cursor-not-allowed text-slate-500 border border-transparent'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          Previous Module
        </button>

        <button
          onClick={() => onToggleComplete(safeIndex)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
              : 'bg-white/5 hover:bg-white/10 text-white/80 border-white/10'
          }`}
        >
          <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-emerald-400' : 'text-slate-400'}`} />
          {isCompleted ? 'Module Completed' : 'Mark Module Complete'}
        </button>

        {safeIndex < CONCEPTS.length - 1 ? (
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold hover:brightness-110 shadow-md"
          >
            Next Module
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>Chapter Complete — Semiconductor Electronics</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadTab;
