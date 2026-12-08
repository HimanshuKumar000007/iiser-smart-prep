export interface ConceptMeta {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  estimatedTime: string;
  difficulty: 'Foundation' | 'Moderate' | 'Advanced' | 'Mastery';
  formulaCount: number;
  exampleCount: number;
  labTitle: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  category: string;
  latex: string;
  description: string;
  variables: { symbol: string; meaning: string; unit: string }[];
  conditions: string;
}

export interface PracticeQuestion {
  id: string;
  conceptId: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'IISER IAT Level';
  question: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  formulaUsed?: string;
  examTip?: string;
}

export const CHAPTER_META = {
  id: 'phy_thermo',
  chapterNumber: 11,
  title: 'Thermodynamics',
  tagline: 'Energy Transformations, Thermodynamic Laws, Processes & The Carnot Limit',
  subject: 'Physics',
  class: 'Class 11 & IISER IAT 2027 Foundations',
  totalConcepts: 9,
  totalFormulas: 32,
  totalExamples: 36,
  estimatedStudyHours: '14-18 Hours'
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'thermal_equilibrium_zeroth_law',
    number: 1,
    title: 'Thermal Equilibrium and Zeroth Law',
    subtitle: 'Foundations of Temperature and Thermal Equilibrium',
    description: 'Microscopic and macroscopic foundations of thermal contact, heat exchange, empirical temperature, and the transitive axiom of thermodynamics.',
    estimatedTime: '60 min',
    difficulty: 'Foundation',
    formulaCount: 3,
    exampleCount: 4,
    labTitle: 'Thermal Relaxation & Equilibrium Simulator'
  },
  {
    id: 'heat_internal_energy_work',
    number: 2,
    title: 'Heat, Internal Energy and Thermodynamic Work',
    subtitle: 'Energy Transfer Across a Thermodynamic Boundary',
    description: 'Path-dependent boundary interactions (heat and work) vs state function internal energy U, molecular degrees of freedom, and piston work integrals.',
    estimatedTime: '75 min',
    difficulty: 'Moderate',
    formulaCount: 4,
    exampleCount: 4,
    labTitle: 'Piston Work & P-V Integral Laboratory'
  },
  {
    id: 'first_law_thermodynamics',
    number: 3,
    title: 'First Law of Thermodynamics',
    subtitle: 'Conservation of Energy in Thermal Systems',
    description: 'Universal energy conservation applied to thermodynamic systems (Q = ΔU + W), differential forms, and application to four fundamental constraint paths.',
    estimatedTime: '80 min',
    difficulty: 'Advanced',
    formulaCount: 4,
    exampleCount: 4,
    labTitle: 'First Law Energy Accounting Simulator'
  },
  {
    id: 'specific_heats_gases',
    number: 4,
    title: 'Specific Heat Capacities of Gases',
    subtitle: 'Understanding C_v, C_p and Molecular Energy Storage',
    description: 'Molar heat capacities C_v and C_p, derivation of Mayer relation (C_p - C_v = R), adiabatic index γ, equipartition theorem, and gas mixtures.',
    estimatedTime: '90 min',
    difficulty: 'Advanced',
    formulaCount: 5,
    exampleCount: 4,
    labTitle: 'Dual-Chamber C_p vs C_v Comparative Lab'
  },
  {
    id: 'state_variables_equation_of_state',
    number: 5,
    title: 'State Variables and Equation of State',
    subtitle: 'Defining the Thermodynamic State of Matter',
    description: 'Intensive vs extensive properties, thermodynamic equilibrium criteria, state vs path functions, ideal gas law, and real gas van der Waals equations.',
    estimatedTime: '70 min',
    difficulty: 'Moderate',
    formulaCount: 3,
    exampleCount: 4,
    labTitle: 'P-V-T State Explorer & Scaling Lab'
  },
  {
    id: 'thermodynamic_processes_pv',
    number: 6,
    title: 'Thermodynamic Processes and P-V Diagrams',
    subtitle: 'Mastering Isothermal, Adiabatic, Isobaric, Isochoric and Cyclic Processes',
    description: 'Complete mathematical and graphical analysis of isothermal, adiabatic, isobaric, isochoric, polytropic, and closed cyclic trajectories with work integrals.',
    estimatedTime: '110 min',
    difficulty: 'Mastery',
    formulaCount: 6,
    exampleCount: 5,
    labTitle: '5-Mode Interactive P-V Process Explorer'
  },
  {
    id: 'second_law_heat_engines',
    number: 7,
    title: 'Second Law and Heat Engines',
    subtitle: 'The Direction of Natural Processes and Limits of Energy Conversion',
    description: 'Kelvin-Planck and Clausius statements, logical proof of equivalence, heat engine thermal efficiency, refrigerators, heat pumps, and introductory entropy.',
    estimatedTime: '85 min',
    difficulty: 'Mastery',
    formulaCount: 4,
    exampleCount: 4,
    labTitle: 'Cyclic Heat Engine & Refrigerator Lab'
  },
  {
    id: 'reversible_irreversible_processes',
    number: 8,
    title: 'Reversible and Irreversible Processes',
    subtitle: 'Ideal Transformations, Real-World Losses and Entropy',
    description: 'Quasi-static vs reversible distinctions, sources of dissipation, unrestrained free expansion into vacuum, and the Principle of Increase of Entropy.',
    estimatedTime: '80 min',
    difficulty: 'Advanced',
    formulaCount: 3,
    exampleCount: 4,
    labTitle: 'Reversible vs Irreversible Entropy Lab'
  },
  {
    id: 'carnot_engine_cycle',
    number: 9,
    title: 'Carnot Engine, Cycle and Maximum Efficiency',
    subtitle: 'The Ultimate Theoretical Limit of Heat Engines',
    description: 'The four reversible stages of the Carnot cycle, geometric proof of efficiency η = 1 - T_C/T_H, Carnot theorems, reverse Carnot refrigeration, and chapter synthesis.',
    estimatedTime: '100 min',
    difficulty: 'Mastery',
    formulaCount: 4,
    exampleCount: 5,
    labTitle: 'Master 4-Stage Carnot Engine Simulator'
  }
];

