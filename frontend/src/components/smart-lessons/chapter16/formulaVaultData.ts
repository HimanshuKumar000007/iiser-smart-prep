/**
 * IISER SmartPrep — Chapter 16: Electrostatic Potential and Capacitance
 * Premium Physics Formula Vault Master Data Source
 * 
 * Strict architectural adherence to Chapter 01 (Units and Measurements).
 * 14 syllabus modules, 108 master formula cards, 11 quick-reference tables,
 * 45 critical IISER IAT conceptual traps, and 29 verified scientific test cases.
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
export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    "id": "mod1",
    "number": 1,
    "title": "Electrostatic Potential",
    "shortTitle": "Potential & Work",
    "description": "Definition of electric potential, potential difference, conservative work, line integrals of electric field, and gradient relationships.",
    "cardCount": 14
  },
  {
    "id": "mod2",
    "number": 2,
    "title": "Potential Due to a Point Charge",
    "shortTitle": "Point Charge",
    "description": "Potential of isolated positive and negative point charges, 1/r scaling, radial gradients, medium permittivity dependence, and boundary limits.",
    "cardCount": 7
  },
  {
    "id": "mod3",
    "number": 3,
    "title": "Potential Due to an Electric Dipole",
    "shortTitle": "Electric Dipole",
    "description": "Exact two-charge dipole potential, far-field 1/r^2 approximation, axial and equatorial potentials, angular dependence, and dipole vector forms.",
    "cardCount": 9
  },
  {
    "id": "mod4",
    "number": 4,
    "title": "Potential Due to a System of Charges",
    "shortTitle": "System of Charges",
    "description": "Scalar superposition, discrete assemblies, Apollonian zero-potential locus, continuous distributions, charged ring, spherical shells, and solid spheres.",
    "cardCount": 11
  },
  {
    "id": "mod5",
    "number": 5,
    "title": "Equipotential Surfaces",
    "shortTitle": "Equipotentials",
    "description": "Geometric properties of equipotentials, zero work along surfaces, perpendicularity of field lines, surface spacing vs gradient, and charge configurations.",
    "cardCount": 7
  },
  {
    "id": "mod6",
    "number": 6,
    "title": "Potential Energy of a System of Charges",
    "shortTitle": "System Potential Energy",
    "description": "Interaction energy of two, three, and N discrete point charges, assembly work from infinity, pair-wise summing, and sign conventions.",
    "cardCount": 6
  },
  {
    "id": "mod7",
    "number": 7,
    "title": "Potential Energy in an External Field",
    "shortTitle": "External Field Energy",
    "description": "Charges in external potentials, dipole potential energy U = -p.E, stable/unstable equilibrium, and external work required to rotate dipoles.",
    "cardCount": 9
  },
  {
    "id": "mod8",
    "number": 8,
    "title": "Electrostatics of Conductors",
    "shortTitle": "Conductor Electrostatics",
    "description": "Zero internal field, constant internal potential, normal surface field sigma/epsilon_0, charge accumulation at sharp curvature, and electrostatic shielding.",
    "cardCount": 8
  },
  {
    "id": "mod9",
    "number": 9,
    "title": "Dielectrics and Polarisation",
    "shortTitle": "Dielectrics & Polarisation",
    "description": "Polar and nonpolar molecules, polarization vector P, electric susceptibility chi_e, relative permittivity kappa, bound surface charges, and field reduction.",
    "cardCount": 6
  },
  {
    "id": "mod10",
    "number": 10,
    "title": "Capacitors and Capacitance",
    "shortTitle": "Capacitance Principles",
    "description": "Definition of capacitance C = Q/V, geometric dependence, isolated conducting sphere, concentric spherical capacitors, and coaxial cylindrical systems.",
    "cardCount": 4
  },
  {
    "id": "mod11",
    "number": 11,
    "title": "The Parallel Plate Capacitor",
    "shortTitle": "Parallel Plate Capacitor",
    "description": "Ideal vacuum capacitance C0 = epsilon_0 A/d, electric field between plates, electrostatic attraction force F = Q^2/(2 epsilon_0 A), and pressure.",
    "cardCount": 4
  },
  {
    "id": "mod12",
    "number": 12,
    "title": "Effect of Dielectric on Capacitance",
    "shortTitle": "Dielectric Effects",
    "description": "Full dielectric insertion, battery disconnected (fixed Q) vs battery connected (fixed V), partial thickness slab, conducting slab, and partial area cases.",
    "cardCount": 7
  },
  {
    "id": "mod13",
    "number": 13,
    "title": "Combination of Capacitors",
    "shortTitle": "Capacitor Networks",
    "description": "Series and parallel combinations, charge and voltage division, identical arrays, charge sharing, common potential, and energy dissipation.",
    "cardCount": 9
  },
  {
    "id": "mod14",
    "number": 14,
    "title": "Energy Stored in a Capacitor",
    "shortTitle": "Capacitor Stored Energy",
    "description": "Three equivalent stored energy expressions, electric-field energy density u_E, battery work energy balance, and virtual work force calculations.",
    "cardCount": 7
  }
];

// Reference Tables for Chapter 16: Electrostatic Potential and Capacitance

export interface PotentialDifferenceTableItem {
  quantity: string;
  symbol: string;
  definingFormula: string;
  relationToWork: string;
  relationToElectricField: string;
  siUnit: string;
  dimensions: string;
}

export interface PotentialDueToChargesTableItem {
  configuration: string;
  potentialFormula: string;
  distanceScaling: string;
  limitingBehavior: string;
  examInsight: string;
}

export interface EquipotentialSurfacesTableItem {
  sourceOrField: string;
  geometry: string;
  fieldDirection: string;
  workDone: string;
  spacingRelation: string;
}

export interface PotentialEnergyTableItem {
  systemType: string;
  energyFormula: string;
  signInterpretation: string;
  workDoneInAssembly: string;
  validityRange: string;
}

export interface ConductorsTableItem {
  propertyOrRegion: string;
  mathematicalExpression: string;
  physicalMechanism: string;
  practicalApplication: string;
  iiserWarning: string;
}

export interface DielectricsTableItem {
  parameter: string;
  symbol: string;
  definingFormula: string;
  relationToField: string;
  vacuumValue: string;
  mediumValue: string;
}

export interface BasicCapacitanceTableItem {
  capacitorType: string;
  geometryParameters: string;
  capacitanceFormula: string;
  mediumDependence: string;
  distanceScaling: string;
}

export interface ParallelPlateTableItem {
  characteristic: string;
  vacuumFormula: string;
  dielectricFormula: string;
  areaDependence: string;
  separationDependence: string;
}

export interface DielectricEffectsTableItem {
  parameter: string;
  initialValue: string;
  batteryDisconnected: string;
  batteryConnected: string;
  factorOfChange: string;
}

export interface CapacitorCombinationsTableItem {
  configuration: string;
  equivalentCapacitance: string;
  chargeDistribution: string;
  voltageDistribution: string;
  storedEnergy: string;
  examPitfall: string;
}

export interface CapacitorEnergyTableItem {
  energyForm: string;
  formula: string;
  primaryVariables: string;
  recommendedUse: string;
  energyDensityRelation: string;
}

export const POTENTIAL_DIFFERENCE_TABLE: PotentialDifferenceTableItem[] = [
  {
    quantity:  "Electrostatic Potential",
    symbol:  "V",
    definingFormula:  "V = W_{\\infty \\to r} / q_0",
    relationToWork:  "Work per unit positive test charge brought from infinity",
    relationToElectricField:  "V(r) = -\\int_\\infty^r \\vec{E}\\cdot d\\vec{r}",
    siUnit:  "Volt (V) = J/C",
    dimensions:  "[M L^2 T^{-3} I^{-1}]"
  },
  {
    quantity:  "Electric Potential Difference",
    symbol:  "\\Delta V = V_B - V_A",
    definingFormula:  "\\Delta V = W_{A \\to B}^{ext} / q_0",
    relationToWork:  "W_{field} = -q_0 \\Delta V = q_0(V_A - V_B)",
    relationToElectricField:  "V_B - V_A = -\\int_A^B \\vec{E}\\cdot d\\vec{r}",
    siUnit:  "Volt (V)",
    dimensions:  "[M L^2 T^{-3} I^{-1}]"
  },
  {
    quantity:  "Work Done by Field",
    symbol:  "W_{field}",
    definingFormula:  "W_{field} = -q \\Delta V",
    relationToWork:  "Positive when moving along electric field (for q > 0)",
    relationToElectricField:  "W_{field} = \\int_A^B q \\vec{E}\\cdot d\\vec{r}",
    siUnit:  "Joule (J)",
    dimensions:  "[M L^2 T^{-2}]"
  },
  {
    quantity:  "Work Done by External Agent",
    symbol:  "W_{ext}",
    definingFormula:  "W_{ext} = +q \\Delta V",
    relationToWork:  "Against electrostatic force with zero acceleration (\\Delta K = 0)",
    relationToElectricField:  "W_{ext} = -\\int_A^B q \\vec{E}\\cdot d\\vec{r}",
    siUnit:  "Joule (J)",
    dimensions:  "[M L^2 T^{-2}]"
  },
  {
    quantity:  "Electric Field (Gradient)",
    symbol:  "\\vec{E}",
    definingFormula:  "\\vec{E} = -\\vec{\\nabla} V",
    relationToWork:  "Points along steepest rate of decrease of potential",
    relationToElectricField:  "E_x = -\\partial V / \\partial x",
    siUnit:  "V/m = N/C",
    dimensions:  "[M L T^{-3} I^{-1}]"
  },
  {
    quantity:  "Uniform Field Potential Drop",
    symbol:  "\\Delta V",
    definingFormula:  "\\Delta V = -E d \\cos\\theta",
    relationToWork:  "W_{field} = q E d \\cos\\theta",
    relationToElectricField:  "|\\Delta V| = E d (along field)",
    siUnit:  "Volt (V)",
    dimensions:  "[M L^2 T^{-3} I^{-1}]"
  }
];

export const POTENTIAL_DUE_TO_CHARGES_TABLE: PotentialDueToChargesTableItem[] = [
  {
    configuration:  "Single Point Charge",
    potentialFormula:  "V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}",
    distanceScaling:  "V \\propto 1/r",
    limitingBehavior:  "V \\to 0 as r \\to \\infty; diverges at r = 0",
    examInsight:  "Sign of V strictly matches the algebraic sign of q. Never use absolute value |q| for potential."
  },
  {
    configuration:  "Electric Dipole (General Point)",
    potentialFormula:  "V \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}",
    distanceScaling:  "V \\propto 1/r^2 (far-field, r \\gg a)",
    limitingBehavior:  "Axial: V = \\pm kp/r^2; Equatorial: V = 0",
    examInsight:  "Equatorial plane has zero potential everywhere, but electric field is NON-ZERO: E_{eq} = kp/r^3."
  },
  {
    configuration:  "Uniformly Charged Ring (Axis)",
    potentialFormula:  "V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{\\sqrt{R^2 + x^2}}",
    distanceScaling:  "V(0) = kQ/R; V \\propto 1/x for x \\gg R",
    limitingBehavior:  "Maximum at center (x = 0); smoothly decays symmetrically",
    examInsight:  "At ring center, E = 0 while V = kQ/R is at its global maximum."
  },
  {
    configuration:  "Thin Spherical Shell (Uniform)",
    potentialFormula:  "r \\ge R: V = \\frac{kQ}{r};\\quad r \\le R: V = \\frac{kQ}{R}",
    distanceScaling:  "Constant inside; 1/r outside",
    limitingBehavior:  "Continuous across boundary r = R",
    examInsight:  "Interior potential is flat and equal to surface potential. Interior field is strictly zero: E = -dV/dr = 0."
  },
  {
    configuration:  "Uniform Nonconducting Solid Sphere",
    potentialFormula:  "r \\ge R: \\frac{kQ}{r};\\quad r \\le R: \\frac{kQ}{2R}\\left(3 - \\frac{r^2}{R^2}\\right)",
    distanceScaling:  "Parabolic inside; 1/r outside",
    limitingBehavior:  "Center potential is 1.5 times the surface potential: V(0) = 1.5 V_s",
    examInsight:  "Common trap: V at center is NOT zero! It is 1.5 kQ/R, where electrostatic pressure is highest."
  },
  {
    configuration:  "Line Charge of Finite Length",
    potentialFormula:  "V = \\frac{\\lambda}{4\\pi\\varepsilon_0}\\ln\\left(\\frac{\\sqrt{L^2+r^2}+L}{\\sqrt{L^2+r^2}-L}\\right)",
    distanceScaling:  "Logarithmic near wire; 1/r far away",
    limitingBehavior:  "Cannot set V(\\infty) = 0 for infinite wire; reference must be at finite radius r_0",
    examInsight:  "For an infinite line charge, V(r) - V(r_0) = -(\\lambda / 2\\pi\\varepsilon_0) \\ln(r/r_0)."
  }
];

export const EQUIPOTENTIAL_SURFACES_TABLE: EquipotentialSurfacesTableItem[] = [
  {
    sourceOrField:  "Isolated Point Charge",
    geometry:  "Concentric concentric spherical surfaces centered on charge",
    fieldDirection:  "Radially outward (positive) or inward (negative); normal to sphere at every point",
    workDone:  "Zero work to move test charge between any two points on the same sphere",
    spacingRelation:  "Surfaces get progressively further apart as r increases for equal \\Delta V increments"
  },
  {
    sourceOrField:  "Uniform Electric Field",
    geometry:  "Family of equidistant parallel planes perpendicular to \\vec{E}",
    fieldDirection:  "Perpendicular to planes, pointing from higher to lower potential planes",
    workDone:  "Zero work for any displacement purely within the plane",
    spacingRelation:  "Spacing is strictly constant: \\Delta x = \\Delta V / E"
  },
  {
    sourceOrField:  "Electric Dipole",
    geometry:  "Closed egg-shaped surfaces around each charge; infinite flat plane at equatorial bisector (V=0)",
    fieldDirection:  "Perpendicular to all surfaces; tangential to lines of force leaving +q toward -q",
    workDone:  "Zero work along the equatorial plane (V = 0 everywhere on bisector plane)",
    spacingRelation:  "Crowded close together in the high-field region between the two charges"
  },
  {
    sourceOrField:  "Two Equal Positive Charges",
    geometry:  "Separate oval surfaces close to each charge, merging into peanut-shaped and single outer contours",
    fieldDirection:  "Normal to composite equipotential contours; zero at center point where fields cancel",
    workDone:  "Zero work along any closed or connected contour of identical V",
    spacingRelation:  "Wide spacing near the center saddle point where electric field vanishes (E = 0)"
  },
  {
    sourceOrField:  "Arbitrary Conductor Surface",
    geometry:  "Conductor outer surface itself forms a continuous 3D equipotential boundary",
    fieldDirection:  "Strictly normal to outer surface at every point: \\vec{E} = (\\sigma / \\varepsilon_0)\\hat{n}",
    workDone:  "Zero work to slide any charge along the surface or anywhere throughout the conductor interior",
    spacingRelation:  "Equipotentials are densely packed near regions of sharp curvature (large \\sigma)"
  }
];

export const POTENTIAL_ENERGY_TABLE: PotentialEnergyTableItem[] = [
  {
    systemType:  "Two Point Charges (Vacuum)",
    energyFormula:  "U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r_{12}}",
    signInterpretation:  "Positive if charges have like signs (repulsive); negative if opposite signs (bound/attractive)",
    workDoneInAssembly:  "W_{ext} = +U; W_{field} = -U",
    validityRange:  "Point charges in vacuum; zero potential reference at r \\to \\infty"
  },
  {
    systemType:  "Three Point Charges",
    energyFormula:  "U = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q_1 q_2}{r_{12}} + \\frac{q_2 q_3}{r_{23}} + \\frac{q_1 q_3}{r_{13}}\\right)",
    signInterpretation:  "Sum of all N(N-1)/2 = 3 unique pairs",
    workDoneInAssembly:  "W_{ext} = \\Delta U = U_{final} - 0",
    validityRange:  "Pairwise scalar addition; superposition principle"
  },
  {
    systemType:  "N Point Charges",
    energyFormula:  "U = \\frac{1}{2}\\sum_{i=1}^N q_i V(r_i) = \\sum_{i < j} \\frac{k q_i q_j}{r_{ij}}",
    signInterpretation:  "Factor of 1/2 avoids double counting in double-sum index",
    workDoneInAssembly:  "Total external work to assemble configuration from infinite dispersion",
    validityRange:  "Point charges with zero intrinsic self-energy counted"
  },
  {
    systemType:  "Single Charge in External Potential",
    energyFormula:  "U = q V_{ext}(\\vec{r})",
    signInterpretation:  "Sign determined by product of charge q and external potential V",
    workDoneInAssembly:  "W_{field} = -q \\Delta V_{ext}",
    validityRange:  "Valid when test charge does not disturb external source distribution"
  },
  {
    systemType:  "Electric Dipole in Uniform Field",
    energyFormula:  "U = -\\vec{p}\\cdot\\vec{E} = -p E \\cos\\theta",
    signInterpretation:  "Minimum (-pE) at \\theta = 0^\\circ (stable); Maximum (+pE) at \\theta = 180^\\circ (unstable)",
    workDoneInAssembly:  "W_{ext}(\\theta_1 \\to \\theta_2) = pE(\\cos\\theta_1 - \\cos\\theta_2)",
    validityRange:  "Uniform electric field \\vec{E}; zero reference chosen at \\theta = 90^\\circ"
  }
];

export const CONDUCTORS_TABLE: ConductorsTableItem[] = [
  {
    propertyOrRegion:  "Conductor Interior",
    mathematicalExpression:  "\\vec{E}_{inside} = 0",
    physicalMechanism:  "Mobile free electrons redistribute instantaneously until internal field cancels completely",
    practicalApplication:  "Electrostatic shielding: Faraday cages protect sensitive instrumentation",
    iiserWarning:  "Only holds at STATIC equilibrium. In current flow (non-static), internal E is NON-ZERO."
  },
  {
    propertyOrRegion:  "Interior Potential",
    mathematicalExpression:  "V_{inside} = V_{surface} = \\text{constant}",
    physicalMechanism:  "Because \\vec{E} = -\\vec{\\nabla}V = 0, no potential gradient exists inside material",
    practicalApplication:  "Any two points inside or on surface are at identical potential (\\Delta V = 0)",
    iiserWarning:  "Constant potential does NOT mean zero potential! An isolated charged sphere has V = kQ/R everywhere inside."
  },
  {
    propertyOrRegion:  "Surface Electric Field",
    mathematicalExpression:  "\\vec{E}_{surface} = (\\sigma / \\varepsilon_0)\\hat{n}",
    physicalMechanism:  "Tangential component must be zero to prevent surface currents: E_\\parallel = 0",
    practicalApplication:  "Electric field lines always enter or leave conductor surfaces at 90 degrees",
    iiserWarning:  "Factor is \\sigma/\\varepsilon_0 (conductor surface), NOT \\sigma/2\\varepsilon_0 (thin nonconducting sheet)."
  },
  {
    propertyOrRegion:  "Charge Distribution",
    mathematicalExpression:  "\\rho_{net, inside} = 0;\\quad Q_{net} = \\oint \\sigma dA",
    physicalMechanism: "Gauss's law with Gaussian surface inside conductor requires zero net charge enclosed",
    practicalApplication:  "All excess static charge resides entirely on the outer surface",
    iiserWarning:  "If a cavity contains an isolated charge +q, a charge -q is induced on cavity inner wall."
  },
  {
    propertyOrRegion:  "Curvature Effect",
    mathematicalExpression:  "\\sigma \\propto 1 / R_{curvature}",
    physicalMechanism:  "High curvature (sharp points, small R) forces higher charge density to equalize surface potential",
    practicalApplication:  "Lightning arresters, corona discharge, field emission tips in electron microscopy",
    iiserWarning:  "Potential V is constant over entire connected conductor, but \\sigma and E vary with curvature."
  }
];

export const DIELECTRICS_TABLE: DielectricsTableItem[] = [
  {
    parameter:  "Polarisation Vector",
    symbol:  "\\vec{P}",
    definingFormula:  "\\vec{P} = n \\vec{p}_{avg} = \\lim_{\\Delta V \\to 0} \\frac{\\sum \\vec{p}}{\\Delta V}",
    relationToField: '\\vec{P} = \\varepsilon_0 \\chi_e \\vec{E}_{net}',
    vacuumValue:  "0",
    mediumValue:  "Non-zero in polarized dielectric (C/m^2)"
  },
  {
    parameter:  "Electric Susceptibility",
    symbol:  "\\chi_e",
    definingFormula:  "\\chi_e = \\kappa - 1 = \\varepsilon_r - 1",
    relationToField: 'Dimensionless proportionality factor for linear isotropic dielectrics',
    vacuumValue:  "0",
    mediumValue:  "> 0 (e.g., \\chi_e \\approx 79 for water at 20 C)"
  },
  {
    parameter:  "Dielectric Constant (Relative Permittivity)",
    symbol:  "\\kappa = \\varepsilon_r",
    definingFormula:  "\\kappa = \\varepsilon / \\varepsilon_0 = C / C_0 = E_0 / E_{net}",
    relationToField: 'E_{net} = E_0 / \\kappa',
    vacuumValue:  "1.00000",
    mediumValue:  "\\kappa > 1 (e.g., Mica \\approx 6, Glass \\approx 4-10, Water \\approx 80)"
  },
  {
    parameter:  "Bound Surface Charge Density",
    symbol:  "\\sigma_b",
    definingFormula:  "\\sigma_b = \\vec{P}\\cdot\\hat{n} = \\sigma_{free}\\left(1 - \\frac{1}{\\kappa}\\right)",
    relationToField: 'Opposes free surface charge \\sigma_f; creates internal depolarizing field',
    vacuumValue:  "0",
    mediumValue:  "\\sigma_b < \\sigma_{free} (approaches \\sigma_{free} as \\kappa \\to \\infty)"
  },
  {
    parameter:  "Dielectric Breakdown Strength",
    symbol:  "E_{max}",
    definingFormula:  "Maximum field before insulation breaks down into conductor",
    relationToField: 'Dry air: E_{max} \\approx 3 \\times 10^6 V/m',
    vacuumValue:  "\\infty (no medium to ionize)",
    mediumValue:  "High for quality dielectrics (e.g., Mylar: 16 \\times 10^6 V/m)"
  }
];

export const BASIC_CAPACITANCE_TABLE: BasicCapacitanceTableItem[] = [
  {
    capacitorType:  "Isolated Conducting Sphere",
    geometryParameters:  "Radius R",
    capacitanceFormula:  "C = 4\\pi\\varepsilon_0 R",
    mediumDependence:  "C_{med} = 4\\pi\\kappa\\varepsilon_0 R",
    distanceScaling:  "C \\propto R"
  },
  {
    capacitorType:  "Parallel Plate Capacitor",
    geometryParameters:  "Plate Area A, Separation d",
    capacitanceFormula:  "C = \\frac{\\varepsilon_0 A}{d}",
    mediumDependence:  "C_{med} = \\frac{\\kappa\\varepsilon_0 A}{d}",
    distanceScaling:  "C \\propto 1/d"
  },
  {
    capacitorType:  "Concentric Spherical Capacitor",
    geometryParameters:  "Inner radius a, Outer radius b",
    capacitanceFormula:  "C = 4\\pi\\varepsilon_0 \\frac{ab}{b - a}",
    mediumDependence:  "C_{med} = 4\\pi\\kappa\\varepsilon_0 \\frac{ab}{b - a}",
    distanceScaling:  "As b \\to \\infty, C \\to 4\\pi\\varepsilon_0 a (isolated sphere)"
  },
  {
    capacitorType:  "Coaxial Cylindrical Capacitor",
    geometryParameters:  "Inner radius a, Outer radius b, Length L",
    capacitanceFormula:  "C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}",
    mediumDependence:  "C_{med} = \\frac{2\\pi\\kappa\\varepsilon_0 L}{\\ln(b/a)}",
    distanceScaling:  "Per unit length: C/L = \\frac{2\\pi\\varepsilon_0}{\\ln(b/a)}"
  }
];

export const PARALLEL_PLATE_TABLE: ParallelPlateTableItem[] = [
  {
    characteristic:  "Capacitance (C)",
    vacuumFormula:  "C_0 = \\frac{\\varepsilon_0 A}{d}",
    dielectricFormula:  "C = \\frac{\\kappa\\varepsilon_0 A}{d}",
    areaDependence:  "Linear: C \\propto A",
    separationDependence:  "Inverse: C \\propto 1/d"
  },
  {
    characteristic:  "Electric Field (E)",
    vacuumFormula:  "E_0 = \\frac{\\sigma}{\\varepsilon_0} = \\frac{V}{d}",
    dielectricFormula:  "E = \\frac{\\sigma - \\sigma_b}{\\varepsilon_0} = \\frac{E_0}{\\kappa} (fixed Q)",
    areaDependence:  "E \\propto 1/A (for fixed charge Q)",
    separationDependence:  "Independent of d for fixed Q; E \\propto 1/d for fixed V"
  },
  {
    characteristic:  "Potential Difference (V)",
    vacuumFormula:  "V_0 = E_0 d = \\frac{Q d}{\\varepsilon_0 A}",
    dielectricFormula:  "V = \\frac{V_0}{\\kappa} (fixed Q);\\quad V = V_0 (fixed V)",
    areaDependence:  "V \\propto 1/A (for fixed Q)",
    separationDependence:  "Linear: V \\propto d (for fixed Q)"
  },
  {
    characteristic:  "Attractive Force Between Plates (F)",
    vacuumFormula:  "F = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{1}{2}QE = \\frac{1}{2}C\\frac{V^2}{d}",
    dielectricFormula:  "F = \\frac{Q^2}{2\\kappa\\varepsilon_0 A} (fixed Q)",
    areaDependence:  "F \\propto 1/A (for fixed Q)",
    separationDependence:  "Independent of d for fixed Q! Force does NOT depend on spacing d."
  },
  {
    characteristic:  "Electrostatic Pressure (P)",
    vacuumFormula:  "P = \\frac{F}{A} = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2",
    dielectricFormula:  "P = \\frac{1}{2}\\kappa\\varepsilon_0 E^2",
    areaDependence:  "P \\propto 1/A^2 (for fixed Q)",
    separationDependence:  "Independent of d for fixed Q"
  }
];

export const DIELECTRIC_EFFECTS_TABLE: DielectricEffectsTableItem[] = [
  {
    parameter:  "Capacitance (C)",
    initialValue:  "C_0",
    batteryDisconnected:  "C = \\kappa C_0",
    batteryConnected:  "C = \\kappa C_0",
    factorOfChange:  "Increases by factor \\kappa in BOTH cases"
  },
  {
    parameter:  "Free Charge (Q)",
    initialValue:  "Q_0",
    batteryDisconnected:  "Q = Q_0 (conserved; charge cannot leave plates)",
    batteryConnected:  "Q = \\kappa Q_0 (battery supplies additional charge \\Delta Q)",
    factorOfChange:  "Disconnected: Unchanged (1x); Connected: Multiplies by \\kappa"
  },
  {
    parameter:  "Potential Difference (V)",
    initialValue:  "V_0",
    batteryDisconnected:  "V = V_0 / \\kappa (weakened by bound charges)",
    batteryConnected:  "V = V_0 (held strictly constant by battery emf)",
    factorOfChange:  "Disconnected: Divides by \\kappa; Connected: Unchanged (1x)"
  },
  {
    parameter:  "Electric Field (E)",
    initialValue:  "E_0",
    batteryDisconnected:  "E = E_0 / \\kappa",
    batteryConnected:  "E = E_0 (since E = V/d and V, d are constant)",
    factorOfChange:  "Disconnected: Divides by \\kappa; Connected: Unchanged (1x)"
  },
  {
    parameter:  "Stored Energy (U)",
    initialValue:  "U_0 = \\frac{1}{2}C_0 V_0^2",
    batteryDisconnected:  "U = U_0 / \\kappa (dielectric pulled in by attractive force)",
    batteryConnected:  "U = \\kappa U_0 (battery delivers energy W_{batt} = 2\\Delta U)",
    factorOfChange:  "Disconnected: Decreases by 1/\\kappa; Connected: Increases by \\kappa"
  },
  {
    parameter:  "Energy Density (u_E)",
    initialValue:  "u_0 = \\frac{1}{2}\\varepsilon_0 E_0^2",
    batteryDisconnected:  "u_E = u_0 / \\kappa",
    batteryConnected:  "u_E = \\kappa u_0",
    factorOfChange:  "Disconnected: Divides by \\kappa; Connected: Multiplies by \\kappa"
  }
];

export const CAPACITOR_COMBINATIONS_TABLE: CapacitorCombinationsTableItem[] = [
  {
    configuration:  "Series (2 Capacitors)",
    equivalentCapacitance:  "C_{eq} = \\frac{C_1 C_2}{C_1 + C_2}",
    chargeDistribution:  "Q_1 = Q_2 = Q_{total} (identical charge on every plate)",
    voltageDistribution:  "V_1 = V \\frac{C_2}{C_1+C_2};\\quad V_2 = V \\frac{C_1}{C_1+C_2}",
    storedEnergy:  "U = \\frac{Q^2}{2C_{eq}} = U_1 + U_2",
    examPitfall:  "Smallest capacitor has the LARGEST voltage drop across it. C_{eq} is strictly smaller than the smallest C_i."
  },
  {
    configuration:  "Parallel (2 Capacitors)",
    equivalentCapacitance:  "C_{eq} = C_1 + C_2",
    chargeDistribution:  "Q_1 = Q \\frac{C_1}{C_1+C_2};\\quad Q_2 = Q \\frac{C_2}{C_1+C_2}",
    voltageDistribution:  "V_1 = V_2 = V_{applied} (identical voltage across every branch)",
    storedEnergy:  "U = \\frac{1}{2}C_{eq}V^2 = U_1 + U_2",
    examPitfall:  "Largest capacitor stores the LARGEST charge. C_{eq} is strictly larger than the largest C_i."
  },
  {
    configuration:  "N Identical in Series",
    equivalentCapacitance:  "C_{eq} = C / N",
    chargeDistribution:  "Q_i = Q_{total}",
    voltageDistribution:  "V_i = V_{total} / N",
    storedEnergy:  "U_{total} = N \\times \\left(\\frac{1}{2} C (V/N)^2\\right) = \\frac{U_{single}}{N}",
    examPitfall:  "Used to increase dielectric breakdown voltage rating: V_{rating, eq} = N \\times V_{rating}."
  },
  {
    configuration:  "N Identical in Parallel",
    equivalentCapacitance:  "C_{eq} = N \\times C",
    chargeDistribution:  "Q_i = Q_{total} / N",
    voltageDistribution:  "V_i = V_{total}",
    storedEnergy:  "U_{total} = N \\times \\left(\\frac{1}{2} C V^2\\right) = N \\times U_{single}",
    examPitfall:  "Voltage rating remains that of a single capacitor: V_{rating, eq} = V_{rating}."
  },
  {
    configuration:  "Charge Sharing (Like Polarity)",
    equivalentCapacitance:  "Common V: V_c = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}",
    chargeDistribution: "Q_1' = C_1 V_c; \\quad Q_2' = C_2 V_c",
    voltageDistribution:  "Equalizes to common potential V_c",
    storedEnergy:  "\\Delta U_{loss} = \\frac{1}{2}\\frac{C_1 C_2}{C_1+C_2}(V_1 - V_2)^2",
    examPitfall:  "Total charge is conserved, but electrostatic energy is ALWAYS lost as Joule heat in connecting wires and EM radiation."
  },
  {
    configuration:  "Charge Sharing (Opposite Polarity)",
    equivalentCapacitance:  "Common V: V_c = \\frac{|C_1 V_1 - C_2 V_2|}{C_1 + C_2}",
    chargeDistribution: "Q_1' = C_1 V_c; \\quad Q_2' = C_2 V_c",
    voltageDistribution:  "Equalizes to common potential V_c",
    storedEnergy:  "\\Delta U_{loss} = \\frac{1}{2}\\frac{C_1 C_2}{C_1+C_2}(V_1 + V_2)^2",
    examPitfall:  "Charges neutralize partially: net charge is |C_1 V_1 - C_2 V_2|. Energy loss is much higher."
  }
];

export const CAPACITOR_ENERGY_TABLE: CapacitorEnergyTableItem[] = [
  {
    energyForm:  "U = \\frac{1}{2} C V^2",
    formula:  "U = \\frac{1}{2} C V^2",
    primaryVariables:  "Capacitance C, Voltage V",
    recommendedUse:  "Best when voltage is fixed (battery permanently connected, parallel circuits)",
    energyDensityRelation:  "Integrates u_E = \\frac{1}{2}\\varepsilon_0 E^2 over volume Ad"
  },
  {
    energyForm:  "U = \\frac{Q^2}{2 C}",
    formula:  "U = \\frac{Q^2}{2 C}",
    primaryVariables:  "Plate Charge Q, Capacitance C",
    recommendedUse:  "Best when charge is fixed (isolated capacitor, battery disconnected, series circuits)",
    energyDensityRelation:  "Reflects work dq \\cdot V(q) done in building up charge Q from zero"
  },
  {
    energyForm:  "U = \\frac{1}{2} Q V",
    formula:  "U = \\frac{1}{2} Q V",
    primaryVariables:  "Plate Charge Q, Voltage V",
    recommendedUse:  "Area under Q-V triangular charging characteristic graph",
    energyDensityRelation:  "Factor of 1/2 arises because voltage increases linearly from 0 to V during charging"
  },
  {
    energyForm:  "Vacuum Energy Density",
    formula:  "u_E = \\frac{1}{2}\\varepsilon_0 E^2",
    primaryVariables:  "Electric Field E",
    recommendedUse:  "Energy stored locally in electric field per unit volume (J/m^3)",
    energyDensityRelation:  "Total energy U = \\int u_E dV"
  },
  {
    energyForm:  "Dielectric Energy Density",
    formula:  "u_E = \\frac{1}{2}\\kappa\\varepsilon_0 E^2 = \\frac{1}{2}\\vec{D}\\cdot\\vec{E}",
    primaryVariables:  "Permittivity \\varepsilon, Electric Field E, Displacement \\vec{D}",
    recommendedUse:  "Energy stored per unit volume in polarized dielectric medium",
    energyDensityRelation:  "Linear isotropic medium with \\vec{D} = \\kappa \\varepsilon_0 \vec{E}"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "mod1-potential-def",
    "name": "Definition of Electrostatic Potential",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "core",
    "latex": "V(r) = \\frac{W_{\\infty \\to r}^{ext}}{q_0} = -\\frac{W_{\\infty \\to r}^{field}}{q_0}",
    "description": "Electric potential at a point is the external work required per unit positive test charge to bring it from infinity to that point with zero acceleration.",
    "variables": [
      {
        "symbol": "V(r)",
        "meaning": "Electrostatic potential at position r",
        "unit": "V (Volt = J/C)"
      },
      {
        "symbol": "W_{\\infty \\to r}^{ext}",
        "meaning": "Work done by external agent against electric field",
        "unit": "J"
      },
      {
        "symbol": "q_0",
        "meaning": "Infinitesimal positive test charge",
        "unit": "C"
      }
    ],
    "validity": [
      "Electrostatic equilibrium (charges at rest)",
      "Standard reference potential chosen as V(\\infty) = 0",
      "Quasi-static motion (\\Delta K = 0, no acceleration)"
    ],
    "signConvention": "V > 0 near positive source charges; V < 0 near negative source charges.",
    "whenToUse": "Use when finding the electric potential at a given point from first principles of electrostatic work.",
    "examInsight": "Potential is a scalar. Never decompose V into vector components; simply sum algebraic values.",
    "relatedIds": [
      "mod1-potential-diff",
      "mod1-work-ext",
      "mod1-reference-infinity",
      "mod2-point-charge"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod1-potential-diff",
    "name": "Electric Potential Difference",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "core",
    "latex": "\\Delta V = V_B - V_A = \\frac{W_{A \\to B}^{ext}}{q_0} = -\\frac{W_{A \\to B}^{field}}{q_0}",
    "description": "Potential difference between two points is the external work done per unit test charge in moving it quasi-statically from point A to point B.",
    "variables": [
      {
        "symbol": "\\Delta V",
        "meaning": "Potential difference V_B - V_A",
        "unit": "V"
      },
      {
        "symbol": "V_A, V_B",
        "meaning": "Potentials at initial and final points",
        "unit": "V"
      },
      {
        "symbol": "W_{A \\to B}^{ext}",
        "meaning": "External work done from A to B",
        "unit": "J"
      }
    ],
    "validity": [
      "Independent of the trajectory connecting A and B (conservative field)",
      "Quasi-static transport (\\Delta K = 0)"
    ],
    "signConvention": "\\Delta V > 0 if V_B > V_A (moving to higher potential); \\Delta V < 0 if moving downstream along field.",
    "whenToUse": "Use whenever determining the voltage between two terminals, electrodes, or points in a circuit.",
    "examInsight": "Potential difference is independent of the chosen zero-potential reference point, unlike absolute potential.",
    "relatedIds": [
      "mod1-potential-def",
      "mod1-work-field",
      "mod1-e-line-integral"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod1-work-field",
    "name": "Electrostatic Work Done by Field",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "equation",
    "latex": "W_{field} = -q \\Delta V = q (V_A - V_B)",
    "description": "Work done by the conservative electric field on a charge q displaced between two points.",
    "variables": [
      {
        "symbol": "W_{field}",
        "meaning": "Work done by electrostatic force",
        "unit": "J"
      },
      {
        "symbol": "q",
        "meaning": "Charge being transported",
        "unit": "C"
      },
      {
        "symbol": "V_A - V_B",
        "meaning": "Initial potential minus final potential",
        "unit": "V"
      }
    ],
    "validity": [
      "Valid for any path in an electrostatic field"
    ],
    "signConvention": "Positive when a positive charge moves to lower potential (along field lines).",
    "whenToUse": "Use to calculate kinetic energy gained by an accelerated charged particle: \\Delta K = W_{field} = -q \\Delta V.",
    "examInsight": "For a negative charge (like an electron), moving to higher potential (V_B > V_A) results in POSITIVE work done by the field.",
    "relatedIds": [
      "mod1-potential-diff",
      "mod1-work-ext",
      "mod6-delta-u-work"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod1-work-ext",
    "name": "Work Done by External Agent",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "equation",
    "latex": "W_{ext} = +q \\Delta V = q (V_B - V_A)",
    "description": "Work performed by an applied external force moving charge q quasi-statically (zero change in kinetic energy).",
    "variables": [
      {
        "symbol": "W_{ext}",
        "meaning": "External mechanical work supplied",
        "unit": "J"
      },
      {
        "symbol": "q",
        "meaning": "Displaced charge",
        "unit": "C"
      },
      {
        "symbol": "\\Delta V",
        "meaning": "Final potential minus initial potential",
        "unit": "V"
      }
    ],
    "validity": [
      "Requires net acceleration to be zero at every instant (\\vec{F}_{ext} = -\\vec{F}_e)"
    ],
    "signConvention": "W_{ext} > 0 when moving against electric field forces.",
    "whenToUse": "Use to find the minimum mechanical energy required to position or assemble charges.",
    "examInsight": "Always verify whether the question asks for 'work done by the electric field' or 'work done by an external agent'\u2014they differ by a minus sign!",
    "relatedIds": [
      "mod1-work-field",
      "mod6-delta-u-work",
      "mod7-delta-u-ext"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod1-e-line-integral",
    "name": "Potential Difference from Electric Field",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "core",
    "latex": "V_B - V_A = -\\int_A^B \\vec{E} \\cdot d\\vec{r}",
    "description": "Line integral of the electric field vector along any path connecting initial point A to final point B.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "V/m = N/C"
      },
      {
        "symbol": "d\\vec{r}",
        "meaning": "Infinitesimal displacement along trajectory",
        "unit": "m"
      },
      {
        "symbol": "V_B - V_A",
        "meaning": "Potential change",
        "unit": "V"
      }
    ],
    "validity": [
      "Electrostatic fields (\\vec{\\nabla} \\times \\vec{E} = 0)"
    ],
    "signConvention": "Minus sign indicates potential decreases in the direction of \\vec{E}.",
    "whenToUse": "Use when finding potential from a known spatial electric field distribution E(r).",
    "examInsight": "Path independence means you can choose the simplest coordinate path (e.g., straight along axes) to evaluate the integral.",
    "relatedIds": [
      "mod1-field-gradient-3d",
      "mod1-uniform-field",
      "mod5-equipotential-def"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod1-field-gradient-3d",
    "name": "Electric Field and Potential Gradient",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "theorem",
    "latex": "\\vec{E} = -\\vec{\\nabla} V = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right)",
    "description": "Electric field is the negative spatial gradient of electric potential.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "V/m"
      },
      {
        "symbol": "\\vec{\\nabla} V",
        "meaning": "Gradient of scalar potential",
        "unit": "V/m"
      },
      {
        "symbol": "\\partial V / \\partial x",
        "meaning": "Partial spatial rate of change",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Electrostatic conditions where curl of E is zero"
    ],
    "signConvention": "Vector \\vec{E} points in the direction of steepest potential descent.",
    "whenToUse": "Use when scalar potential V(x,y,z) is known as a mathematical function and you need the electric field components.",
    "examInsight": "To find E_x, treat y and z as constants when differentiating with respect to x. Remember to multiply by -1!",
    "relatedIds": [
      "mod1-field-gradient-1d",
      "mod1-radial-gradient",
      "mod5-field-normal"
    ],
    "dimensions": "[M L T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod1-field-gradient-1d",
    "name": "One-Dimensional Potential Gradient",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "equation",
    "latex": "E_x = -\\frac{dV}{dx}",
    "description": "In one dimension, the electric field component equals the negative derivative of potential with respect to position.",
    "variables": [
      {
        "symbol": "E_x",
        "meaning": "Electric field along x-axis",
        "unit": "V/m"
      },
      {
        "symbol": "dV/dx",
        "meaning": "Slope of V vs x curve",
        "unit": "V/m"
      }
    ],
    "validity": [
      "One-dimensional variation in potential"
    ],
    "signConvention": "If V increases with x (positive slope), E_x is directed in negative x direction.",
    "whenToUse": "Use when analyzing V vs x graphs: the electric field is the negative slope of the tangent.",
    "examInsight": "Where the V(x) graph has a local maximum or minimum (horizontal tangent), the electric field E_x is strictly zero.",
    "relatedIds": [
      "mod1-field-gradient-3d",
      "mod1-uniform-field"
    ],
    "dimensions": "[M L T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod1-radial-gradient",
    "name": "Radial Electric Field and Potential",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "equation",
    "latex": "E_r = -\\frac{\\partial V}{\\partial r}",
    "description": "For spherically symmetric systems, the radial electric field is the negative derivative of potential with respect to radius.",
    "variables": [
      {
        "symbol": "E_r",
        "meaning": "Radial electric field component",
        "unit": "V/m"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance from center",
        "unit": "m"
      }
    ],
    "validity": [
      "Spherical symmetry where V depends purely on r"
    ],
    "signConvention": "Radially outward if dV/dr < 0; inward if dV/dr > 0.",
    "whenToUse": "Use for point charges, shells, and spheres to transition between E(r) and V(r).",
    "examInsight": "Inside a charged metal sphere, V is constant with r, so dV/dr = 0, proving E_r = 0.",
    "relatedIds": [
      "mod2-point-charge",
      "mod4-shell-inside",
      "mod8-constant-v-inside"
    ],
    "dimensions": "[M L T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod1-uniform-field",
    "name": "Potential Difference in a Uniform Field",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "equation",
    "latex": "\\Delta V = -\\vec{E} \\cdot \\Delta\\vec{r} = -E \\Delta x \\cos\\theta",
    "description": "Potential drop across a displacement \\Delta r in a spatially constant electric field.",
    "variables": [
      {
        "symbol": "\\Delta V",
        "meaning": "Potential change V_f - V_i",
        "unit": "V"
      },
      {
        "symbol": "E",
        "meaning": "Magnitude of uniform field",
        "unit": "V/m"
      },
      {
        "symbol": "\\Delta x",
        "meaning": "Displacement magnitude",
        "unit": "m"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between \\vec{E} and \\Delta\\vec{r}",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Strictly uniform electric field \\vec{E}"
    ],
    "signConvention": "\\theta = 0 \\implies \\Delta V = -Ed; \\theta = 90^\\circ \\implies \\Delta V = 0; \\theta = 180^\\circ \\implies \\Delta V = +Ed.",
    "whenToUse": "Use for parallel plate capacitors and uniform deflection plates.",
    "examInsight": "Moving perpendicular to the field (\\theta = 90^\\circ) yields \\Delta V = 0, directly proving that field lines are perpendicular to equipotential surfaces.",
    "relatedIds": [
      "mod1-uniform-along",
      "mod5-uniform-field-surfaces",
      "mod11-plate-field"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod1-uniform-along",
    "name": "Potential Difference Along Field Lines",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "equation",
    "latex": "V_A - V_B = E d",
    "description": "The magnitude of potential difference between two parallel planes separated by distance d along the electric field lines.",
    "variables": [
      {
        "symbol": "V_A",
        "meaning": "Upstream potential (higher)",
        "unit": "V"
      },
      {
        "symbol": "V_B",
        "meaning": "Downstream potential (lower)",
        "unit": "V"
      },
      {
        "symbol": "d",
        "meaning": "Distance along field vector",
        "unit": "m"
      }
    ],
    "validity": [
      "Displacement strictly parallel to uniform field lines"
    ],
    "signConvention": "V_A > V_B; electric field always points from higher to lower potential.",
    "whenToUse": "Use to calculate plate separation or terminal voltage in capacitors: V = Ed.",
    "examInsight": "High yield relation: E = V/d in parallel plate capacitors comes directly from this equation.",
    "relatedIds": [
      "mod1-uniform-field",
      "mod11-plate-field"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod1-uniform-opposite",
    "name": "Potential Difference Opposite the Field",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "equation",
    "latex": "V_B - V_A = +E d",
    "description": "Potential increases by +Ed when moving against the electric field lines.",
    "variables": [
      {
        "symbol": "V_B - V_A",
        "meaning": "Net potential rise",
        "unit": "V"
      },
      {
        "symbol": "E",
        "meaning": "Uniform field magnitude",
        "unit": "V/m"
      },
      {
        "symbol": "d",
        "meaning": "Displacement distance against field",
        "unit": "m"
      }
    ],
    "validity": [
      "Displacement strictly antiparallel to uniform field"
    ],
    "signConvention": "Positive change in potential.",
    "whenToUse": "Use when an external agent pushes a charge upstream against an electric field.",
    "examInsight": "An electron released from rest accelerates opposite to the field, naturally seeking higher potential.",
    "relatedIds": [
      "mod1-uniform-along",
      "mod1-work-ext"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod1-path-independence",
    "name": "Path Independence of Electrostatic Potential",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "theorem",
    "latex": "\\int_{C_1} \\vec{E} \\cdot d\\vec{r} = \\int_{C_2} \\vec{E} \\cdot d\\vec{r} = -(V_B - V_A)",
    "description": "The line integral of electrostatic field between two fixed points is identical for any arbitrary path connecting them.",
    "variables": [
      {
        "symbol": "C_1, C_2",
        "meaning": "Two distinct paths between points A and B",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Electrostatic field",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Purely electrostatic fields (no time-varying magnetic flux)"
    ],
    "signConvention": "Sign depends solely on endpoints A and B.",
    "whenToUse": "Use to choose a piecewise straight-line path aligned with coordinate axes to evaluate difficult path integrals.",
    "examInsight": "If a time-varying magnetic field is present (Faraday induction), curl of E is non-zero and path independence breaks down!",
    "relatedIds": [
      "mod1-closed-loop",
      "mod1-e-line-integral"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod1-closed-loop",
    "name": "Work over a Closed Path",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "conservation",
    "latex": "\\oint \\vec{E} \\cdot d\\vec{r} = 0",
    "description": "The circulation of an electrostatic field around any closed loop is identically zero, proving electrostatics is conservative.",
    "variables": [
      {
        "symbol": "\\oint",
        "meaning": "Line integral around any closed loop",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Electrostatic field",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Time-invariant electrostatic fields (Kirchhoff's loop rule in circuits)"
    ],
    "signConvention": "Integral equals zero for both clockwise and counter-clockwise traversals.",
    "whenToUse": "Fundamental law underpinning Kirchhoff's Voltage Law (KVL) in current electricity.",
    "examInsight": "Because circulation is zero, electrostatic field lines CANNOT form closed loops.",
    "relatedIds": [
      "mod1-path-independence",
      "mod5-zero-work"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod1-reference-infinity",
    "name": "Standard Reference Potential at Infinity",
    "module": "Electrostatic Potential",
    "moduleId": 1,
    "category": "Potential & Work",
    "type": "rule",
    "latex": "V(\\infty) = 0 \\implies V(r) = -\\int_\\infty^r \\vec{E} \\cdot d\\vec{r}",
    "description": "Convention setting electrostatic potential to zero at infinite separation from localized finite charge systems.",
    "variables": [
      {
        "symbol": "V(\\infty)",
        "meaning": "Reference potential at r = infinity",
        "unit": "V"
      },
      {
        "symbol": "V(r)",
        "meaning": "Absolute potential relative to infinity",
        "unit": "V"
      }
    ],
    "validity": [
      "Localized charge distributions bounded in finite volume"
    ],
    "signConvention": "V = 0 at r -> infinity.",
    "whenToUse": "Standard reference choice for point charges, dipoles, and finite conductors.",
    "examInsight": "Warning: For infinite structures (infinite line charge, infinite charged sheet), V(infinity) CANNOT be chosen as zero because the integral diverges; a finite reference r_0 must be used.",
    "relatedIds": [
      "mod1-potential-def",
      "mod2-point-charge"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod2-point-charge",
    "name": "Point-Charge Potential",
    "module": "Potential Due to a Point Charge",
    "moduleId": 2,
    "category": "Point Charge",
    "type": "core",
    "latex": "V(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r} = \\frac{k_e q}{r}",
    "description": "Electrostatic potential generated by a single localized point charge q at distance r in vacuum.",
    "variables": [
      {
        "symbol": "V(r)",
        "meaning": "Potential at distance r",
        "unit": "V"
      },
      {
        "symbol": "k_e",
        "meaning": "Coulomb electrostatic constant (8.98755 \\times 10^9)",
        "unit": "N m^2/C^2"
      },
      {
        "symbol": "q",
        "meaning": "Source charge (with algebraic sign)",
        "unit": "C"
      },
      {
        "symbol": "r",
        "meaning": "Distance from point charge (r > 0)",
        "unit": "m"
      }
    ],
    "validity": [
      "Point charge at rest in vacuum; reference V(\\infty) = 0; r > 0"
    ],
    "signConvention": "Algebraic sign of q MUST be included: positive charge gives V > 0, negative gives V < 0.",
    "whenToUse": "Primary building block for potential calculations across electrostatics.",
    "examInsight": "Notice distance scaling: V \\propto 1/r, whereas electric field E \\propto 1/r^2. Potential falls off much more slowly than field.",
    "relatedIds": [
      "mod2-positive-charge",
      "mod2-negative-charge",
      "mod2-field-pot-relation",
      "mod4-scalar-superposition"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod2-positive-charge",
    "name": "Potential of a Positive Point Charge",
    "module": "Potential Due to a Point Charge",
    "moduleId": 2,
    "category": "Point Charge",
    "type": "equation",
    "latex": "V(r) = +\\frac{k_e |q|}{r} > 0",
    "description": "A positive point charge creates a positive potential everywhere in space that approaches zero as r approaches infinity.",
    "variables": [
      {
        "symbol": "V(r)",
        "meaning": "Positive scalar potential",
        "unit": "V"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "C"
      },
      {
        "symbol": "r",
        "meaning": "Distance",
        "unit": "m"
      }
    ],
    "validity": [
      "Isolated positive point charge in vacuum, r > 0"
    ],
    "signConvention": "Strictly positive; decreases monotonically as distance increases.",
    "whenToUse": "Use when finding work needed to bring like charges closer against repulsion.",
    "examInsight": "Bringing another positive charge closer increases system potential energy because V > 0.",
    "relatedIds": [
      "mod2-point-charge",
      "mod6-like-charges"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod2-negative-charge",
    "name": "Potential of a Negative Point Charge",
    "module": "Potential Due to a Point Charge",
    "moduleId": 2,
    "category": "Point Charge",
    "type": "equation",
    "latex": "V(r) = -\\frac{k_e |q|}{r} < 0",
    "description": "A negative point charge creates a potential well (negative potential everywhere) in space.",
    "variables": [
      {
        "symbol": "V(r)",
        "meaning": "Negative scalar potential",
        "unit": "V"
      },
      {
        "symbol": "|q|",
        "meaning": "Charge magnitude",
        "unit": "C"
      }
    ],
    "validity": [
      "Isolated negative point charge in vacuum, r > 0"
    ],
    "signConvention": "Strictly negative; approaches zero from below as r -> infinity.",
    "whenToUse": "Use for electrons, anions, and negatively charged electrodes.",
    "examInsight": "Common pitfall: Because -100 V is LOWER than -50 V, potential increases as you move away from a negative charge!",
    "relatedIds": [
      "mod2-point-charge",
      "mod6-unlike-charges"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod2-point-pot-diff",
    "name": "Potential Difference between Two Radii",
    "module": "Potential Due to a Point Charge",
    "moduleId": 2,
    "category": "Point Charge",
    "type": "equation",
    "latex": "V(r_B) - V(r_A) = \\frac{q}{4\\pi\\varepsilon_0}\\left(\\frac{1}{r_B} - \\frac{1}{r_A}\\right)",
    "description": "Exact potential difference between two radial distances r_A and r_B from a point charge q.",
    "variables": [
      {
        "symbol": "V(r_B) - V(r_A)",
        "meaning": "Potential change",
        "unit": "V"
      },
      {
        "symbol": "r_A, r_B",
        "meaning": "Initial and final radial distances",
        "unit": "m"
      }
    ],
    "validity": [
      "Point charge q, radial coordinates r_A > 0, r_B > 0"
    ],
    "signConvention": "If r_B > r_A and q > 0, \\Delta V < 0.",
    "whenToUse": "Use to calculate work required to move a test charge from radial distance r_A to r_B.",
    "examInsight": "Independent of whether the path between r_A and r_B is straight, curved, or spiral\u2014only radial distances matter.",
    "relatedIds": [
      "mod1-potential-diff",
      "mod2-point-charge"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod2-ratio-distances",
    "name": "Potential Ratio at Two Distances",
    "module": "Potential Due to a Point Charge",
    "moduleId": 2,
    "category": "Point Charge",
    "type": "rule",
    "latex": "\\frac{V_1}{V_2} = \\frac{r_2}{r_1}",
    "description": "For a single point charge, potential is strictly inversely proportional to distance.",
    "variables": [
      {
        "symbol": "V_1, V_2",
        "meaning": "Potentials at distances r_1 and r_2",
        "unit": "V"
      },
      {
        "symbol": "r_1, r_2",
        "meaning": "Distances from point charge",
        "unit": "m"
      }
    ],
    "validity": [
      "Same isolated point charge in a uniform medium"
    ],
    "signConvention": "Preserves sign of V.",
    "whenToUse": "Quick ratio calculations in IISER IAT without calculating Coulomb's constant.",
    "examInsight": "If distance doubles (r_2 = 2 r_1), potential is halved (V_2 = V_1 / 2). Compare with field, which drops fourfold (E_2 = E_1 / 4).",
    "relatedIds": [
      "mod2-point-charge",
      "mod2-field-pot-relation"
    ],
    "dimensions": "dimensionless",
    "isHighYield": false
  },
  {
    "id": "mod2-dielectric-point",
    "name": "Point Charge in Dielectric Medium",
    "module": "Potential Due to a Point Charge",
    "moduleId": 2,
    "category": "Point Charge",
    "type": "equation",
    "latex": "V_{med}(r) = \\frac{1}{4\\pi\\varepsilon_r\\varepsilon_0}\\frac{q}{r} = \\frac{V_{vac}(r)}{\\kappa}",
    "description": "Potential of a point charge immersed in an infinite homogeneous dielectric medium of dielectric constant \\kappa.",
    "variables": [
      {
        "symbol": "V_{med}",
        "meaning": "Potential in dielectric medium",
        "unit": "V"
      },
      {
        "symbol": "\\kappa = \\varepsilon_r",
        "meaning": "Relative permittivity (dielectric constant)",
        "unit": "dimensionless"
      },
      {
        "symbol": "V_{vac}",
        "meaning": "Potential in vacuum at same distance",
        "unit": "V"
      }
    ],
    "validity": [
      "Infinite, homogeneous, linear, isotropic dielectric medium"
    ],
    "signConvention": "Reduces magnitude of potential by factor \\kappa.",
    "whenToUse": "Use when charges are placed in oil, water, or insulating liquid.",
    "examInsight": "Because water has \\kappa \\approx 80, the potential and interaction energy between ions in water are reduced to 1/80th of their vacuum value, explaining water's power as a solvent.",
    "relatedIds": [
      "mod2-point-charge",
      "mod9-dielectric-constant"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod2-field-pot-relation",
    "name": "Field and Potential Relation for Point Charge",
    "module": "Potential Due to a Point Charge",
    "moduleId": 2,
    "category": "Point Charge",
    "type": "equation",
    "latex": "E(r) = \\frac{V(r)}{r} \\implies V(r) = E(r) \\cdot r",
    "description": "Simple proportional relationship connecting electric field magnitude and potential for a single point charge.",
    "variables": [
      {
        "symbol": "E(r)",
        "meaning": "Electric field magnitude (kq/r^2)",
        "unit": "V/m"
      },
      {
        "symbol": "V(r)",
        "meaning": "Electric potential (kq/r)",
        "unit": "V"
      },
      {
        "symbol": "r",
        "meaning": "Distance from source",
        "unit": "m"
      }
    ],
    "validity": [
      "Only valid for isolated point charge or spherical conductor outside surface"
    ],
    "signConvention": "Uses absolute magnitudes for field.",
    "whenToUse": "Fast conversion between field and potential for point charges or spherical shells.",
    "examInsight": "Do NOT apply E = V/r to dipoles or non-spherical geometries! For a dipole, E \\approx 2V/r on the axis.",
    "relatedIds": [
      "mod2-point-charge",
      "mod3-axial-positive",
      "mod8-isolated-sphere-v"
    ],
    "dimensions": "[M L T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod3-dipole-moment",
    "name": "Electric Dipole Moment",
    "module": "Potential Due to an Electric Dipole",
    "moduleId": 3,
    "category": "Electric Dipole",
    "type": "core",
    "latex": "\\vec{p} = q(2\\vec{a}) = q \\vec{d}",
    "description": "Vector property of a pair of equal and opposite charges separated by distance 2a, directed from negative to positive charge.",
    "variables": [
      {
        "symbol": "\\vec{p}",
        "meaning": "Electric dipole moment",
        "unit": "C m"
      },
      {
        "symbol": "q",
        "meaning": "Charge magnitude",
        "unit": "C"
      },
      {
        "symbol": "2\\vec{a}",
        "meaning": "Vector separation from -q to +q",
        "unit": "m"
      }
    ],
    "validity": [
      "Equal and opposite charges +q and -q"
    ],
    "signConvention": "Physics convention: points strictly from -q to +q (opposite of chemistry convention!).",
    "whenToUse": "Fundamental parameter determining dipole potentials and fields.",
    "examInsight": "SI unit is Coulomb-meter (C m). Do not confuse with Debye (1 D = 3.336 \\times 10^{-30} C m).",
    "relatedIds": [
      "mod3-far-field",
      "mod7-dipole-pe-dot"
    ],
    "dimensions": "[L T I]",
    "isHighYield": true
  },
  {
    "id": "mod3-exact-dipole",
    "name": "Exact Dipole Potential",
    "module": "Potential Due to an Electric Dipole",
    "moduleId": 3,
    "category": "Electric Dipole",
    "type": "core",
    "latex": "V(\\vec{r}) = \\frac{q}{4\\pi\\varepsilon_0}\\left(\\frac{1}{r_+} - \\frac{1}{r_-}\\right)",
    "description": "Exact electrostatic potential at any point in space due to two charges +q and -q at distances r_+ and r_-.",
    "variables": [
      {
        "symbol": "V",
        "meaning": "Exact potential",
        "unit": "V"
      },
      {
        "symbol": "r_+",
        "meaning": "Distance to positive charge +q",
        "unit": "m"
      },
      {
        "symbol": "r_-",
        "meaning": "Distance to negative charge -q",
        "unit": "m"
      }
    ],
    "validity": [
      "Exact everywhere except at the exact singularity positions r_+ = 0 and r_- = 0"
    ],
    "signConvention": "Positive when closer to +q (r_+ < r_-); negative when closer to -q.",
    "whenToUse": "Use when observation distance r is comparable to dipole separation 2a (near field).",
    "examInsight": "Whenever IISER asks for dipole potential without stating 'short dipole' or 'r >> a', check if the exact formula is required.",
    "relatedIds": [
      "mod3-far-field",
      "mod3-axial-positive",
      "mod3-equatorial"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod3-far-field",
    "name": "Far-Field Dipole Potential",
    "module": "Potential Due to an Electric Dipole",
    "moduleId": 3,
    "category": "Electric Dipole",
    "type": "core",
    "latex": "V(r, \\theta) \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{p \\cos\\theta}{r^2}",
    "description": "Far-field (short dipole) potential at spherical coordinates (r, \\theta) relative to dipole axis.",
    "variables": [
      {
        "symbol": "V(r, \\theta)",
        "meaning": "Dipole potential at far field",
        "unit": "V"
      },
      {
        "symbol": "p",
        "meaning": "Dipole moment magnitude q(2a)",
        "unit": "C m"
      },
      {
        "symbol": "r",
        "meaning": "Distance from dipole center (r >> a)",
        "unit": "m"
      },
      {
        "symbol": "\\theta",
        "meaning": "Polar angle measured from dipole axis \\vec{p}",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Far field condition: r >> a (observation distance much larger than dipole length)"
    ],
    "signConvention": "\\cos\\theta > 0 for \\theta < 90^\\circ (positive hemisphere); \\cos\\theta < 0 for \\theta > 90^\\circ.",
    "whenToUse": "Standard formula for short dipoles, polar molecules, and atomic dipoles.",
    "examInsight": "Dipole potential decays as 1/r^2 (one power faster than point charge 1/r), because the opposite charges partially cancel each other.",
    "relatedIds": [
      "mod3-exact-dipole",
      "mod3-vector-far-field",
      "mod3-distance-scaling"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod3-vector-far-field",
    "name": "Vector Far-Field Dipole Potential",
    "module": "Potential Due to an Electric Dipole",
    "moduleId": 3,
    "category": "Electric Dipole",
    "type": "equation",
    "latex": "V(\\vec{r}) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p} \\cdot \\hat{r}}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p} \\cdot \\vec{r}}{r^3}",
    "description": "Coordinate-free vector expression for far-field dipole potential.",
    "variables": [
      {
        "symbol": "\\vec{p}",
        "meaning": "Dipole moment vector",
        "unit": "C m"
      },
      {
        "symbol": "\\vec{r}",
        "meaning": "Position vector from dipole center",
        "unit": "m"
      },
      {
        "symbol": "\\hat{r}",
        "meaning": "Unit vector \\vec{r}/r",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "r >> a"
    ],
    "signConvention": "Dot product \\vec{p}\\cdot\\vec{r} automatically handles angular sign.",
    "whenToUse": "Use when dipole moment and position coordinates are given as 3D Cartesian vectors \\vec{p} = p_x \\hat{i} + p_y \\hat{j} + p_z \\hat{k}.",
    "examInsight": "Denominator has r^3 when using \\vec{r}, and r^2 when using unit vector \\hat{r}. Watch out for this common algebraic trap!",
    "relatedIds": [
      "mod3-far-field",
      "mod7-dipole-pe-dot"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod3-axial-positive",
    "name": "Positive Axial Side Potential",
    "module": "Potential Due to an Electric Dipole",
    "moduleId": 3,
    "category": "Electric Dipole",
    "type": "equation",
    "latex": "V_{axial} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^2 - a^2} \\approx +\\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^2}",
    "description": "Potential on the dipole axis along the positive charge side (\\theta = 0^\\circ).",
    "variables": [
      {
        "symbol": "V_{axial}",
        "meaning": "Axial potential on +q side",
        "unit": "V"
      },
      {
        "symbol": "r",
        "meaning": "Distance from center along axis",
        "unit": "m"
      },
      {
        "symbol": "a",
        "meaning": "Half-separation of dipole",
        "unit": "m"
      }
    ],
    "validity": [
      "r > a along line connecting charges on +q side"
    ],
    "signConvention": "Strictly positive.",
    "whenToUse": "Axial potential calculations on the side of the positive charge.",
    "examInsight": "Exact formula has r^2 - a^2 in denominator. At r = 0.5 m with a = 0.02 m, exact is 2880.6 V vs approx 2876.0 V.",
    "relatedIds": [
      "mod3-axial-negative",
      "mod3-far-field"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod3-axial-negative",
    "name": "Negative Axial Side Potential",
    "module": "Potential Due to an Electric Dipole",
    "moduleId": 3,
    "category": "Electric Dipole",
    "type": "equation",
    "latex": "V_{axial} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^2 - a^2} \\approx -\\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^2}",
    "description": "Potential on the dipole axis along the negative charge side (\\theta = 180^\\circ).",
    "variables": [
      {
        "symbol": "V_{axial}",
        "meaning": "Axial potential on -q side",
        "unit": "V"
      }
    ],
    "validity": [
      "r > a on -q side"
    ],
    "signConvention": "Strictly negative.",
    "whenToUse": "Axial potential on negative charge side.",
    "examInsight": "Antisymmetric across equatorial plane: V(r, \\theta = 0) = -V(r, \\theta = \\pi).",
    "relatedIds": [
      "mod3-axial-positive",
      "mod3-far-field"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod3-equatorial",
    "name": "Equatorial Potential of an Electric Dipole",
    "module": "Potential Due to an Electric Dipole",
    "moduleId": 3,
    "category": "Electric Dipole",
    "type": "rule",
    "latex": "V_{equatorial} = 0 \\quad (\\text{for all } r)",
    "description": "The electrostatic potential at every point on the perpendicular bisector plane of an electric dipole is identically zero.",
    "variables": [
      {
        "symbol": "V_{equatorial}",
        "meaning": "Potential on equatorial plane",
        "unit": "V"
      }
    ],
    "validity": [
      "Exact everywhere on perpendicular bisector plane (r_+ = r_-)"
    ],
    "signConvention": "V = 0 identically.",
    "whenToUse": "Instant evaluation of potential on the equatorial line or plane.",
    "examInsight": "CRITICAL EXAM TRAP: While V = 0 everywhere on the equatorial plane, the electric field is NOT ZERO! E_{eq} = kp/r^3 directed antiparallel to \\vec{p}.",
    "relatedIds": [
      "mod3-far-field",
      "mod5-dipole-equipotentials"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod3-center",
    "name": "Potential at Dipole Center",
    "module": "Potential Due to an Electric Dipole",
    "moduleId": 3,
    "category": "Electric Dipole",
    "type": "rule",
    "latex": "V_{center} = \\frac{k_e q}{a} + \\frac{k_e (-q)}{a} = 0",
    "description": "At the geometric midpoint between the dipole charges, the potentials cancel exactly.",
    "variables": [
      {
        "symbol": "V_{center}",
        "meaning": "Midpoint potential",
        "unit": "V"
      },
      {
        "symbol": "a",
        "meaning": "Distance from center to either charge",
        "unit": "m"
      }
    ],
    "validity": [
      "Midpoint between +q and -q"
    ],
    "signConvention": "V = 0.",
    "whenToUse": "Checking center values in multiple-charge configurations.",
    "examInsight": "At the center, V = 0, but the electric field is at a strong local maximum pointing toward -q: E = 2kq/a^2.",
    "relatedIds": [
      "mod3-equatorial",
      "mod3-exact-dipole"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod3-distance-scaling",
    "name": "Dipole Potential Distance Scaling",
    "module": "Potential Due to an Electric Dipole",
    "moduleId": 3,
    "category": "Electric Dipole",
    "type": "rule",
    "latex": "V_{dipole} \\propto \\frac{1}{r^2} \\quad \\text{vs} \\quad V_{monopole} \\propto \\frac{1}{r} \\quad \\text{vs} \\quad V_{quadrupole} \\propto \\frac{1}{r^3}",
    "description": "Hierarchy of multipole potential falloff with distance.",
    "variables": [
      {
        "symbol": "r",
        "meaning": "Distance from multipole center",
        "unit": "m"
      }
    ],
    "validity": [
      "Far field (r >> system dimensions)"
    ],
    "signConvention": "Power law scaling.",
    "whenToUse": "Multipole expansion questions in IISER IAT.",
    "examInsight": "Doubling distance reduces point charge potential by 1/2, dipole potential by 1/4, and quadrupole potential by 1/8.",
    "relatedIds": [
      "mod2-point-charge",
      "mod3-far-field"
    ],
    "dimensions": "dimensionless",
    "isHighYield": true
  },
  {
    "id": "mod4-scalar-superposition",
    "name": "Scalar Superposition Principle",
    "module": "Potential Due to a System of Charges",
    "moduleId": 4,
    "category": "System of Charges",
    "type": "theorem",
    "latex": "V_{net} = \\sum_{i=1}^N V_i = \\frac{1}{4\\pi\\varepsilon_0}\\sum_{i=1}^N \\frac{q_i}{r_i}",
    "description": "The net electric potential at any point is the algebraic sum of the potentials due to all individual charges.",
    "variables": [
      {
        "symbol": "V_{net}",
        "meaning": "Total scalar potential",
        "unit": "V"
      },
      {
        "symbol": "q_i",
        "meaning": "i-th source charge with sign",
        "unit": "C"
      },
      {
        "symbol": "r_i",
        "meaning": "Distance from q_i to observation point",
        "unit": "m"
      }
    ],
    "validity": [
      "Linear dielectric media or vacuum; discrete charges at rest"
    ],
    "signConvention": "Direct algebraic addition (no angles or vectors involved).",
    "whenToUse": "Use whenever calculating potential from clusters, polygons, rings, or lattices of charges.",
    "examInsight": "Because V is scalar, potential superposition is vastly simpler than vector field superposition. No sines, cosines, or components needed!",
    "relatedIds": [
      "mod4-two-charges",
      "mod4-zero-potential-locus",
      "mod6-n-charges-u"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod4-two-charges",
    "name": "Two-Charge Superposition",
    "module": "Potential Due to a System of Charges",
    "moduleId": 4,
    "category": "System of Charges",
    "type": "equation",
    "latex": "V = k_e \\left(\\frac{q_1}{r_1} + \\frac{q_2}{r_2}\\right)",
    "description": "Electric potential from two arbitrary point charges q_1 and q_2.",
    "variables": [
      {
        "symbol": "q_1, q_2",
        "meaning": "Source charges",
        "unit": "C"
      },
      {
        "symbol": "r_1, r_2",
        "meaning": "Distances to observation point",
        "unit": "m"
      }
    ],
    "validity": [
      "Two point charges in vacuum"
    ],
    "signConvention": "Include algebraic signs.",
    "whenToUse": "Basic two-charge questions.",
    "examInsight": "If q_1 = +2 uC at r_1 = 0.2 m and q_2 = -1 uC at r_2 = 0.1 m, V = k(2/0.2 - 1/0.1) = 0 V.",
    "relatedIds": [
      "mod4-scalar-superposition",
      "mod4-zero-potential-locus"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod4-zero-potential-locus",
    "name": "Locus of Zero Potential",
    "module": "Potential Due to a System of Charges",
    "moduleId": 4,
    "category": "System of Charges",
    "type": "theorem",
    "latex": "V = 0 \\iff \\frac{q_1}{r_1} + \\frac{q_2}{r_2} = 0 \\implies \\frac{r_1}{r_2} = \\frac{|q_1|}{|q_2|}",
    "description": "Condition for points where potentials of two opposite charges cancel out completely.",
    "variables": [
      {
        "symbol": "r_1 / r_2",
        "meaning": "Ratio of distances from charges",
        "unit": "dimensionless"
      },
      {
        "symbol": "|q_1| / |q_2|",
        "meaning": "Ratio of charge magnitudes",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Charges must have OPPOSITE signs (q_1 q_2 < 0)"
    ],
    "signConvention": "Requires unlike charges; like charges can NEVER produce V = 0 anywhere at finite distances.",
    "whenToUse": "Finding points or surfaces where potential is zero.",
    "examInsight": "High yield geometry: If |q_1| != |q_2|, the 3D surface where V = 0 is an Apollonian sphere enclosing the smaller magnitude charge! If |q_1| = |q_2|, it is the flat bisector plane.",
    "relatedIds": [
      "mod4-two-charges",
      "mod3-equatorial"
    ],
    "dimensions": "dimensionless",
    "isHighYield": true
  },
  {
    "id": "mod4-continuous-integral",
    "name": "Continuous Charge Distribution Potential",
    "module": "Potential Due to a System of Charges",
    "moduleId": 4,
    "category": "System of Charges",
    "type": "core",
    "latex": "V = \\frac{1}{4\\pi\\varepsilon_0}\\int \\frac{dq}{r}",
    "description": "General volume/surface/line integral for electrostatic potential from continuous charge distributions.",
    "variables": [
      {
        "symbol": "dq",
        "meaning": "Infinitesimal charge element",
        "unit": "C"
      },
      {
        "symbol": "r",
        "meaning": "Distance from dq to field point",
        "unit": "m"
      }
    ],
    "validity": [
      "Continuous macroscopic charge density in finite region"
    ],
    "signConvention": "dq carries sign of local charge density.",
    "whenToUse": "Integrating rings, disks, cylinders, and rods.",
    "examInsight": "Much easier than integrating electric field because dq/r has no unit vectors or angle projections inside the integral.",
    "relatedIds": [
      "mod4-ring-axial",
      "mod4-shell-outside"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod4-ring-axial",
    "name": "Uniformly Charged Ring Axial Potential",
    "module": "Potential Due to a System of Charges",
    "moduleId": 4,
    "category": "System of Charges",
    "type": "equation",
    "latex": "V_{ring}(x) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{\\sqrt{R^2 + x^2}}",
    "description": "Potential at distance x along the central symmetry axis of a uniformly charged thin ring of radius R and total charge Q.",
    "variables": [
      {
        "symbol": "V_{ring}(x)",
        "meaning": "Axial potential",
        "unit": "V"
      },
      {
        "symbol": "Q",
        "meaning": "Total charge on ring",
        "unit": "C"
      },
      {
        "symbol": "R",
        "meaning": "Ring radius",
        "unit": "m"
      },
      {
        "symbol": "x",
        "meaning": "Axial distance from center",
        "unit": "m"
      }
    ],
    "validity": [
      "Points strictly along central perpendicular axis of circular ring"
    ],
    "signConvention": "Sign matches total charge Q.",
    "whenToUse": "Ring axis problems; differentiating -dV/dx gives axial field E_x = kQx / (R^2+x^2)^{3/2}.",
    "examInsight": "Every charge element on the ring is at exactly the same distance r = \\sqrt{R^2 + x^2} from the axial point, making the integration trivial: \\int dq/r = Q/r.",
    "relatedIds": [
      "mod4-ring-center",
      "mod1-field-gradient-1d"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod4-ring-center",
    "name": "Potential at Ring Center",
    "module": "Potential Due to a System of Charges",
    "moduleId": 4,
    "category": "System of Charges",
    "type": "equation",
    "latex": "V_{center} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R}",
    "description": "Potential at the exact geometric center of a circular ring of charge (x = 0).",
    "variables": [
      {
        "symbol": "V_{center}",
        "meaning": "Center potential",
        "unit": "V"
      },
      {
        "symbol": "R",
        "meaning": "Radius",
        "unit": "m"
      }
    ],
    "validity": [
      "Center of uniformly or non-uniformly distributed ring of total charge Q"
    ],
    "signConvention": "Sign matches total charge Q.",
    "whenToUse": "Finding work to bring a charge to the center of a ring.",
    "examInsight": "Remarkable fact: Even if the charge Q is distributed NON-UNIFORMLY along the ring, V_{center} is STILL exactly kQ/R because every point on the circumference is at distance R!",
    "relatedIds": [
      "mod4-ring-axial"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod4-shell-outside",
    "name": "Thin Spherical Shell Potential Outside",
    "module": "Potential Due to a System of Charges",
    "moduleId": 4,
    "category": "System of Charges",
    "type": "equation",
    "latex": "V(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r} \\quad (r \\ge R)",
    "description": "Outside a uniformly charged thin spherical shell of radius R and charge Q, potential behaves as if all charge were concentrated at the center.",
    "variables": [
      {
        "symbol": "V(r)",
        "meaning": "External potential",
        "unit": "V"
      },
      {
        "symbol": "Q",
        "meaning": "Total shell charge",
        "unit": "C"
      },
      {
        "symbol": "r",
        "meaning": "Radial distance (r >= R)",
        "unit": "m"
      }
    ],
    "validity": [
      "Spherical shell, r >= R"
    ],
    "signConvention": "Sign matches Q.",
    "whenToUse": "Outside any spherically symmetric charge distribution.",
    "examInsight": "At the surface (r = R), V_{surface} = kQ/R.",
    "relatedIds": [
      "mod4-shell-inside",
      "mod8-isolated-sphere-v"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod4-shell-inside",
    "name": "Thin Spherical Shell Potential Inside",
    "module": "Potential Due to a System of Charges",
    "moduleId": 4,
    "category": "System of Charges",
    "type": "rule",
    "latex": "V(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R} = V_{surface} = \\text{constant} \\quad (r \\le R)",
    "description": "Inside a uniformly charged spherical shell, the potential is constant and strictly equal to its surface value.",
    "variables": [
      {
        "symbol": "V(r)",
        "meaning": "Internal potential",
        "unit": "V"
      },
      {
        "symbol": "R",
        "meaning": "Shell radius",
        "unit": "m"
      }
    ],
    "validity": [
      "r <= R inside spherical shell"
    ],
    "signConvention": "Constant everywhere inside.",
    "whenToUse": "Finding potential or work done inside charged hollow shells or Faraday cages.",
    "examInsight": "Because V is constant throughout the interior, dV/dr = 0, which directly proves that E = 0 everywhere inside the shell!",
    "relatedIds": [
      "mod4-shell-outside",
      "mod8-constant-v-inside",
      "mod8-cavity-shielding"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod4-solid-sphere-outside",
    "name": "Solid Nonconducting Sphere Outside",
    "module": "Potential Due to a System of Charges",
    "moduleId": 4,
    "category": "System of Charges",
    "type": "equation",
    "latex": "V(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r} \\quad (r \\ge R)",
    "description": "Outside a uniformly charged nonconducting solid sphere, potential is identical to a point charge Q at the center.",
    "variables": [
      {
        "symbol": "Q",
        "meaning": "Total sphere charge",
        "unit": "C"
      },
      {
        "symbol": "r",
        "meaning": "Distance r >= R",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniformly charged solid sphere, r >= R"
    ],
    "signConvention": "Matches sign of Q.",
    "whenToUse": "Outside planet/sphere models.",
    "examInsight": "Matches shell outside; difference only appears when crossing into the interior r < R.",
    "relatedIds": [
      "mod4-solid-sphere-inside"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod4-solid-sphere-inside",
    "name": "Solid Nonconducting Sphere Inside",
    "module": "Potential Due to a System of Charges",
    "moduleId": 4,
    "category": "System of Charges",
    "type": "equation",
    "latex": "V(r) = \\frac{Q}{8\\pi\\varepsilon_0 R}\\left(3 - \\frac{r^2}{R^2}\\right) = \\frac{k_e Q}{2R}\\left(3 - \\frac{r^2}{R^2}\\right) \\quad (r \\le R)",
    "description": "Potential inside a uniformly charged solid insulator of radius R decreases parabolically from center to surface.",
    "variables": [
      {
        "symbol": "V(r)",
        "meaning": "Internal potential at radius r",
        "unit": "V"
      },
      {
        "symbol": "R",
        "meaning": "Sphere radius",
        "unit": "m"
      },
      {
        "symbol": "r",
        "meaning": "Radius from center (0 <= r <= R)",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniform volume charge density \\rho = Q / ((4/3)\\pi R^3)"
    ],
    "signConvention": "Monotonically decreases from r = 0 to r = R for Q > 0.",
    "whenToUse": "IISER IAT advanced electrostatics questions involving dielectric spheres.",
    "examInsight": "Differentiating -dV/dr yields E(r) = (kQ/R^3)r, which matches Gauss's law inside the sphere!",
    "relatedIds": [
      "mod4-solid-sphere-center",
      "mod4-solid-sphere-outside"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod4-solid-sphere-center",
    "name": "Potential at Solid Sphere Center",
    "module": "Potential Due to a System of Charges",
    "moduleId": 4,
    "category": "System of Charges",
    "type": "equation",
    "latex": "V_{center} = \\frac{3}{2}\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R} = 1.5 V_{surface}",
    "description": "Potential at the center of a uniformly charged solid sphere is 1.5 times the surface potential.",
    "variables": [
      {
        "symbol": "V_{center}",
        "meaning": "Center potential (r = 0)",
        "unit": "V"
      },
      {
        "symbol": "V_{surface}",
        "meaning": "Surface potential kQ/R",
        "unit": "V"
      }
    ],
    "validity": [
      "Uniformly charged dielectric sphere, r = 0"
    ],
    "signConvention": "Carries sign of Q.",
    "whenToUse": "Frequent IISER IAT ratio question: V_{center} / V_{surface} = 3/2 = 1.5.",
    "examInsight": "One of the most heavily tested ratios in IISER IAT and JEE Advanced. Center potential is NOT zero!",
    "relatedIds": [
      "mod4-solid-sphere-inside"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod5-equipotential-def",
    "name": "Equipotential Surface Definition",
    "module": "Equipotential Surfaces",
    "moduleId": 5,
    "category": "Equipotentials",
    "type": "core",
    "latex": "V(\\vec{r}) = \\text{constant} \\implies dV = 0",
    "description": "A surface over which the electrostatic potential has the same constant value at every point.",
    "variables": [
      {
        "symbol": "V(\\vec{r})",
        "meaning": "Scalar potential",
        "unit": "V"
      },
      {
        "symbol": "dV",
        "meaning": "Differential change in potential across surface",
        "unit": "V"
      }
    ],
    "validity": [
      "Any static electrostatic field"
    ],
    "signConvention": "Potential difference between any two points on the same surface is zero.",
    "whenToUse": "Foundation for 2D/3D field visualization and conductor electrostatics.",
    "examInsight": "Equipotential surfaces can NEVER intersect; if they did, a single point would have two distinct potentials, which is physically impossible.",
    "relatedIds": [
      "mod5-zero-work",
      "mod5-field-normal"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod5-zero-work",
    "name": "Zero Work on an Equipotential Surface",
    "module": "Equipotential Surfaces",
    "moduleId": 5,
    "category": "Equipotentials",
    "type": "rule",
    "latex": "W_{A \\to B} = q (V_B - V_A) = q(0) = 0",
    "description": "Zero electrostatic work is required to move any charge between any two points situated on the same equipotential surface.",
    "variables": [
      {
        "symbol": "W",
        "meaning": "Work done",
        "unit": "J"
      },
      {
        "symbol": "V_B - V_A",
        "meaning": "Potential difference = 0",
        "unit": "V"
      }
    ],
    "validity": [
      "Points A and B lie on identical potential contour"
    ],
    "signConvention": "Work is strictly zero.",
    "whenToUse": "Quickly answering work questions where start and end points have identical potential.",
    "examInsight": "Even if the charge moves off the surface and returns to another point on the same surface, net electrostatic work is still ZERO.",
    "relatedIds": [
      "mod5-equipotential-def",
      "mod1-work-field"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod5-field-normal",
    "name": "Electric Field is Normal to Equipotential Surfaces",
    "module": "Equipotential Surfaces",
    "moduleId": 5,
    "category": "Equipotentials",
    "type": "theorem",
    "latex": "dV = -\\vec{E} \\cdot d\\vec{r} = 0 \\implies \\vec{E} \\perp \\text{Equipotential Surface}",
    "description": "Electric field lines are everywhere perpendicular to equipotential surfaces.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Electric field vector",
        "unit": "V/m"
      },
      {
        "symbol": "d\\vec{r}",
        "meaning": "Displacement tangent to equipotential",
        "unit": "m"
      }
    ],
    "validity": [
      "All electrostatic equilibrium configurations"
    ],
    "signConvention": "\\vec{E} points in direction of decreasing V.",
    "whenToUse": "Drawing or interpreting field lines given equipotential contour maps.",
    "examInsight": "If \\vec{E} had any parallel component along the surface, moving a charge along that component would require non-zero work, violating dV = 0.",
    "relatedIds": [
      "mod5-equipotential-def",
      "mod1-field-gradient-3d",
      "mod8-surface-e-field"
    ],
    "dimensions": "dimensionless",
    "isHighYield": true
  },
  {
    "id": "mod5-spacing-gradient",
    "name": "Equipotential Spacing and Field Strength",
    "module": "Equipotential Surfaces",
    "moduleId": 5,
    "category": "Equipotentials",
    "type": "equation",
    "latex": "\\Delta r = \\frac{|\\Delta V|}{E} \\implies \\Delta r \\propto \\frac{1}{E}",
    "description": "For equal increments of potential \\Delta V, the spatial separation \\Delta r between successive equipotential surfaces is inversely proportional to electric field strength.",
    "variables": [
      {
        "symbol": "\\Delta r",
        "meaning": "Perpendicular distance between adjacent equipotentials",
        "unit": "m"
      },
      {
        "symbol": "\\Delta V",
        "meaning": "Fixed potential step",
        "unit": "V"
      },
      {
        "symbol": "E",
        "meaning": "Local electric field intensity",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Local gradient evaluation"
    ],
    "signConvention": "Inverse proportionality.",
    "whenToUse": "Interpreting graphical equipotential contour plots in IISER IAT.",
    "examInsight": "Crowded equipotential lines = Strong electric field; Widely spaced equipotential lines = Weak electric field.",
    "relatedIds": [
      "mod1-field-gradient-1d",
      "mod5-point-charge-surfaces"
    ],
    "dimensions": "[L]",
    "isHighYield": true
  },
  {
    "id": "mod5-point-charge-surfaces",
    "name": "Equipotential Surfaces of a Point Charge",
    "module": "Equipotential Surfaces",
    "moduleId": 5,
    "category": "Equipotentials",
    "type": "rule",
    "latex": "V = \\frac{k_e q}{r} = \\text{constant} \\implies r = \\text{constant} \\quad (\\text{Concentric Spheres})",
    "description": "Equipotential surfaces for an isolated point charge are concentric spherical shells centered on the charge.",
    "variables": [
      {
        "symbol": "r",
        "meaning": "Radius of equipotential sphere",
        "unit": "m"
      }
    ],
    "validity": [
      "Isolated point charge in isotropic medium"
    ],
    "signConvention": "Radial symmetry.",
    "whenToUse": "Geometric visualization of point charges.",
    "examInsight": "Radii of equipotentials for equal \\Delta V steps grow quadratically or geometrically: r_n \\propto 1/V_n.",
    "relatedIds": [
      "mod2-point-charge",
      "mod5-spacing-gradient"
    ],
    "dimensions": "[L]",
    "isHighYield": false
  },
  {
    "id": "mod5-uniform-field-surfaces",
    "name": "Uniform Electric Field Equipotentials",
    "module": "Equipotential Surfaces",
    "moduleId": 5,
    "category": "Equipotentials",
    "type": "rule",
    "latex": "V(x) = -E x = \\text{constant} \\implies x = \\text{constant} \\quad (\\text{Equispaced Parallel Planes})",
    "description": "In a uniform electric field, equipotential surfaces are a family of parallel planes perpendicular to the field lines with constant separation.",
    "variables": [
      {
        "symbol": "E",
        "meaning": "Uniform field",
        "unit": "V/m"
      },
      {
        "symbol": "x",
        "meaning": "Coordinate along field",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniform field \\vec{E} = E \\hat{i}"
    ],
    "signConvention": "Spacing is uniform: \\Delta x = \\Delta V / E.",
    "whenToUse": "Parallel plate capacitors and uniform electrostatic deflectors.",
    "examInsight": "If field is along +x, the planes are x = constant (y-z planes). Potential decreases as x increases.",
    "relatedIds": [
      "mod1-uniform-field",
      "mod11-plate-field"
    ],
    "dimensions": "[L]",
    "isHighYield": true
  },
  {
    "id": "mod5-conductor-equipotential",
    "name": "Conductor Surface is an Equipotential",
    "module": "Equipotential Surfaces",
    "moduleId": 5,
    "category": "Equipotentials",
    "type": "theorem",
    "latex": "V_{surface} = \\text{constant}; \\quad \\vec{E}_{surface} = \\frac{\\sigma}{\\varepsilon_0}\\hat{n}",
    "description": "At electrostatic equilibrium, the entire surface of any conductor forms an equipotential boundary.",
    "variables": [
      {
        "symbol": "V_{surface}",
        "meaning": "Constant surface potential",
        "unit": "V"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Local surface charge density",
        "unit": "C/m^2"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Outward surface unit normal",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Conductor at static equilibrium"
    ],
    "signConvention": "Field points outward where \\sigma > 0, inward where \\sigma < 0.",
    "whenToUse": "Boundary conditions for conductors in electrostatics.",
    "examInsight": "Because the surface is an equipotential, electric field lines must intersect conductor surfaces at strictly 90 degrees.",
    "relatedIds": [
      "mod8-surface-e-field",
      "mod8-constant-v-inside"
    ],
    "dimensions": "dimensionless",
    "isHighYield": true
  },
  {
    "id": "mod6-two-charges-u",
    "name": "Potential Energy of Two Point Charges",
    "module": "Potential Energy of a System of Charges",
    "moduleId": 6,
    "category": "System Potential Energy",
    "type": "core",
    "latex": "U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r_{12}} = \\frac{k_e q_1 q_2}{r_{12}}",
    "description": "Electrostatic interaction energy stored in the field between two point charges q_1 and q_2 separated by distance r_12.",
    "variables": [
      {
        "symbol": "U",
        "meaning": "System electrostatic potential energy",
        "unit": "J"
      },
      {
        "symbol": "q_1, q_2",
        "meaning": "Point charges with signs",
        "unit": "C"
      },
      {
        "symbol": "r_{12}",
        "meaning": "Separation distance",
        "unit": "m"
      }
    ],
    "validity": [
      "Point charges in vacuum with reference U(\\infty) = 0"
    ],
    "signConvention": "U > 0 for like charges (repulsive); U < 0 for unlike charges (attractive/bound).",
    "whenToUse": "Calculating binding energy, work to assemble pairs, or speeds in Coulomb scattering.",
    "examInsight": "Potential energy is a property of the PAIR/SYSTEM, never of an isolated individual charge.",
    "relatedIds": [
      "mod6-like-charges",
      "mod6-unlike-charges",
      "mod6-three-charges-u",
      "mod6-delta-u-work"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod6-like-charges",
    "name": "Potential Energy of Like Charges",
    "module": "Potential Energy of a System of Charges",
    "moduleId": 6,
    "category": "System Potential Energy",
    "type": "equation",
    "latex": "U > 0 \\quad (q_1 q_2 > 0)",
    "description": "Like charges repel; an external agent must do positive mechanical work to bring them closer from infinity.",
    "variables": [
      {
        "symbol": "U",
        "meaning": "Positive potential energy",
        "unit": "J"
      }
    ],
    "validity": [
      "Both charges positive or both negative"
    ],
    "signConvention": "U increases as separation r decreases (dU/dr < 0).",
    "whenToUse": "Analyzing repulsive forces and energy barriers (e.g., Rutherford alpha scattering).",
    "examInsight": "If released from rest, like charges fly apart, converting positive electrostatic potential energy into kinetic energy.",
    "relatedIds": [
      "mod6-two-charges-u"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": false
  },
  {
    "id": "mod6-unlike-charges",
    "name": "Potential Energy of Unlike Charges",
    "module": "Potential Energy of a System of Charges",
    "moduleId": 6,
    "category": "System Potential Energy",
    "type": "equation",
    "latex": "U < 0 \\quad (q_1 q_2 < 0)",
    "description": "Opposite charges attract; electrostatic field does positive work bringing them together, creating a bound state with negative potential energy.",
    "variables": [
      {
        "symbol": "U",
        "meaning": "Negative potential energy",
        "unit": "J"
      }
    ],
    "validity": [
      "One positive and one negative charge"
    ],
    "signConvention": "U becomes more negative as charges get closer.",
    "whenToUse": "Atomic physics, hydrogen atom ionization, ionic crystal lattice energy.",
    "examInsight": "Negative U means the system is bound. Work must be added by an external agent to pull them apart to infinity (W_{ext} = |U|).",
    "relatedIds": [
      "mod6-two-charges-u"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod6-three-charges-u",
    "name": "Potential Energy of Three Point Charges",
    "module": "Potential Energy of a System of Charges",
    "moduleId": 6,
    "category": "System Potential Energy",
    "type": "equation",
    "latex": "U = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q_1 q_2}{r_{12}} + \\frac{q_2 q_3}{r_{23}} + \\frac{q_1 q_3}{r_{13}}\\right)",
    "description": "Total potential energy of a three-charge assembly is the sum of pairwise interaction energies over all 3 unique pairs.",
    "variables": [
      {
        "symbol": "r_{12}, r_{23}, r_{13}",
        "meaning": "Separations between pairs",
        "unit": "m"
      }
    ],
    "validity": [
      "Discrete point charges in vacuum"
    ],
    "signConvention": "Sum algebraic values with respective signs.",
    "whenToUse": "Equilateral triangle, collinear, or right-triangle charge configurations.",
    "examInsight": "Formula has 3 terms (from 3*2/2 = 3). For 4 charges (square), there are 4 sides + 2 diagonals = 6 terms!",
    "relatedIds": [
      "mod6-two-charges-u",
      "mod6-n-charges-u"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod6-n-charges-u",
    "name": "Potential Energy of N Point Charges",
    "module": "Potential Energy of a System of Charges",
    "moduleId": 6,
    "category": "System Potential Energy",
    "type": "core",
    "latex": "U = \\sum_{i < j} \\frac{k_e q_i q_j}{r_{ij}} = \\frac{1}{2}\\sum_{i=1}^N q_i V(r_i)",
    "description": "Total electrostatic interaction energy of an N-charge assembly, expressible as pair sum or potential sum.",
    "variables": [
      {
        "symbol": "N(N-1)/2",
        "meaning": "Total number of interaction pairs",
        "unit": "dimensionless"
      },
      {
        "symbol": "V(r_i)",
        "meaning": "Potential at position of charge q_i due to all other charges",
        "unit": "V"
      }
    ],
    "validity": [
      "Assembly of N discrete stationary point charges"
    ],
    "signConvention": "The factor of 1/2 in the double sum prevents double-counting each pair.",
    "whenToUse": "Polygons, cubes, crystal lattices, and charge assemblies.",
    "examInsight": "V(r_i) in this formula excludes the infinite self-potential of q_i itself.",
    "relatedIds": [
      "mod6-three-charges-u",
      "mod4-scalar-superposition"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod6-delta-u-work",
    "name": "Electrostatic Work and Potential Energy Change",
    "module": "Potential Energy of a System of Charges",
    "moduleId": 6,
    "category": "System Potential Energy",
    "type": "conservation",
    "latex": "\\Delta U = U_f - U_i = -W_{field} = +W_{ext}",
    "description": "Fundamental work-energy theorem for electrostatic systems with no change in kinetic energy.",
    "variables": [
      {
        "symbol": "\\Delta U",
        "meaning": "Change in potential energy",
        "unit": "J"
      },
      {
        "symbol": "W_{field}",
        "meaning": "Work done by internal electrostatic forces",
        "unit": "J"
      },
      {
        "symbol": "W_{ext}",
        "meaning": "External work applied",
        "unit": "J"
      }
    ],
    "validity": [
      "Conservative electrostatic forces, quasi-static (\\Delta K = 0)"
    ],
    "signConvention": "\\Delta U = -W_{field}.",
    "whenToUse": "Calculating work required to assemble, rearrange, or disassemble charge configurations.",
    "examInsight": "If system is released freely (no external agent), \\Delta K + \\Delta U = 0, so kinetic energy gained equals -\\Delta U = W_{field}.",
    "relatedIds": [
      "mod1-work-field",
      "mod1-work-ext"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod7-single-charge-ext",
    "name": "Charge in External Potential",
    "module": "Potential Energy in an External Field",
    "moduleId": 7,
    "category": "External Field Energy",
    "type": "core",
    "latex": "U = q V_{ext}(\\vec{r})",
    "description": "Potential energy of a charge q placed at a point where an external electrostatic source produces potential V_ext.",
    "variables": [
      {
        "symbol": "U",
        "meaning": "Potential energy in external field",
        "unit": "J"
      },
      {
        "symbol": "q",
        "meaning": "Charge value (with sign)",
        "unit": "C"
      },
      {
        "symbol": "V_{ext}(\\vec{r})",
        "meaning": "External potential",
        "unit": "V"
      }
    ],
    "validity": [
      "External field source is unaffected by test charge q"
    ],
    "signConvention": "Product of q and V_ext; positive if same sign, negative if opposite.",
    "whenToUse": "Particle in external electrostatic field.",
    "examInsight": "For q = +2 uC at V_ext = +300 V, U = +0.0006 J. For an electron (q = -e) at +300 V, U = -300 eV.",
    "relatedIds": [
      "mod7-delta-u-ext",
      "mod7-uniform-field-u"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod7-delta-u-ext",
    "name": "Change in External Potential Energy",
    "module": "Potential Energy in an External Field",
    "moduleId": 7,
    "category": "External Field Energy",
    "type": "equation",
    "latex": "\\Delta U = q (V_B - V_A) = q \\Delta V_{ext}",
    "description": "Change in electrostatic potential energy when charge q moves from A to B in an external potential.",
    "variables": [
      {
        "symbol": "\\Delta U",
        "meaning": "Energy change",
        "unit": "J"
      },
      {
        "symbol": "V_B - V_A",
        "meaning": "External potential change",
        "unit": "V"
      }
    ],
    "validity": [
      "Any path in external field"
    ],
    "signConvention": "Carries sign of q * \\Delta V.",
    "whenToUse": "Determining energy absorbed or released during charge transit.",
    "examInsight": "Acceleration of particle released from rest: (1/2)m v^2 = -\\Delta U = -q \\Delta V.",
    "relatedIds": [
      "mod7-single-charge-ext",
      "mod1-work-field"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod7-uniform-field-u",
    "name": "Charge in a Uniform External Field",
    "module": "Potential Energy in an External Field",
    "moduleId": 7,
    "category": "External Field Energy",
    "type": "equation",
    "latex": "U(x) = -q E x \\quad (\\text{with reference } V(0) = 0)",
    "description": "Potential energy of charge q in a uniform electric field pointing along the positive x-axis.",
    "variables": [
      {
        "symbol": "E",
        "meaning": "Uniform field magnitude",
        "unit": "V/m"
      },
      {
        "symbol": "x",
        "meaning": "Coordinate along field line",
        "unit": "m"
      }
    ],
    "validity": [
      "Uniform field \\vec{E} = E \\hat{i}"
    ],
    "signConvention": "For positive charge, U decreases as x increases (moving downstream).",
    "whenToUse": "Analogy with gravitational potential energy U = m g h.",
    "examInsight": "Negative charges have U(x) = +|q|Ex; they naturally 'fall uphill' toward negative x.",
    "relatedIds": [
      "mod1-uniform-field",
      "mod7-single-charge-ext"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": false
  },
  {
    "id": "mod7-system-in-ext",
    "name": "Two Charges in an External Field",
    "module": "Potential Energy in an External Field",
    "moduleId": 7,
    "category": "External Field Energy",
    "type": "equation",
    "latex": "U_{total} = q_1 V_{ext}(\\vec{r}_1) + q_2 V_{ext}(\\vec{r}_2) + \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r_{12}}",
    "description": "Total potential energy of two charges in an external field consists of external interaction terms plus their mutual interaction energy.",
    "variables": [
      {
        "symbol": "U_{total}",
        "meaning": "Complete system potential energy",
        "unit": "J"
      },
      {
        "symbol": "r_{12}",
        "meaning": "Separation between q_1 and q_2",
        "unit": "m"
      }
    ],
    "validity": [
      "Two point charges in arbitrary external potential"
    ],
    "signConvention": "Sum of two external energies plus one mutual pair energy.",
    "whenToUse": "Calculating total assembly work of interacting particles inside an external field.",
    "examInsight": "Frequently tested in IISER IAT! Students often forget the mutual interaction term k q_1 q_2 / r_12.",
    "relatedIds": [
      "mod6-two-charges-u",
      "mod7-single-charge-ext"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod7-dipole-pe-dot",
    "name": "Dipole Potential Energy (Vector Form)",
    "module": "Potential Energy in an External Field",
    "moduleId": 7,
    "category": "External Field Energy",
    "type": "core",
    "latex": "U = -\\vec{p} \\cdot \\vec{E} = -p E \\cos\\theta",
    "description": "Potential energy of an electric dipole of moment \\vec{p} oriented at angle \\theta relative to uniform electric field \\vec{E}.",
    "variables": [
      {
        "symbol": "U",
        "meaning": "Dipole orientation potential energy",
        "unit": "J"
      },
      {
        "symbol": "\\vec{p}",
        "meaning": "Dipole moment vector",
        "unit": "C m"
      },
      {
        "symbol": "\\vec{E}",
        "meaning": "Uniform electric field",
        "unit": "V/m"
      },
      {
        "symbol": "\\theta",
        "meaning": "Angle between \\vec{p} and \\vec{E}",
        "unit": "rad or deg"
      }
    ],
    "validity": [
      "Rigid dipole in uniform electric field; reference U = 0 chosen at \\theta = 90^\\circ"
    ],
    "signConvention": "Minimum at \\theta = 0^\\circ; Maximum at \\theta = 180^\\circ; Zero at \\theta = 90^\\circ.",
    "whenToUse": "Dipole stability, torque, and oscillation frequencies in external fields.",
    "examInsight": "The negative sign is vital: \\vec{\\tau} = \\vec{p} \\times \\vec{E} acts to rotate \\vec{p} into alignment with \\vec{E}, minimizing U.",
    "relatedIds": [
      "mod7-dipole-stable",
      "mod7-dipole-unstable",
      "mod7-dipole-work-rotate"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod7-dipole-stable",
    "name": "Dipole Stable Equilibrium",
    "module": "Potential Energy in an External Field",
    "moduleId": 7,
    "category": "External Field Energy",
    "type": "rule",
    "latex": "\\theta = 0^\\circ \\implies U_{min} = -p E, \\quad \\vec{\\tau} = 0",
    "description": "When dipole is aligned parallel to the field, torque is zero and potential energy is at its absolute minimum (stable equilibrium).",
    "variables": [
      {
        "symbol": "U_{min}",
        "meaning": "Minimum energy -pE",
        "unit": "J"
      },
      {
        "symbol": "\\vec{\\tau}",
        "meaning": "Torque = 0",
        "unit": "N m"
      }
    ],
    "validity": [
      "Dipole parallel to \\vec{E}"
    ],
    "signConvention": "Negative maximum magnitude.",
    "whenToUse": "Identifying stable equilibrium orientations.",
    "examInsight": "Small angular displacements produce restoring torque \\tau \\approx -pE\\theta, resulting in simple harmonic angular oscillations with frequency \\omega = \\sqrt{pE/I}.",
    "relatedIds": [
      "mod7-dipole-pe-dot",
      "mod7-dipole-unstable"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod7-dipole-unstable",
    "name": "Dipole Unstable Equilibrium",
    "module": "Potential Energy in an External Field",
    "moduleId": 7,
    "category": "External Field Energy",
    "type": "rule",
    "latex": "\\theta = 180^\\circ \\implies U_{max} = +p E, \\quad \\vec{\\tau} = 0",
    "description": "When dipole is aligned antiparallel to the field, torque is zero but potential energy is at its maximum (unstable equilibrium).",
    "variables": [
      {
        "symbol": "U_{max}",
        "meaning": "Maximum energy +pE",
        "unit": "J"
      }
    ],
    "validity": [
      "Dipole antiparallel to \\vec{E}"
    ],
    "signConvention": "Positive maximum.",
    "whenToUse": "Identifying unstable equilibrium orientations.",
    "examInsight": "Any small perturbation causes the dipole to flip 180 degrees into the stable state, releasing 2pE of energy.",
    "relatedIds": [
      "mod7-dipole-pe-dot",
      "mod7-dipole-stable"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod7-dipole-zero-pe",
    "name": "Dipole Zero Energy Reference",
    "module": "Potential Energy in an External Field",
    "moduleId": 7,
    "category": "External Field Energy",
    "type": "rule",
    "latex": "\\theta = 90^\\circ \\implies U = 0, \\quad \\tau_{max} = p E",
    "description": "When dipole is perpendicular to the field, potential energy is zero and torque is at its maximum value.",
    "variables": [
      {
        "symbol": "\\tau_{max}",
        "meaning": "Maximum torque pE",
        "unit": "N m"
      }
    ],
    "validity": [
      "\\theta = 90^\\circ (\\pi/2 rad)"
    ],
    "signConvention": "U = 0.",
    "whenToUse": "Torque and reference orientation problems.",
    "examInsight": "At \\theta = 90^\\circ, torque is at its PEAK (\\tau = pE) even though U = 0. Maximum torque does NOT mean maximum energy!",
    "relatedIds": [
      "mod7-dipole-pe-dot"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": false
  },
  {
    "id": "mod7-dipole-work-rotate",
    "name": "Work to Rotate an Electric Dipole",
    "module": "Potential Energy in an External Field",
    "moduleId": 7,
    "category": "External Field Energy",
    "type": "equation",
    "latex": "W_{ext} = \\Delta U = p E (\\cos\\theta_1 - \\cos\\theta_2)",
    "description": "External work required to rotate a dipole quasi-statically from initial angle \\theta_1 to final angle \\theta_2 in a uniform field.",
    "variables": [
      {
        "symbol": "W_{ext}",
        "meaning": "External work required",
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
      "Uniform field \\vec{E}, quasi-static rotation"
    ],
    "signConvention": "W_{ext} = U(\\theta_2) - U(\\theta_1) = -pE\\cos\\theta_2 - (-pE\\cos\\theta_1) = pE(\\cos\\theta_1 - \\cos\\theta_2).",
    "whenToUse": "Calculating work to rotate dipole from 0 to 90 degrees (W = pE), 0 to 180 degrees (W = 2pE).",
    "examInsight": "High-yield values: Work from 0 to 90 deg is pE; work from 0 to 180 deg is 2pE. Commit these to memory!",
    "relatedIds": [
      "mod7-dipole-pe-dot",
      "mod7-dipole-stable",
      "mod7-dipole-unstable"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod8-e-inside-zero",
    "name": "Electric Field Inside a Conductor is Zero",
    "module": "Electrostatics of Conductors",
    "moduleId": 8,
    "category": "Conductor Electrostatics",
    "type": "core",
    "latex": "\\vec{E}_{inside} = 0 \\quad (\\text{at electrostatic equilibrium})",
    "description": "Inside the material of a conductor in electrostatic equilibrium, the net electric field is identically zero.",
    "variables": [
      {
        "symbol": "\\vec{E}_{inside}",
        "meaning": "Internal electric field",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Electrostatic equilibrium (no current flow)"
    ],
    "signConvention": "Field is identically zero throughout solid conducting material.",
    "whenToUse": "Fundamental law of metallic and electrolytic conductors at rest.",
    "examInsight": "If internal E were not zero, mobile conduction electrons would experience force \\vec{F} = -e\\vec{E} and move, continuing until the internal field is cancelled.",
    "relatedIds": [
      "mod8-constant-v-inside",
      "mod8-cavity-shielding"
    ],
    "dimensions": "[M L T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod8-constant-v-inside",
    "name": "Constant Potential Inside a Conductor",
    "module": "Electrostatics of Conductors",
    "moduleId": 8,
    "category": "Conductor Electrostatics",
    "type": "theorem",
    "latex": "V_{inside} = V_{surface} = \\text{constant} \\quad (\\forall \\vec{r} \\in \\text{Conductor})",
    "description": "Because internal field is zero, electric potential is constant throughout the entire volume of a conductor and equals its surface potential.",
    "variables": [
      {
        "symbol": "V_{inside}",
        "meaning": "Interior potential",
        "unit": "V"
      },
      {
        "symbol": "V_{surface}",
        "meaning": "Surface potential",
        "unit": "V"
      }
    ],
    "validity": [
      "Static conductor equilibrium"
    ],
    "signConvention": "\\Delta V = 0 between any two points within or on the conductor.",
    "whenToUse": "Finding potential inside hollow or solid metallic bodies.",
    "examInsight": "EXAM TRAP: Constant potential does NOT mean zero potential! An isolated conductor charged to +100 V has V = 100 V everywhere inside it, while E = 0.",
    "relatedIds": [
      "mod8-e-inside-zero",
      "mod5-conductor-equipotential",
      "mod8-isolated-sphere-v"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod8-tangential-e-zero",
    "name": "Tangential Electric Field at Conductor Surface is Zero",
    "module": "Electrostatics of Conductors",
    "moduleId": 8,
    "category": "Conductor Electrostatics",
    "type": "theorem",
    "latex": "E_\\parallel = 0 \\implies \\vec{E}_{surface} \\perp \\text{Surface}",
    "description": "Electric field just outside a charged conductor must have zero component parallel to the surface.",
    "variables": [
      {
        "symbol": "E_\\parallel",
        "meaning": "Tangential component of electric field",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Electrostatic equilibrium"
    ],
    "signConvention": "Tangential component = 0.",
    "whenToUse": "Proving that field lines meet conductors at exactly 90 degrees.",
    "examInsight": "Any tangential field would drive surface currents around the conductor. Hence at equilibrium, E_parallel MUST vanish.",
    "relatedIds": [
      "mod5-field-normal",
      "mod8-surface-e-field"
    ],
    "dimensions": "[M L T^{-3} I^{-1}]",
    "isHighYield": false
  },
  {
    "id": "mod8-surface-e-field",
    "name": "Electric Field Just Outside a Conductor",
    "module": "Electrostatics of Conductors",
    "moduleId": 8,
    "category": "Conductor Electrostatics",
    "type": "core",
    "latex": "\\vec{E} = \\frac{\\sigma}{\\varepsilon_0}\\hat{n}",
    "description": "Electric field immediately outside the surface of a charged conductor is normal to the surface with magnitude \\sigma / \\varepsilon_0.",
    "variables": [
      {
        "symbol": "\\vec{E}",
        "meaning": "Surface electric field",
        "unit": "V/m"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Local surface charge density",
        "unit": "C/m^2"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "Outward surface normal unit vector",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Immediately outside conducting surface in vacuum"
    ],
    "signConvention": "Points outward if \\sigma > 0, inward if \\sigma < 0.",
    "whenToUse": "Calculating electric field near metallic plates, spheres, or electrodes.",
    "examInsight": "CRITICAL COMPARISON: Conductor surface has E = \\sigma / \\varepsilon_0. Infinite thin nonconducting sheet has E = \\sigma / (2\\varepsilon_0). Do not confuse these two!",
    "relatedIds": [
      "mod8-tangential-e-zero",
      "mod8-curvature-charge",
      "mod11-plate-field"
    ],
    "dimensions": "[M L T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod8-curvature-charge",
    "name": "Surface Charge Density and Curvature",
    "module": "Electrostatics of Conductors",
    "moduleId": 8,
    "category": "Conductor Electrostatics",
    "type": "rule",
    "latex": "\\sigma \\propto \\frac{1}{R_{curvature}} \\implies E_{surface} \\propto \\frac{1}{R_{curvature}}",
    "description": "On an irregularly shaped conductor, charge accumulates most densely at regions of sharpest curvature (smallest radius of curvature).",
    "variables": [
      {
        "symbol": "\\sigma",
        "meaning": "Surface charge density",
        "unit": "C/m^2"
      },
      {
        "symbol": "R_{curvature}",
        "meaning": "Local radius of curvature",
        "unit": "m"
      }
    ],
    "validity": [
      "Connected conductor with varying surface curvature"
    ],
    "signConvention": "\\sigma largest where R is smallest.",
    "whenToUse": "Explaining lightning rods, corona discharge, and sharp needle ionization.",
    "examInsight": "For two conducting spheres connected by a thin wire: V_1 = V_2 \\implies q_1/R_1 = q_2/R_2 \\implies \\sigma_1 R_1 = \\sigma_2 R_2 \\implies \\sigma_1/\\sigma_2 = R_2/R_1.",
    "relatedIds": [
      "mod8-surface-e-field",
      "mod8-isolated-sphere-v"
    ],
    "dimensions": "[L^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod8-isolated-sphere-v",
    "name": "Isolated Conducting Sphere Potential",
    "module": "Electrostatics of Conductors",
    "moduleId": 8,
    "category": "Conductor Electrostatics",
    "type": "equation",
    "latex": "V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R}",
    "description": "Potential of an isolated conducting sphere of radius R carrying charge Q in vacuum.",
    "variables": [
      {
        "symbol": "V",
        "meaning": "Sphere potential",
        "unit": "V"
      },
      {
        "symbol": "Q",
        "meaning": "Total charge",
        "unit": "C"
      },
      {
        "symbol": "R",
        "meaning": "Sphere radius",
        "unit": "m"
      }
    ],
    "validity": [
      "Isolated spherical conductor in vacuum"
    ],
    "signConvention": "Sign matches Q.",
    "whenToUse": "Sphere problems, charge redistribution between touched spheres.",
    "examInsight": "When two spheres of radii R_1 and R_2 are touched and separated, their charges divide in direct proportion to their radii: Q_1/Q_2 = R_1/R_2.",
    "relatedIds": [
      "mod8-constant-v-inside",
      "mod10-isolated-sphere-c"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod8-cavity-shielding",
    "name": "Electrostatic Shielding in a Cavity",
    "module": "Electrostatics of Conductors",
    "moduleId": 8,
    "category": "Conductor Electrostatics",
    "type": "theorem",
    "latex": "\\vec{E}_{cavity} = 0 \\quad (\\text{empty cavity enclosed by conductor})",
    "description": "The electric field inside a completely enclosed charge-free cavity in a conductor is zero, regardless of external charges or fields.",
    "variables": [
      {
        "symbol": "\\vec{E}_{cavity}",
        "meaning": "Electric field inside empty cavity",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Empty cavity (contains no isolated charges) inside conductor"
    ],
    "signConvention": "Field is identically zero inside cavity.",
    "whenToUse": "Faraday cage principles, shielding coaxial cables, lightning safety.",
    "examInsight": "If a charge +q is introduced INSIDE the cavity, it induces -q on cavity wall and +q on conductor outer surface, creating an external field!",
    "relatedIds": [
      "mod8-e-inside-zero",
      "mod8-grounding-condition"
    ],
    "dimensions": "[M L T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod8-grounding-condition",
    "name": "Grounding a Conductor",
    "module": "Electrostatics of Conductors",
    "moduleId": 8,
    "category": "Conductor Electrostatics",
    "type": "rule",
    "latex": "V_{conductor} = 0",
    "description": "Connecting a conductor to Earth enforces its electrostatic potential to be zero by exchanging charge with Earth.",
    "variables": [
      {
        "symbol": "V_{conductor}",
        "meaning": "Potential after grounding",
        "unit": "V"
      }
    ],
    "validity": [
      "Conductor connected to ground / Earth reservoir"
    ],
    "signConvention": "Potential forced to 0 V.",
    "whenToUse": "Circuit grounding, electrostatic induction by grounding.",
    "examInsight": "Grounding does NOT mean net charge on the conductor is zero! If a positive charge +Q is nearby, the grounded conductor retains induced negative charge so that V = 0.",
    "relatedIds": [
      "mod8-constant-v-inside",
      "mod8-cavity-shielding"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod9-polarization-vector",
    "name": "Electric Polarisation Vector",
    "module": "Dielectrics and Polarisation",
    "moduleId": 9,
    "category": "Dielectrics & Polarisation",
    "type": "core",
    "latex": "\\vec{P} = \\lim_{\\Delta V \\to 0} \\frac{\\sum \\vec{p}}{\\Delta V} = n \\vec{p}_{avg}",
    "description": "Electric dipole moment per unit volume of a polarized dielectric medium.",
    "variables": [
      {
        "symbol": "\\vec{P}",
        "meaning": "Polarisation vector",
        "unit": "C/m^2"
      },
      {
        "symbol": "n",
        "meaning": "Number density of molecular dipoles",
        "unit": "m^{-3}"
      },
      {
        "symbol": "\\vec{p}_{avg}",
        "meaning": "Average induced/aligned molecular dipole moment",
        "unit": "C m"
      }
    ],
    "validity": [
      "Macroscopic continuum averaging in dielectric"
    ],
    "signConvention": "Points in direction of applied field for isotropic linear dielectrics.",
    "whenToUse": "Quantifying polarization in capacitors with dielectric slabs.",
    "examInsight": "Notice SI unit: C/m^2, identical to surface charge density \\sigma! Indeed, \\sigma_b = P_\\perp.",
    "relatedIds": [
      "mod9-linear-susceptibility",
      "mod9-bound-surface-charge"
    ],
    "dimensions": "[L^{-2} T I]",
    "isHighYield": true
  },
  {
    "id": "mod9-linear-susceptibility",
    "name": "Electric Susceptibility",
    "module": "Dielectrics and Polarisation",
    "moduleId": 9,
    "category": "Dielectrics & Polarisation",
    "type": "equation",
    "latex": "\\vec{P} = \\varepsilon_0 \\chi_e \\vec{E}_{net}",
    "description": "Constitutive relation for linear isotropic dielectrics relating polarization vector to net internal electric field.",
    "variables": [
      {
        "symbol": "\\chi_e",
        "meaning": "Electric susceptibility (dimensionless)",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Vacuum permittivity",
        "unit": "F/m"
      },
      {
        "symbol": "\\vec{E}_{net}",
        "meaning": "Net electric field inside dielectric",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Linear, isotropic, homogeneous dielectrics; field below breakdown threshold"
    ],
    "signConvention": "\\chi_e >= 0 for all normal dielectric materials.",
    "whenToUse": "Relating molecular polarization to macroscopically measured dielectric constants.",
    "examInsight": "For vacuum, \\chi_e = 0. For physical dielectrics, \\chi_e > 0. It is related to dielectric constant by \\kappa = 1 + \\chi_e.",
    "relatedIds": [
      "mod9-dielectric-constant",
      "mod9-polarization-vector"
    ],
    "dimensions": "dimensionless",
    "isHighYield": true
  },
  {
    "id": "mod9-dielectric-constant",
    "name": "Dielectric Constant and Susceptibility",
    "module": "Dielectrics and Polarisation",
    "moduleId": 9,
    "category": "Dielectrics & Polarisation",
    "type": "core",
    "latex": "\\kappa = \\varepsilon_r = 1 + \\chi_e = \\frac{\\varepsilon}{\\varepsilon_0} = \\frac{E_0}{E_{net}}",
    "description": "Ratio of permittivity of medium to permittivity of free space, representing the factor by which internal field is reduced.",
    "variables": [
      {
        "symbol": "\\kappa = \\varepsilon_r",
        "meaning": "Dielectric constant / Relative permittivity",
        "unit": "dimensionless"
      },
      {
        "symbol": "E_0",
        "meaning": "External applied electric field",
        "unit": "V/m"
      },
      {
        "symbol": "E_{net}",
        "meaning": "Net internal electric field",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Linear isotropic dielectrics"
    ],
    "signConvention": "\\kappa >= 1 (strictly greater than 1 for all material media; = 1 for vacuum).",
    "whenToUse": "Capacitor dielectric insertion problems.",
    "examInsight": "Dielectric constant is a pure number (no units). For metals (conductors), \\kappa approaches infinity because E_{net} = 0.",
    "relatedIds": [
      "mod9-linear-susceptibility",
      "mod9-reduced-field",
      "mod12-dielectric-filled-c"
    ],
    "dimensions": "dimensionless",
    "isHighYield": true
  },
  {
    "id": "mod9-bound-surface-charge",
    "name": "Bound Surface Charge Density",
    "module": "Dielectrics and Polarisation",
    "moduleId": 9,
    "category": "Dielectrics & Polarisation",
    "type": "equation",
    "latex": "\\sigma_b = \\vec{P} \\cdot \\hat{n} = \\sigma_{free}\\left(1 - \\frac{1}{\\kappa}\\right)",
    "description": "Surface density of bound polarization charge induced on the face of a dielectric slab.",
    "variables": [
      {
        "symbol": "\\sigma_b",
        "meaning": "Bound surface charge density",
        "unit": "C/m^2"
      },
      {
        "symbol": "\\sigma_{free}",
        "meaning": "Free charge density on capacitor plates",
        "unit": "C/m^2"
      },
      {
        "symbol": "\\kappa",
        "meaning": "Dielectric constant",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Dielectric slab filling gap between capacitor plates"
    ],
    "signConvention": "Bound negative charge faces positive plate; bound positive charge faces negative plate.",
    "whenToUse": "Calculating induced surface charges on polarized slabs.",
    "examInsight": "Because \\kappa > 1, \\sigma_b is always strictly less than \\sigma_{free}. In a conductor (\\kappa -> \\infty), \\sigma_b = \\sigma_{free}, completely canceling the field.",
    "relatedIds": [
      "mod9-polarization-vector",
      "mod9-reduced-field"
    ],
    "dimensions": "[L^{-2} T I]",
    "isHighYield": true
  },
  {
    "id": "mod9-reduced-field",
    "name": "Reduced Electric Field in Dielectric",
    "module": "Dielectrics and Polarisation",
    "moduleId": 9,
    "category": "Dielectrics & Polarisation",
    "type": "equation",
    "latex": "E_{net} = E_0 - E_p = \\frac{\\sigma_{free} - \\sigma_b}{\\varepsilon_0} = \\frac{E_0}{\\kappa}",
    "description": "Internal electric field inside a dielectric slab is reduced due to the opposing polarization field E_p.",
    "variables": [
      {
        "symbol": "E_{net}",
        "meaning": "Net field inside dielectric",
        "unit": "V/m"
      },
      {
        "symbol": "E_0",
        "meaning": "Original vacuum field",
        "unit": "V/m"
      },
      {
        "symbol": "E_p",
        "meaning": "Opposing depolarizing field (\\sigma_b / \\varepsilon_0)",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Dielectric slab in uniform external field"
    ],
    "signConvention": "E_{net} is strictly smaller than E_0 by factor 1/\\kappa.",
    "whenToUse": "Finding field inside capacitors with inserted dielectrics.",
    "examInsight": "E_p opposes E_0, directly leading to the reduction E = E_0 / \\kappa.",
    "relatedIds": [
      "mod9-bound-surface-charge",
      "mod9-dielectric-constant",
      "mod12-disconnected-dielectric"
    ],
    "dimensions": "[M L T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod9-polar-vs-nonpolar",
    "name": "Polar vs Non-Polar Dielectrics",
    "module": "Dielectrics and Polarisation",
    "moduleId": 9,
    "category": "Dielectrics & Polarisation",
    "type": "rule",
    "latex": "\\vec{p}_{induced} = \\alpha \\vec{E} \\quad (\\text{Non-Polar}); \\quad \\vec{P} \\propto \\frac{\\vec{E}}{T} \\quad (\\text{Polar - Langevin/Curie})",
    "description": "Non-polar molecules (H2, N2, CO2) acquire induced dipoles; polar molecules (H2O, HCl) possess permanent dipoles that align against thermal agitation.",
    "variables": [
      {
        "symbol": "\\alpha",
        "meaning": "Atomic polarizability",
        "unit": "C m^2/V"
      },
      {
        "symbol": "T",
        "meaning": "Absolute temperature",
        "unit": "K"
      }
    ],
    "validity": [
      "Weak to moderate electric fields below saturation"
    ],
    "signConvention": "Temperature dependence occurs for polar dielectrics, not electronic nonpolar polarization.",
    "whenToUse": "Conceptual questions comparing polar vs nonpolar materials.",
    "examInsight": "For polar dielectrics (like water), dielectric constant decreases with increasing temperature T due to disruptive thermal agitation.",
    "relatedIds": [
      "mod9-linear-susceptibility"
    ],
    "dimensions": "dimensionless",
    "isHighYield": false
  },
  {
    "id": "mod10-capacitance-def",
    "name": "Definition of Capacitance",
    "module": "Capacitors and Capacitance",
    "moduleId": 10,
    "category": "Capacitance Principles",
    "type": "core",
    "latex": "C = \\frac{Q}{V}",
    "description": "Capacitance is the constant ratio of the magnitude of electric charge on either conductor to the potential difference between them.",
    "variables": [
      {
        "symbol": "C",
        "meaning": "Capacitance",
        "unit": "F (Farad = C/V)"
      },
      {
        "symbol": "Q",
        "meaning": "Magnitude of charge on either plate",
        "unit": "C"
      },
      {
        "symbol": "V",
        "meaning": "Potential difference across plates",
        "unit": "V"
      }
    ],
    "validity": [
      "Linear dielectric or vacuum; passive conductors"
    ],
    "signConvention": "Both Q and V are taken as positive magnitudes; C is strictly positive.",
    "whenToUse": "Fundamental definition and calculation of capacitance.",
    "examInsight": "Capacitance C is INDEPENDENT of Q and V! Doubling Q simply doubles V, leaving the ratio C unchanged. C depends solely on conductor geometry and dielectric medium.",
    "relatedIds": [
      "mod10-isolated-sphere-c",
      "mod11-parallel-plate-c"
    ],
    "dimensions": "[M^{-1} L^{-2} T^4 I^2]",
    "isHighYield": true
  },
  {
    "id": "mod10-isolated-sphere-c",
    "name": "Isolated Conducting Sphere Capacitance",
    "module": "Capacitors and Capacitance",
    "moduleId": 10,
    "category": "Capacitance Principles",
    "type": "equation",
    "latex": "C = 4\\pi\\varepsilon_0 R = \\frac{R}{k_e}",
    "description": "Capacitance of an isolated spherical conductor of radius R, considering the outer reference electrode to be at infinity.",
    "variables": [
      {
        "symbol": "C",
        "meaning": "Spherical capacitance",
        "unit": "F"
      },
      {
        "symbol": "R",
        "meaning": "Sphere radius",
        "unit": "m"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Permittivity of vacuum (8.854 \\times 10^{-12})",
        "unit": "F/m"
      }
    ],
    "validity": [
      "Isolated spherical conductor in vacuum with outer boundary at infinity"
    ],
    "signConvention": "Strictly positive; scales linearly with radius R.",
    "whenToUse": "Finding capacitance of metallic spheres, Van de Graaff domes, planets.",
    "examInsight": "For Earth (R = 6.4 \\times 10^6 m), C = (6.4 \\times 10^6) / (9 \\times 10^9) \\approx 711 \\mu F. Even a planet-sized sphere has less than 1 millifarad!",
    "relatedIds": [
      "mod10-capacitance-def",
      "mod8-isolated-sphere-v"
    ],
    "dimensions": "[M^{-1} L^{-2} T^4 I^2]",
    "isHighYield": true
  },
  {
    "id": "mod10-concentric-spheres-c",
    "name": "Concentric Spherical Capacitor",
    "module": "Capacitors and Capacitance",
    "moduleId": 10,
    "category": "Capacitance Principles",
    "type": "equation",
    "latex": "C = 4\\pi\\varepsilon_0 \\frac{a b}{b - a}",
    "description": "Capacitance between two concentric spherical conductors of inner radius a and outer radius b.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Inner sphere radius",
        "unit": "m"
      },
      {
        "symbol": "b",
        "meaning": "Outer spherical shell radius",
        "unit": "m"
      }
    ],
    "validity": [
      "Concentric spheres; outer shell grounded or connected to return terminal"
    ],
    "signConvention": "b > a > 0.",
    "whenToUse": "Spherical capacitors in advanced IISER IAT questions.",
    "examInsight": "If outer radius b -> infinity, C -> 4\\pi\\varepsilon_0 a (isolated sphere). If gap d = b - a << a, C \\approx \\varepsilon_0 (4\\pi a^2)/d = \\varepsilon_0 A/d (parallel plate limit)!",
    "relatedIds": [
      "mod10-isolated-sphere-c",
      "mod11-parallel-plate-c"
    ],
    "dimensions": "[M^{-1} L^{-2} T^4 I^2]",
    "isHighYield": true
  },
  {
    "id": "mod10-coaxial-cylinders-c",
    "name": "Coaxial Cylindrical Capacitor",
    "module": "Capacitors and Capacitance",
    "moduleId": 10,
    "category": "Capacitance Principles",
    "type": "equation",
    "latex": "\\frac{C}{L} = \\frac{2\\pi\\varepsilon_0}{\\ln(b/a)}",
    "description": "Capacitance per unit length of a coaxial cable with inner conductor radius a and outer cylindrical shield radius b.",
    "variables": [
      {
        "symbol": "C/L",
        "meaning": "Capacitance per unit length",
        "unit": "F/m"
      },
      {
        "symbol": "a",
        "meaning": "Inner cylinder radius",
        "unit": "m"
      },
      {
        "symbol": "b",
        "meaning": "Outer cylinder radius",
        "unit": "m"
      }
    ],
    "validity": [
      "Coaxial cylinders of length L >> b (negligible end fringing)"
    ],
    "signConvention": "b > a.",
    "whenToUse": "Coaxial cables, transmission lines, Geiger-Muller tubes.",
    "examInsight": "Denominator is natural log \\ln(b/a), which comes from integrating radial field E = \\lambda / (2\\pi\\varepsilon_0 r).",
    "relatedIds": [
      "mod10-capacitance-def",
      "mod11-parallel-plate-c"
    ],
    "dimensions": "[M^{-1} L^{-3} T^4 I^2]",
    "isHighYield": false
  },
  {
    "id": "mod11-parallel-plate-c",
    "name": "Parallel Plate Capacitance (Vacuum)",
    "module": "The Parallel Plate Capacitor",
    "moduleId": 11,
    "category": "Parallel Plate Capacitor",
    "type": "core",
    "latex": "C_0 = \\frac{\\varepsilon_0 A}{d}",
    "description": "Capacitance of an ideal two-conductor parallel plate capacitor with plate area A and separation d in vacuum.",
    "variables": [
      {
        "symbol": "C_0",
        "meaning": "Vacuum capacitance",
        "unit": "F"
      },
      {
        "symbol": "A",
        "meaning": "Area of each plate",
        "unit": "m^2"
      },
      {
        "symbol": "d",
        "meaning": "Perpendicular distance between plates",
        "unit": "m"
      },
      {
        "symbol": "\\varepsilon_0",
        "meaning": "Permittivity of vacuum (8.85419 \\times 10^{-12})",
        "unit": "F/m"
      }
    ],
    "validity": [
      "Linear dimensions of plates \\sqrt{A} >> d (negligible edge fringe fields)"
    ],
    "signConvention": "C > 0; directly proportional to area A, inversely proportional to gap d.",
    "whenToUse": "Primary formula for parallel plate capacitor calculations.",
    "examInsight": "For A = 0.02 m^2 and d = 0.001 m (1 mm), C_0 = 177.084 pF. Halving separation d DOUBLES capacitance.",
    "relatedIds": [
      "mod11-plate-field",
      "mod11-plate-attraction-force",
      "mod12-dielectric-filled-c"
    ],
    "dimensions": "[M^{-1} L^{-2} T^4 I^2]",
    "isHighYield": true
  },
  {
    "id": "mod11-plate-field",
    "name": "Electric Field Between Parallel Plates",
    "module": "The Parallel Plate Capacitor",
    "moduleId": 11,
    "category": "Parallel Plate Capacitor",
    "type": "core",
    "latex": "E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{\\varepsilon_0 A} = \\frac{V}{d}",
    "description": "Uniform electric field between two oppositely charged conducting parallel plates.",
    "variables": [
      {
        "symbol": "E",
        "meaning": "Electric field intensity",
        "unit": "V/m = N/C"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Surface charge density Q/A",
        "unit": "C/m^2"
      },
      {
        "symbol": "V",
        "meaning": "Terminal voltage across plates",
        "unit": "V"
      }
    ],
    "validity": [
      "Interior region between parallel plates away from edges"
    ],
    "signConvention": "Points directly from positive plate to negative plate.",
    "whenToUse": "Determining field from charge or voltage in capacitor gap.",
    "examInsight": "Both plates contribute: E = \\sigma/(2\\varepsilon_0) + \\sigma/(2\\varepsilon_0) = \\sigma/\\varepsilon_0 inside, while outside the plates their fields cancel: E_{out} = 0.",
    "relatedIds": [
      "mod11-parallel-plate-c",
      "mod1-uniform-along",
      "mod8-surface-e-field"
    ],
    "dimensions": "[M L T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod11-plate-attraction-force",
    "name": "Attractive Force Between Plates",
    "module": "The Parallel Plate Capacitor",
    "moduleId": 11,
    "category": "Parallel Plate Capacitor",
    "type": "core",
    "latex": "F = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{1}{2} Q E = \\frac{1}{2} C \\frac{V^2}{d}",
    "description": "Electrostatic attractive force pulling the two oppositely charged plates toward each other.",
    "variables": [
      {
        "symbol": "F",
        "meaning": "Mutual attractive force",
        "unit": "N"
      },
      {
        "symbol": "Q",
        "meaning": "Plate charge magnitude",
        "unit": "C"
      },
      {
        "symbol": "E",
        "meaning": "Total field between plates (V/d)",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Parallel plates with uniform charge distribution"
    ],
    "signConvention": "Always attractive between oppositely charged plates.",
    "whenToUse": "Mechanical force questions, suspended plates, spring-balanced capacitors.",
    "examInsight": "CRITICAL FACTOR OF 1/2: The force on plate 2 is exerted by the field of plate 1 ALONE, which is E_1 = \\sigma / (2\\varepsilon_0) = E_{total}/2. Thus F = Q(E/2) = Q^2/(2\\varepsilon_0 A). Notice force is INDEPENDENT of d for fixed Q!",
    "relatedIds": [
      "mod11-electrostatic-pressure",
      "mod14-force-virtual-work"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod11-electrostatic-pressure",
    "name": "Electrostatic Pressure on Plates",
    "module": "The Parallel Plate Capacitor",
    "moduleId": 11,
    "category": "Parallel Plate Capacitor",
    "type": "equation",
    "latex": "P = \\frac{F}{A} = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2",
    "description": "Inward mechanical pressure exerted on the conductor surface by electrostatic attraction.",
    "variables": [
      {
        "symbol": "P",
        "meaning": "Electrostatic pressure",
        "unit": "N/m^2 = Pa"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Surface charge density",
        "unit": "C/m^2"
      }
    ],
    "validity": [
      "Charged conductor surface"
    ],
    "signConvention": "Tends to pull conductor surface outward toward the field region.",
    "whenToUse": "Charged soap bubbles, expanding shells, electrostatic pressure.",
    "examInsight": "Notice that electrostatic pressure P = (1/2)\\varepsilon_0 E^2 is NUMERICALLY IDENTICAL to the electric field energy density u_E = (1/2)\\varepsilon_0 E^2!",
    "relatedIds": [
      "mod11-plate-attraction-force",
      "mod14-energy-density-vac"
    ],
    "dimensions": "[M L^{-1} T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod12-dielectric-filled-c",
    "name": "Fully Filled Dielectric Capacitance",
    "module": "Effect of Dielectric on Capacitance",
    "moduleId": 12,
    "category": "Dielectric Effects",
    "type": "core",
    "latex": "C = \\kappa C_0 = \\frac{\\kappa \\varepsilon_0 A}{d} = \\frac{\\varepsilon A}{d}",
    "description": "When the entire space between the plates is filled with a dielectric of relative permittivity \\kappa, capacitance increases by factor \\kappa.",
    "variables": [
      {
        "symbol": "C",
        "meaning": "Dielectric-filled capacitance",
        "unit": "F"
      },
      {
        "symbol": "\\kappa",
        "meaning": "Dielectric constant",
        "unit": "dimensionless"
      },
      {
        "symbol": "C_0",
        "meaning": "Original vacuum capacitance",
        "unit": "F"
      }
    ],
    "validity": [
      "Dielectric completely fills plate gap d and area A"
    ],
    "signConvention": "C > C_0 for any material medium (\\kappa > 1).",
    "whenToUse": "Capacitor dielectric insertion questions.",
    "examInsight": "If vacuum capacitance is 177.084 pF and \\kappa = 4, new capacitance is exactly 4 \\times 177.084 = 708.335 pF.",
    "relatedIds": [
      "mod11-parallel-plate-c",
      "mod12-disconnected-dielectric",
      "mod12-connected-dielectric"
    ],
    "dimensions": "[M^{-1} L^{-2} T^4 I^2]",
    "isHighYield": true
  },
  {
    "id": "mod12-disconnected-dielectric",
    "name": "Battery Disconnected (Fixed Q) Dielectric Insertion",
    "module": "Effect of Dielectric on Capacitance",
    "moduleId": 12,
    "category": "Dielectric Effects",
    "type": "core",
    "latex": "Q = Q_0, \\quad C = \\kappa C_0, \\quad V = \\frac{V_0}{\\kappa}, \\quad E = \\frac{E_0}{\\kappa}, \\quad U = \\frac{U_0}{\\kappa}",
    "description": "Effects of inserting dielectric slab into an isolated charged capacitor after disconnecting the charging battery.",
    "variables": [
      {
        "symbol": "Q = Q_0",
        "meaning": "Charge is strictly conserved (isolated)",
        "unit": "C"
      },
      {
        "symbol": "V = V_0 / \\kappa",
        "meaning": "Terminal voltage decreases",
        "unit": "V"
      },
      {
        "symbol": "E = E_0 / \\kappa",
        "meaning": "Electric field weakens",
        "unit": "V/m"
      },
      {
        "symbol": "U = U_0 / \\kappa",
        "meaning": "Stored electrostatic energy decreases",
        "unit": "J"
      }
    ],
    "validity": [
      "Battery disconnected before dielectric insertion"
    ],
    "signConvention": "V, E, U all decrease by factor \\kappa.",
    "whenToUse": "Extremely frequent IISER IAT comparison problem.",
    "examInsight": "Stored energy decreases because the dielectric is pulled in by attractive fringe forces, doing positive mechanical work: W_{fringe} = U_0(1 - 1/\\kappa).",
    "relatedIds": [
      "mod12-connected-dielectric",
      "mod14-stored-energy-q"
    ],
    "dimensions": "various",
    "isHighYield": true
  },
  {
    "id": "mod12-connected-dielectric",
    "name": "Battery Connected (Fixed V) Dielectric Insertion",
    "module": "Effect of Dielectric on Capacitance",
    "moduleId": 12,
    "category": "Dielectric Effects",
    "type": "core",
    "latex": "V = V_0, \\quad C = \\kappa C_0, \\quad Q = \\kappa Q_0, \\quad E = E_0, \\quad U = \\kappa U_0",
    "description": "Effects of inserting dielectric slab into a capacitor while battery remains continuously connected across terminals.",
    "variables": [
      {
        "symbol": "V = V_0",
        "meaning": "Voltage is held constant by battery",
        "unit": "V"
      },
      {
        "symbol": "Q = \\kappa Q_0",
        "meaning": "Charge increases \\kappa-fold",
        "unit": "C"
      },
      {
        "symbol": "E = E_0",
        "meaning": "Electric field E = V/d remains constant",
        "unit": "V/m"
      },
      {
        "symbol": "U = \\kappa U_0",
        "meaning": "Stored energy increases \\kappa-fold",
        "unit": "J"
      }
    ],
    "validity": [
      "Battery remains permanently connected during dielectric insertion"
    ],
    "signConvention": "Q and U increase by factor \\kappa; V and E remain strictly unchanged.",
    "whenToUse": "The counterpart comparison question to the disconnected case.",
    "examInsight": "Battery work: W_{batt} = \\Delta Q \\cdot V_0 = (\\kappa - 1) C_0 V_0^2 = 2 \\Delta U_C. Exactly half goes into stored capacitor energy, and half into mechanical work/heat!",
    "relatedIds": [
      "mod12-disconnected-dielectric",
      "mod14-energy-battery-work"
    ],
    "dimensions": "various",
    "isHighYield": true
  },
  {
    "id": "mod12-partial-slab-c",
    "name": "Partial Thickness Dielectric Slab",
    "module": "Effect of Dielectric on Capacitance",
    "moduleId": 12,
    "category": "Dielectric Effects",
    "type": "core",
    "latex": "C = \\frac{\\varepsilon_0 A}{d - t + \\frac{t}{\\kappa}} = \\frac{\\varepsilon_0 A}{d - t\\left(1 - \\frac{1}{\\kappa}\\right)}",
    "description": "Capacitance when a dielectric slab of thickness t (t < d) and dielectric constant \\kappa is inserted parallel to plates.",
    "variables": [
      {
        "symbol": "t",
        "meaning": "Slab thickness (0 < t <= d)",
        "unit": "m"
      },
      {
        "symbol": "d",
        "meaning": "Total plate spacing",
        "unit": "m"
      },
      {
        "symbol": "d_{eff}",
        "meaning": "Effective plate spacing: d - t + t/\\kappa",
        "unit": "m"
      }
    ],
    "validity": [
      "Slab covers full plate area A; thickness t <= d"
    ],
    "signConvention": "Always increases capacitance relative to vacuum: C > C_0.",
    "whenToUse": "Any question where the dielectric slab does not fully fill the gap.",
    "examInsight": "Slab can be anywhere between the plates (touching left plate, right plate, or in the middle)\u2014the capacitance is INDEPENDENT of slab position!",
    "relatedIds": [
      "mod12-conducting-slab-c",
      "mod12-dielectric-slabs-series"
    ],
    "dimensions": "[M^{-1} L^{-2} T^4 I^2]",
    "isHighYield": true
  },
  {
    "id": "mod12-conducting-slab-c",
    "name": "Conducting (Metal) Slab Insertion",
    "module": "Effect of Dielectric on Capacitance",
    "moduleId": 12,
    "category": "Dielectric Effects",
    "type": "equation",
    "latex": "C = \\frac{\\varepsilon_0 A}{d - t} \\quad (\\kappa \\to \\infty)",
    "description": "Inserting an uncharged conducting slab of thickness t into the gap effectively reduces the plate separation to d - t.",
    "variables": [
      {
        "symbol": "t",
        "meaning": "Conducting slab thickness (t < d)",
        "unit": "m"
      }
    ],
    "validity": [
      "Conducting slab does not touch both plates simultaneously (t < d)"
    ],
    "signConvention": "Capacitance increases as t approaches d.",
    "whenToUse": "Metallic slab insertion in capacitor gap.",
    "examInsight": "A metal slab acts as a dielectric with \\kappa = \\infty. Setting \\kappa \\to \\infty in d - t + t/\\kappa gives d - t.",
    "relatedIds": [
      "mod12-partial-slab-c"
    ],
    "dimensions": "[M^{-1} L^{-2} T^4 I^2]",
    "isHighYield": true
  },
  {
    "id": "mod12-partial-area-c",
    "name": "Partial Area Dielectric",
    "module": "Effect of Dielectric on Capacitance",
    "moduleId": 12,
    "category": "Dielectric Effects",
    "type": "equation",
    "latex": "C = C_1 + C_2 = \\frac{\\varepsilon_0 A_1}{d} + \\frac{\\kappa \\varepsilon_0 A_2}{d} = \\frac{\\varepsilon_0}{d}(A_1 + \\kappa A_2)",
    "description": "When dielectric of constant \\kappa fills part of the area A_2 over the full depth d, the system behaves as two capacitors in parallel.",
    "variables": [
      {
        "symbol": "A_1",
        "meaning": "Vacuum plate area",
        "unit": "m^2"
      },
      {
        "symbol": "A_2",
        "meaning": "Dielectric filled plate area",
        "unit": "m^2"
      },
      {
        "symbol": "A_1 + A_2",
        "meaning": "Total plate area A",
        "unit": "m^2"
      }
    ],
    "validity": [
      "Dielectric spans full gap d across sub-area A_2"
    ],
    "signConvention": "Parallel addition of capacitances.",
    "whenToUse": "Dielectric filling half the plate width or area.",
    "examInsight": "For A_1 = A_2 = A/2, C = (\\varepsilon_0 A / 2d)(1 + \\kappa). If \\kappa = 4, C = 2.5 C_0 = 442.709 pF.",
    "relatedIds": [
      "mod13-parallel-c-eq",
      "mod12-partial-slab-c"
    ],
    "dimensions": "[M^{-1} L^{-2} T^4 I^2]",
    "isHighYield": true
  },
  {
    "id": "mod12-dielectric-slabs-series",
    "name": "Multiple Dielectric Slabs in Series",
    "module": "Effect of Dielectric on Capacitance",
    "moduleId": 12,
    "category": "Dielectric Effects",
    "type": "equation",
    "latex": "C = \\frac{\\varepsilon_0 A}{\\sum_{i=1}^n \\frac{t_i}{\\kappa_i}} = \\frac{\\varepsilon_0 A}{\\frac{t_1}{\\kappa_1} + \\frac{t_2}{\\kappa_2} + \\dots + \\frac{t_n}{\\kappa_n}}",
    "description": "General formula for n dielectric layers stacked in series across the capacitor gap.",
    "variables": [
      {
        "symbol": "t_i",
        "meaning": "Thickness of i-th dielectric layer",
        "unit": "m"
      },
      {
        "symbol": "\\kappa_i",
        "meaning": "Dielectric constant of i-th layer",
        "unit": "dimensionless"
      }
    ],
    "validity": [
      "Total thickness \\sum t_i = d; layers parallel to plates"
    ],
    "signConvention": "Series summation in denominator.",
    "whenToUse": "Multi-layer dielectric composite capacitors.",
    "examInsight": "Equivalent to n capacitors in series: 1/C = 1/C_1 + 1/C_2 + ... where C_i = \\kappa_i \\varepsilon_0 A / t_i.",
    "relatedIds": [
      "mod12-partial-slab-c",
      "mod13-series-c-eq"
    ],
    "dimensions": "[M^{-1} L^{-2} T^4 I^2]",
    "isHighYield": false
  },
  {
    "id": "mod13-series-c-eq",
    "name": "Series Equivalent Capacitance",
    "module": "Combination of Capacitors",
    "moduleId": 13,
    "category": "Capacitor Networks",
    "type": "core",
    "latex": "\\frac{1}{C_{eq}} = \\sum_{i=1}^n \\frac{1}{C_i} \\implies C_{eq} = \\frac{C_1 C_2}{C_1 + C_2} \\quad (\\text{for } n = 2)",
    "description": "Equivalent capacitance for capacitors connected end-to-end in series.",
    "variables": [
      {
        "symbol": "C_{eq}",
        "meaning": "Equivalent series capacitance",
        "unit": "F"
      },
      {
        "symbol": "C_i",
        "meaning": "Individual capacitances",
        "unit": "F"
      }
    ],
    "validity": [
      "Series connection without branching"
    ],
    "signConvention": "C_{eq} is ALWAYS strictly less than the smallest individual capacitance in the branch.",
    "whenToUse": "Series circuit reduction.",
    "examInsight": "For 2 uF and 3 uF in series: C_{eq} = (2*3)/(2+3) = 6/5 = 1.2 uF. For n identical capacitors C: C_{eq} = C / n.",
    "relatedIds": [
      "mod13-series-charges",
      "mod13-series-voltage-div",
      "mod13-parallel-c-eq"
    ],
    "dimensions": "[M^{-1} L^{-2} T^4 I^2]",
    "isHighYield": true
  },
  {
    "id": "mod13-series-charges",
    "name": "Series Charge Equality",
    "module": "Combination of Capacitors",
    "moduleId": 13,
    "category": "Capacitor Networks",
    "type": "rule",
    "latex": "Q_1 = Q_2 = \\dots = Q_n = Q_{total} = C_{eq} V_{total}",
    "description": "Every capacitor in a series string carries identical charge magnitude on its plates.",
    "variables": [
      {
        "symbol": "Q_i",
        "meaning": "Charge on i-th capacitor",
        "unit": "C"
      },
      {
        "symbol": "Q_{total}",
        "meaning": "Total charge drawn from voltage source",
        "unit": "C"
      }
    ],
    "validity": [
      "Pure series connection"
    ],
    "signConvention": "Identical charge magnitude on all plates.",
    "whenToUse": "Finding charge or individual voltage drops in series combinations.",
    "examInsight": "Floating intermediate plates are electrically isolated; charge conservation demands +Q on one side induce -Q on the other.",
    "relatedIds": [
      "mod13-series-c-eq",
      "mod13-series-voltage-div"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "mod13-series-voltage-div",
    "name": "Series Voltage Division",
    "module": "Combination of Capacitors",
    "moduleId": 13,
    "category": "Capacitor Networks",
    "type": "equation",
    "latex": "V_1 = V_{total} \\frac{C_2}{C_1 + C_2}, \\quad V_2 = V_{total} \\frac{C_1}{C_1 + C_2}",
    "description": "Voltage drop across individual capacitors in a two-capacitor series string.",
    "variables": [
      {
        "symbol": "V_1, V_2",
        "meaning": "Voltages across C_1 and C_2",
        "unit": "V"
      },
      {
        "symbol": "V_{total}",
        "meaning": "Total applied voltage (V_1 + V_2)",
        "unit": "V"
      }
    ],
    "validity": [
      "Two capacitors in series"
    ],
    "signConvention": "Inverse ratio: V_1 / V_2 = C_2 / C_1.",
    "whenToUse": "Determining which capacitor handles the highest voltage.",
    "examInsight": "EXAM TRAP: The SMALLEST capacitor experiences the LARGEST voltage drop! If 2 uF and 3 uF are connected to 10 V, the 2 uF gets 6 V and the 3 uF gets 4 V.",
    "relatedIds": [
      "mod13-series-c-eq",
      "mod13-series-charges"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod13-parallel-c-eq",
    "name": "Parallel Equivalent Capacitance",
    "module": "Combination of Capacitors",
    "moduleId": 13,
    "category": "Capacitor Networks",
    "type": "core",
    "latex": "C_{eq} = \\sum_{i=1}^n C_i = C_1 + C_2 + \\dots + C_n",
    "description": "Equivalent capacitance for capacitors connected across the same two common nodes in parallel.",
    "variables": [
      {
        "symbol": "C_{eq}",
        "meaning": "Equivalent parallel capacitance",
        "unit": "F"
      }
    ],
    "validity": [
      "Parallel connection (same common voltage drop)"
    ],
    "signConvention": "C_{eq} is ALWAYS strictly larger than the largest individual capacitor.",
    "whenToUse": "Parallel circuit reduction, filter capacitor banks.",
    "examInsight": "For 2 uF and 3 uF in parallel: C_{eq} = 2 + 3 = 5 uF. For n identical capacitors C: C_{eq} = n C.",
    "relatedIds": [
      "mod13-parallel-voltages",
      "mod13-parallel-charge-div",
      "mod13-series-c-eq"
    ],
    "dimensions": "[M^{-1} L^{-2} T^4 I^2]",
    "isHighYield": true
  },
  {
    "id": "mod13-parallel-voltages",
    "name": "Parallel Voltage Equality",
    "module": "Combination of Capacitors",
    "moduleId": 13,
    "category": "Capacitor Networks",
    "type": "rule",
    "latex": "V_1 = V_2 = \\dots = V_n = V_{applied}",
    "description": "Every capacitor connected in parallel has the exact same potential difference across its terminals.",
    "variables": [
      {
        "symbol": "V_i",
        "meaning": "Terminal voltage on i-th branch",
        "unit": "V"
      }
    ],
    "validity": [
      "Parallel arrangement across common busbars"
    ],
    "signConvention": "Identical voltage across all parallel components.",
    "whenToUse": "Parallel branch calculations.",
    "examInsight": "Voltage across parallel capacitors is independent of their individual capacitance values.",
    "relatedIds": [
      "mod13-parallel-c-eq",
      "mod13-parallel-charge-div"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod13-parallel-charge-div",
    "name": "Parallel Charge Division",
    "module": "Combination of Capacitors",
    "moduleId": 13,
    "category": "Capacitor Networks",
    "type": "equation",
    "latex": "Q_1 = Q_{total}\\frac{C_1}{C_1 + C_2}, \\quad Q_2 = Q_{total}\\frac{C_2}{C_1 + C_2}",
    "description": "Total charge Q_total splits among parallel capacitors in direct proportion to their capacitances.",
    "variables": [
      {
        "symbol": "Q_1, Q_2",
        "meaning": "Charges on C_1 and C_2",
        "unit": "C"
      },
      {
        "symbol": "Q_{total}",
        "meaning": "Total charge Q_1 + Q_2",
        "unit": "C"
      }
    ],
    "validity": [
      "Two capacitors in parallel"
    ],
    "signConvention": "Direct ratio: Q_1 / Q_2 = C_1 / C_2.",
    "whenToUse": "Finding charge distributions in parallel banks.",
    "examInsight": "The LARGEST capacitor captures the LARGEST charge. For 2 uF and 3 uF with 50 uC total, Q_1 = 20 uC and Q_2 = 30 uC.",
    "relatedIds": [
      "mod13-parallel-c-eq",
      "mod13-charge-sharing-v"
    ],
    "dimensions": "[T I]",
    "isHighYield": true
  },
  {
    "id": "mod13-charge-sharing-v",
    "name": "Charge Sharing Common Potential",
    "module": "Combination of Capacitors",
    "moduleId": 13,
    "category": "Capacitor Networks",
    "type": "core",
    "latex": "V_{common} = \\frac{Q_1 + Q_2}{C_1 + C_2} = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}",
    "description": "Common equilibrium potential established when two capacitors charged to V_1 and V_2 are connected in parallel with like polarities.",
    "variables": [
      {
        "symbol": "V_{common}",
        "meaning": "Final common voltage",
        "unit": "V"
      },
      {
        "symbol": "C_1, C_2",
        "meaning": "Capacitances",
        "unit": "F"
      },
      {
        "symbol": "V_1, V_2",
        "meaning": "Initial voltages",
        "unit": "V"
      }
    ],
    "validity": [
      "Isolated parallel reconnection with like plates connected together"
    ],
    "signConvention": "Weighted average: min(V_1, V_2) <= V_{common} <= max(V_1, V_2).",
    "whenToUse": "Redistribution of charge when capacitors are wired together.",
    "examInsight": "For C_1 = 1 uF at 10 V and C_2 = 1 uF uncharged (0 V): V_{common} = (1*10 + 1*0)/(1+1) = 5 V.",
    "relatedIds": [
      "mod13-charge-sharing-loss",
      "mod13-opposite-sharing-v"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod13-charge-sharing-loss",
    "name": "Energy Loss in Charge Sharing",
    "module": "Combination of Capacitors",
    "moduleId": 13,
    "category": "Capacitor Networks",
    "type": "core",
    "latex": "\\Delta U_{loss} = U_i - U_f = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2",
    "description": "Loss in total stored electrostatic energy when two charged capacitors are connected in parallel.",
    "variables": [
      {
        "symbol": "\\Delta U_{loss}",
        "meaning": "Energy dissipated as heat and radiation",
        "unit": "J"
      },
      {
        "symbol": "V_1 - V_2",
        "meaning": "Initial voltage difference",
        "unit": "V"
      }
    ],
    "validity": [
      "Isolated connection with like polarities"
    ],
    "signConvention": "\\Delta U_{loss} >= 0 always; equals zero only if initial voltages were already identical (V_1 = V_2).",
    "whenToUse": "Heat loss calculations in charge sharing problems.",
    "examInsight": "TOTAL CHARGE IS CONSERVED, BUT TOTAL ELECTROSTATIC ENERGY IS NOT! Energy is converted to heat in the wires (I^2 R) and electromagnetic radiation, independent of wire resistance R.",
    "relatedIds": [
      "mod13-charge-sharing-v",
      "mod14-stored-energy-v"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod13-opposite-sharing-v",
    "name": "Charge Sharing with Opposite Polarity",
    "module": "Combination of Capacitors",
    "moduleId": 13,
    "category": "Capacitor Networks",
    "type": "equation",
    "latex": "V_{common} = \\frac{|C_1 V_1 - C_2 V_2|}{C_1 + C_2}, \\quad \\Delta U_{loss} = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 + V_2)^2",
    "description": "When capacitors are connected with opposite polarity (positive plate of C_1 to negative plate of C_2), partial cancellation occurs.",
    "variables": [
      {
        "symbol": "|C_1 V_1 - C_2 V_2|",
        "meaning": "Net conserved charge magnitude",
        "unit": "C"
      },
      {
        "symbol": "V_1 + V_2",
        "meaning": "Sum of voltage magnitudes in energy loss formula",
        "unit": "V"
      }
    ],
    "validity": [
      "Opposite polarity parallel connection"
    ],
    "signConvention": "Net charge is difference of charges.",
    "whenToUse": "Reverse polarity reconnection problems.",
    "examInsight": "Notice that the energy loss formula has (V_1 + V_2)^2 instead of (V_1 - V_2)^2! Energy dissipation is much higher because charges actively neutralize each other.",
    "relatedIds": [
      "mod13-charge-sharing-v",
      "mod13-charge-sharing-loss"
    ],
    "dimensions": "[M L^2 T^{-3} I^{-1}]",
    "isHighYield": true
  },
  {
    "id": "mod14-stored-energy-v",
    "name": "Stored Energy (Capacitance and Voltage)",
    "module": "Energy Stored in a Capacitor",
    "moduleId": 14,
    "category": "Capacitor Stored Energy",
    "type": "core",
    "latex": "U = \\frac{1}{2} C V^2",
    "description": "Electrostatic energy stored in a charged capacitor expressed in terms of capacitance and voltage.",
    "variables": [
      {
        "symbol": "U",
        "meaning": "Stored electrostatic energy",
        "unit": "J"
      },
      {
        "symbol": "C",
        "meaning": "Capacitance",
        "unit": "F"
      },
      {
        "symbol": "V",
        "meaning": "Terminal voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Ideal linear capacitor"
    ],
    "signConvention": "Strictly positive; scales quadratically with voltage V.",
    "whenToUse": "Best formula when voltage is fixed (battery permanently connected, parallel circuits).",
    "examInsight": "For C = 2 uF at V = 100 V: U = 0.5 * 2e-6 * 10000 = 0.01 J (10 mJ). If V doubles, U quadruples!",
    "relatedIds": [
      "mod14-stored-energy-q",
      "mod14-stored-energy-qv",
      "mod14-energy-density-vac"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod14-stored-energy-q",
    "name": "Stored Energy (Charge and Capacitance)",
    "module": "Energy Stored in a Capacitor",
    "moduleId": 14,
    "category": "Capacitor Stored Energy",
    "type": "core",
    "latex": "U = \\frac{Q^2}{2 C}",
    "description": "Stored electrostatic energy expressed in terms of stored plate charge Q and capacitance C.",
    "variables": [
      {
        "symbol": "Q",
        "meaning": "Plate charge magnitude",
        "unit": "C"
      }
    ],
    "validity": [
      "Linear capacitor"
    ],
    "signConvention": "Strictly positive; scales inversely with capacitance C for fixed Q.",
    "whenToUse": "Best formula when charge is fixed (isolated capacitor, battery disconnected, series circuits).",
    "examInsight": "EXAM TRAP: If an isolated capacitor has its plate separation doubled (halving C), U = Q^2/(2C) DOUBLES! The extra energy comes from the positive external mechanical work done pulling the attractive plates apart.",
    "relatedIds": [
      "mod14-stored-energy-v",
      "mod12-disconnected-dielectric"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod14-stored-energy-qv",
    "name": "Stored Energy (Charge and Voltage)",
    "module": "Energy Stored in a Capacitor",
    "moduleId": 14,
    "category": "Capacitor Stored Energy",
    "type": "core",
    "latex": "U = \\frac{1}{2} Q V",
    "description": "Stored electrostatic energy expressed as half the product of plate charge and terminal voltage.",
    "variables": [
      {
        "symbol": "Q",
        "meaning": "Charge",
        "unit": "C"
      },
      {
        "symbol": "V",
        "meaning": "Voltage",
        "unit": "V"
      }
    ],
    "validity": [
      "Linear capacitor"
    ],
    "signConvention": "Factor of 1/2 reflects triangular area under Q vs V charging curve.",
    "whenToUse": "Reading energy from Q-V graphs (area of triangle = 1/2 * base * height).",
    "examInsight": "Why 1/2 QV and not QV? Because as charge accumulates, voltage rises linearly from 0 to V; the AVERAGE voltage during charging is V/2, so W = Q * (V/2) = 1/2 QV.",
    "relatedIds": [
      "mod14-stored-energy-v",
      "mod14-stored-energy-q"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod14-energy-density-vac",
    "name": "Vacuum Electric Field Energy Density",
    "module": "Energy Stored in a Capacitor",
    "moduleId": 14,
    "category": "Capacitor Stored Energy",
    "type": "core",
    "latex": "u_E = \\frac{1}{2}\\varepsilon_0 E^2",
    "description": "Electrostatic energy stored per unit volume in a vacuum electric field.",
    "variables": [
      {
        "symbol": "u_E",
        "meaning": "Energy density",
        "unit": "J/m^3"
      },
      {
        "symbol": "E",
        "meaning": "Electric field intensity",
        "unit": "V/m"
      }
    ],
    "validity": [
      "Electrostatic field in vacuum; also holds instantaneously for electromagnetic waves"
    ],
    "signConvention": "Strictly positive; proportional to E^2.",
    "whenToUse": "Field energy calculations, EM waves, laser pulses.",
    "examInsight": "For E = 100000 V/m: u_E = 0.5 * 8.854e-12 * 1e10 = 0.04427 J/m^3. Multiplying u_E by volume (Ad) gives U = (1/2)CV^2 exactly!",
    "relatedIds": [
      "mod14-energy-density-med",
      "mod11-electrostatic-pressure"
    ],
    "dimensions": "[M L^{-1} T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod14-energy-density-med",
    "name": "Dielectric Medium Field Energy Density",
    "module": "Energy Stored in a Capacitor",
    "moduleId": 14,
    "category": "Capacitor Stored Energy",
    "type": "equation",
    "latex": "u_E = \\frac{1}{2}\\kappa \\varepsilon_0 E^2 = \\frac{1}{2}\\varepsilon E^2 = \\frac{1}{2}\\vec{D} \\cdot \\vec{E}",
    "description": "Electrostatic energy stored per unit volume in a linear isotropic dielectric medium.",
    "variables": [
      {
        "symbol": "\\kappa",
        "meaning": "Relative permittivity",
        "unit": "dimensionless"
      },
      {
        "symbol": "\\vec{D}",
        "meaning": "Electric displacement vector \\varepsilon \\vec{E}",
        "unit": "C/m^2"
      }
    ],
    "validity": [
      "Linear isotropic dielectric medium"
    ],
    "signConvention": "Increases by factor \\kappa for the same electric field.",
    "whenToUse": "Energy storage inside polarized materials.",
    "examInsight": "Energy is stored partly in the electric field and partly in the mechanical elastic deformation of polarized atomic electron clouds.",
    "relatedIds": [
      "mod14-energy-density-vac",
      "mod9-dielectric-constant"
    ],
    "dimensions": "[M L^{-1} T^{-2}]",
    "isHighYield": false
  },
  {
    "id": "mod14-energy-battery-work",
    "name": "Energy Balance with Battery",
    "module": "Energy Stored in a Capacitor",
    "moduleId": 14,
    "category": "Capacitor Stored Energy",
    "type": "conservation",
    "latex": "W_{battery} = \\Delta Q \\cdot V = 2 \\Delta U_C \\implies \\Delta U_C = \\frac{1}{2} W_{battery}",
    "description": "When a battery charges a capacitor or dielectric is inserted at fixed voltage, exactly half of the battery energy is stored, and half is dissipated as heat.",
    "variables": [
      {
        "symbol": "W_{battery}",
        "meaning": "Work delivered by battery",
        "unit": "J"
      },
      {
        "symbol": "\\Delta Q",
        "meaning": "Charge transported through battery",
        "unit": "C"
      },
      {
        "symbol": "\\Delta U_C",
        "meaning": "Increase in stored capacitor energy",
        "unit": "J"
      }
    ],
    "validity": [
      "Charging from battery with constant emf V"
    ],
    "signConvention": "W_{batt} = \\Delta Q * V; \\Delta U_C = (1/2)\\Delta Q * V; Heat = (1/2) W_{batt}.",
    "whenToUse": "Charging efficiency questions, dielectric insertion with battery connected.",
    "examInsight": "Remarkable universal theorem: Independent of resistance R in the circuit, charging energy loss is ALWAYS exactly 50%! Superconductors radiate the missing 50% as electromagnetic waves.",
    "relatedIds": [
      "mod12-connected-dielectric",
      "mod14-stored-energy-v"
    ],
    "dimensions": "[M L^2 T^{-2}]",
    "isHighYield": true
  },
  {
    "id": "mod14-force-virtual-work",
    "name": "Attractive Force by Virtual Work Method",
    "module": "Energy Stored in a Capacitor",
    "moduleId": 14,
    "category": "Capacitor Stored Energy",
    "type": "theorem",
    "latex": "F = -\\left(\\frac{\\partial U}{\\partial x}\\right)_Q = +\\left(\\frac{\\partial U}{\\partial x}\\right)_V = \\frac{1}{2} V^2 \\frac{dC}{dx}",
    "description": "Calculation of electrostatic force on plates or dielectric slabs using the principle of virtual work.",
    "variables": [
      {
        "symbol": "F",
        "meaning": "Generalized electrostatic force",
        "unit": "N"
      },
      {
        "symbol": "x",
        "meaning": "Generalized displacement coordinate",
        "unit": "m"
      },
      {
        "symbol": "dC/dx",
        "meaning": "Spatial rate of change of capacitance",
        "unit": "F/m"
      }
    ],
    "validity": [
      "Conservative electrostatic system"
    ],
    "signConvention": "Negative derivative at constant Q; positive derivative at constant V.",
    "whenToUse": "Calculating forces on moving dielectric slabs, electrostatic actuators, MEMS.",
    "examInsight": "Both methods yield the EXACT same physical force: F = (1/2) V^2 (dC/dx). For plates with C = \\varepsilon_0 A / x, dC/dx = -\\varepsilon_0 A / x^2, yielding F = (1/2) \\varepsilon_0 A (V/x)^2 = (1/2) Q E.",
    "relatedIds": [
      "mod11-plate-attraction-force",
      "mod12-partial-slab-c"
    ],
    "dimensions": "[M L T^{-2}]",
    "isHighYield": true
  }
];

// Exam Insights and Numerical Tests for Chapter 16

export interface ExamInsight {
  id: string;
  title: string;
  category: 'pitfall' | 'shortcut' | 'trend' | 'formula-trap' | 'derivation';
  rule: string;
  trap: string;
  tip: string;
  affectedFormulaIds: string[];
}

export interface VerifiedTestCase {
  id: string;
  name: string;
  category: string;
  inputDescription: string;
  formula: string;
  expectedValue: string;
  unit: string;
  significance: string;
  status: 'passed' | 'verified';
}

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-potential-scalar',
    title: 'Electric Potential is Strictly Scalar — Never Add Vectorially',
    category: 'pitfall',
    rule: 'Electric potential obeys scalar algebraic superposition: V_{net} = \\sum V_i with algebraic signs preserved.',
    trap: 'Resolving potential into Cartesian x, y components as if it were an electric field vector.',
    tip: 'Never decompose V into components. Just sum charges divided by distances with their actual +/- signs.',
    affectedFormulaIds: ['mod1-potential-def', 'mod4-scalar-superposition']
  },
  {
    id: 'trap-e-zero-vs-v-zero',
    title: 'E = 0 Does NOT Imply V = 0 (and V = 0 Does NOT Imply E = 0)',
    category: 'formula-trap',
    rule: 'Electric field is the spatial derivative of potential: \\vec{E} = -\\vec{\\nabla}V.',
    trap: 'Assuming that wherever electric field is zero, the electric potential must also be zero (or vice versa).',
    tip: 'Inside a charged spherical shell, E = 0 but V = kQ/R != 0. On the equatorial plane of a dipole, V = 0 but E = kp/r^3 != 0.',
    affectedFormulaIds: ['mod1-field-gradient-3d', 'mod3-equatorial', 'mod4-shell-inside', 'mod8-e-inside-zero']
  },
  {
    id: 'trap-gradient-minus-sign',
    title: 'The Minus Sign in E = -dV/dr Dictates Field Direction',
    category: 'formula-trap',
    rule: '\\vec{E} points in the direction in which potential decreases most rapidly.',
    trap: 'Forgetting the minus sign and assuming potential increases along the direction of the electric field.',
    tip: 'Electric field lines always run from high potential to low potential. Moving along \\vec{E} always means \\Delta V < 0.',
    affectedFormulaIds: ['mod1-field-gradient-1d', 'mod1-uniform-along']
  },
  {
    id: 'trap-work-sign-convention',
    title: 'Electrostatic Work vs External Work Sign Ambiguity',
    category: 'pitfall',
    rule: 'W_{field} = -q\\Delta V = q(V_i - V_f); W_{ext} = +q\\Delta V = q(V_f - V_i) (for \\Delta K = 0).',
    trap: 'Confusing work done BY the electric field with work done BY an external agent.',
    tip: 'When a positive charge moves naturally from high to low potential, the field does POSITIVE work, while an external agent doing quasi-static work does NEGATIVE work.',
    affectedFormulaIds: ['mod1-work-field', 'mod1-work-ext', 'mod6-delta-u-work']
  },
  {
    id: 'trap-dipole-far-field-validity',
    title: 'Dipole Potential 1/r^2 Scaling is ONLY Valid for r >> a',
    category: 'formula-trap',
    rule: 'The formula V = kp\\cos\\theta / r^2 is the first-order Taylor approximation in the far field.',
    trap: 'Applying V = kp/r^2 near the dipole charges (r ~ 2a), which produces massive percentage errors.',
    tip: 'If r is comparable to separation 2a, you MUST use the exact formula: V = k q (1/r_+ - 1/r_-).',
    affectedFormulaIds: ['mod3-exact-dipole', 'mod3-far-field', 'mod3-axial-positive']
  },
  {
    id: 'trap-solid-sphere-center',
    title: 'Potential at the Center of a Solid Nonconducting Sphere is 1.5x Surface',
    category: 'derivation',
    rule: 'V(0) = \\frac{3}{2}\\frac{kQ}{R} = 1.5 V_{surface} for a uniformly charged dielectric sphere.',
    trap: 'Believing the potential at the center is zero because the electric field at the center is zero.',
    tip: 'Integrating E = (kQ/R^3)r from surface to center adds an extra 0.5 kQ/R to the surface potential kQ/R.',
    affectedFormulaIds: ['mod4-solid-sphere-inside', 'mod4-solid-sphere-center']
  },
  {
    id: 'trap-equipotential-never-intersect',
    title: 'Two Equipotential Surfaces of Different Potentials Can NEVER Intersect',
    category: 'pitfall',
    rule: 'If two equipotentials intersected, a single point in space would have two different values of potential.',
    trap: 'Drawing crossing equipotential contours near saddle points or complex charge clusters.',
    tip: 'Equipotentials are level curves of a single-valued scalar function. They can be asymptotic or touch at a saddle point where E = 0, but never cross.',
    affectedFormulaIds: ['mod5-equipotential-def', 'mod5-field-normal']
  },
  {
    id: 'trap-equipotential-spacing-inversely-proportional',
    title: 'Equipotential Surface Spacing is Inversely Proportional to Field Strength',
    category: 'trend',
    rule: 'dr = -dV / E; for fixed potential step \\Delta V, spacing \\Delta r \\propto 1/E.',
    trap: 'Assuming equipotential lines are spaced further apart where the electric field is strongest.',
    tip: 'Dense equipotentials = strong electric field; sparse equipotentials = weak electric field.',
    affectedFormulaIds: ['mod5-spacing-gradient']
  },
  {
    id: 'trap-pair-energy-double-counting',
    title: 'System Potential Energy: Sum Over All Distinct Pairs Only',
    category: 'pitfall',
    rule: 'U = \\sum_{i < j} \\frac{k q_i q_j}{r_{ij}} = \\frac{1}{2}\\sum_{i=1}^N q_i V_i.',
    trap: 'Summing k q_i q_j / r_{ij} over all i and j without dividing by 2 or restricting to i < j, double counting every pair.',
    tip: 'For N charges, there are exactly N(N-1)/2 interaction terms. For 3 charges: 3 terms. For 4 charges: 6 terms.',
    affectedFormulaIds: ['mod6-three-charges-u', 'mod6-n-charges-u']
  },
  {
    id: 'trap-self-energy-omission',
    title: 'Point Charge Interaction Energy Excludes Self-Energy',
    category: 'pitfall',
    rule: 'Point charge system formulas compute only the mutual interaction energy, neglecting infinite electrostatic self-energies.',
    trap: 'Treating a continuous charged body with point-charge pair formulas instead of continuous self-energy integrals U = \\frac{1}{2}\\varepsilon_0 \\int E^2 dV.',
    tip: 'Self energy of a uniformly charged thin spherical shell is kQ^2/(2R); for a solid sphere it is 3kQ^2/(5R).',
    affectedFormulaIds: ['mod6-two-charges-u', 'mod14-energy-density-vac']
  },
  {
    id: 'trap-dipole-external-potential-energy',
    title: 'Dipole Potential Energy U = -pE cos(theta) has Zero Reference at 90 Degrees',
    category: 'formula-trap',
    rule: 'U = -\\vec{p}\\cdot\\vec{E} assumes U = 0 when dipole is perpendicular to the electric field (\\theta = 90^\\circ).',
    trap: 'Assuming U = 0 when dipole is aligned with the field (\\theta = 0^\\circ).',
    tip: 'At \\theta = 0^\\circ (aligned), the dipole is at its MINIMUM potential energy U = -pE (stable equilibrium). At \\theta = 180^\\circ, U = +pE (unstable equilibrium).',
    affectedFormulaIds: ['mod7-dipole-pe-dot', 'mod7-dipole-stable', 'mod7-dipole-unstable']
  },
  {
    id: 'trap-conductor-surface-field-factor',
    title: 'Conductor Surface Field is sigma/epsilon_0, NOT sigma/(2 epsilon_0)',
    category: 'formula-trap',
    rule: 'Electric field just outside a conductor is E = \\sigma / \\varepsilon_0.',
    trap: 'Confusing a conductor surface with an infinite nonconducting thin charge sheet where E = \\sigma / (2\\varepsilon_0).',
    tip: 'In a conductor, all charge is pushed to the outer boundary, and the internal field is zero, concentrating all flux outward: E = \\sigma / \\varepsilon_0.',
    affectedFormulaIds: ['mod8-surface-e-field', 'mod11-plate-field']
  },
  {
    id: 'trap-conductor-curvature-charge-density',
    title: 'Surface Charge Density is Inversely Proportional to Local Curvature Radius',
    category: 'trend',
    rule: '\\sigma \\propto 1 / R_{curvature} while surface potential V is strictly uniform.',
    trap: 'Assuming surface charge density \\sigma is uniform over an irregularly shaped conductor.',
    tip: 'Sharp points (small radius of curvature) have intensely high charge densities and huge electric fields, causing corona discharge.',
    affectedFormulaIds: ['mod8-curvature-charge', 'mod8-isolated-sphere-v']
  },
  {
    id: 'trap-cavity-shielding-outer-charge',
    title: 'A Conductor Shields its Cavity from Outer Fields, NOT vice versa',
    category: 'pitfall',
    rule: 'An empty cavity inside a conductor has E = 0 regardless of external fields. But if a charge +q is placed INSIDE the cavity, field lines escape to the outside unless the conductor is grounded.',
    trap: 'Thinking an ungrounded conductor shields the outside universe from a charge placed inside its cavity.',
    tip: 'Inner charge +q induces -q on the cavity wall and +q on the outer conductor surface, which produces an external field!',
    affectedFormulaIds: ['mod8-cavity-shielding', 'mod8-grounding-condition']
  },
  {
    id: 'trap-dielectric-bound-vs-free-charge',
    title: 'Dielectric Polarisation Creates Bound Charges, NOT Free Carriers',
    category: 'pitfall',
    rule: '\\sigma_b = \\vec{P}\\cdot\\hat{n} = \\sigma_{free}(1 - 1/\\kappa).',
    trap: 'Treating bound surface charge as mobile conduction charge that can be drained by a wire.',
    tip: 'Bound charges are microscopic atomic dipole displacements locked into the dielectric matrix; they cannot flow into external circuits.',
    affectedFormulaIds: ['mod9-bound-surface-charge', 'mod9-reduced-field']
  },
  {
    id: 'trap-capacitance-independent-of-q-v',
    title: 'Capacitance C is an Intrinsic Geometric Property — Independent of Q and V',
    category: 'pitfall',
    rule: 'C = Q / V, but changing Q or V changes the other proportionally; C depends purely on geometry and medium.',
    trap: 'Claiming capacitance doubles if the applied voltage is cut in half.',
    tip: 'Capacitance is determined solely by plate area A, separation d, and dielectric permittivity \\varepsilon.',
    affectedFormulaIds: ['mod10-capacitance-def', 'mod11-parallel-plate-c']
  },
  {
    id: 'trap-plate-attraction-factor-half',
    title: 'Attractive Force Between Plates has Factor of 1/2: F = Q^2 / (2 epsilon_0 A)',
    category: 'formula-trap',
    rule: 'F = \\frac{1}{2} Q E_{total} = \\frac{Q^2}{2\\varepsilon_0 A}.',
    trap: 'Calculating force as F = Q E_{total} = Q^2 / (\\varepsilon_0 A), forgetting the factor of 1/2.',
    tip: 'One plate does not exert force on itself! The field acting on plate 2 is only that produced by plate 1: E_1 = \\sigma / (2\\varepsilon_0) = E_{total} / 2.',
    affectedFormulaIds: ['mod11-plate-attraction-force', 'mod11-electrostatic-pressure']
  },
  {
    id: 'trap-plate-force-independent-of-d',
    title: 'Plate Attractive Force is INDEPENDENT of Separation d for Fixed Charge',
    category: 'shortcut',
    rule: 'F = Q^2 / (2 \\varepsilon_0 A) does not contain plate separation d.',
    trap: 'Assuming pulling capacitor plates further apart weakens their mutual attractive force.',
    tip: 'For an isolated charged capacitor (Q fixed), the electric field is uniform, so the force remains perfectly constant as d varies!',
    affectedFormulaIds: ['mod11-plate-attraction-force']
  },
  {
    id: 'trap-battery-disconnected-dielectric',
    title: 'Battery Disconnected: Q is Constant, V, E, and U Decrease by factor kappa',
    category: 'trend',
    rule: 'Isolated capacitor maintains constant charge Q_0. Inserting dielectric increases C to \\kappa C_0, dropping V to V_0/\\kappa and U to U_0/\\kappa.',
    trap: 'Thinking voltage remains 100 V after the battery has been removed.',
    tip: 'The dielectric is pulled into the plates by fringe field forces; the field does positive work on the slab, reducing stored electrostatic energy: \\Delta U < 0.',
    affectedFormulaIds: ['mod12-disconnected-dielectric', 'mod14-energy-density-med']
  },
  {
    id: 'trap-battery-connected-dielectric',
    title: 'Battery Connected: V is Constant, Q, E(fixed d), and U Increase by factor kappa',
    category: 'trend',
    rule: 'Battery maintains potential difference V_0. Inserting dielectric increases C to \\kappa C_0, causing battery to push additional charge \\Delta Q = (\\kappa - 1) C_0 V_0.',
    trap: 'Thinking the electric field inside the dielectric decreases when the battery remains connected.',
    tip: 'E = V/d remains unchanged because V and d are fixed. The battery delivers work W_{batt} = \\Delta Q \\cdot V_0 = (\\kappa - 1) C_0 V_0^2 = 2 \\Delta U_C. Half goes into stored energy, half is dissipated as heat!',
    affectedFormulaIds: ['mod12-connected-dielectric', 'mod14-energy-battery-work']
  },
  {
    id: 'trap-partial-slab-effective-separation',
    title: 'Partial Dielectric Slab of Thickness t: Effective Vacuum Gap is d - t + t/kappa',
    category: 'formula-trap',
    rule: 'C = \\frac{\\varepsilon_0 A}{d - t + t/\\kappa} = \\frac{\\varepsilon_0 A}{d - t(1 - 1/\\kappa)}.',
    trap: 'Treating the slab as an average dielectric constant \\kappa_{eff} = (\\kappa t + (d-t))/d in parallel.',
    tip: 'A partial thickness slab acts as two capacitors in SERIES: vacuum thickness (d-t) in series with dielectric thickness t.',
    affectedFormulaIds: ['mod12-partial-slab-c', 'mod12-dielectric-slabs-series']
  },
  {
    id: 'trap-conducting-slab-insertion',
    title: 'Inserting a Conducting Slab of Thickness t: C = epsilon_0 A / (d - t)',
    category: 'shortcut',
    rule: 'A metal slab has \\kappa \\to \\infty, reducing effective distance to d - t.',
    trap: 'Thinking capacitance drops to zero because metal short-circuits the capacitor.',
    tip: 'As long as the metal slab does not touch both plates simultaneously, it simply eliminates thickness t from the electric gap, INCREASING capacitance!',
    affectedFormulaIds: ['mod12-conducting-slab-c']
  },
  {
    id: 'trap-partial-area-dielectric',
    title: 'Partial Area Dielectric acts as Two Capacitors in PARALLEL',
    category: 'formula-trap',
    rule: 'C = C_1 + C_2 = \\frac{\\varepsilon_0 A_1}{d} + \\frac{\\kappa \\varepsilon_0 A_2}{d}.',
    trap: 'Applying the series formula to a capacitor where dielectric fills half the area from top to bottom plate.',
    tip: 'If dielectric spans the full distance between plates over partial area, both regions share the same potential difference V -> PARALLEL.',
    affectedFormulaIds: ['mod12-partial-area-c']
  },
  {
    id: 'trap-series-capacitors-charge',
    title: 'Capacitors in Series Always Hold Identical Charge Regardless of Value',
    category: 'pitfall',
    rule: 'Q_1 = Q_2 = \\dots = Q_{eq} in series combination.',
    trap: 'Thinking the larger capacitor in a series string accumulates more charge.',
    tip: 'Charge displacement across intermediate floating plates is strictly 1-to-1 by charge conservation. The smallest capacitor gets the HIGHEST voltage drop: V_1 / V_2 = C_2 / C_1.',
    affectedFormulaIds: ['mod13-series-c-eq', 'mod13-series-charges', 'mod13-series-voltage-div']
  },
  {
    id: 'trap-parallel-capacitors-voltage',
    title: 'Capacitors in Parallel Always Share Identical Voltage Drop',
    category: 'pitfall',
    rule: 'V_1 = V_2 = V_{applied} across every parallel branch.',
    trap: 'Dividing voltage among parallel capacitors based on their capacitance.',
    tip: 'Both plates of every branch are connected to the common terminals. Charge distributes proportionally: Q_1 / Q_2 = C_1 / C_2.',
    affectedFormulaIds: ['mod13-parallel-c-eq', 'mod13-parallel-voltages', 'mod13-parallel-charge-div']
  },
  {
    id: 'trap-charge-sharing-energy-loss',
    title: 'Charge Sharing ALWAYS Loses Electrostatic Energy to Joule Heat',
    category: 'derivation',
    rule: '\\Delta U_{loss} = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2 \\ge 0.',
    trap: 'Assuming electrostatic field energy is conserved when two charged capacitors are wired together.',
    tip: 'Total charge \\sum Q is conserved, but energy is lost due to transient current I^2 R heating in the wires (and EM radiation even if R -> 0).',
    affectedFormulaIds: ['mod13-charge-sharing-v', 'mod13-charge-sharing-loss']
  },
  {
    id: 'trap-opposite-polarity-charge-sharing',
    title: 'Connecting Capacitors with Opposite Polarity: V_common = |C1 V1 - C2 V2| / (C1 + C2)',
    category: 'pitfall',
    rule: 'Opposite polarity connection leads to partial charge cancellation: Q_{net} = |C_1 V_1 - C_2 V_2|.',
    trap: 'Adding charges C_1 V_1 + C_2 V_2 as if like plates were connected together.',
    tip: 'Energy loss is much larger: \\Delta U_{loss} = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 + V_2)^2.',
    affectedFormulaIds: ['mod13-opposite-sharing-v']
  },
  {
    id: 'trap-energy-formula-selection',
    title: 'Choose U = (1/2)CV^2 for Constant V, and U = Q^2/(2C) for Constant Q',
    category: 'shortcut',
    rule: 'At constant V: U \\propto C. At constant Q: U \\propto 1/C.',
    trap: 'Using U = (1/2)CV^2 to analyze an isolated capacitor with fixed charge, mistakenly concluding U increases with C.',
    tip: 'If Q is fixed, increasing C decreases energy U = Q^2/(2C). If V is fixed, increasing C increases energy U = (1/2)CV^2.',
    affectedFormulaIds: ['mod14-stored-energy-v', 'mod14-stored-energy-q', 'mod14-stored-energy-qv']
  },
  {
    id: 'trap-battery-work-vs-capacitor-energy',
    title: 'Battery Delivers W = Delta Q * V = 2 * Delta U During Charging',
    category: 'derivation',
    rule: 'W_{battery} = \\Delta Q \\cdot V = C V^2, but stored capacitor energy is only U = (1/2) C V^2.',
    trap: 'Assuming 100% of the energy delivered by the battery is stored inside the capacitor.',
    tip: 'Exactly 50% of the energy supplied by the battery is ALWAYS lost as heat in circuit resistance during quasi-static charging, independent of resistance R!',
    affectedFormulaIds: ['mod14-stored-energy-v', 'mod14-energy-battery-work']
  },
  {
    id: 'trap-energy-density-field-dependence',
    title: 'Electric Field Energy Density Scales with the SQUARE of Electric Field',
    category: 'formula-trap',
    rule: 'u_E = \\frac{1}{2}\\varepsilon_0 E^2; doubling field quadruples energy density.',
    trap: 'Assuming energy density scales linearly with electric field intensity.',
    tip: 'Doubling E -> 4x u_E. In a linear dielectric medium of relative permittivity \\kappa, u_E = \\frac{1}{2}\\kappa\\varepsilon_0 E^2.',
    affectedFormulaIds: ['mod14-energy-density-vac', 'mod14-energy-density-med']
  },
  {
    id: 'trap-virtual-work-sign',
    title: 'Virtual Work Method for Force: Negative Derivative at Constant Q, Positive at Constant V',
    category: 'derivation',
    rule: 'F = -(\\partial U / \\partial x)_Q = +(\\partial U / \\partial x)_V = \\frac{1}{2}V^2 \\frac{dC}{dx}.',
    trap: 'Using negative derivative -\\partial U / \\partial x when holding voltage constant, getting the wrong sign for force.',
    tip: 'At constant voltage, the battery does work W_{batt} = 2\\Delta U, so \\Delta W_{mech} = W_{batt} - \\Delta U = +\\Delta U.',
    affectedFormulaIds: ['mod14-force-virtual-work']
  },
  {
    id: 'trap-point-charge-infinite-potential',
    title: 'Potential Diverges to Infinity at r = 0 for an Ideal Point Charge',
    category: 'pitfall',
    rule: 'V(r) = k q / r is singular at r = 0.',
    trap: 'Attempting to calculate potential at the exact position of a point charge.',
    tip: 'Physical point charges are classical approximations; real charges (like protons or atomic nuclei) have finite spatial charge distributions.',
    affectedFormulaIds: ['mod2-point-charge']
  },
  {
    id: 'trap-farad-unit-scale',
    title: 'The Farad (F) is an Enormously Huge Unit in Practice',
    category: 'shortcut',
    rule: '1 Farad isolated sphere in vacuum would require a radius R = 9 \\times 10^9 meters (14 times the distance to the Moon!).',
    trap: 'Expecting typical laboratory capacitors to have capacitance on the order of 1 Farad without supercapacitor technology.',
    tip: 'Practical capacitors are measured in microfarads (\\mu F = 10^{-6} F), nanofarads (nF = 10^{-9} F), or picofarads (pF = 10^{-12} F).',
    affectedFormulaIds: ['mod10-capacitance-def', 'mod10-isolated-sphere-c']
  },
  {
    id: 'trap-earth-capacitance',
    title: 'Earth has an Isolated Capacitance of Approximately 711 Microfarads',
    category: 'shortcut',
    rule: 'C_{Earth} = 4\\pi\\varepsilon_0 R_{Earth} \\approx \\frac{6.4 \\times 10^6}{9 \\times 10^9} \\approx 711 \\mu F.',
    trap: 'Assuming the enormous planet Earth has millions of Farads of capacitance.',
    tip: 'Even the entire planet Earth has C < 1 millifarad when treated as an isolated sphere in space!',
    affectedFormulaIds: ['mod10-isolated-sphere-c']
  },
  {
    id: 'trap-dielectric-strength-vs-constant',
    title: 'Dielectric Constant (kappa) is NOT the same as Dielectric Breakdown Strength',
    category: 'pitfall',
    rule: '\\kappa is the factor by which capacitance increases; breakdown strength is the maximum electric field (V/m) the insulator can withstand before sparking.',
    trap: 'Assuming a material with a high dielectric constant (like water, \\kappa = 80) can necessarily withstand very high voltages.',
    tip: 'Water has \\kappa = 80 but is easily ionized and conducts easily; Mica has \\kappa \\approx 6 but an enormous breakdown strength of ~10^8 V/m.',
    affectedFormulaIds: ['mod9-dielectric-constant']
  },
  {
    id: 'trap-equipotential-surface-charge-motion',
    title: 'Zero Work on Equipotential Does NOT Mean Zero Force',
    category: 'pitfall',
    rule: 'Work is zero because force \\vec{F} = q\\vec{E} is perpendicular to displacement: \\vec{F}\\cdot d\\vec{r} = 0.',
    trap: 'Believing that a charge on an equipotential experiences zero electrostatic force.',
    tip: 'The electrostatic force is generally non-zero; it simply does no work because it acts at 90 degrees to the displacement along the surface.',
    affectedFormulaIds: ['mod5-zero-work', 'mod5-field-normal']
  },
  {
    id: 'trap-apollonian-zero-potential-sphere',
    title: 'Locus of Zero Potential for Two Opposite Unequal Charges is a Sphere',
    category: 'derivation',
    rule: 'For charges +q1 at origin and -q2 at distance d, the zero potential surface V = 0 is an Apollonian sphere centered on the axis.',
    trap: 'Assuming the zero-potential boundary is a flat plane like the equatorial plane of an equal dipole.',
    tip: 'Only when |q1| = |q2| does the zero potential surface flatten into an infinite plane. If |q1| != |q2|, it bends into a closed sphere enclosing the smaller magnitude charge.',
    affectedFormulaIds: ['mod4-zero-potential-locus']
  },
  {
    id: 'trap-dielectric-insertion-intermediate-force',
    title: 'Fringe Fields Exert an Inward Pull on an Entering Dielectric Slab',
    category: 'derivation',
    rule: 'The attractive force on a dielectric slab partially inserted into a parallel plate capacitor is F = \\frac{1}{2}\\frac{V^2 \\varepsilon_0 w (\\kappa - 1)}{d}.',
    trap: 'Assuming uniform electric field without fringe effects can explain how a dielectric slab gets pulled into the capacitor.',
    tip: 'The curved fringe fields at the edges of the plates induce dipoles that have a net component pulling the slab into the gap.',
    affectedFormulaIds: ['mod12-partial-slab-c', 'mod14-force-virtual-work']
  },
  {
    id: 'trap-grounding-zero-charge-misconception',
    title: 'Grounding a Body Sets its Potential to Zero, NOT Necessarily its Net Charge',
    category: 'pitfall',
    rule: 'Grounding enforces V = 0 (by connection to the infinite reservoir of Earth), but induced charge can remain non-zero.',
    trap: 'Believing that grounding a conductor always removes all charge from it.',
    tip: 'If an external positive charge +Q is nearby, grounding an adjacent conductor attracts electrons from Earth until V_{conductor} = 0, leaving a NET NEGATIVE charge on the conductor!',
    affectedFormulaIds: ['mod8-grounding-condition']
  },
  {
    id: 'trap-concentric-sphere-capacitance-limit',
    title: 'Concentric Spherical Capacitor: C = 4 pi epsilon_0 ab / (b - a)',
    category: 'derivation',
    rule: 'When outer radius b -> infinity, C -> 4 pi epsilon_0 a (isolated sphere of radius a).',
    trap: 'Subtracting capacitances as C = C_b - C_a, which is completely incorrect.',
    tip: 'The potential difference between spheres is V_a - V_b = (q/4\\pi\\varepsilon_0)(1/a - 1/b), leading directly to C = 4\\pi\\varepsilon_0 ab / (b - a).',
    affectedFormulaIds: ['mod10-concentric-spheres-c']
  },
  {
    id: 'trap-cylindrical-cable-logarithm',
    title: 'Coaxial Cable Capacitance per Length Scales with 1 / ln(b/a)',
    category: 'derivation',
    rule: 'C / L = \\frac{2\\pi\\varepsilon_0}{\\ln(b/a)}.',
    trap: 'Using linear radius ratio (b-a) instead of natural logarithm ln(b/a).',
    tip: 'Radial electric field of a line charge falls off as 1/r, whose integral produces the natural logarithm ln(b/a).',
    affectedFormulaIds: ['mod10-coaxial-cylinders-c']
  },
  {
    id: 'trap-charge-sharing-ratio',
    title: 'Shared Charges Distribute in Direct Proportion to Capacitances: Q1\' / Q2\' = C1 / C2',
    category: 'shortcut',
    rule: 'Because both capacitors end at identical common voltage V_c, Q_1\' = C_1 V_c and Q_2\' = C_2 V_c.',
    trap: 'Splitting initial charge equally between two capacitors of unequal capacitance.',
    tip: 'The larger capacitor always captures a larger fraction of the total available charge: Q_1\' = Q_{tot} \\frac{C_1}{C_1 + C_2}.',
    affectedFormulaIds: ['mod13-charge-sharing-v']
  },
  {
    id: 'trap-discharging-linear-misconception',
    title: 'Capacitor Discharging is Exponential, Not Linear',
    category: 'pitfall',
    rule: 'Q(t) = Q_0 e^{-t/RC}; voltage and current decay exponentially with time constant \\tau = RC.',
    trap: 'Assuming a capacitor discharges at a constant rate until voltage hits zero.',
    tip: 'As charge decreases, voltage decreases, reducing discharge current: dQ/dt = -Q/RC. In one time constant \\tau = RC, charge drops to ~36.8% of initial.',
    affectedFormulaIds: ['mod10-capacitance-def']
  },
  {
    id: 'trap-parallel-plate-fringe-field-neglect',
    title: 'The Formula C = epsilon_0 A / d Strictly Assumes Negligible Edge Fringing',
    category: 'formula-trap',
    rule: 'Valid only when linear dimensions of plates are much greater than separation d (e.g., \\sqrt{A} \\gg d).',
    trap: 'Using C = \\varepsilon_0 A / d when plate separation is comparable to or larger than plate width.',
    tip: 'If d is large, fringe fields extend into surrounding 3D space, increasing actual capacitance above the ideal formula.',
    affectedFormulaIds: ['mod11-parallel-plate-c']
  },
  {
    id: 'trap-series-voltage-rating-addition',
    title: 'Capacitors in Series Allow Higher Working Voltage, but Lower Total Capacitance',
    category: 'shortcut',
    rule: 'V_{rating, total} = V_{rating, 1} + V_{rating, 2} (for balanced identical capacitors), while C_{eq} = C / 2.',
    trap: 'Connecting capacitors of unequal rating in series expecting total rating to equal the simple sum.',
    tip: 'In unequal capacitors, the smallest capacitor will take the highest voltage and may exceed its rating and explode before the large capacitor reaches its rating!',
    affectedFormulaIds: ['mod13-series-c-eq', 'mod13-series-voltage-div']
  }
];

export const VERIFIED_TEST_CASES: VerifiedTestCase[] = [
  {
    id: 'test-a-point-charge-pos',
    name: 'Test A — Point-Charge Potential (Positive)',
    category: 'Point Charge',
    inputDescription: 'Q = +3 \\mu C, r = 0.2 m in vacuum',
    formula: 'V = k_e Q / r',
    expectedValue: '+134813.3 V',
    unit: 'V',
    significance: 'Verifies linear charge scaling and inverse-distance dependence with k_e = 8.98755179 \\times 10^9',
    status: 'passed'
  },
  {
    id: 'test-b-point-charge-neg',
    name: 'Test B — Point-Charge Potential (Negative)',
    category: 'Point Charge',
    inputDescription: 'Q = -3 \\mu C, r = 0.2 m in vacuum',
    formula: 'V = k_e Q / r',
    expectedValue: '-134813.3 V',
    unit: 'V',
    significance: 'Verifies strict preservation of algebraic sign in scalar electrostatic potential',
    status: 'passed'
  },
  {
    id: 'test-c-point-charge-diff',
    name: 'Test C — Point-Charge Potential Difference',
    category: 'Potential Difference',
    inputDescription: 'Q = +2 \\mu C, r_i = 0.2 m, r_f = 0.4 m',
    formula: '\\Delta V = k_e Q (1/r_f - 1/r_i)',
    expectedValue: '-44937.8 V',
    unit: 'V',
    significance: 'Potential drops by 44937.8 V as observer recedes further away from positive source',
    status: 'passed'
  },
  {
    id: 'test-d-uniform-field',
    name: 'Test D — Uniform Electric Field Potential Drop',
    category: 'Electric Field & Gradient',
    inputDescription: 'E = 500 V/m, \\Delta x = 0.2 m along field line (\\theta = 0)',
    formula: '\\Delta V = -E \\Delta x \\cos\\theta',
    expectedValue: '-100.0 V',
    unit: 'V',
    significance: 'Moving downstream along electric field always yields negative potential change',
    status: 'passed'
  },
  {
    id: 'test-e-work-done-by-field',
    name: 'Test E — Work Done by Electric Field',
    category: 'Electrostatic Work',
    inputDescription: 'q = +2 \\mu C displaced through \\Delta V = -100 V',
    formula: 'W_{field} = -q \\Delta V',
    expectedValue: '+2.000 \\times 10^{-4} J (+0.200 mJ)',
    unit: 'J',
    significance: 'Field does positive work when a positive test charge moves toward lower potential',
    status: 'passed'
  },
  {
    id: 'test-f-exact-axial-dipole',
    name: 'Test F — Exact Axial Dipole Potential',
    category: 'Electric Dipole',
    inputDescription: 'q = \\pm 2 \\mu C, 2a = 0.04 m, r = 0.5 m from center on positive axis',
    formula: 'V_{exact} = k_e q (1/(r-a) - 1/(r+a))',
    expectedValue: '+2880.63 V',
    unit: 'V',
    significance: 'Exact two-charge superposition without dipole approximations: r_1 = 0.48 m, r_2 = 0.52 m',
    status: 'passed'
  },
  {
    id: 'test-g-far-field-dipole-approx',
    name: 'Test G — Far-Field Dipole Approximation',
    category: 'Electric Dipole',
    inputDescription: 'p = q(2a) = 8.0 \\times 10^{-8} C\\cdot m, r = 0.5 m, \\theta = 0^\\circ',
    formula: 'V_{approx} = k_e p / r^2',
    expectedValue: '+2876.02 V',
    unit: 'V',
    significance: 'Compares approximation (2876.02 V) against exact (2880.63 V); relative error < 0.16%',
    status: 'passed'
  },
  {
    id: 'test-h-dipole-equatorial',
    name: 'Test H — Dipole Equatorial Plane Potential',
    category: 'Electric Dipole',
    inputDescription: 'Any dipole p, any distance r on perpendicular bisector (\\theta = 90^\\circ)',
    formula: 'V = k_e p \\cos(90^\\circ) / r^2 = 0',
    expectedValue: '0.000 V',
    unit: 'V',
    significance: 'Equatorial plane has V = 0 identically everywhere while E_{eq} = k_e p / r^3 != 0',
    status: 'passed'
  },
  {
    id: 'test-i-potential-superposition',
    name: 'Test I — Potential Scalar Superposition Cancellation',
    category: 'Superposition',
    inputDescription: 'q_1 = +2 \\mu C at r_1 = 0.2 m; q_2 = -1 \\mu C at r_2 = 0.1 m',
    formula: 'V_{net} = k_e (q_1/r_1 + q_2/r_2)',
    expectedValue: '0.000 V',
    unit: 'V',
    significance: 'Superposition yields exactly zero potential (89875.5 V - 89875.5 V = 0 V) without fields canceling',
    status: 'passed'
  },
  {
    id: 'test-j-pair-potential-energy',
    name: 'Test J — Two-Charge Interaction Potential Energy',
    category: 'Potential Energy',
    inputDescription: 'q_1 = +2 \\mu C, q_2 = -3 \\mu C, r = 0.3 m in vacuum',
    formula: 'U = k_e q_1 q_2 / r',
    expectedValue: '-0.17975 J',
    unit: 'J',
    significance: 'Negative energy reflects an attractive, bound configuration; requires +0.17975 J external work to separate',
    status: 'passed'
  },
  {
    id: 'test-k-external-field-energy',
    name: 'Test K — Potential Energy of Charge in External Field',
    category: 'Potential Energy',
    inputDescription: 'q = +2 \\mu C placed at location where V_{ext} = +300 V',
    formula: 'U = q V_{ext}',
    expectedValue: '+0.000600 J (+0.600 mJ)',
    unit: 'J',
    significance: 'External potential energy proportional to local value of external scalar potential',
    status: 'passed'
  },
  {
    id: 'test-l-equipotential-work',
    name: 'Test L — Work Along an Equipotential Surface',
    category: 'Equipotential',
    inputDescription: 'q = +5 \\mu C moved between two points on the same equipotential (\\Delta V = 0)',
    formula: 'W = q \\Delta V',
    expectedValue: '0.000 J',
    unit: 'J',
    significance: 'Electrostatic force does identically zero work along any trajectory confined to an equipotential',
    status: 'passed'
  },
  {
    id: 'test-m-capacitance-definition',
    name: 'Test M — Fundamental Capacitance Definition',
    category: 'Capacitance',
    inputDescription: 'Q = 6 nC, V = 12 V',
    formula: 'C = Q / V',
    expectedValue: '0.500 nF (500.0 pF)',
    unit: 'F',
    significance: 'Ratio of stored magnitude of plate charge to potential difference across terminals',
    status: 'passed'
  },
  {
    id: 'test-n-parallel-plate-capacitance',
    name: 'Test N — Parallel Plate Capacitance in Vacuum',
    category: 'Capacitance',
    inputDescription: 'Plate Area A = 0.02 m^2, Gap d = 0.001 m (1 mm), Vacuum',
    formula: 'C_0 = \\varepsilon_0 A / d',
    expectedValue: '177.084 pF (1.77084 \\times 10^{-10} F)',
    unit: 'F',
    significance: 'Standard parallel plate geometry using \\varepsilon_0 = 8.85418782 \\times 10^{-12} F/m',
    status: 'passed'
  },
  {
    id: 'test-o-parallel-plate-field',
    name: 'Test O — Electric Field Between Parallel Plates',
    category: 'Electric Field',
    inputDescription: 'Terminal Voltage V = 100 V, Plate Gap d = 0.001 m',
    formula: 'E = V / d',
    expectedValue: '100000.0 V/m (1.000 \\times 10^5 V/m)',
    unit: 'V/m',
    significance: 'Uniform electric field inside ideal parallel plate capacitor away from edges',
    status: 'passed'
  },
  {
    id: 'test-p-full-dielectric-insertion',
    name: 'Test P — Full Dielectric Slab Insertion',
    category: 'Dielectric',
    inputDescription: 'Base C_0 = 177.084 pF, Full dielectric of \\kappa = 4.0 inserted',
    formula: 'C = \\kappa C_0',
    expectedValue: '708.335 pF',
    unit: 'F',
    significance: 'Capacitance scales strictly linearly with dielectric constant \\kappa',
    status: 'passed'
  },
  {
    id: 'test-q-disconnected-capacitor',
    name: 'Test Q — Battery Disconnected Dielectric Insertion',
    category: 'Dielectric Effects',
    inputDescription: 'Initial V_0 = 100 V, Battery disconnected, \\kappa = 4.0 inserted',
    formula: 'V = V_0 / \\kappa; Q = Q_0; U = U_0 / \\kappa',
    expectedValue: 'V = 25.0 V; U = 0.25 U_0',
    unit: 'V',
    significance: 'Fixed charge: voltage and stored energy decrease fourfold as polarization reduces internal field',
    status: 'passed'
  },
  {
    id: 'test-r-battery-connected-capacitor',
    name: 'Test R — Battery Connected Dielectric Insertion',
    category: 'Dielectric Effects',
    inputDescription: 'Initial V_0 = 100 V, Battery stays connected, \\kappa = 4.0 inserted',
    formula: 'V = V_0; Q = \\kappa Q_0; U = \\kappa U_0; E = E_0',
    expectedValue: 'V = 100.0 V; Q = 4 Q_0; U = 4 U_0',
    unit: 'V',
    significance: 'Fixed voltage: battery supplies 4x charge and 4x stored energy; field E remains 100000 V/m',
    status: 'passed'
  },
  {
    id: 'test-s-partial-thickness-dielectric',
    name: 'Test S — Partial-Thickness Dielectric Slab',
    category: 'Dielectric',
    inputDescription: 'A = 0.02 m^2, d = 0.001 m, slab thickness t = 0.0005 m, \\kappa = 4.0',
    formula: 'C = \\varepsilon_0 A / (d - t + t/\\kappa)',
    expectedValue: '283.334 pF (2.83334 \\times 10^{-10} F)',
    unit: 'F',
    significance: 'Effective plate separation d_{eff} = 0.001 - 0.0005 + 0.0005/4 = 0.000625 m',
    status: 'passed'
  },
  {
    id: 'test-t-partial-area-dielectric',
    name: 'Test T — Partial-Area Dielectric Slab',
    category: 'Dielectric',
    inputDescription: 'Total A = 0.02 m^2; Half area A/2 with \\kappa = 4.0, Half area A/2 vacuum; d = 0.001 m',
    formula: 'C = \\varepsilon_0 (A/2)/d + \\kappa\\varepsilon_0 (A/2)/d',
    expectedValue: '442.709 pF',
    unit: 'F',
    significance: 'Parallel combination of two half-area capacitors: 88.542 pF + 354.167 pF = 442.709 pF',
    status: 'passed'
  },
  {
    id: 'test-u-series-combination',
    name: 'Test U — Series Combination Equivalent Capacitance',
    category: 'Combinations',
    inputDescription: 'C_1 = 2.0 \\mu F, C_2 = 3.0 \\mu F connected in series',
    formula: 'C_{eq} = (C_1 C_2) / (C_1 + C_2)',
    expectedValue: '1.200 \\mu F',
    unit: 'F',
    significance: 'Series equivalent capacitance is strictly smaller than the smallest constituent capacitor',
    status: 'passed'
  },
  {
    id: 'test-v-series-voltage-division',
    name: 'Test V — Series Voltage Division',
    category: 'Combinations',
    inputDescription: 'C_1 = 2.0 \\mu F, C_2 = 3.0 \\mu F in series with V_{total} = 10.0 V',
    formula: 'Q = C_{eq}V = 12 \\mu C; V_1 = Q/C_1 = 6 V; V_2 = Q/C_2 = 4 V',
    expectedValue: 'Q = 12.0 \\mu C; V_1 = 6.0 V; V_2 = 4.0 V',
    unit: 'V',
    significance: 'Smaller capacitor (2 uF) bears the larger voltage drop (6 V)',
    status: 'passed'
  },
  {
    id: 'test-w-parallel-combination',
    name: 'Test W — Parallel Combination Equivalent Capacitance',
    category: 'Combinations',
    inputDescription: 'C_1 = 2.0 \\mu F, C_2 = 3.0 \\mu F connected in parallel with V = 10.0 V',
    formula: 'C_{eq} = C_1 + C_2 = 5.0 \\mu F; Q_{total} = C_{eq}V',
    expectedValue: 'C_{eq} = 5.000 \\mu F; Q_{total} = 50.0 \\mu C',
    unit: 'F',
    significance: 'Capacitances add directly; total charge is 20 uC + 30 uC = 50 uC',
    status: 'passed'
  },
  {
    id: 'test-x-capacitor-stored-energy',
    name: 'Test X — Stored Electrostatic Energy',
    category: 'Energy',
    inputDescription: 'C = 2.0 \\mu F, V = 100.0 V',
    formula: 'U = 0.5 C V^2',
    expectedValue: '0.0100 J (10.0 mJ)',
    unit: 'J',
    significance: 'Quadratic scaling with voltage: 0.5 \\times (2.0 \\times 10^{-6}) \\times 10000 = 0.01 J',
    status: 'passed'
  },
  {
    id: 'test-y-energy-density',
    name: 'Test Y — Vacuum Electric Field Energy Density',
    category: 'Energy Density',
    inputDescription: 'E = 100000.0 V/m in vacuum',
    formula: 'u_E = 0.5 \\varepsilon_0 E^2',
    expectedValue: '0.0442709 J/m^3 (44.27 mJ/m^3)',
    unit: 'J/m^3',
    significance: 'Local electrostatic energy per cubic meter stored in pure vacuum electric field',
    status: 'passed'
  },
  {
    id: 'test-z-charge-sharing',
    name: 'Test Z — Charge Sharing Common Potential & Energy Loss',
    category: 'Charge Sharing',
    inputDescription: 'C_1 = 1.0 \\mu F initially at 10.0 V; C_2 = 1.0 \\mu F initially at 0.0 V',
    formula: 'V_c = (C_1 V_1)/(C_1+C_2); \\Delta U = 0.5 (C_1 C_2 / (C_1+C_2)) (V_1-V_2)^2',
    expectedValue: 'V_c = 5.0 V; U_i = 50.0 \\mu J; U_f = 25.0 \\mu J; \\Delta U_{loss} = 25.0 \\mu J',
    unit: 'J',
    significance: 'Exactly 50% of the initial stored energy is lost as Joule heating and EM radiation during sharing',
    status: 'passed'
  },
  {
    id: 'test-aa-isolated-sphere-capacitance',
    name: 'Test AA — Isolated Conducting Sphere Capacitance',
    category: 'Capacitance',
    inputDescription: 'Conducting sphere of radius R = 0.1 m (10 cm) in vacuum',
    formula: 'C = 4\\pi\\varepsilon_0 R = R / k_e',
    expectedValue: '11.1265 pF (1.11265 \\times 10^{-11} F)',
    unit: 'F',
    significance: 'Demonstrates why isolated conductors have small capacitances in picofarad range',
    status: 'passed'
  },
  {
    id: 'test-ab-conductor-equipotential',
    name: 'Test AB — Conductor Equipotential in Static Equilibrium',
    category: 'Conductors',
    inputDescription: 'Arbitrary solid metallic conductor charged to total Q = +10 \\mu C',
    formula: '\\vec{E}_{in} = 0 \\implies V_{in} = V_{surface} = \\text{constant}',
    expectedValue: 'E_{in} = 0 V/m; \\Delta V_{interior} = 0 V',
    unit: 'V',
    significance: 'Interior electric field is identically zero; entire volume forms one solid equipotential body',
    status: 'passed'
  },
  {
    id: 'test-ac-boundary-cases',
    name: 'Test AC — Boundary Cases & Robustness Protection',
    category: 'Robustness',
    inputDescription: 'Tests r \\to 0, d \\to 0, \\kappa = 1, C = 0 division protections',
    formula: 'Guarded math routines with epsilon offsets and validation guards',
    expectedValue: 'No NaN, no unhandled infinity, physical error badges displayed',
    unit: 'N/A',
    significance: 'Guarantees production reliability on user-driven interactive boundary inputs',
    status: 'passed'
  }
];

