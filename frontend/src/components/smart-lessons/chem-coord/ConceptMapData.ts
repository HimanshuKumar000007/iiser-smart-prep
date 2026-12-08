export interface ConceptMapSubConcept {
  id: string;
  title: string;
  shortCue: string;
  formula?: string;
  keyTrap?: string;
  isHighYield?: boolean;
  readTabSection?: string;
}

export interface ConceptMapModule {
  id: string;
  moduleNumber: string;
  title: string;
  shortTitle: string;
  streamId: 'stream-a' | 'stream-b';
  streamTitle: string;
  streamColor: string;
  iconName: 'layers' | 'tag' | 'branch' | 'atom' | 'sparkles' | 'flask';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH6_MODULES (0..11)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'WernerAndIupacVisualizer'
    | 'CoordIsomerismStudioVisualizer'
    | 'CrystalFieldAndVbtVisualizer'
    | 'MetalCarbonylsAndAppsVisualizer';
  subConcepts: ConceptMapSubConcept[];
  pitfalls: string[];
  prerequisites: string[];
  enables: string[];
  position?: { x: number; y: number };
}

export interface MasterFormula {
  id: string;
  name: string;
  category: string;
  latex: string;
  variables: string;
  conditions: string;
  trap: string;
}

export interface ConceptBridge {
  id: string;
  sourceModule: string;
  targetChapter: string;
  relationship: string;
  takeaway: string;
}

