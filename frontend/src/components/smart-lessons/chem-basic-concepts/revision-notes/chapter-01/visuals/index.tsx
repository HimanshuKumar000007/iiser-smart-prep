import React from 'react';
import {
  StatesParticleDiagramSVG,
  DiffusionDyeAndGasSVG,
  PistonGasCompressionSVG,
  PhaseTransitionsSVG,
  SeparationTechniquesGridSVG,
  NuclearNotationAndIsotopesSVG,
  MolecularVsIonicLatticeSVG,
  AtomicityGallerySVG,
  LawConservationAndProportionsSVG,
  Carbon12ScaleSVG,
  UniversalMoleTriangleSVG,
  EmpiricalAlgorithmFlowchartSVG,
  CoeffVsSubscriptAndStoichSVG,
} from '../diagrams/TopicDiagrams';

// Lazy-load interactive simulation/calculator bundles so initial mobile load stays fast
const ParticleDiffusionSimulator = React.lazy(() =>
  import('./Topic1And2Labs').then((m) => ({ default: m.ParticleDiffusionSimulator }))
);
const StatesOfMatterExplorer = React.lazy(() =>
  import('./Topic1And2Labs').then((m) => ({ default: m.StatesOfMatterExplorer }))
);
const MatterClassificationTree = React.lazy(() =>
  import('./Topic1And2Labs').then((m) => ({ default: m.MatterClassificationTree }))
);
const AtomicIdentityExplorer = React.lazy(() =>
  import('./Topic1And2Labs').then((m) => ({ default: m.AtomicIdentityExplorer }))
);
const ConservationOfMassSimulator = React.lazy(() =>
  import('./Topic3And4Labs').then((m) => ({ default: m.ConservationOfMassSimulator }))
);
const GasVolumeExplorer = React.lazy(() =>
  import('./Topic3And4Labs').then((m) => ({ default: m.GasVolumeExplorer }))
);
const IsotopicAbundanceCalculator = React.lazy(() =>
  import('./Topic3And4Labs').then((m) => ({ default: m.IsotopicAbundanceCalculator }))
);
const ChemicalFormulaMassCalculator = React.lazy(() =>
  import('./Topic3And4Labs').then((m) => ({ default: m.ChemicalFormulaMassCalculator }))
);
const MoleConversionCalculator = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.MoleConversionCalculator }))
);
const IdealGasVolumeCalculator = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.IdealGasVolumeCalculator }))
);
const ElementalCompositionAnalyzer = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.ElementalCompositionAnalyzer }))
);
const EmpiricalMolecularSolver = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.EmpiricalMolecularSolver }))
);
const ChemicalEquationBalancer = React.lazy(() =>
  import('./Topic8And9Labs').then((m) => ({ default: m.ChemicalEquationBalancer }))
);
const LimitingReagentSimulator = React.lazy(() =>
  import('./Topic8And9Labs').then((m) => ({ default: m.LimitingReagentSimulator }))
);
const ReactionExtentCalculator = React.lazy(() =>
  import('./Topic8And9Labs').then((m) => ({ default: m.ReactionExtentCalculator }))
);
const StoichiometryCalculator = React.lazy(() =>
  import('./Topic8And9Labs').then((m) => ({ default: m.StoichiometryCalculator }))
);
const SolutionStoichiometryCalculator = React.lazy(() =>
  import('./Topic8And9Labs').then((m) => ({ default: m.SolutionStoichiometryCalculator }))
);

export function renderChapter1Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'states-particle-arrangement':
      return <StatesParticleDiagramSVG />;
    case 'diffusion-dye-and-gas':
      return <DiffusionDyeAndGasSVG />;
    case 'piston-gas-compression':
      return <PistonGasCompressionSVG />;
    case 'phase-transitions-diagram':
      return <PhaseTransitionsSVG />;
    case 'separation-techniques-grid':
      return <SeparationTechniquesGridSVG />;
    case 'nuclear-notation-isotopes':
      return <NuclearNotationAndIsotopesSVG />;
    case 'molecular-vs-ionic-lattice':
      return <MolecularVsIonicLatticeSVG />;
    case 'atomicity-gallery':
      return <AtomicityGallerySVG />;
    case 'law-conservation-proportions':
      return <LawConservationAndProportionsSVG />;
    case 'carbon12-amu-scale':
      return <Carbon12ScaleSVG />;
    case 'universal-mole-triangle':
      return <UniversalMoleTriangleSVG />;
    case 'empirical-algorithm-flowchart':
      return <EmpiricalAlgorithmFlowchartSVG />;
    case 'coeff-vs-subscript-stoich':
      return <CoeffVsSubscriptAndStoichSVG />;
    default:
      return null;
  }
}

export function renderChapter1Tool(key: string): React.ReactNode {
  switch (key) {
    case 'particle-diffusion-simulator':
      return <ParticleDiffusionSimulator />;
    case 'states-of-matter-explorer':
      return <StatesOfMatterExplorer />;
    case 'matter-classification-tree':
      return <MatterClassificationTree />;
    case 'atomic-identity-explorer':
      return <AtomicIdentityExplorer />;
    case 'conservation-mass-simulator':
      return <ConservationOfMassSimulator />;
    case 'gas-volume-explorer':
      return <GasVolumeExplorer />;
    case 'isotopic-abundance-calculator':
      return <IsotopicAbundanceCalculator />;
    case 'formula-mass-calculator':
      return <ChemicalFormulaMassCalculator />;
    case 'mole-conversion-calculator':
      return <MoleConversionCalculator />;
    case 'ideal-gas-volume-calculator':
      return <IdealGasVolumeCalculator />;
    case 'elemental-composition-analyzer':
      return <ElementalCompositionAnalyzer />;
    case 'empirical-formula-solver':
      return <EmpiricalMolecularSolver />;
    case 'chemical-equation-balancer':
      return <ChemicalEquationBalancer />;
    case 'limiting-reagent-simulator':
      return <LimitingReagentSimulator />;
    case 'reaction-extent-calculator':
      return <ReactionExtentCalculator />;
    case 'stoichiometry-calculator':
      return <StoichiometryCalculator />;
    case 'solution-stoichiometry-calculator':
      return <SolutionStoichiometryCalculator />;
    default:
      return null;
  }
}
