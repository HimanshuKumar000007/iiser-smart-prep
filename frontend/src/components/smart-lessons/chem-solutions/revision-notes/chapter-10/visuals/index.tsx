import React from 'react';
import { renderChapter10Diagram } from '../diagrams/Chapter10Diagrams';

export { renderChapter10Diagram };

const ConcentrationConverterLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.ConcentrationConverterLab }))
);
const HenrysLawSolubilityLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.HenrysLawSolubilityLab }))
);
const RaoultVleStudioLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.RaoultVleStudioLab }))
);

const AzeotropeMargulesLab = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.AzeotropeMargulesLab }))
);
const ColligativeMolarMassLab = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.ColligativeMolarMassLab }))
);
const OsmoticReverseOsmosisLab = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.OsmoticReverseOsmosisLab }))
);
const VantHoffAbnormalLab = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.VantHoffAbnormalLab }))
);

export function renderChapter10Tool(key: string): React.ReactNode {
  switch (key) {
    case 'concentration-converter-lab':
      return <ConcentrationConverterLab />;
    case 'henrys-law-solubility-lab':
      return <HenrysLawSolubilityLab />;
    case 'raoult-vle-studio-lab':
      return <RaoultVleStudioLab />;
    case 'azeotrope-margules-lab':
      return <AzeotropeMargulesLab />;
    case 'colligative-molar-mass-lab':
      return <ColligativeMolarMassLab />;
    case 'osmotic-reverse-osmosis-lab':
      return <OsmoticReverseOsmosisLab />;
    case 'vant-hoff-abnormal-lab':
      return <VantHoffAbnormalLab />;
    default:
      return null;
  }
}
