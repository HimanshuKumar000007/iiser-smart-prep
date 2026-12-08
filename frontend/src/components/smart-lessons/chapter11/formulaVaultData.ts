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

export interface ThermoQuantityTableItem {
  quantity: string;
  symbol: string;
  siUnit: string;
  dimensions: string;
  nature: 'State Function' | 'Path Function' | 'Material Property';
  physicalMeaning: string;
}

export interface SignConventionTableItem {
  quantity: string;
  symbol: string;
  positiveSign: string;
  negativeSign: string;
  zeroCondition: string;
  iiserExamPitfall: string;
}

export interface HeatCapacityTableItem {
  propertyOrModel: string;
  symbol: string;
  formula: string;
  siUnit: string;
  degreesOfFreedom: string;
  gammaRatio: string;
  conditions: string;
}

export interface ProcessComparisonTableItem {
  processName: string;
  constantCondition: string;
  pvEquation: string;
  workDoneFormula: string;
  heatTransferFormula: string;
  internalEnergyChange: string;
  keyExamTrap: string;
}

export interface ReversibleIrreversibleTableItem {
  characteristic: string;
  reversibleProcess: string;
  irreversibleProcess: string;
  practicalExample: string;
  iiserTakeaway: string;
}

export interface EngineRefrigeratorTableItem {
  deviceType: string;
  reservoirFlow: string;
  workTransfer: string;
  performanceMetric: string;
  definingFormula: string;
  carnotIdealLimit: string;
}

export interface CarnotRelationTableItem {
  concept: string;
  symbol: string;
  formula: string;
  temperatureUnits: string;
  validityCondition: string;
  examInsight: string;
}

export interface ExamInsight {
  id: string;
  title: string;
  trap: string;
  correctConcept: string;
  formula: string;
  highYieldTag: string;
}

export interface TestCase {
  id: string;
  name: string;
  category: string;
  inputs: Record<string, string>;
  expectedFormula: string;
  expectedResult: string;
  scientificCheck: string;
}

// ── 9 OFFICIAL SYLLABUS MODULES ─────────────────────────────────────────────

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'module-1',
    number: 1,
    title: 'Thermal Equilibrium and Zeroth Law',
    shortTitle: 'Equilibrium & Zeroth',
    description: 'Thermal equilibrium, zeroth law of thermodynamics, temperature as an empirical state property, diathermal vs adiabatic boundaries, and thermometer foundation.',
    cardCount: 7
  },
  {
    id: 'module-2',
    number: 2,
    title: 'Heat, Internal Energy and Work',
    shortTitle: 'Heat, Energy & Work',
    description: 'Internal energy U as a state function, heat Q and work W as path-dependent boundary transfers, quasistatic P-V work W = ∫p dV, and cyclic loop areas.',
    cardCount: 14
  },
  {
    id: 'module-3',
    number: 3,
    title: 'First Law of Thermodynamics',
    shortTitle: 'First Law',
    description: 'Energy conservation balance ΔU = Q - W_by, differential dU = δQ - δW_by, isochoric, adiabatic, isothermal, and cyclic special cases.',
    cardCount: 12
  },
  {
    id: 'module-4',
    number: 4,
    title: 'Specific Heat Capacity',
    shortTitle: 'Heat Capacities',
    description: 'Molar heat capacities C_V,m and C_P,m, Mayer relation C_P - C_V = R, adiabatic index γ = C_P/C_V, monatomic and diatomic gas models, and equipartition degrees of freedom.',
    cardCount: 14
  },
  {
    id: 'module-5',
    number: 5,
    title: 'Thermodynamic State Variables and Equation of State',
    shortTitle: 'State Variables',
    description: 'Macroscopic state variables (p, V, T, n, U), equation of state pV = nRT = N kB T, Joule law for ideal gas internal energy U = U(T), and enthalpy H = U + pV.',
    cardCount: 10
  },
  {
    id: 'module-6',
    number: 6,
    title: 'Thermodynamic Processes',
    shortTitle: 'Processes & Cycles',
    description: 'Isothermal (W = nRT ln(V_f/V_i)), isochoric (W = 0, Q = ΔU), isobaric (W = pΔV), reversible adiabatic (pV^γ = const), cyclic processes, and irreversible free expansion.',
    cardCount: 22
  },
  {
    id: 'module-7',
    number: 7,
    title: 'Second Law of Thermodynamics',
    shortTitle: 'Second Law',
    description: 'Kelvin-Planck and Clausius statements, cyclic heat engine efficiency η = 1 - Q_C/Q_H, maximum Carnot efficiency principle, and entropy introduction.',
    cardCount: 10
  },
  {
    id: 'module-8',
    number: 8,
    title: 'Reversible and Irreversible Processes',
    shortTitle: 'Reversibility',
    description: 'Ideal reversible criteria, quasistatic processes with dissipation, irreversible entropy generation ΔS > 0 in isolated systems, and work extremum theorems.',
    cardCount: 9
  },
  {
    id: 'module-9',
    number: 9,
    title: 'Carnot Engine and Refrigerators',
    shortTitle: 'Carnot & Refrigerators',
    description: 'Reversible four-stage Carnot cycle, Carnot efficiency η_C = 1 - T_C/T_H, heat ratios Q_C/Q_H = T_C/T_H, refrigerator COP_R = T_C/(T_H - T_C), and heat pump COP_HP = COP_R + 1.',
    cardCount: 14
  }
];

// ── MASTER FORMULA VAULT ENTRIES ────────────────────────────────────────────

