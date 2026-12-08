export interface ConceptMeta {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  learningOutcomes: string[];
}

export interface FormulaParameter {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  category: string;
  condition: string;
  description: string;
  parameters: FormulaParameter[];
  unit?: string;
}

export interface PracticeQuestion {
  id: string;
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
  id: 'phy_electrostatics',
  chapterNumber: 15,
  title: 'Electric Charges and Fields',
  tagline:
    'Comprehensive mathematical foundations of electrostatics, Coulomb’s law, electric field intensity, field lines, dipoles, continuous distributions, Gauss’s law, and cylindrical, planar, and spherical applications for IISER IAT 2027.',
  totalModules: 12,
  durationMinutes: 210,
  weightage: 'High' as const,
  pyqFrequency: 0.78
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'charge-properties',
    title: 'Electric Charge & Its Basic Properties',
    subtitle: 'Physical origin, quantization q = ne, conservation in isolated systems, scalar additivity, and charging mechanisms',
    durationMinutes: 20,
    learningOutcomes: [
      'Understand electric charge as an intrinsic property of subatomic particles',
      'Apply charge quantization q = ne and understand its microscopic origin',
      'Explain charge conservation in isolated physical and chemical processes',
      'Distinguish friction, conduction, and induction charging pathways'
    ]
  },
  {
    id: 'conductors-insulators',
    title: 'Conductors, Insulators & Induction',
    subtitle: 'Free electrons, dielectric bound charges, electrostatic equilibrium inside conductors, and Faraday cage shielding',
    durationMinutes: 20,
    learningOutcomes: [
      'Contrast free electron drift in conductors with localized bound charge polarization in insulators',
      'Master the five electrostatic equilibrium laws of isolated conductors',
      'Trace the complete physical sequence of charging by induction and grounding',
      'Explain electrostatic shielding and surface charge density curvature dependence'
    ]
  },
  {
    id: 'coulombs-law',
    title: 'Coulomb’s Law of Electrostatics',
    subtitle: 'Inverse-square formulation, vector notation, permittivity of vacuum and dielectrics, and comparison with gravitation',
    durationMinutes: 20,
    learningOutcomes: [
      'State and apply Coulomb’s inverse-square force law in scalar and vector form',
      'Understand the Coulomb constant k_e and relative permittivity ε_r',
      'Analyze parametric scaling when charges, distance, or dielectric media change',
      'Compare electrostatic forces with Newtonian gravitation'
    ]
  },
  {
    id: 'multiple-charges',
    title: 'Forces Between Multiple Charges',
    subtitle: 'Vector superposition principle, Cartesian component resolution, collinear and 2D arrays, and equilibrium conditions',
    durationMinutes: 20,
    learningOutcomes: [
      'Apply the vector superposition principle F_net = Σ F_i to multi-charge configurations',
      'Resolve electrostatic forces into orthogonal x and y components',
      'Analyze symmetric charge geometries (triangles, squares, polygons)',
      'Establish conditions for stable and unstable electrostatic equilibrium'
    ]
  },
  {
    id: 'electric-field',
    title: 'Electric Field & Field Intensity',
    subtitle: 'Field concept, definition E = F/q_0, point-charge field, superposition of fields, and particle trajectory dynamics',
    durationMinutes: 20,
    learningOutcomes: [
      'Define electric field intensity E = lim(q_0 → 0) F/q_0 as a local force per unit charge',
      'Derive the field of an isolated point charge E = (1/4πε_0)(Q/r²) r̂',
      'Calculate net electric fields using vector superposition',
      'Analyze parabolic trajectories of charged particles in uniform electric fields'
    ]
  },
  {
    id: 'field-lines',
    title: 'Electric Field Lines & Geometry',
    subtitle: 'Continuous vector trajectories, rules of field mapping, line density proportionality, and canonical configurations',
    durationMinutes: 15,
    learningOutcomes: [
      'Understand field lines as visual representations of local field direction',
      'Apply the universal rules: tangency, start on +, end on -, no intersection, no closed loops',
      'Interpret field line spatial density as a measure of electric field intensity',
      'Identify field patterns for single charges, dipoles, like pairs, and parallel plates'
    ]
  },
  {
    id: 'electric-flux',
    title: 'Electric Flux & Surface Integrals',
    subtitle: 'Vector area element dA, planar flux Φ = EA cos θ, general surface integral, and closed Gaussian surfaces',
    durationMinutes: 15,
    learningOutcomes: [
      'Define electric flux as the surface integral of the normal field component Φ_E = ∫ E · dA',
      'Calculate flux through tilted planar surfaces using area vectors and surface normals',
      'Determine outward normal conventions and flux signs for closed 3D surfaces',
      'Distinguish electric flux from electric field strength and charge quantity'
    ]
  },
  {
    id: 'electric-dipole',
    title: 'Electric Dipole & Dipole Fields',
    subtitle: 'Dipole moment p = qd, first-principles axial and equatorial field derivations, 2:1 ratio, and 1/r³ far-field falloff',
    durationMinutes: 20,
    learningOutcomes: [
      'Define the electric dipole moment vector p = qd directed from -q to +q',
      'Derive the axial field E_axial = (1/4πε_0)(2p/r³) for far-field points',
      'Derive the equatorial field E_eq = (1/4πε_0)(p/r³) and prove it opposes p',
      'Explain the fundamental far-field 2:1 axial-to-equatorial magnitude ratio and 1/r³ decay'
    ]
  },
  {
    id: 'dipole-external-field',
    title: 'Dipole in a Uniform External Field',
    subtitle: 'Zero net force F_net = 0, torque τ = p × E, potential energy U = -p · E, and stable vs unstable equilibrium orientations',
    durationMinutes: 20,
    learningOutcomes: [
      'Prove that a dipole experiences zero net translational force in a uniform field',
      'Derive the mechanical restoring torque τ = p × E = pE sin θ',
      'Derive the electrostatic potential energy U = -p · E = -pE cos θ',
      'Contrast stable equilibrium (θ = 0°) with unstable equilibrium (θ = 180°)'
    ]
  },
  {
    id: 'continuous-charge',
    title: 'Continuous Charge Distributions',
    subtitle: 'Linear λ, surface σ, and volume ρ densities, general superposition integral, and axial ring/rod derivations',
    durationMinutes: 20,
    learningOutcomes: [
      'Define and convert between linear (λ), surface (σ), and volume (ρ) charge densities',
      'Formulate the general differential superposition integral E = (1/4πε_0) ∫ (r̂/r²) dq',
      'Derive the on-axis electric field of a uniformly charged circular ring',
      'Analyze transverse and axial electric fields produced by finite and semi-infinite rods'
    ]
  },
  {
    id: 'gauss-law',
    title: 'Gauss’s Law of Electrostatics',
    subtitle: 'Fundamental statement ∮ E · dA = Q_enc/ε_0, spherical point-charge proof, shape independence, and symmetry requirements',
    durationMinutes: 20,
    learningOutcomes: [
      'State Gauss’s law rigorously: ∮ E · dA = Q_enclosed / ε_0',
      'Derive Gauss’s law from Coulomb’s law using a concentric spherical Gaussian surface',
      'Prove that external charges contribute to local E but produce zero net flux across closed surfaces',
      'Select appropriate Gaussian surfaces based on spherical, cylindrical, and planar symmetries'
    ]
  },
  {
    id: 'gauss-applications',
    title: 'Applications of Gauss’s Law',
    subtitle: 'Infinitely long charged wire, infinite plane sheet, conducting surfaces, spherical shells, and solid spheres',
    durationMinutes: 25,
    learningOutcomes: [
      'Derive the radial electric field of an infinite line charge: E = λ / (2πε_0 r)',
      'Derive the uniform field of an infinite non-conducting sheet: E = σ / (2ε_0)',
      'Prove the conducting boundary condition E_outside = σ / ε_0',
      'Derive internal and external electric fields for charged spherical shells and solid dielectric spheres'
    ]
  }
];