export interface MicroChallenge {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export const STREAMS = [
  {
    id: 'stream-a' as const,
    title: 'Stream A: Werner’s Theory, Key Terms, IUPAC Naming & Isomerism',
    shortDesc: 'Primary vs secondary valencies, ligand denticity/CN, systematic IUPAC rules & structural/stereo isomerism',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Bonding (VBT/CFT), Metal Carbonyls & Applications',
    shortDesc: 'Inner/outer hybridisation, Δₒ vs Δₜ CFSE, spin states, colour, σ+π* CO synergic bonding & catalysis/medicine',
    accentColor: '#A855F7',
    bgColor: 'rgba(168, 85, 247, 0.08)',
    borderColor: 'rgba(168, 85, 247, 0.25)',
    modules: ['m4', 'm5', 'm6'],
  },
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Werner’s Theory & Important Coordination Terms',
    shortTitle: 'Werner & Key Terms',
    streamId: 'stream-a',
    streamTitle: 'Foundations, Naming & Isomerism',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 0,
    keyFormula: '\\mathrm{CN} = \\sum n_i d_i, \\qquad \\text{Primary Valency} = \\text{O.S. (ionizable)}, \\qquad \\text{Secondary Valency} = \\mathrm{CN}\\;(\\text{directional})',
    description:
      'Distinguishes double salts (complete dissociation) from intact complex entities, defines primary/secondary valency via CoCl₃·xNH₃ AgCl stoichiometry, and classifies denticity, ambidentate, and chelating ligands.',
    visualizerKey: 'WernerAndIupacVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Werner Primary vs Secondary Valency',
        shortCue: 'CoCl₃·6NH₃→[Co(NH₃)₆]Cl₃ precipitates 3 AgCl (4 ions); CoCl₃·3NH₃→[Co(NH₃)₃Cl₃] precipitates 0 AgCl.',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'Double Salt vs Complex Entity & Denticity',
        shortCue: 'Mohr’s salt yields free Fe²⁺/NH₄⁺/SO₄²⁻ ions, whereas [Fe(CN)₆]⁴⁻ stays intact; CN counts donor sigma bonds (EDTA⁴⁻ is hexadentate).',
        isHighYield: true,
      },
      {
        id: 'm1-s3',
        title: 'Ambidentate, Chelate & Homoleptic Terms',
        shortCue: 'NO₂⁻ (N vs O) and SCN⁻ (S vs N) coordinate via either donor; cyclic chelates gain entropy stability; homoleptic has 1 ligand type.',
        keyTrap: 'Writing CN = count of ligand molecules: for [Co(en)₃]³⁺, 3 bidentate en ligands give CN = 6, NOT 3!',
      },
    ],
    pitfalls: [
      'Confusing coordination number with the subscript of bidentate/hexadentate ligands ([Ca(EDTA)]²⁻ has 1 ligand molecule, CN = 6!).',
      'Counting coordinated Cl⁻ inside square brackets as precipitable by cold AgNO₃.',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
    position: { x: 80, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'IUPAC Nomenclature & Coordination Polyhedra',
    shortTitle: 'IUPAC Nomenclature',
    streamId: 'stream-a',
    streamTitle: 'Foundations, Naming & Isomerism',
    streamColor: '#38BDF8',
    iconName: 'tag',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 3,
    keyFormula: '\\text{Cation before Anion}, \\quad \\text{Ligands alphabetical}, \\quad \\text{Anionic complex metal ends in } \\text{-ate(O.S.)}',
    description:
      'Systematically translates formulas ↔ IUPAC names using alphabetical ligand ordering independent of di-/tri- prefixes, bis/tris/tetrakis brackets, -ido/-o anionic endings, and metal -ate suffixes.',
    visualizerKey: 'WernerAndIupacVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Alphabetical Order & Multiplicative Prefixes',
        shortCue: 'Order ammine ("a") before chlorido ("c") ignoring di/tetra; use bis/tris/tetrakis + () when ligand name itself has di/tri (e.g. ethane-1,2-diamine).',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Anionic Sphere (-ate) vs Neutral/Cationic Metal',
        shortCue: 'Anionic complex uses ferrate, cuprate, argentate, aurate, platinate (e.g. Potassium hexacyanidoferrate(II) for K₄[Fe(CN)₆]).',
        formula: '\\mathrm{O.S.} = q_{\\text{entity}} - \\sum n_i q_i',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: 'Spelling Traps: Ammine vs Amine & κ-Donors',
        shortCue: 'NH₃ is "ammine" (double m), NO₂⁻ is nitrito-κN / nitrito-κO, H₂O is "aqua", CO is "carbonyl", CN⁻ is "cyanido".',
        keyTrap: 'Writing "ferrumate" instead of "ferrate", or using "di(ethylenediamine)" instead of "bis(ethane-1,2-diamine)"!',
      },
    ],
    pitfalls: [
      'Alphabetizing by "d" in "dichlorido" rather than "c" in "chlorido".',
      'Applying the "-ate" suffix to cationic or neutral complexes (e.g., [Ni(CO)₄] is tetracarbonylnickel(0), NOT nickelate(0)!).',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm4'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Structural, Geometrical & Optical Isomerism',
    shortTitle: 'Coordination Isomerism',
    streamId: 'stream-a',
    streamTitle: 'Foundations, Naming & Isomerism',
    streamColor: '#38BDF8',
    iconName: 'branch',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: '\\text{Td } MA_2B_2 \\text{ has NO cis/trans}; \\qquad \\mathrm{cis\\text{-}[Co(en)_2Cl_2]^+} \\text{ is chiral } (d,l); \\qquad \\mathrm{trans} \\text{ has } \\sigma',
    description:
      'Covers ionization, hydrate/solvate, linkage, and coordination structural isomers alongside square-planar/octahedral cis–trans, fac–mer, and optical enantiomerism (Δ/Λ) rules.',
    visualizerKey: 'CoordIsomerismStudioVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Structural: Ionization, Solvate, Linkage, Coord',
        shortCue: 'Swap counterion inside/outside brackets (ionization), lattice vs inner H₂O (hydrate), ambidentate donor (linkage), or cation-anion ligands.',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 'Geometrical: cis–trans (CN 4/6) & fac–mer (MA₃B₃)',
        shortCue: 'Square-planar MA₂B₂/MA₂BC & Mabcd (3 isomers!) vs Octahedral MA₄B₂ (cis/trans) & MA₃B₃ (fac vs mer); Tetrahedral MA₂B₂ has 0 cis/trans.',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'Optical Chirality (Nonsuperimposable Mirror Images)',
        shortCue: 'Common in octahedral chelates: [M(en)₃]³⁺ (2) and cis-[M(en)₂Cl₂]⁺ (2 chiral + 1 achiral trans = 3 total stereoisomers).',
        keyTrap: 'Assuming trans-[Co(en)₂Cl₂]⁺ is optically active or claiming tetrahedral [MA₂B₂] shows cis–trans isomerism!',
      },
    ],
    pitfalls: [
      'Forgetting square-planar Mabcd yields THREE geometrical isomers (pick any reference ligand A and place b, c, or d trans to it).',
      'Confusing fac (all 3 identical ligands at 90° sharing one face) with mer (two identical ligands mutually trans at 180°).',
    ],
    prerequisites: ['m1', 'm2'],
    enables: ['m4', 'm6'],
    position: { x: 760, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Bonding Theories: VBT Hybridisation & CFT Splitting',
    shortTitle: 'VBT & Crystal Field',
    streamId: 'stream-b',
    streamTitle: 'Bonding, Carbonyls & Applications',
    streamColor: '#A855F7',
    iconName: 'atom',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: '\\Delta_t = \\frac{4}{9}\\Delta_o, \\qquad t_{2g}\\;(-0.4\\,\\Delta_o), \\qquad e_g\\;(+0.6\\,\\Delta_o)',
    description:
      'Bridges VBT inner-orbital d²sp³ vs outer-orbital sp³d² and Ni(II) dsp²/sp³ geometries to electrostatic Crystal Field Theory orbital repulsion and barycentre conservation.',
    visualizerKey: 'CrystalFieldAndVbtVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'VBT: Inner d²sp³ vs Outer sp³d² & CN=4 Pairs',
        shortCue: '[Co(NH₃)₆]³⁺ (d²sp³, μ=0) vs [CoF₆]³⁻ (sp³d², 4.90 BM); [Ni(CN)₄]²⁻ (dsp², sq. planar, μ=0) vs [NiCl₄]²⁻ (sp³, tetrahedral, 2.83 BM).',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'Octahedral Splitting (t₂g vs eg Barycentre)',
        shortCue: 'Ligands approach along x,y,z axes repelling d_{x²-y²}, d_{z²} (eg, +0.6 Δₒ) while stabilizing d_{xy}, d_{yz}, d_{xz} (t₂g, -0.4 Δₒ).',
        formula: '\\text{Net weighted shift} = 3(-0.4\\Delta_o) + 2(+0.6\\Delta_o) = 0',
        isHighYield: true,
      },
      {
        id: 'm4-s3',
        title: 'Tetrahedral Inversion & Why Td is High-Spin',
        shortCue: 'In Td, t₂ lies above e (+0.4 Δₜ vs -0.6 Δₜ); because Δₜ ≈ (4/9) Δₒ < P, ordinary tetrahedral complexes NEVER form low-spin states!',
        keyTrap: 'Claiming [CoCl₄]²⁻ or [MnBr₄]²⁻ is low-spin; Δₜ is roughly half of Δₒ so Td is always high-spin!',
      },
    ],
    pitfalls: [
      'Thinking VBT explains colour, temperature-dependent magnetism, or quantitative ligand strength rankings (only CFT/LFT predicts those!).',
      'Predicting square-planar geometry for [NiCl₄]²⁻ or tetrahedral for [PtCl₄]²⁻ (4d/5d d⁸ ions are ALWAYS square planar regardless of ligand).',
    ],
    prerequisites: ['m2'],
    enables: ['m5', 'm6'],
    position: { x: 80, y: 420 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'CFSE, Spectrochemical Series, Spin States & Colour',
    shortTitle: 'CFSE & Colour',
    streamId: 'stream-b',
    streamTitle: 'Bonding, Carbonyls & Applications',
    streamColor: '#A855F7',
    iconName: 'sparkles',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 9,
    keyFormula: '\\mathrm{CFSE}_{\\text{oct}} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + mP, \\qquad \\Delta E = \\frac{hc}{\\lambda_{\\text{abs}}}',
    description:
      'Resolves Δₒ vs pairing energy P competition across d⁴–d⁷ configurations, compares [Fe(H₂O)₆]²⁺ vs [Fe(CN)₆]⁴⁻ magnetic moments, and links visible d–d absorption to transmitted complementary colours.',
    visualizerKey: 'CrystalFieldAndVbtVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Spectrochemical Series (I⁻ → CO)',
        shortCue: 'I⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < edta⁴⁻ < NH₃ < en < CN⁻ < CO.',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Δₒ vs P: High-Spin vs Low-Spin d⁴–d⁷',
        shortCue: 'Δₒ < P gives weak-field high-spin (e.g. [Fe(H₂O)₆]²⁺ t₂g⁴eg², 4 unpaired); Δₒ > P gives strong-field low-spin ([Fe(CN)₆]⁴⁻ t₂g⁶, 0 unpaired).',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'd–d Colour Origin & Complementary Light',
        shortCue: '[Ti(H₂O)₆]³⁺ (d¹) absorbs ~500 nm green-blue → appears violet; stronger ligands increase Δₒ (shorter λ absorbed); anhydrous CuSO₄ or d⁰/d¹⁰ are colourless.',
        keyTrap: 'Claiming anhydrous CuSO₄ is blue: removing H₂O collapses Δ splitting so no visible d–d transition occurs (colourless/white!).',
      },
    ],
    pitfalls: [
      'Forgetting the extra pairing energy term (+mP) when comparing total low-spin vs high-spin stability.',
      'Assuming [Co(H₂O)₆]³⁺ is high-spin (the +3 Co³⁺ charge lifts Δₒ above P so it is actually diamagnetic low-spin t₂g⁶!).',
    ],
    prerequisites: ['m4'],
    enables: ['m6'],
    position: { x: 420, y: 420 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Metal Carbonyls, Complex Stability & Applications',
    shortTitle: 'Carbonyls & Uses',
    streamId: 'stream-b',
    streamTitle: 'Bonding, Carbonyls & Applications',
    streamColor: '#A855F7',
    iconName: 'flask',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 10,
    keyFormula: '\\beta_n = K_1 K_2 \\cdots K_n, \\qquad \\text{CO } \\sigma\\text{-donor} + M \\to \\mathrm{CO}(\\pi^*)\\text{ back-bonding}',
    description:
      'Explains synergic σ-donation + M→CO(π*) back-bonding in metal carbonyls (ν_CO, EAN=36, bridged structures), thermodynamic stability constants βₙ & the chelate effect, and analytical/biological/industrial applications.',
    visualizerKey: 'MetalCarbonylsAndAppsVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Synergic Bonding & ν(CO) Isoelectronic Trend',
        shortCue: 'M→CO π* back-bonding strengthens M–C bond and weakens C≡O bond: ν(CO) follows [Mn(CO)₆]⁺ > Cr(CO)₆ > [V(CO)₆]⁻!',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'Carbonyl Structures & Stability βₙ / Chelate Effect',
        shortCue: 'Ni(CO)₄ (Td), Fe(CO)₅ (TBP), Cr(CO)₆ (Oh), Mn₂(CO)₁₀ (1 Mn–Mn, 0 bridge CO), Co₂(CO)₈ (2 μ₂-CO, 1 Co–Co); polydentate chelates spike ΔS° & β.',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'Analysis, Metallurgy, Catalysis & Bio-Complexes',
        shortCue: '[Ni(DMG)₂] red, [Fe(H₂O)₅NO]²⁺ brown ring, EDTA water hardness, cis-[PtCl₂(NH₃)₂] anticancer, [Au(CN)₂]⁻/Mond Ni(CO)₄, Wilkinson [RhCl(PPh₃)₃], Mg²⁺/Fe²⁺/Co³⁺ porphyrins.',
        keyTrap: 'Claiming Mn₂(CO)₁₀ contains bridging CO ligands (only Co₂(CO)₈ has 2 μ₂-CO bridges; Mn₂(CO)₁₀ is joined solely by a direct Mn–Mn bond!).',
      },
    ],
    pitfalls: [
      'Predicting back-bonding strengthens the C≡O bond (filling CO π* antibonding orbital LOWERS C–O bond order and stretches C–O while strengthening M–C!).',
      'Thinking Transplatin has anticancer activity (only cis-[PtCl₂(NH₃)₂] crosslinks adjacent DNA guanines).',
    ],
    prerequisites: ['m3', 'm4', 'm5'],
    enables: [],
    position: { x: 760, y: 420 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Coordination Number from Denticity',
    category: 'Coordination Basics',
    latex: '\\mathrm{CN} = \\sum_{i} n_i \\cdot d_i',
    variables: 'n_i = count of ligand i; d_i = donor atoms bound per molecule',
    conditions: 'Valid for all monodentate (d=1) and chelate (en:2, ox:2, EDTA:6) complexes.',
    trap: 'Do NOT equate CN to total count of ligands: [Fe(C₂O₄)₃]³⁻ has 3 ligands but CN = 6.',
  },
  {
    id: 'mf2',
    name: 'Central Metal Oxidation State',
    category: 'Charge Balance',
    latex: '\\mathrm{O.S.}(M) = q_{\\text{entity}} - \\sum_{i} n_i q_i',
    variables: 'q_entity = complex ion charge; q_i = charge of ligand i',
    conditions: 'Determine q_entity first from external counterions (e.g. K⁺, Cl⁻, SO₄²⁻).',
    trap: 'Neutral ligands (NH₃, H₂O, CO, en, PPh₃) contribute 0 charge, NOT -1.',
  },
  {
    id: 'mf3',
    name: 'Octahedral CFSE Formula',
    category: 'Crystal Field Theory',
    latex: '\\mathrm{CFSE}_{\\text{oct}} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + mP',
    variables: 'n_{t2g}, n_{eg} = orbital electron counts; m = paired sets beyond free-ion pairing',
    conditions: 'Used in weak- vs strong-field crossover (d⁴–d⁷).',
    trap: 'High-spin d⁵ (t₂g³ eg²) and d¹⁰ (t₂g⁶ eg⁴) have zero orbital CFSE = 0 Δₒ.',
  },
  {
    id: 'mf4',
    name: 'Tetrahedral vs Octahedral Splitting Ratio',
    category: 'Crystal Field Theory',
    latex: '\\Delta_t \\approx \\frac{4}{9}\\Delta_o, \\qquad \\mathrm{CFSE}_{\\text{tet}} = (-0.6\\,n_e + 0.4\\,n_{t_2})\\Delta_t',
    variables: 'e = lower doubly degenerate set; t₂ = upper triply degenerate set',
    conditions: 'Same metal, same ligand, same bond distance.',
    trap: 't₂ and e invert compared to octahedral (no "g" subscript since Td lacks inversion i), and Td is ALWAYS high-spin!',
  },
  {
    id: 'mf5',
    name: 'Spin-Only Magnetic Moment',
    category: 'Magnetism',
    latex: '\\mu_{\\text{so}} = \\sqrt{n(n+2)}\\;\\mathrm{BM}',
    variables: 'n = number of unpaired d electrons after high/low spin CFT filling',
    conditions: 'Ignores orbital angular momentum quenching exceptions.',
    trap: 'Low-spin Co³⁺ (d⁶) and Fe(CN)₆⁴⁻ (d⁶) have n = 0 (μ = 0), while [FeF₆]³⁻ (d⁵) has n = 5 (5.92 BM).',
  },
  {
    id: 'mf6',
    name: 'Crystal Field Absorption Energy',
    category: 'Spectroscopy & Colour',
    latex: '\\Delta_o = \\frac{N_A h c}{\\lambda_{\\text{abs}}}',
    variables: 'λ_abs = wavelength of absorbed visible photon causing t₂g → eg jump',
    conditions: 'For coloured ions with d¹–d⁹ and non-zero d–d transitions.',
    trap: 'Observed colour is COMPLEMENTARY to the absorbed wavelength; greater Δₒ means smaller λ_abs.',
  },
  {
    id: 'mf7',
    name: 'Effective Atomic Number (EAN / 18e⁻ Rule)',
    category: 'Metal Carbonyls',
    latex: '\\mathrm{EAN} = Z(M) - \\mathrm{O.S.} + 2\\times(\\text{CN})',
    variables: 'Z(M) = atomic number; 2 e⁻ donated per CO or donor bond (plus 1 e⁻ per M–M bond)',
    conditions: 'Mononuclear 3d carbonyls Ni(CO)₄, Fe(CO)₅, Cr(CO)₆ all give EAN = 36 (Kr).',
    trap: 'In dinuclear Mn₂(CO)₁₀, each Mn also gains +1 e⁻ from the Mn–Mn single bond: 25 + 10 + 1 = 36!',
  },
  {
    id: 'mf8',
    name: 'Carbonyl Synergic π-Backbonding Trend',
    category: 'Metal Carbonyls',
    latex: '\\text{M} \\to \\mathrm{CO}(\\pi^*)\\uparrow \\;\\implies\\; \\text{M–C B.O.}\\uparrow, \\quad \\text{C–O B.O.}\\downarrow, \\quad \\nu(\\mathrm{CO})\\downarrow',
    variables: 'ν(CO) = C–O IR stretching wavenumber (cm⁻¹)',
    conditions: 'Compare isoelectronic series [V(CO)₆]⁻ < Cr(CO)₆ < [Mn(CO)₆]⁺.',
    trap: 'Lower metal oxidation state puts MORE electron density into CO π* antibonding, so [V(CO)₆]⁻ has the WEAKEST C–O bond!',
  },
  {
    id: 'mf9',
    name: 'Overall Formation Constant & Instability Constant',
    category: 'Thermodynamic Stability',
    latex: '\\beta_n = K_1 K_2 \\cdots K_n, \\qquad K_{\\text{inst}} = \\frac{1}{\\beta_n}, \\qquad \\Delta G^\\circ = -RT\\ln \\beta_n',
    variables: 'K_i = stepwise binding constants; β_n = cumulative overall stability',
    conditions: 'Polydentate chelates strongly increase ΔS° and log₁₀(β_n).',
    trap: 'High thermodynamic stability (large β_n) does not guarantee kinetic inertness (rapid vs slow ligand exchange!).',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'M1–M2 (Werner & IUPAC)',
    targetChapter: 'Ionic Equilibrium / Solutions',
    relationship: 'Werner’s total ion count maps directly to van ’t Hoff factor i for osmotic pressure & freezing point depression.',
    takeaway: '[Co(NH₃)₆]Cl₃ gives i ≈ 4 (3 AgCl), whereas [Co(NH₃)₃Cl₃] gives i ≈ 1 (non-electrolyte).',
  },
  {
    id: 'b2',
    sourceModule: 'M3 (Stereoisomerism)',
    targetChapter: 'General Organic Chemistry (Chirality)',
    relationship: 'Coordination stereocenters use exact molecular symmetry criteria (no σ plane, no i centre) just like chiral carbons.',
    takeaway: 'Td Mabcd and cis-[M(en)₂Cl₂]⁺ form non-superimposable d/l enantiomers; trans-[M(en)₂Cl₂]⁺ is achiral.',
  },
  {
    id: 'b3',
    sourceModule: 'M4 (VBT & Hybridisation)',
    targetChapter: 'Ch 04: Chemical Bonding',
    relationship: 'Octahedral d²sp³/sp³d² and square-planar dsp² extend hybridisation by pairing ligands along x, y, z axes.',
    takeaway: 'Unlike main-group sp³d², low-spin transition complexes use inner (n−1)d orbitals (d²sp³).',
  },
  {
    id: 'b4',
    sourceModule: 'M5 (CFSE, Spin & Colour)',
    targetChapter: 'Ch 05: d- & f-Block Elements',
    relationship: 'CFT splitting explains paramagnetic spin-only moments, hydrated 3d colour trends, and aqua oxidation-state stability.',
    takeaway: 'Strong-field CN⁻ switches Fe²⁺ from 4.90 BM paramagnetic ([Fe(H₂O)₆]²⁺) to 0 BM diamagnetic ([Fe(CN)₆]⁴⁻).',
  },
  {
    id: 'b5',
    sourceModule: 'M6 (Metal Carbonyls)',
    targetChapter: 'Ch 04: Molecular Orbital Theory',
    relationship: 'Back-bonding populates the empty CO π* LUMO of the heteronuclear CO MO diagram.',
    takeaway: 'Populating π* drops C–O bond order below 3.0 while reinforcing M–C double-bond character.',
  },
  {
    id: 'b6',
    sourceModule: 'M6 (Chelation & βₙ)',
    targetChapter: 'Thermodynamics & Electrochemistry',
    relationship: 'Chelate displacement frees multiple solvent molecules (+ΔS°), sharply increasing log β and shifting E° potentials.',
    takeaway: 'EDTA⁴⁻ forms ultra-stable 5-ring chelates used selectively in Ca²⁺/Mg²⁺ hardness titrations & lead poisoning therapy.',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M1 • Werner’s Series & Conductivity',
    question: 'When 1 mole of CoCl₃·4NH₃ is treated with excess cold AgNO₃ solution, how many moles of AgCl precipitate and how many total ions are produced per formula unit in water?',
    options: [
      '2 moles AgCl and 3 ions',
      '1 mole AgCl and 2 ions',
      '3 moles AgCl and 4 ions',
      '0 moles AgCl and 1 molecule',
    ],
    correctIndex: 1,
    explanation: 'Cobalt(III) exhibits secondary valency (CN) = 6, so CoCl₃·4NH₃ is formulated as [Co(NH₃)₄Cl₂]Cl: two Cl⁻ lie inside the sphere (non-ionizable) and 1 Cl⁻ acts as primary ionizable counterion, yielding 1 mol AgCl and 2 ions ([Co(NH₃)₄Cl₂]⁺ + Cl⁻).',
  },
  {
    id: 'mc2',
    topicTag: 'M2 • IUPAC Nomenclature',
    question: 'What is the correct IUPAC name of [Co(NH₃)₅(ONO)]Cl₂?',
    options: [
      'Pentaamminenitrocobalt(III) dichloride',
      'Pentaamminenitrito-κO-cobalt(III) chloride',
      'Pentaamminenitrito-κN-cobaltate(III) chloride',
      'Pentammineoxygentrioxidecobalt(III) chloride',
    ],
    correctIndex: 1,
    explanation: 'NH₃ = ammine (2 m’s, before nitrito alphabetically); ONO⁻ denotes oxygen-bound ambidentate nitrito-κO; cationic sphere keeps metal name "cobalt" (not cobaltate) with O.S. +3; counterion is simply "chloride" (no "dichloride").',
  },
  {
    id: 'mc3',
    topicTag: 'M3 • Optical & Geometrical Isomerism',
    question: 'What is the total number of stereoisomers (including optical enantiomers) for [Co(en)₂Cl₂]⁺?',
    options: ['2 stereoisomers', '3 stereoisomers', '4 stereoisomers', '6 stereoisomers'],
    correctIndex: 1,
    explanation: '[Co(en)₂Cl₂]⁺ exhibits 2 geometrical isomers (cis and trans). The trans isomer has a plane of symmetry (optically inactive = 1 form), while the cis isomer lacks symmetry and resolves into d and l enantiomers (2 forms), giving 3 stereoisomers total.',
  },
  {
    id: 'mc4',
    topicTag: 'M4–M5 • CFT & Magnetism',
    question: 'Compare [NiCl₄]²⁻ and [Ni(CN)₄]²⁻: what are their hybridisations and magnetic behaviours?',
    options: [
      'Both sp³ tetrahedral and paramagnetic (2.83 BM)',
      '[NiCl₄]²⁻: sp³ tetrahedral paramagnetic (2 unpaired); [Ni(CN)₄]²⁻: dsp² square-planar diamagnetic (0 unpaired)',
      '[NiCl₄]²⁻: dsp² diamagnetic; [Ni(CN)₄]²⁻: sp³ paramagnetic',
      'Both dsp² square-planar and diamagnetic',
    ],
    correctIndex: 1,
    explanation: 'Ni²⁺ is d⁸. Weak-field Cl⁻ leaves the two unpaired electrons in d orbitals, giving outer-orbital sp³ tetrahedral geometry (2.83 BM). Strong-field CN⁻ pairs all 8 d-electrons into 4 d-orbitals, emptying d_{x²-y²} for dsp² square-planar diamagnetism.',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • Metal Carbonyl Synergic Bonding',
    question: 'Arrange [V(CO)₆]⁻, Cr(CO)₆, and [Mn(CO)₆]⁺ in INCREASING order of C–O stretching frequency ν(CO) / C–O bond strength:',
    options: [
      '[Mn(CO)₆]⁺ < Cr(CO)₆ < [V(CO)₆]⁻',
      'Cr(CO)₆ < [V(CO)₆]⁻ < [Mn(CO)₆]⁺',
      '[V(CO)₆]⁻ < Cr(CO)₆ < [Mn(CO)₆]⁺',
      'All have identical ν(CO) because all follow the 18e⁻ rule',
    ],
    correctIndex: 2,
    explanation: 'Negative formal charge on [V(CO)₆]⁻ drives maximum M → CO(π*) back-bonding, filling the C–O antibonding orbital and weakening C≡O most (lowest ν_CO ~1860 cm⁻¹). Positive [Mn(CO)₆]⁺ withdraws electron density, minimizing back-bonding and leaving C≡O strongest (~2090 cm⁻¹).',
  },
];
