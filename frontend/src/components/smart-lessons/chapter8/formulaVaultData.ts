export interface VaultEntry {
  id: string;
  name: string;
  module: string;
  moduleId: number;
  category: string;
  type: 'core' | 'conservation' | 'theorem' | 'equation' | 'rule';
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

export interface StressStrainTableItem {
  type: string;
  stressSymbol: string;
  stressFormula: string;
  strainSymbol: string;
  strainFormula: string;
  siUnit: string;
  dimensionalFormula: string;
  physicalEffect: string;
}

export interface ElasticModuliTableItem {
  modulus: string;
  symbol: string;
  definingFormula: string;
  siUnit: string;
  dimensions: string;
  applicableDeformation: string;
  physicalSignificance: string;
}

export interface StressStrainCurveItem {
  pointOrRegion: string;
  symbol: string;
  stressStrainCondition: string;
  physicalBehavior: string;
  recoverability: string;
  iiserKeyTakeaway: string;
}

export interface ApplicationTableItem {
  application: string;
  governingFormula: string;
  primaryVariables: string;
  scalingRelationship: string;
  engineeringSignificance: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'module-1',
    number: 1,
    title: 'Stress and Strain',
    shortTitle: 'Stress & Strain',
    description: 'Tensile, compressive, shear, and volumetric stresses and strains; units, dimensional formulas, and definitions.',
    cardCount: 14
  },
  {
    id: 'module-2',
    number: 2,
    title: "Hooke's Law & Axial Stiffness",
    shortTitle: "Hooke's Law",
    description: 'Proportional elasticity, force–extension relationships, axial spring constant, compliance, and elastic boundaries.',
    cardCount: 13
  },
  {
    id: 'module-3',
    number: 3,
    title: 'Stress–Strain Curve & Mechanical Behavior',
    shortTitle: 'Stress–Strain Curve',
    description: 'Proportional limit, elastic limit, yield point, plastic flow, ultimate tensile strength, fracture, resilience, and toughness.',
    cardCount: 14
  },
  {
    id: 'module-4',
    number: 4,
    title: 'Elastic Moduli & Poisson’s Ratio',
    shortTitle: 'Elastic Moduli',
    description: 'Young’s modulus, shear modulus, bulk modulus, compressibility, Poisson’s ratio, inter-moduli identities, and stability bounds.',
    cardCount: 16
  },
  {
    id: 'module-5',
    number: 5,
    title: 'Applications of Elastic Behaviour',
    shortTitle: 'Applications',
    description: 'Wire elongation, self-weight elongation, composite wires in series/parallel, stored strain energy, energy density, and beam sag.',
    cardCount: 18
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 01: STRESS AND STRAIN (14 Cards)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'SOL-0101',
    name: 'Normal Stress (Engineering Stress)',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Stress Definitions',
    type: 'core',
    latex: '\\sigma = \\frac{F_\\perp}{A_0}',
    description: 'Deforming restoring force per unit undeformed cross-sectional area perpendicular to the plane of the section.',
    variables: [
      { symbol: '\\sigma', meaning: 'Normal engineering stress', unit: 'Pa (N/m²)' },
      { symbol: 'F_\\perp', meaning: 'Perpendicular deforming force magnitude', unit: 'N' },
      { symbol: 'A_0', meaning: 'Original undeformed cross-sectional area', unit: 'm²' }
    ],
    validity: [
      'Load is applied uniformly across the cross-section without eccentric bending.',
      'A_0 is the initial undeformed cross-sectional area (engineering definition).'
    ],
    whenToUse: 'Calculate the internal restoring intensity in an axially loaded bar, wire, or rod.',
    examInsight: 'Stress is NOT simply applied force; it is force per unit area. Two wires with identical loads have different stresses if their cross-sectional areas differ.',
    relatedIds: ['SOL-0102', 'SOL-0104', 'SOL-0201'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0102',
    name: 'Tensile Stress',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Stress Definitions',
    type: 'equation',
    latex: '\\sigma_t = \\frac{F_t}{A_0} \\quad (\\sigma_t > 0)',
    description: 'Normal stress produced by outward pulling forces that tend to elongate the specimen along the loading axis.',
    variables: [
      { symbol: '\\sigma_t', meaning: 'Tensile normal stress', unit: 'Pa' },
      { symbol: 'F_t', meaning: 'Tensile axial load magnitude', unit: 'N' },
      { symbol: 'A_0', meaning: 'Undeformed cross-sectional area', unit: 'm²' }
    ],
    validity: [
      'Pure axial pulling load without bending moments.',
      'Sign convention: Tension is positive in solid mechanics.'
    ],
    whenToUse: 'Compute stress in suspended cables, hanging wires, and tension tie-rods.',
    examInsight: 'Tensile stress always tends to increase length while contracting transverse dimensions (Poisson effect).',
    relatedIds: ['SOL-0101', 'SOL-0104'],
    dimensions: '[M L^{-1} T^{-2}]'
  },
  {
    id: 'SOL-0103',
    name: 'Compressive Stress',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Stress Definitions',
    type: 'equation',
    latex: '\\sigma_c = \\frac{F_c}{A_0} \\quad (\\text{Magnitude } > 0, \\text{ Signed } < 0)',
    description: 'Normal stress produced by opposing inward axial forces that tend to shorten the member along the loading axis.',
    variables: [
      { symbol: '\\sigma_c', meaning: 'Compressive normal stress', unit: 'Pa' },
      { symbol: 'F_c', meaning: 'Compressive axial force magnitude', unit: 'N' },
      { symbol: 'A_0', meaning: 'Undeformed cross-sectional area', unit: 'm²' }
    ],
    validity: [
      'Short stubby columns where Euler buckling does not occur.',
      'Uniform axial compression across the entire cross-section.'
    ],
    whenToUse: 'Determine stress in foundation pillars, masonry blocks, and hydraulic press pistons.',
    examInsight: 'In signed continuum mechanics, compression is assigned a negative value (\\sigma < 0); in elementary engineering problems, its magnitude is reported as positive with explicit label "compressive".',
    relatedIds: ['SOL-0101', 'SOL-0104'],
    dimensions: '[M L^{-1} T^{-2}]'
  },
  {
    id: 'SOL-0104',
    name: 'Longitudinal Strain (Tensile / Compressive Strain)',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Strain Definitions',
    type: 'core',
    latex: '\\varepsilon = \\frac{\\Delta L}{L_0} = \\frac{L - L_0}{L_0}',
    description: 'Fractional change in length along the direction of the applied axial deforming force.',
    variables: [
      { symbol: '\\varepsilon', meaning: 'Longitudinal engineering strain', unit: 'Dimensionless' },
      { symbol: '\\Delta L', meaning: 'Total elongation or contraction (L - L_0)', unit: 'm' },
      { symbol: 'L_0', meaning: 'Original undeformed length', unit: 'm' }
    ],
    validity: [
      'Small deformations (\\varepsilon \\ll 1, typically < 0.05 in metals).',
      'Uniform elongation along the entire gage length.'
    ],
    whenToUse: 'Determine axial deformation normalized by original length.',
    examInsight: 'Strain is strictly dimensionless! It is a pure ratio of two lengths and carries no units or physical dimensions ([M^0 L^0 T^0]).',
    relatedIds: ['SOL-0101', 'SOL-0105', 'SOL-0202'],
    dimensions: '[M^0 L^0 T^0]',
    isHighYield: true
  },
  {
    id: 'SOL-0105',
    name: 'Percentage Longitudinal Strain',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Strain Definitions',
    type: 'equation',
    latex: '\\%\\text{ Strain} = 100 \\times \\varepsilon = 100 \\times \\frac{\\Delta L}{L_0}',
    description: 'Dimensionless longitudinal strain expressed as a percentage of original undeformed length.',
    variables: [
      { symbol: '\\%\\text{ Strain}', meaning: 'Strain percentage', unit: '%' },
      { symbol: '\\varepsilon', meaning: 'Fractional longitudinal strain', unit: 'Dimensionless' },
      { symbol: '\\Delta L', meaning: 'Extension or contraction', unit: 'm' },
      { symbol: 'L_0', meaning: 'Original length', unit: 'm' }
    ],
    validity: [
      'Reporting convention only; raw decimal strain must be used in all algebraic elasticity equations.'
    ],
    whenToUse: 'Interpret problem statements stating "a wire stretches by 0.1%".',
    examInsight: 'If a problem states "strain is 0.2%", substitute \\varepsilon = 0.002 into \\sigma = Y\\varepsilon, NOT 0.2!',
    relatedIds: ['SOL-0104', 'SOL-0202']
  },
  {
    id: 'SOL-0106',
    name: 'Shear Stress (Tangential Stress)',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Stress Definitions',
    type: 'core',
    latex: '\\tau = \\frac{F_t}{A}',
    description: 'Deforming force acting tangential (parallel) to a surface, divided by the area of that surface.',
    variables: [
      { symbol: '\\tau', meaning: 'Shear / tangential stress', unit: 'Pa (N/m²)' },
      { symbol: 'F_t', meaning: 'Tangential force parallel to surface', unit: 'N' },
      { symbol: 'A', meaning: 'Area of the sheared surface plane', unit: 'm²' }
    ],
    validity: [
      'Force is distributed tangentially across area A.',
      'Opposing equal tangential force exists at the opposite face for static equilibrium.'
    ],
    whenToUse: 'Compute stress in rivets, bolts under shear, sheared structural blocks, and twisting shafts.',
    examInsight: 'Normal stress causes change in volume/length; shear stress causes change in SHAPE without initial change in volume.',
    relatedIds: ['SOL-0107', 'SOL-0404'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0107',
    name: 'Shear Strain (Angle of Shear)',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Strain Definitions',
    type: 'core',
    latex: '\\gamma = \\frac{\\Delta x}{h} = \\tan\\theta \\approx \\theta \\quad (\\text{in radians})',
    description: 'Relative lateral displacement of parallel planes divided by their perpendicular separation, equal to the angular distortion in radians.',
    variables: [
      { symbol: '\\gamma', meaning: 'Engineering shear strain', unit: 'rad (Dimensionless)' },
      { symbol: '\\Delta x', meaning: 'Lateral displacement of top face relative to fixed base', unit: 'm' },
      { symbol: 'h', meaning: 'Perpendicular height separating sheared faces', unit: 'm' },
      { symbol: '\\theta', meaning: 'Shear angle of distortion', unit: 'rad' }
    ],
    validity: [
      'Small angular deformation (\\theta \\ll 1 \\implies \\tan\\theta \\approx \\theta).',
      'Lower base face is rigidly anchored or subjected to equal and opposite couple.'
    ],
    whenToUse: 'Evaluate angular deformation of a block or torsion of a cylindrical shaft.',
    examInsight: 'Shear strain \\gamma is measured in radians. Remember \\theta must be converted from degrees to radians before computing lateral displacement \\Delta x = h\\theta.',
    relatedIds: ['SOL-0106', 'SOL-0404'],
    dimensions: '[M^0 L^0 T^0]',
    isHighYield: true
  },
  {
    id: 'SOL-0108',
    name: 'Volumetric Strain',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Strain Definitions',
    type: 'core',
    latex: '\\varepsilon_V = \\frac{\\Delta V}{V_0} = \\frac{V - V_0}{V_0}',
    description: 'Fractional change in the total volume of a body subjected to uniform deforming pressure.',
    variables: [
      { symbol: '\\varepsilon_V', meaning: 'Volumetric strain', unit: 'Dimensionless' },
      { symbol: '\\Delta V', meaning: 'Change in volume (V - V_0)', unit: 'm³' },
      { symbol: 'V_0', meaning: 'Original undeformed volume', unit: 'm³' }
    ],
    validity: [
      'Uniform isotropic expansion or hydrostatic compression.',
      'Small volumetric changes (\\Delta V / V_0 \\ll 1).'
    ],
    whenToUse: 'Relate pressure increments in fluids or solids submerged at depth to fractional volume reduction.',
    examInsight: 'Under hydrostatic compression, \\Delta V is negative, making signed volumetric strain negative: \\varepsilon_V = -|\\Delta V|/V_0.',
    relatedIds: ['SOL-0109', 'SOL-0406'],
    dimensions: '[M^0 L^0 T^0]',
    isHighYield: true
  },
  {
    id: 'SOL-0109',
    name: 'Percentage Volume Change',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Strain Definitions',
    type: 'equation',
    latex: '\\%\\Delta V = 100 \\times \\frac{\\Delta V}{V_0}',
    description: 'Fractional volume change reported as a percentage of initial volume.',
    variables: [
      { symbol: '\\%\\Delta V', meaning: 'Percentage volume change', unit: '%' },
      { symbol: '\\Delta V', meaning: 'Volume decrease or increase', unit: 'm³' },
      { symbol: 'V_0', meaning: 'Initial volume', unit: 'm³' }
    ],
    validity: [
      'Reporting format for experimental or exam questions.'
    ],
    whenToUse: 'Calculate fractional volume compression of a sphere taken deep into the ocean.',
    examInsight: 'If ocean pressure compresses a lead sphere by 0.05%, \\Delta V / V_0 = -0.0005.',
    relatedIds: ['SOL-0108', 'SOL-0407']
  },
  {
    id: 'SOL-0110',
    name: 'Hydrostatic Stress (Uniform Bulk Pressure)',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Stress Definitions',
    type: 'core',
    latex: '\\sigma_h = -\\Delta P',
    description: 'Uniform normal compressive stress acting equally in all directions over the entire boundary of a submerged body.',
    variables: [
      { symbol: '\\sigma_h', meaning: 'Hydrostatic normal stress', unit: 'Pa' },
      { symbol: '\\Delta P', meaning: 'Excess hydrostatic pressure increase', unit: 'Pa (N/m²)' }
    ],
    validity: [
      'Fluid pressure is isotropic (Pascal’s law applies).',
      'No shear stresses are developed on the boundary surfaces.'
    ],
    whenToUse: 'Analyze spherical or arbitrarily shaped solids subjected to high hydrostatic pressures.',
    examInsight: 'Hydrostatic stress is the only stress that changes volume without causing any initial change in geometric shape.',
    relatedIds: ['SOL-0108', 'SOL-0406'],
    dimensions: '[M L^{-1} T^{-2}]'
  },
  {
    id: 'SOL-0111',
    name: 'Engineering Stress vs True Stress',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Stress Definitions',
    type: 'rule',
    latex: '\\sigma_{\\text{eng}} = \\frac{F}{A_0}, \\quad \\sigma_{\\text{true}} = \\frac{F}{A(t)} = \\sigma_{\\text{eng}}(1 + \\varepsilon)',
    description: 'Engineering stress references initial undeformed area A_0; True stress references instantaneous contracted area A(t).',
    variables: [
      { symbol: '\\sigma_{\\text{eng}}', meaning: 'Engineering stress', unit: 'Pa' },
      { symbol: '\\sigma_{\\text{true}}', meaning: 'True / Cauchy stress', unit: 'Pa' },
      { symbol: 'A_0', meaning: 'Initial cross-sectional area', unit: 'm²' },
      { symbol: 'A(t)', meaning: 'Instantaneous deformed area', unit: 'm²' }
    ],
    validity: [
      'True stress formula \\sigma_{\\text{true}} = \\sigma_{\\text{eng}}(1 + \\varepsilon) assumes constant volume (plastic deformation: A L = A_0 L_0).'
    ],
    whenToUse: 'Explain why the engineering stress–strain curve drops after ultimate tensile strength while true stress continues to climb.',
    examInsight: 'Engineering stress drops after necking because A_0 is used in the denominator. The actual material continues hardening up to fracture in true stress!',
    relatedIds: ['SOL-0101', 'SOL-0307'],
    dimensions: '[M L^{-1} T^{-2}]'
  },
  {
    id: 'SOL-0112',
    name: 'Thermal Stress in a Rigidly Clamped Rod',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Stress Definitions',
    type: 'equation',
    latex: '\\sigma_{\\text{thermal}} = Y \\alpha_T \\Delta T',
    description: 'Compressive or tensile normal stress induced when thermal expansion or contraction of a bar is completely prevented by rigid unyielding walls.',
    variables: [
      { symbol: '\\sigma_{\\text{thermal}}', meaning: 'Thermal stress', unit: 'Pa' },
      { symbol: 'Y', meaning: 'Young’s modulus of rod material', unit: 'Pa' },
      { symbol: '\\alpha_T', meaning: 'Coefficient of linear thermal expansion', unit: 'K⁻¹ or °C⁻¹' },
      { symbol: '\\Delta T', meaning: 'Temperature change (T_final - T_initial)', unit: 'K or °C' }
    ],
    validity: [
      'Rigid boundary walls undergo zero displacement.',
      'Material remains within its linear elastic regime without yielding or buckling.'
    ],
    whenToUse: 'Calculate internal stress and force developed in railway tracks, bridges, and clamped rods subjected to temperature changes.',
    examInsight: 'Thermal stress is INDEPENDENT of rod length L_0 and cross-sectional area A! However, the total force exerted on the walls is F = Y A \\alpha_T \\Delta T, which scales with area.',
    relatedIds: ['SOL-0202', 'SOL-0518'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0113',
    name: 'Thermal Force on Rigid Clamps',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Stress Definitions',
    type: 'equation',
    latex: 'F_{\\text{thermal}} = Y A \\alpha_T \\Delta T',
    description: 'Total thrust or pulling force exerted by a heated or cooled rod against unyielding rigid supports.',
    variables: [
      { symbol: 'F_{\\text{thermal}}', meaning: 'Thermal force on clamps', unit: 'N' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' },
      { symbol: 'A', meaning: 'Cross-sectional area of rod', unit: 'm²' },
      { symbol: '\\alpha_T', meaning: 'Linear expansion coefficient', unit: 'K⁻¹' },
      { symbol: '\\Delta T', meaning: 'Temperature rise or drop', unit: 'K' }
    ],
    validity: [
      'Zero wall compliance.',
      'No buckling of the rod under compressive thermal force.'
    ],
    whenToUse: 'Determine the force required to keep a clamped wire from contracting when cooled.',
    examInsight: 'If clamps yield by \\Delta x, the effective strain prevented is \\alpha_T \\Delta T - \\Delta x / L_0, reducing the thermal force.',
    relatedIds: ['SOL-0112', 'SOL-0501']
  },
  {
    id: 'SOL-0114',
    name: 'Stress on an Oblique Plane (Cauchy Stress Transformation)',
    module: 'Stress and Strain',
    moduleId: 1,
    category: 'Stress Definitions',
    type: 'equation',
    latex: '\\sigma_\\theta = \\sigma_0 \\cos^2\\theta, \\quad \\tau_\\theta = \\frac{1}{2}\\sigma_0 \\sin 2\\theta',
    description: 'Normal and shear stress resolved on a plane inclined at angle \\theta to the cross-sectional plane under uniaxial tensile stress \\sigma_0 = F/A.',
    variables: [
      { symbol: '\\sigma_\\theta', meaning: 'Normal stress on inclined plane', unit: 'Pa' },
      { symbol: '\\tau_\\theta', meaning: 'Shear stress along inclined plane', unit: 'Pa' },
      { symbol: '\\sigma_0', meaning: 'Axial normal stress F/A', unit: 'Pa' },
      { symbol: '\\theta', meaning: 'Angle between plane normal and tensile axis', unit: 'rad / °' }
    ],
    validity: [
      'Uniaxial state of stress in an isotropic prismatic bar.',
      'Angle \\theta is measured relative to the cross-section plane.'
    ],
    whenToUse: 'Find the plane of maximum shear stress in a bar under pure tension.',
    examInsight: 'Maximum shear stress occurs at \\theta = 45^\\circ and equals \\tau_{\\max} = \\frac{1}{2}\\sigma_0. This is why ductile metals pulled in tension often fail along a 45° cup-and-cone shear plane!',
    relatedIds: ['SOL-0101', 'SOL-0106'],
    dimensions: '[M L^{-1} T^{-2}]'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 02: HOOKE'S LAW & AXIAL STIFFNESS (13 Cards)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'SOL-0201',
    name: 'Hooke’s Law (Fundamental Proportionality)',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Constitutive Laws',
    type: 'core',
    latex: '\\sigma \\propto \\varepsilon \\implies \\sigma = E \\varepsilon',
    description: 'Within the linear proportional limit of a material, deforming stress is directly proportional to the resulting strain.',
    variables: [
      { symbol: '\\sigma', meaning: 'Applied deforming stress', unit: 'Pa' },
      { symbol: '\\varepsilon', meaning: 'Resulting strain', unit: 'Dimensionless' },
      { symbol: 'E', meaning: 'Modulus of elasticity for the specific deformation mode', unit: 'Pa' }
    ],
    validity: [
      'Small strains only (typically \\varepsilon < 0.002 in structural metals).',
      'Strictly valid ONLY up to the proportional limit, NOT the entire elastic range.',
      'Homogeneous and isotropic material response.'
    ],
    whenToUse: 'Establish linear elastic relationship between stress and strain.',
    examInsight: 'Hooke’s law is NOT a universal law of nature like Newton’s laws of gravitation; it is an empirical material approximation valid only for small deformations in certain solids.',
    relatedIds: ['SOL-0101', 'SOL-0104', 'SOL-0202', 'SOL-0302'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0202',
    name: 'Hooke’s Law for Longitudinal Loading',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Constitutive Laws',
    type: 'core',
    latex: '\\frac{F}{A_0} = Y \\left(\\frac{\\Delta L}{L_0}\\right)',
    description: 'Direct relationship between applied tensile or compressive force and elongation in a uniform rod of Young’s modulus Y.',
    variables: [
      { symbol: 'F', meaning: 'Axial deforming force', unit: 'N' },
      { symbol: 'A_0', meaning: 'Undeformed cross-sectional area', unit: 'm²' },
      { symbol: 'Y', meaning: 'Young’s modulus of elasticity', unit: 'Pa (N/m²)' },
      { symbol: '\\Delta L', meaning: 'Elongation', unit: 'm' },
      { symbol: 'L_0', meaning: 'Initial length', unit: 'm' }
    ],
    validity: [
      'Uniaxial tension/compression.',
      'Specimen is within its linear proportional limit.'
    ],
    whenToUse: 'Solve standard wire stretching, cable elongation, and truss member deformation problems.',
    examInsight: 'Young’s modulus Y is an intrinsic material property. Doubling the length or area of a wire does NOT change its Y!',
    relatedIds: ['SOL-0201', 'SOL-0401', 'SOL-0501'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0203',
    name: 'Force–Extension Equation',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Governing Equations',
    type: 'equation',
    latex: 'F = \\left(\\frac{Y A_0}{L_0}\\right) \\Delta L',
    description: 'Expresses axial restoring or deforming force as directly proportional to extension \\Delta L.',
    variables: [
      { symbol: 'F', meaning: 'Applied force magnitude', unit: 'N' },
      { symbol: 'Y A_0 / L_0', meaning: 'Geometric axial spring stiffness k', unit: 'N/m' },
      { symbol: '\\Delta L', meaning: 'Elongation of specimen', unit: 'm' }
    ],
    validity: [
      'Uniform prismatic member of constant cross-section.',
      'Linear elastic regime.'
    ],
    whenToUse: 'Model a stretched elastic wire as an equivalent mechanical spring.',
    examInsight: 'This shows an elastic wire behaves mathematically identical to a linear spring of spring constant k = YA/L_0.',
    relatedIds: ['SOL-0202', 'SOL-0204'],
    dimensions: '[M L T^{-2}]'
  },
  {
    id: 'SOL-0204',
    name: 'Equivalent Longitudinal Spring Constant (Axial Stiffness)',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Governing Equations',
    type: 'core',
    latex: 'k = \\frac{Y A_0}{L_0} = \\frac{F}{\\Delta L}',
    description: 'Axial stiffness of an elastic wire, representing the restoring force generated per unit longitudinal extension.',
    variables: [
      { symbol: 'k', meaning: 'Equivalent spring constant / axial stiffness', unit: 'N/m' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' },
      { symbol: 'A_0', meaning: 'Cross-sectional area', unit: 'm²' },
      { symbol: 'L_0', meaning: 'Original length', unit: 'm' }
    ],
    validity: [
      'Prismatic wire subjected to pure axial force.',
      'Small-strain linear regime.'
    ],
    whenToUse: 'Calculate the oscillation frequency of a mass suspended from an elastic wire (\\omega = \\sqrt{k/m}).',
    examInsight: 'Stiffness k depends on BOTH material (Y) and dimensions (A/L_0). If you cut a wire in half (L_0/2), its stiffness k DOUBLES, even though Y remains unchanged!',
    relatedIds: ['SOL-0203', 'SOL-0205', 'SOL-0508'],
    dimensions: '[M T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0205',
    name: 'Axial Compliance',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Governing Equations',
    type: 'equation',
    latex: 'C_{\\text{axial}} = \\frac{1}{k} = \\frac{L_0}{Y A_0} = \\frac{\\Delta L}{F}',
    description: 'Reciprocal of axial stiffness, measuring the elongation produced per unit applied force.',
    variables: [
      { symbol: 'C_{\\text{axial}}', meaning: 'Axial compliance / flexibility', unit: 'm/N' },
      { symbol: 'k', meaning: 'Axial stiffness', unit: 'N/m' },
      { symbol: 'L_0', meaning: 'Length', unit: 'm' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' },
      { symbol: 'A_0', meaning: 'Area', unit: 'm²' }
    ],
    validity: [
      'Linear elastic regime with k > 0.'
    ],
    whenToUse: 'Analyze series connections where compliances add directly: C_{\\text{eq}} = C_1 + C_2.',
    examInsight: 'Compliance is flexibility: high compliance means a large stretch for a small load (very flexible wire).',
    relatedIds: ['SOL-0204', 'SOL-0509'],
    dimensions: '[M^{-1} T^2]'
  },
  {
    id: 'SOL-0206',
    name: 'Wire Elongation from Applied Force',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Governing Equations',
    type: 'core',
    latex: '\\Delta L = \\frac{F L_0}{Y A_0}',
    description: 'Direct calculation of the total length change of an axially loaded linear elastic prismatic specimen.',
    variables: [
      { symbol: '\\Delta L', meaning: 'Elongation / stretch', unit: 'm' },
      { symbol: 'F', meaning: 'Axial load', unit: 'N' },
      { symbol: 'L_0', meaning: 'Original length', unit: 'm' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' },
      { symbol: 'A_0', meaning: 'Cross-sectional area', unit: 'm²' }
    ],
    validity: [
      'Uniform axial stress across cross-section.',
      'Small strains within linear proportional limit.'
    ],
    whenToUse: 'Core workhorse formula for virtually every wire elongation problem in IISER IAT.',
    examInsight: 'Elongation \\Delta L is inversely proportional to cross-sectional area A. For circular wire with radius r, \\Delta L \\propto 1/r^2; with diameter d, \\Delta L \\propto 1/d^2!',
    relatedIds: ['SOL-0202', 'SOL-0501'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'SOL-0207',
    name: 'Force from Measured Extension',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Governing Equations',
    type: 'equation',
    latex: 'F = \\frac{Y A_0 \\Delta L}{L_0}',
    description: 'Inversion of Hooke’s law to determine the tensile force required to produce a specified extension.',
    variables: [
      { symbol: 'F', meaning: 'Required tensile load', unit: 'N' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' },
      { symbol: 'A_0', meaning: 'Area', unit: 'm²' },
      { symbol: '\\Delta L', meaning: 'Target elongation', unit: 'm' },
      { symbol: 'L_0', meaning: 'Initial length', unit: 'm' }
    ],
    validity: [
      'Linear elastic regime without exceeding the yield point.'
    ],
    whenToUse: 'Determine the tension developed when thermal contraction is constrained by a fixed stretch.',
    examInsight: 'Can be rewritten as F = \\sigma A_0 = (Y\\varepsilon) A_0.',
    relatedIds: ['SOL-0206', 'SOL-0202'],
    dimensions: '[M L T^{-2}]'
  },
  {
    id: 'SOL-0208',
    name: 'Slope of Force–Extension Graph',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Theorems & Laws',
    type: 'rule',
    latex: '\\text{Slope}_{(F \\text{ vs } \\Delta L)} = \\frac{F}{\\Delta L} = k = \\frac{Y A_0}{L_0}',
    description: 'The slope of a load–extension curve plotted with force F on the vertical axis and elongation \\Delta L on the horizontal axis equals specimen stiffness.',
    variables: [
      { symbol: '\\text{Slope}', meaning: 'Slope of F vs \\Delta L curve', unit: 'N/m' },
      { symbol: 'k', meaning: 'Axial stiffness', unit: 'N/m' }
    ],
    validity: [
      'Linear elastic region through origin.'
    ],
    whenToUse: 'Extract spring constant or Young’s modulus from experimental tensile test graphs.',
    examInsight: 'Do not confuse the slope of F vs \\Delta L (which is stiffness k, dependent on wire geometry) with the slope of \\sigma vs \\varepsilon (which is Young’s modulus Y, purely a material constant).',
    relatedIds: ['SOL-0204', 'SOL-0209'],
    dimensions: '[M T^{-2}]'
  },
  {
    id: 'SOL-0209',
    name: 'Slope of Stress–Strain Graph (Young’s Modulus)',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Theorems & Laws',
    type: 'core',
    latex: '\\text{Slope}_{(\\sigma \\text{ vs } \\varepsilon)} = \\frac{d\\sigma}{d\\varepsilon} = \\frac{\\sigma}{\\varepsilon} = Y',
    description: 'The slope of the initial linear portion of an engineering stress–strain graph directly yields Young’s modulus of the material.',
    variables: [
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa (N/m²)' },
      { symbol: '\\sigma', meaning: 'Engineering stress', unit: 'Pa' },
      { symbol: '\\varepsilon', meaning: 'Engineering strain', unit: 'Dimensionless' }
    ],
    validity: [
      'Linear proportional region (OA on stress–strain diagram).'
    ],
    whenToUse: 'Determine Young’s modulus from tensile testing diagrams.',
    examInsight: 'On a \\sigma vs \\varepsilon plot, the steeper the initial straight line, the higher the Young’s modulus and the more resistant the material is to elastic deformation (stiffer material).',
    relatedIds: ['SOL-0208', 'SOL-0301', 'SOL-0401'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0210',
    name: 'Elastic vs Plastic Deformation Criterion',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Theorems & Laws',
    type: 'rule',
    latex: '\\text{Unloading: } \\begin{cases} \\varepsilon_{\\text{residual}} = 0 & \\text{Elastic (Fully Recoverable)} \\\\ \\varepsilon_{\\text{residual}} > 0 & \\text{Plastic (Permanent Set)} \\end{cases}',
    description: 'Fundamental distinction between reversible elastic strain and irreversible plastic flow upon removal of deforming load.',
    variables: [
      { symbol: '\\varepsilon_{\\text{residual}}', meaning: 'Permanent residual strain after unloading', unit: 'Dimensionless' }
    ],
    validity: [
      'Applies to all solid deformation modes (axial, shear, bulk).'
    ],
    whenToUse: 'Differentiate between elastic recovery and plastic deformation in exam theory questions.',
    examInsight: 'A material can be elastic WITHOUT obeying Hooke’s law! Rubber (elastomers) can stretch reversibly to 700% without having a linear \\sigma-\\varepsilon relation.',
    relatedIds: ['SOL-0201', 'SOL-0303', 'SOL-0304'],
    isHighYield: true
  },
  {
    id: 'SOL-0211',
    name: 'Proportional Limit vs Elastic Limit Distinction',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Theorems & Laws',
    type: 'rule',
    latex: '\\sigma_P < \\sigma_E \\quad (\\text{Hooke’s Law ends at } \\sigma_P; \\text{ Elastic recovery ends at } \\sigma_E)',
    description: 'The proportional limit \\sigma_P marks the end of direct linearity; the elastic limit \\sigma_E marks the maximum stress before permanent plastic strain occurs.',
    variables: [
      { symbol: '\\sigma_P', meaning: 'Proportional limit stress', unit: 'Pa' },
      { symbol: '\\sigma_E', meaning: 'Elastic limit / yield point stress', unit: 'Pa' }
    ],
    validity: [
      'In structural metals, \\sigma_P and \\sigma_E are very close but conceptually distinct.'
    ],
    whenToUse: 'Answer conceptual IISER IAT questions testing whether Hooke’s law applies throughout the entire elastic region.',
    examInsight: 'Hooke’s law is valid ONLY up to \\sigma_P (Point A). Between \\sigma_P and \\sigma_E (Region AB), the material is still elastic (recoverable), but the curve is non-linear!',
    relatedIds: ['SOL-0201', 'SOL-0302', 'SOL-0303'],
    isHighYield: true
  },
  {
    id: 'SOL-0212',
    name: 'Elastic Hysteresis in Elastomers',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Constitutive Laws',
    type: 'rule',
    latex: '\\Delta u_{\\text{hysteresis}} = \\oint \\sigma d\\varepsilon = \\text{Area of Hysteresis Loop}',
    description: 'The stress–strain curve during unloading does not retrace the loading curve; the enclosed loop area represents mechanical energy dissipated as heat.',
    variables: [
      { symbol: '\\Delta u_{\\text{hysteresis}}', meaning: 'Energy dissipated per unit volume', unit: 'J/m³' }
    ],
    validity: [
      'Polymeric materials, vulcanized rubber, aortic walls undergoing cyclic loading.'
    ],
    whenToUse: 'Explain shock absorbers, car tires, and damping materials.',
    examInsight: 'Car tires are made of synthetic rubber with a small hysteresis loop to avoid excessive heat buildup, whereas vibration dampers use high hysteresis rubber to absorb shocks.',
    relatedIds: ['SOL-0310', 'SOL-0511']
  },
  {
    id: 'SOL-0213',
    name: 'Elastic After-Effect & Elastic Fatigue',
    module: "Hooke's Law",
    moduleId: 2,
    category: 'Constitutive Laws',
    type: 'rule',
    latex: 't_{\\text{recovery}} > 0 \\implies \\text{Elastic After-Effect}; \\quad N_{\\text{cycles}} \\gg 1 \\implies \\text{Elastic Fatigue}',
    description: 'Delay in completely recovering initial shape upon removal of load is after-effect; loss of strength under repeated cyclic loading is fatigue.',
    variables: [
      { symbol: 't_{\\text{recovery}}', meaning: 'Time lag for full shape recovery', unit: 's' }
    ],
    validity: [
      'Phenomenological behaviors of real engineering solids.'
    ],
    whenToUse: 'Reason about why suspension wires in sensitive galvanometers are made of phosphor bronze or quartz (nearly zero after-effect).',
    examInsight: 'Phosphor bronze and quartz have negligible elastic after-effect, making them ideal for galvanometer suspensions. Bridges are declared unsafe after long use due to elastic fatigue.',
    relatedIds: ['SOL-0210', 'SOL-0517']
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 03: STRESS–STRAIN CURVE & MECHANICAL BEHAVIOR (14 Cards)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'SOL-0301',
    name: 'Linear Proportional Region (Region OA)',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Curve Anatomy',
    type: 'core',
    latex: '\\sigma = Y \\varepsilon \\quad (0 \\le \\varepsilon \\le \\varepsilon_P)',
    description: 'Initial linear segment from the origin to the proportional limit where stress is strictly proportional to strain.',
    variables: [
      { symbol: '\\sigma', meaning: 'Normal stress', unit: 'Pa' },
      { symbol: '\\varepsilon', meaning: 'Longitudinal strain', unit: 'Dimensionless' },
      { symbol: 'Y', meaning: 'Slope = Young’s modulus', unit: 'Pa' }
    ],
    validity: [
      'Hooke’s law is strictly obeyed only in this segment.'
    ],
    whenToUse: 'Linear design range for all structural engineering applications.',
    examInsight: 'All standard formulas (\\Delta L = FL/AY, U = \\frac{1}{2}F\\Delta L) are physically valid ONLY within this proportional region OA.',
    relatedIds: ['SOL-0201', 'SOL-0209'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0302',
    name: 'Proportional Limit (Point A)',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Curve Anatomy',
    type: 'core',
    latex: '\\sigma_P = \\text{Maximum stress for which } \\frac{\\sigma}{\\varepsilon} = \\text{constant}',
    description: 'The precise stress level beyond which the stress–strain curve ceases to be a straight line.',
    variables: [
      { symbol: '\\sigma_P', meaning: 'Proportional limit stress', unit: 'Pa' }
    ],
    validity: [
      'Boundary of Hooke’s law applicability.'
    ],
    whenToUse: 'Establish maximum allowable stress in precision linear elastic instruments.',
    examInsight: 'Beyond point A, Hooke’s law fails, even though the specimen may still be fully elastic up to point B.',
    relatedIds: ['SOL-0201', 'SOL-0211', 'SOL-0303']
  },
  {
    id: 'SOL-0303',
    name: 'Elastic Limit / Yield Point (Point B)',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Curve Anatomy',
    type: 'core',
    latex: '\\sigma_y = \\sigma_E = \\text{Yield Strength (Onset of Plastic Flow)}',
    description: 'The maximum stress from which the material can be unloaded and still return completely to its original dimensions without permanent deformation.',
    variables: [
      { symbol: '\\sigma_y', meaning: 'Yield strength / elastic limit', unit: 'Pa' }
    ],
    validity: [
      'Threshold of plastic deformation.'
    ],
    whenToUse: 'Determine safe operating loads using factor of safety: \\sigma_{\\text{allow}} = \\sigma_y / n.',
    examInsight: 'If unloaded from any point between A and B, the material retraces back to origin O (recoverable), but the path is not linear.',
    relatedIds: ['SOL-0211', 'SOL-0304'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0304',
    name: 'Plastic Region & Permanent Set (Beyond Point B)',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Curve Anatomy',
    type: 'rule',
    latex: '\\varepsilon_{\\text{total}} = \\varepsilon_{\\text{elastic}} + \\varepsilon_{\\text{plastic}} \\quad (\\varepsilon_{\\text{plastic}} > 0)',
    description: 'Stressing beyond point B causes irreversible dislocation glide, producing permanent macroscopic deformation upon unloading.',
    variables: [
      { symbol: '\\varepsilon_{\\text{plastic}}', meaning: 'Permanent set (residual plastic strain)', unit: 'Dimensionless' },
      { symbol: '\\varepsilon_{\\text{elastic}}', meaning: 'Recoverable elastic strain', unit: 'Dimensionless' }
    ],
    validity: [
      'Unloading path follows a straight line parallel to original linear line OA with slope Y.'
    ],
    whenToUse: 'Analyze wire drawing, forging, and residual strain after over-straining.',
    examInsight: 'When a wire is stretched past its elastic limit to point C and then unloaded, the unloading curve is a straight line parallel to OA. The intercept on the strain axis is the permanent set (OO′).',
    relatedIds: ['SOL-0210', 'SOL-0305'],
    isHighYield: true
  },
  {
    id: 'SOL-0305',
    name: 'Ultimate Tensile Strength (UTS / Point D)',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Curve Anatomy',
    type: 'core',
    latex: '\\sigma_{\\text{UTS}} = \\frac{F_{\\max}}{A_0}',
    description: 'The maximum engineering stress that a material can withstand before localized necking initiates.',
    variables: [
      { symbol: '\\sigma_{\\text{UTS}}', meaning: 'Ultimate tensile strength', unit: 'Pa (N/m²)' },
      { symbol: 'F_{\\max}', meaning: 'Maximum load supported in tensile test', unit: 'N' },
      { symbol: 'A_0', meaning: 'Original cross-sectional area', unit: 'm²' }
    ],
    validity: [
      'Engineering stress definition referencing original undeformed area A_0.'
    ],
    whenToUse: 'Assess maximum tensile capacity and material specification for heavy structures.',
    examInsight: 'Do NOT confuse strength with stiffness! Stiffness is Young’s modulus Y (resistance to elastic stretch); Strength is \\sigma_{\\text{UTS}} (resistance to failure/breakage).',
    relatedIds: ['SOL-0101', 'SOL-0306', 'SOL-0516'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0306',
    name: 'Fracture / Breaking Point (Point E)',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Curve Anatomy',
    type: 'core',
    latex: '\\sigma_f = \\frac{F_{\\text{break}}}{A_0}',
    description: 'The engineering stress at which physical rupture (separation into two pieces) occurs.',
    variables: [
      { symbol: '\\sigma_f', meaning: 'Breaking stress', unit: 'Pa' },
      { symbol: 'F_{\\text{break}}', meaning: 'Load at instant of fracture', unit: 'N' },
      { symbol: 'A_0', meaning: 'Original area', unit: 'm²' }
    ],
    validity: [
      'Dependent on material microstructure, temperature, and strain rate.'
    ],
    whenToUse: 'Identify complete mechanical failure in tensile test records.',
    examInsight: 'In ductile materials, the engineering breaking stress \\sigma_f is lower than \\sigma_{\\text{UTS}} due to necking; in brittle materials, fracture occurs right at or very close to UTS.',
    relatedIds: ['SOL-0305', 'SOL-0307'],
    dimensions: '[M L^{-1} T^{-2}]'
  },
  {
    id: 'SOL-0307',
    name: 'Necking Phenomenon',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Curve Anatomy',
    type: 'rule',
    latex: '\\text{Necking: } A_{\\text{local}} \\ll A_0 \\implies \\sigma_{\\text{true}} \\uparrow \\text{ while } \\sigma_{\\text{eng}} \\downarrow',
    description: 'Beyond ultimate tensile strength, deformation localizes into a narrow constriction (neck) where local area shrinks rapidly.',
    variables: [
      { symbol: 'A_{\\text{local}}', meaning: 'Instantaneous local neck cross-sectional area', unit: 'm²' }
    ],
    validity: [
      'Occurs in ductile materials under uniaxial tension.'
    ],
    whenToUse: 'Explain why the engineering stress curve slopes downward before breaking.',
    examInsight: 'The drop in engineering stress from point D to point E is an artifact of dividing by A_0. The actual force per true area (true stress) increases continuously until fracture!',
    relatedIds: ['SOL-0111', 'SOL-0305']
  },
  {
    id: 'SOL-0308',
    name: 'Ductile Material Stress–Strain Signature',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Material Classification',
    type: 'rule',
    latex: '\\Delta \\varepsilon_{\\text{plastic}} = \\varepsilon_f - \\varepsilon_y \\gg 0 \\quad (\\text{Large gap between Point D and Point E})',
    description: 'Materials exhibiting substantial plastic deformation and necking before fracture, allowing them to be drawn into thin wires (e.g., Cu, Al, steel).',
    variables: [
      { symbol: '\\Delta \\varepsilon_{\\text{plastic}}', meaning: 'Plastic strain before fracture', unit: 'Dimensionless' }
    ],
    validity: [
      'Percent elongation at fracture typically > 5%.'
    ],
    whenToUse: 'Identify ductile materials from stress–strain graphs in exam questions.',
    examInsight: 'If point D (UTS) and point E (fracture) are FAR APART, the material is DUCTILE. If D and E are virtually coincident, the material is BRITTLE.',
    relatedIds: ['SOL-0309', 'SOL-0305'],
    isHighYield: true
  },
  {
    id: 'SOL-0309',
    name: 'Brittle Material Stress–Strain Signature',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Material Classification',
    type: 'rule',
    latex: '\\Delta \\varepsilon_{\\text{plastic}} \\approx 0 \\quad (\\text{Fracture occurs abruptly near Elastic Limit})',
    description: 'Materials that fracture with little or no macroscopic plastic deformation (e.g., glass, cast iron, chalk, diamond).',
    variables: [
      { symbol: '\\Delta \\varepsilon_{\\text{plastic}}', meaning: 'Plastic strain before fracture', unit: 'Dimensionless' }
    ],
    validity: [
      'Percent elongation at fracture typically < 5%.'
    ],
    whenToUse: 'Compare glass or cast iron curves with copper or steel curves.',
    examInsight: 'Glass and cast iron have high compressive strength but break abruptly in tension with zero necking. Their breaking point coincides with the elastic limit.',
    relatedIds: ['SOL-0308', 'SOL-0306'],
    isHighYield: true
  },
  {
    id: 'SOL-0310',
    name: 'Elastomer Stress–Strain Signature (Rubber)',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Material Classification',
    type: 'rule',
    latex: '\\varepsilon_{\\max} \\sim 5 - 8 \\quad (500\\% - 800\\% \\text{ stretch}), \\quad \\sigma \\neq Y\\varepsilon',
    description: 'Polymeric materials capable of undergoing enormous reversible elastic strains without obeying Hooke’s law, lacking a well-defined plastic region.',
    variables: [
      { symbol: '\\varepsilon_{\\max}', meaning: 'Maximum recoverable strain', unit: 'Dimensionless' }
    ],
    validity: [
      'Uncoiling of long tangled polymer chains.',
      'Elastic recovery is driven by entropy, not interatomic bond stretching.'
    ],
    whenToUse: 'Describe mechanical behavior of rubber and biological tissues such as the aorta.',
    examInsight: 'Rubber does NOT have a linear region OA; it does not obey Hooke’s law even at small strains, yet it is almost 100% elastic. Elasticity does not require Hooke’s law!',
    relatedIds: ['SOL-0212', 'SOL-0301'],
    isHighYield: true
  },
  {
    id: 'SOL-0311',
    name: 'Total Mechanical Work per Unit Volume (Area Under Curve)',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Energy Theorems',
    type: 'core',
    latex: 'w = \\int_0^{\\varepsilon_f} \\sigma(\\varepsilon) d\\varepsilon = \\text{Total Area Under Engineering } \\sigma-\\varepsilon \\text{ Curve}',
    description: 'Total mechanical work expended per unit volume of the specimen from zero deformation up to fracture.',
    variables: [
      { symbol: 'w', meaning: 'Work per unit volume up to fracture', unit: 'J/m³ (Pa)' },
      { symbol: '\\sigma(\\varepsilon)', meaning: 'Stress along loading trajectory', unit: 'Pa' },
      { symbol: '\\varepsilon_f', meaning: 'Strain at fracture', unit: 'Dimensionless' }
    ],
    validity: [
      'Uniform deformation throughout the gage volume.'
    ],
    whenToUse: 'Calculate energy absorption capacity during tensile deformation.',
    examInsight: 'The area under the force–elongation curve is Total Work (Joules); the area under the stress–strain curve is Work PER UNIT VOLUME (J/m³ or Pa)!',
    relatedIds: ['SOL-0312', 'SOL-0313', 'SOL-0511'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0312',
    name: 'Modulus of Resilience',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Energy Theorems',
    type: 'equation',
    latex: 'u_{\\text{res}} = \\frac{1}{2} \\sigma_e \\varepsilon_e = \\frac{\\sigma_e^2}{2Y}',
    description: 'Maximum elastic strain energy per unit volume that a material can absorb without undergoing permanent plastic deformation.',
    variables: [
      { symbol: 'u_{\\text{res}}', meaning: 'Modulus of resilience', unit: 'J/m³ (Pa)' },
      { symbol: '\\sigma_e', meaning: 'Elastic limit stress', unit: 'Pa' },
      { symbol: '\\varepsilon_e', meaning: 'Strain at elastic limit', unit: 'Dimensionless' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' }
    ],
    validity: [
      'Linear elastic deformation up to elastic limit \\sigma_e.'
    ],
    whenToUse: 'Select materials for springs, shock-resistant clips, and impact springs.',
    examInsight: 'High resilience requires a HIGH elastic limit \\sigma_e and a LOW Young’s modulus Y! High-strength spring steel combines both.',
    relatedIds: ['SOL-0311', 'SOL-0511'],
    dimensions: '[M L^{-1} T^{-2}]'
  },
  {
    id: 'SOL-0313',
    name: 'Material Toughness (Modulus of Toughness)',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Energy Theorems',
    type: 'rule',
    latex: 'u_{\\text{tough}} = \\int_0^{\\varepsilon_f} \\sigma d\\varepsilon \\approx \\frac{\\sigma_y + \\sigma_{\\text{UTS}}}{2} \\varepsilon_f',
    description: 'Capacity of a material to absorb energy up to fracture, represented by the total area under the stress–strain curve.',
    variables: [
      { symbol: 'u_{\\text{tough}}', meaning: 'Modulus of toughness', unit: 'J/m³' },
      { symbol: '\\varepsilon_f', meaning: 'Fracture strain', unit: 'Dimensionless' }
    ],
    validity: [
      'Monotonic quasi-static tensile test.'
    ],
    whenToUse: 'Compare impact and crashworthiness of structural materials.',
    examInsight: 'A material can be strong but not tough (e.g. glass has high strength but very low toughness because \\varepsilon_f is tiny). Steel is tough because it possesses both high strength AND high ductility.',
    relatedIds: ['SOL-0311', 'SOL-0308']
  },
  {
    id: 'SOL-0314',
    name: 'Proof Stress (0.2% Offset Yield Strength)',
    module: 'Stress–Strain Curve',
    moduleId: 3,
    category: 'Curve Anatomy',
    type: 'equation',
    latex: '\\sigma_{0.2} = \\text{Stress at intersection of curve and line parallel to } OA \\text{ offset by } \\varepsilon = 0.002',
    description: 'Standard engineering convention used to define yield strength for materials that do not exhibit a sharp yield plateau (e.g., aluminum, copper).',
    variables: [
      { symbol: '\\sigma_{0.2}', meaning: '0.2% proof stress', unit: 'Pa' }
    ],
    validity: [
      'Standard ASTM / ISO testing convention for metals without distinct yield drop.'
    ],
    whenToUse: 'Identify effective yield strength when stress–strain curve transitions smoothly into plastic region.',
    examInsight: 'Offset line is drawn from \\varepsilon = 0.002 (0.2% strain) parallel to the initial linear slope Y.',
    relatedIds: ['SOL-0303', 'SOL-0301'],
    dimensions: '[M L^{-1} T^{-2}]'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 04: ELASTIC MODULI & POISSON’S RATIO (16 Cards)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'SOL-0401',
    name: 'Young’s Modulus of Elasticity (Y)',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Moduli Definitions',
    type: 'core',
    latex: 'Y = \\frac{\\text{Longitudinal Stress}}{\\text{Longitudinal Strain}} = \\frac{F / A_0}{\\Delta L / L_0} = \\frac{F L_0}{A_0 \\Delta L}',
    description: 'Fundamental measure of resistance of a solid substance to linear elastic stretch or compression along its length.',
    variables: [
      { symbol: 'Y', meaning: 'Young’s modulus of elasticity', unit: 'Pa (N/m²)' },
      { symbol: 'F', meaning: 'Axial deforming force', unit: 'N' },
      { symbol: 'A_0', meaning: 'Cross-sectional area', unit: 'm²' },
      { symbol: 'L_0', meaning: 'Original length', unit: 'm' },
      { symbol: '\\Delta L', meaning: 'Change in length', unit: 'm' }
    ],
    validity: [
      'Solid state only (liquids and gases cannot sustain tensile or shear stress; for fluids, Y = 0).',
      'Small strains within linear proportional limit.',
      'Homogeneous isotropic material.'
    ],
    whenToUse: 'Primary material constant for all tensile, compressive, and flexural beam problems.',
    examInsight: 'Steel is MORE ELASTIC than rubber! For the same applied stress, steel undergoes far less strain (higher Y), meaning it requires much greater force to produce the same stretch.',
    relatedIds: ['SOL-0101', 'SOL-0104', 'SOL-0202'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0402',
    name: 'Young’s Modulus for Perfectly Rigid Body',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Moduli Definitions',
    type: 'rule',
    latex: '\\Delta L = 0 \\implies Y_{\\text{rigid}} = \\frac{F L_0}{A_0 (0)} = \\infty',
    description: 'A theoretical perfectly rigid solid undergoes zero deformation under any finite applied force, corresponding to an infinite Young’s modulus.',
    variables: [
      { symbol: 'Y_{\\text{rigid}}', meaning: 'Young’s modulus of rigid body', unit: 'Pa' }
    ],
    validity: [
      'Idealized non-deformable continuum model.'
    ],
    whenToUse: 'Answer conceptual IISER IAT questions regarding theoretical boundary values of elasticity.',
    examInsight: 'For a perfectly rigid body, Y = \\infty and Bulk Modulus B = \\infty. For ideal liquids and gases, Young’s modulus Y = 0 and shear modulus G = 0.',
    relatedIds: ['SOL-0401', 'SOL-0403'],
    isHighYield: true
  },
  {
    id: 'SOL-0403',
    name: 'Temperature Dependence of Elastic Moduli',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Moduli Definitions',
    type: 'rule',
    latex: 'T \\uparrow \\implies Y \\downarrow, \\; G \\downarrow, \\; B \\downarrow \\quad (\\text{Invar is an exception})',
    description: 'As temperature increases, interatomic bond vibrations expand the lattice and weaken bond stiffness, reducing all elastic moduli.',
    variables: [
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' }
    ],
    validity: [
      'Applies to almost all crystalline and amorphous solids below melting point.'
    ],
    whenToUse: 'Predict changes in stiffness, wire elongation, or tuning fork frequency when heated.',
    examInsight: 'When a wire or tuning fork is heated, its Young’s modulus decreases. Consequently, a heated tuning fork vibrates at a LOWER frequency (f \\propto \\sqrt{Y}).',
    relatedIds: ['SOL-0401', 'SOL-0112'],
    isHighYield: true
  },
  {
    id: 'SOL-0404',
    name: 'Shear Modulus / Modulus of Rigidity (G or η)',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Moduli Definitions',
    type: 'core',
    latex: 'G = \\frac{\\text{Shear Stress}}{\\text{Shear Strain}} = \\frac{\\tau}{\\gamma} = \\frac{F_t / A}{\\Delta x / h} = \\frac{F_t h}{A \\Delta x}',
    description: 'Measures the resistance of a solid body to shape distortion (shear) under tangential deforming forces.',
    variables: [
      { symbol: 'G', meaning: 'Shear modulus (modulus of rigidity, often \\eta)', unit: 'Pa (N/m²)' },
      { symbol: 'F_t', meaning: 'Tangential force on face', unit: 'N' },
      { symbol: 'A', meaning: 'Area of sheared face', unit: 'm²' },
      { symbol: 'h', meaning: 'Height / separation between faces', unit: 'm' },
      { symbol: '\\Delta x', meaning: 'Lateral displacement of top face', unit: 'm' },
      { symbol: '\\gamma', meaning: 'Shear angle \\theta in radians', unit: 'rad' }
    ],
    validity: [
      'Solids only; fluids cannot support static shear stresses (G = 0 for liquids and gases).',
      'Small angle of shear (\\tan\\theta \\approx \\theta).'
    ],
    whenToUse: 'Compute twisting of shafts, torsion springs, and lateral displacement of sheared rubber pads.',
    examInsight: 'For most structural metals, shear modulus is roughly one-third of Young’s modulus: G \\approx Y/3 (since \\nu \\approx 0.3).',
    relatedIds: ['SOL-0106', 'SOL-0107', 'SOL-0411'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0405',
    name: 'Shear Displacement of a Rectangular Block',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Governing Equations',
    type: 'equation',
    latex: '\\Delta x = \\frac{F_t h}{A G}',
    description: 'Computes the horizontal deflection of the top face of a rectangular block anchored at its base.',
    variables: [
      { symbol: '\\Delta x', meaning: 'Lateral shear deflection', unit: 'm' },
      { symbol: 'F_t', meaning: 'Applied tangential force', unit: 'N' },
      { symbol: 'h', meaning: 'Height of block', unit: 'm' },
      { symbol: 'A', meaning: 'Face area', unit: 'm²' },
      { symbol: 'G', meaning: 'Shear modulus', unit: 'Pa' }
    ],
    validity: [
      'Base is rigidly clamped to prevent rigid-body rotation.',
      'Small deformations.'
    ],
    whenToUse: 'Determine lateral sway of earthquake isolation rubber bearings.',
    examInsight: 'Increasing block height h increases lateral deflection; increasing face area A stiffens the block against shear.',
    relatedIds: ['SOL-0404', 'SOL-0107'],
    dimensions: '[L]'
  },
  {
    id: 'SOL-0406',
    name: 'Bulk Modulus of Elasticity (B or K)',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Moduli Definitions',
    type: 'core',
    latex: 'B = - V_0 \\frac{dP}{dV} \\approx - \\frac{\\Delta P}{\\Delta V / V_0} = - \\frac{\\Delta P \\cdot V_0}{\\Delta V}',
    description: 'Measures a substance’s resistance to uniform compression under hydrostatic pressure; negative sign ensures B is a positive physical quantity.',
    variables: [
      { symbol: 'B', meaning: 'Bulk modulus of elasticity', unit: 'Pa (N/m²)' },
      { symbol: '\\Delta P', meaning: 'Applied hydrostatic pressure increment', unit: 'Pa' },
      { symbol: 'V_0', meaning: 'Original volume', unit: 'm³' },
      { symbol: '\\Delta V', meaning: 'Volume change (negative for compression)', unit: 'm³' }
    ],
    validity: [
      'Applies to ALL phases of matter: solids, liquids, and gases.',
      'Uniform hydrostatic pressure across entire surface.',
      'Small volumetric changes (\\Delta V / V_0 \\ll 1).'
    ],
    whenToUse: 'Calculate compression of solid spheres or fluids submerged to great ocean depths.',
    examInsight: 'Bulk modulus is the ONLY elastic modulus shared by all three states of matter (solids, liquids, gases). Solids have highest B (~10¹¹ Pa), liquids moderate (~10⁹ Pa), gases lowest (~10⁵ Pa).',
    relatedIds: ['SOL-0108', 'SOL-0110', 'SOL-0407', 'SOL-0408'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0407',
    name: 'Volume Change under Hydrostatic Pressure',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Governing Equations',
    type: 'equation',
    latex: '\\Delta V = - \\frac{V_0 \\Delta P}{B}',
    description: 'Direct calculation of the volumetric shrinkage resulting from an applied hydrostatic pressure increment \\Delta P.',
    variables: [
      { symbol: '\\Delta V', meaning: 'Volume decrease', unit: 'm³' },
      { symbol: 'V_0', meaning: 'Initial volume', unit: 'm³' },
      { symbol: '\\Delta P', meaning: 'Pressure increase (e.g., \\rho g h at depth)', unit: 'Pa' },
      { symbol: 'B', meaning: 'Bulk modulus', unit: 'Pa' }
    ],
    validity: [
      'Constant bulk modulus B over the pressure range \\Delta P.',
      'Negative sign indicates volume contraction.'
    ],
    whenToUse: 'Find change in density or volume of a submerged sphere at depth h in water (\\Delta P = \\rho g h).',
    examInsight: 'New density at depth is \\rho\' = \\rho_0 / (1 + \\Delta V / V_0) \\approx \\rho_0 (1 + \\Delta P / B).',
    relatedIds: ['SOL-0406', 'SOL-0408'],
    dimensions: '[L^3]'
  },
  {
    id: 'SOL-0408',
    name: 'Compressibility (κ or β)',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Moduli Definitions',
    type: 'core',
    latex: '\\kappa = \\frac{1}{B} = - \\frac{1}{V_0} \\frac{dV}{dP}',
    description: 'Reciprocal of bulk modulus, measuring the fractional decrease in volume per unit increase in hydrostatic pressure.',
    variables: [
      { symbol: '\\kappa', meaning: 'Compressibility', unit: 'Pa⁻¹ (m²/N)' },
      { symbol: 'B', meaning: 'Bulk modulus', unit: 'Pa' }
    ],
    validity: [
      'Valid for solids, liquids, and gases.'
    ],
    whenToUse: 'Quantify relative compressibility of liquids compared to solids.',
    examInsight: 'Water is very incompressible compared to air, but about 25 times MORE compressible than steel! For an incompressible substance, \\kappa = 0 and B = \\infty.',
    relatedIds: ['SOL-0406', 'SOL-0407'],
    dimensions: '[M^{-1} L T^2]',
    isHighYield: true
  },
  {
    id: 'SOL-0409',
    name: 'Poisson’s Ratio (ν or σ_p)',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Moduli Definitions',
    type: 'core',
    latex: '\\nu = - \\frac{\\text{Transverse Strain}}{\\text{Longitudinal Strain}} = - \\frac{\\varepsilon_\\perp}{\\varepsilon_\\parallel} = - \\frac{\\Delta d / d_0}{\\Delta L / L_0}',
    description: 'Ratio of lateral contraction strain to longitudinal extension strain under uniaxial tensile loading.',
    variables: [
      { symbol: '\\nu', meaning: 'Poisson’s ratio', unit: 'Dimensionless' },
      { symbol: '\\varepsilon_\\perp', meaning: 'Lateral / transverse strain (\\Delta d / d_0)', unit: 'Dimensionless' },
      { symbol: '\\varepsilon_\\parallel', meaning: 'Longitudinal axial strain (\\Delta L / L_0)', unit: 'Dimensionless' },
      { symbol: 'd_0', meaning: 'Original diameter', unit: 'm' },
      { symbol: '\\Delta d', meaning: 'Diameter change (negative for tension)', unit: 'm' }
    ],
    validity: [
      'Uniaxial state of stress.',
      'Small strains in homogeneous isotropic elastic solid.',
      'Negative sign ensures \\nu is positive for standard materials that contract laterally.'
    ],
    whenToUse: 'Calculate diameter thinning of a wire pulled in tension or lateral bulging under compression.',
    examInsight: 'Poisson’s ratio is a PURE NUMBER without dimensions. For ordinary metals, \\nu \\approx 0.25 - 0.35. For cork, \\nu \\approx 0 (which is why wine bottles use cork!). For rubber, \\nu \\approx 0.5.',
    relatedIds: ['SOL-0104', 'SOL-0410', 'SOL-0414'],
    dimensions: '[M^0 L^0 T^0]',
    isHighYield: true
  },
  {
    id: 'SOL-0410',
    name: 'Diameter Change from Poisson Effect',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Governing Equations',
    type: 'equation',
    latex: '\\Delta d = - \\nu d_0 \\left(\\frac{\\Delta L}{L_0}\\right) = - \\nu d_0 \\varepsilon_\\parallel',
    description: 'Direct calculation of the lateral diameter contraction (or expansion under compression) of a cylindrical specimen.',
    variables: [
      { symbol: '\\Delta d', meaning: 'Change in diameter', unit: 'm' },
      { symbol: '\\nu', meaning: 'Poisson’s ratio', unit: 'Dimensionless' },
      { symbol: 'd_0', meaning: 'Initial diameter', unit: 'm' },
      { symbol: '\\Delta L / L_0', meaning: 'Axial longitudinal strain', unit: 'Dimensionless' }
    ],
    validity: [
      'Circular cylindrical specimen under uniaxial axial stress.',
      'Small-strain linear elasticity.'
    ],
    whenToUse: 'Determine change in wire diameter when stretched by hanging weights.',
    examInsight: 'Under tension, \\Delta L > 0 \\implies \\Delta d < 0 (the wire gets thinner). Under compression, \\Delta L < 0 \\implies \\Delta d > 0 (the column bulges outward).',
    relatedIds: ['SOL-0409', 'SOL-0414'],
    dimensions: '[L]'
  },
  {
    id: 'SOL-0411',
    name: 'Relation Between Young’s and Shear Modulus',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Inter-Moduli Relations',
    type: 'theorem',
    latex: 'Y = 2G (1 + \\nu) \\iff G = \\frac{Y}{2(1 + \\nu)}',
    description: 'Exact identity connecting Young’s modulus Y, shear modulus G, and Poisson’s ratio \\nu for isotropic elastic solids.',
    variables: [
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' },
      { symbol: 'G', meaning: 'Shear modulus', unit: 'Pa' },
      { symbol: '\\nu', meaning: 'Poisson’s ratio', unit: 'Dimensionless' }
    ],
    validity: [
      'Homogeneous and isotropic material only.',
      'Linear elastic continuum.'
    ],
    whenToUse: 'Calculate shear modulus when Young’s modulus and Poisson’s ratio are known.',
    examInsight: 'Since \\nu \\ge 0 for standard materials, Y \\ge 2G. Young’s modulus is ALWAYS greater than shear modulus for ordinary solids!',
    relatedIds: ['SOL-0401', 'SOL-0404', 'SOL-0409'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0412',
    name: 'Relation Between Young’s and Bulk Modulus',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Inter-Moduli Relations',
    type: 'theorem',
    latex: 'Y = 3B (1 - 2\\nu) \\iff B = \\frac{Y}{3(1 - 2\\nu)}',
    description: 'Exact identity connecting Young’s modulus Y, bulk modulus B, and Poisson’s ratio \\nu for isotropic elastic solids.',
    variables: [
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' },
      { symbol: 'B', meaning: 'Bulk modulus', unit: 'Pa' },
      { symbol: '\\nu', meaning: 'Poisson’s ratio', unit: 'Dimensionless' }
    ],
    validity: [
      'Homogeneous and isotropic material.',
      'Denominator requires 1 - 2\\nu > 0 for finite positive B.'
    ],
    whenToUse: 'Relate volumetric compressibility to axial stiffness.',
    examInsight: 'If \\nu = 0.5, the denominator vanishes, yielding B = \\infty (perfectly incompressible material).',
    relatedIds: ['SOL-0401', 'SOL-0406', 'SOL-0409'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0413',
    name: 'General Relation Between Y, B, and G',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Inter-Moduli Relations',
    type: 'theorem',
    latex: '\\frac{9}{Y} = \\frac{3}{G} + \\frac{1}{B} \\iff Y = \\frac{9BG}{3B + G}',
    description: 'Eliminates Poisson’s ratio to relate the three primary elastic moduli for any isotropic elastic solid.',
    variables: [
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' },
      { symbol: 'B', meaning: 'Bulk modulus', unit: 'Pa' },
      { symbol: 'G', meaning: 'Shear modulus', unit: 'Pa' }
    ],
    validity: [
      'Isotropic linear elastic medium.',
      'Only TWO of the four elastic constants (Y, G, B, \\nu) are independent.'
    ],
    whenToUse: 'Calculate any one modulus when the other two are given.',
    examInsight: 'A memorable mnemonic for this high-yield equation is: "9 over Y equals 3 over eta plus 1 over K".',
    relatedIds: ['SOL-0411', 'SOL-0412'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0414',
    name: 'Poisson’s Ratio in Terms of Bulk and Shear Moduli',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Inter-Moduli Relations',
    type: 'theorem',
    latex: '\\nu = \\frac{3B - 2G}{2(3B + G)} = \\frac{3B - 2\\eta}{6B + 2\\eta}',
    description: 'Expresses Poisson’s ratio purely in terms of volumetric resistance B and shear resistance G.',
    variables: [
      { symbol: '\\nu', meaning: 'Poisson’s ratio', unit: 'Dimensionless' },
      { symbol: 'B', meaning: 'Bulk modulus', unit: 'Pa' },
      { symbol: 'G', meaning: 'Shear modulus', unit: 'Pa' }
    ],
    validity: [
      'Isotropic linear elasticity.'
    ],
    whenToUse: 'Determine Poisson’s ratio from ultrasonic wave speed measurements (P-wave and S-wave).',
    examInsight: 'If B \\gg G (fluid-like solid like jelly or soft rubber), \\nu \\to \\frac{3B}{6B} = 0.5.',
    relatedIds: ['SOL-0409', 'SOL-0411', 'SOL-0412'],
    dimensions: '[M^0 L^0 T^0]'
  },
  {
    id: 'SOL-0415',
    name: 'Theoretical Bounds on Poisson’s Ratio',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Moduli Definitions',
    type: 'rule',
    latex: '-1 < \\nu < 0.5 \\quad (\\text{Practical Range for Ordinary Solids: } 0 \\le \\nu \\le 0.5)',
    description: 'Thermodynamic stability requires strain energy to be positive-definite, dictating strict mathematical bounds on Poisson’s ratio for isotropic solids.',
    variables: [
      { symbol: '\\nu', meaning: 'Poisson’s ratio', unit: 'Dimensionless' }
    ],
    validity: [
      'Continuum mechanics stability criterion (positive B and G).'
    ],
    whenToUse: 'Filter out unphysical multiple-choice options in IISER IAT questions.',
    examInsight: 'Theoretical limits are -1 < \\nu < +0.5. Practical limits for conventional solids are 0 \\le \\nu \\le 0.5. Negative Poisson’s ratio materials (auxetic materials like foam with re-entrant structures) EXPAND laterally when stretched!',
    relatedIds: ['SOL-0409', 'SOL-0416'],
    isHighYield: true
  },
  {
    id: 'SOL-0416',
    name: 'Fractional Volume Strain Under Uniaxial Loading',
    module: 'Elastic Moduli',
    moduleId: 4,
    category: 'Governing Equations',
    type: 'equation',
    latex: '\\frac{\\Delta V}{V_0} = \\varepsilon_\\parallel + 2\\varepsilon_\\perp = \\varepsilon_\\parallel (1 - 2\\nu)',
    description: 'Computes the net volume change of a rod stretched longitudinally while undergoing lateral Poisson contraction.',
    variables: [
      { symbol: '\\Delta V / V_0', meaning: 'Net fractional volume change', unit: 'Dimensionless' },
      { symbol: '\\varepsilon_\\parallel', meaning: 'Longitudinal strain', unit: 'Dimensionless' },
      { symbol: '\\nu', meaning: 'Poisson’s ratio', unit: 'Dimensionless' }
    ],
    validity: [
      'Small strains in isotropic material under uniaxial tension.',
      'V = L A = L \\cdot \\frac{\\pi d^2}{4} \\implies \\frac{\\Delta V}{V_0} = \\frac{\\Delta L}{L_0} + 2\\frac{\\Delta d}{d_0}.'
    ],
    whenToUse: 'Determine if volume increases, decreases, or stays constant during wire stretching.',
    examInsight: 'If \\nu < 0.5, volume INCREASES during tensile stretching (\\Delta V > 0). If \\nu = 0.5, \\Delta V = 0 (perfectly constant volume, incompressible material like rubber).',
    relatedIds: ['SOL-0409', 'SOL-0415'],
    dimensions: '[M^0 L^0 T^0]',
    isHighYield: true
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 05: APPLICATIONS OF ELASTIC BEHAVIOUR (18 Cards)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'SOL-0501',
    name: 'Wire Elongation for Circular Cross-Section (Radius)',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Wire Mechanics',
    type: 'core',
    latex: '\\Delta L = \\frac{F L_0}{\\pi r^2 Y}',
    description: 'Elongation of a circular cylindrical wire of radius r under axial tensile force F.',
    variables: [
      { symbol: '\\Delta L', meaning: 'Elongation', unit: 'm' },
      { symbol: 'F', meaning: 'Tension', unit: 'N' },
      { symbol: 'L_0', meaning: 'Original length', unit: 'm' },
      { symbol: 'r', meaning: 'Wire radius', unit: 'm' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' }
    ],
    validity: [
      'Uniform circular wire.',
      'Linear elastic regime.'
    ],
    whenToUse: 'Standard wire stretching calculation given wire radius r.',
    examInsight: 'Elongation scales with 1/r^2. Doubling wire radius reduces elongation to 25% (1/4th) of original value for the same load and length!',
    relatedIds: ['SOL-0206', 'SOL-0502', 'SOL-0504'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'SOL-0502',
    name: 'Wire Elongation for Circular Cross-Section (Diameter)',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Wire Mechanics',
    type: 'core',
    latex: '\\Delta L = \\frac{4 F L_0}{\\pi d^2 Y}',
    description: 'Elongation of a circular wire expressed in terms of measured wire diameter d.',
    variables: [
      { symbol: '\\Delta L', meaning: 'Elongation', unit: 'm' },
      { symbol: 'F', meaning: 'Tensile force', unit: 'N' },
      { symbol: 'L_0', meaning: 'Length', unit: 'm' },
      { symbol: 'd', meaning: 'Wire diameter', unit: 'm' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' }
    ],
    validity: [
      'A = \\pi d^2 / 4 substituted into \\Delta L = F L_0 / (A Y).'
    ],
    whenToUse: 'Practical laboratory experiments (Searle’s apparatus) where screw gauge measures diameter d.',
    examInsight: 'Do not forget the factor of 4 in the numerator when using diameter d instead of radius r!',
    relatedIds: ['SOL-0501', 'SOL-0505'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'SOL-0503',
    name: 'Elongation of a Wire Under Its Own Weight',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Wire Mechanics',
    type: 'core',
    latex: '\\Delta L_{\\text{self}} = \\frac{M g L_0}{2 A Y} = \\frac{\\rho g L_0^2}{2 Y}',
    description: 'Elongation of a heavy vertical wire hanging under gravity under its own mass M.',
    variables: [
      { symbol: '\\Delta L_{\\text{self}}', meaning: 'Self-weight elongation', unit: 'm' },
      { symbol: 'M', meaning: 'Total mass of wire (\\rho A L_0)', unit: 'kg' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' },
      { symbol: 'L_0', meaning: 'Total length', unit: 'm' },
      { symbol: '\\rho', meaning: 'Mass density of wire', unit: 'kg/m³' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' }
    ],
    validity: [
      'Uniform density and cross-section hanging vertically from a rigid ceiling.',
      'Tension varies linearly from zero at bottom to Mg at top.'
    ],
    whenToUse: 'Calculate stretching of long mining hoist cables or hanging ropes.',
    examInsight: 'Self-weight elongation is EXACTLY HALF the elongation produced if the entire weight Mg were attached at the bottom tip (\\Delta L_{\\text{self}} = \\frac{1}{2}\\Delta L_{\\text{tip}})! Also, \\Delta L_{\\text{self}} \\propto L_0^2, independent of area A.',
    relatedIds: ['SOL-0206', 'SOL-0501'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'SOL-0504',
    name: 'Comparison of Two Wires (Equal Force & Material, Different Radii)',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Scaling & Ratios',
    type: 'equation',
    latex: '\\frac{\\Delta L_1}{\\Delta L_2} = \\left(\\frac{L_1}{L_2}\\right) \\left(\\frac{r_2}{r_1}\\right)^2',
    description: 'Ratio of elongations for two wires of the same material subjected to identical pulling forces.',
    variables: [
      { symbol: '\\Delta L_1 / \\Delta L_2', meaning: 'Elongation ratio', unit: 'Dimensionless' },
      { symbol: 'L_1 / L_2', meaning: 'Length ratio', unit: 'Dimensionless' },
      { symbol: 'r_2 / r_1', meaning: 'Inverse radius ratio', unit: 'Dimensionless' }
    ],
    validity: [
      'Same material (Y_1 = Y_2) and same load (F_1 = F_2).'
    ],
    whenToUse: 'Frequent high-yield numerical problems in IISER IAT comparing wire pairs.',
    examInsight: 'If wire 1 has length L and radius r, and wire 2 has length 2L and radius 2r, then \\Delta L_1 / \\Delta L_2 = (1/2) \\times (2/1)^2 = 2. Wire 1 stretches TWICE as much!',
    relatedIds: ['SOL-0501', 'SOL-0505'],
    isHighYield: true
  },
  {
    id: 'SOL-0505',
    name: 'Diameter Scaling Ratio (Equal Force, Length & Material)',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Scaling & Ratios',
    type: 'equation',
    latex: '\\frac{\\Delta L_1}{\\Delta L_2} = \\left(\\frac{d_2}{d_1}\\right)^2',
    description: 'Inverse square relationship between wire elongation and wire diameter.',
    variables: [
      { symbol: '\\Delta L_1 / \\Delta L_2', meaning: 'Elongation ratio', unit: 'Dimensionless' },
      { symbol: 'd_2 / d_1', meaning: 'Inverse diameter ratio', unit: 'Dimensionless' }
    ],
    validity: [
      'Equal force F, initial length L_0, and material modulus Y.'
    ],
    whenToUse: 'Quick mental ratio calculations when wire diameter is doubled or halved.',
    examInsight: 'Doubling diameter (d_2 = 2d_1) cuts extension by a factor of 4 (\\Delta L_2 = \\Delta L_1 / 4).',
    relatedIds: ['SOL-0502', 'SOL-0504']
  },
  {
    id: 'SOL-0506',
    name: 'Elongation of a Tapered Conical / Frustum Wire',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Wire Mechanics',
    type: 'equation',
    latex: '\\Delta L = \\frac{F L_0}{\\pi r_1 r_2 Y}',
    description: 'Total elongation of a circular rod whose radius varies linearly from r_1 at one end to r_2 at the other under axial tension F.',
    variables: [
      { symbol: '\\Delta L', meaning: 'Elongation of tapered rod', unit: 'm' },
      { symbol: 'F', meaning: 'Axial force', unit: 'N' },
      { symbol: 'L_0', meaning: 'Length of tapered rod', unit: 'm' },
      { symbol: 'r_1, r_2', meaning: 'End radii', unit: 'm' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' }
    ],
    validity: [
      'Linear taper: r(x) = r_1 + (r_2 - r_1) x / L_0.',
      'Integration: \\Delta L = \\int_0^{L_0} \\frac{F dx}{\\pi [r(x)]^2 Y}.'
    ],
    whenToUse: 'Advanced calculus-based IISER IAT mechanics problems on non-uniform cross-sections.',
    examInsight: 'Notice the denominator contains the geometric mean area product \\pi r_1 r_2! If r_1 = r_2 = r, it reduces immediately to standard formula \\frac{F L_0}{\\pi r^2 Y}.',
    relatedIds: ['SOL-0501', 'SOL-0206']
  },
  {
    id: 'SOL-0507',
    name: 'Composite Wires in Series',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Composite Wires',
    type: 'core',
    latex: '\\Delta L_{\\text{total}} = \\Delta L_1 + \\Delta L_2 = \\frac{F L_1}{A_1 Y_1} + \\frac{F L_2}{A_2 Y_2}, \\quad \\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}',
    description: 'When two wire segments are connected end-to-end, both carry the same axial force F; total elongation is the sum of individual extensions.',
    variables: [
      { symbol: '\\Delta L_{\\text{total}}', meaning: 'Total elongation', unit: 'm' },
      { symbol: 'F', meaning: 'Common axial tension in each wire', unit: 'N' },
      { symbol: 'k_{\\text{eq}}', meaning: 'Equivalent series stiffness k_1 k_2 / (k_1 + k_2)', unit: 'N/m' }
    ],
    validity: [
      'No intermediate external loads applied at the joint.',
      'Static equilibrium along a single loading line.'
    ],
    whenToUse: 'Analyze steel-brass composite cables or suspended dual-material wires.',
    examInsight: 'In series, FORCE is constant (F_1 = F_2 = F), and EXTENSIONS add (\\Delta L_{\\text{total}} = \\Delta L_1 + \\Delta L_2). This is analogous to resistors in series or capacitors in series.',
    relatedIds: ['SOL-0204', 'SOL-0508'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'SOL-0508',
    name: 'Composite Wires in Parallel',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Composite Wires',
    type: 'core',
    latex: 'k_{\\text{eq}} = k_1 + k_2 = \\frac{Y_1 A_1}{L_1} + \\frac{Y_2 A_2}{L_2}, \\quad F_{\\text{total}} = F_1 + F_2',
    description: 'When two wires side-by-side are clamped to a rigid bar that descends horizontally, both undergo identical extension \\Delta L.',
    variables: [
      { symbol: 'k_{\\text{eq}}', meaning: 'Equivalent parallel stiffness', unit: 'N/m' },
      { symbol: 'F_{\\text{total}}', meaning: 'Total load supported', unit: 'N' },
      { symbol: 'F_1, F_2', meaning: 'Force carried by wire 1 and wire 2', unit: 'N' }
    ],
    validity: [
      'Rigid horizontal crossbar remains horizontal (equal extension \\Delta L_1 = \\Delta L_2 = \\Delta L).'
    ],
    whenToUse: 'Find load sharing between steel and copper wires supporting a common heavy beam.',
    examInsight: 'In parallel, EXTENSION is constant (\\Delta L_1 = \\Delta L_2), and FORCES share proportionally to stiffness: F_1 / F_2 = k_1 / k_2. The stiffer wire carries more load!',
    relatedIds: ['SOL-0204', 'SOL-0507', 'SOL-0509'],
    dimensions: '[M T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0509',
    name: 'Load Sharing in Parallel Wires',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Composite Wires',
    type: 'equation',
    latex: '\\frac{F_1}{F_2} = \\frac{k_1}{k_2} = \\frac{Y_1 A_1 / L_1}{Y_2 A_2 / L_2}',
    description: 'The partition of an applied total load between two parallel elastic members undergoing equal elongation.',
    variables: [
      { symbol: 'F_1 / F_2', meaning: 'Ratio of loads carried', unit: 'Dimensionless' },
      { symbol: 'k_1 / k_2', meaning: 'Stiffness ratio', unit: 'Dimensionless' }
    ],
    validity: [
      'Common elongation without tilting.'
    ],
    whenToUse: 'Solve questions asking "what fraction of the load is carried by the steel wire vs the brass wire?".',
    examInsight: 'If lengths are equal, F_1 / F_2 = (Y_1 A_1) / (Y_2 A_2). Stiffer wire takes the lion’s share of the load.',
    relatedIds: ['SOL-0508', 'SOL-0204']
  },
  {
    id: 'SOL-0510',
    name: 'Stored Elastic Potential Energy in a Stretched Wire',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Elastic Energy',
    type: 'core',
    latex: 'U = \\frac{1}{2} F \\Delta L = \\frac{1}{2} k (\\Delta L)^2 = \\frac{Y A (\\Delta L)^2}{2 L_0} = \\frac{F^2 L_0}{2 A Y}',
    description: 'Total mechanical energy stored in a linear elastic wire when deformed by tensile force F to extension \\Delta L.',
    variables: [
      { symbol: 'U', meaning: 'Stored elastic strain energy', unit: 'J' },
      { symbol: 'F', meaning: 'Final deforming force', unit: 'N' },
      { symbol: '\\Delta L', meaning: 'Total elongation', unit: 'm' },
      { symbol: 'k', meaning: 'Axial stiffness (Y A / L_0)', unit: 'N/m' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' },
      { symbol: 'A', meaning: 'Area', unit: 'm²' },
      { symbol: 'L_0', meaning: 'Length', unit: 'm' }
    ],
    validity: [
      'Deforming force increases gradually from 0 to F (quasi-static loading).',
      'Material remains within its linear proportional region.'
    ],
    whenToUse: 'Calculate energy stored in springs, catapults, bowstrings, and stretched cables.',
    examInsight: 'Notice the factor of 1/2! Because force builds linearly from 0 to F (average force is F/2), work done is U = \\frac{1}{2}F\\Delta L, NOT F\\Delta L!',
    relatedIds: ['SOL-0206', 'SOL-0511', 'SOL-0512'],
    dimensions: '[M L^2 T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0511',
    name: 'Elastic Strain Energy Density (Energy per Unit Volume)',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Elastic Energy',
    type: 'core',
    latex: 'u = \\frac{U}{V_0} = \\frac{1}{2} \\sigma \\varepsilon = \\frac{\\sigma^2}{2Y} = \\frac{1}{2} Y \\varepsilon^2',
    description: 'Stored elastic potential energy per unit volume of a uniformly deformed linear elastic material.',
    variables: [
      { symbol: 'u', meaning: 'Elastic energy density', unit: 'J/m³ (Pa)' },
      { symbol: '\\sigma', meaning: 'Normal stress', unit: 'Pa' },
      { symbol: '\\varepsilon', meaning: 'Longitudinal strain', unit: 'Dimensionless' },
      { symbol: 'Y', meaning: 'Young’s modulus', unit: 'Pa' },
      { symbol: 'V_0', meaning: 'Volume of wire (A L_0)', unit: 'm³' }
    ],
    validity: [
      'Uniform stress and strain state throughout volume V_0.',
      'Linear elastic regime.'
    ],
    whenToUse: 'Relate stress or strain directly to volumetric energy storage in stretched wires.',
    examInsight: 'Energy density u has SI units of J/m³, which is dimensionally IDENTICAL to stress in Pascal (N/m²)! Both have dimension [M L^{-1} T^{-2}].',
    relatedIds: ['SOL-0510', 'SOL-0312'],
    dimensions: '[M L^{-1} T^{-2}]',
    isHighYield: true
  },
  {
    id: 'SOL-0512',
    name: 'Work-Heat Dissipation in Hanging Mass (The 50% Paradox)',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Elastic Energy',
    type: 'theorem',
    latex: 'W_{\\text{gravity}} = M g \\Delta L, \\quad U_{\\text{elastic}} = \\frac{1}{2} M g \\Delta L \\implies \\Delta Q = \\frac{1}{2} M g \\Delta L',
    description: 'When a mass M is suddenly attached and allowed to settle to its new equilibrium, exactly half of the potential energy lost by gravity is stored as elastic energy; the other half is converted to thermal energy (heat).',
    variables: [
      { symbol: 'W_{\\text{gravity}}', meaning: 'Work done by constant gravity', unit: 'J' },
      { symbol: 'U_{\\text{elastic}}', meaning: 'Stored elastic energy', unit: 'J' },
      { symbol: '\\Delta Q', meaning: 'Energy dissipated as heat through damping', unit: 'J' }
    ],
    validity: [
      'Mass settles to static equilibrium via internal or external damping.'
    ],
    whenToUse: 'Classic conceptual IISER IAT trap regarding energy conservation in hanging mass problems.',
    examInsight: 'Where did the other half go? Gravitational loss is Mg\\Delta L, but elastic storage is only \\frac{1}{2}Mg\\Delta L. The missing 50% was dissipated as heat as vibrations damped out!',
    relatedIds: ['SOL-0510', 'SOL-0511'],
    isHighYield: true
  },
  {
    id: 'SOL-0513',
    name: 'Shear Strain Energy Density',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Elastic Energy',
    type: 'equation',
    latex: 'u_{\\text{shear}} = \\frac{1}{2} \\tau \\gamma = \\frac{\\tau^2}{2G} = \\frac{1}{2} G \\gamma^2',
    description: 'Stored elastic strain energy per unit volume in a pure shear deformation mode.',
    variables: [
      { symbol: 'u_{\\text{shear}}', meaning: 'Shear energy density', unit: 'J/m³' },
      { symbol: '\\tau', meaning: 'Shear stress', unit: 'Pa' },
      { symbol: '\\gamma', meaning: 'Shear strain', unit: 'rad' },
      { symbol: 'G', meaning: 'Shear modulus', unit: 'Pa' }
    ],
    validity: [
      'Pure shear state within linear proportional limit.'
    ],
    whenToUse: 'Calculate energy stored in twisted drive shafts and helical coil springs.',
    examInsight: 'A helical spring stores energy primarily through TORSION (shear), not bending!',
    relatedIds: ['SOL-0404', 'SOL-0511'],
    dimensions: '[M L^{-1} T^{-2}]'
  },
  {
    id: 'SOL-0514',
    name: 'Bulk / Volumetric Strain Energy Density',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Elastic Energy',
    type: 'equation',
    latex: 'u_{\\text{bulk}} = \\frac{1}{2} \\Delta P \\left|\\frac{\\Delta V}{V_0}\\right| = \\frac{(\\Delta P)^2}{2B} = \\frac{1}{2} B \\left(\\frac{\\Delta V}{V_0}\\right)^2',
    description: 'Incremental elastic strain energy density stored in a volume under hydrostatic pressure increase \\Delta P.',
    variables: [
      { symbol: 'u_{\\text{bulk}}', meaning: 'Volumetric strain energy density', unit: 'J/m³' },
      { symbol: '\\Delta P', meaning: 'Hydrostatic pressure change', unit: 'Pa' },
      { symbol: 'B', meaning: 'Bulk modulus', unit: 'Pa' }
    ],
    validity: [
      'Uniform isotropic compression under constant B.'
    ],
    whenToUse: 'Calculate energy stored in compressed hydraulic fluid reservoirs.',
    examInsight: 'Notice the symmetry: all three energy densities have the form \\frac{1}{2}(\\text{stress})(\\text{strain}) = \\frac{(\\text{stress})^2}{2(\\text{modulus})}!',
    relatedIds: ['SOL-0406', 'SOL-0511'],
    dimensions: '[M L^{-1} T^{-2}]'
  },
  {
    id: 'SOL-0515',
    name: 'Safe Working Load & Factor of Safety',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Engineering Applications',
    type: 'equation',
    latex: '\\sigma_{\\text{allow}} = \\frac{\\sigma_y}{n} \\implies F_{\\text{allow}} = \\sigma_{\\text{allow}} A = \\frac{\\sigma_y A}{n}',
    description: 'Allowable load on a structural cable or column designed with an engineering factor of safety n (typically 2 to 10).',
    variables: [
      { symbol: '\\sigma_{\\text{allow}}', meaning: 'Allowable working stress', unit: 'Pa' },
      { symbol: '\\sigma_y', meaning: 'Yield strength of material', unit: 'Pa' },
      { symbol: 'n', meaning: 'Factor of safety (n > 1)', unit: 'Dimensionless' },
      { symbol: 'F_{\\text{allow}}', meaning: 'Safe working load', unit: 'N' }
    ],
    validity: [
      'Material behaves predictably within safe elastic limits.'
    ],
    whenToUse: 'Design crane cables, passenger elevators, and suspension bridge hangers.',
    examInsight: 'Elevator cables typically use a factor of safety n = 10 to account for dynamic acceleration and wear.',
    relatedIds: ['SOL-0101', 'SOL-0303']
  },
  {
    id: 'SOL-0516',
    name: 'Crane Cable Minimum Diameter Calculation',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Engineering Applications',
    type: 'equation',
    latex: 'd_{\\min} = \\sqrt{\\frac{4 F_{\\max}}{\\pi \\sigma_{\\text{allow}}}} = \\sqrt{\\frac{4 M (g + a)}{\\pi \\sigma_{\\text{allow}}}}',
    description: 'Minimum required wire diameter for a crane or elevator lifting mass M with upward acceleration a without exceeding allowable stress.',
    variables: [
      { symbol: 'd_{\\min}', meaning: 'Minimum cable diameter', unit: 'm' },
      { symbol: 'M', meaning: 'Lifted mass', unit: 'kg' },
      { symbol: 'a', meaning: 'Upward acceleration', unit: 'm/s²' },
      { symbol: '\\sigma_{\\text{allow}}', meaning: 'Maximum permissible working stress', unit: 'Pa' }
    ],
    validity: [
      'Upward accelerating load: Tension T = M(g + a).'
    ],
    whenToUse: 'Solve standard NCERT / IISER IAT crane cable dimension problems.',
    examInsight: 'When a crane accelerates upward, tension increases to M(g + a). If it accelerates downward, tension decreases to M(g - a). Always check the acceleration direction!',
    relatedIds: ['SOL-0502', 'SOL-0515'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'SOL-0517',
    name: 'Bending of a Beam & Sag (Deflection)',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Engineering Applications',
    type: 'core',
    latex: '\\delta = \\frac{W L^3}{4 Y b d^3}',
    description: 'Central depression (sag) \\delta of a beam of length L, breadth b, and vertical depth d supported at both ends under central load W.',
    variables: [
      { symbol: '\\delta', meaning: 'Central deflection / sag', unit: 'm' },
      { symbol: 'W', meaning: 'Central concentrated load (Mg)', unit: 'N' },
      { symbol: 'L', meaning: 'Span length between supports', unit: 'm' },
      { symbol: 'Y', meaning: 'Young’s modulus of beam material', unit: 'Pa' },
      { symbol: 'b', meaning: 'Horizontal breadth of beam', unit: 'm' },
      { symbol: 'd', meaning: 'Vertical depth / thickness of beam', unit: 'm' }
    ],
    validity: [
      'Rectangular cross-section beam supported on knife edges at ends.',
      'Small deflections within linear elastic range.'
    ],
    whenToUse: 'Explain structural design of bridges, roof joists, and I-shaped girders.',
    examInsight: 'Notice that sag \\delta \\propto 1/d^3, but only \\delta \\propto 1/b! Doubling the vertical depth d reduces sag to 1/8th! This is why girders are made deep (large d) with an I-section to prevent buckling.',
    relatedIds: ['SOL-0401', 'SOL-0515'],
    dimensions: '[L]',
    isHighYield: true
  },
  {
    id: 'SOL-0518',
    name: 'Theoretical Maximum Height of Mountains on Earth',
    module: 'Applications of Elastic Behaviour',
    moduleId: 5,
    category: 'Engineering Applications',
    type: 'core',
    latex: 'h_{\\max} \\approx \\frac{\\sigma_{\\text{shear, rock}}}{\\rho_{\\text{rock}} g} \\approx \\frac{3 \\times 10^8 \\text{ Pa}}{(3 \\times 10^3 \\text{ kg/m}^3)(10 \\text{ m/s}^2)} \\approx 10 \\text{ km}',
    description: 'The maximum mountain height is limited by the shear strength of base rocks supporting the colossal weight of the mountain above.',
    variables: [
      { symbol: 'h_{\\max}', meaning: 'Maximum mountain height', unit: 'm (~10 km)' },
      { symbol: '\\sigma_{\\text{shear, rock}}', meaning: 'Elastic shear limit of rocks (~3 × 10⁸ Pa)', unit: 'Pa' },
      { symbol: '\\rho_{\\text{rock}}', meaning: 'Density of typical rocks (~3 × 10³ kg/m³)', unit: 'kg/m³' },
      { symbol: 'g', meaning: 'Surface gravity', unit: 'm/s²' }
    ],
    validity: [
      'Hydrostatic plastic flow occurs when base pressure \\rho g h exceeds the shear yield limit of continental rock.'
    ],
    whenToUse: 'Classic famous NCERT / IISER IAT conceptual application of solid elasticity.',
    examInsight: 'This beautifully explains why Mt. Everest (~8,849 m) is close to the absolute physical limit (~10 km) on Earth! On Mars, where gravity g is 1/3 of Earth, mountains can reach ~30 km (Olympus Mons is ~22 km high).',
    relatedIds: ['SOL-0106', 'SOL-0404'],
    dimensions: '[L]',
    isHighYield: true
  }
];

export const STRESS_STRAIN_TABLE: StressStrainTableItem[] = [
  {
    type: 'Tensile Stress / Strain',
    stressSymbol: '\\sigma_t',
    stressFormula: 'F_t / A_0',
    strainSymbol: '\\varepsilon',
    strainFormula: '\\Delta L / L_0',
    siUnit: 'Pa (Stress), Dimensionless (Strain)',
    dimensionalFormula: '[M L^{-1} T^{-2}] / [M^0 L^0 T^0]',
    physicalEffect: 'Elongation along load axis, lateral contraction'
  },
  {
    type: 'Compressive Stress / Strain',
    stressSymbol: '\\sigma_c',
    stressFormula: 'F_c / A_0',
    strainSymbol: '\\varepsilon',
    strainFormula: '-\\Delta L / L_0',
    siUnit: 'Pa, Dimensionless',
    dimensionalFormula: '[M L^{-1} T^{-2}] / [M^0 L^0 T^0]',
    physicalEffect: 'Shortening along load axis, lateral bulging'
  },
  {
    type: 'Shear (Tangential) Stress / Strain',
    stressSymbol: '\\tau',
    stressFormula: 'F_t / A',
    strainSymbol: '\\gamma',
    strainFormula: '\\Delta x / h = \\tan\\theta \\approx \\theta',
    siUnit: 'Pa, rad (Dimensionless)',
    dimensionalFormula: '[M L^{-1} T^{-2}] / [M^0 L^0 T^0]',
    physicalEffect: 'Angular distortion, change of shape at constant volume'
  },
  {
    type: 'Volumetric / Hydrostatic Stress',
    stressSymbol: '\\sigma_h = -\\Delta P',
    stressFormula: '-\\Delta P',
    strainSymbol: '\\varepsilon_V',
    strainFormula: '\\Delta V / V_0',
    siUnit: 'Pa, Dimensionless',
    dimensionalFormula: '[M L^{-1} T^{-2}] / [M^0 L^0 T^0]',
    physicalEffect: 'Uniform volume contraction, shape preserved'
  },
  {
    type: 'Thermal Stress / Strain',
    stressSymbol: '\\sigma_{\\text{thermal}}',
    stressFormula: 'Y \\alpha_T \\Delta T',
    strainSymbol: '\\varepsilon_{\\text{prevented}}',
    strainFormula: '\\alpha_T \\Delta T',
    siUnit: 'Pa, Dimensionless',
    dimensionalFormula: '[M L^{-1} T^{-2}] / [M^0 L^0 T^0]',
    physicalEffect: 'Normal stress induced when thermal expansion is constrained'
  }
];

export const ELASTIC_MODULI_TABLE: ElasticModuliTableItem[] = [
  {
    modulus: 'Young’s Modulus',
    symbol: 'Y',
    definingFormula: '\\frac{\\text{Tensile/Compressive Stress}}{\\text{Longitudinal Strain}} = \\frac{F L_0}{A \\Delta L}',
    siUnit: 'Pa (N/m²)',
    dimensions: '[M L^{-1} T^{-2}]',
    applicableDeformation: 'Solids only (axial elongation/compression)',
    physicalSignificance: 'Resistance to linear stretching; higher Y means stiffer material'
  },
  {
    modulus: 'Shear Modulus (Rigidity)',
    symbol: 'G \\text{ or } \\eta',
    definingFormula: '\\frac{\\text{Shear Stress}}{\\text{Shear Strain}} = \\frac{F_t h}{A \\Delta x}',
    siUnit: 'Pa (N/m²)',
    dimensions: '[M L^{-1} T^{-2}]',
    applicableDeformation: 'Solids only (shape distortion, torsion)',
    physicalSignificance: 'Resistance to shearing distortion; zero for all fluids'
  },
  {
    modulus: 'Bulk Modulus',
    symbol: 'B \\text{ or } K',
    definingFormula: '- V_0 \\frac{dP}{dV} \\approx - \\frac{\\Delta P}{\\Delta V / V_0}',
    siUnit: 'Pa (N/m²)',
    dimensions: '[M L^{-1} T^{-2}]',
    applicableDeformation: 'All phases: solids, liquids, and gases',
    physicalSignificance: 'Resistance to uniform volume compression; infinite for incompressible solids'
  },
  {
    modulus: 'Compressibility',
    symbol: '\\kappa \\text{ or } \\beta',
    definingFormula: '\\frac{1}{B} = - \\frac{1}{V_0} \\frac{dV}{dP}',
    siUnit: 'Pa⁻¹ (m²/N)',
    dimensions: '[M^{-1} L T^2]',
    applicableDeformation: 'All phases: solids, liquids, and gases',
    physicalSignificance: 'Fractional volume shrinkage per unit pressure increase'
  },
  {
    modulus: 'Poisson’s Ratio',
    symbol: '\\nu \\text{ or } \\sigma_p',
    definingFormula: '- \\frac{\\text{Transverse Strain}}{\\text{Longitudinal Strain}} = - \\frac{\\Delta d / d_0}{\\Delta L / L_0}',
    siUnit: 'Dimensionless (Pure Ratio)',
    dimensions: '[M^0 L^0 T^0]',
    applicableDeformation: 'Isotropic solids under uniaxial stress',
    physicalSignificance: 'Ratio of lateral thinning to axial stretching; bounds -1 to +0.5'
  }
];

export const STRESS_STRAIN_CURVE_TABLE: StressStrainCurveItem[] = [
  {
    pointOrRegion: 'Proportional Limit',
    symbol: 'Point A (\\sigma_P)',
    stressStrainCondition: '\\sigma = Y \\varepsilon \\text{ strictly holds}',
    physicalBehavior: 'Linear elastic deformation; atomic bonds stretch like ideal springs',
    recoverability: '100% Recoverable',
    iiserKeyTakeaway: 'End of Hooke’s law validity'
  },
  {
    pointOrRegion: 'Elastic Limit / Yield Point',
    symbol: 'Point B (\\sigma_y)',
    stressStrainCondition: '\\sigma \\text{ vs } \\varepsilon \\text{ non-linear}',
    physicalBehavior: 'Maximum stress without initiating irreversible dislocation movement',
    recoverability: '100% Recoverable (non-linear path)',
    iiserKeyTakeaway: 'Threshold of plastic deformation'
  },
  {
    pointOrRegion: 'Plastic Flow Region',
    symbol: 'Region B to D',
    stressStrainCondition: 'Large strain with modest stress increase',
    physicalBehavior: 'Permanent dislocation glide and strain hardening occur',
    recoverability: 'Permanent set remains upon unloading (slope = Y)',
    iiserKeyTakeaway: 'Energy dissipated as heat'
  },
  {
    pointOrRegion: 'Ultimate Tensile Strength (UTS)',
    symbol: 'Point D (\\sigma_{\\text{UTS}})',
    stressStrainCondition: 'Maximum engineering stress F_{\\max} / A_0',
    physicalBehavior: 'Peak load capacity; localized necking begins immediately beyond D',
    recoverability: 'Irreversible plastic state',
    iiserKeyTakeaway: 'Defines material tensile strength'
  },
  {
    pointOrRegion: 'Fracture / Rupture Point',
    symbol: 'Point E (\\sigma_f)',
    stressStrainCondition: 'Final separation into fragments',
    physicalBehavior: 'Crack propagation completes catastrophic failure',
    recoverability: 'Complete structural failure',
    iiserKeyTakeaway: 'Far from D in ductile, close to D in brittle'
  },
  {
    pointOrRegion: 'Modulus of Resilience',
    symbol: 'u_{\\text{res}}',
    stressStrainCondition: 'Area under OA = \\frac{1}{2}\\sigma_e \\varepsilon_e = \\frac{\\sigma_e^2}{2Y}',
    physicalBehavior: 'Elastic energy storage without permanent set',
    recoverability: '100% Recoverable strain energy',
    iiserKeyTakeaway: 'High for spring steel (high \\sigma_e, low Y)'
  },
  {
    pointOrRegion: 'Modulus of Toughness',
    symbol: 'u_{\\text{tough}}',
    stressStrainCondition: 'Total area under entire curve up to fracture',
    physicalBehavior: 'Total energy absorbed before fracturing',
    recoverability: 'Total mechanical work expended',
    iiserKeyTakeaway: 'High in ductile metals, low in brittle glass'
  }
];

export const APPLICATION_TABLE: ApplicationTableItem[] = [
  {
    application: 'Wire Extension Under Axial Load',
    governingFormula: '\\Delta L = \\frac{F L_0}{A Y} = \\frac{4 F L_0}{\\pi d^2 Y}',
    primaryVariables: 'Load F, Length L_0, Diameter d, Modulus Y',
    scalingRelationship: '\\Delta L \\propto F, \\; L_0, \\; d^{-2}, \\; Y^{-1}',
    engineeringSignificance: 'Foundational sizing equation for cables and suspension wires'
  },
  {
    application: 'Elongation Under Own Weight',
    governingFormula: '\\Delta L_{\\text{self}} = \\frac{M g L_0}{2 A Y} = \\frac{\\rho g L_0^2}{2 Y}',
    primaryVariables: 'Density \\rho, Length L_0, Modulus Y',
    scalingRelationship: '\\Delta L_{\\text{self}} \\propto L_0^2 \\text{ (independent of area A)}',
    engineeringSignificance: 'Limits the maximum suspension length of deep mining cables'
  },
  {
    application: 'Composite Wires in Series',
    governingFormula: '\\Delta L_{\\text{total}} = F \\left(\\frac{L_1}{A_1 Y_1} + \\frac{L_2}{A_2 Y_2}\\right)',
    primaryVariables: 'Common tension F, individual lengths and areas',
    scalingRelationship: '1/k_{\\text{eq}} = 1/k_1 + 1/k_2',
    engineeringSignificance: 'Used when different materials are spliced together'
  },
  {
    application: 'Composite Wires in Parallel',
    governingFormula: 'k_{\\text{eq}} = k_1 + k_2, \\quad \\frac{F_1}{F_2} = \\frac{Y_1 A_1 / L_1}{Y_2 A_2 / L_2}',
    primaryVariables: 'Common elongation \\Delta L, load sharing by stiffness',
    scalingRelationship: 'Stiffer wire carries proportionally greater force',
    engineeringSignificance: 'Reinforced concrete (steel rebar + concrete in parallel)'
  },
  {
    application: 'Bending of a Beam (Sag / Deflection)',
    governingFormula: '\\delta = \\frac{W L^3}{4 Y b d^3}',
    primaryVariables: 'Central load W, Span L, Breadth b, Depth d',
    scalingRelationship: '\\delta \\propto d^{-3} \\text{ (cubic depth dependence)}',
    engineeringSignificance: 'Explains I-shaped girders in bridges and structural roofs'
  },
  {
    application: 'Maximum Mountain Height',
    governingFormula: 'h_{\\max} \\approx \\frac{\\sigma_{\\text{shear}}}{\\rho g} \\approx 10 \\text{ km}',
    primaryVariables: 'Shear strength \\sigma_s, Rock density \\rho, Gravity g',
    scalingRelationship: 'h_{\\max} \\propto 1/g \\text{ (higher mountains on Mars)}',
    engineeringSignificance: 'Geological limit to planetary mountain elevations'
  }
];

export const EXAM_INSIGHTS = [
  {
    id: 'trap-1',
    title: 'Stress is NOT the Same as Force',
    tag: 'Fundamental Definition',
    content: 'Applied force is an external vector load (N), whereas stress is the internal restoring intensity per unit cross-sectional area (N/m² or Pa). Two wires pulled with identical 100 N forces experience completely different stresses if their diameters differ.'
  },
  {
    id: 'trap-2',
    title: 'Strain is Strictly Dimensionless',
    tag: 'Dimensions & Units',
    content: 'Strain is a pure ratio of two lengths (\\Delta L / L_0) or volumes (\\Delta V / V_0). It has dimension [M^0 L^0 T^0] and no physical unit. Never assign Pascals to strain. If strain is 0.1%, use \\varepsilon = 0.001 in calculations!'
  },
  {
    id: 'trap-3',
    title: 'Elastic Modulus is a Material Constant, NOT a Geometric Property',
    tag: 'Constitutive Property',
    content: 'Young’s modulus Y depends solely on the material composition and temperature. Doubling the length or radius of a steel wire changes its stiffness k = YA/L, but its Young’s modulus Y remains absolutely unchanged.'
  },
  {
    id: 'trap-4',
    title: 'Hooke’s Law Ends at the Proportional Limit, NOT the Elastic Limit',
    tag: 'Curve Distinction',
    content: 'Hooke’s law (\\sigma \\propto \\varepsilon) is strictly valid ONLY up to the proportional limit (Point A). Between Point A and the elastic limit (Point B), the material is still elastic (it recovers completely upon unloading), but the relationship is non-linear.'
  },
  {
    id: 'trap-5',
    title: 'Steel is More Elastic than Rubber',
    tag: 'High-Yield Conceptual',
    content: 'In colloquial language, "elastic" means stretchy. In scientific physics, elasticity is the resistance to deformation and restoring ability. Because steel requires a much greater stress to produce the same strain, Young’s modulus of steel is ~200 GPa vs rubber ~0.001 GPa. Therefore, steel is far more elastic!'
  },
  {
    id: 'trap-6',
    title: 'Work Done by Hanging Mass vs Stored Elastic Energy (The 50% Rule)',
    tag: 'Energy Conservation',
    content: 'When a mass M is attached to a vertical wire, gravity does work W = Mg\\Delta L. However, the stored elastic strain energy is only U = \\frac{1}{2}Mg\\Delta L! The remaining 50% of the energy is dissipated as heat through internal damping as oscillations settle.'
  },
  {
    id: 'trap-7',
    title: 'Cutting a Wire in Half Doubles its Stiffness k, but Y is Unchanged',
    tag: 'Spring Constant',
    content: 'Axial stiffness is k = YA/L. When a wire is cut into two equal halves, length becomes L/2, so stiffness of each half becomes 2k. However, Young’s modulus Y is an intrinsic material property and remains constant.'
  },
  {
    id: 'trap-8',
    title: 'Self-Weight Elongation is Exactly Half the Tip-Load Elongation',
    tag: 'Calculus / Integration',
    content: 'A heavy wire hanging under its own weight elongates by \\Delta L_{\\text{self}} = \\frac{MgL}{2AY} = \\frac{\\rho g L^2}{2Y}. Because tension varies linearly from 0 at the bottom to Mg at the top, the average tension is Mg/2, equivalent to entire weight acting at the center of mass L/2.'
  },
  {
    id: 'trap-9',
    title: 'Diameter Halving Quadruples Wire Elongation',
    tag: 'Inverse Square Law',
    content: 'Because cross-sectional area is A = \\pi d^2 / 4, elongation \\Delta L = \\frac{4FL}{\\pi d^2 Y} scales with 1/d^2. If wire diameter is reduced to half (d/2), elongation increases by a factor of 4 for the same tensile force.'
  },
  {
    id: 'trap-10',
    title: 'Theoretical vs Practical Bounds of Poisson’s Ratio',
    tag: 'Thermodynamic Bounds',
    content: 'Thermodynamic stability of isotropic continua requires -1 < \\nu < +0.5. Practical ordinary engineering solids have 0 \\le \\nu \\le 0.5. A value of \\nu = 0.5 represents a perfectly incompressible material (\\Delta V = 0). Materials with \\nu < 0 (auxetic foams) expand laterally when stretched.'
  },
  {
    id: 'trap-11',
    title: 'Why I-Shaped Girders are Used in Bridges and Roofs',
    tag: 'Structural Engineering',
    content: 'The central sag of a loaded rectangular beam is \\delta = \\frac{W L^3}{4 Y b d^3}. Because sag depends inversely on the CUBE of vertical depth d^3 (but only linearly on breadth b), making a girder tall and deep provides maximum stiffness against bending with minimal weight.'
  },
  {
    id: 'trap-12',
    title: 'Liquids and Gases Have Zero Young’s and Shear Moduli',
    tag: 'Phase Behavior',
    content: 'Fluids cannot sustain static normal tensile stress or shear stress without flowing continuously. Hence, for all ideal liquids and gases, Young’s modulus Y = 0 and shear modulus G = 0. Bulk modulus B is the ONLY modulus defined for all states of matter.'
  }
];

export interface TestCase {
  id: string;
  name: string;
  category: string;
  inputs: Record<string, string>;
  expectedFormula: string;
  expectedResult: string;
  scientificCheck: string;
}

export const VERIFIED_TEST_CASES: TestCase[] = [
  {
    id: 'test-a',
    name: 'Test A — Tensile Stress',
    category: 'Stress and Strain',
    inputs: { 'Force F': '200 N', 'Area A': '2.0 × 10⁻⁴ m²' },
    expectedFormula: 'σ = F / A',
    expectedResult: '1.000 × 10⁶ Pa (1.00 MPa)',
    scientificCheck: 'Exact definition of normal tensile stress'
  },
  {
    id: 'test-b',
    name: 'Test B — Longitudinal Strain',
    category: 'Stress and Strain',
    inputs: { 'Original length L0': '2.0 m', 'Elongation ΔL': '1.0 mm (0.001 m)' },
    expectedFormula: 'ε = ΔL / L0',
    expectedResult: '5.000 × 10⁻⁴ (0.05% strain)',
    scientificCheck: 'Dimensionless axial strain ratio'
  },
  {
    id: 'test-c',
    name: 'Test C — Young’s Modulus from Tests A & B',
    category: 'Elastic Moduli',
    inputs: { 'Stress σ': '1.0 × 10⁶ Pa', 'Strain ε': '5.0 × 10⁻⁴' },
    expectedFormula: 'Y = σ / ε',
    expectedResult: '2.000 × 10⁹ Pa (2.00 GPa)',
    scientificCheck: 'Linear proportional constitutive ratio'
  },
  {
    id: 'test-d',
    name: 'Test D — Wire Extension',
    category: 'Applications',
    inputs: { 'Force F': '100 N', 'Length L0': '2.0 m', 'Area A': '1.0 × 10⁻⁶ m²', 'Modulus Y': '2.0 × 10¹¹ Pa' },
    expectedFormula: 'ΔL = F L0 / (A Y)',
    expectedResult: '0.00100 m (1.00 mm)',
    scientificCheck: 'Standard steel wire tensile elongation'
  },
  {
    id: 'test-e',
    name: 'Test E — Axial Stiffness (Test D Model)',
    category: "Hooke's Law",
    inputs: { 'Force F': '100 N', 'Extension ΔL': '0.001 m' },
    expectedFormula: 'k = F / ΔL = Y A / L0',
    expectedResult: '100,000 N/m (1.00 × 10⁵ N/m)',
    scientificCheck: 'Equivalent linear spring stiffness of wire'
  },
  {
    id: 'test-f',
    name: 'Test F — Shear Modulus',
    category: 'Elastic Moduli',
    inputs: { 'Tangential Force Ft': '100 N', 'Face Area A': '0.02 m²', 'Height h': '0.1 m', 'Displacement Δx': '0.001 m' },
    expectedFormula: 'G = (Ft / A) / (Δx / h)',
    expectedResult: '5.000 × 10⁵ Pa (τ = 5000 Pa, γ = 0.01)',
    scientificCheck: 'Tangential shear modulus calculation'
  },
  {
    id: 'test-g',
    name: 'Test G — Bulk Modulus & Fractional Volume Change',
    category: 'Elastic Moduli',
    inputs: { 'Bulk Modulus B': '2.0 × 10⁹ Pa', 'Pressure change ΔP': '1.0 × 10⁶ Pa' },
    expectedFormula: 'ΔV / V0 = - ΔP / B',
    expectedResult: '-5.000 × 10⁻⁴ (-0.05% volume change)',
    scientificCheck: 'Hydrostatic volumetric compression ratio'
  },
  {
    id: 'test-h',
    name: 'Test H — Poisson’s Ratio & Diameter Thinning',
    category: 'Elastic Moduli',
    inputs: { 'Poisson ratio ν': '0.30', 'Axial strain ε': '0.002', 'Initial diameter d0': '10.0 mm' },
    expectedFormula: 'ε_perp = - ν ε, Δd = - ν d0 ε',
    expectedResult: 'ε_perp = -0.0006, Δd = -0.0060 mm',
    scientificCheck: 'Lateral contraction under tensile axial load'
  },
  {
    id: 'test-i',
    name: 'Test I — Elastic Modulus Inter-Relationships',
    category: 'Inter-Moduli Relations',
    inputs: { 'Young’s modulus Y': '200 GPa', 'Poisson’s ratio ν': '0.25' },
    expectedFormula: 'G = Y / [2(1+ν)], B = Y / [3(1-2ν)]',
    expectedResult: 'G = 80.0 GPa, B = 133.333 GPa, Check Y = 9BG/(3B+G) = 200 GPa',
    scientificCheck: 'Exact isotropic continuum identity verified'
  },
  {
    id: 'test-j',
    name: 'Test J — Stored Elastic Potential Energy',
    category: 'Elastic Energy',
    inputs: { 'Force F': '100 N', 'Extension ΔL': '0.001 m' },
    expectedFormula: 'U = 0.5 * F * ΔL',
    expectedResult: '0.0500 J (50.0 mJ)',
    scientificCheck: 'Quasi-static triangular area under F-ΔL curve'
  },
  {
    id: 'test-k',
    name: 'Test K — Elastic Strain Energy Density',
    category: 'Elastic Energy',
    inputs: { 'Young’s modulus Y': '2.0 × 10¹¹ Pa', 'Strain ε': '0.001' },
    expectedFormula: 'u = 0.5 * Y * ε²',
    expectedResult: '1.000 × 10⁵ J/m³ (100 kJ/m³)',
    scientificCheck: 'Stored elastic energy per unit volume'
  },
  {
    id: 'test-l',
    name: 'Test L — Composite Wires in Series',
    category: 'Composite Wires',
    inputs: { 'k1': '1000 N/m', 'k2': '2000 N/m', 'Tension F': '10 N' },
    expectedFormula: 'k_eq = k1*k2 / (k1+k2), ΔL = F / k_eq',
    expectedResult: 'k_eq = 666.667 N/m, ΔL_total = 0.0150 m (15.0 mm)',
    scientificCheck: 'Series compliance addition: ΔL1 = 10mm, ΔL2 = 5mm'
  },
  {
    id: 'test-m',
    name: 'Test M — Composite Wires in Parallel',
    category: 'Composite Wires',
    inputs: { 'k1': '1000 N/m', 'k2': '2000 N/m', 'Total force F': '10 N' },
    expectedFormula: 'k_eq = k1 + k2, ΔL = F / k_eq',
    expectedResult: 'k_eq = 3000 N/m, ΔL = 0.003333 m (3.33 mm)',
    scientificCheck: 'Parallel stiffness addition: F1 = 3.33N, F2 = 6.67N'
  },
  {
    id: 'test-n',
    name: 'Test N — Diameter Dependence of Elongation',
    category: 'Scaling & Ratios',
    inputs: { 'Diameter ratio d2 / d1': '2.0 (wire 2 is twice as thick)', 'Equal F, L, Y': 'Constant' },
    expectedFormula: 'ΔL2 / ΔL1 = (d1 / d2)²',
    expectedResult: 'ΔL2 = 0.250 × ΔL1 (Fourfold reduction in stretch)',
    scientificCheck: 'Inverse square cross-sectional area scaling'
  },
  {
    id: 'test-o',
    name: 'Test O — Edge Cases & Guards',
    category: 'Edge Cases',
    inputs: { 'Zero area': 'A = 0', 'Zero length': 'L0 = 0', 'Incompressible': 'ν = 0.5' },
    expectedFormula: 'Safe fallbacks, division by zero prevented, B → ∞ limit',
    expectedResult: 'No NaN, no unhandled exceptions, zero volume change at ν = 0.5',
    scientificCheck: 'Robust mathematical guards on all calculations'
  }
];
