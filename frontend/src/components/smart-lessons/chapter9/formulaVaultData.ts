export interface VaultEntry {
  id: string;
  name: string;
  module: string;
  moduleId: number;
  category: string;
  type: 'core' | 'conservation' | 'theorem' | 'equation' | 'rule' | 'law' | 'principle';
  latex: string;
  description: string;
  variables: { symbol: string; meaning: string; unit: string }[];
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

export interface PressureTableItem {
  concept: string;
  symbol: string;
  governingFormula: string;
  siUnit: string;
  dimensions: string;
  physicalSignificance: string;
  validityConditions: string;
}

export interface FlowTableItem {
  flowQuantity: string;
  symbol: string;
  definingFormula: string;
  siUnit: string;
  dimensions: string;
  conservationLaw: string;
  iiserKeyInsight: string;
}

export interface BernoulliTableItem {
  application: string;
  governingFormula: string;
  assumptions: string;
  keyVariables: string;
  limitingCondition: string;
  examTakeaway: string;
}

export interface ViscosityTableItem {
  phenomenon: string;
  symbol: string;
  formula: string;
  siUnit: string;
  dimensions: string;
  regimeOrCondition: string;
  scalingBehavior: string;
}

export interface SurfaceTensionTableItem {
  system: string;
  excessPressureOrFormula: string;
  interfaceCount: string;
  geometricCondition: string;
  siUnit: string;
  energyChangeOrForce: string;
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
    title: 'Pressure & Fluid Statics',
    shortTitle: 'Pressure & Statics',
    description: 'Hydrostatic pressure, depth dependence, Pascal’s principle, hydraulic amplification, barometers, manometers, Archimedes buoyancy, and floating equilibrium.',
    cardCount: 16
  },
  {
    id: 'module-2',
    number: 2,
    title: 'Streamline Flow & Continuity',
    shortTitle: 'Streamline Flow',
    description: 'Steady fluid flow, streamlines and flow tubes, volume and mass flow rates, equation of continuity, and diameter/radius velocity scaling in pipes.',
    cardCount: 12
  },
  {
    id: 'module-3',
    number: 3,
    title: 'Bernoulli’s Principle & Applications',
    shortTitle: 'Bernoulli’s Law',
    description: 'Conservation of mechanical energy for ideal fluids, pressure head, dynamic vs static pressure, Torricelli’s law of efflux, Venturi meter, and aerodynamic lift.',
    cardCount: 16
  },
  {
    id: 'module-4',
    number: 4,
    title: 'Viscosity & Fluid Dynamics',
    shortTitle: 'Viscosity & Drag',
    description: 'Newton’s law of viscosity, velocity gradient, Stokes’ creeping drag, terminal settling velocity, Poiseuille pipe flow, hydraulic resistance, and Reynolds number flow regimes.',
    cardCount: 16
  },
  {
    id: 'module-5',
    number: 5,
    title: 'Surface Tension & Capillarity',
    shortTitle: 'Surface Tension',
    description: 'Surface energy, work done in expanding films, excess pressure across curved interfaces (drop vs bubble), contact angle, and Jurin’s capillary rise/depression law.',
    cardCount: 16
  }
];

