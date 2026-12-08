import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_INTEGRATED_RATE_EQUATIONS: ChemTopicData = {
  id: 'ch12-topic-03',
  number: 3,
  title: 'Integrated Rate Equations',
  shortTitle: 'Integrated Rate Laws',
  priority: 'Very High',
  estimatedMinutes: 26,
  recommendedModulesLabel: '6 Modules (3.1–3.6)',
  syllabusCoverage: [
    'Zero-Order Integrated Equation [R] = [R]₀ − kt, Linear Half-Life [R]₀/(2k) & Surface Catalysis',
    'First-Order Exponential Decay [R] = [R]₀e^(−kt), Constant t₁/₂ = 0.693/k, t_99.9% ≈ 10 t₁/₂ & Radioactivity',
    'Constant-Volume Gas-Phase First-Order Pressure Tracking (p_i, p_t -> k) & Optical Rotation Polarimetry',
    'Second-Order & General nth-Order Scaling (t₁/₂ ∝ [R]₀^(1−n)) & Multi-Trial Identification',
    'Pseudo-First-Order Kinetics (k′ = k[H₂O]): Acid Ester Hydrolysis & Sucrose Inversion',
    'Parallel First-Order Pathways (k_eff = k₁ + k₂, Product Ratio k₁/k₂, E_a,eff) — IISER Extension',
  ],
  overviewSummary:
    'Covers every zero-, first-, second-, nth-order, gas-pressure, pseudo-first-order, and parallel integrated kinetic equation alongside linear slope signatures and half-life scaling.',
  modules: [
    {
      id: 'mod-12-3-1',
      code: '3.1',
      title: 'Zero-Order Reactions: Constant Rate & Finite Completion Time',
      shortTitle: 'Zero-Order Kinetics',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In a **zero-order reaction** ($r = k[R]^0 = k$), rate stays completely independent of reactant concentration (typical when **catalytic metal surfaces are saturated**: **$\\ce{2NH3 ->[\\text{Pt, } 1130\\text{ K}] N2 + 3H2}$**, or $\\ce{2HI ->[\\text{Au}] H2 + I2}$, and enzyme saturation!). Consequently, reactant drops linearly to zero in **finite time $t_{100\\%} = 2\\,t_{1/2}$**!',
      formulas: [
        {
          id: 'f-12-3-1',
          title: 'Zero-Order Concentration, Half-Life & Completion Time',
          latex: '[R]_t = [R]_0 - kt \\implies k = \\frac{[R]_0 - [R]_t}{t}, \\qquad t_{1/2} = \\frac{[R]_0}{2k}, \\qquad t_{100\\%} = \\frac{[R]_0}{k} = 2\\,t_{1/2}',
          symbols: 'Note linear straight plot of **$[R]$ vs $t$** gives slope $= -k$ and intercept $= [R]_0$; rate $r$ vs $[R]$ is a flat horizontal line!',
          units: '$k$ in $\\text{mol L}^{-1}\\text{s}^{-1}$ (identical to rate!)',
        },
      ],
      rapidSummary: [
        'Zero-order $t_{1/2} \\propto [R]_0$: halving initial reactant concentration HALVES the half-life! Unlike 1st-order decay, zero-order finishes completely at $2\\,t_{1/2}$.',
      ],
    },
    {
      id: 'mod-12-3-2',
      code: '3.2',
      title: 'First-Order Reactions: Constant $t_{1/2}$, $t_{99.9\\%} \\approx 10\\,t_{1/2}$ & Radioactive Decay',
      shortTitle: 'First-Order Decay',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'The workhorse of chemistry and nuclear decay: rate scales linearly with $[R]$, yielding pure exponential decay **$[R] = [R]_0 e^{-kt}$** and a **half-life $t_{1/2} = \\ln 2 / k = 0.693 / k$ that is COMPLETELY INDEPENDENT of initial concentration $[R]_0$**!',
      diagrams: ['kinetics-zero-first-second-graphs'],
      diagramCaptions: {
        'kinetics-zero-first-second-graphs': 'Identifying order immediately via linear plots ([R] vs t, ln[R] vs t, 1/[R] vs t) and t₁/₂ scaling.',
      },
      formulas: [
        {
          id: 'f-12-3-2',
          title: 'First-Order Integrated Law, Equal-Time Fractions & Milestone Benchmarks',
          latex: 'k = \\frac{2.303}{t}\\log_{10}\\frac{[R]_0}{[R]_t} = \\frac{2.303}{t_2 - t_1}\\log_{10}\\frac{[R]_1}{[R]_2}, \\qquad t_{1/2} = \\frac{0.693}{k}, \\qquad t_{99.9\\%} = 10\\,t_{1/2}, \\quad t_{75\\%} = 2\\,t_{1/2}',
          symbols: 'Equal-interval property: after $n$ half-lives ($t = n\\,t_{1/2}$), fraction remaining $= (1/2)^n$! Wait: also **$t_{99\\%} = 2\\,t_{90\\%}$** ($\\log 100 / \\log 10 = 2$)!',
          units: '$k$ in $\\text{time}^{-1}$ ($\\text{s}^{-1}$, $\\text{min}^{-1}$, $\\text{yr}^{-1}$); note $\\ln[R]$ vs $t$ has slope $-k$ while $\\log_{10}([R]_0/[R])$ vs $t$ has slope $+k/2.303$!',
          commonMistake: 'Confusing slope of $\\ln[R]$ vs $t$ ($-k$) with slope of $\\log_{10}[R]$ vs $t$ ($-k / 2.303$)!',
        },
      ],
      rapidSummary: [
        'Memorize three speed ratios for ANY 1st-order process: **$t_{75\\%} = 2\\,t_{50\\%}$**, **$t_{99\\%} = 2\\,t_{90\\%}$**, **$t_{99.9\\%} \\approx 10\\,t_{50\\%}$**!',
      ],
    },
    {
      id: 'mod-12-3-3',
      code: '3.3',
      title: 'Gas-Phase Pressure Form ($p_i, p_t$) & Optical Polarimetry Tracking',
      shortTitle: 'Gas Pressure k Solver',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      interactiveTool: 'integrated-first-gas-lab',
      conceptSnapshot:
        'For constant-volume/constant-$T$ gas decomposition **$A(g) \\to B(g) + C(g)$** starting at pure $p_i$, reacting $x$ pressure of $A$ adds $2x$ products so total pressure reads **$p_t = (p_i - x) + x + x = p_i + x$**. Solving $x = p_t - p_i$ gives remaining reactant **$p_A = p_i - x = 2p_i - p_t$**!',
      formulas: [
        {
          id: 'f-12-3-3',
          title: 'Binary & General Stoichiometry Pressure / Rotation Equations',
          latex: 'k = \\frac{2.303}{t}\\log_{10}\\frac{p_i}{2p_i - p_t}\\;\\text{(for } A \\to B+C\\text{)}, \\qquad k = \\frac{2.303}{t}\\log_{10}\\frac{r_0 - r_\\infty}{r_t - r_\\infty}\\;\\text{(polarimetry)}',
          symbols: 'Careful for general $A(g) \\to \\nu\\text{ Gas}$ (e.g. $2\\ce{N2O5} \\to 2\\ce{N2O4} + \\ce{O2}$, $1 \\to 1.5$ gases $\\implies \\Delta\\nu = +0.5$): always build an ICE table in pressure!',
          units: '$p_A \\propto n_A$ at fixed $V, T$',
        },
      ],
      workedExamples: [
        {
          id: 'ex-12-3-3',
          title: 'NCERT Example 4.6: Thermal Decomposition of $\\ce{N2O5(g)}$ ($2\\ce{N2O5} \\to 2\\ce{N2O4} + \\ce{O2}$)',
          prompt: '$p_i = 0.5\\text{ atm}$ initially; at $t = 100\\text{ s}$ total pressure $p_t = 0.512\\text{ atm}$. Find $k$.',
          steps: [
            'Per $2\\text{ mol}$ $\\ce{N2O5}$ decomposed ($-2x$), gain $2x$ $\\ce{N2O4}$ and $+x$ $\\ce{O2}$ $\\implies p_t = 0.5 + x$.',
            '$x = 0.512 - 0.500 = 0.012\\text{ atm} \\implies p_{\\ce{N2O5}}(100\\text{ s}) = 0.5 - 2(0.012) = 0.476\\text{ atm}$!',
            '$k = \\frac{2.303}{100}\\log_{10}\\frac{0.500}{0.476} = 4.98 \\times 10^{-4}\\text{ s}^{-1}$.',
          ],
          finalAnswerLatex: 'p_{\\ce{N2O5}} = 0.476\\text{ atm}, \\qquad k = 4.98\\times 10^{-4}\\text{ s}^{-1}',
          takeaway: 'Never blindly plug $2p_i - p_t$ when reaction is $2\\ce{N2O5} \\to 3\\text{ gases}$ ($\\Delta\\nu = 0.5$): draw 1-line ICE pressure table every time!',
        },
      ],
      rapidSummary: [
        'Use $2p_i - p_t$ ONLY when $1\\text{ mol}$ gas forms $2\\text{ mol}$ gas ($A \\to B+C$); draw ICE pressure table for any other stoichiometry!',
      ],
    },
    {
      id: 'mod-12-3-4',
      code: '3.4',
      title: 'Second-Order ($1/[R]$) & Universal $n$-th Order Half-Life Scaling',
      shortTitle: 'nth Order & Half-Life',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      interactiveTool: 'nth-order-halflife-lab',
      conceptSnapshot:
        'For any reaction of overall order $n$ ($n \\neq 1$) with single reactant (or stoichiometric mix), plotting **$[R]^{1-n}$ vs $t$** yields a straight line, and half-life obeys the universal power law **$t_{1/2} \\propto [R]_0^{1-n}$**!',
      formulas: [
        {
          id: 'f-12-3-4',
          title: 'Second-Order, General $n$-th Order & Two-Experiment Order Formula',
          latex: '\\frac{1}{[R]} - \\frac{1}{[R]_0} = kt\\;(n=2), \\qquad t_{1/2} \\propto [R]_0^{1-n} \\implies \\frac{t_{1/2, 2}}{t_{1/2, 1}} = \\left(\\frac{[R]_{0,2}}{[R]_{0,1}}\\right)^{1-n}',
          symbols: 'Quick check: $n=0 \\implies t_{1/2} \\propto [R]_0$; $n=1 \\implies t_{1/2} = \\text{const}$; $n=2 \\implies t_{1/2} \\propto 1/[R]_0$!',
          units: 'If doubling $[R]_0$ HALVES $t_{1/2}$, order is $2$; if it leaves $t_{1/2}$ unchanged, order is $1$; if it DOUBLES $t_{1/2}$, order is $0$!',
        },
      ],
      rapidSummary: [
        'Universal shortcut: **$n = 1 - \\frac{\\log(t_{1/2,2}/t_{1/2,1})}{\\log([R]_{0,2}/[R]_{0,1})}$** solves half-life vs concentration MCQs in 5 seconds!',
      ],
    },
    {
      id: 'mod-12-3-5',
      code: '3.5',
      title: 'Pseudo-First-Order Reactions ($k\' = k[\\ce{H2O}]$ Flooding)',
      shortTitle: 'Pseudo-1st-Order',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      diagrams: ['kinetics-parallel-pseudo-summary'],
      diagramCaptions: {
        'kinetics-parallel-pseudo-summary': 'Mechanism summary comparing pseudo-first-order solvent flooding vs parallel competing 1st-order decay channels.',
      },
      conceptSnapshot:
        'When a truly **bimolecular reaction** runs in a **huge excess** of one reactant (typically solvent water, $[\\ce{H2O}] \\approx 55.5\\text{ M}$ vs $0.01\\text{ M}$ ester/sucrose), $[\\ce{H2O}]$ remains essentially constant, collapsing second-order $r = k[\\text{Ester}][\\ce{H2O}]$ into **pseudo-first-order $r = k\'[\\text{Ester}]$**!',
      keyPoints: [
        { id: 'kp-12-3-5a', text: 'Classic NCERT benchmarks: **(1) Acid-catalyzed hydrolysis of ethyl acetate** ($\\ce{CH3COOC2H5 + H2O ->[H+] CH3COOH + C2H5OH}$), and **(2) Inversion of cane sugar** ($\\ce{C12H22O11 + H2O ->[H+] Glucose + Fructose}$).' },
        { id: 'kp-12-3-5b', text: 'Apparent constant $k\' = k[\\ce{H2O}]_0$ has units $\\text{s}^{-1}$, while true second-order $k$ retains $\\text{L mol}^{-1}\\text{s}^{-1}$ (and $t_{1/2}$ halves if $[\\ce{H2O}]$ were somehow doubled!).' },
      ],
      rapidSummary: [
        'Pseudo-first-order: Molecularity $= 2$, Observed Kinetic Order $= 1$, $k\' = k[\\text{excess reactant}]$.',
      ],
    },
    {
      id: 'mod-12-3-6',
      code: '3.6',
      title: 'Parallel First-Order Pathways ($k_{\\text{eff}} = k_1 + k_2$) — Extension',
      shortTitle: 'Parallel 1st-Order',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'IISER Extension',
      isExtension: true,
      conceptSnapshot:
        'When reactant $A$ decomposes concurrently along two independent first-order channels ($A \\xrightarrow{k_1} B$ and $A \\xrightarrow{k_2} C$), overall consumption accelerates cleanly with $k_{\\text{eff}} = k_1 + k_2$ while product branching ratio stays locked at $[B]/[C] = k_1 / k_2$ at every instant $t$!',
      formulas: [
        {
          id: 'f-12-3-6',
          title: 'Effective Constant, Parallel Half-Life & Effective Barrier',
          latex: 'k_{\\text{eff}} = k_1 + k_2, \\qquad \\frac{1}{t_{1/2,\\text{eff}}} = \\frac{1}{t_{1/2,1}} + \\frac{1}{t_{1/2,2}}, \\qquad E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}',
          symbols: 'Fraction of $B$ formed = $k_1 / (k_1 + k_2)$; Fraction of $C$ formed = $k_2 / (k_1 + k_2)$',
          units: 'Both $k_1, k_2$ in $\\text{s}^{-1}$',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Parallel decay adds rate constants ($k_1 + k_2$), making reciprocal half-lives add identically to parallel resistors ($1/t_1 + 1/t_2$)!',
      ],
    },
  ],
  masterSummary: [
    'Zero order: $[R] = [R]_0 - kt$, $t_{1/2} = [R]_0 / (2k)$; First order: $k = \\frac{2.303}{t}\\log([R]_0/[R])$, $t_{1/2} = 0.693/k$ (conc-independent!).',
    'Universal $n$-th order half-life scaling $t_{1/2} \\propto [R]_0^{1-n}$ distinguishes orders $0, 1, 2$ instantaneously.',
    'Pseudo-first-order processes collapse excess water concentration into $k\' = k[\\ce{H2O}]$.',
  ],
  revisionChecklist: [
    'Verified $t_{75\\%} = 2\\,t_{1/2}$, $t_{99\\%} = 2\\,t_{90\\%}$, $t_{99.9\\%} \\approx 10\\,t_{1/2}$ benchmarks.',
    'Built ICE pressure table for gas-phase $\\ce{N2O5}$ vs $A \\to B+C$ in Interactive Lab 2.',
    'Checked parallel branching ratios and half-life power laws inside Interactive Lab 3.',
  ],
};
