// Chapter 22: Electromagnetic Waves — Formula Vault Data
// Auto-generated production dataset conforming strictly to IISER IAT syllabus

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface VaultEntry {
  id: string;
  title: string;
  module: string;
  moduleId: number;
  category: string;
  type: 'definition' | 'law' | 'theorem' | 'formula' | 'application' | 'rule';
  latex: string;
  description: string;
  variables: FormulaVariable[];
  validity: string[];
  derivedFrom?: string;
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
  calculation: string;
  result: string;
  unit: string;
  keyTakeaway: string;
}

export interface Table01_DisplacementCurrentItem {
  concept: string;
  symbol: string;
  formula: string;
  siUnit: string;
  physicalSignificance: string;
}

export interface Table02_ChargingCapacitorItem {
  parameter: string;
  symbol: string;
  formula: string;
  siUnit: string;
  ruleOrBehavior: string;
}

export interface Table03_EMWFundamentalsItem {
  quantity: string;
  symbol: string;
  formula: string;
  siUnit: string;
  keyRule: string;
}

export interface Table04_FieldsRelationsItem {
  property: string;
  symbol: string;
  formula: string;
  siUnit: string;
  examSignificance: string;
}

export interface Table05_EnergyIntensityItem {
  metric: string;
  symbol: string;
  formula: string;
  siUnit: string;
  physicalMeaning: string;
}

export interface Table06_EMSpectrumItem {
  band: string;
  wavelengthRange: string;
  frequencyRange: string;
  typicalSources: string;
  primaryApplications: string;
}

export interface Table07_VisibleLightItem {
  color: string;
  approxWavelength: string;
  approxFrequency: string;
  photonEnergy: string;
  dispersionBehavior: string;
}

