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

export interface MolecularQuantityTableItem {
  quantity: string;
  symbol: string;
  siUnit: string;
  dimensions: string;
  definingFormula: string;
  physicalSignificance: string;
}

export interface GasLawTableItem {
  lawName: string;
  constantCondition: string;
  proportionality: string;
  mathematicalEquation: string;
  graphicalFeature: string;
  iiserExamTrap: string;
}

export interface MolecularSpeedTableItem {
  speedType: string;
  symbol: string;
  formulaMolecular: string;
  formulaMolar: string;
  formulaPressureDensity: string;
  ratioToVmp: string;
  physicalMeaning: string;
}

export interface EquipartitionTableItem {
  molecularGeometry: string;
  fTrans: number;
  fRot: number;
  fVibModes: number;
  fTotalQuadratic: number;
  averageEnergyPerMolecule: string;
  molarInternalEnergy: string;
  exampleGases: string;
}

export interface SpecificHeatTableItem {
  gasClassification: string;
  activeDegreesOfFreedom: string;
  cvMolar: string;
  cpMolar: string;
  mayersCheck: string;
  gammaRatio: string;
  temperatureRegime: string;
}

export interface MeanFreePathTableItem {
  parameter: string;
  symbol: string;
  formula: string;
  siUnit: string;
  variationConstantT: string;
  variationConstantP: string;
  variationConstantV: string;
  commonMisconception: string;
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

// ── 6 OFFICIAL SYLLABUS MODULES ─────────────────────────────────────────────

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'module-1',
    number: 1,
    title: 'Molecular Nature of Matter',
    shortTitle: 'Molecular Nature',
    description: 'Atoms, molecules, mole concept, Avogadro constant, single-molecule mass, number density, mass density, and intermolecular spacing scales.',
    cardCount: 14
  },
  {
    id: 'module-2',
    number: 2,
    title: 'Behaviour of Gases',
    shortTitle: 'Behaviour of Gases',
    description: 'Gas laws (Boyle, Charles, Gay-Lussac, Avogadro), ideal-gas equation pV = nRT = N k_B T, gas density relationships, and real-gas limitations.',
    cardCount: 15
  },
  {
    id: 'module-3',
    number: 3,
    title: 'Kinetic Theory of an Ideal Gas',
    shortTitle: 'Kinetic Theory & Speeds',
    description: 'Kinetic assumptions, elastic wall collisions, microscopic pressure p = (1/3)ρ v_rms^2, molecular kinetic energy, RMS, mean, and most probable speeds.',
    cardCount: 22
  },
  {
    id: 'module-4',
    number: 4,
    title: 'Law of Equipartition of Energy',
    shortTitle: 'Equipartition of Energy',
    description: 'Equipartition theorem, translational, rotational and vibrational degrees of freedom, internal energy U = (f/2)nRT, and quantum freeze-out.',
    cardCount: 15
  },
  {
    id: 'module-5',
    number: 5,
    title: 'Specific Heat Capacity',
    shortTitle: 'Specific Heat Capacity',
    description: 'Molar heat capacities Cv,m and Cp,m, Mayer\'s relation Cp - Cv = R, adiabatic index γ = 1 + 2/f, gas mixtures, and temperature variations.',
    cardCount: 16
  },
  {
    id: 'module-6',
    number: 6,
    title: 'Mean Free Path',
    shortTitle: 'Mean Free Path',
    description: 'Collision cross-section, Clausius-Maxwell mean free path λ = 1/(√2 π d^2 n_N), collision frequency z_coll, mean collision time, and p-T dependencies.',
    cardCount: 16
  }
];

