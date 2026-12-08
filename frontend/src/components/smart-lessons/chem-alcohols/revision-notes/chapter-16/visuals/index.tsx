import React from 'react';
import { renderChapter16Diagram } from '../diagrams/Chapter16Diagrams';

export { renderChapter16Diagram };

const FunctionalGeometryLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.FunctionalGeometryLab }))
);
const AcidityPkaComparatorLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.AcidityPkaComparatorLab }))
);
const AlcoholReagentOxidiserLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.AlcoholReagentOxidiserLab }))
);
const PhenolReactionRouterLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.PhenolReactionRouterLab }))
);

const WilliamsonEtherValidatorLab = React.lazy(() =>
  import('./Topic5To6Labs').then((m) => ({ default: m.WilliamsonEtherValidatorLab }))
);
const EtherHICleavageLab = React.lazy(() =>
  import('./Topic5To6Labs').then((m) => ({ default: m.EtherHICleavageLab }))
);

export function renderChapter16Tool(key: string): React.ReactNode {
  switch (key) {
    case 'functional-geometry-lab':
      return <FunctionalGeometryLab />;
    case 'acidity-pka-comparator-lab':
      return <AcidityPkaComparatorLab />;
    case 'alcohol-reagent-oxidiser-lab':
      return <AlcoholReagentOxidiserLab />;
    case 'phenol-reaction-router-lab':
      return <PhenolReactionRouterLab />;
    case 'williamson-ether-validator-lab':
      return <WilliamsonEtherValidatorLab />;
    case 'ether-hi-cleavage-lab':
      return <EtherHICleavageLab />;
    default:
      return null;
  }
}
