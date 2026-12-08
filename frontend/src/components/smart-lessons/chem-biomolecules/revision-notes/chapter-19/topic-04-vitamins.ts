import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_VITAMINS: ChemTopicData = {
  id: 'ch19-topic-04',
  number: 4,
  title: 'Vitamins: Solubility Classification, Liver Storage Exception & Deficiency Diseases',
  shortTitle: 'Vitamins',
  priority: 'Very High',
  estimatedMinutes: 8,
  recommendedModulesLabel: '2 Modules (4.1 – 4.2)',
  syllabusCoverage: [
    'Essential Organic Micronutrients vs Synthetic Capacity (A, D, E, K vs B-Complex & C)',
    'Fat-Soluble Liver/Adipose Retention vs Urine Excretion & Cobalt-Rich Vitamin B12 Storage Exception',
    'Complete NCERT Chemical Names, Biological Sources & Deficiency Disease Matrix',
  ],
  overviewSummary:
    'Provides complete IISER IAT mastery of vitamin solubility divisions, the famous water-soluble Vitamin B12 liver-storage exception (containing cobalt), and exact chemical-name to deficiency-disease pairings.',
  modules: [
    {
      id: 'mod-19-4-1',
      code: '4.1',
      title: 'Fat-Soluble (`A, D, E, K`) vs Water-Soluble (`B, C`) & the $\\text{B}_{12}$ Exception',
      shortTitle: 'Solubility & B₁₂ Exception',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Vitamins** are organic micronutrients required in trace dietary amounts for specific biological enzyme/metabolic functions whose deficiency causes characteristic diseases. NCERT splits vitamins strictly into two solubility classes: **(1) Fat-Soluble Vitamins (`A, D, E, K`)**, soluble in fats/oils and insoluble in water, which are **stored in liver and adipose (fat-storing) tissues** (hence hypervitaminosis toxicity can occur on megadoses); and **(2) Water-Soluble Vitamins (`B`-complex and `C`)**, which MUST be supplied **regularly in diet because they are readily excreted in urine and CANNOT be stored** in our body — **WITH ONE HIGH-YIELD EXCEPTION: Vitamin $\\text{B}_{12}$ (Cyanocobalamin)**! Even though $\\text{B}_{12}$ is water-soluble, it contains central **Cobalt ($\\ce{Co}$)** coordination and **IS stored in the liver!**',
      diagrams: ['bio-vitamins-solubility-diseases'],
      diagramCaptions: {
        'bio-vitamins-solubility-diseases': 'Contrast of liver-stored fat-soluble ADEK against urine-excreted B/C — highlighting the Cobalt-bearing B12 exception.',
      },
      interactiveTool: 'vitamin-deficiency-matrix-lab',
      traps: [
        {
          id: 'trap-19-4-1',
          trap: 'Stating “NO water-soluble vitamin can ever be stored in the human body” OR calling Vitamin C stored in the liver.',
          correction: '**Vitamin C (ascorbic acid) and most B vitamins** dissolve in water and excrete daily in urine, **EXCEPT Vitamin $\\text{B}_{12}$** — NCERT explicitly highlights **$\\text{B}_{12}$** as the ONLY water-soluble vitamin **stored in our body (liver)**!',
        },
      ],
      rapidSummary: [
        '**Fat-Soluble (`A, D, E, K`)**: stored in liver & adipose tissue.',
        '**Water-Soluble (`B`-group & `C`)**: urine-excreted daily — **EXCEPT $\\text{B}_{12}$ (Cobalt, liver-stored)**!',
        'NCERT terminology note: **Co** is the essential metal ion inside Vitamin $\\text{B}_{12}$ (*cyanocobalamin*).',
      ],
    },
    {
      id: 'mod-19-4-2',
      code: '4.2',
      title: 'Chemical Names & NCERT Deficiency Disease Matrix (A through K)',
      shortTitle: 'Names & Deficiency Matrix',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Exam questions frequently test exact pairings between **chemical names** (*Retinol, Thiamine, Riboflavin, Pyridoxine, Cyanocobalamin, Ascorbic acid, Calciferol, Tocopherol, Phylloquinone*), **water/fat solubility**, and **classic NCERT deficiency pathologies** (*Xerophthalmia, Beri-beri, Cheilosis, Convulsions, Pernicious anaemia, Scurvy, Rickets/Osteomalacia, RBC fragility, Slow clotting time*). Note also that **Vitamin C (L-ascorbic acid)** is an enediol lactone destroyed rapidly by **prolonged cooking in open vessels and exposure to atmospheric $\\ce{O2}$**, whereas **Vitamin D (calciferol)** can be synthesised endogenously in skin upon UV sunlight irradiation of ergosterol/7-dehydrocholesterol precursors.',
      tables: [
        {
          title: 'Complete NCERT Vitamin Chemical Name, Solubility & Deficiency Table',
          headers: ['Vitamin', 'Chemical Name', 'Solubility / Storage', 'NCERT Deficiency Disease'],
          rows: [
            { cells: ['Vitamin **A**', 'Retinol', 'Fat-soluble (Liver)', '**Xerophthalmia** (hardening of cornea) & **Night blindness**'] },
            { cells: ['Vitamin **$\\text{B}_1$**', 'Thiamine', 'Water-soluble (Excreted)', '**Beri-beri** (loss of appetite, retarded growth)'] },
            { cells: ['Vitamin **$\\text{B}_2$**', 'Riboflavin', 'Water-soluble (Excreted)', '**Cheilosis** (fissuring at corners of mouth/lips), burning eyes'] },
            { cells: ['Vitamin **$\\text{B}_6$**', 'Pyridoxine', 'Water-soluble (Excreted)', '**Convulsions**'] },
            { cells: ['Vitamin **$\\text{B}_{12}$**', 'Cyanocobalamin (**Co**)', 'Water-soluble (**STORED!**)', '**Pernicious anaemia** (RBC deficiency in haemoglobin)'] },
            { cells: ['Vitamin **C**', 'Ascorbic acid', 'Water-soluble (Heat-labile)', '**Scurvy** (bleeding gums)'] },
            { cells: ['Vitamin **D**', 'Calciferol', 'Fat-soluble (Liver/UV skin)', '**Rickets** (children bone deformities) & **Osteomalacia** (adult soft bones)'] },
            { cells: ['Vitamin **E**', 'Tocopherol', 'Fat-soluble (Adipose)', '**Increased fragility of RBCs** & muscular weakness'] },
            { cells: ['Vitamin **K**', 'Phylloquinone', 'Fat-soluble (Liver)', '**Increased blood clotting time**'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-19-4-2',
          trap: 'Swapping Vitamin $\\text{B}_{12}$ (Pernicious anaemia) with Iron-deficiency anaemia, OR swapping Cheilosis ($\\text{B}_2$) with Beri-beri ($\\text{B}_1$).',
          correction: 'Memorise NCERT exact matches cleanly: **$B_1 \\to$ Beri-beri**; **$B_2 \\to$ Cheilosis**; **$B_6 \\to$ Convulsions**; **$B_{12}$ (Co) $\\to$ Pernicious anaemia**; **$C \\to$ Scurvy**; **$D \\to$ Rickets/Osteomalacia**; **$E \\to$ RBC fragility**; **$K \\to$ Clotting delay**.',
        },
      ],
      rapidSummary: [
        'Cooking oxidises/destroys **Vitamin C** (water-soluble, bleeding gums/Scurvy).',
        '**$B_2$ = Cheilosis** (lip corners); **$B_6$ = Convulsions**; **$B_{12}$ (Cobalt) = Pernicious anaemia**.',
        '**D = Rickets/Osteomalacia**; **E = RBC fragility**; **K = Increased clotting time**.',
      ],
    },
  ],
  masterSummary: [
    'Fat-soluble vitamins (A, D, E, K) are stored in liver and adipose tissue; water-soluble vitamins (B-complex, C) excrete in urine except liver-stored B12 (Cobalt).',
    'Match exact NCERT diseases: A Xerophthalmia, B1 Beri-beri, B2 Cheilosis, B6 Convulsions, B12 Pernicious anaemia, C Scurvy, D Rickets/Osteomalacia, E RBC fragility, K clotting delay.',
  ],
  revisionChecklist: [
    'Explain why Vitamin B12 breaks the “water-soluble vitamins are never stored” rule and identify its transition metal (Co).',
    'Recall all 9 NCERT vitamin chemical names and deficiency conditions without mixing B1, B2, B6, and B12.',
  ],
};
