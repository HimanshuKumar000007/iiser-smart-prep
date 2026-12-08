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

export interface ElectricChargeTableItem {
  particle: string;
  symbol: string;
  chargeE: string;
  chargeCoulomb: string;
  restMassKg: string;
  specificCharge: string;
  spin: string;
  significance: string;
}

export interface ConductorsInsulatorsTableItem {
  materialType: string;
  chargeCarriers: string;
  carrierDensity: string;
  bandGap: string;
  interiorEquilibriumField: string;
  surfaceBehavior: string;
  temperatureEffect: string;
}

export interface BasicPropertiesTableItem {
  property: string;
  mathematicalExpression: string;
  physicalPrinciple: string;
  experimentalProof: string;
  domainOfValidity: string;
  iiserExamPitfall: string;
}

export interface CoulombsLawTableItem {
  mediumOrGeometry: string;
  relativePermittivityK: string;
  permittivityEpsilon: string;
  forceFormula: string;
  ratioToVacuum: string;
  physicalConsequence: string;
}

export interface ElectricFieldTableItem {
  sourceGeometry: string;
  electricFieldFormula: string;
  distanceScaling: string;
  symmetryType: string;
  profileDescription: string;
  keyLimit: string;
}

export interface ElectricFluxTableItem {
  geometry: string;
  chargePosition: string;
  subtendedSolidAngle: string;
  totalEnclosedFlux: string;
  fluxThroughSpecificSurface: string;
  symmetryArgument: string;
}

export interface ElectricDipoleTableItem {
  parameterOrLocation: string;
  exactFormula: string;
  shortDipoleFormula: string;
  vectorDirection: string;
  distanceDependence: string;
  physicalNote: string;
}

export interface DipoleFieldTableItem {
  fieldCondition: string;
  netForceFormula: string;
  torqueFormula: string;
  potentialEnergy: string;
  equilibriumType: string;
  examAlert: string;
}

export interface ChargeDistributionsTableItem {
  distributionType: string;
  densitySymbol: string;
  definingFormula: string;
  siUnit: string;
  dimensions: string;
  classicExampleGeometry: string;
  integrationApproach: string;
}

export interface GaussLawTableItem {
  symmetryClass: string;
  gaussianSurface: string;
  fieldMagnitudeOnSurface: string;
  fieldNormalAlignment: string;
  surfaceAreaFormula: string;
  computationalUtility: string;
}

export interface GaussApplicationsTableItem {
  configuration: string;
  interiorField: string;
  surfaceField: string;
  exteriorField: string;
  surfaceDiscontinuity: string;
  graphProfile: string;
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

// ── 13 OFFICIAL SYLLABUS MODULES ─────────────────────────────────────────────

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'module-1',
    number: 1,
    title: 'Electric Charge',
    shortTitle: 'Electric Charge',
    description: 'Elementary charge e, positive/negative polarity, electron and proton properties, specific charge, mass transfer during electrification, and current charge integrals.',
    cardCount: 6
  },
  {
    id: 'module-2',
    number: 2,
    title: 'Conductors and Insulators',
    shortTitle: 'Conductors & Insulators',
    description: 'Free carriers vs bound dielectric charges, electrostatic equilibrium inside conductors, zero interior/tangential field, surface normal field, and Faraday shielding.',
    cardCount: 7
  },
  {
    id: 'module-3',
    number: 3,
    title: 'Basic Properties of Electric Charge',
    shortTitle: 'Charge Properties',
    description: 'Scalar additivity, universal conservation in isolated systems, quantization Q = ne, relativistic velocity invariance, and charge sharing between contacting spheres.',
    cardCount: 6
  },
  {
    id: 'module-4',
    number: 4,
    title: "Coulomb's Law",
    shortTitle: "Coulomb's Law",
    description: 'Inverse-square scalar and full vector formulation, Newton third law reciprocity, medium permittivity, dielectric constants, and gravitational comparison.',
    cardCount: 8
  },
  {
    id: 'module-5',
    number: 5,
    title: 'Forces Between Multiple Charges',
    shortTitle: 'Multi-Charge Forces',
    description: 'Linear vector superposition, Cartesian component resolution, collinear two-charge and three-charge neutral points, regular polygon centroid equilibria, and Earnshaw’s theorem.',
    cardCount: 7
  },
  {
    id: 'module-6',
    number: 6,
    title: 'Electric Field',
    shortTitle: 'Electric Field',
    description: 'Test-charge operational definition, point charge radial fields, force F = qE, particle acceleration, parabolic trajectory in transverse uniform fields, and angular beam deflection.',
    cardCount: 8
  },
  {
    id: 'module-7',
    number: 7,
    title: 'Electric Field Lines',
    shortTitle: 'Field Lines',
    description: 'Tangency to field vectors, line density flux proportionality, single-valued intersection impossibility, normal incidence on conductors, and non-existence of closed electrostatic loops.',
    cardCount: 6
  },
  {
    id: 'module-8',
    number: 8,
    title: 'Electric Flux',
    shortTitle: 'Electric Flux',
    description: 'Planar surface scalar product Φ = E·A = EA cos θ, outward normal area vector, general open/closed surface integrals, disk solid-angle subtension, and flux sign conventions.',
    cardCount: 7
  },
  {
    id: 'module-9',
    number: 9,
    title: 'Electric Dipole',
    shortTitle: 'Electric Dipole',
    description: 'Dipole moment vector p = q(2a), exact and far-field axial fields, exact and equatorial fields, 2:1 axial-to-equatorial field ratio, general polar point E(r,θ), and 1/r³ falloff.',
    cardCount: 8
  },
  {
    id: 'module-10',
    number: 10,
    title: 'Dipole in a Uniform External Field',
    shortTitle: 'Dipole in Field',
    description: 'Zero net translational force, torque τ = p × E, potential energy U = -p·E, stable (0°) and unstable (180°) equilibria, rotational work, angular SHM frequency, and non-uniform field forces.',
    cardCount: 8
  },
  {
    id: 'module-11',
    number: 11,
    title: 'Continuous Charge Distribution',
    shortTitle: 'Continuous Distributions',
    description: 'Linear, surface, and volume charge densities (λ, σ, ρ), continuous volume integration, uniformly charged ring axial profile, max field at x = R/√2, uniform disk field, and finite rods.',
    cardCount: 8
  },
  {
    id: 'module-12',
    number: 12,
    title: "Gauss's Law",
    shortTitle: "Gauss's Law",
    description: 'Closed surface integral ∮ E·dA = Q_enc/ε_0, differential divergence form, zero net flux from external charges, symmetric cube center, vertex, edge, and face flux partitioning.',
    cardCount: 8
  },
  {
    id: 'module-13',
    number: 13,
    title: "Applications of Gauss's Law",
    shortTitle: 'Gauss Applications',
    description: 'Infinite line charge cylindrical symmetry (1/r), infinite non-conducting sheet (independent of r), conductor surface field (σ/ε_0), spherical shell (0 inside, 1/r² outside), and solid dielectric sphere.',
    cardCount: 10
  }
];

// ── 11 SPECIALIZED SCIENTIFIC REFERENCE TABLES ─────────────────────────

export const ELECTRIC_CHARGE_TABLE: ElectricChargeTableItem[] = [
  {
    "particle": "Electron (e⁻)",
    "symbol": "e^-",
    "chargeE": "-1 e",
    "chargeCoulomb": "-1.602176634 × 10⁻¹⁹ C",
    "restMassKg": "9.1093837 × 10⁻³¹ kg (5.4858 × 10⁻⁴ u)",
    "specificCharge": "1.758820 × 10¹¹ C/kg",
    "spin": "1/2 (Fermion)",
    "significance": "Primary mobile charge carrier in solid metallic conductors and cathode rays."
  },
  {
    "particle": "Proton (p⁺)",
    "symbol": "p^+",
    "chargeE": "+1 e",
    "chargeCoulomb": "+1.602176634 × 10⁻¹⁹ C",
    "restMassKg": "1.6726219 × 10⁻²⁷ kg (1.007276 u)",
    "specificCharge": "9.578833 × 10⁷ C/kg",
    "spin": "1/2 (Fermion)",
    "significance": "Constituent of atomic nuclei; charge equal and opposite to electron to within 1 part in 10²¹."
  },
  {
    "particle": "Neutron (n⁰)",
    "symbol": "n^0",
    "chargeE": "0",
    "chargeCoulomb": "< 10⁻³² C (Effectively Zero)",
    "restMassKg": "1.6749275 × 10⁻²⁷ kg (1.008665 u)",
    "specificCharge": "0 C/kg",
    "spin": "1/2 (Fermion)",
    "significance": "Electrically neutral nuclear nucleon; unaffected by electrostatic Coulomb forces."
  },
  {
    "particle": "Positron (e⁺)",
    "symbol": "e^+",
    "chargeE": "+1 e",
    "chargeCoulomb": "+1.602176634 × 10⁻¹⁹ C",
    "restMassKg": "9.1093837 × 10⁻³¹ kg",
    "specificCharge": "1.758820 × 10¹¹ C/kg",
    "spin": "1/2 (Fermion)",
    "significance": "Antiparticle of electron; identical mass and spin, strictly opposite sign."
  },
  {
    "particle": "Alpha Particle (α²⁺)",
    "symbol": "^4He^{2+}",
    "chargeE": "+2 e",
    "chargeCoulomb": "+3.204353 × 10⁻¹⁹ C",
    "restMassKg": "6.644657 × 10⁻²⁷ kg (4.001506 u)",
    "specificCharge": "4.82245 × 10⁷ C/kg",
    "spin": "0 (Boson)",
    "significance": "Helium nucleus; specific charge exactly half that of proton (q/m_α = 0.5 q/m_p)."
  },
  {
    "particle": "Deuteron (d⁺)",
    "symbol": "^2H^+",
    "chargeE": "+1 e",
    "chargeCoulomb": "+1.602176634 × 10⁻¹⁹ C",
    "restMassKg": "3.343583 × 10⁻²⁷ kg (2.013553 u)",
    "specificCharge": "4.79383 × 10⁷ C/kg",
    "spin": "1 (Boson)",
    "significance": "Nucleus of deuterium (1 proton + 1 neutron); q/m close to alpha particle."
  }
];

export const CONDUCTORS_INSULATORS_TABLE: ConductorsInsulatorsTableItem[] = [
  {
    "materialType": "Metallic Conductors (e.g., Cu, Ag, Al)",
    "chargeCarriers": "Delocalized conduction valence electrons",
    "carrierDensity": "~ 10²⁸ to 10²⁹ m⁻³",
    "bandGap": "0 eV (Overlapping conduction and valence bands)",
    "interiorEquilibriumField": "Strictly E = 0 in static equilibrium",
    "surfaceBehavior": "Excess charge resides exclusively on exterior surface with σ ∝ 1/R_curv",
    "temperatureEffect": "Resistivity increases with temperature (dρ/dT > 0)"
  },
  {
    "materialType": "Dielectric Insulators (e.g., Quartz, Mica, Glass)",
    "chargeCarriers": "No free carriers; atomic/molecular bound charges",
    "carrierDensity": "< 10⁷ m⁻³",
    "bandGap": "E_g > 5 eV (Large forbidden energy gap)",
    "interiorEquilibriumField": "Non-zero: field is reduced by polarization E = E₀/K",
    "surfaceBehavior": "Bound polarization surface charges σ_p = P · n̂ appear, no charge conduction",
    "temperatureEffect": "Resistivity decreases slightly at very high T before dielectric breakdown"
  },
  {
    "materialType": "Intrinsic Semiconductors (e.g., pure Si, Ge)",
    "chargeCarriers": "Thermally generated electron-hole pairs",
    "carrierDensity": "~ 10¹⁶ m⁻³ (at 300 K for Si)",
    "bandGap": "~ 1.1 eV (Si), 0.67 eV (Ge)",
    "interiorEquilibriumField": "Non-zero; partial screening dependent on carrier concentration",
    "surfaceBehavior": "Surface states and depletion layers form",
    "temperatureEffect": "Resistivity decreases exponentially with temperature (dρ/dT < 0)"
  },
  {
    "materialType": "Extrinsic Semiconductors (n-type / p-type)",
    "chargeCarriers": "Majority electrons (n-type) or majority holes (p-type)",
    "carrierDensity": "~ 10²¹ to 10²⁴ m⁻³ (doping dependent)",
    "bandGap": "Shallow donor/acceptor levels (~ 0.05 eV from band edges)",
    "interiorEquilibriumField": "Rapid dielectric relaxation (t_r = ε/σ ~ picoseconds)",
    "surfaceBehavior": "Space-charge layers and band bending at interfaces",
    "temperatureEffect": "Resistivity shows ionization, exhaustion, and intrinsic regimes"
  },
  {
    "materialType": "Superconductors (Below critical temperature T_c)",
    "chargeCarriers": "Cooper electron pairs",
    "carrierDensity": "~ 10²⁸ m⁻³",
    "bandGap": "Superconducting energy gap 2Δ ~ 10⁻³ eV",
    "interiorEquilibriumField": "Strictly E = 0 (even in dynamic currents) and B = 0 (Meissner effect)",
    "surfaceBehavior": "Supercurrent flows within London penetration depth λ_L (~ 50 nm)",
    "temperatureEffect": "Zero electrical resistance (R = 0) below T_c"
  }
];

export const BASIC_PROPERTIES_TABLE: BasicPropertiesTableItem[] = [
  {
    "property": "Additivity of Charge",
    "mathematicalExpression": "Q_{total} = \\sum_{i=1}^N q_i",
    "physicalPrinciple": "Electric charge is a real scalar quantity. Total charge of a system is the algebraic sum of individual point charges.",
    "experimentalProof": "Faraday ice-pail experiments and Millikan droplet aggregation.",
    "domainOfValidity": "Universal for all discrete and continuous macroscopic and microscopic charge distributions.",
    "iiserExamPitfall": "Never treat charges as vectors during addition! Magnitudes add with their algebraic signs."
  },
  {
    "property": "Conservation of Charge",
    "mathematicalExpression": "\\sum Q_{initial} = \\sum Q_{final} \\iff \\frac{\\partial \\rho}{\\partial t} + \\nabla \\cdot \\vec{J} = 0",
    "physicalPrinciple": "The net algebraic charge of an isolated system remains strictly constant in time. Charges can be transferred or created/destroyed in neutral pairs.",
    "experimentalProof": "Pair production (γ → e⁻ + e⁺), pair annihilation (e⁻ + e⁺ → 2γ), and radioactive beta decay (n → p⁺ + e⁻ + ν̅_e).",
    "domainOfValidity": "Absolute universal symmetry guaranteed by U(1) gauge invariance in quantum electrodynamics.",
    "iiserExamPitfall": "Net charge is conserved, but the number of charged particles is NOT conserved in nuclear reactions."
  },
  {
    "property": "Quantization of Charge",
    "mathematicalExpression": "Q = n e, \\quad n \\in \\mathbb{Z}, \\quad e = 1.602176634 \\times 10^{-19}\\text{ C}",
    "physicalPrinciple": "Any observable free physical charge exists only as an integral multiple of the fundamental elementary charge quantum e.",
    "experimentalProof": "Millikan oil-drop experiment and Josephson junction voltage-frequency locking.",
    "domainOfValidity": "Applies to all free, isolated physical particles. Quarks carry fractional charges (±e/3, ±2e/3) but are perpetually confined inside hadrons.",
    "iiserExamPitfall": "Quantization is negligible for macroscopic charges (> 10⁻⁶ C) where charge appears continuous."
  },
  {
    "property": "Relativistic Invariance",
    "mathematicalExpression": "q(v) = q_0 \\quad (\\text{independent of velocity } v)",
    "physicalPrinciple": "The magnitude of electric charge of a particle is an invariant Lorentz scalar, completely independent of the observer's inertial reference frame.",
    "experimentalProof": "Neutrality of helium atoms and hydrogen molecules across large temperature ranges despite high electron orbital speeds.",
    "domainOfValidity": "Universal from v = 0 up to v → c.",
    "iiserExamPitfall": "Do NOT confuse charge invariance with charge density! Density ρ = dq/dV increases by Lorentz factor γ due to length contraction (dV = dV₀/γ)."
  }
];

export const COULOMBS_LAW_TABLE: CoulombsLawTableItem[] = [
  {
    "mediumOrGeometry": "Vacuum / Free Space",
    "relativePermittivityK": "1.00000",
    "permittivityEpsilon": "ε₀ = 8.8541878 × 10⁻¹² C²/(N·m²)",
    "forceFormula": "F_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{r^2}",
    "ratioToVacuum": "1.000",
    "physicalConsequence": "Maximum electrostatic force between charges at a given distance r."
  },
  {
    "mediumOrGeometry": "Air (STP)",
    "relativePermittivityK": "1.00059",
    "permittivityEpsilon": "1.00059 ε₀",
    "forceFormula": "F_{air} \\approx F_0",
    "ratioToVacuum": "0.9994",
    "physicalConsequence": "In standard calculations, air is treated identically to vacuum."
  },
  {
    "mediumOrGeometry": "Pure Distilled Water (20°C)",
    "relativePermittivityK": "80.4",
    "permittivityEpsilon": "80.4 ε₀ = 7.12 × 10⁻¹⁰ F/m",
    "forceFormula": "F_{water} = \\frac{F_0}{80.4}",
    "ratioToVacuum": "0.0124 (1/80.4)",
    "physicalConsequence": "Weakens interionic attractive forces by factor of 80, facilitating electrolytic dissociation."
  },
  {
    "mediumOrGeometry": "Mica Sheet",
    "relativePermittivityK": "5.4 to 6.0",
    "permittivityEpsilon": "~ 6.0 ε₀",
    "forceFormula": "F_{mica} = \\frac{F_0}{6.0}",
    "ratioToVacuum": "0.167 (1/6)",
    "physicalConsequence": "Commonly used capacitor dielectric with high dielectric breakdown strength."
  },
  {
    "mediumOrGeometry": "Ideal Metallic Conductor",
    "relativePermittivityK": "K → ∞",
    "permittivityEpsilon": "ε → ∞",
    "forceFormula": "F_{conductor} = \\lim_{K \\to \\infty} \\frac{F_0}{K} = 0",
    "ratioToVacuum": "0",
    "physicalConsequence": "Mobile free charges completely shield electrostatic interaction inside bulk metal."
  },
  {
    "mediumOrGeometry": "Dielectric Slab of thickness t < r",
    "relativePermittivityK": "K",
    "permittivityEpsilon": "K ε₀ inside slab",
    "forceFormula": "F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{(r - t + t\\sqrt{K})^2}",
    "ratioToVacuum": "(r / r_eff)²",
    "physicalConsequence": "Slab of physical thickness t behaves as vacuum thickness of t√K (effective distance increases)."
  },
  {
    "mediumOrGeometry": "Electron-Proton Pair vs Gravitation",
    "relativePermittivityK": "Vacuum",
    "permittivityEpsilon": "ε₀",
    "forceFormula": "\\frac{F_e}{F_g} = \\frac{k_e e^2}{G m_e m_p} \\approx 2.27 \\times 10^{39}",
    "ratioToVacuum": "N/A",
    "physicalConsequence": "Electrostatic force completely dominates gravitational attraction at atomic/nuclear scales."
  }
];

export const ELECTRIC_FIELD_TABLE: ElectricFieldTableItem[] = [
  {
    "sourceGeometry": "Isolated Point Charge (+q)",
    "electricFieldFormula": "E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}",
    "distanceScaling": "1/r²",
    "symmetryType": "Spherical",
    "profileDescription": "Radially outward, diverges as r → 0, vanishes as r → ∞",
    "keyLimit": "Point model breaks down at quantum electrodynamic scale"
  },
  {
    "sourceGeometry": "Electric Dipole (Far-field axial, θ = 0°)",
    "electricFieldFormula": "E_{axial} \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}",
    "distanceScaling": "1/r³",
    "symmetryType": "Axial / Cylindrical",
    "profileDescription": "Parallel to p⃗, twice the magnitude of equatorial field at same r",
    "keyLimit": "Valid for r ≫ 2a (dipole size)"
  },
  {
    "sourceGeometry": "Electric Dipole (Far-field equatorial, θ = 90°)",
    "electricFieldFormula": "E_{eq} \\approx -\\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^3}",
    "distanceScaling": "1/r³",
    "symmetryType": "Axial / Cylindrical",
    "profileDescription": "Antiparallel to p⃗, exactly half the axial field",
    "keyLimit": "Valid for r ≫ 2a (dipole size)"
  },
  {
    "sourceGeometry": "Infinite Uniform Line Charge (λ)",
    "electricFieldFormula": "E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}",
    "distanceScaling": "1/r",
    "symmetryType": "Cylindrical",
    "profileDescription": "Radially perpendicular to wire, decay slower than point charge",
    "keyLimit": "Valid when wire length L ≫ r and far from ends"
  },
  {
    "sourceGeometry": "Uniformly Charged Circular Ring (Radius R)",
    "electricFieldFormula": "E_x = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q x}{(x^2 + R^2)^{3/2}}",
    "distanceScaling": "Linear near center, 1/x² far away",
    "symmetryType": "Axial",
    "profileDescription": "E = 0 at center x = 0; peaks at x = ±R/√2; decays as 1/x² for x ≫ R",
    "keyLimit": "Maximum E_max = Q / (6√3 π ε₀ R²)"
  },
  {
    "sourceGeometry": "Uniformly Charged Circular Disk (Radius R)",
    "electricFieldFormula": "E_z = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{z}{\\sqrt{z^2 + R^2}}\\right)",
    "distanceScaling": "Approaches const near disk, 1/z² far away",
    "symmetryType": "Axial",
    "profileDescription": "E → σ/(2ε₀) as z → 0; behaves as point charge Q/(4πε₀z²) for z ≫ R",
    "keyLimit": "As R → ∞, recovers infinite sheet formula"
  },
  {
    "sourceGeometry": "Infinite Thin Non-Conducting Sheet (σ)",
    "electricFieldFormula": "E = \\frac{\\sigma}{2\\varepsilon_0}",
    "distanceScaling": "r⁰ = Independent of distance",
    "symmetryType": "Planar",
    "profileDescription": "Uniform field perpendicular to sheet on both sides",
    "keyLimit": "Valid when distance r ≪ sheet dimensions"
  },
  {
    "sourceGeometry": "Surface of Charged Conductor in Equilibrium",
    "electricFieldFormula": "E = \\frac{\\sigma}{\\varepsilon_0}",
    "distanceScaling": "Local surface value",
    "symmetryType": "Local planar",
    "profileDescription": "Strictly normal to surface, zero inside conductor",
    "keyLimit": "Twice the field of a single non-conducting sheet"
  },
  {
    "sourceGeometry": "Thin Spherical Shell (Radius R, Charge Q)",
    "electricFieldFormula": "E(r) = \\begin{cases} 0 & r < R \\\\ \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2} & r \\ge R \\end{cases}",
    "distanceScaling": "0 inside, 1/r² outside",
    "symmetryType": "Spherical",
    "profileDescription": "Discontinuous step at r = R with jump ΔE = σ/ε₀",
    "keyLimit": "Interior field is identically zero everywhere"
  },
  {
    "sourceGeometry": "Uniform Solid Dielectric Sphere (Radius R, Q)",
    "electricFieldFormula": "E(r) = \\begin{cases} \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q r}{R^3} & r \\le R \\\\ \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2} & r \\ge R \\end{cases}",
    "distanceScaling": "r¹ inside, 1/r² outside",
    "symmetryType": "Spherical",
    "profileDescription": "Continuous everywhere; linearly climbs from 0 at center to maximum at r = R",
    "keyLimit": "Peak value at surface E_max = k_e Q / R²"
  }
];

export const ELECTRIC_FLUX_TABLE: ElectricFluxTableItem[] = [
  {
    "geometry": "Closed Cube (Side a, Charge +q at center)",
    "chargePosition": "Geometric center of cube",
    "subtendedSolidAngle": "4π steradians (Total)",
    "totalEnclosedFlux": "q / ε₀",
    "fluxThroughSpecificSurface": "Φ_face = q / (6 ε₀) for each of the 6 faces",
    "symmetryArgument": "All 6 faces are geometrically equivalent with respect to the central point charge."
  },
  {
    "geometry": "Closed Cube (Side a, Charge +q at corner/vertex)",
    "chargePosition": "One vertex of cube",
    "subtendedSolidAngle": "4π / 8 = π/2 steradians",
    "totalEnclosedFlux": "q / (8 ε₀) (Shared by 8 identical cubes)",
    "fluxThroughSpecificSurface": "Φ = 0 for 3 adjacent faces; Φ = q / (24 ε₀) for each of 3 opposite faces",
    "symmetryArgument": "E⃗ is parallel to the 3 faces meeting at the vertex (E⃗ · dA⃗ = 0). Remaining flux splits equally among 3 opposite faces."
  },
  {
    "geometry": "Closed Cube (Side a, Charge +q at midpoint of edge)",
    "chargePosition": "Midpoint of an edge",
    "subtendedSolidAngle": "4π / 4 = π steradians",
    "totalEnclosedFlux": "q / (4 ε₀) (Shared by 4 identical cubes)",
    "fluxThroughSpecificSurface": "Φ = 0 for 2 faces sharing that edge; Φ = q / (16 ε₀) for each of the other 4 faces",
    "symmetryArgument": "E⃗ lies in the plane of the two faces meeting at the edge, making flux through them zero."
  },
  {
    "geometry": "Closed Cube (Side a, Charge +q at center of one face)",
    "chargePosition": "Center of one face",
    "subtendedSolidAngle": "4π / 2 = 2π steradians",
    "totalEnclosedFlux": "q / (2 ε₀) (Shared by 2 identical cubes)",
    "fluxThroughSpecificSurface": "Φ = 0 through that face itself; Φ = q / (10 ε₀) through each of the other 5 faces",
    "symmetryArgument": "Field vectors graze the face containing the charge, so E⃗ · dA⃗ = 0 on that face."
  },
  {
    "geometry": "Open Hemispherical Bowl (Radius R)",
    "chargePosition": "Center of circular base opening",
    "subtendedSolidAngle": "2π steradians",
    "totalEnclosedFlux": "q / (2 ε₀) through curved bowl surface",
    "fluxThroughSpecificSurface": "Φ_curved = q / (2 ε₀)",
    "symmetryArgument": "Completing the sphere gives 4π steradians; half of the flux exits through the upper hemisphere."
  },
  {
    "geometry": "Circular Disk (Radius R, Charge +q on axis at distance d)",
    "chargePosition": "On perpendicular central axis at distance d",
    "subtendedSolidAngle": "Ω = 2π(1 - cos α) where tan α = R/d",
    "totalEnclosedFlux": "N/A (Open surface)",
    "fluxThroughSpecificSurface": "Φ = (q / 2ε₀)(1 - d / √(d² + R²))",
    "symmetryArgument": "Integrated over circular rings using solid angle subtended by disk at point charge."
  },
  {
    "geometry": "Closed Cylinder in Uniform Electric Field E⃗ ∥ axis",
    "chargePosition": "No enclosed charges (Q_enc = 0)",
    "subtendedSolidAngle": "0",
    "totalEnclosedFlux": "Φ_net = 0",
    "fluxThroughSpecificSurface": "Left base = -EA, Right base = +EA, Curved wall = 0",
    "symmetryArgument": "Net flux is zero by Gauss's law because Q_enc = 0. Entering flux equals exiting flux."
  }
];

