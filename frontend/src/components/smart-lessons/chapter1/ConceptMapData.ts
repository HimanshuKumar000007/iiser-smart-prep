/**
 * IISER SmartPrep — Chapter 01 Units and Measurements
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 5 Core Syllabus Modules × 6 High-Yield Revision Branches = 30 Comprehensive Branches
 * High-yield formulas, physical derivations, exam traps, active recall, and micro-numericals.
 */

/* ── Type Definitions ─────────────────────────────────────────────────────── */

export type Difficulty = 'foundation' | 'application' | 'challenge';

export interface RecallItem {
  id: string;
  question: string;
  answer: string;
  explanation?: string;
  difficulty: Difficulty;
  conceptId?: string;
}

export interface NumericalExample {
  id: string;
  moduleId: string;
  title: string;
  question: string;
  formula?: string;
  steps: string[];
  answer: string;
  insight: string;
}

export interface ExamTrapItem {
  id: number;
  misconception: string;
  correction: string;
  example?: string;
  reason: string;
}

export interface MasterFormulaItem {
  quantity: string;
  dimensionalFormula: string;
  siUnit: string;
  definingRelation: string;
  category: 'Kinematics' | 'Mechanics' | 'Thermodynamics' | 'Electromagnetism' | 'Universal Constants';
}

export interface MicroDetail {
  keyIdea: string;
  formula?: string;
  formulaLabel?: string;
  example?: string;
  examTrap?: string;
  recallQuestion: string;
  recallAnswer: string;
  isHighYield?: boolean;
  specialType?: 'pendulum' | 'sigfig_comparison' | 'equation_comparison' | 'scaling_laws' | 'base_units_table' | 'work_torque';
}

export interface ConceptChildBranch {
  id: string;
  name: string;
  symbol?: string;
  formulaLatex?: string;
  baseUnitExpression?: string;
  memoryCue: string;
  hasTrap?: boolean;
  trapNote?: string;
}

export interface ConceptSubNode {
  id: string;
  code: string;
  title: string;
  shortCue: string;
  hasFormula: boolean;
  hasTrap: boolean;
  detail: MicroDetail;
  children?: ConceptChildBranch[];
}

export interface ConceptModuleData {
  id: string;
  moduleIndex: number;
  moduleNumber: number;
  streamId: 'stream_a' | 'stream_b';
  title: string;
  shortTitle: string;
  conceptCue: string;
  color: 'cyan' | 'amber' | 'emerald' | 'violet' | 'rose';
  iconName: string;
  outgoingProposition?: {
    targetModuleId: string;
    label: string;
    description: string;
  };
  concepts: ConceptSubNode[];
}

export interface StreamData {
  id: 'stream_a' | 'stream_b';
  title: string;
  subtitle: string;
  guidingQuestion: string;
  color: string;
  moduleIds: string[];
}

export interface CrossLinkData {
  id: string;
  sourceId: string;
  targetId: string;
  sourceLabel: string;
  targetLabel: string;
  relationLabel: string;
  proposition: string;
  pedagogicalNote: string;
}

export interface MicroChallengeItem {
  id: number;
  title: string;
  question: string;
  answer: string;
  explanation: string;
  category: string;
}

/* ── Chapter Focus & Metadata ────────────────────────────────────────────── */

export const CHAPTER_FOCUS = {
  chapterNumber: '01',
  subject: 'PHYSICS',
  chapterTitle: 'Units & Measurements',
  focusQuestion: 'How do we measure, represent, quantify error, and validate physical quantities?',
  description:
    'Complete NCERT-aligned academic concept map covering SI units, significant figures, dimensions, dimensional formulae, dimensional analysis, error propagation, and precision measuring instruments for IISER IAT.',
  stats: {
    streams: 2,
    modules: 7,
    concepts: 38,
    propositions: 11,
    crossLinks: 8
  }
};

/* ── Two Conceptual Streams ──────────────────────────────────────────────── */

export const STREAMS: StreamData[] = [
  {
    id: 'stream_a',
    title: 'Stream A · Measurement, Errors & Instruments',
    subtitle: 'Empirical Quantification',
    guidingQuestion: 'How do we measure with instruments, report uncertainties, and control significant figures?',
    color: 'cyan',
    moduleIds: ['m1', 'm2', 'm6', 'm7']
  },
  {
    id: 'stream_b',
    title: 'Stream B · Dimensional Reasoning',
    subtitle: 'Physical Structure & Consistency',
    guidingQuestion: 'How do we know whether a physical relationship is dimensionally consistent and predict scaling?',
    color: 'violet',
    moduleIds: ['m3', 'm4', 'm5']
  }
];

/* ── Cross-Concept Scientific Links (6 Required Master Links) ────────────── */

export const CROSS_LINKS: CrossLinkData[] = [
  {
    id: 'cl_1',
    sourceId: 'm1',
    targetId: 'm3',
    sourceLabel: 'SI Units',
    targetLabel: 'Dimensions',
    relationLabel: 'independent of unit system',
    proposition: 'Units specify measurement scales; dimensions describe the fundamental physical nature.',
    pedagogicalNote:
      'A quantity’s dimension (e.g. [F] = MLT⁻²) depends solely on physical nature, remaining invariant whether measured in SI (Newtons), CGS (dynes), or imperial units.'
  },
  {
    id: 'cl_2',
    sourceId: 'm1',
    targetId: 'm2',
    sourceLabel: 'SI Units',
    targetLabel: 'Significant Figures',
    relationLabel: 'governs reporting precision',
    proposition: 'Physical measurements obtained in SI units must be reported reflecting instrument precision.',
    pedagogicalNote:
      'Changing units (e.g. 2.4 m to 240 cm) does not change measurement uncertainty or increase significant figures.'
  },
  {
    id: 'cl_3',
    sourceId: 'm3',
    targetId: 'm4',
    sourceLabel: 'Dimensions',
    targetLabel: 'Dimensional Formulae',
    relationLabel: 'expressed through fundamental powers',
    proposition: 'Dimensional formulae represent physical quantities through fundamental-dimensional powers.',
    pedagogicalNote:
      'Every derived mechanical quantity can be systematically built from mass [M], length [L], and time [T] via governing laws.'
  },
  {
    id: 'cl_4',
    sourceId: 'm4',
    targetId: 'm5',
    sourceLabel: 'Dimensional Formulae',
    targetLabel: 'Dimensional Analysis',
    relationLabel: 'establishes scaling and consistency',
    proposition: 'Dimensional comparisons use these formulae to establish scaling laws and verify algebraic consistency.',
    pedagogicalNote:
      'Equating exponents of M, L, and T across equations allows discovery of proportional dependencies without solving differential equations.'
  },
  {
    id: 'cl_5',
    sourceId: 'm5',
    targetId: 'm1',
    sourceLabel: 'Dimensional Analysis',
    targetLabel: 'Unit Conversion',
    relationLabel: 'determines conversion factor',
    proposition: 'Dimensional powers dictate how unit-conversion factors combine.',
    pedagogicalNote:
      'In n₂ = n₁ [M₁/M₂]ᵃ [L₁/L₂]ᵇ [T₁/T₂]ᶜ, the exponents a, b, c determine the exact factor (e.g. 1 N = 10⁵ dyne).'
  },
  {
    id: 'cl_6',
    sourceId: 'm2',
    targetId: 'm4',
    sourceLabel: 'Significant Figures',
    targetLabel: 'Calculated Results',
    relationLabel: 'constrains experimental precision',
    proposition: 'Precision rules determine how measured calculations should be reported.',
    pedagogicalNote:
      'Even when an equation is 100% dimensionally homogeneous, experimental validation requires rounding final products to the least precise factor.'
  },
  {
    id: 'cl_7',
    sourceId: 'm2',
    targetId: 'm6',
    sourceLabel: 'Significant Figures',
    targetLabel: 'Error Propagation',
    relationLabel: 'governs uncertainty alignment',
    proposition: 'Decimal precision of reported mean values must match propagated absolute uncertainty Δx.',
    pedagogicalNote:
      'Significant-figure rounding determines the decimal place to which propagated absolute errors (e.g. ρ = 3.07 ± 0.18 g/cm³) are reported.'
  },
  {
    id: 'cl_8',
    sourceId: 'm6',
    targetId: 'm7',
    sourceLabel: 'Least Count Error',
    targetLabel: 'Vernier & Screw Gauge',
    relationLabel: 'bounds reading uncertainty',
    proposition: 'Instrument least count establishes the baseline random/instrumental uncertainty of direct length measurements.',
    pedagogicalNote:
      'Systematic zero error must be subtracted algebraically before estimating percentage errors across derived geometric volumes.'
  }
];

