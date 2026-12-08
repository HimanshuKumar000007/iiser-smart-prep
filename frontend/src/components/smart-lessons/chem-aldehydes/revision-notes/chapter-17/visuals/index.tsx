import React from 'react';
import { renderChapter17Diagram } from '../diagrams/Chapter17Diagrams';

export { renderChapter17Diagram };

const CarbonylPrepRouterLab = React.lazy(() =>
  import('./Topic1To5Labs').then((m) => ({ default: m.CarbonylPrepRouterLab }))
);
const CarbonylAdductPhLab = React.lazy(() =>
  import('./Topic1To5Labs').then((m) => ({ default: m.CarbonylAdductPhLab }))
);
const CarbonylDiagnosticsLab = React.lazy(() =>
  import('./Topic1To5Labs').then((m) => ({ default: m.CarbonylDiagnosticsLab }))
);
const AldolCannizzaroStudio = React.lazy(() =>
  import('./Topic1To5Labs').then((m) => ({ default: m.AldolCannizzaroStudio }))
);

const CarboxylicPkaAcidityLab = React.lazy(() =>
  import('./Topic6To10Labs').then((m) => ({ default: m.CarboxylicPkaAcidityLab }))
);
const CarboxylicAcylHvzLab = React.lazy(() =>
  import('./Topic6To10Labs').then((m) => ({ default: m.CarboxylicAcylHvzLab }))
);

export function renderChapter17Tool(key: string): React.ReactNode {
  switch (key) {
    case 'carbonyl-prep-router-lab':
      return <CarbonylPrepRouterLab />;
    case 'carbonyl-adduct-ph-lab':
      return <CarbonylAdductPhLab />;
    case 'carbonyl-diagnostics-lab':
      return <CarbonylDiagnosticsLab />;
    case 'aldol-cannizzaro-studio':
      return <AldolCannizzaroStudio />;
    case 'carboxylic-pka-acidity-lab':
      return <CarboxylicPkaAcidityLab />;
    case 'carboxylic-acyl-hvz-lab':
      return <CarboxylicAcylHvzLab />;
    default:
      return null;
  }
}
