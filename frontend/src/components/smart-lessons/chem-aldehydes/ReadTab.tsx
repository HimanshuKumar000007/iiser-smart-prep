import React from 'react';
import { CHEM_CH17_MODULES } from './chemAldehydesData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01CarbonylStructureUses } from './Module01CarbonylStructureUses';
import { Module02CarbonylPreparations } from './Module02CarbonylPreparations';
import { Module03CarbonylPropsReactivity } from './Module03CarbonylPropsReactivity';
import { Module04NucleophilicAddition } from './Module04NucleophilicAddition';
import { Module05RedoxDiagnosticTests } from './Module05RedoxDiagnosticTests';
import { Module06AldolCannizzaro } from './Module06AldolCannizzaro';
import { Module07CarboxylStructureUses } from './Module07CarboxylStructureUses';
import { Module08CarboxylicPreparations } from './Module08CarboxylicPreparations';
import { Module09CarboxylicAcidity } from './Module09CarboxylicAcidity';
import { Module10CarboxylicReactions } from './Module10CarboxylicReactions';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'The sp² trigonal planar carbonyl (~120°) derives strong polarity from dipolar C⁺–O⁻ resonance; IUPAC names use -al/-one vs formyl/oxo when subordinate.',
  'Selective mild oxidants (PCC), Rosenmund Pd–BaSO₄, Stephen/DIBAL-H, Etard, and Gattermann–Koch yield aldehydes cleanly without over-oxidation; R₂Cd + RCOCl builds ketones selectively.',
  'Aldehydes exceed ketones in nucleophilic addition speed because ketones experience dual steric hindrance at the tetrahedral transition state and greater +I stabilisation of the sp² carbonyl.',
  'HCN builds α-hydroxy acids via cyanohydrins, dry HCl + ROH locks hemiacetals/acetals as alkali-proof carbonyl masks, and ammonia derivatives condense fastest around pH 3.5–4.5.',
  'Clemmensen (acidic) and Wolff–Kishner (alkaline) reduce >C=O to >CH₂ selectively; Tollens’ oxidises both aliphatic and aromatic aldehydes whereas Fehling’s misses benzaldehyde, and NaOI detects CH₃CO–.',
  'Carbonyls bearing α-H undergo enolate-driven Aldol condensation (4 products in simple mixed pairs), whereas α-H-free aldehydes undergo Cannizzaro self-redox in 50% KOH.',
  'Resonance donation from –OH makes the planar carboxyl carbon far less electrophilic than ketonic carbonyls; cyclic H-bonded dimers elevate carboxylic boiling points above isomeric alcohols.',
  'KMnO₄ cleaves any benzylic alkyl chain bearing at least one α-H to benzoic acid, while nitrile hydrolysis and Grignard + CO₂ dry-ice carbonation add +1 carbon.',
  'Two completely equivalent carboxylate resonance hybrids drop RCOOH pKa to ~4–5 (vs phenol ~10); strong −I halogens boost acidity dramatically and HCOOH beats both benzoic and acetic acids.',
  'Carboxylic acids evolve CO₂ with NaHCO₃, form pure acyl chlorides with SOCl₂, undergo soda-lime decarboxylation (−1 C), and substitute α-H via HVZ; benzoic acid fails Friedel–Crafts.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH17_MODULES[currentConceptIndex] || CHEM_CH17_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01CarbonylStructureUses />;
      case 1:
        return <Module02CarbonylPreparations />;
      case 2:
        return <Module03CarbonylPropsReactivity />;
      case 3:
        return <Module04NucleophilicAddition />;
      case 4:
        return <Module05RedoxDiagnosticTests />;
      case 5:
        return <Module06AldolCannizzaro />;
      case 6:
        return <Module07CarboxylStructureUses />;
      case 7:
        return <Module08CarboxylicPreparations />;
      case 8:
        return <Module09CarboxylicAcidity />;
      case 9:
        return <Module10CarboxylicReactions />;
      default:
        return <Module01CarbonylStructureUses />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH17_MODULES.length}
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
