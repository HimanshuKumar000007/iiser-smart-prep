import React from 'react';
import { renderChapter8Diagram } from '../diagrams/Chapter8Diagrams';

export { renderChapter8Diagram };

const PhysicalVapourHenryLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.PhysicalVapourHenryLab }))
);
const DynamicKcKpAlgebraLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.DynamicKcKpAlgebraLab }))
);
const IceGibbsLeChatelierLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.IceGibbsLeChatelierLab }))
);

const WaterKwAcidBaseExplorer = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.WaterKwAcidBaseExplorer }))
);
const WeakUltraDilutePHLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.WeakUltraDilutePHLab }))
);
const SaltHydrolysisStudio = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.SaltHydrolysisStudio }))
);

const BufferHendersonCapacityLab = React.lazy(() =>
  import('./Topic6And7Labs').then((m) => ({ default: m.BufferHendersonCapacityLab }))
);
const TitrationCurveIndicatorLab = React.lazy(() =>
  import('./Topic6And7Labs').then((m) => ({ default: m.TitrationCurveIndicatorLab }))
);
const KspCommonIonLab = React.lazy(() =>
  import('./Topic6And7Labs').then((m) => ({ default: m.KspCommonIonLab }))
);
const PrecipitationQspSelectiveLab = React.lazy(() =>
  import('./Topic6And7Labs').then((m) => ({ default: m.PrecipitationQspSelectiveLab }))
);

export function renderChapter8Tool(key: string): React.ReactNode {
  switch (key) {
    case 'physical-vapour-henry-lab':
      return <PhysicalVapourHenryLab />;
    case 'dynamic-kc-kp-algebra-lab':
      return <DynamicKcKpAlgebraLab />;
    case 'ice-gibbs-lechatelier-lab':
      return <IceGibbsLeChatelierLab />;
    case 'water-kw-acidbase-explorer':
      return <WaterKwAcidBaseExplorer />;
    case 'weak-ultra-dilute-ph-lab':
      return <WeakUltraDilutePHLab />;
    case 'salt-hydrolysis-studio':
      return <SaltHydrolysisStudio />;
    case 'buffer-henderson-capacity-lab':
      return <BufferHendersonCapacityLab />;
    case 'titration-curve-indicator-lab':
      return <TitrationCurveIndicatorLab />;
    case 'ksp-common-ion-lab':
      return <KspCommonIonLab />;
    case 'precipitation-qsp-selective-lab':
      return <PrecipitationQspSelectiveLab />;
    default:
      return null;
  }
}