/* ── 5 Core Modules × 6 Concepts = 30 Revision Branches ───────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ══════════════════════════════════════════════════════════════════════════
     MODULE 01: THE INTERNATIONAL SYSTEM OF UNITS (SI UNITS)
     ══════════════════════════════════════════════════════════════════════════ */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'The International System of Units',
    shortTitle: 'SI Units',
    conceptCue: 'One universal language for measurement',
    color: 'cyan',
    iconName: 'Ruler',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'results reported with',
      description: 'Physical measurements obtained in SI units must be reported reflecting instrument precision.'
    },
    concepts: [
      /* 1.1 Seven Base Units */
      {
        id: 'm1_a',
        code: 'A',
        title: 'Seven Base Units',
        shortCue: 'm, kg, s, A, K, mol, cd',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Seven mutually independent foundational standards defined by invariant universal physical constants.',
          formula: '\\text{Base Standards: } \\mathrm{m, \\; kg, \\; s, \\; A, \\; K, \\; mol, \\; cd}',
          formulaLabel: 'Seven SI base quantities',
          example: 'Length: metre (m), Mass: kilogram (kg), Time: second (s), Current: ampere (A), Temperature: kelvin (K), Amount: mole (mol), Luminous intensity: candela (cd).',
          examTrap: 'The base unit of mass is the KILOGRAM (kg), not gram. It is the only SI base unit that incorporates a metric prefix in its definition.',
          recallQuestion: 'Which SI base unit contains a metric prefix in its standard definition?',
          recallAnswer: 'The kilogram (kg). Gram is not the base unit.',
          isHighYield: true,
          specialType: 'base_units_table'
        },
        children: [
          {
            id: 'm1_a_1',
            name: 'Metre (Length)',
            symbol: 'm',
            formulaLatex: 'c = 299\\,792\\,458\\,\\mathrm{m/s}',
            baseUnitExpression: '\\mathrm{m}',
            memoryCue: 'Defined by the invariant speed of light c'
          },
          {
            id: 'm1_a_2',
            name: 'Kilogram (Mass)',
            symbol: 'kg',
            formulaLatex: 'h = 6.626\\times 10^{-34}\\,\\mathrm{J\\cdot s}',
            baseUnitExpression: '\\mathrm{kg}',
            memoryCue: 'Defined by Planck constant h (Only base unit with prefix!)',
            hasTrap: true,
            trapNote: 'Base unit is kg, not gram!'
          },
          {
            id: 'm1_a_3',
            name: 'Second (Time)',
            symbol: 's',
            formulaLatex: '\\Delta\\nu_{\\mathrm{Cs}} = 9\\,192\\,631\\,770\\,\\mathrm{Hz}',
            baseUnitExpression: '\\mathrm{s}',
            memoryCue: 'Defined by Cs-133 hyperfine transition frequency'
          },
          {
            id: 'm1_a_4',
            name: 'Ampere (Current)',
            symbol: 'A',
            formulaLatex: 'e = 1.602\\times 10^{-19}\\,\\mathrm{C}',
            baseUnitExpression: '\\mathrm{A}',
            memoryCue: 'Defined by the elementary charge e'
          },
          {
            id: 'm1_a_5',
            name: 'Kelvin (Temperature)',
            symbol: 'K',
            formulaLatex: 'k_B = 1.380\\times 10^{-23}\\,\\mathrm{J/K}',
            baseUnitExpression: '\\mathrm{K}',
            memoryCue: 'Defined by the Boltzmann constant kB'
          },
          {
            id: 'm1_a_6',
            name: 'Mole (Amount)',
            symbol: 'mol',
            formulaLatex: 'N_A = 6.022\\times 10^{23}\\,\\mathrm{mol}^{-1}',
            baseUnitExpression: '\\mathrm{mol}',
            memoryCue: 'Defined by the Avogadro constant NA'
          },
          {
            id: 'm1_a_7',
            name: 'Candela (Luminous)',
            symbol: 'cd',
            formulaLatex: 'K_{\\mathrm{cd}} = 683\\,\\mathrm{lm/W}',
            baseUnitExpression: '\\mathrm{cd}',
            memoryCue: 'Defined by luminous efficacy of 540 THz radiation'
          }
        ]
      },

      /* 1.2 Derived Units */
      {
        id: 'm1_b',
        code: 'B',
        title: 'Derived Units',
        shortCue: 'N, J, Pa, W, Hz',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Quantities formed by algebraic multiplication and division of base units; named units like Newton and Joule are shorthand.',
          formula: '\\begin{aligned} 1\\,\\mathrm{N} &= 1\\,\\mathrm{kg}\\cdot\\mathrm{m}\\cdot\\mathrm{s}^{-2}, \\quad & 1\\,\\mathrm{J} &= 1\\,\\mathrm{kg}\\cdot\\mathrm{m}^2\\cdot\\mathrm{s}^{-2} \\\\ 1\\,\\mathrm{Pa} &= 1\\,\\mathrm{kg}\\cdot\\mathrm{m}^{-1}\\cdot\\mathrm{s}^{-2}, \\quad & 1\\,\\mathrm{W} &= 1\\,\\mathrm{kg}\\cdot\\mathrm{m}^2\\cdot\\mathrm{s}^{-3} \\end{aligned}',
          formulaLabel: 'Derived unit combinations',
          example: 'Force = Mass × Accel ⟹ N = kg × (m/s²) = kg·m·s⁻²; Pressure = Force / Area ⟹ Pa = N/m² = kg·m⁻¹·s⁻².',
          examTrap: 'Never combine units with plus signs! Units multiply and divide algebraically (e.g. N = kg·m·s⁻², never kg + m + s).',
          recallQuestion: 'Express 1 Pascal (Pa) of pressure purely in SI base units.',
          recallAnswer: '1 Pa = 1 kg·m⁻¹·s⁻²',
          isHighYield: true
        },
        children: [
          {
            id: 'm1_b_1',
            name: 'Newton (Force)',
            symbol: 'N',
            formulaLatex: '1\\,\\mathrm{N} = 1\\,\\mathrm{kg}\\cdot\\mathrm{m}\\cdot\\mathrm{s}^{-2}',
            baseUnitExpression: '\\mathrm{kg}\\cdot\\mathrm{m}\\cdot\\mathrm{s}^{-2}',
            memoryCue: 'F = ma'
          },
          {
            id: 'm1_b_2',
            name: 'Joule (Energy / Work)',
            symbol: 'J',
            formulaLatex: '1\\,\\mathrm{J} = 1\\,\\mathrm{kg}\\cdot\\mathrm{m}^2\\cdot\\mathrm{s}^{-2}',
            baseUnitExpression: '\\mathrm{kg}\\cdot\\mathrm{m}^2\\cdot\\mathrm{s}^{-2}',
            memoryCue: 'W = F · d'
          },
          {
            id: 'm1_b_3',
            name: 'Pascal (Pressure)',
            symbol: 'Pa',
            formulaLatex: '1\\,\\mathrm{Pa} = 1\\,\\mathrm{kg}\\cdot\\mathrm{m}^{-1}\\cdot\\mathrm{s}^{-2}',
            baseUnitExpression: '\\mathrm{kg}\\cdot\\mathrm{m}^{-1}\\cdot\\mathrm{s}^{-2}',
            memoryCue: 'P = F / A'
          },
          {
            id: 'm1_b_4',
            name: 'Watt (Power)',
            symbol: 'W',
            formulaLatex: '1\\,\\mathrm{W} = 1\\,\\mathrm{kg}\\cdot\\mathrm{m}^2\\cdot\\mathrm{s}^{-3}',
            baseUnitExpression: '\\mathrm{kg}\\cdot\\mathrm{m}^2\\cdot\\mathrm{s}^{-3}',
            memoryCue: 'P = W / t'
          },
          {
            id: 'm1_b_5',
            name: 'Hertz (Frequency)',
            symbol: 'Hz',
            formulaLatex: '1\\,\\mathrm{Hz} = 1\\,\\mathrm{s}^{-1}',
            baseUnitExpression: '\\mathrm{s}^{-1}',
            memoryCue: 'f = 1 / T'
          }
        ]
      },

      /* 1.3 SI Prefixes */
      {
        id: 'm1_c',
        code: 'C',
        title: 'SI Prefixes',
        shortCue: 'G (10⁹) to p (10⁻¹²)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Systematic decimal multipliers spanning 21 orders of magnitude for macroscopic and subatomic scales.',
          formula: '\\mathrm{G}=10^9, \\; \\mathrm{M}=10^6, \\; \\mathrm{k}=10^3, \\; \\mathrm{c}=10^{-2}, \\; \\mathrm{m}=10^{-3}, \\; \\mu=10^{-6}, \\; \\mathrm{n}=10^{-9}, \\; \\mathrm{p}=10^{-12}',
          formulaLabel: 'Standard decimal multipliers',
          example: 'Laser wavelength: 532 nm = 532 × 10⁻⁹ m = 0.532 µm.',
          examTrap: "Case sensitivity is absolute: 'm' is milli (10⁻³) while 'M' is mega (10⁶); their multiplier ratio is 10⁹!",
          recallQuestion: 'Convert 5 µm to metres.',
          recallAnswer: '5 × 10⁻⁶ m',
          isHighYield: true
        },
        children: [
          {
            id: 'm1_c_1',
            name: 'Giga (G)',
            symbol: '10^9',
            formulaLatex: '1\\,\\mathrm{GHz} = 10^9\\,\\mathrm{Hz}',
            memoryCue: 'One billion times (10⁹)'
          },
          {
            id: 'm1_c_2',
            name: 'Mega (M)',
            symbol: '10^6',
            formulaLatex: '1\\,\\mathrm{MHz} = 10^6\\,\\mathrm{Hz}',
            memoryCue: 'One million times (10⁶)'
          },
          {
            id: 'm1_c_3',
            name: 'Kilo (k)',
            symbol: '10^3',
            formulaLatex: '1\\,\\mathrm{km} = 10^3\\,\\mathrm{m}',
            memoryCue: 'One thousand times (10³)'
          },
          {
            id: 'm1_c_4',
            name: 'Centi & Milli',
            symbol: '10^{-2}, 10^{-3}',
            formulaLatex: '1\\,\\mathrm{cm} = 10^{-2}\\,\\mathrm{m}, \\; 1\\,\\mathrm{mm} = 10^{-3}\\,\\mathrm{m}',
            memoryCue: 'Hundredth & thousandth parts'
          },
          {
            id: 'm1_c_5',
            name: 'Micro & Nano',
            symbol: '10^{-6}, 10^{-9}',
            formulaLatex: '\\mu = 10^{-6}, \\; \\mathrm{n} = 10^{-9}',
            memoryCue: 'Microscopic & atomic scale'
          },
          {
            id: 'm1_c_6',
            name: 'Pico & Femto',
            symbol: '10^{-12}, 10^{-15}',
            formulaLatex: '\\mathrm{p} = 10^{-12}, \\; \\mathrm{f} = 10^{-15}',
            memoryCue: 'Subatomic & nuclear (fermi)'
          }
        ]
      },

      /* 1.4 Unit Conversion */
      {
        id: 'm1_d',
        code: 'D',
        title: 'Unit Conversion',
        shortCue: '1 cm² = 10⁻⁴ m²',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'When converting areas or volumes, the entire linear conversion factor must be squared or cubed accordingly.',
          formula: '1\\,\\mathrm{cm}^2 = (10^{-2}\\,\\mathrm{m})^2 = 10^{-4}\\,\\mathrm{m}^2, \\quad 1\\,\\mathrm{cm}^3 = 10^{-6}\\,\\mathrm{m}^3, \\quad 1\\,\\mathrm{km/h} = \\frac{5}{18}\\,\\mathrm{m/s}',
          formulaLabel: 'Exponential conversion law',
          example: 'Speed conversion: 72 km/h = 72 × (5/18) = 20 m/s. Water density: 1 g/cm³ = (10⁻³ kg) / (10⁻⁶ m³) = 1000 kg/m³.',
          examTrap: '1 cm² is NEVER 10⁻² m²! It is (10⁻² m)² = 10⁻⁴ m². Always square the prefix power when converting areas.',
          recallQuestion: 'Convert 1 cubic centimetre (1 cm³) into cubic metres (m³).',
          recallAnswer: '1 cm³ = 10⁻⁶ m³ (since (10⁻² m)³ = 10⁻⁶ m³).',
          isHighYield: true
        },
        children: [
          {
            id: 'm1_d_1',
            name: 'Length Conversion',
            symbol: 'm → cm',
            formulaLatex: '1\\,\\mathrm{m} = 100\\,\\mathrm{cm} = 10^3\\,\\mathrm{mm}',
            memoryCue: 'Linear metric scale'
          },
          {
            id: 'm1_d_2',
            name: 'Area Conversion',
            symbol: 'cm² → m²',
            formulaLatex: '1\\,\\mathrm{cm}^2 = (10^{-2}\\,\\mathrm{m})^2 = 10^{-4}\\,\\mathrm{m}^2',
            memoryCue: 'Square the prefix factor!',
            hasTrap: true,
            trapNote: '1 cm² ≠ 10⁻² m²!'
          },
          {
            id: 'm1_d_3',
            name: 'Volume Conversion',
            symbol: 'cm³ → m³',
            formulaLatex: '1\\,\\mathrm{cm}^3 = 10^{-6}\\,\\mathrm{m}^3 = 1\\,\\mathrm{mL}',
            memoryCue: 'Cube the prefix factor!'
          },
          {
            id: 'm1_d_4',
            name: 'Speed Conversion',
            symbol: 'km/h → m/s',
            formulaLatex: '1\\,\\mathrm{km/h} = \\frac{5}{18}\\,\\mathrm{m/s} \\; (72\\,\\mathrm{km/h} = 20\\,\\mathrm{m/s})',
            memoryCue: 'Multiply by 5/18 factor'
          },
          {
            id: 'm1_d_5',
            name: 'Density Conversion',
            symbol: 'g/cm³ → kg/m³',
            formulaLatex: '1\\,\\mathrm{g/cm}^3 = 1000\\,\\mathrm{kg/m}^3',
            memoryCue: 'Water standard density'
          }
        ]
      },

      /* 1.5 Dimensionless Units */
      {
        id: 'm1_e',
        code: 'E',
        title: 'Dimensionless Units',
        shortCue: 'rad, sr (dimensionless)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Plane angle and solid angle are dimensionless derived units with special SI names for the unit one ([M⁰L⁰T⁰]).',
          formula: '\\theta = \\frac{s}{r} \\; [\\mathrm{rad}], \\quad \\Omega = \\frac{A}{r^2} \\; [\\mathrm{sr}], \\quad [\\theta] = [\\Omega] = [1]',
          formulaLabel: 'Geometric dimensionless ratios',
          example: 'An arc of s = 2 m on a circle of radius r = 4 m subtends θ = 2/4 = 0.5 rad. It has units (radians) but zero dimension [M⁰L⁰T⁰].',
          examTrap: 'Radian and steradian are NOT base units! They are derived SI units with special names for pure ratios.',
          recallQuestion: 'Can a physical quantity possess an SI unit while being physically dimensionless?',
          recallAnswer: 'Yes. Plane angle (radian) and solid angle (steradian) have units but are dimensionless [M⁰L⁰T⁰].',
          isHighYield: false
        },
        children: [
          {
            id: 'm1_e_1',
            name: 'Radian (rad)',
            symbol: 'rad',
            formulaLatex: '\\theta = \\frac{s}{r} \\; [\\mathrm{rad}], \\; [\\theta] = [1]',
            memoryCue: 'Plane angle arc-to-radius ratio'
          },
          {
            id: 'm1_e_2',
            name: 'Steradian (sr)',
            symbol: 'sr',
            formulaLatex: '\\Omega = \\frac{A}{r^2} \\; [\\mathrm{sr}], \\; [\\Omega] = [1]',
            memoryCue: 'Solid angle spherical cap ratio'
          },
          {
            id: 'm1_e_3',
            name: 'Refractive Index (μ)',
            symbol: 'μ',
            formulaLatex: '\\mu = \\frac{c}{v} \\; [\\text{unitless}]',
            memoryCue: 'Pure ratio of light speeds'
          },
          {
            id: 'm1_e_4',
            name: 'Mechanical Strain',
            symbol: 'ε',
            formulaLatex: '\\varepsilon = \\frac{\\Delta L}{L} \\; [\\text{unitless}]',
            memoryCue: 'Fractional dimensional change'
          }
        ]
      },

      /* 1.6 Physical Quantity vs Unit */
      {
        id: 'm1_f',
        code: 'F',
        title: 'Quantity vs Unit',
        shortCue: 'Q = n × u (invariance)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'A physical quantity equals numerical value × unit (Q = n · u). Changing units alters n, but the physical magnitude and its precision remain unchanged.',
          formula: 'Q = n_1 u_1 = n_2 u_2 \\implies n \\propto \\frac{1}{u}',
          formulaLabel: 'Inverse scaling of numerical value and unit',
          example: '1 m = 100 cm = 1000 mm. Larger unit yields smaller numerical value, but physical length is invariant.',
          examTrap: 'Changing the unit of a measurement does NOT change the precision or significant figures of the recorded data.',
          recallQuestion: 'If a unit becomes 10 times larger, what happens to the numerical value of the measured quantity?',
          recallAnswer: 'It becomes 10 times smaller (n ∝ 1/u).',
          isHighYield: false
        },
        children: [
          {
            id: 'm1_f_1',
            name: 'Magnitude Invariance',
            symbol: 'Q = const',
            formulaLatex: 'Q = n_1 u_1 = n_2 u_2',
            memoryCue: 'Physical reality is independent of unit'
          },
          {
            id: 'm1_f_2',
            name: 'Inverse Scaling Law',
            symbol: 'n ∝ 1/u',
            formulaLatex: '\\frac{n_1}{n_2} = \\frac{u_2}{u_1}',
            memoryCue: 'Larger unit yields smaller numerical value'
          },
          {
            id: 'm1_f_3',
            name: 'Precision Invariance',
            symbol: 'SF = const',
            formulaLatex: '2.4\\,\\mathrm{m} = 2.4\\times 10^2\\,\\mathrm{cm}',
            memoryCue: 'Unit changes never alter significant figures'
          }
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════════════════════════════
     MODULE 02: SIGNIFICANT FIGURES
     ══════════════════════════════════════════════════════════════════════════ */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Significant Figures',
    shortTitle: 'Significant Figures',
    conceptCue: 'Report only justified precision',
    color: 'amber',
    iconName: 'Hash',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'structured by',
      description: 'Quantities and their precision are organized by physical dimensions.'
    },
    concepts: [
      /* 2.1 Counting Rules */
      {
        id: 'm2_a',
        code: 'A',
        title: 'Counting Rules',
        shortCue: '125.4 → 4 SF, 0.0045 → 2 SF',
        hasFormula: false,
        hasTrap: false,
        detail: {
          keyIdea: 'All non-zero digits are significant. Trapped zeros count; leading zeros never count.',
          formula: '125.4 \\implies 4\\,\\text{SF}, \\quad 0.00450 \\implies 3\\,\\text{SF}, \\quad 200.0 \\implies 4\\,\\text{SF}',
          formulaLabel: 'General counting principles',
          example: '125.4 has 4 SF; 0.00450 has 3 SF (4, 5, trailing 0); 3.040 has 4 SF; 200.0 has 4 SF.',
          examTrap: 'Do not count leading zeros! They merely locate the decimal point.',
          recallQuestion: 'How many significant figures are in 0.003040?',
          recallAnswer: 'Four (3, 0, 4, 0).',
          isHighYield: true
        },
        children: [
          {
            id: 'm2_a_1',
            name: 'Non-zero Digits',
            symbol: '1–9',
            formulaLatex: '125.4 \\implies 4\\,\\text{SF}',
            memoryCue: 'All non-zero numbers are significant'
          },
          {
            id: 'm2_a_2',
            name: 'Embedded Zeros',
            symbol: '3.040',
            formulaLatex: '3.040 \\implies 4\\,\\text{SF}',
            memoryCue: 'Zeros between non-zeros always count'
          },
          {
            id: 'm2_a_3',
            name: 'Leading Zeros',
            symbol: '0.00450',
            formulaLatex: '0.00450 \\implies 3\\,\\text{SF}',
            memoryCue: 'Leading zeros never count!'
          }
        ]
      },

      /* 2.2 Zero Rules */
      {
        id: 'm2_b',
        code: 'B',
        title: 'Zero Rules',
        shortCue: 'Leading: No · Captive: Yes',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea: 'Leading zeros never count. Captive zeros always count. Trailing zeros after decimal count. Integer trailing zeros are ambiguous.',
          formula: '0.0025 \\implies 2\\,\\text{SF}, \\quad 1002 \\implies 4\\,\\text{SF}, \\quad 2.500 \\implies 4\\,\\text{SF}, \\quad 2.00\\times 10^3 \\implies 3\\,\\text{SF}',
          formulaLabel: 'Four-category zero classification',
          example: '0.0025 (2 SF), 1002 (4 SF), 2.500 (4 SF). Integer 2000 is ambiguous without scientific notation (use 2.00 × 10³ for 3 SF).',
          examTrap: 'Do not count every zero automatically! Trailing zeros without a decimal point are ambiguous. Always use scientific notation.',
          recallQuestion: 'Write 2000 to precisely three significant figures.',
          recallAnswer: '2.00 × 10³',
          isHighYield: true
        },
        children: [
          {
            id: 'm2_b_1',
            name: 'Leading Zeros',
            symbol: '0.0025',
            formulaLatex: '0.0025 \\implies 2\\,\\text{SF}',
            memoryCue: 'Never significant (position markers)'
          },
          {
            id: 'm2_b_2',
            name: 'Captive Zeros',
            symbol: '1002',
            formulaLatex: '1002 \\implies 4\\,\\text{SF}',
            memoryCue: 'Always significant (sandwiched)'
          },
          {
            id: 'm2_b_3',
            name: 'Trailing Decimal Zeros',
            symbol: '2.500',
            formulaLatex: '2.500 \\implies 4\\,\\text{SF}',
            memoryCue: 'Always significant after decimal'
          },
          {
            id: 'm2_b_4',
            name: 'Scientific Notation',
            symbol: '2.00 × 10³',
            formulaLatex: '2.00\\times 10^3 \\implies 3\\,\\text{SF}',
            memoryCue: 'Eliminates integer trailing zero ambiguity'
          }
        ]
      },

      /* 2.3 Multiplication / Division */
      {
        id: 'm2_c',
        code: 'C',
        title: 'Multiplication / Division',
        shortCue: 'Fewest SF factor governs',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'In multiplication or division, the final reported result must retain only as many significant figures as the factor with the fewest significant figures.',
          formula: '2.4 \\text{ (2 SF)} \\times 3.12 \\text{ (3 SF)} = 7.488 \\implies 7.5 \\text{ (2 SF)}',
          formulaLabel: 'Count law for multiplication and division',
          example: '2.5 (2 SF) × 3.42 (3 SF) = 8.55 ⟹ 8.6 (rounded to 2 SF because 2.5 has 2 SF).',
          examTrap: 'Do not count decimal places in multiplication! Count total significant figures across measured factors.',
          recallQuestion: 'What governs precision in multiplication and division?',
          recallAnswer: 'The factor containing the fewest significant figures.',
          isHighYield: true,
          specialType: 'sigfig_comparison'
        },
        children: [
          {
            id: 'm2_c_1',
            name: 'Factor Count Law',
            symbol: 'min(SF)',
            formulaLatex: '\\text{Result SF} = \\min(\\text{Factor SFs})',
            memoryCue: 'Count total SF of each input factor'
          },
          {
            id: 'm2_c_2',
            name: 'Standard Calculation',
            symbol: '2.4 × 3.12',
            formulaLatex: '2.4 \\times 3.12 = 7.488 \\to 7.5',
            memoryCue: 'Round product to 2 SF bottleneck'
          },
          {
            id: 'm2_c_3',
            name: 'Division Check',
            symbol: '8.55 / 2.5',
            formulaLatex: '8.55 / 2.5 = 3.42 \\to 3.4',
            memoryCue: 'Denominator SF limits result'
          }
        ]
      },

      /* 2.4 Addition / Subtraction */
      {
        id: 'm2_d',
        code: 'D',
        title: 'Addition / Subtraction',
        shortCue: 'Least decimal place governs',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'In addition or subtraction, the result cannot be more precise than the measurement with the least precise decimal position.',
          formula: '12.1 \\text{ (1 dec)} + 0.004 \\text{ (3 dec)} = 12.104 \\implies 12.1 \\text{ (1 dec)}',
          formulaLabel: 'Position law for addition and subtraction',
          example: '18.425 cm (3 dec) - 7.2 cm (1 dec) = 11.225 cm ⟹ 11.2 cm (rounded to 1 decimal place).',
          examTrap: 'Addition/subtraction is governed by DECIMAL PLACES, not total significant figures. These two rules are NOT interchangeable!',
          recallQuestion: 'Which rule applies to addition: total significant figures or decimal places?',
          recallAnswer: 'Least precise decimal place value.',
          isHighYield: true
        },
        children: [
          {
            id: 'm2_d_1',
            name: 'Decimal Position Law',
            symbol: 'min(dec)',
            formulaLatex: '\\text{Result dec} = \\min(\\text{Input dec places})',
            memoryCue: 'Least precise column dictates result'
          },
          {
            id: 'm2_d_2',
            name: 'Standard Addition',
            symbol: '12.1 + 0.004',
            formulaLatex: '12.1 + 0.004 = 12.104 \\to 12.1',
            memoryCue: '1 decimal place bottleneck'
          },
          {
            id: 'm2_d_3',
            name: 'Catastrophic Cancellation',
            symbol: 'Δx = x₂ - x₁',
            formulaLatex: '1.002 - 1.001 = 0.001 \\text{ (1 SF)}',
            memoryCue: 'Subtraction of close numbers loses SF'
          }
        ]
      },

      /* 2.5 Rounding Guidelines */
      {
        id: 'm2_e',
        code: 'E',
        title: 'Rounding Guidelines',
        shortCue: 'Retain guard digits; round at end',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea: 'Retain guard digits during intermediate calculations; round only the final reported value to avoid cumulative round-off error.',
          formula: '3.478 \\implies 3.48 \\text{ (3 SF)}, \\quad 0.005678 \\implies 0.00568 \\text{ (3 SF)}',
          formulaLabel: 'Precision preservation protocol',
          example: '3.478 rounds to 3.48 (next digit 8 > 5); 0.005678 rounds to 0.00568 (3 SF).',
          examTrap: 'Never round intermediate steps in a multi-step calculation. Keep 1–2 extra guard digits and round only the final answer.',
          recallQuestion: 'When should numerical values be rounded in a multi-step physics problem?',
          recallAnswer: 'Only at the very final reporting step.',
          isHighYield: false
        },
        children: [
          {
            id: 'm2_e_1',
            name: 'Guard Digits',
            symbol: '+1 digit',
            formulaLatex: '\\text{Keep } \\ge 1 \\text{ extra digit in steps}',
            memoryCue: 'Prevents cumulative round-off drift'
          },
          {
            id: 'm2_e_2',
            name: 'Threshold Rule',
            symbol: 'd ≥ 5',
            formulaLatex: '3.478 \\to 3.48 \\quad (8 > 5)',
            memoryCue: 'Digit > 5 rounds up, < 5 drops'
          },
          {
            id: 'm2_e_3',
            name: 'Leading Zero Invariance',
            symbol: '0.005678',
            formulaLatex: '0.005678 \\to 0.00568 \\text{ (3 SF)}',
            memoryCue: 'Zeros before 5 do not affect rounding'
          }
        ]
      },

      /* 2.6 Exact vs Measured Numbers */
      {
        id: 'm2_f',
        code: 'F',
        title: 'Exact vs Measured Numbers',
        shortCue: 'Exact = infinite SF (no limit)',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea: 'Counted quantities (e.g. 5 apples) and defined conversion factors (e.g. 1 in = 2.54 cm) have infinite significant figures and do not limit reported precision.',
          formula: '\\text{Circumference } = 2\\pi r \\implies 2 \\text{ and } \\pi \\text{ have infinite SF}',
          formulaLabel: 'Exact number distinction',
          example: 'Average speed over 3 laps = Distance / 3. The integer 3 has infinite SF; distance alone limits precision.',
          examTrap: 'Exact counting numbers (like 2 in 2πr) never limit the significant figures of calculated results.',
          recallQuestion: 'Do exact numbers or defined constants limit the significant figures of a result?',
          recallAnswer: 'No, exact numbers have infinite significant figures.',
          isHighYield: false
        },
        children: [
          {
            id: 'm2_f_1',
            name: 'Counted Quantities',
            symbol: 'n = 1, 2, 3...',
            formulaLatex: '\\text{Counted: } \\infty\\,\\text{SF}',
            memoryCue: 'Discrete objects have exact integer values'
          },
          {
            id: 'm2_f_2',
            name: 'Defined Multipliers',
            symbol: '2, 4π, 1/2',
            formulaLatex: 'C = 2\\pi r \\implies 2, \\pi \\text{ exact}',
            memoryCue: 'Geometric factors do not limit precision'
          },
          {
            id: 'm2_f_3',
            name: 'Unit Invariance',
            symbol: '2.4 m = 240 cm',
            formulaLatex: '2.4\\,\\mathrm{m} \\implies 2\\,\\text{SF}',
            memoryCue: 'Unit changes never alter measurement SF'
          }
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════════════════════════════
     MODULE 03: DIMENSIONS OF PHYSICAL QUANTITIES
     ══════════════════════════════════════════════════════════════════════════ */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_b',
    title: 'Dimensions of Physical Quantities',
    shortTitle: 'Dimensions',
    conceptCue: 'Physical quantities expressed through fundamental powers',
    color: 'emerald',
    iconName: 'Boxes',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'combined into',
      description: 'Dimensions are combined into algebraic dimensional equations.'
    },
    concepts: [
      /* 3.1 Fundamental Dimensions */
      {
        id: 'm3_a',
        code: 'A',
        title: 'Fundamental Dimensions',
        shortCue: '[Q] = Mᵃ Lᵇ Tᶜ Iᵈ Θᵉ Nᶠ Jᵍ',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea: 'The dimensions of a physical quantity describe its qualitative nature expressed as powers of fundamental dimensions: M, L, T, I, Θ, N, J.',
          formula: '[Q] = \\mathrm{M}^a \\mathrm{L}^b \\mathrm{T}^c \\mathrm{I}^d \\Theta^e \\mathrm{N}^f \\mathrm{J}^g',
          formulaLabel: 'Fundamental dimensional power formula',
          example: 'Mass (M), Length (L), Time (T), Current (I), Temperature (Θ), Amount (N), Luminous Intensity (J). Exponents describe dimensional dependence.',
          examTrap: 'Square brackets [Q] denote the dimensional formula, not units. Never write unit abbreviations inside dimensional equations.',
          recallQuestion: 'What are the 3 primary mechanical dimensions?',
          recallAnswer: 'Mass [M], Length [L], and Time [T].',
          isHighYield: true
        },
        children: [
          {
            id: 'm3_a_1',
            name: 'Mass [M]',
            symbol: 'M',
            formulaLatex: '[m] = \\mathrm{M}',
            memoryCue: 'Inertial and gravitational mass'
          },
          {
            id: 'm3_a_2',
            name: 'Length [L]',
            symbol: 'L',
            formulaLatex: '[\\ell] = \\mathrm{L}',
            memoryCue: 'Spatial extension and displacement'
          },
          {
            id: 'm3_a_3',
            name: 'Time [T]',
            symbol: 'T',
            formulaLatex: '[t] = \\mathrm{T}',
            memoryCue: 'Temporal duration and interval'
          },
          {
            id: 'm3_a_4',
            name: 'Current [I]',
            symbol: 'I',
            formulaLatex: '[i] = \\mathrm{I}',
            memoryCue: 'Rate of electric charge transfer'
          },
          {
            id: 'm3_a_5',
            name: 'Temperature [Θ]',
            symbol: 'Θ',
            formulaLatex: '[T_{\\text{temp}}] = \\Theta',
            memoryCue: 'Thermodynamic equilibrium state'
          }
        ]
      },

      /* 3.2 Kinematic Dimensions */
      {
        id: 'm3_b',
        code: 'B',
        title: 'Kinematic Dimensions',
        shortCue: '[v] = LT⁻¹, [a] = LT⁻²',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea: 'Motion descriptors independent of mass: Displacement [L] → Velocity [LT⁻¹] → Acceleration [LT⁻²].',
          formula: '[s] = \\mathrm{L}, \\quad [v] = \\mathrm{LT}^{-1}, \\quad [a] = \\mathrm{LT}^{-2}, \\quad [\\omega] = [f] = \\mathrm{T}^{-1}',
          formulaLabel: 'Kinematic dimensional chain',
          example: 'Velocity = position / time [L/T] = LT⁻¹; Acceleration = velocity / time [(LT⁻¹)/T] = LT⁻².',
          examTrap: 'Frequency and angular velocity share dimensions [T⁻¹], but frequency has unit Hertz while angular velocity has unit rad/s.',
          recallQuestion: 'What are the dimensions of acceleration?',
          recallAnswer: '[LT⁻²]',
          isHighYield: true
        },
        children: [
          {
            id: 'm3_b_1',
            name: 'Velocity',
            symbol: '[v]',
            formulaLatex: '[v] = \\mathrm{LT}^{-1}',
            memoryCue: 'Rate of displacement'
          },
          {
            id: 'm3_b_2',
            name: 'Acceleration',
            symbol: '[a]',
            formulaLatex: '[a] = \\mathrm{LT}^{-2}',
            memoryCue: 'Rate of velocity change'
          },
          {
            id: 'm3_b_3',
            name: 'Angular Velocity',
            symbol: '[ω]',
            formulaLatex: '[\\omega] = \\mathrm{T}^{-1}',
            memoryCue: 'Angle rate (radians are [1])'
          },
          {
            id: 'm3_b_4',
            name: 'Frequency',
            symbol: '[f]',
            formulaLatex: '[f] = \\mathrm{T}^{-1}',
            memoryCue: 'Cycles per second'
          }
        ]
      },

      /* 3.3 Force and Momentum */
      {
        id: 'm3_c',
        code: 'C',
        title: 'Force and Momentum',
        shortCue: '[F] = MLT⁻², [p] = MLT⁻¹',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Dynamic quantities coupling mass with kinematics: Force [MLT⁻²]; Linear Momentum and Impulse [MLT⁻¹].',
          formula: '[F] = \\mathrm{MLT}^{-2}, \\quad [p] = [J] = \\mathrm{MLT}^{-1}',
          formulaLabel: 'Newtonian dynamics dimensions',
          example: 'F = ma ⟹ [M][LT⁻²] = MLT⁻². Impulse J = F · Δt ⟹ [MLT⁻²][T] = MLT⁻¹.',
          examTrap: 'Force (MLT⁻²) and Momentum (MLT⁻¹) have different dimensions; their ratio [F/p] = T⁻¹.',
          recallQuestion: 'What are the dimensions of linear momentum and impulse?',
          recallAnswer: '[MLT⁻¹]',
          isHighYield: true
        },
        children: [
          {
            id: 'm3_c_1',
            name: 'Force',
            symbol: '[F]',
            formulaLatex: '[F] = \\mathrm{MLT}^{-2}',
            memoryCue: 'F = ma'
          },
          {
            id: 'm3_c_2',
            name: 'Linear Momentum',
            symbol: '[p]',
            formulaLatex: '[p] = \\mathrm{MLT}^{-1}',
            memoryCue: 'p = mv'
          },
          {
            id: 'm3_c_3',
            name: 'Impulse',
            symbol: '[J]',
            formulaLatex: '[J] = \\mathrm{MLT}^{-1}',
            memoryCue: 'J = F · Δt (shares dimensions with p)'
          }
        ]
      },

      /* 3.4 Energy, Power and Pressure */
      {
        id: 'm3_d',
        code: 'D',
        title: 'Energy, Power & Pressure',
        shortCue: '[E] = ML²T⁻², [P] = ML²T⁻³',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Scalar mechanical descriptors: Energy/Work [ML²T⁻²], Power [ML²T⁻³], Pressure [ML⁻¹T⁻²], Surface Tension [MT⁻²], Density [ML⁻³].',
          formula: '[W] = [E] = \\mathrm{ML}^2\\mathrm{T}^{-2}, \\quad [P_{\\text{pow}}] = \\mathrm{ML}^2\\mathrm{T}^{-3}, \\quad [P_{\\text{press}}] = \\mathrm{ML}^{-1}\\mathrm{T}^{-2}',
          formulaLabel: 'Mechanical energy and pressure dimensions',
          example: 'Work = Force × distance ⟹ [MLT⁻²][L] = ML²T⁻². Pressure = Force / Area ⟹ [MLT⁻²]/[L²] = ML⁻¹T⁻².',
          examTrap: 'Surface tension is force per unit length [F/L] = MT⁻², NOT energy per unit length.',
          recallQuestion: 'What are the dimensions of pressure?',
          recallAnswer: '[ML⁻¹T⁻²]',
          isHighYield: true
        },
        children: [
          {
            id: 'm3_d_1',
            name: 'Work & Energy',
            symbol: '[W], [E]',
            formulaLatex: '[W] = [E] = \\mathrm{ML}^2\\mathrm{T}^{-2}',
            memoryCue: 'Work = Force · distance'
          },
          {
            id: 'm3_d_2',
            name: 'Power',
            symbol: '[P]',
            formulaLatex: '[P] = \\mathrm{ML}^2\\mathrm{T}^{-3}',
            memoryCue: 'Power = Work / time'
          },
          {
            id: 'm3_d_3',
            name: 'Pressure & Stress',
            symbol: '[P_r]',
            formulaLatex: '[P] = \\mathrm{ML}^{-1}\\mathrm{T}^{-2}',
            memoryCue: 'Pressure = Force / Area'
          },
          {
            id: 'm3_d_4',
            name: 'Surface Tension',
            symbol: '[S]',
            formulaLatex: '[S] = \\mathrm{MT}^{-2}',
            memoryCue: 'Force per unit length (F / L)'
          },
          {
            id: 'm3_d_5',
            name: 'Density',
            symbol: '[ρ]',
            formulaLatex: '[\\rho] = \\mathrm{ML}^{-3}',
            memoryCue: 'Mass per unit volume (m / V)'
          }
        ]
      },

      /* 3.5 Dimensionless Quantities */
      {
        id: 'm3_e',
        code: 'E',
        title: 'Dimensionless Quantities',
        shortCue: 'Strain, μ, [M⁰L⁰T⁰]',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea: 'Pure ratios of identical physical dimensions: Strain (ΔL/L), Refractive Index (c/v), Relative Density (ρ/ρ_water), Plane Angle (s/r).',
          formula: '[\\text{Strain}] = [\\mu] = [\\text{Relative Density}] = [\\theta] = \\mathrm{M}^0\\mathrm{L}^0\\mathrm{T}^0 = [1]',
          formulaLabel: 'Dimensionless ratio identities',
          example: 'Glass refractive index μ = 1.5 is a pure ratio of speeds; it has zero dimensions [M⁰L⁰T⁰] and no unit.',
          examTrap: 'Dimensionless does not mean numerically equal to 1. A refractive index of 1.5 is dimensionless but numerically 1.5.',
          recallQuestion: 'Name two physical quantities that are dimensionless and unitless.',
          recallAnswer: 'Refractive index and mechanical strain.',
          isHighYield: false
        },
        children: [
          {
            id: 'm3_e_1',
            name: 'Mechanical Strain',
            symbol: 'ΔL / L',
            formulaLatex: '[\\varepsilon] = \\mathrm{M}^0\\mathrm{L}^0\\mathrm{T}^0 = [1]',
            memoryCue: 'Fractional change in length'
          },
          {
            id: 'm3_e_2',
            name: 'Refractive Index',
            symbol: 'c / v',
            formulaLatex: '[\\mu] = \\frac{[c]}{[v]} = [1]',
            memoryCue: 'Ratio of light speeds in vacuum & medium'
          },
          {
            id: 'm3_e_3',
            name: 'Relative Density',
            symbol: 'ρ / ρ_w',
            formulaLatex: '[\\text{RD}] = \\frac{[\\rho]}{[\\rho]} = [1]',
            memoryCue: 'Specific gravity ratio'
          },
          {
            id: 'm3_e_4',
            name: 'Plane Angle',
            symbol: 's / r',
            formulaLatex: '[\\theta] = [1] \\; (\\text{unit: radian})',
            memoryCue: 'Dimensionless with derived unit rad'
          }
        ]
      },

      /* 3.6 Same Dimensions, Different Quantities */
      {
        id: 'm3_f',
        code: 'F',
        title: 'Same Dimensions, Different Quantities',
        shortCue: 'Work vs Torque [ML²T⁻²]',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Distinct physical phenomena can share identical dimensions: Work (scalar dot product, Joules) vs Torque (vector cross product, N·m).',
          formula: '[W] = [\\tau] = \\mathrm{ML}^2\\mathrm{T}^{-2}, \\quad [p] = [J] = \\mathrm{MLT}^{-1}',
          formulaLabel: 'Dimensional degeneracy comparisons',
          example: 'Work is energy transfer (scalar, Joules); Torque is rotational turning moment (vector, N·m). Both are [ML²T⁻²].',
          examTrap: 'Identical dimensions DO NOT imply identical physical quantities! You cannot substitute work for torque.',
          recallQuestion: 'Do work and torque have the same dimensions? Are they the same physical quantity?',
          recallAnswer: 'Yes, both are [ML²T⁻²], but work is scalar energy and torque is vector rotational moment.',
          isHighYield: true,
          specialType: 'work_torque'
        },
        children: [
          {
            id: 'm3_f_1',
            name: 'Work vs Torque',
            symbol: '[ML²T⁻²]',
            formulaLatex: '[W] = [\\tau] = \\mathrm{ML}^2\\mathrm{T}^{-2}',
            memoryCue: 'Scalar energy (J) vs vector moment (N·m)'
          },
          {
            id: 'm3_f_2',
            name: 'Impulse vs Momentum',
            symbol: '[MLT⁻¹]',
            formulaLatex: '[J] = [p] = \\mathrm{MLT}^{-1}',
            memoryCue: 'Force over time vs mass in motion'
          },
          {
            id: 'm3_f_3',
            name: 'Frequency vs Angular Speed',
            symbol: '[T⁻¹]',
            formulaLatex: '[f] = [\\omega] = \\mathrm{T}^{-1}',
            memoryCue: 'Cycles per second vs radians per second'
          }
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════════════════════════════
     MODULE 04: DIMENSIONAL FORMULAE AND EQUATIONS
     ══════════════════════════════════════════════════════════════════════════ */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_b',
    title: 'Dimensional Formulae & Equations',
    shortTitle: 'Dimensional Equations',
    conceptCue: 'Check physical equations by comparing dimensions',
    color: 'violet',
    iconName: 'Braces',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'applied via',
      description: 'Dimensional equations provide the foundation for dimensional analysis and scaling.'
    },
    concepts: [
      /* 4.1 Formula Construction */
      {
        id: 'm4_a',
        code: 'A',
        title: 'Formula Construction',
        shortCue: 'F = ma ⟹ [F] = MLT⁻²',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea: 'Constructing dimensional formulas by breaking down defining equations into base dimensional powers step-by-step.',
          formula: 'F = ma \\implies [F] = [m][a] = \\mathrm{M}(\\mathrm{LT}^{-2}) = \\mathrm{MLT}^{-2}',
          formulaLabel: 'Three-step derivation algorithm',
          example: 'Pressure = Force / Area ⟹ [MLT⁻²]/[L²] = ML⁻¹T⁻².',
          examTrap: 'Always write dimensional formulas using standard uppercase bracketed symbols (M, L, T).',
          recallQuestion: 'Deduce the dimensions of pressure from its definition P = F/A.',
          recallAnswer: '[P] = [MLT⁻²]/[L²] = [ML⁻¹T⁻²].',
          isHighYield: true
        },
        children: [
          {
            id: 'm4_a_1',
            name: 'Force Construction',
            symbol: 'F = ma',
            formulaLatex: '[F] = [m][a] = \\mathrm{MLT}^{-2}',
            memoryCue: 'Step 1: Write formula; Step 2: Substitute dimensions'
          },
          {
            id: 'm4_a_2',
            name: 'Pressure Construction',
            symbol: 'P = F / A',
            formulaLatex: '[P] = \\frac{[F]}{[A]} = \\frac{\\mathrm{MLT}^{-2}}{\\mathrm{L}^2} = \\mathrm{ML}^{-1}\\mathrm{T}^{-2}',
            memoryCue: 'Force per unit area'
          },
          {
            id: 'm4_a_3',
            name: 'Work Construction',
            symbol: 'W = F · d',
            formulaLatex: '[W] = [F][d] = (\\mathrm{MLT}^{-2})(\\mathrm{L}) = \\mathrm{ML}^2\\mathrm{T}^{-2}',
            memoryCue: 'Force times displacement'
          }
        ]
      },

      /* 4.2 Homogeneity */
      {
        id: 'm4_b',
        code: 'B',
        title: 'Homogeneity',
        shortCue: '[s] = [ut] = [½at²] = L',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'The Principle of Homogeneity states that terms added, subtracted, or equated in any valid physical equation must have identical dimensions.',
          formula: 's = ut + \\frac{1}{2}at^2 \\implies [s] = [ut] = [at^2] = \\mathrm{L}',
          formulaLabel: 'Principle of Dimensional Homogeneity',
          example: 'In s = ut + ½at², [s] = L, [ut] = (LT⁻¹)(T) = L, and [at²] = (LT⁻²)(T²) = L. All terms evaluate to L.',
          examTrap: 'Numerical coefficients (like ½ in ½at²) are dimensionless and do not alter dimensional consistency.',
          recallQuestion: 'What does the Principle of Homogeneity require?',
          recallAnswer: 'All terms added, subtracted, or equated must have identical dimensions.',
          isHighYield: true
        },
        children: [
          {
            id: 'm4_b_1',
            name: 'Kinematic Homogeneity',
            symbol: 's = ut + ½at²',
            formulaLatex: '[s] = [ut] = [at^2] = \\mathrm{L}',
            memoryCue: 'Every additive term must evaluate to L'
          },
          {
            id: 'm4_b_2',
            name: 'Additive Rule',
            symbol: '[A] = [B]',
            formulaLatex: 'A + B = C \\implies [A] = [B] = [C]',
            memoryCue: 'Only identical dimensions can be summed'
          },
          {
            id: 'm4_b_3',
            name: 'Pure Coefficients',
            symbol: '[½] = [1]',
            formulaLatex: '[\\tfrac{1}{2}] = [2\\pi] = [1]',
            memoryCue: 'Dimensionless scalars do not affect homogeneity'
          }
        ]
      },

      /* 4.3 Equation Checking */
      {
        id: 'm4_c',
        code: 'C',
        title: 'Equation Checking',
        shortCue: 'v² = u² + 2as (valid)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Testing physical equations for consistency by verifying that left-hand side and right-hand side terms share identical dimensions.',
          formula: 'v^2 = u^2 + 2as \\implies \\mathrm{L}^2\\mathrm{T}^{-2} = \\mathrm{L}^2\\mathrm{T}^{-2} + \\mathrm{L}^2\\mathrm{T}^{-2} \\quad (\\text{Valid})',
          formulaLabel: 'Homogeneity equation verification test',
          example: 'v = u + at² ⟹ [v] = LT⁻¹, but [at²] = L. Left and right sides differ, so equation is dimensionally invalid.',
          examTrap: 'Can quantities of different dimensions be multiplied? Yes (F = ma). Can they be added? Never (v + a is physically meaningless).',
          recallQuestion: 'Can quantities of different dimensions be added in a physically meaningful equation?',
          recallAnswer: 'No, addition requires identical dimensions.',
          isHighYield: true,
          specialType: 'equation_comparison'
        },
        children: [
          {
            id: 'm4_c_1',
            name: 'Valid Equation Check',
            symbol: 'v² = u² + 2as',
            formulaLatex: '(\\mathrm{LT}^{-1})^2 = (\\mathrm{LT}^{-1})^2 + (\\mathrm{LT}^{-2})(\\mathrm{L}) = \\mathrm{L}^2\\mathrm{T}^{-2}',
            memoryCue: 'All three terms have dimension L²T⁻²'
          },
          {
            id: 'm4_c_2',
            name: 'Invalid Equation Check',
            symbol: 'v = u + at²',
            formulaLatex: '[v] = \\mathrm{LT}^{-1} \\neq [at^2] = \\mathrm{L}',
            memoryCue: 'LHS and RHS terms differ (inconsistent)'
          },
          {
            id: 'm4_c_3',
            name: 'Multiplication vs Addition',
            symbol: '× vs +',
            formulaLatex: '[m][a] = \\mathrm{MLT}^{-2} \\; (\\text{OK}), \\; [v]+[a] \\; (\\text{Illegal})',
            memoryCue: 'Multiply across dimensions, add only likes'
          }
        ]
      },

      /* 4.4 Physical Constants */
      {
        id: 'm4_d',
        code: 'D',
        title: 'Physical Constants',
        shortCue: '[G] = M⁻¹L³T⁻², [h] = ML²T⁻¹',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea: 'Determining dimensions of universal constants by isolating them in their governing fundamental laws.',
          formula: 'F = \\frac{G m_1 m_2}{r^2} \\implies [G] = \\mathrm{M}^{-1}\\mathrm{L}^3\\mathrm{T}^{-2}, \\quad E = h\\nu \\implies [h] = \\mathrm{ML}^2\\mathrm{T}^{-1}',
          formulaLabel: 'Universal constant dimensional formulas',
          example: 'Spring constant: F = kx ⟹ [k] = [F]/[x] = (MLT⁻²)/L = MT⁻².',
          examTrap: 'Do not assume all physical constants are dimensionless. G, h, kB have dimensions; only pure ratios like π or e are dimensionless.',
          recallQuestion: 'What are the dimensions of the universal gravitational constant G?',
          recallAnswer: '[M⁻¹L³T⁻²]',
          isHighYield: true
        },
        children: [
          {
            id: 'm4_d_1',
            name: 'Gravitational Constant (G)',
            symbol: '[G]',
            formulaLatex: '[G] = \\frac{[F][r^2]}{[m^2]} = \\mathrm{M}^{-1}\\mathrm{L}^3\\mathrm{T}^{-2}',
            memoryCue: 'From Newton gravitation law F = Gm₁m₂/r²'
          },
          {
            id: 'm4_d_2',
            name: 'Planck Constant (h)',
            symbol: '[h]',
            formulaLatex: '[h] = \\frac{[E]}{[\\nu]} = \\frac{\\mathrm{ML}^2\\mathrm{T}^{-2}}{\\mathrm{T}^{-1}} = \\mathrm{ML}^2\\mathrm{T}^{-1}',
            memoryCue: 'From quantum relation E = hν'
          },
          {
            id: 'm4_d_3',
            name: 'Spring Constant (k)',
            symbol: '[k]',
            formulaLatex: '[k] = \\frac{[F]}{[x]} = \\frac{\\mathrm{MLT}^{-2}}{\\mathrm{L}} = \\mathrm{MT}^{-2}',
            memoryCue: 'From Hooke law F = kx'
          },
          {
            id: 'm4_d_4',
            name: 'Boltzmann Constant (kB)',
            symbol: '[kB]',
            formulaLatex: '[k_B] = \\frac{[E]}{[T]} = \\mathrm{ML}^2\\mathrm{T}^{-2}\\Theta^{-1}',
            memoryCue: 'From thermal energy relation E = kBT'
          }
        ]
      },

      /* 4.5 Dimensional Equivalence */
      {
        id: 'm4_e',
        code: 'E',
        title: 'Dimensional Equivalence',
        shortCue: 'Impulse = Momentum [MLT⁻¹]',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea: 'Groups of physical quantities sharing identical dimensional formulae that can be compared or converted into one another.',
          formula: '[J] = [p] = \\mathrm{MLT}^{-1}, \\quad [W] = [E] = [Q_{\\text{heat}}] = [\\tau] = \\mathrm{ML}^2\\mathrm{T}^{-2}',
          formulaLabel: 'Dimensional equivalence families',
          example: 'Impulse J = Δp (both MLT⁻¹). Heat energy Q and Mechanical Work W share ML²T⁻² (1 cal = 4.184 J).',
          examTrap: 'While impulse equals change in momentum physically (J = Δp), work does NOT equal torque.',
          recallQuestion: 'What physical quantity shares dimensions with impulse?',
          recallAnswer: 'Linear momentum [MLT⁻¹].',
          isHighYield: false
        },
        children: [
          {
            id: 'm4_e_1',
            name: 'Impulse & Momentum',
            symbol: '[MLT⁻¹]',
            formulaLatex: '[J] = [p] = \\mathrm{MLT}^{-1}',
            memoryCue: 'Impulse-momentum theorem Δp = J'
          },
          {
            id: 'm4_e_2',
            name: 'Heat & Work',
            symbol: '[ML²T⁻²]',
            formulaLatex: '[Q_{\\text{heat}}] = [W] = \\mathrm{ML}^2\\mathrm{T}^{-2}',
            memoryCue: '1 cal = 4.184 J (Joule equivalent)'
          },
          {
            id: 'm4_e_3',
            name: 'Rydberg & Wavenumber',
            symbol: '[L⁻¹]',
            formulaLatex: '[R] = [\\bar{\\nu}] = \\mathrm{L}^{-1}',
            memoryCue: 'Spatial wave frequency per metre'
          }
        ]
      },

      /* 4.6 Limitations of Checking */
      {
        id: 'm4_f',
        code: 'F',
        title: 'Limitations of Checking',
        shortCue: 'Necessary, NOT Sufficient',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Dimensional correctness is a necessary condition for physical validity, but NOT a sufficient one. Dimensionless errors remain undetected.',
          formula: 'v = u + 2at \\quad (\\text{Dimensionally Valid, but Physically WRONG})',
          formulaLabel: 'Necessity vs Sufficiency Criterion',
          example: 'v = u + 2at is 100% dimensionally consistent (LT⁻¹), but physically incorrect for constant acceleration (v = u + at).',
          examTrap: 'A dimensionally correct formula can still be completely physically incorrect! Dimensional checks cannot detect erroneous numerical constants.',
          recallQuestion: 'Does dimensional correctness guarantee that a physical formula is true?',
          recallAnswer: 'No, dimensional correctness is necessary but not sufficient.',
          isHighYield: true
        },
        children: [
          {
            id: 'm4_f_1',
            name: 'Necessary vs Sufficient',
            symbol: 'A ⇏ B',
            formulaLatex: '\\text{Homogeneous} \\not\\implies \\text{Physically True}',
            memoryCue: 'Dimensional consistency does not prove physics'
          },
          {
            id: 'm4_f_2',
            name: 'Coefficient Blindness',
            symbol: '2 vs 1/2',
            formulaLatex: 's = ut + 2at^2 \\; (\\text{dimensionally valid, wrong})',
            memoryCue: 'Cannot detect wrong numerical multipliers'
          },
          {
            id: 'm4_f_3',
            name: 'Trigonometric Blindness',
            symbol: 'sin(ωt)',
            formulaLatex: '[\\sin(\\omega t)] = [1]',
            memoryCue: 'Ignores dimensionless functional arguments'
          }
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════════════════════════════
     MODULE 05: DIMENSIONAL ANALYSIS AND APPLICATIONS
     ══════════════════════════════════════════════════════════════════════════ */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_b',
    title: 'Dimensional Analysis & Applications',
    shortTitle: 'Dimensional Analysis',
    conceptCue: 'Use dimensional powers to discover scaling relationships',
    color: 'rose',
    iconName: 'FlaskConical',
    outgoingProposition: {
      targetModuleId: 'm1',
      label: 'validates back to',
      description: 'Dimensional analysis circular validation returns to check base standards and derived unit conversions.'
    },
    concepts: [
      /* 5.1 Power-Matching Method */
      {
        id: 'm5_a',
        code: 'A',
        title: 'Power Matching',
        shortCue: 'Q = C · Aᵃ Bᵇ Dᶜ (equate M,L,T)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Deriving physical relations by assuming Q = C Aᵃ Bᵇ Dᶜ and equating exponents of fundamental dimensions M, L, T.',
          formula: 'Q = C A^a B^b D^c \\implies [Q] = [A]^a [B]^b [D]^c',
          formulaLabel: 'Five-step power-matching method',
          example: 'Equating powers of M, L, T produces a system of 3 linear equations to solve for unknown exponents a, b, c.',
          examTrap: 'Power matching only works if the chosen set of relevant variables is complete and contains at most 3 independent variables for mechanics.',
          recallQuestion: 'How many independent equations does mechanics provide for power matching?',
          recallAnswer: 'Exactly three equations (powers of M, L, and T).',
          isHighYield: true
        },
        children: [
          {
            id: 'm5_a_1',
            name: 'Product Hypothesis',
            symbol: 'Q = C Aᵃ Bᵇ Dᶜ',
            formulaLatex: 'Q = C A^a B^b D^c',
            memoryCue: 'Step 1: Assume product-of-powers relation'
          },
          {
            id: 'm5_a_2',
            name: 'Dimensional Substitution',
            symbol: '[Q] = [A]ᵃ[B]ᵇ',
            formulaLatex: '\\mathrm{M}^x \\mathrm{L}^y \\mathrm{T}^z = (\\dots)^a (\\dots)^b',
            memoryCue: 'Step 2: Replace variables with dimensions'
          },
          {
            id: 'm5_a_3',
            name: 'Exponent Equating',
            symbol: 'a, b, c',
            formulaLatex: '\\text{Equate powers of M, L, and T}',
            memoryCue: 'Step 3: Solve linear system of equations'
          }
        ]
      },

      /* 5.2 Simple Pendulum */
      {
        id: 'm5_b',
        code: 'B',
        title: 'Simple Pendulum',
        shortCue: 'T = C √(ℓ/g) ⟹ T = 2π√(ℓ/g)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Classic derivation: Period depends on length ℓ and gravity g; mass drops out (M⁰). Yields T ∝ √(ℓ/g).',
          formula: 'T = C \\ell^{1/2} g^{-1/2} = C \\sqrt{\\frac{\\ell}{g}} \\implies T = 2\\pi\\sqrt{\\frac{\\ell}{g}}',
          formulaLabel: 'Simple pendulum dimensional derivation',
          example: 'T = C ℓᵃ gᵇ ⟹ [T] = Lᵃ (LT⁻²)ᵇ = Lᵃ⁺ᵇ T⁻²ᵇ. Thus -2b = 1 ⟹ b = -1/2, and a + b = 0 ⟹ a = 1/2.',
          examTrap: 'Dimensional analysis CANNOT deduce the numerical factor 2π. That requires solving the differential equation!',
          recallQuestion: 'Why doesn\'t the period of a simple pendulum depend on the bob\'s mass?',
          recallAnswer: 'Mass exponent evaluates to zero ([M⁰]); inertia and gravitational attraction cancel.',
          isHighYield: true,
          specialType: 'pendulum'
        },
        children: [
          {
            id: 'm5_b_1',
            name: 'Power Derivation',
            symbol: 'a = ½, b = -½',
            formulaLatex: 'T = C \\ell^{1/2} g^{-1/2} = C \\sqrt{\\frac{\\ell}{g}}',
            memoryCue: 'Solves to T ∝ √(ℓ/g)'
          },
          {
            id: 'm5_b_2',
            name: 'Mass Independence',
            symbol: 'M⁰',
            formulaLatex: '[T] = \\mathrm{M}^0 \\mathrm{L}^0 \\mathrm{T}^1',
            memoryCue: 'Bob mass has zero dimensional influence'
          },
          {
            id: 'm5_b_3',
            name: 'Factor 2π Limitation',
            symbol: 'C = 2π',
            formulaLatex: 'T = 2\\pi\\sqrt{\\frac{\\ell}{g}}',
            memoryCue: '2π cannot be determined by dimensions alone'
          }
        ]
      },

      /* 5.3 Scaling Laws */
      {
        id: 'm5_c',
        code: 'C',
        title: 'Scaling Laws',
        shortCue: 'T ∝ √ℓ (4× length → 2× period)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea: 'Predicting behavior under scale transformations: T ∝ √ℓ. Quadrupling length doubles the oscillation period.',
          formula: '\\frac{T_2}{T_1} = \\sqrt{\\frac{\\ell_2}{\\ell_1}}, \\quad \\ell \\to 4\\ell \\implies T \\to 2T, \\quad \\ell \\to 9\\ell \\implies T \\to 3T',
          formulaLabel: 'Square-root scaling law',
          example: 'A pendulum of length 1 m has period ~2 s. A pendulum of length 4 m has period 2 × √4 = 4 s.',
          examTrap: 'The scaling assumes small amplitude oscillations (θ ≪ 1) and constant gravitational field g.',
          recallQuestion: 'If a pendulum\'s length is increased 9 times, by what factor does its period change?',
          recallAnswer: 'It increases by a factor of 3 (T ∝ √9 = 3).',
          isHighYield: true,
          specialType: 'scaling_laws'
        },
        children: [
          {
            id: 'm5_c_1',
            name: '4× Length Scaling',
            symbol: '4ℓ → 2T',
            formulaLatex: 'T \\propto \\sqrt{4\\ell} = 2\\sqrt{\\ell}',
            memoryCue: 'Period doubles when length quadruples'
          },
          {
            id: 'm5_c_2',
            name: '9× Length Scaling',
            symbol: '9ℓ → 3T',
            formulaLatex: 'T \\propto \\sqrt{9\\ell} = 3\\sqrt{\\ell}',
            memoryCue: 'Period triples when length increases 9×'
          },
          {
            id: 'm5_c_3',
            name: 'Inverse Gravity Scaling',
            symbol: '4g → ½T',
            formulaLatex: 'T \\propto \\frac{1}{\\sqrt{g}}',
            memoryCue: 'Stronger gravity shortens period'
          }
        ]
      },

      /* 5.4 Unit-System Conversion */
      {
        id: 'm5_d',
        code: 'D',
        title: 'Unit-System Conversion',
        shortCue: '1 N = 10⁵ dyne, 1 J = 10⁷ erg',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea: 'Converting quantities between unit systems (SI to CGS) using powers in the dimensional formula: n₂ = n₁ [M₁/M₂]ᵃ [L₁/L₂]ᵇ [T₁/T₂]ᶜ.',
          formula: '1\\,\\mathrm{N} = 10^3\\,\\mathrm{g} \\cdot 10^2\\,\\mathrm{cm} \\cdot \\mathrm{s}^{-2} = 10^5\\,\\mathrm{dyne}, \\quad 1\\,\\mathrm{J} = 10^7\\,\\mathrm{erg}',
          formulaLabel: 'Dimensional conversion equation',
          example: 'Force [MLT⁻²]: n₂ = 1 × (1000/1)¹ × (100/1)¹ × (1/1)⁻² = 10⁵ dyne.',
          examTrap: 'Always apply the exponent of each dimension to its ratio when converting derived quantities.',
          recallQuestion: 'How many dynes are in 1 Newton of force?',
          recallAnswer: '10⁵ dynes (1 N = 10⁵ dyne).',
          isHighYield: true
        },
        children: [
          {
            id: 'm5_d_1',
            name: 'Force Conversion',
            symbol: 'N → dyne',
            formulaLatex: '1\\,\\mathrm{N} = 10^5\\,\\mathrm{dyne}',
            memoryCue: '1 kg·m/s² = 10³ g · 10² cm/s² = 10⁵ dyne'
          },
          {
            id: 'm5_d_2',
            name: 'Energy Conversion',
            symbol: 'J → erg',
            formulaLatex: '1\\,\\mathrm{J} = 10^7\\,\\mathrm{erg}',
            memoryCue: '1 kg·m²/s² = 10³ g · 10⁴ cm²/s² = 10⁷ erg'
          },
          {
            id: 'm5_d_3',
            name: 'General Conversion Formula',
            symbol: 'n₂ = n₁ · ratios',
            formulaLatex: 'n_2 = n_1 \\left[\\frac{\\mathrm{M}_1}{\\mathrm{M}_2}\\right]^a \\left[\\frac{\\mathrm{L}_1}{\\mathrm{L}_2}\\right]^b \\left[\\frac{\\mathrm{T}_1}{\\mathrm{T}_2}\\right]^c',
            memoryCue: 'Systematic power-ratio conversion formula'
          }
        ]
      },

      /* 5.5 Limitations */
      {
        id: 'm5_e',
        code: 'E',
        title: 'Limitations',
        shortCue: '5 Limits: Constants, trig, sums',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea: 'Five definitive boundaries: Cannot find dimensionless constants like 2π; cannot deduce additive equations (ut + ½at²); cannot handle trig/exp/log; fails if >3 variables.',
          formula: '\\text{Fails for: } \\sin(\\omega t), \\; e^{-kt}, \\; \\ln(x), \\; s = ut + \\tfrac{1}{2}at^2',
          formulaLabel: 'Five boundary constraints of dimensional analysis',
          example: 'Cannot derive s = ut + ½at² because it contains a sum of two independent terms.',
          examTrap: 'Dimensional analysis CANNOT establish trigonometric or exponential relationships because their arguments must be dimensionless.',
          recallQuestion: 'Why can\'t dimensional analysis derive s = ut + ½at²?',
          recallAnswer: 'It cannot determine additive sum structures or dimensionless fractions like 1/2.',
          isHighYield: false
        },
        children: [
          {
            id: 'm5_e_1',
            name: 'Dimensionless Constants',
            symbol: '2π, 1/2',
            formulaLatex: 'C \\text{ is undetermined}',
            memoryCue: 'Cannot deduce numerical factors'
          },
          {
            id: 'm5_e_2',
            name: 'Additive Structures',
            symbol: 'u + v',
            formulaLatex: 's = ut + \\tfrac{1}{2}at^2',
            memoryCue: 'Cannot separate additive term relations'
          },
          {
            id: 'm5_e_3',
            name: 'Transcendental Functions',
            symbol: 'sin, exp, log',
            formulaLatex: '\\sin(\\theta), \\; e^{-kt}, \\; \\ln(x)',
            memoryCue: 'Arguments must be dimensionless numbers'
          },
          {
            id: 'm5_e_4',
            name: 'Variable Limit',
            symbol: '> 3 variables',
            formulaLatex: '\\text{Eqs (M, L, T)} < \\text{Variables}',
            memoryCue: 'Cannot solve if unknowns exceed 3 equations'
          }
        ]
      },

      /* 5.6 Exam Problem-Solving Shortcuts */
      {
        id: 'm5_f',
        code: 'F',
        title: 'Exam Shortcuts',
        shortCue: '5 Quick Exam Shortcuts',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea: 'High-speed IAT problem-solving heuristics: (A) km/h → m/s × 5/18, (B) [F]=MLT⁻², (C) homogeneity option elimination, (D) T ∝ √ℓ, (E) constant dimensions from defining laws.',
          formula: '\\text{Shortcut A: } \\times \\frac{5}{18}, \\quad \\text{Shortcut C: Eliminate wrong-dimension options instantly}',
          formulaLabel: 'Five rapid IISER IAT problem-solving tactics',
          example: 'In multiple choice questions, eliminate options whose dimensions do not match the required quantity before calculating.',
          examTrap: 'Always check that conditions of validity apply before using proportional shortcuts.',
          recallQuestion: 'What is the fastest way to eliminate wrong options in an IAT physics numerical?',
          recallAnswer: 'Check the dimensions of all 4 options against the asked quantity.',
          isHighYield: true
        },
        children: [
          {
            id: 'm5_f_1',
            name: 'Speed Conversion Shortcut',
            symbol: '× 5/18',
            formulaLatex: 'v_{\\mathrm{m/s}} = v_{\\mathrm{km/h}} \\times \\frac{5}{18}',
            memoryCue: 'Instant conversion without unit steps'
          },
          {
            id: 'm5_f_2',
            name: 'Option Elimination Shortcut',
            symbol: 'Filter [Q]',
            formulaLatex: '[\\text{Option}] \\neq [Q] \\implies \\text{Eliminate}',
            memoryCue: 'Filter incorrect options by dimensional check'
          },
          {
            id: 'm5_f_3',
            name: 'Constant Law Shortcut',
            symbol: 'G, h, k_B',
            formulaLatex: '[G] = \\frac{[F][r^2]}{[m^2]} = \\mathrm{M}^{-1}\\mathrm{L}^3\\mathrm{T}^{-2}',
            memoryCue: 'Derive constant dimensions directly from basic law'
          }
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════════════════════════════
     MODULE 06: MEASUREMENT ERRORS AND ERROR PROPAGATION
     ══════════════════════════════════════════════════════════════════════════ */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_a',
    title: 'Measurement Errors and Propagation',
    shortTitle: 'Measurement Errors',
    conceptCue: 'UNCERTAINTIES & ERROR LAWS',
    color: 'rose',
    iconName: 'AlertTriangle',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'bounded by',
      description: 'Instrument least count and zero-error calibration control raw reading accuracy.'
    },
    concepts: [
      {
        id: 'm6_a',
        code: 'A',
        title: 'Accuracy vs. Precision',
        shortCue: 'True Closeness vs Repeatability',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea: 'Accuracy tells how close a measurement sits to the true value; precision specifies resolution/least count and trial repeatability.',
          example: '3.5 cm (LC 0.1 cm) is more accurate against 3.678 cm than 3.38 cm (LC 0.01 cm).',
          examTrap: 'High precision never guarantees high accuracy when zero error or systematic offset exists.',
          recallQuestion: 'Which instrument property determines measurement precision?',
          recallAnswer: 'Instrument resolution / Least Count (LC).'
        }
      },
      {
        id: 'm6_b',
        code: 'B',
        title: 'Systematic vs. Random Errors',
        shortCue: 'Directional Bias vs Fluctuation',
        hasFormula: false,
        hasTrap: true,
        detail: {
          keyIdea: 'Systematic errors bias one side (+ or −) and require calibration; random errors average down with N trials (∝ 1/√N).',
          recallQuestion: 'Does repeating an experiment 100 times eliminate a systematic zero error?',
          recallAnswer: 'No; repeating trials only suppresses random fluctuations.'
        }
      },
      {
        id: 'm6_c',
        code: 'C',
        title: 'Sum & Difference Propagation',
        shortCue: 'ΔZ = ΔA + ΔB',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Absolute uncertainties always add in addition and subtraction: Z = A ± B ⇒ ΔZ = ΔA + ΔB.',
          formula: 'Z = A \\pm B \\implies \\Delta Z_{\\max} = \\Delta A + \\Delta B',
          example: 'For Δℓ = 12.6±0.1 − 8.2±0.1, result is (4.4 ± 0.2) cm.',
          examTrap: 'NEVER subtract errors when subtracting quantities!',
          recallQuestion: 'If A = 10±0.2 and B = 6±0.3, what is maximum error in (A − B)?',
          recallAnswer: '±0.5 (absolute errors always add).',
          isHighYield: true
        }
      },
      {
        id: 'm6_d',
        code: 'D',
        title: 'Product, Quotient & Power Rule',
        shortCue: '%ΔX = p(%A) + q(%B) + r(%C)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea: 'Fractional and percentage errors combine linearly weighted by absolute power exponents.',
          formula: 'X = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta X}{X} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}',
          example: 'For X = A²B³/C⁴, %ΔX = 2(%A) + 3(%B) + 4(%C).',
          recallQuestion: 'How do denominator powers enter percentage error formulas?',
          recallAnswer: 'With a positive multiplier +|r|(%ΔC).',
          isHighYield: true
        }
      }
    ]
  },

  /* ══════════════════════════════════════════════════════════════════════════
     MODULE 07: MEASURING INSTRUMENTS AND EXPERIMENTAL MEASUREMENTS
     ══════════════════════════════════════════════════════════════════════════ */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_a',
    title: 'Measuring Instruments & Calibration',
    shortTitle: 'Measuring Instruments',
    conceptCue: 'VERNIER & SCREW GAUGE LAB',
    color: 'cyan',
    iconName: 'Compass',
    concepts: [
      {
        id: 'm7_a',
        code: 'A',
        title: 'Vernier Least Count',
        shortCue: 'LC = 1 MSD − 1 VSD',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'General least count satisfies LC = 1 MSD − 1 VSD; for N VSD = (N − k) MSD, LC = (k/N) × MSD.',
          formula: '\\text{LC} = 1\\,\\text{MSD} - 1\\,\\text{VSD} = \\frac{k}{N}\\,\\text{MSD}',
          examTrap: 'Never blindly assume LC = 0.01 cm — derive from the problem ratios.',
          recallQuestion: 'Find LC when 20 VSD = 18 MSD and 1 MSD = 0.5 mm.',
          recallAnswer: 'LC = (2/20) × 0.5 mm = 0.05 mm.',
          isHighYield: true
        }
      },
      {
        id: 'm7_b',
        code: 'B',
        title: 'Vernier Reading & Zero Error',
        shortCue: 'True = MSR + VSC·LC − ZE',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea: 'Combine main scale reading left of Vernier zero with coinciding division × LC, then subtract signed zero error.',
          formula: 'R_{\\text{true}} = \\text{MSR} + (\\text{VSC}\\times \\text{LC}) - \\text{ZE}',
          recallQuestion: 'If MSR = 3.1 cm, VSC = 4, LC = 0.01 cm, zero error = 0, what is reading?',
          recallAnswer: '3.14 cm.'
        }
      },
      {
        id: 'm7_c',
        code: 'C',
        title: 'Screw Gauge Pitch & MSD',
        shortCue: 'LC = Pitch / N_CSD',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Least count = Pitch / total circular divisions. Check 1 MSD size explicitly before converting MSR divisions to mm.',
          formula: '\\text{LC} = \\frac{\\text{Pitch}}{N_{\\text{CSD}}}',
          examTrap: 'Confirm whether 1 MSD = 0.5 mm or 1.0 mm from the problem wording.',
          recallQuestion: 'What is LC for 0.5 mm pitch and 100 circular divisions?',
          recallAnswer: '0.005 mm.',
          isHighYield: true
        }
      },
      {
        id: 'm7_d',
        code: 'D',
        title: 'Screw Gauge Zero Error Sign Rule',
        shortCue: 'Neg ZE = −(N − n) × LC',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Circular zero above reference line gives negative error −(N − n)×LC; below gives positive +k×LC.',
          formula: '\\text{ZE}_{\\text{neg}} = -(N - n)\\times \\text{LC}, \\qquad R_{\\text{true}} = R_{\\text{obs}} - \\text{ZE}',
          example: '95th division of 100 aligned ⇒ −(100−95)×0.005 = −0.025 mm.',
          recallQuestion: 'For 100-division screw gauge (LC = 0.005 mm), 95th aligned when closed gives what zero error?',
          recallAnswer: '−0.025 mm (add +0.025 mm to observed reading).',
          isHighYield: true
        }
      }
    ]
  }
];

