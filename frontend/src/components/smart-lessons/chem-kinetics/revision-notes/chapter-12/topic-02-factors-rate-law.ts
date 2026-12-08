import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_FACTORS_RATE_LAW: ChemTopicData = {
  id: 'ch12-topic-02',
  number: 2,
  title: 'Factors Influencing Rate of a Reaction',
  shortTitle: 'Factors & Rate Law',
  priority: 'Very High',
  estimatedMinutes: 22,
  recommendedModulesLabel: '5 Modules (2.1–2.5)',
  syllabusCoverage: [
    'Concentration, Reactant Nature, Surface Area, Temperature, Light & Catalyst Drivers',
    'Differential Rate Law Expression (Rate = k[A]^x[B]^y), Specific Rate Constant k & Universal Units',
    'Order vs Molecularity Distinction & Why Molecularity ∈ {1, 2, 3}',
    'Complex Mechanisms: Rate-Determining Step (RDS) & Pre-Equilibrium Elimination',
    'Initial-Rates Experimental Solver & Negative / Fractional Orders',
  ],
  overviewSummary:
    'Maps physical/chemical rate drivers to the empirical differential rate law, teaches fast deduction of $k$ units for any order $n$, separates Order from Molecularity, and solves Initial-Rates and RDS mechanisms.',
  modules: [
    {
      id: 'mod-12-2-1',
      code: '2.1',
      title: 'Five Macroscopic Factors Controlling Reaction Speed',
      shortTitle: 'Rate Factors',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Reaction rates respond directly to: **(1) Nature & State of Reactants** (ionic precipitation is instantaneous, covalent bond rearrangement is slow), **(2) Concentration / Gas Pressure** (more collisions per second), **(3) Surface Area** (powdered coal burns explosively vs lump coal), **(4) Temperature**, **(5) Catalyst** (alternate low-$E_a$ route) and **Radiation** (photochemical $\\ce{H2 + Cl2}$).',
      rapidSummary: [
        'Greater surface division (powders/colloids) boosts heterogeneous rates sharply by exposing surface active sites.',
      ],
    },
    {
      id: 'mod-12-2-2',
      code: '2.2',
      title: 'Rate Law ($r = k[A]^x[B]^y$), Specific Rate $k$ & Universal Unit Formula',
      shortTitle: 'Rate Law & k Units',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For $aA + bB \\to \\text{Products}$, exponents $x$ and $y$ inside the **rate law ($r = k[A]^x[B]^y$)** are **experimental parameters** that MAY OR MAY NOT equal stoichiometric $a, b$! When $[A] = [B] = 1\\text{ M}$, $r = k$ (**specific reaction rate**), whose units immediately expose total order $n = x + y$!',
      formulas: [
        {
          id: 'f-12-2-2',
          title: 'Universal Units of Rate Constant $k$ for Any Overall Order $n$',
          latex: '\\text{Units}(k) = \\left(\\text{mol L}^{-1}\\right)^{1-n} \\text{s}^{-1} = \\text{L}^{n-1}\\,\\text{mol}^{1-n}\\,\\text{s}^{-1}, \\qquad n=0:\\;\\text{M s}^{-1};\\quad n=1:\\;\\text{s}^{-1};\\quad n=2:\\;\\text{M}^{-1}\\text{s}^{-1}',
          symbols: 'For gas-pressure units: replace $\\text{mol L}^{-1}$ with $\\text{atm}$ or $\\text{bar}$ $\\implies \\text{bar}^{1-n}\\text{s}^{-1}$!',
          units: 'Speed IAT shortcut: read the exponent of $\\text{mol/L}$ inside a given $k$ unit to identify reaction order $n$ in 1 second!',
        },
      ],
      rapidSummary: [
        'Given $k = 3.0 \\times 10^{-4}\\text{ L mol}^{-1}\\text{s}^{-1}$, check $1 - n = -1 \\implies n = 2$ (Second Order) instantly without even seeing the reaction!',
      ],
    },
    {
      id: 'mod-12-2-3',
      code: '2.3',
      title: 'Order vs Molecularity — Elementary vs Complex Reactions',
      shortTitle: 'Order vs Molecularity',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Elementary reactions** happen in a single molecular collision step, so order matches stoichiometry (**$x=a, y=b$**). **Complex reactions** follow multiple steps: the **slowest step** acts as the **Rate-Determining Step (RDS)** controlling overall speed!',
      diagrams: ['kinetics-order-vs-molecularity-rds'],
      diagramCaptions: {
        'kinetics-order-vs-molecularity-rds': 'Side-by-side matrix comparing experimental Order (0, fractional, negative allowed) with Molecularity (1, 2, 3 per step).',
      },
      tables: [
        {
          title: 'Order vs Molecularity Contrast (Highest-Frequency IAT Concept Check)',
          headers: ['Criterion', 'Order of Reaction ($n = x + y$)', 'Molecularity ($m$)'],
          rows: [
            { cells: ['Origin & Meaning', 'Experimental sum of powers in rate law', 'Simultaneous colliding species in 1 elementary step'] },
            { cells: ['Allowed Numerical Values', 'Can be **$0$, integer, fractional, or negative**', '**Strict positive integer ONLY: $1, 2, 3$**'] },
            { cells: ['Applicable Scope', 'Both elementary & overall complex reactions', 'Strictly elementary steps (NEVER for overall complex!)'] },
            { cells: ['Can It Exceed 3?', 'Rare, possible in multi-term steps', 'Virtually NEVER $> 3$ (negligible 4-body simultaneous hit)'] },
          ],
        },
      ],
      rapidSummary: [
        'Example trap: $\\ce{2H2O2 ->[I-/OH-] 2H2O + O2}$ is **1st order in $\\ce{H2O2}$ & 1st order in $\\ce{I-}$** because RDS is $\\ce{H2O2 + I- -> H2O + IO-}$!',
      ],
    },
    {
      id: 'mod-12-2-4',
      code: '2.4',
      title: 'Pre-Equilibrium RDS Mechanisms & Negative/Fractional Orders',
      shortTitle: 'RDS & Negative Order',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A rate law NEVER includes short-lived reactive intermediates ($\\text{O atom, } \\ce{N2O2, Cl^\\bullet}$). Whenever a slow RDS consumes an intermediate formed by a **fast reversible Step 1**, eliminate the intermediate via $K_{\\text{eq}}$!',
      workedExamples: [
        {
          id: 'ex-12-2-4',
          title: 'Classic Complex Ozone Decomposition: $2\\ce{O3 -> 3O2}$ ($\\text{Order} = -1$ in $\\ce{O2}$!)',
          prompt: 'Mechanism: Step 1 (fast): $\\ce{O3 <=> O2 + [O]}$ ($K_1$); Step 2 (slow RDS): $\\ce{O3 + [O] -> 2O2}$ ($k_2$). Derive overall rate law.',
          steps: [
            'From slow RDS: $r = k_2[\\ce{O3}][\\ce{O}]$.',
            'From fast Step 1 equilibrium: $K_1 = \\frac{[\\ce{O2}][\\ce{O}]}{[\\ce{O3}]} \\implies [\\ce{O}] = K_1 \\frac{[\\ce{O3}]}{[\\ce{O2}]}$.',
            'Substitute intermediate $[\\ce{O}]$: $r = k_2 K_1 \\frac{[\\ce{O3}]^2}{[\\ce{O2}]} = k_{\\text{obs}}[\\ce{O3}]^2[\\ce{O2}]^{-1}$!',
          ],
          finalAnswerLatex: 'r = k_{\\text{obs}}[\\ce{O3}]^2[\\ce{O2}]^{-1} \\quad (\\text{Order } 2 - 1 = 1)',
          takeaway: 'Excess product $\\ce{O2}$ suppresses $[\\ce{O}]$, yielding **negative $-1$ order** in $\\ce{O2}$! Similarly $\\ce{CH3CHO -> CH4 + CO}$ shows **fractional order $1.5$**.',
        },
      ],
      rapidSummary: [
        'Pre-equilibrium Step 1 + Slow RDS Step 2 is the classic route to fractional or negative reaction orders.',
      ],
    },
    {
      id: 'mod-12-2-5',
      code: '2.5',
      title: 'Experimental Initial-Rates Method ($r_2 / r_1 = ([A]_2 / [A]_1)^x$)',
      shortTitle: 'Initial-Rates Lab',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      interactiveTool: 'initial-rates-order-lab',
      conceptSnapshot:
        'Compare two experimental runs where **only ONE concentration changes** while all others hold steady: taking the rate ratio isolates that exponent $x$ immediately ($r_2/r_1 = (C_2/C_1)^x$). Test live examples inside **Interactive Lab 1**.',
      rapidSummary: [
        'If doubling $[A]$ doubles $r \\implies x=1$; quadruples $r \\implies x=2$; $8\\times r \\implies x=3$; leaves $r$ unchanged $\\implies x=0$!',
      ],
    },
  ],
  masterSummary: [
    'Units of rate constant $k = (\\text{mol L}^{-1})^{1-n}\\text{s}^{-1}$ give order $n$ directly.',
    'Order can be $0$, fractional, or negative; Molecularity per elementary step is strictly positive integer $1, 2, 3$.',
    'Never keep intermediates in an overall rate law; eliminate via $K_{\\text{eq}}$ of fast preceding step.',
  ],
  revisionChecklist: [
    'Checked unit extraction trick for orders $n = 0, 1, 1.5, 2$.',
    'Solved ozone decomposition RDS substitution giving $[\\ce{O2}]^{-1}$.',
    'Practised Initial-Rates ratio fitting inside Interactive Lab 1.',
  ],
};
