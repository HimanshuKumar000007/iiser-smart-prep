import React from 'react';
import { BIO_CH04_MODULES } from './bioPlantPhysioData';
import { ConceptNavigator } from './ConceptNavigator';
import { ModuleFooter } from './ModuleFooter';
import { Module01Photosynthesis } from './Module01Photosynthesis';
import { Module02PigmentsLocation } from './Module02PigmentsLocation';
import { Module03LightReaction } from './Module03LightReaction';
import { Module04ElectronTransport } from './Module04ElectronTransport';
import { Module05AtpSynthesis } from './Module05AtpSynthesis';
import { Module06CalvinCycle } from './Module06CalvinCycle';
import { Module07C4Pathway } from './Module07C4Pathway';
import { Module08Photorespiration } from './Module08Photorespiration';
import { Module09PhotosyntheticFactors } from './Module09PhotosyntheticFactors';
import { Module10RespirationFundamentals } from './Module10RespirationFundamentals';
import { Module11Glycolysis } from './Module11Glycolysis';
import { Module12Fermentation } from './Module12Fermentation';
import { Module13KrebsCycle } from './Module13KrebsCycle';
import { Module14RespiratoryEts } from './Module14RespiratoryEts';
import { Module15AtpBalance } from './Module15AtpBalance';
import { Module16RespiratoryQuotient } from './Module16RespiratoryQuotient';
import { Module17PlantGrowth } from './Module17PlantGrowth';
import { Module18GrowthRates } from './Module18GrowthRates';
import { Module19Differentiation } from './Module19Differentiation';
import { Module20DevelopmentPlasticity } from './Module20DevelopmentPlasticity';
import { Module21GrowthRegulators } from './Module21GrowthRegulators';

