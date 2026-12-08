import React from 'react';
import { CONCEPTS } from './chapter27Data';
import { Atom, Scale, Layers, ShieldAlert, Activity, Flame } from 'lucide-react';

interface ConceptNavigatorProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  totalConcepts: number;
}

const MODULE_ICONS = [
  Atom,        // Module 1: Atomic Masses & Composition
  Scale,       // Module 2: Size & Density
  Layers,      // Module 3: Binding Energy & Mass Defect
  ShieldAlert, // Module 4: Nuclear Force & Stability
  Activity,    // Module 5: Radioactivity & Decay
  Flame,       // Module 6: Nuclear Energy: Fission & Fusion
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
                  ? 'bg-gradient-to-br from-sky-500/20 via-sky-500/10 to-indigo-500/20 border border-sky-400/40 shadow-md shadow-sky-500/10'
                  : 'hover:bg-white/5 border border-transparent hover:border-white/10 text-slate-400 hover:text-slate-200'
              }`}
            >
              {/* Active glow indicator line */}
              {isActive && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-400 to-indigo-400 shadow-sm shadow-sky-400" />
              )}

              <div className="flex items-center justify-between w-full mb-1.5">
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    isActive
                      ? 'bg-sky-400/20 text-sky-300'
                      : 'bg-white/5 text-slate-400 group-hover:text-slate-300'
                  }`}
                >
                  MOD {idx + 1}
                </span>
                <Icon
                  className={`w-3.5 h-3.5 ${
                    isActive ? 'text-sky-400' : 'text-slate-400 group-hover:text-slate-300'
                  }`}
                />
              </div>

              <span
                className={`text-xs font-bold line-clamp-1 ${
                  isActive ? 'text-white' : 'text-slate-300'
                }`}
              >
                {concept.title.split(' and ')[0].split(' & ')[0]}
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
