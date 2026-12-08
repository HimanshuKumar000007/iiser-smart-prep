import React from 'react';
import { CHEM_CH14_MODULES } from './chemHydrocarbonsData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01Classification } from './Module01Classification';
import { Module02AlkanesPrepProps } from './Module02AlkanesPrepProps';
import { Module03AlkanesReactions } from './Module03AlkanesReactions';
import { Module04Conformations } from './Module04Conformations';
import { Module05AlkenesPrepGeom } from './Module05AlkenesPrepGeom';
import { Module06AlkenesReactions } from './Module06AlkenesReactions';
import { Module07Alkynes } from './Module07Alkynes';
import { Module08AromaticHuckel } from './Module08AromaticHuckel';
import { Module09EasDirecting } from './Module09EasDirecting';
import { Module10Toxicity } from './Module10Toxicity';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Hydrocarbons classify by saturation and ring aromaticity into alkanes, cycloalkanes, alkenes, alkynes, and arenes, tracked systematically via IHD.',
  'Alkanes arise from hydrogenation, Wurtz coupling, decarboxylation, or Kolbe electrolysis; branching reduces van der Waals contact area and lowers boiling point.',
  'Free-radical bromination (1600× selective for 3° H) far exceeds chlorination selectivity (5×) due to the endothermic transition-state Hammond shift.',
  'Single-bond rotation generates staggered minima and eclipsed maxima; n-butane reaches global minimum at the 180° anti conformer and peak strain at 0° syn.',
  'Steric/dipole packing separates cis vs trans alkenes, while Lindlar Pd-catalyst (cis) vs Na/NH₃ Birch reduction (trans) gives stereocontrolled alkyne semi-reduction.',
  'Ionic HX adds via the most stable carbocation (Markovnikov), peroxide switches ONLY HBr via Br• radical chains, and ozonolysis cleanly maps C=C positions.',
  '50% s-character renders terminal sp C–H bonds weakly acidic (Ag⁺/Cu⁺ tests), while Hg²⁺/H⁺ hydration yields ethanal from ethyne or ketones from higher alkynes.',
  'Benzene owes its 150 kJ mol⁻¹ stability and uniform 139 pm bonds to cyclic planar (4n+2)π Hückel delocalisation rather than isolated triene double bonds.',
  'Arene EAS proceeds through a resonance-stabilised σ-complex; +R/−I balances govern o/p vs meta selectivity and expose Friedel–Crafts alkylation/acylation limits.',
  'Benzene and fused PAHs from incomplete combustion are enzymatically epoxidised into DNA-alkylating carcinogens, motivating safer toluene-like substitutes.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH14_MODULES[currentConceptIndex] || CHEM_CH14_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01Classification />;
      case 1:
        return <Module02AlkanesPrepProps />;
      case 2:
        return <Module03AlkanesReactions />;
      case 3:
        return <Module04Conformations />;
      case 4:
        return <Module05AlkenesPrepGeom />;
      case 5:
        return <Module06AlkenesReactions />;
      case 6:
        return <Module07Alkynes />;
      case 7:
        return <Module08AromaticHuckel />;
      case 8:
        return <Module09EasDirecting />;
      case 9:
        return <Module10Toxicity />;
      default:
        return <Module01Classification />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH14_MODULES.length}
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
