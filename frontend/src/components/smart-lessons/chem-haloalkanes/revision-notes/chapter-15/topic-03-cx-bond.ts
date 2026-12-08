import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_CX_BOND: ChemTopicData = {
  id: 'ch15-topic-03',
  number: 3,
  title: 'Nature of the C–X Bond',
  shortTitle: 'Nature of C–X Bond',
  priority: 'Very High',
  estimatedMinutes: 10,
  recommendedModulesLabel: '2 Modules (3.1–3.2)',
  syllabusCoverage: [
    'Electronegativity Polarisation ($\\ce{C^{\\delta+}-X^{\\delta-}}$), Length & Enthalpy Scaling ($\\ce{C-F}$ to $\\ce{C-I}$)',
    'The Classic Dipole Moment Peak: $\\ce{CH3Cl}$ ($1.860\\text{ D}$) $>$ $\\ce{CH3F}$ ($1.847\\text{ D}$) & Resonance Shortening in $\\ce{Ar-X}$',
  ],
  overviewSummary:
    'Quantifies how carbon–halogen bond length, bond dissociation enthalpy, leaving-group ease, and the famous chloromethane > fluoromethane dipole moment exception originate.',
  modules: [
    {
      id: 'mod-15-3-1',
      code: '3.1',
      title: 'C–X Length, Strength & The $\\ce{CH3Cl} > \\ce{CH3F}$ Dipole Exception',
      shortTitle: 'Dipole & Enthalpy Trends',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Halogens attract the $\\sigma$-bonding pair creating **$\\ce{C^{\\delta+}-X^{\\delta-}}$** polarity. Descending Group 17 increases atomic size (`F < Cl < Br < I`), lengthening the $\\ce{C-X}$ bond (`139 -> 214 pm`) and slashing bond dissociation enthalpy (`452 -> 234 kJ/mol`). Because dipole moment equals **$\\mu = q \\times d$**, the much longer **$\\ce{C-Cl}$ distance ($178\\text{ pm}$)** compensates for smaller charge $q$, making **$\\mu(\\ce{CH3Cl}) = 1.860\\text{ D} > \\mu(\\ce{CH3F}) = 1.847\\text{ D}$**!',
      diagrams: ['hx-cx-bond-dipole-profile'],
      diagramCaptions: {
        'hx-cx-bond-dipole-profile': 'Length, bond enthalpy, leaving ease, and peak dipole moment across CH₃–F to CH₃–I alongside Ar–Cl resonance pull.',
      },
      interactiveTool: 'cx-bond-dipole-metrics-lab',
      tables: [
        {
          title: 'NCERT C–X Quantitative Bond Parameters (CH₃–X)',
          headers: ['Bond', 'Length (pm)', 'Enthalpy (kJ mol⁻¹)', 'Dipole μ (D)'],
          rows: [
            { cells: ['$\\ce{CH3-F}$', '$139$', '$452$ (Strongest)', '$1.847$'] },
            { cells: ['$\\ce{CH3-Cl}$', '$178$', '$351$', '**$1.860$ (Peak!)**'] },
            { cells: ['$\\ce{CH3-Br}$', '$193$', '$293$', '$1.830$'] },
            { cells: ['$\\ce{CH3-I}$', '$214$ (Longest)', '$234$ (Weakest)', '$1.636$'] },
          ],
        },
      ],
      rapidSummary: [
        'Dipole order: **$\\ce{CH3Cl > CH3F > CH3Br > CH3I}$**! Bond enthalpy & length run monotonically opposite.',
      ],
    },
    {
      id: 'mod-15-3-2',
      code: '3.2',
      title: 'Leaving-Group Ability & Chlorobenzene vs Chloromethane Dipole',
      shortTitle: 'Leaving Ease & Ar–X',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Weak $\\ce{C-I}$ ($234\\text{ kJ mol}^{-1}$) breaks fastest and large polarisable $\\ce{I-}$ stabilises negative charge smoothly, making leaving-group & halide reactivity follow **$\\ce{R-I > R-Br > R-Cl \\gg R-F}$**. In **chlorobenzene**, $sp^2$ C + $+R$ lone-pair donation drops length to **$169\\text{ pm}$** and reduces dipole moment ($\\approx 1.69\\text{ D}$) below cyclohexyl chloride!',
      rapidSummary: [
        'Compare dipoles cleanly: Cyclohexyl chloride ($sp^3$, $\\approx 2.2\\text{ D}$) $>$ Chlorobenzene ($sp^2 + +R$ pushback, $\\approx 1.69\\text{ D}$)!',
      ],
    },
  ],
  masterSummary: [
    'Peak dipole moment belongs to chloromethane ($\\ce{CH3Cl}$, $1.860\\text{ D}$) due to $\\mu = q \\cdot d$ distance gain over small fluorine.',
    'Both $S_N1$, $S_N2$, and $E2$ reactivity run $\\ce{R-I > R-Br > R-Cl \\gg R-F}$.',
  ],
  revisionChecklist: [
    'Quote why chlorobenzene has shorter $\\ce{C-Cl}$ bond ($169\\text{ pm}$) and smaller dipole than chloromethane/cyclohexyl chloride.',
  ],
};
