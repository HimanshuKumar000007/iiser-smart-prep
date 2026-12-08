export interface ConceptMeta {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  duration: string;
  difficulty: 'Foundational' | 'Core' | 'Advanced';
  keyEquation: string;
  readTime: string;
}

export interface ChapterMeta {
  number: number;
  title: string;
  subtitle: string;
  description: string;
  readTime: string;
  conceptsCount: number;
}

export const CHAPTER_META: ChapterMeta = {
  number: 19,
  title: 'Magnetism and Matter',
  subtitle: 'Bar Magnets, Gauss’s Law for Magnetism, Magnetisation, and Magnetic Materials',
  description: 'A comprehensive, mathematically rigorous, and intuitively grounded treatment of magnetic dipoles, field topology, Gauss’s law for magnetism, microscopic magnetisation vectors, and the classification of magnetic materials (dia-, para-, and ferromagnetism).',
  readTime: '55 min',
  conceptsCount: 6
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'bar-magnet-dipole',
    number: '01',
    title: 'The Bar Magnet and Magnetic Dipole',
    shortTitle: 'Bar Magnet & Dipole',
    description: 'Physical nature of magnetic poles, field lines forming continuous closed loops, pole model vs current loop equivalence, and vector dipole moment.',
    duration: '9 min',
    difficulty: 'Foundational',
    keyEquation: '\\vec{m} = I\\vec{A} = N I A \\hat{n}',
    readTime: '9 min'
  },
  {
    id: 'dipole-field-torque',
    number: '02',
    title: 'Magnetic Field and Behaviour of a Bar Magnet',
    shortTitle: 'Dipole Field & Torque',
    description: 'Axial and equatorial far-field formulas, 2:1 ratio proof, general vector dipole field, mechanical torque, and potential energy in uniform fields.',
    duration: '10 min',
    difficulty: 'Core',
    keyEquation: 'B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi}\\frac{2m}{r^3}, \\quad \\vec{\\tau} = \\vec{m} \\times \\vec{B}',
    readTime: '10 min'
  },
  {
    id: 'gauss-law-magnetism',
    number: '03',
    title: 'Magnetism and Gauss’s Law',
    shortTitle: 'Gauss’s Law (Magnetism)',
    description: 'Magnetic flux definitions, net closed surface flux vanishing identically, divergence theorem differential form, and absence of magnetic monopoles.',
    duration: '8 min',
    difficulty: 'Foundational',
    keyEquation: '\\oint \\vec{B} \\cdot d\\vec{A} = 0, \\quad \\nabla \\cdot \\vec{B} = 0',
    readTime: '8 min'
  },
  {
    id: 'magnetisation-intensity',
    number: '04',
    title: 'Magnetisation and Magnetic Intensity',
    shortTitle: 'Magnetisation & Intensity',
    description: 'Microscopic atomic dipoles, magnetisation vector M, auxiliary field intensity H, total flux density B, magnetic susceptibility, and permeability.',
    duration: '10 min',
    difficulty: 'Core',
    keyEquation: '\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}), \\quad \\mu_r = 1 + \\chi_m',
    readTime: '10 min'
  },
  {
    id: 'magnetic-materials',
    number: '05',
    title: 'Magnetic Properties of Materials',
    shortTitle: 'Magnetic Materials',
    description: 'Microscopic physical origins, diamagnetism (Lenz induction), paramagnetism (Curie’s law), ferromagnetism (exchange interaction), and multi-dimensional comparison.',
    duration: '10 min',
    difficulty: 'Core',
    keyEquation: '\\chi_{m,\\text{para}} = \\frac{C}{T}, \\quad \\chi_{m,\\text{dia}} < 0, \\quad \\chi_{m,\\text{ferro}} \\gg 1',
    readTime: '10 min'
  },
  {
    id: 'domains-hysteresis',
    number: '06',
    title: 'Magnetic Domains, Hysteresis and Applications',
    shortTitle: 'Domains & Hysteresis',
    description: 'Weiss domain wall dynamics, B-H hysteresis loop, retentivity, coercivity, loop energy loss, Curie temperature transition, Curie-Weiss law, and engineering applications.',
    duration: '10 min',
    difficulty: 'Advanced',
    keyEquation: '\\frac{W_{\\text{loss}}}{V} = \\oint H\\,dB, \\quad \\chi_m = \\frac{C}{T - T_C}',
    readTime: '10 min'
  }
];

