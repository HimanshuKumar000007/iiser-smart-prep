import React from 'react';
import { renderChapter15Diagram } from '../diagrams/Chapter15Diagrams';

export { renderChapter15Diagram };

const CxBondDipoleMetricsLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.CxBondDipoleMetricsLab }))
);
const HaloSynthesisRouterLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.HaloSynthesisRouterLab }))
);

const Sn1Sn2AmbidentPredictorLab = React.lazy(() =>
  import('./Topic5To8Labs').then((m) => ({ default: m.Sn1Sn2AmbidentPredictorLab }))
);
const PolarimetryEnantiomericLab = React.lazy(() =>
  import('./Topic5To8Labs').then((m) => ({ default: m.PolarimetryEnantiomericLab }))
);
const SnArNitroActivatorLab = React.lazy(() =>
  import('./Topic5To8Labs').then((m) => ({ default: m.SnArNitroActivatorLab }))
);
const PolyhalogenHazardsLab = React.lazy(() =>
  import('./Topic5To8Labs').then((m) => ({ default: m.PolyhalogenHazardsLab }))
);

export function renderChapter15Tool(key: string): React.ReactNode {
  switch (key) {
    case 'cx-bond-dipole-metrics-lab':
      return <CxBondDipoleMetricsLab />;
    case 'halo-synthesis-router-lab':
      return <HaloSynthesisRouterLab />;
    case 'sn1-sn2-ambident-predictor-lab':
      return <Sn1Sn2AmbidentPredictorLab />;
    case 'polarimetry-enantiomeric-lab':
      return <PolarimetryEnantiomericLab />;
    case 'snar-nitro-activator-lab':
      return <SnArNitroActivatorLab />;
    case 'polyhalogen-hazards-lab':
      return <PolyhalogenHazardsLab />;
    default:
      return null;
  }
}
