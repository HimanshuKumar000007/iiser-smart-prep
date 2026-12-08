import React from 'react';
import { CONCEPTS } from './chapter28Data';
import { Layers, Atom, Sparkles, ShieldAlert, Activity, RefreshCw } from 'lucide-react';

interface ConceptNavigatorProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  totalConcepts: number;
}

const MODULE_ICONS = [
  Layers,      // Module 1: Classification & Bands
  Atom,        // Module 2: Intrinsic Semiconductors
  Sparkles,    // Module 3: Extrinsic Doping
  ShieldAlert, // Module 4: p-n Junction
  Activity,    // Module 5: Diode Biasing
  RefreshCw,   // Module 6: Rectifier
];

export const ConceptNavigator: React.FC<ConceptNavigatorProps> = ({
  currentConceptIndex,
  onSelectConcept,
}) => {
  return (
    <div className="w-full mb-8">
      {/* Module Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 p-1.5 bg-[#080C1F]/90 rounded-2xl border border-[#1E2342] shadow-inner">
        {CONCEPTS.map((concept, idx) => {
          const isActive = idx === currentConceptIndex;
          const Icon = MODULE_ICONS[idx % MODULE_ICONS.length];

          return (
            <button
              key={concept.id}
              onClick={() => onSelectConcept(idx)}
              className={`flex flex-col items-start p-3 rounded-xl transition-all text-left relative overflow-hidden group cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-br from-amber-500/20 via-amber-500/10 to-orange-500/20 border border-amber-400/40 shadow-md shadow-amber-500/10'
                  : 'hover:bg-white/5 border border-transparent hover:border-white/10 text-slate-400 hover:text-slate-200'
              }`}
            >
              {/* Active glow indicator line */}
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400 shadow-sm shadow-amber-400" />
              )}

              <div className="flex items-center justify-between w-full mb-1.5">
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    isActive
                      ? 'bg-amber-400/20 text-amber-300'
                      : 'bg-white/5 text-slate-400 group-hover:text-slate-300'
                  }`}
                >
                  MOD {idx + 1}
                </span>
                <Icon
                  className={`w-3.5 h-3.5 ${
                    isActive ? 'text-amber-400' : 'text-slate-400 group-hover:text-slate-300'
                  }`}
                />
              </div>

              <span
                className={`text-xs font-bold line-clamp-1 ${
                  isActive ? 'text-white' : 'text-slate-300'
                }`}
              >
                {concept.title.split(' of ')[0].split(' as a ')[0]}
              </span>

              <span className="text-[10px] text-slate-400 mt-0.5 font-mono">
                {concept.estimatedMinutes} min
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default ConceptNavigator;
