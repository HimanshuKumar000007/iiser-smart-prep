import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_CLASSIFICATION_FUNCTIONAL_GROUPS: ChemTopicData = {
  id: 'ch13-topic-03',
  number: 3,
  title: 'Classification of Organic Compounds & Functional Groups',
  shortTitle: 'Classification',
  priority: 'Medium',
  estimatedMinutes: 12,
  recommendedModulesLabel: '3 Modules (3.1–3.3)',
  syllabusCoverage: [
    'Acyclic (Open-Chain) vs Cyclic (Closed-Chain) Skeletons',
    'Alicyclic vs Aromatic (Benzenoid, Non-Benzenoid e.g. Tropolone, & Heterocyclic Aromatic)',
    'Functional Groups & Homologous Series ($\\Delta = \\ce{-CH2-}$ / $14\\text{ u}$)',
  ],
  overviewSummary:
    'Categorises organic molecules across open-chain, alicyclic, benzenoid, non-benzenoid aromatic (tropolone), and heterocyclic ring families alongside functional groups and homologous progressions.',
  modules: [
    {
      id: 'mod-13-3-1',
      code: '3.1',
      title: 'Acyclic, Alicyclic & Heterocyclic Taxonomy',
      shortTitle: 'Skeleton Taxonomy',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Organic skeletons divide first into **acyclic (aliphatic)** open chains and **cyclic (ring)** structures. Cyclic compounds split into **homocyclic/carbocyclic** (rings composed solely of carbon) and **heterocyclic** (rings incorporating $\\ce{N, O, S}$ atoms).',
      diagrams: ['org-classification-taxonomy'],
      diagramCaptions: {
        'org-classification-taxonomy': 'Complete NCERT classification tree spanning acyclic, alicyclic, benzenoid, non-benzenoid, and heterocyclic aromatics.',
      },
      keyPoints: [
        {
          id: 'kp-13-3-1a',
          text: '**Alicyclic compounds** (e.g., cyclopropane, cyclohexene, tetrahydrofuran) are ring molecules whose reactivity resembles aliphatic chains rather than benzene.',
        },
        {
          id: 'kp-13-3-1b',
          text: '**Heterocyclic vs Homocyclic Trap:** Tetrahydrofuran (THF) and oxirane (epoxide) are **alicyclic heterocycles**, whereas pyridine, pyrrole, furan, and thiophene are **aromatic heterocycles**.',
        },
      ],
      rapidSummary: [
        'Ring composition distinguishes homocyclic (all-C) from heterocyclic (non-C atom inside the loop).',
      ],
    },
    {
      id: 'mod-13-3-2',
      code: '3.2',
      title: 'Benzenoid vs Non-Benzenoid & Hückel $(4n+2)\\pi$ Preview',
      shortTitle: 'Aromatic Classes',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Benzenoid aromatics** incorporate one or more benzene rings (benzene, toluene, aniline, naphthalene, anthracene). **Non-benzenoid aromatics** display aromatic stabilisation without a six-membered benzene ring — **tropolone** (7-membered ring) and cyclopentadienyl anion ($6\\pi$) are canonical NCERT/IAT examples!',
      keyPoints: [
        {
          id: 'kp-13-3-2a',
          text: 'Hückel $4n+2$ Criteria: cyclic, completely conjugated (each ring atom has an unhybridised $p$ orbital), planar, with $(4n+2)\\,\\pi$ electrons ($2, 6, 10, 14\\ldots$).',
        },
        {
          id: 'kp-13-3-2b',
          text: 'In **pyrrole, furan, and thiophene**, one lone pair on $\\ce{N/O/S}$ enters the ring $\\pi$-sextet ($6\\pi$); in **pyridine**, nitrogen’s lone pair sits orthogonally in an $sp^2$ orbital, leaving 3 ring double bonds for $6\\pi$ (making pyridine much more basic than pyrrole!).',
          isExtension: true,
        },
      ],
      traps: [
        {
          id: 'trap-13-3-2',
          trap: 'Assuming tropolone or furan are non-aromatic because neither contains a benzene ring.',
          correction: 'Tropolone is the classic NCERT non-benzenoid aromatic compound; furan/pyrrole/thiophene/pyridine are aromatic heterocycles.',
        },
      ],
      rapidSummary: [
        'Tropolone = 7-membered non-benzenoid aromatic; Pyridine basic ($sp^2$ lone pair outside sextet) > Pyrrole (lone pair inside sextet).',
      ],
    },
    {
      id: 'mod-13-3-3',
      code: '3.3',
      title: 'Functional Groups & Homologous Series Progression',
      shortTitle: 'Homologous Series',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **functional group** is an atom or bonded assembly (like $\\ce{-OH}$, $\\ce{-CHO}$, $\\ce{-COOH}$) dictating characteristic chemical reactivity. Molecules sharing the same functional group and general formula form a **homologous series**, stepping cleanly by one $\\ce{-CH2-}$ unit ($\\Delta M = 14\\text{ u}$).',
      keyPoints: [
        {
          id: 'kp-13-3-3a',
          text: 'Adjacent homologues share similar chemical properties (governed by the functional group) and show gradual trends in physical properties (boiling point, density, solubility).',
        },
        {
          id: 'kp-13-3-3b',
          text: '**General Formulas:** Alkanes $\\ce{C_nH_{2n+2}}$, Alkenes/Monocycloalkanes $\\ce{C_nH_{2n}}$, Alkynes $\\ce{C_nH_{2n-2}}$, Monohydric alcohols/Ethers $\\ce{C_nH_{2n+2}O}$.',
        },
      ],
      rapidSummary: [
        'Successive homologues differ by $\\ce{-CH2-}$ ($14\\text{ g mol}^{-1}$), NOT necessarily identical boiling points!',
      ],
    },
  ],
  masterSummary: [
    'Tropolone exemplifies non-benzenoid aromaticity; naphthalene and aniline are benzenoid aromatics.',
    'THF is non-aromatic heterocyclic; furan, pyrrole, thiophene, and pyridine are $6\\pi$ aromatic heterocycles.',
  ],
  revisionChecklist: [
    'Identify whether an aromatic ring is benzenoid, non-benzenoid, or heterocyclic.',
    'Explain why pyrrole is vastly less basic than pyridine using lone-pair orbital location.',
  ],
};