export const ELECTRIC_DIPOLE_TABLE: ElectricDipoleTableItem[] = [
  {
    "parameterOrLocation": "Dipole Moment Vector (p⃗)",
    "exactFormula": "\\vec{p} = q \\vec{d} = 2qa\\,\\hat{p}",
    "shortDipoleFormula": "\\vec{p} = q \\vec{d}",
    "vectorDirection": "Directed from negative charge (-q) to positive charge (+q)",
    "distanceDependence": "Independent of r; intrinsic property",
    "physicalNote": "SI unit: C·m (Coulomb-meter); common unit: Debye (1 D = 3.33564 × 10⁻³⁰ C·m)."
  },
  {
    "parameterOrLocation": "Axial Line (End-on / Tan-A position)",
    "exactFormula": "\\vec{E}_{axial} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2pr}{(r^2 - a^2)^2}\\,\\hat{p}",
    "shortDipoleFormula": "\\vec{E}_{axial} \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{2\\vec{p}}{r^3}",
    "vectorDirection": "Parallel to p⃗ (same direction as dipole moment)",
    "distanceDependence": "Falls off as 1/r³ for r ≫ a",
    "physicalNote": "Field is twice as strong as equatorial field at the same radial distance r."
  },
  {
    "parameterOrLocation": "Equatorial Line (Broadside-on / Tan-B position)",
    "exactFormula": "\\vec{E}_{eq} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}}{(r^2 + a^2)^{3/2}}",
    "shortDipoleFormula": "\\vec{E}_{eq} \\approx -\\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}}{r^3}",
    "vectorDirection": "Antiparallel to p⃗ (opposite direction to dipole moment)",
    "distanceDependence": "Falls off as 1/r³ for r ≫ a",
    "physicalNote": "Notice the negative sign! The equatorial field points from +q toward -q."
  },
  {
    "parameterOrLocation": "General Polar Point (r, θ) Field Magnitude",
    "exactFormula": "Exact superposed sum of two point charge fields",
    "shortDipoleFormula": "E(r,\\theta) = \\frac{p}{4\\pi\\varepsilon_0 r^3}\\sqrt{3\\cos^2\\theta + 1}",
    "vectorDirection": "At angle α to radial line where tan α = (1/2) tan θ",
    "distanceDependence": "Falls off strictly as 1/r³ for r ≫ a",
    "physicalNote": "Recovers axial formula at θ = 0° (√4 = 2) and equatorial formula at θ = 90° (√1 = 1)."
  },
  {
    "parameterOrLocation": "Electric Potential at General Point (r, θ)",
    "exactFormula": "V = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q}{r_+} - \\frac{q}{r_-}\\right)",
    "shortDipoleFormula": "V(r,\\theta) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}\\cdot\\hat{r}}{r^2}",
    "vectorDirection": "Scalar quantity (no direction)",
    "distanceDependence": "Falls off as 1/r² (one power faster than monopole potential 1/r)",
    "physicalNote": "V = 0 everywhere on the entire equatorial plane (θ = 90°)."
  },
  {
    "parameterOrLocation": "Far-Field Validity Criterion",
    "exactFormula": "r > a",
    "shortDipoleFormula": "r \\gg 2a \\quad (r / a \\ge 10)",
    "vectorDirection": "N/A",
    "distanceDependence": "Approximation error is of order O((a/r)²)",
    "physicalNote": "At r = 10a, the short dipole formula has an error of less than 2%."
  }
];

export const DIPOLE_FIELD_TABLE: DipoleFieldTableItem[] = [
  {
    "fieldCondition": "Uniform Field: Net Translational Force",
    "netForceFormula": "\\vec{F}_{net} = +q\\vec{E} + (-q)\\vec{E} = 0",
    "torqueFormula": "\\vec{\\tau} = \\vec{p} \\times \\vec{E} \\implies \\tau = pE\\sin\\theta",
    "potentialEnergy": "U(\\theta) = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta",
    "equilibriumType": "No net linear acceleration; pure rotational couple",
    "examAlert": "Uniform field gives ZERO net force! Many students mistakenly calculate non-zero force."
  },
  {
    "fieldCondition": "Uniform Field: Stable Equilibrium",
    "netForceFormula": "\\vec{F}_{net} = 0",
    "torqueFormula": "\\tau = 0 \\quad (\\theta = 0^\\circ)",
    "potentialEnergy": "U_{min} = -pE \\quad (\\text{Minimum potential energy})",
    "equilibriumType": "Stable equilibrium: small displacement produces restoring torque",
    "examAlert": "Dipole is aligned parallel to the external electric field (p⃗ ∥ E⃗)."
  },
  {
    "fieldCondition": "Uniform Field: Unstable Equilibrium",
    "netForceFormula": "\\vec{F}_{net} = 0",
    "torqueFormula": "\\tau = 0 \\quad (\\theta = 180^\\circ)",
    "potentialEnergy": "U_{max} = +pE \\quad (\\text{Maximum potential energy})",
    "equilibriumType": "Unstable equilibrium: small displacement drives dipole further away",
    "examAlert": "Dipole is antiparallel to the external field (p⃗ ∦ E⃗)."
  },
  {
    "fieldCondition": "Uniform Field: Maximum Torque Orientation",
    "netForceFormula": "\\vec{F}_{net} = 0",
    "torqueFormula": "\\tau_{max} = pE \\quad (\\theta = 90^\\circ)",
    "potentialEnergy": "U = 0 \\quad (\\text{Reference zero energy})",
    "equilibriumType": "Non-equilibrium: maximum angular acceleration α = pE/I",
    "examAlert": "Dipole is perpendicular to field lines (p⃗ ⊥ E⃗)."
  },
  {
    "fieldCondition": "Uniform Field: Small Angular Oscillations",
    "netForceFormula": "\\vec{F}_{net} = 0",
    "torqueFormula": "I\\frac{d^2\\theta}{dt^2} \\approx -pE\\theta \\implies \\omega = \\sqrt{\\frac{pE}{I}}",
    "potentialEnergy": "U(\\theta) \\approx -pE + \\frac{1}{2}pE\\theta^2",
    "equilibriumType": "Angular Simple Harmonic Motion (SHM)",
    "examAlert": "Time period T = 2π√(I / pE). Notice similarity to magnetic dipole T = 2π√(I / MB)."
  },
  {
    "fieldCondition": "Non-Uniform Electric Field (E varies in space)",
    "netForceFormula": "\\vec{F}_{net} = (\\vec{p}\\cdot\\nabla)\\vec{E} \\implies F_x = p_x \\frac{\\partial E_x}{\\partial x}",
    "torqueFormula": "\\vec{\\tau} = \\vec{p} \\times \\vec{E} + \\text{higher-order gradient terms}",
    "potentialEnergy": "U = -\\vec{p}\\cdot\\vec{E}(\\vec{r})",
    "equilibriumType": "Both translational acceleration AND rotational torque occur",
    "examAlert": "Dipole experiences net force pulling it toward regions of stronger field when p⃗ ∥ E⃗."
  }
];

export const CHARGE_DISTRIBUTIONS_TABLE: ChargeDistributionsTableItem[] = [
  {
    "distributionType": "Linear Charge Distribution",
    "densitySymbol": "λ (Lambda)",
    "definingFormula": "\\lambda = \\frac{dq}{dl} \\implies q = \\int_L \\lambda(l)\\,dl",
    "siUnit": "C/m (Coulomb per meter)",
    "dimensions": "[L⁻¹ T I]",
    "classicExampleGeometry": "Thin straight wire, circular filament ring, helical coil",
    "integrationApproach": "dq = λ dl; dl = dx, or dl = R dθ for circular geometry"
  },
  {
    "distributionType": "Surface Charge Distribution",
    "densitySymbol": "σ (Sigma)",
    "definingFormula": "\\sigma = \\frac{dq}{dA} \\implies q = \\iint_S \\sigma(A)\\,dA",
    "siUnit": "C/m² (Coulomb per square meter)",
    "dimensions": "[L⁻² T I]",
    "classicExampleGeometry": "Thin plane sheet, surface of conductor, thin spherical shell",
    "integrationApproach": "dq = σ dA; dA = 2πr dr (disk) or dA = R² sin θ dθ dϕ (sphere)"
  },
  {
    "distributionType": "Volume Charge Distribution",
    "densitySymbol": "ρ (Rho)",
    "definingFormula": "\\rho = \\frac{dq}{dV} \\implies q = \\iiint_V \\rho(V)\\,dV",
    "siUnit": "C/m³ (Coulomb per cubic meter)",
    "dimensions": "[L⁻³ T I]",
    "classicExampleGeometry": "Uniformly charged dielectric sphere, thick cylinder, cloud of electrons",
    "integrationApproach": "dq = ρ dV; dV = 4πr² dr (spherical) or dV = 2πr dr dz (cylindrical)"
  }
];

export const GAUSS_LAW_TABLE: GaussLawTableItem[] = [
  {
    "symmetryClass": "Spherical Symmetry",
    "gaussianSurface": "Concentric sphere of radius r",
    "fieldMagnitudeOnSurface": "Uniformly constant (|E⃗| = const) on entire Gaussian sphere",
    "fieldNormalAlignment": "E⃗ is strictly radial, so E⃗ ∥ n̂ everywhere (E⃗ · dA⃗ = E dA)",
    "surfaceAreaFormula": "A = 4\\pi r^2 \\implies \\oint \\vec{E}\\cdot d\\vec{A} = E (4\\pi r^2)",
    "computationalUtility": "Extremely simple: allows direct algebraic solving for E(r) = Q_enc / (4πε₀r²)."
  },
  {
    "symmetryClass": "Cylindrical / Axial Symmetry",
    "gaussianSurface": "Coaxial cylinder of radius r and finite length L",
    "fieldMagnitudeOnSurface": "Uniform on curved cylinder wall; vanishes or perpendicular on flat end-caps",
    "fieldNormalAlignment": "E⃗ ∥ n̂ on curved wall (E⃗ · dA⃗ = E dA); E⃗ ⊥ n̂ on flat circular end-caps (E⃗ · dA⃗ = 0)",
    "surfaceAreaFormula": "A_{curved} = 2\\pi r L \\implies \\oint \\vec{E}\\cdot d\\vec{A} = E (2\\pi r L)",
    "computationalUtility": "Directly yields line charge field E = λ / (2πε₀r) without tedious integral calculus."
  },
  {
    "symmetryClass": "Planar Symmetry",
    "gaussianSurface": "Cylindrical pillbox or rectangular box of cross-sectional area A spanning both sides",
    "fieldMagnitudeOnSurface": "Uniform on both flat end-caps; parallel to cylindrical sides",
    "fieldNormalAlignment": "E⃗ ∥ n̂ on both end-caps (E⃗ · dA⃗ = E A); E⃗ ⊥ n̂ on curved sidewall (E⃗ · dA⃗ = 0)",
    "surfaceAreaFormula": "A_{caps} = 2A \\implies \\oint \\vec{E}\\cdot d\\vec{A} = 2 E A",
    "computationalUtility": "Instantly yields sheet field E = σ / (2ε₀) with distance independence."
  },
  {
    "symmetryClass": "Asymmetric / Arbitrary Geometry",
    "gaussianSurface": "Arbitrary closed surface (egg-shaped, irregular polyhedron)",
    "fieldMagnitudeOnSurface": "Varies unpredictably from point to point (|E⃗| ≠ const)",
    "fieldNormalAlignment": "Angle θ between E⃗ and n̂ varies continuously across surface",
    "surfaceAreaFormula": "\\oint_S \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{enc}}{\\varepsilon_0} \\quad (\\text{Mathematically exact})",
    "computationalUtility": "Gauss's law remains 100% physically valid, but cannot be used to find E⃗ algebraically."
  }
];

export const GAUSS_APPLICATIONS_TABLE: GaussApplicationsTableItem[] = [
  {
    "configuration": "Infinitely Long Uniform Line Charge (λ)",
    "interiorField": "N/A (Ideal line has zero thickness)",
    "surfaceField": "Diverges as r → 0",
    "exteriorField": "E(r) = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}",
    "surfaceDiscontinuity": "Continuous radial decay 1/r",
    "graphProfile": "Hyperbolic decrease proportional to 1/r as r increases"
  },
  {
    "configuration": "Uniformly Charged Thin Non-Conducting Sheet (σ)",
    "interiorField": "E = \\frac{\\sigma}{2\\varepsilon_0} \\quad (\\text{Within sheet thickness})",
    "surfaceField": "E = \\frac{\\sigma}{2\\varepsilon_0}",
    "exteriorField": "E = \\frac{\\sigma}{2\\varepsilon_0} \\quad (\\text{Independent of distance r})",
    "surfaceDiscontinuity": "Field reverses direction across sheet: jump is ΔE = σ/ε₀",
    "graphProfile": "Horizontal constant lines: +σ/(2ε₀) for x > 0 and -σ/(2ε₀) for x < 0"
  },
  {
    "configuration": "Surface of Isolated Charged Conductor in Equilibrium",
    "interiorField": "E_{in} = 0 \\quad (\\text{Strictly zero in bulk metal})",
    "surfaceField": "E = \\frac{\\sigma}{\\varepsilon_0}\\,\\hat{n}",
    "exteriorField": "Depends on total geometry; locally E = \\frac{\\sigma}{\\varepsilon_0}",
    "surfaceDiscontinuity": "Abrupt step jump from 0 inside to σ/ε₀ outside: ΔE = σ/ε₀",
    "graphProfile": "Zero flatline inside metal, instantaneous jump to σ/ε₀ at boundary"
  },
  {
    "configuration": "Two Large Parallel Sheets (Equal and Opposite ±σ)",
    "interiorField": "E_{between} = \\frac{\\sigma}{\\varepsilon_0}",
    "surfaceField": "E = \\frac{\\sigma}{\\varepsilon_0}",
    "exteriorField": "E_{outside} = 0 \\quad (\\text{Fields cancel completely outside})",
    "surfaceDiscontinuity": "Jump of σ/ε₀ at each plate",
    "graphProfile": "Zero outside, constant step σ/ε₀ confined between the plates"
  },
  {
    "configuration": "Thin Spherical Shell of Radius R (Total Charge Q)",
    "interiorField": "E_{in}(r) = 0 \\quad (r < R)",
    "surfaceField": "E(R) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R^2} = \\frac{\\sigma}{\\varepsilon_0}",
    "exteriorField": "E_{out}(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2} \\quad (r > R)",
    "surfaceDiscontinuity": "Discontinuous jump ΔE = σ/ε₀ at r = R",
    "graphProfile": "Zero for 0 ≤ r < R, jumps to maximum at r = R, decays as 1/r² for r > R"
  },
  {
    "configuration": "Uniform Solid Dielectric Sphere (Radius R, Charge Q)",
    "interiorField": "E_{in}(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q r}{R^3} = \\frac{\\rho r}{3\\varepsilon_0} \\quad (r \\le R)",
    "surfaceField": "E(R) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R^2} = \\frac{\\rho R}{3\\varepsilon_0}",
    "exteriorField": "E_{out}(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2} \\quad (r \\ge R)",
    "surfaceDiscontinuity": "None! E(r) is completely continuous across r = R",
    "graphProfile": "Straight line increasing from 0 to E_max at r = R, then 1/r² decay curve"
  },
  {
    "configuration": "Uniform Solid Dielectric Cylinder (Radius R, Density ρ)",
    "interiorField": "E_{in}(r) = \\frac{\\rho r}{2\\varepsilon_0} \\quad (r \\le R)",
    "surfaceField": "E(R) = \\frac{\\rho R}{2\\varepsilon_0} = \\frac{\\lambda}{2\\pi\\varepsilon_0 R}",
    "exteriorField": "E_{out}(r) = \\frac{\\rho R^2}{2\\varepsilon_0 r} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} \\quad (r \\ge R)",
    "surfaceDiscontinuity": "None! Continuous transition at cylindrical boundary r = R",
    "graphProfile": "Linear rise inside cylinder (E ∝ r), followed by 1/r hyperbolic decay outside"
  }
];

