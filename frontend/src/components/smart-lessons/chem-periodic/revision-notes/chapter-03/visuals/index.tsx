import React from 'react';
import { renderChapter3Diagram } from '../diagrams/Chapter3Diagrams';

export { renderChapter3Diagram };

const TriadMendeleevTester = React.lazy(() =>
  import('./Topic1And2Labs').then((m) => ({ default: m.TriadMendeleevTester }))
);
const MoseleyLawExplorer = React.lazy(() =>
  import('./Topic1And2Labs').then((m) => ({ default: m.MoseleyLawExplorer }))
);
const IupacSuperheavyNamer = React.lazy(() =>
  import('./Topic1And2Labs').then((m) => ({ default: m.IupacSuperheavyNamer }))
);

const ConfigToPositionLab = React.lazy(() =>
  import('./Topic3And4Labs').then((m) => ({ default: m.ConfigToPositionLab }))
);
const SpdfBlockExplorer = React.lazy(() =>
  import('./Topic3And4Labs').then((m) => ({ default: m.SpdfBlockExplorer }))
);
const Interactive118TableProbe = React.lazy(() =>
  import('./Topic3And4Labs').then((m) => ({ default: m.Interactive118TableProbe }))
);

const SlaterZeffCalculator = React.lazy(() =>
  import('./Topic5Labs').then((m) => ({ default: m.SlaterZeffCalculator }))
);
const AtomicIsoelectronicRadiiLab = React.lazy(() =>
  import('./Topic5Labs').then((m) => ({ default: m.AtomicIsoelectronicRadiiLab }))
);
const IonizationEnthalpyPlotter = React.lazy(() =>
  import('./Topic5Labs').then((m) => ({ default: m.IonizationEnthalpyPlotter }))
);
const EgHSignAndEnLab = React.lazy(() =>
  import('./Topic5Labs').then((m) => ({ default: m.EgHSignAndEnLab }))
);
const InertPairValencyChecker = React.lazy(() =>
  import('./Topic5Labs').then((m) => ({ default: m.InertPairValencyChecker }))
);
const OxideCharacterClassifier = React.lazy(() =>
  import('./Topic5Labs').then((m) => ({ default: m.OxideCharacterClassifier }))
);

export function renderChapter3Tool(key: string): React.ReactNode {
  switch (key) {
    case 'triad-mendeleev-tester':
      return <TriadMendeleevTester />;
    case 'moseley-law-explorer':
      return <MoseleyLawExplorer />;
    case 'iupac-superheavy-namer':
      return <IupacSuperheavyNamer />;
    case 'config-to-position-lab':
      return <ConfigToPositionLab />;
    case 'spdf-block-explorer':
      return <SpdfBlockExplorer />;
    case 'interactive-118-table-probe':
      return <Interactive118TableProbe />;
    case 'slater-zeff-calculator':
      return <SlaterZeffCalculator />;
    case 'atomic-isoelectronic-radii-lab':
      return <AtomicIsoelectronicRadiiLab />;
    case 'ionization-enthalpy-plotter':
      return <IonizationEnthalpyPlotter />;
    case 'egh-sign-and-en-lab':
      return <EgHSignAndEnLab />;
    case 'inert-pair-valency-checker':
      return <InertPairValencyChecker />;
    case 'oxide-character-classifier':
      return <OxideCharacterClassifier />;
    default:
      return null;
  }
}