/* ── Section 9: High-Yield Master Formula Dataset ─────────────────────────── */

export const MASTER_FORMULA_DATASET: MasterFormulaItem[] = [
  {
    quantity: 'Velocity',
    dimensionalFormula: 'LT⁻¹',
    siUnit: 'm/s',
    definingRelation: 'v = ds/dt',
    category: 'Kinematics'
  },
  {
    quantity: 'Acceleration',
    dimensionalFormula: 'LT⁻²',
    siUnit: 'm/s²',
    definingRelation: 'a = dv/dt',
    category: 'Kinematics'
  },
  {
    quantity: 'Force',
    dimensionalFormula: 'MLT⁻²',
    siUnit: 'N (kg·m/s²)',
    definingRelation: 'F = ma',
    category: 'Mechanics'
  },
  {
    quantity: 'Linear Momentum',
    dimensionalFormula: 'MLT⁻¹',
    siUnit: 'kg·m/s',
    definingRelation: 'p = mv',
    category: 'Mechanics'
  },
  {
    quantity: 'Impulse',
    dimensionalFormula: 'MLT⁻¹',
    siUnit: 'N·s',
    definingRelation: 'J = F · Δt = Δp',
    category: 'Mechanics'
  },
  {
    quantity: 'Work / Energy',
    dimensionalFormula: 'ML²T⁻²',
    siUnit: 'J (kg·m²/s²)',
    definingRelation: 'W = F · d',
    category: 'Mechanics'
  },
  {
    quantity: 'Power',
    dimensionalFormula: 'ML²T⁻³',
    siUnit: 'W (J/s)',
    definingRelation: 'P = dW/dt',
    category: 'Mechanics'
  },
  {
    quantity: 'Pressure / Stress',
    dimensionalFormula: 'ML⁻¹T⁻²',
    siUnit: 'Pa (N/m²)',
    definingRelation: 'P = F / A',
    category: 'Mechanics'
  },
  {
    quantity: 'Density',
    dimensionalFormula: 'ML⁻³',
    siUnit: 'kg/m³',
    definingRelation: 'ρ = m / V',
    category: 'Mechanics'
  },
  {
    quantity: 'Surface Tension',
    dimensionalFormula: 'MT⁻²',
    siUnit: 'N/m',
    definingRelation: 'S = F / L',
    category: 'Mechanics'
  },
  {
    quantity: 'Gravitational Constant (G)',
    dimensionalFormula: 'M⁻¹L³T⁻²',
    siUnit: 'N·m²/kg²',
    definingRelation: 'F = Gm₁m₂/r²',
    category: 'Universal Constants'
  },
  {
    quantity: 'Planck Constant (h)',
    dimensionalFormula: 'ML²T⁻¹',
    siUnit: 'J·s',
    definingRelation: 'E = hν',
    category: 'Universal Constants'
  },
  {
    quantity: 'Spring Constant (k)',
    dimensionalFormula: 'MT⁻²',
    siUnit: 'N/m',
    definingRelation: 'F = kx',
    category: 'Mechanics'
  }
];

