import React from 'react';
import { renderChapter11Diagram } from '../diagrams/Chapter11Diagrams';

export { renderChapter11Diagram };

const GalvanicCellStudioLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.GalvanicCellStudioLab }))
);
const NernstConcentrationCellLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.NernstConcentrationCellLab }))
);
const ConductanceKappaConverterLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.ConductanceKappaConverterLab }))
);
const KohlrauschWeakKspLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.KohlrauschWeakKspLab }))
);

const ElectrolysisProductPredictorLab = React.lazy(() =>
  import('./Topic5To8Labs').then((m) => ({ default: m.ElectrolysisProductPredictorLab }))
);
const FaradayElectrolysisLab = React.lazy(() =>
  import('./Topic5To8Labs').then((m) => ({ default: m.FaradayElectrolysisLab }))
);
const BatteryFuelCellExplorerLab = React.lazy(() =>
  import('./Topic5To8Labs').then((m) => ({ default: m.BatteryFuelCellExplorerLab }))
);
const IronCorrosionNernstLab = React.lazy(() =>
  import('./Topic5To8Labs').then((m) => ({ default: m.IronCorrosionNernstLab }))
);

export function renderChapter11Tool(key: string): React.ReactNode {
  switch (key) {
    case 'galvanic-cell-studio-lab':
      return <GalvanicCellStudioLab />;
    case 'nernst-concentration-cell-lab':
      return <NernstConcentrationCellLab />;
    case 'conductance-kappa-converter-lab':
      return <ConductanceKappaConverterLab />;
    case 'kohlrausch-weak-ksp-lab':
      return <KohlrauschWeakKspLab />;
    case 'electrolysis-product-predictor-lab':
      return <ElectrolysisProductPredictorLab />;
    case 'faraday-electrolysis-lab':
      return <FaradayElectrolysisLab />;
    case 'battery-fuel-cell-explorer-lab':
      return <BatteryFuelCellExplorerLab />;
    case 'iron-corrosion-nernst-lab':
      return <IronCorrosionNernstLab />;
    default:
      return null;
  }
}
