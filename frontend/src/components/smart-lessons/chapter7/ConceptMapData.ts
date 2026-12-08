/**
 * IISER SmartPrep — Chapter 07 Gravitation
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 9 Core Syllabus Modules covering:
 * 1. Kepler's laws (Law of Orbits, Law of Areas, Law of Periods T² ∝ a³)
 * 2. Universal law of gravitation (F = G m₁m₂/r², vector form, shell theorems)
 * 3. The gravitational constant (G ≈ 6.674 × 10⁻¹¹ N·m²/kg², Cavendish balance)
 * 4. Acceleration due to gravity of the earth (g = GM/R² = 4/3 π G ρ R)
 * 5. Acceleration due to gravity below and above the surface of earth (g(h) vs g(d), latitude effect)
 * 6. Gravitational potential energy (U(r) = -GMm/r, work to elevate mass, potential V)
 * 7. Escape speed (v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s, atmospheric retention)
 * 8. Earth satellites (Orbital speed v_o = √(GM/r), period T, geostationary & polar satellites)
 * 9. Energy of an orbiting satellite (K = GMm/(2r), U = -GMm/r, E = -GMm/(2r), triad K = -E = ½|U|)
 * 
 * High-yield formulas, physical derivations, exam traps, active recall, and micro-numericals.
 */

/* ── Type Definitions ─────────────────────────────────────────────────────── */

export type Difficulty = 'foundation' | 'application' | 'challenge';

export interface RecallItem {
  id: string;
  question: string;
  answer: string;
  explanation?: string;
  difficulty: Difficulty;
  conceptId?: string;
}

export interface NumericalExample {
  id: string;
  moduleId: string;
  title: string;
  question: string;
  formula?: string;
  steps: string[];
  answer: string;
  insight: string;
}

export interface ExamTrapItem {
  id: number;
  misconception: string;
  correction: string;
  example?: string;
  reason: string;
}

export interface MasterFormulaItem {
  name: string;
  formulaLatex: string;
  condition: string;
  notes: string;
  category: 'Kepler & Universal Gravity' | 'Gravitational Field & Variation' | 'Potential Energy & Escape Speed' | 'Satellite Dynamics & Energy';
}

export interface MicroDetail {
  keyIdea: string;
  formula?: string;
  formulaLabel?: string;
  example?: string;
  examTrap?: string;
  recallQuestion: string;
  recallAnswer: string;
  isHighYield?: boolean;
  specialType?:
    | 'kepler_laws'
    | 'universal_gravitation'
    | 'earth_gravity_profile'
    | 'potential_well'
    | 'escape_speed'
    | 'satellite_triad'
    | 'interactive_gravity'
    | 'interactive_satellite';
}

export interface ConceptChildBranch {
  id: string;
  name: string;
  symbol?: string;
  formulaLatex?: string;
  baseUnitExpression?: string;
  memoryCue: string;
  hasTrap?: boolean;
  trapNote?: string;
}

export interface ConceptSubNode {
  id: string;
  code: string;
  title: string;
  shortCue: string;
  hasFormula: boolean;
  hasTrap: boolean;
  detail: MicroDetail;
  children?: ConceptChildBranch[];
}

export interface ConceptModuleData {
  id: string;
  moduleIndex: number;
  moduleNumber: number;
  streamId: 'stream_a' | 'stream_b';
  title: string;
  shortTitle: string;
  conceptCue: string;
  color: 'cyan' | 'amber' | 'emerald' | 'violet' | 'rose';
  iconName: string;
  outgoingProposition?: {
    targetModuleId: string;
    label: string;
    description: string;
  };
  concepts: ConceptSubNode[];
}

export interface StreamData {
  id: 'stream_a' | 'stream_b';
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  pedagogicalRole: string;
  moduleIds: string[];
}

export interface CrossConceptLink {
  id: string;
  sourceId: string;
  targetId: string;
  sourceModuleId: string;
  targetModuleId: string;
  label: string;
  relationship: string;
  significance: string;
}

export interface MicroChallengeItem {
  id: number;
  title: string;
  topic: string;
  prompt: string;
  hint: string;
  solution: string;
  conceptRef: string;
}

/* ── Two Learning Streams ─────────────────────────────────────────────────── */

export const STREAM_A: StreamData = {
  id: 'stream_a',
  title: 'Planetary Laws, Universal Gravitation & Gravitational Field',
  subtitle: 'From Empirical Kepler Orbits to Radial Acceleration Profiles',
  description:
    'Establishes Kepler’s three empirical laws of planetary motion, Newton’s universal inverse-square law, Cavendish’s G measurement, surface gravity g = GM/R², and exact altitude/depth variations.',
  accentColor: '#38BDF8',
  pedagogicalRole: 'Foundational Field & Planetary Mechanics',
  moduleIds: ['m1', 'm2', 'm3', 'm4', 'm5']
};

export const STREAM_B: StreamData = {
  id: 'stream_b',
  title: 'Gravitational Potential, Escape Velocity & Orbital Mechanics',
  subtitle: 'Energy Wells, Bound States, Escape Thresholds & Satellites',
  description:
    'Explores universal potential energy U = -GMm/r, ballistic escape speed v_e = √(2gR), circular satellite orbital velocity v_o = √(GM/r), geostationary synchronization, and the orbital energy triad.',
  accentColor: '#A78BFA',
  pedagogicalRole: 'Orbital Energetics & Satellite Dynamics',
  moduleIds: ['m6', 'm7', 'm8', 'm9']
};

