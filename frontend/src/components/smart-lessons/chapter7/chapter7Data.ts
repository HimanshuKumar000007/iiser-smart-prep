export interface ConceptMeta {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  learningMilestones: string[];
}

export const CHAPTER_META = {
  id: 'phy_gravitation',
  chapterNumber: 7,
  title: 'Gravitation',
  subject: 'Physics',
  totalModules: 9,
  estimatedTime: '4.0 Hours',
  standard: 'IISER IAT / NCERT Class 11',
  syllabusScope: "Kepler's laws; Universal law of gravitation; The gravitational constant; Acceleration due to gravity of the Earth; Acceleration due to gravity below and above Earth's surface; Gravitational potential energy; Escape speed; Earth satellites; Energy of an orbiting satellite."
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'kepler_laws',
    slug: 'keplers-laws-of-planetary-motion',
    title: "Kepler's Laws of Planetary Motion",
    shortTitle: "Kepler's Laws",
    duration: '22 min',
    difficulty: 'Medium',
    description: "Empirical discovery of planetary motions: Law of Orbits (elliptical trajectories with Sun at focus), Law of Areas (areal velocity conservation from central force torque balance), and Law of Periods (T² ∝ a³).",
    learningMilestones: [
      "Understand ellipse geometry: foci, major/minor axes, eccentricity e, and semi-major axis a",
      "Connect Kepler's 2nd Law to conservation of angular momentum: dA/dt = L / (2m) = constant",
      "Formulate Kepler's 3rd Law: T² = 4π²a³ / (GM) and apply to solar and planetary systems",
      "Calculate orbital speeds at perihelion and aphelion using r_p · v_p = r_a · v_a"
    ]
  },
  {
    id: 'universal_gravitation',
    slug: 'universal-law-of-gravitation',
    title: 'Universal Law of Gravitation',
    shortTitle: 'Universal Gravitation',
    duration: '20 min',
    difficulty: 'Easy',
    description: 'Newtonian mutual inverse-square attractive central force F = G m₁m₂ / r², vector formulation, Newton\'s third law interaction pair, and spherical shell superposition theorem.',
    learningMilestones: [
      'Master the inverse-square formulation F = G m₁m₂ / r²',
      'Express gravitational force in rigorous vector form with unit position vectors',
      'Apply principle of linear superposition to discrete mass distributions',
      "Apply Newton's shell theorems for spherically symmetric solid and hollow bodies"
    ]
  },
  {
    id: 'gravitational_constant',
    slug: 'the-gravitational-constant-g',
    title: 'The Gravitational Constant (G)',
    shortTitle: 'Gravitational Constant G',
    duration: '16 min',
    difficulty: 'Easy',
    description: 'Fundamental constant of nature G ≈ 6.674 × 10⁻¹¹ N·m²/kg², Cavendish torsion balance measurement, dimensional analysis [M⁻¹L³T⁻²], and strict distinction between G and local g.',
    learningMilestones: [
      'Contrast universal scalar constant G with environment-dependent field vector g',
      'Derive dimensional formula [M⁻¹L³T⁻²] and SI unit N·m²/kg² = m³/(kg·s²)',
      'Understand Cavendish torsion balance mechanism and optical lever amplification',
      'Appreciate why gravity is the weakest fundamental force at microscopic scales'
    ]
  },
  {
    id: 'earth_gravity',
    slug: 'acceleration-due-to-gravity-on-earth',
    title: "Acceleration Due to Gravity on Earth",
    shortTitle: "Earth's Surface Gravity",
    duration: '20 min',
    difficulty: 'Medium',
    description: 'Derivation of standard surface acceleration g = GM/R², independence of falling particle mass, distinction between inertial mass and gravitational mass, and weight vs mass.',
    learningMilestones: [
      'Derive g = GM/R² by equating gravitational attraction to weight mg',
      'Explain why heavy and light bodies experience identical acceleration in vacuum',
      'Distinguish true mass (scalar kg) from apparent weight (N) in accelerating frames',
      'Calculate surface gravity for arbitrary astronomical bodies from M and R'
    ]
  },
  {
    id: 'gravity_variation',
    slug: 'gravity-above-and-below-earths-surface',
    title: "Gravity Above and Below Earth's Surface",
    shortTitle: "Variation of Gravity",
    duration: '28 min',
    difficulty: 'Hard',
    description: "Exact altitude dependence g(h) = g₀[R/(R+h)]² vs binomial linear approximation g(h) ≈ g₀(1 - 2h/R), uniform-density interior depth dependence g(d) = g₀(1 - d/R), and zero gravity at Earth's center.",
    learningMilestones: [
      'Derive exact altitude formula g(h) = GM/(R+h)² = g₀[R/(R+h)]²',
      'Establish validity range for first-order approximation g(h) ≈ g₀(1 - 2h/R) (strictly h << R)',
      'Derive depth formula g(d) = g₀(1 - d/R) using Gauss\'s law / enclosed mass inside a uniform sphere',
      'Analyze gravitational field profile from r = 0 through r = R to r → ∞'
    ]
  },
  {
    id: 'gravitational_potential_energy',
    slug: 'gravitational-potential-energy',
    title: 'Gravitational Potential Energy',
    shortTitle: 'Potential Energy',
    duration: '24 min',
    difficulty: 'Medium',
    description: 'Work done by inverse-square central force, universal potential energy U(r) = -GMm/r with zero reference at infinity, bound state interpretation, and recovery of near-surface mgh approximation.',
    learningMilestones: [
      'Derive U(r) = -GMm/r via definite work integral from infinity to radial distance r',
      'Explain the physical significance of negative potential energy in bound systems',
      'Derive work required to elevate a mass from surface to height h: W = GMmh / [R(R+h)]',
      'Demonstrate how ΔU reduces to mgh when h << R'
    ]
  },
  {
    id: 'escape_speed',
    slug: 'escape-speed',
    title: 'Escape Speed',
    shortTitle: 'Escape Speed',
    duration: '22 min',
    difficulty: 'Medium',
    description: 'Minimum ballistic launch speed required to overcome planetary gravitational binding: v_esc = √(2GM/R) = √(2gR) ≈ 11.2 km/s for Earth, independence from projection angle, and atmospheric retention.',
    learningMilestones: [
      'Derive v_esc = √(2GM/R) using Conservation of Mechanical Energy (E_total = 0 at infinity)',
      'Express escape speed in terms of surface gravity and radius: v_esc = √(2gR)',
      'Explain independence of escape speed from projectile mass and projection angle (neglecting atmosphere)',
      'Connect planetary escape speed with thermal RMS velocity and atmospheric composition'
    ]
  },
  {
    id: 'earth_satellites',
    slug: 'earth-satellites',
    title: 'Earth Satellites',
    shortTitle: 'Satellite Dynamics',
    duration: '26 min',
    difficulty: 'Medium',
    description: 'Circular orbital mechanics: orbital speed v_o = √(GM/r), orbital period T = 2π√(r³/GM), classification into LEO, MEO, GEO, and precise physical conditions for geostationary orbits.',
    learningMilestones: [
      'Derive circular orbital speed v_o = √(GM/r) from centripetal gravitational equilibrium',
      'Derive period equation T = 2π√(r³/GM) and verify compatibility with Kepler\'s Third Law',
      'State rigorous conditions for geostationary orbits (equatorial, west-to-east, T = 23h 56m, r ≈ 42,164 km)',
      'Explain free-fall weightlessness in orbiting frames despite substantial gravitational acceleration'
    ]
  },
  {
    id: 'satellite_energy',
    slug: 'energy-of-an-orbiting-satellite',
    title: 'Energy of an Orbiting Satellite',
    shortTitle: 'Orbital Energy',
    duration: '24 min',
    difficulty: 'Hard',
    description: 'Kinetic energy K = GMm/(2r) > 0, potential energy U = -GMm/r < 0, total bound mechanical energy E = -GMm/(2r) < 0, energy triad K = -E, U = 2E, U = -2K, and energy required for orbital transfers.',
    learningMilestones: [
      'Formulate kinetic, potential, and total mechanical energy for circular orbits',
      'Master the fundamental orbital energy triad: K = -E, U = 2E, and U = -2K',
      'Explain the negative total energy criterion E < 0 as the universal signature of gravitationally bound orbits',
      'Calculate binding energy E_b = +GMm/(2r) and energy needed to shift between concentric orbits'
    ]
  }
];