export interface FormulaItem {
  id: string;
  name: string;
  formula: string;
  description: string;
  variables: string;
  category: 'Dipole & Fields' | 'Gauss’s Law & Flux' | 'B, H, and M Relations' | 'Materials & Hysteresis';
}

export const FORMULAS: FormulaItem[] = [
  {
    id: 'f1',
    name: 'Magnetic Dipole Moment of Current Loop',
    formula: 'm = N I A',
    description: 'Magnetic dipole moment of a flat planar coil with N turns carrying current I.',
    variables: 'N: turns, I: current (A), A: loop area (m²)',
    category: 'Dipole & Fields'
  },
  {
    id: 'f2',
    name: 'Axial Magnetic Field of a Short Dipole',
    formula: 'B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi} \\frac{2m}{r^3}',
    description: 'Far-field magnetic flux density along the dipole axis (parallel to m).',
    variables: 'm: magnetic moment (A·m²), r: distance from center (m)',
    category: 'Dipole & Fields'
  },
  {
    id: 'f3',
    name: 'Equatorial Magnetic Field of a Short Dipole',
    formula: 'B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi} \\frac{m}{r^3}',
    description: 'Far-field magnetic flux density along the equatorial plane (antiparallel to m).',
    variables: 'm: magnetic moment (A·m²), r: distance from center (m)',
    category: 'Dipole & Fields'
  },
  {
    id: 'f4',
    name: 'General Magnetic Dipole Vector Field',
    formula: '\\vec{B}(\\vec{r}) = \\frac{\\mu_0}{4\\pi r^3} \\left[ 3(\\vec{m} \\cdot \\hat{r})\\hat{r} - \\vec{m} \\right]',
    description: 'Complete 3D vector magnetic field of an ideal point dipole.',
    variables: 'm: dipole vector, r: position vector, r̂: unit direction vector',
    category: 'Dipole & Fields'
  },
  {
    id: 'f5',
    name: 'General Dipole Field Magnitude & Angle',
    formula: 'B = \\frac{\\mu_0 m}{4\\pi r^3}\\sqrt{1 + 3\\cos^2\\theta}, \\quad \\tan\\phi = \\frac{1}{2}\\tan\\theta',
    description: 'Magnitude and directional tilt angle phi of dipole field at polar angle theta.',
    variables: 'θ: polar angle from dipole axis, ϕ: deflection angle from radial vector',
    category: 'Dipole & Fields'
  },
  {
    id: 'f6',
    name: 'Torque on a Magnetic Dipole',
    formula: '\\vec{\\tau} = \\vec{m} \\times \\vec{B}, \\quad \\tau = m B \\sin\\theta',
    description: 'Deflecting rotational couple acting on a dipole in an external magnetic field.',
    variables: 'm: dipole moment (A·m²), B: flux density (T), θ: angle between m and B',
    category: 'Dipole & Fields'
  },
  {
    id: 'f7',
    name: 'Magnetic Potential Energy',
    formula: 'U = -\\vec{m} \\cdot \\vec{B} = -m B \\cos\\theta',
    description: 'Potential energy of a dipole in a uniform magnetic field (zero at θ = 90°).',
    variables: 'U: potential energy (J), θ: dipole orientation angle',
    category: 'Dipole & Fields'
  },
  {
    id: 'f8',
    name: 'Work Done in Rotating a Dipole',
    formula: 'W_{\\text{ext}} = \\Delta U = m B (\\cos\\theta_1 - \\cos\\theta_2)',
    description: 'Quasistatic mechanical work required to rotate dipole from θ₁ to θ₂.',
    variables: 'W: work (J), θ₁: initial angle, θ₂: final angle',
    category: 'Dipole & Fields'
  },
  {
    id: 'f9',
    name: 'Time Period of Dipole Oscillations',
    formula: 'T = 2\\pi \\sqrt{\\frac{I_{\\text{rot}}}{m B}}',
    description: 'Natural period of small-angle torsional harmonic oscillations in uniform B.',
    variables: 'I_rot: rotational inertia (kg·m²), m: dipole moment (A·m²), B: field (T)',
    category: 'Dipole & Fields'
  },
  {
    id: 'f10',
    name: 'Magnetic Flux through a Surface',
    formula: '\\Phi_B = \\int \\vec{B} \\cdot d\\vec{A} = B A \\cos\\theta',
    description: 'Surface integral of magnetic field over an area (uniform field limit).',
    variables: 'Φ_B: flux (Weber, Wb), B: field (T), A: area (m²), θ: angle with area normal',
    category: 'Gauss’s Law & Flux'
  },
  {
    id: 'f11',
    name: 'Gauss’s Law for Magnetism (Integral Form)',
    formula: '\\oint_{\\mathcal{S}} \\vec{B} \\cdot d\\vec{A} = 0',
    description: 'Total net magnetic flux across any arbitrary closed surface is strictly zero.',
    variables: 'S: closed bounding surface, dA: outward surface normal area vector',
    category: 'Gauss’s Law & Flux'
  },
  {
    id: 'f12',
    name: 'Gauss’s Law for Magnetism (Differential Form)',
    formula: '\\nabla \\cdot \\vec{B} = 0',
    description: 'Local divergence of magnetic field vanishes everywhere (no magnetic monopoles).',
    variables: '∇·: spatial divergence operator, B: magnetic vector field',
    category: 'Gauss’s Law & Flux'
  },
  {
    id: 'f13',
    name: 'Magnetisation Vector',
    formula: '\\vec{M} = \\frac{\\vec{m}_{\\text{net}}}{V}',
    description: 'Net macroscopic magnetic dipole moment per unit volume of material.',
    variables: 'M: magnetisation (A/m), m_net: total vector dipole moment, V: volume (m³)',
    category: 'B, H, and M Relations'
  },
  {
    id: 'f14',
    name: 'Total Magnetic Flux Density in Medium',
    formula: '\\vec{B} = \\mu_0(\\vec{H} + \\vec{M})',
    description: 'Fundamental constitutive relation linking total B, applied H, and medium M.',
    variables: 'B: flux density (T), μ₀: 4π×10⁻⁷ H/m, H: magnetic intensity (A/m), M: (A/m)',
    category: 'B, H, and M Relations'
  },
  {
    id: 'f15',
    name: 'Magnetic Susceptibility',
    formula: '\\chi_m = \\frac{M}{H}, \\quad \\vec{M} = \\chi_m \\vec{H}',
    description: 'Dimensionless ratio quantifying medium magnetisation response to applied H.',
    variables: 'χ_m: magnetic susceptibility (dimensionless), M: (A/m), H: (A/m)',
    category: 'B, H, and M Relations'
  },
  {
    id: 'f16',
    name: 'Relative Permeability Relation',
    formula: '\\mu_r = 1 + \\chi_m, \\quad \\mu = \\mu_0 \\mu_r',
    description: 'Relation connecting relative permeability, vacuum permeability, and susceptibility.',
    variables: 'μ_r: relative permeability, μ: total magnetic permeability (H/m or T·m/A)',
    category: 'B, H, and M Relations'
  },
  {
    id: 'f17',
    name: 'Curie’s Law for Paramagnetic Materials',
    formula: '\\chi_m = \\frac{C}{T}',
    description: 'Inverse temperature dependence of paramagnetic susceptibility in weak fields.',
    variables: 'C: Curie constant (K), T: absolute thermodynamic temperature (K)',
    category: 'Materials & Hysteresis'
  },
  {
    id: 'f18',
    name: 'Curie–Weiss Law for Ferromagnets (T > T_C)',
    formula: '\\chi_m = \\frac{C}{T - T_C}',
    description: 'Paramagnetic susceptibility of a ferromagnetic substance above Curie point T_C.',
    variables: 'C: Curie-Weiss constant (K), T_C: Curie transition temperature (K)',
    category: 'Materials & Hysteresis'
  },
  {
    id: 'f19',
    name: 'Hysteresis Energy Loss Density',
    formula: '\\frac{W_{\\text{loss}}}{V} = \\oint H\\,dB = \\mu_0 \\oint H\\,dM',
    description: 'Thermal energy dissipated per unit volume per magnetization cycle (loop area).',
    variables: 'W_loss/V: energy density per cycle (J/m³), ∮H dB: area of B-H loop',
    category: 'Materials & Hysteresis'
  }
];

