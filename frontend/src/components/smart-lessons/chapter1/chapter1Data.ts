/**
 * Physics Chapter 1: Units, Measurements and Error Analysis
 * Comprehensive data model covering 6 structured concepts,
 * KaTeX formulas, verified IISER IAT PYQs, solved examples, and revision notes.
 */

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  rawText: string;
  variables: { symbol: string; meaning: string }[];
  whenToApply: string;
  note?: string;
}

export interface SolvedExampleItem {
  id: string;
  title: string;
  examTag?: string;
  problem: string;
  given: string[];
  formula: string;
  substitution: string;
  answer: string;
  explanation: string;
}

export interface ExamTipItem {
  type: 'tip' | 'mistake' | 'remember';
  title: string;
  content: string;
}

export interface ConceptCheckQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ConceptData {
  id: number;
  slug: string;
  title: string;
  shortTitle?: string;
  duration: string;
  summary: string;
  introduction: string;
  theoryParagraphs: {
    heading: string;
    content: string;
  }[];
  formulas: FormulaItem[];
  solvedExamples: SolvedExampleItem[];
  tips: ExamTipItem[];
  conceptChecks: ConceptCheckQuestion[];
  hasInteractiveWidget?: 'sigfig' | 'vernier' | 'screw_gauge' | 'error_prop' | 'si_matrix' | 'dimensions';
}

export interface PracticeQuestion {
  id: string;
  number: number;
  category: 'conceptual' | 'numerical' | 'pyq' | 'challenger';
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'IAT Standard';
  topic: string;
  examProvenance?: string; // e.g. "IISER IAT 2023", "IISER IAT 2022"
  statement: string;
  latexStatement?: string;
  options: string[];
  correctIndex: number;
  solutionFormula?: string;
  solutionExplanation: string;
}

export interface ChapterMeta {
  subject: string;
  chapterNumber: number;
  title: string;
  description: string;
  weightage: 'High' | 'Medium' | 'Low';
  weightageLabel: string;
  revisionTime: string;
  examImportance: string;
  yearlyQuestions: string;
  totalConcepts: number;
}

export const CHAPTER_META: ChapterMeta = {
  subject: 'Physics',
  chapterNumber: 1,
  title: 'Units and Measurements',
  description: 'Master SI units, significant figures, dimensional analysis, measurement errors & propagation, and experimental instruments for IISER IAT.',
  weightage: 'High',
  weightageLabel: 'High Weightage',
  revisionTime: '35 min',
  examImportance: '1–2 Questions in IAT every year (High Yield)',
  yearlyQuestions: '1–2 Qs in IAT every year',
  totalConcepts: 7,
};

export const LEARNING_OUTCOMES = [
  '7 SI base units, definitions, CIPM 2019 redefinitions & 2 supplementary units',
  'Significant figures counting, NCERT rounding rules, and arithmetic calculation precision',
  'Dimensions of physical quantities and the seven base dimensions [L, M, T, I, Θ, N, J]',
  'Dimensional formulae, dimensional equations, and deriving dimensions of universal constants',
  'Dimensional analysis applications: equation consistency, formula derivation, unit conversions & limitations',
  'Accuracy vs precision, systematic & random errors, and error propagation across sums, products, quotients & powers',
  'Least count, zero errors, and corrected readings of Vernier Callipers and Screw Gauges'
];

