import React from 'react';
import { renderChapter14Diagram } from '../diagrams/Chapter14Diagrams';

export { renderChapter14Diagram };

const HalogenationSelectivityLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.HalogenationSelectivityLab }))
);
const NewmanConformationExplorerLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.NewmanConformationExplorerLab }))
);
const AlkeneOzonolysisMarkovnikovLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.AlkeneOzonolysisMarkovnikovLab }))
);

const AlkyneReagentPathwayLab = React.lazy(() =>
  import('./Topic4To6Labs').then((m) => ({ default: m.AlkyneReagentPathwayLab }))
);
const HuckelEasDirectingStudio = React.lazy(() =>
  import('./Topic4To6Labs').then((m) => ({ default: m.HuckelEasDirectingStudio }))
);
const PahBioactivationToxicityLab = React.lazy(() =>
  import('./Topic4To6Labs').then((m) => ({ default: m.PahBioactivationToxicityLab }))
);

export function renderChapter14Tool(key: string): React.ReactNode {
  switch (key) {
    case 'halogenation-selectivity-lab':
      return <HalogenationSelectivityLab />;
    case 'newman-conformation-explorer-lab':
      return <NewmanConformationExplorerLab />;
    case 'alkene-ozonolysis-markovnikov-lab':
      return <AlkeneOzonolysisMarkovnikovLab />;
    case 'alkyne-reagent-pathway-lab':
      return <AlkyneReagentPathwayLab />;
    case 'huckel-eas-directing-studio':
      return <HuckelEasDirectingStudio />;
    case 'pah-bioactivation-toxicity-lab':
      return <PahBioactivationToxicityLab />;
    default:
      return null;
  }
}