/* ── 9 Core Syllabus Modules ──────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Kepler's Laws of Planetary Motion ───────────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: "Kepler's Laws of Planetary Motion",
    shortTitle: "Kepler's Laws",
    conceptCue: 'Elliptical orbits with Sun at focus, areal velocity conservation dA/dt = L/(2m), and harmonic law T² ∝ a³.',
    color: 'amber',
    iconName: 'Compass',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'explained by',
      description: 'Newton deduced the universal inverse-square force law from Kepler’s third law.'
    },
    concepts: [
      {
        id: 'c1_1',
        code: '7.1.1',
        title: "First Law: Law of Orbits (Ellipses)",
        shortCue: 'All planets move in ellipses with Sun at one focus',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'All planets orbit the Sun in elliptical trajectories, with the Sun situated at one of the two foci. The geometry of an ellipse is characterized by semi-major axis a, semi-minor axis b, and eccentricity e = √(1 - b²/a²). The distance to the Sun varies from perihelion r_p = a(1 - e) to aphelion r_a = a(1 + e).',
          formula: 'r_p = a(1 - e), \\quad r_a = a(1 + e) \\implies a = \\frac{r_p + r_a}{2}',
          formulaLabel: 'Perihelion, Aphelion and Semi-Major Axis',
          example: "Earth's orbit has a very low eccentricity e ≈ 0.0167, making it nearly circular, while comets often have highly eccentric orbits with e > 0.8.",
          examTrap:
            'The Sun is NOT at the geometric center of the ellipse! It is at one of the focal points. The distance from the center to the focus is ae.',
          recallQuestion: 'What is the sum of the perihelion distance and aphelion distance equal to?',
          recallAnswer: 'Twice the semi-major axis (r_p + r_a = 2a).',
          isHighYield: true,
          specialType: 'kepler_laws'
        },
        children: [
          {
            id: 'c1_1_a',
            name: 'Perihelion Distance',
            symbol: 'r_p = a(1 - e)',
            formulaLatex: 'r_p = a(1 - e)',
            memoryCue: 'Point of closest approach to the Sun; maximum orbital speed.'
          },
          {
            id: 'c1_1_b',
            name: 'Aphelion Distance',
            symbol: 'r_a = a(1 + e)',
            formulaLatex: 'r_a = a(1 + e)',
            memoryCue: 'Point of furthest separation from the Sun; minimum orbital speed.'
          }
        ]
      },
      {
        id: 'c1_2',
        code: '7.1.2',
        title: "Second Law: Law of Areas (Areal Velocity)",
        shortCue: 'dA/dt = L / (2m) = Constant',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A line joining a planet to the Sun sweeps out equal areas in equal intervals of time. Mathematically, areal velocity dA/dt = ½ |r × v| = L / (2m) is strictly constant because gravity is a central force that exerts ZERO torque about the Sun (τ = r × F = 0).',
          formula: '\\frac{dA}{dt} = \\frac{1}{2}|\\vec{r} \\times \\vec{v}| = \\frac{L}{2m} = \\text{constant} \\iff r_p v_p = r_a v_a',
          formulaLabel: 'Areal Velocity & Conservation of Angular Momentum',
          example: 'Because L is conserved: r_p · v_p = r_a · v_a. Since r_p < r_a, the planet moves fastest at perihelion (winter in Northern hemisphere) and slowest at aphelion.',
          examTrap:
            'Kepler’s second law is a direct consequence of Conservation of Angular Momentum (central force property), NOT conservation of energy! It holds for ANY central force field, even if not inverse-square.',
          recallQuestion: 'Why is the areal velocity of an orbiting planet constant?',
          recallAnswer: 'Because gravitational force is a central force (directed along r), exerting zero torque about the Sun (τ = 0), so angular momentum L is conserved.',
          isHighYield: true
        }
      },
      {
        id: 'c1_3',
        code: '7.1.3',
        title: "Third Law: Law of Periods (Harmonic Law)",
        shortCue: 'T² ∝ a³ (T² = 4π²a³ / GM)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The square of the orbital period T of a planet is directly proportional to the cube of the semi-major axis a of its elliptical orbit: T² = (4π² / GM) a³. For planets orbiting the Sun, the ratio T² / a³ is identical for all planets.',
          formula: 'T^2 = \\left( \\frac{4\\pi^2}{GM} \\right) a^3 \\iff \\frac{T_1^2}{T_2^2} = \\frac{a_1^3}{a_2^3}',
          formulaLabel: "Kepler's Third Law (Newton's Generalized Form)",
          example: 'If a planet’s distance from the Sun is 4 times that of Earth (a = 4 AU), its period is T = 4^(3/2) = 8 years.',
          examTrap:
            'The constant of proportionality 4π²/(GM) depends on the mass M of the CENTRAL attracting body, NOT the mass m of the orbiting planet! Satellites of Earth share one constant; planets of the Sun share another.',
          recallQuestion: 'If the distance between Earth and the Sun is doubled, how many Earth years would one year become?',
          recallAnswer: 'T = 2^(3/2) = √8 ≈ 2.83 years.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 02: Universal Law of Gravitation ────────────────────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Universal Law of Gravitation',
    shortTitle: 'Universal Gravitation',
    conceptCue: 'Inverse-square central attraction F = G m₁m₂/r², vector formulation, and Newton’s shell theorems.',
    color: 'cyan',
    iconName: 'Scale',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'quantified by',
      description: 'The universal constant G determines the absolute strength of the interaction.'
    },
    concepts: [
      {
        id: 'c2_1',
        code: '7.2.1',
        title: 'Newton\'s Law of Gravitation & Vector Formulation',
        shortCue: 'F = -G m₁m₂ / r² r̂',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Every particle in the universe attracts every other particle with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them. In vector form: F₁₂ = -G m₁m₂ / r₁₂² r̂₁₂.',
          formula: '\\vec{F}_{12} = -\\frac{G m_1 m_2}{r_{12}^2} \\hat{r}_{12} = -\\vec{F}_{21}',
          formulaLabel: 'Vector Formulation of Universal Gravitation',
          example: 'Gravitational forces form a perfect action-reaction pair (Newton’s 3rd law): the Earth pulls an apple down with force mg, and the apple pulls the Earth upward with the exact same force mg!',
          examTrap:
            'Gravitational force is independent of the intervening medium. Unlike Coulomb electrostatic force (which is shielded by dielectric constants), gravity CANNOT be shielded or blocked by any material!',
          recallQuestion: 'Does the gravitational force between two masses depend on the presence of other surrounding masses?',
          recallAnswer: 'No, gravitational force between any pair is strictly independent of other masses (Principle of Superposition).',
          isHighYield: true,
          specialType: 'universal_gravitation'
        }
      },
      {
        id: 'c2_2',
        code: '7.2.2',
        title: 'Newton\'s Spherical Shell Theorems',
        shortCue: 'F_inside = 0; F_outside attracts as point mass at center',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Theorem 1: The gravitational force exerted by a uniform spherical shell on a point mass OUTSIDE it is identical to the force if the entire mass of the shell were concentrated at its center. Theorem 2: The gravitational force exerted by a uniform spherical shell on a point mass INSIDE it is strictly ZERO everywhere.',
          formula: 'F_{\\text{inside}} = 0 \\quad \\text{and} \\quad F_{\\text{outside}} = \\frac{G M m}{r^2}',
          formulaLabel: "Newton's Shell Theorems for Spherically Symmetric Bodies",
          example: 'At a depth d inside Earth, the outer spherical shell of thickness d exerts ZERO net force. Only the inner core of radius (R - d) attracts the mass.',
          examTrap:
            'Inside a hollow spherical shell, gravitational force is zero (F = 0), but gravitational potential is NOT zero! Potential is constant and non-zero: V_inside = -GM/R.',
          recallQuestion: 'What is the gravitational field inside a hollow spherical shell of uniform mass M and radius R?',
          recallAnswer: 'Zero everywhere inside the cavity.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 03: The Gravitational Constant (G) ───────────────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'The Gravitational Constant (G)',
    shortTitle: 'Gravitational Constant G',
    conceptCue: 'Fundamental scalar constant G ≈ 6.674 × 10⁻¹¹ N·m²/kg², dimensions [M⁻¹L³T⁻²], and Cavendish balance.',
    color: 'emerald',
    iconName: 'Sparkles',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'determines',
      description: 'G combined with Earth mass and radius sets the surface gravity g = GM/R².'
    },
    concepts: [
      {
        id: 'c3_1',
        code: '7.3.1',
        title: 'Universal Nature, Value & Dimensions of G',
        shortCue: 'G = 6.674 × 10⁻¹¹ N·m²/kg², [M⁻¹L³T⁻²]',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'G is a universal physical constant representing the intrinsic coupling strength of gravitational interaction. Its value is G = 6.674 × 10⁻¹¹ N·m²/kg² = 6.674 × 10⁻¹¹ m³/(kg·s²). Its dimensional formula is [M⁻¹ L³ T⁻²].',
          formula: 'G = 6.67430(15) \\times 10^{-11} \\, \\text{N}\\cdot\\text{m}^2/\\text{kg}^2 \\quad [G] = [M^{-1} L^3 T^{-2}]',
          formulaLabel: 'Universal Gravitational Constant Value and Dimensions',
          example: 'Two 1 kg lead spheres placed 1 m apart attract with a miniscule force F = 6.674 × 10⁻¹¹ N, undetectable without precision optical torsion balances.',
          examTrap:
            'Never confuse G with g! G is a universal scalar constant invariant everywhere in space and time. g is a local vector field acceleration that varies with height, depth, planet mass, and latitude!',
          recallQuestion: 'What is the dimensional formula of the universal gravitational constant G?',
          recallAnswer: '[M⁻¹ L³ T⁻²].',
          isHighYield: true
        }
      },
      {
        id: 'c3_2',
        code: '7.3.2',
        title: 'Cavendish Torsion Balance Experiment',
        shortCue: 'Torque balance τ = 2F · L = κ θ',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Henry Cavendish measured G in 1798 using a quartz torsion balance. Two small lead spheres of mass m on a light rod of length 2L are deflected by two large stationary lead spheres of mass M. Gravitational torque τ_grav = 2 [G M m / d²] L is balanced by restoring fiber torque τ_rest = κ θ.',
          formula: '\\tau_{\\text{grav}} = 2 \\left( \\frac{G M m}{d^2} \\right) L = \\kappa \\theta \\iff G = \\frac{\\kappa \\theta d^2}{2 M m L}',
          formulaLabel: "Cavendish's Torsion Balance Equilibrium Equation",
          example: 'Cavendish called his experiment "weighing the Earth" because once G was measured, Earth’s mass was calculated via M_E = g R² / G ≈ 5.97 × 10²⁴ kg.',
          examTrap:
            'Cavendish did not set out to find G directly; his stated historical goal was determining the mean density of the Earth, which he found to be 5.48 times the density of water.',
          recallQuestion: 'How was the deflection angle θ magnified in the Cavendish experiment?',
          recallAnswer: 'Using a mirror attached to the torsion wire reflecting a beam of light onto a distant graduated scale (optical lever).',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 04: Acceleration Due to Gravity of the Earth ────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: "Acceleration Due to Gravity on Earth",
    shortTitle: "Earth's Surface Gravity",
    conceptCue: 'g = GM/R² = 4/3 π G ρ R, Galileo’s universality of free fall, and inertial vs gravitational mass.',
    color: 'violet',
    iconName: 'Globe',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'varies with',
      description: 'Surface gravity modifies systematically with altitude, depth, and Earth rotation.'
    },
    concepts: [
      {
        id: 'c4_1',
        code: '7.4.1',
        title: 'Surface Gravity Derivation & Mean Density Form',
        shortCue: 'g = GM/R² = (4/3) π G ρ R',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Equating weight W = mg to Newton\'s gravitational force F = G M m / R² gives g = GM/R². Expressing Earth as a uniform sphere of density ρ: M = (4/3)πR³ρ ⇒ g = (4/3)π G ρ R. Standard sea-level value is g ≈ 9.81 m/s².',
          formula: 'g = \\frac{GM}{R^2} = \\frac{4}{3}\\pi G \\rho R',
          formulaLabel: 'Surface Gravitational Acceleration in Terms of Mass and Density',
          example: 'A planet with twice Earth’s radius (2R) and same density ρ has surface gravity g_planet = 2 g_Earth = 19.6 m/s².',
          examTrap:
            'Pay close attention to whether a problem specifies SAME MASS or SAME DENSITY! If same mass: g ∝ 1/R². If same density: g ∝ R!',
          recallQuestion: 'If Earth’s radius shrinks by 1% while its mass remains constant, what is the percentage change in surface gravity g?',
          recallAnswer: 'g increases by approximately 2% (since g ∝ R⁻², dg/g = -2 dR/R = +2%).',
          isHighYield: true
        }
      },
      {
        id: 'c4_2',
        code: '7.4.2',
        title: 'Universality of Free Fall & Equivalence Principle',
        shortCue: 'a = F/m_inertial = (G M m_grav / R²) / m_inertial = g',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Galileo proved all bodies fall with identical acceleration in a vacuum regardless of mass or composition. This arises because gravitational mass (which sets force) equals inertial mass (which resists acceleration): m_grav = m_inertial, a core postulate of Einstein’s General Relativity (Weak Equivalence Principle).',
          formula: 'a = \\frac{F_{\\text{grav}}}{m_{\\text{inertial}}} = \\frac{G M m_{\\text{grav}}}{R^2 m_{\\text{inertial}}} = \\frac{GM}{R^2} = g',
          formulaLabel: 'Equivalence Principle Proof of Identical Free-Fall Acceleration',
          example: 'Apollo 15 astronaut David Scott dropped a 1.32 kg hammer and a 0.03 kg falcon feather simultaneously on the Moon; both hit the lunar surface at the exact same instant.',
          examTrap:
            'In air, feathers fall slower due to air resistance (drag force), NOT because gravity pulls them less! In vacuum, acceleration is completely mass-independent.',
          recallQuestion: 'What fundamental physical equivalence ensures all objects experience the same gravitational acceleration?',
          recallAnswer: 'The exact equivalence of inertial mass and gravitational mass (m_inertial = m_grav).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 05: Acceleration Due to Gravity Below and Above Earth ───────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_a',
    title: "Gravity Below & Above Earth's Surface",
    shortTitle: "Variation of Gravity",
    conceptCue: 'Altitude falloff g(h) = g₀[R/(R+h)]², depth decrease g(d) = g₀(1 - d/R), and rotation g\' = g - ω²R cos²λ.',
    color: 'rose',
    iconName: 'ArrowUpRight',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'integrates to',
      description: 'Work done against varying gravity defines gravitational potential energy.'
    },
    concepts: [
      {
        id: 'c5_1',
        code: '7.5.1',
        title: 'Variation with Altitude (Above Earth\'s Surface)',
        shortCue: 'Exact: g(h) = g₀[R/(R+h)]²; Approx: g(h) ≈ g₀(1 - 2h/R)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'At height h above Earth: g(h) = GM / (R + h)² = g₀ [R / (R + h)]². For small altitudes h ≪ R, binomial expansion gives g(h) ≈ g₀ (1 - 2h/R). Fractional decrease in gravity is Δg/g₀ = -2h/R.',
          formula: 'g(h) = g_0 \\left( \\frac{R}{R + h} \\right)^2 \\approx g_0 \\left( 1 - \\frac{2h}{R} \\right) \\quad (\\text{valid strictly for } h \\ll R)',
          formulaLabel: 'Exact vs Approximate Gravitational Acceleration with Altitude',
          example: 'At altitude h = R (6400 km into space): exact g = g₀ (R / 2R)² = g₀ / 4 = 2.45 m/s². The approximation gives g₀(1 - 2) = -g₀ (physically absurd!), proving approximation fails when h is comparable to R.',
          examTrap:
            'CRITICAL EXAM TRAP: Use g(h) ≈ g₀(1 - 2h/R) ONLY when h < 300 km (h/R < 5%). If h = R, h = R/2, or h = 2R, you MUST use the exact formula g = g₀ [R/(R+h)]²!',
          recallQuestion: 'At what height above Earth’s surface does gravitational acceleration drop to g/9?',
          recallAnswer: 'At h = 2R (r = 3R, so g = g₀ / 3² = g₀ / 9).',
          isHighYield: true,
          specialType: 'earth_gravity_profile'
        }
      },
      {
        id: 'c5_2',
        code: '7.5.2',
        title: 'Variation with Depth (Inside Earth)',
        shortCue: 'g(d) = g₀ (1 - d/R) = g₀ (r / R)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'At depth d below Earth’s surface (radial distance r = R - d): only the enclosed sphere of mass M\' attracts the body. M\' = M (r/R)³. Thus g(d) = GM\' / r² = GM r / R³ = g₀ (r/R) = g₀ (1 - d/R). Gravity decreases LINEARLY with depth, becoming ZERO at Earth’s center (d = R).',
          formula: 'g(d) = g_0 \\left( 1 - \\frac{d}{R} \\right) = g_0 \\left( \\frac{r}{R} \\right) \\quad \\text{and at center } (d = R): g = 0',
          formulaLabel: 'Linear Variation of Gravity with Depth Inside Uniform Earth',
          example: 'At a depth equal to half the Earth’s radius (d = R/2): g = g₀ (1 - 0.5) = g₀ / 2 = 4.9 m/s².',
          examTrap:
            'Compare altitude and depth: A small fractional change Δg/g is twice as fast with altitude as with depth: Δg_h / g₀ = -2h/R vs Δg_d / g₀ = -d/R. To get the same gravity reduction, depth must be TWICE the height: d = 2h (for h ≪ R)!',
          recallQuestion: 'At what depth d is the value of g the same as at a small height h above Earth’s surface?',
          recallAnswer: 'At depth d = 2h (provided h ≪ R).',
          isHighYield: true,
          specialType: 'interactive_gravity'
        }
      },
      {
        id: 'c5_3',
        code: '7.5.3',
        title: 'Effect of Earth\'s Rotation & Latitude',
        shortCue: 'g\' = g - ω² R cos²λ',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Due to Earth’s daily rotation with angular speed ω ≈ 7.29 × 10⁻⁵ rad/s, a body at latitude λ experiences an outward centrifugal acceleration ω² r = ω² R cos λ. Effective gravity is g\' = g - ω² R cos²λ. At the equator (λ = 0°): g_eq = g - ω² R (minimum). At the poles (λ = 90°): g_pole = g (maximum, zero centrifugal effect).',
          formula: 'g\'(\\lambda) = g - \\omega^2 R \\cos^2\\lambda \\iff g_{\\text{pole}} - g_{\\text{eq}} = \\omega^2 R \\approx 0.034 \\, \\text{m/s}^2',
          formulaLabel: 'Variation of Gravity with Geographic Latitude due to Rotation',
          example: 'If Earth’s rotation speeded up such that objects at the equator became weightless (g\' = 0): ω = √(g/R) ≈ 1.24 × 10⁻³ rad/s (17 times faster than normal, day length = 1.4 hours).',
          examTrap:
            'A body weighed on a spring balance weighs slightly MORE at the North/South poles than at the equator due to two combined factors: (1) zero centrifugal effect at poles, and (2) Earth’s equatorial bulge (polar radius is ~21 km smaller than equatorial radius).',
          recallQuestion: 'At which geographic location on Earth is apparent gravitational acceleration greatest?',
          recallAnswer: 'At the North and South Poles (g_pole = 9.832 m/s² vs g_equator = 9.780 m/s²).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 06: Gravitational Potential Energy ──────────────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Gravitational Potential Energy',
    shortTitle: 'Potential Energy',
    conceptCue: 'Universal potential U(r) = -GMm/r with U(∞) = 0 datum, elevation work W = mgh/(1 + h/R), and potential V.',
    color: 'amber',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'sets threshold for',
      description: 'Zero total energy defines the escape speed threshold.'
    },
    concepts: [
      {
        id: 'c6_1',
        code: '7.6.1',
        title: 'Universal Gravitational Potential Energy Formula',
        shortCue: 'U(r) = -GMm/r (Datum U = 0 at r → ∞)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Gravitational potential energy U(r) is the work done by an external agent in bringing a mass m from infinity to distance r from M: U(r) = ∫_∞^r (GMm / x²) dx = -GMm / r. The negative sign reflects that gravity is an attractive force, so the two masses form a bound system.',
          formula: 'U(r) = -\\frac{GMm}{r} \\quad \\text{with reference datum } U(\\infty) = 0',
          formulaLabel: 'Universal Gravitational Potential Energy in Central Field',
          example: 'At Earth’s surface (r = R): U_surface = -GMm/R. To completely free the mass to infinity, an external agent must supply positive work W_ext = +GMm/R.',
          examTrap:
            'Potential energy is strictly NEGATIVE everywhere in space! As distance r increases, U becomes LESS negative (i.e. U increases). The maximum possible value is U = 0 at r = ∞.',
          recallQuestion: 'Where is the standard reference datum of zero gravitational potential energy chosen?',
          recallAnswer: 'At infinite radial separation (r = ∞).',
          isHighYield: true,
          specialType: 'potential_well'
        }
      },
      {
        id: 'c6_2',
        code: '7.6.2',
        title: 'Work Done Elevating a Mass to Height h',
        shortCue: 'W = ΔU = mgh / (1 + h/R)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The work required to lift a mass m from Earth’s surface (r = R) to altitude h (r = R + h) is ΔU = U(R + h) - U(R) = -GMm/(R + h) - (-GMm/R) = GMm h / [R(R + h)]. Since GM = gR², this gives W = mgh / (1 + h/R). When h ≪ R, the denominator approaches 1, recovering the familiar introductory formula W = mgh.',
          formula: 'W = \\Delta U = \\frac{GMmh}{R(R + h)} = \\frac{mgh}{1 + \\frac{h}{R}} \\approx mgh \\quad (\\text{for } h \\ll R)',
          formulaLabel: 'Exact Work Required to Elevate Mass to Height h',
          example: 'If a body of mass m is lifted to height equal to Earth’s radius (h = R): W = mgR / (1 + 1) = ½ mgR (NOT mgR!).',
          examTrap:
            'Using W = mgh for satellite altitudes produces huge errors! For h = R, mgh overestimates the required work by 100% (2× too large). Always use W = mgh / (1 + h/R).',
          recallQuestion: 'What is the work required to elevate a mass m from Earth’s surface to a height h = 2R?',
          recallAnswer: 'W = mgh / (1 + 2) = ⅔ mgR (substituting h = 2R: m g (2R) / 3 = ⅔ mgR).',
          isHighYield: true
        }
      },
      {
        id: 'c6_3',
        code: '7.6.3',
        title: 'Gravitational Potential V(r) & Field Gradient',
        shortCue: 'V(r) = -GM/r, E_g = -dV/dr',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Gravitational potential V at a point is the potential energy per unit mass: V(r) = U(r) / m = -GM / r. It is a scalar field with SI unit J/kg. The gravitational field intensity E_g is the negative spatial gradient of potential: E_g = -dV/dr.',
          formula: 'V(r) = -\\frac{GM}{r} \\quad \\text{and} \\quad \\vec{E}_g = -\\vec{\\nabla}V = -\\frac{dV}{dr}\\hat{r}',
          formulaLabel: 'Gravitational Potential and Field Intensity Relation',
          example: 'Gravitational potential at Earth’s surface: V_surface = -g R ≈ - (9.8 × 6.4 × 10⁶) = -6.27 × 10⁷ J/kg.',
          examTrap:
            'Gravitational potential is a SCALAR, while gravitational field is a VECTOR. When solving systems of multiple masses, potentials add as simple algebraic numbers (V_total = Σ V_i)!',
          recallQuestion: 'What are the SI dimensions and unit of gravitational potential V?',
          recallAnswer: 'Dimensions [M⁰ L² T⁻²]; SI unit is Joule per kilogram (J/kg).',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 07: Escape Speed ────────────────────────────────────────────── */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_b',
    title: 'Escape Speed',
    shortTitle: 'Escape Speed',
    conceptCue: 'Minimum launch speed v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s, angle independence, and planetary atmospheres.',
    color: 'emerald',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm8',
      label: 'related to',
      description: 'Escape speed is exactly √2 times the circular orbital speed: v_e = √2 v_o.'
    },
    concepts: [
      {
        id: 'c7_1',
        code: '7.7.1',
        title: 'Escape Speed Derivation via Energy Conservation',
        shortCue: '½m v_e² - GMm/R = 0 ⇒ v_e = √(2gR) ≈ 11.2 km/s',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Escape speed v_e is the minimum initial speed a projectile must have at the surface of an astronomical body to escape its gravitational pull completely, reaching infinity with zero residual kinetic energy. By conservation of mechanical energy: E_initial = ½m v_e² - GMm/R = E_final = 0 ⇒ v_e = √(2GM/R) = √(2gR).',
          formula: 'v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} = \\sqrt{2\\left(\\frac{4}{3}\\pi G \\rho R^2\\right)} = R\\sqrt{\\frac{8\\pi G \\rho}{3}}',
          formulaLabel: 'Escape Speed Formulations (Mass, Surface Gravity, and Density)',
          example: 'For Earth: v_e = √(2 × 9.8 × 6.4 × 10⁶) ≈ 11,200 m/s = 11.2 km/s. For the Moon: v_e ≈ 2.38 km/s.',
          examTrap:
            'Escape speed is completely INDEPENDENT of projectile mass and INDEPENDENT of launch angle θ (neglecting atmospheric drag)! A 1 mg grain of dust and a 100-ton rocket launched at 30°, 45°, or 90° require the exact same 11.2 km/s to escape.',
          recallQuestion: 'If a body is projected at speed v > v_e, what is its residual speed v_∞ at infinite distance from Earth?',
          recallAnswer: 'v_∞ = √(v² - v_e²).',
          isHighYield: true,
          specialType: 'escape_speed'
        }
      },
      {
        id: 'c7_2',
        code: '7.7.2',
        title: 'Planetary Atmospheres & Thermal Escape',
        shortCue: 'Atmosphere retained if v_rms < (1/5) v_e',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Gas molecules in a planetary atmosphere have thermal RMS speeds v_rms = √(3kT/m_gas). If v_rms exceeds roughly 15% to 20% of escape speed v_e, gas molecules in the high-energy Maxwellian tail escape into space over geological time. The Moon has no atmosphere because v_e,moon (2.38 km/s) is less than the thermal speed of lighter gases at daytime temperatures (~100°C).',
          formula: 'v_{\\text{rms}} = \\sqrt{\\frac{3k_B T}{m_{\\text{gas}}}} \\quad \\text{Atmosphere retained if: } v_{\\text{rms}} \\lesssim \\frac{1}{5} v_e',
          formulaLabel: 'Jeans Atmospheric Escape Criterion',
          example: 'Earth retains oxygen (M = 32 g/mol, v_rms ≈ 0.48 km/s ≪ 11.2 km/s) and nitrogen, but has lost most free hydrogen (M = 2 g/mol, v_rms ≈ 1.9 km/s).',
          examTrap:
            'Do not say "The Moon has no gravity." The Moon has g_moon ≈ 1.62 m/s² (1/6th of Earth). It has plenty of gravity to hold rocks, but its ESCAPE SPEED is too low to retain volatile gases against solar heating!',
          recallQuestion: 'Why does the Moon lack an atmosphere while Earth retains a thick atmosphere?',
          recallAnswer: 'Because the Moon’s escape velocity (~2.38 km/s) is comparable to the thermal RMS speed of gas molecules at lunar surface temperatures.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 08: Earth Satellites ────────────────────────────────────────── */
  {
    id: 'm8',
    moduleIndex: 7,
    moduleNumber: 8,
    streamId: 'stream_b',
    title: 'Earth Satellites',
    shortTitle: 'Satellite Dynamics',
    conceptCue: 'Orbital velocity v_o = √(GM/r), period T = 2π√(r³/GM), geostationary synchronization, and weightlessness.',
    color: 'violet',
    iconName: 'Shield',
    outgoingProposition: {
      targetModuleId: 'm9',
      label: 'possesses',
      description: 'Orbital velocity and radius determine the satellite’s kinetic and potential energies.'
    },
    concepts: [
      {
        id: 'c8_1',
        code: '7.8.1',
        title: 'Circular Orbital Velocity & Period',
        shortCue: 'v_o = √(GM/r) = √(gR²/(R+h)), T = 2π√(r³/GM)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'For a satellite in a circular orbit of radius r = R + h, centripetal force is supplied by gravity: m v_o² / r = G M m / r² ⇒ v_o = √(GM/r). For a Low Earth Orbit (h ≪ R): v_o ≈ √(gR) ≈ 7.92 km/s. The orbital period is T = 2πr / v_o = 2π √(r³ / GM). For LEO: T ≈ 84.6 minutes.',
          formula: 'v_o = \\sqrt{\\frac{GM}{r}} = R\\sqrt{\\frac{g}{R + h}} \\quad \\text{and} \\quad T = 2\\pi \\sqrt{\\frac{r^3}{GM}} = 2\\pi \\sqrt{\\frac{(R + h)^3}{g R^2}}',
          formulaLabel: 'Circular Satellite Orbital Speed and Period',
          example: 'Comparison with escape speed: v_e = √(2GM/R) = √2 v_o (near Earth surface). Escape speed is exactly 41.4% greater than orbital speed (√2 ≈ 1.414)!',
          examTrap:
            'Notice that orbital speed DECREASES as orbital radius increases: v_o ∝ 1/√r. Satellites in higher orbits move slower, not faster!',
          recallQuestion: 'What is the ratio of escape speed from Earth’s surface to circular orbital speed near the surface?',
          recallAnswer: 'v_e / v_o = √2 ≈ 1.414.',
          isHighYield: true,
          specialType: 'interactive_satellite'
        }
      },
      {
        id: 'c8_2',
        code: '7.8.2',
        title: 'Geostationary Satellites (Parking Orbits)',
        shortCue: 'T = 24 hours, h ≈ 35,786 km, equatorial plane, west-to-east',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A geostationary satellite appears stationary relative to an observer on Earth. To achieve this, it must satisfy FOUR strict physical conditions: (1) Orbital period T = 24 hours (sidereal period 23h 56m 4s), (2) Circular orbit lying strictly in Earth\'s EQUATORIAL PLANE, (3) Sense of rotation WEST TO EAST (same as Earth), (4) Fixed altitude h ≈ 35,786 km (orbital radius r ≈ 42,164 km ≈ 6.6 R).',
          formula: 'r_{\\text{geo}} = \\left( \\frac{G M T^2}{4\\pi^2} \\right)^{1/3} \\approx 4.22 \\times 10^7 \\, \\text{m} = 42,164 \\, \\text{km} \\implies h \\approx 35,786 \\, \\text{km}',
          formulaLabel: 'Geostationary Orbit Radius Derivation',
          example: 'Communication and weather satellites (e.g. INSAT, GSAT) are placed in geostationary orbits so ground dish antennas can remain permanently pointed at a fixed position in the sky.',
          examTrap:
            'A satellite CANNOT be geostationary over Delhi, London, or New York! Its orbital plane must coincide with the Earth\'s EQUATOR. A polar or inclined satellite passes over higher latitudes, but cannot remain stationary.',
          recallQuestion: 'Can a satellite be placed in a geostationary orbit directly above the North Pole?',
          recallAnswer: 'No, a geostationary orbit must lie strictly in the Earth’s equatorial plane.',
          isHighYield: true
        }
      },
      {
        id: 'c8_3',
        code: '7.8.3',
        title: 'Weightlessness in an Orbiting Satellite',
        shortCue: 'Apparent weight N = 0 (Continuous free fall)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Astronauts inside an orbiting satellite feel weightless NOT because gravity is zero, but because both the astronaut and the satellite accelerate toward Earth at the exact same rate: a = g(r). The normal reaction force exerted by the cabin floor on the astronaut is strictly zero: N = m(g - a) = 0.',
          formula: 'N = m(g_{\\text{local}} - a_{\\text{centripetal}}) = m\\left(\\frac{GM}{r^2} - \\frac{v_o^2}{r}\\right) = 0',
          formulaLabel: 'Condition for Apparent Weightlessness in Free Fall Orbit',
          example: 'On the ISS at altitude 400 km, Earth\'s gravity is still ~89% of surface value (g ≈ 8.7 m/s²). The apparent zero-g is purely due to continuous orbital free fall.',
          examTrap:
            'Never say "there is no gravity in space." Gravity is very strong in Low Earth Orbit (~8.7 m/s²). Weightlessness is a dynamic effect of free fall, not the absence of gravity!',
          recallQuestion: 'What is the true gravitational force on a 70 kg astronaut aboard the ISS at 400 km altitude (g ≈ 8.7 m/s²)?',
          recallAnswer: 'F = m g = 70 × 8.7 ≈ 609 N (definitely not zero!).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 09: Energy of an Orbiting Satellite ─────────────────────────── */
  {
    id: 'm9',
    moduleIndex: 8,
    moduleNumber: 9,
    streamId: 'stream_b',
    title: 'Energy of an Orbiting Satellite',
    shortTitle: 'Orbital Energy',
    conceptCue: 'Kinetic K = GMm/(2r), potential U = -GMm/r, total mechanical energy E = -GMm/(2r), and the energy triad.',
    color: 'rose',
    iconName: 'Activity',
    concepts: [
      {
        id: 'c9_1',
        code: '7.9.1',
        title: 'Kinetic, Potential & Total Energy Formulation',
        shortCue: 'K = +GMm/(2r), U = -GMm/r, E = -GMm/(2r)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'For a satellite of mass m in a circular orbit of radius r: Kinetic energy is K = ½ m v_o² = GMm / (2r) > 0. Potential energy is U = -GMm / r < 0. Total mechanical energy is E = K + U = GMm/(2r) - GMm/r = -GMm / (2r) < 0.',
          formula: 'K = \\frac{GMm}{2r}, \\quad U = -\\frac{GMm}{r}, \\quad E = K + U = -\\frac{GMm}{2r}',
          formulaLabel: 'Kinetic, Potential, and Total Mechanical Energy Equations',
          example: 'For a 500 kg satellite in an orbit of radius 8000 km: K = (6.67e-11 × 5.97e24 × 500) / (2 × 8e6) ≈ 1.25 × 10¹⁰ J; U = -2.50 × 10¹⁰ J; E = -1.25 × 10¹⁰ J.',
          examTrap:
            'A negative total mechanical energy (E < 0) is the universal mathematical signature of a gravitationally BOUND system (circular or elliptical orbit). If E = 0, the trajectory is a parabola; if E > 0, it is an unbound hyperbola.',
          recallQuestion: 'What does a negative total energy E < 0 signify for a satellite?',
          recallAnswer: 'It signifies that the satellite is gravitationally bound to the central body and cannot escape without external energy.',
          isHighYield: true,
          specialType: 'satellite_triad'
        }
      },
      {
        id: 'c9_2',
        code: '7.9.2',
        title: 'The Orbital Energy Triad & Binding Energy',
        shortCue: 'K = -E = ½|U|, U = 2E = -2K, E_b = +GMm/(2r)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The three energies obey the famous Virial Triad: K = -E, U = 2E, and U = -2K. Binding energy E_b is the minimum energy required to liberate the satellite from its orbit to infinity: E_b = -E = +GMm / (2r).',
          formula: 'K = -E = \\frac{1}{2}|U|, \\quad U = 2E = -2K, \\quad E_{\\text{binding}} = -E = +\\frac{GMm}{2r}',
          formulaLabel: 'The Orbital Energy Triad (Virial Theorem Relations)',
          example: 'If a satellite has total energy E = -200 MJ: its kinetic energy is K = +200 MJ, its potential energy is U = -400 MJ, and its binding energy is +200 MJ.',
          examTrap:
            'COUNTER-INTUITIVE ORBITAL MECHANICS TRAP: When atmospheric friction does work on a satellite in Low Earth Orbit, total energy E DECREASES (becomes more negative). This causes the orbital radius r to shrink, which actually INCREASES the satellite’s speed (v ∝ 1/√r) and kinetic energy! The satellite speeds up as it spirals downward into the atmosphere.',
          recallQuestion: 'If the total energy of an orbiting satellite is -100 MJ, what is its kinetic energy and potential energy?',
          recallAnswer: 'Kinetic energy K = +100 MJ; Potential energy U = -200 MJ.',
          isHighYield: true
        }
      },
      {
        id: 'c9_3',
        code: '7.9.3',
        title: 'Energy Required for Orbital Transfer',
        shortCue: 'ΔE = E₂ - E₁ = (GMm/2) (1/r₁ - 1/r₂)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'To transfer a satellite from an inner circular orbit of radius r₁ to an outer circular orbit of radius r₂ (r₂ > r₁), energy must be supplied by onboard rocket thrusters: ΔE = E(r₂) - E(r₁) = -GMm/(2r₂) - (-GMm/(2r₁)) = (GMm / 2) [1/r₁ - 1/r₂] > 0.',
          formula: '\\Delta E = E_2 - E_1 = \\frac{GMm}{2} \\left( \\frac{1}{r_1} - \\frac{1}{r_2} \\right)',
          formulaLabel: 'Energy Required to Shift Satellite to Higher Concentric Orbit',
          example: 'Shifting a satellite from radius r to 2r requires energy ΔE = (GMm/2) [1/r - 1/(2r)] = GMm / (4r).',
          examTrap:
            'Notice that potential energy increases by +GMm [1/r₁ - 1/r₂], while kinetic energy decreases by -½GMm [1/r₁ - 1/r₂]. The thrusters must supply half the potential energy gain; the other half comes from conversion of lost kinetic energy!',
          recallQuestion: 'Does a satellite in a higher orbit have more or less total mechanical energy than in a lower orbit?',
          recallAnswer: 'More total energy (E becomes less negative as r increases).',
          isHighYield: false
        }
      }
    ]
  }
];

