import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_CLASSIFICATION: ChemTopicData = {
  id: 'ch14-topic-01',
  number: 1,
  title: 'Classification of Hydrocarbons',
  shortTitle: 'Classification',
  priority: 'Medium',
  estimatedMinutes: 12,
  recommendedModulesLabel: '3 Modules (1.1–1.3)',
  syllabusCoverage: [
    'Hydrocarbons Strictly Defined (Carbon + Hydrogen Only; LPG/CNG/LNG Fuels)',
    'Saturated (Alkanes/Cycloalkanes) vs Unsaturated (Alkenes/Alkynes/Dienes) Skeletons',
    'Aromatic Arenes (Benzenoid vs Non-Benzenoid) & Unsaturation/IHD Differentiation',
  ],
  overviewSummary:
    'Categorises all pure C–H hydrocarbons by carbon-carbon bond saturation, acyclic vs alicyclic ring closure, and benzenoid vs non-benzenoid aromaticity.',
  modules: [
    {
      id: 'mod-14-1-1',
      code: '1.1',
      title: 'Hydrocarbon Fuel Feedstocks & Three-Way Structural Split',
      shortTitle: 'Hydrocarbon Taxonomy',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Hydrocarbons** contain solely carbon and hydrogen and supply daily energy via **LPG** (liquefied propane/butane), **CNG** (compressed methane), and **LNG** (cryogenic liquefied natural gas). Based on carbon–carbon bond types, they split cleanly into **saturated** ($\\ce{C-C}$ only), **unsaturated** ($\\ce{C=C}$ / $\\ce{C#C}$), and **aromatic** cyclic molecules.',
      diagrams: ['hc-classification-map'],
      diagramCaptions: {
        'hc-classification-map': 'Structural classification tree contrasting saturated, unsaturated, and benzenoid/non-benzenoid aromatic hydrocarbons.',
      },
      keyPoints: [
        {
          id: 'kp-14-1-1a',
          text: '**Kerosene & Petrol Fractions:** Fractional distillation of crude petroleum isolates saturated & aromatic C₅–C₁₆ blends; **coal tar** provides condensed aromatic hydrocarbons.',
        },
      ],
      rapidSummary: [
        'CNG = mainly $\\ce{CH4}$ under pressure; LPG = liquefied butane/isobutane/propane blend.',
      ],
    },
    {
      id: 'mod-14-1-2',
      code: '1.2',
      title: 'Saturated vs Unsaturated & General Formula Isomer Pairs',
      shortTitle: 'Saturation & Formulas',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Open-chain **alkanes** satisfy $\\ce{C_nH_{2n+2}}$ ($\\text{IHD}=0$). Dropping two hydrogens yields either a ring (**monocycloalkanes**, saturated!) or one $\\ce{C=C}$ (**alkenes**, unsaturated) — BOTH sharing general formula **$\\ce{C_nH_{2n}}$**! Dropping another two hydrogens yields **alkynes** or **alkadienes** ($\\ce{C_nH_{2n-2}}$, $\\text{IHD}=2$).',
      tables: [
        {
          title: 'Hydrocarbon Series Formula vs Saturation Traps',
          headers: ['Family', 'Formula', 'IHD', 'Chemical Reactivity'],
          rows: [
            { cells: ['Acyclic Alkanes ($sp^3$)', '$\\ce{C_nH_{2n+2}}$', '$0$', 'Inert toward cold $\\ce{Br2/CCl4}$ and Baeyer $\\ce{KMnO4}$'] },
            { cells: ['Cycloalkanes ($sp^3$)', '$\\ce{C_nH_{2n}}$ ($n\\ge 3$)', '$1$', 'Saturated! (Only cyclopropane breaks open with $\\ce{Br2}$)'] },
            { cells: ['Mono-Alkenes ($sp^2$)', '$\\ce{C_nH_{2n}}$ ($n\\ge 2$)', '$1$', 'Unsaturated; decolourises $\\ce{Br2/CCl4}$ and cold $\\ce{KMnO4}$'] },
            { cells: ['Mono-Alkynes / Alkadienes', '$\\ce{C_nH_{2n-2}}$ ($n\\ge 2,3$)', '$2$', 'Terminal alkynes additionally precipitate $\\ce{Ag+/Cu+}$'] },
          ],
        },
      ],
      rapidSummary: [
        'Alkenes and cycloalkanes are **functional isomers** ($\\ce{C_nH_{2n}}$); Alkynes and alkadienes share $\\ce{C_nH_{2n-2}}$!',
      ],
    },
    {
      id: 'mod-14-1-3',
      code: '1.3',
      title: 'Benzenoid vs Non-Benzenoid Aromatic Hydrocarbons',
      shortTitle: 'Aromatic Classes',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Aromatic hydrocarbons (arenes)** resist typical alkene additions despite high formal unsaturation (benzene $\\ce{C6H6}$ has $\\text{IHD}=4$), favouring **electrophilic substitution**. **Benzenoid** arenes fuse 6-membered benzene rings (benzene, toluene, naphthalene, anthracene), whereas **non-benzenoid** hydrocarbons achieve $(4n+2)\\pi$ aromaticity using 5/7-membered loops (**azulene $\\ce{C10H8}$**, an isomer of naphthalene!).',
      rapidSummary: [
        'Naphthalene (fused $6+6$) and Azulene (fused $5+7$, non-benzenoid deep blue solid) are structural isomers with formula $\\ce{C10H8}$!',
      ],
    },
  ],
  masterSummary: [
    'Hydrocarbons split into saturated alkanes/cycloalkanes, unsaturated alkenes/alkynes, and aromatic arenes.',
    'Shared general formulas create classic ring-chain & functional isomer pairs ($\\ce{C_nH_{2n}}$ and $\\ce{C_nH_{2n-2}}$).',
  ],
  revisionChecklist: [
    'Distinguish cycloalkanes from alkenes quickly using cold $\\ce{Br2/CCl4}$ and $\\ce{KMnO4}$.',
  ],
};
