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
  type: 'core' | 'conservation' | 'theorem' | 'equation' | 'rule' | 'law' | 'approximation' | 'principle' | 'definition';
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

export interface TemperatureScaleItem {
  scale: string;
  symbol: string;
  absoluteZero: string;
  icePoint: string;
  steamPoint: string;
  intervalSize: string;
  conversionFormula: string;
}

export interface IdealGasTableItem {
  gasLawOrProcess: string;
  formula: string;
  constantQuantity: string;
  variables: string;
  limitingCondition: string;
  examTakeaway: string;
}

export interface ThermalExpansionTableItem {
  expansionType: string;
  symbol: string;
  formula: string;
  isotropicRelation: string;
  siUnit: string;
  physicalSignificance: string;
}

export interface HeatCapacityTableItem {
  quantity: string;
  symbol: string;
  definingFormula: string;
  siUnit: string;
  dimensions: string;
  physicalMeaning: string;
}

export interface CalorimetryTableItem {
  principleOrSetup: string;
  governingFormula: string;
  assumptions: string;
  primaryVariables: string;
  iiserKeyInsight: string;
}

export interface ChangeOfStateTableItem {
  transition: string;
  latentHeatSymbol: string;
  formula: string;
  heatSign: string;
  temperatureCondition: string;
  physicalSignificance: string;
}

export interface HeatTransferTableItem {
  mechanism: string;
  governingLaw: string;
  rateFormula: string;
  transportMedium: string;
  resistanceOrCoeff: string;
  keyExamTrap: string;
}

export interface NewtonCoolingTableItem {
  propertyOrAspect: string;
  symbol: string;
  formula: string;
  siUnit: string;
  validityCondition: string;
  iiserExamTrap: string;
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

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'module-1',
    number: 1,
    title: 'Temperature and Heat',
    shortTitle: 'Temp & Heat',
    description: 'Thermodynamic temperature vs heat transfer, thermal equilibrium, Zeroth law, sign conventions, and energy flow direction.',
    cardCount: 9
  },
  {
    id: 'module-2',
    number: 2,
    title: 'Measurement of Temperature',
    shortTitle: 'Thermometry',
    description: 'Celsius, Kelvin, Fahrenheit scales, interval conversions, absolute zero, and linear thermometer sensor calibration.',
    cardCount: 10
  },
  {
    id: 'module-3',
    number: 3,
    title: 'Ideal-Gas Equation and Absolute Temperature',
    shortTitle: 'Ideal Gas',
    description: 'Equation of state pV = nRT = N kB T, gas laws (Boyle, Charles, Gay-Lussac), gas density, and absolute Kelvin temperature.',
    cardCount: 11
  },
  {
    id: 'module-4',
    number: 4,
    title: 'Thermal Expansion',
    shortTitle: 'Expansion',
    description: 'Linear, area, volume expansion (α, β, γ), isotropic relations, density changes, apparent expansion of liquids, and clamped thermal stress.',
    cardCount: 11
  },
  {
    id: 'module-5',
    number: 5,
    title: 'Specific Heat Capacity',
    shortTitle: 'Specific Heat',
    description: 'Specific heat capacity c, heat capacity C, molar heat capacity Cm, sensible heat Q = mcΔT, and temperature-dependent specific heat.',
    cardCount: 9
  },
  {
    id: 'module-6',
    number: 6,
    title: 'Calorimetry',
    shortTitle: 'Calorimetry',
    description: 'Principle of mixtures, isolated heat balance ΣQ = 0, final equilibrium temperature, calorimeter heat capacity, and water equivalent.',
    cardCount: 9
  },
  {
    id: 'module-7',
    number: 7,
    title: 'Change of State',
    shortTitle: 'Phase Change',
    description: 'Latent heat Q = mL, fusion and vaporization, multi-stage heating, temperature-heat curves, and transition plateaus.',
    cardCount: 10
  },
  {
    id: 'module-8',
    number: 8,
    title: 'Heat Transfer',
    shortTitle: 'Heat Transfer',
    description: 'Fourier conduction, thermal resistance, convective transfer, Stefan-Boltzmann radiation, emissivity, and Wien displacement.',
    cardCount: 12
  },
  {
    id: 'module-9',
    number: 9,
    title: "Newton's Law of Cooling",
    shortTitle: 'Cooling Law',
    description: 'Differential cooling rate, exponential temperature decay, cooling constant, time constant, and excess temperature half-life.',
    cardCount: 9
  }
];

