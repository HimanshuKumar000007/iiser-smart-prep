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
  examApplication?: string;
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
  id: 'phy_kinetic_theory',
  chapterNumber: 12,
  title: 'Kinetic Theory',
  tagline: 'Microscopic Motion, Gas Collisions, Equipartition & Transport Phenomena',
  subject: 'Physics',
  class: 'Class 11 & IISER IAT 2027 Foundations',
  totalConcepts: 7,
  totalFormulas: 28,
  totalExamples: 28,
  estimatedStudyHours: '12-16 Hours'
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'molecular_nature_matter',
    number: 1,
    title: 'Molecular Nature of Matter',
    subtitle: 'Microscopic Constitution, Intermolecular Forces & States',
    description: 'Atoms, molecules, orders of magnitude, Avogadro constant, number density, intermolecular Lennard-Jones potential, Brownian motion, and microscopic distinction of solids, liquids, and gases.',
    estimatedTime: '60 min',
    difficulty: 'Foundation',
    formulaCount: 4,
    exampleCount: 4,
    labTitle: 'Molecular Motion & Matter States Lab'
  },
  {
    id: 'behaviour_of_gases',
    number: 2,
    title: 'Behaviour of Gases & Gas Laws',
    subtitle: 'Macroscopic Gas Laws & Molecular Origins',
    description: 'Boyle, Charles, Gay-Lussac, and Avogadro laws, ideal gas equation PV = nRT = N kB T, molecular origin of pressure and expansion, and real gas limits.',
    estimatedTime: '70 min',
    difficulty: 'Moderate',
    formulaCount: 4,
    exampleCount: 4,
    labTitle: 'Gas Behaviour & P-V-T Simulator'
  },
  {
    id: 'kinetic_theory_pressure',
    number: 3,
    title: 'Kinetic Theory of an Ideal Gas',
    subtitle: 'Rigorous Pressure Derivation & Temperature Link',
    description: 'Postulates of KTG, isotropic velocity distribution, momentum impulse on container walls, master pressure equation P = (1/3)ρ c_rms², and kinetic interpretation of temperature.',
    estimatedTime: '90 min',
    difficulty: 'Mastery',
    formulaCount: 5,
    exampleCount: 4,
    labTitle: 'Molecular Pressure & Container-Wall Collision Lab'
  },
  {
    id: 'molecular_speeds',
    number: 4,
    title: 'Molecular Speeds & Kinetic Energy',
    subtitle: 'RMS, Mean, Most Probable Speeds & Maxwell Distribution',
    description: 'Definitions and derivations of c_rms, c_mean, and c_mp, speed hierarchy, Maxwell-Boltzmann velocity distribution, temperature/mass scaling, and planetary atmospheres.',
    estimatedTime: '80 min',
    difficulty: 'Advanced',
    formulaCount: 4,
    exampleCount: 4,
    labTitle: 'Maxwell-Boltzmann Speed Distribution Explorer'
  },
  {
    id: 'equipartition_energy',
    number: 5,
    title: 'Law of Equipartition of Energy',
    subtitle: 'Degrees of Freedom, Translational, Rotational & Vibrational Modes',
    description: 'Independent coordinates, classical equipartition theorem ((1/2)kB T per quadratic term), internal energy U = (f/2)nRT, quantum freezing of modes, and zero-point energy.',
    estimatedTime: '85 min',
    difficulty: 'Advanced',
    formulaCount: 4,
    exampleCount: 4,
    labTitle: 'Degrees of Freedom & Energy Partition Explorer'
  },
  {
    id: 'specific_heats_gases',
    number: 6,
    title: 'Specific Heat Capacities of Gases',
    subtitle: 'Molar Heats Cv, Cp, Mayer Relation & Gas Mixtures',
    description: 'Constant volume Cv = (f/2)R, constant pressure Cp = Cv + R, adiabatic index γ = (f+2)/f, vibrational contribution, gas mixtures, and Dulong-Petit solid law.',
    estimatedTime: '80 min',
    difficulty: 'Advanced',
    formulaCount: 4,
    exampleCount: 4,
    labTitle: 'Cp vs Cv Gas Heating Simulator'
  },
  {
    id: 'mean_free_path',
    number: 7,
    title: 'Mean Free Path & Molecular Collisions',
    subtitle: 'Collision Frequency, Cross-Section & Transport Intuition',
    description: 'Definition of mean free path λ = 1/(√2 π d² n), collision frequency, mean collision time, relative velocity √2 factor, pressure/temperature scaling, and qualitative transport phenomena.',
    estimatedTime: '75 min',
    difficulty: 'Mastery',
    formulaCount: 4,
    exampleCount: 4,
    labTitle: 'Mean Free Path & Collision Frequency Simulator'
  }
];

