import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_NOMENCLATURE: ChemTopicData = {
  id: 'ch6-topic-03',
  number: 3,
  title: 'Nomenclature of Coordination Compounds',
  shortTitle: 'IUPAC Nomenclature',
  priority: 'Very High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '4 Modules (3.1–3.4)',
  syllabusCoverage: [
    'IUPAC cation-before-anion rule without multiplicative prefixes on simple counter-ions',
    'Ligand alphabetical ordering (ignoring di/tri/bis/tris prefixes) & updated 2005 -ido/-ato anionic stems',
    'Bis/tris/tetrakis + parenthesis rule vs di/tri/tetra + Latin "-ate" endings for anionic complexes',
    'Bridging μ- prefixes, κ-ambidentate locators & bi-directional formula ⇌ IUPAC translation',
  ],
  overviewSummary:
    'Drills every IUPAC coordination naming rule (NCERT 2005 updates included)—eliminating common slip-ups on alphabetical sorting, ammine spelling, bis/tris selection, anionic -ate stems, and Roman numerals.',
  modules: [
    {
      id: 'mod-6-3-1',
      code: '3.1',
      title: 'Cation-First Ordering & Neutral/Cationic vs Anionic `-ate` Metal Stems',
      shortTitle: 'Ordering & -ate Rule',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Just like ordinary ionic salts, the **cation ALWAYS precedes the anion** with one space; inside the coordination sphere, the complex ion is written as **ONE single unspaced word**, adding **`-ate`** to the metal name **if and ONLY if the $[\\dots]$ sphere carries a net NEGATIVE charge**.',
      diagrams: ['iupac-naming-blueprint'],
      tables: [
        {
          title: 'Mandatory Latin Metal "-ate" Stems Used Inside Anionic Complex Ions',
          headers: ['Metal Symbol', 'Cationic / Neutral Name', 'Anionic Sphere Name (`-ate`)', 'Benchmark Anionic Example'],
          rows: [
            { cells: ['$\\text{Fe}$', 'iron', '**ferrate**', '$\\ce{K4[Fe(CN)6]}$: Potassium hexacyanido**ferrate**(II)'] },
            { cells: ['$\\text{Cu}$', 'copper', '**cuprate**', '$\\ce{K2[CuCl4]}$: Potassium tetrachlorido**cuprate**(II)'] },
            { cells: ['$\\text{Ag}$', 'silver', '**argentate**', '$\\ce{Na[Ag(CN)2]}$: Sodium dicyanido**argentate**(I)'] },
            { cells: ['$\\text{Au}$', 'gold', '**aurate**', '$\\ce{K[Au(CN)2]}$: Potassium dicyanido**aurate**(I)'] },
            { cells: ['$\\text{Pb},\\;\\text{Sn}$', 'lead, tin', '**plumbate**, **stannate**', '$[\\ce{Pb(OH)4}]^{2-}$: tetrahydroxido**plumbate**(II) ion'] },
            { cells: ['$\\text{Hg}$', 'mercury', '**mercurate**', '$\\ce{K2[HgI4]}$: Potassium tetraiodido**mercurate**(II)'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-6-3-1',
          trap: 'Writing "Tetrapotassium hexacyanidoferrate(II)" or "Hexaamminecobalt(III) trichloride".',
          correction: '**NEVER** attach `di/tri/tetra` multiplicative prefixes to simple counter-ions outside `[ ... ]`! Write strictly **Potassium** hexacyanidoferrate(II) and Hexaamminecobalt(III) **chloride**!',
        },
      ],
      rapidSummary: [
        'Cation always precedes anion with one space; inside the bracket EVERYTHING forms a single continuous word.',
        'Metal name stays unchanged for cationic/neutral spheres (Cobalt, Platinum), taking -ate ONLY for anionic spheres (ferrate, argentate, aurate, cuprate).',
      ],
    },
    {
      id: 'mod-6-3-2',
      code: '3.2',
      title: 'Alphabetical Ligand Order & Modern Anionic `-ido` vs Neutral Ligand Names',
      shortTitle: 'Ligand Stems & Order',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Ligands inside $[\\dots]$ are listed **strictly alphabetically by ligand root name** (ignoring numeric prefixes `di/tri/tetra/bis/tris`!), using **`-ido`** endings for negative ligands (NCERT 2005 convention) and verbatim stems for neutral molecules except four iconic special names.',
      tables: [
        {
          title: 'IUPAC Ligand Stem Checklist (Alphabetical Audit)',
          headers: ['Formula', 'Updated NCERT Name (`-ido`)', 'Alphabetical Letter', 'Watch-Out Note'],
          rows: [
            { cells: ['$\\ce{NH3}$', '**ammine** (double `m`!)', '**a** (after aqua? no: `amm` < `aqu`!)', 'Double `m`: organic $-\\text{NH}_2$ is `amine`, coordinated $\\ce{NH3}$ is **`ammine`**!'] },
            { cells: ['$\\ce{H2O}$ / $\\ce{CO}$ / $\\ce{NO}$', '**aqua** / **carbonyl** / **nitrosyl**', '**a** / **c** / **n**', 'Four named neutral exceptions (`ammine, aqua, carbonyl, nitrosyl`)'] },
            { cells: ['$\\ce{Cl-},\\;\\ce{Br-},\\;\\ce{CN-}$', '**chlorido**, **bromido**, **cyanido**', '**c**, **b**, **c**', 'Updated `-o` (chloro/cyano) $\\to$ **`-ido`** in NCERT; `hydrido`, `hydroxido`, `oxido`'] },
            { cells: ['$\\ce{C2O4^2-},\\;\\ce{SO4^2-}$', '**oxalato**, **sulfato**', '**o**, **s**', 'Oxyanions keeping `-ate` become **`-ato`**; $\\text{NH}_2^-$ = `amido`'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-6-3-2',
          trap: 'Sorting *diammine* under `d` after *chlorido*, OR putting *aqua* (`aq`) before *ammine* (`am`).',
          correction: '1) Ignore `di/tri/bis` completely: **diammine** sorts by **`ammine` (`a`) BEFORE `chlorido` (`c`)**! 2) Check second/third letters cleanly: **`amm`**ine beats **`aqu`**a (`[Co(NH₃)₅(H₂O)]Cl₃` $\\implies$ *Pentaammineaquacobalt(III) chloride*)!',
        },
      ],
      rapidSummary: [
        'Alphabetical sort ignores prefixes (di, tri, tetra, bis, tris) — sort solely by base ligand stem: ammine < aqua < bromido < carbonyl < chlorido < cyanido!',
        'Watch the `ammine` vs `aqua` tie-breaker: a-m beats a-q!',
      ],
    },
    {
      id: 'mod-6-3-3',
      code: '3.3',
      title: '`bis/tris/tetrakis` Parenthesis Rule, Bridging $\\mu$-, and $\\kappa$- Ambidentates',
      shortTitle: 'Bis/Tris, μ & κ Rules',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Whenever a ligand’s own IUPAC name already contains a numerical prefix (e.g., `ethane-1,2-diamine`, `triphenylphosphine`, `diethylenetriamine`) OR traditionally causes ambiguity (`oxalato`), use **`bis()`, `tris()`, `tetrakis()`** enclosing the ligand name in parentheses.',
      interactiveTool: 'iupac-formula-namer-lab',
      keyPoints: [
        {
          id: 'kp-6-3-3a',
          text: '**When Parentheses & `bis/tris` Trigger:** $[\\ce{Co(en)3}]\\ce{Cl3} \\to$ **Tris(ethane-1,2-diamine)cobalt(III) chloride**; $\\ce{K3[Fe(C2O4)3]} \\to$ **Potassium tris(oxalato)ferrate(III)**; $[\\ce{RhCl(PPh3)3}] \\to$ **Chloridotris(triphenylphosphine)rhodium(I)**.',
        },
        {
          id: 'kp-6-3-3b',
          text: '**Ambidentate $\\kappa$ vs Bridging $\\mu$:** Linkage isomers distinguish **nitrito-$\\kappa N$** ($-\\text{NO}_2$) vs **nitrito-$\\kappa O$** ($-\\text{ONO}$), and **thiocyanato-$\\kappa S$** ($-\\text{SCN}$) vs **thiocyanato-$\\kappa N$** ($-\\text{NCS}$). Bridging ligands prefix $\\mu$- (e.g., $\\mu$-amido-$\\mu$-hydroxido in binuclear dimers).',
        },
      ],
      rapidSummary: [
        'Use bis(…), tris(…), tetrakis(…) when the ligand name contains di/tri (e.g. ethane-1,2-diamine, triphenylphosphine) or oxalato.',
        'Ambidentates mark active donor atom via κN / κO / κS; binuclear bridges mark shared donors with μ-.',
      ],
    },
    {
      id: 'mod-6-3-4',
      code: '3.4',
      title: 'Bi-Directional Formula $\\rightleftharpoons$ IUPAC Translation Drills',
      shortTitle: 'Formula ⇌ Name Drills',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Going from IUPAC name back to chemical formula requires calculating metal oxidation minus total ligand charges to pick the exact counter-ion stoichiometry (neutralizing net crystal charge to zero).',
      workedExamples: [
        {
          id: 'ex-6-3-4',
          title: 'Four Signature NCERT Formula $\\rightleftharpoons$ Name Conversions',
          prompt:
            'Write IUPAC names for $[\\ce{Pt(NH3)2Cl(NH2CH3)}]\\ce{Cl}$ and $[\\ce{Co(NH3)4(H2O)Cl}]\\ce{Cl2}$, and formulas for **Potassium trioxalatoaluminate(III)** & **Dichloridobis(ethane-1,2-diamine)cobalt(III) chloride**.',
          steps: [
            '$[\\ce{Pt(NH3)2Cl(NH2CH3)}]\\ce{Cl}$: ligands are `ammine` ($a$), `chlorido` ($c$), `methanamine` ($m$); $\\text{Pt}(+2) \\implies$ **Diamminechlorido(methanamine)platinum(II) chloride**.',
            '$[\\ce{Co(NH3)4(H2O)Cl}]\\ce{Cl2}$: `ammine` $<$ `aqua` $<$ `chlorido`; $\\text{Co}(+3) \\implies$ **Tetraammineaquachloridocobalt(III) chloride**.',
            'Potassium trioxalatoaluminate(III): Al($+3$) + 3 $\\ce{C2O4^2-}$ ($-6$) $= -3$ sphere $\\implies$ needs 3 $\\text{K}^+ \\implies$ **$\\ce{K3[Al(C2O4)3]}$**.',
            'Dichloridobis(ethane-1,2-diamine)cobalt(III) chloride: Co($+3$) + 2 $\\ce{Cl-}$ ($-2$) + 2 $\\text{en}$ ($0$) $= +1$ sphere $\\implies 1\\;\\ce{Cl-}$ outer $\\implies$ **$[\\ce{CoCl2(en)2}]\\ce{Cl}$**.',
          ],
          finalAnswerLatex: '[\\ce{Pt(NH3)2Cl(CH3NH2)}]\\ce{Cl}, \\qquad \\ce{K3[Al(C2O4)3]}, \\qquad [\\ce{CoCl2(en)2}]\\ce{Cl}',
          takeaway: 'Notice how inside formula brackets $[\\dots]$ NCERT prints neutral/metal/anionic in symbol alphabet order (or central metal followed alphabetically by ligand formulas regardless of charge).',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Formula → Name: cation first, alphabetical ligands, plain/ate metal(Roman Ox), counter-anion.',
        'Name → Formula: sum central oxidation state + ligand charges inside [ ... ], then balance with counter-ions to zero.',
      ],
    },
  ],
  masterSummary: [
    'Cation always precedes anion; counter-ion count is NEVER stated with di/tri/tetra.',
    'Sort ligands alphabetically ignoring numeric prefixes (ammine < aqua < chlorido < cyanido < oxalato).',
    'Negatively charged [ ... ] spheres take Latin "-ate" metal endings (ferrate, cuprate, argentate, aurate, mercurate).',
  ],
  revisionChecklist: [
    'Spot spelling traps cleanly: ammine (two m’s) vs methanamine; chlorido/cyanido vs oxalato/sulfato.',
    'Translate K₃[Fe(C₂O₄)₃], [Pt(NH₃)₂Cl(NH₂CH₃)]Cl, [Ni(CO)₄], and Na₂[Fe(CN)₅NO] reliably.',
    'Construct exact formulas from complex IUPAC names matching total charge zero.',
  ],
};
