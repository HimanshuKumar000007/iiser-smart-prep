import React from 'react';
import { CHEM_CH8_MODULES } from './chemEqData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01PhysicalProcesses } from './Module01PhysicalProcesses';
import { Module02DynamicChemical } from './Module02DynamicChemical';
import { Module03LawKcKp } from './Module03LawKcKp';
import { Module04HomoHetero } from './Module04HomoHetero';
import { Module05ApplicationsIce } from './Module05ApplicationsIce';
import { Module06KQGibbs } from './Module06KQGibbs';
import { Module07LeChatelier } from './Module07LeChatelier';
import { Module08IonicSolution } from './Module08IonicSolution';
import { Module09AcidsBasesSalts } from './Module09AcidsBasesSalts';
import { Module10IonizationPH } from './Module10IonizationPH';
import { Module11SaltHydrolysis } from './Module11SaltHydrolysis';
import { Module12Buffers } from './Module12Buffers';
import { Module13SolubilityKsp } from './Module13SolubilityKsp';
import { Module14CommonIonPrecip } from './Module14CommonIonPrecip';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Physical equilibrium is dynamic: opposing phase transitions match rates at fixed temperature and pressure while vapor pressure remains independent of liquid amount as long as condensed phase persists.',
  'Chemical equilibrium occurs when forward and reverse reaction rates equalize (r_f = r_r > 0), producing constant macroscopic concentrations regardless of whether equilibrium is approached from reactants or products.',
  'Equilibrium constants express balanced reaction stoichiometry as activity powers, connect concentration and pressure via Kp = Kc(RT)^Δn_g, and transform algebraically under reversal (1/K), scaling (K^n), and addition (K₁K₂).',
  'Pure solids and pure liquids possess fixed unit activity and are omitted from variable K expressions, though physical exhaustion of a solid collapses the heterogeneous equilibrium.',
  'Systematic ICE tables solve for feasible reaction extent ξ within non-negative concentration limits, while gaseous dissociation relates degree α and total pressure via α = √(Kp/(Kp+P)).',
  'Reusing thermodynamic free energy directly connects equilibrium composition to spontaneity: Δ_r G° = −RT ln K fixes the equilibrium minimum, while Δ_r G = RT ln(Q/K) gives the instantaneous driving force.',
  'Evaluating disturbed Q against K (with only temperature shifting K via van’t Hoff’s equation) predicts concentration, compression, catalyst, and constant-V vs constant-P inert-gas effects rigorously.',
  'Strong, weak, and nonelectrolytes differ by degree of ionization in solution, while endothermic water autoionization (Kw) makes neutral pH = ½ pKw temperature-dependent rather than permanently fixed at 7.',
  'Arrhenius, Brønsted–Lowry conjugate proton pairs, amphiprotic ions, and Lewis electron-pair acceptors/donors unify aqueous and non-aqueous acid–base behavior with molecular structure.',
  'Ostwald’s dilution law, conjugate relations (Ka Kb = Kw), and catastrophic-cancellation-free quadratic / charge-balance solvers accurately predict pH from strong concentrated acids down to ultra-dilute solutions and diprotic α fractions.',
  'Conjugate ions from weak acids and weak bases hydrolyze water (Kh = Kw/Ka, Kw/Kb, or Kw/(KaKb)), shifting salt solution pH below or above ½ pKw.',
  'Buffers resist pH swings by stoichiometrically neutralizing small additions of H⁺ or OH⁻ into their conjugate partner, obeying Henderson–Hasselbalch cleanly until buffer exhaustion occurs.',
  'For sparingly soluble salts A_m B_n(s), dissolution stoichiometry fixes Ksp = m^m n^n s^(m+n), meaning solubilities across different salt formulas must always be compared via explicit molar solubility s rather than Ksp alone.',
  'Common-ion sources suppress solubility via s ≈ Ksp/C, mixing solutions halves/dilutes ion concentrations before evaluating Qsp against Ksp, and selective/hydroxide precipitation completes our physical-to-ionic equilibrium synthesis.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH8_MODULES[currentConceptIndex] || CHEM_CH8_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01PhysicalProcesses />;
      case 1:
        return <Module02DynamicChemical />;
      case 2:
        return <Module03LawKcKp />;
      case 3:
        return <Module04HomoHetero />;
      case 4:
        return <Module05ApplicationsIce />;
      case 5:
        return <Module06KQGibbs />;
      case 6:
        return <Module07LeChatelier />;
      case 7:
        return <Module08IonicSolution />;
      case 8:
        return <Module09AcidsBasesSalts />;
      case 9:
        return <Module10IonizationPH />;
      case 10:
        return <Module11SaltHydrolysis />;
      case 11:
        return <Module12Buffers />;
      case 12:
        return <Module13SolubilityKsp />;
      case 13:
        return <Module14CommonIonPrecip />;
      default:
        return <Module01PhysicalProcesses />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH8_MODULES.length}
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