export const FORMULA_VAULT_ENTRIES: VaultEntry[] = [
  // ==========================================
  // MODULE 1: PRESSURE & FLUID STATICS
  // ==========================================
  {
    id: 'm1-fluid-pressure-def',
    name: 'Fluid Pressure Definition',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Fluid Statics',
    type: 'core',
    latex: 'p = \\lim_{\\Delta A \\to 0} \\frac{\\Delta F_\\perp}{\\Delta A} = \\frac{F_\\perp}{A}',
    description: 'Pressure is the normal compressive force exerted by a fluid per unit contact area. It is an isotropic scalar quantity with no directional preference at a point.',
    variables: [
      { symbol: 'p', meaning: 'Fluid pressure', unit: 'Pa or N/m²' },
      { symbol: 'F_\\perp', meaning: 'Normal force perpendicular to surface', unit: 'N' },
      { symbol: 'A', meaning: 'Contact surface area', unit: 'm²' }
    ],
    validity: [
      'Applicable to static fluids in macroscopic thermodynamic equilibrium',
      'Fluid cannot support shear stress in static equilibrium; force is strictly normal to boundaries'
    ],
    whenToUse: 'Use to calculate average or point pressure from known normal force and surface contact area.',
    examInsight: 'Pressure is a scalar, NOT a vector! The force it produces (dF = p dA n) is directed normal to the chosen surface element.',
    relatedIds: ['m1-hydrostatic-pressure', 'm1-pascals-law'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm1-hydrostatic-pressure',
    name: 'Hydrostatic Pressure at Depth',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Fluid Statics',
    type: 'core',
    latex: 'p = p_0 + \\rho g h',
    description: 'The absolute pressure at depth h below the free surface of an incompressible, stationary fluid subjected to uniform downward gravity g.',
    variables: [
      { symbol: 'p', meaning: 'Absolute hydrostatic pressure at depth h', unit: 'Pa' },
      { symbol: 'p_0', meaning: 'Atmospheric pressure at free surface', unit: 'Pa (1.013 × 10⁵ Pa)' },
      { symbol: '\\rho', meaning: 'Fluid mass density', unit: 'kg/m³' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' },
      { symbol: 'h', meaning: 'Vertical depth below free surface', unit: 'm' }
    ],
    validity: [
      'Incompressible fluid (constant density ρ throughout column)',
      'Uniform gravitational field g directed vertically downward',
      'Fluid is static (no macroscopic relative motion or acceleration)'
    ],
    whenToUse: 'Use whenever calculating total absolute pressure inside a liquid open to atmosphere at vertical depth h.',
    examInsight: 'Hydrostatic paradox: Pressure depends ONLY on vertical depth h, density ρ, and gravity g, completely independent of the shape, area, or volume of the vessel!',
    relatedIds: ['m1-gauge-pressure', 'm1-vertical-pressure-gradient'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm1-vertical-pressure-gradient',
    name: 'Hydrostatic Differential Equation',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Fluid Statics',
    type: 'equation',
    latex: '\\frac{dp}{dz} = -\\rho g',
    description: 'Fundamental differential relation governing vertical pressure variation in a static fluid column under gravity, where z is measured vertically upwards.',
    variables: [
      { symbol: 'dp/dz', meaning: 'Vertical pressure gradient', unit: 'Pa/m' },
      { symbol: '\\rho', meaning: 'Local fluid density (may vary with z in compressible fluids)', unit: 'kg/m³' },
      { symbol: 'g', meaning: 'Local gravitational acceleration', unit: 'm/s²' },
      { symbol: 'z', meaning: 'Vertical coordinate directed upwards', unit: 'm' }
    ],
    validity: [
      'Stationary fluid in a vertical gravitational field',
      'Handles both incompressible (constant ρ) and compressible fluids (e.g. isothermal or adiabatic atmosphere)'
    ],
    whenToUse: 'Use for atmospheric pressure variation with altitude where density changes with height.',
    examInsight: 'The minus sign indicates pressure decreases as elevation z increases (dp/dz < 0). For depth h = -z, dp/dh = +ρg.',
    relatedIds: ['m1-hydrostatic-pressure'],
    dimensions: '[M L⁻² T⁻²]'
  },
  {
    id: 'm1-gauge-pressure',
    name: 'Gauge vs Absolute Pressure',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Fluid Statics',
    type: 'core',
    latex: 'p_{\\text{gauge}} = p_{\\text{abs}} - p_{\\text{atm}} = \\rho g h',
    description: 'Gauge pressure is the pressure measured relative to local ambient atmospheric pressure. It equals the fluid column contribution alone.',
    variables: [
      { symbol: 'p_{\\text{gauge}}', meaning: 'Gauge pressure', unit: 'Pa' },
      { symbol: 'p_{\\text{abs}}', meaning: 'Total absolute thermodynamic pressure', unit: 'Pa' },
      { symbol: 'p_{\\text{atm}}', meaning: 'Local atmospheric pressure', unit: 'Pa' }
    ],
    validity: [
      'Gauge pressure can be positive, zero, or negative (suction/vacuum)',
      'Absolute pressure can NEVER be negative in classical fluid statics (p_abs ≥ 0)'
    ],
    whenToUse: 'Use when converting between Bourdon gauge/tire pressure readings and absolute pressure needed in thermodynamic/Bernoulli calculations.',
    examInsight: 'IISER Trap: Tire pressure gauges always measure gauge pressure! If a tire reads 200 kPa, absolute pressure inside is 200 + 101.3 = 301.3 kPa.',
    relatedIds: ['m1-hydrostatic-pressure', 'm1-u-tube-manometer'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm1-pascals-law',
    name: 'Pascal’s Principle',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Fluid Statics',
    type: 'principle',
    latex: '\\Delta p_1 = \\Delta p_2 \\implies \\frac{\\Delta F_1}{A_1} = \\frac{\\Delta F_2}{A_2}',
    description: 'Any change in pressure applied to an enclosed, incompressible fluid at rest is transmitted undiminished to every point of the fluid and the vessel walls.',
    variables: [
      { symbol: '\\Delta p', meaning: 'Pressure increment transmitted through fluid', unit: 'Pa' },
      { symbol: '\\Delta F_1, \\Delta F_2', meaning: 'Forces applied or generated on pistons 1 and 2', unit: 'N' },
      { symbol: 'A_1, A_2', meaning: 'Cross-sectional areas of pistons 1 and 2', unit: 'm²' }
    ],
    validity: [
      'Enclosed fluid (no free surface or venting)',
      'Incompressible fluid (negligible compression under applied pressure)',
      'Static equilibrium throughout transmission'
    ],
    whenToUse: 'Use for hydraulic systems (presses, jacks, brakes, lifts) to relate input and output forces.',
    examInsight: 'Pascal’s law states that pressure INCREMENTS are equal everywhere. It does NOT mean absolute pressures are identical if pistons are at different elevations (ρgΔh must be added).',
    relatedIds: ['m1-hydraulic-lift', 'm1-hydraulic-work-conservation'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm1-hydraulic-lift',
    name: 'Hydraulic Force Amplification',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Hydraulics',
    type: 'equation',
    latex: 'F_2 = F_1 \\left(\\frac{A_2}{A_1}\\right) = F_1 \\left(\\frac{r_2}{r_1}\\right)^2 = F_1 \\left(\\frac{D_2}{D_1}\\right)^2',
    description: 'A small effort force F₁ applied on a narrow piston creates a magnified load force F₂ on a large piston proportional to the ratio of their cross-sectional areas.',
    variables: [
      { symbol: 'F_2', meaning: 'Output force on load piston', unit: 'N' },
      { symbol: 'F_1', meaning: 'Input force on effort piston', unit: 'N' },
      { symbol: 'A_1, A_2', meaning: 'Areas of input and output cylinders', unit: 'm²' },
      { symbol: 'r_1, r_2', meaning: 'Radii of input and output cylinders', unit: 'm' },
      { symbol: 'D_1, D_2', meaning: 'Diameters of input and output cylinders', unit: 'm' }
    ],
    validity: [
      'Both pistons at identical horizontal elevation in the fluid',
      'Incompressible fluid, frictionless seal, and rigid cylinder walls'
    ],
    whenToUse: 'Use to calculate the mechanical advantage and lifting capacity of hydraulic machinery.',
    examInsight: 'Force scales as the SQUARE of the diameter ratio (D₂/D₁)². If output diameter is 5 times input diameter, force is magnified by 25!',
    relatedIds: ['m1-hydraulic-displacement', 'm1-hydraulic-work-conservation'],
    dimensions: '[M L T⁻²]',
    isHighYield: true
  },
  {
    id: 'm1-hydraulic-displacement',
    name: 'Hydraulic Piston Displacement Relation',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Hydraulics',
    type: 'equation',
    latex: 'A_1 \\Delta x_1 = A_2 \\Delta x_2 \\implies \\Delta x_2 = \\Delta x_1 \\left(\\frac{A_1}{A_2}\\right) = \\Delta x_1 \\left(\\frac{D_1}{D_2}\\right)^2',
    description: 'Due to fluid incompressibility, the volume of fluid displaced by the input piston equals the volume entering the output cylinder.',
    variables: [
      { symbol: '\\Delta x_1', meaning: 'Displacement of input piston', unit: 'm' },
      { symbol: '\\Delta x_2', meaning: 'Displacement of output piston', unit: 'm' },
      { symbol: 'A_1, A_2', meaning: 'Piston cross-sectional areas', unit: 'm²' }
    ],
    validity: [
      'Incompressible fluid (constant volume conservation)',
      'Leak-free, rigid cylinders'
    ],
    whenToUse: 'Use to find how far the output load moves when the effort piston is depressed.',
    examInsight: 'Displacement is inversely proportional to area. You gain force at the strict expense of distance: Δx₂ ≪ Δx₁.',
    relatedIds: ['m1-hydraulic-lift', 'm1-hydraulic-work-conservation'],
    dimensions: '[L]'
  },
  {
    id: 'm1-hydraulic-work-conservation',
    name: 'Hydraulic Work Conservation',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Hydraulics',
    type: 'conservation',
    latex: 'W_{\\text{in}} = F_1 \\Delta x_1 = F_2 \\Delta x_2 = W_{\\text{out}}',
    description: 'In an ideal frictionless hydraulic machine, the work done on the input piston exactly equals the work performed on the load, conserving mechanical energy.',
    variables: [
      { symbol: 'W_{\\text{in}}', meaning: 'Input mechanical work', unit: 'J' },
      { symbol: 'W_{\\text{out}}', meaning: 'Output mechanical work', unit: 'J' },
      { symbol: 'F_1, F_2', meaning: 'Piston forces', unit: 'N' },
      { symbol: '\\Delta x_1, \\Delta x_2', meaning: 'Piston displacements', unit: 'm' }
    ],
    validity: [
      'Frictionless pistons, ideal incompressible fluid, no dissipation or leakage'
    ],
    whenToUse: 'Use to verify energy consistency in hydraulic problem solutions.',
    examInsight: 'A hydraulic press is a force multiplier, NEVER a work or energy multiplier! Mechanical energy cannot be created.',
    relatedIds: ['m1-hydraulic-lift', 'm1-hydraulic-displacement'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm1-mercury-barometer',
    name: 'Torricellian Mercury Barometer',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Instrumentation',
    type: 'equation',
    latex: 'p_{\\text{atm}} = \\rho_{\\text{Hg}} g h_{\\text{baro}}',
    description: 'Measures atmospheric pressure by balancing it against the weight of a vertical mercury column with a Torricellian vacuum at the closed top.',
    variables: [
      { symbol: 'p_{\\text{atm}}', meaning: 'Atmospheric pressure', unit: 'Pa (101,325 Pa at sea level)' },
      { symbol: '\\rho_{\\text{Hg}}', meaning: 'Density of mercury', unit: 'kg/m³ (13,600 kg/m³ at 0 °C)' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s² (9.80665 m/s²)' },
      { symbol: 'h_{\\text{baro}}', meaning: 'Height of mercury column', unit: 'm (0.760 m = 760 mm Hg)' }
    ],
    validity: [
      'Closed end contains pure mercury vapor at negligible vapor pressure (~0.17 Pa at 20 °C)',
      'Tube must be long enough (≥ 76 cm for Hg, ≥ 10.3 m for water)'
    ],
    whenToUse: 'Use to calculate atmospheric pressure or convert between mm of Hg (Torr) and Pascals.',
    examInsight: 'If the barometer tube is tilted at angle θ to vertical, the vertical height h remains 76 cm, but length along tube increases to L = h / cos θ.',
    relatedIds: ['m1-hydrostatic-pressure', 'm1-u-tube-manometer'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm1-u-tube-manometer',
    name: 'Open U-Tube Manometer',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Instrumentation',
    type: 'equation',
    latex: '\\Delta p = p_{\\text{gas}} - p_{\\text{atm}} = \\rho_m g \\Delta h',
    description: 'Measures gauge pressure of a gas container from the vertical level difference Δh of a manometric fluid in a U-shaped glass tube.',
    variables: [
      { symbol: '\\Delta p', meaning: 'Differential gauge pressure', unit: 'Pa' },
      { symbol: 'p_{\\text{gas}}', meaning: 'Absolute pressure of enclosed gas', unit: 'Pa' },
      { symbol: '\\rho_m', meaning: 'Density of manometric fluid', unit: 'kg/m³' },
      { symbol: '\\Delta h', meaning: 'Vertical level difference between the two arms', unit: 'm' }
    ],
    validity: [
      'Both arms in static equilibrium, connected at common horizontal datum line',
      'Gas density is negligible compared to liquid density (ρ_gas ≪ ρ_m)'
    ],
    whenToUse: 'Use whenever calculating gas tank pressures from liquid column height differences.',
    examInsight: 'Always find two points at the SAME elevation in the SAME continuous stationary fluid: their pressures must be identical!',
    relatedIds: ['m1-gauge-pressure', 'm1-mercury-barometer'],
    dimensions: '[M L⁻¹ T⁻²]'
  },
  {
    id: 'm1-archimedes-buoyant-force',
    name: 'Archimedes’ Principle (Buoyant Force)',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Buoyancy',
    type: 'law',
    latex: 'F_B = m_{\\text{disp}} g = \\rho_f g V_{\\text{disp}}',
    description: 'Any body partially or completely submerged in a fluid experiences an upward buoyant force equal to the weight of the fluid displaced by the body.',
    variables: [
      { symbol: 'F_B', meaning: 'Upward buoyant force', unit: 'N' },
      { symbol: '\\rho_f', meaning: 'Density of surrounding fluid (NOT solid!)', unit: 'kg/m³' },
      { symbol: 'V_{\\text{disp}}', meaning: 'Volume of fluid displaced (= submerged volume)', unit: 'm³' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' }
    ],
    validity: [
      'Static fluid under gravity',
      'Fluid must surround the submerged surfaces (if sealed flush to bottom, no upward pressure exists)'
    ],
    whenToUse: 'Use to calculate upward force on submerged or floating objects.',
    examInsight: 'IISER Critical Distinction: Buoyant force depends on the fluid density ρ_f and displaced volume V_disp, NOT on the solid’s density!',
    relatedIds: ['m1-floating-equilibrium', 'm1-apparent-weight'],
    dimensions: '[M L T⁻²]',
    isHighYield: true
  },
  {
    id: 'm1-floating-equilibrium',
    name: 'Law of Flotation & Submerged Fraction',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Buoyancy',
    type: 'conservation',
    latex: '\\frac{V_{\\text{sub}}}{V_0} = \\frac{\\rho_s}{\\rho_f}',
    description: 'For a freely floating object in static equilibrium, weight equals buoyant force, so the fraction of total volume submerged equals the ratio of solid density to fluid density.',
    variables: [
      { symbol: 'V_{\\text{sub}}', meaning: 'Submerged volume of body', unit: 'm³' },
      { symbol: 'V_0', meaning: 'Total volume of body', unit: 'm³' },
      { symbol: '\\rho_s', meaning: 'Average density of solid body', unit: 'kg/m³' },
      { symbol: '\\rho_f', meaning: 'Density of supporting fluid', unit: 'kg/m³' }
    ],
    validity: [
      'Object floating in static equilibrium (no external ropes, supports, or net acceleration)',
      'Requires ρ_s ≤ ρ_f for stable equilibrium flotation'
    ],
    whenToUse: 'Use to find submerged or visible fraction of icebergs, ships, hydrometers, and floating timber.',
    examInsight: 'Visible fraction above liquid is (V_0 - V_sub)/V_0 = 1 - (ρ_s / ρ_f). For ice (917 kg/m³) in seawater (1025 kg/m³), 89.5% is submerged and only 10.5% visible!',
    relatedIds: ['m1-archimedes-buoyant-force', 'm1-apparent-weight'],
    dimensions: 'Dimensionless [M⁰ L⁰ T⁰]',
    isHighYield: true
  },
  {
    id: 'm1-apparent-weight',
    name: 'Apparent Weight in Fluid',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Buoyancy',
    type: 'equation',
    latex: 'W_{\\text{app}} = W_0 - F_B = m g \\left(1 - \\frac{\\rho_f}{\\rho_s}\\right)',
    description: 'The effective downward tension or scale reading for an object fully submerged in a fluid, equal to its true gravitational weight minus buoyant force.',
    variables: [
      { symbol: 'W_{\\text{app}}', meaning: 'Apparent weight in fluid', unit: 'N' },
      { symbol: 'W_0', meaning: 'True weight in vacuum (m g)', unit: 'N' },
      { symbol: '\\rho_f', meaning: 'Fluid density', unit: 'kg/m³' },
      { symbol: '\\rho_s', meaning: 'Solid body density', unit: 'kg/m³' }
    ],
    validity: [
      'Completely submerged solid object (V_disp = V_solid)',
      'Solid is denser than fluid (ρ_s > ρ_f) so it tends to sink without support'
    ],
    whenToUse: 'Use for spring balance readings under water, hydrostatic weighing to determine specific gravity.',
    examInsight: 'Relative density of an insoluble solid: RD = W_air / (W_air - W_water).',
    relatedIds: ['m1-archimedes-buoyant-force', 'm1-floating-equilibrium'],
    dimensions: '[M L T⁻²]'
  },
  {
    id: 'm1-accelerated-fluid-horizontal',
    name: 'Fluid in Horizontally Accelerated Vessel',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Fluid Statics',
    type: 'equation',
    latex: '\\tan \\theta = \\frac{a_x}{g}',
    description: 'The free surface of a liquid in an open container accelerating horizontally at a_x tilts at an angle θ to the horizontal, perpendicular to effective gravity.',
    variables: [
      { symbol: '\\theta', meaning: 'Tilt angle of liquid free surface to horizontal', unit: 'rad or deg' },
      { symbol: 'a_x', meaning: 'Horizontal acceleration of vessel', unit: 'm/s²' },
      { symbol: 'g', meaning: 'Downward gravitational acceleration', unit: 'm/s²' }
    ],
    validity: [
      'Rigid-body fluid motion (no sloshing, settled into steady acceleration)',
      'Open container with uniform horizontal acceleration a_x'
    ],
    whenToUse: 'Use to find surface slope or maximum acceleration before liquid spills over vessel rim.',
    examInsight: 'Effective gravity vector is g_eff = g (-j) - a_x i. Isobars (lines of constant pressure) are parallel to the tilted free surface.',
    relatedIds: ['m1-accelerated-fluid-vertical', 'm1-hydrostatic-pressure'],
    dimensions: 'Dimensionless [M⁰ L⁰ T⁰]'
  },
  {
    id: 'm1-accelerated-fluid-vertical',
    name: 'Fluid in Vertically Accelerated Vessel',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Fluid Statics',
    type: 'equation',
    latex: 'p = p_0 + \\rho (g \\pm a_y) h',
    description: 'Hydrostatic pressure at depth h inside an elevator or container accelerating vertically: +a_y when accelerating upwards, -a_y when accelerating downwards.',
    variables: [
      { symbol: 'p', meaning: 'Pressure at depth h under vertical acceleration', unit: 'Pa' },
      { symbol: 'a_y', meaning: 'Magnitude of vertical acceleration', unit: 'm/s²' },
      { symbol: 'h', meaning: 'Depth below free surface', unit: 'm' }
    ],
    validity: [
      'Uniform vertical acceleration along gravity axis',
      'Free fall condition: if a_y = g downward, p = p_0 everywhere and buoyancy vanishes!'
    ],
    whenToUse: 'Use for fluids in elevators, rockets, or free-falling satellite frames.',
    examInsight: 'In an elevator in free fall (a = g down), effective gravity is zero: hydrostatic pressure is uniform (p = p₀) and buoyant force F_B = 0!',
    relatedIds: ['m1-accelerated-fluid-horizontal', 'm1-hydrostatic-pressure'],
    dimensions: '[M L⁻¹ T⁻²]'
  },
  {
    id: 'm1-rotating-fluid-paraboloid',
    name: 'Rotating Liquid Free Surface Profile',
    module: 'Pressure & Fluid Statics',
    moduleId: 1,
    category: 'Fluid Statics',
    type: 'equation',
    latex: 'z(r) = z_0 + \\frac{\\omega^2 r^2}{2g}',
    description: 'When a cylinder containing liquid rotates at constant angular speed ω about its central vertical axis, the liquid forms a parabolic free surface.',
    variables: [
      { symbol: 'z(r)', meaning: 'Elevation of liquid surface at radial distance r', unit: 'm' },
      { symbol: 'z_0', meaning: 'Elevation at the central axis of rotation (r = 0)', unit: 'm' },
      { symbol: '\\omega', meaning: 'Angular velocity of rotation', unit: 'rad/s' },
      { symbol: 'r', meaning: 'Radial distance from axis of rotation', unit: 'm' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' }
    ],
    validity: [
      'Rigid-body rotation (liquid rotates synchronously with cylinder without vortex shear)',
      'Steady angular speed ω'
    ],
    whenToUse: 'Use to calculate height difference between center and rim of rotating liquid, liquid mirror telescopes.',
    examInsight: 'Total height difference between edge (r = R) and center is Δz = ω² R² / (2g). By volume conservation, center drops by Δz/2 and edge rises by Δz/2 relative to initial rest level.',
    relatedIds: ['m1-accelerated-fluid-horizontal', 'm1-hydrostatic-pressure'],
    dimensions: '[L]'
  },

  // ==========================================
  // MODULE 2: STREAMLINE FLOW & CONTINUITY
  // ==========================================
  {
    id: 'm2-streamline-definition',
    name: 'Streamline & Steady Flow Condition',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Streamline Flow',
    type: 'core',
    latex: '\\frac{\\partial \\vec{v}}{\\partial t} = 0, \\quad \\vec{v} \\times d\\vec{r} = 0 \\implies \\frac{dx}{u} = \\frac{dy}{v} = \\frac{dz}{w}',
    description: 'In steady (laminar) flow, velocity at any fixed point in space is constant in time. A streamline is a curve whose tangent at every point coincides with the instantaneous velocity vector.',
    variables: [
      { symbol: '\\vec{v}', meaning: 'Velocity vector (u, v, w)', unit: 'm/s' },
      { symbol: 'd\\vec{r}', meaning: 'Displacement element along streamline', unit: 'm' },
      { symbol: 't', meaning: 'Time', unit: 's' }
    ],
    validity: [
      'Steady flow: streamlines, streaklines, and pathlines coincide exactly',
      'Two streamlines can NEVER intersect (would imply two different velocity vectors at the same point)'
    ],
    whenToUse: 'Use to define flow geometries and establish the foundational assumptions of continuity and Bernoulli’s theorem.',
    examInsight: 'Streamline crowding indicates high flow speed: where streamlines bunch together, speed is high and static pressure is low!',
    relatedIds: ['m2-volume-flow-rate', 'm2-continuity-incompressible'],
    dimensions: '[L T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm2-volume-flow-rate',
    name: 'Volume Flow Rate (Discharge)',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Flow Rate',
    type: 'core',
    latex: 'Q = \\iint_A \\vec{v} \\cdot d\\vec{A} = A v_{\\text{avg}}',
    description: 'The volume of fluid passing through a pipe cross-section per unit time, equal to cross-sectional area multiplied by mean flow speed perpendicular to the area.',
    variables: [
      { symbol: 'Q', meaning: 'Volume flow rate (discharge)', unit: 'm³/s (or L/s, 1 m³/s = 1000 L/s)' },
      { symbol: 'A', meaning: 'Pipe cross-sectional area', unit: 'm²' },
      { symbol: 'v_{\\text{avg}}', meaning: 'Average flow velocity across the section', unit: 'm/s' }
    ],
    validity: [
      'Flow velocity is uniform or averaged across the cross-sectional area A',
      'Cross section A is perpendicular to the streamlines'
    ],
    whenToUse: 'Use whenever calculating volumetric delivery of pumps, taps, blood vessels, or river channels.',
    examInsight: 'Dimensions of Q are [L³ T⁻¹]. Common IISER conversion: 1 L/min = (10⁻³ / 60) m³/s = 1.667 × 10⁻⁵ m³/s.',
    relatedIds: ['m2-mass-flow-rate', 'm2-continuity-incompressible'],
    dimensions: '[L³ T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm2-mass-flow-rate',
    name: 'Mass Flow Rate',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Flow Rate',
    type: 'conservation',
    latex: '\\dot{m} = \\frac{dm}{dt} = \\rho Q = \\rho A v_{\\text{avg}}',
    description: 'The mass of fluid transported through a cross-section per unit time, equal to fluid density times volumetric flow rate.',
    variables: [
      { symbol: '\\dot{m}', meaning: 'Mass flow rate', unit: 'kg/s' },
      { symbol: '\\rho', meaning: 'Fluid density', unit: 'kg/m³' },
      { symbol: 'Q', meaning: 'Volume flow rate', unit: 'm³/s' },
      { symbol: 'v_{\\text{avg}}', meaning: 'Mean velocity', unit: 'm/s' }
    ],
    validity: [
      'Valid for both compressible and incompressible fluids',
      'Mass conservation holds for any steady flow tube with no sources or sinks'
    ],
    whenToUse: 'Use in rocket nozzles, compressible gas flows, and general mass balance equations.',
    examInsight: 'In compressible flow, volume flow rate Q may change across sections, but mass flow rate dm/dt MUST remain constant along a streamline tube.',
    relatedIds: ['m2-volume-flow-rate', 'm2-continuity-general'],
    dimensions: '[M T⁻¹]'
  },
  {
    id: 'm2-continuity-general',
    name: 'General Equation of Continuity (Compressible)',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Continuity',
    type: 'conservation',
    latex: '\\rho_1 A_1 v_1 = \\rho_2 A_2 v_2 = \\text{constant}',
    description: 'Fundamental statement of conservation of mass along a steady stream tube: the mass entering section 1 per unit time equals the mass exiting section 2.',
    variables: [
      { symbol: '\\rho_1, \\rho_2', meaning: 'Fluid density at sections 1 and 2', unit: 'kg/m³' },
      { symbol: 'A_1, A_2', meaning: 'Cross-sectional area at sections 1 and 2', unit: 'm²' },
      { symbol: 'v_1, v_2', meaning: 'Mean flow speed at sections 1 and 2', unit: 'm/s' }
    ],
    validity: [
      'Steady flow (∂/∂t = 0)',
      'Single stream tube with impermeable boundaries (no leakage, no tributary inputs)'
    ],
    whenToUse: 'Use when density varies between sections (e.g., high-speed gas flows or thermal expansion in pipes).',
    examInsight: 'If fluid is compressible, Av is NOT constant: high speed can accompany high density.',
    relatedIds: ['m2-continuity-incompressible', 'm2-mass-flow-rate'],
    dimensions: '[M T⁻¹]'
  },
  {
    id: 'm2-continuity-incompressible',
    name: 'Equation of Continuity (Incompressible)',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Continuity',
    type: 'conservation',
    latex: 'A_1 v_1 = A_2 v_2 = Q = \\text{constant}',
    description: 'For an incompressible fluid in steady flow, the product of cross-sectional area and flow speed is constant along any stream tube.',
    variables: [
      { symbol: 'A_1, A_2', meaning: 'Cross-sectional areas at points 1 and 2', unit: 'm²' },
      { symbol: 'v_1, v_2', meaning: 'Fluid speeds at points 1 and 2', unit: 'm/s' },
      { symbol: 'Q', meaning: 'Constant volumetric flow rate', unit: 'm³/s' }
    ],
    validity: [
      'Incompressible fluid (ρ = constant; valid for liquids and gases at Mach number M < 0.3)',
      'Steady flow with no fluid accumulation or loss'
    ],
    whenToUse: 'Use to find flow speed changes when pipe cross-section contracts, expands, or branches.',
    examInsight: 'Speed is inversely proportional to area: v ∝ 1/A. When cross-sectional area shrinks, the fluid accelerates!',
    relatedIds: ['m2-circular-pipe-scaling', 'm2-branching-pipe-continuity'],
    dimensions: '[L³ T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm2-circular-pipe-scaling',
    name: 'Velocity Scaling in Circular Pipes',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Continuity',
    type: 'equation',
    latex: '\\frac{v_2}{v_1} = \\frac{A_1}{A_2} = \\left(\\frac{r_1}{r_2}\\right)^2 = \\left(\\frac{D_1}{D_2}\\right)^2',
    description: 'For circular pipes, cross-sectional area scales as radius/diameter squared, so velocity scales inversely with the SQUARE of the diameter.',
    variables: [
      { symbol: 'v_1, v_2', meaning: 'Fluid flow velocities', unit: 'm/s' },
      { symbol: 'r_1, r_2', meaning: 'Pipe internal radii', unit: 'm' },
      { symbol: 'D_1, D_2', meaning: 'Pipe internal diameters', unit: 'm' }
    ],
    validity: [
      'Circular cylindrical cross section at both stations',
      'Incompressible, steady flow'
    ],
    whenToUse: 'Use whenever a problem gives pipe diameters rather than areas.',
    examInsight: 'If pipe diameter is halved (D₂ = D₁/2), flow speed increases FOURFOLD (v₂ = 4v₁), NOT double!',
    relatedIds: ['m2-continuity-incompressible', 'm3-venturi-meter'],
    dimensions: 'Dimensionless [M⁰ L⁰ T⁰]',
    isHighYield: true
  },
  {
    id: 'm2-branching-pipe-continuity',
    name: 'Continuity for Branching Junctions (Capillary Network)',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Continuity',
    type: 'conservation',
    latex: 'A_{\\text{main}} v_{\\text{main}} = \\sum_{k=1}^N A_k v_k = N A_{\\text{branch}} v_{\\text{branch}}',
    description: 'Total volume entering a junction equals total volume exiting. For N identical parallel branches (like capillaries branching from an aorta), total cross-sectional area is N A_branch.',
    variables: [
      { symbol: 'A_{\\text{main}}', meaning: 'Area of main inlet vessel (e.g. aorta)', unit: 'm²' },
      { symbol: 'v_{\\text{main}}', meaning: 'Speed in main vessel', unit: 'm/s' },
      { symbol: 'N', meaning: 'Number of parallel identical branches', unit: 'integer' },
      { symbol: 'A_{\\text{branch}}', meaning: 'Area of each individual branch', unit: 'm²' },
      { symbol: 'v_{\\text{branch}}', meaning: 'Flow speed in each branch', unit: 'm/s' }
    ],
    validity: [
      'Steady, incompressible flow through parallel bifurcation network',
      'Equal flow distribution among identical daughter branches'
    ],
    whenToUse: 'Use for cardiovascular flow (aorta branching into billions of capillaries), irrigation manifolds, and sprinkler heads.',
    examInsight: 'Even though each capillary is microscopic, total cross-sectional area of all capillaries combined is ~800 times aorta area! Hence blood speed drops drastically in capillaries.',
    relatedIds: ['m2-continuity-incompressible', 'm2-volume-flow-rate'],
    dimensions: '[L³ T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm2-water-stream-necking',
    name: 'Tap Water Stream Narrowing (Gravitational Necking)',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Continuity',
    type: 'equation',
    latex: 'r(y) = r_0 \\left(1 + \\frac{2gy}{v_0^2}\\right)^{-1/4}',
    description: 'A vertical stream of water falling under gravity accelerates downward, causing its cross-sectional area and radius to narrow continuously.',
    variables: [
      { symbol: 'r(y)', meaning: 'Stream radius at distance y below tap nozzle', unit: 'm' },
      { symbol: 'r_0', meaning: 'Initial radius at tap nozzle (y = 0)', unit: 'm' },
      { symbol: 'v_0', meaning: 'Initial exit speed at tap nozzle', unit: 'm/s' },
      { symbol: 'y', meaning: 'Vertical fall distance below tap', unit: 'm' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' }
    ],
    validity: [
      'Free fall under gravity with negligible air resistance and surface tension distortion',
      'Incompressible steady stream: A(y) v(y) = A_0 v_0 and v(y)² = v_0² + 2gy'
    ],
    whenToUse: 'Use to calculate tap stream radius at distance y or find initial exit speed from narrowing ratio.',
    examInsight: 'Radius scales as (1 + 2gy/v₀²)^(-1/4). Area scales as (-1/2) power: A(y) = A₀ / √(1 + 2gy/v₀²).',
    relatedIds: ['m2-continuity-incompressible', 'm3-torricellis-law'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'm2-differential-continuity-cylindrical',
    name: 'Differential Continuity in 1D Pipe',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Continuity',
    type: 'equation',
    latex: '\\frac{dA}{A} + \\frac{dv}{v} = 0 \\implies \\frac{dv}{v} = -\\frac{dA}{A} = -2\\frac{dr}{r}',
    description: 'Fractional change in flow velocity equals the negative fractional change in area, or negative twice the fractional change in radius.',
    variables: [
      { symbol: 'dv/v', meaning: 'Fractional change in flow speed', unit: 'dimensionless' },
      { symbol: 'dA/A', meaning: 'Fractional change in cross-sectional area', unit: 'dimensionless' },
      { symbol: 'dr/r', meaning: 'Fractional change in tube radius', unit: 'dimensionless' }
    ],
    validity: [
      'Small percentage changes in area and speed (differential / perturbation regime)',
      'Incompressible steady flow'
    ],
    whenToUse: 'Use for quick mental approximation: if pipe radius contracts by 1%, flow speed increases by approximately +2%.',
    examInsight: 'IISER Approximation Rule: For small percentage changes, %Δv ≈ -2 × (%Δr).',
    relatedIds: ['m2-circular-pipe-scaling', 'm2-continuity-incompressible'],
    dimensions: 'Dimensionless [M⁰ L⁰ T⁰]'
  },
  {
    id: 'm2-flow-tube-mass-flux',
    name: 'Mass Flux (Mass Velocity)',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Flow Rate',
    type: 'equation',
    latex: 'G = \\rho v = \\frac{\\dot{m}}{A}',
    description: 'Mass flow rate per unit cross-sectional area, representing mass flux density across a surface perpendicular to flow.',
    variables: [
      { symbol: 'G', meaning: 'Mass flux', unit: 'kg/(m²·s)' },
      { symbol: '\\rho', meaning: 'Fluid density', unit: 'kg/m³' },
      { symbol: 'v', meaning: 'Fluid speed', unit: 'm/s' }
    ],
    validity: [
      'Uniform flow across area A',
      'Defines convective mass transport intensity'
    ],
    whenToUse: 'Use in fluid thermodynamics, nozzle throat calculations, and heat exchanger sizing.',
    examInsight: 'Dimensions are [M L⁻² T⁻¹].',
    relatedIds: ['m2-mass-flow-rate', 'm2-volume-flow-rate'],
    dimensions: '[M L⁻² T⁻¹]'
  },
  {
    id: 'm2-unsteady-accumulation-rate',
    name: 'Reservoir Unsteady Volume Balance',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Continuity',
    type: 'equation',
    latex: '\\frac{dV}{dt} = A_{\\text{tank}} \\frac{dh}{dt} = Q_{\\text{in}} - Q_{\\text{out}}',
    description: 'Rate of change of stored liquid volume in an open reservoir equals the net volumetric inflow minus outflow.',
    variables: [
      { symbol: 'dV/dt', meaning: 'Rate of volume accumulation', unit: 'm³/s' },
      { symbol: 'A_{\\text{tank}}', meaning: 'Free surface cross-sectional area of tank', unit: 'm²' },
      { symbol: 'dh/dt', meaning: 'Rate of change of water level', unit: 'm/s' },
      { symbol: 'Q_{\\text{in}}, Q_{\\text{out}}', meaning: 'Volumetric inflow and outflow rates', unit: 'm³/s' }
    ],
    validity: [
      'Incompressible liquid in vertical-walled reservoir',
      'Unsteady level transition'
    ],
    whenToUse: 'Use to find time required to fill or drain a tank when inflow and efflux occur simultaneously.',
    examInsight: 'When dh/dt = 0, the system reaches steady state: Q_out = Q_in.',
    relatedIds: ['m3-tank-emptying-time', 'm2-volume-flow-rate'],
    dimensions: '[L³ T⁻¹]'
  },
  {
    id: 'm2-critical-velocity-laminar',
    name: 'Critical Velocity for Flow Instability',
    module: 'Streamline Flow & Continuity',
    moduleId: 2,
    category: 'Streamline Flow',
    type: 'equation',
    latex: 'v_c = \\frac{Re_c \\eta}{\\rho D}',
    description: 'The maximum speed up to which fluid flow in a pipe of diameter D remains strictly laminar and streamline before transitioning to turbulence.',
    variables: [
      { symbol: 'v_c', meaning: 'Critical flow velocity', unit: 'm/s' },
      { symbol: 'Re_c', meaning: 'Critical Reynolds number (~2000 for pipe flow)', unit: 'dimensionless' },
      { symbol: '\\eta', meaning: 'Dynamic viscosity', unit: 'Pa·s' },
      { symbol: '\\rho', meaning: 'Fluid density', unit: 'kg/m³' },
      { symbol: 'D', meaning: 'Pipe diameter', unit: 'm' }
    ],
    validity: [
      'Smooth straight circular pipe',
      'Provides upper speed threshold for streamline continuity and Poiseuille flow'
    ],
    whenToUse: 'Use to check whether a given pipe flow is laminar or turbulent.',
    examInsight: 'Higher viscosity increases critical speed (stabilizes laminar flow), whereas larger pipe diameter or density lowers critical speed.',
    relatedIds: ['m4-reynolds-number', 'm4-poiseuille-flow-rate'],
    dimensions: '[L T⁻¹]'
  },

  // ==========================================
  // MODULE 3: BERNOULLI’S PRINCIPLE & APPLICATIONS
  // ==========================================
  {
    id: 'm3-bernoulli-equation-energy',
    name: 'Bernoulli’s Equation (Energy per Unit Volume)',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Bernoulli’s Principle',
    type: 'conservation',
    latex: 'p + \\frac{1}{2}\\rho v^2 + \\rho g y = \\text{constant along a streamline}',
    description: 'Fundamental statement of work-energy conservation for an ideal fluid: sum of static pressure, dynamic pressure, and potential energy per unit volume is constant along any streamline.',
    variables: [
      { symbol: 'p', meaning: 'Static thermodynamic pressure', unit: 'Pa or J/m³' },
      { symbol: '\\frac{1}{2}\\rho v^2', meaning: 'Dynamic pressure (kinetic energy per unit volume)', unit: 'Pa or J/m³' },
      { symbol: '\\rho g y', meaning: 'Hydrostatic potential energy per unit volume', unit: 'Pa or J/m³' },
      { symbol: 'y', meaning: 'Elevation above arbitrary horizontal reference datum', unit: 'm' }
    ],
    validity: [
      'Steady flow (∂v/∂t = 0)',
      'Incompressible fluid (ρ = constant)',
      'Non-viscous (inviscid) fluid (no internal friction or heat dissipation)',
      'Irrotational flow (if irrotational, constant is identical across ALL streamlines; if rotational, valid only along single streamline)',
      'No shaft work added or extracted (no pumps or turbines between stations)'
    ],
    whenToUse: 'Use to connect pressure, speed, and elevation between two points in an ideal fluid flow.',
    examInsight: 'All three terms have dimensions of energy density [M L⁻¹ T⁻²] = J/m³ = Pa! Bernoulli cannot be applied across a pump, turbine, or shock wave.',
    relatedIds: ['m3-bernoulli-head-form', 'm3-bernoulli-horizontal'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-bernoulli-head-form',
    name: 'Bernoulli’s Equation (Head Formulation)',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Bernoulli’s Principle',
    type: 'equation',
    latex: '\\frac{p}{\\rho g} + \\frac{v^2}{2g} + y = H = \\text{constant}',
    description: 'Expresses Bernoulli’s law in terms of hydraulic heads (energy per unit weight), where each term has the physical dimension of length (meters of fluid column).',
    variables: [
      { symbol: '\\frac{p}{\\rho g}', meaning: 'Pressure head', unit: 'm' },
      { symbol: '\\frac{v^2}{2g}', meaning: 'Velocity head (kinetic head)', unit: 'm' },
      { symbol: 'y', meaning: 'Elevation head (datum head)', unit: 'm' },
      { symbol: 'H', meaning: 'Total head (energy grade line EGL)', unit: 'm' }
    ],
    validity: [
      'Same 5 ideal flow conditions as standard Bernoulli',
      'Divided throughout by the specific weight γ = ρg'
    ],
    whenToUse: 'Widely used in civil engineering, open channel hydraulics, and manometer height comparisons.',
    examInsight: 'The Hydraulic Grade Line (HGL) represents (p/ρg + y). The Energy Grade Line (EGL) lies above HGL by the velocity head v²/(2g).',
    relatedIds: ['m3-bernoulli-equation-energy', 'm3-bernoulli-horizontal'],
    dimensions: '[L]'
  },
  {
    id: 'm3-bernoulli-horizontal',
    name: 'Bernoulli for Horizontal Flow',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Bernoulli’s Principle',
    type: 'equation',
    latex: 'p_1 + \\frac{1}{2}\\rho v_1^2 = p_2 + \\frac{1}{2}\\rho v_2^2 \\implies p_1 - p_2 = \\frac{1}{2}\\rho(v_2^2 - v_1^2)',
    description: 'When flow occurs at constant elevation (y₁ = y₂), higher flow speed directly corresponds to lower static pressure.',
    variables: [
      { symbol: 'p_1, p_2', meaning: 'Static pressures at sections 1 and 2', unit: 'Pa' },
      { symbol: 'v_1, v_2', meaning: 'Flow speeds at sections 1 and 2', unit: 'm/s' },
      { symbol: '\\rho', meaning: 'Fluid density', unit: 'kg/m³' }
    ],
    validity: [
      'Horizontal streamline flow (y₁ = y₂)',
      'Ideal, steady, incompressible, frictionless flow'
    ],
    whenToUse: 'Use for horizontal pipe constrictions, Venturi tubes, atomizers, and flat streamline analysis.',
    examInsight: 'Counter-intuitive truth: Fast moving fluid has LOW static pressure! Many students wrongly assume fast fluid exerts higher side-wall pressure.',
    relatedIds: ['m3-venturi-meter', 'm3-stagnation-pressure'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-stagnation-pressure',
    name: 'Stagnation Pressure & Dynamic Pressure',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Pressure',
    type: 'equation',
    latex: 'p_{\\text{stag}} = p_{\\text{static}} + q = p_{\\text{static}} + \\frac{1}{2}\\rho v^2',
    description: 'Stagnation (total) pressure is the pressure reached when fluid along a streamline is brought completely to rest isentropically without work (v = 0).',
    variables: [
      { symbol: 'p_{\\text{stag}}', meaning: 'Stagnation (total) pressure at stagnation point', unit: 'Pa' },
      { symbol: 'p_{\\text{static}}', meaning: 'Static thermodynamic pressure of moving fluid', unit: 'Pa' },
      { symbol: 'q = \\frac{1}{2}\\rho v^2', meaning: 'Dynamic pressure', unit: 'Pa' }
    ],
    validity: [
      'Brought to rest adiabatically/reversibly along a streamline',
      'Incompressible flow'
    ],
    whenToUse: 'Use at stagnation points (blunt body nose, Pitot tube impact tip, front of bridge piers).',
    examInsight: 'At the stagnation point, all kinetic energy is converted into pressure: dynamic pressure becomes zero and static pressure peaks at p_stag.',
    relatedIds: ['m3-pitot-tube', 'm3-bernoulli-horizontal'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-pitot-tube',
    name: 'Pitot-Static Tube (Flow Speed Measurement)',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Instrumentation',
    type: 'equation',
    latex: 'v = \\sqrt{\\frac{2(p_{\\text{stag}} - p_{\\text{static}})}{\\rho}} = \\sqrt{\\frac{2 \\rho_m g \\Delta h}{\\rho}}',
    description: 'Measures fluid flow speed or aircraft airspeed by comparing stagnation pressure at a forward-facing impact hole with static pressure from flush side holes.',
    variables: [
      { symbol: 'v', meaning: 'Fluid flow speed or true airspeed', unit: 'm/s' },
      { symbol: 'p_{\\text{stag}} - p_{\\text{static}}', meaning: 'Differential dynamic pressure', unit: 'Pa' },
      { symbol: '\\rho', meaning: 'Density of flowing fluid (e.g. air)', unit: 'kg/m³' },
      { symbol: '\\rho_m', meaning: 'Density of manometer liquid', unit: 'kg/m³' },
      { symbol: '\\Delta h', meaning: 'Manometer liquid height difference', unit: 'm' }
    ],
    validity: [
      'Aligned parallel to flow direction',
      'Subsonic incompressible flow regime'
    ],
    whenToUse: 'Use to calculate aircraft airspeed or wind tunnel flow velocities from manometer differential height.',
    examInsight: 'Notice ρ in denominator is the flowing fluid density (air), while ρ_m in numerator is manometer liquid density!',
    relatedIds: ['m3-stagnation-pressure', 'm3-venturi-meter'],
    dimensions: '[L T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm3-torricellis-law',
    name: 'Torricelli’s Law of Efflux',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Efflux',
    type: 'law',
    latex: 'v_{\\text{efflux}} = \\sqrt{2gh}',
    description: 'The exit speed of an ideal liquid issuing from a small orifice at depth h below the open free surface of a large tank equals the speed a body would acquire falling freely from rest through height h.',
    variables: [
      { symbol: 'v_{\\text{efflux}}', meaning: 'Speed of liquid exiting orifice', unit: 'm/s' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' },
      { symbol: 'h', meaning: 'Depth of orifice below free surface', unit: 'm' }
    ],
    validity: [
      'Tank top is open to atmosphere and orifice discharges into atmosphere',
      'Tank cross-sectional area is MUCH larger than orifice area (A_tank ≫ A_orifice so tank level drops negligibly)',
      'Inviscid liquid with no vena contracta losses'
    ],
    whenToUse: 'Use to find exit velocity of water jet from a hole in a reservoir or water tank.',
    examInsight: 'Efflux speed depends ONLY on depth h, completely independent of fluid density ρ! Mercury and water leak at the exact same speed from identical depth.',
    relatedIds: ['m3-torricelli-finite-tank', 'm3-efflux-horizontal-range'],
    dimensions: '[L T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm3-torricelli-finite-tank',
    name: 'Torricelli Law with Finite Tank Area Correction',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Efflux',
    type: 'equation',
    latex: 'v_2 = \\sqrt{\\frac{2gh}{1 - \\left(\\frac{A_2}{A_1}\\right)^2}} = \\sqrt{\\frac{2gh}{1 - \\left(\\frac{d_2}{d_1}\\right)^4}}',
    description: 'Exact efflux velocity when the orifice cross section A₂ cannot be neglected compared to the tank surface cross section A₁.',
    variables: [
      { symbol: 'v_2', meaning: 'Exact efflux speed at orifice', unit: 'm/s' },
      { symbol: 'A_1, A_2', meaning: 'Cross-sectional area of tank top and orifice', unit: 'm²' },
      { symbol: 'd_1, d_2', meaning: 'Diameter of tank and orifice', unit: 'm' },
      { symbol: 'h', meaning: 'Liquid height above orifice', unit: 'm' }
    ],
    validity: [
      'Derived by combining Bernoulli (p₁ + ½ρv₁² + ρgh = p₂ + ½ρv₂²) with continuity (A₁v₁ = A₂v₂)',
      'Both top and orifice open to atmospheric pressure'
    ],
    whenToUse: 'Use when the ratio A₂/A₁ > 0.05 where the infinite-tank approximation yields significant error.',
    examInsight: 'Because 1 - (A₂/A₁)² < 1, the true exit speed v₂ is SLIGHTLY GREATER than √(2gh) because top surface kinetic energy contributes.',
    relatedIds: ['m3-torricellis-law', 'm3-tank-emptying-time'],
    dimensions: '[L T⁻¹]'
  },
  {
    id: 'm3-efflux-horizontal-range',
    name: 'Horizontal Range of Efflux Jet',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Efflux',
    type: 'equation',
    latex: 'R = 2\\sqrt{h(H - h)}',
    description: 'The horizontal projectile range achieved on the ground by a horizontal jet emerging from an orifice at depth h in a tank of total liquid height H resting on ground.',
    variables: [
      { symbol: 'R', meaning: 'Horizontal range on ground', unit: 'm' },
      { symbol: 'H', meaning: 'Total height of liquid in tank above ground', unit: 'm' },
      { symbol: 'h', meaning: 'Depth of orifice below liquid surface', unit: 'm' },
      { symbol: 'H - h', meaning: 'Elevation of orifice above ground datum', unit: 'm' }
    ],
    validity: [
      'Tank rests directly on horizontal ground datum',
      'Jet emerges strictly horizontally with speed v = √(2gh)',
      'Projectile fall in air under gravity with negligible drag: t_fall = √[2(H-h)/g]'
    ],
    whenToUse: 'Use to calculate where the jet strikes ground or compare ranges from holes at different depths.',
    examInsight: 'Two holes at depths h and (H - h) produce the EXACT SAME horizontal range R! The formula is completely symmetric in h and (H - h).',
    relatedIds: ['m3-torricelli-maximum-range', 'm3-torricellis-law'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'm3-torricelli-maximum-range',
    name: 'Maximum Horizontal Jet Range & Optimal Depth',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Efflux',
    type: 'rule',
    latex: 'R_{\\max} = H \\quad \\text{at} \\quad h = \\frac{H}{2}',
    description: 'Horizontal range is maximized when the hole is drilled exactly halfway down the liquid column (h = H/2), yielding a maximum range equal to the total liquid height H.',
    variables: [
      { symbol: 'R_{\\max}', meaning: 'Maximum possible horizontal range', unit: 'm' },
      { symbol: 'H', meaning: 'Total liquid column height', unit: 'm' },
      { symbol: 'h = H/2', meaning: 'Depth for maximum range', unit: 'm' }
    ],
    validity: [
      'Differentiating R² = 4(hH - h²) with respect to h: d(R²)/dh = 4(H - 2h) = 0 ⟹ h = H/2',
      'Tank resting on ground'
    ],
    whenToUse: 'Use for optimization problems regarding maximum horizontal water spray distance.',
    examInsight: 'Memorize: Maximum range R_max = H, and it occurs at the exact midpoint h = H/2.',
    relatedIds: ['m3-efflux-horizontal-range', 'm3-torricellis-law'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'm3-tank-emptying-time',
    name: 'Time to Empty a Tank through Bottom Hole',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Efflux',
    type: 'equation',
    latex: 'T = \\frac{A_{\\text{tank}}}{A_{\\text{hole}}} \\sqrt{\\frac{2H}{g}}',
    description: 'Total time required for liquid level in a uniform vertical tank of initial height H to drain completely to zero through a small bottom hole of area A_hole.',
    variables: [
      { symbol: 'T', meaning: 'Total emptying time', unit: 's' },
      { symbol: 'A_{\\text{tank}}', meaning: 'Cross-sectional area of tank', unit: 'm²' },
      { symbol: 'A_{\\text{hole}}', meaning: 'Area of drainage orifice at bottom', unit: 'm²' },
      { symbol: 'H', meaning: 'Initial liquid height', unit: 'm' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' }
    ],
    validity: [
      'Quasi-steady efflux: instantaneous discharge Q = A_hole √(2gy)',
      'Uniform tank cross-sectional area A_tank with height'
    ],
    whenToUse: 'Use to calculate draining duration of cylindrical or rectangular water reservoirs.',
    examInsight: 'Time to drain from H to H/2 is T₁ = (A/a)√(2/g)[√H - √(H/2)] = T(1 - 1/√2) ≈ 0.293 T. Draining the bottom half takes ~0.707 T (much slower as head decreases)!',
    relatedIds: ['m3-torricellis-law', 'm2-unsteady-accumulation-rate'],
    dimensions: '[T]',
    isHighYield: true
  },
  {
    id: 'm3-venturi-meter',
    name: 'Venturi Flow Meter Equation',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Venturi Effect',
    type: 'equation',
    latex: 'Q = A_1 A_2 \\sqrt{\\frac{2(p_1 - p_2)}{\\rho (A_1^2 - A_2^2)}} = A_2 \\sqrt{\\frac{2(p_1 - p_2)}{\\rho \\left[1 - \\left(\\frac{A_2}{A_1}\\right)^2\\right]}}',
    description: 'Measures volumetric discharge in a closed pipeline from the pressure difference (p₁ - p₂) measured between the wide main pipe and the narrow throat.',
    variables: [
      { symbol: 'Q', meaning: 'Volumetric flow rate', unit: 'm³/s' },
      { symbol: 'p_1, p_2', meaning: 'Static pressure in pipe inlet and throat', unit: 'Pa' },
      { symbol: 'A_1, A_2', meaning: 'Cross-sectional area of inlet and throat', unit: 'm²' },
      { symbol: '\\rho', meaning: 'Density of flowing fluid', unit: 'kg/m³' }
    ],
    validity: [
      'Horizontal pipe (y₁ = y₂)',
      'Incompressible, non-viscous steady flow (ideal discharge coefficient C_d = 1)'
    ],
    whenToUse: 'Use to calculate pipe discharge or velocity from differential manometer readings across a constriction.',
    examInsight: 'If manometer contains liquid of density ρ_m with height difference h, then p₁ - p₂ = (ρ_m - ρ) g h.',
    relatedIds: ['m3-bernoulli-horizontal', 'm2-continuity-incompressible'],
    dimensions: '[L³ T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm3-venturi-pressure-drop',
    name: 'Venturi Pressure Drop vs Velocity Relation',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Venturi Effect',
    type: 'equation',
    latex: '\\Delta p = p_1 - p_2 = \\frac{1}{2}\\rho v_1^2 \\left[\\left(\\frac{A_1}{A_2}\\right)^2 - 1\\right] = \\frac{1}{2}\\rho v_1^2 \\left[\\left(\\frac{D_1}{D_2}\\right)^4 - 1\\right]',
    description: 'The static pressure drop between the entrance and throat of a Venturi tube scales with the FOURTH power of the diameter ratio.',
    variables: [
      { symbol: '\\Delta p', meaning: 'Pressure drop (p₁ - p₂)', unit: 'Pa' },
      { symbol: 'v_1', meaning: 'Approach speed in main pipe', unit: 'm/s' },
      { symbol: 'D_1, D_2', meaning: 'Inlet and throat diameters', unit: 'm' }
    ],
    validity: [
      'Incompressible steady horizontal flow',
      'Smooth converging nozzle with minimal boundary layer separation'
    ],
    whenToUse: 'Use to find suction pressure created in carburetors, spray atomizers, and chimney dampers.',
    examInsight: 'Extreme sensitivity: if throat diameter D₂ is 1/2 of D₁, the pressure drop is ½ρv₁²(16 - 1) = 7.5 ρv₁².',
    relatedIds: ['m3-venturi-meter', 'm3-bernoulli-horizontal'],
    dimensions: '[M L⁻¹ T⁻²]'
  },
  {
    id: 'm3-aspirator-atomizer',
    name: 'Atomizer / Aspirator Suction Condition',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Applications',
    type: 'equation',
    latex: 'p_{\\text{throat}} = p_{\\text{atm}} - \\frac{1}{2}\\rho_{\\text{air}} v_{\\text{throat}}^2 < p_{\\text{atm}}',
    description: 'High-speed air blown across a narrow nozzle creates a localized low-pressure zone that sucks liquid up a feed tube from a reservoir open to atmosphere.',
    variables: [
      { symbol: 'p_{\\text{throat}}', meaning: 'Reduced pressure at high-speed air jet', unit: 'Pa' },
      { symbol: 'p_{\\text{atm}}', meaning: 'Atmospheric pressure on reservoir free surface', unit: 'Pa' },
      { symbol: '\\rho_{\\text{air}}', meaning: 'Air density', unit: 'kg/m³' },
      { symbol: 'v_{\\text{throat}}', meaning: 'Air jet speed', unit: 'm/s' }
    ],
    validity: [
      'Suction threshold: liquid rises by height h if ½ ρ_air v² ≥ ρ_liq g h',
      'Steady air jet'
    ],
    whenToUse: 'Use for perfume sprayers, paint spray guns, Bunsen burner air intakes, and carburetors.',
    examInsight: 'Minimum air speed needed to lift liquid of density ρ_L to height h is v_min = √[2 ρ_L g h / ρ_air].',
    relatedIds: ['m3-bernoulli-horizontal', 'm3-venturi-meter'],
    dimensions: '[M L⁻¹ T⁻²]'
  },
  {
    id: 'm3-aerodynamic-dynamic-lift',
    name: 'Dynamic Aerodynamic Lift (Aerofoil)',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Applications',
    type: 'equation',
    latex: '\\Delta p = p_{\\text{bottom}} - p_{\\text{top}} = \\frac{1}{2}\\rho \\left(v_{\\text{top}}^2 - v_{\\text{bottom}}^2\\right) \\implies F_{\\text{lift}} = \\Delta p \\cdot A',
    description: 'An aerofoil’s asymmetric camber forces air above the wing to flow faster than air beneath it, establishing an upward pressure differential that generates aerodynamic lift.',
    variables: [
      { symbol: 'F_{\\text{lift}}', meaning: 'Upward aerodynamic lift force', unit: 'N' },
      { symbol: '\\Delta p', meaning: 'Pressure difference across wing', unit: 'Pa' },
      { symbol: 'v_{\\text{top}}, v_{\\text{bottom}}', meaning: 'Flow speeds above and below wing', unit: 'm/s' },
      { symbol: 'A', meaning: 'Wing planform area', unit: 'm²' },
      { symbol: '\\rho', meaning: 'Air density', unit: 'kg/m³' }
    ],
    validity: [
      'Attached streamline flow (no stall or massive flow separation)',
      'Subsonic flight regime'
    ],
    whenToUse: 'Use to calculate net upward force on aircraft wings from speed differences.',
    examInsight: 'Never invoke the flawed "equal transit time" myth! Top air actually reaches the trailing edge FASTER than bottom air due to bound circulation (Kutta-Joukowski theorem).',
    relatedIds: ['m3-magnus-effect', 'm3-bernoulli-horizontal'],
    dimensions: '[M L T⁻²]',
    isHighYield: true
  },
  {
    id: 'm3-magnus-effect',
    name: 'Magnus Effect on Spinning Ball',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Applications',
    type: 'equation',
    latex: 'F_{\\text{Magnus}} = \\rho \\Gamma v L \\approx 2\\pi \\rho r^2 \\omega v',
    description: 'A spinning sphere or cylinder moving through fluid drags a boundary layer of fluid, increasing air speed on one side and decreasing it on the opposite side, producing a lateral deflecting force.',
    variables: [
      { symbol: 'F_{\\text{Magnus}}', meaning: 'Sideward Magnus deflecting force', unit: 'N' },
      { symbol: '\\rho', meaning: 'Fluid density', unit: 'kg/m³' },
      { symbol: 'v', meaning: 'Forward velocity of ball', unit: 'm/s' },
      { symbol: '\\omega', meaning: 'Spin angular velocity', unit: 'rad/s' },
      { symbol: 'r', meaning: 'Radius of ball', unit: 'm' }
    ],
    validity: [
      'Spinning object translating through viscous fluid',
      'Boundary layer entrainment establishes net fluid circulation Γ'
    ],
    whenToUse: 'Use for curveballs, tennis topspin/backspin dip, and Flettner rotor ships.',
    examInsight: 'Deflection is ALWAYS toward the side where the surface moves in the SAME direction as the oncoming air stream (where relative speed is highest and pressure is lowest)!',
    relatedIds: ['m3-aerodynamic-dynamic-lift', 'm3-bernoulli-horizontal'],
    dimensions: '[M L T⁻²]'
  },
  {
    id: 'm3-bernoulli-limitations',
    name: 'Bernoulli Limitations & Energy Head Loss',
    module: 'Bernoulli’s Principle & Applications',
    moduleId: 3,
    category: 'Bernoulli’s Principle',
    type: 'rule',
    latex: '\\left(p_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g y_1\\right) - \\left(p_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g y_2\\right) = \\Delta p_{\\text{loss}} = \\rho g h_L',
    description: 'In real viscous fluid flows, mechanical energy is converted irreversibly into internal thermal energy by viscous shear, represented by head loss h_L.',
    variables: [
      { symbol: '\\Delta p_{\\text{loss}}', meaning: 'Viscous pressure loss along pipe', unit: 'Pa' },
      { symbol: 'h_L', meaning: 'Head loss due to friction and turbulence', unit: 'm' }
    ],
    validity: [
      'Real fluids with non-zero viscosity (η > 0)',
      'Accounts for Darcy-Weisbach pipe friction and minor fitting losses'
    ],
    whenToUse: 'Use to evaluate the scope of validity of ideal Bernoulli equations and identify when viscous Poiseuille losses dominate.',
    examInsight: 'If a question specifies a "viscous fluid" or asks for pressure drop along a uniform horizontal pipe (v₁ = v₂ and y₁ = y₂), ideal Bernoulli predicts Δp = 0! You MUST use Poiseuille’s law instead.',
    relatedIds: ['m4-poiseuille-flow-rate', 'm3-bernoulli-equation-energy'],
    dimensions: '[M L⁻¹ T⁻²]'
  },

  // ==========================================
  // MODULE 4: VISCOSITY & FLUID DYNAMICS
  // ==========================================
  {
    id: 'm4-newtons-law-viscosity',
    name: 'Newton’s Law of Viscosity (Shear Stress)',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Viscosity',
    type: 'law',
    latex: '\\tau = \\frac{F}{A} = \\eta \\frac{du}{dy}',
    description: 'Tangential shear stress between adjacent laminar fluid layers is directly proportional to the transverse velocity gradient perpendicular to the flow direction.',
    variables: [
      { symbol: '\\tau', meaning: 'Shear stress', unit: 'Pa (N/m²)' },
      { symbol: 'F', meaning: 'Tangential viscous shearing force', unit: 'N' },
      { symbol: 'A', meaning: 'Contact area between fluid layers', unit: 'm²' },
      { symbol: '\\eta', meaning: 'Dynamic coefficient of viscosity', unit: 'Pa·s = N·s/m²' },
      { symbol: 'du/dy', meaning: 'Velocity gradient (shear strain rate)', unit: 's⁻¹' }
    ],
    validity: [
      'Laminar streamline flow (no turbulent mixing)',
      'Newtonian fluids (viscosity η is independent of shear rate du/dy: water, air, alcohol, oils)',
      'No-slip boundary condition at solid-fluid interfaces (u = 0 at stationary wall)'
    ],
    whenToUse: 'Use to calculate force required to drag a flat plate at constant speed over a thin liquid film.',
    examInsight: 'Dimensions of dynamic viscosity are [M L⁻¹ T⁻¹]. Common CGS unit is Poise (P): 1 Pa·s = 10 P = 1000 cP. Water at 20 °C has η ≈ 1.0 cP = 1.0 × 10⁻³ Pa·s.',
    relatedIds: ['m4-kinematic-viscosity', 'm4-temperature-dependence-viscosity'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm4-viscous-plate-force',
    name: 'Viscous Force Between Parallel Flat Plates',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Viscosity',
    type: 'equation',
    latex: 'F = \\eta A \\frac{\\Delta u}{d} = \\eta A \\frac{v}{d}',
    description: 'Steady horizontal force needed to pull a flat plate of area A at constant velocity v across a fluid layer of thickness d over a stationary parallel plate.',
    variables: [
      { symbol: 'F', meaning: 'Required pulling force', unit: 'N' },
      { symbol: '\\eta', meaning: 'Dynamic viscosity of lubricant fluid', unit: 'Pa·s' },
      { symbol: 'A', meaning: 'Wetted surface area of moving plate', unit: 'm²' },
      { symbol: 'v', meaning: 'Speed of moving plate', unit: 'm/s' },
      { symbol: 'd', meaning: 'Gap thickness between plates', unit: 'm' }
    ],
    validity: [
      'Linear velocity profile across gap (valid for small thickness d and moderate speeds)',
      'Laminar Couette flow without edge fringe effects'
    ],
    whenToUse: 'Use for journal bearings, sliding lubricated blocks, and viscometer plates.',
    examInsight: 'Power dissipated by viscosity is P = F · v = η A v² / d. Power scales with the SQUARE of velocity!',
    relatedIds: ['m4-newtons-law-viscosity', 'm4-poiseuille-flow-rate'],
    dimensions: '[M L T⁻²]',
    isHighYield: true
  },
  {
    id: 'm4-kinematic-viscosity',
    name: 'Kinematic Viscosity Definition',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Viscosity',
    type: 'core',
    latex: '\\nu = \\frac{\\eta}{\\rho}',
    description: 'The ratio of dynamic viscosity to fluid density, representing momentum diffusivity per unit mass of fluid.',
    variables: [
      { symbol: '\\nu', meaning: 'Kinematic viscosity', unit: 'm²/s' },
      { symbol: '\\eta', meaning: 'Dynamic viscosity', unit: 'Pa·s = kg/(m·s)' },
      { symbol: '\\rho', meaning: 'Fluid density', unit: 'kg/m³' }
    ],
    validity: [
      'Valid for all fluids',
      'CGS unit is Stokes (St): 1 St = 1 cm²/s = 10⁻⁴ m²/s. 1 cSt = 10⁻⁶ m²/s'
    ],
    whenToUse: 'Use in Reynolds number calculations, boundary layer thickness formulas, and pipe head loss.',
    examInsight: 'Dimensions of kinematic viscosity are [L² T⁻¹] — identical to thermal diffusivity and mass diffusion coefficient!',
    relatedIds: ['m4-newtons-law-viscosity', 'm4-reynolds-number'],
    dimensions: '[L² T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-temperature-dependence-viscosity',
    name: 'Temperature Dependence of Viscosity',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Viscosity',
    type: 'rule',
    latex: '\\eta_{\\text{liquid}} \\propto e^{E_a / (k_B T)} \\quad (\\downarrow \\text{ with } T), \\qquad \\eta_{\\text{gas}} \\propto \\sqrt{T} \\quad (\\uparrow \\text{ with } T)',
    description: 'In liquids, cohesive intermolecular bonds weaken as temperature rises, so viscosity DECREASES. In gases, thermal molecular collision frequency increases, so viscosity INCREASES with temperature.',
    variables: [
      { symbol: '\\eta', meaning: 'Viscosity', unit: 'Pa·s' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' },
      { symbol: 'E_a', meaning: 'Activation energy for molecular slip', unit: 'J' }
    ],
    validity: [
      'Moderate pressure ranges',
      'Fundamental qualitative contrast between liquid and gas transport phenomena'
    ],
    whenToUse: 'High-yield conceptual questions comparing liquid and gas behavior under heating.',
    examInsight: 'IISER Favorite Conceptual Question: When temperature increases, liquid viscosity DECREASES (honey runs faster), but gas viscosity INCREASES (more molecular momentum exchange)!',
    relatedIds: ['m4-newtons-law-viscosity', 'm4-kinematic-viscosity'],
    dimensions: '[M L⁻¹ T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-stokes-law',
    name: 'Stokes’ Law of Viscous Drag',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Stokes’ Flow',
    type: 'law',
    latex: 'F_d = 6\\pi \\eta r v',
    description: 'The retarding viscous drag force experienced by a smooth, rigid spherical particle of radius r translating slowly at speed v through an infinite, quiescent viscous fluid.',
    variables: [
      { symbol: 'F_d', meaning: 'Stokes viscous drag force', unit: 'N' },
      { symbol: '\\eta', meaning: 'Dynamic viscosity of fluid', unit: 'Pa·s' },
      { symbol: 'r', meaning: 'Radius of the sphere', unit: 'm' },
      { symbol: 'v', meaning: 'Velocity of sphere relative to fluid', unit: 'm/s' }
    ],
    validity: [
      'Creeping flow regime: particle Reynolds number Re_p = (ρ_f v 2r / η) < 1 (inertial forces negligible compared to viscous forces)',
      'Sphere is rigid, smooth, and spherical',
      'Fluid is unbounded (infinite medium with no container wall proximity effects)',
      'No slip at the sphere surface'
    ],
    whenToUse: 'Use for raindrops, dust settling, Millikan oil drop experiment, sedimentology, and falling ball viscometers.',
    examInsight: 'Drag force is linear in velocity (F_d ∝ v) and linear in radius (F_d ∝ r). If Re > 1, Stokes’ law fails and drag becomes quadratic (F_d ∝ v²)!',
    relatedIds: ['m4-terminal-velocity-sphere', 'm4-reynolds-number'],
    dimensions: '[M L T⁻²]',
    isHighYield: true
  },
  {
    id: 'm4-terminal-velocity-sphere',
    name: 'Terminal Settling Velocity of a Sphere',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Stokes’ Flow',
    type: 'equation',
    latex: 'v_t = \\frac{2}{9} \\frac{r^2 (\\rho_s - \\rho_f) g}{\\eta}',
    description: 'The constant steady velocity attained by a falling spherical body when gravitational weight is exactly balanced by the sum of upward buoyant force and Stokes viscous drag.',
    variables: [
      { symbol: 'v_t', meaning: 'Terminal velocity', unit: 'm/s' },
      { symbol: 'r', meaning: 'Radius of sphere', unit: 'm' },
      { symbol: '\\rho_s', meaning: 'Mass density of sphere', unit: 'kg/m³' },
      { symbol: '\\rho_f', meaning: 'Mass density of surrounding fluid', unit: 'kg/m³' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' },
      { symbol: '\\eta', meaning: 'Dynamic viscosity of fluid', unit: 'Pa·s' }
    ],
    validity: [
      'Derived from dynamic force balance: W = F_B + F_d ⟹ (4/3)πr³ρ_s g = (4/3)πr³ρ_f g + 6πηr v_t',
      'Particle Reynolds number Re_p < 1 at terminal speed'
    ],
    whenToUse: 'Use to calculate settling velocity of particles or find fluid viscosity using a falling-sphere viscometer.',
    examInsight: 'Terminal velocity scales as the SQUARE of the radius: v_t ∝ r²! If a raindrop has twice the radius, it falls 4 times faster.',
    relatedIds: ['m4-stokes-law', 'm4-bubble-terminal-ascent'],
    dimensions: '[L T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-bubble-terminal-ascent',
    name: 'Terminal Ascent Speed of Gas Bubble',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Stokes’ Flow',
    type: 'equation',
    latex: 'v_{\\text{ascent}} = \\frac{2}{9} \\frac{r^2 (\\rho_f - \\rho_g) g}{\\eta} \\approx \\frac{2}{9} \\frac{r^2 \\rho_f g}{\\eta}',
    description: 'When a gas bubble of density ρ_g < ρ_f rises in a viscous liquid, buoyant force exceeds weight, driving terminal ascent upwards.',
    variables: [
      { symbol: 'v_{\\text{ascent}}', meaning: 'Upward terminal speed', unit: 'm/s' },
      { symbol: '\\rho_f', meaning: 'Liquid density', unit: 'kg/m³' },
      { symbol: '\\rho_g', meaning: 'Gas bubble density (typically negligible, ρ_g ≪ ρ_f)', unit: 'kg/m³' },
      { symbol: 'r', meaning: 'Bubble radius', unit: 'm' }
    ],
    validity: [
      'Small spherical bubble that retains spherical shape (does not wobble or flatten)',
      'Laminar creeping flow regime'
    ],
    whenToUse: 'Use for air bubbles rising in viscous oils, glycerin, or magma chambers.',
    examInsight: 'Notice the sign reversal: (ρ_f - ρ_g) is positive, producing upward velocity.',
    relatedIds: ['m4-terminal-velocity-sphere', 'm1-archimedes-buoyant-force'],
    dimensions: '[L T⁻¹]'
  },
  {
    id: 'm4-terminal-velocity-time-dependence',
    name: 'Velocity Transient to Terminal Speed',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Stokes’ Flow',
    type: 'equation',
    latex: 'v(t) = v_t \\left(1 - e^{-t / \\tau_r}\\right), \\quad \\text{where } \\tau_r = \\frac{2\\rho_s r^2}{9\\eta} = \\frac{m}{6\\pi\\eta r}',
    description: 'The instantaneous velocity of a sphere released from rest in a viscous fluid increases asymptotically toward terminal velocity with relaxation time constant τ_r.',
    variables: [
      { symbol: 'v(t)', meaning: 'Velocity at time t', unit: 'm/s' },
      { symbol: 'v_t', meaning: 'Terminal velocity', unit: 'm/s' },
      { symbol: 't', meaning: 'Time since release from rest', unit: 's' },
      { symbol: '\\tau_r', meaning: 'Viscous relaxation time constant', unit: 's' }
    ],
    validity: [
      'Constant drag coefficient F_d = 6πηrv (Stokes regime)',
      'Negligible added-mass acceleration effect'
    ],
    whenToUse: 'Use to find speed after time t or determine how quickly a particle reaches steady settling.',
    examInsight: 'At t = 3τ_r, particle reaches 95% of terminal velocity. For micro-droplets in air, τ_r is on the order of microseconds!',
    relatedIds: ['m4-terminal-velocity-sphere', 'm4-stokes-law'],
    dimensions: '[L T⁻¹]'
  },
  {
    id: 'm4-reynolds-number',
    name: 'Reynolds Number',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Flow Regimes',
    type: 'core',
    latex: 'Re = \\frac{\\rho v D}{\\eta} = \\frac{v D}{\\nu} = \\frac{\\text{Inertial Forces}}{\\text{Viscous Forces}}',
    description: 'Dimensionless ratio of inertial forces to viscous shearing forces governing dynamic similarity and predicting the transition from laminar to turbulent flow.',
    variables: [
      { symbol: 'Re', meaning: 'Reynolds number', unit: 'dimensionless' },
      { symbol: '\\rho', meaning: 'Fluid density', unit: 'kg/m³' },
      { symbol: 'v', meaning: 'Characteristic flow velocity', unit: 'm/s' },
      { symbol: 'D', meaning: 'Characteristic length (pipe diameter D or sphere 2r)', unit: 'm' },
      { symbol: '\\eta', meaning: 'Dynamic viscosity', unit: 'Pa·s' },
      { symbol: '\\nu', meaning: 'Kinematic viscosity (η/ρ)', unit: 'm²/s' }
    ],
    validity: [
      'Flow in circular pipes or around immersed bodies',
      'Standard pipe flow criteria: Re < 2000 (Laminar), 2000 ≤ Re ≤ 4000 (Transition), Re > 4000 (Turbulent)'
    ],
    whenToUse: 'Use to determine flow regime and verify whether laminar Poiseuille or Stokes equations apply.',
    examInsight: 'Completely dimensionless [M⁰ L⁰ T⁰]! If two geometrically scaled systems have the same Reynolds number, their flow patterns are dynamically identical.',
    relatedIds: ['m4-kinematic-viscosity', 'm4-critical-velocity-laminar'],
    dimensions: 'Dimensionless [M⁰ L⁰ T⁰]',
    isHighYield: true
  },
  {
    id: 'm4-poiseuille-flow-rate',
    name: 'Poiseuille’s Law for Pipe Discharge',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Poiseuille Flow',
    type: 'law',
    latex: 'Q = \\frac{\\pi r^4 \\Delta p}{8 \\eta L} = \\frac{\\pi D^4 \\Delta p}{128 \\eta L}',
    description: 'Volumetric flow rate of a viscous, incompressible liquid in steady laminar flow through a horizontal cylindrical tube of radius r and length L under driving pressure difference Δp.',
    variables: [
      { symbol: 'Q', meaning: 'Volume flow rate', unit: 'm³/s' },
      { symbol: 'r', meaning: 'Internal radius of tube', unit: 'm' },
      { symbol: 'D', meaning: 'Internal diameter (2r)', unit: 'm' },
      { symbol: '\\Delta p', meaning: 'Driving pressure difference between pipe ends (p₁ - p₂)', unit: 'Pa' },
      { symbol: '\\eta', meaning: 'Dynamic viscosity', unit: 'Pa·s' },
      { symbol: 'L', meaning: 'Length of tube', unit: 'm' }
    ],
    validity: [
      'Laminar flow (Re < 2000)',
      'Steady, incompressible, Newtonian fluid',
      'Constant circular cross section with rigid tube walls',
      'Fully developed flow away from pipe entrance (entrance length neglected)',
      'No slip at the pipe inner wall (u = 0 at r\' = r)'
    ],
    whenToUse: 'Use for blood flow in arteries, capillary viscometers, syringe needle flow, and lubrication oil lines.',
    examInsight: 'EXTREME RADIUS SENSITIVITY: Q ∝ r⁴! If tube radius is reduced by just 10% (r₂ = 0.9r₁), flow rate drops to (0.9)⁴ = 0.656 (a 34.4% reduction!). Halving radius reduces flow 16-fold.',
    relatedIds: ['m4-hydraulic-resistance', 'm4-poiseuille-velocity-profile'],
    dimensions: '[L³ T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-hydraulic-resistance',
    name: 'Hydraulic Resistance (Fluid Ohm’s Law)',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Poiseuille Flow',
    type: 'equation',
    latex: 'R_h = \\frac{\\Delta p}{Q} = \\frac{8\\eta L}{\\pi r^4} = \\frac{128\\eta L}{\\pi D^4}',
    description: 'Analogous to electrical resistance (V = I R): driving pressure difference Δp equals volume flow rate Q multiplied by hydraulic resistance R_h.',
    variables: [
      { symbol: 'R_h', meaning: 'Hydraulic resistance of pipe', unit: 'Pa·s/m³ = N·s/m⁵' },
      { symbol: '\\Delta p', meaning: 'Pressure drop (fluid potential difference)', unit: 'Pa' },
      { symbol: 'Q', meaning: 'Flow rate (fluid current)', unit: 'm³/s' },
      { symbol: '\\eta', meaning: 'Viscosity', unit: 'Pa·s' },
      { symbol: 'L', meaning: 'Tube length', unit: 'm' },
      { symbol: 'r', meaning: 'Tube radius', unit: 'm' }
    ],
    validity: [
      'Laminar Newtonian pipe flow',
      'Series combination: R_total = R₁ + R₂; Parallel combination: 1/R_total = 1/R₁ + 1/R₂'
    ],
    whenToUse: 'Use to analyze complex fluid networks, capillary beds, and pipes in series or parallel.',
    examInsight: 'Resistance scales as 1/r⁴. Two identical tubes in parallel have resistance R/2, but replacing them with a single tube of double radius reduces resistance to R/16!',
    relatedIds: ['m4-poiseuille-flow-rate', 'm4-series-parallel-pipes'],
    dimensions: '[M L⁻⁴ T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-poiseuille-velocity-profile',
    name: 'Parabolic Velocity Profile in Poiseuille Flow',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Poiseuille Flow',
    type: 'equation',
    latex: 'u(r\') = \\frac{\\Delta p}{4\\eta L} \\left(r^2 - r\'^2\\right) = u_{\\max} \\left[1 - \\left(\\frac{r\'}{r}\\right)^2\\right]',
    description: 'The velocity distribution across the tube radius r\' is a paraboloid: zero at the tube wall (r\' = r) and reaching a peak at the central axis (r\' = 0).',
    variables: [
      { symbol: 'u(r\')', meaning: 'Flow velocity at radial distance r\' from center', unit: 'm/s' },
      { symbol: 'r\'', meaning: 'Radial coordinate measured from tube centerline (0 ≤ r\' ≤ r)', unit: 'm' },
      { symbol: 'r', meaning: 'Inner radius of the pipe', unit: 'm' },
      { symbol: 'u_{\\max}', meaning: 'Peak centerline velocity at r\' = 0', unit: 'm/s' }
    ],
    validity: [
      'Fully developed steady laminar flow',
      'Axisymmetric cylindrical coordinates'
    ],
    whenToUse: 'Use to find local fluid speed, shear rate at the wall, or maximum flow velocity.',
    examInsight: 'Maximum centerline velocity is EXACTLY TWICE the average velocity: u_max = 2 v_avg = Δp r² / (4η L).',
    relatedIds: ['m4-poiseuille-flow-rate', 'm4-wall-shear-stress-pipe'],
    dimensions: '[L T⁻¹]',
    isHighYield: true
  },
  {
    id: 'm4-wall-shear-stress-pipe',
    name: 'Wall Shear Stress in Laminar Pipe Flow',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Poiseuille Flow',
    type: 'equation',
    latex: "\\tau_w = -\\eta \\left.\\frac{du}{dr'}\\right|_{r'=r} = \\frac{r \\Delta p}{2L} = \\frac{D \\Delta p}{4L}",
    description: 'The maximum shear stress in a pipe flow occurs directly at the inner pipe wall, derived from a static force balance on a fluid cylinder: Δp (πr²) = τ_w (2πr L).',
    variables: [
      { symbol: '\\tau_w', meaning: 'Wall shear stress', unit: 'Pa' },
      { symbol: 'r', meaning: 'Pipe radius', unit: 'm' },
      { symbol: '\\Delta p', meaning: 'Pressure drop across length L', unit: 'Pa' },
      { symbol: 'L', meaning: 'Pipe length', unit: 'm' }
    ],
    validity: [
      'Steady pipe flow (holds for both laminar and turbulent flow!)',
      'Linear radial shear stress distribution: τ(r\') = τ_w (r\' / r)'
    ],
    whenToUse: 'Use to calculate friction drag on pipe wall or assess endothelial wall shear in arteries.',
    examInsight: 'Shear stress is ZERO at the centerline (r\' = 0) and MAXIMUM at the wall (r\' = r). In contrast, velocity is maximum at center and zero at wall!',
    relatedIds: ['m4-poiseuille-velocity-profile', 'm4-poiseuille-flow-rate'],
    dimensions: '[M L⁻¹ T⁻²]'
  },
  {
    id: 'm4-series-parallel-pipes',
    name: 'Pipes in Series and Parallel Networks',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Poiseuille Flow',
    type: 'equation',
    latex: 'R_{\\text{series}} = R_1 + R_2 = \\frac{8\\eta}{\\pi} \\left(\\frac{L_1}{r_1^4} + \\frac{L_2}{r_2^4}\\right), \\qquad \\frac{1}{R_{\\text{parallel}}} = \\frac{1}{R_1} + \\frac{1}{R_2}',
    description: 'Rules for combining hydraulic resistance of composite capillary tubes connected end-to-end (series: equal flow Q) or side-by-side (parallel: equal pressure drop Δp).',
    variables: [
      { symbol: 'R_{\\text{series}}', meaning: 'Equivalent resistance of series pipes', unit: 'Pa·s/m³' },
      { symbol: 'R_{\\text{parallel}}', meaning: 'Equivalent resistance of parallel pipes', unit: 'Pa·s/m³' },
      { symbol: 'L_1, L_2', meaning: 'Lengths of individual tube segments', unit: 'm' },
      { symbol: 'r_1, r_2', meaning: 'Radii of individual tube segments', unit: 'm' }
    ],
    validity: [
      'Laminar flow throughout all branches',
      'Negligible entrance/junction losses'
    ],
    whenToUse: 'Use for compound capillary viscometers and vascular branch modeling.',
    examInsight: 'In series tubes with radii r₁ and r₂, pressure drops divide as Δp₁ / Δp₂ = (L₁ / L₂) · (r₂ / r₁)⁴.',
    relatedIds: ['m4-hydraulic-resistance', 'm4-poiseuille-flow-rate'],
    dimensions: '[M L⁻⁴ T⁻¹]'
  },
  {
    id: 'm4-viscous-dissipation-power',
    name: 'Viscous Dissipation Rate in Pipe Flow',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Poiseuille Flow',
    type: 'equation',
    latex: 'P_{\\text{diss}} = Q \\Delta p = \\frac{\\pi r^4 (\\Delta p)^2}{8\\eta L} = \\frac{8\\eta L Q^2}{\\pi r^4} = I^2 R \\text{ analog}',
    description: 'Rate of mechanical energy loss converted into heat by viscous friction in a laminar pipe flow, equal to volumetric flow rate multiplied by pressure drop.',
    variables: [
      { symbol: 'P_{\\text{diss}}', meaning: 'Viscous dissipation power', unit: 'W (J/s)' },
      { symbol: 'Q', meaning: 'Volume flow rate', unit: 'm³/s' },
      { symbol: '\\Delta p', meaning: 'Pressure drop', unit: 'Pa' }
    ],
    validity: [
      'Steady laminar pipe flow',
      'Represents rate of entropy generation and head loss'
    ],
    whenToUse: 'Use to calculate pump power needed to maintain viscous flow against pipe friction.',
    examInsight: 'Pumping power required scales as P ∝ Q² / r⁴ for a given flow rate Q, or P ∝ (Δp)² r⁴ for a given pressure.',
    relatedIds: ['m4-poiseuille-flow-rate', 'm4-hydraulic-resistance'],
    dimensions: '[M L² T⁻³]'
  },
  {
    id: 'm4-turbulent-drag-quadratic',
    name: 'Turbulent High-Speed Drag Equation',
    module: 'Viscosity & Fluid Dynamics',
    moduleId: 4,
    category: 'Flow Regimes',
    type: 'equation',
    latex: 'F_d = \\frac{1}{2} C_d \\rho A v^2',
    description: 'At high Reynolds numbers (Re > 1000), inertial forces dominate over viscous shear: drag is dominated by pressure wake separation and scales quadratically with speed.',
    variables: [
      { symbol: 'F_d', meaning: 'Form drag force', unit: 'N' },
      { symbol: 'C_d', meaning: 'Drag coefficient (≈ 0.47 for sphere, ≈ 1.0 for cylinder)', unit: 'dimensionless' },
      { symbol: '\\rho', meaning: 'Fluid density', unit: 'kg/m³' },
      { symbol: 'A', meaning: 'Frontal projected area (πr² for sphere)', unit: 'm²' },
      { symbol: 'v', meaning: 'Relative flow speed', unit: 'm/s' }
    ],
    validity: [
      'High Reynolds number turbulent regime (Re ≫ 1)',
      'Contrasts with low Re Stokes drag where F_d ∝ v'
    ],
    whenToUse: 'Use for skydivers, cars, baseballs, and large falling rocks where Stokes’ law fails.',
    examInsight: 'Terminal velocity in turbulent drag scales as v_t ∝ √r (NOT r² as in Stokes flow!).',
    relatedIds: ['m4-stokes-law', 'm4-terminal-velocity-sphere'],
    dimensions: '[M L T⁻²]'
  },

  // ==========================================
  // MODULE 5: SURFACE TENSION & CAPILLARITY
  // ==========================================
  {
    id: 'm5-surface-tension-force-def',
    name: 'Surface Tension Definition (Force per Unit Length)',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Surface Tension',
    type: 'core',
    latex: '\\gamma = \\frac{F}{l} = \\frac{F_{\\text{surface}}}{l_{\\text{contact}}}',
    description: 'Surface tension is the tensile force acting perpendicular to an imaginary line of unit length drawn along the liquid surface, arising from unbalanced inward intermolecular cohesion.',
    variables: [
      { symbol: '\\gamma', meaning: 'Surface tension coefficient (or T or S)', unit: 'N/m' },
      { symbol: 'F', meaning: 'Tangential tensile force along surface', unit: 'N' },
      { symbol: 'l', meaning: 'Length of contact line', unit: 'm' }
    ],
    validity: [
      'Static liquid interface in thermodynamic equilibrium',
      'Depends on the nature of the liquid, adjacent gas/vapor, and temperature'
    ],
    whenToUse: 'Use to calculate forces on floating needles, slider wires, and insects walking on water.',
    examInsight: 'Surface tension has dimensions [M T⁻²] (or [M L⁰ T⁻²]). Water at 20 °C has γ ≈ 0.0728 N/m = 72.8 dyne/cm.',
    relatedIds: ['m5-surface-energy-work', 'm5-soap-film-two-surfaces'],
    dimensions: '[M T⁻²]',
    isHighYield: true
  },
  {
    id: 'm5-surface-energy-work',
    name: 'Surface Energy & Work Done in Area Expansion',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Surface Energy',
    type: 'core',
    latex: '\\Delta W = \\Delta U_s = \\gamma \\Delta A',
    description: 'Work required to isothermally increase the surface area of a liquid interface by ΔA, equal to the increase in excess surface potential energy.',
    variables: [
      { symbol: '\\Delta W', meaning: 'Work done to expand interface', unit: 'J (or N·m)' },
      { symbol: '\\Delta U_s', meaning: 'Increase in surface free energy', unit: 'J' },
      { symbol: '\\gamma', meaning: 'Surface tension (equivalent to surface energy density)', unit: 'J/m² = N/m' },
      { symbol: '\\Delta A', meaning: 'Increase in total surface area', unit: 'm²' }
    ],
    validity: [
      'Isothermal, quasi-static surface expansion',
      'Valid for a single liquid interface'
    ],
    whenToUse: 'Use for calculating work done in blowing bubbles, atomizing droplets, or pulling slider wires.',
    examInsight: 'Surface tension γ is IDENTICAL to surface energy density: 1 N/m = 1 J/m²! Both have dimensions [M T⁻²].',
    relatedIds: ['m5-surface-tension-force-def', 'm5-soap-film-two-surfaces'],
    dimensions: '[M T⁻²]',
    isHighYield: true
  },
  {
    id: 'm5-soap-film-two-surfaces',
    name: 'Soap Film Force & Energy (Factor of Two)',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Surface Energy',
    type: 'equation',
    latex: 'F_{\\text{wire}} = 2 \\gamma l, \\qquad \\Delta W = 2 \\gamma \\Delta A_{\\text{frame}}',
    description: 'A thin soap film stretched on a wire frame has TWO distinct liquid-air interfaces (front and back). Both interfaces contribute equal surface tension force.',
    variables: [
      { symbol: 'F_{\\text{wire}}', meaning: 'Force needed to hold slider wire in equilibrium', unit: 'N' },
      { symbol: 'l', meaning: 'Length of the sliding wire', unit: 'm' },
      { symbol: '\\gamma', meaning: 'Surface tension of soap solution', unit: 'N/m' },
      { symbol: '\\Delta A_{\\text{frame}}', meaning: 'One-sided planar area increase of frame', unit: 'm²' }
    ],
    validity: [
      'Thin liquid film bounded by air on both sides (two independent interfaces)',
      'Static equilibrium'
    ],
    whenToUse: 'Use for U-shaped wire frames with sliding crossbars and thin soap films.',
    examInsight: 'IISER NUMBER ONE TRAP: A soap film in air ALWAYS has 2 surfaces! Hence F = 2γl and W = 2γΔA. For a pure liquid surface (like water in a dish), there is only 1 surface: F = γl.',
    relatedIds: ['m5-surface-energy-work', 'm5-excess-pressure-soap-bubble'],
    dimensions: '[M T⁻²]',
    isHighYield: true
  },
  {
    id: 'm5-droplet-coalescence-energy',
    name: 'Work Done in Splitting / Coalescence of Drops',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Surface Energy',
    type: 'conservation',
    latex: 'W_{\\text{split}} = 4\\pi \\gamma \\left(N r^2 - R^2\\right) = 4\\pi \\gamma R^3 \\left(\\frac{1}{r} - \\frac{1}{R}\\right) = 4\\pi \\gamma R^2 \\left(N^{1/3} - 1\\right)',
    description: 'When one large drop of radius R is broken into N identical droplets of radius r (with R = N^{1/3} r), total surface area increases and work must be done. When N droplets coalesce, this energy is RELEASED as heat.',
    variables: [
      { symbol: 'W_{\\text{split}}', meaning: 'Work required to atomize drop (or energy released on coalescence)', unit: 'J' },
      { symbol: 'R', meaning: 'Radius of large single drop', unit: 'm' },
      { symbol: 'r', meaning: 'Radius of each small droplet (r = R / N^{1/3})', unit: 'm' },
      { symbol: 'N', meaning: 'Number of small droplets', unit: 'integer' },
      { symbol: '\\gamma', meaning: 'Surface tension of liquid', unit: 'N/m' }
    ],
    validity: [
      'Liquid volume conservation: (4/3)πR³ = N (4/3)πr³ ⟹ R³ = N r³',
      'Isothermal transformation'
    ],
    whenToUse: 'Use whenever a problem involves breaking a drop into droplets or coalescence of fog/mist.',
    examInsight: 'Coalescence RELEASES energy: temperature of the combined drop increases! Temperature rise is ΔT = 3γ / (ρ c) · (1/r - 1/R).',
    relatedIds: ['m5-surface-energy-work', 'm5-excess-pressure-liquid-drop'],
    dimensions: '[M L² T⁻²]',
    isHighYield: true
  },
  {
    id: 'm5-young-laplace-general',
    name: 'Young-Laplace Equation (Curved Interface)',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Excess Pressure',
    type: 'law',
    latex: '\\Delta p = p_{\\text{concave}} - p_{\\text{convex}} = \\gamma \\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right)',
    description: 'The fundamental law relating pressure jump across a curved fluid interface to surface tension and principal radii of curvature R₁ and R₂.',
    variables: [
      { symbol: '\\Delta p', meaning: 'Excess pressure on the concave (inner) side', unit: 'Pa' },
      { symbol: '\\gamma', meaning: 'Surface tension', unit: 'N/m' },
      { symbol: 'R_1, R_2', meaning: 'Principal orthogonal radii of curvature', unit: 'm' }
    ],
    validity: [
      'Static curved meniscus or membrane',
      'For sphere: R₁ = R₂ = R ⟹ Δp = 2γ/R; for cylinder: R₁ = R, R₂ = ∞ ⟹ Δp = γ/R; for plane: R₁ = R₂ = ∞ ⟹ Δp = 0'
    ],
    whenToUse: 'General master formula for pressure differences across any curved liquid surface.',
    examInsight: 'Pressure is ALWAYS GREATER on the CONCAVE side of the meniscus: p_concave = p_convex + Δp.',
    relatedIds: ['m5-excess-pressure-liquid-drop', 'm5-excess-pressure-soap-bubble'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm5-excess-pressure-liquid-drop',
    name: 'Excess Pressure Inside a Liquid Drop',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Excess Pressure',
    type: 'core',
    latex: '\\Delta p_{\\text{drop}} = p_{\\text{in}} - p_{\\text{out}} = \\frac{2\\gamma}{r}',
    description: 'The internal pressure of a spherical liquid drop of radius r suspended in air exceeds the external ambient pressure by 2γ/r across its single spherical interface.',
    variables: [
      { symbol: '\\Delta p_{\\text{drop}}', meaning: 'Excess pressure inside drop', unit: 'Pa' },
      { symbol: '\\gamma', meaning: 'Surface tension of liquid', unit: 'N/m' },
      { symbol: 'r', meaning: 'Radius of liquid drop', unit: 'm' },
      { symbol: 'p_{\\text{in}}', meaning: 'Absolute internal pressure (p_atm + 2γ/r)', unit: 'Pa' }
    ],
    validity: [
      'Spherical liquid drop in air (exactly ONE interface: liquid-gas)',
      'Static equilibrium'
    ],
    whenToUse: 'Use for raindrops, molten lead droplets, and oil drops in air.',
    examInsight: 'Excess pressure is inversely proportional to radius: Δp ∝ 1/r! Smaller drops have much HIGHER internal pressure than large drops.',
    relatedIds: ['m5-excess-pressure-soap-bubble', 'm5-excess-pressure-air-bubble-liquid'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm5-excess-pressure-soap-bubble',
    name: 'Excess Pressure Inside a Soap Bubble in Air',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Excess Pressure',
    type: 'core',
    latex: '\\Delta p_{\\text{bubble}} = p_{\\text{in}} - p_{\\text{out}} = \\frac{4\\gamma}{r}',
    description: 'A hollow soap bubble in air has TWO spherical interfaces (inner liquid-air interface and outer liquid-air interface), creating double the excess pressure of a liquid drop of the same radius.',
    variables: [
      { symbol: '\\Delta p_{\\text{bubble}}', meaning: 'Excess pressure inside hollow bubble', unit: 'Pa' },
      { symbol: '\\gamma', meaning: 'Surface tension of soap solution', unit: 'N/m' },
      { symbol: 'r', meaning: 'Radius of soap bubble', unit: 'm' }
    ],
    validity: [
      'Hollow thin spherical film in gas (inner radius ≈ outer radius ≈ r)',
      'Two active liquid-gas interfaces'
    ],
    whenToUse: 'Use for soap bubbles blown in air.',
    examInsight: 'CLASSIC EXAM COMPARISON: Liquid drop = 2γ/r (1 surface). Soap bubble in air = 4γ/r (2 surfaces). Air bubble inside liquid = 2γ/r (1 surface)!',
    relatedIds: ['m5-excess-pressure-liquid-drop', 'm5-excess-pressure-air-bubble-liquid'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm5-excess-pressure-air-bubble-liquid',
    name: 'Excess Pressure Inside an Air Bubble in Liquid',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Excess Pressure',
    type: 'equation',
    latex: '\\Delta p_{\\text{cavity}} = p_{\\text{in}} - p_{\\text{liquid}} = \\frac{2\\gamma}{r} \\implies p_{\\text{in}} = p_0 + \\rho g h + \\frac{2\\gamma}{r}',
    description: 'An air cavity or steam bubble submerged at depth h inside a liquid has only ONE interface (inner air against surrounding liquid), so its excess pressure is 2γ/r.',
    variables: [
      { symbol: 'p_{\\text{in}}', meaning: 'Absolute pressure inside submerged bubble', unit: 'Pa' },
      { symbol: 'p_0', meaning: 'Atmospheric pressure at liquid surface', unit: 'Pa' },
      { symbol: 'h', meaning: 'Depth of bubble below liquid surface', unit: 'm' },
      { symbol: '\\gamma', meaning: 'Surface tension of liquid', unit: 'N/m' },
      { symbol: 'r', meaning: 'Radius of cavity', unit: 'm' }
    ],
    validity: [
      'Cavity bubble fully immersed in liquid (single interface)',
      'Static equilibrium at depth h'
    ],
    whenToUse: 'Use for boiling cavities, cavitation bubbles, and diver air bubbles rising from depth.',
    examInsight: 'Many students see "bubble" and mistakenly write 4γ/r! An air bubble in water has only ONE interface, so it is 2γ/r, NOT 4γ/r.',
    relatedIds: ['m5-excess-pressure-soap-bubble', 'm5-excess-pressure-liquid-drop'],
    dimensions: '[M L⁻¹ T⁻²]',
    isHighYield: true
  },
  {
    id: 'm5-soap-bubble-connected-paradox',
    name: 'Connected Soap Bubbles (Two-Bubble Paradox)',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Excess Pressure',
    type: 'rule',
    latex: '\\Delta p_1 = \\frac{4\\gamma}{r_1} > \\Delta p_2 = \\frac{4\\gamma}{r_2} \\quad (\\text{for } r_1 < r_2)',
    description: 'When two soap bubbles of unequal radii r₁ < r₂ are connected by a tube with an open stopcock, air flows from the SMALLER bubble into the LARGER bubble.',
    variables: [
      { symbol: 'r_1', meaning: 'Radius of smaller bubble', unit: 'm' },
      { symbol: 'r_2', meaning: 'Radius of larger bubble', unit: 'm' },
      { symbol: '\\Delta p_1, \\Delta p_2', meaning: 'Excess pressures (p₁ > p₂)', unit: 'Pa' }
    ],
    validity: [
      'Connected hollow soap bubbles at isothermal temperature',
      'Gas flows down the pressure gradient from high pressure to low pressure'
    ],
    whenToUse: 'Classic conceptual problem on bubble stability and Young-Laplace mechanics.',
    examInsight: 'The smaller bubble has HIGHER internal pressure, so it shrinks further until it forms a spherical cap of radius r₂ matching the large bubble! The large bubble grows bigger.',
    relatedIds: ['m5-excess-pressure-soap-bubble', 'm5-common-interface-radius'],
    dimensions: 'Dimensionless [M⁰ L⁰ T⁰]',
    isHighYield: true
  },
  {
    id: 'm5-common-interface-radius',
    name: 'Radius of Common Interface of Contacting Bubbles',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Excess Pressure',
    type: 'equation',
    latex: 'R_{\\text{common}} = \\frac{r_1 r_2}{r_2 - r_1} \\quad (r_2 > r_1)',
    description: 'When two soap bubbles of radii r₁ and r₂ coalesce and share a common boundary film without bursting, the common film curves into the larger bubble with radius R_common.',
    variables: [
      { symbol: 'R_{\\text{common}}', meaning: 'Radius of curvature of common shared partition', unit: 'm' },
      { symbol: 'r_1', meaning: 'Radius of smaller bubble', unit: 'm' },
      { symbol: 'r_2', meaning: 'Radius of larger bubble', unit: 'm' }
    ],
    validity: [
      'Pressure balance across common partition: Δp_net = Δp₁ - Δp₂ = 4γ/r₁ - 4γ/r₂ = 4γ/R_common',
      'Curvature bulges INTO the larger bubble (concave towards smaller bubble)'
    ],
    whenToUse: 'Use to calculate the curvature of the dividing film between adjoining soap bubbles.',
    examInsight: 'Notice formula is 1/R_common = 1/r₁ - 1/r₂. If both bubbles are identical (r₁ = r₂), R_common = ∞ (the common film is perfectly flat!).',
    relatedIds: ['m5-soap-bubble-connected-paradox', 'm5-excess-pressure-soap-bubble'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'm5-contact-angle-young-relation',
    name: 'Young’s Relation for Contact Angle',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Contact Angle',
    type: 'equation',
    latex: '\\cos \\theta = \\frac{\\gamma_{sv} - \\gamma_{sl}}{\\gamma_{lv}}',
    description: 'Horizontal equilibrium force balance at the three-phase contact line (solid, liquid, vapor) determining the equilibrium contact angle θ.',
    variables: [
      { symbol: '\\theta', meaning: 'Contact angle measured inside the liquid', unit: 'rad or deg' },
      { symbol: '\\gamma_{sv}', meaning: 'Solid-vapor interfacial tension', unit: 'N/m' },
      { symbol: '\\gamma_{sl}', meaning: 'Solid-liquid interfacial tension', unit: 'N/m' },
      { symbol: '\\gamma_{lv}', meaning: 'Liquid-vapor surface tension', unit: 'N/m' }
    ],
    validity: [
      'Static equilibrium on a smooth, flat, chemically homogeneous solid substrate',
      'Contact angle θ is ALWAYS measured INSIDE the liquid phase'
    ],
    whenToUse: 'Use to predict wetting vs non-wetting behavior from interfacial tensions.',
    examInsight: 'Wetting conditions: (1) θ < 90°: Acute angle, liquid wets solid, concave meniscus (water on glass). (2) θ > 90°: Obtuse angle, non-wetting, convex meniscus (mercury on glass). (3) θ = 0°: Complete wetting (pure water on clean glass).',
    relatedIds: ['m5-capillary-rise-jurins-law', 'm5-temperature-dependence-surface-tension'],
    dimensions: 'Dimensionless [M⁰ L⁰ T⁰]',
    isHighYield: true
  },
  {
    id: 'm5-capillary-rise-jurins-law',
    name: 'Capillary Rise & Depression (Jurin’s Law)',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Capillarity',
    type: 'law',
    latex: 'h = \\frac{2\\gamma \\cos \\theta}{\\rho g r} = \\frac{4\\gamma \\cos \\theta}{\\rho g D}',
    description: 'The equilibrium vertical height to which a liquid rises (or depresses) inside a narrow vertical capillary tube of internal radius r.',
    variables: [
      { symbol: 'h', meaning: 'Capillary rise height (positive for rise, negative for depression)', unit: 'm' },
      { symbol: '\\gamma', meaning: 'Surface tension of liquid', unit: 'N/m' },
      { symbol: '\\theta', meaning: 'Contact angle between liquid and tube wall', unit: 'rad or deg' },
      { symbol: '\\rho', meaning: 'Liquid density', unit: 'kg/m³' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' },
      { symbol: 'r', meaning: 'Internal radius of capillary tube', unit: 'm' },
      { symbol: 'D', meaning: 'Internal diameter (2r)', unit: 'm' }
    ],
    validity: [
      'Narrow cylindrical capillary (meniscus is approximately spherical cap)',
      'Derived by balancing upward vertical surface tension component around perimeter (2πr γ cos θ) with the weight of raised liquid column (πr² h ρ g)'
    ],
    whenToUse: 'Use to calculate capillary rise of water in soil, tree sap ascent, wick action in lamps, or mercury capillary depression.',
    examInsight: 'If θ > 90° (e.g. mercury on glass, θ ≈ 135°), cos θ < 0, so h is NEGATIVE! The liquid is depressed below the outside reservoir level.',
    relatedIds: ['m5-meniscus-radius-relation', 'm5-insufficient-tube-length'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'm5-meniscus-radius-relation',
    name: 'Meniscus Radius & Invariant Law',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Capillarity',
    type: 'equation',
    latex: 'R_{\\text{meniscus}} = \\frac{r}{\\cos \\theta} \\implies h R_{\\text{meniscus}} = \\frac{2\\gamma}{\\rho g} = \\text{constant}',
    description: 'Relates the radius of curvature of the spherical liquid meniscus R_meniscus to the capillary tube radius r and contact angle θ.',
    variables: [
      { symbol: 'R_{\\text{meniscus}}', meaning: 'Radius of curvature of the meniscus', unit: 'm' },
      { symbol: 'r', meaning: 'Internal radius of the capillary tube', unit: 'm' },
      { symbol: '\\theta', meaning: 'Contact angle', unit: 'rad or deg' },
      { symbol: 'h', meaning: 'Capillary rise height', unit: 'm' }
    ],
    validity: [
      'Spherical meniscus cap',
      'Product h · R_meniscus depends solely on liquid properties (2γ / ρg), independent of tube radius'
    ],
    whenToUse: 'Use when meniscus radius of curvature is given instead of tube radius or contact angle.',
    examInsight: 'For complete wetting (θ = 0), cos θ = 1, so R_meniscus = r: the meniscus is a perfect hemisphere of radius equal to tube radius.',
    relatedIds: ['m5-capillary-rise-jurins-law', 'm5-insufficient-tube-length'],
    dimensions: '[L²]',
    isHighYield: true
  },
  {
    id: 'm5-insufficient-tube-length',
    name: 'Capillary Tube of Insufficient Length',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Capillarity',
    type: 'rule',
    latex: 'h R = h\' R\' = l R\' \\implies R\' = \\frac{h}{l} R > R \\quad (\\text{for } l < h)',
    description: 'If a capillary tube of length l < h is immersed in liquid, the liquid rises to the very top rim but DOES NOT OVERFLOW; instead, the meniscus flattens to a larger radius of curvature R\'.',
    variables: [
      { symbol: 'l', meaning: 'Actual available length of tube above liquid surface (l < h)', unit: 'm' },
      { symbol: 'h', meaning: 'Theoretical Jurin rise height for infinite tube', unit: 'm' },
      { symbol: 'R', meaning: 'Original meniscus radius of curvature', unit: 'm' },
      { symbol: 'R\'', meaning: 'New, flatter meniscus radius of curvature (R\' = hR/l)', unit: 'm' }
    ],
    validity: [
      'Tube length l is shorter than equilibrium Jurin height h',
      'Liquid remains at the top lip without overflowing like a fountain'
    ],
    whenToUse: 'Universal favorite trick question in IISER IAT and JEE Advanced.',
    examInsight: 'WATER NEVER OVERFLOWS! If it overflowed, it would create a perpetual motion machine of the first kind (free continuous energy). The meniscus simply flattens until l · R\' = h · R.',
    relatedIds: ['m5-capillary-rise-jurins-law', 'm5-meniscus-radius-relation'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'm5-capillary-energy-heat-loss',
    name: 'Energy Balance in Capillary Rise (Heat Dissipation)',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Capillarity',
    type: 'equation',
    latex: 'W_{\\text{surface}} = 2\\pi r \\gamma h = 2 U_g, \\qquad U_g = \\frac{1}{2}\\pi r^2 \\rho g h^2 \\implies Q_{\\text{heat}} = U_g = \\frac{1}{2} W_{\\text{surface}}',
    description: 'Total work done by surface tension during capillary ascent is TWICE the gravitational potential energy gained by the liquid column; the remaining 50% is dissipated as heat by viscous damping.',
    variables: [
      { symbol: 'W_{\\text{surface}}', meaning: 'Work performed by surface tension upward force', unit: 'J' },
      { symbol: 'U_g', meaning: 'Gain in gravitational potential energy of raised liquid (center of mass at h/2)', unit: 'J' },
      { symbol: 'Q_{\\text{heat}}', meaning: 'Energy dissipated as heat during ascent', unit: 'J' }
    ],
    validity: [
      'Complete ascent from rest to static equilibrium',
      'Assumes θ = 0 (complete wetting)'
    ],
    whenToUse: 'High-yield thermodynamic energy balance questions.',
    examInsight: 'Exactly HALF (50%) of the work done by surface tension is stored as gravitational potential energy; the other 50% is unavoidably dissipated as heat as the column settles!',
    relatedIds: ['m5-capillary-rise-jurins-law', 'm5-surface-energy-work'],
    dimensions: '[M L² T⁻²]'
  },
  {
    id: 'm5-temperature-dependence-surface-tension',
    name: 'Temperature Dependence of Surface Tension & Surfactants',
    module: 'Surface Tension & Capillarity',
    moduleId: 5,
    category: 'Surface Tension',
    type: 'rule',
    latex: '\\gamma(T) = \\gamma_0 \\left(1 - \\alpha \\Delta T\\right), \\qquad \\gamma(T_c) = 0 \\text{ at critical point}',
    description: 'Surface tension decreases almost linearly with temperature and vanishes completely at the critical temperature T_c. Adding detergents/surfactants drastically reduces surface tension.',
    variables: [
      { symbol: '\\gamma(T)', meaning: 'Surface tension at temperature T', unit: 'N/m' },
      { symbol: '\\gamma_0', meaning: 'Surface tension at 0 °C', unit: 'N/m' },
      { symbol: '\\alpha', meaning: 'Temperature coefficient of surface tension', unit: 'K⁻¹' },
      { symbol: 'T_c', meaning: 'Critical thermodynamic temperature', unit: 'K' }
    ],
    validity: [
      'Valid up to near critical temperature where liquid-gas interface vanishes',
      'Surfactant addition adsorbs at interface, disrupting water hydrogen bonds'
    ],
    whenToUse: 'Use for conceptual questions explaining why hot water cleans clothes better than cold water.',
    examInsight: 'Hot water has lower surface tension, so it wets fabric pores much more effectively. Adding soap lowers γ further, enabling water to penetrate grease.',
    relatedIds: ['m5-surface-tension-force-def', 'm5-contact-angle-young-relation'],
    dimensions: '[M T⁻²]'
  }
];

export const FORMULA_VAULT_CARDS = FORMULA_VAULT_ENTRIES;

export const PRESSURE_TABLE: PressureTableItem[] = [
  {
    concept: 'Fluid Pressure Definition',
    symbol: 'p',
    governingFormula: 'p = F_\\perp / A',
    siUnit: 'Pa (N/m²)',
    dimensions: '[M L⁻¹ T⁻²]',
    physicalSignificance: 'Isotropic compressive normal force per unit contact area in static equilibrium.',
    validityConditions: 'Stationary fluid; normal force with zero static shear stress.'
  },
  {
    concept: 'Hydrostatic Pressure at Depth',
    symbol: 'p(h)',
    governingFormula: 'p = p_0 + \\rho g h',
    siUnit: 'Pa',
    dimensions: '[M L⁻¹ T⁻²]',
    physicalSignificance: 'Absolute pressure at depth h below open liquid surface under gravity.',
    validityConditions: 'Incompressible liquid (constant ρ), uniform downward gravity g.'
  },
  {
    concept: 'Vertical Pressure Gradient',
    symbol: 'dp/dz',
    governingFormula: 'dp/dz = -\\rho g',
    siUnit: 'Pa/m',
    dimensions: '[M L⁻² T⁻²]',
    physicalSignificance: 'Fundamental rate of pressure decrease with vertical altitude z.',
    validityConditions: 'General static fluid; applies to compressible atmosphere as well.'
  },
  {
    concept: 'Gauge Pressure',
    symbol: 'p_gauge',
    governingFormula: 'p_gauge = p_abs - p_atm = \\rho g h',
    siUnit: 'Pa',
    dimensions: '[M L⁻¹ T⁻²]',
    physicalSignificance: 'Pressure relative to ambient atmospheric baseline; can be negative (suction).',
    validityConditions: 'Measured relative to local ambient barometric pressure.'
  },
  {
    concept: 'Pascal’s Principle (Hydraulics)',
    symbol: '\\Delta p',
    governingFormula: '\\Delta p_1 = \\Delta p_2 \\implies F_2 = F_1(A_2 / A_1)',
    siUnit: 'Pa',
    dimensions: '[M L⁻¹ T⁻²]',
    physicalSignificance: 'Pressure applied to enclosed fluid transmits undiminished to all boundaries.',
    validityConditions: 'Enclosed incompressible static fluid; pistons at same elevation.'
  },
  {
    concept: 'Hydraulic Piston Displacement',
    symbol: '\\Delta x_2',
    governingFormula: '\\Delta x_2 = \\Delta x_1 (A_1 / A_2)',
    siUnit: 'm',
    dimensions: '[L]',
    physicalSignificance: 'Volume conservation trade-off: force is gained at the expense of distance.',
    validityConditions: 'Incompressible fluid, zero leakage.'
  },
  {
    concept: 'Torricellian Barometer',
    symbol: 'p_atm',
    governingFormula: 'p_atm = \\rho_Hg g h_baro',
    siUnit: 'Pa',
    dimensions: '[M L⁻¹ T⁻²]',
    physicalSignificance: 'Atmospheric pressure balanced by 760 mm vertical mercury column.',
    validityConditions: 'Torricellian vacuum at sealed top; column height is strictly vertical.'
  },
  {
    concept: 'Open U-Tube Manometer',
    symbol: '\\Delta p',
    governingFormula: 'p_gas - p_atm = \\rho_m g \\Delta h',
    siUnit: 'Pa',
    dimensions: '[M L⁻¹ T⁻²]',
    physicalSignificance: 'Direct gauge pressure measurement from differential liquid column height.',
    validityConditions: 'Static equilibrium, gas density negligible compared to liquid.'
  },
  {
    concept: 'Archimedes Buoyant Force',
    symbol: 'F_B',
    governingFormula: 'F_B = \\rho_f g V_disp',
    siUnit: 'N',
    dimensions: '[M L T⁻²]',
    physicalSignificance: 'Net upward hydrostatic force equals weight of displaced fluid.',
    validityConditions: 'Body submerged in static fluid under gravity.'
  },
  {
    concept: 'Law of Flotation',
    symbol: 'V_sub / V_0',
    governingFormula: 'V_sub / V_0 = \\rho_s / \\rho_f',
    siUnit: 'dimensionless',
    dimensions: '[M⁰ L⁰ T⁰]',
    physicalSignificance: 'Submerged volume fraction of floating body equals ratio of solid to fluid density.',
    validityConditions: 'Freely floating in static equilibrium (\\rho_s \\le \\rho_f).'
  }
];

export const FLOW_TABLE: FlowTableItem[] = [
  {
    flowQuantity: 'Streamline & Steady Flow',
    symbol: 'v(x,y,z)',
    definingFormula: '\\partial v / \\partial t = 0, \\quad v \\times dr = 0',
    siUnit: 'm/s',
    dimensions: '[L T⁻¹]',
    conservationLaw: 'Kinematic definition of steady laminar state',
    iiserKeyInsight: 'Streamlines never cross; crowding indicates high speed.'
  },
  {
    flowQuantity: 'Volume Flow Rate (Discharge)',
    symbol: 'Q',
    definingFormula: 'Q = A v_avg = \\iint v \\cdot dA',
    siUnit: 'm³/s (or L/s)',
    dimensions: '[L³ T⁻¹]',
    conservationLaw: 'Volume conservation (incompressible)',
    iiserKeyInsight: 'Conversion: 1 m³/s = 1000 L/s = 60,000 L/min.'
  },
  {
    flowQuantity: 'Mass Flow Rate',
    symbol: 'dm/dt',
    definingFormula: 'dm/dt = \\rho Q = \\rho A v_avg',
    siUnit: 'kg/s',
    dimensions: '[M T⁻¹]',
    conservationLaw: 'Law of conservation of matter',
    iiserKeyInsight: 'In steady flow, dm/dt is strictly conserved even if fluid compresses.'
  },
  {
    flowQuantity: 'General Continuity Equation',
    symbol: '\\rho A v',
    definingFormula: '\\rho_1 A_1 v_1 = \\rho_2 A_2 v_2',
    siUnit: 'kg/s',
    dimensions: '[M T⁻¹]',
    conservationLaw: 'Continuity of mass along stream tube',
    iiserKeyInsight: 'Essential for high-speed gas flow where density changes.'
  },
  {
    flowQuantity: 'Incompressible Continuity',
    symbol: 'A v',
    definingFormula: 'A_1 v_1 = A_2 v_2 = Q = \\text{const}',
    siUnit: 'm³/s',
    dimensions: '[L³ T⁻¹]',
    conservationLaw: 'Incompressible mass conservation',
    iiserKeyInsight: 'Speed is inversely proportional to cross-sectional area.'
  },
  {
    flowQuantity: 'Circular Pipe Speed Ratio',
    symbol: 'v₂ / v₁',
    definingFormula: 'v_2 / v_1 = (r_1 / r_2)^2 = (D_1 / D_2)^2',
    siUnit: 'dimensionless',
    dimensions: '[M⁰ L⁰ T⁰]',
    conservationLaw: 'Area geometry scaling',
    iiserKeyInsight: 'Halving pipe diameter increases speed 4-fold!'
  },
  {
    flowQuantity: 'Parallel Capillary Branching',
    symbol: 'v_branch',
    definingFormula: 'A_main v_main = N A_branch v_branch',
    siUnit: 'm/s',
    dimensions: '[L T⁻¹]',
    conservationLaw: 'Multi-branch mass balance',
    iiserKeyInsight: 'Blood speed drops drastically in capillaries due to huge aggregate area.'
  },
  {
    flowQuantity: 'Gravitational Stream Necking',
    symbol: 'r(y)',
    definingFormula: 'r(y) = r_0 (1 + 2gy / v_0^2)^{-1/4}',
    siUnit: 'm',
    dimensions: '[L]',
    conservationLaw: 'Continuity + free fall kinematics',
    iiserKeyInsight: 'Falling tap stream narrows with fourth-root dependence on fall depth.'
  },
  {
    flowQuantity: 'Critical Laminar Velocity',
    symbol: 'v_c',
    definingFormula: 'v_c = Re_c \\eta / (\\rho D)',
    siUnit: 'm/s',
    dimensions: '[L T⁻¹]',
    conservationLaw: 'Dynamical stability boundary',
    iiserKeyInsight: 'Threshold speed where laminar streamlines break into turbulence (Re ≈ 2000).'
  }
];

export const BERNOULLI_TABLE: BernoulliTableItem[] = [
  {
    application: 'General Bernoulli Form (Energy)',
    governingFormula: 'p + \\frac{1}{2}\\rho v^2 + \\rho g y = \\text{const}',
    assumptions: 'Steady, incompressible, non-viscous, irrotational along a streamline',
    keyVariables: 'p (Pa), v (m/s), y (m), \\rho (kg/m³)',
    limitingCondition: 'Cannot cross pumps, turbines, or viscous boundary layers',
    examTakeaway: 'Work-energy theorem applied to an ideal streamline fluid parcel.'
  },
  {
    application: 'Head Formulation',
    governingFormula: 'p/(\\rho g) + v^2/(2g) + y = H',
    assumptions: 'Same 5 ideal flow conditions; divided by specific weight',
    keyVariables: 'Pressure head, velocity head, datum head (meters)',
    limitingCondition: 'Valid for uniform density liquid columns',
    examTakeaway: 'Each term has dimensions of length [L], directly read on manometers.'
  },
  {
    application: 'Horizontal Pipe Flow',
    governingFormula: 'p_1 - p_2 = \\frac{1}{2}\\rho (v_2^2 - v_1^2)',
    assumptions: 'Horizontal flow (y₁ = y₂), no elevation difference',
    keyVariables: 'Pressure drop Δp, speeds v₁, v₂',
    limitingCondition: 'Neglects viscous pipe wall friction losses',
    examTakeaway: 'Fast-moving fluid has LOW static pressure; high speed = low wall pressure.'
  },
  {
    application: 'Stagnation Pressure & Pitot Tube',
    governingFormula: 'p_stag = p_static + \\frac{1}{2}\\rho v^2 \\implies v = \\sqrt{2\\Delta p / \\rho}',
    assumptions: 'Fluid brought reversibly to rest at impact nose',
    keyVariables: 'p_stag, p_static, flowing fluid density ρ',
    limitingCondition: 'Impact hole must face directly into oncoming flow',
    examTakeaway: 'Airspeed calculation: dynamic pressure q = ½ρv² converted to kinetic speed.'
  },
  {
    application: 'Torricelli Efflux (Infinite Tank)',
    governingFormula: 'v_efflux = \\sqrt{2gh}',
    assumptions: 'A_tank ≫ A_orifice; tank and orifice both open to atmosphere',
    keyVariables: 'Depth h below liquid surface, gravity g',
    limitingCondition: 'Inviscid exit; neglects orifice vena contracta contraction',
    examTakeaway: 'Efflux speed is IDENTICAL to free-fall speed from height h; density-independent!'
  },
  {
    application: 'Torricelli (Finite Tank Correction)',
    governingFormula: 'v_2 = \\sqrt{2gh / [1 - (A_2 / A_1)^2]}',
    assumptions: 'Tank area A₁ not negligible compared to hole A₂',
    keyVariables: 'Area ratio A₂/A₁, depth h',
    limitingCondition: 'A₂ < A₁',
    examTakeaway: 'Exact efflux speed is slightly faster than √(2gh) due to top surface motion.'
  },
  {
    application: 'Efflux Jet Horizontal Range',
    governingFormula: 'R = 2\\sqrt{h(H - h)}',
    assumptions: 'Horizontal orifice at depth h, tank on flat ground',
    keyVariables: 'Total liquid depth H, hole depth h',
    limitingCondition: 'Neglects air resistance on the jet trajectory',
    examTakeaway: 'Symmetric in h and (H-h): holes at 2 m and 8 m (in 10 m tank) have identical range!'
  },
  {
    application: 'Maximum Range Optimization',
    governingFormula: 'R_max = H \\quad \\text{at} \\quad h = H/2',
    assumptions: 'Differentiating R² = 4(hH - h²) with respect to h',
    keyVariables: 'Hole placed at midpoint h = H/2',
    limitingCondition: 'Tank base on ground datum',
    examTakeaway: 'Max range equals total height H, occurring precisely at half-depth.'
  },
  {
    application: 'Tank Emptying Duration',
    governingFormula: 'T = (A_tank / A_hole) \\sqrt{2H / g}',
    assumptions: 'Quasi-steady Torricelli efflux draining to zero head',
    keyVariables: 'Initial height H, area ratio A_tank/A_hole',
    limitingCondition: 'Constant tank cross section; small hole',
    examTakeaway: 'Draining the top half takes only 29.3% of total time; bottom half takes 70.7%!'
  },
  {
    application: 'Venturi Flow Meter',
    governingFormula: 'Q = A_2 \\sqrt{2(p_1 - p_2) / [\\rho (1 - (A_2/A_1)^2)]}',
    assumptions: 'Horizontal contraction, ideal inviscid flow',
    keyVariables: 'Inlet area A₁, throat area A₂, pressure differential Δp',
    limitingCondition: 'Discharge coefficient C_d ≈ 0.98 in real meters',
    examTakeaway: 'Directly measures volumetric flow from differential pressure gauge reading.'
  }
];

export const VISCOSITY_TABLE: ViscosityTableItem[] = [
  {
    phenomenon: 'Newton’s Law of Viscosity',
    symbol: '\\tau',
    formula: '\\tau = \\eta (du/dy)',
    siUnit: 'Pa (N/m²)',
    dimensions: '[M L⁻¹ T⁻²]',
    regimeOrCondition: 'Laminar Couette flow, Newtonian fluid',
    scalingBehavior: 'Linear in velocity gradient du/dy'
  },
  {
    phenomenon: 'Parallel Plate Shearing Force',
    symbol: 'F',
    formula: 'F = \\eta A (v / d)',
    siUnit: 'N',
    dimensions: '[M L T⁻²]',
    regimeOrCondition: 'Thin gap d between flat sliding plates',
    scalingBehavior: 'F ∝ A, F ∝ v, F ∝ 1/d'
  },
  {
    phenomenon: 'Dynamic Viscosity Units',
    symbol: '\\eta',
    formula: '1 \\text{ Pa}\\cdot\\text{s} = 1 \\text{ N}\\cdot\\text{s/m}^2 = 10 \\text{ Poise}',
    siUnit: 'Pa·s = kg/(m·s)',
    dimensions: '[M L⁻¹ T⁻¹]',
    regimeOrCondition: 'Standard fluid property',
    scalingBehavior: 'Water at 20 °C has η ≈ 1.0 × 10⁻³ Pa·s (1 cP)'
  },
  {
    phenomenon: 'Kinematic Viscosity',
    symbol: '\\nu',
    formula: '\\nu = \\eta / \\rho',
    siUnit: 'm²/s (1 Stokes = 10⁻⁴ m²/s)',
    dimensions: '[L² T⁻¹]',
    regimeOrCondition: 'Momentum diffusivity',
    scalingBehavior: 'Air has HIGHER kinematic viscosity than water!'
  },
  {
    phenomenon: 'Stokes’ Creeping Drag Force',
    symbol: 'F_d',
    formula: 'F_d = 6\\pi \\eta r v',
    siUnit: 'N',
    dimensions: '[M L T⁻²]',
    regimeOrCondition: 'Smooth sphere, creeping flow Re_p < 1',
    scalingBehavior: 'Linear in radius r and speed v (F_d ∝ r v)'
  },
  {
    phenomenon: 'Terminal Velocity of Sphere',
    symbol: 'v_t',
    formula: 'v_t = \\frac{2}{9} \\frac{r^2 (\\rho_s - \\rho_f) g}{\\eta}',
    siUnit: 'm/s',
    dimensions: '[L T⁻¹]',
    regimeOrCondition: 'Stokes flow weight = buoyancy + drag',
    scalingBehavior: 'Quadratic in radius: v_t ∝ r² (doubling r quadruples v_t)'
  },
  {
    phenomenon: 'Reynolds Number',
    symbol: 'Re',
    formula: 'Re = \\rho v D / \\eta = v D / \\nu',
    siUnit: 'dimensionless',
    dimensions: '[M⁰ L⁰ T⁰]',
    regimeOrCondition: 'Inertia / Viscous force ratio',
    scalingBehavior: 'Re < 2000 (Laminar), Re > 4000 (Turbulent)'
  },
  {
    phenomenon: 'Poiseuille Tube Flow Rate',
    symbol: 'Q',
    formula: 'Q = \\frac{\\pi r^4 \\Delta p}{8\\eta L}',
    siUnit: 'm³/s',
    dimensions: '[L³ T⁻¹]',
    regimeOrCondition: 'Laminar pipe flow, Newtonian fluid',
    scalingBehavior: 'EXTREME RADIUS SENSITIVITY: Q ∝ r⁴'
  },
  {
    phenomenon: 'Hydraulic Resistance',
    symbol: 'R_h',
    formula: 'R_h = \\Delta p / Q = 8\\eta L / (\\pi r^4)',
    siUnit: 'Pa·s/m³',
    dimensions: '[M L⁻⁴ T⁻¹]',
    regimeOrCondition: 'Fluid Ohm’s law analog (Δp = Q R_h)',
    scalingBehavior: 'Resistance scales inversely with fourth power of radius (1/r⁴)'
  },
  {
    phenomenon: 'Poiseuille Centerline Speed',
    symbol: 'u_max',
    formula: 'u_max = 2 v_avg = \\frac{r^2 \\Delta p}{4\\eta L}',
    siUnit: 'm/s',
    dimensions: '[L T⁻¹]',
    regimeOrCondition: 'Parabolic laminar velocity profile',
    scalingBehavior: 'Centerline speed is exactly DOUBLE the mean speed'
  }
];

export const SURFACE_TENSION_TABLE: SurfaceTensionTableItem[] = [
  {
    system: 'Surface Tension Definition',
    excessPressureOrFormula: '\\gamma = F / l = \\Delta W / \\Delta A',
    interfaceCount: '1 interface',
    geometricCondition: 'Linear boundary line',
    siUnit: 'N/m or J/m²',
    energyChangeOrForce: 'F = \\gamma l'
  },
  {
    system: 'Soap Film on Wire Frame',
    excessPressureOrFormula: 'F_wire = 2\\gamma l, \\quad \\Delta W = 2\\gamma \\Delta A',
    interfaceCount: '2 interfaces (front & back)',
    geometricCondition: 'Thin liquid membrane in air',
    siUnit: 'N (force), J (work)',
    energyChangeOrForce: 'Factor of 2 due to two liquid-air surfaces'
  },
  {
    system: 'Liquid Drop in Air',
    excessPressureOrFormula: '\\Delta p = 2\\gamma / r',
    interfaceCount: '1 interface (liquid-air)',
    geometricCondition: 'Spherical liquid volume',
    siUnit: 'Pa',
    energyChangeOrForce: 'p_in = p_atm + 2\\gamma / r'
  },
  {
    system: 'Soap Bubble in Air',
    excessPressureOrFormula: '\\Delta p = 4\\gamma / r',
    interfaceCount: '2 interfaces (inner & outer)',
    geometricCondition: 'Hollow spherical thin liquid shell',
    siUnit: 'Pa',
    energyChangeOrForce: 'p_in = p_atm + 4\\gamma / r (double the drop)'
  },
  {
    system: 'Air Bubble Inside Liquid',
    excessPressureOrFormula: '\\Delta p = 2\\gamma / r',
    interfaceCount: '1 interface (air-liquid)',
    geometricCondition: 'Submerged gas cavity at depth h',
    siUnit: 'Pa',
    energyChangeOrForce: 'p_in = p_atm + \\rho g h + 2\\gamma / r'
  },
  {
    system: 'Droplet Coalescence (N drops → 1 drop)',
    excessPressureOrFormula: '\\Delta U = 4\\pi \\gamma R^3 (1/r - 1/R)',
    interfaceCount: 'Surface area contracts',
    geometricCondition: 'R = N^{1/3} r (volume conserved)',
    siUnit: 'J (released as heat)',
    energyChangeOrForce: 'Area decreases by factor of (1 - N^{-1/3}); temperature rises'
  },
  {
    system: 'Capillary Rise (Jurin’s Law)',
    excessPressureOrFormula: 'h = (2\\gamma \\cos\\theta) / (\\rho g r)',
    interfaceCount: 'Meniscus contact perimeter',
    geometricCondition: 'Cylindrical tube of radius r',
    siUnit: 'm',
    energyChangeOrForce: 'Force balance: 2\\pi r \\gamma \\cos\\theta = \\pi r^2 h \\rho g'
  },
  {
    system: 'Capillary Depression (Mercury)',
    excessPressureOrFormula: 'h < 0 \\quad (\\theta > 90^\\circ, \\cos\\theta < 0)',
    interfaceCount: 'Convex meniscus',
    geometricCondition: 'Non-wetting liquid (e.g. Hg on glass \\theta \\approx 135^\\circ)',
    siUnit: 'm (downward depression)',
    energyChangeOrForce: 'Liquid level drops below outside reservoir'
  },
  {
    system: 'Insufficient Tube Length',
    excessPressureOrFormula: 'h R = l R\' \\implies R\' = (h / l) R',
    interfaceCount: 'Liquid reaches top rim (l < h)',
    geometricCondition: 'Flat top lip of short tube',
    siUnit: 'm (meniscus radius R\')',
    energyChangeOrForce: 'NO OVERFLOW! Meniscus flattens to maintain balance'
  },
  {
    system: 'Two Connected Soap Bubbles',
    excessPressureOrFormula: '\\Delta p_1 > \\Delta p_2 \\quad (\\text{for } r_1 < r_2)',
    interfaceCount: 'Connecting stopcock opened',
    geometricCondition: 'Unequal radii r₁ < r₂',
    siUnit: 'Pa',
    energyChangeOrForce: 'Air flows from small to large bubble; small bubble collapses'
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'insight-1',
    title: 'Pressure is a Scalar, Not a Vector',
    trap: 'Treating fluid pressure as a directed vector quantity pointing along force direction.',
    correctConcept: 'Pressure is an isotropic scalar. It has magnitude only; the compressive force it produces (dF = p dA n) is directed normal to whatever surface element is chosen.',
    formula: 'd\\vec{F} = p \\, dA \\, \\hat{n}',
    highYieldTag: 'Foundations'
  },
  {
    id: 'insight-2',
    title: 'Hydrostatic Paradox (Vessel Shape Invariance)',
    trap: 'Believing that a vessel holding a larger total weight of water exerts higher bottom pressure.',
    correctConcept: 'Hydrostatic pressure depends solely on vertical depth h, fluid density ρ, and gravity g. Base area and vessel volume/shape do not affect pressure at the bottom.',
    formula: 'p = p_0 + \\rho g h',
    highYieldTag: 'Statics'
  },
  {
    id: 'insight-3',
    title: 'Gauge vs Absolute Pressure in Tire Readings',
    trap: 'Using gauge pressure directly in thermodynamic equations like ideal gas law or absolute Bernoulli.',
    correctConcept: 'Pressure gauges measure difference relative to atmosphere. Absolute pressure is p_abs = p_gauge + p_atm. Always add 101.3 kPa when absolute pressure is required.',
    formula: 'p_{\\text{abs}} = p_{\\text{gauge}} + p_{\\text{atm}}',
    highYieldTag: 'Instrumentation'
  },
  {
    id: 'insight-4',
    title: 'Pascal’s Law Multiplies Force, NOT Energy',
    trap: 'Claiming a hydraulic lift produces free mechanical work.',
    correctConcept: 'Hydraulic lift gains force by A₂/A₁ at the exact proportional cost of output displacement (Δx₂ = Δx₁ · A₁/A₂). Work done is conserved: W_in = W_out.',
    formula: 'F_1 \\Delta x_1 = F_2 \\Delta x_2',
    highYieldTag: 'Hydraulics'
  },
  {
    id: 'insight-5',
    title: 'Pistons at Different Elevations in Hydraulic Press',
    trap: 'Equating F₁/A₁ to F₂/A₂ when the two pistons sit at different vertical heights.',
    correctConcept: 'Pascal’s law applies to pressure increments. If output piston is at height h above input piston, p₁ = p₂ + ρgh ⟹ F₁/A₁ = F₂/A₂ + ρgh.',
    formula: '\\frac{F_1}{A_1} = \\frac{F_2}{A_2} + \\rho g \\Delta h',
    highYieldTag: 'Hydraulics'
  },
  {
    id: 'insight-6',
    title: 'Buoyancy Depends on Fluid Density, NOT Solid Density',
    trap: 'Using the density of the submerged solid object in Archimedes’ formula.',
    correctConcept: 'Buoyant force equals the weight of DISPLACED FLUID: F_B = ρ_f g V_disp. The solid’s density ρ_s determines weight (W = ρ_s g V_0), but never the buoyant force itself.',
    formula: 'F_B = \\rho_f g V_{\\text{disp}}',
    highYieldTag: 'Buoyancy'
  },
  {
    id: 'insight-7',
    title: 'Apparent Weight Loss in Multiple Immersion Liquids',
    trap: 'Assuming buoyant force is proportional to total depth when submerged.',
    correctConcept: 'Once completely submerged, buoyant force is independent of depth h (since ρ_f is uniform). Apparent weight depends purely on volume and fluid density.',
    formula: 'W_{\\text{app}} = m g \\left(1 - \\frac{\\rho_f}{\\rho_s}\\right)',
    highYieldTag: 'Buoyancy'
  },
  {
    id: 'insight-8',
    title: 'Free Fall and Weightlessness Abolish Buoyancy',
    trap: 'Calculating buoyant force on a submerged cork in an elevator in free fall.',
    correctConcept: 'In free fall, effective gravity g_eff = g - g = 0. Hydrostatic pressure gradient vanishes (dp/dz = 0) and buoyant force becomes exactly zero!',
    formula: 'F_B = \\rho_f (g - a) V = 0 \\quad (\\text{when } a = g)',
    highYieldTag: 'Statics'
  },
  {
    id: 'insight-9',
    title: 'Area Scaling in Pipes: Diameter Squared',
    trap: 'Assuming fluid velocity doubles when pipe diameter is halved.',
    correctConcept: 'Area is proportional to diameter SQUARED (A = πD²/4). By continuity, halving diameter increases flow speed by 2² = 4 times!',
    formula: '\\frac{v_2}{v_1} = \\left(\\frac{D_1}{D_2}\\right)^2',
    highYieldTag: 'Continuity'
  },
  {
    id: 'insight-10',
    title: 'High Velocity Means LOW Static Pressure',
    trap: 'Intuitively guessing that fast-flowing water in a narrow pipe pushes harder on pipe walls.',
    correctConcept: 'Bernoulli’s law: where flow velocity is high, static pressure is LOW! The narrow constriction has lower static pressure than the wide section.',
    formula: 'p_1 + \\frac{1}{2}\\rho v_1^2 = p_2 + \\frac{1}{2}\\rho v_2^2',
    highYieldTag: 'Bernoulli'
  },
  {
    id: 'insight-11',
    title: 'Bernoulli Across Viscous Pipe Flow is INVALID',
    trap: 'Applying Bernoulli equation to find pressure drop along a uniform horizontal pipe with viscous fluid.',
    correctConcept: 'For uniform pipe, v₁ = v₂ and y₁ = y₂, so ideal Bernoulli predicts Δp = 0! For real viscous fluids, pressure drops due to Poiseuille viscous friction (Δp = 8ηLQ / πr⁴).',
    formula: '\\Delta p_{\\text{viscous}} = \\frac{8\\eta L Q}{\\pi r^4}',
    highYieldTag: 'Viscosity'
  },
  {
    id: 'insight-12',
    title: 'Efflux Speed Independence from Fluid Density',
    trap: 'Thinking mercury will squirt out of an orifice faster or slower than water from equal depth.',
    correctConcept: 'Torricelli’s speed v = √(2gh) is completely independent of fluid density ρ! Both mercury and water leak at identical speed from the same depth h.',
    formula: 'v = \\sqrt{2gh}',
    highYieldTag: 'Efflux'
  },
  {
    id: 'insight-13',
    title: 'Equal Horizontal Jet Range from Complementary Depths',
    trap: 'Assuming the deepest hole always gives the maximum horizontal range on ground.',
    correctConcept: 'Horizontal range R = 2√[h(H-h)] is symmetric! Holes at depths h and (H-h) produce identical range. Maximum range R_max = H occurs at exact midpoint h = H/2.',
    formula: 'R = 2\\sqrt{h(H - h)}, \\quad R_{\\max} = H \\text{ at } h = H/2',
    highYieldTag: 'Efflux'
  },
  {
    id: 'insight-14',
    title: 'Draining Top Half vs Bottom Half of Tank',
    trap: 'Assuming draining the top half of a water tank takes half the total emptying time.',
    correctConcept: 'As liquid level drops, efflux velocity decreases. Draining from H to H/2 takes only 29.3% of the time, while the lower half takes 70.7% of the total emptying duration!',
    formula: 'T_{H \\to H/2} = T \\left(1 - \\frac{1}{\\sqrt{2}}\\right) \\approx 0.293 T',
    highYieldTag: 'Efflux'
  },
  {
    id: 'insight-15',
    title: 'Dynamic Viscosity vs Kinematic Viscosity Units',
    trap: 'Confusing Pa·s (dynamic) with m²/s (kinematic viscosity).',
    correctConcept: 'Dynamic viscosity η has SI unit Pa·s = N·s/m² = kg/(m·s) and dimensions [M L⁻¹ T⁻¹]. Kinematic viscosity ν = η/ρ has SI unit m²/s and dimensions [L² T⁻¹].',
    formula: '\\nu = \\frac{\\eta}{\\rho}',
    highYieldTag: 'Viscosity'
  },
  {
    id: 'insight-16',
    title: 'Liquid vs Gas Viscosity with Temperature',
    trap: 'Stating that all fluids become less viscous when heated.',
    correctConcept: 'Liquid viscosity DECREASES with temperature (cohesive bonds break). Gas viscosity INCREASES with temperature (molecular collision rate and momentum exchange increase).',
    formula: '\\eta_{\\text{liquid}} \\downarrow \\quad \\text{vs} \\quad \\eta_{\\text{gas}} \\uparrow \\text{ with } T',
    highYieldTag: 'Viscosity'
  },
  {
    id: 'insight-17',
    title: 'Stokes’ Law Strictly Requires Creeping Flow (Re < 1)',
    trap: 'Applying F_d = 6πηrv to high-speed baseballs or skydivers in air.',
    correctConcept: 'Stokes’ law is valid ONLY for creeping laminar flow (Re < 1). For high speeds (Re > 1000), drag is turbulent form drag proportional to v² (F_d = ½ C_d ρ A v²).',
    formula: 'Re_p = \\frac{\\rho_f v (2r)}{\\eta} < 1',
    highYieldTag: 'Stokes’ Flow'
  },
  {
    id: 'insight-18',
    title: 'Terminal Velocity Scales with Radius Squared',
    trap: 'Assuming a sphere twice as large falls twice as fast in a viscous fluid.',
    correctConcept: 'Weight scales with volume (r³), while Stokes drag scales with r. Force balance yields terminal speed proportional to r SQUARED: v_t ∝ r²! Doubling radius increases speed 4-fold.',
    formula: 'v_t = \\frac{2}{9}\\frac{r^2(\\rho_s - \\rho_f)g}{\\eta} \\propto r^2',
    highYieldTag: 'Stokes’ Flow'
  },
  {
    id: 'insight-19',
    title: 'Poiseuille Flow: Fourth Power of Radius Sensitivity',
    trap: 'Thinking an artery narrowed by 20% reduces blood flow by 20%.',
    correctConcept: 'Poiseuille discharge scales as r⁴! If radius is 80% of normal (r₂ = 0.8 r₁), flow rate drops to (0.8)⁴ = 0.4096 — a massive 59% reduction in blood flow for just a 20% stenosis!',
    formula: 'Q \\propto r^4',
    highYieldTag: 'Poiseuille'
  },
  {
    id: 'insight-20',
    title: 'Liquid Drop (2γ/r) vs Soap Bubble (4γ/r)',
    trap: 'Using 4γ/r for liquid droplets or air bubbles submerged in water.',
    correctConcept: 'Liquid drop in air has ONE interface ⟹ Δp = 2γ/r. Air bubble inside liquid has ONE interface ⟹ Δp = 2γ/r. Only a hollow soap bubble in air has TWO interfaces ⟹ Δp = 4γ/r.',
    formula: '\\Delta p_{\\text{drop}} = \\frac{2\\gamma}{r} \\quad \\text{vs} \\quad \\Delta p_{\\text{bubble}} = \\frac{4\\gamma}{r}',
    highYieldTag: 'Surface Tension'
  },
  {
    id: 'insight-21',
    title: 'Connected Bubbles: Small Bubble Blows Into Big Bubble',
    trap: 'Thinking air flows from large bubble to small bubble to equalize their sizes.',
    correctConcept: 'Smaller bubble has smaller radius, so HIGHER internal pressure (Δp = 4γ/r). Air flows from high pressure to low pressure: the small bubble shrinks and large bubble expands!',
    formula: 'p_1 > p_2 \\quad (\\text{when } r_1 < r_2)',
    highYieldTag: 'Surface Tension'
  },
  {
    id: 'insight-22',
    title: 'Capillary Tube of Insufficient Length NEVER Overflows',
    trap: 'Imagining liquid fountains out of a short capillary tube.',
    correctConcept: 'Liquid rises to the very top rim and STOPS. The meniscus curvature flattens to a larger radius R\' such that h · R = l · R\', conserving energy without overflow.',
    formula: 'l \\cdot R\' = h \\cdot R \\implies R\' = \\frac{h}{l} R',
    highYieldTag: 'Capillarity'
  }
];

export const VERIFIED_TEST_CASES: TestCase[] = [
  {
    id: 'test-a',
    name: 'Test A — Hydrostatic Gauge & Absolute Pressure',
    category: 'Pressure & Statics',
    inputs: { 'Depth h': '10.0 m', 'Fluid density ρ': '1000 kg/m³', 'Gravity g': '9.80 m/s²', 'Atmospheric p₀': '1.013 × 10⁵ Pa' },
    expectedFormula: 'p_gauge = ρ g h, p_abs = p₀ + ρ g h',
    expectedResult: 'p_gauge = 98.0 kPa (9.800 × 10⁴ Pa), p_abs = 199.3 kPa (1.993 × 10⁵ Pa)',
    scientificCheck: 'Exact hydrostatic calculation at 10 m depth in fresh water'
  },
  {
    id: 'test-b',
    name: 'Test B — Hydraulic Force Multiplication & Work',
    category: 'Pressure & Statics',
    inputs: { 'Input Area A₁': '10.0 cm²', 'Output Area A₂': '200.0 cm²', 'Input Force F₁': '150 N', 'Input Stroke Δx₁': '0.20 m (20 cm)' },
    expectedFormula: 'F₂ = F₁(A₂/A₁), Δx₂ = Δx₁(A₁/A₂), W = F₁Δx₁ = F₂Δx₂',
    expectedResult: 'F₂ = 3000 N, Δx₂ = 0.010 m (1.0 cm), Work = 30.0 J (conserved)',
    scientificCheck: '20-fold force amplification with 20-fold displacement reduction'
  },
  {
    id: 'test-c',
    name: 'Test C — Buoyancy & Floating Iceberg Submerged Fraction',
    category: 'Pressure & Statics',
    inputs: { 'Ice density ρ_s': '917 kg/m³', 'Seawater density ρ_f': '1025 kg/m³' },
    expectedFormula: 'V_sub / V₀ = ρ_s / ρ_f',
    expectedResult: 'Submerged fraction = 89.46% (0.8946), Visible fraction = 10.54% (0.1054)',
    scientificCheck: 'Standard oceanographic iceberg flotation ratio'
  },
  {
    id: 'test-d',
    name: 'Test D — Apparent Weight of Submerged Metal Sphere',
    category: 'Pressure & Statics',
    inputs: { 'Mass m': '2.0 kg', 'Steel density ρ_s': '8000 kg/m³', 'Water density ρ_f': '1000 kg/m³', 'Gravity g': '9.80 m/s²' },
    expectedFormula: 'W_app = m g (1 - ρ_f / ρ_s)',
    expectedResult: 'True Weight = 19.60 N, W_app = 17.15 N (loss of 2.45 N = 12.5% buoyancy reduction)',
    scientificCheck: 'Hydrostatic apparent weight reduction in water'
  },
  {
    id: 'test-e',
    name: 'Test E — Equation of Continuity Velocity Scaling',
    category: 'Streamline Flow',
    inputs: { 'Inlet Diameter D₁': '4.0 cm', 'Throat Diameter D₂': '2.0 cm', 'Inlet Speed v₁': '1.50 m/s' },
    expectedFormula: 'v₂ = v₁ (D₁ / D₂)² = v₁ (A₁ / A₂)',
    expectedResult: 'v₂ = 6.00 m/s (Fourfold speed amplification)',
    scientificCheck: 'Exact inverse-square diameter continuity scaling'
  },
  {
    id: 'test-f',
    name: 'Test F — Volumetric & Mass Flow Rate in Water Pipe',
    category: 'Streamline Flow',
    inputs: { 'Pipe Diameter D': '0.050 m (5 cm)', 'Flow Speed v': '2.0 m/s', 'Water Density ρ': '1000 kg/m³' },
    expectedFormula: 'Q = (π D² / 4) v, dm/dt = ρ Q',
    expectedResult: 'Q = 3.927 × 10⁻³ m³/s (3.927 L/s), dm/dt = 3.927 kg/s',
    scientificCheck: 'Standard domestic water supply line discharge'
  },
  {
    id: 'test-g',
    name: 'Test G — Bernoulli Horizontal Pressure Drop',
    category: 'Bernoulli’s Principle',
    inputs: { 'Speed v₁': '2.0 m/s', 'Speed v₂': '6.0 m/s', 'Water Density ρ': '1000 kg/m³' },
    expectedFormula: 'Δp = ½ ρ (v₂² - v₁²)',
    expectedResult: 'Δp = 16,000 Pa (16.0 kPa = 0.158 atm)',
    scientificCheck: 'Inviscid horizontal streamline dynamic pressure drop'
  },
  {
    id: 'test-h',
    name: 'Test H — Torricelli Efflux Speed & Horizontal Projectile Range',
    category: 'Bernoulli’s Principle',
    inputs: { 'Orifice Depth h': '5.0 m', 'Total Tank Height H': '10.0 m', 'Gravity g': '9.80 m/s²' },
    expectedFormula: 'v = √(2gh), R = 2√(h(H - h))',
    expectedResult: 'v = 9.899 m/s, Range R = 10.00 m (Maximum possible range = H)',
    scientificCheck: 'Midpoint hole h = H/2 produces maximum horizontal range R_max = H'
  },
  {
    id: 'test-i',
    name: 'Test I — Venturi Flow Meter Discharge',
    category: 'Bernoulli’s Principle',
    inputs: { 'Inlet Area A₁': '0.020 m²', 'Throat Area A₂': '0.005 m²', 'Pressure Drop Δp': '3000 Pa', 'Liquid Density ρ': '1000 kg/m³' },
    expectedFormula: 'Q = A₁ A₂ √[2 Δp / (ρ (A₁² - A₂²))]',
    expectedResult: 'Q = 0.01265 m³/s (12.65 L/s), v₁ = 0.632 m/s, v₂ = 2.530 m/s',
    scientificCheck: 'Venturi contraction volumetric discharge'
  },
  {
    id: 'test-j',
    name: 'Test J — Viscous Shear Stress Between Parallel Plates',
    category: 'Viscosity & Drag',
    inputs: { 'Plate Area A': '0.25 m²', 'Gap thickness d': '1.0 mm (10⁻³ m)', 'Plate Speed v': '0.50 m/s', 'Viscosity η': '0.80 Pa·s (motor oil)' },
    expectedFormula: 'τ = η (v / d), F = τ A',
    expectedResult: 'Shear stress τ = 400 Pa, Required pulling force F = 100.0 N',
    scientificCheck: 'Linear laminar Couette shear flow force'
  },
  {
    id: 'test-k',
    name: 'Test K — Stokes’ Viscous Drag on Falling Sphere',
    category: 'Viscosity & Drag',
    inputs: { 'Sphere Radius r': '1.0 mm (10⁻³ m)', 'Velocity v': '0.050 m/s', 'Glycerin Viscosity η': '1.00 Pa·s' },
    expectedFormula: 'F_d = 6π η r v',
    expectedResult: 'F_d = 9.425 × 10⁻⁴ N (0.9425 mN), Re_p = 0.126 < 1 (Creeping flow confirmed)',
    scientificCheck: 'Low-Reynolds creeping drag verification'
  },
  {
    id: 'test-l',
    name: 'Test L — Terminal Settling Velocity of Steel Sphere in Glycerin',
    category: 'Viscosity & Drag',
    inputs: { 'Radius r': '1.0 mm (10⁻³ m)', 'Steel density ρ_s': '7800 kg/m³', 'Glycerin density ρ_f': '1260 kg/m³', 'Viscosity η': '1.00 Pa·s', 'Gravity g': '9.80 m/s²' },
    expectedFormula: 'v_t = (2/9) r² (ρ_s - ρ_f) g / η',
    expectedResult: 'v_t = 0.01424 m/s (1.424 cm/s), Net effective weight = 2.686 × 10⁻⁴ N',
    scientificCheck: 'Equilibrium terminal velocity in falling-ball viscometer'
  },
  {
    id: 'test-m',
    name: 'Test M — Reynolds Number & Flow Regime Boundary',
    category: 'Viscosity & Drag',
    inputs: { 'Pipe Diameter D': '0.020 m (2 cm)', 'Velocity v': '0.10 m/s', 'Water Density ρ': '1000 kg/m³', 'Viscosity η': '1.00 × 10⁻³ Pa·s' },
    expectedFormula: 'Re = ρ v D / η',
    expectedResult: 'Re = 2000 (Exact threshold between laminar and transition flow)',
    scientificCheck: 'Critical Reynolds threshold for circular pipe flow'
  },
  {
    id: 'test-n',
    name: 'Test N — Poiseuille Laminar Capillary Discharge',
    category: 'Viscosity & Drag',
    inputs: { 'Capillary Radius r': '0.50 mm (5 × 10⁻⁴ m)', 'Length L': '0.20 m', 'Pressure Drop Δp': '2000 Pa', 'Water Viscosity η': '1.00 × 10⁻³ Pa·s' },
    expectedFormula: 'Q = (π r⁴ Δp) / (8 η L)',
    expectedResult: 'Q = 2.454 × 10⁻⁷ m³/s (0.2454 mL/s = 14.73 mL/min)',
    scientificCheck: 'Laminar Poiseuille flow in glass capillary'
  },
  {
    id: 'test-o',
    name: 'Test O — Poiseuille Fourth-Power Radius Scaling',
    category: 'Viscosity & Drag',
    inputs: { 'Radius ratio r₂ / r₁': '0.90 (10% radius constriction)', 'Length, viscosity, Δp': 'Constant' },
    expectedFormula: 'Q₂ / Q₁ = (r₂ / r₁)⁴',
    expectedResult: 'Q₂ / Q₁ = (0.90)⁴ = 0.6561 (34.39% reduction in volumetric discharge!)',
    scientificCheck: 'High-yield r⁴ sensitivity demonstration'
  },
  {
    id: 'test-p',
    name: 'Test P — Surface Tension Work on Wire Frame (Two Surfaces)',
    category: 'Surface Tension',
    inputs: { 'Wire Length l': '0.10 m (10 cm)', 'Slider Travel Δx': '0.050 m (5 cm)', 'Soap Solution γ': '0.030 N/m' },
    expectedFormula: 'F = 2 γ l, W = F Δx = 2 γ l Δx',
    expectedResult: 'Holding Force F = 0.0060 N (6.0 mN), Work Done W = 3.00 × 10⁻⁴ J (0.30 mJ)',
    scientificCheck: 'Factor of 2 rigorously applied for double-sided thin soap film'
  },
  {
    id: 'test-q',
    name: 'Test Q — Excess Pressure in Water Drop vs Soap Bubble',
    category: 'Surface Tension',
    inputs: { 'Radius r': '1.0 mm (10⁻³ m)', 'Water Surface Tension γ_w': '0.072 N/m', 'Soap Surface Tension γ_s': '0.030 N/m' },
    expectedFormula: 'Δp_drop = 2γ_w / r, Δp_bubble = 4γ_s / r',
    expectedResult: 'Δp_drop = 144.0 Pa, Δp_bubble = 120.0 Pa (if γ equal, bubble is 2× drop)',
    scientificCheck: 'One-interface vs two-interface Young-Laplace comparison'
  },
  {
    id: 'test-r',
    name: 'Test R — Coalescence of 1000 Micro-Droplets',
    category: 'Surface Tension',
    inputs: { 'Droplet Count N': '1000', 'Initial radius r': '1.0 μm (10⁻⁶ m)', 'Water γ': '0.072 N/m' },
    expectedFormula: 'R = N^{1/3} r = 10.0 μm, ΔU = 4π γ (N r² - R²)',
    expectedResult: 'Surface area reduced by 90.0%, Energy Released ΔU = 8.143 × 10⁻¹⁰ J',
    scientificCheck: 'Exothermic droplet coalescence energy calculation'
  },
  {
    id: 'test-s',
    name: 'Test S — Capillary Rise of Pure Water in Glass Tube',
    category: 'Surface Tension',
    inputs: { 'Tube Radius r': '0.25 mm (2.5 × 10⁻⁴ m)', 'Surface Tension γ': '0.073 N/m', 'Contact Angle θ': '0° (cos θ = 1)', 'Water Density ρ': '1000 kg/m³', 'Gravity g': '9.80 m/s²' },
    expectedFormula: 'h = (2 γ cos θ) / (ρ g r)',
    expectedResult: 'h = 0.05959 m (5.96 cm rise)',
    scientificCheck: 'Standard laboratory Jurin capillary ascent'
  },
  {
    id: 'test-t',
    name: 'Test T — Capillary Depression of Mercury in Glass Tube',
    category: 'Surface Tension',
    inputs: { 'Tube Radius r': '0.50 mm (5.0 × 10⁻⁴ m)', 'Mercury Tension γ': '0.465 N/m', 'Contact Angle θ': '135° (cos 135° = -0.7071)', 'Mercury Density ρ': '13,600 kg/m³', 'Gravity g': '9.80 m/s²' },
    expectedFormula: 'h = (2 γ cos θ) / (ρ g r)',
    expectedResult: 'h = -0.00986 m (-9.86 mm depression below reservoir surface)',
    scientificCheck: 'Convex non-wetting capillary depression for mercury on glass'
  }
];
