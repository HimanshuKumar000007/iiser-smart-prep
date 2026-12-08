import React from 'react';
import { CHEM_CH18_MODULES } from './chemAminesData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01StructureNaming } from './Module01StructureNaming';
import { Module02Preparations } from './Module02Preparations';
import { Module03PhysicalBasicity } from './Module03PhysicalBasicity';
import { Module04ReactionsAndTests } from './Module04ReactionsAndTests';
import { Module05HinsbergTest } from './Module05HinsbergTest';
import { Module06AnilineEAS } from './Module06AnilineEAS';
import { Module07DiazoniumPrepStability } from './Module07DiazoniumPrepStability';
import { Module08DiazoniumDisplacement } from './Module08DiazoniumDisplacement';
import { Module09DiazoniumCoupling } from './Module09DiazoniumCoupling';
import { Module10DiazoniumAromaticSynthesis } from './Module10DiazoniumAromaticSynthesis';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Trivalent sp³ amine nitrogen adopts a ~108° trigonal pyramid; degree (1°/2°/3°) depends strictly on how many hydrogens of NH₃ are replaced by alkyl or aryl groups.',
  'Gabriel Phthalimide makes pure 1° aliphatic amines only (failing for aniline), whereas Hoffmann Bromamide cleanly steps amides down by −1 carbon for both aliphatic and aromatic substrates.',
  'Solvation and +I effects compete in water: dimethylamine > methylamine > trimethylamine > NH₃ for methyls, whereas diethylamine > triethylamine > ethylamine > NH₃ for ethyls; aniline drops sharply via ring resonance.',
  'Carbylamine (CHCl₃ + alc. KOH) uniquely flags 1° amines via foul isocyanides, while cold NaNO₂ + HCl discriminates aliphatic 1° (N₂↑), aromatic 1° (ArN₂⁺), and 2° (yellow oil).',
  'Benzenesulfonyl chloride (Hinsberg reagent) turns 1° amines into KOH-soluble sulfonamides, 2° amines into KOH-insoluble sulfonamides, and leaves 3° amines untouched.',
  'Because –NH₂ protonates in strong acid and binds AlCl₃, aniline gives 47% meta-nitroaniline on direct nitration and fails Friedel–Crafts completely unless masked as acetanilide.',
  'Benzenediazonium chloride survives at 273–278 K due to π resonance across the aromatic ring, whereas aliphatic RN₂⁺ collapses instantly into N₂↑ and alcohols.',
  'Replacing –N₂⁺ installs halides (Sandmeyer/Gattermann, KI, HBF₄), cyanide (CuCN), hydroxyl (warm H₂O), nitro (HBF₄/NaNO₂/Cu), or cleanly removes nitrogen altogether (H₃PO₂/EtOH).',
  'Weak electrophile ArN₂⁺ preserves its N=N bridge during para-coupling with alkaline phenoxide (orange dye, pH 9–10) or mildly acidic aniline (yellow dye, pH 4–5).',
  'Sequential meta-nitration, reduction, o/p-halogenation, diazotisation, and H₃PO₂ deamination unlock aromatic substitution patterns such as 1,3,5-tribromobenzene and m-bromophenol.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH18_MODULES[currentConceptIndex] || CHEM_CH18_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01StructureNaming />;
      case 1:
        return <Module02Preparations />;
      case 2:
        return <Module03PhysicalBasicity />;
      case 3:
        return <Module04ReactionsAndTests />;
      case 4:
        return <Module05HinsbergTest />;
      case 5:
        return <Module06AnilineEAS />;
      case 6:
        return <Module07DiazoniumPrepStability />;
      case 7:
        return <Module08DiazoniumDisplacement />;
      case 8:
        return <Module09DiazoniumCoupling />;
      case 9:
        return <Module10DiazoniumAromaticSynthesis />;
      default:
        return <Module01StructureNaming />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH18_MODULES.length}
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
