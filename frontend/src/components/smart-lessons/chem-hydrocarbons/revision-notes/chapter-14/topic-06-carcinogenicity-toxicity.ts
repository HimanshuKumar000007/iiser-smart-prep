import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_CARCINOGENICITY_TOXICITY: ChemTopicData = {
  id: 'ch14-topic-06',
  number: 6,
  title: 'Carcinogenicity & Toxicity of Hydrocarbons (Benzene & PAHs)',
  shortTitle: 'Carcinogenicity & PAHs',
  priority: 'Medium',
  estimatedMinutes: 12,
  recommendedModulesLabel: '3 Modules (6.1–6.3)',
  syllabusCoverage: [
    'Benzene Hematotoxicity & Lab Substitution by Toluene',
    'Polynuclear Aromatic Hydrocarbons (PAHs): Sources & Bioactivation Epoxidation Mechanism',
    'Diagnostic NCERT/IAT Carcinogenic vs Non-Carcinogenic PAH Benchmarks',
  ],
  overviewSummary:
    'Covers the toxicity of benzene, combustion sources of fused polynuclear hydrocarbons (PAHs), hepatic CYP450 bay-region epoxidation forming covalent DNA adducts, and named carcinogenic structures.',
  modules: [
    {
      id: 'mod-14-6-1',
      code: '6.1',
      title: 'Benzene Toxicity, Solvents Safety & PAH Combustion Sources',
      shortTitle: 'Sources & Hazards',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Benzene ($\\ce{C6H6}$)** and **polynuclear hydrocarbons (PAHs)** containing two or more fused benzene rings are chemically toxic and **carcinogenic** (cancer-inducing). In everyday life, carcinogenic PAHs generate continuously from **incomplete combustion** of organic materials — **tobacco smoke, coal, petroleum diesel soot, and charred wood/meat**!',
      diagrams: ['hc-pah-carcinogenicity-bioactivation'],
      diagramCaptions: {
        'hc-pah-carcinogenicity-bioactivation': 'Named carcinogenic PAHs, benzene bone-marrow hematotoxicity vs toluene replacement, and CYP450 diol-epoxide DNA binding.',
      },
      keyPoints: [
        {
          id: 'kp-14-6-1a',
          text: '**Benzene vs Toluene:** Chronic benzene vapour inhalation triggers bone marrow damage (**aplastic anaemia & leukaemia**); consequently, modern laboratories replace benzene with **toluene**, which safely oxidises in the liver via methyl side-chain to **benzoic acid / hippuric acid** instead of epoxidising the ring!',
        },
      ],
      rapidSummary: [
        'Primary human PAH exposure routes: cigarette tobacco smoke, coal tar pitch, automotive soot, and scorched organic food.',
      ],
    },
    {
      id: 'mod-14-6-2',
      code: '6.2',
      title: 'Metabolic Bioactivation: CYP450 Diol-Epoxides & DNA Adducts',
      shortTitle: 'Bioactivation Mechanism',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Intact PAHs themselves are hydrophobic and chemically unreactive toward DNA! Inside human liver cells, **Cytochrome P450 (CYP450) monooxygenase** attempts to water-solubilise lipophilic PAHs by epoxidising ring double bonds — inadvertently generating potent electrophilic **bay-region diol-epoxides** that react irreversibly with **nucleophilic guanine amino ($\\ce{-NH2}$) bases in DNA**, causing replication errors & cancer!',
      interactiveTool: 'pah-bioactivation-toxicity-lab',
      keyPoints: [
        {
          id: 'kp-14-6-2a',
          text: '**Why Procarcinogens Turn Lethal:** Planar fused PAH frameworks intercalate loosely between DNA base pairs FIRST, placing the reactive epoxide electrophile directly alongside nucleophilic guanine nitrogen ($N^2$ / $N^7$)!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'NCERT sequence: PAH enters human body $\\to$ enzymatic biochemical conversion (epoxides) $\\to$ **damages DNA** $\\to$ malignancy.',
      ],
    },
    {
      id: 'mod-14-6-3',
      code: '6.3',
      title: 'NCERT/IAT Carcinogenic vs Benign Hydrocarbon Classifications',
      shortTitle: 'Carcinogenic PAHs',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Recognise the exact NCERT polynuclear structures cited as strong carcinogens vs low-risk references. Four fused-ring & alkylated polycyclic derivatives dominate exam MCQs: **1,2-benzanthracene**, **3-methylcholanthrene**, **1,2,5,6-dibenzanthracene**, **9,10-dimethyl-1,2-benzanthracene**, and **benzo[a]pyrene (1,2-benzpyrene)**.',
      tables: [
        {
          title: 'NCERT Polyanuclear Hydrocarbon Carcinogenicity Quick List',
          headers: ['Compound', 'Ring Architecture', 'Status'],
          rows: [
            { cells: ['**1,2-Benzanthracene**', '4 angular fused benzene rings', 'Carcinogenic (weak/moderate)'] },
            { cells: ['**9,10-Dimethyl-1,2-benzanthracene (DMBA)**', 'Methylated 4-ring PAH', 'Extremely potent carcinogen!'] },
            { cells: ['**1,2,5,6-Dibenzanthracene**', '5-ring symmetrical PAH', 'Carcinogenic (NCERT standard)'] },
            { cells: ['**Benzo[a]pyrene (1,2-Benzpyrene)**', '5-ring combustion PAH (tobacco)', 'High-potency human carcinogen!'] },
            { cells: ['Naphthalene (2 rings) / Anthracene (linear 3 rings)', 'Simple linear acenes', 'Toxic/irritant, generally **non-carcinogenic** vs bay PAHs'] },
          ],
        },
      ],
      rapidSummary: [
        'Angular "bay-region" topology ($\\ge 4$ fused rings like benzo[a]pyrene or DMBA) dramatically boosts epoxide-DNA mutagenicity!',
      ],
    },
  ],
  masterSummary: [
    'Incomplete combustion of tobacco, coal, and petroleum generates fused carcinogenic PAHs.',
    'PAHs act as procarcinogens: hepatic oxidation yields reactive epoxides that covalently damage DNA.',
    'Always recognise NCERT’s 4/5-ring named carcinogens: 1,2-benzanthracene, 1,2,5,6-dibenzanthracene, 9,10-dimethyl-1,2-benzanthracene, and benzo[a]pyrene.',
  ],
  revisionChecklist: [
    'Contrast safer toluene metabolism (methyl $\\to$ benzoic acid) with hematotoxic benzene metabolism.',
    'Explain why PAHs require biochemical conversion in the body before damaging DNA.',
  ],
};
