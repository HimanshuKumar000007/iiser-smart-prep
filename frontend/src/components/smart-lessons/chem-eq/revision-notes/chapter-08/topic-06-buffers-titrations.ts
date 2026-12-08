import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_BUFFERS_TITRATIONS: ChemTopicData = {
  id: 'ch8-topic-06',
  number: 6,
  title: 'Buffer Solutions, Capacity & Acid–Base Titrations',
  shortTitle: 'Buffers & Titrations',
  priority: 'Very High',
  estimatedMinutes: 28,
  recommendedModulesLabel: '5 Modules (6.1–6.5)',
  syllabusCoverage: [
    'Buffer Solutions: Acidic vs Basic Mechanisms & Physiological Blood Carbonate Buffer',
    'Henderson–Hasselbalch Equation Derivation & Salt/Acid Stoichiometry Forms',
    'Dilution Invariance & Partial-Neutralization Limiting-Reagent Buffer Mixtures',
    'Buffer Capacity β, Maximum Efficiency (pH = pKa) & Active Window (pKa ± 1)',
    'Acid–Base Titration Curves (SA–SB vs WA–SB Half-Equivalence) & Indicator Selection',
  ],
  overviewSummary:
    'Explains how conjugate acid–base buffers resist pH shocks quantitatively via Henderson–Hasselbalch, catches partial-neutralization and exhaustion traps, maximizes Van Slyke capacity β, and matches indicators to equivalence pH.',
  modules: [
    {
      id: 'mod-8-6-1',
      code: '6.1',
      title: 'Buffer Mechanism, Acidic vs Basic Pairs & Biological Blood Buffer',
      shortTitle: 'Buffer Action Mechanism',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **buffer solution** contains comparable reservoirs of a **weak conjugate pair**—either a weak acid + its salt (**Acidic Buffer**: $\\ce{CH3COOH + CH3COONa}$) or weak base + its salt (**Basic Buffer**: $\\ce{NH3 + NH4Cl}$)—neutralizing incoming $\\text{H}^+$ or $\\text{OH}^-$ cleanly with tiny $\\Delta\\text{pH}$!',
      keyPoints: [
        {
          id: 'kp-8-6-1a',
          text: '**How Buffers Mop Up Shocks:** Adding strong acid $\\ce{H+}$ converts conjugate base $\\ce{A- -> HA}$ (removing free $\\text{H}^+$); adding strong base $\\ce{OH-}$ converts weak acid $\\ce{HA -> A- + H2O}$ (removing free $\\text{OH}^-$)! For blood serum ($\\text{pH } 7.35\\text{–}7.45$), the **$(\\ce{H2CO3}/\\ce{HCO3-})$** system maintains life.',
        },
      ],
      rapidSummary: [
        'Simple salts like CH₃COONH₄ also show mild buffering at pH ~7, whereas HCl + NaCl CANNOT buffer because Cl⁻ is non-basic!',
      ],
    },
    {
      id: 'mod-8-6-2',
      code: '6.2',
      title: 'Henderson–Hasselbalch Equations & Conjugate Ratio Logarithmic Sensitivity',
      shortTitle: 'Henderson–Hasselbalch',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Rearranging $K_a = \\frac{[\\text{H}^+][\\text{A}^-]}{[\\text{HA}]}$ in $-\\log_{10}$ space yields **$\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{[\\text{A}^-]}{[\\text{HA}]}$** (and for basic buffers **$\\text{pOH} = \\text{p}K_b + \\log_{10}\\frac{[\\text{BH}^+]}{[\\text{B}]}$**), where mole ratio cleanly replaces molarity ratio since volumes cancel!',
      diagrams: ['buffer-titration-capacity'],
      interactiveTool: 'buffer-henderson-capacity-lab',
      formulas: [
        {
          id: 'f-8-6-2',
          title: 'Acidic, Basic & Equivalence-Ratio Buffer Equations',
          latex: '\\text{pH} = \\text{p}K_a + \\log_{10}\\frac{n_{\\text{conj base}}}{n_{\\text{weak acid}}}, \\qquad \\text{pOH} = \\text{p}K_b + \\log_{10}\\frac{n_{\\text{conj acid}}}{n_{\\text{weak base}}}',
          symbols: 'Careful on **diprotic/salt partners** like $\\ce{(CH3COO)2Ca}$: **1 mole salt yields 2 moles $\\ce{CH3COO-}$!** Always use **equivalents/ions**, not formula-unit concentration blindly!',
          condition: 'H–H stays accurate within $\\pm 1$ $\\text{pH}$ unit of $\\text{p}K_a$ provided $C > 100 K_a$ ($0.1 \\le [\\text{A}^-]/[\\text{HA}] \\le 10$)',
        },
      ],
      rapidSummary: [
        'Watch diprotic conjugate salts cleanly: 0.1 M Ca(CH₃COO)₂ supplies 0.2 M acetate A⁻ in Henderson–Hasselbalch!',
      ],
    },
    {
      id: 'mod-8-6-3',
      code: '6.3',
      title: 'Dilution Invariance & Partial-Neutralization Buffer Recipe Solver',
      shortTitle: 'Partial-Neutralization Traps',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Diluting an active buffer with pure water divides BOTH numerator $[\\text{A}^-]$ and denominator $[\\text{HA}]$ identically, keeping **$\\text{pH}$ strictly constant** (until extreme dilution approaches $K_w$!); meanwhile, mixing excess weak acid with limiting strong base **generates a buffer in situ** via neutralization!',
      workedExamples: [
        {
          id: 'ex-8-6-3',
          title: 'Identifying In-Situ Buffer Formation ($100\\text{ mL }0.2\\text{ M }\\ce{CH3COOH} + 50\\text{ mL }0.2\\text{ M }\\ce{NaOH}$)',
          prompt:
            'Find final $\\text{pH}$ after mixing $100\\text{ mL}$ of $0.2\\text{ M }\\ce{CH3COOH}$ ($\\text{p}K_a = 4.74$) with (a) $50\\text{ mL}$ of $0.2\\text{ M NaOH}$, vs (b) $100\\text{ mL}$ of $0.2\\text{ M NaOH}$.',
          steps: [
            'Initial weak acid: $n(\\ce{HA}) = 0.100 \\times 0.2 = 20\\text{ mmol}$.',
            '(a) With $50\\text{ mL }0.2\\text{ M NaOH}$ ($10\\text{ mmol OH}^-$): $10\\text{ mmol HA}$ converts to $10\\text{ mmol A}^-$, leaving $10\\text{ mmol HA}$. **BUFFER FORMED ($\\frac{1}{2}$-eq)!** $\\text{pH} = 4.74 + \\log(10/10) = \\mathbf{4.74}$!',
            '(b) With $100\\text{ mL NaOH}$ ($20\\text{ mmol OH}^-$): ALL $\\ce{HA}$ consumed ($n_{\\text{HA}} = 0$!), leaving $20\\text{ mmol }\\ce{CH3COONa}$ in $200\\text{ mL}$ ($C = 0.1\\text{ M}$)! **NOT a buffer $\\to$ WASB hydrolysis!** $\\text{pH} = \\frac{1}{2}(14 + 4.74 + \\log 0.1) = \\mathbf{8.87}$!',
          ],
          finalAnswerLatex: '\\text{(a) Half-Eq Buffer pH} = 4.74, \\qquad \\text{(b) Exact Equivalence WASB Hydrolysis pH} = 8.87',
          takeaway: 'Step 1 of EVERY acid–base mixture problem: compute mmol reacting first! Excess weak partner = Buffer; Exact equivalence = Salt Hydrolysis; Excess strong acid/base = Excess Strong!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Partial neutralization creates a buffer automatically! At exact neutralization, H–H blows up (log(A⁻/0)) → switch immediately to Salt Hydrolysis!',
        'Adding water dilutes [A⁻] and [HA] equally → buffer pH does NOT change upon moderate dilution (capacity β drops though!).',
      ],
    },
    {
      id: 'mod-8-6-4',
      code: '6.4',
      title: 'Buffer Capacity ($\\beta$), Working Range ($\\text{p}K_a \\pm 1$) & Buffer Exhaustion',
      shortTitle: 'Capacity β & Working Window',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Buffer capacity ($\\beta = \\frac{dn_{\\text{base}}}{d(\\text{pH})}$)** reaches its sharp **maximum when $[\\text{A}^-] = [\\text{HA}]$ ($\\text{pH} = \\text{p}K_a$)** and increases linearly with total buffer concentration ($C_{\\text{tot}}$), dropping outside the effective range **$\\text{p}K_a \\pm 1$**!',
      formulas: [
        {
          id: 'f-8-6-4',
          title: 'Van Slyke Buffer Capacity & Selection Guidelines',
          latex: '\\beta = \\frac{dC_b}{d(\\text{pH})} = 2.303\\,\\frac{C_{\\text{tot}}\\,K_a[\\text{H}^+]}{(K_a + [\\text{H}^+])^2}, \\qquad \\beta_{\\max}\\;(\\text{at }\\text{pH} = \\text{p}K_a) = 0.576\\,C_{\\text{tot}}',
          symbols: 'Choose a buffer acid whose **$\\text{p}K_a$ lies as close as possible ($\\pm 1$) to target pH** and use high concentrations (e.g. $0.5\\text{ M}$ > $0.01\\text{ M}$) for heavy resistance!',
        },
      ],
      traps: [
        {
          id: 't-8-6-4',
          trap: 'Assuming a $0.001\\text{ M}$ buffer at $\\text{pH} = \\text{p}K_a$ resists acid as strongly as a $1.0\\text{ M}$ buffer, OR plugging negative remaining moles into Henderson–Hasselbalch.',
          correction: 'Maximum $\\beta = 0.576\\,C_{\\text{tot}}$ depends on **absolute concentration**, NOT just ratio $=1$! And once added strong acid consumes all $n_{\\text{conj base}}$, the buffer is **exhausted** and switches cleanly to excess strong/weak acid pH!',
        },
      ],
      rapidSummary: [
        'Best buffer recipe: (1) pKa ≈ target pH (within pKa ± 1), (2) [Salt]/[Acid] ≈ 1 (ratio 0.1 to 10), (3) high total concentration C_tot.',
      ],
    },
    {
      id: 'mod-8-6-5',
      code: '6.5',
      title: 'Acid–Base Titration Curves, Half-Equivalence Point & Indicator Selection',
      shortTitle: 'Titration Curves & Indicators',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'An **indicator** acts as a weak acid/base dye changing colour across **$\\text{pH} = \\text{p}K_{\\text{In}} \\pm 1$**: choosing an accurate end-point indicator demands its colour-transition band straddle the steep vertical **equivalence-point pH** — NOT always $7.0$!',
      interactiveTool: 'titration-curve-indicator-lab',
      tables: [
        {
          title: 'Equivalence pH & Indicator Selection Matrix',
          headers: ['Titration System', 'Equivalence Salt & pH', 'Ideal Indicator (Range)', 'Why Wrong Indicator Fails'],
          rows: [
            { cells: ['**HCl + NaOH** (SA–SB)', 'SASB ($\\text{pH} = 7.0$)', '**Methyl Orange, Bromothymol Blue, OR Phenolphthalein**', 'Steep cliff ($3.5 \\to 10.5$) accepts all three!'] },
            { cells: ['**CH₃COOH + NaOH** (WA–SB)', 'WASB (**$\\text{pH} \\approx 8.7 > 7$**)', '**Phenolphthalein** ($8.3\\text{–}10.0$)', 'Methyl Orange changes far too early inside acidic buffer zone!'] },
            { cells: ['**HCl + NH₃** (SA–WB)', 'SAWB (**$\\text{pH} \\approx 5.3 < 7$**)', '**Methyl Orange** ($3.1\\text{–}4.4$)', 'Phenolphthalein stays colourless past equivalence!'] },
            { cells: ['**CH₃COOH + NH₃** (WA–WB)', 'WAWB ($\\approx 7.0$, flat!)', '**NONE sharp** (use pH meter)', 'Gradual curve lacks steep vertical jump!'] },
          ],
        },
      ],
      rapidSummary: [
        'Weak acid + Strong base titration: V = ½ V_eq sits right at pH = pKa (flat buffer region); V = V_eq sits in BASIC pH > 7 → use Phenolphthalein!',
        'Strong acid + Weak base titration: V = V_eq sits in ACIDIC pH < 7 → use Methyl Orange!',
      ],
    },
  ],
  masterSummary: [
    'Henderson–Hasselbalch: pH = pKa + log([A⁻]/[HA]) stays invariant to moderate pure-water dilution; pKa ± 1 defines effective buffer range.',
    'Neutralization reaction FIRST: residual weak partner + conjugate salt -> Buffer; exact stoichiometry -> Salt Hydrolysis; excess strong -> Strong pH.',
    'Max capacity β occurs at [Salt] = [Acid] (pH = pKa); Phenolphthalein serves WA–SB while Methyl Orange serves SA–WB titrations.',
  ],
  revisionChecklist: [
    'Convert Ca(CH₃COO)₂ / Mg(OH)₂ equivalents before inserting into H–H mole ratios.',
    'Solve a 1:0.5 neutralization mixture (buffer) vs 1:1 exact equivalence (hydrolysis) smoothly.',
    'Match equivalence salt pH (WASB vs SAWB vs SASB) to Methyl Orange (3.1–4.4) vs Phenolphthalein (8.3–10.0).',
  ],
};