/* ── Cross-Concept Links ──────────────────────────────────────────────────── */

export const CROSS_LINKS: CrossConceptLink[] = [
  {
    id: 'link_1',
    sourceId: 'c1_2',
    targetId: 'c1_3',
    sourceModuleId: 'm1',
    targetModuleId: 'm1',
    label: 'integrates to',
    relationship: 'Areal velocity integrated over period yields Kepler\'s Third Law',
    significance: 'Area of ellipse π a b = (L / 2m) T derives harmonic period law T² ∝ a³.'
  },
  {
    id: 'link_2',
    sourceId: 'c1_3',
    targetId: 'c2_1',
    sourceModuleId: 'm1',
    targetModuleId: 'm2',
    label: 'implies inverse-square',
    relationship: 'T² ∝ r³ implies centripetal acceleration a_c ∝ 1/r²',
    significance: 'Newton used Kepler’s third law to deduce the inverse-square gravitational force.'
  },
  {
    id: 'link_3',
    sourceId: 'c2_1',
    targetId: 'c4_1',
    sourceModuleId: 'm2',
    targetModuleId: 'm4',
    label: 'yields surface acceleration',
    relationship: 'F = mg gives g = GM/R²',
    significance: 'Bridges universal astronomical gravity with local terrestrial acceleration.'
  },
  {
    id: 'link_4',
    sourceId: 'c2_2',
    targetId: 'c5_2',
    sourceModuleId: 'm2',
    targetModuleId: 'm5',
    label: 'shell theorem application',
    relationship: 'Zero force from outer shell proves g ∝ r inside Earth',
    significance: 'Underpins linear decrease of gravity with interior depth g(d) = g₀(1 - d/R).'
  },
  {
    id: 'link_5',
    sourceId: 'c4_1',
    targetId: 'c6_2',
    sourceModuleId: 'm4',
    targetModuleId: 'm6',
    label: 'approximates near surface',
    relationship: 'GMmh/[R(R+h)] reduces to mgh when h ≪ R',
    significance: 'Connects universal inverse-square potential to introductory uniform-field mgh.'
  },
  {
    id: 'link_6',
    sourceId: 'c6_1',
    targetId: 'c7_1',
    sourceModuleId: 'm6',
    targetModuleId: 'm7',
    label: 'zero energy condition',
    relationship: 'Escape velocity sets total mechanical energy E = 0',
    significance: 'Defines parabolic unbound threshold dividing bound orbits from escape.'
  },
  {
    id: 'link_7',
    sourceId: 'c7_1',
    targetId: 'c8_1',
    sourceModuleId: 'm7',
    targetModuleId: 'm8',
    label: 'speed factor √2',
    relationship: 'Escape speed is exactly √2 times circular orbital speed',
    significance: 'Fundamental geometric relationship: v_e = √2 v_o.'
  },
  {
    id: 'link_8',
    sourceId: 'c8_1',
    targetId: 'c9_1',
    sourceModuleId: 'm8',
    targetModuleId: 'm9',
    label: 'sets kinetic energy',
    relationship: 'v_o = √(GM/r) yields orbital kinetic energy K = GMm/(2r)',
    significance: 'Establishes the Virial Triad K = -E and U = 2E for circular orbits.'
  }
];