export const FORMULA_VAULT_ENTRIES: VaultEntry[] = [
  // ── MODULE 01: TEMPERATURE AND HEAT ───────────────────────────────────────
  {
    id: 'm1-temperature-difference',
    name: 'Temperature Difference',
    module: 'Temperature and Heat',
    moduleId: 1,
    category: 'Thermal State',
    type: 'core',
    latex: '\\Delta T = T_2 - T_1',
    description: 'The net scalar change in thermodynamic state between final temperature T₂ and initial temperature T₁. Indicates the driving potential for heat transfer.',
    variables: [
      { symbol: '\\Delta T', meaning: 'Temperature difference', unit: 'K or °C' },
      { symbol: 'T_2', meaning: 'Final temperature', unit: 'K or °C' },
      { symbol: 'T_1', meaning: 'Initial temperature', unit: 'K or °C' }
    ],
    validity: [
      'Uniform macroscopic temperature in both states',
      'Valid on any consistent linear temperature scale'
    ],
    whenToUse: 'Use whenever calculating temperature intervals for thermal expansion, sensible heating, or heat conduction.',
    examInsight: 'A temperature DIFFERENCE of 1 K is EXACTLY identical to a difference of 1 °C: ΔT(K) = Δt_C(°C). Never add 273.15 to a temperature difference!',
    relatedIds: ['m1-heat-sign-convention', 'm2-interval-conversion'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm1-heat-sign-convention',
    name: 'Heat Transfer Sign Convention',
    module: 'Temperature and Heat',
    moduleId: 1,
    category: 'Energy Exchange',
    type: 'rule',
    latex: 'Q > 0 \\; (\\text{absorbed}), \\quad Q < 0 \\; (\\text{released})',
    description: 'Thermodynamic sign convention for heat energy transferred across a system boundary driven by a temperature difference.',
    variables: [
      { symbol: 'Q', meaning: 'Heat transferred to (+) or from (-) the system', unit: 'J' }
    ],
    validity: [
      'Heat is energy in transit across a boundary; a body does NOT contain "heat"',
      'Energy conservation in thermodynamic processes'
    ],
    whenToUse: 'Use to establish consistent positive and negative signs in calorimetry and energy balance calculations.',
    examInsight: 'Heat Q is a path function, NOT a state variable! You cannot say a system possesses "heat" — it possesses internal energy U.',
    relatedIds: ['m1-thermal-equilibrium', 'm6-calorimetry-principle'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm1-thermal-equilibrium',
    name: 'Condition for Thermal Equilibrium',
    module: 'Temperature and Heat',
    moduleId: 1,
    category: 'Equilibrium',
    type: 'core',
    latex: 'T_A = T_B \\iff \\dot{Q}_{A \\to B} = 0',
    description: 'Two bodies in diathermal contact reach thermal equilibrium if and only if their thermodynamic temperatures are strictly equal, resulting in zero net heat transfer.',
    variables: [
      { symbol: 'T_A, T_B', meaning: 'Temperatures of systems A and B', unit: 'K' },
      { symbol: '\\dot{Q}', meaning: 'Net rate of heat transfer between systems', unit: 'W' }
    ],
    validity: [
      'Diathermal boundary permitting heat transfer',
      'No non-thermal work or mass transfer between systems'
    ],
    whenToUse: 'Use to define the endpoint of calorimetry mixing and temperature measurement.',
    examInsight: 'Equal temperatures mean ZERO net heat flow, but do NOT imply equal internal energies! A 1 kg block at 50 °C has far more internal energy than a 10 g block at 50 °C.',
    relatedIds: ['m1-zeroth-law', 'm6-calorimetry-principle'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm1-zeroth-law',
    name: 'Zeroth Law of Thermodynamics',
    module: 'Temperature and Heat',
    moduleId: 1,
    category: 'Fundamental Law',
    type: 'theorem',
    latex: '(T_A = T_C \\land T_B = T_C) \\implies T_A = T_B',
    description: 'If two thermodynamic systems A and B are separately in thermal equilibrium with a third system C, they are in thermal equilibrium with each other. Establishes temperature as a universal transitive state variable.',
    variables: [
      { symbol: 'T_A, T_B, T_C', meaning: 'Thermodynamic temperatures of systems A, B, and C', unit: 'K' }
    ],
    validity: [
      'Macroscopic equilibrium states',
      'Serves as the theoretical foundation for all thermometry'
    ],
    whenToUse: 'Use to justify using a thermometer C to compare temperatures of bodies A and B without placing A and B into direct contact.',
    examInsight: 'The Zeroth Law was formulated AFTER the First and Second Laws by Ralph H. Fowler (1931), but is placed zeroeth because it conceptually precedes them.',
    relatedIds: ['m1-thermal-equilibrium', 'm2-thermometer-calibration'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm1-heat-vs-temperature',
    name: 'Heat versus Temperature Distinction',
    module: 'Temperature and Heat',
    moduleId: 1,
    category: 'Concepts',
    type: 'rule',
    latex: 'T \\; [\\text{K}] \\; (\\text{State Variable}) \\quad \\text{vs} \\quad Q \\; [\\text{J}] \\; (\\text{Path Boundary Transfer})',
    description: 'Temperature is an intensive thermodynamic state coordinate measuring average microscopic molecular kinetic energy, whereas heat is energy transferred across a boundary due to temperature difference.',
    variables: [
      { symbol: 'T', meaning: 'Thermodynamic temperature', unit: 'K' },
      { symbol: 'Q', meaning: 'Heat transferred', unit: 'J' }
    ],
    validity: [
      'Strict separation of state function (T) from path function (Q)'
    ],
    whenToUse: 'Use to avoid conceptual confusion in theoretical and conceptual IISER exam questions.',
    examInsight: 'Saying "an object has 500 J of heat" is scientifically nonsensical. Objects possess internal energy, NOT heat. Heat exists only during transfer.',
    relatedIds: ['m1-heat-sign-convention', 'm5-sensible-heat'],
    dimensions: 'T: [Θ], Q: [M L² T⁻²]'
  },
  {
    id: 'm1-temperature-internal-energy',
    name: 'Temperature vs Internal Energy',
    module: 'Temperature and Heat',
    moduleId: 1,
    category: 'Concepts',
    type: 'rule',
    latex: 'U = U(T, V, N) \\implies T \\propto \\langle E_k \\rangle, \\quad U = \\sum (E_k + E_p)',
    description: 'Temperature is directly proportional to average translational kinetic energy per molecule, while total internal energy U is the extensive sum of all kinetic and potential energies of all molecules.',
    variables: [
      { symbol: 'U', meaning: 'Total internal energy', unit: 'J' },
      { symbol: '\\langle E_k \\rangle', meaning: 'Average translational kinetic energy per particle', unit: 'J' }
    ],
    validity: [
      'Applies to all matter; for ideal monoatomic gas, U = (3/2) nRT'
    ],
    whenToUse: 'Use when comparing thermal contents of systems with different masses or phases at identical temperatures.',
    examInsight: 'An iceberg at 0 °C contains vastly more internal energy than a cup of boiling water at 100 °C because of its immense mass, despite having a lower temperature.',
    relatedIds: ['m1-heat-vs-temperature', 'm3-molecular-ideal-gas'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm1-sensible-heat-preview',
    name: 'Sensible Heat Energy Transfer',
    module: 'Temperature and Heat',
    moduleId: 1,
    category: 'Heat Transfer',
    type: 'equation',
    latex: 'Q = m c \\Delta T',
    description: 'The heat energy transferred to or from a body of mass m and specific heat capacity c that produces a temperature change ΔT without phase transition.',
    variables: [
      { symbol: 'Q', meaning: 'Sensible heat transferred', unit: 'J' },
      { symbol: 'm', meaning: 'Mass of the substance', unit: 'kg' },
      { symbol: 'c', meaning: 'Specific heat capacity', unit: 'J/(kg·K)' },
      { symbol: '\\Delta T', meaning: 'Temperature change (T_f - T_i)', unit: 'K or °C' }
    ],
    validity: [
      'No phase change occurs over the interval',
      'c is approximately constant over the temperature range'
    ],
    whenToUse: 'Use to calculate thermal energy required to warm or cool any solid, liquid, or gas without change of state.',
    examInsight: 'During a phase change (e.g. melting ice at 0 °C), ΔT = 0, so Q = mcΔT yields 0! Latent heat Q = mL must be used instead.',
    relatedIds: ['m5-sensible-heat', 'm7-latent-heat-equation'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm1-spontaneous-heat-flow',
    name: 'Spontaneous Heat Flow Direction',
    module: 'Temperature and Heat',
    moduleId: 1,
    category: 'Thermodynamics',
    type: 'rule',
    latex: 'T_h > T_c \\implies \\dot{Q}_{\\text{spontaneous}} > 0 \\quad (\\text{Hot } \\to \\text{ Cold})',
    description: 'In passive thermal contact, thermal energy transfers spontaneously from a region of higher temperature to a region of lower temperature until thermal equilibrium is established.',
    variables: [
      { symbol: 'T_h, T_c', meaning: 'Temperatures of hot and cold reservoirs', unit: 'K' },
      { symbol: '\\dot{Q}', meaning: 'Heat flow rate', unit: 'W' }
    ],
    validity: [
      'Isolated or passive thermal contact without external work input',
      'Second Law of Thermodynamics (Clausius statement)'
    ],
    whenToUse: 'Use to determine the sign and direction of heat flow across conduction slabs and calorimetry components.',
    examInsight: 'Heat never spontaneously flows from cold to hot without external work input (e.g. refrigerator compressor).',
    relatedIds: ['m8-fourier-conduction-law', 'm8-stefan-boltzmann-net'],
    dimensions: '[M L² T⁻³]'
  },
  {
    id: 'm1-work-vs-heat',
    name: 'First Law Work versus Heat Distinction',
    module: 'Temperature and Heat',
    moduleId: 1,
    category: 'Energy Exchange',
    type: 'conservation',
    latex: '\\Delta U = Q - W',
    description: 'Both heat Q and mechanical work W are boundary energy transfer mechanisms that alter the system internal energy U. Heat is driven by temperature difference, work by mechanical generalized forces.',
    variables: [
      { symbol: '\\Delta U', meaning: 'Change in internal energy', unit: 'J' },
      { symbol: 'Q', meaning: 'Heat added to system', unit: 'J' },
      { symbol: 'W', meaning: 'Work done by system', unit: 'J' }
    ],
    validity: [
      'Closed thermodynamic system',
      'Sign convention: Q into system positive, W by system positive'
    ],
    whenToUse: 'Use to relate thermal heating to mechanical work and internal energy variations.',
    examInsight: '1 calorie was historically defined as the heat to raise 1 g of water by 1 °C. Mechanical equivalent of heat: 1 cal ≈ 4.186 J.',
    relatedIds: ['m1-heat-vs-temperature', 'm5-sensible-heat'],
    dimensions: '[M L² T⁻²]'
  },

  // ── MODULE 02: MEASUREMENT OF TEMPERATURE ─────────────────────────────────
  {
    id: 'm2-celsius-to-kelvin',
    name: 'Celsius to Kelvin Conversion',
    module: 'Measurement of Temperature',
    moduleId: 2,
    category: 'Temperature Scales',
    type: 'core',
    latex: 'T(\\text{K}) = t_C(^\\circ\\text{C}) + 273.15',
    description: 'Converts temperature on the empirical Celsius scale to the absolute thermodynamic Kelvin scale. The two scales share identical degree increments.',
    variables: [
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' },
      { symbol: 't_C', meaning: 'Temperature in Celsius', unit: '°C' }
    ],
    validity: [
      'Thermodynamic definition of the Kelvin scale (SI Base Unit)',
      'Valid for all temperatures above absolute zero'
    ],
    whenToUse: 'Mandatory for all gas law (pV = nRT), radiation (T⁴), and thermodynamic equations.',
    examInsight: 'Never use Celsius in pV = nRT or Stefan-Boltzmann P = εσAT⁴! You MUST convert to Kelvin first. In IAT exams, 27 °C = 300.15 K (often approximated as 300 K).',
    relatedIds: ['m2-kelvin-to-celsius', 'm2-interval-conversion'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm2-kelvin-to-celsius',
    name: 'Kelvin to Celsius Conversion',
    module: 'Measurement of Temperature',
    moduleId: 2,
    category: 'Temperature Scales',
    type: 'core',
    latex: 't_C(^\\circ\\text{C}) = T(\\text{K}) - 273.15',
    description: 'Converts absolute temperature in Kelvin to degrees Celsius by subtracting the ice-point offset 273.15.',
    variables: [
      { symbol: 't_C', meaning: 'Celsius temperature', unit: '°C' },
      { symbol: 'T', meaning: 'Absolute temperature in Kelvin', unit: 'K' }
    ],
    validity: [
      'Exact SI definition of the Celsius scale'
    ],
    whenToUse: 'Use when a question requires the final answer expressed in degrees Celsius.',
    examInsight: 'Absolute zero corresponds to T = 0 K = -273.15 °C. A negative Kelvin temperature is physically impossible in classical thermodynamics.',
    relatedIds: ['m2-celsius-to-kelvin', 'm2-absolute-zero'],
    dimensions: '[Θ]'
  },
  {
    id: 'm2-celsius-to-fahrenheit',
    name: 'Celsius to Fahrenheit Conversion',
    module: 'Measurement of Temperature',
    moduleId: 2,
    category: 'Temperature Scales',
    type: 'core',
    latex: 't_F(^\\circ\\text{F}) = \\frac{9}{5} t_C(^\\circ\\text{C}) + 32 = 1.8 t_C + 32',
    description: 'Relates temperature in degrees Celsius to degrees Fahrenheit, accounting for the 180/100 = 9/5 interval ratio and 32 °F freezing point of water.',
    variables: [
      { symbol: 't_F', meaning: 'Temperature in Fahrenheit', unit: '°F' },
      { symbol: 't_C', meaning: 'Temperature in Celsius', unit: '°C' }
    ],
    validity: [
      'Standard Fahrenheit calibration scale'
    ],
    whenToUse: 'Use to convert clinical body temperatures or Fahrenheit readings to Celsius.',
    examInsight: 'Normal human body temperature is 37.0 °C = (9/5)(37) + 32 = 98.6 °F.',
    relatedIds: ['m2-fahrenheit-to-celsius', 'm2-scale-coincidence'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm2-fahrenheit-to-celsius',
    name: 'Fahrenheit to Celsius Conversion',
    module: 'Measurement of Temperature',
    moduleId: 2,
    category: 'Temperature Scales',
    type: 'core',
    latex: 't_C(^\\circ\\text{C}) = \\frac{5}{9} \\left(t_F(^\\circ\\text{F}) - 32\\right)',
    description: 'Inverts the Fahrenheit scale by first subtracting the 32 °F offset and then scaling by 5/9.',
    variables: [
      { symbol: 't_C', meaning: 'Celsius temperature', unit: '°C' },
      { symbol: 't_F', meaning: 'Fahrenheit temperature', unit: '°F' }
    ],
    validity: [
      'Standard conversion formula'
    ],
    whenToUse: 'Use whenever inputs are provided in °F before performing scientific calculations.',
    examInsight: 'Always subtract 32 FIRST before multiplying by 5/9. Do NOT compute (5/9 t_F) - 32!',
    relatedIds: ['m2-celsius-to-fahrenheit', 'm2-scale-coincidence'],
    dimensions: '[Θ]'
  },
  {
    id: 'm2-scale-coincidence',
    name: 'Celsius–Fahrenheit Coincidence Point',
    module: 'Measurement of Temperature',
    moduleId: 2,
    category: 'Temperature Scales',
    type: 'theorem',
    latex: 't_C = t_F = x \\implies x = \\frac{9}{5}x + 32 \\implies x = -40^\\circ',
    description: 'The unique temperature at which Celsius and Fahrenheit thermometers read the exact same numerical value: -40 °C = -40 °F.',
    variables: [
      { symbol: 'x', meaning: 'Numerical temperature reading', unit: '°C or °F' }
    ],
    validity: [
      'Exact linear intersection of Celsius and Fahrenheit lines'
    ],
    whenToUse: 'High-frequency classic IISER conceptual question.',
    examInsight: 'At -40 °, both thermometers show -40. In Kelvin, this temperature is -40 + 273.15 = 233.15 K.',
    relatedIds: ['m2-celsius-to-fahrenheit', 'm2-fahrenheit-to-celsius'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm2-interval-conversion',
    name: 'Temperature Interval Equivalence',
    module: 'Measurement of Temperature',
    moduleId: 2,
    category: 'Temperature Scales',
    type: 'rule',
    latex: '\\Delta T(\\text{K}) = \\Delta t_C(^\\circ\\text{C}) = \\frac{5}{9} \\Delta t_F(^\\circ\\text{F})',
    description: 'The mathematical relation between temperature intervals on the Kelvin, Celsius, and Fahrenheit scales.',
    variables: [
      { symbol: '\\Delta T', meaning: 'Temperature interval in Kelvin', unit: 'K' },
      { symbol: '\\Delta t_C', meaning: 'Temperature interval in Celsius', unit: '°C' },
      { symbol: '\\Delta t_F', meaning: 'Temperature interval in Fahrenheit', unit: '°F' }
    ],
    validity: [
      'Applies STRICTLY to temperature differences ΔT, NOT absolute temperatures'
    ],
    whenToUse: 'Use when converting temperature changes ΔT across different scales.',
    examInsight: 'A temperature rise of 10 °C is a rise of 10 K (NOT 283.15 K!) and corresponds to a rise of (9/5) × 10 = 18 °F.',
    relatedIds: ['m1-temperature-difference', 'm2-celsius-to-kelvin'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm2-absolute-zero',
    name: 'Thermodynamic Absolute Zero',
    module: 'Measurement of Temperature',
    moduleId: 2,
    category: 'Thermodynamics',
    type: 'core',
    latex: 'T = 0\\text{ K} = -273.15^\\circ\\text{C} = -459.67^\\circ\\text{F}',
    description: 'The lower limit of the thermodynamic temperature scale where the enthalpy and entropy of a cooled ideal gas reach minimum values.',
    variables: [
      { symbol: '0\\text{ K}', meaning: 'Absolute zero temperature', unit: 'K' }
    ],
    validity: [
      'Third Law of Thermodynamics: Absolute zero cannot be attained in a finite number of thermodynamic steps'
    ],
    whenToUse: 'Use as the universal reference datum for all absolute temperature scales.',
    examInsight: 'At 0 K, classical ideal gas pressure and volume extrapolate to zero. Quantum mechanically, zero-point energy remains non-zero.',
    relatedIds: ['m2-celsius-to-kelvin', 'm3-absolute-temperature-scale'],
    dimensions: '[Θ]'
  },
  {
    id: 'm2-thermometer-calibration',
    name: 'Linear Thermometer Calibration Formula',
    module: 'Measurement of Temperature',
    moduleId: 2,
    category: 'Thermometry',
    type: 'equation',
    latex: 't_C = \\frac{X - X_0}{X_{100} - X_0} \\times 100^\\circ\\text{C}',
    description: 'Calculates the Celsius temperature from any measurable thermometric property X (length of mercury column, electrical resistance, pressure) assuming a linear response.',
    variables: [
      { symbol: 't_C', meaning: 'Measured temperature', unit: '°C' },
      { symbol: 'X', meaning: 'Thermometric property value at temperature t_C', unit: 'arbitrary' },
      { symbol: 'X_0', meaning: 'Property value at ice point (0 °C)', unit: 'arbitrary' },
      { symbol: 'X_{100}', meaning: 'Property value at steam point (100 °C)', unit: 'arbitrary' }
    ],
    validity: [
      'Thermometric property X varies linearly with temperature over the 0–100 °C range',
      'X₁₀₀ ≠ X₀'
    ],
    whenToUse: 'Use for faulty thermometer problems or calibrating custom sensor scales.',
    examInsight: 'For a generic faulty scale reading L_f at freezing and L_s at boiling: (Reading - L_f)/(L_s - L_f) = (C - 0)/(100 - 0) = (F - 32)/(212 - 32).',
    relatedIds: ['m2-resistance-thermometer', 'm2-gas-thermometer'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm2-resistance-thermometer',
    name: 'Platinum Resistance Thermometer',
    module: 'Measurement of Temperature',
    moduleId: 2,
    category: 'Thermometry',
    type: 'equation',
    latex: 'R_t = R_0 \\left(1 + \\alpha_R t\\right) \\implies t = \\frac{R_t - R_0}{R_0 \\alpha_R} = \\frac{R_t - R_0}{R_{100} - R_0} \\times 100',
    description: 'Determines temperature from the electrical resistance of platinum wire, which increases linearly with temperature over moderate ranges.',
    variables: [
      { symbol: 'R_t', meaning: 'Resistance at temperature t', unit: 'Ω' },
      { symbol: 'R_0', meaning: 'Resistance at 0 °C', unit: 'Ω' },
      { symbol: 'R_{100}', meaning: 'Resistance at 100 °C', unit: 'Ω' },
      { symbol: '\\alpha_R', meaning: 'Temperature coefficient of resistance', unit: '°C⁻¹ or K⁻¹' }
    ],
    validity: [
      'Moderate temperature range (-200 °C to +600 °C)',
      'Linearized resistance approximation'
    ],
    whenToUse: 'Use to calculate temperature from bridge resistance measurements.',
    examInsight: 'Platinum resistance thermometers are widely used as international calibration standards because platinum does not corrode and has a reproducible R-T relation.',
    relatedIds: ['m2-thermometer-calibration', 'm4-linear-expansion-law'],
    dimensions: 'R: [M L² T⁻³ I⁻²], t: [Θ]'
  },
  {
    id: 'm2-gas-thermometer',
    name: 'Constant-Volume Gas Thermometer',
    module: 'Measurement of Temperature',
    moduleId: 2,
    category: 'Thermometry',
    type: 'equation',
    latex: 'T = \\frac{p}{p_{\\text{tp}}} \\times 273.16\\text{ K} \\quad (V = \\text{const})',
    description: 'Defines thermodynamic temperature via the pressure of a dilute gas kept at strictly constant volume, referenced to the triple point of water (273.16 K).',
    variables: [
      { symbol: 'T', meaning: 'Absolute thermodynamic temperature', unit: 'K' },
      { symbol: 'p', meaning: 'Gas pressure at temperature T', unit: 'Pa' },
      { symbol: 'p_{\\text{tp}}', meaning: 'Gas pressure at triple point of water (273.16 K)', unit: 'Pa' }
    ],
    validity: [
      'Constant volume container (dilatation of vessel neglected or corrected)',
      'Dilute gas limit (p → 0) where all real gases behave as ideal gases'
    ],
    whenToUse: 'Use as the primary scientific standard for calibrating all other secondary thermometers.',
    examInsight: 'Gas thermometers are independent of the nature of the gas used when extrapolated to zero pressure limit (p → 0).',
    relatedIds: ['m3-ideal-gas-law', 'm3-gay-lussac-law'],
    dimensions: '[Θ]',
    isHighYield: true
  },

  // ── MODULE 03: IDEAL-GAS EQUATION AND ABSOLUTE TEMPERATURE ───────────────
  {
    id: 'm3-ideal-gas-law',
    name: 'Ideal-Gas Equation of State (Molar Form)',
    module: 'Ideal-Gas Equation and Absolute Temperature',
    moduleId: 3,
    category: 'Equation of State',
    type: 'equation',
    latex: 'p V = n R T',
    description: 'Fundamental equation of state connecting absolute pressure, volume, amount of substance, and absolute temperature for an ideal gas.',
    variables: [
      { symbol: 'p', meaning: 'Absolute gas pressure', unit: 'Pa (N/m²)' },
      { symbol: 'V', meaning: 'Volume occupied by gas', unit: 'm³' },
      { symbol: 'n', meaning: 'Amount of gas', unit: 'mol' },
      { symbol: 'R', meaning: 'Universal gas constant (8.314 J/(mol·K))', unit: 'J/(mol·K)' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    validity: [
      'Low pressure and high temperature (negligible intermolecular attractions)',
      'Point-like particles with negligible molecular volume'
    ],
    whenToUse: 'Universal equation for any ideal gas state problem.',
    examInsight: 'p MUST be absolute pressure (NOT gauge pressure), and T MUST be in Kelvin (NOT Celsius). If p_gauge is given, p = p_gauge + p_atm.',
    relatedIds: ['m3-molecular-ideal-gas', 'm3-combined-gas-law'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-molecular-ideal-gas',
    name: 'Ideal-Gas Equation (Molecular Form)',
    module: 'Ideal-Gas Equation and Absolute Temperature',
    moduleId: 3,
    category: 'Equation of State',
    type: 'equation',
    latex: 'p V = N k_B T',
    description: 'Microscopic formulation of the ideal gas law in terms of total molecule count N and Boltzmann constant kB = R/NA.',
    variables: [
      { symbol: 'N', meaning: 'Total number of gas molecules', unit: 'dimensionless' },
      { symbol: 'k_B', meaning: 'Boltzmann constant (1.3806 × 10⁻²³ J/K)', unit: 'J/K' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    validity: [
      'Ideal gas model',
      'N = n NA, where NA = 6.022 × 10²³ mol⁻¹'
    ],
    whenToUse: 'Use when particle counts, molecular collisions, or microscopic energy distributions are given.',
    examInsight: 'Notice that R = NA · kB. Boltzmann constant kB is simply the gas constant per individual molecule.',
    relatedIds: ['m3-ideal-gas-law', 'm3-number-density-form'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-combined-gas-law',
    name: 'Combined Gas Law',
    module: 'Ideal-Gas Equation and Absolute Temperature',
    moduleId: 3,
    category: 'Gas Laws',
    type: 'conservation',
    latex: '\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2} = n R = \\text{const}',
    description: 'Relates initial and final states of a fixed quantity of ideal gas when pressure, volume, and temperature all vary simultaneously.',
    variables: [
      { symbol: 'p_1, p_2', meaning: 'Initial and final absolute pressures', unit: 'Pa' },
      { symbol: 'V_1, V_2', meaning: 'Initial and final volumes', unit: 'm³' },
      { symbol: 'T_1, T_2', meaning: 'Initial and final absolute temperatures', unit: 'K' }
    ],
    validity: [
      'Fixed mass of gas (no leakage: n = constant)',
      'Temperatures strictly in Kelvin'
    ],
    whenToUse: 'Use whenever a gas changes pressure, volume, and temperature simultaneously.',
    examInsight: 'If volume is halved (V₂ = V₁/2) and temperature in Celsius goes from 27 °C to 327 °C (300 K to 600 K), p₂ = p₁ (V₁/V₂)(T₂/T₁) = p₁(2)(2) = 4p₁!',
    relatedIds: ['m3-boyles-law', 'm3-charles-law', 'm3-gay-lussac-law'],
    dimensions: '[M L² T⁻² Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm3-boyles-law',
    name: "Boyle's Law (Isothermal Process)",
    module: 'Ideal-Gas Equation and Absolute Temperature',
    moduleId: 3,
    category: 'Gas Laws',
    type: 'law',
    latex: 'p V = \\text{const} \\implies p_1 V_1 = p_2 V_2 \\quad (T = \\text{const}, n = \\text{const})',
    description: 'At constant temperature, the volume of a fixed mass of ideal gas is inversely proportional to its absolute pressure: p ∝ 1/V.',
    variables: [
      { symbol: 'p', meaning: 'Absolute pressure', unit: 'Pa' },
      { symbol: 'V', meaning: 'Gas volume', unit: 'm³' }
    ],
    validity: [
      'Isothermal conditions (T = const)',
      'Fixed amount of gas (n = const)'
    ],
    whenToUse: 'Use for slow compression or expansion of gases in good thermal contact with a constant-temperature bath.',
    examInsight: 'The p-V graph for Boyle’s law is a rectangular hyperbola. The higher the temperature T, the further the isotherm shifts away from the origin.',
    relatedIds: ['m3-combined-gas-law', 'm3-charles-law'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm3-charles-law',
    name: "Charles's Law (Isobaric Process)",
    module: 'Ideal-Gas Equation and Absolute Temperature',
    moduleId: 3,
    category: 'Gas Laws',
    type: 'law',
    latex: '\\frac{V}{T} = \\text{const} \\implies \\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\quad (p = \\text{const}, n = \\text{const})',
    description: 'At constant pressure, the volume of a fixed mass of ideal gas is directly proportional to its absolute Kelvin temperature: V ∝ T.',
    variables: [
      { symbol: 'V', meaning: 'Gas volume', unit: 'm³' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    validity: [
      'Isobaric conditions (p = const)',
      'Temperature strictly in Kelvin'
    ],
    whenToUse: 'Use for gas heating or cooling inside a cylinder with a freely moving weighted piston.',
    examInsight: 'If plotted against Celsius temperature t_C, the V vs t_C straight line intercepts the volume axis at V₀ and extrapolates to zero volume at -273.15 °C.',
    relatedIds: ['m3-combined-gas-law', 'm3-gay-lussac-law'],
    dimensions: '[L³ Θ⁻¹]'
  },
  {
    id: 'm3-gay-lussac-law',
    name: "Gay-Lussac's Law (Isochoric Process)",
    module: 'Ideal-Gas Equation and Absolute Temperature',
    moduleId: 3,
    category: 'Gas Laws',
    type: 'law',
    latex: '\\frac{p}{T} = \\text{const} \\implies \\frac{p_1}{T_1} = \\frac{p_2}{T_2} \\quad (V = \\text{const}, n = \\text{const})',
    description: 'At constant volume, the absolute pressure of a fixed mass of ideal gas is directly proportional to its absolute Kelvin temperature: p ∝ T.',
    variables: [
      { symbol: 'p', meaning: 'Absolute gas pressure', unit: 'Pa' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    validity: [
      'Isochoric / rigid closed container (V = const)',
      'Fixed amount of gas'
    ],
    whenToUse: 'Use for rigid closed containers or pressure cookers before venting.',
    examInsight: 'If a rigid cylinder at 27 °C (300 K) is heated to 327 °C (600 K), its internal pressure EXACTLY doubles: p₂ = 2p₁.',
    relatedIds: ['m3-combined-gas-law', 'm2-gas-thermometer'],
    dimensions: '[M L⁻¹ T⁻² Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm3-avogadro-law',
    name: "Avogadro's Law",
    module: 'Ideal-Gas Equation and Absolute Temperature',
    moduleId: 3,
    category: 'Gas Laws',
    type: 'law',
    latex: 'V \\propto n \\implies \\frac{V_1}{n_1} = \\frac{V_2}{n_2} = V_m \\quad (p = \\text{const}, T = \\text{const})',
    description: 'Equal volumes of all ideal gases at the same temperature and pressure contain equal numbers of molecules. Standard molar volume at STP is 22.4 L/mol.',
    variables: [
      { symbol: 'V', meaning: 'Gas volume', unit: 'm³ or L' },
      { symbol: 'n', meaning: 'Amount of substance', unit: 'mol' },
      { symbol: 'V_m', meaning: 'Molar volume (22.414 L/mol at 0 °C, 1 atm)', unit: 'L/mol' }
    ],
    validity: [
      'Constant temperature and pressure',
      'Ideal gas behavior'
    ],
    whenToUse: 'Use for stoichiometric gas reactions and gas mixing problems.',
    examInsight: 'Molar volume does NOT depend on the chemical identity of the gas. 1 mole of H₂ and 1 mole of CO₂ occupy the exact same 22.4 L at 0 °C and 1 atm.',
    relatedIds: ['m3-ideal-gas-law', 'm3-gas-density-formula'],
    dimensions: '[L³ N⁻¹]'
  },
  {
    id: 'm3-gas-density-formula',
    name: 'Ideal-Gas Density Equation',
    module: 'Ideal-Gas Equation and Absolute Temperature',
    moduleId: 3,
    category: 'Gas Properties',
    type: 'equation',
    latex: '\\rho = \\frac{p M_{\\text{molar}}}{R T}',
    description: 'Relates mass density ρ of an ideal gas directly to its pressure, molar mass M_molar, and absolute temperature.',
    variables: [
      { symbol: '\\rho', meaning: 'Gas mass density', unit: 'kg/m³' },
      { symbol: 'p', meaning: 'Absolute pressure', unit: 'Pa' },
      { symbol: 'M_{\\text{molar}}', meaning: 'Molar mass of gas', unit: 'kg/mol' },
      { symbol: 'R', meaning: 'Universal gas constant', unit: 'J/(mol·K)' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    validity: [
      'Derived from pV = (m/M)RT with ρ = m/V',
      'Homogeneous single gas or effective molar mass mixture'
    ],
    whenToUse: 'Use to calculate atmospheric buoyancy (hot air balloons) or density variation with altitude.',
    examInsight: 'Gas density is directly proportional to pressure (ρ ∝ p) and INVERSELY proportional to temperature (ρ ∝ 1/T). Hot air rises because it is less dense!',
    relatedIds: ['m3-ideal-gas-law', 'm4-density-thermal-expansion'],
    dimensions: '[M L⁻³]',
    isHighYield: true
  },
  {
    id: 'm3-number-density-form',
    name: 'Gas Number Density Equation',
    module: 'Ideal-Gas Equation and Absolute Temperature',
    moduleId: 3,
    category: 'Gas Properties',
    type: 'equation',
    latex: 'p = n_N k_B T \\implies n_N = \\frac{N}{V} = \\frac{p}{k_B T}',
    description: 'Expresses pressure in terms of molecular number density n_N (particles per unit volume) and Boltzmann constant kB.',
    variables: [
      { symbol: 'n_N', meaning: 'Number density (molecules per m³)', unit: 'm⁻³' },
      { symbol: 'p', meaning: 'Absolute pressure', unit: 'Pa' },
      { symbol: 'k_B', meaning: 'Boltzmann constant', unit: 'J/K' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    validity: [
      'Ideal gas model'
    ],
    whenToUse: 'Use when calculating mean free path, collision frequency, or vacuum chamber molecule densities.',
    examInsight: 'At STP (101.3 kPa, 273 K), the Loschmidt constant is n_0 = p/(k_B T) ≈ 2.687 × 10²⁵ molecules/m³.',
    relatedIds: ['m3-molecular-ideal-gas', 'm3-ideal-gas-law'],
    dimensions: '[L⁻³]'
  },
  {
    id: 'm3-absolute-temperature-scale',
    name: 'Kelvin Absolute Temperature Significance',
    module: 'Ideal-Gas Equation and Absolute Temperature',
    moduleId: 3,
    category: 'Thermodynamics',
    type: 'core',
    latex: 'T = \\frac{p V}{n R} \\ge 0\\text{ K}',
    description: 'The Kelvin temperature is an absolute thermodynamic measure of thermal energy. Temperature ratios T₂/T₁ govern Carnot efficiencies and state equations.',
    variables: [
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    validity: [
      'Thermodynamic temperature scale is non-negative: T ≥ 0 K'
    ],
    whenToUse: 'Use to verify physical validity of temperature calculations.',
    examInsight: 'Doubling temperature from 10 °C to 20 °C is NOT a doubling of thermal energy! 10 °C = 283.15 K; doubling it requires reaching 566.3 K = 293.15 °C.',
    relatedIds: ['m2-absolute-zero', 'm3-combined-gas-law'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm3-universal-gas-constant',
    name: 'Universal Gas Constant & Relations',
    module: 'Ideal-Gas Equation and Absolute Temperature',
    moduleId: 3,
    category: 'Fundamental Constants',
    type: 'core',
    latex: 'R = N_A k_B = 8.314\\text{ J/(mol}\\cdot\\text{K)} = 1.987\\text{ cal/(mol}\\cdot\\text{K)} = 0.0821\\text{ L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}',
    description: 'The molar gas constant represents the work done per mole per kelvin in isobaric expansion: R = p ΔV_m / ΔT.',
    variables: [
      { symbol: 'R', meaning: 'Universal molar gas constant', unit: 'J/(mol·K)' },
      { symbol: 'N_A', meaning: 'Avogadro constant (6.022 × 10²³ mol⁻¹)', unit: 'mol⁻¹' },
      { symbol: 'k_B', meaning: 'Boltzmann constant (1.381 × 10⁻²³ J/K)', unit: 'J/K' }
    ],
    validity: [
      'Universal fundamental physical constant'
    ],
    whenToUse: 'Use appropriate numerical value matching the units of pressure and volume.',
    examInsight: 'If p is in Pa and V in m³, use R = 8.314. If p is in atm and V in Litres, use R = 0.0821 L·atm/(mol·K).',
    relatedIds: ['m3-ideal-gas-law', 'm5-mayers-relation'],
    dimensions: '[M L² T⁻² N⁻¹ Θ⁻¹]'
  },

  // ── MODULE 04: THERMAL EXPANSION ──────────────────────────────────────────
  {
    id: 'm4-linear-expansion-law',
    name: 'Linear Thermal Expansion Law',
    module: 'Thermal Expansion',
    moduleId: 4,
    category: 'Solids Expansion',
    type: 'equation',
    latex: '\\Delta L = \\alpha L_0 \\Delta T',
    description: 'The change in length ΔL of a solid rod is directly proportional to its initial length L₀ and temperature change ΔT for small thermal strains.',
    variables: [
      { symbol: '\\Delta L', meaning: 'Change in length (L - L₀)', unit: 'm' },
      { symbol: '\\alpha', meaning: 'Coefficient of linear expansion', unit: 'K⁻¹ or °C⁻¹' },
      { symbol: 'L_0', meaning: 'Initial length at reference temperature', unit: 'm' },
      { symbol: '\\Delta T', meaning: 'Temperature change (T - T₀)', unit: 'K or °C' }
    ],
    validity: [
      'Small strains: α ΔT ≪ 1 (typically < 0.01)',
      'Constant α over the temperature range',
      'Unconstrained free expansion'
    ],
    whenToUse: 'Use to calculate expansion of rods, railway tracks, bridge girders, and bimetallic strips.',
    examInsight: 'Fractional change in length is ΔL/L₀ = α ΔT. It is independent of cross-sectional area and depends ONLY on initial length, material α, and ΔT.',
    relatedIds: ['m4-final-length-formula', 'm4-superficial-expansion'],
    dimensions: 'α: [Θ⁻¹], ΔL: [L]',
    isHighYield: true
  },
  {
    id: 'm4-final-length-formula',
    name: 'Final Length After Thermal Expansion',
    module: 'Thermal Expansion',
    moduleId: 4,
    category: 'Solids Expansion',
    type: 'equation',
    latex: 'L = L_0 (1 + \\alpha \\Delta T)',
    description: 'Computes the expanded or contracted final length of a solid body as a function of temperature change.',
    variables: [
      { symbol: 'L', meaning: 'Final length', unit: 'm' },
      { symbol: 'L_0', meaning: 'Initial length', unit: 'm' },
      { symbol: '\\alpha', meaning: 'Coefficient of linear expansion', unit: 'K⁻¹' },
      { symbol: '\\Delta T', meaning: 'Temperature change', unit: 'K' }
    ],
    validity: [
      'Linear expansion approximation: α ΔT ≪ 1',
      'Homogeneous isotropic material'
    ],
    whenToUse: 'Use to calculate final clearances, gap closures, or pendulum clock period variations.',
    examInsight: 'Pendulum clock period T_p = 2π√(L/g). As temperature rises, L increases, period increases (clock runs SLOW). Fractional period change: ΔT_p/T_p = (1/2) α ΔT.',
    relatedIds: ['m4-linear-expansion-law', 'm4-thermal-stress-clamped'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'm4-superficial-expansion',
    name: 'Area (Superficial) Thermal Expansion',
    module: 'Thermal Expansion',
    moduleId: 4,
    category: 'Solids Expansion',
    type: 'equation',
    latex: '\\Delta A = \\beta A_0 \\Delta T, \\quad A = A_0 (1 + \\beta \\Delta T)',
    description: 'The change in surface area of a sheet or plate subjected to a uniform temperature change.',
    variables: [
      { symbol: '\\Delta A', meaning: 'Change in area', unit: 'm²' },
      { symbol: '\\beta', meaning: 'Coefficient of area expansion', unit: 'K⁻¹' },
      { symbol: 'A_0', meaning: 'Initial surface area', unit: 'm²' },
      { symbol: '\\Delta T', meaning: 'Temperature change', unit: 'K' }
    ],
    validity: [
      'Small area strain: β ΔT ≪ 1',
      'Two-dimensional planar isotropic expansion'
    ],
    whenToUse: 'Use for metal plates, circular hole expansion, or flat solar panels.',
    examInsight: 'Hole Expansion Rule: A cavity or hole in a metal plate expands at the EXACT same rate as if it were filled with solid metal! (Area of hole increases: ΔA_hole = β A_hole ΔT).',
    relatedIds: ['m4-isotropic-area-relation', 'm4-volume-expansion'],
    dimensions: 'β: [Θ⁻¹], ΔA: [L²]',
    isHighYield: true
  },
  {
    id: 'm4-isotropic-area-relation',
    name: 'Isotropic Area Coefficient Relation',
    module: 'Thermal Expansion',
    moduleId: 4,
    category: 'Solids Expansion',
    type: 'rule',
    latex: '\\beta \\approx 2 \\alpha',
    description: 'For an isotropic solid with small thermal strains, the area expansion coefficient β is exactly twice the linear expansion coefficient α.',
    variables: [
      { symbol: '\\beta', meaning: 'Area expansion coefficient', unit: 'K⁻¹' },
      { symbol: '\\alpha', meaning: 'Linear expansion coefficient', unit: 'K⁻¹' }
    ],
    validity: [
      'Isotropic material (same α in all directions)',
      'Derived from A = L_x L_y = L₀²(1 + αΔT)² = L₀²(1 + 2αΔT + α²ΔT²) ≈ A₀(1 + 2αΔT)'
    ],
    whenToUse: 'Use whenever a problem gives linear coefficient α and asks for plate area expansion.',
    examInsight: 'The higher-order term α²(ΔT)² is neglected because α ~ 10⁻⁵, making α² ~ 10⁻¹⁰ negligible.',
    relatedIds: ['m4-superficial-expansion', 'm4-isotropic-volume-relation'],
    dimensions: '[Θ⁻¹]'
  },
  {
    id: 'm4-volume-expansion',
    name: 'Volume (Cubical) Thermal Expansion',
    module: 'Thermal Expansion',
    moduleId: 4,
    category: 'Solids & Liquids',
    type: 'equation',
    latex: '\\Delta V = \\gamma V_0 \\Delta T, \\quad V = V_0 (1 + \\gamma \\Delta T)',
    description: 'The fractional increase in volume of a solid or liquid body subjected to a uniform temperature change.',
    variables: [
      { symbol: '\\Delta V', meaning: 'Change in volume', unit: 'm³' },
      { symbol: '\\gamma', meaning: 'Coefficient of volume expansion', unit: 'K⁻¹' },
      { symbol: 'V_0', meaning: 'Initial volume', unit: 'm³' },
      { symbol: '\\Delta T', meaning: 'Temperature change', unit: 'K' }
    ],
    validity: [
      'Small volumetric strain: γ ΔT ≪ 1',
      'Uniform temperature change throughout volume'
    ],
    whenToUse: 'Use to calculate volume expansion of solids, liquid thermometers, or storage tanks.',
    examInsight: 'Liquids have NO defined linear or area coefficients — they possess ONLY volume expansion coefficient γ.',
    relatedIds: ['m4-isotropic-volume-relation', 'm4-apparent-expansion-liquid'],
    dimensions: 'γ: [Θ⁻¹], ΔV: [L³]',
    isHighYield: true
  },
  {
    id: 'm4-isotropic-volume-relation',
    name: 'Isotropic Volume Coefficient Relation',
    module: 'Thermal Expansion',
    moduleId: 4,
    category: 'Solids Expansion',
    type: 'rule',
    latex: '\\gamma \\approx 3 \\alpha \\implies \\alpha : \\beta : \\gamma \\approx 1 : 2 : 3',
    description: 'For an isotropic solid, the volume expansion coefficient γ is three times the linear coefficient α. Establishes the classic 1 : 2 : 3 ratio.',
    variables: [
      { symbol: '\\gamma', meaning: 'Volume expansion coefficient', unit: 'K⁻¹' },
      { symbol: '\\alpha', meaning: 'Linear expansion coefficient', unit: 'K⁻¹' }
    ],
    validity: [
      'Isotropic solid',
      'Small strains: V = L₀³(1 + αΔT)³ ≈ V₀(1 + 3αΔT)'
    ],
    whenToUse: 'Universal ratio used in IISER ratio comparison questions.',
    examInsight: 'If a solid is anisotropic with linear coefficients α_x, α_y, α_z along three perpendicular axes, then γ = α_x + α_y + α_z.',
    relatedIds: ['m4-volume-expansion', 'm4-isotropic-area-relation'],
    dimensions: '[Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-density-thermal-expansion',
    name: 'Density Variation with Temperature',
    module: 'Thermal Expansion',
    moduleId: 4,
    category: 'Fluid & Solid Density',
    type: 'equation',
    latex: '\\rho = \\frac{\\rho_0}{1 + \\gamma \\Delta T} \\approx \\rho_0 (1 - \\gamma \\Delta T)',
    description: 'Because mass is conserved while volume expands (m = ρ V = const), mass density decreases as temperature rises.',
    variables: [
      { symbol: '\\rho', meaning: 'Density at temperature T', unit: 'kg/m³' },
      { symbol: '\\rho_0', meaning: 'Initial density at reference temperature T₀', unit: 'kg/m³' },
      { symbol: '\\gamma', meaning: 'Volume expansion coefficient', unit: 'K⁻¹' },
      { symbol: '\\Delta T', meaning: 'Temperature rise', unit: 'K' }
    ],
    validity: [
      'Constant mass of material',
      'Approximation ρ ≈ ρ₀(1 - γΔT) requires γ ΔT ≪ 1 via binomial expansion (1 + x)⁻¹ ≈ 1 - x'
    ],
    whenToUse: 'Use to calculate changes in buoyant force (Archimedes principle) or hydrometer readings with temperature.',
    examInsight: 'Apparent weight of a submerged body INCREASES as temperature rises because liquid density decreases, reducing buoyant force F_B = ρ_f g V.',
    relatedIds: ['m4-volume-expansion', 'm4-anomalous-water-expansion'],
    dimensions: '[M L⁻³]',
    isHighYield: true
  },
  {
    id: 'm4-apparent-expansion-liquid',
    name: 'Apparent Volume Expansion of Liquids',
    module: 'Thermal Expansion',
    moduleId: 4,
    category: 'Liquid Expansion',
    type: 'equation',
    latex: '\\gamma_{\\text{apparent}} = \\gamma_{\\text{real}} - \\gamma_{\\text{vessel}} = \\gamma_{\\text{liquid}} - 3 \\alpha_{\\text{vessel}}',
    description: 'When a liquid is heated inside a container, both the liquid and container expand. The observed (apparent) liquid overflow depends on the difference between real liquid expansion and container volume expansion.',
    variables: [
      { symbol: '\\gamma_{\\text{apparent}}', meaning: 'Apparent volume expansion coefficient of liquid', unit: 'K⁻¹' },
      { symbol: '\\gamma_{\\text{real}}', meaning: 'True volume expansion coefficient of liquid', unit: 'K⁻¹' },
      { symbol: '\\gamma_{\\text{vessel}}', meaning: 'Volume expansion coefficient of container (3α)', unit: 'K⁻¹' }
    ],
    validity: [
      'Liquid completely fills the container initially',
      'Uniform temperature increase of both liquid and container'
    ],
    whenToUse: 'Use for liquid overflow problems from flasks, beakers, or vehicle fuel tanks.',
    examInsight: 'Three Cases: (1) γ_liquid > γ_vessel: Liquid overflows. (2) γ_liquid = γ_vessel: Level remains unchanged. (3) γ_liquid < γ_vessel: Liquid level falls!',
    relatedIds: ['m4-volume-expansion', 'm4-density-thermal-expansion'],
    dimensions: '[Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-thermal-stress-clamped',
    name: 'Thermal Stress in Clamped Rod',
    module: 'Thermal Expansion',
    moduleId: 4,
    category: 'Solids Mechanics',
    type: 'equation',
    latex: '\\sigma_{\\text{thermal}} = - Y \\alpha \\Delta T, \\quad |\\sigma| = Y \\alpha \\Delta T',
    description: 'The compressive or tensile stress developed inside a uniform rod whose ends are rigidly clamped to immovable supports when its temperature changes by ΔT.',
    variables: [
      { symbol: '\\sigma_{\\text{thermal}}', meaning: 'Thermal stress (compressive for heating ΔT > 0)', unit: 'Pa (N/m²)' },
      { symbol: 'Y', meaning: "Young's modulus of the rod material", unit: 'Pa' },
      { symbol: '\\alpha', meaning: 'Linear expansion coefficient', unit: 'K⁻¹' },
      { symbol: '\\Delta T', meaning: 'Temperature change', unit: 'K' }
    ],
    validity: [
      'Completely rigid immovable boundaries (zero net strain)',
      'Linear elasticity: stress within proportional limit',
      'Uniform temperature change throughout rod'
    ],
    whenToUse: 'Use to calculate thermal stresses in railway lines, steel bridge beams, or welded pipelines.',
    examInsight: 'CRITICAL: Thermal stress σ = Y α ΔT is COMPLETELY INDEPENDENT of both the length L₀ and cross-sectional area A of the rod! Only the force F = A Y α ΔT depends on area.',
    relatedIds: ['m4-thermal-force-clamped', 'm4-linear-expansion-law'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm4-thermal-force-clamped',
    name: 'Thermal Force on Rigid Clamps',
    module: 'Thermal Expansion',
    moduleId: 4,
    category: 'Solids Mechanics',
    type: 'equation',
    latex: 'F_{\\text{thermal}} = A Y \\alpha \\Delta T',
    description: 'The massive compressive force exerted by a heated clamped rod against its rigid boundary walls.',
    variables: [
      { symbol: 'F_{\\text{thermal}}', meaning: 'Thermal force on clamps', unit: 'N' },
      { symbol: 'A', meaning: 'Cross-sectional area of the rod', unit: 'm²' },
      { symbol: 'Y', meaning: "Young's modulus", unit: 'Pa' },
      { symbol: '\\alpha', meaning: 'Linear expansion coefficient', unit: 'K⁻¹' },
      { symbol: '\\Delta T', meaning: 'Temperature rise', unit: 'K' }
    ],
    validity: [
      'Unyielding supports',
      'No buckling of the rod'
    ],
    whenToUse: 'Use to calculate the load on supporting bolts or abutments.',
    examInsight: 'If supports give way slightly by distance Δx, the effective thermal strain is (α L₀ ΔT - Δx)/L₀, reducing the force to F = AY(α ΔT - Δx/L₀).',
    relatedIds: ['m4-thermal-stress-clamped', 'm4-expansion-gap-rule'],
    dimensions: '[M L T⁻²]',
    isHighYield: true
  },
  {
    id: 'm4-anomalous-water-expansion',
    name: 'Anomalous Thermal Expansion of Water',
    module: 'Thermal Expansion',
    moduleId: 4,
    category: 'Water Properties',
    type: 'rule',
    latex: '0^\\circ\\text{C} \\to 4^\\circ\\text{C}: \\quad \\gamma < 0 \\implies V \\downarrow, \\; \\rho \\uparrow \\quad (\\rho_{\\max} \\text{ at } 3.98^\\circ\\text{C})',
    description: 'Between 0 °C and 4 °C, liquid water contracts upon heating (negative expansion coefficient γ < 0), reaching its maximum density of 1000 kg/m³ at approximately 4 °C.',
    variables: [
      { symbol: '\\rho_{\\max}', meaning: 'Maximum density of water (1.000 g/cm³)', unit: 'kg/m³' }
    ],
    validity: [
      'Liquid water under standard atmospheric pressure between 0 °C and 4 °C',
      'Due to collapse of hydrogen-bonded open cage-like hexagonal crystal structures'
    ],
    whenToUse: 'Use to explain why lakes freeze from the top down, preserving aquatic life underneath at 4 °C.',
    examInsight: 'As water cools from 10 °C down to 4 °C, it becomes denser and sinks. Below 4 °C, it expands and becomes LESS dense, staying at the surface to form a floating ice crust at 0 °C.',
    relatedIds: ['m4-density-thermal-expansion', 'm7-latent-heat-fusion'],
    dimensions: '[M L⁻³]'
  },

  // ── MODULE 05: SPECIFIC HEAT CAPACITY ─────────────────────────────────────
  {
    id: 'm5-sensible-heat',
    name: 'Sensible Heat Energy Equation',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Heat Capacity',
    type: 'equation',
    latex: 'Q = m c \\Delta T = m c (T_f - T_i)',
    description: 'The heat energy transferred to or from a body of mass m and specific heat capacity c undergoing a temperature change ΔT without a change of state.',
    variables: [
      { symbol: 'Q', meaning: 'Heat transferred', unit: 'J' },
      { symbol: 'm', meaning: 'Mass of body', unit: 'kg' },
      { symbol: 'c', meaning: 'Specific heat capacity', unit: 'J/(kg·K)' },
      { symbol: '\\Delta T', meaning: 'Temperature change', unit: 'K or °C' }
    ],
    validity: [
      'No phase change occurs over the temperature interval',
      'c is approximately constant over ΔT'
    ],
    whenToUse: 'Universal equation for heating or cooling solids, liquids, or gases.',
    examInsight: 'Notice the units: specific heat c is in J/(kg·K). If mass is in grams or specific heat is in cal/(g·°C), convert to SI (1 cal/(g·°C) = 4186 J/(kg·K)) before calculating!',
    relatedIds: ['m5-specific-heat-def', 'm5-total-heat-capacity'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm5-specific-heat-def',
    name: 'Specific Heat Capacity Definition',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Heat Capacity',
    type: 'core',
    latex: 'c = \\frac{1}{m} \\frac{dQ}{dT} \\approx \\frac{Q}{m \\Delta T}',
    description: 'The amount of heat required to raise the temperature of unit mass (1 kg) of a substance by 1 Kelvin (or 1 °C). It is an intensive material property.',
    variables: [
      { symbol: 'c', meaning: 'Specific heat capacity', unit: 'J/(kg·K)' },
      { symbol: 'm', meaning: 'Mass', unit: 'kg' },
      { symbol: 'Q', meaning: 'Heat supplied', unit: 'J' },
      { symbol: '\\Delta T', meaning: 'Temperature rise', unit: 'K' }
    ],
    validity: [
      'No phase change',
      'Specified thermodynamic process (e.g. constant pressure c_p or constant volume c_v for gases)'
    ],
    whenToUse: 'Use to calculate material specific heat from measured heat input, mass, and temperature rise.',
    examInsight: 'Water has an exceptionally high specific heat: c_water ≈ 4186 J/(kg·K) ≈ 4200 J/(kg·K) = 1.0 cal/(g·°C), making it an ideal coolant and climate buffer.',
    relatedIds: ['m5-sensible-heat', 'm5-molar-heat-capacity'],
    dimensions: '[L² T⁻² Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm5-total-heat-capacity',
    name: 'Total Thermal Heat Capacity',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Heat Capacity',
    type: 'core',
    latex: 'C = \\frac{Q}{\\Delta T} = m c',
    description: 'The heat energy required to raise the temperature of an entire body by 1 Kelvin. Unlike specific heat, total heat capacity is an extensive property dependent on mass.',
    variables: [
      { symbol: 'C', meaning: 'Total heat capacity (water equivalent)', unit: 'J/K' },
      { symbol: 'm', meaning: 'Mass of the body', unit: 'kg' },
      { symbol: 'c', meaning: 'Specific heat capacity', unit: 'J/(kg·K)' }
    ],
    validity: [
      'Uniform body or composite calorimeter',
      'No phase change'
    ],
    whenToUse: 'Use for calorimeters, engine blocks, or bodies of irregular composite composition.',
    examInsight: 'Units trap: Specific heat c has units J/(kg·K), while total heat capacity C has units J/K (no kg in the denominator!).',
    relatedIds: ['m5-sensible-heat', 'm6-water-equivalent'],
    dimensions: '[M L² T⁻² Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm5-molar-heat-capacity',
    name: 'Molar Heat Capacity Definition',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Heat Capacity',
    type: 'core',
    latex: 'C_m = \\frac{1}{n} \\frac{dQ}{dT} = M_{\\text{molar}} c',
    description: 'The amount of heat required to raise the temperature of 1 mole of a substance by 1 Kelvin. Equals specific heat multiplied by molar mass.',
    variables: [
      { symbol: 'C_m', meaning: 'Molar heat capacity', unit: 'J/(mol·K)' },
      { symbol: 'n', meaning: 'Amount of substance', unit: 'mol' },
      { symbol: 'M_{\\text{molar}}', meaning: 'Molar mass', unit: 'kg/mol' },
      { symbol: 'c', meaning: 'Specific heat capacity', unit: 'J/(kg·K)' }
    ],
    validity: [
      'Chemical substance with well-defined molar mass'
    ],
    whenToUse: 'Use for molar gas heating and Dulong-Petit lattice vibrations in solids.',
    examInsight: 'For gases, molar heat capacity at constant pressure C_p is always strictly greater than molar heat capacity at constant volume C_v because of expansion work.',
    relatedIds: ['m5-mayers-relation', 'm5-dulong-petit-law'],
    dimensions: '[M L² T⁻² N⁻¹ Θ⁻¹]'
  },
  {
    id: 'm5-mayers-relation',
    name: "Mayer's Thermodynamic Relation",
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Gas Heat Capacities',
    type: 'equation',
    latex: 'C_p - C_v = R, \\quad c_p - c_v = \\frac{R}{M_{\\text{molar}}}',
    description: 'Mayer’s relation states that molar heat capacity at constant pressure exceeds that at constant volume by the universal gas constant R due to boundary work pΔV = RΔT.',
    variables: [
      { symbol: 'C_p', meaning: 'Molar heat capacity at constant pressure', unit: 'J/(mol·K)' },
      { symbol: 'C_v', meaning: 'Molar heat capacity at constant volume', unit: 'J/(mol·K)' },
      { symbol: 'R', meaning: 'Universal gas constant (8.314 J/(mol·K))', unit: 'J/(mol·K)' }
    ],
    validity: [
      'Ideal gas behavior',
      'If using specific heats c_p and c_v, c_p - c_v = R/M'
    ],
    whenToUse: 'Use to find C_p from C_v or calculate the adiabatic index γ_ratio = C_p/C_v.',
    examInsight: 'Monoatomic gas: C_v = 3R/2, C_p = 5R/2 (γ = 5/3 ≈ 1.67). Diatomic gas: C_v = 5R/2, C_p = 7R/2 (γ = 7/5 = 1.40).',
    relatedIds: ['m5-molar-heat-capacity', 'm3-ideal-gas-law'],
    dimensions: '[M L² T⁻² N⁻¹ Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm5-dulong-petit-law',
    name: 'Dulong–Petit Law for Elemental Solids',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Solid Heat Capacities',
    type: 'rule',
    latex: 'C_m \\approx 3 R \\approx 24.9\\text{ J/(mol}\\cdot\\text{K)} \\approx 6.0\\text{ cal/(mol}\\cdot\\text{K)}',
    description: 'At high temperatures, the molar heat capacity of most metallic and elemental crystalline solids approaches a universal constant value of 3R (approx 25 J/(mol·K)).',
    variables: [
      { symbol: 'C_m', meaning: 'Molar heat capacity of solid', unit: 'J/(mol·K)' },
      { symbol: 'R', meaning: 'Universal gas constant', unit: 'J/(mol·K)' }
    ],
    validity: [
      'High temperature limit: T ≫ Debye temperature θ_D',
      'Classical equipartition with 3 vibrational degrees of freedom (each having kinetic and potential energy: 3 × (1/2 k_B T + 1/2 k_B T) = 3 k_B T)'
    ],
    whenToUse: 'Use to estimate the atomic weight of a metal: Atomic Weight ≈ 6.4 / (Specific heat in cal/g·°C).',
    examInsight: 'Light elements with strong covalent bonds (e.g. Diamond, Beryllium, Boron) deviate significantly at room temperature because their Debye temperatures are very high.',
    relatedIds: ['m5-molar-heat-capacity', 'm5-temp-dependent-heat-capacity'],
    dimensions: '[M L² T⁻² N⁻¹ Θ⁻¹]'
  },
  {
    id: 'm5-temp-dependent-heat-capacity',
    name: 'Variable Specific Heat Capacity Integration',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Heat Integration',
    type: 'equation',
    latex: 'Q = m \\int_{T_1}^{T_2} c(T) \\, dT',
    description: 'When specific heat capacity c(T) varies continuously with temperature, heat transferred is obtained by integrating c(T) over the temperature range.',
    variables: [
      { symbol: 'Q', meaning: 'Total heat energy required', unit: 'J' },
      { symbol: 'c(T)', meaning: 'Temperature-dependent specific heat function (e.g. a + bT + cT²)', unit: 'J/(kg·K)' },
      { symbol: 'T_1, T_2', meaning: 'Initial and final temperatures', unit: 'K' }
    ],
    validity: [
      'No phase change in the interval [T₁, T₂]',
      'Continuous function c(T)'
    ],
    whenToUse: 'Use when specific heat is explicitly given as a polynomial function of temperature c(T) = a + bT.',
    examInsight: 'If c(T) = a + bT, Q = m [a(T₂ - T₁) + (b/2)(T₂² - T₁²)]. Do NOT simply evaluate c at the midpoint and multiply by ΔT unless c is strictly linear.',
    relatedIds: ['m5-sensible-heat', 'm5-specific-heat-def'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm5-water-specific-heat-reference',
    name: 'Water Specific Heat Benchmark Reference',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Reference Values',
    type: 'rule',
    latex: 'c_{\\text{water}} = 4186\\text{ J/(kg}\\cdot\\text{K)} = 1.00\\text{ cal/(g}\\cdot^\\circ\\text{C)}, \\quad c_{\\text{ice}} = c_{\\text{steam}} \\approx 2100\\text{ J/(kg}\\cdot\\text{K)}',
    description: 'Standard benchmark values for the specific heat capacities of liquid water, ice, and steam used in calorimetry calculations.',
    variables: [
      { symbol: 'c_{\\text{water}}', meaning: 'Specific heat of liquid water (4184–4200 J/(kg·K))', unit: 'J/(kg·K)' },
      { symbol: 'c_{\\text{ice}}', meaning: 'Specific heat of ice (2100 J/(kg·K) = 0.5 cal/(g·°C))', unit: 'J/(kg·K)' },
      { symbol: 'c_{\\text{steam}}', meaning: 'Specific heat of steam at 100 °C (2000–2100 J/(kg·K))', unit: 'J/(kg·K)' }
    ],
    validity: [
      'Standard atmospheric pressure'
    ],
    whenToUse: 'Use as default constants in calorimetry unless custom numerical values are specified.',
    examInsight: 'Notice that ice and steam have only HALF the specific heat of liquid water (c_ice ≈ 0.5 c_water). A very common student blunder is using 4200 for ice!',
    relatedIds: ['m5-sensible-heat', 'm7-latent-heat-values-reference'],
    dimensions: '[L² T⁻² Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm5-heat-capacity-ratio',
    name: 'Thermal Mass Ratio Rule',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Heat Capacity',
    type: 'rule',
    latex: '\\frac{\\Delta T_1}{\\Delta T_2} = \\frac{m_2 c_2}{m_1 c_1} = \\frac{C_2}{C_1} \\quad (Q_1 = Q_2)',
    description: 'For equal heat inputs, the temperature rise of a body is inversely proportional to its thermal heat capacity (thermal mass) C = mc.',
    variables: [
      { symbol: '\\Delta T_1, \\Delta T_2', meaning: 'Temperature increases of bodies 1 and 2', unit: 'K' },
      { symbol: 'm_1 c_1, m_2 c_2', meaning: 'Heat capacities of bodies 1 and 2', unit: 'J/K' }
    ],
    validity: [
      'Equal heat transferred to both bodies: Q₁ = Q₂',
      'No phase change in either body'
    ],
    whenToUse: 'Use to quickly determine which body experiences a larger temperature jump.',
    examInsight: 'A substance with a high specific heat (like water) heats up slowly and cools down slowly; a substance with a low specific heat (like copper) heats up and cools down rapidly.',
    relatedIds: ['m5-sensible-heat', 'm6-calorimetry-equilibrium-temp'],
    dimensions: 'Dimensionless'
  },

  // ── MODULE 06: CALORIMETRY ────────────────────────────────────────────────
  {
    id: 'm6-calorimetry-principle',
    name: 'Fundamental Principle of Calorimetry',
    module: 'Calorimetry',
    moduleId: 6,
    category: 'Energy Conservation',
    type: 'conservation',
    latex: '\\sum Q_i = 0 \\iff \\sum Q_{\\text{gained}} = \\sum |Q_{\\text{lost}}|',
    description: 'In an isolated thermal system, heat energy is conserved. The total heat absorbed by colder bodies equals the total heat released by hotter bodies.',
    variables: [
      { symbol: '\\sum Q_i', meaning: 'Algebraic sum of signed heat transfers', unit: 'J' },
      { symbol: 'Q_{\\text{gained}}', meaning: 'Heat gained by cooler components', unit: 'J' },
      { symbol: 'Q_{\\text{lost}}', meaning: 'Heat lost by warmer components', unit: 'J' }
    ],
    validity: [
      'Adiabatic isolation (no heat exchange with outside environment)',
      'No chemical reactions or mechanical work performed'
    ],
    whenToUse: 'Universal governing relation for all mixing and phase transition calorimetry problems.',
    examInsight: 'Calorimetry is simply the Law of Conservation of Energy applied to thermal transfers.',
    relatedIds: ['m6-two-body-mixing', 'm6-calorimetry-equilibrium-temp'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm6-two-body-mixing',
    name: 'Two-Body Heat Exchange Balance',
    module: 'Calorimetry',
    moduleId: 6,
    category: 'Mixing',
    type: 'equation',
    latex: 'm_1 c_1 (T_f - T_1) + m_2 c_2 (T_f - T_2) = 0',
    description: 'Heat balance equation for two non-reacting bodies of masses m₁, m₂ and specific heats c₁, c₂ mixed together without phase change.',
    variables: [
      { symbol: 'T_f', meaning: 'Final equilibrium temperature', unit: 'K or °C' },
      { symbol: 'T_1', meaning: 'Initial temperature of body 1 (cooler)', unit: 'K or °C' },
      { symbol: 'T_2', meaning: 'Initial temperature of body 2 (hotter)', unit: 'K or °C' }
    ],
    validity: [
      'No phase change occurs',
      'Negligible container heat capacity and environmental losses'
    ],
    whenToUse: 'Use to find the final mixture temperature or determine an unknown specific heat.',
    examInsight: 'Notice that T₁ < T_f < T₂ always. If your calculated T_f lies outside [T₁, T₂], an algebraic sign error has occurred!',
    relatedIds: ['m6-calorimetry-equilibrium-temp', 'm6-same-substance-mixing'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm6-calorimetry-equilibrium-temp',
    name: 'Final Equilibrium Temperature Formula',
    module: 'Calorimetry',
    moduleId: 6,
    category: 'Mixing',
    type: 'equation',
    latex: 'T_f = \\frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2} = \\frac{C_1 T_1 + C_2 T_2}{C_1 + C_2}',
    description: 'Calculates the final equilibrium temperature T_f as the thermal-capacity-weighted average of the initial temperatures.',
    variables: [
      { symbol: 'T_f', meaning: 'Final equilibrium mixture temperature', unit: '°C or K' },
      { symbol: 'm_1, m_2', meaning: 'Masses of the two bodies', unit: 'kg' },
      { symbol: 'c_1, c_2', meaning: 'Specific heat capacities', unit: 'J/(kg·K)' },
      { symbol: 'T_1, T_2', meaning: 'Initial temperatures', unit: '°C or K' }
    ],
    validity: [
      'No phase transition',
      'Constant specific heats over the temperature interval',
      'Thermally isolated container'
    ],
    whenToUse: 'Direct shortcut formula for mixing two liquids or dropping a hot solid into a cold liquid without phase change.',
    examInsight: 'If specific heats are equal (c₁ = c₂), T_f = (m₁T₁ + m₂T₂)/(m₁ + m₂). If masses are ALSO equal (m₁ = m₂), T_f = (T₁ + T₂)/2 (simple arithmetic mean).',
    relatedIds: ['m6-two-body-mixing', 'm6-same-substance-mixing'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm6-same-substance-mixing',
    name: 'Same Substance Mixing Shortcut',
    module: 'Calorimetry',
    moduleId: 6,
    category: 'Mixing',
    type: 'equation',
    latex: 'T_f = \\frac{m_1 T_1 + m_2 T_2}{m_1 + m_2} = \\frac{V_1 T_1 + V_2 T_2}{V_1 + V_2}',
    description: 'When mixing two samples of the same liquid (e.g. water at 80 °C with water at 20 °C), specific heat cancels out completely.',
    variables: [
      { symbol: 'T_f', meaning: 'Equilibrium temperature', unit: '°C or K' },
      { symbol: 'm_1, m_2', meaning: 'Masses of identical substance', unit: 'kg' },
      { symbol: 'V_1, V_2', meaning: 'Volumes of identical liquid', unit: 'L or m³' }
    ],
    validity: [
      'Same chemical substance in the same phase',
      'Negligible container absorption and environmental losses'
    ],
    whenToUse: 'Use for mixing hot water and cold water bath problems.',
    examInsight: 'Example: Mixing 0.2 kg water at 80 °C with 0.3 kg water at 20 °C gives T_f = (0.2×80 + 0.3×20)/0.5 = (16 + 6)/0.5 = 44 °C.',
    relatedIds: ['m6-calorimetry-equilibrium-temp', 'm6-two-body-mixing'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm6-water-equivalent',
    name: 'Water Equivalent of a Calorimeter',
    module: 'Calorimetry',
    moduleId: 6,
    category: 'Calorimeter Corrections',
    type: 'core',
    latex: 'W = m_{\\text{cal,eq}} = \\frac{C_{\\text{cal}}}{c_{\\text{water}}} = \\frac{m_{\\text{cal}} c_{\\text{cal}}}{c_{\\text{water}}}',
    description: 'The mass of liquid water that requires the exact same heat energy as the calorimeter vessel (and stirrer) to undergo a 1 Kelvin temperature change.',
    variables: [
      { symbol: 'W', meaning: 'Water equivalent of the calorimeter', unit: 'kg or g' },
      { symbol: 'C_{\\text{cal}}', meaning: 'Total heat capacity of the calorimeter', unit: 'J/K' },
      { symbol: 'm_{\\text{cal}}', meaning: 'Physical mass of calorimeter vessel and stirrer', unit: 'kg' },
      { symbol: 'c_{\\text{cal}}', meaning: 'Specific heat of calorimeter material (e.g. copper)', unit: 'J/(kg·K)' },
      { symbol: 'c_{\\text{water}}', meaning: 'Specific heat of water', unit: 'J/(kg·K)' }
    ],
    validity: [
      'Calorimeter vessel and water inside are at identical initial temperature'
    ],
    whenToUse: 'Use to treat the calorimeter container as an additional mass W of water.',
    examInsight: 'Water equivalent W has units of MASS (kg or g), NOT energy or heat capacity! In calculations, simply replace water mass m_w by (m_w + W).',
    relatedIds: ['m6-calorimeter-heat-balance', 'm5-total-heat-capacity'],
    dimensions: '[M]',
    isHighYield: true
  },
  {
    id: 'm6-calorimeter-heat-balance',
    name: 'Heat Balance Including Calorimeter Vessel',
    module: 'Calorimetry',
    moduleId: 6,
    category: 'Calorimeter Corrections',
    type: 'equation',
    latex: 'm_{\\text{sample}} c_{\\text{sample}} (T_{\\text{sample}} - T_f) = (m_{\\text{water}} + W) c_{\\text{water}} (T_f - T_{\\text{initial}})',
    description: 'Complete energy balance equation for laboratory calorimetry where a hot sample is dropped into a calorimeter containing water.',
    variables: [
      { symbol: 'm_{\\text{sample}}', meaning: 'Mass of heated solid specimen', unit: 'kg' },
      { symbol: 'c_{\\text{sample}}', meaning: 'Unknown specific heat of specimen', unit: 'J/(kg·K)' },
      { symbol: 'W', meaning: 'Water equivalent of calorimeter vessel', unit: 'kg' },
      { symbol: 'T_f', meaning: 'Final steady equilibrium temperature', unit: '°C' }
    ],
    validity: [
      'No phase changes',
      'Calorimeter insulated with lag and outer shield'
    ],
    whenToUse: 'Standard equation for laboratory Regnault specific heat apparatus.',
    examInsight: 'Neglecting calorimeter water equivalent W always causes an OVERESTIMATION of the sample specific heat c_sample.',
    relatedIds: ['m6-water-equivalent', 'm6-calorimetry-principle'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm6-phase-change-calorimetry',
    name: 'Calorimetry Heat Balance with Phase Change',
    module: 'Calorimetry',
    moduleId: 6,
    category: 'Phase Mixing',
    type: 'conservation',
    latex: '\\sum Q_{\\text{sensible}} + \\sum Q_{\\text{latent}} = 0',
    description: 'General energy balance when one or more components undergo a phase change (e.g. ice melting or steam condensing) during mixing.',
    variables: [
      { symbol: 'Q_{\\text{sensible}}', meaning: 'Sensible heat terms: m c ΔT', unit: 'J' },
      { symbol: 'Q_{\\text{latent}}', meaning: 'Latent heat terms: ± m L', unit: 'J' }
    ],
    validity: [
      'Thermally isolated system',
      'Phase changes occur at constant transition temperature'
    ],
    whenToUse: 'Use for ice dropped into warm water or steam passed into cold water.',
    examInsight: 'Never assume all ice melts! Always compare the maximum heat water can release cooling to 0 °C (m_w c_w T_w) against heat needed to melt the ice (m_ice L_f). If water heat is insufficient, T_f = 0 °C and only part of the ice melts!',
    relatedIds: ['m7-latent-heat-equation', 'm7-ice-heating-stages'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm6-environmental-cooling-correction',
    name: "Rumford's Calorimeter Radiation Correction",
    module: 'Calorimetry',
    moduleId: 6,
    category: 'Calorimeter Corrections',
    type: 'rule',
    latex: 'T_f = T_{\\text{observed}} + \\Delta T_{\\text{loss}}, \\quad \\Delta T_{\\text{loss}} = k \\int (T - T_s) \\, dt',
    description: 'Corrects the observed final calorimeter temperature for radiative and convective heat losses to the ambient surroundings during the experiment.',
    variables: [
      { symbol: 'T_{\\text{observed}}', meaning: 'Measured peak temperature in calorimeter', unit: '°C' },
      { symbol: '\\Delta T_{\\text{loss}}', meaning: 'Temperature drop due to environmental leakage', unit: '°C' }
    ],
    validity: [
      'Small temperature excess above ambient (Newton cooling regime)'
    ],
    whenToUse: 'Use in precision experimental physics error analysis questions.',
    examInsight: 'Rumford cooling correction starts the experiment as much below ambient temperature as it finishes above ambient, balancing heat gained initially against heat lost finally!',
    relatedIds: ['m9-newtons-cooling-law', 'm6-calorimeter-heat-balance'],
    dimensions: '[Θ]'
  },
  {
    id: 'm6-phase-pinning-rule',
    name: 'Calorimetry Phase Pinning Rule',
    module: 'Calorimetry',
    moduleId: 6,
    category: 'Equilibrium Rules',
    type: 'rule',
    latex: 'Q_{\\text{available}} < m_{\\text{ice}} L_f \\implies T_f = 0^\\circ\\text{C}, \\quad m_{\\text{melted}} = \\frac{Q_{\\text{available}}}{L_f}',
    description: 'If the heat released by warm components cooling to 0 °C is insufficient to melt all ice, the final mixture temperature is strictly pinned at 0 °C, and ice and water coexist in equilibrium.',
    variables: [
      { symbol: 'Q_{\\text{available}}', meaning: 'Heat surrendered by liquid cooling to 0 °C', unit: 'J' },
      { symbol: 'm_{\\text{melted}}', meaning: 'Mass of ice that successfully melts', unit: 'kg' },
      { symbol: 'L_f', meaning: 'Latent heat of fusion', unit: 'J/kg' }
    ],
    validity: [
      'Mixture of ice and liquid water at atmospheric pressure'
    ],
    whenToUse: 'First step in solving any ice-water calorimetry mixture problem.',
    examInsight: 'Do NOT blindly solve for T_f using the algebraic formula! If T_f comes out negative (e.g. -5 °C) when mixing ice at 0 °C with water at 20 °C, that solution is physically invalid. T_f is 0 °C!',
    relatedIds: ['m6-phase-change-calorimetry', 'm7-ice-heating-stages'],
    dimensions: 'm: [M], T_f: [Θ]',
    isHighYield: true
  },

  // ── MODULE 07: CHANGE OF STATE ────────────────────────────────────────────
  {
    id: 'm7-latent-heat-equation',
    name: 'Latent Heat Equation of Phase Change',
    module: 'Change of State',
    moduleId: 7,
    category: 'Phase Transitions',
    type: 'equation',
    latex: 'Q_{\\text{latent}} = \\pm m L',
    description: 'The heat absorbed (+) or released (-) during a phase transition of mass m occurring at constant temperature and pressure. "Latent" means hidden because no temperature change occurs.',
    variables: [
      { symbol: 'Q_{\\text{latent}}', meaning: 'Latent heat energy', unit: 'J' },
      { symbol: 'm', meaning: 'Mass undergoing phase change', unit: 'kg' },
      { symbol: 'L', meaning: 'Specific latent heat of the transition', unit: 'J/kg' }
    ],
    validity: [
      'Isothermal and isobaric phase transition',
      'Pure substance at standard transition temperature'
    ],
    whenToUse: 'Use whenever a substance changes between solid, liquid, and gas phases.',
    examInsight: 'During a phase change, ΔT = 0, so specific heat c = Q/(mΔT) is theoretically INFINITE! Latent heat breaks intermolecular bonds rather than increasing kinetic energy.',
    relatedIds: ['m7-latent-heat-fusion', 'm7-latent-heat-vaporization'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm7-latent-heat-fusion',
    name: 'Latent Heat of Fusion (Melting & Freezing)',
    module: 'Change of State',
    moduleId: 7,
    category: 'Phase Transitions',
    type: 'equation',
    latex: 'Q_{\\text{fusion}} = m L_f \\; (\\text{Melting}), \\quad Q_{\\text{solidification}} = -m L_f \\; (\\text{Freezing})',
    description: 'The heat energy required to convert unit mass of solid to liquid at its melting point without change of temperature.',
    variables: [
      { symbol: 'L_f', meaning: 'Specific latent heat of fusion (water: 3.33 × 10⁵ J/kg = 80 cal/g)', unit: 'J/kg' },
      { symbol: 'm', meaning: 'Mass melted or frozen', unit: 'kg' }
    ],
    validity: [
      'Transition occurs at melting point (0 °C for ice at 1 atm)'
    ],
    whenToUse: 'Use for melting ice or freezing liquid water.',
    examInsight: 'Melting 1 kg of ice at 0 °C requires 334,000 J — enough energy to heat 1 kg of water from 0 °C all the way to 80 °C!',
    relatedIds: ['m7-latent-heat-equation', 'm7-latent-heat-vaporization'],
    dimensions: 'L_f: [L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm7-latent-heat-vaporization',
    name: 'Latent Heat of Vaporization (Boiling & Condensation)',
    module: 'Change of State',
    moduleId: 7,
    category: 'Phase Transitions',
    type: 'equation',
    latex: 'Q_{\\text{vap}} = m L_v \\; (\\text{Boiling}), \\quad Q_{\\text{condensation}} = -m L_v \\; (\\text{Condensation})',
    description: 'The heat energy required to convert unit mass of liquid to vapor at its boiling point without change in temperature.',
    variables: [
      { symbol: 'L_v', meaning: 'Specific latent heat of vaporization (water: 2.26 × 10⁶ J/kg = 540 cal/g)', unit: 'J/kg' },
      { symbol: 'm', meaning: 'Mass vaporized or condensed', unit: 'kg' }
    ],
    validity: [
      'Transition occurs at boiling point (100 °C for water at 1 atm)'
    ],
    whenToUse: 'Use for boiling water, steam burns, or steam engine boilers.',
    examInsight: 'Steam burns at 100 °C are vastly more severe than boiling water burns at 100 °C because each gram of steam releases 2260 J of latent heat UPON CONDENSATION before cooling!',
    relatedIds: ['m7-latent-heat-fusion', 'm7-latent-heat-values-reference'],
    dimensions: 'L_v: [L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm7-latent-heat-values-reference',
    name: 'Standard Latent Heat Values for Water',
    module: 'Change of State',
    moduleId: 7,
    category: 'Reference Values',
    type: 'rule',
    latex: 'L_f = 3.33 \\times 10^5\\text{ J/kg} = 80\\text{ cal/g}, \\quad L_v = 2.26 \\times 10^6\\text{ J/kg} = 540\\text{ cal/g}',
    description: 'Benchmark values for latent heat of fusion and vaporization of water at standard atmospheric pressure.',
    variables: [
      { symbol: 'L_f', meaning: 'Latent heat of fusion', unit: 'J/kg or cal/g' },
      { symbol: 'L_v', meaning: 'Latent heat of vaporization', unit: 'J/kg or cal/g' }
    ],
    validity: [
      'Pure water at 1 atm pressure (p = 101.3 kPa)'
    ],
    whenToUse: 'Standard numerical values used in virtually all IISER calorimetry problems.',
    examInsight: 'Notice that L_v is almost SEVEN TIMES larger than L_f (540 cal/g vs 80 cal/g)! Vaporization requires completely pulling molecules apart against intermolecular forces.',
    relatedIds: ['m7-latent-heat-fusion', 'm7-latent-heat-vaporization'],
    dimensions: '[L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm7-ice-heating-stages',
    name: 'Multi-Stage Heating: Ice to Water',
    module: 'Change of State',
    moduleId: 7,
    category: 'Multi-Stage Heating',
    type: 'equation',
    latex: 'Q_{\\text{total}} = m c_{\\text{ice}} (0 - T_i) + m L_f + m c_{\\text{water}} (T_f - 0)',
    description: 'Total heat required to convert ice at sub-zero initial temperature T_i < 0 °C into liquid water at final temperature T_f > 0 °C.',
    variables: [
      { symbol: 'Q_{\\text{total}}', meaning: 'Total heat energy required', unit: 'J' },
      { symbol: 'm', meaning: 'Mass of ice/water', unit: 'kg' },
      { symbol: 'T_i', meaning: 'Initial ice temperature (negative °C)', unit: '°C' },
      { symbol: 'T_f', meaning: 'Final water temperature', unit: '°C' }
    ],
    validity: [
      'Complete melting occurs',
      'c_ice = 2100 J/(kg·K), L_f = 334,000 J/kg, c_water = 4200 J/(kg·K)'
    ],
    whenToUse: 'Use whenever ice below 0 °C is warmed and completely melted into liquid water.',
    examInsight: 'Example: Warming 0.1 kg of ice from -10 °C to water at 20 °C requires Q = (0.1)(2100)(10) + (0.1)(334000) + (0.1)(4200)(20) = 2100 + 33400 + 8400 = 43,900 J.',
    relatedIds: ['m7-complete-heating-stages', 'm6-phase-change-calorimetry'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm7-complete-heating-stages',
    name: 'Complete Five-Stage Water Heating Curve Formula',
    module: 'Change of State',
    moduleId: 7,
    category: 'Heating Curves',
    type: 'equation',
    latex: 'Q_{\\text{total}} = m c_{\\text{ice}}\\Delta T_1 + m L_f + m c_{\\text{water}}\\Delta T_2 + m L_v + m c_{\\text{steam}}\\Delta T_3',
    description: 'Comprehensive formula summing the five thermodynamic stages to take sub-zero ice all the way to superheated steam.',
    variables: [
      { symbol: 'Q_{\\text{total}}', meaning: 'Total energy supplied across all 5 stages', unit: 'J' },
      { symbol: '\\Delta T_1', meaning: 'Ice warming: 0 - T_i', unit: '°C' },
      { symbol: '\\Delta T_2', meaning: 'Liquid warming: 100 - 0 = 100 °C', unit: '°C' },
      { symbol: '\\Delta T_3', meaning: 'Steam warming: T_f - 100', unit: '°C' }
    ],
    validity: [
      'Standard atmospheric pressure where water melts at 0 °C and boils at 100 °C'
    ],
    whenToUse: 'Use for full-range heating curve problems from ice to superheated steam.',
    examInsight: 'On a temperature vs heat graph, the slopes of the warming lines are 1/(mc). Because c_water > c_ice, the liquid water warming slope is FLATTER than the ice warming slope!',
    relatedIds: ['m7-ice-heating-stages', 'm7-heating-curve-plateaus'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm7-heating-curve-plateaus',
    name: 'Heating Curve Plateau Rule',
    module: 'Change of State',
    moduleId: 7,
    category: 'Heating Curves',
    type: 'rule',
    latex: '\\Delta T = 0 \\quad (\\text{Plateau Horizontal Length} = \\Delta Q = m L)',
    description: 'During a phase transition, temperature remains strictly constant (horizontal plateau on T vs Q graph). The horizontal width of the plateau represents latent heat mL.',
    variables: [
      { symbol: '\\Delta Q', meaning: 'Heat absorbed along the horizontal plateau', unit: 'J' },
      { symbol: 'L', meaning: 'Latent heat of transition', unit: 'J/kg' }
    ],
    validity: [
      'Pure substance at constant pressure',
      'Both phases coexist in thermodynamic equilibrium'
    ],
    whenToUse: 'Use to interpret temperature-time or temperature-heat experimental graphs.',
    examInsight: 'The boiling plateau at 100 °C is nearly 7 times longer than the melting plateau at 0 °C because L_v = 540 cal/g is much greater than L_f = 80 cal/g.',
    relatedIds: ['m7-complete-heating-stages', 'm7-latent-heat-equation'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm7-pressure-phase-dependence',
    name: 'Pressure Dependence of Boiling & Melting Points',
    module: 'Change of State',
    moduleId: 7,
    category: 'Thermodynamics',
    type: 'rule',
    latex: '\\frac{dp}{dT} = \\frac{L}{T \\Delta V} \\quad (\\text{Clausius–Clapeyron Relation})',
    description: 'Governs how transition temperatures shift with external pressure. Boiling point increases with pressure. For water (which expands upon freezing, ΔV < 0), melting point decreases with pressure.',
    variables: [
      { symbol: 'dp/dT', meaning: 'Slope of the phase boundary line in p-T diagram', unit: 'Pa/K' },
      { symbol: 'L', meaning: 'Latent heat', unit: 'J/kg' },
      { symbol: '\\Delta V', meaning: 'Change in specific volume upon transition (V_final - V_initial)', unit: 'm³/kg' }
    ],
    validity: [
      'Two-phase coexistence boundary'
    ],
    whenToUse: 'Use to explain pressure cookers (higher p raises boiling point) or ice regelation (pressure lowers melting point).',
    examInsight: 'Pressure cookers raise pressure to ~2 atm, raising water boiling point to ~120 °C, cooking food much faster! At high altitudes, low atmospheric pressure lowers boiling point below 100 °C.',
    relatedIds: ['m4-anomalous-water-expansion', 'm7-latent-heat-equation'],
    dimensions: '[M L⁻¹ T⁻² Θ⁻¹]',
    isHighYield: true
  },
  {
    id: 'm7-regelation-rule',
    name: 'Regelation Principle of Ice',
    module: 'Change of State',
    moduleId: 7,
    category: 'Phase Transitions',
    type: 'rule',
    latex: 'p \\uparrow \\implies T_{\\text{melting}} \\downarrow \\quad (\\text{Due to } V_{\\text{ice}} > V_{\\text{water}})',
    description: 'The phenomenon in which ice melts under high applied pressure below 0 °C and refreezes when pressure is relieved. Enables ice skating and weighted wire passing through ice blocks.',
    variables: [
      { symbol: 'T_{\\text{melting}}', meaning: 'Melting point of ice', unit: '°C' }
    ],
    validity: [
      'Substances that expand upon freezing (negative volume change on melting ΔV < 0)'
    ],
    whenToUse: 'Use in conceptual IISER questions on ice skating and wire regelation.',
    examInsight: 'Regelation occurs ONLY for substances whose solid phase is less dense than liquid phase (like water). For normal substances that contract upon freezing, higher pressure INCREASES melting point!',
    relatedIds: ['m7-pressure-phase-dependence', 'm4-anomalous-water-expansion'],
    dimensions: '[Θ]'
  },
  {
    id: 'm7-sublimation-triple-point',
    name: 'Sublimation and Triple Point',
    module: 'Change of State',
    moduleId: 7,
    category: 'Phase Diagrams',
    type: 'core',
    latex: 'T_{\\text{tp}} = 273.16\\text{ K } (0.01^\\circ\\text{C}), \\quad p_{\\text{tp}} = 611.65\\text{ Pa } (0.006\\text{ atm})',
    description: 'The unique condition of temperature and pressure at which solid, liquid, and vapor phases of water coexist in simultaneous thermodynamic equilibrium. Below p_tp, ice sublimes directly to vapor.',
    variables: [
      { symbol: 'T_{\\text{tp}}', meaning: 'Triple point temperature of water', unit: 'K' },
      { symbol: 'p_{\\text{tp}}', meaning: 'Triple point pressure of water', unit: 'Pa' }
    ],
    validity: [
      'Strictly isolated invariant point in water phase diagram (degree of freedom F = 0 by Gibbs Phase Rule)'
    ],
    whenToUse: 'Use as the fundamental definition of the Kelvin scale and dry ice sublimation.',
    examInsight: 'Dry ice (solid CO₂) has a triple point pressure of 5.11 atm. At 1 atm, liquid CO₂ cannot exist, so solid CO₂ sublimes directly into gas at -78.5 °C without melting!',
    relatedIds: ['m2-gas-thermometer', 'm7-pressure-phase-dependence'],
    dimensions: 'T: [Θ], p: [M L⁻¹ T⁻²]'
  },

  // ── MODULE 08: HEAT TRANSFER ──────────────────────────────────────────────
  {
    id: 'm8-fourier-conduction-law',
    name: "Fourier's Law of Heat Conduction (1D)",
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Conduction',
    type: 'law',
    latex: 'q_x = -k \\frac{dT}{dx}, \\quad \\dot{Q} = -k A \\frac{dT}{dx}',
    description: 'Fundamental differential law of conduction: the heat flux q_x is directly proportional to thermal conductivity k and the negative temperature gradient dT/dx.',
    variables: [
      { symbol: '\\dot{Q}', meaning: 'Heat conduction rate (heat current)', unit: 'W (J/s)' },
      { symbol: 'k', meaning: 'Thermal conductivity of the material', unit: 'W/(m·K)' },
      { symbol: 'A', meaning: 'Cross-sectional area perpendicular to heat flow', unit: 'm²' },
      { symbol: 'dT/dx', meaning: 'Temperature gradient along flow direction', unit: 'K/m' }
    ],
    validity: [
      'One-dimensional heat flow',
      'Isotropic homogeneous medium',
      'Negative sign ensures heat flows from high to low temperature (down the gradient)'
    ],
    whenToUse: 'Fundamental equation for steady and unsteady thermal conduction problems.',
    examInsight: 'Thermal conductivity k has SI units W/(m·K) and dimensions [M L T⁻³ Θ⁻¹]. Metals have high k due to free electrons; insulators have low k.',
    relatedIds: ['m8-steady-slab-conduction', 'm8-thermal-resistance-definition'],
    dimensions: '[M L² T⁻³]',
    isHighYield: true
  },
  {
    id: 'm8-steady-slab-conduction',
    name: 'Steady Heat Conduction Through a Slab',
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Conduction',
    type: 'equation',
    latex: '\\dot{Q} = \\frac{Q}{\\Delta t} = \\frac{k A (T_h - T_c)}{L}',
    description: 'The steady-state rate of heat conduction through a uniform flat slab of thickness L and cross-sectional area A between temperatures T_h and T_c.',
    variables: [
      { symbol: '\\dot{Q}', meaning: 'Rate of heat transfer', unit: 'W' },
      { symbol: 'k', meaning: 'Thermal conductivity', unit: 'W/(m·K)' },
      { symbol: 'A', meaning: 'Surface area of slab', unit: 'm²' },
      { symbol: 'L', meaning: 'Slab thickness', unit: 'm' },
      { symbol: 'T_h - T_c', meaning: 'Temperature difference across slab', unit: 'K or °C' }
    ],
    validity: [
      'Steady-state conditions (temperatures do not vary with time: ∂T/∂t = 0)',
      'No lateral heat loss through the edges (insulated sides)'
    ],
    whenToUse: 'Standard formula for heat loss through walls, windows, or cooling fins.',
    examInsight: 'Example: k = 0.5 W/(m·K), A = 2 m², L = 0.1 m, ΔT = 20 K yields Q_dot = (0.5 × 2 × 20) / 0.1 = 200 W.',
    relatedIds: ['m8-fourier-conduction-law', 'm8-thermal-resistance-definition'],
    dimensions: '[M L² T⁻³]',
    isHighYield: true
  },
  {
    id: 'm8-thermal-resistance-definition',
    name: 'Thermal Resistance Analogy',
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Conduction',
    type: 'core',
    latex: 'R_{\\text{th}} = \\frac{L}{k A} \\implies \\dot{Q} = \\frac{T_h - T_c}{R_{\\text{th}}} = \\frac{\\Delta T}{R_{\\text{th}}}',
    description: 'Defines thermal resistance R_th by analogy to Ohm’s law in electricity: heat current Q_dot corresponds to electric current I, and temperature drop ΔT corresponds to potential difference V.',
    variables: [
      { symbol: 'R_{\\text{th}}', meaning: 'Thermal resistance of the slab', unit: 'K/W or °C/W' },
      { symbol: 'L', meaning: 'Length or thickness along heat flow', unit: 'm' },
      { symbol: 'k', meaning: 'Thermal conductivity', unit: 'W/(m·K)' },
      { symbol: 'A', meaning: 'Cross-sectional area', unit: 'm²' }
    ],
    validity: [
      'Steady 1D heat flow',
      'Uniform cross-sectional area'
    ],
    whenToUse: 'Universal shortcut for solving composite slabs, wall layers, and parallel heat paths.',
    examInsight: 'Ohm’s law analogy: I = ΔV / R_e  ⟷  Q_dot = ΔT / R_th. Thermal resistance R_th has dimensions [M⁻¹ L⁻² T³ Θ].',
    relatedIds: ['m8-series-thermal-resistance', 'm8-parallel-thermal-resistance'],
    dimensions: '[M⁻¹ L⁻² T³ Θ]',
    isHighYield: true
  },
  {
    id: 'm8-series-thermal-resistance',
    name: 'Composite Slabs in Series',
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Conduction',
    type: 'equation',
    latex: 'R_{\\text{total}} = R_1 + R_2 = \\frac{L_1}{k_1 A} + \\frac{L_2}{k_2 A} \\implies \\dot{Q} = \\frac{T_h - T_c}{\\frac{L_1}{k_1 A} + \\frac{L_2}{k_2 A}}',
    description: 'When heat flows sequentially through multiple layers in contact, total thermal resistance is the direct algebraic sum of individual thermal resistances.',
    variables: [
      { symbol: 'R_{\\text{total}}', meaning: 'Total equivalent series thermal resistance', unit: 'K/W' },
      { symbol: 'L_1, L_2', meaning: 'Thicknesses of layers', unit: 'm' },
      { symbol: 'k_1, k_2', meaning: 'Thermal conductivities of layers', unit: 'W/(m·K)' }
    ],
    validity: [
      'Steady state: same heat current Q_dot passes through every layer',
      'Perfect thermal contact at interface (zero contact resistance)'
    ],
    whenToUse: 'Use for double-glazed windows, insulated pipes, or layered furnace walls.',
    examInsight: 'Interface Temperature T_interface is found by equating heat current through layer 1 to layer 2: k₁(T_h - T_int)/L₁ = k₂(T_int - T_c)/L₂.',
    relatedIds: ['m8-thermal-resistance-definition', 'm8-parallel-thermal-resistance'],
    dimensions: '[M⁻¹ L⁻² T³ Θ]',
    isHighYield: true
  },
  {
    id: 'm8-parallel-thermal-resistance',
    name: 'Thermal Paths in Parallel',
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Conduction',
    type: 'equation',
    latex: '\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\implies \\dot{Q}_{\\text{total}} = \\dot{Q}_1 + \\dot{Q}_2 = (T_h - T_c) \\left(\\frac{k_1 A_1}{L} + \\frac{k_2 A_2}{L}\\right)',
    description: 'When heat flows through multiple parallel side-by-side slabs sharing the same temperature difference ΔT, reciprocal resistances add.',
    variables: [
      { symbol: 'R_{\\text{eq}}', meaning: 'Equivalent parallel thermal resistance', unit: 'K/W' },
      { symbol: 'A_1, A_2', meaning: 'Areas of parallel paths', unit: 'm²' },
      { symbol: 'k_1, k_2', meaning: 'Thermal conductivities', unit: 'W/(m·K)' }
    ],
    validity: [
      'Identical hot and cold end temperatures across both paths',
      'Same length L'
    ],
    whenToUse: 'Use when two different material rods or slabs are clamped side-by-side between common thermal reservoirs.',
    examInsight: 'Equivalent conductivity for two equal-length parallel slabs is k_eq = (k₁A₁ + k₂A₂)/(A₁ + A₂).',
    relatedIds: ['m8-series-thermal-resistance', 'm8-thermal-resistance-definition'],
    dimensions: '[M L² T⁻³]'
  },
  {
    id: 'm8-convective-heat-transfer',
    name: "Newton's Convective Heat Transfer Equation",
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Convection',
    type: 'equation',
    latex: '\\dot{Q}_{\\text{conv}} = h_c A (T_{\\text{surf}} - T_{\\text{fluid}})',
    description: 'Quantifies heat transfer between a solid surface and a moving fluid by macroscopic circulation.',
    variables: [
      { symbol: '\\dot{Q}_{\\text{conv}}', meaning: 'Convective heat transfer rate', unit: 'W' },
      { symbol: 'h_c', meaning: 'Convective heat transfer coefficient', unit: 'W/(m²·K)' },
      { symbol: 'A', meaning: 'Exposed surface area', unit: 'm²' },
      { symbol: 'T_{\\text{surf}} - T_{\\text{fluid}}', meaning: 'Temperature difference between surface and fluid', unit: 'K' }
    ],
    validity: [
      'Fluid in bulk motion across the surface',
      'Natural convection (density-driven) or forced convection (pump/fan-driven)'
    ],
    whenToUse: 'Use to calculate heat dissipation from car radiators, computer CPU heatsinks, or human skin to air.',
    examInsight: 'Notice the units of h_c: W/(m²·K), whereas thermal conductivity k is W/(m·K). Convective resistance is R_conv = 1/(h_c A).',
    relatedIds: ['m9-newtons-cooling-law', 'm8-steady-slab-conduction'],
    dimensions: 'h_c: [M T⁻³ Θ⁻¹], Q_dot: [M L² T⁻³]',
    isHighYield: true
  },
  {
    id: 'm8-stefan-boltzmann-blackbody',
    name: "Stefan–Boltzmann Law for Blackbody Radiation",
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Radiation',
    type: 'law',
    latex: 'P_{\\text{emit}} = \\sigma_{\\text{SB}} A T^4',
    description: 'The total radiant power emitted per unit area of an ideal blackbody is strictly proportional to the fourth power of its absolute thermodynamic temperature.',
    variables: [
      { symbol: 'P_{\\text{emit}}', meaning: 'Total emitted radiant power', unit: 'W' },
      { symbol: '\\sigma_{\\text{SB}}', meaning: 'Stefan–Boltzmann constant (5.6704 × 10⁻⁸ W/(m²·K⁴))', unit: 'W/(m²·K⁴)' },
      { symbol: 'A', meaning: 'Radiating surface area', unit: 'm²' },
      { symbol: 'T', meaning: 'Absolute temperature of the body', unit: 'K' }
    ],
    validity: [
      'Ideal blackbody (absorptivity = 1, emissivity = 1)',
      'T MUST be strictly in Kelvin'
    ],
    whenToUse: 'Use to calculate thermal emission from stars (Sun), filaments, or blackbody cavities.',
    examInsight: 'Extreme Fourth-Power Sensitivity: Doubling absolute temperature (T → 2T) increases radiant emission by 2⁴ = SIXTEEN-FOLD (16×)!',
    relatedIds: ['m8-stefan-boltzmann-gray', 'm8-stefan-boltzmann-net'],
    dimensions: '[M L² T⁻³]',
    isHighYield: true
  },
  {
    id: 'm8-stefan-boltzmann-gray',
    name: 'Real Surface Thermal Radiation (Emissivity)',
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Radiation',
    type: 'equation',
    latex: 'P_{\\text{emit}} = \\varepsilon \\sigma_{\\text{SB}} A T^4 \\quad (0 \\le \\varepsilon \\le 1)',
    description: 'Modifies the Stefan–Boltzmann law for real non-blackbody (gray) surfaces by introducing the dimensionless emissivity factor ε.',
    variables: [
      { symbol: '\\varepsilon', meaning: 'Emissivity of the surface (ε = 1 for blackbody, ε = 0 for perfect reflector)', unit: 'dimensionless' },
      { symbol: 'P_{\\text{emit}}', meaning: 'Emitted radiant power', unit: 'W' }
    ],
    validity: [
      'Diffuse gray surface approximation (emissivity independent of wavelength)',
      'Temperature T in Kelvin'
    ],
    whenToUse: 'Use for all real engineering surfaces, polished metals, or planetary bodies.',
    examInsight: "Kirchhoff's Law of Thermal Radiation: At thermal equilibrium, emissivity equals absorptivity: ε = a. Good absorbers are good emitters; a poor absorber (polished mirror) is a poor emitter!",
    relatedIds: ['m8-stefan-boltzmann-blackbody', 'm8-stefan-boltzmann-net'],
    dimensions: '[M L² T⁻³]',
    isHighYield: true
  },
  {
    id: 'm8-stefan-boltzmann-net',
    name: 'Net Radiative Heat Exchange with Surroundings',
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Radiation',
    type: 'equation',
    latex: 'P_{\\text{net}} = \\varepsilon \\sigma_{\\text{SB}} A \\left(T^4 - T_s^4\\right)',
    description: 'The net rate of heat loss by radiation from a body at temperature T surrounded by an isothermal environment at ambient temperature T_s.',
    variables: [
      { symbol: 'P_{\\text{net}}', meaning: 'Net heat loss rate by radiation', unit: 'W' },
      { symbol: 'T', meaning: 'Body surface absolute temperature', unit: 'K' },
      { symbol: 'T_s', meaning: 'Surrounding enclosure absolute temperature', unit: 'K' }
    ],
    validity: [
      'Small body enclosed inside a much larger isothermal surrounding enclosure',
      'Both T and T_s strictly in Kelvin'
    ],
    whenToUse: 'Use for vacuum flasks, satellites in space, or hot objects cooling in an enclosure.',
    examInsight: 'If T = 400 K and T_s = 300 K with A = 1 m², ε = 0.8: P_net = 0.8 × (5.67 × 10⁻⁸) × 1 × (400⁴ - 300⁴) = 4.536 × 10⁻⁸ × (2.56 × 10¹⁰ - 8.1 × 10⁹) = 793.8 W.',
    relatedIds: ['m8-linearized-radiation', 'm8-stefan-boltzmann-gray'],
    dimensions: '[M L² T⁻³]',
    isHighYield: true
  },
  {
    id: 'm8-linearized-radiation',
    name: 'Linearized Radiation (Small Temperature Difference)',
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Radiation',
    type: 'approximation',
    latex: 'T^4 - T_s^4 \\approx 4 T_s^3 (T - T_s) \\implies P_{\\text{net}} \\approx 4 \\varepsilon \\sigma_{\\text{SB}} A T_s^3 (T - T_s)',
    description: 'Demonstrates that for small temperature differences ΔT = T - T_s ≪ T_s, radiation heat exchange becomes strictly linear in ΔT, deriving Newton’s cooling law from radiation.',
    variables: [
      { symbol: 'T - T_s', meaning: 'Excess temperature over surroundings', unit: 'K' },
      { symbol: '4 \\varepsilon \\sigma_{\\text{SB}} A T_s^3', meaning: 'Effective radiative heat transfer coefficient h_r', unit: 'W/K' }
    ],
    validity: [
      'Small temperature excess: |T - T_s| ≪ T_s (typically ΔT < 30 K)'
    ],
    whenToUse: 'Theoretical justification for why hot bodies in air cool according to Newton’s law even when radiation is present.',
    examInsight: 'Algebraic proof: (T⁴ - T_s⁴) = (T - T_s)(T + T_s)(T² + T_s²). When T ≈ T_s, (T + T_s) ≈ 2T_s and (T² + T_s²) ≈ 2T_s², giving 4T_s³(T - T_s)!',
    relatedIds: ['m8-stefan-boltzmann-net', 'm9-newtons-cooling-law'],
    dimensions: '[M L² T⁻³]',
    isHighYield: true
  },
  {
    id: 'm8-wien-displacement-law',
    name: "Wien's Displacement Law",
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Radiation',
    type: 'law',
    latex: '\\lambda_{\\max} T = b = 2.898 \\times 10^{-3}\\text{ m}\\cdot\\text{K} \\implies \\lambda_{\\max} \\propto \\frac{1}{T}',
    description: 'The wavelength λ_max at which a blackbody radiates maximum spectral power is inversely proportional to its absolute temperature T.',
    variables: [
      { symbol: '\\lambda_{\\max}', meaning: 'Peak emission wavelength', unit: 'm' },
      { symbol: 'T', meaning: 'Absolute temperature of blackbody', unit: 'K' },
      { symbol: 'b', meaning: "Wien's displacement constant (2.898 × 10⁻³ m·K)", unit: 'm·K' }
    ],
    validity: [
      'Ideal blackbody spectrum (Planck radiation law peak)'
    ],
    whenToUse: 'Use to determine stellar surface temperatures (e.g. Sun, red giants) from peak emitted color.',
    examInsight: 'As temperature increases, peak emission shifts to SHORTER wavelengths (higher frequencies): red hot (~1000 K) → yellow hot (~6000 K, Sun) → blue-white hot (>10,000 K).',
    relatedIds: ['m8-stefan-boltzmann-blackbody', 'm8-stefan-boltzmann-gray'],
    dimensions: '[L Θ]',
    isHighYield: true
  },
  {
    id: 'm8-solar-constant-sun-temp',
    name: 'Solar Constant & Sun Surface Temperature',
    module: 'Heat Transfer',
    moduleId: 8,
    category: 'Radiation',
    type: 'equation',
    latex: 'S = \\frac{P_{\\text{sun}}}{4\\pi R_{\\text{se}}^2} = \\frac{\\sigma_{\\text{SB}} (4\\pi R_s^2) T_s^4}{4\\pi R_{\\text{se}}^2} = \\sigma_{\\text{SB}} T_s^4 \\left(\\frac{R_s}{R_{\\text{se}}}\\right)^2',
    description: 'Relates the solar irradiance constant received at Earth (S ≈ 1360 W/m²) to the Sun’s surface temperature T_s and solar radius R_s.',
    variables: [
      { symbol: 'S', meaning: 'Solar constant at Earth orbit (1360 W/m²)', unit: 'W/m²' },
      { symbol: 'R_s', meaning: 'Radius of the Sun (7.0 × 10⁸ m)', unit: 'm' },
      { symbol: 'R_{\\text{se}}', meaning: 'Mean Earth-Sun orbital radius (1.5 × 10¹¹ m)', unit: 'm' },
      { symbol: 'T_s', meaning: 'Sun surface temperature (~5800 K)', unit: 'K' }
    ],
    validity: [
      'Sun radiates as an ideal spherical blackbody',
      'Inverse-square law propagation through empty space'
    ],
    whenToUse: 'Use to calculate surface temperature of stars from solar constant measurements.',
    examInsight: 'Substituting S = 1360 W/m², R_s/R_se ≈ (7 × 10⁸)/(1.5 × 10¹¹) yields T_sun ≈ 5780 K (~5800 K).',
    relatedIds: ['m8-stefan-boltzmann-blackbody', 'm8-wien-displacement-law'],
    dimensions: '[M T⁻³]'
  },

  // ── MODULE 09: NEWTON'S LAW OF COOLING ────────────────────────────────────
  {
    id: 'm9-newtons-cooling-law',
    name: "Newton's Law of Cooling (Differential Form)",
    module: "Newton's Law of Cooling",
    moduleId: 9,
    category: 'Cooling Dynamics',
    type: 'law',
    latex: '\\frac{dT}{dt} = -\\lambda (T - T_s) = -\\lambda \\theta',
    description: 'The rate of cooling of a hot body is directly proportional to its temperature excess θ = T - T_s over its ambient surroundings.',
    variables: [
      { symbol: 'dT/dt', meaning: 'Time rate of temperature change', unit: 'K/s or °C/min' },
      { symbol: '\\lambda', meaning: 'Cooling constant of the body', unit: 's⁻¹ or min⁻¹' },
      { symbol: 'T - T_s', meaning: 'Temperature excess above surroundings', unit: 'K or °C' }
    ],
    validity: [
      'Small temperature difference between body and surroundings (ΔT < 30 K)',
      'Heat loss is primarily convective and linearized radiative',
      'Surroundings temperature T_s remains strictly constant',
      'High internal thermal conductivity (uniform body temperature, Biot number Bi ≪ 1)'
    ],
    whenToUse: 'Use to analyze cooling rates of warm liquids, tea cups, or forensics cooling times.',
    examInsight: 'Cooling rate is NOT constant! As the body cools, the temperature excess (T - T_s) decreases, so the cooling rate dT/dt slows down progressively.',
    relatedIds: ['m9-exponential-cooling-solution', 'm9-cooling-constant-formula'],
    dimensions: 'λ: [T⁻¹], dT/dt: [Θ T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm9-exponential-cooling-solution',
    name: 'Exponential Temperature Decay Solution',
    module: "Newton's Law of Cooling",
    moduleId: 9,
    category: 'Cooling Dynamics',
    type: 'equation',
    latex: 'T(t) = T_s + (T_0 - T_s) e^{-\\lambda t}',
    description: 'The integrated exact solution of Newton’s cooling law showing that temperature approaches ambient temperature T_s asymptotically as an exponential decay.',
    variables: [
      { symbol: 'T(t)', meaning: 'Body temperature at elapsed time t', unit: '°C or K' },
      { symbol: 'T_0', meaning: 'Initial body temperature at t = 0', unit: '°C or K' },
      { symbol: 'T_s', meaning: 'Constant surrounding ambient temperature', unit: '°C or K' },
      { symbol: '\\lambda', meaning: 'Cooling constant', unit: 's⁻¹ or min⁻¹' },
      { symbol: 't', meaning: 'Elapsed time', unit: 's or min' }
    ],
    validity: [
      'Constant ambient temperature T_s',
      'Constant heat capacity and constant cooling coefficient'
    ],
    whenToUse: 'Use to predict temperature at any future time t under Newton cooling.',
    examInsight: 'As t → ∞, e^(-λt) → 0, so T(t) → T_s asymptotically. In an ideal model, the cooling curve NEVER crosses the ambient temperature line at any finite time!',
    relatedIds: ['m9-newtons-cooling-law', 'm9-cooling-time-formula'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm9-excess-temperature-form',
    name: 'Excess Temperature Decay Formula',
    module: "Newton's Law of Cooling",
    moduleId: 9,
    category: 'Cooling Dynamics',
    type: 'equation',
    latex: '\\theta(t) = \\theta_0 e^{-\\lambda t} \\quad (\\text{where } \\theta = T - T_s)',
    description: 'Simplified exponential decay written in terms of excess temperature θ = T - T_s. Identical in form to radioactive decay N(t) = N₀ e^(-λt).',
    variables: [
      { symbol: '\\theta(t)', meaning: 'Excess temperature at time t', unit: 'K or °C' },
      { symbol: '\\theta_0', meaning: 'Initial excess temperature (T_0 - T_s)', unit: 'K or °C' }
    ],
    validity: [
      'Same conditions as Newton cooling law'
    ],
    whenToUse: 'Use for ratio calculations: θ(t₂)/θ(t₁) = e^(-λ(t₂ - t₁)).',
    examInsight: 'If excess temperature drops from 40 °C to 20 °C in 5 minutes, it will drop from 20 °C to 10 °C in the NEXT 5 minutes (constant half-life property!).',
    relatedIds: ['m9-exponential-cooling-solution', 'm9-excess-half-life'],
    dimensions: '[Θ]',
    isHighYield: true
  },
  {
    id: 'm9-cooling-constant-formula',
    name: 'Cooling Constant from Two Observations',
    module: "Newton's Law of Cooling",
    moduleId: 9,
    category: 'Cooling Dynamics',
    type: 'equation',
    latex: '\\lambda = \\frac{1}{t_2 - t_1} \\ln \\left(\\frac{T_1 - T_s}{T_2 - T_s}\\right) = \\frac{1}{\\Delta t} \\ln \\left(\\frac{\\theta_1}{\\theta_2}\\right)',
    description: 'Calculates the experimental cooling constant λ from two observed temperature measurements T₁ at t₁ and T₂ at t₂.',
    variables: [
      { symbol: '\\lambda', meaning: 'Cooling constant', unit: 's⁻¹ or min⁻¹' },
      { symbol: 'T_1, T_2', meaning: 'Observed temperatures at times t₁ and t₂', unit: '°C' },
      { symbol: 'T_s', meaning: 'Surrounding temperature', unit: '°C' }
    ],
    validity: [
      't₂ > t₁ and T₁ > T₂ > T_s',
      'Constant ambient temperature T_s throughout interval'
    ],
    whenToUse: 'First step in multi-part cooling exam problems before finding future temperatures.',
    examInsight: 'Always check that the argument inside the natural log is POSITIVE and > 1: (T₁ - T_s)/(T₂ - T_s) > 1, so λ is guaranteed positive.',
    relatedIds: ['m9-cooling-time-formula', 'm9-exponential-cooling-solution'],
    dimensions: '[T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm9-cooling-time-formula',
    name: 'Time Required to Cool to a Target Temperature',
    module: "Newton's Law of Cooling",
    moduleId: 9,
    category: 'Cooling Dynamics',
    type: 'equation',
    latex: 't = \\frac{1}{\\lambda} \\ln \\left(\\frac{T_0 - T_s}{T - T_s}\\right) = \\frac{1}{\\lambda} \\ln \\left(\\frac{\\theta_0}{\\theta}\\right)',
    description: 'Calculates the exact elapsed time required for a body to cool from initial temperature T₀ down to a specified target temperature T.',
    variables: [
      { symbol: 't', meaning: 'Required cooling time', unit: 's or min' },
      { symbol: 'T_0', meaning: 'Initial temperature', unit: '°C' },
      { symbol: 'T', meaning: 'Target temperature (T_s < T < T₀)', unit: '°C' },
      { symbol: 'T_s', meaning: 'Ambient surrounding temperature', unit: '°C' }
    ],
    validity: [
      'Target temperature T must be strictly greater than ambient T_s'
    ],
    whenToUse: 'Use when asked "how long will it take for the body to cool from 80 °C to 60 °C?".',
    examInsight: 'If asked how long to cool all the way TO ambient temperature (T = T_s), the mathematical answer is t = ∞ because of the asymptotic tail!',
    relatedIds: ['m9-cooling-constant-formula', 'm9-exponential-cooling-solution'],
    dimensions: '[T]',
    isHighYield: true
  },
  {
    id: 'm9-cooling-time-constant',
    name: 'Thermal Cooling Time Constant',
    module: "Newton's Law of Cooling",
    moduleId: 9,
    category: 'Cooling Dynamics',
    type: 'core',
    latex: '\\tau_c = \\frac{1}{\\lambda} = \\frac{m c}{h_c A} \\implies \\theta(\\tau_c) = \\frac{\\theta_0}{e} \\approx 0.368 \\, \\theta_0',
    description: 'The characteristic time constant τ_c = 1/λ is the time required for the excess temperature to drop to 1/e (approx 36.8%) of its initial value.',
    variables: [
      { symbol: '\\tau_c', meaning: 'Thermal time constant', unit: 's or min' },
      { symbol: 'm c', meaning: 'Total heat capacity of body', unit: 'J/K' },
      { symbol: 'h_c A', meaning: 'Convective conductance of body', unit: 'W/K' }
    ],
    validity: [
      'Lumped capacitance model (Bi ≪ 1)'
    ],
    whenToUse: 'Use to evaluate thermal response time of temperature sensors and bodies in air.',
    examInsight: 'A body with large heat capacity mc (thick thermal mass) has a LARGE time constant τ_c and cools very slowly. A thin thermocouple has a tiny τ_c and responds instantly.',
    relatedIds: ['m9-excess-half-life', 'm9-newtons-cooling-law'],
    dimensions: '[T]',
    isHighYield: true
  },
  {
    id: 'm9-excess-half-life',
    name: 'Half-Life of Temperature Excess',
    module: "Newton's Law of Cooling",
    moduleId: 9,
    category: 'Cooling Dynamics',
    type: 'equation',
    latex: 't_{\\text{half}} = \\frac{\\ln 2}{\\lambda} = \\frac{0.6931}{\\lambda} = 0.6931 \\, \\tau_c',
    description: 'The time duration required for the excess temperature above ambient to be halved: θ(t + t_half) = 0.5 θ(t).',
    variables: [
      { symbol: 't_{\\text{half}}', meaning: 'Half-life of temperature excess', unit: 's or min' },
      { symbol: '\\lambda', meaning: 'Cooling constant', unit: 's⁻¹ or min⁻¹' }
    ],
    validity: [
      'Applies to EXCESS temperature θ = T - T_s, NOT the Celsius temperature reading itself'
    ],
    whenToUse: 'Rapid shortcut for mental calculations on cooling intervals in exams.',
    examInsight: 'TRAP: It is the temperature EXCESS above surroundings that halves, NOT the absolute temperature! If T_s = 20 °C and T drops from 80 °C (θ = 60 °C) to 50 °C (θ = 30 °C) in 10 min, t_half = 10 min.',
    relatedIds: ['m9-cooling-time-constant', 'm9-excess-temperature-form'],
    dimensions: '[T]',
    isHighYield: true
  },
  {
    id: 'm9-approximate-cooling-formula',
    name: 'Approximate Average Cooling Formula',
    module: "Newton's Law of Cooling",
    moduleId: 9,
    category: 'Approximations',
    type: 'approximation',
    latex: '\\frac{T_1 - T_2}{\\Delta t} = K \\left(\\frac{T_1 + T_2}{2} - T_s\\right)',
    description: 'Practical approximation used to solve finite-interval cooling problems by replacing the instantaneous derivative with the average rate over the interval.',
    variables: [
      { symbol: 'T_1 - T_2', meaning: 'Temperature drop from T₁ to T₂', unit: '°C' },
      { symbol: '\\Delta t', meaning: 'Time taken for the drop', unit: 'min' },
      { symbol: '(T_1 + T_2)/2', meaning: 'Average temperature over the interval', unit: '°C' },
      { symbol: 'T_s', meaning: 'Surrounding temperature', unit: '°C' }
    ],
    validity: [
      'Small temperature drop (T₁ - T₂ ≪ T₁)',
      'Most standard textbook problems use this approximate formula for quick two-step solutions'
    ],
    whenToUse: 'Standard method taught in NCERT for questions like "A body cools from 80 °C to 70 °C in 5 min, find time to cool from 70 °C to 60 °C".',
    examInsight: 'Step 1: (80 - 70)/5 = K(75 - T_s) → find K. Step 2: (70 - 60)/t₂ = K(65 - T_s) → find t₂. Notice that t₂ > 5 min because the average temperature difference (65 - T_s) is smaller!',
    relatedIds: ['m9-newtons-cooling-law', 'm9-cooling-time-formula'],
    dimensions: '[Θ T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm9-convective-cooling-constant',
    name: 'Convective Origins of Cooling Constant',
    module: "Newton's Law of Cooling",
    moduleId: 9,
    category: 'Physics Origins',
    type: 'core',
    latex: '\\lambda = \\frac{h_c A}{m c} = \\frac{h_c A}{\\rho V c}',
    description: 'Derives the cooling constant λ from heat transfer physics: equating heat loss dQ/dt = h_c A(T - T_s) to internal energy drop -m c dT/dt.',
    variables: [
      { symbol: '\\lambda', meaning: 'Newton cooling constant', unit: 's⁻¹' },
      { symbol: 'h_c', meaning: 'Convective heat transfer coefficient', unit: 'W/(m²·K)' },
      { symbol: 'A', meaning: 'Surface area of cooling body', unit: 'm²' },
      { symbol: 'm', meaning: 'Mass of the body', unit: 'kg' },
      { symbol: 'c', meaning: 'Specific heat capacity', unit: 'J/(kg·K)' },
      { symbol: 'A/V', meaning: 'Surface-to-volume ratio', unit: 'm⁻¹' }
    ],
    validity: [
      'Convection-dominated cooling',
      'Negligible internal temperature gradient'
    ],
    whenToUse: 'Use to understand how shape, size, and material affect cooling speed.',
    examInsight: 'Scaling Rule: For spheres of radius r, A/V = (4πr²)/((4/3)πr³) = 3/r. Therefore, λ ∝ 1/r! Smaller objects have larger surface-to-volume ratios and cool much faster than large objects.',
    relatedIds: ['m8-convective-heat-transfer', 'm9-cooling-time-constant'],
    dimensions: '[T⁻¹]',
    isHighYield: true
  }
];

export const FORMULA_VAULT_CARDS = FORMULA_VAULT_ENTRIES;

// ── 8 SPECIALIZED REFERENCE TABLES ──────────────────────────────────────────

export const TEMP_SCALES_TABLE: TemperatureScaleItem[] = [
  {
    scale: 'Kelvin (SI Base)',
    symbol: 'K',
    absoluteZero: '0 K',
    icePoint: '273.15 K',
    steamPoint: '373.15 K',
    intervalSize: '1.0 K (Same as 1 °C)',
    conversionFormula: 'T(K) = t_C + 273.15'
  },
  {
    scale: 'Celsius (Centigrade)',
    symbol: '°C',
    absoluteZero: '-273.15 °C',
    icePoint: '0 °C',
    steamPoint: '100 °C',
    intervalSize: '1.0 °C (100 divisions)',
    conversionFormula: 't_C = T - 273.15 = 5/9 (t_F - 32)'
  },
  {
    scale: 'Fahrenheit',
    symbol: '°F',
    absoluteZero: '-459.67 °F',
    icePoint: '32 °F',
    steamPoint: '212 °F',
    intervalSize: '0.556 °C (180 divisions)',
    conversionFormula: 't_F = 9/5 t_C + 32'
  },
  {
    scale: 'Rankine (Absolute °F)',
    symbol: '°R',
    absoluteZero: '0 °R',
    icePoint: '491.67 °R',
    steamPoint: '671.67 °R',
    intervalSize: '1.0 °F',
    conversionFormula: 'T(°R) = t_F + 459.67 = 9/5 T(K)'
  },
  {
    scale: 'General Calibrated Scale',
    symbol: '°X',
    absoluteZero: 'X_abs',
    icePoint: 'X_0 (Lower Fixed Point)',
    steamPoint: 'X_100 (Upper Fixed Point)',
    intervalSize: '(X_100 - X_0)/100',
    conversionFormula: '(X - X_0)/(X_100 - X_0) = t_C / 100'
  }
];

export const IDEAL_GAS_TABLE: IdealGasTableItem[] = [
  {
    gasLawOrProcess: 'Ideal Gas Equation (Molar)',
    formula: 'pV = n R T',
    constantQuantity: 'None (State Function)',
    variables: 'p, V, n, T',
    limitingCondition: 'Low pressure (p → 0), High temperature (T ≫ T_cond)',
    examTakeaway: 'Pressure p must be absolute (not gauge); T must be in Kelvin.'
  },
  {
    gasLawOrProcess: 'Boyle’s Law (Isothermal)',
    formula: 'p_1 V_1 = p_2 V_2',
    constantQuantity: 'T = const, n = const',
    variables: 'p, V',
    limitingCondition: 'Isothermal quasi-static process',
    examTakeaway: 'Hyperbolic p-V curve; higher temperature shifts curve outward.'
  },
  {
    gasLawOrProcess: 'Charles’s Law (Isobaric)',
    formula: 'V_1 / T_1 = V_2 / T_2',
    constantQuantity: 'p = const, n = const',
    variables: 'V, T',
    limitingCondition: 'Constant pressure piston',
    examTakeaway: 'Volume is directly proportional to absolute Kelvin temperature.'
  },
  {
    gasLawOrProcess: 'Gay-Lussac’s Law (Isochoric)',
    formula: 'p_1 / T_1 = p_2 / T_2',
    constantQuantity: 'V = const, n = const',
    variables: 'p, T',
    limitingCondition: 'Rigid closed tank',
    examTakeaway: 'Pressure doubles when Kelvin temperature doubles (e.g. 300 K to 600 K).'
  },
  {
    gasLawOrProcess: 'Combined Gas Law',
    formula: '(p_1 V_1) / T_1 = (p_2 V_2) / T_2',
    constantQuantity: 'n = const (Closed system)',
    variables: 'p, V, T',
    limitingCondition: 'No gas leaks or chemical reactions',
    examTakeaway: 'Can accommodate simultaneous changes in p, V, and T.'
  },
  {
    gasLawOrProcess: 'Gas Density Equation',
    formula: 'ρ = (p M_molar) / (R T)',
    constantQuantity: 'M_molar = const',
    variables: 'ρ, p, T',
    limitingCondition: 'Ideal gas behavior',
    examTakeaway: 'Density is inversely proportional to temperature: hot air is less dense.'
  }
];

export const EXPANSION_TABLE: ThermalExpansionTableItem[] = [
  {
    expansionType: 'Linear Expansion',
    symbol: 'α',
    formula: 'ΔL = α L_0 ΔT',
    isotropicRelation: 'α = β/2 = γ/3',
    siUnit: 'K⁻¹ or °C⁻¹',
    physicalSignificance: 'Fractional change in length per Kelvin temperature increase.'
  },
  {
    expansionType: 'Area (Superficial) Expansion',
    symbol: 'β',
    formula: 'ΔA = β A_0 ΔT',
    isotropicRelation: 'β ≈ 2α',
    siUnit: 'K⁻¹ or °C⁻¹',
    physicalSignificance: 'Fractional change in planar surface area; holes expand at same rate.'
  },
  {
    expansionType: 'Volume (Cubical) Expansion',
    symbol: 'γ',
    formula: 'ΔV = γ V_0 ΔT',
    isotropicRelation: 'γ ≈ 3α',
    siUnit: 'K⁻¹ or °C⁻¹',
    physicalSignificance: 'Fractional increase in volume; liquids only possess γ.'
  },
  {
    expansionType: 'Density Variation',
    symbol: 'dρ/dT',
    formula: 'ρ ≈ ρ_0 (1 - γ ΔT)',
    isotropicRelation: 'γ ≈ 3α',
    siUnit: 'kg/(m³·K)',
    physicalSignificance: 'Mass is conserved so density drops as volume increases.'
  },
  {
    expansionType: 'Apparent Liquid Expansion',
    symbol: 'γ_app',
    formula: 'γ_app = γ_liquid - γ_vessel',
    isotropicRelation: 'γ_vessel = 3α_vessel',
    siUnit: 'K⁻¹',
    physicalSignificance: 'Governs liquid overflow from an expanding glass/metal container.'
  },
  {
    expansionType: 'Thermal Stress in Clamped Rod',
    symbol: 'σ_th',
    formula: 'σ_th = -Y α ΔT',
    isotropicRelation: 'F = A Y α ΔT',
    siUnit: 'Pa (N/m²)',
    physicalSignificance: 'Compressive stress independent of rod length and area.'
  }
];

export const HEAT_CAPACITY_TABLE: HeatCapacityTableItem[] = [
  {
    quantity: 'Sensible Heat',
    symbol: 'Q',
    definingFormula: 'Q = m c ΔT',
    siUnit: 'J (Joules)',
    dimensions: '[M L² T⁻²]',
    physicalMeaning: 'Thermal energy transferred producing temperature change without phase change.'
  },
  {
    quantity: 'Specific Heat Capacity',
    symbol: 'c',
    definingFormula: 'c = Q / (m ΔT)',
    siUnit: 'J/(kg·K)',
    dimensions: '[L² T⁻² Θ⁻¹]',
    physicalMeaning: 'Heat needed per unit mass (1 kg) for 1 K rise; water c ≈ 4186 J/(kg·K).'
  },
  {
    quantity: 'Total Heat Capacity',
    symbol: 'C',
    definingFormula: 'C = Q / ΔT = m c',
    siUnit: 'J/K',
    dimensions: '[M L² T⁻² Θ⁻¹]',
    physicalMeaning: 'Extensive property: thermal capacity of an entire physical body or vessel.'
  },
  {
    quantity: 'Molar Heat Capacity',
    symbol: 'C_m',
    definingFormula: 'C_m = Q / (n ΔT) = M c',
    siUnit: 'J/(mol·K)',
    dimensions: '[M L² T⁻² N⁻¹ Θ⁻¹]',
    physicalMeaning: 'Heat needed per mole for 1 K rise; for solids C_m ≈ 3R (Dulong-Petit).'
  },
  {
    quantity: 'Constant Pressure Molar Capacity',
    symbol: 'C_p',
    definingFormula: 'C_p = C_v + R',
    siUnit: 'J/(mol·K)',
    dimensions: '[M L² T⁻² N⁻¹ Θ⁻¹]',
    physicalMeaning: 'Includes energy for internal heating plus external boundary work pΔV.'
  },
  {
    quantity: 'Constant Volume Molar Capacity',
    symbol: 'C_v',
    definingFormula: 'C_v = dU / dT',
    siUnit: 'J/(mol·K)',
    dimensions: '[M L² T⁻² N⁻¹ Θ⁻¹]',
    physicalMeaning: 'All heat goes into internal energy because zero boundary work is done.'
  }
];

export const CALORIMETRY_TABLE: CalorimetryTableItem[] = [
  {
    principleOrSetup: 'Isolated Heat Conservation',
    governingFormula: 'Σ Q_i = 0  ⟺  Q_gained = |Q_lost|',
    assumptions: 'Adiabatic boundaries, no chemical reactions or work done',
    primaryVariables: 'm_i, c_i, T_i, T_f',
    iiserKeyInsight: 'Fundamental basis: First law of thermodynamics for thermally isolated systems.'
  },
  {
    principleOrSetup: 'Two-Body Equilibrium Mixture',
    governingFormula: 'T_f = (m_1 c_1 T_1 + m_2 c_2 T_2) / (m_1 c_1 + m_2 c_2)',
    assumptions: 'No phase change, constant specific heats',
    primaryVariables: 'm₁, m₂, c₁, c₂, T₁, T₂',
    iiserKeyInsight: 'T_f is a thermal-mass-weighted average, NOT the simple arithmetic average.'
  },
  {
    principleOrSetup: 'Same Substance Mixing',
    governingFormula: 'T_f = (m_1 T_1 + m_2 T_2) / (m_1 + m_2)',
    assumptions: 'Same liquid (e.g. water), c cancels',
    primaryVariables: 'm₁, m₂, T₁, T₂',
    iiserKeyInsight: 'Equal masses give the exact midpoint temperature: T_f = (T₁ + T₂)/2.'
  },
  {
    principleOrSetup: 'Calorimeter Water Equivalent',
    governingFormula: 'W = (m_cal c_cal) / c_water',
    assumptions: 'Vessel in thermal equilibrium with liquid inside',
    primaryVariables: 'm_cal, c_cal, c_water',
    iiserKeyInsight: 'Water equivalent W has units of MASS (kg), NOT heat capacity.'
  },
  {
    principleOrSetup: 'Mixture with Phase Change',
    governingFormula: 'Σ Q_sensible + Σ Q_latent = 0',
    assumptions: 'Phase transitions occur at 0 °C (fusion) or 100 °C (boiling)',
    primaryVariables: 'm_ice, L_f, m_water, c_water',
    iiserKeyInsight: 'If water heat is insufficient to melt all ice, T_f is strictly pinned at 0 °C!'
  }
];

export const CHANGE_OF_STATE_TABLE: ChangeOfStateTableItem[] = [
  {
    transition: 'Melting (Fusion)',
    latentHeatSymbol: 'L_f',
    formula: 'Q = +m L_f',
    heatSign: 'Positive (Endothermic - absorbs heat)',
    temperatureCondition: 'T = T_melting (0 °C for ice at 1 atm)',
    physicalSignificance: 'Breaks rigid crystal lattice bonds without raising kinetic energy.'
  },
  {
    transition: 'Freezing (Solidification)',
    latentHeatSymbol: 'L_f',
    formula: 'Q = -m L_f',
    heatSign: 'Negative (Exothermic - releases heat)',
    temperatureCondition: 'T = T_freezing (0 °C for water at 1 atm)',
    physicalSignificance: 'Molecules lock into crystal lattice, surrendering potential energy.'
  },
  {
    transition: 'Boiling (Vaporization)',
    latentHeatSymbol: 'L_v',
    formula: 'Q = +m L_v',
    heatSign: 'Positive (Endothermic - absorbs heat)',
    temperatureCondition: 'T = T_boiling (100 °C for water at 1 atm)',
    physicalSignificance: 'Completely separates molecules against cohesive forces (540 cal/g).'
  },
  {
    transition: 'Condensation',
    latentHeatSymbol: 'L_v',
    formula: 'Q = -m L_v',
    heatSign: 'Negative (Exothermic - releases heat)',
    temperatureCondition: 'T = T_condensation (100 °C for water)',
    physicalSignificance: 'Steam releases 2.26 × 10⁶ J/kg upon condensing, causing severe burns.'
  },
  {
    transition: 'Sublimation',
    latentHeatSymbol: 'L_s',
    formula: 'Q = +m L_s (L_s = L_f + L_v)',
    heatSign: 'Positive (Solid directly to vapor)',
    temperatureCondition: 'Pressure below triple point pressure p_tp',
    physicalSignificance: 'Occurs in dry ice (solid CO₂) at 1 atm and ice in deep freeze.'
  }
];

export const HEAT_TRANSFER_TABLE: HeatTransferTableItem[] = [
  {
    mechanism: 'Conduction',
    governingLaw: "Fourier's Law",
    rateFormula: 'Q_dot = (k A ΔT) / L',
    transportMedium: 'Stationary solids, liquids, gases (microscopic molecular collisions)',
    resistanceOrCoeff: 'Thermal Resistance R_th = L / (k A) [K/W]',
    keyExamTrap: 'Thermal conductivity k is in W/(m·K); thicker slabs have GREATER resistance.'
  },
  {
    mechanism: 'Convection',
    governingLaw: "Newton's Cooling Law",
    rateFormula: 'Q_dot = h_c A (T_surf - T_fluid)',
    transportMedium: 'Moving fluids (liquids & gases with bulk circulation)',
    resistanceOrCoeff: 'Convective Resistance R_conv = 1 / (h_c A) [K/W]',
    keyExamTrap: 'Convective coefficient h_c is in W/(m²·K); cannot occur in a vacuum.'
  },
  {
    mechanism: 'Radiation',
    governingLaw: 'Stefan–Boltzmann Law',
    rateFormula: 'P_net = ε σ_SB A (T⁴ - T_s⁴)',
    transportMedium: 'Electromagnetic waves (propagates freely through VACUUM)',
    resistanceOrCoeff: 'Emissivity ε (0 ≤ ε ≤ 1), σ_SB = 5.67 × 10⁻⁸ W/(m²·K⁴)',
    keyExamTrap: 'Temperatures MUST be strictly in KELVIN; radiant emission scales with T⁴!'
  },
  {
    mechanism: 'Wien Peak Radiation',
    governingLaw: "Wien's Displacement Law",
    rateFormula: 'λ_max T = b = 2.898 × 10⁻³ m·K',
    transportMedium: 'Blackbody radiation spectral peak',
    resistanceOrCoeff: 'b = 2.898 × 10⁻³ m·K',
    keyExamTrap: 'Hotter objects radiate at SHORTER wavelengths (higher frequencies).'
  }
];

export const NEWTON_COOLING_TABLE: NewtonCoolingTableItem[] = [
  {
    propertyOrAspect: 'Differential Rate Law',
    symbol: 'dT/dt',
    formula: 'dT/dt = -λ (T - T_s)',
    siUnit: 'K/s or °C/min',
    validityCondition: 'Small temperature excess (T - T_s < 30 K), constant ambient T_s',
    iiserExamTrap: 'Cooling rate is NOT constant; it slows down as temperature approaches ambient.'
  },
  {
    propertyOrAspect: 'Integrated Temperature',
    symbol: 'T(t)',
    formula: 'T(t) = T_s + (T_0 - T_s) e^(-λ t)',
    siUnit: '°C or K',
    validityCondition: 'Exponential decay toward ambient asymptote',
    iiserExamTrap: 'The curve NEVER crosses the ambient line at any finite time t.'
  },
  {
    propertyOrAspect: 'Excess Temperature',
    symbol: 'θ(t)',
    formula: 'θ(t) = θ_0 e^(-λ t)',
    siUnit: '°C or K',
    validityCondition: 'θ = T - T_s (excess above ambient)',
    iiserExamTrap: 'Only excess θ decays exponentially, not the raw Celsius reading.'
  },
  {
    propertyOrAspect: 'Cooling Time Constant',
    symbol: 'τ_c',
    formula: 'τ_c = 1 / λ = (m c) / (h_c A)',
    siUnit: 's or min',
    validityCondition: 'Time for excess θ to drop to 1/e (36.8%) of initial value',
    iiserExamTrap: 'Large thermal mass mc gives large time constant and slower cooling.'
  },
  {
    propertyOrAspect: 'Excess Half-Life',
    symbol: 't_half',
    formula: 't_half = ln(2) / λ ≈ 0.693 / λ',
    siUnit: 's or min',
    validityCondition: 'Time for excess temperature (T - T_s) to halve',
    iiserExamTrap: 'It is the EXCESS temperature that halves, NOT the absolute temperature!'
  },
  {
    propertyOrAspect: 'Approximate Average Form',
    symbol: 'ΔT/Δt',
    formula: '(T_1 - T_2)/Δt = K [ (T_1 + T_2)/2 - T_s ]',
    siUnit: '°C/min',
    validityCondition: 'Small temperature drop T₁ - T₂',
    iiserExamTrap: 'Standard textbook shortcut for two-step cooling problems.'
  }
];

// ── 20 HIGH-YIELD IISER EXAM WARNINGS ───────────────────────────────────────

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    title: 'Heat vs Temperature Distinction',
    trap: 'Assuming heat is a substance contained in an object, so a body at 50 °C has "more heat" than one at 20 °C.',
    correctConcept: 'Temperature is a state function measuring average kinetic energy per particle. Heat is energy in transit across a boundary driven by a temperature difference.',
    formula: 'T \\; [\\text{K}] \\; (\\text{State Variable}) \\quad \\text{vs} \\quad Q \\; [\\text{J}] \\; (\\text{Boundary Energy Transfer})',
    highYieldTag: 'Concept Distinction'
  },
  {
    id: 'trap-02',
    title: 'Temperature Interval vs Absolute Value',
    trap: 'Adding 273.15 when converting a temperature difference (e.g. writing ΔT = 10 °C = 283.15 K).',
    correctConcept: 'Because 1 K has the exact same magnitude as 1 °C, temperature intervals are numerically identical: ΔT(K) = Δt_C(°C). A rise of 10 °C is a rise of 10 K!',
    formula: '\\Delta T(\\text{K}) = \\Delta t_C(^\\circ\\text{C}) = \\frac{5}{9} \\Delta t_F(^\\circ\\text{F})',
    highYieldTag: 'Unit Conversion'
  },
  {
    id: 'trap-03',
    title: 'Gas Laws Require Absolute Kelvin Temperature',
    trap: 'Plugging Celsius temperatures into pV = nRT or Charles’s law V₁/T₁ = V₂/T₂.',
    correctConcept: 'All gas laws and thermodynamic state equations strictly require absolute temperature in Kelvin. Using Celsius results in catastrophic calculation errors.',
    formula: 'p V = n R T, \\quad T(\\text{K}) = t_C(^\\circ\\text{C}) + 273.15',
    highYieldTag: 'Calculation Rule'
  },
  {
    id: 'trap-04',
    title: 'Radiation Fourth-Power Uses Kelvin',
    trap: 'Plugging Celsius temperatures into the Stefan–Boltzmann law P = εσA(T⁴ - T_s⁴).',
    correctConcept: 'Radiant emission depends on the fourth power of absolute temperature: (t_C + 273.15)⁴. Computing (80⁴ - 20⁴) instead of (353.15⁴ - 293.15⁴) is completely incorrect.',
    formula: 'P_{\\text{net}} = \\varepsilon \\sigma_{\\text{SB}} A \\left(T^4 - T_s^4\\right) \\quad [T, T_s \\text{ strictly in K}]',
    highYieldTag: 'Radiation Pitfall'
  },
  {
    id: 'trap-05',
    title: 'Holes in Expanding Materials Expand',
    trap: 'Thinking that when a metal ring or plate with a hole is heated, the metal expands inward and the hole shrinks.',
    correctConcept: 'Thermal expansion is photographic magnification: every linear dimension expands. A hole expands at the exact same rate as if it were filled with solid metal!',
    formula: '\\Delta A_{\\text{hole}} = \\beta A_{\\text{hole}} \\Delta T = 2 \\alpha A_{\\text{hole}} \\Delta T',
    highYieldTag: 'Thermal Expansion'
  },
  {
    id: 'trap-06',
    title: 'Isotropic Relations Are Approximations',
    trap: 'Assuming β = 2α and γ = 3α are exact mathematical identities for arbitrarily large temperature changes.',
    correctConcept: 'These relations are first-order binomial approximations valid only when αΔT ≪ 1. Higher-order terms α²ΔT² and α³ΔT³ are neglected.',
    formula: '\\beta \\approx 2 \\alpha, \\quad \\gamma \\approx 3 \\alpha \\quad (\\text{valid for } \\alpha \\Delta T \\ll 1)',
    highYieldTag: 'Approximation Limit'
  },
  {
    id: 'trap-07',
    title: 'Thermal Stress is Independent of Length and Area',
    trap: 'Believing that longer or thicker clamped rods experience higher thermal stress.',
    correctConcept: 'Thermal stress σ = Y α ΔT is completely independent of both length L₀ and cross-sectional area A! Only the resulting force F = A Y α ΔT depends on area.',
    formula: '\\sigma_{\\text{thermal}} = Y \\alpha \\Delta T, \\quad F_{\\text{thermal}} = A Y \\alpha \\Delta T',
    highYieldTag: 'Clamped Rod'
  },
  {
    id: 'trap-08',
    title: 'Specific Heat vs Total Heat Capacity Units',
    trap: 'Confusing specific heat c [J/(kg·K)] with total heat capacity C [J/K].',
    correctConcept: 'Specific heat c is an intensive material property per unit mass. Total heat capacity C = mc is an extensive property that scales with the mass of the object.',
    formula: 'c = \\frac{Q}{m \\Delta T} \\; [\\text{J/(kg}\\cdot\\text{K)}], \\quad C = m c = \\frac{Q}{\\Delta T} \\; [\\text{J/K}]',
    highYieldTag: 'Dimensional Trap'
  },
  {
    id: 'trap-09',
    title: 'Q = mcΔT Fails at Phase Transitions',
    trap: 'Using Q = mcΔT during melting or boiling where ΔT = 0.',
    correctConcept: 'During a phase transition, temperature is strictly constant (ΔT = 0). Energy absorbed breaks intermolecular bonds: Q_latent = mL. Specific heat c is effectively infinite.',
    formula: 'Q_{\\text{latent}} = m L \\quad (\\Delta T = 0)',
    highYieldTag: 'Phase Change'
  },
  {
    id: 'trap-10',
    title: 'Ice Specific Heat is Half of Liquid Water',
    trap: 'Using c = 4200 J/(kg·K) for ice or steam.',
    correctConcept: 'Liquid water has c ≈ 4186 J/(kg·K), but solid ice has c_ice ≈ 2100 J/(kg·K) and steam has c_steam ≈ 2000 J/(kg·K) — approximately half of liquid water!',
    formula: 'c_{\\text{water}} \\approx 4200\\text{ J/(kg}\\cdot\\text{K)}, \\quad c_{\\text{ice}} \\approx 2100\\text{ J/(kg}\\cdot\\text{K)}',
    highYieldTag: 'Constant Values'
  },
  {
    id: 'trap-11',
    title: 'Latent Heat of Vaporization is 7× Fusion',
    trap: 'Assuming melting ice and boiling water require similar amounts of latent heat.',
    correctConcept: 'Vaporization requires completely separating molecules against attractive bonds: L_v = 540 cal/g (2.26 × 10⁶ J/kg), nearly 7 times larger than fusion L_f = 80 cal/g (3.33 × 10⁵ J/kg).',
    formula: 'L_v = 540\\text{ cal/g} \\approx 6.75 \\times L_f \\; (80\\text{ cal/g})',
    highYieldTag: 'Latent Heat'
  },
  {
    id: 'trap-12',
    title: 'Ice Does Not Always Completely Melt in Calorimetry',
    trap: 'Blindly calculating equilibrium temperature T_f using sensible heat formulas when ice is added to water.',
    correctConcept: 'Always check if water can surrender enough heat to melt all ice. If Q_available < m_ice L_f, only part of the ice melts and the final temperature is strictly 0 °C!',
    formula: 'Q_{\\text{available}} = m_w c_w T_w < m_{\\text{ice}} L_f \\implies T_f = 0^\\circ\\text{C}',
    highYieldTag: 'Calorimetry Pinning'
  },
  {
    id: 'trap-13',
    title: 'Water Equivalent Has Units of Mass',
    trap: 'Treating water equivalent W as a heat capacity in J/K or an energy in Joules.',
    correctConcept: 'Water equivalent W = (m_cal c_cal)/c_water represents the mass of water having the same heat capacity as the calorimeter. Its SI unit is kilograms (kg).',
    formula: 'W = \\frac{C_{\\text{cal}}}{c_{\\text{water}}} \\; [\\text{kg}], \\quad m_{\\text{eff}} = m_{\\text{water}} + W',
    highYieldTag: 'Water Equivalent'
  },
  {
    id: 'trap-14',
    title: 'Thermal Resistance Analogy in Series and Parallel',
    trap: 'Adding thermal conductivities directly when two slabs are joined in series.',
    correctConcept: 'Like electrical resistors, thermal resistances add in series: R_total = R₁ + R₂ = L₁/(k₁A) + L₂/(k₂A). Conductivities do NOT add directly!',
    formula: 'R_{\\text{total}} = \\frac{L_1}{k_1 A} + \\frac{L_2}{k_2 A}, \\quad \\dot{Q} = \\frac{\\Delta T}{R_{\\text{total}}}',
    highYieldTag: 'Heat Conduction'
  },
  {
    id: 'trap-15',
    title: 'Thermal Conductivity vs Convective Coefficient Units',
    trap: 'Mixing up thermal conductivity k with convective heat transfer coefficient h_c.',
    correctConcept: 'Conductivity k has units W/(m·K) and dimensions [M L T⁻³ Θ⁻¹]. Convective coefficient h_c has units W/(m²·K) and dimensions [M T⁻³ Θ⁻¹].',
    formula: '[k] = \\text{W/(m}\\cdot\\text{K)}, \\quad [h_c] = \\text{W/(m}^2\\cdot\\text{K)}',
    highYieldTag: 'Dimensional Check'
  },
  {
    id: 'trap-16',
    title: 'Newton Cooling Excess Halving vs Absolute Halving',
    trap: 'Assuming that after one half-life t_half, the Celsius reading of the body halves.',
    correctConcept: 'Only the EXCESS temperature above ambient θ = T - T_s halves! If T_s = 20 °C and T drops from 80 °C (θ = 60 °C) to 50 °C (θ = 30 °C), the next half-life brings it to 35 °C (θ = 15 °C).',
    formula: '\\theta(t + t_{\\text{half}}) = \\frac{1}{2} \\theta(t) \\iff T(t + t_{\\text{half}}) - T_s = \\frac{T(t) - T_s}{2}',
    highYieldTag: 'Newton Cooling'
  },
  {
    id: 'trap-17',
    title: 'Newton Cooling Curve Never Crosses Ambient',
    trap: 'Drawing an exponential cooling curve that reaches or drops below surrounding temperature in finite time.',
    correctConcept: 'The ideal exponential decay T(t) = T_s + θ₀ e^(-λt) approaches T_s asymptotically. It reaches T_s only at t = ∞ and never overshoots.',
    formula: '\\lim_{t \\to \\infty} T(t) = T_s',
    highYieldTag: 'Cooling Asymptote'
  },
  {
    id: 'trap-18',
    title: 'Anomalous Expansion of Water from 0 °C to 4 °C',
    trap: 'Assuming water always expands when heated.',
    correctConcept: 'Between 0 °C and 4 °C, water contracts upon heating (γ < 0). It reaches maximum density (1000 kg/m³) at 3.98 °C (~4 °C). Above 4 °C, it expands normally.',
    formula: '0^\\circ\\text{C} \\le t \\le 4^\\circ\\text{C}: \\quad \\frac{dV}{dT} < 0, \\; \\frac{d\\rho}{dT} > 0',
    highYieldTag: 'Water Anomaly'
  },
  {
    id: 'trap-19',
    title: 'Boiling Point Depends on Pressure',
    trap: 'Claiming water always boils at 100 °C regardless of altitude or pressure.',
    correctConcept: 'Boiling occurs when vapor pressure equals external atmospheric pressure. In a pressure cooker (p ~ 2 atm), boiling point rises to ~120 °C. On Mt. Everest (p ~ 0.33 atm), it drops to ~71 °C.',
    formula: 'p_{\\text{ext}} \\uparrow \\implies T_{\\text{boiling}} \\uparrow \\quad (\\text{Clausius-Clapeyron})',
    highYieldTag: 'Boiling Point'
  },
  {
    id: 'trap-20',
    title: 'Apparent Expansion of Liquid in Expanding Container',
    trap: 'Neglecting the expansion of the glass or metal flask when measuring liquid expansion.',
    correctConcept: 'The observed overflow depends on apparent expansion: γ_app = γ_real - γ_vessel = γ_liquid - 3α_vessel. If vessel expands more than liquid, liquid level drops!',
    formula: '\\gamma_{\\text{apparent}} = \\gamma_{\\text{liquid}} - 3 \\alpha_{\\text{vessel}}',
    highYieldTag: 'Liquid Expansion'
  }
];

// ── 21 SCIENTIFIC NUMERICAL VALIDATION TESTS (Tests A through U) ────────────

export const VERIFIED_TEST_CASES: TestCase[] = [
  {
    id: 'test-a',
    name: 'Test A — Celsius to Kelvin Scale Conversion',
    category: 'Thermometry',
    inputs: { 'Celsius Temperature t_C': '27.0 °C' },
    expectedFormula: 'T = t_C + 273.15',
    expectedResult: 'T = 300.15 K',
    scientificCheck: 'Exact SI scale offset verification'
  },
  {
    id: 'test-b',
    name: 'Test B — Celsius to Fahrenheit Clinical Body Temperature',
    category: 'Thermometry',
    inputs: { 'Celsius Body Temperature t_C': '37.0 °C' },
    expectedFormula: 't_F = (9/5) t_C + 32',
    expectedResult: 't_F = 98.6 °F',
    scientificCheck: 'Standard human body temperature scale conversion'
  },
  {
    id: 'test-c',
    name: 'Test C — Fahrenheit to Celsius Scale Coincidence',
    category: 'Thermometry',
    inputs: { 'Fahrenheit Temperature t_F': '-40.0 °F' },
    expectedFormula: 't_C = (5/9)(t_F - 32)',
    expectedResult: 't_C = -40.0 °C (Coincidence intersection)',
    scientificCheck: 'Unique algebraic intersection of Celsius and Fahrenheit scales'
  },
  {
    id: 'test-d',
    name: 'Test D — Ideal Gas Pressure from Equation of State',
    category: 'Ideal Gas',
    inputs: { 'Amount n': '2.0 mol', 'Temperature T': '300.0 K', 'Volume V': '0.050 m³', 'Gas Constant R': '8.31446 J/(mol·K)' },
    expectedFormula: 'p = (n R T) / V',
    expectedResult: 'p = 99,773.55 Pa (approx 99.8 kPa ≈ 1 atm)',
    scientificCheck: 'Exact molar ideal gas law evaluation'
  },
  {
    id: 'test-e',
    name: 'Test E — Constant-Volume Ideal Gas Heating',
    category: 'Ideal Gas',
    inputs: { 'Initial Pressure p₁': '100.0 kPa', 'Initial Temp T₁': '300.0 K', 'Final Temp T₂': '360.0 K' },
    expectedFormula: 'p₂ = p₁ (T₂ / T₁)',
    expectedResult: 'p₂ = 120.0 kPa',
    scientificCheck: 'Gay-Lussac isochoric pressure-temperature proportionality'
  },
  {
    id: 'test-f',
    name: 'Test F — Linear Thermal Expansion of Steel Rod',
    category: 'Thermal Expansion',
    inputs: { 'Initial Length L₀': '2.0 m', 'Coefficient α': '12.0 × 10⁻⁶ K⁻¹', 'Temp Rise ΔT': '50.0 K' },
    expectedFormula: 'ΔL = α L₀ ΔT',
    expectedResult: 'ΔL = 0.00120 m = 1.20 mm (L = 2.0012 m)',
    scientificCheck: 'First-order linear expansion in structural steel'
  },
  {
    id: 'test-g',
    name: 'Test G — Isotropic Area & Volume Expansion Coefficients',
    category: 'Thermal Expansion',
    inputs: { 'Linear Coefficient α': '12.0 × 10⁻⁶ K⁻¹' },
    expectedFormula: 'β ≈ 2α, γ ≈ 3α',
    expectedResult: 'β = 24.0 × 10⁻⁶ K⁻¹, γ = 36.0 × 10⁻⁶ K⁻¹ (Ratio 1 : 2 : 3)',
    scientificCheck: 'Isotropic binomial expansion coefficient relationships'
  },
  {
    id: 'test-h',
    name: 'Test H — Clamped Thermal Stress Magnitude',
    category: 'Thermal Expansion',
    inputs: { "Young's Modulus Y": '2.0 × 10¹¹ Pa (200 GPa)', 'Coefficient α': '12.0 × 10⁻⁶ K⁻¹', 'Temp Rise ΔT': '+50.0 K' },
    expectedFormula: 'σ = -Y α ΔT',
    expectedResult: 'σ = -120.0 MPa (Compressive stress magnitude = 120 MPa)',
    scientificCheck: 'Complete axial restraint thermal stress calculation'
  },
  {
    id: 'test-i',
    name: 'Test I — Sensible Heating of Liquid Water',
    category: 'Specific Heat',
    inputs: { 'Water Mass m': '2.0 kg', 'Specific Heat c': '4200 J/(kg·K)', 'Temp Rise ΔT': '10.0 K' },
    expectedFormula: 'Q = m c ΔT',
    expectedResult: 'Q = 84,000 J = 84.0 kJ',
    scientificCheck: 'Sensible heat energy calculation without phase change'
  },
  {
    id: 'test-j',
    name: 'Test J — Method of Mixtures Water Mixing',
    category: 'Calorimetry',
    inputs: { 'Hot Water m₁': '0.20 kg at 80.0 °C', 'Cold Water m₂': '0.30 kg at 20.0 °C', 'Specific Heat c': 'Same' },
    expectedFormula: 'T_f = (m₁ T₁ + m₂ T₂) / (m₁ + m₂)',
    expectedResult: 'T_f = (16.0 + 6.0) / 0.50 = 44.0 °C',
    scientificCheck: 'Calorimetric thermal equilibrium weighted average'
  },
  {
    id: 'test-k',
    name: 'Test K — Latent Heat of Ice Melting at 0 °C',
    category: 'Change of State',
    inputs: { 'Ice Mass m': '0.10 kg', 'Latent Heat L_f': '334,000 J/kg' },
    expectedFormula: 'Q = m L_f',
    expectedResult: 'Q = 33,400 J = 33.4 kJ',
    scientificCheck: 'Isothermal latent heat of fusion at standard melting point'
  },
  {
    id: 'test-l',
    name: 'Test L — Complete Multi-Stage Ice Heating (-10 °C to +20 °C)',
    category: 'Change of State',
    inputs: { 'Ice Mass m': '0.10 kg', 'Initial Temp T_i': '-10.0 °C', 'Final Temp T_f': '+20.0 °C', 'c_ice': '2100 J/(kg·K)', 'L_f': '334,000 J/kg', 'c_water': '4200 J/(kg·K)' },
    expectedFormula: 'Q = m c_ice(10) + m L_f + m c_water(20)',
    expectedResult: 'Q = 2,100 + 33,400 + 8,400 = 43,900 J = 43.9 kJ',
    scientificCheck: 'Three-stage heating through solid warming, melting plateau, and liquid warming'
  },
  {
    id: 'test-m',
    name: 'Test M — Steady Heat Conduction Through Slab',
    category: 'Heat Transfer',
    inputs: { 'Conductivity k': '0.50 W/(m·K)', 'Area A': '2.0 m²', 'Thickness L': '0.10 m', 'Temp Difference ΔT': '20.0 K' },
    expectedFormula: 'Q_dot = (k A ΔT) / L',
    expectedResult: 'Q_dot = (0.50 × 2.0 × 20.0) / 0.10 = 200.0 W',
    scientificCheck: 'Steady one-dimensional Fourier conduction rate'
  },
  {
    id: 'test-n',
    name: 'Test N — Thermal Resistance Analogy Verification',
    category: 'Heat Transfer',
    inputs: { 'Conductivity k': '0.50 W/(m·K)', 'Area A': '2.0 m²', 'Thickness L': '0.10 m', 'ΔT': '20.0 K' },
    expectedFormula: 'R_th = L / (k A), Q_dot = ΔT / R_th',
    expectedResult: 'R_th = 0.10 K/W, Q_dot = 20.0 / 0.10 = 200.0 W',
    scientificCheck: 'Exact equivalence of thermal resistance Ohm analogy'
  },
  {
    id: 'test-o',
    name: 'Test O — Composite Thermal Resistances in Series',
    category: 'Heat Transfer',
    inputs: { 'Layer 1 Resistance R₁': '0.20 K/W', 'Layer 2 Resistance R₂': '0.20 K/W', 'Total Temp Drop ΔT': '40.0 K' },
    expectedFormula: 'R_total = R₁ + R₂, Q_dot = ΔT / R_total',
    expectedResult: 'R_total = 0.40 K/W, Q_dot = 40.0 / 0.40 = 100.0 W',
    scientificCheck: 'Series thermal resistance summation in composite wall'
  },
  {
    id: 'test-p',
    name: 'Test P — Convective Heat Transfer from Surface to Fluid',
    category: 'Heat Transfer',
    inputs: { 'Convective Coeff h_c': '10.0 W/(m²·K)', 'Area A': '2.0 m²', 'Surface Temp T_s': '60.0 °C', 'Fluid Temp T_f': '40.0 °C' },
    expectedFormula: 'Q_dot = h_c A (T_s - T_f)',
    expectedResult: 'Q_dot = 10.0 × 2.0 × (60.0 - 40.0) = 400.0 W',
    scientificCheck: 'Newton convective heat rate calculation'
  },
  {
    id: 'test-q',
    name: 'Test Q — Net Thermal Radiation with Surroundings',
    category: 'Heat Transfer',
    inputs: { 'Emissivity ε': '0.80', 'Area A': '1.0 m²', 'Body Temp T': '400.0 K', 'Surroundings T_s': '300.0 K', 'σ_SB': '5.67037 × 10⁻⁸ W/(m²·K⁴)' },
    expectedFormula: 'P_net = ε σ_SB A (T⁴ - T_s⁴)',
    expectedResult: 'P_net = 0.80 × 5.67037×10⁻⁸ × 1.0 × (2.56×10¹⁰ - 8.1×10⁹) = 793.85 W',
    scientificCheck: 'Exact Stefan–Boltzmann fourth-power radiation exchange'
  },
  {
    id: 'test-r',
    name: 'Test R — Newton Cooling Exponential Temperature Decay',
    category: 'Newton Cooling',
    inputs: { 'Initial Temp T₀': '80.0 °C', 'Ambient Temp T_s': '20.0 °C', 'Cooling Constant λ': '0.10 min⁻¹', 'Time t': '10.0 min' },
    expectedFormula: 'T(t) = T_s + (T₀ - T_s) e^(-λ t)',
    expectedResult: 'T(10) = 20.0 + 60.0 e⁻¹ = 20.0 + 22.0728 = 42.07 °C',
    scientificCheck: 'Exponential asymptotic temperature decay verification'
  },
  {
    id: 'test-s',
    name: 'Test S — Thermal Cooling Time Constant',
    category: 'Newton Cooling',
    inputs: { 'Cooling Constant λ': '0.10 min⁻¹' },
    expectedFormula: 'τ_c = 1 / λ',
    expectedResult: 'τ_c = 10.0 min (Excess drops to 36.8% at t = 10 min)',
    scientificCheck: 'Reciprocal cooling time constant evaluation'
  },
  {
    id: 'test-t',
    name: 'Test T — Half-Life of Temperature Excess',
    category: 'Newton Cooling',
    inputs: { 'Cooling Constant λ': '0.10 min⁻¹' },
    expectedFormula: 't_half = ln(2) / λ = 0.693147 / 0.10',
    expectedResult: 't_half = 6.931 min',
    scientificCheck: 'Excess temperature half-life calculation'
  },
  {
    id: 'test-u',
    name: 'Test U — Physical Boundary and Zero Guard Verification',
    category: 'Error Guards',
    inputs: { 'Negative Kelvin T': '-10 K (Invalid)', 'Zero Gas Volume V': '0 m³ (Invalid)', 'Zero Rod Length L₀': '0 m' },
    expectedFormula: 'Guard checks enforce T ≥ 0 K, V > 0, L₀ > 0',
    expectedResult: 'Properly rejected or clamped without NaN or Infinity errors',
    scientificCheck: 'Robust scientific input validation and exception prevention'
  }
];