/* ── Section 10: 15 Important Exam Trap Bank ─────────────────────────────── */

export const EXAM_TRAP_BANK: ExamTrapItem[] = [
  {
    id: 1,
    misconception: 'Assuming the gram (g) is the base SI unit of mass.',
    correction: 'The kilogram (kg) is the true base SI unit of mass.',
    example: 'In all dimensional and base-unit conversions, mass must be expressed in kilograms.',
    reason: 'Kilogram is the only base unit containing an SI prefix (kilo = 10³).'
  },
  {
    id: 2,
    misconception: 'Treating Newton, Joule, and Pascal as fundamental base units.',
    correction: 'These are derived SI units with special names for shorthand convenience.',
    example: '1 N = 1 kg·m·s⁻², 1 J = 1 kg·m²·s⁻², 1 Pa = 1 kg·m⁻¹·s⁻².',
    reason: 'They are formed by algebraic multiplication and division of base standards.'
  },
  {
    id: 3,
    misconception: 'Confusing uppercase M with lowercase m.',
    correction: 'Uppercase M is Mega (10⁶); lowercase m is milli (10⁻³).',
    example: '1 MHz = 10⁶ Hz, while 1 mHz = 10⁻³ Hz.',
    reason: 'Their multipliers differ by a massive factor of 10⁹.'
  },
  {
    id: 4,
    misconception: 'Thinking 1 cm² equals 10⁻² m².',
    correction: '1 cm² equals 10⁻⁴ m²; you must square the entire prefix factor.',
    example: '1 cm² = (10⁻² m)² = 10⁻⁴ m²; 1 cm³ = (10⁻² m)³ = 10⁻⁶ m³.',
    reason: 'Area is length squared and volume is length cubed.'
  },
  {
    id: 5,
    misconception: 'Counting leading zeros as significant figures.',
    correction: 'Leading zeros never count as significant figures.',
    example: '0.00450 contains only 3 significant figures (4, 5, 0).',
    reason: 'Leading zeros merely indicate the position of the decimal point.'
  },
  {
    id: 6,
    misconception: 'Applying decimal place rules to multiplication and division.',
    correction: 'Multiplication/division is governed by total significant figures, not decimal places.',
    example: '2.4 (2 SF) × 3.12 (3 SF) = 7.488 ⟹ 7.5 (2 SF).',
    reason: 'Uncertainties compound fractionally in multiplication and division.'
  },
  {
    id: 7,
    misconception: 'Rounding numbers at each intermediate calculation step.',
    correction: 'Retain 1–2 extra guard digits during calculations and round only the final answer.',
    example: 'Premature rounding leads to cumulative round-off drift and wrong final digits.',
    reason: 'Intermediate truncation distorts the final precision.'
  },
  {
    id: 8,
    misconception: 'Assuming dimensionless quantities must equal the number one.',
    correction: 'Dimensionless quantities can have any numerical value.',
    example: 'Refractive index of glass is μ = 1.5. It is dimensionless [M⁰L⁰T⁰] but equals 1.5.',
    reason: 'Dimensionless means the fundamental exponents a, b, c are zero, not the magnitude.'
  },
  {
    id: 9,
    misconception: 'Believing that identical dimensions mean identical physical quantities.',
    correction: 'Work and torque share dimensions [ML²T⁻²] but are entirely different quantities.',
    example: 'Work is a scalar energy (Joules); torque is a rotational vector moment (N·m).',
    reason: 'Dimensional formulas do not capture directional nature (dot vs cross product).'
  },
  {
    id: 10,
    misconception: 'Adding quantities of different physical dimensions.',
    correction: 'Terms added or subtracted must share identical physical dimensions.',
    example: 'You cannot add velocity to acceleration (v + a is physically meaningless).',
    reason: 'Violates the fundamental Principle of Dimensional Homogeneity.'
  },
  {
    id: 11,
    misconception: 'Assuming dimensional correctness guarantees physical correctness.',
    correction: 'Dimensional correctness is necessary, but NOT sufficient.',
    example: 'v = u + 2at is dimensionally homogeneous, but physically false (true law is v = u + at).',
    reason: 'Dimensional analysis is blind to pure numerical coefficients and constants.'
  },
  {
    id: 12,
    misconception: 'Expecting dimensional analysis to derive dimensionless numbers like 2π.',
    correction: 'Dimensional analysis cannot determine arbitrary dimensionless coefficients.',
    example: 'In T = C √(ℓ/g), dimensional analysis gives C, but cannot determine that C = 2π.',
    reason: 'Dimensionless scalars have zero dimensional powers [M⁰L⁰T⁰].'
  },
  {
    id: 13,
    misconception: 'Omitting relevant variables when setting up power matching.',
    correction: 'Dimensional power matching fails if an essential physical variable is omitted.',
    example: 'Omitting gravity g when analyzing a pendulum yields an insoluble system.',
    reason: 'The dimensional equation cannot balance without all determining quantities.'
  },
  {
    id: 14,
    misconception: 'Confusing SI unit symbols with dimensional symbols.',
    correction: 'Unit symbols (m, s, kg) and dimensional symbols (L, T, M) are distinct.',
    example: 'm is metre (unit) while M is mass (dimension). Never mix notation.',
    reason: 'Units depend on convention; dimensions describe physical nature.'
  },
  {
    id: 15,
    misconception: 'Assuming that converting units changes the number of significant figures.',
    correction: 'A change of units never alters the significant-figure count of a measurement.',
    example: '2.4 m has 2 SF; written as 240 cm or 2.4 × 10² cm it still has exactly 2 SF.',
    reason: 'Measurement precision is determined by the measuring instrument, not the unit.'
  }
];

