import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_ISOMERISM: ChemTopicData = {
  id: 'ch6-topic-04',
  number: 4,
  title: 'Isomerism in Coordination Compounds',
  shortTitle: 'Coordination Isomerism',
  priority: 'Very High',
  estimatedMinutes: 35,
  recommendedModulesLabel: '6 Modules (4.1–4.6)',
  syllabusCoverage: [
    'Master branching taxonomy: Structural (Ionization, Hydrate/Solvate, Linkage, Coordination) vs Stereoisomerism',
    'Wet-lab tests discriminating Ionization (Ag⁺/Ba²⁺), Solvate (CrCl₃·6H₂O) & Linkage (NO₂⁻/ONO⁻) pairs',
    'Geometrical isomerism in CN=4: why Tetrahedral lacks cis/trans while Sq. Planar (Ma₂b₂, Ma₂bc, Mabcd) blooms',
    'Octahedral geometrical isomers: Ma₄b₂ (cis/trans), Ma₃b₃ (fac/mer), M(AA)₂a₂ & Ma₂b₂c₂ / Mabcdef counts',
    'Optical activity ($d/l$ mirror enantiomers): chirality criteria (no σ or i) across [M(AA)₃], cis-[M(AA)₂a₂], Mabcd(Td)',
    'Total stereoisomer summation (geometrical + active enantiomer pairs) without double-counting achiral trans/fac!',
  ],
  overviewSummary:
    'Exhaustively classifies structural and 3D spatial isomers—arming you with deterministic 3D SO(3) visualization, wet-lab identification, symmetry checks (σ, i) for chirality, and high-yield isomer-count tables.',
  modules: [
    {
      id: 'mod-6-4-1',
      code: '4.1',
      title: 'Structural Framework: Ionization & Hydrate / Solvate Isomerism',
      shortTitle: 'Ionization & Hydrate',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Structural isomers share identical empirical formula yet differ in **chemical connectivity** (which ligands sit inside vs outside the sphere, or which donor atom attaches to the metal) — resolved cleanly via ion-precipitation and dehydration tests.',
      diagrams: ['structural-isomerism-map'],
      interactiveTool: 'structural-ambidentate-lab',
      tables: [
        {
          title: 'The Classic Three Hydrate Isomers of $\\ce{CrCl3\\cdot 6H2O}$',
          headers: ['Complex Formulation', 'Colour', 'AgCl Moles (with $\\ce{AgNO3}$)', 'H₂O Lost Over conc. $\\ce{H2SO4}$'],
          rows: [
            { cells: ['$[\\ce{Cr(H2O)6}]\\ce{Cl3}$', '**Violet**', '$3\\text{ mol}$', '$0\\text{ mol}$ (all $6\\;\\ce{H2O}$ coordinated!)'] },
            { cells: ['$[\\ce{Cr(H2O)5Cl}]\\ce{Cl2}\\cdot\\ce{H2O}$', '**Blue-green**', '$2\\text{ mol}$', '$1\\text{ mol}$ (lattice water)'] },
            { cells: ['$[\\ce{Cr(H2O)4Cl2}]\\ce{Cl}\\cdot 2\\ce{H2O}$', '**Dark green**', '$1\\text{ mol}$', '$2\\text{ mol}$ (lattice water)'] },
          ],
        },
      ],
      rapidSummary: [
        'Ionization isomers exchange an inner anionic ligand with an outer counter-anion ([Co(NH₃)₅Br]SO₄ vs [Co(NH₃)₅(SO₄)]Br).',
        'Hydrate isomers distribute water inside (non-removable by H₂SO₄) vs outside (dehydratable lattice water).',
      ],
    },
    {
      id: 'mod-6-4-2',
      code: '4.2',
      title: 'Linkage Isomerism (Ambidentate) & Coordination Sphere Exchange',
      shortTitle: 'Linkage & Coordination',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Linkage isomerism** occurs strictly with **ambidentate ligands** bonding via alternate donor atoms ($\\ce{NO2-}$ N vs O; $\\ce{SCN-}$ S vs N), while **coordination isomerism** swaps ligands cleanly between cationic and anionic complex spheres.',
      keyPoints: [
        {
          id: 'kp-6-4-2a',
          text: '**Jørgensen’s Iconic Pair ($\\ce{NO2-}$):** $[\\ce{Co(NH3)5(NO2)}]\\ce{Cl2}$ (**Yellow-brown**, N-bonded nitrito-$\\kappa N$) vs $[\\ce{Co(NH3)5(ONO)}]\\ce{Cl2}$ (**Red**, O-bonded nitrito-$\\kappa O$). Sunlight converts the red $\\kappa O$ isomer back into yellow $\\kappa N$!',
        },
        {
          id: 'kp-6-4-2b',
          text: '**Coordination vs Coordination-Position:** Complete cation-anion exchange: $[\\ce{Co(NH3)6}][\\ce{Cr(CN)6}] \\leftrightarrow [\\ce{Cr(NH3)6}][\\ce{Co(CN)6}]$ (or same-metal $[\\ce{Pt(NH3)4}][\\ce{PtCl4}] \\leftrightarrow [\\ce{Pt(NH3)3Cl}][\\ce{Pt(NH3)Cl3}]$!).',
        },
      ],
      rapidSummary: [
        'Linkage isomerism requires at least one ambidentate ligand (NO₂⁻, SCN⁻, CN⁻, S₂O₃²⁻).',
        'Coordination isomerism occurs ONLY when both cation AND anion are coordination entities.',
      ],
    },
    {
      id: 'mod-6-4-3',
      code: '4.3',
      title: 'Geometrical Isomerism in CN = 4: Square Planar vs Tetrahedral Symmetry',
      shortTitle: 'Square Planar cis/trans',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A regular **tetrahedron has ALL four vertices equidistant ($109.5^\\circ$) $\\implies$ ZERO geometrical isomers** ($Ma_2b_2$ tetrahedral has only 1 form!); conversely, flat **square planar complexes** differentiate $90^\\circ$ (*cis*) vs $180^\\circ$ (*trans*) angles cleanly.',
      diagrams: ['cis-trans-fac-mer'],
      tables: [
        {
          title: 'CN = 4 Isomer Matrix (Square Planar vs Tetrahedral)',
          headers: ['Formula Type', 'Square Planar Geom. Isomers', 'Square Planar Opt. Active?', 'Tetrahedral Note'],
          rows: [
            { cells: ['$Ma_4,\\;Ma_3b$', '$1$ (None — all symmetric)', 'No ($\\sigma$ molecular plane)', 'Always $1$ isomer, achiral'] },
            { cells: ['$Ma_2b_2$', '**$2$** (*cis* $90^\\circ$ & *trans* $180^\\circ$)', 'No ($\\sigma_h$ plane in molecule!)', '**$1$ isomer only** (all positions equiv!)'] },
            { cells: ['$Ma_2bc$', '**$2$** (*cis* $a$ vs *trans* $a$)', 'No', '$1$ isomer, achiral'] },
            { cells: ['$Mabcd$', '**$3$** (fix $a$, vary trans to $b, c, d$!)', 'No (flat ring $\\sigma_h$!)', '**$0$ geom, BUT $2$ optical ($d/l$) chiral!**'] },
            { cells: ['$M(AB)_2$ (e.g. $[\\ce{Pt(gly)2}]$)', '**$2$** (*cis* vs *trans* $\\text{N/O}$)', 'No', 'Chiral ONLY in tetrahedral $M(AB)_2$ ($2$ enantiomers!)'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-6-4-3',
          trap: 'Writing Cis/Trans isomers for **tetrahedral** $[\\ce{Ni(CO)2Cl2}]$ or calling **square-planar** $Mabcd$ optically active!',
          correction: '1) **Tetrahedral complexes NEVER show geometrical isomerism**! 2) ALL flat square-planar complexes contain the molecular mirror plane $\\sigma_h$ and are **optically inactive** (unless bearing a chiral organic ligand!). Only tetrahedral **$Mabcd$** or **$M(AB)_2$** exhibits enantiomers!',
        },
      ],
      rapidSummary: [
        'Square planar M(a₂b₂) → 2 (cis, trans); Mabcd → 3 geometrical isomers (trick: anchor ‘a’ and cycle ‘b, c, d’ trans to ‘a’!).',
        'Tetrahedral has ZERO geometrical isomerism; tetrahedral Mabcd (4 distinct ligands) IS optically active (d/l)!',
      ],
    },
    {
      id: 'mod-6-4-4',
      code: '4.4',
      title: 'Octahedral Geometrical Isomerism: *cis/trans* & *fac/mer*',
      shortTitle: 'Octahedral fac/mer',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Octahedral CN = 6 splits pairs into $90^\\circ$ adjacent (*cis*) vs $180^\\circ$ opposite (*trans*), while **tri-substituted $Ma_3b_3$** uniquely exhibits **facial (*fac*, 3 identical ligands sharing one triangular face at $90^\\circ$) vs meridional (*mer*, spanning an equatorial edge $90^\\circ/90^\\circ/180^\\circ$)**.',
      interactiveTool: 'stereo-3d-isomer-lab',
      keyPoints: [
        {
          id: 'kp-6-4-4a',
          text: '**Spanning Condition for Symmetrical Bidentates (`en`, `ox`):** Small 5-membered bidentates ALWAYS bridge adjacent **$90^\\circ$ cis edges** (can never stretch $180^\\circ$ across the metal!).',
        },
        {
          id: 'kp-6-4-4b',
          text: '**Instant Octahedral Geom Counts:** $Ma_6 (1)$, $Ma_5b (1)$, **$Ma_4b_2 (2$: cis/trans)**, **$Ma_4bc (2)$**, **$Ma_3b_3 (2$: fac/mer)**, **$M(AA)_2a_2 (2$: cis/trans)**, **$Ma_3b_2c (3)$**, **$Ma_2b_2c_2 (5)$**, **$Mabcdef (15\\text{ geom} = 30\\text{ total stereo!})$**.',
        },
      ],
      rapidSummary: [
        'fac isomer: 3 identical ligands all 90° to one another (1 triangular face); mer isomer: T-shaped (two at 180°, third at 90°).',
        'Both fac-[Ma₃b₃] and mer-[Ma₃b₃] contain planes of symmetry and are strictly optically INACTIVE.',
      ],
    },
    {
      id: 'mod-6-4-5',
      code: '4.5',
      title: 'Optical Isomerism ($d/l$ Mirror Enantiomers) & Symmetry Disqualifier Check',
      shortTitle: 'Optical Chirality (d/l)',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'A complex is **chiral (optically active)** — forming non-superimposable $d\\,(+)$ and $l\\,(-)$ mirror images — if and ONLY if it lacks **BOTH any mirror plane ($\\sigma$) AND an inversion center ($i$)**; most commonly seen in **$[M(AA)_3]$** and ***cis*-$[M(AA)_2a_2]$ / *cis*-$[M(AA)_2ab]$**.',
      diagrams: ['optical-enantiomers-mirror'],
      workedExamples: [
        {
          id: 'ex-6-4-5',
          title: 'Identifying Optical Activity Across Eight IAT Suspects',
          prompt:
            'State which of $[\\ce{Co(en)3}]^{3+}$, $\\text{cis-}[\\ce{Co(en)2Cl2}]^+$, $\\text{trans-}[\\ce{Co(en)2Cl2}]^+$, $[\\ce{Fe(C2O4)3}]^{3-}$, $\\text{cis-}[\\ce{Co(NH3)4Cl2}]^+$, and $[\\ce{PtCl2(NH3)2}]$ show optical isomerism.',
          steps: [
            '$[\\ce{Co(en)3}]^{3+}$ and $[\\ce{Fe(C2O4)3}]^{3-}$ ($[M(AA)_3]$ 3-bladed propellers): NO $\\sigma$ plane, NO $i$ center $\\implies$ **Optically active ($d, l$ pair)**.',
            '$\\text{cis-}[\\ce{Co(en)2Cl2}]^+$: lacks $\\sigma$ and $i \\implies$ **Optically active ($d, l$ pair)**.',
            '$\\text{trans-}[\\ce{Co(en)2Cl2}]^+$: contains molecular $\\sigma$ plane bisecting $\\text{Cl–Co–Cl}$ AND $i$ center at $\\text{Co} \\implies$ **Optically INACTIVE**!',
            '$\\text{cis-}[\\ce{Co(NH3)4Cl2}]^+$ ($\\sigma$ bisecting $\\text{Cl}$s) & flat $[\\ce{PtCl2(NH3)2}]$ ($\\sigma_h$ molecular plane) $\\implies$ **Optically INACTIVE**!',
          ],
          finalAnswerLatex: '\\text{Optically Active}: [\\ce{Co(en)3}]^{3+},\\; [\\ce{Fe(ox)3}]^{3-},\\; \\text{cis-}[\\ce{Co(en)2Cl2}]^+',
          takeaway: 'Never declare *cis*-$Ma_4b_2$ chiral blindly! Unbridged *cis*-$[\\ce{Co(NH3)4Cl2}]^+$ HAS a plane of symmetry passing through the Co–Cl–Cl plane — it takes chelate rings ($\\text{en}$) or $Ma_2b_2c_2$ all-cis geometry to break symmetry!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Guaranteed Optically Active Class: [M(AA)₃], cis-[M(AA)₂a₂], cis-[M(AA)₂ab], [M(AA)a₂b₂] (one isomer), and M(AB)₃ (BOTH fac & mer are chiral!).',
        'Guaranteed Optically INACTIVE (Achiral): trans-[M(AA)₂a₂], ALL [Ma₅b] / [Ma₄b₂], ALL fac/mer-[Ma₃b₃], and ALL planar complexes.',
      ],
    },
    {
      id: 'mod-6-4-6',
      code: '4.6',
      title: 'Total Stereoisomer Counting Mastery (Geometrical + Optical Pairs)',
      shortTitle: 'Isomer Count Table',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'IIT/IAT isomer counting questions sum distinct **achiral stereoisomers** PLUS **$2$ per chiral enantiomeric pair**; watch whether questions ask for **geometrical isomers alone** vs **total stereoisomers**.',
      tables: [
        {
          title: 'High-Frequency Octahedral Stereoisomer Count Table',
          headers: ['Formula Pattern', 'Geom. Isomers', 'Optically Active Forms', 'Total Stereoisomers', 'Mental Check'],
          rows: [
            { cells: ['$[M(AA)_3]$ (e.g. $[\\ce{Co(en)3}]^{3+}$)', '$1$ ($0$ *cis/trans*)', '**$2$** ($1$ $d/l$ pair)', '**$2$**', 'Single $d/l$ propeller pair'] },
            { cells: ['$[M(AA)_2a_2]$ (e.g. $[\\ce{Co(en)2Cl2}]^+$)', '**$2$** (*cis*, *trans*)', '**$2$** (*cis* ONLY; *trans* achiral)', '**$3$** ($d\\text{-}cis, l\\text{-}cis, \\text{trans}$)', 'Classic **3 total** trap!'] },
            { cells: ['$[M(AA)_2ab]$', '**$2$** (*cis*, *trans*)', '**$2$** (*cis* ONLY; *trans* has $\\sigma$!)', '**$3$**', 'Wait: $\\text{trans-}$ $[M(AA)_2ab]$ has $\\sigma$ passing through $a$–$M$–$b$!'] },
            { cells: ['$[M(AA)a_2b_2]$ (e.g. $[\\ce{Co(en)(NH3)2Cl2}]^+$)', '**$3$** (*trans*-$a$, *trans*-$b$, all-*cis*)', '**$2$** (all-*cis* isomer ONLY)', '**$4$**', 'Remember **$3$ geom $\\to 4$ stereo**!'] },
            { cells: ['$[M(AB)_3]$ (e.g. $[\\ce{Cr(gly)3}]$)', '**$2$** (*fac*, *mer*)', '**$4$** (BOTH *fac* & *mer* chiral!)', '**$4$**', 'Both $fac$ and $mer$ give $d/l$ pairs!'] },
            { cells: ['$[Ma_2b_2c_2]$ (e.g. $[\\ce{Pt(NH3)2(py)2Cl2}]^{2+}$)', '**$5$**', '**$2$** (the all-*cis* isomer!)', '**$6$**', 'Famous **5 geom, 6 stereo** case!'] },
          ],
        },
      ],
      rapidSummary: [
        'Quick Check Counts (Geom | Total Stereo): [M(AA)₃] (1 | 2); [M(AA)₂a₂] (2 | 3); [M(AA)a₂b₂] (3 | 4); [M(AB)₃] (2 | 4); [Ma₂b₂c₂] (5 | 6).',
        'Verify wording carefully: "number of geometrical isomers" vs "total number of stereoisomers".',
      ],
    },
  ],
  masterSummary: [
    'Four structural classes: Ionization (Ag⁺ vs Ba²⁺), Hydrate (CrCl₃·6H₂O), Linkage (ambidentate NO₂⁻/SCN⁻), and Coordination sphere swap.',
    'Geometrical: Sq. Planar Ma₂b₂ (2), Mabcd (3); Tetrahedral = ZERO geom; Octahedral Ma₄b₂ (cis/trans), Ma₃b₃ (fac/mer).',
    'Chiral complexes lack BOTH mirror planes (σ) and inversion centers (i): [M(AA)₃] = 2, [M(AA)₂a₂] = 3 total, [M(AB)₃] = 4 total.',
  ],
  revisionChecklist: [
    'Distinguish all 3 hydrate isomers of CrCl₃·6H₂O via colour, AgCl moles, and H₂SO₄ dehydration.',
    'Sketch cis/trans vs fac/mer cleanly and verify symmetry planes on trans-[Co(en)₂Cl₂]⁺ vs cis-[Co(en)₂Cl₂]⁺.',
    'Recall exact geom vs total stereoisomer counts for M(AA)₃, M(AA)₂a₂, M(AA)a₂b₂, M(AB)₃, and Ma₂b₂c₂.',
  ],
};
