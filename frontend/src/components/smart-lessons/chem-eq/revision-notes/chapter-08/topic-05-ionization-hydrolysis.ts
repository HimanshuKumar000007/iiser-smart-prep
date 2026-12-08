import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_IONIZATION_HYDROLYSIS: ChemTopicData = {
  id: 'ch8-topic-05',
  number: 5,
  title: 'Ionization of Acids, Bases & Salt Hydrolysis',
  shortTitle: 'Ionization & Hydrolysis',
  priority: 'Very High',
  estimatedMinutes: 35,
  recommendedModulesLabel: '6 Modules (5.1–5.6)',
  syllabusCoverage: [
    'Strong Acid/Base Charge Balance with Water Autoionization (10⁻⁸ M HCl → pH = 6.98)',
    'Ostwald Dilution Law α = √(Ka/C), 5% Threshold vs Quadratic Root & Ka Kb = Kw',
    'Polyprotic Acid Dissociations (Ka1 ≫ Ka2) & pH-Dependent Speciation Fractions',
    'Common-Ion Suppression on Weak Electrolytes & Strong/Weak Mixture Calculations',
    'Four Classes of Salt Hydrolysis (SASB, WASB, SAWB, WAWB C-Independent Rule)',
    'Amphiprotic Salt Rule ½(pKa1 + pKa2) & Acidic Hydrated Metal Cations [Al(H₂O)₆]³⁺',
  ],
  overviewSummary:
    'Provides complete quantitative mastery of aqueous pH—from ultra-dilute charge balances and Ostwald’s dilution quadratic to conjugate pairs, polyprotic steps, common-ion shifts, and all four salt hydrolysis regimes.',
  modules: [
    {
      id: 'mod-8-5-1',
      code: '5.1',
      title: 'Strong Acid/Base pH & Ultra-Dilute Water Charge Balance ($10^{-8}\\text{ M HCl}$ Trap)',
      shortTitle: 'Strong & Ultra-Dilute pH',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Concentrated strong monoprotic acids ($C \\ge 10^{-6}\\text{ M}$) satisfy $\\text{pH} = -\\log_{10} C$, whereas **ultra-dilute solutions ($C \\le 10^{-6}\\text{ M}$) MUST include water’s own autoionization** via exact charge balance $[\\text{H}^+] = C + \\frac{K_w}{[\\text{H}^+]}$ — keeping $\\text{pH}$ of $10^{-8}\\text{ M HCl}$ strictly **acidic ($6.98 < 7$)**!',
      diagrams: ['ostwald-dilution-ultra-acid'],
      interactiveTool: 'weak-ultra-dilute-ph-lab',
      formulas: [
        {
          id: 'f-8-5-1',
          title: 'Exact Strong Acid & Strong Base Water-Coupled Charge Balance Roots',
          latex: '[\\text{H}^+]^2 - C\\,[\\text{H}^+] - K_w = 0 \\implies [\\text{H}^+] = \\frac{C + \\sqrt{C^2 + 4K_w}}{2}',
          symbols: 'For strong bases ($C_{\\text{eff}} = \\nu_{\\text{OH}} C$): identical quadratic solves $[\\text{OH}^-] = \\frac{1}{2}(C_{\\text{eff}} + \\sqrt{C_{\\text{eff}}^2 + 4K_w})$!',
          condition: 'At $C = 10^{-7}\\text{ M HCl}$ ($25^\\circ\\text{C}$), $[\\text{H}^+] = \\frac{1+\\sqrt{5}}{2}\\times 10^{-7} = 1.618\\times 10^{-7}\\implies \\text{pH} = \\mathbf{6.79}$!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-8-5-1',
          title: 'Computing Exact pH of $10^{-8}\\text{ M HCl}$ and $10^{-8}\\text{ M NaOH}$ at $298\\text{ K}$',
          prompt:
            'Calculate the exact $\\text{pH}$ of (a) $1.0 \\times 10^{-8}\\text{ M HCl}$ and (b) $1.0 \\times 10^{-8}\\text{ M NaOH}$ at $25^\\circ\\text{C}$.',
          steps: [
            '(a) Naïve $-\\log(10^{-8}) = 8$ is unphysical for an acid! Solve $[\\text{H}^+]^2 - 10^{-8}[\\text{H}^+] - 10^{-14} = 0$.',
            '$[\\text{H}^+] = \\frac{10^{-8} + \\sqrt{10^{-16} + 4\\times 10^{-14}}}{2} = \\frac{(0.1 + 2.0025)\\times 10^{-7}}{2} = \\mathbf{1.051 \\times 10^{-7}\\text{ M}}$.',
            '$\\text{pH}(\\ce{HCl}) = -\\log(1.051\\times 10^{-7}) = \\mathbf{6.978\\;(<7)}$! By exact symmetry, $\\text{pH}(\\ce{NaOH}) = 14 - 6.978 = \\mathbf{7.022\\;(>7)}$!',
          ],
          finalAnswerLatex: '\\text{pH}(10^{-8}\\text{ M HCl}) = 6.98, \\qquad \\text{pH}(10^{-8}\\text{ M NaOH}) = 7.02',
          takeaway: 'Ultra-dilute acid NEVER crosses above $7.00$, and ultra-dilute base NEVER crosses below $7.00$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Quick benchmark pH at 25 °C: HCl 10⁻⁷ M → 6.79 | 10⁻⁸ M → 6.98; NaOH 10⁻⁷ M → 7.21 | 10⁻⁸ M → 7.02.',
      ],
    },
    {
      id: 'mod-8-5-2',
      code: '5.2',
      title: 'Ostwald’s Dilution Law ($K_a = \\frac{C\\alpha^2}{1-\\alpha}$), $5\\%$ Validity & $K_a K_b = K_w$',
      shortTitle: 'Ostwald Law & Ka Kb = Kw',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Weak monoprotic acid $\\ce{HA}$ ionizes partially via **$K_a = \\frac{C\\alpha^2}{1-\\alpha}$**: diluting water pushes dissociation upward ($\\alpha \\propto 1/\\sqrt{C}$ when $\\alpha \\le 5\\%$), while **any conjugate acid–base pair ($\\ce{HA}/\\ce{A-}$) satisfies $K_a(\\ce{HA}) \\cdot K_b(\\ce{A-}) = K_w$**!',
      formulas: [
        {
          id: 'f-8-5-2',
          title: 'Weak Acid pH Shortcut, Exact Quadratic & Conjugate Relation',
          latex: '\\alpha = \\sqrt{\\frac{K_a}{C}}, \\quad [\\text{H}^+]_{\\text{approx}} = \\sqrt{K_a C}, \\quad [\\text{H}^+]_{\\text{exact}} = \\frac{-K_a + \\sqrt{K_a^2 + 4K_a C}}{2}, \\quad \\text{p}K_a + \\text{p}K_b = \\text{p}K_w = 14',
          symbols: 'Approximation $\\alpha = \\sqrt{K_a/C}$ holds cleanly ONLY when **$\\alpha \\le 0.05$ ($C \\ge 400 K_a$)**; otherwise MUST solve exact quadratic!',
          condition: 'Example: $0.01\\text{ M HF}$ ($K_a = 6.8\\times 10^{-4}$): $\\sqrt{K_a/C} = 26\\% \\gg 5\\% \\implies$ quadratic is MANDATORY!',
        },
      ],
      rapidSummary: [
        'As weak electrolyte dilutes (C ↓), α increases monotonically toward 1 (while [H⁺] drops!).',
        'For any conjugate acid–base pair: Ka · Kb = Kw (pKa + pKb = 14 at 25 °C).',
      ],
    },
    {
      id: 'mod-8-5-3',
      code: '5.3',
      title: 'Polyprotic Acids ($K_{a1} \\gg K_{a2} \\gg K_{a3}$) & Speciation Balance',
      shortTitle: 'Polyprotic & Speciation',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Polyprotic acids shed protons sequentially with steeply falling constants (**$K_{a1} \\gg K_{a2}$** by $10^4\\text{–}10^5\\times$ due to electrostatic penalty pulling $\\text{H}^+$ off a negative monoanion!): **$\\text{pH}$ is fixed almost entirely by $K_{a1}$**, while **$[\\text{A}^{2-}] \\approx K_{a2}$** independently of $C$!',
      keyPoints: [
        {
          id: 'kp-8-5-3a',
          text: '**$\\ce{H2S}$ & Diprotic Shortcut ($\\ce{H2S <=> H+ + HS-} \\implies [\\text{S}^{2-}] \\approx K_{a2}$):** Writing $[\\text{H}^+] \\approx [\\text{HS}^-]$ from Step 1 immediately cancels in $K_{a2} = \\frac{[\\text{H}^+][\\text{S}^{2-}]}{[\\text{HS}^-]} \\implies \\mathbf{[\\text{S}^{2-}] = K_{a2}}$ unless extra strong acid $\\ce{HCl}$ shifts it ($[\\text{S}^{2-}] = K_{a1}K_{a2}[\\text{H}_2\\text{S}]/[\\text{H}^+]^2$)!',
        },
        {
          id: 'kp-8-5-3b',
          text: '**$\\ce{H2SO4}$ Exception Trap:** First ionization is **strong** ($K_{a1} \\to \\infty$), yet second step ($\\ce{HSO4- <=> H+ + SO4^{2-}}$, $K_{a2} = 1.2\\times 10^{-2}$) is moderately weak — so $[\\text{H}^+]$ of $0.1\\text{ M H}_2\\text{SO}_4$ is **$0.11\\text{ M}$**, NOT simply $0.20\\text{ M}$!',
        },
      ],
      rapidSummary: [
        'For weak diprotic H₂A (Ka1 ≫ Ka2): [H⁺] and pH follow Step 1 ONLY, while [A²⁻] ≈ Ka2 cleanly!',
        'Dilute 0.1 M H₂SO₄ does NOT yield 0.20 M H⁺ because HSO₄⁻ (Ka2 = 0.012) dissociates only ~10% at 0.1 M H⁺!',
      ],
    },
    {
      id: 'mod-8-5-4',
      code: '5.4',
      title: 'Common-Ion Suppression & Mixing Strong/Weak Acid–Base Recipes',
      shortTitle: 'Common-Ion & Acid Mixtures',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Adding strong electrolyte sharing a common ion (e.g. **$\\ce{CH3COONa}$ or $\\ce{HCl}$ into $\\ce{CH3COOH}$**, OR **$\\ce{NH4Cl}$ into $\\ce{NH4OH}$**) drives equilibrium backward cleanly via Le Chatelier, cutting weak dissociation $\\alpha$ dramatically ($[\\text{H}^+]_{\\text{common}} \\approx K_a C_{\\text{acid}} / C_{\\text{salt}}$).',
      keyPoints: [
        {
          id: 'kp-8-5-4a',
          text: '**Two Weak Acids Mixed ($\\ce{HA1 + HA2}$):** Coupled proton balance gives **$[\\text{H}^+] = \\sqrt{K_{a1}C_1 + K_{a2}C_2}$** (assuming $\\alpha \\ll 1$), immediately showing stronger acid dominates unless $C_2 \\gg C_1$!',
        },
      ],
      rapidSummary: [
        'H⁺ from HCl suppresses CH₃COOH dissociation completely → [CH₃COO⁻] = Ka C_HA / [H⁺].',
        'Strong Acid + Strong Base mix: compute net excess moles |n(H⁺) − n(OH⁻)| divided by TOTAL mixed volume (V₁ + V₂)!',
      ],
    },
    {
      id: 'mod-8-5-5',
      code: '5.5',
      title: 'Salt Hydrolysis Taxonomy: SASB, WASB, SAWB & Concentration-Free WAWB',
      shortTitle: 'Salt Hydrolysis (4 Classes)',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Only **ions derived from WEAK acids/bases** undergo reversible **hydrolysis** with water ($K_h$): **SASB stays neutral ($7$)**, **WASB gives basic solution ($>7$)**, **SAWB gives acidic ($<7$)**, and **WAWB ($\\ce{CH3COONH4}$, $\\ce{NH4CN}$) has $\\text{pH}$ strictly independent of concentration $C$**!',
      diagrams: ['salt-hydrolysis-four-classes'],
      interactiveTool: 'salt-hydrolysis-studio',
      tables: [
        {
          title: 'Exact Salt Hydrolysis Formulas ($25^\\circ\\text{C}$, $\\text{p}K_w = 14$)',
          headers: ['Salt Class & Example', '$K_h$ Formula', 'Degree $h_f$ (Approx)', 'Solution $\\text{pH}$ Formula ($h_f \\ll 1$)'],
          rows: [
            { cells: ['**SASB** ($\\ce{NaCl, KNO3}$)', 'None', '$0$', '$\\text{pH} = \\frac{1}{2}\\text{p}K_w = 7.00$'] },
            { cells: ['**WASB** ($\\ce{CH3COONa, KCN}$)', '$K_h = \\frac{K_w}{K_a}$', '$\\sqrt{\\frac{K_h}{C}}$', '$\\text{pH} = \\frac{1}{2}(\\text{p}K_w + \\text{p}K_a + \\log_{10} C)$ ($>7$)'] },
            { cells: ['**SAWB** ($\\ce{NH4Cl, CuSO4}$)', '$K_h = \\frac{K_w}{K_b}$', '$\\sqrt{\\frac{K_h}{C}}$', '$\\text{pH} = \\frac{1}{2}(\\text{p}K_w - \\text{p}K_b - \\log_{10} C)$ ($<7$)'] },
            { cells: ['**WAWB** ($\\ce{CH3COONH4, NH4CN}$)', '$K_h = \\frac{K_w}{K_a K_b}$', '$\\sqrt{K_h}$ (indep. $C$)', '$\\text{pH} = \\frac{1}{2}(\\text{p}K_w + \\text{p}K_a - \\text{p}K_b)$ (**INDEP. of $C$!**)'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-8-5-5',
          title: 'Computing Hydrolysis pH of $0.05\\text{ M }\\ce{NH4CN}$ (WAWB with Unequal $K_a, K_b$)',
          prompt:
            'Determine the $\\text{pH}$ of $0.05\\text{ M }\\ce{NH4CN(aq)}$ at $25^\\circ\\text{C}$ given $\\text{p}K_a(\\ce{HCN}) = 9.31$ and $\\text{p}K_b(\\ce{NH3}) = 4.74$.',
          steps: [
            'Identify salt origin cleanly: $\\ce{NH4+}$ comes from weak base $\\ce{NH3}$, $\\ce{CN-}$ comes from weak acid $\\ce{HCN}$ $\\implies$ **WAWB**!',
            'Since $h_f = \\sqrt{K_w/(K_a K_b)}$ cancels $C$ cleanly, $\\text{pH}$ does NOT depend on $0.05\\text{ M}$: apply $\\text{pH} = \\frac{1}{2}(\\text{p}K_w + \\text{p}K_a - \\text{p}K_b)$.',
            '$\\text{pH} = \\frac{1}{2}(14.00 + 9.31 - 4.74) = \\frac{18.57}{2} = \\mathbf{9.285}$ (strictly **basic** because $\\ce{HCN}$ is far weaker than $\\ce{NH3}$, so $\\ce{CN-}$ hydrolyses faster!).',
          ],
          finalAnswerLatex: '\\text{pH}(\\ce{NH4CN}) = 9.29 \\quad (\\text{independent of } C!)',
          takeaway: 'For WAWB salts: if $K_a > K_b$ ($\\text{p}K_a < \\text{p}K_b$) $\\implies$ acidic; if $K_b > K_a$ $\\implies$ basic; if equal ($\\ce{CH3COONH4}$) $\\implies$ neutral $7.00$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Remember: Weak-acid anion A⁻ hydrolyses to yield OH⁻ (BASIC); Weak-base cation BH⁺ hydrolyses to yield H₃O⁺ (ACIDIC)!',
        'WAWB pH = ½(pKw + pKa − pKb) is totally independent of dilution concentration C!',
      ],
    },
    {
      id: 'mod-8-5-6',
      code: '5.6',
      title: 'Amphiprotic Salts ($\\frac{\\text{p}K_{a1}+\\text{p}K_{a2}}{2}$) & Acidic Hydrated Metal Cations ($\\ce{Al^{3+}, Fe^{3+}}$)',
      shortTitle: 'Amphiprotic & Metal Aqua Acid',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Amphiprotic anions like **$\\ce{HCO3-}$ or $\\ce{H2PO4-}$** simultaneously donate and accept protons ($\\text{pH} \\approx \\frac{1}{2}(\\text{p}K_{a1}+\\text{p}K_{a2})$), while high charge-density metal aqua complexes (**$[\\ce{Al(H2O)6}]^{3+}$, $[\\ce{Fe(H2O)6}]^{3+}$**) polarize coordinated $\\ce{O-H}$ bonds to act as strong aqueous Brønsted acids!',
      traps: [
        {
          id: 't-8-5-6',
          trap: 'Calling $\\ce{AlCl3(aq)}$ or $\\ce{FeCl3(aq)}$ neutral simply because $\\text{Al}^{3+}$ isn’t an organic base cation like $\\ce{NH4+}$.',
          correction: 'Compact trivalent cations polarize water strongly: **$[\\ce{Al(H2O)6}]^{3+} + \\ce{H2O} \\rightleftharpoons [\\ce{Al(H2O)5(OH)}]^{2+} + \\ce{H3O+}$** ($\\text{p}K_a \\approx 5.0$, nearly as acidic as acetic acid!), turning $\\ce{AlCl3(aq)}$ sharply acidic!',
        },
      ],
      rapidSummary: [
        'Amphiprotic salt pH ≈ ½(pKa1 + pKa2): e.g. NaHCO₃ (pKa1=6.37, pKa2=10.33) gives pH ≈ 8.35 (basic); NaHSO₄ strongly acidic!',
        'High-charge/small-radius aqua ions [Al(H₂O)₆]³⁺, [Fe(H₂O)₆]³⁺, [Be(H₂O)₄]²⁺ hydrolyse to yield acidic solutions (unlike Na⁺/Ca²⁺).',
      ],
    },
  ],
  masterSummary: [
    'Ultra-dilute strong acids/bases solve charge balance [H⁺]² − C[H⁺] − Kw = 0 cleanly (10⁻⁸ M HCl gives pH 6.98 < 7).',
    'Ostwald law: α = √(Ka/C) valid strictly for α ≤ 5%; otherwise use quadratic formula or conjugate Ka Kb = Kw.',
    'Salt hydrolysis: WASB basic (+log C), SAWB acidic (−log C), WAWB ½(pKw+pKa−pKb) indep. C, Amphiprotic ½(pKa1+pKa2).',
  ],
  revisionChecklist: [
    'Never quote pH = 8 for 10⁻⁸ M HCl; apply exact charge balance immediately.',
    'Check the 5% criterion (C ≥ 400 Ka) before skipping the quadratic term in weak acids/bases.',
    'Classify any salt into SASB / WASB / SAWB / WAWB / Amphiprotic in under 5 seconds.',
  ],
};
