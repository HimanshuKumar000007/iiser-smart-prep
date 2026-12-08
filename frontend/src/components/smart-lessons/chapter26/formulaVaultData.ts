// =======================================================================
// IISER SmartPrep — Chapter 26: Atoms
// Premium Formula Vault Data Repository
// Physics • NCERT Class 12 Chapter 12 • IISER IAT 2026 Official Syllabus
// =======================================================================

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface VaultEntry {
  id: string;
  chapterId: number;
  moduleId: number;
  category: string;
  title: string;
  latex: string;
  description: string;
  variables: FormulaVariable[];
  validity?: string[];
  examApplication: string;
  iiserTips?: string;
  commonTrap?: string;
  crossRefs: string[];
  isHighYield: boolean;
}

export interface SyllabusModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  cardCount: number;
  icon: string;
  accent: string;
}

export interface ExamInsight {
  id: string;
  category: string;
  severity: 'critical' | 'high' | 'medium';
  title: string;
  description: string;
  wrongAssumption: string;
  correctRule: string;
  trapScenario: string;
}

export interface VerifiedTestCase {
  id: string;
  title: string;
  module: string;
  given: string;
  formula: string;
  calculation: string;
  result: string;
  unit: string;
  keyTakeaway: string;
}

export interface MasterReferenceTable {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
  keyTakeaway: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    "id": "mod-1",
    "number": 1,
    "title": "Alpha-Particle Scattering & Rutherford Model",
    "shortTitle": "Rutherford Scattering",
    "cardCount": 18,
    "icon": "Target",
    "accent": "amber"
  },
  {
    "id": "mod-2",
    "number": 2,
    "title": "Atomic Spectra",
    "shortTitle": "Atomic Spectra",
    "cardCount": 12,
    "icon": "Radio",
    "accent": "purple"
  },
  {
    "id": "mod-3",
    "number": 3,
    "title": "Bohr Model of the Hydrogen Atom",
    "shortTitle": "Bohr Model",
    "cardCount": 26,
    "icon": "Atom",
    "accent": "cyan"
  },
  {
    "id": "mod-4",
    "number": 4,
    "title": "The Line Spectra of the Hydrogen Atom",
    "shortTitle": "Line Spectra",
    "cardCount": 25,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "mod-5",
    "number": 5,
    "title": "de Broglie's Explanation of Bohr Postulate",
    "shortTitle": "de Broglie Waves",
    "cardCount": 16,
    "icon": "Waves",
    "accent": "rose"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "vault-26-01",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Coulomb Repulsive Force on Alpha Particle",
    "latex": "F_e = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Z z e^2}{r^2} = \\frac{k_e Z z e^2}{r^2}",
    "description": "Electrostatic Coulomb repulsion between a projectile nucleus of charge +ze and a target nucleus of charge +Ze. For an alpha particle, z = 2.",
    "variables": [
      {
        "symbol": "F_e",
        "meaning": "Coulomb repulsive force magnitude",
        "unit": "N"
      },
      {
        "symbol": "k_e",
        "meaning": "Coulomb constant (1/(4\u03c0\u03b5\u2080) \u2248 8.988 \u00d7 10\u2079 N\u00b7m\u00b2/C\u00b2)",
        "unit": "N\u00b7m\u00b2/C\u00b2"
      },
      {
        "symbol": "Z",
        "meaning": "Atomic number of target nucleus (Z = 79 for Gold)",
        "unit": "dimensionless"
      },
      {
        "symbol": "z",
        "meaning": "Charge number of projectile (z = 2 for alpha particle)",
        "unit": "dimensionless"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge (1.602 \u00d7 10\u207b\u00b9\u2079 C)",
        "unit": "C"
      },
      {
        "symbol": "r",
        "meaning": "Separation distance between nuclear centres",
        "unit": "m"
      }
    ],
    "validity": [
      "Point charge approximation",
      "Separation r exceeds nuclear radii (r > R_nucleus)",
      "Heavy stationary target"
    ],
    "examApplication": "Fundamental force governing hyperbolic alpha particle trajectories in Rutherford scattering.",
    "iiserTips": "For alpha scattering on gold (Au, Z = 79): projectile charge is +2e, nucleus charge is +79e.",
    "commonTrap": "Using z = 1 for alpha particles; an alpha particle is a helium nucleus with z = 2.",
    "crossRefs": [
      "vault-26-02",
      "vault-26-03"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-02",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Coulomb Electrostatic Potential Energy",
    "latex": "U(r) = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Z z e^2}{r} = \\frac{k_e Z z e^2}{r}",
    "description": "Electrostatic potential energy of the two positive charges with standard reference zero at infinite separation (U(\u221e) = 0).",
    "variables": [
      {
        "symbol": "U(r)",
        "meaning": "Electrostatic potential energy",
        "unit": "J or MeV"
      },
      {
        "symbol": "Z",
        "meaning": "Target atomic number",
        "unit": "dimensionless"
      },
      {
        "symbol": "z",
        "meaning": "Projectile charge number (2 for \u03b1)",
        "unit": "dimensionless"
      },
      {
        "symbol": "r",
        "meaning": "Instantaneous center-to-center distance",
        "unit": "m"
      }
    ],
    "validity": [
      "Pure Coulomb field",
      "Zero potential energy at r \u2192 \u221e",
      "Positive for like charges (repulsive)"
    ],
    "examApplication": "Energy conservation calculations to find the distance of closest approach.",
    "iiserTips": "Useful nuclear conversion: k_e e\u00b2 \u2248 1.440 MeV\u00b7fm. Then U(r) = 1.440 \u00d7 Z \u00d7 z / r(fm) in MeV.",
    "commonTrap": "Putting a negative sign; both charges are positive, so potential energy is strictly POSITIVE.",
    "crossRefs": [
      "vault-26-01",
      "vault-26-03",
      "vault-26-04"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-03",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Distance of Closest Approach (Head-On Collision)",
    "latex": "r_{\\min} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Z z e^2}{K} = \\frac{2 k_e Z e^2}{K} \\quad (\\text{for } z = 2)",
    "description": "The minimum distance to which an alpha particle can approach a heavy target nucleus in a head-on collision (impact parameter b = 0, scattering angle \u03b8 = 180\u00b0), where all kinetic energy converts into electrostatic potential energy.",
    "variables": [
      {
        "symbol": "r_min",
        "meaning": "Distance of closest approach (head-on)",
        "unit": "m or fm"
      },
      {
        "symbol": "K",
        "meaning": "Initial kinetic energy of alpha particle at infinity",
        "unit": "J or MeV"
      },
      {
        "symbol": "Z",
        "meaning": "Target atomic number",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Head-on collision (b = 0, \u03b8 = 180\u00b0)",
      "Target nucleus remains essentially stationary (M_target \u226b m_\u03b1)",
      "Non-relativistic alpha particle"
    ],
    "examApplication": "Estimating an upper bound for the nuclear radius of target atoms.",
    "iiserTips": "r_min \u221d Z / K. Doubling alpha kinetic energy halves the closest approach distance.",
    "commonTrap": "Assuming r_min equals the physical nuclear radius; r_min is an upper bound on nuclear size, not the nuclear radius itself.",
    "crossRefs": [
      "vault-26-02",
      "vault-26-04",
      "vault-26-08"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-04",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Energy Conservation at Head-On Closest Approach",
    "latex": "K_{\\text{initial}} = U(r_{\\min}) \\iff \\frac{1}{2} m_\\alpha v^2 = \\frac{k_e (Z e)(2e)}{r_{\\min}}",
    "description": "At the turning point of a head-on collision, the radial velocity vanishes momentarily, so instantaneous kinetic energy is zero and total energy is purely Coulomb potential energy.",
    "variables": [
      {
        "symbol": "m_\u03b1",
        "meaning": "Alpha particle mass (\u2248 6.644 \u00d7 10\u207b\u00b2\u2077 kg)",
        "unit": "kg"
      },
      {
        "symbol": "v",
        "meaning": "Initial asymptotic speed of alpha particle",
        "unit": "m/s"
      },
      {
        "symbol": "r_min",
        "meaning": "Turning point separation distance",
        "unit": "m"
      }
    ],
    "validity": [
      "Elastic Coulomb collision",
      "Target recoil negligible (M_Au / m_\u03b1 \u2248 197 / 4 \u2248 50)"
    ],
    "examApplication": "Connecting particle velocity and accelerating potential with turning distance.",
    "iiserTips": "If alpha particle is accelerated through potential V_acc: K = q V_acc = 2 e V_acc.",
    "commonTrap": "Forgetting that target nucleus also recoils slightly; for very light targets (e.g. Al), reduced mass must be used.",
    "crossRefs": [
      "vault-26-02",
      "vault-26-03"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-05",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Impact Parameter Definition",
    "latex": "b = r_{\\perp} \\quad (\\text{perpendicular offset of initial asymptotic velocity vector})",
    "description": "The perpendicular distance between the initial straight-line trajectory of the incident alpha particle (at infinity) and the center of the target nucleus.",
    "variables": [
      {
        "symbol": "b",
        "meaning": "Impact parameter",
        "unit": "m or fm"
      }
    ],
    "validity": [
      "Asymptotic initial trajectory (r \u2192 \u221e)",
      "Fixed central force field"
    ],
    "examApplication": "Determining trajectory deflection angle \u03b8 as a function of incoming alignment.",
    "iiserTips": "b = 0 corresponds to a head-on collision (\u03b8 = 180\u00b0). Large b corresponds to nearly undeflected grazing paths (\u03b8 \u2248 0\u00b0).",
    "commonTrap": "Confusing impact parameter b with distance of closest approach r_min; r_min > b for all scattering events.",
    "crossRefs": [
      "vault-26-06",
      "vault-26-07"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-06",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Rutherford Impact Parameter & Scattering Angle Relation",
    "latex": "b = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Z z e^2}{2K} \\cot\\left(\\frac{\\theta}{2}\\right) = \\frac{r_{\\min}}{2} \\cot\\left(\\frac{\\theta}{2}\\right)",
    "description": "Exact analytical relation between impact parameter b and scattering angle \u03b8 for classical repulsive Coulomb scattering against a fixed heavy nucleus.",
    "variables": [
      {
        "symbol": "b",
        "meaning": "Impact parameter",
        "unit": "m"
      },
      {
        "symbol": "\u03b8",
        "meaning": "Scattering angle (angle between initial and final velocity)",
        "unit": "rad or deg"
      },
      {
        "symbol": "K",
        "meaning": "Incident kinetic energy",
        "unit": "J or MeV"
      },
      {
        "symbol": "r_min",
        "meaning": "Head-on closest approach distance (k_e Z z e\u00b2 / K)",
        "unit": "m"
      }
    ],
    "validity": [
      "Point Coulomb potential",
      "Fixed target approximation",
      "Non-relativistic speeds"
    ],
    "examApplication": "Calculating the impact parameter required to produce a specific deflection angle (e.g. \u03b8 = 90\u00b0 or \u03b8 = 60\u00b0).",
    "iiserTips": "At \u03b8 = 90\u00b0: cot(45\u00b0) = 1, so b = r_min / 2. At \u03b8 = 60\u00b0: cot(30\u00b0) = \u221a3, so b = (\u221a3/2) r_min.",
    "commonTrap": "Using tan(\u03b8/2) instead of cot(\u03b8/2). Smaller b produces LARGER \u03b8 (cot is decreasing).",
    "crossRefs": [
      "vault-26-03",
      "vault-26-05",
      "vault-26-07"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-07",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Scattering Angle from Impact Parameter",
    "latex": "\\theta = 2 \\cot^{-1}\\left(\\frac{2 b K}{k_e Z z e^2}\\right) = 2 \\tan^{-1}\\left(\\frac{k_e Z z e^2}{2 K b}\\right)",
    "description": "Explicit formula for the deflection angle \u03b8 as a function of impact parameter b and kinetic energy K.",
    "variables": [
      {
        "symbol": "\u03b8",
        "meaning": "Scattering deflection angle",
        "unit": "rad or deg"
      },
      {
        "symbol": "b",
        "meaning": "Impact parameter (b > 0)",
        "unit": "m"
      }
    ],
    "validity": [
      "b > 0 (for b = 0, \u03b8 = 180\u00b0 limit)",
      "Classical repulsive Coulomb scattering"
    ],
    "examApplication": "Determining angular deflection for off-center alpha particle trajectories.",
    "iiserTips": "As b \u2192 0, argument of arctan \u2192 \u221e, giving \u03b8 \u2192 2(90\u00b0) = 180\u00b0 (backward rebound).",
    "commonTrap": "Inverting the fraction inside the arctan function.",
    "crossRefs": [
      "vault-26-05",
      "vault-26-06"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-08",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Closest Approach for Non-Zero Impact Parameter",
    "latex": "r_{\\min}(b) = \\frac{A_C + \\sqrt{A_C^2 + 4 K^2 b^2}}{2K} \\quad \\text{where } A_C = k_e Z z e^2",
    "description": "The exact minimum distance of approach between projectile and nucleus when the impact parameter b is non-zero, derived from conservation of energy and angular momentum.",
    "variables": [
      {
        "symbol": "r_min(b)",
        "meaning": "Periapsis distance (closest approach for arbitrary b)",
        "unit": "m"
      },
      {
        "symbol": "A_C",
        "meaning": "Coulomb parameter (k_e Z z e\u00b2)",
        "unit": "J\u00b7m"
      },
      {
        "symbol": "b",
        "meaning": "Impact parameter",
        "unit": "m"
      },
      {
        "symbol": "K",
        "meaning": "Initial kinetic energy",
        "unit": "J"
      }
    ],
    "validity": [
      "All impact parameters b \u2265 0",
      "At b = 0, reduces to r_min = A_C / K"
    ],
    "examApplication": "Advanced problems evaluating whether an alpha particle with b > 0 can enter the nuclear force range.",
    "iiserTips": "When b > 0, the particle never stops completely; at periapsis, velocity is purely tangential.",
    "commonTrap": "Assuming r_min = b; r_min is strictly greater than b because electrostatic repulsion pushes the orbit outward.",
    "crossRefs": [
      "vault-26-03",
      "vault-26-06"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-09",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Rutherford Differential Scattering Cross-Section",
    "latex": "\\frac{d\\sigma}{d\\Omega} = \\left(\\frac{1}{4\\pi\\varepsilon_0} \\frac{Z z e^2}{4K}\\right)^2 \\frac{1}{\\sin^4(\\theta/2)}",
    "description": "Rutherford's celebrated scattering cross-section formula describing the probability of an alpha particle being scattered into a unit solid angle d\u03a9 at angle \u03b8.",
    "variables": [
      {
        "symbol": "d\u03c3/d\u03a9",
        "meaning": "Differential scattering cross-section",
        "unit": "m\u00b2/sr or barns/sr"
      },
      {
        "symbol": "\u03b8",
        "meaning": "Scattering angle",
        "unit": "rad or deg"
      },
      {
        "symbol": "d\u03a9",
        "meaning": "Element of solid angle (2\u03c0 sin \u03b8 d\u03b8)",
        "unit": "sr"
      },
      {
        "symbol": "K",
        "meaning": "Alpha particle kinetic energy",
        "unit": "J"
      }
    ],
    "validity": [
      "Pure Coulomb field",
      "Single scattering in thin foil",
      "\u03b8 > 0 (diverges at \u03b8 \u2192 0 due to infinite Coulomb range)"
    ],
    "examApplication": "Comparing scattering probabilities across different angles and kinetic energies.",
    "iiserTips": "Number of scattered particles N(\u03b8) \u221d 1 / sin\u2074(\u03b8/2). Rapid mental check: sin(30\u00b0) = 1/2, sin(45\u00b0) = 1/\u221a2.",
    "commonTrap": "Using sin\u2074(\u03b8) instead of sin\u2074(\u03b8/2); the half-angle is vital!",
    "crossRefs": [
      "vault-26-10",
      "vault-26-11"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-10",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Angular Ratio of Scattered Alpha Particles",
    "latex": "\\frac{N(\\theta_1)}{N(\\theta_2)} = \\frac{\\sin^4(\\theta_2 / 2)}{\\sin^4(\\theta_1 / 2)}",
    "description": "Ratio of detector counts at two different scattering angles for identical incident beam intensity, foil thickness, and detector aperture.",
    "variables": [
      {
        "symbol": "N(\u03b8)",
        "meaning": "Number of alpha particles scattered per unit area at angle \u03b8",
        "unit": "count"
      },
      {
        "symbol": "\u03b8_1, \u03b8_2",
        "meaning": "Two comparison scattering angles",
        "unit": "deg"
      }
    ],
    "validity": [
      "Constant beam flux and foil thickness",
      "Detector subtends identical solid angle \u0394\u03a9"
    ],
    "examApplication": "Standard numerical problems comparing detector counts at 60\u00b0, 90\u00b0, and 120\u00b0.",
    "iiserTips": "Example: Comparing 60\u00b0 and 90\u00b0: sin(30\u00b0) = 1/2, sin(45\u00b0) = 1/\u221a2. Ratio N(60\u00b0)/N(90\u00b0) = (1/\u221a2)\u2074 / (1/2)\u2074 = (1/4) / (1/16) = 4.",
    "commonTrap": "Inverting the ratio; smaller angle \u03b8 has MUCH LARGER count rate N(\u03b8).",
    "crossRefs": [
      "vault-26-09",
      "vault-26-11"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-11",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Energy & Nuclear Charge Scaling of Scattering Counts",
    "latex": "N(\\theta) \\propto \\frac{Z^2 n_t t}{K^2 \\sin^4(\\theta/2)}",
    "description": "Comprehensive scaling law for the number of scattered alpha particles as a function of target atomic number Z, foil thickness t, target atom density n_t, and incident energy K.",
    "variables": [
      {
        "symbol": "N(\u03b8)",
        "meaning": "Scattered particle count",
        "unit": "count"
      },
      {
        "symbol": "Z",
        "meaning": "Target atomic number",
        "unit": "dimensionless"
      },
      {
        "symbol": "t",
        "meaning": "Foil thickness",
        "unit": "m"
      },
      {
        "symbol": "K",
        "meaning": "Alpha particle kinetic energy",
        "unit": "J"
      }
    ],
    "validity": [
      "Thin foil (single scattering condition)",
      "Fixed detector geometry"
    ],
    "examApplication": "Predicting how count rate changes if foil thickness is doubled or projectile energy is halved.",
    "iiserTips": "N(\u03b8) \u221d 1/K\u00b2. Doubling kinetic energy drops scattering count rate by a factor of 4 at any fixed angle.",
    "commonTrap": "Assuming count rate is proportional to K; higher energy particles deflect LESS, so N(\u03b8) drops as 1/K\u00b2.",
    "crossRefs": [
      "vault-26-09",
      "vault-26-10"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-12",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Atomic Scale versus Nuclear Scale",
    "latex": "r_{\\text{atom}} \\sim 10^{-10}\\text{ m} \\quad \\gg \\quad r_{\\text{nucleus}} \\sim 10^{-15}\\text{ m} \\quad \\left(\\text{Ratio } \\sim 10^5\\right)",
    "description": "Order of magnitude comparison showing that the atomic radius (~ 0.1 nm = 1 \u00c5) is approximately 100,000 times larger than the nuclear radius (~ 1 to 10 fm).",
    "variables": [
      {
        "symbol": "r_atom",
        "meaning": "Atomic radius order of magnitude",
        "unit": "m (~10\u207b\u00b9\u2070 m)"
      },
      {
        "symbol": "r_nucleus",
        "meaning": "Nuclear radius order of magnitude",
        "unit": "m (~10\u207b\u00b9\u2075 m)"
      }
    ],
    "validity": [
      "Order-of-magnitude scaling across periodic table"
    ],
    "examApplication": "Explaining why over 99.8% of alpha particles pass straight through gold foil undeflected.",
    "iiserTips": "Volume ratio: V_atom / V_nucleus ~ (10\u2075)\u00b3 = 10\u00b9\u2075! An atom is 99.9999999999999% empty space.",
    "commonTrap": "Confusing atomic radius (10\u207b\u00b9\u2070 m) with nuclear radius (10\u207b\u00b9\u2075 m).",
    "crossRefs": [
      "vault-26-03",
      "vault-26-13"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-13",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Rutherford's Planetary Nuclear Atomic Model",
    "latex": "\\text{Atom} = \\text{Tiny Dense Positive Nucleus } (r \\sim 10^{-15}\\text{ m}) + \\text{Surrounding Orbiting Electrons } (r \\sim 10^{-10}\\text{ m})",
    "description": "Rutherford's revolutionary 1911 model replacing Thomson's plum-pudding model: all positive charge and nearly all atomic mass (>99.95%) are concentrated in an ultra-dense central nucleus.",
    "variables": [
      {
        "symbol": "Nucleus",
        "meaning": "Central core containing positive charge +Ze and mass M",
        "unit": "structure"
      },
      {
        "symbol": "Electrons",
        "meaning": "Light negative particles orbiting in surrounding empty space",
        "unit": "structure"
      }
    ],
    "validity": [
      "Classical electrodynamic foundation"
    ],
    "examApplication": "Historical physics and conceptual model comparison questions.",
    "iiserTips": "Thomson model predicted max deflection < 1\u00b0; Rutherford's observation of deflections > 90\u00b0 necessitated a dense nucleus.",
    "commonTrap": "Thinking electrons in Rutherford's model occupy quantised shells; Rutherford's model had arbitrary classical orbits.",
    "crossRefs": [
      "vault-26-12",
      "vault-26-14"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-14",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Limitation 1: Classical Electromagnetic Radiation Collapse",
    "latex": "a = \\frac{v^2}{r} \\neq 0 \\implies P_{\\text{Larmor}} = \\frac{e^2 a^2}{6\\pi\\varepsilon_0 c^3} > 0 \\implies \\tau_{\\text{collapse}} \\sim 10^{-11}\\text{ s}",
    "description": "According to Maxwell's classical electrodynamics, an accelerating electron must continuously radiate electromagnetic energy, lose orbital radius, and spiral into the nucleus within ~ 10\u207b\u00b9\u00b9 seconds.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Centripetal acceleration (v\u00b2/r)",
        "unit": "m/s\u00b2"
      },
      {
        "symbol": "P_Larmor",
        "meaning": "Radiated electromagnetic power (Larmor formula)",
        "unit": "W"
      },
      {
        "symbol": "\u03c4_collapse",
        "meaning": "Classical spiral collapse lifetime (~10\u207b\u00b9\u00b9 s)",
        "unit": "s"
      }
    ],
    "validity": [
      "Strict classical electrodynamics prediction (refuted by real atomic stability)"
    ],
    "examApplication": "Key conceptual assertion-reason question on why the Rutherford model collapsed classically.",
    "iiserTips": "Classical physics predicts matter cannot exist for more than a hundredth of a nanosecond! Bohr solved this by postulating non-radiating stationary states.",
    "commonTrap": "Thinking electrons in stable circular orbits have zero acceleration; they have centripetal acceleration a = v\u00b2/r.",
    "crossRefs": [
      "vault-26-13",
      "vault-26-15",
      "vault-26-21"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-15",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Limitation 2: Inability to Explain Discrete Line Spectra",
    "latex": "\\text{Continuous Orbit Decay} \\implies \\text{Continuous Frequency Radiation} \\quad (\\text{Contradicts Discrete Line Spectra})",
    "description": "As the classical electron spirals inward, its orbital revolution frequency changes continuously, which should produce a continuous emission spectrum, directly contradicting sharp discrete line spectra.",
    "variables": [
      {
        "symbol": "f_orbit",
        "meaning": "Classical revolution frequency (continuously increasing as r shrinks)",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Classical electrodynamic deduction"
    ],
    "examApplication": "Explaining the necessity of Bohr's transition quantum postulate.",
    "iiserTips": "Rutherford's model fails on two counts: (1) atomic stability, and (2) discrete spectral lines.",
    "commonTrap": "Stating that Rutherford's model predicted discrete line spectra; it predicted a continuous spectrum.",
    "crossRefs": [
      "vault-26-14",
      "vault-26-16",
      "vault-26-23"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-16",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Geiger-Marsden Foil Experiment Parameters",
    "latex": "t_{\\text{Au}} \\approx 2.1 \\times 10^{-7}\\text{ m} \\approx 210\\text{ nm} \\quad (\\sim 400 \\text{ atomic layers})",
    "description": "Hans Geiger and Ernest Marsden used thin gold foil (~ 2.1 \u00d7 10\u207b\u2077 m) and 5.5 MeV alpha particles from Bismuth-214, observing that only about 1 in 8,000 alpha particles deflected by more than 90\u00b0.",
    "variables": [
      {
        "symbol": "t_Au",
        "meaning": "Gold foil thickness (~ 210 nm)",
        "unit": "m"
      },
      {
        "symbol": "K_\u03b1",
        "meaning": "Alpha particle kinetic energy (5.5 MeV)",
        "unit": "MeV"
      },
      {
        "symbol": "1 in 8000",
        "meaning": "Fraction of particles scattered backward (\u03b8 > 90\u00b0)",
        "unit": "ratio"
      }
    ],
    "validity": [
      "Historical experimental parameters (1909-1911)"
    ],
    "examApplication": "Factual questions regarding foil thickness and rare large-angle scattering fraction.",
    "iiserTips": "Gold was chosen because it is the most malleable metal, enabling rolling into ultra-thin foils (~400 atoms thick).",
    "commonTrap": "Assuming thick foil was used; thick foil causes multiple scattering, obscuring single Coulomb deflections.",
    "crossRefs": [
      "vault-26-03",
      "vault-26-12"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-17",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Deviation from Rutherford Scattering at High Energy",
    "latex": "K_\\alpha > K_{\\text{critical}} \\implies r_{\\min} \\le R_{\\text{nucleus}} \\implies \\text{Strong Nuclear Force Onset}",
    "description": "When alpha particle kinetic energy is high enough that r_min penetrates the nuclear boundary (~ 10\u207b\u00b9\u2074 m), attractive strong nuclear forces take over and scattering deviates sharply from pure 1/sin\u2074(\u03b8/2) Coulomb law.",
    "variables": [
      {
        "symbol": "K_critical",
        "meaning": "Critical energy where Coulomb law breaks down",
        "unit": "MeV"
      },
      {
        "symbol": "R_nucleus",
        "meaning": "True physical nuclear radius",
        "unit": "fm"
      }
    ],
    "validity": [
      "High energy projectiles (e.g. K > 25 MeV for Gold, K > 5 MeV for light targets like Al)"
    ],
    "examApplication": "Determining the true physical size of nuclei from the breakdown threshold of Rutherford scattering.",
    "iiserTips": "Rutherford scattering breakdown provides the primary experimental method for measuring true nuclear radii R = R\u2080 A^(1/3).",
    "commonTrap": "Assuming Rutherford scattering holds at all arbitrarily high energies; nuclear forces alter scattering at high energy.",
    "crossRefs": [
      "vault-26-03",
      "vault-26-09"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-18",
    "chapterId": 26,
    "moduleId": 1,
    "category": "Rutherford Scattering",
    "title": "Nuclear Radius Empirical Relation",
    "latex": "R = R_0 A^{1/3} \\quad \\text{where } R_0 \\approx 1.2 \\times 10^{-15}\\text{ m} = 1.2\\text{ fm}",
    "description": "Empirical formula for the radius of a nucleus with mass number A, establishing that nuclear volume is directly proportional to mass number A (constant nuclear density).",
    "variables": [
      {
        "symbol": "R",
        "meaning": "Nuclear radius",
        "unit": "fm (10\u207b\u00b9\u2075 m)"
      },
      {
        "symbol": "R_0",
        "meaning": "Nuclear radius constant (\u2248 1.2 fm)",
        "unit": "fm"
      },
      {
        "symbol": "A",
        "meaning": "Mass number (total nucleons: protons + neutrons)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Medium to heavy nuclei (A > 10)",
      "Spherical nucleus approximation"
    ],
    "examApplication": "Comparing true nuclear radius with distance of closest approach.",
    "iiserTips": "For Gold-197: R = 1.2 \u00d7 (197)^(1/3) \u2248 1.2 \u00d7 5.82 \u2248 7.0 fm. Closest approach for 5 MeV alpha is ~ 45 fm > 7 fm, so 5 MeV alphas never touch the gold nucleus!",
    "commonTrap": "Confusing mass number A with atomic number Z.",
    "crossRefs": [
      "vault-26-03",
      "vault-26-12",
      "vault-26-17"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-19",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Continuous Spectrum vs Line Spectrum",
    "latex": "\\begin{cases} \\text{Continuous Spectrum:} & \\text{Broad unbroken wavelength band (Incandescent solids/liquids)} \\\\ \\text{Line Spectrum:} & \\text{Isolated sharp discrete wavelengths (Excited low-pressure gases)} \\end{cases}",
    "description": "Fundamental physical classification of electromagnetic emission spectra. Continuous spectra arise from collective dense thermal emitters; line spectra arise from isolated atomic quantum transitions.",
    "variables": [
      {
        "symbol": "Continuous",
        "meaning": "All wavelengths present across an interval (e.g. blackbody lamp)",
        "unit": "spectrum"
      },
      {
        "symbol": "Line",
        "meaning": "Discrete monochromatic wavelengths characteristic of atomic element",
        "unit": "spectrum"
      }
    ],
    "validity": [
      "Low pressure atomic gases for discrete line spectra"
    ],
    "examApplication": "Identifying spectroscopic signatures of isolated atoms versus bulk matter.",
    "iiserTips": "Atomic spectra act as atomic 'fingerprints': every chemical element produces an entirely unique set of spectral lines.",
    "commonTrap": "Thinking hot gases produce continuous spectra; low-density atomic gases always produce line spectra.",
    "crossRefs": [
      "vault-26-20",
      "vault-26-21"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-20",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Atomic Emission Spectrum Mechanism",
    "latex": "E_{\\text{higher}} \\xrightarrow{\\text{de-excitation}} E_{\\text{lower}} + \\text{Photon } (h\\nu)",
    "description": "When electrons in an excited gas drop from higher discrete energy levels to lower levels, photons of precise energies matching level differences are emitted, forming bright lines on a dark background.",
    "variables": [
      {
        "symbol": "E_higher",
        "meaning": "Initial excited state energy",
        "unit": "eV or J"
      },
      {
        "symbol": "E_lower",
        "meaning": "Final lower state energy",
        "unit": "eV or J"
      },
      {
        "symbol": "h nu",
        "meaning": "Energy of emitted photon",
        "unit": "eV or J"
      }
    ],
    "validity": [
      "Downward radiative electronic transition",
      "Spontaneous or stimulated emission"
    ],
    "examApplication": "Connecting bright emission lines to specific downward quantum transitions.",
    "iiserTips": "Emission lines appear as bright colored lines against a completely dark background in a spectroscope.",
    "commonTrap": "Thinking emission can occur from ground state; an atom must first be excited to emit radiation.",
    "crossRefs": [
      "vault-26-21",
      "vault-26-22"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-21",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Atomic Absorption Spectrum Mechanism",
    "latex": "E_{\\text{lower}} + \\text{Photon } (h\\nu) \\xrightarrow{\\text{excitation}} E_{\\text{higher}} \\quad (\\text{if } h\\nu = E_{\\text{higher}} - E_{\\text{lower}})",
    "description": "When continuous white light passes through a cool, unexcited gas, atoms absorb precisely those photon energies matching allowed upward transitions, producing dark absorption lines on a bright background.",
    "variables": [
      {
        "symbol": "h nu",
        "meaning": "Energy of absorbed photon (must exactly match energy difference)",
        "unit": "eV"
      },
      {
        "symbol": "Dark lines",
        "meaning": "Deficit of transmitted photons at resonant frequencies (Fraunhofer lines)",
        "unit": "spectrum"
      }
    ],
    "validity": [
      "Incident continuous spectrum passing through absorbing atomic gas"
    ],
    "examApplication": "Explaining dark Fraunhofer lines in the solar spectrum.",
    "iiserTips": "An atom can only absorb photons whose energies match an allowed upward jump from an OCCUPIED lower state (normally n = 1 at room temp).",
    "commonTrap": "Assuming cool hydrogen gas absorbs visible Balmer lines; at room temperature, all H atoms are in n = 1, so only Lyman UV lines are absorbed!",
    "crossRefs": [
      "vault-26-20",
      "vault-26-22",
      "vault-26-26"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-22",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Photon Energy in Radiative Atomic Transitions",
    "latex": "E_\\gamma = h\\nu = \\frac{hc}{\\lambda} = |E_i - E_f|",
    "description": "The fundamental quantum bridge relating photon energy, radiation frequency, and wavelength directly to the difference between two stationary atomic energy levels.",
    "variables": [
      {
        "symbol": "E_gamma",
        "meaning": "Photon energy",
        "unit": "eV or J"
      },
      {
        "symbol": "h",
        "meaning": "Planck's constant (6.626 \u00d7 10\u207b\u00b3\u2074 J\u00b7s)",
        "unit": "J\u00b7s"
      },
      {
        "symbol": "\u03bd",
        "meaning": "Radiation frequency",
        "unit": "Hz"
      },
      {
        "symbol": "\u03bb",
        "meaning": "Radiation wavelength",
        "unit": "m or nm"
      },
      {
        "symbol": "E_i, E_f",
        "meaning": "Initial and final electronic energy levels",
        "unit": "eV"
      }
    ],
    "validity": [
      "Single photon dipole transition",
      "Conservation of energy in isolated atom"
    ],
    "examApplication": "Calculating transition wavelengths given atomic energy levels.",
    "iiserTips": "Quick formula: \u03bb(nm) \u2248 1239.84 / \u0394E(eV) \u2248 1240 / \u0394E(eV).",
    "commonTrap": "Inverting the relationship; higher transition energy \u0394E produces SHORTER wavelength \u03bb.",
    "crossRefs": [
      "vault-26-20",
      "vault-26-21",
      "vault-26-23"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-23",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Transition Frequency Formula",
    "latex": "\\nu = \\frac{E_i - E_f}{h} \\quad (\\text{for emission, } E_i > E_f)",
    "description": "Bohr's third postulate (frequency condition): the frequency of emitted radiation equals the energy difference divided by Planck's constant.",
    "variables": [
      {
        "symbol": "\u03bd",
        "meaning": "Transition frequency",
        "unit": "Hz (s\u207b\u00b9)"
      },
      {
        "symbol": "E_i - E_f",
        "meaning": "Energy lost by the atom during de-excitation",
        "unit": "J"
      }
    ],
    "validity": [
      "Bohr frequency condition",
      "Linear quantum optics"
    ],
    "examApplication": "Converting energy gaps directly into spectral frequencies.",
    "iiserTips": "Ensure E_i - E_f is converted from eV to Joules (multiply by 1.602 \u00d7 10\u207b\u00b9\u2079) before dividing by h in J\u00b7s.",
    "commonTrap": "Confusing transition frequency \u03bd with electron orbital revolution frequency f_orbit; they are NOT equal!",
    "crossRefs": [
      "vault-26-22",
      "vault-26-24",
      "vault-26-38"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-24",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Transition Wavenumber Definition",
    "latex": "\\tilde{\\nu} = \\bar{\\nu} = \\frac{1}{\\lambda} = \\frac{\\nu}{c} = \\frac{E_i - E_f}{hc}",
    "description": "Wavenumber represents the number of waves per unit length in vacuum, widely used in spectroscopy and Rydberg calculations.",
    "variables": [
      {
        "symbol": "tilde(nu)",
        "meaning": "Spectroscopic wavenumber",
        "unit": "m\u207b\u00b9 (or cm\u207b\u00b9)"
      },
      {
        "symbol": "\u03bb",
        "meaning": "Vacuum wavelength",
        "unit": "m"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Vacuum propagation",
      "SI unit is m\u207b\u00b9, experimental spectroscopy commonly uses cm\u207b\u00b9 (1 cm\u207b\u00b9 = 100 m\u207b\u00b9)"
    ],
    "examApplication": "Direct output of the Rydberg formula (1/\u03bb = R_H(...)).",
    "iiserTips": "Wavenumber is directly proportional to transition energy: \u0394E = hc * tilde(nu).",
    "commonTrap": "Mixing units: if using cm\u207b\u00b9, convert to m\u207b\u00b9 by multiplying by 100 before computing wavelength in meters.",
    "crossRefs": [
      "vault-26-22",
      "vault-26-47"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-25",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Equivalence of Absorption and Emission Energy for Level Pair",
    "latex": "|\\Delta E_{\\text{emission}}| = |\\Delta E_{\\text{absorption}}| \\implies \\lambda_{\\text{emission}} = \\lambda_{\\text{absorption}}",
    "description": "In an isolated atom, the energy difference between two stationary levels is identical whether an electron transitions downward (emission) or upward (absorption).",
    "variables": [
      {
        "symbol": "lambda",
        "meaning": "Common spectral wavelength for the transition pair",
        "unit": "nm"
      }
    ],
    "validity": [
      "Isolated atom approximation",
      "Negligible atomic recoil during emission/absorption"
    ],
    "examApplication": "Kirchhoff's law of radiation and reversal of spectral lines.",
    "iiserTips": "Every absorption line matches an emission line, but not every emission line appears in room-temperature absorption (because excited states are unoccupied).",
    "commonTrap": "Expecting room-temperature hydrogen gas to absorb Balmer lines; room-temperature absorption shows only Lyman lines.",
    "crossRefs": [
      "vault-26-20",
      "vault-26-21",
      "vault-26-26"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-26",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Spectral Line Intensity & Transition Probability",
    "latex": "I_{\\text{line}} \\propto N_{\\text{initial}} \\cdot A_{if} \\cdot h\\nu_{if}",
    "description": "The observed brightness of a spectral line depends on the population of the initial excited level N_initial, Einstein's spontaneous transition probability A_if, and the photon energy.",
    "variables": [
      {
        "symbol": "I_line",
        "meaning": "Observed spectral line intensity",
        "unit": "W/sr"
      },
      {
        "symbol": "N_initial",
        "meaning": "Number of atoms residing in the initial upper state",
        "unit": "count"
      },
      {
        "symbol": "A_if",
        "meaning": "Einstein A coefficient (spontaneous transition rate)",
        "unit": "s\u207b\u00b9"
      }
    ],
    "validity": [
      "Optical emission spectroscopy",
      "Thermal or discharge population"
    ],
    "examApplication": "Explaining why some spectral lines (e.g. H-alpha) are dazzlingly bright while others are faint.",
    "iiserTips": "The Bohr formula predicts line wavelengths, but NOT line intensities; intensities require quantum transition probabilities.",
    "commonTrap": "Assuming all mathematically allowed transitions produce equal intensity lines.",
    "crossRefs": [
      "vault-26-20",
      "vault-26-22"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-27",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Concept of Spectral Series",
    "latex": "\\text{Spectral Series} = \\{\\text{All radiative transitions terminating at a shared lower level } n_1\\}",
    "description": "A spectral series is a family of spectral lines grouped by their common final quantum state n_1 (e.g. n_1 = 1 for Lyman, n_1 = 2 for Balmer).",
    "variables": [
      {
        "symbol": "n_1",
        "meaning": "Common lower principal quantum number for the series",
        "unit": "integer"
      },
      {
        "symbol": "n_2",
        "meaning": "Initial upper level (n_2 = n_1 + 1, n_1 + 2, ...)",
        "unit": "integer"
      }
    ],
    "validity": [
      "Hydrogen and hydrogenic line spectra"
    ],
    "examApplication": "Immediate classification of any transition by its terminating lower level.",
    "iiserTips": "Always look at the lower level n_1! A transition from n = 5 to n = 1 is Lyman; n = 5 to n = 2 is Balmer; n = 5 to n = 3 is Paschen.",
    "commonTrap": "Categorizing series by the upper level n_2; series is strictly determined by lower level n_1.",
    "crossRefs": [
      "vault-26-22",
      "vault-26-48",
      "vault-26-49"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-28",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Johann Balmer's Empirical Formula (1885)",
    "latex": "\\lambda = B \\left(\\frac{n^2}{n^2 - 4}\\right) = B \\left(\\frac{n^2}{n^2 - 2^2}\\right) \\quad \\text{for } n = 3, 4, 5, 6 \\quad (B \\approx 364.56\\text{ nm})",
    "description": "Historical mathematical formula discovered by Swiss schoolteacher Johann Balmer in 1885 that fitted the four visible wavelengths of hydrogen with extraordinary precision.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Balmer's constant (\u2248 364.56 nm, the series limit)",
        "unit": "nm"
      },
      {
        "symbol": "n",
        "meaning": "Integer (3 for H-\u03b1, 4 for H-\u03b2, 5 for H-\u03b3, 6 for H-\u03b4)",
        "unit": "integer"
      }
    ],
    "validity": [
      "Historical predecessor to Rydberg formula for Balmer series"
    ],
    "examApplication": "Historical physics questions and understanding how empirical formulas stimulated Bohr's theory.",
    "iiserTips": "Balmer's formula was purely empirical until Bohr derived it from first physical principles in 1913.",
    "commonTrap": "Confusing Balmer's constant B (364.56 nm) with the Rydberg constant R_H (1.097 \u00d7 10\u2077 m\u207b\u00b9); notice B = 4 / R_H.",
    "crossRefs": [
      "vault-26-27",
      "vault-26-47",
      "vault-26-49"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-29",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Atomic Recoil in Photon Emission (Precision Conservation)",
    "latex": "E_\\gamma = \\Delta E - \\frac{(\\Delta E)^2}{2 M_{\\text{atom}} c^2} \\approx \\Delta E \\quad (\\text{Recoil fraction } \\sim 10^{-9})",
    "description": "By momentum conservation, when an atom emits a photon of momentum p = E_gamma/c, the atom recoils with kinetic energy K_recoil = p\u00b2/(2M). The emitted photon energy is slightly less than \u0394E by the recoil energy.",
    "variables": [
      {
        "symbol": "K_recoil",
        "meaning": "Recoil kinetic energy of atom (p\u00b2 / 2M)",
        "unit": "eV (~ 10\u207b\u2078 eV for H)"
      },
      {
        "symbol": "M_atom",
        "meaning": "Mass of entire emitting atom",
        "unit": "kg"
      }
    ],
    "validity": [
      "Exact conservation of 4-momentum in free atom emission"
    ],
    "examApplication": "Advanced conceptual and numerical questions on atomic recoil energy.",
    "iiserTips": "For hydrogen Lyman-alpha (\u0394E = 10.2 eV): recoil energy is only ~ 5.5 \u00d7 10\u207b\u2078 eV, which is negligible for optical transitions.",
    "commonTrap": "Worrying about recoil in standard Bohr calculations; recoil is negligible for optical transitions (though crucial in M\u00f6ssbauer gamma rays).",
    "crossRefs": [
      "vault-26-22",
      "vault-26-23"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-30",
    "chapterId": 26,
    "moduleId": 2,
    "category": "Atomic Spectra",
    "title": "Quantum Failure of Classical Spectral Modeling",
    "latex": "\\text{Classical Physics: Continuously variable orbits} \\implies \\text{No discrete frequencies possible}",
    "description": "Classical physics allows an infinite continuum of orbital radii and orbital frequencies, making it fundamentally incapable of explaining why atoms emit only sharp, discrete, reproducible frequencies.",
    "variables": [
      {
        "symbol": "Discrete spectrum",
        "meaning": "Direct manifestation of discrete stationary energy eigenvalues",
        "unit": "quantum phenomenon"
      }
    ],
    "validity": [
      "Universal across all atomic and molecular systems"
    ],
    "examApplication": "Theoretical justification for the introduction of quantum postulates.",
    "iiserTips": "Atomic line spectra were the primary empirical proof that classical continuous mechanics fails at atomic scales.",
    "commonTrap": "Attributing discrete lines to instrumental resolution; discrete lines are fundamental quantum reality.",
    "crossRefs": [
      "vault-26-15",
      "vault-26-31"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-31",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Bohr Postulate 1: Stationary Non-Radiating States",
    "latex": "\\text{Electrons orbit in permitted discrete 'stationary states' without radiating electromagnetic energy}",
    "description": "Niels Bohr's radical 1913 postulate overcoming classical collapse: in specific allowed circular orbits, the electron does not emit electromagnetic radiation despite continuous centripetal acceleration.",
    "variables": [
      {
        "symbol": "Stationary State",
        "meaning": "Quantum orbit of constant energy where radiative decay is forbidden",
        "unit": "quantum state"
      }
    ],
    "validity": [
      "One-electron Coulomb systems",
      "Classical radiation physics suspended in stationary states"
    ],
    "examApplication": "Fundamental conceptual postulate explaining atomic mechanical stability.",
    "iiserTips": "Stationary does NOT mean the electron is at rest; it means the ORBITAL ENERGY is constant in time.",
    "commonTrap": "Thinking the electron stops moving; the electron moves with high speed (~ 10\u2076 m/s) but does not radiate.",
    "crossRefs": [
      "vault-26-14",
      "vault-26-32",
      "vault-26-33"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-32",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Bohr Postulate 2: Quantisation of Angular Momentum",
    "latex": "L_n = m_e v_n r_n = n \\hbar = \\frac{n h}{2\\pi} \\quad \\text{for } n = 1, 2, 3, \\dots",
    "description": "The orbital angular momentum of an electron in an allowed orbit can only take values that are integral multiples of the reduced Planck constant hbar = h/(2pi).",
    "variables": [
      {
        "symbol": "L_n",
        "meaning": "Orbital angular momentum in nth orbit",
        "unit": "J\u00b7s or kg\u00b7m\u00b2/s"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron rest mass (9.109 \u00d7 10\u207b\u00b3\u00b9 kg)",
        "unit": "kg"
      },
      {
        "symbol": "v_n",
        "meaning": "Orbital electron speed in nth orbit",
        "unit": "m/s"
      },
      {
        "symbol": "r_n",
        "meaning": "Radius of nth circular orbit",
        "unit": "m"
      },
      {
        "symbol": "n",
        "meaning": "Principal quantum number (n = 1, 2, 3, ...)",
        "unit": "integer"
      },
      {
        "symbol": "hbar",
        "meaning": "Reduced Planck's constant (h / 2\u03c0 \u2248 1.055 \u00d7 10\u207b\u00b3\u2074 J\u00b7s)",
        "unit": "J\u00b7s"
      }
    ],
    "validity": [
      "Bohr circular orbit model",
      "n must be a positive integer (n \u2265 1)"
    ],
    "examApplication": "Direct calculation of angular momentum for any orbit (e.g. L\u2082 = 2\u0127 = h/\u03c0).",
    "iiserTips": "For nth orbit, L_n = n \u0127. For n = 2, L = h/\u03c0. For n = 3, L = 1.5 h/\u03c0.",
    "commonTrap": "Confusing h with hbar; remember L = n * (h / 2\u03c0), NOT n * h.",
    "crossRefs": [
      "vault-26-31",
      "vault-26-34",
      "vault-26-82"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-33",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Bohr Postulate 3: Radiative Transition Energy",
    "latex": "h\\nu = E_i - E_f \\iff \\nu = \\frac{E_i - E_f}{h}",
    "description": "Radiation is emitted or absorbed only when an electron jumps discontinuously from one stationary state to another; photon energy exactly equals the energy difference between the levels.",
    "variables": [
      {
        "symbol": "h nu",
        "meaning": "Energy of emitted/absorbed photon",
        "unit": "J or eV"
      },
      {
        "symbol": "E_i",
        "meaning": "Initial stationary state energy",
        "unit": "J or eV"
      },
      {
        "symbol": "E_f",
        "meaning": "Final stationary state energy",
        "unit": "J or eV"
      }
    ],
    "validity": [
      "Discrete transition between stationary states"
    ],
    "examApplication": "Connecting energy level differences to emitted photon frequencies and wavelengths.",
    "iiserTips": "Downward jump (E_i > E_f) = emission. Upward jump (E_f > E_i) = absorption.",
    "commonTrap": "Confusing transition frequency \u03bd with orbital frequency f_orbit.",
    "crossRefs": [
      "vault-26-22",
      "vault-26-23",
      "vault-26-43"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-34",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Centripetal Coulomb Force Balance",
    "latex": "\\frac{m_e v_n^2}{r_n} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Z e^2}{r_n^2} = \\frac{k_e Z e^2}{r_n^2}",
    "description": "The electrostatic attraction between the positive nucleus (+Ze) and the negative electron (-e) provides the exact centripetal force required to sustain uniform circular orbital motion.",
    "variables": [
      {
        "symbol": "m_e v_n\u00b2 / r_n",
        "meaning": "Required centripetal force",
        "unit": "N"
      },
      {
        "symbol": "k_e Z e\u00b2 / r_n\u00b2",
        "meaning": "Coulomb electrostatic attraction force",
        "unit": "N"
      }
    ],
    "validity": [
      "Circular orbit",
      "Stationary nucleus approximation"
    ],
    "examApplication": "Primary dynamic equation combined with angular momentum quantisation to derive r_n and v_n.",
    "iiserTips": "Multiplying both sides by r_n gives m_e v_n\u00b2 = k_e Z e\u00b2 / r_n, which directly links kinetic energy K = 1/2 m_e v_n\u00b2 to potential energy.",
    "commonTrap": "Forgetting the atomic number Z for hydrogen-like ions.",
    "crossRefs": [
      "vault-26-32",
      "vault-26-35",
      "vault-26-45"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-35",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Bohr Radius of Hydrogen Ground State (a\u2080)",
    "latex": "a_0 = \\frac{4\\pi\\varepsilon_0 \\hbar^2}{m_e e^2} = \\frac{\\hbar^2}{k_e m_e e^2} \\approx 5.29177 \\times 10^{-11}\\text{ m} \\approx 0.529177\\text{ \\AA}",
    "description": "The fundamental natural atomic unit of length, equal to the radius of the first orbit (n = 1) of the hydrogen atom (Z = 1) under the infinite-nuclear-mass approximation.",
    "variables": [
      {
        "symbol": "a_0",
        "meaning": "First Bohr radius of hydrogen",
        "unit": "m or Angstrom"
      },
      {
        "symbol": "hbar",
        "meaning": "Reduced Planck's constant (1.0546 \u00d7 10\u207b\u00b3\u2074 J\u00b7s)",
        "unit": "J\u00b7s"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron mass",
        "unit": "kg"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      }
    ],
    "validity": [
      "Hydrogen ground state (n = 1, Z = 1)",
      "Infinite nuclear mass approximation"
    ],
    "examApplication": "Standard benchmark value for all atomic radius calculations.",
    "iiserTips": "Memorize: a\u2080 \u2248 0.529 \u00c5 = 0.0529 nm. Radius of any hydrogen orbit is r_n = 0.529 n\u00b2 \u00c5.",
    "commonTrap": "Confusing a\u2080 in meters (5.29 \u00d7 10\u207b\u00b9\u00b9 m) with Angstroms (0.529 \u00c5).",
    "crossRefs": [
      "vault-26-36",
      "vault-26-37"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-36",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Radius of nth Orbit for Hydrogen-Like Ion",
    "latex": "r_n = \\frac{n^2}{Z} a_0 = \\frac{4\\pi\\varepsilon_0 \\hbar^2 n^2}{m_e Z e^2} \\approx 0.529177 \\frac{n^2}{Z}\\text{ \\AA}",
    "description": "General formula for the radius of the nth circular orbit of a one-electron ion of nuclear charge +Ze.",
    "variables": [
      {
        "symbol": "r_n",
        "meaning": "Radius of nth orbit",
        "unit": "Angstrom or m"
      },
      {
        "symbol": "n",
        "meaning": "Principal quantum number (1, 2, 3, ...)",
        "unit": "integer"
      },
      {
        "symbol": "Z",
        "meaning": "Atomic number of the nucleus",
        "unit": "dimensionless"
      },
      {
        "symbol": "a_0",
        "meaning": "First Bohr radius (0.529 \u00c5)",
        "unit": "Angstrom"
      }
    ],
    "validity": [
      "One-electron (hydrogenic) ions: H (Z=1), He\u207a (Z=2), Li\u00b2\u207a (Z=3), Be\u00b3\u207a (Z=4)"
    ],
    "examApplication": "Computing orbital radii for any hydrogenic state.",
    "iiserTips": "For Hydrogen (Z = 1): r\u2081 = a\u2080, r\u2082 = 4a\u2080, r\u2083 = 9a\u2080, r\u2084 = 16a\u2080. Radii scale as consecutive squares 1 : 4 : 9 : 16.",
    "commonTrap": "Writing r_n \u221d n / Z instead of n\u00b2 / Z.",
    "crossRefs": [
      "vault-26-35",
      "vault-26-37",
      "vault-26-52"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-37",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Orbital Radius Scaling Relations",
    "latex": "r_n \\propto n^2 \\quad (\\text{fixed } Z) \\quad \\text{and} \\quad r_n \\propto \\frac{1}{Z} \\quad (\\text{fixed } n)",
    "description": "The orbital radius grows quadratically with principal quantum number n and contracts inversely with nuclear charge Z.",
    "variables": [
      {
        "symbol": "n\u00b2",
        "meaning": "Quadratic growth factor with orbit number",
        "unit": "ratio"
      },
      {
        "symbol": "1/Z",
        "meaning": "Inverse contraction factor with nuclear charge",
        "unit": "ratio"
      }
    ],
    "validity": [
      "All hydrogen-like ions"
    ],
    "examApplication": "Ratio comparison problems: e.g. finding the ratio of r\u2083(Li\u00b2\u207a) to r\u2081(H).",
    "iiserTips": "Example: r\u2083(Li\u00b2\u207a) = (3\u00b2 / 3) a\u2080 = 3 a\u2080, so r\u2083(Li\u00b2\u207a) / r\u2081(H) = 3.",
    "commonTrap": "Thinking higher nuclear charge makes the atom larger; greater positive charge pulls electrons TIGHTER, making orbits smaller!",
    "crossRefs": [
      "vault-26-36",
      "vault-26-52"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-38",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Orbital Speed in nth Bohr Orbit",
    "latex": "v_n = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Z e^2}{n \\hbar} = \\frac{k_e Z e^2}{n \\hbar} = v_1 \\left(\\frac{Z}{n}\\right)",
    "description": "The orbital speed of an electron in the nth stationary orbit of a hydrogen-like atom with nuclear charge Z.",
    "variables": [
      {
        "symbol": "v_n",
        "meaning": "Orbital speed in nth orbit",
        "unit": "m/s"
      },
      {
        "symbol": "v_1",
        "meaning": "Ground state orbital speed in hydrogen (\u2248 2.188 \u00d7 10\u2076 m/s)",
        "unit": "m/s"
      },
      {
        "symbol": "Z",
        "meaning": "Nuclear charge number",
        "unit": "dimensionless"
      },
      {
        "symbol": "n",
        "meaning": "Principal quantum number",
        "unit": "integer"
      }
    ],
    "validity": [
      "Non-relativistic domain (v_n \u226a c, holds for Z \u226a 137)"
    ],
    "examApplication": "Calculating electron orbital speeds and checking non-relativistic approximations.",
    "iiserTips": "v_n \u221d Z / n. In higher orbits, the electron moves SLOWER! v\u2081 : v\u2082 : v\u2083 = 1 : 1/2 : 1/3.",
    "commonTrap": "Assuming electrons move faster in outer orbits; outer orbits have weaker Coulomb force, so orbital speed is LOWER.",
    "crossRefs": [
      "vault-26-39",
      "vault-26-40"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-39",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Hydrogen Ground-State Speed & Fine-Structure Constant (\u03b1)",
    "latex": "v_1 = \\alpha c = \\frac{e^2}{4\\pi\\varepsilon_0 \\hbar c} c \\approx \\frac{c}{137.036} \\approx 2.18769 \\times 10^6\\text{ m/s}",
    "description": "In the ground state of hydrogen, the electron moves at exactly the fine-structure constant fraction \u03b1 \u2248 1/137 of the speed of light (~ 0.73% of c).",
    "variables": [
      {
        "symbol": "v_1",
        "meaning": "Hydrogen ground state speed",
        "unit": "m/s"
      },
      {
        "symbol": "\u03b1",
        "meaning": "Fine-structure constant (k_e e\u00b2 / (\u0127 c) \u2248 1/137.036)",
        "unit": "dimensionless"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Hydrogen n = 1, Z = 1"
    ],
    "examApplication": "Theoretical questions connecting atomic speed to fundamental quantum electrodynamic constants.",
    "iiserTips": "v_1 \u2248 2.19 \u00d7 10\u2076 m/s. Relativistic effects are (v/c)\u00b2 ~ (1/137)\u00b2 ~ 5 \u00d7 10\u207b\u2075 (< 0.01%), validating non-relativistic mechanics for hydrogen.",
    "commonTrap": "Thinking v_1 is close to speed of light; it is less than 1% of c in hydrogen.",
    "crossRefs": [
      "vault-26-38",
      "vault-26-40"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-40",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Orbital Speed Scaling Relations",
    "latex": "v_n \\propto \\frac{1}{n} \\quad (\\text{fixed } Z) \\quad \\text{and} \\quad v_n \\propto Z \\quad (\\text{fixed } n)",
    "description": "The orbital speed decreases inversely with principal quantum number n and increases linearly with atomic number Z.",
    "variables": [
      {
        "symbol": "1/n",
        "meaning": "Inverse reduction factor with orbit level",
        "unit": "ratio"
      },
      {
        "symbol": "Z",
        "meaning": "Linear acceleration factor with nuclear charge",
        "unit": "ratio"
      }
    ],
    "validity": [
      "Hydrogenic atoms/ions"
    ],
    "examApplication": "Quick scaling checks: doubling n halves the orbital speed.",
    "iiserTips": "In He\u207a (Z = 2), the ground-state electron moves twice as fast as in H: v\u2081(He\u207a) = 2 v\u2081(H) \u2248 4.38 \u00d7 10\u2076 m/s.",
    "commonTrap": "Writing v_n \u221d n; remember velocity drops as n increases.",
    "crossRefs": [
      "vault-26-38",
      "vault-26-39"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-41",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Orbital Revolution Period",
    "latex": "T_n = \\frac{2\\pi r_n}{v_n} = \\frac{2\\pi \\left(\\frac{n^2 a_0}{Z}\\right)}{v_1 \\left(\\frac{Z}{n}\\right)} = \\left(\\frac{2\\pi a_0}{v_1}\\right) \\frac{n^3}{Z^2} \\approx 1.52 \\times 10^{-16} \\frac{n^3}{Z^2}\\text{ s}",
    "description": "The time required for an electron to complete one full circular revolution around the nucleus in the nth orbit.",
    "variables": [
      {
        "symbol": "T_n",
        "meaning": "Orbital period",
        "unit": "s"
      },
      {
        "symbol": "T_1",
        "meaning": "Ground state orbital period of hydrogen (\u2248 1.52 \u00d7 10\u207b\u00b9\u2076 s)",
        "unit": "s"
      }
    ],
    "validity": [
      "Uniform circular Bohr orbit"
    ],
    "examApplication": "Calculating orbital period and revolution counts per second.",
    "iiserTips": "Kepler's 3rd Law in Atoms: T\u00b2 \u221d r\u00b3! Since r \u221d n\u00b2, T\u00b2 \u221d (n\u00b2)\u00b3 = n\u2076 \u21d2 T \u221d n\u00b3.",
    "commonTrap": "Assuming T \u221d n\u00b2; T scales as n\u00b3 because circumference scales as n\u00b2 while speed scales as 1/n (T = 2\u03c0r/v \u221d n\u00b2 / (1/n) = n\u00b3).",
    "crossRefs": [
      "vault-26-36",
      "vault-26-38",
      "vault-26-42"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-42",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Orbital Revolution Frequency & Equivalent Current",
    "latex": "f_{\\text{orbit}} = \\frac{1}{T_n} = \\frac{v_n}{2\\pi r_n} \\propto \\frac{Z^2}{n^3} \\quad \\text{and} \\quad I_{\\text{orbit}} = e f_{\\text{orbit}} = \\frac{e v_n}{2\\pi r_n}",
    "description": "The number of revolutions executed by the electron per second, which constitutes an equivalent circulating microscopic electric current.",
    "variables": [
      {
        "symbol": "f_orbit",
        "meaning": "Orbital revolution frequency",
        "unit": "Hz (rev/s)"
      },
      {
        "symbol": "I_orbit",
        "meaning": "Equivalent circulating orbital current (e f_orbit \u2248 1.06 mA for n=1)",
        "unit": "A"
      },
      {
        "symbol": "f_1",
        "meaning": "Hydrogen ground state frequency (\u2248 6.58 \u00d7 10\u00b9\u2075 Hz)",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Circular Coulomb orbit"
    ],
    "examApplication": "Calculating magnetic field at the nucleus produced by the orbiting electron (B = \u03bc\u2080 I / (2r)).",
    "iiserTips": "In hydrogen ground state, the electron completes ~ 6.6 \u00d7 10\u00b9\u2075 revolutions per second, creating an orbital current of ~ 1.06 mA!",
    "commonTrap": "Confusing revolution frequency f_orbit (\u221d 1/n\u00b3) with radiation transition frequency \u03bd (\u221d 1/n\u2081\u00b2 - 1/n\u2082\u00b2).",
    "crossRefs": [
      "vault-26-41",
      "vault-26-43"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-43",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Orbital Frequency vs Radiation Frequency (Bohr Correspondence)",
    "latex": "f_{\\text{orbit}} = \\frac{v_n}{2\\pi r_n} \\neq \\nu_{\\text{transition}} = \\frac{E_{n+1} - E_n}{h} \\quad \\text{but} \\quad \\lim_{n \\to \\infty} \\nu_{n+1 \\to n} = f_{\\text{orbit}}",
    "description": "Bohr's Correspondence Principle: for small quantum numbers (n ~ 1), the orbital revolution frequency does NOT match the radiation frequency; but for very large quantum numbers (n \u226b 1), quantum radiation frequency asymptotically merges with the classical orbital frequency.",
    "variables": [
      {
        "symbol": "f_orbit",
        "meaning": "Classical revolution frequency",
        "unit": "Hz"
      },
      {
        "symbol": "nu_transition",
        "meaning": "Quantum emitted photon frequency",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Fundamental bridge between quantum mechanics and classical electrodynamics"
    ],
    "examApplication": "Conceptual questions testing whether an orbiting electron radiates at its revolution frequency.",
    "iiserTips": "At n = 1, f_orbit \u2248 6.58 \u00d7 10\u00b9\u2075 Hz, while Lyman-alpha \u03bd \u2248 2.47 \u00d7 10\u00b9\u2075 Hz (totally different!). At n = 10,000, they agree to 0.01%.",
    "commonTrap": "Claiming the emitted light frequency equals the electron's revolution frequency; in quantum mechanics, light frequency equals \u0394E / h.",
    "crossRefs": [
      "vault-26-33",
      "vault-26-42"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-44",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Electrostatic Potential Energy in nth Orbit",
    "latex": "U_n = -\\frac{1}{4\\pi\\varepsilon_0} \\frac{Z e^2}{r_n} = -\\frac{k_e Z e^2}{r_n} \\approx -27.2 \\frac{Z^2}{n^2}\\text{ eV}",
    "description": "The electrostatic potential energy of the electron-nucleus bound system, defined with reference zero at infinite separation (U(\u221e) = 0).",
    "variables": [
      {
        "symbol": "U_n",
        "meaning": "Potential energy in nth orbit",
        "unit": "eV or J"
      },
      {
        "symbol": "r_n",
        "meaning": "Bohr orbit radius",
        "unit": "m"
      }
    ],
    "validity": [
      "Attractive Coulomb interaction (-e and +Ze)",
      "Zero potential reference at r = \u221e"
    ],
    "examApplication": "Evaluating potential energy in hydrogen and hydrogen-like ions.",
    "iiserTips": "Potential energy is strictly NEGATIVE for bound states. For hydrogen ground state: U\u2081 = -27.2 eV.",
    "commonTrap": "Forgetting the negative sign; an attractive potential energy is always negative relative to infinity.",
    "crossRefs": [
      "vault-26-45",
      "vault-26-46",
      "vault-26-47"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-45",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Orbital Kinetic Energy in nth Orbit",
    "latex": "K_n = \\frac{1}{2} m_e v_n^2 = \\frac{k_e Z e^2}{2 r_n} \\approx +13.6 \\frac{Z^2}{n^2}\\text{ eV}",
    "description": "Mechanical kinetic energy possessed by the electron moving with speed v_n in the nth circular orbit.",
    "variables": [
      {
        "symbol": "K_n",
        "meaning": "Orbital kinetic energy",
        "unit": "eV or J"
      }
    ],
    "validity": [
      "Non-relativistic circular motion",
      "Always strictly positive (K_n > 0)"
    ],
    "examApplication": "Finding electron kinetic energy from total or potential energy.",
    "iiserTips": "Kinetic energy is strictly POSITIVE. For hydrogen ground state: K\u2081 = +13.6 eV.",
    "commonTrap": "Assigning a negative sign to kinetic energy; kinetic energy can NEVER be negative.",
    "crossRefs": [
      "vault-26-44",
      "vault-26-46",
      "vault-26-47"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-46",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Total Bound Energy in nth Orbit",
    "latex": "E_n = K_n + U_n = -\\frac{k_e Z e^2}{2 r_n} = -\\frac{m_e Z^2 e^4}{8\\varepsilon_0^2 h^2 n^2} \\approx -13.606 \\frac{Z^2}{n^2}\\text{ eV}",
    "description": "The total mechanical energy of an electron in the nth stationary orbit of a hydrogen-like atom; the negative sign confirms that the electron is bound to the nucleus.",
    "variables": [
      {
        "symbol": "E_n",
        "meaning": "Total energy in nth orbit",
        "unit": "eV or J"
      },
      {
        "symbol": "E_1",
        "meaning": "Hydrogen ground state energy (-13.6 eV)",
        "unit": "eV"
      },
      {
        "symbol": "Z",
        "meaning": "Nuclear charge number",
        "unit": "dimensionless"
      },
      {
        "symbol": "n",
        "meaning": "Principal quantum number",
        "unit": "integer"
      }
    ],
    "validity": [
      "Bound circular states (E_n < 0)",
      "Fixed nucleus approximation"
    ],
    "examApplication": "The most widely used energy formula in atomic physics.",
    "iiserTips": "Energy levels become closer together as n increases: E\u2081 = -13.6 eV, E\u2082 = -3.4 eV, E\u2083 = -1.51 eV, E\u2084 = -0.85 eV, E_\u221e = 0 eV.",
    "commonTrap": "Writing E_n \u221d -Z/n\u00b2 instead of -Z\u00b2/n\u00b2; energy scales with Z\u00b2!",
    "crossRefs": [
      "vault-26-44",
      "vault-26-45",
      "vault-26-47",
      "vault-26-48"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-47",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Master Energy Inter-Relations (Virial Theorem)",
    "latex": "E_n = -K_n = \\frac{U_n}{2} \\iff U_n = 2 E_n = -2 K_n \\quad \\text{and} \\quad K_n = -E_n = -\\frac{U_n}{2}",
    "description": "Fundamental exact proportionalities connecting total energy E_n, kinetic energy K_n, and potential energy U_n for an inverse-square Coulomb orbit.",
    "variables": [
      {
        "symbol": "E_n",
        "meaning": "Total energy (negative)",
        "unit": "eV"
      },
      {
        "symbol": "K_n",
        "meaning": "Kinetic energy (positive, equal to |E_n|)",
        "unit": "eV"
      },
      {
        "symbol": "U_n",
        "meaning": "Potential energy (negative, twice E_n)",
        "unit": "eV"
      }
    ],
    "validity": [
      "Exact for all circular 1/r\u00b2 central force bound orbits"
    ],
    "examApplication": "Instant 5-second answers in IISER IAT questions: given any one energy, find the other two.",
    "iiserTips": "Memorize: If E = -3.4 eV, then K = +3.4 eV and U = -6.8 eV. Total energy is always HALF of potential energy.",
    "commonTrap": "Confusing signs: remember K > 0, while E < 0 and U < 0.",
    "crossRefs": [
      "vault-26-44",
      "vault-26-45",
      "vault-26-46"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-48",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Hydrogen Discrete Energy Ladder Levels",
    "latex": "E_1 = -13.60\\text{ eV}, \\quad E_2 = -3.40\\text{ eV}, \\quad E_3 = -1.51\\text{ eV}, \\quad E_4 = -0.85\\text{ eV}, \\quad E_5 = -0.54\\text{ eV}",
    "description": "Standard benchmark numerical values for the first five energy levels of the neutral hydrogen atom (Z = 1).",
    "variables": [
      {
        "symbol": "E_n",
        "meaning": "-13.6 / n\u00b2 in electron-volts",
        "unit": "eV"
      }
    ],
    "validity": [
      "Neutral hydrogen atom in vacuum"
    ],
    "examApplication": "Rapid calculation of excitation gaps and transition energies without manual division.",
    "iiserTips": "Common gaps to memorize: E\u2082 - E\u2081 = 10.20 eV (Lyman-\u03b1); E\u2083 - E\u2081 = 12.09 eV (Lyman-\u03b2); E\u2083 - E\u2082 = 1.89 eV (Balmer-\u03b1).",
    "commonTrap": "Assuming energy level spacing is uniform; spacing \u0394E shrinks dramatically as n increases.",
    "crossRefs": [
      "vault-26-46",
      "vault-26-49",
      "vault-26-50"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-49",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Atomic Excitation Energy Formula",
    "latex": "\\Delta E_{\\text{exc}} = E_{n_f} - E_{n_i} = 13.6 Z^2 \\left(\\frac{1}{n_i^2} - \\frac{1}{n_f^2}\\right)\\text{ eV} > 0 \\quad (n_f > n_i)",
    "description": "The energy that must be absorbed by an atom to promote an electron from a lower state n_i to a higher excited state n_f.",
    "variables": [
      {
        "symbol": "\u0394E_exc",
        "meaning": "Excitation energy",
        "unit": "eV"
      },
      {
        "symbol": "n_i",
        "meaning": "Initial lower level (e.g. n_i = 1 for ground state)",
        "unit": "integer"
      },
      {
        "symbol": "n_f",
        "meaning": "Final excited level (n_f > n_i)",
        "unit": "integer"
      }
    ],
    "validity": [
      "Bound-to-bound upward transition"
    ],
    "examApplication": "Calculating the minimum kinetic energy of colliding electrons or photon energy needed to excite an atom.",
    "iiserTips": "First excitation energy of hydrogen (n=1 to n=2) is 10.2 eV. Second excitation energy (n=1 to n=3) is 12.09 eV.",
    "commonTrap": "Confusing 'first excited state' (which is n = 2) with ground state (n = 1).",
    "crossRefs": [
      "vault-26-46",
      "vault-26-48",
      "vault-26-50"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-50",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Ionisation Energy of Hydrogen-Like Atom",
    "latex": "E_{\\text{ion},n} = E_\\infty - E_n = 0 - E_n = -E_n = +13.6 \\frac{Z^2}{n^2}\\text{ eV}",
    "description": "The strictly minimum energy required to liberate an electron from the nth stationary orbit to infinity at rest (free electron, E = 0).",
    "variables": [
      {
        "symbol": "E_ion,n",
        "meaning": "Ionisation energy from nth level (strictly positive)",
        "unit": "eV"
      },
      {
        "symbol": "E_n",
        "meaning": "Bound state energy (negative)",
        "unit": "eV"
      }
    ],
    "validity": [
      "Bound-to-free transition (photoionisation or impact ionisation)"
    ],
    "examApplication": "Calculating photon wavelength needed to ionize an atom from ground or excited states.",
    "iiserTips": "Ground state ionisation energy of hydrogen is exactly +13.6 eV. From n = 2, ionisation energy is only +3.4 eV.",
    "commonTrap": "Reporting ionisation energy as negative; ionisation energy is the energy REQUIRED to remove the electron, so it is strictly POSITIVE.",
    "crossRefs": [
      "vault-26-46",
      "vault-26-48",
      "vault-26-51"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-51",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Ionisation Potential in Volts",
    "latex": "V_{\\text{ion}} = \\frac{E_{\\text{ion}}}{e} = +13.6 \\frac{Z^2}{n^2}\\text{ Volts}",
    "description": "The minimum accelerating electric potential through which an external electron must be accelerated from rest to ionize the atom upon collision.",
    "variables": [
      {
        "symbol": "V_ion",
        "meaning": "Ionisation potential",
        "unit": "V"
      }
    ],
    "validity": [
      "Electron impact ionisation (e.g. Franck-Hertz type experiments)"
    ],
    "examApplication": "Relating electrical potentials in discharge tubes to atomic energy thresholds.",
    "iiserTips": "When ionisation energy is in eV, the numerical value of ionisation potential in Volts is IDENTICAL (e.g. 13.6 eV \u21d2 13.6 V).",
    "commonTrap": "Mixing units: energy is in eV or Joules; potential is in Volts.",
    "crossRefs": [
      "vault-26-50"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-52",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Hydrogen-Like (Hydrogenic) Ions",
    "latex": "\\text{Hydrogenic Ion} = \\text{Any atom stripped of all electrons except ONE } (Z \\ge 1, N_e = 1)",
    "description": "Single-electron ions to which Bohr's exact mathematical formulas apply without electron-electron repulsion complications.",
    "variables": [
      {
        "symbol": "H",
        "meaning": "Neutral Hydrogen (Z = 1, 1 electron)",
        "unit": "atom"
      },
      {
        "symbol": "He\u207a",
        "meaning": "Singly ionised Helium (Z = 2, 1 electron)",
        "unit": "ion"
      },
      {
        "symbol": "Li\u00b2\u207a",
        "meaning": "Doubly ionised Lithium (Z = 3, 1 electron)",
        "unit": "ion"
      },
      {
        "symbol": "Be\u00b3\u207a",
        "meaning": "Triply ionised Beryllium (Z = 4, 1 electron)",
        "unit": "ion"
      }
    ],
    "validity": [
      "Strictly one electron outside nucleus (N_e = 1)"
    ],
    "examApplication": "Essential condition: Bohr's simple formulas CANNOT be applied directly to neutral Helium (2 electrons) or multi-electron atoms.",
    "iiserTips": "Whenever an exam problem mentions He\u207a, use Z = 2. For Li\u00b2\u207a, use Z = 3. All energies scale with Z\u00b2 = 4 or 9.",
    "commonTrap": "Applying Bohr's equation to neutral Helium (Z = 2, 2 electrons); neutral Helium has electron-electron repulsion and does not obey simple Bohr formulas.",
    "crossRefs": [
      "vault-26-36",
      "vault-26-46",
      "vault-26-53"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-53",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Helium Ion (He\u207a) Benchmark Parameters",
    "latex": "Z = 2 \\implies E_n(\\text{He}^+) = -\\frac{13.6 \\times 2^2}{n^2} = -\\frac{54.4}{n^2}\\text{ eV} \\quad \\text{and} \\quad r_n(\\text{He}^+) = \\frac{n^2}{2} a_0",
    "description": "Complete benchmark parameter set for singly ionised helium (He\u207a, Z = 2): ground state energy is -54.4 eV, and ground orbit radius is half of hydrogen (a\u2080/2 \u2248 0.265 \u00c5).",
    "variables": [
      {
        "symbol": "E_1(He\u207a)",
        "meaning": "Ground state energy of He\u207a (-54.4 eV)",
        "unit": "eV"
      },
      {
        "symbol": "r_1(He\u207a)",
        "meaning": "Ground state radius of He\u207a (0.265 \u00c5)",
        "unit": "Angstrom"
      }
    ],
    "validity": [
      "He\u207a ion in vacuum"
    ],
    "examApplication": "High-frequency exam questions comparing transitions in H with transitions in He\u207a.",
    "iiserTips": "Key isomorphism: Transition n = 4 \u2192 2 in He\u207a has the EXACT same energy and wavelength as n = 2 \u2192 1 in H (both equal 10.2 eV)!",
    "commonTrap": "Forgetting that He\u207a ionisation energy from ground state is 54.4 eV (4 times hydrogen).",
    "crossRefs": [
      "vault-26-46",
      "vault-26-52"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-54",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Finite Nuclear Mass & Reduced Mass Correction",
    "latex": "\\mu = \\frac{m_e M_{\\text{nucleus}}}{m_e + M_{\\text{nucleus}}} = \\frac{m_e}{1 + m_e / M} \\implies E_n' = \\left(\\frac{\\mu}{m_e}\\right) E_n",
    "description": "Correction accounting for the fact that the electron and nucleus both orbit their common center of mass, replacing electron mass m_e with reduced mass \u03bc.",
    "variables": [
      {
        "symbol": "\u03bc",
        "meaning": "Reduced mass of electron-nucleus system",
        "unit": "kg"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron mass",
        "unit": "kg"
      },
      {
        "symbol": "M",
        "meaning": "Nuclear mass (M_proton \u2248 1836 m_e)",
        "unit": "kg"
      }
    ],
    "validity": [
      "Two-body central force problem",
      "For hydrogen: \u03bc \u2248 0.99945 m_e (0.055% correction)"
    ],
    "examApplication": "Explaining the slight spectral shift between ordinary Hydrogen (H) and Deuterium (D), which led to Urey's discovery of Deuterium (1932 Nobel Prize).",
    "iiserTips": "Because Deuterium has M_D \u2248 2 M_p, its reduced mass \u03bc_D is slightly larger than \u03bc_H, shifting its spectral lines slightly to shorter wavelengths.",
    "commonTrap": "Applying reduced mass when the problem states 'fixed nucleus' or 'infinite nuclear mass'.",
    "crossRefs": [
      "vault-26-35",
      "vault-26-46"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-55",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Successes of the Bohr Model",
    "latex": "\\text{Explains: (1) Atomic Stability, (2) Balmer Formula, (3) Rydberg Constant, (4) Ionisation Energies}",
    "description": "Bohr's model brilliantly explained why atoms do not collapse, derived Rydberg's empirical constant from fundamental constants (m_e, e, h, c), and predicted hydrogen-like ion spectra.",
    "variables": [
      {
        "symbol": "R_infinity",
        "meaning": "m_e e\u2074 / (8 \u03b5\u2080\u00b2 h\u00b3 c) derived from first principles",
        "unit": "m\u207b\u00b9"
      }
    ],
    "validity": [
      "One-electron atoms and ions"
    ],
    "examApplication": "Assertion-reason questions on the physical achievements of early quantum theory.",
    "iiserTips": "Bohr's formula for the Rydberg constant R_\u221e was the first time an empirical spectroscopic number was derived from fundamental physical constants.",
    "commonTrap": "Thinking Bohr's model explained the spectra of all elements; it only worked quantitatively for one-electron systems.",
    "crossRefs": [
      "vault-26-46",
      "vault-26-56"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-56",
    "chapterId": 26,
    "moduleId": 3,
    "category": "Bohr Model",
    "title": "Limitations of the Bohr Model",
    "latex": "\\text{Fails for: (1) Multi-Electron Atoms, (2) Line Intensities, (3) Fine Structure, (4) Zeeman/Stark Effects}",
    "description": "Inherent limitations of the semi-classical Bohr model: it cannot handle electron-electron correlations, cannot predict transition probabilities (line intensities), violates Heisenberg's uncertainty principle (asserting exact r and v simultaneously), and fails to explain spectral splitting in magnetic (Zeeman) or electric (Stark) fields.",
    "variables": [
      {
        "symbol": "Limitations",
        "meaning": "Inadequacies that spurred modern wave mechanics (Schr\u00f6dinger equation)",
        "unit": "conceptual boundary"
      }
    ],
    "validity": [
      "Scope boundary of semi-classical quantum theory"
    ],
    "examApplication": "High-yield conceptual questions on why Bohr's model was ultimately superseded by modern quantum mechanics.",
    "iiserTips": "Bohr treats the electron as a localized particle in a 1D flat circle. Modern quantum mechanics treats it as a 3D probability density cloud |\u03c8|\u00b2.",
    "commonTrap": "Believing Bohr's model can explain the helium atom spectrum; it completely fails for neutral helium (2 electrons).",
    "crossRefs": [
      "vault-26-55",
      "vault-26-82"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-57",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Master Rydberg Formula for Hydrogen",
    "latex": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right) \\quad \\text{for } n_2 > n_1",
    "description": "Universal spectroscopic formula giving the reciprocal vacuum wavelength (wavenumber) of light emitted when a hydrogen electron jumps from initial state n_2 to final state n_1.",
    "variables": [
      {
        "symbol": "1/\u03bb",
        "meaning": "Wavenumber in vacuum",
        "unit": "m\u207b\u00b9"
      },
      {
        "symbol": "R_H",
        "meaning": "Rydberg constant for hydrogen (\u2248 1.0967758 \u00d7 10\u2077 m\u207b\u00b9)",
        "unit": "m\u207b\u00b9"
      },
      {
        "symbol": "n_1",
        "meaning": "Lower energy level (terminating state for the series)",
        "unit": "integer"
      },
      {
        "symbol": "n_2",
        "meaning": "Upper energy level (n_2 = n_1 + 1, n_1 + 2, ...)",
        "unit": "integer"
      }
    ],
    "validity": [
      "Atomic hydrogen in vacuum",
      "Emission regime (n_2 > n_1)"
    ],
    "examApplication": "The primary mathematical engine for solving ~90% of spectral line questions in IISER IAT.",
    "iiserTips": "1 / R_H \u2248 91.16 nm \u2248 912 \u00c5. This shortcut eliminates tedious long division: \u03bb = (91.16 nm) \u00d7 (n_1\u00b2 n_2\u00b2) / (n_2\u00b2 - n_1\u00b2).",
    "commonTrap": "Inverting the subtraction order: for emission, n_2 > n_1, so 1/n_1\u00b2 > 1/n_2\u00b2, ensuring positive wavelength.",
    "crossRefs": [
      "vault-26-58",
      "vault-26-59",
      "vault-26-60"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-58",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Rydberg Formula for Hydrogen-Like Ions",
    "latex": "\\frac{1}{\\lambda} = R_M Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right) \\approx R_\\infty Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)",
    "description": "Generalized Rydberg formula for one-electron ions of nuclear charge Z, where transition energies and wavenumbers are scaled by Z\u00b2.",
    "variables": [
      {
        "symbol": "Z",
        "meaning": "Atomic number of the one-electron ion",
        "unit": "dimensionless"
      },
      {
        "symbol": "R_M",
        "meaning": "Rydberg constant corrected for nuclear mass M (\u2248 R_\u221e)",
        "unit": "m\u207b\u00b9"
      },
      {
        "symbol": "R_infinity",
        "meaning": "Rydberg constant for infinite mass (\u2248 1.097373 \u00d7 10\u2077 m\u207b\u00b9)",
        "unit": "m\u207b\u00b9"
      }
    ],
    "validity": [
      "Hydrogenic single-electron ions (He\u207a, Li\u00b2\u207a, Be\u00b3\u207a)"
    ],
    "examApplication": "Finding wavelengths for helium and lithium ion transitions.",
    "iiserTips": "Wavelength scales inversely with Z\u00b2: \u03bb(hydrogenic) = \u03bb(hydrogen) / Z\u00b2. For He\u207a (Z = 2), wavelengths are 4 times SHORTER than hydrogen for matching quantum numbers.",
    "commonTrap": "Forgetting the Z\u00b2 factor when calculating wavelengths for He\u207a or Li\u00b2\u207a.",
    "crossRefs": [
      "vault-26-57",
      "vault-26-59"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-59",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Hydrogen Rydberg Constant Expression",
    "latex": "R_H = \\frac{m_e e^4}{8 \\varepsilon_0^2 h^3 c} \\left(\\frac{M_p}{m_e + M_p}\\right) \\approx 1.0967758 \\times 10^7\\text{ m}^{-1}",
    "description": "Fundamental physical expression for the Rydberg constant derived by Bohr, incorporating the reduced mass of the electron-proton system.",
    "variables": [
      {
        "symbol": "R_H",
        "meaning": "Hydrogen-specific Rydberg constant",
        "unit": "m\u207b\u00b9"
      },
      {
        "symbol": "R_infinity",
        "meaning": "m_e e\u2074 / (8 \u03b5\u2080\u00b2 h\u00b3 c) \u2248 1.097373 \u00d7 10\u2077 m\u207b\u00b9",
        "unit": "m\u207b\u00b9"
      }
    ],
    "validity": [
      "Universal across all atomic spectroscopy"
    ],
    "examApplication": "Theoretical questions connecting spectroscopic constants to electrodynamic and Planck constants.",
    "iiserTips": "R_H has dimensions of inverse length [L\u207b\u00b9]. Useful reciprocal: 1/R_H \u2248 9.117 \u00d7 10\u207b\u2078 m \u2248 91.2 nm.",
    "commonTrap": "Confusing R_H (in m\u207b\u00b9) with the gas constant R (in J/(mol\u00b7K)).",
    "crossRefs": [
      "vault-26-57",
      "vault-26-58"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-60",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Explicit Wavelength Expression from Quantum Numbers",
    "latex": "\\lambda = \\frac{1}{R_H} \\left(\\frac{n_1^2 n_2^2}{n_2^2 - n_1^2}\\right) \\approx (91.18\\text{ nm}) \\left(\\frac{n_1^2 n_2^2}{n_2^2 - n_1^2}\\right)",
    "description": "Inverted form of the Rydberg equation allowing direct calculation of wavelength in nanometers without taking reciprocals.",
    "variables": [
      {
        "symbol": "\u03bb",
        "meaning": "Transition wavelength in vacuum",
        "unit": "nm or Angstrom"
      }
    ],
    "validity": [
      "n_2 > n_1"
    ],
    "examApplication": "High-speed mental and scratchpad calculations during timed exams.",
    "iiserTips": "Example for Lyman-\u03b1 (2 \u2192 1): \u03bb = 91.18 \u00d7 (1 \u00d7 4) / (4 - 1) = 91.18 \u00d7 (4/3) \u2248 121.6 nm. Instant answer!",
    "commonTrap": "Inverting the fraction (n_2\u00b2 - n_1\u00b2) / (n_1\u00b2 n_2\u00b2) by mistake.",
    "crossRefs": [
      "vault-26-57",
      "vault-26-73"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-61",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Emitted Photon Frequency Formula",
    "latex": "\\nu = c R_H \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right) \\approx (3.289 \\times 10^{15}\\text{ Hz}) \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)",
    "description": "Frequency of radiation emitted during an atomic transition, where the prefactor c R_H equals the Rydberg frequency \u03bd_R \u2248 3.29 \u00d7 10\u00b9\u2075 Hz.",
    "variables": [
      {
        "symbol": "\u03bd",
        "meaning": "Emitted frequency",
        "unit": "Hz"
      },
      {
        "symbol": "c R_H",
        "meaning": "Rydberg frequency constant (\u2248 3.2898 \u00d7 10\u00b9\u2075 Hz)",
        "unit": "Hz"
      }
    ],
    "validity": [
      "Vacuum propagation"
    ],
    "examApplication": "Finding transition frequencies directly without converting through wavelength.",
    "iiserTips": "Notice: h \u00d7 (c R_H) = 13.606 eV! The Rydberg frequency multiplied by Planck's constant is precisely the ground-state ionisation energy.",
    "commonTrap": "Forgetting to multiply by the speed of light c when frequency is requested instead of wavenumber.",
    "crossRefs": [
      "vault-26-23",
      "vault-26-57"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-62",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Lyman Series Overview (Ultraviolet)",
    "latex": "n_1 = 1, \\quad n_2 = 2, 3, 4, \\dots \\implies \\text{Spectral Region: ULTRAVIOLET (UV)}",
    "description": "All electronic transitions terminating at the ground state (n_1 = 1); represents the highest energy transitions in hydrogen, lying entirely in the ultraviolet region.",
    "variables": [
      {
        "symbol": "n_1",
        "meaning": "1 (ground state)",
        "unit": "integer"
      },
      {
        "symbol": "Spectral Range",
        "meaning": "91.2 nm (limit) to 121.6 nm (Lyman-\u03b1)",
        "unit": "band"
      }
    ],
    "validity": [
      "Hydrogen atom emission and absorption"
    ],
    "examApplication": "Lyman series lines are the ONLY lines absorbed by unexcited hydrogen gas at room temperature.",
    "iiserTips": "Lyman = UV. All Lyman lines have wavelengths shorter than 122 nm.",
    "commonTrap": "Thinking any Lyman line can be seen by the naked human eye; all Lyman lines are invisible ultraviolet.",
    "crossRefs": [
      "vault-26-63",
      "vault-26-71",
      "vault-26-73"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-63",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Lyman Series Mathematical Formula",
    "latex": "\\frac{1}{\\lambda} = R_H \\left(1 - \\frac{1}{n_2^2}\\right) \\quad \\text{for } n_2 = 2, 3, 4, \\dots",
    "description": "Formula for the Lyman series obtained by setting n_1 = 1 in the master Rydberg equation.",
    "variables": [
      {
        "symbol": "n_2",
        "meaning": "Initial upper level (n_2 \u2265 2)",
        "unit": "integer"
      }
    ],
    "validity": [
      "n_1 = 1 fixed"
    ],
    "examApplication": "Calculating wavelengths for Lyman-\u03b1 (n=2), Lyman-\u03b2 (n=3), and Lyman limit (n=\u221e).",
    "iiserTips": "Wavelength bounds: \u03bb_max = 4/(3 R_H) \u2248 121.6 nm; \u03bb_min = 1/R_H \u2248 91.2 nm.",
    "commonTrap": "Setting n_1 = 0; n = 0 is unphysical in Bohr theory (principal quantum number starts at 1).",
    "crossRefs": [
      "vault-26-62",
      "vault-26-71"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-64",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Balmer Series Overview (Visible & Near-UV)",
    "latex": "n_1 = 2, \\quad n_2 = 3, 4, 5, \\dots \\implies \\text{Spectral Region: VISIBLE (First 4 lines) + Near-UV}",
    "description": "All transitions terminating at the first excited state (n_1 = 2); the only series containing lines in the humanly visible spectrum (H-\u03b1 red, H-\u03b2 blue-green, H-\u03b3 violet, H-\u03b4 deep violet).",
    "variables": [
      {
        "symbol": "n_1",
        "meaning": "2 (first excited state)",
        "unit": "integer"
      },
      {
        "symbol": "Spectral Range",
        "meaning": "364.7 nm (limit, near-UV) to 656.3 nm (H-\u03b1, red)",
        "unit": "band"
      }
    ],
    "validity": [
      "Transitions terminating at n = 2"
    ],
    "examApplication": "High-frequency exam questions on visible hydrogen emission.",
    "iiserTips": "Balmer is the ONLY series with visible lines. But note: lines beyond n_2 = 6 lie in the near-UV (e.g. limit is 364.7 nm < 400 nm)!",
    "commonTrap": "Claiming the ENTIRE Balmer series is visible; higher members and the series limit lie in the near-ultraviolet.",
    "crossRefs": [
      "vault-26-65",
      "vault-26-74",
      "vault-26-75"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-65",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Balmer Series Mathematical Formula",
    "latex": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{4} - \\frac{1}{n_2^2}\\right) \\quad \\text{for } n_2 = 3, 4, 5, \\dots",
    "description": "Formula for the Balmer series obtained by setting n_1 = 2 in the master Rydberg equation.",
    "variables": [
      {
        "symbol": "n_2",
        "meaning": "3 (H-\u03b1), 4 (H-\u03b2), 5 (H-\u03b3), 6 (H-\u03b4), ...",
        "unit": "integer"
      }
    ],
    "validity": [
      "n_1 = 2 fixed"
    ],
    "examApplication": "Calculating visible line wavelengths of hydrogen.",
    "iiserTips": "Wavelength bounds: \u03bb_max = 36 / (5 R_H) \u2248 656.3 nm; \u03bb_min = 4 / R_H \u2248 364.7 nm.",
    "commonTrap": "Using n_2 = 2; n_2 must be strictly greater than n_1, so n_2 starts at 3.",
    "crossRefs": [
      "vault-26-64",
      "vault-26-74"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-66",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Paschen Series Overview & Formula (Infrared)",
    "latex": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{9} - \\frac{1}{n_2^2}\\right) \\quad \\text{for } n_2 = 4, 5, 6, \\dots \\implies \\text{INFRARED (IR)}",
    "description": "All transitions terminating at the second excited state (n_1 = 3); lies entirely in the infrared region.",
    "variables": [
      {
        "symbol": "n_1",
        "meaning": "3",
        "unit": "integer"
      },
      {
        "symbol": "Spectral Range",
        "meaning": "820.6 nm (limit) to 1875.6 nm (Paschen-\u03b1)",
        "unit": "band"
      }
    ],
    "validity": [
      "n_1 = 3 fixed"
    ],
    "examApplication": "Infrared spectroscopy of hydrogen.",
    "iiserTips": "Paschen-\u03b1 (4 \u2192 3) has \u03bb \u2248 1875.6 nm. Series limit is \u03bb_min = 9 / R_H \u2248 820.6 nm.",
    "commonTrap": "Classifying Paschen as visible; it is completely infrared (\u03bb > 800 nm).",
    "crossRefs": [
      "vault-26-67",
      "vault-26-78"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-67",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Brackett Series Overview & Formula (Infrared)",
    "latex": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{16} - \\frac{1}{n_2^2}\\right) \\quad \\text{for } n_2 = 5, 6, 7, \\dots \\implies \\text{INFRARED (IR)}",
    "description": "All transitions terminating at n_1 = 4; lies in the mid-infrared region.",
    "variables": [
      {
        "symbol": "n_1",
        "meaning": "4",
        "unit": "integer"
      },
      {
        "symbol": "Spectral Range",
        "meaning": "1458.8 nm (limit) to 4051.2 nm (Brackett-\u03b1)",
        "unit": "band"
      }
    ],
    "validity": [
      "n_1 = 4 fixed"
    ],
    "examApplication": "Infrared astronomical observations (e.g. interstellar gas clouds).",
    "iiserTips": "First line: \u03bb_max = (16 \u00d7 25) / (9 R_H) \u2248 4051 nm. Series limit: \u03bb_min = 16 / R_H \u2248 1459 nm.",
    "commonTrap": "Confusing Brackett (n_1 = 4) with Paschen (n_1 = 3) or Pfund (n_1 = 5).",
    "crossRefs": [
      "vault-26-66",
      "vault-26-68"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-68",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Pfund Series Overview & Formula (Far Infrared)",
    "latex": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{25} - \\frac{1}{n_2^2}\\right) \\quad \\text{for } n_2 = 6, 7, 8, \\dots \\implies \\text{FAR INFRARED}",
    "description": "All transitions terminating at n_1 = 5; lies in the far-infrared region.",
    "variables": [
      {
        "symbol": "n_1",
        "meaning": "5",
        "unit": "integer"
      },
      {
        "symbol": "Spectral Range",
        "meaning": "2279.4 nm (limit) to 7457.8 nm (Pfund-\u03b1)",
        "unit": "band"
      }
    ],
    "validity": [
      "n_1 = 5 fixed"
    ],
    "examApplication": "Categorizing spectral series into electromagnetic bands.",
    "iiserTips": "First line: \u03bb_max = (25 \u00d7 36) / (11 R_H) \u2248 7458 nm. Series limit: \u03bb_min = 25 / R_H \u2248 2279 nm.",
    "commonTrap": "Misspelling or misordering: sequence of terminating levels is Lyman (1), Balmer (2), Paschen (3), Brackett (4), Pfund (5).",
    "crossRefs": [
      "vault-26-67",
      "vault-26-69"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-69",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Humphreys Series Overview & Formula (Far Infrared)",
    "latex": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{36} - \\frac{1}{n_2^2}\\right) \\quad \\text{for } n_2 = 7, 8, 9, \\dots \\implies \\text{FAR INFRARED}",
    "description": "Transitions terminating at n_1 = 6; discovered by Curtis Humphreys in 1953, extending further into the far-infrared.",
    "variables": [
      {
        "symbol": "n_1",
        "meaning": "6",
        "unit": "integer"
      },
      {
        "symbol": "Spectral Range",
        "meaning": "3282 nm (limit) to 12372 nm (Humphreys-\u03b1)",
        "unit": "band"
      }
    ],
    "validity": [
      "n_1 = 6 fixed"
    ],
    "examApplication": "High-level trivia and series completion questions.",
    "iiserTips": "Series limit: \u03bb_min = 36 / R_H \u2248 3282 nm.",
    "commonTrap": "Assuming Pfund is the absolute last series; higher series exist (Humphreys, Hansen-Strong), but Lyman through Pfund are the standard curriculum set.",
    "crossRefs": [
      "vault-26-68"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-70",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "First Line of a Series (Longest Wavelength)",
    "latex": "n_2 = n_1 + 1 \\implies \\lambda_{\\max} = \\frac{1}{R_H} \\left(\\frac{n_1^2 (n_1 + 1)^2}{(n_1 + 1)^2 - n_1^2}\\right) = \\frac{n_1^2 (n_1 + 1)^2}{(2n_1 + 1) R_H}",
    "description": "The first line (alpha line) of any spectral series occurs between adjacent levels (n_2 = n_1 + 1), corresponding to the MINIMUM transition energy and therefore the LONGEST wavelength.",
    "variables": [
      {
        "symbol": "\u03bb_max",
        "meaning": "Maximum (longest) wavelength of the series",
        "unit": "nm"
      },
      {
        "symbol": "n_1",
        "meaning": "Series terminating quantum number",
        "unit": "integer"
      }
    ],
    "validity": [
      "Smallest energy gap within the series"
    ],
    "examApplication": "Finding the longest wavelength of Lyman, Balmer, or Paschen series.",
    "iiserTips": "Smallest \u0394E = Longest \u03bb. For Lyman: n=2\u21921 (121.6 nm). For Balmer: n=3\u21922 (656.3 nm).",
    "commonTrap": "Associating the 'first' line with the 'shortest' wavelength; the first line has the SMALLEST energy jump and hence the LONGEST wavelength.",
    "crossRefs": [
      "vault-26-71",
      "vault-26-72"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-71",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Series Limit (Shortest Wavelength / Series Boundary)",
    "latex": "n_2 \\to \\infty \\implies \\lambda_{\\min} = \\lambda_{\\text{limit}} = \\frac{n_1^2}{R_H} \\approx (91.18\\text{ nm}) \\cdot n_1^2",
    "description": "The series limit occurs when an electron falls from the continuum boundary (n_2 = \u221e, completely free) to level n_1, representing the MAXIMUM possible transition energy and SHORTEST wavelength in the series.",
    "variables": [
      {
        "symbol": "\u03bb_limit",
        "meaning": "Series limit wavelength (minimum wavelength)",
        "unit": "nm"
      },
      {
        "symbol": "n_1",
        "meaning": "Lower level number",
        "unit": "integer"
      }
    ],
    "validity": [
      "Continuum transition (free-to-bound)"
    ],
    "examApplication": "Instant computation of series limits: Lyman = 91.2 nm, Balmer = 4 \u00d7 91.2 = 364.7 nm, Paschen = 9 \u00d7 91.2 = 820.6 nm.",
    "iiserTips": "Memorize: \u03bb_limit = n_1\u00b2 / R_H. Ratio of series limits: Lyman : Balmer : Paschen = 1\u00b2 : 2\u00b2 : 3\u00b2 = 1 : 4 : 9!",
    "commonTrap": "Plugging n_2 = 0; the limit is n_2 \u2192 \u221e, so 1/n_2\u00b2 \u2192 0.",
    "crossRefs": [
      "vault-26-70",
      "vault-26-72"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-72",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Ratio of Longest to Shortest Wavelength in Any Series",
    "latex": "\\frac{\\lambda_{\\max}}{\\lambda_{\\min}} = \\frac{\\lambda_{\\text{first}}}{\\lambda_{\\text{limit}}} = \\frac{(n_1 + 1)^2}{2n_1 + 1}",
    "description": "Universal dimensionless ratio between the longest wavelength (first line) and shortest wavelength (series limit) for any spectral series with base level n_1.",
    "variables": [
      {
        "symbol": "\u03bb_max / \u03bb_min",
        "meaning": "Wavelength spread ratio of the series",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Exact for any spectral series"
    ],
    "examApplication": "High-frequency multiple-choice question in entrance exams.",
    "iiserTips": "For Lyman (n_1 = 1): (1+1)\u00b2 / (2+1) = 4/3 \u2248 1.333. For Balmer (n_1 = 2): (2+1)\u00b2 / (4+1) = 9/5 = 1.80. For Paschen (n_1 = 3): 16/7 \u2248 2.286.",
    "commonTrap": "Inverting the ratio; longest / shortest must be strictly > 1.",
    "crossRefs": [
      "vault-26-70",
      "vault-26-71"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-73",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Lyman-Alpha (Ly-\u03b1) Benchmark Line",
    "latex": "n_2 = 2 \\to n_1 = 1 \\implies \\Delta E = 10.20\\text{ eV}, \\quad \\lambda_{\\text{vac}} = 121.57\\text{ nm} \\approx 121.6\\text{ nm} = 1216\\text{ \\AA}",
    "description": "The most prominent emission line in the universe; emitted during the transition from the first excited state (n = 2) to the ground state (n = 1) in atomic hydrogen.",
    "variables": [
      {
        "symbol": "\u0394E",
        "meaning": "Transition energy (13.6 \u00d7 (1 - 1/4) = 10.20 eV)",
        "unit": "eV"
      },
      {
        "symbol": "\u03bb_vac",
        "meaning": "Vacuum wavelength",
        "unit": "nm"
      }
    ],
    "validity": [
      "Atomic hydrogen in vacuum"
    ],
    "examApplication": "Standard benchmark across astrophysics and atomic physics.",
    "iiserTips": "Photons of 10.2 eV carry momentum p = E/c \u2248 5.44 \u00d7 10\u207b\u00b2\u2077 kg\u00b7m/s.",
    "commonTrap": "Confusing Ly-\u03b1 (121.6 nm, UV) with H-\u03b1 (656.3 nm, red visible).",
    "crossRefs": [
      "vault-26-62",
      "vault-26-74"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-74",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Balmer H-Alpha (H-\u03b1) Benchmark Line",
    "latex": "n_2 = 3 \\to n_1 = 2 \\implies \\Delta E = 1.889\\text{ eV}, \\quad \\lambda_{\\text{vac}} = 656.47\\text{ nm}, \\quad \\lambda_{\\text{air}} \\approx 656.28\\text{ nm} \\approx 6563\\text{ \\AA}",
    "description": "The famous crimson-red spectral line responsible for the reddish glow of interstellar emission nebulae; transition between n = 3 and n = 2.",
    "variables": [
      {
        "symbol": "\u0394E",
        "meaning": "13.6 \u00d7 (1/4 - 1/9) = 13.6 \u00d7 (5/36) \u2248 1.8889 eV",
        "unit": "eV"
      },
      {
        "symbol": "Color",
        "meaning": "Deep Crimson Red",
        "unit": "optical"
      }
    ],
    "validity": [
      "Visible spectrum"
    ],
    "examApplication": "Central line in astronomical spectroscopy and laser calibration.",
    "iiserTips": "Vacuum wavelength is 656.47 nm; in air (n_air \u2248 1.00029), it refracts to 656.28 nm (~ 6563 \u00c5).",
    "commonTrap": "Mixing vacuum and air values without qualification.",
    "crossRefs": [
      "vault-26-64",
      "vault-26-75",
      "vault-26-81"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-75",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Balmer H-Beta (H-\u03b2) Benchmark Line",
    "latex": "n_2 = 4 \\to n_1 = 2 \\implies \\Delta E = 2.550\\text{ eV}, \\quad \\lambda_{\\text{vac}} = 486.27\\text{ nm}, \\quad \\lambda_{\\text{air}} \\approx 486.13\\text{ nm} \\approx 4861\\text{ \\AA}",
    "description": "The bright cyan / blue-green spectral line emitted when an electron drops from n = 4 to n = 2.",
    "variables": [
      {
        "symbol": "\u0394E",
        "meaning": "13.6 \u00d7 (1/4 - 1/16) = 13.6 \u00d7 (3/16) = 2.550 eV",
        "unit": "eV"
      },
      {
        "symbol": "Color",
        "meaning": "Cyan / Blue-Green",
        "unit": "optical"
      }
    ],
    "validity": [
      "Visible spectrum"
    ],
    "examApplication": "Fraunhofer F-line in solar spectroscopy.",
    "iiserTips": "Notice that \u0394E(H-\u03b2) = 2.55 eV > \u0394E(H-\u03b1) = 1.89 eV, so \u03bb(H-\u03b2) = 486 nm is shorter than \u03bb(H-\u03b1) = 656 nm.",
    "commonTrap": "Thinking H-\u03b2 is red; H-\u03b2 is blue-green.",
    "crossRefs": [
      "vault-26-74",
      "vault-26-76"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-76",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Balmer H-Gamma (H-\u03b3) Benchmark Line",
    "latex": "n_2 = 5 \\to n_1 = 2 \\implies \\Delta E = 2.856\\text{ eV}, \\quad \\lambda_{\\text{vac}} = 434.17\\text{ nm}, \\quad \\lambda_{\\text{air}} \\approx 434.05\\text{ nm}",
    "description": "The violet spectral line emitted during the transition from n = 5 to n = 2.",
    "variables": [
      {
        "symbol": "\u0394E",
        "meaning": "13.6 \u00d7 (1/4 - 1/25) = 13.6 \u00d7 (21/100) = 2.856 eV",
        "unit": "eV"
      },
      {
        "symbol": "Color",
        "meaning": "Violet",
        "unit": "optical"
      }
    ],
    "validity": [
      "Visible spectrum"
    ],
    "examApplication": "Fraunhofer G'-line in solar spectroscopy.",
    "iiserTips": "\u03bb \u2248 434 nm. Near the blue-violet boundary.",
    "commonTrap": "Confusing H-\u03b3 with H-\u03b4.",
    "crossRefs": [
      "vault-26-75",
      "vault-26-77"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-77",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Balmer H-Delta (H-\u03b4) Benchmark Line",
    "latex": "n_2 = 6 \\to n_1 = 2 \\implies \\Delta E = 3.022\\text{ eV}, \\quad \\lambda_{\\text{vac}} = 410.29\\text{ nm}, \\quad \\lambda_{\\text{air}} \\approx 410.17\\text{ nm}",
    "description": "The deepest violet visible line in the Balmer series; emitted during the transition from n = 6 to n = 2.",
    "variables": [
      {
        "symbol": "\u0394E",
        "meaning": "13.6 \u00d7 (1/4 - 1/36) = 13.6 \u00d7 (8/36) \u2248 3.022 eV",
        "unit": "eV"
      },
      {
        "symbol": "Color",
        "meaning": "Deep Violet (near 400 nm visible threshold)",
        "unit": "optical"
      }
    ],
    "validity": [
      "Boundary of visible spectrum (\u03bb \u2248 410 nm)"
    ],
    "examApplication": "Last of the four visible lines identified by Balmer.",
    "iiserTips": "Transitions from n \u2265 7 have \u03bb < 400 nm and enter the near-ultraviolet.",
    "commonTrap": "Assuming H-\u03b5 (n=7\u21922, \u03bb \u2248 397 nm) is visible; it lies in the near-UV.",
    "crossRefs": [
      "vault-26-76"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-78",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Paschen-Alpha (Pa-\u03b1) Benchmark Line",
    "latex": "n_2 = 4 \\to n_1 = 3 \\implies \\Delta E = 0.661\\text{ eV}, \\quad \\lambda_{\\text{vac}} = 1875.6\\text{ nm} = 1.8756\\text{ }\\mu\\text{m}",
    "description": "The first member of the Paschen series, lying in the near-infrared; emitted during the transition from n = 4 to n = 3.",
    "variables": [
      {
        "symbol": "\u0394E",
        "meaning": "13.6 \u00d7 (1/9 - 1/16) = 13.6 \u00d7 (7/144) \u2248 0.6611 eV",
        "unit": "eV"
      },
      {
        "symbol": "\u03bb",
        "meaning": "1875.6 nm (infrared)",
        "unit": "nm"
      }
    ],
    "validity": [
      "Infrared spectroscopy"
    ],
    "examApplication": "Identifying infrared hydrogen transitions.",
    "iiserTips": "\u03bb \u2248 1.88 \u03bcm. Widely observed in infrared astrophysics to peer through cosmic dust.",
    "commonTrap": "Assuming Paschen lines have higher energy than Balmer lines; Paschen transitions have SMALLER energy gaps.",
    "crossRefs": [
      "vault-26-66"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-79",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Total Number of Spectral Lines in an Ensemble",
    "latex": "N = \\frac{n(n - 1)}{2} = \\binom{n}{2} \\quad \\text{or between levels } n_1 \\text{ and } n_2: \\quad N = \\frac{\\Delta n (\\Delta n + 1)}{2}",
    "description": "The maximum number of distinct spectral lines that can be emitted by a large gas sample (ensemble of millions of atoms) when electrons de-excite from level n down to the ground state.",
    "variables": [
      {
        "symbol": "N",
        "meaning": "Total number of possible spectral emission lines",
        "unit": "count"
      },
      {
        "symbol": "n",
        "meaning": "Highest excited state occupied",
        "unit": "integer"
      },
      {
        "symbol": "\u0394n",
        "meaning": "Difference between initial and final levels (n_2 - n_1)",
        "unit": "integer"
      }
    ],
    "validity": [
      "Large ensemble of atoms where all level pairs can be statistically sampled"
    ],
    "examApplication": "Standard calculation: e.g. from n = 4, N = 4(3)/2 = 6 spectral lines.",
    "iiserTips": "From n = 4: 6 lines (3 Lyman: 4\u21921, 3\u21921, 2\u21921; 2 Balmer: 4\u21922, 3\u21922; 1 Paschen: 4\u21923).",
    "commonTrap": "Applying N = n(n-1)/2 to a SINGLE isolated atom; a single atom can emit at most n - 1 photons in a cascade!",
    "crossRefs": [
      "vault-26-80"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-80",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Single-Atom Sequential Cascade Maximum Lines",
    "latex": "N_{\\text{single atom}} \\le n - 1 \\quad (\\text{maximum successive photon cascade steps})",
    "description": "An isolated single atom excited to state n can emit at most (n - 1) photons as it cascades to ground state (e.g. 4 \u2192 3 \u2192 2 \u2192 1 emits 3 photons). It CANNOT emit all n(n-1)/2 lines simultaneously.",
    "variables": [
      {
        "symbol": "N_single",
        "meaning": "Number of photons emitted by one atom cascading to ground state",
        "unit": "photons"
      },
      {
        "symbol": "n - 1",
        "meaning": "Maximum steps when jumping by 1 level at each stage",
        "unit": "integer"
      }
    ],
    "validity": [
      "Single atom cascade in vacuum"
    ],
    "examApplication": "Trick question on competitive exams distinguishing an ensemble from a single atom.",
    "iiserTips": "If an atom jumps directly 4 \u2192 1, it emits ONLY 1 photon! If it jumps 4 \u2192 2 \u2192 1, it emits 2 photons. Maximum is 3 photons (4\u21923\u21922\u21921).",
    "commonTrap": "Claiming a single atom emits 6 photons when returning from n = 4; it emits at most 3 photons.",
    "crossRefs": [
      "vault-26-79"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-81",
    "chapterId": 26,
    "moduleId": 4,
    "category": "Hydrogen Line Spectra",
    "title": "Vacuum versus Air Wavelength Distinction",
    "latex": "\\lambda_{\\text{air}} = \\frac{\\lambda_{\\text{vacuum}}}{n_{\\text{air}}} \\approx \\frac{\\lambda_{\\text{vacuum}}}{1.00029} \\implies \\lambda_{\\text{air}} < \\lambda_{\\text{vacuum}}",
    "description": "Standard spectroscopic distinction: the Rydberg equation gives vacuum wavelengths. In laboratory air spectrometers, air's refractive index (n_air \u2248 1.00029) compresses wavelengths by ~ 0.03% (e.g. 656.47 nm in vac becomes 656.28 nm in air).",
    "variables": [
      {
        "symbol": "\u03bb_vac",
        "meaning": "Theoretical vacuum wavelength from Rydberg formula",
        "unit": "nm"
      },
      {
        "symbol": "\u03bb_air",
        "meaning": "Measured wavelength in ambient laboratory air",
        "unit": "nm"
      },
      {
        "symbol": "n_air",
        "meaning": "Refractive index of air at standard temperature and pressure (\u2248 1.00029)",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Precision spectroscopy"
    ],
    "examApplication": "Explaining why literature tables sometimes list 656.3 nm and other times 656.5 nm for H-alpha.",
    "iiserTips": "Both values are correct! 656.47 nm is VACUUM; 656.28 nm is AIR.",
    "commonTrap": "Thinking the discrepancy is an error in Bohr's theory; it is purely due to air refraction.",
    "crossRefs": [
      "vault-26-57",
      "vault-26-74"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-82",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Fundamental de Broglie Matter Wave of Orbiting Electron",
    "latex": "\\lambda_{\\text{dB}} = \\frac{h}{p_n} = \\frac{h}{m_e v_n}",
    "description": "Louis de Broglie's 1924 hypothesis applied to atomic electrons: an electron orbiting with momentum p_n has an associated matter wave of wavelength lambda_dB = h / p_n.",
    "variables": [
      {
        "symbol": "lambda_dB",
        "meaning": "de Broglie matter wavelength of electron",
        "unit": "m or Angstrom"
      },
      {
        "symbol": "p_n",
        "meaning": "Linear momentum of electron in nth orbit (m_e v_n)",
        "unit": "kg\u00b7m/s"
      },
      {
        "symbol": "v_n",
        "meaning": "Orbital speed in nth orbit",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Non-relativistic electron in stationary Bohr orbit"
    ],
    "examApplication": "Connecting the wave nature of matter directly to atomic structure.",
    "iiserTips": "This matter wavelength belongs to the ELECTRON, NOT to an emitted or absorbed photon!",
    "commonTrap": "Confusing the electron's matter wavelength (~ 3.3 \u00c5 for n=1) with the optical photon wavelength (~ 1216 \u00c5).",
    "crossRefs": [
      "vault-26-32",
      "vault-26-83",
      "vault-26-84"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-83",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Electron as a Circulating Standing Wave",
    "latex": "\\text{Stationary Orbit} \\iff \\text{Electron matter wave forms a standing wave around the circular orbit}",
    "description": "de Broglie explained Bohr's mysterious stationary states: an electron does not radiate in an allowed orbit because its matter wave forms a self-reinforcing, stationary standing wave around the orbit circumference.",
    "variables": [
      {
        "symbol": "Standing wave",
        "meaning": "Non-propagating wave pattern with stationary nodes and antinodes",
        "unit": "wave state"
      }
    ],
    "validity": [
      "Periodic circular boundary condition around the orbit"
    ],
    "examApplication": "Conceptual explanation of why stationary states do not radiate classically.",
    "iiserTips": "Just like a plucked guitar string fixed at both ends only supports harmonics, a closed circular orbit only supports standing waves that fit perfectly.",
    "commonTrap": "Thinking the electron oscillates physically like a snake; the wave represents the probability amplitude phase of the matter wave.",
    "crossRefs": [
      "vault-26-82",
      "vault-26-84",
      "vault-26-85"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-84",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Circumference Whole-Wavelength Standing-Wave Condition",
    "latex": "\\boxed{2\\pi r_n = n \\lambda_{\\text{dB}}} \\quad \\text{for } n = 1, 2, 3, \\dots",
    "description": "The circumference of the nth allowed circular Bohr orbit must contain an exact integer number n of electron de Broglie wavelengths to achieve constructive phase interference upon completing a circuit.",
    "variables": [
      {
        "symbol": "2\u03c0 r_n",
        "meaning": "Circumference of nth circular orbit",
        "unit": "m or Angstrom"
      },
      {
        "symbol": "n",
        "meaning": "Number of complete wavelengths fitting around orbit (principal quantum number)",
        "unit": "integer"
      },
      {
        "symbol": "lambda_dB",
        "meaning": "Electron de Broglie wavelength",
        "unit": "m or Angstrom"
      }
    ],
    "validity": [
      "Bohr-de Broglie circular orbits",
      "n = 1, 2, 3, ... (positive integer)"
    ],
    "examApplication": "The most famous formula in Module 05; frequently tested in numerical and conceptual questions.",
    "iiserTips": "For orbit 1: circumference = 1 \u03bb. For orbit 2: circumference = 2 \u03bb. For orbit 4: circumference = 4 \u03bb. The orbit number n equals the number of matter wavelengths!",
    "commonTrap": "Writing 2\u03c0 r = \u03bb / n; it is 2\u03c0 r = n \u03bb (n wavelengths fit into the circumference).",
    "crossRefs": [
      "vault-26-82",
      "vault-26-85",
      "vault-26-89"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-85",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Derivation of Bohr's Angular Momentum Quantisation",
    "latex": "2\\pi r_n = n \\left(\\frac{h}{m_e v_n}\\right) \\implies m_e v_n r_n = \\frac{n h}{2\\pi} = n\\hbar",
    "description": "de Broglie's physical triumph: substituting \u03bb_dB = h / (m_e v_n) into the standing wave condition 2\u03c0 r_n = n \u03bb_dB directly derives Bohr's previously ad-hoc postulate L_n = n \u0127 from fundamental wave mechanics.",
    "variables": [
      {
        "symbol": "m_e v_n r_n",
        "meaning": "Orbital angular momentum L_n",
        "unit": "J\u00b7s"
      },
      {
        "symbol": "n hbar",
        "meaning": "Quantised angular momentum (n h / 2\u03c0)",
        "unit": "J\u00b7s"
      }
    ],
    "validity": [
      "Exact mathematical equivalence for circular orbits"
    ],
    "examApplication": "Standard derivation question in CBSE and IISER IAT theoretical sections.",
    "iiserTips": "Bohr had to assume L = n \u0127 without explanation in 1913. de Broglie proved in 1924 that it is a natural consequence of wave-particle duality!",
    "commonTrap": "Claiming Bohr proved de Broglie's hypothesis; de Broglie explained Bohr's postulate 11 years after Bohr postulated it.",
    "crossRefs": [
      "vault-26-32",
      "vault-26-84"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-86",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "First Allowed Orbit Standing Wave (n = 1)",
    "latex": "n = 1 \\implies 2\\pi r_1 = \\lambda_1 \\implies \\lambda_1 = 2\\pi a_0 \\approx 2\\pi (0.529\\text{ \\AA}) \\approx 3.325\\text{ \\AA}",
    "description": "In the ground state orbit of hydrogen, exactly ONE full matter wavelength fits around the orbit circumference.",
    "variables": [
      {
        "symbol": "2\u03c0 r_1",
        "meaning": "Ground orbit circumference (\u2248 3.325 \u00c5)",
        "unit": "Angstrom"
      },
      {
        "symbol": "lambda_1",
        "meaning": "Electron wavelength in ground state (\u2248 3.325 \u00c5)",
        "unit": "Angstrom"
      }
    ],
    "validity": [
      "Hydrogen n = 1"
    ],
    "examApplication": "Calculating matter wavelength in ground state.",
    "iiserTips": "\u03bb\u2081 = 3.325 \u00c5 = 0.3325 nm. This is of the exact order of atomic dimensions, explaining why wave properties dominate inside atoms.",
    "commonTrap": "Assuming \u03bb\u2081 = a\u2080; \u03bb\u2081 = 2\u03c0 a\u2080 \u2248 6.28 a\u2080, NOT a\u2080.",
    "crossRefs": [
      "vault-26-35",
      "vault-26-84",
      "vault-26-87"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-87",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Second Allowed Orbit Standing Wave (n = 2)",
    "latex": "n = 2 \\implies 2\\pi r_2 = 2 \\lambda_2 \\implies \\lambda_2 = \\pi r_2 = \\pi (4 a_0) = 4\\pi a_0 = 2 \\lambda_1 \\approx 6.650\\text{ \\AA}",
    "description": "In the second orbit of hydrogen, exactly TWO full matter wavelengths fit around the orbit circumference; the wavelength is twice that of the ground state.",
    "variables": [
      {
        "symbol": "2\u03c0 r_2",
        "meaning": "Circumference of 2nd orbit (2\u03c0 \u00d7 4a\u2080 = 8\u03c0 a\u2080 \u2248 13.30 \u00c5)",
        "unit": "Angstrom"
      },
      {
        "symbol": "lambda_2",
        "meaning": "Wavelength in 2nd orbit (4\u03c0 a\u2080 \u2248 6.65 \u00c5)",
        "unit": "Angstrom"
      }
    ],
    "validity": [
      "Hydrogen n = 2"
    ],
    "examApplication": "Numerical tests on orbital matter wavelengths.",
    "iiserTips": "Because r_n \u221d n\u00b2 and circumference \u221d n\u00b2, while number of waves is n, the wavelength on the nth orbit scales as \u03bb_n \u221d n\u00b2 / n = n!",
    "commonTrap": "Thinking wavelength shrinks in higher orbits; since speed v_n \u221d 1/n, momentum drops, so matter wavelength \u03bb_n \u221d n GROWS!",
    "crossRefs": [
      "vault-26-86",
      "vault-26-88",
      "vault-26-91"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-88",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Third Allowed Orbit Standing Wave (n = 3)",
    "latex": "n = 3 \\implies 2\\pi r_3 = 3 \\lambda_3 \\implies \\lambda_3 = \\frac{2\\pi r_3}{3} = \\frac{2\\pi (9 a_0)}{3} = 6\\pi a_0 = 3 \\lambda_1 \\approx 9.975\\text{ \\AA}",
    "description": "In the third orbit, exactly THREE full matter wavelengths fit around the circumference; wavelength is 3 times the ground-state wavelength.",
    "variables": [
      {
        "symbol": "2\u03c0 r_3",
        "meaning": "Circumference of 3rd orbit (18\u03c0 a\u2080 \u2248 29.92 \u00c5)",
        "unit": "Angstrom"
      },
      {
        "symbol": "lambda_3",
        "meaning": "Wavelength in 3rd orbit (6\u03c0 a\u2080 \u2248 9.98 \u00c5)",
        "unit": "Angstrom"
      }
    ],
    "validity": [
      "Hydrogen n = 3"
    ],
    "examApplication": "Diagram recognition: counting the number of wave crests/troughs around a circular orbit.",
    "iiserTips": "Count the antinodes or crests around the ring: 3 crests = n = 3; 4 crests = n = 4.",
    "commonTrap": "Counting nodes and confusing with crests; number of wavelengths equals number of complete wave cycles (crests).",
    "crossRefs": [
      "vault-26-87",
      "vault-26-89"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-89",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "General Quantum Integer Condition",
    "latex": "n = \\frac{2\\pi r_n}{\\lambda_{\\text{dB}}} = \\frac{\\text{Circumference}}{\\text{de Broglie Wavelength}} \\in \\{1, 2, 3, 4, \\dots\\}",
    "description": "The principal quantum number n is literally the topological winding number: the number of complete matter wave oscillations that fit into the circular orbit circumference.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Number of matter wavelengths around the orbit",
        "unit": "positive integer"
      }
    ],
    "validity": [
      "Must be an exact positive integer for stationary state"
    ],
    "examApplication": "Determining the quantum number of an orbit given radius and electron momentum.",
    "iiserTips": "If 2\u03c0 r / \u03bb is not an exact integer (e.g. 2.4 or 3.7), the path CANNOT be an allowed stationary state.",
    "commonTrap": "Accepting non-integer values of n.",
    "crossRefs": [
      "vault-26-84",
      "vault-26-94"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-90",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Matter Wavelength on nth Orbit",
    "latex": "\\lambda_n = \\frac{2\\pi r_n}{n} = \\frac{h}{p_n} = \\frac{h}{m_e v_n}",
    "description": "General formula relating the matter wavelength of an electron in any orbit to its radius r_n and quantum number n.",
    "variables": [
      {
        "symbol": "lambda_n",
        "meaning": "Electron de Broglie wavelength in nth orbit",
        "unit": "m or Angstrom"
      }
    ],
    "validity": [
      "All hydrogen-like circular orbits"
    ],
    "examApplication": "Solving for wavelength directly when orbit radius is known.",
    "iiserTips": "\u03bb_n is simply circumference divided by n.",
    "commonTrap": "Multiplying circumference by n instead of dividing.",
    "crossRefs": [
      "vault-26-84",
      "vault-26-91"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-91",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Matter Wavelength Scaling in Hydrogen",
    "latex": "\\lambda_n = 2\\pi a_0 n = n \\lambda_1 \\propto n \\quad (\\text{for Hydrogen, } Z = 1)",
    "description": "In the hydrogen atom, the electron's de Broglie wavelength is directly proportional to the principal quantum number n: \u03bb\u2081 : \u03bb\u2082 : \u03bb\u2083 = 1 : 2 : 3.",
    "variables": [
      {
        "symbol": "lambda_1",
        "meaning": "Ground state wavelength (2\u03c0 a\u2080 \u2248 3.325 \u00c5)",
        "unit": "Angstrom"
      },
      {
        "symbol": "n",
        "meaning": "Principal quantum number",
        "unit": "integer"
      }
    ],
    "validity": [
      "Neutral hydrogen atom (Z = 1)"
    ],
    "examApplication": "Quick scaling problems: finding wavelength in 4th orbit (\u03bb\u2084 = 4 \u03bb\u2081 \u2248 13.3 \u00c5).",
    "iiserTips": "Notice the beautiful contrast: Orbital speed v_n \u221d 1/n; Orbital radius r_n \u221d n\u00b2; Matter wavelength \u03bb_n \u221d n!",
    "commonTrap": "Assuming \u03bb_n \u221d 1/n; because v_n \u221d 1/n, momentum p_n drops, so wavelength \u03bb_n = h/p_n INCREASES proportionally with n.",
    "crossRefs": [
      "vault-26-86",
      "vault-26-90",
      "vault-26-92"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-92",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Matter Wavelength Scaling in Hydrogen-Like Ions",
    "latex": "\\lambda_n(Z) = \\frac{2\\pi a_0 n}{Z} = \\frac{\\lambda_n(\\text{H})}{Z} \\propto \\frac{n}{Z}",
    "description": "For a hydrogen-like ion of nuclear charge Z, the electron matter wavelength in the nth orbit scales as n / Z.",
    "variables": [
      {
        "symbol": "Z",
        "meaning": "Nuclear charge number",
        "unit": "dimensionless"
      },
      {
        "symbol": "n",
        "meaning": "Principal quantum number",
        "unit": "integer"
      }
    ],
    "validity": [
      "Hydrogenic single-electron ions"
    ],
    "examApplication": "Comparing electron matter wavelengths in H, He\u207a, and Li\u00b2\u207a.",
    "iiserTips": "In He\u207a (Z = 2), the electron moves twice as fast, so its matter wavelength is HALVED: \u03bb_n(He\u207a) = \u03bb_n(H) / 2.",
    "commonTrap": "Forgetting the 1/Z factor for hydrogen-like ions.",
    "crossRefs": [
      "vault-26-52",
      "vault-26-91"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-93",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Constructive Interference & Phase Matching Around Orbit",
    "latex": "\\Delta \\phi_{\\text{round-trip}} = k \\cdot (2\\pi r_n) = \\left(\\frac{2\\pi}{\\lambda_{\\text{dB}}}\\right) (2\\pi r_n) = 2\\pi n \\iff \\text{Constructive Phase Match}",
    "description": "After traversing one complete circuit of 360\u00b0, the total accumulated wave phase change is an exact multiple of 2\u03c0, causing the wave to reinforce itself constructively on successive circuits.",
    "variables": [
      {
        "symbol": "\u0394phi",
        "meaning": "Round-trip phase change",
        "unit": "rad"
      },
      {
        "symbol": "k",
        "meaning": "Wave number (2\u03c0 / \u03bb_dB)",
        "unit": "rad/m"
      }
    ],
    "validity": [
      "Allowed stationary Bohr orbits"
    ],
    "examApplication": "Wave optics analogy explaining atomic resonance.",
    "iiserTips": "Identical to the resonance condition in a laser cavity or acoustic pipe: constructive round-trip interference creates a stable standing wave.",
    "commonTrap": "Confusing constructive phase match around the orbit with optical interference of light.",
    "crossRefs": [
      "vault-26-84",
      "vault-26-94"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-94",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Non-Allowed Circular Paths & Destructive Phase Mismatch",
    "latex": "2\\pi r \\neq n \\lambda_{\\text{dB}} \\implies \\Delta \\phi \\neq 2\\pi n \\implies \\text{Destructive Interference (Wave Annihilation)}",
    "description": "If a circular orbit has a circumference that is not an integer multiple of the matter wavelength, the wave continuously shifts phase on each turn and destructively cancels itself out to zero amplitude.",
    "variables": [
      {
        "symbol": "Forbidden Orbit",
        "meaning": "Any radius where constructive standing wave condition fails",
        "unit": "state"
      }
    ],
    "validity": [
      "Elementary standing-wave explanation of forbidden states"
    ],
    "examApplication": "Explaining why electrons cannot orbit at arbitrary distances like planets.",
    "iiserTips": "This is why intermediate radii (e.g. r = 2.5 a\u2080) do not exist: a matter wave cannot exist stably without destructive self-cancellation.",
    "commonTrap": "Assuming non-allowed orbits are forbidden by electric force; electric force allows any radius classically, but WAVE MECHANICS forbids non-resonant orbits.",
    "crossRefs": [
      "vault-26-84",
      "vault-26-93"
    ],
    "isHighYield": true
  },
  {
    "id": "vault-26-95",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Standing-Wave Model vs Modern 3D Quantum Orbitals",
    "latex": "\\text{de Broglie 1D Ring (1924)} \\xrightarrow{\\text{Schr\u00f6dinger 3D Wave Equation (1926)}} \\psi(r, \\theta, \\phi) \\text{ and } |\\psi|^2 \\text{ (Probability Density)}",
    "description": "While de Broglie's standing-wave model on a circular ring provides brilliant physical intuition, modern quantum mechanics replaces 1D circular orbits with three-dimensional complex wavefunctions \u03c8 and probability clouds |\u03c8|\u00b2.",
    "variables": [
      {
        "symbol": "psi",
        "meaning": "Schr\u00f6dinger 3D wavefunction",
        "unit": "m^(-3/2)"
      },
      {
        "symbol": "|psi|\u00b2",
        "meaning": "Probability density of finding electron at (r, \u03b8, \u03c6)",
        "unit": "m\u207b\u00b3"
      }
    ],
    "validity": [
      "Historical and conceptual boundary of the Bohr-de Broglie model"
    ],
    "examApplication": "Understanding the limits of Bohr-de Broglie theory and transition to modern quantum mechanics.",
    "iiserTips": "In modern quantum mechanics, ground state has orbital angular momentum L = 0 (s-orbital), whereas Bohr's model gave L = 1 \u0127.",
    "commonTrap": "Believing electrons physically follow a circular wavy track; the wave is a probability wave in 3D space.",
    "crossRefs": [
      "vault-26-56",
      "vault-26-85"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-96",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Matter Wave Velocities in Atomic Orbits",
    "latex": "v_{\\text{group}} = v_n \\quad \\text{and} \\quad v_{\\text{phase}} = \\frac{c^2}{v_n} > c",
    "description": "For the de Broglie electron matter wave inside an atom, the envelope group velocity v_group matches the physical electron orbital speed v_n, while the phase velocity v_phase exceeds the speed of light without violating relativity.",
    "variables": [
      {
        "symbol": "v_group",
        "meaning": "Group velocity of wave packet (= v_n)",
        "unit": "m/s"
      },
      {
        "symbol": "v_phase",
        "meaning": "Phase velocity of matter wave (c\u00b2 / v_n)",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Relativistic matter wave packet mechanics"
    ],
    "examApplication": "Conceptual questions on phase vs group velocity in matter waves.",
    "iiserTips": "Group velocity carries physical mass, energy, and information, and is always less than c (v_group \u2248 2.19 \u00d7 10\u2076 m/s < c).",
    "commonTrap": "Claiming matter waves violate relativity because phase velocity exceeds c; phase velocity carries no signal.",
    "crossRefs": [
      "vault-26-38",
      "vault-26-82"
    ],
    "isHighYield": false
  },
  {
    "id": "vault-26-97",
    "chapterId": 26,
    "moduleId": 5,
    "category": "de Broglie Quantisation",
    "title": "Synthesis: Matter Waves to Quantised Energy Levels",
    "latex": "2\\pi r_n = n \\lambda_{\\text{dB}} + F_{\\text{Coulomb}} = \\frac{m v^2}{r} \\implies E_n = -\\frac{13.6 Z^2}{n^2}\\text{ eV}",
    "description": "Complete unification: combining de Broglie's wave condition with Newton's second law under Coulomb force uniquely determines the discrete atomic energy levels E_n = -13.6 Z\u00b2 / n\u00b2 eV without any arbitrary ad-hoc postulates.",
    "variables": [
      {
        "symbol": "E_n",
        "meaning": "Discrete energy eigenvalues",
        "unit": "eV"
      }
    ],
    "validity": [
      "Full Bohr-de Broglie unified formulation"
    ],
    "examApplication": "Summary questions highlighting the synthesis of wave mechanics and electrostatic dynamics.",
    "iiserTips": "Atomic quantization is not an arbitrary rule; it is a direct consequence of wave confinement (standing waves in a Coulomb well).",
    "commonTrap": "Viewing Bohr's model and de Broglie's hypothesis as conflicting; de Broglie provided the wave foundation for Bohr's model.",
    "crossRefs": [
      "vault-26-46",
      "vault-26-84",
      "vault-26-85"
    ],
    "isHighYield": true
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "table-rutherford-scattering",
    "title": "Master Table 01: Rutherford Alpha Scattering Reference Parameters",
    "subtitle": "Geiger-Marsden scattering geometry, impact parameter values, and angular cross-section dependencies",
    "headers": [
      "Parameter / Angle (\\theta)",
      "Impact Parameter b",
      "Scattering Fraction N(\\theta)/N(0)",
      "Closest Approach r_\\text{min}",
      "Physical Significance & Trajectory"
    ],
    "rows": [
      [
        "\\theta \\to 0^\\circ \\text{ (Undeviated)}",
        "b \\to \\infty \\text{ (large)}",
        "\\text{Maximal } (\\sim 99.86\\%)",
        "> 10^{-11} \\text{ m}",
        "Alpha particle traverses atomic electron cloud with virtually zero deflection; probes vast empty space."
      ],
      [
        "\\theta = 30^\\circ",
        "b = \\frac{r_0}{2} \\cot(15^\\circ) \\approx 1.866 r_0",
        "\\propto \\csc^4(15^\\circ) \\approx 223.9",
        "r_\\text{min} = \\frac{r_0}{2}(1 + \\csc 15^\\circ)",
        "Distant Coulomb interaction; weak repulsion by positive nucleus, grazing hyperbolic trajectory."
      ],
      [
        "\\theta = 60^\\circ",
        "b = \\frac{r_0}{2} \\cot(30^\\circ) \\approx 0.866 r_0",
        "\\propto \\csc^4(30^\\circ) = 16.0",
        "r_\\text{min} = \\frac{r_0}{2}(1 + \\csc 30^\\circ) = 1.50 r_0",
        "Moderate Coulomb deflection; significant trajectory curvature."
      ],
      [
        "\\theta = 90^\\circ \\text{ (Right Angle)}",
        "b = \\frac{r_0}{2} \\cot(45^\\circ) = 0.500 r_0",
        "\\propto \\csc^4(45^\\circ) = 4.00",
        "r_\\text{min} = \\frac{r_0}{2}(1 + \\sqrt{2}) \\approx 1.207 r_0",
        "Impact parameter exactly half of head-on closest approach distance r_0."
      ],
      [
        "\\theta > 90^\\circ \\text{ (Large Angle)}",
        "b < 0.500 r_0",
        "< 1 \\text{ in } 8000",
        "r_\\text{min} < 1.207 r_0",
        "Backward hemisphere scattering; conclusively proved all positive charge and mass are concentrated in a dense core."
      ],
      [
        "\\theta = 180^\\circ \\text{ (Head-on Rebound)}",
        "b = 0",
        "\\text{Minimum relative cross-section}",
        "r_0 = \\frac{2 k_e Z e^2}{K_\\alpha} \\approx 41.3 \\text{ fm (for 5.5 MeV Au)}",
        "Instantaneous turnaround where K_\\alpha = U_\\text{coulomb}; sets upper bound on nuclear radius R_0."
      ]
    ],
    "keyTakeaway": "Only 1 in ~8,000 alpha particles deflects past 90 degrees, proving the nucleus occupies less than 10^-14 of the atomic volume while holding >99.9% of its mass."
  },
  {
    "id": "table-atomic-models-comparison",
    "title": "Master Table 02: Comparison of Thomson, Rutherford, and Bohr Atomic Models",
    "subtitle": "Evolution from static continuous charge distribution to planetary and quantised orbital mechanics",
    "headers": [
      "Feature / Attribute",
      "Thomson Plum-Pudding Model (1904)",
      "Rutherford Planetary Model (1911)",
      "Bohr Quantised Model (1913)"
    ],
    "rows": [
      [
        "Positive Charge Distribution",
        "Uniform sphere of radius R \\sim 10^{-10} \\text{ m}",
        "Concentrated tiny nucleus r_N \\sim 10^{-15} \\text{ m}",
        "Concentrated central nucleus of radius \\sim 10^{-15} \\text{ m}"
      ],
      [
        "Electron Location & Motion",
        "Embedded statically or vibrating around equilibrium",
        "Revolving in classical circular/elliptical orbits",
        "Revolving only in discrete non-radiating stationary orbits"
      ],
      [
        "Electrostatic / Mechanical Balance",
        "Restoring harmonic force F = -kr inside sphere",
        "Coulomb attraction balances centripetal force: \\frac{m v^2}{r} = \\frac{k_e Z e^2}{r^2}",
        "Coulomb-centripetal balance constrained by L = n\\hbar"
      ],
      [
        "Electrodynamic Stability",
        "Stable classically, but cannot explain large-angle scattering",
        "Unstable: accelerated electrons radiate EM waves and spiral into nucleus in \\sim 10^{-10} \\text{ s}",
        "Stable by postulate: electrons in stationary states do NOT radiate electromagnetic energy"
      ],
      [
        "Spectral Emission Explanation",
        "Vibrational frequencies: predicts continuous or few harmonic lines",
        "Predicts continuous spectrum as orbital radius shrinks continuously",
        "Discrete line spectra explained via quantum jumps: \\Delta E = h\\nu = hc/\\lambda"
      ],
      [
        "Major Successes",
        "Explained atomic neutrality, thermionic and photoelectric emission",
        "Discovered atomic nucleus and explained large-angle alpha scattering",
        "Derived exact Rydberg constant, spectral series, and ground radius a_0 \\approx 0.529 \\text{ \\AA}"
      ],
      [
        "Key Failures / Limitations",
        "Could not explain alpha scattering (>90 deg) or discrete spectra",
        "Classical electromagnetic collapse; cannot explain discrete spectral lines",
        "Only works for 1-electron systems; cannot explain fine structure, Zeeman/Stark effects, or line intensities"
      ]
    ],
    "keyTakeaway": "Bohr reconciled Rutherford's nuclear model with atomic stability and discrete line spectra by quantising orbital angular momentum: L = n\\hbar."
  },
  {
    "id": "table-atomic-spectra-types",
    "title": "Master Table 03: Atomic Spectra Master Classification",
    "subtitle": "Emission vs absorption, continuous vs discrete line spectra, and diagnostic mechanisms",
    "headers": [
      "Spectrum Type",
      "Physical Source / Emitter",
      "Appearance / Dispersion Pattern",
      "Underlying Atomic Transition",
      "Practical IISER IAT Examples"
    ],
    "rows": [
      [
        "Continuous Emission Spectrum",
        "Incandescent solid, liquid, or dense hot gas under extreme pressure",
        "Unbroken rainbow band containing all wavelengths without gaps",
        "Thermal blackbody radiation from bulk collective lattice/free electron collisions",
        "Hot tungsten filament lamp, molten iron, core of a star"
      ],
      [
        "Line Emission Spectrum",
        "Low-pressure excited gas/vapour in discharge tube",
        "Discrete bright coloured sharp lines separated by dark intervals",
        "Electrons de-exciting from upper discrete stationary state E_i to lower state E_f: h\\nu = E_i - E_f",
        "Hydrogen discharge tube (Balmer lines), sodium vapour lamp (yellow doublet 589.0/589.6 nm), neon signs"
      ],
      [
        "Band Emission Spectrum",
        "Excited molecular gas (diatomic or polyatomic molecules)",
        "Fluted bands sharp at one edge (band head) and fading away at other",
        "Simultaneous electronic, vibrational, and rotational transitions in molecules",
        "CO, N_2 discharge tubes; molecular emissions in aurora borealis"
      ],
      [
        "Line Absorption Spectrum",
        "Continuous light passing through cold low-pressure monoatomic gas",
        "Continuous rainbow crossed by discrete dark absorption lines",
        "Ground-state or low-state electrons absorbing photons matching exact gap: h\\nu = E_f - E_i",
        "Fraunhofer lines in solar spectrum; cold hydrogen gas absorbing Lyman series"
      ],
      [
        "Band Absorption Spectrum",
        "Continuous light passing through cold molecular gas or solution",
        "Continuous background crossed by dark absorption bands",
        "Molecules absorbing photon bands corresponding to combined vibronic excitations",
        "KMnO_4 solution, iodine vapour, atmospheric ozone absorption bands"
      ]
    ],
    "keyTakeaway": "Kirchhoff's law: every element emits and absorbs the exact same characteristic set of wavelengths under identical atomic transition conditions."
  },
  {
    "id": "table-bohr-hydrogen-constants",
    "title": "Master Table 04: Bohr Ground State Parameters and Physical Constants (Z = 1, n = 1)",
    "subtitle": "Standard fundamental benchmarks and conversion factors for hydrogenic ground calculations",
    "headers": [
      "Quantity / Parameter",
      "Algebraic Formula",
      "Exact SI Value",
      "Atomic / Useful Unit Value"
    ],
    "rows": [
      [
        "Bohr Radius (Ground State Radius)",
        "a_0 = \\frac{4\\pi\\varepsilon_0 \\hbar^2}{m_e e^2} = \\frac{\\hbar}{m_e c \\alpha}",
        "5.291772109 \\times 10^{-11} \\text{ m}",
        "0.529177 \\text{ \\AA} \\approx 0.53 \\text{ \\AA}"
      ],
      [
        "Bohr Orbital Velocity",
        "v_1 = \\frac{e^2}{4\\pi\\varepsilon_0 \\hbar} = c\\alpha",
        "2.187691263 \\times 10^6 \\text{ m/s}",
        "\\approx \\frac{c}{137} \\approx 2.19 \\times 10^6 \\text{ m/s}"
      ],
      [
        "Ground State Total Energy",
        "E_1 = -\\frac{m_e e^4}{8\\varepsilon_0^2 h^2} = -\\frac{1}{2}m_e c^2 \\alpha^2",
        "-2.179872361 \\times 10^{-18} \\text{ J}",
        "-13.605693 \\text{ eV} \\approx -13.6 \\text{ eV} = -1 \\text{ Ry}"
      ],
      [
        "Ground State Kinetic Energy",
        "K_1 = -E_1 = \\frac{1}{2} m_e v_1^2",
        "+2.179872361 \\times 10^{-18} \\text{ J}",
        "+13.606 \\text{ eV} \\approx +13.6 \\text{ eV}"
      ],
      [
        "Ground State Potential Energy",
        "U_1 = 2E_1 = -\\frac{k_e e^2}{a_0}",
        "-4.359744722 \\times 10^{-18} \\text{ J}",
        "-27.211 \\text{ eV} \\approx -27.2 \\text{ eV}"
      ],
      [
        "Ground Orbital Period",
        "T_1 = \\frac{2\\pi a_0}{v_1} = \\frac{32\\pi^2 \\varepsilon_0^2 \\hbar^3}{m_e e^4}",
        "1.5198298 \\times 10^{-16} \\text{ s}",
        "\\approx 0.152 \\text{ fs}"
      ],
      [
        "Orbital Revolution Frequency",
        "f_1 = \\frac{1}{T_1} = \\frac{v_1}{2\\pi a_0}",
        "6.5796839 \\times 10^{15} \\text{ Hz}",
        "6.58 \\times 10^{15} \\text{ rev/s}"
      ],
      [
        "Orbital Electric Current",
        "I_1 = e f_1 = \\frac{e v_1}{2\\pi a_0}",
        "1.05414 \\times 10^{-3} \\text{ A}",
        "1.054 \\text{ mA}"
      ],
      [
        "Central Magnetic Field",
        "B_1 = \\frac{\\mu_0 I_1}{2 a_0} = \\frac{\\mu_0 e v_1}{4\\pi a_0^2}",
        "12.5165 \\text{ T}",
        "12.52 \\text{ Tesla}"
      ],
      [
        "Orbital Magnetic Dipole Moment",
        "\\mu_1 = I_1 A_1 = \\frac{e}{2 m_e} L_1 = \\mu_B",
        "9.274010078 \\times 10^{-24} \\text{ J/T}",
        "1.000 \\text{ Bohr Magneton (}\\mu_B\\text{)}"
      ],
      [
        "Rydberg Constant for Hydrogen (R_H)",
        "R_H = \\frac{\\mu}{m_e} R_\\infty = \\frac{M}{M + m_e} R_\\infty",
        "1.096775834 \\times 10^7 \\text{ m}^{-1}",
        "\\frac{1}{R_H} = 91.176 \\text{ nm} \\approx 912 \\text{ \\AA}"
      ],
      [
        "Fine Structure Constant",
        "\\alpha = \\frac{e^2}{4\\pi\\varepsilon_0 \\hbar c} = \\frac{v_1}{c}",
        "7.297352569 \\times 10^{-3}",
        "\\approx \\frac{1}{137.036}"
      ]
    ],
    "keyTakeaway": "Ground-state velocity is exactly c/137, while kinetic energy equals the magnitude of total bound energy: K = -E and U = 2E."
  },
  {
    "id": "table-hydrogenic-scaling-matrix",
    "title": "Master Table 05: Hydrogenic Ion Parameter Scaling Matrix (Z, n)",
    "subtitle": "Complete scaling laws with specific ground-state numerical values for H, He+, Li2+, and Be3+",
    "headers": [
      "Physical Quantity",
      "Scaling Law (Z, n)",
      "Hydrogen H (Z=1)",
      "Helium Ion He+ (Z=2)",
      "Lithium Ion Li2+ (Z=3)",
      "Beryllium Ion Be3+ (Z=4)"
    ],
    "rows": [
      [
        "Orbital Radius r_n",
        "r_n \\propto \\frac{n^2}{Z}",
        "0.529 \\text{ \\AA}",
        "0.265 \\text{ \\AA}",
        "0.176 \\text{ \\AA}",
        "0.132 \\text{ \\AA}"
      ],
      [
        "Orbital Speed v_n",
        "v_n \\propto \\frac{Z}{n}",
        "2.19 \\times 10^6 \\text{ m/s}",
        "4.38 \\times 10^6 \\text{ m/s}",
        "6.56 \\times 10^6 \\text{ m/s}",
        "8.75 \\times 10^6 \\text{ m/s}"
      ],
      [
        "Orbital Period T_n",
        "T_n \\propto \\frac{n^3}{Z^2}",
        "1.52 \\times 10^{-16} \\text{ s}",
        "0.38 \\times 10^{-16} \\text{ s}",
        "0.17 \\times 10^{-16} \\text{ s}",
        "0.095 \\times 10^{-16} \\text{ s}"
      ],
      [
        "Orbital Frequency f_n",
        "f_n \\propto \\frac{Z^2}{n^3}",
        "6.58 \\times 10^{15} \\text{ Hz}",
        "26.32 \\times 10^{15} \\text{ Hz}",
        "59.22 \\times 10^{15} \\text{ Hz}",
        "105.28 \\times 10^{15} \\text{ Hz}"
      ],
      [
        "Total Energy E_n",
        "E_n \\propto -\\frac{Z^2}{n^2}",
        "-13.6 \\text{ eV}",
        "-54.4 \\text{ eV}",
        "-122.4 \\text{ eV}",
        "-217.6 \\text{ eV}"
      ],
      [
        "Ionisation Energy E_\\text{ion}",
        "E_\\text{ion} \\propto \\frac{Z^2}{n^2}",
        "+13.6 \\text{ eV}",
        "+54.4 \\text{ eV}",
        "+122.4 \\text{ eV}",
        "+217.6 \\text{ eV}"
      ],
      [
        "Equivalent Current I_n",
        "I_n \\propto \\frac{Z^2}{n^3}",
        "1.05 \\text{ mA}",
        "4.22 \\text{ mA}",
        "9.49 \\text{ mA}",
        "16.87 \\text{ mA}"
      ],
      [
        "Central B-field B_n",
        "B_n \\propto \\frac{Z^3}{n^5}",
        "12.52 \\text{ T}",
        "100.16 \\text{ T}",
        "338.04 \\text{ T}",
        "801.28 \\text{ T}"
      ],
      [
        "Orbital Dipole \\mu_n",
        "\\mu_n \\propto n",
        "1 \\mu_B",
        "1 \\mu_B",
        "1 \\mu_B",
        "1 \\mu_B"
      ],
      [
        "de Broglie \\lambda_n",
        "\\lambda_n \\propto \\frac{n}{Z}",
        "3.32 \\text{ \\AA}",
        "1.66 \\text{ \\AA}",
        "1.11 \\text{ \\AA}",
        "0.83 \\text{ \\AA}"
      ]
    ],
    "keyTakeaway": "Magnetic field at the nucleus scales as Z^3/n^5, causing immense internal fields of over 100 Tesla in He+ ground state."
  },
  {
    "id": "table-spectral-series-master",
    "title": "Master Table 06: Hydrogen Spectral Series Comprehensive Master Reference",
    "subtitle": "Complete boundary parameters, wavelengths, spectral domains, and visible line designations",
    "headers": [
      "Series Name",
      "Lower Level (n_1)",
      "Upper Levels (n_2)",
      "EM Spectral Domain",
      "First Line (\\lambda_\\text{max})",
      "Series Limit (\\lambda_\\text{min})",
      "Bandwidth / Line Ratio"
    ],
    "rows": [
      [
        "Lyman Series",
        "n_1 = 1",
        "n_2 = 2, 3, 4, \\dots, \\infty",
        "Ultraviolet (UV)",
        "121.57 \\text{ nm (1216 \\AA)}",
        "91.18 \\text{ nm (912 \\AA)}",
        "\\frac{\\lambda_\\text{max}}{\\lambda_\\text{min}} = \\frac{4}{3} \\approx 1.333"
      ],
      [
        "Balmer Series",
        "n_1 = 2",
        "n_2 = 3, 4, 5, 6, \\dots, \\infty",
        "Visible (n_2=3..6) & Near UV (\\ge 7)",
        "656.28 \\text{ nm (H-}\\alpha\\text{, Red)}",
        "364.71 \\text{ nm (3647 \\AA)}",
        "\\frac{\\lambda_\\text{max}}{\\lambda_\\text{min}} = \\frac{9}{5} = 1.800"
      ],
      [
        "Paschen Series",
        "n_1 = 3",
        "n_2 = 4, 5, 6, \\dots, \\infty",
        "Infrared (Near IR)",
        "1875.6 \\text{ nm (18756 \\AA)}",
        "820.6 \\text{ nm (8206 \\AA)}",
        "\\frac{\\lambda_\\text{max}}{\\lambda_\\text{min}} = \\frac{16}{7} \\approx 2.286"
      ],
      [
        "Brackett Series",
        "n_1 = 4",
        "n_2 = 5, 6, 7, \\dots, \\infty",
        "Infrared (Mid IR)",
        "4052.3 \\text{ nm (40523 \\AA)}",
        "1458.8 \\text{ nm (14588 \\AA)}",
        "\\frac{\\lambda_\\text{max}}{\\lambda_\\text{min}} = \\frac{25}{9} \\approx 2.778"
      ],
      [
        "Pfund Series",
        "n_1 = 5",
        "n_2 = 6, 7, 8, \\dots, \\infty",
        "Infrared (Far IR)",
        "7459.9 \\text{ nm (74599 \\AA)}",
        "2279.4 \\text{ nm (22794 \\AA)}",
        "\\frac{\\lambda_\\text{max}}{\\lambda_\\text{min}} = \\frac{36}{11} \\approx 3.273"
      ],
      [
        "Humphreys Series",
        "n_1 = 6",
        "n_2 = 7, 8, 9, \\dots, \\infty",
        "Infrared (Far IR)",
        "12371.9 \\text{ nm}",
        "3282.3 \\text{ nm}",
        "\\frac{\\lambda_\\text{max}}{\\lambda_\\text{min}} = \\frac{49}{13} \\approx 3.769"
      ]
    ],
    "keyTakeaway": "Balmer is the ONLY series with lines in the human visible range (H-alpha, H-beta, H-gamma, H-delta); all other series are strictly UV or IR."
  },
  {
    "id": "table-transition-line-counting",
    "title": "Master Table 07: Emission Line Counting and Transition Combinatorics",
    "subtitle": "Macroscopic gas ensemble vs single isolated atom cascade scenarios",
    "headers": [
      "Excited Level n",
      "Ensemble Total Lines N = \\frac{n(n-1)}{2}",
      "Single Atom Max Lines n - 1",
      "Lyman Lines (to n=1)",
      "Balmer Lines (to n=2)",
      "Paschen Lines (to n=3)"
    ],
    "rows": [
      [
        "n = 2",
        "1",
        "1",
        "1 (2 \\to 1)",
        "0",
        "0"
      ],
      [
        "n = 3",
        "3",
        "2",
        "2 (3 \\to 1, 2 \\to 1)",
        "1 (3 \\to 2)",
        "0"
      ],
      [
        "n = 4",
        "6",
        "3",
        "3 (4\\to 1, 3\\to 1, 2\\to 1)",
        "2 (4\\to 2, 3\\to 2)",
        "1 (4\\to 3)"
      ],
      [
        "n = 5",
        "10",
        "4",
        "4 (5..2 \\to 1)",
        "3 (5..3 \\to 2)",
        "2 (5..4 \\to 3)"
      ],
      [
        "n = 6",
        "15",
        "5",
        "5",
        "4",
        "3"
      ],
      [
        "General n_i \\to n_f",
        "\\frac{(n_i - n_f)(n_i - n_f + 1)}{2}",
        "n_i - n_f",
        "n_i - 1",
        "\\max(0, n_i - 2)",
        "\\max(0, n_i - 3)"
      ]
    ],
    "keyTakeaway": "In a macroscopic sample containing millions of excited atoms, ALL n(n-1)/2 combinatorial paths appear; an individual atom emits at most n-1 photons."
  },
  {
    "id": "table-debroglie-standing-waves",
    "title": "Master Table 08: de Broglie Standing-Wave Parameters Across Bohr Orbits",
    "subtitle": "Geometric quantization, orbital circumferences, matter wavelengths, and node-antinode topologies",
    "headers": [
      "Orbit n",
      "Radius r_n",
      "Orbital Circumference 2\\pi r_n",
      "de Broglie Wavelength \\lambda_n",
      "Circumference / Wavelength Ratio",
      "Waveform Topology"
    ],
    "rows": [
      [
        "n = 1 (Ground)",
        "a_0 = 0.529 \\text{ \\AA}",
        "2\\pi a_0 \\approx 3.325 \\text{ \\AA}",
        "\\lambda_1 = 2\\pi a_0 \\approx 3.325 \\text{ \\AA}",
        "\\frac{2\\pi r_1}{\\lambda_1} = 1",
        "1 fundamental full standing wave; 2 nodes, 2 antinodes"
      ],
      [
        "n = 2",
        "4 a_0 = 2.117 \\text{ \\AA}",
        "8\\pi a_0 \\approx 13.300 \\text{ \\AA}",
        "\\lambda_2 = 4\\pi a_0 \\approx 6.650 \\text{ \\AA}",
        "\\frac{2\\pi r_2}{\\lambda_2} = 2",
        "2 full standing waves; 4 nodes, 4 antinodes"
      ],
      [
        "n = 3",
        "9 a_0 = 4.763 \\text{ \\AA}",
        "18\\pi a_0 \\approx 29.925 \\text{ \\AA}",
        "\\lambda_3 = 6\\pi a_0 \\approx 9.975 \\text{ \\AA}",
        "\\frac{2\\pi r_3}{\\lambda_3} = 3",
        "3 full standing waves; 6 nodes, 6 antinodes"
      ],
      [
        "n = 4",
        "16 a_0 = 8.467 \\text{ \\AA}",
        "32\\pi a_0 \\approx 53.200 \\text{ \\AA}",
        "\\lambda_4 = 8\\pi a_0 \\approx 13.300 \\text{ \\AA}",
        "\\frac{2\\pi r_4}{\\lambda_4} = 4",
        "4 full standing waves; 8 nodes, 8 antinodes"
      ],
      [
        "n = 5",
        "25 a_0 = 13.229 \\text{ \\AA}",
        "50\\pi a_0 \\approx 83.125 \\text{ \\AA}",
        "\\lambda_5 = 10\\pi a_0 \\approx 16.625 \\text{ \\AA}",
        "\\frac{2\\pi r_5}{\\lambda_5} = 5",
        "5 full standing waves; 10 nodes, 10 antinodes"
      ]
    ],
    "keyTakeaway": "Bohr's angular momentum postulate m_e v r = n\\hbar is mathematically identical to an integer number of electron de Broglie wavelengths fitting the orbit circumference."
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Module 01",
    "severity": "critical",
    "title": "Alpha Particle Exact Identity & Charge",
    "description": "An alpha particle is a helium nucleus (\\text{He}^{2+}), consisting of 2 protons and 2 neutrons with charge q = +2e and mass m_\\alpha \\approx 4 m_p. It has NO orbiting electrons.",
    "wrongAssumption": "Confusing alpha particle with neutral helium atom (q = 0) or singly ionised helium (q = +e). In Coulomb force calculations, always use z = 2.",
    "correctRule": "Always set q_1 = 2e = 3.204 \\times 10^{-19} C in Rutherford scattering equations.",
    "trapScenario": "Question scenario where students commonly fail to account for: Alpha Particle Exact Identity & Charge."
  },
  {
    "id": "trap-02",
    "category": "Module 01",
    "severity": "high",
    "title": "Gold Foil Thinness Requirement",
    "description": "The gold foil used by Geiger and Marsden was extremely thin (~2.1 x 10^-7 m or ~1000 atomic layers) to guarantee single scattering events.",
    "wrongAssumption": "Assuming thicker foil gives better deflection data. Multiple scatterings would average out large angles, mimicking a diffuse Gaussian spread and masking the tiny concentrated nucleus.",
    "correctRule": "Single scattering assumption is valid ONLY for ultra-thin foils where probability of two successive nuclear deflections is negligible.",
    "trapScenario": "Question scenario where students commonly fail to account for: Gold Foil Thinness Requirement."
  },
  {
    "id": "trap-03",
    "category": "Module 01",
    "severity": "critical",
    "title": "Impact Parameter b = 0 vs b > 0",
    "description": "When impact parameter b = 0, the collision is strictly head-on and the deflection angle is \\theta = 180^\\circ (rebound). For any b > 0, \\theta < 180^\\circ.",
    "wrongAssumption": "Thinking b = 0 means the alpha particle misses or passes straight through. b = 0 is a direct central aim at the nuclear center of charge.",
    "correctRule": "Remember: b = (r_0 / 2) cot(\\theta / 2). As b \\to 0, cot(\\theta/2) \\to 0 \\implies \\theta \\to 180^\\circ.",
    "trapScenario": "Question scenario where students commonly fail to account for: Impact Parameter b = 0 vs b > 0."
  },
  {
    "id": "trap-04",
    "category": "Module 01",
    "severity": "high",
    "title": "Closest Approach for Oblique Scattering (b > 0)",
    "description": "For head-on collision, r_\\text{min} = r_0 = \\frac{2 k_e Z e^2}{K_\\alpha}. For oblique collisions (b > 0), r_\\text{min} = \\frac{r_0}{2}(1 + \\csc(\\theta/2)) > r_0.",
    "wrongAssumption": "Using the head-on formula r_0 = \\frac{2 k_e Z e^2}{K_\\alpha} when \\theta \\neq 180^\\circ. At r_\\text{min} for b > 0, the kinetic energy is NOT zero; angular momentum conservation requires tangential velocity v_\\perp > 0.",
    "correctRule": "Use conservation of both total energy and angular momentum (L = m v_0 b) to find r_min for arbitrary deflection angles.",
    "trapScenario": "Question scenario where students commonly fail to account for: Closest Approach for Oblique Scattering (b > 0)."
  },
  {
    "id": "trap-05",
    "category": "Module 01",
    "severity": "critical",
    "title": "Closest Approach r_0 is an Upper Bound, NOT Actual Nuclear Radius",
    "description": "The distance of closest approach r_0 \\approx 41.3 fm for 5.5 MeV alpha particles on gold sets an UPPER BOUND on the nuclear radius R_N, meaning R_N < 41.3 fm.",
    "wrongAssumption": "Equating r_0 to the actual gold nuclear radius. The true radius of gold-197 is R \\approx R_0 A^{1/3} \\approx 1.2 \\times (197)^{1/3} \\approx 7.0 fm.",
    "correctRule": "An alpha particle of 5.5 MeV turns around purely electrostatically outside the nuclear surface without ever feeling the strong nuclear force.",
    "trapScenario": "Question scenario where students commonly fail to account for: Closest Approach r_0 is an Upper Bound, NOT Actual Nuclear Radius."
  },
  {
    "id": "trap-06",
    "category": "Module 01",
    "severity": "medium",
    "title": "Rutherford Cross Section Divergence at Zero Angle",
    "description": "The differential cross section \\frac{d\\sigma}{d\\Omega} \\propto \\csc^4(\\theta/2) diverges to infinity as \\theta \\to 0^\\circ.",
    "wrongAssumption": "Assuming the formula holds down to \\theta = 0^\\circ in real laboratory setups. At very large impact parameters (small \\theta), atomic electrons screen the nuclear Coulomb field.",
    "correctRule": "Rutherford scattering formula is an unscreened Coulomb formula valid only for angles \\theta > \\theta_\\text{screen} \\sim 0.1^\\circ.",
    "trapScenario": "Question scenario where students commonly fail to account for: Rutherford Cross Section Divergence at Zero Angle."
  },
  {
    "id": "trap-07",
    "category": "Module 01",
    "severity": "high",
    "title": "Thomson Model Incapacity for Large Deflections",
    "description": "In Thomson's plum-pudding model, positive charge is smeared over the entire atomic volume (R ~ 10^-10 m). The maximum electric field is far too weak to deflect a fast alpha particle.",
    "wrongAssumption": "Believing Thomson's model predicted deflections of ~5-10 degrees. The maximum deflection in a single encounter in Thomson's model is less than 0.01 degrees.",
    "correctRule": "Multiple scattering through Thomson atoms cannot explain deflections beyond 90 degrees; Rutherford's concentrated nucleus was mathematically indispensable.",
    "trapScenario": "Question scenario where students commonly fail to account for: Thomson Model Incapacity for Large Deflections."
  },
  {
    "id": "trap-08",
    "category": "Module 01",
    "severity": "critical",
    "title": "Classical Electrodynamic Collapse of Rutherford's Atom",
    "description": "According to Maxwell's classical electrodynamics, any accelerated charged particle radiates energy at the Larmor rate P = \\frac{e^2 a^2}{6\\pi\\varepsilon_0 c^3}.",
    "wrongAssumption": "Assuming Rutherford's planetary model was mechanically self-sustaining. Classically, the revolving electron loses energy continuously, spiraling into the nucleus in ~10^-10 seconds.",
    "correctRule": "Bohr resolved this fundamental paradox by postulating non-radiating stationary states where classical radiation is strictly forbidden.",
    "trapScenario": "Question scenario where students commonly fail to account for: Classical Electrodynamic Collapse of Rutherford's Atom."
  },
  {
    "id": "trap-09",
    "category": "Module 02",
    "severity": "high",
    "title": "Classical Radiation vs Discrete Spectral Lines",
    "description": "As a classical electron spirals inward, its orbital radius shrinks continuously and revolution frequency increases continuously, predicting a continuous emission spectrum.",
    "wrongAssumption": "Expecting classical electrodynamics to produce discrete spectral lines. Discrete lines require discrete quantized energy differences \\Delta E = h\\nu.",
    "correctRule": "A discrete line spectrum is definitive experimental evidence of quantum stationary states.",
    "trapScenario": "Question scenario where students commonly fail to account for: Classical Radiation vs Discrete Spectral Lines."
  },
  {
    "id": "trap-10",
    "category": "Module 02",
    "severity": "critical",
    "title": "Cold Hydrogen Gas Absorbs ONLY the Lyman Series",
    "description": "At room temperature, thermal energy k_B T \\approx 0.026 eV is far too small to excite hydrogen atoms from ground state (E_1 = -13.6 eV) to n = 2 (requires 10.2 eV).",
    "wrongAssumption": "Expecting cold hydrogen gas to show dark absorption lines in the visible Balmer series. In cold gas, virtually 100% of atoms are in n = 1, so only Lyman transitions (UV) are absorbed!",
    "correctRule": "Balmer absorption lines appear only in hot stellar atmospheres (e.g. A-type stars at T ~ 10,000 K) where n = 2 is thermally populated.",
    "trapScenario": "Question scenario where students commonly fail to account for: Cold Hydrogen Gas Absorbs ONLY the Lyman Series."
  },
  {
    "id": "trap-11",
    "category": "Module 02",
    "severity": "medium",
    "title": "Fraunhofer Lines Are Absorption Lines, Not Emission",
    "description": "The dark lines crossing the solar rainbow are absorption lines formed when continuous white light from the dense hot photosphere passes through cooler outer gases.",
    "wrongAssumption": "Assuming Fraunhofer lines are missing wavelengths never created by the Sun. They are emitted by the core but scattered/absorbed in the solar chromosphere.",
    "correctRule": "Fraunhofer lines identify chemical elements present in solar and stellar outer atmospheres.",
    "trapScenario": "Question scenario where students commonly fail to account for: Fraunhofer Lines Are Absorption Lines, Not Emission."
  },
  {
    "id": "trap-12",
    "category": "Module 02",
    "severity": "medium",
    "title": "Kirchhoff's Law of Radiation in Spectroscopy",
    "description": "An element emits and absorbs light at the exact same characteristic set of wavelengths under identical atomic energy level transitions.",
    "wrongAssumption": "Thinking absorption lines occur at different wavelengths than emission lines. The photon energy gap \\Delta E = |E_f - E_i| is identical for emission and absorption.",
    "correctRule": "Kirchhoff's law allows sodium vapour to be detected either by its bright yellow D-lines in emission or dark yellow D-lines in absorption.",
    "trapScenario": "Question scenario where students commonly fail to account for: Kirchhoff's Law of Radiation in Spectroscopy."
  },
  {
    "id": "trap-13",
    "category": "Module 02",
    "severity": "high",
    "title": "Continuous vs Line vs Band Spectra Emitters",
    "description": "Continuous spectra arise from condensed matter (solids, liquids, dense plasma). Line spectra arise from rarefied monoatomic gases. Band spectra arise from molecular gases.",
    "wrongAssumption": "Attributing band spectra to single atoms or line spectra to incandescent solid filaments.",
    "correctRule": "Atoms produce sharp discrete lines; molecules produce fluted bands of closely spaced lines; bulk hot solids produce continuous blackbody curves.",
    "trapScenario": "Question scenario where students commonly fail to account for: Continuous vs Line vs Band Spectra Emitters."
  },
  {
    "id": "trap-14",
    "category": "Module 02",
    "severity": "medium",
    "title": "Band Spectrum Origin in Molecular Vibronic States",
    "description": "A band in a molecular spectrum consists of hundreds of tightly packed lines corresponding to electronic transitions coupled with vibrational and rotational quantum jumps.",
    "wrongAssumption": "Treating a band as a continuous blur. Under high-resolution spectroscopy, molecular bands resolve into sets of fine discrete rotational-vibrational lines.",
    "correctRule": "Discharge tubes with N_2 or CO exhibit characteristic molecular band spectra.",
    "trapScenario": "Question scenario where students commonly fail to account for: Band Spectrum Origin in Molecular Vibronic States."
  },
  {
    "id": "trap-15",
    "category": "Module 02",
    "severity": "high",
    "title": "Absorption Wavenumber Calculation",
    "description": "In absorption, an atom transitions from lower state n_i to higher state n_f (n_f > n_i). \\tilde{\\nu} = R_H \\left(\\frac{1}{n_i^2} - \\frac{1}{n_f^2}\\right) > 0.",
    "wrongAssumption": "Using negative signs for absorbed photon energy. Wavelength and frequency of the absorbed photon are always strictly positive quantities.",
    "correctRule": "Always write \\Delta E = E_\\text{upper} - E_\\text{lower} > 0 when computing photon wavelength \\lambda = hc/\\Delta E.",
    "trapScenario": "Question scenario where students commonly fail to account for: Absorption Wavenumber Calculation."
  },
  {
    "id": "trap-16",
    "category": "Module 03",
    "severity": "critical",
    "title": "Bohr Model Applicability: 1-Electron Systems Only!",
    "description": "The Bohr model is strictly valid ONLY for single-electron (hydrogenic) atoms/ions: H (Z=1), He+ (Z=2), Li2+ (Z=3), Be3+ (Z=4), positronium, and muonic atoms.",
    "wrongAssumption": "Applying Bohr formulas directly to neutral helium (He, 2 electrons) or multi-electron atoms. Inter-electron Coulomb repulsion completely breaks Bohr's simple central-force model.",
    "correctRule": "Never use Bohr's equations for systems with more than one electron without screening corrections (effective charge Z_eff).",
    "trapScenario": "Question scenario where students commonly fail to account for: Bohr Model Applicability: 1-Electron Systems Only!."
  },
  {
    "id": "trap-17",
    "category": "Module 03",
    "severity": "high",
    "title": "Bohr Postulate 1 Replaces Maxwell Electrodynamics",
    "description": "Bohr's first postulate states that an electron can revolve in certain non-radiating stationary orbits without violating atomic stability.",
    "wrongAssumption": "Searching for a classical electromagnetic justification for non-radiation within the Bohr model. It is an axiomatic postulate designed to match experimental reality.",
    "correctRule": "Electrodynamic radiation occurs ONLY during quantum transitions between stationary states, never while residing in a stationary state.",
    "trapScenario": "Question scenario where students commonly fail to account for: Bohr Postulate 1 Replaces Maxwell Electrodynamics."
  },
  {
    "id": "trap-18",
    "category": "Module 03",
    "severity": "critical",
    "title": "Orbital Angular Momentum Quantisation Value",
    "description": "Bohr's second postulate asserts L = m_e v r = n \\hbar = n \\frac{h}{2\\pi}, where n \\in \\{1, 2, 3, \\dots\\}.",
    "wrongAssumption": "Writing L = nh instead of n h / (2\\pi) or n\\hbar. Missing the factor of 2\\pi is one of the most common student calculation blunders.",
    "correctRule": "Check units: \\hbar has units of J*s, identical to angular momentum (kg*m^2/s).",
    "trapScenario": "Question scenario where students commonly fail to account for: Orbital Angular Momentum Quantisation Value."
  },
  {
    "id": "trap-19",
    "category": "Module 03",
    "severity": "critical",
    "title": "Bohr Radius Scaling: r_n Proportional to n^2 / Z",
    "description": "The radius of the n-th Bohr orbit is r_n = \\frac{n^2 a_0}{Z}, where a_0 \\approx 0.529 \\text{ \\AA}.",
    "wrongAssumption": "Thinking radius scales linearly with n or directly with Z. Increasing nuclear charge Z pulls the electron inward (smaller radius), while higher n inflates it as n^2.",
    "correctRule": "Radius of n=2 in H is 4 * a_0 = 2.116 A. Radius of n=1 in He+ is a_0 / 2 = 0.265 A.",
    "trapScenario": "Question scenario where students commonly fail to account for: Bohr Radius Scaling: r_n Proportional to n^2 / Z."
  },
  {
    "id": "trap-20",
    "category": "Module 03",
    "severity": "critical",
    "title": "Orbital Velocity Scaling: v_n Proportional to Z / n",
    "description": "The orbital speed of the electron is v_n = \\frac{k_e Z e^2}{n\\hbar} = c\\alpha \\frac{Z}{n} \\approx 2.19 \\times 10^6 \\frac{Z}{n} \\text{ m/s}.",
    "wrongAssumption": "Assuming electrons move faster in outer orbits. Higher orbits have LOWER orbital speeds: v \\propto 1/n.",
    "correctRule": "Outer electrons crawl relative to inner electrons; the ground state electron moves fastest (v_1 \\approx c/137).",
    "trapScenario": "Question scenario where students commonly fail to account for: Orbital Velocity Scaling: v_n Proportional to Z / n."
  },
  {
    "id": "trap-21",
    "category": "Module 03",
    "severity": "critical",
    "title": "Kinetic Energy is Strictly Positive: K = -E",
    "description": "Kinetic energy K_n = \\frac{1}{2} m_e v_n^2 = +\\frac{13.6 Z^2}{n^2} \\text{ eV}. It is always positive.",
    "wrongAssumption": "Writing K_n = -13.6 / n^2 eV. Kinetic energy can never be negative for real particles.",
    "correctRule": "Remember: K = -E_n. Since total bound energy E_n is negative, kinetic energy K is positive.",
    "trapScenario": "Question scenario where students commonly fail to account for: Kinetic Energy is Strictly Positive: K = -E."
  },
  {
    "id": "trap-22",
    "category": "Module 03",
    "severity": "critical",
    "title": "Potential Energy is Negative and Double the Total Energy: U = 2E",
    "description": "The electrostatic potential energy is U_n = -\\frac{k_e Z e^2}{r_n} = -\\frac{27.2 Z^2}{n^2} \\text{ eV} = 2 E_n.",
    "wrongAssumption": "Setting U = E. By the virial theorem for a 1/r potential, \\langle U \\rangle = 2 \\langle E \\rangle = -2 \\langle K \\rangle.",
    "correctRule": "Ground state hydrogen: E_1 = -13.6 eV, K_1 = +13.6 eV, U_1 = -27.2 eV. Notice K + U = 13.6 - 27.2 = -13.6 eV.",
    "trapScenario": "Question scenario where students commonly fail to account for: Potential Energy is Negative and Double the Total Energy: U = 2E."
  },
  {
    "id": "trap-23",
    "category": "Module 03",
    "severity": "high",
    "title": "Significance of Negative Total Energy",
    "description": "Total energy E_n = -13.6 \\frac{Z^2}{n^2} \\text{ eV} < 0 signifies that the electron is electrostatically bound to the nucleus.",
    "wrongAssumption": "Interpreting negative energy as unphysical. A positive energy E > 0 corresponds to an unbound, free electron in a hyperbolic scattering trajectory.",
    "correctRule": "Zero energy (E = 0) corresponds to an electron at rest infinitely far from the nucleus (n \\to \\infty).",
    "trapScenario": "Question scenario where students commonly fail to account for: Significance of Negative Total Energy."
  },
  {
    "id": "trap-24",
    "category": "Module 03",
    "severity": "high",
    "title": "Energy Level Spacing Decreases with Increasing n",
    "description": "The energy gap between adjacent levels is \\Delta E_{n \\to n+1} = 13.6 \\left(\\frac{1}{n^2} - \\frac{1}{(n+1)^2}\\right) = 13.6 \\frac{2n+1}{n^2(n+1)^2}.",
    "wrongAssumption": "Assuming energy levels are equally spaced like a harmonic oscillator (\\Delta E = \\hbar\\omega). In the Coulomb potential, levels crowd closer together as n increases.",
    "correctRule": "Gap between n=1 and n=2 is 10.2 eV; gap between n=2 and n=3 is 1.89 eV; gap between n=3 and n=4 is only 0.66 eV.",
    "trapScenario": "Question scenario where students commonly fail to account for: Energy Level Spacing Decreases with Increasing n."
  },
  {
    "id": "trap-25",
    "category": "Module 03",
    "severity": "high",
    "title": "Excitation Energy vs Ionisation Energy",
    "description": "Excitation energy is the energy required to lift an electron from ground state (n=1) to an excited state n. Ionisation energy is energy to remove it completely to n=\\infty.",
    "wrongAssumption": "Confusing excitation energy with total energy. First excitation energy is \\Delta E_{1\\to 2} = -3.4 - (-13.6) = +10.2 eV, not 3.4 eV.",
    "correctRule": "Ionisation energy from state n is E_\\text{ion}(n) = +13.6 Z^2 / n^2 eV.",
    "trapScenario": "Question scenario where students commonly fail to account for: Excitation Energy vs Ionisation Energy."
  },
  {
    "id": "trap-26",
    "category": "Module 03",
    "severity": "medium",
    "title": "Ionisation Potential vs Ionisation Energy Units",
    "description": "Ionisation energy is measured in eV (or Joules); ionisation potential is the accelerating potential in Volts required to impart that energy: V_\\text{ion} = E_\\text{ion} / e.",
    "wrongAssumption": "Writing ionisation potential with units of eV or ionisation energy with units of Volts.",
    "correctRule": "For hydrogen ground state: Ionisation Energy = 13.6 eV; Ionisation Potential = 13.6 V.",
    "trapScenario": "Question scenario where students commonly fail to account for: Ionisation Potential vs Ionisation Energy Units."
  },
  {
    "id": "trap-27",
    "category": "Module 03",
    "severity": "high",
    "title": "Reduced Mass Correction and Isotope Shifts",
    "description": "Because the nucleus has finite mass M, both electron and nucleus revolve about their common center of mass. The effective electron mass is \\mu = \\frac{m_e M}{m_e + M} < m_e.",
    "wrongAssumption": "Assuming Rydberg constant is identical for hydrogen and deuterium. Since M_D \\approx 2 M_H, \\mu_D > \\mu_H, shifting deuterium spectral lines by ~0.027% (Urey discovery).",
    "correctRule": "R_M = R_\\infty \\frac{M}{M + m_e}. When M \\to \\infty, R_M \\to R_\\infty.",
    "trapScenario": "Question scenario where students commonly fail to account for: Reduced Mass Correction and Isotope Shifts."
  },
  {
    "id": "trap-28",
    "category": "Module 03",
    "severity": "critical",
    "title": "Positronium Exotic Atom Scaling",
    "description": "Positronium consists of an electron and a positron (equal masses m_e). Reduced mass is \\mu = \\frac{m_e \\cdot m_e}{m_e + m_e} = \\frac{m_e}{2}.",
    "wrongAssumption": "Using standard Bohr radius and Rydberg constant for positronium. Radius is DOUBLED (r_1 = 2 a_0 \\approx 1.058 A) and binding energy is HALVED (E_1 = -6.8 eV).",
    "correctRule": "All energy levels and Rydberg constant for positronium are exactly HALF of those of ordinary hydrogen.",
    "trapScenario": "Question scenario where students commonly fail to account for: Positronium Exotic Atom Scaling."
  },
  {
    "id": "trap-29",
    "category": "Module 03",
    "severity": "critical",
    "title": "Muonic Hydrogen Extreme Compression",
    "description": "In muonic hydrogen, a muon (m_\\mu \\approx 206.77 m_e) orbits a proton. The reduced mass is \\mu \\approx 185.8 m_e.",
    "wrongAssumption": "Neglecting reduced mass change. The Bohr radius shrinks by factor of ~186 (r_1 \\approx 285 fm), placing the muon inside the nuclear charge cloud!",
    "correctRule": "Ground state binding energy becomes E_1 \\approx 185.8 \\times (-13.6 \\text{ eV}) \\approx -2.53 \\text{ keV} (X-ray spectral region).",
    "trapScenario": "Question scenario where students commonly fail to account for: Muonic Hydrogen Extreme Compression."
  },
  {
    "id": "trap-30",
    "category": "Module 03",
    "severity": "high",
    "title": "Orbital Frequency vs Radiated Photon Frequency",
    "description": "The classical orbital revolution frequency is f_\\text{orbit} = \\frac{v_n}{2\\pi r_n} \\propto \\frac{Z^2}{n^3}. The radiated photon frequency is \\nu_\\text{photon} = \\frac{E_i - E_f}{h}.",
    "wrongAssumption": "Equating orbital frequency to radiated photon frequency for small quantum numbers n. In general, f_\\text{orbit} \\neq \\nu_\\text{photon}.",
    "correctRule": "They match only in the classical limit n \\to \\infty according to Bohr's Correspondence Principle.",
    "trapScenario": "Question scenario where students commonly fail to account for: Orbital Frequency vs Radiated Photon Frequency."
  },
  {
    "id": "trap-31",
    "category": "Module 03",
    "severity": "medium",
    "title": "Bohr Correspondence Principle at Large n",
    "description": "For high quantum numbers n \\gg 1 and \\Delta n = 1, quantum transition frequency asymptotically converges to classical revolution frequency.",
    "wrongAssumption": "Thinking quantum mechanics contradicts classical mechanics everywhere. Quantum formulas smoothly reproduce classical results when action is much larger than h.",
    "correctRule": "\\nu = \\frac{R_H c (2n+1)}{n^2(n+1)^2} \\to \\frac{2 R_H c}{n^3} = f_\\text{rev} as n \\to \\infty.",
    "trapScenario": "Question scenario where students commonly fail to account for: Bohr Correspondence Principle at Large n."
  },
  {
    "id": "trap-32",
    "category": "Module 04",
    "severity": "critical",
    "title": "Balmer Series: ONLY 4 Lines Lie in Visible Spectrum",
    "description": "Only the first four lines of the Balmer series fall in the human visible range (380-750 nm): H-\\alpha (656.3 nm, red), H-\\beta (486.1 nm, blue-green), H-\\gamma (434.0 nm, blue-violet), H-\\delta (410.2 nm, violet).",
    "wrongAssumption": "Claiming the entire Balmer series is visible. Lines with n_2 \\ge 7 and the series limit (364.7 nm) lie in the near-ultraviolet domain!",
    "correctRule": "State clearly on exam: Balmer has lines in BOTH visible and near-UV regions.",
    "trapScenario": "Question scenario where students commonly fail to account for: Balmer Series: ONLY 4 Lines Lie in Visible Spectrum."
  },
  {
    "id": "trap-33",
    "category": "Module 04",
    "severity": "high",
    "title": "Lyman Series is Strictly Ultraviolet",
    "description": "All lines of the Lyman series (n_1 = 1, n_2 \\ge 2) have wavelengths between 91.18 nm and 121.57 nm, completely inside the vacuum UV spectrum.",
    "wrongAssumption": "Thinking Lyman-alpha can be seen with the naked eye. It cannot penetrate air or optical glass; requires vacuum UV spectrometers.",
    "correctRule": "No Lyman line is visible to the human eye.",
    "trapScenario": "Question scenario where students commonly fail to account for: Lyman Series is Strictly Ultraviolet."
  },
  {
    "id": "trap-34",
    "category": "Module 04",
    "severity": "medium",
    "title": "Paschen, Brackett, Pfund are Exclusively Infrared",
    "description": "Transitions ending on n_1 = 3 (Paschen), n_1 = 4 (Brackett), and n_1 = 5 (Pfund) have photon energies below 1.5 eV, placing them entirely in the infrared.",
    "wrongAssumption": "Searching for visible lines in Paschen or Brackett series.",
    "correctRule": "Lyman = UV, Balmer = Visible + Near-UV, Paschen/Brackett/Pfund = IR.",
    "trapScenario": "Question scenario where students commonly fail to account for: Paschen, Brackett, Pfund are Exclusively Infrared."
  },
  {
    "id": "trap-35",
    "category": "Module 04",
    "severity": "critical",
    "title": "First Line of Series Has Maximum Wavelength (\\lambda_\\text{max})",
    "description": "The first line (n_2 = n_1 + 1) corresponds to the SMALLEST energy transition \\Delta E_\\text{min}, which gives the LONGEST wavelength: \\lambda_\\text{max} = hc / \\Delta E_\\text{min}.",
    "wrongAssumption": "Associating 'first line' with shortest wavelength. Smallest energy gap yields the maximum wavelength.",
    "correctRule": "First line = minimum energy = minimum frequency = MAXIMUM wavelength.",
    "trapScenario": "Question scenario where students commonly fail to account for: First Line of Series Has Maximum Wavelength (\\lambda_\\text{max})."
  },
  {
    "id": "trap-36",
    "category": "Module 04",
    "severity": "critical",
    "title": "Series Limit Has Minimum Wavelength (\\lambda_\\text{min})",
    "description": "The series limit (n_2 = \\infty) represents the transition from the continuum boundary to n_1. It has the LARGEST energy gap and SHORTEST wavelength: \\lambda_\\text{min} = \\frac{n_1^2}{R_H Z^2}.",
    "wrongAssumption": "Confusing series limit with first line. The series limit is the high-frequency cutoff edge of that spectral series.",
    "correctRule": "Series limit formulas: Lyman = 1/R_H (91.2 nm), Balmer = 4/R_H (364.7 nm), Paschen = 9/R_H (820.6 nm).",
    "trapScenario": "Question scenario where students commonly fail to account for: Series Limit Has Minimum Wavelength (\\lambda_\\text{min})."
  },
  {
    "id": "trap-37",
    "category": "Module 04",
    "severity": "high",
    "title": "Bandwidth Ratio \\lambda_\\text{max} / \\lambda_\\text{min} for Any Series",
    "description": "For any series with base state n_1, the ratio of first line to series limit wavelength is \\frac{\\lambda_\\text{max}}{\\lambda_\\text{min}} = \\frac{(n_1 + 1)^2}{2n_1 + 1}.",
    "wrongAssumption": "Calculating each wavelength from scratch during time-pressured IISER IAT questions.",
    "correctRule": "Use the shortcut ratio: Lyman = 4/3 = 1.333; Balmer = 9/5 = 1.800; Paschen = 16/7 = 2.286.",
    "trapScenario": "Question scenario where students commonly fail to account for: Bandwidth Ratio \\lambda_\\text{max} / \\lambda_\\text{min} for Any Series."
  },
  {
    "id": "trap-38",
    "category": "Module 04",
    "severity": "critical",
    "title": "Macroscopic Gas Ensemble Line Count: N = n(n-1)/2",
    "description": "In a gas discharge tube containing trillions of atoms excited to state n, every possible transition pair (n_i, n_f) is realized, producing N = \\frac{n(n-1)}{2} distinct spectral lines.",
    "wrongAssumption": "Using N = n(n-1)/2 when the question specifies a SINGLE isolated excited atom.",
    "correctRule": "Check question phrasing: 'sample of gas' \\implies n(n-1)/2; 'single isolated atom' \\implies max n - 1.",
    "trapScenario": "Question scenario where students commonly fail to account for: Macroscopic Gas Ensemble Line Count: N = n(n-1)/2."
  },
  {
    "id": "trap-39",
    "category": "Module 04",
    "severity": "critical",
    "title": "Single Isolated Atom Cascade Line Count: At Most n - 1",
    "description": "A single excited atom in state n can only take one downward cascade path to ground (e.g. n \\to n-1 \\to n-2 \\dots \\to 1), emitting at most n - 1 photons.",
    "wrongAssumption": "Answering 6 lines for a single atom in n = 4. It can emit at most 3 photons (e.g. 4->3->2->1) or as few as 1 photon (direct 4->1).",
    "correctRule": "A single atom cannot simultaneously de-excite along multiple branched pathways.",
    "trapScenario": "Question scenario where students commonly fail to account for: Single Isolated Atom Cascade Line Count: At Most n - 1."
  },
  {
    "id": "trap-40",
    "category": "Module 04",
    "severity": "high",
    "title": "Atomic Recoil Momentum and Recoil Energy",
    "description": "By conservation of linear momentum, when an atom at rest emits a photon with energy E_\\gamma, the atom recoils with momentum p_\\text{atom} = E_\\gamma / c and kinetic energy K_R = \\frac{E_\\gamma^2}{2 M c^2}.",
    "wrongAssumption": "Assuming the emitted photon has exact energy E_\\gamma = \\Delta E. A tiny fraction of \\Delta E is converted into atomic recoil kinetic energy: E_\\gamma = \\Delta E - K_R.",
    "correctRule": "For Lyman-alpha emission in hydrogen, K_R \\approx 5.5 \\times 10^{-9} eV, negligible for optical lines but crucial in nuclear Mossbauer effect.",
    "trapScenario": "Question scenario where students commonly fail to account for: Atomic Recoil Momentum and Recoil Energy."
  },
  {
    "id": "trap-41",
    "category": "Module 05",
    "severity": "critical",
    "title": "de Broglie Standing Wave Condition: 2\\pi r_n = n \\lambda_\\text{dB}",
    "description": "de Broglie explained Bohr's postulate by showing that an allowed stationary orbit must fit an integral number n of electron matter wavelengths: 2\\pi r_n = n \\lambda_\\text{dB}.",
    "wrongAssumption": "Writing 2\\pi r = (n + 1/2)\\lambda or confusing orbit circumference with diameter. The path length around one closed circular loop is 2\\pi r.",
    "correctRule": "Substituting \\lambda_\\text{dB} = h / (m_e v) directly yields m_e v r = n h / (2\\pi) = n\\hbar.",
    "trapScenario": "Question scenario where students commonly fail to account for: de Broglie Standing Wave Condition: 2\\pi r_n = n \\lambda_\\text{dB}."
  },
  {
    "id": "trap-42",
    "category": "Module 05",
    "severity": "high",
    "title": "Destructive Interference in Non-Allowed Orbits",
    "description": "If an orbit does not satisfy 2\\pi r = n\\lambda, the matter wave undergoes a phase shift on each successive revolution, causing complete destructive self-interference.",
    "wrongAssumption": "Thinking non-allowed orbits are forbidden by some mechanical barrier. They are eliminated by destructive wave interference over many revolutions.",
    "correctRule": "Only standing waves with constructive phase match survive without dampening out.",
    "trapScenario": "Question scenario where students commonly fail to account for: Destructive Interference in Non-Allowed Orbits."
  },
  {
    "id": "trap-43",
    "category": "Module 05",
    "severity": "high",
    "title": "de Broglie Wavelength on n-th Orbit Increases with n",
    "description": "On the n-th Bohr orbit, \\lambda_n = \\frac{h}{m_e v_n} = \\frac{2\\pi a_0 n}{Z}. The electron matter wavelength grows linearly with n.",
    "wrongAssumption": "Thinking outer electrons have shorter de Broglie wavelengths. Since outer electrons move SLOWER (v \\propto 1/n), their momentum is smaller and wavelength is LONGER.",
    "correctRule": "Ground state: \\lambda_1 = 2\\pi a_0 \\approx 3.325 A. Second orbit: \\lambda_2 = 4\\pi a_0 \\approx 6.650 A.",
    "trapScenario": "Question scenario where students commonly fail to account for: de Broglie Wavelength on n-th Orbit Increases with n."
  },
  {
    "id": "trap-44",
    "category": "Module 05",
    "severity": "high",
    "title": "Bohr Model vs Modern Quantum Wave Mechanics",
    "description": "Bohr model envisions electrons in flat, 1D circular rings with well-defined positions and velocities. Modern quantum mechanics uses 3D spatial wavefunctions \\psi(r,\\theta,\\phi) and probability densities |\\psi|^2.",
    "wrongAssumption": "Assuming Bohr orbits represent physical circular tracks. Modern QM shows electron ground state has ZERO orbital angular momentum (l = 0, s-orbital is spherically symmetric).",
    "correctRule": "Bohr model is a semi-classical bridge; true orbital angular momentum is L = \\sqrt{l(l+1)}\\hbar, which equals 0 for n=1, l=0.",
    "trapScenario": "Question scenario where students commonly fail to account for: Bohr Model vs Modern Quantum Wave Mechanics."
  },
  {
    "id": "trap-45",
    "category": "Module 05",
    "severity": "high",
    "title": "Heisenberg Uncertainty Principle Incompatibility",
    "description": "Bohr's model specifies exact orbital radius r_n and exact momentum p_n simultaneously, which directly violates Heisenberg's Uncertainty Principle \\Delta x \\Delta p \\ge \\hbar / 2.",
    "wrongAssumption": "Defending Bohr orbit trajectories as exact classical paths. They are quantum idealizations that correctly reproduce energy eigenvalues but fail to capture 3D spatial uncertainty.",
    "correctRule": "In modern wave mechanics, the Bohr radius a_0 is the radius of MAXIMUM PROBABILITY DENSITY for finding the electron in the ground state.",
    "trapScenario": "Question scenario where students commonly fail to account for: Heisenberg Uncertainty Principle Incompatibility."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-a",
    "title": "Test A: Alpha Head-On Closest Approach for 5.5 MeV on Gold (Z=79)",
    "module": "Chapter 26: Atoms",
    "given": "K_\\alpha = 5.5 \\text{ MeV} = 8.812 \\times 10^{-13} \\text{ J}, Z = 79, z = 2, k_e e^2 = 1.440 \\text{ MeV}\\cdot\\text{fm}",
    "formula": "r_0 = \\frac{2 k_e Z e^2}{K_\\alpha}",
    "calculation": "r_0 = \\frac{2 \\times 1.440 \\text{ MeV}\\cdot\\text{fm} \\times 79}{5.5 \\text{ MeV}} -> r_0 = \\frac{227.52 \\text{ MeV}\\cdot\\text{fm}}{5.5 \\text{ MeV}} -> r_0 \\approx 41.367 \\text{ fm} \\approx 4.14 \\times 10^{-14} \\text{ m}",
    "result": "41.37 fm (4.14 x 10^-14 m)",
    "unit": "\u00b1 0.2 fm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.2 fm"
  },
  {
    "id": "test-b",
    "title": "Test B: Alpha Head-On Closest Approach for 7.7 MeV on Gold",
    "module": "Chapter 26: Atoms",
    "given": "K_\\alpha = 7.7 \\text{ MeV}, Z = 79, z = 2",
    "formula": "r_0 = \\frac{2 k_e Z e^2}{K_\\alpha}",
    "calculation": "r_0 = \\frac{227.52 \\text{ MeV}\\cdot\\text{fm}}{7.7 \\text{ MeV}} -> r_0 \\approx 29.548 \\text{ fm} \\approx 2.95 \\times 10^{-14} \\text{ m}",
    "result": "29.55 fm (2.95 x 10^-14 m)",
    "unit": "\u00b1 0.2 fm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.2 fm"
  },
  {
    "id": "test-c",
    "title": "Test C: Impact Parameter for 60\u00b0 Deflection (5.5 MeV Au)",
    "module": "Chapter 26: Atoms",
    "given": "r_0 = 41.37 \\text{ fm}, \\theta = 60^\\circ \\implies \\theta/2 = 30^\\circ, \\cot(30^\\circ) = \\sqrt{3} \\approx 1.732",
    "formula": "b = \\frac{r_0}{2} \\cot(\\theta/2)",
    "calculation": "b = \\frac{41.37 \\text{ fm}}{2} \\times \\cot(30^\\circ) -> b = 20.685 \\text{ fm} \\times 1.73205 -> b \\approx 35.83 \\text{ fm}",
    "result": "35.83 fm",
    "unit": "\u00b1 0.3 fm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.3 fm"
  },
  {
    "id": "test-d",
    "title": "Test D: Impact Parameter for 90\u00b0 Deflection (5.5 MeV Au)",
    "module": "Chapter 26: Atoms",
    "given": "r_0 = 41.37 \\text{ fm}, \\theta = 90^\\circ \\implies \\theta/2 = 45^\\circ, \\cot(45^\\circ) = 1.000",
    "formula": "b = \\frac{r_0}{2} \\cot(\\theta/2)",
    "calculation": "b = \\frac{41.37 \\text{ fm}}{2} \\times 1.000 -> b \\approx 20.685 \\text{ fm}",
    "result": "20.69 fm",
    "unit": "\u00b1 0.2 fm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.2 fm"
  },
  {
    "id": "test-e",
    "title": "Test E: Rutherford Cross Section Ratio at 60\u00b0 vs 90\u00b0",
    "module": "Chapter 26: Atoms",
    "given": "\\sin(45^\\circ) = 1/\\sqrt{2}, \\sin(30^\\circ) = 1/2",
    "formula": "\\frac{N(60^\\circ)}{N(90^\\circ)} = \\frac{\\sin^4(45^\\circ)}{\\sin^4(30^\\circ)}",
    "calculation": "\\sin^4(45^\\circ) = (1/\\sqrt{2})^4 = 1/4 = 0.25 -> \\sin^4(30^\\circ) = (1/2)^4 = 1/16 = 0.0625 -> \\text{Ratio} = \\frac{0.25}{0.0625} = 4.00",
    "result": "4.00",
    "unit": "\u00b1 0.01",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.01"
  },
  {
    "id": "test-f",
    "title": "Test F: Rutherford Cross Section Ratio at 30\u00b0 vs 90\u00b0",
    "module": "Chapter 26: Atoms",
    "given": "\\sin(45^\\circ) \\approx 0.7071, \\sin(15^\\circ) = \\frac{\\sqrt{6}-\\sqrt{2}}{4} \\approx 0.2588",
    "formula": "\\frac{N(30^\\circ)}{N(90^\\circ)} = \\frac{\\sin^4(45^\\circ)}{\\sin^4(15^\\circ)}",
    "calculation": "\\sin^4(45^\\circ) = 0.25 -> \\sin^4(15^\\circ) \\approx (0.258819)^4 \\approx 4.487 \\times 10^{-3} -> \\text{Ratio} = \\frac{0.25}{0.004487} \\approx 55.72",
    "result": "55.72",
    "unit": "\u00b1 0.5",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.5"
  },
  {
    "id": "test-g",
    "title": "Test G: Bohr Ground State Radius a_0",
    "module": "Chapter 26: Atoms",
    "given": "\\varepsilon_0 = 8.854 \\times 10^{-12} \\text{ F/m}, \\hbar = 1.05457 \\times 10^{-34} \\text{ J}\\cdot\\text{s}, m_e = 9.10938 \\times 10^{-31} \\text{ kg}, e = 1.60218 \\times 10^{-19} \\text{ C}",
    "formula": "a_0 = \\frac{4\\pi\\varepsilon_0 \\hbar^2}{m_e e^2}",
    "calculation": "a_0 = \\frac{4\\pi \\times 8.85419 \\times 10^{-12} \\times (1.05457 \\times 10^{-34})^2}{9.10938 \\times 10^{-31} \\times (1.60218 \\times 10^{-19})^2} -> a_0 = 5.29177 \\times 10^{-11} \\text{ m} = 0.529177 \\text{ \\AA}",
    "result": "0.5292 \u00c5 (5.292 x 10^-11 m)",
    "unit": "\u00b1 0.0005 \u00c5",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.0005 \u00c5"
  },
  {
    "id": "test-h",
    "title": "Test H: First Excited State Radius (n = 2, Z = 1)",
    "module": "Chapter 26: Atoms",
    "given": "a_0 = 0.529177 \\text{ \\AA}, n = 2",
    "formula": "r_2 = \\frac{2^2 a_0}{1} = 4 a_0",
    "calculation": "r_2 = 4 \\times 0.529177 \\text{ \\AA} -> r_2 \\approx 2.1167 \\text{ \\AA}",
    "result": "2.117 \u00c5",
    "unit": "\u00b1 0.002 \u00c5",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.002 \u00c5"
  },
  {
    "id": "test-i",
    "title": "Test I: Bohr Ground State Orbital Velocity v_1",
    "module": "Chapter 26: Atoms",
    "given": "c = 2.99792 \\times 10^8 \\text{ m/s}, \\alpha = 1/137.036",
    "formula": "v_1 = \\frac{e^2}{4\\pi\\varepsilon_0 \\hbar} = c\\alpha",
    "calculation": "v_1 = \\frac{2.99792 \\times 10^8}{137.036} -> v_1 \\approx 2.18769 \\times 10^6 \\text{ m/s} \\approx 2.19 \\times 10^6 \\text{ m/s}",
    "result": "2.188 x 10^6 m/s",
    "unit": "\u00b1 0.01 x 10^6 m/s",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.01 x 10^6 m/s"
  },
  {
    "id": "test-j",
    "title": "Test J: Bohr Velocity for n = 2 (Z = 1)",
    "module": "Chapter 26: Atoms",
    "given": "v_1 = 2.1877 \\times 10^6 \\text{ m/s}, n = 2",
    "formula": "v_2 = \\frac{v_1}{2}",
    "calculation": "v_2 = \\frac{2.18769 \\times 10^6}{2} -> v_2 \\approx 1.09385 \\times 10^6 \\text{ m/s}",
    "result": "1.094 x 10^6 m/s",
    "unit": "\u00b1 0.005 x 10^6 m/s",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.005 x 10^6 m/s"
  },
  {
    "id": "test-k",
    "title": "Test K: Bohr Ground State Total Energy E_1",
    "module": "Chapter 26: Atoms",
    "given": "m_e = 9.10938 \\times 10^{-31} \\text{ kg}, e = 1.60218 \\times 10^{-19} \\text{ C}, \\varepsilon_0 = 8.854 \\times 10^{-12} \\text{ F/m}, h = 6.62607 \\times 10^{-34} \\text{ J}\\cdot\\text{s}",
    "formula": "E_1 = -\\frac{m_e e^4}{8\\varepsilon_0^2 h^2}",
    "calculation": "E_1 = -2.17987 \\times 10^{-18} \\text{ J} -> E_1(\\text{eV}) = \\frac{-2.17987 \\times 10^{-18}}{1.60218 \\times 10^{-19}} \\approx -13.6057 \\text{ eV} \\approx -13.6 \\text{ eV}",
    "result": "-13.606 eV",
    "unit": "\u00b1 0.01 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.01 eV"
  },
  {
    "id": "test-l",
    "title": "Test L: First Excited State Energy (n = 2, Z = 1)",
    "module": "Chapter 26: Atoms",
    "given": "E_1 = -13.606 \\text{ eV}, n = 2",
    "formula": "E_2 = \\frac{E_1}{2^2} = \\frac{-13.606 \\text{ eV}}{4}",
    "calculation": "E_2 = \\frac{-13.606}{4} = -3.4015 \\text{ eV} \\approx -3.40 \\text{ eV}",
    "result": "-3.401 eV",
    "unit": "\u00b1 0.01 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.01 eV"
  },
  {
    "id": "test-m",
    "title": "Test M: Second Excited State Energy (n = 3, Z = 1)",
    "module": "Chapter 26: Atoms",
    "given": "E_1 = -13.606 \\text{ eV}, n = 3",
    "formula": "E_3 = \\frac{E_1}{3^2} = \\frac{-13.606 \\text{ eV}}{9}",
    "calculation": "E_3 = \\frac{-13.606}{9} \\approx -1.5118 \\text{ eV} \\approx -1.51 \\text{ eV}",
    "result": "-1.512 eV",
    "unit": "\u00b1 0.01 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.01 eV"
  },
  {
    "id": "test-n",
    "title": "Test N: Third Excited State Energy (n = 4, Z = 1)",
    "module": "Chapter 26: Atoms",
    "given": "E_1 = -13.606 \\text{ eV}, n = 4",
    "formula": "E_4 = \\frac{E_1}{4^2} = \\frac{-13.606 \\text{ eV}}{16}",
    "calculation": "E_4 = \\frac{-13.606}{16} \\approx -0.8504 \\text{ eV} \\approx -0.85 \\text{ eV}",
    "result": "-0.850 eV",
    "unit": "\u00b1 0.01 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.01 eV"
  },
  {
    "id": "test-o",
    "title": "Test O: Kinetic and Potential Energy in Ground State",
    "module": "Chapter 26: Atoms",
    "given": "E_1 = -13.606 \\text{ eV}",
    "formula": "K_1 = -E_1, \\quad U_1 = 2 E_1",
    "calculation": "K_1 = -(-13.606 \\text{ eV}) = +13.606 \\text{ eV} -> U_1 = 2 \\times (-13.606 \\text{ eV}) = -27.212 \\text{ eV} -> K_1 + U_1 = 13.606 - 27.212 = -13.606 \\text{ eV} = E_1",
    "result": "K1 = +13.61 eV, U1 = -27.21 eV",
    "unit": "\u00b1 0.02 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.02 eV"
  },
  {
    "id": "test-p",
    "title": "Test P: First Excitation Energy of Hydrogen (1 -> 2)",
    "module": "Chapter 26: Atoms",
    "given": "E_1 = -13.606 \\text{ eV}, E_2 = -3.401 \\text{ eV}",
    "formula": "\\Delta E_{1\\to 2} = E_2 - E_1",
    "calculation": "\\Delta E = -3.401 - (-13.606) = +10.205 \\text{ eV} \\approx 10.20 \\text{ eV}",
    "result": "10.20 eV",
    "unit": "\u00b1 0.01 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.01 eV"
  },
  {
    "id": "test-q",
    "title": "Test Q: Second Excitation Energy of Hydrogen (1 -> 3)",
    "module": "Chapter 26: Atoms",
    "given": "E_1 = -13.606 \\text{ eV}, E_3 = -1.512 \\text{ eV}",
    "formula": "\\Delta E_{1\\to 3} = E_3 - E_1",
    "calculation": "\\Delta E = -1.512 - (-13.606) = +12.094 \\text{ eV} \\approx 12.09 \\text{ eV}",
    "result": "12.09 eV",
    "unit": "\u00b1 0.01 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.01 eV"
  },
  {
    "id": "test-r",
    "title": "Test R: Third Excitation Energy of Hydrogen (1 -> 4)",
    "module": "Chapter 26: Atoms",
    "given": "E_1 = -13.606 \\text{ eV}, E_4 = -0.850 \\text{ eV}",
    "formula": "\\Delta E_{1\\to 4} = E_4 - E_1",
    "calculation": "\\Delta E = -0.850 - (-13.606) = +12.756 \\text{ eV} \\approx 12.75 \\text{ eV}",
    "result": "12.75 eV",
    "unit": "\u00b1 0.02 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.02 eV"
  },
  {
    "id": "test-s",
    "title": "Test S: Ionisation Energy from Ground State (n = 1)",
    "module": "Chapter 26: Atoms",
    "given": "E_1 = -13.606 \\text{ eV}, E_\\infty = 0",
    "formula": "E_\\text{ion}(1) = E_\\infty - E_1 = 0 - (-13.606 \\text{ eV})",
    "calculation": "E_\\text{ion} = +13.606 \\text{ eV} \\approx 13.6 \\text{ eV}",
    "result": "+13.61 eV (Ionisation Potential = 13.61 V)",
    "unit": "\u00b1 0.01 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.01 eV"
  },
  {
    "id": "test-t",
    "title": "Test T: Ionisation Energy from First Excited State (n = 2)",
    "module": "Chapter 26: Atoms",
    "given": "E_2 = -3.401 \\text{ eV}",
    "formula": "E_\\text{ion}(2) = 0 - E_2",
    "calculation": "E_\\text{ion}(2) = 0 - (-3.401) = +3.401 \\text{ eV}",
    "result": "+3.401 eV",
    "unit": "\u00b1 0.01 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.01 eV"
  },
  {
    "id": "test-u",
    "title": "Test U: He+ Ground State Radius (Z = 2, n = 1)",
    "module": "Chapter 26: Atoms",
    "given": "a_0 = 0.529177 \\text{ \\AA}, Z = 2",
    "formula": "r_1(\\text{He}^+) = \\frac{1^2 \\times a_0}{2}",
    "calculation": "r_1 = \\frac{0.529177}{2} \\approx 0.26459 \\text{ \\AA}",
    "result": "0.2646 \u00c5",
    "unit": "\u00b1 0.001 \u00c5",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.001 \u00c5"
  },
  {
    "id": "test-v",
    "title": "Test V: He+ Ground State Total Energy (Z = 2, n = 1)",
    "module": "Chapter 26: Atoms",
    "given": "Z = 2, n = 1",
    "formula": "E_1(\\text{He}^+) = -13.606 \\times \\frac{2^2}{1^2} \\text{ eV}",
    "calculation": "E_1 = -13.606 \\times 4 = -54.424 \\text{ eV} \\approx -54.4 \\text{ eV}",
    "result": "-54.42 eV (Ionisation = +54.42 eV)",
    "unit": "\u00b1 0.05 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.05 eV"
  },
  {
    "id": "test-w",
    "title": "Test W: Li2+ Ground State Radius (Z = 3, n = 1)",
    "module": "Chapter 26: Atoms",
    "given": "a_0 = 0.529177 \\text{ \\AA}, Z = 3",
    "formula": "r_1(\\text{Li}^{2+}) = \\frac{a_0}{3}",
    "calculation": "r_1 = \\frac{0.529177}{3} \\approx 0.17639 \\text{ \\AA}",
    "result": "0.1764 \u00c5",
    "unit": "\u00b1 0.001 \u00c5",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.001 \u00c5"
  },
  {
    "id": "test-x",
    "title": "Test X: Li2+ Ground State Total Energy (Z = 3, n = 1)",
    "module": "Chapter 26: Atoms",
    "given": "Z = 3, n = 1",
    "formula": "E_1(\\text{Li}^{2+}) = -13.606 \\times \\frac{3^2}{1^2} \\text{ eV}",
    "calculation": "E_1 = -13.606 \\times 9 = -122.454 \\text{ eV} \\approx -122.4 \\text{ eV}",
    "result": "-122.45 eV (Ionisation = +122.45 eV)",
    "unit": "\u00b1 0.1 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.1 eV"
  },
  {
    "id": "test-y",
    "title": "Test Y: Lyman-alpha Wavelength (2 -> 1 Transition)",
    "module": "Chapter 26: Atoms",
    "given": "R_H = 1.0967758 \\times 10^7 \\text{ m}^{-1}",
    "formula": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{1^2} - \\frac{1}{2^2}\\right) = \\frac{3}{4} R_H",
    "calculation": "\\lambda = \\frac{4}{3 R_H} = \\frac{4}{3 \\times 1.0967758 \\times 10^7} -> \\lambda = 1.21567 \\times 10^{-7} \\text{ m} = 121.57 \\text{ nm} = 1215.7 \\text{ \\AA}",
    "result": "121.57 nm (1216 \u00c5, UV)",
    "unit": "\u00b1 0.1 nm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.1 nm"
  },
  {
    "id": "test-z",
    "title": "Test Z: Lyman-beta Wavelength (3 -> 1 Transition)",
    "module": "Chapter 26: Atoms",
    "given": "R_H = 1.0967758 \\times 10^7 \\text{ m}^{-1}",
    "formula": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{1^2} - \\frac{1}{3^2}\\right) = \\frac{8}{9} R_H",
    "calculation": "\\lambda = \\frac{9}{8 R_H} = \\frac{9}{8 \\times 1.0967758 \\times 10^7} -> \\lambda = 1.02572 \\times 10^{-7} \\text{ m} = 102.57 \\text{ nm} = 1025.7 \\text{ \\AA}",
    "result": "102.57 nm (1026 \u00c5, UV)",
    "unit": "\u00b1 0.1 nm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.1 nm"
  },
  {
    "id": "test-aa",
    "title": "Test AA: Lyman Series Limit Wavelength (infinity -> 1)",
    "module": "Chapter 26: Atoms",
    "given": "R_H = 1.0967758 \\times 10^7 \\text{ m}^{-1}",
    "formula": "\\lambda_\\text{limit} = \\frac{1}{R_H}",
    "calculation": "\\lambda_\\text{limit} = \\frac{1}{1.0967758 \\times 10^7} \\approx 9.1176 \\times 10^{-8} \\text{ m} -> \\lambda_\\text{limit} \\approx 91.18 \\text{ nm} = 911.8 \\text{ \\AA}",
    "result": "91.18 nm (912 \u00c5, UV)",
    "unit": "\u00b1 0.1 nm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.1 nm"
  },
  {
    "id": "test-ab",
    "title": "Test AB: Balmer H-alpha Red Wavelength (3 -> 2 Transition)",
    "module": "Chapter 26: Atoms",
    "given": "R_H = 1.0967758 \\times 10^7 \\text{ m}^{-1}",
    "formula": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{2^2} - \\frac{1}{3^2}\\right) = \\frac{5}{36} R_H",
    "calculation": "\\lambda = \\frac{36}{5 R_H} = \\frac{36}{5 \\times 1.0967758 \\times 10^7} -> \\lambda = 6.56469 \\times 10^{-7} \\text{ m} = 656.47 \\text{ nm (vacuum)} \\approx 656.28 \\text{ nm (air)}",
    "result": "656.3 nm (Red Visible)",
    "unit": "\u00b1 0.2 nm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.2 nm"
  },
  {
    "id": "test-ac",
    "title": "Test AC: Balmer H-beta Blue-Green Wavelength (4 -> 2 Transition)",
    "module": "Chapter 26: Atoms",
    "given": "R_H = 1.0967758 \\times 10^7 \\text{ m}^{-1}",
    "formula": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{2^2} - \\frac{1}{4^2}\\right) = \\frac{3}{16} R_H",
    "calculation": "\\lambda = \\frac{16}{3 R_H} = \\frac{16}{3 \\times 1.0967758 \\times 10^7} -> \\lambda = 4.8627 \\times 10^{-7} \\text{ m} = 486.27 \\text{ nm (vacuum)} \\approx 486.13 \\text{ nm (air)}",
    "result": "486.1 nm (Blue-Green Visible)",
    "unit": "\u00b1 0.2 nm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.2 nm"
  },
  {
    "id": "test-ad",
    "title": "Test AD: Balmer H-gamma Blue-Violet Wavelength (5 -> 2 Transition)",
    "module": "Chapter 26: Atoms",
    "given": "R_H = 1.0967758 \\times 10^7 \\text{ m}^{-1}",
    "formula": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{2^2} - \\frac{1}{5^2}\\right) = \\frac{21}{100} R_H",
    "calculation": "\\lambda = \\frac{100}{21 R_H} = \\frac{100}{21 \\times 1.0967758 \\times 10^7} -> \\lambda = 4.3417 \\times 10^{-7} \\text{ m} = 434.17 \\text{ nm (vacuum)} \\approx 434.05 \\text{ nm (air)}",
    "result": "434.1 nm (Blue-Violet Visible)",
    "unit": "\u00b1 0.2 nm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.2 nm"
  },
  {
    "id": "test-ae",
    "title": "Test AE: Balmer H-delta Violet Wavelength (6 -> 2 Transition)",
    "module": "Chapter 26: Atoms",
    "given": "R_H = 1.0967758 \\times 10^7 \\text{ m}^{-1}",
    "formula": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{2^2} - \\frac{1}{6^2}\\right) = \\frac{2}{9} R_H",
    "calculation": "\\lambda = \\frac{9}{2 R_H} = \\frac{9}{2 \\times 1.0967758 \\times 10^7} -> \\lambda = 4.1029 \\times 10^{-7} \\text{ m} = 410.29 \\text{ nm (vacuum)} \\approx 410.17 \\text{ nm (air)}",
    "result": "410.2 nm (Violet Visible)",
    "unit": "\u00b1 0.2 nm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.2 nm"
  },
  {
    "id": "test-af",
    "title": "Test AF: Balmer Series Limit Wavelength (infinity -> 2)",
    "module": "Chapter 26: Atoms",
    "given": "R_H = 1.0967758 \\times 10^7 \\text{ m}^{-1}",
    "formula": "\\lambda_\\text{limit} = \\frac{2^2}{R_H} = \\frac{4}{R_H}",
    "calculation": "\\lambda_\\text{limit} = \\frac{4}{1.0967758 \\times 10^7} \\approx 3.64705 \\times 10^{-7} \\text{ m} -> \\lambda_\\text{limit} \\approx 364.71 \\text{ nm} = 3647.1 \\text{ \\AA} \\text{ (Near UV)}",
    "result": "364.71 nm (Near UV)",
    "unit": "\u00b1 0.2 nm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.2 nm"
  },
  {
    "id": "test-ag",
    "title": "Test AG: Paschen First Line Wavelength (4 -> 3 Transition)",
    "module": "Chapter 26: Atoms",
    "given": "R_H = 1.0967758 \\times 10^7 \\text{ m}^{-1}",
    "formula": "\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{3^2} - \\frac{1}{4^2}\\right) = \\frac{7}{144} R_H",
    "calculation": "\\lambda = \\frac{144}{7 R_H} = \\frac{144}{7 \\times 1.0967758 \\times 10^7} -> \\lambda = 1.87561 \\times 10^{-6} \\text{ m} = 1875.6 \\text{ nm} = 1.876 \\text{ \\mu m (Infrared)}",
    "result": "1875.6 nm (1.876 \u00b5m, IR)",
    "unit": "\u00b1 1.0 nm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 1.0 nm"
  },
  {
    "id": "test-ah",
    "title": "Test AH: Paschen Series Limit Wavelength (infinity -> 3)",
    "module": "Chapter 26: Atoms",
    "given": "R_H = 1.0967758 \\times 10^7 \\text{ m}^{-1}",
    "formula": "\\lambda_\\text{limit} = \\frac{3^2}{R_H} = \\frac{9}{R_H}",
    "calculation": "\\lambda_\\text{limit} = \\frac{9}{1.0967758 \\times 10^7} \\approx 8.20587 \\times 10^{-7} \\text{ m} -> \\lambda_\\text{limit} \\approx 820.6 \\text{ nm} \\text{ (Infrared)}",
    "result": "820.6 nm (IR)",
    "unit": "\u00b1 0.5 nm",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.5 nm"
  },
  {
    "id": "test-ai",
    "title": "Test AI: Spectral Line Count from Excited Gas Sample (n = 5)",
    "module": "Chapter 26: Atoms",
    "given": "n = 5",
    "formula": "N = \\frac{n(n-1)}{2}",
    "calculation": "N = \\frac{5 \\times (5 - 1)}{2} = \\frac{5 \\times 4}{2} = 10 \\text{ lines} -> Breakdown: 4 Lyman (5,4,3,2 \\to 1), 3 Balmer (5,4,3 \\to 2), 2 Paschen (5,4 \\to 3), 1 Brackett (5 \\to 4)",
    "result": "10 distinct lines",
    "unit": "Exact integer",
    "keyTakeaway": "Status: PASSED | Verified tolerance: Exact integer"
  },
  {
    "id": "test-aj",
    "title": "Test AJ: Single Isolated Atom Cascade Line Count (n = 5)",
    "module": "Chapter 26: Atoms",
    "given": "n = 5",
    "formula": "N_\\text{single, max} = n - 1",
    "calculation": "N_\\text{single, max} = 5 - 1 = 4 \\text{ photons} -> Example longest cascade: 5 \\to 4 \\to 3 \\to 2 \\to 1 (4 photons emitted sequentially)",
    "result": "Maximum 4 photons",
    "unit": "Exact integer",
    "keyTakeaway": "Status: PASSED | Verified tolerance: Exact integer"
  },
  {
    "id": "test-ak",
    "title": "Test AK: de Broglie Wavelength in Ground State (n = 1)",
    "module": "Chapter 26: Atoms",
    "given": "a_0 = 0.529177 \\text{ \\AA}",
    "formula": "\\lambda_1 = 2\\pi a_0",
    "calculation": "\\lambda_1 = 2\\pi \\times 0.529177 \\text{ \\AA} -> \\lambda_1 \\approx 3.3249 \\text{ \\AA} \\approx 0.3325 \\text{ nm}",
    "result": "3.325 \u00c5 (0.3325 nm)",
    "unit": "\u00b1 0.002 \u00c5",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.002 \u00c5"
  },
  {
    "id": "test-al",
    "title": "Test AL: de Broglie Wavelength in First Excited State (n = 2)",
    "module": "Chapter 26: Atoms",
    "given": "\\lambda_1 = 3.3249 \\text{ \\AA}, n = 2",
    "formula": "\\lambda_2 = 4\\pi a_0 = 2 \\lambda_1",
    "calculation": "\\lambda_2 = 2 \\times 3.3249 \\text{ \\AA} \\approx 6.6498 \\text{ \\AA} -> Check circumference: 2\\pi r_2 = 2\\pi (4 a_0) = 8\\pi a_0 = 2 \\lambda_2",
    "result": "6.650 \u00c5",
    "unit": "\u00b1 0.005 \u00c5",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.005 \u00c5"
  },
  {
    "id": "test-am",
    "title": "Test AM: Recoil Energy of Hydrogen on Lyman-alpha Emission",
    "module": "Chapter 26: Atoms",
    "given": "\\Delta E = 10.205 \\text{ eV}, M_H c^2 = 938.78 \\times 10^6 \\text{ eV}",
    "formula": "K_R = \\frac{(\\Delta E)^2}{2 M_H c^2}",
    "calculation": "(\\Delta E)^2 = (10.205)^2 = 104.142 \\text{ eV}^2 -> 2 M_H c^2 = 2 \\times 938.78 \\times 10^6 \\text{ eV} = 1.87756 \\times 10^9 \\text{ eV} -> K_R = \\frac{104.142}{1.87756 \\times 10^9} \\approx 5.546 \\times 10^{-8} \\text{ eV}",
    "result": "5.55 x 10^-8 eV",
    "unit": "\u00b1 0.05 x 10^-8 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.05 x 10^-8 eV"
  },
  {
    "id": "test-an",
    "title": "Test AN: Positronium Ground State Total Energy",
    "module": "Chapter 26: Atoms",
    "given": "\\mu = m_e / 2, E_1(H) = -13.606 \\text{ eV}",
    "formula": "E_1(\\text{Ps}) = \\frac{\\mu}{m_e} E_1(H) = \\frac{1}{2} (-13.606 \\text{ eV})",
    "calculation": "E_1(\\text{Ps}) = \\frac{-13.606}{2} = -6.803 \\text{ eV} \\approx -6.80 \\text{ eV} -> Ionisation energy of positronium = +6.80 eV",
    "result": "-6.80 eV (Ionisation = +6.80 eV)",
    "unit": "\u00b1 0.02 eV",
    "keyTakeaway": "Status: PASSED | Verified tolerance: \u00b1 0.02 eV"
  }
];
