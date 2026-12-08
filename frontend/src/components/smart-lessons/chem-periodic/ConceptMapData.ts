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
  iconName: 'layers' | 'grid' | 'cpu' | 'trending' | 'activity' | 'flame';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH3_MODULES (0..11)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'GenesisAndIupacNamingVisualizer'
    | 'ConfigToBlockPositionVisualizer'
    | 'ZeffAndRadiusTrendVisualizer'
    | 'PeriodicEnergeticsAndOxidesVisualizer';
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
    title: 'Stream A: Historical Genesis, Modern Law & Block Classification',
    shortDesc: 'Döbereiner, Mendeleev, Moseley Z-law, 7×18 layout, IUPAC >100 naming & s/p/d/f configuration mapping',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Shielding, Periodic Atomic Trends & Reactivity',
    shortDesc: 'Z_eff penetration, radii/isoelectronic contraction, IE₁ & Δ_egH anomalies, Pauling χ, oxides & diagonal pairs',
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
    title: 'Genesis of Periodic Classification',
    shortTitle: 'Genesis & Mendeleev',
    streamId: 'stream-a',
    streamTitle: 'Historical Law, Present Table & Blocks',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Medium',
    readTabConceptIndex: 0,
    keyFormula: 'A_{\\text{middle}} \\approx \\frac{A_1 + A_3}{2}, \\qquad \\sqrt{\\nu_{\\text{X-ray}}} = a(Z - b) \\quad (\\text{Moseley})',
    description:
      'Traces chemical ordering from Döbereiner triads and Newlands octaves to Mendeleev’s Eka-element gaps and Moseley’s decisive proof that nuclear charge Z, not atomic weight, governs periodicity.',
    visualizerKey: 'GenesisAndIupacNamingVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: "Döbereiner Triads & Newlands' Octaves",
        shortCue: 'Triads (Li–Na–K, Ca–Sr–Ba, Cl–Br–I) linked atomic weight; Octaves broke down cleanly after Calcium (Z=20).',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: "Mendeleev's Law, Predictions & Mass Anomalies",
        shortCue: 'Left bold gaps for Eka-B (Sc), Eka-Al (Ga), Eka-Si (Ge); inverted Ar→K, Co→Ni, Te→I to honor chemical families.',
      },
      {
        id: 'm1-s3',
        title: "Moseley's X-ray Law",
        shortCue: 'Linear √ν vs Z plot proved atomic number Z is the true physical basis of periodic repetition.',
        formula: '\\sqrt{\\nu} \\propto (Z - b)',
        keyTrap: 'Plots of ν (not √ν) vs atomic weight are NOT linear; linearity holds specifically for √ν vs Z!',
      },
    ],
    pitfalls: [
      'Confusing Eka-aluminium (Gallium, Ga) with Eka-silicon (Germanium, Ge) or Eka-boron (Scandium, Sc).',
      'Testing Döbereiner triad arithmetic average across elements from different groups.',
    ],
    prerequisites: [],
    enables: ['m2'],
    position: { x: 100, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Modern Periodic Law & Present Form (IUPAC > 100)',
    shortTitle: 'Modern Table & IUPAC',
    streamId: 'stream-a',
    streamTitle: 'Historical Law, Present Table & Blocks',
    streamColor: '#38BDF8',
    iconName: 'grid',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 1,
    keyFormula: '\\text{Period Lengths: } 2,\\; 8,\\; 8,\\; 18,\\; 18,\\; 32,\\; 32; \\quad \\text{IUPAC } Z>100: \\text{roots + } \\mathrm{ium}',
    description:
      'Organizes the 118 elements into 7 horizontal periods (subshell energy tiers) and 18 vertical families, detached f-series, metalloid staircase, and IUPAC systematic superheavy element naming.',
    visualizerKey: 'GenesisAndIupacNamingVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: '7 Periods & 18 Groups Structure',
        shortCue: 'Groups share similar valence configurations; Periods fill n=1..7 terminating at closed noble-gas octets/duplet.',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Detached f-Block & Metals/Nonmetals Boundary',
        shortCue: 'Lanthanoids (58–71) & Actinoids (90–103) sit inside Group 3; metalloids B, Si, Ge, As, Sb, Te form diagonal border.',
      },
      {
        id: 'm2-s3',
        title: 'IUPAC Systematic Nomenclature (Z ≥ 101)',
        shortCue: '0=nil, 1=un, 2=bi, 3=tri, 4=quad, 5=pent, 6=hex, 7=sept, 8=oct, 9=enn; elide bi+ium→bium, tri+ium→trium, enn+nil→ennil.',
        formula: 'Z=119 \\to \\mathrm{Ununennium\\,(Uue)}; \\quad Z=112 \\to \\mathrm{Ununbium\\,(Uub)}',
        isHighYield: true,
        keyTrap: 'Bi + ium becomes -bium (not -biium), and enn + nil becomes ennil (drops one n)!',
      },
    ],
    pitfalls: [
      'Counting Period 6 as having 18 elements instead of 32 (6s + 4f + 5d + 6p = 2 + 14 + 10 + 6 = 32).',
      'Misidentifying metalloids vs poor metals (Al is a metal; Ge, As, Sb, Te, Si, B lie on the metalloid boundary).',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm4'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Electronic Configurations & s-, p-, d-, f-Block Elements',
    shortTitle: 'Configurations & Blocks',
    streamId: 'stream-a',
    streamTitle: 'Historical Law, Present Table & Blocks',
    streamColor: '#38BDF8',
    iconName: 'cpu',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: '\\text{Period} = n_{\\max}, \\quad \\text{Group}(s) = n_s, \\quad \\text{Group}(p) = 12 + n_p, \\quad \\text{Group}(d) = n_{(n-1)d} + n_{ns}',
    description:
      'Directly links Ch 02 subshell configurations to periodic position, contrasting representative s/p elements, d-block transition metals (vs d¹⁰ Zn/Cd/Hg), and inner-transition 4f/5f series.',
    visualizerKey: 'ConfigToBlockPositionVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Predicting Period, Block & Group from Config',
        shortCue: 'Highest principal n gives Period; differentiating last subshell gives Block; valence electron sum gives Group.',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 's- & p-Block (Representative) Families',
        shortCue: 'Low IE reactive s-metals (ns¹–²); p-block (ns² np¹–⁶) spans metalloids, nonmetals, chalcogens (G16), halogens (G17), noble gases (G18).',
      },
      {
        id: 'm3-s3',
        title: 'd-Block, True Transition vs f-Block & Exceptions',
        shortCue: 'Zn, Cd, Hg have full d¹⁰ in ground and common states → NOT IUPAC transition elements; He (1s²) sits in G18, Pd (4d¹⁰5s⁰) in G10.',
        keyTrap: 'He (1s²) has an s-subshell last electron yet sits chemically in p-block column Group 18; Th (Z=90, [Rn]6d²7s²) sits chemically in f-block actinoid series!',
      },
    ],
    pitfalls: [
      'Calling Zn, Cd, and Hg transition metals despite filled (n−1)d¹⁰ cores in both atom and M²⁺ ion.',
      'Placing Pd ([Kr] 4d¹⁰ 5s⁰) into Period 4 or Group 12 instead of Period 5, Group 10.',
    ],
    prerequisites: ['m2'],
    enables: ['m4', 'm5'],
    position: { x: 740, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Shielding, Z_eff, Atomic & Ionic Radii Trends',
    shortTitle: 'Z_eff & Atomic Size',
    streamId: 'stream-b',
    streamTitle: 'Shielding, Periodic Trends & Reactivity',
    streamColor: '#A855F7',
    iconName: 'trending',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: 'Z_{\\text{eff}} = Z - \\sigma \\; (\\text{shielding: } s > p > d > f), \\qquad r_{\\text{anion}} > r_{\\text{atom}} > r_{\\text{cation}}, \\qquad r_{\\text{vdW}} > r_{\\text{met}} > r_{\\text{cov}}',
    description:
      'Explains atomic size, cation shrinkage, anion swelling, isoelectronic series contraction (with rising Z), d-block transition contraction (Ga ≈ Al), and 4f lanthanoid contraction (Zr ≈ Hf).',
    visualizerKey: 'ZeffAndRadiusTrendVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Penetration, Screening & Z_eff',
        shortCue: 'Poor shielding by 3d (in Ga) and 4f (in Hf) spikes Z_eff unexpectedly, shrinking Ga ≈ Al and Zr ≈ Hf radii!',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'Covalent, Metallic & van der Waals Radii',
        shortCue: 'Across a period r decreases (to G17 halogen; noble gas uses larger non-bonded r_vdW!); down a group n↑ increases r.',
        formula: 'r_{\\text{vdW}}(\\mathrm{Ne}) > r_{\\text{cov}}(\\mathrm{F})',
      },
      {
        id: 'm4-s3',
        title: 'Isoelectronic Radius Contraction Law',
        shortCue: 'With equal electron count (e.g. 10e⁻), higher Z pulls tighter: N³⁻ > O²⁻ > F⁻ > Ne > Na⁺ > Mg²⁺ > Al³⁺.',
        formula: '\\text{Isoelectronic: } r \\propto \\frac{1}{Z}',
        isHighYield: true,
        keyTrap: 'Comparing r_cov of F (57 pm) vs r_vdW of Ne (154 pm) gives an apparent jump at Group 18 — only because bonding definitions differ!',
      },
    ],
    pitfalls: [
      'Ranking noble gas van der Waals radius next to covalent radii without noting measurement convention.',
      'Assuming Ga must be significantly larger than Al or Hf larger than Zr (poor d/f shielding breaks monotonic group increase).',
    ],
    prerequisites: ['m3'],
    enables: ['m5', 'm6'],
    position: { x: 100, y: 480 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Ionization Enthalpy, Electron Gain & Electronegativity',
    shortTitle: 'IE, Δ_egH & χ',
    streamId: 'stream-b',
    streamTitle: 'Shielding, Periodic Trends & Reactivity',
    streamColor: '#A855F7',
    iconName: 'activity',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 6,
    keyFormula: '\\mathrm{IE}_1: \\; \\mathrm{Li} < \\mathbf{B < Be} < \\mathrm{C} < \\mathbf{O < N} < \\mathrm{F} < \\mathrm{Ne}, \\qquad \\Delta_{eg}H(\\mathrm{Cl}) = -349 < \\Delta_{eg}H(\\mathrm{F}) = -328\\,\\mathrm{kJ/mol}',
    description:
      'Covers endothermic ionization steps (Be > B penetration, N > O half-filled p³, giant core jumps), exothermic/endothermic electron gain enthalpy anomalies (Cl > F, S > O, Δ_egH₂ > 0), and χ scales.',
    visualizerKey: 'PeriodicEnergeticsAndOxidesVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'IE₁ Kinks (Be > B, N > O) & Successive Jumps',
        shortCue: 'Filled s² shielding and half-filled p³ exchange stability break period increase; huge IE jump reveals noble core (e.g. IE₂ for Na).',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Electron Gain Enthalpy (Cl > F, S > O & Positive Barriers)',
        shortCue: 'Compact 2p shell repels added e⁻ → Cl more exothermic than F; Group 2 (s²), 15 (p³), 18 (p⁶) and ALL 2nd additions (O⁻→O²⁻) are Δ_egH > 0!',
        formula: '|\\Delta_{eg}H|: \\; \\mathrm{Cl > F > Br > I}, \\qquad \\mathrm{S > Se > Te > Po > O}',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'Electronegativity Scales & Bond Polarity',
        shortCue: 'Dimensionless property of a bonded atom (Pauling F=3.98, O=3.44, N≈Cl≈3.04–3.16); % ionic ≈ 16Δχ + 3.5(Δχ)².',
        formula: '\\chi_P \\approx \\frac{\\mathrm{IE} + \\mathrm{EA}}{5.6}\\;(\\text{eV}), \\quad \\chi_{AR} = \\frac{0.359 Z_{\\text{eff}}}{r^2} + 0.744',
        keyTrap: 'Notice Oxygen actually has the LEAST negative Δ_egH among chalcogens (S > Se > Te > Po > O!), even smaller magnitude than Po!',
      },
    ],
    pitfalls: [
      'Swapping IUPAC Δ_egH sign (−349 kJ/mol is MORE negative / more favorable than −328 kJ/mol) with magnitude.',
      'Assuming isolated atom Δ_egH measures the same property as bonded-atom electronegativity χ (F > Cl in χ, Cl > F in Δ_egH magnitude).',
    ],
    prerequisites: ['m4'],
    enables: ['m6'],
    position: { x: 420, y: 480 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Valency, Oxides, Diagonal Pairs & Reactivity Trends',
    shortTitle: 'Oxides & Anomalies',
    streamId: 'stream-b',
    streamTitle: 'Shielding, Periodic Trends & Reactivity',
    streamColor: '#A855F7',
    iconName: 'flame',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 10,
    keyFormula: '\\mathrm{Na_2O, MgO}\\;(\\text{Basic}) \\to \\mathrm{Al_2O_3}\\;(\\text{Amphoteric}) \\to \\mathrm{SiO_2, P_4O_{10}, SO_3, Cl_2O_7}\\;(\\text{Acidic})',
    description:
      'Connects valence electron trends, inert pair stability in heavy p-block cations, metallic vs nonmetallic reactivity, Period 3 oxide acid-base inversion, and Period 2 diagonal relationships.',
    visualizerKey: 'PeriodicEnergeticsAndOxidesVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Valency, Variable Oxidation States & Inert Pair Effect',
        shortCue: 'Main-group max covalency obeys Period 2 limit = 4 (no 2d orbitals!); lower (G−2) state stabilizes down G13–G15 (Tl⁺, Pb²⁺, Bi³⁺).',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'Oxide Acid–Base Periodicity',
        shortCue: 'Basic character follows metallic character (bottom-left); acidic character tracks electronegativity (top-right); CO, NO, N₂O are neutral!',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'Second-Period Anomalies & Diagonal Relationships',
        shortCue: 'High charge/radius ratio makes Li↔Mg, Be↔Al, B↔Si mimic diagonally; pπ–pπ multiple bonds (N≡N, C=O) thrive in Period 2.',
        keyTrap: 'Fluorine has max covalency 1 and NEVER exhibits positive oxidation states (+1 in HOF still leaves F at −1 except HOF/F₂O analysis — always −1!).',
      },
    ],
    pitfalls: [
      'Calling CO, NO, or N₂O acidic nonmetal oxides (they are neutral oxides!) or forgetting amphoteric BeO, Al₂O₃, ZnO, Ga₂O₃, SnO/PbO.',
      'Writing [AlF₆]³⁻ analogue [BF₆]³⁻ for Boron (Period 2 elements max out at 4 orbitals / covalency 4 → [BF₄]⁻ only!).',
    ],
    prerequisites: ['m4', 'm5'],
    enables: [],
    position: { x: 740, y: 480 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: "Moseley's X-ray Law & Triad Arithmetic Mean",
    category: 'Genesis of Classification',
    latex: '\\sqrt{\\nu} = a(Z - b), \\qquad A_{\\text{middle}} \\approx \\frac{A_{\\text{light}} + A_{\\text{heavy}}}{2}',
    variables: 'ν: characteristic K_α X-ray frequency; Z: atomic number; a, b: shell screening constants',
    conditions: 'Linearity holds for √ν vs atomic number Z across elements, NOT vs atomic mass.',
    trap: 'Anomalous mass pairs Ar/K, Co/Ni, and Te/I order monotonically ONLY by atomic number Z.',
  },
  {
    id: 'mf2',
    name: 'IUPAC Systematic Nomenclature (Z > 100)',
    category: 'Present Periodic Table',
    latex: '0:\\mathrm{nil},\\;1:\\mathrm{un},\\;2:\\mathrm{bi},\\;3:\\mathrm{tri},\\;4:\\mathrm{quad},\\;5:\\mathrm{pent},\\;6:\\mathrm{hex},\\;7:\\mathrm{sept},\\;8:\\mathrm{oct},\\;9:\\mathrm{enn} \\; + \\; \\mathrm{-ium}',
    variables: 'Construct symbol from lowercase 1-letter abbreviations per digit; capitalize first letter only',
    conditions: 'Drop final i before -ium (bi/tri + ium → bium/trium) and drop one n in enn + nil → ennil.',
    trap: 'For Z = 112 write Ununbium (Uub), NOT Ununbiium!',
  },
  {
    id: 'mf3',
    name: 'Electronic Configuration to Group/Period Formulas',
    category: 's/p/d/f Block Rules',
    latex: '\\text{Period} = n_{\\max}, \\quad \\text{Group} = \\begin{cases} n_s & (s\\text{-block}) \\\\ 12 + n_p & (p\\text{-block}) \\\\ n_{(n-1)d} + n_{ns} & (d\\text{-block}) \\\\ 3 & (4f/5f\\text{-block}) \\end{cases}',
    variables: 'n_s, n_p, n_d: electron counts in valence/penultimate differentiating subshells',
    conditions: 'Watch exceptions: He (1s²) sits in Group 18; Pd ([Kr]4d¹⁰ 5s⁰) sits in Period 5, Group 10.',
    trap: 'Do NOT classify d-block Z=30 (Zn), 48 (Cd), 80 (Hg) as transition elements — their d¹⁰ shells are completely filled.',
  },
  {
    id: 'mf4',
    name: 'Slater Effective Nuclear Charge & Radii Relations',
    category: 'Atomic & Ionic Radii',
    latex: 'Z_{\\text{eff}} = Z - \\sigma, \\qquad r_{\\text{vdW}} > r_{\\text{metallic}} > r_{\\text{covalent}}, \\qquad r_{\\text{anion}} > r_{\\text{neutral}} > r_{\\text{cation}}',
    variables: 'σ: Slater shielding constant (0.35 same n, 0.85 n−1, 1.00 deeper inner core for sp)',
    conditions: 'Isoelectronic ions satisfy r ∝ 1/Z qualitatively as electron cloud count stays identical.',
    trap: 'Poor 4f shielding yields Lanthanoid Contraction: Period 5 & 6 pairs Zr/Hf, Nb/Ta, Mo/W share virtually identical radii!',
  },
  {
    id: 'mf5',
    name: 'Period 2 & 3 Ionization Enthalpy Orderings',
    category: 'Ionization Enthalpy',
    latex: '\\mathrm{IE}_1(\\text{P2}):\\; \\mathrm{Li < B < Be < C < O < N < F < Ne}, \\qquad \\mathrm{IE}_1(\\text{P3}):\\; \\mathrm{Na < Al < Mg < Si < S < P < Cl < Ar}',
    variables: 'kJ mol⁻¹ endothermic energy required to remove outermost electron from isolated gaseous atom M(g) → M⁺(g) + e⁻',
    conditions: 'Measured in isolated gaseous state at 0 K; IE₁ < IE₂ < IE₃ strictly for any single element.',
    trap: 'Giant jump between IE_k and IE_{k+1} directly reveals k valence electrons (e.g. Group 2 Mg has massive IE₂ → IE₃ leap).',
  },
  {
    id: 'mf6',
    name: 'Successive Ionization & Second-Row Electron Gain Order',
    category: 'Electron Gain Enthalpy',
    latex: '|\\Delta_{eg}H_1|:\\; \\mathrm{Cl}\\,(349) > \\mathrm{F}\\,(328) > \\mathrm{Br}\\,(325) > \\mathrm{I}\\,(295), \\qquad \\mathrm{S > Se > Te > Po > O}\\,(141\\,\\mathrm{kJ/mol})',
    variables: 'Signed Δ_egH < 0 means exothermic release; positive EA = −Δ_egH',
    conditions: 'Group 2 (ns²), Group 15 (N +31 kJ/mol, half-filled), Group 18 (ns²np⁶) and ALL 2nd additions (Δ_egH₂ > 0) absorb energy.',
    trap: 'Oxygen actually exhibits the SMALLEST negative electron gain magnitude in Group 16 (S > Se > Te > Po > O)!',
  },
  {
    id: 'mf7',
    name: 'Pauling, Mulliken & Allred-Rochow Electronegativity',
    category: 'Electronegativity Scales',
    latex: '\\chi_P \\approx \\frac{\\mathrm{IE} + \\mathrm{EA}}{5.6}\\;(\\text{eV}) \\approx \\frac{\\mathrm{IE}+\\mathrm{EA}}{540}\\;(\\mathrm{kJ/mol}), \\qquad \\chi_{AR} = \\frac{0.359\\,Z_{\\text{eff}}}{r_{\\text{cov}}(\\text{\\AA})^2} + 0.744',
    variables: 'IE, EA in same units (eV or kJ/mol); r_cov in Angstrom (1 Å = 100 pm)',
    conditions: 'Mulliken χ scales nearly linearly with Pauling χ (F=3.98, O=3.44, Cl=3.16, N=3.04).',
    trap: 'Electronegativity is NOT a constant property of an isolated gas atom — it shifts slightly with hybridization (sp > sp² > sp³ C)!',
  },
  {
    id: 'mf8',
    name: 'Hannay–Smyth % Ionic Character & Oxide Polarity',
    category: 'Bond Polarity & Oxides',
    latex: '\\%\\,\\text{Ionic} = 16\\,|\\chi_A - \\chi_B| + 3.5\\,|\\chi_A - \\chi_B|^2, \\qquad \\text{Basic } \\xrightarrow{\\text{across period}} \\text{ Amphoteric } \\xrightarrow{} \\text{ Acidic}',
    variables: 'Δχ = |χ_A − χ_B| Pauling electronegativity difference; ≥ 50% near Δχ ≈ 2.1',
    conditions: 'Higher element oxidation state shifts even metal oxides acidic (e.g. MnO basic, MnO₂ amphoteric, Mn₂O₇ strongly acidic).',
    trap: 'Neutral oxides (CO, NO, N₂O) neither turn litmus nor neutralize ordinary aqueous acids/bases!',
  },
  {
    id: 'mf9',
    name: 'Period 2 Maximum Covalency & Diagonal Charge Density',
    category: 'Anomalies & Diagonal Rule',
    latex: '\\text{Period 2 max covalency} = 4 \\; (2s + 2p_x + 2p_y + 2p_z), \\qquad \\text{Diagonal Pairs: } \\mathrm{Li\\leftrightarrow Mg},\\; \\mathrm{Be\\leftrightarrow Al},\\; \\mathrm{B\\leftrightarrow Si}',
    variables: 'Charge/radius (ionic potential ϕ = q/r) remains nearly conserved moving down-right diagonally',
    conditions: 'Period 3+ access energetically available 3d orbitals → [AlF₆]³⁻ exists, [BF₆]³⁻ does NOT.',
    trap: 'Nitrogen CANNOT form pentahalide NX₅ (like NCl₅) despite HNO₃ having +5 formal oxidation state (covalency ≤ 4 in NO₃⁻)!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Orbital Subshells & (n+l) Filling Rules',
    targetChapter: 'Structure of the Atom (Ch 02)',
    relationship: 'Every period length (2, 8, 18, 32) and s/p/d/f block width equals twice the number of degenerate angular orbitals 2(2l+1) solved in Chapter 02.',
    takeaway: 'The Periodic Table is literally Schrödinger + Pauli + Aufbau projected onto 2D geometry.',
  },
  {
    id: 'b2',
    sourceModule: 'Electronegativity Δχ & Valence Orbitals',
    targetChapter: 'Chemical Bonding & Molecular Structure',
    relationship: 'Pauling χ difference governs dipole moment, ionic vs covalent character, Fajan polarizing power (tiny cations Be²⁺/Al³⁺ polarize anions), and Period 2 max covalency 4.',
    takeaway: 'BeCl₂ covalent polymer and LiCl solubility tie diagonal charge density directly into Fajan’s rules.',
  },
  {
    id: 'b3',
    sourceModule: 'Lanthanoid Contraction & Inert Pair Effect',
    targetChapter: 'd- and f-Block & p-Block Chemistry',
    relationship: 'Poor 4f screening makes 4d/5d pairs (Zr/Hf, Nb/Ta) nearly inseparable twins, while inert 6s² stabilization explains why Pb²⁺ and Bi³⁺ dominate over +4/+5.',
    takeaway: 'PbO₂ is a powerful oxidizing agent precisely because Pb²⁺ is much more stable than Pb⁴⁺!',
  },
  {
    id: 'b4',
    sourceModule: 'Redox Oxidation States & Oxide Acid–Base Trends',
    targetChapter: 'Redox Reactions & Ionic Equilibrium',
    relationship: 'High oxidation state nonmetal oxoanions (ClO₄⁻, SO₄²⁻, MnO₄⁻) produce strong conjugate oxoacids and strong oxidants via periodic electronegativity shift.',
    takeaway: 'Acid strength climbs sharply with electronegativity (HOCl > HOBr > HOI) and central O.S. (HClO₄ > HClO₃).',
  },
  {
    id: 'b5',
    sourceModule: 'Hybridization State vs Electronegativity',
    targetChapter: 'Organic Chemistry General Principles',
    relationship: 'sp carbon (%s = 50%, χ ≈ 3.29) beats sp² (χ ≈ 2.75) and sp³ (χ ≈ 2.48), making terminal alkynes (HC≡CH) acidic enough for NaNH₂!',
    takeaway: 'Higher s-character means deeper penetration near nucleus → stronger pull on shared bond electrons.',
  },
  {
    id: 'b6',
    sourceModule: 'Ionization + Hydration Enthalpy Balance',
    targetChapter: 'Electrochemistry (Standard E°)',
    relationship: 'Even though Li has the highest IE₁ among alkali metals, tiny Li⁺ boasts extreme exothermic hydration energy Δ_hydH, making Li the strongest aqueous reducing agent!',
    takeaway: 'Gas-phase IE₁ alone does not predict aqueous E° — always sum sublimation + IE₁ + hydration!',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question:
      'According to official IUPAC rules for elements with atomic number Z > 100, what are the systematic name and 3-letter symbol for the superheavy element Z = 119?',
    options: [
      'Ununennium (Uue)',
      'Unnilennium (Une)',
      'Ununnonium (Uun)',
      'Unbiennium (Ube)',
    ],
    correctIndex: 0,
    explanation:
      'Digits of 119 are 1 (un), 1 (un), 9 (enn). Joining with the suffix -ium produces Ununennium, and combining initial root abbreviations gives symbol Uue (no enn+nil or bi/tri+ium elisions are triggered here).',
    topicTag: 'IUPAC Systematic Nomenclature (Z > 100)',
  },
  {
    id: 'mc2',
    question:
      'A neutral transition element has the observed ground-state electronic configuration [Kr] 4d¹⁰ 5s⁰ (Z = 46, Palladium). Which Period, Group, and Block does it occupy?',
    options: [
      'Period 4, Group 12, d-block',
      'Period 5, Group 10, d-block',
      'Period 5, Group 12, d-block',
      'Period 4, Group 10, d-block',
    ],
    correctIndex: 1,
    explanation:
      'Although anomalous 5s⁰ pairing puts all 10 outer electrons into 4d, Palladium has Z = 46 (between Rh Z=45 and Ag Z=47), occupying Period 5 (row between [Kr] 36 and [Xe] 54), Group 10 (Ni triad: Ni, Pd, Pt), inside the d-block.',
    topicTag: 'Electronic Configuration Exceptions & Position',
  },
  {
    id: 'mc3',
    question:
      'Which sequence arranges the 10-electron isoelectronic species strictly in DECREASING order of ionic radius?',
    options: [
      'Al³⁺ > Mg²⁺ > Na⁺ > F⁻ > O²⁻',
      'O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺',
      'F⁻ > O²⁻ > Na⁺ > Mg²⁺ > Al³⁺',
      'O²⁻ > Na⁺ > F⁻ > Mg²⁺ > Al³⁺',
    ],
    correctIndex: 1,
    explanation:
      'All five species contain exactly 10 electrons (1s² 2s² 2p⁶). As nuclear charge Z rises from 8 (O²⁻) to 9 (F⁻) to 11 (Na⁺) to 12 (Mg²⁺) to 13 (Al³⁺), increasing inward Coulomb pull shrinks the electron cloud monotonically: O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺.',
    topicTag: 'Isoelectronic Radius Contraction',
  },
  {
    id: 'mc4',
    question:
      'Which of the following is the TRUE ascending order of FIRST ionization enthalpy (IE₁) for the Period 2 elements Be, B, C, N, and O?',
    options: [
      'Be < B < C < N < O',
      'B < Be < C < N < O',
      'B < Be < C < O < N',
      'Be < B < C < O < N',
    ],
    correctIndex: 2,
    explanation:
      'Verified NIST values (kJ/mol): B (801) < Be (899) < C (1086) < O (1314) < N (1402). Two exceptions occur: Be > B (more penetrating filled 2s² vs singly occupied 2p¹) and N > O (extra exchange stability of half-filled 2p³ vs spin-paired 2p⁴ repulsion).',
    topicTag: 'Ionization Enthalpy Exceptions Across Period 2',
  },
  {
    id: 'mc5',
    question:
      'Which statement regarding signed IUPAC electron gain enthalpy (Δ_egH, negative = exothermic) is chemically CORRECT?',
    options: [
      'Fluorine (F) has a more negative Δ_egH than Chlorine (Cl) because F is smaller and more electronegative.',
      'Chlorine (−349 kJ/mol) has a MORE negative Δ_egH than Fluorine (−328 kJ/mol), and Sulfur exceeds Oxygen for the exact same compact-2p repulsion reason.',
      'Converting gas-phase O⁻(g) + e⁻ → O²⁻(g) is strongly exothermic because O²⁻ achieves a noble-gas neon configuration.',
      'Nitrogen has a large negative Δ_egH lying halfway between Carbon and Oxygen.',
    ],
    correctIndex: 1,
    explanation:
      'Adding an electron to tiny 2p subshells (F, O) triggers strong inter-electronic repulsion compared to roomier 3p shells (Cl, S), making Cl (−349) more exothermic than F (−328) and S (−200) more exothermic than O (−141). Both O⁻ → O²⁻ (+780 kJ/mol) and N (p³, +31 kJ/mol) are endothermic!',
    topicTag: 'Electron Gain Enthalpy Anomalies',
  },
];
