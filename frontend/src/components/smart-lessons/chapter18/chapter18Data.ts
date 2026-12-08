export interface ConceptMeta {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  readingTimeMinutes: number;
  weightage: 'High' | 'Medium' | 'Critical';
  prerequisites: string[];
  learningOutcomes: string[];
}

export interface ChapterMeta {
  id: string;
  chapterNumber: number;
  ncertChapter: number;
  title: string;
  tagline: string;
  totalReadingMinutes: number;
  totalModules: number;
  examWeightage: string;
}

export const CHAPTER_META: ChapterMeta = {
  id: 'phy_moving_charges',
  chapterNumber: 18,
  ncertChapter: 4,
  title: 'Moving Charges and Magnetism',
  tagline: 'Mastering Lorentz forces, Biot–Savart integration, Ampere’s circuital law, solenoids, magnetic dipole moments, and galvanometer conversions for IISER IAT.',
  totalReadingMinutes: 240,
  totalModules: 10,
  examWeightage: 'High IISER IAT Weightage (~82% Frequency, 1–2 Questions/Year)',
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'magnetic-force-lorentz',
    number: 1,
    title: 'Magnetic Force and the Lorentz Force',
    subtitle: 'Microscopic origin of magnetic interaction, velocity cross products, zero-work theorem, and current-carrying wire forces.',
    readingTimeMinutes: 24,
    weightage: 'Critical',
    prerequisites: ['Vector Cross Product', 'Electrostatic Force', 'Work-Energy Theorem'],
    learningOutcomes: [
      'Understand the fundamental vector cross-product structure of the magnetic force F_B = q(v x B)',
      'Explain using the scalar triple product why magnetic forces do zero mechanical work on a free point charge',
      'Apply the right-hand rule accurately for both positive and negative charge carriers',
      'Derive the magnetic force on a straight current-carrying conductor F = I(L x B)'
    ]
  },
  {
    id: 'charged-particle-motion',
    number: 2,
    title: 'Motion of Charged Particles in a Magnetic Field',
    subtitle: 'Dynamics of circular orbits, cyclotron frequency invariance, and 3D helical trajectories.',
    readingTimeMinutes: 25,
    weightage: 'Critical',
    prerequisites: ['Uniform Circular Motion', 'Centripetal Acceleration', 'Lorentz Force'],
    learningOutcomes: [
      'Derive the orbital radius r = mv_perp / (|q|B) for perpendicular magnetic particle trajectories',
      'Prove that orbital period and cyclotron frequency are strictly independent of particle speed and radius',
      'Resolve velocity into parallel and perpendicular components to determine the pitch of a helical trajectory',
      'Compare orbital radii and senses of rotation for electrons, protons, and alpha particles'
    ]
  },
  {
    id: 'biot-savart-law',
    number: 3,
    title: 'Magnetic Field Due to a Current Element: Biot–Savart Law',
    subtitle: 'The fundamental differential law of magnetostatics, inverse-square vector relation, and straight wire integration.',
    readingTimeMinutes: 26,
    weightage: 'Critical',
    prerequisites: ['Current Density', 'Vector Calculus', 'Biot-Savart Formulation'],
    learningOutcomes: [
      'State and formulate the differential Biot–Savart law dB = (mu_0 / 4pi) * (I dl x r_hat) / r^2',
      'Distinguish the cross-product nature of Biot–Savart from the radial character of Coulomb’s law',
      'Derive the finite straight wire field B = (mu_0 I / 4pi R)(sin alpha + sin beta)',
      'Evaluate the limiting magnetic fields for infinitely long and semi-infinite straight conductors'
    ]
  },
  {
    id: 'circular-loop-axis-field',
    number: 4,
    title: 'Magnetic Field on the Axis of a Circular Current Loop',
    subtitle: 'Exact Biot–Savart axial integration, transverse component cancellation, and magnetic dipole asymptotic limits.',
    readingTimeMinutes: 24,
    weightage: 'Critical',
    prerequisites: ['Biot-Savart Law', 'Rotational Symmetry', 'Definite Integrals'],
    learningOutcomes: [
      'Prove by symmetry that transverse components of dB integrate to zero around a circular loop',
      'Derive the exact axial magnetic field formula B(x) = mu_0 N I R^2 / [2(R^2 + x^2)^(3/2)]',
      'Obtain the center field B(0) = mu_0 N I / (2R) and general circular arc field formula',
      'Demonstrate that the far-field limit behaves identically to an axial magnetic dipole'
    ]
  },
  {
    id: 'amperes-circuital-law',
    number: 5,
    title: 'Ampere’s Circuital Law',
    subtitle: 'Magnetic circulation line integrals, Amperian loop symmetry, and interior/exterior conductor fields.',
    readingTimeMinutes: 23,
    weightage: 'High',
    prerequisites: ['Line Integrals', 'Current Density J', 'Biot-Savart Superposition'],
    learningOutcomes: [
      'State Ampere’s circuital law and define the right-hand sign convention for enclosed current',
      'Derive the magnetic field of an infinite straight conductor using circular Amperian loops',
      'Calculate the magnetic field inside and outside a solid cylindrical wire carrying uniform current',
      'Recognize why the circulation integral requires high geometrical symmetry to compute B analytically'
    ]
  },
  {
    id: 'solenoid-magnetic-field',
    number: 6,
    title: 'The Solenoid and Its Magnetic Field',
    subtitle: 'Helical winding superposition, internal uniform field derivation, and finite end effects.',
    readingTimeMinutes: 22,
    weightage: 'High',
    prerequisites: ['Ampere’s Circuital Law', 'Circular Loop Fields', 'Magnetic Flux'],
    learningOutcomes: [
      'Explain how the vector superposition of adjacent circular turns produces an axial uniform internal field',
      'Apply a rectangular Amperian loop to rigorously derive B = mu_0 n I for an ideal long solenoid',
      'Contrast the internal uniform field with the vanishing external field of an ideal solenoid',
      'Analyze the end field reduction B_end = (1/2) mu_0 n I for a semi-infinite solenoid'
    ]
  },
  {
    id: 'parallel-currents-ampere',
    number: 7,
    title: 'Force Between Parallel Currents and the Ampere',
    subtitle: 'Mutual Lorentz interactions, parallel attraction, antiparallel repulsion, and the 2019 SI definition of the ampere.',
    readingTimeMinutes: 22,
    weightage: 'High',
    prerequisites: ['Lorentz Wire Force', 'Straight Wire Magnetic Field', 'Newton’s Third Law'],
    learningOutcomes: [
      'Derive the mutual magnetic force per unit length F/L = (mu_0 I_1 I_2) / (2pi d)',
      'Explain physically why like currents attract whereas like electric charges repel',
      'Verify Newton’s third law symmetry for mutual forces between unequal currents',
      'State accurately the modern 2019 SI definition of the ampere based on fixed elementary charge e'
    ]
  },
  {
    id: 'torque-current-loop',
    number: 8,
    title: 'Torque on a Current Loop in a Magnetic Field',
    subtitle: 'Planar loop force couples, area vectors, couple moments, and electric motor fundamentals.',
    readingTimeMinutes: 23,
    weightage: 'High',
    prerequisites: ['Torque and Couple', 'Area Vectors', 'Cross Product'],
    learningOutcomes: [
      'Prove that the net translational force on any planar closed current loop in a uniform B-field is zero',
      'Derive the torque expression tau = N I A B sin(theta) and vector relation tau = mu x B',
      'Define the area vector orientation using the right-hand grip rule',
      'Determine stable and unstable equilibrium orientations and calculate magnetic potential energy U = -mu . B'
    ]
  },
  {
    id: 'magnetic-dipole-moment',
    number: 9,
    title: 'Magnetic Dipole and Magnetic Dipole Moment',
    subtitle: 'Planar current loops as dipoles, atomic electron orbits, Bohr magneton, and potential energy landscapes.',
    readingTimeMinutes: 24,
    weightage: 'High',
    prerequisites: ['Torque on Loop', 'Electric Dipole Analogy', 'Orbital Angular Momentum'],
    learningOutcomes: [
      'Define the magnetic dipole moment vector mu = N I A n_hat and its SI units (A m^2 or J/T)',
      'Demonstrate the exact mathematical correspondence between magnetic and electrostatic dipoles',
      'Derive the orbital magnetic moment of a hydrogenic electron mu_l = (e / 2m_e) L',
      'Calculate the Bohr magneton mu_B = e hbar / (2m_e) and describe dipole behavior in non-uniform fields'
    ]
  },
  {
    id: 'moving-coil-galvanometer',
    number: 10,
    title: 'Moving Coil Galvanometer',
    subtitle: 'Radial magnetic fields, linear torsional equilibrium, current/voltage sensitivity, and meter conversions.',
    readingTimeMinutes: 27,
    weightage: 'Critical',
    prerequisites: ['Current Loop Torque', 'Torsional Restoring Springs', 'Parallel & Series Resistances'],
    learningOutcomes: [
      'Explain the role of cylindrical soft iron cores and concave pole pieces in generating a radial field',
      'Derive the linear equilibrium equation theta = (N A B / k) I for the moving coil galvanometer',
      'Define current sensitivity S_i and voltage sensitivity S_v, explaining why doubling turns does not change S_v',
      'Calculate exact shunt resistance S for ammeters and series resistance R_s for voltmeters'
    ]
  }
];

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  variables: string;
  units: string;
  category: 'Lorentz Force' | 'Biot-Savart & Loops' | 'Ampere & Solenoids' | 'Dipoles & Meters';
}

