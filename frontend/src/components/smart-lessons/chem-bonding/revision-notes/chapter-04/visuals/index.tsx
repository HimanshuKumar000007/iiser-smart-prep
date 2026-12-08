import React from 'react';
import { renderChapter4Diagram } from '../diagrams/Chapter4Diagrams';

export { renderChapter4Diagram };

const LewisResonanceExplorer = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.LewisResonanceExplorer }))
);
const FormalChargeOctetChecker = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.FormalChargeOctetChecker }))
);
const BornHaberFajansLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.BornHaberFajansLab }))
);
const DipoleMorseExplorer = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.DipoleMorseExplorer }))
);

const StericVsepr3DStudio = React.lazy(() =>
  import('./Topic4To6Labs').then((m) => ({ default: m.StericVsepr3DStudio }))
);
const TbpApicalEquatorialLab = React.lazy(() =>
  import('./Topic4To6Labs').then((m) => ({ default: m.TbpApicalEquatorialLab }))
);
const VbtOverlapChecker = React.lazy(() =>
  import('./Topic4To6Labs').then((m) => ({ default: m.VbtOverlapChecker }))
);
const HybridisationSCharacterLab = React.lazy(() =>
  import('./Topic4To6Labs').then((m) => ({ default: m.HybridisationSCharacterLab }))
);
const SelfIonizationHybridChecker = React.lazy(() =>
  import('./Topic4To6Labs').then((m) => ({ default: m.SelfIonizationHybridChecker }))
);

const MoDiagramBuilder = React.lazy(() =>
  import('./Topic7To9Labs').then((m) => ({ default: m.MoDiagramBuilder }))
);
const O2SeriesBondComparator = React.lazy(() =>
  import('./Topic7To9Labs').then((m) => ({ default: m.O2SeriesBondComparator }))
);
const HydrogenBondBoilingLab = React.lazy(() =>
  import('./Topic7To9Labs').then((m) => ({ default: m.HydrogenBondBoilingLab }))
);

export function renderChapter4Tool(key: string): React.ReactNode {
  switch (key) {
    case 'lewis-resonance-explorer':
      return <LewisResonanceExplorer />;
    case 'formal-charge-octet-checker':
      return <FormalChargeOctetChecker />;
    case 'born-haber-fajans-lab':
      return <BornHaberFajansLab />;
    case 'dipole-morse-explorer':
      return <DipoleMorseExplorer />;
    case 'steric-vsepr-3d-studio':
      return <StericVsepr3DStudio />;
    case 'tbp-apical-equatorial-lab':
      return <TbpApicalEquatorialLab />;
    case 'vbt-overlap-checker':
      return <VbtOverlapChecker />;
    case 'hybridisation-s-character-lab':
      return <HybridisationSCharacterLab />;
    case 'self-ionization-hybrid-checker':
      return <SelfIonizationHybridChecker />;
    case 'mo-diagram-builder':
      return <MoDiagramBuilder />;
    case 'o2-series-bond-comparator':
      return <O2SeriesBondComparator />;
    case 'hydrogen-bond-boiling-lab':
      return <HydrogenBondBoilingLab />;
    default:
      return null;
  }
}
