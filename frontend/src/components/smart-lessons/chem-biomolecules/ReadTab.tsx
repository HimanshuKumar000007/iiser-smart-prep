import React from 'react';
import { CHEM_CH19_MODULES } from './chemBiomoleculesData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01CarbClassification } from './Module01CarbClassification';
import { Module02GlucoseStructure } from './Module02GlucoseStructure';
import { Module03FructoseDisaccharidesPoly } from './Module03FructoseDisaccharidesPoly';
import { Module04AminoAcids } from './Module04AminoAcids';
import { Module05ProteinsStructure } from './Module05ProteinsStructure';
import { Module06Enzymes } from './Module06Enzymes';
import { Module07Vitamins } from './Module07Vitamins';
import { Module08NucleicUnits } from './Module08NucleicUnits';
import { Module09DnaRnaHelix } from './Module09DnaRnaHelix';
import { Module10Hormones } from './Module10Hormones';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Carbohydrates are optically active polyhydroxy aldehydes or ketones; monosaccharides plus maltose and lactose reduce Tollens’/Fehling’s whereas sucrose does not.',
  'Glucose proves its unbranched pyranose hemiacetal ring by giving n-hexane with HI/red P, failing Schiff’s/NaHSO₃ tests, and equilibrating between α (+112°) and β (+19°) anomers to +52.5°.',
  'Hydrolysing sucrose (+66.5°) releases glucose (+52.5°) and strongly laevorotatory fructose (−92.4°) giving invert sugar (−20°); starch uses α-1,4/1,6 linkages whereas cellulose uses rigid β-1,4 chains.',
  'Natural L-α-amino acids (except achiral glycine) form dipolar zwitterions and exhibit zero net electrical migration at their isoelectric point (pI).',
  'Planar peptide bonds sustain 1° sequence even during denaturation, whereas heat and extreme pH disrupt 2° (α-helix/β-sheet H-bonds) and 3°/4° folding irreversibly.',
  'Globular protein enzymes accelerate biochemical reactions dramatically at 310 K and pH ~7 by lowering Ea without altering equilibrium constants.',
  'Fat-soluble vitamins (A, D, E, K) accumulate in liver/adipose tissue whereas water-soluble B-complex and C flush in urine—with Cobalt-containing Vitamin B₁₂ being the sole stored B exception.',
  'DNA pairs 2-deoxyribose and Thymine whereas RNA pairs ribose and Uracil; linking a base to C-1′ makes a nucleoside and esterifying C-5′ with phosphate creates a nucleotide.',
  'Antiparallel B-DNA helices enforce Chargaff base ratios (A=T with 2 H-bonds, G≡C with 3 H-bonds), directing replication while mRNA, rRNA, and tRNA coordinate protein synthesis.',
  'Endocrine hormones span steroids (sex/adrenocortical hormones), polypeptides (insulin/glucagon), and amino-acid derivatives (iodinated thyroxine T₄ and adrenaline).',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH19_MODULES[currentConceptIndex] || CHEM_CH19_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01CarbClassification />;
      case 1:
        return <Module02GlucoseStructure />;
      case 2:
        return <Module03FructoseDisaccharidesPoly />;
      case 3:
        return <Module04AminoAcids />;
      case 4:
        return <Module05ProteinsStructure />;
      case 5:
        return <Module06Enzymes />;
      case 6:
        return <Module07Vitamins />;
      case 7:
        return <Module08NucleicUnits />;
      case 8:
        return <Module09DnaRnaHelix />;
      case 9:
        return <Module10Hormones />;
      default:
        return <Module01CarbClassification />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH19_MODULES.length}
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
        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">{mod.subtitle}</p>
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
