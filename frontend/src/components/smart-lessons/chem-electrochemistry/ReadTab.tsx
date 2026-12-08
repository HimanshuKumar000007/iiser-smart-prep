import React from 'react';
import { CHEM_CH11_MODULES } from './chemElectrochemistryData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01ElectrochemicalCells } from './Module01ElectrochemicalCells';
import { Module02GalvanicCells } from './Module02GalvanicCells';
import { Module03ElectrodePotential } from './Module03ElectrodePotential';
import { Module04NernstEquation } from './Module04NernstEquation';
import { Module05GibbsEquilibrium } from './Module05GibbsEquilibrium';
import { Module06Conductance } from './Module06Conductance';
import { Module07MolarConductivity } from './Module07MolarConductivity';
import { Module08KohlrauschLaw } from './Module08KohlrauschLaw';
import { Module09Electrolysis } from './Module09Electrolysis';
import { Module10FaradayLaws } from './Module10FaradayLaws';
import { Module11BatteriesFuelCells } from './Module11BatteriesFuelCells';
import { Module12Corrosion } from './Module12Corrosion';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Galvanic cells harvest Δ_rG < 0 as electrical work (E_cell > 0), whereas electrolytic cells force Δ_rG > 0 using external DC work; oxidation is always the anode and reduction is always the cathode.',
  'The Daniell cell separates Zn oxidation (negative anode) and Cu²⁺ reduction (positive cathode) via a salt bridge preserving electroneutrality, with electron direction reversible whenever V_ext > E_cell.',
  'Using SHE (E° ≡ 0.00 V), IUPAC reduction potentials rank oxidising/reducing strength; E° is intensive (scaling reactions changes n and Δ_rG° while keeping E° fixed).',
  'The Nernst equation E_cell = E°_cell − (0.05916/n) log₁₀ Q predicts concentration, gas-pressure, and pH effects as well as concentration cells driven solely by activity gradients.',
  'Thermodynamics and electrochemistry lock together through Δ_rG° = −nFE°_cell = −RT ln K; equilibrium corresponds to E_cell = 0 (Q = K), and step potentials combine via additive Δ_rG° rather than raw E°.',
  'Electrolytic conductivity κ = G·G* converts measured high-frequency AC resistance R into intrinsic ionic transport capability via the geometric cell constant G* = l/A.',
  'Dilution lowers specific conductivity κ (fewer ions per cm³) yet raises molar conductivity Λ_m = 1000κ/C because expanding volume outpaces concentration drop, distinguishing linear strong electrolytes from steep weak-electrolyte curves.',
  'Kohlrausch’s law Λ_m° = ν_+λ_+° + ν_-λ_-° recovers limiting conductivity indirectly for weak electrolytes, directly unlocking degree of dissociation α, K_a, and sparingly soluble salt K_sp.',
  'Competing electrode reactions follow reduction/oxidation potential rankings modified by kinetic overpotentials (such as O₂ overpotential letting Cl₂ evolve in brine) and active vs inert electrodes.',
  'Faraday’s laws unify electrolysis stoichiometry into charge Q = It, moles deposited = Q_eff/(zF), and identical gram-equivalents plated across cells connected in series.',
  'Primary cells run irreversibly once, secondary cells (lead-acid, Ni–Cd) regenerate reactants from adherent solid discharge products, and H₂–O₂ fuel cells bypass Carnot thermal limits.',
  'Iron rusting operates as a short-circuited local galvanic cell driven by O₂/H⁺ reduction; coating with a lower-E° metal (Zn, Mg) provides sacrificial anodic protection even when scratched.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = CHEM_CH11_MODULES[currentConceptIndex] || CHEM_CH11_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0:
        return <Module01ElectrochemicalCells />;
      case 1:
        return <Module02GalvanicCells />;
      case 2:
        return <Module03ElectrodePotential />;
      case 3:
        return <Module04NernstEquation />;
      case 4:
        return <Module05GibbsEquilibrium />;
      case 5:
        return <Module06Conductance />;
      case 6:
        return <Module07MolarConductivity />;
      case 7:
        return <Module08KohlrauschLaw />;
      case 8:
        return <Module09Electrolysis />;
      case 9:
        return <Module10FaradayLaws />;
      case 10:
        return <Module11BatteriesFuelCells />;
      case 11:
        return <Module12Corrosion />;
      default:
        return <Module01ElectrochemicalCells />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentIndex={currentConceptIndex}
        totalCount={CHEM_CH11_MODULES.length}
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
