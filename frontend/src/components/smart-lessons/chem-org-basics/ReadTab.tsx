import React from 'react';
import { CHEM_CH13_MODULES } from './chemOrgBasicsData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01TetravalenceHybridisation } from './Module01TetravalenceHybridisation';
import { Module02StructuralRepresentations } from './Module02StructuralRepresentations';
import { Module03ClassificationFunctionalGroups } from './Module03ClassificationFunctionalGroups';
import { Module04IupacNomenclature } from './Module04IupacNomenclature';
import { Module05Isomerism } from './Module05Isomerism';
import { Module06BondFissionIntermediates } from './Module06BondFissionIntermediates';
import { Module07ElectronicEffects } from './Module07ElectronicEffects';
import { Module08ReactionTypesAcidBase } from './Module08ReactionTypesAcidBase';
import { Module09PurificationMethods } from './Module09PurificationMethods';
import { Module10Chromatography } from './Module10Chromatography';
import { Module11QualitativeAnalysis } from './Module11QualitativeAnalysis';
import { Module12QuantitativeAnalysis } from './Module12QuantitativeAnalysis';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Carbon tetravalence and catenation stem from sp³ (109.5°), sp² (120°), and sp (180°) hybridisation; increasing % s-character boosts carbon electronegativity while shortening bonds.',
  'Structural formulas progress from explicit bond dashes to condensed and zig-zag bond-line notations, with IHD = C + 1 − (H + X − N)/2 counting rings plus π bonds directly.',
  'Organic skeletons branch into acyclic, alicyclic, benzenoid/non-benzenoid aromatic, and heterocyclic families, organised by homologous –CH₂– series and functional groups.',
  'IUPAC nomenclature ranks functional groups cleanly by priority so only the principal group forms the suffix while all subordinate groups appear alphabetically as prefixes.',
  'Constitutional isomers alter bonding connectivity (chain, position, functional, metamerism, tautomerism), whereas stereoisomers preserve connectivity in 3D space (E/Z and chirality).',
  'Homolytic cleavage yields neutral carbon radicals while heterolytic cleavage gives planar sextet carbocations (3° > 2° > 1°) or pyramidal octet carbanions (CH₃⁻ > 1° > 2° > 3°).',
  'Permanent inductive (σ decay), resonance (conjugated π delocalisation), and hyperconjugation (α-C–H overlap) govern charge dispersion; temporary electromeric shifts respond only to attacking reagents.',
  'Electronic withdrawal (−I, −R) strengthens conjugate bases and lowers pKa, whereas basicity balances +I donation, steric crowding, and aqueous hydration.',
  'Purification isolates pure compounds using sublimation, differential hot/cold crystallisation, simple/fractional/vacuum/steam distillation, and partition solvent extraction.',
  'Chromatography separates solutes dynamically between stationary and mobile phases via differential adsorption or partitioning, quantified cleanly by retention factor Rf = d_solute / d_solvent.',
  'Sodium fusion converts covalent organic N, S, and halogens into ionic NaCN, Na₂S, NaSCN, and NaX for unambiguous aqueous precipitation and complexation tests.',
  'Liebig C/H combustion, Dumas/Kjeldahl nitrogen, and Carius halogen/sulfur gravimetry yield elemental mass percentages that convert straight to empirical and molecular formulas.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH13_MODULES[currentConceptIndex] || CHEM_CH13_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01TetravalenceHybridisation />;
      case 1:
        return <Module02StructuralRepresentations />;
      case 2:
        return <Module03ClassificationFunctionalGroups />;
      case 3:
        return <Module04IupacNomenclature />;
      case 4:
        return <Module05Isomerism />;
      case 5:
        return <Module06BondFissionIntermediates />;
      case 6:
        return <Module07ElectronicEffects />;
      case 7:
        return <Module08ReactionTypesAcidBase />;
      case 8:
        return <Module09PurificationMethods />;
      case 9:
        return <Module10Chromatography />;
      case 10:
        return <Module11QualitativeAnalysis />;
      case 11:
        return <Module12QuantitativeAnalysis />;
      default:
        return <Module01TetravalenceHybridisation />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH13_MODULES.length}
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
