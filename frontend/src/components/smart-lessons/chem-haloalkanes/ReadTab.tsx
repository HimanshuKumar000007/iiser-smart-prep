import React from 'react';
import { CHEM_CH15_MODULES } from './chemHaloalkanesData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01ClassificationNaming } from './Module01ClassificationNaming';
import { Module02CXBondNature } from './Module02CXBondNature';
import { Module03PrepHaloalkanes } from './Module03PrepHaloalkanes';
import { Module04PrepHaloarenesProps } from './Module04PrepHaloarenesProps';
import { Module05SN1vsSN2 } from './Module05SN1vsSN2';
import { Module06Stereochemistry } from './Module06Stereochemistry';
import { Module07EliminationOrganometallic } from './Module07EliminationOrganometallic';
import { Module08HaloareneReactions } from './Module08HaloareneReactions';
import { Module09PolyhalogensSimple } from './Module09PolyhalogensSimple';
import { Module10FreonsDdt } from './Module10FreonsDdt';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Halides split by sp³ vs sp² carbon environment into alkyl/allylic/benzylic vs vinylic/aryl classes, and geminal vs vicinal dihalides.',
  'C–X bond length increases and bond enthalpy falls from F to I, while larger bond distance d gives CH₃Cl the highest dipole moment among methyl halides.',
  'SOCl₂ converts alcohols cleanly via escaping SO₂/HCl gases, while Finkelstein (NaI/acetone) and Swarts (AgF) swap halogens selectively.',
  'Haloarenes form via dark FeCl₃ EAS or diazonium Sandmeyer/KI reactions; symmetrical p-dichlorobenzene packs tightly into crystals for a sharp melting-point spike.',
  'Unimolecular SN1 passes through planar carbocations (3° > 2° > 1°, racemisation), whereas concerted SN2 inverts 1°/methyl centers; ionic KCN gives cyanides while covalent AgCN yields isocyanides.',
  'Chiral carbons yield non-superimposable enantiomers measured via polarimetric [α] and enantiomeric excess (% ee).',
  'Alk. KOH drives Zaitsev internal alkenes unless bulky t-BuO⁻ switches to Hofmann selectivity; Grignard reagents (RMgX) require strictly anhydrous ether.',
  'Resonance C=X character, sp² hybridisation, phenyl cation instability, and π-repulsion shield haloarenes from mild SN, unlocked progressively by ortho/para −NO₂ activation.',
  'CH₂Cl₂, CHCl₃ (stored dark with 1% ethanol to trap phosgene COCl₂), CHI₃ (antiseptic via I₂ release), and CCl₄ require careful toxicity awareness.',
  'Freon-12 (CCl₂F₂) photolyses in the stratosphere to Cl• ozone-depleting catalysts, while lipophilic DDT accumulates along food chains.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH15_MODULES[currentConceptIndex] || CHEM_CH15_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01ClassificationNaming />;
      case 1:
        return <Module02CXBondNature />;
      case 2:
        return <Module03PrepHaloalkanes />;
      case 3:
        return <Module04PrepHaloarenesProps />;
      case 4:
        return <Module05SN1vsSN2 />;
      case 5:
        return <Module06Stereochemistry />;
      case 6:
        return <Module07EliminationOrganometallic />;
      case 7:
        return <Module08HaloareneReactions />;
      case 8:
        return <Module09PolyhalogensSimple />;
      case 9:
        return <Module10FreonsDdt />;
      default:
        return <Module01ClassificationNaming />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH15_MODULES.length}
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
