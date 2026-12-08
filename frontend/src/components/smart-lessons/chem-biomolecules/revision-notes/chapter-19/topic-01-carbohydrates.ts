import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_CARBOHYDRATES: ChemTopicData = {
  id: 'ch19-topic-01',
  number: 1,
  title: 'Carbohydrates: Glucose Proofs, Anomers, Fructose, Disaccharides & Polysaccharides',
  shortTitle: 'Carbohydrates',
  priority: 'Very High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '6 Modules (1.1 – 1.6)',
  syllabusCoverage: [
    'Classification by Hydrolysis Behaviour & Reducing vs Non-Reducing Sugar Diagnostics',
    'Open-Chain Chemical Proofs of D-(+)-Glucose vs Cyclic Hemiacetal Failures (Schiff, NaHSO3, Pentaacetate)',
    'α/β-D-Glucopyranose Anomers & Specific Rotation Mutarotation (+112° / +19° → +52.5°)',
    'D-(−)-Fructose Furanose Ring & Alkaline Enediol Reducing Mechanism (Lobry de Bruyn–van Ekenstein)',
    'Disaccharides: Sucrose (Non-Reducing Invert Sugar), Maltose & Lactose Glycosidic Linkages',
    'Polysaccharides: Starch (Amylose α-1,4 + I2 Blue vs Amylopectin), Glycogen & Cellulose (β-1,4)',
  ],
  overviewSummary:
    'Covers complete NCERT & IISER IAT carbohydrate chemistry: reducing-sugar criteria, classic glucose functional-group proofs versus cyclic hemiacetal anomalies, mutarotation equilibrium, invert sugar optical-sign reversal, and α vs β polysaccharide architectures.',
  modules: [
    {
      id: 'mod-19-1-1',
      code: '1.1',
      title: 'Classification of Carbohydrates & Reducing vs Non-Reducing Rule',
      shortTitle: 'Classification & Reducing Rule',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Carbohydrates are **optically active polyhydroxy aldehydes or ketones**, or compounds that yield such units on hydrolysis. Note carefully that the old formula $\\ce{C_x(H2O)_y}$ FAILS on key compounds: **rhamnose ($\\ce{C6H12O5}$)** IS a carbohydrate, whereas **acetic acid ($\\ce{CH3COOH}$, $\\ce{C2(H2O)2}$) and formaldehyde ($\\ce{HCHO}$)** are NOT carbohydrates! Structurally, **monosaccharides** ($\\sim 20$ in nature) cannot hydrolyse further, **oligosaccharides** yield $2–10$ monosaccharide units (disaccharides being central), and **polysaccharides** yield hundreds/thousands of monosaccharide residues (and are non-sugars, tasteless). Any carbohydrate carrying a **free aldehydic or ketonic hemiacetal/hemiketal group** reduces Fehling’s solution and Tollens’ reagent and is called a **reducing sugar**.',
      tables: [
        {
          title: 'NCERT Carbohydrate Classification & Reducing Sugar Audit',
          headers: ['Class', 'Hydrolysis Yield', 'Examples', 'Reducing Behaviour'],
          rows: [
            { cells: ['Monosaccharides (Aldoses / Ketoses)', 'Cannot hydrolyse further', 'Glucose, Fructose, Galactose, Ribose', 'ALL monosaccharides are REDUCING'] },
            { cells: ['Disaccharides (Oligosaccharides)', '2 monosaccharide units', 'Sucrose, Maltose, Lactose', 'Maltose & Lactose REDUCING; **Sucrose NON-REDUCING**'] },
            { cells: ['Polysaccharides (Non-sugars)', '>10 (100s–1000s) units', 'Starch, Cellulose, Glycogen', 'Practically NON-REDUCING (no taste)'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-19-1-1',
          trap: 'Assuming every molecule fitting $\\ce{C_x(H2O)_y}$ is a carbohydrate, OR thinking all disaccharides reduce Fehling’s solution.',
          correction: 'Acetic acid ($\\ce{C2H4O2}$) fits $\\ce{C_x(H2O)_y}$ yet is NOT a sugar, while deoxyribose ($\\ce{C5H10O4}$) IS a sugar lacking $\\ce{C_x(H2O)_y}$ ratio! Among common disaccharides, **sucrose is NON-REDUCING** because both anomeric carbons lock in the glycosidic bridge.',
        },
      ],
      rapidSummary: [
        'Definition: **Optically active polyhydroxy aldehydes or ketones** (or substances yielding them on hydrolysis).',
        'Rhamnose ($\\ce{C6H12O5}$) & 2-deoxyribose ($\\ce{C5H10O4}$) prove $\\ce{C_x(H2O)_y}$ is NOT universal!',
        'All common monosaccharides + maltose + lactose are **reducing**; **sucrose & polysaccharides are non-reducing**.',
      ],
    },
    {
      id: 'mod-19-1-2',
      code: '1.2',
      title: 'D-(+)-Glucose: Open-Chain Chemical Proofs vs Cyclic Ring Failures',
      shortTitle: 'Glucose Open-Chain vs Cyclic',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Prolonged heating of glucose ($\\ce{C6H12O6}$) with **$\\ce{HI}$ / red $\\ce{P}$ yields *n*-hexane**, proving all $6$ carbons link in a **straight unbranched chain**. Glucose forms an **oxime with $\\ce{NH2OH}$** and **cyanohydrin with $\\ce{HCN}$**, confirming one carbonyl group. Mild oxidation with **$\\ce{Br2}$ water forms gluconic acid** ($6\\text{ C}$ monocarboxylic), locating the carbonyl specifically as a terminal **aldehydic ($\\ce{-CHO}$) group** at C-1. Strong oxidation of either glucose or gluconic acid with **conc. $\\ce{HNO3}$ yields dicarboxylic saccharic acid**, proving a **$1^\\circ$ alcoholic ($\\ce{-CH2OH}$) group** at C-6! Acetylation with **$\\ce{Ac2O}$ forms glucose pentaacetate**, confirming **5 distinct $\\ce{-OH}$ groups** on different carbons. YET glucose **FAILS Schiff’s test**, refuses to form a crystalline **$\\ce{NaHSO3}$ hydrogen sulphite adduct**, and **glucose pentaacetate DOES NOT react with $\\ce{NH2OH}$** — proving the $\\ce{-CHO}$ is normally locked inside a $6$-membered **cyclic hemiacetal (pyranose)** ring via C-5 $\\ce{-OH}$!',
      diagrams: ['bio-glucose-proofs-mutarotation'],
      diagramCaptions: {
        'bio-glucose-proofs-mutarotation': 'All 5 classical open-chain reagents vs the 3 diagnostic failures proving glucose forms a cyclic hemiacetal.',
      },
      chemicalEquations: [
        {
          id: 'eq-19-1-2a',
          title: 'Open-Chain Proof: Prolonged HI Reduction & Mild Bromine-Water Oxidation',
          ce: 'OHC-(CHOH)4-CH2OH ->[\\text{HI, } \\Delta] CH3-(CH2)4-CH3',
        },
        {
          id: 'eq-19-1-2b',
          title: 'Mild Br2 Water (Gluconic) vs Strong HNO3 (Saccharic) Discrimination',
          ce: 'HOOC-(CHOH)4-CH2OH <-[\\text{Br2 / H2O}] \\text{D-Glucose} ->[\\text{conc. HNO3}] HOOC-(CHOH)4-COOH',
        },
      ],
      traps: [
        {
          id: 'trap-19-1-2',
          trap: 'Saying $\\ce{Br2}$ water converts glucose into saccharic acid OR thinking pentaacetate reduces Tollens’ / reacts with $\\ce{NH2OH}$.',
          correction: '**Mild $\\ce{Br2/H2O}$** selectively oxidises ONLY $\\ce{-CHO} \\to \\ce{-COOH}$ giving **gluconic acid**; **strong $\\ce{HNO3}$** also oxidises primary C-6 $\\ce{-CH2OH} \\to \\ce{-COOH}$ yielding **saccharic acid**. Glucose pentaacetate locks the cyclic acetal oxygen, leaving **zero free hemiacetal/aldehyde** for $\\ce{NH2OH}$!',
        },
      ],
      rapidSummary: [
        '**HI/$\\Delta \\to$ *n*-hexane** (6 linear C); **$\\ce{Ac2O} \\to$ pentaacetate** (5 OH groups).',
        '**$\\ce{Br2/H2O} \\to$ gluconic acid** (1 aldehyde); **$\\ce{HNO3} \\to$ saccharic acid** (also C-6 $1^\\circ$ OH).',
        '**Failures**: Schiff test negative, no $\\ce{NaHSO3}$ adduct, pentaacetate fails $\\ce{NH2OH}$ $\\implies$ **cyclic hemiacetal**!',
      ],
    },
    {
      id: 'mod-19-1-3',
      code: '1.3',
      title: 'D/L Stereochemistry, $\\alpha/\\beta$-Glucopyranose Anomers & Mutarotation',
      shortTitle: 'Anomers & Mutarotation',
      priority: 'Very High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Notice that **$D/L$** denotes configuration relative to **$D-(+)$-glyceraldehyde** at the **lowest chiral carbon (C-5 in hexoses)** — C-5 $\\ce{-OH}$ on the RIGHT in Fischer projection — whereas **$(+)/(-)$** records measured optical rotation! In aqueous solution, ring closure places the newly chiral **C-1 anomeric $\\ce{-OH}$** either on the right/down (**$\\alpha$-D-(+)-glucopyranose**, mp $419\\text{ K}$, $[\\alpha]_D = +112^\\circ$) or on the left/up (**$\\beta$-D-(+)-glucopyranose**, mp $423\\text{ K}$, $[\\alpha]_D = +19^\\circ$). Notice $\\alpha$ and $\\beta$ forms are **anomers** (diastereomers differing strictly at the glycosidic/hemiacetal carbon C-1), NOT enantiomers! When either crystalline anomer dissolves in water, slow ring-opening re-closure causes **mutarotation** until the specific rotation settles at **$+52.5^\\circ$** ($\\sim 36\\%\\;\\alpha : 64\\%\\;\\beta$, where $\\beta$ predominates because all ring substituents occupy equatorial chair positions!). Open-chain D-glucose accounts for $<0.02\\%$.',
      interactiveTool: 'sugar-reducing-mutarotation-lab',
      formulas: [
        {
          id: 'fm-19-1-3',
          title: 'Glucose Equilibrium Specific Rotation',
          latex: '[\\alpha]_D^{\\text{eq}} = 0.36(+112^\\circ) + 0.64(+19^\\circ) \\approx +52.5^\\circ',
          symbols: 'Non-reducing methyl glucosides ($\\alpha/\\beta$-methyl glucoside) lock the acetal C-1 and DO NOT mutarotate!',
        },
      ],
      traps: [
        {
          id: 'trap-19-1-3',
          trap: 'Confusing **anomers** ($\\alpha/\\beta$ differ at C-1 hemiacetal) with **enantiomers** ($D/L$ mirror images) or saying “D means dextrorotatory”.',
          correction: 'D-($-$)-fructose proves **D does NOT mean dextrorotatory**! $\\alpha$- and $\\beta$-D-glucose are **C-1 diastereomeric anomers**; D-glucose & D-mannose are **C-2 epimers**; D-glucose & D-galactose are **C-4 epimers**.',
        },
      ],
      rapidSummary: [
        'D/L tracks **C-5 lowest chiral carbon** (rel. to D-glyceraldehyde), totally independent of $(+)/(-)$ rotation.',
        '**Anomers**: $\\alpha$-D-Glc ($+112^\\circ$) & $\\beta$-D-Glc ($+19^\\circ$) equilibrate in water (**mutarotation**) to **$+52.5^\\circ$ ($64\\%\\;\\beta$)**!',
        'C-2 epimer of glucose = **Mannose**; C-4 epimer = **Galactose**.',
      ],
    },
    {
      id: 'mod-19-1-4',
      code: '1.4',
      title: 'D-$(-)$-Fructose: Furanose Structure & Why Ketoses Reduce Tollens’ Reagent',
      shortTitle: 'Fructose & Enediol Trap',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'D-$(-)$-Fructose ($\\ce{C6H12O6}$) is a natural **ketohexose** carrying the ketone group at **C-2**, strongly **laevorotatory ($[\\alpha]_D = -92.4^\\circ$)** while still belonging to the **D-series** (identical C-3, C-4, C-5 configurations as D-glucose!). Cyclisation of C-5 $\\ce{-OH}$ onto C-2 $\\ce{C=O}$ forms a **5-membered furanose ring** (**$\\alpha$- and $\\beta$-D-$(-)$-fructofuranose**), named by analogy to furan. Although ketones normally fail mild Tollens’ and Fehling’s oxidants, **fructose IS a strong reducing sugar** because basic reagent medium triggers **Lobry de Bruyn–van Ekenstein tautomerism**: via a common $1,2$-**enediol** intermediate, fructose equilibrates cleanly with D-glucose and D-mannose (which are aldoses!).',
      chemicalEquations: [
        {
          id: 'eq-19-1-4',
          title: 'Alkaline Enediol Isomerisation Explaining Fructose Reducing Action',
          ce: '\\text{D-(−)-Fructose (Ketose)} <=>[\\text{OH-}] \\text{1,2-Enediol} <=>[\\text{OH-}] \\text{D-(+)-Glucose + D-Mannose (Aldoses)}',
        },
      ],
      traps: [
        {
          id: 'trap-19-1-4',
          trap: 'Claiming fructose is a non-reducing sugar because its open chain has a ketone instead of an aldehyde.',
          correction: '$\\alpha$-Hydroxy ketones like fructose tautomerise in alkaline Tollens’/Fehling’s reagent via **1,2-enediol** to aldehyde sugars $\\implies$ **Fructose reduces BOTH Tollens’ and Fehling’s**! (Same glucose & fructose yield identical osazones with $\\text{PhNHNH}_2$!).',
        },
      ],
      rapidSummary: [
        'Fructose = **D-$(-)$-ketohexose ($-92.4^\\circ$)** adopting a **5-membered furanose** ring (C-2 + C-5 OH).',
        'C-3, C-4, C-5 stereochemistry is identical in D-glucose, D-mannose, and D-fructose (identical osazone!).',
        'Reduces Tollens’/Fehling’s via alkaline **1,2-enediol tautomerism**.',
      ],
    },
    {
      id: 'mod-19-1-5',
      code: '1.5',
      title: 'Disaccharides: Sucrose (Invert Sugar), Maltose & Lactose',
      shortTitle: 'Disaccharides & Invert Sugar',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Two monosaccharides condense with loss of $\\ce{H2O}$ across an oxide **glycosidic linkage**. **Sucrose** ($\\ce{C12H22O11}$, $+66.5^\\circ$) connects **C-1 of $\\alpha$-D-glucose** directly to **C-2 of $\\beta$-D-fructose**: because **BOTH potential carbonyl carbons (anomeric C-1 and C-2) are tied up**, sucrose has **zero free hemiacetal/hemiketal**, making it **NON-REDUCING** (no osazone, no mutarotation, negative Tollens’!). Upon acid or **invertase** hydrolysis, dextrorotatory sucrose ($+66.5^\\circ$) yields equimolar D-(+)-glucose ($+52.5^\\circ$) and D-(−)-fructose ($-92.4^\\circ$); because fructose’s laevo rotation outweighs glucose, net rotation inverts to **$−20^\\circ$** — hence **invert sugar**! By contrast, **Maltose** ($\\alpha$-D-Glc **C-1** $\\to$ $\\alpha$-D-Glc **C-4**) and **Lactose** ($\\beta$-D-Gal **C-1** $\\to$ $\\beta$-D-Glc **C-4**) leave the second glucose C-1 **free**, making both **reducing** and mutarotating!',
      diagrams: ['bio-disaccharides-polysaccharides'],
      diagramCaptions: {
        'bio-disaccharides-polysaccharides': 'Why Sucrose (C1–C2) is non-reducing & flips optical sign, while Maltose & Lactose preserve a free C-1 hemiacetal.',
      },
      tables: [
        {
          title: 'High-Yield Disaccharide Structural Matrix (NCERT)',
          headers: ['Disaccharide', 'Monomers', 'Glycosidic Bond', 'Reducing?', 'Key Exam Behaviour'],
          rows: [
            { cells: ['Sucrose (Cane Sugar)', '$\\alpha$-D-Glucose + $\\beta$-D-Fructose', '$\\alpha$-C1 (Glc) — O — $\\beta$-C2 (Fru)', '**NO (Non-reducing)**', 'Hydrolysis flips $+66.5^\\circ \\to -20^\\circ$ (**Invert Sugar**); zero mutarotation'] },
            { cells: ['Maltose (Malt Sugar)', '$\\alpha$-D-Glucose + $\\alpha$-D-Glucose', '$\\alpha$-1,4 glycosidic', '**YES (Reducing)**', 'Free C-1 on second glucose; hydrolysed by **maltase**'] },
            { cells: ['Lactose (Milk Sugar)', '$\\beta$-D-Galactose + $\\beta$-D-Glucose', '$\\beta$-1,4 glycosidic', '**YES (Reducing)**', 'Free C-1 on glucose unit; hydrolysed by **lactase**'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-19-1-5',
          trap: 'Mixing up whether galactose or glucose carries the free hemiacetal in lactose, OR misquoting the invert-sugar sign flip.',
          correction: 'In **lactose ($\\beta$-1,4)**, C-1 of **Galactose** links to C-4 of **Glucose**, so the **Glucose ring** stays free/reducing! Sucrose starts at **$+66.5^\\circ$** and flips to **$(\\frac{+52.5 - 92.4}{2}) \\approx -20^\\circ$** net per monosaccharide mole average.',
        },
      ],
      rapidSummary: [
        '**Sucrose** = $\\alpha$-D-Glc (C1) — $\\beta$-D-Fru (C2) $\\implies$ **NON-REDUCING** + **Invert Sugar** ($+66.5^\\circ \\to -20^\\circ$).',
        '**Maltose** ($\\alpha$-1,4 Glc–Glc) & **Lactose** ($\\beta$-1,4 Gal–Glc) both preserve a **free C-1 hemiacetal $\\implies$ REDUCING**!',
      ],
    },
    {
      id: 'mod-19-1-6',
      code: '1.6',
      title: 'Polysaccharides: Starch (Amylose vs Amylopectin), Glycogen & Cellulose',
      shortTitle: 'Starch, Glycogen & Cellulose',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Starch** (plant storage carbohydrate) mixes two polymers of **$\\alpha$-D-(+)-glucose**: (1) **Amylose ($15–20\\%$)** is **water-soluble**, consisting of unbranched linear **$\\alpha$-1,4** chains coiled into helices that trap $\\ce{I2}$ producing a **deep blue colour**; (2) **Amylopectin ($80–85\\%$)** is **water-insoluble**, branched with **$\\alpha$-1,4** main chains and **$\\alpha$-1,6** branch junctions every $25–30$ residues. **Glycogen** (*animal starch*, stored in liver, muscles, and brain) resembles amylopectin in **$\\alpha$-1,4 + $\\alpha$-1,6** connectivity yet is **even more highly branched**, enabling rapid glucose release. By contrast, **Cellulose** (plant cell wall structural backbone — most abundant organic biomolecule!) links **$\\beta$-D-(+)-glucose** via **$\\beta$-1,4 glycosidic bonds** into rigid straight chains packed through strong intermolecular H-bonds; human digestive **$\\alpha$-amylases cannot cleave $\\beta$-1,4 linkages**!',
      tables: [
        {
          title: 'Polysaccharide Connectivity, Solubility & Biological Role',
          headers: ['Polymer', 'Monomer Unit', 'Linkages', 'Water Solubility & I2 Test', 'Biological Source'],
          rows: [
            { cells: ['Amylose (15–20% Starch)', '$\\alpha$-D-Glucose', 'Linear $\\alpha$-1,4', 'Soluble; **Deep Blue with $I_2$**', 'Plant food reserve'] },
            { cells: ['Amylopectin (80–85% Starch)', '$\\alpha$-D-Glucose', '$\\alpha$-1,4 + $\\alpha$-1,6 branched', 'Insoluble; Red-violet with $I_2$', 'Plant food reserve'] },
            { cells: ['Glycogen (Animal Starch)', '$\\alpha$-D-Glucose', '$\\alpha$-1,4 + dense $\\alpha$-1,6', 'Colloidal; Red-brown with $I_2$', 'Animal liver & muscle'] },
            { cells: ['Cellulose', '**$\\beta$-D-Glucose**', 'Linear **$\\beta$-1,4**', 'Insoluble rigid H-bonded fibres', 'Plant cell walls'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-19-1-6',
          trap: 'Remembering Amylopectin as water-soluble and Amylose as insoluble, or claiming starch contains $\\beta$-D-glucose.',
          correction: '**Amylose ($15–20\\%$)** is the **water-SOLUBLE** linear $\\alpha$-1,4 helix responsible for the **iodine deep blue** test; **Amylopectin ($80–85\\%$)** is **water-insoluble**! ONLY **cellulose** builds on **$\\beta$-D-glucose ($\\beta$-1,4)**.',
        },
      ],
      rapidSummary: [
        '**Starch** = $15–20\\%$ **Amylose** (soluble linear $\\alpha$-1,4, $I_2$ blue) + $80–85\\%$ **Amylopectin** (insoluble $\\alpha$-1,4 & $\\alpha$-1,6).',
        '**Glycogen** = highly branched **$\\alpha$-1,6** animal reserve.',
        '**Cellulose** = **$\\beta$-D-glucose ($\\beta$-1,4)** straight structural fibres (indigestible in humans).',
      ],
    },
  ],
  masterSummary: [
    'Glucose proofs: HI -> n-hexane (6 linear C), NH2OH/HCN (C=O), Br2/H2O -> gluconic (CHO), HNO3 -> saccharic (C6 1° OH), Ac2O -> pentaacetate (5 OH).',
    'Failures of Schiff, NaHSO3, and pentaacetate + NH2OH prove cyclic C1-C5 pyranose hemiacetal (+112° alpha / +19° beta mutarotating to +52.5°).',
    'Fructose (ketohexose furanose, -92.4°) STILL reduces Tollens’/Fehling’s via alkaline 1,2-enediol tautomerism.',
    'Sucrose (alpha-Glc C1 to beta-Fru C2) is NON-REDUCING and hydrolyses to invert sugar (+66.5° -> -20°); Maltose and Lactose remain reducing.',
    'Amylose (soluble alpha-1,4) traps I2 blue; Amylopectin & Glycogen carry alpha-1,6 branches; Cellulose uses rigid beta-1,4 chains.',
  ],
  revisionChecklist: [
    'Name all 5 reagents proving glucose open-chain groups and all 3 tests that fail due to hemiacetal cyclisation.',
    'Compute invert sugar optical shift (+66.5° -> -20°) and justify why sucrose lacks mutarotation.',
    'Compare monomer anomer, linkage, branching, water solubility, and I2 behaviour across amylose, amylopectin, glycogen, and cellulose.',
  ],
};
