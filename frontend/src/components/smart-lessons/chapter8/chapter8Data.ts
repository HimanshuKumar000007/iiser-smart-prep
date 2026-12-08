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
  id: 'phy_mech_solid',
  chapterNumber: 8,
  title: 'Mechanical Properties of Solids',
  subject: 'Physics',
  totalModules: 6,
  estimatedTime: '3.5 Hours',
  standard: 'IISER IAT / NCERT Class 11',
  syllabusScope: "Stress and strain; Hooke's law; Stress–strain curve; Elastic moduli (Young's modulus, Bulk modulus, Shear modulus, Poisson's ratio); Applications of elastic behaviour of materials."
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'stress_strain',
    slug: 'stress-and-strain-deformation-in-solids',
    title: 'Stress and Strain — Understanding Deformation in Solids',
    shortTitle: 'Stress & Strain',
    duration: '25 min',
    difficulty: 'Easy',
    description: 'Physical nature of deformation, internal restoring force per unit area (tensile, compressive, shear stress), and relative dimensionless fractional changes in dimensions (longitudinal, volumetric, and shear strain).',
    learningMilestones: [
      'Distinguish bulk rigid-body acceleration from relative particle deformation',
      'Define mechanical stress σ = F_⊥ / A and shear stress τ = F_∥ / A in Pa ([M L⁻¹ T⁻²])',
      'Formulate longitudinal strain ε = ΔL/L₀, volumetric strain ε_v = ΔV/V₀, and shear strain γ ≈ x/h = tan φ',
      'Master the distinction between force vs stress and deformation vs strain'
    ]
  },
  {
    id: 'hookes_law',
    slug: 'hookes-law-linear-elastic-response',
    title: "Hooke's Law — The Linear Elastic Response of Materials",
    shortTitle: "Hooke's Law",
    duration: '22 min',
    difficulty: 'Easy',
    description: 'Linear constitutive relationship between stress and strain within the proportional limit, elastic recovery, spring restoring force F_s = -kx, and derivation of effective axial wire stiffness k = YA/L.',
    learningMilestones: [
      "State Hooke's law: stress is directly proportional to strain within the proportional limit (σ = Yε)",
      'Distinguish applied external load (+kx) from internal spring restoring force (-kx)',
      'Derive the effective axial wire stiffness formula k = YA/L',
      'Distinguish between the proportional limit and the elastic limit'
    ]
  },
  {
    id: 'stress_strain_curve',
    slug: 'stress-strain-curve-elastic-to-fracture',
    title: 'Stress–Strain Curve — From Elastic Deformation to Fracture',
    shortTitle: 'Stress–Strain Curve',
    duration: '32 min',
    difficulty: 'Hard',
    description: 'Experimental tensile testing, proportional limit, elastic limit, upper/lower yield points, plastic flow, ultimate tensile strength (UTS), necking, fracture, ductile vs brittle materials, and elastomers.',
    learningMilestones: [
      'Plot engineering stress σ = F/A₀ vs engineering strain ε = ΔL/L₀',
      'Identify critical milestones: Proportional limit (slope = Y), Elastic limit / Yield point, UTS, and Fracture point',
      'Contrast ductile metals (large plastic region), brittle solids (fracture near elastic limit), and elastomers (nonlinear, high strain)',
      'Interpret area under the stress-strain curve as mechanical work / strain energy density per unit volume'
    ]
  },
  {
    id: 'youngs_modulus',
    slug: 'youngs-modulus-longitudinal-stiffness',
    title: "Young's Modulus — Quantifying Longitudinal Stiffness",
    shortTitle: "Young's Modulus",
    duration: '28 min',
    difficulty: 'Medium',
    description: 'Quantitative longitudinal elasticity Y = (F/A)/(ΔL/L), elongation formula ΔL = FL/(AY) = 4FL/(πd²Y), stored elastic strain energy U = ½FΔL = F²L/(2AY), and geometric scaling laws.',
    learningMilestones: [
      'Define Young\'s modulus Y = (F/A) / (ΔL/L) = FL / (AΔL) with units of Pa = N/m²',
      'Derive circular wire extension ΔL = 4FL / (πd²Y) and master radius/diameter quadrupling rules',
      'Derive elastic strain energy U = ½FΔL = ½Yε² · Volume and energy density u = ½σε',
      'Compare standard engineering metals: Steel (2.0 × 10¹¹ Pa) vs Copper vs Aluminium'
    ]
  },
  {
    id: 'elastic_moduli_poisson',
    slug: 'bulk-shear-moduli-poissons-ratio',
    title: 'Bulk and Shear Elasticity — Compression, Shape Change and Material Response',
    shortTitle: 'Bulk & Shear Moduli',
    duration: '30 min',
    difficulty: 'Hard',
    description: 'Hydrostatic bulk modulus K = -ΔP/(ΔV/V₀), compressibility β = 1/K, shear modulus G = τ/γ, Poisson\'s ratio ν = -ε_lateral / ε_longitudinal, and isotropic elastic relationships.',
    learningMilestones: [
      'Define Bulk Modulus K = -V(dP/dV) and explain the physical necessity of the minus sign',
      'Define compressibility β = 1/K with units of Pa⁻¹ ([M⁻¹ L T²])',
      'Define Shear Modulus (modulus of rigidity) G = Fh / (Ax) for shape distortion at constant volume',
      'Formulate Poisson\'s ratio ν = -(Δd/d₀)/(ΔL/L₀) and master isotropic relations: Y = 2G(1+ν) = 3K(1-2ν)'
    ]
  },
  {
    id: 'applications_elasticity',
    slug: 'applications-of-elastic-behaviour',
    title: 'Applications of Elastic Behaviour — Engineering Design and Energy Storage',
    shortTitle: 'Applications',
    duration: '25 min',
    difficulty: 'Medium',
    description: 'Engineering design principles: crane cable minimum cross-section A_min = F/σ_allowable, factor of safety, beam bending deflection δ = W L³ / (4 Y b d³), I-section girders, and elastic energy storage.',
    learningMilestones: [
      'Calculate minimum cable area and diameter from load and permissible working stress',
      'Understand Factor of Safety = Failure Criterion / Permissible Working Stress',
      'Analyze beam sag δ = W L³ / (4 Y b d³) and why depth d is more influential than breadth b (I-shaped beams)',
      'Explain maximum height of mountains on Earth (h_max ~ 10 km) using rocks\' shear and yield strength limits'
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
    name: "Normal Mechanical Stress",
    category: "Stress & Strain",
    latex: "\\sigma = \\frac{F_\\perp}{A}",
    description: "Internal restoring force per unit perpendicular cross-sectional area opposing axial tensile or compressive deformation.",
    variables: [
      { symbol: "\\sigma", meaning: "Normal stress (tensile or compressive)", unit: "Pa = N/m²" },
      { symbol: "F_\\perp", meaning: "Internal restoring force normal to surface", unit: "N" },
      { symbol: "A", meaning: "Cross-sectional area", unit: "m²" }
    ],
    conditions: "Assumes uniform uniaxial loading across homogeneous cross-section. Dimensional formula: [M L⁻¹ T⁻²]."
  },
  {
    id: 'f02',
    name: "Shear (Tangential) Stress",
    category: "Stress & Strain",
    latex: "\\tau = \\frac{F_\\parallel}{A}",
    description: "Tangential internal restoring force per unit parallel surface area causing angular shape distortion.",
    variables: [
      { symbol: "\\tau", meaning: "Shear stress", unit: "Pa = N/m²" },
      { symbol: "F_\\parallel", meaning: "Tangential force parallel to the face", unit: "N" },
      { symbol: "A", meaning: "Area of the face over which force acts", unit: "m²" }
    ],
    conditions: "Acts tangentially to the surface; changes geometric shape while preserving volume to first order."
  },
  {
    id: 'f03',
    name: "Longitudinal Strain",
    category: "Stress & Strain",
    latex: "\\varepsilon = \\frac{\\Delta L}{L_0}",
    description: "Fractional change in length along the axis of applied normal stress.",
    variables: [
      { symbol: "\\varepsilon", meaning: "Longitudinal engineering strain (tensile > 0, compressive < 0)", unit: "Dimensionless (1)" },
      { symbol: "\\Delta L", meaning: "Change in length (L - L₀)", unit: "m" },
      { symbol: "L_0", meaning: "Original gauge length", unit: "m" }
    ],
    conditions: "Engineering strain valid for small deformations. Pure ratio with no physical dimensions [M⁰ L⁰ T⁰]."
  },
  {
    id: 'f04',
    name: "Volumetric Strain",
    category: "Stress & Strain",
    latex: "\\varepsilon_v = \\frac{\\Delta V}{V_0}",
    description: "Fractional change in volume produced by uniform all-round hydrostatic pressure.",
    variables: [
      { symbol: "\\varepsilon_v", meaning: "Volumetric strain (negative under uniform compression)", unit: "Dimensionless (1)" },
      { symbol: "\\Delta V", meaning: "Change in volume (V - V₀)", unit: "m³" },
      { symbol: "V_0", meaning: "Initial undeformed volume", unit: "m³" }
    ],
    conditions: "For isotropic materials under uniform pressure: ΔV/V₀ ≈ 3 (ΔL/L₀)."
  },
  {
    id: 'f05',
    name: "Shear Strain",
    category: "Stress & Strain",
    latex: "\\gamma = \\tan \\phi \\approx \\phi = \\frac{x}{h}",
    description: "Angular displacement (in radians) of perpendicular faces of a body under shear stress.",
    variables: [
      { symbol: "\\gamma", meaning: "Shear strain angle", unit: "rad (dimensionless)" },
      { symbol: "x", meaning: "Lateral relative displacement of top face", unit: "m" },
      { symbol: "h", meaning: "Height / perpendicular distance between sheared faces", unit: "m" }
    ],
    conditions: "Small angle approximation tan φ ≈ φ strictly holds for typical solid deformations (φ ≪ 1 rad)."
  },
  {
    id: 'f06',
    name: "Hooke's Law (Uniaxial)",
    category: "Hooke's Law",
    latex: "\\sigma = Y \\varepsilon \\iff \\frac{F}{A} = Y \\frac{\\Delta L}{L}",
    description: "Linear constitutive law stating that within the proportional limit, stress is directly proportional to strain.",
    variables: [
      { symbol: "\\sigma", meaning: "Axial tensile/compressive stress", unit: "Pa" },
      { symbol: "Y", meaning: "Young's modulus of elasticity", unit: "Pa" },
      { symbol: "\\varepsilon", meaning: "Longitudinal strain", unit: "Dimensionless" }
    ],
    conditions: "Strictly valid only up to the proportional limit. Beyond the elastic limit, plastic deformation occurs."
  },
  {
    id: 'f07',
    name: "Spring Restoring Force",
    category: "Hooke's Law",
    latex: "F_s = -k x, \\quad F_{\\text{applied}} = +k x",
    description: "Restoring force generated by an elastic body displaced by distance x from equilibrium.",
    variables: [
      { symbol: "F_s", meaning: "Internal restoring force", unit: "N" },
      { symbol: "k", meaning: "Spring constant / axial stiffness", unit: "N/m" },
      { symbol: "x", meaning: "Displacement / elongation from natural length", unit: "m" }
    ],
    conditions: "Minus sign indicates the restoring force acts opposite to the direction of displacement."
  },
  {
    id: 'f08',
    name: "Young's Modulus of Elasticity",
    category: "Elastic Moduli",
    latex: "Y = \\frac{\\text{Longitudinal Stress}}{\\text{Longitudinal Strain}} = \\frac{F L}{A \\Delta L} = \\frac{4 F L}{\\pi d^2 \\Delta L}",
    description: "Material constant measuring resistance to elastic longitudinal stretching or compression.",
    variables: [
      { symbol: "Y", meaning: "Young's modulus (~2.0 × 10¹¹ Pa for structural steel)", unit: "Pa = N/m²" },
      { symbol: "F", meaning: "Tensile stretching load", unit: "N" },
      { symbol: "L", meaning: "Original wire length", unit: "m" },
      { symbol: "A", meaning: "Cross-sectional area (A = π r² = π d² / 4)", unit: "m²" },
      { symbol: "\\Delta L", meaning: "Axial elongation", unit: "m" }
    ],
    conditions: "Intensive material property independent of geometry. Shared dimensions with pressure: [M L⁻¹ T⁻²]."
  },
  {
    id: 'f09',
    name: "Wire Elongation Formula",
    category: "Elastic Moduli",
    latex: "\\Delta L = \\frac{F L}{A Y} = \\frac{4 F L}{\\pi d^2 Y}",
    description: "Direct calculation of axial elongation of a uniform wire under tensile load F.",
    variables: [
      { symbol: "\\Delta L", meaning: "Elastic elongation", unit: "m" },
      { symbol: "F", meaning: "Applied tensile force", unit: "N" },
      { symbol: "L", meaning: "Original length", unit: "m" },
      { symbol: "d", meaning: "Wire diameter", unit: "m" },
      { symbol: "Y", meaning: "Young's modulus", unit: "Pa" }
    ],
    conditions: "Proportionalities: ΔL ∝ F, ΔL ∝ L, ΔL ∝ 1/A, ΔL ∝ 1/d². Doubling diameter reduces elongation by a factor of 4."
  },
  {
    id: 'f10',
    name: "Effective Axial Wire Stiffness",
    category: "Elastic Moduli",
    latex: "k_{\\text{axial}} = \\frac{Y A}{L}",
    description: "Equivalent spring constant of a solid wire or bar subjected to axial tension.",
    variables: [
      { symbol: "k_{\\text{axial}}", meaning: "Axial stiffness", unit: "N/m" },
      { symbol: "Y", meaning: "Young's modulus", unit: "Pa" },
      { symbol: "A", meaning: "Cross-sectional area", unit: "m²" },
      { symbol: "L", meaning: "Length of wire", unit: "m" }
    ],
    conditions: "Longer wires are less stiff axially; thicker wires are stiffer."
  },
  {
    id: 'f11',
    name: "Bulk Modulus of Elasticity",
    category: "Elastic Moduli",
    latex: "K = -\\frac{\\Delta P}{\\Delta V / V_0} = -V \\frac{dP}{dV}",
    description: "Resistance of a material to uniform hydrostatic compression and fractional volume reduction.",
    variables: [
      { symbol: "K", meaning: "Bulk modulus", unit: "Pa = N/m²" },
      { symbol: "\\Delta P", meaning: "Hydrostatic excess pressure", unit: "Pa" },
      { symbol: "\\Delta V", meaning: "Volume change (negative under compression)", unit: "m³" },
      { symbol: "V_0", meaning: "Initial volume", unit: "m³" }
    ],
    conditions: "Minus sign guarantees K > 0 for mechanically stable materials whose volume shrinks under pressure."
  },
  {
    id: 'f12',
    name: "Compressibility",
    category: "Elastic Moduli",
    latex: "\\beta = \\frac{1}{K} = -\\frac{1}{V} \\frac{dV}{dP}",
    description: "Fractional decrease of volume per unit increase in hydrostatic pressure.",
    variables: [
      { symbol: "\\beta", meaning: "Compressibility (high in gases, low in liquids, very small in solids)", unit: "Pa⁻¹ = m²/N" },
      { symbol: "K", meaning: "Bulk modulus", unit: "Pa" }
    ],
    conditions: "Dimensional formula: [M⁻¹ L T²]. Reciprocal of bulk modulus."
  },
  {
    id: 'f13',
    name: "Shear Modulus (Modulus of Rigidity)",
    category: "Elastic Moduli",
    latex: "G = \\frac{\\tau}{\\gamma} = \\frac{F_\\parallel / A}{x / h} = \\frac{F_\\parallel h}{A x}",
    description: "Measure of resistance to angular distortion and shape change under shear forces.",
    variables: [
      { symbol: "G", meaning: "Shear modulus (modulus of rigidity, often symbolised by η)", unit: "Pa" },
      { symbol: "\\tau", meaning: "Shear stress F_∥ / A", unit: "Pa" },
      { symbol: "\\gamma", meaning: "Shear strain angle x / h", unit: "rad" }
    ],
    conditions: "Typically G ≈ Y / 3 for most metals. Liquids and ideal gases cannot sustain static shear, hence G = 0."
  },
  {
    id: 'f14',
    name: "Poisson's Ratio",
    category: "Elastic Moduli",
    latex: "\\nu = -\\frac{\\varepsilon_{\\text{lateral}}}{\\varepsilon_{\\text{longitudinal}}} = -\\frac{\\Delta d / d_0}{\\Delta L / L_0}",
    description: "Ratio of transverse lateral contraction strain to axial longitudinal extension strain.",
    variables: [
      { symbol: "\\nu", meaning: "Poisson's ratio (~0.25 to 0.33 for metals, ~0.50 for rubber)", unit: "Dimensionless (1)" },
      { symbol: "\\varepsilon_{\\text{lateral}}", meaning: "Lateral fractional change in diameter", unit: "Dimensionless" },
      { symbol: "\\varepsilon_{\\text{longitudinal}}", meaning: "Axial fractional change in length", unit: "Dimensionless" }
    ],
    conditions: "Theoretical limits for isotropic solids: -1 ≤ ν ≤ 0.5. Practical ordinary materials expand axially and thin laterally, giving positive ν."
  },
  {
    id: 'f15',
    name: "Isotropic Elastic Relationships",
    category: "Elastic Moduli",
    latex: "Y = 2G(1 + \\nu) = 3K(1 - 2\\nu) = \\frac{9KG}{3K + G}",
    description: "Interrelationships between Young's modulus, Bulk modulus, Shear modulus, and Poisson's ratio for homogeneous isotropic materials.",
    variables: [
      { symbol: "Y", meaning: "Young's modulus", unit: "Pa" },
      { symbol: "G", meaning: "Shear modulus", unit: "Pa" },
      { symbol: "K", meaning: "Bulk modulus", unit: "Pa" },
      { symbol: "\\nu", meaning: "Poisson's ratio", unit: "Dimensionless" }
    ],
    conditions: "Valid only for homogeneous, isotropic, linear elastic media. Exactly two elastic constants are independent."
  },
  {
    id: 'f16',
    name: "Stored Elastic Strain Energy",
    category: "Energy & Applications",
    latex: "U = \\frac{1}{2} F \\Delta L = \\frac{F^2 L}{2 A Y} = \\frac{1}{2} \\left(\\frac{Y A}{L}\\right) (\\Delta L)^2",
    description: "Recoverable mechanical potential energy stored in an axially stretched or compressed Hookean wire.",
    variables: [
      { symbol: "U", meaning: "Elastic strain energy", unit: "J = N·m" },
      { symbol: "F", meaning: "Final applied tensile force", unit: "N" },
      { symbol: "\\Delta L", meaning: "Total extension", unit: "m" },
      { symbol: "Y", meaning: "Young's modulus", unit: "Pa" }
    ],
    conditions: "Assumes gradual static loading within the linear elastic range (average force = F / 2)."
  },
  {
    id: 'f17',
    name: "Elastic Strain Energy Density",
    category: "Energy & Applications",
    latex: "u = \\frac{U}{\\text{Volume}} = \\frac{1}{2} \\sigma \\varepsilon = \\frac{\\sigma^2}{2 Y} = \\frac{1}{2} Y \\varepsilon^2",
    description: "Energy stored per unit volume, mathematically equal to the area under the linear stress–strain curve.",
    variables: [
      { symbol: "u", meaning: "Strain energy density", unit: "J/m³ = Pa" },
      { symbol: "\\sigma", meaning: "Tensile stress", unit: "Pa" },
      { symbol: "\\varepsilon", meaning: "Tensile strain", unit: "Dimensionless" },
      { symbol: "Y", meaning: "Young's modulus", unit: "Pa" }
    ],
    conditions: "Units of J/m³ are dimensionally identical to pascals (Pa = N/m² = J/m³)."
  },
  {
    id: 'f18',
    name: "Load-Bearing Cable Minimum Area",
    category: "Energy & Applications",
    latex: "A_{\\text{min}} = \\frac{F}{\\sigma_{\\text{allowable}}} = \\frac{M g}{\\sigma_{\\text{allowable}}}",
    description: "Minimum cross-sectional area of a cable required to lift a load without exceeding permissible working stress.",
    variables: [
      { symbol: "A_{\\text{min}}", meaning: "Minimum cross-sectional area", unit: "m²" },
      { symbol: "F = Mg", meaning: "Total tensile load including safety allowances", unit: "N" },
      { symbol: "\\sigma_{\\text{allowable}}", meaning: "Permissible working stress (σ_UTS / Factor of Safety)", unit: "Pa" }
    ],
    conditions: "Crane cables often use braided multi-strand steel rope to retain flexibility while offering high cross-sectional area."
  },
  {
    id: 'f19',
    name: "Beam Central Sag (Depression)",
    category: "Energy & Applications",
    latex: "\\delta = \\frac{W L^3}{4 Y b d^3}",
    description: "Central downward deflection of a horizontal rectangular beam supported at both ends and loaded at the center.",
    variables: [
      { symbol: "\\delta", meaning: "Center depression (sag)", unit: "m" },
      { symbol: "W", meaning: "Load weight applied at midpoint", unit: "N" },
      { symbol: "L", meaning: "Span length between supports", unit: "m" },
      { symbol: "b", meaning: "Beam breadth (horizontal width)", unit: "m" },
      { symbol: "d", meaning: "Beam depth (vertical thickness)", unit: "m" },
      { symbol: "Y", meaning: "Young's modulus of beam material", unit: "Pa" }
    ],
    conditions: "Sag is inversely proportional to d³. Increasing vertical depth d is dramatically more effective at suppressing sag than increasing breadth b."
  },
  {
    id: 'f20',
    name: "Maximum Mountain Height on Earth",
    category: "Energy & Applications",
    latex: "h_{\\text{max}} = \\frac{\\sigma_{\\text{shear}}}{\\rho g} \\approx \\frac{3 \\times 10^8 \\text{ N/m}^2}{(3000 \\text{ kg/m}^3)(9.8 \\text{ m/s}^2)} \\approx 10 \\text{ km}",
    description: "Geological limit on mountain height set by the plastic shear yield failure of base bedrock under gravitational pressure.",
    variables: [
      { symbol: "h_{\\text{max}}", meaning: "Maximum mountain height (~10 km on Earth, e.g. Mt. Everest is 8.85 km)", unit: "m" },
      { symbol: "\\sigma_{\\text{shear}}", meaning: "Critical shear yield stress of crustal silicate rock (~3 × 10⁸ Pa)", unit: "Pa" },
      { symbol: "\\rho", meaning: "Mean rock density (~3000 kg/m³)", unit: "kg/m³" },
      { symbol: "g", meaning: "Surface acceleration due to gravity", unit: "m/s²" }
    ],
    conditions: "Explains why Mars, having lower surface gravity (g_Mars ≈ 0.38 g_Earth), can support the 21.9 km tall Olympus Mons shield volcano."
  }
];

