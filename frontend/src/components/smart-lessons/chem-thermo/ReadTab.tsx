import React from 'react';
import { CHEM_CH7_MODULES } from './chemThermoData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01ThermodynamicTerms } from './Module01ThermodynamicTerms';
import { Module02HeatWorkU } from './Module02HeatWorkU';
import { Module03FirstLawCalorimetry } from './Module03FirstLawCalorimetry';
import { Module04HeatCapacityMayer } from './Module04HeatCapacityMayer';
import { Module05ReactionEnthalpy } from './Module05ReactionEnthalpy';
import { Module06FormationCombustion } from './Module06FormationCombustion';
import { Module07HessLaw } from './Module07HessLaw';
import { Module08PhaseTransitions } from './Module08PhaseTransitions';
import { Module09BondBornHaberSolution } from './Module09BondBornHaberSolution';
import { Module10EntropySecondLaw } from './Module10EntropySecondLaw';
import { Module11GibbsThirdLaw } from './Module11GibbsThirdLaw';
import { Module12Equilibrium } from './Module12Equilibrium';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Boundaries govern mass and energy exchange: isolated systems forbid both, closed systems fix mass, and ratios of extensive properties always yield intensive invariants.',
  'Under the IUPAC chemistry sign convention, ΔU = q + w with w = −∫ P_ext dV, so expansion work done by the system is negative while reversible paths yield the maximum expansion work magnitude.',
  'Constant-volume bomb calorimetry measures ΔU directly (q_V), constant-pressure coffee-cup calorimetry measures ΔH (q_P), and ideal-gas reactions bridge them via ΔH = ΔU + Δn_g RT.',
  'Because heating at constant pressure also supplies energy for expansion work against P_ext, C_{P,m} exceeds C_{V,m} by R for an ideal gas, and ΔC_P shifts reaction enthalpies with T via Kirchhoff’s law.',
  'Thermochemical equations require explicit physical states because enthalpy is extensive and phase-dependent: scaling multiplies ΔH by k and reversing flips its sign.',
  'Reference elements sit at Δ_f H° = 0, enabling direct calculation of any reaction or combustion enthalpy via Σ ν_p Δ_f H°(products) − Σ ν_r Δ_f H°(reactants).',
  'Enthalpy is path-independent: algebraic combinations of reactions via Hess’s Law yield exact net reaction enthalpies whenever every intermediate species matches in both stoichiometry and physical state.',
  'Phase changes absorb latent enthalpy at constant temperature (Δ_sub H° = Δ_fus H° + Δ_vap H°), breaking intermolecular interactions along isothermal plateaus of a heating curve.',
  'Average bond enthalpies estimate gaseous reaction enthalpies as Σ BE(broken) − Σ BE(formed), while Born–Haber cycles and Δ_sol H° = Δ_lattice H° + Δ_hyd H° explain ionic crystal stability and solubility.',
  'Spontaneity is universally decided by ΔS_universe = ΔS_sys + ΔS_surr > 0, unifying statistical multiplicity (S = k_B ln Ω), isothermal expansion, mixing, and heat flow into the surroundings.',
  'Third-law absolute entropies combine with enthalpy in Gibbs energy (ΔG = ΔH − TΔS), which switches sign across T_eq = ΔH/ΔS whenever ΔH and ΔS share the same sign.',
  'Standard free energy fixes the equilibrium constant via Δ_r G° = −RT ln K, while Δ_r G = RT ln(Q/K) measures the real-time thermodynamic slope guiding reactions to the convex minimum of G(ξ).',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH7_MODULES[currentConceptIndex] || CHEM_CH7_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01ThermodynamicTerms />;
      case 1:
        return <Module02HeatWorkU />;
      case 2:
        return <Module03FirstLawCalorimetry />;
      case 3:
        return <Module04HeatCapacityMayer />;
      case 4:
        return <Module05ReactionEnthalpy />;
      case 5:
        return <Module06FormationCombustion />;
      case 6:
        return <Module07HessLaw />;
      case 7:
        return <Module08PhaseTransitions />;
      case 8:
        return <Module09BondBornHaberSolution />;
      case 9:
        return <Module10EntropySecondLaw />;
      case 10:
        return <Module11GibbsThirdLaw />;
      case 11:
        return <Module12Equilibrium />;
      default:
        return <Module01ThermodynamicTerms />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH7_MODULES.length}
        onSelect={onSelectConcept}
      />

      {/* Module Title Card */}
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