/* ── Section 11: 15 Active Recall Questions (Foundation/App/Challenge) ────── */

export const ACTIVE_RECALL_BANK: RecallItem[] = [
  {
    id: 'ar_1',
    question: 'How many SI base units exist in the modern metric system?',
    answer: 'Exactly seven (metre, kilogram, second, ampere, kelvin, mole, candela).',
    difficulty: 'foundation',
    conceptId: 'm1_a'
  },
  {
    id: 'ar_2',
    question: 'Which SI base unit already incorporates a metric prefix in its definition?',
    answer: 'The kilogram (kg).',
    difficulty: 'foundation',
    conceptId: 'm1_a'
  },
  {
    id: 'ar_3',
    question: 'Express 1 Newton of force purely in SI base units.',
    answer: '1 N = 1 kg·m·s⁻²',
    difficulty: 'foundation',
    conceptId: 'm1_b'
  },
  {
    id: 'ar_4',
    question: 'How many significant figures are in the measurement 0.00450?',
    answer: 'Three significant figures (4, 5, and the trailing 0).',
    difficulty: 'foundation',
    conceptId: 'm2_a'
  },
  {
    id: 'ar_5',
    question: 'Which rule governs the reported precision in addition and subtraction?',
    answer: 'The least precise decimal place position.',
    difficulty: 'foundation',
    conceptId: 'm2_d'
  },
  {
    id: 'ar_6',
    question: 'Do exact counting numbers limit the significant figures of a result?',
    answer: 'No, exact numbers have infinite significant figures.',
    difficulty: 'application',
    conceptId: 'm2_f'
  },
  {
    id: 'ar_7',
    question: 'What are the dimensions of force?',
    answer: '[MLT⁻²]',
    difficulty: 'foundation',
    conceptId: 'm3_c'
  },
  {
    id: 'ar_8',
    question: 'What are the dimensions of pressure?',
    answer: '[ML⁻¹T⁻²]',
    difficulty: 'foundation',
    conceptId: 'm3_d'
  },
  {
    id: 'ar_9',
    question: 'Do work and torque share physical dimensions? Are they identical quantities?',
    answer: 'Yes, both are [ML²T⁻²], but work is scalar energy and torque is vector rotational moment.',
    difficulty: 'application',
    conceptId: 'm3_f'
  },
  {
    id: 'ar_10',
    question: 'State the Principle of Dimensional Homogeneity.',
    answer: 'All terms added, subtracted, or equated in a valid physical equation must have identical dimensions.',
    difficulty: 'application',
    conceptId: 'm4_b'
  },
  {
    id: 'ar_11',
    question: 'Is the kinematic equation v = u + at² dimensionally valid? Explain why.',
    answer: 'No. [v] = LT⁻¹ while [at²] = L; left and right sides have incompatible dimensions.',
    difficulty: 'application',
    conceptId: 'm4_c'
  },
  {
    id: 'ar_12',
    question: 'What are the dimensions of the universal gravitational constant G?',
    answer: '[M⁻¹L³T⁻²]',
    difficulty: 'challenge',
    conceptId: 'm4_d'
  },
  {
    id: 'ar_13',
    question: 'Can dimensional analysis determine the dimensionless factor 2π in the pendulum period formula?',
    answer: 'No. Dimensional analysis cannot deduce pure dimensionless multipliers.',
    difficulty: 'application',
    conceptId: 'm5_b'
  },
  {
    id: 'ar_14',
    question: 'If the length of a simple pendulum is increased 4 times, what happens to its period?',
    answer: 'The period doubles (T ∝ √ℓ, so √4 = 2).',
    difficulty: 'application',
    conceptId: 'm5_c'
  },
  {
    id: 'ar_15',
    question: 'How many dynes are in 1 Newton of force?',
    answer: '10⁵ dynes (1 N = 10⁵ dyne).',
    difficulty: 'foundation',
    conceptId: 'm5_d'
  },
  {
    id: 'ar_16',
    question: 'If Z = A − B where A = (15.0 ± 0.2) cm and B = (5.0 ± 0.1) cm, what is the uncertainty in Z?',
    answer: '±0.3 cm (uncertainties always add: 0.2 + 0.1).',
    difficulty: 'foundation',
    conceptId: 'm6_c'
  },
  {
    id: 'ar_17',
    question: 'For X = A² B³ / √C with % errors 2%, 1%, and 4% respectively, what is % error in X?',
    answer: '9% (2×2% + 3×1% + 0.5×4% = 4 + 3 + 2 = 9%).',
    difficulty: 'application',
    conceptId: 'm6_d'
  },
  {
    id: 'ar_18',
    question: 'If 20 Vernier divisions coincide with 18 main scale divisions (1 MSD = 0.5 mm), what is LC?',
    answer: '0.05 mm ((2/20) × 0.5 mm).',
    difficulty: 'application',
    conceptId: 'm7_a'
  },
  {
    id: 'ar_19',
    question: 'On a 100-division screw gauge (LC = 0.005 mm), the 95th mark aligns when jaws are closed. What is the zero error?',
    answer: '−0.025 mm (negative zero error: −(100 − 95) × 0.005 mm).',
    difficulty: 'challenge',
    conceptId: 'm7_d'
  }
];

