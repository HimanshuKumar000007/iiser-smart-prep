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
  iconName: 'atom' | 'target' | 'zap' | 'orbit' | 'waves' | 'layers';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH2_MODULES (0..11)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'SubatomicAndRutherfordVisualizer'
    | 'PhotoelectricAndSpectraVisualizer'
    | 'BohrOrbitAndDeBroglieVisualizer'
    | 'QuantumNumbersAndOrbitalVisualizer';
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
    title: 'Stream A: Sub-atomic Particles, Classical Models & Pre-Bohr Physics',
    shortDesc: 'Cathode/canal rays, Rutherford nuclear scattering, EM quanta, photoelectric threshold & line spectra',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Bohr Atom, Matter Waves & Quantum Mechanical Model',
    shortDesc: 'Bohr stationary orbits, de Broglie waves, Heisenberg bound, radial nodes, quantum numbers & Aufbau',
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
    title: 'Discovery of Sub-atomic Particles',
    shortTitle: 'Sub-atomic Particles',
    streamId: 'stream-a',
    streamTitle: 'Sub-atomic Particles, Models & Radiation',
    streamColor: '#38BDF8',
    iconName: 'target',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Medium',
    readTabConceptIndex: 0,
    keyFormula: '\\frac{e}{m_e} \\approx 1.7588 \\times 10^{11}\\,\\mathrm{C\\,kg^{-1}}, \\quad q_{\\text{drop}} = n e, \\quad {}^{A}_{Z}X \\implies n_p=Z,\\; n_n=A-Z',
    description:
      'Establishes the fundamental constituents of atoms via Thomson’s cathode-ray e/m experiment, Millikan’s oil-drop charge quantization, Goldstein’s canal rays, Chadwick’s neutron discovery, and nuclear notation.',
    visualizerKey: 'SubatomicAndRutherfordVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Electrons: Cathode Rays & Millikan Quantization',
        shortCue: 'Universal e/m independent of gas/cathode material; Millikan showed every droplet charge is an integer multiple of e = 1.602×10⁻¹⁹ C.',
        formula: 'm_e = \\frac{e}{e/m_e} \\approx 9.109 \\times 10^{-31}\\,\\mathrm{kg}',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'Protons (Canal Rays) & Neutrons (Chadwick)',
        shortCue: 'Anode ray e/m depends strictly on residual gas (largest for H⁺); neutral neutrons came from α + Be-9.',
        formula: 'n_n = A - Z, \\qquad n_{e^-} = Z - q_{\\text{ion}}',
      },
      {
        id: 'm1-s3',
        title: 'Isotopes, Isobars, Isotones & Isoelectronic',
        shortCue: 'Same Z (isotopes), same A (isobars), same A−Z (isotones), same total e⁻ (isoelectronic).',
        keyTrap: 'Cathode ray e/m is gas-independent; anode (canal) ray e/m IS gas-dependent!',
      },
    ],
    pitfalls: [
      'Confusing canal/anode rays (ionized residual gas atoms) with protons emitted directly from the solid anode.',
      'Forgetting ionic charge q when checking isoelectronic pairs like N³⁻, O²⁻, F⁻, Ne, Na⁺, Mg²⁺ (all 10 e⁻).',
    ],
    prerequisites: [],
    enables: ['m2'],
    position: { x: 100, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Atomic Models (Thomson & Rutherford)',
    shortTitle: 'Atomic Models',
    streamId: 'stream-a',
    streamTitle: 'Sub-atomic Particles, Models & Radiation',
    streamColor: '#38BDF8',
    iconName: 'atom',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 1,
    keyFormula: 'r_{\\min} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K_\\alpha}, \\qquad R_{\\text{nucleus}} \\approx R_0 A^{1/3} \\; (R_0 \\approx 1.2\\text{--}1.3\\,\\mathrm{fm})',
    description:
      'Contrasts Thomson’s diffuse positive sphere against Rutherford’s α-scattering experiment proving a compact ~10⁻¹⁵ m nucleus and exposing classical electromagnetic radiative collapse.',
    visualizerKey: 'SubatomicAndRutherfordVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Rutherford α-Scattering & Nuclear Radius',
        shortCue: 'Almost all α pass straight (~10⁻¹⁰ m empty space), ~1 in 20,000 rebounds ≥180° off massive ~10⁻¹⁵ m nucleus.',
        formula: 'N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Distance of Closest Approach (r_min)',
        shortCue: 'Head-on Coulomb turning point where initial K_α converts completely to electrostatic potential energy.',
        formula: 'r_{\\min} \\propto \\frac{Z}{K_\\alpha}',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: 'Failure of Rutherford Planetary Atom',
        shortCue: 'Maxwell EM theory predicts accelerating orbiting e⁻ spirals into nucleus in ~10⁻⁸ s and emits continuous, not line, spectra.',
        keyTrap: 'Distance of closest approach r_min gives an UPPER bound on nuclear radius, not the exact core radius unless nuclear forces interfere!',
      },
    ],
    pitfalls: [
      'Confusing atomic radius (~10⁻¹⁰ m = 1 Å) with nuclear radius (~10⁻¹⁵ m = 1 fm): volume ratio is ~10¹⁵!',
      'Using charge Z₁ instead of Z₁Z₂ (2·Z for doubly charged α = He²⁺) inside closest-approach Coulomb formula.',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm4'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: "Developments Leading to Bohr's Model",
    shortTitle: 'Quantum & Spectra',
    streamId: 'stream-a',
    streamTitle: 'Sub-atomic Particles, Models & Radiation',
    streamColor: '#38BDF8',
    iconName: 'zap',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 3,
    keyFormula: 'c = \\nu\\lambda, \\quad \\bar{\\nu} = \\frac{1}{\\lambda}, \\quad E = h\\nu = \\frac{hc}{\\lambda}, \\quad K_{\\max} = h\\nu - \\phi = eV_0',
    description:
      'Unifies EM wave relations with Planck’s discrete energy quanta, Einstein’s photoelectric effect (threshold ν₀ & stopping potential V₀), and empirical Hydrogen Rydberg spectral lines.',
    visualizerKey: 'PhotoelectricAndSpectraVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'EM Wave Nature & Wavenumber (ν̄)',
        shortCue: 'All EM radiation shares vacuum speed c = νλ; wavenumber ν̄ = 1/λ measures cycles per cm or m.',
        formula: '\\bar{\\nu} = \\frac{1}{\\lambda} = \\frac{\\nu}{c}',
      },
      {
        id: 'm3-s2',
        title: "Planck's Quanta & Einstein Photoelectric Effect",
        shortCue: 'No electron escapes below ν₀ regardless of intensity; K_max grows linearly with frequency above φ = hν₀.',
        formula: 'K_{\\max} = h(\\nu - \\nu_0) = \\frac{1240\\,\\mathrm{eV\\cdot nm}}{\\lambda(\\mathrm{nm})} - \\phi',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'Atomic Line Spectra & Empirical Rydberg Rule',
        shortCue: 'Discrete emission/absorption lines serve as atomic fingerprints obeying integer differences n₁, n₂.',
        formula: '\\bar{\\nu} = R_H Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\quad R_H \\approx 1.097\\times10^7\\,\\mathrm{m^{-1}}',
        isHighYield: true,
        keyTrap: 'Intensity increases photoelectron CURRENT (count/s), NEVER maximum kinetic energy K_max or stopping potential V₀!',
      },
    ],
    pitfalls: [
      'Using nm directly inside c = νλ without converting 1 nm = 10⁻⁹ m or 1 Å = 10⁻¹⁰ m.',
      'Forgetting absorption spectra only show dark transitions starting mainly from ground state n₁ = 1 at room T.',
    ],
    prerequisites: ['m2'],
    enables: ['m4'],
    position: { x: 740, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: "Bohr's Model for Hydrogen & Hydrogenic Ions",
    shortTitle: "Bohr's Model",
    streamId: 'stream-b',
    streamTitle: 'Bohr Atom, Matter Waves & Quantum Atom',
    streamColor: '#A855F7',
    iconName: 'orbit',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: 'mvr = \\frac{nh}{2\\pi}, \\quad r_n = 0.529\\frac{n^2}{Z}\\,\\text{\\AA}, \\quad E_n = -13.6\\frac{Z^2}{n^2}\\,\\mathrm{eV}, \\quad N_{\\text{lines}} = \\frac{n(n-1)}{2}',
    description:
      'Explains H-atom stability and line spectra via stationary orbits with quantized angular momentum, yielding exact Z/n scaling of radius, velocity, virial energies (E = −K = U/2), and transition counts.',
    visualizerKey: 'BohrOrbitAndDeBroglieVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Quantized Postulates, Radius & Velocity Scaling',
        shortCue: 'r_n scales as n²/Z (0.529 Å for n=1, Z=1); electron speed v_n scales as Z/n (2.18×10⁶ m/s).',
        formula: 'v_n = 2.188 \\times 10^6 \\frac{Z}{n}\\,\\mathrm{m\\,s^{-1}}, \\quad T_n \\propto \\frac{n^3}{Z^2}',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'Virial Energy Relations & Spectral Series',
        shortCue: 'Kinetic energy K = −E_n > 0 while potential U = 2E_n < 0; series boundaries: Lyman (UV), Balmer (Vis), Paschen+ (IR).',
        formula: 'E_n = -K_n = \\frac{U_n}{2} = -2.18\\times10^{-18}\\frac{Z^2}{n^2}\\,\\mathrm{J}',
        isHighYield: true,
      },
      {
        id: 'm4-s3',
        title: 'Spectral Line Count & Bohr Limitations',
        shortCue: 'Sample de-exciting from level n produces up to n(n−1)/2 lines; fails on multi-electron atoms, Zeeman/Stark splitting, and Heisenberg.',
        keyTrap: 'Bohr formula E_n = −13.6 Z²/n² eV applies STRICTLY to single-electron species (H, He⁺, Li²⁺, Be³⁺), NOT neutral He or Li!',
      },
    ],
    pitfalls: [
      'Confusing ionization energy (n_i → ∞) with first excitation energy (1 → 2) or using positive/negative sign errors in U = 2E.',
      'Counting emitted lines from ONE single atom cascade (at most n−1 transitions) vs a macroscopic sample (n(n−1)/2 lines).',
    ],
    prerequisites: ['m2', 'm3'],
    enables: ['m5', 'm6'],
    position: { x: 100, y: 480 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Towards Quantum Mechanical Model of the Atom',
    shortTitle: 'Matter Waves & Uncertainty',
    streamId: 'stream-b',
    streamTitle: 'Bohr Atom, Matter Waves & Quantum Atom',
    streamColor: '#A855F7',
    iconName: 'waves',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: '\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mqV}}, \\quad 2\\pi r_n = n\\lambda, \\quad \\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi} = \\frac{\\hbar}{2}',
    description:
      'Bridges classical planetary orbits to wave mechanics through de Broglie electron matter waves (explaining why Bohr circumference holds integer wavelengths) and Heisenberg’s impossibility of fixed trajectories.',
    visualizerKey: 'BohrOrbitAndDeBroglieVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'de Broglie Wavelength & Voltage Acceleration',
        shortCue: 'Light microscopic particles accelerated across potential V show diffraction waves; λ = 12.27/√V Å for electrons.',
        formula: '\\lambda_{e^-} \\approx \\frac{12.27}{\\sqrt{V(\\text{volts})}}\\,\\text{\\AA} \\propto \\frac{1}{\\sqrt{mqV}}',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Bohr Angular Momentum as Standing Wave',
        shortCue: 'Constructive interference requires 2πr = nλ = n(h/mv), which immediately rearranges to mvr = nℏ!',
        formula: '2\\pi r = n\\frac{h}{mv} \\iff mvr = \\frac{nh}{2\\pi}',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'Heisenberg Uncertainty Principle',
        shortCue: 'Precise Δx forces massive Δv = h/(4πmΔx) on light electrons, destroying deterministic Bohr orbits.',
        formula: '\\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}',
        keyTrap: 'Number of complete de Broglie waves made by an electron in the nth Bohr orbit equals n directly!',
      },
    ],
    pitfalls: [
      'Dividing by mass-only instead of √(m·q) when comparing particles accelerated through identical potential V (α has q = 2e!).',
      'Applying h/(2π) instead of h/(4π) in Heisenberg Δx·Δp minimum product numericals.',
    ],
    prerequisites: ['m4'],
    enables: ['m6'],
    position: { x: 420, y: 480 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Quantum Mechanical Model, Orbitals & Configurations',
    shortTitle: 'Quantum Model & Orbitals',
    streamId: 'stream-b',
    streamTitle: 'Bohr Atom, Matter Waves & Quantum Atom',
    streamColor: '#A855F7',
    iconName: 'layers',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 9,
    keyFormula: '\\hat{H}\\psi = E\\psi, \\quad \\text{Nodes: } (n-l-1)_{\\text{rad}} + (l)_{\\text{ang}} = n-1, \\quad L = \\sqrt{l(l+1)}\\,\\hbar, \\quad \\mu = \\sqrt{n_{\\text{u}}(n_{\\text{u}}+2)}\\,\\mathrm{BM}',
    description:
      'Replaces Bohr paths with Born electron-density orbitals ψ(r,θ,φ), valid (n, l, m_l, m_s) quantum numbers, radial vs angular nodes, (n+l) multi-electron ordering, Hund/Pauli rules, and transition ion 4s removal.',
    visualizerKey: 'QuantumNumbersAndOrbitalVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Schrödinger ψ, |ψ|² & Radial vs Angular Nodes',
        shortCue: 'Max radial density for 1s sits at r = a₀ even though |ψ|² peaks at nucleus; angular nodes = l, radial = n−l−1.',
        formula: 'P(r) = 4\\pi r^2 |R_{nl}(r)|^2, \\qquad N_{\\text{radial}} = n - l - 1',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'Four Quantum Numbers & Degeneracy Rules',
        shortCue: 'l ∈ [0, n−1], m_l ∈ [−l, +l], m_s = ±1/2; Hydrogen energy depends ONLY on n, multi-electron on (n+l).',
        formula: '0 \\le l \\le n-1, \\quad |m_l| \\le l, \\quad \\text{Orbitals/shell} = n^2',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'Aufbau, Pauli, Hund, Cr/Cu & 4s Cation Ionization',
        shortCue: 'Half/full d-stability flips Cr ([Ar]3d⁵4s¹) and Cu ([Ar]3d¹⁰4s¹); transition cations always lose 4s electrons BEFORE 3d!',
        formula: '\\mu_{\\text{spin}} = \\sqrt{n_u(n_u+2)}\\,\\mathrm{BM}',
        keyTrap: '4s fills before 3d in neutral building-up (n+l = 4 vs 5), BUT once populated, 4s has higher n=4 so Fe²⁺/Cu²⁺ ALWAYS ionize 4s first!',
      },
    ],
    pitfalls: [
      'Writing 3d⁴ 4s² for Cr or 3d⁶ 4s¹ for Fe⁺ instead of removing 4s² first to give Fe²⁺ = [Ar] 3d⁶.',
      'Confusing Bohr angular momentum (nℏ) with orbital angular momentum √(l(l+1))ℏ (which is ZERO for every s orbital!).',
    ],
    prerequisites: ['m5'],
    enables: [],
    position: { x: 740, y: 480 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Specific Charge & Quantized Millikan Charge',
    category: 'Sub-atomic Particles',
    latex: '\\frac{e}{m_e} = 1.7588 \\times 10^{11}\\,\\mathrm{C\\,kg^{-1}}, \\qquad q = n e \\; (n \\in \\mathbb{Z}^+), \\qquad \\text{Mass } m_e = 9.109 \\times 10^{-31}\\,\\mathrm{kg}',
    variables: 'e = 1.602 × 10⁻¹⁹ C; m_e ≈ m_p / 1836',
    conditions: 'Thomson e/m applies to electrons accelerated/deflected in uniform E and B fields.',
    trap: 'Anode/canal ray e/m shifts with the residual gas inside the tube (max for H⁺); cathode ray e/m never changes.',
  },
  {
    id: 'mf2',
    name: 'Rutherford Closest Approach & Nuclear Scaling',
    category: 'Atomic Models',
    latex: 'r_{\\min} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K_\\alpha} \\propto \\frac{Z}{K_\\alpha}, \\qquad R_{\\text{nuc}} = R_0 A^{1/3} \\; (R_0 \\approx 1.25\\times10^{-15}\\,\\mathrm{m})',
    variables: 'Z: target nuclear charge; 2e: α charge; A: nucleon mass number; K_α: kinetic energy',
    conditions: 'Valid in pure head-on Coulomb scattering outside short-range nuclear contact.',
    trap: 'Nuclear density ρ_nuc is independent of A because nuclear volume scales linearly with nucleon count A.',
  },
  {
    id: 'mf3',
    name: 'Electromagnetic Wave & Photon Energy',
    category: 'Quantum Theory',
    latex: 'E = h\\nu = \\frac{hc}{\\lambda} \\approx \\frac{1240\\,\\mathrm{eV\\cdot nm}}{\\lambda(\\mathrm{nm})}, \\qquad \\bar{\\nu} = \\frac{1}{\\lambda} = \\frac{E}{hc}',
    variables: 'h = 6.626×10⁻³⁴ J·s; c = 2.998×10⁸ m/s; ν̄: spectroscopic wavenumber (m⁻¹ or cm⁻¹)',
    conditions: 'Single photon energy depends strictly on frequency ν; intensity scales N photons/s.',
    trap: 'For total moles of photons, multiply single photon energy hν by Avogadro constant N_A (E_mol = N_A hν).',
  },
  {
    id: 'mf4',
    name: 'Einstein Photoelectric Equation',
    category: 'Photoelectric Effect',
    latex: 'h\\nu = \\phi + K_{\\max} = h\\nu_0 + eV_0, \\qquad \\phi = \\frac{hc}{\\lambda_0}',
    variables: 'φ: metal work function; ν₀ / λ₀: threshold frequency / max wavelength; V₀: stopping potential',
    conditions: 'Emission occurs if and only if hν ≥ φ (λ ≤ λ₀).',
    trap: 'Graph of K_max vs ν has universal slope h for ALL metals (x-intercept = ν₀, y-intercept = −φ).',
  },
  {
    id: 'mf5',
    name: 'Bohr Orbit Radii, Speeds & Virial Energies',
    category: 'Bohr Hydrogenic Atom',
    latex: 'r_n = 0.529\\frac{n^2}{Z}\\,\\text{\\AA}, \\quad v_n = 2.188\\times10^6\\frac{Z}{n}\\,\\mathrm{m/s}, \\quad E_n = -13.6\\frac{Z^2}{n^2}\\,\\mathrm{eV} = -K_n = \\frac{U_n}{2}',
    variables: 'Z: atomic number; n: principal orbit integer (1, 2, 3, ...); K_n > 0; U_n < 0',
    conditions: 'Strictly holds ONLY for one-electron systems (H, He⁺, Li²⁺, Be³⁺).',
    trap: 'When jumping to a higher orbit n ↑, radius ↑ (n²), speed ↓ (1/n), kinetic K ↓, potential U ↑ (less negative), total E ↑.',
  },
  {
    id: 'mf6',
    name: 'Rydberg Spectral Formula & Line Count',
    category: 'Atomic Spectra',
    latex: '\\frac{1}{\\lambda} = R_H Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\quad \\text{Max Distinct Emission Lines } (n \\to 1) = \\frac{n(n-1)}{2}',
    variables: 'R_H = 1.097×10⁷ m⁻¹; n₁ < n₂ integers; Series limit puts n₂ = ∞',
    conditions: '1st line = smallest energy (n₁+1 → n₁, longest λ); series limit = ∞ → n₁ (shortest λ).',
    trap: 'Single excited atom dropping n → 1 emits at most (n − 1) photons; macroscopic sample gives n(n−1)/2.',
  },
  {
    id: 'mf7',
    name: 'de Broglie Wavelength & Heisenberg Uncertainty',
    category: 'Wave-Particle Duality',
    latex: '\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}, \\qquad \\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}, \\qquad \\text{Circumference } 2\\pi r_n = n\\lambda',
    variables: 'V: accelerating potential; q: particle charge (2e for α); Δx, Δp: conjugate position/momentum spreads',
    conditions: 'Non-relativistic approximation holds accurately for v < 0.1c.',
    trap: 'Number of standing de Broglie waves in the nth Bohr orbit equals n (3 waves in n=3 orbit).',
  },
  {
    id: 'mf8',
    name: 'Orbital Nodes & Orbital Angular Momentum',
    category: 'Quantum Mechanical Model',
    latex: 'N_{\\text{radial}} = n - l - 1, \\quad N_{\\text{angular}} = l, \\quad N_{\\text{total}} = n - 1, \\quad L_{\\text{orbital}} = \\sqrt{l(l+1)}\\frac{h}{2\\pi}',
    variables: 'n ≥ 1; l ∈ {0, ..., n−1}; m_l ∈ {−l, ..., +l}',
    conditions: 'dz² has two nodal CONES (instead of planar sheets), still counting as 2 angular nodes (l = 2)!',
    trap: 'Every s-orbital (1s, 2s, 3s) has ZERO orbital angular momentum (l = 0 ⇒ L = 0) and spherical symmetry.',
  },
  {
    id: 'mf9',
    name: 'Multi-Electron Filling & Spin-Only Magnetic Moment',
    category: 'Electronic Configuration',
    latex: '\\text{Order by } (n+l) \\text{ ascending (if tied, lower } n\\text{)}, \\qquad \\mu = \\sqrt{n_u(n_u+2)}\\,\\mathrm{BM}',
    variables: 'n_u: number of unpaired electrons; BM: Bohr Magneton (9.274×10⁻²⁴ J T⁻¹)',
    conditions: 'Cations of 3d metals ALWAYS remove 4s electrons before 3d.',
    trap: 'd⁰, d¹⁰, paired s² configurations are diamagnetic (n_u = 0 ⇒ μ = 0); Mn²⁺ and Fe³⁺ (d⁵) peak at √35 ≈ 5.92 BM.',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Electronic Configuration & Quantum Numbers',
    targetChapter: 'Periodic Classification & Periodicity',
    relationship: 'Periodic groups, s/p/d/f blocks, valence n_u, effective nuclear charge (Z_eff), and anomalous IE₁ dips (Be>B, N>O) trace straight back to orbital subshell energies.',
    takeaway: 'Every periodic trend is applied Aufbau, shielding, and half/full-shell exchange energy.',
  },
  {
    id: 'b2',
    sourceModule: 'Orbital Shapes, Phase Sign (±) & Nodes',
    targetChapter: 'Chemical Bonding & Molecular Orbitals',
    relationship: 'Constructive/destructive overlap (σ, π bonds) requires matching angular wave-function phase lobes and directional orbital orientation.',
    takeaway: 'Orbital node geometry determines why pz + pz gives σ along z, while px + px gives sideways π!',
  },
  {
    id: 'b3',
    sourceModule: 'Photoelectric Threshold & Bohr Energy Scales',
    targetChapter: 'Physics Modern Physics & Dual Nature',
    relationship: 'Einstein’s photoelectric equation, X-ray short-wavelength cutoff λ_min = hc/(eV), and nuclear R = R₀A¹/³ overlap almost 1-to-1 with IISER Physics Modern Physics.',
    takeaway: 'Mastering E ≈ 1240/λ and Bohr scaling in Chemistry doubles as free points in Physics.',
  },
  {
    id: 'b4',
    sourceModule: 'Spin-Only Magnetic Moment & 3d Cation Rules',
    targetChapter: 'd- and f-Block & Coordination Compounds',
    relationship: 'Crystal field splitting, high/low-spin μ = √(n_u(n_u+2)) BM, and 3dⁿ ion configurations depend directly on removing 4s electrons first.',
    takeaway: 'Ti³⁺(d¹), V³⁺(d²), Cr³⁺(d³), Fe²⁺(d⁶) magnetochemistry begins in Chapter 02.',
  },
  {
    id: 'b5',
    sourceModule: 'Nuclear Mass Defect & Isotopic Composition',
    targetChapter: 'Basic Concepts (Ch 01) & Nuclear Physics',
    relationship: 'Integer nucleons A = Z + N underlie natural isotopes (Cl-35/Cl-37) whose slight packing differences dictate weighted atomic weights.',
    takeaway: 'Atom notation ᴬ_Z X anchors both stoichiometry masses and nuclear decay equations.',
  },
  {
    id: 'b6',
    sourceModule: 'Radial Probability 4πr²R² & Screening',
    targetChapter: 'Acids/Bases & Inert Pair Effect',
    relationship: 'ns orbitals penetrate closer to the nucleus (radial probability near nucleus!) than np and nd orbitals, explaining screening order s > p > d > f.',
    takeaway: 'Greater penetration lowers n_s energy below n_p — removing H-level degeneracy in multi-electron atoms.',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question:
      'In a Rutherford head-on α-scattering experiment against a stationary nucleus of atomic number Z, an α-particle of kinetic energy K reaches a closest approach distance r_min. If K is doubled (to 2K) while target atomic number is halved (to Z/2), the new distance of closest approach is:',
    options: ['r_min', 'r_min / 2', 'r_min / 4', '2 r_min'],
    correctIndex: 2,
    explanation:
      'Head-on distance of closest approach obeys r_min = (1/4πε₀)(2Ze²)/K ∝ Z/K. Replacing Z → Z/2 and K → 2K scales the ratio by (1/2) ÷ 2 = 1/4, giving r_min / 4.',
    topicTag: 'Rutherford Closest Approach Scaling',
  },
  {
    id: 'mc2',
    question:
      'Radiation of wavelength 310 nm strikes a clean metal cathode (use hc ≈ 1240 eV·nm) and ejects photoelectrons with maximum kinetic energy K_max = 1.50 eV. What is the metal work function φ and its photoelectric threshold wavelength λ₀?',
    options: [
      'φ = 2.50 eV, λ₀ = 496 nm',
      'φ = 4.00 eV, λ₀ = 310 nm',
      'φ = 1.50 eV, λ₀ = 827 nm',
      'φ = 2.50 eV, λ₀ = 310 nm',
    ],
    correctIndex: 0,
    explanation:
      'Incident photon energy E = 1240 / 310 = 4.00 eV. By Einstein’s photoelectric equation, φ = E − K_max = 4.00 − 1.50 = 2.50 eV. Threshold wavelength λ₀ = 1240 / 2.50 = 496 nm.',
    topicTag: 'Photoelectric Work Function & Threshold',
  },
  {
    id: 'mc3',
    question:
      'Hydrogen atoms in a discharge tube are excited to the n = 4 state (ground energy E₁ = −13.6 eV). How many total distinct emission spectral lines can be observed across the entire sample, and what is the energy of the shortest-wavelength photon emitted?',
    options: [
      '4 lines; 12.75 eV',
      '6 lines; 12.75 eV',
      '6 lines; 10.20 eV',
      '3 lines; 12.09 eV',
    ],
    correctIndex: 1,
    explanation:
      'Downward distinct transition count from level n = 4 down to 1 is n(n−1)/2 = 4(3)/2 = 6 lines. Shortest wavelength corresponds to the largest energy jump (4 → 1): ΔE = E₄ − E₁ = −0.85 − (−13.6) = 12.75 eV.',
    topicTag: 'Bohr Spectral Transitions & Line Count',
  },
  {
    id: 'mc4',
    question:
      'Which of the following particles, initially at rest and accelerated through the SAME electric potential difference V, acquires the SHORTEST de Broglie wavelength?',
    options: [
      'An electron (e⁻)',
      'A proton (¹H⁺)',
      'A deuteron (²H⁺)',
      'An alpha particle (⁴He²⁺)',
    ],
    correctIndex: 3,
    explanation:
      'Under electrostatic acceleration across voltage V, kinetic energy is K = |q|V, giving λ = h / √(2m|q|V). Therefore λ ∝ 1 / √(m·|q|). Since the α-particle has the largest mass-charge product (≈ 4m_p × 2e = 8 m_p e), it has the largest momentum and the shortest de Broglie wavelength.',
    topicTag: 'de Broglie Wavelength Under Potential V',
  },
  {
    id: 'mc5',
    question:
      'How many radial nodes and angular nodes does a 4p orbital have, and what is the ground-state electronic configuration of the Fe²⁺ ion (Z = 26)?',
    options: [
      '4p: 3 radial, 1 angular; Fe²⁺: [Ar] 3d⁴ 4s²',
      '4p: 2 radial, 1 angular; Fe²⁺: [Ar] 3d⁶ (4 unpaired e⁻)',
      '4p: 2 radial, 2 angular; Fe²⁺: [Ar] 3d⁵ 4s¹',
      '4p: 1 radial, 2 angular; Fe²⁺: [Ar] 3d⁶ (2 unpaired e⁻)',
    ],
    correctIndex: 1,
    explanation:
      'For 4p (n = 4, l = 1): radial nodes = n − l − 1 = 4 − 1 − 1 = 2; angular nodes = l = 1. Neutral Fe (Z = 26) is [Ar] 3d⁶ 4s²; forming Fe²⁺ removes the two outermost 4s (n = 4) electrons first, yielding [Ar] 3d⁶ with 4 unpaired electrons by Hund’s rule.',
    topicTag: 'Orbital Nodes & Transition Metal Ionization',
  },
];