/* ── 5 Micro-Challenges for Quick Quiz Modal ──────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Kepler’s Third Law for Altered Solar Distance',
    topic: 'Kepler’s Laws of Planetary Motion',
    prompt:
      'If the mean distance of a newly discovered planet from the Sun is 9 times that of Earth, what is the orbital period of this planet in Earth years?',
    hint: 'Apply Kepler’s Third Law: (T₁ / T₂)² = (a₁ / a₂)³.',
    solution:
      'From Kepler’s Third Law: T² ∝ a³ ⇒ T_planet / T_Earth = (a_planet / a_Earth)^(3/2) = 9^(3/2) = (√9)³ = 3³ = 27 Earth years.',
    conceptRef: 'Concept 7.1.3'
  },
  {
    id: 2,
    title: 'Equal Gravity Reduction at Altitude and Depth',
    topic: 'Variation of Gravity',
    prompt:
      'At what depth d below Earth’s surface is the acceleration due to gravity the same as at a height of h = 64 km above the surface? (Radius of Earth R = 6400 km)',
    hint: 'Because h = 64 km ≪ R (h/R = 1%), the linear altitude approximation g(h) ≈ g₀(1 - 2h/R) is valid. Equate it to g(d) = g₀(1 - d/R).',
    solution:
      'For small altitude h ≪ R: g(h) ≈ g₀(1 - 2h/R). For depth d: g(d) = g₀(1 - d/R). Setting them equal: 1 - d/R = 1 - 2h/R ⇒ d = 2h. Therefore, d = 2 × 64 km = 128 km.',
    conceptRef: 'Concept 7.5.2'
  },
  {
    id: 3,
    title: 'Work Required to Lift Mass to Altitude h = R',
    topic: 'Gravitational Potential Energy',
    prompt:
      'A satellite of mass m is lifted from Earth’s surface to an altitude equal to the radius of the Earth (h = R). What is the work done by the lifting rocket against gravity?',
    hint: 'Do NOT use W = mgh! Use the exact potential energy difference W = ΔU = GMm h / [R(R + h)].',
    solution:
      'W = U(2R) - U(R) = -GMm/(2R) - (-GMm/R) = GMm/(2R). Since g = GM/R² ⇒ GM/R = gR, substituting gives: W = ½ mgR. (Notice: using naive mgh gives mgR, which is 100% incorrect!).',
    conceptRef: 'Concept 7.6.2'
  },
  {
    id: 4,
    title: 'Residual Speed Beyond Escape Velocity',
    topic: 'Escape Speed',
    prompt:
      'A projectile is launched vertically upward from Earth’s surface with a speed equal to 3 times the escape velocity (v = 3 v_e). What is its residual speed when it reaches deep interplanetary space (r → ∞)?',
    hint: 'Apply conservation of mechanical energy: ½m v² - GMm/R = ½m v_∞² + 0.',
    solution:
      'Total energy at launch: E = ½m v² - GMm/R = ½m(9 v_e²) - ½m v_e² = ½m(8 v_e²). At infinity, potential energy is zero: E = ½m v_∞². Equating energies: ½m v_∞² = ½m(8 v_e²) ⇒ v_∞ = √(8) v_e = 2√2 v_e ≈ 2.83 v_e ≈ 31.7 km/s.',
    conceptRef: 'Concept 7.7.1'
  },
  {
    id: 5,
    title: 'Orbital Energy Triad Calculation',
    topic: 'Energy of an Orbiting Satellite',
    prompt:
      'A satellite orbiting Earth in a circular orbit has a total mechanical energy of -400 MJ. Find its kinetic energy, its gravitational potential energy, and the additional energy needed to send it to infinity.',
    hint: 'Use the Virial Triad: K = -E, U = 2E, and binding energy E_b = -E.',
    solution:
      'From the energy triad for circular gravitational orbits: (1) Kinetic energy K = -E = -(-400 MJ) = +400 MJ. (2) Potential energy U = 2E = 2(-400 MJ) = -800 MJ. (Check: E = K + U = 400 - 800 = -400 MJ). (3) The energy required to escape to infinity is the binding energy E_b = 0 - E = +400 MJ.',
    conceptRef: 'Concept 7.9.2'
  }
];

/* ── 18 High-Yield Formula Snapshot for Formula Modal ─────────────────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: "Kepler's Second Law (Areal Velocity)",
    formulaLatex: "\\frac{dA}{dt} = \\frac{L}{2m} = \\text{constant}",
    condition: "Any central force field with zero torque",
    notes: "Direct consequence of Conservation of Angular Momentum; r_p v_p = r_a v_a.",
    category: 'Kepler & Universal Gravity'
  },
  {
    name: "Kepler's Third Law (Harmonic Period)",
    formulaLatex: "T^2 = \\left( \\frac{4\\pi^2}{GM} \\right) a^3",
    condition: "Elliptical or circular orbit around central mass M",
    notes: "a is the semi-major axis; constant depends on M, not on planet mass.",
    category: 'Kepler & Universal Gravity'
  },
  {
    name: 'Universal Law of Gravitation',
    formulaLatex: "F = \\frac{G m_1 m_2}{r^2}",
    condition: "Point masses or spherically symmetric mass distributions",
    notes: "G ≈ 6.674 × 10⁻¹¹ N·m²/kg²; independent of intervening medium.",
    category: 'Kepler & Universal Gravity'
  },
  {
    name: 'Newton\'s Shell Theorem (Interior)',
    formulaLatex: "F_{\\text{inside}} = 0, \\quad V_{\\text{inside}} = -\\frac{GM}{R} = \\text{const}",
    condition: "Inside a uniform hollow spherical shell",
    notes: "Gravitational field is zero, but potential is constant and non-zero.",
    category: 'Kepler & Universal Gravity'
  },
  {
    name: 'Surface Gravity (Mass Form)',
    formulaLatex: "g = \\frac{GM}{R^2}",
    condition: "At surface of a spherical planet of mass M and radius R",
    notes: "Standard Earth value g ≈ 9.81 m/s².",
    category: 'Gravitational Field & Variation'
  },
  {
    name: 'Surface Gravity (Density Form)',
    formulaLatex: "g = \\frac{4}{3}\\pi G \\rho R",
    condition: "Uniform density sphere of radius R",
    notes: "For constant density: g ∝ R (contrasts with constant mass g ∝ 1/R²).",
    category: 'Gravitational Field & Variation'
  },
  {
    name: 'Gravity at Altitude (Exact)',
    formulaLatex: "g(h) = g_0 \\left( \\frac{R}{R + h} \\right)^2",
    condition: "Valid for ANY altitude h above surface",
    notes: "At h = R, g = g₀/4; at h = 2R, g = g₀/9.",
    category: 'Gravitational Field & Variation'
  },
  {
    name: 'Gravity at Altitude (Linear Approx)',
    formulaLatex: "g(h) \\approx g_0 \\left( 1 - \\frac{2h}{R} \\right)",
    condition: "Strictly valid ONLY for h ≪ R (h < 300 km)",
    notes: "Fractional decrease is Δg/g₀ = -2h/R.",
    category: 'Gravitational Field & Variation'
  },
  {
    name: 'Gravity at Depth (Inside Earth)',
    formulaLatex: "g(d) = g_0 \\left( 1 - \\frac{d}{R} \\right) = g_0 \\left( \\frac{r}{R} \\right)",
    condition: "Inside uniform Earth at depth d below surface",
    notes: "Decreases linearly; g = 0 at Earth's center (d = R).",
    category: 'Gravitational Field & Variation'
  },
  {
    name: 'Effect of Earth\'s Rotation (Latitude)',
    formulaLatex: "g' = g - \\omega^2 R \\cos^2\\lambda",
    condition: "At geographic latitude λ",
    notes: "g is minimum at equator (λ = 0) and maximum at poles (λ = 90°).",
    category: 'Gravitational Field & Variation'
  },
  {
    name: 'Gravitational Potential Energy',
    formulaLatex: "U(r) = -\\frac{GMm}{r}",
    condition: "Point masses with reference datum U(∞) = 0",
    notes: "Always negative for bound systems; approaches 0 as r → ∞.",
    category: 'Potential Energy & Escape Speed'
  },
  {
    name: 'Work to Elevate Mass to Height h',
    formulaLatex: "W = \\Delta U = \\frac{mgh}{1 + \\frac{h}{R}}",
    condition: "Lifting mass m from surface to altitude h",
    notes: "Reduces to mgh only when h ≪ R.",
    category: 'Potential Energy & Escape Speed'
  },
  {
    name: 'Gravitational Potential',
    formulaLatex: "V(r) = -\\frac{GM}{r}",
    condition: "Potential energy per unit mass",
    notes: "Scalar field; SI unit J/kg; E_g = -dV/dr.",
    category: 'Potential Energy & Escape Speed'
  },
  {
    name: 'Escape Speed',
    formulaLatex: "v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}",
    condition: "Minimum ballistic launch speed from surface to reach infinity",
    notes: "Independent of projectile mass and launch angle; Earth v_e ≈ 11.2 km/s.",
    category: 'Potential Energy & Escape Speed'
  },
  {
    name: 'Circular Orbital Speed',
    formulaLatex: "v_o = \\sqrt{\\frac{GM}{r}} = R\\sqrt{\\frac{g}{R + h}}",
    condition: "Circular satellite orbit of radius r = R + h",
    notes: "For LEO (h ≪ R): v_o ≈ √(gR) ≈ 7.92 km/s = v_e / √2.",
    category: 'Satellite Dynamics & Energy'
  },
  {
    name: 'Satellite Orbital Period',
    formulaLatex: "T = 2\\pi \\sqrt{\\frac{r^3}{GM}} = 2\\pi \\sqrt{\\frac{(R + h)^3}{g R^2}}",
    condition: "Circular satellite orbit",
    notes: "LEO period T ≈ 84.6 minutes; GEO period T = 24 hours.",
    category: 'Satellite Dynamics & Energy'
  },
  {
    name: 'Satellite Energy Triad',
    formulaLatex: "K = \\frac{GMm}{2r}, \\quad U = -\\frac{GMm}{r}, \\quad E = -\\frac{GMm}{2r}",
    condition: "Circular satellite orbit of radius r",
    notes: "K = -E = ½|U|; U = 2E = -2K; Binding energy E_b = +GMm/(2r).",
    category: 'Satellite Dynamics & Energy'
  },
  {
    name: 'Orbital Transfer Work',
    formulaLatex: "\\Delta E = \\frac{GMm}{2} \\left( \\frac{1}{r_1} - \\frac{1}{r_2} \\right)",
    condition: "Shifting satellite from circular orbit r₁ to r₂ (r₂ > r₁)",
    notes: "Positive energy must be supplied by onboard thrusters.",
    category: 'Satellite Dynamics & Energy'
  }
];