// ── 80+ MASTER FORMULA VAULT ENTRIES ────────────────────────────────────────

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // ── MODULE 01: MOLECULAR NATURE OF MATTER ──
  {
    id: 'kt-01-01',
    name: 'Avogadro Constant (Exact SI Value)',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Fundamental Constant',
    type: 'core',
    latex: 'N_A = 6.02214076 \\times 10^{23} \\text{ mol}^{-1}',
    description: 'The exact number of specified elementary entities (atoms, molecules, ions) contained in exactly one mole of substance under the modern SI definition.',
    variables: [
      { symbol: 'N_A', meaning: 'Avogadro constant', unit: '\\text{mol}^{-1}' }
    ],
    validity: [
      'Universal SI defining constant (exact by international convention since 2019)',
      'Applies to any specified chemical entity (atoms, molecules, electrons, ions)'
    ],
    whenToUse: 'Use whenever converting between macroscopic amounts of substance (moles) and microscopic particle counts.',
    examInsight: 'N_A has units of mol^{-1}, not dimensionless. It bridges the microscopic mass domain (amu / daltons) to the macroscopic kilogram domain.',
    relatedIds: ['kt-01-02', 'kt-01-03', 'kt-01-06'],
    dimensions: '\\text{N}^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-01-02',
    name: 'Total Number of Molecules from Moles',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Mole Concept',
    type: 'equation',
    latex: 'N = n N_A',
    description: 'Relates the total number of particles N in a sample to the chemical amount of substance n in moles.',
    variables: [
      { symbol: 'N', meaning: 'Total number of molecules or particles', unit: '\\text{dimensionless}' },
      { symbol: 'n', meaning: 'Chemical amount of substance', unit: '\\text{mol}' },
      { symbol: 'N_A', meaning: 'Avogadro constant', unit: '\\text{mol}^{-1}' }
    ],
    validity: [
      'Applies to all homogeneous chemical substances',
      'n > 0 for physical gas samples'
    ],
    whenToUse: 'Convert moles of gas to the exact count of microscopic particles for kinetic theory derivations.',
    examInsight: 'Never confuse n (number of moles) with N (total molecules) or n_N (number density N/V). Each represents a completely distinct physical quantity.',
    relatedIds: ['kt-01-01', 'kt-01-03', 'kt-01-08'],
    dimensions: '1'
  },
  {
    id: 'kt-01-03',
    name: 'Chemical Amount of Substance (Moles from Molecules)',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Mole Concept',
    type: 'equation',
    latex: 'n = \\frac{N}{N_A}',
    description: 'Inversion of the mole definition, giving the chemical amount in moles from a known molecular population.',
    variables: [
      { symbol: 'n', meaning: 'Amount of substance in moles', unit: '\\text{mol}' },
      { symbol: 'N', meaning: 'Total particle count', unit: '\\text{dimensionless}' },
      { symbol: 'N_A', meaning: 'Avogadro constant', unit: '\\text{mol}^{-1}' }
    ],
    validity: [
      'N \\ge 0',
      'N_A = 6.02214076 \\times 10^{23} \\text{ mol}^{-1}'
    ],
    whenToUse: 'Use when given the microscopic particle count and calculating macroscopic thermodynamic properties via R.',
    examInsight: 'For 1.2044 \\times 10^{24} molecules of gas, n = 2.0 \\text{ mol}.',
    relatedIds: ['kt-01-01', 'kt-01-02', 'kt-01-04'],
    dimensions: '\\text{N}'
  },
  {
    id: 'kt-01-04',
    name: 'Chemical Amount of Substance from Sample Mass',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Mole Concept',
    type: 'equation',
    latex: 'n = \\frac{m_{\\text{gas}}}{M_{\\text{mol}}} = \\frac{m_{\\text{sample}}}{M}',
    description: 'Determines the number of moles from the total mass of the gas sample and its molar mass.',
    variables: [
      { symbol: 'n', meaning: 'Amount of substance', unit: '\\text{mol}' },
      { symbol: 'm_{\\text{gas}}', meaning: 'Total mass of the gas sample', unit: '\\text{kg}' },
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass of the gas substance', unit: '\\text{kg/mol}' }
    ],
    validity: [
      'Molar mass M_{\\text{mol}} must be strictly in kg/mol when using SI units (e.g. N_2 is 0.028 kg/mol, not 28 g/mol)',
      'Pure substance of uniform molecular species'
    ],
    whenToUse: 'Essential conversion step in gas law and kinetic theory problems giving sample mass in grams or kilograms.',
    examInsight: 'IISER Trap: Chemical tables give molar masses in g/mol. In physics formulas with R = 8.314 J/(mol K), you MUST divide by 1000 to get kg/mol. Failing to do so throws RMS speeds off by √1000 ≈ 31.6!',
    relatedIds: ['kt-01-05', 'kt-01-06', 'kt-02-01'],
    dimensions: '\\text{N}',
    isHighYield: true
  },
  {
    id: 'kt-01-05',
    name: 'Total Mass of Gas Sample',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Mole Concept',
    type: 'equation',
    latex: 'm_{\\text{gas}} = n M_{\\text{mol}} = N m',
    description: 'Relates total gas mass to both macroscopic molar quantities and microscopic single-particle masses.',
    variables: [
      { symbol: 'm_{\\text{gas}}', meaning: 'Total gas mass', unit: '\\text{kg}' },
      { symbol: 'n', meaning: 'Amount of substance', unit: '\\text{mol}' },
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass', unit: '\\text{kg/mol}' },
      { symbol: 'N', meaning: 'Total molecules', unit: '\\text{dimensionless}' },
      { symbol: 'm', meaning: 'Mass of one single molecule', unit: '\\text{kg}' }
    ],
    validity: [
      'Conservation of mass in closed non-reacting systems',
      'All particles identical in single-component gas'
    ],
    whenToUse: 'Connects macroscopic gas scale to microscopic particle mass.',
    examInsight: 'Total mass m_{\\text{gas}} = N m = n N_A m = n M_{\\text{mol}} confirms that M_{\\text{mol}} = N_A m identically.',
    relatedIds: ['kt-01-04', 'kt-01-06', 'kt-01-09'],
    dimensions: '\\text{M}'
  },
  {
    id: 'kt-01-06',
    name: 'Mass of a Single Molecule',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Microscopic Properties',
    type: 'core',
    latex: 'm = \\frac{M_{\\text{mol}}}{N_A}',
    description: 'The microscopic mass of an individual molecule obtained by dividing the molar mass by Avogadro\'s constant.',
    variables: [
      { symbol: 'm', meaning: 'Mass of one molecule', unit: '\\text{kg}' },
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass in kg/mol', unit: '\\text{kg/mol}' },
      { symbol: 'N_A', meaning: 'Avogadro constant', unit: '\\text{mol}^{-1}' }
    ],
    validity: [
      'Applies to any defined chemical molecule or atom',
      'Requires M_{\\text{mol}} in kg/mol to yield m in kg'
    ],
    whenToUse: 'Use when calculating microscopic collision momentum, kinetic energy per molecule, or speeds via Boltzmann\'s constant k_B.',
    examInsight: 'For N_2: M_{\\text{mol}} = 0.028 \\text{ kg/mol} \\implies m = \\frac{0.028}{6.022 \\times 10^{23}} \\approx 4.65 \\times 10^{-26} \\text{ kg}.',
    relatedIds: ['kt-01-04', 'kt-01-07', 'kt-03-09'],
    dimensions: '\\text{M}',
    isHighYield: true
  },
  {
    id: 'kt-01-07',
    name: 'Molar Mass from Single-Molecule Mass',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Microscopic Properties',
    type: 'equation',
    latex: 'M_{\\text{mol}} = N_A m',
    description: 'Reconstruction of macroscopic molar mass from microscopic mass per molecule.',
    variables: [
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass', unit: '\\text{kg/mol}' },
      { symbol: 'N_A', meaning: 'Avogadro constant', unit: '\\text{mol}^{-1}' },
      { symbol: 'm', meaning: 'Mass of one molecule', unit: '\\text{kg}' }
    ],
    validity: ['Valid for all pure chemical species'],
    whenToUse: 'Deducing gas identity from mass spectrometry or molecular collision measurements.',
    examInsight: 'Notice the fundamental link: R = N_A k_B and M_{\\text{mol}} = N_A m. Therefore, \\frac{k_B}{m} = \\frac{R}{M_{\\text{mol}}}. This is why molecular formulas with k_B/m are identical to molar formulas with R/M_{\\text{mol}}.',
    relatedIds: ['kt-01-06', 'kt-02-01', 'kt-03-14'],
    dimensions: '\\text{M N}^{-1}'
  },
  {
    id: 'kt-01-08',
    name: 'Molecular Number Density',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Density Metrics',
    type: 'core',
    latex: 'n_N = \\frac{N}{V}',
    description: 'The number of molecules per unit volume of the gas sample. Crucial parameter determining collision rates and mean free path.',
    variables: [
      { symbol: 'n_N', meaning: 'Molecular number density', unit: '\\text{m}^{-3}' },
      { symbol: 'N', meaning: 'Total number of molecules', unit: '\\text{dimensionless}' },
      { symbol: 'V', meaning: 'Volume of the container', unit: '\\text{m}^3' }
    ],
    validity: [
      'Uniform spatial distribution in thermodynamic equilibrium',
      'V > 0'
    ],
    whenToUse: 'Fundamental variable in kinetic pressure derivations, collision cross-sections, and mean free path calculations.',
    examInsight: 'Do NOT confuse n_N (number density, units m^{-3}) with n (moles, units mol) or c_n (molar concentration n/V, units mol/m^3).',
    relatedIds: ['kt-01-09', 'kt-01-11', 'kt-06-05'],
    dimensions: '\\text{L}^{-3}',
    isHighYield: true
  },
  {
    id: 'kt-01-09',
    name: 'Mass Density from Number Density and Molecule Mass',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Density Metrics',
    type: 'equation',
    latex: '\\rho = \\frac{m_{\\text{gas}}}{V} = m \\left(\\frac{N}{V}\\right) = m n_N',
    description: 'Expresses macroscopic mass density directly in terms of microscopic particle mass and number density.',
    variables: [
      { symbol: '\\rho', meaning: 'Mass density of the gas', unit: '\\text{kg/m}^3' },
      { symbol: 'm', meaning: 'Mass of one molecule', unit: '\\text{kg}' },
      { symbol: 'n_N', meaning: 'Molecular number density', unit: '\\text{m}^{-3}' },
      { symbol: 'm_{\\text{gas}}', meaning: 'Total gas mass', unit: '\\text{kg}' },
      { symbol: 'V', meaning: 'Gas volume', unit: '\\text{m}^3' }
    ],
    validity: ['Single-component gas in spatial equilibrium'],
    whenToUse: 'Direct link between macroscopic fluid density ρ and kinetic theory microscopic quantities.',
    examInsight: 'Number density can be found directly from fluid density: n_N = \\rho / m.',
    relatedIds: ['kt-01-08', 'kt-01-10', 'kt-03-07'],
    dimensions: '\\text{M L}^{-3}'
  },
  {
    id: 'kt-01-10',
    name: 'Molar Concentration / Molar Density',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Density Metrics',
    type: 'equation',
    latex: 'c_n = \\frac{n}{V} = \\frac{n_N}{N_A}',
    description: 'The chemical amount of substance per unit volume.',
    variables: [
      { symbol: 'c_n', meaning: 'Molar density or concentration', unit: '\\text{mol/m}^3' },
      { symbol: 'n', meaning: 'Amount of substance', unit: '\\text{mol}' },
      { symbol: 'V', meaning: 'Volume', unit: '\\text{m}^3' },
      { symbol: 'n_N', meaning: 'Number density', unit: '\\text{m}^{-3}' },
      { symbol: 'N_A', meaning: 'Avogadro constant', unit: '\\text{mol}^{-1}' }
    ],
    validity: ['V > 0', 'Uniform concentration'],
    whenToUse: 'Useful when converting chemical concentrations (moles per liter or m^3) to molecular number density.',
    examInsight: '1 mol/L = 1000 mol/m^3. Thus n_N = 1000 \\times 6.022 \\times 10^{23} \\approx 6.022 \\times 10^{26} \\text{ m}^{-3}.',
    relatedIds: ['kt-01-08', 'kt-01-09', 'kt-02-07'],
    dimensions: '\\text{N L}^{-3}'
  },
  {
    id: 'kt-01-11',
    name: 'Number Density from Ideal Gas State',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Gas State Links',
    type: 'core',
    latex: 'n_N = \\frac{p}{k_B T}',
    description: 'Connects the molecular number density directly to absolute temperature and pressure for any ideal gas, independent of gas identity.',
    variables: [
      { symbol: 'n_N', meaning: 'Number density', unit: '\\text{m}^{-3}' },
      { symbol: 'p', meaning: 'Absolute gas pressure', unit: '\\text{Pa}' },
      { symbol: 'k_B', meaning: 'Boltzmann constant (1.380649 \\times 10^{-23} \\text{ J/K})', unit: '\\text{J/K}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: [
      'Ideal gas equation of state holds (dilute gas, T > 0 K)',
      'Pressure must be absolute, not gauge pressure'
    ],
    whenToUse: 'Compute number density given pressure and temperature to feed into mean free path or collision frequency formulas.',
    examInsight: 'High-Yield: At standard temperature and pressure (STP: p = 1.013 \\times 10^5 \\text{ Pa}, T = 273.15 \\text{ K}), n_N = 2.687 \\times 10^{25} \\text{ m}^{-3} (Loschmidt constant). All ideal gases have the EXACT same number density at identical p and T!',
    relatedIds: ['kt-01-08', 'kt-02-01', 'kt-06-06'],
    dimensions: '\\text{L}^{-3}',
    isHighYield: true
  },
  {
    id: 'kt-01-12',
    name: 'Average Intermolecular Spacing Scale',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Spatial Scales',
    type: 'equation',
    latex: 'a_{\\text{spacing}} \\sim n_N^{-1/3} = \\left(\\frac{V}{N}\\right)^{1/3} = \\left(\\frac{k_B T}{p}\\right)^{1/3}',
    description: 'Order-of-magnitude estimate of the average distance between neighboring gas molecules.',
    variables: [
      { symbol: 'a_{\\text{spacing}}', meaning: 'Average intermolecular spacing', unit: '\\text{m}' },
      { symbol: 'n_N', meaning: 'Molecular number density', unit: '\\text{m}^{-3}' },
      { symbol: 'p', meaning: 'Gas pressure', unit: '\\text{Pa}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: [
      'Uniform spatial distribution',
      'Valid as an order-of-magnitude geometric estimate, not an exact collision distance'
    ],
    whenToUse: 'Compare molecular separation with molecular diameter d to verify the dilute gas approximation.',
    examInsight: 'At STP, a_{\\text{spacing}} \\sim (2.7 \\times 10^{25})^{-1/3} \\approx 3.3 \\times 10^{-9} \\text{ m} = 3.3 \\text{ nm}. Since typical molecular diameter d \\approx 0.3 \\text{ nm}, intermolecular spacing is ~10 times the molecular size, confirming that gas molecules occupy < 0.1% of the container volume!',
    relatedIds: ['kt-01-08', 'kt-01-13', 'kt-06-01'],
    dimensions: '\\text{L}'
  },
  {
    id: 'kt-01-13',
    name: 'Characteristic Molecular Diameter Scale',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Spatial Scales',
    type: 'rule',
    latex: 'd \\sim 10^{-10} \\text{ m} = 1 \\text{ \\AA} = 0.1 \\text{ nm}',
    description: 'Typical effective hard-sphere diameter for simple gas atoms and diatomic molecules (e.g., He ~0.2 nm, N_2 ~0.37 nm).',
    variables: [
      { symbol: 'd', meaning: 'Effective hard-sphere collision diameter', unit: '\\text{m}' }
    ],
    validity: [
      'Model dependent: molecules are not truly hard spheres with rigid boundaries',
      'Effective diameter shrinks slightly with increasing kinetic energy / temperature'
    ],
    whenToUse: 'Use when estimating collision cross-section \\sigma_{\\text{coll}} = \\pi d^2 and mean free path.',
    examInsight: 'Always distinguish collision diameter d from molecular radius r: d = 2r. In cross-section formulas, \\pi d^2 = 4\\pi r^2. Forgetting the factor of 2 or squaring radius incorrectly is one of the most common IAT traps!',
    relatedIds: ['kt-01-12', 'kt-06-02', 'kt-06-03'],
    dimensions: '\\text{L}'
  },
  {
    id: 'kt-01-14',
    name: 'Microscopic States of Matter Comparison',
    module: 'Molecular Nature of Matter',
    moduleId: 1,
    category: 'Comparative States',
    type: 'rule',
    latex: '\\text{Solid: } a \\sim d, \\; \\text{Liquid: } a \\sim d, \\; \\text{Gas: } a \\gg d',
    description: 'Qualitative distinction of states based on particle separation a compared to molecular diameter d, and kinetic energy relative to intermolecular binding energy.',
    variables: [
      { symbol: 'a', meaning: 'Average intermolecular separation', unit: '\\text{m}' },
      { symbol: 'd', meaning: 'Molecular diameter', unit: '\\text{m}' }
    ],
    validity: ['Qualitative comparative criterion'],
    whenToUse: 'Explaining why the ideal gas approximation fails for liquids and solids, where short-range intermolecular forces dominate.',
    examInsight: 'In gases, thermal kinetic energy \\frac{3}{2}k_B T dominates over intermolecular potential energy. In liquids, kinetic and potential energies are comparable. In solids, potential binding energy dominates.',
    relatedIds: ['kt-01-12', 'kt-02-17', 'kt-03-01'],
    dimensions: '1'
  },

  // ── MODULE 02: BEHAVIOUR OF GASES ──
  {
    id: 'kt-02-01',
    name: 'Ideal-Gas Equation of State',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Ideal Gas Law',
    type: 'core',
    latex: 'pV = nRT = N k_B T',
    description: 'The fundamental thermodynamic equation of state for an ideal gas, linking macroscopic pressure, volume, and temperature to microscopic particle count.',
    variables: [
      { symbol: 'p', meaning: 'Absolute gas pressure', unit: '\\text{Pa}' },
      { symbol: 'V', meaning: 'Gas volume', unit: '\\text{m}^3' },
      { symbol: 'n', meaning: 'Amount of substance in moles', unit: '\\text{mol}' },
      { symbol: 'R', meaning: 'Molar gas constant (8.314 J/(mol K))', unit: '\\text{J/(mol K)}' },
      { symbol: 'N', meaning: 'Total number of molecules', unit: '\\text{dimensionless}' },
      { symbol: 'k_B', meaning: 'Boltzmann constant (1.38065 \\times 10^{-23} \\text{ J/K})', unit: '\\text{J/K}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: [
      'Dilute gas at low pressure and high temperature',
      'T must ALWAYS be in kelvin (T = \\theta_C + 273.15)',
      'p must be absolute pressure, not gauge pressure'
    ],
    whenToUse: 'Primary equation for state variables in any gas calculation.',
    examInsight: 'Crucial bridge: nRT = (N/N_A) (N_A k_B) T = N k_B T. Both forms are identical, but nRT uses moles and R, while N k_B T uses molecular count and k_B.',
    relatedIds: ['kt-01-02', 'kt-01-11', 'kt-02-07'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-02-02',
    name: 'Boyle\'s Law (Isothermal Constraint)',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Empirical Gas Laws',
    type: 'equation',
    latex: 'pV = \\text{constant} \\implies p_1 V_1 = p_2 V_2',
    description: 'For a fixed mass of ideal gas at constant temperature, absolute pressure is inversely proportional to volume.',
    variables: [
      { symbol: 'p', meaning: 'Absolute pressure', unit: '\\text{Pa}' },
      { symbol: 'V', meaning: 'Volume', unit: '\\text{m}^3' }
    ],
    validity: [
      'Constant amount of gas (n = \\text{const})',
      'Constant temperature (T = \\text{const})',
      'Ideal gas behavior'
    ],
    whenToUse: 'Isothermal expansion or compression of gases.',
    examInsight: 'A graph of p versus 1/V is a straight line passing through the origin. A graph of p versus V is a rectangular hyperbola.',
    relatedIds: ['kt-02-01', 'kt-02-06', 'kt-02-14'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}'
  },
  {
    id: 'kt-02-03',
    name: 'Charles\'s Law (Isobaric Constraint)',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Empirical Gas Laws',
    type: 'equation',
    latex: '\\frac{V}{T} = \\text{constant} \\implies \\frac{V_1}{T_1} = \\frac{V_2}{T_2}',
    description: 'For a fixed mass of ideal gas at constant pressure, volume is directly proportional to absolute temperature.',
    variables: [
      { symbol: 'V', meaning: 'Gas volume', unit: '\\text{m}^3' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: [
      'Constant amount of gas (n = \\text{const})',
      'Constant pressure (p = \\text{const})',
      'Temperature in KELVIN (never in °C)'
    ],
    whenToUse: 'Heating or cooling a gas in a frictionless piston at constant atmospheric pressure.',
    examInsight: 'If temperature is plotted in °C, the line intercepts the V = 0 axis at -273.15 °C. When plotted against T in kelvin, it passes directly through the origin (0,0).',
    relatedIds: ['kt-02-01', 'kt-02-06', 'kt-02-15'],
    dimensions: '\\text{L}^3 \\Theta^{-1}'
  },
  {
    id: 'kt-02-04',
    name: 'Gay-Lussac\'s Law / Pressure-Temperature Law (Isochoric Constraint)',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Empirical Gas Laws',
    type: 'equation',
    latex: '\\frac{p}{T} = \\text{constant} \\implies \\frac{p_1}{T_1} = \\frac{p_2}{T_2}',
    description: 'For a fixed mass of ideal gas held in a rigid container (constant volume), pressure is directly proportional to absolute temperature.',
    variables: [
      { symbol: 'p', meaning: 'Absolute pressure', unit: '\\text{Pa}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: [
      'Constant volume (V = \\text{const}, rigid vessel)',
      'Constant amount of gas (n = \\text{const})',
      'T in kelvin'
    ],
    whenToUse: 'Heating gas in sealed rigid canisters, pressure cookers, or autoclaves.',
    examInsight: 'Microscopic origin: As T increases, molecules move faster (v_rms ∝ √T) and collide with walls more frequently AND with higher momentum change per collision, causing p ∝ T.',
    relatedIds: ['kt-02-01', 'kt-02-06', 'kt-02-16'],
    dimensions: '\\text{M L}^{-1} \\text{T}^{-2} \\Theta^{-1}'
  },
  {
    id: 'kt-02-05',
    name: 'Avogadro\'s Law',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Empirical Gas Laws',
    type: 'rule',
    latex: 'V \\propto n \\quad (\\text{at constant } p \\text{ and } T)',
    description: 'Equal volumes of all ideal gases at the same temperature and pressure contain equal numbers of molecules.',
    variables: [
      { symbol: 'V', meaning: 'Volume', unit: '\\text{m}^3' },
      { symbol: 'n', meaning: 'Moles', unit: '\\text{mol}' }
    ],
    validity: [
      'Constant p and T',
      'Gases behave as ideal gases'
    ],
    whenToUse: 'Relating gas volumes directly to stoichiometry in chemical reactions.',
    examInsight: 'At STP (0 °C, 1 atm = 1.013 \\times 10^5 Pa), 1 mole of any ideal gas occupies approximately 22.4 L (0.0224 m^3). At 25 °C (298.15 K, 1 bar), it occupies 24.79 L.',
    relatedIds: ['kt-01-02', 'kt-02-01', 'kt-02-13'],
    dimensions: '\\text{L}^3 \\text{N}^{-1}'
  },
  {
    id: 'kt-02-06',
    name: 'Combined Gas Law',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Ideal Gas Law',
    type: 'equation',
    latex: '\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2} = nR',
    description: 'Combines Boyle\'s, Charles\'s, and Gay-Lussac\'s laws for a fixed mass of gas transitioning between any two arbitrary equilibrium states.',
    variables: [
      { symbol: 'p_1, p_2', meaning: 'Initial and final absolute pressures', unit: '\\text{Pa}' },
      { symbol: 'V_1, V_2', meaning: 'Initial and final volumes', unit: '\\text{m}^3' },
      { symbol: 'T_1, T_2', meaning: 'Initial and final absolute temperatures', unit: '\\text{K}' }
    ],
    validity: [
      'Fixed amount of gas (no leakage or injection)',
      'Ideal gas approximation holds',
      'T in kelvin'
    ],
    whenToUse: 'Calculate an unknown final state variable when pressure, volume, and temperature all change simultaneously.',
    examInsight: 'Units for p and V need only be consistent on both sides, but temperatures T_1 and T_2 MUST ALWAYS be converted to kelvin.',
    relatedIds: ['kt-02-01', 'kt-02-02', 'kt-02-03'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\Theta^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-02-07',
    name: 'Ideal-Gas Pressure from Number Density',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Gas Pressure',
    type: 'equation',
    latex: 'p = n_N k_B T = \\frac{N}{V} k_B T',
    description: 'Expresses macroscopic gas pressure directly as the product of molecular number density, Boltzmann constant, and absolute temperature.',
    variables: [
      { symbol: 'p', meaning: 'Gas pressure', unit: '\\text{Pa}' },
      { symbol: 'n_N', meaning: 'Number density', unit: '\\text{m}^{-3}' },
      { symbol: 'k_B', meaning: 'Boltzmann constant', unit: '\\text{J/K}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: ['Dilute ideal gas in thermal equilibrium'],
    whenToUse: 'Direct calculation of pressure when given particles per cubic meter and temperature.',
    examInsight: 'Demonstrates that gas pressure depends solely on the concentration of particles and temperature, independent of molecular mass.',
    relatedIds: ['kt-01-11', 'kt-02-01', 'kt-03-07'],
    dimensions: '\\text{M L}^{-1} \\text{T}^{-2}'
  },
  {
    id: 'kt-02-08',
    name: 'Ideal-Gas Mass Density Equation',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Gas Density',
    type: 'core',
    latex: '\\rho = \\frac{p M_{\\text{mol}}}{RT} = \\frac{p m}{k_B T}',
    description: 'Determines the mass density of an ideal gas from its pressure, temperature, and molar mass.',
    variables: [
      { symbol: '\\rho', meaning: 'Gas mass density', unit: '\\text{kg/m}^3' },
      { symbol: 'p', meaning: 'Absolute pressure', unit: '\\text{Pa}' },
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass in kg/mol', unit: '\\text{kg/mol}' },
      { symbol: 'R', meaning: 'Molar gas constant', unit: '\\text{J/(mol K)}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: [
      'Ideal gas equation holds',
      'M_{\\text{mol}} in kg/mol',
      'T in kelvin'
    ],
    whenToUse: 'Calculating gas buoyancy (Archimedes principle), atmospheric density profiles, and speed of sound.',
    examInsight: 'At equal p and T, gas density is strictly proportional to molar mass (\\rho \\propto M_{\\text{mol}}). Hot air rises because \\rho \\propto 1/T.',
    relatedIds: ['kt-02-01', 'kt-02-09', 'kt-03-15'],
    dimensions: '\\text{M L}^{-3}',
    isHighYield: true
  },
  {
    id: 'kt-02-09',
    name: 'Pressure from Gas Mass Density',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Gas Density',
    type: 'equation',
    latex: 'p = \\frac{\\rho R T}{M_{\\text{mol}}} = \\frac{\\rho k_B T}{m}',
    description: 'Inversion of the gas density equation to obtain pressure from measured fluid density.',
    variables: [
      { symbol: 'p', meaning: 'Pressure', unit: '\\text{Pa}' },
      { symbol: '\\rho', meaning: 'Mass density', unit: '\\text{kg/m}^3' },
      { symbol: 'R', meaning: 'Gas constant', unit: '\\text{J/(mol K)}' },
      { symbol: 'T', meaning: 'Temperature', unit: '\\text{K}' },
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass', unit: '\\text{kg/mol}' }
    ],
    validity: ['Ideal gas in equilibrium'],
    whenToUse: 'Deducing atmospheric pressure from local density and temperature readings.',
    examInsight: 'Notice that p / \\rho = RT / M_{\\text{mol}}. This ratio appears directly in the formula for RMS speed: v_{\\text{rms}} = \\sqrt{3p/\\rho} = \\sqrt{3RT/M_{\\text{mol}}}.',
    relatedIds: ['kt-02-08', 'kt-03-07', 'kt-03-15'],
    dimensions: '\\text{M L}^{-1} \\text{T}^{-2}'
  },
  {
    id: 'kt-02-10',
    name: 'Density Ratio at Constant Temperature',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Gas Density',
    type: 'equation',
    latex: '\\frac{\\rho_2}{\\rho_1} = \\frac{p_2}{p_1} \\quad (\\text{at constant } T)',
    description: 'For a given ideal gas at constant temperature, density scales linearly with pressure.',
    variables: [
      { symbol: '\\rho_1, \\rho_2', meaning: 'Initial and final densities', unit: '\\text{kg/m}^3' },
      { symbol: 'p_1, p_2', meaning: 'Initial and final pressures', unit: '\\text{Pa}' }
    ],
    validity: ['Same gas sample or species', 'Constant T'],
    whenToUse: 'Compressing a gas isothermally: doubling pressure doubles density.',
    examInsight: 'Because density doubles when volume halves (\\rho = m/V), this is just another manifestation of Boyle\'s law!',
    relatedIds: ['kt-02-02', 'kt-02-08', 'kt-02-11'],
    dimensions: '1'
  },
  {
    id: 'kt-02-11',
    name: 'Density Ratio at Constant Pressure',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Gas Density',
    type: 'equation',
    latex: '\\frac{\\rho_2}{\\rho_1} = \\frac{T_1}{T_2} \\quad (\\text{at constant } p)',
    description: 'For a given ideal gas at constant pressure, density is inversely proportional to absolute temperature.',
    variables: [
      { symbol: '\\rho_1, \\rho_2', meaning: 'Initial and final densities', unit: '\\text{kg/m}^3' },
      { symbol: 'T_1, T_2', meaning: 'Initial and final temperatures', unit: '\\text{K}' }
    ],
    validity: ['Same gas species', 'Constant p', 'T in kelvin'],
    whenToUse: 'Hot-air balloon lift calculations and thermal buoyancy problems.',
    examInsight: 'If temperature is doubled from 300 K to 600 K at 1 atm, the gas density is halved: \\rho_2 = \\rho_1 / 2.',
    relatedIds: ['kt-02-03', 'kt-02-08', 'kt-02-10'],
    dimensions: '1'
  },
  {
    id: 'kt-02-12',
    name: 'Dalton\'s Law of Partial Pressures',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Gas Mixtures',
    type: 'theorem',
    latex: 'p_{\\text{total}} = \\sum_{i=1}^{k} p_i = (n_1 + n_2 + \\dots + n_k) \\frac{RT}{V}',
    description: 'The total pressure exerted by a non-reacting mixture of ideal gases equals the sum of the partial pressures that each constituent gas would exert if it alone occupied the entire container volume at the same temperature.',
    variables: [
      { symbol: 'p_{\\text{total}}', meaning: 'Total mixture pressure', unit: '\\text{Pa}' },
      { symbol: 'p_i', meaning: 'Partial pressure of gas component i', unit: '\\text{Pa}' },
      { symbol: 'n_i', meaning: 'Moles of gas component i', unit: '\\text{mol}' }
    ],
    validity: [
      'Gases do not chemically react with each other',
      'Ideal gas behavior (negligible intermolecular interaction between species)'
    ],
    whenToUse: 'Atmospheric air calculations and multi-component gas mixture chambers.',
    examInsight: 'Partial pressure is proportional to mole fraction: p_i = x_i p_{\\text{total}}, where x_i = n_i / n_{\\text{total}}.',
    relatedIds: ['kt-02-01', 'kt-05-13', 'kt-05-14'],
    dimensions: '\\text{M L}^{-1} \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-02-13',
    name: 'Equal Volumes and Molecule Number (Avogadro Equivalence)',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Ideal Gas Law',
    type: 'rule',
    latex: 'N_1 = N_2 \\iff (p_1, V_1, T_1) = (p_2, V_2, T_2)',
    description: 'Two separate gas containers with identical pressure, volume, and temperature contain identical numbers of molecules, regardless of molar mass or molecular structure.',
    variables: [
      { symbol: 'N_1, N_2', meaning: 'Molecule counts in containers 1 and 2', unit: '\\text{dimensionless}' }
    ],
    validity: ['Both gases obey ideal gas behavior'],
    whenToUse: 'Comparing container populations of different gases (e.g. He vs SF_6) under identical conditions.',
    examInsight: 'Although molecule counts N are identical, the total sample masses m_{\\text{gas}} = N m will differ dramatically according to the molar masses!',
    relatedIds: ['kt-01-02', 'kt-02-05', 'kt-02-07'],
    dimensions: '1'
  },
  {
    id: 'kt-02-14',
    name: 'Pressure-Volume Isotherm Profile',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Graphical Representations',
    type: 'rule',
    latex: 'p \\propto \\frac{1}{V} \\implies pV = C(T)',
    description: 'On a p-V diagram, constant-temperature curves form hyperbolic isotherms. Curves lying further from the origin correspond to higher temperatures.',
    variables: [
      { symbol: 'p', meaning: 'Pressure', unit: '\\text{Pa}' },
      { symbol: 'V', meaning: 'Volume', unit: '\\text{m}^3' },
      { symbol: 'C(T)', meaning: 'Isothermal constant nRT', unit: '\\text{J}' }
    ],
    validity: ['Isothermal path (T = const)'],
    whenToUse: 'Interpreting thermodynamic cycles and expansion curves.',
    examInsight: 'Slope of an ideal-gas isotherm on a p-V diagram: \\left(\\frac{dp}{dV}\\right)_T = -\\frac{p}{V}.',
    relatedIds: ['kt-02-02', 'kt-02-06', 'kt-03-07'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}'
  },
  {
    id: 'kt-02-15',
    name: 'Real-Gas Limitations & Ideal Gas Criteria',
    module: 'Behaviour of Gases',
    moduleId: 2,
    category: 'Real Gas Deviations',
    type: 'rule',
    latex: '\\text{Ideal behavior holds when: } p \\to 0, \\; T \\gg T_{\\text{boiling}}, \\; n_N d^3 \\ll 1',
    description: 'The ideal gas model is an asymptotic limit. Real gases deviate under high pressures (where molecular volume cannot be neglected) and low temperatures (where attractive intermolecular van der Waals forces cause condensation).',
    variables: [
      { symbol: 'n_N d^3', meaning: 'Fractional volume occupied by molecules', unit: '\\text{dimensionless}' }
    ],
    validity: [
      'Qualitative domain limitation',
      'Van der Waals equation (p + a/V_m^2)(V_m - b) = RT models deviations'
    ],
    whenToUse: 'Explaining when and why real gases deviate from pV = nRT.',
    examInsight: 'Hydrogen and Helium are closest to ideal gases at room temperature because their molecules have the smallest sizes and weakest intermolecular forces.',
    relatedIds: ['kt-01-14', 'kt-02-01', 'kt-03-01'],
    dimensions: '1'
  },

  // ── MODULE 03: KINETIC THEORY OF AN IDEAL GAS ──
  {
    id: 'kt-03-01',
    name: 'Core Postulates of Kinetic Theory of Gases',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Kinetic Postulates',
    type: 'rule',
    latex: '\\text{Postulates: Large } N, \\; V_{\\text{molecules}} \\ll V, \\; \\text{Elastic Collisions}, \\; \\vec{F}_{\\text{inter}} = 0 \\text{ (between collisions)}',
    description: 'The microscopic model assumptions: (1) A gas consists of huge numbers of identical point particles; (2) Molecular size is negligible compared to container volume; (3) Molecules are in continuous, random, isotropic motion; (4) Collisions with container walls and each other are perfectly elastic; (5) Intermolecular forces are zero except during instantaneous collisions; (6) Newtonian classical mechanics applies.',
    variables: [
      { symbol: 'N', meaning: 'Particle population (~10^{23})', unit: '\\text{dimensionless}' }
    ],
    validity: ['Classical dilute gas model in thermal equilibrium'],
    whenToUse: 'Conceptual foundation for all microscopic derivations of pressure, speed distributions, and equipartition.',
    examInsight: 'IAT questions frequently ask which postulate breaks down for real gases: (a) non-zero volume of molecules and (b) attractive intermolecular forces at small separations.',
    relatedIds: ['kt-02-15', 'kt-03-03', 'kt-03-07'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'kt-03-02',
    name: 'Molecular Momentum Vector',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Kinetic Mechanics',
    type: 'equation',
    latex: '\\vec{p} = m \\vec{v} = m (v_x \\hat{i} + v_y \\hat{j} + v_z \\hat{k})',
    description: 'Microscopic linear momentum vector for a single molecule of mass m.',
    variables: [
      { symbol: '\\vec{p}', meaning: 'Molecular momentum vector', unit: '\\text{kg m/s}' },
      { symbol: 'm', meaning: 'Single molecule mass', unit: '\\text{kg}' },
      { symbol: '\\vec{v}', meaning: 'Velocity vector', unit: '\\text{m/s}' }
    ],
    validity: ['Non-relativistic speeds (v \\ll c)'],
    whenToUse: 'Wall collision impulse calculations.',
    examInsight: 'Average momentum \\langle \\vec{p} \\rangle = \\vec{0} because velocity directions are completely isotropic in equilibrium.',
    relatedIds: ['kt-01-06', 'kt-03-03', 'kt-03-06'],
    dimensions: '\\text{M L T}^{-1}'
  },
  {
    id: 'kt-03-03',
    name: 'Elastic Normal Wall-Collision Momentum Change',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Kinetic Mechanics',
    type: 'core',
    latex: '\\Delta p_x = p_{x,f} - p_{x,i} = -m v_x - (+m v_x) = -2m v_x \\implies |\\Delta p_{\\text{wall}}| = 2m v_x',
    description: 'The momentum delivered to a rigid container wall perpendicular to the x-axis during an elastic specular collision by a molecule with normal velocity component v_x.',
    variables: [
      { symbol: '\\Delta p_x', meaning: 'Change in molecular normal momentum', unit: '\\text{kg m/s}' },
      { symbol: '|\\Delta p_{\\text{wall}}|', meaning: 'Impulse delivered to the wall', unit: '\\text{N s}' },
      { symbol: 'm', meaning: 'Molecular mass', unit: '\\text{kg}' },
      { symbol: 'v_x', meaning: 'Normal velocity component (v_x > 0 towards wall)', unit: '\\text{m/s}' }
    ],
    validity: [
      'Specular elastic reflection (rebound velocity = -v_x)',
      'Stationary rigid container wall'
    ],
    whenToUse: 'First step in deriving the kinetic pressure of an ideal gas.',
    examInsight: 'Sign Trap: The molecule\'s momentum change is -2mv_x. By Newton\'s 3rd Law, the impulse received by the wall is +2mv_x. Pressure is always positive.',
    relatedIds: ['kt-03-02', 'kt-03-07', 'kt-03-08'],
    dimensions: '\\text{M L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-03-04',
    name: 'Mean Square Speed Definition',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Speed Statistics',
    type: 'core',
    latex: '\\overline{v^2} = \\langle v^2 \\rangle = \\frac{1}{N} \\sum_{i=1}^{N} v_i^2 = \\int_0^\\infty v^2 f(v) \\, dv',
    description: 'The arithmetic mean of the squared speeds of all molecules in the gas ensemble.',
    variables: [
      { symbol: '\\overline{v^2}', meaning: 'Mean square speed', unit: '\\text{m}^2/\\text{s}^2' },
      { symbol: 'v_i', meaning: 'Speed of molecule i', unit: '\\text{m/s}' },
      { symbol: 'N', meaning: 'Total number of molecules', unit: '\\text{dimensionless}' }
    ],
    validity: ['Statistical ensemble in equilibrium'],
    whenToUse: 'Direct connection to mean kinetic energy: \\overline{K}_{\\text{trans}} = \\frac{1}{2}m\\overline{v^2}.',
    examInsight: 'Never equate \\overline{v^2} with (\\overline{v})^2. By Cauchy-Schwarz inequality, \\overline{v^2} > (\\overline{v})^2 for any distribution with non-zero variance. Thus v_{\\text{rms}} > v_{\\text{avg}} ALWAYS!',
    relatedIds: ['kt-03-05', 'kt-03-09', 'kt-03-13'],
    dimensions: '\\text{L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-03-05',
    name: 'Root-Mean-Square (RMS) Molecular Speed',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Speed Statistics',
    type: 'core',
    latex: 'v_{\\text{rms}} = c_{\\text{rms}} = \\sqrt{\\overline{v^2}} = \\sqrt{\\frac{1}{N} \\sum_{i=1}^N v_i^2}',
    description: 'The square root of the mean square speed. The characteristic speed directly governing kinetic pressure and average translational energy.',
    variables: [
      { symbol: 'v_{\\text{rms}}', meaning: 'Root-mean-square speed', unit: '\\text{m/s}' },
      { symbol: '\\overline{v^2}', meaning: 'Mean square speed', unit: '\\text{m}^2/\\text{s}^2' }
    ],
    validity: ['Always non-negative', 'v_{\\text{rms}} \\ge 0'],
    whenToUse: 'Primary speed variable in kinetic theory pressure p = \\frac{1}{3}\\rho v_{\\text{rms}}^2.',
    examInsight: 'RMS speed is NOT the speed of the majority of molecules (that is v_{\\text{mp}}), nor the simple average speed (v_{\\text{avg}}). It is the energy-equivalent speed.',
    relatedIds: ['kt-03-04', 'kt-03-07', 'kt-03-14'],
    dimensions: '\\text{L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-03-06',
    name: 'Isotropic Velocity Components Equipartition',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Speed Statistics',
    type: 'theorem',
    latex: '\\overline{v_x^2} = \\overline{v_y^2} = \\overline{v_z^2} = \\frac{1}{3} \\overline{v^2} = \\frac{1}{3} v_{\\text{rms}}^2',
    description: 'In an isotropic gas in thermal equilibrium, there is no preferred spatial direction. The mean square velocity components along the x, y, and z axes are identical and each equals one-third of the total mean square speed.',
    variables: [
      { symbol: '\\overline{v_x^2}', meaning: 'Mean square x-velocity component', unit: '\\text{m}^2/\\text{s}^2' },
      { symbol: '\\overline{v^2}', meaning: 'Total mean square speed (v_x^2 + v_y^2 + v_z^2 = v^2)', unit: '\\text{m}^2/\\text{s}^2' }
    ],
    validity: [
      'No macroscopic fluid flow (bulk velocity \\vec{u} = 0)',
      'Equilibrium isotropic gas'
    ],
    whenToUse: 'Explaining why the factor 1/3 appears in the kinetic pressure equation.',
    examInsight: 'The factor 1/3 in p = \\frac{1}{3}\\rho v_{\\text{rms}}^2 comes entirely from 3D spatial isotropy: only 1/3 of the kinetic energy is oriented along the normal to any given wall!',
    relatedIds: ['kt-03-03', 'kt-03-07', 'kt-04-07'],
    dimensions: '\\text{L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-03-07',
    name: 'Fundamental Kinetic-Theory Gas Pressure Equation',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Gas Pressure',
    type: 'core',
    latex: 'p = \\frac{1}{3} n_N m \\overline{v^2} = \\frac{1}{3} \\rho v_{\\text{rms}}^2',
    description: 'The master equation of kinetic theory, directly deriving macroscopic fluid pressure from microscopic molecular wall collisions.',
    variables: [
      { symbol: 'p', meaning: 'Gas pressure', unit: '\\text{Pa}' },
      { symbol: 'n_N', meaning: 'Number density N/V', unit: '\\text{m}^{-3}' },
      { symbol: 'm', meaning: 'Mass of one molecule', unit: '\\text{kg}' },
      { symbol: '\\rho', meaning: 'Mass density = m n_N', unit: '\\text{kg/m}^3' },
      { symbol: 'v_{\\text{rms}}', meaning: 'Root-mean-square speed', unit: '\\text{m/s}' }
    ],
    validity: [
      'Classical ideal gas model',
      'Elastic specular wall reflections',
      'Isotropic equilibrium'
    ],
    whenToUse: 'Connecting pressure directly to density and RMS speed, without knowing temperature.',
    examInsight: 'One of the most frequently tested equations in IISER IAT! If given density ρ = 1.2 kg/m^3 and v_rms = 500 m/s: p = (1/3) × 1.2 × (500)^2 = 100,000 Pa (100 kPa).',
    relatedIds: ['kt-01-09', 'kt-03-05', 'kt-03-08'],
    dimensions: '\\text{M L}^{-1} \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-03-08',
    name: 'Pressure-Volume Kinetic Relationship',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Gas Pressure',
    type: 'equation',
    latex: 'pV = \\frac{1}{3} N m v_{\\text{rms}}^2 = \\frac{2}{3} \\left(N \\cdot \\frac{1}{2} m v_{\\text{rms}}^2\\right) = \\frac{2}{3} K_{\\text{trans,total}}',
    description: 'Relates the pV product directly to the total translational kinetic energy of all gas molecules.',
    variables: [
      { symbol: 'pV', meaning: 'Pressure-volume product', unit: '\\text{J}' },
      { symbol: 'N', meaning: 'Total number of molecules', unit: '\\text{dimensionless}' },
      { symbol: 'm', meaning: 'Molecular mass', unit: '\\text{kg}' },
      { symbol: 'K_{\\text{trans,total}}', meaning: 'Total translational kinetic energy of gas', unit: '\\text{J}' }
    ],
    validity: ['Ideal gas in equilibrium'],
    whenToUse: 'Calculate energy density: pressure equals 2/3 of the translational kinetic energy per unit volume (p = \\frac{2}{3}E_V).',
    examInsight: 'High-Yield Trap: pV = \\frac{2}{3}K_{\\text{trans,total}} holds for ALL ideal gases (monatomic, diatomic, polyatomic), because pressure depends ONLY on translational kinetic energy, not rotational or vibrational energy!',
    relatedIds: ['kt-02-01', 'kt-03-07', 'kt-03-11'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-03-09',
    name: 'Average Translational Kinetic Energy per Molecule',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Kinetic Energy',
    type: 'core',
    latex: '\\overline{K}_{\\text{trans}} = \\frac{1}{2} m \\overline{v^2} = \\frac{1}{2} m v_{\\text{rms}}^2 = \\frac{3}{2} k_B T',
    description: 'The average translational kinetic energy of an individual gas molecule depends ONLY on absolute temperature, completely independent of the gas species or molecular mass.',
    variables: [
      { symbol: '\\overline{K}_{\\text{trans}}', meaning: 'Mean translational kinetic energy per molecule', unit: '\\text{J}' },
      { symbol: 'm', meaning: 'Mass of one molecule', unit: '\\text{kg}' },
      { symbol: 'k_B', meaning: 'Boltzmann constant (1.380649 \\times 10^{-23} \\text{ J/K})', unit: '\\text{J/K}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: [
      'Classical ideal gas in thermal equilibrium',
      'T in kelvin'
    ],
    whenToUse: 'Find molecular kinetic energy at a given temperature or deduce temperature from kinetic energy.',
    examInsight: 'At T = 300 K: \\overline{K}_{\\text{trans}} = \\frac{3}{2} (1.38065 \\times 10^{-23})(300) = 6.213 \\times 10^{-21} \\text{ J}. A heavy uranium hexafluoride molecule (UF_6) and a light hydrogen molecule (H_2) at 300 K have the EXACT SAME average translational kinetic energy!',
    relatedIds: ['kt-03-07', 'kt-03-10', 'kt-03-11'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-03-10',
    name: 'Microscopic Definition of Absolute Temperature',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Kinetic Energy',
    type: 'core',
    latex: 'T = \\frac{2}{3k_B} \\overline{K}_{\\text{trans}} = \\frac{m v_{\\text{rms}}^2}{3k_B}',
    description: 'Temperature is a direct statistical measure of the average translational kinetic energy per molecule in a classical gas.',
    variables: [
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' },
      { symbol: '\\overline{K}_{\\text{trans}}', meaning: 'Average translational kinetic energy', unit: '\\text{J}' },
      { symbol: 'k_B', meaning: 'Boltzmann constant', unit: '\\text{J/K}' }
    ],
    validity: ['Classical equilibrium thermodynamics'],
    whenToUse: 'Explaining the physical meaning of absolute zero: T = 0 K is the state where classical translational kinetic energy would vanish.',
    examInsight: 'Absolute temperature is NOT a measure of total internal energy for polyatomic gases; it is strictly a measure of average TRANSLATIONAL kinetic energy per molecule.',
    relatedIds: ['kt-03-09', 'kt-04-05', 'kt-04-07'],
    dimensions: '\\Theta'
  },
  {
    id: 'kt-03-11',
    name: 'Total Translational Kinetic Energy of Gas Sample',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Kinetic Energy',
    type: 'equation',
    latex: 'K_{\\text{trans,total}} = N \\left(\\frac{3}{2} k_B T\\right) = \\frac{3}{2} n R T',
    description: 'The sum of the translational kinetic energies of all N molecules in n moles of ideal gas.',
    variables: [
      { symbol: 'K_{\\text{trans,total}}', meaning: 'Total translational kinetic energy', unit: '\\text{J}' },
      { symbol: 'N', meaning: 'Total molecule count', unit: '\\text{dimensionless}' },
      { symbol: 'n', meaning: 'Moles of gas', unit: '\\text{mol}' },
      { symbol: 'R', meaning: 'Universal gas constant (8.314 J/(mol K))', unit: '\\text{J/(mol K)}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: ['Ideal gas of any molecular structure (monatomic, diatomic, polyatomic)'],
    whenToUse: 'Calculating the total translational energy stored in a gas container.',
    examInsight: 'For 1 mole of any ideal gas at 300 K: K_{\\text{trans,total}} = \\frac{3}{2} (8.314)(300) = 3741.3 \\text{ J}. For monatomic gases, this equals the entire internal energy U. For diatomic gases, total U is larger (\\frac{5}{2}nRT) due to rotational energy.',
    relatedIds: ['kt-03-08', 'kt-03-09', 'kt-04-05'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-03-12',
    name: 'Translational Energy Density and Gas Pressure',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Gas Pressure',
    type: 'equation',
    latex: 'E_V = \\frac{K_{\\text{trans,total}}}{V} \\implies p = \\frac{2}{3} E_V',
    description: 'Gas pressure is identically equal to two-thirds of the translational kinetic energy per unit volume.',
    variables: [
      { symbol: 'p', meaning: 'Gas pressure', unit: '\\text{Pa}' },
      { symbol: 'E_V', meaning: 'Translational energy density', unit: '\\text{J/m}^3' }
    ],
    validity: ['Ideal gas in 3 dimensions'],
    whenToUse: 'Relating pressure to energy density in astrophysics and fluid dynamics.',
    examInsight: 'Dimensional check: Energy density J/m^3 = (N m)/m^3 = N/m^2 = Pa. The dimensions of pressure and energy density are identical (M L^{-1} T^{-2}).',
    relatedIds: ['kt-03-07', 'kt-03-08', 'kt-03-11'],
    dimensions: '\\text{M L}^{-1} \\text{T}^{-2}'
  },
  {
    id: 'kt-03-13',
    name: 'RMS Speed from Molecular Mass',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Speeds',
    type: 'equation',
    latex: 'v_{\\text{rms}} = \\sqrt{\\frac{3 k_B T}{m}}',
    description: 'Root-mean-square molecular speed expressed in terms of single-molecule mass m and Boltzmann constant k_B.',
    variables: [
      { symbol: 'v_{\\text{rms}}', meaning: 'RMS molecular speed', unit: '\\text{m/s}' },
      { symbol: 'k_B', meaning: 'Boltzmann constant', unit: '\\text{J/K}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' },
      { symbol: 'm', meaning: 'Mass of one molecule', unit: '\\text{kg}' }
    ],
    validity: ['Ideal gas, m > 0, T > 0 K'],
    whenToUse: 'Calculate speed when single-molecule mass m is known in kg.',
    examInsight: 'Notice that since k_B/m = R/M_{\\text{mol}}, this is identical to \\sqrt{3RT/M_{\\text{mol}}}.',
    relatedIds: ['kt-01-06', 'kt-03-05', 'kt-03-14'],
    dimensions: '\\text{L T}^{-1}'
  },
  {
    id: 'kt-03-14',
    name: 'RMS Speed from Molar Mass (Master Speed Equation)',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Speeds',
    type: 'core',
    latex: 'v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M_{\\text{mol}}}}',
    description: 'The standard formula for root-mean-square speed using macroscopic molar mass and the universal gas constant.',
    variables: [
      { symbol: 'v_{\\text{rms}}', meaning: 'Root-mean-square speed', unit: '\\text{m/s}' },
      { symbol: 'R', meaning: 'Molar gas constant (8.314 J/(mol K))', unit: '\\text{J/(mol K)}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' },
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass in kg/mol (e.g. 0.028 for N_2)', unit: '\\text{kg/mol}' }
    ],
    validity: [
      'M_{\\text{mol}} MUST be in kg/mol',
      'T in kelvin'
    ],
    whenToUse: 'Primary formula for calculating molecular RMS speeds from chemical formula and temperature.',
    examInsight: 'For Nitrogen (N_2, M = 0.028 kg/mol) at 300 K: v_{\\text{rms}} = \\sqrt{\\frac{3 \\times 8.314 \\times 300}{0.028}} = \\sqrt{267246} \\approx 516.96 \\text{ m/s}.',
    relatedIds: ['kt-03-05', 'kt-03-13', 'kt-03-15'],
    dimensions: '\\text{L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-03-15',
    name: 'RMS Speed from Gas Pressure and Density',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Speeds',
    type: 'core',
    latex: 'v_{\\text{rms}} = \\sqrt{\\frac{3p}{\\rho}}',
    description: 'Relates RMS speed directly to fluid pressure and density without explicitly knowing temperature or gas composition.',
    variables: [
      { symbol: 'v_{\\text{rms}}', meaning: 'RMS speed', unit: '\\text{m/s}' },
      { symbol: 'p', meaning: 'Gas pressure', unit: '\\text{Pa}' },
      { symbol: '\\rho', meaning: 'Gas density', unit: '\\text{kg/m}^3' }
    ],
    validity: ['Ideal gas in equilibrium, \\rho > 0'],
    whenToUse: 'Use when pressure and density are given (common in atmospheric and acoustic problems).',
    examInsight: 'Compare with Laplace\'s speed of sound in an ideal gas: v_{\\text{sound}} = \\sqrt{\\frac{\\gamma p}{\\rho}}. Since \\gamma < 3, v_{\\text{sound}} < v_{\\text{rms}} ALWAYS! For air (\\gamma = 1.4), v_{\\text{rms}} = \\sqrt{3/1.4} \\, v_{\\text{sound}} \\approx 1.46 \\, v_{\\text{sound}}.',
    relatedIds: ['kt-02-08', 'kt-03-07', 'kt-03-14'],
    dimensions: '\\text{L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-03-16',
    name: 'Temperature Scaling of RMS Speed',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Speeds',
    type: 'equation',
    latex: 'v_{\\text{rms}} \\propto \\sqrt{T} \\implies \\frac{v_{\\text{rms},2}}{v_{\\text{rms},1}} = \\sqrt{\\frac{T_2}{T_1}}',
    description: 'For a given gas species, RMS molecular speed is directly proportional to the square root of absolute temperature.',
    variables: [
      { symbol: 'v_{\\text{rms},1}, v_{\\text{rms},2}', meaning: 'Initial and final RMS speeds', unit: '\\text{m/s}' },
      { symbol: 'T_1, T_2', meaning: 'Initial and final absolute temperatures', unit: '\\text{K}' }
    ],
    validity: ['Same gas species (fixed M_{\\text{mol}})', 'Temperatures strictly in KELVIN'],
    whenToUse: 'Predicting speed changes upon heating or cooling.',
    examInsight: 'Classic IISER Trap: "By what factor does RMS speed increase if temperature is raised from 27 °C to 927 °C?" Convert to K first: T_1 = 300 K, T_2 = 1200 K. T_2/T_1 = 4. Speed increases by \\sqrt{4} = 2 times, NOT 927/27 ≈ 34 times!',
    relatedIds: ['kt-03-14', 'kt-03-17', 'kt-03-18'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'kt-03-17',
    name: 'Molar-Mass Scaling of RMS Speed',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Speeds',
    type: 'equation',
    latex: 'v_{\\text{rms}} \\propto \\frac{1}{\\sqrt{M_{\\text{mol}}}} \\quad (\\text{at constant } T)',
    description: 'At the same temperature, lighter molecules move faster on average than heavier molecules.',
    variables: [
      { symbol: 'v_{\\text{rms}}', meaning: 'RMS speed', unit: '\\text{m/s}' },
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass', unit: '\\text{kg/mol}' }
    ],
    validity: ['Constant temperature T'],
    whenToUse: 'Comparing speeds of different gases at thermal equilibrium.',
    examInsight: 'Comparing Hydrogen (H_2, M = 2) to Oxygen (O_2, M = 32) at the same temperature: v_{\\text{rms}}(\\text{H}_2) / v_{\\text{rms}}(\\text{O}_2) = \\sqrt{32/2} = \\sqrt{16} = 4. Hydrogen molecules move 4 times faster than oxygen molecules!',
    relatedIds: ['kt-03-14', 'kt-03-16', 'kt-03-18'],
    dimensions: '1'
  },
  {
    id: 'kt-03-18',
    name: 'Comparison of Speeds for Two Gases at Same Temperature',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Speeds',
    type: 'equation',
    latex: '\\frac{v_1}{v_2} = \\sqrt{\\frac{M_2}{M_1}} = \\sqrt{\\frac{m_2}{m_1}}',
    description: 'Ratio of characteristic speeds (RMS, mean, or most probable) for two different gases in thermal equilibrium at the same temperature.',
    variables: [
      { symbol: 'v_1, v_2', meaning: 'Speeds of gas 1 and gas 2', unit: '\\text{m/s}' },
      { symbol: 'M_1, M_2', meaning: 'Molar masses of gas 1 and gas 2', unit: '\\text{kg/mol}' }
    ],
    validity: ['Equal absolute temperature T_1 = T_2'],
    whenToUse: 'Graham\'s law of diffusion and thermal escape of planetary atmospheres.',
    examInsight: 'Planetary Science Link: Light gases like H_2 and He have high RMS speeds that exceed the escape velocity of Earth, causing them to escape into space over geological time. Heavier N_2 and O_2 have lower speeds and are retained.',
    relatedIds: ['kt-03-14', 'kt-03-17', 'kt-03-21'],
    dimensions: '1'
  },
  {
    id: 'kt-03-19',
    name: 'Mean (Average) Molecular Speed',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Speeds',
    type: 'core',
    latex: 'v_{\\text{avg}} = \\overline{v} = \\langle v \\rangle = \\sqrt{\\frac{8 k_B T}{\\pi m}} = \\sqrt{\\frac{8RT}{\\pi M_{\\text{mol}}}}',
    description: 'The mathematical arithmetic average of the speed distribution for an equilibrium Maxwell-Boltzmann gas.',
    variables: [
      { symbol: 'v_{\\text{avg}}', meaning: 'Mean molecular speed', unit: '\\text{m/s}' },
      { symbol: 'R', meaning: 'Gas constant (8.314 J/(mol K))', unit: '\\text{J/(mol K)}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' },
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass in kg/mol', unit: '\\text{kg/mol}' }
    ],
    validity: ['Maxwell-Boltzmann equilibrium distribution'],
    whenToUse: 'Calculating molecular collision frequency z_coll and mean free path transit times.',
    examInsight: 'Notice the factor 8/\\pi \\approx 2.546. Thus v_{\\text{avg}} = \\sqrt{2.546 RT/M} \\approx 1.596 \\sqrt{RT/M}, which lies strictly between v_{\\text{mp}} (\\sqrt{2} \\approx 1.414) and v_{\\text{rms}} (\\sqrt{3} \\approx 1.732).',
    relatedIds: ['kt-03-14', 'kt-03-20', 'kt-03-21'],
    dimensions: '\\text{L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-03-20',
    name: 'Most Probable Molecular Speed',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Speeds',
    type: 'core',
    latex: 'v_{\\text{mp}} = c_{\\text{mp}} = \\sqrt{\\frac{2 k_B T}{m}} = \\sqrt{\\frac{2RT}{M_{\\text{mol}}}}',
    description: 'The speed corresponding to the maximum peak of the Maxwell-Boltzmann speed distribution curve; the speed possessed by the largest fraction of molecules.',
    variables: [
      { symbol: 'v_{\\text{mp}}', meaning: 'Most probable speed', unit: '\\text{m/s}' },
      { symbol: 'R', meaning: 'Gas constant', unit: '\\text{J/(mol K)}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' },
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass in kg/mol', unit: '\\text{kg/mol}' }
    ],
    validity: ['Obtained by setting df(v)/dv = 0 for Maxwell-Boltzmann distribution'],
    whenToUse: 'Identifying the peak location of molecular speed curves.',
    examInsight: 'Derived by differentiating f(v) ∝ v^2 e^{-mv^2/2k_BT} with respect to v and setting to zero.',
    relatedIds: ['kt-03-14', 'kt-03-19', 'kt-03-21'],
    dimensions: '\\text{L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-03-21',
    name: 'Characteristic Speeds Hierarchy and Ratio',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Molecular Speeds',
    type: 'core',
    latex: 'v_{\\text{mp}} < v_{\\text{avg}} < v_{\\text{rms}} \\implies v_{\\text{mp}} : v_{\\text{avg}} : v_{\\text{rms}} = \\sqrt{2} : \\sqrt{\\frac{8}{\\pi}} : \\sqrt{3} \\approx 1 : 1.128 : 1.225',
    description: 'The strict, invariant ordering and numerical ratio among the three characteristic molecular speeds in thermal equilibrium.',
    variables: [
      { symbol: 'v_{\\text{mp}}', meaning: 'Most probable speed (\\sqrt{2} \\approx 1.414)', unit: '\\text{m/s}' },
      { symbol: 'v_{\\text{avg}}', meaning: 'Mean speed (\\sqrt{8/\\pi} \\approx 1.596)', unit: '\\text{m/s}' },
      { symbol: 'v_{\\text{rms}}', meaning: 'Root-mean-square speed (\\sqrt{3} \\approx 1.732)', unit: '\\text{m/s}' }
    ],
    validity: ['Maxwell-Boltzmann equilibrium speed distribution in 3 dimensions'],
    whenToUse: 'Mnemonic check: Remember "RAM" in reverse: M < A < R (Most probable < Average < RMS).',
    examInsight: 'Key ratios for IISER IAT: (1) v_{\\text{rms}} / v_{\\text{mp}} = \\sqrt{3/2} \\approx 1.225; (2) v_{\\text{avg}} / v_{\\text{mp}} = \\sqrt{4/\\pi} \\approx 1.128; (3) v_{\\text{rms}} / v_{\\text{avg}} = \\sqrt{3\\pi/8} \\approx 1.085.',
    relatedIds: ['kt-03-14', 'kt-03-19', 'kt-03-20'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'kt-03-22',
    name: 'Maxwell-Boltzmann Molecular Speed Distribution',
    module: 'Kinetic Theory of an Ideal Gas',
    moduleId: 3,
    category: 'Speed Distribution',
    type: 'equation',
    latex: 'f(v) = 4\\pi \\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} v^2 \\exp\\left(-\\frac{m v^2}{2 k_B T}\\right)',
    description: 'The continuous probability density function describing the fraction of molecules with speeds in the interval [v, v + dv].',
    variables: [
      { symbol: 'f(v)', meaning: 'Speed probability density function', unit: '\\text{s/m}' },
      { symbol: 'v', meaning: 'Molecular speed (v \\ge 0)', unit: '\\text{m/s}' },
      { symbol: 'm', meaning: 'Molecular mass', unit: '\\text{kg}' },
      { symbol: 'k_B', meaning: 'Boltzmann constant', unit: '\\text{J/K}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: [
      'Dilute gas in thermal equilibrium',
      'Normalized: \\int_0^\\infty f(v) \\, dv = 1'
    ],
    whenToUse: 'Analyzing the shape, peak shift, and broadening of speed distribution curves with temperature and molar mass.',
    examInsight: 'When temperature increases: (1) The peak shifts to the right (higher speed); (2) The peak height decreases (to preserve total area = 1); (3) The curve broadens.',
    relatedIds: ['kt-03-19', 'kt-03-20', 'kt-03-21'],
    dimensions: '\\text{L}^{-1} \\text{T}',
    isHighYield: true
  },

  // ── MODULE 04: LAW OF EQUIPARTITION OF ENERGY ──
  {
    id: 'kt-04-01',
    name: 'Law of Equipartition of Energy (General Principle)',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Equipartition Law',
    type: 'core',
    latex: '\\overline{\\epsilon}_{\\text{mode}} = \\frac{1}{2} k_B T',
    description: 'In a classical system in thermal equilibrium at absolute temperature T, each independent active quadratic term in the total energy Hamiltonian contributes an average energy of exactly (1/2)k_B T per molecule.',
    variables: [
      { symbol: '\\overline{\\epsilon}_{\\text{mode}}', meaning: 'Average energy per quadratic degree of freedom', unit: '\\text{J}' },
      { symbol: 'k_B', meaning: 'Boltzmann constant', unit: '\\text{J/K}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: [
      'Classical mechanics regime (k_B T \\gg \\text{energy level spacing})',
      'Quadratic dependence on generalized coordinates or momenta (e.g. \\frac{1}{2}mv^2, \\frac{1}{2}I\\omega^2, \\frac{1}{2}kx^2)'
    ],
    whenToUse: 'Deducing internal energy, molar heat capacities, and adiabatic indices for gases of any molecular complexity.',
    examInsight: 'Equipartition applies ONLY to quadratic terms. If potential energy was proportional to |x| or x^4, equipartition would NOT give (1/2)k_B T!',
    relatedIds: ['kt-04-02', 'kt-04-05', 'kt-05-05'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-04-02',
    name: 'Average Energy for f Quadratic Degrees of Freedom',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Equipartition Law',
    type: 'core',
    latex: '\\overline{E} = \\frac{f}{2} k_B T',
    description: 'The total average energy of a single molecule possessing f active quadratic degrees of freedom.',
    variables: [
      { symbol: '\\overline{E}', meaning: 'Mean total energy per molecule', unit: '\\text{J}' },
      { symbol: 'f', meaning: 'Number of active quadratic energy terms', unit: '\\text{dimensionless}' },
      { symbol: 'k_B', meaning: 'Boltzmann constant', unit: '\\text{J/K}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: ['Classical thermal equilibrium', 'Active quadratic modes'],
    whenToUse: 'Calculate single-molecule thermal energy.',
    examInsight: 'For monatomic gas f = 3 \\implies \\overline{E} = \\frac{3}{2}k_B T. For rigid diatomic gas f = 5 \\implies \\overline{E} = \\frac{5}{2}k_B T.',
    relatedIds: ['kt-04-01', 'kt-04-03', 'kt-04-05'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-04-03',
    name: 'Total Internal Energy of N Molecules',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Internal Energy',
    type: 'equation',
    latex: 'U = N \\left(\\frac{f}{2} k_B T\\right) = \\frac{f}{2} N k_B T',
    description: 'Total internal thermal energy of a population of N identical molecules possessing f active degrees of freedom.',
    variables: [
      { symbol: 'U', meaning: 'Total internal energy', unit: '\\text{J}' },
      { symbol: 'N', meaning: 'Total number of molecules', unit: '\\text{dimensionless}' },
      { symbol: 'f', meaning: 'Active degrees of freedom', unit: '\\text{dimensionless}' }
    ],
    validity: ['Ideal gas with negligible intermolecular potential energy'],
    whenToUse: 'Connecting microscopic particle count to macroscopic internal energy.',
    examInsight: 'Because intermolecular potential energy is neglected in an ideal gas, U consists purely of molecular kinetic (translational, rotational, vibrational) energies.',
    relatedIds: ['kt-04-02', 'kt-04-04', 'kt-04-05'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}'
  },
  {
    id: 'kt-04-04',
    name: 'Molar Internal Energy',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Internal Energy',
    type: 'equation',
    latex: 'U_{\\text{molar}} = \\frac{U}{n} = \\frac{f}{2} N_A k_B T = \\frac{f}{2} R T',
    description: 'Internal energy per mole of ideal gas.',
    variables: [
      { symbol: 'U_{\\text{molar}}', meaning: 'Molar internal energy', unit: '\\text{J/mol}' },
      { symbol: 'f', meaning: 'Active degrees of freedom', unit: '\\text{dimensionless}' },
      { symbol: 'R', meaning: 'Gas constant (8.314 J/(mol K))', unit: '\\text{J/(mol K)}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' }
    ],
    validity: ['Constant f regime'],
    whenToUse: 'Comparing energy densities of different gas types per mole.',
    examInsight: 'Differentiating with respect to T gives constant-volume molar heat capacity: C_{V,m} = dU_{\\text{molar}}/dT = \\frac{f}{2}R.',
    relatedIds: ['kt-04-03', 'kt-04-05', 'kt-05-05'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1}'
  },
  {
    id: 'kt-04-05',
    name: 'Internal Energy of n Moles of Ideal Gas',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Internal Energy',
    type: 'core',
    latex: 'U = \\frac{f}{2} n R T',
    description: 'The master internal energy equation for n moles of ideal gas under classical equipartition.',
    variables: [
      { symbol: 'U', meaning: 'Total internal energy', unit: '\\text{J}' },
      { symbol: 'f', meaning: 'Degrees of freedom (3 for monatomic, 5 for rigid diatomic, 6 for non-linear polyatomic)', unit: '\\text{dimensionless}' },
      { symbol: 'n', meaning: 'Amount of gas in moles', unit: '\\text{mol}' },
      { symbol: 'R', meaning: 'Gas constant', unit: '\\text{J/(mol K)}' },
      { symbol: 'T', meaning: 'Absolute temperature in kelvin', unit: '\\text{K}' }
    ],
    validity: [
      'Ideal gas behavior',
      'Constant degrees of freedom over the temperature range'
    ],
    whenToUse: 'Calculate internal energy of any ideal gas sample.',
    examInsight: 'For an ideal gas, U is a function of TEMPERATURE ONLY (Joule\'s Law). It does NOT depend on volume or pressure: (∂U/∂V)_T = 0.',
    relatedIds: ['kt-04-04', 'kt-04-06', 'kt-05-21'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-04-06',
    name: 'Change in Internal Energy',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Internal Energy',
    type: 'core',
    latex: '\\Delta U = \\frac{f}{2} n R \\Delta T = n C_{V,m} \\Delta T',
    description: 'The change in internal energy during any thermodynamic process depends solely on the temperature change ΔT.',
    variables: [
      { symbol: '\\Delta U', meaning: 'Change in internal energy', unit: '\\text{J}' },
      { symbol: 'f', meaning: 'Degrees of freedom', unit: '\\text{dimensionless}' },
      { symbol: 'n', meaning: 'Moles', unit: '\\text{mol}' },
      { symbol: '\\Delta T', meaning: 'Temperature change (T_f - T_i)', unit: '\\text{K}' }
    ],
    validity: [
      'Ideal gas undergoing ANY process (isochoric, isobaric, isothermal, adiabatic, or polytropic)',
      'Constant f'
    ],
    whenToUse: 'Thermodynamics First Law problems: ΔU = Q - W.',
    examInsight: 'CRITICAL EXAM RULE: Even in an isobaric expansion where volume changes, \\Delta U is STILL n C_{V,m} \\Delta T! Students often mistakenly write n C_{P,m} \\Delta T for ΔU in isobaric processes.',
    relatedIds: ['kt-04-05', 'kt-05-05', 'kt-05-21'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-04-07',
    name: 'Translational Degrees of Freedom in 3D Space',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Degrees of Freedom',
    type: 'core',
    latex: 'f_{\\text{trans}} = 3 \\implies \\overline{E}_{\\text{trans}} = \\frac{1}{2} m v_x^2 + \\frac{1}{2} m v_y^2 + \\frac{1}{2} m v_z^2 = \\frac{3}{2} k_B T',
    description: 'Every particle in 3D physical space possesses exactly 3 translational degrees of freedom corresponding to motion along the x, y, and z axes.',
    variables: [
      { symbol: 'f_{\\text{trans}}', meaning: 'Translational degrees of freedom', unit: '\\text{dimensionless}' },
      { symbol: '\\overline{E}_{\\text{trans}}', meaning: 'Translational kinetic energy', unit: '\\text{J}' }
    ],
    validity: ['Any gas particle (monatomic, diatomic, or polyatomic) in 3D space'],
    whenToUse: 'Base contribution for all molecular energy counts.',
    examInsight: 'f_{\\text{trans}} = 3 ALWAYS, regardless of molecular shape, size, or temperature.',
    relatedIds: ['kt-03-06', 'kt-03-09', 'kt-04-08'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-04-08',
    name: 'Rotational Degrees of Freedom for Rigid Linear Molecules',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Degrees of Freedom',
    type: 'core',
    latex: 'f_{\\text{rot,linear}} = 2 \\implies \\overline{E}_{\\text{rot}} = \\frac{1}{2} I_x \\omega_x^2 + \\frac{1}{2} I_y \\omega_y^2 = 2 \\left(\\frac{1}{2} k_B T\\right) = k_B T',
    description: 'A linear molecule (like N_2, O_2, CO_2, HCl) has non-zero moments of inertia about two mutually perpendicular axes perpendicular to the internuclear bond axis, but negligible moment of inertia about the bond axis itself.',
    variables: [
      { symbol: 'f_{\\text{rot,linear}}', meaning: 'Rotational degrees of freedom for linear molecule', unit: '\\text{dimensionless}' },
      { symbol: '\\overline{E}_{\\text{rot}}', meaning: 'Rotational kinetic energy', unit: '\\text{J}' }
    ],
    validity: [
      'Linear molecular geometry',
      'Rotational modes thermally active (T > ~20 K)'
    ],
    whenToUse: 'Diatomic gases (N_2, O_2, H_2) and linear triatomic gases (CO_2, BeF_2, C_2H_2).',
    examInsight: 'Rotation about the internuclear bond axis has an atomic-scale moment of inertia (~10^{-47} kg m^2), requiring thousands of kelvins for quantum excitation. Hence it is effectively frozen out at normal temperatures.',
    relatedIds: ['kt-04-07', 'kt-04-09', 'kt-04-13'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-04-09',
    name: 'Rotational Degrees of Freedom for Non-Linear Molecules',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Degrees of Freedom',
    type: 'core',
    latex: 'f_{\\text{rot,non-linear}} = 3 \\implies \\overline{E}_{\\text{rot}} = \\frac{1}{2} I_x \\omega_x^2 + \\frac{1}{2} I_y \\omega_y^2 + \\frac{1}{2} I_z \\omega_z^2 = \\frac{3}{2} k_B T',
    description: 'A non-linear molecule (like H_2O, NH_3, CH_4, O_3) has three non-zero principal moments of inertia about three orthogonal spatial axes.',
    variables: [
      { symbol: 'f_{\\text{rot,non-linear}}', meaning: 'Rotational degrees of freedom', unit: '\\text{dimensionless}' },
      { symbol: '\\overline{E}_{\\text{rot}}', meaning: 'Rotational energy per molecule', unit: '\\text{J}' }
    ],
    validity: ['Non-linear molecular geometry at room temperature and above'],
    whenToUse: 'Gases with bent or 3D geometries (e.g. water vapor H_2O, sulfur dioxide SO_2, methane CH_4).',
    examInsight: 'Always check geometry! CO_2 is linear (f_{\\text{rot}} = 2), but SO_2 and H_2O are bent non-linear (f_{\\text{rot}} = 3). This changes f from 5 to 6!',
    relatedIds: ['kt-04-08', 'kt-04-16', 'kt-05-15'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-04-10',
    name: 'Vibrational Mode Energy (Kinetic + Potential Contributions)',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Degrees of Freedom',
    type: 'core',
    latex: '\\overline{E}_{\\text{vib,mode}} = \\frac{1}{2} \\mu v_{\\text{vib}}^2 + \\frac{1}{2} k_{\\text{spring}} x^2 = \\frac{1}{2} k_B T + \\frac{1}{2} k_B T = k_B T',
    description: 'Each active classical harmonic vibrational mode contributes TWO quadratic terms to the Hamiltonian: one kinetic energy term and one elastic potential energy term.',
    variables: [
      { symbol: '\\overline{E}_{\\text{vib,mode}}', meaning: 'Energy per active vibrational mode', unit: '\\text{J}' },
      { symbol: '\\mu', meaning: 'Reduced mass of oscillating atoms', unit: '\\text{kg}' },
      { symbol: 'k_{\\text{spring}}', meaning: 'Effective bond force constant', unit: '\\text{N/m}' }
    ],
    validity: [
      'High temperature regime where vibrational modes are thermally excited (T > ~1000 K)',
      'Harmonic oscillator approximation'
    ],
    whenToUse: 'High-temperature gas dynamics where vibrational states participate.',
    examInsight: 'MASSIVE EXAM TRAP: Translation and rotation contribute ONE quadratic term each ((1/2)k_B T), but EACH vibrational normal mode contributes TWO quadratic terms (1 k_B T), counting as f = 2!',
    relatedIds: ['kt-04-01', 'kt-04-11', 'kt-04-14'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-04-11',
    name: 'Vibrational Normal Modes Count',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Degrees of Freedom',
    type: 'equation',
    latex: 'N_{\\text{vib}} = 3N_{\\text{atoms}} - 5 \\; (\\text{linear}), \\qquad N_{\\text{vib}} = 3N_{\\text{atoms}} - 6 \\; (\\text{non-linear})',
    description: 'Formula determining the total number of normal vibrational modes for an N_atoms-atom molecule by subtracting translational (3) and rotational (2 or 3) coordinates from the 3N_atoms total degrees of freedom.',
    variables: [
      { symbol: 'N_{\\text{vib}}', meaning: 'Number of vibrational normal modes', unit: '\\text{dimensionless}' },
      { symbol: 'N_{\\text{atoms}}', meaning: 'Number of atoms in the molecule', unit: '\\text{dimensionless}' }
    ],
    validity: ['Molecules with N_atoms >= 2'],
    whenToUse: 'Determining high-temperature vibrational degree counts for polyatomic gases.',
    examInsight: 'For diatomic molecule (N_atoms = 2, linear): N_{\\text{vib}} = 3(2) - 5 = 1 mode. For CO_2 (linear, N_atoms = 3): N_{\\text{vib}} = 3(3) - 5 = 4 modes. For H_2O (non-linear, N_atoms = 3): N_{\\text{vib}} = 3(3) - 6 = 3 modes.',
    relatedIds: ['kt-04-10', 'kt-04-14', 'kt-04-16'],
    dimensions: '1'
  },
  {
    id: 'kt-04-12',
    name: 'Monatomic Ideal Gas Degree of Freedom and Internal Energy',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Gas Models',
    type: 'core',
    latex: 'f = 3 \\implies U = \\frac{3}{2} n R T',
    description: 'A monatomic gas (He, Ne, Ar, Kr, Xe) has only 3 translational degrees of freedom. Atomic rotation about its nuclear center of mass has negligible moment of inertia.',
    variables: [
      { symbol: 'f', meaning: 'Active degrees of freedom (f = 3)', unit: '\\text{dimensionless}' },
      { symbol: 'U', meaning: 'Internal energy', unit: '\\text{J}' }
    ],
    validity: ['Valid across all practical temperatures (up to electronic excitation ~10^4 K)'],
    whenToUse: 'Noble gases (Helium, Argon, Neon, Krypton).',
    examInsight: 'For monatomic gases, internal energy and translational kinetic energy are IDENTICAL: U = K_{\\text{trans,total}}.',
    relatedIds: ['kt-03-11', 'kt-04-07', 'kt-05-12'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-04-13',
    name: 'Diatomic Gas (Rigid Molecule, Room Temperature)',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Gas Models',
    type: 'core',
    latex: 'f = 3_{\\text{trans}} + 2_{\\text{rot}} = 5 \\implies U = \\frac{5}{2} n R T',
    description: 'At ordinary room temperatures (~300 K), diatomic gases (N_2, O_2, CO) possess 3 translational and 2 rotational degrees of freedom. Vibrational modes are frozen out.',
    variables: [
      { symbol: 'f', meaning: 'Degrees of freedom (f = 5)', unit: '\\text{dimensionless}' },
      { symbol: 'U', meaning: 'Internal energy', unit: '\\text{J}' }
    ],
    validity: ['Room temperature regime (~100 K to ~750 K) for typical diatomics'],
    whenToUse: 'Standard air, nitrogen, oxygen, and carbon monoxide at standard temperatures.',
    examInsight: 'Standard assumption in IISER IAT: Unless a question explicitly mentions "high temperature" or "vibrational modes are active", ALWAYS take f = 5 for diatomic gases!',
    relatedIds: ['kt-04-08', 'kt-04-14', 'kt-05-13'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-04-14',
    name: 'Diatomic Gas with Active Vibrational Mode (High Temperature)',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Gas Models',
    type: 'core',
    latex: 'f = 3_{\\text{trans}} + 2_{\\text{rot}} + 2_{\\text{vib}} = 7 \\implies U = \\frac{7}{2} n R T',
    description: 'At elevated temperatures (typically T > 1000 K), the interatomic bond vibration becomes excited, adding 2 quadratic terms (1 kinetic + 1 potential).',
    variables: [
      { symbol: 'f', meaning: 'Total active quadratic terms (f = 7)', unit: '\\text{dimensionless}' },
      { symbol: 'U', meaning: 'Internal energy', unit: '\\text{J}' }
    ],
    validity: ['High temperature classical limit (k_B T \\gg h \\nu_{\\text{vib}})'],
    whenToUse: 'Problems specifying "vibrational mode active" or "high temperature diatomic gas".',
    examInsight: 'Notice the leap: f jumps from 5 directly to 7, NOT to 6! This is because one vibrational mode contributes 2 quadratic terms.',
    relatedIds: ['kt-04-10', 'kt-04-13', 'kt-05-14'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'kt-04-15',
    name: 'Quantum Freeze-Out of Degrees of Freedom',
    module: 'Law of Equipartition of Energy',
    moduleId: 4,
    category: 'Quantum Transitions',
    type: 'rule',
    latex: 'k_B T \\ll \\Delta E_{\\text{quantum}} \\implies \\text{Mode Frozen Out (Classical Equipartition Fails)}',
    description: 'According to quantum mechanics, energy levels of rotation and vibration are discrete. When thermal energy k_B T is much smaller than the energy gap ΔE between the ground state and first excited state, particles cannot be excited to higher states, and that degree of freedom contributes zero to heat capacity.',
    variables: [
      { symbol: '\\Delta E_{\\text{quantum}}', meaning: 'Energy gap between quantum states', unit: '\\text{J}' }
    ],
    validity: ['Explains the stepwise increase of C_V with temperature for molecular gases'],
    whenToUse: 'Explaining why Hydrogen gas (H_2) behaves like a monatomic gas (C_V = 3/2 R) below 100 K.',
    examInsight: 'Typical excitation temperatures for H_2: T_{\\text{rot}} \\approx 85 \\text{ K}, T_{\\text{vib}} \\approx 6000 \\text{ K}. Between 100 K and 800 K, C_V = 5/2 R. Above 2000 K, C_V approaches 7/2 R.',
    relatedIds: ['kt-04-12', 'kt-04-13', 'kt-04-14'],
    dimensions: '1'
  },

  // ── MODULE 05: SPECIFIC HEAT CAPACITY ──
  {
    id: 'kt-05-01',
    name: 'Molar Heat Capacity at Constant Volume',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Definitions',
    type: 'core',
    latex: 'C_{V,m} = \\frac{1}{n} \\left(\\frac{\\delta Q}{dT}\\right)_V = \\frac{1}{n} \\left(\\frac{\\partial U}{\\partial T}\\right)_V',
    description: 'The heat required to raise the temperature of one mole of gas by one kelvin while maintaining constant volume.',
    variables: [
      { symbol: 'C_{V,m}', meaning: 'Molar heat capacity at constant volume', unit: '\\text{J/(mol K)}' },
      { symbol: 'n', meaning: 'Number of moles', unit: '\\text{mol}' },
      { symbol: 'U', meaning: 'Internal energy', unit: '\\text{J}' },
      { symbol: 'T', meaning: 'Temperature', unit: '\\text{K}' }
    ],
    validity: [
      'Constant volume (dV = 0, no boundary work W = 0)',
      'For an ideal gas, (∂U/∂T)_V = dU/dT identically'
    ],
    whenToUse: 'Isochoric heating and internal energy calculations.',
    examInsight: 'Because dW = p dV = 0 at constant volume, all heat absorbed goes entirely into internal energy: dQ_V = dU.',
    relatedIds: ['kt-04-05', 'kt-05-02', 'kt-05-05'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-05-02',
    name: 'Molar Heat Capacity at Constant Pressure',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Definitions',
    type: 'core',
    latex: 'C_{P,m} = \\frac{1}{n} \\left(\\frac{\\delta Q}{dT}\\right)_p = \\frac{1}{n} \\left(\\frac{\\partial H}{\\partial T}\\right)_p',
    description: 'The heat required to raise the temperature of one mole of gas by one kelvin under constant pressure.',
    variables: [
      { symbol: 'C_{P,m}', meaning: 'Molar heat capacity at constant pressure', unit: '\\text{J/(mol K)}' },
      { symbol: 'H', meaning: 'Enthalpy H = U + pV', unit: '\\text{J}' }
    ],
    validity: ['Constant pressure process (dp = 0)'],
    whenToUse: 'Isobaric heating calculations (e.g. atmospheric expansion).',
    examInsight: 'At constant pressure, gas expands as it is heated, doing work against surroundings (W = pΔV = nRΔT). Hence C_{P,m} > C_{V,m} ALWAYS.',
    relatedIds: ['kt-05-01', 'kt-05-07', 'kt-05-08'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-05-03',
    name: 'Total Heat Capacities (Extensive Quantities)',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Extensive Relations',
    type: 'equation',
    latex: 'C_V = n C_{V,m}, \\qquad C_P = n C_{P,m}',
    description: 'Extensive heat capacities for a sample of n moles of gas.',
    variables: [
      { symbol: 'C_V, C_P', meaning: 'Total heat capacities', unit: '\\text{J/K}' },
      { symbol: 'n', meaning: 'Moles', unit: '\\text{mol}' },
      { symbol: 'C_{V,m}, C_{P,m}', meaning: 'Molar heat capacities', unit: '\\text{J/(mol K)}' }
    ],
    validity: ['Homogeneous gas sample'],
    whenToUse: 'Heat exchange calculations for entire containers: Q_V = C_V \\Delta T.',
    examInsight: 'Do not confuse total heat capacity C_V (units J/K) with molar heat capacity C_{V,m} (units J/(mol K)) or specific heat c_v (units J/(kg K)).',
    relatedIds: ['kt-05-01', 'kt-05-02', 'kt-05-19'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\Theta^{-1}'
  },
  {
    id: 'kt-05-04',
    name: 'Mass-Specific Heat Capacities',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Specific Heats',
    type: 'equation',
    latex: 'c_v = \\frac{C_{V,m}}{M_{\\text{mol}}}, \\qquad c_p = \\frac{C_{P,m}}{M_{\\text{mol}}}',
    description: 'Heat capacity per unit mass of gas.',
    variables: [
      { symbol: 'c_v, c_p', meaning: 'Specific heat capacities per unit mass', unit: '\\text{J/(kg K)}' },
      { symbol: 'C_{V,m}, C_{P,m}', meaning: 'Molar heat capacities', unit: '\\text{J/(mol K)}' },
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass in kg/mol', unit: '\\text{kg/mol}' }
    ],
    validity: ['M_{\\text{mol}} in kg/mol'],
    whenToUse: 'Calorimetry problems giving gas mass in grams or kilograms.',
    examInsight: 'Mayer\'s relation for mass-specific heats becomes: c_p - c_v = \\frac{R}{M_{\\text{mol}}} = R_{\\text{specific}}.',
    relatedIds: ['kt-01-04', 'kt-05-01', 'kt-05-20'],
    dimensions: '\\text{L}^2 \\text{T}^{-2} \\Theta^{-1}'
  },
  {
    id: 'kt-05-05',
    name: 'Equipartition Formula for Constant-Volume Molar Heat Capacity',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Equipartition Relations',
    type: 'core',
    latex: 'C_{V,m} = \\frac{f}{2} R',
    description: 'Connects the active degrees of freedom f directly to the constant-volume molar heat capacity of an ideal gas.',
    variables: [
      { symbol: 'C_{V,m}', meaning: 'Molar heat capacity at constant volume', unit: '\\text{J/(mol K)}' },
      { symbol: 'f', meaning: 'Active quadratic degrees of freedom', unit: '\\text{dimensionless}' },
      { symbol: 'R', meaning: 'Gas constant (8.314 J/(mol K))', unit: '\\text{J/(mol K)}' }
    ],
    validity: ['Ideal gas under classical equipartition'],
    whenToUse: 'Calculate C_{V,m} directly from molecular geometry.',
    examInsight: 'Monatomic: f = 3 \\implies C_{V,m} = 1.5R. Diatomic: f = 5 \\implies C_{V,m} = 2.5R. Polyatomic non-linear: f = 6 \\implies C_{V,m} = 3R.',
    relatedIds: ['kt-04-05', 'kt-05-01', 'kt-05-06'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-05-06',
    name: 'Equipartition Formula for Constant-Pressure Molar Heat Capacity',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Equipartition Relations',
    type: 'core',
    latex: 'C_{P,m} = \\left(\\frac{f}{2} + 1\\right) R = \\frac{f + 2}{2} R',
    description: 'Connects active degrees of freedom directly to constant-pressure molar heat capacity.',
    variables: [
      { symbol: 'C_{P,m}', meaning: 'Molar heat capacity at constant pressure', unit: '\\text{J/(mol K)}' },
      { symbol: 'f', meaning: 'Degrees of freedom', unit: '\\text{dimensionless}' },
      { symbol: 'R', meaning: 'Gas constant', unit: '\\text{J/(mol K)}' }
    ],
    validity: ['Ideal gas under classical equipartition'],
    whenToUse: 'Compute C_{P,m} for a gas of known molecular structure.',
    examInsight: 'Monatomic: (3+2)/2 R = 2.5R. Diatomic: (5+2)/2 R = 3.5R. Polyatomic: (6+2)/2 R = 4R.',
    relatedIds: ['kt-05-02', 'kt-05-05', 'kt-05-07'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-05-07',
    name: 'Mayer\'s Relation for Ideal Gases',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Mayer\'s Relation',
    type: 'theorem',
    latex: 'C_{P,m} - C_{V,m} = R',
    description: 'The universal difference between constant-pressure and constant-volume molar heat capacities for any ideal gas equals the universal gas constant R.',
    variables: [
      { symbol: 'C_{P,m}', meaning: 'Molar heat capacity at constant pressure', unit: '\\text{J/(mol K)}' },
      { symbol: 'C_{V,m}', meaning: 'Molar heat capacity at constant volume', unit: '\\text{J/(mol K)}' },
      { symbol: 'R', meaning: 'Gas constant (\\approx 8.314 J/(mol K))', unit: '\\text{J/(mol K)}' }
    ],
    validity: [
      'Strictly valid for IDEAL gases where (∂U/∂V)_T = 0 and pV = nRT',
      'For real gases or liquids, C_p - C_v differs from R due to intermolecular work and thermal expansion'
    ],
    whenToUse: 'Deducing C_P from C_V or testing consistency of thermodynamic models.',
    examInsight: 'Physical meaning: During isobaric heating of 1 mole by 1 K, the extra heat absorbed over the isochoric case exactly equals the boundary expansion work done: W = p \\Delta V = R \\Delta T = R(1) = R.',
    relatedIds: ['kt-05-01', 'kt-05-02', 'kt-05-08'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-05-08',
    name: 'Ratio of Specific Heat Capacities (Adiabatic Index γ)',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Adiabatic Index',
    type: 'core',
    latex: '\\gamma = \\frac{C_{P,m}}{C_{V,m}} = \\frac{C_P}{C_V} = \\frac{c_p}{c_v} = 1 + \\frac{2}{f} = \\frac{f + 2}{f}',
    description: 'The dimensionless ratio of heat capacities, governing adiabatic processes (pV^γ = const) and acoustic wave propagation.',
    variables: [
      { symbol: '\\gamma', meaning: 'Heat capacity ratio (adiabatic index / Poisson ratio)', unit: '\\text{dimensionless}' },
      { symbol: 'f', meaning: 'Active quadratic degrees of freedom', unit: '\\text{dimensionless}' }
    ],
    validity: [
      'Ideal gas',
      '\\gamma > 1 ALWAYS (since C_P > C_V)'
    ],
    whenToUse: 'Adiabatic process calculations, sound speed, and nozzle flows.',
    examInsight: 'Because f >= 3 for all gases, \\gamma cannot exceed 1 + 2/3 = 5/3 ≈ 1.67 in 3D space! As molecular complexity increases (f increases), γ decreases towards 1.',
    relatedIds: ['kt-05-05', 'kt-05-06', 'kt-05-09'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'kt-05-09',
    name: 'Degrees of Freedom from Gamma',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Adiabatic Index',
    type: 'equation',
    latex: 'f = \\frac{2}{\\gamma - 1}',
    description: 'Inverts the adiabatic index formula to deduce the active degrees of freedom directly from an experimentally measured gamma value.',
    variables: [
      { symbol: 'f', meaning: 'Degrees of freedom', unit: '\\text{dimensionless}' },
      { symbol: '\\gamma', meaning: 'Heat capacity ratio', unit: '\\text{dimensionless}' }
    ],
    validity: ['\\gamma > 1'],
    whenToUse: 'Deducing molecular atomicity or vibration status from speed of sound or adiabatic expansion measurements.',
    examInsight: 'If measured \\gamma = 1.4: f = 2 / (1.4 - 1) = 2 / 0.4 = 5 \\implies rigid diatomic gas! If \\gamma = 1.33: f = 2 / 0.333 = 6 \\implies non-linear polyatomic.',
    relatedIds: ['kt-04-02', 'kt-05-08', 'kt-05-10'],
    dimensions: '1'
  },
  {
    id: 'kt-05-10',
    name: 'Molar Heat Capacities in Terms of Gamma',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Adiabatic Index',
    type: 'core',
    latex: 'C_{V,m} = \\frac{R}{\\gamma - 1}, \\qquad C_{P,m} = \\frac{\\gamma R}{\\gamma - 1}',
    description: 'Expresses both molar heat capacities purely as functions of γ and the gas constant R.',
    variables: [
      { symbol: 'C_{V,m}, C_{P,m}', meaning: 'Molar heat capacities', unit: '\\text{J/(mol K)}' },
      { symbol: '\\gamma', meaning: 'Ratio C_P/C_V', unit: '\\text{dimensionless}' },
      { symbol: 'R', meaning: 'Gas constant', unit: '\\text{J/(mol K)}' }
    ],
    validity: ['Ideal gas, \\gamma > 1'],
    whenToUse: 'Essential formulas in thermodynamics whenever gamma is given without specifying atomicity.',
    examInsight: 'Notice that C_{P,m} - C_{V,m} = \\frac{\\gamma R}{\\gamma - 1} - \\frac{R}{\\gamma - 1} = \\frac{(\\gamma - 1)R}{\\gamma - 1} = R, satisfying Mayer\'s relation automatically.',
    relatedIds: ['kt-05-07', 'kt-05-08', 'kt-05-09'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-05-11',
    name: 'Polytropic Molar Heat Capacity',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Polytropic Processes',
    type: 'equation',
    latex: 'C = C_{V,m} + \\frac{R}{1 - n_{\\text{poly}}} = \\frac{R}{\\gamma - 1} + \\frac{R}{1 - n_{\\text{poly}}}',
    description: 'Molar heat capacity during any polytropic process following pV^{n_{\\text{poly}}} = \\text{constant}.',
    variables: [
      { symbol: 'C', meaning: 'Polytropic molar heat capacity', unit: '\\text{J/(mol K)}' },
      { symbol: 'n_{\\text{poly}}', meaning: 'Polytropic index', unit: '\\text{dimensionless}' },
      { symbol: '\\gamma', meaning: 'Adiabatic index', unit: '\\text{dimensionless}' }
    ],
    validity: [
      'Ideal gas process pV^n = const',
      'n_{\\text{poly}} \\ne 1 (isothermal case has infinite heat capacity)'
    ],
    whenToUse: 'General process where both temperature and volume vary under a power law.',
    examInsight: 'Special cases: (1) Isobaric (n = 0): C = C_V + R = C_P; (2) Isochoric (n = ∞): C = C_V; (3) Isothermal (n = 1): C = ∞; (4) Adiabatic (n = γ): C = C_V - C_V = 0.',
    relatedIds: ['kt-05-01', 'kt-05-02', 'kt-05-10'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}'
  },
  {
    id: 'kt-05-12',
    name: 'Monatomic Gas Specific Heat Capacities',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Gas Classifications',
    type: 'core',
    latex: 'f = 3 \\implies C_{V,m} = \\frac{3}{2} R, \\quad C_{P,m} = \\frac{5}{2} R, \\quad \\gamma = \\frac{5}{3} \\approx 1.667',
    description: 'Exact classical thermodynamic properties for all noble gases (He, Ne, Ar, Kr, Xe).',
    variables: [
      { symbol: 'C_{V,m}', meaning: '12.47 J/(mol K)', unit: '\\text{J/(mol K)}' },
      { symbol: 'C_{P,m}', meaning: '20.79 J/(mol K)', unit: '\\text{J/(mol K)}' },
      { symbol: '\\gamma', meaning: '5/3 = 1.667', unit: '\\text{dimensionless}' }
    ],
    validity: ['All temperatures below electronic ionization'],
    whenToUse: 'Helium, Argon, and ideal monatomic gas problems.',
    examInsight: 'Highest possible gamma for any classical 3D gas: \\gamma = 5/3.',
    relatedIds: ['kt-04-12', 'kt-05-05', 'kt-05-08'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-05-13',
    name: 'Diatomic Gas Specific Heat Capacities (Room Temperature)',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Gas Classifications',
    type: 'core',
    latex: 'f = 5 \\implies C_{V,m} = \\frac{5}{2} R, \\quad C_{P,m} = \\frac{7}{2} R, \\quad \\gamma = \\frac{7}{5} = 1.400',
    description: 'Standard values for rigid diatomic molecules (N_2, O_2, CO, air) at 300 K.',
    variables: [
      { symbol: 'C_{V,m}', meaning: '20.79 J/(mol K)', unit: '\\text{J/(mol K)}' },
      { symbol: 'C_{P,m}', meaning: '29.10 J/(mol K)', unit: '\\text{J/(mol K)}' },
      { symbol: '\\gamma', meaning: '7/5 = 1.40', unit: '\\text{dimensionless}' }
    ],
    validity: ['Standard room temperature regime (~150 K to ~750 K)'],
    whenToUse: 'Dry air, Nitrogen, Oxygen, Hydrogen at room temperature.',
    examInsight: 'For atmospheric air, always use \\gamma = 1.40.',
    relatedIds: ['kt-04-13', 'kt-05-05', 'kt-05-08'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-05-14',
    name: 'Diatomic Gas Specific Heat Capacities (High Temperature with Vibration)',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Gas Classifications',
    type: 'equation',
    latex: 'f = 7 \\implies C_{V,m} = \\frac{7}{2} R, \\quad C_{P,m} = \\frac{9}{2} R, \\quad \\gamma = \\frac{9}{7} \\approx 1.286',
    description: 'Classical values for diatomic molecules at elevated temperatures where interatomic vibration is fully excited.',
    variables: [
      { symbol: 'C_{V,m}', meaning: '29.10 J/(mol K)', unit: '\\text{J/(mol K)}' },
      { symbol: 'C_{P,m}', meaning: '37.41 J/(mol K)', unit: '\\text{J/(mol K)}' },
      { symbol: '\\gamma', meaning: '9/7 ≈ 1.286', unit: '\\text{dimensionless}' }
    ],
    validity: ['High temperature limit (T > ~1500 K)'],
    whenToUse: 'Combustion chambers and high-temperature shock tubes.',
    examInsight: 'Notice how vibration reduces gamma from 1.40 down to 1.29.',
    relatedIds: ['kt-04-14', 'kt-05-05', 'kt-05-08'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}'
  },
  {
    id: 'kt-05-15',
    name: 'Non-Linear Polyatomic Gas Specific Heat Capacities',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Gas Classifications',
    type: 'core',
    latex: 'f = 6 \\implies C_{V,m} = 3R, \\quad C_{P,m} = 4R, \\quad \\gamma = \\frac{4}{3} \\approx 1.333',
    description: 'Values for rigid non-linear polyatomic gases (e.g. H_2O, SO_2, NH_3, CH_4) without active vibration.',
    variables: [
      { symbol: 'C_{V,m}', meaning: '3R ≈ 24.94 J/(mol K)', unit: '\\text{J/(mol K)}' },
      { symbol: 'C_{P,m}', meaning: '4R ≈ 33.26 J/(mol K)', unit: '\\text{J/(mol K)}' },
      { symbol: '\\gamma', meaning: '4/3 ≈ 1.333', unit: '\\text{dimensionless}' }
    ],
    validity: ['Non-linear molecule, vibrations unexcited'],
    whenToUse: 'Methane (CH_4), water vapor (H_2O), sulfur dioxide (SO_2) at moderate temperatures.',
    examInsight: 'Linear polyatomic gases (like CO_2) have f = 5 without vibration, giving \\gamma = 7/5 = 1.4, NOT 1.33. Always verify molecular geometry!',
    relatedIds: ['kt-04-09', 'kt-05-05', 'kt-05-08'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-05-16',
    name: 'Molar Heat Capacities of a Gas Mixture',
    module: 'Specific Heat Capacity',
    moduleId: 5,
    category: 'Gas Mixtures',
    type: 'core',
    latex: 'C_{V,\\text{mix}} = \\frac{n_1 C_{V,1} + n_2 C_{V,2}}{n_1 + n_2}, \\qquad C_{P,\\text{mix}} = \\frac{n_1 C_{P,1} + n_2 C_{P,2}}{n_1 + n_2}, \\qquad \\gamma_{\\text{mix}} = \\frac{C_{P,\\text{mix}}}{C_{V,\\text{mix}}}',
    description: 'Weighted molar averages for a non-reacting mixture of ideal gases with different atomicity.',
    variables: [
      { symbol: 'C_{V,\\text{mix}}, C_{P,\\text{mix}}', meaning: 'Effective molar heat capacities of mixture', unit: '\\text{J/(mol K)}' },
      { symbol: 'n_1, n_2', meaning: 'Moles of gas 1 and gas 2', unit: '\\text{mol}' },
      { symbol: '\\gamma_{\\text{mix}}', meaning: 'Effective adiabatic index of mixture', unit: '\\text{dimensionless}' }
    ],
    validity: ['Non-reacting ideal gases', 'Thermal equilibrium'],
    whenToUse: 'Mixtures such as 1 mol of Helium mixed with 1 mol of Oxygen.',
    examInsight: 'CRITICAL TRAP: \\gamma_{\\text{mix}} is NOT \\frac{n_1 \\gamma_1 + n_2 \\gamma_2}{n_1 + n_2}! You must compute C_{P,\\text{mix}} and C_{V,\\text{mix}} separately first, and then take their ratio: \\gamma_{\\text{mix}} = \\frac{C_{P,\\text{mix}}}{C_{V,\\text{mix}}} = \\frac{n_1 C_{P,1} + n_2 C_{P,2}}{n_1 C_{V,1} + n_2 C_{V,2}}.',
    relatedIds: ['kt-05-01', 'kt-05-02', 'kt-05-08'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2} \\text{N}^{-1} \\Theta^{-1}',
    isHighYield: true
  },

  // ── MODULE 06: MEAN FREE PATH ──
  {
    id: 'kt-06-01',
    name: 'Mean Free Path Statistical Definition',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Definitions',
    type: 'core',
    latex: '\\lambda = \\frac{\\text{Total distance travelled in time } \\Delta t}{\\text{Total number of collisions in time } \\Delta t} = \\frac{v_{\\text{avg}} \\Delta t}{N_{\\text{coll}}}',
    description: 'The average physical distance travelled by a gas molecule between successive intermolecular collisions.',
    variables: [
      { symbol: '\\lambda', meaning: 'Mean free path', unit: '\\text{m}' },
      { symbol: 'v_{\\text{avg}}', meaning: 'Average molecular speed', unit: '\\text{m/s}' },
      { symbol: 'N_{\\text{coll}}', meaning: 'Number of collisions in time \\Delta t', unit: '\\text{dimensionless}' }
    ],
    validity: ['Dilute gas in equilibrium', 'Statistical average across large number of events'],
    whenToUse: 'Fundamental concept explaining gas viscosity, thermal conductivity, and molecular diffusion.',
    examInsight: 'Mean free path is a statistical average. Individual free paths follow an exponential probability distribution P(x) = \\frac{1}{\\lambda}e^{-x/\\lambda}.',
    relatedIds: ['kt-06-02', 'kt-06-05', 'kt-06-06'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'kt-06-02',
    name: 'Molecular Collision Diameter in Hard-Sphere Model',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Collision Geometry',
    type: 'core',
    latex: 'd = 2r = r_1 + r_2',
    description: 'The distance between the centers of two identical spherical molecules at the moment of closest approach (contact).',
    variables: [
      { symbol: 'd', meaning: 'Effective collision diameter', unit: '\\text{m}' },
      { symbol: 'r', meaning: 'Molecular radius', unit: '\\text{m}' }
    ],
    validity: ['Hard-sphere collision model'],
    whenToUse: 'Converting between molecular radius and collision diameter.',
    examInsight: 'A collision occurs whenever the center-to-center distance between two molecules falls to \\le d.',
    relatedIds: ['kt-01-13', 'kt-06-03', 'kt-06-05'],
    dimensions: '\\text{L}'
  },
  {
    id: 'kt-06-03',
    name: 'Molecular Collision Cross-Section',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Collision Geometry',
    type: 'core',
    latex: '\\sigma_{\\text{coll}} = \\pi d^2 = 4\\pi r^2',
    description: 'The effective target area that a molecule sweeps out for a collision. Formed by a circle of radius d centered on the molecule.',
    variables: [
      { symbol: '\\sigma_{\\text{coll}}', meaning: 'Collision cross-section', unit: '\\text{m}^2' },
      { symbol: 'd', meaning: 'Collision diameter (2r)', unit: '\\text{m}' },
      { symbol: 'r', meaning: 'Molecular radius', unit: '\\text{m}' }
    ],
    validity: ['Identical spherical molecules of diameter d'],
    whenToUse: 'Calculating collision cylinder volumes and collision rates.',
    examInsight: 'CRITICAL GEOMETRY TRAP: The collision cross-section is \\pi d^2 = 4\\pi r^2, which is FOUR TIMES the geometrical cross-section of a single sphere (\\pi r^2)! This is because collision occurs when centers are within d = 2r of each other.',
    relatedIds: ['kt-06-02', 'kt-06-04', 'kt-06-05'],
    dimensions: '\\text{L}^2',
    isHighYield: true
  },
  {
    id: 'kt-06-04',
    name: 'Simplified Stationary-Target Mean Free Path (Clausius Elementary Form)',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Mean Free Path Models',
    type: 'equation',
    latex: '\\lambda_{\\text{stationary}} = \\frac{1}{n_N \\pi d^2} = \\frac{1}{n_N \\sigma_{\\text{coll}}}',
    description: 'The simplified mean free path derived under the artificial assumption that all other target molecules are stationary while one test molecule moves through them.',
    variables: [
      { symbol: '\\lambda_{\\text{stationary}}', meaning: 'Stationary-target mean free path', unit: '\\text{m}' },
      { symbol: 'n_N', meaning: 'Number density N/V', unit: '\\text{m}^{-3}' },
      { symbol: 'd', meaning: 'Collision diameter', unit: '\\text{m}' }
    ],
    validity: [
      'Intermediate pedagogical approximation (assumes target particles do not move)',
      'Underestimates collision frequency by factor of √2'
    ],
    whenToUse: 'Questions specifically asking for the elementary or stationary-target formula.',
    examInsight: 'Notice that \\lambda_{\\text{stationary}} lacks the \\sqrt{2} factor in the denominator. When all molecules are moving with Maxwell-Boltzmann velocity distributions, the relative speed is \\sqrt{2} times larger, reducing the actual mean free path by a factor of 1/\\sqrt{2}.',
    relatedIds: ['kt-06-03', 'kt-06-05', 'kt-06-06'],
    dimensions: '\\text{L}'
  },
  {
    id: 'kt-06-05',
    name: 'Clausius-Maxwell Moving-Molecules Mean Free Path (Master Equation)',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Mean Free Path Models',
    type: 'core',
    latex: '\\lambda = \\frac{1}{\\sqrt{2} \\pi d^2 n_N} = \\frac{1}{\\sqrt{2} \\sigma_{\\text{coll}} n_N}',
    description: 'The definitive, rigorous kinetic-theory formula for mean free path accounting for the random thermal motion of all colliding molecules via relative velocity v_rel = √2 v_avg.',
    variables: [
      { symbol: '\\lambda', meaning: 'Mean free path', unit: '\\text{m}' },
      { symbol: 'd', meaning: 'Collision diameter', unit: '\\text{m}' },
      { symbol: 'n_N', meaning: 'Molecular number density N/V', unit: '\\text{m}^{-3}' },
      { symbol: '\\sigma_{\\text{coll}}', meaning: 'Collision cross-section (\\pi d^2)', unit: '\\text{m}^2' }
    ],
    validity: [
      'Dilute gas in thermal equilibrium (hard-sphere approximation)',
      'Identical gas molecules'
    ],
    whenToUse: 'The standard formula required for all IISER IAT mean free path numerical problems.',
    examInsight: 'The \\sqrt{2} factor in the denominator arises because the average relative speed between two colliding molecules with isotropic Maxwellian distributions is \\langle v_{\\text{rel}} \\rangle = \\sqrt{2} \\langle v \\rangle.',
    relatedIds: ['kt-01-08', 'kt-06-03', 'kt-06-06'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'kt-06-06',
    name: 'Mean Free Path from Pressure and Temperature',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Thermodynamic Dependencies',
    type: 'core',
    latex: '\\lambda = \\frac{k_B T}{\\sqrt{2} \\pi d^2 p}',
    description: 'Expresses mean free path directly in terms of measurable macroscopic state variables: absolute temperature T and pressure p.',
    variables: [
      { symbol: '\\lambda', meaning: 'Mean free path', unit: '\\text{m}' },
      { symbol: 'k_B', meaning: 'Boltzmann constant (1.380649 \\times 10^{-23} \\text{ J/K})', unit: '\\text{J/K}' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: '\\text{K}' },
      { symbol: 'p', meaning: 'Absolute gas pressure', unit: '\\text{Pa}' },
      { symbol: 'd', meaning: 'Collision diameter', unit: '\\text{m}' }
    ],
    validity: [
      'Ideal gas law substitution n_N = p/(k_B T)',
      'Pressure must be absolute, temperature in kelvin'
    ],
    whenToUse: 'Primary computational formula when given p and T.',
    examInsight: 'Calculated value at STP (p = 101325 Pa, T = 300 K, d = 3 \\times 10^{-10} m): \\lambda = \\frac{(1.38065 \\times 10^{-23})(300)}{\\sqrt{2} \\pi (3 \\times 10^{-10})^2 (101325)} \\approx 1.022 \\times 10^{-7} \\text{ m} = 102.2 \\text{ nm}. Notice that \\lambda \\approx 100 \\text{ nm} \\gg a_{\\text{spacing}} \\approx 3.3 \\text{ nm} \\gg d \\approx 0.3 \\text{ nm}!',
    relatedIds: ['kt-01-11', 'kt-06-05', 'kt-06-07'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'kt-06-07',
    name: 'Mean Free Path in Terms of Molecular Radius',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Thermodynamic Dependencies',
    type: 'equation',
    latex: '\\lambda = \\frac{k_B T}{4\\sqrt{2} \\pi r^2 p} = \\frac{1}{4\\sqrt{2} \\pi r^2 n_N}',
    description: 'Variant of the mean free path formula expressed directly in terms of molecular radius r rather than diameter d.',
    variables: [
      { symbol: '\\lambda', meaning: 'Mean free path', unit: '\\text{m}' },
      { symbol: 'r', meaning: 'Molecular radius (r = d/2)', unit: '\\text{m}' },
      { symbol: 'p', meaning: 'Pressure', unit: '\\text{Pa}' },
      { symbol: 'T', meaning: 'Temperature', unit: '\\text{K}' }
    ],
    validity: ['Spherical molecules with radius r'],
    whenToUse: 'Use when the problem gives molecular radius r instead of diameter d.',
    examInsight: 'Notice the factor of 4 in the denominator (since d^2 = (2r)^2 = 4r^2). Many students forget this factor when substituting radius!',
    relatedIds: ['kt-06-02', 'kt-06-06', 'kt-06-08'],
    dimensions: '\\text{L}'
  },
  {
    id: 'kt-06-08',
    name: 'Mean Free Path in Terms of Mass Density',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Density Dependencies',
    type: 'equation',
    latex: '\\lambda = \\frac{m}{\\sqrt{2} \\pi d^2 \\rho} = \\frac{M_{\\text{mol}}}{\\sqrt{2} \\pi d^2 N_A \\rho}',
    description: 'Mean free path expressed in terms of fluid mass density ρ and molecular mass m.',
    variables: [
      { symbol: '\\lambda', meaning: 'Mean free path', unit: '\\text{m}' },
      { symbol: 'm', meaning: 'Single molecule mass', unit: '\\text{kg}' },
      { symbol: '\\rho', meaning: 'Mass density', unit: '\\text{kg/m}^3' },
      { symbol: 'd', meaning: 'Collision diameter', unit: '\\text{m}' }
    ],
    validity: ['Single-component gas in equilibrium'],
    whenToUse: 'Atmospheric altitude layers where density profile ρ(z) is known.',
    examInsight: 'Shows that for a given gas species, mean free path is strictly inversely proportional to mass density: \\lambda \\propto 1/\\rho.',
    relatedIds: ['kt-01-09', 'kt-06-05', 'kt-06-06'],
    dimensions: '\\text{L}'
  },
  {
    id: 'kt-06-09',
    name: 'Pressure Dependence of Mean Free Path (Isothermal)',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Proportionalities',
    type: 'rule',
    latex: '\\lambda \\propto \\frac{1}{p} \\quad (\\text{at constant } T)',
    description: 'At constant temperature, mean free path is strictly inversely proportional to gas pressure.',
    variables: [
      { symbol: '\\lambda', meaning: 'Mean free path', unit: '\\text{m}' },
      { symbol: 'p', meaning: 'Pressure', unit: '\\text{Pa}' }
    ],
    validity: ['Constant temperature T', 'Constant collision diameter d'],
    whenToUse: 'Vacuum chamber pumping problems: reducing pressure from 1 atm to 10^{-3} atm increases mean free path by 1000 times (from ~100 nm to ~0.1 mm).',
    examInsight: 'In ultra-high vacuum (p < 10^{-7} Pa), mean free path exceeds kilometers! The molecules collide with the chamber walls far more frequently than with each other.',
    relatedIds: ['kt-06-06', 'kt-06-10', 'kt-06-11'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'kt-06-10',
    name: 'Temperature Dependence of Mean Free Path (Isobaric)',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Proportionalities',
    type: 'rule',
    latex: '\\lambda \\propto T \\quad (\\text{at constant } p)',
    description: 'At constant pressure, mean free path is directly proportional to absolute temperature.',
    variables: [
      { symbol: '\\lambda', meaning: 'Mean free path', unit: '\\text{m}' },
      { symbol: 'T', meaning: 'Absolute temperature in kelvin', unit: '\\text{K}' }
    ],
    validity: ['Constant pressure p', 'Constant collision diameter d'],
    whenToUse: 'Isobaric heating: heating an open container of gas expands the volume, lowering number density n_N, thereby increasing mean free path linearly with T.',
    examInsight: 'If T is doubled from 300 K to 600 K at fixed 1 atm, \\lambda doubles: \\lambda_2 = 2\\lambda_1.',
    relatedIds: ['kt-06-06', 'kt-06-09', 'kt-06-11'],
    dimensions: '1'
  },
  {
    id: 'kt-06-11',
    name: 'Temperature Independence of Mean Free Path at Constant Volume',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Proportionalities',
    type: 'rule',
    latex: '\\lambda = \\text{constant} \\quad (\\text{at constant } V \\text{ or constant } n_N)',
    description: 'In a sealed rigid container of fixed volume, molecular number density n_N = N/V is constant. Therefore, mean free path is COMPLETELY INDEPENDENT of temperature!',
    variables: [
      { symbol: '\\lambda', meaning: 'Mean free path', unit: '\\text{m}' },
      { symbol: 'n_N', meaning: 'Number density', unit: '\\text{m}^{-3}' }
    ],
    validity: ['Sealed rigid container (n_N = const)', 'Constant effective hard-sphere diameter d'],
    whenToUse: 'Isochoric heating questions.',
    examInsight: 'MAJOR IISER TRAP: Students look at \\lambda = \\frac{k_B T}{\\sqrt{2}\\pi d^2 p} and say "λ is proportional to T!" BUT at constant volume, p also increases proportional to T (Gay-Lussac\'s Law: p ∝ T). The T and p factors cancel out completely, keeping λ CONSTANT! Although molecules move faster, their spatial packing does not change.',
    relatedIds: ['kt-06-05', 'kt-06-06', 'kt-06-10'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'kt-06-12',
    name: 'Collision-Diameter Dependence of Mean Free Path',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Proportionalities',
    type: 'rule',
    latex: '\\lambda \\propto \\frac{1}{d^2} \\quad (\\text{at constant } n_N)',
    description: 'Mean free path is inversely proportional to the square of molecular collision diameter.',
    variables: [
      { symbol: '\\lambda', meaning: 'Mean free path', unit: '\\text{m}' },
      { symbol: 'd', meaning: 'Collision diameter', unit: '\\text{m}' }
    ],
    validity: ['Fixed number density n_N'],
    whenToUse: 'Comparing mean free paths of different molecular species (e.g. He vs SF_6) at equal concentration.',
    examInsight: 'If molecular diameter is doubled (d_2 = 2d_1), the collision target area quadruples (\\sigma \\propto d^2), reducing the mean free path to one-fourth: \\lambda_2 = \\lambda_1 / 4.',
    relatedIds: ['kt-06-03', 'kt-06-05', 'kt-06-06'],
    dimensions: '1'
  },
  {
    id: 'kt-06-13',
    name: 'Mean Free Path State Ratio Formula',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Scaling Relations',
    type: 'equation',
    latex: '\\frac{\\lambda_2}{\\lambda_1} = \\left(\\frac{T_2}{T_1}\\right) \\left(\\frac{p_1}{p_2}\\right)',
    description: 'Scales mean free path between any two thermodynamic states for a given gas species.',
    variables: [
      { symbol: '\\lambda_1, \\lambda_2', meaning: 'Initial and final mean free paths', unit: '\\text{m}' },
      { symbol: 'T_1, T_2', meaning: 'Initial and final temperatures', unit: '\\text{K}' },
      { symbol: 'p_1, p_2', meaning: 'Initial and final pressures', unit: '\\text{Pa}' }
    ],
    validity: ['Same gas (constant d)', 'Temperatures in KELVIN'],
    whenToUse: 'Quick state-transition ratio calculations in exams.',
    examInsight: 'If pressure drops to half (p_2 = 0.5 p_1) while temperature doubles (T_2 = 2 T_1), the mean free path increases by: 2 \\times (1/0.5) = 4 times!',
    relatedIds: ['kt-06-06', 'kt-06-09', 'kt-06-10'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'kt-06-14',
    name: 'Molecular Collision Frequency per Molecule',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Collision Dynamics',
    type: 'core',
    latex: 'z_{\\text{coll}} = \\frac{v_{\\text{avg}}}{\\lambda} = \\sqrt{2} \\pi d^2 n_N v_{\\text{avg}} = \\frac{\\sqrt{2} \\pi d^2 p}{k_B T} \\sqrt{\\frac{8 k_B T}{\\pi m}}',
    description: 'The average number of collisions experienced by an individual gas molecule per unit time.',
    variables: [
      { symbol: 'z_{\\text{coll}}', meaning: 'Collision frequency per molecule', unit: '\\text{s}^{-1} \\text{ (Hz)}' },
      { symbol: 'v_{\\text{avg}}', meaning: 'Average molecular speed', unit: '\\text{m/s}' },
      { symbol: '\\lambda', meaning: 'Mean free path', unit: '\\text{m}' },
      { symbol: 'n_N', meaning: 'Number density', unit: '\\text{m}^{-3}' }
    ],
    validity: ['Dilute hard-sphere gas in thermal equilibrium'],
    whenToUse: 'Chemical reaction kinetics, rate of thermalization, and molecular relaxation.',
    examInsight: 'At STP for nitrogen: v_{\\text{avg}} \\approx 476 \\text{ m/s}, \\lambda \\approx 1.02 \\times 10^{-7} \\text{ m}. Thus z_{\\text{coll}} = 476 / (1.02 \\times 10^{-7}) \\approx 4.66 \\times 10^9 \\text{ s}^{-1}. Each molecule undergoes nearly 5 BILLION collisions every second!',
    relatedIds: ['kt-03-19', 'kt-06-05', 'kt-06-15'],
    dimensions: '\\text{T}^{-1}',
    isHighYield: true
  },
  {
    id: 'kt-06-15',
    name: 'Mean Collision Time (Average Relaxation Time)',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Collision Dynamics',
    type: 'core',
    latex: '\\tau_{\\text{coll}} = \\frac{1}{z_{\\text{coll}}} = \\frac{\\lambda}{v_{\\text{avg}}} = \\frac{1}{\\sqrt{2} \\pi d^2 n_N v_{\\text{avg}}}',
    description: 'The average time elapsed between two consecutive collisions of a given molecule.',
    variables: [
      { symbol: '\\tau_{\\text{coll}}', meaning: 'Mean time between collisions', unit: '\\text{s}' },
      { symbol: 'z_{\\text{coll}}', meaning: 'Collision frequency', unit: '\\text{s}^{-1}' },
      { symbol: '\\lambda', meaning: 'Mean free path', unit: '\\text{m}' },
      { symbol: 'v_{\\text{avg}}', meaning: 'Mean speed', unit: '\\text{m/s}' }
    ],
    validity: ['Mean time interval between collision events'],
    whenToUse: 'Deducing characteristic relaxation time for molecular gas transport.',
    examInsight: 'CRITICAL DISTINCTION: \\tau_{\\text{coll}} is the time of FREE FLIGHT between collisions (~10^{-10} s at STP). It is NOT the collision duration itself (the brief ~10^{-13} s moment of contact).',
    relatedIds: ['kt-06-01', 'kt-06-14', 'kt-06-16'],
    dimensions: '\\text{T}',
    isHighYield: true
  },
  {
    id: 'kt-06-16',
    name: 'Average Collision Count over Time Interval',
    module: 'Mean Free Path',
    moduleId: 6,
    category: 'Collision Dynamics',
    type: 'equation',
    latex: 'N_{\\text{coll,avg}} \\approx z_{\\text{coll}} \\Delta t = \\frac{\\Delta t}{\\tau_{\\text{coll}}} = \\frac{v_{\\text{avg}} \\Delta t}{\\lambda}',
    description: 'The expected statistical number of collisions experienced by a single molecule over a duration Δt.',
    variables: [
      { symbol: 'N_{\\text{coll,avg}}', meaning: 'Average collision count', unit: '\\text{dimensionless}' },
      { symbol: 'z_{\\text{coll}}', meaning: 'Collision frequency', unit: '\\text{s}^{-1}' },
      { symbol: '\\Delta t', meaning: 'Time interval', unit: '\\text{s}' }
    ],
    validity: ['Steady average collision frequency over interval \\Delta t \\gg \\tau_{\\text{coll}}'],
    whenToUse: 'Estimating how many collisions occur during a sound wave period or laser pulse.',
    examInsight: 'In just one microsecond (10^{-6} s) at STP, a nitrogen molecule undergoes ~4,660 collisions.',
    relatedIds: ['kt-06-14', 'kt-06-15'],
    dimensions: '1'
  }
];

// Alias for compatibility
export const FORMULA_VAULT_ENTRIES = FORMULA_VAULT_CARDS;

// ── 6 SPECIALIZED HIGH-DENSITY REFERENCE TABLES ─────────────────────────────

export const MOLECULAR_QUANTITIES_TABLE: MolecularQuantityTableItem[] = [
  {
    quantity: 'Avogadro Constant',
    symbol: 'N_A',
    siUnit: '\\text{mol}^{-1}',
    dimensions: '\\text{N}^{-1}',
    definingFormula: '6.02214076 \\times 10^{23} \\text{ mol}^{-1}',
    physicalSignificance: 'Exact number of elementary entities per mole (defining SI constant).'
  },
  {
    quantity: 'Total Number of Molecules',
    symbol: 'N',
    siUnit: '\\text{dimensionless}',
    dimensions: '1',
    definingFormula: 'N = n N_A',
    physicalSignificance: 'Microscopic count of particles in the macroscopic gas sample.'
  },
  {
    quantity: 'Amount of Substance',
    symbol: 'n',
    siUnit: '\\text{mol}',
    dimensions: '\\text{N}',
    definingFormula: 'n = N / N_A = m_{\\text{gas}} / M_{\\text{mol}}',
    physicalSignificance: 'Chemical measure of matter; connects mass to particle populations.'
  },
  {
    quantity: 'Mass of One Molecule',
    symbol: 'm',
    siUnit: '\\text{kg}',
    dimensions: '\\text{M}',
    definingFormula: 'm = M_{\\text{mol}} / N_A',
    physicalSignificance: 'Inertial mass of an individual microscopic gas molecule (~10^{-26} kg).'
  },
  {
    quantity: 'Molar Mass',
    symbol: 'M_{\\text{mol}}',
    siUnit: '\\text{kg/mol}',
    dimensions: '\\text{M N}^{-1}',
    definingFormula: 'M_{\\text{mol}} = N_A m',
    physicalSignificance: 'Mass of one mole of substance. Must convert g/mol to kg/mol in SI formulas!'
  },
  {
    quantity: 'Molecular Number Density',
    symbol: 'n_N',
    siUnit: '\\text{m}^{-3}',
    dimensions: '\\text{L}^{-3}',
    definingFormula: 'n_N = N / V = p / (k_B T)',
    physicalSignificance: 'Spatial concentration of molecules; determines collision rate and mean free path.'
  },
  {
    quantity: 'Gas Mass Density',
    symbol: '\\rho',
    siUnit: '\\text{kg/m}^3',
    dimensions: '\\text{M L}^{-3}',
    definingFormula: '\\rho = m n_N = p M_{\\text{mol}} / (RT)',
    physicalSignificance: 'Macroscopic mass per unit volume; governs fluid buoyancy and pressure.'
  },
  {
    quantity: 'Average Molecular Separation',
    symbol: 'a_{\\text{spacing}}',
    siUnit: '\\text{m}',
    dimensions: '\\text{L}',
    definingFormula: 'a \\sim n_N^{-1/3} = (V/N)^{1/3}',
    physicalSignificance: 'Geometric distance between nearest neighbor molecules (~3.3 nm at STP).'
  },
  {
    quantity: 'Collision Diameter',
    symbol: 'd',
    siUnit: '\\text{m}',
    dimensions: '\\text{L}',
    definingFormula: 'd = 2r',
    physicalSignificance: 'Center-to-center distance at contact during hard-sphere molecular collision (~0.3 nm).'
  }
];

export const GAS_LAWS_TABLE: GasLawTableItem[] = [
  {
    lawName: 'Boyle\'s Law',
    constantCondition: 'T = \\text{const}, \\; n = \\text{const}',
    proportionality: 'p \\propto 1/V',
    mathematicalEquation: 'p_1 V_1 = p_2 V_2 = \\text{constant}',
    graphicalFeature: 'p vs V is a rectangular hyperbola; p vs 1/V is a straight line through (0,0).',
    iiserExamTrap: 'Isotherms at higher temperatures lie further away from the coordinate axes.'
  },
  {
    lawName: 'Charles\'s Law',
    constantCondition: 'p = \\text{const}, \\; n = \\text{const}',
    proportionality: 'V \\propto T',
    mathematicalEquation: 'V_1 / T_1 = V_2 / T_2 = \\text{constant}',
    graphicalFeature: 'V vs T (in K) is a straight line passing through (0,0); intercepts T = -273.15 °C.',
    iiserExamTrap: 'Temperature MUST be in kelvin. Volume does not double when temperature goes from 10 °C to 20 °C!'
  },
  {
    lawName: 'Gay-Lussac\'s Law',
    constantCondition: 'V = \\text{const}, \\; n = \\text{const}',
    proportionality: 'p \\propto T',
    mathematicalEquation: 'p_1 / T_1 = p_2 / T_2 = \\text{constant}',
    graphicalFeature: 'p vs T (in K) is a straight line through the origin (isochore).',
    iiserExamTrap: 'Isochores with smaller volume V have steeper slopes on a p-T plot (slope = nR/V).'
  },
  {
    lawName: 'Avogadro\'s Law',
    constantCondition: 'p = \\text{const}, \\; T = \\text{const}',
    proportionality: 'V \\propto n',
    mathematicalEquation: 'V_1 / n_1 = V_2 / n_2 = \\text{constant}',
    graphicalFeature: 'Linear scaling through origin at constant temperature and pressure.',
    iiserExamTrap: 'Equal volumes of different gases contain equal numbers of molecules, NOT equal masses.'
  },
  {
    lawName: 'Combined Gas Law',
    constantCondition: 'n = \\text{const}',
    proportionality: 'pV / T = \\text{const}',
    mathematicalEquation: '(p_1 V_1) / T_1 = (p_2 V_2) / T_2',
    graphicalFeature: 'General 3D thermodynamic surface p(V, T).',
    iiserExamTrap: 'Only valid if no gas leaks into or out of the container (fixed mass).'
  },
  {
    lawName: 'Ideal-Gas Equation of State',
    constantCondition: 'Universal ideal gas relation',
    proportionality: 'pV = nRT = N k_B T',
    mathematicalEquation: 'p = n_N k_B T = \\rho R T / M_{\\text{mol}}',
    graphicalFeature: 'Surface of equilibrium states relating all 4 state variables.',
    iiserExamTrap: 'Use R = 8.314 J/(mol K) with moles n; use k_B = 1.381 \\times 10^{-23} J/K with molecule count N.'
  }
];

export const MOLECULAR_SPEEDS_TABLE: MolecularSpeedTableItem[] = [
  {
    speedType: 'Most Probable Speed',
    symbol: 'v_{\\text{mp}}',
    formulaMolecular: '\\sqrt{2k_B T / m}',
    formulaMolar: '\\sqrt{2RT / M_{\\text{mol}}}',
    formulaPressureDensity: '\\sqrt{2p / \\rho}',
    ratioToVmp: '1.000 (\\sqrt{2} \\approx 1.414)',
    physicalMeaning: 'Speed corresponding to the peak of the Maxwell distribution; possessed by most molecules.'
  },
  {
    speedType: 'Mean (Average) Speed',
    symbol: 'v_{\\text{avg}}',
    formulaMolecular: '\\sqrt{8k_B T / (\\pi m)}',
    formulaMolar: '\\sqrt{8RT / (\\pi M_{\\text{mol}})}',
    formulaPressureDensity: '\\sqrt{8p / (\\pi \\rho)}',
    ratioToVmp: '1.128 (\\sqrt{8/\\pi} \\approx 1.596)',
    physicalMeaning: 'Arithmetic average speed; determines collision frequency and rate of diffusion.'
  },
  {
    speedType: 'Root-Mean-Square Speed',
    symbol: 'v_{\\text{rms}}',
    formulaMolecular: '\\sqrt{3k_B T / m}',
    formulaMolar: '\\sqrt{3RT / M_{\\text{mol}}}',
    formulaPressureDensity: '\\sqrt{3p / \\rho}',
    ratioToVmp: '1.225 (\\sqrt{3} \\approx 1.732)',
    physicalMeaning: 'Square root of mean square speed; directly governs kinetic pressure and translational energy.'
  }
];

export const EQUIPARTITION_TABLE: EquipartitionTableItem[] = [
  {
    molecularGeometry: 'Monatomic Gas (He, Ne, Ar, Kr, Xe)',
    fTrans: 3,
    fRot: 0,
    fVibModes: 0,
    fTotalQuadratic: 3,
    averageEnergyPerMolecule: '\\frac{3}{2} k_B T',
    molarInternalEnergy: '\\frac{3}{2} R T',
    exampleGases: 'He, Ne, Ar, Kr, Xe, Hg vapor'
  },
  {
    molecularGeometry: 'Diatomic Gas (Rigid, Room Temp)',
    fTrans: 3,
    fRot: 2,
    fVibModes: 0,
    fTotalQuadratic: 5,
    averageEnergyPerMolecule: '\\frac{5}{2} k_B T',
    molarInternalEnergy: '\\frac{5}{2} R T',
    exampleGases: 'N_2, O_2, H_2, CO, NO, HCl at 300 K'
  },
  {
    molecularGeometry: 'Diatomic Gas (High Temp with Vibration)',
    fTrans: 3,
    fRot: 2,
    fVibModes: 1,
    fTotalQuadratic: 7,
    averageEnergyPerMolecule: '\\frac{7}{2} k_B T',
    molarInternalEnergy: '\\frac{7}{2} R T',
    exampleGases: 'N_2, O_2, Cl_2, Br_2 at T > 1500 K'
  },
  {
    molecularGeometry: 'Linear Polyatomic Gas (Rigid)',
    fTrans: 3,
    fRot: 2,
    fVibModes: 0,
    fTotalQuadratic: 5,
    averageEnergyPerMolecule: '\\frac{5}{2} k_B T',
    molarInternalEnergy: '\\frac{5}{2} R T',
    exampleGases: 'CO_2, C_2H_2, BeF_2, N_2O (room temp)'
  },
  {
    molecularGeometry: 'Non-Linear Polyatomic Gas (Rigid)',
    fTrans: 3,
    fRot: 3,
    fVibModes: 0,
    fTotalQuadratic: 6,
    averageEnergyPerMolecule: '3 k_B T',
    molarInternalEnergy: '3 R T',
    exampleGases: 'H_2O, SO_2, NH_3, CH_4, O_3 (room temp)'
  }
];

export const SPECIFIC_HEATS_TABLE: SpecificHeatTableItem[] = [
  {
    gasClassification: 'Monatomic Gas',
    activeDegreesOfFreedom: 'f = 3',
    cvMolar: '\\frac{3}{2} R \\approx 12.47 \\text{ J/(mol K)}',
    cpMolar: '\\frac{5}{2} R \\approx 20.79 \\text{ J/(mol K)}',
    mayersCheck: 'C_P - C_V = R',
    gammaRatio: '\\frac{5}{3} \\approx 1.667',
    temperatureRegime: 'All temperatures up to electronic excitation (~10^4 K)'
  },
  {
    gasClassification: 'Diatomic Gas (Rigid, Ordinary Temp)',
    activeDegreesOfFreedom: 'f = 5',
    cvMolar: '\\frac{5}{2} R \\approx 20.79 \\text{ J/(mol K)}',
    cpMolar: '\\frac{7}{2} R \\approx 29.10 \\text{ J/(mol K)}',
    mayersCheck: 'C_P - C_V = R',
    gammaRatio: '\\frac{7}{5} = 1.400',
    temperatureRegime: 'Room temperatures (~150 K to ~750 K)'
  },
  {
    gasClassification: 'Diatomic Gas with 1 Active Vibration',
    activeDegreesOfFreedom: 'f = 7',
    cvMolar: '\\frac{7}{2} R \\approx 29.10 \\text{ J/(mol K)}',
    cpMolar: '\\frac{9}{2} R \\approx 37.41 \\text{ J/(mol K)}',
    mayersCheck: 'C_P - C_V = R',
    gammaRatio: '\\frac{9}{7} \\approx 1.286',
    temperatureRegime: 'High temperatures (T > ~1500 K)'
  },
  {
    gasClassification: 'Non-Linear Polyatomic (Rigid)',
    activeDegreesOfFreedom: 'f = 6',
    cvMolar: '3 R \\approx 24.94 \\text{ J/(mol K)}',
    cpMolar: '4 R \\approx 33.26 \\text{ J/(mol K)}',
    mayersCheck: 'C_P - C_V = R',
    gammaRatio: '\\frac{4}{3} \\approx 1.333',
    temperatureRegime: 'Room temperatures (vibrations unexcited)'
  },
  {
    gasClassification: 'Linear Polyatomic (Rigid)',
    activeDegreesOfFreedom: 'f = 5',
    cvMolar: '\\frac{5}{2} R \\approx 20.79 \\text{ J/(mol K)}',
    cpMolar: '\\frac{7}{2} R \\approx 29.10 \\text{ J/(mol K)}',
    mayersCheck: 'C_P - C_V = R',
    gammaRatio: '\\frac{7}{5} = 1.400',
    temperatureRegime: 'CO_2 at intermediate room temperatures'
  }
];

export const MEAN_FREE_PATH_TABLE: MeanFreePathTableItem[] = [
  {
    parameter: 'Mean Free Path',
    symbol: '\\lambda',
    formula: '\\frac{k_B T}{\\sqrt{2} \\pi d^2 p} = \\frac{1}{\\sqrt{2} \\pi d^2 n_N}',
    siUnit: '\\text{m}',
    variationConstantT: '\\lambda \\propto 1/p',
    variationConstantP: '\\lambda \\propto T',
    variationConstantV: '\\lambda = \\text{constant}',
    commonMisconception: 'Confusing \\lambda with intermolecular spacing a \\sim n_N^{-1/3}. In dilute gas, \\lambda \\gg a!'
  },
  {
    parameter: 'Collision Cross-Section',
    symbol: '\\sigma_{\\text{coll}}',
    formula: '\\pi d^2 = 4\\pi r^2',
    siUnit: '\\text{m}^2',
    variationConstantT: '\\text{Constant}',
    variationConstantP: '\\text{Constant}',
    variationConstantV: '\\text{Constant}',
    commonMisconception: 'Thinking \\sigma = \\pi r^2. Contact occurs when centers are within d = 2r, so \\sigma = \\pi d^2 = 4\\pi r^2.'
  },
  {
    parameter: 'Collision Frequency per Molecule',
    symbol: 'z_{\\text{coll}}',
    formula: '\\frac{v_{\\text{avg}}}{\\lambda} = \\sqrt{2} \\pi d^2 n_N v_{\\text{avg}}',
    siUnit: '\\text{s}^{-1}',
    variationConstantT: 'z \\propto p',
    variationConstantP: 'z \\propto 1/\\sqrt{T}',
    variationConstantV: 'z \\propto \\sqrt{T}',
    commonMisconception: 'Assuming z is independent of temperature at constant volume. Since v_avg ∝ √T, z increases as √T!'
  },
  {
    parameter: 'Mean Collision Time',
    symbol: '\\tau_{\\text{coll}}',
    formula: '\\frac{1}{z_{\\text{coll}}} = \\frac{\\lambda}{v_{\\text{avg}}}',
    siUnit: '\\text{s}',
    variationConstantT: '\\tau \\propto 1/p',
    variationConstantP: '\\tau \\propto \\sqrt{T}',
    variationConstantV: '\\tau \\propto 1/\\sqrt{T}',
    commonMisconception: 'Confusing free flight time between collisions (~10^{-10} s) with collision duration (~10^{-13} s).'
  }
];

// ── 29 CRITICAL IISER IAT EXAM INSIGHTS & WARNINGS ──────────────────────────

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    title: 'Molecular Mass (m) vs Molar Mass (M_mol) Distinction',
    trap: 'Mixing up microscopic mass m (kg per molecule) and macroscopic molar mass M_mol (kg/mol).',
    correctConcept: 'Mass of one molecule m = M_mol / N_A. For N_2, M_mol = 0.028 kg/mol while m = 4.65 × 10^{-26} kg.',
    formula: 'M_{\\text{mol}} = N_A m',
    highYieldTag: 'Core Units'
  },
  {
    id: 'trap-02',
    title: 'Molar Mass Must Be Converted to kg/mol in SI Formulas',
    trap: 'Using grams per mole (e.g. 28 g/mol) in RMS speed or density formulas with SI constants (R = 8.314 J/(mol K)).',
    correctConcept: 'Always divide g/mol by 1000 to get kg/mol. For N_2: M_mol = 0.028 kg/mol. If you use 28, your speed is wrong by √1000 ≈ 31.6!',
    formula: 'v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M_{\\text{mol}} \\; (\\text{in kg/mol})}}',
    highYieldTag: 'High Frequency'
  },
  {
    id: 'trap-03',
    title: 'Number Density (n_N) is Not Moles (n)',
    trap: 'Treating n_N = N/V (units m^{-3}) as the chemical amount of moles n (units mol).',
    correctConcept: 'n is the chemical amount in moles; n_N is the volumetric particle concentration N/V = p/(k_B T). They differ by N_A.',
    formula: 'n_N = N_A \\left(\\frac{n}{V}\\right) = \\frac{p}{k_B T}',
    highYieldTag: 'Definitions'
  },
  {
    id: 'trap-04',
    title: 'Microscopic Origin of Gas Pressure',
    trap: 'Believing gas pressure comes from static repulsive forces between stationary gas molecules.',
    correctConcept: 'In an ideal gas, intermolecular forces are zero between collisions! Pressure arises purely from dynamic momentum transfer (Δp = 2mv_x) during elastic wall collisions.',
    formula: 'p = \\frac{1}{3} \\rho v_{\\text{rms}}^2 = \\frac{1}{3} n_N m v_{\\text{rms}}^2',
    highYieldTag: 'Kinetic Theory'
  },
  {
    id: 'trap-05',
    title: 'Average Molecular Velocity vs Average Molecular Speed',
    trap: 'Claiming that average speed is zero because molecules move randomly in all directions.',
    correctConcept: 'The average VELOCITY vector is zero (⟨v⃗⟩ = 0) due to isotropy. The average SPEED is a strictly positive scalar (v_avg = √(8k_B T / πm) > 0)!',
    formula: '\\langle \\vec{v} \\rangle = \\vec{0}, \\quad v_{\\text{avg}} = \\sqrt{\\frac{8 k_B T}{\\pi m}} > 0',
    highYieldTag: 'Vector vs Scalar'
  },
  {
    id: 'trap-06',
    title: 'RMS Speed vs Average Speed Hierarchy',
    trap: 'Assuming RMS speed equals mean speed or that mean speed is greater than RMS speed.',
    correctConcept: 'Because the speed distribution has spread (variance > 0), RMS speed is ALWAYS greater than average speed: v_mp < v_avg < v_rms.',
    formula: 'v_{\\text{mp}} : v_{\\text{avg}} : v_{\\text{rms}} = \\sqrt{2} : \\sqrt{\\frac{8}{\\pi}} : \\sqrt{3} \\approx 1 : 1.128 : 1.225',
    highYieldTag: 'Master Ratio'
  },
  {
    id: 'trap-07',
    title: 'Most Probable Speed is at the Distribution Peak',
    trap: 'Thinking RMS speed corresponds to the peak of the Maxwell-Boltzmann distribution curve.',
    correctConcept: 'The peak corresponds to the MOST PROBABLE speed v_mp = √(2RT/M). The mean speed and RMS speed lie to the right of the peak.',
    formula: 'v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M_{\\text{mol}}}}',
    highYieldTag: 'Graph Interpretation'
  },
  {
    id: 'trap-08',
    title: 'Temperature Scaling of RMS Speed (Square Root Dependence)',
    trap: 'Assuming doubling temperature doubles the molecular speed.',
    correctConcept: 'Molecular speeds scale with the SQUARE ROOT of absolute temperature: v ∝ √T. To double RMS speed, absolute temperature must be quadrupled (T_2 = 4 T_1).',
    formula: '\\frac{v_2}{v_1} = \\sqrt{\\frac{T_2}{T_1}} \\; (\\text{with } T \\text{ in kelvin})',
    highYieldTag: 'High Yield'
  },
  {
    id: 'trap-09',
    title: 'Molecular Kinetic Energy Depends Solely on Absolute Temperature',
    trap: 'Thinking heavier molecules have more kinetic energy than light molecules at the same temperature.',
    correctConcept: 'Average translational kinetic energy per molecule depends ONLY on T: K_trans = (3/2)k_B T. At 300 K, a heavy UF_6 molecule has the exact same average translational KE as a light H_2 molecule!',
    formula: '\\overline{K}_{\\text{trans}} = \\frac{3}{2} k_B T \\; (\\text{identical for ALL ideal gases at same } T)',
    highYieldTag: 'Core Principle'
  },
  {
    id: 'trap-10',
    title: 'Equal Kinetic Energy Does NOT Mean Equal Speeds',
    trap: 'Concluding that since all gases have equal average kinetic energy at temperature T, their speeds are also equal.',
    correctConcept: 'Since K = (1/2)m v^2, equal kinetic energy means lighter molecules move much faster: v_rms ∝ 1/√m. H_2 molecules move 4 times faster than O_2 molecules at 300 K.',
    formula: '\\frac{v_1}{v_2} = \\sqrt{\\frac{M_2}{M_1}}',
    highYieldTag: 'Comparison'
  },
  {
    id: 'trap-11',
    title: 'Kelvin Conversion in Gas Temperature Formulas',
    trap: 'Plugging Celsius temperatures into v_rms = √(3RT/M) or pV = nRT.',
    correctConcept: 'Thermodynamic equations rely on absolute temperature. Always convert: T (K) = θ (°C) + 273.15.',
    formula: 'T = \\theta_C + 273.15 \\text{ K}',
    highYieldTag: 'Calculation Hygiene'
  },
  {
    id: 'trap-12',
    title: 'Equipartition Applies Only to Quadratic Terms',
    trap: 'Assuming every physical coordinate contributes (1/2)k_B T to internal energy.',
    correctConcept: 'The classical equipartition theorem applies strictly to QUADRATIC terms in the Hamiltonian (e.g. (1/2)mv^2, (1/2)Iω^2, (1/2)kx^2). Linear or non-harmonic terms do not give (1/2)k_B T.',
    formula: '\\overline{\\epsilon}_{\\text{quadratic}} = \\frac{1}{2} k_B T',
    highYieldTag: 'Equipartition'
  },
  {
    id: 'trap-13',
    title: 'Vibrational Modes Count as TWO Quadratic Terms',
    trap: 'Counting one vibrational mode as 1 degree of freedom contributing (1/2)k_B T.',
    correctConcept: 'Each harmonic vibrational mode has BOTH kinetic energy ((1/2)μv^2) and potential energy ((1/2)kx^2). Hence, ONE vibrational mode contributes TWO quadratic terms: 2 × (1/2)k_B T = k_B T, increasing f by 2!',
    formula: '\\overline{E}_{\\text{vib}} = \\frac{1}{2} k_B T_{\\text{kinetic}} + \\frac{1}{2} k_B T_{\\text{potential}} = k_B T',
    highYieldTag: 'High Yield'
  },
  {
    id: 'trap-14',
    title: 'Quantum Freeze-Out of Vibrational and Rotational Modes',
    trap: 'Assuming classical equipartition holds down to absolute zero.',
    correctConcept: 'Quantum mechanics discretizes energy levels. At low temperatures (k_B T ≪ ΔE), modes cannot be excited and freeze out. For H_2, rotation freezes below 100 K (f = 3), and vibration freezes below ~1500 K (f = 5).',
    formula: 'k_B T \\ll \\Delta E \\implies \\text{Mode frozen out}',
    highYieldTag: 'Quantum Link'
  },
  {
    id: 'trap-15',
    title: 'Total Translational Energy vs Total Internal Energy',
    trap: 'Equating total internal energy U with (3/2)nRT for diatomic and polyatomic gases.',
    correctConcept: 'Translational kinetic energy is ALWAYS (3/2)nRT for any gas. But total internal energy U includes rotational and vibrational energies: U = (f/2)nRT = (5/2)nRT for rigid diatomic gases!',
    formula: 'K_{\\text{trans}} = \\frac{3}{2} n R T, \\quad U_{\\text{diatomic}} = \\frac{5}{2} n R T',
    highYieldTag: 'Energy Partition'
  },
  {
    id: 'trap-16',
    title: 'Gas Pressure Relates Only to Translational Kinetic Energy',
    trap: 'Thinking rotational or vibrational kinetic energy contributes directly to gas pressure.',
    correctConcept: 'Wall collisions transfer normal linear momentum. Hence pV = (2/3) K_trans holds for all ideal gases regardless of rotational or vibrational degrees of freedom!',
    formula: 'pV = \\frac{2}{3} K_{\\text{trans,total}} \\; (\\text{universal for ALL ideal gases})',
    highYieldTag: 'Pressure Theory'
  },
  {
    id: 'trap-17',
    title: 'Mayer\'s Relation is Strictly for Ideal Gases',
    trap: 'Applying C_P - C_V = R to liquids, solids, or high-pressure real gases.',
    correctConcept: 'Mayer\'s relation C_P - C_V = R requires that internal energy depends only on temperature ((∂U/∂V)_T = 0) and pV = nRT. For liquids and solids, C_p ≈ C_v because thermal expansion is negligible.',
    formula: 'C_{P,m} - C_{V,m} = R \\; (\\text{Ideal Gases Only})',
    highYieldTag: 'Thermodynamics'
  },
  {
    id: 'trap-18',
    title: 'Molar vs Mass-Specific Mayer\'s Relation',
    trap: 'Writing c_p - c_v = R for specific heats in J/(kg K).',
    correctConcept: 'For mass-specific heat capacities (per kilogram), you must divide R by molar mass: c_p - c_v = R / M_mol = R_specific.',
    formula: 'c_p - c_v = \\frac{R}{M_{\\text{mol}}}',
    highYieldTag: 'Specific Heats'
  },
  {
    id: 'trap-19',
    title: 'Adiabatic Index γ Must Always Exceed 1',
    trap: 'Calculating or accepting γ values < 1 or < 1.33 for physical 3D gases.',
    correctConcept: 'Since f ≥ 3 in 3D space, γ = 1 + 2/f ranges strictly from 5/3 (≈ 1.67 for monatomic) down towards 1 for complex molecules. γ is strictly greater than 1.',
    formula: '\\gamma = \\frac{C_P}{C_V} = 1 + \\frac{2}{f} > 1',
    highYieldTag: 'Gamma Limits'
  },
  {
    id: 'trap-20',
    title: 'Mixture Gamma is NOT a Simple Weighted Average of Component Gammas',
    trap: 'Calculating γ_mix as (n_1 γ_1 + n_2 γ_2) / (n_1 + n_2).',
    correctConcept: 'You must compute C_{V,mix} and C_{P,mix} separately, and then take their ratio: γ_mix = C_{P,mix} / C_{V,mix} = (n_1 C_{P,1} + n_2 C_{P,2}) / (n_1 C_{V,1} + n_2 C_{V,2}).',
    formula: '\\gamma_{\\text{mix}} = \\frac{n_1 C_{P,1} + n_2 C_{P,2}}{n_1 C_{V,1} + n_2 C_{V,2}} \\ne \\frac{n_1 \\gamma_1 + n_2 \\gamma_2}{n_1 + n_2}',
    highYieldTag: 'Gas Mixtures'
  },
  {
    id: 'trap-21',
    title: 'Linear vs Non-Linear Polyatomic Degrees of Freedom',
    trap: 'Assuming all triatomic gases have f = 6.',
    correctConcept: 'Linear triatomic molecules like CO_2 have only 2 rotational degrees of freedom (f = 5 at room temp, γ = 1.4). Bent triatomic molecules like H_2O and SO_2 have 3 rotational degrees (f = 6, γ = 1.33).',
    formula: 'f_{\\text{linear}} = 5, \\quad f_{\\text{non-linear}} = 6',
    highYieldTag: 'Geometry'
  },
  {
    id: 'trap-22',
    title: 'Collision Diameter (d) vs Molecular Radius (r)',
    trap: 'Substituting molecular radius r in place of collision diameter d in mean free path formulas.',
    correctConcept: 'Molecules collide when centers come within d = 2r. In collision cross-section, σ = π d^2 = 4π r^2. If using radius, a factor of 4 appears in the denominator!',
    formula: '\\sigma_{\\text{coll}} = \\pi d^2 = 4 \\pi r^2',
    highYieldTag: 'Mean Free Path'
  },
  {
    id: 'trap-23',
    title: 'The Origin of the √2 Factor in Mean Free Path',
    trap: 'Forgetting the √2 in λ = 1 / (√2 π d^2 n_N) or not knowing where it comes from.',
    correctConcept: 'The √2 factor arises because ALL target molecules are moving thermally. The average relative velocity between colliding molecules is v_rel = √2 v_avg, increasing the swept collision volume by √2.',
    formula: '\\lambda = \\frac{1}{\\sqrt{2} \\pi d^2 n_N}',
    highYieldTag: 'Derivation Insight'
  },
  {
    id: 'trap-24',
    title: 'Mean Free Path vs Average Intermolecular Spacing',
    trap: 'Confusing mean free path λ with typical molecular spacing a ~ n_N^{-1/3}.',
    correctConcept: 'Molecular spacing is the geometric distance to nearest neighbors (~3.3 nm at STP). Mean free path is how far a molecule travels BEFORE hitting another (~100 nm at STP). In dilute gas, λ is ~30 times larger than spacing!',
    formula: '\\lambda \\approx 100 \\text{ nm} \\gg a_{\\text{spacing}} \\approx 3.3 \\text{ nm} \\gg d \\approx 0.3 \\text{ nm}',
    highYieldTag: 'Spatial Scales'
  },
  {
    id: 'trap-25',
    title: 'Mean Free Path at Constant Volume is INDEPENDENT of Temperature',
    trap: 'Claiming that heating a gas in a sealed rigid container increases its mean free path because λ ∝ T.',
    correctConcept: 'In a sealed rigid container, V is constant, so number density n_N = N/V is constant. Hence λ = 1 / (√2 π d^2 n_N) remains strictly CONSTANT, independent of temperature!',
    formula: '\\lambda = \\text{constant} \\quad (\\text{at constant } V)',
    highYieldTag: 'Most Frequent Trap'
  },
  {
    id: 'trap-26',
    title: 'Collision Frequency (z_coll) Scales with Pressure and Temperature',
    trap: 'Assuming collision frequency is proportional to temperature.',
    correctConcept: 'At constant volume: z_coll = v_avg / λ. Since λ is constant and v_avg ∝ √T, z_coll ∝ √T (NOT T). At constant pressure: z_coll ∝ 1/√T.',
    formula: 'z_{\\text{coll}} \\propto \\sqrt{T} \\; (\\text{at constant } V), \\quad z_{\\text{coll}} \\propto \\frac{1}{\\sqrt{T}} \\; (\\text{at constant } p)',
    highYieldTag: 'Collision Rates'
  },
  {
    id: 'trap-27',
    title: 'Collision Frequency vs Mean Collision Time',
    trap: 'Confusing the collision rate z_coll (s^{-1}) with the time interval between collisions τ_coll (s).',
    correctConcept: 'They are exact mathematical reciprocals: τ_coll = 1 / z_coll = λ / v_avg. At STP, z_coll ≈ 4.7 × 10^9 s^{-1} while τ_coll ≈ 2.1 × 10^{-10} s.',
    formula: '\\tau_{\\text{coll}} = \\frac{1}{z_{\\text{coll}}}',
    highYieldTag: 'Reciprocals'
  },
  {
    id: 'trap-28',
    title: 'Mean Free Path is Independent of Molecular Mass at Fixed n_N and d',
    trap: 'Believing that heavier gas molecules have shorter mean free paths at the same number density and diameter.',
    correctConcept: 'In the hard-sphere formula λ = 1 / (√2 π d^2 n_N), molecular mass m does NOT appear! If He and Ar had identical collision diameters and number density, their mean free paths would be identical.',
    formula: '\\lambda \\text{ is independent of } m \\; (\\text{at fixed } n_N, d)',
    highYieldTag: 'Mass Independence'
  },
  {
    id: 'trap-29',
    title: 'Limits of the Dilute Hard-Sphere Model',
    trap: 'Treating the kinetic theory formulas as universally exact for dense fluids and liquids.',
    correctConcept: 'The kinetic theory formulas assume point particles and brief binary collisions. When density is very high or temperature is near condensation, molecular size and van der Waals attractions invalidate the simple √2 formula.',
    formula: 'n_N d^3 \\ll 1 \\; (\\text{Dilute Gas Condition Required})',
    highYieldTag: 'Model Limits'
  }
];

// ── 21 SCIENTIFIC NUMERICAL VALIDATION BENCHMARK TEST CASES ─────────────────

export const VERIFIED_TEST_CASES: TestCase[] = [
  {
    id: 'test-a',
    name: 'Test A: Number of Molecules from Chemical Amount',
    category: 'Mole Concept',
    inputs: {
      'Moles of gas (n)': '2.0 mol',
      'Avogadro Constant (N_A)': '6.02214076 × 10^23 mol^-1'
    },
    expectedFormula: 'N = n N_A',
    expectedResult: 'N = 1.204428 × 10^24 molecules',
    scientificCheck: 'Exact multiplication: 2.0 × 6.02214076 × 10^23 = 1.204428152 × 10^24 molecules.'
  },
  {
    id: 'test-b',
    name: 'Test B: Single Molecular Mass for Nitrogen Gas',
    category: 'Molecular Nature',
    inputs: {
      'Molar Mass (M_mol)': '0.028 kg/mol (N_2)',
      'Avogadro Constant (N_A)': '6.02214076 × 10^23 mol^-1'
    },
    expectedFormula: 'm = M_{\\text{mol}} / N_A',
    expectedResult: 'm = 4.6495 × 10^-26 kg',
    scientificCheck: '0.028 / (6.02214076 × 10^23) = 4.64951 × 10^-26 kg (matches ~4.65 × 10^-26 kg benchmark).'
  },
  {
    id: 'test-c',
    name: 'Test C: Ideal-Gas Pressure from State Equation',
    category: 'Behaviour of Gases',
    inputs: {
      'Amount of gas (n)': '1.0 mol',
      'Absolute Temperature (T)': '300.0 K',
      'Volume (V)': '0.025 m^3 (25.0 L)',
      'Molar Gas Constant (R)': '8.314462618 J/(mol K)'
    },
    expectedFormula: 'p = n R T / V',
    expectedResult: 'p = 99773.55 Pa ≈ 0.9977 bar',
    scientificCheck: '(1.0 × 8.314462618 × 300) / 0.025 = 99773.551 Pa.'
  },
  {
    id: 'test-d',
    name: 'Test D: Gas Pressure from Mass Density and RMS Speed',
    category: 'Kinetic Pressure',
    inputs: {
      'Gas density (ρ)': '1.20 kg/m^3',
      'RMS speed (v_rms)': '500.0 m/s'
    },
    expectedFormula: 'p = \\frac{1}{3} \\rho v_{\\text{rms}}^2',
    expectedResult: 'p = 100000.0 Pa (100.0 kPa)',
    scientificCheck: '(1/3) × 1.20 × (500)^2 = 0.40 × 250000 = 100,000 Pa.'
  },
  {
    id: 'test-e',
    name: 'Test E: Average Translational Kinetic Energy per Molecule',
    category: 'Kinetic Energy',
    inputs: {
      'Absolute Temperature (T)': '300.0 K',
      'Boltzmann Constant (k_B)': '1.380649 × 10^-23 J/K'
    },
    expectedFormula: '\\overline{K}_{\\text{trans}} = \\frac{3}{2} k_B T',
    expectedResult: 'K_trans = 6.21292 × 10^-21 J',
    scientificCheck: '1.5 × (1.380649 × 10^-23) × 300 = 6.2129205 × 10^-21 J.'
  },
  {
    id: 'test-f',
    name: 'Test F: Characteristic Speeds for Nitrogen at 300 K',
    category: 'Molecular Speeds',
    inputs: {
      'Temperature (T)': '300.0 K',
      'Molar Mass (M_mol)': '0.028 kg/mol (N_2)',
      'Gas Constant (R)': '8.314462618 J/(mol K)'
    },
    expectedFormula: 'v_{\\text{mp}} = \\sqrt{2RT/M}, \\; v_{\\text{avg}} = \\sqrt{8RT/(\\pi M)}, \\; v_{\\text{rms}} = \\sqrt{3RT/M}',
    expectedResult: 'v_mp = 422.10 m/s, v_avg = 476.29 m/s, v_rms = 516.96 m/s',
    scientificCheck: 'v_mp = √(2×8.31446×300/0.028) = 422.10 m/s; v_avg = √(8×8.31446×300/(π×0.028)) = 476.29 m/s; v_rms = √(3×8.31446×300/0.028) = 516.96 m/s. Verifies v_mp < v_avg < v_rms.'
  },
  {
    id: 'test-g',
    name: 'Test G: Temperature Quadrupling and RMS Speed Doubling',
    category: 'Molecular Speeds',
    inputs: {
      'Initial Temperature (T_1)': '300.0 K',
      'Final Temperature (T_2)': '1200.0 K (4 × T_1)'
    },
    expectedFormula: 'v_{\\text{rms},2} / v_{\\text{rms},1} = \\sqrt{T_2 / T_1}',
    expectedResult: 'v_rms,2 = 2.0 × v_rms,1 (speed doubles)',
    scientificCheck: '√(1200 / 300) = √4 = 2.000.'
  },
  {
    id: 'test-h',
    name: 'Test H: Equal Kinetic Energy with Different Masses at Same Temperature',
    category: 'Equipartition',
    inputs: {
      'Gas 1': 'Hydrogen H_2 (M = 0.002 kg/mol) at 300 K',
      'Gas 2': 'Oxygen O_2 (M = 0.032 kg/mol) at 300 K'
    },
    expectedFormula: '\\overline{K} = \\frac{3}{2} k_B T, \\qquad v_1 / v_2 = \\sqrt{M_2 / M_1}',
    expectedResult: 'KE_1 = KE_2 = 6.213 × 10^-21 J; v_rms(H_2)/v_rms(O_2) = 4.0',
    scientificCheck: 'Both have identical average translational KE; speed ratio = √(0.032 / 0.002) = √16 = 4.0.'
  },
  {
    id: 'test-i',
    name: 'Test I: Monatomic Gas Internal Energy Increase',
    category: 'Equipartition',
    inputs: {
      'Degrees of freedom (f)': '3 (Monatomic)',
      'Moles of gas (n)': '2.0 mol',
      'Temperature rise (ΔT)': '100.0 K',
      'Gas Constant (R)': '8.314462618 J/(mol K)'
    },
    expectedFormula: '\\Delta U = \\frac{f}{2} n R \\Delta T',
    expectedResult: 'ΔU = 2494.34 J',
    scientificCheck: '1.5 × 2.0 × 8.314462618 × 100 = 2494.3388 J.'
  },
  {
    id: 'test-j',
    name: 'Test J: Monatomic Gas Heat Capacities and Gamma Verification',
    category: 'Specific Heat',
    inputs: {
      'Degrees of freedom (f)': '3 (Monatomic)'
    },
    expectedFormula: 'C_{V,m} = \\frac{3}{2}R, \\; C_{P,m} = \\frac{5}{2}R, \\; \\gamma = \\frac{5}{3}, \\; C_P - C_V = R',
    expectedResult: 'Cv,m = 1.5R ≈ 12.47 J/(mol K), Cp,m = 2.5R ≈ 20.79 J/(mol K), γ = 1.667',
    scientificCheck: 'Cp - Cv = 2.5R - 1.5R = 1.0R = 8.314 J/(mol K); γ = 2.5/1.5 = 5/3.'
  },
  {
    id: 'test-k',
    name: 'Test K: Diatomic Rigid Gas Heat Capacities at Room Temperature',
    category: 'Specific Heat',
    inputs: {
      'Active quadratic terms (f)': '5 (3 trans + 2 rot)'
    },
    expectedFormula: 'C_{V,m} = \\frac{5}{2}R, \\; C_{P,m} = \\frac{7}{2}R, \\; \\gamma = \\frac{7}{5} = 1.40',
    expectedResult: 'Cv,m = 2.5R ≈ 20.79 J/(mol K), Cp,m = 3.5R ≈ 29.10 J/(mol K), γ = 1.40',
    scientificCheck: 'Cp - Cv = 3.5R - 2.5R = 1.0R; γ = 3.5 / 2.5 = 1.400.'
  },
  {
    id: 'test-l',
    name: 'Test L: Diatomic Gas with Active Vibrational Mode at High Temperature',
    category: 'Specific Heat',
    inputs: {
      'Active quadratic terms (f)': '7 (3 trans + 2 rot + 2 vib)'
    },
    expectedFormula: 'C_{V,m} = \\frac{7}{2}R, \\; C_{P,m} = \\frac{9}{2}R, \\; \\gamma = \\frac{9}{7} \\approx 1.286',
    expectedResult: 'Cv,m = 3.5R ≈ 29.10 J/(mol K), Cp,m = 4.5R ≈ 37.41 J/(mol K), γ = 1.286',
    scientificCheck: 'Cp - Cv = 4.5R - 3.5R = R; γ = 4.5 / 3.5 = 9/7 ≈ 1.2857.'
  },
  {
    id: 'test-m',
    name: 'Test M: Non-Linear Rigid Polyatomic Gas (f = 6)',
    category: 'Specific Heat',
    inputs: {
      'Active degrees of freedom (f)': '6 (3 trans + 3 rot)'
    },
    expectedFormula: 'C_{V,m} = 3R, \\; C_{P,m} = 4R, \\; \\gamma = \\frac{4}{3} \\approx 1.333',
    expectedResult: 'Cv,m = 3R ≈ 24.94 J/(mol K), Cp,m = 4R ≈ 33.26 J/(mol K), γ = 1.333',
    scientificCheck: 'Cp - Cv = 4R - 3R = R; γ = 4/3 = 1.333.'
  },
  {
    id: 'test-n',
    name: 'Test N: Mean Free Path Calculation at Atmospheric Pressure',
    category: 'Mean Free Path',
    inputs: {
      'Temperature (T)': '300.0 K',
      'Pressure (p)': '101325.0 Pa (1 atm)',
      'Collision diameter (d)': '3.0 × 10^-10 m (0.30 nm)',
      'Boltzmann Constant (k_B)': '1.380649 × 10^-23 J/K'
    },
    expectedFormula: '\\lambda = \\frac{k_B T}{\\sqrt{2} \\pi d^2 p}',
    expectedResult: 'λ = 1.0223 × 10^-7 m ≈ 102.23 nm',
    scientificCheck: '(1.380649 × 10^-23 × 300) / (1.41421356 × 3.14159265 × 9.0 × 10^-20 × 101325) = 4.141947 × 10^-21 / 4.05149 × 10^-14 = 1.02232 × 10^-7 m.'
  },
  {
    id: 'test-o',
    name: 'Test O: Number Density at Atmospheric Pressure',
    category: 'Density Metrics',
    inputs: {
      'Pressure (p)': '101325.0 Pa',
      'Temperature (T)': '300.0 K',
      'Boltzmann Constant (k_B)': '1.380649 × 10^-23 J/K'
    },
    expectedFormula: 'n_N = p / (k_B T)',
    expectedResult: 'n_N = 2.4463 × 10^25 m^-3',
    scientificCheck: '101325 / (1.380649 × 10^-23 × 300) = 101325 / 4.141947 × 10^-21 = 2.446313 × 10^25 m^-3.'
  },
  {
    id: 'test-p',
    name: 'Test P: Pressure Halving and Mean Free Path Doubling',
    category: 'Mean Free Path Scaling',
    inputs: {
      'Initial Pressure (p_1)': '100.0 kPa',
      'Final Pressure (p_2)': '50.0 kPa (halved)',
      'Temperature (T)': 'Constant 300 K'
    },
    expectedFormula: '\\lambda_2 / \\lambda_1 = p_1 / p_2',
    expectedResult: 'λ_2 = 2.0 × λ_1 (mean free path doubles)',
    scientificCheck: '100.0 / 50.0 = 2.000.'
  },
  {
    id: 'test-q',
    name: 'Test Q: Isobaric Temperature Doubling and Mean Free Path Doubling',
    category: 'Mean Free Path Scaling',
    inputs: {
      'Initial Temperature (T_1)': '300.0 K',
      'Final Temperature (T_2)': '600.0 K (doubled)',
      'Pressure (p)': 'Constant 1.0 atm'
    },
    expectedFormula: '\\lambda_2 / \\lambda_1 = T_2 / T_1',
    expectedResult: 'λ_2 = 2.0 × λ_1 (mean free path doubles)',
    scientificCheck: '600.0 / 300.0 = 2.000.'
  },
  {
    id: 'test-r',
    name: 'Test R: Diameter Doubling and Mean Free Path Quadrupling Reduction',
    category: 'Mean Free Path Scaling',
    inputs: {
      'Initial Diameter (d_1)': 'd',
      'Final Diameter (d_2)': '2d',
      'Number density (n_N)': 'Constant'
    },
    expectedFormula: '\\lambda_2 / \\lambda_1 = (d_1 / d_2)^2',
    expectedResult: 'λ_2 = 0.25 × λ_1 (one-fourth of initial value)',
    scientificCheck: '(1 / 2)^2 = 1/4 = 0.250.'
  },
  {
    id: 'test-s',
    name: 'Test S: Molecular Collision Frequency for Nitrogen',
    category: 'Collision Dynamics',
    inputs: {
      'Mean speed (v_avg)': '476.29 m/s (from Test F)',
      'Mean free path (λ)': '1.0223 × 10^-7 m (from Test N)'
    },
    expectedFormula: 'z_{\\text{coll}} = v_{\\text{avg}} / \\lambda',
    expectedResult: 'z_coll ≈ 4.659 × 10^9 s^-1 (4.66 GHz)',
    scientificCheck: '476.29 / (1.02232 × 10^-7) = 4.6589 × 10^9 s^-1.'
  },
  {
    id: 'test-t',
    name: 'Test T: Mean Collision Time between Successive Collisions',
    category: 'Collision Dynamics',
    inputs: {
      'Collision frequency (z_coll)': '4.6589 × 10^9 s^-1 (from Test S)'
    },
    expectedFormula: '\\tau_{\\text{coll}} = 1 / z_{\\text{coll}} = \\lambda / v_{\\text{avg}}',
    expectedResult: 'τ_coll ≈ 2.146 × 10^-10 s (0.215 ns)',
    scientificCheck: '1 / (4.6589 × 10^9) = 2.1464 × 10^-10 s.'
  },
  {
    id: 'test-u',
    name: 'Test U: Boundary & Invalid Input Rejection Verification',
    category: 'Input Validation',
    inputs: {
      'Negative or Zero Kelvin': 'T <= 0 K rejected (requires T > 0 K)',
      'Negative Pressure or Volume': 'p <= 0 Pa, V <= 0 m^3 rejected',
      'Zero or Negative Molar Mass': 'M_mol <= 0 kg/mol rejected',
      'Zero or Negative Diameter': 'd <= 0 m rejected (requires d > 0)'
    },
    expectedFormula: 'Defensive validation logic prevents division by zero, negative square roots, and NaN outputs',
    expectedResult: 'Graceful fallback to physical boundaries; NaN and Infinity strictly prevented in UI',
    scientificCheck: 'Validated that all calculation handlers enforce positive definite inputs.'
  }
];
