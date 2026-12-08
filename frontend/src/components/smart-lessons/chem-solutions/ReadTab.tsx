import React from 'react';
import { CHEM_CH10_MODULES } from './chemSolutionsData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01Types } from './Module01Types';
import { Module02Concentration } from './Module02Concentration';
import { Module03SolubilityHenry } from './Module03SolubilityHenry';
import { Module04RaoultVle } from './Module04RaoultVle';
import { Module05IdealNonIdeal } from './Module05IdealNonIdeal';
import { Module06Rlvp } from './Module06Rlvp';
import { Module07BoilingPoint } from './Module07BoilingPoint';
import { Module08FreezingPoint } from './Module08FreezingPoint';
import { Module09OsmoticPressure } from './Module09OsmoticPressure';
import { Module10MolarMass } from './Module10MolarMass';
import { Module11AbnormalVantHoff } from './Module11AbnormalVantHoff';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Solutions span all nine solute–solvent phase pairs, governed by solvation/hydration enthalpy–entropy balances and the distinction between molecular solutes and dissociating ions.',
  'Temperature-independent mass-based concentration units (molality, % w/w, mole fraction) convert rigorously to volume-based molarity through solution density.',
  'Equilibrium solubility balances dissolution and crystallization; dilute aqueous gas solubility follows Henry’s law p = K_H x where larger K_H means lower dissolved mole fraction.',
  'Raoult’s law predicts linear total pressure P = p₁° + x₂(p₂° − p₁°) for ideal mixtures and explains why equilibrium vapour is always enriched in the more volatile component (y₂ > x₂).',
  'Deviations from Raoult’s law stem from unequal A–B intermolecular interactions, giving minimum-boiling azeotropes on strong positive deviation and maximum-boiling azeotropes on strong negative deviation.',
  'Nonvolatile solutes lower solvent escaping tendency so relative vapour pressure lowering equals effective solute mole fraction Δp/p₁° = i n₂/(n₁ + i n₂).',
  'Lowering liquid vapour pressure pushes the boiling temperature upward by ΔT_b = i K_b m, with ebullioscopic constant K_b = R(T_b°)²M₁ / (1000 Δ_vap H) fixed solely by the solvent.',
  'Depressing liquid solvent chemical potential shifts freezing equilibrium downward by ΔT_f = i K_f m, with cryoscopic constant K_f > K_b because enthalpy of fusion is smaller than vaporization.',
  'Osmotic pressure π = iCRT measures solvent chemical-potential difference across semipermeable membranes, explaining isotonic balance (i₁C₁ = i₂C₂) and pressure-driven reverse osmosis (ΔP > Δπ).',
  'All four colligative properties invert directly to molar mass M₂ for nonvolatile solutes, with osmometry delivering the highest sensitivity for high-molar-mass polymers and biomolecules.',
  'Solute dissociation (i = 1 + α(ν − 1)) lowers apparent molar mass while association (i = 1 − α(1 − 1/n)) raises it, uniting ionic/non-ideal particle counts with equilibrium across Chapters 07–10.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH10_MODULES[currentConceptIndex] || CHEM_CH10_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01Types />;
      case 1:
        return <Module02Concentration />;
      case 2:
        return <Module03SolubilityHenry />;
      case 3:
        return <Module04RaoultVle />;
      case 4:
        return <Module05IdealNonIdeal />;
      case 5:
        return <Module06Rlvp />;
      case 6:
        return <Module07BoilingPoint />;
      case 7:
        return <Module08FreezingPoint />;
      case 8:
        return <Module09OsmoticPressure />;
      case 9:
        return <Module10MolarMass />;
      case 10:
        return <Module11AbnormalVantHoff />;
      default:
        return <Module01Types />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH10_MODULES.length}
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