export const CONCEPTS: ConceptData[] = [
  // ── Concept 1 ─────────────────────────────────────────────────────────────
  {
    id: 1,
    slug: 'the-international-system-of-units-si',
    title: 'The International System of Units (SI)',
    shortTitle: 'SI Units',
    duration: '18 min',
    summary: 'The 7 SI base units, 2019 CIPM quantum definitions, derived units coherence, prefix powers, and rigorous scientific writing rules for IISER IAT.',
    introduction: 'In 1960, the 11th General Conference on Weights and Measures (CGPM) recommended the International System of Units (Le Système International d\'Unités, abbreviated SI). In 2019, SI underwent its historic overhaul: all base units are now anchored to invariant fundamental physical constants of the universe.',
    theoryParagraphs: [
      {
        heading: 'The 7 Base Physical Quantities and SI Units',
        content: 'The 7 SI base units are: Length (meter, m), Mass (kilogram, kg), Time (second, s), Electric Current (ampere, A), Thermodynamic Temperature (kelvin, K), Amount of Substance (mole, mol), and Luminous Intensity (candela, cd). Each is defined through exact fixed values of fundamental constants: c, h, e, k, N_A, Δν_Cs, and K_cd.'
      },
      {
        heading: 'Supplementary Units: Radian and Steradian',
        content: 'Two special geometric quantities possess units in SI but have zero physical dimensions ([M⁰ L⁰ T⁰]): (1) Plane Angle (radian, rad), defined as the ratio of arc length to radius θ = s/r; and (2) Solid Angle (steradian, sr), defined as intercepted area to radius squared Ω = A/r². Full circular plane angle = 2π rad; full spherical solid angle = 4π sr.'
      },
      {
        heading: 'Astronomical and Practical Length Units',
        content: 'For large astrophysical scales: 1 Astronomical Unit (1 AU = 1.496 × 10¹¹ m, mean Earth-Sun distance); 1 Light Year (1 ly = 9.46 × 10¹⁵ m, distance light travels in 1 Julian year); 1 Parsec (1 pc = 3.08 × 10¹⁶ m ≈ 3.26 ly, distance at which 1 AU subtends an angle of 1 arcsecond).'
      }
    ],
    formulas: [
      {
        id: 'f2_1',
        name: 'Plane Angle Definition',
        latex: '\\theta = \\frac{s}{r} \\quad \\text{[rad]}',
        rawText: 'theta = s / r (rad)',
        variables: [
          { symbol: 'θ', meaning: 'Plane angle in radians' },
          { symbol: 's', meaning: 'Arc length' },
          { symbol: 'r', meaning: 'Radius of circle' }
        ],
        whenToApply: 'Use for circular kinematics, planetary parallax, and angular width calculations.'
      },
      {
        id: 'f2_2',
        name: 'Solid Angle Definition',
        latex: '\\Omega = \\frac{A}{r^2} \\quad \\text{[sr]}',
        rawText: 'Omega = A / r^2 (sr)',
        variables: [
          { symbol: 'Ω', meaning: 'Solid angle in steradians' },
          { symbol: 'A', meaning: 'Intercepted spherical surface area' },
          { symbol: 'r', meaning: 'Radius of sphere' }
        ],
        whenToApply: 'Use in Gauss\'s Law flux through surfaces, photometry, and radiation emission.'
      },
      {
        id: 'f2_3',
        name: 'Angular Conversion Constants',
        latex: '1^\\circ = \\frac{\\pi}{180}\\text{ rad} \\approx 1.745 \\times 10^{-2}\\text{ rad}, \\quad 1\'\' \\approx 4.848 \\times 10^{-6}\\text{ rad}',
        rawText: '1 deg = pi/180 rad = 1.745e-2 rad; 1 arcsec = 4.848e-6 rad',
        variables: [
          { symbol: '1°', meaning: 'Degree of arc (1/360th circle)' },
          { symbol: '1\'\'', meaning: 'Arcsecond (1/3600th degree)' }
        ],
        whenToApply: 'Essential in stellar parallax and telescopic resolution problems in IAT.'
      }
    ],
    solvedExamples: [
      {
        id: 'se2_1',
        title: 'Stellar Parallax Calculation for Alpha Centauri',
        examTag: 'Astronomical Application',
        problem: 'The parallax angle of a distant star measured from opposite ends of Earth\'s orbital baseline (baseline b = 2 AU) is θ = 1.5 arcseconds. Calculate the distance of the star in meters and in parsecs.',
        given: [
          'Orbital baseline b = 2 AU = 2 × 1.496 × 10¹¹ m = 2.992 × 10¹¹ m',
          'Parallax angle θ = 1.5\'\' = 1.5 × (4.848 × 10⁻⁶ rad) = 7.272 × 10⁻⁶ rad'
        ],
        formula: 'd = \\frac{b}{\\theta}',
        substitution: 'd = \\frac{2.992 \\times 10^{11}\\text{ m}}{7.272 \\times 10^{-6}\\text{ rad}} \\approx 4.11 \\times 10^{16}\\text{ m}',
        answer: 'd \\approx 4.11 \\times 10^{16}\\text{ m} \\approx 1.33\\text{ pc}',
        explanation: 'Since 1 pc corresponds to 1 AU subtending 1\'\', a baseline of 2 AU with 1.5\'\' gives distance = 2 / 1.5 = 1.33 pc.'
      }
    ],
    tips: [
      {
        type: 'tip',
        title: 'IISER IAT Tip',
        content: 'Remember the crucial distinction: A unitless quantity is ALWAYS dimensionless. But a dimensionless quantity is NOT necessarily unitless! (e.g. Radian and Steradian are dimensionless but have units).'
      },
      {
        type: 'mistake',
        title: 'Common Mistake',
        content: 'Confusing 1 light year (distance: ~9.46 × 10¹⁵ m) with time! IISER IAT often uses "light year" in multiple-choice questions to trap hurried students into choosing time.'
      },
      {
        type: 'remember',
        title: 'Remember This',
        content: 'Under the 2019 SI redefinition, the kilogram is no longer defined by the prototype Pt-Ir cylinder in Paris; it is defined by fixing the numerical value of Planck\'s constant h to exactly 6.62607015 × 10⁻³⁴ J·s.'
      }
    ],
    conceptChecks: [
      {
        id: 'cc2_1',
        question: 'Which pair of quantities have units in SI but are completely dimensionless?',
        options: ['Frequency and Angular velocity', 'Plane angle and Solid angle', 'Strain and Refractive index', 'Relative density and Dielectric constant'],
        correctIndex: 1,
        explanation: 'Plane angle (radian) and Solid angle (steradian) are ratios of lengths and areas respectively, making them dimensionless [M⁰ L⁰ T⁰], yet they have designated SI units.'
      },
      {
        id: 'cc2_2',
        question: '1 Parsec is defined as the distance at which an arc of length 1 AU subtends an angle of:',
        options: ['1 radian', '1 degree', '1 minute of arc', '1 second of arc'],
        correctIndex: 3,
        explanation: 'By astronomical definition, parallax-second (parsec) is the distance from which the semi-major axis of Earth\'s orbit (1 AU) subtends an angle of exactly 1 arcsecond (1\'\').'
      }
    ]
  },

  // ── Concept 2 ─────────────────────────────────────────────────────────────
  {
    id: 2,
    slug: 'significant-figures',
    title: 'Significant Figures',
    shortTitle: 'Sig Figures',
    duration: '15 min',
    summary: 'Rules for counting significant digits, arithmetic rounding rules, and distinguishing accuracy from precision.',
    introduction: 'Every experimental measurement in science entails an inherent degree of uncertainty. Significant figures represent all the reliably known digits in a measured quantity plus the first uncertain digit.',
    theoryParagraphs: [
      {
        heading: 'Accuracy vs Precision: The Target Analogy',
        content: 'Accuracy reflects how close a measured value is to the true or accepted standard value of the physical quantity (affected predominantly by systematic errors). Precision indicates the resolution, degree of detail, and reproducibility among repeated measurements regardless of whether they match the true value (limited by instrument least count).'
      },
      {
        heading: '5 Golden Rules for Counting Significant Figures',
        content: '1. All non-zero digits are significant (e.g. 149.8 has 4 sig figs).\n2. Zeros between non-zero digits are always significant (e.g. 3004 has 4 sig figs).\n3. Leading zeros before the first non-zero digit are NEVER significant (e.g. 0.0045 has 2 sig figs).\n4. Trailing zeros in a number containing a decimal point ARE significant (e.g. 3.500 has 4 sig figs; 0.0200 has 3 sig figs).\n5. Trailing zeros in an integer without a decimal point are ambiguous and generally not significant (e.g. 4500 has 2 sig figs unless written as 4.500 × 10³).'
      },
      {
        heading: 'Arithmetic Operations: Rounding Rules',
        content: '• Addition & Subtraction: The final result must have no more decimal places than the measurement with the fewest decimal places (e.g., 12.11 + 18.0 + 1.012 = 31.122 → 31.1).\n• Multiplication & Division: The final result must contain only as many significant figures as the factor with the fewest significant figures (e.g., 4.2 × 3.1415 = 13.1943 → 13, two sig figs).'
      }
    ],
    formulas: [
      {
        id: 'f3_1',
        name: 'Addition/Subtraction Rounding Rule',
        latex: '\\text{Decimal Places in Result} = \\min(\\text{decimal places of operands})',
        rawText: 'Decimal places in result = min(decimal places of operands)',
        variables: [
          { symbol: 'min(...)', meaning: 'Fewest decimal places among all numbers being summed or subtracted' }
        ],
        whenToApply: 'Use when combining linear measurements, masses, or temperatures.'
      },
      {
        id: 'f3_2',
        name: 'Multiplication/Division Rounding Rule',
        latex: '\\text{Sig Figs in Result} = \\min(\\text{sig figs of operands})',
        rawText: 'Sig figs in result = min(sig figs of operands)',
        variables: [
          { symbol: 'min(...)', meaning: 'Fewest total significant digits among all factors' }
        ],
        whenToApply: 'Use when calculating density (m/V), area (l × b), kinetic energy, or pressure.'
      }
    ],
    solvedExamples: [
      {
        id: 'se3_1',
        title: 'Significant Figures in Addition and Subtraction',
        examTag: 'NCERT / IAT Standard',
        problem: 'Subtract 0.0099 m from 9.99 m and express the answer to the correct number of significant figures.',
        given: [
          'Value 1: 9.99 m (2 decimal places, 3 significant figures)',
          'Value 2: 0.0099 m (4 decimal places, 2 significant figures)'
        ],
        formula: '\\text{Result} = 9.99\\text{ m} - 0.0099\\text{ m} = 9.9801\\text{ m}',
        substitution: '\\text{Rounded to fewest decimal places (2 decimal places)} = 9.98\\text{ m}',
        answer: '9.98\\text{ m}',
        explanation: 'In subtraction, the rule of decimal places applies. 9.99 has 2 decimal places, while 0.0099 has 4 decimal places. The answer must be rounded to 2 decimal places: 9.9801 → 9.98 m (which has 3 significant figures).'
      }
    ],
    tips: [
      {
        type: 'tip',
        title: 'IISER IAT Tip',
        content: 'Exact defined integers and physical counting factors (e.g., 2 in 2πr, or counting 10 oscillations) possess an infinite number of significant figures (∞). They never limit the significant figures of your calculated result!'
      },
      {
        type: 'mistake',
        title: 'Common Mistake',
        content: 'Applying the significant figures rule to addition/subtraction instead of the decimal places rule! In 100.1 + 0.002 = 100.102 → 100.1 (rounded to 1 decimal place, resulting in 4 sig figs, even though 0.002 had only 1 sig fig).'
      },
      {
        type: 'remember',
        title: 'Remember This',
        content: 'Always retain at least one extra guard digit during intermediate calculations, and round off only at the very final step to avoid compounding rounding errors.'
      }
    ],
    conceptChecks: [
      {
        id: 'cc3_1',
        question: 'How many significant figures are in the numbers 0.007020 and 5.00 × 10⁴ respectively?',
        options: ['4 and 3', '2 and 1', '3 and 3', '4 and 5'],
        correctIndex: 0,
        explanation: 'In 0.007020, leading zeros are not significant, but the zeros between and after the decimal are significant: 7, 0, 2, 0 (4 sig figs). In 5.00 × 10⁴, trailing zeros after decimal count: 5, 0, 0 (3 sig figs).'
      },
      {
        id: 'cc3_2',
        question: 'A rectangular sheet has length 1.52 m and breadth 0.2 m. The area of the sheet to appropriate significant figures is:',
        options: ['0.304 m²', '0.30 m²', '0.3 m²', '0.3040 m²'],
        correctIndex: 2,
        explanation: 'Multiplication rule: Area = 1.52 × 0.2 = 0.304 m². Since 0.2 has only 1 significant figure, the result must be rounded to 1 significant figure: 0.3 m².'
      }
    ],
    hasInteractiveWidget: 'sigfig'
  },

  // ── Concept 3 ─────────────────────────────────────────────────────────────
  {
    id: 3,
    slug: 'dimensions-of-physical-quantities',
    title: 'Dimensions of Physical Quantities',
    shortTitle: 'Dimensions',
    duration: '12 min',
    summary: 'Base dimensions [L, M, T, I, Θ, N, J], derived dimensions, dimensionless quantities, and quantities with identical dimensions.',
    introduction: 'Dimensions are the powers (exponents) to which fundamental base quantities must be raised to represent a physical quantity. Dimensional notation reveals the fundamental composition of physical reality independent of numerical magnitude.',
    theoryParagraphs: [
      {
        heading: 'Principle of Homogeneity of Dimensions',
        content: 'According to this fundamental physical principle, a mathematical equation is dimensionally valid if and only if every additive term on both the Left-Hand Side (LHS) and Right-Hand Side (RHS) has identical dimensions: [A + B = C] necessitates [A] = [B] = [C]. You can never add kilograms to seconds or subtract meters from newtons.'
      },
      {
        heading: 'Three Primary Applications of Dimensional Analysis',
        content: '1. Checking the dimensional correctness of physical equations.\n2. Converting numerical values between different measurement systems.\n3. Deriving relational dependencies between physical quantities when the governing variables are known.'
      },
      {
        heading: 'Key Limitations of the Dimensional Method',
        content: 'Dimensional analysis has distinct boundaries: (1) It cannot calculate dimensionless proportionality constants (e.g., 2π, 1/2), (2) It fails to derive formulas containing trigonometric, exponential, or logarithmic functions, and (3) In mechanics with 3 base dimensions [M, L, T], it cannot deduce relations if a quantity depends on more than 3 independent variables.'
      }
    ],
    formulas: [
      {
        id: 'f4_1',
        name: 'Principle of Homogeneity',
        latex: '\\text{If } X = A \\pm B \\pm C, \\quad [X] = [A] = [B] = [C]',
        rawText: 'If X = A +/- B, [X] = [A] = [B]',
        variables: [
          { symbol: '[X]', meaning: 'Dimensional formula of quantity X' },
          { symbol: '[A], [B]', meaning: 'Dimensional formulas of additive terms' }
        ],
        whenToApply: 'Use to determine unknown constants in empirical equations (e.g. van der Waals equation).'
      },
      {
        id: 'f4_2',
        name: 'Electromagnetic Time Constants',
        latex: '[RC] = [\\tau] = [T], \\quad \\left[\\frac{L}{R}\\right] = [T], \\quad [\\sqrt{LC}] = [T]',
        rawText: '[RC] = [L/R] = [sqrt(LC)] = [T]',
        variables: [
          { symbol: 'R', meaning: 'Resistance [M L² T⁻³ A⁻²]' },
          { symbol: 'C', meaning: 'Capacitance [M⁻¹ L⁻² T⁴ A²]' },
          { symbol: 'L', meaning: 'Inductance [M L² T⁻² A⁻²]' }
        ],
        whenToApply: 'High-frequency IAT shortcut for transient circuit equations and resonance dimensional matching.'
      },
      {
        id: 'f4_3',
        name: 'Speed of Light in Vacuum Identity',
        latex: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\implies [\\mu_0 \\varepsilon_0] = [L^{-2} T^2]',
        rawText: 'c = 1 / sqrt(mu0 * eps0) => [mu0 * eps0] = [L^-2 T^2]',
        variables: [
          { symbol: 'μ₀', meaning: 'Permeability of free space' },
          { symbol: 'ε₀', meaning: 'Permittivity of free space' },
          { symbol: 'c', meaning: 'Speed of light [L T⁻¹]' }
        ],
        whenToApply: 'Use when evaluating electrodynamic combinations of dielectric and magnetic constants.'
      },
      {
        id: 'f4_4',
        name: 'Planck\'s Constant & Quantum Energy',
        latex: 'E = h\\nu = \\frac{hc}{\\lambda} \\implies [h] = [M L^2 T^{-1}]',
        rawText: 'E = h * nu = hc / lambda => [h] = [M L^2 T^-1]',
        variables: [
          { symbol: 'E', meaning: 'Photon energy [M L² T⁻²]' },
          { symbol: 'ν', meaning: 'Frequency [T⁻¹]' },
          { symbol: 'h', meaning: 'Planck\'s constant (shared dimension with Angular Momentum L)' }
        ],
        whenToApply: 'Fundamental quantum relation tested extensively in IAT dimensional analysis problems.'
      },
      {
        id: 'f4_5',
        name: 'Newton\'s Law of Gravitation & Gravitational Constant G',
        latex: 'F = G \\frac{m_1 m_2}{r^2} \\implies [G] = [M^{-1} L^3 T^{-2}]',
        rawText: 'F = G * m1 * m2 / r^2 => [G] = [M^-1 L^3 T^-2]',
        variables: [
          { symbol: 'F', meaning: 'Gravitational attraction force [M L T⁻²]' },
          { symbol: 'm₁, m₂', meaning: 'Interacting masses [M]' },
          { symbol: 'r', meaning: 'Separation distance [L]' },
          { symbol: 'G', meaning: 'Gravitational constant (6.674 × 10⁻¹¹ N·m²/kg²)' }
        ],
        whenToApply: 'Frequent IAT problem for unit conversion (SI to CGS) and dimensional derivation.'
      }
    ],
    solvedExamples: [
      {
        id: 'se4_1',
        title: 'van der Waals Equation Constants a and b',
        examTag: 'IISER IAT Classic',
        problem: 'In the real gas van der Waals equation (P + a/V²)(V - b) = RT, where P is pressure, V is molar volume, and T is temperature, find the dimensional formulas of constants a and b.',
        given: [
          'Equation: (P + a/V²)(V - b) = RT',
          'Pressure [P] = [M L⁻¹ T⁻²]',
          'Volume [V] = [L³]'
        ],
        formula: '[b] = [V], \\quad \\left[\\frac{a}{V^2}\\right] = [P] \\implies [a] = [P][V]^2',
        substitution: '[b] = [L^3] \\\\ [a] = [M L^{-1} T^{-2}] \\times [L^3]^2 = [M L^{-1} T^{-2}][L^6]',
        answer: '[a] = [M L^5 T^{-2}], \\quad [b] = [L^3]',
        explanation: 'By the Principle of Homogeneity, b is subtracted from volume V, so [b] = [L³]. Similarly, a/V² is added to pressure P, so [a/V²] = [P], yielding [a] = [P][V²] = [M L⁵ T⁻²].'
      }
    ],
    tips: [
      {
        type: 'tip',
        title: 'IISER IAT Tip',
        content: 'Arguments of transcendental functions (angles in sin(kx - ωt), powers in e^(–αt), logs in ln(ax)) MUST be dimensionless! From this, immediately write [kx] = 1 ⟹ [k] = [L⁻¹] and [ωt] = 1 ⟹ [ω] = [T⁻¹].'
      },
      {
        type: 'mistake',
        title: 'Common Mistake',
        content: 'Assuming that because an equation is dimensionally correct, it is physically correct. A dimensionally correct equation may have wrong numerical constants (e.g. s = 2ut + 5at² is dimensionally homogeneous, but physically false).'
      },
      {
        type: 'remember',
        title: 'Remember This',
        content: 'The fine structure constant α = e² / (4πε₀ħc) ≈ 1/137 is a pure dimensionless number: [M⁰ L⁰ T⁰].'
      }
    ],
    conceptChecks: [
      {
        id: 'cc4_1',
        question: 'Which of the following combinations has the dimensional formula of Electrical Resistance?',
        options: ['[L / (R · C)]', '√(L / C)', '[C / L]', '[RC]'],
        correctIndex: 1,
        explanation: 'The characteristic impedance of an LC circuit is Z = √(L/C). Since [L] = [M L² T⁻² A⁻²] and [C] = [M⁻¹ L⁻² T⁴ A²], √(L/C) simplifies to [M L² T⁻³ A⁻²], which is the dimension of resistance (Ohms).'
      },
      {
        id: 'cc4_2',
        question: 'If the velocity of a particle depends on time as v = A t + B / (t + C), the dimensions of A, B, and C are respectively:',
        options: ['[L T⁻²], [L], [T]', '[L], [L T⁻¹], [T]', '[L T⁻²], [L T⁻¹], [T⁻¹]', '[L T], [L], [T]'],
        correctIndex: 0,
        explanation: 'In the denominator, C is added to time t, so [C] = [T]. Thus (t + C) has dimension [T]. The entire term B/(t + C) must equal velocity [L T⁻¹], so [B] = [L T⁻¹] × [T] = [L]. The term A t must equal velocity, so [A] = [L T⁻¹] / [T] = [L T⁻²].'
      }
    ]
  },

  // ── Concept 4 ─────────────────────────────────────────────────────────────
  {
    id: 4,
    slug: 'dimensional-formulae-and-equations',
    title: 'Dimensional Formulae and Dimensional Equations',
    shortTitle: 'Formulae',
    duration: '15 min',
    summary: 'Expressing physical quantities in [Mᵃ Lᵇ Tᶜ], finding dimensions of universal constants (G, h, k_B), and the Principle of Homogeneity.',
    introduction: 'A dimensional formula is an algebraic expression that shows which fundamental base dimensions enter into a physical quantity and with what exponents. A dimensional equation equates the physical quantity with its dimensional formula: [Q] = [Mᵃ Lᵇ Tᶜ].',
    theoryParagraphs: [
      {
        heading: 'Structure of Dimensional Formulae',
        content: 'Every derived physical quantity Q is represented in square brackets: [Q] = [Mᵃ Lᵇ Tᶜ Iᵈ Θᵉ Nᶠ Jᵍ]. The exponents a, b, c... are the dimensions of the quantity with respect to each base quantity.'
      },
      {
        heading: 'Dimensions of Universal Physical Constants',
        content: 'Universal constants carry critical physical dimensions: Gravitational constant [G] = [M⁻¹ L³ T⁻²], Planck\'s constant [h] = [M L² T⁻¹], Boltzmann constant [k_B] = [M L² T⁻² Θ⁻¹], Permeability of free space [μ₀] = [M L T⁻² A⁻²], and Permittivity [ε₀] = [M⁻¹ L⁻³ T⁴ A²].'
      },
      {
        heading: 'Principle of Dimensional Homogeneity',
        content: 'According to this fundamental physical principle, only physical quantities of identical dimensions can be added, subtracted, or equated: If A = B + C, then [A] = [B] = [C]. You can never add kilograms to seconds or subtract meters from newtons.'
      }
    ],
    formulas: [
      {
        id: 'f5_1',
        name: 'Universal Gravitational Constant G',
        latex: 'F = G\\frac{m_1 m_2}{r^2} \\implies [G] = \\frac{[F][r^2]}{[m_1][m_2]} = [M^{-1} L^3 T^{-2}]',
        rawText: 'F = G*m1*m2/r^2 => [G] = [M^-1 L^3 T^-2]',
        variables: [
          { symbol: 'G', meaning: 'Universal Gravitational Constant (6.674 × 10⁻¹¹ N·m²/kg²)' },
          { symbol: '[G]', meaning: 'Dimensional formula [M⁻¹ L³ T⁻²]' }
        ],
        whenToApply: 'Essential constant for gravitational scaling and unit conversion.'
      },
      {
        id: 'f5_2',
        name: 'Planck Constant h',
        latex: 'E = h\\nu \\implies [h] = \\frac{[E]}{[\\nu]} = \\frac{[M L^2 T^{-2}]}{[T^{-1}]} = [M L^2 T^{-1}]',
        rawText: 'E = h*nu => [h] = [M L^2 T^-1]',
        variables: [
          { symbol: 'h', meaning: 'Planck constant (6.626 × 10⁻³⁴ J·s)' },
          { symbol: '[h]', meaning: 'Dimensional formula [M L² T⁻¹] (shares dimension with Angular Momentum)' }
        ],
        whenToApply: 'High-frequency IAT question on quantum constants and angular momentum.'
      },
      {
        id: 'f5_3',
        name: 'Speed of Light and Electrodynamic Constants',
        latex: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\implies [\\mu_0 \\varepsilon_0] = [L^{-2} T^2]',
        rawText: 'c = 1 / sqrt(mu0 * eps0) => [mu0 * eps0] = [L^-2 T^2]',
        variables: [
          { symbol: 'μ₀', meaning: 'Permeability of free space [M L T⁻² A⁻²]' },
          { symbol: 'ε₀', meaning: 'Permittivity of free space [M⁻¹ L⁻³ T⁴ A²]' }
        ],
        whenToApply: 'Electrodynamics dimensional identity shortcut in IAT exams.'
      }
    ],
    solvedExamples: [
      {
        id: 'se5_1',
        title: 'van der Waals Equation Constants a and b',
        examTag: 'IISER IAT Classic',
        problem: 'In the real gas equation (P + a/V²)(V - b) = RT, where P is pressure, V is volume, and T is temperature, determine the dimensional formulas of constants a and b.',
        given: [
          'Equation: (P + a/V²)(V - b) = RT',
          'Pressure [P] = [M L⁻¹ T⁻²]',
          'Volume [V] = [L³]'
        ],
        formula: '[b] = [V], \\quad \\left[\\frac{a}{V^2}\\right] = [P] \\implies [a] = [P][V^2]',
        substitution: '[b] = [L^3] \\\\ [a] = [M L^{-1} T^{-2}][L^3]^2 = [M L^{-1} T^{-2}][L^6]',
        answer: '[a] = [M L^5 T^{-2}], \\quad [b] = [L^3]',
        explanation: 'By the Principle of Homogeneity, terms added or subtracted must share identical dimensions. b is subtracted from V, so [b] = [V] = [L³]. a/V² is added to P, so [a/V²] = [P], which yields [a] = [M L⁵ T⁻²].'
      }
    ],
    tips: [
      {
        type: 'tip',
        title: 'IISER IAT Tip',
        content: 'Memorize key electromagnetic combinations: [RC] = [T], [L/R] = [T], and [√(LC)] = [T]. If an IAT problem involves combinations of R, L, and C, check their time dimensions first.'
      },
      {
        type: 'mistake',
        title: 'Common Mistake',
        content: 'Confusing the dimensions of Planck constant h [M L² T⁻¹] with Energy [M L² T⁻²]! Remember h has units of J·s (Action or Angular Momentum), not Joules.'
      },
      {
        type: 'remember',
        title: 'Remember This',
        content: 'In any physical relation, arguments of trigonometric, exponential, and logarithmic functions must be dimensionless: [kx - ωt] = 1 ⟹ [k] = [L⁻¹] and [ω] = [T⁻¹].'
      }
    ],
    conceptChecks: [
      {
        id: 'cc5_1',
        question: 'Which of the following physical quantities has the same dimensional formula as Planck’s constant h?',
        options: ['Energy', 'Force', 'Linear Momentum', 'Angular Momentum'],
        correctIndex: 3,
        explanation: 'Planck’s constant has units of J·s = kg·m²·s⁻¹, so [h] = [M L² T⁻¹]. Angular momentum L = mvr also has dimension [M][L T⁻¹][L] = [M L² T⁻¹].'
      },
      {
        id: 'cc5_2',
        question: 'In the formula x = a + b t + c t², where x is in meters and t is in seconds, the dimensional formula of c is:',
        options: ['[L T⁻¹]', '[L T⁻²]', '[L T]', '[L]'],
        correctIndex: 1,
        explanation: 'By the Principle of Homogeneity, each term must have the dimension of length [L]. Therefore [c t²] = [L] ⟹ [c][T²] = [L] ⟹ [c] = [L T⁻²] (acceleration).'
      }
    ]
  },

  // ── Concept 5 ─────────────────────────────────────────────────────────────
  {
    id: 5,
    slug: 'dimensional-analysis-and-applications',
    title: 'Dimensional Analysis and Its Applications',
    shortTitle: 'Analysis',
    duration: '18 min',
    summary: 'Equation verification, deducing power-law relations, systematic unit conversions (1 N = 10⁵ dyn), and the 6 absolute limitations.',
    introduction: 'Dimensional analysis is the systematic mathematical method of analyzing physical equations and systems by inspecting their dimensional properties. It serves as an indispensable tool for verification, scaling deduction, and unit conversions.',
    theoryParagraphs: [
      {
        heading: 'Three Primary Applications',
        content: '1. Checking the dimensional consistency of physical equations.\n2. Deducing functional dependencies between physical variables (e.g. simple pendulum period T ∝ √(l/g)).\n3. Converting magnitudes across unit systems: n₂ = n₁ [M₁/M₂]ᵃ [L₁/L₂]ᵇ [T₁/T₂]ᶜ.'
      },
      {
        heading: 'Systematic Unit Conversion Protocol',
        content: 'Because the actual physical magnitude Q = n · u is invariant across systems, changing unit size inversely changes numerical value: n₂ = n₁ (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ. For force: 1 N = 10⁵ dyne. For work: 1 J = 10⁷ erg. For density: 1 g/cm³ = 1000 kg/m³.'
      },
      {
        heading: 'The 6 Absolute Limitations of Dimensional Analysis',
        content: '1. Cannot determine dimensionless constants (e.g. 2π, 1/2).\n2. Cannot determine additive or polynomial structures (e.g. s = ut + ½at²).\n3. Fails for trigonometric, exponential, or logarithmic functions.\n4. Cannot distinguish quantities with identical dimensions (e.g. Work vs Torque).\n5. Fails when more than 3 independent variables exist in mechanics (3 equations for M, L, T cannot solve 4+ exponents).\n6. Dimensional consistency does not guarantee physical correctness.'
      }
    ],
    formulas: [
      {
        id: 'f6_1',
        name: 'Systematic Unit Conversion Formula',
        latex: 'n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^a \\left[\\frac{L_1}{L_2}\\right]^b \\left[\\frac{T_1}{T_2}\\right]^c',
        rawText: 'n2 = n1 * (M1/M2)^a * (L1/L2)^b * (T1/T2)^c',
        variables: [
          { symbol: 'n₁, n₂', meaning: 'Numerical values in System 1 and System 2' },
          { symbol: 'a, b, c', meaning: 'Dimensional exponents of Mass, Length, Time' }
        ],
        whenToApply: 'Standard formula for converting between SI, CGS, and arbitrary unit systems.'
      },
      {
        id: 'f6_2',
        name: 'Simple Pendulum Period Scaling',
        latex: 'T = 2\\pi \\sqrt{\\frac{l}{g}} \\implies [T] = [L]^{1/2} [L T^{-2}]^{-1/2} = [T]',
        rawText: 'T = 2*pi * sqrt(l/g)',
        variables: [
          { symbol: 'l', meaning: 'Length of pendulum [L]' },
          { symbol: 'g', meaning: 'Acceleration due to gravity [L T⁻²]' }
        ],
        whenToApply: 'Classic prototype for deriving relations via exponent equating.'
      },
      {
        id: 'f6_3',
        name: 'Standard Unit Conversion Factors',
        latex: '1\\text{ N} = 10^5\\text{ dyn}, \\quad 1\\text{ J} = 10^7\\text{ erg}, \\quad 1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3',
        rawText: '1 N = 10^5 dyn; 1 J = 10^7 erg; 1 g/cm^3 = 1000 kg/m^3',
        variables: [
          { symbol: 'N, dyn', meaning: 'SI and CGS units of Force' },
          { symbol: 'J, erg', meaning: 'SI and CGS units of Energy' }
        ],
        whenToApply: 'High-speed conversion constants for competitive physics problems.'
      }
    ],
    solvedExamples: [
      {
        id: 'se6_1',
        title: 'Converting 1 Joule into Ergs via Dimensional Analysis',
        examTag: 'NCERT / IAT Standard',
        problem: 'Convert 1 Joule of energy into ergs using the dimensional conversion formula.',
        given: [
          'Energy [E] = [M L² T⁻²] ⟹ a = 1, b = 2, c = -2',
          'SI (System 1): M₁ = 1 kg, L₁ = 1 m, T₁ = 1 s, n₁ = 1',
          'CGS (System 2): M₂ = 1 g, L₂ = 1 cm, T₂ = 1 s'
        ],
        formula: 'n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^a \\left[\\frac{L_1}{L_2}\\right]^b \\left[\\frac{T_1}{T_2}\\right]^c',
        substitution: 'n_2 = 1 \\times \\left[\\frac{1000\\text{ g}}{1\\text{ g}}\\right]^1 \\left[\\frac{100\\text{ cm}}{1\\text{ cm}}\\right]^2 \\left[\\frac{1\\text{ s}}{1\\text{ s}}\\right]^{-2} = 10^3 \\times (10^2)^2 = 10^3 \\times 10^4',
        answer: 'n_2 = 10^7 \\implies 1\\text{ J} = 10^7\\text{ erg}',
        explanation: 'Substituting the dimensional exponents a = 1, b = 2, c = -2 into the conversion ratio gives n₂ = 10³ × 10⁴ = 10⁷. Thus 1 Joule equals exactly 10⁷ ergs.'
      }
    ],
    tips: [
      {
        type: 'tip',
        title: 'IISER IAT Tip',
        content: 'When deriving relationships in mechanics, you only have 3 independent equations (for M, L, and T). If a quantity depends on 4 or more variables, dimensional analysis CANNOT determine the exponents uniquely without additional physics!'
      },
      {
        type: 'mistake',
        title: 'Common Mistake',
        content: 'Claiming that dimensional analysis "derives" the full formula! Remember: Dimensional analysis only derives the power dependence (e.g. T ∝ √(l/g)). It can NEVER determine the dimensionless numerical constant (2π).'
      },
      {
        type: 'remember',
        title: 'Remember This',
        content: 'Dimensional consistency is a necessary condition for physical correctness, but NOT a sufficient condition. An equation can be completely homogeneous yet physically false (e.g. s = 3ut + 7at²).'
      }
    ],
    conceptChecks: [
      {
        id: 'cc6_1',
        question: 'Which of the following equations CANNOT be derived purely by dimensional analysis?',
        options: ['T = 2π √(l/g)', 'v = u + at', 'F = G m₁m₂ / r²', 'All of the above'],
        correctIndex: 3,
        explanation: 'All of the above! T = 2π√(l/g) has a numerical constant 2π that cannot be derived. v = u + at has an additive structure that cannot be deduced from powers. F = Gm₁m₂/r² has a dimensional constant G that requires Newton\'s law.'
      },
      {
        id: 'cc6_2',
        question: 'The value of 1 Newton in the CGS system of units (dynes) is:',
        options: ['10³ dyn', '10⁵ dyn', '10⁷ dyn', '10⁹ dyn'],
        correctIndex: 1,
        explanation: 'Force has dimensions [M L T⁻²]. 1 N = 1 kg · 1 m · s⁻² = (10³ g) · (10² cm) · s⁻² = 10⁵ g·cm·s⁻² = 10⁵ dynes.'
      }
    ],
    hasInteractiveWidget: 'dimensions'
  },
  // ── Concept 6 ─────────────────────────────────────────────────────────────
  {
    id: 6,
    slug: 'measurement-errors-propagation',
    title: 'Measurement Errors and Error Propagation',
    shortTitle: 'Measurement Errors',
    duration: '22 min',
    summary: 'Accuracy vs. precision, systematic vs. random errors, absolute & mean absolute errors, relative/percentage uncertainty, and constructive propagation rules for sums, differences, products, quotients, and powers.',
    introduction: 'Every physical measurement is an approximation bounded by instrument resolution and environmental noise. Knowing how individual experimental uncertainties propagate through formulas determines the real confidence interval of derived results like density and gravitational acceleration g.',
    theoryParagraphs: [
      {
        heading: 'Accuracy vs. Precision & Error Types',
        content: 'Accuracy measures closeness to the true value, while precision reflects instrument resolution (least count) and repeatability across trials. Systematic errors shift readings consistently in one direction and are corrected by calibration; random errors fluctuate unpredictably and shrink by 1/√N when N repeated measurements are averaged.'
      },
      {
        heading: 'Error Propagation Laws',
        content: 'For addition or subtraction Z = A ± B, maximum absolute error is ΔZ = ΔA + ΔB. For multiplication, division, and power laws X = Aᵖ B^q / C^r, fractional (and percentage) errors combine as ΔX/X = p(ΔA/A) + q(ΔB/B) + r(ΔC/C). Uncertainties always add constructively.'
      }
    ],
    formulas: [
      {
        id: 'f6_1',
        name: 'Sum & Difference Error Propagation',
        latex: '\\Delta Z_{\\max} = \\Delta A + \\Delta B',
        rawText: 'Z = A ± B => ΔZ = ΔA + ΔB',
        variables: [
          { symbol: 'ΔA, ΔB', meaning: 'Absolute uncertainties in measured inputs' },
          { symbol: 'ΔZ', meaning: 'Maximum propagated absolute error in Z' }
        ],
        whenToApply: 'When physical quantities are added or subtracted (e.g. R = R₁ + R₂ or ΔT = T₂ − T₁).'
      },
      {
        id: 'f6_2',
        name: 'Composite Power-Law Relative Error',
        latex: 'X = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta X}{X} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}',
        rawText: '%ΔX = p(%ΔA) + q(%ΔB) + r(%ΔC)',
        variables: [
          { symbol: 'p, q, r', meaning: 'Positive magnitudes of the exponents' },
          { symbol: 'ΔA/A', meaning: 'Relative (fractional) error of input A' }
        ],
        whenToApply: 'When computing percentage or absolute uncertainties in products, quotients, powers, or roots.'
      }
    ],
    solvedExamples: [
      {
        id: 'se6_1',
        title: 'Pendulum Acceleration Uncertainty',
        examTag: 'IAT Pattern',
        problem: 'Given L = (100.0 ± 0.1) cm and 100-oscillation time t = (50.0 ± 0.5) s, calculate percentage error in g.',
        given: ['ΔL/L = 0.1 / 100.0 = 0.1%', 'Δt/t = 0.5 / 50.0 = 1.0%', 'g ∝ L / t²'],
        formula: '%Δg = %ΔL + 2(%Δt)',
        substitution: '%Δg = 0.1% + 2(1.0%)',
        answer: '2.1%',
        explanation: 'Exponents always multiply the corresponding relative uncertainty, and denominator terms add.'
      }
    ],
    tips: [
      {
        type: 'mistake',
        title: 'Subtraction Error Cancellation Trap',
        content: 'Never subtract errors in Z = A − B or Z = A / B. Worst-case error combines positive and negative bounds constructively.'
      },
      {
        type: 'remember',
        title: 'Precision Matching',
        content: 'Align the decimal places of the central estimate and its absolute uncertainty when reporting (x̄ ± Δx).'
      }
    ],
    conceptChecks: [
      {
        id: 'cc6_err_1',
        question: 'If X = A² B³ / √C and % errors in A, B, C are 1%, 2%, and 4% respectively, % error in X is:',
        options: ['10%', '8%', '12%', '4%'],
        correctIndex: 0,
        explanation: '%ΔX = 2(1%) + 3(2%) + 0.5(4%) = 2% + 6% + 2% = 10%.'
      }
    ],
    hasInteractiveWidget: 'error_prop'
  },
  // ── Concept 7 ─────────────────────────────────────────────────────────────
  {
    id: 7,
    slug: 'measuring-instruments-measurements',
    title: 'Measuring Instruments and Experimental Measurements',
    shortTitle: 'Measuring Instruments',
    duration: '24 min',
    summary: 'Vernier Callipers and Micrometer Screw Gauge mechanics, general least count derivations, positive and negative zero error sign conventions, and interactive simulation.',
    introduction: 'Sub-millimetre precision measurements rely on mechanical auxiliary scales. Mastering least count from first principles (N VSD = (N − k) MSD or Pitch / CSD) and handling zero-error sign conventions accurately eliminates the classic experimental physics traps tested in IAT.',
    theoryParagraphs: [
      {
        heading: 'Vernier Callipers Principle & Zero Error',
        content: 'Least count equals 1 MSD − 1 VSD. Observed reading = MSR + (VSC × LC). For positive zero error (+ZE), Vernier zero lies ahead (right) of main scale zero; for negative zero error (−ZE), count from N downward: ZE = −(N − n) × LC. True Reading = Observed − Zero Error.'
      },
      {
        heading: 'Screw Gauge Pitch, MSD & Zero Error',
        content: 'Least count = Pitch / N_circular. Always verify what 1 Main Scale Division (MSD) equals (e.g. 0.5 mm or 1.0 mm) before computing PSR × MSD. When closed, circular zero below the reference line indicates positive error (+k × LC), while circular zero above the line (e.g. 95th of 100 divisions) yields negative error −(N − n) × LC = −5 × LC.'
      }
    ],
    formulas: [
      {
        id: 'f7_1',
        name: 'Vernier Least Count & Total Reading',
        latex: '\\text{LC} = 1\\,\\text{MSD} - 1\\,\\text{VSD}, \\qquad R_{\\text{true}} = \\text{MSR} + (\\text{VSC} \\times \\text{LC}) - \\text{ZE}',
        rawText: 'LC = 1 MSD - 1 VSD; True = MSR + VSC*LC - ZE',
        variables: [
          { symbol: 'MSR', meaning: 'Main scale mark immediately left of Vernier zero' },
          { symbol: 'VSC', meaning: 'Coinciding Vernier scale division' },
          { symbol: 'ZE', meaning: 'Signed zero error (+ or −)' }
        ],
        whenToApply: 'Whenever reading any standard or custom-ratio Vernier calliper.'
      },
      {
        id: 'f7_2',
        name: 'Screw Gauge Least Count & Negative Zero Error',
        latex: '\\text{LC} = \\frac{\\text{Pitch}}{N_{\\text{circular}}}, \\qquad \\text{ZE}_{\\text{neg}} = -(N - n)\\times \\text{LC}',
        rawText: 'LC = Pitch / N_circular; Negative ZE = -(N - n) * LC',
        variables: [
          { symbol: 'Pitch', meaning: 'Linear distance per complete rotation of screw' },
          { symbol: 'n', meaning: 'Aligned division when jaws close above zero line' }
        ],
        whenToApply: 'For micrometer screw gauge thickness and wire diameter problems.'
      }
    ],
    solvedExamples: [
      {
        id: 'se7_1',
        title: 'Negative Zero Error Screw Gauge Thickness',
        examTag: 'IAT High Yield',
        problem: 'Pitch = 0.5 mm (1 MSD = 0.5 mm), 100 circular divisions. Closed reading shows 95th division aligned. With glass plate, main scale shows 4 divisions and 30th circular aligns.',
        given: ['LC = 0.5 / 100 = 0.005 mm', 'ZE = −(100 − 95) × 0.005 = −0.025 mm', 'MSR = 4 × 0.5 = 2.0 mm'],
        formula: 'True = MSR + CSR × LC − ZE',
        substitution: 'True = 2.0 + (30 × 0.005) − (−0.025) = 2.150 + 0.025',
        answer: '2.175 mm',
        explanation: 'Subtracting a negative zero error increases the reading back to the true thickness.'
      }
    ],
    tips: [
      {
        type: 'mistake',
        title: 'Forgetting (N − n) on Negative Zero Error',
        content: 'When circular division 95 aligns above zero on a 100-division drum, the displacement is 5 divisions (−5 × LC), NOT −95 × LC.'
      },
      {
        type: 'tip',
        title: 'Check MSD Units Explicitly',
        content: 'Always verify whether 1 main scale division is 0.5 mm or 1.0 mm before multiplying main-scale divisions.'
      }
    ],
    conceptChecks: [
      {
        id: 'cc7_inst_1',
        question: 'In a Vernier calliper with 1 MSD = 0.5 mm and N VSD = (N − 2) MSD, LC = 0.05 mm gives N = ?',
        options: ['10', '20', '25', '40'],
        correctIndex: 1,
        explanation: 'LC = (2/N) × MSD = (2/N)(0.5) = 1/N mm. Setting 1/N = 0.05 yields N = 20.'
      }
    ],
    hasInteractiveWidget: 'vernier'
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  // ── Conceptual ───────────────────────────────────────────────────────────
  {
    id: 'pq_c1',
    number: 1,
    category: 'conceptual',
    difficulty: 'Easy',
    topic: 'Units & Dimensions',
    statement: 'Which of the following statements is physically TRUE regarding dimensions and units?',
    options: [
      'A dimensionless quantity can never have a unit.',
      'A unitless quantity can sometimes have non-zero dimensions.',
      'A dimensionless quantity can possess a unit.',
      'All physical quantities with units have dimensions in [M, L, T].'
    ],
    correctIndex: 2,
    solutionFormula: '[\\text{Plane Angle}] = [M^0 L^0 T^0] \\text{ with unit radian (rad)}',
    solutionExplanation: 'Plane angle and solid angle are ratios of lengths and areas, respectively; thus they are dimensionless [M⁰ L⁰ T⁰], but they possess defined SI units (radian and steradian).'
  },
  {
    id: 'pq_c2',
    number: 2,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'Principle of Homogeneity',
    statement: 'If a proposed physical law is dimensionally homogeneous (LHS dimensions equal RHS dimensions), it implies that:',
    options: [
      'The law is definitely physically correct in all respects.',
      'The law may or may not be physically correct due to dimensionless factors.',
      'The law must be an exact representation of nature.',
      'The law cannot contain transcendental functions like sin or exp.'
    ],
    correctIndex: 1,
    solutionFormula: '\\text{Dimensional consistency is a necessary condition, but not a sufficient one.}',
    solutionExplanation: 'Dimensional consistency ensures unit validity, but cannot verify dimensionless proportionality constants (e.g. factor of 1/2 in (1/2)mv² or 2π in pendulum periods).'
  },
  {
    id: 'pq_c3',
    number: 3,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'Accuracy vs Precision',
    statement: 'Four students measure the diameter of a standard cylinder whose true value is 2.000 cm. Which measurement demonstrates HIGH PRECISION but LOW ACCURACY?',
    options: [
      '1.999 cm, 2.001 cm, 2.000 cm',
      '2.541 cm, 2.542 cm, 2.541 cm',
      '1.85 cm, 2.15 cm, 2.02 cm',
      '2.00 cm, 2.01 cm, 1.99 cm'
    ],
    correctIndex: 1,
    solutionFormula: '\\text{Precision} = \\text{Closeness of repeated readings}; \\quad \\text{Accuracy} = \\text{Closeness to true value}',
    solutionExplanation: 'The readings (2.541, 2.542, 2.541) are tightly clustered within 0.001 cm (extremely high precision), but far from the true value 2.000 cm (poor accuracy due to systematic error).'
  },

  // ── Numerical ─────────────────────────────────────────────────────────────
  {
    id: 'pq_n1',
    number: 4,
    category: 'numerical',
    difficulty: 'Medium',
    topic: 'Error Propagation',
    statement: 'The period of oscillation of a simple pendulum is T = 2π √(L/g). The measured length L is (20.0 ± 0.1) cm and time for 100 oscillations is measured to be (90 ± 1) s. What is the maximum percentage error in the calculated acceleration due to gravity g?',
    options: [
      '1.6%',
      '2.7%',
      '3.2%',
      '4.5%'
    ],
    correctIndex: 1,
    solutionFormula: 'g = 4\\pi^2 \\frac{L}{T^2} \\implies \\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta T}{T}',
    solutionExplanation: 'Length percentage error = (0.1 / 20.0) × 100% = 0.5%. Time percentage error = (1 / 90) × 100% ≈ 1.11%. Since T is squared, %Δg = %ΔL + 2(%ΔT) = 0.5% + 2(1.11%) = 0.5% + 2.22% = 2.72% ≈ 2.7%.'
  },
  {
    id: 'pq_n2',
    number: 5,
    category: 'numerical',
    difficulty: 'Hard',
    topic: 'Significant Figures Arithmetic',
    statement: 'A student measures the mass of an empty box as 2.300 kg. Two gold coins of masses 20.15 g and 20.17 g are placed inside the box. What is the total mass of the box and coins expressed to the correct significant figures?',
    options: [
      '2.34032 kg',
      '2.340 kg',
      '2.34 kg',
      '2.3 kg'
    ],
    correctIndex: 1,
    solutionFormula: '\\text{Total Mass} = 2.300\\text{ kg} + 0.02015\\text{ kg} + 0.02017\\text{ kg} = 2.34032\\text{ kg}',
    solutionExplanation: 'Convert all masses to kg: 20.15 g = 0.02015 kg, 20.17 g = 0.02017 kg. Total = 2.300 + 0.02015 + 0.02017 = 2.34032 kg. The mass of the box has 3 decimal places (2.300 kg), while the coins have 5 decimal places. In addition, the result must be rounded to the FEWEST decimal places (3 decimal places): 2.340 kg.'
  },

  // ── Official IISER IAT PYQs (Verified) ────────────────────────────────────
  {
    id: 'pq_pyq1',
    number: 6,
    category: 'pyq',
    difficulty: 'IAT Standard',
    topic: 'Electromagnetic Dimensions',
    examProvenance: 'IISER IAT 2023 Official Question',
    statement: 'In terms of permeability of free space μ₀ and permittivity of free space ε₀, what is the physical dimensional formula of the quantity √(ε₀ / μ₀)?',
    options: [
      '[M⁻¹ L⁻² T³ A²]',
      '[M L² T⁻³ A⁻²]',
      '[M⁻¹ L⁻³ T⁴ A²]',
      '[M L T⁻² A⁻¹]'
    ],
    correctIndex: 0,
    solutionFormula: '\\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} = Z_0 \\text{ (Impedance of free space } \\approx 377\\,\\Omega) \\implies \\sqrt{\\frac{\\varepsilon_0}{\\mu_0}} = \\frac{1}{Z_0} = \\text{Conductance}',
    solutionExplanation: 'The ratio √(μ₀/ε₀) represents the intrinsic wave impedance of free space, which has the dimension of electrical resistance R ([M L² T⁻³ A⁻²]). Its reciprocal √(ε₀/μ₀) is admittance/conductance (1/R), which has the inverted dimension [M⁻¹ L⁻² T³ A²].'
  },
  {
    id: 'pq_pyq2',
    number: 7,
    category: 'pyq',
    difficulty: 'IAT Standard',
    topic: 'Micrometer Screw Gauge',
    examProvenance: 'IISER IAT 2022 Official Question',
    statement: 'A screw gauge has a pitch of 0.5 mm and 100 divisions on its circular scale. When used to measure the thickness of an aluminum sheet, the pitch scale reads 1.0 mm and the 44th circular division coincides with the reference line. If the instrument has a positive zero error of +0.02 mm, what is the actual thickness of the sheet?',
    options: [
      '1.22 mm',
      '1.20 mm',
      '1.24 mm',
      '1.44 mm'
    ],
    correctIndex: 1,
    solutionFormula: '\\text{LC} = \\frac{0.5\\text{ mm}}{100} = 0.005\\text{ mm}; \\quad \\text{Observed} = 1.0 + (44 \\times 0.005) = 1.22\\text{ mm}; \\quad \\text{True} = 1.22 - 0.02',
    solutionExplanation: 'Least Count = 0.5 mm / 100 = 0.005 mm. Observed Reading = 1.0 mm + (44 × 0.005 mm) = 1.0 + 0.220 = 1.22 mm. True Reading = Observed Reading – (Positive Zero Error) = 1.22 mm – 0.02 mm = 1.20 mm.'
  },
  {
    id: 'pq_pyq3',
    number: 8,
    category: 'pyq',
    difficulty: 'IAT Standard',
    topic: 'Capillary Ripple Wavelength Derivation',
    examProvenance: 'IISER IAT 2021 Official Question',
    statement: 'The wavelength λ of ripples on a water surface depends on surface tension T [M T⁻²], liquid density ρ [M L⁻³], and oscillation frequency f [T⁻¹]. Using dimensional analysis, the correct relationship between λ, T, ρ, and f is:',
    options: [
      'λ ∝ (T / (ρ · f²))^(1/3)',
      'λ ∝ (T · f / ρ)^(1/2)',
      'λ ∝ (T · ρ / f²)^(1/3)',
      'λ ∝ (T² / (ρ · f))^(1/4)'
    ],
    correctIndex: 0,
    solutionFormula: '\\lambda = k \\, T^a \\rho^b f^c \\implies [L] = [M T^{-2}]^a [M L^{-3}]^b [T^{-1}]^c',
    solutionExplanation: 'Equating powers: Mass: a + b = 0 ⟹ b = –a. Length: –3b = 1 ⟹ b = –1/3 ⟹ a = 1/3. Time: –2a – c = 0 ⟹ c = –2a = –2/3. Therefore λ ∝ T^(1/3) ρ^(–1/3) f^(–2/3) = (T / (ρ · f²))^(1/3).'
  },

  // ── Higher Difficulty (Challenger) ────────────────────────────────────────
  {
    id: 'pq_ch1',
    number: 9,
    category: 'challenger',
    difficulty: 'Hard',
    topic: 'Planck Units Dimensional Derivation',
    statement: 'In theoretical physics, Planck Length ℓ_P is constructed entirely from the fundamental constants: speed of light c, universal gravitational constant G, and reduced Planck constant ħ. If ℓ_P = c^x G^y ħ^z, find the values of exponents (x, y, z):',
    options: [
      '(-3/2, 1/2, 1/2)',
      '(3/2, -1/2, 1/2)',
      '(-1/2, 1/2, 3/2)',
      '(-5/2, 1/2, 1/2)'
    ],
    correctIndex: 0,
    solutionFormula: '[L] = [L T^{-1}]^x [M^{-1} L^3 T^{-2}]^y [M L^2 T^{-1}]^z',
    solutionExplanation: 'Equating exponents: Mass M: –y + z = 0 ⟹ y = z. Length L: x + 3y + 2z = 1 ⟹ x + 5y = 1. Time T: –x – 2y – z = 0 ⟹ x = –3y. Substitute into length equation: –3y + 5y = 1 ⟹ 2y = 1 ⟹ y = 1/2, z = 1/2, and x = –3/2. Thus Planck length ℓ_P = √(ħG / c³).'
  },
  {
    id: 'pq_ch2',
    number: 10,
    category: 'challenger',
    difficulty: 'Hard',
    topic: 'Non-Standard Vernier Least Count',
    statement: 'A vernier caliper has its main scale graduated in millimeters (1 MSD = 1 mm). 25 vernier scale divisions coincide with 24 main scale divisions, but the vernier scale is attached such that an object length L is measured between an internal caliper jaw. If the main scale reading is 35 mm and the 18th vernier division coincides, what is the measured length?',
    options: [
      '35.72 mm',
      '35.36 mm',
      '35.04 mm',
      '35.90 mm'
    ],
    correctIndex: 0,
    solutionFormula: '\\text{LC} = 1\\text{ MSD} - \\frac{24}{25}\\text{ MSD} = \\frac{1}{25}\\text{ mm} = 0.04\\text{ mm}',
    solutionExplanation: 'Least Count = 1 mm – (24/25 mm) = 1/25 mm = 0.04 mm. Total Reading = MSR + (Vernier Division × LC) = 35 mm + (18 × 0.04 mm) = 35 mm + 0.72 mm = 35.72 mm.'
  }
,
  {
    id: 'pq_sf_certainty',
    number: 11,
    category: 'conceptual',
    difficulty: 'Easy',
    topic: 'Significant Figures',
    statement: 'A student measures a wire’s diameter with a screw gauge and writes d = 2.458 mm. How many digits in this reading are reliably certain?',
    options: ['1 digit', '2 digits', '3 digits', '4 digits'],
    correctIndex: 2,
    solutionFormula: '\\text{Certain Digits} = \\text{Total Sig Figs} - 1 = 4 - 1 = 3',
    solutionExplanation: 'In any physical measurement, all digits except the final one are reliably certain. In 2.458 mm, digits 2, 4, and 5 are certain (3 digits), while the final digit 8 is the instrument’s first uncertain or estimated digit.'
  },
  {
    id: 'pq_sf_1',
    number: 12,
    category: 'conceptual',
    difficulty: 'Easy',
    topic: 'Significant Figures',
    statement: 'How many significant figures are present in the measured value 0.0050800 m?',
    options: ['3', '5', '7', '8'],
    correctIndex: 1,
    solutionFormula: '\\text{Digits: } 5, 0, 8, 0, 0 \\implies 5 \\text{ SF}',
    solutionExplanation: 'Leading zeros (0.00) locate the decimal scale and are non-significant. Non-zero 5, trapped zero 0, non-zero 8, and two trailing zeros after the decimal are significant. Total = 5 significant figures.'
  },
  {
    id: 'pq_sf_2',
    number: 13,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'Significant Figures',
    statement: 'Rounding off 4.8350 to three significant figures according to NCERT convention gives:',
    options: ['4.83', '4.84', '4.835', '4.80'],
    correctIndex: 1,
    solutionFormula: '4.8350 \\xrightarrow{\\text{preceding 3 is odd}} 4.84',
    solutionExplanation: 'The digit to be dropped is 5 followed by 0. The preceding retained digit is 3 (ODD). By NCERT round-half-to-even tie-breaking, an odd preceding digit is increased by 1 to make it even: 3 becomes 4. Hence, 4.84.'
  },
  {
    id: 'pq_sf_3',
    number: 14,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'Significant Figures',
    statement: 'Rounding off 4.8450 to three significant figures according to NCERT convention gives:',
    options: ['4.85', '4.84', '4.80', '4.845'],
    correctIndex: 1,
    solutionFormula: '4.8450 \\xrightarrow{\\text{preceding 4 is even}} 4.84',
    solutionExplanation: 'The digit to be dropped is 5 followed by 0. The preceding retained digit is 4 (EVEN). By NCERT round-half-to-even tie-breaking, an even preceding digit remains unchanged. Hence, 4.84.'
  },
  {
    id: 'pq_sf_4',
    number: 15,
    category: 'numerical',
    difficulty: 'Medium',
    topic: 'Significant Figures',
    statement: 'Add the measurements: 18.425 cm + 7.2 cm + 0.33 cm. According to significant figures rules, the reported sum should be:',
    options: ['25.955 cm', '26.0 cm', '25.95 cm', '26 cm'],
    correctIndex: 1,
    solutionFormula: '\\text{Least Decimal Places} = 1 \\implies 25.955 \\to 26.0 \\text{ cm}',
    solutionExplanation: 'In addition, the result is limited to the least number of decimal places (7.2 has 1 DP). Raw sum = 25.955 cm. Rounding to 1 decimal place: dropped tail is 55 (> 50), so 9 increases by 1 to 10 (carrying 1 to 25): 26.0 cm.'
  },
  {
    id: 'pq_sf_5',
    number: 16,
    category: 'numerical',
    difficulty: 'Medium',
    topic: 'Significant Figures',
    statement: 'Evaluate the product: 3.8 × 0.125 × 1.450. The answer to the correct number of significant figures is:',
    options: ['0.68875', '0.689', '0.69', '0.7'],
    correctIndex: 2,
    solutionFormula: '\\min(2 \\text{ SF}, 3 \\text{ SF}, 4 \\text{ SF}) = 2 \\text{ SF} \\implies 0.68875 \\to 0.69',
    solutionExplanation: 'In multiplication, the result must retain as many significant figures as the least precise factor (3.8 has 2 SF). Raw product = 0.68875. Retaining 2 SF gives 0.69.'
  },
  {
    id: 'pq_sf_6',
    number: 17,
    category: 'conceptual',
    difficulty: 'Easy',
    topic: 'Significant Figures',
    statement: 'A distance is measured as 4500 m. Which representation unambiguously communicates that this measurement has exactly THREE significant figures?',
    options: ['4500 m', '4500. m', '4.50 × 10³ m', '4.5 × 10³ m'],
    correctIndex: 2,
    solutionFormula: '4.50 \\times 10^3 \\text{ m} \\implies 3 \\text{ SF}',
    solutionExplanation: 'In scientific notation a × 10ⁿ, the mantissa 4.50 explicitly contains 3 significant figures. 4500 m is ambiguous (conventionally 2 SF); 4500. m has 4 SF; 4.5 × 10³ m has 2 SF.'
  },
  {
    id: 'pq_sf_7',
    number: 18,
    category: 'conceptual',
    difficulty: 'IAT Standard',
    topic: 'Significant Figures',
    statement: 'A uniform copper wire of measured length 14.28 cm is divided into exactly 4 equal parts. What is the length of each piece expressed to the proper number of significant figures?',
    options: ['3.570 cm', '3.57 cm', '3.6 cm', '4 cm'],
    correctIndex: 0,
    solutionFormula: '\\frac{14.28 \\text{ cm (4 SF)}}{4 \\text{ (exact, } \\infty \\text{ SF)}} = 3.570 \\text{ cm (4 SF)}',
    solutionExplanation: 'Length L = 14.28 cm has 4 significant figures. The divisor 4 is an exact counting integer with infinite precision (∞ SF). Therefore, the quotient retains all 4 significant figures: 3.570 cm.'
  },
  {
    id: 'pq_sf_8',
    number: 19,
    category: 'numerical',
    difficulty: 'Medium',
    topic: 'Significant Figures',
    statement: 'A solid sphere has mass m = (5.24 ± 0.01) g and volume V = (1.2 ± 0.1) cm³. Its density reported to the correct number of significant figures is:',
    options: ['4.3667 g/cm³', '4.37 g/cm³', '4.4 g/cm³', '4 g/cm³'],
    correctIndex: 2,
    solutionFormula: '\\rho = \\frac{m}{V} = \\frac{5.24 \\text{ (3 SF)}}{1.2 \\text{ (2 SF)}} = 4.366... \\to 4.4 \\text{ g/cm}^3',
    solutionExplanation: 'In division, precision is governed by the least number of significant figures (volume has 2 SF). 5.24 / 1.2 = 4.366... Rounded to 2 SF, the density is 4.4 g/cm³.'
  },
  {
    id: 'pq_sf_9',
    number: 20,
    category: 'conceptual',
    difficulty: 'IAT Standard',
    topic: 'Significant Figures',
    statement: 'Two lengths are measured as x = 12.000 cm and y = 11.996 cm. The difference (x - y) has how many significant figures?',
    options: ['5', '4', '3', '1'],
    correctIndex: 3,
    solutionFormula: 'x - y = 12.000 - 11.996 = 0.004 \\text{ cm} \\implies 1 \\text{ SF}',
    solutionExplanation: 'In subtraction of nearly equal numbers, leading certain digits cancel out. While 3 decimal places are retained (0.004 cm), the leading zeros are non-significant placeholders. The difference has only 1 significant figure!'
  },
  {
    id: 'pq_sf_10',
    number: 21,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'Significant Figures',
    statement: 'According to NCERT physics conventions, the order of magnitude of the quantity 7.8 × 10⁻⁴ kg is:',
    options: ['10⁻⁴ kg', '10⁻³ kg', '10⁻⁵ kg', '7.8 kg'],
    correctIndex: 1,
    solutionFormula: '7.8 > 5 \\implies 7.8 \\approx 10^1 \\implies 10^1 \\times 10^{-4} = 10^{-3} \\text{ kg}',
    solutionExplanation: 'In NCERT physics, if the numerical coefficient a in a × 10ⁿ is greater than 5, it is rounded to 10¹. Thus, 7.8 × 10⁻⁴ kg has an order of magnitude of 10⁻³ kg.'
  }
,
  // ── SI Units (Migrated from Detailed Read) ──────────────────────────────────
  {
    id: 'pq_si_invariance',
    number: 22,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'SI Units & Measurement Invariance',
    statement: 'If a new measuring standard of mass is chosen such that the unit is 10 times smaller than the kilogram, what is the numerical value representing the mass of a 5 kg object in this new system?',
    options: [
      'It decreases by a factor of 10 (n = 0.5)',
      'It increases by a factor of 10 (n = 50)',
      'It remains unchanged (n = 5)',
      'It increases by a factor of 100 (n = 500)'
    ],
    correctIndex: 1,
    solutionFormula: 'Q = n_1 u_1 = n_2 u_2 \\implies n \\propto \\frac{1}{u}',
    solutionExplanation: 'Since Q = n · u is invariant in physical reality, n ∝ 1/u. Reducing the unit standard size by 10× requires 10 times as many units to represent the same physical mass (5 kg = 50 new units).'
  },
  {
    id: 'pq_si_1',
    number: 23,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'SI Units & Measurement Invariance',
    statement: 'A physical quantity Q is measured in two different unit systems as Q = n₁u₁ = n₂u₂. If the magnitude of the unit in system 2 is five times larger than in system 1 (u₂ = 5u₁), what is the relationship between their numerical values?',
    options: ['n₂ = 5 n₁', 'n₂ = n₁ / 5', 'n₂ = 25 n₁', 'n₂ = n₁'],
    correctIndex: 1,
    solutionFormula: 'Q = n_1 u_1 = n_2 u_2 \\implies n_2 = n_1 \\left(\\frac{u_1}{u_2}\\right) = \\frac{n_1}{5}',
    solutionExplanation: 'Because the physical reality Q remains constant (Q = n₁u₁ = n₂u₂), the numerical value is inversely proportional to the magnitude of the chosen unit: n ∝ 1/u. If u₂ = 5u₁, then n₂ = n₁ / 5.'
  },
  {
    id: 'pq_si_2',
    number: 24,
    category: 'conceptual',
    difficulty: 'Easy',
    topic: 'SI Base Quantities',
    statement: 'Which of the following complete sets consists EXCLUSIVELY of fundamental SI base quantities?',
    options: [
      'Length, Mass, Velocity, Electric Current',
      'Mass, Thermodynamic Temperature, Electric Charge, Time',
      'Length, Time, Electric Current, Amount of Substance',
      'Force, Energy, Time, Thermodynamic Temperature'
    ],
    correctIndex: 2,
    solutionFormula: '\\text{7 Base Quantities: Length, Mass, Time, Current, Temp, Amount, Luminous Intensity}',
    solutionExplanation: 'The 7 SI base quantities are Length, Mass, Time, Electric current, Thermodynamic temperature, Amount of substance, and Luminous intensity. In option C, all four belong exclusively to this fundamental set.'
  },
  {
    id: 'pq_si_3',
    number: 25,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: '2019 SI Redefinition',
    statement: 'Under the 2019 CIPM redefinition of the International System of Units, the kilogram (kg) is formally defined by fixing the exact numerical value of which fundamental constant of nature?',
    options: [
      'The speed of light in vacuum (c)',
      'The elementary charge (e)',
      'The Planck constant (h)',
      'The Boltzmann constant (k)'
    ],
    correctIndex: 2,
    solutionFormula: 'h = 6.626\,070\,15 \\times 10^{-34} \\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1} \\text{ (exact)}',
    solutionExplanation: 'The kilogram is defined by fixing the Planck constant h to exactly 6.626 070 15 × 10⁻³⁴ kg m² s⁻¹. This allows the kilogram to be realized anywhere via the Kibble balance and silicon sphere techniques without relying on a metal prototype.'
  },
  {
    id: 'pq_si_4',
    number: 26,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'SI Supplementary & Derived Units',
    statement: 'Which of the following statements regarding the radian (rad) and steradian (sr) is scientifically accurate according to official BIPM classification?',
    options: [
      'They are the 8th and 9th SI base units, possessing independent physical dimensions.',
      'They are named dimensionless derived units possessing zero physical dimensions ([M⁰ L⁰ T⁰]).',
      'They are obsolete units that were eliminated from SI in 1995.',
      'They are coherent base units only applicable in astronomical coordinate frames.'
    ],
    correctIndex: 1,
    solutionFormula: '[\\text{rad}] = [\\text{m}/\\text{m}] = [M^0 L^0 T^0]; \\quad [\\text{sr}] = [\\text{m}^2/\\text{m}^2] = [M^0 L^0 T^0]',
    solutionExplanation: 'In 1995, the 20th CGPM resolved that the separate class of "supplementary units" was abolished, and radian (rad = m/m = 1) and steradian (sr = m²/m² = 1) are officially categorized as named dimensionless derived units.'
  },
  {
    id: 'pq_si_5',
    number: 27,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'SI Derived Units',
    statement: 'What is the coherent expression of the SI derived unit of electric resistance (the ohm, Ω) in terms of fundamental SI base units?',
    options: [
      'kg · m² · s⁻² · A⁻¹',
      'kg · m² · s⁻³ · A⁻²',
      'kg · m⁻¹ · s⁻³ · A²',
      'kg · m² · s⁻¹ · A⁻²'
    ],
    correctIndex: 1,
    solutionFormula: 'R = \\frac{P}{I^2} = \\frac{\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}}{\\text{A}^2} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-2}',
    solutionExplanation: 'Resistance R = P / I² = (kg m² s⁻³) / A² = kg · m² · s⁻³ · A⁻². Alternatively, R = V / I = (kg m² s⁻³ A⁻¹) / A = kg · m² · s⁻³ · A⁻².'
  },
  {
    id: 'pq_si_6',
    number: 28,
    category: 'numerical',
    difficulty: 'Easy',
    topic: 'SI Prefixes & Conversions',
    statement: 'How many cubic millimetres (mm³) are contained in exactly one cubic metre (1 m³)?',
    options: [
      '10³ mm³',
      '10⁶ mm³',
      '10⁹ mm³',
      '10¹² mm³'
    ],
    correctIndex: 2,
    solutionFormula: '1\\text{ m} = 10^3\\text{ mm} \\implies (1\\text{ m})^3 = (10^3\\text{ mm})^3 = 10^9\\text{ mm}^3',
    solutionExplanation: '1 m = 1000 mm = 10³ mm. Raising both sides to the third power: 1 m³ = (10³ mm)³ = 10⁹ mm³ (one billion cubic millimetres).'
  },
  {
    id: 'pq_si_7',
    number: 29,
    category: 'conceptual',
    difficulty: 'Easy',
    topic: 'SI Symbol & Writing Conventions',
    statement: 'According to official BIPM guidelines for writing SI units, which of the following is written completely CORRECTLY?',
    options: [
      'The engine generated 45 kgs of thrust.',
      'The wavelength was measured as 632.8 nm.',
      'The temperature rose by 25° K.',
      'The vehicle speed was 120km/hr.'
    ],
    correctIndex: 1,
    solutionFormula: '\\text{Correct: space between magnitude and unit, lowercase prefix and symbol: } 632.8\\text{ nm}',
    solutionExplanation: '"632.8 nm" has a space between number and unit, correct lowercase prefix nano (n), lowercase metre (m), and no period or plural suffix. Symbols are never pluralized (not 45 kgs), kelvin never takes a degree sign (not °K), and hours is symbolized by "h" (not "hr").'
  },
  {
    id: 'pq_si_8',
    number: 30,
    category: 'numerical',
    difficulty: 'Medium',
    topic: 'Temperature Intervals',
    statement: 'A cryogenic laboratory cools a superconductor sample from -150 °C to -210 °C. What is the magnitude of this temperature drop expressed in kelvin?',
    options: [
      '60 K',
      '333.15 K',
      '-60 K',
      '213.15 K'
    ],
    correctIndex: 0,
    solutionFormula: '|\Delta T| = |\Delta t| = |-210^\circ\\text{C} - (-150^\circ\\text{C})| = 60\\text{ K}',
    solutionExplanation: 'Temperature change magnitude |Δt| = |-210 - (-150)| = 60 °C. Because 1 kelvin temperature interval equals 1 degree Celsius temperature interval, the temperature drop in kelvin is identically 60 K (do NOT add 273.15 to a temperature change!).'
  },
  {
    id: 'pq_si_9',
    number: 31,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'Coherent Unit Systems',
    statement: 'What defines a system of units as being "coherent"?',
    options: [
      'All unit conversions must use powers of 10 exclusively.',
      'The system is based on artifacts made of chemically inert platinum-iridium alloys.',
      'All derived units are formed by direct multiplication and division of base units with no numerical factor other than 1.',
      'All physical constants in the system have integer numerical values.'
    ],
    correctIndex: 2,
    solutionFormula: '1\\text{ Derived Unit} = 1\\text{ Base}_1^{a} \\times 1\\text{ Base}_2^{b} \dots',
    solutionExplanation: 'A system of units is coherent if the equations relating derived units to base units contain only the proportionality factor 1 (e.g., 1 N = 1 kg · 1 m/s², 1 J = 1 N · 1 m). This ensures formulas require no arbitrary numerical conversion constants.'
  },
  {
    id: 'pq_si_10',
    number: 32,
    category: 'conceptual',
    difficulty: 'Easy',
    topic: 'SI Units vs Non-SI Accepted Units',
    statement: 'Which of the following units is an official prefixed SI unit, rather than an accepted non-SI unit?',
    options: [
      'Litre (L)',
      'Electronvolt (eV)',
      'Centimetre (cm)',
      'Tonne (t)'
    ],
    correctIndex: 2,
    solutionFormula: '\\text{cm} = 10^{-2}\\text{ m (SI prefix } c = 10^{-2} + \\text{ SI base unit m)}',
    solutionExplanation: 'Centimetre (cm) is formed by attaching the official SI prefix "centi-" (10⁻²) to the SI base unit "metre" (m). Litre (10⁻³ m³), electronvolt (1.602 × 10⁻¹⁹ J), and tonne (10³ kg) are non-SI units accepted for use with SI.'
  },
  // ── Concept 4: Dimensions of Physical Quantities ───────────────────────────
  {
    id: 'pq_dim_1',
    number: 33,
    category: 'conceptual',
    difficulty: 'Easy',
    topic: 'Dimensions of Physical Quantities',
    statement: 'Which of the following pairs of physical quantities does NOT have the exact same dimensional formula?',
    options: [
      'Work and Torque',
      'Surface Tension and Spring Constant',
      'Stress and Strain',
      'Impulse and Linear Momentum'
    ],
    correctIndex: 2,
    solutionFormula: '[\\text{Stress}] = [M L^{-1} T^{-2}]; \\quad [\\text{Strain}] = [M^0 L^0 T^0] = 1',
    solutionExplanation: 'Stress has dimensions of Pressure [M L⁻¹ T⁻²], while Strain (ΔL/L) is a ratio of lengths and is dimensionless [M⁰ L⁰ T⁰]. Work and Torque share [M L² T⁻²]; Surface Tension and Spring Constant share [M T⁻²]; Impulse and Momentum share [M L T⁻¹].'
  },
  {
    id: 'pq_dim_2',
    number: 34,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'Dimensions of Physical Quantities',
    statement: 'Which of the following physical quantities is completely dimensionless, yet possesses a designated SI unit?',
    options: [
      'Refractive index of a glass prism',
      'Solid angle subtended by a spherical cap',
      'Relative density of an alloy',
      'Dielectric constant of a ceramic medium'
    ],
    correctIndex: 1,
    solutionFormula: '[\\Omega] = [\\text{m}^2 / \\text{m}^2] = [M^0 L^0 T^0] \\text{ with unit steradian (sr)}',
    solutionExplanation: 'Solid angle is defined as intercepted surface area divided by radius squared: Ω = A/r². It has zero physical dimensions [M⁰ L⁰ T⁰], but possesses the official SI unit steradian (sr). Refractive index, relative density, and dielectric constant are both dimensionless and unitless.'
  },
  {
    id: 'pq_dim_3',
    number: 35,
    category: 'conceptual',
    difficulty: 'Hard',
    topic: 'Dimensions of Physical Quantities',
    statement: 'If Velocity (v), Acceleration (a), and Force (F) are chosen as fundamental dimensions instead of [M, L, T], the dimensional formula of Angular Momentum in this new system is:',
    options: [
      '[F v³ a⁻²]',
      '[F v² a⁻¹]',
      '[F² v a⁻¹]',
      '[F v a⁻²]'
    ],
    correctIndex: 0,
    solutionFormula: '[L] = [v^2 a^{-1}], \\quad [M] = [F v^{-1} a^{-1}], \\quad [\\text{Ang Mom}] = [M L^2 T^{-1}] = [F v^3 a^{-2}]',
    solutionExplanation: 'From a = v/T ⟹ T = v/a. From v = L/T ⟹ L = v T = v²/a. From F = M a ⟹ M = F/a. Angular momentum has dimensions [M L² T⁻¹] = (F/a)(v²/a)²(v/a)⁻¹ = (F/a)(v⁴/a²)(a/v) = F v³ a⁻².'
  },
  // ── Concept 5: Dimensional Formulae & Equations ─────────────────────────────
  {
    id: 'pq_form_1',
    number: 36,
    category: 'numerical',
    difficulty: 'Medium',
    topic: 'Dimensional Formulae & Equations',
    statement: 'From Newton\'s law of gravitation F = G m₁m₂ / r², the dimensional formula of the universal gravitational constant G is:',
    options: [
      '[M⁻¹ L³ T⁻²]',
      '[M L³ T⁻²]',
      '[M⁻¹ L² T⁻¹]',
      '[M⁻² L³ T⁻²]'
    ],
    correctIndex: 0,
    solutionFormula: '[G] = \\frac{[F][r^2]}{[m_1][m_2]} = \\frac{[M L T^{-2}][L^2]}{[M^2]} = [M^{-1} L^3 T^{-2}]',
    solutionExplanation: 'Rearranging: G = F r² / (m₁ m₂). Substituting dimensions: [G] = [M L T⁻²][L²] / [M²] = [M⁻¹ L³ T⁻²].'
  },
  {
    id: 'pq_form_2',
    number: 37,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'Dimensional Formulae & Equations',
    statement: 'Which of the following physical quantities has the exact same dimensional formula as Planck\'s constant h [M L² T⁻¹]?',
    options: [
      'Linear Momentum',
      'Rotational Kinetic Energy',
      'Angular Momentum',
      'Power'
    ],
    correctIndex: 2,
    solutionFormula: '[h] = \\frac{[E]}{[\\nu]} = [M L^2 T^{-1}]; \\quad [L] = [m][v][r] = [M L^2 T^{-1}]',
    solutionExplanation: 'Planck\'s constant h = E/ν = [M L² T⁻²] / [T⁻¹] = [M L² T⁻¹]. Angular momentum L = m v r = [M][L T⁻¹][L] = [M L² T⁻¹]. Both quantities share the unit J·s and dimensions [M L² T⁻¹].'
  },
  {
    id: 'pq_form_3',
    number: 38,
    category: 'conceptual',
    difficulty: 'IAT Standard',
    topic: 'Dimensional Formulae & Equations',
    statement: 'In the equation of a travelling wave y = A sin(k x - ω t + φ), where x is in meters and t is in seconds, the dimensional formula of (ω / k) is:',
    options: [
      '[L T⁻¹] (Speed)',
      '[L⁻¹ T] (Slowness)',
      '[M⁰ L⁰ T⁰] (Dimensionless)',
      '[L T⁻²] (Acceleration)'
    ],
    correctIndex: 0,
    solutionFormula: '[\\omega] = [T^{-1}], \\quad [k] = [L^{-1}] \\implies [\\omega / k] = \\frac{[T^{-1}]}{[L^{-1}]} = [L T^{-1}]',
    solutionExplanation: 'Because the argument of sine must be dimensionless: [k x] = 1 ⟹ [k] = [L⁻¹] (wave number), and [ω t] = 1 ⟹ [ω] = [T⁻¹] (angular frequency). Thus [ω / k] = [L T⁻¹], which represents wave phase speed v.'
  },
  {
    id: 'pq_form_4',
    number: 39,
    category: 'numerical',
    difficulty: 'Hard',
    topic: 'Dimensional Formulae & Equations',
    statement: 'In the real gas van der Waals equation (P + a/V²)(V - b) = R T, what is the dimensional formula of the ratio (a / b)?',
    options: [
      '[M L² T⁻²] (Energy)',
      '[M L⁻¹ T⁻²] (Pressure)',
      '[M L T⁻²] (Force)',
      '[M L⁵ T⁻²]'
    ],
    correctIndex: 0,
    solutionFormula: '[a] = [P][V^2] = [M L^5 T^{-2}]; \\quad [b] = [V] = [L^3] \\implies [a/b] = [M L^2 T^{-2}]',
    solutionExplanation: 'By homogeneity: [a/V²] = [P] ⟹ [a] = [P][V²] = [M L⁻¹ T⁻²][L⁶] = [M L⁵ T⁻²]. Also [b] = [V] = [L³]. Dividing: [a/b] = [M L⁵ T⁻²] / [L³] = [M L² T⁻²], which is the dimension of Work/Energy!'
  },
  // ── Concept 6: Dimensional Analysis & Applications ──────────────────────────
  {
    id: 'pq_ana_1',
    number: 40,
    category: 'numerical',
    difficulty: 'Easy',
    topic: 'Dimensional Analysis & Applications',
    statement: 'A force of 35 Newtons is applied to an experimental sample. What is the magnitude of this force when expressed in CGS units (dynes)?',
    options: [
      '3.5 × 10⁶ dyn',
      '3.5 × 10⁵ dyn',
      '3.5 × 10⁷ dyn',
      '3.5 × 10⁴ dyn'
    ],
    correctIndex: 0,
    solutionFormula: '1\\text{ N} = 10^5\\text{ dyn} \\implies 35\\text{ N} = 35 \\times 10^5\\text{ dyn} = 3.5 \\times 10^6\\text{ dyn}',
    solutionExplanation: 'Force [F] = [M L T⁻²]. 1 N = (1 kg)(1 m)(1 s)⁻² = (10³ g)(10² cm)(1 s)⁻² = 10⁵ dynes. Therefore, 35 N = 35 × 10⁵ dyn = 3.5 × 10⁶ dynes.'
  },
  {
    id: 'pq_ana_2',
    number: 41,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'Dimensional Analysis & Applications',
    statement: 'The centripetal force F acting on a particle moving in a circular path depends on its mass m, velocity v, and orbit radius r as F = k mᵃ vᵇ rᶜ. The values of the exponents (a, b, c) are:',
    options: [
      '(1, 2, -1)',
      '(1, 1, -2)',
      '(2, 1, -1)',
      '(1, 2, 1)'
    ],
    correctIndex: 0,
    solutionFormula: '[M L T^{-2}] = [M]^a [L T^{-1}]^b [L]^c = [M^a L^{b+c} T^{-b}] \\implies a=1, b=2, c=-1',
    solutionExplanation: 'Equating powers of M: a = 1. Powers of T: -b = -2 ⟹ b = 2. Powers of L: b + c = 1 ⟹ 2 + c = 1 ⟹ c = -1. Hence F = k m v² / r, corresponding to exponents (1, 2, -1).'
  },
  {
    id: 'pq_ana_3',
    number: 42,
    category: 'numerical',
    difficulty: 'Hard',
    topic: 'Dimensional Analysis & Applications',
    statement: 'In a new system of units, the fundamental unit of mass is chosen as 10 kg, the unit of length as 1 km, and the unit of time as 1 minute (60 s). In this system, what is the numerical value of 1 Joule of energy?',
    options: [
      '3.6 × 10⁻⁴',
      '2.78 × 10⁻⁴',
      '3.6 × 10⁴',
      '0.36'
    ],
    correctIndex: 0,
    solutionFormula: 'n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^1 \\left[\\frac{L_1}{L_2}\\right]^2 \\left[\\frac{T_1}{T_2}\\right]^{-2} = 1 \\times \\left[\\frac{1}{10}\\right] \\left[\\frac{1}{1000}\\right]^2 \\left[\\frac{1}{60}\\right]^{-2}',
    solutionExplanation: 'Energy [E] = [M L² T⁻²]. Here M₁ = 1 kg, M₂ = 10 kg; L₁ = 1 m, L₂ = 1000 m; T₁ = 1 s, T₂ = 60 s. n₂ = 1 × (1/10)¹ × (1/1000)² × (1/60)⁻² = (1/10) × 10⁻⁶ × 3600 = 3600 × 10⁻⁷ = 3.6 × 10⁻⁴ new units.'
  },
  {
    id: 'pq_ana_4',
    number: 43,
    category: 'conceptual',
    difficulty: 'IAT Standard',
    topic: 'Dimensional Analysis & Applications',
    statement: 'Which of the following physical formulas CANNOT be deduced using dimensional analysis alone?',
    options: [
      'The period of a simple pendulum: T = 2π √(l/g)',
      'The kinematic equation of displacement: s = u t + ½ a t²',
      'Stokes\' drag force law: F = 6π η r v',
      'The speed of transverse wave on a string: v = √(T/μ)'
    ],
    correctIndex: 1,
    solutionFormula: 's = u t + \\frac{1}{2} a t^2 \\text{ has additive terms connected by } + \\text{ (polynomial structure)}',
    solutionExplanation: 'Dimensional analysis assumes a product of powers Q = k Aᵃ Bᵇ Cᶜ. It fails completely when a physical relationship consists of additive terms connected by plus (+) or minus (-) signs, such as s = ut + ½at².'
  },
  {
    id: 'pq_ana_5',
    number: 44,
    category: 'conceptual',
    difficulty: 'Medium',
    topic: 'Dimensional Analysis & Applications',
    statement: 'Why does dimensional analysis fail to deduce a formula when a mechanical quantity depends on 4 mutually independent physical variables?',
    options: [
      'Because mechanical systems are inherently non-linear and chaotic.',
      'Because mechanics only provides 3 independent base dimensions [M, L, T], giving only 3 algebraic equations for 4 unknown exponents.',
      'Because the dimensionless constant k becomes an imaginary number.',
      'Because the Principle of Homogeneity does not apply to 4 variables.'
    ],
    correctIndex: 1,
    solutionFormula: '3 \\text{ equations (powers of M, L, T)} < 4 \\text{ unknown exponents } (a, b, c, d)',
    solutionExplanation: 'In mechanics, there are only 3 base dimensions: Mass [M], Length [L], and Time [T]. Equating powers yields exactly 3 simultaneous linear equations. If a quantity depends on 4 variables, there are 4 unknown exponents, making the system of equations algebraically indeterminate without additional physics.'
  }
];

export const REVISION_CHECKLIST = [
  { id: 1, text: 'Remember that numerical value is inversely proportional to unit: n ∝ 1/u' },
  { id: 2, text: 'Radian (rad) and Steradian (sr) are dimensionless [M⁰ L⁰ T⁰] but have SI units' },
  { id: 3, text: 'Memorize key electromagnetic dimensions: RC = T, L/R = T, √(LC) = T' },
  { id: 4, text: 'Leading zeros are NEVER significant; trailing zeros after a decimal ARE significant' },
  { id: 5, text: 'In addition/subtraction, round to least decimal places; in multiplication, round to least sig figs' },
  { id: 6, text: 'Power rule: In Z = Aᵖ / Bʳ, relative errors add constructively: %ΔZ = p(%ΔA) + r(%ΔB)' },
  { id: 7, text: 'Vernier Calipers: LC = 1 MSD – 1 VSD; True Reading = Observed – (Zero Error)' },
  { id: 8, text: 'Screw Gauge: LC = Pitch / Total CSD; subtract positive error, add negative error' }
];

export const CONVERSION_TABLE = [
  { from: '1 Newton (N)', to: '10⁵ dynes (CGS force)', factor: '1 N = 10⁵ dyne' },
  { from: '1 Joule (J)', to: '10⁷ ergs (CGS energy)', factor: '1 J = 10⁷ erg' },
  { from: '1 g/cm³ (CGS density)', to: '1000 kg/m³ (SI density)', factor: '1 g/cm³ = 10³ kg/m³' },
  { from: '1 Pascal (Pa)', to: '10 dyne/cm²', factor: '1 N/m² = 10 dyne/cm²' },
  { from: '1 Astronomical Unit (AU)', to: '1.496 × 10¹¹ meters', factor: 'Mean Earth-Sun distance' },
  { from: '1 Light Year (ly)', to: '9.46 × 10¹⁵ meters', factor: 'Distance light travels in 1 year' },
  { from: '1 Parsec (pc)', to: '3.08 × 10¹⁶ m ≈ 3.26 ly', factor: '1 AU subtends 1 arcsecond' },
  { from: '1 Electron-Volt (eV)', to: '1.602 × 10⁻¹⁹ Joules', factor: 'Atomic energy scale unit' },
  { from: '1 Angstrom (Å)', to: '10⁻¹⁰ meters = 0.1 nm', factor: 'Atomic lattice spacing' }
];