export interface FormulaItem {
  id: string;
  name: string;
  category: string;
  latex: string;
  description: string;
  variables: { symbol: string; meaning: string; unit: string }[];
  conditions: string;
}

export const FORMULAS: FormulaItem[] = [
  {
    id: 'f1',
    name: "Kepler's Second Law (Areal Velocity)",
    category: "Kepler's Laws & Orbits",
    latex: "\\frac{dA}{dt} = \\frac{L}{2m} = \\text{constant}",
    description: "Rate of area swept out by radius vector from central body is constant due to zero gravitational torque.",
    variables: [
      { symbol: "dA/dt", meaning: "Areal velocity", unit: "m²/s" },
      { symbol: "L", meaning: "Orbital angular momentum of planet", unit: "kg·m²/s" },
      { symbol: "m", meaning: "Mass of orbiting planet", unit: "kg" }
    ],
    conditions: "Strictly valid for any central force motion where torque τ = r × F = 0."
  },
  {
    id: 'f2',
    name: "Kepler's Third Law (Harmonic Law)",
    category: "Kepler's Laws & Orbits",
    latex: "T^2 = \\left(\\frac{4\\pi^2}{GM}\\right) a^3",
    description: "Square of orbital period is proportional to cube of semi-major axis.",
    variables: [
      { symbol: "T", meaning: "Orbital period", unit: "s" },
      { symbol: "a", meaning: "Semi-major axis of elliptical orbit", unit: "m" },
      { symbol: "G", meaning: "Universal gravitational constant", unit: "N·m²/kg²" },
      { symbol: "M", meaning: "Mass of central attracting body (M >> m)", unit: "kg" }
    ],
    conditions: "Negligible orbiting mass (m << M). In two-body general form: M is replaced by (M + m)."
  },
  {
    id: 'f3',
    name: "Newton's Universal Law of Gravitation (Vector Form)",
    category: "Gravitational Force & Field",
    latex: "\\vec{F}_{12} = -\\frac{G m_1 m_2}{r^2} \\hat{r}_{12} = -\\frac{G m_1 m_2}{|\\vec{r}_2 - \\vec{r}_1|^3} (\\vec{r}_2 - \\vec{r}_1)",
    description: "Gravitational force exerted on mass 2 by mass 1 is attractive along the line joining their centers.",
    variables: [
      { symbol: "\\vec{F}_{12}", meaning: "Force on mass 2 due to mass 1", unit: "N" },
      { symbol: "m_1, m_2", meaning: "Interacting point masses", unit: "kg" },
      { symbol: "r", meaning: "Distance between centers of mass", unit: "m" },
      { symbol: "\\hat{r}_{12}", meaning: "Unit vector pointing from mass 1 toward mass 2", unit: "dimensionless" }
    ],
    conditions: "Point masses or spherically symmetric mass distributions evaluated outside their surfaces."
  },
  {
    id: 'f4',
    name: "Acceleration Due to Gravity at Earth's Surface",
    category: "Gravitational Field & Weight",
    latex: "g_0 = \\frac{GM}{R^2} = \\frac{4}{3}\\pi G \\rho R",
    description: "Gravitational field strength at the surface of an idealized spherical non-rotating Earth.",
    variables: [
      { symbol: "g_0", meaning: "Surface acceleration due to gravity (~9.81 m/s²)", unit: "m/s²" },
      { symbol: "M", meaning: "Total mass of Earth (~5.972 × 10²⁴ kg)", unit: "kg" },
      { symbol: "R", meaning: "Mean radius of Earth (~6.371 × 10⁶ m)", unit: "m" },
      { symbol: "\\rho", meaning: "Mean planetary density", unit: "kg/m³" }
    ],
    conditions: "Evaluated at mean sea level; neglects Earth's axial rotation (centrifugal reduction) and oblateness."
  },
  {
    id: 'f5',
    name: "Variation of Gravity with Altitude (Exact)",
    category: "Variation of Gravity",
    latex: "g(h) = \\frac{GM}{(R+h)^2} = g_0 \\left(\\frac{R}{R+h}\\right)^2",
    description: "Exact inverse-square decrease of gravitational acceleration at height h above spherical surface.",
    variables: [
      { symbol: "g(h)", meaning: "Acceleration due to gravity at altitude h", unit: "m/s²" },
      { symbol: "h", meaning: "Altitude above Earth's surface", unit: "m" },
      { symbol: "R", meaning: "Earth radius", unit: "m" }
    ],
    conditions: "Valid for any altitude h ≥ 0 outside a spherically symmetric Earth."
  },
  {
    id: 'f6',
    name: "Variation of Gravity with Altitude (First-Order Approximation)",
    category: "Variation of Gravity",
    latex: "g(h) \\approx g_0 \\left(1 - \\frac{2h}{R}\\right)",
    description: "Binomial expansion approximation for gravitational acceleration at small altitudes.",
    variables: [
      { symbol: "g(h)", meaning: "Approximate gravity at height h", unit: "m/s²" },
      { symbol: "h", meaning: "Altitude above surface", unit: "m" },
      { symbol: "R", meaning: "Earth's radius", unit: "m" }
    ],
    conditions: "Strictly valid ONLY when h << R (e.g. h < 300 km). Fails completely for large altitudes (e.g. at h = R)."
  },
  {
    id: 'f7',
    name: "Variation of Gravity with Depth (Uniform Density Model)",
    category: "Variation of Gravity",
    latex: "g(d) = g_0 \\left(1 - \\frac{d}{R}\\right) = g_0 \\left(\\frac{r}{R}\\right)",
    description: "Linear decrease of gravitational acceleration at depth d below surface in an idealized uniform-density Earth.",
    variables: [
      { symbol: "g(d)", meaning: "Acceleration due to gravity at depth d", unit: "m/s²" },
      { symbol: "d", meaning: "Depth below Earth's surface (d = R - r)", unit: "m" },
      { symbol: "r", meaning: "Radial distance from Earth's center", unit: "m" }
    ],
    conditions: "Assumes idealized uniform planetary density ρ = constant. At center (d = R, r = 0), g = 0."
  },
  {
    id: 'f8',
    name: "Gravitational Potential Energy (Universal)",
    category: "Potential Energy & Work",
    latex: "U(r) = -\\frac{GMm}{r}",
    description: "Gravitational interaction potential energy of two point masses with reference U = 0 at infinite separation.",
    variables: [
      { symbol: "U(r)", meaning: "Gravitational potential energy", unit: "J" },
      { symbol: "M, m", meaning: "Interacting masses", unit: "kg" },
      { symbol: "r", meaning: "Center-to-center separation distance", unit: "m" }
    ],
    conditions: "Reference level U(∞) = 0. Valid for r ≥ R for spherical bodies."
  },
  {
    id: 'f9',
    name: "Work Done in Lifting Mass to Height h",
    category: "Potential Energy & Work",
    latex: "W = \\Delta U = U(R+h) - U(R) = \\frac{GMmh}{R(R+h)} = \\frac{mgh}{1 + \\frac{h}{R}}",
    description: "Exact work required against gravity to lift a mass m from surface R to altitude h.",
    variables: [
      { symbol: "W", meaning: "Work required by external agent", unit: "J" },
      { symbol: "h", meaning: "Height raised", unit: "m" },
      { symbol: "g", meaning: "Surface gravity GM/R²", unit: "m/s²" }
    ],
    conditions: "When h << R, denominator (1 + h/R) → 1, recovering the near-surface approximation W ≈ mgh."
  },
  {
    id: 'f10',
    name: "Gravitational Potential (V)",
    category: "Potential Energy & Work",
    latex: "V(r) = -\\frac{GM}{r}",
    description: "Work done per unit mass in bringing a test mass from infinity to distance r.",
    variables: [
      { symbol: "V(r)", meaning: "Gravitational potential", unit: "J/kg" },
      { symbol: "M", meaning: "Source mass", unit: "kg" },
      { symbol: "r", meaning: "Radial distance from center", unit: "m" }
    ],
    conditions: "Scalar field satisfying g = -∇V = -(dV/dr) r."
  },
  {
    id: 'f11',
    name: "Escape Speed from Planetary Surface",
    category: "Escape Speed & Trajectories",
    latex: "v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2 g_0 R} = \\sqrt{\\frac{8}{3}\\pi G \\rho R^2}",
    description: "Minimum speed to escape a planet's gravitational field completely without subsequent propulsion.",
    variables: [
      { symbol: "v_{\\text{esc}}", meaning: "Escape speed (~11.19 km/s for Earth)", unit: "m/s" },
      { symbol: "M", meaning: "Mass of planet", unit: "kg" },
      { symbol: "R", meaning: "Radius of planet", unit: "m" },
      { symbol: "g_0", meaning: "Surface gravitational acceleration", unit: "m/s²" }
    ],
    conditions: "Neglects atmospheric drag and planetary rotation. Independent of projectile mass and projection direction."
  },
  {
    id: 'f12',
    name: "Escape Speed from Radial Distance r",
    category: "Escape Speed & Trajectories",
    latex: "v_{\\text{esc}}(r) = \\sqrt{\\frac{2GM}{r}} = \\sqrt{2}\\, v_o(r)",
    description: "Escape speed at distance r is exactly √2 times the circular orbital speed at that same radius.",
    variables: [
      { symbol: "v_{\\text{esc}}(r)", meaning: "Escape speed at orbital radius r", unit: "m/s" },
      { symbol: "v_o(r)", meaning: "Circular orbital speed at radius r", unit: "m/s" },
      { symbol: "r", meaning: "Radial distance from center (r = R + h)", unit: "m" }
    ],
    conditions: "Evaluated at any radial position r outside the attracting central body."
  },
  {
    id: 'f13',
    name: "Circular Orbital Speed",
    category: "Satellites & Orbital Mechanics",
    latex: "v_o = \\sqrt{\\frac{GM}{r}} = \\sqrt{\\frac{GM}{R+h}} = R\\sqrt{\\frac{g_0}{R+h}}",
    description: "Speed required for a satellite to maintain a stable circular orbit at radius r = R + h.",
    variables: [
      { symbol: "v_o", meaning: "Circular orbital speed (~7.92 km/s near Earth surface)", unit: "m/s" },
      { symbol: "r", meaning: "Orbital radius from Earth's center", unit: "m" },
      { symbol: "h", meaning: "Altitude above Earth's surface", unit: "m" }
    ],
    conditions: "Pure circular orbit in a central inverse-square field. As orbital radius r increases, orbital speed v_o decreases."
  },
  {
    id: 'f14',
    name: "Satellite Orbital Period",
    category: "Satellites & Orbital Mechanics",
    latex: "T = \\frac{2\\pi r}{v_o} = 2\\pi \\sqrt{\\frac{r^3}{GM}} = 2\\pi \\sqrt{\\frac{(R+h)^3}{g_0 R^2}}",
    description: "Time required to complete one full revolution in a circular orbit.",
    variables: [
      { symbol: "T", meaning: "Orbital period (~84.3 min at Earth's surface)", unit: "s" },
      { symbol: "r", meaning: "Orbital radius", unit: "m" },
      { symbol: "g_0", meaning: "Surface gravity", unit: "m/s²" }
    ],
    conditions: "For Geostationary Earth Orbit (GEO): T = 1 sidereal day (~86,164 s), yielding r_GEO ≈ 42,164 km (h ≈ 35,786 km)."
  },
  {
    id: 'f15',
    name: "Orbital Mechanical Energy Triad",
    category: "Satellite Energy & Binding",
    latex: "K = \\frac{GMm}{2r}, \\quad U = -\\frac{GMm}{r}, \\quad E = -\\frac{GMm}{2r}",
    description: "Exact relationships between kinetic, potential, and total mechanical energy for a circular orbit.",
    variables: [
      { symbol: "K", meaning: "Orbital kinetic energy (always > 0)", unit: "J" },
      { symbol: "U", meaning: "Orbital potential energy (always < 0)", unit: "J" },
      { symbol: "E", meaning: "Total mechanical energy (always < 0 for bound orbit)", unit: "J" }
    ],
    conditions: "Fundamental Triad for circular orbits: K = -E, U = 2E, U = -2K. Negative total energy E < 0 signifies a bound orbit."
  },
  {
    id: 'f16',
    name: "Binding Energy of an Orbiting Satellite",
    category: "Satellite Energy & Binding",
    latex: "E_b = -E = +\\frac{GMm}{2r}",
    description: "Minimum energy that must be imparted to a satellite to liberate it completely to infinity.",
    variables: [
      { symbol: "E_b", meaning: "Binding energy", unit: "J" },
      { symbol: "E", meaning: "Total mechanical energy of satellite", unit: "J" },
      { symbol: "r", meaning: "Orbital radius", unit: "m" }
    ],
    conditions: "Scalar positive quantity. Equal to the kinetic energy K of the satellite in that circular orbit."
  }
];

