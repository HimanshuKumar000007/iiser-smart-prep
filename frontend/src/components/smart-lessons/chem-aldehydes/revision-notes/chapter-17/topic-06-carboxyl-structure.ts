import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_CARBOXYL_STRUCTURE: ChemTopicData = {
  id: 'ch17-topic-06',
  number: 6,
  title: 'Nomenclature & Structure of the Carboxyl Group',
  shortTitle: 'Carboxyl Structure & Naming',
  priority: 'Medium',
  estimatedMinutes: 8,
  recommendedModulesLabel: '2 Modules (6.1–6.2)',
  syllabusCoverage: [
    'Carboxylic IUPAC (`-oic acid`, `-carboxylic acid`, Retained `-e` in `-dioic acid`)',
    'Essential Dicarboxylic Series **O-M-S-G-A** (Oxalic, Malonic, Succinic, Glutaric, Adipic)',
    'Planar $sp^2$ Carboxyl ($120^\\circ$) & Why $+R$ Lone-Pair Delocalisation Makes $-\\ce{COOH}$ Non-Ketonic',
  ],
  overviewSummary:
    'Covers carboxylic nomenclature (including the classic O-M-S-G-A dicarboxylic acids) and explains why resonance reduces carbonyl electrophilicity inside –COOH.',
  modules: [
    {
      id: 'mod-17-6-1',
      code: '6.1',
      title: 'Carboxylic Acid Nomenclature & the O-M-S-G-A Dicarboxylic Ladder',
      shortTitle: 'Carboxylic IUPAC & O-M-S-G-A',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Aliphatic monocarboxylic acids drop `-e` and add **`-oic acid`**, keeping the carboxyl carbon fixed at C-1. Rings bearing $\\ce{-COOH}$ use **`-carboxylic acid`** (`cyclohexanecarboxylic acid`, `benzenecarboxylic acid`). Dicarboxylic acids retain `-e` (`ethanedioic acid`), following NCERT’s must-know common mnemonic **O-M-S-G-A** (**O**xalic $2\\text{ C}$, **M**alonic $3\\text{ C}$, **S**uccinic $4\\text{ C}$, **G**lutaric $5\\text{ C}$, **A**dipic $6\\text{ C}$—plus benzene-1,2-dicarboxylic **Phthalic acid**!).',
      tables: [
        {
          title: 'NCERT Dicarboxylic & Common Acid Benchmarks (O-M-S-G-A)',
          headers: ['Formula', 'Common Name', 'IUPAC Name'],
          rows: [
            { cells: ['$\\ce{HOOC-COOH}$', '**Oxalic acid** ($\\text{C}_2$)', 'Ethanedioic acid'] },
            { cells: ['$\\ce{HOOC-CH2-COOH}$', '**Malonic acid** ($\\text{C}_3$)', 'Propanedioic acid'] },
            { cells: ['$\\ce{HOOC-(CH2)2-COOH}$', '**Succinic acid** ($\\text{C}_4$)', 'Butanedioic acid'] },
            { cells: ['$\\ce{HOOC-(CH2)3-COOH}$', '**Glutaric acid** ($\\text{C}_5$)', 'Pentanedioic acid'] },
            { cells: ['$\\ce{HOOC-(CH2)4-COOH}$', '**Adipic acid** ($\\text{C}_6$, Nylon-6,6!)', 'Hexanedioic acid'] },
          ],
        },
      ],
      rapidSummary: [
        '**O-M-S-G-A** (`C2 -> C6` dicarboxylic acids): **O**xalic, **M**alonic, **S**uccinic, **G**lutaric, **A**dipic (**Oh My Such Good Apples!**)',
      ],
    },
    {
      id: 'mod-17-6-2',
      code: '6.2',
      title: 'Structure of Carboxyl Group: Why $\\ce{-COOH}$ Resists Aldehyde/Ketone Tests',
      shortTitle: 'Carboxyl Resonance Structure',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Carboxyl carbon is **$sp^2$ trigonal planar** with bond angles separated closely by **$120^\\circ$**. Unlike simple aldehydes and ketones, the adjacent hydroxyl oxygen feeds its lone pair cleanly into the $\\ce{C=O}$ $\\pi$-system via **$+R$ resonance ($\\ce{R-C(=O)-OH <-> R-C(O-)=OH+}$)**! This internal charge smoothing neutralises carbon’s partial positive charge—explaining cleanly why carboxylic acids **FAIL standard nucleophilic additions** such as HCN cyanohydrins, $\\ce{NaHSO3}$, and **2,4-DNP hydrazone tests**!',
      rapidSummary: [
        'Carboxyl carbon is far **less electrophilic** than ketone/aldehyde $\\ce{>C=O}$ due to direct $+R$ donation from $-\\ce{OH}$!',
      ],
    },
  ],
  masterSummary: [
    'Master O-M-S-G-A dicarboxylic trivial names (C2–C6), -oic acid, and ring -carboxylic acid suffixes.',
    '+R donation from –OH onto planar sp² C=O drops electrophilicity enough that –COOH fails mild HCN & 2,4-DNP additions.',
  ],
  revisionChecklist: [
    'Write structure and IUPAC name for Glutaric, Adipic, Phthalic, and Isobutyric acids.',
  ],
};