export const FORMULAS: FormulaItem[] = [
  {
    id: 'f-lorentz-charge',
    name: 'Lorentz Force on a Point Charge',
    latex: '\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})',
    variables: 'q = \\text{charge, } \\vec{E} = \\text{electric field, } \\vec{v} = \\text{velocity, } \\vec{B} = \\text{magnetic field}',
    units: '\\text{N (Newtons)}',
    category: 'Lorentz Force'
  },
  {
    id: 'f-lorentz-magnitude',
    name: 'Magnetic Force Magnitude',
    latex: 'F_B = |q| v B \\sin\\theta',
    variables: 'q = \\text{charge, } v = \\text{speed, } B = \\text{magnetic field, } \\theta = \\text{angle between } \\vec{v} \\text{ and } \\vec{B}',
    units: '\\text{N (Newtons)}',
    category: 'Lorentz Force'
  },
  {
    id: 'f-wire-force',
    name: 'Magnetic Force on Current Wire',
    latex: '\\vec{F} = I(\\vec{L} \\times \\vec{B})',
    variables: 'I = \\text{current, } \\vec{L} = \\text{length vector along current, } \\vec{B} = \\text{uniform magnetic field}',
    units: '\\text{N (Newtons)}',
    category: 'Lorentz Force'
  },
  {
    id: 'f-cyclotron-radius',
    name: 'Radius of Circular Magnetic Orbit',
    latex: 'r = \\frac{m v_\\perp}{|q|B} = \\frac{p_\\perp}{|q|B} = \\frac{\\sqrt{2mK_\\perp}}{|q|B}',
    variables: 'm = \\text{mass, } v_\\perp = \\text{perpendicular speed, } q = \\text{charge, } B = \\text{field}',
    units: '\\text{m (metres)}',
    category: 'Lorentz Force'
  },
  {
    id: 'f-cyclotron-freq',
    name: 'Cyclotron Frequency & Time Period',
    latex: 'f_c = \\frac{|q|B}{2\\pi m}, \\quad T = \\frac{2\\pi m}{|q|B}',
    variables: 'q = \\text{charge, } B = \\text{field, } m = \\text{mass}',
    units: '\\text{Hz (frequency), s (period)}',
    category: 'Lorentz Force'
  },
  {
    id: 'f-helix-pitch',
    name: 'Pitch of Helical Path',
    latex: 'p = v_\\parallel T = \\frac{2\\pi m v \\cos\\theta}{|q|B}',
    variables: 'v_\\parallel = \\text{parallel speed component, } T = \\text{time period}',
    units: '\\text{m (metres)}',
    category: 'Lorentz Force'
  },
  {
    id: 'f-biot-savart',
    name: 'Biot–Savart Differential Law',
    latex: 'd\\vec{B} = \\frac{\\mu_0}{4\\pi} \\frac{I (d\\vec{\\ell} \\times \\hat{r})}{r^2}',
    variables: 'I = \\text{current, } d\\vec{\\ell} = \\text{current element vector, } \\hat{r} = \\text{unit displacement vector}',
    units: '\\text{T (Tesla)}',
    category: 'Biot-Savart & Loops'
  },
  {
    id: 'f-straight-wire-finite',
    name: 'Magnetic Field of Straight Conductor',
    latex: 'B = \\frac{\\mu_0 I}{4\\pi R}(\\sin\\alpha + \\sin\\beta)',
    variables: 'I = \\text{current, } R = \\text{perpendicular distance, } \\alpha, \\beta = \\text{subtended endpoint angles}',
    units: '\\text{T (Tesla)}',
    category: 'Biot-Savart & Loops'
  },
  {
    id: 'f-infinite-wire',
    name: 'Infinite Straight Wire Field',
    latex: 'B = \\frac{\\mu_0 I}{2\\pi R}',
    variables: 'I = \\text{current, } R = \\text{radial distance from wire}',
    units: '\\text{T (Tesla)}',
    category: 'Biot-Savart & Loops'
  },
  {
    id: 'f-loop-axis',
    name: 'Circular Loop Axial Magnetic Field',
    latex: 'B(x) = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}',
    variables: 'N = \\text{turns, } I = \\text{current, } R = \\text{loop radius, } x = \\text{axial distance from center}',
    units: '\\text{T (Tesla)}',
    category: 'Biot-Savart & Loops'
  },
  {
    id: 'f-loop-center',
    name: 'Circular Loop Center Field',
    latex: 'B(0) = \\frac{\\mu_0 N I}{2R}',
    variables: 'N = \\text{turns, } I = \\text{current, } R = \\text{loop radius}',
    units: '\\text{T (Tesla)}',
    category: 'Biot-Savart & Loops'
  },
  {
    id: 'f-amperes-law',
    name: 'Ampere’s Circuital Law',
    latex: '\\oint \\vec{B} \\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enclosed}}',
    variables: '\\vec{B} = \\text{magnetic field, } d\\vec{\\ell} = \\text{path element, } I_{\\text{enclosed}} = \\text{net enclosed current}',
    units: '\\text{T}\\cdot\\text{m}',
    category: 'Ampere & Solenoids'
  },
  {
    id: 'f-solenoid-ideal',
    name: 'Ideal Solenoid Internal Field',
    latex: 'B = \\mu_0 n I = \\mu_0 \\frac{N}{L} I',
    variables: 'n = \\text{turn density (turns/m), } N = \\text{total turns, } L = \\text{length, } I = \\text{current}',
    units: '\\text{T (Tesla)}',
    category: 'Ampere & Solenoids'
  },
  {
    id: 'f-parallel-wires',
    name: 'Force Between Parallel Currents',
    latex: '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}',
    variables: 'I_1, I_2 = \\text{currents, } d = \\text{separation, } F/L = \\text{force per unit length}',
    units: '\\text{N/m}',
    category: 'Ampere & Solenoids'
  },
  {
    id: 'f-loop-torque',
    name: 'Torque on a Current Loop',
    latex: '\\vec{\\tau} = \\vec{\\mu} \\times \\vec{B}, \\quad \\tau = N I A B \\sin\\theta',
    variables: '\\vec{\\mu} = N I \\vec{A} = \\text{magnetic dipole moment, } \\vec{B} = \\text{field, } \\theta = \\text{angle between } \\vec{A} \\text{ and } \\vec{B}',
    units: '\\text{N}\\cdot\\text{m}',
    category: 'Dipoles & Meters'
  },
  {
    id: 'f-dipole-energy',
    name: 'Magnetic Potential Energy of Dipole',
    latex: 'U = -\\vec{\\mu} \\cdot \\vec{B} = -\\mu B \\cos\\theta',
    variables: '\\mu = \\text{dipole moment, } B = \\text{field, } \\theta = \\text{orientation angle}',
    units: '\\text{J (Joules)}',
    category: 'Dipoles & Meters'
  },
  {
    id: 'f-bohr-magneton',
    name: 'Bohr Magneton',
    latex: '\\mu_B = \\frac{e \\hbar}{2 m_e} \\approx 9.274 \\times 10^{-24} \\text{ A}\\cdot\\text{m}^2',
    variables: 'e = \\text{elementary charge, } \\hbar = h/(2\\pi), m_e = \\text{electron mass}',
    units: '\\text{A}\\cdot\\text{m}^2 \\text{ or J/T}',
    category: 'Dipoles & Meters'
  },
  {
    id: 'f-galvanometer-deflection',
    name: 'Galvanometer Equilibrium Deflection',
    latex: '\\theta = \\left(\\frac{N A B}{k}\\right) I, \\quad S_i = \\frac{\\theta}{I} = \\frac{N A B}{k}',
    variables: 'N = \\text{turns, } A = \\text{area, } B = \\text{radial field, } k = \\text{torsional constant, } S_i = \\text{current sensitivity}',
    units: '\\text{rad/A or div/A}',
    category: 'Dipoles & Meters'
  },
  {
    id: 'f-galvanometer-ammeter',
    name: 'Ammeter Shunt Resistance',
    latex: 'S = \\frac{I_g G}{I - I_g}',
    variables: 'I_g = \\text{galvanometer full scale current, } G = \\text{coil resistance, } I = \\text{target full scale current}',
    units: '\\Omega \\text{ (Ohms)}',
    category: 'Dipoles & Meters'
  },
  {
    id: 'f-galvanometer-voltmeter',
    name: 'Voltmeter Series Resistance',
    latex: 'R_s = \\frac{V}{I_g} - G',
    variables: 'V = \\text{target voltage range, } I_g = \\text{galvanometer full scale current, } G = \\text{coil resistance}',
    units: '\\Omega \\text{ (Ohms)}',
    category: 'Dipoles & Meters'
  }
];

