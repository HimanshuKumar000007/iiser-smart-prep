import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_PREPARATIONS: ChemTopicData = {
  id: 'ch18-topic-04',
  number: 4,
  title: 'Methods of Preparation of Amines: Gabriel, Hoffmann Bromamide, Nitro & Nitriles',
  shortTitle: 'Prep of Amines',
  priority: 'Very High',
  estimatedMinutes: 16,
  recommendedModulesLabel: '4 Modules (4.1–4.4)',
  syllabusCoverage: [
    'Reduction of Nitro Compounds ($\\ce{H2/Pd}$, $\\ce{Sn/HCl}$ & **Scrap $\\ce{Fe/HCl}$ Industrial Preference**)',
    'Ammonolysis of Alkyl Halides (Exhaustive Polyalkylation Pitfall) & Nitrile/Amide $\\ce{LiAlH4}$ Reduction',
    '**Gabriel Phthalimide Synthesis**: Pure $1^\\circ$ Aliphatic Amines ONLY (Fails Aniline & $3^\\circ$ RX!)',
    '**Hoffmann Bromamide Degradation**: Amide + $\\ce{Br2 + 4 NaOH}$ ($-1\\text{ C}$ Step-Down & Configuration Retention)',
  ],
  overviewSummary:
    'Compares industrial Fe/HCl nitro reduction, exhaustive ammonolysis, pure 1° aliphatic Gabriel synthesis, and stereoretentive −1 C Hoffmann bromamide degradation.',
  modules: [
    {
      id: 'mod-18-4-1',
      code: '4.1',
      title: 'Reduction of Nitro Compounds: Why **$\\ce{Fe}$ + $\\ce{HCl}$** Wins Industrially',
      shortTitle: 'Nitro Reduction (Fe/HCl)',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Nitroalkanes and nitroarenes reduce smoothly to $1^\\circ$ amines using **$\\ce{H2 / Pd}$ (ethanol)** or active metals **$\\ce{Sn + HCl}$** or **$\\ce{Fe}$ scrap + HCl**. Industrially, **Reduction with Iron scrap and hydrochloric acid is strongly preferred** because generated **$\\ce{FeCl2}$ hydrolyses cleanly during reaction liberating fresh $\\ce{HCl}$ back**, meaning only a **very small initial amount of hydrochloric acid** is needed to start!',
      chemicalEquations: [
        {
          id: 'eq-18-4-1',
          title: 'Catalytic & Scrap-Iron Reduction of Nitrobenzene to Aniline',
          ce: 'C6H5NO2 ->[\\text{Fe / HCl or Sn / HCl}] C6H5NH2 + 2H2O',
        },
      ],
      rapidSummary: [
        'NCERT exam favorite: **$\\ce{Fe / HCl}$** beats $\\ce{Sn / HCl}$ economically because **$\\ce{FeCl2}$ hydrolysis regenerates HCl**!',
      ],
    },
    {
      id: 'mod-18-4-2',
      code: '4.2',
      title: 'Ammonolysis of $\\ce{R-X}$ ($\\ce{C-X}$ Cleavage) vs Nitrile / Amide $\\ce{LiAlH4}$ Reduction',
      shortTitle: 'Ammonolysis & Nitriles',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Heating alkyl/benzyl halides with **ethanolic ammonia at $373\\text{ K}$** (sealed tube) cleaves $\\ce{C-X}$ via nucleophilic substitution yielding $1^\\circ$ ammonium halide—which regenerates free $1^\\circ$ amine reacting further to **$2^\\circ$, $3^\\circ$, and quaternary ammonium salts ($\\ce{R4N+X-}$)** (disadvantageous mixture unless huge **excess $\\ce{NH3}$** pushes toward $1^\\circ$ amine, leaving halide reactivity $\\ce{R-I > R-Br > R-Cl}$!). Conversely, **$\\ce{LiAlH4}$** or $\\ce{H2/Ni}$ cleanly converts **nitriles ($\\ce{R-CN}$)** into $1^\\circ$ **$\\ce{R-CH2-NH2}$ (+1 C ascent from R–X via KCN!)** and **amides ($\\ce{RCONH2}$)** into same-C **$1^\\circ$ amines**.',
      rapidSummary: [
        'Combine Finkelstein/KCN + $\\ce{LiAlH4}$ ($\\ce{RX -> RCN -> RCH2NH2}$) for **clean $+1\\text{ C}$ chain ascent**!',
      ],
    },
    {
      id: 'mod-18-4-3',
      code: '4.3',
      title: 'Gabriel Phthalimide Synthesis: Strictly Pure $1^\\circ$ Aliphatic Amines',
      shortTitle: 'Gabriel Phthalimide',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'To isolate pure **$1^\\circ$ aliphatic amines FREE of $2^\\circ/3^\\circ$ contamination**, **Gabriel synthesis** treats **phthalimide** with ethanolic $\\ce{KOH}$ creating nucleophilic **potassium phthalimide**, alkylates cleanly via **$S_N2$** with a **$1^\\circ$ alkyl halide** ($\\ce{R-X}$), and hydrolyses with **aqueous $\\ce{NaOH}$** liberating pure **$1^\\circ$ $\\ce{R-NH2}$** + sodium phthalate! Crucially, **aromatic amines like ANILINE CANNOT be prepared by Gabriel synthesis** because aryl halides ($sp^2$ C–X) **fail nucleophilic $S_N2$ displacement** on potassium phthalimide (and $3^\\circ$-RX eliminates to alkenes!).',
      diagrams: ['amn-gabriel-vs-hoffmann-preps'],
      diagramCaptions: {
        'amn-gabriel-vs-hoffmann-preps': 'Scrap Fe/HCl reduction, ammonolysis polyalkylation, Gabriel pure 1° aliphatic scope vs aniline failure, and Hoffmann −1 C step-down.',
      },
      chemicalEquations: [
        {
          id: 'eq-18-4-3',
          title: 'Gabriel Phthalimide Three-Step Pure 1° Aliphatic Amine Route',
          ce: '\\text{Phthalimide} + KOH -> \\text{K-Phthalimide} ->[\\text{R-X (1°)}] N\\text{-Alkylphthalimide} ->[\\text{aq. NaOH}] R-NH2 + \\text{Na-Phthalate}',
        },
      ],
      traps: [
        {
          id: 'trap-18-4-3',
          trap: 'Attempting Gabriel phthalimide synthesis of **aniline ($\\ce{C6H5NH2}$)** OR ***tert*-butylamine**.',
          correction: 'Gabriel requires clean **$S_N2$ displacement** onto $\\ce{R-X}$, so **$sp^2$ aryl halides fail completely** and $3^\\circ$ halides undergo $E2$ alkene elimination!',
        },
      ],
      rapidSummary: [
        'Gabriel makes ONLY **$1^\\circ$ aliphatic / benzylic amines** ($\\ce{RCH2NH2}$); **Aniline ($\\ce{PhNH2}$)** is strictly IMPOSSIBLE via Gabriel!',
      ],
    },
    {
      id: 'mod-18-4-4',
      code: '4.4',
      title: 'Hoffmann Bromamide Degradation: $-1\\text{ C}$ Chain Descent & Stereoretention',
      shortTitle: 'Hoffmann Bromamide',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Treating a primary amide (**$\\ce{R-CONH2}$ or $\\ce{Ar-CONH2}$**) with **bromine ($\\ce{Br2}$) and excess aqueous/ethanolic $\\ce{NaOH}$ ($1:4$ $\\ce{Br2 : NaOH}$!)** eliminates the carbonyl carbon as carbonate generating a **$1^\\circ$ amine containing ONE FEWER carbon atom** (**chain step-down**)! Proceeding through an intramolecular rearrangement of nitrene/acyl-bromamide into an **isocyanate ($\\ce{R-N=C=O}$)** intermediate, migration occurs strictly with **$100\\%$ retention of configuration** on chiral R—and works smoothly for BOTH **propanamine ($\\leftarrow$ butanamide)** AND **aniline ($\\leftarrow$ benzamide)**!',
      interactiveTool: 'amine-prep-strategy-lab',
      chemicalEquations: [
        {
          id: 'eq-18-4-4',
          title: 'Exact Stoichiometry of Hoffmann Bromamide Degradation (−1 Carbon)',
          ce: 'R-CONH2 + Br2 + 4 NaOH -> R-NH2 + Na2CO3 + 2 NaBr + 2 H2O',
        },
      ],
      rapidSummary: [
        'Remember exact mole ratio: **$1\\text{ Amide} : 1\\;\\ce{Br2} : 4\\;\\ce{NaOH}$**; step-down cuts $-1\\text{ C}$ with **config retention**!',
      ],
    },
  ],
  masterSummary: [
    'Fe/HCl reduces nitroarenes cheaply via FeCl2 hydrolysis; RX + KCN → LiAlH4 extends carbon chain by +1.',
    'Gabriel exclusively builds pure 1° aliphatic amines (never aniline); Hoffmann bromamide steps down −1 C from amides (works for BOTH alkyl and aryl!).',
  ],
  revisionChecklist: [
    'Compare product carbon chains: Propanamide + LiAlH4 (3 C propylamine) vs + Br2/4NaOH (2 C ethylamine).',
  ],
};
