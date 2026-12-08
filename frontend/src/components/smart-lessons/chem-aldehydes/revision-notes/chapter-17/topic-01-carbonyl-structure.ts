import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_CARBONYL_STRUCTURE: ChemTopicData = {
  id: 'ch17-topic-01',
  number: 1,
  title: 'Nomenclature & Structure of the Carbonyl Group',
  shortTitle: 'Carbonyl Structure & Naming',
  priority: 'Medium',
  estimatedMinutes: 8,
  recommendedModulesLabel: '2 Modules (1.1–1.2)',
  syllabusCoverage: [
    'Aldehyde (`-al` / `-carbaldehyde`) & Ketone (`-one` / `oxo-` / `formyl-`) IUPAC vs Common Benchmarks',
    'Carbonyl Carbon $sp^2$ Trigonal Planarity (~$120^\\circ$) & $\\sigma+\\pi$ Overlap',
    'High Dipolar Resonance Polarity ($>\\ce{C^{\\delta+}-O^{\\delta-}}$) vs Non-Polar Alkene $\\ce{C=C}$',
  ],
  overviewSummary:
    'Distinguishes aldehyde/ketone IUPAC rules (including -carbaldehyde and senior-priority oxo/formyl prefixes) and links planar sp² carbonyl polarity directly to nucleophilic attack.',
  modules: [
    {
      id: 'mod-17-1-1',
      code: '1.1',
      title: 'IUPAC & Common Naming of Aldehydes & Ketones (-al, -carbaldehyde, oxo-)',
      shortTitle: 'Carbonyl Nomenclature',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Aliphatic aldehydes replace `-e` with **`-al`** keeping the terminal $\\ce{-CHO}$ carbon fixed as **C-1** (note **dialdehydes keep `-e`**: `ethane-1,2-dial`). Whenever $\\ce{-CHO}$ bonds directly onto a ring, append **`-carbaldehyde`** (`cyclohexanecarbaldehyde`, `benzenecarbaldehyde` = benzaldehyde). Ketones replace `-e` with **`-one`**, numbering to give $\\ce{>C=O}$ lowest locant. Watch senior-group prefixes: inside carboxylic acids/esters, an internal ketone becomes **`oxo-`** while an aldehyde C becomes **`formyl-`** (`4-oxopentanoic acid`). Keep classic NCERT common names fresh: **Acrolein** ($\\ce{CH2=CHCHO}$), **Crotonaldehyde** ($\\ce{CH3CH=CHCHO}$), **Cinnamaldehyde** ($\\ce{PhCH=CHCHO}$), **Mesityl oxide** ($\\ce{(CH3)2C=CHCOCH3}$), **Acetophenone**, and **Benzophenone**!',
      tables: [
        {
          title: 'High-Yield NCERT Common vs IUPAC Carbonyl Dictionary',
          headers: ['Common Name', 'Formula / Key Fragment', 'IUPAC Name'],
          rows: [
            { cells: ['**Acrolein**', '$\\ce{CH2=CH-CHO}$', 'Prop-2-enal'] },
            { cells: ['**Crotonaldehyde**', '$\\ce{CH3-CH=CH-CHO}$', 'But-2-enal (Aldol dehydration product!)'] },
            { cells: ['**Cinnamaldehyde**', '$\\ce{C6H5-CH=CH-CHO}$', '3-Phenylprop-2-enal'] },
            { cells: ['**Mesityl oxide**', '$\\ce{(CH3)2C=CH-CO-CH3}$', '4-Methylpent-3-en-2-one (Acetone aldol product!)'] },
            { cells: ['**Glyoxal**', '$\\ce{OHC-CHO}$', 'Ethane-1,2-dial (retains `-e`!)'] },
          ],
        },
      ],
      rapidSummary: [
        'Ring-attached $\\ce{-CHO}$ always uses suffix **`-carbaldehyde`**; internal $\\ce{C=O}$ under $\\ce{-COOH}$ becomes **`oxo-`**!',
      ],
    },
    {
      id: 'mod-17-1-2',
      code: '1.2',
      title: 'Structure of the Carbonyl Group ($sp^2$ Planarity & $\\ce{>C+-O-}$ Polarity)',
      shortTitle: 'Carbonyl Planarity & Polarity',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Carbonyl carbon uses three **$sp^2$ orbitals** to form coplanar $\\sigma$ bonds separated closely by **$120^\\circ$**, while its remaining perpendicular $p$ orbital forms a $\\pi$ bond with oxygen. Oxygen carries two non-bonding lone pairs and pulls both $\\sigma$ and polarisable $\\pi$ electrons strongly, giving carbonyls a major **dipolar resonance contributor ($\\ce{>C^+-O-}$)** and large dipole moments (**$\\mu \\approx 2.3–2.8\\text{ D}$**, far larger than ethers $1.18\\text{ D}$)! Consequently carbonyl carbon behaves as a classic **Lewis acid (electrophile)** inviting nucleophilic addition—reversing alkene $\\ce{C=C}$ electrophilic reactivity completely!',
      diagrams: ['co-carbonyl-structure-dipole'],
      diagramCaptions: {
        'co-carbonyl-structure-dipole': 'Trigonal planar sp² C=O (~120°) orbital overlap, >C⁺–O⁻ polarity vs C=C, and molar-mass boiling point ladder.',
      },
      rapidSummary: [
        'Alkenes ($\\ce{C=C}$) undergo **electrophilic addition**; polar carbonyls ($\\ce{C^{\\delta+}=O^{\\delta-}}$) undergo **nucleophilic addition**!',
      ],
    },
  ],
  masterSummary: [
    'Use -carbaldehyde when –CHO binds directly to a ring and oxo-/formyl- when carboxylic acids outrank carbonyls.',
    'Planar sp² C=O (~120°) derives strong electrophilicity and 2.3–2.8 D polarity from >C⁺–O⁻ resonance.',
  ],
  revisionChecklist: [
    'Match Acrolein, Crotonaldehyde, Cinnamaldehyde, and Mesityl oxide to exact structures and IUPAC names.',
  ],
};
