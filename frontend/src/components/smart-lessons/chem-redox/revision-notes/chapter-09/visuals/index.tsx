import React from 'react';
import { renderChapter9Diagram } from '../diagrams/Chapter9Diagrams';

export { renderChapter9Diagram };

const ClassicalElectronAgentLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.ClassicalElectronAgentLab }))
);
const OxidationNumberSolverLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.OxidationNumberSolverLab }))
);
const DisproportionationClassifierLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.DisproportionationClassifierLab }))
);

const IonElectronBalancerLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.IonElectronBalancerLab }))
);
const RedoxTitrationNfactorLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.RedoxTitrationNfactorLab }))
);
const DaniellElectrodeEmfLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.DaniellElectrodeEmfLab }))
);

export function renderChapter9Tool(key: string): React.ReactNode {
  switch (key) {
    case 'classical-electron-agent-lab':
      return <ClassicalElectronAgentLab />;
    case 'oxidation-number-solver-lab':
      return <OxidationNumberSolverLab />;
    case 'disproportionation-classifier-lab':
      return <DisproportionationClassifierLab />;
    case 'ion-electron-balancer-lab':
      return <IonElectronBalancerLab />;
    case 'redox-titration-nfactor-lab':
      return <RedoxTitrationNfactorLab />;
    case 'daniell-electrode-emf-lab':
      return <DaniellElectrodeEmfLab />;
    default:
      return null;
  }
}
