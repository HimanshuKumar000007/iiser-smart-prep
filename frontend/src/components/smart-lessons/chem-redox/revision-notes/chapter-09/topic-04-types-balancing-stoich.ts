import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_TYPES_BALANCING_STOICH: ChemTopicData = {
  id: 'ch9-topic-04',
  number: 4,
  title: 'Redox Reaction Types, Balancing & n-Factor Stoichiometry',
  shortTitle: 'Types, Balancing & n_f',
  priority: 'Very High',
  estimatedMinutes: 35,
  recommendedModulesLabel: '7 Modules (4.1–4.7)',
  syllabusCoverage: [
    'Classification: Combination, Decomposition, Metal/Nonmetal Displacement & Halogens',
    'Disproportionation (Requirement: Intermediate State; Non-Disproportionating ClO₄⁻ & Fluorine Exception)',
    'Comproportionation & Classic Non-Redox Disguise Traps (CaCO₃, CrO₄²⁻ ↔ Cr₂O₇²⁻)',
    'Balancing by Oxidation Number Method (Electron-Change Matching)',
    'Balancing by Ion–Electron Half-Reaction Method (Acidic H₂O/H⁺ vs Basic OH⁻ Conversion)',
    'Reaction-Dependent n-Factor, Equivalent Mass (E = M/n_f) & Permanganate Medium Pathways',
    'Redox Titration Stoichiometry (M₁V₁n_f1 = M₂V₂n_f2), Oxalate Heating & Iodometry vs Iodimetry',
  ],
  overviewSummary:
    'Unifies reaction classification (especially disproportionation eligibility and non-redox traps), deterministic Acidic/Basic ion–electron balancing, variable n-factors across media, and IAT titration/iodometric calculations.',
  modules: [
    {
      id: 'mod-9-4-1',
      code: '4.1',
      title: 'Five Classical Redox Classes & Non-Metal Halogen Displacement Ladder',
      shortTitle: 'Reaction Classes',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Using oxidation-number tracking sorts redox processes into **Combination**, **Decomposition** (must alter ON — NOT all decompositions!), **Displacement** ($X + YZ \\to XZ + Y$), **Disproportionation**, and **Comproportionation**.',
      diagrams: ['redox-types-disproportionation'],
      keyPoints: [
        {
          id: 'kp-9-4-1a',
          text: '**Halogen Displacement Ladder ($\\ce{F2 > Cl2 > Br2 > I2}$):** Fluorine oxidizes ALL halides (and even $\\ce{H2O -> O2}$ directly!); $\\ce{Cl2}$ displaces $\\ce{Br-/I-}$; $\\ce{Br2}$ displaces **ONLY $\\ce{I-}$** — forming the basis of **layer tests** ($\\text{Br}_2$ brown, $\\text{I}_2$ violet in $\\text{CCl}_4$)!',
        },
      ],
      rapidSummary: [
        'Reactivity descending order: Metals (K > Na > Ca > Mg > Al > Zn > Fe > H > Cu > Ag); Nonmetals (F₂ > Cl₂ > Br₂ > I₂).',
      ],
    },
    {
      id: 'mod-9-4-2',
      code: '4.2',
      title: 'Disproportionation Eligibility ($\\ce{P4, S8, Cl2, Cu+, H2O2}$) & $\\ce{F2 / ClO4-}$ Exceptions',
      shortTitle: 'Disproportionation',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In **disproportionation**, an atom in an **intermediate oxidation state** acts simultaneously as oxidant and reductant ($2\\ce{H2O2}(-1) \\to 2\\ce{H2O}(-2) + \\ce{O2}(0)$; $\\ce{P4}(0) \\to \\ce{PH3}(-3) + \\ce{H2PO2-}(+1)$): species pinned at **extreme minimum or maximum states CANNOT disproportionate**!',
      interactiveTool: 'disproportionation-classifier-lab',
      traps: [
        {
          id: 't-9-4-2',
          trap: 'Expecting **$\\ce{F2}$**, **$\\ce{ClO4-}$**, or **$\\ce{MnO4-}$** to disproportionate in water/alkali.',
          correction: '1) **$\\ce{F2}$ has NO positive oxidation state ($0$ is its max!)**, so $2\\ce{F2 + 2OH- -> OF2 + 2F- + H2O}$ is redox, **NOT F₂ disproportionation**! 2) **$\\ce{ClO4-}$ ($+7$ max) and $\\ce{Cl-}$ ($-1$ min)** are stuck at endpoints — ONLY **$\\ce{ClO-, ClO2-, ClO3-}$** disproportionate! Look: thermal $\\ce{NH4NO2 -> N2 + 2H2O}$ is **comproportionation** ($-3$ & $+3 \\to 0$), NOT disproportionation!',
        },
      ],
      rapidSummary: [
        'Must check: Does ONE atom split into BOTH higher AND lower states? Must start in strictly intermediate oxidation state!',
      ],
    },
    {
      id: 'mod-9-4-3',
      code: '4.3',
      title: 'Comproportionation & Classic Non-Redox Disguise Traps ($\\ce{CaCO3}$, Chromate)',
      shortTitle: 'Non-Redox & Comproportionation',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Comproportionation** fuses two different states of one element into a single intermediate state ($\\ce{IO3- + 5I- + 6H+ -> 3I2 + 3H2O}$), while seemingly dramatic heat decompositions or colour shifts like **$\\ce{CaCO3 -> CaO + CO2}$** and **$\\ce{2CrO4^{2-} + 2H+ <=> Cr2O7^{2-} + H2O}$** involve **ZERO oxidation-state change ($\\Delta x = 0$, non-redox!)**.',
      rapidSummary: [
        'Acid–base reactions, precipitation (Ag⁺ + Cl⁻), NH₄Cl thermal split, and CrO₄²⁻ ↔ Cr₂O₇²⁻ keep every ON locked unchanged!',
      ],
    },
    {
      id: 'mod-9-4-4',
      code: '4.4',
      title: 'Balancing by Oxidation Number Method (Electron-Transfer LCM Matching)',
      shortTitle: 'Oxidation Number Balancing',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Compute per-formula oxidation number **total rise ($\\Delta_{\\text{ox}}$) and drop ($\\Delta_{\\text{red}}$)** across ALL changing atoms in that unit, cross-multiply by their **smallest integer ratio** to match $e^-$ transferred, then finish balancing remaining atoms, $\\text{H}^+/\\text{OH}^-$, and $\\ce{H2O}$!',
      rapidSummary: [
        'Crucial step: ALWAYS multiply Δ_ox by atom count per formula (e.g. Cr₂O₇²⁻ reduces TWO Cr from +6 → +3 = 6 e⁻ total, NOT 3 e⁻!).',
      ],
    },
    {
      id: 'mod-9-4-5',
      code: '4.5',
      title: 'Ion–Electron Half-Reaction Method: Acidic ($\\text{H}^+/\\ce{H2O}$) & Basic ($\\text{OH}^-$) Protocol',
      shortTitle: 'Ion–Electron Balancing',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Split into two half-reactions: (1) balance **non-H/O atoms**, (2) add **$\\ce{H2O}$** for missing oxygen, (3) add **$\\text{H}^+$** for missing hydrogen, (4) add **$e^-$** to equalize charge, (5) scale & cancel $e^-$ — and for **basic medium**, add equal **$\\text{OH}^-$** cleanly to both sides collapsing $\\text{H}^+ + \\text{OH}^- \\to \\ce{H2O}$!',
      diagrams: ['balancing-half-reaction-flow'],
      interactiveTool: 'ion-electron-balancer-lab',
      workedExamples: [
        {
          id: 'ex-9-4-5',
          title: 'Balancing Permanganate + Iodide in **Basic Medium** ($\\ce{MnO4- + I- -> MnO2 + I2}$)',
          prompt:
            'Balance $\\ce{MnO4-(aq) + I-(aq) -> MnO2(s) + I2(s)}$ rigorously in **basic aqueous medium** using half-reactions.',
          steps: [
            'Oxidation half: $2\\ce{I- -> I2 + 2e-}$ (multiplied by $3 \\implies 6\\ce{I- -> 3I2 + 6e-}$).',
            'Reduction half (acid-first route): $\\ce{MnO4- + 4H+ + 3e- -> MnO2 + 2H2O}$ (multiplied by $2 \\implies 2\\ce{MnO4- + 8H+ + 6e- -> 2MnO2 + 4H2O}$).',
            'Sum cleanly ($6e^-$ cancel): $2\\ce{MnO4- + 6I- + 8H+ -> 2MnO2 + 3I2 + 4H2O}$.',
            'Convert **Acidic $\\to$ Basic**: add **$8\\text{OH}^-$** to BOTH sides ($8\\text{H}^+ + 8\\text{OH}^- = 8\\ce{H2O}$), then cancel $4\\ce{H2O}$ $\\implies$ **$2\\ce{MnO4- + 6I- + 4H2O -> 2MnO2 + 3I2 + 8OH-}$** (Verify charge: $-2-6 = -8 = -8$)!',
          ],
          finalAnswerLatex: '\\ce{2MnO4- + 6I- + 4H2O -> 2MnO2(s) + 3I2(s) + 8OH-}',
          takeaway: 'Notice the IAT safeguard trick: balance EVERY half-reaction with $\\ce{H2O}/\\text{H}^+$ first, then neutralize $\\text{H}^+$ at the very end using $\\text{OH}^-$ — zero oxygen/charge arithmetic errors!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Acidic check: balance O with H₂O, balance H with H⁺, balance charge with e⁻; NEVER forget final total atom + net charge verification!',
      ],
    },
    {
      id: 'mod-9-4-6',
      code: '4.6',
      title: 'Reaction-Specific $n$-Factor ($n_f$), Equivalent Mass ($M/n_f$) & $\\ce{MnO4-}$ Mediums',
      shortTitle: 'n-Factor & Equivalent Mass',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A reagent’s **$n$-factor ($n_f$)** equals moles of electrons exchanged per mole reacting — making **Equivalent Mass ($E = M / n_f$)** **reaction-dependent**: $\\text{KMnO}_4$ switches cleanly across **$n_f = 5\\;(\\text{acidic }\\text{Mn}^{2+})$, $n_f = 3\\;(\\text{neutral/faint base }\\text{MnO}_2)$, and $n_f = 1\\;(\\text{strong base }\\text{MnO}_4^{2-})$**!',
      diagrams: ['redox-nfactor-titration-map'],
      interactiveTool: 'redox-titration-nfactor-lab',
      formulas: [
        {
          id: 'f-9-4-6',
          title: 'Disproportionation n-Factor & Electron-Equivalent Equivalence Law',
          latex: 'n_{f,\\text{disprop}} = \\frac{n_1 \\cdot n_2}{n_1 + n_2}, \\qquad E = \\frac{M}{n_f}, \\qquad M_1 V_1 n_{f1} = M_2 V_2 n_{f2}',
          symbols: '**Classic benchmarks:** $\\ce{K2Cr2O7} \\; n_f = 6$; **Oxalic Acid / $\\ce{C2O4^{2-}}$** ($\\to 2\\ce{CO2}$) $\\; n_f = 2$; **Mohr’s salt ($\\ce{Fe^{2+} -> Fe^{3+}}$)** $\\; n_f = 1$; **$2\\ce{S2O3^{2-} -> S4O6^{2-}}$** $\\; n_f = 1$ per thiosulfate ion!',
          condition: 'For $\\ce{3Cl2 -> 5Cl- + ClO3-}$, $n_1=2\\;(0\\to -1)$ and $n_2=10\\;(0\\to +5)$ per $\\ce{Cl2}$ $\\implies n_f(\\ce{Cl2}) = \\frac{2\\times 10}{2+10} = \\mathbf{5/3}$!',
        },
      ],
      rapidSummary: [
        'n-factor of FeC₂O₄ reacting with MnO₄⁻ adds BOTH changes: Fe(+2→+3: 1) + C₂O₄²⁻(+3→+4 ×2: 2) = 3 total!!',
      ],
    },
    {
      id: 'mod-9-4-7',
      code: '4.7',
      title: 'Redox Titration Benchmarks: $\\ce{KMnO4}$ Self-Indicator & Iodometry vs Iodimetry',
      shortTitle: 'Titrations & Iodometry',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Using **$M_1 V_1 n_{f1} = M_2 V_2 n_{f2}$** solves titrations without re-balancing huge equations: **Iodimetry** directly titrates mild reductants using standard $\\ce{I2}$ solution, whereas **Iodometry** oxidizes excess KI into liberated $\\ce{I2}$ (e.g. $2\\ce{Cu^{2+} + 4I- -> Cu2I2 + I2}$) then quantifies freed $\\ce{I2}$ using **$n_f=1$ thiosulfate ($2\\ce{S2O3^{2-} -> S4O6^{2-}}$) + starch indicator!**',
      keyPoints: [
        {
          id: 'kp-9-4-7a',
          text: '**Two NCERT Laboratory Safeguards:** (1) Why **acidify $\\text{KMnO}_4$ with dil. $\\ce{H2SO4}$ ONLY** (NEVER HCl or HNO₃)? HCl gets oxidized to $\\ce{Cl2}$ gas by $\\text{MnO}_4^-$, while $\\ce{HNO3}$ itself competes as an oxidant! (2) Starch blue complex disappears cleanly at endpoint (**Iodometry**: add starch near pale straw end-point so adsorbed $\\text{I}_2$ isn’t trapped)!',
        },
      ],
      rapidSummary: [
        'Never use HCl to acidify KMnO₄ titrations (MnO₄⁻ oxidizes Cl⁻ → Cl₂, ruining endpoint); ALWAYS use dilute H₂SO₄!',
        'K₂Cr₂O₇ has lower E° (+1.33 V vs +1.51 V MnO₄⁻), so dichromate safely tolerates HCl without oxidizing Cl⁻!',
      ],
    },
  ],
  masterSummary: [
    'Disproportionation requires an atom starting in an intermediate ON and splitting BOTH higher and lower (impossible for ClO₄⁻ max or F₂).',
    'Half-reaction protocol: balance non-H/O -> O via H₂O -> H via H⁺ -> charge via e⁻ -> neutralize H⁺ with OH⁻ if basic.',
    'Use M₁V₁n_f1 = M₂V₂n_f2 with FeC₂O₄ n_f = 3, KMnO₄ n_f = 5/3/1 by medium, and S₂O₃²⁻ n_f = 1.',
  ],
  revisionChecklist: [
    'Balance at least one reaction in basic medium (MnO₄⁻ + I⁻ or Cr(OH)₃ + IO₃⁻) using H⁺ → OH⁻ swap cleanly.',
    'Compute n_f(FeC₂O₄) = 3 and n_f(Cl₂ → Cl⁻ + ClO₃⁻) = 5/3 cleanly without error.',
    'Explain why dil. H₂SO₄ (not HCl) acidifies KMnO₄ titrations while K₂Cr₂O₇ tolerates HCl cleanly.',
  ],
};
