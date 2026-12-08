import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_CARBONYL_USES: ChemTopicData = {
  id: 'ch17-topic-05',
  number: 5,
  title: 'Uses of Aldehydes and Ketones',
  shortTitle: 'Uses of Aldehydes & Ketones',
  priority: 'Medium',
  estimatedMinutes: 4,
  recommendedModulesLabel: '1 Module (5.1)',
  syllabusCoverage: [
    'Formalin ($40\\%$ Aqueous Methanal) Biological Specimen Preservation & Bakelite / Urea-Formaldehyde Resins',
    'Ethanal Polymer/Acid Synthesis, Benzaldehyde Perfumery & Acetone / MEK Solvents',
  ],
  overviewSummary:
    'Summarises high-frequency NCERT applications of formaldehyde (formalin/bakelite), acetaldehyde, benzaldehyde, and industrial ketone solvents.',
  modules: [
    {
      id: 'mod-17-5-1',
      code: '5.1',
      title: 'Formalin, Polymer Resins, Perfumery Aromas & Acetone/MEK Solvents',
      shortTitle: 'Formalin, Resins & Solvents',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Formaldehyde ($\\ce{HCHO}$)** sells as **Formalin**—a **$40\\%$ aqueous solution** used directly to preserve biological specimens and build crosslinked **Bakelite (phenol–formaldehyde)** and **urea–formaldehyde** thermosetting plastics. **Acetaldehyde** serves as starting feedstock for acetic acid, ethyl acetate, vinyl acetate polymers, and synthetic drugs. Aromatic aldehydes **benzaldehyde**, **vanillin**, and **salicylaldehyde** drive flavourings and perfumery! Meanwhile **acetone ($\\ce{CH3COCH3}$)** and ethyl methyl ketone (**butan-2-one, MEK**) stand out industrially as powerful low-boiling polar aprotic lacquer, nail-polish, and polymer solvents.',
      rapidSummary: [
        'NCERT metric: **Formalin = $40\\%$ aqueous formaldehyde ($\\ce{HCHO}$)** (biological specimen preservative & Bakelite monomer!).',
      ],
    },
  ],
  masterSummary: [
    'Formalin (40% aq. HCHO) preserves tissues and forms Bakelite; benzaldehyde, vanillin, and acetone drive fragrance and solvent uses.',
  ],
  revisionChecklist: [
    'Recall the exact percentage composition of Formalin (40% aq. methanal) and key Bakelite precursors.',
  ],
};