export interface PracticeQuestion {
  id: string;
  topicId: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'mc-q1',
    topicId: 'magnetic-force-lorentz',
    difficulty: 'Medium',
    question: 'A proton and an alpha particle enter a uniform magnetic field with equal kinetic energies at right angles to the field lines. What is the ratio of their orbital radii $r_p / r_\\alpha$?',
    options: ['1 : 1', '1 : 2', '2 : 1', '1 : 4'],
    correctAnswerIndex: 0,
    explanation: 'The orbital radius in terms of kinetic energy is $r = \\frac{\\sqrt{2mK}}{qB}$. Since kinetic energies $K$ and magnetic field $B$ are equal, $r \\propto \\frac{\\sqrt{m}}{q}$. For a proton, $m_p = m, q_p = e$, so $\\frac{\\sqrt{m_p}}{q_p} = \\frac{\\sqrt{m}}{e}$. For an alpha particle, $m_\\alpha = 4m, q_\\alpha = 2e$, so $\\frac{\\sqrt{m_\\alpha}}{q_\\alpha} = \\frac{\\sqrt{4m}}{2e} = \\frac{2\\sqrt{m}}{2e} = \\frac{\\sqrt{m}}{e}$. The ratio is therefore $1 : 1$.'
  },
  {
    id: 'mc-q2',
    topicId: 'charged-particle-motion',
    difficulty: 'Easy',
    question: 'A charged particle enters a uniform magnetic field with its velocity inclined at $60^\\circ$ to the direction of $\\vec{B}$. Which of the following statements is correct regarding the work done by the magnetic force?',
    options: [
      'Positive work is done along the parallel component of velocity.',
      'Negative work is done along the perpendicular component of velocity.',
      'The net work done on the particle is strictly zero at all times.',
      'Work done depends on the charge magnitude and pitch of the helix.'
    ],
    correctAnswerIndex: 2,
    explanation: 'The instantaneous magnetic force is $\\vec{F}_B = q(\\vec{v} \\times \\vec{B})$, which is always perpendicular to the velocity vector $\\vec{v}$ at every instant ($(\\vec{v} \\times \\vec{B}) \\cdot \\vec{v} = 0$). Therefore, instantaneous power $P = \\vec{F}_B \\cdot \\vec{v} = 0$, and the work done over any displacement is strictly zero.'
  },
  {
    id: 'mc-q3',
    topicId: 'circular-loop-axis-field',
    difficulty: 'Medium',
    question: 'At what distance $x$ along the axis of a circular current loop of radius $R$ is the magnetic field equal to $\\frac{1}{8}$ of its value at the center of the loop?',
    options: ['$x = R$', '$x = \\sqrt{3}R$', '$x = 2R$', '$x = 3R$'],
    correctAnswerIndex: 1,
    explanation: 'The axial field is $B(x) = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}$ and at center $B(0) = \\frac{\\mu_0 I}{2R}$. Given $B(x) = \\frac{1}{8} B(0)$, we have $\\frac{R^2}{(R^2 + x^2)^{3/2}} = \\frac{1}{8R} \\implies (R^2 + x^2)^{3/2} = 8 R^3 = (2R)^3$. Taking the $2/3$ power yields $R^2 + x^2 = (2R)^2 = 4R^2 \\implies x^2 = 3R^2 \\implies x = \\sqrt{3}R$.'
  },
  {
    id: 'mc-q4',
    topicId: 'parallel-currents-ampere',
    difficulty: 'Medium',
    question: 'Two long, parallel straight wires separated by $10\\text{ cm}$ carry currents of $4.0\\text{ A}$ and $6.0\\text{ A}$ in opposite directions. What is the nature and magnitude of the magnetic force per unit length between them?',
    options: [
      'Repulsive, $4.8 \\times 10^{-5}\\text{ N/m}$',
      'Attractive, $4.8 \\times 10^{-5}\\text{ N/m}$',
      'Repulsive, $2.4 \\times 10^{-5}\\text{ N/m}$',
      'Attractive, $2.4 \\times 10^{-5}\\text{ N/m}$'
    ],
    correctAnswerIndex: 0,
    explanation: 'Antiparallel currents repel each other. The force per unit length is $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{(4\\pi \\times 10^{-7})(4.0)(6.0)}{2\\pi (0.10)} = 2 \\times 10^{-7} \\times \\frac{24}{0.10} = 4.8 \\times 10^{-5}\\text{ N/m}$.'
  },
  {
    id: 'mc-q5',
    topicId: 'moving-coil-galvanometer',
    difficulty: 'Hard',
    question: 'A galvanometer of resistance $50\\ \\Omega$ gives a full-scale deflection for a current of $2.0\\text{ mA}$. To convert it into an ammeter reading up to $10.0\\text{ A}$, what shunt resistance is required?',
    options: ['$0.0100\\ \\Omega$', '$0.0050\\ \\Omega$', '$0.0200\\ \\Omega$', '$0.0500\\ \\Omega$'],
    correctAnswerIndex: 0,
    explanation: 'The shunt resistance formula is $S = \\frac{I_g G}{I - I_g}$. Here $I_g = 2.0\\text{ mA} = 0.002\\text{ A}$, $G = 50\\ \\Omega$, and $I = 10.0\\text{ A}$. $I - I_g = 10.0 - 0.002 = 9.998\\text{ A} \\approx 10.0\\text{ A}$. Thus $S = \\frac{0.002 \\times 50}{9.998} = \\frac{0.100}{9.998} \\approx 0.0100\\ \\Omega$.'
  }
];
