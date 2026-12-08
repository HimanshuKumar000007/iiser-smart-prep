import React from 'react';
import { renderChapter7Diagram } from '../diagrams/Chapter7Diagrams';

export { renderChapter7Diagram };

const ThermoPropertyClassifierLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.ThermoPropertyClassifierLab }))
);
const PvWorkIupacLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.PvWorkIupacLab }))
);
const DeltaHUCalorimeterLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.DeltaHUCalorimeterLab }))
);

const KirchhoffTempLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.KirchhoffTempLab }))
);
const HessCycleCombinerLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.HessCycleCombinerLab }))
);
const BondBornhaberNeutLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.BondBornhaberNeutLab }))
);

const EntropySecondLawLab = React.lazy(() =>
  import('./Topic6And7Labs').then((m) => ({ default: m.EntropySecondLawLab }))
);
const MicrostateBoltzmannLab = React.lazy(() =>
  import('./Topic6And7Labs').then((m) => ({ default: m.MicrostateBoltzmannLab }))
);
const Gibbs4QuadrantStudio = React.lazy(() =>
  import('./Topic6And7Labs').then((m) => ({ default: m.Gibbs4QuadrantStudio }))
);
const EquilibriumFreeEnergyLab = React.lazy(() =>
  import('./Topic6And7Labs').then((m) => ({ default: m.EquilibriumFreeEnergyLab }))
);

export function renderChapter7Tool(key: string): React.ReactNode {
  switch (key) {
    case 'thermo-property-classifier-lab':
      return <ThermoPropertyClassifierLab />;
    case 'pv-work-iupac-lab':
      return <PvWorkIupacLab />;
    case 'delta-h-u-calorimeter-lab':
      return <DeltaHUCalorimeterLab />;
    case 'kirchhoff-temp-lab':
      return <KirchhoffTempLab />;
    case 'hess-cycle-combiner-lab':
      return <HessCycleCombinerLab />;
    case 'bond-bornhaber-neut-lab':
      return <BondBornhaberNeutLab />;
    case 'entropy-second-law-lab':
      return <EntropySecondLawLab />;
    case 'microstate-boltzmann-lab':
      return <MicrostateBoltzmannLab />;
    case 'gibbs-4quadrant-studio':
      return <Gibbs4QuadrantStudio />;
    case 'equilibrium-free-energy-lab':
      return <EquilibriumFreeEnergyLab />;
    default:
      return null;
  }
}