interface ReadTabProps {
  currentConceptIndex: number;
  onSelectConcept: (index: number) => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MODULE_SYNTHESES: string[] = [
  'Photosynthesis stores solar energy into carbohydrates via coupled light reactions and carbon assimilation; Priestley, Ingenhousz, Sachs, Engelmann, van Niel, and ¹⁸O isotope tracing established that released O₂ originates exclusively from water.',
  'Thylakoid membranes drive light harvesting and electron transport, whereas the stroma houses Calvin enzymes; Chl a acts as the primary reaction centre while Chl b and carotenoids broaden blue/green–red capture and protect against photodamage.',
  'Pigment antennae transfer excitation energy into P680 (PSII, operating FIRST) and P700 (PSI, operating SECOND); the PSII Mn₄CaO₅ complex splits 2H₂O into O₂ + 4H⁺ + 4e⁻.',
  'Linear Z-scheme transport moves water-derived electrons sequentially from PSII → PQ → Cyt b₆f → PC → PSI → Fd → FNR to produce NADPH and ATP + O₂, while PSI cyclic flow generates extra ATP without net NADPH or O₂.',
  'Mitchell’s chemiosmotic hypothesis powers ATP formation via a high thylakoid-lumen proton gradient (built by H₂O splitting, PQ/Cyt b₆f translocation, and stromal NADP⁺ reduction) returning through CF₀ into stromal CF₁ ATP synthase.',
  'Calvin’s C₃ cycle fixes CO₂ onto 5C RuBP via RuBisCO to yield 3-PGA, reduces it to triose phosphate (G3P), and exports 1 net G3P per 3 CO₂ while spending 18 ATP + 12 NADPH per 6 CO₂ fixed.',
  'C₄ species (maize, sugarcane, sorghum) spatially concentrate CO₂ via mesophyll PEPC (fixing HCO₃⁻ onto PEP → OAA → malate) feeding bundle-sheath RuBisCO at an idealized cost of 5 ATP eq. + 2 NADPH/CO₂, contrasting with temporal separation in CAM.',
  'Under heat or low internal CO₂, RuBisCO oxygenation generates toxic 2-phosphoglycolate salvaged across Chloroplast → Peroxisome → Mitochondrion with CO₂/NH₃ loss and zero ATP gain—strongly suppressed by the C₄ CO₂ pump.',
  'Blackman’s law holds that photosynthetic rate saturates under the scarcest resource among light (compensation vs saturation), CO₂ (C₄ saturating lower than C₃), temperature, and stomatal water stress.',
  'Plants respire continuously day and night via stomata, lenticels, and spongy air spaces without blood-pumping respiratory organs; glycolysis runs in the cytosol while pyruvate oxidation, Krebs enzymes, ETS, and F₀F₁ work inside mitochondria.',
  'Glycolysis oxidizes 6C glucose in the cytosol without O₂ or CO₂ evolution, investing 2 ATP and running its payoff phase twice per glucose to yield 4 gross ATP, 2 net ATP, 2 NADH, and 2 pyruvate.',
  'Oxygen-limited fermentation regenerates cytosolic NAD⁺ so glycolysis keeps producing 2 net ATP/glucose—releasing ethanol + CO₂ in alcoholic yeast/plant roots versus lactate with 0 CO₂ in lactate fermentation.',
  'Mitochondrial PDH converts 2 pyruvates into 2 acetyl-CoA + 2 NADH + 2 CO₂ before two 8-step Krebs cycle turns regenerate OAA while yielding 6 NADH + 2 FADH₂ eq. + 2 ATP/GTP + 4 CO₂ (with inner-membrane succinate dehydrogenase linking directly to Complex II).',
  'Mitochondrial Complexes I, III, and IV pump H⁺ into the intermembrane space while electrons pass to terminal O₂ forming H₂O; Complex II pumps zero H⁺, matrix-facing F₁ makes ATP, and plant AOX provides cyanide-resistant thermogenic/ROS overflow.',
  'Summing the invariant glucose ledger (4 direct ATP/GTP + 2 cytosolic NADH + 8 mito NADH + 2 FADH₂ eq.) yields 38 ATP under traditional 3/2 integer conventions vs ~30–32 ATP under modern proton-coupling estimates.',
  'RQ (= CO₂/O₂) equals 1.00 for glucose, ~0.70 for oxygen-poor lipids (16/23 = 0.696), >1.0 for malic acid (1.333), and ~0.8–0.9 for proteins; glycolysis and Krebs operate amphibolically for both breakdown and biosynthesis.',
  'Plant growth is open and irreversible across meristematic, vacuole-driven elongation, and wall-thickening maturation zones, tracked meaningfully by dry mass rather than reversible water swelling.',
  'Arithmetic growth adds constant absolute increments (Lₜ = L₀ + rt), geometric growth scales exponentially (Wₜ = W₀e^rt or N₀·2^k) prior to plateauing in sigmoid/logistic curves, and smaller young organs show higher RGR at equal AGR.',
  'Differentiation matures meristems into specialized cells (tracheids, guard cells), living parenchyma can dedifferentiate into interfascicular or cork cambia, and secondary vascular/cork derivatives redifferentiate into specialized tissues.',
  'Development = Growth + Differentiation regulated by intrinsic genetic/hormonal signals and external cues, expressed vividly as developmental heterophylly (cotton, coriander, larkspur) and aquatic-vs-aerial environmental plasticity (buttercup).',
  'Auxins (IAA/NAA/2,4-D), Gibberellins (GA₃), Cytokinins (kinetin/zeatin), gaseous Ethylene (C₂H₄), and Abscisic acid coordinate plant life interactively—never acting solely as universal promoters or inhibitors regardless of tissue or concentration.',
];

export const ReadTab: React.FC<ReadTabProps> = ({
  currentConceptIndex,
  onSelectConcept,
  isCompleted,
  onToggleComplete,
}) => {
  const mod = BIO_CH04_MODULES[currentConceptIndex] || BIO_CH04_MODULES[0];

  const renderModule = () => {
    switch (currentConceptIndex) {
      case 0: return <Module01Photosynthesis />;
      case 1: return <Module02PigmentsLocation />;
      case 2: return <Module03LightReaction />;
      case 3: return <Module04ElectronTransport />;
      case 4: return <Module05AtpSynthesis />;
      case 5: return <Module06CalvinCycle />;
      case 6: return <Module07C4Pathway />;
      case 7: return <Module08Photorespiration />;
      case 8: return <Module09PhotosyntheticFactors />;
      case 9: return <Module10RespirationFundamentals />;
      case 10: return <Module11Glycolysis />;
      case 11: return <Module12Fermentation />;
      case 12: return <Module13KrebsCycle />;
      case 13: return <Module14RespiratoryEts />;
      case 14: return <Module15AtpBalance />;
      case 15: return <Module16RespiratoryQuotient />;
      case 16: return <Module17PlantGrowth />;
      case 17: return <Module18GrowthRates />;
      case 18: return <Module19Differentiation />;
      case 19: return <Module20DevelopmentPlasticity />;
      case 20: return <Module21GrowthRegulators />;
      default: return <Module01Photosynthesis />;
    }
  };

  return (
    <div className="space-y-4">
      <ConceptNavigator
        currentConceptIndex={currentConceptIndex}
        onSelectConcept={onSelectConcept}
        totalConcepts={BIO_CH04_MODULES.length}
      />

      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative z-10 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="px-3 py-0.5 rounded-full font-bold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module {String(mod.moduleNumber).padStart(2, '0')} • {mod.unit}: {mod.unitTitle}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10">
              {mod.readTime}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
              Verified IAT Syllabus
            </span>
          </div>
          <h2 className="text-xl sm:text-3xl font-extrabold text-white font-heading tracking-tight leading-tight">
            {mod.title}
          </h2>
          <p className="text-[13.5px] sm:text-[15px] text-[#A6B4D0] leading-relaxed max-w-3xl">
            {mod.subtitle}
          </p>
        </div>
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
