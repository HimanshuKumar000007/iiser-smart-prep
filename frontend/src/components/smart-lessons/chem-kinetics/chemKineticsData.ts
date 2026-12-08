export interface ChemCh12ConceptMeta {
  id: string;
  moduleNumber: number;
  part: 'Part A' | 'Part B' | 'Part C';
  partTitle: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  labTitle: string;
  readTime: string;
}

export const CHEM_CH12_MODULES: ChemCh12ConceptMeta[] = [
  {
    id: 'kin_reaction_rates',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Reaction Rates & Differential Rate Laws',
    title: 'Rate of a Chemical Reaction — Average, Instantaneous & Stoichiometry',
    shortTitle: 'Reaction Rates',
    subtitle: 'Concentration–time slopes, disappearance vs appearance rates, stoichiometric normalisation, and why instantaneous rate approaches a tangent.',
    labTitle: 'Rate–Stoichiometry & Tangent Slope Explorer',
    readTime: '12 min',
  },
  {
    id: 'kin_rate_factors',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Reaction Rates & Differential Rate Laws',
    title: 'Factors Influencing Reaction Rate',
    shortTitle: 'Rate Factors',
    subtitle: 'Reactant physical state & surface area, concentration, gas pressure, temperature, photochemical radiation, and positive/negative catalysts.',
    labTitle: 'Rate Sensitivity Simulator',
    readTime: '11 min',
  },
  {
    id: 'kin_rate_law_order',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Reaction Rates & Differential Rate Laws',
    title: 'Rate Law, Rate Constant Units, Order vs Molecularity',
    shortTitle: 'Rate Law & Order',
    subtitle: 'Empirical differential rate expressions, SI/concentration units of k, rate-determining steps in complex mechanisms, and fractional/zero orders.',
    labTitle: 'Initial-Rates Method & Order Solver',
    readTime: '15 min',
  },
  {
    id: 'kin_zero_order',
    moduleNumber: 4,
    part: 'Part B',
    partTitle: 'Integrated Rate Equations & Half-Life',
    title: 'Zero-Order Reactions & Constant-Rate Kinetics',
    shortTitle: 'Zero-Order',
    subtitle: 'Integrated law [R] = [R]₀ − kt, linear half-life t₁/₂ = [R]₀/(2k), finite completion time t₁₀₀%, and heterogeneous surface saturation.',
    labTitle: 'Zero-Order Concentration–Time Lab',
    readTime: '13 min',
  },
  {
    id: 'kin_first_order',
    moduleNumber: 5,
    part: 'Part B',
    partTitle: 'Integrated Rate Equations & Half-Life',
    title: 'First-Order Kinetics, Half-Life & Gas-Phase Pressure Form',
    shortTitle: 'First-Order',
    subtitle: 'Exponential decay [R] = [R]₀e⁻ᵏᵗ, concentration-independent t₁/₂ = ln 2/k, t₉₉.₉% ≈ 10 t₁/₂, and total-pressure gas monitoring.',
    labTitle: 'First-Order ln[R] & Gas-Pressure Studio',
    readTime: '16 min',
  },
  {
    id: 'kin_second_nth_pseudo',
    moduleNumber: 6,
    part: 'Part B',
    partTitle: 'Integrated Rate Equations & Half-Life',
    title: 'Second-Order, General n-th Order & Pseudo-First-Order Kinetics',
    shortTitle: 'nth & Pseudo-1st',
    subtitle: '1/[R] − 1/[R]₀ = kt, universal half-life scaling t₁/₂ ∝ [R]₀^(1−n), Ostwald isolation, and pseudo-first-order ester/sugar hydrolysis.',
    labTitle: 'Reaction Order Identifier & Half-Life Ratio Explorer',
    readTime: '15 min',
  },
  {
    id: 'kin_boltzmann_temp',
    moduleNumber: 7,
    part: 'Part C',
    partTitle: 'Temperature Dependence, Arrhenius & Collision Theory',
    title: 'Temperature Dependence & Maxwell–Boltzmann Energy Distribution',
    shortTitle: 'Boltzmann Shift',
    subtitle: 'Why a 10 K rise doubles/triples rate even though average speed rises <2%: exponential growth in molecules exceeding activation energy E_a.',
    labTitle: 'Maxwell–Boltzmann Threshold Visualizer',
    readTime: '13 min',
  },
  {
    id: 'kin_arrhenius',
    moduleNumber: 8,
    part: 'Part C',
    partTitle: 'Temperature Dependence, Arrhenius & Collision Theory',
    title: 'Arrhenius Equation, Activation Energy & Enthalpy Link',
    shortTitle: 'Arrhenius Law',
    subtitle: 'k = A exp(−E_a/RT), linear ln k vs 1/T regression, two-temperature solver, pre-exponential factor A, and Δ_r H = E_a,f − E_a,b.',
    labTitle: 'Arrhenius Plot & Activation Energy Calculator',
    readTime: '15 min',
  },
  {
    id: 'kin_catalysis',
    moduleNumber: 9,
    part: 'Part C',
    partTitle: 'Temperature Dependence, Arrhenius & Collision Theory',
    title: 'Catalysis, Activated Complex & Equilibrium Preservation',
    shortTitle: 'Catalysis',
    subtitle: 'Alternative low-barrier reaction coordinates, transition state lowering ΔE_a, why K = k_f/k_b stays invariant, and heterogeneous catalysis.',
    labTitle: 'Catalysed vs Uncatalysed Reaction Coordinate Studio',
    readTime: '13 min',
  },
  {
    id: 'kin_collision_theory',
    moduleNumber: 10,
    part: 'Part C',
    partTitle: 'Temperature Dependence, Arrhenius & Collision Theory',
    title: 'Collision Theory, Steric Orientation Factor P & Kinetic Control',
    shortTitle: 'Collision Theory',
    subtitle: 'Hard-sphere collision frequency Z_AB, effective collision rate k = P Z_AB e^(−E_a/RT), steric geometry criteria, and kinetic vs thermodynamic control.',
    labTitle: 'Molecular Collision Geometry & Threshold Simulator',
    readTime: '14 min',
  },
];