export interface Table08_SpectrumApplicationsItem {
  technology: string;
  primaryBand: string;
  operatingFrequencies: string;
  physicalPrinciple: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: "displacement-current",
    number: 1,
    title: "Displacement Current",
    shortTitle: "Displacement Current",
    description: "Maxwell's correction to Ampère's circuital law, electric flux dynamics, charging capacitor experiment, conduction vs displacement current, and gap magnetic fields.",
    cardCount: 30
  },
  {
    id: "em-waves",
    number: 2,
    title: "Electromagnetic Waves",
    shortTitle: "EM Waves & Properties",
    description: "Transverse wave nature, coupled E and B oscillations, wave propagation direction, speed in vacuum and media, wave equations, energy density, Poynting vector, intensity, and radiation pressure.",
    cardCount: 50
  },
  {
    id: "em-spectrum",
    number: 3,
    title: "Electromagnetic Spectrum",
    shortTitle: "EM Spectrum",
    description: "Continuous electromagnetic spectrum across all 7 bands from radio to gamma radiation, frequencies, wavelengths, production sources, applications, visible light, and photon energy relations.",
    cardCount: 15
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "emw-01",
    "title": "Definition of Displacement Current",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "definition",
    "latex": "I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}",
    "description": "Maxwell's displacement current represents the effective current arising from a time-varying electric displacement field in vacuum, measured in amperes.",
    "variables": [
      {
        "symbol": "I_d",
        "meaning": "Displacement current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Permittivity of free space",
        "unit": "\\text{F/m} \\text{ or } \\text{C}^2/(\\text{N}\\cdot\\text{m}^2)"
      },
      {
        "symbol": "\\Phi_E",
        "meaning": "Electric flux through oriented surface",
        "unit": "\\text{V}\\cdot\\text{m} \\text{ or } \\text{N}\\cdot\\text{m}^2/\\text{C}"
      },
      {
        "symbol": "t",
        "meaning": "Time",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Valid in vacuum or free space",
      "Signed electric flux through a chosen oriented open surface",
      "Time-dependent electric field"
    ],
    "derivedFrom": "Maxwell's continuity equation and Ampère's circuital law correction",
    "examApplication": "Used to compute effective gap current in capacitors and establish symmetry between electric and magnetic inductions.",
    "iiserTips": "Remember: displacement current has the exact same SI unit (amperes) as conduction current, but involves NO physical charge transport across a vacuum gap.",
    "commonTrap": "Confusing displacement current with actual electron motion through the dielectric or vacuum gap.",
    "crossRefs": [
      "emw-02",
      "emw-13",
      "emw-11"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-02",
    "title": "Electric Flux Surface Integral",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "definition",
    "latex": "\\Phi_E = \\int_S \\vec{E} \\cdot d\\vec{A}",
    "description": "The net electric flux passing through an oriented spatial surface S bounded by a closed Amperian loop C.",
    "variables": [
      {
        "symbol": "\\Phi_E",
        "meaning": "Electric flux",
        "unit": "\\text{V}\\cdot\\text{m}"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "\\text{V/m} \\text{ or } \\text{N/C}"
      },
      {
        "symbol": "d\\vec{A}",
        "meaning": "Infinitesimal oriented area element",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Surface orientation must be consistent with the right-hand rule around contour C",
      "General 3D spatial surfaces"
    ],
    "examApplication": "Fundamental step in calculating displacement current through arbitrary surfaces spanning an Amperian contour.",
    "iiserTips": "Surface orientation determines the sign of electric flux. Reversing surface normal reverses the sign of dPhi_E/dt.",
    "commonTrap": "Confusing electric flux Phi_E (V·m) with magnetic flux Phi_B (Wb = T·m²).",
    "crossRefs": [
      "emw-01",
      "emw-03"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-03",
    "title": "Electric Flux for Uniform Spatially Flat Surface",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "\\Phi_E = E A \\cos\\theta",
    "description": "Electric flux through a flat plane surface of area A where the electric field E is spatially uniform.",
    "variables": [
      {
        "symbol": "\\Phi_E",
        "meaning": "Electric flux",
        "unit": "\\text{V}\\cdot\\text{m}"
      },
      {
        "symbol": "E",
        "meaning": "Electric field magnitude",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "A",
        "meaning": "Surface area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between electric field and surface normal",
        "unit": "\\text{rad} \\text{ or deg}"
      }
    ],
    "validity": [
      "Spatially uniform electric field",
      "Flat planar surface",
      "theta is angle with surface normal vector, NOT surface plane"
    ],
    "examApplication": "Standard calculation for parallel-plate capacitor gap where field lines are perpendicular to plates (theta = 0, cos theta = 1).",
    "iiserTips": "When field is perpendicular to plates, theta = 0 deg and Phi_E = EA. When parallel to surface, theta = 90 deg and Phi_E = 0.",
    "commonTrap": "Using the angle between the electric field and the plate surface instead of the area normal vector.",
    "crossRefs": [
      "emw-02",
      "emw-05"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-04",
    "title": "Average Displacement Current over Finite Interval",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "I_{d,\\text{avg}} = \\varepsilon_0 \\frac{\\Delta\\Phi_E}{\\Delta t}",
    "description": "Time-averaged displacement current across a macroscopic finite duration Delta t.",
    "variables": [
      {
        "symbol": "I_{d,\\text{avg}}",
        "meaning": "Average displacement current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\Delta\\Phi_E",
        "meaning": "Change in electric flux",
        "unit": "\\text{V}\\cdot\\text{m}"
      },
      {
        "symbol": "\\Delta t",
        "meaning": "Elapsed time duration",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Constant epsilon_0 over time interval",
      "Finite discrete time intervals"
    ],
    "examApplication": "Used in numerical problems with linear charging ramps or step transients.",
    "crossRefs": [
      "emw-01"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-05",
    "title": "Displacement Current in Uniform Electric Field",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "I_d = \\varepsilon_0 A \\frac{dE}{dt}",
    "description": "Displacement current through a fixed planar area A perpendicular to a time-varying uniform electric field.",
    "variables": [
      {
        "symbol": "I_d",
        "meaning": "Displacement current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "A",
        "meaning": "Cross-sectional area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "dE/dt",
        "meaning": "Time rate of change of electric field",
        "unit": "\\text{V}/(\\text{m}\\cdot\\text{s})"
      }
    ],
    "validity": [
      "Fixed surface area A (dA/dt = 0)",
      "Electric field perpendicular to area normal (theta = 0)",
      "Spatially uniform electric field over area A"
    ],
    "examApplication": "Primary formula for calculating displacement current in parallel-plate capacitor problems where dE/dt is given.",
    "iiserTips": "Notice the direct proportionality: doubling plate area or doubling dE/dt doubles the displacement current.",
    "commonTrap": "Forgetting epsilon_0 (8.854e-12) when multiplying A and dE/dt.",
    "crossRefs": [
      "emw-01",
      "emw-07"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-06",
    "title": "Electric Field inside Parallel-Plate Capacitor",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "E = \\frac{V_C}{d}",
    "description": "Electric field between two flat parallel plates separated by distance d with potential difference V_C.",
    "variables": [
      {
        "symbol": "E",
        "meaning": "Electric field strength",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "V_C",
        "meaning": "Instantaneous voltage across capacitor plates",
        "unit": "\\text{V}"
      },
      {
        "symbol": "d",
        "meaning": "Plate separation distance",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Ideal parallel plates with negligible edge fringing",
      "Uniform dielectric or vacuum between plates"
    ],
    "examApplication": "Relates electric field dynamics directly to measurable circuit voltage.",
    "crossRefs": [
      "emw-05",
      "emw-07"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-07",
    "title": "Displacement Current from Voltage Slew Rate",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "I_d = \\frac{\\varepsilon_0 A}{d} \\frac{dV_C}{dt}",
    "description": "Displacement current expressed through capacitor plate geometry and the rate of change of plate potential difference.",
    "variables": [
      {
        "symbol": "I_d",
        "meaning": "Displacement current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "A",
        "meaning": "Plate area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "d",
        "meaning": "Plate spacing",
        "unit": "\\text{m}"
      },
      {
        "symbol": "dV_C/dt",
        "meaning": "Voltage rate of change (slew rate)",
        "unit": "\\text{V/s}"
      }
    ],
    "validity": [
      "Rigid plates (fixed A and d)",
      "Vacuum gap between plates"
    ],
    "examApplication": "Directly links Maxwell's field theory with circuit laboratory measurements.",
    "crossRefs": [
      "emw-08",
      "emw-09"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-08",
    "title": "Capacitance of Vacuum Parallel-Plate Capacitor",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "definition",
    "latex": "C = \\frac{\\varepsilon_0 A}{d}",
    "description": "Geometric electrostatic capacitance of an ideal vacuum-spaced parallel-plate capacitor.",
    "variables": [
      {
        "symbol": "C",
        "meaning": "Capacitance",
        "unit": "\\text{F} \\text{ (Farad)}"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Vacuum permittivity",
        "unit": "\\text{F/m}"
      },
      {
        "symbol": "A",
        "meaning": "Plate area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "d",
        "meaning": "Separation distance",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Vacuum gap",
      "Negligible fringing effects (d << sqrt(A))"
    ],
    "examApplication": "Constitutive parameter connecting voltage dynamics to charge and displacement current.",
    "crossRefs": [
      "emw-07",
      "emw-09"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-09",
    "title": "Displacement Current in Terms of Capacitance",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "I_d = C \\frac{dV_C}{dt}",
    "description": "Total displacement current flowing through the dielectric gap of a capacitor of capacitance C.",
    "variables": [
      {
        "symbol": "I_d",
        "meaning": "Displacement current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "C",
        "meaning": "Capacitance",
        "unit": "\\text{F}"
      },
      {
        "symbol": "dV_C/dt",
        "meaning": "Capacitor voltage time derivative",
        "unit": "\\text{V/s}"
      }
    ],
    "validity": [
      "Fixed capacitance C (time-invariant geometry)",
      "Quasistatic charging regime"
    ],
    "examApplication": "High-yield formula: allows calculating gap displacement current immediately from C and dV/dt without dealing with E and A explicitly.",
    "iiserTips": "Given C = 2 microfarads and dV/dt = 3 V/s, I_d = 2e-6 * 3 = 6 microamperes instantly!",
    "crossRefs": [
      "emw-07",
      "emw-10",
      "emw-11"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-10",
    "title": "Conduction Charging Current in Connecting Wires",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "I_c = \\frac{dQ}{dt} = C \\frac{dV_C}{dt}",
    "description": "Conduction current delivering physical electric charge carriers through the metallic wires to the capacitor plates.",
    "variables": [
      {
        "symbol": "I_c",
        "meaning": "Conduction current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "Q",
        "meaning": "Accumulated charge on plate",
        "unit": "\\text{C}"
      },
      {
        "symbol": "t",
        "meaning": "Time",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Ohmic metallic leads",
      "Quasistatic conservation of charge"
    ],
    "examApplication": "Used to compare wire current with gap displacement current during capacitor transients.",
    "crossRefs": [
      "emw-09",
      "emw-11"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-11",
    "title": "Equality of Conduction and Displacement Current",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "theorem",
    "latex": "I_c = I_d",
    "description": "In an ideal circuit with a charging or discharging capacitor, the conduction current in the external lead wires equals the displacement current in the gap at every instant.",
    "variables": [
      {
        "symbol": "I_c",
        "meaning": "Conduction current in lead wires",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_d",
        "meaning": "Displacement current in capacitor gap",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Ideal capacitor with negligible leak resistance",
      "Matching positive direction conventions"
    ],
    "examApplication": "Frequent IISER IAT conceptual question: 'What is the displacement current between the plates when charging current in the wire is 2 A?' The answer is exactly 2 A!",
    "iiserTips": "This equality ensures that Kirchhoff's current law and Ampère's circuital law remain unbroken across capacitor gaps.",
    "commonTrap": "Thinking that because air/vacuum is an insulator, the current across the gap is zero.",
    "crossRefs": [
      "emw-01",
      "emw-10",
      "emw-13"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-12",
    "title": "Ampère's Original Circuital Law (Incomplete Form)",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "law",
    "latex": "\\oint_C \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{c,\\text{enc}}",
    "description": "Ampère's original circuital law relating magnetic field circulation to enclosed conduction current, valid ONLY for steady, time-invariant electric currents.",
    "variables": [
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "d\\vec{l}",
        "meaning": "Contour path element",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space",
        "unit": "\\text{H/m} \\text{ or } \\text{T}\\cdot\\text{m/A}"
      },
      {
        "symbol": "I_{c,\\text{enc}}",
        "meaning": "Enclosed conduction current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "STRICTLY RESTRICTED to steady DC currents (dE/dt = 0)",
      "Incomplete and mathematically inconsistent for time-varying fields"
    ],
    "examApplication": "Historical baseline demonstrating why Maxwell had to introduce displacement current.",
    "commonTrap": "Applying this original form to a charging capacitor, which leads to the famous surface paradox.",
    "crossRefs": [
      "emw-13",
      "emw-19"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-13",
    "title": "Ampère–Maxwell Law (Integral Form in Vacuum)",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "law",
    "latex": "\\oint_C \\vec{B} \\cdot d\\vec{l} = \\mu_0 \\left( I_{c,\\text{enc}} + \\varepsilon_0 \\frac{d\\Phi_E}{dt} \\right)",
    "description": "Maxwell's generalized circuital law stating that the circulation of magnetic field around any closed contour C equals mu_0 times the sum of conduction and displacement currents enclosed by that contour.",
    "variables": [
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field vector",
        "unit": "\\text{T}"
      },
      {
        "symbol": "d\\vec{l}",
        "meaning": "Infinitesimal directed path element along contour C",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Vacuum magnetic permeability",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "I_{c,\\text{enc}}",
        "meaning": "Enclosed conduction current piercing surface S",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Vacuum electric permittivity",
        "unit": "\\text{F/m}"
      },
      {
        "symbol": "d\\Phi_E/dt",
        "meaning": "Rate of change of electric flux through surface S",
        "unit": "\\text{V}\\cdot\\text{m/s}"
      }
    ],
    "validity": [
      "Universally valid for all time-dependent and steady electromagnetic fields in vacuum",
      "Surface S must be bounded by contour C",
      "Consistent right-hand rule orientation between contour C and surface normal"
    ],
    "examApplication": "Fourth Maxwell equation; core foundation for the existence of propagating electromagnetic waves.",
    "iiserTips": "Both I_c and dPhi_E/dt refer to the SAME spanning surface S bounded by loop C. If surface cuts wire, dPhi_E/dt=0 and I_c=I. If surface passes through gap, I_c=0 and eps_0 dPhi_E/dt=I.",
    "commonTrap": "Double counting: never add full wire conduction current AND full gap displacement current on a single surface.",
    "crossRefs": [
      "emw-01",
      "emw-14",
      "emw-15"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-14",
    "title": "Total Enclosed Effective Current",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "definition",
    "latex": "I_{\\text{total,enc}} = I_{c,\\text{enc}} + I_{d,\\text{enc}}",
    "description": "The unified total effective current enclosed by an Amperian contour, combining free carrier transport and dielectric displacement flux.",
    "variables": [
      {
        "symbol": "I_{\\text{total,enc}}",
        "meaning": "Total enclosed effective current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_{c,\\text{enc}}",
        "meaning": "Enclosed conduction current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_{d,\\text{enc}}",
        "meaning": "Enclosed displacement current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Both components evaluated across identical oriented surface S"
    ],
    "examApplication": "Compact formulation: oint B.dl = mu_0 * I_{total,enc}.",
    "crossRefs": [
      "emw-13"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-15",
    "title": "Ampère–Maxwell Law (Differential Form in Vacuum)",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "law",
    "latex": "\\nabla \\times \\vec{B} = \\mu_0 \\vec{J}_c + \\mu_0 \\varepsilon_0 \\frac{\\partial\\vec{E}}{\\partial t}",
    "description": "Local point-form Maxwell equation relating the curl of the magnetic field to local conduction current density and time-varying electric field.",
    "variables": [
      {
        "symbol": "\\nabla \\times \\vec{B}",
        "meaning": "Curl of magnetic field",
        "unit": "\\text{T/m}"
      },
      {
        "symbol": "\\vec{J}_c",
        "meaning": "Conduction current density vector",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "\\partial\\vec{E}/\\partial t",
        "meaning": "Partial time derivative of electric field",
        "unit": "\\text{V}/(\\text{m}\\cdot\\text{s})"
      }
    ],
    "validity": [
      "Differential point form in vacuum",
      "Differentiable spatial and temporal field profiles"
    ],
    "examApplication": "Directly proves that a changing electric field creates a circulating magnetic field in surrounding space.",
    "crossRefs": [
      "emw-13",
      "emw-16"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-16",
    "title": "Vacuum Displacement Current Density",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "definition",
    "latex": "\\vec{J}_d = \\varepsilon_0 \\frac{\\partial\\vec{E}}{\\partial t}",
    "description": "Displacement current per unit cross-sectional area in vacuum, measured in A/m².",
    "variables": [
      {
        "symbol": "\\vec{J}_d",
        "meaning": "Displacement current density",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Vacuum permittivity",
        "unit": "\\text{F/m}"
      },
      {
        "symbol": "\\partial\\vec{E}/\\partial t",
        "meaning": "Rate of change of electric field",
        "unit": "\\text{V}/(\\text{m}\\cdot\\text{s})"
      }
    ],
    "validity": [
      "Vacuum or air medium",
      "Point vector quantity"
    ],
    "examApplication": "Integration over area gives total displacement current: I_d = int J_d . dA.",
    "crossRefs": [
      "emw-01",
      "emw-15",
      "emw-17"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-17",
    "title": "Macroscopic Displacement Current Density in Matter",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "definition",
    "latex": "\\vec{J}_d = \\frac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0 \\frac{\\partial\\vec{E}}{\\partial t} + \\frac{\\partial\\vec{P}}{\\partial t}",
    "description": "General displacement current density in a material medium, comprising vacuum displacement and polarization current density dP/dt.",
    "variables": [
      {
        "symbol": "\\vec{J}_d",
        "meaning": "General displacement current density",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "\\vec{D}",
        "meaning": "Electric displacement field",
        "unit": "\\text{C/m}^2"
      },
      {
        "symbol": "\\vec{P}",
        "meaning": "Electric polarization vector of dielectric",
        "unit": "\\text{C/m}^2"
      }
    ],
    "validity": [
      "Dielectric and polarizable material media",
      "Macroscopic spatial averaging"
    ],
    "examApplication": "Explains why capacitors with dielectrics have enhanced displacement currents due to bound charge polarization oscillations.",
    "crossRefs": [
      "emw-16",
      "emw-18"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-18",
    "title": "Ampère–Maxwell Law in Macroscopic Matter",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "law",
    "latex": "\\oint_C \\vec{H} \\cdot d\\vec{l} = I_{\\text{free,enc}} + \\frac{d}{dt} \\int_S \\vec{D} \\cdot d\\vec{A}",
    "description": "Macroscopic formulation using magnetic auxiliary field H and electric displacement D in material environments.",
    "variables": [
      {
        "symbol": "\\vec{H}",
        "meaning": "Magnetic field intensity (auxiliary field)",
        "unit": "\\text{A/m}"
      },
      {
        "symbol": "I_{\\text{free,enc}}",
        "meaning": "Enclosed true free conduction current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "\\vec{D}",
        "meaning": "Electric displacement field",
        "unit": "\\text{C/m}^2"
      }
    ],
    "validity": [
      "Arbitrary material media (linear or non-linear)",
      "Bound currents absorbed into H and D fields"
    ],
    "examApplication": "Advanced conceptual reference for physics Olympiad and deep conceptual questions.",
    "crossRefs": [
      "emw-13",
      "emw-17"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-19",
    "title": "Surface Paradox Resolution in Charging Capacitor",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "theorem",
    "latex": "\\oint_C \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_c \\quad (\\text{Surface 1}) = \\mu_0 I_d \\quad (\\text{Surface 2})",
    "description": "Maxwell's correction ensures that the circulation of B around loop C is identical whether computed across a flat surface piercing the wire or a bulging surface passing through the capacitor gap.",
    "variables": [
      {
        "symbol": "C",
        "meaning": "Amperian circular loop around wire",
        "unit": "\\text{contour}"
      },
      {
        "symbol": "\\text{Surface 1}",
        "meaning": "Flat circular disk cutting the conducting wire",
        "unit": "\\text{surface}"
      },
      {
        "symbol": "\\text{Surface 2}",
        "meaning": "Bulging balloon surface passing between capacitor plates",
        "unit": "\\text{surface}"
      }
    ],
    "validity": [
      "Same boundary contour C for both surfaces",
      "Ideal charging capacitor model"
    ],
    "examApplication": "The definitive paradox that led Maxwell to discover displacement current and unify electricity with magnetism.",
    "iiserTips": "Surface 1 has I_c = I and dPhi_E/dt = 0 -> enclosed = I. Surface 2 has I_c = 0 and dPhi_E/dt = I/eps_0 -> enclosed = I. Both yield EXACTLY the same magnetic circulation!",
    "crossRefs": [
      "emw-11",
      "emw-13",
      "emw-20"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-20",
    "title": "Strict Prohibition of Current Double Counting",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "rule",
    "latex": "I_{\\text{enclosed}}(S_1) = I_c \\neq I_c + I_d, \\quad I_{\\text{enclosed}}(S_2) = I_d \\neq I_c + I_d",
    "description": "Fundamental scientific rule: on any single properly chosen surface, you never add both wire conduction current and gap displacement current.",
    "variables": [
      {
        "symbol": "S_1",
        "meaning": "Wire-pierced surface",
        "unit": "\\text{surface}"
      },
      {
        "symbol": "S_2",
        "meaning": "Gap-crossing surface",
        "unit": "\\text{surface}"
      }
    ],
    "validity": [
      "Universally required to prevent unphysical doubled magnetic fields"
    ],
    "examApplication": "High-severity exam trap: students erroneously add I_c + I_d on Surface 1 to get 2I.",
    "commonTrap": "Claiming that total current is 2*I because conduction is I and displacement is I.",
    "crossRefs": [
      "emw-13",
      "emw-19"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-21",
    "title": "Zero Conduction Current across Vacuum Gap",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "rule",
    "latex": "I_c(\\text{vacuum gap}) = 0, \\quad I_d(\\text{vacuum gap}) = I_{\\text{wire}}",
    "description": "In an ideal capacitor with a vacuum or perfect dielectric gap, the conduction current through the gap is strictly zero, while displacement current accounts for 100% of the effective current.",
    "variables": [
      {
        "symbol": "I_c(\\text{gap})",
        "meaning": "Conduction current in gap",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I_d(\\text{gap})",
        "meaning": "Displacement current in gap",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Vacuum or ideal lossless dielectric gap (no free carriers, no spark breakdown)"
    ],
    "examApplication": "Essential for multiple-choice questions assessing conceptual understanding of displacement current.",
    "crossRefs": [
      "emw-01",
      "emw-11"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-22",
    "title": "Static Electric Field Limit",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "rule",
    "latex": "\\frac{\\partial\\vec{E}}{\\partial t} = 0 \\implies \\vec{J}_d = 0, \\quad I_d = 0",
    "description": "When the electric field is static (constant in time), the displacement current density vanishes identically, reducing the Ampère-Maxwell law to Ampère's original steady-state law.",
    "variables": [
      {
        "symbol": "\\partial\\vec{E}/\\partial t",
        "meaning": "Time derivative of electric field",
        "unit": "\\text{V}/(\\text{m}\\cdot\\text{s})"
      },
      {
        "symbol": "I_d",
        "meaning": "Displacement current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Electrostatic or magnetostatic DC regimes"
    ],
    "examApplication": "Once a capacitor is fully charged and current stops, dV/dt = 0, so I_d = 0 and magnetic field vanishes.",
    "crossRefs": [
      "emw-01",
      "emw-12"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-23",
    "title": "Magnetic Field Generation without Charge Transport",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "theorem",
    "latex": "\\oint_C \\vec{B} \\cdot d\\vec{l} = \\mu_0 \\varepsilon_0 \\frac{d\\Phi_E}{dt} \\quad (I_c = 0)",
    "description": "A time-varying electric flux alone generates a circulating magnetic field in free space even in the total absence of electric charges or conductors.",
    "variables": [
      {
        "symbol": "\\vec{B}",
        "meaning": "Induced magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "d\\Phi_E/dt",
        "meaning": "Rate of change of electric flux",
        "unit": "\\text{V}\\cdot\\text{m/s}"
      }
    ],
    "validity": [
      "Source-free regions with changing electric fields (e.g. capacitor gaps, propagating EM waves)"
    ],
    "examApplication": "Theoretical cornerstone proving that magnetic fields can be created by changing electric fields, exactly symmetric to Faraday's law.",
    "crossRefs": [
      "emw-13",
      "emw-33"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-24",
    "title": "Enclosed Displacement Current inside Circular Plates",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "I_{d,\\text{enc}}(r) = I \\frac{r^2}{R^2} \\quad (r \\le R)",
    "description": "Fraction of total displacement current enclosed by a coaxial circular Amperian loop of radius r inside circular capacitor plates of radius R.",
    "variables": [
      {
        "symbol": "I_{d,\\text{enc}}",
        "meaning": "Enclosed displacement current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "I",
        "meaning": "Total charging current entering capacitor",
        "unit": "\\text{A}"
      },
      {
        "symbol": "r",
        "meaning": "Radius of circular Amperian loop",
        "unit": "\\text{m}"
      },
      {
        "symbol": "R",
        "meaning": "Radius of circular capacitor plates",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Coaxial circular loop centered on plate axis",
      "Radius r <= R",
      "Uniform electric field distribution (no fringing)"
    ],
    "examApplication": "Key derivation step for calculating magnetic field B(r) inside the capacitor gap.",
    "crossRefs": [
      "emw-25"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-25",
    "title": "Magnetic Field inside Circular Capacitor Gap",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "B(r) = \\frac{\\mu_0 I r}{2\\pi R^2} \\quad (r \\le R)",
    "description": "Magnetic field magnitude at distance r from the central axis between circular parallel plates of radius R during charging by current I.",
    "variables": [
      {
        "symbol": "B(r)",
        "meaning": "Magnetic field at radial distance r",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "I",
        "meaning": "Charging current in external wire",
        "unit": "\\text{A}"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from center axis",
        "unit": "\\text{m}"
      },
      {
        "symbol": "R",
        "meaning": "Capacitor plate radius",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Circular plates of radius R with uniform charging rate",
      "Inside region: 0 <= r <= R",
      "Negligible fringing fields"
    ],
    "examApplication": "High-yield IISER IAT formula: B increases linearly with r from 0 at the center to maximum at the plate edge.",
    "iiserTips": "Notice the mathematical similarity to the magnetic field inside a thick solid cylindrical wire carrying uniform current!",
    "commonTrap": "Assuming B is constant inside the gap. B depends linearly on r!",
    "crossRefs": [
      "emw-24",
      "emw-26",
      "emw-27"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-26",
    "title": "Magnetic Field outside Circular Capacitor Gap",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "B(r) = \\frac{\\mu_0 I}{2\\pi r} \\quad (r \\ge R)",
    "description": "Magnetic field magnitude at distance r from the central axis outside the circular plates (r >= R).",
    "variables": [
      {
        "symbol": "B(r)",
        "meaning": "Magnetic field outside plates",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "I",
        "meaning": "Total charging current",
        "unit": "\\text{A}"
      },
      {
        "symbol": "r",
        "meaning": "Distance from axis (r >= R)",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Coaxial geometry with r >= R",
      "Idealized symmetric capacitor model"
    ],
    "examApplication": "Shows that outside the plates, the magnetic field is identical to that produced by an infinite straight wire carrying current I.",
    "iiserTips": "Outside the plates, the entire displacement current I is enclosed, so B(r) = mu_0*I / (2*pi*r).",
    "crossRefs": [
      "emw-25",
      "emw-28",
      "emw-29"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-27",
    "title": "Magnetic Field on Plate Central Axis",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "B(0) = 0",
    "description": "The magnetic field vanishes identically on the central symmetry axis of circular parallel plates.",
    "variables": [
      {
        "symbol": "B(0)",
        "meaning": "Magnetic field on central axis",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Axially symmetric circular plates"
    ],
    "examApplication": "Standard conceptual check: at r = 0, enclosed displacement current is zero, so B = 0.",
    "crossRefs": [
      "emw-25"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-28",
    "title": "Peak Magnetic Field at Plate Perimeter",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "formula",
    "latex": "B(R) = \\frac{\\mu_0 I}{2\\pi R}",
    "description": "Maximum magnetic field strength occurring exactly at the outer boundary rim (r = R) of circular capacitor plates.",
    "variables": [
      {
        "symbol": "B(R)",
        "meaning": "Peak magnetic field at perimeter",
        "unit": "\\text{T}"
      },
      {
        "symbol": "R",
        "meaning": "Plate radius",
        "unit": "\\text{m}"
      },
      {
        "symbol": "I",
        "meaning": "Charging current",
        "unit": "\\text{A}"
      }
    ],
    "validity": [
      "Boundary evaluation at r = R",
      "Continuous transition between internal linear ramp and external hyperbolic decay"
    ],
    "examApplication": "Calculates the maximum possible magnetic field created by a charging capacitor.",
    "crossRefs": [
      "emw-25",
      "emw-26"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-29",
    "title": "Radial Scaling of Magnetic Field",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "rule",
    "latex": "B(r) \\propto r \\quad (r \\le R), \\qquad B(r) \\propto \\frac{1}{r} \\quad (r \\ge R)",
    "description": "Summary of piecewise radial dependence: linearly increasing inside the plate radius, reaching peak at rim, and inversely decaying outside.",
    "variables": [
      {
        "symbol": "r",
        "meaning": "Radial distance from center axis",
        "unit": "\\text{m}"
      },
      {
        "symbol": "R",
        "meaning": "Plate radius",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Circular symmetric parallel-plate capacitor"
    ],
    "examApplication": "Frequently tested in IISER IAT graphical questions asking to identify the correct B vs r graph.",
    "crossRefs": [
      "emw-25",
      "emw-26",
      "emw-28"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-30",
    "title": "Right-Hand Grip Rule for Magnetic Field in Gap",
    "module": "Displacement Current",
    "moduleId": 1,
    "category": "Displacement Current",
    "type": "rule",
    "latex": "\\vec{B} \\text{ circulates according to right-hand grip rule around } \\vec{J}_d",
    "description": "Pointing the right-hand thumb along the displacement current vector (the direction in which electric field E is increasing) curls fingers along the circular lines of magnetic induction B.",
    "variables": [
      {
        "symbol": "\\vec{J}_d",
        "meaning": "Displacement current direction",
        "unit": "\\text{vector}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Circulating magnetic field direction",
        "unit": "\\text{vector}"
      }
    ],
    "validity": [
      "Right-handed coordinate system",
      "Increasing electric field points along +thumb"
    ],
    "examApplication": "Determines clockwise vs counterclockwise circulation of B between capacitor plates.",
    "iiserTips": "If the electric field is DECREASING (discharging capacitor), dE/dt is negative, so displacement current points OPPOSITE to E, reversing magnetic circulation!",
    "crossRefs": [
      "emw-01",
      "emw-15"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-31",
    "title": "Definition and Nature of Electromagnetic Waves",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Nature & Geometry",
    "type": "definition",
    "latex": "\\text{EM Wave: Synchronized, time-varying } \\vec{E} \\text{ and } \\vec{B} \\text{ fields propagating through space}",
    "description": "Electromagnetic waves are self-sustaining disturbances composed of coupled oscillating electric and magnetic fields capable of transporting energy across vacuum.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field vector",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Propagates in vacuum and material media",
      "Continuous spectrum from radio to gamma radiation"
    ],
    "examApplication": "Fundamental definition: light, radio, and X-rays are all forms of the exact same physical phenomenon.",
    "iiserTips": "Unlike mechanical waves (sound, water waves), EM waves require NO mechanical medium and travel fastest in pure vacuum.",
    "crossRefs": [
      "emw-35",
      "emw-36",
      "emw-39"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-32",
    "title": "Maxwell's Electromagnetic Unification Hypothesis",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Nature & Geometry",
    "type": "theorem",
    "latex": "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3.00 \\times 10^8 \\text{ m/s} \\implies \\text{Light is an Electromagnetic Wave}",
    "description": "James Clerk Maxwell derived that electromagnetic disturbances propagate at 1/sqrt(mu_0*eps_0), which matched the measured speed of light, unifying optics and electromagnetism.",
    "variables": [
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Permeability of free space",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Permittivity of free space",
        "unit": "\\text{F/m}"
      }
    ],
    "validity": [
      "Universal physical law in vacuum"
    ],
    "examApplication": "Foundational milestone in modern physics frequently tested in conceptual IAT questions.",
    "crossRefs": [
      "emw-39",
      "emw-40"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-33",
    "title": "Coupled Induction of Electric and Magnetic Fields",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Nature & Geometry",
    "type": "law",
    "latex": "\\nabla \\times \\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}, \\qquad \\nabla \\times \\vec{B} = \\mu_0\\varepsilon_0 \\frac{\\partial\\vec{E}}{\\partial t}",
    "description": "A time-varying magnetic field induces a circulating electric field (Faraday's law), while a time-varying electric field induces a circulating magnetic field (Ampère-Maxwell law).",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Source-free vacuum"
    ],
    "examApplication": "Explains why EM waves are self-propagating without needing physical charges once launched.",
    "crossRefs": [
      "emw-31",
      "emw-34"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-34",
    "title": "Source of Electromagnetic Radiation: Accelerating Charges",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Nature & Geometry",
    "type": "rule",
    "latex": "\\vec{a} = \\frac{d^2\\vec{r}}{dt^2} \\neq 0 \\implies \\text{Emission of EM Radiation}",
    "description": "Only accelerating or oscillating electric charges emit freely propagating electromagnetic radiation; static charges produce only static electric fields, and steady currents produce only steady magnetic fields.",
    "variables": [
      {
        "symbol": "\\vec{a}",
        "meaning": "Charge acceleration vector",
        "unit": "\\text{m/s}^2"
      }
    ],
    "validity": [
      "Classical electrodynamics (Larmor radiation principle)",
      "Non-zero charge acceleration"
    ],
    "examApplication": "Crucial distinction: A stationary charge produces static E; a charge moving with constant velocity produces static E and steady B; an accelerating charge radiates EM waves!",
    "iiserTips": "In transmitting antennas, alternating current causes electrons to oscillate with acceleration a(t), generating radio waves at that exact AC frequency.",
    "commonTrap": "Claiming that a charge moving at constant uniform velocity emits radiation.",
    "crossRefs": [
      "emw-31",
      "emw-85"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-35",
    "title": "Propagation in Vacuum without Material Medium",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Nature & Geometry",
    "type": "rule",
    "latex": "\\text{EM Waves propagate through empty space with zero matter: } \\rho = 0, \\; \\vec{J} = 0",
    "description": "Electromagnetic waves propagate through the physical vacuum because they are oscillations of electric and magnetic fields themselves, discarding the 19th-century luminiferous aether hypothesis.",
    "variables": [],
    "validity": [
      "Vacuum space"
    ],
    "examApplication": "Contrasted with sound waves which cannot propagate through vacuum.",
    "crossRefs": [
      "emw-31",
      "emw-39"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-36",
    "title": "Transverse Nature of Electromagnetic Waves",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Nature & Geometry",
    "type": "theorem",
    "latex": "\\vec{E} \\perp \\hat{k}, \\qquad \\vec{B} \\perp \\hat{k}, \\qquad \\vec{E} \\perp \\vec{B}",
    "description": "In an ideal plane electromagnetic wave, the electric field vector and the magnetic field vector are mutually perpendicular to each other and both are strictly perpendicular to the direction of wave propagation.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field vector",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\hat{k}",
        "meaning": "Unit vector in direction of wave propagation",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Plane electromagnetic wave in homogeneous isotropic medium or vacuum",
      "Far-field radiation zone"
    ],
    "examApplication": "High-frequency question in IISER IAT: Transverse nature is directly proven experimentally by polarization.",
    "iiserTips": "Remember: Sound in air is longitudinal (cannot be polarized); light is transverse (can be polarized).",
    "commonTrap": "Assuming that electric and magnetic fields have longitudinal components in free-space plane waves.",
    "crossRefs": [
      "emw-37",
      "emw-38",
      "emw-79"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-37",
    "title": "Direction of Wave Propagation Vector",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Nature & Geometry",
    "type": "law",
    "latex": "\\hat{k} = \\frac{\\vec{E} \\times \\vec{B}}{|\\vec{E} \\times \\vec{B}|}",
    "description": "The unit vector pointing in the direction of wave propagation is given by the cross product of the electric field vector and the magnetic field vector.",
    "variables": [
      {
        "symbol": "\\hat{k}",
        "meaning": "Propagation unit vector",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\vec{E} \\times \\vec{B}",
        "meaning": "Cross product of electric and magnetic fields",
        "unit": "\\text{V}\\cdot\\text{T/m}"
      }
    ],
    "validity": [
      "Forward-propagating wave",
      "Right-handed coordinate system"
    ],
    "examApplication": "If E is along +y and B is along +z, then y_hat x z_hat = +x_hat, so wave propagates along +x.",
    "iiserTips": "Curl your right-hand fingers from E towards B; your outstretched thumb points directly in the direction the wave travels!",
    "commonTrap": "Computing B cross E instead of E cross B, which gives the exact opposite direction.",
    "crossRefs": [
      "emw-36",
      "emw-38",
      "emw-44"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-38",
    "title": "Right-Handed Triad Geometry",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Nature & Geometry",
    "type": "rule",
    "latex": "\\hat{E} \\times \\hat{B} = \\hat{k}, \\qquad \\hat{B} \\times \\hat{k} = \\hat{E}, \\qquad \\hat{k} \\times \\hat{E} = \\hat{B}",
    "description": "The unit vectors along electric field, magnetic field, and wave propagation form a strict right-handed orthogonal coordinate triad.",
    "variables": [
      {
        "symbol": "\\hat{E}",
        "meaning": "Unit vector along electric field",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\hat{B}",
        "meaning": "Unit vector along magnetic field",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\hat{k}",
        "meaning": "Unit vector along wave direction",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Right-handed Cartesian coordinates in vacuum"
    ],
    "examApplication": "Rapid vector orientation questions in IISER IAT.",
    "crossRefs": [
      "emw-36",
      "emw-37"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-39",
    "title": "Maxwell's Electromagnetic Wave Speed in Vacuum",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "formula",
    "latex": "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}",
    "description": "The fundamental constant speed of electromagnetic waves in vacuum, determined entirely by the magnetic and electric constants of free space.",
    "variables": [
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Vacuum magnetic permeability",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Vacuum electric permittivity",
        "unit": "\\text{F/m}"
      }
    ],
    "validity": [
      "Pure vacuum",
      "Source-free space"
    ],
    "examApplication": "One of the most famous equations in physics; tested both conceptually and through dimensional analysis.",
    "iiserTips": "Dimensional formula of 1/sqrt(mu_0*eps_0) is simply [L T^-1] (velocity)!",
    "commonTrap": "Forgetting the square root or swapping mu_0 and eps_0.",
    "crossRefs": [
      "emw-32",
      "emw-40",
      "emw-59"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-40",
    "title": "Numerical Speed of Light",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "definition",
    "latex": "c = 299\\,792\\,458 \\text{ m/s} \\approx 3.00 \\times 10^8 \\text{ m/s}",
    "description": "Exact speed of light in vacuum defining the modern SI metre.",
    "variables": [
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Universal invariant constant"
    ],
    "examApplication": "Baseline constant used for all frequency-wavelength conversions.",
    "crossRefs": [
      "emw-39",
      "emw-49"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-41",
    "title": "Sinusoidal Electric Field Plane Wave Equation",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "formula",
    "latex": "E_y(x,t) = E_0 \\sin(kx - \\omega t + \\phi_0)",
    "description": "Instantaneous electric field component oscillating along the y-axis for a linearly polarized plane wave traveling in the +x direction.",
    "variables": [
      {
        "symbol": "E_y",
        "meaning": "Instantaneous electric field at position x and time t",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "E_0",
        "meaning": "Peak electric field amplitude",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "k",
        "meaning": "Wave number (propagation constant)",
        "unit": "\\text{rad/m}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "\\phi_0",
        "meaning": "Initial phase constant",
        "unit": "\\text{rad}"
      }
    ],
    "validity": [
      "Linearly polarized monochromatic plane wave",
      "Propagation along +x axis"
    ],
    "examApplication": "Standard equation for identifying wave direction, frequency, and wavelength in exam problems.",
    "iiserTips": "If the argument has (kx - omega*t), wave travels along +x. If it has (kx + omega*t), wave travels along -x!",
    "crossRefs": [
      "emw-42",
      "emw-43",
      "emw-44"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-42",
    "title": "Sinusoidal Magnetic Field Plane Wave Equation",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "formula",
    "latex": "B_z(x,t) = B_0 \\sin(kx - \\omega t + \\phi_0)",
    "description": "Instantaneous magnetic field component oscillating along the z-axis for the plane wave traveling in the +x direction.",
    "variables": [
      {
        "symbol": "B_z",
        "meaning": "Instantaneous magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "B_0",
        "meaning": "Peak magnetic field amplitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "k",
        "meaning": "Wave number",
        "unit": "\\text{rad/m}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "Conjugate magnetic wave to electric wave E_y",
      "Identical phase argument (kx - omega*t + phi_0)"
    ],
    "examApplication": "Paired with E_y to fully specify the state of an electromagnetic wave.",
    "crossRefs": [
      "emw-41",
      "emw-45",
      "emw-46"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-43",
    "title": "Wave Phase Function",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "definition",
    "latex": "\\psi(x,t) = kx - \\omega t + \\phi_0",
    "description": "The instantaneous phase of the sinusoidal wave describing points of constant wave state.",
    "variables": [
      {
        "symbol": "\\psi",
        "meaning": "Total wave phase angle",
        "unit": "\\text{rad}"
      },
      {
        "symbol": "k",
        "meaning": "Wave number",
        "unit": "\\text{rad/m}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "\\text{rad/s}"
      }
    ],
    "validity": [
      "Monochromatic plane wave"
    ],
    "examApplication": "Setting psi = constant and differentiating: k dx - omega dt = 0 -> dx/dt = omega/k = c (wave velocity).",
    "crossRefs": [
      "emw-41",
      "emw-54"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-44",
    "title": "Negative-x Direction Propagation Wave Equation",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "formula",
    "latex": "E_y(x,t) = E_0 \\sin(kx + \\omega t + \\phi_0), \\qquad B_z(x,t) = -B_0 \\sin(kx + \\omega t + \\phi_0)",
    "description": "Field components for a plane wave propagating backwards along the negative x-direction.",
    "variables": [
      {
        "symbol": "E_y",
        "meaning": "Electric field",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "B_z",
        "meaning": "Magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Propagation along -x axis",
      "Right-hand rule E x B = -x_hat"
    ],
    "examApplication": "Notice the negative sign on B_z: if E is along +y, B must oscillate along -z so that y_hat x (-z_hat) = -x_hat!",
    "iiserTips": "Common IISER trick: asking for the magnetic field expression when the wave travels backwards in -x direction.",
    "crossRefs": [
      "emw-37",
      "emw-41"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-45",
    "title": "In-Phase Oscillation of Electric and Magnetic Fields",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "theorem",
    "latex": "\\Delta\\phi = \\phi_E - \\phi_B = 0",
    "description": "In a vacuum plane electromagnetic wave, the electric and magnetic fields oscillate strictly in phase: they attain their positive peaks, negative peaks, and zero crossings at the exact same spatial locations and times.",
    "variables": [
      {
        "symbol": "\\Delta\\phi",
        "meaning": "Phase difference between E and B",
        "unit": "\\text{rad}"
      }
    ],
    "validity": [
      "Propagating plane wave in lossless medium or vacuum",
      "Linear polarization"
    ],
    "examApplication": "Frequent trap question: students falsely assume E and B are 90 degrees out of phase like in AC circuits or standing waves.",
    "commonTrap": "Claiming that E and B are out of phase by 90 degrees (pi/2). In a traveling vacuum wave, Delta phi = 0!",
    "crossRefs": [
      "emw-41",
      "emw-42",
      "emw-46"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-46",
    "title": "Electric and Magnetic Amplitude Relationship",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "theorem",
    "latex": "\\frac{E_0}{B_0} = c \\iff E_0 = c B_0",
    "description": "The ratio of the electric field amplitude to the magnetic field amplitude in a vacuum electromagnetic wave equals the speed of light c.",
    "variables": [
      {
        "symbol": "E_0",
        "meaning": "Electric field peak amplitude",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "B_0",
        "meaning": "Magnetic field peak amplitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Vacuum electromagnetic wave",
      "Plane wave approximation"
    ],
    "examApplication": "Given E_0 = 300 V/m, B_0 = 300 / (3e8) = 1e-6 T = 1 microtesla.",
    "iiserTips": "Because c is huge (~3e8 m/s), numerical values of E_0 in SI units are enormous compared to numerical values of B_0, but both contribute EQUALLY to wave energy!",
    "crossRefs": [
      "emw-47",
      "emw-48",
      "emw-66"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-47",
    "title": "Magnetic Field Amplitude Calculation",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "formula",
    "latex": "B_0 = \\frac{E_0}{c}",
    "description": "Calculates peak magnetic induction directly from peak electric field strength in vacuum.",
    "variables": [
      {
        "symbol": "B_0",
        "meaning": "Magnetic amplitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "E_0",
        "meaning": "Electric amplitude",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Vacuum plane wave"
    ],
    "examApplication": "Standard numerical calculation on every IISER IAT paper.",
    "crossRefs": [
      "emw-46"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-48",
    "title": "Instantaneous Field Component Relationship",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "formula",
    "latex": "E_y(x,t) = c B_z(x,t)",
    "description": "At every instant of time and at every point in space (outside simultaneous nodes where both are zero), the ratio of instantaneous transverse fields is exactly c.",
    "variables": [
      {
        "symbol": "E_y",
        "meaning": "Instantaneous electric field",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "B_z",
        "meaning": "Instantaneous magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Vacuum plane wave",
      "Linearly polarized along y and z"
    ],
    "examApplication": "Proves point-by-point synchrony of electric and magnetic fields.",
    "crossRefs": [
      "emw-45",
      "emw-46"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-49",
    "title": "Fundamental Wave Relation in Vacuum",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "formula",
    "latex": "c = f \\lambda",
    "description": "Relates the speed of light in vacuum to the frequency and wavelength of any electromagnetic wave.",
    "variables": [
      {
        "symbol": "c",
        "meaning": "Speed of light in vacuum",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "f",
        "meaning": "Linear frequency (also denoted \\nu)",
        "unit": "\\text{Hz} \\text{ (s}^{-1}\\text{)}"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "All electromagnetic waves in vacuum, from radio to gamma"
    ],
    "examApplication": "Primary conversion formula between wavelength and frequency.",
    "crossRefs": [
      "emw-50",
      "emw-51"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-50",
    "title": "Frequency from Wavelength",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "formula",
    "latex": "f = \\frac{c}{\\lambda}",
    "description": "Calculates electromagnetic wave frequency from known vacuum wavelength.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Vacuum propagation"
    ],
    "examApplication": "Example: For red light lambda = 600 nm, f = 3e8 / (600e-9) = 5.0e14 Hz = 500 THz.",
    "crossRefs": [
      "emw-49",
      "emw-51"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-51",
    "title": "Wavelength from Frequency",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "formula",
    "latex": "\\lambda = \\frac{c}{f}",
    "description": "Calculates electromagnetic wavelength from known linear frequency in vacuum.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "\\text{m}"
      },
      {
        "symbol": "f",
        "meaning": "Frequency",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Vacuum propagation"
    ],
    "examApplication": "Example: FM radio at 100 MHz has lambda = 3e8 / (100e6) = 3.0 m.",
    "crossRefs": [
      "emw-49",
      "emw-50"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-52",
    "title": "Angular Frequency",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "definition",
    "latex": "\\omega = 2\\pi f = \\frac{2\\pi}{T}",
    "description": "Rate of change of the wave phase angle with respect to time, measured in radians per second.",
    "variables": [
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "f",
        "meaning": "Linear frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "T",
        "meaning": "Time period",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Periodic sinusoidal waves"
    ],
    "examApplication": "Used in the phase argument (kx - omega*t).",
    "commonTrap": "Confusing angular frequency omega (rad/s) with ordinary frequency f (Hz). Always check for factor of 2*pi!",
    "crossRefs": [
      "emw-49",
      "emw-53",
      "emw-55"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-53",
    "title": "Wave Number (Propagation Constant)",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "definition",
    "latex": "k = \\frac{2\\pi}{\\lambda}",
    "description": "Spatial frequency representing the number of radians of phase change per unit distance along the propagation direction.",
    "variables": [
      {
        "symbol": "k",
        "meaning": "Wave number / spatial frequency",
        "unit": "\\text{rad/m} \\text{ or m}^{-1}"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Spatial wavelength",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Spatial periodicity in distance"
    ],
    "examApplication": "Extracting lambda from given wave equations: lambda = 2*pi / k.",
    "crossRefs": [
      "emw-49",
      "emw-54"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-54",
    "title": "Wave Speed from Angular Frequency and Wave Number",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "formula",
    "latex": "c = \\frac{\\omega}{k}",
    "description": "Phase velocity of the electromagnetic wave expressed as the ratio of angular frequency to wave number.",
    "variables": [
      {
        "symbol": "c",
        "meaning": "Phase velocity in vacuum",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency",
        "unit": "\\text{rad/s}"
      },
      {
        "symbol": "k",
        "meaning": "Wave number",
        "unit": "\\text{rad/m}"
      }
    ],
    "validity": [
      "Vacuum plane wave (k > 0)"
    ],
    "examApplication": "Allows instant calculation of wave speed from coefficient of t divided by coefficient of x.",
    "iiserTips": "Given E = 100 sin(2e7 x - 6e15 t), wave speed c = omega / k = 6e15 / 2e7 = 3.0e8 m/s!",
    "crossRefs": [
      "emw-39",
      "emw-52",
      "emw-53"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-55",
    "title": "Time Period of Electromagnetic Wave",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "definition",
    "latex": "T = \\frac{1}{f} = \\frac{2\\pi}{\\omega}",
    "description": "Duration required for one complete cycle of electric and magnetic field oscillation at any fixed spatial point.",
    "variables": [
      {
        "symbol": "T",
        "meaning": "Temporal period",
        "unit": "\\text{s}"
      },
      {
        "symbol": "f",
        "meaning": "Frequency",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Periodic waves"
    ],
    "crossRefs": [
      "emw-50",
      "emw-56"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-56",
    "title": "Wavelength in Terms of Period",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "formula",
    "latex": "\\lambda = c T",
    "description": "Distance traveled by the wave wavefront in vacuum during one temporal period T.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "\\text{m}"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "T",
        "meaning": "Time period",
        "unit": "\\text{s}"
      }
    ],
    "validity": [
      "Constant propagation speed c"
    ],
    "crossRefs": [
      "emw-49",
      "emw-55"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-57",
    "title": "RMS Electric Field Magnitude",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Field Amplitudes",
    "type": "formula",
    "latex": "E_{\\text{rms}} = \\frac{E_0}{\\sqrt{2}} \\approx 0.7071 E_0",
    "description": "Root-mean-square effective value of the sinusoidal electric field amplitude.",
    "variables": [
      {
        "symbol": "E_{\\text{rms}}",
        "meaning": "RMS electric field",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "E_0",
        "meaning": "Peak electric field amplitude",
        "unit": "\\text{V/m}"
      }
    ],
    "validity": [
      "Sinusoidal monochromatic waveforms"
    ],
    "examApplication": "Crucial for calculating time-averaged energy density and wave intensity.",
    "crossRefs": [
      "emw-46",
      "emw-58",
      "emw-68"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-58",
    "title": "RMS Magnetic Field Magnitude",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Field Amplitudes",
    "type": "formula",
    "latex": "B_{\\text{rms}} = \\frac{B_0}{\\sqrt{2}} \\approx 0.7071 B_0",
    "description": "Root-mean-square effective value of the sinusoidal magnetic field amplitude.",
    "variables": [
      {
        "symbol": "B_{\\text{rms}}",
        "meaning": "RMS magnetic field",
        "unit": "\\text{T}"
      },
      {
        "symbol": "B_0",
        "meaning": "Peak magnetic field amplitude",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Sinusoidal monochromatic waveforms"
    ],
    "crossRefs": [
      "emw-47",
      "emw-57",
      "emw-71"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-59",
    "title": "Wave Speed in Material Medium",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Media & Refraction",
    "type": "formula",
    "latex": "v = \\frac{1}{\\sqrt{\\mu \\varepsilon}} = \\frac{1}{\\sqrt{\\mu_0 \\mu_r \\varepsilon_0 \\varepsilon_r}}",
    "description": "Propagation velocity of an electromagnetic wave inside a material medium with permittivity eps and permeability mu.",
    "variables": [
      {
        "symbol": "v",
        "meaning": "Phase velocity in material medium",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\mu",
        "meaning": "Magnetic permeability of medium",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "\\varepsilon",
        "meaning": "Electric permittivity of medium",
        "unit": "\\text{F/m}"
      },
      {
        "symbol": "\\mu_r",
        "meaning": "Relative permeability",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "\\varepsilon_r",
        "meaning": "Relative permittivity (dielectric constant K)",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Homogeneous, isotropic, linear, lossless, non-dispersive medium",
      "v is strictly less than c for ordinary non-plasma media"
    ],
    "examApplication": "Calculates wave slowdown in optical glass, water, and dielectric waveguides.",
    "crossRefs": [
      "emw-39",
      "emw-60"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-60",
    "title": "Refractive Index of Medium",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Media & Refraction",
    "type": "formula",
    "latex": "n = \\frac{c}{v} = \\sqrt{\\mu_r \\varepsilon_r} \\approx \\sqrt{\\varepsilon_r} \\quad (\\text{for } \\mu_r \\approx 1)",
    "description": "Refractive index n relating the vacuum speed of light to the phase velocity in a transparent dielectric material.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Refractive index",
        "unit": "\\text{dimensionless}"
      },
      {
        "symbol": "c",
        "meaning": "Speed in vacuum",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "v",
        "meaning": "Speed in medium",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\varepsilon_r",
        "meaning": "Dielectric constant (relative permittivity)",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Non-magnetic materials (mu_r approx 1)",
      "Optical frequencies"
    ],
    "examApplication": "Maxwell's relation: n = sqrt(K) where K is the relative permittivity at the corresponding optical frequency.",
    "iiserTips": "Be careful: static dielectric constant (e.g. water K=81 at DC) differs from optical dielectric constant (water n=1.33 at optical frequencies) due to molecular inertia!",
    "crossRefs": [
      "emw-59",
      "emw-62"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-61",
    "title": "Frequency Invariance across Material Boundary",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Media & Refraction",
    "type": "rule",
    "latex": "f_{\\text{medium}} = f_{\\text{vacuum}} = \\text{constant}",
    "description": "When an electromagnetic wave crosses an interface between two different media, its temporal frequency remains strictly unchanged because boundary atoms oscillate at the driving frequency.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Wave frequency",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Stationary, non-moving boundaries",
      "Linear media"
    ],
    "examApplication": "Classic trick question: 'When light enters glass of n=1.5, its frequency: (A) increases, (B) decreases, (C) remains unchanged.' Answer is (C) unchanged!",
    "commonTrap": "Thinking that frequency decreases because speed decreases. Frequency is set by the SOURCE and never changes on refraction!",
    "crossRefs": [
      "emw-49",
      "emw-62"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-62",
    "title": "Wavelength Reduction in Material Medium",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Media & Refraction",
    "type": "formula",
    "latex": "\\lambda_{\\text{medium}} = \\frac{\\lambda_0}{n}",
    "description": "Wavelength compresses inside a medium of refractive index n in direct proportion to the reduction in wave speed.",
    "variables": [
      {
        "symbol": "\\lambda_{\\text{medium}}",
        "meaning": "Wavelength inside medium",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\lambda_0",
        "meaning": "Vacuum wavelength",
        "unit": "\\text{m}"
      },
      {
        "symbol": "n",
        "meaning": "Refractive index",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Transparent medium with refractive index n > 1"
    ],
    "examApplication": "Light of vacuum wavelength 600 nm entering water (n = 1.33) has wavelength 600 / 1.33 = 450 nm.",
    "crossRefs": [
      "emw-60",
      "emw-61"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-63",
    "title": "Field Amplitude Ratio in Material Medium",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Media & Refraction",
    "type": "formula",
    "latex": "\\frac{E_0}{B_0} = v = \\frac{c}{n}",
    "description": "Ratio of electric to magnetic field amplitudes inside a medium of phase velocity v.",
    "variables": [
      {
        "symbol": "E_0",
        "meaning": "Electric field amplitude",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "B_0",
        "meaning": "Magnetic field amplitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "v",
        "meaning": "Medium wave speed",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Homogeneous lossless dielectric medium"
    ],
    "examApplication": "Never substitute c for v when solving problems set inside glass or water!",
    "crossRefs": [
      "emw-46",
      "emw-59"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-64",
    "title": "Electric Energy Density",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Energy & Intensity",
    "type": "definition",
    "latex": "u_E = \\frac{1}{2}\\varepsilon_0 E^2",
    "description": "Instantaneous electrostatic field energy stored per unit volume of space in vacuum, measured in J/m³.",
    "variables": [
      {
        "symbol": "u_E",
        "meaning": "Electric energy density",
        "unit": "\\text{J/m}^3"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Vacuum permittivity",
        "unit": "\\text{F/m}"
      },
      {
        "symbol": "E",
        "meaning": "Instantaneous electric field strength",
        "unit": "\\text{V/m}"
      }
    ],
    "validity": [
      "Vacuum space"
    ],
    "crossRefs": [
      "emw-65",
      "emw-66"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-65",
    "title": "Magnetic Energy Density",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Energy & Intensity",
    "type": "definition",
    "latex": "u_B = \\frac{B^2}{2\\mu_0}",
    "description": "Instantaneous magnetic field energy stored per unit volume of space in vacuum, measured in J/m³.",
    "variables": [
      {
        "symbol": "u_B",
        "meaning": "Magnetic energy density",
        "unit": "\\text{J/m}^3"
      },
      {
        "symbol": "B",
        "meaning": "Instantaneous magnetic field strength",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Vacuum permeability",
        "unit": "\\text{H/m}"
      }
    ],
    "validity": [
      "Vacuum space"
    ],
    "crossRefs": [
      "emw-64",
      "emw-66"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-66",
    "title": "Exact Equipartition of Energy in Vacuum Plane Wave",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Energy & Intensity",
    "type": "theorem",
    "latex": "u_E = u_B \\iff \\frac{1}{2}\\varepsilon_0 E^2 = \\frac{B^2}{2\\mu_0}",
    "description": "At every instant and at every point in space in a vacuum plane electromagnetic wave, the electric energy density equals the magnetic energy density identically.",
    "variables": [
      {
        "symbol": "u_E",
        "meaning": "Electric energy density",
        "unit": "\\text{J/m}^3"
      },
      {
        "symbol": "u_B",
        "meaning": "Magnetic energy density",
        "unit": "\\text{J/m}^3"
      }
    ],
    "validity": [
      "Vacuum plane wave",
      "Follows directly from B = E/c and c = 1/sqrt(mu_0*eps_0)"
    ],
    "examApplication": "High-yield conceptual question: Exactly 50% of total wave energy is transported by the electric field and 50% by the magnetic field!",
    "iiserTips": "Proof: u_B = B^2 / (2*mu_0) = (E/c)^2 / (2*mu_0) = E^2 / (2*mu_0*(1/(mu_0*eps_0))) = (1/2)*eps_0*E^2 = u_E. Q.E.D.!",
    "commonTrap": "Thinking that because E_0 is 3e8 times larger than B_0, electric field carries almost all the energy. FALSE! Both carry exactly equal energy.",
    "crossRefs": [
      "emw-46",
      "emw-64",
      "emw-65",
      "emw-67"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-67",
    "title": "Total Instantaneous Electromagnetic Energy Density",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Energy & Intensity",
    "type": "formula",
    "latex": "u = u_E + u_B = \\varepsilon_0 E^2 = \\frac{B^2}{\\mu_0}",
    "description": "Total instantaneous energy per unit volume transported by the electromagnetic wave.",
    "variables": [
      {
        "symbol": "u",
        "meaning": "Total instantaneous energy density",
        "unit": "\\text{J/m}^3"
      },
      {
        "symbol": "E",
        "meaning": "Instantaneous electric field",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "B",
        "meaning": "Instantaneous magnetic field",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Vacuum plane wave"
    ],
    "crossRefs": [
      "emw-66",
      "emw-68"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-68",
    "title": "Average Energy Density of Sinusoidal Plane Wave",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Energy & Intensity",
    "type": "formula",
    "latex": "\\langle u \\rangle = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0} = \\varepsilon_0 E_{\\text{rms}}^2",
    "description": "Cycle-averaged total energy density of a monochromatic plane electromagnetic wave in vacuum.",
    "variables": [
      {
        "symbol": "\\langle u \\rangle",
        "meaning": "Time-average total energy density",
        "unit": "\\text{J/m}^3"
      },
      {
        "symbol": "E_0",
        "meaning": "Peak electric field amplitude",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "E_{\\text{rms}}",
        "meaning": "RMS electric field",
        "unit": "\\text{V/m}"
      }
    ],
    "validity": [
      "Time-average over one or more complete cycles"
    ],
    "examApplication": "Used to find average electromagnetic energy contained in any volume V: Energy = <u} * V.",
    "crossRefs": [
      "emw-67",
      "emw-70",
      "emw-72"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-69",
    "title": "Poynting Vector for Energy Flux Density",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Energy & Intensity",
    "type": "law",
    "latex": "\\vec{S} = \\frac{1}{\\mu_0} (\\vec{E} \\times \\vec{B})",
    "description": "The Poynting vector represents the instantaneous directional rate of electromagnetic energy transport per unit area perpendicular to the flow.",
    "variables": [
      {
        "symbol": "\\vec{S}",
        "meaning": "Poynting vector",
        "unit": "\\text{W/m}^2 \\text{ or } \\text{J}/(\\text{m}^2\\cdot\\text{s})"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Vacuum permeability",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "\\text{V/m}"
      },
      {
        "symbol": "\\vec{B}",
        "meaning": "Magnetic field vector",
        "unit": "\\text{T}"
      }
    ],
    "validity": [
      "Electromagnetic fields in vacuum",
      "SI units W/m²"
    ],
    "examApplication": "The direction of S points in the direction of energy propagation, collinear with E x B.",
    "iiserTips": "Dimensional formula of the Poynting vector is [M L^0 T^-3] (identical to intensity)!",
    "crossRefs": [
      "emw-37",
      "emw-70"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-70",
    "title": "Average Wave Intensity in Vacuum",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Energy & Intensity",
    "type": "formula",
    "latex": "I_{\\text{avg}} = \\langle |\\vec{S}| \\rangle = \\frac{1}{2} c \\varepsilon_0 E_0^2 = c \\varepsilon_0 E_{\\text{rms}}^2",
    "description": "Time-average power delivered per unit area normal to the propagation direction of a sinusoidal plane wave.",
    "variables": [
      {
        "symbol": "I_{\\text{avg}}",
        "meaning": "Average wave intensity",
        "unit": "\\text{W/m}^2"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Vacuum permittivity",
        "unit": "\\text{F/m}"
      },
      {
        "symbol": "E_0",
        "meaning": "Peak electric field amplitude",
        "unit": "\\text{V/m}"
      }
    ],
    "validity": [
      "Plane wave in vacuum",
      "Surface oriented normal to wave propagation"
    ],
    "examApplication": "Core formula for optical power, solar flux calculations, and laser intensity.",
    "crossRefs": [
      "emw-68",
      "emw-69",
      "emw-72"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-71",
    "title": "Average Intensity from Magnetic Amplitude",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Energy & Intensity",
    "type": "formula",
    "latex": "I_{\\text{avg}} = \\frac{c B_0^2}{2\\mu_0} = \\frac{c B_{\\text{rms}}^2}{\\mu_0}",
    "description": "Wave intensity expressed entirely through the peak or RMS magnetic induction amplitude in vacuum.",
    "variables": [
      {
        "symbol": "I_{\\text{avg}}",
        "meaning": "Average wave intensity",
        "unit": "\\text{W/m}^2"
      },
      {
        "symbol": "B_0",
        "meaning": "Peak magnetic amplitude",
        "unit": "\\text{T}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Vacuum permeability",
        "unit": "\\text{H/m}"
      }
    ],
    "validity": [
      "Vacuum plane wave"
    ],
    "crossRefs": [
      "emw-70"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-72",
    "title": "Intensity-to-Energy Density Fundamental Relation",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Energy & Intensity",
    "type": "theorem",
    "latex": "I_{\\text{avg}} = c \\langle u \\rangle",
    "description": "The average intensity equals the speed of light c multiplied by the average electromagnetic energy density.",
    "variables": [
      {
        "symbol": "I_{\\text{avg}}",
        "meaning": "Intensity",
        "unit": "\\text{W/m}^2"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light",
        "unit": "\\text{m/s}"
      },
      {
        "symbol": "\\langle u \\rangle",
        "meaning": "Average energy density",
        "unit": "\\text{J/m}^3"
      }
    ],
    "validity": [
      "Universal for vacuum plane waves"
    ],
    "examApplication": "Units check: (m/s) * (J/m³) = J/(s·m²) = W/m².",
    "crossRefs": [
      "emw-68",
      "emw-70"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-73",
    "title": "Quadratic Amplitude Scaling of Intensity",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Energy & Intensity",
    "type": "rule",
    "latex": "I \\propto E_0^2, \\qquad I \\propto B_0^2",
    "description": "Wave intensity is strictly proportional to the square of the electric field amplitude and the square of the magnetic field amplitude.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Wave intensity",
        "unit": "\\text{W/m}^2"
      },
      {
        "symbol": "E_0",
        "meaning": "Electric amplitude",
        "unit": "\\text{V/m}"
      }
    ],
    "validity": [
      "Linear media and vacuum"
    ],
    "examApplication": "Doubling field amplitude E_0 quadruples the intensity (2^2 = 4x)!",
    "crossRefs": [
      "emw-70"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-74",
    "title": "Electromagnetic Wave Momentum Density",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Radiation Pressure",
    "type": "formula",
    "latex": "p_{\\text{vol}} = \\frac{u}{c} = \\frac{|\\vec{S}|}{c^2}",
    "description": "Volume density of linear momentum carried by an electromagnetic wave in vacuum.",
    "variables": [
      {
        "symbol": "p_{\\text{vol}}",
        "meaning": "Momentum per unit volume",
        "unit": "\\text{N}\\cdot\\text{s/m}^3 \\text{ or kg}/(\\text{m}^2\\cdot\\text{s})"
      },
      {
        "symbol": "u",
        "meaning": "Energy density",
        "unit": "\\text{J/m}^3"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Vacuum electromagnetic waves"
    ],
    "examApplication": "Demonstrates that light exerts mechanical force and carries real physical momentum.",
    "crossRefs": [
      "emw-75",
      "emw-76"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-75",
    "title": "Radiation Pressure on Perfectly Absorbing Surface",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Radiation Pressure",
    "type": "formula",
    "latex": "p_{\\text{rad,abs}} = \\frac{I_{\\text{avg}}}{c}",
    "description": "Pressure exerted by normally incident electromagnetic radiation on a 100% absorbing (blackbody) surface where all incident momentum is transferred.",
    "variables": [
      {
        "symbol": "p_{\\text{rad,abs}}",
        "meaning": "Radiation pressure on absorber",
        "unit": "\\text{Pa} \\text{ (N/m}^2\\text{)}"
      },
      {
        "symbol": "I_{\\text{avg}}",
        "meaning": "Incident wave intensity",
        "unit": "\\text{W/m}^2"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Normal incidence (perpendicular to surface)",
      "Complete 100% absorption (reflectivity R_opt = 0)"
    ],
    "examApplication": "Solar sails and laser optical levitation calculations.",
    "iiserTips": "Pressure on an absorber is p = I/c. If the surface reflects, momentum change DOUBLES!",
    "crossRefs": [
      "emw-76",
      "emw-77"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-76",
    "title": "Radiation Pressure on Perfectly Reflecting Surface",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Radiation Pressure",
    "type": "formula",
    "latex": "p_{\\text{rad,ref}} = \\frac{2 I_{\\text{avg}}}{c}",
    "description": "Radiation pressure exerted on a perfectly reflecting mirror under normal incidence, where momentum reversal doubles the transferred impulse.",
    "variables": [
      {
        "symbol": "p_{\\text{rad,ref}}",
        "meaning": "Radiation pressure on reflector",
        "unit": "\\text{Pa}"
      },
      {
        "symbol": "I_{\\text{avg}}",
        "meaning": "Incident intensity",
        "unit": "\\text{W/m}^2"
      },
      {
        "symbol": "c",
        "meaning": "Speed of light",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Normal incidence",
      "100% specular reflection (reflectivity R_opt = 1)"
    ],
    "examApplication": "Frequent comparison question: pressure on a mirror is exactly TWICE the pressure on a black surface under identical illumination.",
    "commonTrap": "Forgetting the factor of 2 for reflecting surfaces.",
    "crossRefs": [
      "emw-75",
      "emw-77"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-77",
    "title": "Radiation Force on Macroscopic Surface",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Radiation Pressure",
    "type": "formula",
    "latex": "F_{\\text{rad}} = p_{\\text{rad}} A = \\frac{I_{\\text{avg}} A}{c} \\quad (\\text{absorber}), \\qquad F_{\\text{rad}} = \\frac{2 I_{\\text{avg}} A}{c} \\quad (\\text{reflector})",
    "description": "Net mechanical force exerted by radiation pressure over a flat surface of area A.",
    "variables": [
      {
        "symbol": "F_{\\text{rad}}",
        "meaning": "Radiation force",
        "unit": "\\text{N}"
      },
      {
        "symbol": "p_{\\text{rad}}",
        "meaning": "Radiation pressure",
        "unit": "\\text{Pa}"
      },
      {
        "symbol": "A",
        "meaning": "Surface area",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Uniform normal incidence across area A"
    ],
    "examApplication": "Notice that Power P_opt = I_avg * A, so F_abs = P_opt / c and F_ref = 2 * P_opt / c.",
    "crossRefs": [
      "emw-75",
      "emw-76"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-78",
    "title": "Intrinsic Wave Impedance of Free Space",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Impedance",
    "type": "definition",
    "latex": "Z_0 = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} = \\mu_0 c \\approx 376.73\\ \\Omega \\approx 120\\pi\\ \\Omega",
    "description": "Characteristic impedance of free space representing the ratio of electric field strength to magnetic field intensity H in a vacuum plane wave.",
    "variables": [
      {
        "symbol": "Z_0",
        "meaning": "Wave impedance of free space",
        "unit": "\\Omega \\text{ (Ohms)}"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "Vacuum permeability",
        "unit": "\\text{H/m}"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Vacuum permittivity",
        "unit": "\\text{F/m}"
      }
    ],
    "validity": [
      "Unbounded vacuum plane waves",
      "E / H = Z_0"
    ],
    "examApplication": "Advanced supporting reference: relates antenna radiation resistance and reflection at free-space interfaces.",
    "crossRefs": [
      "emw-39"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-79",
    "title": "Linear Polarization of Plane Waves",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Nature & Geometry",
    "type": "definition",
    "latex": "\\vec{E}(x,t) = E_0 \\sin(kx - \\omega t) \\hat{n} \\quad (\\hat{n} \\text{ fixed in transverse plane})",
    "description": "A plane wave is linearly polarized when the electric field vector oscillates along a fixed, constant straight-line direction in the plane perpendicular to wave propagation.",
    "variables": [
      {
        "symbol": "\\hat{n}",
        "meaning": "Polarization unit vector",
        "unit": "\\text{dimensionless}"
      }
    ],
    "validity": [
      "Transverse plane waves",
      "Fixed polarization angle"
    ],
    "examApplication": "Direct consequence of the transverse nature of electromagnetic waves.",
    "crossRefs": [
      "emw-36"
    ],
    "isHighYield": false
  },
  {
    "id": "emw-80",
    "title": "Classical Vacuum Wave Equations",
    "module": "Electromagnetic Waves",
    "moduleId": 2,
    "category": "Wave Kinematics",
    "type": "law",
    "latex": "\\nabla^2\\vec{E} = \\mu_0\\varepsilon_0 \\frac{\\partial^2\\vec{E}}{\\partial t^2}, \\qquad \\nabla^2\\vec{B} = \\mu_0\\varepsilon_0 \\frac{\\partial^2\\vec{B}}{\\partial t^2}",
    "description": "Second-order partial differential wave equations derived directly by decoupling Maxwell's curl equations in a source-free vacuum.",
    "variables": [
      {
        "symbol": "\\nabla^2",
        "meaning": "Laplacian spatial operator",
        "unit": "\\text{m}^{-2}"
      },
      {
        "symbol": "\\mu_0\\varepsilon_0",
        "meaning": "Reciprocal speed squared: 1/c^2",
        "unit": "\\text{s}^2/\\text{m}^2"
      }
    ],
    "validity": [
      "Source-free vacuum (charge density = 0, current density = 0)"
    ],
    "examApplication": "Comparing with standard 3D wave equation nabla^2 psi = (1/v^2) d^2 psi / dt^2 immediately identifies wave velocity as v = 1/sqrt(mu_0*eps_0) = c.",
    "crossRefs": [
      "emw-33",
      "emw-39"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-81",
    "title": "The Continuous Electromagnetic Spectrum",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectrum Overview",
    "type": "definition",
    "latex": "\\text{EM Spectrum: Continuous classification of radiation by frequency } f \\text{ or wavelength } \\lambda",
    "description": "The continuous range of all possible electromagnetic radiation frequencies extending indefinitely from low-frequency radio waves to ultra-high-frequency gamma rays.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Radiation frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Radiation wavelength",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Universal across all physics"
    ],
    "examApplication": "Foundational categorization covering all 7 major bands in order.",
    "iiserTips": "Mnemonic for increasing frequency (decreasing wavelength): 'Raging Martians Invaded Venus Using X-ray Guns' (Radio, Microwave, IR, Visible, UV, X-ray, Gamma)!",
    "crossRefs": [
      "emw-82",
      "emw-83",
      "emw-84"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-82",
    "title": "Universal Vacuum Speed of all EM Waves",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectrum Overview",
    "type": "theorem",
    "latex": "v_{\\text{vacuum}}(\\text{Radio}) = v_{\\text{vacuum}}(\\text{Visible}) = v_{\\text{vacuum}}(\\gamma) = c \\approx 3.00 \\times 10^8 \\text{ m/s}",
    "description": "In vacuum, every single region of the electromagnetic spectrum travels at the identical invariant speed of light c, regardless of wavelength, frequency, or photon energy.",
    "variables": [
      {
        "symbol": "c",
        "meaning": "Universal vacuum speed of light",
        "unit": "\\text{m/s}"
      }
    ],
    "validity": [
      "Vacuum propagation (zero dispersion)"
    ],
    "examApplication": "Frequent trap question: 'Which travels faster in vacuum: radio waves or gamma rays?' They travel at the EXACT SAME SPEED c!",
    "commonTrap": "Assuming high-energy gamma rays travel faster than low-energy radio waves. False! Speed in vacuum is invariant.",
    "crossRefs": [
      "emw-39",
      "emw-81"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-83",
    "title": "Inverse Frequency-Wavelength Principle",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectrum Overview",
    "type": "rule",
    "latex": "f \\propto \\frac{1}{\\lambda} \\iff \\lambda \\uparrow \\implies f \\downarrow",
    "description": "Because their product equals the constant speed of light (f*lambda = c), as you move from radio to gamma radiation, frequency strictly increases while wavelength strictly decreases.",
    "variables": [
      {
        "symbol": "f",
        "meaning": "Frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "All electromagnetic waves in vacuum"
    ],
    "examApplication": "Highest frequency = Shortest wavelength (Gamma rays). Lowest frequency = Longest wavelength (Radio waves).",
    "crossRefs": [
      "emw-49",
      "emw-81"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-84",
    "title": "Approximate Nature of Spectrum Boundaries",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectrum Overview",
    "type": "rule",
    "latex": "\\text{Spectrum boundaries are conventional, overlapping, and approximate}",
    "description": "There are no sharp, discontinuous physical dividing lines between adjacent electromagnetic bands; classifications are human educational conventions based on generation mechanisms and detector technologies.",
    "variables": [],
    "validity": [
      "Continuous electromagnetic continuum"
    ],
    "examApplication": "Vital for answering boundary questions in IISER IAT without getting trapped by slight variations between textbook tables.",
    "crossRefs": [
      "emw-81",
      "emw-93"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-85",
    "title": "Radio Waves: Low Frequency & Long Wavelength",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectral Bands",
    "type": "application",
    "latex": "\\lambda > 0.1 \\text{ m} \\quad (f < 3 \\times 10^9 \\text{ Hz})",
    "description": "Longest wavelength region, produced by accelerated electrons in transmitting antennas and resonant LC circuits; used for AM/FM radio, television, and mobile voice communication.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Typical wavelength (> 10 cm up to thousands of km)",
        "unit": "\\text{m}"
      },
      {
        "symbol": "f",
        "meaning": "Frequency (few kHz to hundreds of MHz)",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Free-space propagation, skywave and groundwave reflections"
    ],
    "examApplication": "Source: accelerated charges in conductive dipoles/antennas. Application: AM/FM broadcast, cellular telephony.",
    "iiserTips": "AM band: ~530 kHz to 1710 kHz. FM band: ~88 MHz to 108 MHz.",
    "crossRefs": [
      "emw-34",
      "emw-86"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-86",
    "title": "Microwaves: Centimeter & Millimeter Radiation",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectral Bands",
    "type": "application",
    "latex": "1 \\text{ mm} < \\lambda < 0.1 \\text{ m} \\quad (3 \\times 10^9 \\text{ Hz} < f < 3 \\times 10^{11} \\text{ Hz})",
    "description": "Short-wavelength radio frequencies produced by special vacuum tubes (klystrons, magnetrons, traveling-wave tubes) and semiconductor Gunn diodes.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength range: 1 mm to 10 cm",
        "unit": "\\text{m}"
      },
      {
        "symbol": "f",
        "meaning": "Frequency range: 3 GHz to 300 GHz",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Line-of-sight propagation, absorbed by resonant water molecular dipoles"
    ],
    "examApplication": "Applications: RADAR aircraft navigation, satellite communications, Wi-Fi (2.4 GHz, 5 GHz), and domestic microwave ovens.",
    "iiserTips": "In microwave ovens, 2.45 GHz waves transfer energy efficiently to polar water molecules via dielectric heating, not by resonant nuclear excitation!",
    "commonTrap": "Thinking microwaves are sound waves. Microwaves are 100% electromagnetic waves traveling at speed c!",
    "crossRefs": [
      "emw-85",
      "emw-87"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-87",
    "title": "Infrared Radiation: Heat & Thermal Waves",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectral Bands",
    "type": "application",
    "latex": "700 \\text{ nm} < \\lambda < 1 \\text{ mm} \\quad (3 \\times 10^{11} \\text{ Hz} < f < 4.3 \\times 10^{14} \\text{ Hz})",
    "description": "Thermal radiation emitted by hot bodies and vibrating molecular bonds; often referred to as 'heat waves' because it readily excites vibrational modes of molecules, raising temperature.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength range: 700 nm to 1 mm",
        "unit": "\\text{m}"
      },
      {
        "symbol": "f",
        "meaning": "Frequency: 300 GHz to 430 THz",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Thermal blackbody emission at room/warm temperatures (300 K to 2000 K)"
    ],
    "examApplication": "Applications: TV remote controls, night-vision cameras, thermal imaging, greenhouse heating, physical therapy.",
    "iiserTips": "Greenhouse effect: Visible sunlight penetrates the atmosphere and heats the Earth's surface; the Earth re-radiates longer INFRARED waves which are trapped by CO2 and water vapor!",
    "crossRefs": [
      "emw-86",
      "emw-88"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-88",
    "title": "Visible Light: Human Photoreceptor Band",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectral Bands",
    "type": "application",
    "latex": "400 \\text{ nm} < \\lambda < 700 \\text{ nm} \\quad (4.3 \\times 10^{14} \\text{ Hz} < f < 7.5 \\times 10^{14} \\text{ Hz})",
    "description": "Narrow optical window of the spectrum detectable by the human retina; generated by outer-shell valence electron energy level transitions in atoms and molecules.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Visible wavelength range (~400 nm to ~700 nm)",
        "unit": "\\text{m}"
      },
      {
        "symbol": "f",
        "meaning": "Optical frequency range: ~430 THz to ~750 THz",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Human eye sensitivity, atmospheric optical transmission window"
    ],
    "examApplication": "Enables human vision, photosynthesis in plant chlorophyll, optical microscopy, and fiber-optic internet communication.",
    "crossRefs": [
      "emw-87",
      "emw-89",
      "emw-90"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-89",
    "title": "Visible Color Sequence and Wavelength Hierarchy",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectral Bands",
    "type": "rule",
    "latex": "\\text{Red } (\\sim 700 \\text{ nm}) > \\text{Orange} > \\text{Yellow} > \\text{Green} > \\text{Blue} > \\text{Indigo} > \\text{Violet } (\\sim 400 \\text{ nm})",
    "description": "Red light possesses the longest wavelength and lowest frequency, while violet light possesses the shortest wavelength and highest frequency within the visible spectrum.",
    "variables": [
      {
        "symbol": "\\lambda_{\\text{red}}",
        "meaning": "~620 nm - 750 nm",
        "unit": "\\text{m}"
      },
      {
        "symbol": "\\lambda_{\\text{violet}}",
        "meaning": "~380 nm - 450 nm",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Optical dispersion in prisms and diffraction gratings"
    ],
    "examApplication": "High-yield IISER IAT rule: Red has lower frequency and lower photon energy than violet. In a dispersive prism, red bends least and violet bends most!",
    "commonTrap": "Reversing red and violet wavelengths. Red is ALWAYS the longest visible wavelength!",
    "crossRefs": [
      "emw-88",
      "emw-94"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-90",
    "title": "Ultraviolet Radiation: Photochemical & Ionizing Precursor",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectral Bands",
    "type": "application",
    "latex": "10 \\text{ nm} < \\lambda < 400 \\text{ nm} \\quad (7.5 \\times 10^{14} \\text{ Hz} < f < 3 \\times 10^{16} \\text{ Hz})",
    "description": "High-frequency radiation emitted by the Sun, electric discharge arcs, and mercury vapor lamps; causes photochemical reactions, fluorescence, and sunburn.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength range: 10 nm to 400 nm",
        "unit": "\\text{m}"
      },
      {
        "symbol": "f",
        "meaning": "Frequency range: 750 THz to 30 PHz",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Absorbed strongly by atmospheric stratospheric ozone layer (O3) below 300 nm"
    ],
    "examApplication": "Applications: water purifiers (UV sterilizers to kill bacteria), detecting counterfeit currency via fluorescence, LASIK eye surgery.",
    "iiserTips": "Welders must wear special glass goggles because electric arcs emit intense harmful ultraviolet radiation that can permanently damage retinas!",
    "crossRefs": [
      "emw-88",
      "emw-91"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-91",
    "title": "X-Rays: High-Energy Bremsstrahlung & Inner Shell Transitions",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectral Bands",
    "type": "application",
    "latex": "0.01 \\text{ nm} < \\lambda < 10 \\text{ nm} \\quad (3 \\times 10^{16} \\text{ Hz} < f < 3 \\times 10^{19} \\text{ Hz})",
    "description": "Penetrating ionizing radiation produced in Coolidge tubes when energetic high-speed electrons are rapidly decelerated upon striking a heavy metal target (tungsten/molybdenum).",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength range: 0.01 nm to 10 nm (~0.1 Å to 100 Å)",
        "unit": "\\text{m}"
      },
      {
        "symbol": "f",
        "meaning": "Frequency range: 30 PHz to 30 EHz",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Ionizing radiation, penetrates soft tissue while absorbed by dense bone calcium"
    ],
    "examApplication": "Applications: Diagnostic medical radiography, CT scans, airport baggage security scanners, X-ray crystallography (Bragg's law).",
    "iiserTips": "Production mechanism: Deceleration of fast electrons (Bremsstrahlung) and inner-shell electron knocks in heavy target atoms.",
    "crossRefs": [
      "emw-90",
      "emw-92",
      "emw-93"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-92",
    "title": "Gamma Rays: Highest Energy Nuclear Radiation",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectral Bands",
    "type": "application",
    "latex": "\\lambda < 0.01 \\text{ nm} \\quad (f > 3 \\times 10^{19} \\text{ Hz})",
    "description": "The most energetic and penetrating photons in the electromagnetic spectrum, emitted during nuclear de-excitation, radioactive decay (e.g. Cobalt-60), and cosmic cataclysms.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Sub-picometer wavelengths (< 10^-11 m)",
        "unit": "\\text{m}"
      },
      {
        "symbol": "f",
        "meaning": "Frequencies exceeding 30 Exahertz (3x10^19 Hz)",
        "unit": "\\text{Hz}"
      }
    ],
    "validity": [
      "Strongly ionizing radiation, requires thick lead or concrete shielding"
    ],
    "examApplication": "Applications: Radiation cancer therapy (destroying malignant tumors), industrial sterilization of medical equipment, nuclear astrophysics.",
    "crossRefs": [
      "emw-91",
      "emw-93",
      "emw-94"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-93",
    "title": "Origin Distinction between X-Rays and Gamma Rays",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Spectral Bands",
    "type": "theorem",
    "latex": "\\text{X-Rays: Extranuclear (Atomic Electron Origin)}, \\qquad \\gamma\\text{-Rays: Intranuclear (Nuclear Origin)}",
    "description": "Crucial physical distinction: X-rays and gamma rays have overlapping wavelength/energy domains. They are differentiated scientifically by their origin of production, NOT by frequency alone.",
    "variables": [],
    "validity": [
      "Fundamental atomic and nuclear physics distinction"
    ],
    "examApplication": "Favorite IISER IAT conceptual test: A 100 keV photon from a radioactive nucleus is a gamma ray, while a 100 keV photon from an electron accelerator tube is an X-ray!",
    "iiserTips": "Never state that X-rays and gamma rays are separated by a rigid, non-overlapping wavelength boundary. Their distinction is physical provenance!",
    "commonTrap": "Claiming that gamma rays and X-rays can always be distinguished purely by measuring their wavelength.",
    "crossRefs": [
      "emw-84",
      "emw-91",
      "emw-92"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-94",
    "title": "Planck-Einstein Photon Energy Relation",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Photon Energy",
    "type": "formula",
    "latex": "E_\\gamma = h f = \\frac{hc}{\\lambda}",
    "description": "Quantum relation linking the wave frequency or wavelength of electromagnetic radiation to the discrete energy quantum transported per photon.",
    "variables": [
      {
        "symbol": "E_\\gamma",
        "meaning": "Photon energy",
        "unit": "\\text{J} \\text{ or eV}"
      },
      {
        "symbol": "h",
        "meaning": "Planck's constant (6.626e-34 J·s)",
        "unit": "\\text{J}\\cdot\\text{s}"
      },
      {
        "symbol": "f",
        "meaning": "Frequency",
        "unit": "\\text{Hz}"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Wavelength",
        "unit": "\\text{m}"
      }
    ],
    "validity": [
      "Quantum electrodynamics supporting bridge to Dual Nature chapter",
      "1 eV = 1.602e-19 J"
    ],
    "examApplication": "Useful shortcut: E (in eV) approx 1240 / lambda (in nm). A 500 nm green photon carries 1240/500 = 2.48 eV.",
    "crossRefs": [
      "emw-83",
      "emw-89",
      "emw-95"
    ],
    "isHighYield": true
  },
  {
    "id": "emw-95",
    "title": "Energy Hierarchy across the Electromagnetic Spectrum",
    "module": "Electromagnetic Spectrum",
    "moduleId": 3,
    "category": "Photon Energy",
    "type": "rule",
    "latex": "E_\\gamma(\\text{Radio}) \\ll E_\\gamma(\\text{Micro}) \\ll E_\\gamma(\\text{IR}) \\ll E_\\gamma(\\text{Visible}) \\ll E_\\gamma(\\text{UV}) \\ll E_\\gamma(\\text{X-ray}) \\ll E_\\gamma(\\gamma)",
    "description": "Photon energy scales directly with frequency across over twenty orders of magnitude, explaining why radio photons cannot ionize atoms whereas UV, X-ray, and gamma photons cause biological cellular damage.",
    "variables": [],
    "validity": [
      "Quantum energy scaling"
    ],
    "examApplication": "Explains why radio and microwaves are non-ionizing radiation, while UV, X-rays, and gamma rays are ionizing.",
    "crossRefs": [
      "emw-81",
      "emw-94"
    ],
    "isHighYield": true
  }
];

export const TABLE_01_DISPLACEMENT_CURRENT: Table01_DisplacementCurrentItem[] = [
  {
    "concept": "Electric Flux",
    "symbol": "\\Phi_E",
    "formula": "\\int_S \\vec{E} \\cdot d\\vec{A}",
    "siUnit": "\\text{V}\\cdot\\text{m}",
    "physicalSignificance": "Measure of total electric field lines piercing an oriented surface."
  },
  {
    "concept": "Displacement Current",
    "symbol": "I_d",
    "formula": "\\varepsilon_0 \\frac{d\\Phi_E}{dt}",
    "siUnit": "\\text{A}",
    "physicalSignificance": "Effective current arising from time-varying electric flux; sources circulating B."
  },
  {
    "concept": "Displacement Current Density",
    "symbol": "\\vec{J}_d",
    "formula": "\\varepsilon_0 \\frac{\\partial\\vec{E}}{\\partial t}",
    "siUnit": "\\text{A/m}^2",
    "physicalSignificance": "Local flux rate of change per unit cross-sectional area."
  },
  {
    "concept": "Conduction Current",
    "symbol": "I_c",
    "formula": "\\frac{dQ}{dt} = \\int_S \\vec{J}_c \\cdot d\\vec{A}",
    "siUnit": "\\text{A}",
    "physicalSignificance": "Current due to physical migration of charge carriers (electrons) in a conductor."
  },
  {
    "concept": "Ampère–Maxwell Law",
    "symbol": "\\oint \\vec{B} \\cdot d\\vec{l}",
    "formula": "\\mu_0 \\left( I_{c,\\text{enc}} + \\varepsilon_0 \\frac{d\\Phi_E}{dt} \\right)",
    "siUnit": "\\text{T}\\cdot\\text{m}",
    "physicalSignificance": "Total circulation of magnetic field around any closed contour."
  },
  {
    "concept": "Total Effective Current",
    "symbol": "I_{\\text{total}}",
    "formula": "I_c + I_d",
    "siUnit": "\\text{A}",
    "physicalSignificance": "Continuous quantity through an entire circuit, bridging capacitor gaps."
  }
];

export const TABLE_02_CHARGING_CAPACITOR: Table02_ChargingCapacitorItem[] = [
  {
    "parameter": "Capacitance (Vacuum Parallel Plate)",
    "symbol": "C",
    "formula": "\\frac{\\varepsilon_0 A}{d}",
    "siUnit": "\\text{F}",
    "ruleOrBehavior": "Purely geometric parameter independent of charging state."
  },
  {
    "parameter": "Electric Field in Gap",
    "symbol": "E",
    "formula": "\\frac{V_C}{d} = \\frac{Q}{\\varepsilon_0 A}",
    "siUnit": "\\text{V/m}",
    "ruleOrBehavior": "Uniform field perpendicular to plates (ignoring fringing)."
  },
  {
    "parameter": "Rate of Change of Electric Flux",
    "symbol": "\\frac{d\\Phi_E}{dt}",
    "formula": "A \\frac{dE}{dt} = \\frac{I_c}{\\varepsilon_0}",
    "siUnit": "\\text{V}\\cdot\\text{m/s}",
    "ruleOrBehavior": "Directly proportional to the wire charging current."
  },
  {
    "parameter": "Gap Displacement Current",
    "symbol": "I_d",
    "formula": "C \\frac{dV_C}{dt} = I_c",
    "siUnit": "\\text{A}",
    "ruleOrBehavior": "Exactly equals wire conduction current at every instant: I_d = I_c."
  },
  {
    "parameter": "Magnetic Field inside Gap (r <= R)",
    "symbol": "B(r)",
    "formula": "\\frac{\\mu_0 I r}{2\\pi R^2}",
    "siUnit": "\\text{T}",
    "ruleOrBehavior": "Increases linearly with distance r from axis; zero at center (r = 0)."
  },
  {
    "parameter": "Magnetic Field at Plate Perimeter (r = R)",
    "symbol": "B(R)",
    "formula": "\\frac{\\mu_0 I}{2\\pi R}",
    "siUnit": "\\text{T}",
    "ruleOrBehavior": "Peak magnetic field magnitude anywhere in the system."
  },
  {
    "parameter": "Magnetic Field outside Gap (r >= R)",
    "symbol": "B(r)",
    "formula": "\\frac{\\mu_0 I}{2\\pi r}",
    "siUnit": "\\text{T}",
    "ruleOrBehavior": "Decays hyperbolically as 1/r, identical to long straight wire."
  }
];

export const TABLE_03_EMW_FUNDAMENTALS: Table03_EMWFundamentalsItem[] = [
  {
    "quantity": "Vacuum Wave Speed",
    "symbol": "c",
    "formula": "\\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} = \\frac{\\omega}{k} = f\\lambda",
    "siUnit": "\\text{m/s}",
    "keyRule": "Universal invariant constant: 2.998 × 10⁸ m/s."
  },
  {
    "quantity": "Linear Frequency",
    "symbol": "f \\text{ (or } \\nu\\text{)}",
    "formula": "\\frac{c}{\\lambda} = \\frac{1}{T} = \\frac{\\omega}{2\\pi}",
    "siUnit": "\\text{Hz}",
    "keyRule": "Remains strictly constant when entering another medium."
  },
  {
    "quantity": "Wavelength",
    "symbol": "\\lambda",
    "formula": "\\frac{c}{f} = cT = \\frac{2\\pi}{k}",
    "siUnit": "\\text{m}",
    "keyRule": "Compresses inside medium: lambda_medium = lambda_0 / n."
  },
  {
    "quantity": "Angular Frequency",
    "symbol": "\\omega",
    "formula": "2\\pi f = \\frac{2\\pi}{T}",
    "siUnit": "\\text{rad/s}",
    "keyRule": "Temporal oscillation rate inside wave phase argument."
  },
  {
    "quantity": "Wave Number",
    "symbol": "k",
    "formula": "\\frac{2\\pi}{\\lambda} = \\frac{\\omega}{c}",
    "siUnit": "\\text{rad/m}",
    "keyRule": "Spatial rate of phase rotation per meter."
  },
  {
    "quantity": "Temporal Period",
    "symbol": "T",
    "formula": "\\frac{1}{f} = \\frac{2\\pi}{\\omega}",
    "siUnit": "\\text{s}",
    "keyRule": "Time required for one full oscillation cycle."
  },
  {
    "quantity": "Wave Phase",
    "symbol": "\\psi(x,t)",
    "formula": "kx - \\omega t + \\phi_0",
    "siUnit": "\\text{rad}",
    "keyRule": "Minus sign indicates propagation along +x; plus sign indicates -x."
  },
  {
    "quantity": "Propagation Direction",
    "symbol": "\\hat{k}",
    "formula": "\\frac{\\vec{E} \\times \\vec{B}}{|\\vec{E} \\times \\vec{B}|}",
    "siUnit": "\\text{unit vector}",
    "keyRule": "Strictly obeys right-hand cross product rule."
  }
];

export const TABLE_04_FIELDS_RELATIONS: Table04_FieldsRelationsItem[] = [
  {
    "property": "Amplitude Ratio in Vacuum",
    "symbol": "E_0 / B_0",
    "formula": "c \\approx 3.00 \\times 10^8 \\text{ m/s}",
    "siUnit": "\\text{m/s}",
    "examSignificance": "B_0 is numerically tiny compared to E_0 in SI units."
  },
  {
    "property": "Amplitude Ratio in Medium",
    "symbol": "E_0 / B_0",
    "formula": "v = \\frac{c}{n}",
    "siUnit": "\\text{m/s}",
    "examSignificance": "Never substitute c for v in material media."
  },
  {
    "property": "Relative Vector Directions",
    "symbol": "\\vec{E}, \\vec{B}, \\hat{k}",
    "formula": "\\vec{E} \\perp \\vec{B} \\perp \\hat{k}",
    "siUnit": "\\text{orthogonal}",
    "examSignificance": "Proves transverse nature; directly demonstrated by polarization."
  },
  {
    "property": "Phase Difference",
    "symbol": "\\Delta\\phi",
    "formula": "0 \\text{ (strictly in phase)}",
    "siUnit": "\\text{rad}",
    "examSignificance": "E and B reach peaks, zeros, and valleys simultaneously."
  },
  {
    "property": "RMS Electric Field",
    "symbol": "E_{\\text{rms}}",
    "formula": "\\frac{E_0}{\\sqrt{2}} \\approx 0.7071 E_0",
    "siUnit": "\\text{V/m}",
    "examSignificance": "Effective heating/energy field magnitude."
  },
  {
    "property": "RMS Magnetic Field",
    "symbol": "B_{\\text{rms}}",
    "formula": "\\frac{B_0}{\\sqrt{2}} \\approx 0.7071 B_0",
    "siUnit": "\\text{T}",
    "examSignificance": "Effective magnetic field magnitude."
  }
];

export const TABLE_05_ENERGY_INTENSITY: Table05_EnergyIntensityItem[] = [
  {
    "metric": "Electric Energy Density",
    "symbol": "u_E",
    "formula": "\\frac{1}{2}\\varepsilon_0 E^2",
    "siUnit": "\\text{J/m}^3",
    "physicalMeaning": "Instantaneous electrostatic energy stored per unit volume."
  },
  {
    "metric": "Magnetic Energy Density",
    "symbol": "u_B",
    "formula": "\\frac{B^2}{2\\mu_0}",
    "siUnit": "\\text{J/m}^3",
    "physicalMeaning": "Instantaneous magnetostatic energy stored per unit volume."
  },
  {
    "metric": "Energy Equipartition",
    "symbol": "u_E = u_B",
    "formula": "\\frac{1}{2}\\varepsilon_0 E^2 = \\frac{B^2}{2\\mu_0}",
    "siUnit": "\\text{J/m}^3",
    "physicalMeaning": "Total energy is partitioned exactly 50% electric and 50% magnetic."
  },
  {
    "metric": "Total Instantaneous Density",
    "symbol": "u",
    "formula": "\\varepsilon_0 E^2 = \\frac{B^2}{\\mu_0}",
    "siUnit": "\\text{J/m}^3",
    "physicalMeaning": "Total instantaneous energy transported per cubic meter."
  },
  {
    "metric": "Average Energy Density",
    "symbol": "\\langle u \\rangle",
    "formula": "\\frac{1}{2}\\varepsilon_0 E_0^2 = \\varepsilon_0 E_{\\text{rms}}^2",
    "siUnit": "\\text{J/m}^3",
    "physicalMeaning": "Cycle-averaged energy content in free space."
  },
  {
    "metric": "Poynting Vector",
    "symbol": "\\vec{S}",
    "formula": "\\frac{1}{\\mu_0}(\\vec{E} \\times \\vec{B})",
    "siUnit": "\\text{W/m}^2",
    "physicalMeaning": "Instantaneous directional energy flux density vector."
  },
  {
    "metric": "Average Wave Intensity",
    "symbol": "I_{\\text{avg}}",
    "formula": "\\frac{1}{2}c\\varepsilon_0 E_0^2 = c\\langle u \\rangle",
    "siUnit": "\\text{W/m}^2",
    "physicalMeaning": "Time-average power delivered per unit area normal to wave."
  },
  {
    "metric": "Radiation Pressure (Absorber)",
    "symbol": "p_{\\text{rad,abs}}",
    "formula": "\\frac{I_{\\text{avg}}}{c}",
    "siUnit": "\\text{Pa}",
    "physicalMeaning": "Normal pressure exerted on 100% absorbing surface."
  },
  {
    "metric": "Radiation Pressure (Reflector)",
    "symbol": "p_{\\text{rad,ref}}",
    "formula": "\\frac{2I_{\\text{avg}}}{c}",
    "siUnit": "\\text{Pa}",
    "physicalMeaning": "Normal pressure exerted on 100% specular reflecting surface."
  }
];

export const TABLE_06_EM_SPECTRUM: Table06_EMSpectrumItem[] = [
  {
    "band": "Radio Waves",
    "wavelengthRange": "> 0.1 m (> 10 cm)",
    "frequencyRange": "< 3 × 10⁹ Hz (< 3 GHz)",
    "typicalSources": "Accelerated charges in conducting antennas, LC oscillator circuits",
    "primaryApplications": "AM/FM radio broadcast, cellular telephony, TV transmission, navigation"
  },
  {
    "band": "Microwaves",
    "wavelengthRange": "1 mm – 0.1 m",
    "frequencyRange": "3 × 10⁹ Hz – 3 × 10¹¹ Hz (3–300 GHz)",
    "typicalSources": "Special vacuum tubes: magnetrons, klystrons; Gunn diodes",
    "primaryApplications": "RADAR speed detection/aviation, satellite relays, Wi-Fi, microwave ovens"
  },
  {
    "band": "Infrared (IR)",
    "wavelengthRange": "700 nm – 1 mm",
    "frequencyRange": "3 × 10¹¹ Hz – 4.3 × 10¹⁴ Hz",
    "typicalSources": "Thermal agitation of molecules, hot bodies, Sun, heat lamps",
    "primaryApplications": "Remote controls, thermal imaging, night-vision goggles, greenhouse heating"
  },
  {
    "band": "Visible Light",
    "wavelengthRange": "400 nm – 700 nm",
    "frequencyRange": "4.3 × 10¹⁴ Hz – 7.5 × 10¹⁴ Hz",
    "typicalSources": "Outer valence electron transitions in excited atoms, incandescence, LEDs",
    "primaryApplications": "Human visual perception, photosynthesis in plants, optical microscopy, fiber optics"
  },
  {
    "band": "Ultraviolet (UV)",
    "wavelengthRange": "10 nm – 400 nm",
    "frequencyRange": "7.5 × 10¹⁴ Hz – 3 × 10¹⁶ Hz",
    "typicalSources": "High-temperature bodies, Sun, mercury discharge lamps, electric welding arcs",
    "primaryApplications": "Water purification / sterilization, counterfeit note detection, LASIK eye surgery"
  },
  {
    "band": "X-Rays",
    "wavelengthRange": "0.01 nm – 10 nm (~0.1 Å – 100 Å)",
    "frequencyRange": "3 × 10¹⁶ Hz – 3 × 10¹⁹ Hz",
    "typicalSources": "Deceleration of fast electrons (Bremsstrahlung), inner-shell atomic transitions",
    "primaryApplications": "Medical diagnostic radiography, CT scanning, airport security, crystal structure analysis"
  },
  {
    "band": "Gamma Rays (γ)",
    "wavelengthRange": "< 0.01 nm (< 10⁻¹¹ m)",
    "frequencyRange": "> 3 × 10¹⁹ Hz (> 30 EHz)",
    "typicalSources": "Nuclear de-excitation, radioactive decay (Co-60), cosmic ray showers",
    "primaryApplications": "Radiation cancer therapy, industrial sterilization of surgical tools, nuclear physics"
  }
];

export const TABLE_07_VISIBLE_LIGHT: Table07_VisibleLightItem[] = [
  {
    "color": "Red",
    "approxWavelength": "620 – 750 nm",
    "approxFrequency": "400 – 484 THz",
    "photonEnergy": "1.65 – 2.00 eV",
    "dispersionBehavior": "Longest wavelength; least deviated in prism"
  },
  {
    "color": "Orange",
    "approxWavelength": "590 – 620 nm",
    "approxFrequency": "484 – 508 THz",
    "photonEnergy": "2.00 – 2.10 eV",
    "dispersionBehavior": "Intermediate long wavelength"
  },
  {
    "color": "Yellow",
    "approxWavelength": "570 – 590 nm",
    "approxFrequency": "508 – 526 THz",
    "photonEnergy": "2.10 – 2.17 eV",
    "dispersionBehavior": "Reference mean color for optical flint/crown glass"
  },
  {
    "color": "Green",
    "approxWavelength": "495 – 570 nm",
    "approxFrequency": "526 – 606 THz",
    "photonEnergy": "2.17 – 2.50 eV",
    "dispersionBehavior": "Peak sensitivity of human daylight vision (~555 nm)"
  },
  {
    "color": "Blue",
    "approxWavelength": "450 – 495 nm",
    "approxFrequency": "606 – 667 THz",
    "photonEnergy": "2.50 – 2.75 eV",
    "dispersionBehavior": "Strongly scattered by air molecules (Rayleigh scattering)"
  },
  {
    "color": "Indigo",
    "approxWavelength": "420 – 450 nm",
    "approxFrequency": "667 – 714 THz",
    "photonEnergy": "2.75 – 2.95 eV",
    "dispersionBehavior": "Traditional mnemonic category (ROYGBIV)"
  },
  {
    "color": "Violet",
    "approxWavelength": "380 – 420 nm",
    "approxFrequency": "714 – 789 THz",
    "photonEnergy": "2.95 – 3.26 eV",
    "dispersionBehavior": "Shortest wavelength; most deviated in prism"
  }
];

export const TABLE_08_SPECTRUM_APPLICATIONS: Table08_SpectrumApplicationsItem[] = [
  {
    "technology": "Cellular & Satellite Comm",
    "primaryBand": "Radio & Microwaves",
    "operatingFrequencies": "700 MHz – 5 GHz (Cellular); 10 – 30 GHz (Ku/Ka Satellite)",
    "physicalPrinciple": "Low atmospheric absorption; penetrates fog and rain easily."
  },
  {
    "technology": "Radar (Radio Detection & Ranging)",
    "primaryBand": "Microwaves",
    "operatingFrequencies": "1 GHz – 40 GHz",
    "physicalPrinciple": "Short wavelength allows focused directional beaming and reflection from aircraft/clouds."
  },
  {
    "technology": "Thermal Imaging & Night Vision",
    "primaryBand": "Infrared (Mid & Long IR)",
    "operatingFrequencies": "8 – 14 µm wavelength window",
    "physicalPrinciple": "Human body (310 K) radiates peak blackbody radiation in the infrared band."
  },
  {
    "technology": "Optical Fiber Internet",
    "primaryBand": "Near Infrared / Visible",
    "operatingFrequencies": "1310 nm & 1550 nm (telecom windows)",
    "physicalPrinciple": "Total internal reflection in high-purity silica fibers with minimum Rayleigh attenuation."
  },
  {
    "technology": "Sterilization & Water Purification",
    "primaryBand": "Ultraviolet (UV-C)",
    "operatingFrequencies": "254 nm wavelength",
    "physicalPrinciple": "Disrupts DNA thymine dimers in bacteria and viruses, neutralizing reproduction."
  },
  {
    "technology": "Medical Diagnostic Radiography",
    "primaryBand": "X-Rays",
    "operatingFrequencies": "0.01 – 1 nm (1 keV – 100 keV photons)",
    "physicalPrinciple": "Photoelectric absorption by dense calcium bones produces high-contrast shadowgraphs."
  },
  {
    "technology": "Oncology Radiation Therapy",
    "primaryBand": "Gamma Rays",
    "operatingFrequencies": "> 1 MeV (Cobalt-60 / Linear Accelerators)",
    "physicalPrinciple": "Focused ionizing energy destroys DNA double strands in targeted tumor cells."
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "title": "Displacement Current Definition and Origins",
    "category": "Displacement Current",
    "severity": "critical",
    "description": "Displacement current is fundamentally associated with a time-varying electric displacement field, not physical charge carrier transport.",
    "wrongAssumption": "Assuming displacement current represents actual physical particles (like electrons or ions) jumping across an insulator gap.",
    "correctRule": "Displacement current in vacuum is purely equal to epsilon_0 * (dPhi_E / dt); no matter moves across the gap.",
    "trapScenario": "A question asks what flows between the plates of a vacuum capacitor during charging. Choosing 'electrons' instead of 'displacement current' loses marks."
  },
  {
    "id": "trap-02",
    "title": "Vacuum Displacement Current Formula",
    "category": "Displacement Current",
    "severity": "critical",
    "description": "In vacuum, displacement current is strictly epsilon_0 times the time rate of change of signed electric flux.",
    "wrongAssumption": "Writing I_d = (1 / mu_0) * (dPhi_E / dt) or confusing epsilon_0 with mu_0.",
    "correctRule": "I_d = epsilon_0 * (dPhi_E / dt). Dimensional check: [F/m] * [V*m/s] = [F*V/s] = [C/s] = [A].",
    "trapScenario": "Selecting an answer with 1/epsilon_0 or mu_0 in a multiple-choice formula question."
  },
  {
    "id": "trap-03",
    "title": "No Charge Carriers in Vacuum Gap",
    "category": "Displacement Current",
    "severity": "high",
    "description": "In a perfect capacitor with vacuum or ideal dielectric, zero conduction current passes across the gap.",
    "wrongAssumption": "Believing that because a current flows in the circuit wires, an equal conduction current must cross the gap.",
    "correctRule": "I_c(gap) = 0, but I_d(gap) = I_wire. The effective total current is conserved.",
    "trapScenario": "A question asks for the value of the conduction current midway between capacitor plates during charging. The correct answer is 0 A."
  },
  {
    "id": "trap-04",
    "title": "Conduction and Displacement Current Equality",
    "category": "Displacement Current",
    "severity": "critical",
    "description": "During ideal capacitor charging or discharging, the wire conduction current exactly equals the gap displacement current at every instant.",
    "wrongAssumption": "Assuming displacement current is a tiny negligible fraction or secondary correction compared to wire current.",
    "correctRule": "I_d = I_c at every instant for an ideal capacitor, preserving continuity.",
    "trapScenario": "Given wire current I_c = 2.5 A, asking for displacement current in the gap. The answer is precisely 2.5 A."
  },
  {
    "id": "trap-05",
    "title": "Necessity of Maxwell's Correction",
    "category": "Displacement Current",
    "severity": "high",
    "description": "Ampère's original circuital law was incomplete and mathematically inconsistent for time-dependent electric fields.",
    "wrongAssumption": "Believing Ampère's original law was universally valid for all physical situations.",
    "correctRule": "Ampère's original law applies ONLY to steady DC currents (dE/dt = 0). Maxwell added the displacement current term to preserve continuity.",
    "trapScenario": "An exam question asks which Maxwell equation resolves the non-conservation of charge for time-varying fields: it is the Ampère-Maxwell law."
  },
  {
    "id": "trap-06",
    "title": "Total Effective Current Formulation",
    "category": "Displacement Current",
    "severity": "high",
    "description": "The complete Ampère-Maxwell law relates magnetic circulation to the total effective current piercing the chosen spanning surface.",
    "wrongAssumption": "Evaluating I_c and dPhi_E/dt on different surfaces and adding them together.",
    "correctRule": "Both conduction and displacement currents must be evaluated on the SAME chosen surface bounded by loop C.",
    "trapScenario": "Choosing a surface that cuts the wire and still trying to add the capacitor's gap displacement current to it."
  },
  {
    "id": "trap-07",
    "title": "Double Counting Prohibition",
    "category": "Displacement Current",
    "severity": "critical",
    "description": "Never add both wire conduction current and gap displacement current on a single surface.",
    "wrongAssumption": "Calculating I_total = I_c + I_d = 2*I for a flat surface cutting the wire.",
    "correctRule": "On the flat surface cutting the wire, I_c = I and I_d = 0 -> total = I. On the bulging surface in the gap, I_c = 0 and I_d = I -> total = I.",
    "trapScenario": "A question asks for the total enclosed current for a flat disk through the wire, offering both I and 2I as options. Choosing 2I is a fatal mistake."
  },
  {
    "id": "trap-08",
    "title": "Changing Electric Field Produces Magnetic Circulation",
    "category": "Displacement Current",
    "severity": "high",
    "description": "A time-varying electric field produces a circulating magnetic field in space even where no physical charges exist.",
    "wrongAssumption": "Assuming magnetic fields can only be created by physical moving charges (electrons).",
    "correctRule": "Both moving charges and time-varying electric fields generate magnetic fields.",
    "trapScenario": "Asking whether a magnetic field exists between capacitor plates during charging. Yes, it forms concentric circular loops!"
  },
  {
    "id": "trap-09",
    "title": "EM Waves Propagate through Vacuum",
    "category": "EM Waves",
    "severity": "critical",
    "description": "Electromagnetic waves propagate through pure vacuum at the speed of light.",
    "wrongAssumption": "Assuming light requires a subtle physical mechanical medium (luminiferous aether) to transmit oscillations.",
    "correctRule": "EM waves are self-sustaining oscillations of the electromagnetic field itself; empty space requires no supporting medium.",
    "trapScenario": "Comparing light with sound waves in deep space: sound cannot travel, but light travels freely."
  },
  {
    "id": "trap-10",
    "title": "No Mechanical Medium Required",
    "category": "EM Waves",
    "severity": "medium",
    "description": "Unlike acoustic or seismic waves, EM waves propagate best and fastest where there is zero matter.",
    "wrongAssumption": "Assuming that denser media speed up electromagnetic waves as they do for sound waves.",
    "correctRule": "Matter slows down EM waves (v = c/n < c), whereas sound waves speed up in denser media.",
    "trapScenario": "A question compares wave speeds in glass vs air for light and sound: light slows down in glass, while sound speeds up."
  },
  {
    "id": "trap-11",
    "title": "Transverse Nature of EM Waves",
    "category": "EM Waves",
    "severity": "critical",
    "description": "Electromagnetic waves are strictly transverse; longitudinal field components vanish in free space.",
    "wrongAssumption": "Assuming that electric or magnetic fields oscillate parallel to the direction of wave travel.",
    "correctRule": "Both E and B vectors are strictly perpendicular to the wave propagation vector k.",
    "trapScenario": "Asking which property proves light is transverse: polarization (longitudinal waves cannot be polarized)."
  },
  {
    "id": "trap-12",
    "title": "Mutual Perpendicularity of E and B",
    "category": "EM Waves",
    "severity": "critical",
    "description": "In an ideal vacuum plane wave, the electric field is strictly perpendicular to the magnetic field.",
    "wrongAssumption": "Assuming E and B can be parallel or at arbitrary angles in a propagating plane wave.",
    "correctRule": "E . B = 0 always for a plane electromagnetic wave in free space.",
    "trapScenario": "A problem specifies E along +y and B along +y; this can NEVER represent a propagating plane wave."
  },
  {
    "id": "trap-13",
    "title": "Fields Perpendicular to Propagation Direction",
    "category": "EM Waves",
    "severity": "high",
    "description": "Both E and B vectors are orthogonal to the wave propagation vector k.",
    "wrongAssumption": "Assuming a wave propagating along x can have an x-component of electric or magnetic field.",
    "correctRule": "E . k = 0 and B . k = 0.",
    "trapScenario": "Checking validity of a proposed wave equation: any non-zero E_x for a wave traveling along x disqualifies it as a free-space plane wave."
  },
  {
    "id": "trap-14",
    "title": "Propagation Direction from E Cross B",
    "category": "EM Waves",
    "severity": "critical",
    "description": "The wave propagation unit vector k_hat is strictly parallel to the cross product E x B.",
    "wrongAssumption": "Using B x E instead of E x B, or adding the vectors.",
    "correctRule": "k_hat = (E x B) / |E x B|. E along +y, B along +z -> y_hat x z_hat = +x_hat.",
    "trapScenario": "Given E along +z and wave traveling along +x; finding B. Since z_hat x (-y_hat) = +x_hat, B must be along -y!"
  },
  {
    "id": "trap-15",
    "title": "E and B Oscillate Strictly in Phase",
    "category": "EM Waves",
    "severity": "critical",
    "description": "In a propagating vacuum plane wave, electric and magnetic fields reach their peaks and zeros at identical positions and times.",
    "wrongAssumption": "Believing that E and B are out of phase by 90 degrees (pi/2) like in resonant AC circuits.",
    "correctRule": "Phase difference Delta phi = 0. They oscillate simultaneously in phase.",
    "trapScenario": "An exam question presents four pairs of wave equations; only the pair with identical phase arguments (kx - omega*t) is correct."
  },
  {
    "id": "trap-16",
    "title": "Magnetic Amplitude Calculation from E_0",
    "category": "EM Waves",
    "severity": "high",
    "description": "Magnetic field peak amplitude is calculated as B_0 = E_0 / c.",
    "wrongAssumption": "Multiplying E_0 by c instead of dividing, leading to unphysically astronomical magnetic fields.",
    "correctRule": "B_0 = E_0 / c. Given E_0 = 300 V/m, B_0 = 300 / 3e8 = 10^-6 T = 1 microtesla.",
    "trapScenario": "Calculating B_0 as 300 * 3e8 = 9e10 T; selecting this absurd number wastes marks."
  },
  {
    "id": "trap-17",
    "title": "Vacuum Wave Speed Invariance",
    "category": "EM Waves",
    "severity": "critical",
    "description": "The speed of all electromagnetic waves in vacuum is exactly c = 1 / sqrt(mu_0 * eps_0).",
    "wrongAssumption": "Assuming higher-amplitude, higher-frequency, or higher-intensity waves travel faster through vacuum.",
    "correctRule": "Speed in vacuum is an invariant constant c for all wavelengths, intensities, and polarizations.",
    "trapScenario": "Asking if intense laser light travels faster than dim radio waves in vacuum: both travel at the exact same speed c."
  },
  {
    "id": "trap-18",
    "title": "All Spectrum Bands Travel at c in Vacuum",
    "category": "EM Spectrum",
    "severity": "critical",
    "description": "Gamma rays, X-rays, UV, visible light, IR, microwaves, and radio waves all travel at identical speed c in vacuum.",
    "wrongAssumption": "Claiming that gamma rays travel faster than radio waves because they carry much higher photon energy.",
    "correctRule": "Vacuum is completely non-dispersive for electromagnetic radiation; group and phase velocities equal c across the entire spectrum.",
    "trapScenario": "Comparing arrival times of simultaneous gamma-ray burst and radio emission from a distant supernova through interstellar vacuum: both arrive simultaneously."
  },
  {
    "id": "trap-19",
    "title": "Wave Speed in Material Media Differs from Vacuum",
    "category": "EM Waves",
    "severity": "high",
    "description": "In a material medium, wave speed is v = 1 / sqrt(mu * eps) = c / n, which is less than c.",
    "wrongAssumption": "Assuming light travels at 3.00 × 10⁸ m/s inside glass or water.",
    "correctRule": "In glass (n = 1.5), v = 3e8 / 1.5 = 2.0e8 m/s. The speed drops substantially.",
    "trapScenario": "Using c instead of v in a problem set inside an optical fiber."
  },
  {
    "id": "trap-20",
    "title": "Inverse Frequency and Wavelength Relationship",
    "category": "EM Waves",
    "severity": "high",
    "description": "In vacuum, frequency and wavelength are inversely related via c = f * lambda.",
    "wrongAssumption": "Assuming that a wave with twice the wavelength has twice the frequency.",
    "correctRule": "f is proportional to 1/lambda: doubling wavelength halves frequency.",
    "trapScenario": "Comparing two waves: Wave A has lambda = 400 nm, Wave B has lambda = 800 nm. Wave A has TWICE the frequency of Wave B."
  },
  {
    "id": "trap-21",
    "title": "Distinction between f and omega",
    "category": "EM Waves",
    "severity": "medium",
    "description": "Linear frequency f is measured in Hz; angular frequency omega is measured in rad/s, related by omega = 2*pi*f.",
    "wrongAssumption": "Directly equating f with omega without multiplying or dividing by 2*pi.",
    "correctRule": "omega = 2*pi*f. In the phase argument sin(kx - omega*t), the coefficient of t is omega, NOT f.",
    "trapScenario": "Given E = E_0 sin(kx - 6e14 t); finding frequency f. f = 6e14 / (2*pi) approx 9.55e13 Hz, NOT 6e14 Hz!"
  },
  {
    "id": "trap-22",
    "title": "Distinction between Wave Number k and Frequency",
    "category": "EM Waves",
    "severity": "medium",
    "description": "Wave number k = 2*pi / lambda represents spatial frequency, not temporal frequency.",
    "wrongAssumption": "Confusing wave number k (rad/m) with ordinary frequency or spring constants.",
    "correctRule": "k = 2*pi / lambda = omega / c. Coefficient of x in wave argument is k.",
    "trapScenario": "Extracting wavelength from E = 50 sin(1.5e7 x - 4.5e15 t): lambda = 2*pi / 1.5e7 approx 4.19e-7 m = 419 nm."
  },
  {
    "id": "trap-23",
    "title": "Both Fields Transport Energy",
    "category": "Wave Energy & Intensity",
    "severity": "high",
    "description": "Electromagnetic waves transport real physical energy through space via coupled electric and magnetic fields.",
    "wrongAssumption": "Believing that magnetic fields do no work, so they cannot transport energy in an EM wave.",
    "correctRule": "Both fields store and transport energy; total energy density is u = u_E + u_B.",
    "trapScenario": "Asking whether magnetic field energy travels with the wave: yes, in lockstep with electric energy."
  },
  {
    "id": "trap-24",
    "title": "Equipartition of Electric and Magnetic Energy Densities",
    "category": "Wave Energy & Intensity",
    "severity": "critical",
    "description": "In a vacuum plane wave, the electric energy density exactly equals the magnetic energy density: u_E = u_B at all times.",
    "wrongAssumption": "Assuming the electric field carries almost all the energy because E_0 is 3e8 times larger than B_0 in SI units.",
    "correctRule": "u_E = (1/2)*eps_0*E^2 and u_B = B^2 / (2*mu_0). Since B = E/c and c = 1/sqrt(mu_0*eps_0), u_E = u_B identically!",
    "trapScenario": "A question asks what percentage of total EM wave energy is carried by the electric field: exactly 50%!"
  },
  {
    "id": "trap-25",
    "title": "Intensity Scales with Square of Field Amplitude",
    "category": "Wave Energy & Intensity",
    "severity": "critical",
    "description": "Average wave intensity is proportional to E_0^2 and B_0^2.",
    "wrongAssumption": "Assuming that doubling the electric field amplitude doubles the intensity.",
    "correctRule": "I is proportional to E_0^2: doubling field amplitude increases intensity by a factor of FOUR (2^2 = 4).",
    "trapScenario": "If the electric field amplitude is increased from 100 V/m to 300 V/m (3x), intensity increases by 3^2 = 9x!"
  },
  {
    "id": "trap-26",
    "title": "Radiation Pressure Existence",
    "category": "Radiation Pressure",
    "severity": "high",
    "description": "Because electromagnetic waves transport momentum (p = U/c), they exert mechanical pressure upon surfaces.",
    "wrongAssumption": "Assuming light has zero mass so it can exert zero force or pressure.",
    "correctRule": "Photons carry momentum p = E/c. Continuous waves exert radiation pressure p_rad = I/c (absorber) or 2I/c (reflector).",
    "trapScenario": "Asking why comet tails point away from the Sun: solar radiation pressure and solar wind push dust particles outward."
  },
  {
    "id": "trap-27",
    "title": "Spectrum Extends Vastly Beyond Visible Light",
    "category": "EM Spectrum",
    "severity": "medium",
    "description": "Visible light constitutes only an infinitesimally narrow band (400–700 nm) of the total electromagnetic spectrum.",
    "wrongAssumption": "Thinking that electromagnetic radiation only refers to luminous visible phenomena.",
    "correctRule": "Radio waves, microwaves, IR, UV, X-rays, and gamma rays are all electromagnetic waves identical in fundamental nature to visible light.",
    "trapScenario": "A student classifying Wi-Fi signals as 'sound waves' because they cannot see them: Wi-Fi is microwave EM radiation."
  },
  {
    "id": "trap-28",
    "title": "Radio Wavelengths Exceed Microwave Wavelengths",
    "category": "EM Spectrum",
    "severity": "high",
    "description": "In the standard educational spectrum, radio waves have longer wavelengths and lower frequencies than microwaves.",
    "wrongAssumption": "Placing microwaves before radio waves in the spectrum ordering.",
    "correctRule": "Order of increasing frequency: Radio -> Microwave -> IR -> Visible -> UV -> X-ray -> Gamma.",
    "trapScenario": "Ranking wavelengths: lambda(Radio) > lambda(Microwave) > lambda(IR)."
  },
  {
    "id": "trap-29",
    "title": "Infrared Position between Microwaves and Visible Light",
    "category": "EM Spectrum",
    "severity": "medium",
    "description": "Infrared radiation spans the gap between millimeter microwaves and visible red light (700 nm to 1 mm).",
    "wrongAssumption": "Placing infrared on the high-frequency side of visible light.",
    "correctRule": "Infra = 'below': Infrared frequencies are below red light (lower frequency, longer wavelength).",
    "trapScenario": "Ordering frequencies: f(Microwave) < f(Infrared) < f(Visible Red)."
  },
  {
    "id": "trap-30",
    "title": "Ultraviolet Frequency Exceeds Visible Light",
    "category": "EM Spectrum",
    "severity": "medium",
    "description": "Ultraviolet radiation lies immediately beyond the violet edge of the visible spectrum with higher frequencies and shorter wavelengths.",
    "wrongAssumption": "Confusing infrared and ultraviolet positions relative to visible light.",
    "correctRule": "Ultra = 'beyond': Ultraviolet frequencies are above violet light (higher frequency, shorter wavelength).",
    "trapScenario": "Ranking photon energies: E(Infrared) < E(Visible) < E(Ultraviolet)."
  },
  {
    "id": "trap-31",
    "title": "X-Rays and Gamma Rays Occupy High-Frequency Domain",
    "category": "EM Spectrum",
    "severity": "high",
    "description": "X-rays and gamma rays represent the highest-frequency, shortest-wavelength, and highest-energy regimes of the spectrum.",
    "wrongAssumption": "Assuming UV radiation has higher frequency than X-rays.",
    "correctRule": "f(UV) < f(X-ray) < f(Gamma).",
    "trapScenario": "Ordering penetrating power through lead shielding: Gamma > X-ray > UV."
  },
  {
    "id": "trap-32",
    "title": "X-Ray vs Gamma-Ray Distinction is Physical Origin",
    "category": "EM Spectrum",
    "severity": "critical",
    "description": "X-rays and gamma rays overlap in wavelength and frequency; they are classified by mechanism of generation, not numerical frequency alone.",
    "wrongAssumption": "Believing there is an absolute universal wavelength cutoff (e.g. exactly 0.01 nm) strictly separating X-rays from gamma rays.",
    "correctRule": "X-rays originate from atomic electron deceleration/inner shell transitions; gamma rays originate from nuclear transitions and radioactive decay.",
    "trapScenario": "A 100 keV photon produced by nuclear decay is a gamma ray; an identical 100 keV photon from a linear accelerator tube is an X-ray!"
  },
  {
    "id": "trap-33",
    "title": "Red Light Wavelength Exceeds Violet Light",
    "category": "EM Spectrum",
    "severity": "critical",
    "description": "Within the visible spectrum, red light has the longest wavelength (~700 nm) and violet has the shortest (~400 nm).",
    "wrongAssumption": "Thinking violet light has the longest wavelength.",
    "correctRule": "lambda(Red) approx 700 nm > lambda(Violet) approx 400 nm. ROYGBIV is ordered by decreasing wavelength!",
    "trapScenario": "Diffraction grating problem: maximum angular spread occurs for red light because theta is proportional to lambda."
  },
  {
    "id": "trap-34",
    "title": "Violet Light Has Higher Frequency than Red Light",
    "category": "EM Spectrum",
    "severity": "critical",
    "description": "Because wavelength and frequency are inversely related, violet light has higher frequency (~7.5 × 10¹⁴ Hz) than red light (~4.3 × 10¹⁴ Hz).",
    "wrongAssumption": "Assuming that because red light has longer wavelength, it also has higher frequency.",
    "correctRule": "f(Violet) > f(Red). Violet photons carry ~3.1 eV, whereas red photons carry ~1.8 eV.",
    "trapScenario": "Photoelectric effect threshold: red light may fail to eject electrons from a metal where violet light succeeds effortlessly."
  },
  {
    "id": "trap-35",
    "title": "Photon Energy Scales Linearly with Frequency",
    "category": "Photon Energy",
    "severity": "high",
    "description": "Photon energy is given by E_gamma = h*f = h*c / lambda.",
    "wrongAssumption": "Assuming radio photons carry the same energy as gamma photons.",
    "correctRule": "Higher frequency = greater energy per quantum. Gamma photons are millions of times more energetic than visible photons.",
    "trapScenario": "Explaining why gamma rays cause ionizing cell damage while radio waves cannot: individual radio photon energy is far below atomic ionization thresholds."
  },
  {
    "id": "trap-36",
    "title": "Spectrum Boundaries are Approximate Conventions",
    "category": "EM Spectrum",
    "severity": "medium",
    "description": "Spectral band borders are approximate consensus ranges rather than fundamental quantum cliffs.",
    "wrongAssumption": "Claiming that 399 nm is strictly UV while 401 nm is universally visible for all human beings under all conditions.",
    "correctRule": "Retinal sensitivity drops off continuously; boundaries between bands are nominal educational conventions.",
    "trapScenario": "Selecting an answer that treats 0.1 mm as an exact rigid physical boundary between microwaves and IR."
  },
  {
    "id": "trap-37",
    "title": "Microwaves are Technically High-Frequency Radio",
    "category": "EM Spectrum",
    "severity": "medium",
    "description": "In electrical engineering, microwaves (UHF/SHF/EHF) are categorized as a sub-band of radio-frequency radiation.",
    "wrongAssumption": "Thinking microwaves are an entirely unrelated physical entity with unique non-electromagnetic properties.",
    "correctRule": "Microwaves are simply short-wavelength radio waves (1 mm to 0.1 m).",
    "trapScenario": "A question asks what type of radiation Wi-Fi (2.4 GHz) uses: both 'microwaves' and 'radio frequency waves' are technically correct descriptors."
  },
  {
    "id": "trap-38",
    "title": "Overlapping Energies of Hard X-Rays and Soft Gamma Rays",
    "category": "EM Spectrum",
    "severity": "high",
    "description": "High-energy X-rays from synchrotron facilities have shorter wavelengths than low-energy gamma rays from some nuclear decays.",
    "wrongAssumption": "Believing every gamma ray has higher frequency than every X-ray.",
    "correctRule": "The bands overlap significantly between 10 keV and 1000 keV (0.001 nm to 0.1 nm).",
    "trapScenario": "An exam statement asserts that 'all gamma rays have shorter wavelength than all X-rays'. This statement is physically FALSE."
  },
  {
    "id": "trap-39",
    "title": "Static Fields are NOT Propagating Radiation",
    "category": "EM Waves",
    "severity": "critical",
    "description": "Static electrostatic and magnetostatic fields do not propagate through space as radiation.",
    "wrongAssumption": "Describing the static field around a stationary bar magnet or charged comb as an 'electromagnetic wave'.",
    "correctRule": "EM radiation requires time-varying fields that decouple from sources and propagate away at speed c; static fields store localized energy only.",
    "trapScenario": "A problem asks whether a stationary point charge emits radiation: it produces an electrostatic Coulomb field, but zero radiation."
  },
  {
    "id": "trap-40",
    "title": "EM Waves vs Mechanical Sound Waves",
    "category": "EM Waves",
    "severity": "critical",
    "description": "Electromagnetic waves are transverse field vibrations traveling at ~3 × 10⁸ m/s; sound waves are longitudinal mechanical matter vibrations traveling at ~340 m/s in air.",
    "wrongAssumption": "Confusing radio broadcasting (electromagnetic waves) with the audible sound emerging from the speaker (acoustic pressure waves).",
    "correctRule": "Radio waves travel from the transmitter tower to the antenna at speed c; sound travels from speaker cone to ear at ~340 m/s in air.",
    "trapScenario": "Comparing transit times: a radio broadcast travels around the world (c) in 0.13 s, while sound in the room travels 3 meters in 0.01 s."
  },
  {
    "id": "trap-41",
    "title": "Interference and Wave Optics Scope Boundary",
    "category": "Wave Nature & Geometry",
    "severity": "medium",
    "description": "Young's double-slit interference, thin-film colors, and diffraction belong to Chapter 24 (Wave Optics).",
    "wrongAssumption": "Overcomplicating Chapter 22 Formula Vault with advanced Young's slit derivations or Fresnel zones.",
    "correctRule": "Focus strictly on EM wave field equations, transverse nature, wave speed, Poynting vector, and spectrum.",
    "trapScenario": "Looking for fringe-width formulas beta = lambda*D/d in Chapter 22: find them in Chapter 24 (Wave Optics)."
  },
  {
    "id": "trap-42",
    "title": "Photoelectric Effect Derivations Scope Boundary",
    "category": "Photon Energy",
    "severity": "medium",
    "description": "Einstein's photoelectric equation h*f = phi + K_max and de Broglie matter waves belong to Chapter 23 (Dual Nature).",
    "wrongAssumption": "Expecting stopping potential and work function derivations in Chapter 22.",
    "correctRule": "Use photon energy E = h*f only as a conceptual scale factor across the EM spectrum.",
    "trapScenario": "Looking for stopping potential graphs in Chapter 22: find them in Chapter 23."
  },
  {
    "id": "trap-43",
    "title": "No Fabricated PYQ or Weightage Claims",
    "category": "IISER Exam Prep",
    "severity": "high",
    "description": "Official IISER IAT papers do not publish rigid per-chapter percentage quotas.",
    "wrongAssumption": "Relying on fabricated claims like 'Chapter 22 always accounts for exactly 13.3% of the physics exam'.",
    "correctRule": "Prepare thoroughly across all 3 modules; IISER questions frequently synthesize displacement current with capacitors, and EM waves with optics.",
    "trapScenario": "Skipping displacement current because an unverified online blog claimed only the spectrum is asked: displacement current is a core topic!"
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-a",
    "title": "Test A: Displacement Current from Capacitor Charging",
    "module": "Displacement Current",
    "given": "Capacitance C = 2.0 µF = 2.0 × 10⁻⁶ F, Voltage rate of change dV/dt = 3.0 V/s",
    "formula": "I_d = C \\frac{dV}{dt}",
    "calculation": "I_d = (2.0 \\times 10^{-6} \\text{ F}) \\times (3.0 \\text{ V/s}) = 6.0 \\times 10^{-6} \\text{ A} = 6.0 \\; \\mu\\text{A}",
    "result": "6.0",
    "unit": "µA",
    "keyTakeaway": "Gap displacement current is directly determined by the rate of change of capacitor potential difference."
  },
  {
    "id": "test-b",
    "title": "Test B: Zero Displacement Current in Static Field",
    "module": "Displacement Current",
    "given": "Constant, steady electric field: dE/dt = 0, dPhi_E/dt = 0",
    "formula": "I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}",
    "calculation": "I_d = \\varepsilon_0 \\times 0 = 0.0 \\text{ A}",
    "result": "0.0",
    "unit": "A",
    "keyTakeaway": "A static electric field produces zero displacement current; displacement current requires time-varying fields."
  },
  {
    "id": "test-c",
    "title": "Test C: Conduction and Displacement Current Equality",
    "module": "Displacement Current",
    "given": "Ideal charging vacuum capacitor with wire current I_c = 5.0 µA",
    "formula": "I_d = I_c",
    "calculation": "I_d(\\text{gap}) = 5.0 \\; \\mu\\text{A}; \\ \\text{Total enclosed on single surface } = 5.0 \\; \\mu\\text{A} \\text{ (not 10.0 } \\mu\\text{A})",
    "result": "5.0",
    "unit": "µA",
    "keyTakeaway": "Wire conduction current equals gap displacement current; neither is lost and they are never double-counted."
  },
  {
    "id": "test-d",
    "title": "Test D: Magnetic Field inside Charging Capacitor",
    "module": "Displacement Current",
    "given": "Circular plate radius R = 0.10 m, charging current I = 0.80 A, observation radius r = 0.050 m (r < R)",
    "formula": "B(r) = \\frac{\\mu_0 I r}{2\\pi R^2}",
    "calculation": "B(0.05) = \\frac{(4\\pi \\times 10^{-7}) \\times 0.80 \\times 0.050}{2\\pi \\times (0.10)^2} = \\frac{2 \\times 10^{-7} \\times 0.040}{0.010} = 8.0 \\times 10^{-7} \\text{ T}",
    "result": "8.0e-7",
    "unit": "T (0.80 µT)",
    "keyTakeaway": "Inside the plate radius, the induced magnetic field scales linearly with distance r from the central axis."
  },
  {
    "id": "test-e",
    "title": "Test E: Magnetic Field at Plate Perimeter",
    "module": "Displacement Current",
    "given": "R = 0.10 m, I = 0.80 A, observation at plate edge r = R = 0.10 m",
    "formula": "B(R) = \\frac{\\mu_0 I}{2\\pi R}",
    "calculation": "B(0.10) = \\frac{(4\\pi \\times 10^{-7}) \\times 0.80}{2\\pi \\times 0.10} = 2 \\times 10^{-7} \\times 8.0 = 1.60 \\times 10^{-6} \\text{ T}",
    "result": "1.6e-6",
    "unit": "T (1.60 µT)",
    "keyTakeaway": "Maximum induced magnetic field occurs at the outer rim (r = R) of the circular capacitor plates."
  },
  {
    "id": "test-f",
    "title": "Test F: Magnetic Field outside Plate Radius",
    "module": "Displacement Current",
    "given": "R = 0.10 m, I = 0.80 A, observation outside plates at r = 0.20 m (r > R)",
    "formula": "B(r) = \\frac{\\mu_0 I}{2\\pi r}",
    "calculation": "B(0.20) = \\frac{(4\\pi \\times 10^{-7}) \\times 0.80}{2\\pi \\times 0.20} = 2 \\times 10^{-7} \\times 4.0 = 8.0 \\times 10^{-7} \\text{ T}",
    "result": "8.0e-7",
    "unit": "T (0.80 µT)",
    "keyTakeaway": "Outside the plates, the field falls off as 1/r, matching an infinite straight wire carrying current I."
  },
  {
    "id": "test-g",
    "title": "Test G: Vacuum Electromagnetic Wave Speed",
    "module": "Electromagnetic Waves",
    "given": "\\mu_0 = 1.25663706 \\times 10^{-6} \\text{ H/m}, \\ \\varepsilon_0 = 8.8541878 \\times 10^{-12} \\text{ F/m}",
    "formula": "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}",
    "calculation": "c = \\frac{1}{\\sqrt{(1.25663706 \\times 10^{-6}) \\times (8.8541878 \\times 10^{-12})}} = 299\\,792\\,458 \\text{ m/s} \\approx 3.00 \\times 10^8 \\text{ m/s}",
    "result": "2.99792e8",
    "unit": "m/s",
    "keyTakeaway": "Maxwell's wave speed in vacuum matches the speed of light exactly, uniting optics with electromagnetism."
  },
  {
    "id": "test-h",
    "title": "Test H: Magnetic Amplitude from Electric Amplitude",
    "module": "Electromagnetic Waves",
    "given": "Electric field amplitude E_0 = 300.0 V/m in vacuum",
    "formula": "B_0 = \\frac{E_0}{c}",
    "calculation": "B_0 = \\frac{300.0}{299\\,792\\,458} \\approx 1.000692 \\times 10^{-6} \\text{ T} \\approx 1.00 \\; \\mu\\text{T}",
    "result": "1.00069e-6",
    "unit": "T (~1.00 µT)",
    "keyTakeaway": "In SI units, magnetic field amplitude is numerically c times smaller than electric field amplitude."
  },
  {
    "id": "test-i",
    "title": "Test I: Electric Amplitude from Magnetic Amplitude",
    "module": "Electromagnetic Waves",
    "given": "Magnetic field amplitude B_0 = 2.0 µT = 2.0 × 10⁻⁶ T in vacuum",
    "formula": "E_0 = c B_0",
    "calculation": "E_0 = (299\\,792\\,458) \\times (2.0 \\times 10^{-6}) \\approx 599.585 \\text{ V/m} \\approx 600.0 \\text{ V/m}",
    "result": "599.585",
    "unit": "V/m",
    "keyTakeaway": "Even microtesla magnetic fields in an EM wave correspond to hundreds of volts per meter of electric field."
  },
  {
    "id": "test-j",
    "title": "Test J: Optical Frequency from Wavelength",
    "module": "Electromagnetic Waves",
    "given": "Vacuum wavelength \\lambda = 600.0 nm = 6.0 × 10⁻⁷ m (orange-red light)",
    "formula": "f = \\frac{c}{\\lambda}",
    "calculation": "f = \\frac{299\\,792\\,458}{600.0 \\times 10^{-9}} \\approx 4.99654 \\times 10^{14} \\text{ Hz} \\approx 500.0 \\text{ THz}",
    "result": "4.99654e14",
    "unit": "Hz (~500 THz)",
    "keyTakeaway": "Visible light oscillates at hundreds of terahertz (hundreds of trillions of times per second)."
  },
  {
    "id": "test-k",
    "title": "Test K: FM Radio Wavelength",
    "module": "Electromagnetic Waves",
    "given": "FM broadcasting frequency f = 100.0 MHz = 1.0 × 10⁸ Hz",
    "formula": "\\lambda = \\frac{c}{f}",
    "calculation": "\\lambda = \\frac{299\\,792\\,458}{1.0 \\times 10^8} \\approx 2.99792 \\text{ m} \\approx 3.00 \\text{ m}",
    "result": "2.99792",
    "unit": "m",
    "keyTakeaway": "Commercial FM radio signals have macroscopic wavelengths of approximately 3 meters."
  },
  {
    "id": "test-l",
    "title": "Test L: Angular Frequency of Radio Wave",
    "module": "Electromagnetic Waves",
    "given": "Frequency f = 100.0 MHz = 1.0 × 10⁸ Hz",
    "formula": "\\omega = 2\\pi f",
    "calculation": "\\omega = 2\\pi \\times (1.0 \\times 10^8) \\approx 6.283185 \\times 10^8 \\text{ rad/s}",
    "result": "6.28319e8",
    "unit": "rad/s",
    "keyTakeaway": "Angular frequency incorporates the 2*pi phase factor required in sinusoidal wave equations."
  },
  {
    "id": "test-m",
    "title": "Test M: Wave Number of Radio Wave",
    "module": "Electromagnetic Waves",
    "given": "Wavelength \\lambda = 3.0 m",
    "formula": "k = \\frac{2\\pi}{\\lambda}",
    "calculation": "k = \\frac{2\\pi}{3.0} \\approx 2.094395 \\text{ rad/m}",
    "result": "2.09440",
    "unit": "rad/m",
    "keyTakeaway": "Wave number specifies the spatial rate of phase progression per meter along the wave path."
  },
  {
    "id": "test-n",
    "title": "Test N: Plane-Wave Propagation Direction",
    "module": "Electromagnetic Waves",
    "given": "\\vec{E} = E_0 \\sin(kx - \\omega t)\\hat{y}, \\quad \\vec{B} = B_0 \\sin(kx - \\omega t)\\hat{z}",
    "formula": "\\hat{k} = \\hat{E} \\times \\hat{B}",
    "calculation": "\\hat{y} \\times \\hat{z} = +\\hat{x}",
    "result": "+x direction",
    "unit": "vector",
    "keyTakeaway": "Electric field along y and magnetic field along z propagate the wave strictly along +x."
  },
  {
    "id": "test-o",
    "title": "Test O: Reverse Magnetic Field Direction",
    "module": "Electromagnetic Waves",
    "given": "\\vec{E} = E_0 \\sin(kx + \\omega t)\\hat{y}, \\quad \\vec{B} = -B_0 \\sin(kx + \\omega t)\\hat{z}",
    "formula": "\\hat{k} = \\hat{E} \\times \\hat{B}",
    "calculation": "\\hat{y} \\times (-\\hat{z}) = -(\\hat{y} \\times \\hat{z}) = -\\hat{x}",
    "result": "-x direction",
    "unit": "vector",
    "keyTakeaway": "Reversing the magnetic field orientation reverses the physical direction of wave propagation."
  },
  {
    "id": "test-p",
    "title": "Test P: Phase Coincidence of Electric and Magnetic Fields",
    "module": "Electromagnetic Waves",
    "given": "Vacuum plane wave: E(x,t) = E_0 sin(kx - omega*t), B(x,t) = B_0 sin(kx - omega*t)",
    "formula": "\\Delta\\phi = \\phi_E - \\phi_B",
    "calculation": "\\Delta\\phi = (kx - \\omega t) - (kx - \\omega t) = 0.0 \\text{ rad}",
    "result": "0.0",
    "unit": "rad (strictly in phase)",
    "keyTakeaway": "In a free-space plane wave, electric and magnetic crests and nodes coincide perfectly in space and time."
  },
  {
    "id": "test-q",
    "title": "Test Q: Average Wave Intensity",
    "module": "Electromagnetic Waves",
    "given": "Electric field amplitude E_0 = 300.0 V/m in vacuum",
    "formula": "I_{\\text{avg}} = \\frac{1}{2} c \\varepsilon_0 E_0^2",
    "calculation": "I_{\\text{avg}} = 0.5 \\times (299\\,792\\,458) \\times (8.8541878 \\times 10^{-12}) \\times (300.0)^2 = 0.5 \\times (2.6544187 \\times 10^{-3}) \\times 90000 \\approx 119.45 \\text{ W/m}^2",
    "result": "119.45",
    "unit": "W/m²",
    "keyTakeaway": "Average power flux delivered per square meter depends quadratically on electric field amplitude."
  },
  {
    "id": "test-r",
    "title": "Test R: Average Energy Density",
    "module": "Electromagnetic Waves",
    "given": "Electric field amplitude E_0 = 300.0 V/m, I_avg = 119.45 W/m²",
    "formula": "\\langle u \\rangle = \\frac{1}{2} \\varepsilon_0 E_0^2 = \\frac{I_{\\text{avg}}}{c}",
    "calculation": "\\langle u \\rangle = \\frac{119.4488}{299\\,792\\,458} \\approx 3.98438 \\times 10^{-7} \\text{ J/m}^3",
    "result": "3.98438e-7",
    "unit": "J/m³",
    "keyTakeaway": "Average energy density in free space equals average wave intensity divided by the speed of light."
  },
  {
    "id": "test-s",
    "title": "Test S: Energy Equipartition Proof",
    "module": "Electromagnetic Waves",
    "given": "E_0 = 300.0 V/m, B_0 = 1.00069 × 10⁻⁶ T in vacuum",
    "formula": "u_E = \\frac{1}{2}\\varepsilon_0 E_0^2, \\quad u_B = \\frac{B_0^2}{2\\mu_0}",
    "calculation": "u_E = 0.5 \\times 8.8541878 \\times 10^{-12} \\times 90000 = 3.98438 \\times 10^{-7} \\text{ J/m}^3; \\ u_B = \\frac{(1.000692 \\times 10^{-6})^2}{2 \\times 1.25663706 \\times 10^{-6}} = 3.98438 \\times 10^{-7} \\text{ J/m}^3",
    "result": "u_E = u_B (100% equal)",
    "unit": "J/m³",
    "keyTakeaway": "Electric and magnetic energy densities are strictly equal at every instant and location in a vacuum plane wave."
  },
  {
    "id": "test-t",
    "title": "Test T: Doubling Amplitude Quadruples Intensity",
    "module": "Electromagnetic Waves",
    "given": "Initial amplitude E_1 = 300.0 V/m (I_1 = 119.45 W/m²); New amplitude E_2 = 600.0 V/m (2x)",
    "formula": "\\frac{I_2}{I_1} = \\left(\\frac{E_2}{E_1}\\right)^2",
    "calculation": "\\frac{I_2}{I_1} = 2^2 = 4.0; \\ I_2 = 4 \\times 119.4488 = 477.80 \\text{ W/m}^2",
    "result": "4.0x increase",
    "unit": "ratio",
    "keyTakeaway": "Intensity scales quadratically with field amplitude: doubling field amplitude quadruples wave intensity."
  },
  {
    "id": "test-u",
    "title": "Test U: Radiation Pressure on Absorber",
    "module": "Electromagnetic Waves",
    "given": "Incident intensity I = 600.0 W/m², normal incidence, 100% absorbing black surface",
    "formula": "p_{\\text{rad,abs}} = \\frac{I}{c}",
    "calculation": "p_{\\text{rad}} = \\frac{600.0}{299\\,792\\,458} \\approx 2.00138 \\times 10^{-6} \\text{ Pa} = 2.00 \\; \\mu\\text{Pa}",
    "result": "2.00138e-6",
    "unit": "Pa (~2.00 µPa)",
    "keyTakeaway": "A black surface absorbs all incident photon momentum, exerting pressure p = I/c."
  },
  {
    "id": "test-v",
    "title": "Test V: Radiation Pressure on Reflector",
    "module": "Electromagnetic Waves",
    "given": "Incident intensity I = 600.0 W/m², normal incidence, 100% specular reflecting mirror",
    "formula": "p_{\\text{rad,ref}} = \\frac{2I}{c}",
    "calculation": "p_{\\text{rad}} = \\frac{2 \\times 600.0}{299\\,792\\,458} \\approx 4.00277 \\times 10^{-6} \\text{ Pa} = 4.00 \\; \\mu\\text{Pa}",
    "result": "4.00277e-6",
    "unit": "Pa (~4.00 µPa)",
    "keyTakeaway": "A reflecting mirror reverses photon momentum, exerting exactly TWICE the pressure of an absorbing surface."
  },
  {
    "id": "test-w",
    "title": "Test W: Visible Spectrum Boundary Frequencies",
    "module": "Electromagnetic Spectrum",
    "given": "\\lambda_{\\text{violet}} = 400.0 nm, \\ \\lambda_{\\text{red}} = 700.0 nm in vacuum",
    "formula": "f = \\frac{c}{\\lambda}",
    "calculation": "f_{\\text{violet}} = \\frac{299\\,792\\,458}{400.0 \\times 10^{-9}} \\approx 7.49481 \\times 10^{14} \\text{ Hz}; \\ f_{\\text{red}} = \\frac{299\\,792\\,458}{700.0 \\times 10^{-9}} \\approx 4.28275 \\times 10^{14} \\text{ Hz}",
    "result": "Violet: 7.49e14 Hz, Red: 4.28e14 Hz",
    "unit": "Hz",
    "keyTakeaway": "Shorter visible wavelength (violet) has higher frequency than longer visible wavelength (red)."
  },
  {
    "id": "test-x",
    "title": "Test X: Infrared vs Ultraviolet Hierarchy",
    "module": "Electromagnetic Spectrum",
    "given": "Infrared band (~10 µm) vs Ultraviolet band (~200 nm)",
    "formula": "f = \\frac{c}{\\lambda}",
    "calculation": "f_{\\text{IR}}(10 \\; \\mu\\text{m}) = 3.0 \\times 10^{13} \\text{ Hz}; \\ f_{\\text{UV}}(200 \\text{ nm}) = 1.5 \\times 10^{15} \\text{ Hz} \\implies f_{\\text{UV}} > f_{\\text{IR}}, \\; \\lambda_{\\text{IR}} > \\lambda_{\\text{UV}}",
    "result": "f_UV > f_IR (50x higher)",
    "unit": "hierarchy",
    "keyTakeaway": "Ultraviolet has strictly higher frequency, shorter wavelength, and higher photon energy than infrared."
  },
  {
    "id": "test-y",
    "title": "Test Y: Radio vs Gamma Extremes",
    "module": "Electromagnetic Spectrum",
    "given": "Radio wave (100 m) vs Gamma ray (10⁻¹² m)",
    "formula": "f = \\frac{c}{\\lambda}",
    "calculation": "f_{\\text{radio}} = 3.0 \\times 10^6 \\text{ Hz}; \\ f_{\\gamma} = 3.0 \\times 10^{20} \\text{ Hz} \\implies \\text{Frequency ratio } = 10^{14}",
    "result": "Gamma frequency is 10^14 times higher",
    "unit": "ratio",
    "keyTakeaway": "The electromagnetic spectrum spans over fourteen orders of magnitude between radio and gamma radiation."
  },
  {
    "id": "test-z",
    "title": "Test Z: Complete Spectrum Ordering",
    "module": "Electromagnetic Spectrum",
    "given": "All seven electromagnetic spectrum categories",
    "formula": "\\text{Radio} \\to \\text{Microwave} \\to \\text{IR} \\to \\text{Visible} \\to \\text{UV} \\to \\text{X-ray} \\to \\gamma",
    "calculation": "\\text{Frequency increases continuously from left to right; wavelength decreases continuously from left to right}",
    "result": "Strict Monotonic Progression",
    "unit": "verified",
    "keyTakeaway": "Standard mnemonic ordering strictly obeys inverse frequency-wavelength proportionality."
  },
  {
    "id": "test-aa",
    "title": "Test AA: Optional Photon Energy Calculation",
    "module": "Electromagnetic Spectrum",
    "given": "Green visible light \\lambda = 500.0 nm, h = 6.62607015 × 10⁻³⁴ J·s",
    "formula": "E = \\frac{hc}{\\lambda}",
    "calculation": "E = \\frac{(6.62607 \\times 10^{-34}) \\times (299\\,792\\,458)}{500.0 \\times 10^{-9}} = 3.9729 \\times 10^{-19} \\text{ J} = \\frac{3.9729 \\times 10^{-19}}{1.60218 \\times 10^{-19}} \\approx 2.47968 \\text{ eV}",
    "result": "2.47968",
    "unit": "eV",
    "keyTakeaway": "Visible photons carry 2–3 eV of discrete energy, sufficient to trigger photochemical sight reactions in rod/cone cells."
  },
  {
    "id": "test-ab",
    "title": "Test AB: Wavelength Reduction Entering Medium",
    "module": "Electromagnetic Waves",
    "given": "Vacuum wavelength \\lambda_0 = 600.0 nm, glass refractive index n = 1.50",
    "formula": "\\lambda_n = \\frac{\\lambda_0}{n}, \\quad f_n = f_0",
    "calculation": "\\lambda_n = \\frac{600.0 \\text{ nm}}{1.50} = 400.0 \\text{ nm}; \\ f = \\frac{c}{\\lambda_0} = 5.0 \\times 10^{14} \\text{ Hz} = \\text{constant}",
    "result": "400.0 nm (f unchanged)",
    "unit": "nm",
    "keyTakeaway": "On entering a denser medium, wave speed and wavelength reduce by factor n, while frequency remains strictly invariant."
  },
  {
    "id": "test-ac",
    "title": "Test AC: Boundary and Physical Consistency Audits",
    "module": "Comprehensive",
    "given": "Extreme limits: dPhi_E/dt = 0, E_0 = 0, f = 0, I = 0",
    "formula": "I_d(0) = 0, \\ B(r=0)=0, \\ I_{\\text{avg}}(E_0=0)=0, \\ \\vec{E} \\cdot \\vec{B} = 0",
    "calculation": "Verified: Zero flux change yields zero displacement current; center of capacitor axis has B = 0; zero wave amplitude yields zero intensity; E and B remain strictly orthogonal.",
    "result": "All 10 physical boundary constraints verified",
    "unit": "Audit Passed",
    "keyTakeaway": "Mathematical models rigorously respect Maxwell-Faraday induction laws, energy conservation, and thermodynamic limits."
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
  adaptObjectTable('t01', 'T01: Displacement Current Master', 'Capacitor charging, electric flux derivative, and Ampere-Maxwell law', TABLE_01_DISPLACEMENT_CURRENT, 'Displacement current I_d = eps_0 dPhi_E/dt restores continuity of total current everywhere.'),
  adaptObjectTable('t02', 'T02: Charging Capacitor Field Dynamics', 'Conduction current outside, displacement current inside plates', TABLE_02_CHARGING_CAPACITOR, 'I_c in the wire equals I_d between the capacitor plates at every instant.'),
  adaptObjectTable('t03', 'T03: Electromagnetic Wave Characteristics', 'Wave speed, transverse nature, orthogonality of E, B, and k', TABLE_03_EMW_FUNDAMENTALS, 'c = 1 / sqrt(mu_0 eps_0) and E_0 / B_0 = c.'),
  adaptObjectTable('t04', 'T04: Electric & Magnetic Field Relationships', 'Instantaneous field ratios, phase equality, and wave equations', TABLE_04_FIELDS_RELATIONS, 'E and B fields oscillate in exact phase and are mutually perpendicular to propagation.'),
  adaptObjectTable('t05', 'T05: Energy Density & Poynting Vector', 'Electric vs magnetic energy density, intensity, and radiation pressure', TABLE_05_ENERGY_INTENSITY, 'Energy is shared equally between electric and magnetic fields: u_E = u_B = 0.5 eps_0 E^2.'),
  adaptObjectTable('t06', 'T06: Complete Electromagnetic Spectrum', 'Radio, microwave, infrared, visible, UV, X-ray, and gamma ray bands', TABLE_06_EM_SPECTRUM, 'Wavelength ranges from > 1 m (radio) to < 10^-12 m (gamma rays).'),
  adaptObjectTable('t07', 'T07: Visible Light Spectrum Landmarks', 'VIBGYOR wavelength ranges, photon energies, and eye sensitivity', TABLE_07_VISIBLE_LIGHT, 'Visible spectrum spans ~380 nm (violet, ~3.2 eV) to ~700 nm (red, ~1.77 eV).'),
  adaptObjectTable('t08', 'T08: Spectrum Production & Practical Applications', 'Antennas, klystrons, thermal emitters, LEDs, X-ray tubes, and nuclear decay', TABLE_08_SPECTRUM_APPLICATIONS, 'Microwaves used in radar; infrared in remote controls; UV in water purification; X-rays in medicine.')
];