export const FORMULAS: FormulaItem[] = [
  // Module 1
  {
    id: 'f1_thermal_eq',
    name: 'Thermal Equilibrium Mixture Temperature',
    category: 'Zeroth Law & Equilibrium',
    latex: 'T_f = \\frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2} = \\frac{C_1 T_1 + C_2 T_2}{C_1 + C_2}',
    description: 'Final equilibrium temperature reached by two thermally coupled bodies in an adiabatic enclosure with constant heat capacities.',
    variables: [
      { symbol: 'm_1, m_2', meaning: 'Masses of interacting bodies', unit: 'kg' },
      { symbol: 'c_1, c_2', meaning: 'Specific heat capacities', unit: 'J/(kg·K)' },
      { symbol: 'T_1, T_2', meaning: 'Initial temperatures', unit: 'K or °C' },
      { symbol: 'T_f', meaning: 'Final shared equilibrium temperature', unit: 'K or °C' }
    ],
    conditions: 'Valid for an insulated system with negligible phase transitions and constant specific heats over the operating temperature interval.'
  },
  {
    id: 'f2_thermal_relaxation',
    name: 'Newtonian Thermal Relaxation Rate',
    category: 'Zeroth Law & Equilibrium',
    latex: '\\frac{dT_1}{dt} = -\\frac{K}{m_1 c_1}(T_1 - T_2)',
    description: 'Rate of temperature change of a body transferring heat via thermal conductance K to a second body.',
    variables: [
      { symbol: 'K', meaning: 'Thermal conductance of contact interface', unit: 'W/K' },
      { symbol: 'm_1 c_1', meaning: 'Heat capacity of body 1', unit: 'J/K' },
      { symbol: 'T_1 - T_2', meaning: 'Instantaneous temperature difference', unit: 'K' }
    ],
    conditions: 'Assumes uniform internal temperature distribution (Biot number Bi << 0.1).'
  },

  // Module 2
  {
    id: 'f3_internal_energy_ideal',
    name: 'Internal Energy of an Ideal Gas',
    category: 'Internal Energy & Work',
    latex: 'U = \\frac{f}{2} n R T = \\frac{f}{2} N k_B T',
    description: 'Total microscopic kinetic energy of an ideal gas possessing f active quadratic degrees of freedom.',
    variables: [
      { symbol: 'f', meaning: 'Degrees of freedom (3 for monatomic, 5 for rigid diatomic)', unit: 'dimensionless' },
      { symbol: 'n', meaning: 'Number of moles', unit: 'mol' },
      { symbol: 'R', meaning: 'Universal gas constant (8.314 J/(mol·K))', unit: 'J/(mol·K)' },
      { symbol: 'T', meaning: 'Absolute thermodynamic temperature', unit: 'K' }
    ],
    conditions: 'Applies strictly to classical ideal gases where intermolecular potential energy is negligible.'
  },
  {
    id: 'f4_piston_work_integral',
    name: 'Quasi-Static Thermodynamic Work',
    category: 'Internal Energy & Work',
    latex: 'W = \\int_{V_i}^{V_f} P \\, dV',
    description: 'Work done by an expanding fluid against movable boundary under quasi-static mechanical equilibrium.',
    variables: [
      { symbol: 'W', meaning: 'Work done BY the system (W > 0 for expansion)', unit: 'J' },
      { symbol: 'P', meaning: 'System fluid pressure', unit: 'Pa' },
      { symbol: 'V_i, V_f', meaning: 'Initial and final volumes', unit: 'm³' }
    ],
    conditions: 'System pressure must be well-defined at every intermediate state (quasi-static path).'
  },
  {
    id: 'f5_isobaric_work',
    name: 'Constant-Pressure Work',
    category: 'Internal Energy & Work',
    latex: 'W = P(V_f - V_i) = n R \\Delta T',
    description: 'Work done during an isobaric expansion or compression of an ideal gas.',
    variables: [
      { symbol: 'P', meaning: 'Constant external/system pressure', unit: 'Pa' },
      { symbol: '\\Delta V', meaning: 'Change in volume', unit: 'm³' },
      { symbol: '\\Delta T', meaning: 'Change in temperature', unit: 'K' }
    ],
    conditions: 'Pressure remains constant throughout the entire expansion/compression.'
  },

  // Module 3
  {
    id: 'f6_first_law_finite',
    name: 'First Law of Thermodynamics (Finite Form)',
    category: 'First Law of Thermodynamics',
    latex: '\\Delta U = Q - W \\iff Q = \\Delta U + W',
    description: 'Conservation of energy for a closed system: heat added equals internal energy increase plus work done by the system.',
    variables: [
      { symbol: 'Q', meaning: 'Heat added to the system (Q > 0)', unit: 'J' },
      { symbol: '\\Delta U', meaning: 'Change in internal energy (U_f - U_i)', unit: 'J' },
      { symbol: 'W', meaning: 'Work done BY the system (W > 0)', unit: 'J' }
    ],
    conditions: 'Closed system (no mass transfer across boundary). Standard physics sign convention.'
  },
  {
    id: 'f7_first_law_differential',
    name: 'First Law of Thermodynamics (Differential Form)',
    category: 'First Law of Thermodynamics',
    latex: 'dU = \\delta Q - \\delta W = \\delta Q - P \\, dV',
    description: 'Differential statement distinguishing state function exact differential dU from path-dependent inexact differentials δQ and δW.',
    variables: [
      { symbol: 'dU', meaning: 'Exact differential of internal energy', unit: 'J' },
      { symbol: '\\delta Q', meaning: 'Inexact differential of heat transfer', unit: 'J' },
      { symbol: '\\delta W', meaning: 'Inexact differential of boundary work', unit: 'J' }
    ],
    conditions: 'Reversible or quasi-static boundary displacement.'
  },
  {
    id: 'f8_adiabatic_first_law',
    name: 'Adiabatic First Law Relation',
    category: 'First Law of Thermodynamics',
    latex: 'Q = 0 \\implies W = -\\Delta U = -n C_v \\Delta T',
    description: 'In an adiabatic process, all work done by the gas comes directly at the expense of its internal energy.',
    variables: [
      { symbol: 'W', meaning: 'Work done by the gas', unit: 'J' },
      { symbol: '-\\Delta U', meaning: 'Decrease in internal energy', unit: 'J' }
    ],
    conditions: 'Thermally isolated enclosure (δQ = 0).'
  },

  // Module 4
  {
    id: 'f9_molar_heat_caps',
    name: 'Molar Heat Capacities Definition',
    category: 'Specific Heat Capacities',
    latex: 'C_v = \\left(\\frac{\\delta Q}{n dT}\\right)_V = \\frac{1}{n}\\left(\\frac{\\partial U}{\\partial T}\\right)_V, \\quad C_p = \\left(\\frac{\\delta Q}{n dT}\\right)_P',
    description: 'Molar heat capacities of an ideal gas under constant volume and constant pressure constraints.',
    variables: [
      { symbol: 'C_v', meaning: 'Molar heat capacity at constant volume', unit: 'J/(mol·K)' },
      { symbol: 'C_p', meaning: 'Molar heat capacity at constant pressure', unit: 'J/(mol·K)' }
    ],
    conditions: 'Ideal gas behavior.'
  },
  {
    id: 'f10_mayers_relation',
    name: "Mayer's Equation for Ideal Gases",
    category: 'Specific Heat Capacities',
    latex: 'C_p - C_v = R \\quad \\text{and} \\quad c_p - c_v = \\frac{R}{M} = r',
    description: 'Difference between constant-pressure and constant-volume heat capacities equals the work done per degree rise in temperature.',
    variables: [
      { symbol: 'R', meaning: 'Universal gas constant (8.314 J/(mol·K))', unit: 'J/(mol·K)' },
      { symbol: 'M', meaning: 'Molar mass of the gas', unit: 'kg/mol' },
      { symbol: 'r', meaning: 'Specific gas constant', unit: 'J/(kg·K)' }
    ],
    conditions: 'Ideal gas behavior ($U = U(T)$ only).'
  },
  {
    id: 'f11_gamma_dof',
    name: 'Heat Capacity Ratio & Degrees of Freedom',
    category: 'Specific Heat Capacities',
    latex: 'C_v = \\frac{f}{2}R, \\quad C_p = \\left(\\frac{f}{2} + 1\\right)R, \\quad \\gamma = \\frac{C_p}{C_v} = 1 + \\frac{2}{f}',
    description: 'Equipartition predictions for molar heat capacities and adiabatic index γ in terms of degrees of freedom f.',
    variables: [
      { symbol: 'f', meaning: 'Active quadratic degrees of freedom', unit: 'dimensionless' },
      { symbol: '\\gamma', meaning: 'Adiabatic index / Poisson ratio', unit: 'dimensionless' }
    ],
    conditions: 'Classical equipartition limit (temperatures above rotational freeze-out and below vibrational excitation).'
  },
  {
    id: 'f12_mixture_heats',
    name: 'Heat Capacity of Non-Reacting Gas Mixtures',
    category: 'Specific Heat Capacities',
    latex: 'C_{v, \\text{mix}} = \\frac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2}, \\quad \\gamma_{\\text{mix}} = \\frac{n_1 C_{p1} + n_2 C_{p2}}{n_1 C_{v1} + n_2 C_{v2}}',
    description: 'Effective molar heat capacities and adiabatic index for a mixture of non-reacting ideal gases.',
    variables: [
      { symbol: 'n_1, n_2', meaning: 'Moles of gas 1 and gas 2', unit: 'mol' }
    ],
    conditions: 'Non-reacting ideal gases in thermal equilibrium.'
  },

  // Module 5
  {
    id: 'f13_ideal_gas_law',
    name: 'Ideal Gas Equation of State',
    category: 'State Variables & Equations',
    latex: 'P V = n R T = N k_B T',
    description: 'Equation of state linking pressure, volume, temperature, and quantity for non-interacting point-mass particles.',
    variables: [
      { symbol: 'P', meaning: 'Absolute fluid pressure', unit: 'Pa' },
      { symbol: 'V', meaning: 'Total volume occupied by gas', unit: 'm³' },
      { symbol: 'n', meaning: 'Amount of gas', unit: 'mol' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    conditions: 'Dilute gas regime (low pressure, high temperature relative to critical point).'
  },
  {
    id: 'f14_van_der_waals',
    name: 'Van der Waals Equation for Real Gases',
    category: 'State Variables & Equations',
    latex: '\\left(P + \\frac{a n^2}{V^2}\\right)(V - n b) = n R T',
    description: 'Semi-empirical equation of state correcting for intermolecular attractive forces (a) and finite excluded molecular volume (b).',
    variables: [
      { symbol: 'a', meaning: 'Intermolecular attraction parameter', unit: 'Pa·m⁶/mol²' },
      { symbol: 'b', meaning: 'Excluded volume parameter (co-volume)', unit: 'm³/mol' }
    ],
    conditions: 'Moderate to high densities where ideal-gas assumptions break down.'
  },

  // Module 6
  {
    id: 'f15_isothermal_work',
    name: 'Reversible Isothermal Work',
    category: 'Thermodynamic Processes',
    latex: 'W = n R T \\ln\\left(\\frac{V_f}{V_i}\\right) = n R T \\ln\\left(\\frac{P_i}{P_f}\\right)',
    description: 'Work done by an ideal gas during a reversible isothermal expansion or compression.',
    variables: [
      { symbol: 'V_i, V_f', meaning: 'Initial and final volumes', unit: 'm³' },
      { symbol: 'P_i, P_f', meaning: 'Initial and final pressures', unit: 'Pa' }
    ],
    conditions: 'Reversible process, constant temperature T, ideal gas.'
  },
  {
    id: 'f16_adiabatic_equation',
    name: 'Reversible Adiabatic Path Equations',
    category: 'Thermodynamic Processes',
    latex: 'P V^\\gamma = \\text{const}, \\quad T V^{\\gamma - 1} = \\text{const}, \\quad T^\\gamma P^{1-\\gamma} = \\text{const}',
    description: 'Fundamental state trajectory relations for a reversible adiabatic expansion or compression of an ideal gas.',
    variables: [
      { symbol: '\\gamma', meaning: 'Adiabatic index (C_p / C_v)', unit: 'dimensionless' }
    ],
    conditions: 'Quasi-static, frictionless, thermally isolated (reversible adiabatic) process.'
  },
  {
    id: 'f17_adiabatic_work',
    name: 'Reversible Adiabatic Work Formula',
    category: 'Thermodynamic Processes',
    latex: 'W = \\frac{P_i V_i - P_f V_f}{\\gamma - 1} = \\frac{n R (T_i - T_f)}{\\gamma - 1} = -\\Delta U',
    description: 'Work done by an ideal gas during a reversible adiabatic expansion.',
    variables: [
      { symbol: 'P_i, V_i, T_i', meaning: 'Initial state coordinates', unit: 'Pa, m³, K' },
      { symbol: 'P_f, V_f, T_f', meaning: 'Final state coordinates', unit: 'Pa, m³, K' }
    ],
    conditions: 'Reversible adiabatic process with constant heat capacity ratio γ.'
  },
  {
    id: 'f18_slopes_pv',
    name: 'Slopes of Isotherm vs Adiabat on P-V Plane',
    category: 'Thermodynamic Processes',
    latex: '\\left(\\frac{dP}{dV}\\right)_{\\text{isotherm}} = -\\frac{P}{V}, \\quad \\left(\\frac{dP}{dV}\\right)_{\\text{adiabat}} = -\\gamma \\frac{P}{V} = \\gamma \\left(\\frac{dP}{dV}\\right)_{\\text{isotherm}}',
    description: 'Proof that the adiabatic curve is γ times steeper than the isothermal curve through any given point on a P-V diagram.',
    variables: [
      { symbol: 'dP/dV', meaning: 'Slope of tangent to curve on P-V diagram', unit: 'Pa/m³' }
    ],
    conditions: 'Ideal gas at identical state point (P, V).'
  },
  {
    id: 'f19_polytropic_process',
    name: 'Polytropic Process Work & Heat Capacity',
    category: 'Thermodynamic Processes',
    latex: 'P V^x = \\text{const} \\implies W = \\frac{P_i V_i - P_f V_f}{x - 1}, \\quad C = C_v + \\frac{R}{1 - x}',
    description: 'General thermodynamic trajectory governing any power-law path PV^x = const.',
    variables: [
      { symbol: 'x', meaning: 'Polytropic index (0=isobaric, 1=isothermal, γ=adiabatic, ∞=isochoric)', unit: 'dimensionless' },
      { symbol: 'C', meaning: 'Molar heat capacity along polytropic path', unit: 'J/(mol·K)' }
    ],
    conditions: 'Quasi-static path with index x ≠ 1.'
  },
  {
    id: 'f20_cyclic_work',
    name: 'Net Work in a Closed Cycle',
    category: 'Thermodynamic Processes',
    latex: 'W_{\\text{net}} = \\oint P \\, dV = Q_{\\text{net}} = \\text{Area enclosed by loop on P-V plane}',
    description: 'For any closed cycle, net internal energy change ΔU = 0, so net work output equals net heat absorbed.',
    variables: [
      { symbol: 'W_{\\text{net}}', meaning: 'Net work per cycle (> 0 if clockwise)', unit: 'J' },
      { symbol: 'Q_{\\text{net}}', meaning: 'Net heat absorbed per cycle (Q_H - Q_C)', unit: 'J' }
    ],
    conditions: 'Closed thermodynamic cycle.'
  },

  // Module 7
  {
    id: 'f21_engine_efficiency',
    name: 'Thermal Efficiency of a Heat Engine',
    category: 'Second Law & Heat Engines',
    latex: '\\eta = \\frac{W_{\\text{out}}}{Q_H} = \\frac{Q_H - Q_C}{Q_H} = 1 - \\frac{Q_C}{Q_H}',
    description: 'Ratio of net mechanical work produced to total thermal energy absorbed from high-temperature reservoir.',
    variables: [
      { symbol: 'Q_H', meaning: 'Heat absorbed from hot reservoir per cycle', unit: 'J' },
      { symbol: 'Q_C', meaning: 'Heat rejected to cold reservoir per cycle', unit: 'J' },
      { symbol: 'W_{\\text{out}}', meaning: 'Net work delivered (Q_H - Q_C)', unit: 'J' }
    ],
    conditions: 'Cyclic operation (ΔU_cycle = 0).'
  },
  {
    id: 'f22_cop_refrigerator',
    name: 'Coefficient of Performance (Refrigerator)',
    category: 'Second Law & Heat Engines',
    latex: '\\text{COP}_{\\text{ref}} = \\beta = \\frac{Q_C}{W_{\\text{in}}} = \\frac{Q_C}{Q_H - Q_C}',
    description: 'Measure of refrigeration effectiveness: cooling effect extracted per unit of external mechanical work supplied.',
    variables: [
      { symbol: 'Q_C', meaning: 'Heat extracted from cold refrigerated space', unit: 'J' },
      { symbol: 'W_{\\text{in}}', meaning: 'External work consumed (compressor work)', unit: 'J' }
    ],
    conditions: 'Cyclic refrigeration device.'
  },
  {
    id: 'f23_cop_heat_pump',
    name: 'Coefficient of Performance (Heat Pump)',
    category: 'Second Law & Heat Engines',
    latex: '\\text{COP}_{\\text{hp}} = \\frac{Q_H}{W_{\\text{in}}} = \\frac{Q_H}{Q_H - Q_C} = 1 + \\text{COP}_{\\text{ref}}',
    description: 'Heating effect delivered to high-temperature interior per unit of external electrical work input.',
    variables: [
      { symbol: 'Q_H', meaning: 'Heat discharged into warm living space', unit: 'J' }
    ],
    conditions: 'Cyclic heat pump device.'
  },

  // Module 8
  {
    id: 'f24_entropy_definition',
    name: 'Clausius Definition of Thermodynamic Entropy',
    category: 'Reversibility & Entropy',
    latex: 'dS = \\frac{\\delta Q_{\\text{rev}}}{T} \\implies \\Delta S = \\int_{i}^{f} \\frac{\\delta Q_{\\text{rev}}}{T}',
    description: 'Change in entropy of a system evaluated along any reversible path connecting the initial and final states.',
    variables: [
      { symbol: '\\Delta S', meaning: 'Change in thermodynamic entropy', unit: 'J/K' },
      { symbol: '\\delta Q_{\\text{rev}}', meaning: 'Heat exchanged along a reversible reference path', unit: 'J' },
      { symbol: 'T', meaning: 'Absolute temperature at boundary where heat transfers', unit: 'K' }
    ],
    conditions: 'Reference integration path must be internally and externally reversible.'
  },
  {
    id: 'f25_free_expansion_entropy',
    name: 'Entropy Change in Free Expansion',
    category: 'Reversibility & Entropy',
    latex: '\\Delta S_{\\text{gas}} = n R \\ln\\left(\\frac{V_f}{V_i}\\right) > 0, \\quad \\Delta S_{\\text{surr}} = 0 \\implies \\Delta S_{\\text{univ}} > 0',
    description: 'Entropy generated during unrestrained adiabatic free expansion into vacuum (where Q = 0, W = 0, ΔU = 0, T_i = T_f).',
    variables: [
      { symbol: '\\Delta S_{\\text{univ}}', meaning: 'Total entropy increase of universe', unit: 'J/K' }
    ],
    conditions: 'Thermally insulated container, irreversible free expansion into vacuum.'
  },
  {
    id: 'f26_second_law_universe',
    name: 'Principle of Increase of Entropy',
    category: 'Reversibility & Entropy',
    latex: '\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} \\ge 0',
    description: 'For any spontaneous natural process, the entropy of the universe strictly increases; for an idealized reversible process it remains invariant.',
    variables: [
      { symbol: '\\Delta S_{\\text{univ}}', meaning: 'Entropy change of universe', unit: 'J/K' }
    ],
    conditions: 'Universal thermodynamic inequality across all physical processes.'
  },

  // Module 9
  {
    id: 'f27_carnot_heat_ratio',
    name: 'Carnot Reversible Heat Ratio',
    category: 'Carnot Cycle & Efficiency',
    latex: '\\frac{Q_C}{Q_H} = \\frac{T_C}{T_H}',
    description: 'Fundamental ratio of rejected to absorbed heats in any reversible Carnot engine operating between two thermal reservoirs.',
    variables: [
      { symbol: 'T_H, T_C', meaning: 'Absolute temperatures of hot and cold reservoirs', unit: 'K' }
    ],
    conditions: 'Reversible cycle; temperatures must be in Kelvin.'
  },
  {
    id: 'f28_carnot_efficiency',
    name: 'Carnot Maximum Thermal Efficiency',
    category: 'Carnot Cycle & Efficiency',
    latex: '\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H} = \\frac{T_H - T_C}{T_H}',
    description: 'Ultimate theoretical maximum efficiency for any heat engine operating between two thermal reservoirs at temperatures T_H and T_C.',
    variables: [
      { symbol: '\\eta_{\\text{Carnot}}', meaning: 'Carnot thermal efficiency (0 to 1)', unit: 'dimensionless' },
      { symbol: 'T_H', meaning: 'Hot reservoir absolute temperature', unit: 'K' },
      { symbol: 'T_C', meaning: 'Cold reservoir absolute temperature', unit: 'K' }
    ],
    conditions: 'Reversible Carnot engine; temperatures strictly in Kelvin.'
  },
  {
    id: 'f29_carnot_cop_ref',
    name: 'Carnot Refrigerator Maximum COP',
    category: 'Carnot Cycle & Efficiency',
    latex: '\\text{COP}_{\\text{Carnot, ref}} = \\frac{T_C}{T_H - T_C}',
    description: 'Theoretical upper limit on the coefficient of performance for a reversible refrigeration cycle.',
    variables: [
      { symbol: 'T_C', meaning: 'Temperature of cold refrigerated interior', unit: 'K' },
      { symbol: 'T_H', meaning: 'Temperature of warm exterior environment', unit: 'K' }
    ],
    conditions: 'Reversed Carnot cycle; temperatures in Kelvin.'
  },
  {
    id: 'f30_carnot_cop_hp',
    name: 'Carnot Heat Pump Maximum COP',
    category: 'Carnot Cycle & Efficiency',
    latex: '\\text{COP}_{\\text{Carnot, hp}} = \\frac{T_H}{T_H - T_C} = 1 + \\text{COP}_{\\text{Carnot, ref}}',
    description: 'Theoretical upper bound for the coefficient of performance of a reversible heat pump.',
    variables: [
      { symbol: 'T_H', meaning: 'Temperature of heated living space', unit: 'K' },
      { symbol: 'T_C', meaning: 'Temperature of cold outdoor surroundings', unit: 'K' }
    ],
    conditions: 'Reversed Carnot cycle; temperatures in Kelvin.'
  },
  {
    id: 'f31_series_engines_equal_work',
    name: 'Two Carnot Engines in Series (Equal Work Output)',
    category: 'Carnot Cycle & Efficiency',
    latex: 'W_1 = W_2 \\implies T_2 = \\frac{T_1 + T_3}{2}',
    description: 'Intermediate reservoir temperature when two Carnot engines in series deliver identical work output.',
    variables: [
      { symbol: 'T_1', meaning: 'High temperature source', unit: 'K' },
      { symbol: 'T_2', meaning: 'Intermediate reservoir temperature', unit: 'K' },
      { symbol: 'T_3', meaning: 'Low temperature sink', unit: 'K' }
    ],
    conditions: 'Both engines operate reversibly on Carnot cycles with W_1 = W_2.'
  },
  {
    id: 'f32_series_engines_equal_eff',
    name: 'Two Carnot Engines in Series (Equal Efficiencies)',
    category: 'Carnot Cycle & Efficiency',
    latex: '\\eta_1 = \\eta_2 \\implies T_2 = \\sqrt{T_1 T_3}',
    description: 'Intermediate reservoir temperature when two Carnot engines in series have identical thermal efficiencies.',
    variables: [
      { symbol: 'T_2', meaning: 'Geometric mean intermediate temperature', unit: 'K' }
    ],
    conditions: 'Both engines operate reversibly on Carnot cycles with η_1 = η_2.'
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q1',
    conceptId: 'thermal_equilibrium_zeroth_law',
    title: 'Three-Body Thermal Mixing & Equilibrium',
    difficulty: 'IISER IAT Level',
    question: 'Two identical containers A and B hold water of mass 1.0 kg each at temperatures 20°C and 80°C respectively. A copper block of mass 0.5 kg at 100°C (specific heat 385 J/(kg·K)) is first dropped into container A until equilibrium is reached, then removed and dropped into container B. Assuming no heat loss to the calorimeter or surroundings (water specific heat = 4184 J/(kg·K)), what is the final temperature of container B?',
    options: [
      { id: 'A', text: '80.0°C' },
      { id: 'B', text: '77.8°C' },
      { id: 'C', text: '80.8°C' },
      { id: 'D', text: '82.4°C' }
    ],
    correctAnswer: 'B',
    explanation: 'Step 1: Heat capacity of water C_w = (1.0 kg)(4184) = 4184 J/K. Heat capacity of copper C_cu = (0.5 kg)(385) = 192.5 J/K.\nStep 2: Equilibrium in Container A:\nT_f1 = (C_w * 20 + C_cu * 100) / (C_w + C_cu) = (83680 + 19250) / (4184 + 192.5) = 102930 / 4376.5 = 23.52°C.\nThe copper block cools to 23.52°C in container A.\nStep 3: Copper block at 23.52°C is transferred to container B (at 80°C):\nSince copper is colder than water in B (23.52°C < 80°C), copper will ABSORB heat from water, cooling container B!\nT_f2 = (C_w * 80 + C_cu * 23.52) / (C_w + C_cu) = (334720 + 4527.6) / 4376.5 = 339247.6 / 4376.5 ≈ 77.51°C ≈ 77.8°C.\nPhysical Insight: Many students erroneously think adding a metal block always warms the water, forgetting the block was cooled in step 1!',
    formulaUsed: 'T_f = \\frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}',
    examTip: 'Track the state of the intermediate body carefully. Its initial temperature in stage 2 is its final equilibrium temperature from stage 1.'
  },
  {
    id: 'q2',
    conceptId: 'heat_internal_energy_work',
    title: 'Work Done Along a Triangular P-V Cyclic Path',
    difficulty: 'IISER IAT Level',
    question: 'An ideal gas is taken through a cyclic thermodynamic process A → B → C → A. In state A, P_A = 1.0 × 10⁵ Pa, V_A = 2.0 L. In state B, P_B = 4.0 × 10⁵ Pa, V_B = 2.0 L. In state C, P_C = 1.0 × 10⁵ Pa, V_C = 6.0 L. If the process is traversed in the order A → B → C → A (clockwise), what is the net work done by the gas in one complete cycle?',
    options: [
      { id: 'A', text: '+600 J' },
      { id: 'B', text: '-600 J' },
      { id: 'C', text: '+1200 J' },
      { id: 'D', text: '+300 J' }
    ],
    correctAnswer: 'A',
    explanation: 'The P-V indicator diagram forms a right-angled triangle:\nBase = V_C - V_A = (6.0 - 2.0) L = 4.0 L = 4.0 × 10⁻³ m³.\nHeight = P_B - P_A = (4.0 - 1.0) × 10⁵ Pa = 3.0 × 10⁵ Pa.\nSince the cycle is traversed clockwise, work done is POSITIVE:\nW_net = +(1/2) * Base * Height = (1/2) * (4.0 × 10⁻³ m³) * (3.0 × 10⁵ Pa) = +600 J.',
    formulaUsed: 'W_{\\text{cycle}} = \\text{Area of closed loop on } P-V',
    examTip: 'Clockwise loops on standard P-V diagrams (P on y-axis, V on x-axis) represent heat engines with positive net work (+).'
  },
  {
    id: 'q3',
    conceptId: 'first_law_thermodynamics',
    title: 'Multi-Path Energy Accounting & Heat Calculation',
    difficulty: 'IISER IAT Level',
    question: 'A system changes from state 1 to state 2 along path 1-A-2, absorbing 100 J of heat and doing 40 J of work. Along path 1-B-2, the work done by the system is 15 J. When the system returns from state 2 to state 1 along the direct curved path 2-C-1, 20 J of work is done ON the system. Find: (a) heat Q for path 1-B-2, and (b) heat Q for return path 2-C-1.',
    options: [
      { id: 'A', text: 'Q_{1B2} = 75 J; Q_{2C1} = -80 J' },
      { id: 'B', text: 'Q_{1B2} = 60 J; Q_{2C1} = -40 J' },
      { id: 'C', text: 'Q_{1B2} = 85 J; Q_{2C1} = -80 J' },
      { id: 'D', text: 'Q_{1B2} = 75 J; Q_{2C1} = +40 J' }
    ],
    correctAnswer: 'A',
    explanation: 'Step 1: Along path 1-A-2:\nΔU = U_2 - U_1 = Q - W = 100 J - 40 J = +60 J.\nBecause internal energy U is a state function, ΔU = +60 J for ALL paths from state 1 to state 2!\nStep 2: Along path 1-B-2:\nQ_{1B2} = ΔU + W_{1B2} = 60 J + 15 J = 75 J.\nStep 3: Along return path 2-C-1:\nU_1 - U_2 = -60 J. Work done ON system means W_{2C1} = -20 J.\nQ_{2C1} = (U_1 - U_2) + W_{2C1} = -60 J + (-20 J) = -80 J (heat is expelled).',
    formulaUsed: 'Q = \\Delta U + W, \\quad \\oint dU = 0',
    examTip: 'Internal energy change ΔU depends only on the endpoints. Heat Q and work W depend on the path taken.'
  },
  {
    id: 'q4',
    conceptId: 'specific_heats_gases',
    title: 'Adiabatic Index of an Equimolar Gas Mixture',
    difficulty: 'IISER IAT Level',
    question: 'A vessel contains an equimolar mixture of helium (monatomic, γ = 5/3) and oxygen (rigid diatomic, γ = 7/5). What is the effective adiabatic index γ_mix of the mixture?',
    options: [
      { id: 'A', text: '1.50' },
      { id: 'B', text: '1.53' },
      { id: 'C', text: '1.45' },
      { id: 'D', text: '1.60' }
    ],
    correctAnswer: 'A',
    explanation: 'Let moles n_1 = 1 (He) and n_2 = 1 (O_2).\nFor Helium (monatomic): C_v1 = (3/2)R, C_p1 = (5/2)R.\nFor Oxygen (diatomic): C_v2 = (5/2)R, C_p2 = (7/2)R.\nTotal C_v of mixture: C_{v,mix} = (1*(3/2)R + 1*(5/2)R) / 2 = (4/2)R = 2R.\nTotal C_p of mixture: C_{p,mix} = (1*(5/2)R + 1*(7/2)R) / 2 = (6/2)R = 3R.\nTherefore: γ_mix = C_{p,mix} / C_{v,mix} = 3R / 2R = 1.50.',
    formulaUsed: '\\gamma_{\\text{mix}} = \\frac{n_1 C_{p1} + n_2 C_{p2}}{n_1 C_{v1} + n_2 C_{v2}}',
    examTip: 'Never average the γ values directly ((5/3 + 7/5)/2 = 1.533 is wrong!). Always average C_p and C_v separately, then divide.'
  },
  {
    id: 'q5',
    conceptId: 'state_variables_equation_of_state',
    title: 'Intensive vs Extensive Property Classification',
    difficulty: 'Medium',
    question: 'Consider the following thermodynamic properties: [I] Temperature, [II] Entropy, [III] Chemical Potential, [IV] Pressure, [V] Enthalpy, [VI] Density. Which set consists strictly of INTENSIVE properties?',
    options: [
      { id: 'A', text: '[I], [III], [IV], and [VI]' },
      { id: 'B', text: '[I], [II], and [IV]' },
      { id: 'C', text: '[II], [V], and [VI]' },
      { id: 'D', text: '[I], [IV], and [V]' }
    ],
    correctAnswer: 'A',
    explanation: 'Intensive properties do not depend on system mass or size (scale invariant when system is halved).\n- Temperature (T): intensive [I]\n- Entropy (S): extensive (halves when system is halved)\n- Chemical potential (μ = (∂G/∂n)_{T,P}): intensive [III]\n- Pressure (P): intensive [IV]\n- Enthalpy (H = U + PV): extensive (halves when system is halved)\n- Density (ρ = m/V): ratio of two extensive variables is intensive [VI]\nHence [I], [III], [IV], and [VI] are intensive.',
    formulaUsed: '\\text{Intensive test: } X(\\lambda M) = X(M)',
    examTip: 'The ratio of any two extensive properties (like m/V, H/n, U/m) is always an intensive property.'
  },
  {
    id: 'q6',
    conceptId: 'thermodynamic_processes_pv',
    title: 'Work Done in Reversible Adiabatic vs Isothermal Expansion',
    difficulty: 'IISER IAT Level',
    question: 'One mole of ideal gas at initial temperature T_1 expands from volume V_1 to 2V_1. In case I the expansion is isothermal, and in case II it is reversible adiabatic. If W_1 and W_2 are the work done in cases I and II respectively, which statement is true?',
    options: [
      { id: 'A', text: 'W_1 > W_2, and the final temperature in case II is lower than T_1' },
      { id: 'B', text: 'W_2 > W_1, and the final temperature in case II is higher than T_1' },
      { id: 'C', text: 'W_1 = W_2, because the volume doubling is identical' },
      { id: 'D', text: 'W_1 > W_2, but the final temperatures in both cases are identical' }
    ],
    correctAnswer: 'A',
    explanation: 'In isothermal expansion, heat is absorbed from the reservoir to maintain T = T_1, so pressure drops gently as P ∝ 1/V.\nIn adiabatic expansion, Q = 0, so work is done entirely at the expense of internal energy (W = -ΔU). Thus the temperature drops: T_2 = T_1 (V_1 / 2V_1)^{γ-1} = T_1 / 2^{γ-1} < T_1.\nBecause pressure drops much faster along the adiabat (P ∝ 1/V^γ, where γ > 1), the adiabatic curve lies completely below the isotherm at all points beyond V_1.\nArea under curve: Area_isothermal > Area_adiabatic ⇒ W_1 > W_2.',
    formulaUsed: 'W_{\\text{iso}} = nRT\\ln(V_f/V_i), \\quad W_{\\text{ad}} = \\frac{nR(T_1 - T_2)}{\\gamma - 1}',
    examTip: 'For expansion from the same initial state, the isotherm always lies above the adiabat on a P-V diagram.'
  },
  {
    id: 'q7',
    conceptId: 'second_law_heat_engines',
    title: 'Series Heat Engines with Equal Work Output',
    difficulty: 'IISER IAT Level',
    question: 'Two reversible Carnot engines operate in series between a source at T_1 = 900 K and a sink at T_3 = 400 K. The first engine rejects heat to an intermediate reservoir at T_2, which serves as the source for the second engine. If both engines produce equal mechanical work (W_1 = W_2), what is the temperature T_2 of the intermediate reservoir?',
    options: [
      { id: 'A', text: '650 K' },
      { id: 'B', text: '600 K' },
      { id: 'C', text: '700 K' },
      { id: 'D', text: '500 K' }
    ],
    correctAnswer: 'A',
    explanation: 'For Carnot engine 1: W_1 = Q_1 (1 - T_2 / T_1).\nHeat rejected by engine 1 to intermediate reservoir: Q_2 = Q_1 (T_2 / T_1).\nThis heat Q_2 enters engine 2: W_2 = Q_2 (1 - T_3 / T_2) = [Q_1 (T_2 / T_1)] * [(T_2 - T_3) / T_2] = Q_1 * (T_2 - T_3) / T_1.\nEquating work W_1 = W_2:\nQ_1 (1 - T_2 / T_1) = Q_1 (T_2 - T_3) / T_1\n(T_1 - T_2) / T_1 = (T_2 - T_3) / T_1\nT_1 - T_2 = T_2 - T_3\n2 T_2 = T_1 + T_3 ⇒ T_2 = (T_1 + T_3) / 2 = (900 + 400) / 2 = 650 K.',
    formulaUsed: 'T_2 = \\frac{T_1 + T_3}{2} \\quad (W_1 = W_2)',
    examTip: 'For equal WORK in series Carnot engines, T_2 is the arithmetic mean. For equal EFFICIENCY (η_1 = η_2), T_2 is the geometric mean: T_2 = √(T_1 T_3) = √(360000) = 600 K!'
  },
  {
    id: 'q8',
    conceptId: 'reversible_irreversible_processes',
    title: 'Entropy Generation in Insulated Free Expansion',
    difficulty: 'IISER IAT Level',
    question: 'Two moles of an ideal gas are enclosed in a rigid, thermally insulated vessel of volume V_1. A partition separating it from an evacuated chamber of volume V_1 is ruptured, allowing the gas to freely expand into total volume 2V_1. What is the total change in entropy of the universe ΔS_univ?',
    options: [
      { id: 'A', text: '2 R ln 2' },
      { id: 'B', text: '0 J/K' },
      { id: 'C', text: 'R ln 2' },
      { id: 'D', text: '-2 R ln 2' }
    ],
    correctAnswer: 'A',
    explanation: 'In free expansion into vacuum against zero external pressure:\nW = 0, Q = 0 (insulated) ⇒ ΔU = 0.\nFor an ideal gas, U = U(T), so ΔT = 0 (T_f = T_i = T).\nAlthough Q = 0, the process is HIGHLY IRREVERSIBLE, so ΔS is NOT zero!\nTo calculate ΔS_gas, replace the irreversible path with a reversible isothermal expansion between the same endpoints:\nΔS_gas = ∫ dQ_rev / T = (1/T) * (n R T ln(V_f / V_i)) = n R ln(2V_1 / V_1) = 2 R ln 2.\nBecause the vessel is insulated, no heat enters or leaves the surroundings: ΔS_surr = 0.\nTherefore: ΔS_univ = ΔS_gas + ΔS_surr = 2 R ln 2 > 0.',
    formulaUsed: '\\Delta S = n R \\ln(V_f/V_i)',
    examTip: 'Never say ΔS = 0 just because Q = 0. That is only true for REVERSIBLE adiabatic processes. Free expansion generates positive entropy in the universe.'
  },
  {
    id: 'q9',
    conceptId: 'carnot_engine_cycle',
    title: 'Increasing Carnot Efficiency: Source vs Sink',
    difficulty: 'IISER IAT Level',
    question: 'A Carnot engine has efficiency η = 40% when operating between a source at T_H and a sink at T_C = 300 K. To increase its efficiency to 50%, by how many Kelvin must the source temperature T_H be increased, assuming T_C remains constant at 300 K?',
    options: [
      { id: 'A', text: '100 K' },
      { id: 'B', text: '50 K' },
      { id: 'C', text: '150 K' },
      { id: 'D', text: '75 K' }
    ],
    correctAnswer: 'A',
    explanation: 'Initial state: η_1 = 1 - T_C / T_H1 = 0.40 ⇒ T_C / T_H1 = 0.60.\nT_H1 = 300 K / 0.60 = 500 K.\nTarget state: η_2 = 1 - T_C / T_H2 = 0.50 ⇒ T_C / T_H2 = 0.50.\nT_H2 = 300 K / 0.50 = 600 K.\nRequired increase: ΔT_H = T_H2 - T_H1 = 600 K - 500 K = 100 K.',
    formulaUsed: '\\eta = 1 - \\frac{T_C}{T_H}',
    examTip: 'Notice that decreasing T_C from 300 K to 250 K (a drop of only 50 K) would also achieve 50% efficiency! Lowering sink temperature is always twice as effective per degree as raising source temperature.'
  },
  {
    id: 'q10',
    conceptId: 'carnot_engine_cycle',
    title: 'Carnot Refrigerator Heat Expulsion & Work Input',
    difficulty: 'IISER IAT Level',
    question: 'A Carnot refrigerator operates between a freezing compartment at -13°C and room temperature at 27°C. In each cycle, it extracts 2600 J of heat from the freezing compartment. Find the work required per cycle and the heat rejected to the room.',
    options: [
      { id: 'A', text: 'W = 400 J, Q_H = 3000 J' },
      { id: 'B', text: 'W = 350 J, Q_H = 2950 J' },
      { id: 'C', text: 'W = 260 J, Q_H = 2860 J' },
      { id: 'D', text: 'W = 520 J, Q_H = 3120 J' }
    ],
    correctAnswer: 'A',
    explanation: 'Convert temperatures to Kelvin:\nT_C = -13 + 273 = 260 K.\nT_H = 27 + 273 = 300 K.\nFor a Carnot refrigerator:\nQ_H / Q_C = T_H / T_C ⇒ Q_H = Q_C * (T_H / T_C) = 2600 J * (300 / 260) = 3000 J.\nWork required: W = Q_H - Q_C = 3000 J - 2600 J = 400 J.\nCheck COP: β = Q_C / W = 2600 / 400 = 6.5. Theoretical COP = T_C / (T_H - T_C) = 260 / 40 = 6.5. Verified!',
    formulaUsed: '\\frac{Q_H}{Q_C} = \\frac{T_H}{T_C}, \\quad W = Q_H - Q_C',
    examTip: 'Always convert Celsius temperatures to absolute Kelvin before taking ratios.'
  },
  {
    id: 'q11',
    conceptId: 'thermodynamic_processes_pv',
    title: 'Molar Heat Capacity Along Polytropic Curve PV² = const',
    difficulty: 'IISER IAT Level',
    question: 'An ideal monatomic gas (C_v = 1.5 R) expands along the trajectory P V² = constant. What is the molar heat capacity C of the gas for this process?',
    options: [
      { id: 'A', text: '0.5 R' },
      { id: 'B', text: '2.5 R' },
      { id: 'C', text: '-0.5 R' },
      { id: 'D', text: '3.5 R' }
    ],
    correctAnswer: 'A',
    explanation: 'For a polytropic process P V^x = const, the molar heat capacity is given by:\nC = C_v + R / (1 - x).\nHere x = 2. For a monatomic gas, C_v = 1.5 R.\nC = 1.5 R + R / (1 - 2) = 1.5 R + R / (-1) = 1.5 R - R = 0.5 R.',
    formulaUsed: 'C = C_v + \\frac{R}{1 - x}',
    examTip: 'If x were between 1 and γ (e.g. x = 1.2 for monatomic where γ = 1.67), C would be negative! A negative heat capacity means the gas temperature decreases even while heat is added, because work done exceeds heat input.'
  },
  {
    id: 'q12',
    conceptId: 'first_law_thermodynamics',
    title: 'Constant-Pressure Heat Partitioning Fraction',
    difficulty: 'IISER IAT Level',
    question: 'When one mole of a rigid diatomic gas (γ = 7/5) is heated at constant pressure, what fraction of the total heat supplied is converted into external expansion work?',
    options: [
      { id: 'A', text: '2/7 (~28.6%)' },
      { id: 'B', text: '5/7 (~71.4%)' },
      { id: 'C', text: '2/5 (40.0%)' },
      { id: 'D', text: '1/7 (~14.3%)' }
    ],
    correctAnswer: 'A',
    explanation: 'At constant pressure:\nTotal heat supplied: Q = n C_p ΔT.\nWork done: W = P ΔV = n R ΔT.\nFraction converted to work: W / Q = (n R ΔT) / (n C_p ΔT) = R / C_p.\nSince C_p - C_v = R ⇒ R / C_p = (C_p - C_v) / C_p = 1 - 1/γ.\nFor rigid diatomic gas with γ = 7/5:\nW / Q = 1 - 5/7 = 2/7 ≈ 28.57%.\nThe remaining 5/7 (71.43%) goes into increasing the internal energy ΔU.',
    formulaUsed: '\\frac{W}{Q} = 1 - \\frac{1}{\\gamma} = \\frac{R}{C_p}',
    examTip: 'Remember the universal partition for isobaric heating: Fraction to internal energy = 1/γ; Fraction to external work = 1 - 1/γ.'
  }
];

export const CONCEPT_MAP_DATA = {
  nodes: [
    { id: 'zeroth_law', label: 'Zeroth Law & Temperature', group: 'Foundations', x: 120, y: 150 },
    { id: 'internal_energy', label: 'Internal Energy U(T)', group: 'Foundations', x: 260, y: 150 },
    { id: 'work_heat', label: 'Heat Q & Work W', group: 'Foundations', x: 260, y: 260 },
    { id: 'first_law', label: 'First Law (ΔU = Q - W)', group: 'Conservation', x: 400, y: 200 },
    { id: 'specific_heats', label: 'Specific Heats C_v, C_p, γ', group: 'Properties', x: 400, y: 80 },
    { id: 'state_vars', label: 'State Variables & P-V-T', group: 'Properties', x: 540, y: 80 },
    { id: 'processes', label: 'Thermodynamic Processes', group: 'Processes', x: 540, y: 200 },
    { id: 'second_law', label: 'Second Law & Clausius', group: 'Limits', x: 680, y: 200 },
    { id: 'reversibility', label: 'Reversibility & Entropy', group: 'Limits', x: 680, y: 310 },
    { id: 'carnot_engine', label: 'Carnot Engine (η_max)', group: 'Engines', x: 820, y: 200 }
  ],
  links: [
    { from: 'zeroth_law', to: 'internal_energy', label: 'Defines T' },
    { from: 'internal_energy', to: 'first_law', label: 'State Function U' },
    { from: 'work_heat', to: 'first_law', label: 'Path Quantities' },
    { from: 'first_law', to: 'specific_heats', label: 'Mayer Relation' },
    { from: 'specific_heats', to: 'processes', label: 'Adiabatic γ' },
    { from: 'state_vars', to: 'processes', label: 'P-V Paths' },
    { from: 'first_law', to: 'processes', label: 'Governs Paths' },
    { from: 'processes', to: 'second_law', label: 'Cycle Direction' },
    { from: 'second_law', to: 'reversibility', label: 'Dissipation' },
    { from: 'reversibility', to: 'carnot_engine', label: 'Reversible Cycle' },
    { from: 'second_law', to: 'carnot_engine', label: 'Carnot Limit' }
  ]
};

export const REVISION_NOTES_DATA = [
  {
    title: 'Zeroth Law & Thermal Equilibrium',
    summary: 'Establishes temperature as a transitive scalar state function. If T_A = T_C and T_B = T_C, then T_A = T_B. Two bodies in thermal contact reach a shared equilibrium temperature without net heat flow.',
    points: [
      'Thermal equilibrium means no net heat exchange (dQ/dt = 0).',
      'Does not require equal masses, equal internal energies, or equal pressures.',
      'Mixture formula for insulated contact: T_f = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂).'
    ]
  },
  {
    title: 'Work and Sign Conventions',
    summary: 'Thermodynamic work represents boundary energy transfer driven by pressure through volume displacement: W = ∫ P dV.',
    points: [
      'Work done BY the gas (expansion, dV > 0) is POSITIVE: W > 0.',
      'Work done ON the gas (compression, dV < 0) is NEGATIVE: W < 0.',
      'Heat absorbed BY the system is POSITIVE (Q > 0); expelled is NEGATIVE (Q < 0).',
      'Work is path dependent; it equals the signed area under the P-V trajectory.'
    ]
  },
  {
    title: 'First Law of Thermodynamics',
    summary: 'The universal law of conservation of energy: ΔU = Q - W, or Q = ΔU + W.',
    points: [
      'U is a state function: ∮ dU = 0 for any closed cycle.',
      'Q and W are path functions: ∮ δQ = ∮ δW ≠ 0.',
      'Isochoric (V = const): W = 0 ⇒ Q = ΔU = nC_v ΔT.',
      'Adiabatic (Q = 0): W = -ΔU = -nC_v ΔT (expansion cools).',
      'Isothermal ideal gas (T = const): ΔU = 0 ⇒ Q = W = nRT ln(V_f / V_i).',
      'Cyclic process: ΔU_cycle = 0 ⇒ Q_net = W_net.'
    ]
  },
  {
    title: 'Specific Heat Capacities of Gases',
    summary: 'Gases expand significantly upon heating, requiring more energy at constant pressure than at constant volume.',
    points: [
      'Mayer equation: C_p - C_v = R (molar) and c_p - c_v = R/M (mass-specific).',
      'Monatomic (f = 3): C_v = 3R/2, C_p = 5R/2, γ = 5/3 ≈ 1.67.',
      'Diatomic (f = 5 at room temp): C_v = 5R/2, C_p = 7R/2, γ = 7/5 = 1.40.',
      'Gas mixture: C_{v,mix} = Σ n_i C_{vi} / Σ n_i, γ_{mix} = Σ n_i C_{pi} / Σ n_i C_{vi}.'
    ]
  },
  {
    title: 'Thermodynamic Processes & P-V Curves',
    summary: 'Comparison of the four standard paths and general polytropic trajectories PV^x = const.',
    points: [
      'Slope of adiabat on P-V is γ times steeper than isotherm: (dP/dV)_ad = γ (dP/dV)_iso.',
      'Adiabatic relations: PV^γ = const, TV^(γ-1) = const, T^γ P^(1-γ) = const.',
      'Clockwise P-V cycle delivers positive work (heat engine); counterclockwise absorbs work (refrigerator).',
      'In isobaric heating, fraction of heat converted to work is 1 - 1/γ.'
    ]
  },
  {
    title: 'Second Law of Thermodynamics',
    summary: 'Sets the irreversible arrow of time and prohibits 100% conversion of heat into work in a cycle.',
    points: [
      'Kelvin-Planck: No cyclic engine can convert 100% of absorbed heat into work (rejecting zero heat).',
      'Clausius: Heat cannot spontaneously flow from cold to hot without external work.',
      'Equivalence: Violating Kelvin-Planck allows constructing a device that violates Clausius, and vice versa.',
      'Heat engine efficiency: η = W / Q_H = 1 - Q_C / Q_H < 1.'
    ]
  },
  {
    title: 'Reversibility & Entropy',
    summary: 'Distinguishes idealized frictionless quasi-static paths from natural spontaneous processes.',
    points: [
      'Quasi-static is NOT necessarily reversible (e.g., slow motion with friction is irreversible).',
      'Free expansion into vacuum: Q = 0, W = 0, ΔU = 0, ΔT = 0, but ΔS_univ = nR ln(V_f/V_i) > 0.',
      'Clausius entropy: dS = δQ_rev / T. For any spontaneous natural process, ΔS_universe > 0.'
    ]
  },
  {
    title: 'Carnot Engine & Maximum Efficiency',
    summary: 'The ultimate theoretical reversible ceiling for heat engines and cooling cycles.',
    points: [
      'Four stages: Isothermal expansion (T_H), Adiabatic expansion (T_H → T_C), Isothermal compression (T_C), Adiabatic compression (T_C → T_H).',
      'Reversible heat ratio: Q_C / Q_H = T_C / T_H.',
      'Carnot efficiency: η_Carnot = 1 - T_C / T_H (temperatures strictly in Kelvin).',
      'Carnot refrigerator COP: β = T_C / (T_H - T_C).',
      'Lowering sink temperature T_C increases efficiency more effectively than raising source temperature T_H by the same ΔT.'
    ]
  }
];
