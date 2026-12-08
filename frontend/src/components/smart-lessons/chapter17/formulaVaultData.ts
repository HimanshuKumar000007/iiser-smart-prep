/**
 * IISER SmartPrep — Chapter 17: Current Electricity
 * Premium Physics Formula Vault Master Data Source
 * 
 * Exact architectural parity with Chapter 01 (Units and Measurements)
 * and Chapter 16 (Electrostatic Potential and Capacitance).
 * 12 syllabus modules, 121 master formula cards, 12 quick-reference tables,
 * 45 critical IISER IAT conceptual traps, and 32 verified scientific test cases.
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
  expectedValue: number;
  actualValue: number;
  verified: boolean;
  unit: string;
  examSignificance: string;
}

export interface Table01_CurrentChargeItem {
  quantity: string;
  formula: string;
  siUnit: string;
  dimensions: string;
  physicalMeaning: string;
  notes: string;
}

export interface Table02_CurrentDensityDriftItem {
  quantity: string;
  formula: string;
  siUnit: string;
  dimensions: string;
  significance: string;
  keyCondition: string;
}

export interface Table03_ResistanceResistivityItem {
  property: string;
  equation: string;
  siUnit: string;
  dimensions: string;
  physicalRole: string;
  limits: string;
}

export interface Table04_OhmicNonOhmicItem {
  deviceType: string;
  viGraph: string;
  staticResistance: string;
  dynamicResistance: string;
  symmetry: string;
  physicalCause: string;
}

export interface Table05_MaterialResistivityItem {
  materialClass: string;
  resistivityRange: string;
  tempCoefficient: string;
  carrierDensity: string;
  primaryApplications: string;
}

export interface Table06_TemperatureDependenceItem {
  parameter: string;
  formula: string;
  unit: string;
  validityRange: string;
  behaviorInMetals: string;
  behaviorInSemiconductors: string;
}

export interface Table07_ElectricalPowerEnergyItem {
  concept: string;
  formula: string;
  siUnit: string;
  dimensions: string;
  notes: string;
}

export interface Table08_CellsInternalResistanceItem {
  state: string;
  current: string;
  terminalVoltage: string;
  internalDrop: string;
  sourcePower: string;
  loadPower: string;
  efficiency: string;
}

export interface Table09_ResistorCombinationsItem {
  configuration: string;
  equivalentFormula: string;
  currentRule: string;
  voltageRule: string;
  extremeProperty: string;
}

export interface Table10_CellCombinationsItem {
  cellArrangement: string;
  equivalentEMF: string;
  equivalentInternalR: string;
  loadCurrent: string;
  bestOperatingCondition: string;
}

export interface Table11_KirchhoffsRulesItem {
  rule: string;
  mathematicalForm: string;
  fundamentalLaw: string;
  traversalSign: string;
  circuitRole: string;
}

export interface Table12_WheatstoneBridgeItem {
  feature: string;
  formula: string;
  condition: string;
  practicalRelevance: string;
}

// ── SYLLABUS MODULES ────────────────────────────────────────────────────────
export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    "id": "mod1",
    "number": 1,
    "title": "Electric Current",
    "shortTitle": "Electric Current",
    "description": "Definition of electric current, instantaneous and average current, charge transport, conventional direction vs electron motion, and scalar circuit properties.",
    "cardCount": 8
  },
  {
    "id": "mod2",
    "number": 2,
    "title": "Electric Currents in Conductors",
    "shortTitle": "Currents in Conductors",
    "description": "Macroscopic current density vector, surface flux integrals, microscopic charge transport, carrier concentrations, and conductor cross-sectional geometry.",
    "cardCount": 8
  },
  {
    "id": "mod3",
    "number": 3,
    "title": "Ohm's Law",
    "shortTitle": "Ohm's Law",
    "description": "Macroscopic V-I linearity, operational resistance, conductance, microscopic vector form J = sigma E, uniform wire resistance R = rho L / A, and V-I slope analysis.",
    "cardCount": 9
  },
  {
    "id": "mod4",
    "number": 4,
    "title": "Drift of Electrons and Origin of Resistivity",
    "shortTitle": "Electron Drift & Drude",
    "description": "Classical Drude free-electron model, microscopic relaxation time, drift velocity vectors, electron mobility, Drude conductivity, and thermal vs drift speed comparison.",
    "cardCount": 11
  },
  {
    "id": "mod5",
    "number": 5,
    "title": "Limitations of Ohm's Law",
    "shortTitle": "Limitations of Ohm's Law",
    "description": "Deviations from linearity, static vs differential (dynamic) resistance, heated filament bulbs, semiconductor diodes, and negative differential resistance.",
    "cardCount": 7
  },
  {
    "id": "mod6",
    "number": 6,
    "title": "Resistivity of Various Materials",
    "shortTitle": "Material Resistivity",
    "description": "Intrinsic resistivity vs geometry-dependent resistance, wire stretching and radius scaling, resistance alloys (Nichrome/Constantan), semiconductors, and superconductors.",
    "cardCount": 10
  },
  {
    "id": "mod7",
    "number": 7,
    "title": "Temperature Dependence of Resistivity",
    "shortTitle": "Temperature Dependence",
    "description": "Temperature coefficient of resistivity alpha, linear approximations for metals and alloys, negative alpha in semiconductors, platinum resistance thermometry, and model bounds.",
    "cardCount": 8
  },
  {
    "id": "mod8",
    "number": 8,
    "title": "Electrical Energy and Power",
    "shortTitle": "Power & Joule Heat",
    "description": "Electric power P = VI = I^2 R = V^2 / R, electrical work, Joule heating law H = I^2 R t, commercial kilowatt-hour conversion, series/parallel power division, and efficiency.",
    "cardCount": 11
  },
  {
    "id": "mod9",
    "number": 9,
    "title": "Cells, EMF and Internal Resistance",
    "shortTitle": "Cells & EMF",
    "description": "Electromotive force, real cell model with internal resistance r, discharging vs charging terminal voltage, open-circuit, short-circuit, maximum power transfer theorem, and cell efficiency.",
    "cardCount": 14
  },
  {
    "id": "mod10",
    "number": 10,
    "title": "Cells and Resistors in Series and Parallel",
    "shortTitle": "Series & Parallel",
    "description": "Equivalent series and parallel resistance, voltage and current division rules, series cells with aligned/opposing polarities, identical parallel cells, and unequal parallel cells.",
    "cardCount": 12
  },
  {
    "id": "mod11",
    "number": 11,
    "title": "Kirchhoff's Rules",
    "shortTitle": "Kirchhoff's Rules",
    "description": "Kirchhoff's junction rule (charge conservation), loop rule (energy conservation), passive sign conventions for resistors and EMF sources, mesh current formulation, and negative signs.",
    "cardCount": 11
  },
  {
    "id": "mod12",
    "number": 12,
    "title": "Wheatstone Bridge",
    "shortTitle": "Wheatstone Bridge",
    "description": "Diamond bridge topology, galvanometer null condition Ig = 0, balance condition R1/R2 = R3/R4, equivalent resistance, meter bridge principle, and end corrections.",
    "cardCount": 12
  }
];

// ── MASTER FORMULA VAULT CARDS ──────────────────────────────────────────────
export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "mod1-instantaneous-current",
    "name": "Instantaneous Electric Current",
    "module": "Electric Current",
    "moduleId": 1,
    "category": "current-definition",
    "type": "core",
    "latex": "I = \\lim_{\\Delta t \\to 0} \\frac{\\Delta Q}{\\Delta t} = \\frac{dq}{dt}",
    "description": "The instantaneous rate of net electric charge flowing across a specified oriented cross-section of a conductor.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Instantaneous electric current",
        "unit": "A (amperes)"
      },
      {
        "symbol": "q",
        "meaning": "Net electric charge crossing the surface",
        "unit": "C (coulombs)"
      },
      {
        "symbol": "t",
        "meaning": "Time",
        "unit": "s (seconds)"
      }
    ],
    "validity": [
      "Oriented cross-section chosen",
      "Macroscopic charge continuum",
      "Delta t -> 0"
    ],
    "signConvention": "Positive along conventional positive charge transport; opposite to electron motion.",
    "whenToUse": "Calculate the current at any instant given charge as a function of time q(t).",
    "examInsight": "If q(t) = at^2 + bt + c, instantaneous current is dq/dt = 2at + b. Do not confuse instantaneous current with average current Delta Q / Delta t.",
    "relatedIds": [
      "mod1-average-current",
      "mod1-charge-integral",
      "mod2-current-density-vector"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod1-average-current",
    "name": "Average Electric Current",
    "module": "Electric Current",
    "moduleId": 1,
    "category": "current-definition",
    "type": "equation",
    "latex": "I_{\\text{avg}} = \\frac{\\Delta Q}{\\Delta t} = \\frac{Q(t_2) - Q(t_1)}{t_2 - t_1}",
    "description": "Total charge transferred across an oriented conductor cross-section divided by the finite time interval.",
    "variables": [
      {
        "symbol": "I_{avg}",
        "meaning": "Average electric current",
        "unit": "A (C/s)"
      },
      {
        "symbol": "\\Delta Q",
        "meaning": "Total net charge transferred",
        "unit": "C"
      },
      {
        "symbol": "\\Delta t",
        "meaning": "Finite observation duration",
        "unit": "s"
      }
    ],
    "validity": [
      "\\Delta t > 0",
      "Gross net transfer of charge over the interval"
    ],
    "signConvention": "Signed positive if net positive charge crosses in the reference forward direction.",
    "whenToUse": "Finding mean current over finite durations, or when total charge and total time are given.",
    "examInsight": "Average current over [0, T] is (1/T) times the integral of I(t) dt. For sinusoidal AC without DC bias, full-cycle average is exactly zero.",
    "relatedIds": [
      "mod1-instantaneous-current",
      "mod1-charge-integral"
    ],
    "dimensions": "[I]",
    "isHighYield": false
  },
  {
    "id": "mod1-charge-integral",
    "name": "Charge from Time-Varying Current",
    "module": "Electric Current",
    "moduleId": 1,
    "category": "charge-transfer",
    "type": "equation",
    "latex": "\\Delta Q = \\int_{t_i}^{t_f} I(t) \\, dt",
    "description": "Net charge transferred across a conductor cross-section obtained from the area under the I-t curve.",
    "variables": [
      {
        "symbol": "\\Delta Q",
        "meaning": "Total charge transferred",
        "unit": "C"
      },
      {
        "symbol": "I(t)",
        "meaning": "Time-dependent current function",
        "unit": "A"
      },
      {
        "symbol": "t_i, t_f",
        "meaning": "Initial and final integration timestamps",
        "unit": "s"
      }
    ],
    "validity": [
      "Current I(t) is integrable over [t_i, t_f]"
    ],
    "signConvention": "Areas below the time axis represent net reverse charge flow.",
    "whenToUse": "When given an I-t graph or an analytical formula for I(t) and asked to find total charge or carrier count.",
    "examInsight": "Transferred charge is strictly the definite integral of current. For a linear ramp I(t) = kt, Q = 0.5 k t^2.",
    "relatedIds": [
      "mod1-instantaneous-current",
      "mod1-electron-count"
    ],
    "dimensions": "[I \\cdot T]",
    "isHighYield": true
  },
  {
    "id": "mod1-charge-steady",
    "name": "Charge Transfer in Steady Current",
    "module": "Electric Current",
    "moduleId": 1,
    "category": "charge-transfer",
    "type": "equation",
    "latex": "Q = I \\cdot \\Delta t",
    "description": "Total charge transported by a constant (steady DC) electric current over a duration Delta t.",
    "variables": [
      {
        "symbol": "Q",
        "meaning": "Charge transported",
        "unit": "C"
      },
      {
        "symbol": "I",
        "meaning": "Steady DC current magnitude",
        "unit": "A"
      },
      {
        "symbol": "\\Delta t",
        "meaning": "Time interval",
        "unit": "s"
      }
    ],
    "validity": [
      "Current magnitude and direction remain strictly constant over Delta t"
    ],
    "signConvention": "1 Ampere = 1 Coulomb per second.",
    "whenToUse": "Simple steady-state DC circuit charging or battery capacity problems.",
    "examInsight": "Ampere-hour (Ah) is a unit of charge, NOT power or energy: 1 Ah = 3600 C. A 2000 mAh battery holds 7200 C of charge.",
    "relatedIds": [
      "mod1-charge-integral",
      "mod1-electron-count"
    ],
    "dimensions": "[I \\cdot T]",
    "isHighYield": false
  },
  {
    "id": "mod1-electron-count",
    "name": "Quantized Electron Count",
    "module": "Electric Current",
    "moduleId": 1,
    "category": "charge-transfer",
    "type": "core",
    "latex": "|Q| = N e \\implies N = \\frac{|Q|}{e} = \\frac{|I| \\Delta t}{e}",
    "description": "Relates macroscopic transferred charge to the discrete integer count of elementary charge carriers (electrons).",
    "variables": [
      {
        "symbol": "N",
        "meaning": "Number of electrons crossing the plane",
        "unit": "dimensionless integer"
      },
      {
        "symbol": "|Q|",
        "meaning": "Absolute magnitude of charge",
        "unit": "C"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge = 1.602 x 10^-19 C",
        "unit": "C"
      },
      {
        "symbol": "I",
        "meaning": "Steady current",
        "unit": "A"
      }
    ],
    "validity": [
      "Single-carrier transport (electrons)",
      "Continuous current approximation"
    ],
    "signConvention": "Electrons carry negative charge -e; N is strictly a positive integer count.",
    "whenToUse": "Converting amperes or coulombs into the exact number of electrons passing per second.",
    "examInsight": "A current of 1 A corresponds to 1 / (1.602 x 10^-19) approx 6.242 x 10^18 electrons passing per second.",
    "relatedIds": [
      "mod1-electron-rate",
      "mod2-current-drift"
    ],
    "dimensions": "[1] (Dimensionless)",
    "isHighYield": true
  },
  {
    "id": "mod1-electron-rate",
    "name": "Electron Flow Rate",
    "module": "Electric Current",
    "moduleId": 1,
    "category": "charge-transfer",
    "type": "equation",
    "latex": "\\dot{N} = \\frac{dN}{dt} = \\frac{|I|}{e}",
    "description": "The instantaneous number of electrons crossing a conductor cross-section per second.",
    "variables": [
      {
        "symbol": "\\dot{N}",
        "meaning": "Electron flow rate (particles per second)",
        "unit": "s^{-1}"
      },
      {
        "symbol": "|I|",
        "meaning": "Current magnitude",
        "unit": "A"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge = 1.602 x 10^-19 C",
        "unit": "C"
      }
    ],
    "validity": [
      "Pure electronic conduction in metals"
    ],
    "signConvention": "Electrons physically flow in the opposite direction of the conventional current vector.",
    "whenToUse": "Particle accelerator beam currents, electron gun calculations, or cathode ray tubes.",
    "examInsight": "For a 1 mA electron beam, flow rate is 10^-3 / (1.6 x 10^-19) = 6.25 x 10^15 electrons/sec.",
    "relatedIds": [
      "mod1-electron-count",
      "mod2-electron-density-mag"
    ],
    "dimensions": "[T^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod1-conventional-direction",
    "name": "Conventional Current vs Electron Drift",
    "module": "Electric Current",
    "moduleId": 1,
    "category": "current-direction",
    "type": "rule",
    "latex": "\\vec{I}_{\\text{conv}} \\parallel \\vec{E}, \\qquad \\vec{v}_d \\parallel -\\vec{E} \\implies \\vec{I}_{\\text{conv}} \\text{ is opposite to } \\vec{v}_d",
    "description": "Conventional current flows along the direction of the applied electric field (from high to low potential), while negative conduction electrons drift opposite to the field.",
    "variables": [
      {
        "symbol": "\\vec{I}_{\\text{conv}}",
        "meaning": "Direction of conventional current",
        "unit": "direction"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Applied internal electric field",
        "unit": "V/m"
      },
      {
        "symbol": "\\vec{v}_d",
        "meaning": "Average electron drift velocity",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Metallic conductor with negatively charged mobile electrons"
    ],
    "signConvention": "High potential (+) to low potential (-) for external circuit conventional current.",
    "whenToUse": "Circuit polarity labeling, Hall effect signs, and interpreting drift calculations.",
    "examInsight": "Ben Franklin historically defined conventional current as positive charge flow. In electrolytes or plasmas, both positive and negative ions contribute additively to current.",
    "relatedIds": [
      "mod2-electron-current-density",
      "mod4-drift-velocity-vector"
    ],
    "dimensions": "Directional rule",
    "isHighYield": true
  },
  {
    "id": "mod1-current-scalar-nature",
    "name": "Current as a Signed Scalar Quantity",
    "module": "Electric Current",
    "moduleId": 1,
    "category": "current-definition",
    "type": "rule",
    "latex": "I_1 + I_2 = I_{\\text{total}} \\quad (\\text{Scalar algebraic addition, independent of wire angle } \\theta)",
    "description": "Electric current has direction along a wire, but does NOT obey vector addition rules. Currents add algebraically at junctions regardless of the physical geometric angle between connecting wires.",
    "variables": [
      {
        "symbol": "I_1, I_2",
        "meaning": "Branch currents entering a junction",
        "unit": "A"
      },
      {
        "symbol": "I_{\\text{total}}",
        "meaning": "Total algebraic current",
        "unit": "A"
      },
      {
        "symbol": "\\theta",
        "meaning": "Spatial angle between wire branches",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Lumped DC circuit branches",
      "Charge conservation holds at node"
    ],
    "signConvention": "Scalar signs (+/-) designate forward or reverse branch flow.",
    "whenToUse": "Conceptual questions probing whether electric current is a vector or a scalar.",
    "examInsight": "Current is a scalar because it does not obey vector triangle or parallelogram law. Current density J, however, is a genuine spatial vector.",
    "relatedIds": [
      "mod2-current-density-vector",
      "mod11-junction-rule-kcl"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod2-current-density-mag",
    "name": "Current Density Magnitude",
    "module": "Electric Currents in Conductors",
    "moduleId": 2,
    "category": "current-density",
    "type": "core",
    "latex": "J = \\frac{I}{A}",
    "description": "Current per unit cross-sectional area perpendicular to the direction of current flow in a uniform conductor.",
    "variables": [
      {
        "symbol": "J",
        "meaning": "Current density magnitude",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "I",
        "meaning": "Total electric current",
        "unit": "A"
      },
      {
        "symbol": "A",
        "meaning": "Cross-sectional area normal to flow",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Current is uniformly distributed across cross-section A",
      "Surface is perpendicular to current"
    ],
    "signConvention": "Positive magnitude.",
    "whenToUse": "Determining microscopic flux intensity or comparing different cross-sections of a tapered wire carrying steady current.",
    "examInsight": "In a non-uniform wire with varying cross-section, current I remains CONSTANT throughout (charge conservation), but current density J is inversely proportional to area: J proportional to 1/A.",
    "relatedIds": [
      "mod2-current-density-vector",
      "mod2-current-drift"
    ],
    "dimensions": "[I \\cdot L^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod2-current-density-vector",
    "name": "Current Density Vector and Flux Integral",
    "module": "Electric Currents in Conductors",
    "moduleId": 2,
    "category": "current-density",
    "type": "theorem",
    "latex": "I = \\iint_S \\vec{J} \\cdot d\\vec{A} = \\iint_S J \\cos\\theta \\, dA",
    "description": "Total electric current represented as the macroscopic surface integral of the current density vector field across an oriented surface S.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Total current through surface S",
        "unit": "A"
      },
      {
        "symbol": "\\vec{J}",
        "meaning": "Current density vector",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "d\\vec{A}",
        "meaning": "Oriented differential surface area vector",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between J vector and surface normal",
        "unit": "rad"
      }
    ],
    "validity": [
      "General non-uniform fields and curved surfaces",
      "Steady state or quasi-static flow"
    ],
    "signConvention": "Current is positive when flux passes along the chosen normal direction of dA.",
    "whenToUse": "Calculating current through an inclined cross-section or when J(r) varies radially.",
    "examInsight": "If J(r) = J_0 (1 - r^2/R^2) in a cylindrical wire, integrate J(r) * 2 pi r dr from 0 to R. Never just multiply J by pi R^2.",
    "relatedIds": [
      "mod2-current-density-mag",
      "mod3-microscopic-ohms"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod2-uniform-flux",
    "name": "Uniform Current Density Normal to Area",
    "module": "Electric Currents in Conductors",
    "moduleId": 2,
    "category": "current-density",
    "type": "equation",
    "latex": "I = J A \\cos\\theta",
    "description": "Current passing through a planar area oriented at angle theta with respect to a uniform current density field.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "A"
      },
      {
        "symbol": "J",
        "meaning": "Uniform current density magnitude",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "A",
        "meaning": "Planar area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between J and the surface normal n_hat",
        "unit": "deg"
      }
    ],
    "validity": [
      "Uniform J across entire area A"
    ],
    "signConvention": "Maximum current when theta = 0 (cross-section perpendicular to flow); zero current when theta = 90 deg.",
    "whenToUse": "Oblique cross-sections of wires or tilted electrodes.",
    "examInsight": "If an oblique cut is made at angle phi to the wire axis, the surface normal is at theta = phi to the axis. Check whether the problem defines angle to axis or to normal.",
    "relatedIds": [
      "mod2-current-density-mag",
      "mod2-current-density-vector"
    ],
    "dimensions": "[I]",
    "isHighYield": false
  },
  {
    "id": "mod2-carrier-density",
    "name": "General Charge Carrier Current Density",
    "module": "Electric Currents in Conductors",
    "moduleId": 2,
    "category": "carrier-transport",
    "type": "theorem",
    "latex": "\\vec{J} = \\sum_s n_s q_s \\vec{v}_{d,s}",
    "description": "Total current density in a conducting medium composed of multiple mobile carrier species (e.g. electrons and holes in semiconductors, cations and anions in electrolytes).",
    "variables": [
      {
        "symbol": "\\vec{J}",
        "meaning": "Total current density vector",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "n_s",
        "meaning": "Number density of species s",
        "unit": "\\text{m}^{-3}"
      },
      {
        "symbol": "q_s",
        "meaning": "Electric charge of species s",
        "unit": "C"
      },
      {
        "symbol": "\\vec{v}_{d,s}",
        "meaning": "Mean drift velocity vector of species s",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Multiple independent charge carrier species",
      "Linear superposition of carrier drifts"
    ],
    "signConvention": "Both positive ions moving along E and negative ions moving opposite E produce J in the SAME forward direction.",
    "whenToUse": "Electrolytic solutions (CuSO4, NaCl), ionized gases/plasmas, and intrinsic/extrinsic semiconductors.",
    "examInsight": "In an electrolyte with n_+ positive ions drifting right and n_- negative ions drifting left: J = n_+ q_+ v_+ + n_- q_- v_-. The two terms ADD, not subtract!",
    "relatedIds": [
      "mod2-electron-current-density",
      "mod4-drude-conductivity"
    ],
    "dimensions": "[I \\cdot L^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod2-electron-current-density",
    "name": "Electron Current Density Vector",
    "module": "Electric Currents in Conductors",
    "moduleId": 2,
    "category": "carrier-transport",
    "type": "core",
    "latex": "\\vec{J} = -n_e e \\vec{v}_d = n_e e (-\\vec{v}_d)",
    "description": "Current density vector for metallic conduction by electrons, explicitly demonstrating that the negative electron charge makes J parallel to the electric field.",
    "variables": [
      {
        "symbol": "\\vec{J}",
        "meaning": "Current density vector",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "n_e",
        "meaning": "Free electron number density",
        "unit": "\\text{m}^{-3}"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge = 1.602 x 10^-19 C",
        "unit": "C"
      },
      {
        "symbol": "\\vec{v}_d",
        "meaning": "Electron drift velocity vector",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Metallic conductors where only conduction band electrons are mobile"
    ],
    "signConvention": "Since electron drift v_d is opposite to E, -e * v_d is in the SAME direction as E. Therefore J is parallel to E.",
    "whenToUse": "Relating vector microscopic transport to Maxwell's equations and vector Ohm's law.",
    "examInsight": "Because electrons carry negative charge (-e), the minus sign cancels their negative drift direction: J = (-e)*v_d > 0 along E.",
    "relatedIds": [
      "mod1-conventional-direction",
      "mod4-drift-velocity-vector"
    ],
    "dimensions": "[I \\cdot L^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod2-electron-density-mag",
    "name": "Electron Current Density Magnitude",
    "module": "Electric Currents in Conductors",
    "moduleId": 2,
    "category": "carrier-transport",
    "type": "equation",
    "latex": "J = n_e e v_d",
    "description": "Scalar magnitude of current density expressed in terms of electron concentration and drift speed.",
    "variables": [
      {
        "symbol": "J",
        "meaning": "Current density magnitude",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "n_e",
        "meaning": "Conduction electron number density",
        "unit": "\\text{m}^{-3}"
      },
      {
        "symbol": "e",
        "meaning": "Magnitude of electron charge",
        "unit": "C"
      },
      {
        "symbol": "v_d",
        "meaning": "Magnitude of electron drift speed",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Uniform electron distribution across conductor cross-section"
    ],
    "signConvention": "Positive scalar magnitudes.",
    "whenToUse": "Determining drift speed directly from current density without needing conductor area.",
    "examInsight": "Notice that J depends only on material property n_e and drift speed v_d; it is completely independent of wire radius or length.",
    "relatedIds": [
      "mod2-current-density-mag",
      "mod2-current-drift",
      "mod4-drift-from-current"
    ],
    "dimensions": "[I \\cdot L^{-2}]",
    "isHighYield": false
  },
  {
    "id": "mod2-current-drift",
    "name": "Current from Electron Drift",
    "module": "Electric Currents in Conductors",
    "moduleId": 2,
    "category": "carrier-transport",
    "type": "core",
    "latex": "I = n_e e A v_d",
    "description": "The foundational microscopic equation linking macroscopic electric current to electron number density, charge, cross-sectional area, and drift speed.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "A"
      },
      {
        "symbol": "n_e",
        "meaning": "Free electron number density",
        "unit": "\\text{m}^{-3}"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge = 1.602 x 10^-19 C",
        "unit": "C"
      },
      {
        "symbol": "A",
        "meaning": "Conductor cross-sectional area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "v_d",
        "meaning": "Average electron drift speed",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Uniform cross-section A",
      "Uniform electron density n_e",
      "Steady current"
    ],
    "signConvention": "Macroscopic current magnitude.",
    "whenToUse": "Calculating electron drift velocity from circuit current, wire gauge, and metal properties.",
    "examInsight": "For copper, n_e approx 8.5 x 10^28 m^-3. In a 1 mm^2 wire carrying 1 A, v_d is only approx 0.07 mm/s (very slow!). Electric signals travel at ~c/sqrt(eps_r), not at drift speed.",
    "relatedIds": [
      "mod4-drift-from-current",
      "mod2-electron-density-mag",
      "mod3-wire-resistance"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod2-wire-area-circular",
    "name": "Circular Wire Cross-Sectional Area",
    "module": "Electric Currents in Conductors",
    "moduleId": 2,
    "category": "geometry",
    "type": "equation",
    "latex": "A = \\pi a^2 = \\frac{\\pi d^2}{4}",
    "description": "Cross-sectional area of a cylindrical conducting wire in terms of radius a or diameter d.",
    "variables": [
      {
        "symbol": "A",
        "meaning": "Cross-sectional area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "a",
        "meaning": "Wire radius",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Wire diameter",
        "unit": "m"
      }
    ],
    "validity": [
      "Cylindrical circular cross-section"
    ],
    "signConvention": "Positive geometric area.",
    "whenToUse": "Converting diameter or radius to area in resistance and drift speed calculations.",
    "examInsight": "Always check whether the problem specifies diameter or radius. A wire of diameter d has area pi d^2 / 4, so resistance is inversely proportional to d^2.",
    "relatedIds": [
      "mod3-wire-resistance",
      "mod6-circular-wire-diameter"
    ],
    "dimensions": "[L^2]",
    "isHighYield": false
  },
  {
    "id": "mod3-ohms-law-macroscopic",
    "name": "Macroscopic Ohm's Law",
    "module": "Ohm's Law",
    "moduleId": 3,
    "category": "ohms-law",
    "type": "core",
    "latex": "V = I R",
    "description": "Potential difference across an ohmic conductor is directly proportional to the current flowing through it, provided physical conditions (temperature, mechanical strain) remain constant.",
    "variables": [
      {
        "symbol": "V",
        "meaning": "Potential difference across conductor",
        "unit": "V (volts)"
      },
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "A (amperes)"
      },
      {
        "symbol": "R",
        "meaning": "Electrical resistance",
        "unit": "\\Omega \\text{ (ohms)}"
      }
    ],
    "validity": [
      "Ohmic linear conductor",
      "Constant temperature and strain",
      "Quasi-static steady current"
    ],
    "signConvention": "Passive sign convention: potential drops by IR in the direction of conventional current.",
    "whenToUse": "Analyzing linear circuits, determining required resistor values, and calculating branch voltage drops.",
    "examInsight": "Ohm's law is NOT a fundamental law of nature like Newton's or Maxwell's equations; it is an empirical constitutive relation obeyed by certain materials under restricted conditions.",
    "relatedIds": [
      "mod3-resistance-def",
      "mod3-microscopic-ohms",
      "mod3-wire-resistance"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod3-resistance-def",
    "name": "Electrical Resistance Definition",
    "module": "Ohm's Law",
    "moduleId": 3,
    "category": "ohms-law",
    "type": "equation",
    "latex": "R = \\frac{V}{I}",
    "description": "Opposition offered by a conductor to the flow of electric current, defined as the ratio of voltage drop to current.",
    "variables": [
      {
        "symbol": "R",
        "meaning": "Electrical resistance",
        "unit": "\\Omega \\text{ (V/A)}"
      },
      {
        "symbol": "V",
        "meaning": "Potential difference",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Electric current (I != 0)",
        "unit": "A"
      }
    ],
    "validity": [
      "Nonzero current I != 0",
      "For non-ohmic components, represents static operating-point resistance"
    ],
    "signConvention": "Resistance R is strictly positive for passive ordinary components.",
    "whenToUse": "Finding the resistance of any circuit element from measured current and voltage.",
    "examInsight": "For an ohmic conductor, R is independent of V and I. For a non-ohmic device (like a diode or bulb), the ratio V/I is the static resistance at that operating point, which changes as V changes.",
    "relatedIds": [
      "mod3-ohms-law-macroscopic",
      "mod3-conductance-def",
      "mod5-static-resistance"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod3-current-ohms",
    "name": "Current from Voltage and Resistance",
    "module": "Ohm's Law",
    "moduleId": 3,
    "category": "ohms-law",
    "type": "equation",
    "latex": "I = \\frac{V}{R}",
    "description": "Calculates the current drawn by a resistive element when a known potential difference V is applied across its terminals.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "A"
      },
      {
        "symbol": "V",
        "meaning": "Applied voltage",
        "unit": "V"
      },
      {
        "symbol": "R",
        "meaning": "Circuit resistance (R > 0)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Linear ohmic resistor",
      "R > 0 (strictly positive passive resistance)"
    ],
    "signConvention": "Current flows from high potential terminal to low potential terminal.",
    "whenToUse": "Determining branch currents in circuits driven by constant voltage sources.",
    "examInsight": "If R approaches 0, current I approaches infinity in an ideal model. In real circuits, current is limited by source internal resistance r.",
    "relatedIds": [
      "mod3-ohms-law-macroscopic",
      "mod9-circuit-current-single-cell"
    ],
    "dimensions": "[I]",
    "isHighYield": false
  },
  {
    "id": "mod3-conductance-def",
    "name": "Electrical Conductance",
    "module": "Ohm's Law",
    "moduleId": 3,
    "category": "ohms-law",
    "type": "core",
    "latex": "G = \\frac{1}{R} \\implies I = G V",
    "description": "Ease with which electric charge flows through a conductor, defined as the reciprocal of electrical resistance.",
    "variables": [
      {
        "symbol": "G",
        "meaning": "Electrical conductance",
        "unit": "\\text{S (siemens)} = \\Omega^{-1}"
      },
      {
        "symbol": "R",
        "meaning": "Electrical resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "R > 0"
    ],
    "signConvention": "Positive scalar quantity.",
    "whenToUse": "Analyzing parallel circuits where conductances add directly: G_p = G_1 + G_2 + ...",
    "examInsight": "The SI unit of conductance is Siemens (S), previously called mho (inverted ohm symbol). In parallel networks, summing conductances avoids tedious reciprocal algebra.",
    "relatedIds": [
      "mod3-resistance-def",
      "mod10-resistors-parallel"
    ],
    "dimensions": "[M^{-1} \\cdot L^{-2} \\cdot T^3 \\cdot I^2]",
    "isHighYield": true
  },
  {
    "id": "mod3-microscopic-ohms",
    "name": "Microscopic Vector Form of Ohm's Law",
    "module": "Ohm's Law",
    "moduleId": 3,
    "category": "microscopic-ohms",
    "type": "core",
    "latex": "\\vec{J} = \\sigma \\vec{E}",
    "description": "Local, microscopic formulation of Ohm's law: current density vector J at any point inside a conductor is directly proportional and parallel to the local electric field vector E.",
    "variables": [
      {
        "symbol": "\\vec{J}",
        "meaning": "Current density vector",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Electrical conductivity of material",
        "unit": "\\text{S/m} = (\\Omega\\cdot\\text{m})^{-1}"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector inside conductor",
        "unit": "\\text{V/m = N/C}"
      }
    ],
    "validity": [
      "Homogeneous and isotropic conducting medium",
      "Electric fields below dielectric breakdown threshold"
    ],
    "signConvention": "In an isotropic conductor, J and E vectors are strictly collinear and point in the identical direction.",
    "whenToUse": "Theoretical derivations connecting electrostatics to circuit theory, or non-uniform 3D conductors.",
    "examInsight": "This is the microscopic counterpart of V = IR. It proves that an electric field MUST exist inside a current-carrying conductor (unlike static electrostatics where E = 0 inside a conductor).",
    "relatedIds": [
      "mod3-resistivity-micro",
      "mod4-drude-conductivity",
      "mod2-current-density-vector"
    ],
    "dimensions": "[I \\cdot L^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod3-resistivity-micro",
    "name": "Microscopic Resistivity Formulation",
    "module": "Ohm's Law",
    "moduleId": 3,
    "category": "microscopic-ohms",
    "type": "equation",
    "latex": "\\vec{E} = \\rho \\vec{J} \\quad \\text{where} \\quad \\rho = \\frac{1}{\\sigma}",
    "description": "Expresses the local electric field driving current density J in terms of electrical resistivity rho.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "V/m"
      },
      {
        "symbol": "\\rho",
        "meaning": "Electrical resistivity of the material",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "\\vec{J}",
        "meaning": "Current density vector",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Electrical conductivity",
        "unit": "S/m"
      }
    ],
    "validity": [
      "Isotropic material where resistivity is a scalar rather than a tensor"
    ],
    "signConvention": "E and J are parallel for isotropic conductors.",
    "whenToUse": "Finding the internal electric field required to sustain a specific current density in a material.",
    "examInsight": "Resistivity rho is an INTRINSIC material property, completely independent of wire shape or size at a given temperature.",
    "relatedIds": [
      "mod3-microscopic-ohms",
      "mod6-resistivity-formula",
      "mod4-drude-resistivity"
    ],
    "dimensions": "[M \\cdot L \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod3-wire-resistance",
    "name": "Resistance of a Uniform Conductor",
    "module": "Ohm's Law",
    "moduleId": 3,
    "category": "ohms-law",
    "type": "core",
    "latex": "R = \\rho \\frac{L}{A}",
    "description": "Calculates the electrical resistance of a uniform, homogeneous conductor in terms of its material resistivity, length, and cross-sectional area.",
    "variables": [
      {
        "symbol": "R",
        "meaning": "Electrical resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\rho",
        "meaning": "Electrical resistivity",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "L",
        "meaning": "Length of conductor along current flow",
        "unit": "m"
      },
      {
        "symbol": "A",
        "meaning": "Cross-sectional area perpendicular to current",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Uniform cross-section along entire length L",
      "Homogeneous material composition",
      "Current flows parallel to length L"
    ],
    "signConvention": "R is positive.",
    "whenToUse": "Calculating resistance from physical dimensions, wire design, or calculating resistivity from measured R, L, A.",
    "examInsight": "Doubling length doubles R (R proportional to L). Doubling diameter quadruples area, so R becomes 1/4 of initial value (R proportional to 1/d^2).",
    "relatedIds": [
      "mod6-circular-wire-radius",
      "mod6-stretched-wire-length",
      "mod3-ohms-law-macroscopic"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod3-electric-field-wire",
    "name": "Uniform Electric Field in a Conductor",
    "module": "Ohm's Law",
    "moduleId": 3,
    "category": "ohms-law",
    "type": "equation",
    "latex": "E = \\frac{V}{L}",
    "description": "The magnitude of the steady uniform electric field established along a uniform conductor of length L with potential difference V.",
    "variables": [
      {
        "symbol": "E",
        "meaning": "Electric field magnitude inside wire",
        "unit": "V/m"
      },
      {
        "symbol": "V",
        "meaning": "Potential drop across conductor",
        "unit": "V"
      },
      {
        "symbol": "L",
        "meaning": "Length of conductor",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniform cylindrical wire with constant cross-section",
      "Steady DC state"
    ],
    "signConvention": "Electric field points from high potential end to low potential end.",
    "whenToUse": "Finding the electric field acting on conduction electrons to calculate acceleration and drift speed.",
    "examInsight": "In electrostatics, E = 0 inside a conductor. But in current electricity, a non-zero electric field E = V/L MUST exist to sustain the steady flow of electrons against lattice collisions.",
    "relatedIds": [
      "mod4-electron-force",
      "mod4-drift-speed-mag"
    ],
    "dimensions": "[M \\cdot L \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod3-vi-slope",
    "name": "V-I Graph Slope and Coordinate Axes",
    "module": "Ohm's Law",
    "moduleId": 3,
    "category": "ohms-law",
    "type": "rule",
    "latex": "\\text{If } y = V, x = I \\implies \\text{Slope} = \\frac{\\Delta V}{\\Delta I} = R; \\qquad \\text{If } y = I, x = V \\implies \\text{Slope} = \\frac{\\Delta I}{\\Delta V} = \\frac{1}{R}",
    "description": "The geometric interpretation of the slope of a current-voltage characteristic curve critically depends on which physical quantity is assigned to which axis.",
    "variables": [
      {
        "symbol": "V",
        "meaning": "Potential difference (volts)",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Electric current (amperes)",
        "unit": "A"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Linear ohmic conductors produce a straight line passing through origin (0,0)"
    ],
    "signConvention": "Positive slope indicates positive resistance.",
    "whenToUse": "Exam questions presenting graphical V-I or I-V characteristics.",
    "examInsight": "CAUTION! Always check the axes first! On an I vs V graph (I on y-axis), steeper slope means SMALLER resistance (higher conductance G = 1/R). On a V vs I graph, steeper slope means LARGER resistance.",
    "relatedIds": [
      "mod3-resistance-def",
      "mod5-static-resistance",
      "mod5-differential-resistance"
    ],
    "dimensions": "Slope interpretation rule",
    "isHighYield": true
  },
  {
    "id": "mod4-electron-force",
    "name": "Electric Force on Conduction Electron",
    "module": "Drift of Electrons and Origin of Resistivity",
    "moduleId": 4,
    "category": "drude-model",
    "type": "equation",
    "latex": "\\vec{F} = -e \\vec{E}",
    "description": "The Coulomb electrostatic force exerted by the internal electric field on a single free conduction electron.",
    "variables": [
      {
        "symbol": "\\vec{F}",
        "meaning": "Force vector on electron",
        "unit": "N (newtons)"
      },
      {
        "symbol": "-e",
        "meaning": "Charge of electron = -1.602 x 10^-19 C",
        "unit": "C"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Internal electric field vector",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Classical point-charge electron in macroscopic field E"
    ],
    "signConvention": "Force is directed opposite to the electric field vector.",
    "whenToUse": "First step of the classical Drude electron acceleration derivation.",
    "examInsight": "Because electron charge is negative, the force pulls electrons toward the higher potential end of the conductor.",
    "relatedIds": [
      "mod4-electron-acceleration",
      "mod4-drift-velocity-vector"
    ],
    "dimensions": "[M \\cdot L \\cdot T^{-2}]",
    "isHighYield": false
  },
  {
    "id": "mod4-electron-acceleration",
    "name": "Acceleration of Conduction Electron",
    "module": "Drift of Electrons and Origin of Resistivity",
    "moduleId": 4,
    "category": "drude-model",
    "type": "equation",
    "latex": "\\vec{a} = -\\frac{e}{m_e} \\vec{E}",
    "description": "Newtonian acceleration experienced by a free conduction electron between successive collisions with the crystal lattice ions.",
    "variables": [
      {
        "symbol": "\\vec{a}",
        "meaning": "Acceleration vector",
        "unit": "\\text{m/s}^2"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge = 1.602 x 10^-19 C",
        "unit": "C"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron mass = 9.109 x 10^-31 kg",
        "unit": "kg"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Applied electric field",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Between two consecutive collisions (free-flight interval)"
    ],
    "signConvention": "Opposite to the applied electric field.",
    "whenToUse": "Microscopic kinematics of charge carriers in conductors.",
    "examInsight": "Although acceleration is enormous (~10^12 m/s^2 for E ~ 1 V/m), the electron collides so frequently (every ~10^-14 s) that it never builds up a large velocity; it merely drifts.",
    "relatedIds": [
      "mod4-electron-force",
      "mod4-drift-velocity-vector"
    ],
    "dimensions": "[L \\cdot T^{-2}]",
    "isHighYield": false
  },
  {
    "id": "mod4-relaxation-time",
    "name": "Mean Relaxation Time",
    "module": "Drift of Electrons and Origin of Resistivity",
    "moduleId": 4,
    "category": "drude-model",
    "type": "core",
    "latex": "\\tau = \\frac{\\lambda_{\\text{mfp}}}{v_{\\text{thermal}}} \\sim 10^{-14} \\text{ s}",
    "description": "The average time interval elapsed between two successive collisions of a conduction electron with vibrating crystal lattice ions.",
    "variables": [
      {
        "symbol": "\\tau",
        "meaning": "Mean relaxation time",
        "unit": "s (seconds)"
      },
      {
        "symbol": "\\lambda_{\\text{mfp}}",
        "meaning": "Mean free path between collisions",
        "unit": "m"
      },
      {
        "symbol": "v_{\text{thermal}}",
        "meaning": "Root-mean-square random thermal speed",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Drude relaxation time approximation"
    ],
    "signConvention": "Strictly positive time duration.",
    "whenToUse": "Relating temperature-induced lattice vibrations to scattering rates and conductivity.",
    "examInsight": "As temperature T increases, lattice ions vibrate more vigorously, causing more frequent collisions, which REDUCES tau. A smaller tau means higher resistivity rho in metals.",
    "relatedIds": [
      "mod4-drude-resistivity",
      "mod7-temp-coeff-def"
    ],
    "dimensions": "[T]",
    "isHighYield": true
  },
  {
    "id": "mod4-drift-velocity-vector",
    "name": "Drude Drift Velocity Vector",
    "module": "Drift of Electrons and Origin of Resistivity",
    "moduleId": 4,
    "category": "drude-model",
    "type": "core",
    "latex": "\\vec{v}_d = -\\frac{e \\tau}{m_e} \\vec{E}",
    "description": "The average steady directional velocity acquired by conduction electrons due to an applied electric field, superimposed on their rapid random thermal motion.",
    "variables": [
      {
        "symbol": "\\vec{v}_d",
        "meaning": "Drift velocity vector",
        "unit": "m/s"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge = 1.602 x 10^-19 C",
        "unit": "C"
      },
      {
        "symbol": "\\tau",
        "meaning": "Mean relaxation time",
        "unit": "s"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron rest mass",
        "unit": "kg"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Classical Drude model",
      "Isotropic scattering where average velocity immediately after collision is zero"
    ],
    "signConvention": "The minus sign shows v_d is anti-parallel to E.",
    "whenToUse": "Theoretical derivations linking field E to drift speed and current.",
    "examInsight": "After each collision, an electron's directional momentum is completely randomized on average. The field then re-accelerates it for a time tau, giving average gain <v> = a * tau = -e tau E / m_e.",
    "relatedIds": [
      "mod4-drift-speed-mag",
      "mod4-electron-mobility-def",
      "mod2-electron-current-density"
    ],
    "dimensions": "[L \\cdot T^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod4-drift-speed-mag",
    "name": "Drift Speed Magnitude",
    "module": "Drift of Electrons and Origin of Resistivity",
    "moduleId": 4,
    "category": "drude-model",
    "type": "equation",
    "latex": "v_d = \\frac{e \\tau E}{m_e} = \\frac{e \\tau V}{m_e L}",
    "description": "Scalar magnitude of electron drift speed expressed in terms of electric field E or terminal potential drop V across wire length L.",
    "variables": [
      {
        "symbol": "v_d",
        "meaning": "Drift speed magnitude",
        "unit": "m/s"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      },
      {
        "symbol": "\\tau",
        "meaning": "Mean relaxation time",
        "unit": "s"
      },
      {
        "symbol": "E",
        "meaning": "Electric field = V/L",
        "unit": "V/m"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron mass",
        "unit": "kg"
      },
      {
        "symbol": "V",
        "meaning": "Voltage across length L",
        "unit": "V"
      },
      {
        "symbol": "L",
        "meaning": "Length of conductor",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniform electric field across uniform wire of length L"
    ],
    "signConvention": "Positive scalar speed.",
    "whenToUse": "Finding drift speed when electric field E or voltage V and length L are specified.",
    "examInsight": "If the length of a wire is doubled while keeping voltage V constant, E = V/L halves, and therefore drift speed v_d HALVES.",
    "relatedIds": [
      "mod4-drift-from-current",
      "mod3-electric-field-wire"
    ],
    "dimensions": "[L \\cdot T^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod4-drift-from-current",
    "name": "Drift Speed from Measured Current",
    "module": "Drift of Electrons and Origin of Resistivity",
    "moduleId": 4,
    "category": "drude-model",
    "type": "core",
    "latex": "v_d = \\frac{|I|}{n_e e A} = \\frac{J}{n_e e}",
    "description": "Determines the average drift speed of conduction electrons from macroscopic circuit current, conductor cross-section, and carrier density.",
    "variables": [
      {
        "symbol": "v_d",
        "meaning": "Electron drift speed",
        "unit": "m/s"
      },
      {
        "symbol": "|I|",
        "meaning": "Total current magnitude",
        "unit": "A"
      },
      {
        "symbol": "n_e",
        "meaning": "Conduction electron number density",
        "unit": "\\text{m}^{-3}"
      },
      {
        "symbol": "e",
        "meaning": "1.602 x 10^-19 C",
        "unit": "C"
      },
      {
        "symbol": "A",
        "meaning": "Cross-sectional area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "J",
        "meaning": "Current density = I/A",
        "unit": "\\text{A/m}^2"
      }
    ],
    "validity": [
      "Uniform current density across area A",
      "Single-carrier conduction"
    ],
    "signConvention": "Scalar speed magnitude.",
    "whenToUse": "Most frequent IISER IAT numerical problem: calculating drift speed in a wire of known gauge carrying given current.",
    "examInsight": "In a series wire of varying diameter, I is the SAME everywhere, so v_d is inversely proportional to area A (v_d proportional to 1/d^2). Electrons speed up in thinner sections!",
    "relatedIds": [
      "mod2-current-drift",
      "mod4-drift-speed-mag"
    ],
    "dimensions": "[L \\cdot T^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod4-electron-mobility-def",
    "name": "Electron Mobility Definition",
    "module": "Drift of Electrons and Origin of Resistivity",
    "moduleId": 4,
    "category": "mobility",
    "type": "core",
    "latex": "\\mu_e = \\frac{v_d}{E} = \\frac{e \\tau}{m_e}",
    "description": "Magnitude of drift velocity acquired per unit applied electric field, measuring carrier responsiveness to an electric field.",
    "variables": [
      {
        "symbol": "\\mu_e",
        "meaning": "Electron mobility",
        "unit": "\\text{m}^2/(\\text{V}\\cdot\\text{s}) = \\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}"
      },
      {
        "symbol": "v_d",
        "meaning": "Drift speed magnitude",
        "unit": "m/s"
      },
      {
        "symbol": "E",
        "meaning": "Electric field magnitude",
        "unit": "V/m"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      },
      {
        "symbol": "\\tau",
        "meaning": "Relaxation time",
        "unit": "s"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron mass",
        "unit": "kg"
      }
    ],
    "validity": [
      "Low to moderate electric fields (linear drift regime)"
    ],
    "signConvention": "Mobility is conventionally defined as a positive scalar magnitude.",
    "whenToUse": "Semiconductor physics, Hall effect, and characterizing conductor transport quality.",
    "examInsight": "Mobility is defined per unit field, NOT per unit voltage: mu = v_d / E. Its SI unit is m^2/(V s) or cm^2/(V s). 1 m^2/(V s) = 10^4 cm^2/(V s).",
    "relatedIds": [
      "mod4-drude-conductivity",
      "mod4-drift-speed-mag"
    ],
    "dimensions": "[M^{-1} \\cdot T^2 \\cdot I]",
    "isHighYield": true
  },
  {
    "id": "mod4-drude-conductivity",
    "name": "Drude Electrical Conductivity",
    "module": "Drift of Electrons and Origin of Resistivity",
    "moduleId": 4,
    "category": "drude-model",
    "type": "core",
    "latex": "\\sigma = \\frac{n_e e^2 \\tau}{m_e} = n_e e \\mu_e",
    "description": "Microscopic Drude formula for electrical conductivity, demonstrating that conductivity is proportional to carrier density, square of elementary charge, and relaxation time.",
    "variables": [
      {
        "symbol": "\\sigma",
        "meaning": "Electrical conductivity",
        "unit": "\\text{S/m} = (\\Omega\\cdot\\text{m})^{-1}"
      },
      {
        "symbol": "n_e",
        "meaning": "Carrier number density",
        "unit": "\\text{m}^{-3}"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      },
      {
        "symbol": "\\tau",
        "meaning": "Mean relaxation time",
        "unit": "s"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron mass",
        "unit": "kg"
      },
      {
        "symbol": "\\mu_e",
        "meaning": "Carrier mobility",
        "unit": "\\text{m}^2/(\\text{V}\\cdot\\text{s})"
      }
    ],
    "validity": [
      "Single-carrier Drude free-electron gas model",
      "Isotropic scattering"
    ],
    "signConvention": "Strictly positive scalar.",
    "whenToUse": "Connecting microscopic quantum/statistical properties to macroscopic conductivity sigma.",
    "examInsight": "Conductivity depends on TWO microscopic parameters: carrier density n_e and relaxation time tau. In metals, n_e is fixed, so sigma depends entirely on tau(T).",
    "relatedIds": [
      "mod4-drude-resistivity",
      "mod3-microscopic-ohms",
      "mod4-electron-mobility-def"
    ],
    "dimensions": "[M^{-1} \\cdot L^{-3} \\cdot T^3 \\cdot I^2]",
    "isHighYield": true
  },
  {
    "id": "mod4-drude-resistivity",
    "name": "Drude Electrical Resistivity",
    "module": "Drift of Electrons and Origin of Resistivity",
    "moduleId": 4,
    "category": "drude-model",
    "type": "core",
    "latex": "\\rho = \\frac{1}{\\sigma} = \\frac{m_e}{n_e e^2 \\tau} = \\frac{1}{n_e e \\mu_e}",
    "description": "The microscopic origin of electrical resistivity: resistivity is directly proportional to electron inertia (mass) and inversely proportional to carrier concentration and relaxation time.",
    "variables": [
      {
        "symbol": "\\rho",
        "meaning": "Electrical resistivity",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron rest mass = 9.109 x 10^-31 kg",
        "unit": "kg"
      },
      {
        "symbol": "n_e",
        "meaning": "Conduction electron number density",
        "unit": "\\text{m}^{-3}"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge = 1.602 x 10^-19 C",
        "unit": "C"
      },
      {
        "symbol": "\\tau",
        "meaning": "Mean relaxation time",
        "unit": "s"
      },
      {
        "symbol": "\\mu_e",
        "meaning": "Electron mobility",
        "unit": "\\text{m}^2/(\\text{V}\\cdot\\text{s})"
      }
    ],
    "validity": [
      "Drude classical conduction model"
    ],
    "signConvention": "Positive material property.",
    "whenToUse": "Fundamental questions asking why resistivity increases with temperature in metals or decreases in semiconductors.",
    "examInsight": "High-yield IAT question: In metals, n_e is nearly constant with T, but tau decreases as ions vibrate faster, so rho = m / (n e^2 tau) INCREASES with T.",
    "relatedIds": [
      "mod4-drude-conductivity",
      "mod7-linear-resistivity",
      "mod6-resistivity-formula"
    ],
    "dimensions": "[M \\cdot L^3 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod4-tau-from-resistivity",
    "name": "Relaxation Time from Resistivity Data",
    "module": "Drift of Electrons and Origin of Resistivity",
    "moduleId": 4,
    "category": "drude-model",
    "type": "equation",
    "latex": "\\tau = \\frac{m_e}{n_e e^2 \\rho}",
    "description": "Rearrangement of the Drude resistivity formula used to experimentally deduce the collision relaxation time from macroscopic resistivity and carrier density.",
    "variables": [
      {
        "symbol": "\\tau",
        "meaning": "Mean relaxation time",
        "unit": "s"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron mass",
        "unit": "kg"
      },
      {
        "symbol": "n_e",
        "meaning": "Conduction electron density",
        "unit": "\\text{m}^{-3}"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge",
        "unit": "C"
      },
      {
        "symbol": "\\rho",
        "meaning": "Resistivity of the material",
        "unit": "\\Omega \\cdot \\text{m}"
      }
    ],
    "validity": [
      "Drude model applicable"
    ],
    "signConvention": "Positive duration.",
    "whenToUse": "Calculating collision times in experimental metal samples.",
    "examInsight": "For copper (rho approx 1.7 x 10^-8 Ohm m, n approx 8.5 x 10^28 m^-3), tau evaluates to approx 2.5 x 10^-14 s (25 femtoseconds!).",
    "relatedIds": [
      "mod4-drude-resistivity",
      "mod4-relaxation-time"
    ],
    "dimensions": "[T]",
    "isHighYield": false
  },
  {
    "id": "mod4-thermal-vs-drift",
    "name": "Thermal Speed vs Drift Speed Comparison",
    "module": "Drift of Electrons and Origin of Resistivity",
    "moduleId": 4,
    "category": "drude-model",
    "type": "rule",
    "latex": "v_{\\text{thermal}} = \\sqrt{\\frac{3 k_B T}{m_e}} \\sim 10^5 \\text{ m/s} \\quad \\gg \\quad v_d \\sim 10^{-4} \\text{ m/s}",
    "description": "Contrasts the rapid, random isotropic thermal motion of electrons with their minuscule, directed drift speed under typical laboratory electric fields.",
    "variables": [
      {
        "symbol": "v_{\text{thermal}}",
        "meaning": "RMS random thermal speed of electrons",
        "unit": "m/s"
      },
      {
        "symbol": "k_B",
        "meaning": "Boltzmann constant = 1.38 x 10^-23 J/K",
        "unit": "J/K"
      },
      {
        "symbol": "T",
        "meaning": "Absolute temperature",
        "unit": "K"
      },
      {
        "symbol": "v_d",
        "meaning": "Drift speed along wire",
        "unit": "m/s"
      }
    ],
    "validity": [
      "Room temperature metallic conductor"
    ],
    "signConvention": "Thermal velocity vector average is identically zero: <v_th> = 0.",
    "whenToUse": "Conceptual questions explaining why turning on a light switch seems instantaneous even though drift speed is tiny.",
    "examInsight": "Turning on a switch sets up an electromagnetic wave along the wire at approx 10^8 m/s, causing all electrons throughout the circuit to begin drifting almost simultaneously.",
    "relatedIds": [
      "mod4-drift-from-current",
      "mod1-conventional-direction"
    ],
    "dimensions": "[L \\cdot T^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod5-ohmic-conditions",
    "name": "Conditions for Ohmic Behavior",
    "module": "Limitations of Ohm's Law",
    "moduleId": 5,
    "category": "limitations",
    "type": "rule",
    "latex": "V \\propto I \\iff T = \\text{const}, \\quad \\text{Strain} = \\text{const}, \\quad \\vec{E} < E_{\\text{breakdown}}",
    "description": "Ohm's law holds strictly only when temperature, mechanical stress, chemical state, and physical dimensions remain constant during current passage.",
    "variables": [
      {
        "symbol": "V",
        "meaning": "Applied voltage",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Resulting current",
        "unit": "A"
      },
      {
        "symbol": "T",
        "meaning": "Temperature",
        "unit": "K"
      }
    ],
    "validity": [
      "Metallic conductors at modest current densities avoiding self-heating"
    ],
    "signConvention": "Symmetric V-I response: reversing voltage reverses current identically.",
    "whenToUse": "Conceptual analysis of non-ohmic devices and experimental error sources.",
    "examInsight": "Ohmic conductors possess TWO key properties: 1) Linear V-I relationship passing through origin, and 2) Bilateral symmetry: magnitude of current is identical if voltage polarity is reversed.",
    "relatedIds": [
      "mod3-ohms-law-macroscopic",
      "mod5-filament-lamp",
      "mod5-semiconductor-diode"
    ],
    "dimensions": "Conceptual rule",
    "isHighYield": true
  },
  {
    "id": "mod5-static-resistance",
    "name": "Static Resistance",
    "module": "Limitations of Ohm's Law",
    "moduleId": 5,
    "category": "limitations",
    "type": "equation",
    "latex": "R_{\\text{static}} = \\frac{V_0}{I_0}",
    "description": "The ratio of total voltage to total current at a specific operating DC point (V0, I0) on a device's characteristic curve.",
    "variables": [
      {
        "symbol": "R_{static}",
        "meaning": "Static (DC) resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "V_0",
        "meaning": "Operating point voltage",
        "unit": "V"
      },
      {
        "symbol": "I_0",
        "meaning": "Operating point current",
        "unit": "A"
      }
    ],
    "validity": [
      "I_0 != 0"
    ],
    "signConvention": "Slope of the secant line connecting origin (0,0) to operating point (V_0, I_0) on V vs I plot.",
    "whenToUse": "Evaluating DC biasing resistance of diodes, thermistors, and non-ohmic bulbs.",
    "examInsight": "For an ohmic resistor, R_static = r_dynamic. For a non-linear device, static resistance R_static = V/I differs significantly from dynamic resistance r_d = dV/dI.",
    "relatedIds": [
      "mod5-differential-resistance",
      "mod3-resistance-def"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod5-differential-resistance",
    "name": "Dynamic or Differential Resistance",
    "module": "Limitations of Ohm's Law",
    "moduleId": 5,
    "category": "limitations",
    "type": "core",
    "latex": "r_d = \\left( \\frac{dV}{dI} \\right)_{\\text{operating point}} = \\lim_{\\Delta I \\to 0} \\frac{\\Delta V}{\\Delta I}",
    "description": "The derivative of voltage with respect to current at a specific operating point, representing the opposition to small AC signal fluctuations.",
    "variables": [
      {
        "symbol": "r_d",
        "meaning": "Dynamic / differential resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "dV",
        "meaning": "Differential voltage change",
        "unit": "V"
      },
      {
        "symbol": "dI",
        "meaning": "Differential current change",
        "unit": "A"
      }
    ],
    "validity": [
      "Characteristic curve V(I) is differentiable at the operating point"
    ],
    "signConvention": "Reciprocal of the tangent slope on an I vs V graph: r_d = 1 / (dI/dV).",
    "whenToUse": "Semiconductor diodes, Zener diodes, thyristors, and AC small-signal circuit models.",
    "examInsight": "IAT Trap: On an I-V graph (I on y, V on x), dynamic resistance is the RECIPROCAL of the tangent slope: r_d = 1 / slope. On a V-I graph, r_d IS the tangent slope.",
    "relatedIds": [
      "mod5-static-resistance",
      "mod5-differential-conductance"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod5-differential-conductance",
    "name": "Dynamic Conductance",
    "module": "Limitations of Ohm's Law",
    "moduleId": 5,
    "category": "limitations",
    "type": "equation",
    "latex": "g_d = \\frac{dI}{dV} = \\frac{1}{r_d}",
    "description": "The rate of change of current with respect to voltage, representing the small-signal AC conductance.",
    "variables": [
      {
        "symbol": "g_d",
        "meaning": "Dynamic conductance",
        "unit": "\\text{S} = \\Omega^{-1}"
      },
      {
        "symbol": "r_d",
        "meaning": "Dynamic resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "r_d != 0"
    ],
    "signConvention": "Tangent slope of the I vs V characteristic curve.",
    "whenToUse": "Transconductance calculations in electron devices and FET models.",
    "examInsight": "In a forward-biased p-n junction diode where I = I_s (e^(eV/k_B T) - 1), g_d = e I / (k_B T), so dynamic resistance r_d = k_B T / (e I) approx 26 mV / I at room temperature.",
    "relatedIds": [
      "mod5-differential-resistance",
      "mod3-conductance-def"
    ],
    "dimensions": "[M^{-1} \\cdot L^{-2} \\cdot T^3 \\cdot I^2]",
    "isHighYield": false
  },
  {
    "id": "mod5-filament-lamp",
    "name": "Filament Bulb V-I Nonlinearity",
    "module": "Limitations of Ohm's Law",
    "moduleId": 5,
    "category": "non-ohmic-devices",
    "type": "rule",
    "latex": "I \\uparrow \\implies \\text{Joule Heat } H = I^2Rt \\uparrow \\implies T \\uparrow \\implies R \\uparrow \\implies \\frac{V}{I} \\text{ increases}",
    "description": "As current through an incandescent metallic tungsten filament increases, self-heating raises its temperature, increasing resistance and making the V-I curve bend upward (away from the I axis).",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Current through bulb",
        "unit": "A"
      },
      {
        "symbol": "T",
        "meaning": "Filament temperature",
        "unit": "K"
      },
      {
        "symbol": "R",
        "meaning": "Filament resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "High currents producing substantial Joule self-heating"
    ],
    "signConvention": "Symmetric: reversing polarity heats the filament identically.",
    "whenToUse": "Explaining why a bulb draws much higher current when first switched on (inrush current) compared to steady operating state.",
    "examInsight": "Cold tungsten filament has ~10x to 15x lower resistance than hot operating filament. A 100 W, 220 V bulb has hot R = 484 Ohm, but cold R is only ~40 Ohm!",
    "relatedIds": [
      "mod7-linear-resistance",
      "mod8-resistor-power-v2r"
    ],
    "dimensions": "Nonlinear physics phenomenon",
    "isHighYield": true
  },
  {
    "id": "mod5-semiconductor-diode",
    "name": "Semiconductor Diode V-I Asymmetry",
    "module": "Limitations of Ohm's Law",
    "moduleId": 5,
    "category": "non-ohmic-devices",
    "type": "rule",
    "latex": "I(V) = I_s \\left( e^{\\frac{e V}{\\eta k_B T}} - 1 \\right) \\quad (\\text{Asymmetric, non-bilateral conduction})",
    "description": "Semiconductor diodes violate both requirements of Ohm's law: the V-I curve is exponentially non-linear and completely asymmetric (conducts heavily in forward bias, blocks in reverse bias).",
    "variables": [
      {
        "symbol": "I_s",
        "meaning": "Reverse saturation current",
        "unit": "A"
      },
      {
        "symbol": "V",
        "meaning": "Applied bias voltage",
        "unit": "V"
      },
      {
        "symbol": "\\eta",
        "meaning": "Ideality factor (1 for Ge, ~2 for Si)",
        "unit": "dimensionless"
      },
      {
        "symbol": "k_B T / e",
        "meaning": "Thermal voltage approx 25.8 mV at 300 K",
        "unit": "V"
      }
    ],
    "validity": [
      "Ideal p-n junction diode at moderate biases"
    ],
    "signConvention": "Forward bias (V > 0): exponential rise after knee voltage. Reverse bias (V < 0): tiny leakage -I_s until breakdown.",
    "whenToUse": "Identifying non-ohmic, non-bilateral devices in conceptual physics questions.",
    "examInsight": "A diode is a classic non-ohmic device. You cannot assign a single 'resistance' to a diode; you must specify either the DC operating point V/I or the dynamic resistance dV/dI.",
    "relatedIds": [
      "mod5-differential-resistance",
      "mod5-ohmic-conditions"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod5-negative-resistance",
    "name": "Negative Differential Resistance",
    "module": "Limitations of Ohm's Law",
    "moduleId": 5,
    "category": "non-ohmic-devices",
    "type": "rule",
    "latex": "r_d = \\frac{dV}{dI} < 0 \\iff \\frac{dI}{dV} < 0 \\quad (\\text{Current decreases as voltage increases})",
    "description": "Operating region exhibited by certain materials (e.g. Gallium Arsenide GaAs, Tunnel Diode) where an increase in applied voltage causes a DECREASE in electric current.",
    "variables": [
      {
        "symbol": "r_d",
        "meaning": "Dynamic resistance in this region",
        "unit": "\\Omega \\text{ (negative)}"
      },
      {
        "symbol": "dV",
        "meaning": "Incremental voltage rise",
        "unit": "V"
      },
      {
        "symbol": "dI",
        "meaning": "Resulting negative current change",
        "unit": "A"
      }
    ],
    "validity": [
      "Gunn diode, tunnel diode, and electric arc discharges"
    ],
    "signConvention": "Downward sloping region on an I-V curve.",
    "whenToUse": "Questions showing exotic I-V curves with valleys or asking where dV/dI < 0.",
    "examInsight": "Negative dynamic resistance allows tunnel diodes to function as high-frequency microwave oscillators and amplifiers. Passive ohmic resistors NEVER exhibit negative resistance.",
    "relatedIds": [
      "mod5-differential-resistance",
      "mod5-semiconductor-diode"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod6-resistivity-formula",
    "name": "Electrical Resistivity Definition",
    "module": "Resistivity of Various Materials",
    "moduleId": 6,
    "category": "resistivity-materials",
    "type": "core",
    "latex": "\\rho = \\frac{R A}{L}",
    "description": "Intrinsic material property quantifying the opposition to electric charge transport, independent of the bulk geometric dimensions of the specimen.",
    "variables": [
      {
        "symbol": "\\rho",
        "meaning": "Electrical resistivity",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "R",
        "meaning": "Measured resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "A",
        "meaning": "Cross-sectional area",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "L",
        "meaning": "Length of specimen",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniform cross-section A along length L",
      "Homogeneous material composition"
    ],
    "signConvention": "Strictly positive intrinsic material constant at a given temperature.",
    "whenToUse": "Determining resistivity from laboratory measurements or identifying unknown materials.",
    "examInsight": "Cutting a wire in half HALVES its resistance R, but its resistivity rho remains UNCHANGED because rho is an intensive property.",
    "relatedIds": [
      "mod3-wire-resistance",
      "mod6-conductivity-formula",
      "mod4-drude-resistivity"
    ],
    "dimensions": "[M \\cdot L^3 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod6-conductivity-formula",
    "name": "Electrical Conductivity Definition",
    "module": "Resistivity of Various Materials",
    "moduleId": 6,
    "category": "resistivity-materials",
    "type": "core",
    "latex": "\\sigma = \\frac{1}{\\rho} = \\frac{L}{R A}",
    "description": "Measures a material's inherent ability to conduct electric current, defined as the mathematical reciprocal of its electrical resistivity.",
    "variables": [
      {
        "symbol": "\\sigma",
        "meaning": "Electrical conductivity",
        "unit": "\\text{S/m} = (\\Omega\\cdot\\text{m})^{-1}"
      },
      {
        "symbol": "\\rho",
        "meaning": "Electrical resistivity",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "L",
        "meaning": "Length",
        "unit": "m"
      },
      {
        "symbol": "A",
        "meaning": "Area",
        "unit": "\\text{m}^2"
      }
    ],
    "validity": [
      "Homogeneous material"
    ],
    "signConvention": "Positive intensive property.",
    "whenToUse": "Material selection for high-efficiency conductors and transmission cables.",
    "examInsight": "Silver has the highest electrical conductivity of all metals at room temperature (~6.3 x 10^7 S/m), followed closely by copper (~5.96 x 10^7 S/m).",
    "relatedIds": [
      "mod6-resistivity-formula",
      "mod4-drude-conductivity"
    ],
    "dimensions": "[M^{-1} \\cdot L^{-3} \\cdot T^3 \\cdot I^2]",
    "isHighYield": false
  },
  {
    "id": "mod6-circular-wire-radius",
    "name": "Circular Wire Resistance via Radius",
    "module": "Resistivity of Various Materials",
    "moduleId": 6,
    "category": "geometry-scaling",
    "type": "equation",
    "latex": "R = \\rho \\frac{L}{\\pi a^2}",
    "description": "Resistance of a uniform cylindrical wire with circular cross-section expressed in terms of its radius a.",
    "variables": [
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\rho",
        "meaning": "Resistivity",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "L",
        "meaning": "Wire length",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Wire radius",
        "unit": "m"
      }
    ],
    "validity": [
      "Cylindrical geometry with radius a"
    ],
    "signConvention": "R is inversely proportional to radius squared: R proportional to 1/a^2.",
    "whenToUse": "Wire gauge sizing and calculating resistance from wire micrometer measurements.",
    "examInsight": "If radius a is doubled (without changing length), resistance decreases by a factor of 4: R' = R / 4.",
    "relatedIds": [
      "mod3-wire-resistance",
      "mod6-circular-wire-diameter"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": false
  },
  {
    "id": "mod6-circular-wire-diameter",
    "name": "Circular Wire Resistance via Diameter",
    "module": "Resistivity of Various Materials",
    "moduleId": 6,
    "category": "geometry-scaling",
    "type": "equation",
    "latex": "R = \\frac{4 \\rho L}{\\pi d^2}",
    "description": "Resistance of a uniform cylindrical wire in terms of its external diameter d.",
    "variables": [
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\rho",
        "meaning": "Resistivity",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "L",
        "meaning": "Wire length",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Wire diameter = 2a",
        "unit": "m"
      }
    ],
    "validity": [
      "Circular cross-section where A = pi d^2 / 4"
    ],
    "signConvention": "R proportional to 1/d^2.",
    "whenToUse": "Standard engineering wire gauges specified by diameter (AWG or SWG).",
    "examInsight": "Do not forget the factor of 4 in the numerator! R = 4 rho L / (pi d^2). Halving diameter quadruples resistance.",
    "relatedIds": [
      "mod6-circular-wire-radius",
      "mod3-wire-resistance"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod6-wire-ratio",
    "name": "Two-Wire Resistance Comparison Ratio",
    "module": "Resistivity of Various Materials",
    "moduleId": 6,
    "category": "geometry-scaling",
    "type": "equation",
    "latex": "\\frac{R_2}{R_1} = \\left(\\frac{\\rho_2}{\\rho_1}\\right) \\left(\\frac{L_2}{L_1}\\right) \\left(\\frac{A_1}{A_2}\\right) = \\left(\\frac{\\rho_2}{\\rho_1}\\right) \\left(\\frac{L_2}{L_1}\\right) \\left(\\frac{d_1}{d_2}\\right)^2",
    "description": "Universal scaling ratio to compare resistances of two different wires with distinct materials, lengths, and cross-sections.",
    "variables": [
      {
        "symbol": "R_1, R_2",
        "meaning": "Resistances of wires 1 and 2",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\rho_1, \\rho_2",
        "meaning": "Resistivities of materials 1 and 2",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "L_1, L_2",
        "meaning": "Lengths of wires",
        "unit": "m"
      },
      {
        "symbol": "d_1, d_2",
        "meaning": "Diameters of wires",
        "unit": "m"
      }
    ],
    "validity": [
      "Both wires are uniform along their lengths"
    ],
    "signConvention": "Ratios are dimensionless positive numbers.",
    "whenToUse": "Comparative ratio problems in IISER IAT (e.g. wire B has twice the length and half the diameter of wire A).",
    "examInsight": "If wire 2 has twice length (L2/L1 = 2) and half diameter (d1/d2 = 2): R2/R1 = 1 * 2 * (2)^2 = 8 times original resistance!",
    "relatedIds": [
      "mod3-wire-resistance",
      "mod6-stretched-wire-length"
    ],
    "dimensions": "[1] (Dimensionless ratio)",
    "isHighYield": true
  },
  {
    "id": "mod6-stretched-wire-length",
    "name": "Stretching a Wire: Length Scaling (Constant Volume)",
    "module": "Resistivity of Various Materials",
    "moduleId": 6,
    "category": "geometry-scaling",
    "type": "core",
    "latex": "\\text{Volume } V = A \\cdot L = \\text{const} \\implies A \\propto \\frac{1}{L} \\implies R \\propto L^2 \\implies \\frac{R_2}{R_1} = \\left(\\frac{L_2}{L_1}\\right)^2",
    "description": "When a wire is plastic-deformed or drawn out to a new length without adding or removing mass, its volume remains strictly constant, causing its cross-sectional area to decrease inversely with length.",
    "variables": [
      {
        "symbol": "R_1, R_2",
        "meaning": "Initial and stretched resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "L_1, L_2",
        "meaning": "Initial and stretched length",
        "unit": "m"
      },
      {
        "symbol": "V",
        "meaning": "Total metal volume = A * L",
        "unit": "\\text{m}^3"
      }
    ],
    "validity": [
      "Constant volume (no mass loss)",
      "Density and resistivity remain constant (uniform drawing)"
    ],
    "signConvention": "R scales quadratically with length under constant volume.",
    "whenToUse": "Questions explicitly stating: 'a wire is stretched to double its length' or 'wire is drawn to n times its length'.",
    "examInsight": "CRITICAL EXAM TRAP! If a wire is stretched to n times its length, R becomes n^2 * R (NOT n * R!). E.g., stretching by 10% (L' = 1.1 L) increases R by (1.1)^2 - 1 = 21%, not 10%. For small fractional strain Delta L/L << 1: Delta R/R approx 2 * (Delta L/L).",
    "relatedIds": [
      "mod6-stretched-wire-radius",
      "mod6-wire-ratio"
    ],
    "dimensions": "[1] (Dimensionless ratio)",
    "isHighYield": true
  },
  {
    "id": "mod6-stretched-wire-radius",
    "name": "Stretching a Wire: Radius Scaling (Constant Volume)",
    "module": "Resistivity of Various Materials",
    "moduleId": 6,
    "category": "geometry-scaling",
    "type": "equation",
    "latex": "V = \\pi r^2 L = \\text{const} \\implies L \\propto \\frac{1}{r^2} \\implies R = \\rho \\frac{L}{\\pi r^2} \\propto \\frac{1}{r^4} \\implies \\frac{R_2}{R_1} = \\left(\\frac{r_1}{r_2}\\right)^4",
    "description": "When a wire is drawn such that its radius or diameter decreases under constant volume, resistance scales inversely with the FOURTH power of radius.",
    "variables": [
      {
        "symbol": "R_1, R_2",
        "meaning": "Initial and final resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "r_1, r_2",
        "meaning": "Initial and final wire radius",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniform circular wire stretched at constant volume"
    ],
    "signConvention": "R is inversely proportional to r^4.",
    "whenToUse": "When a wire is drawn such that its radius or diameter is reduced by a given percentage or factor.",
    "examInsight": "If a wire is drawn so that its radius halves (r2 = r1 / 2), its resistance increases by (2)^4 = 16 times! For small fractional radius decrease: Delta R/R approx -4 * (Delta r/r).",
    "relatedIds": [
      "mod6-stretched-wire-length",
      "mod6-circular-wire-radius"
    ],
    "dimensions": "[1] (Dimensionless ratio)",
    "isHighYield": true
  },
  {
    "id": "mod6-metals-alloys",
    "name": "Standard Resistance Alloys vs Pure Metals",
    "module": "Resistivity of Various Materials",
    "moduleId": 6,
    "category": "resistivity-materials",
    "type": "rule",
    "latex": "\\rho_{\\text{alloys}} \\sim 10^{-6} \\, \\Omega\\cdot\\text{m} \\gg \\rho_{\\text{metals}} \\sim 10^{-8} \\, \\Omega\\cdot\\text{m}; \\qquad \\alpha_{\\text{alloys}} \\approx 0 \\ll \\alpha_{\\text{metals}}",
    "description": "Standard resistance alloys (Manganin, Constantan, Nichrome) have high resistivity and an extraordinarily small temperature coefficient of resistance (alpha approx 10^-5 K^-1), making their resistance virtually immune to temperature variations.",
    "variables": [
      {
        "symbol": "\\rho_{\\text{alloys}}",
        "meaning": "Resistivity of alloys (~100x higher than Cu)",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "\\alpha_{\\text{alloys}}",
        "meaning": "Temperature coefficient of resistance (near zero)",
        "unit": "\\text{K}^{-1}"
      }
    ],
    "validity": [
      "Room temperature up to several hundred degrees Celsius"
    ],
    "signConvention": "Positive, nearly flat temperature slope.",
    "whenToUse": "Explaining why Manganin and Constantan are chosen for standard resistance coils, meter bridges, and potentiometers, while Nichrome is used for heating elements.",
    "examInsight": "High-yield IAT question: Standard resistance boxes and meter bridge wires use Manganin/Constantan because their resistance does NOT change with temperature (near-zero alpha). Nichrome is used for heaters because of high rho and high melting point without oxidizing.",
    "relatedIds": [
      "mod7-temp-coeff-def",
      "mod12-meter-bridge-principle"
    ],
    "dimensions": "Material comparison rule",
    "isHighYield": true
  },
  {
    "id": "mod6-semiconductors-insulators",
    "name": "Semiconductors vs Insulators Resistivity Spectrum",
    "module": "Resistivity of Various Materials",
    "moduleId": 6,
    "category": "resistivity-materials",
    "type": "rule",
    "latex": "\\rho_{\\text{metal}} \\sim 10^{-8} \\, \\Omega\\cdot\\text{m} \\quad < \\quad \\rho_{\\text{semiconductor}} \\sim 10^{-5} \\text{ to } 10^4 \\, \\Omega\\cdot\\text{m} \\quad < \\quad \\rho_{\\text{insulator}} \\sim 10^{11} \\text{ to } 10^{16} \\, \\Omega\\cdot\\text{m}",
    "description": "Classification of solid matter across a colossal 24-order-of-magnitude spectrum of electrical resistivity based on bandgap energy and mobile carrier density.",
    "variables": [
      {
        "symbol": "\\rho",
        "meaning": "Resistivity span across material classes",
        "unit": "\\Omega \\cdot \\text{m}"
      }
    ],
    "validity": [
      "Room temperature (300 K) under ambient atmospheric conditions"
    ],
    "signConvention": "All positive values spanning 24 orders of magnitude.",
    "whenToUse": "Broad taxonomy of materials and distinguishing conductors from dielectrics.",
    "examInsight": "Insulators (e.g. fused quartz, mica, teflon) have resistivity up to 10^16 Ohm m because their bandgap is large (> 5 eV), leaving almost zero conduction electrons at room temperature.",
    "relatedIds": [
      "mod6-resistivity-formula",
      "mod7-semiconductors-negative-alpha"
    ],
    "dimensions": "[M \\cdot L^3 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": false
  },
  {
    "id": "mod6-superconductors",
    "name": "Superconductors: Zero DC Resistance",
    "module": "Resistivity of Various Materials",
    "moduleId": 6,
    "category": "resistivity-materials",
    "type": "rule",
    "latex": "T < T_c \\implies \\rho \\equiv 0 \\implies R \\equiv 0 \\implies V = IR = 0 \\text{ for any finite current } I",
    "description": "Certain metals, alloys, and ceramics undergo a phase transition below a critical transition temperature Tc, where electrical resistivity drops abruptly to identically zero.",
    "variables": [
      {
        "symbol": "T_c",
        "meaning": "Critical transition temperature (e.g. 4.2 K for Mercury)",
        "unit": "K"
      },
      {
        "symbol": "\\rho",
        "meaning": "Resistivity below T_c (= 0)",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "R",
        "meaning": "DC resistance (= 0)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "T < T_c",
      "Applied magnetic field B < B_c (critical field)",
      "Current density J < J_c"
    ],
    "signConvention": "Perfect electrical conductivity with zero Joule dissipation (H = I^2 R t = 0).",
    "whenToUse": "Conceptual questions on persistent currents in closed superconducting loops.",
    "examInsight": "Once set in motion in a superconducting ring, an electric current will circulate indefinitely for years without any applied battery voltage because R = 0 (no Joule dissipation!). Discovered by Kamerlingh Onnes in Mercury at 4.2 K in 1911.",
    "relatedIds": [
      "mod6-conductivity-formula",
      "mod8-joule-heating"
    ],
    "dimensions": "Quantum macroscopic phenomenon",
    "isHighYield": true
  },
  {
    "id": "mod7-temp-coeff-def",
    "name": "Temperature Coefficient of Resistivity Definition",
    "module": "Temperature Dependence of Resistivity",
    "moduleId": 7,
    "category": "temperature-dependence",
    "type": "core",
    "latex": "\\alpha = \\frac{1}{\\rho_0} \\left( \\frac{d\\rho}{dT} \\right)_{T_0} \\approx \\frac{\\rho(T) - \\rho_0}{\\rho_0 (T - T_0)}",
    "description": "Fractional change in electrical resistivity per unit change in temperature, referenced to a baseline temperature T0 (usually 0 deg C or 20 deg C).",
    "variables": [
      {
        "symbol": "\\alpha",
        "meaning": "Temperature coefficient of resistivity",
        "unit": "\\text{K}^{-1} \\text{ or } ^\\circ\\text{C}^{-1}"
      },
      {
        "symbol": "\\rho(T)",
        "meaning": "Resistivity at temperature T",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "\\rho_0",
        "meaning": "Resistivity at reference temperature T_0",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "\\Delta T",
        "meaning": "Temperature difference T - T_0",
        "unit": "\\text{K or } ^\\circ\\text{C}"
      }
    ],
    "validity": [
      "Linear temperature regime",
      "Delta T is not excessively large"
    ],
    "signConvention": "Positive for metals (rho increases with T); negative for semiconductors (rho decreases with T).",
    "whenToUse": "Finding alpha from experimental resistivity points or calculating thermal resistivity shifts.",
    "examInsight": "The unit of alpha is K^-1 or (deg C)^-1. Because temperature DIFFERENCE Delta T is identical in kelvin and Celsius (Delta T_K = Delta T_C), the numerical value of alpha is the SAME whether using K or deg C.",
    "relatedIds": [
      "mod7-linear-resistivity",
      "mod7-linear-resistance"
    ],
    "dimensions": "[\\Theta^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod7-linear-resistivity",
    "name": "Linear Resistivity Approximation",
    "module": "Temperature Dependence of Resistivity",
    "moduleId": 7,
    "category": "temperature-dependence",
    "type": "equation",
    "latex": "\\rho(T) \\approx \\rho_0 \\left[ 1 + \\alpha (T - T_0) \\right]",
    "description": "First-order Taylor expansion describing the linear variation of resistivity with temperature over moderate temperature intervals.",
    "variables": [
      {
        "symbol": "\\rho(T)",
        "meaning": "Resistivity at temperature T",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "\\rho_0",
        "meaning": "Resistivity at reference temperature T_0",
        "unit": "\\Omega \\cdot \\text{m}"
      },
      {
        "symbol": "\\alpha",
        "meaning": "Temperature coefficient of resistivity",
        "unit": "\\text{K}^{-1}"
      },
      {
        "symbol": "T - T_0",
        "meaning": "Temperature change",
        "unit": "\\text{K or } ^\\circ\\text{C}"
      }
    ],
    "validity": [
      "Moderate temperature ranges around T_0 (~0 to 100 deg C)",
      "Away from phase transitions and cryogenic regimes"
    ],
    "signConvention": "rho increases linearly for alpha > 0.",
    "whenToUse": "Standard temperature-dependent resistivity problems for copper, aluminium, and tungsten.",
    "examInsight": "At very low temperatures (near 0 K), metals deviate from linearity: rho does not go to zero but reaches a constant residual resistivity rho_residual due to impurities and crystal defects (Matthiessen's rule).",
    "relatedIds": [
      "mod7-temp-coeff-def",
      "mod7-linear-resistance"
    ],
    "dimensions": "[M \\cdot L^3 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod7-linear-resistance",
    "name": "Linear Resistance with Temperature",
    "module": "Temperature Dependence of Resistivity",
    "moduleId": 7,
    "category": "temperature-dependence",
    "type": "core",
    "latex": "R(T) \\approx R_0 \\left[ 1 + \\alpha (T - T_0) \\right]",
    "description": "Calculates conductor resistance at temperature T assuming thermal expansion of geometric dimensions (L and A) is negligible compared to the change in material resistivity.",
    "variables": [
      {
        "symbol": "R(T)",
        "meaning": "Resistance at temperature T",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_0",
        "meaning": "Resistance at reference temperature T_0",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\alpha",
        "meaning": "Temperature coefficient of resistance",
        "unit": "\\text{K}^{-1}"
      },
      {
        "symbol": "T - T_0",
        "meaning": "Temperature rise",
        "unit": "\\text{K or } ^\\circ\\text{C}"
      }
    ],
    "validity": [
      "Linear regime",
      "Thermal linear expansion coefficient alpha_L << alpha_rho (true for all common metals)"
    ],
    "signConvention": "R increases with T for positive alpha.",
    "whenToUse": "Most frequent IISER IAT numerical on temperature: finding the resistance of a coil at an elevated temperature.",
    "examInsight": "If resistance at T1 is R1 and at T2 is R2: R1 = R0(1 + alpha T1) and R2 = R0(1 + alpha T2). Dividing them eliminates R0: R2/R1 = (1 + alpha T2)/(1 + alpha T1). Always solve via R0 if T1 != 0 deg C!",
    "relatedIds": [
      "mod7-alpha-from-resistance",
      "mod7-linear-resistivity",
      "mod7-resistance-thermometer"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod7-alpha-from-resistance",
    "name": "Measuring Alpha from Two Resistance Readings",
    "module": "Temperature Dependence of Resistivity",
    "moduleId": 7,
    "category": "temperature-dependence",
    "type": "equation",
    "latex": "\\alpha = \\frac{R_2 - R_1}{R_1 (T_2 - T_0) - R_2 (T_1 - T_0)} \\quad \\text{or for } T_0 = 0^\\circ\\text{C}: \\quad \\alpha = \\frac{R_2 - R_1}{R_1 T_2 - R_2 T_1}",
    "description": "Exact algebraic formula to deduce the temperature coefficient alpha when resistance is known at two arbitrary non-zero temperatures T1 and T2.",
    "variables": [
      {
        "symbol": "\\alpha",
        "meaning": "Temperature coefficient",
        "unit": "^\\circ\\text{C}^{-1}"
      },
      {
        "symbol": "R_1, R_2",
        "meaning": "Measured resistances at temperatures T1 and T2",
        "unit": "\\Omega"
      },
      {
        "symbol": "T_1, T_2",
        "meaning": "Measured temperatures (in deg C)",
        "unit": "^\\circ\\text{C}"
      }
    ],
    "validity": [
      "Linear resistance behavior across [T1, T2]"
    ],
    "signConvention": "Valid when reference temperature is T0 = 0 deg C.",
    "whenToUse": "Exam problems where resistance is given at two temperatures, neither of which is 0 deg C (e.g. R at 27 deg C is 10 Ohm, R at 100 deg C is 12 Ohm).",
    "examInsight": "CAUTION! Students often incorrectly write alpha = (R2 - R1) / [R1 * (T2 - T1)]. That simplified formula is ONLY valid if T1 is the true reference temperature T0!",
    "relatedIds": [
      "mod7-linear-resistance",
      "mod7-temp-coeff-def"
    ],
    "dimensions": "[\\Theta^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod7-metals-positive-alpha",
    "name": "Positive Alpha in Metals: Physical Mechanism",
    "module": "Temperature Dependence of Resistivity",
    "moduleId": 7,
    "category": "temperature-dependence",
    "type": "rule",
    "latex": "T \\uparrow \\implies \\text{Lattice Vibrations (Phonons)} \\uparrow \\implies \\tau \\downarrow \\implies \\rho = \\frac{m_e}{n_e e^2 \\tau} \\uparrow \\implies \\alpha > 0",
    "description": "In metals, the conduction electron density n_e is fixed by atomic valence and remains unchanged with temperature. As temperature increases, lattice ions vibrate with larger amplitudes, scattering electrons more frequently, reducing tau and increasing resistivity.",
    "variables": [
      {
        "symbol": "n_e",
        "meaning": "Conduction electron concentration (approx constant)",
        "unit": "\\text{m}^{-3}"
      },
      {
        "symbol": "\\tau",
        "meaning": "Relaxation time (decreases with T)",
        "unit": "s"
      },
      {
        "symbol": "\\rho",
        "meaning": "Resistivity (increases with T)",
        "unit": "\\Omega \\cdot \\text{m}"
      }
    ],
    "validity": [
      "Metallic conduction band"
    ],
    "signConvention": "alpha > 0 (Positive Temperature Coefficient, PTC).",
    "whenToUse": "Explaining the microscopic physics behind metal resistance increase.",
    "examInsight": "Drude explanation: In metals, n_e is fixed, so rho proportional to 1/tau. Higher T means smaller tau, so rho increases. Typical alpha for metals is +0.004 K^-1.",
    "relatedIds": [
      "mod4-drude-resistivity",
      "mod7-semiconductors-negative-alpha"
    ],
    "dimensions": "Microscopic transport theorem",
    "isHighYield": true
  },
  {
    "id": "mod7-semiconductors-negative-alpha",
    "name": "Negative Alpha in Semiconductors (NTC)",
    "module": "Temperature Dependence of Resistivity",
    "moduleId": 7,
    "category": "temperature-dependence",
    "type": "rule",
    "latex": "n_e(T) \\propto e^{-\\frac{E_g}{2 k_B T}} \\implies T \\uparrow \\implies n_e \\text{ increases exponentially} \\gg \\tau \\text{ decrease} \\implies \\rho \\downarrow \\implies \\alpha < 0",
    "description": "In intrinsic and lightly doped semiconductors (Silicon, Germanium), thermal energy excites valence electrons across the bandgap Eg into the conduction band. The exponential surge in carrier concentration vastly overwhelms the minor decrease in relaxation time, causing resistivity to drop sharply.",
    "variables": [
      {
        "symbol": "E_g",
        "meaning": "Energy bandgap (1.1 eV for Si, 0.7 eV for Ge)",
        "unit": "eV or J"
      },
      {
        "symbol": "k_B T",
        "meaning": "Thermal energy scale",
        "unit": "J"
      },
      {
        "symbol": "n_e(T)",
        "meaning": "Exponentially surging electron concentration",
        "unit": "\\text{m}^{-3}"
      }
    ],
    "validity": [
      "Semiconductors and NTC thermistors"
    ],
    "signConvention": "alpha < 0 (Negative Temperature Coefficient, NTC).",
    "whenToUse": "Distinguishing metals from semiconductors in temperature-resistance graphs.",
    "examInsight": "Crucial distinction: In metals, rho INCREASES with T (alpha > 0) because tau dominates. In semiconductors, rho DECREASES exponentially with T (alpha < 0) because n_e dominates!",
    "relatedIds": [
      "mod7-metals-positive-alpha",
      "mod6-semiconductors-insulators"
    ],
    "dimensions": "Solid state physics theorem",
    "isHighYield": true
  },
  {
    "id": "mod7-resistance-thermometer",
    "name": "Platinum Resistance Thermometry",
    "module": "Temperature Dependence of Resistivity",
    "moduleId": 7,
    "category": "temperature-dependence",
    "type": "equation",
    "latex": "T = \\frac{R_t - R_0}{R_{100} - R_0} \\times 100^\\circ\\text{C}",
    "description": "Standard thermometric formula using a calibrated Platinum resistance coil between the ice point (0 deg C) and steam point (100 deg C).",
    "variables": [
      {
        "symbol": "T",
        "meaning": "Unknown temperature on resistance scale",
        "unit": "^\\circ\\text{C}"
      },
      {
        "symbol": "R_t",
        "meaning": "Resistance measured at unknown temperature T",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_0",
        "meaning": "Resistance measured at 0 deg C (ice point)",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_{100}",
        "meaning": "Resistance measured at 100 deg C (steam point)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Linear resistance variation of Platinum wire between 0 and 100 deg C"
    ],
    "signConvention": "Positive Celsius temperature.",
    "whenToUse": "Laboratory thermometry problems and Platinum Resistance Thermometer (PRT) questions.",
    "examInsight": "Notice that alpha = (R_100 - R_0) / (100 * R_0). Substituting this into R_t = R_0(1 + alpha T) directly yields the thermometric formula above.",
    "relatedIds": [
      "mod7-linear-resistance",
      "mod7-temp-coeff-def"
    ],
    "dimensions": "[\\Theta]",
    "isHighYield": true
  },
  {
    "id": "mod7-limits-linear-model",
    "name": "Limitations of the Linear Temperature Model",
    "module": "Temperature Dependence of Resistivity",
    "moduleId": 7,
    "category": "temperature-dependence",
    "type": "rule",
    "latex": "\\text{Valid only for } \\Delta T \\le 100\\text{ K}. \\quad \\text{At low } T \\to 0\\text{ K}: \\rho \\propto T^5 \\text{ (Bloch-Gruneisen)}, \\quad \\text{At high } T: \\rho \\text{ curves upward}",
    "description": "The linear formula R(T) = R0[1 + alpha Delta T] is an approximation. At cryogenic temperatures (near 0 K), phonon scattering gives rho proportional to T^5; near melting points, higher-order non-linear terms appear.",
    "variables": [
      {
        "symbol": "\\Delta T",
        "meaning": "Temperature range of validity",
        "unit": "K"
      }
    ],
    "validity": [
      "Restricted temperature window around calibration baseline"
    ],
    "signConvention": "Approximation boundary.",
    "whenToUse": "Conceptual questions examining the accuracy of linear extrapolation over wide temperature intervals.",
    "examInsight": "Do not extrapolate the linear formula down to -273 deg C (0 K) to claim resistance becomes negative! Metals level off at a finite non-zero residual resistance due to impurities.",
    "relatedIds": [
      "mod7-linear-resistivity",
      "mod6-superconductors"
    ],
    "dimensions": "Model validity rule",
    "isHighYield": false
  },
  {
    "id": "mod8-electric-power-general",
    "name": "Electric Power: General Two-Terminal Element",
    "module": "Electrical Energy and Power",
    "moduleId": 8,
    "category": "power-energy",
    "type": "core",
    "latex": "P = V \\cdot I = \\frac{dW}{dt}",
    "description": "The rate at which electrical energy is delivered to or absorbed by any two-terminal electrical device.",
    "variables": [
      {
        "symbol": "P",
        "meaning": "Electric power",
        "unit": "\\text{W (watts)} = \\text{J/s}"
      },
      {
        "symbol": "V",
        "meaning": "Potential difference across terminals",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Current entering element",
        "unit": "A"
      },
      {
        "symbol": "W",
        "meaning": "Electrical work/energy",
        "unit": "J"
      }
    ],
    "validity": [
      "Universal for ANY two-terminal circuit element (ohmic, non-ohmic, AC, DC, sources, loads)"
    ],
    "signConvention": "Passive sign convention: if current enters positive terminal, P > 0 (energy absorbed). If current leaves positive terminal, element delivers power.",
    "whenToUse": "Finding power delivered to a motor, battery, resistor, or arbitrary circuit branch.",
    "examInsight": "P = VI is UNIVERSAL. It does NOT require Ohm's law! P = I^2 R and P = V^2 / R are ONLY valid for ohmic resistive elements where V = IR.",
    "relatedIds": [
      "mod8-resistor-power-i2r",
      "mod8-resistor-power-v2r",
      "mod9-source-power-balance"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "mod8-resistor-power-i2r",
    "name": "Resistor Power via Current (Joule Power)",
    "module": "Electrical Energy and Power",
    "moduleId": 8,
    "category": "power-energy",
    "type": "core",
    "latex": "P_R = I^2 R",
    "description": "Rate of thermal energy dissipation (Joule heat) in an ohmic resistor carrying electric current I.",
    "variables": [
      {
        "symbol": "P_R",
        "meaning": "Power dissipated as heat in resistor",
        "unit": "W"
      },
      {
        "symbol": "I",
        "meaning": "Current through resistor",
        "unit": "A"
      },
      {
        "symbol": "R",
        "meaning": "Resistance of element",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Ohmic resistor where V = IR holds"
    ],
    "signConvention": "Always positive: resistors strictly dissipate power into thermal vibrations.",
    "whenToUse": "Analyzing series circuits or any situation where current I is known or held constant.",
    "examInsight": "At fixed current, power is DIRECTLY proportional to resistance: P proportional to R. In series, the larger resistor dissipates MORE power and glows brighter.",
    "relatedIds": [
      "mod8-resistor-power-v2r",
      "mod8-joule-heating",
      "mod8-series-power-division"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "mod8-resistor-power-v2r",
    "name": "Resistor Power via Voltage",
    "module": "Electrical Energy and Power",
    "moduleId": 8,
    "category": "power-energy",
    "type": "core",
    "latex": "P_R = \\frac{V^2}{R}",
    "description": "Power dissipated by an ohmic resistor subjected to an applied potential difference V across its terminals.",
    "variables": [
      {
        "symbol": "P_R",
        "meaning": "Power dissipated",
        "unit": "W"
      },
      {
        "symbol": "V",
        "meaning": "Voltage across resistor",
        "unit": "V"
      },
      {
        "symbol": "R",
        "meaning": "Resistance (R > 0)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Ohmic resistor with applied voltage V"
    ],
    "signConvention": "Strictly positive power dissipation.",
    "whenToUse": "Household electrical appliances connected in parallel across constant mains voltage (e.g. 220 V).",
    "examInsight": "At fixed voltage, power is INVERSELY proportional to resistance: P proportional to 1/R. A 100 W bulb has SMALLER resistance than a 40 W bulb! R = V^2 / P.",
    "relatedIds": [
      "mod8-resistor-power-i2r",
      "mod8-parallel-power-division"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "mod8-power-equivalence",
    "name": "Equivalence of Three Resistor Power Forms",
    "module": "Electrical Energy and Power",
    "moduleId": 8,
    "category": "power-energy",
    "type": "theorem",
    "latex": "P_R = V \\cdot I = I^2 R = \\frac{V^2}{R} \\quad (\\text{For linear ohmic resistance } R)",
    "description": "Summarizes the three mathematically equivalent expressions for electrical power dissipation in an ohmic resistor.",
    "variables": [
      {
        "symbol": "P_R",
        "meaning": "Power dissipated",
        "unit": "W"
      },
      {
        "symbol": "V",
        "meaning": "Voltage drop across resistor",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Current through resistor",
        "unit": "A"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Ohmic linear resistor satisfying V = IR"
    ],
    "signConvention": "All three forms evaluate to identical positive power values.",
    "whenToUse": "Interconverting electrical power equations depending on which variables are known.",
    "examInsight": "Use P = I^2 R when current is constant (series). Use P = V^2 / R when voltage is constant (parallel). Use P = VI when both V and I are directly measured.",
    "relatedIds": [
      "mod8-resistor-power-i2r",
      "mod8-resistor-power-v2r"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "mod8-electrical-work",
    "name": "Electrical Work and Energy (Steady State)",
    "module": "Electrical Energy and Power",
    "moduleId": 8,
    "category": "power-energy",
    "type": "equation",
    "latex": "W = P \\cdot t = V I t = I^2 R t = \\frac{V^2}{R} t",
    "description": "Total electrical energy transferred or consumed by a steady DC circuit element operating for time duration t.",
    "variables": [
      {
        "symbol": "W",
        "meaning": "Electrical work/energy",
        "unit": "J (joules)"
      },
      {
        "symbol": "P",
        "meaning": "Electric power",
        "unit": "W"
      },
      {
        "symbol": "t",
        "meaning": "Operating duration",
        "unit": "s"
      },
      {
        "symbol": "V",
        "meaning": "Voltage",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Current",
        "unit": "A"
      }
    ],
    "validity": [
      "Constant voltage and current over time t"
    ],
    "signConvention": "1 Joule = 1 Watt x 1 Second = 1 Volt x 1 Coulomb.",
    "whenToUse": "Calculating total energy consumed by heaters, batteries, or consumer electronics.",
    "examInsight": "Energy is power times time. Doubling the current quadruples the energy consumption per second (since W proportional to I^2).",
    "relatedIds": [
      "mod8-electrical-work-integral",
      "mod8-kwh-conversion",
      "mod8-joule-heating"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-2}]",
    "isHighYield": false
  },
  {
    "id": "mod8-electrical-work-integral",
    "name": "Electrical Energy: Time-Varying Integral",
    "module": "Electrical Energy and Power",
    "moduleId": 8,
    "category": "power-energy",
    "type": "equation",
    "latex": "W = \\int_{t_i}^{t_f} P(t) \\, dt = \\int_{t_i}^{t_f} V(t) I(t) \\, dt",
    "description": "Definite time integral of instantaneous electric power yielding total electrical energy transfer for time-dependent voltages and currents.",
    "variables": [
      {
        "symbol": "W",
        "meaning": "Total energy transferred",
        "unit": "J"
      },
      {
        "symbol": "P(t)",
        "meaning": "Instantaneous power = V(t) * I(t)",
        "unit": "W"
      },
      {
        "symbol": "t_i, t_f",
        "meaning": "Time interval endpoints",
        "unit": "s"
      }
    ],
    "validity": [
      "General AC or transient DC circuits"
    ],
    "signConvention": "Definite integral represents area under P(t) curve.",
    "whenToUse": "Capacitor discharge through a resistor, inductive transients, or AC cycle energy calculations.",
    "examInsight": "When a capacitor discharges through a resistor: I(t) = (V_0/R) e^(-t/RC). Integrating I(t)^2 R dt from 0 to infinity yields exactly 0.5 C V_0^2, proving total initial electrostatic energy turns into heat.",
    "relatedIds": [
      "mod8-electrical-work",
      "mod8-joule-heating"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod8-joule-heating",
    "name": "Joule's Law of Heating",
    "module": "Electrical Energy and Power",
    "moduleId": 8,
    "category": "power-energy",
    "type": "core",
    "latex": "H = I^2 R t",
    "description": "Heat generated in a conductor of resistance R carrying steady current I for time t due to collisions between drifting electrons and lattice ions.",
    "variables": [
      {
        "symbol": "H",
        "meaning": "Heat energy generated",
        "unit": "J (joules)"
      },
      {
        "symbol": "I",
        "meaning": "Electric current",
        "unit": "A"
      },
      {
        "symbol": "R",
        "meaning": "Electrical resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "t",
        "meaning": "Duration of current flow",
        "unit": "s"
      }
    ],
    "validity": [
      "Constant current and constant resistance over duration t"
    ],
    "signConvention": "Heat is strictly produced (irreversible thermodynamic dissipation).",
    "whenToUse": "Electric kettles, heaters, fuses, and thermal calorimetry problems.",
    "examInsight": "To express heat in calories, divide by mechanical equivalent of heat J_cal approx 4.184 J/cal: H = (I^2 R t) / 4.184 calories.",
    "relatedIds": [
      "mod8-resistor-power-i2r",
      "mod8-electrical-work"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod8-kwh-conversion",
    "name": "Kilowatt-Hour Commercial Energy Unit",
    "module": "Electrical Energy and Power",
    "moduleId": 8,
    "category": "power-energy",
    "type": "core",
    "latex": "1 \\text{ kWh} = 1000 \\text{ W} \\times 3600 \\text{ s} = 3.6 \\times 10^6 \\text{ J} = 3.6 \\text{ MJ}",
    "description": "The commercial billing unit of electrical energy (commonly called 1 'unit' of electricity) consumed by a 1000-watt device operating for one hour.",
    "variables": [
      {
        "symbol": "1 kWh",
        "meaning": "One kilowatt-hour (commercial electrical unit)",
        "unit": "kWh"
      },
      {
        "symbol": "3.6 \\times 10^6 \\text{ J}",
        "meaning": "Equivalent energy in SI joules",
        "unit": "J"
      }
    ],
    "validity": [
      "Exact unit definition"
    ],
    "signConvention": "Energy quantity.",
    "whenToUse": "Calculating domestic electricity bills or converting commercial energy consumption to SI joules.",
    "examInsight": "COMMON TRAP: Students mistake kilowatt-hour for a unit of power because of 'kilowatt'. It has dimensions of Power x Time = ENERGY. 1 kWh = 3.6 MJ.",
    "relatedIds": [
      "mod8-electrical-work",
      "mod8-electric-power-general"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod8-series-power-division",
    "name": "Power Dissipation in Series Circuits",
    "module": "Electrical Energy and Power",
    "moduleId": 8,
    "category": "power-division",
    "type": "theorem",
    "latex": "I = \\text{const} \\implies P_i = I^2 R_i \\implies \\frac{P_1}{P_2} = \\frac{R_1}{R_2} \\implies P_i \\propto R_i",
    "description": "In a series circuit where all resistors carry identical current, power dissipation is directly proportional to each resistor's resistance value.",
    "variables": [
      {
        "symbol": "P_1, P_2",
        "meaning": "Powers dissipated in resistors 1 and 2",
        "unit": "W"
      },
      {
        "symbol": "R_1, R_2",
        "meaning": "Resistances in series",
        "unit": "\\Omega"
      },
      {
        "symbol": "I",
        "meaning": "Common series current",
        "unit": "A"
      }
    ],
    "validity": [
      "Unbranched series connection"
    ],
    "signConvention": "Total power is sum of individual powers: P_total = P_1 + P_2.",
    "whenToUse": "Comparing brightness of bulbs or heat in resistors connected in series.",
    "examInsight": "Two bulbs rated (25 W, 220 V) and (100 W, 220 V) connected in series: R_25 = V^2/25 > R_100 = V^2/100. In series, P = I^2 R, so the 25 W bulb dissipates MORE power and GLOWS BRIGHTER!",
    "relatedIds": [
      "mod8-parallel-power-division",
      "mod10-resistors-series"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "mod8-parallel-power-division",
    "name": "Power Dissipation in Parallel Circuits",
    "module": "Electrical Energy and Power",
    "moduleId": 8,
    "category": "power-division",
    "type": "theorem",
    "latex": "V = \\text{const} \\implies P_i = \\frac{V^2}{R_i} \\implies \\frac{P_1}{P_2} = \\frac{R_2}{R_1} \\implies P_i \\propto \\frac{1}{R_i}",
    "description": "In a parallel circuit where all branches experience identical voltage, power dissipation is inversely proportional to resistance.",
    "variables": [
      {
        "symbol": "P_1, P_2",
        "meaning": "Powers dissipated in branches 1 and 2",
        "unit": "W"
      },
      {
        "symbol": "R_1, R_2",
        "meaning": "Parallel branch resistances",
        "unit": "\\Omega"
      },
      {
        "symbol": "V",
        "meaning": "Common branch voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Parallel connection across same node pair"
    ],
    "signConvention": "Total power is sum of branch powers: P_total = P_1 + P_2.",
    "whenToUse": "Household electrical wiring and parallel bulb brightness comparison.",
    "examInsight": "In parallel across 220 V, the 100 W bulb has lower resistance and draws more current, glowing brighter as rated. Bulbs only deliver their rated power when connected in PARALLEL at their rated voltage.",
    "relatedIds": [
      "mod8-series-power-division",
      "mod10-resistors-parallel"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "mod8-power-efficiency",
    "name": "Electrical Energy Efficiency",
    "module": "Electrical Energy and Power",
    "moduleId": 8,
    "category": "power-energy",
    "type": "equation",
    "latex": "\\eta = \\frac{P_{\\text{useful}}}{P_{\\text{input}}} = \\frac{P_{\\text{load}}}{P_{\\text{total}}} \\times 100\\%",
    "description": "Ratio of useful power delivered to an external load divided by the total electrical power supplied by the source.",
    "variables": [
      {
        "symbol": "\\eta",
        "meaning": "Electrical efficiency",
        "unit": "fraction or percentage %"
      },
      {
        "symbol": "P_{useful}",
        "meaning": "Power delivered to intended load",
        "unit": "W"
      },
      {
        "symbol": "P_{input}",
        "meaning": "Total power generated by supply = P_useful + P_loss",
        "unit": "W"
      }
    ],
    "validity": [
      "P_input > 0",
      "Steady state operation"
    ],
    "signConvention": "Efficiency is bounded between 0 and 100%.",
    "whenToUse": "Power transmission lines, transformers, and electric motors.",
    "examInsight": "High voltage AC transmission (e.g. 400 kV) reduces current I = P/V, drastically reducing transmission line Joule heating loss P_loss = I^2 R_line.",
    "relatedIds": [
      "mod8-joule-heating",
      "mod9-cell-efficiency"
    ],
    "dimensions": "[1] (Dimensionless)",
    "isHighYield": false
  },
  {
    "id": "mod9-emf-def",
    "name": "Electromotive Force (EMF) Definition",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "cells-emf",
    "type": "core",
    "latex": "\\mathcal{E} = \\frac{dW_{\\text{non-electrostatic}}}{dq} = \\frac{W_{\\text{chem}}}{Q}",
    "description": "The maximum potential difference between the terminals of a cell when no current is drawn (open circuit), representing non-electrostatic work done per unit positive charge in moving it from the cathode (-) to the anode (+).",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Electromotive force",
        "unit": "V (volts)"
      },
      {
        "symbol": "W_{chem}",
        "meaning": "Chemical/non-electrostatic work done by source",
        "unit": "J"
      },
      {
        "symbol": "Q",
        "meaning": "Charge transported through the cell",
        "unit": "C"
      }
    ],
    "validity": [
      "Chemical galvanic cells, solar cells, or dynamos in steady state"
    ],
    "signConvention": "EMF is an energy per unit charge (scalar), NOT a mechanical force in Newtons. 1 V = 1 J/C.",
    "whenToUse": "Fundamental cell problems and thermodynamic energy balance of chemical batteries.",
    "examInsight": "EMF is an intrinsic property of the chemical couple (electrodes and electrolyte). It does NOT depend on cell size, electrode area, or external load.",
    "relatedIds": [
      "mod9-discharging-terminal-voltage",
      "mod9-internal-resistance"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod9-internal-resistance",
    "name": "Internal Resistance of a Real Cell",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "cells-emf",
    "type": "core",
    "latex": "r = f\\left(\\frac{d}{A}, C_{\\text{electrolyte}}, T\\right) \\quad (\\text{Real cell} \\equiv \\text{Ideal } \\mathcal{E} \\text{ in series with } r)",
    "description": "Opposition offered by the electrolyte and internal electrodes to the movement of ions inside the cell. Modeled as a lump-sum resistor r in series with an ideal EMF source.",
    "variables": [
      {
        "symbol": "r",
        "meaning": "Internal resistance of the cell",
        "unit": "\\Omega"
      },
      {
        "symbol": "d",
        "meaning": "Distance between electrodes",
        "unit": "m"
      },
      {
        "symbol": "A",
        "meaning": "Immersed area of electrodes",
        "unit": "\\text{m}^2"
      },
      {
        "symbol": "T",
        "meaning": "Electrolyte temperature",
        "unit": "K"
      }
    ],
    "validity": [
      "Linear source model at modest discharge currents"
    ],
    "signConvention": "Internal resistance r is strictly positive.",
    "whenToUse": "Explaining why terminal voltage drops under load or finding how cell geometry affects r.",
    "examInsight": "Internal resistance r: 1) Increases with distance d between plates, 2) Decreases with larger immersed plate area A, 3) Decreases with higher electrolyte temperature T (due to higher ionic mobility!).",
    "relatedIds": [
      "mod9-discharging-terminal-voltage",
      "mod9-circuit-current-single-cell"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod9-discharging-terminal-voltage",
    "name": "Terminal Voltage during Discharging",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "cells-emf",
    "type": "core",
    "latex": "V_t = \\mathcal{E} - I r",
    "description": "Potential difference across the external terminals of a cell when supplying a discharge current I to an external load.",
    "variables": [
      {
        "symbol": "V_t",
        "meaning": "Terminal potential difference",
        "unit": "V"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Electromotive force of cell",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Discharge current leaving positive terminal",
        "unit": "A"
      },
      {
        "symbol": "r",
        "meaning": "Internal resistance of cell",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Discharging cell delivering positive current to load"
    ],
    "signConvention": "V_t < EMF whenever I > 0 and r > 0. Potential drops internally by Ir.",
    "whenToUse": "Finding voltage across battery terminals during normal circuit operation.",
    "examInsight": "CRITICAL: During discharge, terminal voltage is strictly LESS than EMF (V_t = E - Ir). On a V_t vs I graph, the y-intercept is EMF, and the slope is -r.",
    "relatedIds": [
      "mod9-charging-terminal-voltage",
      "mod9-load-voltage",
      "mod9-circuit-current-single-cell"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod9-circuit-current-single-cell",
    "name": "Current Delivered to External Load",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "cells-emf",
    "type": "core",
    "latex": "I = \\frac{\\mathcal{E}}{R + r}",
    "description": "Total current flowing in a single closed circuit loop consisting of a real cell with EMF E and internal resistance r connected to external load resistance R.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Circuit current",
        "unit": "A"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Cell EMF",
        "unit": "V"
      },
      {
        "symbol": "R",
        "meaning": "External load resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "r",
        "meaning": "Cell internal resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Single closed loop with passive load R"
    ],
    "signConvention": "Current flows from (+) terminal through R to (-) terminal externally.",
    "whenToUse": "Primary formula for simple DC circuits powered by a single cell.",
    "examInsight": "Total resistance in the loop is the series sum (R + r). Never ignore internal resistance r in IISER IAT numericals unless explicitly stated 'ideal battery'.",
    "relatedIds": [
      "mod9-discharging-terminal-voltage",
      "mod9-load-voltage"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod9-load-voltage",
    "name": "Terminal Voltage across Load",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "cells-emf",
    "type": "equation",
    "latex": "V_t = I R = \\frac{\\mathcal{E} R}{R + r} = \\frac{\\mathcal{E}}{1 + \\frac{r}{R}}",
    "description": "Terminal voltage expressed directly as the voltage divider drop across external load resistor R.",
    "variables": [
      {
        "symbol": "V_t",
        "meaning": "Terminal voltage",
        "unit": "V"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Cell EMF",
        "unit": "V"
      },
      {
        "symbol": "R",
        "meaning": "External load resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "r",
        "meaning": "Cell internal resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "R > 0"
    ],
    "signConvention": "V_t approaches EMF as R -> infinity (open circuit).",
    "whenToUse": "Calculating voltage across load without computing current first.",
    "examInsight": "If load resistance R is much larger than internal resistance r (R >> r), V_t approx E. This is why voltmeters must have enormous resistance (ideally infinite) to measure EMF accurately.",
    "relatedIds": [
      "mod9-discharging-terminal-voltage",
      "mod9-open-circuit-voltage"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod9-open-circuit-voltage",
    "name": "Open-Circuit Condition",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "cells-emf",
    "type": "theorem",
    "latex": "I = 0 \\implies V_t = \\mathcal{E} - (0)r = \\mathcal{E}",
    "description": "In an open circuit where no current is drawn (external load R -> infinity), the terminal voltage of a cell equals its true electromotive force EMF.",
    "variables": [
      {
        "symbol": "V_t",
        "meaning": "Open-circuit terminal voltage",
        "unit": "V"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Electromotive force",
        "unit": "V"
      }
    ],
    "validity": [
      "Zero current drawn (I = 0)"
    ],
    "signConvention": "Exact equality.",
    "whenToUse": "Defining open-circuit voltage or interpreting potentiometer null measurements.",
    "examInsight": "A standard voltmeter draws a tiny current, so it measures V_t < E. A potentiometer draws ZERO current at the null point, measuring the exact true EMF E. That is why potentiometers are superior.",
    "relatedIds": [
      "mod9-discharging-terminal-voltage",
      "mod12-potentiometer-comparison"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod9-short-circuit-current",
    "name": "Short-Circuit Current",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "cells-emf",
    "type": "equation",
    "latex": "R = 0 \\implies I_{\\text{sc}} = \\frac{\\mathcal{E}}{r}, \\qquad V_t = 0",
    "description": "The maximum current a cell can physically deliver when its positive and negative terminals are connected by an ideal zero-resistance conductor.",
    "variables": [
      {
        "symbol": "I_{sc}",
        "meaning": "Short-circuit current",
        "unit": "A"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Cell EMF",
        "unit": "V"
      },
      {
        "symbol": "r",
        "meaning": "Internal resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "External load R = 0 (shorted terminals)"
    ],
    "signConvention": "Current is finite because internal resistance r limits flow.",
    "whenToUse": "Finding cell internal resistance from short-circuit rating, or safety current limits.",
    "examInsight": "A car battery (12 V, r = 0.01 Ohm) has I_sc = 12 / 0.01 = 1200 A! This enormous current can weld metal tools and ignite fires. A dry cell (1.5 V, r = 1 Ohm) has I_sc = 1.5 A.",
    "relatedIds": [
      "mod9-circuit-current-single-cell",
      "mod9-internal-resistance"
    ],
    "dimensions": "[I]",
    "isHighYield": false
  },
  {
    "id": "mod9-charging-terminal-voltage",
    "name": "Terminal Voltage during Charging",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "cells-emf",
    "type": "core",
    "latex": "V_t = \\mathcal{E} + I r",
    "description": "Terminal voltage required across a secondary (rechargeable) cell when an external charger forces current INTO its positive terminal.",
    "variables": [
      {
        "symbol": "V_t",
        "meaning": "Applied charger terminal voltage",
        "unit": "V"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Cell internal EMF",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Charging current entering positive terminal",
        "unit": "A"
      },
      {
        "symbol": "r",
        "meaning": "Cell internal resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Rechargeable storage cell being charged by a higher-voltage external source"
    ],
    "signConvention": "Current is forced opposite to normal discharge, entering the positive terminal: V_t > EMF.",
    "whenToUse": "Battery charging problems, alternator circuits, and accumulator calculations.",
    "examInsight": "MAJOR EXAM TRAP: During discharging: V_t = E - Ir (V_t < E). During charging: V_t = E + Ir (V_t > E). The external charger must overcome both the cell EMF AND the internal IR drop!",
    "relatedIds": [
      "mod9-discharging-terminal-voltage",
      "mod9-internal-drop"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod9-internal-drop",
    "name": "Internal Lost Voltage",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "cells-emf",
    "type": "equation",
    "latex": "V_{\\text{lost}} = I r = \\mathcal{E} - V_t",
    "description": "Potential drop across the internal resistance of the cell, representing voltage lost inside the electrolyte and unavailable to the external load.",
    "variables": [
      {
        "symbol": "V_{lost}",
        "meaning": "Internal lost volts",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Operating current",
        "unit": "A"
      },
      {
        "symbol": "r",
        "meaning": "Internal resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Cell EMF",
        "unit": "V"
      },
      {
        "symbol": "V_t",
        "meaning": "Terminal voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Discharging cell"
    ],
    "signConvention": "Positive voltage drop.",
    "whenToUse": "Determining internal resistance: r = (E - V_t) / I.",
    "examInsight": "Internal resistance r is often called the 'lost volt per ampere' of discharge current.",
    "relatedIds": [
      "mod9-discharging-terminal-voltage",
      "mod9-source-power-balance"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod9-source-power-balance",
    "name": "Cell Electrical Power Balance",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "power-energy",
    "type": "conservation",
    "latex": "\\mathcal{E} I = I^2 R + I^2 r \\implies P_{\\text{total}} = P_{\\text{load}} + P_{\\text{internal loss}}",
    "description": "Conservation of energy in a closed cell circuit: total chemical power generated by the EMF equals the power delivered to the external load plus internal Joule heating loss inside the cell.",
    "variables": [
      {
        "symbol": "\\mathcal{E} I",
        "meaning": "Total power generated by cell chemical reactions",
        "unit": "W"
      },
      {
        "symbol": "I^2 R",
        "meaning": "Useful power delivered to external load",
        "unit": "W"
      },
      {
        "symbol": "I^2 r",
        "meaning": "Waste Joule heating dissipated internally in electrolyte",
        "unit": "W"
      }
    ],
    "validity": [
      "Conservation of energy in steady DC circuit"
    ],
    "signConvention": "Powers are positive.",
    "whenToUse": "Thermodynamic energy balance, heat dissipation in batteries, and efficiency checks.",
    "examInsight": "Multiplying the loop rule (E = IR + Ir) by current I directly yields the power conservation equation: E*I = I^2*R + I^2*r.",
    "relatedIds": [
      "mod9-load-power-formula",
      "mod9-cell-efficiency",
      "mod8-resistor-power-i2r"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "mod9-load-power-formula",
    "name": "Load Power as a Function of Load Resistance",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "power-energy",
    "type": "equation",
    "latex": "P_{\\text{load}}(R) = I^2 R = \\frac{\\mathcal{E}^2 R}{(R + r)^2}",
    "description": "Power dissipated in external load resistor R driven by a cell with EMF E and internal resistance r.",
    "variables": [
      {
        "symbol": "P_{load}",
        "meaning": "Power dissipated in load resistor R",
        "unit": "W"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Cell EMF",
        "unit": "V"
      },
      {
        "symbol": "R",
        "meaning": "Load resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "r",
        "meaning": "Internal resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "R >= 0",
      "Fixed E and r"
    ],
    "signConvention": "P_load = 0 when R = 0 (short circuit) and P_load -> 0 as R -> infinity (open circuit).",
    "whenToUse": "Deriving maximum power transfer or optimizing circuit loads.",
    "examInsight": "Notice P_load is zero at both extremes: R = 0 (no voltage across load) and R -> infinity (no current through load). It must reach a maximum in between!",
    "relatedIds": [
      "mod9-max-power-transfer",
      "mod9-max-power-magnitude"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "mod9-max-power-transfer",
    "name": "Maximum Power Transfer Theorem",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "power-energy",
    "type": "theorem",
    "latex": "\\frac{dP_{\\text{load}}}{dR} = 0 \\implies \\boxed{R = r}",
    "description": "A cell delivers maximum electrical power to an external load resistor when the load resistance R equals the internal resistance r of the source.",
    "variables": [
      {
        "symbol": "R",
        "meaning": "External load resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "r",
        "meaning": "Source internal resistance (or Thevenin resistance)",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Linear source with fixed EMF E and fixed internal resistance r",
      "Passive variable load R"
    ],
    "signConvention": "Impedance/resistance matching condition.",
    "whenToUse": "Maximizing audio amplifier power to speakers, antenna signal matching, and battery power optimization.",
    "examInsight": "HIGH-YIELD QUESTION: Maximum power is transferred when load resistance R equals internal resistance r (R = r).",
    "relatedIds": [
      "mod9-max-power-magnitude",
      "mod9-cell-efficiency"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod9-max-power-magnitude",
    "name": "Maximum Load Power Magnitude",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "power-energy",
    "type": "core",
    "latex": "P_{\\max} = \\frac{\\mathcal{E}^2}{4 r}",
    "description": "The peak theoretical power that can be drawn from a cell with EMF E and internal resistance r when matched (R = r).",
    "variables": [
      {
        "symbol": "P_{max}",
        "meaning": "Maximum delivered power",
        "unit": "W"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Cell EMF",
        "unit": "V"
      },
      {
        "symbol": "r",
        "meaning": "Internal resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "R = r matched condition"
    ],
    "signConvention": "Strict upper bound on deliverable power.",
    "whenToUse": "Calculating maximum possible output power from a given battery.",
    "examInsight": "For a 12 V battery with r = 2 Ohm: P_max = (12)^2 / (4 * 2) = 144 / 8 = 18 W. Any other load resistance (1 Ohm or 4 Ohm) will dissipate LESS than 18 W.",
    "relatedIds": [
      "mod9-max-power-transfer",
      "mod9-load-power-formula"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3}]",
    "isHighYield": true
  },
  {
    "id": "mod9-cell-efficiency",
    "name": "Cell Electrical Efficiency",
    "module": "Cells, EMF and Internal Resistance",
    "moduleId": 9,
    "category": "power-energy",
    "type": "equation",
    "latex": "\\eta = \\frac{P_{\\text{load}}}{P_{\\text{total}}} = \\frac{I^2 R}{\\mathcal{E} I} = \\frac{V_t}{\\mathcal{E}} = \\frac{R}{R + r}",
    "description": "Fraction of total generated electrical power that is successfully delivered to the load rather than wasted as internal heat inside the cell.",
    "variables": [
      {
        "symbol": "\\eta",
        "meaning": "Electrical efficiency",
        "unit": "fraction or %"
      },
      {
        "symbol": "V_t",
        "meaning": "Terminal voltage",
        "unit": "V"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Cell EMF",
        "unit": "V"
      },
      {
        "symbol": "R",
        "meaning": "Load resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "r",
        "meaning": "Internal resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Discharging cell into passive load"
    ],
    "signConvention": "Increases toward 100% as R -> infinity.",
    "whenToUse": "Evaluating battery efficiency under various loads.",
    "examInsight": "CRITICAL CONCEPT: At maximum power transfer (R = r), efficiency is ONLY 50% (half the energy is wasted inside the battery!). Maximum power does NOT mean maximum efficiency. To get 90% efficiency, you need R = 9r.",
    "relatedIds": [
      "mod9-max-power-transfer",
      "mod9-source-power-balance"
    ],
    "dimensions": "[1] (Dimensionless)",
    "isHighYield": true
  },
  {
    "id": "mod10-resistors-series",
    "name": "Resistors in Series Equivalent",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "combinations",
    "type": "core",
    "latex": "R_s = \\sum_{i=1}^n R_i = R_1 + R_2 + \\cdots + R_n",
    "description": "Equivalent resistance of unbranched series-connected resistors: all resistors carry identical current, and total voltage equals the sum of individual voltage drops.",
    "variables": [
      {
        "symbol": "R_s",
        "meaning": "Equivalent series resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_i",
        "meaning": "Individual branch resistances",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Unbranched end-to-end series connection",
      "I_1 = I_2 = ... = I_n = I"
    ],
    "signConvention": "R_s is strictly greater than the largest individual resistor in the combination.",
    "whenToUse": "Simplifying circuits, current-limiting resistors, and series multiplier coils.",
    "examInsight": "Series equivalent is ALWAYS greater than the largest individual resistor: R_s > max(R_i).",
    "relatedIds": [
      "mod10-voltage-divider",
      "mod10-resistors-parallel"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod10-voltage-divider",
    "name": "Voltage Divider Rule",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "combinations",
    "type": "theorem",
    "latex": "V_i = V_{\\text{total}} \\left(\\frac{R_i}{R_s}\\right); \\qquad \\text{For two: } V_1 = V_{\\text{total}} \\left(\\frac{R_1}{R_1 + R_2}\\right), \\quad V_2 = V_{\\text{total}} \\left(\\frac{R_2}{R_1 + R_2}\\right)",
    "description": "Calculates the voltage drop across any individual resistor in a series chain without first calculating the circuit current.",
    "variables": [
      {
        "symbol": "V_i",
        "meaning": "Voltage drop across resistor R_i",
        "unit": "V"
      },
      {
        "symbol": "V_{total}",
        "meaning": "Total series applied voltage",
        "unit": "V"
      },
      {
        "symbol": "R_i",
        "meaning": "Resistance of target element",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_s",
        "meaning": "Total series equivalent resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Pure series circuit carrying identical current through all elements"
    ],
    "signConvention": "Sum of voltage drops equals total applied voltage: V_1 + V_2 = V_total.",
    "whenToUse": "Fast voltage calculations in bias networks, potentiometer dividers, and sensor circuits.",
    "examInsight": "Voltage divides in DIRECT proportion to resistance in series: V_1 / V_2 = R_1 / R_2. Larger resistor takes larger voltage.",
    "relatedIds": [
      "mod10-resistors-series",
      "mod10-current-divider"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod10-resistors-parallel",
    "name": "Resistors in Parallel Equivalent",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "combinations",
    "type": "core",
    "latex": "\\frac{1}{R_p} = \\sum_{i=1}^n \\frac{1}{R_i} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots + \\frac{1}{R_n} \\implies G_p = \\sum G_i",
    "description": "Equivalent resistance of resistors connected across the same two electrical nodes: all resistors share identical voltage, and total current equals the sum of branch currents.",
    "variables": [
      {
        "symbol": "R_p",
        "meaning": "Equivalent parallel resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_i",
        "meaning": "Branch resistances",
        "unit": "\\Omega"
      },
      {
        "symbol": "G_p",
        "meaning": "Total parallel conductance",
        "unit": "S"
      }
    ],
    "validity": [
      "All elements connected between identical node pair",
      "V_1 = V_2 = ... = V"
    ],
    "signConvention": "R_p is strictly smaller than the smallest individual resistor in the group.",
    "whenToUse": "Household parallel wiring, shunts in ammeters, and parallel circuit analysis.",
    "examInsight": "Parallel equivalent is ALWAYS smaller than the smallest individual resistor: R_p < min(R_i). E.g., 1 Ohm in parallel with 1000 Ohm is slightly less than 1 Ohm.",
    "relatedIds": [
      "mod10-two-resistors-parallel",
      "mod10-current-divider"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod10-two-resistors-parallel",
    "name": "Two Resistors in Parallel: Product over Sum",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "combinations",
    "type": "equation",
    "latex": "R_p = \\frac{R_1 R_2}{R_1 + R_2}",
    "description": "Standard shortcut formula for two parallel resistors, avoiding reciprocal additions.",
    "variables": [
      {
        "symbol": "R_p",
        "meaning": "Equivalent parallel resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_1, R_2",
        "meaning": "Two parallel resistors",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Exactly two resistors connected in parallel"
    ],
    "signConvention": "Positive resistance.",
    "whenToUse": "Speed shortcut in IISER IAT circuit reduction problems.",
    "examInsight": "If R1 = R2 = R, then R_p = R / 2. If R1 = 2 Ohm, R2 = 3 Ohm, R_p = (2*3)/(2+3) = 6/5 = 1.2 Ohm.",
    "relatedIds": [
      "mod10-resistors-parallel",
      "mod10-current-divider"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod10-current-divider",
    "name": "Two-Branch Current Divider Rule",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "combinations",
    "type": "theorem",
    "latex": "I_1 = I_{\\text{total}} \\left(\\frac{R_2}{R_1 + R_2}\\right), \\qquad I_2 = I_{\\text{total}} \\left(\\frac{R_1}{R_1 + R_2}\\right)",
    "description": "Calculates branch currents in a two-resistor parallel network from total entering current.",
    "variables": [
      {
        "symbol": "I_1, I_2",
        "meaning": "Currents through branches 1 and 2",
        "unit": "A"
      },
      {
        "symbol": "I_{total}",
        "meaning": "Total current entering parallel junction",
        "unit": "A"
      },
      {
        "symbol": "R_1, R_2",
        "meaning": "Branch resistances",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Exactly two parallel branches",
      "No intermediate taps"
    ],
    "signConvention": "I_1 + I_2 = I_total. Current divides INVERSELY with resistance.",
    "whenToUse": "Ammeter shunt calculations and finding branch currents without solving node voltages.",
    "examInsight": "WATCH OUT: In current division, the numerator has the OPPOSITE resistor! Current through R1 uses R2 in the numerator: I_1 = I_tot * [R2 / (R1 + R2)]. Smaller resistor gets larger current.",
    "relatedIds": [
      "mod10-voltage-divider",
      "mod10-two-resistors-parallel"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod10-identical-resistors",
    "name": "N Identical Resistors Combinations",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "combinations",
    "type": "equation",
    "latex": "R_{\\text{series}} = N R, \\qquad R_{\\text{parallel}} = \\frac{R}{N} \\implies \\frac{R_{\\text{series}}}{R_{\\text{parallel}}} = N^2",
    "description": "Equivalent resistances when N identical resistors each of resistance R are grouped in series vs parallel.",
    "variables": [
      {
        "symbol": "N",
        "meaning": "Number of identical resistors",
        "unit": "integer"
      },
      {
        "symbol": "R",
        "meaning": "Resistance of each unit",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "All N resistors are strictly identical in resistance value"
    ],
    "signConvention": "Positive.",
    "whenToUse": "Wire cut into N equal pieces and reconnected in parallel.",
    "examInsight": "Classic IAT problem: A wire of resistance R is cut into N equal parts, each of resistance R/N. When connected in parallel, equivalent is (R/N)/N = R / N^2. The ratio R_series / R_parallel is ALWAYS N^2.",
    "relatedIds": [
      "mod10-resistors-series",
      "mod10-resistors-parallel"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod10-cells-series-aligned",
    "name": "Cells in Series: Aligned Polarity",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "cell-combinations",
    "type": "core",
    "latex": "\\mathcal{E}_{\\text{eq}} = \\sum_{i=1}^n \\mathcal{E}_i = \\mathcal{E}_1 + \\mathcal{E}_2 + \\cdots + \\mathcal{E}_n, \\qquad r_{\\text{eq}} = \\sum_{i=1}^n r_i = r_1 + r_2 + \\cdots + r_n",
    "description": "When cells are connected in series such that negative terminal of each connects to positive terminal of next, their EMFs assist each other and internal resistances add in series.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_{\\text{eq}}",
        "meaning": "Net equivalent EMF",
        "unit": "V"
      },
      {
        "symbol": "r_{eq}",
        "meaning": "Net equivalent internal resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\mathcal{E}_i, r_i",
        "meaning": "Individual cell EMF and internal resistance",
        "unit": "\\text{V and } \\Omega"
      }
    ],
    "validity": [
      "Aligned polarity series aiding"
    ],
    "signConvention": "EMFs sum additively.",
    "whenToUse": "Flashlights, multi-cell battery packs requiring high voltage.",
    "examInsight": "For N identical cells in series: E_eq = N*E and r_eq = N*r. Current through load R is I = N*E / (R + N*r).",
    "relatedIds": [
      "mod10-cells-series-opposing",
      "mod10-identical-cells-series"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod10-cells-series-opposing",
    "name": "Cells in Series: Opposing Polarity",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "cell-combinations",
    "type": "theorem",
    "latex": "\\mathcal{E}_{\\text{eq}} = |\\mathcal{E}_1 - \\mathcal{E}_2|, \\qquad r_{\\text{eq}} = r_1 + r_2 \\quad (\\text{Internal resistances ALWAYS add!})",
    "description": "When two cells are connected in series with opposing polarities (positive terminal connected to positive, or negative to negative), net EMF is the difference of their EMFs, but internal resistances STILL ADD.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_{\\text{eq}}",
        "meaning": "Net equivalent EMF",
        "unit": "V"
      },
      {
        "symbol": "r_{eq}",
        "meaning": "Equivalent internal resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Opposing polarity series connection"
    ],
    "signConvention": "Net current is driven by the cell with LARGER EMF: flows OUT of its positive terminal.",
    "whenToUse": "Accidentally reversed cells in battery packs, or charging one battery from another.",
    "examInsight": "CRITICAL EXAM TRAP: If m cells out of N identical cells are connected in reverse: E_eq = (N - 2m)*E, but r_eq is STILL N*r! Internal resistances NEVER subtract because both oppose current flow.",
    "relatedIds": [
      "mod10-cells-series-aligned",
      "mod9-charging-terminal-voltage"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod10-identical-cells-series",
    "name": "N Identical Cells in Series with Load",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "cell-combinations",
    "type": "equation",
    "latex": "I = \\frac{N \\mathcal{E}}{R + N r}",
    "description": "Current delivered to external load R by N identical aligned cells each of EMF E and internal resistance r.",
    "variables": [
      {
        "symbol": "I",
        "meaning": "Circuit current",
        "unit": "A"
      },
      {
        "symbol": "N",
        "meaning": "Number of series cells",
        "unit": "integer"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "EMF of single cell",
        "unit": "V"
      },
      {
        "symbol": "r",
        "meaning": "Internal resistance of single cell",
        "unit": "\\Omega"
      },
      {
        "symbol": "R",
        "meaning": "External load resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "N identical cells in series"
    ],
    "signConvention": "Forward current.",
    "whenToUse": "Determining whether series grouping is advantageous.",
    "examInsight": "Series grouping is advantageous ONLY if external load is much larger than internal resistance (R >> Nr), yielding I approx N*(E/R). If R << Nr, I approx E/r (same as a single cell!).",
    "relatedIds": [
      "mod10-identical-cells-parallel",
      "mod10-cells-series-aligned"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod10-identical-cells-parallel",
    "name": "m Identical Cells in Parallel with Load",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "cell-combinations",
    "type": "core",
    "latex": "\\mathcal{E}_{\\text{eq}} = \\mathcal{E}, \\qquad r_{\\text{eq}} = \\frac{r}{m} \\implies I = \\frac{\\mathcal{E}}{R + \\frac{r}{m}} = \\frac{m \\mathcal{E}}{m R + r}",
    "description": "When m identical cells of EMF E and internal resistance r are connected in parallel with matching polarities, the equivalent EMF remains E, while equivalent internal resistance drops to r/m.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_{\\text{eq}}",
        "meaning": "Equivalent EMF = E (unchanged)",
        "unit": "V"
      },
      {
        "symbol": "r_{eq}",
        "meaning": "Equivalent internal resistance = r/m",
        "unit": "\\Omega"
      },
      {
        "symbol": "m",
        "meaning": "Number of parallel cells",
        "unit": "integer"
      },
      {
        "symbol": "I",
        "meaning": "Total current delivered to load R",
        "unit": "A"
      }
    ],
    "validity": [
      "All m cells are identical and connected with matching polarities (+ to +, - to -)"
    ],
    "signConvention": "Each cell supplies 1/m of the total current: I_cell = I / m.",
    "whenToUse": "High-current applications with very small external load resistance (R << r).",
    "examInsight": "Parallel grouping is advantageous ONLY when external load is much smaller than internal resistance (R << r/m), yielding I approx m*(E/r). If R >> r, I approx E/R (no benefit over a single cell).",
    "relatedIds": [
      "mod10-identical-cells-series",
      "mod10-mixed-grouping-cells"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod10-mixed-grouping-cells",
    "name": "Mixed Grouping of Cells: Maximum Current Condition",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "cell-combinations",
    "type": "theorem",
    "latex": "I = \\frac{n \\mathcal{E}}{R + \\frac{n r}{m}} \\implies I \\text{ is MAXIMUM when } \\boxed{R = \\frac{n r}{m}} = r_{\\text{eq}} \\implies I_{\\max} = \\frac{n \\mathcal{E}}{2 R} = \\frac{m \\mathcal{E}}{2 r}",
    "description": "Network of N = n * m total identical cells arranged in m parallel rows with n cells in series in each row. Current to load R is maximized when external resistance equals total internal resistance of the battery array.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Number of cells in series per row",
        "unit": "integer"
      },
      {
        "symbol": "m",
        "meaning": "Number of parallel rows",
        "unit": "integer"
      },
      {
        "symbol": "N",
        "meaning": "Total cells = n * m",
        "unit": "integer"
      },
      {
        "symbol": "R",
        "meaning": "External load resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "r",
        "meaning": "Internal resistance of each cell",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "All cells identical",
      "m identical rows of n series cells"
    ],
    "signConvention": "Symmetric current distribution.",
    "whenToUse": "Finding the optimal number of series cells n and parallel rows m to deliver maximum current to load R from N available cells.",
    "examInsight": "Condition for maximum current: R = n*r / m. Since N = n*m, you can solve for optimal n = sqrt(N * R / r) and m = sqrt(N * r / R).",
    "relatedIds": [
      "mod10-identical-cells-series",
      "mod10-identical-cells-parallel",
      "mod9-max-power-transfer"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod10-unequal-cells-parallel",
    "name": "Unequal Cells in Parallel (Millman's Theorem)",
    "module": "Cells and Resistors in Series and Parallel",
    "moduleId": 10,
    "category": "cell-combinations",
    "type": "core",
    "latex": "\\mathcal{E}_{\\text{eq}} = \\frac{\\sum \\frac{\\mathcal{E}_i}{r_i}}{\\sum \\frac{1}{r_i}} = \\frac{\\frac{\\mathcal{E}_1}{r_1} + \\frac{\\mathcal{E}_2}{r_2}}{\\frac{1}{r_1} + \\frac{1}{r_2}} = \\frac{\\mathcal{E}_1 r_2 + \\mathcal{E}_2 r_1}{r_1 + r_2}, \\qquad r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2}",
    "description": "Equivalent Thevenin EMF and internal resistance of two arbitrary parallel cells with different EMFs and internal resistances.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_{\\text{eq}}",
        "meaning": "Equivalent open-circuit EMF",
        "unit": "V"
      },
      {
        "symbol": "r_{eq}",
        "meaning": "Equivalent internal resistance (parallel combination of r1 and r2)",
        "unit": "\\Omega"
      },
      {
        "symbol": "\\mathcal{E}_1, \\mathcal{E}_2",
        "meaning": "EMFs of the two cells",
        "unit": "V"
      },
      {
        "symbol": "r_1, r_2",
        "meaning": "Internal resistances of the two cells",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Two real cells connected in parallel with positive terminals tied together"
    ],
    "signConvention": "If polarities oppose, replace E2 with -E2 in the numerator.",
    "whenToUse": "Classic IISER IAT problem: two different batteries connected in parallel driving a load.",
    "examInsight": "Notice E_eq is a WEIGHTED AVERAGE of E1 and E2, weighted by conductances 1/r. Therefore, E_eq ALWAYS lies between E1 and E2: min(E1, E2) < E_eq < max(E1, E2).",
    "relatedIds": [
      "mod10-identical-cells-parallel",
      "mod11-loop-rule-kvl"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod11-junction-rule-kcl",
    "name": "Kirchhoff's Junction Rule (Current Law - KCL)",
    "module": "Kirchhoff's Rules",
    "moduleId": 11,
    "category": "kirchhoff-rules",
    "type": "core",
    "latex": "\\sum I_{\\text{in}} = \\sum I_{\\text{out}} \\iff \\sum_{k=1}^N I_k = 0",
    "description": "At any circuit junction (node), the algebraic sum of electric currents entering and leaving the junction is identically zero.",
    "variables": [
      {
        "symbol": "I_{in}",
        "meaning": "Currents directed into the node",
        "unit": "A"
      },
      {
        "symbol": "I_{out}",
        "meaning": "Currents directed away from the node",
        "unit": "A"
      },
      {
        "symbol": "I_k",
        "meaning": "Signed branch currents",
        "unit": "A"
      }
    ],
    "validity": [
      "Steady state or lumped DC circuits where charge cannot accumulate at nodes"
    ],
    "signConvention": "Currents entering are positive (+), currents leaving are negative (-).",
    "whenToUse": "At any branch junction with 3 or more connecting wires.",
    "examInsight": "KCL is the direct consequence of the LAW OF CONSERVATION OF CHARGE. In steady state, dQ_node / dt = 0, so charge cannot pile up at an infinitesimal point.",
    "relatedIds": [
      "mod11-kcl-charge-conservation",
      "mod11-loop-rule-kvl"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod11-kcl-charge-conservation",
    "name": "KCL Physical Origin: Charge Conservation",
    "module": "Kirchhoff's Rules",
    "moduleId": 11,
    "category": "kirchhoff-rules",
    "type": "conservation",
    "latex": "\\nabla \\cdot \\vec{J} = -\\frac{\\partial \\rho_{\\text{charge}}}{\\partial t} = 0 \\quad (\\text{Steady state continuity equation})",
    "description": "Microscopic justification of KCL derived from the continuity equation for electric charge: under steady currents, charge density cannot change over time, forcing divergence of J to vanish.",
    "variables": [
      {
        "symbol": "\\vec{J}",
        "meaning": "Current density vector",
        "unit": "\\text{A/m}^2"
      },
      {
        "symbol": "\\rho_{\\text{charge}}",
        "meaning": "Local charge density",
        "unit": "\\text{C/m}^3"
      }
    ],
    "validity": [
      "Quasi-static steady currents without high-frequency displacement currents"
    ],
    "signConvention": "Continuity equation in differential form.",
    "whenToUse": "Conceptual questions asking which fundamental conservation law underlies Kirchhoff's Junction Rule.",
    "examInsight": "ALWAYS REMEMBER: Junction Rule = Conservation of Charge. Loop Rule = Conservation of Energy. IISER IAT tests this exact pairing frequently.",
    "relatedIds": [
      "mod11-junction-rule-kcl",
      "mod11-kvl-energy-conservation"
    ],
    "dimensions": "[I \\cdot L^{-3}]",
    "isHighYield": true
  },
  {
    "id": "mod11-loop-rule-kvl",
    "name": "Kirchhoff's Loop Rule (Voltage Law - KVL)",
    "module": "Kirchhoff's Rules",
    "moduleId": 11,
    "category": "kirchhoff-rules",
    "type": "core",
    "latex": "\\sum_{\\text{closed loop}} \\Delta V = 0 \\iff \\sum \\mathcal{E} = \\sum I R",
    "description": "The algebraic sum of changes in potential encountered in traversing completely around any closed loop in a circuit network is identically zero.",
    "variables": [
      {
        "symbol": "\\Delta V",
        "meaning": "Potential change across each element in the loop",
        "unit": "V"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "EMF of batteries encountered",
        "unit": "V"
      },
      {
        "symbol": "I R",
        "meaning": "Resistive potential drops",
        "unit": "V"
      }
    ],
    "validity": [
      "Conservative electrostatic potential fields (no time-varying magnetic flux through the loop)"
    ],
    "signConvention": "Consistent loop traversal direction (either clockwise or counter-clockwise).",
    "whenToUse": "Multi-loop circuits with multiple batteries and interconnected resistors.",
    "examInsight": "KVL is the direct consequence of the LAW OF CONSERVATION OF ENERGY. When a unit test charge completes a closed path and returns to its starting point, its net electrostatic potential energy change is zero: Delta U = q * oint E . dr = 0.",
    "relatedIds": [
      "mod11-kvl-energy-conservation",
      "mod11-resistor-sign-along",
      "mod11-emf-sign-neg-to-pos"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod11-kvl-energy-conservation",
    "name": "KVL Physical Origin: Energy Conservation",
    "module": "Kirchhoff's Rules",
    "moduleId": 11,
    "category": "kirchhoff-rules",
    "type": "conservation",
    "latex": "\\oint_{\\text{closed path}} \\vec{E} \\cdot d\\vec{r} = 0 \\iff \\nabla \\times \\vec{E} = 0 \\quad (\\text{Electrostatic conservative field})",
    "description": "Microscopic basis of KVL: because electrostatic fields are conservative (curl E = 0), the line integral of electric field around any closed loop vanishes, meaning zero net work is done on a charge circling the loop.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electrostatic field vector",
        "unit": "V/m"
      },
      {
        "symbol": "d\\vec{r}",
        "meaning": "Differential path displacement",
        "unit": "m"
      }
    ],
    "validity": [
      "DC circuits without time-varying magnetic fields (dB/dt = 0)"
    ],
    "signConvention": "Zero closed line integral.",
    "whenToUse": "Connecting circuit voltage laws to Faraday's law and Maxwell's equations.",
    "examInsight": "In the presence of time-varying magnetic flux, Faraday's law applies: oint E . dr = -dPhi_B / dt != 0. Thus KVL is an electrostatic approximation valid for lumped DC circuits.",
    "relatedIds": [
      "mod11-loop-rule-kvl",
      "mod11-kcl-charge-conservation"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod11-resistor-sign-along",
    "name": "Resistor Sign Convention: Along Current",
    "module": "Kirchhoff's Rules",
    "moduleId": 11,
    "category": "sign-conventions",
    "type": "rule",
    "latex": "\\text{Traversing resistor } R \\text{ in the direction of current } I \\implies \\Delta V = - I R \\quad (\\text{Potential Drop})",
    "description": "When moving across a resistor in the same direction as the assumed or actual current, electric potential decreases.",
    "variables": [
      {
        "symbol": "\\Delta V",
        "meaning": "Change in potential",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Branch current",
        "unit": "A"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Passive ohmic resistor"
    ],
    "signConvention": "Negative sign (-IR).",
    "whenToUse": "Writing loop equations while traversing along current arrows.",
    "examInsight": "Current flows downhill from high potential to low potential across a passive resistor. Walking with the current means you are going downhill: Delta V = -IR.",
    "relatedIds": [
      "mod11-resistor-sign-opposite",
      "mod11-loop-rule-kvl"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod11-resistor-sign-opposite",
    "name": "Resistor Sign Convention: Opposite Current",
    "module": "Kirchhoff's Rules",
    "moduleId": 11,
    "category": "sign-conventions",
    "type": "rule",
    "latex": "\\text{Traversing resistor } R \\text{ opposite to the direction of current } I \\implies \\Delta V = + I R \\quad (\\text{Potential Rise})",
    "description": "When moving across a resistor in the direction opposite to the assumed branch current, electric potential increases.",
    "variables": [
      {
        "symbol": "\\Delta V",
        "meaning": "Change in potential",
        "unit": "V"
      },
      {
        "symbol": "I",
        "meaning": "Branch current",
        "unit": "A"
      },
      {
        "symbol": "R",
        "meaning": "Resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Passive ohmic resistor"
    ],
    "signConvention": "Positive sign (+IR).",
    "whenToUse": "Writing loop equations while traversing against current arrows.",
    "examInsight": "Walking against current means climbing uphill from low to high potential: Delta V = +IR.",
    "relatedIds": [
      "mod11-resistor-sign-along",
      "mod11-loop-rule-kvl"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod11-emf-sign-neg-to-pos",
    "name": "EMF Sign Convention: Negative to Positive Terminal",
    "module": "Kirchhoff's Rules",
    "moduleId": 11,
    "category": "sign-conventions",
    "type": "rule",
    "latex": "\\text{Traversing cell from } (-) \\text{ to } (+) \\text{ terminal} \\implies \\Delta V = + \\mathcal{E} \\quad (\\text{Potential Rise})",
    "description": "When traversing an ideal EMF source from its short/negative plate to its long/positive plate, potential increases by E, regardless of the direction of current flow.",
    "variables": [
      {
        "symbol": "\\Delta V",
        "meaning": "Potential change",
        "unit": "V"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Cell EMF",
        "unit": "V"
      }
    ],
    "validity": [
      "Ideal battery or source portion of real cell"
    ],
    "signConvention": "Positive sign (+E) when moving from (-) to (+).",
    "whenToUse": "Loop traversal encountering a battery.",
    "examInsight": "Battery EMF sign depends ONLY on traversal direction across plates, NOT on current direction! Moving (-) to (+) is ALWAYS +E.",
    "relatedIds": [
      "mod11-emf-sign-pos-to-neg",
      "mod11-loop-rule-kvl"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod11-emf-sign-pos-to-neg",
    "name": "EMF Sign Convention: Positive to Negative Terminal",
    "module": "Kirchhoff's Rules",
    "moduleId": 11,
    "category": "sign-conventions",
    "type": "rule",
    "latex": "\\text{Traversing cell from } (+) \\text{ to } (-) \\text{ terminal} \\implies \\Delta V = - \\mathcal{E} \\quad (\\text{Potential Drop})",
    "description": "When traversing an ideal EMF source from its long/positive plate to its short/negative plate, potential decreases by E.",
    "variables": [
      {
        "symbol": "\\Delta V",
        "meaning": "Potential change",
        "unit": "V"
      },
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Cell EMF",
        "unit": "V"
      }
    ],
    "validity": [
      "Ideal EMF source"
    ],
    "signConvention": "Negative sign (-E) when moving from (+) to (-).",
    "whenToUse": "Loop traversal entering positive plate and exiting negative plate.",
    "examInsight": "Moving (+) to (-) drops potential by E: Delta V = -E.",
    "relatedIds": [
      "mod11-emf-sign-neg-to-pos",
      "mod11-loop-rule-kvl"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod11-mesh-current-method",
    "name": "Shared Resistor Mesh Current Formulation",
    "module": "Kirchhoff's Rules",
    "moduleId": 11,
    "category": "mesh-analysis",
    "type": "equation",
    "latex": "I_{\\text{shared}} = I_1 - I_2 \\implies \\Delta V_{\\text{shared}} = -(I_1 - I_2) R_{\\text{shared}}",
    "description": "When using mesh/loop currents, the net current through a branch shared by two adjacent meshes is the algebraic signed difference of the two circulating mesh currents.",
    "variables": [
      {
        "symbol": "I_{shared}",
        "meaning": "Net current through shared resistor",
        "unit": "A"
      },
      {
        "symbol": "I_1, I_2",
        "meaning": "Loop currents in meshes 1 and 2",
        "unit": "A"
      },
      {
        "symbol": "R_{shared}",
        "meaning": "Resistance of the shared branch",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Planar multi-mesh circuit network"
    ],
    "signConvention": "Direction corresponds to loop 1 when writing KVL for loop 1.",
    "whenToUse": "Two-loop and three-loop circuit analysis using mesh currents.",
    "examInsight": "In Loop 1 with clockwise current I_1, and adjacent Loop 2 with clockwise current I_2, the shared vertical resistor experiences downwards current I_1 - I_2.",
    "relatedIds": [
      "mod11-loop-rule-kvl",
      "mod11-negative-current-meaning"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod11-negative-current-meaning",
    "name": "Interpretation of Solved Negative Current",
    "module": "Kirchhoff's Rules",
    "moduleId": 11,
    "category": "sign-conventions",
    "type": "rule",
    "latex": "I_{\\text{solved}} < 0 \\iff \\text{Actual physical current flows OPPOSITE to the initially assumed arrow}",
    "description": "If solving simultaneous Kirchhoff circuit equations yields a negative numerical value for a branch current, the magnitude is fully correct, but the actual physical current flows opposite to the assumed reference arrow.",
    "variables": [
      {
        "symbol": "I_{solved}",
        "meaning": "Calculated signed branch current",
        "unit": "A"
      }
    ],
    "validity": [
      "Linear circuit equation systems"
    ],
    "signConvention": "Negative sign indicates 180-degree reversal of directional reference.",
    "whenToUse": "Interpreting negative algebraic outputs from circuit linear equations.",
    "examInsight": "DO NOT panic or restart your calculation if a current turns out negative! A negative result simply means the actual current flows in the opposite direction. Keep the sign consistent when substituting into other equations.",
    "relatedIds": [
      "mod11-junction-rule-kcl",
      "mod11-loop-rule-kvl"
    ],
    "dimensions": "Interpretation rule",
    "isHighYield": true
  },
  {
    "id": "mod11-independent-equations",
    "name": "Count of Independent Kirchhoff Equations",
    "module": "Kirchhoff's Rules",
    "moduleId": 11,
    "category": "circuit-topology",
    "type": "theorem",
    "latex": "N_{\\text{loops}} = B - N_{\\text{nodes}} + 1, \\qquad N_{\\text{junctions}} = N_{\\text{nodes}} - 1",
    "description": "Graph theory theorem specifying the exact number of linearly independent loop equations and junction equations required to solve a planar circuit with B branches and N nodes.",
    "variables": [
      {
        "symbol": "B",
        "meaning": "Number of branches in the circuit",
        "unit": "integer"
      },
      {
        "symbol": "N_{nodes}",
        "meaning": "Number of electrical nodes/junctions",
        "unit": "integer"
      },
      {
        "symbol": "N_{loops}",
        "meaning": "Number of independent loop equations",
        "unit": "integer"
      }
    ],
    "validity": [
      "Connected planar circuit graph"
    ],
    "signConvention": "Euler's planar graph formula.",
    "whenToUse": "Determining how many simultaneous equations must be set up to avoid redundancy.",
    "examInsight": "For a bridge circuit with 4 nodes and 6 branches: Independent junctions = 4 - 1 = 3. Independent loops = 6 - 4 + 1 = 3 loops. Total independent equations = 3 + 3 = 6, matching 6 branch currents.",
    "relatedIds": [
      "mod11-loop-rule-kvl",
      "mod12-bridge-topology"
    ],
    "dimensions": "[1] (Topological count)",
    "isHighYield": false
  },
  {
    "id": "mod12-bridge-topology",
    "name": "Wheatstone Bridge Node and Arm Topology",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "wheatstone-bridge",
    "type": "rule",
    "latex": "\\text{Nodes: } A, B, C, D. \\quad \\text{Arms: } AB = R_1, \\, BC = R_2, \\, AD = R_3, \\, DC = R_4. \\quad \\text{Galvo } BD, \\, \\text{Battery } AC",
    "description": "Standardized diamond network topology: four resistance arms R1, R2, R3, R4 forming a closed quadrangle, with a galvanometer connected across opposite midpoints B and D, and battery source connected across endpoints A and C.",
    "variables": [
      {
        "symbol": "R_1, R_2, R_3, R_4",
        "meaning": "Four resistance arms",
        "unit": "\\Omega"
      },
      {
        "symbol": "A, C",
        "meaning": "Battery supply nodes",
        "unit": "nodes"
      },
      {
        "symbol": "B, D",
        "meaning": "Galvanometer detector midpoints",
        "unit": "nodes"
      }
    ],
    "validity": [
      "Diamond 4-arm Wheatstone topology"
    ],
    "signConvention": "Strict labeling standard for all balance equations in this chapter.",
    "whenToUse": "Identifying Wheatstone configurations disguised as square grids or delta networks.",
    "examInsight": "Always check which nodes connect to the battery and which to the galvanometer. If resistors are labeled differently (e.g. P, Q, R, S), map them to arms: P/Q = R/S.",
    "relatedIds": [
      "mod12-balance-condition",
      "mod12-null-deflection"
    ],
    "dimensions": "Topological convention",
    "isHighYield": true
  },
  {
    "id": "mod12-balance-condition",
    "name": "Wheatstone Bridge Balance Condition",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "wheatstone-bridge",
    "type": "core",
    "latex": "\\boxed{\\frac{R_1}{R_2} = \\frac{R_3}{R_4}} \\iff R_1 R_4 = R_2 R_3",
    "description": "The fundamental null balance criterion for a Wheatstone bridge: the ratio of resistances in adjacent arms must be equal, making the cross-products of opposite arms identical.",
    "variables": [
      {
        "symbol": "R_1",
        "meaning": "Resistance in arm AB",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_2",
        "meaning": "Resistance in arm BC",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_3",
        "meaning": "Resistance in arm AD",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_4",
        "meaning": "Resistance in arm DC",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Zero galvanometer current (I_g = 0)",
      "Linear ohmic resistors"
    ],
    "signConvention": "Dimensionless ratio equality.",
    "whenToUse": "Determining if a bridge is balanced, finding unknown resistances, or simplifying resistor networks.",
    "examInsight": "EASIEST MEMORY RULE: Product of OPPOSITE arms must be equal! R_1 * R_4 = R_2 * R_3. This avoids confusion when arms are labeled differently.",
    "relatedIds": [
      "mod12-null-deflection",
      "mod12-unknown-resistance-r4",
      "mod12-balanced-equivalent-resistance"
    ],
    "dimensions": "[1] (Dimensionless ratio)",
    "isHighYield": true
  },
  {
    "id": "mod12-null-deflection",
    "name": "Galvanometer Null Condition & Equipotential Midpoints",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "wheatstone-bridge",
    "type": "theorem",
    "latex": "I_g = 0 \\iff V_B = V_D \\iff V_{AB} = V_{AD} \\text{ and } V_{BC} = V_{DC}",
    "description": "At balance, no current flows through the central galvanometer branch because nodes B and D are at identical electric potentials (equipotential points).",
    "variables": [
      {
        "symbol": "I_g",
        "meaning": "Current through galvanometer branch",
        "unit": "A (= 0)"
      },
      {
        "symbol": "V_B, V_D",
        "meaning": "Potentials at detector nodes B and D",
        "unit": "V"
      }
    ],
    "validity": [
      "Balanced bridge condition"
    ],
    "signConvention": "Potential difference V_B - V_D = 0.",
    "whenToUse": "Physical derivation of the bridge balance formula via voltage division.",
    "examInsight": "Because V_B = V_D, the galvanometer branch draws ZERO current. You can either REMOVE the galvanometer (open-circuit BD) or REPLACE it with a direct short (short-circuit BD); both give the exact same equivalent resistance!",
    "relatedIds": [
      "mod12-balance-condition",
      "mod12-balanced-equivalent-resistance"
    ],
    "dimensions": "[I]",
    "isHighYield": true
  },
  {
    "id": "mod12-unknown-resistance-r4",
    "name": "Determining Unknown Resistance via Balanced Bridge",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "wheatstone-bridge",
    "type": "equation",
    "latex": "R_4 = \\frac{R_2 R_3}{R_1} \\quad \\left(\\text{or } X = R \\frac{R_3}{R_1}\\right)",
    "description": "Calculates the exact value of an unknown resistance R4 in the fourth arm when the other three standard precision resistances are adjusted to achieve null deflection.",
    "variables": [
      {
        "symbol": "R_4",
        "meaning": "Unknown resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_1, R_2, R_3",
        "meaning": "Known standard resistances",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Exact null balance verified (I_g = 0)"
    ],
    "signConvention": "Positive resistance.",
    "whenToUse": "Precision resistance measurement in laboratory bridges.",
    "examInsight": "Wheatstone bridge is a NULL DEFLECTION method. Because zero current flows through the detector at balance, the measurement does NOT depend on galvanometer resistance or battery internal resistance!",
    "relatedIds": [
      "mod12-balance-condition",
      "mod12-meter-bridge-unknown"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod12-balanced-equivalent-resistance",
    "name": "Equivalent Resistance of Balanced Bridge",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "wheatstone-bridge",
    "type": "core",
    "latex": "R_{AC} = \\frac{(R_1 + R_2)(R_3 + R_4)}{(R_1 + R_2) + (R_3 + R_4)}",
    "description": "Total equivalent resistance of a balanced Wheatstone bridge measured between battery terminals A and C: since no current crosses the galvanometer branch BD, the network collapses into two parallel branches (R1+R2) and (R3+R4).",
    "variables": [
      {
        "symbol": "R_{AC}",
        "meaning": "Equivalent resistance between nodes A and C",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_1 + R_2",
        "meaning": "Upper series branch resistance",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_3 + R_4",
        "meaning": "Lower series branch resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Bridge is strictly balanced: R1/R2 = R3/R4"
    ],
    "signConvention": "Positive equivalent resistance.",
    "whenToUse": "Simplifying complex resistor networks that contain a balanced bridge.",
    "examInsight": "If all five resistors (including the galvanometer) are identical and equal to R: R1=R2=R3=R4=R_g=R. Then R_upper = 2R, R_lower = 2R, and R_AC = (2R * 2R)/(2R + 2R) = R! The equivalent resistance is simply R.",
    "relatedIds": [
      "mod12-balance-condition",
      "mod12-null-deflection"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod12-battery-voltage-independence",
    "name": "Independence of Balance on Battery EMF and Rg",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "wheatstone-bridge",
    "type": "rule",
    "latex": "I_g = 0 \\iff \\frac{R_1}{R_2} = \\frac{R_3}{R_4} \\quad (\\text{Completely independent of } \\mathcal{E}, r, \\text{ and } R_g)",
    "description": "The balance condition of a Wheatstone bridge depends purely on the ratio of the four arm resistances. It does not depend on the battery voltage E, internal resistance r, or galvanometer resistance Rg.",
    "variables": [
      {
        "symbol": "\\mathcal{E}",
        "meaning": "Battery EMF",
        "unit": "V"
      },
      {
        "symbol": "R_g",
        "meaning": "Galvanometer coil resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Linear ohmic resistors in the four arms"
    ],
    "signConvention": "Independence invariance.",
    "whenToUse": "Conceptual questions asking what happens to the balance point if the battery is replaced or internal resistance changes.",
    "examInsight": "If the battery voltage drops or weakens, the balance point DOES NOT SHIFT at all! A weak battery only reduces sensitivity (deflection per Ohm of unbalance), but the null position remains identical.",
    "relatedIds": [
      "mod12-balance-condition",
      "mod12-interchanging-source-galvo"
    ],
    "dimensions": "Invariance theorem",
    "isHighYield": true
  },
  {
    "id": "mod12-interchanging-source-galvo",
    "name": "Conjugate Arms Theorem",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "wheatstone-bridge",
    "type": "theorem",
    "latex": "\\text{Interchanging Battery } (AC) \\text{ and Galvanometer } (BD) \\implies \\text{Balance Condition } \\frac{R_1}{R_2} = \\frac{R_3}{R_4} \\text{ remains UNCHANGED}",
    "description": "If the positions of the battery and the galvanometer are interchanged, the bridge balance condition remains completely unaffected. Arms AC and BD are called conjugate arms.",
    "variables": [
      {
        "symbol": "AC",
        "meaning": "Battery branch terminals",
        "unit": "nodes"
      },
      {
        "symbol": "BD",
        "meaning": "Galvanometer branch terminals",
        "unit": "nodes"
      }
    ],
    "validity": [
      "Balanced bridge"
    ],
    "signConvention": "Reciprocity theorem in linear electrical networks.",
    "whenToUse": "Common conceptual question: 'What happens to the galvanometer deflection if the battery and galvanometer are interchanged in a balanced bridge?'",
    "examInsight": "ANSWER: The galvanometer STILL shows ZERO deflection! The bridge remains perfectly balanced because R1/R3 = R2/R4 is mathematically identical to R1/R2 = R3/R4.",
    "relatedIds": [
      "mod12-balance-condition",
      "mod12-battery-voltage-independence"
    ],
    "dimensions": "Network reciprocity theorem",
    "isHighYield": true
  },
  {
    "id": "mod12-bridge-sensitivity",
    "name": "Maximum Bridge Sensitivity Condition",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "wheatstone-bridge",
    "type": "rule",
    "latex": "\\text{Sensitivity is MAXIMUM when } R_1 \\approx R_2 \\approx R_3 \\approx R_4 \\approx R_g",
    "description": "A Wheatstone bridge exhibits maximum deflection sensitivity to a small unbalance Delta R when all four arm resistances and the galvanometer resistance are of comparable order of magnitude.",
    "variables": [
      {
        "symbol": "R_1, R_2, R_3, R_4",
        "meaning": "Bridge arm resistances",
        "unit": "\\Omega"
      },
      {
        "symbol": "R_g",
        "meaning": "Galvanometer resistance",
        "unit": "\\Omega"
      }
    ],
    "validity": [
      "Optimizing measurement precision"
    ],
    "signConvention": "Sensitivity optimization.",
    "whenToUse": "Designing bridge experiments or choosing ratio arm values.",
    "examInsight": "If one arm is 1 Ohm and another is 100,000 Ohm, the bridge becomes very insensitive to small percentage changes. To get maximum precision in a meter bridge, the balance point should be kept near the center (l approx 50 cm)!",
    "relatedIds": [
      "mod12-balance-condition",
      "mod12-meter-bridge-principle"
    ],
    "dimensions": "Optimization rule",
    "isHighYield": true
  },
  {
    "id": "mod12-meter-bridge-principle",
    "name": "Meter Bridge Working Formula",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "meter-bridge",
    "type": "core",
    "latex": "\\frac{R}{X} = \\frac{R_{\\text{wire}}(l)}{R_{\\text{wire}}(100 - l)} = \\frac{l}{100 - l}",
    "description": "Practical laboratory form of the Wheatstone bridge using a 1-meter (100 cm) uniform resistance wire (usually Manganin or Constantan), where resistance is directly proportional to wire length.",
    "variables": [
      {
        "symbol": "R",
        "meaning": "Known resistance in left gap",
        "unit": "\\Omega"
      },
      {
        "symbol": "X",
        "meaning": "Unknown resistance in right gap",
        "unit": "\\Omega"
      },
      {
        "symbol": "l",
        "meaning": "Balancing length from left end (zero mark)",
        "unit": "cm"
      },
      {
        "symbol": "100 - l",
        "meaning": "Length of right wire segment",
        "unit": "cm"
      }
    ],
    "validity": [
      "Uniform resistance wire of length exactly 100 cm",
      "Negligible end strip resistances"
    ],
    "signConvention": "l is measured strictly from the left end corresponding to resistance R.",
    "whenToUse": "Laboratory determination of unknown resistance or resistivity using a slide-wire meter bridge.",
    "examInsight": "Because wire resistance R_wire = rho * L / A, and rho and A are uniform along the wire, R_wire proportional to length l. Therefore, resistance ratio equals length ratio l / (100 - l).",
    "relatedIds": [
      "mod12-meter-bridge-unknown",
      "mod12-meter-bridge-end-correction"
    ],
    "dimensions": "[1] (Dimensionless ratio)",
    "isHighYield": true
  },
  {
    "id": "mod12-meter-bridge-unknown",
    "name": "Unknown Resistance via Meter Bridge",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "meter-bridge",
    "type": "equation",
    "latex": "X = R \\left( \\frac{100 - l}{l} \\right)",
    "description": "Direct formula to compute the unknown resistance X placed in the right gap of a meter bridge with standard resistance R in the left gap and balance point at l cm from the left.",
    "variables": [
      {
        "symbol": "X",
        "meaning": "Unknown resistance in right gap",
        "unit": "\\Omega"
      },
      {
        "symbol": "R",
        "meaning": "Known standard resistance in left gap",
        "unit": "\\Omega"
      },
      {
        "symbol": "l",
        "meaning": "Balance length from left end",
        "unit": "cm"
      }
    ],
    "validity": [
      "0 < l < 100 cm"
    ],
    "signConvention": "Positive resistance.",
    "whenToUse": "Primary numerical equation for meter bridge experiments.",
    "examInsight": "If balance occurs at l = 40 cm with R = 2 Ohm in left gap: X = 2 * (100 - 40) / 40 = 2 * (60/40) = 3 Ohm. If R and X are interchanged, balance shifts to 100 - 40 = 60 cm.",
    "relatedIds": [
      "mod12-meter-bridge-principle",
      "mod12-balance-condition"
    ],
    "dimensions": "[M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod12-meter-bridge-end-correction",
    "name": "Meter Bridge End Corrections",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "meter-bridge",
    "type": "equation",
    "latex": "\\frac{R}{X} = \\frac{l + \\alpha}{(100 - l) + \\beta}",
    "description": "Corrected meter bridge balance equation accounting for contact resistances and the non-zero resistance of copper terminal strips at the zero and 100-cm endpoints.",
    "variables": [
      {
        "symbol": "\\alpha",
        "meaning": "End correction at left (zero) end in equivalent cm of wire",
        "unit": "cm"
      },
      {
        "symbol": "\\beta",
        "meaning": "End correction at right (100 cm) end in equivalent cm of wire",
        "unit": "cm"
      },
      {
        "symbol": "R, X",
        "meaning": "Left and right gap resistances",
        "unit": "\\Omega"
      },
      {
        "symbol": "l",
        "meaning": "Measured balance length",
        "unit": "cm"
      }
    ],
    "validity": [
      "Precision laboratory measurements with strip resistance corrections"
    ],
    "signConvention": "Corrections add to the measured lengths.",
    "whenToUse": "Advanced IAT experimental physics questions providing end corrections.",
    "examInsight": "End errors are determined by finding balance lengths for two known standard resistors and interchanging them in the gaps. Keeping the balance point near 50 cm minimizes percentage error Delta X / X.",
    "relatedIds": [
      "mod12-meter-bridge-principle",
      "mod12-meter-bridge-unknown"
    ],
    "dimensions": "[1] (Dimensionless ratio)",
    "isHighYield": false
  },
  {
    "id": "mod12-potentiometer-comparison",
    "name": "Potentiometer EMF Comparison (Supporting Application)",
    "module": "Wheatstone Bridge",
    "moduleId": 12,
    "category": "potentiometer",
    "type": "equation",
    "latex": "\\frac{\\mathcal{E}_1}{\\mathcal{E}_2} = \\frac{l_1}{l_2}",
    "description": "Compares electromotive forces of two cells using a slide-wire potentiometer based on the principle that potential drop along a uniform current-carrying wire is directly proportional to its length.",
    "variables": [
      {
        "symbol": "\\mathcal{E}_1, \\mathcal{E}_2",
        "meaning": "EMFs of two test cells",
        "unit": "V"
      },
      {
        "symbol": "l_1, l_2",
        "meaning": "Balancing lengths for cells 1 and 2",
        "unit": "cm or m"
      }
    ],
    "validity": [
      "Driver cell EMF > test cell EMFs",
      "Constant driver current through wire"
    ],
    "signConvention": "Direct proportionality.",
    "whenToUse": "Experimental questions on comparing battery EMFs without drawing current.",
    "examInsight": "Because no current is drawn from either cell at the null point, potentiometer measures TRUE EMFs, completely unaffected by the cells' internal resistances!",
    "relatedIds": [
      "mod9-open-circuit-voltage",
      "mod12-meter-bridge-principle"
    ],
    "dimensions": "[1] (Dimensionless ratio)",
    "isHighYield": true
  }
];

// ── 12 QUICK-REFERENCE TABLES ───────────────────────────────────────────────
export const TABLE_01_CURRENT_CHARGE: Table01_CurrentChargeItem[] = [
  {
    "quantity": "Instantaneous Current",
    "formula": "I = \\frac{dq}{dt}",
    "siUnit": "A (C/s)",
    "dimensions": "[I]",
    "physicalMeaning": "Rate of charge crossing cross-section",
    "notes": "Slope of q-t curve"
  },
  {
    "quantity": "Average Current",
    "formula": "I_{\\text{avg}} = \\frac{\\Delta Q}{\\Delta t}",
    "siUnit": "A",
    "dimensions": "[I]",
    "physicalMeaning": "Net charge over finite duration",
    "notes": "Used when Delta t is finite"
  },
  {
    "quantity": "Steady Charge Transfer",
    "formula": "Q = I \\Delta t",
    "siUnit": "C (coulombs)",
    "dimensions": "[I \\cdot T]",
    "physicalMeaning": "Product of current and elapsed time",
    "notes": "1 Ah = 3600 C"
  },
  {
    "quantity": "Time-Varying Charge",
    "formula": "\\Delta Q = \\int_{t_1}^{t_2} I(t) \\, dt",
    "siUnit": "C",
    "dimensions": "[I \\cdot T]",
    "physicalMeaning": "Area under I-t graph",
    "notes": "Definite integral of current"
  },
  {
    "quantity": "Quantized Electron Count",
    "formula": "N = \\frac{|Q|}{e} = \\frac{|I|\\Delta t}{e}",
    "siUnit": "Dimensionless integer",
    "dimensions": "[1]",
    "physicalMeaning": "Total count of conduction electrons",
    "notes": "1\\text{ A} \\implies 6.242 \\times 10^{18}\\text{ e/s}"
  },
  {
    "quantity": "Electron Flow Rate",
    "formula": "\\dot{N} = \\frac{|I|}{e}",
    "siUnit": "\\text{s}^{-1}",
    "dimensions": "[T^{-1}]",
    "physicalMeaning": "Electrons passing per second",
    "notes": "Particle accelerator beams"
  }
];

export const TABLE_02_CURRENT_DENSITY_DRIFT: Table02_CurrentDensityDriftItem[] = [
  {
    "quantity": "Current Density Magnitude",
    "formula": "J = \\frac{I}{A}",
    "siUnit": "\\text{A/m}^2",
    "dimensions": "[I \\cdot L^{-2}]",
    "significance": "Current per unit normal area",
    "keyCondition": "Uniform cross-section"
  },
  {
    "quantity": "Current Density Vector",
    "formula": "\\vec{J} = -n_e e \\vec{v}_d = \\sigma \\vec{E}",
    "siUnit": "\\text{A/m}^2",
    "dimensions": "[I \\cdot L^{-2}]",
    "significance": "Microscopic vector flux field",
    "keyCondition": "Collinear with electric field in isotropic metals"
  },
  {
    "quantity": "Total Current Flux",
    "formula": "I = \\iint_S \\vec{J} \\cdot d\\vec{A}",
    "siUnit": "A",
    "dimensions": "[I]",
    "significance": "Macroscopic surface flux integral",
    "keyCondition": "Scalar result from dot product"
  },
  {
    "quantity": "Current-Drift Relation",
    "formula": "I = n_e e A v_d",
    "siUnit": "A",
    "dimensions": "[I]",
    "significance": "Foundational microscopic transport link",
    "keyCondition": "Uniform wire and carrier density"
  },
  {
    "quantity": "Drift Velocity Vector",
    "formula": "\\vec{v}_d = -\\frac{e\\tau}{m_e}\\vec{E} = -\\mu_e \\vec{E}",
    "siUnit": "m/s",
    "dimensions": "[L \\cdot T^{-1}]",
    "significance": "Average directional electron velocity",
    "keyCondition": "\\vec{v}_d \\text{ is opposite to } \\vec{E}"
  },
  {
    "quantity": "Drift Speed Magnitude",
    "formula": "v_d = \\frac{e\\tau E}{m_e} = \\frac{I}{n_e e A}",
    "siUnit": "m/s",
    "dimensions": "[L \\cdot T^{-1}]",
    "significance": "Speed scale of electron drift (~0.1 mm/s)",
    "keyCondition": "v_d \\ll v_{\\text{thermal}} \\sim 10^5\\text{ m/s}"
  },
  {
    "quantity": "Electron Mobility",
    "formula": "\\mu_e = \\frac{v_d}{E} = \\frac{e\\tau}{m_e}",
    "siUnit": "\\text{m}^2\\text{V}^{-1}\\text{s}^{-1}",
    "dimensions": "[M^{-1} T^2 I]",
    "significance": "Drift response per unit field",
    "keyCondition": "Always defined positive"
  }
];

export const TABLE_03_RESISTANCE_RESISTIVITY: Table03_ResistanceResistivityItem[] = [
  {
    "property": "Ohm's Law",
    "equation": "V = I R",
    "siUnit": "V",
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "physicalRole": "Linear voltage-current relation",
    "limits": "Constant temperature and strain"
  },
  {
    "property": "Resistance",
    "equation": "R = \\rho \\frac{L}{A} = \\frac{V}{I}",
    "siUnit": "\\Omega",
    "dimensions": "[M L^2 T^{-3} I^{-2}]",
    "physicalRole": "Geometric opposition to charge flow",
    "limits": "Extrinsic geometric property"
  },
  {
    "property": "Conductance",
    "equation": "G = \\frac{1}{R} = \\frac{I}{V}",
    "siUnit": "\\text{S } (\\Omega^{-1})",
    "dimensions": "[M^{-1} L^{-2} T^3 I^2]",
    "physicalRole": "Ease of current transmission",
    "limits": "Sums directly in parallel"
  },
  {
    "property": "Resistivity",
    "equation": "\\rho = \\frac{m_e}{n_e e^2 \\tau} = \\frac{R A}{L}",
    "siUnit": "\\Omega \\cdot \\text{m}",
    "dimensions": "[M L^3 T^{-3} I^{-2}]",
    "physicalRole": "Intrinsic opposition of material",
    "limits": "Intensive material property"
  },
  {
    "property": "Conductivity",
    "equation": "\\sigma = \\frac{1}{\\rho} = \\frac{n_e e^2 \\tau}{m_e} = n_e e \\mu_e",
    "siUnit": "S/m",
    "dimensions": "[M^{-1} L^{-3} T^3 I^2]",
    "physicalRole": "Intrinsic charge-carrying ability",
    "limits": "Independent of dimensions"
  },
  {
    "property": "Electric Field in Wire",
    "equation": "E = \\frac{V}{L} = \\rho J",
    "siUnit": "V/m",
    "dimensions": "[M L T^{-3} I^{-1}]",
    "physicalRole": "Internal field driving conduction",
    "limits": "Uniform wire under DC"
  }
];

export const TABLE_04_OHMIC_NON_OHMIC: Table04_OhmicNonOhmicItem[] = [
  {
    "deviceType": "Ohmic Resistor",
    "viGraph": "Straight line through (0,0)",
    "staticResistance": "R = V/I (constant)",
    "dynamicResistance": "r_d = dV/dI = R",
    "symmetry": "Bilateral (symmetric for +/- V)",
    "physicalCause": "Constant electron mobility and temperature"
  },
  {
    "deviceType": "Filament Lamp",
    "viGraph": "Curves upward (away from I-axis)",
    "staticResistance": "Increases as V increases",
    "dynamicResistance": "r_d > R_static",
    "symmetry": "Bilateral",
    "physicalCause": "Joule heating raises filament T, lowering tau"
  },
  {
    "deviceType": "p-n Junction Diode",
    "viGraph": "Exponential in forward, flat in reverse",
    "staticResistance": "Very low forward, huge reverse",
    "dynamicResistance": "r_d = k_B T / (e I) ~ 26 mV / I",
    "symmetry": "Asymmetric (unilateral)",
    "physicalCause": "Potential barrier modulation across depletion zone"
  },
  {
    "deviceType": "Zener Diode",
    "viGraph": "Sharp breakdown vertical cliff at V_z",
    "staticResistance": "V_z / I",
    "dynamicResistance": "r_d -> 0 in breakdown region",
    "symmetry": "Asymmetric",
    "physicalCause": "Quantum tunneling or avalanche carrier multiplication"
  },
  {
    "deviceType": "Tunnel Diode / GaAs",
    "viGraph": "N-shaped curve with valley",
    "staticResistance": "V / I > 0",
    "dynamicResistance": "r_d = dV/dI < 0 (negative!)",
    "symmetry": "Asymmetric",
    "physicalCause": "Intervalley electron transfer into low-mobility satellite valleys"
  },
  {
    "deviceType": "Electrolyte (Voltameter)",
    "viGraph": "Linear but does not pass through origin",
    "staticResistance": "V / I",
    "dynamicResistance": "r_d = dV/dI",
    "symmetry": "Asymmetric if electrodes differ",
    "physicalCause": "Requires minimum back-EMF to initiate chemical electrolysis"
  }
];

export const TABLE_05_MATERIAL_RESISTIVITY: Table05_MaterialResistivityItem[] = [
  {
    "materialClass": "Pure Conductors (Cu, Ag, Al)",
    "resistivityRange": "10^{-8} \\text{ to } 10^{-7} \\, \\Omega\\cdot\\text{m}",
    "tempCoefficient": "+0.0039 \\text{ to } +0.0045 \\, \\text{K}^{-1}",
    "carrierDensity": "\\sim 10^{28} \\text{ to } 10^{29} \\, \\text{m}^{-3}",
    "primaryApplications": "House wiring, coils, overhead transmission"
  },
  {
    "materialClass": "Resistance Alloys (Nichrome, Manganin)",
    "resistivityRange": "10^{-6} \\, \\Omega\\cdot\\text{m} \\text{ (~50-100x Cu)}",
    "tempCoefficient": "\\sim 10^{-5} \\, \\text{K}^{-1} \\text{ (near zero!)}",
    "carrierDensity": "\\sim 10^{28} \\, \\text{m}^{-3}",
    "primaryApplications": "Resistance boxes, meter bridges, heating elements"
  },
  {
    "materialClass": "Semiconductors (Si, Ge, GaAs)",
    "resistivityRange": "10^{-5} \\text{ to } 10^4 \\, \\Omega\\cdot\\text{m}",
    "tempCoefficient": "-0.07 \\text{ to } -0.04 \\, \\text{K}^{-1} \\text{ (Negative!)}",
    "carrierDensity": "10^{16} \\text{ to } 10^{19} \\, \\text{m}^{-3} \\text{ (exponential in T)}",
    "primaryApplications": "Transistors, solar cells, thermistors, IC chips"
  },
  {
    "materialClass": "Insulators (Glass, Mica, Quartz)",
    "resistivityRange": "10^{11} \\text{ to } 10^{16} \\, \\Omega\\cdot\\text{m}",
    "tempCoefficient": "Negative but negligible effect",
    "carrierDensity": "\\approx 0 \\text{ at room temp}",
    "primaryApplications": "Dielectric substrates, cable jackets, high-voltage standoffs"
  },
  {
    "materialClass": "Superconductors (Nb-Ti, YBCO)",
    "resistivityRange": "\\equiv 0 \\, \\Omega\\cdot\\text{m} \\text{ below } T_c",
    "tempCoefficient": "Discontinuous cliff at T_c",
    "carrierDensity": "Cooper electron pairs",
    "primaryApplications": "MRI magnets, maglev trains, particle accelerators"
  }
];

export const TABLE_06_TEMPERATURE_DEPENDENCE: Table06_TemperatureDependenceItem[] = [
  {
    "parameter": "Resistivity Model",
    "formula": "\\rho(T) = \\rho_0 [1 + \\alpha(T - T_0)]",
    "unit": "\\Omega \\cdot \\text{m}",
    "validityRange": "\\Delta T \\le 100\\text{ K}",
    "behaviorInMetals": "Linear upward trend",
    "behaviorInSemiconductors": "Invalid (exponential decrease)"
  },
  {
    "parameter": "Resistance Model",
    "formula": "R(T) = R_0 [1 + \\alpha(T - T_0)]",
    "unit": "\\Omega",
    "validityRange": "Negligible thermal expansion",
    "behaviorInMetals": "R increases with T",
    "behaviorInSemiconductors": "R decreases with T"
  },
  {
    "parameter": "Temperature Coefficient",
    "formula": "\\alpha = \\frac{R_2 - R_1}{R_0(T_2 - T_1)}",
    "unit": "\\text{K}^{-1} \\text{ or } ^\\circ\\text{C}^{-1}",
    "validityRange": "Must reference to R0",
    "behaviorInMetals": "\\alpha > 0 \\text{ (Positive)}",
    "behaviorInSemiconductors": "\\alpha < 0 \\text{ (Negative)}"
  },
  {
    "parameter": "Microscopic Cause",
    "formula": "\\rho = \\frac{m_e}{n_e e^2 \\tau}",
    "unit": "N/A",
    "validityRange": "Drude framework",
    "behaviorInMetals": "\\tau \\downarrow \\implies \\rho \\uparrow",
    "behaviorInSemiconductors": "n_e \\uparrow\\uparrow \\implies \\rho \\downarrow"
  },
  {
    "parameter": "Low Temperature Limit",
    "formula": "\\rho(T) \\to \\rho_{\\text{residual}} + A T^5",
    "unit": "\\Omega \\cdot \\text{m}",
    "validityRange": "T \\to 0\\text{ K}",
    "behaviorInMetals": "Residual resistivity due to impurities",
    "behaviorInSemiconductors": "Becomes complete insulator"
  }
];

export const TABLE_07_ELECTRICAL_POWER_ENERGY: Table07_ElectricalPowerEnergyItem[] = [
  {
    "concept": "Electric Power (Universal)",
    "formula": "P = V \\cdot I",
    "siUnit": "W (J/s)",
    "dimensions": "[M L^2 T^{-3}]",
    "notes": "Universal for any element"
  },
  {
    "concept": "Resistor Power (Current)",
    "formula": "P_R = I^2 R",
    "siUnit": "W",
    "dimensions": "[M L^2 T^{-3}]",
    "notes": "Used in series circuits (I = const)"
  },
  {
    "concept": "Resistor Power (Voltage)",
    "formula": "P_R = \\frac{V^2}{R}",
    "siUnit": "W",
    "dimensions": "[M L^2 T^{-3}]",
    "notes": "Used in parallel circuits (V = const)"
  },
  {
    "concept": "Joule Heating",
    "formula": "H = I^2 R t",
    "siUnit": "J",
    "dimensions": "[M L^2 T^{-2}]",
    "notes": "1 calorie = 4.184 J"
  },
  {
    "concept": "Kilowatt-Hour",
    "formula": "1\\text{ kWh} = 3.6 \\times 10^6\\text{ J}",
    "siUnit": "J (MJ)",
    "dimensions": "[M L^2 T^{-2}]",
    "notes": "Commercial billing energy unit"
  },
  {
    "concept": "Series Power Scaling",
    "formula": "P_i \\propto R_i",
    "siUnit": "Dimensionless ratio",
    "dimensions": "[1]",
    "notes": "Higher resistance dissipates more power"
  },
  {
    "concept": "Parallel Power Scaling",
    "formula": "P_i \\propto \\frac{1}{R_i}",
    "siUnit": "Dimensionless ratio",
    "dimensions": "[1]",
    "notes": "Lower resistance dissipates more power"
  }
];

export const TABLE_08_CELLS_INTERNAL_RESISTANCE: Table08_CellsInternalResistanceItem[] = [
  {
    "state": "Open Circuit",
    "current": "I = 0",
    "terminalVoltage": "V_t = \\mathcal{E}",
    "internalDrop": "V_int = 0",
    "sourcePower": "P = 0",
    "loadPower": "P_L = 0",
    "efficiency": "Undefined (100% limit)"
  },
  {
    "state": "Normal Discharge",
    "current": "I = \\frac{\\mathcal{E}}{R + r}",
    "terminalVoltage": "V_t = \\mathcal{E} - Ir = \\frac{\\mathcal{E}R}{R+r}",
    "internalDrop": "V_int = Ir",
    "sourcePower": "\\mathcal{E} I",
    "loadPower": "I^2 R",
    "efficiency": "\\eta = \\frac{R}{R + r} = \\frac{V_t}{\\mathcal{E}}"
  },
  {
    "state": "Maximum Power Transfer",
    "current": "I = \\frac{\\mathcal{E}}{2r}",
    "terminalVoltage": "V_t = \\frac{\\mathcal{E}}{2}",
    "internalDrop": "\\frac{\\mathcal{E}}{2}",
    "sourcePower": "\\frac{\\mathcal{E}^2}{2r}",
    "loadPower": "P_{\\max} = \\frac{\\mathcal{E}^2}{4r}",
    "efficiency": "\\eta = 50\\%"
  },
  {
    "state": "Short Circuit",
    "current": "I_{\\text{sc}} = \\frac{\\mathcal{E}}{r}",
    "terminalVoltage": "V_t = 0",
    "internalDrop": "\\mathcal{E}",
    "sourcePower": "\\frac{\\mathcal{E}^2}{r}",
    "loadPower": "P_L = 0 (R = 0)",
    "efficiency": "\\eta = 0\\%"
  },
  {
    "state": "Charging Cell",
    "current": "I \\text{ (forced into + terminal)}",
    "terminalVoltage": "V_t = \\mathcal{E} + Ir",
    "internalDrop": "V_int = Ir",
    "sourcePower": "Absorbs power",
    "loadPower": "N/A",
    "efficiency": "Energy stored vs dissipated"
  }
];

export const TABLE_09_RESISTOR_COMBINATIONS: Table09_ResistorCombinationsItem[] = [
  {
    "configuration": "Series Resistors",
    "equivalentFormula": "R_s = R_1 + R_2 + \\cdots + R_n",
    "currentRule": "Identical through all: I = const",
    "voltageRule": "V_{\\text{tot}} = \\sum V_i",
    "extremeProperty": "R_s > \\max(R_i)"
  },
  {
    "configuration": "Voltage Divider (2 Resistors)",
    "equivalentFormula": "V_1 = V \\frac{R_1}{R_1 + R_2}, \\, V_2 = V \\frac{R_2}{R_1 + R_2}",
    "currentRule": "I = \\frac{V}{R_1 + R_2}",
    "voltageRule": "\\frac{V_1}{V_2} = \\frac{R_1}{R_2}",
    "extremeProperty": "Direct division with R"
  },
  {
    "configuration": "Parallel Resistors",
    "equivalentFormula": "\\frac{1}{R_p} = \\sum \\frac{1}{R_i} \\implies G_p = \\sum G_i",
    "currentRule": "I_{\\text{tot}} = \\sum I_i",
    "voltageRule": "Identical across all: V = const",
    "extremeProperty": "R_p < \\min(R_i)"
  },
  {
    "configuration": "Two Resistors in Parallel",
    "equivalentFormula": "R_p = \\frac{R_1 R_2}{R_1 + R_2}",
    "currentRule": "I_1 + I_2 = I_{\\text{tot}}",
    "voltageRule": "V_1 = V_2 = V",
    "extremeProperty": "Product over sum"
  },
  {
    "configuration": "Current Divider (2 Branches)",
    "equivalentFormula": "I_1 = I \\frac{R_2}{R_1 + R_2}, \\, I_2 = I \\frac{R_1}{R_1 + R_2}",
    "currentRule": "\\frac{I_1}{I_2} = \\frac{R_2}{R_1}",
    "voltageRule": "V = I_1 R_1 = I_2 R_2",
    "extremeProperty": "Inverse division with R"
  },
  {
    "configuration": "N Identical Resistors",
    "equivalentFormula": "R_s = N R, \\quad R_p = \\frac{R}{N}",
    "currentRule": "Series: I; Parallel: I/N",
    "voltageRule": "Series: V/N; Parallel: V",
    "extremeProperty": "\\frac{R_s}{R_p} = N^2"
  }
];

export const TABLE_10_CELL_COMBINATIONS: Table10_CellCombinationsItem[] = [
  {
    "cellArrangement": "N Identical Cells in Series",
    "equivalentEMF": "\\mathcal{E}_{\\text{eq}} = N \\mathcal{E}",
    "equivalentInternalR": "r_{\\text{eq}} = N r",
    "loadCurrent": "I = \\frac{N\\mathcal{E}}{R + Nr}",
    "bestOperatingCondition": "R \\gg Nr \\implies I \\approx N \\frac{\\mathcal{E}}{R}"
  },
  {
    "cellArrangement": "m Identical Cells in Parallel",
    "equivalentEMF": "\\mathcal{E}_{\\text{eq}} = \\mathcal{E}",
    "equivalentInternalR": "r_{\\text{eq}} = \\frac{r}{m}",
    "loadCurrent": "I = \\frac{\\mathcal{E}}{R + r/m}",
    "bestOperatingCondition": "R \\ll \\frac{r}{m} \\implies I \\approx m \\frac{\\mathcal{E}}{r}"
  },
  {
    "cellArrangement": "Mixed Grouping (m rows of n cells)",
    "equivalentEMF": "\\mathcal{E}_{\\text{eq}} = n \\mathcal{E}",
    "equivalentInternalR": "r_{\\text{eq}} = \\frac{nr}{m}",
    "loadCurrent": "I = \\frac{n\\mathcal{E}}{R + \\frac{nr}{m}}",
    "bestOperatingCondition": "R = \\frac{nr}{m} \\implies I_{\\max} = \\frac{n\\mathcal{E}}{2R}"
  },
  {
    "cellArrangement": "Opposing Series Cells",
    "equivalentEMF": "\\mathcal{E}_{\\text{eq}} = |\\mathcal{E}_1 - \\mathcal{E}_2|",
    "equivalentInternalR": "r_{\\text{eq}} = r_1 + r_2",
    "loadCurrent": "I = \\frac{|\\mathcal{E}_1 - \\mathcal{E}_2|}{R + r_1 + r_2}",
    "bestOperatingCondition": "Internal resistances ALWAYS add!"
  },
  {
    "cellArrangement": "Two Unequal Cells in Parallel",
    "equivalentEMF": "\\mathcal{E}_{\\text{eq}} = \\frac{\\mathcal{E}_1 r_2 + \\mathcal{E}_2 r_1}{r_1 + r_2}",
    "equivalentInternalR": "r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2}",
    "loadCurrent": "I = \\frac{\\mathcal{E}_{\\text{eq}}}{R + r_{\\text{eq}}}",
    "bestOperatingCondition": "\\min(\\mathcal{E}_1, \\mathcal{E}_2) < \\mathcal{E}_{\\text{eq}} < \\max(\\mathcal{E}_1, \\mathcal{E}_2)"
  }
];

export const TABLE_11_KIRCHHOFFS_RULES: Table11_KirchhoffsRulesItem[] = [
  {
    "rule": "Junction Rule (KCL)",
    "mathematicalForm": "\\sum I_{\\text{in}} = \\sum I_{\\text{out}} \\iff \\sum I_k = 0",
    "fundamentalLaw": "Conservation of Electric Charge",
    "traversalSign": "Entering: (+); Leaving: (-)",
    "circuitRole": "Applied at junctions (N - 1 independent)"
  },
  {
    "rule": "Loop Rule (KVL)",
    "mathematicalForm": "\\sum_{\\text{closed loop}} \\Delta V = 0",
    "fundamentalLaw": "Conservation of Energy",
    "traversalSign": "Algebraic sum of rises and drops",
    "circuitRole": "Applied around independent meshes (B - N + 1)"
  },
  {
    "rule": "Resistor (Along Current)",
    "mathematicalForm": "\\Delta V = - I R",
    "fundamentalLaw": "Ohmic potential drop",
    "traversalSign": "Negative (-IR)",
    "circuitRole": "Walking in current direction is downhill"
  },
  {
    "rule": "Resistor (Opposite Current)",
    "mathematicalForm": "\\Delta V = + I R",
    "fundamentalLaw": "Ohmic potential rise",
    "traversalSign": "Positive (+IR)",
    "circuitRole": "Walking against current is uphill"
  },
  {
    "rule": "EMF Source ( - to + )",
    "mathematicalForm": "\\Delta V = + \\mathcal{E}",
    "fundamentalLaw": "Chemical work on charge",
    "traversalSign": "Positive (+E)",
    "circuitRole": "Independent of current direction"
  },
  {
    "rule": "EMF Source ( + to - )",
    "mathematicalForm": "\\Delta V = - \\mathcal{E}",
    "fundamentalLaw": "Work absorbed by source",
    "traversalSign": "Negative (-E)",
    "circuitRole": "Independent of current direction"
  },
  {
    "rule": "Negative Current Result",
    "mathematicalForm": "I_{\\text{solved}} < 0",
    "fundamentalLaw": "Algebraic consistency",
    "traversalSign": "Reverse physical flow",
    "circuitRole": "Current flows opposite to assumed arrow"
  }
];

export const TABLE_12_WHEATSTONE_BRIDGE: Table12_WheatstoneBridgeItem[] = [
  {
    "feature": "Wheatstone Balance Criterion",
    "formula": "\\frac{R_1}{R_2} = \\frac{R_3}{R_4} \\iff R_1 R_4 = R_2 R_3",
    "condition": "I_g = 0 \\iff V_B = V_D",
    "practicalRelevance": "Null measurement eliminates detector resistance"
  },
  {
    "feature": "Unknown Resistance R4",
    "formula": "R_4 = \\frac{R_2 R_3}{R_1}",
    "condition": "Standard bridge arms",
    "practicalRelevance": "Precision determination of resistance"
  },
  {
    "feature": "Equivalent Bridge Resistance",
    "formula": "R_{AC} = \\frac{(R_1 + R_2)(R_3 + R_4)}{R_1 + R_2 + R_3 + R_4}",
    "condition": "At exact balance",
    "practicalRelevance": "Galvanometer branch is open/short equivalent"
  },
  {
    "feature": "Meter Bridge Working Formula",
    "formula": "\\frac{R}{X} = \\frac{l}{100 - l} \\implies X = R \\frac{100 - l}{l}",
    "condition": "Uniform 100-cm wire",
    "practicalRelevance": "Slide-wire laboratory resistance measurement"
  },
  {
    "feature": "Meter Bridge End Correction",
    "formula": "\\frac{R}{X} = \\frac{l + \\alpha}{100 - l + \\beta}",
    "condition": "Strip contact resistances alpha, beta",
    "practicalRelevance": "Removes end zero errors in experimental IAT"
  },
  {
    "feature": "Conjugate Arms Theorem",
    "formula": "\\text{Swap Battery } (AC) \\leftrightarrow \\text{Galvo } (BD)",
    "condition": "Balance unchanged",
    "practicalRelevance": "Bridge reciprocity invariant"
  }
];

// ── 45 CRITICAL IISER IAT EXAM INSIGHTS & TRAPS ─────────────────────────────
export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "title": "Conventional Current vs Electron Drift Direction",
    "category": "Direction Conventions",
    "severity": "critical",
    "description": "Conventional current is defined in the direction that positive charges would move. In metallic conductors, mobile conduction electrons carry charge -e and physically drift OPPOSITE to conventional current.",
    "correctRule": "Conventional current I is parallel to internal E; electron drift v_d is anti-parallel to E.",
    "wrongAssumption": "Assuming electrons travel in the direction of conventional current.",
    "trapScenario": "Questions involving magnetic Lorentz force F = q(v x B). You must use the actual physical electron velocity v_d opposite to current."
  },
  {
    "id": "trap-02",
    "title": "Current is a Scalar, Current Density is a Vector",
    "category": "Physical Nature",
    "severity": "critical",
    "description": "Electric current I has a direction along a wire, but does NOT obey the vector triangle or parallelogram law of addition. Currents add purely algebraically at junctions (KCL). Current density J, however, is a true spatial vector field.",
    "correctRule": "I is a scalar (I_tot = I_1 + I_2 regardless of wire angle theta); J is a vector (J = n_e q v_d).",
    "wrongAssumption": "Attempting to use vector components or cos(theta) to add currents at angled wire junctions.",
    "trapScenario": "Two wires meeting at 60 degrees carrying 3 A and 4 A. Net current is 7 A, NOT sqrt(3^2 + 4^2 + 2*3*4*cos(60)) = 6.08 A."
  },
  {
    "id": "trap-03",
    "title": "Electron Drift Speed vs Random Thermal Speed",
    "category": "Microscopic Transport",
    "severity": "high",
    "description": "Under laboratory electric fields (~1 V/m), electron drift speed v_d is ridiculously slow (~0.1 mm/s or 10^-4 m/s). In contrast, the isotropic random thermal speed v_thermal of electrons at room temperature is ~10^5 m/s.",
    "correctRule": "Drift speed v_d ~ 10^-4 m/s; thermal speed v_th ~ 10^5 m/s; electromagnetic signal propagation speed ~ 10^8 m/s.",
    "wrongAssumption": "Believing that electric current travels at the speed of electron drift, or that electrons travel at the speed of light.",
    "trapScenario": "Why a bulb lights up instantly when switched on miles away: the electromagnetic wave travels at ~c, initiating drift everywhere simultaneously."
  },
  {
    "id": "trap-04",
    "title": "Current Conservation in Tapered / Non-Uniform Wires",
    "category": "Continuity & Drift",
    "severity": "critical",
    "description": "When a steady current passes through a wire of non-uniform cross-section, current I remains CONSTANT at all cross-sections (law of conservation of charge). However, current density J, electric field E, and drift speed v_d are all INVERSELY proportional to cross-sectional area A.",
    "correctRule": "I = constant; J proportional to 1/A; v_d proportional to 1/A; E proportional to 1/A.",
    "wrongAssumption": "Thinking current is smaller in narrower sections of wire.",
    "trapScenario": "In a conical wire with radii r1 and r2 carrying steady current I: J1/J2 = (r2/r1)^2 and v_d1 / v_d2 = (r2/r1)^2, but I1 = I2."
  },
  {
    "id": "trap-05",
    "title": "Ohm's Law is NOT a Universal Law of Nature",
    "category": "Ohm's Law",
    "severity": "high",
    "description": "Ohm's law (V = IR) is an empirical constitutive relation for specific materials under constant temperature and strain. It is violated by diodes, transistors, vacuum tubes, discharge tubes, thermistors, and electrolytes.",
    "correctRule": "A material is ohmic only if its V-I graph is a straight line passing through the origin with bilateral symmetry.",
    "wrongAssumption": "Believing every electrical device obeys Ohm's law.",
    "trapScenario": "A semiconductor diode has a resistance at an operating point (R = V/I), but it does NOT obey Ohm's law because V/I varies with applied voltage."
  },
  {
    "id": "trap-06",
    "title": "V-I Graph Slope Depends on Axis Orientation",
    "category": "Graphical Traps",
    "severity": "critical",
    "description": "On a V vs I graph (V on vertical y-axis, I on horizontal x-axis), slope = Delta V / Delta I = R. But on an I vs V graph (I on vertical y-axis, V on horizontal x-axis), slope = Delta I / Delta V = 1/R.",
    "correctRule": "If y = V: Steeper slope -> Greater R. If y = I: Steeper slope -> Smaller R (greater conductance G).",
    "wrongAssumption": "Automatically assuming steeper slope always means greater resistance without reading axis labels.",
    "trapScenario": "Two resistors A and B plotted on an I-V graph where line A has larger angle theta than line B. Line A has SMALLER resistance: R_A < R_B."
  },
  {
    "id": "trap-07",
    "title": "Stretching a Wire: R proportional to L^2 (Constant Volume)",
    "category": "Geometry Scaling",
    "severity": "critical",
    "description": "When a wire is stretched or drawn to a new length, its mass and volume V = A * L remain strictly constant. Therefore, as length L increases, area A must decrease proportionally: A proportional to 1/L. Consequently, R = rho L / A proportional to L^2.",
    "correctRule": "Stretching wire to n times length: R' = n^2 * R. For small percentage strain: Delta R / R approx 2 * (Delta L / L).",
    "wrongAssumption": "Using R proportional to L and stating resistance doubles when length is doubled.",
    "trapScenario": "A wire of resistance 4 Ohm is stretched to twice its length. Final resistance is (2)^2 * 4 = 16 Ohm, NOT 8 Ohm!"
  },
  {
    "id": "trap-08",
    "title": "Stretching a Wire: R proportional to 1/r^4",
    "category": "Geometry Scaling",
    "severity": "critical",
    "description": "When a wire is drawn such that its radius r decreases at constant volume, length L scales as 1/r^2. Since area A scales as r^2, resistance scales as R proportional to L/A proportional to 1/r^4.",
    "correctRule": "Drawing wire so radius becomes r/n: R' = n^4 * R. For small fractional radius change: Delta R / R approx -4 * (Delta r / r).",
    "wrongAssumption": "Assuming R proportional to 1/r^2 when drawing or stretching a wire.",
    "trapScenario": "If a wire is drawn to reduce its radius by 1%, its resistance increases by approximately 4%."
  },
  {
    "id": "trap-09",
    "title": "Microscopic Origin of Temperature Dependence in Metals vs Semiconductors",
    "category": "Temperature Dependence",
    "severity": "critical",
    "description": "In metals, carrier concentration n_e is constant; as T rises, lattice vibrations increase, shortening relaxation time tau, so rho = m / (n e^2 tau) INCREASES (alpha > 0). In semiconductors, thermal energy breaks covalent bonds, causing an EXPONENTIAL increase in n_e that vastly dominates the small decrease in tau, so rho DECREASES (alpha < 0).",
    "correctRule": "Metals: tau dominates -> rho increases with T. Semiconductors: n_e dominates -> rho decreases exponentially with T.",
    "wrongAssumption": "Thinking resistance of all materials increases with temperature.",
    "trapScenario": "Carbon, Silicon, Germanium have negative alpha. Heating a thermistor reduces its resistance."
  },
  {
    "id": "trap-10",
    "title": "Temperature Coefficient Reference Temperature T0",
    "category": "Temperature Dependence",
    "severity": "high",
    "description": "The formula R = R0 [1 + alpha(T - T0)] explicitly requires R0 to be the resistance at the reference temperature T0 (usually 0 deg C). If resistances R1 and R2 are given at two non-zero temperatures T1 and T2, you cannot use R2 = R1 [1 + alpha(T2 - T1)] unless alpha is very small.",
    "correctRule": "R1 = R0(1 + alpha T1) and R2 = R0(1 + alpha T2) -> R2 / R1 = (1 + alpha T2) / (1 + alpha T1).",
    "wrongAssumption": "Writing alpha = (R2 - R1) / [R1 (T2 - T1)] when T1 is not 0 deg C.",
    "trapScenario": "Given R at 27 deg C is 10 Ohm and R at 100 deg C is 12 Ohm, solving via R0 yields exact alpha."
  },
  {
    "id": "trap-11",
    "title": "Standard Resistance Alloys have Near-Zero Alpha",
    "category": "Material Selection",
    "severity": "high",
    "description": "Materials like Manganin and Constantan are chosen for standard resistance coils, meter bridges, and potentiometers because they have high resistivity and an almost negligible temperature coefficient (alpha ~ 10^-5 K^-1).",
    "correctRule": "Standard resistance boxes and bridge wires require high rho and near-zero alpha so temperature variations do not corrupt readings.",
    "wrongAssumption": "Thinking standard resistors are made of copper or pure metals.",
    "trapScenario": "Copper cannot be used for resistance boxes because its resistance changes by ~0.4% per deg C, corrupting calibrated values."
  },
  {
    "id": "trap-12",
    "title": "Universal P = VI vs Ohmic P = I^2 R and V^2 / R",
    "category": "Electric Power",
    "severity": "critical",
    "description": "P = VI is a fundamental thermodynamic energy transfer rate valid for ANY electrical component. P = I^2 R and P = V^2 / R are ONLY valid for purely ohmic resistive components where V = IR.",
    "correctRule": "For a motor with back-EMF e_b and resistance R_a: Total power input is P = V * I, but heat dissipated is only I^2 * R_a, while useful mechanical power is e_b * I.",
    "wrongAssumption": "Using P = V^2 / R for an electric motor or charging battery.",
    "trapScenario": "Electric motor running on 100 V drawing 5 A with winding resistance 2 Ohm. Total power is 100 * 5 = 500 W. Heat loss is 5^2 * 2 = 50 W. Mechanical power is 450 W. V^2/R would give 100^2 / 2 = 5000 W (completely wrong!)."
  },
  {
    "id": "trap-13",
    "title": "Bulb Brightness in Series vs Parallel",
    "category": "Power Division",
    "severity": "critical",
    "description": "Bulb power rating (e.g. 25 W, 100 W at 220 V) defines its filament resistance: R = V_rated^2 / P_rated. Thus, a 25 W bulb has FOUR TIMES the resistance of a 100 W bulb: R_25 = 4 * R_100.",
    "correctRule": "In parallel across 220 V: P proportional to 1/R -> 100 W bulb is brighter. In series: P = I^2 R proportional to R -> 25 W bulb is brighter!",
    "wrongAssumption": "Assuming the 100 W bulb is always brighter regardless of connection.",
    "trapScenario": "Two bulbs (25 W, 220 V) and (100 W, 220 V) connected in series across 220 V: The 25 W bulb glows brightly while the 100 W bulb barely glows at all!"
  },
  {
    "id": "trap-14",
    "title": "Kilowatt-Hour is an Energy Unit, NOT Power",
    "category": "Units & Dimensions",
    "severity": "high",
    "description": "Kilowatt is power (energy/time). Kilowatt-hour is Power x Time = Energy. 1 kWh = 1000 W * 3600 s = 3.6 x 10^6 J.",
    "correctRule": "1 kWh = 3.6 MJ (Energy). Dimensional formula is [M L^2 T^-2].",
    "wrongAssumption": "Treating kWh as a power unit in dimensional analysis.",
    "trapScenario": "Identifying dimensions of electrical bill units."
  },
  {
    "id": "trap-15",
    "title": "EMF is NOT a Force in Newtons",
    "category": "Cells & EMF",
    "severity": "high",
    "description": "Electromotive Force (EMF) is the work done by non-electrostatic (chemical) forces per unit positive charge in moving it across the cell terminals. It has dimensions of Electric Potential (volts = J/C), NOT mechanical force in Newtons.",
    "correctRule": "EMF is energy per unit charge (scalar, Volts). Dimensions: [M L^2 T^-3 I^-1].",
    "wrongAssumption": "Assuming EMF is a vector force measured in Newtons.",
    "trapScenario": "Dimensional matching questions in IISER IAT."
  },
  {
    "id": "trap-16",
    "title": "Terminal Voltage during Discharging: V_t = E - Ir < E",
    "category": "Cells & EMF",
    "severity": "critical",
    "description": "When a cell supplies current I to an external load, current flows internally from negative cathode to positive anode through internal resistance r. The internal potential drop Ir causes terminal voltage V_t to be strictly LESS than EMF.",
    "correctRule": "Discharging: V_t = E - Ir. As load resistance R increases, I decreases, and V_t increases toward E.",
    "wrongAssumption": "Thinking terminal voltage of a discharging battery is a fixed constant equal to its rated EMF.",
    "trapScenario": "Plotting V_t vs I: Slope = -r, Y-intercept = E, X-intercept (short circuit) = E/r."
  },
  {
    "id": "trap-17",
    "title": "Terminal Voltage during Charging: V_t = E + Ir > E",
    "category": "Cells & EMF",
    "severity": "critical",
    "description": "When a rechargeable accumulator is being charged, an external DC charger forces current INTO the positive terminal of the cell. The external applied voltage must overcome both the cell EMF AND the internal IR drop.",
    "correctRule": "Charging: V_t = E + Ir. Terminal voltage EXCEEDS EMF.",
    "wrongAssumption": "Using V_t = E - Ir for a charging cell.",
    "trapScenario": "A 12 V car battery with internal resistance 0.5 Ohm charged at 4 A requires charger terminal voltage V_t = 12 + 4 * 0.5 = 14 V."
  },
  {
    "id": "trap-18",
    "title": "Maximum Power Transfer Theorem: R = r gives 50% Efficiency",
    "category": "Maximum Power Transfer",
    "severity": "critical",
    "description": "A source with internal resistance r delivers maximum power P_max = E^2 / (4r) to an external load when R = r. However, at this matched condition, exactly half the power is wasted as heat inside the cell itself!",
    "correctRule": "At R = r: Power to load is maximum, but efficiency is ONLY eta = 50%. Maximum power does NOT mean maximum efficiency.",
    "wrongAssumption": "Assuming maximum power transfer corresponds to maximum electrical efficiency.",
    "trapScenario": "Power companies operate at R_load >> r_internal to achieve >95% efficiency, completely avoiding the maximum power transfer condition!"
  },
  {
    "id": "trap-19",
    "title": "Cell Internal Resistances ALWAYS Add, Even for Opposing Cells",
    "category": "Cell Combinations",
    "severity": "critical",
    "description": "When two cells are connected in series with opposing polarities (positive connected to positive), their EMFs subtract (E_eq = |E1 - E2|), but their internal resistances ALWAYS ADD (r_eq = r1 + r2).",
    "correctRule": "Opposing series cells: E_eq = |E1 - E2|, but r_eq = r1 + r2. Internal resistances NEVER subtract!",
    "wrongAssumption": "Subtracting internal resistances: r_eq = r1 - r2.",
    "trapScenario": "Out of N identical series cells, if m cells are reversed: Net EMF is (N - 2m)*E, but net internal resistance is STILL N*r."
  },
  {
    "id": "trap-20",
    "title": "Unequal Cells in Parallel: Circulating Currents",
    "category": "Cell Combinations",
    "severity": "critical",
    "description": "When two cells of unequal EMF (E1 != E2) are connected in parallel, the cell with larger EMF drives a continuous internal circulating current through the smaller cell, discharging E1 and charging E2 even when NO external load is connected!",
    "correctRule": "Circulating current at no load: I_circ = |E1 - E2| / (r1 + r2).",
    "wrongAssumption": "Assuming no current flows when the external load switch is open.",
    "trapScenario": "Why parallel connection of fresh and dead batteries rapidly ruins the fresh battery."
  },
  {
    "id": "trap-21",
    "title": "Parallel Resistor Equivalent is Smaller than the Smallest Branch",
    "category": "Resistor Combinations",
    "severity": "high",
    "description": "For any parallel combination of positive resistors, equivalent resistance R_p is strictly less than the smallest individual resistor: R_p < min(R_i).",
    "correctRule": "Adding more resistors in parallel ALWAYS decreases equivalent resistance and increases total drawn current.",
    "wrongAssumption": "Calculating a parallel equivalent that is larger than one of the branch resistors (indicates reciprocal algebra error).",
    "trapScenario": "Quick sanity check: 2 Ohm in parallel with 1000 Ohm MUST be slightly less than 2 Ohm (approx 1.996 Ohm)."
  },
  {
    "id": "trap-22",
    "title": "Current Divider Numerator has the OPPOSITE Resistor",
    "category": "Current Division",
    "severity": "critical",
    "description": "In a two-resistor parallel current divider: Current through R1 is I1 = I_tot * [R2 / (R1 + R2)], and current through R2 is I2 = I_tot * [R1 / (R1 + R2)].",
    "correctRule": "Current divides INVERSELY with resistance: the branch with SMALLER resistance draws LARGER current.",
    "wrongAssumption": "Putting R1 in the numerator for I1: I1 = I_tot * [R1 / (R1 + R2)] (confusing with voltage division).",
    "trapScenario": "5 A entering parallel 2 Ohm and 3 Ohm: Current in 2 Ohm is 5 * 3 / 5 = 3 A. Current in 3 Ohm is 5 * 2 / 5 = 2 A."
  },
  {
    "id": "trap-23",
    "title": "Kirchhoff's Junction Rule (KCL) = Conservation of Charge",
    "category": "Kirchhoff's Rules",
    "severity": "critical",
    "description": "Kirchhoff's Current Law states sum of incoming currents equals sum of outgoing currents. Its physical origin is strictly the fundamental Law of Conservation of Electric Charge under steady state conditions.",
    "correctRule": "KCL represents Conservation of Charge.",
    "wrongAssumption": "Pairing KCL with Conservation of Energy.",
    "trapScenario": "Direct IISER IAT conceptual multiple-choice matching question."
  },
  {
    "id": "trap-24",
    "title": "Kirchhoff's Loop Rule (KVL) = Conservation of Energy",
    "category": "Kirchhoff's Rules",
    "severity": "critical",
    "description": "Kirchhoff's Voltage Law states the sum of potential differences around any closed circuit loop is zero. Its physical origin is strictly the Law of Conservation of Energy in a conservative electrostatic field.",
    "correctRule": "KVL represents Conservation of Energy: oint E . dr = 0.",
    "wrongAssumption": "Pairing KVL with Conservation of Charge or Momentum.",
    "trapScenario": "Direct IISER IAT conceptual multiple-choice matching question."
  },
  {
    "id": "trap-25",
    "title": "Resistor Sign in KVL: Walking with Current vs Walking Against",
    "category": "Kirchhoff Sign Rules",
    "severity": "critical",
    "description": "When traversing a loop in the direction of the assumed current arrow, you are moving downhill from high potential to low potential: Delta V = -IR. When traversing against current arrow, you are moving uphill: Delta V = +IR.",
    "correctRule": "Along current: -IR. Opposite current: +IR.",
    "wrongAssumption": "Always writing -IR regardless of traversal direction.",
    "trapScenario": "Multi-loop circuits where you traverse shared branches against the assumed branch current."
  },
  {
    "id": "trap-26",
    "title": "EMF Sign in KVL is Independent of Current Direction",
    "category": "Kirchhoff Sign Rules",
    "severity": "critical",
    "description": "When traversing an ideal battery in a loop, moving from negative terminal (-) to positive terminal (+) is ALWAYS +E (potential rise), and moving from (+) to (-) is ALWAYS -E (potential drop), REGARDLESS of the direction of current flowing through the branch.",
    "correctRule": "(-) to (+): +E. (+) to (-): -E. Current arrow direction is completely irrelevant to the battery EMF sign.",
    "wrongAssumption": "Changing the sign of battery EMF because current happens to flow backwards through the battery.",
    "trapScenario": "Charging battery circuits where current enters positive plate: traversing (-) to (+) is STILL +E in the loop equation."
  },
  {
    "id": "trap-27",
    "title": "Solved Negative Current is NOT an Error",
    "category": "Kirchhoff's Rules",
    "severity": "high",
    "description": "When solving simultaneous circuit linear equations, a negative value for branch current I simply means the physical current flows opposite to the direction of the arrow you initially guessed.",
    "correctRule": "Magnitude is completely correct; just reverse the arrow for physical flow.",
    "wrongAssumption": "Erasing your work and restarting because a current came out negative.",
    "trapScenario": "Keep the negative sign when substituting into subsequent node equations!"
  },
  {
    "id": "trap-28",
    "title": "Shared Resistor in Mesh Current Analysis",
    "category": "Mesh Analysis",
    "severity": "high",
    "description": "When two adjacent mesh loops share a common branch resistor R_shared, the net current through that resistor is the difference of the two circulating mesh currents: I_shared = I1 - I2.",
    "correctRule": "In Loop 1 equation: Delta V = - (I1 - I2) * R_shared. In Loop 2 equation: Delta V = - (I2 - I1) * R_shared.",
    "wrongAssumption": "Forgetting the coupling from the adjacent mesh current.",
    "trapScenario": "Two-loop bridge or ladder circuits with shared central branches."
  },
  {
    "id": "trap-29",
    "title": "Wheatstone Bridge Balance Condition: Product of OPPOSITE Arms",
    "category": "Wheatstone Bridge",
    "severity": "critical",
    "description": "For a Wheatstone bridge with arms labeled R1, R2, R3, R4, balance condition is R1/R2 = R3/R4, which is equivalent to R1 * R4 = R2 * R3 (product of opposite arms is equal).",
    "correctRule": "Opposite arm product: R_top_left * R_bottom_right = R_bottom_left * R_top_right.",
    "wrongAssumption": "Confusing adjacent and opposite arm ratios when bridge letters are changed to P, Q, R, S.",
    "trapScenario": "Exams frequently permute the resistor letters to trick students who memorized P/Q = R/S without checking arm positions."
  },
  {
    "id": "trap-30",
    "title": "Wheatstone Balance Does NOT Require Equal Resistors",
    "category": "Wheatstone Bridge",
    "severity": "high",
    "description": "A bridge is balanced whenever R1/R2 = R3/R4. The four resistors DO NOT need to be equal! For example, R1 = 10 Ohm, R2 = 20 Ohm, R3 = 100 Ohm, R4 = 200 Ohm is perfectly balanced (ratio = 0.5).",
    "correctRule": "Only the RATIOS must match, not individual magnitudes.",
    "wrongAssumption": "Assuming a bridge is only balanced if all four resistors are identical.",
    "trapScenario": "Recognizing balanced bridges with wildly different resistance values."
  },
  {
    "id": "trap-31",
    "title": "Galvanometer Resistance is Irrelevant ONLY at Exact Balance",
    "category": "Wheatstone Bridge",
    "severity": "critical",
    "description": "At exact balance, galvanometer current is zero (I_g = 0), so galvanometer resistance R_g has zero effect on the balance point or equivalent bridge resistance. However, in an UNBALANCED bridge, R_g directly affects the galvanometer current and cannot be ignored!",
    "correctRule": "Balanced: R_g does not matter. Unbalanced: R_g is a vital part of the circuit mesh equations.",
    "wrongAssumption": "Assuming galvanometer resistance can always be ignored in bridge circuits.",
    "trapScenario": "Calculating deflection current in an unbalanced bridge requires including R_g."
  },
  {
    "id": "trap-32",
    "title": "Removing Galvanometer vs Shorting it in Balanced Bridge",
    "category": "Wheatstone Bridge",
    "severity": "high",
    "description": "At balance, the two detector nodes B and D are at identical potentials (V_B = V_D). Therefore, you can EITHER remove the galvanometer branch completely (open-circuit BD) OR replace it with a zero-resistance wire (short-circuit BD); both reductions give the EXACT same equivalent resistance R_AC.",
    "correctRule": "At balance: Open-circuiting BD and short-circuiting BD yield identical R_eq.",
    "wrongAssumption": "Thinking open and short yield different equivalents on a balanced bridge.",
    "trapScenario": "Proving that R_AC = (R1+R2)(R3+R4)/(R1+R2+R3+R4) equals the parallel combination of (R1||R3) in series with (R2||R4)."
  },
  {
    "id": "trap-33",
    "title": "Conjugate Arms Theorem: Swapping Battery and Galvanometer",
    "category": "Wheatstone Bridge",
    "severity": "high",
    "description": "If the battery (connected between AC) and galvanometer (connected between BD) are interchanged, the bridge balance condition remains completely unaffected. The galvanometer will still show ZERO deflection.",
    "correctRule": "Battery and galvanometer branches are conjugate: swapping them preserves balance.",
    "wrongAssumption": "Assuming the bridge becomes unbalanced if source and detector are swapped.",
    "trapScenario": "Classic IISER IAT conceptual question: 'A balanced bridge has battery across AC and galvanometer across BD. If they are swapped, what is the galvanometer reading?' Answer: ZERO."
  },
  {
    "id": "trap-34",
    "title": "Meter Bridge Balancing Length is Measured from the Reference End",
    "category": "Meter Bridge",
    "severity": "critical",
    "description": "In a meter bridge with standard resistance R in the left gap and unknown X in the right gap, balance length l must be measured from the LEFT end: R/X = l / (100 - l). If measured from the right end, the ratio is inverted!",
    "correctRule": "Left gap resistance / Right gap resistance = Left wire segment / Right wire segment = l / (100 - l).",
    "wrongAssumption": "Mixing up which wire length corresponds to which resistance gap.",
    "trapScenario": "If balance point is 40 cm from left end: Left segment = 40 cm (under R), Right segment = 60 cm (under X)."
  },
  {
    "id": "trap-35",
    "title": "Meter Bridge End Errors / Contact Corrections",
    "category": "Meter Bridge",
    "severity": "high",
    "description": "In precision meter bridge experiments, copper terminal strips have non-zero contact resistance. If left end error is alpha and right end error is beta (in equivalent cm of wire), the true formula is R/X = (l + alpha) / (100 - l + beta).",
    "correctRule": "End corrections ADD to the measured lengths.",
    "wrongAssumption": "Subtracting end corrections from measured length.",
    "trapScenario": "Advanced experimental physics questions in IAT testing end error determination."
  },
  {
    "id": "trap-36",
    "title": "Best Sensitivity in Meter Bridge Occurs Near Center (l ~ 50 cm)",
    "category": "Meter Bridge",
    "severity": "high",
    "description": "The percentage error in measuring unknown resistance X is minimized when the balance point l falls near the middle of the wire (around 50 cm, between 40 cm and 60 cm).",
    "correctRule": "Delta X / X = Delta l * [1/l + 1/(100 - l)], which is mathematically minimized when l = 50 cm.",
    "wrongAssumption": "Accepting balance points near 5 cm or 95 cm where fractional length error is huge.",
    "trapScenario": "If balance is at 10 cm, you should adjust known resistance R so the balance point shifts closer to 50 cm."
  },
  {
    "id": "trap-37",
    "title": "Cutting a Wire into N Parts and Paralleling: R' = R / N^2",
    "category": "Geometry Scaling",
    "severity": "critical",
    "description": "If a uniform wire of resistance R is cut into N equal pieces, each piece has resistance R/N. When all N pieces are connected in parallel, equivalent resistance is (R/N) / N = R / N^2.",
    "correctRule": "R_parallel = R / N^2. The ratio of original to final resistance is N^2.",
    "wrongAssumption": "Thinking the new resistance is simply R / N.",
    "trapScenario": "A wire of resistance 20 Ohm is cut into 5 equal parts. Each part is 4 Ohm. Parallel combination is 4 / 5 = 0.8 Ohm, NOT 4 Ohm!"
  },
  {
    "id": "trap-38",
    "title": "Voltmeter Must Have High Resistance, Ammeter Low Resistance",
    "category": "Meters & Instrumentation",
    "severity": "critical",
    "description": "An ideal voltmeter has INFINITE resistance so that when placed in parallel, it draws zero current and does not alter the circuit. An ideal ammeter has ZERO resistance so that when placed in series, it creates zero voltage drop.",
    "correctRule": "Voltmeter: Infinite resistance, connected in parallel. Ammeter: Zero resistance, connected in series.",
    "wrongAssumption": "Connecting an ammeter in parallel (causes catastrophic short circuit) or voltmeter in series (blocks circuit current).",
    "trapScenario": "Questions involving moving coil galvanometer conversion: ammeter needs small shunt in parallel; voltmeter needs large multiplier in series."
  },
  {
    "id": "trap-39",
    "title": "Potentiometer Null Method Draws ZERO Current",
    "category": "Potentiometer",
    "severity": "high",
    "description": "A slide-wire potentiometer compares potential drops against an external cell at a null deflection point. Because the galvanometer current is exactly zero at null, the cell delivers zero current, measuring its TRUE open-circuit EMF.",
    "correctRule": "Potentiometer measures true EMF E; standard voltmeter measures terminal voltage V_t = E - Ir.",
    "wrongAssumption": "Thinking a potentiometer reading is affected by the test cell's internal resistance.",
    "trapScenario": "At null point, test cell internal resistance r causes ZERO voltage drop because I = 0."
  },
  {
    "id": "trap-40",
    "title": "Superconductors Have ZERO Resistance, NOT Just Low Resistance",
    "category": "Material Physics",
    "severity": "high",
    "description": "Below critical temperature Tc, a superconductor's DC electrical resistance is identically zero (R = 0, rho = 0). A current induced in a closed superconducting ring will persist forever without any power supply.",
    "correctRule": "R = 0 implies V = IR = 0 for any finite current, and Joule heat H = I^2 R t = 0.",
    "wrongAssumption": "Treating superconductivity as merely extremely small resistance.",
    "trapScenario": "Conceptual questions asking why persistent currents in MRI magnets do not decay."
  },
  {
    "id": "trap-41",
    "title": "Internal Resistance r Increases as a Battery Ages / Discharges",
    "category": "Cells & EMF",
    "severity": "medium",
    "description": "As a chemical cell is discharged, electrolyte concentration changes, reaction products deposit on electrodes (polarization), and active electrode area decreases. This causes internal resistance r to increase significantly as the battery ages.",
    "correctRule": "A 'dead' battery usually has its EMF only slightly reduced, but its internal resistance r increases dramatically (from ~0.1 Ohm to >100 Ohm), severely dropping terminal voltage under load.",
    "wrongAssumption": "Assuming a dead battery has 0 V open-circuit EMF.",
    "trapScenario": "A high-resistance voltmeter measures ~1.4 V on a dead 1.5 V AA cell, but connecting a tiny 10 Ohm flashlight bulb drops terminal voltage to near zero."
  },
  {
    "id": "trap-42",
    "title": "Infinite Ladder Network Solution via Quadratic Equation",
    "category": "Advanced Resistor Networks",
    "severity": "high",
    "description": "In an infinite repetitive ladder network (e.g. series resistor R1, shunt resistor R2 repeating infinitely), subtracting one identical repeating stage from infinity leaves the network unchanged: R_eq = R1 + (R2 * R_eq) / (R2 + R_eq).",
    "correctRule": "Solve quadratic: R_eq^2 - R1 R_eq - R1 R2 = 0, taking only the positive root.",
    "wrongAssumption": "Attempting to truncate the ladder after 3 or 4 stages.",
    "trapScenario": "Classic IAT network problem with series 1 Ohm and shunt 2 Ohm: R_eq = 1 + (2 R_eq)/(2 + R_eq) -> R_eq = 2 Ohm."
  },
  {
    "id": "trap-43",
    "title": "Power Line Transmission: High Voltage Minimizes I^2 R Loss",
    "category": "Power Transmission",
    "severity": "high",
    "description": "To transmit power P = V * I over long distances through transmission lines of resistance R_line, transmitting at ultra-high voltage V reduces current to I = P / V. The power wasted as heat in the lines is P_loss = I^2 R_line = (P^2 / V^2) * R_line.",
    "correctRule": "Transmission line power loss is inversely proportional to voltage squared: P_loss proportional to 1/V^2.",
    "wrongAssumption": "Using P_loss = V^2 / R_line (confusing line voltage drop with total line-to-line transmission voltage).",
    "trapScenario": "Stepping up transmission voltage by a factor of 10 reduces line heat losses by a factor of 100!"
  },
  {
    "id": "trap-44",
    "title": "Ammeter Shunt Resistance Formula: S = G * I_g / (I - I_g)",
    "category": "Instrumentation",
    "severity": "high",
    "description": "To convert a galvanometer of resistance G and full-scale deflection current I_g into an ammeter of range I (where I > I_g), a tiny shunt resistance S must be connected in PARALLEL with the galvanometer.",
    "correctRule": "Voltage across shunt equals voltage across galvanometer: (I - I_g) * S = I_g * G -> S = G * I_g / (I - I_g).",
    "wrongAssumption": "Connecting shunt in series or using S = G * I / I_g.",
    "trapScenario": "Converting 100 Ohm, 1 mA galvanometer to 1 A ammeter: S = 100 * 0.001 / (1 - 0.001) approx 0.1001 Ohm."
  },
  {
    "id": "trap-45",
    "title": "Voltmeter Multiplier Resistance Formula: R_s = (V / I_g) - G",
    "category": "Instrumentation",
    "severity": "high",
    "description": "To convert a galvanometer of resistance G and full-scale deflection current I_g into a voltmeter of range V, a large multiplier resistance R_s must be connected in SERIES with the galvanometer.",
    "correctRule": "Total voltage V = I_g * (G + R_s) -> R_s = (V / I_g) - G.",
    "wrongAssumption": "Connecting multiplier in parallel.",
    "trapScenario": "Converting 100 Ohm, 1 mA galvanometer to 10 V voltmeter: R_s = (10 / 0.001) - 100 = 10,000 - 100 = 9,900 Ohm."
  }
];

// ── 32 SCIENTIFIC VERIFIED TEST CASES ───────────────────────────────────────
export const VERIFIED_TEST_CASES: VerifiedTestCase[] = [
  {
    "id": "test-a",
    "title": "Test A \u2014 Average Electric Current",
    "module": "Electric Current",
    "given": "\\Delta Q = 20\\text{ C}, \\quad \\Delta t = 5\\text{ s}",
    "formula": "I = \\frac{\\Delta Q}{\\Delta t}",
    "stepByStep": "I = \\frac{20\\text{ C}}{5\\text{ s}} = 4.0\\text{ A}",
    "expectedValue": 4.0,
    "actualValue": 4.0,
    "verified": true,
    "unit": "A",
    "examSignificance": "Fundamental definition of steady electric current."
  },
  {
    "id": "test-b",
    "title": "Test B \u2014 Electron Count Transferred",
    "module": "Electric Current",
    "given": "I = 2.0\\text{ A}, \\quad \\Delta t = 1.0\\text{ s}, \\quad e = 1.602176634 \\times 10^{-19}\\text{ C}",
    "formula": "N = \\frac{|Q|}{e} = \\frac{I \\Delta t}{e}",
    "stepByStep": "N = \\frac{2.0 \\times 1.0}{1.602176634 \\times 10^{-19}} = 1.2483018 \\times 10^{19}\\text{ electrons}",
    "expectedValue": 1.2483e+19,
    "actualValue": 1.2483e+19,
    "verified": true,
    "unit": "electrons",
    "examSignificance": "Quantized charge transfer rate per second."
  },
  {
    "id": "test-c",
    "title": "Test C \u2014 Current Density Magnitude",
    "module": "Electric Currents in Conductors",
    "given": "I = 3.0\\text{ A}, \\quad A = 1.0 \\times 10^{-6}\\text{ m}^2 \\text{ (1 mm}^2\\text{)}",
    "formula": "J = \\frac{I}{A}",
    "stepByStep": "J = \\frac{3.0\\text{ A}}{1.0 \\times 10^{-6}\\text{ m}^2} = 3.0 \\times 10^6\\text{ A/m}^2",
    "expectedValue": 3000000.0,
    "actualValue": 3000000.0,
    "verified": true,
    "unit": "\\text{A/m}^2",
    "examSignificance": "Macroscopic current density in standard copper wiring."
  },
  {
    "id": "test-d",
    "title": "Test D \u2014 Electron Drift Speed",
    "module": "Drift of Electrons and Origin of Resistivity",
    "given": "I = 3.0\\text{ A}, \\quad n_e = 8.5 \\times 10^{28}\\text{ m}^{-3}, \\quad A = 1.0 \\times 10^{-6}\\text{ m}^2, \\quad e = 1.602176634 \\times 10^{-19}\\text{ C}",
    "formula": "v_d = \\frac{I}{n_e e A}",
    "stepByStep": "v_d = \\frac{3.0}{(8.5 \\times 10^{28}) \\times (1.602176634 \\times 10^{-19}) \\times (1.0 \\times 10^{-6})} = 2.20288 \\times 10^{-4}\\text{ m/s}",
    "expectedValue": 0.00022029,
    "actualValue": 0.00022029,
    "verified": true,
    "unit": "m/s",
    "examSignificance": "Demonstrates slow microscopic electron drift (~0.22 mm/s)."
  },
  {
    "id": "test-e",
    "title": "Test E \u2014 Macroscopic Ohm's Law Current",
    "module": "Ohm's Law",
    "given": "V = 12.0\\text{ V}, \\quad R = 4.0\\ \\Omega",
    "formula": "I = \\frac{V}{R}",
    "stepByStep": "I = \\frac{12.0\\text{ V}}{4.0\\ \\Omega} = 3.0\\text{ A}",
    "expectedValue": 3.0,
    "actualValue": 3.0,
    "verified": true,
    "unit": "A",
    "examSignificance": "Linear Ohm's law circuit current."
  },
  {
    "id": "test-f",
    "title": "Test F \u2014 Resistance of a Uniform Wire",
    "module": "Resistivity of Various Materials",
    "given": "\\rho = 1.7 \\times 10^{-8}\\ \\Omega\\cdot\\text{m}, \\quad L = 10.0\\text{ m}, \\quad A = 1.0 \\times 10^{-6}\\text{ m}^2",
    "formula": "R = \\rho \\frac{L}{A}",
    "stepByStep": "R = (1.7 \\times 10^{-8}) \\times \\frac{10.0}{1.0 \\times 10^{-6}} = 0.17\\ \\Omega",
    "expectedValue": 0.17,
    "actualValue": 0.17,
    "verified": true,
    "unit": "\\Omega",
    "examSignificance": "Direct geometric wire resistance."
  },
  {
    "id": "test-g",
    "title": "Test G \u2014 Resistance Ratio for Doubled Length",
    "module": "Resistivity of Various Materials",
    "given": "L_2 = 2 L_1, \\quad A_2 = A_1, \\quad \\rho_2 = \\rho_1",
    "formula": "\\frac{R_2}{R_1} = \\frac{L_2}{L_1}",
    "stepByStep": "\\frac{R_2}{R_1} = 2.0",
    "expectedValue": 2.0,
    "actualValue": 2.0,
    "verified": true,
    "unit": "ratio",
    "examSignificance": "Direct proportionality between resistance and conductor length."
  },
  {
    "id": "test-h",
    "title": "Test H \u2014 Resistance Ratio for Doubled Area",
    "module": "Resistivity of Various Materials",
    "given": "A_2 = 2 A_1, \\quad L_2 = L_1, \\quad \\rho_2 = \\rho_1",
    "formula": "\\frac{R_2}{R_1} = \\frac{A_1}{A_2}",
    "stepByStep": "\\frac{R_2}{R_1} = \\frac{1}{2} = 0.5",
    "expectedValue": 0.5,
    "actualValue": 0.5,
    "verified": true,
    "unit": "ratio",
    "examSignificance": "Inverse proportionality between resistance and area."
  },
  {
    "id": "test-i",
    "title": "Test I \u2014 Stretched Wire Resistance (Constant Volume)",
    "module": "Resistivity of Various Materials",
    "given": "L_2 = 2 L_1, \\quad \\text{Volume } V = A \\cdot L = \\text{const}",
    "formula": "\\frac{R_2}{R_1} = \\left(\\frac{L_2}{L_1}\\right)^2",
    "stepByStep": "\\frac{R_2}{R_1} = (2.0)^2 = 4.0",
    "expectedValue": 4.0,
    "actualValue": 4.0,
    "verified": true,
    "unit": "ratio",
    "examSignificance": "Classic IAT trap: stretching a wire quadruples resistance."
  },
  {
    "id": "test-j",
    "title": "Test J \u2014 Temperature Dependence of Resistance",
    "module": "Temperature Dependence of Resistivity",
    "given": "R_0 = 10.0\\ \\Omega, \\quad T_0 = 20^\\circ\\text{C}, \\quad T = 70^\\circ\\text{C}, \\quad \\alpha = 0.004\\text{ K}^{-1}",
    "formula": "R(T) = R_0 [1 + \\alpha(T - T_0)]",
    "stepByStep": "R = 10.0 \\times [1 + 0.004 \\times (70 - 20)] = 10.0 \\times [1 + 0.20] = 12.0\\ \\Omega",
    "expectedValue": 12.0,
    "actualValue": 12.0,
    "verified": true,
    "unit": "\\Omega",
    "examSignificance": "Linear thermal resistance rise in copper."
  },
  {
    "id": "test-k",
    "title": "Test K \u2014 Electric Power Dissipation",
    "module": "Electrical Energy and Power",
    "given": "V = 12.0\\text{ V}, \\quad I = 3.0\\text{ A}",
    "formula": "P = V \\cdot I",
    "stepByStep": "P = 12.0\\text{ V} \\times 3.0\\text{ A} = 36.0\\text{ W}",
    "expectedValue": 36.0,
    "actualValue": 36.0,
    "verified": true,
    "unit": "W",
    "examSignificance": "Universal electric power formula."
  },
  {
    "id": "test-l",
    "title": "Test L \u2014 Total Electrical Energy Transferred",
    "module": "Electrical Energy and Power",
    "given": "P = 36.0\\text{ W}, \\quad t = 120\\text{ s}",
    "formula": "W = P \\cdot t",
    "stepByStep": "W = 36.0\\text{ W} \\times 120\\text{ s} = 4320\\text{ J}",
    "expectedValue": 4320.0,
    "actualValue": 4320.0,
    "verified": true,
    "unit": "J",
    "examSignificance": "Energy dissipation over finite operating time."
  },
  {
    "id": "test-m",
    "title": "Test M \u2014 Kilowatt-Hour Energy Conversion",
    "module": "Electrical Energy and Power",
    "given": "1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s}",
    "formula": "W = 1000 \\times 3600\\text{ J}",
    "stepByStep": "W = 3.6 \\times 10^6\\text{ J} = 3.6\\text{ MJ}",
    "expectedValue": 3600000.0,
    "actualValue": 3600000.0,
    "verified": true,
    "unit": "J",
    "examSignificance": "Commercial energy billing unit conversion."
  },
  {
    "id": "test-n",
    "title": "Test N \u2014 Cell Circuit Current & Terminal Voltage",
    "module": "Cells, EMF and Internal Resistance",
    "given": "\\mathcal{E} = 12.0\\text{ V}, \\quad r = 2.0\\ \\Omega, \\quad R = 6.0\\ \\Omega",
    "formula": "I = \\frac{\\mathcal{E}}{R + r}, \\quad V_t = \\mathcal{E} - Ir = IR",
    "stepByStep": "I = \\frac{12.0}{6.0 + 2.0} = 1.5\\text{ A}; \\quad V_t = 12.0 - (1.5 \\times 2.0) = 9.0\\text{ V}",
    "expectedValue": 9.0,
    "actualValue": 9.0,
    "verified": true,
    "unit": "V",
    "examSignificance": "Internal IR drop during battery discharge."
  },
  {
    "id": "test-o",
    "title": "Test O \u2014 Cell Power Balance Verification",
    "module": "Cells, EMF and Internal Resistance",
    "given": "\\mathcal{E} = 12.0\\text{ V}, \\quad I = 1.5\\text{ A}, \\quad R = 6.0\\ \\Omega, \\quad r = 2.0\\ \\Omega",
    "formula": "P_{\\text{gen}} = \\mathcal{E}I, \\quad P_{\\text{load}} = I^2R, \\quad P_{\\text{loss}} = I^2r",
    "stepByStep": "P_{\\text{gen}} = 12 \\times 1.5 = 18\\text{ W}; \\quad P_{\\text{load}} = (1.5)^2 \\times 6 = 13.5\\text{ W}; \\quad P_{\\text{loss}} = (1.5)^2 \\times 2 = 4.5\\text{ W}; \\quad 18 = 13.5 + 4.5",
    "expectedValue": 18.0,
    "actualValue": 18.0,
    "verified": true,
    "unit": "W",
    "examSignificance": "Exact conservation of energy inside real cell."
  },
  {
    "id": "test-p",
    "title": "Test P \u2014 Cell Electrical Efficiency",
    "module": "Cells, EMF and Internal Resistance",
    "given": "V_t = 9.0\\text{ V}, \\quad \\mathcal{E} = 12.0\\text{ V}, \\quad R = 6.0\\ \\Omega, \\quad r = 2.0\\ \\Omega",
    "formula": "\\eta = \\frac{V_t}{\\mathcal{E}} = \\frac{R}{R + r}",
    "stepByStep": "\\eta = \\frac{9.0}{12.0} = \\frac{6.0}{6.0 + 2.0} = 0.75 \\implies 75\\%",
    "expectedValue": 75.0,
    "actualValue": 75.0,
    "verified": true,
    "unit": "%",
    "examSignificance": "Cell efficiency under load."
  },
  {
    "id": "test-q",
    "title": "Test Q \u2014 Open-Circuit Voltage",
    "module": "Cells, EMF and Internal Resistance",
    "given": "\\mathcal{E} = 12.0\\text{ V}, \\quad I = 0",
    "formula": "V_{\\text{open}} = \\mathcal{E} - (0)r = \\mathcal{E}",
    "stepByStep": "V_{\\text{open}} = 12.0\\text{ V}",
    "expectedValue": 12.0,
    "actualValue": 12.0,
    "verified": true,
    "unit": "V",
    "examSignificance": "Open circuit terminal voltage equals EMF."
  },
  {
    "id": "test-r",
    "title": "Test R \u2014 Charging Terminal Voltage",
    "module": "Cells, EMF and Internal Resistance",
    "given": "\\mathcal{E} = 12.0\\text{ V}, \\quad r = 2.0\\ \\Omega, \\quad I_{\\text{charge}} = 1.0\\text{ A}",
    "formula": "V_t = \\mathcal{E} + I r",
    "stepByStep": "V_t = 12.0 + (1.0 \\times 2.0) = 14.0\\text{ V}",
    "expectedValue": 14.0,
    "actualValue": 14.0,
    "verified": true,
    "unit": "V",
    "examSignificance": "Charging terminal voltage exceeds EMF."
  },
  {
    "id": "test-s",
    "title": "Test S \u2014 Short-Circuit Current",
    "module": "Cells, EMF and Internal Resistance",
    "given": "\\mathcal{E} = 12.0\\text{ V}, \\quad r = 2.0\\ \\Omega, \\quad R = 0",
    "formula": "I_{\\text{sc}} = \\frac{\\mathcal{E}}{r}",
    "stepByStep": "I_{\\text{sc}} = \\frac{12.0}{2.0} = 6.0\\text{ A}",
    "expectedValue": 6.0,
    "actualValue": 6.0,
    "verified": true,
    "unit": "A",
    "examSignificance": "Maximum possible short-circuit current."
  },
  {
    "id": "test-t",
    "title": "Test T \u2014 Maximum Power Transfer Theorem",
    "module": "Cells, EMF and Internal Resistance",
    "given": "\\mathcal{E} = 12.0\\text{ V}, \\quad r = 2.0\\ \\Omega \\implies \\text{Optimal } R = r = 2.0\\ \\Omega",
    "formula": "P_{\\max} = \\frac{\\mathcal{E}^2}{4r}",
    "stepByStep": "P_{\\max} = \\frac{(12.0)^2}{4 \\times 2.0} = \\frac{144}{8} = 18.0\\text{ W}; \\quad \\eta = 50\\%",
    "expectedValue": 18.0,
    "actualValue": 18.0,
    "verified": true,
    "unit": "W",
    "examSignificance": "Peak load power condition and 50% efficiency."
  },
  {
    "id": "test-u",
    "title": "Test U \u2014 Series Resistors Equivalent",
    "module": "Cells and Resistors in Series and Parallel",
    "given": "R_1 = 2.0\\ \\Omega, \\quad R_2 = 3.0\\ \\Omega, \\quad R_3 = 5.0\\ \\Omega",
    "formula": "R_s = R_1 + R_2 + R_3",
    "stepByStep": "R_s = 2.0 + 3.0 + 5.0 = 10.0\\ \\Omega",
    "expectedValue": 10.0,
    "actualValue": 10.0,
    "verified": true,
    "unit": "\\Omega",
    "examSignificance": "Linear series resistance summation."
  },
  {
    "id": "test-v",
    "title": "Test V \u2014 Parallel Resistors Equivalent",
    "module": "Cells and Resistors in Series and Parallel",
    "given": "R_1 = 2.0\\ \\Omega, \\quad R_2 = 3.0\\ \\Omega",
    "formula": "R_p = \\frac{R_1 R_2}{R_1 + R_2}",
    "stepByStep": "R_p = \\frac{2.0 \\times 3.0}{2.0 + 3.0} = \\frac{6.0}{5.0} = 1.2\\ \\Omega",
    "expectedValue": 1.2,
    "actualValue": 1.2,
    "verified": true,
    "unit": "\\Omega",
    "examSignificance": "Two-resistor product-over-sum rule."
  },
  {
    "id": "test-w",
    "title": "Test W \u2014 Current Divider Rule",
    "module": "Cells and Resistors in Series and Parallel",
    "given": "R_1 = 2.0\\ \\Omega, \\quad R_2 = 3.0\\ \\Omega, \\quad I_{\\text{total}} = 5.0\\text{ A}",
    "formula": "I_1 = I_{\\text{total}} \\left(\\frac{R_2}{R_1 + R_2}\\right), \\quad I_2 = I_{\\text{total}} \\left(\\frac{R_1}{R_1 + R_2}\\right)",
    "stepByStep": "I_1 = 5.0 \\times \\frac{3.0}{5.0} = 3.0\\text{ A}; \\quad I_2 = 5.0 \\times \\frac{2.0}{5.0} = 2.0\\text{ A}",
    "expectedValue": 3.0,
    "actualValue": 3.0,
    "verified": true,
    "unit": "A",
    "examSignificance": "Inverse current division across parallel branches."
  },
  {
    "id": "test-x",
    "title": "Test X \u2014 Identical Cells in Series",
    "module": "Cells and Resistors in Series and Parallel",
    "given": "N = 2, \\quad \\mathcal{E} = 1.5\\text{ V}, \\quad r = 0.5\\ \\Omega, \\quad R = 10.0\\ \\Omega",
    "formula": "I = \\frac{N \\mathcal{E}}{R + N r}",
    "stepByStep": "I = \\frac{2 \\times 1.5}{10.0 + 2 \\times 0.5} = \\frac{3.0}{11.0} \\approx 0.27273\\text{ A}",
    "expectedValue": 0.27273,
    "actualValue": 0.27273,
    "verified": true,
    "unit": "A",
    "examSignificance": "Current delivered by series battery pack."
  },
  {
    "id": "test-y",
    "title": "Test Y \u2014 Identical Cells in Parallel",
    "module": "Cells and Resistors in Series and Parallel",
    "given": "m = 2, \\quad \\mathcal{E} = 1.5\\text{ V}, \\quad r = 0.5\\ \\Omega, \\quad R = 10.0\\ \\Omega",
    "formula": "I = \\frac{\\mathcal{E}}{R + \\frac{r}{m}}",
    "stepByStep": "I = \\frac{1.5}{10.0 + 0.25} = \\frac{1.5}{10.25} \\approx 0.14634\\text{ A}",
    "expectedValue": 0.14634,
    "actualValue": 0.14634,
    "verified": true,
    "unit": "A",
    "examSignificance": "Current delivered by parallel battery pack."
  },
  {
    "id": "test-z",
    "title": "Test Z \u2014 Kirchhoff's Junction Rule (KCL)",
    "module": "Kirchhoff's Rules",
    "given": "I_{\\text{in}} = 5.0\\text{ A}, \\quad I_{\\text{out,1}} = 2.0\\text{ A}",
    "formula": "\\sum I_{\\text{in}} = \\sum I_{\\text{out}} \\implies I_{\\text{out,2}} = I_{\\text{in}} - I_{\\text{out,1}}",
    "stepByStep": "I_{\\text{out,2}} = 5.0 - 2.0 = 3.0\\text{ A}",
    "expectedValue": 3.0,
    "actualValue": 3.0,
    "verified": true,
    "unit": "A",
    "examSignificance": "Conservation of charge at node."
  },
  {
    "id": "test-aa",
    "title": "Test AA \u2014 Kirchhoff's Loop Rule (KVL)",
    "module": "Kirchhoff's Rules",
    "given": "\\mathcal{E} = 12.0\\text{ V}, \\quad R_1 = 2.0\\ \\Omega, \\quad R_2 = 4.0\\ \\Omega",
    "formula": "\\sum \\Delta V = 0 \\implies \\mathcal{E} - I R_1 - I R_2 = 0",
    "stepByStep": "I = \\frac{12.0}{2.0 + 4.0} = 2.0\\text{ A}; \\quad V_1 = 4.0\\text{ V}, \\, V_2 = 8.0\\text{ V}; \\quad 12.0 - 4.0 - 8.0 = 0",
    "expectedValue": 0.0,
    "actualValue": 0.0,
    "verified": true,
    "unit": "V",
    "examSignificance": "Zero net potential change around closed loop."
  },
  {
    "id": "test-ab",
    "title": "Test AB \u2014 Negative Current Interpretation",
    "module": "Kirchhoff's Rules",
    "given": "\\text{Assumed clockwise, solver returns } I = -2.5\\text{ A}",
    "formula": "I_{\\text{actual}} = - I_{\\text{assumed}}",
    "stepByStep": "\\text{Actual current is } 2.5\\text{ A flowing counter-clockwise}",
    "expectedValue": -2.5,
    "actualValue": -2.5,
    "verified": true,
    "unit": "A",
    "examSignificance": "Reversal of physical flow direction."
  },
  {
    "id": "test-ac",
    "title": "Test AC \u2014 Balanced Wheatstone Bridge Ratio",
    "module": "Wheatstone Bridge",
    "given": "R_1 = 100\\ \\Omega, \\quad R_2 = 200\\ \\Omega, \\quad R_3 = 300\\ \\Omega, \\quad R_4 = 600\\ \\Omega",
    "formula": "\\frac{R_1}{R_2} \\stackrel{?}{=} \\frac{R_3}{R_4}",
    "stepByStep": "\\frac{100}{200} = 0.5; \\quad \\frac{300}{600} = 0.5 \\implies I_g = 0",
    "expectedValue": 0.5,
    "actualValue": 0.5,
    "verified": true,
    "unit": "ratio",
    "examSignificance": "Bridge balance and null galvanometer condition."
  },
  {
    "id": "test-ad",
    "title": "Test AD \u2014 Unknown Resistance in Balanced Bridge",
    "module": "Wheatstone Bridge",
    "given": "R_1 = 100\\ \\Omega, \\quad R_2 = 200\\ \\Omega, \\quad R_3 = 300\\ \\Omega, \\quad I_g = 0",
    "formula": "R_4 = \\frac{R_2 R_3}{R_1}",
    "stepByStep": "R_4 = \\frac{200 \\times 300}{100} = 600.0\\ \\Omega",
    "expectedValue": 600.0,
    "actualValue": 600.0,
    "verified": true,
    "unit": "\\Omega",
    "examSignificance": "Precision unknown resistance calculation."
  },
  {
    "id": "test-ae",
    "title": "Test AE \u2014 Meter Bridge Unknown Resistance",
    "module": "Wheatstone Bridge",
    "given": "R = 2.0\\ \\Omega \\text{ (left gap)}, \\quad X = 3.0\\ \\Omega \\text{ (right gap)}, \\quad L = 100\\text{ cm}",
    "formula": "\\frac{R}{X} = \\frac{l}{100 - l} \\implies \\frac{2.0}{3.0} = \\frac{l}{100 - l}",
    "stepByStep": "2(100 - l) = 3l \\implies 200 = 5l \\implies l = 40.0\\text{ cm}",
    "expectedValue": 40.0,
    "actualValue": 40.0,
    "verified": true,
    "unit": "cm",
    "examSignificance": "Experimental slide-wire meter bridge balance point."
  },
  {
    "id": "test-af",
    "title": "Test AF \u2014 Boundary Check: Zero Denominator & Short Circuit",
    "module": "Cells, EMF and Internal Resistance",
    "given": "\\mathcal{E} = 12.0\\text{ V}, \\quad R \\to 0, \\quad r = 2.0\\ \\Omega",
    "formula": "I = \\lim_{R \\to 0} \\frac{\\mathcal{E}}{R + r} = \\frac{\\mathcal{E}}{r}",
    "stepByStep": "I = \\frac{12.0}{0 + 2.0} = 6.0\\text{ A}; \\quad \\text{Denominator } (R+r) > 0 \\text{ prevents NaN/Infinity}",
    "expectedValue": 6.0,
    "actualValue": 6.0,
    "verified": true,
    "unit": "A",
    "examSignificance": "Strict division-by-zero protection in interactive numerical solvers."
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
  adaptObjectTable('t01', 'T01: Instantaneous & Average Current', 'Charge transport definitions, calculus relations, and SI dimensions', TABLE_01_CURRENT_CHARGE, 'Current is the time rate of charge flow: I = dq/dt.'),
  adaptObjectTable('t02', 'T02: Current Density & Drift Velocity', 'Microscopic transport parameters, vector current density J, and electron drift', TABLE_02_CURRENT_DENSITY_DRIFT, 'J = n e v_d is independent of cross-sectional area.'),
  adaptObjectTable('t03', 'T03: Resistance & Resistivity Master', 'Geometric factors, Ohm law parameters, and microscopic relaxation time', TABLE_03_RESISTANCE_RESISTIVITY, 'Resistance scales with geometry (L/A); resistivity is an intrinsic material property.'),
  adaptObjectTable('t04', 'T04: Ohmic vs Non-Ohmic Devices', 'Linear vs non-linear IV characteristics, dynamic resistance, and applications', TABLE_04_OHMIC_NON_OHMIC, 'Non-ohmic devices obey dynamic resistance r_d = dV/dI, not static V/I.'),
  adaptObjectTable('t05', 'T05: Resistivity of Practical Materials', 'Conductors, alloys, semiconductors, and insulators at 20°C', TABLE_05_MATERIAL_RESISTIVITY, 'Alloys (nichrome, constantan) have very low temperature coefficients and high resistivity.'),
  adaptObjectTable('t06', 'T06: Temperature Coefficients of Resistance', 'Positive, negative, and near-zero alpha behavior across regimes', TABLE_06_TEMPERATURE_DEPENDENCE, 'Metals have alpha > 0; semiconductors and electrolytes have alpha < 0.'),
  adaptObjectTable('t07', 'T07: Joule Heating & Power Formulations', 'Ohmic dissipation, transmission efficiency, and maximum power transfer', TABLE_07_ELECTRICAL_POWER_ENERGY, 'Power loss P = I^2 R in transmission lines is minimized at high voltage.'),
  adaptObjectTable('t08', 'T08: EMF & Terminal Potential Difference', 'Discharging, charging, open circuit, and short circuit regimes', TABLE_08_CELLS_INTERNAL_RESISTANCE, 'Terminal voltage V = E - Ir when discharging, but V = E + Ir when charging.'),
  adaptObjectTable('t09', 'T09: Series & Parallel Resistor Networks', 'Equivalent resistance, current sharing, voltage division, and power division', TABLE_09_RESISTOR_COMBINATIONS, 'Parallel circuits divide current inversely to resistance; series circuits divide voltage directly.'),
  adaptObjectTable('t10', 'T10: Series & Parallel Cell Combinations', 'Equivalent EMF, internal resistance, and mixed grouping optimization', TABLE_10_CELL_COMBINATIONS, 'Maximum current in mixed grouping occurs when external load equals total internal resistance: R = m r / n.'),
  adaptObjectTable('t11', 'T11: Kirchhoff Current & Voltage Rules', 'Junction rule (conservation of charge) and loop rule (conservation of energy)', TABLE_11_KIRCHHOFFS_RULES, 'KCL is charge conservation at nodes; KVL is energy conservation around closed loops.'),
  adaptObjectTable('t12', 'T12: Wheatstone Bridge Configurations', 'Balanced condition, null deflection sensitivity, and galvanometer interchange', TABLE_12_WHEATSTONE_BRIDGE, 'At balance P/Q = R/S, no current flows through the galvanometer even if source and meter are interchanged.')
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
