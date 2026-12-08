import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_GENERAL_INTRO_TETRAVALENCE: ChemTopicData = {
  id: 'ch13-topic-01',
  number: 1,
  title: 'General Introduction & Tetravalence: Shapes of Organic Compounds',
  shortTitle: 'Tetravalence & Shapes',
  priority: 'Very High',
  estimatedMinutes: 16,
  recommendedModulesLabel: '4 Modules (1.1–1.4)',
  syllabusCoverage: [
    'History of Organic Synthesis: Refutation of Vital Force Theory (Wöhler, Kolbe, Berthelot)',
    'Tetravalence & Catenation of Carbon ($sp^3$, $sp^2$, $sp$ Hybrid Orbitals)',
    '% $s$-Character Scaling with Bond Length, Bond Angle, Bond Enthalpy & Electronegativity',
    'Counting $\\sigma$ & $\\pi$ Bonds in Acyclic, Cyclic & Cumulated Systems (Allene Coplanarity)',
  ],
  overviewSummary:
    'Traces the birth of synthetic organic chemistry and establishes how carbon sp³, sp², and sp hybridisation governs molecular geometry, electronegativity, bond length, and π-electron orthogonality.',
  modules: [
    {
      id: 'mod-13-1-1',
      code: '1.1',
      title: 'General Introduction, Vital Force Refutation & Catenation',
      shortTitle: 'General Introduction',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Historically, Berzelius proposed that organic compounds required a mysterious **Vital Force** inside living organisms. In 1828, **F. Wöhler** shattered this dogma by synthesising urea from inorganic ammonium cyanate on heating, followed by **Kolbe** (acetic acid, 1845) and **Berthelot** (methane, 1856).',
      chemicalEquations: [
        {
          id: 'eq-13-1-1',
          title: 'Wöhler Urea Synthesis (1828 Benchmark)',
          ce: 'NH4CNO ->[\\Delta] NH2CONH2',
          note: 'Ammonium cyanate (inorganic salt) isomerises cleanly into urea (first lab organic synthesis from inorganic salts).',
        },
      ],
      keyPoints: [
        {
          id: 'kp-13-1-1',
          text: '**Catenation & Tetravalence:** Carbon forms strong covalent $\\ce{C-C}$ single, double, and triple chains/rings plus strong bonds with $\\ce{H, O, N, S, X}$.',
        },
        {
          id: 'kp-13-1-2',
          text: 'Carbonates ($\\ce{CO3^{2-}}$), bicarbonates ($\\ce{HCO3^-}$), cyanides ($\\ce{CN^-}$), carbides, and oxides ($\\ce{CO, CO2}$) are traditionally classified under **inorganic** chemistry.',
        },
      ],
      rapidSummary: [
        'Wöhler: $\\ce{NH4CNO ->[\\Delta] NH2CONH2}$; Kolbe: acetic acid; Berthelot: methane.',
      ],
    },
    {
      id: 'mod-13-1-2',
      code: '1.2',
      title: 'Hybridisation ($sp^3, sp^2, sp$) & 3D Molecular Shapes',
      shortTitle: 'Carbon Hybridisation',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A ground-state carbon ($2s^2 2p^2$) promotes one $2s$ electron into $2p$ and mixes $s$ + $p$ orbitals to match its four covalent bonds. More $s$-character pulls electron density closer to the nucleus, shortening bonds, widening bond angles, and raising carbon electronegativity.',
      diagrams: ['org-hybridisation-orbitals-shapes'],
      diagramCaptions: {
        'org-hybridisation-orbitals-shapes': 'sp³ tetrahedral (109.5°), sp² trigonal planar (120°), and sp linear (180°) with bond lengths and relative EN.',
      },
      interactiveTool: 'hybridisation-sigma-pi-lab',
      tables: [
        {
          title: 'Carbon Hybridisation Quantitative Reference',
          headers: ['State', '% s-Char', 'Geometry (Angle)', 'C–C / C–H (pm)', 'Approx. EN'],
          rows: [
            { cells: ['$sp^3$', '$25\\%$', 'Tetrahedral ($109.5^\\circ$)', '$154$ / $109$', '$2.48$'] },
            { cells: ['$sp^2$', '$33.3\\%$', 'Trigonal planar ($120^\\circ$)', '$134$ / $108$', '$2.75$'] },
            { cells: ['$sp$', '$50\\%$', 'Linear ($180^\\circ$)', '$120$ / $106$', '$3.29$'] },
          ],
        },
      ],
      rapidSummary: [
        'Higher $\\%\\,s$ $\\implies$ higher electronegativity ($sp > sp^2 > sp^3$), shorter & stronger bonds ($\\ce{H-C#C-H}$ is weakly acidic!).',
      ],
    },
    {
      id: 'mod-13-1-3',
      code: '1.3',
      title: 'Counting $\\sigma$ & $\\pi$ Bonds Across Complex Chains',
      shortTitle: 'Sigma & Pi Counting',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Every single covalent link holds **$1\\,\\sigma$ bond**; a double bond contains **$1\\,\\sigma + 1\\,\\pi$**, and a triple bond contains **$1\\,\\sigma + 2\\,\\pi$**. Always expand implicit $\\ce{C-H}$ and nitrile ($\\ce{-C#N}$) or carbonyl ($\\ce{C=O}$) bonds before summing.',
      formulas: [
        {
          id: 'f-13-1-3',
          title: 'Sigma & Pi Summation Relations',
          latex: 'n_{\\sigma} = N_{\\text{single}} + N_{\\text{double}} + N_{\\text{triple}} = (A - 1 + R) \\text{ for cyclic rings}, \\qquad n_{\\pi} = N_{\\text{double}} + 2\\,N_{\\text{triple}}',
          symbols: '$A$ = total atoms in molecule, $R$ = number of independent cycles (rings)',
          units: 'Dimensionless bond counts',
          commonMistake: 'Forgetting implicit hydrogens attached to carbons or omitting $\\pi$ bonds inside $\\ce{-CN}$, $\\ce{-NO2}$, or $\\ce{-COOH}$!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-13-1-3',
          title: 'NCERT Benchmark: Tetracyanoethylene $(\\ce{CN})_2\\ce{C=C}(\\ce{CN})_2$',
          prompt: 'Count total $\\sigma$ and $\\pi$ bonds and state carbon hybridisations in $\\ce{H2C=CH-C#N}$ (acrylonitrile) and tetracyanoethylene.',
          steps: [
            'Acrylonitrile expanded: $3\\text{ C-H} + 2\\text{ C-C} + 1\\text{ C-N}$ links $= 6\\,\\sigma$; $1\\text{ C=C}$ ($1\\,\\pi$) $+ 1\\text{ C}\\equiv\\text{N}$ ($2\\,\\pi$) $= 3\\,\\pi$.',
            'Carbon hybridisations in $\\ce{H2C=CH-CN}$: $\\text{C}_3(sp^2)$, $\\text{C}_2(sp^2)$, $\\text{C}_1(sp)$.',
            'Tetracyanoethylene $\\ce{(NC)2C=C(CN)2}$: $10\\text{ atoms}$, acyclic ($R=0$) $\\implies \\sigma = 10 - 1 = 9\\,\\sigma$, plus $1(\\ce{C=C}) + 4\\times 2(\\ce{C#N}) = 9\\,\\pi$!',
          ],
          finalAnswerLatex: '\\ce{CH2=CH-CN}:\\; 6\\sigma,\\;3\\pi; \\qquad \\ce{(CN)2C=C(CN)2}:\\; 9\\sigma,\\;9\\pi',
          takeaway: 'Using $n_\\sigma = A - 1 + R$ catches every hidden C–H and C–C single link without miscounting.',
        },
      ],
      rapidSummary: [
        'For cyclic benzene ($\\ce{C6H6}$): $A=12, R=1 \\implies \\sigma = 12 - 1 + 1 = 12\\,\\sigma$ and $3\\,\\pi$.',
      ],
    },
    {
      id: 'mod-13-1-4',
      code: '1.4',
      title: 'Restricted Rotation, Cumulated Allenes & Planarity Traps',
      shortTitle: 'Allenes & Planarity',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Sideways overlap of unhybridised $p$-orbitals locks atoms around $\\ce{C=C}$ into a rigid **planar** slice because rotation would break the $\\pi$-bond. However, in **allene** ($\\ce{H2C=C=CH2}$), the central $sp$ carbon uses **two orthogonal $p$-orbitals** ($p_y, p_z$), twisting the two terminal $\\ce{CH2}$ planes by **$90^\\circ$**!',
      keyPoints: [
        {
          id: 'kp-13-1-4a',
          text: 'Allene ($\\ce{CH2=C=CH2}$) is **non-planar** despite every carbon having double-bond character ($sp^2$–$sp$–$sp^2$).',
        },
        {
          id: 'kp-13-1-4b',
          text: 'Cumulenes with an **even** number of adjacent double bonds (2, 4, …) have terminal groups in **perpendicular** planes (optically active when $ab\\ce{C=C=C}ab$!); an **odd** number (1, 3, …) restores coplanarity ($cis/trans$)!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Allene ($\\ce{H2C=C=CH2}$): non-planar; two $\\ce{CH2}$ planes stand at $90^\\circ$ due to orthogonal $p$-orbitals on central $sp$ C.',
      ],
    },
  ],
  masterSummary: [
    'Wöhler (1828) converted ammonium cyanate into urea, refuting the vital force theory.',
    'Higher $s$-character ($sp > sp^2 > sp^3$) gives larger bond angles, shorter C–C/C–H lengths, and stronger acidity of $\\ce{-C#C-H}$.',
    'Universal $\\sigma$-bond identity: $n_\\sigma = \\text{Atoms} - 1 + \\text{Rings}$.',
  ],
  revisionChecklist: [
    'Determine hybridisation of every carbon in mixed chains (e.g., $\\ce{CH2=C=O}$, $\\ce{CH3CONH2}$ — note amide N lone pair delocalisation makes it $sp^2$!).',
    'Verify $\\sigma$ and $\\pi$ totals using both explicit drawing and $A - 1 + R$.',
  ],
};
