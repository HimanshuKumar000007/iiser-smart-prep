export interface ConceptMapModule {
  id: string;
  moduleNumber: string;
  title: string;
  shortTitle: string;
  description: string;
  streamId: string;
  iconName: string;
  accentHex: string;
  accentBg: string;
  borderColor: string;
  readTabConceptIndex: number;
  keyFormula: string;
  examFrequency: 'Very High' | 'High' | 'Medium';
  difficulty: 'Foundational' | 'Core' | 'Advanced';
  visualizerKey: 'NuclearDensitySizeVisualizer' | 'BindingEnergyPerNucleonCurveVisualizer' | 'RadioactiveDecayLawVisualizer' | 'FissionChainReactionVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: {
    id: string;
    title: string;
    shortCue: string;
    hasFormula: boolean;
    hasTrap: boolean;
    isHighYield: boolean;
    formula?: string;
  }[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Composition & Size' | 'Mass Defect & Binding' | 'Radioactivity' | 'Fission & Fusion';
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
    id: 'stream_a',
    title: 'Nuclear Structure, Size & Binding Stability',
    shortDesc: 'Composition, empirical nuclear radius, invariant density, mass defect, and the B/A stability curve',
    accentColor: '#38BDF8',
    borderColor: '#0284C7'
  },
  {
    id: 'stream_b',
    title: 'Nuclear Dynamics, Radioactivity & Nuclear Energy',
    shortDesc: 'The strong nuclear force, alpha/beta/gamma decays, radioactive half-life, and fission/fusion energetics',
    accentColor: '#F59E0B',
    borderColor: '#D97706'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Atomic Masses and Composition of the Nucleus',
    shortTitle: 'Nuclear Composition',
    description: 'Protons, neutrons, atomic number Z, neutron number N, mass number A = Z + N, nuclear notation ^A_Z X, unified atomic mass unit u, isotopes, isobars, and isotones.',
    streamId: 'stream_a',
    iconName: 'Atom',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.12)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    readTabConceptIndex: 0,
    keyFormula: 'A = Z + N, \\quad 1\\text{ u} = \\frac{m({}^{12}\\text{C})}{12} \\approx 1.6605 \\times 10^{-27}\\text{ kg} \\approx 931.5\\text{ MeV}',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'NuclearDensitySizeVisualizer',
    corePrinciples: [
      'Nucleon number A is strictly conserved in all standard nuclear processes.',
      '1 unified atomic mass unit u is 1/12th the mass of an unbound neutral carbon-12 atom in ground state.',
      'Energy equivalence of 1 u is exactly 931.5 MeV.'
    ],
    pitfalls: [
      'Confusing isotopes (same Z), isobars (same A), and isotones (same N = A - Z).',
      'Forgetting that atomic mass tables give neutral atom masses including Z electrons.'
    ],
    subConcepts: [
      {
        id: 'c1-1',
        title: 'Nuclide Classifications',
        shortCue: 'Isotopes (same Z), isobars (same A), isotones (same N)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'A = Z + N'
      },
      {
        id: 'c1-2',
        title: 'Unified Atomic Mass Unit (u)',
        shortCue: '1 u = 1.66 × 10⁻²⁷ kg ≡ 931.5 MeV',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '1\\text{ u} \\cdot c^2 = 931.5\\text{ MeV}'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Size of the Nucleus and Universal Nuclear Density',
    shortTitle: 'Nuclear Size & Density',
    description: 'Empirical radius R = R₀ A^(1/3), femtometre scale (R₀ ≈ 1.2 fm), volume scaling V ∝ A, and derivation of invariant nuclear matter density ρ ≈ 2.3 × 10¹⁷ kg/m³.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.12)',
    borderColor: 'rgba(6, 182, 212, 0.35)',
    readTabConceptIndex: 1,
    keyFormula: 'R = R_0 A^{1/3}, \\quad \\rho = \\frac{m}{V} = \\frac{A m_u}{\\frac{4}{3}\\pi R_0^3 A} \\approx 2.3 \\times 10^{17}\\text{ kg/m}^3',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'NuclearDensitySizeVisualizer',
    corePrinciples: [
      'Nuclear radius scales with the cube root of mass number: R = R₀ A^(1/3).',
      'Nuclear volume is directly proportional to mass number A (incompressible packing).',
      'Nuclear density is independent of A and identical for all nuclides (~ 2.3 × 10¹⁷ kg/m³).'
    ],
    pitfalls: [
      'Assuming heavy nuclei are denser than light nuclei; density is constant across the entire periodic table.',
      'Using R ∝ A instead of R ∝ A^(1/3).'
    ],
    subConcepts: [
      {
        id: 'c2-1',
        title: 'Empirical Radius Scaling',
        shortCue: 'R = R₀ A^(1/3) with R₀ ≈ 1.2 fm',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'R = R_0 A^{1/3}'
      },
      {
        id: 'c2-2',
        title: 'Universal Density Derivation',
        shortCue: 'ρ ≈ 2.3 × 10¹⁷ kg/m³, independent of A',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\rho = \\frac{3 m_u}{4\\pi R_0^3} = \\text{const}'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Mass–Energy Equivalence and Nuclear Binding Energy',
    shortTitle: 'Binding Energy & B/A Curve',
    description: 'Einstein’s E = mc², nuclear mass defect Δm, binding energy E_b = Δm × 931.5 MeV, binding energy per nucleon B/A curve, Iron peak (Fe-56 at 8.75 MeV/A), and drivers for fission and fusion.',
    streamId: 'stream_a',
    iconName: 'Zap',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    readTabConceptIndex: 2,
    keyFormula: '\\Delta m = [Z m_p + (A-Z) m_n] - M_N, \\quad E_b = \\Delta m \\cdot c^2 = \\Delta m (\\text{in u}) \\times 931.5\\text{ MeV}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'BindingEnergyPerNucleonCurveVisualizer',
    corePrinciples: [
      'Bound nucleus always has less mass than the sum of its isolated constituent nucleons.',
      'B/A curve peaks at Fe-56 (8.75 MeV/nucleon), making it the most tightly bound nuclide.',
      'Fusion of light nuclei (A < 20) moves up the curve toward the peak, releasing energy.',
      'Fission of heavy nuclei (A > 200) splits into middle fragments with higher B/A, releasing energy.'
    ],
    pitfalls: [
      'Mixing nuclear mass with atomic mass in Δm calculation without accounting for electron masses.',
      'Thinking fusion of elements heavier than iron releases energy (fusion beyond iron is endothermic).'
    ],
    subConcepts: [
      {
        id: 'c3-1',
        title: 'Mass Defect & Binding Energy',
        shortCue: 'E_b = Δm × 931.5 MeV',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'E_b = \\Delta m \\cdot 931.5\\text{ MeV}'
      },
      {
        id: 'c3-2',
        title: 'The B/A Curve & Iron Peak',
        shortCue: 'Fe-56 maximum at 8.75 MeV/nucleon, fusion/fission drivers',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\frac{B}{A} = \\frac{E_b}{A}'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Nuclear Force and Nuclear Stability',
    shortTitle: 'Nuclear Force',
    description: 'The strong fundamental interaction: short-range (1–2 fm), repulsive hard core (< 0.5 fm), charge independence (F_pp ≈ F_nn ≈ F_pn), saturation property, and the N/Z stability valley.',
    streamId: 'stream_b',
    iconName: 'ShieldAlert',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.12)',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    readTabConceptIndex: 3,
    keyFormula: 'F_{\\text{nuclear}} \\gg F_{\\text{Coulomb}} \\gg F_{\\text{gravity}} \\quad (\\text{at } r \\approx 1\\text{ fm})',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'BindingEnergyPerNucleonCurveVisualizer',
    corePrinciples: [
      'Strongest known fundamental force (~100 times stronger than Coulomb repulsion at 1 fm).',
      'Short range: falls to negligible values beyond ~ 2 fm.',
      'Charge independent: nuclear force between p-p, n-n, and p-n is identical in the same quantum state.',
      'Repulsive below 0.5 fm, preventing the nucleus from collapsing to a point.'
    ],
    pitfalls: [
      'Believing nuclear force follows an inverse-square law (it has exponential Yukawa decay ~ e^(-r/r₀)/r).',
      'Assuming p-p total force is identical to n-n (nuclear strong force is identical, but Coulomb repulsion also acts between p-p).'
    ],
    subConcepts: [
      {
        id: 'c4-1',
        title: 'Strong Force Properties',
        shortCue: 'Short range, charge independent, saturation, repulsive core',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c4-2',
        title: 'N/Z Stability Valley',
        shortCue: 'N/Z ≈ 1 for light nuclei, N/Z ≈ 1.5 for heavy nuclei',
        hasFormula: false,
        hasTrap: false,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Radioactivity and Nuclear Decay',
    shortTitle: 'Radioactivity & Decay Law',
    description: 'Spontaneous nuclear transmutation, alpha decay (Q-value kinematics), beta-minus (antineutrino) and beta-plus (neutrino) decay, gamma de-excitation, radioactive decay law N(t) = N₀ e^(-λt), activity, half-life T_1/2, and mean life τ.',
    streamId: 'stream_b',
    iconName: 'Activity',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.12)',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    readTabConceptIndex: 4,
    keyFormula: 'N(t) = N_0 e^{-\\lambda t}, \\quad T_{1/2} = \\frac{\\ln 2}{\\lambda} \\approx \\frac{0.693}{\\lambda}, \\quad \\tau = \\frac{1}{\\lambda}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'RadioactiveDecayLawVisualizer',
    corePrinciples: [
      'Radioactive decay is a purely statistical, spontaneous quantum process unaffected by temperature or pressure.',
      'Activity A(t) = -dN/dt = λ N(t) = A₀ e^(-λt).',
      'Half-life relation: T_1/2 = 0.693 / λ; Mean life: τ = 1 / λ = 1.443 T_1/2.',
      'After n half-lives: N = N₀ / 2^n.'
    ],
    pitfalls: [
      'Confusing fraction remaining (N/N₀ = 1/2^n) with fraction decayed (1 - 1/2^n).',
      'Forgetting that the beta-decay spectrum is continuous because energy is shared with a neutrino/antineutrino.'
    ],
    subConcepts: [
      {
        id: 'c5-1',
        title: 'Exponential Decay Law & Activity',
        shortCue: 'N(t) = N₀ e^(-λt), A = λN',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'A = \\lambda N = \\frac{0.693}{T_{1/2}} N'
      },
      {
        id: 'c5-2',
        title: 'Alpha, Beta & Gamma Emission',
        shortCue: 'Alpha (He nucleus), Beta (electron/positron + neutrino), Gamma (photon)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'T_{1/2} = \\tau \\ln 2'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Nuclear Energy: Fission, Fusion and Applications',
    shortTitle: 'Fission & Fusion Energy',
    description: 'Thermal neutron fission of U-235, prompt vs delayed neutrons, multiplication factor k (subcritical, critical, supercritical), nuclear reactor components (moderator, control rods, coolant), and thermonuclear fusion (D-T and solar p-p cycle).',
    streamId: 'stream_b',
    iconName: 'Flame',
    accentHex: '#EF4444',
    accentBg: 'rgba(239, 68, 68, 0.12)',
    borderColor: 'rgba(239, 68, 68, 0.35)',
    readTabConceptIndex: 5,
    keyFormula: 'k = \\frac{\\text{Neutrons in gen } n+1}{\\text{Neutrons in gen } n}, \\quad Q_{\\text{fission}} \\sim 200\\text{ MeV}, \\quad Q_{\\text{fusion}} \\sim 17.6\\text{ MeV}',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'FissionChainReactionVisualizer',
    corePrinciples: [
      'Fission of one U-235 nucleus releases ~ 200 MeV (85% as kinetic energy of fission fragments).',
      'Criticality requires multiplication factor k = 1.000 for steady power generation.',
      'Moderators (heavy water, graphite) slow fast 2 MeV neutrons to thermal 0.025 eV.',
      'Thermonuclear fusion releases less total energy per event than fission, but far more energy per unit mass (energy density).'
    ],
    pitfalls: [
      'Thinking fusion produces less energy than fission: fusion yields ~ 4× more energy per kilogram than fission.',
      'Confusing moderators (slow neutrons down without absorbing) with control rods (absorb neutrons to reduce k).'
    ],
    subConcepts: [
      {
        id: 'c6-1',
        title: 'U-235 Fission & Chain Reactions',
        shortCue: '200 MeV per fission, multiplication factor k',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'k = 1.000 \\text{ (critical)}'
      },
      {
        id: 'c6-2',
        title: 'Thermonuclear Fusion',
        shortCue: 'Extremely high temp (10⁷ K) overcomes Coulomb barrier',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '{}^2_1\\text{H} + {}^3_1\\text{H} \\to {}^4_2\\text{He} + {}^1_0\\text{n} + 17.6\\text{ MeV}'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Empirical Nuclear Radius Formula',
    category: 'Composition & Size',
    latex: 'R = R_0 A^{1/3}, \\quad R_0 \\approx 1.2 \\times 10^{-15}\\text{ m} = 1.2\\text{ fm}',
    variables: 'R = nuclear radius, A = mass number, R₀ = nuclear scale constant',
    conditions: 'Spherical nucleus approximation; valid for all nuclides with A > 1',
    trap: 'Radius scales as A^(1/3); volume scales linearly as A'
  },
  {
    id: 'f2',
    name: 'Nuclear Density Invariance',
    category: 'Composition & Size',
    latex: '\\rho = \\frac{A m_u}{\\frac{4}{3}\\pi R_0^3 A} = \\frac{3 m_u}{4\\pi R_0^3} \\approx 2.3 \\times 10^{17}\\text{ kg/m}^3',
    variables: 'm_u = unified mass unit, R₀ = 1.2 fm, ρ = mass density',
    conditions: 'Incompressible close packing of nucleons',
    trap: 'Density is completely independent of mass number A'
  },
  {
    id: 'f3',
    name: 'Nuclear Mass Defect',
    category: 'Mass Defect & Binding',
    latex: '\\Delta m = \\left[ Z m_p + (A - Z) m_n \\right] - M_{\\text{nucleus}}',
    variables: 'Z = atomic number, m_p = proton mass, m_n = neutron mass, M = actual nuclear mass',
    conditions: 'Rest-mass difference between isolated nucleons and bound nucleus',
    trap: 'In atomic mass tables, use Δm = [Z m_H + (A-Z) m_n] - M_atom to cancel Z electron masses'
  },
  {
    id: 'f4',
    name: 'Nuclear Binding Energy',
    category: 'Mass Defect & Binding',
    latex: 'E_b = \\Delta m \\cdot c^2 = \\Delta m (\\text{in u}) \\times 931.5\\text{ MeV}',
    variables: 'E_b = binding energy in MeV, Δm = mass defect in atomic mass units u',
    conditions: 'Relativistic mass-energy equivalence',
    trap: '1 u = 931.5 MeV/c²; do not multiply by c² again if mass is already converted via 931.5'
  },
  {
    id: 'f5',
    name: 'Binding Energy per Nucleon',
    category: 'Mass Defect & Binding',
    latex: '\\frac{B}{A} = \\frac{E_b}{A}, \\quad \\left(\\frac{B}{A}\\right)_{\\max} = 8.75\\text{ MeV} \\text{ for }{}^{56}\\text{Fe}',
    variables: 'B/A = average binding energy per nucleon, A = mass number',
    conditions: 'Criterion for nuclear stability against fragmentation',
    trap: 'Fe-56 has highest B/A; U-238 has higher TOTAL binding energy, but lower B/A'
  },
  {
    id: 'f6',
    name: 'Radioactive Decay Law',
    category: 'Radioactivity',
    latex: 'N(t) = N_0 e^{-\\lambda t} = N_0 \\left(\\frac{1}{2}\\right)^{t / T_{1/2}}',
    variables: 'N(t) = active nuclei remaining, N₀ = initial count, λ = decay constant, t = time',
    conditions: 'Large sample size (statistical radioactive decay)',
    trap: 't / T_1/2 is the number of half-lives n; N_remaining = N₀ / 2^n'
  },
  {
    id: 'f7',
    name: 'Activity of a Radioactive Sample',
    category: 'Radioactivity',
    latex: 'A(t) = -\\frac{dN}{dt} = \\lambda N(t) = A_0 e^{-\\lambda t}',
    variables: 'A = activity in becquerels (Bq = 1 decay/s), 1 Curie (Ci) = 3.7 × 10¹⁰ Bq',
    conditions: 'Instantaneous rate of nuclear disintegration',
    trap: 'Activity is proportional to N, NOT to elapsed time'
  },
  {
    id: 'f8',
    name: 'Half-Life & Mean Life Relation',
    category: 'Radioactivity',
    latex: 'T_{1/2} = \\frac{\\ln 2}{\\lambda} \\approx \\frac{0.693}{\\lambda}, \\quad \\tau = \\frac{1}{\\lambda} = \\frac{T_{1/2}}{\\ln 2} \\approx 1.443 T_{1/2}',
    variables: 'T_1/2 = half-life, τ = mean life, λ = decay constant',
    conditions: 'First-order nuclear kinetics',
    trap: 'Mean life τ is greater than half-life T_1/2 (by factor of 1.443)'
  },
  {
    id: 'f9',
    name: 'Q-Value of Nuclear Reaction',
    category: 'Fission & Fusion',
    latex: 'Q = \\left( \\sum m_{\\text{reactants}} - \\sum m_{\\text{products}} \\right) c^2 = \\Delta m \\times 931.5\\text{ MeV}',
    variables: 'Q = reaction energy released (Q > 0 exoergic, Q < 0 endoergic)',
    conditions: 'Energy and linear momentum conservation',
    trap: 'In terms of binding energy: Q = Σ(BE)_products - Σ(BE)_reactants'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Module 01 (Composition)',
    targetChapter: 'Dual Nature of Matter (Chapter 25)',
    relationship: 'Neutron Discovery via Recoil',
    takeaway: 'James Chadwick discovered the uncharged neutron in 1932 by measuring recoil energies of protons ejected from paraffin.'
  },
  {
    id: 'b2',
    sourceModule: 'Module 02 (Nuclear Density)',
    targetChapter: 'Electrostatics (Chapter 15)',
    relationship: 'Nuclear Coulomb Potential Well',
    takeaway: 'Uniform nuclear charge density ρ = 3Ze / (4πR³) produces a harmonic oscillator potential inside the nucleus.'
  },
  {
    id: 'b3',
    sourceModule: 'Module 03 (Mass-Energy)',
    targetChapter: 'Special Relativity',
    relationship: 'Rest Mass Equivalence E = mc²',
    takeaway: 'The mass lost as binding energy Δm is stored in the negative potential energy of the strong nuclear field.'
  },
  {
    id: 'b4',
    sourceModule: 'Module 04 (Nuclear Force)',
    targetChapter: 'Electric Charges & Fields (Chapter 15)',
    relationship: 'Strong vs Coulomb Competition',
    takeaway: 'Heavy nuclei require excess neutrons (N/Z ~ 1.5) to dilute destructive Coulomb proton-proton repulsion.'
  },
  {
    id: 'b5',
    sourceModule: 'Module 05 (Radioactivity)',
    targetChapter: 'Chemical Kinetics & Exponential Rates',
    relationship: 'First-Order Decay Differential Equation',
    takeaway: 'dN/dt = -λN yields the universal half-life formula identical to first-order chemical reaction kinetics.'
  },
  {
    id: 'b6',
    sourceModule: 'Module 06 (Nuclear Energy)',
    targetChapter: 'Thermodynamics (Chapter 11)',
    relationship: 'Thermal Power Generation & Carnot Limits',
    takeaway: 'Nuclear reactors extract 200 MeV fission energy as heat to boil water and run Carnot/Rankine steam turbines.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'q1',
    question: 'The ratio of the radius of the nucleus of ²⁷Al to that of ⁶⁴Cu is:',
    options: ['3 : 4', '4 : 3', '9 : 16', '27 : 64'],
    correctIndex: 0,
    explanation: 'Nuclear radius scales as R ∝ A^(1/3). R(Al) / R(Cu) = (27)^(1/3) / (64)^(1/3) = 3 / 4.',
    topicTag: 'Nuclear Size'
  },
  {
    id: 'q2',
    question: 'The nuclear mass density of a heavy nucleus with A = 216 compared to a light nucleus with A = 8 is:',
    options: ['Equal (ratio 1 : 1)', '27 times greater', '3 times greater', '9 times greater'],
    correctIndex: 0,
    explanation: 'Nuclear density ρ = m / V ∝ A / (A^(1/3))³ ∝ A / A = constant. Nuclear density is invariant across all nuclides (~ 2.3 × 10¹⁷ kg/m³).',
    topicTag: 'Nuclear Density'
  },
  {
    id: 'q3',
    question: 'The binding energies per nucleon for deuteron (²H) and helium (⁴He) are 1.1 MeV and 7.0 MeV respectively. What is the energy released when two deuterons fuse to form one helium nucleus?',
    options: ['23.6 MeV', '28.0 MeV', '11.8 MeV', '5.9 MeV'],
    correctIndex: 0,
    explanation: 'Initial total BE = 2 × (2 × 1.1 MeV) = 4.4 MeV. Final total BE = 4 × 7.0 MeV = 28.0 MeV. Energy released Q = BE_final - BE_initial = 28.0 - 4.4 = 23.6 MeV.',
    topicTag: 'Nuclear Fusion'
  },
  {
    id: 'q4',
    question: 'A radioactive isotope has a half-life of 10 days. The fraction of the original sample that remains undecayed after 30 days is:',
    options: ['1 / 8', '7 / 8', '1 / 6', '1 / 16'],
    correctIndex: 0,
    explanation: 'Number of half-lives elapsed n = t / T_1/2 = 30 / 10 = 3. Remaining fraction N / N₀ = (1/2)³ = 1 / 8.',
    topicTag: 'Radioactive Decay'
  },
  {
    id: 'q5',
    question: 'In a nuclear reactor, the primary physical role of the moderator is to:',
    options: [
      'Slow down fast fission neutrons to thermal energies without absorbing them',
      'Absorb excess neutrons to halt runaway chain reactions',
      'Extract heat energy to generate high-pressure steam',
      'Shield the surrounding environment from gamma radiation'
    ],
    correctIndex: 0,
    explanation: 'Moderators (like D₂O or graphite) collide elastically with fast 2 MeV neutrons to thermalize them to ~0.025 eV, where the probability of inducing U-235 fission is maximum.',
    topicTag: 'Nuclear Reactors'
  }
];
