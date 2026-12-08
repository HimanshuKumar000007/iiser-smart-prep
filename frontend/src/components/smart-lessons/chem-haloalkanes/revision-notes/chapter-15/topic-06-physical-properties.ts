import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_PHYSICAL_PROPERTIES: ChemTopicData = {
  id: 'ch15-topic-06',
  number: 6,
  title: 'Physical Properties: Boiling Points, Para-Symmetry Packing, Density & Solubility',
  shortTitle: 'Physical Properties',
  priority: 'High',
  estimatedMinutes: 12,
  recommendedModulesLabel: '3 Modules (6.1–6.3)',
  syllabusCoverage: [
    'Boiling Point Trends: $\\ce{RI} > \\ce{RBr} > \\ce{RCl} > \\ce{RF}$ & Chain Branching Drop',
    '*o, m, p*-Dichlorobenzene Boiling Point Similarity vs **Para-Isomer Melting Point Crystal Jump ($325\\text{ K}$)**',
    'Density Hierarchy ($\\rho > 1\\text{ g mL}^{-1}$ Poly/Br/I) & Immiscibility with Water ($\\ce{H}$-Bond Energy Deficit)',
  ],
  overviewSummary:
    'Explains why polar C–X molecules beat parent alkanes in boiling point yet fail to mix with water, why R–I boils highest despite smallest dipole, and why symmetric p-dichlorobenzene jumps steeply in melting point.',
  modules: [
    {
      id: 'mod-15-6-1',
      code: '6.1',
      title: 'Boiling Point Orders: Halogen Mass/Polarisability vs Chain Branching',
      shortTitle: 'Boiling Point Trends',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Haloalkanes display noticeably **higher boiling points** than comparable hydrocarbons due to stronger dipole–dipole plus larger van der Waals dispersion forces. For the same alkyl group $\\ce{R}$, boiling point rises sharply down the halogen group ($\\ce{R-I} > \\ce{R-Br} > \\ce{R-Cl} > \\ce{R-F}$) because molar mass and electron-cloud **polarisability** dominate London dispersion forces! Conversely, among isomeric halides ($\\ce{C4H9Br}$), **branching lowers boiling point** by compacting molecules into spheres with smaller contact area ($1$-bromobutane $375\\text{ K} > 2$-bromobutane $364\\text{ K} >$ *tert*-butyl bromide $346\\text{ K}$).',
      formulas: [
        {
          id: 'fm-15-6-1',
          title: 'Boiling Point Governing Trends',
          latex: '\\text{bp}(\\ce{R-I}) > \\text{bp}(\\ce{R-Br}) > \\text{bp}(\\ce{R-Cl}) > \\text{bp}(\\ce{R-F}); \\qquad 1^\\circ > 2^\\circ > 3^\\circ\\;(\\text{same formula})',
          symbols: 'Even though $\\mu(\\ce{CH3Cl}) > \\mu(\\ce{CH3I})$, London dispersion of heavy $\\ce{I}$ dominates boiling point!',
          condition: 'All pure $\\ce{CH3F, CH3Cl, CH3Br, C2H5Cl}$ are gases at $298\\text{ K}$; higher homologues are sweet-smelling liquids/solids.',
        },
      ],
      rapidSummary: [
        'Same R: **bp $\\ce{RI > RBr > RCl > RF}$**; Isomers: **bp $1^\\circ > 2^\\circ > 3^\\circ$** (less surface contact = lower dispersion!).',
      ],
    },
    {
      id: 'mod-15-6-2',
      code: '6.2',
      title: '*o/m/p*-Dihalobenzene Anomaly: Melting Point Jump in the Para Isomer',
      shortTitle: 'Para-Packing Anomaly',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Across *ortho-*, *meta-*, and *para*-dichlorobenzene, **boiling points sit nearly flat ($453, 446, 448\\text{ K}$)** because dispersion and molar mass stay comparable. Yet **melting point surges dramatically in the *para* isomer ($p = 325\\text{ K}$ vs $o = 256\\text{ K}$, $m = 249\\text{ K}$)**! High molecular symmetry lets flat, rod-like *para*-dichlorobenzene sheets **pack tightly inside the 3D crystal lattice**, requiring much higher thermal energy to melt.',
      diagrams: ['hx-para-melting-crystal'],
      diagramCaptions: {
        'hx-para-melting-crystal': 'Comparison of boiling points vs sharp crystal-lattice melting jump in symmetrical p-dichlorobenzene (325 K).',
      },
      traps: [
        {
          id: 'trap-15-6-2',
          trap: 'Saying *o*-dichlorobenzene has the highest melting point because its net dipole moment ($\\mu = 2.54\\text{ D}$) is largest.',
          correction: 'High **dipole moment** slightly nudges **boiling point** ($o\\;453\\text{ K} > p\\;448\\text{ K} > m\\;446\\text{ K}$), whereas **crystal lattice symmetry** dominates **melting point** ($p\\;325\\text{ K} \\gg o\\;256\\text{ K} > m\\;249\\text{ K}$)!',
        },
      ],
      rapidSummary: [
        'Dichlorobenzenes: **bp** ($o \\ge p > m$, tight gap) vs **mp** (**$p$ $325\\text{ K}$** beats $o$/$m$ by $\\sim 70\\text{ K}$ due to crystal packing symmetry!).',
      ],
    },
    {
      id: 'mod-15-6-3',
      code: '6.3',
      title: 'Density Rankings & Low Solubility in Water',
      shortTitle: 'Density & Solubility',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Bromo, iodo, and polychloro** alkanes are **heavier than water ($\\rho > 1.0\\text{ g mL}^{-1}$)**, rising steadily with carbon count, halogen atomic weight, and halogen atom count ($\\ce{CH2Cl2} \\; 1.336 < \\ce{CHCl3} \\; 1.489 < \\ce{CCl4} \\; 1.595\\text{ g mL}^{-1}$; note **monochlorides** like $n$-propyl chloride $0.89$ float!). Despite bearing polar $\\ce{C-X}$ dipoles, haloalkanes remain **virtually insoluble in water**: breaking strong $\\ce{H2O\\cdots H2O}$ hydrogen bonds demands more energy than the weak new dipole–water interactions release.',
      tables: [
        {
          title: 'NCERT Density Benchmarks at 293 K ($\\text{g mL}^{-1}$)',
          headers: ['Haloalkane Formula', 'Name', 'Density $\\rho$ vs Water ($1.00$)'],
          rows: [
            { cells: ['$\\ce{n-C3H7Cl}$', '1-Chloropropane', '**$0.89$** (Floats above water!)'] },
            { cells: ['$\\ce{n-C3H7Br}$', '1-Bromopropane', '**$1.335$** (Sinks below water)'] },
            { cells: ['$\\ce{n-C3H7I}$', '1-Iodopropane', '**$1.747$** (Dense oily bottom layer)'] },
            { cells: ['$\\ce{CH2Cl2}$ / $\\ce{CHCl3}$ / $\\ce{CCl4}$', 'Polychloromethanes', '**$1.336 < 1.489 < 1.595$** (All sink!)'] },
          ],
        },
      ],
      rapidSummary: [
        'Monochlorides typically float ($\\rho < 1$); Br, I & polychlorides sink; all dissolve cleanly in **organic solvents** (ether/$\\ce{C6H6}$) while separating from water.',
      ],
    },
  ],
  masterSummary: [
    'Boiling points scale with halogen size/polarisability (RI > RBr > RCl > RF) and decrease cleanly with chain branching (1° > 2° > 3°).',
    'Symmetrical p-dichlorobenzene jumps to mp 325 K despite μ = 0; bromo, iodo, and polychloro halides sink below water while failing to break water H-bonds.',
  ],
  revisionChecklist: [
    'Order bromoethane, bromoform, chloromethane, and dibromomethane by boiling point and density.',
    'Explain why haloalkanes dissolve better in diethyl ether or hexane than in liquid water.',
  ],
};
