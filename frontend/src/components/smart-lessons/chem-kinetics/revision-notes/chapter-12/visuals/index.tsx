import React from 'react';
import { renderChapter12Diagram } from '../diagrams/Chapter12Diagrams';

export { renderChapter12Diagram };

const InitialRatesOrderLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.InitialRatesOrderLab }))
);
const IntegratedFirstGasLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.IntegratedFirstGasLab }))
);
const NthOrderHalflifeLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.NthOrderHalflifeLab }))
);

const ArrheniusBoltzmannLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.ArrheniusBoltzmannLab }))
);
const CatalystProfileLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.CatalystProfileLab }))
);
const CollisionStericTheoryLab = React.lazy(() =>
  import('./Topic4And5Labs').then((m) => ({ default: m.CollisionStericTheoryLab }))
);

export function renderChapter12Tool(key: string): React.ReactNode {
  switch (key) {
    case 'initial-rates-order-lab':
      return <InitialRatesOrderLab />;
    case 'integrated-first-gas-lab':
      return <IntegratedFirstGasLab />;
    case 'nth-order-halflife-lab':
      return <NthOrderHalflifeLab />;
    case 'arrhenius-boltzmann-lab':
      return <ArrheniusBoltzmannLab />;
    case 'catalyst-profile-lab':
      return <CatalystProfileLab />;
    case 'collision-steric-theory-lab':
      return <CollisionStericTheoryLab />;
    default:
      return null;
  }
}
