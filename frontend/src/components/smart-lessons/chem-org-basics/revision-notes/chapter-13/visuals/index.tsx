import React from 'react';
import { renderChapter13Diagram } from '../diagrams/Chapter13Diagrams';

export { renderChapter13Diagram };

const HybridisationSigmaPiLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.HybridisationSigmaPiLab }))
);
const IhdStructureCalculatorLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.IhdStructureCalculatorLab }))
);
const IupacPolyfunctionalBuilderLab = React.lazy(() =>
  import('./Topic1To4Labs').then((m) => ({ default: m.IupacPolyfunctionalBuilderLab }))
);

const IsomerismCipClassifierLab = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.IsomerismCipClassifierLab }))
);
const ElectronicHyperconjugationLab = React.lazy(() =>
  import('./Topic5To7Labs').then((m) => ({ default: m.ElectronicHyperconjugationLab }))
);

const PurificationTlcRfLab = React.lazy(() =>
  import('./Topic8To10Labs').then((m) => ({ default: m.PurificationTlcRfLab }))
);
const LassaigneQualitativeLab = React.lazy(() =>
  import('./Topic8To10Labs').then((m) => ({ default: m.LassaigneQualitativeLab }))
);
const ElementalQuantitativeLab = React.lazy(() =>
  import('./Topic8To10Labs').then((m) => ({ default: m.ElementalQuantitativeLab }))
);

export function renderChapter13Tool(key: string): React.ReactNode {
  switch (key) {
    case 'hybridisation-sigma-pi-lab':
      return <HybridisationSigmaPiLab />;
    case 'ihd-structure-calculator-lab':
      return <IhdStructureCalculatorLab />;
    case 'iupac-polyfunctional-builder-lab':
      return <IupacPolyfunctionalBuilderLab />;
    case 'isomerism-cip-classifier-lab':
      return <IsomerismCipClassifierLab />;
    case 'electronic-hyperconjugation-lab':
      return <ElectronicHyperconjugationLab />;
    case 'purification-tlc-rf-lab':
      return <PurificationTlcRfLab />;
    case 'lassaigne-qualitative-lab':
      return <LassaigneQualitativeLab />;
    case 'elemental-quantitative-lab':
      return <ElementalQuantitativeLab />;
    default:
      return null;
  }
}
