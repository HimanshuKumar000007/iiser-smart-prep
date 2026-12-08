import React from 'react';
import { CHEM_CH12_MODULES } from './chemKineticsData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01ReactionRates } from './Module01ReactionRates';
import { Module02RateFactors } from './Module02RateFactors';
import { Module03RateLawOrderMolecularity } from './Module03RateLawOrderMolecularity';
import { Module04ZeroOrder } from './Module04ZeroOrder';
import { Module05FirstOrder } from './Module05FirstOrder';
import { Module06SecondNthPseudoOrder } from './Module06SecondNthPseudoOrder';
import { Module07TemperatureBoltzmann } from './Module07TemperatureBoltzmann';
import { Module08ArrheniusEquation } from './Module08ArrheniusEquation';
import { Module09CatalysisReactionProfile } from './Module09CatalysisReactionProfile';
import { Module10CollisionTheory } from './Module10CollisionTheory';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Reaction rate normalises species disappearance/appearance rates by stoichiometric coefficients, separating average secant rates from instantaneous tangent slopes.',
  'Reactant physical state, concentration, surface area, radiation, catalysts, and especially temperature govern how frequently reactants cross energy barriers.',
  'Empirical rate laws r = k[A]^x[B]^y give experimental orders (0, integer, fractional, or negative), whereas molecularity counts colliding species strictly in a single elementary step.',
  'Zero-order reactions proceed at constant speed [R] = [R]₀ − kt (typical of saturated catalyst surfaces), reaching complete depletion in finite time t₁₀₀% = [R]₀/k = 2t₁/₂.',
  'First-order processes decay exponentially with concentration-independent t₁/₂ = ln 2/k (and t₉₉.₉% ≈ 10 t₁/₂), extending cleanly to gas-phase pressure tracking.',
  'Higher-order kinetics follow 1/[R] − 1/[R]₀ = kt and universal half-life scaling t₁/₂ ∝ [R]₀^(1−n); excess solvent reagents collapse into pseudo-first-order rate constants.',
  'A 10 K rise doubles or triples rate not from collision frequency (~1.7% gain) but because the exponential Maxwell–Boltzmann tail f(E ≥ E_a) multiplies rapidly.',
  'Arrhenius k = A exp(−E_a/RT) linearises ln k vs 1/T to yield −E_a/R and ln A, linking forward and backward activation energies directly to enthalpy Δ_r H = E_a,f − E_a,b.',
  'Catalysts lower activation energy along an alternative transition-state path, accelerating forward and reverse rates equally so Δ_r H, Δ_r G, and equilibrium K remain invariant.',
  'Collision theory unites collision frequency Z_AB, energy gate exp(−E_a/RT), and steric factor P (A = P Z_AB), explaining kinetic vs thermodynamic product selectivity.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH12_MODULES[currentConceptIndex] || CHEM_CH12_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01ReactionRates />;
      case 1:
        return <Module02RateFactors />;
      case 2:
        return <Module03RateLawOrderMolecularity />;
      case 3:
        return <Module04ZeroOrder />;
      case 4:
        return <Module05FirstOrder />;
      case 5:
        return <Module06SecondNthPseudoOrder />;
      case 6:
        return <Module07TemperatureBoltzmann />;
      case 7:
        return <Module08ArrheniusEquation />;
      case 8:
        return <Module09CatalysisReactionProfile />;
      case 9:
        return <Module10CollisionTheory />;
      default:
        return <Module01ReactionRates />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH12_MODULES.length}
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