export interface PracticeQuestion {
  id: string;
  topicId: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'ch19-p1',
    topicId: 'gauss-law-magnetism',
    difficulty: 'easy',
    question: 'Which of the following fundamental equations represents Gauss’s Law for Magnetism in integral form?',
    options: [
      '$\\oint \\vec{B} \\cdot d\\vec{A} = 0$',
      '$\\oint \\vec{B} \\cdot d\\vec{\\ell} = \\mu_0 I$',
      '$\\oint \\vec{E} \\cdot d\\vec{A} = \\frac{Q}{\\varepsilon_0}$',
      '$\\oint \\vec{E} \\cdot d\\vec{\\ell} = -\\frac{d\\Phi_B}{dt}$'
    ],
    correctAnswerIndex: 0,
    explanation: 'Gauss’s Law for Magnetism states that the net magnetic flux passing through any arbitrary closed surface is strictly zero: $\\oint \\vec{B} \\cdot d\\vec{A} = 0$. This expresses the empirical non-existence of isolated magnetic monopoles.'
  },
  {
    id: 'ch19-p2',
    topicId: 'dipole-field-torque',
    difficulty: 'medium',
    question: 'A short bar magnet of magnetic dipole moment $m$ produces magnetic field $B_1$ at a distance $d$ along its axial line. At the same distance $d$ along its equatorial line, the magnetic field is $B_2$. What is the ratio $B_1 / B_2$?',
    options: [
      '$2 : 1$',
      '$1 : 2$',
      '$4 : 1$',
      '$1 : 4$'
    ],
    correctAnswerIndex: 0,
    explanation: 'For a short magnetic dipole in the far-field regime ($d \\gg \\ell$), $B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi}\\frac{2m}{d^3}$ and $B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi}\\frac{m}{d^3}$. Therefore, the ratio $B_1 / B_2 = 2 : 1$.'
  },
  {
    id: 'ch19-p3',
    topicId: 'magnetisation-intensity',
    difficulty: 'medium',
    question: 'A magnetic material has a relative permeability of $\\mu_r = 1.00004$. What is its magnetic susceptibility $\\chi_m$, and what class of magnetic material does it represent?',
    options: [
      '$\\chi_m = +4 \\times 10^{-5}$, Paramagnetic',
      '$\\chi_m = -4 \\times 10^{-5}$, Diamagnetic',
      '$\\chi_m = +1.00004$, Ferromagnetic',
      '$\\chi_m = +0.00004$, Diamagnetic'
    ],
    correctAnswerIndex: 0,
    explanation: 'Using $\\mu_r = 1 + \\chi_m$, we get $\\chi_m = \\mu_r - 1 = 1.00004 - 1 = +4 \\times 10^{-5}$. A small, positive susceptibility ($\\,0 < \\chi_m \\ll 1\\,$) is the defining signature of a paramagnetic material.'
  },
  {
    id: 'ch19-p4',
    topicId: 'magnetic-materials',
    difficulty: 'hard',
    question: 'When a paramagnetic substance is cooled from $300\\text{ K}$ to $150\\text{ K}$ in a constant external magnetic field, how does its magnetic susceptibility change according to Curie’s Law?',
    options: [
      'It doubles (increases by $100\\%$)',
      'It halves (decreases by $50\\%$)',
      'It increases by a factor of 4',
      'It remains unchanged'
    ],
    correctAnswerIndex: 0,
    explanation: 'According to Curie’s law, $\\chi_m \\propto 1/T$. Thus, $\\chi_2 / \\chi_1 = T_1 / T_2 = 300 / 150 = 2$. Halving the absolute temperature halves the thermal randomizing agitation, allowing the external field to align twice as many atomic dipoles.'
  },
  {
    id: 'ch19-p5',
    topicId: 'domains-hysteresis',
    difficulty: 'hard',
    question: 'The core of a power transformer subjected to alternating magnetic fields should ideally possess which combination of magnetic properties?',
    options: [
      'High permeability, low coercivity, and narrow hysteresis loop',
      'High coercivity, high retentivity, and broad hysteresis loop',
      'Negative susceptibility and zero retentivity',
      'Low permeability and high coercivity'
    ],
    correctAnswerIndex: 0,
    explanation: 'Transformer cores require soft magnetic materials (like silicon steel or soft iron) characterized by high permeability (to concentrate magnetic flux efficiently) and low coercivity with a narrow hysteresis loop (to minimize thermal energy dissipation $\\oint H\\,dB$ during continuous 50/60 Hz AC cycles).'
  }
];
