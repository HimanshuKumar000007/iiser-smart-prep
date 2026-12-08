/**
 * IISER SmartPrep — Chapter 18: Moving Charges and Magnetism
 * Premium Physics Formula Vault Master Data Source
 * 
 * Exact architectural parity with Chapter 01 (Units and Measurements)
 * and Chapter 17 (Current Electricity).
 * 9 syllabus modules, 113 master formula cards, 9 quick-reference tables,
 * 43 critical IISER IAT conceptual traps, and 26 verified scientific test cases.
 */

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface VaultEntry {
  id: string;
  name: string;
  module: string;
  moduleId: number;
  category: string;
  type: 'core' | 'conservation' | 'theorem' | 'equation' | 'rule';
  latex: string;
  description: string;
  variables: FormulaVariable[];
  validity: string[];
  signConvention?: string;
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
  description: string;
  cardCount: number;
}

export interface ExamInsight {
  id: string;
  title: string;
  category: string;
  severity: 'critical' | 'high' | 'medium';
  description: string;
  correctRule: string;
  wrongAssumption: string;
  trapScenario: string;
}

export interface VerifiedTestCase {
  id: string;
  title: string;
  module: string;
  given: string;
  formula: string;
  stepByStep: string;
  expectedValue: string;
  unit: string;
  examSignificance: string;
}

export interface Table01_MagneticForceItem {
  quantity: string;
  expression: string;
  conditions: string;
  siUnit: string;
  keyRule: string;
}

export interface Table02_ChargedParticleMotionItem {
  parameter: string;
  formula: string;
  dependence: string;
  siUnit: string;
  physicalSignificance: string;
}

export interface Table03_BiotSavartItem {
  geometry: string;
  formula: string;
  fieldDecay: string;
  directionRule: string;
  specialCase: string;
}

export interface Table04_CircularLoopItem {
  position: string;
  expression: string;
  ratioToCenter: string;
  direction: string;
  limitForm: string;
}

export interface Table05_AmperesLawItem {
  configuration: string;
  circulationFormula: string;
  fieldExpression: string;
  symmetryCondition: string;
  validityBoundary: string;
}

export interface Table06_SolenoidItem {
  solenoidRegion: string;
  fieldFormula: string;
  turnsVariable: string;
  endEffects: string;
  coreInfluence: string;
}

export interface Table07_ParallelCurrentsItem {
  caseType: string;
  forceFormula: string;
  nature: string;
  distanceScaling: string;
  ampereDefinitionLink: string;
}

export interface Table08_MagneticDipoleItem {
  stateOrProperty: string;
  mathematicalForm: string;
  angleOrientation: string;
  energyOrTorque: string;
  equilibriumNature: string;
}

export interface Table09_GalvanometerItem {
  componentOrMetric: string;
  formula: string;
  physicalRole: string;
  conversionMethod: string;
  idealLimit: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'magnetic-force',
    number: 1,
    title: 'Magnetic Force',
    shortTitle: 'Magnetic Force',
    description: 'Lorentz magnetic force on moving point charges and current-carrying conductors, zero-work theorem, and directional cross products.',
    cardCount: 18
  },
  {
    id: 'charged-particle-motion',
    number: 2,
    title: 'Motion in a Magnetic Field',
    shortTitle: 'Particle Motion',
    description: 'Circular orbits, cyclotron frequency, helical trajectories, pitch, velocity selector, and kinetic energy invariance in static fields.',
    cardCount: 18
  },
  {
    id: 'biot-savart',
    number: 3,
    title: 'Magnetic Field Due to a Current Element: Biot–Savart Law',
    shortTitle: 'Biot–Savart Law',
    description: 'Vector and scalar formulation of Biot–Savart law, finite and infinite straight wire fields, semi-infinite wire, and circular arcs.',
    cardCount: 13
  },
  {
    id: 'circular-loop',
    number: 4,
    title: 'Magnetic Field on the Axis of a Circular Current Loop',
    shortTitle: 'Circular Loop Axis',
    description: 'Exact axial field equation, centre field, Helmholtz geometry, far-axis magnetic dipole approximation, and symmetry properties.',
    cardCount: 12
  },
  {
    id: 'amperes-law',
    number: 5,
    title: "Ampère's Circuital Law",
    shortTitle: "Ampère's Law",
    description: 'Line circulation of magnetic field, enclosed current integration, solid cylindrical conductor interior and exterior fields, and magnetostatic limits.',
    cardCount: 12
  },
  {
    id: 'solenoid',
    number: 6,
    title: 'The Solenoid',
    shortTitle: 'The Solenoid',
    description: 'Turns density n = N/L, ideal uniform interior field B = μ₀nI, semi-infinite end field, finite solenoid angles, and toroidal coils.',
    cardCount: 10
  },
  {
    id: 'parallel-currents',
    number: 7,
    title: 'Force Between Two Parallel Currents and the Ampere',
    shortTitle: 'Parallel Currents',
    description: 'Mutual magnetic force per unit length, attraction of like currents, repulsion of unlike currents, and historical vs 2019 SI Ampere definitions.',
    cardCount: 10
  },
  {
    id: 'torque-loop',
    number: 8,
    title: 'Torque on a Current Loop and Magnetic Dipole',
    shortTitle: 'Loop Torque & Dipole',
    description: 'Magnetic dipole moment m = NIA, vector torque τ = m × B, orientation potential energy U = -m·B, and stable vs unstable equilibria.',
    cardCount: 15
  },
  {
    id: 'galvanometer',
    number: 9,
    title: 'The Moving Coil Galvanometer',
    shortTitle: 'Galvanometer',
    description: 'Radial magnetic field dynamics, torsional equilibrium, current and voltage sensitivities, figure of merit, and ammeter/voltmeter conversions.',
    cardCount: 15
  }
];


