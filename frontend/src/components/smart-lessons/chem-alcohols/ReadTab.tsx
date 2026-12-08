import React from 'react';
import { CHEM_CH16_MODULES } from './chemAlcoholsData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01ClassNamingStructures } from './Module01ClassNamingStructures';
import { Module02PrepAlcohols } from './Module02PrepAlcohols';
import { Module03PrepPhenolsProps } from './Module03PrepPhenolsProps';
import { Module04AcidityAlcoholsPhenols } from './Module04AcidityAlcoholsPhenols';
import { Module05AlcoholReactions } from './Module05AlcoholReactions';
import { Module06PhenolReactions } from './Module06PhenolReactions';
import { Module07CommercialAlcohols } from './Module07CommercialAlcohols';
import { Module08PrepEthersWilliamson } from './Module08PrepEthersWilliamson';
import { Module09EtherPhysicalHI } from './Module09EtherPhysicalHI';
import { Module10AnisoleEAS } from './Module10AnisoleEAS';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Oxygen hybridises sp³ across alcohols (108.9°), phenols (109°, shortened 136 pm C–O via resonance), and ethers (111.7°, widened by alkyl-alkyl steric repulsion).',
  'Acid hydration yields Markovnikov alcohols via carbocations whereas hydroboration–oxidation delivers anti-Markovnikov syn alcohols without rearrangement; Grignard reagents build 1°, 2°, and 3° frameworks.',
  'Cumene oxidation–cleavage produces phenol and acetone simultaneously; intermolecular O–H···O hydrogen bonding raises alcohol/phenol boiling points far above isomeric ethers.',
  'Phenoxide resonance makes phenol (~10⁶× stronger than ethanol) dissolve in NaOH, while +I destabilisation gives alcohol acidity order CH₃OH > H₂O > 1° > 2° > 3°.',
  'Lucas ZnCl₂/HCl distinguishes 3° (instant) > 2° (5 min) > 1° alcohols; Cu/573 K dehydrogenates 1°/2° alcohols into aldehydes/ketones but dehydrates 3° alcohols to alkenes.',
  'Water ionises phenol to phenoxide giving white 2,4,6-tribromophenol vs CS₂ monobromination; Kolbe yields salicylic acid and Reimer–Tiemann introduces ortho –CHO via :CCl₂.',
  'Syngas over ZnO–Cr₂O₃ produces toxic methanol (wood spirit), whereas invertase/zymase fermentation converts sugars to ethanol (95.6% azeotrope rectified spirit).',
  'Williamson synthesis cleanly forms ethers only when the alkyl halide is methyl or 1° (SN2); pairing a 3° halide with alkoxide gives E2 alkene elimination instead.',
  'Hot conc. HI cleaves unsymmetrical 1° ethers via SN2 (smaller R becomes R–I), switches to SN1 when 3°/benzylic R⁺ can form, and always leaves Ar–OH intact in anisole.',
  'The +R methoxy substituent strongly activates anisole toward ortho/para electrophilic substitution, yielding para-substituted derivatives (~90%) as major products.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH16_MODULES[currentConceptIndex] || CHEM_CH16_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01ClassNamingStructures />;
      case 1:
        return <Module02PrepAlcohols />;
      case 2:
        return <Module03PrepPhenolsProps />;
      case 3:
        return <Module04AcidityAlcoholsPhenols />;
      case 4:
        return <Module05AlcoholReactions />;
      case 5:
        return <Module06PhenolReactions />;
      case 6:
        return <Module07CommercialAlcohols />;
      case 7:
        return <Module08PrepEthersWilliamson />;
      case 8:
        return <Module09EtherPhysicalHI />;
      case 9:
        return <Module10AnisoleEAS />;
      default:
        return <Module01ClassNamingStructures />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH16_MODULES.length}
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
