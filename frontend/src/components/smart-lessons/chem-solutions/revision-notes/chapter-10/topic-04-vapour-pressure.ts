import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_VAPOUR_PRESSURE: ChemTopicData = {
  id: 'ch10-topic-04',
  number: 4,
  title: 'Vapour Pressure of Liquid Solutions',
  shortTitle: 'Vapour Pressure & Raoult',
  priority: 'Very High',
  estimatedMinutes: 19,
  recommendedModulesLabel: '4 Modules (4.1–4.4)',
  syllabusCoverage: [
    'Pure Liquid Vapour–Liquid Equilibrium: Surface Area Independence vs Temperature Dependence',
    'Raoult’s Law for Binary Volatile Liquid–Liquid Mixtures (p_i = x_i p_i° & P_total)',
    'Vapour Phase Composition (y_i), Konowaloff’s Enrichment Rule, Relative Volatility & Dew Pressure',
    'Raoult’s Law for Non-Volatile Solutes & Equivalence with Henry’s Law Special Case (K_H = p_1°)',
  ],
  overviewSummary:
    'Bridges liquid-phase composition $x_i$ and vapour-phase composition $y_i$ via Raoult’s + Dalton’s laws, equipping you to distinguish bubble-point and dew-point pressures effortlessly in IAT multi-step VLE problems.',
  modules: [
    {
      id: 'mod-10-4-1',
      code: '4.1',
      title: 'Equilibrium Vapour Pressure of Pure Liquids',
      shortTitle: 'Pure Liquid VP (p°)',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'At constant temperature $T$ in a closed vessel, dynamic equilibrium establishes between escaping surface molecules and condensing vapour molecules ($r_{\\text{evap}} = r_{\\text{cond}}$), yielding a characteristic **saturation vapour pressure ($p^\\circ$)**.',
      keyPoints: [
        { id: 'kp-10-4-1a', text: 'Vapour pressure $p^\\circ$ depends ONLY on **chemical nature (IMF strength)** and **temperature ($T$)** — NEVER on container shape, liquid volume, or surface area once equilibrium is reached!' },
        { id: 'kp-10-4-1b', text: 'Weaker intermolecular forces $\\implies$ higher $p^\\circ$ and lower normal boiling point (higher volatility).' },
      ],
      rapidSummary: [
        'Halving container surface area or doubling liquid mass at constant $T$ leaves equilibrium $p^\\circ$ UNCHANGED!',
      ],
    },
    {
      id: 'mod-10-4-2',
      code: '4.2',
      title: 'Raoult’s Law for Volatile Binary Liquid Solutions',
      shortTitle: 'Raoult Liquid–Liquid',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For any solution of volatile liquids, **partial vapour pressure of each component equals its pure-state vapour pressure multiplied by its liquid mole fraction**: **$p_1 = x_1 p_1^\\circ$**, **$p_2 = x_2 p_2^\\circ$**. Total pressure varies **linearly** between $p_1^\\circ$ and $p_2^\\circ$!',
      diagrams: ['raoult-ideal-vle-curves'],
      diagramCaptions: {
        'raoult-ideal-vle-curves': 'Linear P_total(x₂), partial lines p₁ and p₂, plus pure endpoints p₁° and p₂°.',
      },
      formulas: [
        {
          id: 'f-10-4-2',
          title: 'Raoult + Dalton Binary Total Pressure',
          latex: 'p_1 = x_1 p_1^\\circ, \\qquad p_2 = x_2 p_2^\\circ, \\qquad P_{\\text{total}} = p_1^\\circ + (p_2^\\circ - p_1^\\circ)x_2 = p_2^\\circ + (p_1^\\circ - p_2^\\circ)x_1',
          symbols: '$x_1 + x_2 = 1$; linear interpolation guarantees $P_{\\text{total}}$ always stays bounded strictly between $p_1^\\circ$ and $p_2^\\circ$!',
          units: '$\\text{mmHg, bar, kPa}$ (consistent pressure unit)',
        },
      ],
      rapidSummary: [
        'For an ideal binary liquid solution, $P_{\\text{total}}$ can NEVER exceed $\\max(p_1^\\circ, p_2^\\circ)$ or dip below $\\min(p_1^\\circ, p_2^\\circ)$.',
      ],
    },
    {
      id: 'mod-10-4-3',
      code: '4.3',
      title: 'Vapour Composition ($y_i$), Konowaloff Enrichment & Dew Curve',
      shortTitle: 'Vapour Enrichment y_i',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'By Dalton’s law, vapour-phase mole fractions satisfy **$y_1 = p_1 / P_{\\text{total}}$** and **$y_2 = p_2 / P_{\\text{total}}$**. Eliminating $x_i$ reveals the **reciprocal dew-point equation** and **Konowaloff’s rule**: equilibrium vapour is ALWAYS richer in the more volatile component!',
      diagrams: ['vapour-enrichment-bubble-dew'],
      diagramCaptions: {
        'vapour-enrichment-bubble-dew': 'Horizontal tie line from liquid x₂ to dew curve proves y₂ > x₂ whenever p₂° > p₁°.',
      },
      interactiveTool: 'raoult-vle-studio-lab',
      formulas: [
        {
          id: 'f-10-4-3',
          title: 'Dalton Vapour Fraction, Relative Volatility & Reciprocal Dew Pressure',
          latex: 'y_2 = \\frac{x_2 p_2^\\circ}{P_{\\text{total}}}, \\qquad \\frac{y_2}{y_1} = \\frac{p_2^\\circ}{p_1^\\circ}\\left(\\frac{x_2}{x_1}\\right), \\qquad \\frac{1}{P_{\\text{total}}} = \\frac{y_1}{p_1^\\circ} + \\frac{y_2}{p_2^\\circ}',
          symbols: '$x_i$ = liquid mole fraction; $y_i$ = vapour mole fraction; $\\alpha_{21} = p_2^\\circ / p_1^\\circ$ = relative volatility',
          units: 'Inverse pressure relation gives total pressure directly when ONLY vapour fractions $y_i$ are known!',
          commonMistake: 'Computing $P = y_1 p_1^\\circ + y_2 p_2^\\circ$ directly when given VAPOUR fractions $y_i$! Weighted linear sum uses liquid $x_i$; weighted **harmonic sum** ($1/P = \\sum y_i/p_i^\\circ$) uses vapour $y_i$!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-10-4-3',
          title: 'NCERT Example 2.5 Benchmark: $\\ce{CHCl3}$ + $\\ce{CH2Cl2}$ at $298\\text{ K}$',
          prompt: '$p_{\\ce{CHCl3}}^\\circ = 200\\text{ mmHg}$, $p_{\\ce{CH2Cl2}}^\\circ = 415\\text{ mmHg}$. Mix $25.5\\text{ g}$ $\\ce{CHCl3}$ ($M=119.5$) and $40\\text{ g}$ $\\ce{CH2Cl2}$ ($M=85$). Find $P_{\\text{total}}$ and vapour mole fraction $y_{\\ce{CH2Cl2}}$.',
          steps: [
            '$n_{\\ce{CHCl3}} = 25.5 / 119.5 = 0.213\\text{ mol}$; $n_{\\ce{CH2Cl2}} = 40 / 85 = 0.470\\text{ mol}$; total $= 0.683\\text{ mol}$.',
            'Liquid fractions: $x_{\\ce{CHCl3}} = 0.312$, $x_{\\ce{CH2Cl2}} = 0.688$.',
            '$P_{\\text{total}} = 0.312(200) + 0.688(415) = 62.4 + 285.5 = 347.9\\text{ mmHg}$.',
            'Vapour fraction: $y_{\\ce{CH2Cl2}} = 285.5 / 347.9 = 0.821$ (notice $0.821 > x = 0.688$!).',
          ],
          finalAnswerLatex: 'P_{\\text{total}} = 347.9\\text{ mmHg}, \\qquad y_{\\ce{CH2Cl2}} = 0.821',
          takeaway: 'Notice vapour fraction of more volatile $\\ce{CH2Cl2}$ jumps from $0.688$ in liquid to $0.821$ in vapour!',
        },
      ],
      rapidSummary: [
        'Use $P = \\sum x_i p_i^\\circ$ when liquid $x_i$ is known; use $1/P = \\sum y_i / p_i^\\circ$ when vapour $y_i$ is known!',
      ],
    },
    {
      id: 'mod-10-4-4',
      code: '4.4',
      title: 'Non-Volatile Solute Solutions & Raoult–Henry Special Case Link',
      shortTitle: 'Non-Volatile & Henry Link',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Adding a **non-volatile solute ($p_2^\\circ \\approx 0$)** blocks surface solvent escape sites, leaving total solution pressure governed purely by solvent mole fraction: **$P_{\\text{soln}} = x_1 p_1^\\circ < p_1^\\circ$**. Comparing Raoult ($p_i = x_i p_i^\\circ$) and Henry ($p_i = K_H x_i$) reveals **Raoult’s law is the special case of Henry’s law where $K_H = p_i^\\circ$**!',
      formulas: [
        {
          id: 'f-10-4-4',
          title: 'Non-Volatile Vapour Pressure & Henry-Raoult Identity',
          latex: 'p_{\\text{soln}} = x_1 p_1^\\circ = (1 - x_2)p_1^\\circ \\implies \\text{Raoult} \\equiv \\text{Henry with } K_H = p_1^\\circ',
          symbols: 'As $x_1 \\to 1$, actual solvent approaches Raoult’s law; as $x_2 \\to 0$, dilute volatile solute obeys Henry’s law!',
          units: 'Pressure ($\\text{bar/mmHg}$)',
        },
      ],
      rapidSummary: [
        'In any non-ideal binary solution: the major component (solvent, $x_1 \\to 1$) follows Raoult’s law, while the dilute minor solute ($x_2 \\to 0$) follows Henry’s law.',
      ],
    },
  ],
  masterSummary: [
    'Equilibrium $p^\\circ$ depends only on liquid identity and $T$ (independent of container geometry/volume).',
    'Binary VLE combines $P = \\sum x_i p_i^\\circ$ (bubble), $1/P = \\sum y_i / p_i^\\circ$ (dew), and $y_2 > x_2$ when $p_2^\\circ > p_1^\\circ$.',
    'Raoult’s law equals Henry’s law in the special case where proportionality constant $K_H$ becomes pure $p_i^\\circ$.',
  ],
  revisionChecklist: [
    'Distinguished liquid fraction ($x_i$) from vapour fraction ($y_i$) in 2+ steps without swapping formulas.',
    'Checked the $\\ce{CHCl3}$ + $\\ce{CH2Cl2}$ preset in Interactive Lab 3 to verify $1/P$ dew identity.',
    'Can explain cleanly why surface area does NOT change equilibrium vapour pressure.',
  ],
};