export const FORMULA_VAULT_ENTRIES: VaultEntry[] = [
  // ── MODULE 01: THERMAL EQUILIBRIUM AND ZEROTH LAW ──────────────────────────
  {
    id: 'm1-thermal-equilibrium',
    name: 'Condition for Thermal Equilibrium',
    module: 'Thermal Equilibrium and Zeroth Law',
    moduleId: 1,
    category: 'Equilibrium',
    type: 'core',
    latex: 'T_A = T_B \\iff \\dot{Q}_{A \\to B} = 0',
    description: 'Two macroscopic systems in diathermal contact are in mutual thermal equilibrium if and only if their thermodynamic temperatures are equal, resulting in zero net spontaneous heat transfer.',
    variables: [
      { symbol: 'T_A, T_B', meaning: 'Thermodynamic temperatures of systems A and B', unit: 'K' },
      { symbol: '\\dot{Q}', meaning: 'Net spontaneous heat flow rate', unit: 'W' }
    ],
    validity: [
      'Diathermal contact boundary permitting thermal energy exchange',
      'No non-thermal work or mass transfer between systems',
      'Steady macroscopic equilibrium state'
    ],
    whenToUse: 'Use to establish the thermodynamic boundary condition whenever two bodies are brought into thermal contact.',
    examInsight: 'Equal temperatures mean ZERO net heat flow, but do NOT imply equal internal energies! A 10 kg block of water at 50 °C has far more internal energy than a 10 g iron nail at 50 °C.',
    relatedIds: ['m1-zeroth-law', 'm2-heat-definition'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm1-zeroth-law',
    name: 'Zeroth Law of Thermodynamics',
    module: 'Thermal Equilibrium and Zeroth Law',
    moduleId: 1,
    category: 'Fundamental Law',
    type: 'theorem',
    latex: '(T_A = T_C \\land T_B = T_C) \\implies T_A = T_B',
    description: 'If two thermodynamic systems A and B are separately in thermal equilibrium with a third system C, they are in thermal equilibrium with each other. This transitive relation justifies temperature as an objective, measurable scalar state variable.',
    variables: [
      { symbol: 'T_A, T_B, T_C', meaning: 'Empirical thermodynamic temperatures of systems A, B, and C', unit: 'K' }
    ],
    validity: [
      'Applies to any systems in macroscopic thermodynamic equilibrium',
      'Theoretical cornerstone for all thermometry and temperature measurement'
    ],
    whenToUse: 'Use to explain why a thermometer C calibrated against system A can reliably measure the temperature of any other system B without putting A and B into direct physical contact.',
    examInsight: 'Formulated by Ralph H. Fowler in 1931 AFTER the First and Second Laws had already been named; designated "Zeroth" because it provides the fundamental logical prerequisite for defining temperature.',
    relatedIds: ['m1-thermal-equilibrium', 'm1-temperature-definition'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm1-temperature-definition',
    name: 'Temperature as an Equilibrium Property',
    module: 'Thermal Equilibrium and Zeroth Law',
    moduleId: 1,
    category: 'State Property',
    type: 'rule',
    latex: 'T_A > T_B \\implies \\dot{Q}_{A \\to B} > 0',
    description: 'Temperature is the intensive thermodynamic state variable that governs the direction of spontaneous heat transfer: thermal energy naturally flows from higher temperature to lower temperature across a diathermal boundary.',
    variables: [
      { symbol: 'T', meaning: 'Absolute thermodynamic temperature', unit: 'K' },
      { symbol: '\\dot{Q}', meaning: 'Directional spontaneous heat rate', unit: 'W' }
    ],
    validity: [
      'Passive diathermal thermal contact without external work input',
      'Positive Kelvin temperature scale'
    ],
    whenToUse: 'Use to determine the natural direction of heat flow and thermal dissipation between bodies in thermal contact.',
    examInsight: 'Heat flow direction is determined SOLELY by temperature difference, NOT by internal energy difference! Heat can spontaneously flow from a small hot body to an enormous cold body.',
    relatedIds: ['m1-thermal-equilibrium', 'm2-heat-definition'],
    dimensions: '[Θ]'
  },
  {
    id: 'm1-boundary-types',
    name: 'Diathermal versus Adiabatic Boundaries',
    module: 'Thermal Equilibrium and Zeroth Law',
    moduleId: 1,
    category: 'Thermodynamic Boundaries',
    type: 'rule',
    latex: '\\text{Diathermal: } \\delta Q \\neq 0, \\quad \\text{Adiabatic: } \\delta Q = 0',
    description: 'A diathermal wall allows heat energy to pass freely until thermal equilibrium is established. An adiabatic boundary strictly prevents all heat transfer across the system boundary.',
    variables: [
      { symbol: '\\delta Q', meaning: 'Heat transferred across the boundary', unit: 'J' }
    ],
    validity: [
      'Adiabatic isolation is an ideal limiting condition (perfect vacuum dewar / perfect insulator)',
      'Diathermal boundary allows thermal relaxation'
    ],
    whenToUse: 'Use to classify system boundary conditions in First Law and thermodynamic process calculations.',
    examInsight: 'An adiabatic boundary prevents HEAT transfer (Q = 0), but does NOT prevent WORK (W ≠ 0) or TEMPERATURE CHANGE (ΔT ≠ 0)! Clamped adiabatic compression will heat a gas dramatically.',
    relatedIds: ['m3-adiabatic-first-law', 'm6-adiabatic-condition']
  },
  {
    id: 'm1-microscopic-vs-macroscopic',
    name: 'Microscopic Exchange in Thermal Equilibrium',
    module: 'Thermal Equilibrium and Zeroth Law',
    moduleId: 1,
    category: 'Equilibrium',
    type: 'rule',
    latex: '\\dot{Q}_{\\text{net}} = \\dot{Q}_{A \\to B} - \\dot{Q}_{B \\to A} = 0',
    description: 'Thermal equilibrium is a dynamic microscopic balance, not a static halt: energetic molecular collisions continuously exchange energy both ways across the boundary at equal rates.',
    variables: [
      { symbol: '\\dot{Q}_{\\text{net}}', meaning: 'Net macroscopic heat transfer rate', unit: 'W' }
    ],
    validity: [
      'Applies to classical and quantum statistical mechanical ensembles at equilibrium'
    ],
    whenToUse: 'Use to resolve IISER conceptual questions asking whether microscopic molecular collisions cease at thermal equilibrium.',
    examInsight: 'Never state that microscopic energy exchanges stop at thermal equilibrium. Microscopic collisions continue ceaselessly; only the macroscopic NET transfer vanishes.',
    relatedIds: ['m1-thermal-equilibrium', 'm2-internal-energy']
  },
  {
    id: 'm1-thermal-vs-mechanical-eq',
    name: 'Thermal versus Mechanical Equilibrium',
    module: 'Thermal Equilibrium and Zeroth Law',
    moduleId: 1,
    category: 'Equilibrium',
    type: 'rule',
    latex: '\\text{Thermal: } T_A = T_B, \\quad \\text{Mechanical: } p_A = p_B \\; (\\Sigma F = 0)',
    description: 'A system can satisfy mechanical equilibrium (balanced pressures, no bulk acceleration) without being in thermal equilibrium (differing temperatures), and vice versa.',
    variables: [
      { symbol: 'T', meaning: 'Temperature', unit: 'K' },
      { symbol: 'p', meaning: 'Pressure', unit: 'Pa' }
    ],
    validity: [
      'Full thermodynamic equilibrium requires thermal, mechanical, and chemical equilibrium simultaneously'
    ],
    whenToUse: 'Use to distinguish between a movable piston reaching pressure balance versus a diathermal wall reaching temperature balance.',
    examInsight: 'A thermally insulated piston separating gas at 300 K and 600 K can remain in perfect static mechanical equilibrium if both sides have equal pressure p, despite having unequal temperatures!',
    relatedIds: ['m1-thermal-equilibrium', 'm5-state-variables']
  },
  {
    id: 'm1-thermometry-basis',
    name: 'Theoretical Foundation of Thermometers',
    module: 'Thermal Equilibrium and Zeroth Law',
    moduleId: 1,
    category: 'Measurement',
    type: 'theorem',
    latex: '\\frac{X(T) - X_0}{X_{100} - X_0} = \\frac{t_C}{100}',
    description: 'Because any calibrated thermometer C shares a unique empirical temperature with system A when in thermal equilibrium, measurable physical properties X (resistance, column height, gas pressure) serve as temperature scales.',
    variables: [
      { symbol: 'X', meaning: 'Thermometric property reading', unit: 'arbitrary' },
      { symbol: 'X_0, X_{100}', meaning: 'Ice point and steam point fixed calibration readings', unit: 'arbitrary' },
      { symbol: 't_C', meaning: 'Celsius temperature', unit: '°C' }
    ],
    validity: [
      'Thermometer heat capacity must be negligibly small compared to system so it does not alter T',
      'Linear response of thermometric property over the measured range'
    ],
    whenToUse: 'Use to solve thermometer sensor calibration and temperature scale translation problems.',
    examInsight: 'A thermometer ALWAYS measures its OWN temperature! It only reflects the system temperature if sufficient time has elapsed for mutual thermal equilibrium to be established.',
    relatedIds: ['m1-zeroth-law'],
    dimensions: '[Θ]'
  },

  // ── MODULE 02: HEAT, INTERNAL ENERGY AND WORK ──────────────────────────────
  {
    id: 'm2-internal-energy',
    name: 'Thermodynamic Internal Energy',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'State Function',
    type: 'core',
    latex: 'U = \\sum E_{\\text{kinetic}} + \\sum E_{\\text{potential}}',
    description: 'Internal energy U is an extensive state function representing the total microscopic kinetic energy (translational, rotational, vibrational) and intermolecular potential energy of all particles within the system.',
    variables: [
      { symbol: 'U', meaning: 'Internal energy of the system', unit: 'J' }
    ],
    validity: [
      'Excludes macroscopic bulk kinetic energy (center-of-mass motion) and external potential energy (gravity)',
      'Defined strictly relative to a reference equilibrium ground state'
    ],
    whenToUse: 'Use when tracking the total energy stored within a thermodynamic system.',
    examInsight: 'Internal energy U is a STATE FUNCTION: the value of U depends solely on the current thermodynamic state (p, V, T), completely independent of the past history or process path!',
    relatedIds: ['m2-delta-u', 'm3-first-law'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm2-delta-u',
    name: 'Change in Internal Energy',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'State Function',
    type: 'core',
    latex: '\\Delta U = U_f - U_i = \\oint dU = 0',
    description: 'The net change in internal energy between any two equilibrium states depends only on initial and final states: ΔU is strictly path-independent, and over any closed cyclic path, ∮ dU = 0.',
    variables: [
      { symbol: '\\Delta U', meaning: 'Change in internal energy', unit: 'J' },
      { symbol: 'U_f, U_i', meaning: 'Final and initial internal energies', unit: 'J' }
    ],
    validity: [
      'Initial and final states must be well-defined thermodynamic equilibrium states',
      'Valid for ANY process: reversible, irreversible, quasistatic, or turbulent!'
    ],
    whenToUse: 'Use to calculate internal energy changes between known equilibrium states regardless of how complex the process was.',
    examInsight: 'Even if a gas undergoes violent, turbulent, irreversible free expansion, ΔU depends ONLY on initial and final temperatures: for an ideal gas, ΔU = n C_{V,m} (T_f - T_i) ALWAYS!',
    relatedIds: ['m2-internal-energy', 'm3-first-law', 'm4-ideal-gas-delta-u'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm2-heat-definition',
    name: 'Thermodynamic Heat Transfer',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Path Function',
    type: 'core',
    latex: 'Q = \\int \\delta Q \\quad (Q > 0 \\text{ into system}, \\; Q < 0 \\text{ out of system})',
    description: 'Heat is energy in transit across a system boundary solely driven by a temperature difference. Heat is NOT a property contained within a system: bodies contain internal energy, not heat.',
    variables: [
      { symbol: 'Q', meaning: 'Net heat transferred across system boundary', unit: 'J' }
    ],
    validity: [
      'Heat exists only during transfer across a boundary',
      'Path-dependent boundary quantity; δQ is an inexact differential'
    ],
    whenToUse: 'Use when tracking non-mechanical thermal energy exchanges across a system boundary.',
    examInsight: 'Never say "a body contains 500 J of heat"! Heat Q is a path function, not a state coordinate. Saying a system contains heat is as nonsensical as saying it contains work.',
    relatedIds: ['m2-internal-energy', 'm2-work-definition', 'm3-first-law'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm2-work-definition',
    name: 'Thermodynamic Boundary Work',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Path Function',
    type: 'core',
    latex: 'W_{\\text{by}} = \\int \\delta W_{\\text{by}} \\quad (W > 0 \\text{ by system}, \\; W < 0 \\text{ on system})',
    description: 'Work is energy transferred across a system boundary via macroscopic forces acting through generalized displacements (such as pressure acting against a moving piston).',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Work performed by the system on its surroundings', unit: 'J' }
    ],
    validity: [
      'Work exists only during transfer across a boundary',
      'Path-dependent quantity; δW is an inexact differential'
    ],
    whenToUse: 'Use when tracking mechanical energy exchanged across a boundary via macroscopic volume changes or moving shafts.',
    examInsight: 'Strict IISER sign convention: Expansion (dV > 0) means the gas does POSITIVE work on the surroundings (W_by > 0). Compression (dV < 0) means work is done ON the gas (W_by < 0).',
    relatedIds: ['m2-pv-work-differential', 'm3-first-law'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm2-pv-work-differential',
    name: 'Differential Quasistatic P-V Work',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Mechanical Work',
    type: 'equation',
    latex: '\\delta W_{\\text{by}} = p \\, dV',
    description: 'Infinitesimal mechanical work done by a simple compressible system as its boundary expands by volume dV against its internal equilibrium pressure p.',
    variables: [
      { symbol: '\\delta W_{\\text{by}}', meaning: 'Differential work done by system', unit: 'J' },
      { symbol: 'p', meaning: 'Thermodynamic equilibrium pressure of system', unit: 'Pa' },
      { symbol: 'dV', meaning: 'Differential change in volume', unit: 'm³' }
    ],
    validity: [
      'Quasistatic volume change with uniform pressure throughout system',
      'No non-PV work modes (electrical, magnetic, surface tension)'
    ],
    whenToUse: 'Use as the fundamental integrand for calculating mechanical work in quasistatic processes.',
    examInsight: 'Only valid if the process is QUASISTATIC so that system pressure p is well-defined throughout. For rapid nonequilibrium expansion against an external pressure, use δW = p_ext dV instead.',
    relatedIds: ['m2-general-pv-work', 'm2-work-external-pressure'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm2-general-pv-work',
    name: 'General Quasistatic P-V Work Integral',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Mechanical Work',
    type: 'equation',
    latex: 'W_{\\text{by}} = \\int_{V_i}^{V_f} p(V) \\, dV',
    description: 'The net work done by a fluid during a quasistatic volume change equals the signed area under the continuous path on a Pressure-Volume (P-V) indicator diagram.',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Total work done by the system', unit: 'J' },
      { symbol: 'V_i, V_f', meaning: 'Initial and final volumes', unit: 'm³' },
      { symbol: 'p(V)', meaning: 'System pressure as a function of volume along the path', unit: 'Pa' }
    ],
    validity: [
      'Quasistatic path represented as a continuous sequence of equilibrium states',
      'Volume is the single kinematic generalized displacement'
    ],
    whenToUse: 'Use to calculate work by evaluating the area under any defined path on a P-V diagram.',
    examInsight: 'Moving left-to-right (expansion, V_f > V_i) gives POSITIVE work. Moving right-to-left (compression, V_f < V_i) gives NEGATIVE work: the integration direction determines the sign!',
    relatedIds: ['m2-pv-work-differential', 'm2-pv-area-rule'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm2-work-external-pressure',
    name: 'Work Against Constant External Pressure',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Mechanical Work',
    type: 'equation',
    latex: 'W_{\\text{by}} = p_{\\text{ext}} (V_f - V_i) = p_{\\text{ext}} \\Delta V',
    description: 'Work done by a system expanding irreversibly or quasistatically against a constant opposing external ambient pressure p_ext.',
    variables: [
      { symbol: 'p_{\\text{ext}}', meaning: 'Constant external opposing pressure', unit: 'Pa' },
      { symbol: '\\Delta V', meaning: 'Net change in volume (V_f - V_i)', unit: 'm³' }
    ],
    validity: [
      'Constant external pressure throughout the boundary displacement',
      'Applies to both reversible and irreversible expansions (e.g. atmospheric expansion)'
    ],
    whenToUse: 'Use whenever a piston pushes against constant ambient atmospheric pressure or a constant weight.',
    examInsight: 'In irreversible rapid expansion, the gas pressure inside is NOT uniform, but the boundary work done ON the surroundings is STILL rigorously p_ext ΔV!',
    relatedIds: ['m2-general-pv-work', 'm8-constant-pext-work'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm2-isobaric-work',
    name: 'Constant-Pressure (Isobaric) Work',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Mechanical Work',
    type: 'equation',
    latex: 'W_{\\text{by}} = p (V_f - V_i) = p \\Delta V = n R \\Delta T',
    description: 'For a quasistatic process at constant system pressure p, the work integral evaluates directly to p ΔV. For an ideal gas, p ΔV equals n R ΔT.',
    variables: [
      { symbol: 'p', meaning: 'Constant system pressure', unit: 'Pa' },
      { symbol: '\\Delta V', meaning: 'Volume change V_f - V_i', unit: 'm³' },
      { symbol: 'n', meaning: 'Moles of ideal gas', unit: 'mol' },
      { symbol: '\\Delta T', meaning: 'Temperature change T_f - T_i', unit: 'K' }
    ],
    validity: [
      'Strictly constant pressure p throughout the process',
      'Ideal gas law applies for the n R ΔT substitution'
    ],
    whenToUse: 'Use to calculate work in any horizontal isobaric process line on a P-V diagram.',
    examInsight: 'For an ideal gas at constant pressure, work is directly proportional to temperature rise: W = n R (T_f - T_i). If temperature doubles at constant pressure, work done is positive and equals n R T_i.',
    relatedIds: ['m6-isobaric-work', 'm6-isobaric-heat'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm2-expansion-work-sign',
    name: 'Work in Expansion (V_f > V_i)',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Sign Convention',
    type: 'rule',
    latex: 'V_f > V_i \\iff \\Delta V > 0 \\implies W_{\\text{by}} > 0',
    description: 'Whenever a gas expands against positive external resistance, the system boundary pushes the surroundings outward, doing positive mechanical work on the environment.',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Work done by the system', unit: 'J' }
    ],
    validity: [
      'Expansion against positive opposing pressure (p > 0)'
    ],
    whenToUse: 'Use to establish the positive sign of work done during all expansion strokes.',
    examInsight: 'Gas expanding = positive work BY gas. Surroundings doing work on gas = negative work by gas.',
    relatedIds: ['m2-compression-work-sign', 'm3-first-law']
  },
  {
    id: 'm2-compression-work-sign',
    name: 'Work in Compression (V_f < V_i)',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Sign Convention',
    type: 'rule',
    latex: 'V_f < V_i \\iff \\Delta V < 0 \\implies W_{\\text{by}} < 0',
    description: 'During compression, the surroundings push inward on the system boundary, meaning the system performs negative work on the environment (positive work is done ON the system).',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Work done by the system', unit: 'J' }
    ],
    validity: [
      'Compression process with positive system pressure'
    ],
    whenToUse: 'Use to guarantee negative sign of W_by in compression strokes.',
    examInsight: 'In ΔU = Q - W_by, if the gas is compressed adiabatically (Q = 0, W_by < 0), then ΔU = -(-|W|) = +|W| > 0, meaning compression increases the internal energy and heats the gas!',
    relatedIds: ['m2-expansion-work-sign', 'm3-first-law']
  },
  {
    id: 'm2-isochoric-zero-work',
    name: 'Zero Boundary Work in Isochoric Process',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Mechanical Work',
    type: 'rule',
    latex: 'dV = 0 \\implies W_{pV} = \\int p \\, dV = 0',
    description: 'In any rigid closed vessel where volume remains strictly constant (dV = 0), mechanical pressure-volume boundary work is identically zero.',
    variables: [
      { symbol: 'W_{pV}', meaning: 'Pressure-volume boundary work', unit: 'J' }
    ],
    validity: [
      'Rigid boundary preventing volumetric expansion or contraction',
      'No non-PV work (e.g. no electric stirrer, shaft, or magnetic field)'
    ],
    whenToUse: 'Use in any constant-volume process to immediately set W = 0 in the First Law.',
    examInsight: 'Rigid tank means W = 0! Thus by First Law, ΔU = Q_V. Every single Joule of heat added goes directly into increasing internal energy.',
    relatedIds: ['m3-isochoric-first-law', 'm6-isochoric-condition'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm2-pv-area-rule',
    name: 'Area Under P-V Curve as Work',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Graphical Rule',
    type: 'rule',
    latex: 'W_{\\text{by}} = \\text{Signed Area Under Path on } p\\text{-}V \\text{ Diagram}',
    description: 'For any quasistatic process, the mechanical work done by the system equals the geometric area bounded by the path, the volume axis, and the initial/final volume vertical lines.',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Work done by system', unit: 'J' }
    ],
    validity: [
      'Quasistatic path plotted with pressure on vertical axis and volume on horizontal axis',
      'Area is positive if traced left-to-right (expansion), negative if right-to-left (compression)'
    ],
    whenToUse: 'Use to evaluate work visually from linear, trapezoidal, or polygonal P-V graphs without formal calculus integration.',
    examInsight: 'For linear paths on P-V graphs (straight line from (V_1, p_1) to (V_2, p_2)), the work is simply the area of a trapezoid: W = \\frac{p_1 + p_2}{2}(V_2 - V_1)!',
    relatedIds: ['m2-general-pv-work', 'm2-cyclic-work-integral'],
    isHighYield: true
  },
  {
    id: 'm2-state-vs-path',
    name: 'State Functions versus Path Quantities',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Foundational Concepts',
    type: 'rule',
    latex: 'dU \\; (\\text{Exact Differential}) \\quad \\text{vs} \\quad \\delta Q, \\; \\delta W \\; (\\text{Inexact Differentials})',
    description: 'State functions (U, p, V, T, H, S) depend solely on the equilibrium state and have exact differentials (∮ dU = 0). Heat and work are path functions: their values depend on the trajectory connecting states (∮ δW ≠ 0, ∮ δQ ≠ 0).',
    variables: [
      { symbol: 'U', meaning: 'State function (internal energy)', unit: 'J' },
      { symbol: 'Q, W', meaning: 'Path-dependent boundary transfers', unit: 'J' }
    ],
    validity: [
      'Fundamental thermodynamic distinction applicable to all processes'
    ],
    whenToUse: 'Use to resolve theoretical IISER multiple-choice questions regarding path dependence.',
    examInsight: 'You CANNOT write "ΔQ" or "ΔW" — heat and work do not have "initial" and "final" values! You write Q and W. You DO write ΔU, Δp, ΔV, ΔT.',
    relatedIds: ['m2-internal-energy', 'm3-first-law']
  },
  {
    id: 'm2-cyclic-work-integral',
    name: 'Net Work in a Thermodynamic Cycle',
    module: 'Heat, Internal Energy and Work',
    moduleId: 2,
    category: 'Cyclic Processes',
    type: 'equation',
    latex: 'W_{\\text{net}} = \\oint p \\, dV = \\text{Enclosed Area of } p\\text{-}V \\text{ Loop}',
    description: 'In any complete cyclic process, the net work performed equals the enclosed area of the closed loop on the P-V diagram. Clockwise loops produce positive net work (heat engines); counterclockwise loops absorb net work (refrigerators).',
    variables: [
      { symbol: 'W_{\\text{net}}', meaning: 'Net work done over one complete cycle', unit: 'J' }
    ],
    validity: [
      'Closed quasistatic loop returning to the exact initial thermodynamic state',
      'Sign convention: Clockwise = +Area (Engine), Counterclockwise = -Area (Refrigerator)'
    ],
    whenToUse: 'Use to compute net cycle work for triangular, rectangular, or elliptical P-V loops.',
    examInsight: 'CLOCKWISE = Heat Engine producing net positive work! COUNTERCLOCKWISE = Refrigerator/Heat Pump requiring net work input from surroundings.',
    relatedIds: ['m6-cyclic-condition', 'm7-engine-energy-balance'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },

  // ── MODULE 03: FIRST LAW OF THERMODYNAMICS ─────────────────────────────────
  {
    id: 'm3-first-law',
    name: 'First Law of Thermodynamics',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Energy Conservation',
    type: 'conservation',
    latex: '\\Delta U = Q - W_{\\text{by}}',
    description: 'Fundamental statement of conservation of energy for a closed system: the net increase in internal energy equals the net heat added to the system minus the net work performed by the system on its surroundings.',
    variables: [
      { symbol: '\\Delta U', meaning: 'Change in internal energy', unit: 'J' },
      { symbol: 'Q', meaning: 'Heat added to the system', unit: 'J' },
      { symbol: 'W_{\\text{by}}', meaning: 'Work done by the system', unit: 'J' }
    ],
    validity: [
      'Closed system (no mass transfer across boundary)',
      'Consistent sign convention: Q into system (+), W by system (+)'
    ],
    whenToUse: 'Use as the universal energy balance equation for ANY thermodynamic process.',
    examInsight: 'CRITICAL SIGN CHECK: If work is done ON the system (W_on), then W_by = -W_on, and the equation becomes ΔU = Q + W_on. Always verify which convention a problem is using!',
    relatedIds: ['m3-differential-first-law', 'm3-heat-from-first-law'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-differential-first-law',
    name: 'Differential First Law of Thermodynamics',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Energy Conservation',
    type: 'conservation',
    latex: 'dU = \\delta Q - \\delta W_{\\text{by}} = \\delta Q - p \\, dV',
    description: 'Infinitesimal statement of energy conservation for a quasistatic process of a simple compressible closed system.',
    variables: [
      { symbol: 'dU', meaning: 'Exact differential of internal energy', unit: 'J' },
      { symbol: '\\delta Q', meaning: 'Inexact differential of heat transfer', unit: 'J' },
      { symbol: '\\delta W_{\\text{by}}', meaning: 'Inexact differential of work done', unit: 'J' },
      { symbol: 'p', meaning: 'System pressure', unit: 'Pa' },
      { symbol: 'dV', meaning: 'Volume differential', unit: 'm³' }
    ],
    validity: [
      'Quasistatic mechanical work (p dV)',
      'Closed simple compressible system'
    ],
    whenToUse: 'Use when deriving thermodynamic relations, heat capacities, and process curves.',
    examInsight: 'Notice the difference in notation: dU is an exact differential (state function), whereas δQ and δW are inexact differentials (path functions).',
    relatedIds: ['m3-first-law', 'm2-pv-work-differential'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm3-heat-from-first-law',
    name: 'Heat Supplied from First Law',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Energy Conservation',
    type: 'equation',
    latex: 'Q = \\Delta U + W_{\\text{by}}',
    description: 'Total heat energy absorbed by a system serves two distinct purposes: increasing the microscopic internal energy (ΔU) and performing macroscopic work on the surroundings (W_by).',
    variables: [
      { symbol: 'Q', meaning: 'Heat added to system', unit: 'J' },
      { symbol: '\\Delta U', meaning: 'Internal energy increase', unit: 'J' },
      { symbol: 'W_{\\text{by}}', meaning: 'Work done by system', unit: 'J' }
    ],
    validity: [
      'Closed system with no mass exchange'
    ],
    whenToUse: 'Use to calculate heat required when internal energy change and work are known.',
    examInsight: 'In an isobaric ideal gas expansion, heat Q splits between ΔU and W: for a monatomic gas, ΔU gets 60% (3/5 Q) and W gets 40% (2/5 Q)!',
    relatedIds: ['m3-first-law', 'm6-isobaric-heat-split'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-work-from-first-law',
    name: 'Work Done from First Law',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Energy Conservation',
    type: 'equation',
    latex: 'W_{\\text{by}} = Q - \\Delta U',
    description: 'Work done by a system equals the heat absorbed minus the energy retained within the system as internal energy increase.',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Work performed by system', unit: 'J' },
      { symbol: 'Q', meaning: 'Heat absorbed', unit: 'J' },
      { symbol: '\\Delta U', meaning: 'Internal energy increase', unit: 'J' }
    ],
    validity: [
      'Closed system energy balance'
    ],
    whenToUse: 'Use when work cannot be easily integrated from p dV (e.g. unknown process path) but Q and ΔU are known.',
    examInsight: 'Extremely powerful shortcut: you do NOT need to know the path integral to find work if you know Q and the initial/final temperatures (which give ΔU)!',
    relatedIds: ['m3-first-law'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-isochoric-first-law',
    name: 'First Law for Isochoric Process',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Special Cases',
    type: 'equation',
    latex: 'W_{\\text{by}} = 0 \\implies \\Delta U = Q_V = n C_{V,m} \\Delta T',
    description: 'In a constant-volume process, zero boundary work is performed, so all heat supplied goes entirely into increasing the system internal energy.',
    variables: [
      { symbol: 'Q_V', meaning: 'Heat absorbed at constant volume', unit: 'J' },
      { symbol: '\\Delta U', meaning: 'Internal energy change', unit: 'J' }
    ],
    validity: [
      'Rigid vessel (dV = 0)',
      'Ideal gas with constant C_{V,m}'
    ],
    whenToUse: 'Use whenever a process takes place in a closed rigid container.',
    examInsight: 'Because Q_V = ΔU, measuring heat in a bomb calorimeter at constant volume gives the exact internal energy change ΔU directly.',
    relatedIds: ['m2-isochoric-zero-work', 'm4-ideal-gas-delta-u'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-adiabatic-first-law',
    name: 'First Law for Adiabatic Process',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Special Cases',
    type: 'equation',
    latex: 'Q = 0 \\implies \\Delta U = -W_{\\text{by}} \\iff W_{\\text{by}} = -\\Delta U',
    description: 'In an adiabatic process (perfectly insulated boundary, Q = 0), work done by the system is produced strictly at the expense of its own internal energy.',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Work done by system', unit: 'J' },
      { symbol: '\\Delta U', meaning: 'Internal energy change', unit: 'J' }
    ],
    validity: [
      'Thermally insulated boundary (Q = 0)',
      'Applies to both reversible and irreversible adiabatic processes'
    ],
    whenToUse: 'Use for all insulated cylinders, rapid expansions/compressions, or sound waves.',
    examInsight: 'If an adiabatic expansion does 300 J of work, ΔU MUST be -300 J! The gas cools down because it paid for the expansion work using its internal kinetic energy.',
    relatedIds: ['m6-adiabatic-work-delta-u', 'm6-reversible-adiabatic-work'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-cyclic-first-law',
    name: 'First Law for Cyclic Process',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Special Cases',
    type: 'equation',
    latex: '\\Delta U_{\\text{cycle}} = 0 \\implies Q_{\\text{net}} = W_{\\text{net}}',
    description: 'Because internal energy is a state function, a system returning to its initial thermodynamic state has ΔU = 0. Therefore, the net heat absorbed over the cycle equals the net work done by the system.',
    variables: [
      { symbol: 'Q_{\\text{net}}', meaning: 'Net heat absorbed over the complete cycle (Q_H - Q_C)', unit: 'J' },
      { symbol: 'W_{\\text{net}}', meaning: 'Net work done over the complete cycle', unit: 'J' }
    ],
    validity: [
      'Complete thermodynamic cycle returning to identical initial state (p_i, V_i, T_i)'
    ],
    whenToUse: 'Use for all heat engine and refrigerator cycle balances.',
    examInsight: 'For ANY complete cycle, ΔU = 0 ALWAYS. If a question asks for the internal energy change of a gas over 10 complete Carnot cycles, the answer is ZERO!',
    relatedIds: ['m2-cyclic-work-integral', 'm7-engine-energy-balance'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-isothermal-ideal-gas-first-law',
    name: 'First Law for Isothermal Ideal Gas',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Special Cases',
    type: 'equation',
    latex: '\\Delta T = 0 \\implies \\Delta U = 0 \\implies Q = W_{\\text{by}}',
    description: 'For an ideal gas, internal energy depends only on temperature (U = U(T)). Therefore, an isothermal process has ΔU = 0, meaning all heat absorbed is converted into boundary work.',
    variables: [
      { symbol: 'Q', meaning: 'Heat absorbed by gas', unit: 'J' },
      { symbol: 'W_{\\text{by}}', meaning: 'Work done by gas', unit: 'J' }
    ],
    validity: [
      'Strictly ideal gas (intermolecular potential energy is zero)',
      'Constant temperature T throughout process'
    ],
    whenToUse: 'Use for all constant-temperature expansions and compressions of ideal gases.',
    examInsight: 'WARNING: ΔU = 0 for isothermal process is true for IDEAL GASES ONLY! For real gases or phase changes (e.g. boiling water at 100 °C), T is constant but ΔU ≠ 0 because intermolecular potential energy changes.',
    relatedIds: ['m6-isothermal-work', 'm5-joule-law'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-workless-heating',
    name: 'Workless Heating and Rigid Enclosures',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Special Cases',
    type: 'equation',
    latex: 'W_{\\text{by}} = 0 \\implies \\Delta U = Q',
    description: 'When no work modes operate on the system boundary, any heat transferred produces an identical change in internal energy.',
    variables: [
      { symbol: 'Q', meaning: 'Heat transferred', unit: 'J' },
      { symbol: '\\Delta U', meaning: 'Internal energy change', unit: 'J' }
    ],
    validity: [
      'Zero boundary displacement and zero shaft/electrical work'
    ],
    whenToUse: 'Use for heating solids, liquids in rigid vessels, or electric heating coils.',
    relatedIds: ['m3-isochoric-first-law']
  },
  {
    id: 'm3-work-without-heat',
    name: 'Work Production Without Heat',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Special Cases',
    type: 'equation',
    latex: 'Q = 0 \\implies W_{\\text{by}} = -\\Delta U',
    description: 'In the absence of heat exchange, work can only be generated by depleting the stored internal energy of the working substance.',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Work done by system', unit: 'J' },
      { symbol: '\\Delta U', meaning: 'Internal energy decrease (-ΔU)', unit: 'J' }
    ],
    validity: [
      'Adiabatic enclosure (Q = 0)'
    ],
    whenToUse: 'Use for power generation in adiabatic turbines and expanding pistons.',
    relatedIds: ['m3-adiabatic-first-law']
  },
  {
    id: 'm3-energy-conservation-limit',
    name: 'First Law Energy Conservation Scope',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Theoretical Principle',
    type: 'rule',
    latex: '\\Delta E_{\\text{universe}} = \\Delta E_{\\text{system}} + \\Delta E_{\\text{surroundings}} = 0',
    description: 'The First Law establishes total energy conservation between system and surroundings. However, it places NO restrictions on the direction of energy flow: a process converting 100% of heat into work satisfies the First Law but violates the Second Law!',
    variables: [
      { symbol: 'E_{\\text{universe}}', meaning: 'Total energy of isolated universe', unit: 'J' }
    ],
    validity: [
      'Universal conservation of energy'
    ],
    whenToUse: 'Use to explain why the First Law is necessary but insufficient to predict spontaneous physical processes.',
    examInsight: 'The First Law permits heat to flow spontaneously from cold to hot as long as energy is conserved! It requires the SECOND LAW to forbid spontaneous reverse heat flow.',
    relatedIds: ['m7-kelvin-planck', 'm7-clausius-statement'],
    isHighYield: true
  },
  {
    id: 'm3-sign-convention-summary',
    name: 'Comprehensive First Law Sign Convention Table',
    module: 'First Law of Thermodynamics',
    moduleId: 3,
    category: 'Sign Convention',
    type: 'rule',
    latex: 'Q > 0 \\; (\\text{in}), \\quad W_{\\text{by}} > 0 \\; (\\text{out}), \\quad \\Delta U > 0 \\; (\\text{increase})',
    description: 'Standard physics convention: Heat absorbed into system is positive (+Q). Heat rejected is negative (-Q). Work done BY system is positive (+W). Work done ON system is negative (-W). Internal energy increase is positive (+ΔU).',
    variables: [
      { symbol: 'Q, W, \\Delta U', meaning: 'Thermodynamic energy quantities', unit: 'J' }
    ],
    validity: [
      'Consistent across all modules of this chapter'
    ],
    whenToUse: 'Use as the quick-check verification before submitting any calculation.',
    examInsight: 'Remember: Gas EXPANDING does POSITIVE work W_by. Heat ENTERING is POSITIVE Q. Internal energy rising is POSITIVE ΔU.',
    relatedIds: ['m3-first-law'],
    isHighYield: true
  },

  // ── MODULE 04: SPECIFIC HEAT CAPACITY ──────────────────────────────────────
  {
    id: 'm4-heat-capacity-general',
    name: 'General Heat Capacity',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Heat Capacity',
    type: 'core',
    latex: 'C = \\lim_{\\Delta T \\to 0} \\frac{\\delta Q}{\\Delta T} = \\frac{\\delta Q}{dT}',
    description: 'The extensive heat capacity of a body is the ratio of heat transferred to the resulting infinitesimal temperature change along a specified thermodynamic path.',
    variables: [
      { symbol: 'C', meaning: 'Total extensive heat capacity', unit: 'J/K' },
      { symbol: '\\delta Q', meaning: 'Heat transferred along path', unit: 'J' },
      { symbol: 'dT', meaning: 'Temperature change', unit: 'K' }
    ],
    validity: [
      'The process path must be specified because heat capacity is path-dependent',
      'For isothermal process (dT = 0), C = ∞; for adiabatic process (δQ = 0), C = 0'
    ],
    whenToUse: 'Use when analyzing general heat capacities along non-standard paths.',
    examInsight: 'Heat capacity can take ANY value from -∞ to +∞! For adiabatic expansion, C = 0. For isothermal expansion, C = ∞. In polytropic processes, C can even be negative!',
    relatedIds: ['m4-mass-specific-heat', 'm4-molar-heat-capacity'],
    dimensions: '[M L² T⁻² Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-mass-specific-heat',
    name: 'Mass-Specific Heat Capacity',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Heat Capacity',
    type: 'core',
    latex: 'c = \\frac{Q}{m \\, \\Delta T} \\iff Q = m c \\Delta T',
    description: 'Heat capacity per unit mass: the heat required to raise the temperature of 1 kilogram of a substance by 1 Kelvin along a specified process path.',
    variables: [
      { symbol: 'c', meaning: 'Specific heat capacity', unit: 'J/(kg·K)' },
      { symbol: 'm', meaning: 'Mass of substance', unit: 'kg' },
      { symbol: 'Q', meaning: 'Heat transferred', unit: 'J' },
      { symbol: '\\Delta T', meaning: 'Temperature change', unit: 'K or °C' }
    ],
    validity: [
      'Substance remains in a single phase without state change',
      'Specific heat approximately constant over the temperature interval'
    ],
    whenToUse: 'Use for sensible heating and calorimetry calculations involving solids and liquids.',
    examInsight: 'Never confuse mass-specific heat c (J/(kg·K)) with molar heat capacity C_m (J/(mol·K))! Liquid water has c ≈ 4184 J/(kg·K), but C_m ≈ 75.3 J/(mol·K).',
    relatedIds: ['m4-molar-heat-capacity'],
    dimensions: '[L² T⁻² Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-molar-heat-capacity',
    name: 'Molar Heat Capacity',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Heat Capacity',
    type: 'core',
    latex: 'C_m = \\frac{Q}{n \\, \\Delta T} \\iff Q = n C_m \\Delta T',
    description: 'Heat capacity per mole: the amount of heat energy required to raise the temperature of 1 mole of a substance by 1 Kelvin along a specified process path.',
    variables: [
      { symbol: 'C_m', meaning: 'Molar heat capacity', unit: 'J/(mol·K)' },
      { symbol: 'n', meaning: 'Amount of substance', unit: 'mol' },
      { symbol: 'Q', meaning: 'Heat transferred', unit: 'J' },
      { symbol: '\\Delta T', meaning: 'Temperature change', unit: 'K' }
    ],
    validity: [
      'Specified process path (e.g. constant volume C_{V,m} or constant pressure C_{P,m})'
    ],
    whenToUse: 'Use for all gas thermodynamic process calculations where quantity is given in moles.',
    examInsight: 'Molar heat capacity relates to mass-specific heat by C_m = M_molar × c, where M_molar is the molar mass in kg/mol.',
    relatedIds: ['m4-cv-molar', 'm4-cp-molar'],
    dimensions: '[M L² T⁻² Θ⁻¹ N⁻¹]'
  },
  {
    id: 'm4-cv-molar',
    name: 'Constant-Volume Molar Heat Capacity (C_{V,m})',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Heat Capacity',
    type: 'core',
    latex: 'C_{V,m} = \\frac{1}{n} \\left(\\frac{\\partial U}{\\partial T}\\right)_V',
    description: 'Molar heat capacity at constant volume: the rate of change of internal energy with temperature for one mole of substance held at constant volume.',
    variables: [
      { symbol: 'C_{V,m}', meaning: 'Molar heat capacity at constant volume', unit: 'J/(mol·K)' },
      { symbol: 'U', meaning: 'Internal energy', unit: 'J' },
      { symbol: 'n', meaning: 'Moles of substance', unit: 'mol' }
    ],
    validity: [
      'Fundamental thermodynamic definition for any closed simple compressible substance'
    ],
    whenToUse: 'Use to connect internal energy change to temperature change.',
    examInsight: 'For an IDEAL GAS, because U depends only on T, the partial derivative equals the total derivative: dU = n C_{V,m} dT holds for ALL processes, not just constant-volume ones!',
    relatedIds: ['m4-ideal-gas-delta-u', 'm4-cp-molar'],
    dimensions: '[M L² T⁻² Θ⁻¹ N⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-ideal-gas-delta-u',
    name: 'Ideal Gas Internal Energy Change',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'State Function',
    type: 'core',
    latex: '\\Delta U = n C_{V,m} \\Delta T = \\frac{n R \\Delta T}{\\gamma - 1} = \\frac{\\Delta(pV)}{\\gamma - 1}',
    description: 'The internal energy change of a fixed mass of ideal gas with constant heat capacities depends STRICTLY on temperature change, regardless of whether the process is isobaric, adiabatic, or non-quasistatic.',
    variables: [
      { symbol: '\\Delta U', meaning: 'Change in internal energy', unit: 'J' },
      { symbol: 'n', meaning: 'Number of moles', unit: 'mol' },
      { symbol: 'C_{V,m}', meaning: 'Constant-volume molar heat capacity', unit: 'J/(mol·K)' },
      { symbol: '\\Delta T', meaning: 'Temperature change (T_f - T_i)', unit: 'K' },
      { symbol: '\\gamma', meaning: 'Adiabatic index C_P/C_V', unit: 'dimensionless' }
    ],
    validity: [
      'Ideal gas model (Joule law U = U(T))',
      'Constant heat capacities over the temperature interval'
    ],
    whenToUse: 'Use to calculate ΔU for ANY process of an ideal gas whenever initial and final states are known.',
    examInsight: 'MOST FREQUENT EXAM MISTAKE: Students hesitate to use ΔU = n C_{V,m} ΔT for isobaric or adiabatic processes because they think C_V only applies to isochoric processes! It applies to ALL ideal gas processes.',
    relatedIds: ['m4-cv-molar', 'm3-first-law', 'm4-heat-capacities-from-gamma'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm4-enthalpy-definition',
    name: 'Enthalpy Definition',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'State Function',
    type: 'core',
    latex: 'H = U + pV',
    description: 'Enthalpy H is a composite extensive state function representing internal energy plus the flow work required to displace the surroundings to accommodate the system volume.',
    variables: [
      { symbol: 'H', meaning: 'Enthalpy', unit: 'J' },
      { symbol: 'U', meaning: 'Internal energy', unit: 'J' },
      { symbol: 'p', meaning: 'Pressure', unit: 'Pa' },
      { symbol: 'V', meaning: 'Volume', unit: 'm³' }
    ],
    validity: [
      'Rigorous thermodynamic state function for any equilibrium state'
    ],
    whenToUse: 'Use when analyzing constant-pressure heat transfer, where Q_P = ΔH.',
    examInsight: 'For an ideal gas, H = U + nRT: since U depends only on T, enthalpy H ALSO depends solely on temperature!',
    relatedIds: ['m4-cp-molar', 'm2-internal-energy'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm4-cp-molar',
    name: 'Constant-Pressure Molar Heat Capacity (C_{P,m})',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Heat Capacity',
    type: 'core',
    latex: 'C_{P,m} = \\frac{1}{n} \\left(\\frac{\\partial H}{\\partial T}\\right)_p',
    description: 'Molar heat capacity at constant pressure: the heat energy required to raise the temperature of 1 mole of substance by 1 Kelvin while keeping pressure constant.',
    variables: [
      { symbol: 'C_{P,m}', meaning: 'Molar heat capacity at constant pressure', unit: 'J/(mol·K)' },
      { symbol: 'H', meaning: 'Enthalpy', unit: 'J' }
    ],
    validity: [
      'Constant-pressure heating path (dp = 0)',
      'For constant pressure with PV-work only, Q_P = n C_{P,m} ΔT = ΔH'
    ],
    whenToUse: 'Use for heating gases in open containers or movable pistons under constant external pressure.',
    examInsight: 'C_P is ALWAYS strictly greater than C_V for an ordinary gas because at constant pressure, heat must not only raise internal energy (ΔU) but ALSO perform expansion work (p ΔV) against the surroundings!',
    relatedIds: ['m4-mayer-relation', 'm4-cv-molar'],
    dimensions: '[M L² T⁻² Θ⁻¹ N⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-mayer-relation',
    name: "Mayer's Relation for Ideal Gases",
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Heat Capacity',
    type: 'theorem',
    latex: 'C_{P,m} - C_{V,m} = R',
    description: 'Fundamental relationship between constant-pressure and constant-volume molar heat capacities for an ideal gas: the difference exactly equals the universal molar gas constant R.',
    variables: [
      { symbol: 'C_{P,m}', meaning: 'Molar heat capacity at constant pressure', unit: 'J/(mol·K)' },
      { symbol: 'C_{V,m}', meaning: 'Molar heat capacity at constant volume', unit: 'J/(mol·K)' },
      { symbol: 'R', meaning: 'Universal gas constant (8.31446 J/(mol·K))', unit: 'J/(mol·K)' }
    ],
    validity: [
      'Strictly valid for IDEAL GASES',
      'Both heat capacities must be in molar units (J/(mol·K))'
    ],
    whenToUse: 'Use to calculate C_{P,m} given C_{V,m} (or vice-versa) for any ideal gas.',
    examInsight: 'PHYSICAL MEANING: The extra R represents the expansion work done per mole per Kelvin at constant pressure: p ΔV = n R ΔT => work per mole per Kelvin is R!',
    relatedIds: ['m4-mass-specific-mayer', 'm4-gamma-ratio'],
    dimensions: '[M L² T⁻² Θ⁻¹ N⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-mass-specific-mayer',
    name: 'Mass-Specific Mayer Relation',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Heat Capacity',
    type: 'equation',
    latex: 'c_p - c_v = \\frac{R}{M_{\\text{molar}}} = R_s',
    description: 'Mayer relation expressed for mass-specific heat capacities: the difference equals the specific gas constant R_s = R / M_molar.',
    variables: [
      { symbol: 'c_p, c_v', meaning: 'Specific heat capacities per unit mass', unit: 'J/(kg·K)' },
      { symbol: 'M_{\\text{molar}}', meaning: 'Molar mass of the gas', unit: 'kg/mol' },
      { symbol: 'R_s', meaning: 'Specific gas constant for that particular gas', unit: 'J/(kg·K)' }
    ],
    validity: [
      'Ideal gas model with mass in kilograms'
    ],
    whenToUse: 'Use when specific heats are provided in J/(kg·K) or cal/(g·K).',
    examInsight: 'Watch your units! If c_p and c_v are in J/(kg·K), c_p - c_v is NOT R (8.314), but R / M_molar. For air (M ≈ 0.029 kg/mol), R_s ≈ 287 J/(kg·K).',
    relatedIds: ['m4-mayer-relation'],
    dimensions: '[L² T⁻² Θ⁻¹]'
  },
  {
    id: 'm4-gamma-ratio',
    name: 'Adiabatic Index (Heat Capacity Ratio γ)',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Heat Capacity',
    type: 'core',
    latex: '\\gamma = \\frac{C_{P,m}}{C_{V,m}} = \\frac{c_p}{c_v} > 1',
    description: 'Dimensionless ratio of constant-pressure to constant-volume heat capacity. Governs the slope of adiabatic processes on P-V diagrams and the speed of sound in gases.',
    variables: [
      { symbol: '\\gamma', meaning: 'Adiabatic index / heat capacity ratio', unit: 'dimensionless' },
      { symbol: 'C_P, C_V', meaning: 'Heat capacities at constant pressure and volume', unit: 'J/(mol·K)' }
    ],
    validity: [
      'Always strictly greater than 1 for all ordinary gases',
      'For monatomic gas: γ = 5/3 ≈ 1.67; for rigid diatomic gas: γ = 7/5 = 1.40'
    ],
    whenToUse: 'Use in all reversible adiabatic process calculations and sound speed equations.',
    examInsight: 'γ is DIMENSIONLESS. As molecular complexity increases (more degrees of freedom), γ decreases toward 1: γ_monatomic (1.67) > γ_diatomic (1.40) > γ_polyatomic (1.33).',
    relatedIds: ['m4-heat-capacities-from-gamma', 'm6-reversible-adiabatic-pv'],
    dimensions: '[1]',
    isHighYield: true
  },
  {
    id: 'm4-heat-capacities-from-gamma',
    name: 'Heat Capacities Expressed via Gamma',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Heat Capacity',
    type: 'equation',
    latex: 'C_{V,m} = \\frac{R}{\\gamma - 1}, \\quad C_{P,m} = \\frac{\\gamma R}{\\gamma - 1}',
    description: 'Algebraic inversion of Mayer relation and adiabatic index expressing molar heat capacities purely in terms of γ and R.',
    variables: [
      { symbol: 'C_{V,m}, C_{P,m}', meaning: 'Molar heat capacities', unit: 'J/(mol·K)' },
      { symbol: '\\gamma', meaning: 'Heat capacity ratio', unit: 'dimensionless' },
      { symbol: 'R', meaning: 'Universal gas constant', unit: 'J/(mol·K)' }
    ],
    validity: [
      'Ideal gas model with γ > 1'
    ],
    whenToUse: 'Use whenever a problem specifies γ (e.g. γ = 1.4) and you need C_V or C_P to compute internal energy or heat.',
    examInsight: 'Essential shortcut: If an unknown gas has γ = 1.4, immediately write C_V = R / 0.4 = 2.5R, and C_P = 1.4 × 2.5R = 3.5R!',
    relatedIds: ['m4-mayer-relation', 'm4-gamma-ratio'],
    dimensions: '[M L² T⁻² Θ⁻¹ N⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-monatomic-ideal-gas',
    name: 'Monatomic Ideal Gas Heat Capacities',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Molecular Models',
    type: 'equation',
    latex: 'C_{V,m} = \\frac{3}{2}R, \\quad C_{P,m} = \\frac{5}{2}R, \\quad \\gamma = \\frac{5}{3} \\approx 1.667',
    description: 'Theoretical heat capacities for a classical monatomic gas (He, Ne, Ar, Kr) possessing strictly 3 translational degrees of freedom with zero rotational or vibrational modes.',
    variables: [
      { symbol: 'C_{V,m}', meaning: 'Molar heat capacity (12.47 J/(mol·K))', unit: 'J/(mol·K)' },
      { symbol: 'C_{P,m}', meaning: 'Molar heat capacity (20.79 J/(mol·K))', unit: 'J/(mol·K)' },
      { symbol: '\\gamma', meaning: 'Ratio 5/3 = 1.667', unit: 'dimensionless' }
    ],
    validity: [
      'Noble gases and monatomic vapors',
      'Valid over a broad temperature range until electronic excitation occurs at very high T'
    ],
    whenToUse: 'Use for all noble gases (Helium, Argon, Neon) in thermodynamic processes.',
    examInsight: 'Internal energy for a monatomic ideal gas is simply U = 3/2 n R T. Work in isobaric expansion is W = n R ΔT = 2/3 ΔU.',
    relatedIds: ['m4-diatomic-ideal-gas', 'm4-degrees-of-freedom'],
    isHighYield: true
  },
  {
    id: 'm4-diatomic-ideal-gas',
    name: 'Diatomic Ideal Gas Heat Capacities (Rigid Rotor)',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Molecular Models',
    type: 'equation',
    latex: 'C_{V,m} = \\frac{5}{2}R, \\quad C_{P,m} = \\frac{7}{2}R, \\quad \\gamma = \\frac{7}{5} = 1.40',
    description: 'Heat capacities for diatomic gases (N₂, O₂, H₂, air) at room temperature, where 3 translational and 2 rotational degrees of freedom are fully active, while vibrational modes remain frozen in their quantum ground state.',
    variables: [
      { symbol: 'C_{V,m}', meaning: 'Molar heat capacity (20.79 J/(mol·K))', unit: 'J/(mol·K)' },
      { symbol: 'C_{P,m}', meaning: 'Molar heat capacity (29.10 J/(mol·K))', unit: 'J/(mol·K)' },
      { symbol: '\\gamma', meaning: 'Ratio 7/5 = 1.40', unit: 'dimensionless' }
    ],
    validity: [
      'Diatomic molecules at standard room temperatures (approx 250 K to 600 K)',
      'At high temperatures (> 1000 K), vibrational modes unfreeze, adding +R to C_V (becoming 7/2 R, γ = 9/7 ≈ 1.29)'
    ],
    whenToUse: 'Use for Air, N₂, O₂, CO in standard thermodynamic problems.',
    examInsight: 'AIR is diatomic! Unless specified otherwise, air has γ = 1.4, C_V = 2.5R, C_P = 3.5R.',
    relatedIds: ['m4-monatomic-ideal-gas', 'm4-degrees-of-freedom'],
    isHighYield: true
  },
  {
    id: 'm4-degrees-of-freedom',
    name: 'Equipartition Degrees of Freedom Formula',
    module: 'Specific Heat Capacity',
    moduleId: 4,
    category: 'Molecular Models',
    type: 'equation',
    latex: 'C_{V,m} = \\frac{f}{2}R, \\quad C_{P,m} = \\frac{f+2}{2}R, \\quad \\gamma = 1 + \\frac{2}{f} = \\frac{f+2}{f}',
    description: 'Classical equipartition theorem: each active quadratic degree of freedom f contributes 1/2 R per mole to the constant-volume heat capacity.',
    variables: [
      { symbol: 'f', meaning: 'Number of active quadratic degrees of freedom', unit: 'integer' },
      { symbol: '\\gamma', meaning: 'Heat capacity ratio (f+2)/f', unit: 'dimensionless' }
    ],
    validity: [
      'Classical limit where k_B T is much greater than quantum energy level spacing'
    ],
    whenToUse: 'Use to determine heat capacities and γ for any gas when the degrees of freedom f are specified.',
    examInsight: 'If a problem states "a gas has 6 degrees of freedom (non-linear polyatomic)", immediately plug in f = 6: C_V = 3R, C_P = 4R, γ = 8/6 = 4/3 ≈ 1.33.',
    relatedIds: ['m4-monatomic-ideal-gas', 'm4-diatomic-ideal-gas'],
    isHighYield: true
  },

  // ── MODULE 05: THERMODYNAMIC STATE VARIABLES AND EQUATION OF STATE ──────────
  {
    id: 'm5-state-variables',
    name: 'Thermodynamic State Variables',
    module: 'Thermodynamic State Variables and Equation of State',
    moduleId: 5,
    category: 'Foundations',
    type: 'core',
    latex: '\\text{Equilibrium State: } (p, \\; V, \\; T, \\; n, \\; U)',
    description: 'An equilibrium thermodynamic state of a simple compressible system is completely and uniquely specified by a set of macroscopic state variables, of which any two independent intensive or extensive variables determine the rest.',
    variables: [
      { symbol: 'p', meaning: 'Pressure', unit: 'Pa' },
      { symbol: 'V', meaning: 'Volume', unit: 'm³' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' },
      { symbol: 'n', meaning: 'Amount of substance', unit: 'mol' }
    ],
    validity: [
      'Uniform thermodynamic equilibrium throughout the macroscopic volume'
    ],
    whenToUse: 'Use to define state coordinates on thermodynamic indicator diagrams.',
    examInsight: 'State variables have no memory! Two identical containers of gas at 1 atm, 300 K, and 10 L have identical thermodynamic states, regardless of how they were brought there.',
    relatedIds: ['m5-ideal-gas-equation', 'm2-state-vs-path']
  },
  {
    id: 'm5-state-functions-definition',
    name: 'State Functions Characterization',
    module: 'Thermodynamic State Variables and Equation of State',
    moduleId: 5,
    category: 'Foundations',
    type: 'rule',
    latex: '\\Delta X = X_f - X_i \\quad \\text{and} \\quad \\oint dX = 0 \\quad (X \\in \\{U, p, V, T, H, S\\})',
    description: 'Any mathematical function X whose value depends solely on the current thermodynamic state is a state function: its cyclic integral over any closed path is strictly zero, and its change between two states is independent of the path.',
    variables: [
      { symbol: 'X', meaning: 'Any state function', unit: 'depends on property' }
    ],
    validity: [
      'Valid for all closed thermodynamic cycles'
    ],
    whenToUse: 'Use to verify whether a given physical quantity is conservative over a cycle.',
    examInsight: 'If ∮ dX = 0 for every cycle, X is a state function. For heat ∮ δQ ≠ 0 and for work ∮ δW ≠ 0, proving conclusively that heat and work are NOT state functions.',
    relatedIds: ['m2-state-vs-path', 'm3-cyclic-first-law']
  },
  {
    id: 'm5-equation-of-state-concept',
    name: 'Equation of State Concept',
    module: 'Thermodynamic State Variables and Equation of State',
    moduleId: 5,
    category: 'Equations of State',
    type: 'core',
    latex: 'f(p, V, T) = 0',
    description: 'A functional relationship connecting thermodynamic state variables in macroscopic equilibrium. Reduces the number of independent thermodynamic degrees of freedom for a fixed amount of substance to two.',
    variables: [
      { symbol: 'f', meaning: 'Equation of state function', unit: 'dimensionless' }
    ],
    validity: [
      'Thermal and mechanical equilibrium'
    ],
    whenToUse: 'Use to determine unknown state variables from known variables.',
    relatedIds: ['m5-ideal-gas-equation']
  },
  {
    id: 'm5-ideal-gas-equation',
    name: 'Ideal Gas Equation of State (Molar Form)',
    module: 'Thermodynamic State Variables and Equation of State',
    moduleId: 5,
    category: 'Equations of State',
    type: 'equation',
    latex: 'p V = n R T',
    description: 'Equation of state for an ideal gas relating absolute pressure, volume, moles, universal gas constant, and absolute Kelvin temperature.',
    variables: [
      { symbol: 'p', meaning: 'Absolute pressure (not gauge pressure)', unit: 'Pa (N/m²)' },
      { symbol: 'V', meaning: 'Volume', unit: 'm³' },
      { symbol: 'n', meaning: 'Amount of substance', unit: 'mol' },
      { symbol: 'R', meaning: 'Universal molar gas constant (8.31446 J/(mol·K))', unit: 'J/(mol·K)' },
      { symbol: 'T', meaning: 'Absolute temperature in Kelvin (strictly K = °C + 273.15)', unit: 'K' }
    ],
    validity: [
      'Low pressure (p → 0) and high temperature relative to condensation point',
      'Gas molecules have negligible volume and zero intermolecular attractive forces'
    ],
    whenToUse: 'Use for all state calculations of gases behaving ideally.',
    examInsight: 'TEMPERATURE MUST BE IN KELVIN! Using Celsius in pV = nRT is the number one source of zero-mark answers in the IISER IAT. Pressure must also be absolute, not gauge!',
    relatedIds: ['m5-ideal-gas-molecular', 'm5-combined-gas-law'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm5-ideal-gas-molecular',
    name: 'Ideal Gas Equation (Molecular Form)',
    module: 'Thermodynamic State Variables and Equation of State',
    moduleId: 5,
    category: 'Equations of State',
    type: 'equation',
    latex: 'p V = N k_B T',
    description: 'Ideal gas law expressed in terms of the total particle count N and Boltzmann constant k_B = R / N_A.',
    variables: [
      { symbol: 'N', meaning: 'Total number of gas molecules (N = n N_A)', unit: 'integer' },
      { symbol: 'k_B', meaning: 'Boltzmann constant (1.380649 × 10⁻²³ J/K)', unit: 'J/K' },
      { symbol: 'T', meaning: 'Absolute Kelvin temperature', unit: 'K' }
    ],
    validity: [
      'Identical validity to molar ideal gas law'
    ],
    whenToUse: 'Use when questions specify particle number density or molecular counts.',
    examInsight: 'Number density n_v = N / V gives p = n_v k_B T. At standard temperature and pressure, n_v is Loschmidt constant ≈ 2.687 × 10²⁵ molecules/m³.',
    relatedIds: ['m5-ideal-gas-equation'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm5-combined-gas-law',
    name: 'Combined Ideal Gas Law',
    module: 'Thermodynamic State Variables and Equation of State',
    moduleId: 5,
    category: 'Equations of State',
    type: 'equation',
    latex: '\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2} = n R = \\text{constant}',
    description: 'For a fixed mass of ideal gas undergoing any process, the ratio pV/T remains strictly constant across all equilibrium states.',
    variables: [
      { symbol: 'p_1, p_2', meaning: 'Initial and final absolute pressures', unit: 'Pa' },
      { symbol: 'V_1, V_2', meaning: 'Initial and final volumes', unit: 'm³' },
      { symbol: 'T_1, T_2', meaning: 'Initial and final Kelvin temperatures', unit: 'K' }
    ],
    validity: [
      'Closed system with fixed amount of substance (n = constant)',
      'Ideal gas behavior at both state endpoints'
    ],
    whenToUse: 'Use to find any unknown state variable when pressure, volume, and temperature simultaneously change.',
    examInsight: 'Consistent units are required: if p is in atm on both sides and V in liters on both sides, the units cancel, but T MUST still be in Kelvin!',
    relatedIds: ['m5-ideal-gas-equation'],
    isHighYield: true
  },
  {
    id: 'm5-joule-law',
    name: "Joule's Law for Ideal Gas Internal Energy",
    module: 'Thermodynamic State Variables and Equation of State',
    moduleId: 5,
    category: 'Ideal Gas Properties',
    type: 'theorem',
    latex: 'U = U(T) \\iff \\left(\\frac{\\partial U}{\\partial V}\\right)_T = 0 \\iff \\left(\\frac{\\partial U}{\\partial p}\\right)_T = 0',
    description: "Joule's law states that the internal energy of an ideal gas depends solely upon its absolute temperature: expanding or compressing an ideal gas at constant temperature changes neither its internal energy nor its enthalpy.",
    variables: [
      { symbol: 'U', meaning: 'Internal energy', unit: 'J' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    validity: [
      'Rigorous property of the ideal gas model with zero intermolecular potential energy',
      'For real gases with intermolecular attraction, (∂U/∂V)_T > 0'
    ],
    whenToUse: 'Use to justify setting ΔU = 0 in any isothermal ideal gas process.',
    examInsight: 'This is why free expansion of an ideal gas into a vacuum (which is isolated, so Q = 0, W = 0 => ΔU = 0) experiences ZERO temperature change (ΔT = 0)!',
    relatedIds: ['m3-isothermal-ideal-gas-first-law', 'm6-free-expansion-ideal'],
    isHighYield: true
  },
  {
    id: 'm5-ideal-gas-enthalpy',
    name: 'Ideal Gas Enthalpy Relationship',
    module: 'Thermodynamic State Variables and Equation of State',
    moduleId: 5,
    category: 'Ideal Gas Properties',
    type: 'equation',
    latex: 'H = U + nRT = H(T) \\iff \\Delta H = n C_{P,m} \\Delta T',
    description: 'Because internal energy U and the product pV = nRT for an ideal gas depend only on temperature, enthalpy H is also a function of temperature alone.',
    variables: [
      { symbol: 'H', meaning: 'Enthalpy', unit: 'J' },
      { symbol: 'C_{P,m}', meaning: 'Molar heat capacity at constant pressure', unit: 'J/(mol·K)' },
      { symbol: '\\Delta T', meaning: 'Temperature change', unit: 'K' }
    ],
    validity: [
      'Ideal gas model'
    ],
    whenToUse: 'Use to evaluate enthalpy changes in ideal gas systems.',
    relatedIds: ['m4-enthalpy-definition', 'm5-joule-law'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm5-density-equation',
    name: 'Ideal Gas Density Equation',
    module: 'Thermodynamic State Variables and Equation of State',
    moduleId: 5,
    category: 'Equations of State',
    type: 'equation',
    latex: '\\rho = \\frac{p M_{\\text{molar}}}{R T} = \\frac{p}{R_s T}',
    description: 'Density of an ideal gas as a function of pressure, molar mass, and temperature.',
    variables: [
      { symbol: '\\rho', meaning: 'Density of gas', unit: 'kg/m³' },
      { symbol: 'p', meaning: 'Absolute pressure', unit: 'Pa' },
      { symbol: 'M_{\\text{molar}}', meaning: 'Molar mass', unit: 'kg/mol' },
      { symbol: 'T', meaning: 'Temperature', unit: 'K' }
    ],
    validity: [
      'Ideal gas behavior'
    ],
    whenToUse: 'Use to solve buoyancy, atmospheric pressure variation, and hot-air balloon problems.',
    examInsight: 'Density is inversely proportional to temperature: hot air rises because at equal pressure, higher T gives lower density ρ!',
    relatedIds: ['m5-ideal-gas-equation'],
    dimensions: '[M L⁻³]'
  },

  // ── MODULE 06: THERMODYNAMIC PROCESSES ─────────────────────────────────────
  // Section A: Isothermal Process
  {
    id: 'm6-isothermal-condition',
    name: 'Isothermal Process Condition',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Isothermal',
    type: 'core',
    latex: 'T = \\text{constant} \\iff \\Delta T = 0 \\implies p_i V_i = p_f V_f',
    description: 'An isothermal process occurs at constant temperature. For an ideal gas of fixed mass, pressure and volume follow Boyle’s law: pV = constant (an equilateral hyperbola on a P-V diagram).',
    variables: [
      { symbol: 'T', meaning: 'Temperature', unit: 'K' },
      { symbol: 'p_i, p_f', meaning: 'Initial and final pressures', unit: 'Pa' },
      { symbol: 'V_i, V_f', meaning: 'Initial and final volumes', unit: 'm³' }
    ],
    validity: [
      'Diathermal container in contact with a large constant-temperature thermal reservoir',
      'Process must proceed slowly enough (quasistatically) to maintain thermal equilibrium'
    ],
    whenToUse: 'Use whenever a gas expands or contracts while maintaining constant temperature.',
    examInsight: 'On a P-V diagram, higher isotherms lie farther from the origin: the curve for 600 K is completely above and to the right of the curve for 300 K.',
    relatedIds: ['m6-isothermal-work', 'm6-isothermal-internal-energy'],
    isHighYield: true
  },
  {
    id: 'm6-isothermal-internal-energy',
    name: 'Isothermal Internal Energy Change (Ideal Gas)',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Isothermal',
    type: 'equation',
    latex: '\\Delta T = 0 \\implies \\Delta U = n C_{V,m} \\Delta T = 0',
    description: 'Because the internal energy of an ideal gas depends solely on temperature (Joule’s law), any isothermal process of an ideal gas has strictly zero internal energy change.',
    variables: [
      { symbol: '\\Delta U', meaning: 'Internal energy change', unit: 'J' }
    ],
    validity: [
      'Ideal gas model (U = U(T))'
    ],
    whenToUse: 'Use to eliminate ΔU in First Law calculations for isothermal ideal gas processes.',
    examInsight: 'Because ΔU = 0, First Law gives Q = W_by: every single calorie of heat absorbed from the thermal bath is converted entirely into boundary work!',
    relatedIds: ['m6-isothermal-work', 'm3-isothermal-ideal-gas-first-law'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm6-isothermal-work',
    name: 'Reversible Isothermal Work of an Ideal Gas',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Isothermal',
    type: 'equation',
    latex: 'W_{\\text{by}} = n R T \\ln\\left(\\frac{V_f}{V_i}\\right) = n R T \\ln\\left(\\frac{p_i}{p_f}\\right)',
    description: 'Exact work performed by an ideal gas during a mechanically reversible isothermal expansion or compression along an isotherm p = nRT / V.',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Work done by gas', unit: 'J' },
      { symbol: 'n', meaning: 'Moles of gas', unit: 'mol' },
      { symbol: 'T', meaning: 'Constant absolute temperature', unit: 'K' },
      { symbol: 'V_i, V_f', meaning: 'Initial and final volumes', unit: 'm³' },
      { symbol: 'p_i, p_f', meaning: 'Initial and final pressures', unit: 'Pa' }
    ],
    validity: [
      'Ideal gas behavior throughout',
      'Mechanically reversible (quasistatic) path with p_sys ≈ p_ext',
      'V_f > 0 and V_i > 0'
    ],
    whenToUse: 'Use to calculate work or heat in any reversible constant-temperature expansion or compression.',
    examInsight: 'If V doubles (V_f/V_i = 2), W = n R T ln(2) ≈ 0.693 n R T. For compression (V_f < V_i), ln(V_f/V_i) < 0, giving negative work naturally without manual sign flipping!',
    relatedIds: ['m6-isothermal-condition', 'm6-isothermal-heat'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm6-isothermal-heat',
    name: 'Isothermal Heat Transfer (Ideal Gas)',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Isothermal',
    type: 'equation',
    latex: 'Q = W_{\\text{by}} = n R T \\ln\\left(\\frac{V_f}{V_i}\\right)',
    description: 'Heat absorbed by an ideal gas during reversible isothermal expansion equals the work done, keeping internal energy constant.',
    variables: [
      { symbol: 'Q', meaning: 'Heat transferred into gas', unit: 'J' }
    ],
    validity: [
      'Ideal gas and reversible isothermal path'
    ],
    whenToUse: 'Use to calculate heat exchanged with the thermal reservoir during an isothermal process.',
    relatedIds: ['m6-isothermal-work', 'm3-isothermal-ideal-gas-first-law'],
    dimensions: '[M L² T⁻²]'
  },

  // Section B: Isochoric Process
  {
    id: 'm6-isochoric-condition',
    name: 'Isochoric (Isovolumetric) Process Condition',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Isochoric',
    type: 'core',
    latex: 'V = \\text{constant} \\iff \\Delta V = 0 \\implies \\frac{p_i}{T_i} = \\frac{p_f}{T_f}',
    description: 'An isochoric process takes place at constant volume. For an ideal gas, pressure is directly proportional to absolute Kelvin temperature (Gay-Lussac’s law); vertical line on P-V diagram.',
    variables: [
      { symbol: 'V', meaning: 'Volume', unit: 'm³' },
      { symbol: 'p_i, p_f', meaning: 'Initial and final pressures', unit: 'Pa' },
      { symbol: 'T_i, T_f', meaning: 'Initial and final Kelvin temperatures', unit: 'K' }
    ],
    validity: [
      'Rigid non-deforming container'
    ],
    whenToUse: 'Use whenever a gas is heated or cooled in a sealed rigid tank.',
    examInsight: 'On a P-V diagram, an isochoric process is a perfectly vertical line (slope = ∞). The area under a vertical line is ZERO, confirming W = 0 immediately.',
    relatedIds: ['m2-isochoric-zero-work', 'm6-isochoric-heat'],
    isHighYield: true
  },
  {
    id: 'm6-isochoric-heat',
    name: 'Isochoric Heat and Energy Balance',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Isochoric',
    type: 'equation',
    latex: 'W_{\\text{by}} = 0, \\quad Q_V = \\Delta U = n C_{V,m} \\Delta T = \\frac{V \\Delta p}{\\gamma - 1}',
    description: 'Because no boundary work is done at constant volume, heat absorbed equals internal energy increase: Q_V = n C_{V,m} (T_f - T_i) = V(p_f - p_i)/(γ - 1).',
    variables: [
      { symbol: 'Q_V', meaning: 'Heat added at constant volume', unit: 'J' },
      { symbol: '\\Delta U', meaning: 'Internal energy increase', unit: 'J' },
      { symbol: 'V', meaning: 'Constant volume', unit: 'm³' },
      { symbol: '\\Delta p', meaning: 'Pressure rise (p_f - p_i)', unit: 'Pa' }
    ],
    validity: [
      'Constant volume rigid container',
      'Ideal gas with constant C_{V,m}'
    ],
    whenToUse: 'Use to calculate heat input or pressure rise in closed rigid containers.',
    relatedIds: ['m6-isochoric-condition', 'm4-ideal-gas-delta-u'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },

  // Section C: Isobaric Process
  {
    id: 'm6-isobaric-condition',
    name: 'Isobaric Process Condition',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Isobaric',
    type: 'core',
    latex: 'p = \\text{constant} \\iff \\Delta p = 0 \\implies \\frac{V_i}{T_i} = \\frac{V_f}{T_f}',
    description: 'An isobaric process takes place at constant pressure. For an ideal gas, volume is directly proportional to absolute Kelvin temperature (Charles’s law); horizontal line on P-V diagram.',
    variables: [
      { symbol: 'p', meaning: 'Constant pressure', unit: 'Pa' },
      { symbol: 'V_i, V_f', meaning: 'Initial and final volumes', unit: 'm³' },
      { symbol: 'T_i, T_f', meaning: 'Initial and final Kelvin temperatures', unit: 'K' }
    ],
    validity: [
      'Movable frictionless piston under constant external atmospheric pressure or load'
    ],
    whenToUse: 'Use whenever a gas expands in a cylinder open to atmosphere or supporting a constant weight.',
    examInsight: 'On a P-V diagram, an isobaric process is a horizontal line (slope = 0). The work is simply the area of a rectangle: W = p(V_f - V_i).',
    relatedIds: ['m6-isobaric-work', 'm6-isobaric-heat'],
    isHighYield: true
  },
  {
    id: 'm6-isobaric-work',
    name: 'Isobaric Work Expression',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Isobaric',
    type: 'equation',
    latex: 'W_{\\text{by}} = p (V_f - V_i) = p \\Delta V = n R \\Delta T',
    description: 'Work done by an ideal gas during constant-pressure expansion evaluates identically to p ΔV and n R ΔT.',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Work done by gas', unit: 'J' },
      { symbol: 'p', meaning: 'Constant pressure', unit: 'Pa' },
      { symbol: '\\Delta V', meaning: 'Volume change', unit: 'm³' },
      { symbol: '\\Delta T', meaning: 'Temperature change', unit: 'K' }
    ],
    validity: [
      'Constant pressure quasistatic path',
      'Ideal gas equation applies'
    ],
    whenToUse: 'Use to calculate work in any isobaric expansion or compression.',
    relatedIds: ['m6-isobaric-condition', 'm2-isobaric-work'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm6-isobaric-heat',
    name: 'Isobaric Heat Transfer and Enthalpy',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Isobaric',
    type: 'equation',
    latex: 'Q_P = n C_{P,m} \\Delta T = \\Delta H',
    description: 'Heat transferred at constant pressure equals the product of moles, constant-pressure molar heat capacity, and temperature change, which matches the enthalpy change ΔH.',
    variables: [
      { symbol: 'Q_P', meaning: 'Heat transferred at constant pressure', unit: 'J' },
      { symbol: 'C_{P,m}', meaning: 'Molar heat capacity at constant pressure', unit: 'J/(mol·K)' },
      { symbol: '\\Delta H', meaning: 'Enthalpy change', unit: 'J' }
    ],
    validity: [
      'Constant pressure process with PV work only'
    ],
    whenToUse: 'Use to calculate heat required to expand a gas under constant pressure.',
    relatedIds: ['m6-isobaric-work', 'm4-cp-molar'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm6-isobaric-heat-split',
    name: 'Isobaric Energy Partition Ratio',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Isobaric',
    type: 'equation',
    latex: '\\frac{\\Delta U}{Q_P} = \\frac{1}{\\gamma}, \\quad \\frac{W_{\\text{by}}}{Q_P} = 1 - \\frac{1}{\\gamma} = \\frac{R}{C_{P,m}}',
    description: 'Fraction of supplied heat allocated to increasing internal energy versus performing expansion work during isobaric heating of an ideal gas.',
    variables: [
      { symbol: '\\gamma', meaning: 'Adiabatic index C_P/C_V', unit: 'dimensionless' },
      { symbol: 'Q_P', meaning: 'Total heat supplied', unit: 'J' }
    ],
    validity: [
      'Ideal gas at constant pressure'
    ],
    whenToUse: 'Use for quick-ratio IISER questions asking what fraction of supplied heat becomes work.',
    examInsight: 'FOR MONATOMIC GAS (γ = 5/3): ΔU/Q = 3/5 = 60%, W/Q = 2/5 = 40%! FOR DIATOMIC GAS (γ = 7/5): ΔU/Q = 5/7 ≈ 71.4%, W/Q = 2/7 ≈ 28.6%!',
    relatedIds: ['m6-isobaric-heat', 'm6-isobaric-work'],
    isHighYield: true
  },

  // Section D: Adiabatic Process
  {
    id: 'm6-adiabatic-condition',
    name: 'Adiabatic Process Condition',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Adiabatic',
    type: 'core',
    latex: 'Q = 0 \\iff \\delta Q = 0',
    description: 'An adiabatic process is one in which zero heat enters or leaves the system across its boundary. Occurs in thermally insulated systems or during extremely rapid expansions/compressions.',
    variables: [
      { symbol: 'Q', meaning: 'Heat transferred', unit: 'J' }
    ],
    validity: [
      'Thermal insulation (adiabatic wall) or process timescale much shorter than heat diffusion time'
    ],
    whenToUse: 'Use whenever a cylinder is thermally insulated or a process occurs rapidly (e.g. cylinder stroke in engine, bursting balloon, acoustic wave).',
    examInsight: 'ADIABATIC DOES NOT MEAN CONSTANT TEMPERATURE! In adiabatic expansion, the gas does work without receiving heat, so it COOLS DOWN (ΔT < 0). In adiabatic compression, it HEATS UP (ΔT > 0).',
    relatedIds: ['m3-adiabatic-first-law', 'm6-reversible-adiabatic-pv'],
    isHighYield: true
  },
  {
    id: 'm6-reversible-adiabatic-pv',
    name: "Reversible Adiabatic Law (Poisson's P-V Relation)",
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Adiabatic',
    type: 'equation',
    latex: 'p V^\\gamma = \\text{constant} \\iff p_i V_i^\\gamma = p_f V_f^\\gamma',
    description: 'Fundamental relationship governing pressure and volume during a mechanically reversible adiabatic (isentropic) process of an ideal gas with constant heat capacities.',
    variables: [
      { symbol: 'p', meaning: 'Pressure', unit: 'Pa' },
      { symbol: 'V', meaning: 'Volume', unit: 'm³' },
      { symbol: '\\gamma', meaning: 'Adiabatic index C_P/C_V > 1', unit: 'dimensionless' }
    ],
    validity: [
      'CRITICAL: Process must be REVERSIBLE (quasistatic with no dissipative friction or turbulence)',
      'Ideal gas model with constant γ',
      'Does NOT apply to irreversible adiabatic processes such as free expansion!'
    ],
    whenToUse: 'Use to calculate final pressure or volume in reversible adiabatic expansions/compressions.',
    examInsight: 'Never apply pV^γ = const to free expansion into vacuum! Free expansion is adiabatic (Q = 0), but highly IRREVERSIBLE, so pV^γ does not hold.',
    relatedIds: ['m6-reversible-adiabatic-tv', 'm6-reversible-adiabatic-tp'],
    dimensions: '[M L²⁻³γ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm6-reversible-adiabatic-tv',
    name: 'Reversible Adiabatic Temperature-Volume Relation',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Adiabatic',
    type: 'equation',
    latex: 'T V^{\\gamma - 1} = \\text{constant} \\iff T_i V_i^{\\gamma - 1} = T_f V_f^{\\gamma - 1} \\iff \\frac{T_f}{T_i} = \\left(\\frac{V_i}{V_f}\\right)^{\\gamma - 1}',
    description: 'Relationship connecting temperature and volume along a reversible adiabatic process curve.',
    variables: [
      { symbol: 'T', meaning: 'Absolute Kelvin temperature', unit: 'K' },
      { symbol: 'V', meaning: 'Volume', unit: 'm³' },
      { symbol: '\\gamma', meaning: 'Heat capacity ratio', unit: 'dimensionless' }
    ],
    validity: [
      'Reversible adiabatic process of an ideal gas with constant γ'
    ],
    whenToUse: 'Use to find the final temperature when an insulated gas expands or compresses from V_i to V_f.',
    examInsight: 'Because γ > 1, the exponent γ - 1 is POSITIVE. When V expands (V_f > V_i), (V_i/V_f)^{γ-1} < 1, so T_f < T_i: the gas MUST cool upon expansion!',
    relatedIds: ['m6-reversible-adiabatic-pv', 'm6-reversible-adiabatic-tp'],
    isHighYield: true
  },
  {
    id: 'm6-reversible-adiabatic-tp',
    name: 'Reversible Adiabatic Temperature-Pressure Relation',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Adiabatic',
    type: 'equation',
    latex: 'T^\\gamma p^{1 - \\gamma} = \\text{constant} \\iff \\frac{T_i^\\gamma}{p_i^{\\gamma - 1}} = \\frac{T_f^\\gamma}{p_f^{\\gamma - 1}} \\iff \\frac{T_f}{T_i} = \\left(\\frac{p_f}{p_i}\\right)^{\\frac{\\gamma - 1}{\\gamma}}',
    description: 'Relationship connecting temperature and pressure along a reversible adiabatic path.',
    variables: [
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' },
      { symbol: 'p', meaning: 'Absolute pressure', unit: 'Pa' },
      { symbol: '\\gamma', meaning: 'Adiabatic index', unit: 'dimensionless' }
    ],
    validity: [
      'Reversible adiabatic process of an ideal gas with constant γ'
    ],
    whenToUse: 'Use to calculate temperature changes in adiabatic gas turbines and compressor stages.',
    relatedIds: ['m6-reversible-adiabatic-pv', 'm6-reversible-adiabatic-tv'],
    isHighYield: true
  },
  {
    id: 'm6-reversible-adiabatic-work',
    name: 'Reversible Adiabatic Work Formulas',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Adiabatic',
    type: 'equation',
    latex: 'W_{\\text{by}} = \\frac{p_i V_i - p_f V_f}{\\gamma - 1} = \\frac{n R (T_i - T_f)}{\\gamma - 1} = n C_{V,m} (T_i - T_f)',
    description: 'Total work done by an ideal gas during reversible adiabatic expansion, evaluated either from pressure-volume endpoints or temperature drop.',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Work done by gas', unit: 'J' },
      { symbol: 'p_i, p_f', meaning: 'Initial and final pressures', unit: 'Pa' },
      { symbol: 'V_i, V_f', meaning: 'Initial and final volumes', unit: 'm³' },
      { symbol: 'T_i, T_f', meaning: 'Initial and final temperatures', unit: 'K' },
      { symbol: '\\gamma', meaning: 'Adiabatic index', unit: 'dimensionless' }
    ],
    validity: [
      'Reversible adiabatic path of ideal gas with constant γ > 1'
    ],
    whenToUse: 'Use to calculate work in adiabatic processes when state coordinates are known.',
    examInsight: 'NOTICE THE ORDER: It is (p_i V_i - p_f V_f) in the numerator, NOT (p_f V_f - p_i V_i)! This is because W = -ΔU = -(n C_V (T_f - T_i)) = n C_V (T_i - T_f).',
    relatedIds: ['m3-adiabatic-first-law', 'm6-reversible-adiabatic-pv'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm6-adiabatic-slope-comparison',
    name: 'P-V Slope Comparison: Adiabatic vs Isothermal',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Adiabatic',
    type: 'theorem',
    latex: '\\left(\\frac{dp}{dV}\\right)_{\\text{adiabatic}} = \\gamma \\left(\\frac{dp}{dV}\\right)_{\\text{isothermal}} = -\\gamma \\frac{p}{V}',
    description: 'At any shared equilibrium state (p, V) on a P-V diagram, the slope of a reversible adiabat is strictly γ times steeper than the slope of an isotherm.',
    variables: [
      { symbol: '\\gamma', meaning: 'Adiabatic index (γ > 1)', unit: 'dimensionless' },
      { symbol: 'dp/dV', meaning: 'Slope on P-V diagram', unit: 'Pa/m³' }
    ],
    validity: [
      'Evaluated at the exact same point of intersection (p, V)'
    ],
    whenToUse: 'Use to identify which curve is adiabatic and which is isothermal in P-V diagram questions.',
    examInsight: 'THE STEEPER CURVE IS ALWAYS ADIABATIC! During expansion from the same point, the adiabat plunges faster because temperature is dropping simultaneously.',
    relatedIds: ['m6-isothermal-condition', 'm6-reversible-adiabatic-pv'],
    isHighYield: true
  },

  // Section E: Cyclic Process
  {
    id: 'm6-cyclic-condition',
    name: 'Cyclic Process Closed Loop Balance',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Cyclic',
    type: 'core',
    latex: '\\Delta U_{\\text{cycle}} = 0, \\quad Q_{\\text{net}} = W_{\\text{net}} = \\oint p \\, dV',
    description: 'A thermodynamic cycle consists of a closed loop of processes returning the system to its exact initial state: internal energy change is identically zero, so net heat absorbed equals net work done.',
    variables: [
      { symbol: 'W_{\\text{net}}', meaning: 'Net work done over cycle', unit: 'J' },
      { symbol: 'Q_{\\text{net}}', meaning: 'Net heat absorbed over cycle (Q_{\\text{in}} - Q_{\\text{out}})', unit: 'J' }
    ],
    validity: [
      'Complete closed loop on state diagram returning to identical initial state'
    ],
    whenToUse: 'Use for all engine, refrigerator, and heat-pump cycle calculations.',
    relatedIds: ['m2-cyclic-work-integral', 'm7-heat-engine-definition'],
    isHighYield: true
  },
  {
    id: 'm6-rectangular-cycle-work',
    name: 'Work of a Rectangular P-V Cycle',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Cyclic',
    type: 'equation',
    latex: 'W_{\\text{net}} = \\pm (p_H - p_L)(V_H - V_L)',
    description: 'Net work performed in a rectangular P-V cycle with pressure limits p_H and p_L and volume limits V_H and V_L. Positive for clockwise (heat engine); negative for counterclockwise (refrigerator).',
    variables: [
      { symbol: 'p_H, p_L', meaning: 'High and low pressures', unit: 'Pa' },
      { symbol: 'V_H, V_L', meaning: 'Maximum and minimum volumes', unit: 'm³' }
    ],
    validity: [
      'Rectangular cycle consisting of two isochores and two isobars'
    ],
    whenToUse: 'Use to quickly calculate net work of rectangular engine cycles without piecewise step integration.',
    examInsight: 'Clockwise = +Area (Engine doing work on world). Counterclockwise = -Area (Compressor/refrigerator consuming work from world).',
    relatedIds: ['m2-cyclic-work-integral'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },

  // Section F: Free Expansion
  {
    id: 'm6-free-expansion-work',
    name: 'Free Expansion into Vacuum (W = 0)',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Free Expansion',
    type: 'rule',
    latex: 'p_{\\text{ext}} = 0 \\implies W_{\\text{by}} = \\int p_{\\text{ext}} \\, dV = 0',
    description: 'When a gas expands unrestrained into an evacuated vacuum chamber, there is zero opposing external resistance force (p_ext = 0), so mechanical boundary work is identically zero.',
    variables: [
      { symbol: 'W_{\\text{by}}', meaning: 'Boundary work performed', unit: 'J' },
      { symbol: 'p_{\\text{ext}}', meaning: 'External opposing pressure (zero in vacuum)', unit: 'Pa' }
    ],
    validity: [
      'Expansion into a true evacuated vacuum chamber'
    ],
    whenToUse: 'Use whenever a partition between a gas and a vacuum is punctured or removed.',
    examInsight: 'Do NOT use W = nRT ln(V_f/V_i) for free expansion! Free expansion does ZERO work because the gas is not pushing against anything.',
    relatedIds: ['m6-free-expansion-isolated', 'm6-free-expansion-ideal'],
    isHighYield: true
  },
  {
    id: 'm6-free-expansion-isolated',
    name: 'Thermally Isolated Free Expansion (ΔU = 0)',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Free Expansion',
    type: 'conservation',
    latex: 'Q = 0 \\land W_{\\text{by}} = 0 \\implies \\Delta U = 0',
    description: 'If the vacuum vessel is thermally insulated (Q = 0), the First Law ΔU = Q - W guarantees that the internal energy of the system remains strictly unchanged during free expansion.',
    variables: [
      { symbol: '\\Delta U', meaning: 'Change in internal energy', unit: 'J' }
    ],
    validity: [
      'Thermally insulated rigid vessel expanding into vacuum'
    ],
    whenToUse: 'Use for Joule free-expansion experiment analysis.',
    relatedIds: ['m6-free-expansion-work', 'm6-free-expansion-ideal'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm6-free-expansion-ideal',
    name: 'Ideal Gas Free Expansion Temperature Invariance',
    module: 'Thermodynamic Processes',
    moduleId: 6,
    category: 'Free Expansion',
    type: 'theorem',
    latex: '\\Delta U = 0 \\implies \\Delta T = 0 \\quad (\\text{Ideal Gas: } T_f = T_i)',
    description: 'For an ideal gas, internal energy depends solely upon temperature (Joule’s law). Therefore, because ΔU = 0 in isolated free expansion, the initial and final equilibrium temperatures are strictly equal: T_f = T_i.',
    variables: [
      { symbol: 'T_i, T_f', meaning: 'Initial and final equilibrium temperatures', unit: 'K' }
    ],
    validity: [
      'Strictly ideal gas (no intermolecular potential energy)',
      'Initial and final states are equilibrium states (intermediate states are highly non-equilibrium)'
    ],
    whenToUse: 'Use to find final temperature in free expansion of ideal gases.',
    examInsight: 'PARADOX ALERT: Even though T_i = T_f, this process is NOT an isothermal process! It is highly IRREVERSIBLE, non-quasistatic, generates entropy (ΔS > 0), and does ZERO work.',
    relatedIds: ['m8-free-expansion-irreversible', 'm5-joule-law'],
    isHighYield: true
  },

  // ── MODULE 07: SECOND LAW OF THERMODYNAMICS ────────────────────────────────
  {
    id: 'm7-kelvin-planck',
    name: 'Kelvin-Planck Statement of the Second Law',
    module: 'Second Law of Thermodynamics',
    moduleId: 7,
    category: 'Second Law',
    type: 'rule',
    latex: '\\eta = \\frac{W_{\\text{net}}}{Q_H} < 1 \\iff Q_C > 0',
    description: 'It is impossible for any cyclic device to extract heat from a single thermal reservoir and convert it completely into an equivalent amount of mechanical work as its sole effect. Every heat engine MUST reject heat to a colder reservoir (Q_C > 0).',
    variables: [
      { symbol: '\\eta', meaning: 'Thermal efficiency', unit: 'dimensionless' },
      { symbol: 'Q_C', meaning: 'Heat rejected to cold reservoir', unit: 'J' }
    ],
    validity: [
      'Cyclic heat engines operating in continuous or periodic cycles'
    ],
    whenToUse: 'Use to refute perpetual motion machines of the second kind (PMM-2).',
    examInsight: 'A 100% efficient heat engine is PHYSICALLY IMPOSSIBLE, even in a friction-free universe! Heat rejection to a cold reservoir is mandatory by the Second Law.',
    relatedIds: ['m7-clausius-statement', 'm7-thermal-efficiency'],
    isHighYield: true
  },
  {
    id: 'm7-clausius-statement',
    name: 'Clausius Statement of the Second Law',
    module: 'Second Law of Thermodynamics',
    moduleId: 7,
    category: 'Second Law',
    type: 'rule',
    latex: '\\dot{Q}_{\\text{cold} \\to \\text{hot}} > 0 \\implies W_{\\text{in}} > 0',
    description: 'It is impossible to construct a cyclic device whose sole effect is the transfer of heat from a cooler body to a warmer body without requiring an external work input.',
    variables: [
      { symbol: 'W_{\\text{in}}', meaning: 'External mechanical or electrical work input required', unit: 'J' }
    ],
    validity: [
      'Cyclic refrigeration and heat-pump systems'
    ],
    whenToUse: 'Use as the theoretical basis for refrigeration and heat pumps.',
    examInsight: 'Heat never flows spontaneously from cold to hot! To force heat uphill from a cold refrigerator box into a warm kitchen, you MUST plug the refrigerator into the wall to provide work W_in.',
    relatedIds: ['m7-kelvin-planck', 'm9-refrigerator-cop'],
    isHighYield: true
  },
  {
    id: 'm7-heat-engine-definition',
    name: 'Cyclic Heat Engine Model',
    module: 'Second Law of Thermodynamics',
    moduleId: 7,
    category: 'Heat Engines',
    type: 'core',
    latex: 'W_{\\text{out}} = Q_H - Q_C',
    description: 'A heat engine operates in a thermodynamic cycle, absorbing heat Q_H from a high-temperature reservoir, converting part of it into net work output W_out, and rejecting the remainder Q_C to a low-temperature sink.',
    variables: [
      { symbol: 'Q_H', meaning: 'Positive heat magnitude absorbed from hot reservoir', unit: 'J' },
      { symbol: 'Q_C', meaning: 'Positive heat magnitude rejected to cold reservoir', unit: 'J' },
      { symbol: 'W_{\\text{out}}', meaning: 'Net mechanical work output delivered', unit: 'J' }
    ],
    validity: [
      'Closed cycle with ΔU = 0 over each cycle'
    ],
    whenToUse: 'Use as the energy balance for all heat engine problems.',
    examInsight: 'Q_H and Q_C in engine formulas are strictly POSITIVE MAGNITUDES! Do not insert a negative sign for Q_C into W = Q_H - Q_C.',
    relatedIds: ['m7-thermal-efficiency', 'm9-carnot-work'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm7-thermal-efficiency',
    name: 'Thermal Efficiency of a Heat Engine',
    module: 'Second Law of Thermodynamics',
    moduleId: 7,
    category: 'Heat Engines',
    type: 'equation',
    latex: '\\eta = \\frac{W_{\\text{out}}}{Q_H} = \\frac{Q_H - Q_C}{Q_H} = 1 - \\frac{Q_C}{Q_H}',
    description: 'Fraction of total heat input successfully converted into useful work output during one complete cycle.',
    variables: [
      { symbol: '\\eta', meaning: 'Thermal efficiency (0 ≤ η < 1)', unit: 'dimensionless' },
      { symbol: 'W_{\\text{out}}', meaning: 'Net work output', unit: 'J' },
      { symbol: 'Q_H', meaning: 'Heat absorbed from hot reservoir', unit: 'J' },
      { symbol: 'Q_C', meaning: 'Heat rejected to cold reservoir', unit: 'J' }
    ],
    validity: [
      'Applies to ANY heat engine (real or ideal, reversible or irreversible)'
    ],
    whenToUse: 'Use to calculate engine efficiency from heat and work transfers.',
    examInsight: 'To express as percentage, multiply by 100: η_% = 100(1 - Q_C/Q_H). If an engine absorbs 1000 J and rejects 600 J, its efficiency is η = 1 - 600/1000 = 0.40 (40%).',
    relatedIds: ['m7-heat-engine-definition', 'm9-carnot-efficiency'],
    dimensions: '[1]',
    isHighYield: true
  },
  {
    id: 'm7-heat-rejection-formula',
    name: 'Rejected Heat from Efficiency',
    module: 'Second Law of Thermodynamics',
    moduleId: 7,
    category: 'Heat Engines',
    type: 'equation',
    latex: 'Q_C = Q_H (1 - \\eta)',
    description: 'Calculates waste heat rejected to the environment given heat input and thermal efficiency.',
    variables: [
      { symbol: 'Q_C', meaning: 'Rejected heat magnitude', unit: 'J' },
      { symbol: 'Q_H', meaning: 'Absorbed heat magnitude', unit: 'J' },
      { symbol: '\\eta', meaning: 'Thermal efficiency', unit: 'dimensionless' }
    ],
    validity: [
      'Cyclic heat engine'
    ],
    whenToUse: 'Use to compute cooling tower heat load or exhaust waste energy.',
    relatedIds: ['m7-thermal-efficiency'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm7-heat-input-from-work',
    name: 'Required Heat Input from Work and Efficiency',
    module: 'Second Law of Thermodynamics',
    moduleId: 7,
    category: 'Heat Engines',
    type: 'equation',
    latex: 'Q_H = \\frac{W_{\\text{out}}}{\\eta}',
    description: 'The total heat energy that must be absorbed from the fuel source to generate a desired work output W_out at efficiency η.',
    variables: [
      { symbol: 'Q_H', meaning: 'Required heat input', unit: 'J' },
      { symbol: 'W_{\\text{out}}', meaning: 'Desired work output', unit: 'J' },
      { symbol: '\\eta', meaning: 'Thermal efficiency (η > 0)', unit: 'dimensionless' }
    ],
    validity: [
      'Positive non-zero efficiency (η > 0)'
    ],
    whenToUse: 'Use to calculate fuel consumption or boiler heating requirements for a given power plant output.',
    relatedIds: ['m7-thermal-efficiency'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm7-carnot-theorem-limit',
    name: "Carnot's Maximum Efficiency Theorem",
    module: 'Second Law of Thermodynamics',
    moduleId: 7,
    category: 'Second Law Limits',
    type: 'theorem',
    latex: '\\eta_{\\text{actual}} \\le \\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}',
    description: 'No heat engine operating between two thermal reservoirs at temperatures T_H and T_C can be more efficient than a reversible Carnot engine operating between the same two reservoirs.',
    variables: [
      { symbol: '\\eta_{\\text{actual}}', meaning: 'Efficiency of any real engine', unit: 'dimensionless' },
      { symbol: '\\eta_{\\text{Carnot}}', meaning: 'Theoretical reversible Carnot efficiency', unit: 'dimensionless' },
      { symbol: 'T_H, T_C', meaning: 'Reservoir temperatures in strict Kelvin', unit: 'K' }
    ],
    validity: [
      'Two thermal reservoirs at temperatures T_H > T_C > 0'
    ],
    whenToUse: 'Use to test claims by inventors or check if a proposed engine violates the Second Law.',
    examInsight: 'If an inventor claims an engine operating between 600 K and 300 K has an efficiency of 60%, test it: η_Carnot = 1 - 300/600 = 0.50 (50%). Since 60% > 50%, the claim VIOLATES the Second Law!',
    relatedIds: ['m9-carnot-efficiency'],
    isHighYield: true
  },
  {
    id: 'm7-entropy-definition',
    name: 'Thermodynamic Entropy Definition (Clausius)',
    module: 'Second Law of Thermodynamics',
    moduleId: 7,
    category: 'Entropy',
    type: 'core',
    latex: '\\Delta S = \\int_i^f \\frac{\\delta Q_{\\text{rev}}}{T} \\quad (\\text{SI Unit: J/K})',
    description: 'The change in macroscopic entropy S between two equilibrium states is the integral of reversible heat transfer divided by absolute temperature along any reversible path connecting the states.',
    variables: [
      { symbol: '\\Delta S', meaning: 'Entropy change', unit: 'J/K' },
      { symbol: '\\delta Q_{\\text{rev}}', meaning: 'Reversible heat transfer differential', unit: 'J' },
      { symbol: 'T', meaning: 'Absolute Kelvin temperature', unit: 'K' }
    ],
    validity: [
      'The integral MUST be evaluated along a REVERSIBLE path connecting states i and f'
    ],
    whenToUse: 'Use to compute entropy changes for systems undergoing heating, cooling, or phase change.',
    examInsight: 'Entropy is a STATE FUNCTION: ΔS between state 1 and state 2 is identical whether the actual path was reversible or violent and irreversible!',
    relatedIds: ['m7-isolated-entropy-increase', 'm7-clausius-inequality'],
    dimensions: '[M L² T⁻² Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm7-isolated-entropy-increase',
    name: 'Principle of Entropy Increase for Isolated Systems',
    module: 'Second Law of Thermodynamics',
    moduleId: 7,
    category: 'Entropy',
    type: 'theorem',
    latex: '\\Delta S_{\\text{isolated}} \\ge 0 \\quad (\\text{Reversible: } = 0, \\; \\text{Irreversible: } > 0)',
    description: 'The total entropy of any isolated thermodynamic system (or the universe as a whole) can never decrease: it remains constant in an ideal reversible process and strictly increases in all spontaneous real irreversible processes.',
    variables: [
      { symbol: '\\Delta S_{\\text{isolated}}', meaning: 'Total entropy change of isolated system', unit: 'J/K' }
    ],
    validity: [
      'Strictly isolated system (zero mass, heat, or work exchange across universe boundary)'
    ],
    whenToUse: 'Use to determine spontaneous direction of physical and chemical transformations.',
    examInsight: 'A system’s entropy CAN decrease (e.g. water freezing in a freezer), BUT only if the surroundings experience a GREATER increase in entropy, so ΔS_total = ΔS_system + ΔS_surroundings ≥ 0!',
    relatedIds: ['m7-entropy-definition', 'm8-irreversible-entropy'],
    isHighYield: true
  },
  {
    id: 'm7-clausius-inequality',
    name: 'Clausius Inequality for Arbitrary Cycles',
    module: 'Second Law of Thermodynamics',
    moduleId: 7,
    category: 'Entropy',
    type: 'theorem',
    latex: '\\oint \\frac{\\delta Q}{T_b} \\le 0 \\quad (\\text{Reversible: } = 0, \\; \\text{Irreversible: } < 0)',
    description: 'The cyclic integral of heat transfer divided by boundary temperature T_b is zero for reversible cycles and strictly negative for irreversible cycles.',
    variables: [
      { symbol: 'T_b', meaning: 'Absolute temperature at the system boundary where heat crosses', unit: 'K' }
    ],
    validity: [
      'Any complete thermodynamic cycle'
    ],
    whenToUse: 'Use to mathematically test whether a cyclic path is reversible, irreversible, or impossible.',
    relatedIds: ['m7-entropy-definition'],
    dimensions: '[M L² T⁻² Θ⁻¹]'
  },

  // ── MODULE 08: REVERSIBLE AND IRREVERSIBLE PROCESSES ───────────────────────
  {
    id: 'm8-reversible-definition',
    name: 'Reversible Process Definition',
    module: 'Reversible and Irreversible Processes',
    moduleId: 8,
    category: 'Reversibility',
    type: 'core',
    latex: '\\text{Reversible: System } \\& \\text{ Surroundings Restored with } \\Delta S_{\\text{universe}} = 0',
    description: 'An ideal process that can be reversed along the exact same path without leaving any net trace or change in either the system or the surroundings. Represents the theoretical upper limit of thermodynamic efficiency.',
    variables: [
      { symbol: '\\Delta S_{\\text{universe}}', meaning: 'Total entropy change of the universe', unit: 'J/K' }
    ],
    validity: [
      'Requires infinitesimally small driving forces (dT → 0, dp → 0)',
      'Requires complete absence of friction, viscosity, turbulence, electrical resistance, and free expansion'
    ],
    whenToUse: 'Use to identify ideal benchmark processes in thermodynamics.',
    examInsight: 'A reversible process is a mathematical idealization: NO real-world process is 100% reversible because some friction, finite temperature difference, or turbulence is always present.',
    relatedIds: ['m8-quasistatic-process', 'm8-reversibility-criteria'],
    isHighYield: true
  },
  {
    id: 'm8-quasistatic-process',
    name: 'Quasistatic Process',
    module: 'Reversible and Irreversible Processes',
    moduleId: 8,
    category: 'Reversibility',
    type: 'rule',
    latex: '\\tau_{\\text{process}} \\gg \\tau_{\\text{relaxation}} \\implies \\text{Locus of Near-Equilibrium States}',
    description: 'A process that proceeds so infinitely slowly that the system remains in internal thermodynamic equilibrium at every intermediate instant, allowing its trajectory to be drawn as a continuous line on a state diagram.',
    variables: [
      { symbol: '\\tau', meaning: 'Characteristic timescale of process vs molecular relaxation', unit: 's' }
    ],
    validity: [
      'Process speed much slower than speed of sound in the gas'
    ],
    whenToUse: 'Use to justify integrating p dV on P-V diagrams.',
    examInsight: 'QUASISTATIC DOES NOT AUTOMATICALLY MEAN REVERSIBLE! A piston moving infinitely slowly against dry friction is quasistatic (pressure is uniform), but IRREVERSIBLE (friction generates heat). Reversible = Quasistatic + Frictionless.',
    relatedIds: ['m8-reversible-definition', 'm2-general-pv-work'],
    isHighYield: true
  },
  {
    id: 'm8-reversibility-criteria',
    name: 'Strict Criteria for Reversibility',
    module: 'Reversible and Irreversible Processes',
    moduleId: 8,
    category: 'Reversibility',
    type: 'rule',
    latex: '\\Delta T \\to 0, \\quad \\Delta p \\to 0, \\quad F_{\\text{friction}} = 0, \\quad \\nabla T \\to 0',
    description: 'For a process to be reversible, driving potential differences (temperature, pressure) must be infinitesimal, and all dissipative mechanisms (friction, unrestrained expansion, viscous shear, inelastic deformation) must be absent.',
    variables: [
      { symbol: '\\Delta T, \\Delta p', meaning: 'Driving gradients across boundary', unit: 'K, Pa' }
    ],
    validity: [
      'Necessary and sufficient conditions for thermodynamic reversibility'
    ],
    whenToUse: 'Use to evaluate whether an experimental setup is reversible.',
    relatedIds: ['m8-reversible-definition', 'm8-irreversible-causes']
  },
  {
    id: 'm8-irreversible-causes',
    name: 'Causes of Irreversibility in Nature',
    module: 'Reversible and Irreversible Processes',
    moduleId: 8,
    category: 'Irreversibility',
    type: 'rule',
    latex: '\\text{Irreversibility Sources: Friction, Finite } \\Delta T, \\text{ Free Expansion, Chemical Mixing}',
    description: 'Natural processes are irreversible due to dissipative effects (converting organized mechanical work into randomized thermal energy) and heat transfer across finite non-zero temperature intervals.',
    variables: [
      { symbol: 'S_{\\text{gen}}', meaning: 'Internal entropy generated (always > 0)', unit: 'J/K' }
    ],
    validity: [
      'All real physical and spontaneous chemical processes'
    ],
    whenToUse: 'Use to classify irreversible processes in exam questions.',
    relatedIds: ['m8-reversible-definition', 'm8-irreversible-entropy']
  },
  {
    id: 'm8-constant-pext-work',
    name: 'Irreversible Work against Constant External Pressure',
    module: 'Reversible and Irreversible Processes',
    moduleId: 8,
    category: 'Work Comparisons',
    type: 'equation',
    latex: 'W_{\\text{irrev}} = p_{\\text{ext}} (V_f - V_i) < W_{\\text{rev}} = \\int p \\, dV',
    description: 'When a gas expands irreversibly against constant external pressure, the work performed is strictly less than the maximum work produced during reversible expansion between the same volumes.',
    variables: [
      { symbol: 'W_{\\text{irrev}}', meaning: 'Irreversible work done', unit: 'J' },
      { symbol: 'W_{\\text{rev}}', meaning: 'Reversible work done', unit: 'J' },
      { symbol: 'p_{\\text{ext}}', meaning: 'Opposing external pressure', unit: 'Pa' }
    ],
    validity: [
      'Expansion between identical initial and final equilibrium volumes'
    ],
    whenToUse: 'Use to contrast irreversible expansion work against reversible expansion work.',
    examInsight: 'In an expansion between V_1 and V_2, REVERSIBLE expansion ALWAYS produces MAXIMUM work output! In compression, REVERSIBLE compression requires MINIMUM work input.',
    relatedIds: ['m2-work-external-pressure', 'm8-work-extremum-principle'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm8-irreversible-entropy',
    name: 'Entropy Generation in Irreversible Processes',
    module: 'Reversible and Irreversible Processes',
    moduleId: 8,
    category: 'Entropy',
    type: 'theorem',
    latex: '\\Delta S_{\\text{isolated}} = S_{\\text{gen}} > 0',
    description: 'Whenever an isolated system undergoes a spontaneous irreversible process, entropy is generated internally (S_gen > 0), causing the total entropy of the system to increase.',
    variables: [
      { symbol: 'S_{\\text{gen}}', meaning: 'Entropy generated due to internal irreversibilities', unit: 'J/K' }
    ],
    validity: [
      'Thermally and mechanically isolated system'
    ],
    whenToUse: 'Use to quantify irreversibility in spontaneous processes.',
    relatedIds: ['m7-isolated-entropy-increase', 'm8-free-expansion-irreversible'],
    dimensions: '[M L² T⁻² Θ⁻¹]'
  },
  {
    id: 'm8-work-extremum-principle',
    name: 'Work Extremum Theorem',
    module: 'Reversible and Irreversible Processes',
    moduleId: 8,
    category: 'Work Comparisons',
    type: 'theorem',
    latex: 'W_{\\text{expansion, irrev}} < W_{\\text{expansion, rev}}, \\quad |W_{\\text{compression, irrev}}| > |W_{\\text{compression, rev}}|',
    description: 'Between any two specified equilibrium states, a reversible path delivers the maximum possible work during expansion and requires the minimum possible work input during compression.',
    variables: [
      { symbol: 'W', meaning: 'Mechanical work exchanged', unit: 'J' }
    ],
    validity: [
      'Comparative processes connecting identical initial and final equilibrium states under specified constraints'
    ],
    whenToUse: 'Use to prove why real engines produce less power and real compressors consume more power than ideal ones.',
    relatedIds: ['m8-constant-pext-work'],
    isHighYield: true
  },
  {
    id: 'm8-free-expansion-irreversible',
    name: 'Free Expansion as the Prototype of Irreversibility',
    module: 'Reversible and Irreversible Processes',
    moduleId: 8,
    category: 'Irreversibility',
    type: 'theorem',
    latex: 'Q = 0, \\; W = 0, \\; \\Delta U = 0, \\; \\Delta T = 0 \\implies \\Delta S = n R \\ln\\left(\\frac{V_f}{V_i}\\right) > 0',
    description: 'Even though isolated free expansion of an ideal gas has Q = 0, W = 0, ΔU = 0, and ΔT = 0, it is 100% IRREVERSIBLE: entropy increases by n R ln(V_f/V_i) > 0 with zero heat transfer!',
    variables: [
      { symbol: '\\Delta S', meaning: 'Entropy generated in free expansion', unit: 'J/K' },
      { symbol: 'V_f / V_i', meaning: 'Expansion volume ratio (> 1)', unit: 'dimensionless' }
    ],
    validity: [
      'Ideal gas expanding into vacuum in thermally isolated container'
    ],
    whenToUse: 'Use to illustrate that zero heat transfer does not mean constant entropy if the process is irreversible.',
    examInsight: 'Notice how ΔS is calculated: you cannot integrate δQ/T along the real path because δQ = 0! You MUST construct an imaginary REVERSIBLE isothermal path between the same states, where ΔS = Q_rev / T = n R ln(V_f/V_i)!',
    relatedIds: ['m6-free-expansion-ideal', 'm7-entropy-definition'],
    dimensions: '[M L² T⁻² Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm8-rev-vs-free-comparison',
    name: 'Reversible Isothermal vs Free Expansion Comparison',
    module: 'Reversible and Irreversible Processes',
    moduleId: 8,
    category: 'Process Comparison',
    type: 'rule',
    latex: '\\text{Rev Iso: } W = nRT\\ln\\frac{V_f}{V_i}, \\; Q = W \\quad \\text{vs} \\quad \\text{Free Exp: } W = 0, \\; Q = 0',
    description: 'Both processes connect the exact same initial and final equilibrium states (same T, same V_i, same V_f, so identical ΔU = 0 and identical ΔS_sys), yet have completely different work output and heat exchange.',
    variables: [
      { symbol: 'W, Q, \\Delta U', meaning: 'First Law quantities', unit: 'J' }
    ],
    validity: [
      'Same initial and final equilibrium states of an ideal gas'
    ],
    whenToUse: 'Use to explain path dependence and the distinction between internal energy changes and boundary energy transfers.',
    examInsight: 'This comparison proves beyond doubt that Q and W are NOT state functions: two completely different processes between the identical states have W > 0 vs W = 0!',
    relatedIds: ['m6-isothermal-work', 'm8-free-expansion-irreversible'],
    isHighYield: true
  },

  // ── MODULE 09: CARNOT ENGINE AND REFRIGERATORS ─────────────────────────────
  {
    id: 'm9-carnot-engine-concept',
    name: 'Carnot Heat Engine Definition',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Carnot Cycle',
    type: 'core',
    latex: '\\text{Carnot Cycle: 2 Reversible Isotherms} + \\text{2 Reversible Adiabats}',
    description: 'An ideal, frictionless, reversible cyclic heat engine operating between two fixed thermal reservoirs at temperatures T_H and T_C. It delivers the maximum theoretically possible thermal efficiency permitted by the laws of physics.',
    variables: [
      { symbol: 'T_H', meaning: 'Hot reservoir temperature in Kelvin', unit: 'K' },
      { symbol: 'T_C', meaning: 'Cold reservoir temperature in Kelvin', unit: 'K' }
    ],
    validity: [
      'Two infinite-capacity thermal reservoirs at constant temperatures T_H > T_C > 0',
      'All four stages are strictly reversible'
    ],
    whenToUse: 'Use as the gold-standard theoretical benchmark for heat engines.',
    examInsight: 'Carnot efficiency depends SOLELY on reservoir temperatures T_H and T_C, completely INDEPENDENT of the working substance (helium, steam, air, or anything else)!',
    relatedIds: ['m9-carnot-four-stages', 'm9-carnot-efficiency'],
    isHighYield: true
  },
  {
    id: 'm9-carnot-four-stages',
    name: 'The Four Stages of the Carnot Cycle',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Carnot Cycle',
    type: 'rule',
    latex: 'A \\xrightarrow[T_H]{\\text{rev iso}} B \\xrightarrow[Q=0]{\\text{rev ad}} C \\xrightarrow[T_C]{\\text{rev iso}} D \\xrightarrow[Q=0]{\\text{rev ad}} A',
    description: 'Stage 1 (A→B): Reversible isothermal expansion at T_H (absorbs Q_H). Stage 2 (B→C): Reversible adiabatic expansion cooling from T_H to T_C. Stage 3 (C→D): Reversible isothermal compression at T_C (rejects Q_C). Stage 4 (D→A): Reversible adiabatic compression heating back from T_C to T_H.',
    variables: [
      { symbol: 'A, B, C, D', meaning: 'Four vertex equilibrium states on P-V diagram', unit: 'states' }
    ],
    validity: [
      'Traced in CLOCKWISE direction on P-V diagram to produce positive net work'
    ],
    whenToUse: 'Use to analyze individual stages of the Carnot cycle.',
    examInsight: 'Volume ratios in the isothermal stages are equal: V_B / V_A = V_C / V_D. This guarantees that heat ratio Q_C / Q_H equals T_C / T_H!',
    relatedIds: ['m9-carnot-heat-ratio', 'm9-carnot-efficiency'],
    isHighYield: true
  },
  {
    id: 'm9-carnot-efficiency',
    name: 'Carnot Engine Thermal Efficiency',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Carnot Cycle',
    type: 'equation',
    latex: '\\eta_C = 1 - \\frac{T_C}{T_H} = \\frac{T_H - T_C}{T_H}',
    description: 'The maximum theoretical efficiency of any heat engine operating between hot reservoir T_H and cold reservoir T_C.',
    variables: [
      { symbol: '\\eta_C', meaning: 'Carnot thermal efficiency', unit: 'dimensionless' },
      { symbol: 'T_H', meaning: 'Hot reservoir absolute temperature', unit: 'K' },
      { symbol: 'T_C', meaning: 'Cold reservoir absolute temperature', unit: 'K' }
    ],
    validity: [
      'T_H and T_C MUST BE IN STRICT KELVIN (never Celsius!)',
      'T_H > T_C > 0 K'
    ],
    whenToUse: 'Use to calculate the maximum theoretical efficiency between two temperatures.',
    examInsight: 'FATAL EXAM ERROR: Computing 1 - (27/127) using Celsius gives 78.7%, which is completely WRONG! Convert to Kelvin first: 1 - 300/400 = 0.25 (25%)!',
    relatedIds: ['m9-carnot-heat-ratio', 'm9-carnot-work'],
    dimensions: '[1]',
    isHighYield: true
  },
  {
    id: 'm9-carnot-heat-ratio',
    name: 'Carnot Cycle Heat-to-Temperature Ratio',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Carnot Cycle',
    type: 'theorem',
    latex: '\\frac{Q_C}{Q_H} = \\frac{T_C}{T_H} \\iff \\frac{Q_H}{T_H} = \\frac{Q_C}{T_C}',
    description: 'For any reversible Carnot cycle, the ratio of rejected heat magnitude to absorbed heat magnitude strictly equals the ratio of absolute reservoir temperatures.',
    variables: [
      { symbol: 'Q_H, Q_C', meaning: 'Heat absorbed and rejected magnitudes', unit: 'J' },
      { symbol: 'T_H, T_C', meaning: 'Reservoir temperatures in Kelvin', unit: 'K' }
    ],
    validity: [
      'Reversible Carnot cycle',
      'Temperatures in Kelvin'
    ],
    whenToUse: 'Use to determine heat rejected Q_C when heat absorbed Q_H and temperatures are known.',
    examInsight: 'Notice that Q_H/T_H - Q_C/T_C = 0, proving that the net entropy change over one complete Carnot cycle is ZERO: ∮ dS = 0.',
    relatedIds: ['m9-carnot-efficiency', 'm7-entropy-definition'],
    isHighYield: true
  },
  {
    id: 'm9-carnot-work',
    name: 'Carnot Engine Net Work Output',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Carnot Cycle',
    type: 'equation',
    latex: 'W_{\\text{out}} = Q_H - Q_C = Q_H \\left(1 - \\frac{T_C}{T_H}\\right) = Q_H \\, \\eta_C',
    description: 'Net useful mechanical work produced per cycle by a reversible Carnot engine.',
    variables: [
      { symbol: 'W_{\\text{out}}', meaning: 'Net work output per cycle', unit: 'J' },
      { symbol: 'Q_H', meaning: 'Heat input from hot reservoir', unit: 'J' }
    ],
    validity: [
      'Reversible Carnot cycle'
    ],
    whenToUse: 'Use to find power output or work done per cycle by a Carnot engine.',
    relatedIds: ['m9-carnot-efficiency', 'm9-carnot-heat-ratio'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm9-carnot-rejected-heat',
    name: 'Carnot Engine Rejected Heat',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Carnot Cycle',
    type: 'equation',
    latex: 'Q_C = Q_H \\frac{T_C}{T_H} = Q_H (1 - \\eta_C)',
    description: 'Waste heat discharged into the cold sink by a Carnot engine during isothermal compression at T_C.',
    variables: [
      { symbol: 'Q_C', meaning: 'Heat rejected to cold reservoir', unit: 'J' }
    ],
    validity: [
      'Reversible Carnot cycle'
    ],
    whenToUse: 'Use to compute heat released into river/ambient cooling by a Carnot plant.',
    relatedIds: ['m9-carnot-heat-ratio'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm9-temperature-from-efficiency',
    name: 'Reservoir Temperatures from Carnot Efficiency',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Carnot Cycle',
    type: 'equation',
    latex: 'T_C = T_H (1 - \\eta_C), \\quad T_H = \\frac{T_C}{1 - \\eta_C}',
    description: 'Algebraic rearrangement to solve for unknown hot or cold reservoir temperatures given Carnot efficiency.',
    variables: [
      { symbol: 'T_C, T_H', meaning: 'Reservoir temperatures', unit: 'K' },
      { symbol: '\\eta_C', meaning: 'Carnot efficiency (0 ≤ η_C < 1)', unit: 'dimensionless' }
    ],
    validity: [
      'Valid Carnot efficiency η_C < 1'
    ],
    whenToUse: 'Use when questions ask what hot temperature is required to boost efficiency from 40% to 50%.',
    examInsight: 'If efficiency is 50%, T_H = T_C / 0.5 = 2 T_C: the hot reservoir must be EXACTLY DOUBLE the Kelvin temperature of the cold reservoir!',
    relatedIds: ['m9-carnot-efficiency'],
    dimensions: '[Θ]'
  },
  {
    id: 'm9-efficiency-optimization',
    name: 'Methods to Increase Carnot Efficiency',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Carnot Cycle',
    type: 'rule',
    latex: '\\frac{\\partial \\eta_C}{\\partial T_H} = \\frac{T_C}{T_H^2} > 0, \\quad \\frac{\\partial \\eta_C}{\\partial T_C} = -\\frac{1}{T_H} < 0',
    description: 'To increase Carnot efficiency: either increase hot reservoir temperature T_H, or decrease cold reservoir temperature T_C. Decreasing T_C by ΔT produces a greater percentage increase in efficiency than raising T_H by the same ΔT!',
    variables: [
      { symbol: '\\eta_C', meaning: 'Carnot efficiency', unit: 'dimensionless' }
    ],
    validity: [
      'T_H > T_C > 0'
    ],
    whenToUse: 'Use to answer comparative questions on whether changing T_H or T_C has a bigger effect.',
    examInsight: 'Decreasing cold temperature T_C by 10 K is MORE effective at boosting efficiency than raising hot temperature T_H by 10 K, because T_H is larger in the denominator.',
    relatedIds: ['m9-carnot-efficiency'],
    isHighYield: true
  },
  {
    id: 'm9-refrigerator-concept',
    name: 'Reversed Heat Engine (Refrigerator Model)',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Refrigerators',
    type: 'core',
    latex: 'W_{\\text{in}} = Q_H - Q_C \\iff Q_H = Q_C + W_{\\text{in}}',
    description: 'A refrigerator operates in a reversed cycle (counterclockwise on P-V diagram), using work input W_in to extract heat Q_C from a cold space and exhaust heat Q_H to a warmer environment.',
    variables: [
      { symbol: 'Q_C', meaning: 'Heat extracted from cold refrigerated space', unit: 'J' },
      { symbol: 'W_{\\text{in}}', meaning: 'Work input supplied by compressor', unit: 'J' },
      { symbol: 'Q_H', meaning: 'Heat dumped to warm room/surroundings', unit: 'J' }
    ],
    validity: [
      'Cyclic refrigeration system with ΔU = 0 per cycle'
    ],
    whenToUse: 'Use as the energy balance for all refrigerator and heat pump problems.',
    examInsight: 'Leaving a refrigerator door open in a closed room HEATS UP the room! Because Q_H = Q_C + W_in, the heat dumped out the back coils exceeds the cooling extracted by W_in!',
    relatedIds: ['m9-refrigerator-cop', 'm9-heatpump-cop'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm9-refrigerator-cop',
    name: 'Coefficient of Performance of a Refrigerator (COP_R)',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Refrigerators',
    type: 'equation',
    latex: '\\beta = \\mathrm{COP}_R = \\frac{\\text{Benefit}}{\\text{Cost}} = \\frac{Q_C}{W_{\\text{in}}} = \\frac{Q_C}{Q_H - Q_C}',
    description: 'Efficiency figure-of-merit for a refrigerator: the ratio of heat removed from the cold refrigerated space to the mechanical work input required.',
    variables: [
      { symbol: '\\mathrm{COP}_R', meaning: 'Coefficient of performance of refrigerator (β)', unit: 'dimensionless' },
      { symbol: 'Q_C', meaning: 'Heat removed from cold box', unit: 'J' },
      { symbol: 'W_{\\text{in}}', meaning: 'Work input consumed', unit: 'J' }
    ],
    validity: [
      'Can be, and frequently is, strictly GREATER than 1.0 (e.g. COP = 3 to 5)'
    ],
    whenToUse: 'Use to evaluate refrigerator performance.',
    examInsight: 'COP IS NOT EFFICIENCY! Efficiency must be < 1.0, but COP CAN BE MUCH GREATER THAN 1.0! A COP of 4 means 1 Joule of electric work moves 4 Joules of heat out of the freezer.',
    relatedIds: ['m9-carnot-refrigerator-cop', 'm9-heatpump-cop'],
    dimensions: '[1]',
    isHighYield: true
  },
  {
    id: 'm9-carnot-refrigerator-cop',
    name: 'Carnot Refrigerator Maximum COP',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Refrigerators',
    type: 'equation',
    latex: '\\mathrm{COP}_{R, \\text{Carnot}} = \\frac{T_C}{T_H - T_C}',
    description: 'The maximum theoretical COP for any refrigerator operating between cold temperature T_C and hot environment T_H.',
    variables: [
      { symbol: 'T_C, T_H', meaning: 'Absolute temperatures in Kelvin', unit: 'K' }
    ],
    validity: [
      'Reversible reversed Carnot cycle',
      'Temperatures in Kelvin (T_H > T_C > 0)'
    ],
    whenToUse: 'Use to find the maximum possible cooling effect for a given compressor power.',
    examInsight: 'As the freezer gets colder (T_C drops) or the kitchen gets hotter (T_H rises), T_H - T_C increases and COP drops drastically! Freezers are far less efficient than air conditioners.',
    relatedIds: ['m9-refrigerator-cop', 'm9-carnot-heatpump-cop'],
    dimensions: '[1]',
    isHighYield: true
  },
  {
    id: 'm9-heatpump-cop',
    name: 'Coefficient of Performance of a Heat Pump (COP_{HP})',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Heat Pumps',
    type: 'equation',
    latex: '\\gamma_{\\text{HP}} = \\mathrm{COP}_{\\text{HP}} = \\frac{\\text{Benefit}}{\\text{Cost}} = \\frac{Q_H}{W_{\\text{in}}} = \\frac{Q_H}{Q_H - Q_C}',
    description: 'Efficiency figure-of-merit for a heat pump: the ratio of heat delivered to the warm living space to the electrical work input required.',
    variables: [
      { symbol: '\\mathrm{COP}_{\\text{HP}}', meaning: 'Coefficient of performance of heat pump', unit: 'dimensionless' },
      { symbol: 'Q_H', meaning: 'Heat delivered to warm room', unit: 'J' },
      { symbol: 'W_{\\text{in}}', meaning: 'Work input', unit: 'J' }
    ],
    validity: [
      'Always strictly greater than 1.0 (always delivers more heat than electrical work consumed)'
    ],
    whenToUse: 'Use to evaluate building space-heating efficiency.',
    examInsight: 'A heat pump is vastly superior to an electric resistance heater! A space heater has COP = 1 (1 J electricity = 1 J heat). A heat pump with COP = 4 delivers 4 J of heat for every 1 J of electricity.',
    relatedIds: ['m9-refrigerator-cop', 'm9-cop-relationship'],
    dimensions: '[1]',
    isHighYield: true
  },
  {
    id: 'm9-carnot-heatpump-cop',
    name: 'Carnot Heat Pump Maximum COP',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Heat Pumps',
    type: 'equation',
    latex: '\\mathrm{COP}_{\\text{HP}, \\text{Carnot}} = \\frac{T_H}{T_H - T_C}',
    description: 'Maximum theoretical COP for a heat pump operating between outdoor reservoir T_C and indoor reservoir T_H.',
    variables: [
      { symbol: 'T_H, T_C', meaning: 'Temperatures in Kelvin', unit: 'K' }
    ],
    validity: [
      'Reversible Carnot cycle'
    ],
    whenToUse: 'Use to calculate maximum heat delivery to a room.',
    relatedIds: ['m9-heatpump-cop', 'm9-carnot-refrigerator-cop'],
    dimensions: '[1]'
  },
  {
    id: 'm9-cop-relationship',
    name: 'Fundamental Refrigerator vs Heat Pump COP Relation',
    module: 'Carnot Engine and Refrigerators',
    moduleId: 9,
    category: 'Heat Pumps & Refrigerators',
    type: 'theorem',
    latex: '\\mathrm{COP}_{\\text{HP}} = \\mathrm{COP}_R + 1 \\iff \\frac{T_H}{T_H - T_C} = \\frac{T_C}{T_H - T_C} + 1',
    description: 'For any device operating across the exact same cycle, the heat-pump COP is always exactly 1 greater than the refrigerator COP because Q_H = Q_C + W_in.',
    variables: [
      { symbol: '\\mathrm{COP}_{\\text{HP}}', meaning: 'Heat pump performance', unit: 'dimensionless' },
      { symbol: '\\mathrm{COP}_R', meaning: 'Refrigerator performance', unit: 'dimensionless' }
    ],
    validity: [
      'Same operating cycle and reservoir temperatures'
    ],
    whenToUse: 'Use to convert instantly between refrigerator COP and heat pump COP without re-deriving.',
    examInsight: 'If a refrigerator has COP_R = 4.0, operated as a heat pump it automatically has COP_HP = 5.0! The extra 1 comes from the fact that all electrical work W_in also turns into heat delivered to the room.',
    relatedIds: ['m9-refrigerator-cop', 'm9-heatpump-cop'],
    dimensions: '[1]',
    isHighYield: true
  }
];

export const FORMULA_VAULT_CARDS = FORMULA_VAULT_ENTRIES;

// ── 7 SPECIALIZED REFERENCE TABLES ──────────────────────────────────────────

export const THERMO_QUANTITIES_TABLE: ThermoQuantityTableItem[] = [
  {
    quantity: 'Internal Energy',
    symbol: 'U',
    siUnit: 'J (Joules)',
    dimensions: '[M L² T⁻²]',
    nature: 'State Function',
    physicalMeaning: 'Total microscopic kinetic and intermolecular potential energy stored within system; path-independent change ΔU.'
  },
  {
    quantity: 'Heat Transfer',
    symbol: 'Q',
    siUnit: 'J (Joules)',
    dimensions: '[M L² T⁻²]',
    nature: 'Path Function',
    physicalMeaning: 'Thermal energy transferred across boundary driven solely by temperature difference; inexact differential δQ.'
  },
  {
    quantity: 'Mechanical Work',
    symbol: 'W',
    siUnit: 'J (Joules)',
    dimensions: '[M L² T⁻²]',
    nature: 'Path Function',
    physicalMeaning: 'Energy transferred across boundary via macroscopic displacement against force (∫ p dV); inexact differential δW.'
  },
  {
    quantity: 'Thermodynamic Temperature',
    symbol: 'T',
    siUnit: 'K (Kelvin)',
    dimensions: '[Θ]',
    nature: 'State Function',
    physicalMeaning: 'Intensive state variable governing thermal equilibrium and spontaneous direction of heat flow.'
  },
  {
    quantity: 'Absolute Pressure',
    symbol: 'p',
    siUnit: 'Pa (N/m²)',
    dimensions: '[M L⁻¹ T⁻²]',
    nature: 'State Function',
    physicalMeaning: 'Normal force per unit area exerted by fluid particles colliding with container walls.'
  },
  {
    quantity: 'Volume',
    symbol: 'V',
    siUnit: 'm³',
    dimensions: '[L³]',
    nature: 'State Function',
    physicalMeaning: 'Extensive geometric spatial capacity occupied by the macroscopic system.'
  },
  {
    quantity: 'Entropy',
    symbol: 'S',
    siUnit: 'J/K',
    dimensions: '[M L² T⁻² Θ⁻¹]',
    nature: 'State Function',
    physicalMeaning: 'State measure of thermal energy dispersal and macroscopic irreversibility; dS = δQ_rev / T.'
  }
];

export const FIRST_LAW_SIGN_TABLE: SignConventionTableItem[] = [
  {
    quantity: 'Heat Transfer Q',
    symbol: 'Q',
    positiveSign: 'Heat absorbed by system (+Q into system)',
    negativeSign: 'Heat rejected by system (-Q out of system)',
    zeroCondition: 'Adiabatic boundary (Q = 0)',
    iiserExamPitfall: 'Never treat heat as stored inside the gas: Q exists only during transfer across the boundary.'
  },
  {
    quantity: 'Work by System W_by',
    symbol: 'W_{\\text{by}}',
    positiveSign: 'Expansion (V_f > V_i, gas pushes surroundings)',
    negativeSign: 'Compression (V_f < V_i, surroundings push gas)',
    zeroCondition: 'Rigid isochoric vessel (dV = 0)',
    iiserExamPitfall: 'Check if question defines W as work done BY or ON the gas: W_on = -W_by.'
  },
  {
    quantity: 'Internal Energy ΔU',
    symbol: '\\Delta U',
    positiveSign: 'Gas warms up / internal energy increases (T_f > T_i)',
    negativeSign: 'Gas cools down / internal energy decreases (T_f < T_i)',
    zeroCondition: 'Isothermal ideal gas or complete cycle (ΔT = 0)',
    iiserExamPitfall: 'ΔU = n C_V ΔT applies to ALL ideal gas processes, not only constant-volume ones!'
  }
];

export const HEAT_CAPACITIES_TABLE: HeatCapacityTableItem[] = [
  {
    propertyOrModel: 'General Heat Capacity',
    symbol: 'C',
    formula: 'C = \\delta Q / dT',
    siUnit: 'J/K',
    degreesOfFreedom: 'Process Dependent',
    gammaRatio: 'Variable',
    conditions: 'Extensive property; depends on process constraints (C_P vs C_V).'
  },
  {
    propertyOrModel: 'Mass-Specific Heat',
    symbol: 'c',
    formula: 'c = Q / (m \\Delta T)',
    siUnit: 'J/(kg·K)',
    degreesOfFreedom: 'Substance Dependent',
    gammaRatio: 'c_p / c_v',
    conditions: 'Per unit mass; liquid water c ≈ 4184 J/(kg·K).'
  },
  {
    propertyOrModel: 'Molar Constant-Volume',
    symbol: 'C_{V,m}',
    formula: 'C_{V,m} = \\frac{1}{n}(\\partial U / \\partial T)_V = \\frac{R}{\\gamma - 1}',
    siUnit: 'J/(mol·K)',
    degreesOfFreedom: 'f (translational + rot + vib)',
    gammaRatio: 'γ = C_P / C_V',
    conditions: 'Defines internal energy change dU = n C_{V,m} dT.'
  },
  {
    propertyOrModel: 'Molar Constant-Pressure',
    symbol: 'C_{P,m}',
    formula: 'C_{P,m} = C_{V,m} + R = \\frac{\\gamma R}{\\gamma - 1}',
    siUnit: 'J/(mol·K)',
    degreesOfFreedom: 'f + 2 (includes PV work)',
    gammaRatio: 'γ = C_P / C_V',
    conditions: 'Defines enthalpy change dH = n C_{P,m} dT.'
  },
  {
    propertyOrModel: 'Monatomic Ideal Gas',
    symbol: 'He, Ne, Ar',
    formula: 'C_V = 1.5R, \\; C_P = 2.5R',
    siUnit: 'J/(mol·K)',
    degreesOfFreedom: 'f = 3 (translational only)',
    gammaRatio: '5/3 ≈ 1.667',
    conditions: 'Pure noble gases across wide temperature ranges.'
  },
  {
    propertyOrModel: 'Diatomic Gas (Rigid)',
    symbol: 'N₂, O₂, Air',
    formula: 'C_V = 2.5R, \\; C_P = 3.5R',
    siUnit: 'J/(mol·K)',
    degreesOfFreedom: 'f = 5 (3 trans + 2 rot)',
    gammaRatio: '7/5 = 1.400',
    conditions: 'Room temperature standard diatomic gases (vibrational modes frozen).'
  },
  {
    propertyOrModel: 'Non-Linear Polyatomic',
    symbol: 'H₂O, CH₄, CO₂',
    formula: 'C_V = 3R, \\; C_P = 4R',
    siUnit: 'J/(mol·K)',
    degreesOfFreedom: 'f = 6 (3 trans + 3 rot)',
    gammaRatio: '4/3 ≈ 1.333',
    conditions: 'Room temperature polyatomic molecules without active vibrations.'
  }
];

export const PROCESSES_COMP_TABLE: ProcessComparisonTableItem[] = [
  {
    processName: 'Isothermal Ideal Gas',
    constantCondition: 'T = constant (ΔT = 0)',
    pvEquation: 'p V = constant',
    workDoneFormula: 'W = n R T \\ln(V_f / V_i)',
    heatTransferFormula: 'Q = W_{\\text{by}}',
    internalEnergyChange: 'ΔU = 0',
    keyExamTrap: 'Valid for ideal gases only! Real substances change internal energy at constant T.'
  },
  {
    processName: 'Isochoric Process',
    constantCondition: 'V = constant (dV = 0)',
    pvEquation: 'p / T = constant',
    workDoneFormula: 'W_{pV} = 0',
    heatTransferFormula: 'Q_V = ΔU',
    internalEnergyChange: 'ΔU = n C_{V,m} ΔT',
    keyExamTrap: 'Zero work does not mean zero heat: all heat goes entirely into increasing internal energy.'
  },
  {
    processName: 'Isobaric Ideal Gas',
    constantCondition: 'p = constant (dp = 0)',
    pvEquation: 'V / T = constant',
    workDoneFormula: 'W = p ΔV = n R ΔT',
    heatTransferFormula: 'Q_P = n C_{P,m} ΔT',
    internalEnergyChange: 'ΔU = n C_{V,m} ΔT',
    keyExamTrap: 'For monatomic gas, 40% of supplied heat becomes work, 60% becomes internal energy.'
  },
  {
    processName: 'Reversible Adiabatic',
    constantCondition: 'Q = 0, isentropic (ΔS = 0)',
    pvEquation: 'p V^γ = const, \\; T V^{γ-1} = const',
    workDoneFormula: 'W = (p_i V_i - p_f V_f)/(γ - 1)',
    heatTransferFormula: 'Q = 0',
    internalEnergyChange: 'ΔU = -W_{\\text{by}}',
    keyExamTrap: 'pV^γ applies ONLY to REVERSIBLE paths! Does not apply to free expansion.'
  },
  {
    processName: 'Complete Cyclic Process',
    constantCondition: 'Initial state = Final state',
    pvEquation: 'Closed P-V loop',
    workDoneFormula: 'W_{\\text{net}} = ∮ p dV',
    heatTransferFormula: 'Q_{\\text{net}} = W_{\\text{net}}',
    internalEnergyChange: 'ΔU_{\\text{cycle}} = 0',
    keyExamTrap: 'Internal energy change over ANY complete cycle is ALWAYS strictly zero.'
  },
  {
    processName: 'Isolated Free Expansion',
    constantCondition: 'p_ext = 0, Q = 0',
    pvEquation: 'Non-equilibrium trajectory',
    workDoneFormula: 'W = 0 (no opposing force)',
    heatTransferFormula: 'Q = 0',
    internalEnergyChange: 'ΔU = 0, \\; ΔT = 0',
    keyExamTrap: 'Highly irreversible process! Even though ΔT = 0, it is NOT isothermal: ΔS > 0.'
  }
];

export const REV_IRREV_TABLE: ReversibleIrreversibleTableItem[] = [
  {
    characteristic: 'Thermodynamic Path',
    reversibleProcess: 'Continuous locus of nearby equilibrium states',
    irreversibleProcess: 'Passes through non-equilibrium turbulence and gradients',
    practicalExample: 'Frictionless slow piston vs sudden bursting membrane',
    iiserTakeaway: 'Only quasistatic equilibrium paths can be drawn as solid lines on P-V diagrams.'
  },
  {
    characteristic: 'Dissipation & Friction',
    reversibleProcess: 'Zero friction, zero viscous drag, zero electrical resistance',
    irreversibleProcess: 'Mechanical energy dissipated into randomized thermal vibrations',
    practicalExample: 'Ideal pendulum vs pendulum swinging in viscous air',
    iiserTakeaway: 'Any mechanical friction automatically makes a process irreversible.'
  },
  {
    characteristic: 'Temperature Gradients',
    reversibleProcess: 'Heat transfer across infinitesimal difference (dT → 0)',
    irreversibleProcess: 'Heat transfer across finite temperature difference (ΔT > 0)',
    practicalExample: 'Heat bath at 300.001 K vs ice cube dropped in boiling water',
    iiserTakeaway: 'Heat transfer across finite ΔT is always completely irreversible.'
  },
  {
    characteristic: 'Universe Entropy Change',
    reversibleProcess: 'ΔS_universe = ΔS_system + ΔS_surroundings = 0',
    irreversibleProcess: 'ΔS_universe = S_gen > 0 (strictly positive)',
    practicalExample: 'Reversible Carnot cycle vs spontaneous cooling of coffee cup',
    iiserTakeaway: 'Entropy generation S_gen > 0 is the hallmark of natural irreversibility.'
  },
  {
    characteristic: 'Expansion Work Output',
    reversibleProcess: 'Delivers MAXIMUM possible work output: W_rev = ∫ p dV',
    irreversibleProcess: 'Delivers strictly less work: W_irrev = p_ext ΔV < W_rev',
    practicalExample: 'Quasistatic expansion vs expansion against low p_ext',
    iiserTakeaway: 'Reversible expansion maximizes work; reversible compression minimizes work.'
  }
];

export const ENGINE_REFRIGERATOR_TABLE: EngineRefrigeratorTableItem[] = [
  {
    deviceType: 'Heat Engine',
    reservoirFlow: 'Absorbs Q_H from hot source, dumps Q_C to cold sink',
    workTransfer: 'Produces net positive work output (W_out > 0)',
    performanceMetric: 'Thermal Efficiency η = W_out / Q_H',
    definingFormula: 'η = 1 - Q_C / Q_H',
    carnotIdealLimit: 'η_Carnot = 1 - T_C / T_H (Always < 1.0)'
  },
  {
    deviceType: 'Refrigerator',
    reservoirFlow: 'Removes Q_C from cold space, dumps Q_H to hot ambient',
    workTransfer: 'Consumes external work input (W_in > 0)',
    performanceMetric: 'Coefficient of Performance COP_R = Q_C / W_in',
    definingFormula: 'COP_R = Q_C / (Q_H - Q_C)',
    carnotIdealLimit: 'COP_{R, Carnot} = T_C / (T_H - T_C) (Can be > 1.0)'
  },
  {
    deviceType: 'Heat Pump',
    reservoirFlow: 'Extracts Q_C from cold outside, delivers Q_H to warm room',
    workTransfer: 'Consumes external work input (W_in > 0)',
    performanceMetric: 'Coefficient of Performance COP_HP = Q_H / W_in',
    definingFormula: 'COP_HP = Q_H / (Q_H - Q_C) = COP_R + 1',
    carnotIdealLimit: 'COP_{HP, Carnot} = T_H / (T_H - T_C) (Always > 1.0)'
  }
];

export const CARNOT_RELATIONS_TABLE: CarnotRelationTableItem[] = [
  {
    concept: 'Carnot Engine Efficiency',
    symbol: 'η_C',
    formula: 'η_C = 1 - T_C / T_H',
    temperatureUnits: 'Strictly Kelvin (K)',
    validityCondition: 'Two constant-temperature reservoirs, reversible operation',
    examInsight: 'Never plug Celsius into 1 - T_C/T_H: you will get completely invalid answers!'
  },
  {
    concept: 'Carnot Heat Ratio',
    symbol: 'Q_C / Q_H',
    formula: 'Q_C / Q_H = T_C / T_H',
    temperatureUnits: 'Strictly Kelvin (K)',
    validityCondition: 'Reversible Carnot cycle',
    examInsight: 'Enables calculating waste heat rejection directly from reservoir temperatures.'
  },
  {
    concept: 'Carnot Net Work',
    symbol: 'W_out',
    formula: 'W_out = Q_H (1 - T_C / T_H)',
    temperatureUnits: 'Strictly Kelvin (K)',
    validityCondition: 'Reversible Carnot engine',
    examInsight: 'Maximum work extractable from a heat parcel Q_H.'
  },
  {
    concept: 'Carnot Refrigerator COP',
    symbol: 'COP_R',
    formula: 'COP_R = T_C / (T_H - T_C)',
    temperatureUnits: 'Strictly Kelvin (K)',
    validityCondition: 'Reversed Carnot cycle',
    examInsight: 'COP decreases as the cold space gets colder or the ambient room gets hotter.'
  },
  {
    concept: 'Carnot Heat Pump COP',
    symbol: 'COP_HP',
    formula: 'COP_HP = T_H / (T_H - T_C) = COP_R + 1',
    temperatureUnits: 'Strictly Kelvin (K)',
    validityCondition: 'Reversed Carnot cycle',
    examInsight: 'Always delivers more heat to the room than the electricity consumed.'
  }
];

// ── 28 HIGH-YIELD IISER EXAM WARNINGS ───────────────────────────────────────

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    title: 'Heat is NOT Internal Energy',
    trap: 'Stating that a body "contains heat" or that a 50 °C block has "more heat" than a 20 °C block.',
    correctConcept: 'Bodies possess internal energy U (state function). Heat Q is energy in transit across a boundary driven by a temperature difference. Heat exists only during transfer.',
    formula: 'U \\; (\\text{State Property}) \\quad \\text{vs} \\quad Q \\; (\\text{Path Boundary Transfer})',
    highYieldTag: 'Concept Distinction'
  },
  {
    id: 'trap-02',
    title: 'Work and Heat Are Path Functions',
    trap: 'Writing ΔQ or ΔW, or assuming work done between two states is unique without knowing the path.',
    correctConcept: 'Heat and work depend on the specific path taken between states. Only state functions (U, p, V, T, H, S) possess exact differentials and path-independent changes Δ.',
    formula: '\\oint dU = 0 \\quad \\text{but} \\quad \\oint \\delta W \\neq 0, \\; \\oint \\delta Q \\neq 0',
    highYieldTag: 'Path Function'
  },
  {
    id: 'trap-03',
    title: 'Strict Sign Convention Discipline',
    trap: 'Mixing work done BY the gas with work done ON the gas in ΔU = Q - W.',
    correctConcept: 'In physics convention: Q > 0 is heat entering system; W_by > 0 is work done BY system on surroundings (expansion). ΔU = Q - W_by.',
    formula: '\\Delta U = Q - W_{\\text{by}} \\iff Q = \\Delta U + W_{\\text{by}}',
    highYieldTag: 'Sign Convention'
  },
  {
    id: 'trap-04',
    title: 'Expansion Work Sign',
    trap: 'Assuming compression produces positive work output.',
    correctConcept: 'Expansion (V_f > V_i) means the gas pushes the surroundings, performing POSITIVE work W_by > 0. Compression means surroundings push the gas, so W_by < 0.',
    formula: 'W_{\\text{by}} = \\int_{V_i}^{V_f} p \\, dV > 0 \\; (V_f > V_i)',
    highYieldTag: 'Work Sign'
  },
  {
    id: 'trap-05',
    title: 'Isochoric Boundary Work is Strictly Zero',
    trap: 'Assuming pressure change in a rigid tank does work.',
    correctConcept: 'If volume is constant (dV = 0), pressure-volume boundary work is identically zero: W = 0. All heat added goes directly into internal energy: Q_V = ΔU.',
    formula: 'dV = 0 \\implies W_{pV} = 0, \\quad Q_V = \\Delta U',
    highYieldTag: 'Isochoric Rule'
  },
  {
    id: 'trap-06',
    title: 'Isothermal Does NOT Mean Adiabatic',
    trap: 'Confusing constant temperature (isothermal, ΔT = 0) with zero heat transfer (adiabatic, Q = 0).',
    correctConcept: 'Isothermal requires a diathermal wall and heat bath: Q = W_by ≠ 0. Adiabatic requires thermal insulation: Q = 0, which forces temperature to change (ΔT ≠ 0) during work.',
    formula: '\\text{Isothermal: } \\Delta T = 0, \\; Q = W \\quad \\text{vs} \\quad \\text{Adiabatic: } Q = 0, \\; \\Delta U = -W',
    highYieldTag: 'Process Contrast'
  },
  {
    id: 'trap-07',
    title: 'Adiabatic Expansion Cools the Gas',
    trap: 'Assuming an insulated cylinder keeps the gas at constant temperature during expansion.',
    correctConcept: 'In adiabatic expansion, Q = 0, so work done by the gas comes directly from its internal energy: ΔU = -W_by < 0. For an ideal gas, temperature MUST drop!',
    formula: 'W_{\\text{by}} > 0 \\implies \\Delta U < 0 \\implies T_f < T_i',
    highYieldTag: 'Adiabatic Cooling'
  },
  {
    id: 'trap-08',
    title: 'Poisson pV^γ Requires Reversibility',
    trap: 'Applying pV^γ = constant to irreversible processes like free expansion or rapid bursting.',
    correctConcept: 'pV^γ = const is derived assuming the process is both ADIABATIC (Q = 0) AND REVERSIBLE (quasistatic, frictionless). It fails completely for irreversible processes.',
    formula: 'p V^\\gamma = \\text{const} \\iff Q = 0 \\land \\text{Reversible}',
    highYieldTag: 'Validity Condition'
  },
  {
    id: 'trap-09',
    title: 'ΔU = n C_{V,m} ΔT Applies to ALL Ideal Gas Processes',
    trap: 'Believing C_V can only be used when volume is held constant.',
    correctConcept: 'For an ideal gas, U depends ONLY on T (Joule law). Therefore ΔU = n C_{V,m} ΔT is true for isobaric, adiabatic, isothermal, or any arbitrary process connecting the two temperatures!',
    formula: '\\Delta U = n C_{V,m} \\Delta T \\quad (\\text{ANY ideal gas process!})',
    highYieldTag: 'Universal Equation'
  },
  {
    id: 'trap-10',
    title: 'Mayer Relation Applies to Ideal Gases Only',
    trap: 'Applying C_P - C_V = R to liquids, solids, or real dense gases.',
    correctConcept: 'C_P - C_V = R is derived using the ideal gas equation pV = nRT and Joule law (∂U/∂V)_T = 0. For liquids and solids, C_P ≈ C_V because thermal expansion is negligible.',
    formula: 'C_{P,m} - C_{V,m} = R \\quad (\\text{Ideal Gas strictly})',
    highYieldTag: 'Equation Validity'
  },
  {
    id: 'trap-11',
    title: 'Molar vs Specific Heat Capacity Units',
    trap: 'Mixing molar quantities (J/(mol·K)) with mass-specific quantities (J/(kg·K)) in Mayer formula.',
    correctConcept: 'For molar quantities: C_{P,m} - C_{V,m} = R (8.314 J/(mol·K)). For mass-specific quantities: c_p - c_v = R / M_molar.',
    formula: 'c_p - c_v = \\frac{R}{M_{\\text{molar}}} = R_s',
    highYieldTag: 'Units Trap'
  },
  {
    id: 'trap-12',
    title: 'Adiabatic Index γ is Dimensionless',
    trap: 'Assigning units to γ or assuming γ < 1.',
    correctConcept: 'γ = C_P / C_V is a dimensionless ratio. Because C_P > C_V for all normal substances, γ is strictly greater than 1.0 (monatomic 1.67, diatomic 1.40).',
    formula: '\\gamma = \\frac{C_P}{C_V} > 1.0',
    highYieldTag: 'Dimensional Check'
  },
  {
    id: 'trap-13',
    title: 'Cyclic Internal Energy Change is ZERO',
    trap: 'Calculating a non-zero ΔU over a complete engine cycle.',
    correctConcept: 'Because internal energy is a state function, returning to the starting state means ΔU_cycle = 0. Therefore Q_net = W_net over the cycle.',
    formula: '\\Delta U_{\\text{cycle}} = 0 \\implies Q_{\\text{net}} = W_{\\text{net}}',
    highYieldTag: 'Cyclic Principle'
  },
  {
    id: 'trap-14',
    title: 'P-V Loop Area Sign depends on Direction',
    trap: 'Always treating the area enclosed by a P-V loop as positive.',
    correctConcept: 'Clockwise loop = +Area (Heat Engine delivering positive net work). Counterclockwise loop = -Area (Refrigerator requiring work input).',
    formula: '\\text{Clockwise: } W_{\\text{net}} > 0 \\quad \\text{vs} \\quad \\text{Counterclockwise: } W_{\\text{net}} < 0',
    highYieldTag: 'Loop Direction'
  },
  {
    id: 'trap-15',
    title: 'Free Expansion is Irreversible',
    trap: 'Assuming that because ΔT = 0 in ideal free expansion, the process is reversible isothermal.',
    correctConcept: 'Free expansion into a vacuum is unrestrained and turbulent: W = 0, Q = 0, ΔU = 0. It is 100% IRREVERSIBLE and generates entropy (ΔS > 0).',
    formula: 'W = 0, \\; Q = 0, \\; \\Delta T = 0 \\quad \\text{but} \\quad \\Delta S = n R \\ln(V_f/V_i) > 0',
    highYieldTag: 'Irreversibility'
  },
  {
    id: 'trap-16',
    title: 'Quasistatic Does NOT Imply Reversible',
    trap: 'Equating slow quasistatic motion with thermodynamic reversibility.',
    correctConcept: 'A process can be infinitely slow (quasistatic) but still irreversible if friction, viscous dissipation, or inelastic resistance is present.',
    formula: '\\text{Reversible} = \\text{Quasistatic} + \\text{Frictionless}',
    highYieldTag: 'Reversibility'
  },
  {
    id: 'trap-17',
    title: 'First Law Alone Cannot Predict Spontaneity',
    trap: 'Assuming any process that conserves energy will occur naturally.',
    correctConcept: 'The First Law allows heat to flow spontaneously from cold to hot as long as energy is conserved. It is the SECOND LAW that prohibits reverse heat flow.',
    formula: '\\Delta E = 0 \\; (\\text{1st Law}) \\quad \\text{needs} \\quad \\Delta S_{\\text{isolated}} \\ge 0 \\; (\\text{2nd Law})',
    highYieldTag: 'Second Law Role'
  },
  {
    id: 'trap-18',
    title: 'PMM-2 Violates the Second Law',
    trap: 'Believing an engine with 100% efficiency is possible if friction is zero.',
    correctConcept: 'Kelvin-Planck statement forbids converting 100% of heat from a single reservoir into work as a cyclic device. Heat rejection Q_C > 0 is mandatory.',
    formula: '\\eta < 1.0 \\iff Q_C > 0',
    highYieldTag: 'Second Law Limit'
  },
  {
    id: 'trap-19',
    title: 'Carnot Efficiency Requires KELVIN',
    trap: 'Plugging Celsius temperatures into η = 1 - T_C / T_H.',
    correctConcept: 'All thermodynamic efficiency formulas strictly require absolute temperature in Kelvin: T(K) = t(°C) + 273.15.',
    formula: '\\eta_C = 1 - \\frac{T_C(\\text{K})}{T_H(\\text{K})}',
    highYieldTag: 'Kelvin Trap'
  },
  {
    id: 'trap-20',
    title: 'Carnot Efficiency is the Upper Bound',
    trap: 'Believing a real engine can exceed 1 - T_C / T_H by using special fuels or working fluids.',
    correctConcept: 'Carnot theorem proves no engine operating between T_H and T_C can be more efficient than a reversible Carnot engine: η_real ≤ η_Carnot.',
    formula: '\\eta_{\\text{real}} \\le \\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}',
    highYieldTag: 'Efficiency Limit'
  },
  {
    id: 'trap-21',
    title: 'Carnot Efficiency is Independent of Working Fluid',
    trap: 'Assuming a Carnot engine using steam or helium has higher efficiency than one using air.',
    correctConcept: 'Carnot efficiency depends SOLELY on reservoir temperatures T_H and T_C, completely independent of the working substance.',
    formula: '\\eta_C = f(T_H, T_C) \\; \\text{only}',
    highYieldTag: 'Working Substance'
  },
  {
    id: 'trap-22',
    title: 'Q_C in Engine Formulas is a Positive Magnitude',
    trap: 'Inserting a negative sign for Q_C into W = Q_H - Q_C, resulting in W = Q_H + |Q_C|.',
    correctConcept: 'In heat engine formulas, Q_H and Q_C are defined as positive heat magnitudes: absorbed Q_H and rejected Q_C. Net work is W = Q_H - Q_C.',
    formula: 'W_{\\text{out}} = Q_H - Q_C \\quad (Q_H > 0, \\; Q_C > 0)',
    highYieldTag: 'Engine Formula'
  },
  {
    id: 'trap-23',
    title: 'COP is NOT Thermal Efficiency',
    trap: 'Thinking refrigerator COP must be less than 1.0 like engine efficiency.',
    correctConcept: 'Efficiency is work output divided by heat input (must be < 1). COP is heat moved divided by work input, and routinely exceeds 1 (often 3 to 5)!',
    formula: '\\mathrm{COP}_R = \\frac{Q_C}{W_{\\text{in}}} > 1.0',
    highYieldTag: 'COP vs Efficiency'
  },
  {
    id: 'trap-24',
    title: 'Refrigerator Door Paradox',
    trap: 'Thinking leaving the refrigerator door open will cool a sealed kitchen.',
    correctConcept: 'A refrigerator dumps heat Q_H = Q_C + W_in into the room. Because Q_H > Q_C by the electric work W_in, leaving the door open HEATS the room!',
    formula: 'Q_{\\text{exhaust}} = Q_{\\text{cool}} + W_{\\text{electric}} > Q_{\\text{cool}}',
    highYieldTag: 'Refrigerator Paradox'
  },
  {
    id: 'trap-25',
    title: 'Heat Pump COP Exceeds Refrigerator COP by 1',
    trap: 'Re-calculating heat pump COP from scratch without using the invariant relation.',
    correctConcept: 'For any cycle operating across the same temperatures: COP_HP = COP_R + 1. If COP_R = 3.5, then COP_HP = 4.5 automatically.',
    formula: '\\mathrm{COP}_{\\text{HP}} = \\mathrm{COP}_R + 1',
    highYieldTag: 'COP Invariant'
  },
  {
    id: 'trap-26',
    title: 'Real Engines Have Irreversibility',
    trap: 'Assuming textbook engines achieve Carnot efficiency in practice.',
    correctConcept: 'Real engines experience friction, finite-rate heat transfer, and mechanical losses, typically achieving only 50% to 70% of theoretical Carnot efficiency.',
    formula: '\\eta_{\\text{real}} \\approx 0.5 \\text{ to } 0.7 \\, \\eta_{\\text{Carnot}}',
    highYieldTag: 'Practical Reality'
  },
  {
    id: 'trap-27',
    title: 'Zero Heat Does NOT Mean Zero Temperature Change',
    trap: 'Assuming Q = 0 implies ΔT = 0.',
    correctConcept: 'Q = 0 is adiabatic. If work is done (W ≠ 0), ΔU = -W ≠ 0, so temperature MUST change. An adiabatic compression drastically heats a gas.',
    formula: 'Q = 0 \\land W_{\\text{by}} \\neq 0 \\implies \\Delta T \\neq 0',
    highYieldTag: 'Adiabatic Trap'
  },
  {
    id: 'trap-28',
    title: 'Reversible Isothermal Work Formula is Restricted',
    trap: 'Using W = nRT ln(V_f/V_i) for rapid or irreversible expansions.',
    correctConcept: 'W = nRT ln(V_f/V_i) is valid ONLY if the path is mechanically REVERSIBLE. For expansion against constant p_ext, work is simply p_ext ΔV.',
    formula: 'W = n R T \\ln(V_f/V_i) \\quad (\\text{Reversible path strictly})',
    highYieldTag: 'Formula Restriction'
  }
];

// ── 21 SCIENTIFIC BENCHMARK NUMERICAL TESTS (TESTS A THROUGH U) ─────────────

export const VERIFIED_TEST_CASES: TestCase[] = [
  {
    id: 'test-a',
    name: 'Test A — First Law of Thermodynamics Energy Balance',
    category: 'First Law',
    inputs: { 'Heat Absorbed Q': '+500 J', 'Work Done by System W_by': '+200 J' },
    expectedFormula: 'ΔU = Q - W_by',
    expectedResult: 'ΔU = 500 - 200 = +300 J',
    scientificCheck: 'Standard energy conservation balance'
  },
  {
    id: 'test-b',
    name: 'Test B — Compression Work Sign in First Law',
    category: 'First Law',
    inputs: { 'Heat Q': '0 J (Adiabatic)', 'Work Done by System W_by': '-150 J (Compression)' },
    expectedFormula: 'ΔU = Q - W_by = 0 - (-150)',
    expectedResult: 'ΔU = +150 J (Internal energy increases)',
    scientificCheck: 'Negative expansion work correctly increases internal energy'
  },
  {
    id: 'test-c',
    name: 'Test C — Constant-Pressure Boundary Work',
    category: 'Work',
    inputs: { 'Pressure p': '100,000 Pa (1 bar)', 'Initial Volume V_i': '0.02 m³', 'Final Volume V_f': '0.05 m³' },
    expectedFormula: 'W_by = p (V_f - V_i) = p ΔV',
    expectedResult: 'W_by = 100,000 × (0.05 - 0.02) = +3,000 J',
    scientificCheck: 'Direct isobaric expansion work integration'
  },
  {
    id: 'test-d',
    name: 'Test D — Constant-Volume Boundary Work',
    category: 'Work',
    inputs: { 'Initial Volume V_i': '0.04 m³', 'Final Volume V_f': '0.04 m³ (Rigid Tank)' },
    expectedFormula: 'W_{pV} = ∫ p dV = 0 (dV = 0)',
    expectedResult: 'W_by = 0 J',
    scientificCheck: 'Zero boundary work for rigid isochoric vessel'
  },
  {
    id: 'test-e',
    name: 'Test E — Monatomic Ideal Gas Internal Energy Rise',
    category: 'Heat Capacities',
    inputs: { 'Moles n': '2.0 mol', 'Gas Type': 'Monatomic (C_V = 1.5R)', 'Temperature Rise ΔT': '100.0 K', 'R': '8.31446 J/(mol·K)' },
    expectedFormula: 'ΔU = n C_{V,m} ΔT = n (1.5R) ΔT',
    expectedResult: 'ΔU = 2.0 × 1.5 × 8.31446 × 100.0 = 2494.34 J',
    scientificCheck: 'Monatomic equipartition internal energy calculation'
  },
  {
    id: 'test-f',
    name: 'Test F — Monatomic Heat Capacities and Mayer Relation',
    category: 'Heat Capacities',
    inputs: { 'Gas Model': 'Classical Monatomic Ideal Gas', 'R': '8.31446 J/(mol·K)' },
    expectedFormula: 'C_{V,m} = 1.5R, C_{P,m} = 2.5R, γ = C_P/C_V = 5/3',
    expectedResult: 'C_V = 12.47 J/(mol·K), C_P = 20.79 J/(mol·K), C_P - C_V = R, γ = 1.667',
    scientificCheck: 'Exact verification of Mayer relation and adiabatic index'
  },
  {
    id: 'test-g',
    name: 'Test G — Reversible Isothermal Expansion Work and Heat',
    category: 'Isothermal',
    inputs: { 'Moles n': '1.0 mol', 'Temperature T': '300.0 K', 'Initial Volume V_i': '0.01 m³', 'Final Volume V_f': '0.02 m³ (Doubled)' },
    expectedFormula: 'W_by = n R T ln(V_f / V_i) = n R T ln(2)',
    expectedResult: 'W_by = 1.0 × 8.31446 × 300 × 0.693147 = +1728.94 J, ΔU = 0, Q = +1728.94 J',
    scientificCheck: 'Reversible logarithmic work and exact Q = W equality'
  },
  {
    id: 'test-h',
    name: 'Test H — Reversible Isothermal Compression Work and Heat',
    category: 'Isothermal',
    inputs: { 'Moles n': '1.0 mol', 'Temperature T': '300.0 K', 'Initial Volume V_i': '0.02 m³', 'Final Volume V_f': '0.01 m³ (Halved)' },
    expectedFormula: 'W_by = n R T ln(0.01 / 0.02) = -n R T ln(2)',
    expectedResult: 'W_by = -1728.94 J, Q = -1728.94 J (Heat rejected), ΔU = 0 J',
    scientificCheck: 'Exact negative work and heat rejection in compression'
  },
  {
    id: 'test-i',
    name: 'Test I — Isobaric Ideal Gas Heating and Energy Split',
    category: 'Isobaric',
    inputs: { 'Moles n': '1.0 mol', 'Gas Type': 'Monatomic (C_V = 1.5R, C_P = 2.5R)', 'Temperature Rise ΔT': '+100.0 K' },
    expectedFormula: 'W = n R ΔT, ΔU = n C_V ΔT, Q_P = n C_P ΔT',
    expectedResult: 'W = 831.45 J (40%), ΔU = 1247.17 J (60%), Q_P = 2078.62 J (Q = ΔU + W)',
    scientificCheck: 'Exact 3:2 energy partition verification in isobaric heating'
  },
  {
    id: 'test-j',
    name: 'Test J — Isochoric Ideal Gas Heating',
    category: 'Isochoric',
    inputs: { 'Moles n': '1.0 mol', 'Gas Type': 'Monatomic', 'Temperature Rise ΔT': '+100.0 K' },
    expectedFormula: 'W = 0, Q_V = ΔU = n C_{V,m} ΔT',
    expectedResult: 'W = 0 J, Q_V = ΔU = 1.0 × 1.5 × 8.31446 × 100 = 1247.17 J',
    scientificCheck: 'Direct conversion of isochoric heat into internal energy'
  },
  {
    id: 'test-k',
    name: 'Test K — Reversible Adiabatic Expansion (Poisson Relations)',
    category: 'Adiabatic',
    inputs: { 'Moles n': '1.0 mol', 'Initial Temp T_i': '300.0 K', 'γ': '1.4 (Diatomic)', 'Volume Ratio V_f/V_i': '2.0 (Doubled)' },
    expectedFormula: 'T_f = T_i (V_i / V_f)^{γ - 1} = 300 × (0.5)^{0.4}',
    expectedResult: 'T_f = 227.36 K (Cooled by 72.64 K), Q = 0, W_by = -ΔU = n C_V (T_i - T_f) = 1509.96 J',
    scientificCheck: 'Reversible Poisson temperature drop and adiabatic work equivalence'
  },
  {
    id: 'test-l',
    name: 'Test L — Rectangular P-V Engine Cycle Work',
    category: 'Cyclic',
    inputs: { 'High Pressure p_H': '200,000 Pa', 'Low Pressure p_L': '100,000 Pa', 'Max Volume V_H': '0.03 m³', 'Min Volume V_L': '0.01 m³' },
    expectedFormula: 'W_net = (p_H - p_L)(V_H - V_L)',
    expectedResult: 'W_net = (100,000) × (0.02) = +2,000 J (Clockwise engine)',
    scientificCheck: 'Enclosed rectangular loop area evaluation'
  },
  {
    id: 'test-m',
    name: 'Test M — Isolated Ideal Gas Free Expansion into Vacuum',
    category: 'Free Expansion',
    inputs: { 'Expansion Target': 'Evacuated chamber (p_ext = 0)', 'Thermal Boundary': 'Rigid insulated container (Q = 0)' },
    expectedFormula: 'W = 0, Q = 0, ΔU = 0 => ΔT = 0 (Ideal Gas)',
    expectedResult: 'W = 0 J, Q = 0 J, ΔU = 0 J, T_f = T_i (Irreversible with ΔS > 0)',
    scientificCheck: 'Joule free expansion invariance and irreversibility validation'
  },
  {
    id: 'test-n',
    name: 'Test N — Cyclic Heat Engine Thermal Efficiency',
    category: 'Heat Engine',
    inputs: { 'Heat Input Q_H': '1000.0 J', 'Heat Rejected Q_C': '600.0 J' },
    expectedFormula: 'W_out = Q_H - Q_C, η = W_out / Q_H = 1 - Q_C / Q_H',
    expectedResult: 'W_out = 400.0 J, η = 1 - 600/1000 = 0.40 (40.0% Efficiency)',
    scientificCheck: 'First and Second law cyclic engine balance'
  },
  {
    id: 'test-o',
    name: 'Test O — Reversible Carnot Engine Efficiency',
    category: 'Carnot Engine',
    inputs: { 'Hot Reservoir T_H': '600.0 K', 'Cold Reservoir T_C': '300.0 K' },
    expectedFormula: 'η_Carnot = 1 - T_C / T_H = 1 - 300 / 600',
    expectedResult: 'η_Carnot = 0.50 (50.0% Maximum Efficiency)',
    scientificCheck: 'Theoretical Carnot upper efficiency bound'
  },
  {
    id: 'test-p',
    name: 'Test P — Carnot Engine Heat and Work Balance',
    category: 'Carnot Engine',
    inputs: { 'T_H': '600.0 K', 'T_C': '300.0 K', 'Heat Input Q_H': '1000.0 J' },
    expectedFormula: 'Q_C = Q_H (T_C / T_H), W_out = Q_H - Q_C',
    expectedResult: 'Q_C = 500.0 J, W_out = 500.0 J, η = 50.0%',
    scientificCheck: 'Exact Carnot heat ratio and work output balance'
  },
  {
    id: 'test-q',
    name: 'Test Q — Reversible Carnot Refrigerator COP',
    category: 'Refrigerators',
    inputs: { 'Hot Environment T_H': '600.0 K', 'Cold Freezer T_C': '300.0 K' },
    expectedFormula: 'COP_R = T_C / (T_H - T_C) = 300 / (600 - 300)',
    expectedResult: 'COP_R = 1.00 (Moves 1 J of heat per 1 J of work)',
    scientificCheck: 'Carnot refrigerator coefficient of performance'
  },
  {
    id: 'test-r',
    name: 'Test R — Reversible Carnot Heat Pump COP and Relation',
    category: 'Heat Pumps',
    inputs: { 'Hot Living Space T_H': '600.0 K', 'Cold Outdoor T_C': '300.0 K' },
    expectedFormula: 'COP_HP = T_H / (T_H - T_C) = COP_R + 1',
    expectedResult: 'COP_HP = 600 / 300 = 2.00 (Exact COP_HP = COP_R + 1 = 1 + 1 = 2)',
    scientificCheck: 'Fundamental invariant COP_HP = COP_R + 1 verified'
  },
  {
    id: 'test-s',
    name: 'Test S — Second-Law Violation Trap Detector',
    category: 'Second Law',
    inputs: { 'T_H': '600.0 K', 'T_C': '300.0 K', 'Claimed Efficiency': '70.0% (0.70)' },
    expectedFormula: 'η_max = 1 - T_C / T_H = 50.0%',
    expectedResult: 'REJECTED: 70% > 50% Carnot limit (Violates Second Law / PMM-2)',
    scientificCheck: 'Automatic detection of unphysical over-unity engine claims'
  },
  {
    id: 'test-t',
    name: 'Test T — Cyclic Reservoir Entropy Generation Balance',
    category: 'Second Law',
    inputs: { 'Heat Absorbed Q_H': '600.0 J at T_H = 600.0 K', 'Heat Rejected Q_C': '400.0 J at T_C = 300.0 K' },
    expectedFormula: 'ΔS_reservoirs = -Q_H / T_H + Q_C / T_C = -600/600 + 400/300',
    expectedResult: 'ΔS_reservoirs = -1.0 + 1.3333 = +0.3333 J/K (ΔS > 0 Irreversible)',
    scientificCheck: 'Clausius inequality and positive entropy generation in irreversible cycle'
  },
  {
    id: 'test-u',
    name: 'Test U — Physical Boundary and Zero Guard Verification',
    category: 'Error Guards',
    inputs: { 'Negative Kelvin T': '-20 K (Invalid)', 'Zero Gas Volume V': '0 m³ (Invalid)', 'Zero Cold Temperature T_C': '0 K' },
    expectedFormula: 'Guard checks enforce T > 0 K, V > 0, T_H > T_C > 0',
    expectedResult: 'Properly rejected or clamped without NaN or Infinity runtime errors',
    scientificCheck: 'Robust scientific input validation and exception prevention'
  }
];
