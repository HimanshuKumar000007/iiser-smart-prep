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
  iconName: 'zap' | 'layers' | 'compass' | 'shapes' | 'link' | 'orbit';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH4_MODULES (0..13)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'KosselBornHaberVisualizer'
    | 'DipoleAndVseprVisualizer'
    | 'HybridAndVbtVisualizer'
    | 'MotAndHBondVisualizer';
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
    title: 'Stream A: Kössel–Lewis, Ionic Lattices & Bond Parameters',
    shortDesc: 'Octet rules, formal charge, resonance, Born–Haber energetics, Fajans rules, bond parameters & dipole vectors',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: VSEPR, VBT/Hybridisation, MOT & Hydrogen Bonding',
    shortDesc: '3D steric shapes, σ/π orbital overlap, sp–sp³d² + Bent rule, LCAO s–p crossover (N₂ vs O₂) & H-bonding',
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
    title: 'Kössel–Lewis Approach, Formal Charge & Resonance',
    shortTitle: 'Kössel–Lewis & Octet',
    streamId: 'stream-a',
    streamTitle: 'Classical Bonding & Energetics',
    streamColor: '#38BDF8',
    iconName: 'zap',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 0,
    keyFormula: 'FC = V - L - \\frac{B}{2}, \\qquad \\text{Resonance Bond Order} = \\frac{\\text{Total shared bonds}}{\\text{Bonded domains}}',
    description:
      'Introduces valence-shell stability via electron transfer or electron-pair sharing, formal-charge bookkeeping, resonance delocalization stabilization, and incomplete/expanded/odd-electron octet limits.',
    visualizerKey: 'KosselBornHaberVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Octet Rule & Three Classic Exceptions',
        shortCue: 'Incomplete (<8e⁻: BeCl₂, BF₃, AlCl₃), Odd-electron (NO 11e⁻, NO₂ 17e⁻), and Expanded (>8e⁻ in Period 3+: PF₅, SF₆, H₂SO₄).',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'Formal Charge Optimization',
        shortCue: 'Optimal Lewis forms minimize |FC| magnitudes and place negative FC on more electronegative terminal atoms.',
        formula: 'FC = V_{\\text{group}} - n_{\\text{nonbond}} - \\frac{1}{2}n_{\\text{bond}}',
      },
      {
        id: 'm1-s3',
        title: 'Resonance Hybrid & Fractional Bond Order',
        shortCue: 'Equal bond lengths across CO₃²⁻ (1.33), SO₄²⁻ (1.50), NO₃⁻ (1.33), O₃ (1.50); real hybrid is strictly more stable than any canonical form.',
        keyTrap: 'Resonance forms do NOT rapidly interconvert in equilibrium — the molecule exists as ONE single delocalized hybrid!',
      },
    ],
    pitfalls: [
      'Trying to expand carbon, nitrogen, or fluorine past 8 valence electrons (Period 2 has NO 2d orbitals!).',
      'Counting lone-pair electrons rather than total non-bonding electrons inside FC = V − L − B/2.',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
    position: { x: 100, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Ionic / Electrovalent Bond & Lattice Stability',
    shortTitle: 'Ionic & Lattice',
    streamId: 'stream-a',
    streamTitle: 'Classical Bonding & Energetics',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'High',
    readTabConceptIndex: 2,
    keyFormula: '\\Delta_f H^\\circ = \\Delta_{\\text{sub}}H + \\mathrm{IE} + \\frac{1}{2}\\Delta_{\\text{bond}}H + \\Delta_{eg}H + U_{\\text{lattice}}, \\qquad U \\propto \\frac{|q_1 q_2|}{r_+ + r_-}',
    description:
      'Demonstrates why exothermic 3D electrostatic lattice energy, rather than isolated gas-phase electron transfer, drives ionic crystal formation alongside Fajans polarization rules.',
    visualizerKey: 'KosselBornHaberVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Born–Haber Cycle & Madelung Scaling',
        shortCue: 'Compensates endothermic metal sublimation + IE + non-exothermic O²⁻/N³⁻ steps via huge negative U_lattice.',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: "Fajans' Polarization Rules",
        shortCue: 'Covalent character rises with tiny/high-charge cation (Be²⁺, Al³⁺, Sn⁴⁺), large polarizable anion (I⁻ > Br⁻ > Cl⁻ > F⁻), or d¹⁰ pseudo-noble core (Cu⁺ > Na⁺).',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: 'Lattice Thermal & Solubility Consequences',
        shortCue: 'Higher covalent character lowers melting point and aqueous ionic solubility (AgF soluble vs AgI insoluble; LiCl soluble in pyridine).',
        keyTrap: 'MgO formation requires ENDOTHERMIC gas-phase IE₁+IE₂ and Δ_egH(O→O²⁻) — lattice energy (-3800 kJ/mol) rescues stability!',
      },
    ],
    pitfalls: [
      'Ordering lattice energy LiF > NaCl > CsI solely by anion size while ignoring r₀ = r₊ + r₋ or (+2)(−2) quadruple charge jumps.',
      'Assuming CuCl (pseudo-noble 3d¹⁰ core) is equally ionic as NaCl (noble core) despite similar cation radii.',
    ],
    prerequisites: ['m1'],
    enables: ['m3'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Bond Parameters, Polarity & Dipole Moment',
    shortTitle: 'Parameters & Dipole',
    streamId: 'stream-a',
    streamTitle: 'Classical Bonding & Energetics',
    streamColor: '#38BDF8',
    iconName: 'compass',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 3,
    keyFormula: '\\mu = q \\times d, \\quad \\mu_{\\text{net}} = \\sqrt{\\mu_1^2 + \\mu_2^2 + 2\\mu_1\\mu_2\\cos\\theta}, \\quad \\%\\text{Ionic} = \\frac{\\mu_{\\text{obs}}}{\\mu_{100\\%\\,\\text{ionic}}}\\times 100',
    description:
      'Connects Morse equilibrium bond lengths, bond orders, and lone-pair weakness anomalies (F–F < Cl–Cl) with 3D vector addition of bond and lone-pair dipole moments.',
    visualizerKey: 'DipoleAndVseprVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Bond Length, Bond Order & lp–lp Weakening',
        shortCue: 'Higher bond order shrinks r and strengthens enthalpy, EXCEPT short Period-2 single bonds (N–N, O–O, F–F) suffer lone-pair repulsion.',
        formula: '\\text{BDE}: \\; \\mathrm{Cl_2}\\,(243) > \\mathrm{Br_2}\\,(193) > \\mathrm{F_2}\\,(158) > \\mathrm{I_2}\\,(151)',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 'Symmetry Cancellation (μ = 0)',
        shortCue: 'Linear (CO₂, BeCl₂), Trigonal Planar (BF₃), Tetrahedral (CH₄, CCl₄), TBP (PCl₅), Octahedral (SF₆), and Square Planar (XeF₄) cancel polar bond vectors.',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'NH₃ (1.47 D) vs NF₃ (0.23 D) Vector Opposition',
        shortCue: 'Orbital lone-pair dipole reinforces three N←H dipoles in NH₃, but opposes three inward-to-F dipoles in NF₃!',
        keyTrap: 'NF₃ has far MORE polar individual bonds than NH₃, yet its NET molecular dipole moment is ~6× smaller!',
      },
    ],
    pitfalls: [
      'Confusing bond polarity (always >0 if Δχ > 0) with net molecular dipole moment (0 in CO₂, BF₃, SF₆).',
      'Ranking halogen bond dissociation energy monotonically downward as F₂ > Cl₂ > Br₂ > I₂.',
    ],
    prerequisites: ['m1', 'm2'],
    enables: ['m4', 'm5'],
    position: { x: 740, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'VSEPR Theory & 3D Molecular Shapes',
    shortTitle: 'VSEPR & Shapes',
    streamId: 'stream-b',
    streamTitle: 'VSEPR, Hybridisation, MOT & H-Bonding',
    streamColor: '#A855F7',
    iconName: 'shapes',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: 'SN = \\frac{1}{2}(V + M - q) = bp + lp, \\qquad \\text{Repulsion: } lp\\text{–}lp > lp\\text{–}bp > bp\\text{–}bp',
    description:
      'Predicts 3D electron-domain and molecular geometries directly from central valence electrons and surrounding σ bonds, accounting cleanly for lone-pair compression and equatorial TBP placement.',
    visualizerKey: 'DipoleAndVseprVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Steric Number & Electron vs Molecular Shape',
        shortCue: 'Lone pairs participate in electron-pair geometry yet stay invisible in molecular shape naming (e.g. SN=4 gives Td / Pyramidal / Bent).',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'TBP Equatorial Placement & Octahedral Shapes',
        shortCue: 'SN=5 places lone pairs at 120° equatorial positions → SF₄ (seesaw), ClF₃ (bent T), XeF₂/I₃⁻ (linear 180°); SN=6 gives BrF₅ (sq. pyramidal) & XeF₄ (sq. planar).',
        isHighYield: true,
      },
      {
        id: 'm4-s3',
        title: 'Angle Compression & Dragos / EN Shifts',
        shortCue: 'CH₄ (109.5°) > NH₃ (107°) > H₂O (104.5°); H₂O > H₂S (~92°); and BF₃/SO₃ treat π multiple bonds as 1 steric super-domain.',
        keyTrap: 'Never place lone pairs in axial positions of a trigonal bipyramid (90° clashing with 3 equatorial bonds vs 2 in equatorial)!',
      },
    ],
    pitfalls: [
      'Calling NH₃ or H₂O "tetrahedral shape" instead of Trigonal Pyramidal / Bent (Td is electron-domain geometry only!).',
      'Counting π double/triple bond oxygen atoms inside M in SN = (V + M − q)/2 (divalent O contributes 0 to M!).',
    ],
    prerequisites: ['m3'],
    enables: ['m5'],
    position: { x: 100, y: 480 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Valence Bond Theory (σ, π) & Hybridisation',
    shortTitle: 'VBT & Hybridisation',
    streamId: 'stream-b',
    streamTitle: 'VSEPR, Hybridisation, MOT & H-Bonding',
    streamColor: '#A855F7',
    iconName: 'link',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: 's = \\frac{\\cos\\theta}{\\cos\\theta - 1}, \\qquad \\text{Percent } s: \\; sp\\,(50\\%) > sp^2\\,(33.3\\%) > sp^3\\,(25\\%)',
    description:
      'Grounds covalent bonds in wavefunction overlap (axial σ vs sideways π), introduces directional atomic orbital mixing (sp through sp³d²), Bent’s rule electronegative p-preference, and C–C hydrocarbon bonding.',
    visualizerKey: 'HybridAndVbtVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Axial σ vs Sideways π Overlap',
        shortCue: 'σ overlap lies along internuclear axis allowing rotation; π uses parallel unhybridized p lobes, locking rotation (cis/trans).',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Hybridisation Types, % s & Coulson Formula',
        shortCue: 'Higher % s shortens bond length, boosts bond strength and carbon electronegativity (HC≡CH > CH₂=CH₂ > CH₃–CH₃).',
        formula: '\\text{Bond strength}: \\; sp\\text{–}sp > sp^2\\text{–}sp^2 > sp^3\\text{–}sp^3',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: "Bent's Rule & Solid Self-Ionization Traps",
        shortCue: 'More electronegative substituents capture more p-character (axial in PCl₃F₂!), while lone pairs hog higher s-character.',
        keyTrap: 'Solid PCl₅ exists ionically as [PCl₄]⁺ (Td, sp³) + [PCl₆]⁻ (Oh, sp³d²), and PBr₅ exists as [PBr₄]⁺Br⁻ — NOT discrete TBP molecules!',
      },
    ],
    pitfalls: [
      'Forgetting that two isolated p_x + p_x lobes aligned end-to-end along x form σ, while sideways y+y form π.',
      'Assuming carbon in allene (H₂C=C=CH₂) has planar CH₂ ends (the two terminal CH₂ planes are mutually perpendicular!).',
    ],
    prerequisites: ['m3', 'm4'],
    enables: ['m6'],
    position: { x: 420, y: 480 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Molecular Orbital Theory (MOT) & Hydrogen Bonding',
    shortTitle: 'MOT & H-Bonding',
    streamId: 'stream-b',
    streamTitle: 'VSEPR, Hybridisation, MOT & H-Bonding',
    streamColor: '#A855F7',
    iconName: 'orbit',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 12,
    keyFormula: 'BO = \\frac{N_b - N_a}{2}, \\qquad \\le 14e^-: \\pi_{2p} < \\sigma_{2p}, \\qquad \\ge 15e^-: \\sigma_{2p} < \\pi_{2p}',
    description:
      'Resolves O₂ paramagnetism and B₂/C₂ π-only bonding via delocalized LCAO MOs, s–p mixing crossover between N₂ and O₂, heteronuclear CO/NO bond orders, and intermolecular vs intramolecular H-bonds.',
    visualizerKey: 'MotAndHBondVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 's–p Mixing Crossover (≤14 e⁻ vs ≥15 e⁻)',
        shortCue: 'In B₂, C₂, N₂, s–p mixing pushes σ_2p above π_2p → B₂ is paramagnetic and C₂ has 2 pure π bonds with NO σ bond!',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'O₂⁺ / O₂ / O₂⁻ / O₂²⁻ & Heteronuclear CO/NO',
        shortCue: 'Antibonding π* electron loss strengthens bond (O₂⁺ BO = 2.5); CO (14e⁻, BO = 3) and NO⁺ (14e⁻) are super-stable isoelectronic species.',
        formula: '\\mathrm{BO}:\\; \\mathrm{O_2^+}(2.5) > \\mathrm{O_2}(2.0) > \\mathrm{O_2^-}(1.5) > \\mathrm{O_2^{2-}}(1.0)',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'Intermolecular vs Intramolecular H-Bonding',
        shortCue: 'X–H···Y (X, Y ∈ {F, O, N}) drives boiling spikes (H₂O 373 K, HF 293 K, NH₃ 240 K), ice open cage, KHF₂ [F–H–F]⁻, and o- vs p-nitrophenol steam volatility.',
        keyTrap: 'Even though H–F forms the strongest single H-bond (~40 kJ/mol), liquid H₂O has higher b.p. (373 K > 293 K) because each water forms up to 4 H-bonds in 3D tetrahedral networks!',
      },
    ],
    pitfalls: [
      'Applying σ_2p < π_2p to B₂ or C₂ — this falsely predicts B₂ diamagnetic and misses that C₂’s double bond consists purely of two π bonds!',
      'Assuming intramolecular H-bonding (o-nitrophenol) raises boiling point; it actually PREVENTS intermolecular association, making o-isomer volatile!',
    ],
    prerequisites: ['m5'],
    enables: [],
    position: { x: 740, y: 480 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Formal Charge & Equivalence Bond Order',
    category: 'Kössel–Lewis',
    latex: 'FC = V - L - \\frac{B}{2}, \\qquad \\text{Avg. Bond Order} = \\frac{\\sum \\text{bonds across contributors}}{\\text{Bonded atom pairs}}',
    variables: 'V: group valence electrons; L: non-bonding unshared e⁻; B: shared bonding e⁻',
    conditions: 'Sum of formal charges across all atoms equals total ionic/molecular net charge.',
    trap: 'Lower magnitude formal charges with negative charge on O/F/N beat zero-gap hypervalent distortions when Period 2 rules forbid expansion.',
  },
  {
    id: 'mf2',
    name: 'Born–Haber Lattice Scaling & Fajans Polarization',
    category: 'Ionic Bond',
    latex: 'U_{\\text{lattice}} \\propto -\\frac{|q_+ q_-|}{r_+ + r_-}, \\qquad \\phi_{\\text{polarizing power}} \\propto \\frac{q_+}{r_+^2}',
    variables: 'q₊, q₋: formal ionic charges; r₀ = r₊ + r₋: internuclear contact distance',
    conditions: 'Pure Madelung electrostatic estimate omits short-range Born repulsion factor (1 − 1/n).',
    trap: 'Higher ionic potential φ (small, high-charge cation + big anion) shifts ionic crystal toward polar covalent.',
  },
  {
    id: 'mf3',
    name: 'Dipole Moment Vector & % Ionic Character',
    category: 'Polarity & Dipole',
    latex: '\\mu_{\\text{net}} = \\sqrt{\\mu_1^2 + \\mu_2^2 + 2\\mu_1\\mu_2\\cos\\theta}, \\qquad 1\\,\\mathrm{D} = 3.3356 \\times 10^{-30}\\,\\mathrm{C\\cdot m}, \\qquad \\%\\text{Ionic} = \\frac{\\mu_{\\text{obs}}}{e\\cdot d} \\times 100',
    variables: 'q: partial charge fraction; d: bond distance; θ: angle between bond vectors',
    conditions: '100% ionic reference places +1e and −1e separated at bond distance d.',
    trap: 'Total zero dipole (CO₂, BF₃, CCl₄, XeF₄) does NOT mean individual bonds are nonpolar — they cancel identically by symmetry.',
  },
  {
    id: 'mf4',
    name: 'VSEPR Steric Number & Domain Topology',
    category: 'VSEPR Theory',
    latex: 'SN = \\frac{V + M - C + A}{2} = bp + lp, \\qquad lp\\text{–}lp > lp\\text{–}bp > bp\\text{–}bp',
    variables: 'V: central atom valence e⁻; M: monovalent ligands (H, F, Cl, Br, I); C/A: +/- charges',
    conditions: 'Divalent O/S and triple-bonded N contribute ZERO to M; σ-skeleton neighbors set bp.',
    trap: 'SN=5 places EVERY lone pair into 120° equatorial slots (never 90° axial!), giving seesaw/T-shape/linear.',
  },
  {
    id: 'mf5',
    name: 'Sigma/Pi Counting & Double/Triple Bonds',
    category: 'Valence Bond Theory',
    latex: '\\text{Single} = 1\\sigma, \\quad \\text{Double} = 1\\sigma + 1\\pi, \\quad \\text{Triple} = 1\\sigma + 2\\pi, \\quad \\text{Acyclic total } \\sigma = N_{\\text{atoms}} - 1',
    variables: 'N_atoms: total atoms in any acyclic open-chain molecule or ion',
    conditions: 'Add +1 σ bond per independent ring closed (cyclic molecule: σ = N_atoms − 1 + rings).',
    trap: 'Bond dissociation hierarchy for second-period single bonds breaks: Cl–Cl > Br–Br > F–F > I–I due to F–F lone-pair clash.',
  },
  {
    id: 'mf6',
    name: 'Coulson Hybridization–Angle Relation & Bent Rule',
    category: 'Hybridisation',
    latex: 's = \\frac{\\cos\\theta}{\\cos\\theta - 1}, \\quad \\text{Index } i = -\\frac{1}{\\cos\\theta} = \\frac{1-s}{s} \\; (\\mathrm{sp}^i), \\quad \\text{Pushes } \\uparrow\\mathrm{p}\\text{ to } \\uparrow\\chi\\text{ ligand}',
    variables: 'θ: bond angle between equivalent sp^i orbitals (90° < θ ≤ 180°); i: hybridization p-index',
    conditions: 'As bond angle θ shrinks below 109.5°, p-character increases (more p in H₂O than NH₃).',
    trap: 'Bent’s rule predicts F always occupies axial (pure p_z component, 0% s) slots in PCl₃F₂!',
  },
  {
    id: 'mf7',
    name: 'LCAO MO Bond Order & Electron Count Crossover',
    category: 'Molecular Orbital Theory',
    latex: 'BO = \\frac{N_b - N_a}{2}, \\qquad \\le 14e^-:\\; \\sigma_{2s} < \\sigma^*_{2s} < (\\pi_{2p_x}=\\pi_{2p_y}) < \\sigma_{2p_z} < (\\pi^*_{2p_x}=\\pi^*_{2p_y}) < \\sigma^*_{2p_z}',
    variables: 'N_b: bonding MO electrons; N_a: antibonding (*) MO electrons',
    conditions: 'For ≥ 15 e⁻ (O₂, F₂, Ne₂), σ₂pz drops BELOW π₂p because 2s–2p energy gap widens.',
    trap: 'Higher bond order means SHORTER bond length and HIGHER dissociation energy (N₂⁺ BO=2.5 < N₂ BO=3, whereas O₂⁺ BO=2.5 > O₂ BO=2!).',
  },
  {
    id: 'mf8',
    name: 'Isoelectronic Homonuclear & Heteronuclear Series',
    category: 'MOT Applications',
    latex: '14e^-\\;(\\mathrm{BO}=3):\\; \\mathrm{N_2,\\; CO,\\; NO^+,\\; CN^-,\\; C_2^{2-}}; \\qquad 16e^-\\;(\\mathrm{BO}=2,\\;\\text{Para}):\\; \\mathrm{O_2,\\; SO,\\; S_2}',
    variables: 'All 14e⁻ diatomic species are diamagnetic and exceptionally strongly triple-bonded',
    conditions: 'For heteroatomic AB (B slightly more EN than A), follow the summed valence electron count.',
    trap: 'CO (14e⁻, 1072 kJ/mol) is STRONGER than N₂ (945 kJ/mol) and forms carbonyls via HOMO σ-lone pair on C!',
  },
  {
    id: 'mf9',
    name: 'Hydrogen Bond Strength & Boiling Anomalies',
    category: 'Hydrogen Bonding',
    latex: '\\text{Strength}:\\; \\mathrm{F\\text{–}H\\cdots F^-}\\,(160) > \\mathrm{HF\\cdots HF} > \\mathrm{O\\text{–}H\\cdots O} > \\mathrm{N\\text{–}H\\cdots N}; \\qquad \\text{b.p.: } \\mathrm{H_2O} > \\mathrm{HF} > \\mathrm{NH_3}',
    variables: 'H-bond energies typ. 10–40 kJ/mol (vs 200–500 kJ/mol covalent)',
    conditions: 'Intermolecular bridges elevate b.p. & viscosity; intramolecular chelation lowers b.p. & boosts steam volatility.',
    trap: 'Ice floats on water because each H₂O forms 4 rigid tetrahedral H-bonds leaving ~9% hexagonal open void volume!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Electronegativity & Hybrid % s-Character',
    targetChapter: 'Classification & Periodicity (Ch 03)',
    relationship: 'Ch 03 atomic radii and EN differences Δχ initialize bond lengths, formal charges, Fajans polarizing power, and dipole vectors.',
    takeaway: 'Every periodic property turns directly into spatial molecular geometry and polarity here.',
  },
  {
    id: 'b2',
    sourceModule: 'Resonance, σ/π Counting & Hybridisation',
    targetChapter: 'General Organic Chemistry (GOC)',
    relationship: 'Carbocation sp² planarity, carbanion/allylic resonance stabilization, alkyne sp acidity, and restricted C=C cis/trans rotation come straight from VBT + hybridisation.',
    takeaway: 'GOC resonance arrows and acid-base pK_a shifts simply apply Chapter 04 formal charges & % s.',
  },
  {
    id: 'b3',
    sourceModule: 'Solid Self-Ionization & Expanded Valency',
    targetChapter: 'p-Block & d-Block Chemistry',
    relationship: 'Bent’s rule in PCl₅/ClF₃, hypervalent 3c-4e bonding in XeF₂/XeF₄, dimer Al₂Cl₆, and solid [PCl₄]⁺[PCl₆]⁻ explain structure/reactivity of main-group halides.',
    takeaway: 'Don’t treat XeF₄ or IF₇ as isolated trivia — SN = (V+M−q)/2 generates every interhalogen shape.',
  },
  {
    id: 'b4',
    sourceModule: 'Hydrogen Bonding Networks',
    targetChapter: 'Solutions (Azeotropes) & Biomolecules',
    relationship: 'Ethanol–acetone negative vs positive Raoult deviations, carboxylic acid dimerization (van’t Hoff i ≈ 0.5 in benzene), protein α-helices, and DNA base pairs depend on H-bonds.',
    takeaway: 'Breaking H-bonds makes alcohol–hexane positive deviations endothermic!',
  },
  {
    id: 'b5',
    sourceModule: 'MOT Paramagnetism & σ-Donation / π-Backbonding',
    targetChapter: 'Coordination Compounds',
    relationship: 'CO (BO=3) uses its C-centered HOMO to σ-donate to metal d-orbitals while its vacant π*2p LUMO accepts metal π-backbonding (synergic bond).',
    takeaway: 'Backbonding populates π*₂p of CO, lowering its C–O bond order and IR stretching frequency!',
  },
  {
    id: 'b6',
    sourceModule: 'Dipole Moments & Born–Haber Energetics',
    targetChapter: 'Electrostatics & Chemical Thermodynamics',
    relationship: 'Born–Haber cycle is literally Hess’s Law applied to Coulomb U = k q₁q₂ / r₀; dielectric solvent screening breaks ionic crystals when Δ_hydH outweighs lattice U.',
    takeaway: 'Ionic dissolution enthalpy Δ_solH = Δ_latticeH + Δ_hydH balances Chapters 04 and Thermodynamics.',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question:
      'What are the true molecular shapes (determined by bonded atoms) of SF₄, ClF₃, and XeF₄ respectively?',
    options: [
      'Tetrahedral, Trigonal planar, Square planar',
      'Seesaw, Bent T-shape, Square planar',
      'Seesaw, Trigonal pyramidal, Tetrahedral',
      'Square pyramidal, T-shape, Octahedral',
    ],
    correctIndex: 1,
    explanation:
      'Steric calculations give: SF₄ has SN=5 (4 bp, 1 equatorial lp) → Seesaw; ClF₃ has SN=5 (3 bp, 2 equatorial lp) → Bent T-shape; XeF₄ has SN=6 (4 bp, 2 trans lp) → Square planar.',
    topicTag: 'VSEPR Lone-Pair Shapes',
  },
  {
    id: 'mc2',
    question:
      'Why is the experimental dipole moment of NH₃ (1.47 D) roughly six times larger than that of NF₃ (0.23 D), even though the N–F bond is much more polar than N–H?',
    options: [
      'NF₃ is trigonal planar and completely symmetric.',
      'Nitrogen is more electronegative than Fluorine in pyramidal molecules.',
      'In NH₃ the orbital lone-pair dipole adds IN THE SAME direction as the N–H bond dipoles, whereas in NF₃ it opposes the resultant N–F dipoles.',
      'Three lone pairs on each Fluorine atom cancel all bond polarity.',
    ],
    correctIndex: 2,
    explanation:
      'In NH₃, nitrogen pulls electron density from H atoms upward toward the nitrogen atom, pointing WITH the nitrogen lone-pair dipole vector (1.47 D). In NF₃, strongly electronegative F atoms pull electron density downward AGAINST the upward nitrogen lone-pair dipole, causing near-cancellation (0.23 D).',
    topicTag: 'Dipole Vector Direction & Cancellation',
  },
  {
    id: 'mc3',
    question:
      'According to Bond Parameter trends, why is the F–F single bond dissociation enthalpy (158 kJ/mol) significantly WEAKER than that of Cl–Cl (243 kJ/mol)?',
    options: [
      'Fluorine uses 3d orbitals while Chlorine does not.',
      'F₂ is paramagnetic in its ground state.',
      'The small F–F internuclear distance creates strong inter-electronic lone-pair–lone-pair repulsion across the short 2p bond.',
      'Fluorine has a smaller atomic number than Chlorine.',
    ],
    correctIndex: 2,
    explanation:
      'Because Fluorine atoms are tiny (F–F length = 142 pm vs Cl–Cl = 199 pm), the three dense non-bonding lone pairs on adjacent Fluorines experience severe electrostatic repulsion, lowering the F–F bond enthalpy below both Cl–Cl and Br–Br.',
    topicTag: 'Bond Dissociation & Lone-Pair Clash',
  },
  {
    id: 'mc4',
    question:
      'Using Molecular Orbital Theory (accounting for s–p mixing in light diatomics), which ordering of bond dissociation stability is CORRECT, and which species among B₂, C₂, N₂ is paramagnetic?',
    options: [
      'O₂⁺ > O₂ > O₂⁻ > O₂²⁻; only B₂ is paramagnetic',
      'O₂²⁻ > O₂⁻ > O₂ > O₂⁺; both B₂ and C₂ are paramagnetic',
      'O₂⁺ > O₂ > O₂⁻ > O₂²⁻; only C₂ is paramagnetic',
      'O₂ > O₂⁺ > O₂⁻ > O₂²⁻; none of B₂, C₂, N₂ is paramagnetic',
    ],
    correctIndex: 0,
    explanation:
      'In O₂ (16e⁻), the highest electrons sit in antibonding π*2p orbitals: O₂⁺ (15e⁻, BO=2.5) > O₂ (16e⁻, BO=2.0) > O₂⁻ (17e⁻, BO=1.5) > O₂²⁻ (18e⁻, BO=1.0). For ≤14e⁻, π2px = π2py lies BELOW σ2pz, placing B₂’s 2 valence p electrons unpaired as π2px¹ π2py¹ (paramagnetic!), whereas C₂ pairs all four as π2px² π2py² (diamagnetic).',
    topicTag: 'MOT s–p Mixing & Bond Order Stability',
  },
  {
    id: 'mc5',
    question:
      'Which sequence lists Group 16 hydrides in INCREASING order of normal boiling point, and explains why o-nitrophenol is steam-volatile while p-nitrophenol has a high boiling point?',
    options: [
      'H₂O < H₂S < H₂Se < H₂Te; o-nitrophenol has strong intermolecular H-bonding.',
      'H₂S < H₂Se < H₂Te < H₂O; o-nitrophenol forms intramolecular H-bonds while p-nitrophenol forms intermolecular H-bond networks.',
      'H₂S < H₂O < H₂Se < H₂Te; p-nitrophenol forms intramolecular H-bonds.',
      'H₂Te < H₂Se < H₂S < H₂O; both isomers only exhibit van der Waals forces.',
    ],
    correctIndex: 1,
    explanation:
      'Without H-bonding, boiling points increase with molar mass down the group: H₂S (212.8 K) < H₂Se (231.9 K) < H₂Te (271.0 K), while H₂O jumps to 373.15 K via 3D intermolecular H-bonding. Similarly, intramolecular chelation keeps o-nitrophenol discrete and steam-volatile, whereas intermolecular chains link p-nitrophenol.',
    topicTag: 'Hydrogen Bonding & Boiling Anomalies',
  },
];