export const FORMULAS: FormulaItem[] = [
  {
    id: 'charge-quant',
    name: 'Quantization of Electric Charge',
    latex: 'q = n e',
    category: 'Basic Properties',
    condition: 'Any isolated macroscopic or microscopic charge',
    description: 'Electric charge exists strictly as discrete integer multiples of the elementary charge e.',
    parameters: [
      { symbol: 'n', meaning: 'Integer quantum number (positive or negative)', unit: 'dimensionless' },
      { symbol: 'e', meaning: 'Elementary charge = 1.602 × 10⁻¹⁹', unit: 'C' }
    ]
  },
  {
    id: 'coulombs-law-eq',
    name: 'Coulomb’s Law (Vector Form)',
    latex: '\\vec{F}_{12} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q_1 q_2}{r^2} \\hat{r}_{12}',
    category: 'Coulomb Force',
    condition: 'Stationary point charges in vacuum or air',
    description: 'Electrostatic force exerted on charge 2 by charge 1 separated by distance r.',
    parameters: [
      { symbol: '\\varepsilon_0', meaning: 'Permittivity of vacuum = 8.854 × 10⁻¹²', unit: 'C²/(N·m²)' },
      { symbol: '\\hat{r}_{12}', meaning: 'Unit vector pointing from charge 1 to charge 2', unit: 'dimensionless' }
    ]
  },
  {
    id: 'dielectric-force',
    name: 'Coulomb Force in a Dielectric Medium',
    latex: 'F_{\\text{medium}} = \\frac{F_{\\text{vacuum}}}{\\varepsilon_r} = \\frac{1}{4\\pi\\varepsilon_0 \\varepsilon_r} \\frac{|q_1 q_2|}{r^2}',
    category: 'Coulomb Force',
    condition: 'Homogeneous, isotropic, linear dielectric medium of relative permittivity ε_r',
    description: 'Electrostatic interaction reduced by medium polarization.',
    parameters: [
      { symbol: '\\varepsilon_r', meaning: 'Relative permittivity / Dielectric constant (K)', unit: 'dimensionless' }
    ]
  },
  {
    id: 'point-field',
    name: 'Electric Field of a Point Charge',
    latex: '\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Q}{r^2} \\hat{r}',
    category: 'Electric Field',
    condition: 'Isolated point charge Q in free space',
    description: 'Electric field vector at distance r pointing radially away from positive Q or toward negative Q.',
    parameters: [
      { symbol: 'Q', meaning: 'Source charge magnitude and sign', unit: 'C' },
      { symbol: 'r', meaning: 'Radial distance from source charge', unit: 'm' }
    ]
  },
  {
    id: 'electric-flux-eq',
    name: 'Electric Flux (Surface Integral)',
    latex: '\\Phi_E = \\int_S \\vec{E} \\cdot d\\vec{A} = \\int_S E \\cos\\theta \\, dA',
    category: 'Electric Flux',
    condition: 'Arbitrary surface S in electric field E',
    description: 'Measure of the total normal electric field passing through an area element dA.',
    parameters: [
      { symbol: 'd\\vec{A}', meaning: 'Outward area normal vector = \\hat{n} dA', unit: 'm²' },
      { symbol: '\\theta', meaning: 'Angle between E and surface normal n̂', unit: 'rad' }
    ]
  },
  {
    id: 'dipole-moment',
    name: 'Electric Dipole Moment',
    latex: '\\vec{p} = q \\vec{d}',
    category: 'Electric Dipole',
    condition: 'Two charges +q and -q separated by vector displacement d',
    description: 'Vector directed from the negative charge to the positive charge.',
    parameters: [
      { symbol: '\\vec{d}', meaning: 'Displacement vector from -q to +q', unit: 'm' }
    ]
  },
  {
    id: 'dipole-axial',
    name: 'Dipole Axial Electric Field (Far-Field)',
    latex: 'E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2p}{r^3}',
    category: 'Electric Dipole',
    condition: 'Point on dipole axis at distance r ≫ d/2',
    description: 'Electric field along the dipole axis, parallel to dipole moment vector p.',
    parameters: [
      { symbol: 'p', meaning: 'Dipole moment magnitude = qd', unit: 'C·m' },
      { symbol: 'r', meaning: 'Distance from center of dipole', unit: 'm' }
    ]
  },
  {
    id: 'dipole-equatorial',
    name: 'Dipole Equatorial Electric Field (Far-Field)',
    latex: 'E_{\\text{equatorial}} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{p}{r^3}',
    category: 'Electric Dipole',
    condition: 'Point on perpendicular bisector at distance r ≫ d/2',
    description: 'Electric field in equatorial plane, antiparallel to dipole moment vector p.',
    parameters: [
      { symbol: 'p', meaning: 'Dipole moment magnitude', unit: 'C·m' }
    ]
  },
  {
    id: 'dipole-torque',
    name: 'Torque on a Dipole in Uniform Field',
    latex: '\\vec{\\tau} = \\vec{p} \\times \\vec{E} \\implies \\tau = p E \\sin\\theta',
    category: 'Dipole Dynamics',
    condition: 'Ideal dipole in a uniform external electric field',
    description: 'Mechanical rotational couple tending to align dipole moment with field.',
    parameters: [
      { symbol: '\\theta', meaning: 'Angle between dipole moment p and field E', unit: 'rad' }
    ]
  },
  {
    id: 'dipole-potential-energy',
    name: 'Potential Energy of an Electric Dipole',
    latex: 'U = -\\vec{p} \\cdot \\vec{E} = -p E \\cos\\theta',
    category: 'Dipole Dynamics',
    condition: 'Reference U = 0 defined at θ = 90°',
    description: 'Electrostatic potential energy stored in dipole orientation.',
    parameters: [
      { symbol: 'U', meaning: 'Orientation potential energy', unit: 'J' }
    ]
  },
  {
    id: 'ring-axial-field',
    name: 'Axial Field of a Uniformly Charged Ring',
    latex: 'E_x = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Q x}{(x^2 + R^2)^{3/2}}',
    category: 'Continuous Distributions',
    condition: 'Ring of radius R with total charge Q, observed on symmetry axis at distance x',
    description: 'Axial field achieving maximum intensity at x = ± R / √2.',
    parameters: [
      { symbol: 'R', meaning: 'Ring radius', unit: 'm' },
      { symbol: 'x', meaning: 'Axial distance from ring center', unit: 'm' }
    ]
  },
  {
    id: 'gauss-law-formula',
    name: 'Gauss’s Law (Integral Form)',
    latex: '\\Phi_E = \\oint_S \\vec{E} \\cdot d\\vec{A} = \\frac{Q_{\\text{enclosed}}}{\\varepsilon_0}',
    category: 'Gauss’s Law',
    condition: 'Any closed mathematical Gaussian surface S',
    description: 'Total net electric flux through any closed surface is proportional to enclosed charge.',
    parameters: [
      { symbol: 'Q_{\\text{enclosed}}', meaning: 'Net algebraic charge enclosed by surface S', unit: 'C' }
    ]
  },
  {
    id: 'infinite-wire-field',
    name: 'Field of an Infinitely Long Charged Wire',
    latex: 'E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}',
    category: 'Gauss Applications',
    condition: 'Long straight wire with uniform linear density λ, radial distance r',
    description: 'Radial cylindrical field decaying inversely with distance (1/r).',
    parameters: [
      { symbol: '\\lambda', meaning: 'Linear charge density', unit: 'C/m' }
    ]
  },
  {
    id: 'infinite-sheet-field',
    name: 'Field of an Infinite Nonconducting Plane Sheet',
    latex: 'E = \\frac{\\sigma}{2\\varepsilon_0}',
    category: 'Gauss Applications',
    condition: 'Thin non-conducting plane sheet with uniform surface charge density σ',
    description: 'Uniform, distance-independent electric field perpendicular to sheet on both sides.',
    parameters: [
      { symbol: '\\sigma', meaning: 'Surface charge density', unit: 'C/m²' }
    ]
  },
  {
    id: 'conducting-surface-field',
    name: 'Field Immediately Outside a Charged Conductor',
    latex: 'E = \\frac{\\sigma}{\\varepsilon_0}',
    category: 'Gauss Applications',
    condition: 'Immediately outside the surface of a conductor in electrostatic equilibrium',
    description: 'Normal field twice the strength of an isolated single sheet due to interior field cancellation.',
    parameters: [
      { symbol: '\\sigma', meaning: 'Local surface charge density on conductor', unit: 'C/m²' }
    ]
  },
  {
    id: 'spherical-shell-field',
    name: 'Field of a Uniformly Charged Spherical Shell',
    latex: 'E(r) = \\begin{cases} 0 & r < R \\\\ \\frac{1}{4\\pi\\varepsilon_0} \\frac{Q}{r^2} & r \\ge R \\end{cases}',
    category: 'Gauss Applications',
    condition: 'Thin spherical shell of radius R and total charge Q',
    description: 'Field vanishes inside; behaves as point charge at center for all external points.',
    parameters: [
      { symbol: 'R', meaning: 'Shell radius', unit: 'm' }
    ]
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q1',
    title: 'Charge Quantization on Macroscopic Oil Drop',
    difficulty: 'Easy',
    question: 'In a Millikan-type oil drop experiment, an oil droplet is observed to carry an excess static charge of -4.806 × 10⁻¹⁸ C. How many excess electrons reside on this droplet?',
    options: [
      { id: 'A', text: '15' },
      { id: 'B', text: '30' },
      { id: 'C', text: '45' },
      { id: 'D', text: '3 × 10¹⁸' }
    ],
    correctAnswer: 'B',
    explanation: 'From the principle of charge quantization, q = n e. Thus, n = q / e = (4.806 × 10⁻¹⁸ C) / (1.602 × 10⁻¹⁹ C/electron) = 30 electrons.',
    formulaUsed: 'q = n e \\implies n = \\frac{q}{e}',
    examTip: 'Macroscopic charges are always integer multiples of e. Fractional charges (±e/3, ±2e/3) belong to bound quarks and cannot exist in isolation.'
  },
  {
    id: 'q2',
    title: 'Electrostatic Equilibrium in Conductor Cavity',
    difficulty: 'Medium',
    question: 'A solid neutral metallic sphere has an uncharged cavity scooped out of its interior. A point charge +Q is placed at the center of the cavity. What are the induced charges on the inner and outer surfaces of the metal?',
    options: [
      { id: 'A', text: 'Inner surface = 0, outer surface = +Q' },
      { id: 'B', text: 'Inner surface = -Q, outer surface = +Q' },
      { id: 'C', text: 'Inner surface = +Q, outer surface = -Q' },
      { id: 'D', text: 'Inner surface = -Q, outer surface = 0' }
    ],
    correctAnswer: 'B',
    explanation: 'In electrostatic equilibrium, the electric field inside the conducting metal must be zero. Drawing a Gaussian surface entirely within the metal surrounding the cavity requires ∮ E · dA = 0 ⟹ Q_enclosed = 0. Therefore, the inner cavity wall must acquire an induced charge of -Q. Because the conductor as a whole is neutral, conservation of charge requires an equal positive charge of +Q to appear on the outer surface.',
    formulaUsed: '\\oint_{\\text{metal}} \\vec{E} \\cdot d\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0} = 0 \\implies q_{\\text{inner}} = -Q',
    examTip: 'Cavity charge +Q always induces -Q on the cavity wall and sheds +Q to the exterior surface.'
  },
  {
    id: 'q3',
    title: 'Dipole Field Ratio at Equal Distances',
    difficulty: 'Medium',
    question: 'What is the ratio of the electric field intensity at an axial point to that at an equatorial point at the same distance r (where r ≫ d) from an ideal electric dipole?',
    options: [
      { id: 'A', text: '1 : 1' },
      { id: 'B', text: '2 : 1' },
      { id: 'C', text: '4 : 1' },
      { id: 'D', text: '1 : 2' }
    ],
    correctAnswer: 'B',
    explanation: 'For far-field distances r ≫ d: E_axial = (1/4πε_0)(2p/r³) and E_equatorial = (1/4πε_0)(p/r³). The ratio E_axial / E_equatorial = 2 / 1 = 2.',
    formulaUsed: '\\frac{E_{\\text{axial}}}{E_{\\text{equatorial}}} = \\frac{2p / r^3}{p / r^3} = 2',
    examTip: 'Remember that while axial field is parallel to p, equatorial field is antiparallel to p.'
  },
  {
    id: 'q4',
    title: 'Electric Flux Through Closed Cube',
    difficulty: 'Medium',
    question: 'A point charge +q is located at the exact center of an imaginary closed cube of edge length L. What is the electric flux passing through any ONE face of the cube?',
    options: [
      { id: 'A', text: 'q / ε_0' },
      { id: 'B', text: 'q / (6 ε_0)' },
      { id: 'C', text: 'q / (24 ε_0)' },
      { id: 'D', text: 'Zero' }
    ],
    correctAnswer: 'B',
    explanation: 'By Gauss’s law, the total flux through the entire closed cube is Φ_total = q / ε_0. Because the charge is located symmetrically at the center, the flux is distributed equally across all six identical square faces: Φ_face = Φ_total / 6 = q / (6 ε_0).',
    formulaUsed: '\\Phi_{\\text{face}} = \\frac{1}{6}\\oint \\vec{E} \\cdot d\\vec{A} = \\frac{q}{6\\varepsilon_0}',
    examTip: 'Symmetry is essential. If the charge were not at the center, the total flux would still be q/ε_0, but the flux per face would no longer be equal.'
  },
  {
    id: 'q5',
    title: 'Conducting Sheet vs Non-Conducting Sheet Field',
    difficulty: 'Hard',
    question: 'An infinite flat non-conducting sheet has surface charge density σ. A large flat conducting slab has the identical surface charge density σ on its outer face. What is the ratio of their electric fields immediately outside their surfaces?',
    options: [
      { id: 'A', text: '1 : 1' },
      { id: 'B', text: '1 : 2' },
      { id: 'C', text: '2 : 1' },
      { id: 'D', text: '4 : 1' }
    ],
    correctAnswer: 'B',
    explanation: 'For an isolated infinite non-conducting sheet, field lines emerge from both faces, giving E_nonconducting = σ / (2ε_0). For a charged conductor in electrostatic equilibrium, the interior field is zero (E_int = 0), so all flux from the surface charge exits into the exterior, yielding E_conductor = σ / ε_0. Thus, E_nonconducting / E_conductor = (σ / 2ε_0) / (σ / ε_0) = 1/2.',
    formulaUsed: 'E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0}, \\quad E_{\\text{conductor}} = \\frac{\\sigma}{\\varepsilon_0}',
    examTip: 'Never confuse σ/(2ε_0) for an infinite non-conducting sheet with σ/ε_0 for a conducting surface.'
  },
  {
    id: 'q6',
    title: 'Solid Dielectric Sphere Radial Field',
    difficulty: 'IISER IAT Level',
    question: 'A solid non-conducting sphere of radius R carries a total charge Q distributed uniformly throughout its volume. At what radial distance r from the center is the electric field intensity equal to half its maximum value?',
    options: [
      { id: 'A', text: 'r = R/2 only' },
      { id: 'B', text: 'r = √2 R only' },
      { id: 'C', text: 'At both r = R/2 and r = √2 R' },
      { id: 'D', text: 'At both r = R/4 and r = 2R' }
    ],
    correctAnswer: 'C',
    explanation: 'The maximum electric field occurs at the surface (r = R): E_max = (1/4πε_0)(Q / R²). Inside the sphere (r < R), E(r) increases linearly: E_in = E_max (r / R). Setting E_in = E_max / 2 gives r_1 = R / 2. Outside the sphere (r > R), E(r) decreases as an inverse-square: E_out = E_max (R² / r²). Setting E_out = E_max / 2 gives r² = 2R² ⟹ r_2 = √2 R. Thus, E = E_max / 2 occurs at two points: one inside (r = R/2) and one outside (r = √2 R).',
    formulaUsed: 'E_{\\text{in}} = \\frac{kQr}{R^3}, \\quad E_{\\text{out}} = \\frac{kQ}{r^2}',
    examTip: 'Electric field functions often have interior and exterior branches. Always check both domains when solving for given field values.'
  }
];