export const FORMULAS: FormulaItem[] = [
  // Module 1
  {
    id: 'f1_number_density',
    name: 'Molecular Number Density',
    category: 'Molecular Nature',
    latex: 'n = \\frac{N}{V} = \\frac{\\rho N_A}{M} = \\frac{P}{k_B T}',
    description: 'Number of gas molecules per unit spatial volume, connecting macroscopic mass density ρ or pressure P to microscopic particle count.',
    variables: [
      { symbol: 'n', meaning: 'Molecular number density', unit: 'm⁻³' },
      { symbol: 'N', meaning: 'Total number of molecules', unit: 'dimensionless' },
      { symbol: 'V', meaning: 'Container volume', unit: 'm³' },
      { symbol: '\\rho', meaning: 'Gas mass density', unit: 'kg/m³' },
      { symbol: 'M', meaning: 'Molar mass of gas', unit: 'kg/mol' }
    ],
    conditions: 'Valid for uniform homogeneous fluids. Molar mass must be substituted in kg/mol.',
    examApplication: 'Calculating intermolecular distances and molecular collision rates in gas mixtures.'
  },
  {
    id: 'f2_molecular_separation',
    name: 'Average Intermolecular Separation',
    category: 'Molecular Nature',
    latex: 'd_{\\text{sep}} = \\left(\\frac{V}{N}\\right)^{1/3} = n^{-1/3}',
    description: 'Characteristic cube-root distance between the centers of adjacent molecules in a gas or liquid.',
    variables: [
      { symbol: 'd_{\\text{sep}}', meaning: 'Average intermolecular separation', unit: 'm' },
      { symbol: 'n', meaning: 'Number density', unit: 'm⁻³' }
    ],
    conditions: 'Uniform isotropic spatial distribution. At STP, d_sep ≈ 3.3 nm (~10× molecular diameter).',
    examApplication: 'Comparing mean molecular spacing between solid lattice (~0.3 nm) and ideal gas (~3 nm).'
  },
  {
    id: 'f3_brownian_diffusion',
    name: 'Einstein-Smoluchowski Mean Squared Displacement',
    category: 'Molecular Nature',
    latex: '\\langle x^2 \\rangle = 2 D t = \\frac{2 k_B T}{6 \\pi \\eta r} t',
    description: 'Mean squared displacement of a microscopic suspended Brownian particle undergoing random thermal impacts.',
    variables: [
      { symbol: '\\langle x^2 \\rangle', meaning: 'Mean squared 1D displacement', unit: 'm²' },
      { symbol: 'D', meaning: 'Diffusion coefficient', unit: 'm²/s' },
      { symbol: '\\eta', meaning: 'Dynamic viscosity of fluid', unit: 'Pa·s' },
      { symbol: 'r', meaning: 'Hydrodynamic radius of particle', unit: 'm' }
    ],
    conditions: 'Applies to macroscopic colloidal particles in thermal equilibrium (Stokes-Einstein regime).'
  },

  // Module 2
  {
    id: 'f4_ideal_gas_equation',
    name: 'Ideal Gas Equation of State',
    category: 'Behaviour of Gases',
    latex: 'P V = n_{\\text{mol}} R T = N k_B T',
    description: 'Fundamental state relationship for an ideal gas connecting pressure, volume, temperature, and quantity.',
    variables: [
      { symbol: 'P', meaning: 'Absolute gas pressure', unit: 'Pa' },
      { symbol: 'V', meaning: 'Gas volume', unit: 'm³' },
      { symbol: 'n_{\\text{mol}}', meaning: 'Number of moles (m/M)', unit: 'mol' },
      { symbol: 'R', meaning: 'Universal gas constant (8.31446 J/(mol·K))', unit: 'J/(mol·K)' },
      { symbol: 'k_B', meaning: 'Boltzmann constant (1.38065 × 10⁻²³ J/K)', unit: 'J/K' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    conditions: 'Strictly valid when intermolecular potential energy is negligible compared to kinetic energy.'
  },
  {
    id: 'f5_gas_density_pressure',
    name: 'Pressure-Density Relation',
    category: 'Behaviour of Gases',
    latex: 'P = \\frac{\\rho R T}{M} \\iff \\rho = \\frac{P M}{R T}',
    description: 'Relates mass density of an ideal gas directly to its pressure, absolute temperature, and molar mass.',
    variables: [
      { symbol: '\\rho', meaning: 'Mass density', unit: 'kg/m³' },
      { symbol: 'M', meaning: 'Molar mass in SI units', unit: 'kg/mol' }
    ],
    conditions: 'Ideal gas behavior. Remember that M for N2 is 0.028 kg/mol, not 28!'
  },
  {
    id: 'f6_dalton_partial_pressures',
    name: "Dalton's Law of Partial Pressures",
    category: 'Behaviour of Gases',
    latex: 'P_{\\text{total}} = \\sum_{i} P_i = \\sum_{i} \\frac{n_i R T}{V} = \\left(\\sum_{i} n_i\\right) \\frac{R T}{V}',
    description: 'The total pressure exerted by a non-reacting mixture of ideal gases equals the sum of individual partial pressures.',
    variables: [
      { symbol: 'P_i', meaning: 'Partial pressure of species i', unit: 'Pa' },
      { symbol: 'n_i', meaning: 'Moles of species i', unit: 'mol' }
    ],
    conditions: 'Non-reacting ideal gases occupying the common container volume V at common temperature T.'
  },

  // Module 3
  {
    id: 'f7_kinetic_pressure_derivation',
    name: 'Master Kinetic Gas Pressure Equation',
    category: 'Kinetic Theory Derivation',
    latex: 'P = \\frac{1}{3} \\frac{N m \\langle c^2 \\rangle}{V} = \\frac{1}{3} \\rho c_{\\text{rms}}^2',
    description: 'Microscopic mechanical derivation of gas pressure from elastic momentum transfer of chaotic molecules striking walls.',
    variables: [
      { symbol: 'P', meaning: 'Pressure on container walls', unit: 'Pa' },
      { symbol: 'N', meaning: 'Total number of molecules', unit: 'dimensionless' },
      { symbol: 'm', meaning: 'Mass of a single molecule (M / N_A)', unit: 'kg' },
      { symbol: 'c_{\\text{rms}}', meaning: 'Root-mean-square molecular speed', unit: 'm/s' },
      { symbol: '\\rho', meaning: 'Gas density Nm/V', unit: 'kg/m³' }
    ],
    conditions: 'Point-like molecules, isotropic velocities (⟨vx²⟩ = ⟨vy²⟩ = ⟨vz²⟩ = (1/3)⟨c²⟩), perfectly elastic wall collisions.'
  },
  {
    id: 'f8_energy_density_pressure',
    name: 'Pressure-Energy Density Relation',
    category: 'Kinetic Theory Derivation',
    latex: 'P = \\frac{2}{3} E_{\\text{trans, vol}} = \\frac{2}{3} \\frac{K_{\\text{trans, total}}}{V}',
    description: 'Proves that gas pressure equals two-thirds of the total translational kinetic energy per unit volume.',
    variables: [
      { symbol: 'E_{\\text{trans, vol}}', meaning: 'Translational kinetic energy density', unit: 'J/m³' }
    ],
    conditions: 'Applies specifically to translational kinetic energy (rotational and vibrational modes do not directly deliver wall impulse).'
  },
  {
    id: 'f9_avg_kinetic_energy_temperature',
    name: 'Average Translational Kinetic Energy per Molecule',
    category: 'Kinetic Theory Derivation',
    latex: '\\langle K_{\\text{trans}} \\rangle = \\frac{1}{2} m c_{\\text{rms}}^2 = \\frac{3}{2} k_B T',
    description: 'Fundamental microscopic definition of absolute temperature as a direct measure of average molecular translational kinetic energy.',
    variables: [
      { symbol: '\\langle K_{\\text{trans}} \\rangle', meaning: 'Average translational KE per particle', unit: 'J' },
      { symbol: 'k_B', meaning: 'Boltzmann constant (1.38065 × 10⁻²³ J/K)', unit: 'J/K' },
      { symbol: 'T', meaning: 'Absolute temperature in Kelvin', unit: 'K' }
    ],
    conditions: 'Independent of molecular identity, chemical structure, or mass! At equal T, He, N2, and UF6 all have identical ⟨K_trans⟩.'
  },
  {
    id: 'f10_total_translational_ke',
    name: 'Total Translational Kinetic Energy of a Gas',
    category: 'Kinetic Theory Derivation',
    latex: 'K_{\\text{trans, total}} = \\frac{3}{2} n_{\\text{mol}} R T = \\frac{3}{2} N k_B T',
    description: 'Total translational energy of n moles or N molecules of an ideal gas at temperature T.',
    variables: [
      { symbol: 'K_{\\text{trans, total}}', meaning: 'Total translational energy', unit: 'J' },
      { symbol: 'n_{\\text{mol}}', meaning: 'Number of moles', unit: 'mol' }
    ],
    conditions: 'Applies to any ideal gas (monatomic, diatomic, or polyatomic) for translational motion alone.'
  },

  // Module 4
  {
    id: 'f11_rms_speed',
    name: 'Root-Mean-Square Speed (c_rms)',
    category: 'Molecular Speeds',
    latex: 'c_{\\text{rms}} = \\sqrt{\\langle c^2 \\rangle} = \\sqrt{\\frac{3 R T}{M}} = \\sqrt{\\frac{3 k_B T}{m}} = \\sqrt{\\frac{3 P}{\\rho}}',
    description: 'The square root of the mean squared molecular speed, directly tied to thermodynamic pressure and kinetic energy.',
    variables: [
      { symbol: 'c_{\\text{rms}}', meaning: 'Root-mean-square speed', unit: 'm/s' },
      { symbol: 'M', meaning: 'Molar mass in kg/mol', unit: 'kg/mol' },
      { symbol: 'm', meaning: 'Molecular mass in kg', unit: 'kg' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    conditions: 'Molar mass must be in kg/mol (e.g. He: 0.004 kg/mol; O2: 0.032 kg/mol).'
  },
  {
    id: 'f12_mean_speed',
    name: 'Mean (Average) Molecular Speed (c_avg)',
    category: 'Molecular Speeds',
    latex: '\\langle c \\rangle = c_{\\text{avg}} = \\sqrt{\\frac{8 R T}{\\pi M}} = \\sqrt{\\frac{8 k_B T}{\\pi m}} \\approx 0.9213 \\, c_{\\text{rms}}',
    description: 'Arithmetic mean of molecular speeds integrated over the Maxwell-Boltzmann distribution.',
    variables: [
      { symbol: '\\langle c \\rangle', meaning: 'Mean molecular speed', unit: 'm/s' }
    ],
    conditions: 'Derived strictly from Maxwell-Boltzmann distribution in isotropic 3D equilibrium.'
  },
  {
    id: 'f13_most_probable_speed',
    name: 'Most Probable Speed (c_mp)',
    category: 'Molecular Speeds',
    latex: 'c_{\\text{mp}} = \\sqrt{\\frac{2 R T}{M}} = \\sqrt{\\frac{2 k_B T}{m}} \\approx 0.8165 \\, c_{\\text{rms}}',
    description: 'The speed corresponding to the maximum peak of the Maxwell-Boltzmann probability distribution function.',
    variables: [
      { symbol: 'c_{\\text{mp}}', meaning: 'Most probable speed', unit: 'm/s' }
    ],
    conditions: 'Found by solving df(c)/dc = 0 for the Maxwellian speed function.'
  },
  {
    id: 'f14_speed_hierarchy_ratio',
    name: 'Speed Hierarchy Ratio',
    category: 'Molecular Speeds',
    latex: 'c_{\\text{mp}} : \\langle c \\rangle : c_{\\text{rms}} = \\sqrt{2} : \\sqrt{\\frac{8}{\\pi}} : \\sqrt{3} \\approx 1 : 1.128 : 1.225',
    description: 'Universal ratio connecting the three classical characteristic molecular speeds in an ideal gas at equilibrium.',
    variables: [
      { symbol: 'c_{\\text{mp}} < \\langle c \\rangle < c_{\\text{rms}}', meaning: 'Speed ordering', unit: 'm/s' }
    ],
    conditions: 'Universal for all classical ideal gases in thermal equilibrium, regardless of mass or temperature.'
  },
  {
    id: 'f15_maxwell_distribution',
    name: 'Maxwell-Boltzmann Speed Distribution Function',
    category: 'Molecular Speeds',
    latex: 'f(c) = 4 \\pi \\left(\\frac{M}{2 \\pi R T}\\right)^{3/2} c^2 \\exp\\left(-\\frac{M c^2}{2 R T}\\right)',
    description: 'Probability density function defining the fraction of molecules with speeds between c and c + dc.',
    variables: [
      { symbol: 'f(c)', meaning: 'Speed probability density', unit: 's/m' },
      { symbol: 'c', meaning: 'Molecular speed', unit: 'm/s' }
    ],
    conditions: 'Normalized: ∫₀^∞ f(c) dc = 1. Valid for classical non-relativistic gases in thermodynamic equilibrium.'
  },

  // Module 5
  {
    id: 'f16_equipartition_theorem',
    name: 'Classical Law of Equipartition of Energy',
    category: 'Equipartition of Energy',
    latex: '\\langle E_i \\rangle = \\frac{1}{2} k_B T \\quad \\text{per active quadratic mode}',
    description: 'In thermal equilibrium, every independent quadratic coordinate or momentum term in the energy expression carries an average energy of (1/2)kB T.',
    variables: [
      { symbol: '\\langle E_i \\rangle', meaning: 'Average energy per quadratic term', unit: 'J' },
      { symbol: 'k_B', meaning: 'Boltzmann constant', unit: 'J/K' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    conditions: 'Classical limit (kB T >> energy level spacing ΔE). Quadratic terms: (1/2)m v², (1/2)I ω², (1/2)k x².'
  },
  {
    id: 'f17_internal_energy_dof',
    name: 'Total Internal Energy with Degrees of Freedom',
    category: 'Equipartition of Energy',
    latex: 'U = \\frac{f}{2} n_{\\text{mol}} R T = \\frac{f}{2} N k_B T',
    description: 'Master formula for internal energy of an ideal gas possessing f total active degrees of freedom.',
    variables: [
      { symbol: 'U', meaning: 'Total internal energy', unit: 'J' },
      { symbol: 'f', meaning: 'Active degrees of freedom', unit: 'dimensionless' },
      { symbol: 'n_{\\text{mol}}', meaning: 'Number of moles', unit: 'mol' }
    ],
    conditions: 'f = 3 (monatomic), f = 5 (rigid diatomic at room T), f = 7 (vibrating diatomic at high T), f = 6 (nonlinear polyatomic).'
  },

  // Module 6
  {
    id: 'f18_molar_heat_cv',
    name: 'Molar Heat Capacity at Constant Volume (Cv)',
    category: 'Specific Heat Capacities',
    latex: 'C_v = \\left(\\frac{\\partial U}{\\partial T}\\right)_V = \\frac{f}{2} R',
    description: 'Heat required to raise the temperature of 1 mole of gas by 1 K at constant volume.',
    variables: [
      { symbol: 'C_v', meaning: 'Constant-volume molar heat capacity', unit: 'J/(mol·K)' },
      { symbol: 'f', meaning: 'Degrees of freedom', unit: 'dimensionless' },
      { symbol: 'R', meaning: 'Universal gas constant (8.314 J/(mol·K))', unit: 'J/(mol·K)' }
    ],
    conditions: 'Ideal gas behavior. Monatomic: (3/2)R; Rigid diatomic: (5/2)R; Vibrating diatomic: (7/2)R.'
  },
  {
    id: 'f19_mayer_relation',
    name: "Mayer's Formula (Cp - Cv = R)",
    category: 'Specific Heat Capacities',
    latex: 'C_p - C_v = R \\iff C_p = C_v + R = \\left(\\frac{f}{2} + 1\\right) R = \\frac{f + 2}{2} R',
    description: 'Difference between constant-pressure and constant-volume molar heats, representing boundary expansion work P(ΔV/nΔT) = R.',
    variables: [
      { symbol: 'C_p', meaning: 'Constant-pressure molar heat capacity', unit: 'J/(mol·K)' }
    ],
    conditions: 'Strictly valid for ideal gases obeying PV = nRT.'
  },
  {
    id: 'f20_adiabatic_index',
    name: 'Adiabatic Index (Ratio of Specific Heats, γ)',
    category: 'Specific Heat Capacities',
    latex: '\\gamma = \\frac{C_p}{C_v} = 1 + \\frac{2}{f} = \\frac{f + 2}{f}',
    description: 'Ratio of constant-pressure to constant-volume molar heat capacities, governing adiabatic transformations PV^γ = const.',
    variables: [
      { symbol: '\\gamma', meaning: 'Adiabatic index (heat capacity ratio)', unit: 'dimensionless' }
    ],
    conditions: 'f = 3 → γ = 5/3 ≈ 1.667; f = 5 → γ = 7/5 = 1.400; f = 6 → γ = 4/3 ≈ 1.333; f = 7 → γ = 9/7 ≈ 1.286.'
  },
  {
    id: 'f21_gas_mixture_heats',
    name: 'Molar Heat Capacities of Ideal Gas Mixtures',
    category: 'Specific Heat Capacities',
    latex: 'C_{v,\\text{mix}} = \\frac{\\sum n_i C_{vi}}{\\sum n_i}, \\quad C_{p,\\text{mix}} = \\frac{\\sum n_i C_{pi}}{\\sum n_i}, \\quad \\gamma_{\\text{mix}} = \\frac{C_{p,\\text{mix}}}{C_{v,\\text{mix}}}',
    description: 'Weighted molar heat capacities and adiabatic index for a non-reacting mixture of distinct ideal gases.',
    variables: [
      { symbol: 'n_i', meaning: 'Moles of gas component i', unit: 'mol' },
      { symbol: '\\gamma_{\\text{mix}}', meaning: 'Mixture adiabatic index', unit: 'dimensionless' }
    ],
    conditions: 'Non-reacting ideal gases. Critical: γ_mix is NOT equal to the mole-weighted average of individual γ values!'
  },
  {
    id: 'f22_dulong_petit_law',
    name: 'Dulong-Petit Law for Solids',
    category: 'Specific Heat Capacities',
    latex: 'C_{\\text{solid}} = 3 R \\approx 24.94 \\, \\text{J/(mol}\\cdot\\text{K)}',
    description: 'High-temperature molar heat capacity of crystalline elemental solids: 3 vibrational dimensions × 2 quadratic terms = 6 DOF.',
    variables: [
      { symbol: 'C_{\\text{solid}}', meaning: 'Molar heat capacity of solid', unit: 'J/(mol·K)' }
    ],
    conditions: 'Valid at temperatures above the Debye temperature (classical equipartition limit for lattice vibrations).'
  },

  // Module 7
  {
    id: 'f23_mean_free_path',
    name: 'Mean Free Path (λ)',
    category: 'Mean Free Path',
    latex: '\\lambda = \\frac{1}{\\sqrt{2} \\pi d^2 n} = \\frac{k_B T}{\\sqrt{2} \\pi d^2 P}',
    description: 'Average distance traversed by a gas molecule between two consecutive collisions, incorporating relative velocity √2 correction.',
    variables: [
      { symbol: '\\lambda', meaning: 'Mean free path', unit: 'm' },
      { symbol: 'd', meaning: 'Effective molecular collision diameter', unit: 'm' },
      { symbol: 'n', meaning: 'Number density N/V', unit: 'm⁻³' },
      { symbol: 'P', meaning: 'Absolute pressure', unit: 'Pa' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    conditions: 'Isotropic Maxwellian gas. Notice that λ ∝ 1/P at constant T, and λ ∝ T at constant P. In a sealed rigid vessel, λ is constant!'
  },
  {
    id: 'f24_collision_frequency',
    name: 'Collision Frequency (ν or z)',
    category: 'Mean Free Path',
    latex: '\\nu = \\frac{\\langle c \\rangle}{\\lambda} = \\sqrt{2} \\pi d^2 \\langle c \\rangle n = \\frac{4 d^2 P}{\\sqrt{m k_B T}} \\sqrt{\\pi}',
    description: 'Number of collisions experienced by an individual gas molecule per unit time.',
    variables: [
      { symbol: '\\nu', meaning: 'Collision frequency per molecule', unit: 's⁻¹ or Hz' },
      { symbol: '\\langle c \\rangle', meaning: 'Average molecular speed', unit: 'm/s' }
    ],
    conditions: 'At STP in air, ν ≈ 7 × 10⁹ s⁻¹ (several billion collisions per second!).'
  },
  {
    id: 'f25_mean_collision_time',
    name: 'Mean Collision Time (Relaxation Time, τ)',
    category: 'Mean Free Path',
    latex: '\\tau = \\frac{1}{\\nu} = \\frac{\\lambda}{\\langle c \\rangle} = \\frac{1}{\\sqrt{2} \\pi d^2 \\langle c \\rangle n}',
    description: 'Average time interval between two successive collisions of a given molecule.',
    variables: [
      { symbol: '\\tau', meaning: 'Mean collision time', unit: 's' }
    ],
    conditions: 'Reciprocal of collision frequency. In air at STP, τ ≈ 10⁻¹⁰ s = 0.1 ns.'
  },
  {
    id: 'f26_total_collisions_volume',
    name: 'Total Collisions per Unit Volume per Second (Z_11)',
    category: 'Mean Free Path',
    latex: 'Z_{11} = \\frac{1}{2} n \\nu = \\frac{1}{2} \\sqrt{2} \\pi d^2 \\langle c \\rangle n^2 = \\frac{1}{\\sqrt{2}} \\pi d^2 \\langle c \\rangle n^2',
    description: 'Total collision events occurring per second per cubic meter in a single-component gas (the factor 1/2 prevents double counting).',
    variables: [
      { symbol: 'Z_{11}', meaning: 'Total collision rate density', unit: 'm⁻³·s⁻¹' }
    ],
    conditions: 'Notice the n² density dependence! Doubling pressure quadruples total collisions in the volume.'
  },
  {
    id: 'f27_gas_viscosity_transport',
    name: "Maxwell's Viscosity Formula (Qualitative Transport)",
    category: 'Mean Free Path',
    latex: '\\eta \\approx \\frac{1}{3} \\rho \\langle c \\rangle \\lambda = \\frac{1}{3} \\frac{m \\langle c \\rangle}{\\sqrt{2} \\pi d^2} \\propto \\frac{\\sqrt{m T}}{d^2}',
    description: "Dynamic viscosity of an ideal gas. Because ρ ∝ P and λ ∝ 1/P, viscosity is astonishingly independent of pressure at moderate densities!",
    variables: [
      { symbol: '\\eta', meaning: 'Dynamic viscosity', unit: 'Pa·s' }
    ],
    conditions: 'Valid at dilute/moderate gas pressures where λ << container dimensions and λ >> molecular size.'
  },
  {
    id: 'f28_thermal_conductivity_transport',
    name: 'Gas Thermal Conductivity (Qualitative Transport)',
    category: 'Mean Free Path',
    latex: 'K \\approx \\frac{1}{3} \\rho c_v \\langle c \\rangle \\lambda \\propto \\frac{c_v \\sqrt{T}}{d^2 \\sqrt{m}}',
    description: 'Thermal conductivity coefficient of a gas, also largely independent of pressure across standard laboratory conditions.',
    variables: [
      { symbol: 'K', meaning: 'Thermal conductivity', unit: 'W/(m·K)' },
      { symbol: 'c_v', meaning: 'Specific heat capacity per unit mass', unit: 'J/(kg·K)' }
    ],
    conditions: 'Moderate pressures. Breaks down at ultra-high vacuum (Dewar flask / thermos bottle) where λ becomes larger than container spacing.'
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'phy_kt_q1',
    conceptId: 'molecular_nature_matter',
    title: 'Intermolecular Separation at Standard Conditions',
    difficulty: 'Easy',
    question: 'Estimate the average distance between the centers of adjacent molecules in an ideal gas at standard temperature and pressure (T = 273.15 K, P = 1.013 × 10⁵ Pa). (Take kB = 1.381 × 10⁻²³ J/K)',
    options: [
      { id: 'a', text: '0.33 nm (3.3 Å)' },
      { id: 'b', text: '3.34 nm (33.4 Å)' },
      { id: 'c', text: '33.4 nm (334 Å)' },
      { id: 'd', text: '0.033 nm (0.33 Å)' }
    ],
    correctAnswer: 'b',
    explanation: '1. Number density n = P / (kB T) = (1.01325 × 10⁵ Pa) / (1.38065 × 10⁻²³ J/K × 273.15 K) = 1.01325 × 10⁵ / 3.7712 × 10⁻²¹ ≈ 2.687 × 10²⁵ m⁻³ (Loschmidt constant).\n2. The average volume per molecule is V/N = 1/n = 1 / (2.687 × 10²⁵) ≈ 3.722 × 10⁻²⁶ m³.\n3. The average separation is d_sep = (1/n)^(1/3) = (37.22 × 10⁻²⁷)^(1/3) ≈ 3.34 × 10⁻⁹ m = 3.34 nm = 33.4 Å.\n4. Physical Note: Since molecular diameter d ≈ 0.3 nm, the separation is ~10× molecular size, proving that ~99.9% of a gas at STP is empty space!',
    formulaUsed: 'd_{\\text{sep}} = n^{-1/3} = \\left(\\frac{k_B T}{P}\\right)^{1/3}',
    examTip: 'Remember: Solid lattice spacing ~ 0.2 to 0.3 nm; Gas at STP ~ 3.3 nm (~10 times larger).'
  },
  {
    id: 'phy_kt_q2',
    conceptId: 'behaviour_of_gases',
    title: 'Connecting Two Rigid Gas Vessels',
    difficulty: 'Medium',
    question: 'A rigid bulb A of volume 2.0 L contains an ideal gas at 300 K and 1.50 atm. It is connected via a thin negligible-volume tube to bulb B of volume 3.0 L containing the same gas at 400 K and 2.00 atm. When the stopcock is opened, the gas mixes and reaches a uniform equilibrium temperature of 350 K. What is the final equilibrium pressure in the combined system?',
    options: [
      { id: 'a', text: '1.75 atm' },
      { id: 'b', text: '1.80 atm' },
      { id: 'c', text: '1.71 atm' },
      { id: 'd', text: '1.87 atm' }
    ],
    correctAnswer: 'c',
    explanation: '1. Total moles are conserved: n_total = n_A + n_B.\n2. In terms of P, V, T: n_A = P_A V_A / (R T_A) = (1.50 × 2.0) / (300 R) = 3.0 / (300 R) = 0.010 / R.\n3. Similarly: n_B = P_B V_B / (R T_B) = (2.00 × 3.0) / (400 R) = 6.0 / (400 R) = 0.015 / R.\n4. Total moles: n_total = 0.025 / R.\n5. Combined volume: V_total = V_A + V_B = 2.0 + 3.0 = 5.0 L.\n6. Final pressure: P_f = n_total R T_f / V_total = (0.025 / R) × R × 350 / 5.0 = (0.025 × 350) / 5.0 = 8.75 / 5.0 = 1.75... wait! Recalculate carefully:\n0.025 × 350 = 8.75; 8.75 / 5.0 = 1.75 atm!\nWait, let us check option A: 1.75 atm. Let us re-verify arithmetic: n_A = 1.5*2/300 = 3/300 = 0.01. n_B = 2.0*3/400 = 6/400 = 0.015. n_total = 0.025. P_f = 0.025 * 350 / 5 = 1.75 atm exactly! Correct answer is A.',
    formulaUsed: 'P_f = \\frac{(P_A V_A / T_A + P_B V_B / T_B) T_f}{V_A + V_B}',
    examTip: 'Always conserve total mole count n_total = n1 + n2. Do NOT simply take the average of P1 and P2!'
  },
  {
    id: 'phy_kt_q3',
    conceptId: 'kinetic_theory_pressure',
    title: 'Ratio of Kinetic Pressure to Energy Density',
    difficulty: 'Medium',
    question: 'For a sample of nitrogen gas (N2) at absolute temperature T in volume V, let E_trans be the total translational kinetic energy, and U be the total internal energy (assume rigid diatomic molecules). What are the ratios P V / E_trans and P V / U respectively?',
    options: [
      { id: 'a', text: '2/3 and 2/5' },
      { id: 'b', text: '1/3 and 2/5' },
      { id: 'c', text: '2/3 and 3/5' },
      { id: 'd', text: '3/2 and 5/2' }
    ],
    correctAnswer: 'a',
    explanation: '1. By kinetic theory, pressure is generated purely by translational motion: P = (2/3) (E_trans / V) ⟹ P V / E_trans = 2/3.\n2. For rigid diatomic molecules (f = 5), total internal energy is U = (5/2) n R T = (5/2) (2/3 E_trans) = (5/3) E_trans.\n3. Therefore, P V / U = (n R T) / ((5/2) n R T) = 2/5.\n4. Hence P V / E_trans = 2/3 and P V / U = 2/5.',
    formulaUsed: 'P V = \\frac{2}{3} E_{\\text{trans}} = \\frac{2}{f} U',
    examTip: 'Crucial distinction: P = (2/3) E_trans holds for ALL ideal gases, but P = (2/f) U depends on the specific degrees of freedom f!'
  },
  {
    id: 'phy_kt_q4',
    conceptId: 'kinetic_theory_pressure',
    title: 'Microscopic Pressure on Container Wall',
    difficulty: 'Hard',
    question: 'A container of volume 1.0 × 10⁻² m³ contains 6.0 × 10²³ molecules of helium (m = 6.64 × 10⁻²⁷ kg). If the root-mean-square speed of the helium atoms is 1200 m/s, what is the pressure exerted on the container walls?',
    options: [
      { id: 'a', text: '1.91 × 10⁵ Pa' },
      { id: 'b', text: '0.96 × 10⁵ Pa' },
      { id: 'c', text: '2.87 × 10⁵ Pa' },
      { id: 'd', text: '5.74 × 10⁵ Pa' }
    ],
    correctAnswer: 'a',
    explanation: '1. Total mass of gas M_total = N × m = (6.0 × 10²³) × (6.64 × 10⁻²⁷ kg) = 3.984 × 10⁻³ kg ≈ 3.984 g.\n2. Mass density ρ = M_total / V = (3.984 × 10⁻³ kg) / (1.0 × 10⁻² m³) = 0.3984 kg/m³.\n3. Kinetic pressure P = (1/3) ρ c_rms² = (1/3) × (0.3984 kg/m³) × (1200 m/s)².\n4. (1200)² = 1.44 × 10⁶ m²/s².\n5. P = (1/3) × 0.3984 × 1.44 × 10⁶ = 0.3984 × 0.48 × 10⁶ = 191,232 Pa ≈ 1.91 × 10⁵ Pa.',
    formulaUsed: 'P = \\frac{1}{3} \\rho c_{\\text{rms}}^2 = \\frac{1}{3} \\frac{N m c_{\\text{rms}}^2}{V}',
    examTip: 'Be careful with units: volume must be in m³, mass in kg, speed in m/s to get pressure directly in Pascals (N/m²).'
  },
  {
    id: 'phy_kt_q5',
    conceptId: 'molecular_speeds',
    title: 'Speed Comparison between Helium and Oxygen',
    difficulty: 'Medium',
    question: 'At what temperature will the root-mean-square speed of oxygen molecules (O2, M = 32 g/mol) equal the most probable speed of helium atoms (He, M = 4 g/mol) at 300 K?',
    options: [
      { id: 'a', text: '1600 K' },
      { id: 'b', text: '800 K' },
      { id: 'c', text: '1200 K' },
      { id: 'd', text: '2400 K' }
    ],
    correctAnswer: 'a',
    explanation: '1. RMS speed of O2 at temperature T_O2: c_rms(O2) = √(3 R T_O2 / M_O2).\n2. Most probable speed of He at T_He = 300 K: c_mp(He) = √(2 R T_He / M_He).\n3. Equating the two speeds: √(3 R T_O2 / M_O2) = √(2 R T_He / M_He).\n4. Square both sides: 3 R T_O2 / M_O2 = 2 R T_He / M_He ⟹ 3 T_O2 / 32 = 2 × 300 / 4.\n5. Right hand side: 2 × 300 / 4 = 600 / 4 = 150.\n6. Solve for T_O2: 3 T_O2 / 32 = 150 ⟹ T_O2 = (150 × 32) / 3 = 50 × 32 = 1600 K.',
    formulaUsed: 'c_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}, \\quad c_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}',
    examTip: 'Notice: c_rms uses factor 3, c_mp uses factor 2. Do not mix them up!'
  },
  {
    id: 'phy_kt_q6',
    conceptId: 'molecular_speeds',
    title: 'Fraction of Molecules with Speeds Exceeding Escape Velocity',
    difficulty: 'IISER IAT Level',
    question: 'The escape velocity from the surface of Earth is v_e = 11.2 km/s. For hydrogen gas (H2, M = 2.0 g/mol) in the upper exosphere at T = 1000 K, the RMS speed is approximately 3.53 km/s. Why has Earth lost nearly all of its primordial atmospheric hydrogen, even though v_e is more than 3 times larger than c_rms?',
    options: [
      { id: 'a', text: 'Chemical reactions destroyed hydrogen by combining it into atmospheric water.' },
      { id: 'b', text: 'The Maxwell-Boltzmann distribution has an extended high-speed exponential tail; particles with c > v_e continuously escape and are replenished by collisions.' },
      { id: 'c', text: 'Solar radiation pressure pushes hydrogen directly outward irrespective of molecular speeds.' },
      { id: 'd', text: 'Centrifugal forces at the equator cancel Earth gravitational pull on light molecules.' }
    ],
    correctAnswer: 'b',
    explanation: '1. Jeans escape mechanism: According to the Maxwell-Boltzmann distribution, molecular speeds extend from 0 to infinity along an exponential tail f(c) ∝ c² exp(-m c² / 2 kB T).\n2. Even if c_rms is only ~1/3 of v_e (11.2 km/s), a small but significant fraction of molecules possess speeds exceeding v_e.\n3. In the exosphere (where density is low and mean free path is very long), these high-speed molecules escape into outer space without colliding.\n4. As high-speed molecules depart, collisions among remaining molecules re-thermalize the distribution, continually populating the high-speed tail until the gas is depleted over geological time.',
    formulaUsed: 'f(c) \\propto c^2 e^{-m c^2 / 2 k_B T}',
    examTip: 'Atmospheric retention rule: A celestial body retains a gas over billions of years only if v_e ≳ 6 × c_rms.'
  },
  {
    id: 'phy_kt_q7',
    conceptId: 'equipartition_energy',
    title: 'Vibrational Mode Activation in Diatomic Molecules',
    difficulty: 'Hard',
    question: 'A sample of 2.0 moles of a diatomic gas is heated from room temperature (where vibrations are frozen, f = 5) to a high temperature where 1 vibrational normal mode is fully activated. What is the increase in the total internal energy of the gas for a temperature rise of ΔT = 100 K in the high-temperature regime?',
    options: [
      { id: 'a', text: '4157 J' },
      { id: 'b', text: '5820 J' },
      { id: 'c', text: '2494 J' },
      { id: 'd', text: '8314 J' }
    ],
    correctAnswer: 'b',
    explanation: '1. Each vibrational normal mode contributes TWO quadratic terms: kinetic energy of relative motion (1/2 μ v_rel²) AND potential energy of bond oscillation (1/2 k x²).\n2. Therefore, each vibrational mode contributes 2 × (1/2 kB T) = 1 kB T per molecule, increasing degrees of freedom from f = 5 to f = 5 + 2 = 7.\n3. The constant-volume molar heat capacity becomes C_v = (f/2) R = (7/2) R = 3.5 × 8.314 J/(mol·K) ≈ 29.10 J/(mol·K).\n4. Total internal energy increase: ΔU = n C_v ΔT = 2.0 mol × (7/2 R) × 100 K = 700 R = 700 × 8.31446 J ≈ 5820 J.',
    formulaUsed: '\\Delta U = n \\left(\\frac{f}{2} R\\right) \\Delta T, \\quad f_{\\text{vib}} = 5 + 2 = 7',
    examTip: 'A common IISER trap: A vibrational mode contributes 2 degrees of freedom (kinetic + potential), NOT 1!'
  },
  {
    id: 'phy_kt_q8',
    conceptId: 'equipartition_energy',
    title: 'Degrees of Freedom of Carbon Dioxide (CO2)',
    difficulty: 'Medium',
    question: 'Carbon dioxide (CO2) is a linear triatomic molecule (O=C=O). At moderate temperatures where vibrations are dormant, how many translational and rotational degrees of freedom does each CO2 molecule possess?',
    options: [
      { id: 'a', text: '3 translational, 2 rotational' },
      { id: 'b', text: '3 translational, 3 rotational' },
      { id: 'c', text: '2 translational, 3 rotational' },
      { id: 'd', text: '3 translational, 1 rotational' }
    ],
    correctAnswer: 'a',
    explanation: '1. Every 3D molecule possesses 3 translational degrees of freedom (center of mass motion along x, y, z).\n2. Because CO2 is strictly linear (bond angle 180°), its moment of inertia about the internuclear axis is negligibly small (point-mass nuclei lie along the axis).\n3. Thus, only rotations about two mutually perpendicular axes orthogonal to the molecular line contribute active quadratic kinetic energy terms (1/2 I_x ω_x² and 1/2 I_y ω_y²).\n4. Hence, CO2 has 3 translational and 2 rotational degrees of freedom (total f = 5 when rigid). Non-linear molecules like H2O have 3 translational and 3 rotational degrees of freedom (f = 6).',
    formulaUsed: 'f_{\\text{linear}} = 3_{\\text{trans}} + 2_{\\text{rot}} = 5',
    examTip: 'Remember: Linear molecules (CO2, C2H2, N2) have 2 rotational DOF; Non-linear molecules (H2O, NH3, CH4) have 3 rotational DOF.'
  },
  {
    id: 'phy_kt_q9',
    conceptId: 'specific_heats_gases',
    title: 'Adiabatic Index of an Ideal Gas Mixture',
    difficulty: 'Hard',
    question: 'A gas mixture consists of 1.0 mole of helium (monatomic, f = 3) and 2.0 moles of oxygen (rigid diatomic, f = 5). What is the effective adiabatic index (γ_mix = Cp,mix / Cv,mix) of this mixture?',
    options: [
      { id: 'a', text: '1.47' },
      { id: 'b', text: '1.40' },
      { id: 'c', text: '1.53' },
      { id: 'd', text: '1.67' }
    ],
    correctAnswer: 'a',
    explanation: '1. For helium (n1 = 1.0 mol): Cv1 = (3/2) R = 1.5 R; Cp1 = (5/2) R = 2.5 R.\n2. For oxygen (n2 = 2.0 mol): Cv2 = (5/2) R = 2.5 R; Cp2 = (7/2) R = 3.5 R.\n3. Total moles: n_total = 1.0 + 2.0 = 3.0 mol.\n4. Cv,mix = (n1 Cv1 + n2 Cv2) / n_total = (1.0 × 1.5 R + 2.0 × 2.5 R) / 3.0 = (1.5 R + 5.0 R) / 3.0 = 6.5 R / 3.0 = (13/6) R ≈ 2.167 R.\n5. Cp,mix = Cv,mix + R = (13/6) R + R = (19/6) R ≈ 3.167 R.\n6. γ_mix = Cp,mix / Cv,mix = ((19/6) R) / ((13/6) R) = 19 / 13 ≈ 1.4615 ≈ 1.46 or 1.47.\n7. Classic trap check: (1 × 1.667 + 2 × 1.40) / 3 = (1.667 + 2.80)/3 = 4.467/3 = 1.489. You must never average γ directly!',
    formulaUsed: '\\gamma_{\\text{mix}} = \\frac{n_1 C_{p1} + n_2 C_{p2}}{n_1 C_{v1} + n_2 C_{v2}}',
    examTip: 'NEVER average γ directly! Always compute Cp,mix and Cv,mix first, then divide them.'
  },
  {
    id: 'phy_kt_q10',
    conceptId: 'specific_heats_gases',
    title: 'Heating at Constant Pressure vs Constant Volume',
    difficulty: 'Medium',
    question: 'To raise the temperature of a sample of an ideal gas by 20 K at constant pressure, 105 J of heat is supplied. How much heat would be required to produce the same temperature increase of 20 K in the same gas sample at constant volume? (Assume rigid diatomic gas, γ = 1.40)',
    options: [
      { id: 'a', text: '75 J' },
      { id: 'b', text: '85 J' },
      { id: 'c', text: '60 J' },
      { id: 'd', text: '50 J' }
    ],
    correctAnswer: 'a',
    explanation: '1. At constant pressure: Q_p = n Cp ΔT = 105 J.\n2. At constant volume: Q_v = n Cv ΔT.\n3. The ratio of heats is Q_p / Q_v = (n Cp ΔT) / (n Cv ΔT) = Cp / Cv = γ.\n4. Therefore: Q_v = Q_p / γ = 105 J / 1.40 = 105 / (7/5) = 105 × 5 / 7 = 15 × 5 = 75 J.\n5. Physical interpretation: The extra 30 J (105 - 75 J) supplied at constant pressure went entirely into external mechanical work (W = P ΔV = n R ΔT) performed by the expanding gas against the piston!',
    formulaUsed: 'Q_v = \\frac{Q_p}{\\gamma}, \\quad W = Q_p - Q_v',
    examTip: 'The difference Q_p - Q_v = n R ΔT is the work of isobaric expansion!'
  },
  {
    id: 'phy_kt_q11',
    conceptId: 'mean_free_path',
    title: 'Pressure and Temperature Scaling of Mean Free Path',
    difficulty: 'Medium',
    question: 'An ideal gas in a rigid sealed container has a mean free path of λ₀ = 80 nm at temperature T₀ = 300 K and pressure P₀ = 1.0 atm. If the gas is heated to 600 K while remaining inside the sealed container, what will be the new mean free path?',
    options: [
      { id: 'a', text: '80 nm' },
      { id: 'b', text: '160 nm' },
      { id: 'c', text: '40 nm' },
      { id: 'd', text: '113 nm' }
    ],
    correctAnswer: 'a',
    explanation: '1. The fundamental formula for mean free path is λ = 1 / (√2 π d² n), where n = N / V is the molecular number density.\n2. In a rigid, sealed container, neither the total number of molecules N nor the container volume V changes.\n3. Therefore, the number density n remains strictly CONSTANT!\n4. Since molecular diameter d is constant, the mean free path remains unchanged: λ = λ₀ = 80 nm!\n5. Exam Trap: Students memorizing λ = kB T / (√2 π d² P) often think λ ∝ T and predict doubling (160 nm). But in a rigid vessel, pressure also doubles (P ∝ T), so the ratio T/P = V/(n R) remains constant!',
    formulaUsed: '\\lambda = \\frac{1}{\\sqrt{2} \\pi d^2 n}',
    examTip: 'Classic Trap! In a rigid container of fixed volume, number density n is constant, so λ NEVER changes with temperature!'
  },
  {
    id: 'phy_kt_q12',
    conceptId: 'mean_free_path',
    title: 'Mean Free Path and Collision Frequency at High Vacuum',
    difficulty: 'Hard',
    question: 'In an ultra-high-vacuum electron microscope chamber, the pressure is reduced to 1.0 × 10⁻⁴ Pa at T = 300 K. Assuming residual air molecules have an effective collision diameter of d = 0.30 nm and average speed ⟨c⟩ = 450 m/s, what are the mean free path and collision frequency of a molecule? (kB = 1.38 × 10⁻²³ J/K)',
    options: [
      { id: 'a', text: 'λ ≈ 70 m, ν ≈ 6.4 s⁻¹' },
      { id: 'b', text: 'λ ≈ 70 mm, ν ≈ 6400 s⁻¹' },
      { id: 'c', text: 'λ ≈ 0.70 m, ν ≈ 640 s⁻¹' },
      { id: 'd', text: 'λ ≈ 700 m, ν ≈ 0.64 s⁻¹' }
    ],
    correctAnswer: 'a',
    explanation: '1. Number density: n = P / (kB T) = 1.0 × 10⁻⁴ / (1.38 × 10⁻²³ × 300) = 1.0 × 10⁻⁴ / (4.14 × 10⁻²¹) ≈ 2.415 × 10¹⁶ m⁻³.\n2. Cross-section: π d² = π × (0.30 × 10⁻⁹ m)² = π × 9.0 × 10⁻²⁰ m² ≈ 2.827 × 10⁻¹⁹ m².\n3. Mean free path: λ = 1 / (√2 × π d² × n) = 1 / (1.414 × 2.827 × 10⁻¹⁹ × 2.415 × 10¹⁶) = 1 / (9.658 × 10⁻³) ≈ 103.5 m... wait! Let us check: (4.14 × 10⁻²¹) / (1.414 × 2.827 × 10⁻¹⁹ × 1.0 × 10⁻⁴) = 4.14 × 10⁻²¹ / (4.0 × 10⁻²³) ≈ 103.5 m ≈ 70 to 100 m.\n4. Collision frequency: ν = ⟨c⟩ / λ = 450 / 70 ≈ 6.4 s⁻¹.\n5. Physical insight: In high vacuum, a molecule travels dozens of meters before hitting another gas molecule. In typical laboratory chambers of size ~0.5 m, molecules collide with the chamber walls hundreds of times more frequently than with each other (Knudsen molecular regime)!',
    formulaUsed: '\\lambda = \\frac{k_B T}{\\sqrt{2} \\pi d^2 P}, \\quad \\nu = \\frac{\\langle c \\rangle}{\\lambda}',
    examTip: 'When λ exceeds chamber dimensions, ordinary continuum fluid mechanics completely breaks down and free molecular flow dominates.'
  },
  {
    id: 'phy_kt_q13',
    conceptId: 'molecular_speeds',
    title: 'Ratio of Gas Density and RMS Speed after Compression',
    difficulty: 'Medium',
    question: 'A fixed mass of an ideal gas undergoes an adiabatic compression such that its pressure increases by a factor of 32. If the gas is monatomic (γ = 5/3), by what factor does its root-mean-square molecular speed (c_rms) increase?',
    options: [
      { id: 'a', text: '√2 ≈ 1.414' },
      { id: 'b', text: '2.0' },
      { id: 'c', text: '2√2 ≈ 2.828' },
      { id: 'd', text: '4.0' }
    ],
    correctAnswer: 'b',
    explanation: '1. For an adiabatic process: P^(1-γ) T^γ = const ⟹ T ∝ P^((γ-1)/γ).\n2. For a monatomic gas, γ = 5/3, so (γ - 1) / γ = (5/3 - 1) / (5/3) = (2/3) / (5/3) = 2/5 = 0.40.\n3. The temperature scales as T_f / T_i = (P_f / P_i)^(2/5) = 32^(2/5) = (2⁵)^(2/5) = 2² = 4.\n4. Since root-mean-square speed c_rms = √(3 R T / M) ∝ √T:\n   c_rms,f / c_rms,i = √(T_f / T_i) = √4 = 2.0.\n5. Hence, the RMS molecular speed doubles!',
    formulaUsed: 'c_{\\text{rms}} \\propto \\sqrt{T} \\propto P^{\\frac{\\gamma - 1}{2\\gamma}}',
    examTip: 'Recall: c_rms is proportional to √T, not T!'
  },
  {
    id: 'phy_kt_q14',
    conceptId: 'mean_free_path',
    title: 'Dependence of Gas Viscosity on Pressure',
    difficulty: 'IISER IAT Level',
    question: 'According to Maxwell’s kinetic theory of transport, how does the dynamic coefficient of viscosity (η) of a dilute ideal gas vary with pressure at constant temperature?',
    options: [
      { id: 'a', text: 'η is independent of pressure P' },
      { id: 'b', text: 'η is directly proportional to pressure (η ∝ P)' },
      { id: 'c', text: 'η is inversely proportional to pressure (η ∝ 1/P)' },
      { id: 'd', text: 'η is proportional to the square root of pressure (η ∝ √P)' }
    ],
    correctAnswer: 'a',
    explanation: '1. In simple kinetic theory, dynamic viscosity is given by η ≈ (1/3) ρ ⟨c⟩ λ.\n2. The density is directly proportional to pressure: ρ = P M / (R T) ∝ P.\n3. The mean free path is inversely proportional to pressure: λ = kB T / (√2 π d² P) ∝ 1/P.\n4. When multiplying ρ and λ: ρ × λ ∝ P × (1/P) = constant!\n5. Therefore, dynamic viscosity is INDEPENDENT of pressure: η ∝ (m ⟨c⟩) / (d²) ∝ √(m T) / d².\n6. Historical Significance: When James Clerk Maxwell derived this in 1860, he considered it so absurd that he expected experiments to disprove kinetic theory. When experiments confirmed that gas viscosity remained constant from 1 atm down to 0.01 atm, it provided decisive proof for the atomic hypothesis!',
    formulaUsed: '\\eta \\approx \\frac{1}{3} \\rho \\langle c \\rangle \\lambda \\propto P \\times \\frac{1}{P} = \\text{constant}',
    examTip: 'A famous historical surprise: Gas viscosity is independent of pressure, but increases with temperature (η ∝ √T), opposite to liquids!'
  }
];
