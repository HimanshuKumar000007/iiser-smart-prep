import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_SOLUBILITY_KSP: ChemTopicData = {
  id: 'ch8-topic-07',
  number: 7,
  title: 'Solubility Equilibria of Sparingly Soluble Salts',
  shortTitle: 'Solubility & K_sp',
  priority: 'Very High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '5 Modules (7.1–7.5)',
  syllabusCoverage: [
    'Solubility Product Constant K_sp & General Stoichiometry Relation K_sp = m^m n^n s^(m+n)',
    'The K_sp vs Molar Solubility Paradox Across Different Stoichiometries (AgCl vs Ag₂CrO₄)',
    'Common-Ion Solubility Suppression & Exact Quadratic vs Approximate s = K_sp / C^n',
    'Ionic Product Q_sp vs K_sp Precipitation Test After Mixing Dilution & Precipitate Yield',
    'pH-Controlled Solubility (F⁻, CO₃²⁻) & Selective Metal Ion Precipitation (H₂S Groups)',
  ],
  overviewSummary:
    'Completes ionic equilibrium by tying heterogeneous salt dissolution K_sp to stoichiometric molar solubility, common-ion suppression, mixing dilution checks for Q_sp precipitation, and pH-tuned selective cation separation.',
  modules: [
    {
      id: 'mod-8-7-1',
      code: '7.1',
      title: 'Solubility Product ($K_{sp}$) & General Stoichiometric Formula ($m^m n^n s^{m+n}$)',
      shortTitle: 'K_sp = mᵐnⁿ s^(m+n)',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For any saturated sparingly soluble salt $\\ce{A_mB_n(s) <=> m A^{n+}(aq) + n B^{m-}(aq)}$, omitting pure solid unit activity defines the temperature-only **solubility product $K_{sp} = [\\text{A}^{n+}]^m[\\text{B}^{m-}]^n = m^m n^n s^{m+n}$**, where **$s$** is pure-water **molar solubility ($\\text{mol L}^{-1}$)**.',
      diagrams: ['ksp-common-ion-precip-map'],
      interactiveTool: 'ksp-common-ion-lab',
      tables: [
        {
          title: 'Master $K_{sp}$–Molar Solubility Conversion Table',
          headers: ['Salt Type', 'Stoichiometry $(m, n)$', '$K_{sp}$ in terms of $s$', 'Molar Solubility $s$ ($\\text{mol/L}$)', 'Prototype Salts'],
          rows: [
            { cells: ['$AB$', '$1:1$', '$K_{sp} = s^2$', '$s = \\sqrt{K_{sp}}$', '$\\ce{AgCl, BaSO4, PbSO4}$'] },
            { cells: ['$AB_2$ or $A_2B$', '$1:2$ or $2:1$', '$K_{sp} = 4s^3$', '$s = (K_{sp}/4)^{1/3}$', '$\\ce{CaF2, PbCl2, Ag2CrO4}$'] },
            { cells: ['$AB_3$ or $A_3B$', '$1:3$ or $3:1$', '$K_{sp} = 27s^4$', '$s = (K_{sp}/27)^{1/4}$', '$\\ce{Fe(OH)3, Al(OH)3, Cr(OH)3}$'] },
            { cells: ['$A_2B_3$ or $A_3B_2$', '$2:3$ or $3:2$', '$K_{sp} = 108s^5$', '$s = (K_{sp}/108)^{1/5}$', '$\\ce{Ca3(PO4)2, Bi2S3}$'] },
          ],
        },
      ],
      rapidSummary: [
        'For m:n salt AmBn, pure-water K_sp ALWAYS equals m^m n^n s^(m+n) (watch factor 4s³ for 1:2/2:1, 27s⁴ for 1:3, 108s⁵ for 2:3!).',
        'Solubility in g/L = Molar Solubility s (mol/L) × Molar Mass M (g/mol).',
      ],
    },
    {
      id: 'mod-8-7-2',
      code: '7.2',
      title: 'The $K_{sp}$ Ordering Paradox Across Unmatched Stoichiometries',
      shortTitle: 'K_sp Paradox (AgCl vs Ag₂CrO₄)',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Directly comparing numerical $K_{sp}$ magnitudes predicts molar solubility **ONLY for salts of identical stoichiometry** ($1:1$ vs $1:1$): across unequal formulas, **$s$ MUST be computed individually** — so **$\\ce{Ag2CrO4}$ ($K_{sp} = 1.1\\times 10^{-12}$)** is **5× MORE soluble** in water than **$\\ce{AgCl}$ ($K_{sp} = 1.8\\times 10^{-10}$)**!',
      traps: [
        {
          id: 't-8-7-2',
          trap: 'Ranking $\\ce{AgCl}$ ($K_{sp} = 1.8\\times 10^{-10}$) as more soluble than $\\ce{Ag2CrO4}$ ($K_{sp} = 1.1\\times 10^{-12}$) simply because $10^{-10} > 10^{-12}$.',
          correction: '$s(\\ce{AgCl}) = \\sqrt{1.8\\times 10^{-10}} = \\mathbf{1.34 \\times 10^{-5}\\text{ M}}$, whereas $s(\\ce{Ag2CrO4}) = (1.1\\times 10^{-12}/4)^{1/3} = \\mathbf{6.50 \\times 10^{-5}\\text{ M}}$! Always extract **$s$**, NEVER compare $K_{sp}$ across different exponents!',
        },
      ],
      rapidSummary: [
        'Molar solubility ranking rule: Same stoichiometry → compare Ksp directly; Different stoichiometry → calculate s explicitly!',
      ],
    },
    {
      id: 'mod-8-7-3',
      code: '7.3',
      title: 'Common-Ion Suppression on Salt Solubility & Simultaneous Solubility ($\\ce{AgCl+AgBr}$)',
      shortTitle: 'Common-Ion & Co-Dissolution',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Dissolving $\\ce{A_mB_n}$ in a solution already containing external common ion $C\\text{ M }\\ce{B^{m-}}$ compresses solubility drastically via Le Chatelier (**$K_{sp} = (ms)^m(C + ns)^n \\approx (ms)^m C^n$ when $ns \\ll C$**) — **without altering $K_{sp}(T)$**!',
      workedExamples: [
        {
          id: 'ex-8-7-3',
          title: 'Comparing Solubility of $\\ce{CaF2}$ ($K_{sp} = 3.9\\times 10^{-11}$) in Pure Water vs $0.10\\text{ M NaF}$',
          prompt:
            'Calculate molar solubility $s$ of $\\ce{CaF2}$ ($K_{sp} = 3.9\\times 10^{-11}$) in (a) pure water and (b) $0.10\\text{ M NaF}$ aqueous solution.',
          steps: [
            '(a) Pure water ($1:2$ salt $\\implies 4s^3$): $s_0 = \\left(\\frac{3.9\\times 10^{-11}}{4}\\right)^{1/3} = (9.75\\times 10^{-12})^{1/3} = \\mathbf{2.14 \\times 10^{-4}\\text{ M}}$.',
            '(b) In $0.10\\text{ M NaF}$, total $[\\text{F}^-] = 0.10 + 2s \\approx 0.10\\text{ M}$ (since $s \\ll 0.10$).',
            '$K_{sp} = s(0.10)^2 \\implies s = \\frac{3.9\\times 10^{-11}}{0.01} = \\mathbf{3.9 \\times 10^{-9}\\text{ M}}$ — suppressed **$55,000$-fold**!',
          ],
          finalAnswerLatex: 's_{\\text{water}} = 2.14 \\times 10^{-4}\\text{ M}, \\qquad s_{0.1\\text{ M NaF}} = 3.9 \\times 10^{-9}\\text{ M}',
          takeaway: 'Notice how **salting out** uses saturated NaCl / HCl gas to push common-ion crystallization cleanly (even purifying NaCl)!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Simultaneous solubility trap (e.g. AgCl + AgBr in same vessel): total [Ag⁺] = s₁ + s₂ enters BOTH K_sp1 = (s₁+s₂)s₁ and K_sp2 = (s₁+s₂)s₂!',
      ],
    },
    {
      id: 'mod-8-7-4',
      code: '7.4',
      title: 'Ionic Product ($Q_{sp}$) vs $K_{sp}$, Mixing Dilution Trap & Precipitate Yield',
      shortTitle: 'Q_sp vs K_sp & Mixing',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Upon mixing two salt solutions, you MUST compute **diluted post-mixing ion concentrations ($C_i V_i / V_{\\text{total}}$)** FIRST before testing **ionic product $Q_{sp}$**: precipitation begins strictly when **$Q_{sp} > K_{sp}$** and stops when leftover dissolved product equals **$K_{sp}$**!',
      interactiveTool: 'precipitation-qsp-selective-lab',
      formulas: [
        {
          id: 'f-8-7-4',
          title: 'Post-Mixing Dilution & Precipitation Threshold Criterion',
          latex: '[\\text{A}^{n+}]_{\\text{mix}} = \\frac{C_A V_A}{V_A + V_B}, \\qquad Q_{sp} = [\\text{A}^{n+}]_{\\text{mix}}^m [\\text{B}^{m-}]_{\\text{mix}}^n \\;\\begin{cases} > K_{sp} & \\implies \\text{Precipitate forms!} \\\\ = K_{sp} & \\implies \\text{Saturated (no net ppt)} \\\\ < K_{sp} & \\implies \\text{Unsaturated (no ppt)} \\end{cases}',
          symbols: 'Careful on **equal-volume mixing ($V_A = V_B$)**: BOTH ion concentrations **halve ($\\div 2$)** before squaring or multiplying, dropping initial product $4\\times$ for $AB$ or $8\\times$ for $AB_2$!',
        },
      ],
      rapidSummary: [
        'NEVER insert pre-mix beaker molarities straight into Qsp without dividing by total mixed volume (V₁ + V₂)!',
      ],
    },
    {
      id: 'mod-8-7-5',
      code: '7.5',
      title: 'pH-Driven Salt Dissolution & Qualitative Group Selective Precipitation ($\\ce{H2S/NH4OH}$)',
      shortTitle: 'pH & Selective Precipitation',
      priority: 'High',
      estimatedMinutes: 7,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Salts carrying **basic anions of weak acids ($\\ce{F-, CO3^{2-}, C2O4^{2-}, S^{2-}, OH-, CN-}$)** dissolve far MORE in acidic medium ($\\text{H}^+$ captures anion via Le Chatelier), while tuning **$[\\text{H}^+]$ in $\\ce{H2S}$ or $\\ce{NH4Cl}$ in $\\ce{NH4OH}$ controls $[\\text{S}^{2-}]$ or $[\\text{OH}^-]$ for selective Group cation separation**!',
      keyPoints: [
        {
          id: 'kp-8-7-5a',
          text: '**Why Acid Dissolves $\\ce{CaF2}$ / $\\ce{CaC2O4}$ yet NOT $\\ce{AgCl}$ / $\\ce{BaSO4}$:** Because $\\ce{HF}$ is a weak acid, $\\text{H}^+$ locks $\\text{F}^- \\to \\ce{HF}$, pulling $\\ce{CaF2}$ forward; conversely $\\text{Cl}^-$ and $\\text{SO}_4^{2-}$ are negligible bases from strong acids $\\ce{HCl}/\\ce{H2SO4}$, leaving $\\ce{AgCl}$ and $\\ce{BaSO4}$ pH-insensitive!',
        },
        {
          id: 'kp-8-7-5b',
          text: '**Group II vs Group IV Cation Separation ($\\ce{H2S}$):** Bubbling $\\ce{H2S}$ in **$0.3\\text{ M HCl}$** suppresses $[\\text{S}^{2-}] = K_{a1}K_{a2}[\\ce{H2S}]/[\\text{H}^+]^2$ ultra-low — exceeding tiny $K_{sp}$ of **Group II ($\\ce{CuS, PbS, CdS}$)** while keeping **Group IV ($\\ce{ZnS, NiS, MnS}$)** unprecipitated until adding alkaline $\\ce{NH4OH}$!',
        },
      ],
      rapidSummary: [
        'Acid enhances solubility of weak-acid salts (CaF₂, CaCO₃, Ag₃PO₄, FeS), NOT strong-acid salts (AgCl, AgBr, BaSO₄).',
        'Group III (NH₄Cl + NH₄OH) suppresses [OH⁻] via NH₄⁺ common-ion so ONLY Fe³⁺/Al³⁺/Cr³⁺ precipitate cleanly without Mg(OH)₂!',
      ],
    },
  ],
  masterSummary: [
    'Use Ksp = m^m n^n s^(m+n) cleanly (s², 4s³, 27s⁴, 108s⁵); NEVER compare Ksp magnitudes across unmatched stoichiometries.',
    'Always recompute diluted ion molarities (Ci Vi / V_tot) before evaluating Qsp > Ksp precipitation tests.',
    'Acid dissolves salts of weak-acid anions (F⁻, S²⁻, CO₃²⁻, OH⁻), while common-ion HCl+H₂S / NH₄Cl+NH₄OH drives qualitative group separations.',
  ],
  revisionChecklist: [
    'Verify why Ag₂CrO₄ (Ksp = 1.1×10⁻¹²) is 5× more soluble than AgCl (Ksp = 1.8×10⁻¹⁰).',
    'Solve equal-volume mixing Qsp problems cleanly remembering C halves on 1:1 mixing.',
    'Predict whether lowering pH dissolves BaSO₄, CaF₂, BaCO₃, AgCl, or ZnS cleanly.',
  ],
};
