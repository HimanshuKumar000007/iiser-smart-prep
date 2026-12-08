import React from 'react';
import { CHEM_CH9_MODULES } from './chemRedoxData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01ClassicalRedox } from './Module01ClassicalRedox';
import { Module02ElectronTransfer } from './Module02ElectronTransfer';
import { Module03OxidationNumber } from './Module03OxidationNumber';
import { Module04ReactionTypes } from './Module04ReactionTypes';
import { Module05OxNumberBalancing } from './Module05OxNumberBalancing';
import { Module06IonElectronBalancing } from './Module06IonElectronBalancing';
import { Module07RedoxStoichiometry } from './Module07RedoxStoichiometry';
import { Module08ElectrodeProcesses } from './Module08ElectrodeProcesses';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Classical oxidation (oxygen gain / hydrogen loss) and reduction (oxygen loss / hydrogen gain) always occur simultaneously, yet reactions like 2Na + Cl₂ → 2NaCl show that full redox generality requires electron accounting.',
  'Under the electronic OIL RIG framework, reducing agents lose electrons (oxidized) while oxidizing agents gain electrons (reduced), strictly conserving electron transfer across closed equations.',
  'Oxidation numbers enforce charge conservation Σ nᵢxᵢ = Q across ionic and covalent compounds, with essential exceptions for peroxides (−1), superoxides (−1/2), hydrides (−1), OF₂ (+2), and site-specific structural averages.',
  'Changes in oxidation numbers distinguish redox processes (combination, decomposition, displacement, disproportionation, comproportionation) from non-redox acid–base and precipitation reactions.',
  'The oxidation-number balancing method multiplies per-atom Δx by affected atom counts per formula unit, scaling reagents so total electron equivalents lost equal total electron equivalents gained.',
  'Splitting reactions into half-reactions and balancing with H₂O, H⁺, e⁻ (plus OH⁻ neutralization for basic media) guarantees rigorous atom and charge conservation across medium-dependent MnO₄⁻ and Cr₂O₇²⁻ pathways.',
  'Electron-equivalent factors (n_f) and equivalent mass (E = M/n_f) depend explicitly on the chosen reaction pathway, governing limiting-reactant redox stoichiometry and solution titrations (M₁V₁n_f1 = M₂V₂n_f2).',
  'Separating oxidation (anode) and reduction (cathode) with an external metallic conductor and an internal ionic salt bridge transforms spontaneous redox energy directly into galvanic cell potential E°_cell = E°_cathode − E°_anode.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH9_MODULES[currentConceptIndex] || CHEM_CH9_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01ClassicalRedox />;
      case 1:
        return <Module02ElectronTransfer />;
      case 2:
        return <Module03OxidationNumber />;
      case 3:
        return <Module04ReactionTypes />;
      case 4:
        return <Module05OxNumberBalancing />;
      case 5:
        return <Module06IonElectronBalancing />;
      case 6:
        return <Module07RedoxStoichiometry />;
      case 7:
        return <Module08ElectrodeProcesses />;
      default:
        return <Module01ClassicalRedox />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH9_MODULES.length}
        onSelect={onSelectConcept}
      />

      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0F152A] to-[#080B18] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-amber-300 uppercase tracking-wider">
          <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30">
            Module {String(mod.moduleNumber).padStart(2, '0')}
          </span>
          <span className="text-white/40">•</span>
          <span className="text-cyan-300">{mod.partTitle}</span>
          <span className="text-white/40">•</span>
          <span className="text-slate-400">{mod.readTime}</span>
        </div>
        <h2 className="text-lg sm:text-2xl font-extrabold text-white font-heading mt-2 tracking-tight">
          {mod.title}
        </h2>
        <p className="text-xs sm:text-sm text-white/65 mt-1 leading-relaxed">{mod.subtitle}</p>
      </div>

      {renderModule()}

      <ModuleFooter
        currentIndex={currentConceptIndex}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onSelectConcept}
        synthesis={MODULE_SYNTHESES[currentConceptIndex]}
      />
    </div>
  );
};