export interface PracticeQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  conceptTested: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 1,
    question: "A planet moves in an elliptical orbit about the Sun. At perihelion, its distance from the Sun is r_p and its speed is v_p. At aphelion, its distance is r_a. What is the speed v_a of the planet at aphelion?",
    options: [
      "v_a = v_p (r_p / r_a)",
      "v_a = v_p (r_a / r_p)",
      "v_a = v_p √(r_p / r_a)",
      "v_a = v_p (r_p / r_a)²"
    ],
    correctAnswer: 0,
    explanation: "Because gravity is a strictly central force directed along the line joining the planet to the Sun, the net gravitational torque on the planet about the Sun is zero: τ = r × F = 0. Consequently, the orbital angular momentum L = m(r × v) is conserved. At perihelion and aphelion, the velocity vector is perpendicular to the position vector (θ = 90°), so L = m r_p v_p = m r_a v_a. Cancelling planet mass m gives v_a = v_p (r_p / r_a).",
    conceptTested: "Kepler's Second Law & Angular Momentum Conservation",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "If the mean distance of Mars from the Sun is 1.524 times the distance of Earth from the Sun, what is the orbital period of Mars around the Sun in Earth years?",
    options: [
      "1.52 Earth years",
      "1.88 Earth years",
      "2.32 Earth years",
      "3.54 Earth years"
    ],
    correctAnswer: 1,
    explanation: "By Kepler's Third Law: (T_Mars / T_Earth)² = (a_Mars / a_Earth)³. Given a_Mars / a_Earth = 1.524 and T_Earth = 1.0 yr: T_Mars = (1.524)^(3/2) = √(1.524³) = √(3.540) ≈ 1.88 Earth years (approximately 687 Earth days).",
    conceptTested: "Kepler's Third Law (Harmonic Law)",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "Two spherical lead balls of mass 50.0 kg and 10.0 kg are placed with their centers separated by 0.50 m. Taking G = 6.67 × 10⁻¹¹ N·m²/kg², what is the magnitude of the mutual gravitational attraction between them?",
    options: [
      "1.33 × 10⁻⁷ N",
      "2.67 × 10⁻⁷ N",
      "6.67 × 10⁻⁸ N",
      "1.33 × 10⁻⁸ N"
    ],
    correctAnswer: 0,
    explanation: "Applying Newton's Law of Universal Gravitation: F = G m₁ m₂ / r² = (6.67 × 10⁻¹¹ × 50.0 × 10.0) / (0.50)² = (3335 × 10⁻¹¹) / 0.25 = 13340 × 10⁻¹¹ = 1.334 × 10⁻⁷ N.",
    conceptTested: "Newton's Universal Gravitation Calculation",
    difficulty: "Easy"
  },
  {
    id: 4,
    question: "A hypothetical planet has twice the mass of Earth (M_p = 2 M_E) and twice the radius of Earth (R_p = 2 R_E). If the acceleration due to gravity on Earth's surface is g = 9.8 m/s², what is the acceleration due to gravity on the surface of this planet?",
    options: [
      "19.6 m/s²",
      "9.8 m/s²",
      "4.9 m/s²",
      "2.45 m/s²"
    ],
    correctAnswer: 2,
    explanation: "Surface acceleration due to gravity is g = GM / R². For the hypothetical planet: g_p = G(2 M_E) / (2 R_E)² = G(2 M_E) / (4 R_E²) = ½ (G M_E / R_E²) = ½ g_E = 9.8 / 2 = 4.9 m/s².",
    conceptTested: "Surface Gravitational Acceleration Scaling",
    difficulty: "Easy"
  },
  {
    id: 5,
    question: "At what altitude h above Earth's surface does the acceleration due to gravity reduce to exactly g₀ / 9 (where g₀ is the surface value and R is Earth's radius)?",
    options: [
      "h = 2 R",
      "h = 3 R",
      "h = 8 R",
      "h = √8 R"
    ],
    correctAnswer: 0,
    explanation: "The exact formula for gravity at altitude h is g(h) = g₀ [R / (R + h)]². We are given g(h) = g₀ / 9: g₀ [R / (R + h)]² = g₀ / 9 ⟹ [R / (R + h)]² = 1/9. Taking the positive square root: R / (R + h) = 1/3 ⟹ R + h = 3R ⟹ h = 2R. (Notice: using the linear approximation g ≈ g₀(1 - 2h/R) would produce an erroneous unphysical answer, proving that the exact formula must be used for large altitudes!).",
    conceptTested: "Exact Variation of Gravity with Altitude",
    difficulty: "Medium"
  },
  {
    id: 6,
    question: "Assuming Earth is a uniform-density sphere of radius R, at what depth d below the surface is the acceleration due to gravity equal to one-fourth of its surface value (g_d = g₀ / 4)?",
    options: [
      "d = R / 4",
      "d = 3R / 4",
      "d = R / 2",
      "d = 7R / 8"
    ],
    correctAnswer: 1,
    explanation: "Under the uniform-density model, the acceleration due to gravity at depth d is given by g(d) = g₀ (1 - d/R). Setting g(d) = g₀ / 4: g₀ (1 - d/R) = g₀ / 4 ⟹ 1 - d/R = 1/4 ⟹ d/R = 3/4 ⟹ d = 3R / 4. At this depth, the remaining radial distance from the center is r = R/4.",
    conceptTested: "Variation of Gravity with Depth in a Uniform Sphere",
    difficulty: "Medium"
  },
  {
    id: 7,
    question: "What is the escape speed from a planet whose mass is 8 times Earth's mass and whose radius is 2 times Earth's radius, given Earth's escape speed is v_E = 11.2 km/s?",
    options: [
      "11.2 km/s",
      "22.4 km/s",
      "44.8 km/s",
      "5.6 km/s"
    ],
    correctAnswer: 1,
    explanation: "Escape speed is given by v_esc = √(2GM / R). Therefore, the ratio of escape speeds is: v_p / v_E = √[ (M_p / M_E) / (R_p / R_E) ] = √[ 8 / 2 ] = √4 = 2. Thus, v_p = 2 × 11.2 km/s = 22.4 km/s.",
    conceptTested: "Escape Speed Ratio and Scaling",
    difficulty: "Easy"
  },
  {
    id: 8,
    question: "A satellite is orbiting Earth in a stable circular orbit of radius r. If its speed in this orbit is v_o, what additional speed Δv must be instantaneously imparted tangentially to the satellite so that it can completely escape Earth's gravitational pull?",
    options: [
      "Δv = v_o",
      "Δv = (√2 - 1) v_o",
      "Δv = √2 v_o",
      "Δv = (2 - √2) v_o"
    ],
    correctAnswer: 1,
    explanation: "At radial distance r, the circular orbital speed is v_o = √(GM/r). The escape speed from that same distance r is v_esc = √(2GM/r) = √2 v_o. To escape, the satellite's speed must reach v_esc. Hence, the additional speed required is Δv = v_esc - v_o = √2 v_o - v_o = (√2 - 1) v_o ≈ 0.414 v_o.",
    conceptTested: "Relationship Between Orbital Speed and Escape Speed",
    difficulty: "Medium"
  },
  {
    id: 9,
    question: "A satellite of mass m revolves around Earth in a circular orbit of radius r. Its kinetic energy is K, gravitational potential energy is U, and total mechanical energy is E (with U(∞) = 0). Which of the following statements is strictly correct?",
    options: [
      "E = -K, \\quad U = 2E, \\quad K = -\\frac{U}{2}",
      "E = K, \\quad U = -2E, \\quad K = \\frac{U}{2}",
      "E = -2K, \\quad U = E, \\quad K = U",
      "E = -\\frac{K}{2}, \\quad U = -E, \\quad K = -U"
    ],
    correctAnswer: 0,
    explanation: "For a circular orbit under gravity: 1) Centripetal balance: GMm/r² = mv²/r ⟹ K = ½mv² = +GMm/(2r). 2) Potential energy with infinity datum: U = -GMm/r. 3) Total mechanical energy: E = K + U = GMm/(2r) - GMm/r = -GMm/(2r). Comparing these: E = -K (since K > 0 and E < 0), U = -2K = 2E, and K = -U/2. This confirms option A.",
    conceptTested: "Circular Orbit Mechanical Energy Triad (K, U, E)",
    difficulty: "Medium"
  },
  {
    id: 10,
    question: "A satellite of mass m moves from a circular orbit of radius r₁ to a larger concentric circular orbit of radius r₂ (where r₂ > r₁). How do its orbital speed v, kinetic energy K, potential energy U, and total mechanical energy E change?",
    options: [
      "v decreases, K decreases, U increases (becomes less negative), E increases (becomes less negative)",
      "v increases, K increases, U decreases, E decreases",
      "v decreases, K decreases, U decreases, E increases",
      "v increases, K decreases, U increases, E decreases"
    ],
    correctAnswer: 0,
    explanation: "1) Orbital speed: v = √(GM/r). As r increases (r₂ > r₁), v decreases. 2) Kinetic energy: K = GMm/(2r). As r increases, K decreases. 3) Potential energy: U = -GMm/r. As r increases, U becomes less negative (i.e. increases toward 0). 4) Total mechanical energy: E = -GMm/(2r). As r increases, E becomes less negative (i.e. increases toward 0). External positive work W = E₂ - E₁ = (GMm/2)(1/r₁ - 1/r₂) > 0 is required to lift the satellite to the higher orbit.",
    conceptTested: "Orbital Parameter Variations Across Concentric Orbits",
    difficulty: "Hard"
  }
];
