export interface ConceptMeta {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  duration: string;
  readTime: string;
  difficulty: 'Foundation' | 'Moderate' | 'Advanced';
  description: string;
  subtopics: string[];
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  variables: { symbol: string; meaning: string; unit: string }[];
  conditions: string;
  category: 'laws' | 'momentum' | 'equilibrium' | 'forces' | 'circular';
}

export interface PracticeQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  conceptTested: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const CHAPTER_META = {
  id: 'phy_mechanics',
  number: '04',
  title: 'Laws of Motion',
  tagline: 'Master Classical Newtonian Dynamics, Free-Body Diagrams, Momentum Conservation, Contact Forces, and Circular Dynamics',
  subject: 'Physics',
  totalModules: 8,
  totalReadTime: '120 min',
  pyqFrequency: '1–2 Questions in every IISER IAT paper',
  syllabusAnchor: 'The Law of Inertia, Newton\'s laws of motion, momentum, impulse, conservation of linear momentum, equilibrium of a particle, common forces in mechanics, friction, and dynamics of circular motion.',
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'inertia',
    number: 1,
    title: 'The Law of Inertia',
    shortTitle: 'Inertia',
    duration: '15 min',
    readTime: '12 min read',
    difficulty: 'Foundation',
    description: 'Physical intuition of inertia, why objects resist changes in velocity, mass as the quantitative measure of inertia, and Galileo’s thought experiment.',
    subtopics: [
      'Physical Meaning of Inertia',
      'Inertia of Rest, Motion & Direction',
      'Inertial Mass vs Weight',
      'Galileo’s Inclined Plane Insight',
      'Why Inertia is NOT a Force'
    ]
  },
  {
    id: 'first_law',
    number: 2,
    title: 'Newton\'s First Law of Motion',
    shortTitle: 'First Law',
    duration: '15 min',
    readTime: '12 min read',
    difficulty: 'Foundation',
    description: 'Formal mathematical statement of Newton\'s First Law, inertial reference frames, net external force condition, and introduction to Free-Body Diagrams (FBD).',
    subtopics: [
      'Formal Statement & Vector Net Force',
      'Zero Net Force vs Zero Velocity',
      'Inertial vs Non-Inertial Reference Frames',
      'Principles of Isolating a Body in FBD',
      'Balanced Forces Misconceptions'
    ]
  },
  {
    id: 'second_law',
    number: 3,
    title: 'Newton\'s Second Law of Motion',
    shortTitle: 'Second Law',
    duration: '20 min',
    readTime: '16 min read',
    difficulty: 'Moderate',
    description: 'Rate of change of momentum, the constant-mass formulation F = ma, vector component decomposition, impulse, and force-time graph integration.',
    subtopics: [
      'Linear Momentum p = mv',
      'Fundamental Form F_net = dp/dt',
      'Constant Mass Specialization F = ma',
      'Cartesian Orthogonal Components',
      'Impulse J = Δp & Area under F-t Curve'
    ]
  },
  {
    id: 'third_law',
    number: 4,
    title: 'Newton\'s Third Law of Motion',
    shortTitle: 'Third Law',
    duration: '15 min',
    readTime: '12 min read',
    difficulty: 'Foundation',
    description: 'Action-reaction force pairs, why action and reaction never cancel on a single body, contact vs non-contact interactions, and terrestrial walking mechanics.',
    subtopics: [
      'Action-Reaction Pair Formalism F_AB = -F_BA',
      'Why Third-Law Pairs Act on Different Bodies',
      'Book on Table vs Earth-Book Gravitational Pair',
      'Walking, Swimming, and Recoil Dynamics',
      'The Horse-Cart Paradox Resolved'
    ]
  },
  {
    id: 'momentum_conservation',
    number: 5,
    title: 'Conservation of Linear Momentum',
    shortTitle: 'Momentum',
    duration: '18 min',
    readTime: '15 min read',
    difficulty: 'Moderate',
    description: 'Isolated particle systems, internal vs external forces, derivation from Newton’s laws, rifle recoil, explosions, and elastic vs inelastic collisions.',
    subtopics: [
      'System Boundaries & Internal Force Cancellation',
      'Zero External Impulse Condition',
      'Rifle Recoil & Explosive Disintegration',
      '1D & 2D Elastic vs Inelastic Collisions',
      'Kinetic Energy Loss in Inelastic Events'
    ]
  },
  {
    id: 'particle_equilibrium',
    number: 6,
    title: 'Equilibrium of a Particle',
    shortTitle: 'Equilibrium',
    duration: '18 min',
    readTime: '14 min read',
    difficulty: 'Moderate',
    description: 'Translational equilibrium under concurrent forces, static vs dynamic equilibrium, 2D component balancing, Lami\'s Theorem, and systematic 7-step FBD methodology.',
    subtopics: [
      'Translational Equilibrium Condition ΣF = 0',
      'Static (v=0) vs Dynamic (v=const) Equilibrium',
      'Concurrent Coplanar Force Resolution',
      'Lami\'s Theorem for 3 Concurrent Vectors',
      'Systematic 7-Step FBD Methodology'
    ]
  },
  {
    id: 'common_forces',
    number: 7,
    title: 'Common Forces in Mechanics',
    shortTitle: 'Forces & Friction',
    duration: '22 min',
    readTime: '18 min read',
    difficulty: 'Advanced',
    description: 'Comprehensive analysis of weight, normal reaction (N ≠ mg in general), ideal tension, Hooke\'s spring force, static vs limiting vs kinetic friction, and connected bodies.',
    subtopics: [
      'Weight & Variable Normal Reactions',
      'Tension in Massless Strings & Ideal Pulleys',
      'Hooke\'s Law & Restoring Spring Dynamics',
      'Self-Adjusting Static Friction & Limiting Value',
      'Kinetic Friction & Incline Mechanics'
    ]
  },
  {
    id: 'circular_dynamics',
    number: 8,
    title: 'Circular Motion — Dynamics',
    shortTitle: 'Circular Dynamics',
    duration: '20 min',
    readTime: '16 min read',
    difficulty: 'Advanced',
    description: 'Forces causing circular motion, centripetal force as a requirement (not a new force), whirling stones, level road turning, frictionless and rough banked turns.',
    subtopics: [
      'Centripetal Force Requirement ΣF_radial = mv²/r',
      'Why Centripetal Force is NOT an Extra Arrow',
      'Whirling Stone & String Tension Constraints',
      'Level Road Turning with Static Friction',
      'Banked Road Dynamics: Frictionless vs Rough'
    ]
  }
];

