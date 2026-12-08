import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_IDEAL_NONIDEAL: ChemTopicData = {
  id: 'ch10-topic-05',
  number: 5,
  title: 'Ideal and Non-ideal Solutions',
  shortTitle: 'Ideal & Non-Ideal',
  priority: 'Very High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '4 Modules (5.1–5.4)',
  syllabusCoverage: [
    'Ideal Solutions: Raoult Compliance Across Entire Composition, ΔH_mix = 0, ΔV_mix = 0, ΔS_mix > 0, ΔG_mix < 0',
    'Positive Deviation from Raoult’s Law (Weak A–B Attractions, ΔH_mix > 0, ΔV_mix > 0)',
    'Negative Deviation from Raoult’s Law (Strong A–B H-Bonds/Dipoles, ΔH_mix < 0, ΔV_mix < 0)',
    'Minimum-Boiling vs Maximum-Boiling Azeotropes (Constant-Boiling Mixtures Where x_i = y_i) & Margules Lab',
  ],
  overviewSummary:
    'Connects microscopic A–B vs A–A / B–B intermolecular forces directly to ΔH_mix, ΔV_mix, pressure curvature, and why azeotropes defeat ordinary fractional distillation.',
  modules: [
    {
      id: 'mod-10-5-1',
      code: '5.1',
      title: 'Ideal Solutions: Molecular Similarity & Universal Mixing Entropy',
      shortTitle: 'Ideal Solutions',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'An **ideal solution** obeys Raoult’s law across the **entire $x \\in [0, 1]$ range at all temperatures**: $A\\text{--}B$ intermolecular attractions match $A\\text{--}A$ and $B\\text{--}B$ nearly identically ($\\Delta_{\\text{mix}}H = 0$, $\\Delta_{\\text{mix}}V = 0$). **Watch the IAT classic trap**: $\\Delta_{\\text{mix}}S > 0$ and $\\Delta_{\\text{mix}}G < 0$ are STILL non-zero for an ideal solution!',
      formulas: [
        {
          id: 'f-10-5-1',
          title: 'Four Thermodynamic Signatures of Ideal Binary Mixing',
          latex: '\\Delta_{\\text{mix}} H = 0, \\quad \\Delta_{\\text{mix}} V = 0, \\quad \\Delta_{\\text{mix}} S = -R(n_1 \\ln x_1 + n_2 \\ln x_2) > 0, \\quad \\Delta_{\\text{mix}} G = -T\\Delta_{\\text{mix}} S < 0',
          symbols: 'Examples: $n$-hexane + $n$-heptane; bromoethane + chloroethane; benzene + toluene; chlorobenzene + bromobenzene',
          units: '$\\Delta_{\\text{mix}}S$ in $\\text{J K}^{-1}$; $\\Delta_{\\text{mix}}G$ in $\\text{kJ}$',
          commonMistake: 'Thinking "ideal means all $\\Delta_{\\text{mix}}$ properties are $0$"! ONLY $\\Delta H_{\\text{mix}} = 0$ and $\\Delta V_{\\text{mix}} = 0$ (and $\\Delta U_{\\text{mix}} = 0$); $\\Delta S_{\\text{mix}}$ is ALWAYS positive and $\\Delta G_{\\text{mix}}$ is ALWAYS negative!',
        },
      ],
      rapidSummary: [
        'Ideal checklist: $\\Delta H_{\\text{mix}} = 0$, $\\Delta V_{\\text{mix}} = 0$, **$\\Delta S_{\\text{mix}} > 0$**, **$\\Delta G_{\\text{mix}} < 0$**.',
      ],
    },
    {
      id: 'mod-10-5-2',
      code: '5.2',
      title: 'Positive Deviation ($P_{\\text{obs}} > P_{\\text{Raoult}}$) — Weakened A–B Interactions',
      shortTitle: 'Positive Deviation',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'When **$F_{A\\text{--}B} < F_{A\\text{--}A}, F_{B\\text{--}B}$** (for instance acetone wedging apart ethanol H-bonds, or $\\ce{CS2}$ disrupting acetone dipole-dipole pairs), molecules escape more easily into vapour: **$p_i > x_i p_i^\\circ$**, **$\\Delta_{\\text{mix}}H > 0$ (endothermic, cooling)**, **$\\Delta_{\\text{mix}}V > 0$ (slight volume expansion)**.',
      keyPoints: [
        { id: 'kp-10-5-2a', text: 'Classic positive-deviation pairs: **Ethanol + Acetone**, **Ethanol + Water**, **$\\ce{CS2}$ + Acetone**, **$\\ce{CCl4}$ + Benzene / $\\ce{CHCl3}$**.' },
        { id: 'kp-10-5-2b', text: 'Higher escaping tendency raises total pressure ABOVE Raoult’s straight line $\\implies$ lowers boiling temperature (large positive deviation gives a **minimum-boiling azeotrope**).' },
      ],
      rapidSummary: [
        'Weaker $A\\text{--}B$ pull $\\implies$ higher $P_{\\text{vap}}$, $+\\Delta H_{\\text{mix}}$, $+\\Delta V_{\\text{mix}}$, lower $T_b$ (cooler beaker).',
      ],
    },
    {
      id: 'mod-10-5-3',
      code: '5.3',
      title: 'Negative Deviation ($P_{\\text{obs}} < P_{\\text{Raoult}}$) — Stronger A–B Interactions',
      shortTitle: 'Negative Deviation',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'When **$F_{A\\text{--}B} > F_{A\\text{--}A}, F_{B\\text{--}B}$** (classic NCERT bond: chloroform $\\ce{Cl3C-H}$ forming a new **hydrogen bond** with acetone $\\text{O=C(CH}_3)_2$, or strong acid–water protonation in $\\ce{HNO3 + H2O}$), molecules are held tighter in liquid: **$p_i < x_i p_i^\\circ$**, **$\\Delta_{\\text{mix}}H < 0$ (exothermic, warms beaker)**, **$\\Delta_{\\text{mix}}V < 0$ (contraction)**.',
      keyPoints: [
        { id: 'kp-10-5-3a', text: 'Classic negative-deviation pairs: **Chloroform + Acetone**, **Phenol + Aniline**, **$\\ce{HNO3 + H2O}$**, **$\\ce{HCl + H2O}$**, **$\\ce{H2SO4 + H2O}$**.' },
        { id: 'kp-10-5-3b', text: 'Stronger intermolecular binding suppresses escape $\\implies$ lowers vapour pressure below Raoult’s straight line $\\implies$ raises boiling temperature (**maximum-boiling azeotrope**).' },
      ],
      rapidSummary: [
        'Chloroform + Acetone is the #1 IAT negative-deviation example: new $\\ce{Cl3C-H...O=C}$ H-bond yields $\\Delta H_{\\text{mix}} < 0, \\Delta V_{\\text{mix}} < 0$.',
      ],
    },
    {
      id: 'mod-10-5-4',
      code: '5.4',
      title: 'Azeotropes (Constant-Boiling Mixtures) & Margules Activity Model',
      shortTitle: 'Azeotropes & Margules',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Azeotropes** are binary mixtures having identical composition in liquid and vapour phases (**$x_i = y_i$**) and boiling at a constant sharp temperature—hence **cannot be separated by simple or fractional distillation**!',
      diagrams: ['ideal-pos-neg-azeotrope-curves'],
      diagramCaptions: {
        'ideal-pos-neg-azeotrope-curves': 'Positive deviation produces a vapour-pressure maximum (minimum-boiling azeotrope); negative deviation creates a vapour-pressure minimum (maximum-boiling azeotrope).',
      },
      interactiveTool: 'azeotrope-margules-lab',
      tables: [
        {
          title: 'Ideal vs Positive-Deviation vs Negative-Deviation Complete Comparison',
          headers: ['Property', 'Ideal Solution', 'Positive Deviation (+ve)', 'Negative Deviation (−ve)'],
          rows: [
            { cells: ['IMF Strength Comparison', '$F_{A-B} \\approx F_{A-A}, F_{B-B}$', '$F_{A-B} < F_{A-A}, F_{B-B}$', '$F_{A-B} > F_{A-A}, F_{B-B}$'] },
            { cells: ['Vapour Pressure vs Raoult', '$P = x_1 p_1^\\circ + x_2 p_2^\\circ$', '$P_{\\text{obs}} > P_{\\text{ideal}}$', '$P_{\\text{obs}} < P_{\\text{ideal}}$'] },
            { cells: ['$\\Delta_{\\text{mix}}H$ and $\\Delta_{\\text{mix}}V$', '$0,\\quad 0$', '$> 0,\\quad > 0$', '$< 0,\\quad < 0$'] },
            { cells: ['Universal Mixing $\\Delta_{\\text{mix}}S, \\Delta_{\\text{mix}}G$', '$> 0,\\quad < 0$', '$> 0,\\quad < 0$', '$> 0,\\quad < 0$'] },
            { cells: ['Azeotrope Type ($x_i = y_i$)', 'None (separable cleanly)', '**Minimum-Boiling Azeotrope** ($P_{\\max}$)', '**Maximum-Boiling Azeotrope** ($P_{\\min}$)'] },
            { cells: ['NCERT Landmark Azeotrope', 'Benzene + Toluene', '**$95\\%$ Ethanol + $5\\%$ $\\ce{H2O}$** ($351.15\\text{ K}$)', '**$68\\%$ $\\ce{HNO3}$ + $32\\%$ $\\ce{H2O}$** ($393.5\\text{ K}$)'] },
          ],
        },
      ],
      formulas: [
        {
          id: 'f-10-5-4',
          title: 'Non-Ideal Activity Coefficient Model (Symmetric Margules — Extension)',
          latex: 'p_i = x_i \\gamma_i p_i^\\circ, \\qquad \\ln \\gamma_1 = A x_2^2, \\qquad \\ln \\gamma_2 = A x_1^2 \\qquad (\\text{Ideal: } \\gamma_i = 1, A = 0)',
          symbols: '$A > 0 \\implies \\gamma_i > 1$ (positive deviation); $A < 0 \\implies \\gamma_i < 1$ (negative deviation)',
          units: 'Activity coefficients $\\gamma_i$ are dimensionless',
          isExtension: true,
        },
      ],
      traps: [
        {
          id: 't-10-5-4',
          trap: 'Calling an azeotrope a stoichiometric chemical compound because it boils at one constant temperature.',
          correction: 'Changing external pressure shifts an azeotrope’s boiling composition ($x_{\\text{az}}$)! Compounds retain fixed stoichiometric formulas regardless of pressure.',
        },
      ],
      rapidSummary: [
        'High $P_{\\max} \\iff$ Low $T_{\\min}$ (**Minimum-Boiling Azeotrope**, $95.6\\%$ rectified spirit).',
        'Low $P_{\\min} \\iff$ High $T_{\\max}$ (**Maximum-Boiling Azeotrope**, $68\\%$ $\\ce{HNO3}$ or $20.2\\%$ $\\ce{HCl}$).',
      ],
    },
  ],
  masterSummary: [
    'Ideal mixing still ALWAYS has $\\Delta S_{\\text{mix}} > 0$ and $\\Delta G_{\\text{mix}} < 0$; only $\\Delta H_{\\text{mix}} = \\Delta V_{\\text{mix}} = 0$.',
    'Weakened $A\\text{--}B$ attractions ($\\Delta H > 0$) cause $+\\text{ve}$ deviation and minimum-boiling azeotropes; stronger $A\\text{--}B$ bonds ($\\Delta H < 0$) cause $-\\text{ve}$ deviation and maximum-boiling azeotropes.',
    'At an azeotrope ($x_i = y_i$), fractional distillation stalls completely until pressure-swing or entrainer distillation alters the curve.',
  ],
  revisionChecklist: [
    'Memorized all 4 thermodynamic mixing signs across Ideal, +ve, and −ve deviations.',
    'Can explain why $95\\%$ ethanol (min-boiling) and $68\\%$ $\\ce{HNO3}$ (max-boiling) cannot cross their azeotrope by plain distillation.',
    'Explored $A \\in [-1.8, +1.8]$ curves in Interactive Lab 4.',
  ],
};
