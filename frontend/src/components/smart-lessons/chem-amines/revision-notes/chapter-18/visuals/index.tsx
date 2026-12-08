import React from 'react';
import { renderChapter18Diagram } from '../diagrams/Chapter18Diagrams';

export { renderChapter18Diagram };

const AminePrepStrategyLab = React.lazy(() =>
  import('./Topic1To5Labs').then((m) => ({ default: m.AminePrepStrategyLab }))
);
const AmineBasicityPkbLab = React.lazy(() =>
  import('./Topic1To5Labs').then((m) => ({ default: m.AmineBasicityPkbLab }))
);

const AmineHinsbergDiagnosticLab = React.lazy(() =>
  import('./Topic6To10Labs').then((m) => ({ default: m.AmineHinsbergDiagnosticLab }))
);
const AnilineEasControllerLab = React.lazy(() =>
  import('./Topic6To10Labs').then((m) => ({ default: m.AnilineEasControllerLab }))
);
const DiazoniumConverterWheelLab = React.lazy(() =>
  import('./Topic6To10Labs').then((m) => ({ default: m.DiazoniumConverterWheelLab }))
);
const AromaticRetrosynthesisBuilderLab = React.lazy(() =>
  import('./Topic6To10Labs').then((m) => ({ default: m.AromaticRetrosynthesisBuilderLab }))
);

export function renderChapter18Tool(key: string): React.ReactNode {
  switch (key) {
    case 'amine-prep-strategy-lab':
      return <AminePrepStrategyLab />;
    case 'amine-basicity-pkb-lab':
      return <AmineBasicityPkbLab />;
    case 'amine-hinsberg-diagnostic-lab':
      return <AmineHinsbergDiagnosticLab />;
    case 'aniline-eas-controller-lab':
      return <AnilineEasControllerLab />;
    case 'diazonium-converter-wheel-lab':
      return <DiazoniumConverterWheelLab />;
    case 'aromatic-retrosynthesis-builder-lab':
      return <AromaticRetrosynthesisBuilderLab />;
    default:
      return null;
  }
}