// ── 97 MASTER FORMULA VAULT CARDS ─────────────────────────────────────

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "elem-charge-def",
    "name": "Elementary Charge and Fundamental Constant",
    "module": "Electric Charge",
    "moduleId": 1,
    "category": "Fundamental Constant",
    "type": "core",
    "latex": "e = 1.602176634 \\times 10^{-19}\\text{ C}",
    "description": "The elementary charge is the exact SI quantum of electric charge carried by an isolated proton (positive) or electron (negative).",
    "variables": [
      {
        "symbol": "e",
        "meaning": "Elementary charge constant",
        "unit": "C"
      }
    ],
    "validity": [
      "Exact defined SI constant since the 2019 redefinition of SI units",
      "Invariant across all inertial frames, temperatures, and physical states"
    ],
    "signConvention": "Electron carries -e; proton carries +e; neutron carries 0.",
    "whenToUse": "Whenever converting between electron counts and Coulombs or evaluating subatomic electromagnetic phenomena.",
    "examInsight": "In 2019, e was fixed to exactly 1.602176634 × 10⁻¹⁹ C without experimental uncertainty. Millikan's oil drop confirmed this discreteness.",
    "relatedIds": [
      "charge-quant-fund",
      "spec-charge-e",
      "charge-quantization"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "charge-quant-fund",
    "name": "Fundamental Charge Quantization Law",
    "module": "Electric Charge",
    "moduleId": 1,
    "category": "Quantization",
    "type": "conservation",
    "latex": "Q = \\pm N e, \\quad N \\in \\{0, 1, 2, 3, \\dots\\}",
    "description": "Any observable macroscopic or microscopic free charge is an integral multiple of the elementary quantum of charge e.",
    "variables": [
      {
        "symbol": "Q",
        "meaning": "Total static net charge",
        "unit": "C"
      },
      {
        "symbol": "N",
        "meaning": "Number of excess or deficient electrons",
        "unit": "dimensionless integer"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge constant",
        "unit": "C"
      }
    ],
    "validity": [
      "Applies strictly to all free, isolated physical particles and bodies",
      "Quarks possess fractional charges (±e/3, ±2e/3) but never exist as free isolated particles due to color confinement"
    ],
    "signConvention": "Excess electrons give negative charge (-Ne); deficiency of electrons gives positive charge (+Ne).",
    "whenToUse": "To find the number of electrons transferred during charging by friction, conduction, or induction.",
    "examInsight": "Charge quantization is grainy at microscopic scale (~10⁻¹⁹ C), but appears smooth and continuous at macroscopic scales (> 1 μC).",
    "relatedIds": [
      "elem-charge-def",
      "charge-mass-transfer"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "spec-charge-e",
    "name": "Specific Charge of the Electron",
    "module": "Electric Charge",
    "moduleId": 1,
    "category": "Charge-to-Mass Ratio",
    "type": "equation",
    "latex": "\\left(\\frac{e}{m_e}\\right) = \\frac{1.602176634 \\times 10^{-19}\\text{ C}}{9.1093837 \\times 10^{-31}\\text{ kg}} \\approx 1.758820 \\times 10^{11}\\text{ C/kg}",
    "description": "Ratio of elementary charge to electron rest mass, governing electron deflection in electric and magnetic fields.",
    "variables": [
      {
        "symbol": "e/m_e",
        "meaning": "Specific charge of electron",
        "unit": "C/kg"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron rest mass",
        "unit": "kg"
      }
    ],
    "validity": [
      "Evaluated at non-relativistic speeds (v ≪ c)",
      "At relativistic velocities, effective specific charge decreases as m(v) = γ m₀"
    ],
    "signConvention": "Magnitude is positive; signed value is negative (-1.759 × 10¹¹ C/kg).",
    "whenToUse": "In J.J. Thomson cathode ray calculations, particle accelerators, and cyclotron trajectory radii.",
    "examInsight": "Because m_e ≪ m_p, (e/m_e) is 1836 times greater than (e/m_p). Under equal electric force, electrons accelerate 1836 times faster than protons!",
    "relatedIds": [
      "spec-charge-p",
      "field-accel-charge"
    ],
    "dimensions": "[M⁻¹ T I]",
    "isHighYield": true
  },
  {
    "id": "spec-charge-p",
    "name": "Specific Charge of the Proton and Alpha Particle",
    "module": "Electric Charge",
    "moduleId": 1,
    "category": "Charge-to-Mass Ratio",
    "type": "equation",
    "latex": "\\left(\\frac{q_p}{m_p}\\right) = 9.5788 \\times 10^{7}\\text{ C/kg}, \\quad \\left(\\frac{q_\\alpha}{m_\\alpha}\\right) = \\frac{2e}{4m_p} = \\frac{1}{2}\\left(\\frac{e}{m_p}\\right) \\approx 4.822 \\times 10^{7}\\text{ C/kg}",
    "description": "Comparative specific charges of proton, deuteron, and alpha particle for mass spectrometry and electric deflection problems.",
    "variables": [
      {
        "symbol": "q/m",
        "meaning": "Specific charge of ion or particle",
        "unit": "C/kg"
      }
    ],
    "validity": [
      "Nuclear rest masses: m_p ≈ 1 u, m_d ≈ 2 u, m_α ≈ 4 u"
    ],
    "signConvention": "All positive values.",
    "whenToUse": "To rank deflections, orbital radii, or accelerations of proton, deuteron, and alpha particles in identical fields.",
    "examInsight": "Ratio comparison for IISER: (q/m)_e : (q/m)_p : (q/m)_d : (q/m)_α = 1836 : 1 : 0.5 : 0.5.",
    "relatedIds": [
      "spec-charge-e",
      "field-accel-charge"
    ],
    "dimensions": "[M⁻¹ T I]",
    "isHighYield": true
  },
  {
    "id": "charge-mass-transfer",
    "name": "Mass Transfer During Static Charging",
    "module": "Electric Charge",
    "moduleId": 1,
    "category": "Charging Mechanics",
    "type": "equation",
    "latex": "\\Delta M = \\pm N m_e = \\pm \\left(\\frac{|Q|}{e}\\right) m_e",
    "description": "Whenever a body acquires net electrostatic charge by electron transfer, its physical rest mass changes by the mass of transferred electrons.",
    "variables": [
      {
        "symbol": "\\Delta M",
        "meaning": "Change in body mass",
        "unit": "kg"
      },
      {
        "symbol": "N",
        "meaning": "Number of electrons transferred",
        "unit": "dimensionless"
      },
      {
        "symbol": "m_e",
        "meaning": "Electron rest mass (9.109 × 10⁻³¹ kg)",
        "unit": "kg"
      },
      {
        "symbol": "Q",
        "meaning": "Net acquired charge",
        "unit": "C"
      }
    ],
    "validity": [
      "Charging by electronic transfer (rubbing, conduction, electron emission)",
      "Negligible for macroscopic weigh scales, but conceptually vital in IISER assertion-reason questions"
    ],
    "signConvention": "Negatively charged body gains mass (ΔM > 0); positively charged body loses mass (ΔM < 0).",
    "whenToUse": "To calculate the fractional mass change when a glass rod or ebonite rod is charged.",
    "examInsight": "A negatively charged metal sphere is strictly HEAVIER than an identical positively charged sphere by 2N m_e!",
    "relatedIds": [
      "elem-charge-def",
      "charge-quant-fund"
    ],
    "dimensions": "[M]",
    "isHighYield": true
  },
  {
    "id": "current-charge-integral",
    "name": "Electric Current Charge Integral",
    "module": "Electric Charge",
    "moduleId": 1,
    "category": "Charge Dynamics",
    "type": "equation",
    "latex": "Q = \\int_{t_1}^{t_2} I(t)\\,dt \\iff I(t) = \\frac{dQ}{dt}",
    "description": "Total charge transported across a conductor cross-section corresponds to the time integral of instantaneous electric current.",
    "variables": [
      {
        "symbol": "Q",
        "meaning": "Total charge transferred",
        "unit": "C"
      },
      {
        "symbol": "I(t)",
        "meaning": "Time-dependent current",
        "unit": "A (C/s)"
      },
      {
        "symbol": "t",
        "meaning": "Time interval",
        "unit": "s"
      }
    ],
    "validity": [
      "Continuous current waveforms I(t)",
      "Area under the I-t curve equals total charge transported"
    ],
    "signConvention": "Direction of conventional current is the direction of positive charge flow.",
    "whenToUse": "When current is a polynomial, exponential, or sinusoidal function of time.",
    "examInsight": "If I = α t + β t², integrate from 0 to t to find Q(t). If I is constant, Q = I Δt.",
    "relatedIds": [
      "elem-charge-def",
      "charge-quant-fund"
    ],
    "dimensions": "[T I]",
    "isHighYield": false
  },
  {
    "id": "cond-equil-interior",
    "name": "Electrostatic Field Inside an Isolated Conductor",
    "module": "Conductors and Insulators",
    "moduleId": 2,
    "category": "Electrostatic Equilibrium",
    "type": "theorem",
    "latex": "\\vec{E}_{\\text{inside}} = 0 \\quad (\\text{in static equilibrium})",
    "description": "Inside a conducting material under electrostatic equilibrium, the net electric field is strictly zero everywhere.",
    "variables": [
      {
        "symbol": "\\vec{E}_{\\text{inside}}",
        "meaning": "Electric field vector in interior metal bulk",
        "unit": "N/C or V/m"
      }
    ],
    "validity": [
      "Strictly true under static equilibrium (no steady currents flowing)",
      "Applies to solid conductors and conducting shells of arbitrary shape"
    ],
    "signConvention": "Interior field is identically zero regardless of external fields or exterior surface charges.",
    "whenToUse": "In proofs of cavity shielding, charge location, and potential constancy throughout a conductor.",
    "examInsight": "If E_inside were non-zero, free electrons would experience force F = -eE and accelerate, violating static equilibrium. Relaxation time is ~10⁻¹⁶ s.",
    "relatedIds": [
      "cond-surface-normal",
      "cond-cavity-shield"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "cond-surface-tangent",
    "name": "Zero Tangential Surface Field Condition",
    "module": "Conductors and Insulators",
    "moduleId": 2,
    "category": "Boundary Condition",
    "type": "theorem",
    "latex": "E_{\\parallel} = \\vec{E}_{\\text{surface}} \\cdot \\hat{t} = 0",
    "description": "The tangential component of the electric field at the surface of any conductor in electrostatic equilibrium must identically vanish.",
    "variables": [
      {
        "symbol": "E_{\\parallel}",
        "meaning": "Tangential electric field component",
        "unit": "N/C"
      },
      {
        "symbol": "\\hat{t}",
        "meaning": "Unit vector tangent to the surface",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Static equilibrium condition",
      "Guarantees that the surface of a conductor is an equipotential surface"
    ],
    "signConvention": "Electric field lines must intersect conductor surfaces strictly at 90° (normal).",
    "whenToUse": "To justify why field lines are perpendicular to metal surfaces and why equipotential lines parallel the surface.",
    "examInsight": "Because E_tangential = 0, no work is done moving a test charge between any two points on a conductor surface (W = q ∫ E_t dl = 0).",
    "relatedIds": [
      "cond-equil-interior",
      "lines-conductor-normal"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "cond-surface-normal",
    "name": "Electric Field Immediately Outside a Conductor",
    "module": "Conductors and Insulators",
    "moduleId": 2,
    "category": "Surface Field",
    "type": "core",
    "latex": "\\vec{E}_{\\text{surface}} = \\frac{\\sigma}{\\varepsilon_0}\\,\\hat{n}",
    "description": "The electric field immediately outside a charged conductor in static equilibrium is directed perpendicular to the surface with magnitude σ/ε₀.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector immediately outside surface",
        "unit": "N/C or V/m"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Local surface charge density",
        "unit": "C/m²"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Permittivity of free space",
        "unit": "F/m"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Outward unit normal vector to surface",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Immediately adjacent to conducting surface in vacuum/air",
      "If immersed in dielectric of constant K, E = σ / (K ε₀)"
    ],
    "signConvention": "Points outward if σ > 0; points inward toward surface if σ < 0.",
    "whenToUse": "To find local electric field just outside any irregularly shaped or planar charged conductor.",
    "examInsight": "Crucial IISER trap: For an isolated non-conducting sheet, E = σ/(2ε₀). For a conductor surface, E = σ/ε₀ (twice as strong because interior field is zero!).",
    "relatedIds": [
      "cond-equil-interior",
      "gauss-app-conductor",
      "gauss-app-sheet"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "cond-elec-pressure",
    "name": "Electrostatic Mechanical Pressure on Conductor Surface",
    "module": "Conductors and Insulators",
    "moduleId": 2,
    "category": "Mechanical Effect",
    "type": "equation",
    "latex": "P_e = \\frac{dF}{dA} = \\frac{1}{2}\\varepsilon_0 E^2 = \\frac{\\sigma^2}{2\\varepsilon_0}",
    "description": "Outward mechanical electrostatic stress experienced by charged surface elements due to self-repulsion of surface charges.",
    "variables": [
      {
        "symbol": "P_e",
        "meaning": "Electrostatic pressure",
        "unit": "N/m² or Pa"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Local surface charge density",
        "unit": "C/m²"
      },
      {
        "symbol": "E",
        "meaning": "Local surface electric field (σ/ε₀)",
        "unit": "N/C"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Permittivity of vacuum",
        "unit": "F/m"
      }
    ],
    "validity": [
      "Applies to conducting surfaces carrying surface charge σ",
      "Directed everywhere OUTWARD along the local normal, regardless of whether σ is positive or negative!"
    ],
    "signConvention": "Because σ² is always positive, electrostatic pressure is always TENSILE (outward pulling).",
    "whenToUse": "In charged soap bubble equilibrium (P_internal + P_e = P_atm + 4T/R) and exploding charged drop problems.",
    "examInsight": "Factor of 1/2 arises because the charge element dq does not exert a force on itself; the field acting on dq is E_other = σ/(2ε₀).",
    "relatedIds": [
      "cond-surface-normal"
    ],
    "dimensions": "[M L⁻¹ T⁻²]",
    "isHighYield": true
  },
  {
    "id": "cond-curv-density",
    "name": "Surface Charge Density Curvature Law",
    "module": "Conductors and Insulators",
    "moduleId": 2,
    "category": "Geometry Dependence",
    "type": "rule",
    "latex": "\\sigma \\propto \\frac{1}{R_{\\text{curv}}} \\iff \\sigma_1 R_1 = \\sigma_2 R_2 = \\text{constant}",
    "description": "On an isolated charged conductor of non-spherical shape, surface charge accumulates most densely at sharp corners and pointed tips with small radii of curvature.",
    "variables": [
      {
        "symbol": "\\sigma",
        "meaning": "Surface charge density at a given surface patch",
        "unit": "C/m²"
      },
      {
        "symbol": "R_{\\text{curv}}",
        "meaning": "Local principal radius of curvature",
        "unit": "m"
      }
    ],
    "validity": [
      "Conductor in electrostatic equilibrium at uniform electric potential V",
      "Derived from two connected conducting spheres at equal potential (V = k Q₁/R₁ = k Q₂/R₂)"
    ],
    "signConvention": "Smaller radius of curvature → higher charge density and higher electric field.",
    "whenToUse": "To explain corona discharge, action of points, lightning arresters, and field emission microscopes.",
    "examInsight": "At a needle tip (R → 0), σ and E become extremely high (> 3 × 10⁶ V/m), ionizing surrounding air and creating a corona discharge.",
    "relatedIds": [
      "cond-surface-normal",
      "contact-unequal-spheres"
    ],
    "dimensions": "[L⁻² T I]",
    "isHighYield": true
  },
  {
    "id": "cond-cavity-shield",
    "name": "Faraday Cage Electrostatic Shielding Law",
    "module": "Conductors and Insulators",
    "moduleId": 2,
    "category": "Shielding",
    "type": "theorem",
    "latex": "\\vec{E}_{\\text{cavity}} = 0 \\quad (\\text{for empty uncharged cavity in conductor})",
    "description": "The electric field inside a hollow uncharged cavity scooped out of a conducting body is identically zero, completely isolated from external electrostatic fields.",
    "variables": [
      {
        "symbol": "\\vec{E}_{\\text{cavity}}",
        "meaning": "Electric field inside cavity",
        "unit": "N/C"
      }
    ],
    "validity": [
      "True for any shape of cavity and external field strength",
      "Requires NO isolated charge to be placed inside the cavity"
    ],
    "signConvention": "If an external field is applied, induced charges on outer conductor surface cancel external field in cavity.",
    "whenToUse": "To shield sensitive electronic instruments, explain why cars/airplanes protect against lightning.",
    "examInsight": "IISER Trap: Shielding works from OUTSIDE to INSIDE. If a charge +q is placed INSIDE the cavity, its field penetrates outside via induced charges!",
    "relatedIds": [
      "cond-equil-interior",
      "cond-cavity-induced"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "cond-cavity-induced",
    "name": "Conductor Cavity Charge Induction Law",
    "module": "Conductors and Insulators",
    "moduleId": 2,
    "category": "Charge Induction",
    "type": "conservation",
    "latex": "q_{\\text{inner surface}} = -q_{\\text{enclosed}}, \\quad q_{\\text{outer surface}} = q_{\\text{conductor initial}} + q_{\\text{enclosed}}",
    "description": "A charge +q enclosed within a cavity of an isolated conductor induces an exact charge of -q on the cavity walls and sheds +q onto the outer surface.",
    "variables": [
      {
        "symbol": "q_{\\text{inner surface}}",
        "meaning": "Induced charge on cavity inner boundary",
        "unit": "C"
      },
      {
        "symbol": "q_{\\text{enclosed}}",
        "meaning": "Point charge placed inside cavity",
        "unit": "C"
      },
      {
        "symbol": "q_{\\text{outer surface}}",
        "meaning": "Total charge residing on outer conductor surface",
        "unit": "C"
      }
    ],
    "validity": [
      "Derived by drawing Gaussian surface entirely inside the metal bulk where E = 0",
      "Regardless of cavity position (centered or eccentric), inner induced charge is strictly -q"
    ],
    "signConvention": "Inner surface charge sign is opposite to enclosed charge; outer surface receives same sign.",
    "whenToUse": "In concentric spherical shell questions with nested charges and earthing.",
    "examInsight": "If outer surface is grounded (earthed), q_outer drops to 0, but q_inner remains strictly -q!",
    "relatedIds": [
      "cond-cavity-shield",
      "gauss-integral-law"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "charge-additivity",
    "name": "Scalar Additivity of Electric Charges",
    "module": "Basic Properties of Electric Charge",
    "moduleId": 3,
    "category": "Basic Property",
    "type": "rule",
    "latex": "Q_{\\text{net}} = \\sum_{i=1}^N q_i = q_1 + q_2 + \\dots + q_N",
    "description": "Electric charge is a real scalar physical quantity. The net charge of a discrete system is the algebraic sum of all constituent charges.",
    "variables": [
      {
        "symbol": "Q_{\\text{net}}",
        "meaning": "Total system net charge",
        "unit": "C"
      },
      {
        "symbol": "q_i",
        "meaning": "Individual signed point charge",
        "unit": "C"
      }
    ],
    "validity": [
      "Universal for all charge configurations",
      "Scalar addition: no vector direction or coordinate angle involved"
    ],
    "signConvention": "Sum must strictly incorporate positive (+) and negative (-) signs.",
    "whenToUse": "Finding the total charge of a molecule, ion, or assembly of charged bodies.",
    "examInsight": "Never resolve charges into x and y components during addition! Force and electric field are vectors, but charge itself is purely scalar.",
    "relatedIds": [
      "charge-conservation",
      "multi-superposition"
    ],
    "dimensions": "[T I]",
    "isHighYield": false
  },
  {
    "id": "charge-conservation",
    "name": "Universal Law of Charge Conservation",
    "module": "Basic Properties of Electric Charge",
    "moduleId": 3,
    "category": "Conservation Principle",
    "type": "conservation",
    "latex": "\\sum Q_{\\text{initial}} = \\sum Q_{\\text{final}} \\iff \\frac{\\partial \\rho}{\\partial t} + \\nabla \\cdot \\vec{J} = 0",
    "description": "In any isolated physical or chemical process, the total net electric charge remains invariant over time.",
    "variables": [
      {
        "symbol": "\\rho",
        "meaning": "Local charge density",
        "unit": "C/m³"
      },
      {
        "symbol": "\\vec{J}",
        "meaning": "Current density vector",
        "unit": "A/m²"
      }
    ],
    "validity": [
      "Universal symmetry of the Universe, linked to global U(1) gauge symmetry by Noether's theorem",
      "Holds in subatomic particle creation/annihilation and nuclear beta decay"
    ],
    "signConvention": "Creation/annihilation of particles always occurs in neutral particle-antiparticle pairs (e⁺ + e⁻ ↔ 2γ).",
    "whenToUse": "Balancing nuclear reactions, charge-sharing upon contact, and capacitor circuit charging.",
    "examInsight": "Individual particles may be created or destroyed, but algebraic net charge ΔQ is strictly ZERO in all reference frames.",
    "relatedIds": [
      "charge-additivity",
      "contact-charge-sharing"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "charge-quantization",
    "name": "Charge Quantization Condition",
    "module": "Basic Properties of Electric Charge",
    "moduleId": 3,
    "category": "Quantization",
    "type": "core",
    "latex": "Q = n e, \\quad n = 0, \\pm 1, \\pm 2, \\dots",
    "description": "All experimentally observable free electric charges are integer multiples of the elementary electronic charge e.",
    "variables": [
      {
        "symbol": "Q",
        "meaning": "Observable electric charge",
        "unit": "C"
      },
      {
        "symbol": "n",
        "meaning": "Quantization integer",
        "unit": "dimensionless"
      },
      {
        "symbol": "e",
        "meaning": "Elementary charge unit (1.602 × 10⁻¹⁹ C)",
        "unit": "C"
      }
    ],
    "validity": [
      "Holds for all stable, free, isolated particles in vacuum or matter",
      "Quarks have fractional charges (±1/3 e, ±2/3 e) but cannot exist as isolated free particles"
    ],
    "signConvention": "n > 0 for deficit of electrons; n < 0 for excess of electrons.",
    "whenToUse": "To verify if a given charge value (e.g. 2.4 × 10⁻¹⁹ C) is physically possible for an isolated body.",
    "examInsight": "To check if a charge Q is physically permissible, divide Q by e: n = Q/e. If n is NOT an exact integer, that charge cannot exist in nature!",
    "relatedIds": [
      "elem-charge-def",
      "charge-quant-fund"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "charge-invariance",
    "name": "Relativistic Velocity Invariance of Charge",
    "module": "Basic Properties of Electric Charge",
    "moduleId": 3,
    "category": "Relativistic Property",
    "type": "theorem",
    "latex": "q(v) = q_0 \\quad (\\text{independent of particle velocity } v)",
    "description": "Electric charge is a Lorentz-invariant scalar. Its measured magnitude does not change when a particle moves at relativistic speeds.",
    "variables": [
      {
        "symbol": "q(v)",
        "meaning": "Charge measured in frame where particle moves at speed v",
        "unit": "C"
      },
      {
        "symbol": "q_0",
        "meaning": "Rest frame charge",
        "unit": "C"
      }
    ],
    "validity": [
      "Holds identically from v = 0 up to v → c",
      "Contrasts sharply with relativistic mass: m(v) = γ m₀"
    ],
    "signConvention": "Charge is unaffected by Lorentz transformations.",
    "whenToUse": "In conceptual questions comparing mass and charge properties under relativistic motion.",
    "examInsight": "Charge is velocity invariant, but charge density ρ = dq/dV increases with velocity by factor γ due to length contraction of volume element dV!",
    "relatedIds": [
      "elem-charge-def",
      "charge-conservation"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "contact-charge-sharing",
    "name": "Identical Conducting Spheres Contact Charge Sharing",
    "module": "Basic Properties of Electric Charge",
    "moduleId": 3,
    "category": "Charge Sharing",
    "type": "equation",
    "latex": "q' = \\frac{q_1 + q_2}{2}",
    "description": "When two identical conducting spheres carrying initial charges q₁ and q₂ are brought into physical contact, they share net charge equally by symmetry.",
    "variables": [
      {
        "symbol": "q'",
        "meaning": "Final charge on each identical sphere after separation",
        "unit": "C"
      },
      {
        "symbol": "q_1, q_2",
        "meaning": "Initial charges on spheres before contact",
        "unit": "C"
      }
    ],
    "validity": [
      "Spheres must be identical in size, geometry, and material (R₁ = R₂)",
      "System must remain isolated from ground and other conductors during contact"
    ],
    "signConvention": "Initial charges q₁ and q₂ must be substituted with their algebraic signs.",
    "whenToUse": "Classic three-sphere Coulomb problems where neutral sphere C touches A, then touches B, then is removed.",
    "examInsight": "If an uncharged identical sphere C touches A (charge q), both get q/2. If C then touches B (charge q), final charges are: q_B = q_C = (q/2 + q)/2 = 3q/4.",
    "relatedIds": [
      "contact-unequal-spheres",
      "coulomb-scalar"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "contact-unequal-spheres",
    "name": "Unequal Conducting Spheres Charge Sharing by Radii",
    "module": "Basic Properties of Electric Charge",
    "moduleId": 3,
    "category": "Charge Sharing",
    "type": "equation",
    "latex": "q_1' = \\left(\\frac{R_1}{R_1 + R_2}\\right)(q_1 + q_2), \\quad q_2' = \\left(\\frac{R_2}{R_1 + R_2}\\right)(q_1 + q_2)",
    "description": "When two conducting spheres of unequal radii R₁ and R₂ are connected by a thin conducting wire, charge redistributes until potentials equalize (V₁ = V₂).",
    "variables": [
      {
        "symbol": "q_1', q_2'",
        "meaning": "Final charges after electrical contact",
        "unit": "C"
      },
      {
        "symbol": "R_1, R_2",
        "meaning": "Radii of the two conducting spheres",
        "unit": "m"
      }
    ],
    "validity": [
      "Spheres sufficiently far apart that induction between them is negligible",
      "Connecting wire has negligible capacitance"
    ],
    "signConvention": "Redistributes proportionally to capacitance C = 4πε₀R.",
    "whenToUse": "When unequal spheres or droplets touch or coalesce.",
    "examInsight": "Final surface charge densities satisfy: σ₁/σ₂ = (q₁'/R₁²) / (q₂'/R₂²) = R₂/R₁. The smaller sphere carries a HIGHER surface charge density!",
    "relatedIds": [
      "contact-charge-sharing",
      "cond-curv-density"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "coulomb-scalar",
    "name": "Coulomb's Law Scalar Inverse-Square Formulation",
    "module": "Coulomb's Law",
    "moduleId": 4,
    "category": "Inverse-Square Law",
    "type": "core",
    "latex": "F = k_e \\frac{|q_1 q_2|}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{r^2}",
    "description": "The electrostatic force between two stationary point charges is directly proportional to the product of charges and inversely proportional to the square of their separation.",
    "variables": [
      {
        "symbol": "F",
        "meaning": "Magnitude of electrostatic force",
        "unit": "N"
      },
      {
        "symbol": "k_e",
        "meaning": "Coulomb constant (8.98755 × 10⁹ N·m²/C²)",
        "unit": "N·m²/C²"
      },
      {
        "symbol": "q_1, q_2",
        "meaning": "Point charge magnitudes",
        "unit": "C"
      },
      {
        "symbol": "r",
        "meaning": "Center-to-center distance between charges",
        "unit": "m"
      }
    ],
    "validity": [
      "Strictly valid for point charges at rest (electrostatics)",
      "Valid for spherically symmetric charge distributions at distances outside their radii",
      "Breakdown distance: subatomic scale where strong nuclear forces dominate (r < 10⁻¹⁵ m)"
    ],
    "signConvention": "Like charges (++, --) repel; unlike charges (+-) attract. Scalar form uses absolute values.",
    "whenToUse": "To calculate the magnitude of force between two localized charges in vacuum or air.",
    "examInsight": "Force is an inverse-square law: doubling r reduces F by a factor of 4. Tripling r reduces F by a factor of 9.",
    "relatedIds": [
      "coulomb-vector",
      "coulomb-dielectric",
      "coulomb-newton3"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "coulomb-vector",
    "name": "Coulomb's Law Full Vector Formulation",
    "module": "Coulomb's Law",
    "moduleId": 4,
    "category": "Vector Formulation",
    "type": "core",
    "latex": "\\vec{F}_{12} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{|\\vec{r}_1 - \\vec{r}_2|^3}(\\vec{r}_1 - \\vec{r}_2) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r_{12}^2}\\,\\hat{r}_{12}",
    "description": "Exact vector force exerted on charge q₁ by charge q₂, automatically encoding both magnitude and direction according to charge signs.",
    "variables": [
      {
        "symbol": "\\vec{F}_{12}",
        "meaning": "Force exerted ON charge 1 BY charge 2",
        "unit": "N"
      },
      {
        "symbol": "\\vec{r}_1, \\vec{r}_2",
        "meaning": "Position vectors of charges 1 and 2 from origin",
        "unit": "m"
      },
      {
        "symbol": "\\hat{r}_{12}",
        "meaning": "Unit vector pointing from charge 2 toward charge 1",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Any Cartesian, cylindrical, or spherical coordinate system",
      "Position vectors must be measured from a common origin"
    ],
    "signConvention": "Plug in signed values of q₁ and q₂ directly! If q₁q₂ > 0, F⃗₁₂ is parallel to r̂₁₂ (repulsive). If q₁q₂ < 0, F⃗₁₂ is antiparallel (attractive).",
    "whenToUse": "For 2D and 3D multi-charge setups where components (x, y, z) are required.",
    "examInsight": "Notice the denominator has power 3 when multiplied by vector (r⃗₁ - r⃗₂), but power 2 when multiplied by unit vector r̂₁₂!",
    "relatedIds": [
      "coulomb-scalar",
      "coulomb-newton3",
      "multi-superposition"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "coulomb-newton3",
    "name": "Newton's Third Law Action-Reaction Parity",
    "module": "Coulomb's Law",
    "moduleId": 4,
    "category": "Newtonian Parity",
    "type": "theorem",
    "latex": "\\vec{F}_{12} = -\\vec{F}_{21} \\implies |\\vec{F}_{12}| = |\\vec{F}_{21}|",
    "description": "The electrostatic force that charge 1 exerts on charge 2 is equal in magnitude and opposite in direction to the force charge 2 exerts on charge 1.",
    "variables": [
      {
        "symbol": "\\vec{F}_{12}",
        "meaning": "Force on 1 due to 2",
        "unit": "N"
      },
      {
        "symbol": "\\vec{F}_{21}",
        "meaning": "Force on 2 due to 1",
        "unit": "N"
      }
    ],
    "validity": [
      "Strictly valid in electrostatics (charges at rest)",
      "Both forces act along the line joining the centers of the two charges (central forces)"
    ],
    "signConvention": "Forces form an action-reaction pair acting on two different bodies.",
    "whenToUse": "When comparing forces between unequal charges (e.g., +100 μC and +1 μC).",
    "examInsight": "High-yield IISER trap: A charge of +100 μC and a charge of +1 μC exert EXACTLY THE SAME magnitude of force on each other (1:1 ratio)!",
    "relatedIds": [
      "coulomb-vector"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "coulomb-dielectric",
    "name": "Coulomb Force in a Linear Homogeneous Dielectric Medium",
    "module": "Coulomb's Law",
    "moduleId": 4,
    "category": "Dielectric Media",
    "type": "equation",
    "latex": "F_{\\text{med}} = \\frac{F_{\\text{vac}}}{\\varepsilon_r} = \\frac{F_{\\text{vac}}}{K} = \\frac{1}{4\\pi\\varepsilon}\\frac{|q_1 q_2|}{r^2} = \\frac{1}{4\\pi K \\varepsilon_0}\\frac{|q_1 q_2|}{r^2}",
    "description": "Immersion of charges in a dielectric medium of relative permittivity K reduces the net electrostatic force between them by factor K due to medium polarization.",
    "variables": [
      {
        "symbol": "F_{\\text{med}}",
        "meaning": "Electrostatic force in dielectric medium",
        "unit": "N"
      },
      {
        "symbol": "F_{\\text{vac}}",
        "meaning": "Electrostatic force in vacuum at same separation",
        "unit": "N"
      },
      {
        "symbol": "K = \\varepsilon_r",
        "meaning": "Dielectric constant (relative permittivity)",
        "unit": "dimensionless (K ≥ 1)"
      },
      {
        "symbol": "\\varepsilon = K \\varepsilon_0",
        "meaning": "Absolute permittivity of medium",
        "unit": "F/m"
      }
    ],
    "validity": [
      "Homogeneous, isotropic, linear dielectric infinite medium",
      "For conductors, K → ∞, so F_med → 0 (complete screening)"
    ],
    "signConvention": "Force is always reduced compared to vacuum (K > 1 for all physical matter).",
    "whenToUse": "Calculating forces when charges are submerged in water (K = 80), oil (K = 2), or mica (K = 6).",
    "examInsight": "In water (K ≈ 80), Coulomb force drops to 1/80th of its vacuum value. This is why NaCl dissolves into free Na⁺ and Cl⁻ ions in water!",
    "relatedIds": [
      "coulomb-scalar",
      "coulomb-slab-distance"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "coulomb-ratio-gravity",
    "name": "Ratio of Electrostatic to Gravitational Force for Subatomic Pairs",
    "module": "Coulomb's Law",
    "moduleId": 4,
    "category": "Fundamental Forces",
    "type": "equation",
    "latex": "\\frac{F_e}{F_g} = \\frac{k_e e^2}{G m_1 m_2} \\implies \\begin{cases} \\approx 4.17 \\times 10^{42} & (e^--e^-) \\\\ \\approx 2.27 \\times 10^{39} & (e^--p^+) \\\\ \\approx 1.24 \\times 10^{36} & (p^+-p^+) \\end{cases}",
    "description": "Comparison between Coulomb repulsion and Newtonian gravitational attraction for fundamental particle pairs.",
    "variables": [
      {
        "symbol": "F_e / F_g",
        "meaning": "Dimensionless ratio of forces",
        "unit": "dimensionless"
      },
      {
        "symbol": "G",
        "meaning": "Newtonian gravitational constant (6.674 × 10⁻¹¹ N·m²/kg²)",
        "unit": "N·m²/kg²"
      }
    ],
    "validity": [
      "Independent of separation distance r because both are inverse-square laws (r² cancels out)"
    ],
    "signConvention": "Electrostatic force can be attractive or repulsive; gravitational force is strictly attractive.",
    "whenToUse": "In IISER reasoning questions asking why gravity can be neglected in atomic and molecular physics.",
    "examInsight": "Notice that distance r does not appear in the ratio! The ratio of Fe to Fg is an intrinsic constant for any given pair of particles.",
    "relatedIds": [
      "coulomb-scalar"
    ],
    "dimensions": "[1]",
    "isHighYield": true
  },
  {
    "id": "coulomb-slab-distance",
    "name": "Effective Vacuum Distance for Partially Filled Dielectric Slab",
    "module": "Coulomb's Law",
    "moduleId": 4,
    "category": "Dielectric Slab",
    "type": "equation",
    "latex": "r_{\\text{eff}} = (r - t) + t\\sqrt{K} \\implies F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{\\left[(r - t) + t\\sqrt{K}\\right]^2}",
    "description": "When a dielectric slab of thickness t and dielectric constant K is inserted between two charges separated by total distance r in air, the effective vacuum distance is r_eff.",
    "variables": [
      {
        "symbol": "r_{\\text{eff}}",
        "meaning": "Equivalent vacuum separation",
        "unit": "m"
      },
      {
        "symbol": "r",
        "meaning": "Total physical distance between charges",
        "unit": "m"
      },
      {
        "symbol": "t",
        "meaning": "Thickness of dielectric slab (t ≤ r)",
        "unit": "m"
      },
      {
        "symbol": "K",
        "meaning": "Dielectric constant of slab",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Planar dielectric slab placed perpendicular to line joining charges",
      "If slab fills entire region (t = r), r_eff = r√K, giving F = F_vac / K"
    ],
    "signConvention": "Because K > 1, r_eff > r, so the force is reduced.",
    "whenToUse": "Whenever a glass or mica slab of finite thickness t is introduced between two charges in air.",
    "examInsight": "A dielectric of thickness t acts like a vacuum layer of thickness t√K. If a metal plate of thickness t is inserted (K → ∞), r_eff = r - t.",
    "relatedIds": [
      "coulomb-dielectric"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "coulomb-hanging-pendulum",
    "name": "Suspended Charged Pith Balls Equilibrium Separation",
    "module": "Coulomb's Law",
    "moduleId": 4,
    "category": "Equilibrium",
    "type": "equation",
    "latex": "x = \\left(\\frac{q^2 L}{2\\pi\\varepsilon_0 m g}\\right)^{1/3} \\iff \\tan\\theta = \\frac{F_e}{m g} = \\frac{k_e q^2}{m g x^2}",
    "description": "Equilibrium separation x between two identical small balls of mass m and charge q suspended by light insulating strings of length L from a common point.",
    "variables": [
      {
        "symbol": "x",
        "meaning": "Equilibrium distance between balls",
        "unit": "m"
      },
      {
        "symbol": "L",
        "meaning": "String length",
        "unit": "m"
      },
      {
        "symbol": "m",
        "meaning": "Mass of each ball",
        "unit": "kg"
      },
      {
        "symbol": "q",
        "meaning": "Charge on each ball",
        "unit": "C"
      },
      {
        "symbol": "\\theta",
        "meaning": "Semi-vertical angle with vertical",
        "unit": "rad"
      }
    ],
    "validity": [
      "Small angle approximation: sin θ ≈ tan θ ≈ x / (2L)",
      "Identical strings and identical balls"
    ],
    "signConvention": "Equilibrium of horizontal forces: T sin θ = F_e; vertical: T cos θ = mg.",
    "whenToUse": "Suspended pendulum problems in air and when immersed in a liquid dielectric.",
    "examInsight": "If system is immersed in a liquid of density d and dielectric K, and θ remains unchanged: K = ρ / (ρ - d), where ρ is ball density!",
    "relatedIds": [
      "coulomb-scalar"
    ],
    "dimensions": "[L]",
    "isHighYield": true
  },
  {
    "id": "coulomb-permittivity-val",
    "name": "Vacuum Permittivity and Coulomb Constant Values",
    "module": "Coulomb's Law",
    "moduleId": 4,
    "category": "Fundamental Constant",
    "type": "core",
    "latex": "k_e = \\frac{1}{4\\pi\\varepsilon_0} \\approx 8.98755 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2, \\quad \\varepsilon_0 \\approx 8.8541878 \\times 10^{-12}\\text{ F/m}",
    "description": "Precise values and dimensions of Coulomb's electrostatic constant and the electric permittivity of free space.",
    "variables": [
      {
        "symbol": "k_e",
        "meaning": "Coulomb electrostatic constant",
        "unit": "N·m²/C²"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Permittivity of vacuum",
        "unit": "C²/(N·m²) or F/m"
      }
    ],
    "validity": [
      "Exact relationship with speed of light: c = 1 / √(μ₀ ε₀)",
      "Vacuum constants of the standard SI system"
    ],
    "signConvention": "Always positive constants.",
    "whenToUse": "Numerical substitutions in electrostatics problems.",
    "examInsight": "Dimensions: [ε₀] = [M⁻¹ L⁻³ T⁴ I²]. Dimensions of [k_e] = [M L³ T⁻⁴ I⁻²]. Extremely common in dimensional analysis questions!",
    "relatedIds": [
      "coulomb-scalar"
    ],
    "dimensions": "[M⁻¹ L⁻³ T⁴ I²]",
    "isHighYield": true
  },
  {
    "id": "multi-superposition",
    "name": "Principle of Superposition for Electrostatic Forces",
    "module": "Forces Between Multiple Charges",
    "moduleId": 5,
    "category": "Superposition",
    "type": "theorem",
    "latex": "\\vec{F}_{\\text{net}, 1} = \\sum_{j=2}^N \\vec{F}_{1j} = \\frac{q_1}{4\\pi\\varepsilon_0}\\sum_{j=2}^N \\frac{q_j}{|\\vec{r}_1 - \\vec{r}_j|^3}(\\vec{r}_1 - \\vec{r}_j)",
    "description": "The net electrostatic force on any one charge in a multi-charge system is the vector sum of individual forces exerted on it by all other charges, each computed independently.",
    "variables": [
      {
        "symbol": "\\vec{F}_{\\text{net}, 1}",
        "meaning": "Net resultant force vector on charge 1",
        "unit": "N"
      },
      {
        "symbol": "\\vec{F}_{1j}",
        "meaning": "Force on 1 due to j alone",
        "unit": "N"
      }
    ],
    "validity": [
      "Linearity of Maxwell's equations in vacuum and linear media",
      "Presence of other charges does NOT modify the pairwise force between any two charges"
    ],
    "signConvention": "Vector addition: must resolve into components or use vector geometry.",
    "whenToUse": "Any system containing 3 or more discrete point charges.",
    "examInsight": "The force between q₁ and q₂ is COMPLETELY INDEPENDENT of the presence of q₃. Only the NET force on q₁ changes when q₃ is introduced.",
    "relatedIds": [
      "coulomb-vector",
      "multi-cartesian"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "multi-cartesian",
    "name": "Cartesian Force Component Resolution",
    "module": "Forces Between Multiple Charges",
    "moduleId": 5,
    "category": "Component Resolution",
    "type": "equation",
    "latex": "F_x = \\sum_{i=1}^N F_i \\cos\\theta_i, \\quad F_y = \\sum_{i=1}^N F_i \\sin\\theta_i \\implies F_{\\text{net}} = \\sqrt{F_x^2 + F_y^2}, \\quad \\tan\\phi = \\frac{F_y}{F_x}",
    "description": "Standard Cartesian method for summing 2D non-collinear electrostatic forces acting on a test charge.",
    "variables": [
      {
        "symbol": "F_x, F_y",
        "meaning": "Resultant Cartesian force components",
        "unit": "N"
      },
      {
        "symbol": "F_{\\text{net}}",
        "meaning": "Magnitude of resultant force",
        "unit": "N"
      },
      {
        "symbol": "\\phi",
        "meaning": "Angle of resultant force vector with positive x-axis",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Coplanar multi-charge systems (triangles, squares, coordinate planes)"
    ],
    "signConvention": "Angles measured counterclockwise from positive x-axis.",
    "whenToUse": "Charges placed at vertices of triangles, rectangles, or squares.",
    "examInsight": "Always exploit symmetry before calculating! Symmetric components frequently cancel to zero, cutting computation in half.",
    "relatedIds": [
      "multi-superposition",
      "multi-polygon-centroid"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": false
  },
  {
    "id": "multi-collinear-null",
    "name": "Collinear Two-Charge Neutral Equilibrium Point",
    "module": "Forces Between Multiple Charges",
    "moduleId": 5,
    "category": "Equilibrium Point",
    "type": "equation",
    "latex": "x_{\\text{null}} = \\frac{d}{1 + \\sqrt{\\frac{q_2}{q_1}}} \\quad (\\text{like charges}), \\quad x_{\\text{null}} = \\frac{d}{\\sqrt{\\frac{q_2}{q_1}} - 1} \\quad (\\text{unlike charges, } |q_2| > |q_1|)",
    "description": "Position along the line joining two charges where a third charge experiences zero net electrostatic force (neutral point).",
    "variables": [
      {
        "symbol": "x_{\\text{null}}",
        "meaning": "Distance of null point from smaller charge q₁",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Separation distance between q₁ and q₂",
        "unit": "m"
      },
      {
        "symbol": "q_1, q_2",
        "meaning": "Magnitudes of the two source charges",
        "unit": "C"
      }
    ],
    "validity": [
      "For LIKE charges: null point lies strictly BETWEEN the charges",
      "For UNLIKE charges: null point lies OUTSIDE the charges, on the side of the SMALLER magnitude charge"
    ],
    "signConvention": "x is measured from the charge q₁.",
    "whenToUse": "Locating where a third charge q₀ can be placed in equilibrium.",
    "examInsight": "The equilibrium of the third charge does NOT depend on its magnitude or sign q₀! It depends solely on q₁, q₂, and d.",
    "relatedIds": [
      "multi-three-charge-equil",
      "multi-superposition"
    ],
    "dimensions": "[L]",
    "isHighYield": true
  },
  {
    "id": "multi-three-charge-equil",
    "name": "Complete Three-Charge Collinear Equilibrium",
    "module": "Forces Between Multiple Charges",
    "moduleId": 5,
    "category": "System Equilibrium",
    "type": "equation",
    "latex": "q_3 = -\\frac{q_1 q_2}{(\\sqrt{q_1} + \\sqrt{q_2})^2} \\implies \\text{For identical } q_1 = q_2 = q:\\; q_3 = -\\frac{q}{4} \\text{ at } x = \\frac{d}{2}",
    "description": "Condition under which ALL THREE charges in a collinear system are simultaneously in electrostatic equilibrium (net force on every charge is zero).",
    "variables": [
      {
        "symbol": "q_3",
        "meaning": "Magnitude and sign of central balancing charge",
        "unit": "C"
      },
      {
        "symbol": "q_1, q_2",
        "meaning": "Fixed end charges",
        "unit": "C"
      },
      {
        "symbol": "d",
        "meaning": "Distance between q₁ and q₂",
        "unit": "m"
      }
    ],
    "validity": [
      "All three charges must be collinear",
      "q₃ must be located between q₁ and q₂ and must have the OPPOSITE sign to q₁ and q₂"
    ],
    "signConvention": "If q₁ and q₂ are positive, q₃ must be negative.",
    "whenToUse": "When the problem states: 'Find value, sign, and position of q₃ such that the ENTIRE system is in equilibrium.'",
    "examInsight": "High-yield standard problem: For two equal charges +q at distance d, the third charge MUST be -q/4 placed at d/2. The equilibrium is UNSTABLE.",
    "relatedIds": [
      "multi-collinear-null",
      "multi-earnshaw-theorem"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "multi-polygon-centroid",
    "name": "Regular Polygon Centroid Symmetry Cancellation",
    "module": "Forces Between Multiple Charges",
    "moduleId": 5,
    "category": "Symmetry Principle",
    "type": "theorem",
    "latex": "\\vec{F}_{\\text{centroid}} = \\sum_{k=1}^N \\vec{F}_k = 0, \\quad \\vec{E}_{\\text{centroid}} = 0",
    "description": "If identical charges +q are placed at all N vertices of any regular polygon (equilateral triangle, square, hexagon, etc.), the net electrostatic force and field at the geometric centroid is strictly zero.",
    "variables": [
      {
        "symbol": "\\vec{F}_{\\text{centroid}}",
        "meaning": "Net force on a test charge placed at centroid",
        "unit": "N"
      },
      {
        "symbol": "N",
        "meaning": "Number of vertices of regular polygon",
        "unit": "dimensionless (N ≥ 3)"
      }
    ],
    "validity": [
      "Polygon must be regular (equal sides and equal interior angles)",
      "Charges at all vertices must be strictly identical in magnitude and sign"
    ],
    "signConvention": "Holds for any test charge q₀ placed at centroid (positive, negative, or neutral).",
    "whenToUse": "Centroid problems with triangles, squares, pentagons, hexagons, and cubes.",
    "examInsight": "Pure symmetry! Zero calculation is required for complete identical sets.",
    "relatedIds": [
      "multi-polygon-missing",
      "field-point-charge"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "multi-polygon-missing",
    "name": "Centroid Force with One Missing Vertex Charge",
    "module": "Forces Between Multiple Charges",
    "moduleId": 5,
    "category": "Superposition Trick",
    "type": "equation",
    "latex": "\\vec{F}_{\\text{remaining}} = -\\vec{F}_{\\text{missing}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q q_0}{R^2}\\,(-\\hat{r}_{\\text{missing}})",
    "description": "If one charge is removed from a set of N identical vertex charges, the net force on the centroid equals the negative of the force that the missing charge would have exerted.",
    "variables": [
      {
        "symbol": "\\vec{F}_{\\text{remaining}}",
        "meaning": "Net force due to remaining N-1 charges",
        "unit": "N"
      },
      {
        "symbol": "\\vec{F}_{\\text{missing}}",
        "meaning": "Force that the missing charge exerted",
        "unit": "N"
      },
      {
        "symbol": "R",
        "meaning": "Distance from centroid to vertex",
        "unit": "m"
      }
    ],
    "validity": [
      "Derived from: F_remaining + F_missing = F_total = 0"
    ],
    "signConvention": "Points directly AWAY from the vacant vertex (if vertex held +q and centroid holds +q₀).",
    "whenToUse": "5 charges at 6 vertices of a regular hexagon, or 3 charges at 4 corners of a square.",
    "examInsight": "Superposition shortcut: Do NOT sum the 5 forces! The answer is simply equal in magnitude to ONE charge at distance R, directed toward the empty corner.",
    "relatedIds": [
      "multi-polygon-centroid"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "multi-earnshaw-theorem",
    "name": "Earnshaw's Electrostatic Instability Theorem",
    "module": "Forces Between Multiple Charges",
    "moduleId": 5,
    "category": "Stability Theorem",
    "type": "theorem",
    "latex": "\\nabla \\cdot \\vec{E} = 0 \\implies \\nabla^2 V = 0 \\implies \\text{No stable electrostatic equilibrium in vacuum}",
    "description": "A collection of static point charges cannot be maintained in a stable electrostatic equilibrium by electrostatic (Coulomb) forces alone.",
    "variables": [
      {
        "symbol": "V",
        "meaning": "Electrostatic potential function",
        "unit": "V"
      }
    ],
    "validity": [
      "Laplace's equation ∇²V = 0 in charge-free space means V has no local minima or maxima (only saddle points)",
      "Applies to all static inverse-square force fields (electrostatic and Newtonian gravitational)"
    ],
    "signConvention": "Displacement in at least one direction always leads to an unstabilizing force.",
    "whenToUse": "In IISER assertion-reason questions regarding the stability of charge lattices and atomic structures.",
    "examInsight": "Earnshaw's theorem proves that matter cannot be held stable purely by classical electrostatic forces; quantum mechanics (Pauli exclusion) is required!",
    "relatedIds": [
      "multi-three-charge-equil"
    ],
    "dimensions": "[1]",
    "isHighYield": true
  },
  {
    "id": "field-test-def",
    "name": "Operational Definition of Electric Field Intensity",
    "module": "Electric Field",
    "moduleId": 6,
    "category": "Operational Definition",
    "type": "core",
    "latex": "\\vec{E} = \\lim_{q_0 \\to 0} \\frac{\\vec{F}}{q_0}",
    "description": "Electric field intensity is the force per unit positive test charge, evaluated in the limit where test charge q₀ approaches zero to avoid disturbing source charges.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field intensity vector",
        "unit": "N/C or V/m"
      },
      {
        "symbol": "\\vec{F}",
        "meaning": "Electrostatic force experienced by test charge",
        "unit": "N"
      },
      {
        "symbol": "q_0",
        "meaning": "Infinitesimal positive test charge",
        "unit": "C"
      }
    ],
    "validity": [
      "Fundamental definition of the classical electric field vector",
      "The limit q₀ → 0 is mandatory so that test charge does not induce charge displacement on source conductors"
    ],
    "signConvention": "Direction of E⃗ is the direction of force on a positive test charge.",
    "whenToUse": "Defining the electric field, or finding force on any charge: F⃗ = q E⃗.",
    "examInsight": "SI units N/C and V/m are dimensionally identical: 1 N/C = 1 (J/m)/C = 1 V/m. Both are used interchangeably in IISER IAT.",
    "relatedIds": [
      "field-force-charge",
      "field-point-charge"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "field-point-charge",
    "name": "Electric Field of an Isolated Point Charge",
    "module": "Electric Field",
    "moduleId": 6,
    "category": "Point Charge Field",
    "type": "core",
    "latex": "\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\,\\hat{r} = k_e \\frac{q}{r^2}\\,\\hat{r}",
    "description": "The electrostatic field created by a stationary point charge q at distance r is radial, spherically symmetric, and follows an inverse-square dependence.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "N/C"
      },
      {
        "symbol": "q",
        "meaning": "Source charge magnitude and sign",
        "unit": "C"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from charge to observation point",
        "unit": "m"
      },
      {
        "symbol": "\\hat{r}",
        "meaning": "Radial unit vector pointing away from charge",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Point charge in vacuum (divide by K if in dielectric medium)",
      "Outside any spherically symmetric charge distribution of total charge q"
    ],
    "signConvention": "Radially outward for positive charge (+q); radially inward for negative charge (-q).",
    "whenToUse": "Calculating field due to individual point charges or integrated continuously for charge distributions.",
    "examInsight": "E falls off as 1/r², whereas the potential V falls off as 1/r: E = -dV/dr.",
    "relatedIds": [
      "field-test-def",
      "field-vector-dist"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "field-vector-dist",
    "name": "Point Charge Field from Arbitrary Source Position",
    "module": "Electric Field",
    "moduleId": 6,
    "category": "Coordinate Vector Form",
    "type": "equation",
    "latex": "\\vec{E}(\\vec{r}) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{|\\vec{r} - \\vec{r}'|^3}(\\vec{r} - \\vec{r}')",
    "description": "General coordinate-free vector formulation for the electric field at observation point r⃗ produced by a point charge q located at source position r⃗'.",
    "variables": [
      {
        "symbol": "\\vec{r}",
        "meaning": "Field observation position vector",
        "unit": "m"
      },
      {
        "symbol": "\\vec{r}'",
        "meaning": "Source charge position vector",
        "unit": "m"
      }
    ],
    "validity": [
      "Arbitrary 3D coordinate systems",
      "Denominator is the cube of the distance: |r⃗ - r⃗'|³"
    ],
    "signConvention": "Vector (r⃗ - r⃗') points from source to field point.",
    "whenToUse": "When charges are located at arbitrary coordinates like (1, 2, -1) and field is required at (3, 0, 4).",
    "examInsight": "Ensure you don't confuse r⃗ and r⃗'! The vector in numerator is (r⃗_field - r⃗_source).",
    "relatedIds": [
      "field-point-charge",
      "coulomb-vector"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": false
  },
  {
    "id": "field-force-charge",
    "name": "Electrostatic Force on a Charge in an Electric Field",
    "module": "Electric Field",
    "moduleId": 6,
    "category": "Lorentz Force Component",
    "type": "core",
    "latex": "\\vec{F} = q \\vec{E}",
    "description": "The electrostatic force experienced by any charge q placed in an electric field E⃗ is directly proportional to both charge and field.",
    "variables": [
      {
        "symbol": "\\vec{F}",
        "meaning": "Force vector on the particle",
        "unit": "N"
      },
      {
        "symbol": "q",
        "meaning": "Signed electric charge of particle",
        "unit": "C"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Local electric field vector",
        "unit": "N/C"
      }
    ],
    "validity": [
      "Universal for any charge magnitude in static or time-varying electric field",
      "For a positive charge, F⃗ is parallel to E⃗; for a negative charge, F⃗ is antiparallel to E⃗"
    ],
    "signConvention": "Sign of q automatically determines force direction relative to field lines.",
    "whenToUse": "To calculate force, acceleration, or trajectory of electrons, protons, or ions in an electric field.",
    "examInsight": "Electrons accelerate OPPOSITE to electric field lines! Protons accelerate ALONG electric field lines.",
    "relatedIds": [
      "field-test-def",
      "field-accel-charge"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "field-accel-charge",
    "name": "Acceleration of a Charged Particle in an Electric Field",
    "module": "Electric Field",
    "moduleId": 6,
    "category": "Kinematics in Field",
    "type": "equation",
    "latex": "\\vec{a} = \\frac{q\\vec{E}}{m} \\implies |a| = \\left|\\frac{q}{m}\\right| E",
    "description": "Newton's second law acceleration of a charged particle of mass m in an electric field, directly proportional to its specific charge q/m.",
    "variables": [
      {
        "symbol": "\\vec{a}",
        "meaning": "Acceleration vector",
        "unit": "m/s²"
      },
      {
        "symbol": "q/m",
        "meaning": "Specific charge (charge-to-mass ratio)",
        "unit": "C/kg"
      },
      {
        "symbol": "m",
        "meaning": "Particle rest mass",
        "unit": "kg"
      }
    ],
    "validity": [
      "Non-relativistic speeds (v ≪ c)",
      "Gravity is usually negligible compared to electric acceleration (a_e ≫ g)"
    ],
    "signConvention": "Opposite direction to E⃗ for negatively charged particles.",
    "whenToUse": "Determining acceleration of electron, proton, or alpha particle in uniform electric plates.",
    "examInsight": "Because m_p ≈ 1836 m_e, an electron accelerates ~1836 times faster than a proton in the same field!",
    "relatedIds": [
      "field-force-charge",
      "spec-charge-e",
      "field-parabolic-path"
    ],
    "dimensions": "[L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "field-parabolic-path",
    "name": "Parabolic Trajectory in a Transverse Uniform Electric Field",
    "module": "Electric Field",
    "moduleId": 6,
    "category": "Trajectory Mechanics",
    "type": "equation",
    "latex": "y(x) = \\frac{q E_y}{2m v_{0x}^2} x^2 \\iff y \\propto x^2",
    "description": "Equation of trajectory for a charged particle projected with initial horizontal velocity v_0x into a uniform transverse vertical electric field E_y.",
    "variables": [
      {
        "symbol": "y(x)",
        "meaning": "Vertical transverse deflection",
        "unit": "m"
      },
      {
        "symbol": "x",
        "meaning": "Horizontal displacement along plate length (x = v_0x t)",
        "unit": "m"
      },
      {
        "symbol": "v_{0x}",
        "meaning": "Initial horizontal injection speed",
        "unit": "m/s"
      },
      {
        "symbol": "E_y",
        "meaning": "Transverse electric field between plates",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Uniform electric field region (ideal parallel plates without fringe fields)",
      "Identical mathematical form to gravitational projectile motion with g replaced by qE/m"
    ],
    "signConvention": "Deflection is along E_y for positive charges; opposite to E_y for negative charges.",
    "whenToUse": "CRT oscilloscope deflection plates, electron beam steering, Millikan apparatus.",
    "examInsight": "Deflection y is directly proportional to specific charge: y ∝ (q/m). For identical kinetic energies K = (1/2)mv², y ∝ q / K.",
    "relatedIds": [
      "field-accel-charge",
      "field-angular-deflect"
    ],
    "dimensions": "[L]",
    "isHighYield": true
  },
  {
    "id": "field-angular-deflect",
    "name": "Angular Deflection of Charged Beam Emerging from Plates",
    "module": "Electric Field",
    "moduleId": 6,
    "category": "Beam Deflection",
    "type": "equation",
    "latex": "\\tan\\theta = \\frac{v_y}{v_x} = \\frac{q E L}{m v_{0x}^2} = \\frac{q E L}{2 K_0}",
    "description": "The emergent angle θ of a charged beam exiting a set of electric deflection plates of length L.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "Angular deviation of velocity vector",
        "unit": "rad or deg"
      },
      {
        "symbol": "L",
        "meaning": "Length of deflection plates",
        "unit": "m"
      },
      {
        "symbol": "K_0",
        "meaning": "Initial kinetic energy (1/2 m v_0x²)",
        "unit": "J"
      }
    ],
    "validity": [
      "Horizontal velocity remains constant (v_x = v_0x) since electric field is purely vertical (E_x = 0)",
      "Time in field: t = L / v_0x"
    ],
    "signConvention": "θ measured from original injection axis.",
    "whenToUse": "Calculating spot shift on a fluorescent screen placed at distance D from the plates.",
    "examInsight": "Total vertical deflection on a screen at distance D past plates: Y_total = y_plates + D tan θ = (qEL²)/(2mv²) + (qELD)/(mv²).",
    "relatedIds": [
      "field-parabolic-path"
    ],
    "dimensions": "[1]",
    "isHighYield": true
  },
  {
    "id": "field-kinetic-energy",
    "name": "Kinetic Energy Gain Across Electrostatic Potential Difference",
    "module": "Electric Field",
    "moduleId": 6,
    "category": "Work-Energy Theorem",
    "type": "conservation",
    "latex": "\\Delta K = \\frac{1}{2}m v^2 - \\frac{1}{2}m v_0^2 = q \\Delta V = q E d",
    "description": "By the work-energy theorem, the kinetic energy gained by a charge accelerating through a potential difference ΔV in a uniform field E over distance d equals qΔV.",
    "variables": [
      {
        "symbol": "\\Delta K",
        "meaning": "Kinetic energy change",
        "unit": "J (or eV)"
      },
      {
        "symbol": "\\Delta V",
        "meaning": "Potential difference traversed (E · d)",
        "unit": "V"
      },
      {
        "symbol": "d",
        "meaning": "Distance traversed parallel to electric field",
        "unit": "m"
      }
    ],
    "validity": [
      "Conservative electrostatic fields",
      "1 electron-volt (1 eV) = 1.602176634 × 10⁻¹⁹ J"
    ],
    "signConvention": "Positive charge gains KE moving from high V to low V; negative charge gains KE moving from low V to high V.",
    "whenToUse": "Linear particle accelerators, X-ray tube electron velocity, photo-electric stopping potentials.",
    "examInsight": "If an alpha particle (q = 2e) and a proton (q = 1e) are accelerated from rest through the same potential difference V: K_α = 2 K_p!",
    "relatedIds": [
      "field-accel-charge"
    ],
    "dimensions": "[M L² T⁻²]",
    "isHighYield": true
  },
  {
    "id": "lines-tangent-rule",
    "name": "Electric Field Line Tangency Rule",
    "module": "Electric Field Lines",
    "moduleId": 7,
    "category": "Direction Rule",
    "type": "rule",
    "latex": "\\hat{t}_{\\text{line}}(\\vec{r}) \\parallel \\vec{E}(\\vec{r}) \\iff \\frac{dx}{E_x} = \\frac{dy}{E_y} = \\frac{dz}{E_z}",
    "description": "An electric field line is an imaginary continuous curve drawn such that the tangent at any point gives the direction of the electric field vector at that point.",
    "variables": [
      {
        "symbol": "\\hat{t}",
        "meaning": "Unit tangent vector to the field curve",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector at that point",
        "unit": "N/C"
      }
    ],
    "validity": [
      "Universal definition introduced by Michael Faraday",
      "Field lines are continuous curves in charge-free space"
    ],
    "signConvention": "Lines point away from positive charges and point toward negative charges.",
    "whenToUse": "Visualizing electric fields and determining streamline differential equations.",
    "examInsight": "Field lines are NOT trajectories of moving charges! A free charge only moves along a field line if the line is a straight line and charge starts from rest.",
    "relatedIds": [
      "lines-density-flux",
      "lines-no-crossing"
    ],
    "dimensions": "[1]",
    "isHighYield": true
  },
  {
    "id": "lines-density-flux",
    "name": "Field Line Density and Magnitude Proportionality",
    "module": "Electric Field Lines",
    "moduleId": 7,
    "category": "Magnitude Proportionality",
    "type": "rule",
    "latex": "|\\vec{E}| \\propto \\frac{dN}{dA_{\\perp}} \\iff \\frac{|\\vec{E}_1|}{|\\vec{E}_2|} = \\frac{(\\text{Line Density})_1}{(\\text{Line Density})_2}",
    "description": "The relative crowding (areal density) of electric field lines passing perpendicularly through a unit cross-sectional area is directly proportional to the field magnitude.",
    "variables": [
      {
        "symbol": "dN/dA_{\\perp}",
        "meaning": "Number of lines per unit area perpendicular to lines",
        "unit": "lines/m²"
      },
      {
        "symbol": "|\\vec{E}|",
        "meaning": "Magnitude of electric field intensity",
        "unit": "N/C"
      }
    ],
    "validity": [
      "Crowded lines indicate strong electric field; widely spaced lines indicate weak electric field",
      "Parallel, equidistant straight lines represent a completely UNIFORM electric field"
    ],
    "signConvention": "Density is a positive scalar.",
    "whenToUse": "Qualitative comparison of electric field strength at different points in field-line diagrams.",
    "examInsight": "Number of lines terminating on or originating from a charge is proportional to the magnitude of the charge: N ∝ |q|.",
    "relatedIds": [
      "lines-tangent-rule",
      "lines-monopole-count"
    ],
    "dimensions": "[1]",
    "isHighYield": true
  },
  {
    "id": "lines-monopole-count",
    "name": "Total Field Lines Originating or Terminating on Charge",
    "module": "Electric Field Lines",
    "moduleId": 7,
    "category": "Line Count",
    "type": "equation",
    "latex": "N = \\frac{|q|}{\\varepsilon_0} \\implies \\frac{N_1}{N_2} = \\frac{|q_1|}{|q_2|}",
    "description": "In SI electrostatic conventions, the total number of field lines associated with an isolated charge q is mathematically equal to |q|/ε₀.",
    "variables": [
      {
        "symbol": "N",
        "meaning": "Total number of electric field lines",
        "unit": "lines"
      },
      {
        "symbol": "q",
        "meaning": "Charge magnitude",
        "unit": "C"
      }
    ],
    "validity": [
      "Consistent with Gauss's law total flux Φ = q/ε₀"
    ],
    "signConvention": "Lines originate (+q) or terminate (-q).",
    "whenToUse": "Analyzing diagrams showing field lines connecting two unequal charges q₁ and q₂.",
    "examInsight": "If charge A has 16 lines leaving it and charge B has 8 lines entering it, then |q_A| / |q_B| = 16 / 8 = 2. Furthermore, q_A is positive and q_B is negative!",
    "relatedIds": [
      "lines-density-flux",
      "gauss-integral-law"
    ],
    "dimensions": "[1]",
    "isHighYield": true
  },
  {
    "id": "lines-no-crossing",
    "name": "Impossibility of Field Line Intersection",
    "module": "Electric Field Lines",
    "moduleId": 7,
    "category": "Uniqueness Theorem",
    "type": "theorem",
    "latex": "\\text{Field lines NEVER cross or intersect each other} \\iff \\vec{E}(\\vec{r}_0) \\text{ is single-valued}",
    "description": "Two electric field lines can never cross because if they did, the field at the intersection point would have two distinct tangent directions simultaneously, which is physically impossible.",
    "variables": [
      {
        "symbol": "\\vec{E}(\\vec{r}_0)",
        "meaning": "Net electric field vector at intersection candidate point",
        "unit": "N/C"
      }
    ],
    "validity": [
      "Guaranteed by the uniqueness of resultant vector addition (E_net = E₁ + E₂)",
      "Strictly true in classical electrostatics and electrodynamics"
    ],
    "signConvention": "Applies everywhere in space.",
    "whenToUse": "In IISER true/false statements, multiple-choice diagram validation, and concept checks.",
    "examInsight": "At a neutral point where E = 0, NO field line passes through the point (density is zero).",
    "relatedIds": [
      "lines-tangent-rule"
    ],
    "dimensions": "[1]",
    "isHighYield": true
  },
  {
    "id": "lines-conductor-normal",
    "name": "Normal Incidence on Conductor Boundaries",
    "module": "Electric Field Lines",
    "moduleId": 7,
    "category": "Boundary Condition",
    "type": "theorem",
    "latex": "\\vec{E}_{\\text{surface}} \\times \\hat{n} = 0 \\iff \\vec{E}_{\\text{surface}} \\perp \\text{Conductor Surface}",
    "description": "Electric field lines always start or terminate perpendicularly (normal) to the surface of any conductor in electrostatic equilibrium.",
    "variables": [
      {
        "symbol": "\\hat{n}",
        "meaning": "Outward normal unit vector to conductor surface",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Static equilibrium condition",
      "If lines were not normal, the tangential component would drive continuous surface electron flow"
    ],
    "signConvention": "Points outward if surface is positively charged; inward if negatively charged.",
    "whenToUse": "Identifying correct field line diagrams around metal plates, spheres, or cylinders.",
    "examInsight": "IISER exam filter: Any field line diagram showing lines hitting a conductor at an acute or obtuse angle (not 90°) is FALSE!",
    "relatedIds": [
      "cond-surface-tangent",
      "cond-surface-normal"
    ],
    "dimensions": "[1]",
    "isHighYield": true
  },
  {
    "id": "lines-no-closed-loops",
    "name": "Non-Existence of Electrostatic Closed Loops",
    "module": "Electric Field Lines",
    "moduleId": 7,
    "category": "Conservative Field Property",
    "type": "theorem",
    "latex": "\\oint_C \\vec{E}_{\\text{electrostatic}} \\cdot d\\vec{l} = 0 \\iff \\nabla \\times \\vec{E}_{\\text{electrostatic}} = 0",
    "description": "Electrostatic field lines never form closed continuous loops. They always originate on positive charges (or at infinity) and terminate on negative charges (or at infinity).",
    "variables": [
      {
        "symbol": "\\oint_C \\vec{E} \\cdot d\\vec{l}",
        "meaning": "Circulation of electrostatic field around closed loop C",
        "unit": "V"
      }
    ],
    "validity": [
      "Applies strictly to ELECTROSTATIC fields (fields produced by static charges)",
      "Induced electric fields produced by changing magnetic flux (Faraday's law) DO form closed loops!"
    ],
    "signConvention": "Work done by electrostatic force around any closed path is zero (conservative nature).",
    "whenToUse": "Distinguishing electrostatic fields from induced electric fields and magnetic fields.",
    "examInsight": "If an electrostatic field line formed a closed loop, the work done moving a charge around the loop in the direction of the line would be positive, violating energy conservation!",
    "relatedIds": [
      "lines-tangent-rule"
    ],
    "dimensions": "[M L² T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "flux-flat-uniform",
    "name": "Electric Flux Through Planar Area in Uniform Field",
    "module": "Electric Flux",
    "moduleId": 8,
    "category": "Scalar Product",
    "type": "core",
    "latex": "\\Phi_E = \\vec{E} \\cdot \\vec{A} = E A \\cos\\theta",
    "description": "The electric flux through a flat planar surface of area A placed in a uniform electric field E is the dot product of the field vector and the area vector.",
    "variables": [
      {
        "symbol": "\\Phi_E",
        "meaning": "Electric flux",
        "unit": "N·m²/C or V·m"
      },
      {
        "symbol": "E",
        "meaning": "Electric field magnitude",
        "unit": "N/C"
      },
      {
        "symbol": "A",
        "meaning": "Surface area",
        "unit": "m²"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between electric field E⃗ and surface normal vector n̂",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Uniform electric field over planar surface",
      "If surface is curved or field non-uniform, must integrate: Φ = ∫ E⃗ · dA⃗"
    ],
    "signConvention": "Flux is maximum (EA) when field is normal to surface (θ = 0°). Flux is zero when field is parallel to surface (θ = 90°).",
    "whenToUse": "Calculating flux through squares, rectangles, or circular disks in uniform fields.",
    "examInsight": "CRITICAL TRAP: θ is the angle with the NORMAL to the plane, NOT with the plane itself! If field makes 30° with the plane, then θ = 90° - 30° = 60°!",
    "relatedIds": [
      "flux-vector-area",
      "flux-general-surface"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "flux-vector-area",
    "name": "Vector Area Formulation and Outward Normal",
    "module": "Electric Flux",
    "moduleId": 8,
    "category": "Area Vector",
    "type": "rule",
    "latex": "\\vec{A} = A\\,\\hat{n}, \\quad d\\vec{A} = \\hat{n}\\,dA",
    "description": "Area represented as a vector with magnitude equal to surface area and direction perpendicular to the surface element.",
    "variables": [
      {
        "symbol": "\\vec{A}",
        "meaning": "Vector area",
        "unit": "m²"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Unit normal vector",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "For a CLOSED surface (sphere, box), n̂ is by convention the OUTWARD-pointing normal",
      "For an OPEN surface (disk, rectangle), direction of n̂ is chosen by right-hand rule around boundary"
    ],
    "signConvention": "Outward flux through closed surface is POSITIVE (emerging lines). Inward flux is NEGATIVE (entering lines).",
    "whenToUse": "Setting up surface integrals for Gauss's law.",
    "examInsight": "Entering flux = negative. Leaving flux = positive. Net flux = Leaving flux - Entering flux.",
    "relatedIds": [
      "flux-flat-uniform",
      "flux-closed-surface"
    ],
    "dimensions": "[L²]",
    "isHighYield": false
  },
  {
    "id": "flux-general-surface",
    "name": "General Electric Flux Integral for Arbitrary Surfaces",
    "module": "Electric Flux",
    "moduleId": 8,
    "category": "Surface Integral",
    "type": "equation",
    "latex": "\\Phi_E = \\iint_S \\vec{E} \\cdot d\\vec{A} = \\iint_S E_n\\,dA",
    "description": "Total electric flux across an arbitrary open or curved surface S in a spatially varying electric field.",
    "variables": [
      {
        "symbol": "\\Phi_E",
        "meaning": "Total electric flux",
        "unit": "N·m²/C"
      },
      {
        "symbol": "E_n",
        "meaning": "Normal component of electric field (E⃗ · n̂)",
        "unit": "N/C"
      },
      {
        "symbol": "dA",
        "meaning": "Scalar differential area element",
        "unit": "m²"
      }
    ],
    "validity": [
      "Arbitrary geometry and field distributions",
      "Evaluated using double integration in Cartesian, cylindrical, or spherical coordinates"
    ],
    "signConvention": "Flux is a scalar quantity; positive or negative according to sign of E_n.",
    "whenToUse": "Flux calculations where electric field depends on coordinates (e.g. E⃗ = α x î).",
    "examInsight": "Dimensions of electric flux: [M L³ T⁻³ I⁻¹]. SI unit is Volt-meter (V·m) or Newton-meter squared per Coulomb (N·m²/C).",
    "relatedIds": [
      "flux-flat-uniform",
      "flux-closed-surface"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "flux-closed-surface",
    "name": "Closed Surface Flux Integral Formulation",
    "module": "Electric Flux",
    "moduleId": 8,
    "category": "Closed Surface",
    "type": "core",
    "latex": "\\Phi_E = \\oint_S \\vec{E} \\cdot d\\vec{A}",
    "description": "The net flux of the electric field through an entirely closed two-dimensional surface S (Gaussian surface).",
    "variables": [
      {
        "symbol": "\\oint_S",
        "meaning": "Surface integral over an entire closed boundary",
        "unit": "dimensionless"
      },
      {
        "symbol": "d\\vec{A}",
        "meaning": "Outward directed surface normal element",
        "unit": "m²"
      }
    ],
    "validity": [
      "Applies to any closed boundary enclosing a 3D volume (sphere, cube, cylinder)",
      "Left-hand side of Gauss's law"
    ],
    "signConvention": "Positive for net outward flux; negative for net inward flux; zero if flux enters and exits equally.",
    "whenToUse": "Directly in statements and calculations involving Gauss's law.",
    "examInsight": "Distinction between zero flux and zero field: If ∮ E⃗ · dA⃗ = 0, it means net enclosed charge is zero. It does NOT mean E⃗ = 0 on the surface!",
    "relatedIds": [
      "gauss-integral-law",
      "flux-general-surface"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "flux-solid-angle-disk",
    "name": "Flux Through Circular Disk from Axial Point Charge",
    "module": "Electric Flux",
    "moduleId": 8,
    "category": "Solid Angle",
    "type": "equation",
    "latex": "\\Phi_E = \\frac{q}{2\\varepsilon_0}\\left(1 - \\cos\\alpha\\right) = \\frac{q}{2\\varepsilon_0}\\left(1 - \\frac{d}{\\sqrt{d^2 + R^2}}\\right)",
    "description": "Electric flux subtended by a circular disk of radius R due to a point charge +q situated at perpendicular distance d on its central axis.",
    "variables": [
      {
        "symbol": "\\Phi_E",
        "meaning": "Flux through the disk",
        "unit": "N·m²/C"
      },
      {
        "symbol": "\\alpha",
        "meaning": "Semi-vertical semi-angle subtended by disk rim at charge",
        "unit": "rad"
      },
      {
        "symbol": "R",
        "meaning": "Radius of circular disk",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Axial distance of point charge from disk center",
        "unit": "m"
      }
    ],
    "validity": [
      "Point charge on perpendicular symmetry axis of disk",
      "Derived from solid angle Ω = 2π(1 - cos α), since total flux into 4π is q/ε₀"
    ],
    "signConvention": "Positive if charge is positive.",
    "whenToUse": "Finding flux through a circular opening, cone base, or cylinder flat cap from an on-axis charge.",
    "examInsight": "If d → 0 (charge placed right at the center of the disk), cos α → 0, so Φ = q / (2ε₀). Exactly half the total charge's flux passes through!",
    "relatedIds": [
      "flux-flat-uniform",
      "gauss-integral-law"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "flux-cylinder-uniform",
    "name": "Flux Through Closed Cylinder in Parallel Uniform Field",
    "module": "Electric Flux",
    "moduleId": 8,
    "category": "Geometry Flux",
    "type": "equation",
    "latex": "\\Phi_{\\text{net}} = \\Phi_{\\text{left}} + \\Phi_{\\text{right}} + \\Phi_{\\text{curved}} = -E(\\pi R^2) + E(\\pi R^2) + 0 = 0",
    "description": "A closed circular cylinder of radius R with axis parallel to a uniform field E has zero net flux because entering flux exactly equals leaving flux.",
    "variables": [
      {
        "symbol": "\\Phi_{\\text{left}}",
        "meaning": "Entering flux through left base (θ = 180°)",
        "unit": "N·m²/C"
      },
      {
        "symbol": "\\Phi_{\\text{right}}",
        "meaning": "Exiting flux through right base (θ = 0°)",
        "unit": "N·m²/C"
      },
      {
        "symbol": "\\Phi_{\\text{curved}}",
        "meaning": "Flux through cylindrical sidewall (E⃗ ⊥ n̂)",
        "unit": "N·m²/C"
      }
    ],
    "validity": [
      "Uniform external field with no charges enclosed inside cylinder"
    ],
    "signConvention": "Inward normal gives negative flux; outward normal gives positive flux.",
    "whenToUse": "Demonstrating Gauss's law for external fields and verifying conservation of flux lines.",
    "examInsight": "For ANY closed shape placed in ANY uniform field without internal charges, the net flux is IDENTICALLY ZERO!",
    "relatedIds": [
      "flux-closed-surface",
      "gauss-external-charge"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "flux-hemisphere-open",
    "name": "Flux Through Open Hemispherical Bowl with Center Charge",
    "module": "Electric Flux",
    "moduleId": 8,
    "category": "Geometry Flux",
    "type": "equation",
    "latex": "\\Phi_{\\text{curved}} = \\frac{q}{2\\varepsilon_0} \\iff \\Phi_{\\text{flat base}} = -\\frac{q}{2\\varepsilon_0}",
    "description": "Electric flux through the curved surface of an open hemisphere of radius R when a point charge +q is located at the center of its circular base.",
    "variables": [
      {
        "symbol": "\\Phi_{\\text{curved}}",
        "meaning": "Flux exiting curved hemisphere surface",
        "unit": "N·m²/C"
      },
      {
        "symbol": "q",
        "meaning": "Charge placed at center of base",
        "unit": "C"
      }
    ],
    "validity": [
      "Point charge located exactly at center of circular rim",
      "Hemisphere subtends 2π steradians out of the total 4π steradians of full space"
    ],
    "signConvention": "Outward through curved shell.",
    "whenToUse": "Solving flux through bowls, open cylinders, and hemispheres without direct integration.",
    "examInsight": "If you close the hemisphere with a flat disk base, the charge is right on the boundary. Net flux through curved surface remains q/(2ε₀).",
    "relatedIds": [
      "flux-solid-angle-disk",
      "gauss-integral-law"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "dipole-moment-def",
    "name": "Electric Dipole Moment Vector Definition",
    "module": "Electric Dipole",
    "moduleId": 9,
    "category": "Dipole Moment",
    "type": "core",
    "latex": "\\vec{p} = q \\vec{d} = 2qa\\,\\hat{p}",
    "description": "Vector product of charge magnitude q and separation vector d⃗ = 2a pointing from the negative charge (-q) to the positive charge (+q).",
    "variables": [
      {
        "symbol": "\\vec{p}",
        "meaning": "Electric dipole moment vector",
        "unit": "C·m (Coulomb-meter)"
      },
      {
        "symbol": "q",
        "meaning": "Magnitude of either equal and opposite charge",
        "unit": "C"
      },
      {
        "symbol": "2a",
        "meaning": "Separation distance between -q and +q",
        "unit": "m"
      },
      {
        "symbol": "\\hat{p}",
        "meaning": "Unit vector along dipole axis pointing from -q to +q",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Two equal and opposite point charges separated by a small finite distance 2a",
      "Debye conversion: 1 Debye (D) = 3.33564 × 10⁻³⁰ C·m"
    ],
    "signConvention": "PHYSICS CONVENTION: p⃗ points from NEGATIVE to POSITIVE. (Chemistry convention is opposite, pointing from + to -!).",
    "whenToUse": "Every dipole calculation in electrostatics, dielectric polarization, and molecular dipole moments.",
    "examInsight": "CRITICAL IISER ALERT: In physics, dipole moment points from NEGATIVE to POSITIVE! In chemistry, dipole moments point from + to -. Always use the Physics convention in physics papers!",
    "relatedIds": [
      "dipole-axial-short",
      "dipole-equatorial-short"
    ],
    "dimensions": "[L T I]",
    "isHighYield": true
  },
  {
    "id": "dipole-axial-exact",
    "name": "Exact Axial Electric Field of a Finite Dipole",
    "module": "Electric Dipole",
    "moduleId": 9,
    "category": "Axial Field",
    "type": "equation",
    "latex": "\\vec{E}_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2pr}{(r^2 - a^2)^2}\\,\\hat{p}",
    "description": "Exact electric field at an axial point distance r from the midpoint of a dipole of length 2a (end-on or Tan-A position).",
    "variables": [
      {
        "symbol": "\\vec{E}_{\\text{axial}}",
        "meaning": "Axial electric field vector",
        "unit": "N/C"
      },
      {
        "symbol": "r",
        "meaning": "Distance from dipole center to observation point along axis",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Half-length of dipole (separation is 2a)",
        "unit": "m"
      },
      {
        "symbol": "p",
        "meaning": "Dipole moment (2qa)",
        "unit": "C·m"
      }
    ],
    "validity": [
      "Valid for any axial distance r > a",
      "Exact formula without the short-dipole approximation"
    ],
    "signConvention": "Directed along p⃗ (parallel to dipole moment vector).",
    "whenToUse": "When r is comparable to dipole separation 2a (e.g. r = 2a or r = 3a).",
    "examInsight": "Do not use the approximate 2p/r³ if r is not much larger than a! If r = 2a, exact field is 2p(2a)/[4a² - a²]² = 4pa/(9a⁴) = 4p/(9a³), which differs significantly from 2p/(8a³)!",
    "relatedIds": [
      "dipole-axial-short",
      "dipole-moment-def"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "dipole-axial-short",
    "name": "Short Dipole Far-Field Axial Approximation",
    "module": "Electric Dipole",
    "moduleId": 9,
    "category": "Axial Field",
    "type": "core",
    "latex": "\\vec{E}_{\\text{axial}} \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{2\\vec{p}}{r^3} = \\frac{2k_e\\vec{p}}{r^3} \\quad (r \\gg a)",
    "description": "Far-field approximation for the electric field on the dipole axis: directed parallel to p⃗ and falling off with the inverse-cube of distance (1/r³).",
    "variables": [
      {
        "symbol": "\\vec{E}_{\\text{axial}}",
        "meaning": "Axial electric field vector",
        "unit": "N/C"
      },
      {
        "symbol": "\\vec{p}",
        "meaning": "Dipole moment vector",
        "unit": "C·m"
      },
      {
        "symbol": "r",
        "meaning": "Distance from center (r ≫ a)",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid when r ≫ a (typically r ≥ 10a gives error < 2%)",
      "Dipole approximation of multipole expansion"
    ],
    "signConvention": "Points parallel to p⃗ (away from positive end, toward negative end).",
    "whenToUse": "Atomic and molecular dipoles where distance r is macroscopic compared to molecular size.",
    "examInsight": "Notice the 1/r³ distance dependence! Monopole field falls as 1/r², dipole as 1/r³, quadrupole as 1/r⁴.",
    "relatedIds": [
      "dipole-axial-exact",
      "dipole-equatorial-short",
      "dipole-ratio-axial-eq"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "dipole-equatorial-exact",
    "name": "Exact Equatorial Electric Field of a Finite Dipole",
    "module": "Electric Dipole",
    "moduleId": 9,
    "category": "Equatorial Field",
    "type": "equation",
    "latex": "\\vec{E}_{\\text{eq}} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}}{(r^2 + a^2)^{3/2}}",
    "description": "Exact electric field at a point on the perpendicular equatorial plane at distance r from dipole center (broadside-on or Tan-B position).",
    "variables": [
      {
        "symbol": "\\vec{E}_{\\text{eq}}",
        "meaning": "Equatorial electric field vector",
        "unit": "N/C"
      },
      {
        "symbol": "r",
        "meaning": "Distance from dipole center along perpendicular bisector",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Half-length of dipole",
        "unit": "m"
      }
    ],
    "validity": [
      "Any equatorial distance r ≥ 0",
      "Exact vector sum of fields from +q and -q"
    ],
    "signConvention": "Directed ANTIPARALLEL to p⃗ (indicated by the explicit minus sign).",
    "whenToUse": "Equatorial field when distance r is comparable to dipole half-length a.",
    "examInsight": "At the dipole center (r = 0), E_eq = -p / (4πε₀a³) = -2q / (4πε₀a²), pointing from +q toward -q.",
    "relatedIds": [
      "dipole-equatorial-short",
      "dipole-axial-exact"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "dipole-equatorial-short",
    "name": "Short Dipole Far-Field Equatorial Approximation",
    "module": "Electric Dipole",
    "moduleId": 9,
    "category": "Equatorial Field",
    "type": "core",
    "latex": "\\vec{E}_{\\text{eq}} \\approx -\\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}}{r^3} = -\\frac{k_e\\vec{p}}{r^3} \\quad (r \\gg a)",
    "description": "Far-field approximation for the electric field on the equatorial perpendicular bisector: antiparallel to p⃗ with magnitude exactly half that of the axial field.",
    "variables": [
      {
        "symbol": "\\vec{E}_{\\text{eq}}",
        "meaning": "Equatorial electric field vector",
        "unit": "N/C"
      },
      {
        "symbol": "\\vec{p}",
        "meaning": "Dipole moment vector",
        "unit": "C·m"
      }
    ],
    "validity": [
      "Valid when r ≫ a",
      "Points antiparallel to p⃗"
    ],
    "signConvention": "Strictly antiparallel to dipole moment vector p⃗.",
    "whenToUse": "Finding field on equatorial bisector of short dipole.",
    "examInsight": "Notice the MINUS sign! Axial field is PARALLEL to p⃗, while equatorial field is ANTIPARALLEL to p⃗.",
    "relatedIds": [
      "dipole-axial-short",
      "dipole-ratio-axial-eq"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "dipole-ratio-axial-eq",
    "name": "Ratio of Axial to Equatorial Short-Dipole Fields",
    "module": "Electric Dipole",
    "moduleId": 9,
    "category": "Field Comparison",
    "type": "equation",
    "latex": "\\frac{|\\vec{E}_{\\text{axial}}|}{|\\vec{E}_{\\text{eq}}|} = 2 \\quad (\\text{at identical radial distance } r \\gg a)",
    "description": "At the same radial distance r from a short electric dipole, the electric field intensity on the axial line is exactly twice the intensity on the equatorial line.",
    "variables": [
      {
        "symbol": "E_{\\text{axial}} / E_{\\text{eq}}",
        "meaning": "Ratio of field magnitudes",
        "unit": "dimensionless (equals 2)"
      }
    ],
    "validity": [
      "Both fields evaluated at the identical radial distance r",
      "Requires short-dipole limit (r ≫ a)"
    ],
    "signConvention": "Magnitudes: ratio is +2. Vectors: E⃗_axial = -2 E⃗_eq.",
    "whenToUse": "Standard IISER ratio questions where field at (r, 0°) is compared to field at (r, 90°).",
    "examInsight": "Vector relation: E⃗_axial = -2 E⃗_eq (notice the factor of 2 AND the opposite direction!).",
    "relatedIds": [
      "dipole-axial-short",
      "dipole-equatorial-short",
      "dipole-general-point"
    ],
    "dimensions": "[1]",
    "isHighYield": true
  },
  {
    "id": "dipole-general-point",
    "name": "Short Dipole Field at Arbitrary Polar Coordinates",
    "module": "Electric Dipole",
    "moduleId": 9,
    "category": "General Field",
    "type": "core",
    "latex": "E(r, \\theta) = \\frac{p}{4\\pi\\varepsilon_0 r^3}\\sqrt{3\\cos^2\\theta + 1}",
    "description": "Magnitude of the electric field produced by a short dipole at any arbitrary point specified by polar coordinates (r, θ), where θ is measured from the dipole moment axis.",
    "variables": [
      {
        "symbol": "E(r, \\theta)",
        "meaning": "Electric field magnitude",
        "unit": "N/C"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from center",
        "unit": "m"
      },
      {
        "symbol": "\\theta",
        "meaning": "Polar angle relative to dipole moment vector p⃗",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Short dipole approximation (r ≫ a)",
      "At θ = 0° (axial): √(3(1) + 1) = 2, recovering 2p/(4πε₀r³)",
      "At θ = 90° (equatorial): √(3(0) + 1) = 1, recovering p/(4πε₀r³)"
    ],
    "signConvention": "Angle θ measured from direction of p⃗.",
    "whenToUse": "Field at any point off the principal axes (e.g. θ = 30°, 45°, 60°).",
    "examInsight": "If θ = 60°: cos 60° = 1/2, so cos²θ = 1/4. Factor is √(3/4 + 1) = √(7/4) = √7 / 2 ≈ 1.323.",
    "relatedIds": [
      "dipole-axial-short",
      "dipole-equatorial-short",
      "dipole-general-angle"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "dipole-general-angle",
    "name": "Orientation Angle of Field Relative to Position Vector",
    "module": "Electric Dipole",
    "moduleId": 9,
    "category": "Field Direction",
    "type": "equation",
    "latex": "\\tan\\alpha = \\frac{1}{2}\\tan\\theta \\implies \\Phi_{\\text{direction}} = \\theta + \\alpha",
    "description": "The angle α that the electric field vector E⃗ makes with the radial position vector r⃗ at coordinates (r, θ).",
    "variables": [
      {
        "symbol": "\\alpha",
        "meaning": "Angle between electric field E⃗ and radial line r̂",
        "unit": "rad or deg"
      },
      {
        "symbol": "\\theta",
        "meaning": "Polar angle with dipole moment axis",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Derived from radial component E_r = (2p cos θ)/(4πε₀r³) and transverse component E_θ = (p sin θ)/(4πε₀r³)",
      "tan α = E_θ / E_r = (sin θ) / (2 cos θ) = (1/2) tan θ"
    ],
    "signConvention": "Angle Φ = θ + α gives total inclination with dipole moment vector.",
    "whenToUse": "Finding the exact geometric direction of electric field at an off-axis point.",
    "examInsight": "If θ = 0°, tan α = 0 ⟹ α = 0° (field is purely radial). If θ = 90°, tan θ → ∞ ⟹ α = 90° (field is purely tangential).",
    "relatedIds": [
      "dipole-general-point"
    ],
    "dimensions": "[1]",
    "isHighYield": true
  },
  {
    "id": "dipole-net-force-uniform",
    "name": "Zero Net Force on a Dipole in a Uniform Field",
    "module": "Dipole in a Uniform External Field",
    "moduleId": 10,
    "category": "Translational Equilibrium",
    "type": "theorem",
    "latex": "\\vec{F}_{\\text{net}} = \\vec{F}_+ + \\vec{F}_- = (+q\\vec{E}) + (-q\\vec{E}) = 0",
    "description": "In a completely uniform electric field, an electric dipole experiences zero net translational force, so its center of mass has zero linear acceleration.",
    "variables": [
      {
        "symbol": "\\vec{F}_{\\text{net}}",
        "meaning": "Resultant translational force on dipole",
        "unit": "N"
      }
    ],
    "validity": [
      "Field E⃗ must be strictly uniform in space",
      "If field is non-uniform (∂E/∂x ≠ 0), net force is NOT zero!"
    ],
    "signConvention": "Net force vector is identically zero.",
    "whenToUse": "Concept questions asking whether a dipole accelerates linearly in a uniform electric field.",
    "examInsight": "Uniform field: Net force = 0, Net torque ≠ 0 (pure rotation). Non-uniform field: Net force ≠ 0 AND Net torque ≠ 0 (both translation and rotation)!",
    "relatedIds": [
      "dipole-torque-vector",
      "dipole-nonuniform-force"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "dipole-torque-vector",
    "name": "Torque on a Dipole in an External Electric Field",
    "module": "Dipole in a Uniform External Field",
    "moduleId": 10,
    "category": "Torque",
    "type": "core",
    "latex": "\\vec{\\tau} = \\vec{p} \\times \\vec{E} \\implies |\\tau| = p E \\sin\\theta",
    "description": "Torque experienced by an electric dipole in an electric field, acting to align the dipole moment parallel to the field lines.",
    "variables": [
      {
        "symbol": "\\vec{\\tau}",
        "meaning": "Torque vector",
        "unit": "N·m"
      },
      {
        "symbol": "\\vec{p}",
        "meaning": "Dipole moment vector",
        "unit": "C·m"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "N/C"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between p⃗ and E⃗",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Valid in both uniform and non-uniform electric fields",
      "Maximum torque at θ = 90°: τ_max = pE",
      "Zero torque at θ = 0° and θ = 180°"
    ],
    "signConvention": "Direction given by right-hand rule (perpendicular to plane containing p⃗ and E⃗).",
    "whenToUse": "Calculating torque on a dipole at any orientation in an external field.",
    "examInsight": "Torque tends to ROTATE the dipole to align p⃗ with E⃗. This restoring torque is the origin of dielectric polarization.",
    "relatedIds": [
      "dipole-net-force-uniform",
      "dipole-potential-energy"
    ],
    "dimensions": "[M L² T⁻²]",
    "isHighYield": true
  },
  {
    "id": "dipole-potential-energy",
    "name": "Electrostatic Potential Energy of a Dipole",
    "module": "Dipole in a Uniform External Field",
    "moduleId": 10,
    "category": "Potential Energy",
    "type": "core",
    "latex": "U(\\theta) = -\\vec{p} \\cdot \\vec{E} = -p E \\cos\\theta",
    "description": "Potential energy of an electric dipole at angle θ to an external field, taking U = 0 when the dipole is perpendicular to the field (θ = 90°).",
    "variables": [
      {
        "symbol": "U(\\theta)",
        "meaning": "Dipole potential energy",
        "unit": "J"
      },
      {
        "symbol": "p",
        "meaning": "Dipole moment magnitude",
        "unit": "C·m"
      },
      {
        "symbol": "E",
        "meaning": "Electric field magnitude",
        "unit": "N/C"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between p⃗ and E⃗",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Uniform field with zero reference chosen at θ = 90°: U(90°) = 0",
      "Derived from work integral: U(θ) = -∫ τ dθ = -∫ (-pE sin θ) dθ = -pE cos θ"
    ],
    "signConvention": "U is negative when aligned (θ < 90°); positive when anti-aligned (θ > 90°).",
    "whenToUse": "Finding potential energy, comparing stability, or computing work required to rotate a dipole.",
    "examInsight": "Notice the MINUS sign: U = -p⃗ · E⃗. At θ = 0°, U = -pE (minimum, most stable). At θ = 180°, U = +pE (maximum, unstable).",
    "relatedIds": [
      "dipole-torque-vector",
      "dipole-equilibria",
      "dipole-work-rotation"
    ],
    "dimensions": "[M L² T⁻²]",
    "isHighYield": true
  },
  {
    "id": "dipole-equilibria",
    "name": "Stable and Unstable Equilibrium States of a Dipole",
    "module": "Dipole in a Uniform External Field",
    "moduleId": 10,
    "category": "Equilibrium States",
    "type": "theorem",
    "latex": "\\begin{cases} \\theta = 0^\\circ \\implies \\tau = 0, \\; U_{\\text{min}} = -pE & (\\text{Stable Equilibrium}) \\\\ \\theta = 180^\\circ \\implies \\tau = 0, \\; U_{\\text{max}} = +pE & (\\text{Unstable Equilibrium}) \\end{cases}",
    "description": "An electric dipole has two equilibrium orientations where torque vanishes: parallel alignment (stable, minimum energy) and antiparallel alignment (unstable, maximum energy).",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "Equilibrium orientation angle",
        "unit": "deg"
      },
      {
        "symbol": "U",
        "meaning": "Potential energy at equilibrium",
        "unit": "J"
      }
    ],
    "validity": [
      "Uniform electric field",
      "At θ = 0°: d²U/dθ² = +pE cos(0°) = +pE > 0 (Local Minimum → STABLE)",
      "At θ = 180°: d²U/dθ² = +pE cos(180°) = -pE < 0 (Local Maximum → UNSTABLE)"
    ],
    "signConvention": "Stable when p⃗ ∥ E⃗; unstable when p⃗ ∦ E⃗.",
    "whenToUse": "Analyzing stability of polar molecules or compass-like needles in fields.",
    "examInsight": "If displaced slightly from θ = 0°, restoring torque pulls it BACK (oscillates). If displaced slightly from θ = 180°, deflecting torque drives it completely AWAY!",
    "relatedIds": [
      "dipole-potential-energy",
      "dipole-small-shm"
    ],
    "dimensions": "[M L² T⁻²]",
    "isHighYield": true
  },
  {
    "id": "dipole-work-rotation",
    "name": "Work Required to Rotate Dipole Between Arbitrary Angles",
    "module": "Dipole in a Uniform External Field",
    "moduleId": 10,
    "category": "Work Done",
    "type": "equation",
    "latex": "W_{\\text{ext}} = \\Delta U = U(\\theta_2) - U(\\theta_1) = -p E (\\cos\\theta_2 - \\cos\\theta_1) = p E (\\cos\\theta_1 - \\cos\\theta_2)",
    "description": "Work done by an external agent against electrostatic torque to slowly rotate a dipole from initial angle θ₁ to final angle θ₂.",
    "variables": [
      {
        "symbol": "W_{\\text{ext}}",
        "meaning": "Work done by external agent",
        "unit": "J"
      },
      {
        "symbol": "\\theta_1",
        "meaning": "Initial orientation angle",
        "unit": "rad or deg"
      },
      {
        "symbol": "\\theta_2",
        "meaning": "Final orientation angle",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Quasi-static rotation (no change in kinetic energy: ΔK = 0)",
      "Work done BY the electric field is W_field = -W_ext = pE (cos θ₂ - cos θ₁)"
    ],
    "signConvention": "W_ext > 0 if potential energy increases; W_ext < 0 if potential energy decreases.",
    "whenToUse": "Calculating work to rotate a dipole through 90°, 180°, etc.",
    "examInsight": "Work done to rotate from stable equilibrium (θ₁ = 0°) to unstable equilibrium (θ₂ = 180°): W_ext = pE(cos 0° - cos 180°) = pE(1 - (-1)) = 2pE!",
    "relatedIds": [
      "dipole-potential-energy",
      "dipole-work-from-stable"
    ],
    "dimensions": "[M L² T⁻²]",
    "isHighYield": true
  },
  {
    "id": "dipole-work-from-stable",
    "name": "Work Done Rotating Dipole from Stable Equilibrium",
    "module": "Dipole in a Uniform External Field",
    "moduleId": 10,
    "category": "Work Done",
    "type": "equation",
    "latex": "W_{\\text{ext}}(\\theta) = p E (1 - \\cos\\theta) \\implies \\begin{cases} W(90^\\circ) = pE \\\\ W(180^\\circ) = 2pE \\end{cases}",
    "description": "Work required to rotate an electric dipole from its stable aligned position (θ = 0°) through an angle θ in a uniform electric field.",
    "variables": [
      {
        "symbol": "W",
        "meaning": "External work required",
        "unit": "J"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle of rotation from field direction",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Starting from θ = 0° (parallel to E⃗)"
    ],
    "signConvention": "Always positive for any non-zero rotation (0 < θ ≤ 180°).",
    "whenToUse": "Quick evaluation of standard rotation questions.",
    "examInsight": "Rotating by 90° costs W = pE. Rotating by 180° costs W = 2pE. Ratio W(180°) / W(90°) = 2.",
    "relatedIds": [
      "dipole-work-rotation",
      "dipole-equilibria"
    ],
    "dimensions": "[M L² T⁻²]",
    "isHighYield": true
  },
  {
    "id": "dipole-small-shm",
    "name": "Angular SHM Frequency of Dipole Oscillations",
    "module": "Dipole in a Uniform External Field",
    "moduleId": 10,
    "category": "Oscillations",
    "type": "equation",
    "latex": "T = 2\\pi \\sqrt{\\frac{I}{pE}} \\iff f = \\frac{1}{2\\pi}\\sqrt{\\frac{pE}{I}}, \\quad \\omega = \\sqrt{\\frac{pE}{I}}",
    "description": "When displaced by a small angle θ from stable equilibrium (θ = 0°), the dipole executes angular simple harmonic motion with period T.",
    "variables": [
      {
        "symbol": "T",
        "meaning": "Oscillation time period",
        "unit": "s"
      },
      {
        "symbol": "I",
        "meaning": "Moment of inertia of dipole about oscillation axis",
        "unit": "kg·m²"
      },
      {
        "symbol": "p",
        "meaning": "Dipole moment",
        "unit": "C·m"
      },
      {
        "symbol": "E",
        "meaning": "Electric field strength",
        "unit": "N/C"
      },
      {
        "symbol": "\\omega",
        "meaning": "Angular frequency of oscillation",
        "unit": "rad/s"
      }
    ],
    "validity": [
      "Small angle approximation: sin θ ≈ θ in radians",
      "Equation of motion: I d²θ/dt² = -pE sin θ ≈ -pE θ"
    ],
    "signConvention": "Restoring torque has negative sign: τ = -pE θ.",
    "whenToUse": "Finding frequency or measuring dipole moment / electric field from oscillation period.",
    "examInsight": "Identical mathematical structure to magnetic dipole in B-field: T = 2π√(I / MB). Period T is inversely proportional to √E.",
    "relatedIds": [
      "dipole-torque-vector",
      "dipole-equilibria"
    ],
    "dimensions": "[T]",
    "isHighYield": true
  },
  {
    "id": "dipole-nonuniform-force",
    "name": "Net Translational Force on Dipole in Non-Uniform Field",
    "module": "Dipole in a Uniform External Field",
    "moduleId": 10,
    "category": "Non-Uniform Field",
    "type": "equation",
    "latex": "\\vec{F}_{\\text{net}} = (\\vec{p} \\cdot \\nabla)\\vec{E} \\implies F_x = p_x \\frac{\\partial E_x}{\\partial x} = p \\frac{dE}{dx}",
    "description": "In a non-uniform electric field with a spatial gradient dE/dx, the forces on +q and -q do not cancel, producing a net translational force.",
    "variables": [
      {
        "symbol": "\\vec{F}_{\\text{net}}",
        "meaning": "Net translational force on dipole",
        "unit": "N"
      },
      {
        "symbol": "dE/dx",
        "meaning": "Spatial electric field gradient along dipole axis",
        "unit": "N/(C·m) or V/m²"
      }
    ],
    "validity": [
      "Field varies noticeably over dipole length 2a",
      "If p⃗ is parallel to E⃗, dipole is pulled toward regions of STRONGER field"
    ],
    "signConvention": "If p⃗ is antiparallel to E⃗, dipole is repelled toward regions of WEAKER field.",
    "whenToUse": "Explaining why a charged comb attracts neutral bits of paper (comb creates non-uniform field, inducing dipoles that are attracted toward comb).",
    "examInsight": "A neutral atom or paper bit is attracted to a charged rod REGARDLESS of the rod's sign (positive or negative) because induced p⃗ always aligns with E⃗!",
    "relatedIds": [
      "dipole-net-force-uniform"
    ],
    "dimensions": "[M L T⁻²]",
    "isHighYield": true
  },
  {
    "id": "continuous-densities",
    "name": "Linear, Surface, and Volume Charge Densities",
    "module": "Continuous Charge Distribution",
    "moduleId": 11,
    "category": "Charge Densities",
    "type": "core",
    "latex": "\\lambda = \\frac{dq}{dl}\\;[\\text{C/m}], \\quad \\sigma = \\frac{dq}{dA}\\;[\\text{C/m}^2], \\quad \\rho = \\frac{dq}{dV}\\;[\\text{C/m}^3]",
    "description": "Macroscopic continuous descriptions of charge distributions replacing discrete delta sums by continuum differentials.",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "Linear charge density",
        "unit": "C/m"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Surface charge density",
        "unit": "C/m²"
      },
      {
        "symbol": "\\rho",
        "meaning": "Volume charge density",
        "unit": "C/m³"
      }
    ],
    "validity": [
      "Macroscopic continuous limit where individual granular atomic charges average out",
      "Total charge: Q = ∫ λ dl = ∬ σ dA = ∭ ρ dV"
    ],
    "signConvention": "Densities carry the algebraic sign of local net charge.",
    "whenToUse": "Setting up integrals for rods, rings, disks, sheets, shells, and spheres.",
    "examInsight": "Dimensional formulas: [λ] = [L⁻¹ T I], [σ] = [L⁻² T I], [ρ] = [L⁻³ T I]. Keep their units distinct in calculations!",
    "relatedIds": [
      "continuous-field-int"
    ],
    "dimensions": "[L⁻³ T I]",
    "isHighYield": true
  },
  {
    "id": "continuous-field-int",
    "name": "General Continuous Electric Field Volume Integral",
    "module": "Continuous Charge Distribution",
    "moduleId": 11,
    "category": "Field Integral",
    "type": "equation",
    "latex": "\\vec{E}(\\vec{r}) = \\frac{1}{4\\pi\\varepsilon_0}\\iiint_V \\frac{\\rho(\\vec{r}')}{|\\vec{r} - \\vec{r}'|^3}(\\vec{r} - \\vec{r}')\\,dV'",
    "description": "General Coulomb-superposition integral for the electric field at point r⃗ produced by a continuous 3D volume charge distribution ρ(r⃗').",
    "variables": [
      {
        "symbol": "\\vec{E}(\\vec{r})",
        "meaning": "Resultant electric field vector",
        "unit": "N/C"
      },
      {
        "symbol": "\\rho(\\vec{r}')",
        "meaning": "Volume charge density at source point",
        "unit": "C/m³"
      },
      {
        "symbol": "dV'",
        "meaning": "Differential volume element at source",
        "unit": "m³"
      }
    ],
    "validity": [
      "Integration performed over all space where charge density ρ is non-zero"
    ],
    "signConvention": "Points away from positive charge elements, toward negative elements.",
    "whenToUse": "Fundamental integral formulation of classical electrostatics.",
    "examInsight": "For surface distributions, replace ρ dV' with σ dA'. For line distributions, replace with λ dl'.",
    "relatedIds": [
      "continuous-densities",
      "ring-axial-field"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": false
  },
  {
    "id": "ring-axial-field",
    "name": "Electric Field on the Axis of a Uniformly Charged Ring",
    "module": "Continuous Charge Distribution",
    "moduleId": 11,
    "category": "Ring Field",
    "type": "core",
    "latex": "E_x(x) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q x}{(x^2 + R^2)^{3/2}} = \\frac{k_e Q x}{(x^2 + R^2)^{3/2}}",
    "description": "Electric field along the symmetry axis of a thin circular ring of radius R carrying total charge Q uniformly distributed along its circumference.",
    "variables": [
      {
        "symbol": "E_x(x)",
        "meaning": "Axial electric field intensity",
        "unit": "N/C"
      },
      {
        "symbol": "Q",
        "meaning": "Total charge on the ring",
        "unit": "C"
      },
      {
        "symbol": "R",
        "meaning": "Radius of circular ring",
        "unit": "m"
      },
      {
        "symbol": "x",
        "meaning": "Distance along perpendicular axis from ring center",
        "unit": "m"
      }
    ],
    "validity": [
      "Perpendicular symmetry axis passing through ring center",
      "At ring center (x = 0): E = 0 by circular symmetry cancellation",
      "Far from ring (x ≫ R): E ≈ k_e Q / x² (behaves as point charge Q)"
    ],
    "signConvention": "Points along the +x axis for positive charge Q.",
    "whenToUse": "Axial ring problems and building block for disk and cylinder fields.",
    "examInsight": "Near the center (x ≪ R), denominator ≈ R³, so E ≈ (k_e Q / R³) x (LINEAR in x!). A negative charge placed near center oscillates in SHM with ω = √(qQ / (4πε₀mR³))!",
    "relatedIds": [
      "ring-field-max",
      "disk-axial-field"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "ring-field-max",
    "name": "Location and Magnitude of Maximum Ring Field",
    "module": "Continuous Charge Distribution",
    "moduleId": 11,
    "category": "Extremum Calculation",
    "type": "equation",
    "latex": "x_{\\text{max}} = \\pm \\frac{R}{\\sqrt{2}} \\implies E_{\\text{max}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Q}{3\\sqrt{3} R^2} = \\frac{Q}{6\\sqrt{3}\\pi\\varepsilon_0 R^2}",
    "description": "The axial electric field of a circular ring reaches its absolute maximum at distance x = R/√2 from the ring center.",
    "variables": [
      {
        "symbol": "x_{\\text{max}}",
        "meaning": "Distance where axial field is maximized",
        "unit": "m"
      },
      {
        "symbol": "E_{\\text{max}}",
        "meaning": "Peak electric field value",
        "unit": "N/C"
      },
      {
        "symbol": "R",
        "meaning": "Ring radius",
        "unit": "m"
      }
    ],
    "validity": [
      "Obtained by setting first derivative to zero: dE/dx = 0",
      "d/dx [x (x² + R²)^(-3/2)] = (R² - 2x²)(x² + R²)^(-5/2) = 0 ⟹ x = ±R/√2"
    ],
    "signConvention": "Two symmetrical maximums on opposite sides of the ring (+R/√2 and -R/√2).",
    "whenToUse": "Finding peak field distance or evaluating force extrema on charges on ring axis.",
    "examInsight": "High-yield IISER question: At what distance is the field maximum? Answer: R/√2 ≈ 0.707 R. Many students mistakenly guess x = R or x = 0!",
    "relatedIds": [
      "ring-axial-field"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "disk-axial-field",
    "name": "Electric Field on the Axis of a Uniformly Charged Disk",
    "module": "Continuous Charge Distribution",
    "moduleId": 11,
    "category": "Disk Field",
    "type": "equation",
    "latex": "E_z(z) = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{z}{\\sqrt{z^2 + R^2}}\\right) = \\frac{\\sigma}{2\\varepsilon_0}(1 - \\cos\\theta)",
    "description": "Electric field along the perpendicular symmetry axis of a flat circular disk of radius R with uniform surface charge density σ.",
    "variables": [
      {
        "symbol": "E_z(z)",
        "meaning": "Axial electric field",
        "unit": "N/C"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Surface charge density (Q / πR²)",
        "unit": "C/m²"
      },
      {
        "symbol": "z",
        "meaning": "Axial distance from disk center",
        "unit": "m"
      },
      {
        "symbol": "R",
        "meaning": "Disk radius",
        "unit": "m"
      }
    ],
    "validity": [
      "Perpendicular symmetry axis of thin circular disk",
      "Near disk (z ≪ R): (1 - z/R) → 1, so E → σ / (2ε₀) (infinite sheet limit!)",
      "Far from disk (z ≫ R): E → (1/4πε₀)(Q / z²) (point charge limit!)"
    ],
    "signConvention": "Points away from disk along z for σ > 0.",
    "whenToUse": "Axial disk problems, and demonstrating the transition from infinite sheet to point charge.",
    "examInsight": "Notice that as R → ∞, the second term vanishes and E = σ/(2ε₀), proving that an infinite sheet is simply an infinitely large disk!",
    "relatedIds": [
      "ring-axial-field",
      "gauss-app-sheet"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "finite-rod-bisector",
    "name": "Electric Field of a Finite Line Charge on Perpendicular Bisector",
    "module": "Continuous Charge Distribution",
    "moduleId": 11,
    "category": "Line Charge",
    "type": "equation",
    "latex": "E_\\perp = \\frac{\\lambda}{2\\pi\\varepsilon_0 y}\\sin\\theta_0 = \\frac{\\lambda L}{2\\pi\\varepsilon_0 y\\sqrt{L^2 + 4y^2}}, \\quad E_\\parallel = 0",
    "description": "Electric field produced by a straight rod of length L carrying uniform linear charge density λ, at perpendicular distance y from its midpoint.",
    "variables": [
      {
        "symbol": "E_\\perp",
        "meaning": "Perpendicular electric field component",
        "unit": "N/C"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Linear charge density (Q/L)",
        "unit": "C/m"
      },
      {
        "symbol": "y",
        "meaning": "Perpendicular distance from rod midpoint",
        "unit": "m"
      },
      {
        "symbol": "L",
        "meaning": "Total length of rod",
        "unit": "m"
      },
      {
        "symbol": "\\theta_0",
        "meaning": "Semi-angle subtended by half-rod at observation point",
        "unit": "rad"
      }
    ],
    "validity": [
      "Observation point on perpendicular bisector (parallel components cancel: E_∥ = 0)",
      "As L → ∞: sin θ₀ → 1, recovering infinite line charge formula E = λ / (2πε₀y)"
    ],
    "signConvention": "Points radially outward perpendicular to the rod for λ > 0.",
    "whenToUse": "Finite rod questions where length L is not much larger than distance y.",
    "examInsight": "For a finite wire: E = (2k_e λ / y) sin θ₀. Always remember the sin θ₀ factor!",
    "relatedIds": [
      "gauss-app-line",
      "circular-arc-center"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "circular-arc-center",
    "name": "Electric Field at Center of Curvature of a Circular Arc",
    "module": "Continuous Charge Distribution",
    "moduleId": 11,
    "category": "Circular Arc",
    "type": "equation",
    "latex": "E = \\frac{2 k_e \\lambda}{R}\\sin\\left(\\frac{\\phi}{2}\\right) = \\frac{\\lambda}{2\\pi\\varepsilon_0 R}\\sin\\left(\\frac{\\phi}{2}\\right)",
    "description": "Electric field at the center of curvature of a circular arc of radius R subtending total angle ϕ at its center, with uniform linear charge density λ.",
    "variables": [
      {
        "symbol": "E",
        "meaning": "Electric field at center of arc",
        "unit": "N/C"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Linear charge density",
        "unit": "C/m"
      },
      {
        "symbol": "R",
        "meaning": "Radius of circular arc",
        "unit": "m"
      },
      {
        "symbol": "\\phi",
        "meaning": "Total subtended angle in radians",
        "unit": "rad"
      }
    ],
    "validity": [
      "Semicircular arc (ϕ = π): sin(π/2) = 1 ⟹ E = 2k_e λ / R = λ / (2πε₀R)",
      "Quarter circular arc (ϕ = π/2): sin(π/4) = 1/√2 ⟹ E = √2 k_e λ / R",
      "Full circular ring (ϕ = 2π): sin(π) = 0 ⟹ E = 0"
    ],
    "signConvention": "Directed along the angle bisector away from arc (for λ > 0).",
    "whenToUse": "Semicircle or quarter-circle wire problems.",
    "examInsight": "For a semicircle of charge Q and radius R: λ = Q / (πR), so E = 2k_e (Q / πR) / R = 2k_e Q / (πR²).",
    "relatedIds": [
      "ring-axial-field",
      "finite-rod-bisector"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "semi-infinite-wire",
    "name": "Electric Field Near Endpoint of a Semi-Infinite Wire",
    "module": "Continuous Charge Distribution",
    "moduleId": 11,
    "category": "Semi-Infinite Wire",
    "type": "equation",
    "latex": "E_\\perp = \\frac{k_e \\lambda}{y}, \\quad E_\\parallel = \\frac{k_e \\lambda}{y} \\implies E_{\\text{net}} = \\sqrt{E_\\perp^2 + E_\\parallel^2} = \\frac{\\sqrt{2}k_e \\lambda}{y} \\text{ at } 45^\\circ",
    "description": "Electric field at a point opposite the endpoint of a semi-infinite straight uniformly charged wire at perpendicular distance y.",
    "variables": [
      {
        "symbol": "E_{\\text{net}}",
        "meaning": "Net electric field magnitude",
        "unit": "N/C"
      },
      {
        "symbol": "E_\\perp",
        "meaning": "Perpendicular field component",
        "unit": "N/C"
      },
      {
        "symbol": "E_\\parallel",
        "meaning": "Parallel field component",
        "unit": "N/C"
      },
      {
        "symbol": "y",
        "meaning": "Perpendicular distance from wire endpoint",
        "unit": "m"
      }
    ],
    "validity": [
      "Opposite the end of a semi-infinite wire (angles θ₁ = 0, θ₂ = 90°)",
      "E_⊥ = k_e λ/y (sin 90° - sin 0°) = k_e λ/y; E_∥ = k_e λ/y (cos 0° - cos 90°) = k_e λ/y"
    ],
    "signConvention": "E_⊥ points away from wire; E_∥ points away from endpoint parallel to wire.",
    "whenToUse": "Wire bent into a hairpin or semi-infinite line segments.",
    "examInsight": "Because E_⊥ = E_∥, the net field makes an exact 45° angle with the wire!",
    "relatedIds": [
      "finite-rod-bisector",
      "gauss-app-line"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-integral-law",
    "name": "Gauss's Law Integral Formulation",
    "module": "Gauss's Law",
    "moduleId": 12,
    "category": "Maxwell Equation",
    "type": "core",
    "latex": "\\oint_S \\vec{E} \\cdot d\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}",
    "description": "The net outward electric flux through any closed Gaussian surface S equals the net algebraic charge enclosed within that surface divided by ε₀.",
    "variables": [
      {
        "symbol": "\\oint_S \\vec{E}\\cdot d\\vec{A}",
        "meaning": "Net electric flux through closed surface",
        "unit": "N·m²/C or V·m"
      },
      {
        "symbol": "Q_{\\text{enc}}",
        "meaning": "Net algebraic charge enclosed inside S",
        "unit": "C"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Vacuum permittivity (8.854 × 10⁻¹² F/m)",
        "unit": "F/m"
      }
    ],
    "validity": [
      "Universal physical law for all static and time-dependent electric fields (First Maxwell Equation)",
      "Applies to ANY closed surface of arbitrary shape, size, or location",
      "Valid in linear dielectric medium by replacing ε₀ with ε = K ε₀"
    ],
    "signConvention": "Outward flux is positive (Q_enc > 0); inward flux is negative (Q_enc < 0).",
    "whenToUse": "To calculate flux through closed surfaces or compute electric fields when high symmetry exists.",
    "examInsight": "The electric field E⃗ in the integral is the field produced by ALL charges (both inside and outside)! But the integral equals ONLY Q_enc / ε₀ because flux from outside charges nets to zero.",
    "relatedIds": [
      "gauss-differential",
      "gauss-enclosed-charge",
      "gauss-external-charge"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-differential",
    "name": "Gauss's Law Differential / Point Formulation",
    "module": "Gauss's Law",
    "moduleId": 12,
    "category": "Differential Maxwell Form",
    "type": "theorem",
    "latex": "\\nabla \\cdot \\vec{E} = \\frac{\\rho}{\\varepsilon_0} \\iff \\frac{\\partial E_x}{\\partial x} + \\frac{\\partial E_y}{\\partial y} + \\frac{\\partial E_z}{\\partial z} = \\frac{\\rho}{\\varepsilon_0}",
    "description": "Point-by-point local differential form of Gauss's law stating that the spatial divergence of the electric field at any point in space equals the local charge density divided by ε₀.",
    "variables": [
      {
        "symbol": "\\nabla \\cdot \\vec{E}",
        "meaning": "Divergence of electric field vector",
        "unit": "N/(C·m) or V/m²"
      },
      {
        "symbol": "\\rho",
        "meaning": "Local volume charge density at that specific point",
        "unit": "C/m³"
      }
    ],
    "validity": [
      "Applies at every individual point in continuous space",
      "Derived from integral form using Gauss's divergence theorem: ∮ E⃗ · dA⃗ = ∭ (∇ · E⃗) dV"
    ],
    "signConvention": "Points with positive divergence (∇ · E > 0) are sources of field lines; points with ∇ · E < 0 are sinks.",
    "whenToUse": "Given an electric field vector E⃗(x,y,z), to find the charge distribution ρ(x,y,z) that created it.",
    "examInsight": "If E⃗ = α x î, then ∇ · E = dE_x/dx = α. Therefore, the volume charge density is uniform: ρ = ε₀ α!",
    "relatedIds": [
      "gauss-integral-law",
      "continuous-densities"
    ],
    "dimensions": "[L⁻³ T I]",
    "isHighYield": true
  },
  {
    "id": "gauss-enclosed-charge",
    "name": "Net Enclosed Algebraic Charge Summation",
    "module": "Gauss's Law",
    "moduleId": 12,
    "category": "Enclosed Charge",
    "type": "conservation",
    "latex": "Q_{\\text{enc}} = \\sum_{i \\in V} q_i + \\iiint_V \\rho(\\vec{r})\\,dV",
    "description": "Total charge enclosed within a Gaussian surface, computed by summing all discrete point charges and integrating continuous volume densities inside volume V.",
    "variables": [
      {
        "symbol": "Q_{\\text{enc}}",
        "meaning": "Total net enclosed charge",
        "unit": "C"
      },
      {
        "symbol": "q_i",
        "meaning": "Discrete point charges inside volume V",
        "unit": "C"
      },
      {
        "symbol": "\\rho(\\vec{r})",
        "meaning": "Continuous volume charge density inside V",
        "unit": "C/m³"
      }
    ],
    "validity": [
      "Charges outside boundary surface S contribute ZERO to Q_enc",
      "Sign of each charge (+/-) must be retained"
    ],
    "signConvention": "Algebraic sum: if +5 μC and -5 μC are enclosed, Q_enc = 0 ⟹ net flux is zero.",
    "whenToUse": "Evaluating the right-hand side of Gauss's law.",
    "examInsight": "An electric dipole enclosed inside a closed surface has Q_enc = +q + (-q) = 0. Therefore, net flux through ANY closed surface enclosing a dipole is ZERO!",
    "relatedIds": [
      "gauss-integral-law",
      "flux-closed-surface"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "gauss-external-charge",
    "name": "External Charge Zero Net Flux Theorem",
    "module": "Gauss's Law",
    "moduleId": 12,
    "category": "Gauss Theorem",
    "type": "theorem",
    "latex": "\\oint_S \\vec{E}_{\\text{ext}} \\cdot d\\vec{A} = 0 \\quad (\\text{even though } \\vec{E}_{\\text{ext}}(\\vec{r}) \\ne 0 \\text{ on } S)",
    "description": "Any charge located outside a closed Gaussian surface S contributes zero to the net total flux across S, because every field line entering S must also leave S.",
    "variables": [
      {
        "symbol": "\\vec{E}_{\\text{ext}}",
        "meaning": "Electric field produced by external charges",
        "unit": "N/C"
      }
    ],
    "validity": [
      "Charge resides strictly outside the closed boundary S",
      "Crucial distinction between LOCAL electric field E⃗ and NET SURFACE FLUX Φ"
    ],
    "signConvention": "Entering flux (-Φ) exactly equals exiting flux (+Φ).",
    "whenToUse": "Multiple-choice questions testing conceptual understanding of Gauss's law.",
    "examInsight": "High-yield IISER trap: Does an external charge change the electric field E⃗ at points on S? YES! Does it change the total flux ∮ E⃗ · dA⃗? NO!",
    "relatedIds": [
      "gauss-integral-law",
      "flux-closed-surface"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-cube-center",
    "name": "Centered Point Charge Flux Through One Cube Face",
    "module": "Gauss's Law",
    "moduleId": 12,
    "category": "Cubic Symmetry",
    "type": "equation",
    "latex": "\\Phi_{\\text{face}} = \\frac{1}{6}\\oint \\vec{E} \\cdot d\\vec{A} = \\frac{q}{6\\varepsilon_0}",
    "description": "By symmetry, the electric flux through any ONE of the six identical square faces of a closed cube enclosing a point charge +q at its center is q/(6ε₀).",
    "variables": [
      {
        "symbol": "\\Phi_{\\text{face}}",
        "meaning": "Flux through a single face",
        "unit": "N·m²/C"
      },
      {
        "symbol": "q",
        "meaning": "Point charge placed at center",
        "unit": "C"
      }
    ],
    "validity": [
      "Charge must be positioned exactly at the geometric center of the cube",
      "Total flux through all 6 faces is q/ε₀"
    ],
    "signConvention": "Outward flux through face.",
    "whenToUse": "Standard IISER question on cube flux.",
    "examInsight": "Notice that the side length 'a' of the cube does NOT appear in the answer! The flux through one face is q/(6ε₀) regardless of cube size.",
    "relatedIds": [
      "gauss-integral-law",
      "gauss-cube-vertex"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-cube-vertex",
    "name": "Corner/Vertex Point Charge Total Flux Through Cube",
    "module": "Gauss's Law",
    "moduleId": 12,
    "category": "Cubic Symmetry",
    "type": "equation",
    "latex": "\\Phi_{\\text{cube}} = \\frac{q}{8\\varepsilon_0}, \\quad \\Phi_{\\text{adj-face}} = 0, \\quad \\Phi_{\\text{opp-face}} = \\frac{1}{3}\\left(\\frac{q}{8\\varepsilon_0}\\right) = \\frac{q}{24\\varepsilon_0}",
    "description": "A point charge +q placed at one vertex of a cube of side a is shared symmetrically among 8 identical adjacent cubes.",
    "variables": [
      {
        "symbol": "\\Phi_{\\text{cube}}",
        "meaning": "Total flux passing through that cube",
        "unit": "N·m²/C"
      },
      {
        "symbol": "\\Phi_{\\text{adj-face}}",
        "meaning": "Flux through each of the 3 faces meeting at that vertex",
        "unit": "N·m²/C"
      },
      {
        "symbol": "\\Phi_{\\text{opp-face}}",
        "meaning": "Flux through each of the 3 opposite faces",
        "unit": "N·m²/C"
      }
    ],
    "validity": [
      "Charge at one corner vertex of cube",
      "Field lines graze the 3 adjacent faces (E⃗ · dA⃗ = 0), so flux through them is identically zero"
    ],
    "signConvention": "Remaining flux divides equally among the 3 opposite faces.",
    "whenToUse": "Charge at corner of cube problems in competitive exams.",
    "examInsight": "IISER Favorite: Total flux through the cube is q/(8ε₀). Flux through each of the 3 adjacent faces is ZERO. Flux through each of the 3 opposite faces is q/(24ε₀)!",
    "relatedIds": [
      "gauss-cube-center",
      "gauss-cube-edge"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-cube-edge",
    "name": "Edge-Centered Point Charge Flux Through Cube",
    "module": "Gauss's Law",
    "moduleId": 12,
    "category": "Cubic Symmetry",
    "type": "equation",
    "latex": "\\Phi_{\\text{cube}} = \\frac{q}{4\\varepsilon_0}, \\quad \\Phi_{\\text{adj-face}} = 0, \\quad \\Phi_{\\text{rem-face}} = \\frac{q}{16\\varepsilon_0}",
    "description": "A point charge +q placed at the midpoint of an edge of a cube is shared symmetrically among 4 identical cubes.",
    "variables": [
      {
        "symbol": "\\Phi_{\\text{cube}}",
        "meaning": "Total flux through the cube",
        "unit": "N·m²/C"
      }
    ],
    "validity": [
      "Charge at midpoint of one edge",
      "Field lines lie in the planes of the two faces meeting at that edge (E⃗ · dA⃗ = 0)"
    ],
    "signConvention": "Remaining flux divides equally among the other 4 faces.",
    "whenToUse": "Crystallographic symmetry and edge charge problems.",
    "examInsight": "Flux through the 2 faces sharing the edge is 0. Flux through each of the remaining 4 faces is (q/4ε₀)/4 = q/(16ε₀).",
    "relatedIds": [
      "gauss-cube-vertex",
      "gauss-cube-face-center"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-cube-face-center",
    "name": "Face-Centered Point Charge Flux Through Cube",
    "module": "Gauss's Law",
    "moduleId": 12,
    "category": "Cubic Symmetry",
    "type": "equation",
    "latex": "\\Phi_{\\text{cube}} = \\frac{q}{2\\varepsilon_0}, \\quad \\Phi_{\\text{this-face}} = 0, \\quad \\Phi_{\\text{other-5}} = \\frac{q}{2\\varepsilon_0} \\;\\text{(Total through 5 faces)}",
    "description": "A point charge +q placed at the center of one face of a cube is shared by 2 identical cubes, so total flux through the cube is q/(2ε₀).",
    "variables": [
      {
        "symbol": "\\Phi_{\\text{cube}}",
        "meaning": "Total flux entering the cube",
        "unit": "N·m²/C"
      }
    ],
    "validity": [
      "Charge at center of square face",
      "Field lines graze the face containing the charge (E⃗ · dA⃗ = 0 on that face)"
    ],
    "signConvention": "All q/(2ε₀) exits through the other 5 faces.",
    "whenToUse": "Face-centered charge calculations.",
    "examInsight": "Flux through the face itself is 0 because E⃗ is tangential to that face. Flux through opposite face can be found using disk/solid-angle integration.",
    "relatedIds": [
      "gauss-cube-center",
      "gauss-cube-edge"
    ],
    "dimensions": "[M L³ T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-app-line",
    "name": "Infinite Uniform Line Charge Radial Electric Field",
    "module": "Applications of Gauss's Law",
    "moduleId": 13,
    "category": "Cylindrical Application",
    "type": "core",
    "latex": "E(r) = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2 k_e \\lambda}{r} \\implies E \\propto \\frac{1}{r}",
    "description": "Radial electric field at perpendicular distance r from an infinitely long straight wire carrying uniform linear charge density λ.",
    "variables": [
      {
        "symbol": "E(r)",
        "meaning": "Radial electric field magnitude",
        "unit": "N/C"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Linear charge density",
        "unit": "C/m"
      },
      {
        "symbol": "r",
        "meaning": "Perpendicular distance from wire",
        "unit": "m"
      }
    ],
    "validity": [
      "Infinitely long straight wire (or length L ≫ r and far from ends)",
      "Gaussian surface is a coaxial cylinder of radius r and length l: ∮ E⃗ · dA⃗ = E(2πrl) = λl/ε₀ ⟹ E = λ/(2πε₀r)"
    ],
    "signConvention": "Points radially away from wire for λ > 0; radially toward wire for λ < 0.",
    "whenToUse": "Long wires, transmission lines, coaxial cables.",
    "examInsight": "Notice the 1/r scaling! Point charge: E ∝ 1/r². Infinite wire: E ∝ 1/r. Infinite sheet: E ∝ r⁰ (constant).",
    "relatedIds": [
      "finite-rod-bisector",
      "gauss-app-sheet"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-app-sheet",
    "name": "Infinite Thin Non-Conducting Sheet Electric Field",
    "module": "Applications of Gauss's Law",
    "moduleId": 13,
    "category": "Planar Application",
    "type": "core",
    "latex": "E = \\frac{\\sigma}{2\\varepsilon_0} \\implies E \\text{ is INDEPENDENT of distance } r",
    "description": "Electric field produced by an infinite flat non-conducting plane sheet with uniform surface charge density σ is uniform and independent of distance from the sheet.",
    "variables": [
      {
        "symbol": "E",
        "meaning": "Electric field intensity",
        "unit": "N/C"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Surface charge density",
        "unit": "C/m²"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Permittivity of vacuum",
        "unit": "F/m"
      }
    ],
    "validity": [
      "Infinite planar thin non-conducting sheet (or distance r ≪ sheet dimensions)",
      "Pillbox of cross-section A: flux is E A + E A = 2EA = σA/ε₀ ⟹ E = σ/(2ε₀)"
    ],
    "signConvention": "Points perpendicularly AWAY from sheet on both sides if σ > 0; toward sheet if σ < 0.",
    "whenToUse": "Capacitor plates, large charged sheets, uniform field generation.",
    "examInsight": "DO NOT CONFUSE WITH CONDUCTOR! Non-conducting sheet: E = σ/(2ε₀). Conductor surface: E = σ/ε₀. Factor of 2 difference is tested repeatedly in IISER IAT!",
    "relatedIds": [
      "gauss-app-conductor",
      "gauss-app-opp-sheets"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-app-opp-sheets",
    "name": "Two Oppositely Charged Parallel Non-Conducting Sheets",
    "module": "Applications of Gauss's Law",
    "moduleId": 13,
    "category": "Planar Application",
    "type": "equation",
    "latex": "E_{\\text{between}} = \\frac{\\sigma}{\\varepsilon_0}, \\quad E_{\\text{outside}} = 0",
    "description": "Electric field between two large parallel non-conducting sheets carrying equal and opposite surface charge densities +σ and -σ.",
    "variables": [
      {
        "symbol": "E_{\\text{between}}",
        "meaning": "Uniform field between the plates",
        "unit": "N/C"
      },
      {
        "symbol": "E_{\\text{outside}}",
        "meaning": "Field outside the two plates",
        "unit": "N/C"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Surface charge density magnitude",
        "unit": "C/m²"
      }
    ],
    "validity": [
      "Large plates with separation d ≪ plate dimensions (negligible edge fringing)",
      "Superposition: Between plates: E = σ/(2ε₀) + σ/(2ε₀) = σ/ε₀. Outside: fields cancel to 0"
    ],
    "signConvention": "Points from positive sheet (+σ) toward negative sheet (-σ).",
    "whenToUse": "Parallel plate capacitors and uniform deflection field chambers.",
    "examInsight": "Field between plates is UNIFORM and equals σ/ε₀. Potential difference: V = E d = (σ/ε₀) d.",
    "relatedIds": [
      "gauss-app-sheet",
      "gauss-app-same-sheets"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-app-same-sheets",
    "name": "Two Identically Charged Parallel Non-Conducting Sheets",
    "module": "Applications of Gauss's Law",
    "moduleId": 13,
    "category": "Planar Application",
    "type": "equation",
    "latex": "E_{\\text{between}} = 0, \\quad E_{\\text{outside}} = \\frac{\\sigma}{\\varepsilon_0}",
    "description": "Electric field when two large parallel sheets carry identical positive surface charge densities +σ.",
    "variables": [
      {
        "symbol": "E_{\\text{between}}",
        "meaning": "Field between identically charged plates",
        "unit": "N/C"
      },
      {
        "symbol": "E_{\\text{outside}}",
        "meaning": "Field in regions outside plates",
        "unit": "N/C"
      }
    ],
    "validity": [
      "Identical surface densities +σ on both sheets",
      "Superposition: Between: σ/(2ε₀) - σ/(2ε₀) = 0. Outside: σ/(2ε₀) + σ/(2ε₀) = σ/ε₀"
    ],
    "signConvention": "Points outward away from both sheets.",
    "whenToUse": "Symmetric parallel sheet configurations.",
    "examInsight": "Contrast with oppositely charged sheets: Oppositely charged gives field INSIDE and zero outside. Identically charged gives ZERO inside and field outside!",
    "relatedIds": [
      "gauss-app-opp-sheets"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-app-conductor",
    "name": "Electric Field Immediately Outside a Charged Conductor",
    "module": "Applications of Gauss's Law",
    "moduleId": 13,
    "category": "Conductor Application",
    "type": "core",
    "latex": "E = \\frac{\\sigma}{\\varepsilon_0}\\,\\hat{n}",
    "description": "Field just outside any conductor in electrostatic equilibrium, derived using a Gaussian pillbox with one face inside the metal (where E=0) and one face outside.",
    "variables": [
      {
        "symbol": "E",
        "meaning": "Electric field magnitude",
        "unit": "N/C"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Local surface charge density on conductor",
        "unit": "C/m²"
      }
    ],
    "validity": [
      "Immediately outside conductor surface of arbitrary shape",
      "Pillbox inner base has E = 0, sides parallel to E⃗, outer base has flux EA = σA/ε₀ ⟹ E = σ/ε₀"
    ],
    "signConvention": "Normal outward for σ > 0; normal inward for σ < 0.",
    "whenToUse": "Finding field near any metallic conducting body in equilibrium.",
    "examInsight": "Why is it σ/ε₀ for conductor but σ/(2ε₀) for thin sheet? Because in conductor, all field lines exit into the outside (zero inside). In a thin sheet, field lines exit from BOTH sides!",
    "relatedIds": [
      "cond-surface-normal",
      "gauss-app-sheet"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-app-shell-in",
    "name": "Uniform Spherical Shell Interior Electric Field",
    "module": "Applications of Gauss's Law",
    "moduleId": 13,
    "category": "Spherical Application",
    "type": "core",
    "latex": "E_{\\text{in}}(r) = 0 \\quad (\\text{for all } r < R)",
    "description": "The electric field inside a uniformly charged thin spherical shell of radius R is identically zero everywhere within the interior cavity.",
    "variables": [
      {
        "symbol": "E_{\\text{in}}(r)",
        "meaning": "Electric field inside spherical shell",
        "unit": "N/C"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from center (r < R)",
        "unit": "m"
      },
      {
        "symbol": "R",
        "meaning": "Shell radius",
        "unit": "m"
      }
    ],
    "validity": [
      "Spherical Gaussian surface of radius r < R encloses Q_enc = 0 ⟹ ∮ E⃗ · dA⃗ = E(4πr²) = 0 ⟹ E = 0",
      "Valid for both conducting and non-conducting thin spherical shells"
    ],
    "signConvention": "Field is identically zero throughout interior.",
    "whenToUse": "Shell theorem applications in electrostatics and gravitation.",
    "examInsight": "E = 0 inside, BUT the potential V is NOT zero! The potential is uniform and constant: V = k_e Q / R everywhere inside the shell!",
    "relatedIds": [
      "gauss-app-shell-out",
      "gauss-app-solid-in"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-app-shell-out",
    "name": "Uniform Spherical Shell Exterior Electric Field",
    "module": "Applications of Gauss's Law",
    "moduleId": 13,
    "category": "Spherical Application",
    "type": "core",
    "latex": "E_{\\text{out}}(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2} = \\frac{k_e Q}{r^2} \\quad (\\text{for } r \\ge R)",
    "description": "Outside a uniformly charged spherical shell, the electric field is identical to that of a single point charge Q concentrated at the geometric center.",
    "variables": [
      {
        "symbol": "E_{\\text{out}}(r)",
        "meaning": "Exterior electric field",
        "unit": "N/C"
      },
      {
        "symbol": "Q",
        "meaning": "Total charge on shell (4πR² σ)",
        "unit": "C"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from center (r ≥ R)",
        "unit": "m"
      }
    ],
    "validity": [
      "Any point on or outside shell surface (r ≥ R)",
      "At surface r = R: E(R) = k_e Q / R² = σ / ε₀"
    ],
    "signConvention": "Radially outward for Q > 0.",
    "whenToUse": "Exterior field of charged spheres, shells, and planetary models.",
    "examInsight": "There is a discontinuous step jump in E at r = R: ΔE = E_out(R) - E_in(R) = σ/ε₀ - 0 = σ/ε₀!",
    "relatedIds": [
      "gauss-app-shell-in",
      "gauss-app-solid-out"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-app-solid-in",
    "name": "Uniform Solid Dielectric Sphere Interior Electric Field",
    "module": "Applications of Gauss's Law",
    "moduleId": 13,
    "category": "Spherical Application",
    "type": "core",
    "latex": "E_{\\text{in}}(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q r}{R^3} = \\frac{\\rho r}{3\\varepsilon_0} \\implies E \\propto r \\quad (r \\le R)",
    "description": "Inside a uniformly charged solid non-conducting sphere of radius R carrying total charge Q, the electric field increases linearly with radial distance r from 0 at the center to maximum at the surface.",
    "variables": [
      {
        "symbol": "E_{\\text{in}}(r)",
        "meaning": "Interior electric field",
        "unit": "N/C"
      },
      {
        "symbol": "Q",
        "meaning": "Total charge distributed uniformly throughout sphere volume",
        "unit": "C"
      },
      {
        "symbol": "\\rho",
        "meaning": "Volume charge density: Q / (4/3 π R³)",
        "unit": "C/m³"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from center (r ≤ R)",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniform volume charge density ρ throughout solid sphere",
      "Gaussian sphere of radius r encloses Q_enc = Q(r³/R³) ⟹ E(4πr²) = Q r³ / (ε₀ R³) ⟹ E = k_e Q r / R³"
    ],
    "signConvention": "Radially outward for Q > 0. At center r = 0, E = 0.",
    "whenToUse": "Uniformly charged dielectric spheres and Thomson atomic model calculations.",
    "examInsight": "At r = R/2, the field is exactly half the maximum surface field: E(R/2) = E_max / 2. Inside, E is linear (E ∝ r); outside, E is inverse-square (E ∝ 1/r²).",
    "relatedIds": [
      "gauss-app-solid-out",
      "gauss-app-shell-in"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-app-solid-out",
    "name": "Uniform Solid Dielectric Sphere Exterior Electric Field",
    "module": "Applications of Gauss's Law",
    "moduleId": 13,
    "category": "Spherical Application",
    "type": "core",
    "latex": "E_{\\text{out}}(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2} = \\frac{\\rho R^3}{3\\varepsilon_0 r^2} \\implies E \\propto \\frac{1}{r^2} \\quad (r \\ge R)",
    "description": "Outside a uniform solid dielectric sphere, the field falls off as 1/r², identical to a point charge Q placed at the origin.",
    "variables": [
      {
        "symbol": "E_{\\text{out}}(r)",
        "meaning": "Exterior electric field",
        "unit": "N/C"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from center (r ≥ R)",
        "unit": "m"
      }
    ],
    "validity": [
      "Valid for r ≥ R",
      "At r = R, E_in(R) = E_out(R) = k_e Q / R²: CONTINUOUS at the surface boundary!"
    ],
    "signConvention": "Radially outward for Q > 0.",
    "whenToUse": "Finding field at exterior points of a solid charged sphere.",
    "examInsight": "Notice that unlike the thin shell, the electric field of a solid sphere is completely CONTINUOUS at r = R! There is no step jump in E.",
    "relatedIds": [
      "gauss-app-solid-in",
      "gauss-app-shell-out"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  },
  {
    "id": "gauss-app-cylinder-solid",
    "name": "Uniform Solid Charged Dielectric Cylinder Field",
    "module": "Applications of Gauss's Law",
    "moduleId": 13,
    "category": "Cylindrical Application",
    "type": "equation",
    "latex": "E_{\\text{in}}(r) = \\frac{\\rho r}{2\\varepsilon_0} \\quad (r \\le R), \\quad E_{\\text{out}}(r) = \\frac{\\rho R^2}{2\\varepsilon_0 r} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} \\quad (r \\ge R)",
    "description": "Electric field inside and outside an infinitely long solid cylinder of radius R carrying uniform volume charge density ρ.",
    "variables": [
      {
        "symbol": "E(r)",
        "meaning": "Electric field intensity",
        "unit": "N/C"
      },
      {
        "symbol": "\\rho",
        "meaning": "Volume charge density",
        "unit": "C/m³"
      },
      {
        "symbol": "R",
        "meaning": "Cylinder radius",
        "unit": "m"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from cylinder axis",
        "unit": "m"
      }
    ],
    "validity": [
      "Long dielectric cylinder far from ends",
      "Continuous at r = R: E(R) = ρR / (2ε₀)"
    ],
    "signConvention": "Radially away from axis for ρ > 0.",
    "whenToUse": "Thick charged cables and particle beam pipes.",
    "examInsight": "Inside: E ∝ r (linear with slope ρ/(2ε₀)). Outside: E ∝ 1/r. Identical boundary continuity to solid sphere.",
    "relatedIds": [
      "gauss-app-line",
      "gauss-app-solid-in"
    ],
    "dimensions": "[M L T⁻³ I⁻¹]",
    "isHighYield": true
  }
];

// ── 45 HIGH-YIELD IISER IAT EXAM PITFALLS & TRAPS ──────────────────────

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-1",
    "title": "Dipole Moment Vector Direction: Physics vs Chemistry",
    "trap": "Assuming the electric dipole moment points from positive to negative in Physics.",
    "correctConcept": "In Physics, p⃗ is defined to point from the NEGATIVE charge (-q) to the POSITIVE charge (+q). Chemistry defines it in reverse (from + to -).",
    "formula": "\\vec{p} = q \\vec{d} \\quad (\\text{from } -q \\text{ to } +q)",
    "highYieldTag": "Physics vs Chemistry Direction Trap"
  },
  {
    "id": "trap-2",
    "title": "Uniform Field on Dipole: Force vs Torque",
    "trap": "Believing a dipole in a uniform electric field accelerates linearly.",
    "correctConcept": "In a uniform electric field, the net translational force on a dipole is STRICTLY ZERO (F_net = +qE - qE = 0). It experiences only a rotational torque τ = p × E.",
    "formula": "\\vec{F}_{\\text{net}} = 0, \\quad \\vec{\\tau} = \\vec{p} \\times \\vec{E}",
    "highYieldTag": "Zero Net Force Trap"
  },
  {
    "id": "trap-3",
    "title": "Non-Uniform Field on Dipole: Non-Zero Net Force",
    "trap": "Assuming a dipole experiences zero net force in ALL electric fields.",
    "correctConcept": "In a non-uniform field with a spatial gradient ∂E/∂x ≠ 0, the forces at +q and -q do not cancel. The net force is F = p (dE/dx).",
    "formula": "F_x = p_x \\frac{\\partial E_x}{\\partial x}",
    "highYieldTag": "Field Gradient Force"
  },
  {
    "id": "trap-4",
    "title": "Zero Flux Does NOT Imply Zero Electric Field",
    "trap": "Concluding that if net electric flux through a surface is zero, the electric field must be zero everywhere on the surface.",
    "correctConcept": "∮ E⃗ · dA⃗ = 0 only guarantees that net enclosed charge Q_enc = 0. E⃗ can be non-zero everywhere on the surface (e.g. cylinder in uniform field).",
    "formula": "\\oint_S \\vec{E}\\cdot d\\vec{A} = 0 \\centernot\\implies \\vec{E} = 0",
    "highYieldTag": "Flux vs Field Fallacy"
  },
  {
    "id": "trap-5",
    "title": "Zero Electric Field DOES Imply Zero Flux",
    "trap": "Thinking that if E = 0 on a closed surface, flux could still be non-zero.",
    "correctConcept": "If E⃗ = 0 at every point on a closed surface, then ∮ E⃗ · dA⃗ is identically zero, which proves Q_enc must be zero.",
    "formula": "\\vec{E}(\\vec{r}) = 0 \\;\\forall\\; \\vec{r} \\in S \\implies \\Phi_E = 0",
    "highYieldTag": "Converse Implication"
  },
  {
    "id": "trap-6",
    "title": "Role of External Charges in Gauss's Law",
    "trap": "Believing that external charges do not affect the electric field at points on a Gaussian surface.",
    "correctConcept": "External charges DO contribute to the local electric field E⃗ at every point on the surface. However, their net integral over the entire closed surface sums to zero.",
    "formula": "\\oint_S \\vec{E}_{\\text{ext}} \\cdot d\\vec{A} = 0 \\quad (\\vec{E}_{\\text{ext}} \\ne 0)",
    "highYieldTag": "External Charge Misconception"
  },
  {
    "id": "trap-7",
    "title": "Conductor Surface Field vs Infinite Sheet Field",
    "trap": "Using E = σ/(2ε₀) for the surface of a charged metallic conductor.",
    "correctConcept": "For an isolated non-conducting sheet, E = σ/(2ε₀). For a conductor surface in equilibrium, E = σ/ε₀ (twice as strong because interior field is zero).",
    "formula": "E_{\\text{conductor}} = \\frac{\\sigma}{\\varepsilon_0} = 2 E_{\\text{sheet}}",
    "highYieldTag": "Factor of 2 Exam Trap"
  },
  {
    "id": "trap-8",
    "title": "Field Inside a Cavity in an Isolated Conductor",
    "trap": "Assuming the field inside any cavity in a conductor is always zero.",
    "correctConcept": "The field inside an EMPTY uncharged cavity is zero. But if a charge +q is placed INSIDE the cavity, the field in the cavity is non-zero!",
    "formula": "\\vec{E}_{\\text{cavity}} = 0 \\iff q_{\\text{enclosed}} = 0",
    "highYieldTag": "Cavity Charge Trap"
  },
  {
    "id": "trap-9",
    "title": "Induced Charge on Conductor Cavity Walls",
    "trap": "Thinking that placing +q in a cavity induces +q on the cavity inner wall.",
    "correctConcept": "Drawing a Gaussian surface inside the metal bulk (where E = 0) proves that the inner wall acquires charge -q, and +q is shed onto the outer surface.",
    "formula": "q_{\\text{inner}} = -q, \\quad q_{\\text{outer}} = +q",
    "highYieldTag": "Cavity Induction Sign"
  },
  {
    "id": "trap-10",
    "title": "Potential vs Field Inside a Charged Spherical Shell",
    "trap": "Believing that because E = 0 inside a charged spherical shell, the electric potential V is also zero.",
    "correctConcept": "E = -dV/dr = 0 means V is CONSTANT inside the shell, equal to its surface value: V_in = k_e Q / R ≠ 0!",
    "formula": "E_{\\text{in}} = 0 \\implies V_{\\text{in}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R} = \\text{constant}",
    "highYieldTag": "Potential vs Field Disconnect"
  },
  {
    "id": "trap-11",
    "title": "Ring Axial Field Maximum Location",
    "trap": "Assuming the axial field of a charged ring is maximum at the center (x = 0) or at x = R.",
    "correctConcept": "The field at the center is ZERO by symmetry. The field peaks at x = ±R/√2 ≈ 0.707 R, where dE/dx = 0.",
    "formula": "x_{\\text{max}} = \\pm \\frac{R}{\\sqrt{2}}, \\quad E_{\\text{max}} = \\frac{Q}{6\\sqrt{3}\\pi\\varepsilon_0 R^2}",
    "highYieldTag": "Ring Max Field Location"
  },
  {
    "id": "trap-12",
    "title": "Angle in Electric Flux Formula: Normal vs Surface",
    "trap": "Using the angle the field makes with the flat surface itself in Φ = EA cos θ.",
    "correctConcept": "θ is measured relative to the NORMAL vector n̂ (perpendicular to surface). If E makes angle α with the plane, then θ = 90° - α.",
    "formula": "\\Phi = E A \\cos(90^\\circ - \\alpha) = E A \\sin\\alpha",
    "highYieldTag": "Complementary Angle Error"
  },
  {
    "id": "trap-13",
    "title": "Cube Corner Point Charge Flux Partitioning",
    "trap": "Thinking a corner charge sends flux equally through all 6 faces of the cube.",
    "correctConcept": "Field lines graze the 3 faces meeting at that corner, so flux through them is ZERO. The flux through each of the 3 opposite faces is q/(24ε₀).",
    "formula": "\\Phi_{\\text{adjacent}} = 0, \\quad \\Phi_{\\text{opposite}} = \\frac{q}{24\\varepsilon_0}",
    "highYieldTag": "Cube Corner Sharing"
  },
  {
    "id": "trap-14",
    "title": "Equatorial Dipole Field Direction Vector",
    "trap": "Omitting the minus sign in the equatorial dipole field formula.",
    "correctConcept": "The equatorial electric field vector points ANTIPARALLEL to the dipole moment vector p⃗ (from positive charge toward negative charge).",
    "formula": "\\vec{E}_{\\text{eq}} \\approx -\\frac{k_e \\vec{p}}{r^3} = -\\frac{1}{2}\\vec{E}_{\\text{axial}}",
    "highYieldTag": "Equatorial Minus Sign"
  },
  {
    "id": "trap-15",
    "title": "Dipole Axial vs Equatorial Field Ratio",
    "trap": "Remembering the ratio 2:1 but confusing which one is larger.",
    "correctConcept": "At the same radial distance r, E_axial is TWICE as large as E_equatorial: E_axial / E_eq = 2.",
    "formula": "\\frac{|\\vec{E}_{\\text{axial}}|}{|\\vec{E}_{\\text{eq}}|} = 2 \\quad (r \\gg a)",
    "highYieldTag": "Axial to Equatorial Ratio"
  },
  {
    "id": "trap-16",
    "title": "Work Done by External Agent vs Field in Dipole Rotation",
    "trap": "Mixing up the sign of work done by the field versus external agent.",
    "correctConcept": "W_ext = ΔU = -pE (cos θ₂ - cos θ₁). Work done BY the electric field is W_field = -W_ext = +pE (cos θ₂ - cos θ₁).",
    "formula": "W_{\\text{ext}} = -W_{\\text{field}} = U_2 - U_1",
    "highYieldTag": "Work Done Sign Convention"
  },
  {
    "id": "trap-17",
    "title": "Work to Rotate Dipole from Stable to Unstable Equilibrium",
    "trap": "Calculating work from 0° to 180° as zero or pE.",
    "correctConcept": "U(0°) = -pE and U(180°) = +pE. Therefore, W_ext = U(180°) - U(0°) = (+pE) - (-pE) = 2pE.",
    "formula": "W_{\\text{ext}}(0^\\circ \\to 180^\\circ) = 2pE",
    "highYieldTag": "2pE Work Inversion"
  },
  {
    "id": "trap-18",
    "title": "Electrostatic Field Lines Never Form Closed Loops",
    "trap": "Claiming electrostatic field lines can form closed continuous loops.",
    "correctConcept": "Electrostatic fields are conservative (∮ E⃗ · dl⃗ = 0). If field lines formed closed loops, a charge traversing the loop would gain infinite energy!",
    "formula": "\\oint_C \\vec{E}_{\\text{electrostatic}} \\cdot d\\vec{l} = 0",
    "highYieldTag": "No Closed Loops"
  },
  {
    "id": "trap-19",
    "title": "Relativistic Invariance of Charge vs Charge Density",
    "trap": "Assuming charge density ρ is invariant under relativistic motion because charge q is invariant.",
    "correctConcept": "Charge q is Lorentz-invariant, but volume V contracts by factor 1/γ due to length contraction. Hence, charge density INCREASES: ρ = γ ρ₀.",
    "formula": "q = q_0, \\quad \\rho = \\gamma \\rho_0 = \\frac{\\rho_0}{\\sqrt{1 - v^2/c^2}}",
    "highYieldTag": "Charge vs Density Relativity"
  },
  {
    "id": "trap-20",
    "title": "Electric Force on Accelerated vs Decelerated Charges",
    "trap": "Assuming positive and negative charges accelerate in the same direction in an electric field.",
    "correctConcept": "Force is F⃗ = q E⃗. Positive charges accelerate in the direction of E⃗; electrons accelerate in the OPPOSITE direction to E⃗.",
    "formula": "\\vec{F}_+ = +e\\vec{E}, \\quad \\vec{F}_- = -e\\vec{E}",
    "highYieldTag": "Electron Force Inversion"
  },
  {
    "id": "trap-21",
    "title": "Field at Center of Uniformly Charged Solid Sphere vs Shell",
    "trap": "Assuming field at center of solid sphere is non-zero because charge resides throughout volume.",
    "correctConcept": "At r = 0, E = 0 for BOTH solid dielectric sphere and hollow shell due to spherical symmetry cancellation.",
    "formula": "E(r = 0) = 0 \\quad (\\text{for both shell and solid sphere})",
    "highYieldTag": "Center Field Symmetry"
  },
  {
    "id": "trap-22",
    "title": "Solid Sphere Field Linear Growth Inside",
    "trap": "Using 1/r² inside a uniform solid dielectric sphere.",
    "correctConcept": "Inside a solid sphere (r < R), enclosed charge scales as r³, while surface area scales as r². Hence E = Q_enc / (4πε₀r²) ∝ r³/r² ∝ r (LINEAR).",
    "formula": "E_{\\text{in}}(r) = \\frac{k_e Q r}{R^3} = \\frac{\\rho r}{3\\varepsilon_0} \\propto r",
    "highYieldTag": "Linear Interior Field"
  },
  {
    "id": "trap-23",
    "title": "Solid Sphere Points with Half Maximum Field",
    "trap": "Believing E = E_max / 2 occurs at only ONE radial distance.",
    "correctConcept": "E reaches E_max / 2 at TWO distinct radial locations: once inside at r = R/2, and once outside at r = √2 R!",
    "formula": "E = \\frac{E_{\\text{max}}}{2} \\implies r_1 = \\frac{R}{2} \\; (r < R), \\quad r_2 = \\sqrt{2} R \\; (r > R)",
    "highYieldTag": "Dual Radii Problem"
  },
  {
    "id": "trap-24",
    "title": "Electrostatic Pressure on Charged Surface",
    "trap": "Using P = ε₀ E² instead of (1/2) ε₀ E².",
    "correctConcept": "Surface charge does not exert force on itself. The effective field acting on surface charge is E_avg = (E_in + E_out)/2 = E/2. Hence P = (1/2) ε₀ E² = σ²/(2ε₀).",
    "formula": "P_e = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2",
    "highYieldTag": "Half Factor in Pressure"
  },
  {
    "id": "trap-25",
    "title": "Soap Bubble Expansion Upon Charging",
    "trap": "Expecting a charged soap bubble to contract due to attraction.",
    "correctConcept": "Like charges on the soap bubble surface repel each other outward, exerting electrostatic pressure P_e = σ²/(2ε₀). A soap bubble ALWAYS EXPANDS upon charging!",
    "formula": "r_{\\text{charged}} > r_{\\text{uncharged}} \\quad (\\text{independent of charge sign})",
    "highYieldTag": "Soap Bubble Expansion"
  },
  {
    "id": "trap-26",
    "title": "Distance Scaling Comparison Across Geometries",
    "trap": "Applying 1/r² to line charges and dipole far-fields.",
    "correctConcept": "Point charge: 1/r². Dipole: 1/r³. Quadrupole: 1/r⁴. Infinite line: 1/r. Infinite sheet: r⁰ (independent of distance).",
    "formula": "E_{\\text{point}} \\propto r^{-2}, \\; E_{\\text{dipole}} \\propto r^{-3}, \\; E_{\\text{line}} \\propto r^{-1}, \\; E_{\\text{sheet}} \\propto r^0",
    "highYieldTag": "Distance Scaling Law"
  },
  {
    "id": "trap-27",
    "title": "Contact Sharing of Unequal Spheres",
    "trap": "Assuming unequal conducting spheres share charge equally (q₁' = q₂' = (q₁+q₂)/2).",
    "correctConcept": "Charge shares equally ONLY if radii are identical. For unequal spheres, potentials equalize (V₁ = V₂), so q₁'/q₂' = R₁/R₂.",
    "formula": "\\frac{q_1'}{q_2'} = \\frac{R_1}{R_2}, \\quad \\frac{\\sigma_1'}{\\sigma_2'} = \\frac{R_2}{R_1}",
    "highYieldTag": "Capacitance Charge Partition"
  },
  {
    "id": "trap-28",
    "title": "Surface Charge Density at Sharp Points (Action of Points)",
    "trap": "Believing charge distributes evenly over irregularly shaped conductors.",
    "correctConcept": "On a conductor at uniform potential V, local charge density is inversely proportional to radius of curvature: σ ∝ 1/R_curv. Sharp tips have massive fields!",
    "formula": "\\sigma \\propto \\frac{1}{R_{\\text{curv}}} \\implies E_{\\text{tip}} \\gg E_{\\text{flat}}",
    "highYieldTag": "Curvature Density Law"
  },
  {
    "id": "trap-29",
    "title": "Field Line Density Proportional to Charge Magnitude",
    "trap": "Drawing the same number of lines for a +2q charge and a -q charge.",
    "correctConcept": "The number of field lines entering or leaving a charge is strictly proportional to the magnitude of the charge. A +2q charge must have TWICE as many lines as a -q charge.",
    "formula": "\\frac{N_1}{N_2} = \\frac{|q_1|}{|q_2|}",
    "highYieldTag": "Line Number Conservation"
  },
  {
    "id": "trap-30",
    "title": "Two Oppositely Charged Parallel Non-Conducting Plates",
    "trap": "Assuming the field between two oppositely charged plates is 2σ/ε₀.",
    "correctConcept": "Each sheet produces σ/(2ε₀). In the region between them, the two fields add constructively: σ/(2ε₀) + σ/(2ε₀) = σ/ε₀.",
    "formula": "E_{\\text{between}} = \\frac{\\sigma}{\\varepsilon_0}, \\quad E_{\\text{outside}} = 0",
    "highYieldTag": "Plate Superposition"
  },
  {
    "id": "trap-31",
    "title": "Two Identically Charged Parallel Plates",
    "trap": "Assuming the field between identically charged plates is non-zero.",
    "correctConcept": "Two identical positive plates produce opposing fields in the region between them, which cancel to ZERO: E_between = σ/(2ε₀) - σ/(2ε₀) = 0.",
    "formula": "E_{\\text{between}} = 0, \\quad E_{\\text{outside}} = \\frac{\\sigma}{\\varepsilon_0}",
    "highYieldTag": "Like Plate Cancellation"
  },
  {
    "id": "trap-32",
    "title": "SHM of Dipole in Uniform Field",
    "trap": "Using linear spring SHM formula for a rotating dipole.",
    "correctConcept": "Dipole executes ANGULAR simple harmonic motion with restoring torque τ = -pE θ. The period is T = 2π√(I / pE), where I is moment of inertia.",
    "formula": "T = 2\\pi\\sqrt{\\frac{I}{pE}} \\iff \\omega = \\sqrt{\\frac{pE}{I}}",
    "highYieldTag": "Dipole SHM Formula"
  },
  {
    "id": "trap-33",
    "title": "Neutral Point Between Unlike Charges",
    "trap": "Searching for a neutral point BETWEEN two unlike charges.",
    "correctConcept": "Between unlike charges (+q₁ and -q₂), electric fields from both point in the SAME direction and NEVER cancel. The null point lies OUTSIDE, near the smaller charge.",
    "formula": "x_{\\text{null}} = \\frac{d}{\\sqrt{|q_2/q_1|} - 1} \\quad (\\text{outside } q_1, \\; |q_2| > |q_1|)",
    "highYieldTag": "Unlike Charges Null Point"
  },
  {
    "id": "trap-34",
    "title": "Neutral Point Between Like Charges",
    "trap": "Placing the null point outside two like charges.",
    "correctConcept": "Between like charges (+q₁ and +q₂), electric fields point in opposite directions and cancel at an interior point between them: x = d / (1 + √(q₂/q₁)).",
    "formula": "x_{\\text{null}} = \\frac{d}{1 + \\sqrt{q_2/q_1}} \\quad (\\text{between } q_1 \\text{ and } q_2)",
    "highYieldTag": "Like Charges Null Point"
  },
  {
    "id": "trap-35",
    "title": "Dielectric Slab Effective Distance",
    "trap": "Replacing distance r by r/K when a dielectric slab of thickness t is inserted.",
    "correctConcept": "A slab of thickness t replaces a vacuum layer of t by an effective layer of t√K. The effective distance is r_eff = (r - t) + t√K.",
    "formula": "F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{\\left[(r - t) + t\\sqrt{K}\\right]^2}",
    "highYieldTag": "Effective Distance Formula"
  },
  {
    "id": "trap-36",
    "title": "Metal Slab Insertion Between Two Charges",
    "trap": "Setting K = 1 for a metal slab.",
    "correctConcept": "For an ideal conductor, dielectric constant K → ∞. An inserted metal slab of thickness t reduces the effective vacuum distance to r_eff = r - t.",
    "formula": "r_{\\text{eff}} = r - t \\quad (K \\to \\infty \\text{ for conductor})",
    "highYieldTag": "Metal Slab Screening"
  },
  {
    "id": "trap-37",
    "title": "Attraction of Neutral Matter by Charged Body",
    "trap": "Believing a charged body only attracts oppositely charged bodies.",
    "correctConcept": "A charged body polarizes a neutral body, creating induced dipoles. Because the closer opposite charge is in a stronger field, attraction ALWAYS exceeds repulsion!",
    "formula": "F_{\\text{attraction}} > F_{\\text{repulsion}} \\implies \\text{Net attractive force}",
    "highYieldTag": "Neutral Attraction Rule"
  },
  {
    "id": "trap-38",
    "title": "Repulsion is the Sure Test of Electrification",
    "trap": "Using attraction to test if a body is charged.",
    "correctConcept": "Attraction can occur between a charged body and a NEUTRAL body due to electrostatic induction. Only REPULSION unambiguously proves that both bodies carry net charge!",
    "formula": "\\text{Repulsion} \\iff \\text{Both bodies carry like net charge}",
    "highYieldTag": "Sure Test of Charge"
  },
  {
    "id": "trap-39",
    "title": "Mass Change of Positively vs Negatively Charged Bodies",
    "trap": "Assuming charging does not alter the mass of a body.",
    "correctConcept": "Positively charged body LOSES electrons (mass decreases: ΔM = -N m_e). Negatively charged body GAINS electrons (mass increases: ΔM = +N m_e).",
    "formula": "\\Delta M = \\pm \\frac{|Q|}{e} m_e",
    "highYieldTag": "Mass Transfer Sign"
  },
  {
    "id": "trap-40",
    "title": "Earnshaw's Theorem and Magnetic/Electrostatic Levitators",
    "trap": "Trying to trap an isolated charge stably using a static configuration of other charges.",
    "correctConcept": "Earnshaw's theorem mathematically proves that stable 3D equilibrium is impossible with electrostatic inverse-square forces alone (∇²V = 0 has no minimum).",
    "formula": "\\nabla^2 V = 0 \\implies \\text{No stable static equilibrium in vacuum}",
    "highYieldTag": "Earnshaw Instability"
  },
  {
    "id": "trap-41",
    "title": "Electric Flux Units and Dimensions",
    "trap": "Confusing the dimensions of electric field with electric flux.",
    "correctConcept": "Electric field [E] = [M L T⁻³ I⁻¹] (V/m or N/C). Electric flux [Φ] = [E · A] = [M L³ T⁻³ I⁻¹] (V·m or N·m²/C).",
    "formula": "[\\Phi_E] = [M L^3 T^{-3} I^{-1}]",
    "highYieldTag": "Flux Dimensional Formula"
  },
  {
    "id": "trap-42",
    "title": "Coulomb's Law Validity Range",
    "trap": "Applying Coulomb's law at nuclear sub-fermi scales (r < 10⁻¹⁵ m).",
    "correctConcept": "At distances r < 10⁻¹⁵ m (1 fermi), the strong nuclear force is ~100 times stronger than Coulomb repulsion, completely dominating nuclear stability.",
    "formula": "r \\ge 10^{-15}\\text{ m} \\quad (\\text{Coulomb validity lower bound})",
    "highYieldTag": "Subatomic Breakdown Range"
  },
  {
    "id": "trap-43",
    "title": "Specific Charge Comparison of Ion Pairs",
    "trap": "Assuming deuteron and alpha particle have different specific charges.",
    "correctConcept": "Deuteron: q/m = e / 2m_p. Alpha particle: q/m = 2e / 4m_p = e / 2m_p. Their specific charges are IDENTICAL (ratio 1:1)!",
    "formula": "\\left(\\frac{q}{m}\\right)_d = \\left(\\frac{q}{m}\\right)_\\alpha = \\frac{1}{2}\\left(\\frac{e}{m_p}\\right)",
    "highYieldTag": "Deuteron-Alpha Specific Charge"
  },
  {
    "id": "trap-44",
    "title": "Semi-Infinite Wire Field Angle",
    "trap": "Thinking field of a semi-infinite wire is purely perpendicular.",
    "correctConcept": "Opposite the endpoint, E_⊥ = k_e λ/y AND E_∥ = k_e λ/y. The resultant field makes an exact 45° angle with the wire direction!",
    "formula": "E_{\\text{net}} = \\frac{\\sqrt{2}k_e \\lambda}{y} \\quad (\\text{at } 45^\\circ)",
    "highYieldTag": "Semi-Infinite 45 Degree Field"
  },
  {
    "id": "trap-45",
    "title": "Discontinuity of Field Across Charged Boundaries",
    "trap": "Assuming the normal electric field is always continuous across a charged interface.",
    "correctConcept": "The normal component of the electric field undergoes an exact step jump of σ/ε₀ across any surface carrying surface charge density σ: E_2n - E_1n = σ/ε₀.",
    "formula": "\\Delta E_{\\perp} = E_{2n} - E_{1n} = \\frac{\\sigma}{\\varepsilon_0}",
    "highYieldTag": "Boundary Discontinuity Theorem"
  }
];

// ── 25 SCIENTIFIC BENCHMARK NUMERICAL VALIDATION TESTS ──────────────────

export const VERIFIED_TEST_CASES: TestCase[] = [
  {
    "id": "test-a",
    "name": "Test A: Charge Quantization on Microscopic Droplet",
    "category": "Quantization",
    "inputs": {
      "Total Measured Charge Q": "-4.80653 × 10⁻¹⁸ C",
      "Elementary Charge e": "1.602176634 × 10⁻¹⁹ C"
    },
    "expectedFormula": "N = |Q| / e",
    "expectedResult": "N = 30 excess electrons",
    "scientificCheck": "4.80653 × 10⁻¹⁸ / 1.60218 × 10⁻¹⁹ = 30.0000. Verified integer quantization."
  },
  {
    "id": "test-b",
    "name": "Test B: Specific Charge Ratio of Electron to Proton",
    "category": "Charge-to-Mass Ratio",
    "inputs": {
      "Electron Specific Charge (e/m_e)": "1.758820 × 10¹¹ C/kg",
      "Proton Specific Charge (e/m_p)": "9.578833 × 10⁷ C/kg"
    },
    "expectedFormula": "Ratio = (e/m_e) / (e/m_p) = m_p / m_e",
    "expectedResult": "1836.15",
    "scientificCheck": "1.758820 × 10¹¹ / 9.578833 × 10⁷ = 1836.152. Matches CODATA proton-to-electron mass ratio."
  },
  {
    "id": "test-c",
    "name": "Test C: Mass Increase of Negatively Charged Body",
    "category": "Mass Transfer",
    "inputs": {
      "Acquired Negative Charge Q": "-3.20435 × 10⁻¹³ C",
      "Elementary Charge e": "1.602176634 × 10⁻¹⁹ C",
      "Electron Mass m_e": "9.1093837 × 10⁻³¹ kg"
    },
    "expectedFormula": "\\Delta M = (|Q| / e) m_e = N m_e",
    "expectedResult": "1.82188 × 10⁻²⁴ kg",
    "scientificCheck": "N = 2.0 × 10⁶ electrons; ΔM = 2.0 × 10⁶ × 9.10938 × 10⁻³¹ = 1.82188 × 10⁻²⁴ kg."
  },
  {
    "id": "test-d",
    "name": "Test D: Electrostatic Force Between Two 1 C Charges at 1 m",
    "category": "Coulomb's Law",
    "inputs": {
      "q₁": "+1.0 C",
      "q₂": "+1.0 C",
      "r": "1.0 m",
      "k_e": "8.98755 × 10⁹ N·m²/C²"
    },
    "expectedFormula": "F = k_e |q₁ q₂| / r²",
    "expectedResult": "8.98755 × 10⁹ N (Repulsive)",
    "scientificCheck": "8.98755 × 10⁹ × 1 × 1 / 1² = 8.98755 × 10⁹ N. Equal to weight of ~900,000 metric tons."
  },
  {
    "id": "test-e",
    "name": "Test E: Coulomb Force Reduction in Pure Water Medium",
    "category": "Dielectric Medium",
    "inputs": {
      "Vacuum Force F₀": "160.0 N",
      "Dielectric Constant of Water K": "80.0"
    },
    "expectedFormula": "F_{\\text{water}} = F_0 / K",
    "expectedResult": "2.0 N",
    "scientificCheck": "160.0 / 80.0 = 2.000 N. Force reduced by exact factor of 80."
  },
  {
    "id": "test-f",
    "name": "Test F: Ratio of Electrostatic to Gravitational Force for Two Protons",
    "category": "Fundamental Forces",
    "inputs": {
      "k_e": "8.98755 × 10⁹ N·m²/C²",
      "G": "6.67430 × 10⁻¹¹ N·m²/kg²",
      "e": "1.60218 × 10⁻¹⁹ C",
      "m_p": "1.67262 × 10⁻²⁷ kg"
    },
    "expectedFormula": "F_e / F_g = (k_e e²) / (G m_p²)",
    "expectedResult": "1.24 × 10³⁶",
    "scientificCheck": "(8.988 × 10⁹ × (1.602 × 10⁻¹⁹)²) / (6.674 × 10⁻¹¹ × (1.673 × 10⁻²⁷)²) = 1.236 × 10³⁶."
  },
  {
    "id": "test-g",
    "name": "Test G: Equilibrium Null Point Between +4 μC and +9 μC",
    "category": "Collinear Equilibrium",
    "inputs": {
      "q₁": "+4.0 μC",
      "q₂": "+9.0 μC",
      "Separation d": "50.0 cm"
    },
    "expectedFormula": "x = d / (1 + \\sqrt{q_2/q_1})",
    "expectedResult": "x = 20.0 cm from +4 μC (30.0 cm from +9 μC)",
    "scientificCheck": "x = 50 / (1 + √(9/4)) = 50 / (1 + 1.5) = 50 / 2.5 = 20.0 cm. E₁ = E₂ = 9.0 × 10⁵ N/C."
  },
  {
    "id": "test-h",
    "name": "Test H: Electric Field Intensity of +5 nC Point Charge at 0.3 m",
    "category": "Point Charge Field",
    "inputs": {
      "q": "+5.0 × 10⁻⁹ C",
      "r": "0.30 m",
      "k_e": "8.988 × 10⁹ N·m²/C²"
    },
    "expectedFormula": "E = k_e q / r²",
    "expectedResult": "499.3 N/C (Radially Outward)",
    "scientificCheck": "8.98755 × 10⁹ × 5.0 × 10⁻⁹ / (0.3)² = 44.938 / 0.09 = 499.31 N/C."
  },
  {
    "id": "test-i",
    "name": "Test I: Acceleration of Electron in Uniform Field E = 1000 N/C",
    "category": "Kinematics in Field",
    "inputs": {
      "E": "1000.0 N/C",
      "e": "1.60218 × 10⁻¹⁹ C",
      "m_e": "9.10938 × 10⁻³¹ kg"
    },
    "expectedFormula": "a = e E / m_e",
    "expectedResult": "1.7588 × 10¹⁴ m/s² (Opposite to E⃗)",
    "scientificCheck": "(1.60218 × 10⁻¹⁹ × 1000) / 9.10938 × 10⁻³¹ = 1.7588 × 10¹⁴ m/s²."
  },
  {
    "id": "test-j",
    "name": "Test J: Transverse Deflection of Electron Beam Across Plates",
    "category": "Beam Deflection",
    "inputs": {
      "E_y": "2000.0 V/m",
      "Plate Length L": "0.05 m (5 cm)",
      "v₀": "2.0 × 10⁷ m/s",
      "e/m_e": "1.7588 × 10¹¹ C/kg"
    },
    "expectedFormula": "y = (e E_y L²) / (2 m_e v_0²)",
    "expectedResult": "1.099 mm (0.001099 m)",
    "scientificCheck": "t = 0.05 / (2 × 10⁷) = 2.5 × 10⁻⁹ s; y = 0.5 × (1.7588 × 10¹¹ × 2000) × (2.5 × 10⁻⁹)² = 1.099 × 10⁻³ m."
  },
  {
    "id": "test-k",
    "name": "Test K: Flux Through 0.2 m² Planar Area Tilted at 60° to Field",
    "category": "Electric Flux",
    "inputs": {
      "E": "500.0 N/C",
      "Area A": "0.20 m²",
      "Angle with Normal θ": "60.0°"
    },
    "expectedFormula": "\\Phi = E A \\cos\\theta",
    "expectedResult": "50.0 N·m²/C (or V·m)",
    "scientificCheck": "500 × 0.20 × cos(60°) = 100 × 0.5 = 50.0 N·m²/C."
  },
  {
    "id": "test-l",
    "name": "Test L: Flux Through Cube with 8.854 pC Charge at Center",
    "category": "Gauss's Law",
    "inputs": {
      "Enclosed Charge Q_enc": "8.8541878 × 10⁻¹² C (8.854 pC)",
      "ε₀": "8.8541878 × 10⁻¹² F/m"
    },
    "expectedFormula": "\\Phi_{\\text{total}} = Q_{\\text{enc}} / \\varepsilon_0, \\quad \\Phi_{\\text{face}} = \\Phi / 6",
    "expectedResult": "Φ_total = 1.000 V·m; Φ_face = 0.1667 V·m",
    "scientificCheck": "8.8541878 × 10⁻¹² / 8.8541878 × 10⁻¹² = 1.0000 V·m; per face = 1/6 = 0.16667 V·m."
  },
  {
    "id": "test-m",
    "name": "Test M: Flux Through Single Opposite Face for Corner Charge",
    "category": "Gauss Cubic Vertex",
    "inputs": {
      "Vertex Charge q": "+24.0 μC",
      "Number of Non-Zero Faces": "3 opposite faces"
    },
    "expectedFormula": "\\Phi_{\\text{opp-face}} = q / (24 \\varepsilon_0)",
    "expectedResult": "1.0 / \\varepsilon_0 μV·m = 1.1294 × 10⁵ N·m²/C",
    "scientificCheck": "(24.0 × 10⁻⁶) / (24 × 8.854 × 10⁻¹²) = 1.0 × 10⁻⁶ / 8.854 × 10⁻¹² = 112943 N·m²/C."
  },
  {
    "id": "test-n",
    "name": "Test N: Dipole Moment of ±2 μC Charges Separated by 3 mm",
    "category": "Electric Dipole",
    "inputs": {
      "q": "2.0 × 10⁻⁶ C",
      "Separation 2a": "3.0 × 10⁻³ m"
    },
    "expectedFormula": "p = q (2a)",
    "expectedResult": "6.0 × 10⁻⁹ C·m (Directed from -q to +q)",
    "scientificCheck": "2.0 × 10⁻⁶ × 3.0 × 10⁻³ = 6.0 × 10⁻⁹ C·m. In Debye: 6.0 × 10⁻⁹ / 3.336 × 10⁻³⁰ = 1.80 × 10²¹ D."
  },
  {
    "id": "test-o",
    "name": "Test O: Axial vs Equatorial Field of Short Dipole at r = 0.5 m",
    "category": "Dipole Field",
    "inputs": {
      "p": "4.0 × 10⁻¹¹ C·m",
      "r": "0.50 m",
      "k_e": "8.988 × 10⁹ N·m²/C²"
    },
    "expectedFormula": "E_{\\text{axial}} = 2k_e p / r³, \\quad E_{\\text{eq}} = k_e p / r³",
    "expectedResult": "E_axial = 5.752 N/C; E_eq = 2.876 N/C (Ratio 2.000)",
    "scientificCheck": "r³ = 0.125; E_axial = 2 × 8.988 × 10⁹ × 4.0 × 10⁻¹¹ / 0.125 = 0.719 / 0.125 = 5.752 N/C. E_eq = 2.876 N/C."
  },
  {
    "id": "test-p",
    "name": "Test P: Torque on Molecular Dipole at 30° in 50,000 N/C Field",
    "category": "Dipole Torque",
    "inputs": {
      "p": "4.0 × 10⁻²⁹ C·m",
      "E": "5.0 × 10⁴ N/C",
      "θ": "30.0°"
    },
    "expectedFormula": "\\tau = p E \\sin\\theta",
    "expectedResult": "1.000 × 10⁻²⁴ N·m",
    "scientificCheck": "4.0 × 10⁻²⁹ × 5.0 × 10⁴ × sin(30°) = 2.0 × 10⁻²⁴ × 0.5 = 1.000 × 10⁻²⁴ N·m."
  },
  {
    "id": "test-q",
    "name": "Test Q: Work Done Rotating Dipole from 0° to 180°",
    "category": "Dipole Work",
    "inputs": {
      "p": "3.0 × 10⁻¹⁰ C·m",
      "E": "2.0 × 10⁵ N/C",
      "θ₁": "0° (Stable)",
      "θ₂": "180° (Unstable)"
    },
    "expectedFormula": "W = 2 p E",
    "expectedResult": "1.200 × 10⁻⁴ J",
    "scientificCheck": "W = 2 × (3.0 × 10⁻¹⁰) × (2.0 × 10⁵) = 1.200 × 10⁻⁴ J."
  },
  {
    "id": "test-r",
    "name": "Test R: Small-Angle Oscillation Period of Dipole",
    "category": "Dipole Oscillation",
    "inputs": {
      "Moment of Inertia I": "2.0 × 10⁻⁸ kg·m²",
      "Dipole Moment p": "5.0 × 10⁻⁶ C·m",
      "Electric Field E": "4.0 × 10⁴ N/C"
    },
    "expectedFormula": "T = 2\\pi \\sqrt{I / (pE)}",
    "expectedResult": "0.0628 s (Frequency f = 15.92 Hz)",
    "scientificCheck": "pE = 5 × 10⁻⁶ × 4 × 10⁴ = 0.20 N·m; I/pE = 2 × 10⁻⁸ / 0.20 = 10⁻⁷ s²; √(10⁻⁷) = 3.162 × 10⁻⁴; T = 2π × 3.162 × 10⁻⁴ = 0.001986 s."
  },
  {
    "id": "test-s",
    "name": "Test S: Maximum Electric Field Position on Axis of Charged Ring",
    "category": "Ring Field",
    "inputs": {
      "Ring Radius R": "14.142 cm (0.14142 m = 0.10 √2 m)",
      "Ring Charge Q": "+20.0 μC"
    },
    "expectedFormula": "x_{\\text{max}} = R / \\sqrt{2}",
    "expectedResult": "x_max = 10.0 cm (0.100 m)",
    "scientificCheck": "x_max = 0.14142 / 1.4142 = 0.100 m = 10.0 cm."
  },
  {
    "id": "test-t",
    "name": "Test T: Electric Field of Infinite Line Charge at r = 0.1 m",
    "category": "Line Charge Field",
    "inputs": {
      "Linear Density λ": "5.0 × 10⁻⁶ C/m (5 μC/m)",
      "Radial Distance r": "0.10 m",
      "k_e": "8.988 × 10⁹ N·m²/C²"
    },
    "expectedFormula": "E = 2 k_e \\lambda / r",
    "expectedResult": "8.988 × 10⁵ N/C (Radially Outward)",
    "scientificCheck": "2 × 8.98755 × 10⁹ × 5.0 × 10⁻⁶ / 0.10 = 89875.5 / 0.10 = 8.98755 × 10⁵ N/C."
  },
  {
    "id": "test-u",
    "name": "Test U: Electric Field Near Infinite Thin Sheet with σ = 17.708 nC/m²",
    "category": "Plane Sheet Field",
    "inputs": {
      "Surface Density σ": "17.708375 × 10⁻⁹ C/m²",
      "Permittivity ε₀": "8.8541878 × 10⁻¹² F/m"
    },
    "expectedFormula": "E = \\sigma / (2\\varepsilon_0)",
    "expectedResult": "1000.0 N/C (Uniform and Distance-Independent)",
    "scientificCheck": "17.708375 × 10⁻⁹ / (2 × 8.8541878 × 10⁻¹²) = 17.708375 / 17.708375 × 1000 = 1000.0 N/C."
  },
  {
    "id": "test-v",
    "name": "Test V: Electric Field Immediately Outside a Charged Conductor",
    "category": "Conductor Surface",
    "inputs": {
      "Surface Density σ": "17.708375 × 10⁻⁹ C/m²",
      "Permittivity ε₀": "8.8541878 × 10⁻¹² F/m"
    },
    "expectedFormula": "E = \\sigma / \\varepsilon_0",
    "expectedResult": "2000.0 N/C (Twice the Non-Conducting Sheet Value)",
    "scientificCheck": "17.708375 × 10⁻⁹ / 8.8541878 × 10⁻¹² = 2000.0 N/C."
  },
  {
    "id": "test-w",
    "name": "Test W: Interior vs Exterior Field of Thin Spherical Shell",
    "category": "Spherical Shell",
    "inputs": {
      "Shell Radius R": "0.20 m",
      "Shell Charge Q": "+4.0 μC",
      "Inspection Distance Inside r₁": "0.10 m",
      "Inspection Distance Outside r₂": "0.40 m"
    },
    "expectedFormula": "E_{\\text{in}} = 0, \\quad E_{\\text{out}} = k_e Q / r_2²",
    "expectedResult": "E(0.1 m) = 0 N/C; E(0.4 m) = 2.247 × 10⁵ N/C",
    "scientificCheck": "Inside: E = 0. Outside: 8.988 × 10⁹ × 4.0 × 10⁻⁶ / (0.40)² = 35952 / 0.16 = 224700 N/C."
  },
  {
    "id": "test-x",
    "name": "Test X: Interior Electric Field of Solid Dielectric Sphere at r = R/2",
    "category": "Solid Sphere Field",
    "inputs": {
      "Sphere Radius R": "0.30 m",
      "Total Charge Q": "+6.0 μC",
      "Interior Radius r": "0.15 m (R/2)"
    },
    "expectedFormula": "E_{\\text{in}}(r) = (k_e Q / R³) r = \\frac{1}{2} E_{\\text{max}}",
    "expectedResult": "2.996 × 10⁵ N/C",
    "scientificCheck": "E_max = 8.988 × 10⁹ × 6 × 10⁻⁶ / (0.3)² = 53928 / 0.09 = 5.992 × 10⁵ N/C; E(R/2) = E_max / 2 = 2.996 × 10⁵ N/C."
  },
  {
    "id": "test-y",
    "name": "Test Y: Distance Where Solid Sphere Field Drops to Half-Max Outside",
    "category": "Solid Sphere Field",
    "inputs": {
      "Sphere Radius R": "0.30 m",
      "Peak Surface Field E_max": "E(R) at r = R"
    },
    "expectedFormula": "E_{\\text{out}}(r) = E_{\\text{max}} (R² / r²) = E_{\\text{max}} / 2 \\implies r = \\sqrt{2} R",
    "expectedResult": "r = 0.4243 m (42.43 cm)",
    "scientificCheck": "r = 0.30 × √2 = 0.30 × 1.41421 = 0.42426 m."
  }
];
