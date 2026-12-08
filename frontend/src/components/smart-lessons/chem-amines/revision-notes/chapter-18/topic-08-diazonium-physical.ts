import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_08_DIAZONIUM_PHYSICAL: ChemTopicData = {
  id: 'ch18-topic-08',
  number: 8,
  title: 'Physical Properties of Diazonium Salts',
  shortTitle: 'Physical Properties (ArN2+)',
  priority: 'Medium',
  estimatedMinutes: 4,
  recommendedModulesLabel: '1 Module (8.1)',
  syllabusCoverage: [
    'Colourless Crystalline Ionic Solids, High Water Solubility & Dry Shock Decomposition',
    'Stable Water-Insoluble **Benzenediazonium Fluoroborate ($\\ce{ArN2+BF4-}$)** vs Thermolabile Chlorides',
  ],
  overviewSummary:
    'Contrasts soluble, shock-sensitive dry diazonium chlorides with stable, isolable water-insoluble tetrafluoroborate salts.',
  modules: [
    {
      id: 'mod-18-8-1',
      code: '8.1',
      title: 'Water Solubility, Dry Detonation Risk & Fluoroborate Salt Stability',
      shortTitle: 'Salt Solubility & Stability',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Benzenediazonium chloride ($\\ce{C6H5N2+Cl-}$)** is a **colourless crystalline ionic solid freely soluble in cold water**, decomposing smoothly when warmed! In the **dry solid state**, many diazonium halides/nitrates decompose violently on gentle heating or mechanical shock. A vital exception is **benzenediazonium fluoroborate ($\\ce{C6H5N2+BF4-}$)**, which precipitates cleanly as a **water-insoluble salt that remains stable at room temperature** until strongly heated dry (Balz–Schiemann decomposition to $\\ce{ArF}$ or with $\\ce{NaNO2/Cu}$ to $\\ce{ArNO2}$!).',
      rapidSummary: [
        'Contrast cleanly: **$\\ce{ArN2+Cl-}$** = Water-soluble & decomposes quickly on warming; **$\\ce{ArN2+BF4-}$** = Water-insoluble & room-temp stable!',
      ],
    },
  ],
  masterSummary: [
    'Diazonium chlorides dissolve easily in cold water and turn dangerous dry, whereas ArN2+BF4− precipitates insolubly and handles safely at 298 K.',
  ],
  revisionChecklist: [
    'Compare water solubility and room-temperature thermal stability between PhN2+Cl− and PhN2+BF4−.',
  ],
};
