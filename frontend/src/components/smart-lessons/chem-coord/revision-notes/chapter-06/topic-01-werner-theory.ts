import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_WERNER: ChemTopicData = {
  id: 'ch6-topic-01',
  number: 1,
  title: "Werner's Theory of Coordination Compounds",
  shortTitle: "Werner's Theory",
  priority: 'Very High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '4 Modules (1.1–1.4)',
  syllabusCoverage: [
    'Contrast between double salts (Carnallite, Mohr’s salt, Potash alum) & coordination complexes',
    'Werner’s two-valency postulates: ionizable primary vs directional secondary valency',
    'CoCl₃·nNH₃ and PtCl₄·nNH₃ AgNO₃ precipitation, total ion count & molar conductivity proofs',
    'Geometric predictions (octahedral vs square planar vs tetrahedral) & Werner’s classical limitations',
  ],
  overviewSummary:
    "Explains Alfred Werner's Nobel-prize framework distinguishing ionizable ionic oxidation valency from non-ionizable directional coordination bonds, verified experimentally via AgCl precipitation and electrolytic conductivity.",
  modules: [
    {
      id: 'mod-6-1-1',
      code: '1.1',
      title: 'Double Salts vs Coordination Compounds: Lattice Collapse vs Sphere Retention',
      shortTitle: 'Double Salts vs Complexes',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Both double salts and coordination compounds arise from stoichiometric combinations of stable salts, yet **double salts dissociate COMPLETELY** into simple ions in water whereas **coordination compounds retain their discrete $[ML_n]$ complex ion intact**.',
      tables: [
        {
          title: 'Key Differences Between Double Salts and Coordination Complexes',
          headers: ['Property', 'Double Salt (e.g., Mohr’s Salt, Potash Alum)', 'Coordination Compound (e.g., $\\ce{K4[Fe(CN)6]}$)'],
          rows: [
            { cells: ['Identity in Solid State', 'Crystalline stoichiometric mixture', 'Discrete complex ion bracketed $[\\dots]$'] },
            { cells: ['Identity in Water', '**Completely loses identity** into simple constituent ions', '**Retains complex ion** ($[\\ce{Fe(CN)6}]^{4-}$ stays intact!)'] },
            { cells: ['Simple Ion Tests', 'Tests positive for **every** constituent ion ($\\text{Fe}^{2+}, \\text{NH}_4^+, \\text{SO}_4^{2-}$)', 'FAILS simple $\\ce{Fe^2+}$ or $\\ce{CN-}$ test!'] },
            { cells: ['Examples', 'Carnallite ($\\ce{KCl.MgCl2.6H2O}$), Potash Alum, Mohr’s salt', '$\\ce{K4[Fe(CN)6]}$, $[\\ce{Cu(NH3)4}]\\ce{SO4}$, $[\\ce{Co(NH3)6}]\\ce{Cl3}$'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-6-1-1',
          trap: 'Assuming $\\ce{K4[Fe(CN)6]}$ gives a positive cyanide test with $\\ce{AgNO3}$ or an $\\ce{Fe^2+}$ test with ferricyanide.',
          correction: 'The strong inner $\\text{Fe–C}$ bonds hold $[\\ce{Fe(CN)6}]^{4-}$ intact in aqueous solution — releasing ONLY $\\text{K}^+$ and $[\\ce{Fe(CN)6}]^{4-}$ (5 total ions, zero free $\\text{Fe}^{2+}$ or $\\text{CN}^-$)!',
        },
      ],
      rapidSummary: [
        'Double salts dissociate completely into simple ions in water; complex entities [ML_n] remain intact.',
        'K₄[Fe(CN)₆] (5 ions) gives ZERO free Fe²⁺ or CN⁻ tests; Carnallite gives K⁺, Mg²⁺, and Cl⁻ freely.',
      ],
    },
    {
      id: 'mod-6-1-2',
      code: '1.2',
      title: "Werner's Four Postulates: Primary (1°) vs Secondary (2°) Valencies",
      shortTitle: '1° vs 2° Valency',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Werner postulated that metals in coordination complexes possess **two distinct linkages**: an **ionizable, non-directional Primary ($1^\\circ$) Valency** equal to oxidation state, and a **non-ionizable, directional Secondary ($2^\\circ$) Valency** fixed as the metal’s **Coordination Number (CN)**.',
      diagrams: ['werner-primary-secondary'],
      tables: [
        {
          title: 'Primary (1°) vs Secondary (2°) Valency Comparison',
          headers: ['Feature', 'Primary Valency ($1^\\circ$)', 'Secondary Valency ($2^\\circ$)'],
          rows: [
            { cells: ['Modern Equivalent', '**Oxidation State** of central metal', '**Coordination Number (CN)** of central metal'] },
            { cells: ['Ionizability', '**Ionizable** (dissociates in aqueous solution)', '**Non-ionizable** (fixed inside $[\\dots]$ sphere)'] },
            { cells: ['Satisfied By', '**Negative ions only** (anions)', 'Neutral molecules OR negative ions (rarely cations)'] },
            { cells: ['Directional Nature', '**Non-directional** (electrostatic)', '**Directional** $\\implies$ dictates 3D **geometry** ($O_h, T_d, D_{4h}$)'] },
            { cells: ['Werner Representation', 'Dotted / dashed line (----)', 'Solid thick line (───)'] },
          ],
        },
      ],
      keyPoints: [
        {
          id: 'kp-6-1-2a',
          text: '**Dual-Role Ligands Inside brackets:** In $[\\ce{Co(NH3)5Cl}]\\ce{Cl2}$, the single coordinated $\\ce{Cl-}$ ligand inside the bracket simultaneously satisfies **one primary valency** (charge balance of Co $+3$) AND **one secondary valency** (part of octahedral CN = $6$), so only TWO outer $\\ce{Cl-}$ remain free!',
        },
      ],
      rapidSummary: [
        '1° Valency = Oxidation state (ionizable, satisfied strictly by anions, non-directional).',
        '2° Valency = Coordination Number (non-ionizable, neutral or anionic ligands, directional → stereochemistry).',
      ],
    },
    {
      id: 'mod-6-1-3',
      code: '1.3',
      title: '$\\ce{CoCl3\\cdot nNH3}$ & $\\ce{PtCl4\\cdot nNH3}$ AgCl Precipitation & Conductivity Proofs',
      shortTitle: 'AgNO₃ & Conductivity Lab',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Reacting excess aqueous $\\ce{AgNO3}$ precipitates **ONLY outer counter-ion halides** outside the coordination brackets, directly counting the remaining primary-only anions and total dissolved ion count per formula unit.',
      interactiveTool: 'werner-agcl-lab',
      workedExamples: [
        {
          id: 'ex-6-1-3',
          title: 'Deducing Formula & Conductivity Order for $\\ce{PtCl4\\cdot 2NH3}$, $\\ce{CoCl3\\cdot 5NH3}$, $\\ce{PdCl2\\cdot 4NH3}$',
          prompt:
            '1 mole of $\\ce{CoCl3\\cdot 4NH3}$ precipitates $1\\text{ mol}$ $\\ce{AgCl}$, and $\\ce{PtCl4\\cdot 2HCl}$ gives $2\\text{ H}^+$ ions ($2$ total $\\text{H}^+$ + $1$ hexachlorido anion). Deduce exact Werner formulations and compare molar conductivity.',
          steps: [
            '$\\ce{Co(III)}$ has CN = $6$: 4 $\\ce{NH3}$ + 2 $\\ce{Cl-}$ enter the sphere ($1$ $\\ce{Cl-}$ remains external) $\\implies [\\ce{Co(NH3)4Cl2}]\\ce{Cl}$ ($2$ ions in water $\\implies 1:1$ electrolyte).',
            'Similarly across Cobalt(III): $[\\ce{Co(NH3)6}]\\ce{Cl3}$ ($4$ ions, $3\\,\\ce{AgCl}$) $>$ $[\\ce{Co(NH3)5Cl}]\\ce{Cl2}$ ($3$ ions, $2\\,\\ce{AgCl}$) $>$ $[\\ce{Co(NH3)4Cl2}]\\ce{Cl}$ ($2$ ions, $1\\,\\ce{AgCl}$) $>$ $[\\ce{Co(NH3)3Cl3}]$ ($1$ non-electrolyte, $0\\,\\ce{AgCl}$).',
            '$\\ce{Pt(IV)}$ prefers CN = $6$: $\\ce{PtCl4\\cdot 2HCl}$ forms $\\ce{H2[PtCl6]}$ ($3$ ions total, $0\\,\\ce{AgCl}$ precipitated!).',
          ],
          finalAnswerLatex: '[\\ce{Co(NH3)6}]\\ce{Cl3} > [\\ce{Co(NH3)5Cl}]\\ce{Cl2} > [\\ce{Co(NH3)4Cl2}]\\ce{Cl} > [\\ce{Co(NH3)3Cl3}]',
          takeaway: 'Notice the rapid ionic-van’t-Hoff link: total ions $i = (1 + \\text{counter-ions})$, so freezing-point depression $\\Delta T_f$ and molar conductance $\\Lambda_m$ track $(1 + \\text{AgCl moles})$ linearly!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-6-1-3',
          trap: 'Assuming $\\ce{PdCl2\\cdot 4NH3}$ or $\\ce{PtCl2\\cdot 2NH3}$ has CN = 6 like Co(III).',
          correction: '$\\ce{Pd(II)}$ and $\\ce{Pt(II)}$ ($d^8$) take **CN = 4 (Square Planar)**! Hence $[\\ce{Pd(NH3)4}]\\ce{Cl2}$ gives **$2\\text{ mol AgCl}$**, while $[\\ce{Pt(NH3)2Cl2}]$ is neutral (**$0\\text{ mol AgCl}$**)!',
        },
      ],
      rapidSummary: [
        'AgCl moles precipitated with excess AgNO₃ = number of Cl⁻ counter-ions OUTSIDE the [ ... ] brackets.',
        'Watch CN preference traps: Co³⁺/Cr³⁺/Fe³⁺/Pt⁴⁺ use CN=6, whereas Pt²⁺/Pd²⁺/Ni²⁺ use CN=4!',
      ],
    },
    {
      id: 'mod-6-1-4',
      code: '1.4',
      title: "Werner's Stereochemical Prediction Proof & Historical Limitations",
      shortTitle: 'Geometry & Limits',
      priority: 'Core',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'By counting exact isolated isomers for $MA_4B_2$ ($2$ isomers, vs $3$ for hexagonal planar or Trigonal Prism!), Werner proved **CN = 6 adopts strictly Octahedral geometry** — though his classical valence postulates failed to explain colour, magnetism, or high/low spin choices.',
      keyPoints: [
        {
          id: 'kp-6-1-4a',
          text: '**Isomer-Count Geometric Proof for $MA_4B_2$:** A flat hexagon or trigonal prism would generate **3** distinct $MA_4B_2$ isomers (`1,2`, `1,3`, `1,4`), whereas experiment repeatedly isolated ONLY **2** (*cis* $90^\\circ$ and *trans* $180^\\circ$) — uniquely confirming the **regular octahedron**!',
        },
        {
          id: 'kp-6-1-4b',
          text: '**Three Gaps Motivating Modern Theory:** Werner could not explain (1) why ONLY certain transition ions form strong complexes, (2) directional orbital nature of secondary bonds, or (3) magnetic ($\\mu$) and visible colour shifts across complexes.',
        },
      ],
      rapidSummary: [
        'Isolation of strictly 2 isomers (never 3!) for [Co(NH₃)₄Cl₂]⁺ proved CN = 6 is octahedral.',
        'Modern VBT and CFT resolved why complexes show distinct colours, magnetic moments, and spin states.',
      ],
    },
  ],
  masterSummary: [
    'Double salts ionize completely in solution; coordination complexes keep [ML_n] intact.',
    '1° valency = oxidation state (ionizable); 2° valency = fixed CN (directional, non-ionizable).',
    'Moles of AgCl precipitated with AgNO₃ count ONLY external halide counter-ions outside [ ... ].',
  ],
  revisionChecklist: [
    'Predict AgCl precipitates, total ion count i, and relative molar conductance across CoCl₃·nNH₃ and CrCl₃·nH₂O series.',
    'Distinguish Co³⁺/Pt⁴⁺ (CN=6) vs Pt²⁺/Pd²⁺ (CN=4) when writing Werner formulas from empirical salts.',
    'Explain how counting 2 vs 3 isomers of MA₄B₂ proved octahedral symmetry.',
  ],
};
