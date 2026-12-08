import React from 'react';
import { renderChapter19Diagram } from '../diagrams/Chapter19Diagrams';

export { renderChapter19Diagram };

const SugarReducingMutaroLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.SugarReducingMutaroLab }))
);
const AminoAcidZwitterionPiLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.AminoAcidZwitterionPiLab }))
);
const EnzymeBiocatalysisLab = React.lazy(() =>
  import('./Topic1To3Labs').then((m) => ({ default: m.EnzymeBiocatalysisLab }))
);

const VitaminDeficiencyMatrixLab = React.lazy(() =>
  import('./Topic4To6Labs').then((m) => ({ default: m.VitaminDeficiencyMatrixLab }))
);
const DnaChargaffHelixLab = React.lazy(() =>
  import('./Topic4To6Labs').then((m) => ({ default: m.DnaChargaffHelixLab }))
);
const EndocrineHormoneClassLab = React.lazy(() =>
  import('./Topic4To6Labs').then((m) => ({ default: m.EndocrineHormoneClassLab }))
);

export function renderChapter19Tool(key: string): React.ReactNode {
  switch (key) {
    case 'sugar-reducing-mutarotation-lab':
      return <SugarReducingMutaroLab />;
    case 'amino-acid-zwitterion-pi-lab':
      return <AminoAcidZwitterionPiLab />;
    case 'enzyme-biocatalysis-lab':
      return <EnzymeBiocatalysisLab />;
    case 'vitamin-deficiency-matrix-lab':
      return <VitaminDeficiencyMatrixLab />;
    case 'dna-chargaff-helix-lab':
      return <DnaChargaffHelixLab />;
    case 'endocrine-hormone-class-lab':
      return <EndocrineHormoneClassLab />;
    default:
      return null;
  }
}