export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f_b_lorentz_vector",
    "name": "Magnetic Force on a Moving Charge (Vector Form)",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Lorentz Force",
    "type": "core",
    "latex": "\\vec{F}_B = q(\\vec{v} \\times \\vec{B})",
    "description": "Fundamental magnetic Lorentz force exerted on a point particle with electric charge q traveling with instantaneous velocity v in a magnetic field B.",
    "variables": [
      {
        "symbol": "\\vec{F}_B",
        "meaning": "Magnetic Lorentz force vector",
        "unit": "\\text{N}"
      },
      {
        "symbol": "q",
        "meaning": "Electric charge of the particle (with algebraic sign)",
        "unit": "\\text{C}"
      },
      {
        "symbol": "\\vec{v}",
        "meaning": "Instantaneous velocity vector of the particle",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic flux density (magnetic field)",
        "unit": "\\text{T (Tesla)}"
      }
    ],
    "validity": [
      "Point-like charged particle",
      "Velocity strictly nonrelativistic (v << c) or relativistic when using dynamic velocity v",
      "Field measured in the rest frame of the observer"
    ],
    "signConvention": "For positive charge (q > 0), force follows right-hand rule for v \u00d7 B. For negative charge (q < 0), force is directed exactly opposite to v \u00d7 B.",
    "whenToUse": "Calculate the vector force and 3D deflection direction on any moving charged particle entering a magnetic field.",
    "examInsight": "IISER Trap: Static magnetic fields can never exert force on a charge at rest (v = 0). Do not confuse electrostatic force F = qE with magnetic force F = q(v \u00d7 B).",
    "relatedIds": [
      "f_b_magnitude",
      "f_b_orthogonality",
      "f_lorentz_general"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_b_magnitude",
    "name": "Magnetic Force Magnitude",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Lorentz Force",
    "type": "equation",
    "latex": "F_B = |q| v B \\sin\\theta",
    "description": "Scalar magnitude of the magnetic Lorentz force, depending on the charge magnitude, speed, field strength, and the angle \u03b8 between velocity and magnetic field vectors.",
    "variables": [
      {
        "symbol": "F_B",
        "meaning": "Magnitude of magnetic force",
        "unit": "\\text{N}"
      },
      {
        "symbol": "|q|",
        "meaning": "Absolute magnitude of particle charge",
        "unit": "\\text{C}"
      },
      {
        "symbol": "v",
        "meaning": "Speed of the particle",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "B",
        "meaning": "Magnitude of magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between velocity vector v and magnetic field vector B",
        "unit": "\\text{rad or deg}"
      }
    ],
    "validity": [
      "0\u00b0 \u2264 \u03b8 \u2264 180\u00b0",
      "Charge |q| > 0 and speed v > 0",
      "Uniform or locally defined magnetic field B"
    ],
    "signConvention": "Magnitude is always positive. The direction is determined separately by the vector cross product and charge sign.",
    "whenToUse": "Use when finding the numerical value of magnetic force given speed, field, and orientation angle.",
    "examInsight": "Always take the absolute value |q| for magnitude; the sign of q controls only the direction of F.",
    "relatedIds": [
      "f_b_lorentz_vector",
      "f_b_max_force",
      "f_b_zero_force"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_b_max_force",
    "name": "Maximum Magnetic Force (Perpendicular Motion)",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Lorentz Force",
    "type": "equation",
    "latex": "F_{\\max} = |q| v B \\quad (\\theta = 90^\\circ)",
    "description": "The maximum possible magnetic force magnitude, achieved when the charged particle travels perpendicular to the magnetic field lines.",
    "variables": [
      {
        "symbol": "F_{\\max}",
        "meaning": "Maximum magnetic force",
        "unit": "\\text{N}"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "\\text{C}"
      },
      {
        "symbol": "v",
        "meaning": "Particle speed",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field strength",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Velocity perpendicular to magnetic field (v \u22a5 B, sin 90\u00b0 = 1)",
      "Uniform or instantaneous local field"
    ],
    "signConvention": "Force is purely centripetal in uniform B, deflecting the charge into a circle.",
    "whenToUse": "Calculate the peak deflection force in cyclotrons, mass spectrometers, and magnetic bubble chambers.",
    "examInsight": "Whenever a question says 'particle projected normal to field', immediately set sin \u03b8 = 1.",
    "relatedIds": [
      "f_b_magnitude",
      "f_motion_perpendicular_centripetal"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_b_zero_force",
    "name": "Zero Magnetic Force (Parallel & Antiparallel Motion)",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Lorentz Force",
    "type": "rule",
    "latex": "F_B = 0 \\quad (\\theta = 0^\\circ \\text{ or } \\theta = 180^\\circ)",
    "description": "A charged particle moving parallel or antiparallel to magnetic field lines experiences zero magnetic force and continues in unaccelerated rectilinear motion.",
    "variables": [
      {
        "symbol": "F_B",
        "meaning": "Magnetic force magnitude",
        "unit": "\\text{N}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between velocity and field (0\u00b0 or 180\u00b0)",
        "unit": "\\text{deg}"
      }
    ],
    "validity": [
      "Velocity collinear with magnetic field lines (v || B or v || -B)",
      "sin(0\u00b0) = sin(180\u00b0) = 0"
    ],
    "signConvention": "No deflection occurs. Particle momentum and kinetic energy remain completely unchanged.",
    "whenToUse": "Identify unperturbed straight-line trajectories through magnetic fields.",
    "examInsight": "High-yield IISER trap: A particle moving through a strong magnetic field does NOT necessarily experience a force. If v || B, acceleration is zero!",
    "relatedIds": [
      "f_b_magnitude",
      "f_motion_parallel"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_b_stationary_charge",
    "name": "Stationary Charge Condition",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Lorentz Force",
    "type": "rule",
    "latex": "\\vec{v} = 0 \\implies \\vec{F}_B = 0",
    "description": "A stationary point charge in a purely static magnetic field experiences zero magnetic force regardless of the field's intensity.",
    "variables": [
      {
        "symbol": "\\vec{v}",
        "meaning": "Particle velocity (zero)",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\vec{F}_B",
        "meaning": "Resulting magnetic force",
        "unit": "\\text{N}"
      }
    ],
    "validity": [
      "Static (time-independent) magnetic field",
      "Particle at rest in observer reference frame"
    ],
    "signConvention": "No vector direction exists since the force vector is identically the zero vector.",
    "whenToUse": "Conceptual checks where electrostatic and magnetic forces are juxtaposed.",
    "examInsight": "If an electron or proton is 'released from rest' in a pure static magnetic field, it remains at rest forever!",
    "relatedIds": [
      "f_b_lorentz_vector",
      "f_lorentz_general"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": false
  },
  {
    "id": "f_b_positive_charge_direction",
    "name": "Positive Charge Force Direction (Right-Hand Rule)",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Direction Rules",
    "type": "rule",
    "latex": "\\hat{F}_B = \\widehat{\\vec{v} \\times \\vec{B}} \\quad (q > 0)",
    "description": "For a positive charge, point fingers along v, curl them toward B; the extended thumb points in the exact direction of the magnetic force.",
    "variables": [
      {
        "symbol": "\\hat{F}_B",
        "meaning": "Unit vector of magnetic force",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\vec{v}",
        "meaning": "Velocity vector",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field vector",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Positive charge (protons, alpha particles, positrons)",
      "Right-handed Cartesian coordinate system"
    ],
    "signConvention": "Example: v along +x, B along +y yields F along +z (since i \u00d7 j = k).",
    "whenToUse": "Determine circular orbit orientation and deflection direction for positive ions.",
    "examInsight": "Standard IAT 3D coordinate test: if v = v \u00ee and B = B \u0135, a proton bends along +k\u0302.",
    "relatedIds": [
      "f_b_negative_charge_direction",
      "f_b_lorentz_vector"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_b_negative_charge_direction",
    "name": "Negative Charge Force Direction (Inversion Rule)",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Direction Rules",
    "type": "rule",
    "latex": "\\hat{F}_B = -\\widehat{\\vec{v} \\times \\vec{B}} \\quad (q < 0)",
    "description": "For a negative charge (e.g. electron), the magnetic force direction is antiparallel to the right-hand cross product v \u00d7 B.",
    "variables": [
      {
        "symbol": "\\hat{F}_B",
        "meaning": "Unit vector of magnetic force",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\vec{v}",
        "meaning": "Velocity vector",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field vector",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Negative charge (electrons, antiprotons, anions)",
      "Right-handed coordinate system"
    ],
    "signConvention": "Example: v along +x, B along +y yields F along -z (since -k\u0302).",
    "whenToUse": "Determine orbital circulation and deflection of electron beams in CRTs and mass spectrometers.",
    "examInsight": "Number 1 mistake in IAT: forgetting to flip the thumb direction when analyzing an electron or beta particle!",
    "relatedIds": [
      "f_b_positive_charge_direction",
      "f_b_lorentz_vector"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_lorentz_general",
    "name": "General Electromagnetic Lorentz Force",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Lorentz Force",
    "type": "core",
    "latex": "\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})",
    "description": "Total electromagnetic force exerted on a charged particle experiencing simultaneous electric and magnetic fields.",
    "variables": [
      {
        "symbol": "\\vec{F}",
        "meaning": "Total Lorentz force vector",
        "unit": "\\text{N}"
      },
      {
        "symbol": "q",
        "meaning": "Charge of the particle",
        "unit": "\\text{C}"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "\\text{V/m or N/C}"
      },
      {
        "symbol": "\\vec{v}",
        "meaning": "Velocity vector",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field vector",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Classical electrodynamics",
      "Valid for arbitrary non-uniform, time-varying E and B fields"
    ],
    "signConvention": "Electric force qE is independent of velocity; magnetic force q(v \u00d7 B) requires non-zero velocity.",
    "whenToUse": "Use in combined field configurations like velocity selectors, cathode ray tubes, and Hall effect probes.",
    "examInsight": "Electric force can do work and change kinetic energy; magnetic force can NEVER change kinetic energy.",
    "relatedIds": [
      "f_b_lorentz_vector",
      "f_velocity_selector"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_b_orthogonality",
    "name": "Orthogonality Property of Magnetic Force",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Work & Energy",
    "type": "theorem",
    "latex": "\\vec{F}_B \\cdot \\vec{v} = 0 \\quad \\text{and} \\quad \\vec{F}_B \\cdot \\vec{B} = 0",
    "description": "By properties of the vector cross product, magnetic force is simultaneously perpendicular to the instantaneous velocity and the magnetic field vector.",
    "variables": [
      {
        "symbol": "\\vec{F}_B",
        "meaning": "Magnetic Lorentz force",
        "unit": "\\text{N}"
      },
      {
        "symbol": "\\vec{v}",
        "meaning": "Instantaneous velocity vector",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field vector",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Always mathematically exact for Lorentz force F_B = q(v \u00d7 B)",
      "Holds in both relativistic and non-relativistic mechanics"
    ],
    "signConvention": "Dot product of orthogonal vectors is identically zero.",
    "whenToUse": "Fundamental proof step for showing magnetic forces do zero mechanical work.",
    "examInsight": "Because F_B \u22a5 v, the tangential acceleration is strictly zero (a_tangential = 0). Only normal (centripetal) acceleration exists.",
    "relatedIds": [
      "f_b_power_zero",
      "f_b_work_zero"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_b_power_zero",
    "name": "Zero Instantaneous Magnetic Power",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Work & Energy",
    "type": "theorem",
    "latex": "P_B = \\vec{F}_B \\cdot \\vec{v} = 0",
    "description": "The instantaneous rate of work done (power delivered) by a magnetic field on a point charged particle is identically zero at every instant of time.",
    "variables": [
      {
        "symbol": "P_B",
        "meaning": "Instantaneous power delivered by magnetic force",
        "unit": "\\text{W (Watts)}"
      },
      {
        "symbol": "\\vec{F}_B",
        "meaning": "Magnetic force",
        "unit": "\\text{N}"
      },
      {
        "symbol": "\\vec{v}",
        "meaning": "Velocity vector",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Pure static or dynamic magnetic field on a free point charge"
    ],
    "signConvention": "Power is identically zero (P = 0).",
    "whenToUse": "Quick verification of work-energy problems involving magnetic fields.",
    "examInsight": "Never write P > 0 for a magnetic field acting on a free charged particle.",
    "relatedIds": [
      "f_b_orthogonality",
      "f_b_work_zero"
    ],
    "dimensions": "[M L^2 T^{-3}]",
    "isHighYield": false
  },
  {
    "id": "f_b_work_zero",
    "name": "Zero Work Done by Pure Magnetic Force",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Work & Energy",
    "type": "theorem",
    "latex": "W_B = \\int_{t_1}^{t_2} \\vec{F}_B \\cdot d\\vec{r} = \\int_{t_1}^{t_2} (\\vec{F}_B \\cdot \\vec{v})\\,dt = 0",
    "description": "A static magnetic field does zero mechanical work on a moving charged particle over any path, finite or infinitesimal.",
    "variables": [
      {
        "symbol": "W_B",
        "meaning": "Mechanical work done by magnetic force",
        "unit": "\\text{J (Joules)}"
      },
      {
        "symbol": "d\\vec{r}",
        "meaning": "Differential displacement along path",
        "unit": "\\text{m}"
      },
      {
        "symbol": "t_1, t_2",
        "meaning": "Initial and final times",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Static magnetic field acting on a point charge",
      "No induced electric fields present (pure magnetostatics)"
    ],
    "signConvention": "Work done is exactly 0 J.",
    "whenToUse": "Whenever asked for the work done by a magnetic field on an electron, proton, or ion.",
    "examInsight": "Classic IISER trap question: 'Calculate the work done by a 5 T magnetic field as an electron completes 100 circular orbits.' Answer: Exactly 0 Joules!",
    "relatedIds": [
      "f_b_power_zero",
      "f_b_kinetic_energy_const"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_b_kinetic_energy_const",
    "name": "Kinetic Energy & Speed Invariance",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Work & Energy",
    "type": "conservation",
    "latex": "\\Delta K = W_B = 0 \\implies K = \\frac{1}{2}m v^2 = \\text{constant}, \\quad |\\vec{v}| = \\text{constant}",
    "description": "By the work-energy theorem, zero work implies the kinetic energy and speed magnitude of a charged particle in a pure static magnetic field remain strictly constant.",
    "variables": [
      {
        "symbol": "\\Delta K",
        "meaning": "Change in particle kinetic energy",
        "unit": "\\text{J}"
      },
      {
        "symbol": "m",
        "meaning": "Rest mass of particle",
        "unit": "\\text{kg}"
      },
      {
        "symbol": "v",
        "meaning": "Speed magnitude",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Pure static magnetic field",
      "No non-conservative resistive forces (drag, radiation reaction)"
    ],
    "signConvention": "Velocity vector changes direction continuously; speed scalar never changes.",
    "whenToUse": "Relate initial and final speeds of charged particles deflecting through magnetic fields.",
    "examInsight": "Although velocity changes (acceleration is nonzero), speed v and kinetic energy K are strictly constant.",
    "relatedIds": [
      "f_b_work_zero",
      "f_cyclotron_radius"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_wire_element",
    "name": "Magnetic Force on a Current Element",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Current Conductor",
    "type": "core",
    "latex": "d\\vec{F} = I (d\\vec{l} \\times \\vec{B})",
    "description": "Differential magnetic force on a current element I dl, derived by summing the Lorentz forces q(v_d \u00d7 B) across all conduction electrons within the segment.",
    "variables": [
      {
        "symbol": "d\\vec{F}",
        "meaning": "Differential magnetic force vector",
        "unit": "\\text{N}"
      },
      {
        "symbol": "I",
        "meaning": "Steady electric current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "d\\vec{l}",
        "meaning": "Differential length vector in direction of conventional current",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "External magnetic field vector",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Steady current I in a thin conducting filament",
      "External magnetic field B evaluated at element position"
    ],
    "signConvention": "Vector dl is oriented along the conventional current direction (opposite to electron drift).",
    "whenToUse": "Calculate the force on non-straight, curved, or variable-field conductors by integration.",
    "examInsight": "Derived from n A dl q (v_d \u00d7 B) = I (dl \u00d7 B). Remember that I is a scalar; the directional character is carried by dl.",
    "relatedIds": [
      "f_wire_straight_vector",
      "f_wire_arbitrary_shape"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_wire_straight_vector",
    "name": "Magnetic Force on a Straight Conductor (Vector Form)",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Current Conductor",
    "type": "equation",
    "latex": "\\vec{F} = I (\\vec{L} \\times \\vec{B})",
    "description": "Total magnetic force exerted on a straight conducting wire of length vector L carrying steady current I in a uniform magnetic field B.",
    "variables": [
      {
        "symbol": "\\vec{F}",
        "meaning": "Total magnetic force on wire",
        "unit": "\\text{N}"
      },
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\vec{L}",
        "meaning": "Vector length pointing along current direction",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Uniform external magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Straight wire",
      "Uniform magnetic field across the entire wire length"
    ],
    "signConvention": "Direction given by right hand: fingers along L, curl toward B, thumb gives force F.",
    "whenToUse": "Standard straight wire force calculations in motors, magnetic balances, and railguns.",
    "examInsight": "If the magnetic field is non-uniform, one must integrate I(dl \u00d7 B); this simple product applies only to uniform B.",
    "relatedIds": [
      "f_wire_magnitude",
      "f_wire_element"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_wire_magnitude",
    "name": "Magnetic Force Magnitude on Conductor",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Current Conductor",
    "type": "equation",
    "latex": "F = I L B \\sin\\theta",
    "description": "Scalar magnitude of the magnetic force on a straight current-carrying wire at angle \u03b8 with uniform magnetic field B.",
    "variables": [
      {
        "symbol": "F",
        "meaning": "Magnetic force magnitude",
        "unit": "\\text{N}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "L",
        "meaning": "Length of conductor in magnetic field",
        "unit": "\\text{m}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between wire direction and magnetic field",
        "unit": "\\text{deg or rad}"
      }
    ],
    "validity": [
      "Uniform magnetic field",
      "Straight conducting segment"
    ],
    "signConvention": "Force is zero when wire is parallel to field (\u03b8 = 0\u00b0 or 180\u00b0), maximum when perpendicular (\u03b8 = 90\u00b0).",
    "whenToUse": "Calculate magnetic levitation current, motor armature force, or suspension tension.",
    "examInsight": "High-yield application: Magnetic levitation of a wire with mass per unit length \u03bb requires I L B = m g => I B = \u03bb g.",
    "relatedIds": [
      "f_wire_straight_vector",
      "f_wire_max_min"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_wire_max_min",
    "name": "Maximum and Minimum Wire Force Conditions",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Current Conductor",
    "type": "rule",
    "latex": "F_{\\max} = I L B \\quad (\\theta = 90^\\circ), \\qquad F = 0 \\quad (\\theta = 0^\\circ \\text{ or } 180^\\circ)",
    "description": "A current-carrying wire experiences peak magnetic force when oriented normal to B, and zero magnetic force when oriented parallel to B.",
    "variables": [
      {
        "symbol": "F_{\\max}",
        "meaning": "Maximum wire force",
        "unit": "\\text{N}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "L",
        "meaning": "Length",
        "unit": "\\text{m}"
      },
      {
        "symbol": "B",
        "meaning": "Field magnitude",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Straight conductor in uniform field"
    ],
    "signConvention": "Zero force when collinear; maximum force when perpendicular.",
    "whenToUse": "Orientation optimization for galvanometers and electric motors.",
    "examInsight": "If a horizontal wire carrying current from West to East sits in a magnetic field directed East, force is ZERO because \u03b8 = 0\u00b0.",
    "relatedIds": [
      "f_wire_magnitude"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": false
  },
  {
    "id": "f_wire_arbitrary_shape",
    "name": "Force on Arbitrarily Shaped Wire in Uniform Field",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Current Conductor",
    "type": "theorem",
    "latex": "\\vec{F} = I \\left(\\int_A^B d\\vec{l}\\right) \\times \\vec{B} = I (\\vec{L}_{\\text{net}} \\times \\vec{B})",
    "description": "In a uniform magnetic field, the net magnetic force on any irregularly shaped wire depends ONLY on the straight-line displacement vector L_net between its endpoints.",
    "variables": [
      {
        "symbol": "\\vec{F}",
        "meaning": "Net magnetic force on the wire",
        "unit": "\\text{N}"
      },
      {
        "symbol": "I",
        "meaning": "Current flowing through wire",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\vec{L}_{\\text{net}}",
        "meaning": "Vector displacement from start point A to end point B",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Uniform magnetic field vector",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Magnetic field B must be strictly uniform over the entire region",
      "Arbitrary wire geometry (semicircle, zigzag, helix)"
    ],
    "signConvention": "Endpoint vector L_net = r_B - r_A pointing along conventional current direction.",
    "whenToUse": "Calculate force on semicircular arches, bent wire frames, or jagged lines in uniform B.",
    "examInsight": "Huge IISER shortcut: A semicircular wire of radius R carrying current I in uniform B perpendicular to its plane experiences F = I(2R)B, exactly equal to the diameter chord!",
    "relatedIds": [
      "f_wire_straight_vector",
      "f_closed_loop_net_force"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_closed_loop_net_force",
    "name": "Zero Net Force on Closed Current Loop in Uniform Field",
    "module": "magnetic-force",
    "moduleId": 1,
    "category": "Current Conductor",
    "type": "theorem",
    "latex": "\\oint d\\vec{l} = 0 \\implies \\vec{F}_{\\text{net}} = I \\left(\\oint d\\vec{l}\\right) \\times \\vec{B} = 0",
    "description": "Any closed current-carrying loop of arbitrary shape situated in a uniform magnetic field experiences zero net translational magnetic force.",
    "variables": [
      {
        "symbol": "\\vec{F}_{\\text{net}}",
        "meaning": "Net translational magnetic force",
        "unit": "\\text{N}"
      },
      {
        "symbol": "\\oint d\\vec{l}",
        "meaning": "Closed loop line integral of displacement",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Uniform external magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Closed conducting loop of any planar or non-planar geometry",
      "Field B must be strictly uniform"
    ],
    "signConvention": "Translation force is 0 N. Note: mechanical torque may be nonzero!",
    "whenToUse": "Determine net force on rectangular, circular, or triangular coils in uniform fields.",
    "examInsight": "IISER Trap: In uniform B, net force is zero (F_net = 0), but net torque is NOT necessarily zero (\u03c4 = m \u00d7 B). In non-uniform B, both force and torque are non-zero!",
    "relatedIds": [
      "f_wire_arbitrary_shape",
      "f_torque_vector"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_motion_parallel",
    "name": "Parallel Motion Trajectory (Rectilinear)",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Trajectories",
    "type": "rule",
    "latex": "\\vec{v} \\parallel \\vec{B} \\implies \\vec{a} = \\frac{q(\\vec{v} \\times \\vec{B})}{m} = 0 \\implies \\vec{v}(t) = \\vec{v}_0",
    "description": "When a charged particle enters a uniform magnetic field with velocity parallel or antiparallel to B, acceleration is zero and the trajectory is a uniform straight line.",
    "variables": [
      {
        "symbol": "\\vec{v}_0",
        "meaning": "Initial particle velocity",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\vec{a}",
        "meaning": "Acceleration vector",
        "unit": "\\text{m/s}^2"
      },
      {
        "symbol": "m",
        "meaning": "Particle mass",
        "unit": "\\text{kg}"
      }
    ],
    "validity": [
      "v \u00d7 B = 0",
      "No other external forces (electric, gravitational) present"
    ],
    "signConvention": "Constant velocity along initial heading.",
    "whenToUse": "Analyze particles passing undeflected through magnetic field gaps.",
    "examInsight": "Zero deflection does not imply absence of magnetic field; it may simply mean velocity is aligned with field lines.",
    "relatedIds": [
      "f_b_zero_force",
      "f_helical_decomposition"
    ],
    "dimensions": "[M^0 L T^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_motion_perpendicular_centripetal",
    "name": "Perpendicular Motion & Centripetal Balance",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Circular Orbit",
    "type": "core",
    "latex": "\\frac{m v_\\perp^2}{r} = |q| v_\\perp B \\implies r = \\frac{m v_\\perp}{|q|B}",
    "description": "Equating the required mechanical centripetal force to the magnetic Lorentz force establishes uniform circular motion in the plane perpendicular to B.",
    "variables": [
      {
        "symbol": "m",
        "meaning": "Particle mass",
        "unit": "\\text{kg}"
      },
      {
        "symbol": "v_\\perp",
        "meaning": "Velocity component perpendicular to B",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "r",
        "meaning": "Radius of circular orbit (gyroradius)",
        "unit": "\\text{m}"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "\\text{C}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field strength",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Uniform magnetic field",
      "v \u22a5 B (perpendicular projection)",
      "Nonrelativistic speeds (v << c)"
    ],
    "signConvention": "Magnetic force is directed toward the instantaneous center of curvature.",
    "whenToUse": "Derive orbital radius, momentum, and cyclotron parameters.",
    "examInsight": "Always set centripetal force equal to |q|vB. This is the master derivation of Chapter 18.",
    "relatedIds": [
      "f_cyclotron_radius",
      "f_cyclotron_angular_freq"
    ],
    "dimensions": "[M^0 L T^0]",
    "isHighYield": true
  },
  {
    "id": "f_cyclotron_radius",
    "name": "Cyclotron Gyroradius (Momentum Form)",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Circular Orbit",
    "type": "equation",
    "latex": "r = \\frac{m v_\\perp}{|q|B} = \\frac{p_\\perp}{|q|B}",
    "description": "The radius of curvature of a charged particle in a magnetic field is directly proportional to its perpendicular momentum and inversely proportional to charge and field.",
    "variables": [
      {
        "symbol": "r",
        "meaning": "Radius of circular path",
        "unit": "\\text{m}"
      },
      {
        "symbol": "p_\\perp",
        "meaning": "Perpendicular linear momentum m v_\\perp",
        "unit": "\\text{kg}\\cdot\\text{m/s}"
      },
      {
        "symbol": "|q|",
        "meaning": "Particle charge magnitude",
        "unit": "\\text{C}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Uniform magnetic field",
      "Classical momentum p = mv"
    ],
    "signConvention": "Radius is inherently a positive geometric length.",
    "whenToUse": "Calculate orbit sizes for electrons, protons, and alpha particles; compare radii of different particles with equal momentum.",
    "examInsight": "If proton and alpha particle have equal momentum (p_p = p_\u03b1), r_p / r_\u03b1 = q_\u03b1 / q_p = 2 / 1. Very common IAT comparison question!",
    "relatedIds": [
      "f_radius_kinetic_energy",
      "f_radius_accelerating_voltage"
    ],
    "dimensions": "[M^0 L^1 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_radius_kinetic_energy",
    "name": "Gyroradius in Terms of Kinetic Energy",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Circular Orbit",
    "type": "equation",
    "latex": "r = \\frac{\\sqrt{2 m K}}{|q| B}",
    "description": "Relates circular orbit radius directly to particle kinetic energy K by substituting momentum p = \u221a(2mK).",
    "variables": [
      {
        "symbol": "r",
        "meaning": "Orbit radius",
        "unit": "\\text{m}"
      },
      {
        "symbol": "m",
        "meaning": "Particle mass",
        "unit": "\\text{kg}"
      },
      {
        "symbol": "K",
        "meaning": "Kinetic energy of particle",
        "unit": "\\text{J}"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "\\text{C}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Nonrelativistic kinetic energy K = p\u00b2/2m << mc\u00b2",
      "Motion purely perpendicular to B"
    ],
    "signConvention": "K \u2265 0; r scales with \u221a(m) and 1/q for equal kinetic energies.",
    "whenToUse": "Compare particle tracks when injected with equal kinetic energy.",
    "examInsight": "For equal kinetic energy K: r \u221d \u221a(m) / q. Proton vs Alpha: m_\u03b1 = 4m_p, q_\u03b1 = 2q_p => r_\u03b1 / r_p = \u221a(4) / 2 = 1. Equal radii!",
    "relatedIds": [
      "f_cyclotron_radius",
      "f_radius_accelerating_voltage"
    ],
    "dimensions": "[M^0 L^1 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_radius_accelerating_voltage",
    "name": "Gyroradius After Acceleration Through Potential V",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Circular Orbit",
    "type": "equation",
    "latex": "r = \\frac{1}{B}\\sqrt{\\frac{2 m V_a}{|q|}}",
    "description": "Calculates orbit radius when a charged particle initially at rest is accelerated through an electric potential difference V_a before entering B.",
    "variables": [
      {
        "symbol": "r",
        "meaning": "Orbit radius",
        "unit": "\\text{m}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "m",
        "meaning": "Mass",
        "unit": "\\text{kg}"
      },
      {
        "symbol": "V_a",
        "meaning": "Accelerating electric potential difference",
        "unit": "\\text{V (Volts)}"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "\\text{C}"
      }
    ],
    "validity": [
      "Particle accelerated from rest so K = q V_a",
      "Enters B perpendicularly"
    ],
    "signConvention": "V_a is the positive magnitude of potential difference.",
    "whenToUse": "Mass spectrometer problems where ions are accelerated through an electric gap before entering the deflection chamber.",
    "examInsight": "For equal accelerating potential V_a: r \u221d \u221a(m/q). Proton vs Alpha: (m_\u03b1/q_\u03b1) / (m_p/q_p) = (4/2) / (1/1) = 2 => r_\u03b1 / r_p = \u221a2.",
    "relatedIds": [
      "f_radius_kinetic_energy",
      "f_cyclotron_radius"
    ],
    "dimensions": "[M^0 L^1 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_cyclotron_angular_freq",
    "name": "Cyclotron Angular Frequency",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Cyclotron Motion",
    "type": "core",
    "latex": "\\omega_c = \\frac{v_\\perp}{r} = \\frac{|q| B}{m}",
    "description": "Angular frequency of circular circulation in a magnetic field, also known as gyrofrequency or cyclotron frequency.",
    "variables": [
      {
        "symbol": "\\omega_c",
        "meaning": "Cyclotron angular frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "\\text{C}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "m",
        "meaning": "Particle mass",
        "unit": "\\text{kg}"
      }
    ],
    "validity": [
      "Nonrelativistic velocity (v << c)",
      "Uniform magnetic field"
    ],
    "signConvention": "Defined as a positive scalar; orbital sense depends on sign of charge.",
    "whenToUse": "Calculate rotation rate, plasma resonance, and cyclotron Dee frequency.",
    "examInsight": "Remarkable physical property: \u03c9_c is completely INDEPENDENT of speed v and orbit radius r!",
    "relatedIds": [
      "f_cyclotron_frequency",
      "f_cyclotron_period"
    ],
    "dimensions": "[M^0 L^0 T^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_cyclotron_frequency",
    "name": "Cyclotron Orbital Frequency",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Cyclotron Motion",
    "type": "equation",
    "latex": "f_c = \\frac{\\omega_c}{2\\pi} = \\frac{|q| B}{2\\pi m}",
    "description": "The number of complete circular revolutions executed by a charged particle per unit time in a uniform magnetic field.",
    "variables": [
      {
        "symbol": "f_c",
        "meaning": "Cyclotron frequency",
        "unit": "\\text{Hz (s}^{-1}\\text{)}"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "\\text{C}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "m",
        "meaning": "Particle mass",
        "unit": "\\text{kg}"
      }
    ],
    "validity": [
      "Constant mass m (nonrelativistic)",
      "Uniform magnetic field"
    ],
    "signConvention": "Frequency is positive. Alternating Dee oscillator must be tuned exactly to f_c.",
    "whenToUse": "Resonance condition tuning for particle accelerators and ESR/NMR spectroscopy.",
    "examInsight": "Fast and slow particles of the same charge-to-mass ratio take the exact same time to complete an orbit; faster particles simply travel along a larger circle.",
    "relatedIds": [
      "f_cyclotron_angular_freq",
      "f_cyclotron_period"
    ],
    "dimensions": "[M^0 L^0 T^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_cyclotron_period",
    "name": "Cyclotron Time Period",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Cyclotron Motion",
    "type": "equation",
    "latex": "T_c = \\frac{1}{f_c} = \\frac{2\\pi m}{|q| B}",
    "description": "Time required for a charged particle to complete one full revolution in a uniform magnetic field.",
    "variables": [
      {
        "symbol": "T_c",
        "meaning": "Period of circular orbit",
        "unit": "\\text{s}"
      },
      {
        "symbol": "m",
        "meaning": "Particle mass",
        "unit": "\\text{kg}"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "\\text{C}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Nonrelativistic regime (v << c)",
      "Uniform B"
    ],
    "signConvention": "Period is strictly positive.",
    "whenToUse": "Calculate time spent inside a magnetic field sector, deflection time, or accelerator timing.",
    "examInsight": "Time spent in a semicircular Dee: t = T_c / 2 = \u03c0 m / (|q| B). Crucial for cyclotron operation.",
    "relatedIds": [
      "f_cyclotron_frequency",
      "f_helix_period"
    ],
    "dimensions": "[M^0 L^0 T^1]",
    "isHighYield": true
  },
  {
    "id": "f_circular_speed",
    "name": "Circular Orbital Speed",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Circular Orbit",
    "type": "equation",
    "latex": "v = \\omega_c r = \\frac{|q| B r}{m}",
    "description": "Calculates the instantaneous linear orbital speed of a particle circling at radius r in a magnetic field.",
    "variables": [
      {
        "symbol": "v",
        "meaning": "Orbital speed",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\omega_c",
        "meaning": "Cyclotron angular frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "r",
        "meaning": "Orbit radius",
        "unit": "\\text{m}"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "\\text{C}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "m",
        "meaning": "Mass",
        "unit": "\\text{kg}"
      }
    ],
    "validity": [
      "v \u22a5 B circular orbit",
      "v << c"
    ],
    "signConvention": "Speed is positive scalar.",
    "whenToUse": "Find maximum particle speed at the exit radius of cyclotron Dees.",
    "examInsight": "Exit speed of cyclotron: v_{\\max} = q B R / m, where R is the outer radius of the Dees.",
    "relatedIds": [
      "f_cyclotron_angular_freq",
      "f_kinetic_energy_orbit"
    ],
    "dimensions": "[M^0 L T^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_kinetic_energy_orbit",
    "name": "Kinetic Energy from Orbit Radius (Cyclotron Output)",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Cyclotron Motion",
    "type": "equation",
    "latex": "K = \\frac{1}{2}m v^2 = \\frac{q^2 B^2 r^2}{2m}",
    "description": "The kinetic energy of an orbiting particle expressed in terms of its trajectory radius r, magnetic field B, and specific charge q/m.",
    "variables": [
      {
        "symbol": "K",
        "meaning": "Kinetic energy",
        "unit": "\\text{J}"
      },
      {
        "symbol": "q",
        "meaning": "Charge",
        "unit": "\\text{C}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "r",
        "meaning": "Radius of path",
        "unit": "\\text{m}"
      },
      {
        "symbol": "m",
        "meaning": "Mass",
        "unit": "\\text{kg}"
      }
    ],
    "validity": [
      "Circular orbit in uniform field",
      "Nonrelativistic kinetic energy formula"
    ],
    "signConvention": "Kinetic energy is positive.",
    "whenToUse": "Calculate the maximum energy of accelerated ions emerging from a cyclotron at dee radius R.",
    "examInsight": "Maximum cyclotron kinetic energy scales with R\u00b2 and B\u00b2: K_{\\max} = q\u00b2 B\u00b2 R\u00b2 / (2m). Notice it does NOT depend on the alternating accelerating voltage V (V only determines how many turns it takes to reach R)!",
    "relatedIds": [
      "f_circular_speed",
      "f_radius_kinetic_energy"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_helical_decomposition",
    "name": "Helical Motion Velocity Decomposition",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Helical Motion",
    "type": "core",
    "latex": "v_\\parallel = v\\cos\\theta, \\qquad v_\\perp = v\\sin\\theta",
    "description": "When initial velocity makes an acute angle \u03b8 with B, velocity decomposes into a parallel component unaffected by B and a perpendicular component causing uniform circular motion.",
    "variables": [
      {
        "symbol": "v_\\parallel",
        "meaning": "Velocity component parallel to B (axial translation)",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "v_\\perp",
        "meaning": "Velocity component perpendicular to B (circular motion)",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "v",
        "meaning": "Total speed",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Pitch angle with respect to B",
        "unit": "\\text{deg or rad}"
      }
    ],
    "validity": [
      "0\u00b0 < \u03b8 < 90\u00b0 or 90\u00b0 < \u03b8 < 180\u00b0",
      "Uniform magnetic field B"
    ],
    "signConvention": "Parallel motion has zero acceleration; perpendicular motion has centripetal acceleration.",
    "whenToUse": "Starting point for all helical trajectory problems.",
    "examInsight": "Superposition principle: Helical motion is purely the vector sum of uniform linear motion along B and uniform circular motion normal to B.",
    "relatedIds": [
      "f_helix_radius",
      "f_helix_pitch"
    ],
    "dimensions": "[M^0 L T^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_helix_radius",
    "name": "Helical Trajectory Radius",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Helical Motion",
    "type": "equation",
    "latex": "r_{\\text{helix}} = \\frac{m v_\\perp}{|q|B} = \\frac{m v \\sin\\theta}{|q|B}",
    "description": "Radius of the cylindrical helix on which the charged particle revolves, governed solely by the perpendicular velocity component v_\u27c2 = v sin \u03b8.",
    "variables": [
      {
        "symbol": "r_{\\text{helix}}",
        "meaning": "Cylinder radius of helix",
        "unit": "\\text{m}"
      },
      {
        "symbol": "m",
        "meaning": "Particle mass",
        "unit": "\\text{kg}"
      },
      {
        "symbol": "v",
        "meaning": "Total speed",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between v and B",
        "unit": "\\text{deg}"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "\\text{C}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Uniform field B",
      "0\u00b0 < \u03b8 < 180\u00b0"
    ],
    "signConvention": "Radius is positive.",
    "whenToUse": "Calculate the transverse clearance or cross-sectional radius of a helical beam.",
    "examInsight": "IISER Trap: Do not use total speed v in the numerator! You must use v_\u27c2 = v sin \u03b8.",
    "relatedIds": [
      "f_helical_decomposition",
      "f_helix_pitch"
    ],
    "dimensions": "[M^0 L^1 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_helix_period",
    "name": "Helical Trajectory Period",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Helical Motion",
    "type": "equation",
    "latex": "T = \\frac{2\\pi m}{|q| B}",
    "description": "Time taken to complete one full revolution of the helix; identical to the circular cyclotron period and completely independent of pitch angle \u03b8 and speed v.",
    "variables": [
      {
        "symbol": "T",
        "meaning": "Period of revolution",
        "unit": "\\text{s}"
      },
      {
        "symbol": "m",
        "meaning": "Mass",
        "unit": "\\text{kg}"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "\\text{C}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Uniform magnetic field",
      "Nonrelativistic speeds"
    ],
    "signConvention": "Period is positive.",
    "whenToUse": "Compute timing intervals between successive passes along the helical axis.",
    "examInsight": "Period T does NOT depend on angle \u03b8! Whether \u03b8 is 10\u00b0 or 89\u00b0, one full turn takes exactly 2\u03c0m / (|q|B) seconds.",
    "relatedIds": [
      "f_cyclotron_period",
      "f_helix_pitch"
    ],
    "dimensions": "[M^0 L^0 T^1]",
    "isHighYield": true
  },
  {
    "id": "f_helix_pitch",
    "name": "Helical Pitch (Axial Advance per Revolution)",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Helical Motion",
    "type": "equation",
    "latex": "h = v_\\parallel T = \\frac{2\\pi m v \\cos\\theta}{|q|B}",
    "description": "Linear distance advanced by the charged particle along the direction of the magnetic field during the completion of one circular revolution.",
    "variables": [
      {
        "symbol": "h",
        "meaning": "Pitch of the helix",
        "unit": "\\text{m}"
      },
      {
        "symbol": "v_\\parallel",
        "meaning": "Parallel speed v cos \u03b8",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "T",
        "meaning": "Orbital period",
        "unit": "\\text{s}"
      },
      {
        "symbol": "m",
        "meaning": "Particle mass",
        "unit": "\\text{kg}"
      },
      {
        "symbol": "v",
        "meaning": "Total speed",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between velocity and magnetic field",
        "unit": "\\text{deg}"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "\\text{C}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field strength",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Uniform magnetic field",
      "Steady pitch angle \u03b8"
    ],
    "signConvention": "Pitch is positive along the direction of v_\u2225.",
    "whenToUse": "Calculate the spacing between focal points in magnetic electron lenses and helical trajectories in Van Allen radiation belts.",
    "examInsight": "Ratio of pitch to radius: h / r = (2\u03c0 v cos \u03b8 / \u03c9) / (v sin \u03b8 / \u03c9) = 2\u03c0 cot \u03b8. Independent of m, q, and B!",
    "relatedIds": [
      "f_helix_radius",
      "f_helix_period"
    ],
    "dimensions": "[M^0 L^1 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_helix_speed_const",
    "name": "Kinetic Energy Conservation in Helical Motion",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Helical Motion",
    "type": "conservation",
    "latex": "v = \\sqrt{v_\\parallel^2 + v_\\perp^2} = \\text{constant}, \\quad K = \\frac{1}{2}m(v_\\parallel^2 + v_\\perp^2) = \\text{constant}",
    "description": "Because the magnetic force is perpendicular to velocity at all points of the helix, both v_\u2225 and v_\u27c2 are individually constant, preserving total kinetic energy.",
    "variables": [
      {
        "symbol": "v",
        "meaning": "Total speed",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "v_\\parallel",
        "meaning": "Axial speed component",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "v_\\perp",
        "meaning": "Transverse speed component",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "K",
        "meaning": "Kinetic energy",
        "unit": "\\text{J}"
      }
    ],
    "validity": [
      "Pure static uniform magnetic field"
    ],
    "signConvention": "Components remain invariant over time.",
    "whenToUse": "Trajectory invariants in magnetic confinement.",
    "examInsight": "Even though the particle traces a 3D helix in space, its kinetic energy NEVER changes. Magnetic work is strictly zero.",
    "relatedIds": [
      "f_b_work_zero",
      "f_helical_decomposition"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": false
  },
  {
    "id": "f_cyclotron_charge_sense",
    "name": "Chirality & Orbital Sense of Opposite Charges",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Direction Rules",
    "type": "rule",
    "latex": "\\vec{r}_{\\text{curv}}(q > 0) = -\\vec{r}_{\\text{curv}}(q < 0)",
    "description": "Looking along the direction of B, a positive charge executes clockwise circular motion, whereas a negative charge executes counter-clockwise circular motion.",
    "variables": [
      {
        "symbol": "\\vec{r}_{\\text{curv}}",
        "meaning": "Curvature radius vector",
        "unit": "\\text{m}"
      },
      {
        "symbol": "q",
        "meaning": "Particle charge",
        "unit": "\\text{C}"
      }
    ],
    "validity": [
      "Right-handed observer looking along field lines B"
    ],
    "signConvention": "Opposite charges bend in opposite directions under identical entry velocities.",
    "whenToUse": "Identify particle identities (e.g. e- vs e+ in pair production) in bubble chamber photographs.",
    "examInsight": "When e- and e+ enter with identical velocities, they curve with identical radius but opposite curvature, forming a symmetric heart/figure-8 pattern.",
    "relatedIds": [
      "f_b_positive_charge_direction",
      "f_b_negative_charge_direction"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_velocity_selector",
    "name": "Wien Velocity Selector Condition",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Applications",
    "type": "equation",
    "latex": "q E = q v B \\implies v = \\frac{E}{B}",
    "description": "In crossed, mutually perpendicular electric and magnetic fields, particles with speed v = E/B experience zero net force and pass straight through undeflected.",
    "variables": [
      {
        "symbol": "v",
        "meaning": "Selected particle speed",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "E",
        "meaning": "Electric field strength",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field strength",
        "unit": "\\text{T}"
      },
      {
        "symbol": "q",
        "meaning": "Particle charge",
        "unit": "\\text{C}"
      }
    ],
    "validity": [
      "Mutually perpendicular E, B, and v (E \u22a5 B \u22a5 v)",
      "Electric and magnetic forces oppositely directed (qE = -q(v \u00d7 B))"
    ],
    "signConvention": "Selected speed v is independent of particle charge q and mass m!",
    "whenToUse": "Filtering mono-energetic ion beams in J.J. Thomson's e/m experiment and mass spectrometers.",
    "examInsight": "High-yield IISER concept: v = E/B is completely independent of mass m and charge q. Electrons, protons, and alpha particles with the same speed all pass through undeflected!",
    "relatedIds": [
      "f_lorentz_general",
      "f_cyclotron_radius"
    ],
    "dimensions": "[M^0 L T^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_cyclotron_relativistic_limit",
    "name": "Relativistic Cyclotron Resonance Limit",
    "module": "charged-particle-motion",
    "moduleId": 2,
    "category": "Cyclotron Motion",
    "type": "equation",
    "latex": "\\omega = \\frac{|q| B}{\\gamma m_0} = \\frac{|q| B}{m_0}\\sqrt{1 - \\frac{v^2}{c^2}}",
    "description": "At relativistic speeds, relativistic mass increase causes orbital frequency to drop, falling out of phase with constant-frequency Dee oscillators (resonance failure).",
    "variables": [
      {
        "symbol": "\\omega",
        "meaning": "Relativistic gyrofrequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "\\gamma",
        "meaning": "Lorentz factor 1/\u221a(1 - v\u00b2/c\u00b2)",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "m_0",
        "meaning": "Rest mass of particle",
        "unit": "\\text{kg}"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Relativistic regimes where v approaches c",
      "Limits classical fixed-frequency cyclotrons to ~20 MeV for protons"
    ],
    "signConvention": "As v increases, \u03c9 decreases.",
    "whenToUse": "Explain why cyclotrons cannot accelerate electrons (which become relativistic at low energy) and why synchrocyclotrons are needed.",
    "examInsight": "Electrons cannot be accelerated in a standard cyclotron because their mass increases relativistically even at very low energies (~100 keV), instantly destroying resonance.",
    "relatedIds": [
      "f_cyclotron_angular_freq"
    ],
    "dimensions": "[M^0 L^0 T^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_biot_savart_vector",
    "name": "Biot\u2013Savart Law (Unit Vector Form)",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Current Element",
    "type": "core",
    "latex": "d\\vec{B} = \\frac{\\mu_0}{4\\pi} \\frac{I (d\\vec{l} \\times \\hat{r})}{r^2}",
    "description": "Differential magnetic field dB generated at displacement vector r by a differential current element I dl carrying steady current I.",
    "variables": [
      {
        "symbol": "d\\vec{B}",
        "meaning": "Differential magnetic field vector",
        "unit": "\\text{T (Tesla)}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space (4\u03c0 \u00d7 10^-7 N/A^2)",
        "unit": "\\text{T}\\cdot\\text{m/A}"
      },
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "d\\vec{l}",
        "meaning": "Differential length vector along current",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\hat{r}",
        "meaning": "Unit vector from current element to observation point",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "r",
        "meaning": "Distance from current element to field point",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Steady (magnetostatic) current I",
      "Point field evaluation in vacuum or air",
      "Source element I dl is part of a complete closed circuit"
    ],
    "signConvention": "Direction of dB is given by right hand curling from dl to r.",
    "whenToUse": "Fundamental building block for calculating magnetic fields of arbitrary current distributions.",
    "examInsight": "The constant \u03bc\u2080/(4\u03c0) has the exact numerical value 10^-7 T\u00b7m/A. Very convenient for mental arithmetic in IAT!",
    "relatedIds": [
      "f_biot_savart_alt_vector",
      "f_biot_savart_magnitude"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_biot_savart_alt_vector",
    "name": "Biot\u2013Savart Law (Position Vector Form)",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Current Element",
    "type": "equation",
    "latex": "d\\vec{B} = \\frac{\\mu_0}{4\\pi} \\frac{I (d\\vec{l} \\times \\vec{r})}{r^3}",
    "description": "Equivalent vector form using the full position vector r in the numerator and the cube of the distance r\u00b3 in the denominator.",
    "variables": [
      {
        "symbol": "d\\vec{B}",
        "meaning": "Differential magnetic field vector",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\vec{r}",
        "meaning": "Full displacement vector from source to field point",
        "unit": "\\text{m}"
      },
      {
        "symbol": "r^3",
        "meaning": "Cube of the magnitude |r|",
        "unit": "\\text{m}^3"
      }
    ],
    "validity": [
      "r = |r| > 0",
      "Steady current"
    ],
    "signConvention": "Same cross product direction as unit vector form.",
    "whenToUse": "Coordinate geometry calculations where r is specified as (x \u00ee + y \u0135 + z k\u0302).",
    "examInsight": "Do not be confused by the r\u00b3 in the denominator: because the numerator has r of dimension [L], the net dependence is strictly inverse-square 1/r\u00b2.",
    "relatedIds": [
      "f_biot_savart_vector"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_biot_savart_magnitude",
    "name": "Biot\u2013Savart Field Magnitude",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Current Element",
    "type": "equation",
    "latex": "dB = \\frac{\\mu_0}{4\\pi} \\frac{I\\,dl\\sin\\theta}{r^2}",
    "description": "Scalar magnitude of the differential magnetic field, where \u03b8 is the angle between the current element dl and the position vector r.",
    "variables": [
      {
        "symbol": "dB",
        "meaning": "Magnitude of differential field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0 / 4\\pi",
        "meaning": "Magnetic constant (10^-7 T m/A)",
        "unit": "\\text{T}\\cdot\\text{m/A}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "dl",
        "meaning": "Length of current element",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between dl and r",
        "unit": "\\text{deg or rad}"
      },
      {
        "symbol": "r",
        "meaning": "Distance to field point",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "0\u00b0 \u2264 \u03b8 \u2264 180\u00b0",
      "r > 0"
    ],
    "signConvention": "Magnitude is always non-negative.",
    "whenToUse": "Calculate field contributions from segments at known distance and orientation.",
    "examInsight": "Analogous to Coulomb's law dE = (1/4\u03c0\u03b5\u2080)(dq / r\u00b2), but differs critically by containing the angle factor sin \u03b8 and cross product.",
    "relatedIds": [
      "f_biot_savart_vector",
      "f_biot_savart_max_min"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_biot_savart_max_min",
    "name": "Maximum & Zero Biot\u2013Savart Field Directions",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Current Element",
    "type": "rule",
    "latex": "dB_{\\max} = \\frac{\\mu_0 I dl}{4\\pi r^2} \\quad (\\theta = 90^\\circ), \\qquad dB = 0 \\quad (\\theta = 0^\\circ \\text{ or } 180^\\circ)",
    "description": "The magnetic field of a current element is maximum at points on its broadside (perpendicular) and identically zero at any point lying along the axis of the wire.",
    "variables": [
      {
        "symbol": "dB_{\\max}",
        "meaning": "Maximum field at broadside",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between dl and r",
        "unit": "\\text{deg}"
      }
    ],
    "validity": [
      "Single differential current element"
    ],
    "signConvention": "Field vanishes everywhere on the geometric line extending along the wire element.",
    "whenToUse": "Quick zero-field elimination for points lying along straight wire lead-in lines.",
    "examInsight": "Vital IISER problem-solving shortcut: Any straight wire segment produces ZERO magnetic field at points along its own axis! No integration needed.",
    "relatedIds": [
      "f_biot_savart_magnitude"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_biot_savart_total",
    "name": "Total Magnetic Field (Line Integral Superposition)",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Integration",
    "type": "core",
    "latex": "\\vec{B} = \\frac{\\mu_0 I}{4\\pi} \\int_{\\text{circuit}} \\frac{d\\vec{l} \\times \\hat{r}}{r^2}",
    "description": "Total magnetic field obtained by vector superposition (line integration) over all current elements comprising the complete conducting circuit.",
    "variables": [
      {
        "symbol": "\\vec{B}",
        "meaning": "Total magnetic field vector",
        "unit": "\\text{T}"
      },
      {
        "symbol": "I",
        "meaning": "Steady circuit current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\int d\\vec{l}",
        "meaning": "Line integral over the physical wire geometry",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Magnetostatics (steady currents, \u2202E/\u2202t = 0)",
      "Continuous current path"
    ],
    "signConvention": "Vector integral: integrate components separately (Bx, By, Bz) or use symmetry to cancel components.",
    "whenToUse": "Derive analytical field formulas for loops, coils, and wires.",
    "examInsight": "Always check for symmetry before integrating: often radial or axial components cancel in pairs, leaving only one non-zero component.",
    "relatedIds": [
      "f_biot_savart_vector",
      "f_loop_axis_exact"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_finite_straight_wire",
    "name": "Magnetic Field of a Finite Straight Wire",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Straight Wire",
    "type": "equation",
    "latex": "B = \\frac{\\mu_0 I}{4\\pi a} (\\sin\\theta_1 + \\sin\\theta_2)",
    "description": "Magnetic field at perpendicular distance a from a straight wire of finite length subtending angles \u03b8\u2081 and \u03b8\u2082 at the field point from the normal.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Magnetic field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "I",
        "meaning": "Current in wire",
        "unit": "\\text{A}"
      },
      {
        "symbol": "a",
        "meaning": "Perpendicular distance from wire to field point",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\theta_1, \\theta_2",
        "meaning": "Angles subtended by top and bottom wire ends measured from normal",
        "unit": "\\text{deg or rad}"
      }
    ],
    "validity": [
      "Straight wire segment",
      "Angles measured from the perpendicular dropped to the wire line",
      "Field point anywhere outside the wire conductor"
    ],
    "signConvention": "If ends lie on opposite sides of the perpendicular, sum sin \u03b8\u2081 + sin \u03b8\u2082. If on the same side, subtract sin \u03b8\u2081 - sin \u03b8\u2082.",
    "whenToUse": "Calculate fields inside polygons (squares, triangles, hexagons) carrying current.",
    "examInsight": "Master formula for polygons! For a square loop of side L at center: 4 sides, a = L/2, \u03b8\u2081 = \u03b8\u2082 = 45\u00b0 => B = 4 \u00d7 [\u03bc\u2080I/(4\u03c0(L/2))] \u00d7 2 sin 45\u00b0 = 2\u221a2 \u03bc\u2080I / (\u03c0L).",
    "relatedIds": [
      "f_infinite_straight_wire",
      "f_semi_infinite_wire"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_infinite_straight_wire",
    "name": "Magnetic Field of an Infinitely Long Straight Wire",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Straight Wire",
    "type": "equation",
    "latex": "B = \\frac{\\mu_0 I}{2\\pi a}",
    "description": "Magnetic field of an infinitely long straight wire, obtained as the limiting case where both subtended angles reach \u03b8\u2081 = \u03b8\u2082 = 90\u00b0.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Magnetic field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space",
        "unit": "\\text{T}\\cdot\\text{m/A}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "a",
        "meaning": "Perpendicular radial distance from wire axis",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Wire length L >> distance a",
      "Steady current I in straight conductor"
    ],
    "signConvention": "Direction given by right-hand thumb rule: thumb along current, fingers curl in direction of concentric circular field lines.",
    "whenToUse": "Everyday long transmission lines, coaxial cables, and parallel wire force calculations.",
    "examInsight": "Notice the 2\u03c0 in the denominator! For circular loop center it is 2R (without \u03c0). For straight wire it is 2\u03c0a. Memorize this difference!",
    "relatedIds": [
      "f_finite_straight_wire",
      "f_semi_infinite_wire",
      "f_loop_center"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_semi_infinite_wire",
    "name": "Magnetic Field of a Semi-Infinite Straight Wire",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Straight Wire",
    "type": "equation",
    "latex": "B = \\frac{\\mu_0 I}{4\\pi a}",
    "description": "Magnetic field at a point directly opposite one end of a straight wire extending to infinity in one direction (\u03b8\u2081 = 90\u00b0, \u03b8\u2082 = 0\u00b0).",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Magnetic field at end point",
        "unit": "\\text{T}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "a",
        "meaning": "Perpendicular distance from the wire termination",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Point lies on the perpendicular through one terminus of a semi-infinite wire",
      "Wire extends to infinity in one direction only"
    ],
    "signConvention": "Exactly half of the infinite wire field: B = (1/2) B_infinite.",
    "whenToUse": "Calculate fields of bent wires, hairpin configurations, and L-shaped circuits.",
    "examInsight": "Hairpin wire (two semi-infinite wires joined by semicircle): B_net = B_semi1 + B_semicircle + B_semi2 = 2(\u03bc\u2080I/4\u03c0R) + \u03bc\u2080I/(4R). Extremely popular in IAT!",
    "relatedIds": [
      "f_infinite_straight_wire",
      "f_circular_wire_arc"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_circular_wire_arc",
    "name": "Magnetic Field at the Centre of a Circular Arc",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Circular Arc",
    "type": "equation",
    "latex": "B = \\frac{\\mu_0 I}{4\\pi R} \\alpha = \\left(\\frac{\\alpha}{2\\pi}\\right) \\frac{\\mu_0 I}{2 R}",
    "description": "Magnetic field produced at the center of curvature of a circular conducting arc of radius R subtending an angle \u03b1 radians at the center.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Magnetic field at curvature center",
        "unit": "\\text{T}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R",
        "meaning": "Radius of circular arc",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\alpha",
        "meaning": "Angle subtended at center (MUST be in radians)",
        "unit": "\\text{rad}"
      }
    ],
    "validity": [
      "Circular arc of radius R",
      "\u03b1 expressed in radians (for degrees, multiply by \u03c0/180)"
    ],
    "signConvention": "Right-hand rule: curl fingers along current; thumb gives direction of B at center.",
    "whenToUse": "Calculate fields of quadrant arcs (\u03b1 = \u03c0/2), semicircles (\u03b1 = \u03c0), or general fractional loops.",
    "examInsight": "For a semicircle: \u03b1 = \u03c0 => B = \u03bc\u2080I / (4R). For a quarter circle: \u03b1 = \u03c0/2 => B = \u03bc\u2080I / (8R).",
    "relatedIds": [
      "f_loop_center",
      "f_biot_savart_magnitude"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_straight_wire_right_hand",
    "name": "Right-Hand Grip Rule for Straight Wire",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Direction Rules",
    "type": "rule",
    "latex": "\\vec{B}(r, \\phi) = \\frac{\\mu_0 I}{2\\pi r} \\hat{\\phi}",
    "description": "Grasp the wire with the right hand so the extended thumb points along the conventional current; the curled fingers indicate the direction of the azimuthal concentric magnetic field lines.",
    "variables": [
      {
        "symbol": "\\hat{\\phi}",
        "meaning": "Azimuthal unit vector in cylindrical coordinates",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from wire axis",
        "unit": "\\text{m}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Straight conductor carrying steady current"
    ],
    "signConvention": "Current into page produces clockwise circular field lines; current out of page produces counter-clockwise field lines.",
    "whenToUse": "Find field direction at any quadrant around a current-carrying wire.",
    "examInsight": "Field lines of steady currents NEVER have radial components (B_r = 0); they form closed continuous loops (\u2207 \u00b7 B = 0).",
    "relatedIds": [
      "f_infinite_straight_wire",
      "f_amperes_law_integral"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_wire_distance_dependence",
    "name": "Inverse Distance Law (B \u221d 1/r)",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Scaling Laws",
    "type": "equation",
    "latex": "B \\propto \\frac{1}{r} \\implies \\frac{B_1}{B_2} = \\frac{r_2}{r_1}",
    "description": "The magnetic field outside any long straight wire falls off inversely with the first power of radial distance r.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "r",
        "meaning": "Perpendicular distance from wire",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Distance r is much smaller than wire length (infinite wire approximation)"
    ],
    "signConvention": "Hyperbolic decrease with distance.",
    "whenToUse": "Ratio problems comparing field at different radial distances from a transmission line.",
    "examInsight": "Doubling distance cuts B by 1/2. Contrast with electrostatic point charge field which falls as 1/r\u00b2.",
    "relatedIds": [
      "f_infinite_straight_wire",
      "f_solid_cyl_outside"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_superposition_multiple_wires",
    "name": "Superposition Principle for Multiple Wires",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Superposition",
    "type": "theorem",
    "latex": "\\vec{B}_{\\text{net}} = \\sum_{k=1}^N \\vec{B}_k = \\vec{B}_1 + \\vec{B}_2 + \\dots + \\vec{B}_N",
    "description": "The total magnetic field at any point in space due to a collection of independent current sources is the vector sum of the individual magnetic fields produced by each source.",
    "variables": [
      {
        "symbol": "\\vec{B}_{\\text{net}}",
        "meaning": "Total resultant magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\vec{B}_k",
        "meaning": "Magnetic field produced by k-th wire alone",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Linear magnetic medium (vacuum, air, non-ferromagnetic materials with \u03bc \u2248 \u03bc\u2080)"
    ],
    "signConvention": "Vector addition: add orthogonal components (x, y, z) algebraically.",
    "whenToUse": "Find neutral points (where B_net = 0) between two parallel or intersecting wires.",
    "examInsight": "Neutral point between two parallel wires carrying currents in same direction lies BETWEEN the wires; for opposite currents, it lies OUTSIDE the wires closer to the smaller current.",
    "relatedIds": [
      "f_infinite_straight_wire",
      "f_parallel_force_per_length"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_biot_vs_coulomb",
    "name": "Biot\u2013Savart Law vs Coulomb's Law Comparison",
    "module": "biot-savart",
    "moduleId": 3,
    "category": "Conceptual Comparison",
    "type": "rule",
    "latex": "d\\vec{B} \\propto \\frac{I(d\\vec{l} \\times \\hat{r})}{r^2} \\quad \\text{vs} \\quad d\\vec{E} \\propto \\frac{dq\\,\\hat{r}}{r^2}",
    "description": "Contrasts magnetic field source (vector current element I dl, cross product, non-central field) with electrostatic field source (scalar charge dq, radial central field).",
    "variables": [
      {
        "symbol": "d\\vec{B}",
        "meaning": "Magnetic field element (non-central, perpendicular to plane of dl and r)",
        "unit": "\\text{T}"
      },
      {
        "symbol": "d\\vec{E}",
        "meaning": "Electric field element (central, directed along r)",
        "unit": "\\text{V/m}"
      }
    ],
    "validity": [
      "Fundamental comparative physics in IISER syllabus"
    ],
    "signConvention": "dB is perpendicular to the displacement vector r; dE is collinear with r.",
    "whenToUse": "Multiple choice theory questions testing conceptual understanding of field geometry.",
    "examInsight": "Key distinction for IAT: Electrostatic field is conservative (curl E = 0) and radial; magnetostatic field is non-conservative in presence of currents (curl B = \u03bc\u2080J) and circulating.",
    "relatedIds": [
      "f_biot_savart_vector"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": false
  },
  {
    "id": "f_loop_axis_exact",
    "name": "Magnetic Field on the Axis of a Circular Loop",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Circular Loop",
    "type": "core",
    "latex": "B(x) = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}",
    "description": "Exact axial magnetic field produced by an N-turn circular flat coil of radius R carrying current I at a perpendicular axial distance x from its center.",
    "variables": [
      {
        "symbol": "B(x)",
        "meaning": "Magnetic field on the coil axis",
        "unit": "\\text{T}"
      },
      {
        "symbol": "N",
        "meaning": "Number of circular turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "I",
        "meaning": "Steady electric current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R",
        "meaning": "Radius of circular loop",
        "unit": "\\text{m}"
      },
      {
        "symbol": "x",
        "meaning": "Axial distance from loop center",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Field point lies strictly on the central symmetry axis",
      "Thin circular coil where winding thickness << R"
    ],
    "signConvention": "Axial direction follows right-hand curl rule: fingers curl with current, thumb points along axial B.",
    "whenToUse": "Calculate fields produced by circular coils, Helmholtz pairs, and solenoid element approximations.",
    "examInsight": "Notice the exponent 3/2 in the denominator! Do not write (R\u00b2 + x\u00b2)\u00b2; the hypotenuse is r = \u221a(R\u00b2 + x\u00b2), so r\u00b3 = (R\u00b2 + x\u00b2)^(3/2).",
    "relatedIds": [
      "f_loop_center",
      "f_loop_at_radius",
      "f_loop_far_axis"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_loop_axis_vector",
    "name": "Axial Magnetic Field Vector Direction",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Direction Rules",
    "type": "rule",
    "latex": "\\vec{B}(x) = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}} \\hat{i}",
    "description": "Due to circular symmetry, perpendicular components dB_\u22a5 cancel in pairs across diametrically opposite current elements, leaving only the axial component dB_x.",
    "variables": [
      {
        "symbol": "\\vec{B}(x)",
        "meaning": "Vector magnetic field along axis",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\hat{i}",
        "meaning": "Unit vector along coil axis normal to loop plane",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Complete circular loop with constant current",
      "Axial evaluation"
    ],
    "signConvention": "Current counter-clockwise when viewed along axis => B points toward observer (+\u00ee).",
    "whenToUse": "Explaining why radial magnetic field is zero on the axis of a circular coil.",
    "examInsight": "Radial magnetic field on the central axis is identically zero: B_r(x) = 0 for all x.",
    "relatedIds": [
      "f_loop_axis_exact"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_loop_center",
    "name": "Magnetic Field at the Centre of an N-Turn Coil",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Circular Loop",
    "type": "core",
    "latex": "B_0 = B(0) = \\frac{\\mu_0 N I}{2 R}",
    "description": "Magnetic field at the geometric center of an N-turn flat circular coil, obtained by setting axial distance x = 0 in the axial formula.",
    "variables": [
      {
        "symbol": "B_0",
        "meaning": "Center magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R",
        "meaning": "Radius of coil",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Exact geometric center (x = 0)",
      "Planar circular coil"
    ],
    "signConvention": "Right-hand rule: fingers along current in loop, thumb gives direction of B_0.",
    "whenToUse": "Calculate center field in tangent galvanometers, circular loops, and Helmholtz coil centers.",
    "examInsight": "Essential distinction: Loop center has NO \u03c0 in denominator (2R), whereas straight wire has \u03c0 (2\u03c0a). Never mix these up!",
    "relatedIds": [
      "f_loop_axis_exact",
      "f_loop_center_single"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_loop_center_single",
    "name": "Single-Turn Loop Centre Field",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Circular Loop",
    "type": "equation",
    "latex": "B_0 = \\frac{\\mu_0 I}{2 R} \\quad (N = 1)",
    "description": "Magnetic field at the center of a single circular turn of radius R carrying current I.",
    "variables": [
      {
        "symbol": "B_0",
        "meaning": "Center field of single loop",
        "unit": "\\text{T}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R",
        "meaning": "Radius",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Single turn (N = 1)",
      "Center point"
    ],
    "signConvention": "Positive along right-hand normal.",
    "whenToUse": "Single wire circular ring calculations.",
    "examInsight": "If a wire of length L is bent into 1 turn: R = L/(2\u03c0) => B\u2081 = \u03bc\u2080I / (2R) = \u03c0 \u03bc\u2080I / L. If bent into n turns: r = L/(2\u03c0n) => B_n = n \u03bc\u2080I / (2r) = n\u00b2 B\u2081! Scales as n\u00b2!",
    "relatedIds": [
      "f_loop_center"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_loop_axis_ratio",
    "name": "Axial to Centre Field Ratio Profile",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Circular Loop",
    "type": "equation",
    "latex": "\\frac{B(x)}{B_0} = \\left(1 + \\frac{x^2}{R^2}\\right)^{-3/2}",
    "description": "Dimensionless ratio expressing how the axial magnetic field attenuates as a function of the normalized axial distance x/R.",
    "variables": [
      {
        "symbol": "B(x) / B_0",
        "meaning": "Field attenuation fraction relative to center",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "x / R",
        "meaning": "Axial distance in units of loop radius",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Any axial point -\u221e < x < +\u221e"
    ],
    "signConvention": "Maximum value is 1.0 at x = 0; decays monotonically toward 0 as |x| -> \u221e.",
    "whenToUse": "Find the distance where the magnetic field drops to a given percentage of its central value.",
    "examInsight": "At what distance is B = B\u2080 / 8? Set (1 + x\u00b2/R\u00b2)^(-3/2) = 1/8 => (1 + x\u00b2/R\u00b2)^(1/2) = 2 => 1 + x\u00b2/R\u00b2 = 4 => x = \u221a3 R. Extremely popular IAT question!",
    "relatedIds": [
      "f_loop_axis_exact",
      "f_loop_at_radius"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_loop_at_radius",
    "name": "Field at Axial Distance Equal to Radius (x = R)",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Circular Loop",
    "type": "equation",
    "latex": "B(R) = \\frac{B_0}{(1 + 1)^{3/2}} = \\frac{B_0}{2^{3/2}} = \\frac{B_0}{2\\sqrt{2}} \\approx 0.35355\\,B_0",
    "description": "Magnetic field at an axial distance exactly equal to the radius of the coil (x = R), dropping to approximately 35.36% of its central value.",
    "variables": [
      {
        "symbol": "B(R)",
        "meaning": "Field at distance x = R",
        "unit": "\\text{T}"
      },
      {
        "symbol": "B_0",
        "meaning": "Center field \u03bc\u2080NI/(2R)",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "x = R"
    ],
    "signConvention": "Positive along axis.",
    "whenToUse": "Quick calculation checkpoint in magnetic field profiling.",
    "examInsight": "Remember 1/(2\u221a2) \u2248 0.354. At x = R, B drops by nearly 65% compared to the center.",
    "relatedIds": [
      "f_loop_axis_ratio",
      "f_helmholtz_condition"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_helmholtz_condition",
    "name": "Helmholtz Coil Uniformity Condition",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Applications",
    "type": "theorem",
    "latex": "\\frac{d^2 B}{dx^2} = 0 \\quad \\text{at midpoint } x = \\frac{R}{2} \\implies \\text{Separation } d = R",
    "description": "Two identical coaxial coils carrying identical currents in the same direction separated by distance d = R produce a highly uniform magnetic field around their midpoint.",
    "variables": [
      {
        "symbol": "d",
        "meaning": "Coil separation distance",
        "unit": "\\text{m}"
      },
      {
        "symbol": "R",
        "meaning": "Coil radius",
        "unit": "\\text{m}"
      },
      {
        "symbol": "B_{\\text{mid}}",
        "meaning": "Midpoint field 8 \u03bc\u2080 N I / (5\u221a5 R) \u2248 0.7155 B_0",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Coaxial coils with identical radius R, turns N, and current I",
      "Currents flowing in the same rotational sense"
    ],
    "signConvention": "First, second, and third spatial derivatives vanish at midpoint.",
    "whenToUse": "Designing uniform magnetic field environments for electron deflection or MRI calibration.",
    "examInsight": "Resulting midpoint field in Helmholtz coils: B = 2 \u00d7 B(R/2) = (8 / 5\u221a5) (\u03bc\u2080 N I / R) \u2248 0.716 (\u03bc\u2080 N I / R).",
    "relatedIds": [
      "f_loop_axis_exact",
      "f_loop_at_radius"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_loop_far_axis",
    "name": "Far-Axis Magnetic Field Approximation",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Dipole Approximation",
    "type": "equation",
    "latex": "B(x) \\approx \\frac{\\mu_0 N I R^2}{2 x^3} \\quad (x \\gg R)",
    "description": "At distances far along the axis compared to the coil radius (x >> R), the axial field decreases inversely with the cube of the distance (1/x\u00b3).",
    "variables": [
      {
        "symbol": "B(x)",
        "meaning": "Far-axis magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "x",
        "meaning": "Large axial distance (x >> R)",
        "unit": "\\text{m}"
      },
      {
        "symbol": "R",
        "meaning": "Coil radius",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "x >> R (typically x > 5R)",
      "Neglect R\u00b2 compared to x\u00b2 in denominator"
    ],
    "signConvention": "Inverse cube decay 1/x\u00b3.",
    "whenToUse": "Calculate magnetic fields of small current loops at large distances.",
    "examInsight": "Notice that far field scales as 1/x\u00b3! This proves that a current loop behaves as a magnetic dipole at large distances.",
    "relatedIds": [
      "f_loop_far_axis_dipole",
      "f_loop_dipole_moment_def"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_loop_dipole_moment_def",
    "name": "Magnetic Dipole Moment of Circular Loop",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Magnetic Dipole",
    "type": "core",
    "latex": "\\vec{m} = N I \\vec{A} = N I (\\pi R^2) \\hat{n}",
    "description": "The magnetic dipole moment vector m of a planar circular loop of N turns, radius R, and current I, directed along the right-hand surface normal.",
    "variables": [
      {
        "symbol": "\\vec{m}",
        "meaning": "Magnetic dipole moment vector",
        "unit": "\\text{A}\\cdot\\text{m}^2 \\text{ or J/T}"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "A",
        "meaning": "Enclosed planar area \u03c0 R\u00b2",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Unit vector normal to loop plane via right hand rule",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Planar current loop of any shape (A is enclosed area)",
      "Steady current"
    ],
    "signConvention": "Right-hand rule: fingers curl along current, thumb points along m.",
    "whenToUse": "Express far-field, torque, and potential energy of any current loop.",
    "examInsight": "Units of magnetic dipole moment: A\u00b7m\u00b2 or J/T. Dimensional formula: [M\u2070 L\u00b2 T\u2070 I\u00b9].",
    "relatedIds": [
      "f_loop_far_axis_dipole",
      "f_torque_vector"
    ],
    "dimensions": "[M^0 L^2 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f_loop_far_axis_dipole",
    "name": "Far-Axis Magnetic Dipole Field Formula",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Dipole Approximation",
    "type": "equation",
    "latex": "B(x) \\approx \\frac{\\mu_0}{4\\pi} \\frac{2 m}{x^3} = \\frac{\\mu_0}{2\\pi} \\frac{m}{x^3} \\quad (x \\gg R)",
    "description": "Magnetic field on the axis of a magnetic dipole moment m, showing exact structural correspondence to the electric field on the axis of an electric dipole E = (1/4\u03c0\u03b5\u2080)(2p/x\u00b3).",
    "variables": [
      {
        "symbol": "B(x)",
        "meaning": "Axial magnetic dipole field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0 / 4\\pi",
        "meaning": "Magnetic constant 10^-7 T m/A",
        "unit": "\\text{T}\\cdot\\text{m/A}"
      },
      {
        "symbol": "m",
        "meaning": "Magnetic dipole moment N I A",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "x",
        "meaning": "Axial distance",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "x >> linear dimensions of the loop"
    ],
    "signConvention": "Points in direction of m on the positive axis.",
    "whenToUse": "Direct dipole analogy problems linking electrostatics and magnetism.",
    "examInsight": "Notice the 2m in the numerator! On the equatorial (broadside) plane of a magnetic dipole, B_eq = (\u03bc\u2080/4\u03c0)(m / r\u00b3), which is exactly half of the axial field B_axis = (\u03bc\u2080/4\u03c0)(2m / x\u00b3).",
    "relatedIds": [
      "f_loop_dipole_moment_def",
      "f_loop_far_axis"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_loop_symmetric_points",
    "name": "Axial Field Parity & Symmetry",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Circular Loop",
    "type": "rule",
    "latex": "B(x) = B(-x) \\implies \\vec{B}(x) = \\vec{B}(-x)",
    "description": "The magnetic field of a circular current loop is strictly an even function of axial position x: the field has the exact same magnitude and same vector direction at x and -x.",
    "variables": [
      {
        "symbol": "B(x)",
        "meaning": "Field at position +x",
        "unit": "\\text{T}"
      },
      {
        "symbol": "B(-x)",
        "meaning": "Field at position -x",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Symmetric circular planar loop"
    ],
    "signConvention": "Both vectors point in the same direction (+\u00ee) along the axis, entering the South face and exiting the North face.",
    "whenToUse": "Determining field at points equidistant on opposite sides of a coil.",
    "examInsight": "Unlike an electric dipole where E(-x) points toward the center, the magnetic field of a loop flows straight through: it exits the front face (North) and enters the back face (South), maintaining the same vector direction!",
    "relatedIds": [
      "f_loop_axis_exact"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_loop_vs_straight_wire",
    "name": "Loop Centre vs Infinite Straight Wire Comparison",
    "module": "circular-loop",
    "moduleId": 4,
    "category": "Conceptual Comparison",
    "type": "rule",
    "latex": "B_{\\text{loop}}(0) = \\frac{\\mu_0 I}{2 R} \\quad \\text{vs} \\quad B_{\\text{wire}}(R) = \\frac{\\mu_0 I}{2\\pi R} \\implies \\frac{B_{\\text{loop}}}{B_{\\text{wire}}} = \\pi \\approx 3.1416",
    "description": "At distance R, the magnetic field at the center of a circular loop is exactly \u03c0 times stronger than the magnetic field at distance R from an infinite straight wire carrying the same current.",
    "variables": [
      {
        "symbol": "B_{\\text{loop}}",
        "meaning": "Center field of circular loop",
        "unit": "\\text{T}"
      },
      {
        "symbol": "B_{\\text{wire}}",
        "meaning": "Field of infinite wire at distance R",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Same current I and same radius/distance R"
    ],
    "signConvention": "B_loop = \u03c0 \u00d7 B_wire.",
    "whenToUse": "Quick ratio calculations in mixed-geometry circuit problems.",
    "examInsight": "High-yield IAT question: If a circular loop of radius R and a long straight wire tangent to it carry current I, the net field at the center is B_net = (\u03bc\u2080I/2R)(1 \u00b1 1/\u03c0).",
    "relatedIds": [
      "f_loop_center",
      "f_infinite_straight_wire"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_amperes_law_integral",
    "name": "Amp\u00e8re's Circuital Law (Integral Form)",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Circuital Law",
    "type": "core",
    "latex": "\\oint_C \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}",
    "description": "The closed line integral (magnetic circulation) of magnetic field B around any closed loop C equals \u03bc\u2080 times the total algebraic net steady current enclosed by the loop.",
    "variables": [
      {
        "symbol": "\\oint_C \\vec{B}\\cdot d\\vec{l}",
        "meaning": "Circulation of magnetic field around closed contour C",
        "unit": "\\text{T}\\cdot\\text{m}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space",
        "unit": "\\text{T}\\cdot\\text{m/A}"
      },
      {
        "symbol": "I_{\\text{enc}}",
        "meaning": "Net steady current enclosed by contour C",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Magnetostatics (steady currents, zero time-varying electric flux \u2202\u03a6_E/\u2202t = 0)",
      "Continuous closed contour C of arbitrary shape"
    ],
    "signConvention": "Right-hand rule: curl fingers in loop traversal direction; currents passing through surface in direction of extended thumb are counted as positive (+), opposite currents as negative (-).",
    "whenToUse": "Calculate magnetic fields of highly symmetric systems (infinite wires, cylinders, solenoids, toroids).",
    "examInsight": "Amp\u00e8re's law is ALWAYS true in magnetostatics, but it is useful for CALCULATING B only when high spatial symmetry allows B to be factored out of the integral.",
    "relatedIds": [
      "f_amperes_circulation",
      "f_enclosed_current_sum"
    ],
    "dimensions": "[M L T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_amperes_circulation",
    "name": "Magnetic Circulation Definition",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Circuital Law",
    "type": "equation",
    "latex": "\\Gamma_B = \\oint_C \\vec{B} \\cdot d\\vec{l} = \\oint_C B \\cos\\theta \\, dl",
    "description": "Line integral of the tangential component of magnetic field around a closed mathematical contour C.",
    "variables": [
      {
        "symbol": "\\Gamma_B",
        "meaning": "Magnetic circulation",
        "unit": "\\text{T}\\cdot\\text{m}"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field magnitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "dl",
        "meaning": "Differential segment length along contour",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between local B and contour tangent dl",
        "unit": "\\text{deg or rad}"
      }
    ],
    "validity": [
      "Any closed path C"
    ],
    "signConvention": "Scalar quantity, can be positive, negative, or zero depending on circulation direction.",
    "whenToUse": "Direct evaluation of circulation when field or enclosed current is given.",
    "examInsight": "Circulation has SI unit Tesla-meter (T\u00b7m) or Newton per Ampere (N/A).",
    "relatedIds": [
      "f_amperes_law_integral"
    ],
    "dimensions": "[M L T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_enclosed_current_sum",
    "name": "Enclosed Current Integration & Algebraic Sum",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Circuital Law",
    "type": "equation",
    "latex": "I_{\\text{enc}} = \\iint_S \\vec{J} \\cdot d\\vec{A} = \\sum I_{\\text{in}} - \\sum I_{\\text{out}}",
    "description": "Total enclosed current obtained by integrating current density J across any open surface S bounded by contour C, or algebraically summing discrete penetrating currents.",
    "variables": [
      {
        "symbol": "I_{\\text{enc}}",
        "meaning": "Net enclosed current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\vec{J}",
        "meaning": "Volume current density vector",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "d\\vec{A}",
        "meaning": "Differential surface area vector",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Surface S bounded by perimeter C (\u2202S = C)"
    ],
    "signConvention": "Sign determined by right-hand rule matching traversal of C.",
    "whenToUse": "Calculate enclosed current for thick conductors, coaxial cables, and multi-wire systems.",
    "examInsight": "If an Amperian loop encloses two equal and opposite currents +I and -I (e.g. twin-lead wire or balanced coaxial cable), I_enc = 0, so circulation is identically zero!",
    "relatedIds": [
      "f_amperes_law_integral",
      "f_zero_enclosed_current"
    ],
    "dimensions": "[M^0 L^0 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f_zero_enclosed_current",
    "name": "Zero Enclosed Current Fallacy & Reality",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Circuital Law",
    "type": "rule",
    "latex": "I_{\\text{enc}} = 0 \\implies \\oint_C \\vec{B} \\cdot d\\vec{l} = 0 \\quad (\\text{does NOT mean } \\vec{B} = 0)",
    "description": "If an Amperian loop encloses zero net current, its line circulation is zero; however, the local magnetic field B on the loop may be strongly non-zero.",
    "variables": [
      {
        "symbol": "\\oint_C \\vec{B}\\cdot d\\vec{l}",
        "meaning": "Circulation (zero)",
        "unit": "\\text{T}\\cdot\\text{m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Local magnetic field (can be non-zero)",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Universal rule of vector line integrals"
    ],
    "signConvention": "Circulation cancels positive and negative tangential segments.",
    "whenToUse": "Conceptual questions probing whether zero circulation requires zero field.",
    "examInsight": "Top IISER Conceptual Trap: 'If \u222e B\u00b7dl = 0 for a loop, does B must be zero everywhere on the loop?' NO! Place a current-carrying wire outside the loop; B \u2260 0 everywhere on the loop, but \u222e B\u00b7dl = 0.",
    "relatedIds": [
      "f_amperes_law_integral"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_amperes_wire_derivation",
    "name": "Amp\u00e8re's Law Straight Wire Derivation",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Derivations",
    "type": "theorem",
    "latex": "\\oint_C \\vec{B} \\cdot d\\vec{l} = B (2\\pi r) = \\mu_0 I \\implies B(r) = \\frac{\\mu_0 I}{2\\pi r}",
    "description": "By choosing a circular Amperian loop of radius r centered on a long straight wire, symmetry ensures B is tangential and constant in magnitude, factoring out of the integral.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Constant field magnitude on circle",
        "unit": "\\text{T}"
      },
      {
        "symbol": "2\\pi r",
        "meaning": "Circumference of circular Amperian loop",
        "unit": "\\text{m}"
      },
      {
        "symbol": "I",
        "meaning": "Enclosed current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Infinite straight conductor carrying steady current I",
      "Concentric circular Amperian loop perpendicular to wire"
    ],
    "signConvention": "Tangential azimuthal field.",
    "whenToUse": "Standard textbook derivation of straight wire field.",
    "examInsight": "Notice that Biot-Savart requires integrating trigonometric factors; Amp\u00e8re's law arrives at B = \u03bc\u2080I/(2\u03c0r) in exactly one line of algebra!",
    "relatedIds": [
      "f_infinite_straight_wire",
      "f_amperes_law_integral"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_solid_cyl_inside",
    "name": "Field Inside a Uniform Solid Cylindrical Conductor",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Cylindrical Conductor",
    "type": "equation",
    "latex": "B_{\\text{in}}(r) = \\frac{\\mu_0 I r}{2\\pi R^2} = \\frac{\\mu_0 J r}{2} \\quad (r \\le R)",
    "description": "Magnetic field inside a solid long cylindrical wire of radius R carrying uniformly distributed current I, increasing linearly with radial distance r from the center axis.",
    "variables": [
      {
        "symbol": "B_{\\text{in}}(r)",
        "meaning": "Magnetic field inside conductor",
        "unit": "\\text{T}"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from cylinder axis (r \u2264 R)",
        "unit": "\\text{m}"
      },
      {
        "symbol": "R",
        "meaning": "Radius of cylindrical wire",
        "unit": "\\text{m}"
      },
      {
        "symbol": "I",
        "meaning": "Total current carried by wire",
        "unit": "\\text{A}"
      },
      {
        "symbol": "J",
        "meaning": "Uniform current density I / (\u03c0 R\u00b2)",
        "unit": "\\text{A/m}^2"
      }
    ],
    "validity": [
      "Solid circular wire",
      "Uniform current density J = I / (\u03c0R\u00b2) (DC steady current, no skin effect)",
      "0 \u2264 r \u2264 R"
    ],
    "signConvention": "Azimuthal direction circling axis via right-hand rule.",
    "whenToUse": "Calculate magnetic field at any depth inside a thick wire.",
    "examInsight": "Inside: B \u221d r. Enclosed current scales as r\u00b2 (I_enc = I r\u00b2 / R\u00b2), circumference scales as r (2\u03c0r), so B = \u03bc\u2080 I_enc / (2\u03c0r) \u221d r\u00b2 / r = r. Linear increase!",
    "relatedIds": [
      "f_solid_cyl_outside",
      "f_solid_cyl_center",
      "f_solid_cyl_surface"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_solid_cyl_outside",
    "name": "Field Outside a Uniform Cylindrical Conductor",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Cylindrical Conductor",
    "type": "equation",
    "latex": "B_{\\text{out}}(r) = \\frac{\\mu_0 I}{2\\pi r} \\quad (r \\ge R)",
    "description": "Magnetic field outside the solid cylinder (r \u2265 R), identical to the field of a thin filament wire carrying all current concentrated on the central axis.",
    "variables": [
      {
        "symbol": "B_{\\text{out}}(r)",
        "meaning": "Magnetic field outside conductor",
        "unit": "\\text{T}"
      },
      {
        "symbol": "r",
        "meaning": "Distance from axis (r \u2265 R)",
        "unit": "\\text{m}"
      },
      {
        "symbol": "I",
        "meaning": "Total wire current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "r \u2265 R",
      "Encloses 100% of the wire current (I_enc = I)"
    ],
    "signConvention": "Inverse radial decay 1/r.",
    "whenToUse": "Calculate field at external points near a thick cable.",
    "examInsight": "Outside the cylinder, B does NOT depend on the cylinder radius R! A wire of radius 1 mm or 10 cm produces the exact same external field if current I is equal.",
    "relatedIds": [
      "f_solid_cyl_inside",
      "f_solid_cyl_surface"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_solid_cyl_center",
    "name": "Zero Magnetic Field at Cylinder Axis",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Cylindrical Conductor",
    "type": "rule",
    "latex": "B(0) = 0 \\quad (r = 0)",
    "description": "At the geometric center axis of the uniform conductor, enclosed current vanishes (I_enc -> 0 as r -> 0) and opposing current elements cancel symmetrically, yielding zero field.",
    "variables": [
      {
        "symbol": "B(0)",
        "meaning": "Magnetic field at exact center axis",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "r = 0",
      "Uniform or azimuthally symmetric current distribution"
    ],
    "signConvention": "Field is zero.",
    "whenToUse": "Boundary condition at cylinder origin.",
    "examInsight": "Contrast with circular loop: At loop center, B is MAXIMUM; at solid wire center, B is ZERO!",
    "relatedIds": [
      "f_solid_cyl_inside"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_solid_cyl_surface",
    "name": "Maximum Field at Cylinder Surface",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Cylindrical Conductor",
    "type": "equation",
    "latex": "B_{\\max} = B(R) = \\frac{\\mu_0 I}{2\\pi R}",
    "description": "The magnetic field reaches its global peak value at the conductor's outer surface r = R, providing a continuous transition between internal linear growth and external 1/r decay.",
    "variables": [
      {
        "symbol": "B_{\\max}",
        "meaning": "Peak magnetic field at boundary r = R",
        "unit": "\\text{T}"
      },
      {
        "symbol": "R",
        "meaning": "Outer cylinder radius",
        "unit": "\\text{m}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "r = R",
      "Continuous boundary (no surface current sheets)"
    ],
    "signConvention": "Matches both internal and external formulas at r = R.",
    "whenToUse": "Plotting B versus r graphs and finding peak magnetic stress on conductor walls.",
    "examInsight": "The B vs r curve rises linearly from 0 at r=0 to peak at r=R, then falls hyperbolically as 1/r for r>R. Extremely common graph matching question in IAT!",
    "relatedIds": [
      "f_solid_cyl_inside",
      "f_solid_cyl_outside"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_thick_pipe_hollow",
    "name": "Magnetic Field of a Hollow Cylindrical Pipe",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Cylindrical Conductor",
    "type": "equation",
    "latex": "B(r) = \\begin{cases} 0 & r < a \\\\ \\frac{\\mu_0 I}{2\\pi r}\\left(\\frac{r^2 - a^2}{b^2 - a^2}\\right) & a \\le r \\le b \\\\ \\frac{\\mu_0 I}{2\\pi r} & r > b \\end{cases}",
    "description": "Piecewise magnetic field of a thick hollow pipe with inner radius a and outer radius b carrying uniformly distributed steady current I.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Inner cavity radius",
        "unit": "\\text{m}"
      },
      {
        "symbol": "b",
        "meaning": "Outer cylinder radius",
        "unit": "\\text{m}"
      },
      {
        "symbol": "r",
        "meaning": "Radial observation distance",
        "unit": "\\text{m}"
      },
      {
        "symbol": "I",
        "meaning": "Total current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Hollow conducting pipe",
      "Uniform current density J = I / (\u03c0(b\u00b2 - a\u00b2))"
    ],
    "signConvention": "Zero inside hollow core cavity r < a.",
    "whenToUse": "Coaxial cables, hollow pipes, and cylindrical magnetic shields.",
    "examInsight": "Inside the empty hollow cavity (r < a), B = 0 everywhere! Any Amperian loop inside encloses zero current, and by cylindrical symmetry B must be zero.",
    "relatedIds": [
      "f_solid_cyl_inside"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_amperes_symmetry_req",
    "name": "Amperian Loop Symmetry Conditions",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Circuital Law",
    "type": "rule",
    "latex": "\\vec{B} \\parallel d\\vec{l} \\implies \\vec{B}\\cdot d\\vec{l} = B\\,dl, \\quad \\text{or} \\quad \\vec{B} \\perp d\\vec{l} \\implies \\vec{B}\\cdot d\\vec{l} = 0",
    "description": "Amp\u00e8re's law can be solved analytically only if the Amperian contour consists of segments where B is either tangential with constant magnitude or strictly perpendicular to dl.",
    "variables": [
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "d\\vec{l}",
        "meaning": "Contour tangent element",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Analytical field extraction using Amp\u00e8re's law"
    ],
    "signConvention": "Requires high spatial symmetry (cylindrical, planar, or solenoidal).",
    "whenToUse": "Evaluating whether Amp\u00e8re's law can directly yield the field of a finite wire or curved loop.",
    "examInsight": "Can Amp\u00e8re's law calculate the field of a finite straight wire? No! The system lacks translational symmetry, so B is not constant along any simple loop.",
    "relatedIds": [
      "f_amperes_law_integral"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": false
  },
  {
    "id": "f_amperes_magnetostatic_validity",
    "name": "Magnetostatic Limit & Displacement Current",
    "module": "amperes-law",
    "moduleId": 5,
    "category": "Circuital Law",
    "type": "rule",
    "latex": "\\nabla \\cdot \\vec{J} = 0 \\iff \\oint_C \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}",
    "description": "Standard Amp\u00e8re's law is strictly valid only for steady, continuous currents (\u2207\u00b7J = 0). When electric fields vary with time, Maxwell's displacement current \u03bc\u2080\u03b5\u2080(\u2202\u03a6_E/\u2202t) must be added.",
    "variables": [
      {
        "symbol": "\\nabla \\cdot \\vec{J}",
        "meaning": "Divergence of current density (zero for steady currents)",
        "unit": "\\text{A/m}^3"
      },
      {
        "symbol": "\\mu_0 \\epsilon_0 \\frac{\\partial \\Phi_E}{\\partial t}",
        "meaning": "Maxwell's displacement current term",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Steady DC currents (\u2202E/\u2202t = 0)",
      "Strict scope boundary of Chapter 18 (Chapter 18 does not cover displacement current)"
    ],
    "signConvention": "Valid for all magnetostatic problems.",
    "whenToUse": "Conceptual checks on the physical limits of Amp\u00e8re's original circuital law.",
    "examInsight": "Amp\u00e8re's law failed between the plates of a charging capacitor because current is discontinuous; Maxwell resolved this by introducing displacement current.",
    "relatedIds": [
      "f_amperes_law_integral"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": false
  },
  {
    "id": "f_solenoid_turns_density",
    "name": "Solenoid Turns per Unit Length (Turns Density)",
    "module": "solenoid",
    "moduleId": 6,
    "category": "Solenoid",
    "type": "core",
    "latex": "n = \\frac{N}{L}",
    "description": "Linear winding density n defined as the total number of tightly wound helical turns N divided by the total axial length L of the solenoid.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Turns per unit length (turns density)",
        "unit": "\\text{m}^{-1} \\text{ (turns/meter)}"
      },
      {
        "symbol": "N",
        "meaning": "Total number of turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "L",
        "meaning": "Length of solenoid",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Uniform winding along length L",
      "Closely wound turns where pitch << diameter"
    ],
    "signConvention": "n is positive scalar.",
    "whenToUse": "Convert between total turns and turns density.",
    "examInsight": "Watch units! Questions frequently give n = 10 turns/cm. You MUST convert to SI: n = 10 turns / (10^-2 m) = 1000 turns/m!",
    "relatedIds": [
      "f_solenoid_ideal_inside",
      "f_solenoid_current_calc"
    ],
    "dimensions": "[M^0 L^{-1} T^0 I^0]",
    "isHighYield": true
  },
  {
    "id": "f_solenoid_ideal_inside",
    "name": "Magnetic Field Inside an Ideal Long Solenoid",
    "module": "solenoid",
    "moduleId": 6,
    "category": "Solenoid",
    "type": "core",
    "latex": "B = \\mu_0 n I = \\frac{\\mu_0 N I}{L}",
    "description": "Uniform axial magnetic field inside an infinitely long, tightly wound solenoid carrying steady current I with turns density n.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Uniform interior magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space (4\u03c0 \u00d7 10^-7 T m/A)",
        "unit": "\\text{T}\\cdot\\text{m/A}"
      },
      {
        "symbol": "n",
        "meaning": "Turns per unit length N/L",
        "unit": "\\text{m}^{-1}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Long solenoid (L >> radius R)",
      "Points well inside the interior, far from the ends",
      "Vacuum or air core (\u03bc_r = 1)"
    ],
    "signConvention": "Field is uniform, purely axial, and parallel to solenoid axis.",
    "whenToUse": "Calculate magnetic fields of electromagnets, MRI coils, and inductors.",
    "examInsight": "Inside an ideal long solenoid, B does NOT depend on the solenoid radius R, nor on the radial position r! It is strictly uniform across the entire cross-section.",
    "relatedIds": [
      "f_solenoid_turns_density",
      "f_solenoid_end_field"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_solenoid_ideal_outside",
    "name": "Exterior Field of an Ideal Infinite Solenoid",
    "module": "solenoid",
    "moduleId": 6,
    "category": "Solenoid",
    "type": "rule",
    "latex": "B_{\\text{outside}} \\approx 0",
    "description": "For an infinitely long, tightly wound solenoid, the magnetic field outside is identically zero due to destructive cancellation of opposing field components.",
    "variables": [
      {
        "symbol": "B_{\\text{outside}}",
        "meaning": "Magnetic field immediately outside solenoid",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Infinite length L -> \u221e",
      "Closely wound turns"
    ],
    "signConvention": "Field vanishes outside.",
    "whenToUse": "Setting up rectangular Amperian loops to derive B = \u03bc\u2080nI.",
    "examInsight": "For real finite solenoids, the exterior field is weak but NOT zero (resembles a bar magnet's external dipole field).",
    "relatedIds": [
      "f_solenoid_ideal_inside"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_solenoid_end_field",
    "name": "Magnetic Field Near the End of a Long Solenoid",
    "module": "solenoid",
    "moduleId": 6,
    "category": "Solenoid",
    "type": "equation",
    "latex": "B_{\\text{end}} = \\frac{1}{2} \\mu_0 n I = \\frac{1}{2} B_{\\text{center}}",
    "description": "At the planar end face of a semi-infinite long solenoid, the magnetic field drops to exactly half of its central interior value as field lines flare outward into 2\u03c0 steradians.",
    "variables": [
      {
        "symbol": "B_{\\text{end}}",
        "meaning": "Magnetic field at the end of long solenoid",
        "unit": "\\text{T}"
      },
      {
        "symbol": "B_{\\text{center}}",
        "meaning": "Central interior field \u03bc\u2080nI",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Long solenoid (L >> R)",
      "Field evaluated on axis at the terminal aperture"
    ],
    "signConvention": "Direction is axial, pointing out of North end or into South end.",
    "whenToUse": "Calculate fringing field and field at opening of solenoid coils.",
    "examInsight": "Superposition proof: Two semi-infinite solenoids placed end-to-end form an infinite solenoid of field B. By symmetry, each end must contribute B/2. Beautiful 1-line IAT proof!",
    "relatedIds": [
      "f_solenoid_ideal_inside",
      "f_solenoid_finite_axis"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_solenoid_finite_axis",
    "name": "Axial Magnetic Field of a Finite Solenoid",
    "module": "solenoid",
    "moduleId": 6,
    "category": "Solenoid",
    "type": "equation",
    "latex": "B = \\frac{\\mu_0 n I}{2} (\\cos\\theta_1 - \\cos\\theta_2)",
    "description": "Exact axial magnetic field at any point inside a solenoid of finite length, where \u03b8\u2081 and \u03b8\u2082 are angles subtended by the ends with the axis at the field point.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Axial magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "n",
        "meaning": "Turns density N/L",
        "unit": "\\text{m}^{-1}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\theta_1, \\theta_2",
        "meaning": "Angles between axis and vectors to the rim of coil ends",
        "unit": "\\text{deg or rad}"
      }
    ],
    "validity": [
      "Any point on the axis of a finite cylindrical solenoid of radius R and length L"
    ],
    "signConvention": "For infinitely long solenoid: \u03b8\u2081 -> 0\u00b0 (cos 0\u00b0 = 1), \u03b8\u2082 -> 180\u00b0 (cos 180\u00b0 = -1) => B = (\u03bc\u2080nI/2)(1 - (-1)) = \u03bc\u2080nI.",
    "whenToUse": "Precise field calculations when length L is comparable to radius R.",
    "examInsight": "For center of finite solenoid of length L and radius R: cos \u03b8\u2081 = L / \u221a(L\u00b2 + 4R\u00b2) and cos \u03b8\u2082 = -cos \u03b8\u2081 => B = \u03bc\u2080 n I L / \u221a(L\u00b2 + 4R\u00b2).",
    "relatedIds": [
      "f_solenoid_ideal_inside",
      "f_solenoid_end_field"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_solenoid_current_calc",
    "name": "Current Required for Target Solenoid Field",
    "module": "solenoid",
    "moduleId": 6,
    "category": "Solenoid Design",
    "type": "equation",
    "latex": "I = \\frac{B}{\\mu_0 n} = \\frac{B L}{\\mu_0 N}",
    "description": "Calculates the steady electrical current I necessary to generate a specified magnetic flux density B inside a solenoid of given turns density.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Required operating current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "B",
        "meaning": "Target magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "n",
        "meaning": "Turns density N/L",
        "unit": "\\text{m}^{-1}"
      }
    ],
    "validity": [
      "Ideal long solenoid approximation"
    ],
    "signConvention": "Current is positive.",
    "whenToUse": "Electromagnet and coil power supply design problems.",
    "examInsight": "Direct rearrangement of B = \u03bc\u2080nI.",
    "relatedIds": [
      "f_solenoid_ideal_inside",
      "f_solenoid_turns_calc"
    ],
    "dimensions": "[M^0 L^0 T^0 I^1]",
    "isHighYield": false
  },
  {
    "id": "f_solenoid_turns_calc",
    "name": "Required Turns Density for Specified Field",
    "module": "solenoid",
    "moduleId": 6,
    "category": "Solenoid Design",
    "type": "equation",
    "latex": "n = \\frac{B}{\\mu_0 I}",
    "description": "Determines the necessary winding density n (turns per meter) to achieve a desired field B given maximum allowable current I.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Required turns per meter",
        "unit": "\\text{m}^{-1}"
      },
      {
        "symbol": "B",
        "meaning": "Desired magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "I",
        "meaning": "Supplied current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Long solenoid"
    ],
    "signConvention": "n > 0.",
    "whenToUse": "Winding specification problems.",
    "examInsight": "Used to find wire gauge limits: wire diameter d \u2264 1/n to fit tightly in a single layer.",
    "relatedIds": [
      "f_solenoid_current_calc"
    ],
    "dimensions": "[M^0 L^{-1} T^0 I^0]",
    "isHighYield": false
  },
  {
    "id": "f_solenoid_core_field",
    "name": "Solenoid with Magnetic Material Core",
    "module": "solenoid",
    "moduleId": 6,
    "category": "Material Core",
    "type": "equation",
    "latex": "B = \\mu_r \\mu_0 n I = \\mu n I",
    "description": "When a magnetic core (such as soft iron) with relative permeability \u03bc_r is inserted inside the solenoid, the internal magnetic field is amplified by a factor of \u03bc_r.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Enhanced magnetic field with core",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_r",
        "meaning": "Relative permeability of core material",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\mu = \\mu_r \\mu_0",
        "meaning": "Magnetic permeability of medium",
        "unit": "\\text{T}\\cdot\\text{m/A}"
      },
      {
        "symbol": "n",
        "meaning": "Turns density",
        "unit": "\\text{m}^{-1}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Linear, non-saturated magnetic core material",
      "Scope limit: qualitative and supporting only (ferromagnetic hysteresis belongs to magnetic properties)"
    ],
    "signConvention": "For soft iron, \u03bc_r can be 1000 to 5000, creating massive field enhancement.",
    "whenToUse": "Electromagnet cores and relay coils.",
    "examInsight": "High relative permeability allows strong fields (e.g. 1-2 Tesla) using modest currents.",
    "relatedIds": [
      "f_solenoid_ideal_inside"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_solenoid_right_hand",
    "name": "Right-Hand Grip Rule for Solenoid Polarity",
    "module": "solenoid",
    "moduleId": 6,
    "category": "Direction Rules",
    "type": "rule",
    "latex": "\\text{Curl fingers with } I \\implies \\text{Thumb points toward North Pole } (\\vec{B}_{\\text{int}})",
    "description": "Grip the solenoid with the right hand such that curled fingers point along the conventional current winding around the cylinder; the extended thumb points toward the North magnetic pole (interior B direction).",
    "variables": [
      {
        "symbol": "\\vec{B}_{\\text{int}}",
        "meaning": "Interior axial field direction",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Helical or circular winding around any cylindrical core"
    ],
    "signConvention": "Current enters: viewing that face, clockwise current => South pole; counter-clockwise current => North pole.",
    "whenToUse": "Determine magnetic polarity of electromagnets and direction of axial flux.",
    "examInsight": "Clockwise rule: 'S' has arrows curling clockwise; 'N' has arrows curling counter-clockwise. Easy mnemonic for IAT!",
    "relatedIds": [
      "f_solenoid_ideal_inside"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_toroid_field",
    "name": "Magnetic Field of a Toroid",
    "module": "solenoid",
    "moduleId": 6,
    "category": "Toroid",
    "type": "equation",
    "latex": "B(r) = \\frac{\\mu_0 N I}{2\\pi r} = \\mu_0 n(r) I",
    "description": "Magnetic field inside the core of a toroidal solenoid (endless circular solenoid) of N turns carrying current I, strictly zero everywhere outside the doughnut core.",
    "variables": [
      {
        "symbol": "B(r)",
        "meaning": "Magnetic field inside toroid core at radius r",
        "unit": "\\text{T}"
      },
      {
        "symbol": "N",
        "meaning": "Total number of turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "r",
        "meaning": "Distance from toroid center axis (r_inner < r < r_outer)",
        "unit": "\\text{m}"
      },
      {
        "symbol": "2\\pi r",
        "meaning": "Length of circular Amperian loop",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Inside core (r_inner \u2264 r \u2264 r_outer)",
      "Strictly B = 0 in internal central cavity (r < r_inner) and outside toroid (r > r_outer)"
    ],
    "signConvention": "Concentric circular field lines inside core.",
    "whenToUse": "Toroidal transformers, inductors, and tokamak fusion confinement.",
    "examInsight": "A toroid has NO ENDS, so it suffers zero end fringing effects! Inside: B \u221d 1/r (slightly non-uniform across core width). In the central hole: B = 0. Outside: B = 0.",
    "relatedIds": [
      "f_solenoid_ideal_inside",
      "f_amperes_wire_derivation"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_parallel_field_w1",
    "name": "Magnetic Field of First Wire at Second Wire",
    "module": "parallel-currents",
    "moduleId": 7,
    "category": "Parallel Currents",
    "type": "equation",
    "latex": "B_1 = \\frac{\\mu_0 I_1}{2\\pi d}",
    "description": "Magnetic field established at the position of a second parallel wire by an infinitely long straight wire 1 carrying current I\u2081 separated by distance d.",
    "variables": [
      {
        "symbol": "B_1",
        "meaning": "Magnetic field produced by wire 1 at wire 2",
        "unit": "\\text{T}"
      },
      {
        "symbol": "I_1",
        "meaning": "Current in wire 1",
        "unit": "\\text{A}"
      },
      {
        "symbol": "d",
        "meaning": "Perpendicular separation distance between wires",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Straight, infinitely long parallel conductors",
      "Separation d >> wire thickness (thin filaments)"
    ],
    "signConvention": "Direction given by right-hand grip rule around wire 1.",
    "whenToUse": "First step in deriving the mutual magnetic force between parallel conductors.",
    "examInsight": "Wire 2 experiences a force because it carries current through the external magnetic field created by wire 1.",
    "relatedIds": [
      "f_parallel_force_w2",
      "f_parallel_force_per_length"
    ],
    "dimensions": "[M L^0 T^{-2} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "f_parallel_force_w2",
    "name": "Total Force on Length L of Second Wire",
    "module": "parallel-currents",
    "moduleId": 7,
    "category": "Parallel Currents",
    "type": "equation",
    "latex": "F_{12} = I_2 L B_1 = \\frac{\\mu_0 I_1 I_2 L}{2\\pi d}",
    "description": "Total magnetic force exerted on a segment of length L of wire 2 carrying current I\u2082 due to the magnetic field B\u2081 of wire 1.",
    "variables": [
      {
        "symbol": "F_{12}",
        "meaning": "Force exerted by wire 1 on wire 2",
        "unit": "\\text{N}"
      },
      {
        "symbol": "I_1, I_2",
        "meaning": "Currents in wires 1 and 2",
        "unit": "\\text{A}"
      },
      {
        "symbol": "L",
        "meaning": "Length of wire segment experiencing force",
        "unit": "\\text{m}"
      },
      {
        "symbol": "d",
        "meaning": "Separation distance",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Parallel straight conductors in vacuum or air",
      "Wire length L"
    ],
    "signConvention": "Attractive if currents flow in the same direction; repulsive if in opposite directions.",
    "whenToUse": "Calculate the total mechanical force or tension on busbars and parallel transmission lines.",
    "examInsight": "Notice that the force is proportional to the product of currents I\u2081 \u00d7 I\u2082 and inversely proportional to separation d.",
    "relatedIds": [
      "f_parallel_force_per_length",
      "f_parallel_attraction"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_parallel_force_per_length",
    "name": "Mutual Force per Unit Length Between Parallel Currents",
    "module": "parallel-currents",
    "moduleId": 7,
    "category": "Parallel Currents",
    "type": "core",
    "latex": "\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}",
    "description": "Fundamental expression for the mutual magnetic force per unit length acting between two long, straight, parallel current-carrying conductors in vacuum.",
    "variables": [
      {
        "symbol": "F / L",
        "meaning": "Force per unit length",
        "unit": "\\text{N/m}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space (4\u03c0 \u00d7 10^-7 N/A^2)",
        "unit": "\\text{N/A}^2"
      },
      {
        "symbol": "I_1, I_2",
        "meaning": "Currents in conductors",
        "unit": "\\text{A}"
      },
      {
        "symbol": "d",
        "meaning": "Perpendicular distance between wires",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Infinitely long parallel wires (or L >> d)",
      "Vacuum or air medium"
    ],
    "signConvention": "Attraction for parallel currents; repulsion for antiparallel currents.",
    "whenToUse": "Standard problem-solving formula for parallel wire arrays, definition of ampere, and neutral balance points.",
    "examInsight": "Very common numerical formula in IAT! Notice that \u03bc\u2080/(2\u03c0) = 2 \u00d7 10^-7 N/A\u00b2, so F/L = (2 \u00d7 10^-7) \u00d7 I\u2081 I\u2082 / d.",
    "relatedIds": [
      "f_parallel_attraction",
      "f_parallel_repulsion",
      "f_ampere_historical_def"
    ],
    "dimensions": "[M L^0 T^{-2} I^0]",
    "isHighYield": true
  },
  {
    "id": "f_parallel_attraction",
    "name": "Attraction of Parallel Currents (Same Direction)",
    "module": "parallel-currents",
    "moduleId": 7,
    "category": "Direction Rules",
    "type": "rule",
    "latex": "I_1 \\uparrow\\uparrow I_2 \\implies \\text{Attractive Force (toward each other)}",
    "description": "Two parallel conductors carrying steady currents in the SAME direction attract each other magnetically.",
    "variables": [
      {
        "symbol": "I_1, I_2",
        "meaning": "Parallel currents in identical direction",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Same directional flow of conventional current"
    ],
    "signConvention": "Vectors point inward toward the other wire.",
    "whenToUse": "Predict mechanical movement of parallel conductor systems.",
    "examInsight": "Counter-intuitive trap for beginners: In electrostatics, like charges REPEL; in magnetism, like currents ATTRACT! Never confuse charge polarity with current direction.",
    "relatedIds": [
      "f_parallel_repulsion",
      "f_parallel_force_per_length"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_parallel_repulsion",
    "name": "Repulsion of Antiparallel Currents (Opposite Direction)",
    "module": "parallel-currents",
    "moduleId": 7,
    "category": "Direction Rules",
    "type": "rule",
    "latex": "I_1 \\uparrow\\downarrow I_2 \\implies \\text{Repulsive Force (away from each other)}",
    "description": "Two parallel conductors carrying steady currents in OPPOSITE directions repel each other magnetically.",
    "variables": [
      {
        "symbol": "I_1, I_2",
        "meaning": "Antiparallel currents",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Opposite directional flow of current"
    ],
    "signConvention": "Vectors point outward away from the opposing wire.",
    "whenToUse": "Calculate bursting forces in high-power alternating switchboards and railgun rails.",
    "examInsight": "Opposite currents repel. When high fault currents surge through parallel busbars, repulsion forces can rip them off their mountings.",
    "relatedIds": [
      "f_parallel_attraction"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_parallel_newton_third",
    "name": "Newton's Third Law for Parallel Wires",
    "module": "parallel-currents",
    "moduleId": 7,
    "category": "Conservation Laws",
    "type": "theorem",
    "latex": "\\vec{F}_{12} = -\\vec{F}_{21} \\implies |\\vec{F}_{12}| = |\\vec{F}_{21}|",
    "description": "The magnetic forces exerted by wire 1 on wire 2 and by wire 2 on wire 1 constitute an action-reaction pair satisfying Newton's third law, even if the currents I\u2081 and I\u2082 are unequal.",
    "variables": [
      {
        "symbol": "\\vec{F}_{12}",
        "meaning": "Force exerted on wire 2 by wire 1",
        "unit": "\\text{N}"
      },
      {
        "symbol": "\\vec{F}_{21}",
        "meaning": "Force exerted on wire 1 by wire 2",
        "unit": "\\text{N}"
      }
    ],
    "validity": [
      "Parallel infinitely long wires in magnetostatics",
      "I\u2081 and I\u2082 may have completely different magnitudes (e.g. 1 A and 100 A)"
    ],
    "signConvention": "Equal in magnitude, opposite in direction.",
    "whenToUse": "Conceptual questions comparing forces between unequal currents.",
    "examInsight": "Classic IISER trap: 'Wire A carries 1 A and wire B carries 100 A. Which wire experiences the greater force?' Answer: Both experience EXACTLY THE SAME FORCE! F \u221d I_A \u00d7 I_B for both.",
    "relatedIds": [
      "f_parallel_force_w2"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_parallel_equal_currents",
    "name": "Force Between Identical Currents",
    "module": "parallel-currents",
    "moduleId": 7,
    "category": "Parallel Currents",
    "type": "equation",
    "latex": "\\frac{F}{L} = \\frac{\\mu_0 I^2}{2\\pi d} \\quad (I_1 = I_2 = I)",
    "description": "Specialized form when both conductors carry identical current I, scaling quadratically with current I\u00b2.",
    "variables": [
      {
        "symbol": "F / L",
        "meaning": "Force per unit length",
        "unit": "\\text{N/m}"
      },
      {
        "symbol": "I",
        "meaning": "Common current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "d",
        "meaning": "Separation distance",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "I\u2081 = I\u2082 = I"
    ],
    "signConvention": "Quadratic dependence on I.",
    "whenToUse": "Doubling current questions.",
    "examInsight": "If current in both wires is doubled, mutual force quadruples (4x)! If current in one wire is doubled, force doubles (2x).",
    "relatedIds": [
      "f_parallel_force_per_length"
    ],
    "dimensions": "[M L^0 T^{-2} I^0]",
    "isHighYield": false
  },
  {
    "id": "f_ampere_historical_def",
    "name": "Historical Definition of the Ampere (1948\u20132019)",
    "module": "parallel-currents",
    "moduleId": 7,
    "category": "SI Standards",
    "type": "equation",
    "latex": "I_1 = I_2 = 1\\text{ A}, \\ d = 1\\text{ m} \\implies \\frac{F}{L} = \\frac{4\\pi \\times 10^{-7} \\times 1 \\times 1}{2\\pi \\times 1} = 2 \\times 10^{-7} \\text{ N/m}",
    "description": "Historical 1948 SI definition of the ampere: the constant current that, if maintained in two straight parallel conductors of infinite length and negligible circular cross-section placed 1 meter apart in vacuum, produces between them a force equal to 2 \u00d7 10^-7 newton per meter of length.",
    "variables": [
      {
        "symbol": "2 \\times 10^{-7} \\text{ N/m}",
        "meaning": "Defining force per unit length in vacuum",
        "unit": "\\text{N/m}"
      },
      {
        "symbol": "1\\text{ A}",
        "meaning": "One ampere of electric current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "1\\text{ m}",
        "meaning": "One meter of separation",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Official SI definition prior to the 20 May 2019 revision",
      "Vacuum medium"
    ],
    "signConvention": "Benchmark historical constant.",
    "whenToUse": "Standard syllabus definition question.",
    "examInsight": "Memorize the number 2 \u00d7 10^-7 N/m! It directly connects \u03bc\u2080 = 4\u03c0 \u00d7 10^-7 N/A\u00b2 to the force between wires.",
    "relatedIds": [
      "f_parallel_force_per_length",
      "f_ampere_modern_si_2019"
    ],
    "dimensions": "[M L^0 T^{-2} I^0]",
    "isHighYield": true
  },
  {
    "id": "f_ampere_modern_si_2019",
    "name": "Modern SI Definition of the Ampere (2019 Revision)",
    "module": "parallel-currents",
    "moduleId": 7,
    "category": "SI Standards",
    "type": "rule",
    "latex": "e = 1.602\\,176\\,634 \\times 10^{-19} \\text{ C (exact)} \\implies 1\\text{ A} = 1\\text{ C/s} = \\frac{1}{e} \\approx 6.2415 \\times 10^{18} \\text{ electrons/s}",
    "description": "Effective 20 May 2019, the ampere is defined by fixing the numerical value of the elementary charge e to exactly 1.602176634 \u00d7 10^-19 coulomb (A\u00b7s). As a consequence, \u03bc\u2080 is no longer exactly 4\u03c0 \u00d7 10^-7, but experimentally determined (\u03bc\u2080 \u2248 4\u03c0 \u00d7 10^-7 N/A\u00b2 to 9 decimal places).",
    "variables": [
      {
        "symbol": "e",
        "meaning": "Elementary charge constant (exact by SI definition)",
        "unit": "\\text{C}"
      },
      {
        "symbol": "1\\text{ A}",
        "meaning": "Flow of 1 Coulomb per second",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Current official SI standard (CGPM 2019)"
    ],
    "signConvention": "Exact fundamental physical constant.",
    "whenToUse": "Modern conceptual questions on SI base unit definitions.",
    "examInsight": "Crucial modern physics awareness: Under the 2019 SI, the Ampere is defined by fixing e, NOT by the force between wires!",
    "relatedIds": [
      "f_ampere_historical_def"
    ],
    "dimensions": "[M^0 L^0 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f_parallel_superposition",
    "name": "Multi-Wire Parallel Array Superposition",
    "module": "parallel-currents",
    "moduleId": 7,
    "category": "Superposition",
    "type": "theorem",
    "latex": "\\left(\\frac{\\vec{F}}{L}\\right)_{\\text{net}} = \\sum_{k \\ne j} \\frac{\\mu_0 I_j I_k}{2\\pi d_{jk}} \\hat{u}_{jk}",
    "description": "The net magnetic force per unit length on any wire in an array of parallel conductors is the vector sum of the pairwise forces exerted by every other wire.",
    "variables": [
      {
        "symbol": "(\\vec{F}/L)_{\\text{net}}",
        "meaning": "Net vector force per unit length on wire j",
        "unit": "\\text{N/m}"
      },
      {
        "symbol": "I_j, I_k",
        "meaning": "Currents in wires j and k",
        "unit": "\\text{A}"
      },
      {
        "symbol": "d_{jk}",
        "meaning": "Distance between wires j and k",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\hat{u}_{jk}",
        "meaning": "Unit vector pointing from wire j toward wire k (if attractive)",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Linear media, parallel straight conductors"
    ],
    "signConvention": "Sum attractive and repulsive forces as vectors.",
    "whenToUse": "Equilateral triangle, square, or linear arrays of 3 or 4 parallel wires.",
    "examInsight": "Three parallel wires in a plane: Find force on middle wire by taking the difference of forces from left and right wires.",
    "relatedIds": [
      "f_parallel_force_per_length",
      "f_superposition_multiple_wires"
    ],
    "dimensions": "[M L^0 T^{-2} I^0]",
    "isHighYield": true
  },
  {
    "id": "f_magnetic_moment_vector",
    "name": "Magnetic Dipole Moment Vector of Planar Loop",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Magnetic Dipole",
    "type": "core",
    "latex": "\\vec{m} = N I \\vec{A} = N I A \\hat{n}",
    "description": "The magnetic dipole moment vector m of a planar conducting coil with N turns enclosing area A and carrying steady current I, pointing normal to the plane via the right-hand rule.",
    "variables": [
      {
        "symbol": "\\vec{m}",
        "meaning": "Magnetic dipole moment vector",
        "unit": "\\text{A}\\cdot\\text{m}^2 \\text{ or J/T}"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "A",
        "meaning": "Area enclosed by single turn",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Right-hand unit surface normal",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Planar loop of any closed shape (circular, rectangular, elliptical, triangular)",
      "Rigid coil structure"
    ],
    "signConvention": "Right-hand rule: curl fingers along current; extended thumb gives direction of vector m.",
    "whenToUse": "Calculate the magnetic moment of loops, coils, revolving electrons (Bohr magneton), and bar magnets.",
    "examInsight": "The shape of the loop does NOT matter! Only the total enclosed area A matters. A square, circle, or triangle of equal area A with same I and N has the exact same magnetic moment m.",
    "relatedIds": [
      "f_magnetic_moment_magnitude",
      "f_torque_vector"
    ],
    "dimensions": "[M^0 L^2 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f_magnetic_moment_magnitude",
    "name": "Magnetic Dipole Moment Magnitude",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Magnetic Dipole",
    "type": "equation",
    "latex": "m = N I A",
    "description": "Scalar magnitude of the magnetic dipole moment, equal to turns N times current I times enclosed area A.",
    "variables": [
      {
        "symbol": "m",
        "meaning": "Magnitude of magnetic dipole moment",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "A",
        "meaning": "Enclosed loop area",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Any planar geometry"
    ],
    "signConvention": "Positive scalar.",
    "whenToUse": "Evaluate dipole strength before computing torque or potential energy.",
    "examInsight": "Notice the dual units: A\u00b7m\u00b2 = J/T. Check: Work = m B => [J] = [m][T] => [m] = J/T.",
    "relatedIds": [
      "f_magnetic_moment_vector",
      "f_loop_area_circular",
      "f_loop_area_rectangular"
    ],
    "dimensions": "[M^0 L^2 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f_loop_area_circular",
    "name": "Circular Coil Magnetic Moment",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Magnetic Dipole",
    "type": "equation",
    "latex": "m_{\\text{circ}} = N I (\\pi R^2)",
    "description": "Magnetic moment of a circular flat coil of radius R and N turns.",
    "variables": [
      {
        "symbol": "m_{\\text{circ}}",
        "meaning": "Magnetic moment of circular coil",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "R",
        "meaning": "Radius of circular turns",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Circular geometry"
    ],
    "signConvention": "Scales quadratically with radius R\u00b2.",
    "whenToUse": "Circular coil torque and deflection problems.",
    "examInsight": "Wire of fixed length L: Bent into circle (2\u03c0R = L => A = L\u00b2/(4\u03c0)) vs square (4a = L => A = L\u00b2/16). Circle encloses larger area => larger magnetic moment for fixed wire length!",
    "relatedIds": [
      "f_magnetic_moment_magnitude",
      "f_loop_area_rectangular"
    ],
    "dimensions": "[M^0 L^2 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f_loop_area_rectangular",
    "name": "Rectangular Coil Magnetic Moment",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Magnetic Dipole",
    "type": "equation",
    "latex": "m_{\\text{rect}} = N I (a \\cdot b)",
    "description": "Magnetic moment of a rectangular coil with side lengths a and b enclosing area A = a b.",
    "variables": [
      {
        "symbol": "m_{\\text{rect}}",
        "meaning": "Magnetic moment of rectangular coil",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "a, b",
        "meaning": "Length and width of rectangle",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Rectangular flat winding"
    ],
    "signConvention": "Product of dimensions.",
    "whenToUse": "Galvanometer and DC motor armature coils.",
    "examInsight": "Rectangular coils are easiest to analyze for torque derivations because two sides experience zero torque while the other two form a mechanical couple.",
    "relatedIds": [
      "f_torque_vector"
    ],
    "dimensions": "[M^0 L^2 T^0 I^1]",
    "isHighYield": false
  },
  {
    "id": "f_torque_vector",
    "name": "Torque on a Current Loop (Vector Form)",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Torque Dynamics",
    "type": "core",
    "latex": "\\vec{\\tau} = \\vec{m} \\times \\vec{B}",
    "description": "Mechanical torque vector acting on a planar current loop with magnetic dipole moment m in a uniform external magnetic field B.",
    "variables": [
      {
        "symbol": "\\vec{\\tau}",
        "meaning": "Net mechanical torque vector",
        "unit": "\\text{N}\\cdot\\text{m}"
      },
      {
        "symbol": "\\vec{m}",
        "meaning": "Magnetic dipole moment vector",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "External magnetic field vector",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Uniform magnetic field B (so net force F_net = 0, pure couple)",
      "Rigid current loop"
    ],
    "signConvention": "Right-hand rule: fingers along m, curl toward B; thumb gives torque vector \u03c4 (rotation axis).",
    "whenToUse": "Calculate rotation tendency of current loops in motors and galvanometers.",
    "examInsight": "Direct analog to electric dipole torque: \u03c4 = p \u00d7 E. Replace electric dipole moment p with magnetic dipole moment m, and electric field E with magnetic field B!",
    "relatedIds": [
      "f_torque_magnitude",
      "f_magnetic_potential_energy"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_torque_magnitude",
    "name": "Torque Magnitude on Current Loop",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Torque Dynamics",
    "type": "equation",
    "latex": "\\tau = m B \\sin\\theta = N I A B \\sin\\theta",
    "description": "Scalar magnitude of the deflecting torque, where \u03b8 is the angle between the magnetic moment vector m (normal to loop plane) and the magnetic field B.",
    "variables": [
      {
        "symbol": "\\tau",
        "meaning": "Torque magnitude",
        "unit": "\\text{N}\\cdot\\text{m}"
      },
      {
        "symbol": "m",
        "meaning": "Magnetic moment N I A",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between normal to loop (vector m) and field B",
        "unit": "\\text{deg or rad}"
      }
    ],
    "validity": [
      "\u03b8 measured from vector m (loop normal) to B",
      "0\u00b0 \u2264 \u03b8 \u2264 180\u00b0"
    ],
    "signConvention": "Restoring or deflecting couple tending to align m with B.",
    "whenToUse": "Calculate instantaneous torque at specified orientation.",
    "examInsight": "CRITICAL ANGLE TRAP IN IAT: Be careful whether the question specifies the angle of the NORMAL to the loop (\u03b8, use sin \u03b8) or the angle of the PLANE of the loop with B (\u03b1, use cos \u03b1).",
    "relatedIds": [
      "f_torque_loop_plane_angle",
      "f_torque_max",
      "f_torque_zero"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_torque_loop_plane_angle",
    "name": "Torque in Terms of Loop Plane Angle \u03b1",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Torque Dynamics",
    "type": "equation",
    "latex": "\\tau = N I A B \\cos\\alpha \\quad (\\alpha = 90^\\circ - \\theta)",
    "description": "Torque expressed using the angle \u03b1 that the plane of the coil itself makes with the magnetic field lines.",
    "variables": [
      {
        "symbol": "\\tau",
        "meaning": "Torque magnitude",
        "unit": "\\text{N}\\cdot\\text{m}"
      },
      {
        "symbol": "\\alpha",
        "meaning": "Angle between loop plane and magnetic field lines",
        "unit": "\\text{deg or rad}"
      }
    ],
    "validity": [
      "\u03b1 is the angle of the coil plane to B"
    ],
    "signConvention": "When coil plane is parallel to B (\u03b1 = 0\u00b0), torque is maximum: \u03c4 = NIAB cos 0\u00b0 = NIAB.",
    "whenToUse": "When exam problems state: 'The plane of the coil makes an angle of 30\u00b0 with the magnetic field.'",
    "examInsight": "If plane makes 30\u00b0 with B: \u03b1 = 30\u00b0 => \u03c4 = NIAB cos 30\u00b0 = (\u221a3/2) NIAB. If you used sin 30\u00b0 = 1/2, you get the WRONG answer!",
    "relatedIds": [
      "f_torque_magnitude"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_torque_max",
    "name": "Maximum Torque Condition (Loop Plane Parallel to B)",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Torque Dynamics",
    "type": "rule",
    "latex": "\\tau_{\\max} = N I A B \\quad (\\theta = 90^\\circ \\text{ or } \\alpha = 0^\\circ)",
    "description": "The torque on a current loop is maximized when its magnetic moment is perpendicular to B (loop plane parallel to field lines B).",
    "variables": [
      {
        "symbol": "\\tau_{\\max}",
        "meaning": "Maximum possible torque",
        "unit": "\\text{N}\\cdot\\text{m}"
      },
      {
        "symbol": "N I A B",
        "meaning": "Peak torque parameter",
        "unit": "\\text{N}\\cdot\\text{m}"
      }
    ],
    "validity": [
      "\u03b8 = 90\u00b0 (normal perpendicular to B, plane parallel to B)"
    ],
    "signConvention": "Maximum rotation couple.",
    "whenToUse": "Radial field design in galvanometers and peak torque sizing in electric motors.",
    "examInsight": "In a radial magnetic field (galvanometer), \u03b8 is kept at 90\u00b0 for ALL deflections, ensuring torque is always at its maximum value \u03c4 = NIAB.",
    "relatedIds": [
      "f_torque_magnitude",
      "f_galv_deflecting_torque"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_torque_zero",
    "name": "Zero Torque Equilibrium Orientations",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Equilibrium",
    "type": "rule",
    "latex": "\\tau = 0 \\quad (\\theta = 0^\\circ \\text{ or } \\theta = 180^\\circ)",
    "description": "Torque vanishes when the magnetic moment m is collinear with B (loop plane perpendicular to magnetic field lines).",
    "variables": [
      {
        "symbol": "\\tau",
        "meaning": "Torque (zero)",
        "unit": "\\text{N}\\cdot\\text{m}"
      },
      {
        "symbol": "\\theta",
        "meaning": "0\u00b0 (aligned) or 180\u00b0 (opposed)",
        "unit": "\\text{deg}"
      }
    ],
    "validity": [
      "sin(0\u00b0) = sin(180\u00b0) = 0"
    ],
    "signConvention": "No rotational tendency.",
    "whenToUse": "Identifying rotational equilibrium positions.",
    "examInsight": "At \u03b8 = 0\u00b0, it is in STABLE equilibrium. At \u03b8 = 180\u00b0, it is in UNSTABLE equilibrium. Both have zero torque!",
    "relatedIds": [
      "f_dipole_stable_equilibrium",
      "f_dipole_unstable_equilibrium"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_uniform_field_net_force_zero",
    "name": "Zero Net Force in Uniform Field",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Equilibrium",
    "type": "theorem",
    "latex": "\\vec{F}_{\\text{net}} = \\oint I(d\\vec{l} \\times \\vec{B}) = 0 \\quad (\\vec{B} = \\text{uniform})",
    "description": "In a uniform magnetic field, any closed current loop experiences zero net translational force regardless of its orientation or shape, experiencing only a pure couple (torque).",
    "variables": [
      {
        "symbol": "\\vec{F}_{\\text{net}}",
        "meaning": "Net translational force",
        "unit": "\\text{N}"
      }
    ],
    "validity": [
      "Uniform magnetic field",
      "Closed loop"
    ],
    "signConvention": "Pure torque, zero linear acceleration.",
    "whenToUse": "Force vs torque questions on current loops.",
    "examInsight": "In a uniform B: F_net = 0, \u03c4 can be non-zero. In a NON-UNIFORM B: both F_net \u2260 0 and \u03c4 \u2260 0! Extremely common comparison in IISER IAT.",
    "relatedIds": [
      "f_torque_vector",
      "f_closed_loop_net_force"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_magnetic_potential_energy",
    "name": "Magnetic Potential Energy of a Dipole",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Potential Energy",
    "type": "core",
    "latex": "U = -\\vec{m} \\cdot \\vec{B} = -m B \\cos\\theta",
    "description": "Orientational potential energy of a magnetic dipole m in an external magnetic field B, choosing the zero reference state at \u03b8 = 90\u00b0 (m \u22a5 B).",
    "variables": [
      {
        "symbol": "U",
        "meaning": "Magnetic potential energy",
        "unit": "\\text{J (Joules)}"
      },
      {
        "symbol": "m",
        "meaning": "Dipole moment N I A",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between m and B",
        "unit": "\\text{deg or rad}"
      }
    ],
    "validity": [
      "Rigid magnetic dipole",
      "Zero reference conventionally chosen at \u03b8 = 90\u00b0 (cos 90\u00b0 = 0 => U = 0)"
    ],
    "signConvention": "Negative when aligned (cos \u03b8 > 0), positive when opposed (cos \u03b8 < 0).",
    "whenToUse": "Calculate work required to rotate a dipole, potential wells, and equilibrium stability.",
    "examInsight": "Analogous to electric dipole potential energy U = -p \u00b7 E. The minus sign is fundamental: potential energy is minimized when m aligns with B.",
    "relatedIds": [
      "f_dipole_stable_equilibrium",
      "f_dipole_unstable_equilibrium",
      "f_work_done_external_dipole"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_dipole_stable_equilibrium",
    "name": "Stable Equilibrium Orientation (\u03b8 = 0\u00b0)",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Equilibrium",
    "type": "rule",
    "latex": "\\theta = 0^\\circ \\implies \\vec{m} \\uparrow\\uparrow \\vec{B}, \\quad \\tau = 0, \\quad U_{\\min} = -m B, \\quad \\frac{d^2 U}{d\\theta^2} = +m B > 0",
    "description": "When the magnetic moment m is parallel to B (\u03b8 = 0\u00b0), torque is zero, potential energy is at its global minimum (-mB), and the system is in stable equilibrium.",
    "variables": [
      {
        "symbol": "U_{\\min}",
        "meaning": "Minimum potential energy -m B",
        "unit": "\\text{J}"
      },
      {
        "symbol": "\\tau",
        "meaning": "Torque (zero)",
        "unit": "\\text{N}\\cdot\\text{m}"
      }
    ],
    "validity": [
      "\u03b8 = 0\u00b0",
      "Restoring torque d\u03c4/d\u03b8 < 0 opposes small angular perturbations"
    ],
    "signConvention": "Compass needle alignment with ambient field.",
    "whenToUse": "Compass needles, magnetic alignment, and resting orientation of coils.",
    "examInsight": "Small perturbations around \u03b8 = 0\u00b0 result in simple harmonic angular oscillations with torque \u03c4 \u2248 -mB \u03b8.",
    "relatedIds": [
      "f_magnetic_potential_energy",
      "f_dipole_oscillation_period"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_dipole_unstable_equilibrium",
    "name": "Unstable Equilibrium Orientation (\u03b8 = 180\u00b0)",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Equilibrium",
    "type": "rule",
    "latex": "\\theta = 180^\\circ \\implies \\vec{m} \\uparrow\\downarrow \\vec{B}, \\quad \\tau = 0, \\quad U_{\\max} = +m B, \\quad \\frac{d^2 U}{d\\theta^2} = -m B < 0",
    "description": "When the magnetic moment m is antiparallel to B (\u03b8 = 180\u00b0), torque is zero, potential energy is at its global maximum (+mB), and any infinitesimal displacement causes the dipole to flip.",
    "variables": [
      {
        "symbol": "U_{\\max}",
        "meaning": "Maximum potential energy +m B",
        "unit": "\\text{J}"
      },
      {
        "symbol": "\\tau",
        "meaning": "Torque (zero)",
        "unit": "\\text{N}\\cdot\\text{m}"
      }
    ],
    "validity": [
      "\u03b8 = 180\u00b0"
    ],
    "signConvention": "Unstable saddle/peak.",
    "whenToUse": "Analyze flipping work and unstable magnetic states.",
    "examInsight": "Work required to rotate dipole from stable (\u03b8 = 0\u00b0) to unstable (\u03b8 = 180\u00b0) equilibrium: W = U(180\u00b0) - U(0\u00b0) = (+mB) - (-mB) = 2 m B!",
    "relatedIds": [
      "f_dipole_stable_equilibrium",
      "f_work_done_external_dipole"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_work_done_external_dipole",
    "name": "Work Required to Rotate a Magnetic Dipole",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Work & Energy",
    "type": "equation",
    "latex": "W_{\\text{ext}} = \\Delta U = U(\\theta_2) - U(\\theta_1) = m B (\\cos\\theta_1 - \\cos\\theta_2)",
    "description": "External mechanical work required to quasi-statically rotate a magnetic dipole from initial angle \u03b8\u2081 to final angle \u03b8\u2082 in a uniform magnetic field.",
    "variables": [
      {
        "symbol": "W_{\\text{ext}}",
        "meaning": "External work required",
        "unit": "\\text{J}"
      },
      {
        "symbol": "m",
        "meaning": "Magnetic dipole moment",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\theta_1, \\theta_2",
        "meaning": "Initial and final orientation angles",
        "unit": "\\text{deg or rad}"
      }
    ],
    "validity": [
      "Quasi-static rotation (zero change in kinetic energy)",
      "Uniform B"
    ],
    "signConvention": "Positive when doing work against the field.",
    "whenToUse": "Standard rotation work problems.",
    "examInsight": "From stable alignment (\u03b8\u2081 = 0\u00b0) to perpendicular (\u03b8\u2082 = 90\u00b0): W = mB(cos 0\u00b0 - cos 90\u00b0) = mB. From 0\u00b0 to 180\u00b0: W = 2 mB. High-yield numericals!",
    "relatedIds": [
      "f_magnetic_potential_energy"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_dipole_oscillation_period",
    "name": "Oscillation Period of a Magnetic Dipole",
    "module": "torque-loop",
    "moduleId": 8,
    "category": "Oscillations",
    "type": "equation",
    "latex": "T = 2\\pi \\sqrt{\\frac{\\mathcal{I}}{m B}} \\implies f = \\frac{1}{2\\pi}\\sqrt{\\frac{m B}{\\mathcal{I}}}",
    "description": "Time period of small-angle angular harmonic oscillations of a magnetic dipole (such as a compass needle or suspended coil) of moment of inertia \ud835\udcd8 vibrating in magnetic field B.",
    "variables": [
      {
        "symbol": "T",
        "meaning": "Time period of angular oscillation",
        "unit": "\\text{s}"
      },
      {
        "symbol": "\\mathcal{I}",
        "meaning": "Rotational moment of inertia about pivot axis",
        "unit": "\\text{kg}\\cdot\\text{m}^2"
      },
      {
        "symbol": "m",
        "meaning": "Magnetic dipole moment",
        "unit": "\\text{A}\\cdot\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "External magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Small angular amplitude sin \u03b8 \u2248 \u03b8 (in radians)",
      "Undamped angular SHM"
    ],
    "signConvention": "Period is positive.",
    "whenToUse": "Vibration magnetometer experiments measuring magnetic fields or dipole moments.",
    "examInsight": "Squaring both sides: T\u00b2 = 4\u03c0\u00b2 \ud835\udcd8 / (m B) => B = 4\u03c0\u00b2 \ud835\udcd8 / (m T\u00b2). Standard lab method to measure horizontal component of Earth's magnetic field B_H.",
    "relatedIds": [
      "f_dipole_stable_equilibrium"
    ],
    "dimensions": "[M^0 L^0 T^1]",
    "isHighYield": true
  },
  {
    "id": "f_galv_deflecting_torque",
    "name": "Galvanometer Deflecting Torque",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Galvanometer Principle",
    "type": "core",
    "latex": "\\tau_d = N I A B \\sin\\theta = N I A B \\quad (\\text{since } \\theta \\equiv 90^\\circ \\text{ in radial field})",
    "description": "Electromagnetic deflecting torque acting on the suspended coil of a moving coil galvanometer, maintained at constant peak value NIAB due to the radial pole piece geometry.",
    "variables": [
      {
        "symbol": "\\tau_d",
        "meaning": "Deflecting magnetic torque",
        "unit": "\\text{N}\\cdot\\text{m}"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns in coil",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "I",
        "meaning": "Current passing through galvanometer coil",
        "unit": "\\text{A}"
      },
      {
        "symbol": "A",
        "meaning": "Area of the rectangular coil",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field strength in cylindrical gap",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Radial magnetic field produced by concave poles and cylindrical soft iron core",
      "Plane of coil always parallel to field lines (\u03b8 = 90\u00b0 between normal and B)"
    ],
    "signConvention": "Tends to rotate coil away from zero rest position.",
    "whenToUse": "Fundamental torque balance in moving coil instruments.",
    "examInsight": "Why are pole pieces made cylindrical (concave) and a soft iron core inserted? To make the magnetic field RADIAL! This ensures sin \u03b8 = 1 everywhere, making the scale strictly LINEAR.",
    "relatedIds": [
      "f_galv_radial_field_purpose",
      "f_galv_equilibrium"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_galv_radial_field_purpose",
    "name": "Radial Field Function & Mechanism",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Galvanometer Design",
    "type": "rule",
    "latex": "\\vec{B} \\parallel \\text{Coil Plane} \\implies \\theta = 90^\\circ \\implies \\sin\\theta = 1 \\implies \\tau_d \\propto I",
    "description": "In a radial magnetic field, the magnetic field lines always lie within the plane of the coil regardless of its deflection angle, keeping deflecting torque directly proportional to current I.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "Angle between loop normal and field B (held at 90\u00b0)",
        "unit": "\\text{deg}"
      }
    ],
    "validity": [
      "Concave magnetic pole pieces + soft iron cylindrical core"
    ],
    "signConvention": "Scale is uniformly linear.",
    "whenToUse": "Explaining the difference between uniform and radial field galvanometers.",
    "examInsight": "If the field were uniform (flat pole pieces), \u03c4_d = NIAB cos \u03c6, leading to a non-linear scale where deflection depends on cos \u03c6. Radial field completely eliminates this cosine dependence!",
    "relatedIds": [
      "f_galv_deflecting_torque",
      "f_galv_equilibrium"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_galv_restoring_torque",
    "name": "Restoring Torsional Torque of Suspension Spring",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Torsional Mechanics",
    "type": "equation",
    "latex": "\\tau_r = k_t \\phi",
    "description": "Mechanical restoring torque produced by the twisted phosphor-bronze hairspring or suspension strip, proportional to angular deflection \u03c6.",
    "variables": [
      {
        "symbol": "\\tau_r",
        "meaning": "Restoring mechanical torque",
        "unit": "\\text{N}\\cdot\\text{m}"
      },
      {
        "symbol": "k_t",
        "meaning": "Torsional spring constant (restoring torque per unit twist)",
        "unit": "\\text{N}\\cdot\\text{m/rad}"
      },
      {
        "symbol": "\\phi",
        "meaning": "Angular twist/deflection of the coil pointer",
        "unit": "\\text{rad or div}"
      }
    ],
    "validity": [
      "Elastic limit of phosphor-bronze strip not exceeded (Hooke's torsional law)"
    ],
    "signConvention": "Opposes deflecting torque, bringing pointer back to zero when current stops.",
    "whenToUse": "Spring sizing and restoring torque balance.",
    "examInsight": "Phosphor-bronze is chosen because it has a very low torsional constant k_t (high sensitivity) and high tensile strength with negligible elastic after-effect.",
    "relatedIds": [
      "f_galv_equilibrium",
      "f_galv_current_sensitivity"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_galv_equilibrium",
    "name": "Galvanometer Torque Equilibrium & Linear Deflection",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Equilibrium",
    "type": "core",
    "latex": "\\tau_d = \\tau_r \\implies N I A B = k_t \\phi \\implies \\phi = \\left(\\frac{N A B}{k_t}\\right) I",
    "description": "At equilibrium, deflecting torque equals restoring torque, producing an angular deflection \u03c6 strictly proportional to the applied current I.",
    "variables": [
      {
        "symbol": "\\phi",
        "meaning": "Equilibrium angular deflection",
        "unit": "\\text{rad or scale divisions}"
      },
      {
        "symbol": "N",
        "meaning": "Turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "A",
        "meaning": "Coil area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "Radial field strength",
        "unit": "\\text{T}"
      },
      {
        "symbol": "k_t",
        "meaning": "Torsion constant of suspension",
        "unit": "\\text{N}\\cdot\\text{m/rad}"
      },
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Static equilibrium condition",
      "Radial magnetic field"
    ],
    "signConvention": "Deflection \u03c6 is linear with current: \u03c6 \u221d I.",
    "whenToUse": "Calculating coil deflection, calibration factor, and scale division readings.",
    "examInsight": "Since \u03c6 \u221d I, the galvanometer scale is linearly spaced (equal increments of current produce equal angular deflections).",
    "relatedIds": [
      "f_galv_deflecting_torque",
      "f_galv_current_sensitivity"
    ],
    "dimensions": "[M^0 L^0 T^0]",
    "isHighYield": true
  },
  {
    "id": "f_galv_current_from_angle",
    "name": "Current Determination from Deflection (Galvanometer Constant)",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Galvanometer Metric",
    "type": "equation",
    "latex": "I = \\left(\\frac{k_t}{N A B}\\right) \\phi = G \\phi",
    "description": "Calculates current I from observed deflection \u03c6, where G = k_t / (NAB) is the reduction factor or galvanometer constant.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Current to be measured",
        "unit": "\\text{A}"
      },
      {
        "symbol": "G = k_t / (N A B)",
        "meaning": "Galvanometer constant",
        "unit": "\\text{A/rad or A/div}"
      },
      {
        "symbol": "\\phi",
        "meaning": "Deflection angle",
        "unit": "\\text{rad}"
      }
    ],
    "validity": [
      "Linear radial field instrument"
    ],
    "signConvention": "Linear mapping.",
    "whenToUse": "Translating scale divisions into amperes.",
    "examInsight": "The reduction factor G is the exact reciprocal of current sensitivity: G = 1 / S_I.",
    "relatedIds": [
      "f_galv_equilibrium",
      "f_galv_figure_of_merit"
    ],
    "dimensions": "[M^0 L^0 T^0 I^1]",
    "isHighYield": false
  },
  {
    "id": "f_galv_current_sensitivity",
    "name": "Current Sensitivity of Galvanometer",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Sensitivity",
    "type": "core",
    "latex": "S_I = \\frac{\\phi}{I} = \\frac{N A B}{k_t}",
    "description": "Angular deflection produced per unit electric current flowing through the galvanometer coil.",
    "variables": [
      {
        "symbol": "S_I",
        "meaning": "Current sensitivity",
        "unit": "\\text{rad/A or div/A}"
      },
      {
        "symbol": "N",
        "meaning": "Number of turns",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "A",
        "meaning": "Coil area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "B",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "k_t",
        "meaning": "Torsion constant",
        "unit": "\\text{N}\\cdot\\text{m/rad}"
      }
    ],
    "validity": [
      "Moving coil galvanometer in linear radial field"
    ],
    "signConvention": "Higher S_I means a smaller current produces a noticeable deflection.",
    "whenToUse": "Compare instrument responsiveness and evaluate modifications to increase sensitivity.",
    "examInsight": "To increase S_I: Increase N, increase A, increase B, or DECREASE k_t (use thin phosphor-bronze suspension).",
    "relatedIds": [
      "f_galv_voltage_sensitivity",
      "f_galv_figure_of_merit"
    ],
    "dimensions": "[M^0 L^0 T^0 I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "f_galv_voltage_sensitivity",
    "name": "Voltage Sensitivity of Galvanometer",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Sensitivity",
    "type": "core",
    "latex": "S_V = \\frac{\\phi}{V} = \\frac{\\phi}{I R_g} = \\frac{S_I}{R_g} = \\frac{N A B}{k_t R_g}",
    "description": "Angular deflection produced per unit voltage applied across the galvanometer terminals, where R_g is the coil resistance.",
    "variables": [
      {
        "symbol": "S_V",
        "meaning": "Voltage sensitivity",
        "unit": "\\text{rad/V or div/V}"
      },
      {
        "symbol": "S_I",
        "meaning": "Current sensitivity",
        "unit": "\\text{rad/A}"
      },
      {
        "symbol": "R_g",
        "meaning": "Internal resistance of galvanometer coil",
        "unit": "\\Omega"
      },
      {
        "symbol": "V",
        "meaning": "Voltage across coil",
        "unit": "\\text{V}"
      }
    ],
    "validity": [
      "Ohm's law applies across coil V = I R_g"
    ],
    "signConvention": "Deflection per volt.",
    "whenToUse": "Calculate voltmeter sensitivity.",
    "examInsight": "TOP IISER CONCEPTUAL TRAP: 'Does increasing current sensitivity necessarily increase voltage sensitivity?' NO! If you double N, current sensitivity S_I doubles; however, wire length doubles, so R_g also doubles! Thus S_V = S_I / R_g remains UNCHANGED!",
    "relatedIds": [
      "f_galv_current_sensitivity",
      "f_galv_voltmeter_multiplier"
    ],
    "dimensions": "[M^{-1} L^{-2} T^3 I^1]",
    "isHighYield": true
  },
  {
    "id": "f_galv_figure_of_merit",
    "name": "Figure of Merit of Galvanometer",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Galvanometer Metric",
    "type": "equation",
    "latex": "K_g = \\frac{I}{\\phi} = \\frac{1}{S_I} = \\frac{k_t}{N A B}",
    "description": "The current required to produce a deflection of one unit scale division; the exact reciprocal of current sensitivity.",
    "variables": [
      {
        "symbol": "K_g",
        "meaning": "Figure of merit",
        "unit": "\\text{A/division}"
      },
      {
        "symbol": "S_I",
        "meaning": "Current sensitivity",
        "unit": "\\text{div/A}"
      }
    ],
    "validity": [
      "Calibrated scale divisions"
    ],
    "signConvention": "A more sensitive galvanometer has a SMALLER figure of merit.",
    "whenToUse": "Finding full-scale deflection current I_g = K_g \u00d7 total_scale_divisions.",
    "examInsight": "If a galvanometer has 30 divisions and K_g = 20 \u03bcA/div, full scale current is I_g = 30 \u00d7 20 \u03bcA = 600 \u03bcA = 0.6 mA.",
    "relatedIds": [
      "f_galv_current_sensitivity"
    ],
    "dimensions": "[M^0 L^0 T^0 I^1]",
    "isHighYield": true
  },
  {
    "id": "f_galv_full_scale_current",
    "name": "Full-Scale Deflection Current I_g",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Galvanometer Metric",
    "type": "equation",
    "latex": "I_g = K_g \\cdot \\theta_{\\max} = \\frac{\\theta_{\\max}}{S_I}",
    "description": "Maximum safe current that causes the galvanometer needle to deflect to its maximum full-scale limit \u03b8_max.",
    "variables": [
      {
        "symbol": "I_g",
        "meaning": "Full-scale galvanometer current",
        "unit": "\\text{A or mA or }\\mu\\text{A}"
      },
      {
        "symbol": "K_g",
        "meaning": "Figure of merit",
        "unit": "\\text{A/div}"
      },
      {
        "symbol": "\\theta_{\\max}",
        "meaning": "Total number of scale divisions",
        "unit": "\\text{divisions}"
      }
    ],
    "validity": [
      "Safe operating limit of galvanometer coil"
    ],
    "signConvention": "Positive scalar.",
    "whenToUse": "Starting parameter for designing ammeter shunts and voltmeter series resistors.",
    "examInsight": "Always identify I_g first when converting a galvanometer: typically a small fraction of a milliampere (e.g. 1 mA to 10 mA).",
    "relatedIds": [
      "f_galv_ammeter_shunt",
      "f_galv_voltmeter_multiplier"
    ],
    "dimensions": "[M^0 L^0 T^0 I^1]",
    "isHighYield": false
  },
  {
    "id": "f_galv_ammeter_shunt",
    "name": "Ammeter Conversion (Shunt Resistor)",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Instrument Conversion",
    "type": "core",
    "latex": "S = \\frac{I_g R_g}{I - I_g}",
    "description": "Required low resistance S connected in parallel (shunt) with the galvanometer to convert it into an ammeter reading total current I.",
    "variables": [
      {
        "symbol": "S",
        "meaning": "Parallel shunt resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "I_g",
        "meaning": "Full-scale galvanometer current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R_g",
        "meaning": "Galvanometer internal coil resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "I",
        "meaning": "Desired maximum full-scale ammeter current (I > I_g)",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Parallel voltage equality V_shunt = V_galv => S(I - I_g) = I_g R_g",
      "I > I_g (ammeter range must be larger than galvanometer rating)"
    ],
    "signConvention": "Connected in PARALLEL with coil.",
    "whenToUse": "Design ammeters measuring high currents (0.1 A to 100 A) from microammeters.",
    "examInsight": "Derivation is simply parallel Ohm's law: (I - I_g) S = I_g R_g. Most of the current (I - I_g) bypasses the delicate coil through the shunt S.",
    "relatedIds": [
      "f_galv_ammeter_effective_r",
      "f_galv_voltmeter_multiplier"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_galv_ammeter_effective_r",
    "name": "Effective Resistance of an Ammeter",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Instrument Conversion",
    "type": "equation",
    "latex": "R_A = \\frac{R_g S}{R_g + S} < S \\ll R_g",
    "description": "Equivalent total resistance of the ammeter formed by the parallel combination of the coil resistance R_g and shunt resistance S.",
    "variables": [
      {
        "symbol": "R_A",
        "meaning": "Total effective ammeter resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_g",
        "meaning": "Galvanometer resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "S",
        "meaning": "Shunt resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Parallel resistor formula"
    ],
    "signConvention": "Always strictly smaller than the smallest branch resistance (R_A < S).",
    "whenToUse": "Calculate the insertion resistance and loading error introduced when an ammeter is placed in a circuit.",
    "examInsight": "Because S is very small (often 0.01 to 0.2 \u03a9), R_A is extremely small, ensuring minimal voltage drop across the ammeter.",
    "relatedIds": [
      "f_galv_ammeter_shunt",
      "f_galv_ammeter_ideal"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_galv_ammeter_ideal",
    "name": "Ideal Ammeter Zero Resistance Limit",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Instrument Conversion",
    "type": "rule",
    "latex": "R_{A,\\text{ideal}} = 0 \\implies V_A = I R_A = 0",
    "description": "An ideal ammeter has zero internal resistance and causes zero voltage drop when inserted in series into any circuit branch.",
    "variables": [
      {
        "symbol": "R_{A,\\text{ideal}}",
        "meaning": "Ideal ammeter resistance (zero)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Theoretical ideal instrument limit"
    ],
    "signConvention": "Connected strictly in SERIES with the circuit component being measured.",
    "whenToUse": "Circuit analysis assumptions for ideal meters.",
    "examInsight": "Never connect an ammeter in parallel across a voltage source! Because its resistance is nearly zero, it creates a catastrophic short circuit.",
    "relatedIds": [
      "f_galv_ammeter_effective_r",
      "f_galv_voltmeter_ideal"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-2}]",
    "isHighYield": false
  },
  {
    "id": "f_galv_voltmeter_multiplier",
    "name": "Voltmeter Conversion (Series Multiplier Resistor)",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Instrument Conversion",
    "type": "core",
    "latex": "R_s = \\frac{V}{I_g} - R_g",
    "description": "Required high resistance R_s connected in series (multiplier) with the galvanometer to convert it into a voltmeter measuring total voltage V.",
    "variables": [
      {
        "symbol": "R_s",
        "meaning": "Series multiplier resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "V",
        "meaning": "Desired maximum full-scale voltage range",
        "unit": "\\text{V}"
      },
      {
        "symbol": "I_g",
        "meaning": "Full-scale galvanometer current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "R_g",
        "meaning": "Galvanometer internal resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Series Ohm's law V = I_g (R_g + R_s)",
      "V > I_g R_g (voltage range must exceed native galvanometer voltage drop)"
    ],
    "signConvention": "Connected in SERIES with coil.",
    "whenToUse": "Design voltmeters for high voltages (1 V to 1000 V) using microammeters.",
    "examInsight": "Derivation: Total voltage V divides across coil and multiplier: V = V_g + V_s = I_g R_g + I_g R_s => R_s = V/I_g - R_g. Straightforward and clean!",
    "relatedIds": [
      "f_galv_voltmeter_effective_r",
      "f_galv_ammeter_shunt"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_galv_voltmeter_effective_r",
    "name": "Effective Resistance of a Voltmeter",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Instrument Conversion",
    "type": "equation",
    "latex": "R_V = R_g + R_s \\gg R_g",
    "description": "Total equivalent resistance of a voltmeter, equal to the sum of the coil resistance R_g and series multiplier R_s.",
    "variables": [
      {
        "symbol": "R_V",
        "meaning": "Total voltmeter resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_g",
        "meaning": "Galvanometer resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_s",
        "meaning": "Series resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Series circuit"
    ],
    "signConvention": "Large resistance (typically k\u03a9 to M\u03a9).",
    "whenToUse": "Evaluate circuit loading error when connecting a voltmeter in parallel across a high-resistance component.",
    "examInsight": "Because R_V is very large, it draws minimal current from the circuit branch being measured: I_draw = V / R_V \u2248 0.",
    "relatedIds": [
      "f_galv_voltmeter_multiplier",
      "f_galv_voltmeter_ideal"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "f_galv_voltmeter_ideal",
    "name": "Ideal Voltmeter Infinite Resistance Limit",
    "module": "galvanometer",
    "moduleId": 9,
    "category": "Instrument Conversion",
    "type": "rule",
    "latex": "R_{V,\\text{ideal}} \\to \\infty \\implies I_{\\text{drawn}} = \\frac{V}{R_V} \\to 0",
    "description": "An ideal voltmeter has infinite internal resistance and draws strictly zero current from the circuit when connected in parallel across any component.",
    "variables": [
      {
        "symbol": "R_{V,\\text{ideal}}",
        "meaning": "Ideal voltmeter resistance (infinite)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Ideal instrument limit"
    ],
    "signConvention": "Connected strictly in PARALLEL across the two points whose potential difference is to be measured.",
    "whenToUse": "Theoretical circuit modeling.",
    "examInsight": "Summary table for meters: Ammeter has LOW resistance and is placed in SERIES; Voltmeter has HIGH resistance and is placed in PARALLEL.",
    "relatedIds": [
      "f_galv_ammeter_ideal",
      "f_galv_voltmeter_effective_r"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-2}]",
    "isHighYield": true
  }
];

export const TABLE_01_MAGNETIC_FORCE: Table01_MagneticForceItem[] = [
  {
    "quantity": "Lorentz Magnetic Force on Point Charge",
    "expression": "\\vec{F}_B = q(\\vec{v} \\times \\vec{B})",
    "conditions": "Moving point charge, nonrelativistic or relativistic v",
    "siUnit": "\\text{N}",
    "keyRule": "Perpendicular to both v and B; q sign reverses direction"
  },
  {
    "quantity": "Magnetic Force Magnitude",
    "expression": "F_B = |q| v B \\sin\\theta",
    "conditions": "Angle \u03b8 between v and B",
    "siUnit": "\\text{N}",
    "keyRule": "Max at \u03b8 = 90\u00b0; zero at \u03b8 = 0\u00b0 or 180\u00b0"
  },
  {
    "quantity": "Force on Straight Current Wire",
    "expression": "\\vec{F} = I(\\vec{L} \\times \\vec{B})",
    "conditions": "Straight conductor in uniform magnetic field",
    "siUnit": "\\text{N}",
    "keyRule": "Vector L along conventional current"
  },
  {
    "quantity": "Wire Force Magnitude",
    "expression": "F = I L B \\sin\\theta",
    "conditions": "Angle \u03b8 between wire axis and B",
    "siUnit": "\\text{N}",
    "keyRule": "F_max = ILB (\u03b8 = 90\u00b0); F = 0 when parallel to B"
  },
  {
    "quantity": "Mechanical Work Done by B",
    "expression": "W_B = \\int (\\vec{F}_B \\cdot \\vec{v})\\,dt = 0",
    "conditions": "Pure static magnetic field on point charge",
    "siUnit": "\\text{J}",
    "keyRule": "Magnetic force does ZERO work; speed and KE are invariant"
  },
  {
    "quantity": "Arbitrarily Shaped Wire in Uniform B",
    "expression": "\\vec{F} = I(\\vec{L}_{\\text{net}} \\times \\vec{B})",
    "conditions": "Uniform B over entire wire path",
    "siUnit": "\\text{N}",
    "keyRule": "Depends only on endpoint displacement vector L_net"
  }
];

export const TABLE_02_CHARGED_PARTICLE_MOTION: Table02_ChargedParticleMotionItem[] = [
  {
    "parameter": "Circular Orbit Gyroradius",
    "formula": "r = \\frac{m v_\\perp}{|q|B} = \\frac{p_\\perp}{|q|B}",
    "dependence": "r \\propto p_\\perp / (|q|B)",
    "siUnit": "\\text{m}",
    "physicalSignificance": "Centripetal acceleration balance mv_\u22a5\u00b2/r = |q|v_\u22a5B"
  },
  {
    "parameter": "Radius from Kinetic Energy",
    "formula": "r = \\frac{\\sqrt{2mK}}{|q|B}",
    "dependence": "r \\propto \\sqrt{mK} / |q|",
    "siUnit": "\\text{m}",
    "physicalSignificance": "For equal KE, r \u221d \u221am / q (p vs \u03b1 ratio is 1)"
  },
  {
    "parameter": "Cyclotron Angular Frequency",
    "formula": "\\omega_c = \\frac{|q|B}{m}",
    "dependence": "Independent of speed v and radius r",
    "siUnit": "\\text{rad/s}",
    "physicalSignificance": "Isochronous orbit in classical nonrelativistic regime"
  },
  {
    "parameter": "Cyclotron Period",
    "formula": "T_c = \\frac{2\\pi m}{|q|B}",
    "dependence": "Independent of energy and radius",
    "siUnit": "\\text{s}",
    "physicalSignificance": "Time for one full 360\u00b0 circular revolution"
  },
  {
    "parameter": "Helical Pitch",
    "formula": "h = v_\\parallel T_c = \\frac{2\\pi m v\\cos\\theta}{|q|B}",
    "dependence": "h \\propto v \\cos\\theta",
    "siUnit": "\\text{m}",
    "physicalSignificance": "Axial distance traversed during one full revolution"
  },
  {
    "parameter": "Wien Velocity Filter",
    "formula": "v = \\frac{E}{B}",
    "dependence": "Independent of charge q and mass m",
    "siUnit": "\\text{m/s}",
    "physicalSignificance": "Electric and magnetic Lorentz forces balance to zero"
  }
];

export const TABLE_03_BIOT_SAVART: Table03_BiotSavartItem[] = [
  {
    "geometry": "Differential Current Element",
    "formula": "d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l}\\times\\hat{r})}{r^2}",
    "fieldDecay": "1/r^2 \\text{ (inverse square)}",
    "directionRule": "\\text{Right-hand cross product } d\\vec{l} \\times \\hat{r}",
    "specialCase": "Zero field on axis collinear with dl (\u03b8 = 0\u00b0, 180\u00b0)"
  },
  {
    "geometry": "Finite Straight Wire",
    "formula": "B = \\frac{\\mu_0 I}{4\\pi a}(\\sin\\theta_1 + \\sin\\theta_2)",
    "fieldDecay": "\\text{Variable}",
    "directionRule": "Right-hand grip around wire",
    "specialCase": "Polygon centers (square, hexagon, triangle)"
  },
  {
    "geometry": "Infinitely Long Straight Wire",
    "formula": "B = \\frac{\\mu_0 I}{2\\pi a}",
    "fieldDecay": "1/a \\text{ (inverse linear)}",
    "directionRule": "Concentric azimuthal circles",
    "specialCase": "Subtended angles \u03b8\u2081 = \u03b8\u2082 = 90\u00b0"
  },
  {
    "geometry": "Semi-Infinite Straight Wire",
    "formula": "B = \\frac{\\mu_0 I}{4\\pi a}",
    "fieldDecay": "1/a",
    "directionRule": "Right-hand grip around wire",
    "specialCase": "Field exactly opposite end (\u03b8\u2081 = 90\u00b0, \u03b8\u2082 = 0\u00b0)"
  },
  {
    "geometry": "Circular Arc of Angle \u03b1",
    "formula": "B = \\frac{\\mu_0 I}{4\\pi R}\\alpha = \\left(\\frac{\\alpha}{2\\pi}\\right)\\frac{\\mu_0 I}{2R}",
    "fieldDecay": "1/R",
    "directionRule": "Curled fingers along current, thumb along B",
    "specialCase": "Semicircle (\u03b1 = \u03c0 => \u03bc\u2080I/(4R)), Quadrant (\u03b1 = \u03c0/2)"
  }
];

export const TABLE_04_CIRCULAR_LOOP: Table04_CircularLoopItem[] = [
  {
    "position": "General Axial Point (x)",
    "expression": "B(x) = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}",
    "ratioToCenter": "(1 + x^2/R^2)^{-3/2}",
    "direction": "Purely axial (+\u00ee or -\u00ee)",
    "limitForm": "\\text{General exact formulation}"
  },
  {
    "position": "Center of Coil (x = 0)",
    "expression": "B_0 = \\frac{\\mu_0 N I}{2R}",
    "ratioToCenter": "1.000 (100%)",
    "direction": "Normal to plane via right hand",
    "limitForm": "Peak maximum on axis"
  },
  {
    "position": "Distance Equal to Radius (x = R)",
    "expression": "B(R) = \\frac{\\mu_0 N I}{2^{5/2} R} = \\frac{B_0}{2\\sqrt{2}}",
    "ratioToCenter": "\\approx 0.3536 \\text{ (35.4%)}",
    "direction": "Axial",
    "limitForm": "Inflection region of Helmholtz coil"
  },
  {
    "position": "Far-Axis Point (x >> R)",
    "expression": "B(x) \\approx \\frac{\\mu_0 N I R^2}{2x^3} = \\frac{\\mu_0}{4\\pi}\\frac{2m}{x^3}",
    "ratioToCenter": "\\propto 1/x^3",
    "direction": "Parallel to dipole moment m",
    "limitForm": "Pure magnetic dipole field"
  },
  {
    "position": "Helmholtz Midpoint (x = R/2, 2 coils)",
    "expression": "B_{\\text{mid}} = \\left(\\frac{8}{5\\sqrt{5}}\\right)\\frac{\\mu_0 N I}{R}",
    "ratioToCenter": "\\approx 0.7155 B_0",
    "direction": "Axial uniform field",
    "limitForm": "d\u00b2B/dx\u00b2 = 0 maximally flat region"
  }
];

export const TABLE_05_AMPERES_LAW: Table05_AmperesLawItem[] = [
  {
    "configuration": "Infinite Straight Wire",
    "circulationFormula": "\\oint \\vec{B}\\cdot d\\vec{l} = B(2\\pi r) = \\mu_0 I",
    "fieldExpression": "B(r) = \\frac{\\mu_0 I}{2\\pi r}",
    "symmetryCondition": "Cylindrical symmetry, B tangential",
    "validityBoundary": "r > 0 everywhere outside filament"
  },
  {
    "configuration": "Solid Cylinder Interior",
    "circulationFormula": "B(2\\pi r) = \\mu_0 I (r^2/R^2)",
    "fieldExpression": "B(r) = \\frac{\\mu_0 I r}{2\\pi R^2} = \\frac{\\mu_0 J r}{2}",
    "symmetryCondition": "Uniform current density J = I/(\u03c0R\u00b2)",
    "validityBoundary": "0 \u2264 r \u2264 R (linear growth)"
  },
  {
    "configuration": "Solid Cylinder Exterior",
    "circulationFormula": "B(2\\pi r) = \\mu_0 I",
    "fieldExpression": "B(r) = \\frac{\\mu_0 I}{2\\pi r}",
    "symmetryCondition": "All current enclosed (I_enc = I)",
    "validityBoundary": "r \u2265 R (hyperbolic decay)"
  },
  {
    "configuration": "Cylinder Center Axis",
    "circulationFormula": "\\lim_{r\\to 0} I_{\\text{enc}} = 0",
    "fieldExpression": "B(0) = 0",
    "symmetryCondition": "Symmetric cancellation",
    "validityBoundary": "r = 0 exact axis"
  },
  {
    "configuration": "Cylinder Outer Surface",
    "circulationFormula": "B(2\\pi R) = \\mu_0 I",
    "fieldExpression": "B_{\\max} = \\frac{\\mu_0 I}{2\\pi R}",
    "symmetryCondition": "Peak continuous boundary field",
    "validityBoundary": "r = R transition point"
  }
];

export const TABLE_06_SOLENOID: Table06_SolenoidItem[] = [
  {
    "solenoidRegion": "Ideal Infinite Interior",
    "fieldFormula": "B = \\mu_0 n I = \\frac{\\mu_0 N I}{L}",
    "turnsVariable": "n = N/L (turns/meter)",
    "endEffects": "Zero end effects, strictly uniform",
    "coreInfluence": "\\text{Air: } \\mu_0; \\text{ Core: } \\mu_r \\mu_0"
  },
  {
    "solenoidRegion": "Ideal Infinite Exterior",
    "fieldFormula": "B_{\\text{out}} \\approx 0",
    "turnsVariable": "Independent of n",
    "endEffects": "Cancels everywhere outside",
    "coreInfluence": "Zero external flux leakage"
  },
  {
    "solenoidRegion": "End Aperture of Long Solenoid",
    "fieldFormula": "B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I = \\frac{1}{2}B_{\\text{center}}",
    "turnsVariable": "n = N/L",
    "endEffects": "Field flares out into 2\u03c0 steradians",
    "coreInfluence": "Half-strength boundary condition"
  },
  {
    "solenoidRegion": "Toroidal Solenoid Core",
    "fieldFormula": "B(r) = \\frac{\\mu_0 N I}{2\\pi r}",
    "turnsVariable": "Total turns N",
    "endEffects": "Endless loop, zero fringing loss",
    "coreInfluence": "Zero field in central hole and outside"
  }
];

export const TABLE_07_PARALLEL_CURRENTS: Table07_ParallelCurrentsItem[] = [
  {
    "caseType": "Currents in Same Direction (Parallel)",
    "forceFormula": "\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}",
    "nature": "Attractive (pull together)",
    "distanceScaling": "1/d inverse linear",
    "ampereDefinitionLink": "Basis of 1948 SI ampere definition"
  },
  {
    "caseType": "Currents in Opposite Direction (Antiparallel)",
    "forceFormula": "\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}",
    "nature": "Repulsive (push apart)",
    "distanceScaling": "1/d inverse linear",
    "ampereDefinitionLink": "Equal magnitude to attraction"
  },
  {
    "caseType": "Action-Reaction Pair",
    "forceFormula": "\\vec{F}_{12} = -\\vec{F}_{21}",
    "nature": "Newton's 3rd Law compliant",
    "distanceScaling": "Exact equality for any I\u2081, I\u2082",
    "ampereDefinitionLink": "Force on 1 A by 100 A equals force on 100 A by 1 A"
  },
  {
    "caseType": "Standard Reference Values",
    "forceFormula": "I_1 = I_2 = 1\\text{ A}, d = 1\\text{ m} \\implies 2 \\times 10^{-7}\\text{ N/m}",
    "nature": "Attractive",
    "distanceScaling": "Benchmark calibration point",
    "ampereDefinitionLink": "Fixed historical definition standard"
  }
];

export const TABLE_08_MAGNETIC_DIPOLE: Table08_MagneticDipoleItem[] = [
  {
    "stateOrProperty": "Dipole Moment Vector",
    "mathematicalForm": "\\vec{m} = N I \\vec{A} = N I A \\hat{n}",
    "angleOrientation": "Normal to coil plane via right hand",
    "energyOrTorque": "\\text{Units: A}\\cdot\\text{m}^2 \\text{ or J/T}",
    "equilibriumNature": "Independent of planar coil shape"
  },
  {
    "stateOrProperty": "Torque Vector",
    "mathematicalForm": "\\vec{\\tau} = \\vec{m} \\times \\vec{B}",
    "angleOrientation": "\\tau = m B \\sin\\theta",
    "energyOrTorque": "\\text{Max at } \\theta = 90^\\circ (\\tau_{\\max} = mB)",
    "equilibriumNature": "Vanishes at \u03b8 = 0\u00b0 and \u03b8 = 180\u00b0"
  },
  {
    "stateOrProperty": "Potential Energy",
    "mathematicalForm": "U = -\\vec{m}\\cdot\\vec{B} = -m B \\cos\\theta",
    "angleOrientation": "Zero reference at \u03b8 = 90\u00b0",
    "energyOrTorque": "U_min = -mB; U_max = +mB",
    "equilibriumNature": "Analogous to electric dipole U = -p\u00b7E"
  },
  {
    "stateOrProperty": "Stable Equilibrium",
    "mathematicalForm": "\\theta = 0^\\circ \\ (\\vec{m} \\parallel \\vec{B})",
    "angleOrientation": "Coil plane normal aligned with field",
    "energyOrTorque": "\\tau = 0, \\ U = -m B \\text{ (Global Minimum)}",
    "equilibriumNature": "Stable; small oscillations have period T = 2\u03c0\u221a(\ud835\udcd8/mB)"
  },
  {
    "stateOrProperty": "Unstable Equilibrium",
    "mathematicalForm": "\\theta = 180^\\circ \\ (\\vec{m} \\parallel -\\vec{B})",
    "angleOrientation": "Coil plane normal opposed to field",
    "energyOrTorque": "\\tau = 0, \\ U = +m B \\text{ (Global Maximum)}",
    "equilibriumNature": "Unstable; flip work W = 2 mB"
  }
];

export const TABLE_09_GALVANOMETER: Table09_GalvanometerItem[] = [
  {
    "componentOrMetric": "Deflecting Torque",
    "formula": "\\tau_d = N I A B",
    "physicalRole": "Magnetic couple rotating coil",
    "conversionMethod": "Radial field maintains sin \u03b8 = 1",
    "idealLimit": "Strictly linear with current I"
  },
  {
    "componentOrMetric": "Restoring Torque",
    "formula": "\\tau_r = k_t \\phi",
    "physicalRole": "Phosphor-bronze spring reaction",
    "conversionMethod": "Hooke's torsional elasticity",
    "idealLimit": "Low k_t for high sensitivity"
  },
  {
    "componentOrMetric": "Current Sensitivity",
    "formula": "S_I = \\frac{\\phi}{I} = \\frac{N A B}{k_t}",
    "physicalRole": "Scale deflection per ampere",
    "conversionMethod": "Increase N, A, B; decrease k_t",
    "idealLimit": "Typical: 10^3 to 10^4 div/A"
  },
  {
    "componentOrMetric": "Voltage Sensitivity",
    "formula": "S_V = \\frac{\\phi}{V} = \\frac{S_I}{R_g} = \\frac{N A B}{k_t R_g}",
    "physicalRole": "Scale deflection per volt",
    "conversionMethod": "Independent of N if wire volume fixed",
    "idealLimit": "Typical: 10 to 100 div/V"
  },
  {
    "componentOrMetric": "Ammeter Conversion",
    "formula": "S = \\frac{I_g R_g}{I - I_g}",
    "physicalRole": "Low resistance in parallel (shunt)",
    "conversionMethod": "Bypasses excess current (I - I_g)",
    "idealLimit": "Ideal ammeter R_A -> 0 (placed in series)"
  },
  {
    "componentOrMetric": "Voltmeter Conversion",
    "formula": "R_s = \\frac{V}{I_g} - R_g",
    "physicalRole": "High resistance in series (multiplier)",
    "conversionMethod": "Drops excess voltage (V - V_g)",
    "idealLimit": "Ideal voltmeter R_V -> \u221e (placed in parallel)"
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "title": "Magnetic Force is Intrinsically a Vector Quantity",
    "category": "Vector Nature",
    "severity": "critical",
    "description": "Magnetic force is determined by the vector cross product F_B = q(v \u00d7 B) and cannot be calculated merely from scalar magnitudes without tracking 3D orientations.",
    "correctRule": "Evaluate magnitude as |q|vB sin \u03b8 and direction using the right-hand rule with charge sign inversion.",
    "wrongAssumption": "Assuming magnetic force is collinear with velocity or magnetic field.",
    "trapScenario": "A problem specifies v along +x and B along +y; calculating F without cross-product vector orientation leads to complete sign and axis errors."
  },
  {
    "id": "trap-02",
    "title": "Magnetic Force Sign Reversal with Charge Sign",
    "category": "Lorentz Force",
    "severity": "critical",
    "description": "Because the Lorentz equation contains the scalar charge q, reversing the sign of charge flips the vector direction of the force by exactly 180\u00b0.",
    "correctRule": "F_B for negative charge is antiparallel to (v \u00d7 B).",
    "wrongAssumption": "Applying the positive charge right-hand thumb rule directly to electrons without inverting.",
    "trapScenario": "An electron and proton enter the same magnetic field with the same velocity. The electron bends in the opposite direction!"
  },
  {
    "id": "trap-03",
    "title": "Opposite Deflections of Positive and Negative Particles",
    "category": "Particle Deflection",
    "severity": "critical",
    "description": "For identical initial velocities and field configurations, positrons and electrons curve with opposite chirality in cloud/bubble chamber tracks.",
    "correctRule": "Curvature radius vector r_c has opposite sign for opposite charge signs.",
    "wrongAssumption": "Assuming the particle curves in the same direction because both are charged.",
    "trapScenario": "Pair production tracks in a bubble chamber: gamma ray produces e- and e+ which curl in opposite symmetric spirals."
  },
  {
    "id": "trap-04",
    "title": "Stationary Point Charge Experiences Zero Magnetic Force",
    "category": "Lorentz Force",
    "severity": "high",
    "description": "A static magnetic field can exert zero force on a stationary point charge (v = 0).",
    "correctRule": "F_B = q(0 \u00d7 B) = 0 regardless of how strong B is.",
    "wrongAssumption": "Assuming a strong magnetic field attracts or repels a resting electric charge like an electric field does.",
    "trapScenario": "An electron is released from rest in a 10 T magnetic field. The force on the electron is 0 N, and it stays at rest."
  },
  {
    "id": "trap-05",
    "title": "Zero Force for Parallel and Antiparallel Motion",
    "category": "Lorentz Force",
    "severity": "high",
    "description": "When velocity is collinear with magnetic field lines (\u03b8 = 0\u00b0 or 180\u00b0), cross product v \u00d7 B vanishes identically.",
    "correctRule": "sin(0\u00b0) = sin(180\u00b0) = 0 implies F_B = 0; motion continues in an unaccelerated straight line.",
    "wrongAssumption": "Assuming moving charges always experience magnetic deflection.",
    "trapScenario": "A proton fired along the axis of an ideal solenoid experiences zero magnetic force because its velocity is parallel to the interior field B."
  },
  {
    "id": "trap-06",
    "title": "Maximum Force Occurs Exclusively at Perpendicular Entry",
    "category": "Lorentz Force",
    "severity": "medium",
    "description": "The magnetic Lorentz force reaches its absolute peak magnitude F_max = |q|vB when \u03b8 = 90\u00b0 (sin \u03b8 = 1).",
    "correctRule": "Use F_max = |q|vB when velocity is normal to B.",
    "wrongAssumption": "Assuming maximum force occurs when velocity is aligned with field lines.",
    "trapScenario": "Calculating maximum possible cyclotron deflection requires aligning the magnetic field strictly perpendicular to the particle orbit plane."
  },
  {
    "id": "trap-07",
    "title": "Magnetic Force is Strictly Perpendicular to Instantaneous Velocity",
    "category": "Orthogonality",
    "severity": "critical",
    "description": "Because F_B = q(v \u00d7 B), vector properties guarantee F_B \u00b7 v = 0 at every point along the trajectory.",
    "correctRule": "Tangential acceleration a_t is identically zero; only normal/centripetal acceleration exists.",
    "wrongAssumption": "Believing a static magnetic field can speed up or slow down a point particle.",
    "trapScenario": "Questions asking for tangential acceleration in a pure magnetic field: a_t is always 0 m/s\u00b2."
  },
  {
    "id": "trap-08",
    "title": "Pure Magnetic Force Does Zero Mechanical Work",
    "category": "Work-Energy Theorem",
    "severity": "critical",
    "description": "Since F_B \u00b7 v = 0, instantaneous power P = 0, and the work integral W = \u222b F_B \u00b7 dr is identically zero over any displacement.",
    "correctRule": "W_magnetic = 0 J for any path of a point charge in static B.",
    "wrongAssumption": "Computing work done as force times orbital circumference W = F \u00d7 (2\u03c0r).",
    "trapScenario": "Calculating work done on an electron over 50 circular orbits: The answer is exactly 0 J, not 50 \u00d7 F \u00d7 2\u03c0r!"
  },
  {
    "id": "trap-09",
    "title": "Velocity Direction Changes, but Speed and Kinetic Energy are Invariant",
    "category": "Conservation Laws",
    "severity": "critical",
    "description": "Magnetic force continuously alters the direction of the velocity vector but cannot alter the scalar speed magnitude v or kinetic energy K = 1/2 m v\u00b2.",
    "correctRule": "Speed v and kinetic energy K remain strictly constant in any static magnetic field.",
    "wrongAssumption": "Confusing vector velocity change (acceleration \u2260 0) with scalar speed change (dv/dt = 0).",
    "trapScenario": "An alpha particle enters a magnetic field with kinetic energy 5 MeV. After traversing a semicircular arc, its kinetic energy is still exactly 5 MeV."
  },
  {
    "id": "trap-10",
    "title": "Uniform Circular Motion Requires Strict Orthogonality (v \u22a5 B)",
    "category": "Circular Orbit",
    "severity": "high",
    "description": "Pure uniform circular motion occurs only when the initial velocity vector lies completely in the plane perpendicular to uniform B (\u03b8 = 90\u00b0).",
    "correctRule": "If v \u22a5 B, path is a circle of radius r = mv / (|q|B).",
    "wrongAssumption": "Assuming any particle projected into a magnetic field executes circular motion.",
    "trapScenario": "If velocity has any parallel component (\u03b8 \u2260 90\u00b0), the path is a 3D helix, NOT a 2D circle."
  },
  {
    "id": "trap-11",
    "title": "Helical Trajectory from Non-Orthogonal Entry (0\u00b0 < \u03b8 < 90\u00b0)",
    "category": "Helical Motion",
    "severity": "high",
    "description": "When velocity makes an arbitrary angle \u03b8 with B, parallel velocity v_\u2225 causes constant axial translation while v_\u27c2 causes circular revolution, producing a cylindrical helix.",
    "correctRule": "Decompose velocity: v_\u2225 = v cos \u03b8 (axial drift), v_\u27c2 = v sin \u03b8 (circular radius).",
    "wrongAssumption": "Using total speed v to calculate radius or pitch.",
    "trapScenario": "Using r = mv / (|q|B) instead of r = mv sin \u03b8 / (|q|B) in helical problems causes an immediate error by a factor of 1/sin \u03b8."
  },
  {
    "id": "trap-12",
    "title": "Cyclotron Frequency Speed Independence Holds Only Nonrelativistically",
    "category": "Cyclotron Limits",
    "severity": "high",
    "description": "The constancy of cyclotron frequency f_c = qB / (2\u03c0m) is valid only when speed v << c. At relativistic speeds, mass dilation m = \u03b3 m\u2080 decreases orbital frequency.",
    "correctRule": "f_c is independent of v only in the classical limit.",
    "wrongAssumption": "Assuming cyclotrons can accelerate electrons or protons to arbitrary relativistic speeds without losing resonance.",
    "trapScenario": "Why cannot a standard classical cyclotron accelerate electrons? Because electrons reach relativistic speeds at low energies, breaking resonance immediately."
  },
  {
    "id": "trap-13",
    "title": "Orbit Radius Scales Directly with Perpendicular Momentum",
    "category": "Circular Orbit",
    "severity": "medium",
    "description": "Orbit radius r = p_\u27c2 / (|q|B) increases linearly with momentum, meaning faster particles trace wider circles.",
    "correctRule": "r \u221d p_\u27c2 for constant q and B.",
    "wrongAssumption": "Assuming faster particles are deflected more sharply (smaller radius).",
    "trapScenario": "Higher momentum particles have larger radius of curvature and therefore experience less angular deflection over a fixed field width."
  },
  {
    "id": "trap-14",
    "title": "Chirality of Opposite Charges in Circular Orbits",
    "category": "Direction Rules",
    "severity": "medium",
    "description": "Looking along the magnetic field vector B, positive charges rotate clockwise while negative charges rotate counter-clockwise.",
    "correctRule": "Verify orbital circulation sense with the right hand: thumb along B, curled fingers give negative charge circulation.",
    "wrongAssumption": "Assuming all orbiting particles circulate in the same sense.",
    "trapScenario": "Identifying ion species from curvature in mass spectrometers requires rigorous check of circulation sense."
  },
  {
    "id": "trap-15",
    "title": "Biot\u2013Savart Law Requires Vector Cross Product (dl \u00d7 r\u0302)",
    "category": "Biot-Savart Law",
    "severity": "critical",
    "description": "The differential magnetic field dB is perpendicular to both the current element dl and the position vector r\u0302 via a cross product.",
    "correctRule": "dB = (\u03bc\u2080/4\u03c0) I (dl \u00d7 r\u0302) / r\u00b2.",
    "wrongAssumption": "Treating Biot-Savart like scalar Coulomb's law without the cross product.",
    "trapScenario": "Points located along the collinear line of a straight current element have dl \u00d7 r\u0302 = 0 and thus experience identically ZERO magnetic field."
  },
  {
    "id": "trap-16",
    "title": "Current-Element Field Direction Follows Right-Hand Rule",
    "category": "Biot-Savart Law",
    "severity": "high",
    "description": "Point the right-hand thumb along the conventional current element dl; curling fingers give the circular circulation of dB.",
    "correctRule": "Thumb along I, fingers curl with B.",
    "wrongAssumption": "Using the left hand or curling opposite to conventional current.",
    "trapScenario": "Determining whether magnetic field points into the page (\u2297) or out of the page (\u2299) at a given observation point."
  },
  {
    "id": "trap-17",
    "title": "Conventional Current Direction vs Electron Drift Direction",
    "category": "Current Conductor",
    "severity": "medium",
    "description": "Conventional current I flows in the direction of positive charge flow, which is exactly opposite to the physical drift velocity of conduction electrons.",
    "correctRule": "Vector dl points in the direction of conventional current I.",
    "wrongAssumption": "Orienting vector dl along the electron drift velocity v_d.",
    "trapScenario": "If electrons drift from East to West, conventional current flows from West to East, and dl points East."
  },
  {
    "id": "trap-18",
    "title": "Long Straight Wire Field Decays Inversely with Distance (1/r)",
    "category": "Straight Wire",
    "severity": "high",
    "description": "The magnetic field of an infinite straight wire falls off as 1/r, NOT as an inverse-square 1/r\u00b2.",
    "correctRule": "B = \u03bc\u2080I / (2\u03c0r) \u221d 1/r.",
    "wrongAssumption": "Applying inverse-square decay 1/r\u00b2 to a long straight wire.",
    "trapScenario": "Doubling distance from a long straight wire reduces field by a factor of 2, NOT by a factor of 4."
  },
  {
    "id": "trap-19",
    "title": "Circular Loop Centre Field Has No Factor of \u03c0 in Denominator",
    "category": "Circular Loop",
    "severity": "critical",
    "description": "At the center of a circular loop, B\u2080 = \u03bc\u2080 N I / (2R). Notice there is NO \u03c0 in the denominator!",
    "correctRule": "B_loop = \u03bc\u2080NI / (2R); B_wire = \u03bc\u2080I / (2\u03c0a).",
    "wrongAssumption": "Writing B = \u03bc\u2080I / (2\u03c0R) for a circular loop center.",
    "trapScenario": "Confusing the center field of a circular loop with the field of a straight wire leads to an erroneous factor of \u03c0."
  },
  {
    "id": "trap-20",
    "title": "Far-Axis Field of Circular Loop Decreases as 1/x\u00b3 (Dipole Scaling)",
    "category": "Dipole Field",
    "severity": "high",
    "description": "At large axial distances x >> R, the circular loop field falls off as 1/x\u00b3, exactly matching a magnetic dipole.",
    "correctRule": "B(x) \u2248 (\u03bc\u2080/4\u03c0)(2m / x\u00b3) where m = NIA.",
    "wrongAssumption": "Assuming the far field of a loop falls off as 1/x or 1/x\u00b2.",
    "trapScenario": "Doubling the axial distance far from a coil reduces the field by a factor of 2\u00b3 = 8!"
  },
  {
    "id": "trap-21",
    "title": "Amp\u00e8re's Law Involves Line Circulation, Not Magnetic Flux",
    "category": "Ampere's Law",
    "severity": "high",
    "description": "Amp\u00e8re's law integrates the tangential magnetic field along a closed 1D line \u222e B \u00b7 dl, whereas Gauss's law integrates normal flux through a 2D surface \u222c B \u00b7 dA = 0.",
    "correctRule": "Circulation is a line integral (T\u00b7m); magnetic flux is a surface integral (Wb = T\u00b7m\u00b2).",
    "wrongAssumption": "Confusing line circulation with surface flux.",
    "trapScenario": "Mixing up Gauss's law for magnetism (\u222e B \u00b7 dA = 0) with Amp\u00e8re's law (\u222e B \u00b7 dl = \u03bc\u2080 I_enc)."
  },
  {
    "id": "trap-22",
    "title": "Zero Enclosed Current Does NOT Imply Zero Local Magnetic Field",
    "category": "Ampere's Law",
    "severity": "critical",
    "description": "If an Amperian loop encloses zero net current, \u222e B \u00b7 dl = 0, but the magnetic field B along the loop can be strongly non-zero.",
    "correctRule": "\u222e B \u00b7 dl = 0 means positive and negative tangential projections cancel, NOT that B = 0 everywhere.",
    "wrongAssumption": "Claiming B = 0 everywhere on an Amperian loop simply because I_enc = 0.",
    "trapScenario": "Place a wire outside a circular loop: I_enc = 0, so \u222e B \u00b7 dl = 0, but B is definitely non-zero at every point on the circle."
  },
  {
    "id": "trap-23",
    "title": "Amp\u00e8re's Law Can Calculate Field Only Under High Symmetry",
    "category": "Ampere's Law",
    "severity": "medium",
    "description": "Amp\u00e8re's circuital law is always physically valid in magnetostatics, but can only be solved algebraically for B if high symmetry allows B to factor out of the line integral.",
    "correctRule": "Requires B to be constant in magnitude and tangential (or normal) along loop segments.",
    "wrongAssumption": "Attempting to use Amp\u00e8re's law to find the magnetic field of a finite straight wire or square loop.",
    "trapScenario": "For a finite wire, symmetry is broken; Biot-Savart integration MUST be used instead of Amp\u00e8re's law."
  },
  {
    "id": "trap-24",
    "title": "Inside a Solid Wire, Field Grows Linearly (B \u221d r)",
    "category": "Cylindrical Conductor",
    "severity": "high",
    "description": "Inside a solid cylindrical conductor with uniform current density, the enclosed current scales as r\u00b2, so B = \u03bc\u2080 I r / (2\u03c0 R\u00b2) increases linearly with r.",
    "correctRule": "B_in \u221d r (0 \u2264 r \u2264 R); B_out \u221d 1/r (r \u2265 R).",
    "wrongAssumption": "Assuming the magnetic field is zero inside a current-carrying wire or falls as 1/r inside.",
    "trapScenario": "Electrostatic field inside a conductor is zero; MAGNETOSTATIC field inside a current-carrying wire is NOT zero, but grows linearly from 0 at the axis to peak at the surface!"
  },
  {
    "id": "trap-25",
    "title": "Ideal Solenoid Field Depends Exclusively on Turns Density (n = N/L)",
    "category": "Solenoid",
    "severity": "high",
    "description": "Inside an ideal long solenoid, B = \u03bc\u2080 n I depends on turns per unit length n, NOT on total turns N alone or radius R.",
    "correctRule": "Doubling length L and doubling turns N leaves n and B completely unchanged.",
    "wrongAssumption": "Assuming a wider solenoid has a weaker interior field, or that total turns N determines B without regard to length.",
    "trapScenario": "Two solenoids have the same turns density n and carry the same current I, but one has twice the radius of the other. Their interior magnetic fields are IDENTICAL!"
  },
  {
    "id": "trap-26",
    "title": "Real Finite Solenoids Have Fringing Exterior Fields",
    "category": "Solenoid",
    "severity": "medium",
    "description": "The zero exterior field rule B_out = 0 applies strictly to an infinitely long solenoid. Real finite solenoids have external dipole fringing fields.",
    "correctRule": "Exterior field of finite solenoid resembles a bar magnet with North and South poles.",
    "wrongAssumption": "Treating real finite laboratory solenoids as having zero external field.",
    "trapScenario": "At the ends of a long solenoid, the field drops to exactly half of its center value: B_end = 1/2 \u03bc\u2080 n I."
  },
  {
    "id": "trap-27",
    "title": "Parallel Currents Flowing in the Same Direction Attract",
    "category": "Parallel Currents",
    "severity": "critical",
    "description": "Two parallel conductors carrying currents in the same direction attract each other magnetically.",
    "correctRule": "Like currents attract; opposite currents repel.",
    "wrongAssumption": "Applying electrostatic like-charges-repel intuition to electric currents.",
    "trapScenario": "A flexible helical spring carrying DC current compresses because adjacent turns carry parallel currents that attract each other!"
  },
  {
    "id": "trap-28",
    "title": "Antiparallel Currents Flowing in Opposite Directions Repel",
    "category": "Parallel Currents",
    "severity": "critical",
    "description": "Two parallel conductors carrying currents in opposite directions repel each other magnetically.",
    "correctRule": "Opposite currents repel outward.",
    "wrongAssumption": "Assuming magnetic force is always attractive between wires.",
    "trapScenario": "High-current cables in alternating switchboards experience strong repulsive forces during short-circuit faults."
  },
  {
    "id": "trap-29",
    "title": "Parallel Wire Force per Unit Length Decays as 1/d",
    "category": "Parallel Currents",
    "severity": "medium",
    "description": "Mutual force per unit length is F/L = \u03bc\u2080 I\u2081 I\u2082 / (2\u03c0d), inversely proportional to separation distance d.",
    "correctRule": "F/L \u221d 1/d.",
    "wrongAssumption": "Applying an inverse-square 1/d\u00b2 law to parallel wires.",
    "trapScenario": "Doubling the separation between two parallel wires reduces their mutual force by 1/2, NOT 1/4."
  },
  {
    "id": "trap-30",
    "title": "Historical Ampere Definition vs 2019 Exact SI Definition",
    "category": "SI Standards",
    "severity": "high",
    "description": "The historical 1948 definition fixed the force between wires to 2 \u00d7 10^-7 N/m. The 2019 SI definition fixes elementary charge e = 1.602176634 \u00d7 10^-19 C exactly.",
    "correctRule": "Modern Ampere is 1 C/s = (1/e) electron charges per second.",
    "wrongAssumption": "Stating that the modern SI Ampere is defined by the magnetic force between two wires.",
    "trapScenario": "Under the 2019 SI revision, \u03bc\u2080 is an experimentally measured quantity, not a defined exact constant."
  },
  {
    "id": "trap-31",
    "title": "Magnetic Dipole Moment Vector Points Normal to the Loop Plane",
    "category": "Magnetic Dipole",
    "severity": "high",
    "description": "The vector magnetic moment m = NIA n\u0302 is perpendicular to the physical flat plane of the coil, not parallel to the wire.",
    "correctRule": "Right-hand rule: fingers along current, thumb points along vector m.",
    "wrongAssumption": "Assuming magnetic moment lies inside the plane of the loop.",
    "trapScenario": "If a coil lies in the xy-plane carrying counter-clockwise current, its magnetic moment points along +z (+k\u0302)."
  },
  {
    "id": "trap-32",
    "title": "Torque Depends on Angle Between Loop Normal and Field B",
    "category": "Torque Dynamics",
    "severity": "critical",
    "description": "Torque magnitude \u03c4 = m B sin \u03b8 uses the angle \u03b8 between the normal vector m and field B. If angle \u03b1 is with the loop plane, \u03c4 = m B cos \u03b1.",
    "correctRule": "\u03b8 = angle of normal to B; \u03b1 = angle of coil plane to B. Check carefully which angle the question specifies!",
    "wrongAssumption": "Blindly using sin \u03b8 without checking whether the angle is measured to the plane or to the normal.",
    "trapScenario": "When coil plane is parallel to B: \u03b1 = 0\u00b0, normal is perpendicular (\u03b8 = 90\u00b0), and torque is MAXIMUM (\u03c4 = mB). Many students write \u03c4 = 0!"
  },
  {
    "id": "trap-33",
    "title": "Closed Current Loop in Uniform B Has Zero Net Force But Nonzero Torque",
    "category": "Equilibrium",
    "severity": "critical",
    "description": "In a uniform magnetic field, the net force on any closed loop is zero (\u222e dl = 0 => F_net = 0), but the net torque \u03c4 = m \u00d7 B can be non-zero.",
    "correctRule": "F_net = 0, \u03c4_net can be nonzero in uniform B. In non-uniform B, both F_net and \u03c4_net are generally nonzero.",
    "wrongAssumption": "Concluding that zero net force implies zero torque.",
    "trapScenario": "A current loop in a uniform magnetic field will ROTATE until aligned, but its center of mass will NOT accelerate linearly."
  },
  {
    "id": "trap-34",
    "title": "Stable Equilibrium: Magnetic Moment Parallel to Field (\u03b8 = 0\u00b0)",
    "category": "Equilibrium",
    "severity": "high",
    "description": "When m is parallel to B (\u03b8 = 0\u00b0), torque is zero and potential energy is at its global minimum U_min = -mB.",
    "correctRule": "\u03b8 = 0\u00b0 is STABLE equilibrium; restoring torque opposes any displacement.",
    "wrongAssumption": "Assuming \u03b8 = 90\u00b0 is equilibrium because U = 0.",
    "trapScenario": "A compass needle points North because \u03b8 = 0\u00b0 minimizes magnetic potential energy."
  },
  {
    "id": "trap-35",
    "title": "Unstable Equilibrium: Magnetic Moment Antiparallel to Field (\u03b8 = 180\u00b0)",
    "category": "Equilibrium",
    "severity": "high",
    "description": "When m is antiparallel to B (\u03b8 = 180\u00b0), torque is zero but potential energy is at its global maximum U_max = +mB.",
    "correctRule": "\u03b8 = 180\u00b0 is UNSTABLE equilibrium; any perturbation causes the dipole to flip to \u03b8 = 0\u00b0.",
    "wrongAssumption": "Confusing zero torque with stability.",
    "trapScenario": "Work required to flip a dipole from stable (0\u00b0) to unstable (180\u00b0) equilibrium is W = 2 mB."
  },
  {
    "id": "trap-36",
    "title": "Galvanometer Deflection Linearity Requires a Radial Magnetic Field",
    "category": "Galvanometer",
    "severity": "high",
    "description": "Linear scale response \u03c6 \u221d I is achieved only because cylindrical concave poles and soft iron core produce a radial field where sin \u03b8 \u2261 1 always.",
    "correctRule": "Radial field guarantees \u03c4_d = NIAB for all deflection angles \u03c6.",
    "wrongAssumption": "Believing a uniform parallel magnetic field produces a linear galvanometer scale.",
    "trapScenario": "In a uniform non-radial field, \u03c4_d = NIAB cos \u03c6, so \u03c6 would not be proportional to current I."
  },
  {
    "id": "trap-37",
    "title": "Current Sensitivity vs Voltage Sensitivity Independence",
    "category": "Galvanometer",
    "severity": "critical",
    "description": "Doubling turns N doubles current sensitivity S_I = NAB/k_t, but doubles wire length and coil resistance R_g, leaving voltage sensitivity S_V = S_I/R_g unchanged.",
    "correctRule": "Increasing S_I does NOT automatically increase S_V.",
    "wrongAssumption": "Assuming voltage sensitivity increases in lockstep with current sensitivity when turns are added.",
    "trapScenario": "IISER Favorite: 'A galvanometer's coil turns are doubled. What happens to current sensitivity and voltage sensitivity?' S_I is doubled; S_V remains unchanged!"
  },
  {
    "id": "trap-38",
    "title": "Shunt Resistance Converts Galvanometer to Ammeter (Connected in Parallel)",
    "category": "Instrument Conversion",
    "severity": "high",
    "description": "To measure large currents, a very small shunt resistance S is connected in PARALLEL with the galvanometer coil.",
    "correctRule": "S = I_g R_g / (I - I_g) in parallel.",
    "wrongAssumption": "Connecting the shunt in series.",
    "trapScenario": "Ammeter must be connected in series with the circuit branch, but internally its shunt is connected in parallel with the coil!"
  },
  {
    "id": "trap-39",
    "title": "Series Multiplier Converts Galvanometer to Voltmeter (Connected in Series)",
    "category": "Instrument Conversion",
    "severity": "high",
    "description": "To measure high voltages, a very large resistance R_s is connected in SERIES with the galvanometer coil.",
    "correctRule": "R_s = V / I_g - R_g in series.",
    "wrongAssumption": "Connecting the multiplier resistance in parallel.",
    "trapScenario": "Voltmeter is connected in parallel with the component being measured, but internally its multiplier resistor is in series with the coil!"
  },
  {
    "id": "trap-40",
    "title": "An Ideal Ammeter Must Have Strictly Zero Internal Resistance",
    "category": "Instrument Conversion",
    "severity": "medium",
    "description": "An ideal ammeter has R_A = 0 \u03a9 so that inserting it into a circuit causes zero additional resistance and zero loading error.",
    "correctRule": "R_A -> 0 for ideal ammeter.",
    "wrongAssumption": "Assuming an ammeter should have high resistance.",
    "trapScenario": "If an ammeter has noticeable internal resistance, it reduces the current it is trying to measure."
  },
  {
    "id": "trap-41",
    "title": "An Ideal Voltmeter Must Have Strictly Infinite Internal Resistance",
    "category": "Instrument Conversion",
    "severity": "medium",
    "description": "An ideal voltmeter has R_V -> \u221e so that connecting it in parallel draws zero current from the branch being measured.",
    "correctRule": "R_V -> \u221e for ideal voltmeter.",
    "wrongAssumption": "Assuming an ideal voltmeter draws current to operate its needle.",
    "trapScenario": "Connecting a low-resistance voltmeter across a high-resistance component severely depresses the measured voltage."
  },
  {
    "id": "trap-42",
    "title": "Magnetic Field B (Flux Density) vs Magnetic Flux \u03a6_B Distinction",
    "category": "Units & Dimensions",
    "severity": "medium",
    "description": "Magnetic field B (flux density) has unit Tesla (T = N/(A\u00b7m)), while magnetic flux \u03a6_B = \u222c B \u00b7 dA has unit Weber (Wb = T\u00b7m\u00b2).",
    "correctRule": "B is flux per unit area: 1 T = 1 Wb/m\u00b2.",
    "wrongAssumption": "Using Tesla and Weber interchangeably.",
    "trapScenario": "Confusing magnetic field strength with total flux threading a coil."
  },
  {
    "id": "trap-43",
    "title": "Do Not Mix Chapter 18 with Induction or Magnetic Materials",
    "category": "Syllabus Boundary",
    "severity": "high",
    "description": "Chapter 18 strictly covers magnetostatics of moving charges and currents. Faraday's induction law (d\u03a6/dt) belongs to Chapter 19; magnetic susceptibility, dia/para/ferromagnetism belong to Chapter 20.",
    "correctRule": "Keep Chapter 18 focused on static B fields, Lorentz forces, Biot-Savart, Ampere's law, torques, and galvanometers.",
    "wrongAssumption": "Introducing induced back-EMF or hysteresis loops into Chapter 18 galvanometer or solenoid questions.",
    "trapScenario": "Solving Chapter 18 problems does not involve Lenz's law or time-dependent induced electric fields."
  }
];

export const VERIFIED_TEST_CASES: VerifiedTestCase[] = [
  {
    "id": "test-a",
    "title": "Test A \u2014 Magnetic Force on an Electron",
    "module": "magnetic-force",
    "given": "q = -e = -1.602176634\\times 10^{-19}\\text{ C}, \\ v = 2\\times 10^6\\text{ m/s}, \\ B = 0.3\\text{ T}, \\ \\theta = 90^\\circ",
    "formula": "F_B = |q| v B \\sin\\theta",
    "stepByStep": "F_B = (1.602176634\\times 10^{-19}\\text{ C}) \\times (2\\times 10^6\\text{ m/s}) \\times (0.3\\text{ T}) \\times \\sin 90^\\circ = 9.61306\\times 10^{-14}\\text{ N}",
    "expectedValue": "9.61306e-14",
    "unit": "\\text{N}",
    "examSignificance": "Force direction on the negative electron is opposite to the right-hand rule direction for v \u00d7 B."
  },
  {
    "id": "test-b",
    "title": "Test B \u2014 Zero Magnetic Force for Parallel Motion",
    "module": "magnetic-force",
    "given": "\\vec{v} \\parallel \\vec{B} \\implies \\theta = 0^\\circ \\text{ or } 180^\\circ",
    "formula": "F_B = |q| v B \\sin(0^\\circ) = 0",
    "stepByStep": "F_B = |q| v B \\times 0 = 0\\text{ N}",
    "expectedValue": "0",
    "unit": "\\text{N}",
    "examSignificance": "Unaccelerated rectilinear motion; magnetic field exerts zero force when velocity is collinear with field lines."
  },
  {
    "id": "test-c",
    "title": "Test C \u2014 Force on Current-Carrying Wire",
    "module": "magnetic-force",
    "given": "I = 4\\text{ A}, \\ L = 0.2\\text{ m}, \\ B = 0.5\\text{ T}, \\ \\theta = 90^\\circ",
    "formula": "F = I L B \\sin\\theta",
    "stepByStep": "F = 4\\text{ A} \\times 0.2\\text{ m} \\times 0.5\\text{ T} \\times \\sin 90^\\circ = 0.4\\text{ N}",
    "expectedValue": "0.4",
    "unit": "\\text{N}",
    "examSignificance": "Fundamental force on straight wire perpendicular to uniform magnetic field."
  },
  {
    "id": "test-d",
    "title": "Test D \u2014 Circular Gyroradius of a Proton",
    "module": "charged-particle-motion",
    "given": "m_p = 1.67262193\\times 10^{-27}\\text{ kg}, \\ v = 2\\times 10^6\\text{ m/s}, \\ q = e = 1.602176634\\times 10^{-19}\\text{ C}, \\ B = 0.5\\text{ T}",
    "formula": "r = \\frac{m v}{|q|B}",
    "stepByStep": "r = \\frac{1.67262193\\times 10^{-27} \\times 2\\times 10^6}{1.602176634\\times 10^{-19} \\times 0.5} = \\frac{3.345244\\times 10^{-21}}{8.010883\\times 10^{-20}} \\approx 0.04176\\text{ m}",
    "expectedValue": "0.04176",
    "unit": "\\text{m (4.176 cm)}",
    "examSignificance": "Standard cyclotron orbit radius calculation using exact proton rest mass."
  },
  {
    "id": "test-e",
    "title": "Test E \u2014 Cyclotron Angular Frequency",
    "module": "charged-particle-motion",
    "given": "q = e, \\ B = 0.5\\text{ T}, \\ m_p = 1.67262193\\times 10^{-27}\\text{ kg}",
    "formula": "\\omega_c = \\frac{|q| B}{m_p}",
    "stepByStep": "\\omega_c = \\frac{1.602176634\\times 10^{-19} \\times 0.5}{1.67262193\\times 10^{-27}} = 4.78942\\times 10^7\\text{ rad/s}",
    "expectedValue": "4.78942e7",
    "unit": "\\text{rad/s}",
    "examSignificance": "Independent of proton speed and radius in the classical nonrelativistic regime."
  },
  {
    "id": "test-f",
    "title": "Test F \u2014 Cyclotron Period",
    "module": "charged-particle-motion",
    "given": "\\omega_c = 4.78942\\times 10^7\\text{ rad/s}",
    "formula": "T_c = \\frac{2\\pi}{\\omega_c} = \\frac{2\\pi m_p}{q B}",
    "stepByStep": "T_c = \\frac{2\\pi}{4.78942\\times 10^7} \\approx 1.31189\\times 10^{-7}\\text{ s} = 131.19\\text{ ns}",
    "expectedValue": "1.31189e-7",
    "unit": "\\text{s}",
    "examSignificance": "Time taken for one full 360\u00b0 orbital revolution."
  },
  {
    "id": "test-g",
    "title": "Test G \u2014 Helical Trajectory Pitch",
    "module": "charged-particle-motion",
    "given": "v_\\parallel = 3\\times 10^5\\text{ m/s}, \\ T_c = 1.31189\\times 10^{-7}\\text{ s}",
    "formula": "h = v_\\parallel T_c",
    "stepByStep": "h = 3\\times 10^5\\text{ m/s} \\times 1.31189\\times 10^{-7}\\text{ s} \\approx 0.03936\\text{ m} = 3.936\\text{ cm}",
    "expectedValue": "0.03936",
    "unit": "\\text{m}",
    "examSignificance": "Linear advance along magnetic field per revolution in helical motion."
  },
  {
    "id": "test-h",
    "title": "Test H \u2014 Magnetic Field Around Straight Wire",
    "module": "biot-savart",
    "given": "I = 10\\text{ A}, \\ a = 0.05\\text{ m}, \\ \\mu_0 = 4\\pi\\times 10^{-7}\\text{ T}\\cdot\\text{m/A}",
    "formula": "B = \\frac{\\mu_0 I}{2\\pi a}",
    "stepByStep": "B = \\frac{4\\pi\\times 10^{-7} \\times 10}{2\\pi \\times 0.05} = \\frac{2\\times 10^{-6}}{0.05} = 4\\times 10^{-5}\\text{ T} = 40\\ \\mu\\text{T}",
    "expectedValue": "4e-5",
    "unit": "\\text{T}",
    "examSignificance": "Standard long straight conductor field calculation."
  },
  {
    "id": "test-i",
    "title": "Test I \u2014 Circular Loop Centre Field",
    "module": "circular-loop",
    "given": "N = 20, \\ I = 2\\text{ A}, \\ R = 0.1\\text{ m}",
    "formula": "B_0 = \\frac{\\mu_0 N I}{2 R}",
    "stepByStep": "B_0 = \\frac{4\\pi\\times 10^{-7} \\times 20 \\times 2}{2 \\times 0.1} = \\frac{1.6\\pi\\times 10^{-5}}{0.2} = 8\\pi\\times 10^{-5} \\approx 2.51327\\times 10^{-4}\\text{ T}",
    "expectedValue": "2.51327e-4",
    "unit": "\\text{T}",
    "examSignificance": "Center field of multi-turn circular coil (no \u03c0 in denominator!)."
  },
  {
    "id": "test-j",
    "title": "Test J \u2014 Circular Loop Axial Field",
    "module": "circular-loop",
    "given": "N = 100, \\ I = 2\\text{ A}, \\ R = 0.1\\text{ m}, \\ x = 0.05\\text{ m}",
    "formula": "B(x) = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}",
    "stepByStep": "R^2 + x^2 = 0.01 + 0.0025 = 0.0125\\text{ m}^2; \\ (0.0125)^{3/2} \\approx 0.0013975; \\ B = \\frac{4\\pi\\times 10^{-7} \\times 100 \\times 2 \\times 0.01}{2 \\times 0.0013975} \\approx 8.99176\\times 10^{-4}\\text{ T}",
    "expectedValue": "8.99176e-4",
    "unit": "\\text{T}",
    "examSignificance": "Exact axial magnetic field calculation with exponent 3/2."
  },
  {
    "id": "test-k",
    "title": "Test K \u2014 Amp\u00e8re's Law Circulation",
    "module": "amperes-law",
    "given": "I_{\\text{enc}} = +3\\text{ A}, \\ \\mu_0 = 4\\pi\\times 10^{-7}\\text{ T}\\cdot\\text{m/A}",
    "formula": "\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}",
    "stepByStep": "\\oint \\vec{B}\\cdot d\\vec{l} = 4\\pi\\times 10^{-7} \\times 3 = 12\\pi\\times 10^{-7} \\approx 3.76991\\times 10^{-6}\\text{ T}\\cdot\\text{m}",
    "expectedValue": "3.76991e-6",
    "unit": "\\text{T}\\cdot\\text{m}",
    "examSignificance": "Direct application of Amp\u00e8re's circuital law line integral."
  },
  {
    "id": "test-l",
    "title": "Test L \u2014 Field Inside Uniform Solid Conductor",
    "module": "amperes-law",
    "given": "I = 10\\text{ A}, \\ R = 0.02\\text{ m}, \\ r = 0.01\\text{ m}",
    "formula": "B_{\\text{in}}(r) = \\frac{\\mu_0 I r}{2\\pi R^2}",
    "stepByStep": "B = \\frac{4\\pi\\times 10^{-7} \\times 10 \\times 0.01}{2\\pi \\times (0.02)^2} = \\frac{2\\times 10^{-7} \\times 0.1}{0.0004} = 5\\times 10^{-5}\\text{ T}",
    "expectedValue": "5e-5",
    "unit": "\\text{T}",
    "examSignificance": "Linear increase of magnetic field with radius inside solid conductor."
  },
  {
    "id": "test-m",
    "title": "Test M \u2014 Ideal Long Solenoid Field",
    "module": "solenoid",
    "given": "n = 1000\\text{ turns/m}, \\ I = 2\\text{ A}, \\ \\mu_0 = 4\\pi\\times 10^{-7}\\text{ T}\\cdot\\text{m/A}",
    "formula": "B = \\mu_0 n I",
    "stepByStep": "B = 4\\pi\\times 10^{-7} \\times 1000 \\times 2 = 8\\pi\\times 10^{-4} \\approx 2.51327\\times 10^{-3}\\text{ T} = 2.513\\text{ mT}",
    "expectedValue": "2.51327e-3",
    "unit": "\\text{T}",
    "examSignificance": "Uniform axial interior field of ideal long solenoid."
  },
  {
    "id": "test-n",
    "title": "Test N \u2014 Parallel Current Mutual Force",
    "module": "parallel-currents",
    "given": "I_1 = 5\\text{ A}, \\ I_2 = 10\\text{ A}, \\ d = 0.02\\text{ m}",
    "formula": "\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}",
    "stepByStep": "\\frac{F}{L} = \\frac{4\\pi\\times 10^{-7} \\times 5 \\times 10}{2\\pi \\times 0.02} = \\frac{2\\times 10^{-7} \\times 50}{0.02} = 5\\times 10^{-4}\\text{ N/m}",
    "expectedValue": "5e-4",
    "unit": "\\text{N/m}",
    "examSignificance": "Attractive force if currents are parallel; repulsive if antiparallel."
  },
  {
    "id": "test-o",
    "title": "Test O \u2014 Magnetic Dipole Moment of Coil",
    "module": "torque-loop",
    "given": "N = 50, \\ I = 0.1\\text{ A}, \\ A = 0.002\\text{ m}^2",
    "formula": "m = N I A",
    "stepByStep": "m = 50 \\times 0.1\\text{ A} \\times 0.002\\text{ m}^2 = 0.01\\text{ A}\\cdot\\text{m}^2",
    "expectedValue": "0.01",
    "unit": "\\text{A}\\cdot\\text{m}^2",
    "examSignificance": "Dipole strength independent of coil shape for fixed area."
  },
  {
    "id": "test-p",
    "title": "Test P \u2014 Torque on Current Loop",
    "module": "torque-loop",
    "given": "m = 0.01\\text{ A}\\cdot\\text{m}^2 \\text{ (from Test O)}, \\ B = 0.4\\text{ T}, \\ \\theta = 30^\\circ",
    "formula": "\\tau = m B \\sin\\theta",
    "stepByStep": "\\tau = 0.01\\text{ A}\\cdot\\text{m}^2 \\times 0.4\\text{ T} \\times \\sin 30^\\circ = 0.004 \\times 0.5 = 0.002\\text{ N}\\cdot\\text{m}",
    "expectedValue": "0.002",
    "unit": "\\text{N}\\cdot\\text{m}",
    "examSignificance": "Deflecting torque tending to align magnetic dipole with external field."
  },
  {
    "id": "test-q",
    "title": "Test Q \u2014 Magnetic Dipole Potential Energy",
    "module": "torque-loop",
    "given": "m = 0.01\\text{ A}\\cdot\\text{m}^2, \\ B = 0.4\\text{ T}, \\ \\theta = 60^\\circ",
    "formula": "U = -m B \\cos\\theta",
    "stepByStep": "U = -0.01 \\times 0.4 \\times \\cos 60^\\circ = -0.004 \\times 0.5 = -0.002\\text{ J}",
    "expectedValue": "-0.002",
    "unit": "\\text{J}",
    "examSignificance": "Orientational energy with zero reference at \u03b8 = 90\u00b0."
  },
  {
    "id": "test-r",
    "title": "Test R \u2014 Galvanometer Current Sensitivity",
    "module": "galvanometer",
    "given": "N = 100, \\ A = 0.002\\text{ m}^2, \\ B = 0.4\\text{ T}, \\ k_t = 2\\times 10^{-5}\\text{ N}\\cdot\\text{m/rad}",
    "formula": "S_I = \\frac{N A B}{k_t}",
    "stepByStep": "S_I = \\frac{100 \\times 0.002 \\times 0.4}{2\\times 10^{-5}} = \\frac{0.08}{2\\times 10^{-5}} = 4000\\text{ rad/A}",
    "expectedValue": "4000",
    "unit": "\\text{rad/A}",
    "examSignificance": "Angular deflection per ampere of current through coil."
  },
  {
    "id": "test-s",
    "title": "Test S \u2014 Galvanometer Deflection",
    "module": "galvanometer",
    "given": "S_I = 4000\\text{ rad/A} \\text{ (from Test R)}, \\ I = 5\\ \\mu\\text{A} = 5\\times 10^{-6}\\text{ A}",
    "formula": "\\theta = S_I I",
    "stepByStep": "\\theta = 4000\\text{ rad/A} \\times 5\\times 10^{-6}\\text{ A} = 0.02\\text{ rad}",
    "expectedValue": "0.02",
    "unit": "\\text{rad (1.146 deg)}",
    "examSignificance": "Direct linear deflection in radial magnetic field."
  },
  {
    "id": "test-t",
    "title": "Test T \u2014 Galvanometer Voltage Sensitivity",
    "module": "galvanometer",
    "given": "S_I = 4000\\text{ rad/A}, \\ R_g = 50\\ \\Omega",
    "formula": "S_V = \\frac{S_I}{R_g}",
    "stepByStep": "S_V = \\frac{4000\\text{ rad/A}}{50\\ \\Omega} = 80\\text{ rad/V}",
    "expectedValue": "80",
    "unit": "\\text{rad/V}",
    "examSignificance": "Angular deflection per volt applied across coil."
  },
  {
    "id": "test-u",
    "title": "Test U \u2014 Galvanometer to Ammeter Shunt",
    "module": "galvanometer",
    "given": "I_g = 2\\text{ mA} = 0.002\\text{ A}, \\ R_g = 50\\ \\Omega, \\ I = 0.5\\text{ A}",
    "formula": "S = \\frac{I_g R_g}{I - I_g}",
    "stepByStep": "S = \\frac{0.002\\times 50}{0.5 - 0.002} = \\frac{0.1}{0.498} \\approx 0.200803\\ \\Omega",
    "expectedValue": "0.200803",
    "unit": "\\Omega",
    "examSignificance": "Parallel low-resistance shunt bypasses 99.6% of current around coil."
  },
  {
    "id": "test-v",
    "title": "Test V \u2014 Galvanometer to Voltmeter Multiplier",
    "module": "galvanometer",
    "given": "I_g = 2\\text{ mA} = 0.002\\text{ A}, \\ R_g = 50\\ \\Omega, \\ V = 10\\text{ V}",
    "formula": "R_s = \\frac{V}{I_g} - R_g",
    "stepByStep": "R_s = \\frac{10}{0.002} - 50 = 5000 - 50 = 4950\\ \\Omega",
    "expectedValue": "4950",
    "unit": "\\Omega",
    "examSignificance": "Series high-resistance multiplier drops 9.9 V, leaving 0.1 V across coil."
  },
  {
    "id": "test-w",
    "title": "Test W \u2014 3D Vector Cross-Product Force Direction",
    "module": "magnetic-force",
    "given": "\\vec{v} = v\\hat{i} \\text{ (along +x)}, \\ \\vec{B} = B\\hat{j} \\text{ (along +y)}",
    "formula": "\\vec{F}_B = q(\\vec{v}\\times\\vec{B}) = q v B (\\hat{i}\\times\\hat{j}) = q v B\\hat{k}",
    "stepByStep": "\\text{For positive charge } (q > 0): \\vec{F}_B = +q v B\\hat{k} \\text{ (along +z)}.\\newline\\text{For electron } (q = -e): \\vec{F}_B = -e v B\\hat{k} \\text{ (along -z)}.",
    "expectedValue": "+z for q>0, -z for q<0",
    "unit": "\\text{direction}",
    "examSignificance": "Demonstrates right-hand cross product rule and sign reversal for electrons."
  },
  {
    "id": "test-x",
    "title": "Test X \u2014 Work Done and Kinetic Energy Conservation",
    "module": "magnetic-force",
    "given": "\\text{Point charge moving in static uniform } \\vec{B} \\text{ with no other forces}",
    "formula": "W = \\int \\vec{F}_B \\cdot d\\vec{r} = \\int (\\vec{F}_B \\cdot \\vec{v})\\,dt = 0",
    "stepByStep": "\\vec{F}_B \\perp \\vec{v} \\implies \\vec{F}_B \\cdot \\vec{v} = 0 \\implies W = 0 \\implies \\Delta K = 0 \\implies v(t) = v_0 = \\text{const}",
    "expectedValue": "0 J (speed constant)",
    "unit": "\\text{J}",
    "examSignificance": "Proves speed magnitude and kinetic energy are strictly invariant."
  },
  {
    "id": "test-y",
    "title": "Test Y \u2014 Magnetic Moment and Loop Current Reversal",
    "module": "torque-loop",
    "given": "\\text{Current in planar loop reversed: } I \\to -I",
    "formula": "\\vec{m} = N I \\vec{A} \\to -\\vec{m}, \\quad \\vec{\\tau} = \\vec{m}\\times\\vec{B} \\to -\\vec{\\tau}",
    "stepByStep": "\\text{Reversing current reverses vector } \\vec{m}. \\text{ For fixed } \\vec{B}, \\text{ the torque vector } \\vec{\\tau} \\text{ reverses by 180}^\\circ.",
    "expectedValue": "Reversed direction",
    "unit": "\\text{vector reversal}",
    "examSignificance": "Direct directional coupling between current direction, dipole vector, and torque."
  },
  {
    "id": "test-z",
    "title": "Test Z \u2014 Invalid and Boundary Conditions Handling",
    "module": "magnetic-force",
    "given": "q = 0 \\text{ (neutron)}, \\ v = 0 \\text{ (resting charge)}, \\ \\vec{v} \\parallel \\vec{B}, \\ I_{\\text{target}} \\le I_g",
    "formula": "F_B = 0, \\ S \\to \\text{undefined when } I \\le I_g",
    "stepByStep": "q = 0 \\implies F_B = 0;\\newline v = 0 \\implies F_B = 0;\\newline \\vec{v} \\parallel \\vec{B} \\implies F_B = 0;\\newline \\text{Ammeter shunt requires } I > I_g \\text{ to avoid division by zero or negative resistance.}",
    "expectedValue": "Handled robustly",
    "unit": "\\text{validity gates}",
    "examSignificance": "Ensures numeric and mathematical bounds prevent division by zero, NaNs, or physical contradictions."
  }
];


// ── MASTER REFERENCE TABLES (UNIFIED SCHEMA ADAPTER) ───────────────────────
export interface MasterReferenceTable {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
  keyTakeaway: string;
}

function adaptObjectTable(
  id: string,
  title: string,
  subtitle: string,
  data: any[],
  keyTakeaway: string
): MasterReferenceTable {
  if (!data || data.length === 0) return { id, title, subtitle, headers: [], rows: [], keyTakeaway };
  const keys = Object.keys(data[0]);
  const headers = keys.map(k => k.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase()));
  const rows = data.map(item => keys.map(k => String(item[k] ?? '')));
  return { id, title, subtitle, headers, rows, keyTakeaway };
}

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  adaptObjectTable('t01', 'T01: Magnetic Lorentz Force Master', 'Vector cross products, work done, and directional rules', TABLE_01_MAGNETIC_FORCE, 'Magnetic force is perpendicular to velocity and does zero work on a charged particle.'),
  adaptObjectTable('t02', 'T02: Motion of Charged Particles in B-field', 'Circular orbits, cyclotron frequency, and helical trajectories', TABLE_02_CHARGED_PARTICLE_MOTION, 'Cyclotron frequency is independent of particle speed and orbital radius.'),
  adaptObjectTable('t03', 'T03: Biot-Savart Law Geometries', 'Line currents, circular arcs, loops, and symmetry arguments', TABLE_03_BIOT_SAVART, 'B-field decreases as 1/r for infinite wires and 1/r^3 along dipole axes at large distances.'),
  adaptObjectTable('t04', 'T04: Circular Current Loop Magnetic Field', 'Axial field, central field, and Helmholtz coils configuration', TABLE_04_CIRCULAR_LOOP, 'Center of circular loop has B = mu_0 I / (2R); field along axis varies as (R^2 + x^2)^(-3/2).'),
  adaptObjectTable('t05', 'T05: Ampere Circuital Law Applications', 'Solenoids, toroids, thick wires, and coaxial cables', TABLE_05_AMPERES_LAW, 'Ampere law requires high spatial symmetry to extract B algebraically outside line integrals.'),
  adaptObjectTable('t06', 'T06: Ideal vs Finite Solenoids', 'Internal axial field, edge fringing, and end-face field drop', TABLE_06_SOLENOID, 'Field at the end of a long solenoid is exactly half the central value: B_end = 0.5 mu_0 n I.'),
  adaptObjectTable('t07', 'T07: Parallel Currents & Ampere Definition', 'Attractive vs repulsive forces, force per unit length, and SI standard', TABLE_07_PARALLEL_CURRENTS, 'Parallel currents attract; antiparallel currents repel. Defines the SI ampere via 2 x 10^-7 N/m.'),
  adaptObjectTable('t08', 'T08: Magnetic Dipole Torque & Potential Energy', 'Vector torque, stable vs unstable equilibrium, and work required to rotate', TABLE_08_MAGNETIC_DIPOLE, 'Stable equilibrium at theta = 0 (U = -mB); unstable equilibrium at theta = 180 deg (U = +mB).'),
  adaptObjectTable('t09', 'T09: Moving Coil Galvanometer Conversions', 'Current sensitivity, voltage sensitivity, ammeter shunt, and voltmeter multiplier', TABLE_09_GALVANOMETER, 'Ammeter requires low shunt S in parallel; voltmeter requires large multiplier R in series.')
];


export const NUMERICAL_TESTS = VERIFIED_TEST_CASES.map(t => ({
  id: t.id,
  title: t.title,
  formula: t.formula,
  given: t.given,
  calculation: (t as any).calculation || (t as any).stepByStep || '',
  result: String((t as any).result || (t as any).expectedValue || ''),
  unit: t.unit,
  keyTakeaway: (t as any).keyTakeaway || (t as any).examSignificance || ''
}));
