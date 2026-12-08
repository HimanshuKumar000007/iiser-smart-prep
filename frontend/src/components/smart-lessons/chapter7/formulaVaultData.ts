export interface VaultEntry {
  id: string;
  name: string;
  module: string;
  moduleId: number;
  category: string;
  type: 'core' | 'conservation' | 'theorem' | 'equation' | 'rule';
  latex: string;
  description: string;
  variables: { symbol: string; meaning: string; unit: string }[];
  validity: string[];
  whenToUse: string;
  examInsight: string;
  relatedIds: string[];
  dimensions?: string;
  isHighYield?: boolean;
}

export interface SyllabusModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  coverage: string;
  cardCount: number;
}

export interface KeplerTableItem {
  law: string;
  name: string;
  statement: string;
  mathematicalForm: string;
  applicability: string;
  commonPitfall: string;
}

export interface GravitationalQuantityItem {
  quantity: string;
  symbol: string;
  formula: string;
  siUnit: string;
  dimensions: string;
  nature: string;
  definitionNote: string;
}

export interface GravityLocationItem {
  location: string;
  distance: string;
  fieldFormula: string;
  potentialFormula: string;
  magnitudeRelativeToG0: string;
  modelAssumptions: string;
}

export interface SatelliteEnergyItem {
  energyType: string;
  symbol: string;
  circularFormula: string;
  sign: string;
  scalingWithRadius: string;
  relationshipToTotal: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'm1-kepler',
    number: 1,
    title: "Kepler's Laws",
    shortTitle: "Kepler's Laws",
    coverage: 'Orbital geometry, elliptical trajectories, occupied focus, equal areas law, angular momentum linkage, period-semimajor axis relation, and binary mass corrections.',
    cardCount: 9
  },
  {
    id: 'm2-universal-gravitation',
    number: 2,
    title: 'Universal Gravitation & Gravitational Constant',
    shortTitle: 'Universal Gravitation',
    coverage: "Newton's inverse-square law, vector force formulation, G measurement and dimensions, superposition principle, gravitational field vector, and spherical shell theorems.",
    cardCount: 9
  },
  {
    id: 'm3-earth-gravity',
    number: 3,
    title: 'Acceleration Due to Gravity of Earth',
    shortTitle: 'Surface Gravity',
    coverage: 'Surface gravity g0, planetary mass, mean density relationships, test-mass independence, weight definition, and rotational latitude variations.',
    cardCount: 8
  },
  {
    id: 'm4-gravity-variation',
    number: 4,
    title: 'Gravity Above and Below Earth',
    shortTitle: 'Gravity Height & Depth',
    coverage: 'Exact altitude formula, small-height approximation (h << RE), uniform-density depth law, enclosed mass, center of Earth gravity, and the piecewise g(r) profile.',
    cardCount: 10
  },
  {
    id: 'm5-potential-energy',
    number: 5,
    title: 'Gravitational Potential Energy',
    shortTitle: 'Potential Energy & Work',
    coverage: 'Negative potential energy U(r) = -GMm/r, gravitational potential V(r), potential differences, gravitational work, field as potential gradient, and solid sphere interior potential.',
    cardCount: 10
  },
  {
    id: 'm6-escape-speed',
    number: 6,
    title: 'Escape Speed',
    shortTitle: 'Escape Speed',
    coverage: 'Surface escape speed, altitude escape, energy conditions (E = 0), residual speed at infinity, mass independence, relationship to circular speed (ve = √2 vc), and density forms.',
    cardCount: 8
  },
  {
    id: 'm7-earth-satellites',
    number: 7,
    title: 'Earth Satellites',
    shortTitle: 'Earth Satellites',
    coverage: 'Circular orbital speed vc, period T, angular speed, near-Earth orbit limits, geostationary conditions (sidereal day, equatorial, 35,786 km), geosynchronous vs geostationary, and apparent weightlessness.',
    cardCount: 10
  },
  {
    id: 'm8-satellite-energy',
    number: 8,
    title: 'Energy of an Orbiting Satellite',
    shortTitle: 'Orbital Energy & Transfers',
    coverage: 'Kinetic energy K, potential energy U, negative total mechanical energy E, binding energy, orbit raising energy differences, elliptical orbit energy (E = -GMm/2a), and vis-viva equation.',
    cardCount: 10
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // ── MODULE 01: KEPLER'S LAWS ───────────────────────────────────────────────
  {
    id: 'c7-kep-01',
    name: "Kepler's First Law (Law of Orbits)",
    module: "Kepler's Laws",
    moduleId: 1,
    category: "Kepler's Laws",
    type: 'core',
    latex: 'r(\\theta) = \\frac{a(1 - e^2)}{1 + e\\cos\\theta}, \\quad 0 \\le e < 1',
    description: 'All planets and bound satellites move in elliptical orbits with the central attracting body situated at one of the two foci.',
    variables: [
      { symbol: 'r(\\theta)', meaning: 'Radial distance from occupied focus to orbiting body', unit: 'm' },
      { symbol: 'a', meaning: 'Semimajor axis of the ellipse', unit: 'm' },
      { symbol: 'e', meaning: 'Orbital eccentricity (0 ≤ e < 1 for bound ellipse)', unit: 'dimensionless' },
      { symbol: '\\theta', meaning: 'True anomaly angle measured from periapsis', unit: 'rad or degrees' }
    ],
    validity: ['Inverse-square gravitational force', 'Two-body Keplerian motion', 'Bound orbit (E < 0)'],
    whenToUse: 'Describing planetary paths, satellite trajectories, or cometary orbits around a primary mass.',
    examInsight: 'The central body lies at a FOCUS, NEVER at the geometric center of a non-circular ellipse! A circle is merely a special case where e = 0 and both foci merge at the center.',
    relatedIds: ['c7-kep-02', 'c7-kep-03', 'c7-kep-04'],
    dimensions: '[r] = L',
    isHighYield: true
  },
  {
    id: 'c7-kep-02',
    name: 'Orbital Geometry: Periapsis and Apoapsis Distances',
    module: "Kepler's Laws",
    moduleId: 1,
    category: "Kepler's Laws",
    type: 'equation',
    latex: 'r_p = a(1 - e), \\quad r_a = a(1 + e) \\implies a = \\frac{r_p + r_a}{2}',
    description: 'The closest (periapsis/perihelion) and farthest (apoapsis/aphelion) orbital distances measured from the occupied focus.',
    variables: [
      { symbol: 'r_p', meaning: 'Periapsis distance (closest approach to focus)', unit: 'm' },
      { symbol: 'r_a', meaning: 'Apoapsis distance (farthest distance from focus)', unit: 'm' },
      { symbol: 'a', meaning: 'Semimajor axis (arithmetic mean of rp and ra)', unit: 'm' },
      { symbol: 'e', meaning: 'Eccentricity = (ra - rp) / (ra + rp)', unit: 'dimensionless' }
    ],
    validity: ['Keplerian elliptical orbit', '0 ≤ e < 1'],
    whenToUse: 'Finding orbital size or eccentricity when closest and farthest distances are given.',
    examInsight: 'In IISER questions, satellite orbits are often given as h_min and h_max above Earth: remember rp = RE + h_min and ra = RE + h_max. The semimajor axis is a = RE + (h_min + h_max)/2.',
    relatedIds: ['c7-kep-01', 'c7-kep-04', 'c7-sat-01'],
    dimensions: '[r] = L',
    isHighYield: true
  },
  {
    id: 'c7-kep-03',
    name: "Kepler's Second Law (Law of Areas)",
    module: "Kepler's Laws",
    moduleId: 1,
    category: "Kepler's Laws",
    type: 'core',
    latex: '\\frac{dA}{dt} = \\frac{L}{2m} = \\text{constant}',
    description: 'The radius vector drawn from the central mass to the orbiting body sweeps out equal areas in equal intervals of time.',
    variables: [
      { symbol: 'dA/dt', meaning: 'Areal velocity (rate of area swept out)', unit: 'm²/s' },
      { symbol: 'L', meaning: 'Orbital angular momentum magnitude about the focus', unit: 'kg·m²/s' },
      { symbol: 'm', meaning: 'Mass of the orbiting body', unit: 'kg' }
    ],
    validity: ['Central force field (torque τ = r × F = 0)', 'Inertial frame centered on primary mass'],
    whenToUse: 'Connecting orbital speeds at different points to conservation of angular momentum.',
    examInsight: 'Kepler’s second law is a direct consequence of CONSERVATION OF ANGULAR MOMENTUM! Because gravity is purely central, it exerts zero torque about the Sun, ensuring L is constant.',
    relatedIds: ['c7-kep-01', 'c7-kep-04', 'c7-ug-02'],
    dimensions: '[dA/dt] = L² T⁻¹',
    isHighYield: true
  },
  {
    id: 'c7-kep-04',
    name: 'Periapsis and Apoapsis Velocity Relationship',
    module: "Kepler's Laws",
    moduleId: 1,
    category: "Kepler's Laws",
    type: 'equation',
    latex: 'r_p v_p = r_a v_a \\implies \\frac{v_p}{v_a} = \\frac{r_a}{r_p} = \\frac{1 + e}{1 - e}',
    description: 'At periapsis and apoapsis, velocity is strictly perpendicular to the radius vector, yielding an exact inverse relationship between speed and distance.',
    variables: [
      { symbol: 'v_p', meaning: 'Orbital speed at periapsis (maximum orbital speed)', unit: 'm/s' },
      { symbol: 'v_a', meaning: 'Orbital speed at apoapsis (minimum orbital speed)', unit: 'm/s' },
      { symbol: 'r_p, r_a', meaning: 'Closest and farthest orbital distances', unit: 'm' },
      { symbol: 'e', meaning: 'Orbital eccentricity', unit: 'dimensionless' }
    ],
    validity: ['Strictly valid at periapsis and apoapsis where velocity is perpendicular to radius (sin 90° = 1)'],
    whenToUse: 'Calculating orbital speed extremes without evaluating complete orbital mechanics.',
    examInsight: 'A planet moves FASTEST when closest to the Sun (perihelion) and SLOWEST when farthest (aphelion). Equal areas in equal times does NOT mean equal distances in equal times!',
    relatedIds: ['c7-kep-02', 'c7-kep-03', 'c7-sat-04'],
    dimensions: '[r v] = L² T⁻¹',
    isHighYield: true
  },
  {
    id: 'c7-kep-05',
    name: "Kepler's Third Law (Law of Periods)",
    module: "Kepler's Laws",
    moduleId: 1,
    category: "Kepler's Laws",
    type: 'core',
    latex: 'T^2 \\propto a^3 \\implies \\frac{T^2}{a^3} = \\text{constant}',
    description: 'The square of the orbital period of any planet is directly proportional to the cube of the semimajor axis of its elliptical orbit.',
    variables: [
      { symbol: 'T', meaning: 'Orbital period of revolution', unit: 's (or years)' },
      { symbol: 'a', meaning: 'Semimajor axis of the orbit', unit: 'm (or AU)' }
    ],
    validity: ['All bodies orbiting the same dominant central mass', 'Negligible planetary mass compared to central mass'],
    whenToUse: 'Scaling orbital periods and distances for planets, asteroids, moons, or satellites.',
    examInsight: 'For elliptical orbits, ALWAYS use the semimajor axis a = (rp + ra)/2, NEVER instantaneous radius r! For circular orbits, a becomes the radius r.',
    relatedIds: ['c7-kep-06', 'c7-kep-07', 'c7-sat-08'],
    dimensions: '[T²/a³] = T² L⁻³',
    isHighYield: true
  },
  {
    id: 'c7-kep-06',
    name: "Mathematical Formulation of Kepler's Third Law",
    module: "Kepler's Laws",
    moduleId: 1,
    category: "Kepler's Laws",
    type: 'core',
    latex: 'T^2 = \\frac{4\\pi^2 a^3}{GM}',
    description: 'Exact Newtonian constant of proportionality for Kepler’s third law in the test-particle approximation.',
    variables: [
      { symbol: 'T', meaning: 'Orbital period', unit: 's' },
      { symbol: 'a', meaning: 'Semimajor axis', unit: 'm' },
      { symbol: 'G', meaning: 'Universal gravitational constant', unit: 'N·m²/kg²' },
      { symbol: 'M', meaning: 'Mass of the dominant central body', unit: 'kg' }
    ],
    validity: ['Central mass M >> orbiting mass m', 'Inverse-square gravitational law'],
    whenToUse: 'Calculating planetary mass M from moon orbits, or calculating satellite period from orbital radius.',
    examInsight: 'Notice that orbiting mass m DOES NOT appear in the equation! All satellites in the same orbit have identical periods, regardless of whether they weigh 10 kg or 10,000 kg.',
    relatedIds: ['c7-kep-05', 'c7-kep-07', 'c7-ug-06'],
    dimensions: '[T] = T',
    isHighYield: true
  },
  {
    id: 'c7-kep-07',
    name: 'Kepler’s Third Law with Binary Mass Correction',
    module: "Kepler's Laws",
    moduleId: 1,
    category: "Kepler's Laws",
    type: 'equation',
    latex: 'T^2 = \\frac{4\\pi^2 a^3}{G(M + m)}',
    description: 'Exact two-body Newtonian formulation when the orbiting body has non-negligible mass comparable to the primary.',
    variables: [
      { symbol: 'M', meaning: 'Mass of primary body', unit: 'kg' },
      { symbol: 'm', meaning: 'Mass of secondary body', unit: 'kg' },
      { symbol: 'a', meaning: 'Semimajor axis of relative orbit', unit: 'm' }
    ],
    validity: ['Isolated two-body gravitational system', 'Exact Newtonian mechanics'],
    whenToUse: 'Binary star systems, Earth-Moon system precision, or exoplanets comparable to host stars.',
    examInsight: 'In the Earth-Sun system, m_Earth / M_Sun ≈ 3 × 10⁻⁶, so M + m ≈ M is an outstanding approximation. For binary pulsars, the (M + m) sum is critical.',
    relatedIds: ['c7-kep-06', 'c7-ug-01'],
    dimensions: '[T] = T',
    isHighYield: false
  },
  {
    id: 'c7-kep-08',
    name: 'Orbital Period Ratio Scaling',
    module: "Kepler's Laws",
    moduleId: 1,
    category: "Kepler's Laws",
    type: 'rule',
    latex: '\\frac{T_1}{T_2} = \\left(\\frac{a_1}{a_2}\\right)^{3/2} \\iff \\left(\\frac{T_1}{T_2}\\right)^2 = \\left(\\frac{a_1}{a_2}\\right)^3',
    description: 'Direct ratio scaling of orbital periods for two objects orbiting the same central mass.',
    variables: [
      { symbol: 'T_1, T_2', meaning: 'Orbital periods of bodies 1 and 2', unit: 's or years' },
      { symbol: 'a_1, a_2', meaning: 'Semimajor axes of bodies 1 and 2', unit: 'm or AU' }
    ],
    validity: ['Same dominant central body (same GM)'],
    whenToUse: 'Quick mental math in IISER exams (e.g. if orbital radius quadruples, a1/a2 = 4, then T1/T2 = 4^(3/2) = 8).',
    examInsight: 'High-frequency exam trick: If a planet’s distance from Sun is 4 times Earth’s, its period is T = 4^(3/2) × 1 yr = 8 years! If distance is 9 times, T = 9^(3/2) = 27 years.',
    relatedIds: ['c7-kep-05', 'c7-sat-11'],
    dimensions: 'dimensionless',
    isHighYield: true
  },
  {
    id: 'c7-kep-09',
    name: 'Focal Distance and Center-of-Mass Offset',
    module: "Kepler's Laws",
    moduleId: 1,
    category: "Kepler's Laws",
    type: 'equation',
    latex: 'c = ae = \\sqrt{a^2 - b^2}, \\quad b = a\\sqrt{1 - e^2}',
    description: 'Geometric relations between semimajor axis a, semiminor axis b, eccentricity e, and focal distance c.',
    variables: [
      { symbol: 'c', meaning: 'Distance from center of ellipse to focus', unit: 'm' },
      { symbol: 'b', meaning: 'Semiminor axis of ellipse', unit: 'm' },
      { symbol: 'a', meaning: 'Semimajor axis of ellipse', unit: 'm' },
      { symbol: 'e', meaning: 'Eccentricity', unit: 'dimensionless' }
    ],
    validity: ['Planar ellipse geometry', '0 ≤ e < 1'],
    whenToUse: 'Determining ellipse area (Area = π a b = π a² √(1 - e²)).',
    examInsight: 'Total orbital area is A = π a b. Combined with constant areal velocity dA/dt = L/(2m), this provides another elegant proof of Kepler’s third law: T = A / (dA/dt) = 2π m a b / L.',
    relatedIds: ['c7-kep-01', 'c7-kep-03'],
    dimensions: '[a] = L, [b] = L, [c] = L',
    isHighYield: false
  },

  // ── MODULE 02: UNIVERSAL GRAVITATION & GRAVITATIONAL CONSTANT ──────────────
  {
    id: 'c7-ug-01',
    name: "Newton's Universal Law of Gravitation (Magnitude)",
    module: 'Universal Gravitation & Gravitational Constant',
    moduleId: 2,
    category: 'Universal Gravitation',
    type: 'core',
    latex: 'F = \\frac{G m_1 m_2}{r^2}',
    description: 'Every point mass attracts every other point mass with a force directly proportional to the product of their masses and inversely proportional to the square of their separation.',
    variables: [
      { symbol: 'F', meaning: 'Gravitational attraction force magnitude', unit: 'N' },
      { symbol: 'G', meaning: 'Universal gravitational constant', unit: 'N·m²/kg²' },
      { symbol: 'm_1, m_2', meaning: 'Interacting point masses', unit: 'kg' },
      { symbol: 'r', meaning: 'Center-to-center distance between masses', unit: 'm' }
    ],
    validity: ['Point masses or spherically symmetric extended bodies (via shell theorem)', 'r > 0', 'Non-relativistic regime'],
    whenToUse: 'Primary law for gravitational interactions between celestial bodies and masses.',
    examInsight: 'Gravitation is strictly ATTRACTIVE for ordinary matter. There is no gravitational repulsion or screening in Newtonian physics—intervening matter cannot block gravity!',
    relatedIds: ['c7-ug-02', 'c7-ug-04', 'c7-ug-06'],
    dimensions: '[F] = M L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-ug-02',
    name: 'Gravitational Force Vector Formulation',
    module: 'Universal Gravitation & Gravitational Constant',
    moduleId: 2,
    category: 'Universal Gravitation',
    type: 'core',
    latex: '\\vec{F}_{12} = -\\frac{G m_1 m_2}{r^2} \\hat{r}_{12} = -\\frac{G m_1 m_2}{r^3} \\vec{r}_{12}',
    description: 'Vector representation of the attractive gravitational force exerted on mass 2 by mass 1.',
    variables: [
      { symbol: '\\vec{F}_{12}', meaning: 'Force vector acting on mass 2 due to mass 1', unit: 'N' },
      { symbol: '\\vec{r}_{12}', meaning: 'Displacement vector from mass 1 to mass 2', unit: 'm' },
      { symbol: '\\hat{r}_{12}', meaning: 'Unit vector directed from mass 1 toward mass 2', unit: 'dimensionless' }
    ],
    validity: ['Inertial frame', 'r > 0'],
    whenToUse: '3D vector calculations and multiple-source gravitational equilibrium.',
    examInsight: 'Watch the denominator: with unit vector r̂, the power is r²; with full position vector r⃗, the power is r³! The minus sign denotes an attractive force pulling toward the source.',
    relatedIds: ['c7-ug-01', 'c7-ug-03', 'c7-ug-08'],
    dimensions: '[F] = M L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-ug-03',
    name: 'Newton’s Third Law Action-Reaction Pair',
    module: 'Universal Gravitation & Gravitational Constant',
    moduleId: 2,
    category: 'Universal Gravitation',
    type: 'theorem',
    latex: '\\vec{F}_{12} = -\\vec{F}_{21} \\implies |\\vec{F}_{12}| = |\\vec{F}_{21}|',
    description: 'Gravitational forces between two interacting bodies are equal in magnitude, opposite in direction, and act on different objects.',
    variables: [
      { symbol: '\\vec{F}_{12}', meaning: 'Force on body 2 by body 1', unit: 'N' },
      { symbol: '\\vec{F}_{21}', meaning: 'Force on body 1 by body 2', unit: 'N' }
    ],
    validity: ['Universal across all pairs of interacting masses'],
    whenToUse: 'Earth-Moon, Earth-apple, and Sun-planet mutual force calculations.',
    examInsight: 'The Earth pulls an apple down with a force of 1 N; the apple pulls the Earth UP with the EXACT SAME force of 1 N! The Earth’s acceleration is negligible because its mass is enormous.',
    relatedIds: ['c7-ug-01', 'c7-ug-02'],
    dimensions: '[F] = M L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-ug-04',
    name: 'Inverse-Square Force Scaling',
    module: 'Universal Gravitation & Gravitational Constant',
    moduleId: 2,
    category: 'Universal Gravitation',
    type: 'rule',
    latex: 'F \\propto \\frac{1}{r^2} \\implies \\frac{F_2}{F_1} = \\left(\\frac{r_1}{r_2}\\right)^2',
    description: 'Gravitational force diminishes quadratically with increasing center-to-center distance.',
    variables: [
      { symbol: 'r_1, r_2', meaning: 'Initial and final separations', unit: 'm' },
      { symbol: 'F_1, F_2', meaning: 'Corresponding gravitational forces', unit: 'N' }
    ],
    validity: ['Constant mass values m1, m2'],
    whenToUse: 'Quick comparison problems: doubling separation (2r) reduces force to 1/4; tripling (3r) reduces force to 1/9.',
    examInsight: 'Always measure r from the CENTER of the planet, not the surface! Moving from Earth surface (r1 = RE) to altitude h = RE means r2 = 2RE, so force drops to F/4, not F/2.',
    relatedIds: ['c7-ug-01', 'c7-gv-01'],
    dimensions: 'dimensionless',
    isHighYield: true
  },
  {
    id: 'c7-ug-05',
    name: 'Superposition Principle of Gravitation',
    module: 'Universal Gravitation & Gravitational Constant',
    moduleId: 2,
    category: 'Universal Gravitation',
    type: 'theorem',
    latex: '\\vec{F}_{\\mathrm{net}} = \\sum_{i=1}^{n} \\vec{F}_i = \\vec{F}_1 + \\vec{F}_2 + \\dots + \\vec{F}_n',
    description: 'The net gravitational force exerted on a test mass by multiple sources is the vector sum of individual forces, unaffected by the presence of other masses.',
    variables: [
      { symbol: '\\vec{F}_{\\mathrm{net}}', meaning: 'Net resultant gravitational force vector', unit: 'N' },
      { symbol: '\\vec{F}_i', meaning: 'Individual gravitational force exerted by i-th mass', unit: 'N' }
    ],
    validity: ['Linear superposition holds strictly in Newtonian gravity'],
    whenToUse: 'Finding net force on a particle placed at a vertex of an equilateral triangle, square, or between Earth and Moon.',
    examInsight: 'NEVER simply add force magnitudes! Gravitational forces are vectors. Resolve into x, y, z components before adding, or use vector symmetry to cancel opposing components.',
    relatedIds: ['c7-ug-02', 'c7-ug-09'],
    dimensions: '[F] = M L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-ug-06',
    name: 'Universal Gravitational Constant (G)',
    module: 'Universal Gravitation & Gravitational Constant',
    moduleId: 2,
    category: 'Universal Gravitation',
    type: 'core',
    latex: 'G \\approx 6.67430 \\times 10^{-11} \\; \\mathrm{N\\cdot m^2/kg^2} = 6.67430 \\times 10^{-11} \\; \\mathrm{m^3\\cdot kg^{-1}\\cdot s^{-2}}',
    description: 'Fundamental physical constant determining the intrinsic strength of the gravitational interaction.',
    variables: [
      { symbol: 'G', meaning: 'Universal gravitational constant (CODATA recommended)', unit: 'N·m²/kg² or m³/(kg·s²)' }
    ],
    validity: ['Universal throughout Newtonian mechanics', 'Experimentally measured, NOT an exact defined constant'],
    whenToUse: 'Absolute numerical gravitational calculations across all scales.',
    examInsight: 'Crucial distinction: G is a UNIVERSAL CONSTANT everywhere in the cosmos. In contrast, g is local acceleration that varies with planet, height, depth, and latitude!',
    relatedIds: ['c7-ug-01', 'c7-eg-01'],
    dimensions: '[G] = M⁻¹ L³ T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-ug-07',
    name: 'Gravitational Field Strength (Intensity)',
    module: 'Universal Gravitation & Gravitational Constant',
    moduleId: 2,
    category: 'Universal Gravitation',
    type: 'core',
    latex: '\\vec{g} = \\frac{\\vec{F}}{m} = -\\frac{GM}{r^2}\\hat{r} \\implies g = |\\vec{g}| = \\frac{GM}{r^2}',
    description: 'The gravitational force exerted per unit test mass at a given spatial location around a source mass M.',
    variables: [
      { symbol: '\\vec{g}', meaning: 'Gravitational field vector (free-fall acceleration)', unit: 'N/kg = m/s²' },
      { symbol: 'M', meaning: 'Source mass generating the field', unit: 'kg' },
      { symbol: 'r', meaning: 'Distance from source center to field point', unit: 'm' }
    ],
    validity: ['External to spherical mass or around point mass', 'r > 0'],
    whenToUse: 'Mapping gravitational fields without reference to a specific test body.',
    examInsight: '1 N/kg is dimensionally and physically identical to 1 m/s²! Gravitational field strength equals the acceleration of a freely falling particle at that point.',
    relatedIds: ['c7-ug-01', 'c7-ug-08', 'c7-eg-01'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-ug-08',
    name: 'Newton’s Shell Theorem 1 (External Field)',
    module: 'Universal Gravitation & Gravitational Constant',
    moduleId: 2,
    category: 'Universal Gravitation',
    type: 'theorem',
    latex: 'g(r) = \\frac{GM}{r^2} \\quad \\text{for } r \\ge R',
    description: 'A spherically symmetric mass distribution attracts an external particle as if its entire mass were concentrated at its geometric center.',
    variables: [
      { symbol: 'M', meaning: 'Total mass of the spherical body', unit: 'kg' },
      { symbol: 'R', meaning: 'Outer radius of the spherical body', unit: 'm' },
      { symbol: 'r', meaning: 'Distance from center (r ≥ R)', unit: 'm' }
    ],
    validity: ['Strictly spherical mass symmetry (solid or shell)', 'External point r ≥ R'],
    whenToUse: 'Justifying why planets and stars can be modeled as point masses at their centers.',
    examInsight: 'Shell Theorem is why Newton waited years before publishing the Principia! He had to invent calculus to prove that an extended sphere pulls an apple identically to a point mass at its center.',
    relatedIds: ['c7-ug-07', 'c7-ug-09', 'c7-gv-01'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-ug-09',
    name: 'Newton’s Shell Theorem 2 (Interior Field of a Shell)',
    module: 'Universal Gravitation & Gravitational Constant',
    moduleId: 2,
    category: 'Universal Gravitation',
    type: 'theorem',
    latex: '\\vec{g}_{\\mathrm{inside}} = \\vec{0} \\quad \\text{for } r < R',
    description: 'The net gravitational field inside a uniform spherical hollow shell of matter is identically zero everywhere in its cavity.',
    variables: [
      { symbol: '\\vec{g}_{\\mathrm{inside}}', meaning: 'Net gravitational field inside shell cavity', unit: 'N/kg' },
      { symbol: 'R', meaning: 'Radius of spherical shell', unit: 'm' }
    ],
    validity: ['Uniform spherical hollow shell of matter', 'Strictly inside cavity (r < R)'],
    whenToUse: 'Gravitational forces inside hollow cavities, planetary cores, or hollow asteroid bases.',
    examInsight: 'PARADOX ALERT: The field inside is ZERO, but the gravitational potential is NON-ZERO! V_inside = -GM/R = constant. Zero field means constant potential, NOT zero potential!',
    relatedIds: ['c7-ug-08', 'c7-pe-10', 'c7-gv-05'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },

  // ── MODULE 03: ACCELERATION DUE TO GRAVITY OF EARTH ─────────────────────────
  {
    id: 'c7-eg-01',
    name: 'Surface Gravitational Acceleration (g₀)',
    module: 'Acceleration Due to Gravity of Earth',
    moduleId: 3,
    category: 'Earth Gravity',
    type: 'core',
    latex: 'g_0 = \\frac{GM_E}{R_E^2} \\approx 9.80665 \\; \\mathrm{m/s^2}',
    description: 'The standard gravitational acceleration at the surface of a non-rotating, spherically symmetric Earth.',
    variables: [
      { symbol: 'g_0', meaning: 'Standard surface gravitational acceleration', unit: 'm/s²' },
      { symbol: 'M_E', meaning: 'Mass of Earth (≈ 5.972 × 10²⁴ kg)', unit: 'kg' },
      { symbol: 'R_E', meaning: 'Mean radius of Earth (≈ 6.371 × 10⁶ m)', unit: 'm' },
      { symbol: 'G', meaning: 'Universal gravitational constant', unit: 'N·m²/kg²' }
    ],
    validity: ['Surface of spherical Earth (r = RE)', 'Non-rotating reference frame'],
    whenToUse: 'Primary link between universal gravitation and terrestrial kinematics.',
    examInsight: 'The test body mass m cancels out completely: mg0 = G ME m / RE² => g0 = G ME / RE². All objects in vacuum fall with the exact same acceleration regardless of mass.',
    relatedIds: ['c7-eg-02', 'c7-eg-03', 'c7-gv-01'],
    dimensions: '[g_0] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-eg-02',
    name: 'Weight of a Body Near Earth Surface',
    module: 'Acceleration Due to Gravity of Earth',
    moduleId: 3,
    category: 'Earth Gravity',
    type: 'equation',
    latex: 'W = m g_0 = \\frac{GM_E m}{R_E^2}',
    description: 'The gravitational force exerted on an object of mass m by the Earth.',
    variables: [
      { symbol: 'W', meaning: 'Weight force', unit: 'N' },
      { symbol: 'm', meaning: 'Inertial/gravitational mass of the object', unit: 'kg' },
      { symbol: 'g_0', meaning: 'Local surface acceleration due to gravity', unit: 'm/s²' }
    ],
    validity: ['Near surface of Earth (h << RE)'],
    whenToUse: 'Converting mass to downward force in dynamics and equilibrium.',
    examInsight: 'Mass is an INTRINSIC scalar quantity (constant throughout the universe); weight is a FORCE that depends on local gravity. On the Moon where g_moon ≈ g0/6, your mass is unchanged but your weight is 1/6th!',
    relatedIds: ['c7-eg-01', 'c7-eg-04'],
    dimensions: '[W] = M L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-eg-03',
    name: 'Earth Mass from Surface Gravity',
    module: 'Acceleration Due to Gravity of Earth',
    moduleId: 3,
    category: 'Earth Gravity',
    type: 'equation',
    latex: 'M_E = \\frac{g_0 R_E^2}{G}',
    description: 'Weighing the Earth: determining planetary mass from measured surface gravity and radius.',
    variables: [
      { symbol: 'M_E', meaning: 'Mass of Earth', unit: 'kg' },
      { symbol: 'g_0', meaning: 'Surface gravitational acceleration (≈ 9.8 m/s²)', unit: 'm/s²' },
      { symbol: 'R_E', meaning: 'Earth radius (≈ 6.37 × 10⁶ m)', unit: 'm' }
    ],
    validity: ['Spherical Earth model'],
    whenToUse: 'Deducing planetary masses in comparative planetology questions.',
    examInsight: 'Henry Cavendish called his famous torsion balance experiment "weighing the Earth". Once he measured G in 1798, Earth’s mass ME was calculated immediately via this formula!',
    relatedIds: ['c7-eg-01', 'c7-ug-06'],
    dimensions: '[M] = M',
    isHighYield: false
  },
  {
    id: 'c7-eg-04',
    name: 'Surface Gravity in Terms of Mean Planetary Density',
    module: 'Acceleration Due to Gravity of Earth',
    moduleId: 3,
    category: 'Earth Gravity',
    type: 'core',
    latex: 'g_0 = \\frac{4}{3}\\pi G \\rho R_E \\implies g_0 \\propto \\rho R_E',
    description: 'Surface gravitational acceleration expressed in terms of average planetary density ρ and radius R.',
    variables: [
      { symbol: '\\rho', meaning: 'Mean planetary mass density = M / (4/3 π R³)', unit: 'kg/m³' },
      { symbol: 'R_E', meaning: 'Planetary radius', unit: 'm' },
      { symbol: 'G', meaning: 'Gravitational constant', unit: 'N·m²/kg²' }
    ],
    validity: ['Spherically symmetric body of uniform or average density ρ'],
    whenToUse: 'Comparing planets with different compositions (e.g. rocky Earth vs icy Titan).',
    examInsight: 'HIGH-YIELD EXAM QUESTION: If a planet has the same density as Earth but twice the radius (R = 2RE), its surface gravity is DOUBLE: g = 2g0! If mass is doubled at same radius, g doubles; if radius doubles at same mass, g drops to g0/4.',
    relatedIds: ['c7-eg-01', 'c7-eg-05'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-eg-05',
    name: 'Comparative Planetary Surface Gravity Ratio',
    module: 'Acceleration Due to Gravity of Earth',
    moduleId: 3,
    category: 'Earth Gravity',
    type: 'equation',
    latex: '\\frac{g_p}{g_E} = \\left(\\frac{M_p}{M_E}\\right) \\left(\\frac{R_E}{R_p}\\right)^2 = \\left(\\frac{\\rho_p}{\\rho_E}\\right) \\left(\\frac{R_p}{R_E}\\right)',
    description: 'Scaling law comparing surface gravity between any planet and Earth using mass/radius or density/radius ratios.',
    variables: [
      { symbol: 'g_p / g_E', meaning: 'Ratio of planetary surface gravity to Earth’s', unit: 'dimensionless' },
      { symbol: 'M_p / M_E', meaning: 'Mass ratio', unit: 'dimensionless' },
      { symbol: 'R_p / R_E', meaning: 'Radius ratio', unit: 'dimensionless' },
      { symbol: '\\rho_p / \\rho_E', meaning: 'Mean density ratio', unit: 'dimensionless' }
    ],
    validity: ['Spherical planetary models'],
    whenToUse: 'Direct evaluation of fictitious or real planets in IISER exam scenarios.',
    examInsight: 'If a planet has mass Mp = 2 ME and radius Rp = 2 RE: g_p = gE × (2) / (2)² = gE / 2 = 0.5 gE. A more massive planet can actually have LOWER surface gravity if it is much larger!',
    relatedIds: ['c7-eg-01', 'c7-eg-04'],
    dimensions: 'dimensionless',
    isHighYield: true
  },
  {
    id: 'c7-eg-06',
    name: 'Rotational Latitude Variation of Effective Gravity',
    module: 'Acceleration Due to Gravity of Earth',
    moduleId: 3,
    category: 'Earth Gravity',
    type: 'equation',
    latex: "g'(\\lambda) = g_0 - \\omega^2 R_E \\cos^2\\lambda",
    description: 'Apparent gravity at geographic latitude λ on a spinning Earth, reduced by centrifugal acceleration.',
    variables: [
      { symbol: "g'(\\lambda)", meaning: 'Effective gravitational acceleration at latitude λ', unit: 'm/s²' },
      { symbol: 'g_0', meaning: 'Gravitational acceleration without spin', unit: 'm/s²' },
      { symbol: '\\omega', meaning: 'Earth’s rotational angular speed (≈ 7.29 × 10⁻⁵ rad/s)', unit: 'rad/s' },
      { symbol: '\\lambda', meaning: 'Geographic latitude angle (0° at equator, 90° at poles)', unit: 'degrees or rad' }
    ],
    validity: ['First-order spherical rotating Earth model'],
    whenToUse: 'Explaining why objects weigh slightly less at the equator than at the poles.',
    examInsight: 'At the equator (λ = 0°): g_eq = g0 - ω² RE (minimum). At the poles (λ = 90°): g_pole = g0 (maximum, zero centrifugal effect). Difference is ω² RE ≈ 0.034 m/s².',
    relatedIds: ['c7-eg-01', 'c7-sat-07'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-eg-07',
    name: 'Earth’s Mean Density Equation',
    module: 'Acceleration Due to Gravity of Earth',
    moduleId: 3,
    category: 'Earth Gravity',
    type: 'equation',
    latex: '\\bar{\\rho} = \\frac{3 g_0}{4\\pi G R_E} \\approx 5515 \\; \\mathrm{kg/m^3}',
    description: 'Average bulk density of Earth derived strictly from measured surface gravity, radius, and G.',
    variables: [
      { symbol: '\\bar{\\rho}', meaning: 'Mean density of Earth', unit: 'kg/m³' }
    ],
    validity: ['Spherical Earth volume V = 4/3 π RE³'],
    whenToUse: 'Geophysical calculations proving that Earth’s interior is dense metal rather than light surface rock.',
    examInsight: 'Surface crustal rocks have density ~2700 kg/m³, yet Earth’s mean density is ~5515 kg/m³. This proves directly that Earth must possess an extremely dense iron-nickel core!',
    relatedIds: ['c7-eg-03', 'c7-eg-04'],
    dimensions: '[ρ] = M L⁻³',
    isHighYield: false
  },
  {
    id: 'c7-eg-08',
    name: 'Critical Earth Spin for Equator Weightlessness',
    module: 'Acceleration Due to Gravity of Earth',
    moduleId: 3,
    category: 'Earth Gravity',
    type: 'rule',
    latex: "g'(\\text{equator}) = 0 \\implies \\omega_{\\mathrm{crit}} = \\sqrt{\\frac{g_0}{R_E}} \\approx 1.24 \\times 10^{-3} \\; \\mathrm{rad/s}",
    description: 'The hypothetical rotational spin rate required for bodies at the equator to become weightless.',
    variables: [
      { symbol: '\\omega_{\\mathrm{crit}}', meaning: 'Critical angular speed for zero apparent weight', unit: 'rad/s' },
      { symbol: 'T_{\\mathrm{crit}}', meaning: 'Corresponding day length: 2π/ω_crit ≈ 84.6 minutes (1.41 hours)', unit: 's or hours' }
    ],
    validity: ['Rigid spherical body', 'Zero normal force on equator'],
    whenToUse: 'Classic thought experiment in rotational gravitation: Earth spinning 17 times faster.',
    examInsight: 'If Earth spun so that a day lasted only ~84.6 minutes (17 times faster than now), objects on the equator would float weightless! Any faster, and Earth would tear itself apart.',
    relatedIds: ['c7-eg-06', 'c7-sat-12'],
    dimensions: '[ω] = T⁻¹',
    isHighYield: true
  },

  // ── MODULE 04: GRAVITY ABOVE AND BELOW EARTH ────────────────────────────────
  {
    id: 'c7-gv-01',
    name: 'Gravity at Height h (Exact Formula)',
    module: 'Gravity Above and Below Earth',
    moduleId: 4,
    category: 'Gravity Variation',
    type: 'core',
    latex: 'g_h = \\frac{GM_E}{(R_E + h)^2} = g_0 \\left(\\frac{R_E}{R_E + h}\\right)^2',
    description: 'Exact value of gravitational acceleration at an altitude h above the surface of a spherical Earth.',
    variables: [
      { symbol: 'g_h', meaning: 'Gravitational acceleration at altitude h', unit: 'm/s²' },
      { symbol: 'g_0', meaning: 'Surface gravity = GM_E / RE²', unit: 'm/s²' },
      { symbol: 'R_E', meaning: 'Earth radius', unit: 'm' },
      { symbol: 'h', meaning: 'Altitude above Earth surface', unit: 'm' }
    ],
    validity: ['Strictly valid for ALL altitudes h ≥ 0 outside Earth'],
    whenToUse: 'Satellite orbits, high-altitude rockets, and whenever h is comparable to RE (e.g. h = RE, 2RE).',
    examInsight: 'NEVER use the approximation 1 - 2h/RE when h is large! At h = RE, the exact formula gives gh = g0 (RE / 2RE)² = g0 / 4 = 2.45 m/s². The approximation would give 1 - 2 = -1 (a physical impossibility)!',
    relatedIds: ['c7-gv-02', 'c7-gv-03', 'c7-gv-07'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-gv-02',
    name: 'Gravity at Height: Small-Altitude Approximation',
    module: 'Gravity Above and Below Earth',
    moduleId: 4,
    category: 'Gravity Variation',
    type: 'equation',
    latex: 'g_h \\approx g_0 \\left(1 - \\frac{2h}{R_E}\\right) \\quad \\text{for } h \\ll R_E',
    description: 'First-order binomial expansion approximation of gravitational acceleration for small heights above Earth.',
    variables: [
      { symbol: 'g_h', meaning: 'Approximated gravitational acceleration', unit: 'm/s²' },
      { symbol: 'h', meaning: 'Height above surface, satisfying h << RE (typically h < 50 km)', unit: 'm' }
    ],
    validity: ['STRICTLY for h << RE (h/RE < 0.05, within ~5% error)'],
    whenToUse: 'Aircraft altitudes, weather balloons, mountain peaks, or small percentage drop calculations.',
    examInsight: 'Derived from (1 + h/RE)⁻² ≈ 1 - 2h/RE. The fractional reduction in gravity is Δg/g0 = -2h/RE. If h = 32 km, h/RE = 32/6400 = 1/200, so gravity drops by 2/200 = 1%.',
    relatedIds: ['c7-gv-01', 'c7-gv-04'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-gv-03',
    name: 'Altitude Ratio of Gravitational Acceleration',
    module: 'Gravity Above and Below Earth',
    moduleId: 4,
    category: 'Gravity Variation',
    type: 'equation',
    latex: '\\frac{g_h}{g_0} = \\left(\\frac{R_E}{R_E + h}\\right)^2 = \\frac{1}{\\left(1 + \\frac{h}{R_E}\\right)^2}',
    description: 'Normalized ratio of gravitational acceleration at height h compared to surface gravity.',
    variables: [
      { symbol: 'g_h / g_0', meaning: 'Ratio of gravity at altitude h to surface gravity', unit: 'dimensionless' },
      { symbol: 'h / R_E', meaning: 'Height expressed in multiples of Earth radius', unit: 'dimensionless' }
    ],
    validity: ['h ≥ 0'],
    whenToUse: 'Determining the height at which gravity drops to a given fraction (e.g. g_h = g0/9 => 1 + h/RE = 3 => h = 2RE).',
    examInsight: 'If gravity drops to g0/n: 1 + h/RE = √n => h = (√n - 1) RE. For gh = g0/4, h = (√4 - 1) RE = RE. For gh = g0/9, h = 2RE.',
    relatedIds: ['c7-gv-01', 'c7-gv-07'],
    dimensions: 'dimensionless',
    isHighYield: true
  },
  {
    id: 'c7-gv-04',
    name: 'Gravity at Depth d (Uniform Density Model)',
    module: 'Gravity Above and Below Earth',
    moduleId: 4,
    category: 'Gravity Variation',
    type: 'core',
    latex: 'g_d = g_0 \\left(1 - \\frac{d}{R_E}\\right) = g_0 \\frac{r}{R_E} \\quad \\text{for } 0 \\le d \\le R_E',
    description: 'Gravitational acceleration at depth d below Earth surface assuming a spherically symmetric Earth of uniform density.',
    variables: [
      { symbol: 'g_d', meaning: 'Gravitational acceleration at depth d', unit: 'm/s²' },
      { symbol: 'd', meaning: 'Depth below Earth surface (d = RE - r)', unit: 'm' },
      { symbol: 'r', meaning: 'Distance from Earth center (r = RE - d)', unit: 'm' },
      { symbol: 'R_E', meaning: 'Radius of Earth', unit: 'm' }
    ],
    validity: ['0 ≤ d ≤ RE', 'ASSUMES UNIFORM DENSITY ρ throughout the Earth'],
    whenToUse: 'Tunnels through Earth, mine shafts, core calculations in IISER problems.',
    examInsight: 'CRITICAL SYLLABUS FACT: This linear depth formula is an EXACT deduction for a uniform-density sphere, but NOT exact for the real Earth (whose dense iron core causes gravity to slightly increase before dropping).',
    relatedIds: ['c7-gv-05', 'c7-gv-06', 'c7-gv-08'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-gv-05',
    name: 'Radial Internal Gravity Equation',
    module: 'Gravity Above and Below Earth',
    moduleId: 4,
    category: 'Gravity Variation',
    type: 'equation',
    latex: 'g(r) = \\frac{GM_E r}{R_E^3} = \\frac{4}{3}\\pi G \\rho r \\implies g(r) \\propto r \\quad \\text{for } r \\le R_E',
    description: 'Direct proportional relationship between gravitational acceleration and radial distance from the center inside a uniform sphere.',
    variables: [
      { symbol: 'r', meaning: 'Radial distance from center (0 ≤ r ≤ RE)', unit: 'm' },
      { symbol: '\\rho', meaning: 'Uniform density of the sphere', unit: 'kg/m³' }
    ],
    validity: ['Uniform spherical density', '0 ≤ r ≤ RE'],
    whenToUse: 'Proving Simple Harmonic Motion (SHM) for an object dropped through a diametrical tunnel across Earth.',
    examInsight: 'Because restoring force is F = -m g(r) = -(m g0 / RE) r = -k r, an object dropped in a diametrical tunnel executes SHM! Period is T = 2π √(RE / g0) ≈ 84.6 minutes, exactly equal to near-Earth orbital period!',
    relatedIds: ['c7-gv-04', 'c7-gv-06', 'c7-sat-12'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-gv-06',
    name: 'Enclosed Mass at Internal Radius r',
    module: 'Gravity Above and Below Earth',
    moduleId: 4,
    category: 'Gravity Variation',
    type: 'equation',
    latex: 'M_{\\mathrm{enclosed}}(r) = M_E \\left(\\frac{r}{R_E}\\right)^3 = \\frac{4}{3}\\pi r^3 \\rho',
    description: 'By the shell theorem, the outer spherical shell of thickness (RE - r) exerts zero net force; only the enclosed inner core contributes to gravity.',
    variables: [
      { symbol: 'M_{\\mathrm{enclosed}}(r)', meaning: 'Mass within sphere of radius r', unit: 'kg' },
      { symbol: 'M_E', meaning: 'Total mass of Earth', unit: 'kg' }
    ],
    validity: ['Uniform density sphere', 'r ≤ RE'],
    whenToUse: 'Deducing why gravity decreases linearly with depth.',
    examInsight: 'Notice the interplay: Enclosed mass scales as r³ (drops quickly), while force scales as 1/r². Combined: g(r) ∝ M_enc / r² ∝ r³ / r² ∝ r!',
    relatedIds: ['c7-gv-05', 'c7-ug-09'],
    dimensions: '[M] = M',
    isHighYield: false
  },
  {
    id: 'c7-gv-07',
    name: 'Gravity at Earth Center (r = 0)',
    module: 'Gravity Above and Below Earth',
    moduleId: 4,
    category: 'Gravity Variation',
    type: 'rule',
    latex: 'g(0) = 0 \\; \\mathrm{m/s^2} \\quad \\text{at Earth center (d = R_E)}',
    description: 'At the exact center of a spherically symmetric Earth, gravitational attraction from surrounding matter cancels symmetrically in all directions.',
    variables: [
      { symbol: 'g(0)', meaning: 'Gravitational field at center of Earth', unit: 'm/s²' }
    ],
    validity: ['Spherically symmetric mass distribution'],
    whenToUse: 'Boundary condition at r = 0 for gravitational field.',
    examInsight: 'At Earth’s center, your weight is ZERO (g = 0), but the pressure from overlying rock is maximum (~3.6 million atmospheres), and the gravitational potential is at its deepest negative value V(0) = -1.5 GM/R!',
    relatedIds: ['c7-gv-04', 'c7-pe-11'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-gv-08',
    name: 'Small Height vs Small Depth Equivalence (d ≈ 2h)',
    module: 'Gravity Above and Below Earth',
    moduleId: 4,
    category: 'Gravity Variation',
    type: 'rule',
    latex: 'g_h \\approx g_d \\iff g_0\\left(1 - \\frac{2h}{R_E}\\right) = g_0\\left(1 - \\frac{d}{R_E}\\right) \\implies d \\approx 2h',
    description: 'To experience the same small reduction in gravity, one must descend twice as deep as one climbs high.',
    variables: [
      { symbol: 'h', meaning: 'Small height above Earth surface (h << RE)', unit: 'm' },
      { symbol: 'd', meaning: 'Small depth below Earth surface (d << RE)', unit: 'm' }
    ],
    validity: ['h << RE and d << RE', 'Uniform density model'],
    whenToUse: 'Classic IISER comparison questions: "At what depth is gravity the same as at 5 km altitude?" Answer: d = 2 × 5 km = 10 km.',
    examInsight: 'This rule holds ONLY for small values (h << RE)! For large altitudes, you must use the exact formula g0 (RE / (RE + h))² = g0 (1 - d/RE).',
    relatedIds: ['c7-gv-02', 'c7-gv-04'],
    dimensions: '[d] = L',
    isHighYield: true
  },
  {
    id: 'c7-gv-09',
    name: 'Special Height Cases: h = RE, 2RE, 3RE',
    module: 'Gravity Above and Below Earth',
    moduleId: 4,
    category: 'Gravity Variation',
    type: 'equation',
    latex: 'h = R_E \\implies g_h = \\frac{g_0}{4}; \\quad h = 2R_E \\implies g_h = \\frac{g_0}{9}; \\quad h = 3R_E \\implies g_h = \\frac{g_0}{16}',
    description: 'Direct exact evaluations of gravity at integer multiples of Earth radius.',
    variables: [
      { symbol: 'h', meaning: 'Altitude above surface in terms of Earth radius RE', unit: 'm' }
    ],
    validity: ['Exact inverse-square spherical gravity'],
    whenToUse: 'Instant lookup for common test values without recalculation.',
    examInsight: 'At altitude h = RE, the distance from Earth’s center is r = 2RE. Inverse-square law gives (1/2)² = 1/4 of surface gravity!',
    relatedIds: ['c7-gv-01', 'c7-gv-03'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-gv-10',
    name: 'Complete Piecewise g(r) Profile',
    module: 'Gravity Above and Below Earth',
    moduleId: 4,
    category: 'Gravity Variation',
    type: 'theorem',
    latex: 'g(r) = \\begin{cases} g_0 \\frac{r}{R_E} & 0 \\le r \\le R_E \\quad (\\text{linear inside}) \\\\ g_0 \\left(\\frac{R_E}{r}\\right)^2 & r \\ge R_E \\quad (\\text{inverse-square outside}) \\end{cases}',
    description: 'Full mathematical piecewise function for gravitational field as a function of distance from center under uniform density model.',
    variables: [
      { symbol: 'g(r)', meaning: 'Gravitational field at radial distance r', unit: 'm/s²' },
      { symbol: 'r', meaning: 'Distance from Earth center', unit: 'm' }
    ],
    validity: ['Uniform-density spherical planet'],
    whenToUse: 'Graph interpretation questions in IISER IAT.',
    examInsight: 'Graph characteristics: Peak occurs PRECISELY at the surface r = RE with value g0. Inside (r < RE), graph is a straight line through the origin. Outside (r > RE), graph is a smooth hyperbola decaying as 1/r².',
    relatedIds: ['c7-gv-01', 'c7-gv-05'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },

  // ── MODULE 05: GRAVITATIONAL POTENTIAL ENERGY ──────────────────────────────
  {
    id: 'c7-pe-01',
    name: 'Gravitational Potential Energy (Two Point Masses)',
    module: 'Gravitational Potential Energy',
    moduleId: 5,
    category: 'Potential Energy',
    type: 'core',
    latex: 'U(r) = -\\frac{G m_1 m_2}{r}',
    description: 'The work done by an external agent in assembling two point masses from infinite separation to distance r without acceleration.',
    variables: [
      { symbol: 'U(r)', meaning: 'Gravitational potential energy of the two-mass system', unit: 'J' },
      { symbol: 'G', meaning: 'Gravitational constant', unit: 'N·m²/kg²' },
      { symbol: 'm_1, m_2', meaning: 'Interacting masses', unit: 'kg' },
      { symbol: 'r', meaning: 'Separation between centers of mass', unit: 'm' }
    ],
    validity: ['Point masses or spherical bodies', 'r > 0', 'Convention: U(∞) = 0'],
    whenToUse: 'Calculating energy required to separate masses or orbital mechanics energy accounting.',
    examInsight: 'WHY IS U NEGATIVE? Because gravity is attractive! At infinity, potential energy is chosen as zero. Bringing masses closer releases energy, so potential energy becomes NEGATIVE.',
    relatedIds: ['c7-pe-02', 'c7-pe-03', 'c7-se-02'],
    dimensions: '[U] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-pe-02',
    name: 'Gravitational Potential of a Spherical Body',
    module: 'Gravitational Potential Energy',
    moduleId: 5,
    category: 'Potential Energy',
    type: 'core',
    latex: 'V(r) = \\frac{U(r)}{m} = -\\frac{GM}{r}',
    description: 'Potential energy per unit mass at distance r from the center of source mass M.',
    variables: [
      { symbol: 'V(r)', meaning: 'Gravitational potential (scalar)', unit: 'J/kg = m²/s²' },
      { symbol: 'M', meaning: 'Source mass', unit: 'kg' },
      { symbol: 'r', meaning: 'Distance from center of source', unit: 'm' }
    ],
    validity: ['External to spherical source (r ≥ R)', 'V(∞) = 0'],
    whenToUse: 'Mapping potential fields without reference to test body mass m.',
    examInsight: 'Never confuse Potential (V, in J/kg) with Potential Energy (U, in Joules)! Potential is a field property of space; potential energy is a system property of interacting masses.',
    relatedIds: ['c7-pe-01', 'c7-pe-05'],
    dimensions: '[V] = L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-pe-03',
    name: 'Gravitational Potential Energy Difference',
    module: 'Gravitational Potential Energy',
    moduleId: 5,
    category: 'Potential Energy',
    type: 'equation',
    latex: '\\Delta U = U(r_2) - U(r_1) = GMm \\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)',
    description: 'Change in potential energy when moving mass m from distance r1 to distance r2.',
    variables: [
      { symbol: '\\Delta U', meaning: 'Change in potential energy (U_final - U_initial)', unit: 'J' },
      { symbol: 'r_1, r_2', meaning: 'Initial and final radii from center', unit: 'm' }
    ],
    validity: ['Spherical external field', 'r1, r2 > 0'],
    whenToUse: 'Calculating minimum work needed to launch a payload from Earth surface (r1 = RE) to orbit (r2 = RE + h).',
    examInsight: 'If moving outward (r2 > r1): 1/r1 > 1/r2, so ΔU > 0 (potential energy INCREASES, becoming less negative). If falling inward (r2 < r1): ΔU < 0.',
    relatedIds: ['c7-pe-01', 'c7-pe-04', 'c7-pe-07'],
    dimensions: '[ΔU] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-pe-04',
    name: 'Work Done by Gravitational Force',
    module: 'Gravitational Potential Energy',
    moduleId: 5,
    category: 'Potential Energy',
    type: 'core',
    latex: 'W_g = -\\Delta U = GMm \\left(\\frac{1}{r_2} - \\frac{1}{r_1}\\right)',
    description: 'Because gravity is a conservative force, work done by gravity equals negative change in gravitational potential energy.',
    variables: [
      { symbol: 'W_g', meaning: 'Work done by gravitational force', unit: 'J' },
      { symbol: '\\Delta U', meaning: 'Potential energy change', unit: 'J' }
    ],
    validity: ['Conservative force field', 'Path independent'],
    whenToUse: 'Work-energy theorem calculations with gravity.',
    examInsight: 'Work done by external agent (against gravity) is W_ext = +ΔU. Work done BY GRAVITY is W_g = -ΔU. When a body rises, gravity does NEGATIVE work; when it falls, gravity does POSITIVE work.',
    relatedIds: ['c7-pe-03', 'c7-pe-01'],
    dimensions: '[W] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-pe-05',
    name: 'Gravitational Field as Potential Gradient',
    module: 'Gravitational Potential Energy',
    moduleId: 5,
    category: 'Potential Energy',
    type: 'core',
    latex: 'g_r = -\\frac{dV}{dr} \\iff \\vec{g} = -\\nabla V = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right)',
    description: 'Gravitational field is the negative spatial gradient of gravitational potential.',
    variables: [
      { symbol: 'g_r', meaning: 'Radial gravitational field component', unit: 'N/kg or m/s²' },
      { symbol: 'V', meaning: 'Gravitational potential', unit: 'J/kg' }
    ],
    validity: ['Conservative gravitational field'],
    whenToUse: 'Deriving force or field from a given potential function V(x, y, z) or V(r).',
    examInsight: 'The minus sign means the gravitational field ALWAYS points in the direction of steepest DECREASE of gravitational potential—i.e. toward the attracting mass center.',
    relatedIds: ['c7-pe-02', 'c7-ug-07'],
    dimensions: '[g] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-pe-06',
    name: 'Near-Surface Potential Energy Approximation (mgh)',
    module: 'Gravitational Potential Energy',
    moduleId: 5,
    category: 'Potential Energy',
    type: 'equation',
    latex: '\\Delta U_g \\approx m g_0 h \\quad \\text{for } h \\ll R_E',
    description: 'The familiar near-surface potential energy formula, valid only when altitude h is negligible compared to Earth radius.',
    variables: [
      { symbol: '\\Delta U_g', meaning: 'Potential energy increase for small elevation h', unit: 'J' },
      { symbol: 'h', meaning: 'Elevation above ground level (h << RE)', unit: 'm' },
      { symbol: 'g_0', meaning: 'Uniform surface gravity', unit: 'm/s²' }
    ],
    validity: ['STRICTLY for small elevations h << RE where g is approximately constant'],
    whenToUse: 'Classroom mechanics: rollercoasters, pendulums, falling balls near ground.',
    examInsight: 'Never use mgh for satellites or rockets! At h = RE, mgh = mg0 RE, whereas the exact energy required is only 1/2 mg0 RE—mgh overestimates the true required energy by 100%!',
    relatedIds: ['c7-pe-07', 'c7-eg-01'],
    dimensions: '[U] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-pe-07',
    name: 'Exact Potential Energy Increase to Height h',
    module: 'Gravitational Potential Energy',
    moduleId: 5,
    category: 'Potential Energy',
    type: 'core',
    latex: '\\Delta U = \\frac{GM_E m h}{R_E(R_E + h)} = \\frac{m g_0 h}{1 + \\frac{h}{R_E}}',
    description: 'Exact potential energy difference required to raise mass m from Earth surface to any altitude h.',
    variables: [
      { symbol: '\\Delta U', meaning: 'Exact potential energy change from surface to altitude h', unit: 'J' },
      { symbol: 'm g_0 h', meaning: 'Near-surface approximation numerator', unit: 'J' },
      { symbol: '1 + h/R_E', meaning: 'Altitude correction denominator factor', unit: 'dimensionless' }
    ],
    validity: ['Valid for ANY height h ≥ 0 above spherical Earth'],
    whenToUse: 'Satellite launches, ballistic missile apogees, and high-altitude rocket energy problems.',
    examInsight: 'Notice the elegant structure: At small h << RE, the denominator 1 + h/RE ≈ 1, reducing to m g0 h. At h = RE, ΔU = m g0 RE / (1 + 1) = 0.5 m g0 RE. At h = ∞, ΔU = m g0 RE.',
    relatedIds: ['c7-pe-03', 'c7-pe-06'],
    dimensions: '[ΔU] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-pe-08',
    name: 'Potential of a Thin Uniform Spherical Shell',
    module: 'Gravitational Potential Energy',
    moduleId: 5,
    category: 'Potential Energy',
    type: 'equation',
    latex: 'V(r) = \\begin{cases} -\\frac{GM}{r} & r \\ge R \\quad (\\text{outside}) \\\\ -\\frac{GM}{R} & r \\le R \\quad (\\text{inside: CONSTANT}) \\end{cases}',
    description: 'Gravitational potential due to a thin spherical shell of mass M and radius R.',
    variables: [
      { symbol: 'V(r)', meaning: 'Potential at distance r from center of shell', unit: 'J/kg' },
      { symbol: 'R', meaning: 'Radius of spherical shell', unit: 'm' }
    ],
    validity: ['Uniform spherical thin shell', 'Reference V(∞) = 0'],
    whenToUse: 'Finding potential inside and outside spherical shells.',
    examInsight: 'Inside the shell cavity, V(r) is CONSTANT and equals its surface value -GM/R. Because V is constant, dV/dr = 0, which proves that the field inside is zero (g = 0)!',
    relatedIds: ['c7-ug-09', 'c7-pe-02'],
    dimensions: '[V] = L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-pe-09',
    name: 'Potential Inside a Uniform Solid Sphere',
    module: 'Gravitational Potential Energy',
    moduleId: 5,
    category: 'Potential Energy',
    type: 'equation',
    latex: 'V(r) = -\\frac{GM}{2R^3} \\left(3R^2 - r^2\\right) \\quad \\text{for } 0 \\le r \\le R',
    description: 'Gravitational potential inside a uniform solid sphere of mass M and radius R.',
    variables: [
      { symbol: 'V(r)', meaning: 'Potential at radial distance r from center', unit: 'J/kg' },
      { symbol: 'R', meaning: 'Outer radius of solid sphere', unit: 'm' }
    ],
    validity: ['Uniform density solid sphere', '0 ≤ r ≤ R'],
    whenToUse: 'Energy calculations inside Earth tunnels or collapsing gas clouds.',
    examInsight: 'At the surface (r = R): V(R) = -GM/(2R³) (3R² - R²) = -GM/R (matches external field continuously). At the center (r = 0): V(0) = -3GM / (2R) = -1.5 GM/R!',
    relatedIds: ['c7-pe-08', 'c7-pe-10'],
    dimensions: '[V] = L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-pe-10',
    name: 'Potential at Center of Uniform Solid Sphere',
    module: 'Gravitational Potential Energy',
    moduleId: 5,
    category: 'Potential Energy',
    type: 'core',
    latex: 'V(0) = -\\frac{3}{2}\\frac{GM}{R} = 1.5 \\, V_{\\mathrm{surface}}',
    description: 'The gravitational potential at the center of a uniform solid sphere is 1.5 times deeper than at its surface.',
    variables: [
      { symbol: 'V(0)', meaning: 'Gravitational potential at the center', unit: 'J/kg' },
      { symbol: 'V_{\\mathrm{surface}}', meaning: 'Surface gravitational potential = -GM/R', unit: 'J/kg' }
    ],
    validity: ['Uniform density sphere'],
    whenToUse: 'Direct evaluation of work done to bring a mass from infinity to the center of Earth.',
    examInsight: 'Work done by external force to bring unit mass from infinity to center of Earth is W = V(0) - V(∞) = -1.5 GM/R. This is a classic IISER IAT trap question!',
    relatedIds: ['c7-pe-09', 'c7-gv-07'],
    dimensions: '[V] = L² T⁻²',
    isHighYield: true
  },

  // ── MODULE 06: ESCAPE SPEED ────────────────────────────────────────────────
  {
    id: 'c7-esc-01',
    name: 'Escape Speed from Distance r',
    module: 'Escape Speed',
    moduleId: 6,
    category: 'Escape Speed',
    type: 'core',
    latex: 'v_e = \\sqrt{\\frac{2GM}{r}}',
    description: 'The minimum speed an unpowered projectile must have at distance r from a central body of mass M to escape its gravitational pull to infinity.',
    variables: [
      { symbol: 'v_e', meaning: 'Escape speed at distance r', unit: 'm/s' },
      { symbol: 'M', meaning: 'Mass of the attracting celestial body', unit: 'kg' },
      { symbol: 'r', meaning: 'Initial distance from center of attracting mass', unit: 'm' }
    ],
    validity: ['Unpowered ballistic flight', 'No atmospheric resistance', 'Isolated central mass', 'Zero residual speed at infinity'],
    whenToUse: 'Escape from asteroids, planets, stars, or solar system.',
    examInsight: 'Escape speed is a SCALAR speed magnitude, NOT a direction! In vacuum, firing at ANY angle above the horizon (that does not intersect the ground) results in escape.',
    relatedIds: ['c7-esc-02', 'c7-esc-04', 'c7-sat-04'],
    dimensions: '[v_e] = L T⁻¹',
    isHighYield: true
  },
  {
    id: 'c7-esc-02',
    name: 'Surface Escape Speed of Earth',
    module: 'Escape Speed',
    moduleId: 6,
    category: 'Escape Speed',
    type: 'core',
    latex: 'v_{e,0} = \\sqrt{\\frac{2GM_E}{R_E}} = \\sqrt{2g_0 R_E} \\approx 11.186 \\; \\mathrm{km/s} \\approx 11.2 \\; \\mathrm{km/s}',
    description: 'The minimum ballistic launch speed required from the surface of Earth to reach infinite distance.',
    variables: [
      { symbol: 'v_{e,0}', meaning: 'Surface escape speed of Earth', unit: 'km/s or m/s' },
      { symbol: 'g_0', meaning: 'Surface gravity (9.8 m/s²)', unit: 'm/s²' },
      { symbol: 'R_E', meaning: 'Earth radius (6.37 × 10⁶ m)', unit: 'm' }
    ],
    validity: ['Ideal spherical non-rotating Earth', 'Vacuum conditions'],
    whenToUse: 'Baseline terrestrial escape velocity benchmark in exams.',
    examInsight: 'Notice that projectile mass m cancels out! An atom of hydrogen and a 100-ton rocket have the EXACT SAME escape speed of 11.2 km/s. (However, lighter gases escape atmospheres more easily due to higher thermal velocities v_rms!).',
    relatedIds: ['c7-esc-01', 'c7-esc-03', 'c7-sat-04'],
    dimensions: '[v_e] = L T⁻¹',
    isHighYield: true
  },
  {
    id: 'c7-esc-03',
    name: 'Escape Speed at Altitude h',
    module: 'Escape Speed',
    moduleId: 6,
    category: 'Escape Speed',
    type: 'equation',
    latex: 'v_e(h) = \\sqrt{\\frac{2GM_E}{R_E + h}} = v_{e,0}\\sqrt{\\frac{R_E}{R_E + h}}',
    description: 'Escape speed decreases with increasing launch altitude above Earth’s surface.',
    variables: [
      { symbol: 'v_e(h)', meaning: 'Escape speed from altitude h', unit: 'm/s' },
      { symbol: 'v_{e,0}', meaning: 'Surface escape speed (11.2 km/s)', unit: 'm/s' },
      { symbol: 'h', meaning: 'Altitude above surface', unit: 'm' }
    ],
    validity: ['Altitude h ≥ 0'],
    whenToUse: 'Launching probes from space stations or high-altitude orbits.',
    examInsight: 'At altitude h = RE (distance r = 2RE): ve = ve0 / √2 = 11.2 / 1.414 ≈ 7.92 km/s. Notice that this equals the near-Earth circular orbital speed!',
    relatedIds: ['c7-esc-01', 'c7-esc-02', 'c7-sat-04'],
    dimensions: '[v_e] = L T⁻¹',
    isHighYield: true
  },
  {
    id: 'c7-esc-04',
    name: 'Escape Energy Condition (E = 0)',
    module: 'Escape Speed',
    moduleId: 6,
    category: 'Escape Speed',
    type: 'conservation',
    latex: 'E = K + U = \\frac{1}{2}m v_e^2 - \\frac{GMm}{r} = 0 \\implies v_e = \\sqrt{\\frac{2GM}{r}}',
    description: 'The escape boundary represents the parabolic threshold where total mechanical energy is exactly zero.',
    variables: [
      { symbol: 'E', meaning: 'Total orbital mechanical energy', unit: 'J' },
      { symbol: 'K', meaning: 'Kinetic energy at launch', unit: 'J' },
      { symbol: 'U', meaning: 'Gravitational potential energy at launch', unit: 'J' }
    ],
    validity: ['Conservation of mechanical energy (W_nc = 0)', 'U(∞) = 0'],
    whenToUse: 'Energy-based derivation of escape trajectories.',
    examInsight: 'Summary of conic orbital trajectories: E < 0 is bound (ellipse or circle); E = 0 is parabolic threshold (escapes to infinity with v = 0); E > 0 is hyperbolic (escapes to infinity with residual speed v_inf > 0).',
    relatedIds: ['c7-esc-01', 'c7-esc-05', 'c7-se-03'],
    dimensions: '[E] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-esc-05',
    name: 'Residual Speed at Infinity (Hyperbolic Excess)',
    module: 'Escape Speed',
    moduleId: 6,
    category: 'Escape Speed',
    type: 'equation',
    latex: 'v_{\\infty} = \\sqrt{v_0^2 - v_e^2} \\quad \\text{for } v_0 > v_e',
    description: 'The asymptotic residual speed of a projectile far away from the gravitational field when launched at speed v0 exceeding escape speed ve.',
    variables: [
      { symbol: 'v_{\\infty}', meaning: 'Speed at infinite separation (hyperbolic excess speed)', unit: 'm/s' },
      { symbol: 'v_0', meaning: 'Initial launch speed (v0 > ve)', unit: 'm/s' },
      { symbol: 'v_e', meaning: 'Local escape speed at launch location', unit: 'm/s' }
    ],
    validity: ['v0 > ve', 'Unpowered ballistic flight in vacuum'],
    whenToUse: 'Interplanetary trajectories (Voyager, New Horizons) launched with super-escape velocities.',
    examInsight: 'COMMON EXAM TRAP: If launched with double the escape speed (v0 = 2ve), the residual speed is NOT 2ve - ve = ve! By energy conservation: v_inf = √((2ve)² - ve²) = √(3) ve ≈ 1.732 ve!',
    relatedIds: ['c7-esc-04', 'c7-esc-01'],
    dimensions: '[v] = L T⁻¹',
    isHighYield: true
  },
  {
    id: 'c7-esc-06',
    name: 'Escape Speed vs Circular Orbital Speed Link',
    module: 'Escape Speed',
    moduleId: 6,
    category: 'Escape Speed',
    type: 'core',
    latex: 'v_e = \\sqrt{2}\\,v_c \\approx 1.414\\,v_c',
    description: 'At any given orbital radius, escape speed is exactly √2 times the circular orbital speed at that same radius.',
    variables: [
      { symbol: 'v_e', meaning: 'Escape speed at radius r = √(2GM/r)', unit: 'm/s' },
      { symbol: 'v_c', meaning: 'Circular orbital speed at radius r = √(GM/r)', unit: 'm/s' }
    ],
    validity: ['Evaluated at the EXACT SAME orbital radius r'],
    whenToUse: 'Calculating the percentage speed boost needed to escape from a circular orbit: (√2 - 1) × 100% ≈ 41.4%.',
    examInsight: 'If an orbiting satellite’s speed is increased by 41.4% (factor of √2), its orbit changes from a bound circle to an open parabola, escaping Earth forever! Kinetic energy doubles: K_esc = 2 K_circ.',
    relatedIds: ['c7-esc-01', 'c7-sat-04', 'c7-se-01'],
    dimensions: 'dimensionless ratio (√2)',
    isHighYield: true
  },
  {
    id: 'c7-esc-07',
    name: 'Escape Speed in Terms of Planetary Density',
    module: 'Escape Speed',
    moduleId: 6,
    category: 'Escape Speed',
    type: 'equation',
    latex: 'v_e = R \\sqrt{\\frac{8\\pi G \\rho}{3}} \\implies v_e \\propto R \\sqrt{\\rho}',
    description: 'Surface escape speed expressed in terms of planetary radius R and average density ρ.',
    variables: [
      { symbol: 'v_e', meaning: 'Surface escape speed', unit: 'm/s' },
      { symbol: 'R', meaning: 'Planetary radius', unit: 'm' },
      { symbol: '\\rho', meaning: 'Average planetary density', unit: 'kg/m³' }
    ],
    validity: ['Uniform or spherically symmetric density distribution'],
    whenToUse: 'Comparing escape speeds of terrestrial vs Jovian planets or white dwarfs.',
    examInsight: 'For planets of the same density, escape speed is directly proportional to radius (ve ∝ R). If Earth’s radius doubled with density unchanged, escape speed would become 22.4 km/s.',
    relatedIds: ['c7-esc-02', 'c7-eg-04'],
    dimensions: '[v_e] = L T⁻¹',
    isHighYield: false
  },
  {
    id: 'c7-esc-08',
    name: 'Real Rocket Trajectory vs Ballistic Escape Speed',
    module: 'Escape Speed',
    moduleId: 6,
    category: 'Escape Speed',
    type: 'rule',
    latex: 'v_{\\mathrm{ballistic}} \\ge 11.2 \\; \\mathrm{km/s} \\; \\text{at surface}; \\quad v_{\\mathrm{powered}} \\text{ can be arbitrarily slow with continuous thrust}',
    description: 'The 11.2 km/s requirement applies strictly to unpowered ballistic projectiles launched instantaneously. A rocket with continuous fuel burning can ascend at any speed.',
    variables: [
      { symbol: 'v_{\\mathrm{ballistic}}', meaning: 'Unpowered launch speed requirement', unit: 'km/s' }
    ],
    validity: ['Conceptual physical distinction'],
    whenToUse: 'True/False conceptual questions in IISER IAT.',
    examInsight: 'If you had an elevator to space, you could escape Earth at 1 km/h provided your motor continuously provided upward thrust! 11.2 km/s is required ONLY if all energy is delivered at launch with no engine.',
    relatedIds: ['c7-esc-01', 'c7-esc-02'],
    dimensions: 'conceptual',
    isHighYield: false
  },

  // ── MODULE 07: EARTH SATELLITES ────────────────────────────────────────────
  {
    id: 'c7-sat-01',
    name: 'Orbital Radius and Altitude Relationship',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'core',
    latex: 'r = R_E + h',
    description: 'Orbital radius r measured from Earth’s center is the sum of Earth’s radius RE and satellite altitude h above the surface.',
    variables: [
      { symbol: 'r', meaning: 'Orbital radius from center of Earth', unit: 'm' },
      { symbol: 'R_E', meaning: 'Mean radius of Earth (≈ 6371 km)', unit: 'm' },
      { symbol: 'h', meaning: 'Orbital altitude above Earth surface', unit: 'm' }
    ],
    validity: ['Spherical Earth model'],
    whenToUse: 'Step 1 in every satellite problem—never plug altitude h directly into orbital formulas!',
    examInsight: 'THE #1 SATELLITE BLUNDER: Students repeatedly substitute altitude h instead of radius r = RE + h into GM/r or Kepler’s law! Always convert h to r first.',
    relatedIds: ['c7-sat-02', 'c7-sat-04', 'c7-sat-08'],
    dimensions: '[r] = L',
    isHighYield: true
  },
  {
    id: 'c7-sat-02',
    name: 'Circular Orbit Centripetal-Gravity Balance',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'core',
    latex: 'F_g = F_c \\implies \\frac{GM_E m}{r^2} = \\frac{m v_c^2}{r} = m r \\omega^2',
    description: 'In a circular orbit, gravitational attraction provides the exact necessary centripetal acceleration to maintain curvature.',
    variables: [
      { symbol: 'F_g', meaning: 'Gravitational force magnitude', unit: 'N' },
      { symbol: 'F_c', meaning: 'Required centripetal force', unit: 'N' },
      { symbol: 'v_c', meaning: 'Circular orbital speed', unit: 'm/s' }
    ],
    validity: ['Pure circular orbit', 'Inertial reference frame'],
    whenToUse: 'Fundamental starting point for deriving orbital speed, period, and satellite kinetic energy.',
    examInsight: 'Never draw both gravity and centripetal force as separate arrows on a free-body diagram! Gravity IS the centripetal force.',
    relatedIds: ['c7-sat-04', 'c7-sat-08', 'c7-se-01'],
    dimensions: '[F] = M L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-sat-03',
    name: 'Apparent Weightlessness in Orbit',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'rule',
    latex: 'N = m(g_h - a) = m(g_h - g_h) = 0 \\implies W_{\\mathrm{apparent}} = 0',
    description: 'An astronaut in an orbiting spacecraft feels weightless because both the astronaut and the spacecraft are in free fall with the exact same acceleration.',
    variables: [
      { symbol: 'N', meaning: 'Normal contact force between astronaut and floor', unit: 'N' },
      { symbol: 'g_h', meaning: 'Gravitational field at orbit altitude', unit: 'm/s²' }
    ],
    validity: ['Free fall under gravity alone (no rocket thrust)'],
    whenToUse: 'Conceptual questions on orbital physiology and ISS mechanics.',
    examInsight: 'Gravity at ISS orbit (h ≈ 400 km) is STILL ~8.7 m/s² (about 89% of surface gravity)! Astronauts float NOT because there is no gravity, but because they are in perpetual free fall around Earth.',
    relatedIds: ['c7-sat-02', 'c7-gv-01'],
    dimensions: '[N] = M L T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-sat-04',
    name: 'Circular Orbital Speed (Critical Velocity)',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'core',
    latex: 'v_c = \\sqrt{\\frac{GM_E}{r}} = \\sqrt{\\frac{g_0 R_E^2}{R_E + h}}',
    description: 'The horizontal speed required to maintain a stable circular orbit at radius r = RE + h.',
    variables: [
      { symbol: 'v_c', meaning: 'Circular orbital speed', unit: 'm/s' },
      { symbol: 'G', meaning: 'Gravitational constant', unit: 'N·m²/kg²' },
      { symbol: 'M_E', meaning: 'Earth mass', unit: 'kg' },
      { symbol: 'r', meaning: 'Orbital radius = RE + h', unit: 'm' }
    ],
    validity: ['Circular orbit around spherical mass'],
    whenToUse: 'Calculating speed of satellites, ISS, or moons.',
    examInsight: 'Counter-intuitive satellite paradox: HIGHER ORBITS MOVE SLOWER! vc ∝ 1/√r. The Moon (r ≈ 384,400 km) crawls at only ~1 km/s, while the ISS (r ≈ 6770 km) whips around at ~7.7 km/s.',
    relatedIds: ['c7-sat-05', 'c7-sat-08', 'c7-esc-06'],
    dimensions: '[v_c] = L T⁻¹',
    isHighYield: true
  },
  {
    id: 'c7-sat-05',
    name: 'Orbital Speed Ratio for Two Satellites',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'equation',
    latex: '\\frac{v_1}{v_2} = \\sqrt{\\frac{r_2}{r_1}}',
    description: 'Inverse square-root relation comparing orbital speeds of circular satellites.',
    variables: [
      { symbol: 'v_1, v_2', meaning: 'Orbital speeds of satellites 1 and 2', unit: 'm/s' },
      { symbol: 'r_1, r_2', meaning: 'Respective circular orbital radii', unit: 'm' }
    ],
    validity: ['Circular orbits around the same central mass'],
    whenToUse: 'Comparing satellite speeds without computing G and ME.',
    examInsight: 'If satellite 2 is at 4 times the radius of satellite 1 (r2 = 4r1), its orbital speed is v2 = v1 / √4 = v1 / 2 (half the speed of satellite 1)!',
    relatedIds: ['c7-sat-04', 'c7-sat-11'],
    dimensions: 'dimensionless',
    isHighYield: true
  },
  {
    id: 'c7-sat-06',
    name: 'Near-Earth Circular Orbital Speed Limit',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'core',
    latex: 'v_{c,0} = \\sqrt{g_0 R_E} = \\sqrt{\\frac{GM_E}{R_E}} \\approx 7.92 \\; \\mathrm{km/s}',
    description: 'Theoretical maximum circular orbital speed, evaluated at ground level (h → 0) in the absence of atmosphere.',
    variables: [
      { symbol: 'v_{c,0}', meaning: 'Near-Earth circular orbital speed', unit: 'km/s' },
      { symbol: 'g_0', meaning: 'Surface gravity (9.8 m/s²)', unit: 'm/s²' },
      { symbol: 'R_E', meaning: 'Earth radius (6371 km)', unit: 'm' }
    ],
    validity: ['Hypothetical skimming orbit at h = 0', 'Neglecting atmospheric drag and terrain'],
    whenToUse: 'First cosmic velocity benchmark.',
    examInsight: 'Known as the FIRST COSMIC VELOCITY (≈ 7.9 km/s). If fired horizontally at 7.9 km/s in vacuum, the bullet would orbit Earth right at surface level!',
    relatedIds: ['c7-sat-04', 'c7-esc-02', 'c7-sat-12'],
    dimensions: '[v] = L T⁻¹',
    isHighYield: true
  },
  {
    id: 'c7-sat-07',
    name: 'Circular Orbital Angular Velocity (ω)',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'equation',
    latex: '\\omega = \\frac{v_c}{r} = \\sqrt{\\frac{GM_E}{r^3}} = \\sqrt{\\frac{g_0 R_E^2}{r^3}}',
    description: 'Rate of angular change in radians per second for a circular satellite.',
    variables: [
      { symbol: '\\omega', meaning: 'Angular orbital velocity', unit: 'rad/s' },
      { symbol: 'r', meaning: 'Orbital radius', unit: 'm' }
    ],
    validity: ['Uniform circular orbit'],
    whenToUse: 'Matching satellite angular speed to Earth’s rotation for geostationary orbits.',
    examInsight: 'For a geostationary satellite, ω must MATCH Earth’s rotation: ω = 2π / 86164 s ≈ 7.292 × 10⁻⁵ rad/s.',
    relatedIds: ['c7-sat-04', 'c7-sat-08', 'c7-sat-13'],
    dimensions: '[ω] = T⁻¹',
    isHighYield: false
  },
  {
    id: 'c7-sat-08',
    name: 'Circular Satellite Orbital Period (T)',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'core',
    latex: 'T = \\frac{2\\pi r}{v_c} = 2\\pi \\sqrt{\\frac{r^3}{GM_E}} = 2\\pi \\sqrt{\\frac{(R_E + h)^3}{g_0 R_E^2}}',
    description: 'Time taken for a satellite to complete one full revolution in a circular orbit.',
    variables: [
      { symbol: 'T', meaning: 'Orbital period', unit: 's' },
      { symbol: 'r', meaning: 'Orbital radius = RE + h', unit: 'm' },
      { symbol: 'v_c', meaning: 'Circular orbital speed', unit: 'm/s' }
    ],
    validity: ['Circular orbit around spherical central body'],
    whenToUse: 'Primary period equation for artificial satellites, space stations, and GPS constellations.',
    examInsight: 'Notice that squaring both sides gives T² = (4π² / GME) r³, which is none other than Kepler’s third law derived from Newton’s laws!',
    relatedIds: ['c7-sat-04', 'c7-kep-06', 'c7-sat-12'],
    dimensions: '[T] = T',
    isHighYield: true
  },
  {
    id: 'c7-sat-09',
    name: 'Geostationary Satellite Orbital Radius & Altitude',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'core',
    latex: 'r_{\\mathrm{geo}} = \\left(\\frac{GM_E T_{\\mathrm{geo}}^2}{4\\pi^2}\\right)^{1/3} \\approx 42{,}164 \\; \\mathrm{km}, \\quad h_{\\mathrm{geo}} = r_{\\mathrm{geo}} - R_E \\approx 35{,}786 \\; \\mathrm{km}',
    description: 'The unique circular orbital radius where a satellite’s orbital period exactly matches Earth’s sidereal day, appearing stationary above the equator.',
    variables: [
      { symbol: 'r_{\\mathrm{geo}}', meaning: 'Geostationary orbital radius (≈ 42,164 km)', unit: 'm or km' },
      { symbol: 'h_{\\mathrm{geo}}', meaning: 'Geostationary altitude (≈ 35,786 km ≈ 36,000 km)', unit: 'm or km' },
      { symbol: 'T_{\\mathrm{geo}}', meaning: 'Sidereal day = 86,164.1 s (23 hr 56 min 4 sec)', unit: 's' }
    ],
    validity: ['STRICTLY equatorial plane', 'Circular orbit (e = 0)', 'Prograde orbit (West to East)'],
    whenToUse: 'Telecommunication, direct-to-home broadcast, and weather satellites.',
    examInsight: 'THREE MANDATORY GEOSTATIONARY CONDITIONS: 1) Period must equal 1 sidereal day (~24 hr); 2) Orbit must be CIRCULAR; 3) Orbit MUST lie in Earth’s EQUATORIAL PLANE moving West to East. A satellite with 24-hr period at an inclined angle is GEOSYNCHRONOUS, but NOT geostationary!',
    relatedIds: ['c7-sat-08', 'c7-sat-10', 'c7-sat-11'],
    dimensions: '[r] = L',
    isHighYield: true
  },
  {
    id: 'c7-sat-10',
    name: 'Geosynchronous versus Geostationary Distinction',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'rule',
    latex: '\\text{Geostationary} \\subset \\text{Geosynchronous}',
    description: 'All geostationary satellites are geosynchronous, but not all geosynchronous satellites are geostationary.',
    variables: [
      { symbol: 'T', meaning: 'Period = 24 hours for both types', unit: 'hr' }
    ],
    validity: ['T = 86,164 s'],
    whenToUse: 'Conceptual multiple-choice classification questions.',
    examInsight: 'If an inclined 24-hr satellite is observed from ground, it traces a figure-8 path ("analemma") in the sky each day. Only an equatorial circular 24-hr satellite stays fixed at a single stationary celestial point!',
    relatedIds: ['c7-sat-09'],
    dimensions: 'conceptual',
    isHighYield: true
  },
  {
    id: 'c7-sat-11',
    name: 'Polar Satellites Characteristics',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'rule',
    latex: 'h_{\\mathrm{polar}} \\approx 500\\text{--}800 \\; \\mathrm{km}, \\quad T_{\\mathrm{polar}} \\approx 100 \\; \\mathrm{min}',
    description: 'Low-altitude satellites orbiting in planes passing over or near Earth’s poles, scanning successive longitudinal strips as Earth rotates beneath.',
    variables: [
      { symbol: 'h_{\\mathrm{polar}}', meaning: 'Low Earth orbit altitude', unit: 'km' },
      { symbol: 'T_{\\mathrm{polar}}', meaning: 'Period of revolution (≈ 100 minutes)', unit: 'minutes' }
    ],
    validity: ['High inclination near 90°'],
    whenToUse: 'Earth resource monitoring, spy reconnaissance, meteorology, vegetation tracking (e.g. IRS, Landsat).',
    examInsight: 'While geostationary satellites monitor fixed regional views from 36,000 km, polar satellites pass close (~700 km) and cover the ENTIRE globe stripe-by-stripe every day as Earth spins underneath!',
    relatedIds: ['c7-sat-09', 'c7-sat-12'],
    dimensions: 'conceptual',
    isHighYield: false
  },
  {
    id: 'c7-sat-12',
    name: 'Near-Earth Orbital Period Benchmark',
    module: 'Earth Satellites',
    moduleId: 7,
    category: 'Earth Satellites',
    type: 'equation',
    latex: 'T_0 = 2\\pi\\sqrt{\\frac{R_E}{g_0}} \\approx 5075 \\; \\mathrm{s} \\approx 84.6 \\; \\mathrm{min} \\approx 1.41 \\; \\mathrm{hr}',
    description: 'Period of a theoretical skimming satellite at Earth’s surface (h = 0), matching the natural oscillation period through Earth.',
    variables: [
      { symbol: 'T_0', meaning: 'Near-Earth orbital period', unit: 's or min' },
      { symbol: 'R_E', meaning: 'Earth radius', unit: 'm' },
      { symbol: 'g_0', meaning: 'Surface gravity', unit: 'm/s²' }
    ],
    validity: ['h = 0 theoretical limit'],
    whenToUse: 'Standard benchmark for ISS (T_ISS ≈ 92 min at 400 km) and planet tunnel oscillations.',
    examInsight: 'The number ~84.6 minutes is universal: it is both the shortest possible circular orbital period around Earth AND the oscillation period of a mass in a tunnel through Earth center!',
    relatedIds: ['c7-sat-06', 'c7-sat-08', 'c7-gv-05'],
    dimensions: '[T] = T',
    isHighYield: true
  },

  // ── MODULE 08: ENERGY OF AN ORBITING SATELLITE ─────────────────────────────
  {
    id: 'c7-se-01',
    name: 'Circular Orbit Kinetic Energy',
    module: 'Energy of an Orbiting Satellite',
    moduleId: 8,
    category: 'Satellite Energy',
    type: 'core',
    latex: 'K = \\frac{1}{2}m v_c^2 = \\frac{GM_E m}{2r} > 0',
    description: 'The positive kinetic energy of a satellite of mass m moving in a circular orbit of radius r.',
    variables: [
      { symbol: 'K', meaning: 'Orbital kinetic energy', unit: 'J' },
      { symbol: 'm', meaning: 'Mass of the satellite', unit: 'kg' },
      { symbol: 'v_c', meaning: 'Circular orbital speed = √(GME/r)', unit: 'm/s' },
      { symbol: 'r', meaning: 'Orbital radius = RE + h', unit: 'm' }
    ],
    validity: ['Circular orbit', 'Positive scalar energy K > 0'],
    whenToUse: 'Computing motion energy of satellites in circular paths.',
    examInsight: 'Notice that K is inversely proportional to r (K ∝ 1/r). A satellite in a HIGHER orbit has LESS kinetic energy than one in a lower orbit.',
    relatedIds: ['c7-se-02', 'c7-se-03', 'c7-sat-04'],
    dimensions: '[K] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-se-02',
    name: 'Circular Orbit Gravitational Potential Energy',
    module: 'Energy of an Orbiting Satellite',
    moduleId: 8,
    category: 'Satellite Energy',
    type: 'core',
    latex: 'U = -\\frac{GM_E m}{r} < 0',
    description: 'The negative potential energy of an orbiting satellite in Earth’s gravitational field (with reference U(∞) = 0).',
    variables: [
      { symbol: 'U', meaning: 'Orbital gravitational potential energy', unit: 'J' },
      { symbol: 'r', meaning: 'Orbital radius = RE + h', unit: 'm' }
    ],
    validity: ['Spherical Earth', 'Reference U(∞) = 0'],
    whenToUse: 'Evaluating configuration energy of orbiting systems.',
    examInsight: 'Comparing with kinetic energy: |U| = 2K. The potential energy magnitude is exactly TWICE the kinetic energy!',
    relatedIds: ['c7-se-01', 'c7-se-03', 'c7-pe-01'],
    dimensions: '[U] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-se-03',
    name: 'Circular Orbit Total Mechanical Energy',
    module: 'Energy of an Orbiting Satellite',
    moduleId: 8,
    category: 'Satellite Energy',
    type: 'core',
    latex: 'E = K + U = \\frac{GM_E m}{2r} - \\frac{GM_E m}{r} = -\\frac{GM_E m}{2r} < 0',
    description: 'The total mechanical energy of a satellite in a circular orbit is strictly negative, signifying a bound gravitational system.',
    variables: [
      { symbol: 'E', meaning: 'Total orbital mechanical energy', unit: 'J' },
      { symbol: 'K', meaning: 'Kinetic energy = +GME m / (2r)', unit: 'J' },
      { symbol: 'U', meaning: 'Potential energy = -GME m / r', unit: 'J' }
    ],
    validity: ['Circular orbit', 'Bound Keplerian state'],
    whenToUse: 'Primary energy formula for closed satellite systems.',
    examInsight: 'NEGATIVE TOTAL ENERGY MEANS BOUND: E < 0 guarantees that the satellite is gravitationally trapped and cannot escape to infinity without added energy.',
    relatedIds: ['c7-se-01', 'c7-se-02', 'c7-se-04'],
    dimensions: '[E] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-se-04',
    name: 'Fundamental Circular Orbit Energy Ratios (Virial)',
    module: 'Energy of an Orbiting Satellite',
    moduleId: 8,
    category: 'Satellite Energy',
    type: 'core',
    latex: 'U = -2K, \\quad E = -K, \\quad E = \\frac{U}{2} \\implies 2K + U = 0',
    description: 'Exact proportional relationships connecting kinetic, potential, and total energy for all circular gravitational orbits.',
    variables: [
      { symbol: 'K', meaning: 'Kinetic energy (positive)', unit: 'J' },
      { symbol: 'U', meaning: 'Potential energy (negative, largest magnitude)', unit: 'J' },
      { symbol: 'E', meaning: 'Total energy (negative, half of U)', unit: 'J' }
    ],
    validity: ['Strictly circular orbits (Virial theorem for 1/r² force)'],
    whenToUse: 'Instant conversion between satellite energies: if K = 10 GJ, then U = -20 GJ and E = -10 GJ!',
    examInsight: 'MEMORIZE THIS TRIAD: If given any ONE of K, U, or E for a circular satellite, you instantly know all three! K = -E = |U|/2. A favorite IISER numerical question.',
    relatedIds: ['c7-se-01', 'c7-se-02', 'c7-se-03'],
    dimensions: '[E] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-se-05',
    name: 'Binding Energy of a Circular Satellite',
    module: 'Energy of an Orbiting Satellite',
    moduleId: 8,
    category: 'Satellite Energy',
    type: 'equation',
    latex: 'E_{\\mathrm{bind}} = -E = +\\frac{GM_E m}{2r} = K',
    description: 'The positive energy required to raise a satellite’s total mechanical energy from its bound state E to zero, allowing escape to infinity.',
    variables: [
      { symbol: 'E_{\\mathrm{bind}}', meaning: 'Binding energy (energy needed to liberate satellite)', unit: 'J' },
      { symbol: 'K', meaning: 'Current orbital kinetic energy', unit: 'J' }
    ],
    validity: ['Circular orbit'],
    whenToUse: 'Calculating energy required to send an orbiting satellite out of Earth orbit into deep space.',
    examInsight: 'Notice that Binding Energy EXACTLY EQUALS Kinetic Energy: E_bind = K! To make a circular satellite escape, you must impart additional kinetic energy equal to its existing kinetic energy (doubling K).',
    relatedIds: ['c7-se-03', 'c7-se-04', 'c7-esc-06'],
    dimensions: '[E] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-se-06',
    name: 'Energy Difference to Raise Circular Orbit (r₁ → r₂)',
    module: 'Energy of an Orbiting Satellite',
    moduleId: 8,
    category: 'Satellite Energy',
    type: 'equation',
    latex: '\\Delta E = E_2 - E_1 = \\frac{GM_E m}{2} \\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right) > 0 \\quad \\text{for } r_2 > r_1',
    description: 'The net mechanical energy that must be supplied to transfer a satellite from a lower circular orbit r1 to a higher circular orbit r2.',
    variables: [
      { symbol: '\\Delta E', meaning: 'Net mechanical energy added to orbit', unit: 'J' },
      { symbol: 'r_1, r_2', meaning: 'Initial and final circular orbit radii (r2 > r1)', unit: 'm' }
    ],
    validity: ['Two circular orbits r1 and r2 around the same central mass'],
    whenToUse: 'Hohmann transfer energy accounting and orbit boosting.',
    examInsight: 'COUNTER-INTUITIVE MASTER TRAP: In a higher orbit, speed is SLOWER, yet total energy is GREATER (less negative)! Where did the supplied rocket energy go? It went into increasing potential energy: ΔU = +2 ΔE, while kinetic energy actually dropped by ΔK = -ΔE!',
    relatedIds: ['c7-se-03', 'c7-se-07'],
    dimensions: '[ΔE] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-se-07',
    name: 'Specific Orbital Energy (Energy per Unit Mass)',
    module: 'Energy of an Orbiting Satellite',
    moduleId: 8,
    category: 'Satellite Energy',
    type: 'equation',
    latex: '\\varepsilon = \\frac{E}{m} = -\\frac{GM_E}{2r} \\quad \\text{(Circular)}, \\quad \\varepsilon = -\\frac{GM_E}{2a} \\quad \\text{(Elliptical)}',
    description: 'Mechanical energy normalized per kilogram of satellite mass, independent of payload weight.',
    variables: [
      { symbol: '\\varepsilon', meaning: 'Specific orbital energy', unit: 'J/kg = m²/s²' },
      { symbol: 'a', meaning: 'Semimajor axis', unit: 'm' }
    ],
    validity: ['Keplerian orbit around spherical central mass'],
    whenToUse: 'Astrodynamics trajectory planning independent of spacecraft mass.',
    examInsight: 'Two satellites in the exact same orbit (e.g. 50 kg CubeSat and 10,000 kg Hubble) share the EXACT SAME specific energy ε, same speed, and same period!',
    relatedIds: ['c7-se-03', 'c7-se-08'],
    dimensions: '[ε] = L² T⁻²',
    isHighYield: false
  },
  {
    id: 'c7-se-08',
    name: 'Total Mechanical Energy of an Elliptical Orbit',
    module: 'Energy of an Orbiting Satellite',
    moduleId: 8,
    category: 'Satellite Energy',
    type: 'theorem',
    latex: 'E = -\\frac{GM_E m}{2a}',
    description: 'The total mechanical energy of an elliptical orbit depends solely on the semimajor axis a, exactly matching a circular orbit of radius r = a.',
    variables: [
      { symbol: 'E', meaning: 'Total orbital energy', unit: 'J' },
      { symbol: 'a', meaning: 'Semimajor axis of the ellipse', unit: 'm' }
    ],
    validity: ['Keplerian elliptical orbit', 'Test mass m << ME'],
    whenToUse: 'Energy conservation along elliptical orbits.',
    examInsight: 'All orbits with the SAME semimajor axis a have the EXACT SAME total energy E, whether circular (e = 0) or extremely eccentric (e = 0.9)!',
    relatedIds: ['c7-se-03', 'c7-se-09', 'c7-kep-02'],
    dimensions: '[E] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-se-09',
    name: 'Vis-Viva Equation (Orbital Speed at Any Point)',
    module: 'Energy of an Orbiting Satellite',
    moduleId: 8,
    category: 'Satellite Energy',
    type: 'core',
    latex: 'v^2 = GM_E \\left(\\frac{2}{r} - \\frac{1}{a}\\right)',
    description: 'The fundamental vis-viva equation connecting instantaneous orbital speed v at distance r to semimajor axis a for any Keplerian trajectory.',
    variables: [
      { symbol: 'v', meaning: 'Instantaneous orbital speed at distance r', unit: 'm/s' },
      { symbol: 'r', meaning: 'Instantaneous distance from Earth center', unit: 'm' },
      { symbol: 'a', meaning: 'Semimajor axis (a > 0 for ellipse; a = r for circle; a = ∞ for parabola)', unit: 'm' }
    ],
    validity: ['Any Keplerian orbit (circular, elliptical, parabolic, hyperbolic)'],
    whenToUse: 'Finding speed at any point in an elliptical orbit when r and a are known.',
    examInsight: 'BEAUTIFUL UNIFICATION: For a circular orbit (a = r): v² = GM(2/r - 1/r) = GM/r => v = √(GM/r). For a parabolic escape orbit (a = ∞): v² = GM(2/r - 0) = 2GM/r => v = √(2GM/r) = v_e! Vis-viva unites them all.',
    relatedIds: ['c7-se-08', 'c7-sat-04', 'c7-esc-01'],
    dimensions: '[v²] = L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c7-se-10',
    name: 'Atmospheric Drag Orbital Paradox (Self-Acceleration)',
    module: 'Energy of an Orbiting Satellite',
    moduleId: 8,
    category: 'Satellite Energy',
    type: 'rule',
    latex: 'F_{\\mathrm{drag}} \\implies \\Delta E < 0 \\implies r \\downarrow \\implies v_c = \\sqrt{\\frac{GM_E}{r}} \\uparrow',
    description: 'When atmospheric friction robs a satellite of mechanical energy, it spirals downward into a lower orbit where its orbital speed actually INCREASES.',
    variables: [
      { symbol: 'F_{\\mathrm{drag}}', meaning: 'Atmospheric friction opposing velocity', unit: 'N' },
      { symbol: '\\Delta E', meaning: 'Decrease in total energy (more negative)', unit: 'J' },
      { symbol: 'r', meaning: 'Orbital radius decreasing toward Earth', unit: 'm' }
    ],
    validity: ['Decaying low-Earth orbits experiencing residual atmospheric drag'],
    whenToUse: 'Explaining satellite orbital decay paradox in conceptual exam questions.',
    examInsight: 'THE SATELLITE PARADOX: Friction slows the satellite, causing it to fall closer to Earth. But as r shrinks, potential energy drops twice as fast as the energy lost to friction, forcing kinetic energy to RISE! The satellite speeds up as it spirals to its demise.',
    relatedIds: ['c7-se-04', 'c7-sat-04'],
    dimensions: 'conceptual',
    isHighYield: true
  }
];

// ── REFERENCE TABLES ──────────────────────────────────────────────────────────

export const KEPLER_LAWS_TABLE: KeplerTableItem[] = [
  {
    law: 'First Law',
    name: 'Law of Orbits',
    statement: 'Planets move in elliptical orbits with the Sun at one focus.',
    mathematicalForm: 'r(\\theta) = a(1 - e^2) / (1 + e\\cos\\theta), \\; 0 \\le e < 1',
    applicability: 'All bound two-body systems under inverse-square gravity',
    commonPitfall: 'Sun is at a focus, NOT at the geometric center of the ellipse.'
  },
  {
    law: 'Second Law',
    name: 'Law of Areas',
    statement: 'The line joining a planet to the Sun sweeps out equal areas in equal times.',
    mathematicalForm: 'dA/dt = L / (2m) = \\text{constant}',
    applicability: 'Any central force field where torque τ = r × F = 0',
    commonPitfall: 'Equal areas do not mean equal arc lengths! Speed is greatest at perihelion.'
  },
  {
    law: 'Third Law',
    name: 'Law of Periods',
    statement: 'The square of orbital period is proportional to the cube of semimajor axis.',
    mathematicalForm: 'T^2 = (4\\pi^2 / GM) a^3 \\implies T^2 \\propto a^3',
    applicability: 'Bodies orbiting the same dominant central mass M',
    commonPitfall: 'Must use semimajor axis a = (rp + ra)/2, NEVER instantaneous radius r.'
  }
];

export const GRAVITATIONAL_QUANTITIES_TABLE: GravitationalQuantityItem[] = [
  {
    quantity: 'Gravitational Force',
    symbol: 'F⃗',
    formula: 'F = G m_1 m_2 / r^2',
    siUnit: 'N (Newton) = kg·m/s²',
    dimensions: 'M L T⁻²',
    nature: 'Attractive Vector (along line of centers)',
    definitionNote: 'Central inverse-square interaction obeying Newton third law.'
  },
  {
    quantity: 'Gravitational Constant',
    symbol: 'G',
    formula: 'G = F r² / (m_1 m_2)',
    siUnit: 'N·m²/kg² = m³·kg⁻¹·s⁻²',
    dimensions: 'M⁻¹ L³ T⁻²',
    nature: 'Universal Scalar Constant',
    definitionNote: 'Experimentally measured (CODATA 6.67430 × 10⁻¹¹), NOT exact defined.'
  },
  {
    quantity: 'Gravitational Field',
    symbol: 'g⃗',
    formula: 'g⃗ = F⃗/m = -(GM/r²) r̂',
    siUnit: 'N/kg = m/s²',
    dimensions: 'L T⁻²',
    nature: 'Inward Vector Field',
    definitionNote: 'Force per unit test mass; equals local free-fall acceleration.'
  },
  {
    quantity: 'Surface Gravity',
    symbol: 'g₀',
    formula: 'g_0 = GM_E / R_E²',
    siUnit: 'm/s²',
    dimensions: 'L T⁻²',
    nature: 'Local Acceleration Vector',
    definitionNote: 'Standard acceleration at Earth surface (≈ 9.8 m/s²).'
  },
  {
    quantity: 'Gravitational Potential',
    symbol: 'V',
    formula: 'V = -GM / r',
    siUnit: 'J/kg = m²/s²',
    dimensions: 'L² T⁻²',
    nature: 'Scalar Field (Negative)',
    definitionNote: 'Potential energy per unit mass; zero at infinity reference.'
  },
  {
    quantity: 'Potential Energy',
    symbol: 'U',
    formula: 'U = -GMm / r',
    siUnit: 'J (Joule) = kg·m²/s²',
    dimensions: 'M L² T⁻²',
    nature: 'System Scalar (Negative)',
    definitionNote: 'Work to assemble configuration from infinity without kinetic energy.'
  },
  {
    quantity: 'Circular Orbital Speed',
    symbol: 'v_c',
    formula: 'v_c = \\sqrt{GM/r}',
    siUnit: 'm/s',
    dimensions: 'L T⁻¹',
    nature: 'Tangential Speed Magnitude',
    definitionNote: 'Speed where gravity equals required centripetal acceleration.'
  },
  {
    quantity: 'Escape Speed',
    symbol: 'v_e',
    formula: 'v_e = \\sqrt{2GM/r} = \\sqrt{2} v_c',
    siUnit: 'm/s',
    dimensions: 'L T⁻¹',
    nature: 'Scalar Speed Threshold',
    definitionNote: 'Minimum speed to reach infinity with zero residual energy (E = 0).'
  }
];

export const GRAVITY_LOCATIONS_TABLE: GravityLocationItem[] = [
  {
    location: 'Deep Space (Infinity)',
    distance: 'r → ∞',
    fieldFormula: 'g → 0',
    potentialFormula: 'V → 0',
    magnitudeRelativeToG0: '0.00',
    modelAssumptions: 'Standard zero potential reference at infinite separation.'
  },
  {
    location: 'Orbit Altitude h = 2RE',
    distance: 'r = 3 RE',
    fieldFormula: 'g = g_0 / 9',
    potentialFormula: 'V = V_{\\mathrm{surf}} / 3',
    magnitudeRelativeToG0: '0.11 g₀',
    modelAssumptions: 'Inverse-square law outside spherical Earth.'
  },
  {
    location: 'Orbit Altitude h = RE',
    distance: 'r = 2 RE',
    fieldFormula: 'g = g_0 / 4',
    potentialFormula: 'V = V_{\\mathrm{surf}} / 2',
    magnitudeRelativeToG0: '0.25 g₀',
    modelAssumptions: 'Distance from center is 2RE, yielding (1/2)² = 1/4.'
  },
  {
    location: 'Earth Surface',
    distance: 'r = RE (d = 0)',
    fieldFormula: 'g = g_0 = GM_E / R_E^2',
    potentialFormula: 'V = -GM_E / R_E',
    magnitudeRelativeToG0: '1.00 g₀',
    modelAssumptions: 'Spherical non-rotating Earth surface benchmark.'
  },
  {
    location: 'Half-Depth Inside Earth',
    distance: 'r = RE / 2 (d = RE/2)',
    fieldFormula: 'g = g_0 / 2',
    potentialFormula: 'V = -1.375 GM_E / R_E',
    magnitudeRelativeToG0: '0.50 g₀',
    modelAssumptions: 'Linear depth law assuming UNIFORM DENSITY throughout.'
  },
  {
    location: 'Center of Earth',
    distance: 'r = 0 (d = RE)',
    fieldFormula: 'g = 0 \\; \\mathrm{m/s^2}',
    potentialFormula: 'V = -1.5 GM_E / R_E',
    magnitudeRelativeToG0: '0.00 g₀',
    modelAssumptions: 'Symmetric cancellation of all surrounding mass; deepest potential.'
  }
];

export const SATELLITE_ENERGY_TABLE: SatelliteEnergyItem[] = [
  {
    energyType: 'Orbital Kinetic Energy',
    symbol: 'K',
    circularFormula: 'K = +\\frac{GMm}{2r}',
    sign: 'Strictly Positive (> 0)',
    scalingWithRadius: 'Decreases as 1/r (higher orbits are slower)',
    relationshipToTotal: 'K = -E = \\frac{1}{2}|U|'
  },
  {
    energyType: 'Gravitational Potential Energy',
    symbol: 'U',
    circularFormula: 'U = -\\frac{GMm}{r}',
    sign: 'Strictly Negative (< 0)',
    scalingWithRadius: 'Increases (becomes less negative) as -1/r',
    relationshipToTotal: 'U = -2K = 2E'
  },
  {
    energyType: 'Total Mechanical Energy',
    symbol: 'E',
    circularFormula: 'E = -\\frac{GMm}{2r}',
    sign: 'Strictly Negative (< 0 for bound orbit)',
    scalingWithRadius: 'Increases (becomes less negative) as -1/(2r)',
    relationshipToTotal: 'E = -K = \\frac{1}{2}U'
  },
  {
    energyType: 'Binding Energy',
    symbol: 'E_bind',
    circularFormula: 'E_{\\mathrm{bind}} = +\\frac{GMm}{2r}',
    sign: 'Strictly Positive (> 0)',
    scalingWithRadius: 'Decreases as 1/r (easier to liberate high satellites)',
    relationshipToTotal: 'E_{\\mathrm{bind}} = -E = K'
  }
];

// ── 18 CRITICAL IISER IAT EXAM INSIGHTS & TRAPS ─────────────────────────────

export const EXAM_INSIGHTS = [
  {
    id: 'trap-1',
    title: 'G is Universal & Measured; g is Local Acceleration',
    tag: 'Fundamental Constants',
    content: 'G (6.67430 × 10⁻¹¹ N·m²/kg²) is an experimentally measured universal constant that never changes anywhere in the universe. In contrast, g is local acceleration due to gravity that varies with planetary mass, radius, altitude, depth, and latitude.'
  },
  {
    id: 'trap-2',
    title: 'Always Measure r from the CENTER of Earth, NOT the Surface',
    tag: 'Orbital Distance',
    content: 'The most frequent algebraic mistake in gravitation is plugging altitude h directly into GM/r or Kepler’s law. The distance r is r = RE + h! If a satellite is at altitude h = RE, then r = 2RE, so gravity drops to g0/4, not g0/2.'
  },
  {
    id: 'trap-3',
    title: 'Linear Depth Formula STRICTLY Assumes Uniform Density',
    tag: 'Depth Variation',
    content: 'The formula g_d = g0(1 - d/RE) is mathematically exact ONLY for a sphere of uniform density. In the real Earth, the dense iron-nickel core causes g to actually rise slightly to ~10.7 m/s² at the core-mantle boundary before dropping to zero at the center.'
  },
  {
    id: 'trap-4',
    title: 'The Small-Height Formula (1 - 2h/RE) Fails Catastrophically at Large h',
    tag: 'Approximations',
    content: 'The linear approximation gh ≈ g0(1 - 2h/RE) is valid only for h << RE (h < 50 km). If applied at h = RE, it predicts gh = -g0, which is physically absurd! Always use the exact formula g0 (RE / (RE + h))² for large altitudes.'
  },
  {
    id: 'trap-5',
    title: 'Zero Field Does NOT Mean Zero Gravitational Potential',
    tag: 'Field vs Potential',
    content: 'At the center of Earth (and inside a hollow shell), the gravitational field is exactly ZERO (g = 0). However, the potential is deeply NEGATIVE: V(0) = -1.5 GM/R. Field is the derivative (slope) of potential; zero slope means constant potential, not zero potential!'
  },
  {
    id: 'trap-6',
    title: 'Higher Orbits Move Slower, yet Possess GREATER Total Energy',
    tag: 'Satellite Paradox',
    content: 'Circular speed vc = √(GM/r) decreases with radius. However, total mechanical energy E = -GMm/(2r) becomes LESS NEGATIVE (increases). Raising an orbit requires positive work: potential energy increases by twice the amount that kinetic energy decreases!'
  },
  {
    id: 'trap-7',
    title: 'Escape Speed is Exactly √2 Times Circular Orbital Speed',
    tag: 'Speed Relationships',
    content: 'At any given radius r, ve = √(2GM/r) and vc = √(GM/r), so ve = √2 vc ≈ 1.414 vc. To make a circular satellite escape from orbit, you must increase its speed by 41.4% (which doubles its kinetic energy).'
  },
  {
    id: 'trap-8',
    title: 'Apparent Weightlessness is Free Fall, NOT Zero Gravity',
    tag: 'Orbital Physics',
    content: 'Astronauts on the ISS feel weightless because the station and their bodies fall around Earth at the identical acceleration. Gravity at the ISS altitude (~400 km) is still ~8.7 m/s² (about 89% of ground gravity). Normal force is zero, not gravity!'
  },
  {
    id: 'trap-9',
    title: 'Geostationary vs Geosynchronous: Strict Equatorial Requirement',
    tag: 'Satellite Types',
    content: 'Both have a period of 1 sidereal day (~24 hr). But a geostationary satellite MUST be in the EQUATORIAL plane moving West-to-East in a circular orbit to remain stationary over one point. An inclined 24-hr satellite is geosynchronous, not geostationary.'
  },
  {
    id: 'trap-10',
    title: 'Kepler’s Third Law Uses Semimajor Axis a, NEVER Instantaneous r',
    tag: 'Keplerian Mechanics',
    content: 'For an elliptical orbit, T² ∝ a³, where a = (rp + ra)/2. Substituting the instantaneous distance r at perihelion or aphelion will produce completely erroneous periods.'
  },
  {
    id: 'trap-11',
    title: 'Super-Escape Launch: Residual Speed is NOT (v₀ - v_e)',
    tag: 'Escape Energy',
    content: 'If launched at v0 = 2ve, the residual speed at infinity is v_inf = √(v0² - ve²) = √(4ve² - ve²) = √(3) ve ≈ 1.732 ve, NOT ve! Energy subtracts quadratically, not linearly.'
  },
  {
    id: 'trap-12',
    title: 'Atmospheric Drag Causes Satellites to SPEED UP as They Decay',
    tag: 'Orbital Decay',
    content: 'As friction robs mechanical energy (E becomes more negative), the orbit shrinks (r drops). Because circular speed is vc = √(GM/r), shrinking radius forces the satellite to move FASTER as it spirals downward into the atmosphere!'
  }
];

// ── 15 SCIENTIFIC BENCHMARK TEST CASES (TESTS A THROUGH O) ───────────────────

export interface TestCase {
  id: string;
  name: string;
  category: string;
  inputs: Record<string, string>;
  expectedFormula: string;
  expectedResult: string;
  scientificCheck: string;
}

export const VERIFIED_TEST_CASES: TestCase[] = [
  {
    id: 'test-a',
    name: 'Test A — Universal Gravitational Force',
    category: 'Universal Gravitation',
    inputs: { 'Mass m1': '2.0 kg', 'Mass m2': '3.0 kg', 'Separation r': '2.0 m', 'Constant G': '6.67430 × 10⁻¹¹' },
    expectedFormula: 'F = G m1 m2 / r²',
    expectedResult: 'F ≈ 1.001145 × 10⁻¹⁰ N',
    scientificCheck: 'F = 6.67430e-11 * 6 / 4 = 1.001145e-10 N. Exact inverse-square calculation verified.'
  },
  {
    id: 'test-b',
    name: 'Test B — Consistent Surface Gravity Earth Model',
    category: 'Surface Gravity',
    inputs: { 'Radius RE': '6.4 × 10⁶ m', 'Surface gravity g0': '10.0 m/s²' },
    expectedFormula: 'GM_E = g0 * RE²',
    expectedResult: 'GM_E = 4.096 × 10¹⁴ m³/s²',
    scientificCheck: '10.0 * (6.4e6)² = 4.096e14 m³/s². Self-consistent parameters established.'
  },
  {
    id: 'test-c',
    name: 'Test C — Gravity at Altitude h = RE',
    category: 'Gravity Height',
    inputs: { 'Altitude h': 'RE (6.4 × 10⁶ m)', 'Surface g0': '10.0 m/s²' },
    expectedFormula: 'gh = g0 (RE / (RE + h))² = g0 / 4',
    expectedResult: 'gh = 2.5 m/s²',
    scientificCheck: 'gh = 10.0 * (1 / 2)² = 2.5 m/s². At distance 2RE, gravity drops to 1/4th.'
  },
  {
    id: 'test-d',
    name: 'Test D — Gravity at Half-Depth d = RE/2',
    category: 'Gravity Depth',
    inputs: { 'Depth d': 'RE / 2', 'Surface g0': '10.0 m/s²' },
    expectedFormula: 'gd = g0 (1 - d/RE) = g0 / 2',
    expectedResult: 'gd = 5.0 m/s²',
    scientificCheck: 'gd = 10.0 * (1 - 0.5) = 5.0 m/s². Linear uniform-density model verified.'
  },
  {
    id: 'test-e',
    name: 'Test E — Gravitational Field at Earth Center',
    category: 'Gravity Depth',
    inputs: { 'Distance from center r': '0 m (d = RE)' },
    expectedFormula: 'g(0) = g0 (0 / RE)',
    expectedResult: 'g(0) = 0.0 m/s²',
    scientificCheck: 'Symmetric cancellation: net field at center vanishes identically.'
  },
  {
    id: 'test-f',
    name: 'Test F — Potential Energy Increase to r = 2RE',
    category: 'Potential Energy',
    inputs: { 'Test mass m': '2.0 kg', 'r1': 'RE = 6.4 × 10⁶ m', 'r2': '2 RE = 1.28 × 10⁷ m', 'GM_E': '4.096 × 10¹⁴' },
    expectedFormula: 'ΔU = GMm (1/r1 - 1/r2)',
    expectedResult: 'ΔU = +6.4 × 10⁷ J',
    scientificCheck: 'ΔU = 4.096e14 * 2 * (1/6.4e6 - 1/12.8e6) = 8.192e14 * (1/1.28e7) = 6.4e7 J. Positive change.'
  },
  {
    id: 'test-g',
    name: 'Test G — Surface Escape Speed (Test B Model)',
    category: 'Escape Speed',
    inputs: { 'Surface g0': '10.0 m/s²', 'Radius RE': '6.4 × 10⁶ m' },
    expectedFormula: 've = √(2 g0 RE)',
    expectedResult: 've ≈ 11.314 km/s',
    scientificCheck: 've = √(2 * 10 * 6.4e6) = √128000000 = 11313.7 m/s ≈ 11.314 km/s.'
  },
  {
    id: 'test-h',
    name: 'Test H — Circular Orbital Speed at r = 2RE',
    category: 'Earth Satellites',
    inputs: { 'Radius r': '2 RE = 1.28 × 10⁷ m', 'GM_E': '4.096 × 10¹⁴' },
    expectedFormula: 'vc = √(GM_E / r)',
    expectedResult: 'vc ≈ 5656.854 m/s',
    scientificCheck: 'vc = √(4.096e14 / 1.28e7) = √32000000 = 5656.854 m/s.'
  },
  {
    id: 'test-i',
    name: 'Test I — Escape Speed from Orbit Radius r = 2RE',
    category: 'Escape Speed',
    inputs: { 'Radius r': '2 RE = 1.28 × 10⁷ m', 'GM_E': '4.096 × 10¹⁴' },
    expectedFormula: 've = √(2GM_E / r) = √2 vc',
    expectedResult: 've = 8000.0 m/s',
    scientificCheck: 've = √(2 * 4.096e14 / 1.28e7) = √64000000 = 8000.0 m/s. Exactly √2 * 5656.854.'
  },
  {
    id: 'test-j',
    name: 'Test J — Circular Orbital Period at r = 2RE',
    category: 'Earth Satellites',
    inputs: { 'Radius r': '2 RE = 1.28 × 10⁷ m', 'vc': '5656.854 m/s' },
    expectedFormula: 'T = 2π r / vc',
    expectedResult: 'T ≈ 14217.23 s (≈ 3.95 hr)',
    scientificCheck: 'T = 2 * π * 1.28e7 / 5656.854 = 80424771.9 / 5656.854 = 14217.23 s.'
  },
  {
    id: 'test-k',
    name: 'Test K — Kepler’s Third Law Period Scaling',
    category: "Kepler's Laws",
    inputs: { 'Semimajor axis ratio a2/a1': '4.0' },
    expectedFormula: 'T2 / T1 = (a2 / a1)^(3/2)',
    expectedResult: 'T2 = 8.0 × T1',
    scientificCheck: '4^(3/2) = (√4)³ = 2³ = 8.0. Verified 8-fold period increase.'
  },
  {
    id: 'test-l',
    name: 'Test L — Satellite Energies in Circular Orbit',
    category: 'Satellite Energy',
    inputs: { 'Mass m': '1000 kg', 'Radius r': '2 RE = 1.28 × 10⁷ m', 'GM_E': '4.096 × 10¹⁴' },
    expectedFormula: 'K = GMm/(2r), U = -GMm/r, E = -GMm/(2r)',
    expectedResult: 'K = 1.6 × 10¹⁰ J, U = -3.2 × 10¹⁰ J, E = -1.6 × 10¹⁰ J',
    scientificCheck: 'K = 1.6e10 J; U = -3.2e10 J; E = -1.6e10 J. U = -2K and E = -K verified.'
  },
  {
    id: 'test-m',
    name: 'Test M — Higher Circular Orbit Transfer Comparison',
    category: 'Satellite Energy',
    inputs: { 'Initial r1': 'RE', 'Final r2': '2 RE', 'Satellite mass m': '1000 kg' },
    expectedFormula: 'ΔE = 0.5 GMm (1/r1 - 1/r2)',
    expectedResult: 'ΔK < 0 (slower), ΔU > 0, ΔE = +1.6 × 10¹⁰ J (higher energy)',
    scientificCheck: 'Speed drops from 8000 to 5657 m/s, but total energy increases from -3.2e10 to -1.6e10 J.'
  },
  {
    id: 'test-n',
    name: 'Test N — Geostationary Orbital Radius and Altitude',
    category: 'Earth Satellites',
    inputs: { 'GM_E': '3.986004418 × 10¹⁴ m³/s²', 'Sidereal day T': '86164.09 s', 'Equatorial RE': '6378.137 km' },
    expectedFormula: 'r_geo = (GM T² / 4π²)^(1/3), h_geo = r_geo - RE',
    expectedResult: 'r_geo ≈ 42164.17 km, h_geo ≈ 35786.03 km',
    scientificCheck: 'Exact match with NASA and IAU geostationary orbit parameters.'
  },
  {
    id: 'test-o',
    name: 'Test O — Edge Cases & Guards (Division by Zero & Boundary Values)',
    category: 'Edge Cases',
    inputs: { 'Zero mass': 'M = 0', 'Zero radius': 'r = 0', 'Escape threshold': 'v0 = ve' },
    expectedFormula: 'Safe fallbacks, division by zero prevented, E = 0 boundary',
    expectedResult: 'F = 0 N, V = 0 J/kg, v_inf = 0 m/s',
    scientificCheck: 'Protected numerical math preventing NaN, undefined values, and negative square roots.'
  }
];
