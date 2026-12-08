import React from 'react';
import { renderChapter6Diagram } from '../diagrams/Chapter6Diagrams';

export { renderChapter6Diagram };

const WernerAgclLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.WernerAgclLab }))
);
const LigandCnSolverLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.LigandCnSolverLab }))
);
const IupacFormulaNamerLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.IupacFormulaNamerLab }))
);

const StructuralAmbidentateLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.StructuralAmbidentateLab }))
);
const Stereo3DIsomerLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.Stereo3DIsomerLab }))
);
const SpectrochemicalVbtLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.SpectrochemicalVbtLab }))
);
const CftSplittingCfseLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.CftSplittingCfseLab }))
);

const CarbonylSynergicLab = React.lazy(() =>
  import('./Topic6And7Labs').then((m) => ({ default: m.CarbonylSynergicLab }))
);
const ChelateBetaStabilityLab = React.lazy(() =>
  import('./Topic6And7Labs').then((m) => ({ default: m.ChelateBetaStabilityLab }))
);
const CoordApplicationsLab = React.lazy(() =>
  import('./Topic6And7Labs').then((m) => ({ default: m.CoordApplicationsLab }))
);

export function renderChapter6Tool(key: string): React.ReactNode {
  switch (key) {
    case 'werner-agcl-lab':
      return <WernerAgclLab />;
    case 'ligand-cn-solver-lab':
      return <LigandCnSolverLab />;
    case 'iupac-formula-namer-lab':
      return <IupacFormulaNamerLab />;
    case 'structural-ambidentate-lab':
      return <StructuralAmbidentateLab />;
    case 'stereo-3d-isomer-lab':
      return <Stereo3DIsomerLab />;
    case 'spectrochemical-vbt-lab':
      return <SpectrochemicalVbtLab />;
    case 'cft-splitting-cfse-lab':
      return <CftSplittingCfseLab />;
    case 'carbonyl-synergic-lab':
      return <CarbonylSynergicLab />;
    case 'chelate-beta-stability-lab':
      return <ChelateBetaStabilityLab />;
    case 'coord-applications-lab':
      return <CoordApplicationsLab />;
    default:
      return null;
  }
}
