import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_TERMS: ChemTopicData = {
  id: 'ch6-topic-02',
  number: 2,
  title: 'Definitions of Some Important Terms Pertaining to Coordination Compounds',
  shortTitle: 'Ligands & Important Terms',
  priority: 'Very High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '5 Modules (2.1–2.5)',
  syllabusCoverage: [
    'Coordination entity, central atom/ion (Lewis acid) & coordination sphere vs ionization counter-ions',
    'Ligands: denticity (unidentate, bidentate, polydentate EDTA⁴⁻) & flexidenticity (SO₄²⁻, CO₃²⁻)',
    'Ambidentate ligands (NO₂⁻, SCN⁻, CN⁻) vs chelating ligands & thermodynamic chelate effect',
    'Coordination number (CN = Σ nᵢdᵢ), central oxidation number & homoleptic vs heteroleptic complexes',
    'Coordination polyhedra across CN = 2, 3, 4 (Td & D₄h), 5 (TBP & Sq. Pyr.), and 6 (Oh)',
  ],
  overviewSummary:
    'Builds precision around core coordination vocabulary—denticity, chelation, ambidenticity, CN calculation with polydentates, oxidation number determination, and spatial coordination polyhedra.',
  modules: [
    {
      id: 'mod-6-2-1',
      code: '2.1',
      title: 'Coordination Entity, Central Atom & Coordination Sphere vs Counter-Ions',
      shortTitle: 'Sphere & Entities',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **coordination entity** comprises a central metal atom/ion (Lewis **acid** accepting lone pairs) surrounded covalently by a fixed array of donor ions or molecules (**ligands**, Lewis **bases**), enclosed inside square brackets as the **coordination sphere** separate from outer **ionizable counter-ions**.',
      definitions: [
        {
          term: 'Coordination Entity vs Coordination Sphere',
          definition:
            'The **coordination entity** is the discrete species $[\\text{CoCl}_3(\\text{NH}_3)_3]$ or $[\\text{Ni}(\\text{CO})_4]$ or ion $[\\text{Fe}(\\text{CN})_6]^{4-}$; the **coordination sphere** denotes the central metal plus attached ligands written inside square brackets with net entity charge.',
        },
        {
          term: 'Homoleptic vs Heteroleptic Complexes',
          definition:
            '**Homoleptic** complexes bind ONLY one kind of donor ligand (e.g., $[\\ce{Co(NH3)6}]^{3+},\\;\\ce{Ni(CO)4}$), whereas **heteroleptic** complexes bind two or more distinct ligands (e.g., $[\\ce{Co(NH3)4Cl2}]^+$).',
        },
      ],
      rapidSummary: [
        'Metal = Lewis acid acceptor (vacant d/s/p orbitals); Ligand = Lewis base lone-pair donor.',
        'Everything inside [ ... ] resists ionization; outside species act as counter-ions.',
      ],
    },
    {
      id: 'mod-6-2-2',
      code: '2.2',
      title: 'Ligand Classification by Denticity & Polydentate / Flexidentate Examples',
      shortTitle: 'Denticity & EDTA⁴⁻',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Denticity ($d_i$)** counts the number of donor atoms within a **single ligand** bound simultaneously to the central metal — scaling from **unidentate ($d=1$)** and **bidentate ($d=2$)** up to **hexadentate $\\text{EDTA}^{4-}$ ($2\\text{ N} + 4\\text{ O}$)**.',
      tables: [
        {
          title: 'Essential Ligand Registry by Denticity & Charge',
          headers: ['Class ($d_i$)', 'Ligand & Formula', 'Donor Atoms', 'Charge', 'Exam Note'],
          rows: [
            { cells: ['Unidentate ($1$)', '$\\ce{NH3},\\;\\ce{H2O},\\;\\ce{CO},\\;\\ce{Cl-},\\;\\ce{CN-}$', '1 atom', '$0$ or $-1$', 'One lone-pair site coordinated'] },
            { cells: ['Bidentate ($2$)', '$\\mathbf{en}$ (ethane-1,2-diamine)', '$2\\text{ N}$', '$0$', 'Forms stable 5-membered ring'] },
            { cells: ['Bidentate ($2$)', '$\\mathbf{ox}$ / $\\ce{C2O4^2-}$ (oxalato), **DMG$^-$**', '$2\\text{ O}$ / $2\\text{ N}$', '$-2$ / $-1$', 'Careful: neutral **DMG** loses $1\\text{ H}^+$ $\\implies$ $-1$!'] },
            { cells: ['Bidentate ($2$)', '**gly$^-$** (glycinato, unsymmetric **AB**)', '$1\\text{ N},\\;1\\text{ O}$', '$-1$', 'Unsymmetrical bidentate $\\implies$ chiral isomers!'] },
            { cells: ['Tridentate ($3$)', '**dien** ($\\text{H}_2\\text{NCH}_2\\text{CH}_2)_2\\text{NH}$', '$3\\text{ N}$', '$0$', 'Three amine N donors'] },
            { cells: ['Tetradentate ($4$)', '**trien** / Nitrilotriacetate ($\\text{NTA}^{3-}$)', '$4\\text{ N}$ / $1\\text{ N}+3\\text{ O}$', '$0$ / $-3$', 'Four donor grips'] },
            { cells: ['Hexadentate ($6$)', '$\\mathbf{EDTA^{4-}}$', '$\\mathbf{2\\text{ N} + 4\\text{ O}^-}$', '$\\mathbf{-4}$', 'Enwraps metal via **5 chelate rings**!'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-6-2-2',
          trap: 'Treating **hydrazine ($\\ce{N2H4}$)** as bidentate or treating **$\\ce{EDTA^{4-}}$** as always hexadentate regardless of complex.',
          correction: '1) Adjacent N–N in $\\ce{N2H4}$ cannot bite one metal in a 3-membered strain ring $\\implies$ **hydrazine is UNIDENTATE ($d=1$)**! 2) **Flexidentate** ligands adjust denticity ($\\ce{SO4^2-},\\;\\ce{CO3^2-}$ can be $1$ or $2$; in $[\\ce{Co(EDTA)Cl}]^{2-}$, protonated/blocked $\\text{EDTA}$ acts **pentadentate $d=5$**)!',
        },
      ],
      rapidSummary: [
        'Common bidentates: en (0), ox²⁻ (−2), acac⁻ (−1), dmg⁻ (−1), gly⁻ (−1), bipy/phen (0).',
        'EDTA⁴⁻ has 6 donors (2 N + 4 O⁻) forming 5 chelate rings; N₂H₄ is monodentate (3-ring strain!).',
      ],
    },
    {
      id: 'mod-6-2-3',
      code: '2.3',
      title: 'Ambidentate Ligands vs Chelate Ligands & The Thermodynamic Chelate Effect',
      shortTitle: 'Ambidentate & Chelate',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Ambidentate ligands** possess two distinct donor atoms yet coordinate through **only ONE at a time** ($\\text{M–NO}_2$ vs $\\text{M–ONO}$), whereas **chelating ligands** grip one metal through **two or more donors simultaneously**, generating closed rings with huge **entropy-driven stability**.',
      diagrams: ['ligand-denticity-chelate'],
      keyPoints: [
        {
          id: 'kp-6-2-3a',
          text: '**Ambidentate Quartet ($d=1$ ONLY):** $\\ce{NO2-}$ ($\\kappa N$ vs $\\kappa O$), $\\ce{SCN-}$ ($\\kappa S$ vs $\\kappa N$), $\\ce{CN-}$ ($\\kappa C$ vs $\\kappa N$), and $\\ce{S2O3^2-}$ ($\\kappa S$ vs $\\kappa O$). *Caution: Do NOT call ambidentate ligands bidentate unless bridging!*',
        },
        {
          id: 'kp-6-2-3b',
          text: '**Why Chelation Multiplies Stability ($\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$):** Replacing six monodentate $\\ce{NH3}$ molecules with three bidentate $\\text{en}$ increases free solute species from $4$ to $7$ (**$\\Delta S^\\circ \\gg 0$**) and creates strain-free **5- or 6-membered rings** ($[\\text{Ni(en)}_3]^{2+}$ has $\\log\\beta \\approx 18.3$ vs $[\\text{Ni(NH}_3)_6]^{2+} \\approx 8.6$)!',
        },
      ],
      rapidSummary: [
        'Ambidentate ≠ Bidentate: ambidentate uses EITHER donor one at a time (NO₂⁻, SCN⁻, CN⁻).',
        'Chelate effect is overwhelmingly ENTROPY-driven (+ΔS°): 5- & 6-membered chelate rings maximize stability.',
      ],
    },
    {
      id: 'mod-6-2-4',
      code: '2.4',
      title: 'Coordination Number ($CN = \\sum n_i d_i$) & Central Oxidation Number',
      shortTitle: 'CN & Oxidation Solver',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Coordination Number (CN)** equals total **$\\sigma$-bonded ligand donor connections** attached directly to the central atom ($CN = \\sum n_i d_i$, ignoring $\\pi$-bonds!), NOT total ligand molecule count!',
      interactiveTool: 'ligand-cn-solver-lab',
      formulas: [
        {
          id: 'f-6-2-4',
          title: 'Coordination Number & Algebraic Charge Balance',
          latex: 'CN = \\sum_i n_i \\, d_i, \\qquad \\text{Ox}(\\text{M}) + \\sum_i n_i \\, q_i = Q_{\\text{entity}}',
          symbols: '$n_i$: number of ligand molecules/ions; $d_i$: denticity; $q_i$: ligand charge; $Q_{\\text{entity}}$: net charge on $[\\dots]$ sphere',
          units: 'integer $CN$ ($2..8+$, commonly $4$ or $6$)',
          condition: 'In $[\\ce{Fe(C2O4)3}]^{3-}$, $n=3$ ligands yet $d=2 \\implies CN = 3 \\times 2 = \\mathbf{6}$ (NOT 3!)',
        },
      ],
      workedExamples: [
        {
          id: 'ex-6-2-4',
          title: 'Computing CN, Ox State & $d$-Count in $\\ce{K2[Ni(EDTA)]}$ & $[\\ce{Co(en)2(NH3)Cl}]^{2+}$',
          prompt:
            'Find the Coordination Number and oxidation number of the central metal in (a) $\\ce{K2[Ni(EDTA)]}$, (b) $[\\ce{Fe(C2O4)3}]^{3-}$, and (c) $[\\ce{Pt(en)Cl2}]$.',
          steps: [
            '(a) $\\text{EDTA}^{4-}$ has denticity $6 \\implies CN(\\text{Ni}) = 6$; charge balance: $2(+1) + x + (-4) = 0 \\implies x = +2$ ($\\ce{Ni^2+},\\; d^8$).',
            '(b) Three bidentate $\\ce{C2O4^2-}$ give $CN = 3 \\times 2 = 6$; charge: $x + 3(-2) = -3 \\implies x = +3$ ($\\ce{Fe^3+},\\; d^5$).',
            '(c) One bidentate $\\text{en}$ ($2$) + two $\\ce{Cl-}$ ($2$) $\\implies CN(\\text{Pt}) = 2 + 2 = 4$; charge: $x + 0 + 2(-1) = 0 \\implies x = +2$ ($\\ce{Pt^2+},\\; d^8$ sq. planar!).',
          ],
          finalAnswerLatex: '(a)\\; CN=6,\\;\\text{Ni}(+2); \\qquad (b)\\; CN=6,\\;\\text{Fe}(+3); \\qquad (c)\\; CN=4,\\;\\text{Pt}(+2)',
          takeaway: 'Notice **never multiply ligand count blindly** — always check denticity first (`en = 2`, `ox = 2`, `EDTA = 6`)!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'CN = Σ (ligand count × denticity) = number of sigma donor bonds (not number of ligands!).',
        'Double-check multidentates carefully: [Co(en)₃]³⁺ and [Ca(EDTA)]²⁻ both have CN = 6.',
      ],
    },
    {
      id: 'mod-6-2-5',
      code: '2.5',
      title: 'Coordination Polyhedra Across Coordination Numbers 2 to 6',
      shortTitle: 'Coordination Polyhedra',
      priority: 'Core',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because secondary valencies act along fixed spatial vectors, each Coordination Number generates distinct **polyhedral shapes** controlled by ligand size, repulsion, and $d$-electron configuration.',
      tables: [
        {
          title: 'Spatial Polyhedra Across Coordination Numbers 2–6',
          headers: ['CN', 'Coordination Polyhedron', 'Bond Angle', 'Representative Complex Examples'],
          rows: [
            { cells: ['$2$', 'Linear', '$180^\\circ$', '$[\\ce{Ag(NH3)2}]^+,\\;[\\ce{Au(CN)2}]^-,\\;[\\ce{Ag(CN)2}]^-$'] },
            { cells: ['$3$', 'Trigonal Planar', '$120^\\circ$', '$[\\ce{HgI3}]^-,\\;[\\ce{Cu(CN)3}]^{2-}$'] },
            { cells: ['$4$', '**Tetrahedral** ($sp^3$)', '$109.5^\\circ$', '$\\ce{Ni(CO)4},\\;[\\ce{NiCl4}]^{2-},\\;[\\ce{Zn(NH3)4}]^{2+},\\;[\\ce{MnO4}]^-$'] },
            { cells: ['$4$', '**Square Planar** ($dsp^2$)', '$90^\\circ$', '$[\\ce{Ni(CN)4}]^{2-},\\;[\\ce{PtCl4}]^{2-},\\;[\\ce{Cu(NH3)4}]^{2+},\\;[\\ce{Pt(NH3)2Cl2}]$'] },
            { cells: ['$5$', '**Trigonal Bipyramidal** vs **Sq. Pyramidal**', '$90^\\circ/120^\\circ$', '$\\ce{Fe(CO)5}$ (TBP) vs $[\\ce{VO(acac)2}] / [\\ce{Ni(CN)5}]^{3-}$ (Sq. Pyr.)'] },
            { cells: ['$6$', '**Octahedral** ($d^2sp^3 / sp^3d^2$)', '$90^\\circ/180^\\circ$', '$[\\ce{Co(NH3)6}]^{3+},\\;[\\ce{Cr(NH3)6}]^{3+},\\;[\\ce{Fe(CN)6}]^{4-}$'] },
          ],
        },
      ],
      rapidSummary: [
        'CN = 4 bifurcates cleanly between Tetrahedral (weak-field Ni²⁺, Zn²⁺, Ni(CO)₄) and Square Planar (d⁸ Pt²⁺/Pd²⁺/Au³⁺ & strong-field Ni²⁺).',
        'CN = 6 overwhelmingly adopts regular (or Jahn–Teller distorted) Octahedral geometry.',
      ],
    },
  ],
  masterSummary: [
    'Ligands classify by charge, denticity (1, 2, 3..6), chelation (entropy-driven 5/6-membered rings), and ambidenticity (NO₂⁻, SCN⁻, CN⁻).',
    'CN = Σ nᵢdᵢ counts coordinated sigma donor atoms (6 for [M(en)₃], [M(ox)₃], and [M(EDTA)]).',
    'Primary coordination polyhedra: CN=2 Linear, CN=4 Tetrahedral/Square Planar, CN=5 TBP/Sq. Pyramidal, CN=6 Octahedral.',
  ],
  revisionChecklist: [
    'Identify charge and denticity of en, ox²⁻, gly⁻, dmg⁻, dien, EDTA⁴⁻, and N₂H₄.',
    'Differentiate ambidentate vs chelating vs flexidentate ligands with NCERT examples.',
    'Compute CN, oxidation state, and d^n count for mixed-ligand complexes.',
  ],
};