export interface PracticeQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  conceptTested: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 1,
    question: "A steel wire of length 2.0 m and cross-sectional area 2.0 mm² is stretched by a hanging mass of 10 kg. Taking g = 9.8 m/s² and Young's modulus of steel Y = 2.0 × 10¹¹ N/m², what is the tensile stress developed in the wire?",
    options: [
      "4.9 × 10⁷ N/m²",
      "9.8 × 10⁷ N/m²",
      "2.45 × 10⁷ N/m²",
      "4.9 × 10⁵ N/m²"
    ],
    correctAnswer: 0,
    explanation: "Tensile stress σ is defined as normal force per unit cross-sectional area: σ = F / A. Here, F = mg = 10 kg × 9.8 m/s² = 98 N. Area A = 2.0 mm² = 2.0 × 10⁻⁶ m². Therefore, σ = 98 N / (2.0 × 10⁻⁶ m²) = 49 × 10⁶ N/m² = 4.9 × 10⁷ N/m² (or Pa).",
    conceptTested: "Tensile Stress Calculation",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "A uniform metallic wire of length L and cross-sectional area A is subjected to a tensile force F, producing an extension ΔL within its proportional limit. If another wire of the same material has twice the length (2L) and half the diameter (d/2), what force is required to produce the same extension ΔL?",
    options: [
      "F / 8",
      "F / 4",
      "F / 2",
      "8 F"
    ],
    correctAnswer: 0,
    explanation: "Extension is given by ΔL = FL / (AY) = 4FL / (πd²Y). Solving for force: F = (πd²Y / 4L) · ΔL. For the new wire: length is L' = 2L, diameter is d' = d/2 (so area A' = A/4). Thus, the effective stiffness is k' = Y A' / L' = Y(A/4) / (2L) = (1/8)(YA/L) = k/8. To produce the identical extension ΔL, the required force is F' = k' · ΔL = (k/8) · ΔL = F / 8.",
    conceptTested: "Wire Axial Stiffness and Geometric Scaling",
    difficulty: "Medium"
  },
  {
    id: 3,
    question: "On a standard engineering tensile stress–strain curve for a ductile metal, which of the following statements correctly distinguishes the proportional limit from the elastic limit?",
    options: [
      "Beyond the proportional limit Hooke's law ceases to hold, but up to the elastic limit the material still fully recovers its original dimensions upon unloading.",
      "The proportional limit is always higher than the elastic limit.",
      "At the proportional limit permanent plastic set occurs, while at the elastic limit the wire fractures.",
      "The proportional limit and elastic limit are mathematically and physically identical for every known solid material."
    ],
    correctAnswer: 0,
    explanation: "The proportional limit is the point up to which stress is strictly linear with strain (Hooke's law: σ ∝ ε, constant slope = Y). Between the proportional limit and the elastic limit (yield point), the stress-strain relationship is slightly nonlinear, but the deformation remains elastic—meaning that upon complete removal of the load, the material returns along the curve to zero permanent strain.",
    conceptTested: "Proportional Limit vs Elastic Limit",
    difficulty: "Medium"
  },
  {
    id: 4,
    question: "A brass wire of radius 1.0 mm is stretched by a force of 100 N. If Young's modulus of brass is 1.0 × 10¹¹ Pa and Poisson's ratio is ν = 0.30, what is the resulting lateral (transverse) strain produced in the wire?",
    options: [
      "-9.55 × 10⁻⁵",
      "-3.18 × 10⁻⁴",
      "+9.55 × 10⁻⁵",
      "-1.59 × 10⁻⁴"
    ],
    correctAnswer: 0,
    explanation: "1) Area of circular wire: A = π r² = π (10⁻³ m)² = π × 10⁻⁶ m² ≈ 3.1416 × 10⁻⁶ m². 2) Longitudinal stress: σ = F / A = 100 / (π × 10⁻⁶) ≈ 3.183 × 10⁷ Pa. 3) Longitudinal strain: ε_long = σ / Y = (3.183 × 10⁷) / (1.0 × 10¹¹) = 3.183 × 10⁻⁴. 4) Poisson's ratio definition: ν = -ε_lat / ε_long ⟹ ε_lat = -ν · ε_long = -0.30 × 3.183 × 10⁻⁴ ≈ -9.55 × 10⁻⁵. The negative sign denotes a transverse contraction (narrowing) of the wire.",
    conceptTested: "Poisson's Ratio and Lateral Strain",
    difficulty: "Medium"
  },
  {
    id: 5,
    question: "The pressure on a sphere of initial volume 0.50 m³ is increased by 1.0 × 10⁷ Pa under hydrostatic water pressure in the ocean trenches. If the bulk modulus of the material is K = 2.0 × 10¹¹ Pa, what is the absolute magnitude of the change in volume (|ΔV|)?",
    options: [
      "2.5 × 10⁻⁵ m³ (25 cm³)",
      "5.0 × 10⁻⁵ m³ (50 cm³)",
      "1.0 × 10⁻⁴ m³ (100 cm³)",
      "2.5 × 10⁻⁶ m³ (2.5 cm³)"
    ],
    correctAnswer: 0,
    explanation: "Bulk modulus is defined as K = -ΔP / (ΔV / V₀). Rearranging for volume change: ΔV = -V₀ · ΔP / K. Substituting given values: ΔV = -(0.50 m³) × (1.0 × 10⁷ Pa) / (2.0 × 10¹¹ Pa) = -0.50 × 5.0 × 10⁻⁵ m³ = -2.5 × 10⁻⁵ m³. In cubic centimeters: 2.5 × 10⁻⁵ × 10⁶ cm³ = 25 cm³. The volume decreases by 25 cm³.",
    conceptTested: "Bulk Modulus and Volumetric Compression",
    difficulty: "Easy"
  },
  {
    id: 6,
    question: "A square metallic plate of side length 50 cm and thickness 10 cm is subjected to a shearing force of 9.0 × 10⁴ N applied parallel to its upper face while the lower face is rigidly fixed to the floor. If the shear modulus of the metal is G = 3.0 × 10¹⁰ Pa, what is the horizontal displacement x of the top edge?",
    options: [
      "3.0 × 10⁻⁵ m (0.030 mm)",
      "6.0 × 10⁻⁵ m (0.060 mm)",
      "1.5 × 10⁻⁵ m (0.015 mm)",
      "3.0 × 10⁻⁴ m (0.300 mm)"
    ],
    correctAnswer: 0,
    explanation: "1) Shearing area A is the top surface where force is applied: A = length × width = 0.50 m × 0.10 m = 0.050 m². 2) Shear stress: τ = F_∥ / A = (9.0 × 10⁴ N) / (0.050 m²) = 1.8 × 10⁶ Pa. 3) Shear strain is γ = τ / G = (1.8 × 10⁶) / (3.0 × 10¹⁰) = 6.0 × 10⁻⁵ rad. 4) For a block of height h = 0.50 m: γ ≈ x / h ⟹ x = γ · h = (6.0 × 10⁻⁵) × 0.50 m = 3.0 × 10⁻⁵ m = 0.030 mm.",
    conceptTested: "Shear Modulus and Tangential Displacement",
    difficulty: "Hard"
  },
  {
    id: 7,
    question: "A wire of original length L and cross-sectional area A is made of a material of Young's modulus Y. When it is gradually stretched by a hanging weight until its extension reaches ΔL within the linear elastic limit, how much work was done by the stretching force, and what is the stored elastic potential energy U?",
    options: [
      "U = ½ F ΔL = ½ (YA / L) (ΔL)²",
      "U = F ΔL = (YA / L) (ΔL)²",
      "U = 2 F ΔL = 2 (YA / L) (ΔL)²",
      "U = ¼ F ΔL = ¼ (YA / L) (ΔL)²"
    ],
    correctAnswer: 0,
    explanation: "During gradual extension, the restoring force grows linearly from 0 to F = k·ΔL = (YA/L)ΔL. The work done is the integral W = ∫₀^{ΔL} F(x) dx = ∫₀^{ΔL} (YA/L)x dx = ½ (YA/L)(ΔL)² = ½ F ΔL. Because deformation is completely elastic, all of this mechanical work is conserved as stored elastic strain energy: U = ½ F ΔL. (Notice that if a mass m is suddenly released from rest, the gravitational work is mg·ΔL, and the remaining half is dissipated in vibrations/damping until equilibrium is reached at ½ F ΔL).",
    conceptTested: "Stored Elastic Strain Energy Derivation",
    difficulty: "Easy"
  },
  {
    id: 8,
    question: "For an isotropic, homogeneous linear elastic solid, which of the following equations correctly relates Young's modulus Y, Shear modulus G, and Poisson's ratio ν?",
    options: [
      "Y = 2G (1 + ν)",
      "Y = 2G (1 - ν)",
      "G = 2Y (1 + ν)",
      "Y = 3G (1 + 2ν)"
    ],
    correctAnswer: 0,
    explanation: "From continuum mechanics and 3D generalized Hooke's law for isotropic materials, the interrelationships between elastic constants are: 1) Y = 2G(1 + ν), 2) Y = 3K(1 - 2ν), and 3) Y = 9KG / (3K + G). Since ordinary materials contract laterally when stretched (ν > 0), Young's modulus Y is always greater than twice the shear modulus G (typically Y ≈ 2.6G for metals with ν ≈ 0.3).",
    conceptTested: "Interrelationships Between Elastic Moduli",
    difficulty: "Medium"
  },
  {
    id: 9,
    question: "A structural steel crane cable of length 20 m must lift a maximum dynamic payload of 10 metric tons (10,000 kg). The ultimate tensile strength of the steel is 600 MPa. If the engineering design specifies a mandatory Factor of Safety of 4.0 and g = 9.8 m/s², what is the minimum required cross-sectional area of the cable?",
    options: [
      "6.53 × 10⁻⁴ m² (≈ 6.53 cm²)",
      "1.63 × 10⁻⁴ m² (≈ 1.63 cm²)",
      "2.61 × 10⁻³ m² (≈ 26.1 cm²)",
      "9.80 × 10⁻⁴ m² (≈ 9.80 cm²)"
    ],
    correctAnswer: 0,
    explanation: "1) Safe allowable working stress is: σ_allowable = σ_UTS / Factor of Safety = (600 × 10⁶ Pa) / 4.0 = 1.50 × 10⁸ Pa = 150 MPa. 2) Maximum static/dynamic design load: F = mg = 10,000 kg × 9.8 m/s² = 98,000 N. 3) Minimum cross-sectional area: A_min = F / σ_allowable = 98,000 N / (1.50 × 10⁸ N/m²) = 6.533 × 10⁻⁴ m² = 6.53 cm². (This corresponds to a minimum cable diameter of d = √(4A/π) ≈ 2.88 cm).",
    conceptTested: "Engineering Cable Design and Factor of Safety",
    difficulty: "Hard"
  },
  {
    id: 10,
    question: "A rectangular structural beam of length L, breadth b, and depth d is supported at both ends and loaded at the center with weight W. The depression (sag) at the center is given by δ = W L³ / (4 Y b d³). Why are heavy industrial load-bearing girders manufactured with an I-shaped cross section (I-beam) rather than a solid square cross section of equal cross-sectional area?",
    options: [
      "The depression δ is inversely proportional to the cube of depth (d³), so concentrating material in top and bottom flanges maximizes d and moment of inertia while minimizing beam weight and bending sag.",
      "The I-shape increases the Young's modulus of the metal by atomic restructuring.",
      "An I-beam eliminates all tensile stresses, leaving only compressive stress in the web.",
      "The depression δ depends only on breadth b, so the depth d can be made arbitrarily small."
    ],
    correctAnswer: 0,
    explanation: "In beam bending, the central sag is δ = W L³ / (4 Y b d³). Because depth d appears cubed in the denominator (d³), increasing the depth reduces sag far more effectively than increasing breadth b. Under bending, the top surface undergoes compression and the bottom surface experiences tension, while the neutral axis in the center experiences zero axial stress. An I-beam concentrates the vast majority of steel in the upper and lower flanges (where stresses are highest) connected by a narrow web to resist shear, achieving maximum bending stiffness with minimal structural weight.",
    conceptTested: "Beam Bending Mechanics and I-Section Girders",
    difficulty: "Hard"
  }
];
