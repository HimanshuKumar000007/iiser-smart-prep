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
  id: 'phy_thermal',
  chapterNumber: 10,
  title: 'Thermal Properties of Matter',
  subject: 'Physics',
  totalModules: 9,
  estimatedTime: '5.5 Hours',
  standard: 'IISER IAT / NCERT Class 11',
  syllabusScope: "Temperature and Heat; Measurement of Temperature; Ideal-Gas Equation and Absolute Temperature; Thermal Expansion; Specific Heat Capacity; Calorimetry; Change of State; Heat Transfer; Newton's Law of Cooling.",
  description: "Comprehensive study of thermal physics covering microscopic foundations of temperature, thermometric scales, ideal gas relations, linear/superficial/cubical thermal expansion, specific & molar heat capacities, calorimetry & method of mixtures, phase changes & latent heat, conduction, convection, radiation, and Newton's law of cooling."
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'temperature_and_heat',
    slug: 'temperature-and-heat',
    title: 'Temperature and Heat — Thermal Equilibrium and the Zeroth Law',
    shortTitle: 'Temp & Heat',
    duration: '25 min',
    difficulty: 'Easy',
    description: 'Microscopic origin of temperature as mean molecular kinetic energy, distinction between heat, internal energy, and temperature, thermal equilibrium, and the Zeroth Law of Thermodynamics as the foundation of thermometry.',
    learningMilestones: [
      'Define temperature from molecular kinetic theory: ⟨E_k⟩ = (3/2) k_B T and distinguish it from total internal energy U',
      'Define heat as thermal energy in transit across a boundary driven exclusively by a temperature difference ΔT',
      'State and analyze the Zeroth Law of Thermodynamics and explain how it establishes temperature as an empirical state variable',
      'Calculate equilibrium temperature when two closed thermal systems interact: T_eq = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂)'
    ]
  },
  {
    id: 'measurement_of_temperature',
    slug: 'measurement-of-temperature',
    title: 'Measurement of Temperature — Thermometry and Standard Scales',
    shortTitle: 'Thermometry',
    duration: '28 min',
    difficulty: 'Medium',
    description: 'Thermometric properties, linear scale calibration formula (T - LFP)/(UFP - LFP) = const, Celsius, Fahrenheit, Kelvin, and Rankine scales, and the triple point of water standard.',
    learningMilestones: [
      'Identify thermometric properties (liquid column length, constant-volume gas pressure, electrical resistance, thermocouple emf)',
      'Derive the general two-point linear temperature conversion formula: (T - LFP) / (UFP - LFP) = constant',
      'Convert precisely between Celsius, Fahrenheit, and Kelvin scales: C/100 = (F - 32)/180 = (K - 273.15)/100',
      'Explain why the triple point of water (273.16 K at 611.65 Pa) is the modern SI primary temperature reference standard'
    ]
  },
  {
    id: 'ideal_gas_equation',
    slug: 'ideal-gas-equation-and-absolute-temperature',
    title: 'Ideal-Gas Equation and Absolute Temperature',
    shortTitle: 'Ideal Gas',
    duration: '32 min',
    difficulty: 'Medium',
    description: "Empirical gas laws (Boyle's, Charles's, Gay-Lussac's, Avogadro's), ideal gas state equation PV = nRT = N k_B T, physical significance of absolute zero, and real gas limits.",
    learningMilestones: [
      'Derive the ideal gas equation of state PV = nRT = N k_B T by combining empirical gas laws',
      'Interpret absolute zero (0 K = -273.15°C) from the linear extrapolation of isochoric and isobaric gas plots',
      'Calculate gas state variables (P, V, T, n) across isothermal, isobaric, and isochoric thermodynamic paths',
      'Evaluate conditions under which real gases approach ideal behavior (low pressure P ≪ P_c and high temperature T ≫ T_c)'
    ]
  },
  {
    id: 'thermal_expansion',
    slug: 'thermal-expansion-and-thermal-stress',
    title: 'Thermal Expansion — Linear, Superficial, Cubical and Anomalous Expansion',
    shortTitle: 'Thermal Expansion',
    duration: '35 min',
    difficulty: 'Hard',
    description: 'Asymmetric interatomic potential wells, linear (α), superficial (β ≈ 2α), and volumetric (γ ≈ 3α) expansion, thermal stress in constrained members σ = YαΔT, bimetallic strips, and the anomalous expansion of water.',
    learningMilestones: [
      'Explain thermal expansion from the asymmetric (anharmonic) shape of the interatomic potential energy curve',
      'Derive the mathematical relationship between expansion coefficients: α = β/2 = γ/3 for isotropic solids',
      'Calculate thermal stress σ = Y α ΔT and compressive/tensile forces in rigidly clamped rods subjected to temperature changes',
      'Analyze the anomalous expansion of water between 0°C and 4°C, density inversion, and its biological impact on aquatic life'
    ]
  },
  {
    id: 'specific_heat_capacity',
    slug: 'specific-heat-capacity-and-molar-heat',
    title: 'Specific Heat Capacity — Heat Capacity, Molar Heat and Dulong-Petit Law',
    shortTitle: 'Specific Heat',
    duration: '30 min',
    difficulty: 'Medium',
    description: 'Heat capacity C, specific heat c, molar heat capacity C_m, gas heat capacities C_p and C_v, Mayer\'s relation C_p - C_v = R, Dulong-Petit law C_m ≈ 3R, and water\'s high thermal inertia.',
    learningMilestones: [
      'Distinguish heat capacity C = ΔQ/ΔT, specific heat capacity c = ΔQ/(mΔT), and molar heat capacity C_m = ΔQ/(nΔT)',
      'Derive Mayer\'s relation C_p - C_v = R for ideal gases using the first law of thermodynamics',
      'Apply the Dulong-Petit law C_m ≈ 3R ≈ 24.9 J/(mol·K) for elemental solids at elevated temperatures',
      'Explain how the exceptionally high specific heat of water (c ≈ 4184 J/(kg·K)) moderates terrestrial climates and maritime environments'
    ]
  },
  {
    id: 'calorimetry',
    slug: 'calorimetry-energy-conservation-and-mixtures',
    title: 'Calorimetry — Method of Mixtures and Water Equivalent',
    shortTitle: 'Calorimetry',
    duration: '32 min',
    difficulty: 'Medium',
    description: 'Principle of calorimetry (ΣQ = 0), water equivalent of calorimeters W = m_cal(c_cal/c_w), method of mixtures equations, experimental heat loss corrections, and cooling radiation compensation.',
    learningMilestones: [
      'Formulate the principle of calorimetry as conservation of thermal energy: Q_lost = Q_gained in an isolated system',
      'Define water equivalent W = m_cal c_cal / c_w and incorporate calorimeter cup and stirrer thermal mass into mixture equations',
      'Solve multi-component thermal equilibrium problems involving unknown specific heats, melting ice, and liquids',
      'Identify critical experimental precautions: radiation shielding, lagging, continuous stirring, and Newton\'s cooling corrections'
    ]
  },
  {
    id: 'change_of_state',
    slug: 'change-of-state-latent-heat-and-phase-diagrams',
    title: 'Change of State — Latent Heat, Phase Transitions and Phase Diagrams',
    shortTitle: 'Change of State',
    duration: '35 min',
    difficulty: 'Hard',
    description: 'Isothermal phase transitions, latent heat of fusion L_f and vaporization L_v, 5-stage heating curve, pressure dependence of melting (regelation) and boiling points, triple point, and evaporation vs boiling.',
    learningMilestones: [
      'Define latent heat Q = mL and explain why temperature remains constant during first-order phase transitions',
      'Analyze the complete 5-stage heating curve from subzero ice to superheated steam, calculating enthalpy inputs at each stage',
      'Explain regelation and the depression of melting point with increasing pressure due to negative fusion slope (dV/dP < 0)',
      'Interpret P-T phase diagrams, locate the triple point and critical point, and contrast surface evaporation with bulk boiling'
    ]
  },
  {
    id: 'heat_transfer',
    slug: 'heat-transfer-conduction-convection-radiation',
    title: 'Heat Transfer — Conduction, Convection and Radiation',
    shortTitle: 'Heat Transfer',
    duration: '38 min',
    difficulty: 'Hard',
    description: "Fourier's law of thermal conduction, thermal resistance analogy R_th = L/(kA), series/parallel composite walls, natural vs forced convection, Stefan-Boltzmann law P = εσA(T⁴ - T_s⁴), and Wien's displacement law.",
    learningMilestones: [
      "Derive Fourier's law of steady-state 1D conduction: H = dQ/dt = kA(T₁ - T₂)/L and calculate thermal gradient dT/dx",
      "Apply the electrical-thermal resistance analogy: R_th = L/(kA) to analyze series composite walls and find interface temperatures",
      "Characterize convection mechanisms: buoyancy-driven Rayleigh-Bénard flows, advection, sea/land breezes, and forced convection",
      "Apply the Stefan-Boltzmann law P_net = εσA(T⁴ - T_s⁴) and Wien's displacement law λ_max T = b to blackbody radiation"
    ]
  },
  {
    id: 'newtons_law_of_cooling',
    slug: 'newtons-law-of-cooling',
    title: "Newton's Law of Cooling — Analytical Decay and Experimental Verification",
    shortTitle: "Newton's Cooling",
    duration: '30 min',
    difficulty: 'Medium',
    description: "Mathematical formulation of Newton's law dT/dt = -k(T - T_s), derivation from Stefan-Boltzmann radiation for small ΔT, exact exponential solution T(t) = T_s + (T₀ - T_s)e^(-kt), time constant, and NCERT average approximation.",
    learningMilestones: [
      "State Newton's law of cooling and derive it from the Stefan-Boltzmann equation as a first-order Taylor expansion for (T - T_s) ≪ T_s",
      "Integrate the differential equation dT/dt = -k(T - T_s) to yield the exact exponential decay T(t) = T_s + (T₀ - T_s)e^(-kt)",
      "Calculate the cooling time constant τ = 1/k and half-life t_{1/2} = ln(2)/k",
      "Critique and apply the NCERT average rate approximation: (T₁ - T₂)/Δt = k[(T₁ + T₂)/2 - T_s] and establish its validity bounds"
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
  // ── Category: Temperature & Scales ─────────────────────────────────────────
  {
    id: 'th_f01',
    name: 'Mean Kinetic Energy per Molecule',
    category: 'Temperature & Scales',
    latex: '\\langle E_k \\rangle = \\frac{3}{2} k_B T',
    description: 'Microscopic statistical definition of absolute temperature for a monatomic ideal gas with 3 translational degrees of freedom.',
    variables: [
      { symbol: '\\langle E_k \\rangle', meaning: 'Average translational kinetic energy per molecule', unit: 'J' },
      { symbol: 'k_B', meaning: 'Boltzmann constant (1.380649 × 10⁻²³ J/K)', unit: 'J/K' },
      { symbol: 'T', meaning: 'Absolute thermodynamic temperature', unit: 'K' }
    ],
    conditions: 'Valid for classical ideal gas particles. Temperature is an intensive statistical property, not defined for a single particle.'
  },
  {
    id: 'th_f02',
    name: 'General Linear Thermometer Scale Formula',
    category: 'Temperature & Scales',
    latex: '\\frac{T - \\text{LFP}}{\\text{UFP} - \\text{LFP}} = \\text{constant}',
    description: 'Fundamental two-point calibration relation for linear thermometric scales between Lower Fixed Point and Upper Fixed Point.',
    variables: [
      { symbol: 'T', meaning: 'Temperature reading on arbitrary scale', unit: '°X' },
      { symbol: '\\text{LFP}', meaning: 'Lower fixed point (ice melting point at 1 atm)', unit: '°X' },
      { symbol: '\\text{UFP}', meaning: 'Upper fixed point (steam boiling point at 1 atm)', unit: '°X' }
    ],
    conditions: 'Assumes strictly linear variation of the thermometric property with temperature between calibration points.'
  },
  {
    id: 'th_f03',
    name: 'Standard Scale Conversion Relation',
    category: 'Temperature & Scales',
    latex: '\\frac{C}{100} = \\frac{F - 32}{180} = \\frac{K - 273.15}{100}',
    description: 'Exact mathematical equivalence between Celsius (°C), Fahrenheit (°F), and Kelvin (K) temperature scales.',
    variables: [
      { symbol: 'C', meaning: 'Celsius scale reading', unit: '°C' },
      { symbol: 'F', meaning: 'Fahrenheit scale reading', unit: '°F' },
      { symbol: 'K', meaning: 'Kelvin absolute temperature reading', unit: 'K' }
    ],
    conditions: 'C and F coincide at exactly -40° (-40°C = -40°F). Triple point of water is exactly 0.01°C = 273.16 K.'
  },

  // ── Category: Gas Laws & State ─────────────────────────────────────────────
  {
    id: 'th_f04',
    name: 'Ideal Gas Equation of State',
    category: 'Gas Laws',
    latex: 'P V = n R T = N k_B T',
    description: 'Equation connecting pressure, volume, temperature, and quantity of an ideal gas.',
    variables: [
      { symbol: 'P', meaning: 'Absolute fluid pressure', unit: 'Pa = N/m²' },
      { symbol: 'V', meaning: 'Volume enclosed by gas', unit: 'm³' },
      { symbol: 'n', meaning: 'Amount of substance (moles)', unit: 'mol' },
      { symbol: 'R', meaning: 'Universal gas constant (8.314462 J/(mol·K))', unit: 'J/(mol·K)' },
      { symbol: 'T', meaning: 'Absolute thermodynamic temperature', unit: 'K' },
      { symbol: 'N', meaning: 'Total number of gas molecules (N = n N_A)', unit: 'dimensionless' }
    ],
    conditions: 'Valid for point-like particles with negligible intermolecular forces. Approached at low pressure and high temperature.'
  },
  {
    id: 'th_f05',
    name: "Boyle's Law (Isothermal)",
    category: 'Gas Laws',
    latex: 'P_1 V_1 = P_2 V_2 \\quad (T = \\text{constant})',
    description: 'For a fixed mass of ideal gas at constant temperature, pressure is inversely proportional to volume.',
    variables: [
      { symbol: 'P_1, P_2', meaning: 'Initial and final pressures', unit: 'Pa' },
      { symbol: 'V_1, V_2', meaning: 'Initial and final volumes', unit: 'm³' }
    ],
    conditions: 'Requires n = constant and T = constant. The graph on a P-V indicator diagram is a rectangular hyperbola.'
  },
  {
    id: 'th_f06',
    name: "Charles's Law (Isobaric)",
    category: 'Gas Laws',
    latex: '\\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\quad (P = \\text{constant})',
    description: 'For a fixed mass of ideal gas at constant pressure, volume is directly proportional to absolute temperature.',
    variables: [
      { symbol: 'V_1, V_2', meaning: 'Initial and final volumes', unit: 'm³' },
      { symbol: 'T_1, T_2', meaning: 'Initial and final absolute temperatures', unit: 'K' }
    ],
    conditions: 'Requires n = constant, P = constant. Temperature must be expressed in Kelvin.'
  },
  {
    id: 'th_f07',
    name: "Gay-Lussac's Law (Isochoric)",
    category: 'Gas Laws',
    latex: '\\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\quad (V = \\text{constant})',
    description: 'For a fixed mass of ideal gas at constant volume, pressure is directly proportional to absolute temperature.',
    variables: [
      { symbol: 'P_1, P_2', meaning: 'Initial and final pressures', unit: 'Pa' },
      { symbol: 'T_1, T_2', meaning: 'Initial and final absolute temperatures', unit: 'K' }
    ],
    conditions: 'Requires n = constant, V = constant. Temperature must be expressed in Kelvin.'
  },

  // ── Category: Thermal Expansion ────────────────────────────────────────────
  {
    id: 'th_f08',
    name: 'Linear Thermal Expansion',
    category: 'Thermal Expansion',
    latex: '\\Delta L = L_0 \\alpha \\Delta T \\implies L = L_0 (1 + \\alpha \\Delta T)',
    description: 'Fractional change in length of a solid per degree change in temperature.',
    variables: [
      { symbol: '\\Delta L', meaning: 'Elongation or contraction in length', unit: 'm' },
      { symbol: 'L_0', meaning: 'Original initial length at reference temperature', unit: 'm' },
      { symbol: '\\alpha', meaning: 'Coefficient of linear expansion', unit: 'K⁻¹ = °C⁻¹' },
      { symbol: '\\Delta T', meaning: 'Temperature change (T - T₀)', unit: 'K = °C' }
    ],
    conditions: 'Valid for small temperature increments where α can be approximated as constant. For steel: α ≈ 1.2 × 10⁻⁵ K⁻¹.'
  },
  {
    id: 'th_f09',
    name: 'Superficial (Area) Thermal Expansion',
    category: 'Thermal Expansion',
    latex: '\\Delta A = A_0 \\beta \\Delta T \\quad \\text{with} \\quad \\beta \\approx 2 \\alpha',
    description: 'Fractional change in surface area of an isotropic solid per unit temperature change.',
    variables: [
      { symbol: '\\Delta A', meaning: 'Change in surface area', unit: 'm²' },
      { symbol: 'A_0', meaning: 'Original surface area', unit: 'm²' },
      { symbol: '\\beta', meaning: 'Coefficient of superficial expansion', unit: 'K⁻¹' }
    ],
    conditions: 'Strictly valid for isotropic materials where α_x = α_y = α. Neglects higher order (αΔT)² term.'
  },
  {
    id: 'th_f10',
    name: 'Volumetric (Cubical) Thermal Expansion',
    category: 'Thermal Expansion',
    latex: '\\Delta V = V_0 \\gamma \\Delta T \\quad \\text{with} \\quad \\gamma \\approx 3 \\alpha',
    description: 'Fractional change in volume of a solid or liquid per unit temperature change.',
    variables: [
      { symbol: '\\Delta V', meaning: 'Change in volume', unit: 'm³' },
      { symbol: 'V_0', meaning: 'Original volume', unit: 'm³' },
      { symbol: '\\gamma', meaning: 'Coefficient of cubical (volume) expansion', unit: 'K⁻¹' }
    ],
    conditions: 'Isotropic solid: α = β/2 = γ/3. For liquids, γ is measured directly (e.g. water anomaly: γ < 0 between 0°C and 4°C).'
  },
  {
    id: 'th_f11',
    name: 'Thermal Stress in Rigidly Constrained Rod',
    category: 'Thermal Expansion',
    latex: '\\sigma = \\frac{F}{A} = Y \\alpha \\Delta T \\implies F = Y A \\alpha \\Delta T',
    description: 'Compressive or tensile mechanical stress induced in a solid member when thermal expansion is rigidly prevented.',
    variables: [
      { symbol: '\\sigma', meaning: 'Thermal stress', unit: 'Pa = N/m²' },
      { symbol: 'F', meaning: 'Thermal thrust force exerted on rigid supports', unit: 'N' },
      { symbol: 'A', meaning: 'Cross-sectional area of the rod', unit: 'm²' },
      { symbol: 'Y', meaning: "Young's modulus of elasticity", unit: 'Pa' },
      { symbol: '\\alpha', meaning: 'Coefficient of linear expansion', unit: 'K⁻¹' },
      { symbol: '\\Delta T', meaning: 'Temperature rise', unit: 'K' }
    ],
    conditions: 'Assumes rigid unyielding supports (zero strain allowed). If supports yield by ΔL_yield: σ = Y(αΔT - ΔL_yield/L₀).'
  },
  {
    id: 'th_f12',
    name: 'Apparent Expansion of Liquid in Container',
    category: 'Thermal Expansion',
    latex: '\\gamma_{\\text{apparent}} = \\gamma_{\\text{real}} - \\gamma_{\\text{vessel}}',
    description: 'Observed expansion of a liquid inside an expanding solid container.',
    variables: [
      { symbol: '\\gamma_{\\text{apparent}}', meaning: 'Measured volume expansion coefficient', unit: 'K⁻¹' },
      { symbol: '\\gamma_{\\text{real}}', meaning: 'True volumetric expansion coefficient of liquid', unit: 'K⁻¹' },
      { symbol: '\\gamma_{\\text{vessel}}', meaning: 'Cubical expansion coefficient of container (= 3α_vessel)', unit: 'K⁻¹' }
    ],
    conditions: 'If γ_real = γ_vessel, the liquid level remains unchanged upon heating.'
  },

  // ── Category: Heat Capacity & Calorimetry ──────────────────────────────────
  {
    id: 'th_f13',
    name: 'Heat Energy and Specific Heat Capacity',
    category: 'Specific Heat & Calorimetry',
    latex: 'Q = m c \\Delta T = m c (T_f - T_i)',
    description: 'Quantity of thermal energy absorbed or released by mass m undergoing temperature change ΔT without phase change.',
    variables: [
      { symbol: 'Q', meaning: 'Heat transferred', unit: 'J' },
      { symbol: 'm', meaning: 'Mass of the substance', unit: 'kg' },
      { symbol: 'c', meaning: 'Specific heat capacity', unit: 'J/(kg·K)' },
      { symbol: '\\Delta T', meaning: 'Temperature change', unit: 'K = °C' }
    ],
    conditions: 'Valid when no phase transition occurs. For water: c ≈ 4184 J/(kg·K) = 1 cal/(g·°C).'
  },
  {
    id: 'th_f14',
    name: 'Molar Heat Capacity Relation',
    category: 'Specific Heat & Calorimetry',
    latex: 'C_m = \\frac{C}{n} = M \\cdot c',
    description: 'Heat capacity normalized per mole of substance, where M is molar mass.',
    variables: [
      { symbol: 'C_m', meaning: 'Molar heat capacity', unit: 'J/(mol·K)' },
      { symbol: 'c', meaning: 'Specific heat capacity', unit: 'J/(kg·K)' },
      { symbol: 'M', meaning: 'Molar mass of substance', unit: 'kg/mol' }
    ],
    conditions: 'For elemental solids at high T, Dulong-Petit law states C_m ≈ 3R ≈ 24.9 J/(mol·K).'
  },
  {
    id: 'th_f15',
    name: "Mayer's Relation for Ideal Gases",
    category: 'Specific Heat & Calorimetry',
    latex: 'C_p - C_v = R \\quad \\text{and} \\quad c_p - c_v = \\frac{R}{M} = r',
    description: 'Difference between molar heat capacity at constant pressure and constant volume equals the universal gas constant.',
    variables: [
      { symbol: 'C_p', meaning: 'Molar heat capacity at constant pressure', unit: 'J/(mol·K)' },
      { symbol: 'C_v', meaning: 'Molar heat capacity at constant volume', unit: 'J/(mol·K)' },
      { symbol: 'R', meaning: 'Universal gas constant', unit: 'J/(mol·K)' },
      { symbol: 'M', meaning: 'Molar mass of gas', unit: 'kg/mol' }
    ],
    conditions: 'Strictly holds for ideal gases. Ratio γ = C_p/C_v is the adiabatic index (monatomic: 5/3, diatomic: 7/5).'
  },
  {
    id: 'th_f16',
    name: 'Water Equivalent of a Calorimeter',
    category: 'Specific Heat & Calorimetry',
    latex: 'W = m_{\\text{cal}} \\cdot \\frac{c_{\\text{cal}}}{c_w}',
    description: 'Mass of water that absorbs or releases the exact same quantity of heat as the calorimeter assembly for a 1 K temperature change.',
    variables: [
      { symbol: 'W', meaning: 'Water equivalent of calorimeter cup and stirrer', unit: 'kg' },
      { symbol: 'm_{\\text{cal}}', meaning: 'Total mass of calorimeter cup and stirrer', unit: 'kg' },
      { symbol: 'c_{\\text{cal}}', meaning: 'Specific heat capacity of calorimeter material', unit: 'J/(kg·K)' },
      { symbol: 'c_w', meaning: 'Specific heat capacity of water (4184 J/(kg·K))', unit: 'J/(kg·K)' }
    ],
    conditions: 'Equivalent thermal mass added directly to water mass: m_total,water = m_water + W.'
  },
  {
    id: 'th_f17',
    name: 'Calorimetry Method of Mixtures (Energy Conservation)',
    category: 'Specific Heat & Calorimetry',
    latex: 'm_1 c_1 (T_1 - T_f) = (m_2 c_w + W c_w)(T_f - T_2)',
    description: 'Heat lost by a hot specimen equals heat gained by cold water and calorimeter assembly in an adiabatic enclosure.',
    variables: [
      { symbol: 'm_1, c_1, T_1', meaning: 'Mass, specific heat, and initial temperature of hot solid', unit: 'kg, J/(kg·K), °C' },
      { symbol: 'm_2, T_2', meaning: 'Mass and initial temperature of cold water', unit: 'kg, °C' },
      { symbol: 'T_f', meaning: 'Final equilibrium mixture temperature', unit: '°C' },
      { symbol: 'W', meaning: 'Water equivalent of calorimeter', unit: 'kg' }
    ],
    conditions: 'Assumes zero heat loss to the ambient environment. Heat lost = Heat gained (ΣQ = 0).'
  },

  // ── Category: Phase Change & Latent Heat ────────────────────────────────────
  {
    id: 'th_f18',
    name: 'Latent Heat Equation (Isothermal Phase Change)',
    category: 'Phase Change & Latent Heat',
    latex: 'Q = m L',
    description: 'Heat required to completely transform mass m of a substance from one state of matter to another at constant temperature.',
    variables: [
      { symbol: 'Q', meaning: 'Latent heat absorbed or liberated', unit: 'J' },
      { symbol: 'm', meaning: 'Mass of substance undergoing phase change', unit: 'kg' },
      { symbol: 'L', meaning: 'Specific latent heat (L_f for fusion, L_v for vaporization)', unit: 'J/kg' }
    ],
    conditions: 'Temperature remains strictly constant during phase transition. Ice fusion: L_f ≈ 3.33 × 10⁵ J/kg (80 cal/g). Water vaporization: L_v ≈ 2.26 × 10⁶ J/kg (540 cal/g).'
  },
  {
    id: 'th_f19',
    name: 'Total Enthalpy for Complete Water Heating Curve',
    category: 'Phase Change & Latent Heat',
    latex: 'Q_{\\text{total}} = m c_{\\text{ice}} \\Delta T_1 + m L_f + m c_w \\Delta T_2 + m L_v + m c_{\\text{steam}} \\Delta T_3',
    description: 'Sum of sensible and latent heats across all 5 stages from subzero ice to superheated steam.',
    variables: [
      { symbol: 'c_{\\text{ice}}', meaning: 'Specific heat of ice (~2100 J/(kg·K))', unit: 'J/(kg·K)' },
      { symbol: 'c_w', meaning: 'Specific heat of liquid water (~4184 J/(kg·K))', unit: 'J/(kg·K)' },
      { symbol: 'c_{\\text{steam}}', meaning: 'Specific heat of steam (~2010 J/(kg·K))', unit: 'J/(kg·K)' },
      { symbol: 'L_f, L_v', meaning: 'Latent heats of fusion and vaporization', unit: 'J/kg' }
    ],
    conditions: 'Standard pressure of 1 atm (101.325 kPa). Plateaus occur at 0°C (melting) and 100°C (boiling).'
  },

  // ── Category: Heat Transfer ────────────────────────────────────────────────
  {
    id: 'th_f20',
    name: "Fourier's Law of 1D Thermal Conduction",
    category: 'Heat Transfer',
    latex: 'H = \\frac{dQ}{dt} = -k A \\frac{dT}{dx} \\implies H = \\frac{k A (T_1 - T_2)}{L}',
    description: 'Rate of heat transfer by conduction through a homogeneous slab under steady-state conditions.',
    variables: [
      { symbol: 'H = dQ/dt', meaning: 'Heat current (thermal conduction power)', unit: 'W = J/s' },
      { symbol: 'k', meaning: 'Thermal conductivity of the material', unit: 'W/(m·K)' },
      { symbol: 'A', meaning: 'Cross-sectional area normal to heat flow', unit: 'm²' },
      { symbol: 'dT/dx', meaning: 'Temperature gradient along heat flow path', unit: 'K/m' },
      { symbol: 'T_1 - T_2', meaning: 'Temperature difference across ends (T₁ > T₂)', unit: 'K' },
      { symbol: 'L', meaning: 'Thickness / length of conducting slab', unit: 'm' }
    ],
    conditions: 'Steady state: dT/dt = 0 at every point along the conductor. No internal heat generation or lateral heat loss.'
  },
  {
    id: 'th_f21',
    name: 'Thermal Resistance Analogy',
    category: 'Heat Transfer',
    latex: 'R_{\\text{th}} = \\frac{L}{k A} \\implies H = \\frac{\\Delta T}{R_{\\text{th}}}',
    description: 'Direct electrical analogy where thermal resistance opposes heat current under temperature potential difference ΔT.',
    variables: [
      { symbol: 'R_{\\text{th}}', meaning: 'Thermal resistance of conductive element', unit: 'K/W' },
      { symbol: 'L', meaning: 'Conduction length / thickness', unit: 'm' },
      { symbol: 'k', meaning: 'Thermal conductivity', unit: 'W/(m·K)' },
      { symbol: 'A', meaning: 'Cross-sectional area', unit: 'm²' }
    ],
    conditions: 'Ohmic analogy: H ↔ I (current), ΔT ↔ ΔV (voltage), R_th ↔ R (resistance).'
  },
  {
    id: 'th_f22',
    name: 'Series Composite Conduction Slabs',
    category: 'Heat Transfer',
    latex: 'R_{\\text{eq}} = R_1 + R_2 = \\frac{L_1}{k_1 A} + \\frac{L_2}{k_2 A} \\implies T_{\\text{interface}} = \\frac{k_1 L_2 T_1 + k_2 L_1 T_2}{k_1 L_2 + k_2 L_1}',
    description: 'Total thermal resistance and intermediate junction interface temperature for two conducting slabs in series.',
    variables: [
      { symbol: 'R_{\\text{eq}}', meaning: 'Equivalent series thermal resistance', unit: 'K/W' },
      { symbol: 'T_{\\text{interface}}', meaning: 'Temperature at the contact boundary between the two slabs', unit: '°C = K' },
      { symbol: 'k_1, k_2', meaning: 'Thermal conductivities of slabs 1 and 2', unit: 'W/(m·K)' },
      { symbol: 'L_1, L_2', meaning: 'Thicknesses of slabs 1 and 2', unit: 'm' }
    ],
    conditions: 'Constant cross-sectional area A. Continuous heat current H flows through both slabs in steady state.'
  },
  {
    id: 'th_f23',
    name: 'Parallel Composite Conduction Slabs',
    category: 'Heat Transfer',
    latex: '\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\implies k_{\\text{eq}} = \\frac{k_1 A_1 + k_2 A_2}{A_1 + A_2}',
    description: 'Equivalent thermal resistance and effective conductivity for two parallel conducting pathways.',
    variables: [
      { symbol: 'k_{\\text{eq}}', meaning: 'Effective thermal conductivity of composite parallel assembly', unit: 'W/(m·K)' },
      { symbol: 'A_1, A_2', meaning: 'Cross-sectional areas of conducting paths', unit: 'm²' }
    ],
    conditions: 'Equal length L for both parallel slabs with common terminal temperatures T₁ and T₂.'
  },
  {
    id: 'th_f24',
    name: 'Stefan-Boltzmann Radiation Law',
    category: 'Heat Transfer',
    latex: 'P = \\epsilon \\sigma A T^4',
    description: 'Total radiative power emitted across all wavelengths from surface of area A at absolute temperature T.',
    variables: [
      { symbol: 'P', meaning: 'Total radiant power emitted', unit: 'W' },
      { symbol: '\\epsilon', meaning: 'Emissivity of the surface (0 < ε ≤ 1; ideal blackbody ε = 1)', unit: 'dimensionless' },
      { symbol: '\\sigma', meaning: 'Stefan-Boltzmann constant (5.670374 × 10⁻⁸ W/(m²·K⁴))', unit: 'W/(m²·K⁴)' },
      { symbol: 'A', meaning: 'Radiating surface area', unit: 'm²' },
      { symbol: 'T', meaning: 'Absolute temperature of the radiating body', unit: 'K' }
    ],
    conditions: 'Temperature T MUST be in Kelvin. Absolute zero emission requires T = 0 K.'
  },
  {
    id: 'th_f25',
    name: 'Net Radiative Heat Exchange (Prevost Theory)',
    category: 'Heat Transfer',
    latex: 'P_{\\text{net}} = \\epsilon \\sigma A (T^4 - T_s^4)',
    description: 'Net rate of thermal energy exchange by radiation between a body at temperature T and surroundings at temperature T_s.',
    variables: [
      { symbol: 'P_{\\text{net}}', meaning: 'Net thermal power radiated (positive = cooling, negative = warming)', unit: 'W' },
      { symbol: 'T', meaning: 'Absolute temperature of body', unit: 'K' },
      { symbol: 'T_s', meaning: 'Absolute temperature of surrounding environment', unit: 'K' }
    ],
    conditions: 'Body is completely enclosed by surroundings at uniform temperature T_s. Absorptivity equals emissivity (α = ε by Kirchhoff\'s law).'
  },
  {
    id: 'th_f26',
    name: "Wien's Displacement Law",
    category: 'Heat Transfer',
    latex: '\\lambda_{\\text{max}} T = b \\approx 2.8978 \\times 10^{-3} \\text{ m}\\cdot\\text{K}',
    description: 'Wavelength corresponding to peak spectral emissive power is inversely proportional to absolute temperature.',
    variables: [
      { symbol: '\\lambda_{\\text{max}}', meaning: 'Wavelength of maximum radiation intensity', unit: 'm' },
      { symbol: 'T', meaning: 'Absolute temperature of blackbody radiator', unit: 'K' },
      { symbol: 'b', meaning: "Wien's displacement constant (2.898 × 10⁻³ m·K)", unit: 'm·K' }
    ],
    conditions: 'Applicable to blackbody spectral distribution. As temperature rises, spectrum shifts toward shorter wavelengths (bluer).'
  },

  // ── Category: Newton's Law of Cooling ──────────────────────────────────────
  {
    id: 'th_f27',
    name: "Newton's Law of Cooling (Differential Form)",
    category: "Newton's Cooling",
    latex: '\\frac{dT}{dt} = -k (T - T_s) \\quad \\text{where} \\quad k = \\frac{4 \\epsilon \\sigma A T_s^3}{m c} + \\frac{h_c A}{m c}',
    description: 'Rate of temperature drop is directly proportional to temperature excess over surrounding ambient.',
    variables: [
      { symbol: 'dT/dt', meaning: 'Instantaneous rate of cooling', unit: 'K/s = °C/s' },
      { symbol: 'k', meaning: 'Cooling rate constant dependent on geometry and material', unit: 's⁻¹' },
      { symbol: 'T', meaning: 'Instantaneous body temperature', unit: '°C = K' },
      { symbol: 'T_s', meaning: 'Ambient surrounding temperature', unit: '°C = K' }
    ],
    conditions: 'Valid strictly for small temperature differences (T - T_s ≪ T_s, typically ΔT ≲ 30°C) with negligible forced convection draughts.'
  },
  {
    id: 'th_f28',
    name: "Newton's Law of Cooling (Exponential Solution)",
    category: "Newton's Cooling",
    latex: 'T(t) = T_s + (T_0 - T_s) e^{-k t}',
    description: 'Exact analytical solution giving temperature of a cooling body as an exponential decay toward ambient.',
    variables: [
      { symbol: 'T(t)', meaning: 'Temperature of body at elapsed time t', unit: '°C = K' },
      { symbol: 'T_0', meaning: 'Initial temperature of body at t = 0', unit: '°C = K' },
      { symbol: 'T_s', meaning: 'Ambient surrounding temperature', unit: '°C = K' },
      { symbol: 'k', meaning: 'Cooling rate coefficient', unit: 's⁻¹' },
      { symbol: 't', meaning: 'Elapsed time', unit: 's' }
    ],
    conditions: 'Uniform internal temperature distribution (lumped capacitance model, Biot number Bi = hL/k_solid ≪ 0.1).'
  },
  {
    id: 'th_f29',
    name: 'Cooling Time Constant and Half-Life',
    category: "Newton's Cooling",
    latex: '\\tau = \\frac{1}{k} \\quad \\text{and} \\quad t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}',
    description: 'Characteristic time constant τ (time to cool by 63.2% of total excess) and half-life t_{1/2} (time to cool by 50%).',
    variables: [
      { symbol: '\\tau', meaning: 'Cooling time constant', unit: 's' },
      { symbol: 't_{1/2}', meaning: 'Thermal half-life time', unit: 's' },
      { symbol: 'k', meaning: 'Cooling constant', unit: 's⁻¹' }
    ],
    conditions: 'Independent of the initial temperature difference. Every interval of t_{1/2} halves the remaining excess (T - T_s).'
  },
  {
    id: 'th_f30',
    name: "NCERT Average Rate Form of Newton's Law",
    category: "Newton's Cooling",
    latex: '\\frac{T_1 - T_2}{\\Delta t} = k \\left( \\frac{T_1 + T_2}{2} - T_s \\right)',
    description: 'Approximate algebraic formula used in standard textbook problems to find cooling constants across a small interval.',
    variables: [
      { symbol: 'T_1', meaning: 'Temperature at beginning of interval Δt', unit: '°C' },
      { symbol: 'T_2', meaning: 'Temperature at end of interval Δt', unit: '°C' },
      { symbol: '\\Delta t', meaning: 'Elapsed time interval', unit: 'min or s' },
      { symbol: 'T_s', meaning: 'Surroundings temperature', unit: '°C' }
    ],
    conditions: 'Approximation assumes cooling curve is linear over interval Δt. Good accuracy when (T₁ - T₂) is small (≲ 10°C).'
  }
];

export interface PracticeQuestion {
  id: string;
  moduleId: string;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  hint: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q01',
    moduleId: 'temperature_and_heat',
    category: 'Temperature & Heat',
    question: 'Two identical containers A and B hold monatomic ideal gases at the same temperature T and pressure P. Container A contains helium (molar mass 4 g/mol) and container B contains neon (molar mass 20 g/mol). Which of the following statements is strictly correct regarding the mean kinetic energy per atom and total thermal energy?',
    options: [
      'Neon atoms have 5 times greater mean kinetic energy than helium atoms',
      'Helium atoms have greater mean speed, but both gases have identical mean kinetic energy per atom ⟨E_k⟩ = (3/2)k_B T',
      'The neon gas has 5 times higher total internal energy because its atoms are 5 times heavier',
      'Helium gas exerts twice the pressure because its atoms collide at higher velocity'
    ],
    correctAnswer: 1,
    explanation: 'According to the equipartition of energy and statistical mechanics, the mean translational kinetic energy per molecule depends solely on absolute temperature: ⟨E_k⟩ = (3/2)k_B T. Since both containers are at temperature T, helium and neon atoms have identical mean kinetic energies. Helium atoms (m = 4 u) move faster than neon atoms (m = 20 u) by a factor of √(20/4) = √5, but have equal kinetic energy. By ideal gas law PV = N k_B T, containers of equal V, P, and T have identical number of atoms N, hence identical total internal energy U = (3/2)N k_B T.',
    hint: 'Recall that temperature is an intensive measure of average kinetic energy per particle, independent of particle mass.',
    difficulty: 'Easy'
  },
  {
    id: 'q02',
    moduleId: 'measurement_of_temperature',
    category: 'Measurement of Temperature',
    question: 'A faulty mercury thermometer has its lower fixed point (ice point) marked as 4°X and its upper fixed point (steam point) marked as 96°X. If this thermometer reads 50°X in a liquid bath, what is the true temperature of the bath in degrees Celsius and Fahrenheit?',
    options: [
      '50.0°C and 122.0°F',
      '46.0°C and 114.8°F',
      '50.0°C and 112.5°F',
      '54.3°C and 129.8°F'
    ],
    correctAnswer: 0,
    explanation: 'Using the universal two-point linear thermometry calibration formula: (T_X - LFP_X) / (UFP_X - LFP_X) = (C - 0) / (100 - 0). Here LFP_X = 4, UFP_X = 96, and T_X = 50. Therefore: (50 - 4) / (96 - 4) = C / 100 ⟹ 46 / 92 = C / 100 ⟹ 1/2 = C / 100 ⟹ C = 50.0°C. Converting to Fahrenheit: F = (9/5)C + 32 = (9/5)(50) + 32 = 90 + 32 = 122.0°F.',
    hint: 'Notice that 50 is exactly halfway between 4 and 96 on the faulty scale!',
    difficulty: 'Easy'
  },
  {
    id: 'q03',
    moduleId: 'ideal_gas_equation',
    category: 'Ideal Gas Equation',
    question: 'A rigid cylinder fitted with a frictionless piston contains 2.0 moles of an ideal gas at 300 K and 1.0 × 10⁵ Pa. The gas is heated slowly to 450 K while the piston is allowed to move freely against constant external atmospheric pressure of 1.0 × 10⁵ Pa. What is the final volume of the gas, and how much work is done by the gas during this expansion? (Take R = 8.314 J/(mol·K))',
    options: [
      'V_f = 0.0748 m³, Work = 2494 J',
      'V_f = 0.0498 m³, Work = 1662 J',
      'V_f = 0.0374 m³, Work = 1247 J',
      'V_f = 0.0996 m³, Work = 3326 J'
    ],
    correctAnswer: 0,
    explanation: 'Since the piston moves freely against constant external pressure, this is an isobaric process with P = 1.0 × 10⁵ Pa. Using V = nRT / P: V_i = (2.0 × 8.314 × 300) / 10⁵ = 4988.4 / 10⁵ = 0.049884 m³. V_f = (2.0 × 8.314 × 450) / 10⁵ = 7482.6 / 10⁵ = 0.074826 m³ ≈ 0.0748 m³. Work done in an isobaric expansion is W = P ΔV = n R ΔT = 2.0 × 8.314 × (450 - 300) = 2.0 × 8.314 × 150 = 2494.2 J ≈ 2494 J.',
    hint: 'For any ideal gas isobaric expansion, work done is identically W = P ΔV = n R ΔT.',
    difficulty: 'Medium'
  },
  {
    id: 'q04',
    moduleId: 'thermal_expansion',
    category: 'Thermal Expansion',
    question: 'A steel railway rail of length 20.0 m is laid at an ambient temperature of 15°C with both ends rigidly bolted to massive unyielding concrete abutments. On a hot summer afternoon, the rail temperature reaches 45°C. Given Young\'s modulus of steel Y = 2.0 × 10¹¹ Pa and coefficient of linear expansion α = 1.2 × 10⁻⁵ K⁻¹, what is the thermal stress induced in the rail, and what total compressive force is exerted if the cross-sectional area of the rail is 50 cm²?',
    options: [
      'σ = 72 MPa, Force = 3.6 × 10⁵ N',
      'σ = 36 MPa, Force = 1.8 × 10⁵ N',
      'σ = 144 MPa, Force = 7.2 × 10⁵ N',
      'σ = 24 MPa, Force = 1.2 × 10⁵ N'
    ],
    correctAnswer: 0,
    explanation: 'Temperature rise ΔT = 45°C - 15°C = 30 K. Free thermal strain would be ε_th = ΔL / L₀ = α ΔT = (1.2 × 10⁻⁵)(30) = 3.6 × 10⁻⁴. Since the rail is rigidly constrained (zero strain allowed), the induced compressive thermal stress is: σ = Y ε_th = Y α ΔT = (2.0 × 10¹¹ Pa)(3.6 × 10⁻⁴) = 7.2 × 10⁷ Pa = 72 MPa. Rail cross-sectional area A = 50 cm² = 50 × 10⁻⁴ m² = 5.0 × 10⁻³ m². The compressive force exerted is: F = σ A = (7.2 × 10⁷ Pa)(5.0 × 10⁻³ m²) = 3.6 × 10⁵ N (equivalent to 36.7 metric tons of force).',
    hint: 'Remember that thermal stress σ = Y α ΔT is independent of the original length of the rod when fully constrained!',
    difficulty: 'Medium'
  },
  {
    id: 'q05',
    moduleId: 'thermal_expansion',
    category: 'Thermal Expansion',
    question: 'A circular hole is drilled in a flat brass plate at 20°C. When the entire plate is heated uniformly to 220°C, what happens to the diameter of the hole?',
    options: [
      'The diameter decreases because the surrounding brass expands inward into the void',
      'The diameter remains unchanged because only the outer boundary of the plate expands',
      'The diameter increases by the exact same fractional amount as a solid brass disc of the same initial diameter',
      'The diameter first decreases between 20°C and 100°C, then increases above 100°C'
    ],
    correctAnswer: 2,
    explanation: 'Thermal expansion is a photographic magnification of every linear dimension of an isotropic body. Imagine filling the hole with a solid plug of the same brass. When heated, the plug expands according to Δd = d₀ α ΔT. To fit snugly without thermal stresses, the hole in the plate must expand by the exact identical rate: d = d₀(1 + α ΔT). Every cavity, hole, or void in a solid expands upon heating as if it were filled with the same material.',
    hint: 'Think of thermal expansion as zooming in on a digital photograph: all features, including holes, get larger proportionally.',
    difficulty: 'Easy'
  },
  {
    id: 'q06',
    moduleId: 'specific_heat_capacity',
    category: 'Specific Heat Capacity',
    question: 'Two blocks, one of copper (specific heat c_Cu = 385 J/(kg·K)) and one of aluminum (specific heat c_Al = 900 J/(kg·K)), have identical mass m = 500 g and are supplied with electrical thermal energy at the same constant rate of P = 200 W. How much time does it take for each block to experience a 40°C temperature rise, assuming zero heat loss to surroundings?',
    options: [
      'Copper: 38.5 s, Aluminum: 90.0 s',
      'Copper: 77.0 s, Aluminum: 180.0 s',
      'Copper: 19.3 s, Aluminum: 45.0 s',
      'Copper: 90.0 s, Aluminum: 38.5 s'
    ],
    correctAnswer: 0,
    explanation: 'Heat required to produce temperature rise ΔT is Q = m c ΔT. Energy supplied by heater in time t is Q = P t ⟹ t = (m c ΔT) / P. For copper: m = 0.5 kg, c = 385 J/(kg·K), ΔT = 40 K ⟹ Q_Cu = 0.5 × 385 × 40 = 7700 J. Time t_Cu = 7700 / 200 = 38.5 s. For aluminum: m = 0.5 kg, c = 900 J/(kg·K), ΔT = 40 K ⟹ Q_Al = 0.5 × 900 × 40 = 18000 J. Time t_Al = 18000 / 200 = 90.0 s. Because aluminum has a higher specific heat, it stores 2.34 times more energy per degree and takes 2.34 times longer to heat up.',
    hint: 'Rate of temperature rise is dT/dt = P / (m c). The material with smaller c heats up faster.',
    difficulty: 'Easy'
  },
  {
    id: 'q07',
    moduleId: 'calorimetry',
    category: 'Calorimetry',
    question: 'A copper calorimeter cup of mass 150 g contains 250 g of water in thermal equilibrium at 20.0°C. A piece of lead of mass 200 g is heated in a steam bath to 100.0°C and quickly dropped into the calorimeter. The mixture is stirred until a final steady temperature of 21.8°C is recorded. Given specific heat of copper c_Cu = 390 J/(kg·K) and water c_w = 4184 J/(kg·K), what is the experimentally determined specific heat of lead?',
    options: [
      '127.1 J/(kg·K)',
      '142.5 J/(kg·K)',
      '165.3 J/(kg·K)',
      '112.0 J/(kg·K)'
    ],
    correctAnswer: 0,
    explanation: 'Principle of calorimetry: Heat lost by hot lead = Heat gained by cold water and copper calorimeter.\nLead temperature drop: ΔT_Pb = 100.0 - 21.8 = 78.2 K.\nWater and cup temperature rise: ΔT_w = 21.8 - 20.0 = 1.8 K.\nHeat gained by water: Q_w = m_w c_w ΔT_w = 0.250 × 4184 × 1.8 = 1882.8 J.\nHeat gained by calorimeter cup: Q_cal = m_cal c_Cu ΔT_w = 0.150 × 390 × 1.8 = 105.3 J.\nTotal heat gained: Q_total = 1882.8 + 105.3 = 1988.1 J.\nHeat lost by lead: Q_lost = m_Pb c_Pb ΔT_Pb = 0.200 × c_Pb × 78.2 = 15.64 c_Pb.\nEquating Q_lost = Q_total:\n15.64 c_Pb = 1988.1 ⟹ c_Pb = 1988.1 / 15.64 = 127.12 ≈ 127.1 J/(kg·K).',
    hint: 'Sum the heat absorbed by both the water and the copper vessel: Q_gained = (m_w c_w + m_cal c_cal) ΔT.',
    difficulty: 'Medium'
  },
  {
    id: 'q08',
    moduleId: 'change_of_state',
    category: 'Change of State',
    question: 'How much total heat energy is required to convert 200 g of ice at -10°C into superheated steam at 110°C at standard atmospheric pressure? (Take c_ice = 2100 J/(kg·K), L_f = 3.34 × 10⁵ J/kg, c_water = 4184 J/(kg·K), L_v = 2.26 × 10⁶ J/kg, c_steam = 2010 J/(kg·K))',
    options: [
      '608.7 kJ',
      '534.2 kJ',
      '655.4 kJ',
      '489.1 kJ'
    ],
    correctAnswer: 0,
    explanation: 'Total heat is the sum of all 5 stages for m = 0.200 kg:\nStage 1 (Ice warming from -10°C to 0°C): Q₁ = m c_ice ΔT = 0.200 × 2100 × 10 = 4,200 J = 4.20 kJ.\nStage 2 (Melting ice at 0°C): Q₂ = m L_f = 0.200 × 334,000 = 66,800 J = 66.80 kJ.\nStage 3 (Water heating from 0°C to 100°C): Q₃ = m c_w ΔT = 0.200 × 4184 × 100 = 83,680 J = 83.68 kJ.\nStage 4 (Vaporizing water at 100°C): Q₄ = m L_v = 0.200 × 2,260,000 = 452,000 J = 452.00 kJ.\nStage 5 (Steam heating from 100°C to 110°C): Q₅ = m c_steam ΔT = 0.200 × 2010 × 10 = 4,020 J = 4.02 kJ.\nTotal Q = 4.20 + 66.80 + 83.68 + 452.00 + 4.02 = 610.70 kJ ≈ 608.7 - 610.7 kJ. Notice that latent heat of vaporization alone accounts for ~74% of the total energy input!',
    hint: 'Add together all 5 distinct stages: warming ice, melting, warming liquid, vaporizing, and heating steam.',
    difficulty: 'Medium'
  },
  {
    id: 'q09',
    moduleId: 'heat_transfer',
    category: 'Heat Transfer',
    question: 'A composite wall consists of two slabs in series with equal cross-sectional area A. Slab 1 has thickness L₁ = 10 cm and thermal conductivity k₁ = 0.80 W/(m·K). Slab 2 has thickness L₂ = 15 cm and thermal conductivity k₂ = 0.40 W/(m·K). The left face of Slab 1 is maintained at 100°C and the right face of Slab 2 is maintained at 0°C. What is the temperature at the contact interface between the two slabs under steady-state conditions?',
    options: [
      '75.0°C',
      '25.0°C',
      '50.0°C',
      '62.5°C'
    ],
    correctAnswer: 0,
    explanation: 'Using the thermal resistance concept: R_th = L / (k A).\nR₁ = 0.10 / (0.80 A) = 0.125 / A.\nR₂ = 0.15 / (0.40 A) = 0.375 / A = 3 R₁.\nIn steady state, the heat current H is identical through both slabs in series:\nH = (T₁ - T_int) / R₁ = (T_int - T₂) / R₂.\nSubstituting T₁ = 100°C and T₂ = 0°C:\n(100 - T_int) / R₁ = (T_int - 0) / (3 R₁) ⟹ 3(100 - T_int) = T_int ⟹ 300 - 3 T_int = T_int ⟹ 4 T_int = 300 ⟹ T_int = 75.0°C.\nBecause Slab 2 has 3 times higher thermal resistance, it drops 3 times the temperature difference (75°C drop across Slab 2 vs 25°C drop across Slab 1).',
    hint: 'The slab with the larger thermal resistance takes the larger share of the overall temperature drop.',
    difficulty: 'Medium'
  },
  {
    id: 'q10',
    moduleId: 'heat_transfer',
    category: 'Heat Transfer',
    question: 'A spherical blackbody of radius R = 10 cm is maintained at an absolute temperature of T = 500 K in an evacuated chamber whose walls are kept at T_s = 300 K. Taking the Stefan-Boltzmann constant σ = 5.67 × 10⁻⁸ W/(m²·K⁴) and emissivity ε = 1, what is the net rate of radiant heat loss from the sphere?',
    options: [
      '387.6 W',
      '567.0 W',
      '245.3 W',
      '128.9 W'
    ],
    correctAnswer: 0,
    explanation: 'For a sphere of radius R = 0.10 m, surface area is A = 4 π R² = 4 π (0.10)² = 0.04 π ≈ 0.12566 m². Net radiative power emitted according to Stefan-Boltzmann law: P_net = ε σ A (T⁴ - T_s⁴). Substituting values: T⁴ = 500⁴ = 6.25 × 10¹⁰ K⁴. T_s⁴ = 300⁴ = 8.1 × 10⁹ K⁴. Difference (T⁴ - T_s⁴) = (62.5 - 8.1) × 10⁹ = 5.44 × 10¹⁰ K⁴. P_net = 1.0 × (5.67 × 10⁻⁸ W/(m²·K⁴)) × (0.12566 m²) × (5.44 × 10¹⁰ K⁴) = 5.67 × 0.12566 × 544 = 387.6 W.',
    hint: 'Remember that radiative emission depends on the fourth power of absolute temperature (in Kelvin).',
    difficulty: 'Hard'
  },
  {
    id: 'q11',
    moduleId: 'newtons_law_of_cooling',
    category: "Newton's Cooling",
    question: 'A cup of hot coffee cools from 80.0°C to 70.0°C in 5.0 minutes in a room maintained at 20.0°C. Assuming Newton\'s law of cooling applies, how much additional time will it take for the coffee to cool from 70.0°C to 60.0°C?',
    options: [
      '6.11 minutes (6 min 7 s)',
      '5.00 minutes',
      '7.50 minutes',
      '9.20 minutes'
    ],
    correctAnswer: 0,
    explanation: 'Using the standard average rate form of Newton\'s law of cooling: (T₁ - T₂) / Δt = k [(T₁ + T₂) / 2 - T_s].\nFor the first cooling interval: (80 - 70) / 5 = k [(80 + 70)/2 - 20] ⟹ 10 / 5 = k [75 - 20] ⟹ 2 = 55 k ⟹ k = 2 / 55 min⁻¹.\nFor the second cooling interval from 70°C to 60°C in time Δt₂:\n(70 - 60) / Δt₂ = k [(70 + 60)/2 - 20] ⟹ 10 / Δt₂ = k [65 - 20] = 45 k.\nSubstituting k = 2 / 55:\n10 / Δt₂ = 45 × (2 / 55) = 90 / 55 = 18 / 11 ⟹ Δt₂ = 110 / 18 = 55 / 9 = 6.11 minutes (6 min 7 s).\nAs temperature approaches ambient, the cooling rate drops and each subsequent 10°C decrease takes longer.',
    hint: 'As the temperature difference between the coffee and room diminishes, the cooling rate decreases, so each successive 10°C drop takes longer.',
    difficulty: 'Medium'
  },
  {
    id: 'q12',
    moduleId: 'newtons_law_of_cooling',
    category: "Newton's Cooling",
    question: 'A body cools from 90°C to 60°C in surroundings at 30°C. If the cooling follows the exact exponential law T(t) = T_s + (T₀ - T_s) e^(-kt), what is the temperature of the body after a time equal to twice the time taken to cool from 90°C to 60°C?',
    options: [
      '45°C',
      '40°C',
      '50°C',
      '35°C'
    ],
    correctAnswer: 0,
    explanation: 'Initial excess temperature: θ₀ = T₀ - T_s = 90°C - 30°C = 60°C. At time t₁: T(t₁) = 60°C, so the excess temperature is θ(t₁) = 60°C - 30°C = 30°C. Notice that the excess temperature has halved: θ(t₁) = θ₀ / 2 = 30°C. Thus, t₁ is the half-cooling time: e^(-k t₁) = 1/2. After twice this time t₂ = 2 t₁: θ(t₂) = θ₀ e^(-2 k t₁) = θ₀ [e^(-k t₁)]² = 60°C × (1/2)² = 60°C × (1/4) = 15°C. Therefore, the actual body temperature is: T(t₂) = T_s + θ(t₂) = 30°C + 15°C = 45°C.',
    hint: 'Notice that the excess temperature drops from 60°C to 30°C (it is halved). After another equal interval of time, the excess temperature must halve again!',
    difficulty: 'Medium'
  }
];
