import React from 'react';
import { renderChapter5Diagram } from '../diagrams/Chapter5Diagrams';

export { renderChapter5Diagram };

const DBlockClassifierLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.DBlockClassifierLab }))
);
const DIonConfigLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.DIonConfigLab }))
);
const PhysicalElectrodeTrendLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.PhysicalElectrodeTrendLab }))
);
const SpinMagnetismColourLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.SpinMagnetismColourLab }))
);

const ChromatePh3DStudio = React.lazy(() =>
  import('./Topic4Labs').then((m) => ({ default: m.ChromatePh3DStudio }))
);
const KMnO4EquivalentRedoxLab = React.lazy(() =>
  import('./Topic4Labs').then((m) => ({ default: m.KMnO4EquivalentRedoxLab }))
);

const LanthanoidContractionLab = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.LanthanoidContractionLab }))
);
const ActinoidComparatorLab = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.ActinoidComparatorLab }))
);
const ApplicationsCatalystLab = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.ApplicationsCatalystLab }))
);

export function renderChapter5Tool(key: string): React.ReactNode {
  switch (key) {
    case 'd-block-classifier-lab':
      return <DBlockClassifierLab />;
    case 'd-ion-config-lab':
      return <DIonConfigLab />;
    case 'physical-electrode-trend-lab':
      return <PhysicalElectrodeTrendLab />;
    case 'spin-magnetism-colour-lab':
      return <SpinMagnetismColourLab />;
    case 'chromate-ph-3d-studio':
      return <ChromatePh3DStudio />;
    case 'kmno4-equivalent-redox-lab':
      return <KMnO4EquivalentRedoxLab />;
    case 'lanthanoid-contraction-lab':
      return <LanthanoidContractionLab />;
    case 'actinoid-comparator-lab':
      return <ActinoidComparatorLab />;
    case 'applications-catalyst-lab':
      return <ApplicationsCatalystLab />;
    default:
      return null;
  }
}
