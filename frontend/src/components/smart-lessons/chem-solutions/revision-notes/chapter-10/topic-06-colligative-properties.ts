import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_COLLIGATIVE_PROPERTIES: ChemTopicData = {
  id: 'ch10-topic-06',
  number: 6,
  title: 'Colligative Properties and Determination of Molar Mass',
  shortTitle: 'Colligative & Molar Mass',
  priority: 'Very High',
  estimatedMinutes: 28,
  recommendedModulesLabel: '6 Modules (6.1–6.6)',
  syllabusCoverage: [
    'Nature of Colligative Properties & Chemical Potential / Entropy Origin',
    'Relative Lowering of Vapour Pressure (RLVP): Exact x₂ Form vs Dilute Limit & Molar Mass Inversion',
    'Elevation of Boiling Point (ΔT_b = K_b m) & Thermodynamic Derivation of Ebullioscopic Constant K_b',
    'Depression of Freezing Point (ΔT_f = K_f m), Cryoscopic Constant K_f, De-Icing & Antifreeze Calculations',
    'Osmosis, Osmotic Pressure (π = CRT), Hydrostatic Column Height, Isotonic/Hypertonic/Hypotonic & Reverse Osmosis',
    'Comparing All 4 Molar-Mass Determination Equations & Why Osmotic Pressure Excels for Biomolecules/Polymers',
  ],
  overviewSummary:
    'Unifies all four colligative shifts from a single vapour-pressure lowering root curve, highlights exact-vs-dilute RLVP traps, and drills clinical/polymer osmotic pressure calculations.',
  modules: [
    {
      id: 'mod-10-6-1',
      code: '6.1',
      title: 'Thermodynamic Origin of Colligative Properties',
      shortTitle: 'Colligative Origin',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Colligative properties** depend **strictly on the NUMBER RATIO of dissolved non-volatile solute particles relative to solvent molecules**, completely independent of solute chemical nature (for ideal dilute non-electrolytes). All four effects share one visual root on the solvent **$P\\text{--}T$ phase diagram**: solute entropy stabilizes liquid solvent, lowering its vapour pressure curve!',
      diagrams: ['colligative-phase-shift-map'],
      diagramCaptions: {
        'colligative-phase-shift-map': 'Depression of the liquid–vapour equilibrium curve lowers Δp, pushes boiling T_b right (↑), and shifts freezing T_f left (↓).',
      },
      traps: [
        {
          id: 't-10-6-1',
          trap: 'Calling vapour pressure $p_{\\text{soln}}$ or boiling point $T_b$ or osmotic flow itself a colligative property.',
          correction: 'ONLY the **shifts/differences** are colligative: **(1) RELATIVE lowering** $\\Delta p / p_1^\\circ$ (NOT vapour pressure lowering $\\Delta p$ alone, which varies with $T$ via $p_1^\\circ$!), **(2) $\\Delta T_b$** (elevation), **(3) $\\Delta T_f$** (depression), and **(4) Osmotic pressure $\\Pi$**.',
        },
      ],
      rapidSummary: [
        '4 colligative properties = **RLVP ($\\Delta p/p_1^\\circ$)**, **$\\Delta T_b$**, **$\\Delta T_f$**, and **$\\Pi$** (NOT raw $T_b, T_f, p$, or $\\Delta p$ alone!).',
      ],
    },
    {
      id: 'mod-10-6-2',
      code: '6.2',
      title: 'Relative Lowering of Vapour Pressure (Exact vs Dilute Forms)',
      shortTitle: 'RLVP (Exact vs Dilute)',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'By Raoult’s law for a non-volatile solute, $p_1 = x_1 p_1^\\circ = (1 - x_2)p_1^\\circ$, so the **Relative Lowering of Vapour Pressure** equals **$x_2$**: **$(p_1^\\circ - p_1)/p_1^\\circ = n_2 / (n_1 + n_2)$**. Whenever concentrated solutions appear, switching carefully between $p_1^\\circ$ and $p_1$ in the denominator avoids a $5\\text{--}10\\%$ error!',
      formulas: [
        {
          id: 'f-10-6-2',
          title: 'Exact vs Dilute RLVP Molar Mass Formulas',
          latex: '\\frac{p_1^\\circ - p_1}{p_1^\\circ} = \\frac{n_2}{n_1 + n_2} \\iff \\frac{p_1^\\circ - p_1}{p_1} = \\frac{n_2}{n_1} = \\frac{w_2 M_1}{M_2 w_1}, \\qquad \\text{Dilute: } \\frac{\\Delta p}{p_1^\\circ} \\approx \\frac{w_2 M_1}{M_2 w_1}',
          symbols: 'Exact rearranging with $p_1$ (solution VP) in denominator cancels $+n_2$ algebraically without ANY dilute approximation!',
          units: 'Dimensionless ratio',
          commonMistake: 'Applying $\\Delta p / p_1^\\circ = n_2 / n_1$ when $n_2$ is NOT negligible compared to $n_1$: exact zero-approximation identity ALWAYS puts **$p_1$ (solution VP)** under $\\Delta p$ if the RHS is $n_2/n_1$!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-10-6-2',
          title: 'NCERT Example 2.6: Molar Mass of Non-Volatile Solid Dissolved in Benzene',
          prompt: '$p^\\circ(\\text{benzene}) = 0.850\\text{ bar}$ at $300\\text{ K}$. Adding $0.5\\text{ g}$ non-volatile solid to $39.0\\text{ g}$ benzene ($M_1 = 78\\text{ g mol}^{-1}$) gives solution VP $p_1 = 0.845\\text{ bar}$. Find $M_2$.',
          steps: [
            '$n_1 = 39.0 / 78 = 0.50\\text{ mol}$; $\\Delta p = 0.850 - 0.845 = 0.005\\text{ bar}$.',
            'Dilute formula: $\\Delta p / p_1^\\circ = 0.005 / 0.850 \\approx (0.5 / M_2) / 0.50 \\implies M_2 = 170\\text{ g mol}^{-1}$.',
            'Exact formula check: $\\Delta p / p_1 = 0.005 / 0.845 = 1 / M_2 \\implies M_2 = 169\\text{ g mol}^{-1}$ (nearly identical in dilute limit!).',
          ],
          finalAnswerLatex: 'M_2 \\approx 170\\text{ g mol}^{-1}\\;\\text{(dilute)} \\quad | \\quad 169\\text{ g mol}^{-1}\\;\\text{(exact)}',
          takeaway: 'Using $\\Delta p / p_{\\text{soln}} = n_2 / n_1$ is exact at ALL concentrations with zero extra arithmetic!',
        },
      ],
      rapidSummary: [
        '**Exact RLVP gold standard**: $(p_1^\\circ - p_1)/p_1 = n_2/n_1$ works cleanly even at high concentrations!',
      ],
    },
    {
      id: 'mod-10-6-3',
      code: '6.3',
      title: 'Elevation of Boiling Point ($\\Delta T_b = K_b\\,m$) & Ebullioscopic Constant',
      shortTitle: 'Boiling Elevation ΔT_b',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Since solute lowers solvent vapour pressure below $1.013\\text{ bar}$ at normal boiling point $T_b^\\circ$, the solution must be heated higher to $T_b = T_b^\\circ + \\Delta T_b$ until its VP reaches ambient pressure. In dilute solutions, **$\\Delta T_b = K_b\\,m$** (using temperature-independent **molality** $m$).',
      formulas: [
        {
          id: 'f-10-6-3',
          title: 'Boiling Elevation & Thermodynamic $K_b$ Expression',
          latex: '\\Delta T_b = T_b - T_b^\\circ = K_b\\,m = \\frac{1000\\,K_b\\,w_2}{M_2\\,w_1}, \\qquad K_b = \\frac{R\\,M_1\\,(T_b^\\circ)^2}{1000\\,\\Delta_{\\text{vap}}H} = \\frac{R\\,(T_b^\\circ)^2}{1000\\,l_{\\text{vap}}}',
          symbols: 'Water benchmark: **$K_b(\\ce{H2O}) = 0.52\\text{ K kg mol}^{-1}$** at $T_b^\\circ = 373.15\\text{ K}$; benzene $K_b = 2.53\\text{ K kg mol}^{-1}$',
          units: '$K_b$ in $\\text{K kg mol}^{-1}$; Note **$M_1$ inside $K_b$ MUST be in $\\text{g mol}^{-1}$** if divided by $1000\\,\\Delta_{\\text{vap}}H$ (per mol), or use latent heat $l_{\\text{vap}}$ in $\\text{J g}^{-1}$ directly!',
          condition: '$K_b$ depends strictly on **pure solvent identity**, NEVER on solute nature.',
        },
      ],
      rapidSummary: [
        'Remember water’s twin NCERT benchmarks: **$K_b = 0.52\\text{ K kg mol}^{-1}$**, **$K_f = 1.86\\text{ K kg mol}^{-1}$** ($K_f > K_b$!).',
      ],
    },
    {
      id: 'mod-10-6-4',
      code: '6.4',
      title: 'Depression of Freezing Point ($\\Delta T_f = K_f\\,m$), Cryoscopy & Antifreeze',
      shortTitle: 'Freezing Depression ΔT_f',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'At the freezing point, solution vapour pressure equals **pure solid solvent vapour pressure** (since pure solvent crystal freezes out cleanly, leaving solute behind). Hence freezing temperature drops to $T_f = T_f^\\circ - \\Delta T_f$ where **$\\Delta T_f = K_f\\,m$**. Notice **$K_f > K_b$** across common solvents because $\\Delta_{\\text{fus}}H \\ll \\Delta_{\\text{vap}}H$!',
      interactiveTool: 'colligative-molar-mass-lab',
      formulas: [
        {
          id: 'f-10-6-4',
          title: 'Freezing Depression & Thermodynamic $K_f$ Derivation',
          latex: '\\Delta T_f = T_f^\\circ - T_f = K_f\\,m = \\frac{1000\\,K_f\\,w_2}{M_2\\,w_1}, \\qquad K_f = \\frac{R\\,M_1\\,(T_f^\\circ)^2}{1000\\,\\Delta_{\\text{fus}}H}',
          symbols: 'Camphor cryoscopy (Rast method) exploits giant $K_f \\approx 37.7\\text{--}40\\text{ K kg mol}^{-1}$ for ultra-high thermometer sensitivity!',
          units: '$\\text{H}_2\\text{O}$: $K_f = 1.86\\text{ K kg mol}^{-1}$; Benzene: $5.12\\text{ K kg mol}^{-1}$',
        },
      ],
      workedExamples: [
        {
          id: 'ex-10-6-4',
          title: 'NCERT Example 2.9: Ethylene Glycol Car Radiator Antifreeze',
          prompt: '$45\\text{ g}$ ethylene glycol ($\\ce{C2H6O2}$, $M_2 = 62\\text{ g mol}^{-1}$) is mixed with $600\\text{ g}$ water ($K_f = 1.86\\text{ K kg mol}^{-1}$). Find (a) $\\Delta T_f$ and (b) freezing point of solution.',
          steps: [
            'Moles glycol $n_2 = 45 / 62 = 0.7258\\text{ mol}$; solvent $w_1 = 0.600\\text{ kg}$.',
            'Molality $m = 0.7258 / 0.600 = 1.21\\text{ mol kg}^{-1}$.',
            '$\\Delta T_f = 1.86 \\times 1.21 = 2.25\\text{ K}$.',
            '$T_f = 273.15 - 2.25 = 270.90\\text{ K}$ ($-2.25^\\circ\\text{C}$).',
          ],
          finalAnswerLatex: '\\Delta T_f = 2.25\\text{ K}, \\qquad T_f = 270.90\\text{ K}\\;(-2.25^\\circ\\text{C})',
          takeaway: 'Never forget the sign: add $\\Delta T_b$ to $T_b^\\circ$, SUBTRACT $\\Delta T_f$ from $T_f^\\circ$!',
        },
      ],
      rapidSummary: [
        '$\\ce{NaCl}$ or $\\ce{CaCl2}$ salt spreads melt snow on icy roads by depressing the brine freezing equilibrium far below $0^\\circ\\text{C}$.',
      ],
    },
    {
      id: 'mod-10-6-5',
      code: '6.5',
      title: 'Osmosis, Osmotic Pressure ($\\Pi = CRT$) & Reverse Osmosis Desalination',
      shortTitle: 'Osmosis & RO',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Osmosis** is spontaneous net flow of **pure solvent** across a **semipermeable membrane (SPM)** from lower solute concentration (higher solvent chemical potential) into higher solute concentration. **Osmotic pressure ($\\Pi$)** is the exact excess hydrostatic pressure applied to the solution side to **stop** solvent entry: **$\\Pi = C R T = (n_2 / V) R T$**.',
      diagrams: ['osmosis-reverse-osmosis-cell'],
      diagramCaptions: {
        'osmosis-reverse-osmosis-cell': 'Comparing normal osmosis (P_ext < Π), exact osmotic arrest (P_ext = Π), and reverse osmosis (P_ext > Π) desalination.',
      },
      interactiveTool: 'osmotic-reverse-osmosis-lab',
      formulas: [
        {
          id: 'f-10-6-5',
          title: 'van ’t Hoff Osmotic Pressure, Column Height & Molar Mass',
          latex: '\\Pi = C R T = \\frac{w_2 R T}{M_2 V} = h\\rho g \\implies M_2 = \\frac{w_2 R T}{\\Pi V}',
          symbols: 'Isotonic (same $\\Pi \\implies$ normal saline $0.9\\%\\,(w/V)\\,\\ce{NaCl}$ matches RBCs!), Hypertonic (higher $\\Pi \\implies$ cells shrink / plasmolysis), Hypotonic (lower $\\Pi \\implies$ cells swell / burst)',
          units: 'With $C$ in $\\text{mol L}^{-1}$ and $T$ in $\\text{K}$: $R = 0.0821\\text{ L atm K}^{-1}\\text{mol}^{-1} = 0.0831\\text{ L bar K}^{-1}\\text{mol}^{-1}$',
          condition: '**Reverse Osmosis (RO)**: Applying $P_{\\text{ext}} > \\Pi_{\\text{seawater}}$ ($\\sim 25\\text{--}30\\text{ atm}$) forces pure $\\ce{H2O}$ OUT across **cellulose acetate SPM**!',
        },
      ],
      traps: [
        {
          id: 't-10-6-5',
          trap: 'Saying solute molecules migrate from high to low concentration across an SPM during osmosis, or boiling salted meat preserves via reverse osmosis.',
          correction: 'SPM permits ONLY **SOLVENT** passage! Preserving raw mangoes in brine or salting bacteria works by **exosmosis** (water exits cells into hypertonic brine, dehydrating microbes), whereas industrial desalination uses **Reverse Osmosis** under applied pump pressure!',
        },
      ],
      rapidSummary: [
        '$0.9\\%\\,(w/V)\\,\\ce{NaCl}$ solution is strictly isotonic with human red blood cells (RBC fluid $\\Pi \\approx 7.7\\text{ atm}$).',
        'Reverse osmosis direction: Solution $\\xrightarrow{\\text{Pure Solvent}}$ Water side ONLY when $P_{\\text{ext}} > \\Pi$.',
      ],
    },
    {
      id: 'mod-10-6-6',
      code: '6.6',
      title: 'Why Osmotic Pressure Is Superior for Polymers & Biomolecule Molar Masses',
      shortTitle: 'M₂ Method Comparison',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'All four colligative formulas invert to measure unknown molar mass $M_2$, yet **osmotic pressure ($\\Pi = C R T$) is uniquely preferred for proteins, polymers, and macromolecules ($M_2 \\sim 10^4\\text{--}10^6\\text{ g mol}^{-1}$)**!',
      keyPoints: [
        { id: 'kp-10-6-6a', text: '1. **High measurability at tiny molarity**: Even $10^{-3}\\text{ M}$ polymer produces tiny unmeasurable $\\Delta T_b \\approx 0.0005\\text{ K}$ or $\\Delta T_f \\approx 0.0019\\text{ K}$, yet yields huge readable **$\\Pi \\approx 18.7\\text{ mmHg} \\approx 25\\text{ cm}$ water column**!' },
        { id: 'kp-10-6-6b', text: '2. **Room-temperature operation ($298\\text{ K}$)**: Avoids thermal denaturation of fragile proteins/enzymes that heating to boiling ($T_b$) or freezing ($T_f$) would destroy.' },
        { id: 'kp-10-6-6c', text: '3. **Uses Molarity ($M$) cleanly** around room temperature instead of concentrated molality.' },
      ],
      workedExamples: [
        {
          id: 'ex-10-6-6',
          title: 'NCERT Example 2.11: $1.26\\text{ g}$ Protein in $200\\text{ cm}^3$ Water at $300\\text{ K}$',
          prompt: '$200\\text{ cm}^3$ aqueous solution of $1.26\\text{ g}$ protein exerts $\\Pi = 2.57\\times 10^{-3}\\text{ bar}$ at $300\\text{ K}$ ($R = 0.083\\text{ L bar mol}^{-1}\\text{K}^{-1}$). Find protein molar mass $M_2$.',
          steps: [
            'Convert volume $V = 200\\text{ cm}^3 = 0.200\\text{ L}$.',
            '$M_2 = \\frac{w_2 R T}{\\Pi V} = \\frac{1.26 \\times 0.083 \\times 300}{2.57\\times 10^{-3} \\times 0.200}$.',
            'Numerator $= 31.374$; Denominator $= 5.14\\times 10^{-4} \\implies M_2 = 61{,}039\\text{ g mol}^{-1}$.',
          ],
          finalAnswerLatex: 'M_2 \\approx 61{,}039\\text{ g mol}^{-1}',
          takeaway: 'Notice $\\Delta T_f$ for this same $61\\text{ kg/mol}$ protein solution would have been merely $0.00019\\text{ K}$—totally unmeasurable experimentally!',
        },
      ],
      rapidSummary: [
        'For high-molecular-weight polymers/proteins: ONLY **Osmotic Pressure ($\\Pi$)** gives large measurable readings near room temperature ($298\\text{ K}$)!',
      ],
    },
  ],
  masterSummary: [
    'All four colligative properties count particle concentration relative to solvent and vanish for volatile solutes without Raoult care.',
    'Exact RLVP $(p_1^\\circ - p_1)/p_1 = n_2/n_1$; $\\Delta T_b = K_b m$; $\\Delta T_f = K_f m$; $\\Pi = C R T$ (Molarity-based).',
    'Osmotic pressure wins polymer/protein $M_2$ determinations due to millimetre/centimetre hydrostatic amplification at ambient $T$.',
  ],
  revisionChecklist: [
    'Checked unit consistency of $R$ ($0.0821$ atm vs $0.0831$ bar vs $8.314$ SI $\\text{Pa m}^3$) in $\\Pi = C R T$.',
    'Practised switching between Water ($K_b = 0.52, K_f = 1.86$), Benzene, and Camphor in Interactive Lab 5.',
    'Verified seawater RO pressure threshold ($> 25\\text{--}30\\text{ atm}$) in Interactive Lab 6.',
  ],
};