export const FORMULAS: FormulaItem[] = [
  {
    id: 'second_law_fundamental',
    name: 'Newton\'s Second Law (Fundamental Form)',
    latex: '\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = \\frac{d(m\\vec{v})}{dt}',
    variables: [
      { symbol: 'F_net', meaning: 'Net external force vector', unit: 'N (kg·m/s²)' },
      { symbol: 'p', meaning: 'Linear momentum vector', unit: 'kg·m/s' },
      { symbol: 't', meaning: 'Time', unit: 's' }
    ],
    conditions: 'Valid in all inertial reference frames for classical systems.',
    category: 'laws'
  },
  {
    id: 'second_law_constant_mass',
    name: 'Newton\'s Second Law (Constant Mass)',
    latex: '\\vec{F}_{\\text{net}} = m\\vec{a} = m\\frac{d^2\\vec{r}}{dt^2}',
    variables: [
      { symbol: 'm', meaning: 'Inertial mass of the isolated body', unit: 'kg' },
      { symbol: 'a', meaning: 'Instantaneous acceleration vector', unit: 'm/s²' }
    ],
    conditions: 'Holds strictly when the mass of the particle or closed system remains constant.',
    category: 'laws'
  },
  {
    id: 'third_law_pair',
    name: 'Newton\'s Third Law Interaction Pair',
    latex: '\\vec{F}_{AB} = -\\vec{F}_{BA} \\implies |\\vec{F}_{AB}| = |\\vec{F}_{BA}|',
    variables: [
      { symbol: 'F_AB', meaning: 'Force exerted by body A on body B', unit: 'N' },
      { symbol: 'F_BA', meaning: 'Force exerted by body B on body A', unit: 'N' }
    ],
    conditions: 'Forces act simultaneously on two distinct bodies along the line joining their centers.',
    category: 'laws'
  },
  {
    id: 'impulse_momentum_theorem',
    name: 'Impulse-Momentum Theorem',
    latex: '\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}_{\\text{net}}\\,dt = \\Delta\\vec{p} = m\\vec{v}_2 - m\\vec{v}_1',
    variables: [
      { symbol: 'J', meaning: 'Impulse vector (area under F-t curve)', unit: 'N·s (kg·m/s)' },
      { symbol: 'Δp', meaning: 'Change in linear momentum', unit: 'kg·m/s' }
    ],
    conditions: 'Applicable for any time-varying force over interval [t1, t2].',
    category: 'momentum'
  },
  {
    id: 'momentum_conservation_law',
    name: 'Law of Conservation of Linear Momentum',
    latex: '\\sum \\vec{F}_{\\text{ext}} = \\vec{0} \\implies \\vec{P}_{\\text{total}} = \\sum_{i} m_i\\vec{v}_i = \\text{constant}',
    variables: [
      { symbol: 'P_total', meaning: 'Total linear momentum of the isolated system', unit: 'kg·m/s' },
      { symbol: 'F_ext', meaning: 'Net external force on the system', unit: 'N' }
    ],
    conditions: 'Requires net external impulse to be zero (holds along an axis where net external force is zero).',
    category: 'momentum'
  },
  {
    id: 'lamis_theorem',
    name: 'Lami\'s Theorem for 3 Concurrent Forces',
    latex: '\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}',
    variables: [
      { symbol: 'F1, F2, F3', meaning: 'Magnitudes of three concurrent forces in equilibrium', unit: 'N' },
      { symbol: 'α, β, γ', meaning: 'Angles opposite to forces F1, F2, F3 respectively', unit: 'rad or deg' }
    ],
    conditions: 'Applies strictly to three non-parallel, coplanar concurrent forces maintaining static equilibrium.',
    category: 'equilibrium'
  },
  {
    id: 'static_friction_inequality',
    name: 'Self-Adjusting Static Friction & Limiting Value',
    latex: '0 \\le |f_s| \\le f_{s,\\max} = \\mu_s N',
    variables: [
      { symbol: 'f_s', meaning: 'Instantaneous static friction force', unit: 'N' },
      { symbol: 'μ_s', meaning: 'Coefficient of static friction (dimensionless)', unit: 'None' },
      { symbol: 'N', meaning: 'Normal contact reaction force', unit: 'N' }
    ],
    conditions: 'Self-adjusts to match tangential driving force until impending slip at fs = μs N.',
    category: 'forces'
  },
  {
    id: 'kinetic_friction_law',
    name: 'Kinetic Friction Force',
    latex: 'f_k = \\mu_k N \\quad (\\mu_k \\le \\mu_s)',
    variables: [
      { symbol: 'f_k', meaning: 'Kinetic friction force opposing relative sliding', unit: 'N' },
      { symbol: 'μ_k', meaning: 'Coefficient of kinetic friction (dimensionless)', unit: 'None' },
      { symbol: 'N', meaning: 'Normal reaction force', unit: 'N' }
    ],
    conditions: 'Valid during relative sliding between dry macroscopic contact surfaces.',
    category: 'forces'
  },
  {
    id: 'hooke_spring_force',
    name: 'Hooke\'s Law for Ideal Restoring Spring',
    latex: 'F_s = -k\\,x',
    variables: [
      { symbol: 'F_s', meaning: 'Restoring spring force', unit: 'N' },
      { symbol: 'k', meaning: 'Spring force constant / stiffness', unit: 'N/m' },
      { symbol: 'x', meaning: 'Displacement from natural relaxed length', unit: 'm' }
    ],
    conditions: 'Valid within the linear elastic limit of an ideal massless spring.',
    category: 'forces'
  },
  {
    id: 'circular_dynamics_radial',
    name: 'Net Radial Force Equation (Centripetal Requirement)',
    latex: '\\sum F_{\\text{radial}} = \\frac{m v^2}{r} = m \\omega^2 r',
    variables: [
      { symbol: 'ΣF_radial', meaning: 'Net inward force from real physical interactions', unit: 'N' },
      { symbol: 'v', meaning: 'Instantaneous linear orbital speed', unit: 'm/s' },
      { symbol: 'r', meaning: 'Radius of circular curvature', unit: 'm' }
    ],
    conditions: 'Centripetal force is not an extra force; it is the resultant of actual physical forces.',
    category: 'circular'
  },
  {
    id: 'level_road_max_speed',
    name: 'Maximum Safe Speed on Level Curve',
    latex: 'v_{\\max} = \\sqrt{\\mu_s r g}',
    variables: [
      { symbol: 'v_max', meaning: 'Maximum non-skidding turning speed', unit: 'm/s' },
      { symbol: 'μ_s', meaning: 'Static friction coefficient between tires and road', unit: 'None' },
      { symbol: 'r', meaning: 'Radius of the circular road curve', unit: 'm' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' }
    ],
    conditions: 'Flat, unbanked road with static friction providing 100% of the centripetal acceleration.',
    category: 'circular'
  },
  {
    id: 'banked_road_optimum_speed',
    name: 'Optimum Design Speed for Banked Curve (Frictionless)',
    latex: 'v_{\\text{opt}} = \\sqrt{r g \\tan\\theta} \\iff \\tan\\theta = \\frac{v^2}{rg}',
    variables: [
      { symbol: 'v_opt', meaning: 'Rated/design speed with zero required friction', unit: 'm/s' },
      { symbol: 'θ', meaning: 'Road inclination/banking angle above horizontal', unit: 'rad or deg' }
    ],
    conditions: 'Normal reaction component N sin θ provides 100% of centripetal force; zero tire wear.',
    category: 'circular'
  },
  {
    id: 'banked_road_with_friction_max',
    name: 'Maximum Safe Speed on Rough Banked Road',
    latex: 'v_{\\max} = \\sqrt{r g \\left( \\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta} \\right)}',
    variables: [
      { symbol: 'v_max', meaning: 'Maximum speed before vehicle skids outward/upward', unit: 'm/s' }
    ],
    conditions: 'Static friction acts downward along the inclined road surface to prevent outward sliding.',
    category: 'circular'
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 1,
    question: 'A mass of 2.0 kg is suspended by a light string from the ceiling of an elevator. If the elevator is descending with an acceleration of 3.0 m/s², what is the tension in the string? (Take g = 9.8 m/s²)',
    options: ['19.6 N', '25.6 N', '13.6 N', '6.0 N'],
    correctAnswer: 2,
    explanation: 'Choosing the elevator floor as an inertial frame reference (or writing Second Law in ground frame): The downward acceleration is a = 3.0 m/s². The forces acting on the mass are upward tension T and downward gravity mg. By Newton\'s Second Law: mg - T = ma => T = m(g - a) = 2.0 × (9.8 - 3.0) = 2.0 × 6.8 = 13.6 N.',
    conceptTested: 'Newton\'s Second Law & Apparent Weight',
    difficulty: 'Easy'
  },
  {
    id: 2,
    question: 'A book rests in static equilibrium on a horizontal tabletop. Which of the following statements correctly identifies a Newton\'s Third Law action-reaction pair?',
    options: [
      'The downward gravitational force of Earth on the book and the upward normal reaction of the table on the book',
      'The downward contact force of the book on the table and the upward normal reaction of the table on the book',
      'The downward weight of the book and the upward contact force of the book on the table',
      'The gravitational attraction of the book on Earth and the normal reaction of the table on the book'
    ],
    correctAnswer: 1,
    explanation: 'Newton\'s Third Law pairs act between the SAME two bodies in mutual interaction. Body A is the book, Body B is the table. The contact interaction consists of F(book on table) downward and F(table on book) upward. In contrast, the book\'s weight is exerted by the Earth (not the table), forming a third-law pair with the gravitational pull of the book on the Earth.',
    conceptTested: 'Newton\'s Third Law Pair Identification',
    difficulty: 'Easy'
  },
  {
    id: 3,
    question: 'A 0.15 kg baseball traveling horizontally at 30.0 m/s is struck by a bat and rebounds horizontally in the opposite direction at 40.0 m/s. If the contact duration is 0.0050 s, what is the average force exerted by the bat on the ball?',
    options: ['300 N', '900 N', '1500 N', '2100 N'],
    correctAnswer: 3,
    explanation: 'Taking initial direction as positive: u = +30.0 m/s, final velocity v = -40.0 m/s. Change in momentum Δp = m(v - u) = 0.15 × (-40.0 - 30.0) = 0.15 × (-70.0) = -10.5 kg·m/s. By Impulse-Momentum theorem: |F_avg| = |Δp| / Δt = 10.5 / 0.0050 = 2100 N.',
    conceptTested: 'Impulse and Newton\'s Second Law',
    difficulty: 'Medium'
  },
  {
    id: 4,
    question: 'A 5.0 kg rifle fires a 0.010 kg bullet with a muzzle velocity of 800 m/s. If the shooter holds the rifle against their shoulder with an average stopping force of 160 N, over what distance does the rifle move while being brought to rest?',
    options: ['2.0 cm', '4.0 cm', '8.0 cm', '10.0 cm'],
    correctAnswer: 1,
    explanation: '1) Total momentum conservation gives: m_rifle × v_recoil + m_bullet × v_bullet = 0 => 5.0 × v_recoil + 0.010 × 800 = 0 => v_recoil = -1.60 m/s. 2) Initial recoil kinetic energy of the rifle is K = 0.5 × m_rifle × v_recoil² = 0.5 × 5.0 × (1.6)² = 6.40 J. 3) By Work-Energy theorem, stopping work is F × d = K => 160 N × d = 6.40 J => d = 0.040 m = 4.0 cm.',
    conceptTested: 'Recoil & Momentum Conservation',
    difficulty: 'Medium'
  },
  {
    id: 5,
    question: 'A block of mass m rests on a rough horizontal surface with coefficient of static friction μ_s = 0.50. A horizontal pulling force F is applied. If F = 0.30 mg, what is the magnitude of the static friction force acting on the block?',
    options: ['0.50 mg', '0.30 mg', '0.20 mg', '0.00'],
    correctAnswer: 1,
    explanation: 'Static friction is self-adjusting! The maximum limiting static friction is f_(s,max) = μ_s N = 0.50 mg. Since the applied horizontal force F = 0.30 mg is strictly less than f_(s,max), the block does not slip. For horizontal equilibrium (a = 0), the actual static friction force exactly equals the applied force: f_s = F = 0.30 mg.',
    conceptTested: 'Self-adjusting nature of static friction',
    difficulty: 'Easy'
  },
  {
    id: 6,
    question: 'A particle is acted upon by three concurrent coplanar forces of magnitudes 10 N, 10 N, and 10√3 N in equilibrium. What is the angle between the two 10 N forces?',
    options: ['60°', '90°', '120°', '150°'],
    correctAnswer: 0,
    explanation: 'For equilibrium of three concurrent forces, the resultant of the two 10 N forces must be equal in magnitude and opposite in direction to the third force (10√3 N). Using resultant formula: R² = F₁² + F₂² + 2F₁F₂ cos θ => (10√3)² = 10² + 10² + 2(10)(10) cos θ => 300 = 200 + 200 cos θ => 100 = 200 cos θ => cos θ = 0.50 => θ = 60°.',
    conceptTested: 'Concurrent Force Equilibrium & Triangle Law',
    difficulty: 'Medium'
  },
  {
    id: 7,
    question: 'Two blocks of masses m₁ = 4.0 kg and m₂ = 2.0 kg connected by a light inextensible string pass over a frictionless ideal pulley (Atwood machine). Taking g = 9.8 m/s², what is the tension in the connecting string?',
    options: ['13.1 N', '26.1 N', '39.2 N', '58.8 N'],
    correctAnswer: 1,
    explanation: 'In an ideal Atwood machine: a = (m₁ - m₂)g / (m₁ + m₂) = (4 - 2)(9.8) / (4 + 2) = 19.6 / 6 = 3.267 m/s². The string tension is T = 2 m₁ m₂ g / (m₁ + m₂) = 2 × 4.0 × 2.0 × 9.8 / 6.0 = 156.8 / 6.0 = 26.13 N ≈ 26.1 N.',
    conceptTested: 'Atwood Machine & Connected Body Dynamics',
    difficulty: 'Medium'
  },
  {
    id: 8,
    question: 'A car negotiates a flat, circular curve of radius 80.0 m on a rainy day where the static friction coefficient is μ_s = 0.20. Taking g = 9.8 m/s², what is the maximum speed the car can maintain without skidding outward?',
    options: ['12.5 m/s', '16.0 m/s', '20.0 m/s', '25.0 m/s'],
    correctAnswer: 0,
    explanation: 'On a flat unbanked road, static friction provides the necessary centripetal acceleration: f_s = m v² / r ≤ μ_s N = μ_s mg => v_max = √(μ_s r g) = √(0.20 × 80.0 × 9.8) = √156.8 ≈ 12.52 m/s.',
    conceptTested: 'Level Circular Curve Turning Dynamics',
    difficulty: 'Easy'
  },
  {
    id: 9,
    question: 'A highway curve of radius 150.0 m is banked at an angle θ such that vehicles moving at design speed v = 25.0 m/s experience zero lateral friction. What is the banking angle θ? (Take g = 9.8 m/s²)',
    options: ['18.2°', '23.0°', '28.5°', '34.2°'],
    correctAnswer: 1,
    explanation: 'For zero lateral friction on a banked curve: tan θ = v² / (r g) = (25.0)² / (150.0 × 9.8) = 625 / 1470 ≈ 0.4252. Taking arctan(0.4252): θ = arctan(0.4252) ≈ 23.03° ≈ 23.0°.',
    conceptTested: 'Frictionless Banked Road Dynamics',
    difficulty: 'Medium'
  },
  {
    id: 10,
    question: 'A block of mass 2.0 kg is pushed against a rough vertical wall by a horizontal force F. If the static friction coefficient between the block and the wall is μ_s = 0.40, what is the minimum horizontal force F required to prevent the block from slipping downward? (Take g = 9.8 m/s²)',
    options: ['19.6 N', '39.2 N', '49.0 N', '98.0 N'],
    correctAnswer: 2,
    explanation: 'Free-body diagram on vertical wall: 1) Horizontal balance: N = F. 2) Vertical balance to prevent falling: upward static friction f_s must balance downward weight mg => f_s = mg = 2.0 × 9.8 = 19.6 N. 3) For no slipping, f_s ≤ μ_s N => mg ≤ μ_s F => F ≥ mg / μ_s = 19.6 / 0.40 = 49.0 N.',
    conceptTested: 'Static Friction & Normal Force on Vertical Wall',
    difficulty: 'Hard'
  }
];
