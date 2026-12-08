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
  iconName: 'layers' | 'trending' | 'magnet' | 'flask' | 'atom' | 'sparkles';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH5_MODULES (0..11)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'DBlockConfigAndMagneticVisualizer'
    | 'DBlockPhysicalAndColourVisualizer'
    | 'ChromatePermanganateVisualizer'
    | 'LanthanoidActinoidVisualizer';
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
    title: 'Stream A: d-Block Configurations, Physical Trends & Key Properties',
    shortDesc: 'Groups 3–12 positioning, Cr/Cu exceptions, atomization/E° trends, magnetism & d–d / LMCT colours',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Dichromate/Permanganate Redox, Lanthanoids, Actinoids & Uses',
    shortDesc: 'Cr₂O₇²⁻/KMnO₄ redox chemistry, 4f/5f contraction, Ce⁴⁺/Eu²⁺ states, 5f wide O.S. & catalysis/materials',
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
    title: 'Position in Table & Electronic Configurations of d-Block',
    shortTitle: 'd-Block Position & Config',
    streamId: 'stream-a',
    streamTitle: 'd-Block Structure & General Properties',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 0,
    keyFormula: '(n-1)d^{1\\text{--}10}\\,ns^{0\\text{--}2}, \\qquad d_{\\text{formal}}(M^{q+}) = \\text{Group} - q',
    description:
      'Defines d-block Groups 3–12 (3d, 4d, 5d, 6d rows), explains IUPAC partial-d transition qualification (Cu⁺ vs Cu²⁺, Zn/Cd/Hg excluded), and derives Cr/Cu/Pd anomalies + ns-first cation ionization.',
    visualizerKey: 'DBlockConfigAndMagneticVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Transition Element Definition (Cu vs Zn/Cd/Hg)',
        shortCue: 'Cu, Ag, Au form common incomplete d⁹/d⁸ ions → transition; Zn, Cd, Hg keep filled d¹⁰ in both 0 and +2 states → NOT transition.',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'Ground Anomalies & Cation ns-First Removal',
        shortCue: 'Cr (3d⁵4s¹) & Cu (3d¹⁰4s¹) maximize exchange energy; Pd ([Kr]4d¹⁰5s⁰) drops both 5s; ions ALWAYS lose ns electrons first.',
        formula: '\\mathrm{Fe}\\,([\\mathrm{Ar}]3d^6 4s^2) \\xrightarrow{-2e^-} \\mathrm{Fe^{2+}}\\,([\\mathrm{Ar}]3d^6)',
        isHighYield: true,
      },
      {
        id: 'm1-s3',
        title: 'Four d-Block Series Layout',
        shortCue: '3d (Sc–Zn), 4d (Y–Cd), 5d (La + Hf–Hg), 6d (Ac + Rf–Cn); lanthanoid insertion sits right between La (57) and Hf (72).',
        keyTrap: 'Writing Cr²⁺ as 3d² 4s² instead of 3d⁴, or classifying Sc³⁺ (3d⁰) away from transition series.',
      },
    ],
    pitfalls: [
      'Grouping Zn/Cd/Hg as "transition elements" when NCERT strictly terms them "d-block non-transition elements".',
      'Counting Group 11 (Cu/Ag/Au) with Zn because of neutral d¹⁰s¹ without checking Cu²⁺ (3d⁹) or Au³⁺ (5d⁸).',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
    position: { x: 100, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'General Properties: Physical Trends & Oxidation States',
    shortTitle: 'Trends & Oxidation States',
    streamId: 'stream-a',
    streamTitle: 'd-Block Structure & General Properties',
    streamColor: '#38BDF8',
    iconName: 'trending',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: '\\Delta_a H\\text{ peak } \\approx d^5\\;(\\text{dip at Mn/Tc, Zn}), \\qquad r_{4d} \\approx r_{5d}\\;(\\mathrm{Zr\\approx Hf}), \\qquad E^\\circ(\\mathrm{Cu^{2+}/Cu}) = +0.34\\,\\mathrm{V}',
    description:
      'Connects unpaired metallic bonding to melting points & atomization enthalpies, demonstrates 4d/5d size parity, and analyzes variable oxidation states via thermodynamic sublimation + IE + hydration cycles.',
    visualizerKey: 'DBlockPhysicalAndColourVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Atomization Enthalpy, m.p. & Mn/Zn Dips',
        shortCue: 'Peak metallic cohesion near d⁵ (Cr, Mo, W); stable 3d⁵ makes Mn drop unexpectedly, while filled 3d¹⁰ makes Zn/Cd/Hg soft/volatile.',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Variable Oxidation States & E° Thermodynamics',
        shortCue: '3d & 4s participate up to Group max (Mn +7 in MnO₄⁻; Cr +6); only Cu has E°(M²⁺/M) > 0 (+0.34 V) and Cu⁺ disproportionates aqueously!',
        formula: '2\\mathrm{Cu^+}(aq) \\longrightarrow \\mathrm{Cu^{2+}}(aq) + \\mathrm{Cu}(s) \\quad (\\text{driven by } \\Delta_{\\text{hyd}}H(\\mathrm{Cu^{2+}}))',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: 'High-O.S. Stabilization by Fluorine & Oxygen',
        shortCue: 'O stabilizes HIGHER O.S. than F (Mn₂O₇ has +7 via pπ–dπ O bonds, while highest Mn fluoride is only MnF₄!).',
        keyTrap: 'Comparing Cr⁶⁺ vs W⁶⁺: unlike p-block inert pair, heavier 4d/5d transition metals stabilize HIGHER oxidation states (WO₃ is non-oxidizing vs CrO₃)!',
      },
    ],
    pitfalls: [
      'Assuming E°(M²⁺/M) depends only on IE₁+IE₂ (Cu²⁺ beats Cu⁺ in water exclusively because of massive Cu²⁺ hydration energy!).',
      'Predicting Mn³⁺ (d⁴) is stable against reduction; Mn³⁺ is a strong oxidant striving back to half-filled d⁵ Mn²⁺.',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm4'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Magnetism, Colour (d–d vs LMCT), Catalysis & Interstitials',
    shortTitle: 'Magnetism, Colour & Uses',
    streamId: 'stream-a',
    streamTitle: 'd-Block Structure & General Properties',
    streamColor: '#38BDF8',
    iconName: 'magnet',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 4,
    keyFormula: '\\mu_{\\text{so}} = \\sqrt{n(n+2)}\\,\\mathrm{BM}, \\qquad d^1\\text{--}d^9 \\to d\\text{–}d\\text{ colour}, \\qquad d^0\\;(\\mathrm{MnO_4^-,\\; Cr_2O_7^{2-}}) \\to \\text{LMCT colour}',
    description:
      'Explains spin-only paramagnetism of 3d ions, crystal-field d–d visible absorption vs intense d⁰ Ligand-to-Metal Charge Transfer, multi-valent catalysis, alloys, and non-stoichiometric interstitial carbides.',
    visualizerKey: 'DBlockConfigAndMagneticVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Spin-Only Magnetic Moment (3d Ions)',
        shortCue: '1→5 unpaired e⁻ scale 1.73, 2.84, 3.87, 4.90, 5.92 BM; d⁰ (Sc³⁺, Ti⁴⁺) and d¹⁰ (Cu⁺, Zn²⁺) have μ = 0.',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 'd–d Transitions vs d⁰ LMCT Colour Exception',
        shortCue: 'Aqueous Mn²⁺ is ultra-pale pink (spin-forbidden d⁵), whereas d⁰ MnO₄⁻, CrO₄²⁻, Cr₂O₇²⁻ show intense colour via O(2p)→M(3d) LMCT!',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'Catalysts, Alloys & Interstitial Compounds',
        shortCue: 'V₂O₅ (Contact SO₂→SO₃), Fe (Haber); tiny H/B/C/N trapped in lattice holes preserve conductivity while raising hardness/m.p.',
        keyTrap: 'Claiming KMnO₄ or K₂Cr₂O₇ are colourless because Mn(VII) and Cr(VI) are d⁰ (LMCT makes them intensely coloured!).',
      },
    ],
    pitfalls: [
      'Mixing up spin-only formula for Cu²⁺ (d⁹ → 1 unpaired → 1.73 BM, NOT 9) or Ni²⁺ (d⁸ → 2 unpaired → 2.84 BM).',
      'Thinking interstitial carbides/nitrides like TiC or Fe₃H are brittle ionic salts (they retain metallic conductivity and chemical inertness!).',
    ],
    prerequisites: ['m1', 'm2'],
    enables: ['m4', 'm6'],
    position: { x: 740, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Key Transition Compounds: K₂Cr₂O₇ & KMnO₄',
    shortTitle: 'Dichromate & Permanganate',
    streamId: 'stream-b',
    streamTitle: 'Compounds, Inner Transition & Applications',
    streamColor: '#A855F7',
    iconName: 'flask',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: '2\\mathrm{CrO_4^{2-}} + 2\\mathrm{H^+} \\rightleftharpoons \\mathrm{Cr_2O_7^{2-}} + \\mathrm{H_2O}, \\qquad \\mathrm{MnO_4^-}:\\; n=5\\;(\\text{acid}),\\; n=3\\;(\\text{neut.}),\\; n=1\\;(\\text{alk.})',
    description:
      'Details chromite ore preparation, chromate–dichromate pH switching (Cr +6 non-redox), tetrahedral/bridged structures, and permanganate redox stoichiometry across acidic (5e⁻), neutral (3e⁻), and strongly alkaline (1e⁻) media.',
    visualizerKey: 'ChromatePermanganateVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'K₂Cr₂O₇ Preparation & pH Interconversion',
        shortCue: 'Yellow tetrahedral CrO₄²⁻ dimerizes to orange O-bridged Cr₂O₇²⁻ below pH ~6 while maintaining Cr(+6) throughout.',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'KMnO₄ Preparation & Alkaline Manganate Disproportionation',
        shortCue: 'Pyrolusite MnO₂ + KOH + O₂ → dark green K₂MnO₄ (+6), which disproportionates in acid/CO₂: 3 MnO₄²⁻ + 4 H⁺ → 2 MnO₄⁻ + MnO₂ + 2 H₂O.',
      },
      {
        id: 'm4-s3',
        title: 'Medium-Dependent Oxidations (Cr₂O₇²⁻ vs MnO₄⁻)',
        shortCue: 'Neutral MnO₄⁻ oxidizes I⁻ → IO₃⁻ (iodate!), whereas acidic MnO₄⁻ and Cr₂O₇²⁻ oxidize I⁻ → I₂; only dil. H₂SO₄ works safely (HCl releases Cl₂!).',
        formula: '\\mathrm{C_2O_4^{2-}} \\xrightarrow{\\mathrm{MnO_4^-/H^+}} 2\\mathrm{CO_2} \\quad (2:5\\text{ mole ratio})',
        isHighYield: true,
        keyTrap: 'Acidifying KMnO₄ titrations with HCl interferes by oxidizing Cl⁻ to Cl₂ gas — always acidify with dil. H₂SO₄!',
      },
    ],
    pitfalls: [
      'Writing iodometric/neutral MnO₄⁻ + I⁻ giving I₂ instead of iodate IO₃⁻ (2 MnO₄⁻ + H₂O + I⁻ → 2 MnO₂ + 2 OH⁻ + IO₃⁻).',
      'Forgetting that chromate ↔ dichromate conversion is acid-base oligomerization, NOT an oxidation-reduction reaction.',
    ],
    prerequisites: ['m2', 'm3'],
    enables: ['m6'],
    position: { x: 100, y: 480 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'The Lanthanoids (4f) & The Actinoids (5f)',
    shortTitle: 'Lanthanoids & Actinoids',
    streamId: 'stream-b',
    streamTitle: 'Compounds, Inner Transition & Applications',
    streamColor: '#A855F7',
    iconName: 'atom',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 9,
    keyFormula: '\\mathrm{Ln^{3+}} = [\\mathrm{Xe}]4f^{Z-57}, \\qquad r(\\mathrm{La^{3+}})\\,103.2\\,\\mathrm{pm} \\longrightarrow r(\\mathrm{Lu^{3+}})\\,86.1\\,\\mathrm{pm}',
    description:
      'Compares deep-core 4f lanthanoid +3 uniformity (Ce⁴⁺ oxidant, Eu²⁺/Yb²⁺ reductants) and lanthanoid contraction consequences with reactive, radioactive 5f actinoids spanning +3 to +7 oxidation states.',
    visualizerKey: 'LanthanoidActinoidVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Lanthanoid Configs, +3 Norm & f⁰/f⁷/f¹⁴ Ions',
        shortCue: 'Neutral Gd keeps 4f⁷ 5d¹ 6s²; Ln³⁺ strips 6s + 5d neatly; Ce⁴⁺ (4f⁰, oxidant), Eu²⁺ (4f⁷, reductant), Yb²⁺ (4f¹⁴, reductant).',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Lanthanoid Contraction & Hydroxide Basicity',
        shortCue: 'Diffuse poorly-shielding 4f shell shrinks ionic radius steadily La³⁺ → Lu³⁺, making La(OH)₃ > Lu(OH)₃ basicity and equalizing Zr/Hf.',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'Actinoids (5f): Wide O.S., Greater Covalency & Radioactivity',
        shortCue: 'Narrow 5f/6d/7s energy gap yields +3..+7 (Np, Pu) and uranyl UO₂²⁺; steeper actinoid contraction & greater complex formation than Ln.',
        keyTrap: 'Eu²⁺ has a half-filled 4f⁷ configuration, YET it is still a STRONG REDUCING AGENT trying to reach the dominant lanthanoid +3 oxidation state!',
      },
    ],
    pitfalls: [
      'Reversing lanthanoid hydroxide basicity: smaller Lu³⁺ is MORE covalent (Fajans!) and hence LESS basic than La(OH)₃.',
      'Confusing 4f shielded paramagnetic lanthanoid spectra (narrow line-like absorption) with broad crystal-field 3d bands.',
    ],
    prerequisites: ['m1', 'm2'],
    enables: ['m6'],
    position: { x: 420, y: 480 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Applications of d- and f-Block Elements',
    shortTitle: 'Applications & Catalysis',
    streamId: 'stream-b',
    streamTitle: 'Compounds, Inner Transition & Applications',
    streamColor: '#A855F7',
    iconName: 'sparkles',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 11,
    keyFormula: '\\mathrm{TiCl_4 + Al(C_2H_5)_3}\\;(\\text{Ziegler–Natta}), \\qquad \\text{Mischmetall} \\approx 95\\%\\,\\mathrm{Ln} + 5\\%\\,\\mathrm{Fe}',
    description:
      'Synthesizes real-world industrial, technological, and biological roles across d-catalysts (Contact, Haber, Wacker, Ziegler–Natta), alloys/steels, mischmetall pyrophoric lighters, NdFeB magnets, and MRI Gd³⁺.',
    visualizerKey: 'DBlockPhysicalAndColourVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Industrial Transition Catalysts',
        shortCue: 'V₂O₅ (Contact H₂SO₄), Fe+Mo (Haber NH₃), TiCl₄/AlR₃ (HDPE), PdCl₂ (Wacker C₂H₄→CH₃CHO), Ni/Pt hydrogenation.',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'Alloys, Mischmetall & Optical/Magnetic Tech',
        shortCue: 'Mischmetall (~95% Ce/La/Nd lanthanoids + ~5% Fe + Mg) yields lighter flints/bullets; Nd₂Fe₁₄B supermagnets; CeO₂ glass polishing.',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'Biomedical & Nuclear Roles',
        shortCue: 'Gd³⁺ (7 unpaired 4f e⁻) MRI contrast chelates; cisplatin (Pt), hemoglobin Fe²⁺, chlorophyll/cobalamin Co; UO₂/Pu fuels & ²⁴¹Am smoke sensors.',
        keyTrap: 'In Ziegler–Natta polymerization of ethene, the titanium cocatalyst pair is TiCl₄ + Al(C₂H₅)₃, NOT V₂O₅ or Cr₂O₃!',
      },
    ],
    pitfalls: [
      'Calling Mischmetall a transition-metal-only alloy (it is predominantly ~95% lanthanoid rare-earth alloy + ~5% iron!).',
      'Forgetting AgBr (light-sensitive decomposition) in classical photographic emulsions.',
    ],
    prerequisites: ['m3', 'm4', 'm5'],
    enables: [],
    position: { x: 740, y: 480 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'd-Block Configuration & Formal d-Electron Rule',
    category: 'Electronic Structure',
    latex: 'M^0:\\; [\\text{Noble}]\\,(n-1)d^{1\\text{--}10}\\,ns^{0\\text{--}2}, \\qquad d_{\\text{ion}}(M^{q+}) = \\text{Group} - q',
    variables: 'Group ∈ {3..12}; q: positive oxidation state (always strip ns first)',
    conditions: 'Holds universally for all 3d, 4d, and 5d cations (e.g. Fe²⁺ = 8−2 = 6 ⇒ d⁶).',
    trap: 'Neutral Cr (d⁵s¹), Cu (d¹⁰s¹), Nb/Mo/Ru/Rh (4dⁿ5s¹), Pd (4d¹⁰5s⁰), Pt (5d⁹6s¹) break simple ns² building.',
  },
  {
    id: 'mf2',
    name: 'Spin-Only Magnetic Moment',
    category: 'Magnetism',
    latex: '\\mu_{\\text{so}} = \\sqrt{n(n+2)}\\,\\mathrm{BM} \\qquad (n = \\text{unpaired } d\\text{ electrons } \\in [0, 5])',
    variables: 'BM = Bohr Magneton; n=1→1.73, n=2→2.84, n=3→3.87, n=4→4.90, n=5→5.92 BM',
    conditions: 'Exact when orbital angular momentum contribution is quenched (good for 3d ions, NOT 4f lanthanoids!).',
    trap: 'Always note the integer part of √(n(n+2)) equals n directly (e.g. μ ≈ 3.9 BM immediately signals n = 3!).',
  },
  {
    id: 'mf3',
    name: 'Standard Electrode Potential Cycle (M²⁺ / M)',
    category: 'Thermodynamics & E°',
    latex: '\\Delta G^\\circ_{\\text{cell}} \\sim \\Delta_a H^\\circ + (\\mathrm{IE}_1 + \\mathrm{IE}_2) + \\Delta_{\\text{hyd}}H^\\circ(M^{2+})',
    variables: 'Δ_a H: atomization (+); IE₁+IE₂: gas ionization (+); Δ_hyd H: aqueous hydration (−)',
    conditions: 'High exothermic hydration stabilizes Cu²⁺ (over Cu⁺) and makes E°(Mn²⁺/Mn, Zn²⁺/Zn) negative despite d⁵/d¹⁰ IE peaks.',
    trap: 'Cu is the ONLY 3d metal with positive E°(Cu²⁺/Cu) = +0.34 V and does NOT liberate H₂ from dilute HCl/H₂SO₄!',
  },
  {
    id: 'mf4',
    name: 'Aqueous Cu⁺ Disproportionation',
    category: 'Stability of Ions',
    latex: '2\\,\\mathrm{Cu}^+(aq) \\longrightarrow \\mathrm{Cu}^{2+}(aq) + \\mathrm{Cu}(s) \\qquad (E^\\circ_{\\text{cell}} > 0)',
    variables: 'Small, doubly charged Cu²⁺ releases substantially more exothermic hydration enthalpy than Cu⁺',
    conditions: 'Reverses in solid/insoluble salts (CuCl, CuI, Cu₂O, Cu₂S) where lattice energy dominates over hydration!',
    trap: 'Adding KI to Cu²⁺(aq) precipitates white Cu₂I₂ + I₂ because I⁻ stabilizes insoluble Cu⁺ lattice!',
  },
  {
    id: 'mf5',
    name: 'Chromium Oxide Acidity & Chromate–Dichromate pH Switch',
    category: 'Important Compounds',
    latex: '\\underset{\\text{Basic}}{\\mathrm{CrO}} \\to \\underset{\\text{Amphoteric}}{\\mathrm{Cr_2O_3}} \\to \\underset{\\text{Acidic}}{\\mathrm{CrO_3}}; \\qquad 2\\mathrm{CrO_4^{2-}} + 2\\mathrm{H^+} \\rightleftharpoons \\mathrm{Cr_2O_7^{2-}} + \\mathrm{H_2O}',
    variables: 'Both CrO₄²⁻ (yellow tetrahedral) and Cr₂O₇²⁻ (orange two corner-sharing tetrahedra) have Cr(+6)',
    conditions: 'Shifting equilibrium by H⁺ or OH⁻ is pure acid-base oligomerization (Δ O.S. = 0).',
    trap: 'Cr₂O₇²⁻ has six equivalent terminal Cr–O bonds (~163 pm) and TWO longer Cr–O–Cr bridging bonds (~179 pm, angle ~126°)!',
  },
  {
    id: 'mf6',
    name: 'Potassium Dichromate Acidic Oxidations',
    category: 'Dichromate Redox',
    latex: '\\mathrm{Cr_2O_7^{2-}} + 14\\mathrm{H^+} + 6e^- \\longrightarrow 2\\mathrm{Cr^{3+}}\\,(green) + 7\\mathrm{H_2O} \\qquad (\\text{Eq. mass } = M / 6)',
    variables: 'E° = +1.33 V; stoichiometric oxidant for Fe²⁺ (1:6), Sn²⁺ (1:3), I⁻ (1:6 → 3 I₂), H₂S (1:3 → 3 S)',
    conditions: 'Acidified Cr₂O₇²⁻ forms deep blue volatile CrO₅ (butterfly peroxo-complex, Cr in +6!) with H₂O₂.',
    trap: 'Chromyl chloride test (red CrO₂Cl₂ vapour) distinguishes Cl⁻ chlorides from Br⁻/I⁻/AgCl/HgCl₂!',
  },
  {
    id: 'mf7',
    name: 'Potassium Permanganate Three-Medium Stoichiometry',
    category: 'Permanganate Redox',
    latex: '\\mathrm{MnO_4^-} \\xrightarrow{\\text{Acid } (+5e^-)} \\mathrm{Mn^{2+}}\\;(M/5), \\quad \\xrightarrow{\\text{Neutral } (+3e^-)} \\mathrm{MnO_2}\\;(M/3), \\quad \\xrightarrow{\\text{Conc. Base } (+1e^-)} \\mathrm{MnO_4^{2-}}\\; (M/1)',
    variables: 'KMnO₄ molar mass ≈ 158.0 g/mol → equivalent masses 31.6, 52.7, and 158.0 g eq⁻¹',
    conditions: 'Neutral/faintly alkaline KMnO₄ oxidizes thiosulfate S₂O₃²⁻ → SO₄²⁻ and iodide I⁻ → IO₃⁻.',
    trap: 'HCl is NEVER used to acidify KMnO₄ titrations because MnO₄⁻ oxidizes Cl⁻ to toxic Cl₂ gas.',
  },
  {
    id: 'mf8',
    name: 'Lanthanoid Ion Configuration & Hydroxide Basicity Trend',
    category: 'Lanthanoids (4f)',
    latex: '\\mathrm{Ln^{3+}} = [\\mathrm{Xe}]\\,4f^{Z-57}, \\qquad \\text{Basicity: } \\mathrm{La(OH)_3} > \\dots > \\mathrm{Lu(OH)_3}, \\qquad r(\\mathrm{Zr}^{4+}) \\approx r(\\mathrm{Hf}^{4+})',
    variables: 'Ce⁴⁺ (4f⁰, strong oxidant), Eu²⁺ (4f⁷, reductant), Yb²⁺ (4f¹⁴, reductant), Gd³⁺ (4f⁷, 7 unpaired)',
    conditions: 'Lanthanoid magnetic moments require spin + orbital J (μ = g√(J(J+1)) BM) except 4f⁷ Gd³⁺/Eu²⁺.',
    trap: 'Mischmetall (~95% lanthanoids + ~5% Fe) + Mg produces pyrophoric sparks & aircraft structural alloys.',
  },
  {
    id: 'mf9',
    name: 'Actinoids vs Lanthanoids Comparative Law',
    category: 'Actinoids (5f)',
    latex: '5f \\approx 6d \\approx 7s\\text{ energies} \\implies \\text{O.S. } +3 \\text{ to } +7\\;(\\mathrm{U, Np, Pu}); \\qquad \\mathrm{Lr}\\,(Z=103): [\\mathrm{Rn}]5f^{14}7s^2 7p^1',
    variables: '5f orbitals extend farther spatially and shield even less effectively than 4f orbitals',
    conditions: 'Every actinoid element beyond Bismuth is radioactive; beyond U (Z=92) are transuranics.',
    trap: 'Unlike lanthanoids (where oxocations like CeO₂²⁺ don’t form), actinoids readily form linear M=O dioxocations like UO₂²⁺ and PuO₂²⁺!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Orbital Splitting & d–d Transitions',
    targetChapter: 'Coordination Compounds',
    relationship: 'Crystal field Δ_oct determines exact λ_abs of [Ti(H₂O)₆]³⁺ vs [CoCl₄]²⁻ as well as spectrochemical shifts between weak (high-spin) and strong-field (low-spin) magnetic moments.',
    takeaway: 'Every hexaaqua colour and spin-only μ value in Chapter 05 gets explained quantitatively in Coordination Chemistry.',
  },
  {
    id: 'b2',
    sourceModule: 'Cr/Cu Anomalies & ns-First Cation Removal',
    targetChapter: 'Structure of the Atom & Periodicity',
    relationship: 'Aufbau exchange stability (3d⁵4s¹, 3d¹⁰4s¹) and 4f/3d poor shielding directly extend Ch 02/03 principles into transition series trends.',
    takeaway: 'Lanthanoid contraction introduced in Ch 03 finds full structural expression in Zr≈Hf parity here.',
  },
  {
    id: 'b3',
    sourceModule: 'KMnO₄ & K₂Cr₂O₇ Equivalent Mass (n-Factor)',
    targetChapter: 'Redox Reactions & Volumetric Titrations',
    relationship: 'KMnO₄ self-indicating titrations against Fe²⁺ (1:5) or oxalate C₂O₄²⁻ (2:5) in dil. H₂SO₄ are quintessential volumetric titration benchmarks.',
    takeaway: 'Medium switches (n = 5 vs 3 vs 1) change KMnO₄ equivalent weight without altering molar mass.',
  },
  {
    id: 'b4',
    sourceModule: 'M²⁺/M E° Cycles & Disproportionation',
    targetChapter: 'Electrochemistry & Thermodynamics',
    relationship: 'Combining Δ_a H, IE₁+IE₂, and Δ_hyd H evaluates ΔG° = −nFE° for predicting whether Cu⁺ or Mn³⁺ disproportionates in water.',
    takeaway: 'A negative aqueous hydration term can tip an endothermic ionization step into spontaneous reaction!',
  },
  {
    id: 'b5',
    sourceModule: 'Catalytic Cycles & Organometallics',
    targetChapter: 'Hydrocarbons & Chemical Kinetics',
    relationship: 'Transition-metal d-orbitals lower E_a via temporary π/σ intermediates in catalytic hydrogenation (Ni/Pd/Pt), Contact process (V₂O₅), and alkene polymerization (Ziegler–Natta).',
    takeaway: 'Variable oxidation states let catalysts swing up and down by 1–2 electrons seamlessly.',
  },
  {
    id: 'b6',
    sourceModule: 'Radii, Basicity & Complex Reactivity',
    targetChapter: 'Qualitative Salt Analysis',
    relationship: 'Colour changes (white Zn²⁺, green Cr³⁺, yellow CrO₄²⁻ → orange Cr₂O₇²⁻, deep blue [Cu(NH₃)₄]²⁺, chromyl chloride red vapour) anchor inorganic lab ion identification.',
    takeaway: 'LMCT and pH shifts serve as rapid visual indicators in qualitative analysis.',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question:
      'Which pair consists of a d-block ion that displays INTENSE COLOUR despite having a d⁰ configuration, paired with a d-block element that is NOT a conventional transition element?',
    options: [
      'Ti³⁺ and Cu',
      'MnO₄⁻ and Zn',
      'Fe³⁺ and Ag',
      'V²⁺ and Ni',
    ],
    correctIndex: 1,
    explanation:
      'In permanganate (MnO₄⁻), Manganese is in the +7 formal oxidation state ([Ar] 3d⁰), yet it is intensely deep purple due to O(2p) → Mn(3d) Ligand-to-Metal Charge Transfer (LMCT). Meanwhile, Zinc (3d¹⁰ 4s²) keeps a completely filled d¹⁰ subshell in both elemental Zn and Zn²⁺, so it is a d-block non-transition metal.',
    topicTag: 'LMCT Colour Exception & Transition Definition',
  },
  {
    id: 'mc2',
    question:
      'What are the spin-only magnetic moments (μ = √(n(n+2)) BM) of aqueous Cr²⁺ (Z = 24) and Mn²⁺ (Z = 25) high-spin ions respectively?',
    options: [
      '2.84 BM and 3.87 BM',
      '4.90 BM and 5.92 BM',
      '3.87 BM and 4.90 BM',
      '5.92 BM and 4.90 BM',
    ],
    correctIndex: 1,
    explanation:
      'Removing 4s electrons first gives: Cr²⁺ = [Ar] 3d⁴ → 4 unpaired electrons ⇒ √(4×6) = √24 ≈ 4.90 BM; Mn²⁺ = [Ar] 3d⁵ → 5 unpaired electrons ⇒ √(5×7) = √35 ≈ 5.92 BM.',
    topicTag: 'd-Ion Configuration & Spin-Only Magnetism',
  },
  {
    id: 'mc3',
    question:
      'If M is the molar mass of KMnO₄ (~158 g mol⁻¹), what are its equivalent weights in (i) strongly acidic, (ii) neutral/faintly alkaline, and (iii) strongly concentrated alkaline solution?',
    options: [
      'M/5, M/3, M/1',
      'M/7, M/4, M/6',
      'M/3, M/5, M/1',
      'M/5, M/1, M/3',
    ],
    correctIndex: 0,
    explanation:
      'In acidic medium, MnO₄⁻ (+7) reduces to Mn²⁺ (+2, n = 5 ⇒ M/5 = 31.6). In neutral/faintly alkaline medium, it stops at MnO₂ (+4, n = 3 ⇒ M/3 = 52.7). In concentrated alkali, it takes 1 electron to green MnO₄²⁻ (+6, n = 1 ⇒ M/1 = 158.0).',
    topicTag: 'KMnO₄ Medium n-Factor',
  },
  {
    id: 'mc4',
    question:
      'Which statement accurately explains aqueous Ce⁴⁺ and Eu²⁺ redox behaviour alongside the relative basic strength of La(OH)₃ vs Lu(OH)₃?',
    options: [
      'Ce⁴⁺ is a strong reducing agent; Eu²⁺ is an oxidizing agent; Lu(OH)₃ is more basic than La(OH)₃.',
      'Ce⁴⁺ is a strong oxidizing agent (striving to +3); Eu²⁺ is a strong reducing agent (despite half-filled 4f⁷); La(OH)₃ is MORE basic than Lu(OH)₃.',
      'Both Ce⁴⁺ and Eu²⁺ are completely inert due to 4f⁰ and 4f⁷ stabilization.',
      'La³⁺ and Lu³⁺ share identical ionic radii so both hydroxides are equally basic.',
    ],
    correctIndex: 1,
    explanation:
      'The +3 state dominates all lanthanoids: Ce⁴⁺ (+4 → +3) strongly oxidizes other species (E° = +1.74 V), while Eu²⁺ (+2 → +3) strongly reduces despite its 4f⁷ half-filled state. Across 4f⁰→4f¹⁴ contraction, shrinking Ln³⁺ increases covalent M–OH character, making La(OH)₃ strongest base and Lu(OH)₃ weakest.',
    topicTag: 'Lanthanoid Redox States & Basicity Contraction',
  },
  {
    id: 'mc5',
    question:
      'Why is E°(Cu²⁺/Cu) = +0.34 V uniquely positive across the 3d series, and why do early actinoids (U, Np, Pu) show far wider oxidation states than lanthanoids?',
    options: [
      'Cu has the lowest hydration energy; 5f orbitals are completely buried beneath 4f.',
      'Copper’s high atomization energy and high IE₂ are not compensated by hydration enthalpy; actinoids have nearly degenerate 5f, 6d, and 7s orbitals enabling multi-orbital bonding.',
      'Copper reacts spontaneously with dilute acid; actinoids only show +3.',
      'Copper has a positive IE₃ barrier; actinoids lack relativistic effects.',
    ],
    correctIndex: 1,
    explanation:
      'Turning solid Cu(s) → Cu²⁺(aq) carries a large atomization cost (338 kJ/mol) and steep IE₂ (1958 kJ/mol to disrupt 3d¹⁰) uncompensated by hydration, yielding E° = +0.34 V. In actinoids, 5f, 6d, and 7s lie very close in energy, allowing states up to +6/+7.',
    topicTag: 'Copper E° Anomaly & 5f vs 4f Energetics',
  },
];
