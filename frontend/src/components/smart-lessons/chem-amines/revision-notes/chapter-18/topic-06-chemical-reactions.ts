import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_CHEMICAL_REACTIONS: ChemTopicData = {
  id: 'ch18-topic-06',
  number: 6,
  title: 'Chemical Reactions of Amines: Basicity, Carbylamine, Hinsberg & Aniline EAS Traps',
  shortTitle: 'Chemical Reactions (Amines)',
  priority: 'Very High',
  estimatedMinutes: 26,
  recommendedModulesLabel: '6 Modules (6.1–6.6)',
  syllabusCoverage: [
    'Amine Basicity I: Gas-Phase ($3^\\circ > 2^\\circ > 1^\\circ$) vs Aqueous Solvation Crossovers (**Methyl $2^\\circ > 1^\\circ > 3^\\circ$** vs **Ethyl $2^\\circ > 3^\\circ > 1^\\circ$**)',
    'Amine Basicity II: Arylamine Resonance ($\\ce{PhNH2}\\;\\text{p}K_b\\;9.38$), $+R$/$-R$ Substituents & Benzylamine vs Aniline',
    'Alkylation, Acylation (Pyridine + Acetyl Chloride/Anhydride Masking) & **Carbylamine ($\\ce{CHCl3 + KOH}$) Exclusively $1^\\circ$**',
    'Nitrous Acid (**$\\ce{HNO2}$**) Reaction Discrimination: $1^\\circ$ Alkyl ($\\ce{N2}$), $1^\\circ$ Aryl ($\\ce{ArN2+}$) & $2^\\circ$ Nitrosoamine',
    '**Hinsberg’s Test ($\\ce{C6H5SO2Cl}$)** Separating $1^\\circ$ (KOH-Soluble), $2^\\circ$ (KOH-Insoluble) & $3^\\circ$ Amines',
    'Aniline EAS Traps: Bromine Water White PPT, **$47\\%$ *meta*-Nitroaniline Anilinium Trap**, Acetanilide Protection, Sulfanilic **Zwitterion** & Friedel–Crafts Salt Fail',
  ],
  overviewSummary:
    'The core exam driver for Nitrogen Chemistry: aqueous amine basicity flips, Carbylamine & Hinsberg diagnostic separations, and aniline’s dramatic EAS anomalies (47% meta nitration, tribromo PPT, AlCl₃ poisoning, zwitterion).',
  modules: [
    {
      id: 'mod-18-6-1',
      code: '6.1',
      title: 'Amine Basicity I: Gas Phase vs Aqueous Methyl ($2^\\circ>1^\\circ>3^\\circ$) & Ethyl ($2^\\circ>3^\\circ>1^\\circ$)',
      shortTitle: 'Gas vs Aqueous Basicity',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Amine basicity ($\\ce{RNH2 + H2O <=> RNH3+ + OH-}$; lower **$\\text{p}K_b$** = stronger base!) depends cleanly on phase: **(1) Gas Phase**: pure $+I$ induction governs ammonium ion stability cleanly giving **$3^\\circ > 2^\\circ > 1^\\circ > \\ce{NH3}$**! **(2) Aqueous Solution**: TWO additional factors compete—steric hindrance crowding H⁺ hydration and number of $\\ce{N-H+}$ H-bonds formed with water ($1^\\circ\\;\\ce{RNH3+}$ has $3$, $2^\\circ\\;\\ce{R2NH2+}$ has $2$, $3^\\circ\\;\\ce{R3NH+}$ has only $1$!). Thus **methylamines** flip cleanly to **$2^\\circ > 1^\\circ > 3^\\circ > \\ce{NH3}$** ($3.27 < 3.38 < 4.22 < 4.75$), whereas bulkier electron-rich **ethylamines** balance $+I$ over hydration giving **$2^\\circ > 3^\\circ > 1^\\circ > \\ce{NH3}$** ($3.00 < 3.25 < 3.29 < 4.75$)!',
      formulas: [
        {
          id: 'fm-18-6-1',
          title: 'NCERT Exact Aqueous pKb Orders (Lower pKb = Stronger Base!)',
          latex: '\\text{Ethyl}:\\;\\ce{(C2H5)2NH}\\;(3.00) > \\ce{(C2H5)3N}\\;(3.25) > \\ce{C2H5NH2}\\;(3.29); \\qquad \\text{Methyl}:\\;\\ce{(CH3)2NH}\\;(3.27) > \\ce{CH3NH2}\\;(3.38) > \\ce{(CH3)3N}\\;(4.22)',
          symbols: 'Notice secondary ($2^\\circ$) amine ALWAYS tops BOTH methyl & ethyl series in water!',
        },
      ],
      rapidSummary: [
        '**$2^\\circ$ wins BOTH ethyl & methyl series in water**; **Methyl flips $3^\\circ$ below $1^\\circ$** ($2 > 1 > 3$), whereas **Ethyl keeps $2 > 3 > 1$**!',
      ],
    },
    {
      id: 'mod-18-6-2',
      code: '6.2',
      title: 'Basicity II: Arylamine Resonance ($\\text{p}K_b\\;9.38$), Substituent Effects & Benzylamine',
      shortTitle: 'Arylamine & Ring Basicity',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Aniline ($\\ce{C6H5NH2}$, $\\text{p}K_b = 9.38$)** is roughly **$10^5$ times WEAKER than ammonia ($4.75$)** and aliphatic amines ($3.0–4.2$)! Two clear causes operate: **(1) unprotonated aniline shares 5 $+R$ resonance contributors** pulling the lone pair onto *o/p* benzene carbons, whereas **(2) protonated anilinium ($\\ce{PhNH3+}$) loses ALL resonance dropping back to just 2 Kekulé benzene hybrids**! Adding electron-donating groups (*p*-$\\ce{OCH3}$ / *p*-$\\ce{CH3}$) increases basicity slightly; adding withdrawing $-\\ce{NO2}$ crushes basicity sharply (especially *ortho*-nitro!). Contrast **benzylamine ($\\ce{PhCH2NH2}$, $\\text{p}K_b\\;4.70$)** which blocks ring conjugation with $sp^3$ $\\ce{CH2}$ and stays strongly basic!',
      interactiveTool: 'amine-basicity-pkb-lab',
      rapidSummary: [
        'Basicity check: **$\\ce{C2H5NH2}$ ($3.29$) $>$ Benzylamine ($4.70$) $\\ge$ $\\ce{NH3}$ ($4.75$) $\\gg$ Aniline ($9.38$)**!',
      ],
    },
    {
      id: 'mod-18-6-3',
      code: '6.3',
      title: 'Acylation ($\\ce{Ac2O / Pyridine}$) & Carbylamine Test ($\\ce{CHCl3 + KOH}$) Exclusively $1^\\circ$',
      shortTitle: 'Acylation & Carbylamine',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Acylation**: $1^\\circ$ and $2^\\circ$ amines (carrying replaceable $\\ce{N-H}$) react nucleophilically with acid chlorides or anhydrides + **pyridine base** (removes generated $\\ce{HCl}$ driving equilibrium forward!) yielding **substituted amides** (vital for taming aniline into acetanilide; $3^\\circ$ amines FAIL acylation cleanly!). **Carbylamine (Isocyanide) Test**: heating ANY **$1^\\circ$ amine (BOTH aliphatic AND aromatic!)** with **chloroform ($\\ce{CHCl3}$) + alcoholic $\\ce{KOH}$** evolves violently foul-smelling **isocyanides (carbylamines, $\\ce{R-NC}$)** via dichlorocarbene! **$2^\\circ$ and $3^\\circ$ amines fail Carbylamine completely!**',
      chemicalEquations: [
        {
          id: 'eq-18-6-3',
          title: 'Carbylamine Test Diagnostic Exclusive to 1° Aliphatic & Aromatic Amines',
          ce: 'R-NH2 + CHCl3 + 3 KOH ->[\\Delta] R-NC + 3 KCl + 3 H2O',
        },
      ],
      rapidSummary: [
        'Carbylamine catches BOTH **$1^\\circ\\;\\ce{RNH2}$ AND $1^\\circ\\;\\ce{ArNH2}$** cleanly, leaving $2^\\circ$ and $3^\\circ$ completely negative!',
      ],
    },
    {
      id: 'mod-18-6-4',
      code: '6.4',
      title: 'Nitrous Acid ($\\ce{HNO2}$) Reactions Across $1^\\circ, 2^\\circ$, and $3^\\circ$ Amines',
      shortTitle: 'HNO2 Discrimination',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Generated freshly from $\\ce{NaNO2 + HCl}$ ($273–278\\text{ K}$): **(1) $1^\\circ$ Aliphatic amines** form unstable $\\ce{RN2+Cl-}$ that decomposes instantaneously releasing quantitative **$\\ce{N2(g) \\uparrow}$ bubbles + Alcohol** (note quantitative nitrogen evolution measures amino-group content in biochemistry!); **(2) $1^\\circ$ Aromatic amines** stay stable cold as **arenediazonium chlorides ($\\ce{ArN2+Cl-}$)**; **(3) $2^\\circ$ amines** yield water-insoluble **yellow oily $N$-nitrosoamines ($\\ce{R2N-N=O}$, Liebermann nitroso reaction)**; **(4) $3^\\circ$ amines** merely protonate to water-soluble salts!',
      chemicalEquations: [
        {
          id: 'eq-18-6-4',
          title: '1° Aliphatic N2 Evolution vs 2° Yellow Nitrosoamine Oil',
          ce: 'R-NH2 + HNO2 ->[\\text{HCl}] [R-N2+Cl-] ->[\\text{H2O}] R-OH + N2 ^ + HCl; \\qquad R2NH + HONO -> R2N-N=O + H2O',
        },
      ],
      rapidSummary: [
        '$1^\\circ$ alkyl $\\xrightarrow{\\text{HNO}_2}$ **$\\ce{N2}$ gas bubbles**; $1^\\circ$ aryl $\\to$ **stable $\\ce{ArN2+}$ ($273–278\\text{ K}$)**; $2^\\circ \\to$ **yellow oily layer**!',
      ],
    },
    {
      id: 'mod-18-6-5',
      code: '6.5',
      title: 'Hinsberg’s Reagent ($\\ce{C6H5SO2Cl}$): Separating $1^\\circ, 2^\\circ$, and $3^\\circ$ Amines',
      shortTitle: 'Hinsberg Test',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Benzenesulfonyl chloride ($\\ce{C6H5SO2Cl}$, Hinsberg’s reagent)** cleanly distinguishes AND separates mixtures of all three amine classes: **(1) $1^\\circ$ amine** yields **$N$-alkylbenzenesulfonamide ($\\ce{R-NH-SO2Ph}$)**—because strongly withdrawing $-\\ce{SO2}-$ makes the remaining **$\\ce{N-H}$ proton acidic**, it **dissolves cleanly in aqueous $\\ce{KOH}$** (and reprecipitates on acidifying!); **(2) $2^\\circ$ amine** forms **$N,N$-dialkylbenzenesulfonamide ($\\ce{R2N-SO2Ph}$)** having **NO remaining $\\ce{N-H}$ hydrogen**, so it stays **INSOLUBLE in aq. $\\ce{KOH}$**!; **(3) $3^\\circ$ amine** has zero $\\ce{N-H}$ bonds and shows **NO reaction** with Hinsberg’s reagent (modern replacement uses less toxic *p*-toluenesulfonyl chloride, TsCl).',
      diagrams: ['amn-carbylamine-hinsberg-hno2'],
      diagramCaptions: {
        'amn-carbylamine-hinsberg-hno2': 'Distinguishing 1°, 2°, and 3° amines simultaneously via Carbylamine, cold HNO2, and Hinsberg (PhSO2Cl) KOH solubility.',
      },
      interactiveTool: 'amine-hinsberg-diagnostic-lab',
      rapidSummary: [
        'Hinsberg KOH verdict: **$1^\\circ$ Dissolves (has $\\ce{N-H}$)** vs **$2^\\circ$ Precipitates insoluble (no $\\ce{N-H}$)** vs **$3^\\circ$ Unreacted**!',
      ],
    },
    {
      id: 'mod-18-6-6',
      code: '6.6',
      title: 'Aniline EAS Traps: Tribromination, **$47\\%$ Meta Nitration**, Acetanilide & Zwitterion',
      shortTitle: 'Aniline EAS Anomalies',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'The lone pair makes $-\\ce{NH2}$ furiously ring-activating causing FOUR iconic IAT anomalies: **(1) Direct Bromination**: $\\ce{PhNH2 + Br2/H2O}$ drops straight to white precipitate **2,4,6-tribromoaniline** without catalyst! **(2) Direct Nitration Trap**: conc. $\\ce{HNO3/H2SO4}$ ($288\\text{ K}$) protonates aniline heavily to **anilinium ion ($-\\ce{NH3+}$)** yielding **$51\\%$ *para*, a shockingly huge $47\\%$ *META*-nitroaniline**, and only $2\\%$ *ortho*! **(3) Protection Fix**: acetylating first ($\\ce{Ac2O/Pyridine}$) converts aniline into **acetanilide ($\\ce{PhNHCOCH3}$)** splitting N’s lone pair onto $\\ce{C=O}$, unlocking selective ***para*-bromoaniline & *p*-nitroaniline** after hydrolysis! **(4) Sulfonation & Friedel–Crafts**: conc. $\\ce{H2SO4}$ ($453\\text{ K}$) builds **sulfanilic acid** existing as dipolar **zwitterion ($\\ce{^+H3N-C6H4-SO3-}$)**, while **Friedel–Crafts FAILS completely** because $\\ce{PhNH2}$ reacts with Lewis acid $\\ce{AlCl3}$ forming $\\ce{PhNH2+AlCl3-}$ salt!',
      diagrams: ['amn-aniline-eas-traps'],
      diagramCaptions: {
        'amn-aniline-eas-traps': '2,4,6-Tribromoaniline precipitation, 47% meta-nitroaniline anilinium trap vs acetanilide protection, zwitterionic sulfanilic acid, and AlCl3 salt failure.',
      },
      interactiveTool: 'aniline-eas-controller-lab',
      rapidSummary: [
        'Direct nitration gives **47% meta-nitroaniline**! Always acetylate $\\ce{Ac2O/Py} \\to$ acetanilide $\\to$ EAS $\\to$ hydrolyse for pure ***para*** derivatives!',
      ],
    },
  ],
  masterSummary: [
    'In water: Et2NH > Et3N > EtNH2 (2° > 3° > 1°) vs Me2NH > MeNH2 > Me3N (2° > 1° > 3°); gas phase is 3° > 2° > 1°; aniline pKb 9.38 drops sharply below NH3.',
    'Carbylamine targets ONLY 1° amines; Hinsberg separates 1° (KOH soluble sulfonamide), 2° (KOH insoluble), and 3° (no reaction); aniline must be acetylated before EAS to prevent tribromo or 47% meta-nitroaniline traps.',
  ],
  revisionChecklist: [
    'Explain why (CH3)3N (pKb 4.22) loses out to CH3NH2 (3.38) in aqueous solution despite beating it in the gas phase.',
    'Write the multi-step acetylation-protection synthesis of 4-nitroaniline and 4-bromoaniline from aniline.',
  ],
};
