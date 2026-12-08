import React from 'react';
import { renderChapter2Diagram } from '../diagrams/Chapter2Diagrams';

export { renderChapter2Diagram };

const CathodeRayDeflectionSimulator = React.lazy(() =>
  import('./Topic1And2Labs').then((m) => ({ default: m.CathodeRayDeflectionSimulator }))
);
const OilDropEquilibriumSimulator = React.lazy(() =>
  import('./Topic1And2Labs').then((m) => ({ default: m.OilDropEquilibriumSimulator }))
);
const AtomicSpeciesExplorer = React.lazy(() =>
  import('./Topic1And2Labs').then((m) => ({ default: m.AtomicSpeciesExplorer }))
);
const RutherfordScatteringSimulator = React.lazy(() =>
  import('./Topic1And2Labs').then((m) => ({ default: m.RutherfordScatteringSimulator }))
);

const EmWaveExplorer = React.lazy(() =>
  import('./Topic3Labs').then((m) => ({ default: m.EmWaveExplorer }))
);
const EmSpectrumNavigator = React.lazy(() =>
  import('./Topic3Labs').then((m) => ({ default: m.EmSpectrumNavigator }))
);
const BlackbodyRadiationGraph = React.lazy(() =>
  import('./Topic3Labs').then((m) => ({ default: m.BlackbodyRadiationGraph }))
);
const PhotonEnergyConverter = React.lazy(() =>
  import('./Topic3Labs').then((m) => ({ default: m.PhotonEnergyConverter }))
);
const PhotoelectricEffectSimulator = React.lazy(() =>
  import('./Topic3Labs').then((m) => ({ default: m.PhotoelectricEffectSimulator }))
);
const HydrogenSpectrumExplorer = React.lazy(() =>
  import('./Topic3Labs').then((m) => ({ default: m.HydrogenSpectrumExplorer }))
);

const BohrAtomSimulator = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.BohrAtomSimulator }))
);
const DeBroglieWavelengthCalculator = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.DeBroglieWavelengthCalculator }))
);
const UncertaintyWavePacketExplorer = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.UncertaintyWavePacketExplorer }))
);

const QuantumNumberValidator = React.lazy(() =>
  import('./Topic6Labs').then((m) => ({ default: m.QuantumNumberValidator }))
);
const AtomicOrbitalExplorer = React.lazy(() =>
  import('./Topic6Labs').then((m) => ({ default: m.AtomicOrbitalExplorer }))
);
const RadialProbabilityExplorer = React.lazy(() =>
  import('./Topic6Labs').then((m) => ({ default: m.RadialProbabilityExplorer }))
);
const OrbitalFillingOrderExplorer = React.lazy(() =>
  import('./Topic6Labs').then((m) => ({ default: m.OrbitalFillingOrderExplorer }))
);
const ElectronicConfigBuilder = React.lazy(() =>
  import('./Topic6Labs').then((m) => ({ default: m.ElectronicConfigBuilder }))
);

export function renderChapter2Tool(key: string): React.ReactNode {
  switch (key) {
    case 'cathode-ray-deflection-sim':
      return <CathodeRayDeflectionSimulator />;
    case 'oil-drop-equilibrium-sim':
      return <OilDropEquilibriumSimulator />;
    case 'atomic-species-explorer':
      return <AtomicSpeciesExplorer />;
    case 'rutherford-scattering-sim':
      return <RutherfordScatteringSimulator />;
    case 'em-wave-explorer':
      return <EmWaveExplorer />;
    case 'em-spectrum-navigator':
      return <EmSpectrumNavigator />;
    case 'blackbody-radiation-graph':
      return <BlackbodyRadiationGraph />;
    case 'photon-energy-converter':
      return <PhotonEnergyConverter />;
    case 'photoelectric-effect-sim':
      return <PhotoelectricEffectSimulator />;
    case 'hydrogen-spectrum-explorer':
      return <HydrogenSpectrumExplorer />;
    case 'bohr-atom-simulator':
      return <BohrAtomSimulator />;
    case 'de-broglie-calculator':
      return <DeBroglieWavelengthCalculator />;
    case 'uncertainty-wavepacket-explorer':
      return <UncertaintyWavePacketExplorer />;
    case 'quantum-number-validator':
      return <QuantumNumberValidator />;
    case 'atomic-orbital-explorer':
      return <AtomicOrbitalExplorer />;
    case 'radial-probability-explorer':
      return <RadialProbabilityExplorer />;
    case 'orbital-filling-order-explorer':
      return <OrbitalFillingOrderExplorer />;
    case 'electronic-configuration-builder':
      return <ElectronicConfigBuilder />;
    default:
      return null;
  }
}