/* ── Section 12: 10 IISER-Style Micro-Numericals (2 per Module) ───────────── */

export const MICRO_NUMERICALS: NumericalExample[] = [
  /* Module 1: SI Units */
  {
    id: 'num_1_1',
    moduleId: 'm1',
    title: 'Volume Conversion to SI Units',
    question: 'Convert a volume of 250 cm³ into cubic metres (m³).',
    formula: '1\\,\\mathrm{cm}^3 = (10^{-2}\\,\\mathrm{m})^3 = 10^{-6}\\,\\mathrm{m}^3',
    steps: [
      '1 cm = 10⁻² m',
      'Cube both sides: 1 cm³ = (10⁻² m)³ = 10⁻⁶ m³',
      '250 cm³ = 250 × 10⁻⁶ m³ = 2.50 × 10⁻⁴ m³'
    ],
    answer: '2.50 × 10⁻⁴ m³',
    insight: 'Always cube the linear conversion factor when converting volumes.'
  },
  {
    id: 'num_1_2',
    moduleId: 'm1',
    title: 'Speed Conversion Shortcut',
    question: 'A particle moves at 90 km/h. Express its speed in SI units (m/s).',
    formula: 'v_{\\mathrm{m/s}} = v_{\\mathrm{km/h}} \\times \\frac{5}{18}',
    steps: [
      'Multiply by the 5/18 conversion shortcut factor:',
      '90 × (5/18) = 5 × 5 = 25 m/s'
    ],
    answer: '25 m/s',
    insight: 'The 5/18 factor directly converts km/h to m/s in one step.'
  },

  /* Module 2: Significant Figures */
  {
    id: 'num_2_1',
    moduleId: 'm2',
    title: 'Multiplication Precision Rule',
    question: 'Evaluate 2.5 × 3.42 and report the result with correct significant figures.',
    formula: '\\text{Result SF} = \\min(\\text{Factor SFs})',
    steps: [
      'Factor 2.5 has 2 significant figures',
      'Factor 3.42 has 3 significant figures',
      'Raw product: 2.5 × 3.42 = 8.55',
      'Round to 2 significant figures: 8.55 rounds to 8.6'
    ],
    answer: '8.6 (2 SF)',
    insight: 'The least precise factor (2.5 with 2 SF) strictly limits the final product.'
  },
  {
    id: 'num_2_2',
    moduleId: 'm2',
    title: 'Addition Decimal Place Rule',
    question: 'Find the sum of 12.1 cm, 0.004 cm, and 3.12 cm with justified precision.',
    formula: '\\text{Result decimals} = \\min(\\text{Input decimal places})',
    steps: [
      '12.1 cm has 1 decimal place (least precise)',
      '0.004 cm has 3 decimal places',
      '3.12 cm has 2 decimal places',
      'Raw sum: 12.1 + 0.004 + 3.12 = 15.224 cm',
      'Round to 1 decimal place: 15.2 cm'
    ],
    answer: '15.2 cm',
    insight: 'In addition, decimal place position dictates precision, NOT total SF.'
  },

  /* Module 3: Dimensions */
  {
    id: 'num_3_1',
    moduleId: 'm3',
    title: 'Surface Tension Dimensions',
    question: 'Find the dimensions of surface tension S, defined as force per unit length.',
    formula: 'S = \\frac{F}{L} \\implies [S] = \\frac{[F]}{[L]}',
    steps: [
      'Dimensions of Force: [F] = MLT⁻²',
      'Dimensions of Length: [L] = L',
      '[S] = (MLT⁻²) / L = MT⁻²'
    ],
    answer: '[MT⁻²]',
    insight: 'Length cancels out, leaving only mass and time squared in denominator.'
  },
  {
    id: 'num_3_2',
    moduleId: 'm3',
    title: 'Work vs Torque Dimensional Comparison',
    question: 'A force of 10 N acts over 2 m. Compare the dimensions of work done vs torque produced.',
    formula: '[W] = [F][d] = \\mathrm{ML}^2\\mathrm{T}^{-2}, \\quad [\\tau] = [r][F] = \\mathrm{ML}^2\\mathrm{T}^{-2}',
    steps: [
      'Work W = F · d (scalar product): [W] = (MLT⁻²)(L) = ML²T⁻²',
      'Torque τ = r × F (vector product): [τ] = (L)(MLT⁻²) = ML²T⁻²',
      'Both evaluate to [ML²T⁻²]'
    ],
    answer: 'Both are [ML²T⁻²]',
    insight: 'Dimensional equivalence does not imply physical identity (Joules vs N·m).'
  },

  /* Module 4: Dimensional Equations */
  {
    id: 'num_4_1',
    moduleId: 'm4',
    title: 'Equation Validity Verification',
    question: 'Check whether the equation v² = u² + 2as is dimensionally homogeneous.',
    formula: '[v^2] = [u^2] = [2as]',
    steps: [
      '[v²] = (LT⁻¹)² = L²T⁻²',
      '[u²] = (LT⁻¹)² = L²T⁻²',
      '[2as] = [2][a][s] = (1)(LT⁻²)(L) = L²T⁻²',
      'All three terms have identical dimensions L²T⁻²'
    ],
    answer: 'Dimensionally valid (all terms L²T⁻²)',
    insight: 'The factor 2 is dimensionless and does not alter homogeneity.'
  },
  {
    id: 'num_4_2',
    moduleId: 'm4',
    title: 'Universal Gravitational Constant G Dimensions',
    question: 'Deduce the dimensions of Newton\'s gravitational constant G from F = Gm₁m₂/r².',
    formula: 'G = \\frac{F r^2}{m_1 m_2} \\implies [G] = \\frac{[F][r^2]}{[m_1][m_2]}',
    steps: [
      'Isolate G: G = (F · r²) / (m₁ · m₂)',
      'Substitute dimensions: [G] = (MLT⁻² · L²) / (M · M)',
      'Simplify: [G] = ML³T⁻² / M² = M⁻¹L³T⁻²'
    ],
    answer: '[M⁻¹L³T⁻²]',
    insight: 'Isolating constants in defining laws gives their dimensional formula directly.'
  },

  /* Module 5: Dimensional Analysis */
  {
    id: 'num_5_1',
    moduleId: 'm5',
    title: 'Pendulum Period Scaling',
    question: 'If the length of a simple pendulum is increased 9-fold at constant g, how does its period change?',
    formula: 'T \\propto \\sqrt{\\ell} \\implies \\frac{T_2}{T_1} = \\sqrt{\\frac{\\ell_2}{\\ell_1}}',
    steps: [
      'Period scaling relation: T ∝ √ℓ',
      'T₂ / T₁ = √(9ℓ / ℓ) = √9 = 3',
      'T₂ = 3 T₁'
    ],
    answer: 'Period triples (3× larger)',
    insight: 'Square-root dependence means 9× length produces 3× period.'
  },
  {
    id: 'num_5_2',
    moduleId: 'm5',
    title: 'Unit System Force Conversion',
    question: 'Convert a force of 5 Newtons into dynes using dimensional analysis.',
    formula: 'n_2 = n_1 \\left[\\frac{\\mathrm{M}_1}{\\mathrm{M}_2}\\right]^1 \\left[\\frac{\\mathrm{L}_1}{\\mathrm{L}_2}\\right]^1 \\left[\\frac{\\mathrm{T}_1}{\\mathrm{T}_2}\\right]^{-2}',
    steps: [
      'Force dimensions: [F] = MLT⁻² (a=1, b=1, c=-2)',
      'n₂ = 5 × (1 kg / 1 g)¹ × (1 m / 1 cm)¹ × (1 s / 1 s)⁻²',
      'n₂ = 5 × (1000) × (100) × (1) = 5 × 10⁵ dyne'
    ],
    answer: '5 × 10⁵ dyne',
    insight: 'Applying dimensional powers to fundamental ratios yields exact conversions.'
  },
  /* Module 6: Measurement Errors */
  {
    id: 'num_6_1',
    moduleId: 'm6',
    title: 'Pendulum g Percentage Error',
    question: 'L = (100.0 ± 0.1) cm and 100-oscillation time t = (50.0 ± 0.5) s. Find % error in g.',
    formula: '\\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta t}{t}',
    steps: [
      '%ΔL = (0.1 / 100.0) × 100% = 0.1%',
      '%Δt = (0.5 / 50.0) × 100% = 1.0%',
      '%Δg = 0.1% + 2(1.0%) = 2.1%'
    ],
    answer: '2.1%',
    insight: 'Exact cycle count N = 100 contributes zero uncertainty.'
  },
  /* Module 7: Measuring Instruments */
  {
    id: 'num_7_1',
    moduleId: 'm7',
    title: 'Screw Gauge Thickness with Negative Zero Error',
    question: 'Pitch = 0.5 mm (1 MSD = 0.5 mm), 100 circular divisions, closed at 95th mark. Plate reads 4 MSD + 30th CSR.',
    formula: 'R_{\\text{true}} = \\text{MSR} + (\\text{CSR}\\times\\text{LC}) - \\text{ZE}',
    steps: [
      'LC = 0.5 / 100 = 0.005 mm; ZE = −(100 − 95) × 0.005 = −0.025 mm',
      'Observed = 4 × 0.5 + 30 × 0.005 = 2.150 mm',
      'Corrected = 2.150 − (−0.025) = 2.175 mm'
    ],
    answer: '2.175 mm',
    insight: 'Subtracting a negative zero error increases the observed reading.'
  }
];

/* ── Backward-Compatibility Alias ────────────────────────────────────────── */
export const MICRO_CHALLENGES: MicroChallengeItem[] = ACTIVE_RECALL_BANK.slice(0, 5).map((ar, i) => ({
  id: i + 1,
  title: `Challenge 0${i + 1}`,
  question: ar.question,
  answer: ar.answer,
  explanation: ar.explanation || 'Verified NCERT Class 11 Physics standard principle.',
  category: ar.difficulty.toUpperCase()
}));
