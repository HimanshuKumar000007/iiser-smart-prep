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
  id: 'phy_mech_fluid',
  chapterNumber: 9,
  title: 'Mechanical Properties of Fluids',
  subject: 'Physics',
  totalModules: 5,
  estimatedTime: '3.5 Hours',
  standard: 'IISER IAT / NCERT Class 11',
  syllabusScope: "Pressure; Streamline flow; Bernoulli's principle; Viscosity; Surface tension.",
  description: "Comprehensive study of fluids at rest and in motion covering hydrostatic pressure, Pascal's principle, streamline flow, equation of continuity, Bernoulli's theorem, viscosity, Stokes' law, terminal velocity, and surface tension with capillarity."
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'pressure_fluid_statics',
    slug: 'pressure-and-fluid-statics',
    title: 'Pressure and Fluid Statics — Understanding Forces Inside Fluids',
    shortTitle: 'Pressure',
    duration: '28 min',
    difficulty: 'Easy',
    description: 'Normal compressive fluid forces, definition of pressure as a scalar, depth-dependent hydrostatic pressure P = P₀ + ρgh, gauge vs absolute pressure, Pascal\'s principle, and hydraulic mechanical advantage.',
    learningMilestones: [
      'Define pressure as normal force per unit area P = F_⊥ / A in Pa ([M L⁻¹ T⁻²]) and explain its scalar character in static fluids',
      'Derive hydrostatic pressure P = P₀ + ρgh from vertical fluid column equilibrium under constant density',
      'Distinguish absolute pressure from gauge pressure (P_gauge = ρgh) and resolve the hydrostatic paradox',
      'Apply Pascal\'s law to hydraulic systems: F₂/A₂ = F₁/A₁ and explain conservation of mechanical work (A₁d₁ = A₂d₂)'
    ]
  },
  {
    id: 'streamline_flow_continuity',
    slug: 'streamline-flow-and-continuity',
    title: 'Streamline Flow — Fluid Motion, Continuity and Flow Patterns',
    shortTitle: 'Streamline Flow',
    duration: '25 min',
    difficulty: 'Medium',
    description: 'Kinematics of fluid flow, streamline tangents and flow trajectories, steady vs unsteady flow, laminar vs turbulent regimes, and mass conservation via the equation of continuity A₁v₁ = A₂v₂.',
    learningMilestones: [
      'Define streamlines as instantaneous velocity vector tangents and explain why they never cross in steady flow',
      'Differentiate steady flow (∂v/∂t = 0), laminar flow (layered gliding), and turbulent flow (chaotic vorticity)',
      'Derive the mass continuity equation ρ₁A₁v₁ = ρ₂A₂v₂ and simplify for incompressible fluids to A₁v₁ = A₂v₂ = Q',
      'Analyze flow rate conversions between cm³/s, L/s, and m³/s and evaluate tapering pipe flow velocities'
    ]
  },
  {
    id: 'bernoullis_principle',
    slug: 'bernoullis-principle-energy-conservation',
    title: "Bernoulli's Principle — Pressure, Speed and Energy in Fluid Flow",
    shortTitle: 'Bernoulli',
    duration: '32 min',
    difficulty: 'Hard',
    description: 'Work-energy theorem for flowing fluids, Bernoulli\'s conservation law P + ½ρv² + ρgh = constant, static vs dynamic pressure, Venturi meter constriction, Torricelli\'s efflux law v = √(2gh), and real aerodynamic applications.',
    learningMilestones: [
      'Derive Bernoulli\'s equation from work-energy balance along a streamline for steady, incompressible, non-viscous flow',
      'Interpret the three volumetric energy densities: static pressure P, kinetic ½ρv², and gravitational potential ρgh',
      'Analyze horizontal flow Venturi constriction: P₁ - P₂ = ½ρ(v₂² - v₁²) and measure discharge rates',
      'Derive Torricelli\'s theorem of efflux v = √(2gh) and calculate container drainage and horizontal projectile range'
    ]
  },
  {
    id: 'viscosity_viscous_motion',
    slug: 'viscosity-internal-friction-and-terminal-velocity',
    title: 'Viscosity — Internal Friction and Resistance to Fluid Motion',
    shortTitle: 'Viscosity',
    duration: '30 min',
    difficulty: 'Medium',
    description: 'Inter-layer shear friction in fluids, Newton\'s law of viscosity F = ηA(dv/dy), dynamic vs kinematic viscosity, Stokes\' drag law for creeping spheres F = 6πηrv, terminal falling velocity, and Reynolds number flow regimes.',
    learningMilestones: [
      'Define dynamic viscosity coefficient η from Newton\'s shear law F = ηA(dv/dy) with units of Pa·s = N·s/m² (poise)',
      'Distinguish dynamic viscosity η from kinematic viscosity ν = η/ρ ([L² T⁻¹])',
      'State Stokes\' law F_drag = 6πηrv and verify its validity criteria in low Reynolds number creeping flow (Re ≪ 1)',
      'Derive sphere terminal velocity v_t = 2r²(ρ_s - ρ_f)g / (9η) from the 3-force balance (weight, buoyancy, Stokes drag)'
    ]
  },
  {
    id: 'surface_tension_capillarity',
    slug: 'surface-tension-molecular-forces-and-capillarity',
    title: 'Surface Tension — Molecular Forces, Liquid Surfaces and Capillary Action',
    shortTitle: 'Surface Tension',
    duration: '35 min',
    difficulty: 'Hard',
    description: 'Intermolecular cohesive attractions, surface free energy ΔE = γΔA, surface tension force γ = F/L, excess pressure in liquid droplets (2γ/r) vs soap bubbles (4γ/r), contact angles, and Jurin\'s law of capillary rise.',
    learningMilestones: [
      'Explain molecular origin of surface tension from asymmetric inward cohesive attraction at the liquid-gas interface',
      'Formulate surface tension γ = F/L (N/m) and prove dimensional equivalence to surface energy per unit area (J/m²)',
      'Derive Laplace excess pressure: single-interface liquid drop ΔP = 2γ/r vs double-interface soap bubble ΔP = 4γ/r',
      'Derive Jurin\'s capillary rise formula h = 2γ cos θ / (ρ g r) and analyze wetting vs non-wetting menisci'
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
  {
    id: 'f01',
    name: "Definition of Fluid Pressure",
    category: "Pressure",
    latex: "P = \\frac{F_\\perp}{A}",
    description: "Normal compressive force exerted per unit area by a fluid at rest on a contact boundary.",
    variables: [
      { symbol: "P", meaning: "Fluid pressure (scalar quantity)", unit: "Pa = N/m²" },
      { symbol: "F_\\perp", meaning: "Component of force perpendicular to boundary surface", unit: "N" },
      { symbol: "A", meaning: "Contact surface area", unit: "m²" }
    ],
    conditions: "Fluid must be at rest. Pressure is an isotropic scalar at a point. Dimensional formula: [M L⁻¹ T⁻²]."
  },
  {
    id: 'f02',
    name: "Hydrostatic Pressure Formula",
    category: "Pressure",
    latex: "P = P_0 + \\rho g h",
    description: "Absolute pressure at vertical depth h beneath the surface of a static liquid under gravity.",
    variables: [
      { symbol: "P", meaning: "Absolute pressure at depth h", unit: "Pa" },
      { symbol: "P_0", meaning: "Pressure at the reference upper surface (often atmospheric)", unit: "Pa" },
      { symbol: "\\rho", meaning: "Mass density of the static fluid", unit: "kg/m³" },
      { symbol: "g", meaning: "Local acceleration due to gravity", unit: "m/s²" },
      { symbol: "h", meaning: "Vertical depth below the reference liquid surface", unit: "m" }
    ],
    conditions: "Valid for static, incompressible fluids (ρ = constant) in uniform gravitational fields. Independent of container shape."
  },
  {
    id: 'f03',
    name: "Gauge Pressure Relation",
    category: "Pressure",
    latex: "P_{\\text{gauge}} = P - P_{\\text{atm}} = \\rho g h",
    description: "Difference between absolute measured pressure and ambient local atmospheric pressure.",
    variables: [
      { symbol: "P_{\\text{gauge}}", meaning: "Gauge pressure (relative reading above atmospheric)", unit: "Pa" },
      { symbol: "P", meaning: "Absolute pressure", unit: "Pa" },
      { symbol: "P_{\\text{atm}}", meaning: "Standard atmospheric reference pressure (~101.3 kPa)", unit: "Pa" }
    ],
    conditions: "Can be positive (overpressure) or negative (vacuum / suction). Always verify whether gauge or absolute is specified."
  },
  {
    id: 'f04',
    name: "Pascal's Law & Hydraulic Advantage",
    category: "Pressure",
    latex: "\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\implies F_2 = F_1 \\left(\\frac{A_2}{A_1}\\right) = F_1 \\left(\\frac{d_2}{d_1}\\right)^2",
    description: "Pressure applied to an enclosed static incompressible fluid is transmitted equally to all points on the container boundaries.",
    variables: [
      { symbol: "F_1", meaning: "Applied input force on piston 1", unit: "N" },
      { symbol: "A_1", meaning: "Cross-sectional area of input cylinder", unit: "m²" },
      { symbol: "F_2", meaning: "Amplified output force generated at piston 2", unit: "N" },
      { symbol: "A_2", meaning: "Cross-sectional area of load cylinder", unit: "m²" }
    ],
    conditions: "Assumes negligible piston friction and fluid weight, incompressible fluid, and equal elevation pistons. Volume conserved: A₁d₁ = A₂d₂."
  },
  {
    id: 'f05',
    name: "Volumetric Flow Rate",
    category: "Streamline Flow",
    latex: "Q = A \\cdot v = \\frac{\\Delta V}{\\Delta t}",
    description: "Volume of fluid traversing across a perpendicular cross-sectional area per unit elapsed time.",
    variables: [
      { symbol: "Q", meaning: "Volumetric discharge flow rate", unit: "m³/s" },
      { symbol: "A", meaning: "Cross-sectional area normal to flow direction", unit: "m²" },
      { symbol: "v", meaning: "Mean fluid flow velocity across area A", unit: "m/s" }
    ],
    conditions: "Dimensional formula: [M⁰ L³ T⁻¹]. Note conversions: 1 m³/s = 1000 L/s = 10⁶ cm³/s."
  },
  {
    id: 'f06',
    name: "Equation of Continuity (Mass Conservation)",
    category: "Streamline Flow",
    latex: "A_1 v_1 = A_2 v_2 = Q = \\text{constant}",
    description: "Direct expression of mass conservation for steady flow of an incompressible fluid along a streamtube.",
    variables: [
      { symbol: "A_1, A_2", meaning: "Cross-sectional areas at sections 1 and 2", unit: "m²" },
      { symbol: "v_1, v_2", meaning: "Fluid velocities at sections 1 and 2", unit: "m/s" }
    ],
    conditions: "Requires steady, incompressible fluid flow (constant density). For compressible gases: ρ₁A₁v₁ = ρ₂A₂v₂ = constant."
  },
  {
    id: 'f07',
    name: "Bernoulli's Conservation Equation",
    category: "Bernoulli",
    latex: "P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}",
    description: "Conservation of total mechanical energy per unit volume along a streamline for an ideal flowing fluid.",
    variables: [
      { symbol: "P", meaning: "Static fluid pressure (static pressure energy density)", unit: "Pa = J/m³" },
      { symbol: "\\frac{1}{2}\\rho v^2", meaning: "Dynamic pressure (kinetic energy density)", unit: "Pa = J/m³" },
      { symbol: "\\rho g h", meaning: "Hydrostatic potential energy density", unit: "Pa = J/m³" }
    ],
    conditions: "Valid strictly along a streamline for steady, incompressible, non-viscous (inviscid), irrotational flow with no work/heat transfer."
  },
  {
    id: 'f08',
    name: "Horizontal Venturi Flow Relation",
    category: "Bernoulli",
    latex: "P_1 - P_2 = \\frac{1}{2}\\rho (v_2^2 - v_1^2) = \\frac{1}{2}\\rho v_1^2 \\left[\\left(\\frac{A_1}{A_2}\\right)^2 - 1\\right]",
    description: "Pressure drop occurring when an ideal fluid accelerates into a narrower horizontal constriction (Venturi effect).",
    variables: [
      { symbol: "P_1 - P_2", meaning: "Differential static pressure drop from inlet to throat", unit: "Pa" },
      { symbol: "v_1, v_2", meaning: "Fluid flow speeds at inlet and throat sections", unit: "m/s" },
      { symbol: "A_1, A_2", meaning: "Cross-sectional areas at wide inlet and narrow throat", unit: "m²" }
    ],
    conditions: "Horizontal streamtube (h₁ = h₂). As cross-sectional area narrows, fluid speed increases and static pressure decreases."
  },
  {
    id: 'f09',
    name: "Torricelli's Law of Efflux",
    category: "Bernoulli",
    latex: "v = \\sqrt{2 g h}",
    description: "Speed of liquid discharging freely from a small orifice placed at vertical depth h beneath an open reservoir surface.",
    variables: [
      { symbol: "v", meaning: "Velocity of efflux escaping the orifice", unit: "m/s" },
      { symbol: "g", meaning: "Acceleration due to gravity", unit: "m/s²" },
      { symbol: "h", meaning: "Vertical depth of the orifice below free liquid surface", unit: "m" }
    ],
    conditions: "Assumes large reservoir area compared to hole (A_tank ≫ A_hole), negligible viscosity, and atmospheric pressure at both top surface and hole."
  },
  {
    id: 'f10',
    name: "Newton's Law of Viscosity",
    category: "Viscosity",
    latex: "F = \\eta A \\left|\\frac{dv}{dy}\\right|",
    description: "Tangential shear frictional force resisting relative laminar motion between adjacent parallel fluid layers.",
    variables: [
      { symbol: "F", meaning: "Viscous frictional drag force between fluid layers", unit: "N" },
      { symbol: "\\eta", meaning: "Coefficient of dynamic viscosity", unit: "Pa·s = N·s/m² = kg/(m·s)" },
      { symbol: "A", meaning: "Contact shear surface area between layers", unit: "m²" },
      { symbol: "dv/dy", meaning: "Transverse velocity gradient perpendicular to flow", unit: "s⁻¹" }
    ],
    conditions: "Valid for Newtonian fluids in laminar shear flow. 1 Pa·s = 10 poise = 1000 centipoise (cP)."
  },
  {
    id: 'f11',
    name: "Kinematic Viscosity",
    category: "Viscosity",
    latex: "\\nu = \\frac{\\eta}{\\rho}",
    description: "Ratio of dynamic viscosity to fluid density, quantifying momentum diffusivity.",
    variables: [
      { symbol: "\\nu", meaning: "Kinematic viscosity", unit: "m²/s" },
      { symbol: "\\eta", meaning: "Dynamic viscosity", unit: "Pa·s" },
      { symbol: "\\rho", meaning: "Fluid density", unit: "kg/m³" }
    ],
    conditions: "1 m²/s = 10⁴ stokes (St). Dimensional formula: [M⁰ L² T⁻¹]."
  },
  {
    id: 'f12',
    name: "Stokes' Drag Law",
    category: "Viscosity",
    latex: "F_{\\text{drag}} = 6 \\pi \\eta r v",
    description: "Viscous retarding force opposing the motion of a small spherical body moving slowly through a fluid.",
    variables: [
      { symbol: "F_{\\text{drag}}", meaning: "Viscous drag force opposing sphere motion", unit: "N" },
      { symbol: "\\eta", meaning: "Dynamic viscosity of the medium", unit: "Pa·s" },
      { symbol: "r", meaning: "Radius of the spherical body", unit: "m" },
      { symbol: "v", meaning: "Relative velocity of the sphere through the medium", unit: "m/s" }
    ],
    conditions: "Valid strictly for small rigid spheres moving slowly in unbounded fluids at low Reynolds numbers (creeping flow, Re ≪ 1)."
  },
  {
    id: 'f13',
    name: "Terminal Velocity of a Falling Sphere",
    category: "Viscosity",
    latex: "v_t = \\frac{2 r^2 (\\rho_s - \\rho_f) g}{9 \\eta}",
    description: "Constant asymptotic velocity attained when weight, upward buoyancy, and upward Stokes viscous drag achieve equilibrium.",
    variables: [
      { symbol: "v_t", meaning: "Terminal falling speed", unit: "m/s" },
      { symbol: "r", meaning: "Radius of the sphere", unit: "m" },
      { symbol: "\\rho_s", meaning: "Density of the sphere material", unit: "kg/m³" },
      { symbol: "\\rho_f", meaning: "Density of the viscous fluid medium", unit: "kg/m³" },
      { symbol: "\\eta", meaning: "Dynamic viscosity of the fluid", unit: "Pa·s" },
      { symbol: "g", meaning: "Acceleration due to gravity", unit: "m/s²" }
    ],
    conditions: "Valid when sphere falls in steady creeping Stokes flow (Re < 1). If ρ_s < ρ_f, sphere rises with terminal speed (e.g. air bubble in liquid)."
  },
  {
    id: 'f14',
    name: "Reynolds Number",
    category: "Viscosity",
    latex: "\\text{Re} = \\frac{\\rho v D}{\\eta} = \\frac{v D}{\\nu}",
    description: "Dimensionless ratio comparing inertial momentum forces to viscous shearing forces in a fluid flow.",
    variables: [
      { symbol: "\\text{Re}", meaning: "Reynolds number (dimensionless parameter)", unit: "1" },
      { symbol: "\\rho", meaning: "Fluid density", unit: "kg/m³" },
      { symbol: "v", meaning: "Characteristic flow speed", unit: "m/s" },
      { symbol: "D", meaning: "Characteristic geometric dimension (e.g., pipe diameter or sphere diameter 2r)", unit: "m" },
      { symbol: "\\eta", meaning: "Dynamic viscosity", unit: "Pa·s" }
    ],
    conditions: "For circular pipe flow: Re < 2000 is laminar, 2000 < Re < 4000 is transitional, Re > 4000 is fully turbulent. For sphere drag: Re << 1 for Stokes flow."
  },
  {
    id: 'f14b',
    name: "Poiseuille's Law for Capillary Pipe Flow",
    category: "Viscosity",
    latex: "Q = \\frac{\\pi r^4 \\Delta P}{8 \\eta L}",
    description: "Steady laminar volume flow rate of a viscous incompressible fluid through a horizontal circular pipe of radius r and length L under driving pressure difference ΔP.",
    variables: [
      { symbol: "Q", meaning: "Volume discharge rate", unit: "m³/s" },
      { symbol: "r", meaning: "Internal radius of pipe", unit: "m" },
      { symbol: "\\Delta P", meaning: "Driving pressure drop along length L", unit: "Pa" },
      { symbol: "\\eta", meaning: "Dynamic viscosity of fluid", unit: "Pa·s" },
      { symbol: "L", meaning: "Length of cylindrical pipe segment", unit: "m" }
    ],
    conditions: "Flow must be steady, laminar (Re < 2000), Newtonian, with no-slip at pipe walls. Extreme sensitivity: flow rate scales with fourth power of radius (r⁴)."
  },
  {
    id: 'f15',
    name: "Surface Tension Definition",
    category: "Surface Tension",
    latex: "\\gamma = \\frac{F}{L}",
    description: "Interfacial tensile force per unit line length acting tangentially along a boundary on the liquid surface.",
    variables: [
      { symbol: "\\gamma", meaning: "Surface tension coefficient (or T)", unit: "N/m = J/m²" },
      { symbol: "F", meaning: "Tangential tensile force along surface boundary line", unit: "N" },
      { symbol: "L", meaning: "Length of the line on the liquid surface", unit: "m" }
    ],
    conditions: "Depends on liquid composition, temperature (decreases as temperature rises), and surrounding gas. Dimensional formula: [M L⁰ T⁻²]."
  },
  {
    id: 'f16',
    name: "Soap Film Surface Force",
    category: "Surface Tension",
    latex: "F = 2 \\gamma L",
    description: "Total inward surface tension force exerted on a movable wire of length L supporting a thin liquid soap film.",
    variables: [
      { symbol: "F", meaning: "Total contracting force of the film", unit: "N" },
      { symbol: "\\gamma", meaning: "Surface tension of the soap solution", unit: "N/m" },
      { symbol: "L", meaning: "Length of the movable wire slider", unit: "m" }
    ],
    conditions: "Factor of 2 strictly accounts for the two independent liquid-gas interfaces (top and bottom surfaces) of a thin soap film."
  },
  {
    id: 'f17',
    name: "Surface Free Energy Relation",
    category: "Surface Tension",
    latex: "\\Delta E = \\gamma \\cdot \\Delta A",
    description: "Isothermal reversible mechanical work required to expand the exposed surface area of a liquid by ΔA.",
    variables: [
      { symbol: "\\Delta E", meaning: "Increase in surface free energy / mechanical work done", unit: "J" },
      { symbol: "\\gamma", meaning: "Surface tension", unit: "N/m = J/m²" },
      { symbol: "\\Delta A", meaning: "Total change in interfacial area (summing all active interfaces)", unit: "m²" }
    ],
    conditions: "Isothermal expansion. For soap bubbles with 2 interfaces, total area change is ΔA_total = 2 × 4π(R₂² - R₁²)."
  },
  {
    id: 'f18',
    name: "Excess Pressure in a Spherical Liquid Droplet",
    category: "Surface Tension",
    latex: "\\Delta P = P_{\\text{in}} - P_{\\text{out}} = \\frac{2 \\gamma}{r}",
    description: "Internal excess pressure inside a spherical liquid drop surrounded by a gas (single liquid-gas interface).",
    variables: [
      { symbol: "\\Delta P", meaning: "Excess internal gauge pressure over ambient", unit: "Pa" },
      { symbol: "\\gamma", meaning: "Liquid surface tension", unit: "N/m" },
      { symbol: "r", meaning: "Radius of the spherical drop", unit: "m" }
    ],
    conditions: "Single curved interface. Smaller droplets sustain substantially higher internal excess pressure (ΔP ∝ 1/r)."
  },
  {
    id: 'f19',
    name: "Excess Pressure in a Spherical Soap Bubble",
    category: "Surface Tension",
    latex: "\\Delta P = P_{\\text{in}} - P_{\\text{out}} = \\frac{4 \\gamma}{r}",
    description: "Internal excess pressure inside a spherical hollow soap bubble surrounded by gas (two liquid-gas interfaces).",
    variables: [
      { symbol: "\\Delta P", meaning: "Excess pressure inside the soap bubble", unit: "Pa" },
      { symbol: "\\gamma", meaning: "Surface tension of the soap solution", unit: "N/m" },
      { symbol: "r", meaning: "Mean radius of the bubble", unit: "m" }
    ],
    conditions: "Two concentric interfaces (inner and outer film boundaries). Pressure excess is exactly double that of a liquid droplet of the same radius."
  },
  {
    id: 'f20',
    name: "Capillary Rise (Jurin's Law)",
    category: "Surface Tension",
    latex: "h = \\frac{2 \\gamma \\cos \\theta}{\\rho g r}",
    description: "Equilibrium vertical ascent (or depression) of a liquid column inside a narrow cylindrical capillary tube.",
    variables: [
      { symbol: "h", meaning: "Height of the capillary liquid column above flat reservoir level", unit: "m" },
      { symbol: "\\gamma", meaning: "Surface tension of the liquid", unit: "N/m" },
      { symbol: "\\theta", meaning: "Contact angle between liquid and tube wall", unit: "rad or deg" },
      { symbol: "\\rho", meaning: "Mass density of the liquid", unit: "kg/m³" },
      { symbol: "g", meaning: "Gravitational acceleration", unit: "m/s²" },
      { symbol: "r", meaning: "Internal radius of the capillary tube", unit: "m" }
    ],
    conditions: "Assumes circular cylindrical bore and static meniscus equilibrium. If θ < 90° (wetting, water in glass): h > 0 (rise). If θ > 90° (non-wetting, mercury in glass): h < 0 (depression)."
  }
];

export interface PracticeQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  hint?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  conceptTested?: string;
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 1,
    question: "A hydraulic car lift has a small input piston of diameter 5.0 cm and a large load piston of diameter 30.0 cm. What input force F₁ must be applied to the small piston to support a passenger automobile of mass 1500 kg on the large piston? (Take g = 9.8 m/s²)",
    options: ["408 N", "245 N", "1470 N", "68.1 N"],
    correctAnswer: 0,
    explanation: "According to Pascal's principle, F₁/A₁ = F₂/A₂. Here F₂ = Mg = 1500 × 9.8 = 14,700 N. The area ratio equals the diameter ratio squared: A₁/A₂ = (d₁/d₂)² = (5/30)² = (1/6)² = 1/36. Therefore, F₁ = F₂ / 36 = 14,700 N / 36 ≈ 408.3 N.",
    hint: "Pascal's hydraulic force amplification scales with the square of the diameter ratio: F₁ = F₂ · (d₁/d₂)²."
  },
  {
    id: 2,
    question: "Water flows through a horizontal pipe of non-uniform cross-section. At point 1, the pipe diameter is 8.0 cm and the water velocity is 1.5 m/s. What is the water velocity at point 2 where the pipe narrows down to a diameter of 4.0 cm?",
    options: ["3.0 m/s", "6.0 m/s", "0.375 m/s", "12.0 m/s"],
    correctAnswer: 1,
    explanation: "By the equation of continuity for incompressible flow: A₁v₁ = A₂v₂. Cross-sectional area is proportional to the square of diameter: v₂ = v₁ · (d₁/d₂)² = 1.5 m/s × (8.0 cm / 4.0 cm)² = 1.5 × (2)² = 1.5 × 4 = 6.0 m/s.",
    hint: "When diameter is halved, cross-sectional area is quartered, so speed quadruples to conserve volume flow."
  },
  {
    id: 3,
    question: "Water flows horizontally through a Venturi meter. At the wide entrance, the flow speed is 2.0 m/s, while at the constricted throat, the speed is 4.0 m/s. Taking water density as 1000 kg/m³, what is the static pressure difference (P₁ - P₂) between the entrance and the throat?",
    options: ["2000 Pa", "4000 Pa", "6000 Pa", "12000 Pa"],
    correctAnswer: 2,
    explanation: "Applying Bernoulli's equation for horizontal flow (h₁ = h₂): P₁ + ½ρv₁² = P₂ + ½ρv₂² ⇒ P₁ - P₂ = ½ρ(v₂² - v₁²). Substituting values: P₁ - P₂ = ½(1000 kg/m³)[(4.0)² - (2.0)²] = 500 × (16 - 4) = 500 × 12 = 6000 Pa (6.0 kPa).",
    hint: "In horizontal streamline flow, kinetic energy increases at the expense of static pressure: ΔP = ½ρ(v₂² - v₁²)."
  },
  {
    id: 4,
    question: "A wide cylindrical water tank of height 4.0 m is filled with water. A small circular hole of radius 2.0 mm is punctured in its side wall at a depth of 2.5 m below the open water surface. What is the initial efflux speed of the emerging water stream? (Take g = 9.8 m/s²)",
    options: ["7.0 m/s", "4.9 m/s", "9.8 m/s", "14.0 m/s"],
    correctAnswer: 0,
    explanation: "By Torricelli's law of efflux, v = √(2gh). Substituting h = 2.5 m and g = 9.8 m/s²: v = √(2 × 9.8 × 2.5) = √(49.0) = 7.0 m/s.",
    hint: "Efflux velocity from a small orifice depends purely on the vertical depth h below the free surface: v = √(2gh)."
  },
  {
    id: 5,
    question: "A spherical steel ball of radius r falls through a viscous fluid column and reaches a terminal velocity v_t. If an identical steel ball of twice the radius (2r) falls through the exact same fluid, what will its terminal velocity be under Stokes' creeping flow regime?",
    options: ["2 v_t", "4 v_t", "8 v_t", "v_t / 2"],
    correctAnswer: 1,
    explanation: "Stokes terminal velocity is given by v_t = 2r²(ρ_s - ρ_f)g / (9η). For fixed densities and viscosity, terminal speed scales quadratically with the sphere's radius: v_t ∝ r². Doubling the radius (2r) multiplies terminal velocity by (2)² = 4. Hence the new terminal speed is 4 v_t.",
    hint: "Net gravitational driving force (weight - buoyancy) scales with volume (r³), while Stokes drag scales with r·v. Balancing them gives v_t ∝ r²."
  },
  {
    id: 6,
    question: "What is the SI unit and dimensional formula of dynamic viscosity (η)?",
    options: [
      "Pa·s (or N·s/m²), [M L⁻¹ T⁻¹]",
      "N/m, [M L⁰ T⁻²]",
      "m²/s, [M⁰ L² T⁻¹]",
      "Pa/s, [M L⁻¹ T⁻³]"
    ],
    correctAnswer: 0,
    explanation: "From Newton's law of viscosity F = ηA(dv/dy), we have η = F / [A(dv/dy)]. The units are N / [m² · (m/s / m)] = N·s/m² = Pa·s = kg/(m·s). Dimensional formula: [M L T⁻²] / ([L²] · [T⁻¹]) = [M L⁻¹ T⁻¹]. (Note: m²/s is the unit of kinematic viscosity ν).",
    hint: "Remember Newton's formula: Viscosity = Force / (Area × Velocity gradient)."
  },
  {
    id: 7,
    question: "A clean glass capillary tube of internal radius r = 0.50 mm is dipped vertically into pure water (surface tension γ = 0.072 N/m, contact angle θ = 0°, density ρ = 1000 kg/m³, g = 9.8 m/s²). To what height h will the water rise inside the tube?",
    options: ["2.94 cm", "1.47 cm", "5.88 cm", "0.73 cm"],
    correctAnswer: 0,
    explanation: "By Jurin's capillary rise formula: h = 2γ cos θ / (ρ g r). Here r = 0.50 mm = 5.0 × 10⁻⁴ m, and cos 0° = 1. Therefore: h = [2 × 0.072 × 1] / [1000 × 9.8 × 5.0 × 10⁻⁴] = 0.144 / 4.90 = 0.02939 m ≈ 2.94 cm.",
    hint: "Jurin's formula: h = 2γ cos θ / (ρ g r). Convert 0.5 mm to meters carefully (5.0 × 10⁻⁴ m)."
  },
  {
    id: 8,
    question: "How does the excess pressure inside a spherical hollow soap bubble of radius r compare with the excess pressure inside a spherical water droplet of the exact same radius r in air, assuming both have identical surface tension γ?",
    options: [
      "The soap bubble has twice the excess pressure of the water droplet.",
      "The soap bubble has half the excess pressure of the water droplet.",
      "Both have identical excess pressure equal to 2γ/r.",
      "The soap bubble has four times the excess pressure of the water droplet."
    ],
    correctAnswer: 0,
    explanation: "A water droplet has only ONE liquid-gas interface (outer boundary), giving ΔP_drop = 2γ/r. A soap bubble is a hollow thin liquid film possessing TWO liquid-gas interfaces (an inner surface and an outer surface), giving ΔP_bubble = 4γ/r. Therefore, ΔP_bubble = 2 × ΔP_drop (exactly twice as much).",
    hint: "Count the number of active liquid-gas interfaces: droplet has 1, soap bubble has 2."
  },
  {
    id: 9,
    question: "What is the total mechanical work required to isothermally blow a spherical soap bubble from an initial radius R₁ = 3.0 cm to a final radius R₂ = 5.0 cm, given the surface tension of the soap solution is γ = 0.030 N/m?",
    options: ["1.21 × 10⁻³ J", "2.41 × 10⁻³ J", "6.03 × 10⁻⁴ J", "4.82 × 10⁻³ J"],
    correctAnswer: 1,
    explanation: "A soap bubble has TWO spherical interfaces. The total change in surface area is ΔA_total = 2 × [4π R₂² - 4π R₁²] = 8π (R₂² - R₁²). Substituting R₁ = 0.03 m and R₂ = 0.05 m: R₂² - R₁² = 0.0025 - 0.0009 = 0.0016 m². Work done W = γ · ΔA_total = 0.030 N/m × 8π × 0.0016 m² = 0.030 × 8 × 3.1416 × 0.0016 ≈ 2.413 × 10⁻³ J (2.41 mJ).",
    hint: "A soap bubble has both an inner and outer surface; remember the factor of 8π in ΔA = 8π(R₂² - R₁²)."
  },
  {
    id: 10,
    question: "A capillary tube of internal radius r is dipped vertically into water, and the liquid rises to an equilibrium height h = 10 cm. If the tube is abruptly snapped horizontally at a height of 6.0 cm above the water surface (insufficient length h' < h), what happens to the water?",
    options: [
      "Water overflows continuously from the top tip like a fountain.",
      "Water rises to the top 6.0 cm rim and remains there without overflowing, adjusting its meniscus radius of curvature so that R' · h' = R · h.",
      "Water completely drains out of the capillary tube back into the reservoir.",
      "Water rises to 6.0 cm and forms a flat horizontal surface with zero curvature."
    ],
    correctAnswer: 1,
    explanation: "This is a classic IISER IAT conceptual test. Capillary action is driven by molecular surface tension, not external energy creation; a fountain would violate the law of conservation of energy! When the tube length h' is less than equilibrium height h, water rises exactly to the upper rim and stays there. The meniscus adjusts its curvature radius R' such that h' · R' = h · R (meaning the meniscus flattens, increasing R' and the contact angle θ' so that h' = 2γ cos θ' / (ρ g r)).",
    hint: "Perpetual motion fountains cannot exist in nature. The meniscus curvature flattens to maintain static equilibrium."
  }
];
