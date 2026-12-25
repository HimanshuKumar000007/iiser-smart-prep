/**
 * IISER SmartPrep — Chapter 01 Units and Measurements Mind Map Dataset
 * Verified against official NCERT Physics Class 11 and IISER IAT 2027 Syllabus.
 * High-yield, visual-first, text-minimal academic revision hierarchy.
 */

export type RevisionNodeType =
  | 'chapter'
  | 'module'
  | 'keyword'
  | 'formula'
  | 'example'
  | 'trap'
  | 'recall';

export interface MicroDetail {
  keyIdea: string;
  formula?: string;
  formulaLabel?: string;
  example?: string;
  examTrap?: string;
  recallQuestion: string;
  recallAnswer: string;
  isHighYield?: boolean;
  priority: 'essential' | 'supporting';
  showPendulumSvg?: boolean;
}

export interface RevisionKeyword {
  id: string;
  label: string;
  shortHint?: string;
  hasTrap?: boolean;
  hasFormula?: boolean;
  detail: MicroDetail;
}

export interface ModuleBranch {
  id: string;
  conceptIndex: number;
  moduleNumber: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  highYieldKeyword: string;
  color: 'cyan' | 'amber' | 'emerald' | 'violet' | 'rose';
  side: 'left' | 'right';
  iconName: string;
  keywords: RevisionKeyword[];
}

export interface ConceptRelation {
  id: string;
  source: string;
  target: string;
  label: string;
  rationale: string;
}

export interface MicroChallenge {
  id: number;
  title: string;
  question: string;
  answer: string;
  explanation: string;
  category: 'Units' | 'Precision' | 'Dimensions' | 'Homogeneity' | 'Scaling';
}

/* ── Chapter Hub ─────────────────────────────────────────────────────────── */

export const CHAPTER_HUB = {
  id: 'hub',
  title: 'UNITS & MEASUREMENTS',
  subtitle: 'PHYSICS · CHAPTER 01',
  tagline: '7 Modules · 38 Revision Nodes',
  totalModules: 7,
  totalKeywords: 38
};

/* ── Module Branches (5 Modules × 6 Nodes = 30 Nodes) ────────────────────── */

export const MODULE_BRANCHES: ModuleBranch[] = [
  /* ── MODULE 01: SI UNITS ──────────────────────────────────────────────── */
  {
    id: 'm1',
    conceptIndex: 0,
    moduleNumber: 1,
    title: 'The International System of Units',
    shortTitle: 'SI Units',
    subtitle: 'The Language of Measurement',
    highYieldKeyword: 'BASE STANDARDS & CONVERSIONS',
    color: 'cyan',
    side: 'left',
    iconName: 'Ruler',
    keywords: [
      {
        id: 'kw_1_1',
        label: '7 Base Units',
        shortHint: 'm, kg, s, A, K, mol, cd',
        hasFormula: true,
        detail: {
          keyIdea: 'Seven standardized foundations defined by universal constants, with kilogram as the base mass unit.',
          formula: '1\\,\\mathrm{N} = 1\\,\\mathrm{kg}\\cdot\\mathrm{m}\\cdot\\mathrm{s}^{-2}',
          formulaLabel: 'Force expressed in base units',
          example: 'Length (m), Mass (kg), Time (s), Current (A), Temp (K), Amount (mol), Intensity (cd).',
          examTrap: 'The base unit of mass is the KILOGRAM (kg), not gram (g). It is the only base unit containing an SI prefix!',
          recallQuestion: 'Which SI base unit already contains a metric prefix in its definition?',
          recallAnswer: 'The kilogram (kg). Gram is not the base unit.',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_1_2',
        label: 'Derived Units',
        shortHint: 'Force, Energy, Pressure, Power',
        hasFormula: true,
        detail: {
          keyIdea: 'Formed by multiplication and division of powers of base units; names like Newton and Joule are shorthand.',
          formula: '1\\,\\mathrm{J} = 1\\,\\mathrm{N}\\cdot\\mathrm{m} = 1\\,\\mathrm{kg}\\cdot\\mathrm{m}^2\\cdot\\mathrm{s}^{-2}, \\quad 1\\,\\mathrm{Pa} = 1\\,\\mathrm{N}\\cdot\\mathrm{m}^{-2}',
          formulaLabel: 'Derived unit combinations',
          example: 'Force: 1 N = 1 kg·m/s²; Energy: 1 J = 1 kg·m²/s²; Pressure: 1 Pa = 1 kg/(m·s²); Power: 1 W = 1 J/s.',
          examTrap: 'Newton, Joule, Pascal, and Watt are derived SI units, NOT base units.',
          recallQuestion: 'Express 1 Pascal (Pa) purely in SI base units.',
          recallAnswer: '1 Pa = 1 kg·m⁻¹·s⁻²',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_1_3',
        label: 'Powers of 10',
        shortHint: 'Giga (10⁹) to Pico (10⁻¹²)',
        hasFormula: true,
        detail: {
          keyIdea: 'Systematic decimal multipliers: G (10⁹), M (10⁶), k (10³), c (10⁻²), m (10⁻³), µ (10⁻⁶), n (10⁻⁹), p (10⁻¹²).',
          formula: '1\\,\\mu\\mathrm{m} = 10^{-6}\\,\\mathrm{m}, \\quad 1\\,\\mathrm{nm} = 10^{-9}\\,\\mathrm{m}',
          formulaLabel: 'Micro and nano scale multipliers',
          example: 'Visible light wavelengths: ~500 nm = 5 × 10⁻⁷ m = 0.5 µm.',
          examTrap: "Distinguish case strictly: 'm' is milli (10⁻³), 'M' is mega (10⁶); 'p' is pico (10⁻¹²), 'P' is peta (10¹⁵).",
          recallQuestion: 'How many meters are in 1 micrometre (1 µm)?',
          recallAnswer: '10⁻⁶ metres.',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_1_4',
        label: 'Conversion Rules',
        shortHint: '1 cm² = 10⁻⁴ m², 1 cm³ = 10⁻⁶ m³',
        hasTrap: true,
        hasFormula: true,
        detail: {
          keyIdea: 'When converting area or volume, the entire linear conversion factor must be squared or cubed accordingly.',
          formula: '1\\,\\mathrm{cm}^2 = (10^{-2}\\,\\mathrm{m})^2 = 10^{-4}\\,\\mathrm{m}^2, \\quad 72\\,\\mathrm{km/h} = 20\\,\\mathrm{m/s}',
          formulaLabel: 'Exponent conversion rule',
          example: 'Density of water: 1 g/cm³ = (10⁻³ kg) / (10⁻⁶ m³) = 1000 kg/m³.',
          examTrap: '1 cm² is NEVER 10⁻² m²! It is (10⁻² m)² = 10⁻⁴ m². Always square the prefix power!',
          recallQuestion: 'Convert 1 cubic centimetre (1 cm³) into cubic metres (m³).',
          recallAnswer: '1 cm³ = 10⁻⁶ m³ (since (10⁻² m)³ = 10⁻⁶ m³).',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_1_5',
        label: 'Angles & Ratios',
        shortHint: 'Radian (rad) & Steradian (sr)',
        hasFormula: true,
        detail: {
          keyIdea: 'Plane angle (rad) and solid angle (sr) are dimensionless derived units [M⁰L⁰T⁰] with special names.',
          formula: '\\theta = \\frac{s}{r} \\; [\\mathrm{rad}], \\quad \\Omega = \\frac{A}{r^2} \\; [\\mathrm{sr}], \\quad [\\theta] = [\\Omega] = [1]',
          formulaLabel: 'Geometric dimensionless ratios',
          example: 'Strain (ΔL/L) and Refractive index (c/v) have neither dimensions nor units; angles have units (rad) but no dimensions.',
          examTrap: 'Not every dimensionless quantity lacks a unit! Radian and steradian are genuine SI units for dimensionless ratios.',
          recallQuestion: 'Can a physical quantity have an SI unit but zero physical dimension?',
          recallAnswer: 'Yes. Plane angle (radian) and solid angle (steradian) have units but are dimensionless [M⁰L⁰T⁰].',
          priority: 'supporting'
        }
      },
      {
        id: 'kw_1_6',
        label: 'SI Quick Recall',
        shortHint: 'Rapid standards self-test',
        detail: {
          keyIdea: 'Rapid active recall verifying core SI base definitions and derived unit expressions.',
          example: 'Q1: How many base SI quantities exist? (7). Q2: Base unit expression for Newton? (kg·m·s⁻²).',
          recallQuestion: 'What is the base unit expression for 1 Newton of force?',
          recallAnswer: '1 N = 1 kg·m·s⁻²',
          priority: 'supporting'
        }
      }
    ]
  },

  /* ── MODULE 02: SIGNIFICANT FIGURES ───────────────────────────────────── */
  {
    id: 'm2',
    conceptIndex: 1,
    moduleNumber: 2,
    title: 'Significant Figures & Rounding',
    shortTitle: 'Significant Figures',
    subtitle: 'Precision in Measurements',
    highYieldKeyword: 'MEASUREMENT PRECISION & ERROR',
    color: 'amber',
    side: 'left',
    iconName: 'Hash',
    keywords: [
      {
        id: 'kw_2_1',
        label: 'Zero Counting Rules',
        shortHint: '0.00450 → 3 SF, 200.0 → 4 SF',
        hasTrap: true,
        hasFormula: true,
        detail: {
          keyIdea: 'Nonzero digits and captive zeros count; leading zeros NEVER count; trailing zeros count ONLY after a decimal point.',
          formula: 'N_{\\text{sf}}(0.00450) = 3, \\quad N_{\\text{sf}}(200.0) = 4, \\quad N_{\\text{sf}}(3.040) = 4',
          formulaLabel: 'Zero significance parsing',
          example: 'In 0.00450: leading zeros (0.00) locate the decimal; 4, 5, and the trailing 0 count (3 SF).',
          examTrap: 'Leading zeros NEVER indicate measured precision. Integers with trailing zeros (e.g. 200) are ambiguous without scientific notation.',
          recallQuestion: 'How many significant figures are in 0.003040?',
          recallAnswer: '4 significant figures (3, 0, 4, and trailing 0).',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_2_2',
        label: '× / ÷ Rule',
        shortHint: 'Fewest Significant Figures',
        hasFormula: true,
        detail: {
          keyIdea: 'In multiplication/division, the reported answer cannot have more significant figures than the least precise input factor.',
          formula: '2.4 \\times 3.12 = 7.488 \\xrightarrow{\\text{round to 2 SF}} 7.5',
          formulaLabel: 'Multiplication precision law',
          example: '2.4 has 2 SF; 3.12 has 3 SF. The product is limited to 2 SF, so 7.488 rounds to 7.5.',
          examTrap: 'Do not use decimal places for multiplication/division! Significant figures count alone governs the product.',
          recallQuestion: 'Calculate 2.5 × 3.42 to the correct number of significant figures.',
          recallAnswer: '8.6 (2.5 has 2 SF, so 8.55 rounds to 2 SF = 8.6).',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_2_3',
        label: '+ / − Rule',
        shortHint: 'Least Precise Decimal Place',
        hasTrap: true,
        hasFormula: true,
        detail: {
          keyIdea: 'In addition/subtraction, the result cannot have more decimal places than the measurement with the fewest decimal places.',
          formula: '12.1 + 0.004 = 12.104 \\xrightarrow{\\text{round to 1 decimal}} 12.1',
          formulaLabel: 'Addition precision law',
          example: '12.1 has 1 decimal place; 0.004 has 3 decimal places. The reported answer must have 1 decimal place: 12.1.',
          examTrap: 'Addition and subtraction use DECIMAL PLACES, NOT total significant figures! This is the #1 student mistake in IAT.',
          recallQuestion: 'What governs precision in addition/subtraction: total SF or decimal places?',
          recallAnswer: 'Least precise decimal place (not total significant figures).',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_2_4',
        label: 'Rounding Guidelines',
        shortHint: 'Guard digits & final reporting',
        hasFormula: true,
        detail: {
          keyIdea: 'Keep appropriate guard digits during intermediate calculation steps; round only the final reported value.',
          formula: '3.478 \\xrightarrow{\\text{3 SF}} 3.48, \\quad 0.005678 \\xrightarrow{\\text{3 SF}} 0.00568',
          formulaLabel: 'Standard 3-SF rounding',
          example: 'Rounding 2.746 to 3 SF gives 2.75; rounding 2.744 gives 2.74.',
          examTrap: 'Premature rounding at each intermediate step accumulates rounding error. Keep guard digits until the end!',
          recallQuestion: 'Round 0.005678 to 3 significant figures.',
          recallAnswer: '0.00568',
          priority: 'supporting'
        }
      },
      {
        id: 'kw_2_5',
        label: 'Exact Numbers',
        shortHint: 'Counting numbers have infinite SF',
        detail: {
          keyIdea: 'Pure counted quantities (e.g. 12 objects) and defined conversion factors (1 in = 2.54 cm) have infinite precision.',
          example: 'Counting 12 test tubes is exact (infinite SF); measuring a rod as 12.0 cm has finite precision (3 SF).',
          examTrap: 'Never use counted numbers or defined geometric factors (like 2 in 2πr) to restrict significant figures in calculations.',
          recallQuestion: 'Does the integer 2 in the perimeter formula P = 2(l + w) limit significant figures?',
          recallAnswer: 'No. It is an exact defined number with infinite significant figures.',
          priority: 'supporting'
        }
      },
      {
        id: 'kw_2_6',
        label: 'Rule Comparison',
        shortHint: 'Mult = SF vs Add = Decimals',
        hasTrap: true,
        hasFormula: true,
        detail: {
          keyIdea: 'Direct visual side-by-side contrast: Multiplication/Division = Fewest SF; Addition/Subtraction = Fewest Decimal Places.',
          formula: '\\text{Mult/Div} \\implies \\min(N_{\\text{sf}}), \\quad \\text{Add/Sub} \\implies \\min(N_{\\text{dec}})',
          formulaLabel: 'Precision dual comparison',
          example: '4.5 × 2.0 = 9.0 (2 SF) vs 4.5 + 2.00 = 6.5 (1 decimal place).',
          examTrap: 'Mixing these two rules is the most common pitfall in JEE and IAT experimental physics questions.',
          recallQuestion: 'In 150.2 + 0.35, how many decimal places should the final answer have?',
          recallAnswer: '1 decimal place (150.55 rounds to 150.6).',
          isHighYield: true,
          priority: 'essential'
        }
      }
    ]
  },

  /* ── MODULE 03: DIMENSIONS ────────────────────────────────────────────── */
  {
    id: 'm3',
    conceptIndex: 2,
    moduleNumber: 3,
    title: 'Dimensions of Physical Quantities',
    shortTitle: 'Dimensions',
    subtitle: 'Physical Structure of Quantities',
    highYieldKeyword: 'BASE DIMENSIONS [M L T]',
    color: 'emerald',
    side: 'right',
    iconName: 'Boxes',
    keywords: [
      {
        id: 'kw_3_1',
        label: 'M · L · T Base',
        shortHint: 'Mass (M), Length (L), Time (T)',
        hasFormula: true,
        detail: {
          keyIdea: 'Physical nature of any quantity represented as powers of fundamental dimensional symbols [Mᵃ Lᵇ Tᶜ Iᵈ Θᵉ Nᶠ Jᵍ].',
          formula: '[Q] = \\mathrm{M}^a \\mathrm{L}^b \\mathrm{T}^c',
          formulaLabel: 'Mechanical dimensional form',
          example: 'Current [I] or [A], Temperature [Θ] or [K], Substance [mol] or [N], Luminous intensity [cd] or [J].',
          examTrap: "Do not confuse dimensional symbols with unit symbols: [M] is mass dimension (unit kg), whereas 'm' is unit metre (dimension L)!",
          recallQuestion: 'What are the dimensional symbols for Electric Current and Temperature?',
          recallAnswer: 'Current = [I] (or [A]); Temperature = [Θ] (or [K]).',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_3_2',
        label: 'Motion Dimensions',
        shortHint: '[v]=LT⁻¹, [a]=LT⁻², [ω]=T⁻¹',
        hasFormula: true,
        detail: {
          keyIdea: 'Chain of time differentiation: Displacement [L] → Velocity [LT⁻¹] → Acceleration [LT⁻²].',
          formula: '[v] = \\mathrm{L}\\mathrm{T}^{-1}, \\quad [a] = \\mathrm{L}\\mathrm{T}^{-2}, \\quad [\\omega] = \\mathrm{T}^{-1}',
          formulaLabel: 'Kinematic progression',
          example: 'Each time derivative divides by [T]; each time integral multiplies by [T].',
          examTrap: 'Angular velocity [ω] has dimension [T⁻¹] (unit rad/s), identical to frequency, but represents rotational rate.',
          recallQuestion: 'What is the dimension of angular acceleration [α]?',
          recallAnswer: '[LT⁰T⁻²] = [T⁻²]',
          priority: 'supporting'
        }
      },
      {
        id: 'kw_3_3',
        label: 'Force & Momentum',
        shortHint: '[F] = MLT⁻², [p] = MLT⁻¹',
        hasFormula: true,
        detail: {
          keyIdea: 'Force is rate of change of momentum: [F] = [dp/dt] = [p]/[t] = MLT⁻².',
          formula: '[F] = \\mathrm{M}\\mathrm{L}\\mathrm{T}^{-2}, \\quad [p] = [\\text{Impulse}] = \\mathrm{M}\\mathrm{L}\\mathrm{T}^{-1}',
          formulaLabel: 'Dynamic relations',
          example: 'Impulse = Force × Time: [MLT⁻²][T] = [MLT⁻¹], identical to linear momentum [p].',
          examTrap: 'Impulse and Momentum have identical dimensions [MLT⁻¹], verified by the impulse-momentum theorem.',
          recallQuestion: 'What are the dimensions of Force?',
          recallAnswer: '[MLT⁻²]',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_3_4',
        label: 'Energy Family',
        shortHint: 'Work [ML²T⁻²], Power [ML²T⁻³], Pressure [ML⁻¹T⁻²]',
        hasFormula: true,
        detail: {
          keyIdea: 'Work/Energy is Force × Distance [ML²T⁻²]; Power is Work / Time [ML²T⁻³]; Pressure is Force / Area [ML⁻¹T⁻²].',
          formula: '[E] = \\mathrm{M}\\mathrm{L}^2\\mathrm{T}^{-2}, \\quad [P] = \\mathrm{M}\\mathrm{L}^2\\mathrm{T}^{-3}, \\quad [p_{\\text{press}}] = \\mathrm{M}\\mathrm{L}^{-1}\\mathrm{T}^{-2}',
          formulaLabel: 'Energy family dimensions',
          example: 'Surface tension S = F/L: [MLT⁻²]/[L] = [MT⁻²].',
          examTrap: 'Do not confuse momentum symbol p with pressure p! Momentum = [MLT⁻¹]; Pressure = [ML⁻¹T⁻²].',
          recallQuestion: 'What is the dimension of Pressure?',
          recallAnswer: '[ML⁻¹T⁻²]',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_3_5',
        label: 'Dimensionless [1]',
        shortHint: 'Strain, Refractive Index, Relative Density',
        hasFormula: true,
        detail: {
          keyIdea: 'Pure ratios of identical physical dimensions yield [M⁰L⁰T⁰] = [1].',
          formula: '\\text{Strain} = \\frac{\\Delta L}{L} = [1], \\quad \\mu = \\frac{c}{v} = [1], \\quad [\\sin \\theta] = [1]',
          formulaLabel: 'Dimensionless ratio examples',
          example: 'Refractive index of water is 1.33 (dimensionless number); dimensionless does not mean equal to 1.',
          examTrap: 'Dimensionless does NOT mean the numerical value must equal 1! A refractive index of 1.5 is purely dimensionless.',
          recallQuestion: 'Is a dimensionless physical quantity guaranteed to have no numerical value?',
          recallAnswer: 'No. It has a real numerical value (e.g., refractive index = 1.5) but zero powers of M, L, T.',
          priority: 'supporting'
        }
      },
      {
        id: 'kw_3_6',
        label: 'Same Dimensions',
        shortHint: 'Work & Torque: [ML²T⁻²]',
        hasTrap: true,
        hasFormula: true,
        detail: {
          keyIdea: 'Quantities sharing identical dimensions can represent completely different physical concepts and tensor ranks.',
          formula: '[\\text{Work}] = [\\text{Torque}] = \\mathrm{M}\\mathrm{L}^2\\mathrm{T}^{-2}, \\quad [p] = [\\text{Impulse}] = \\mathrm{M}\\mathrm{L}\\mathrm{T}^{-1}',
          formulaLabel: 'Dimensional degeneracy',
          example: 'Work is scalar energy transfer (Joules); Torque is a rotational vector moment (N·m).',
          examTrap: 'Physical quantities with identical dimensions do NOT necessarily represent the same physical concept!',
          recallQuestion: 'Do Work and Torque have the same dimensions?',
          recallAnswer: 'Yes, both are [ML²T⁻²], but work is a scalar energy while torque is a rotational vector.',
          isHighYield: true,
          priority: 'essential'
        }
      }
    ]
  },

  /* ── MODULE 04: DIMENSIONAL EQUATIONS ─────────────────────────────────── */
  {
    id: 'm4',
    conceptIndex: 3,
    moduleNumber: 4,
    title: 'Dimensional Formulae & Equations',
    shortTitle: 'Dimensional Equations',
    subtitle: 'Checking Physical Consistency',
    highYieldKeyword: 'HOMOGENEITY & VALIDATION',
    color: 'violet',
    side: 'right',
    iconName: 'Braces',
    keywords: [
      {
        id: 'kw_4_1',
        label: 'Build Dimensions',
        shortHint: 'F = ma → [F] = [m][a] = MLT⁻²',
        hasFormula: true,
        detail: {
          keyIdea: 'Substitute defining equations to build dimensional formulae from base kinematic and dynamic definitions.',
          formula: 'F = ma \\implies [F] = [m][a] = [\\mathrm{M}][\\mathrm{L}\\mathrm{T}^{-2}] = \\mathrm{M}\\mathrm{L}\\mathrm{T}^{-2}',
          formulaLabel: '3-step construction chain',
          example: 'Kinetic Energy: K = 1/2 m v² → [K] = [M][LT⁻¹]² = [ML²T⁻²]. (1/2 is dimensionless [1]).',
          examTrap: 'Always drop dimensionless pure numbers (like 1/2 or 2π) when building dimensional formulae.',
          recallQuestion: 'Construct the dimensional formula for Kinetic Energy K = 1/2 m v².',
          recallAnswer: '[K] = [M][LT⁻¹]² = [ML²T⁻²]',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_4_2',
        label: 'Homogeneity',
        shortHint: 'In s = ut + 1/2at², [s]=[ut]=[at²]=L',
        hasFormula: true,
        detail: {
          keyIdea: 'Every term in a physically meaningful sum, difference, or equality must possess identical dimensions.',
          formula: 's = ut + \\frac{1}{2}at^2 \\implies [s] = \\mathrm{L}, \\; [ut] = \\mathrm{L}, \\; [at^2] = \\mathrm{L}',
          formulaLabel: 'Fourier homogeneity principle',
          example: 'All three terms reduce to length [L]. You cannot add 5 metres to 3 seconds!',
          examTrap: 'Homogeneity applies to EVERY additive term separately, not just the left and right sides as a whole.',
          recallQuestion: 'What principle states that all additive terms in an equation must have identical dimensions?',
          recallAnswer: 'The Fourier Principle of Homogeneity.',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_4_3',
        label: 'Valid or Invalid?',
        shortHint: 'v² = u² + 2as (valid) vs v = u + at² (invalid)',
        hasTrap: true,
        hasFormula: true,
        detail: {
          keyIdea: 'Testing dimensional consistency quickly rules out physically impossible formulas.',
          formula: 'v^2 = u^2 + 2as \\implies \\mathrm{L}^2\\mathrm{T}^{-2} = \\mathrm{L}^2\\mathrm{T}^{-2} = \\mathrm{L}^2\\mathrm{T}^{-2} \\quad [\\checkmark]',
          formulaLabel: 'Equation dimension check',
          example: 'In v = u + at²: [v] = LT⁻¹, but [at²] = L. Dimensional mismatch proves the equation is invalid!',
          examTrap: 'Dimensional checking can prove an equation is WRONG, but cannot alone prove it is physically correct.',
          recallQuestion: 'Is v = u + at² dimensionally valid? Why or why not?',
          recallAnswer: 'No. [v] = LT⁻¹ while [at²] = L; dimensions are incompatible.',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_4_4',
        label: 'Physical Constants',
        shortHint: 'G = M⁻¹L³T⁻², h = ML²T⁻¹',
        hasFormula: true,
        detail: {
          keyIdea: 'Dimensional constants bridge different physical quantities in fundamental universal force laws.',
          formula: '[G] = \\frac{[F][r^2]}{[m_1 m_2]} = \\mathrm{M}^{-1}\\mathrm{L}^3\\mathrm{T}^{-2}, \\quad [h] = \\frac{[E]}{[\\nu]} = \\mathrm{M}\\mathrm{L}^2\\mathrm{T}^{-1}',
          formulaLabel: 'Universal gravitational & Planck constants',
          example: 'Speed of light c = 1/√(μ₀ε₀) → [μ₀ε₀] = [c⁻²] = L⁻²T².',
          examTrap: 'Do not assume all constants are dimensionless! G, h, k_B, ε₀, and μ₀ have non-trivial dimensions.',
          recallQuestion: 'Find the dimensions of Newton’s gravitational constant G.',
          recallAnswer: '[G] = [M⁻¹L³T⁻²]',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_4_5',
        label: 'Necessary ≠ Sufficient',
        shortHint: 'v = u + 2at is homogeneous but false',
        hasTrap: true,
        hasFormula: true,
        detail: {
          keyIdea: 'Dimensional consistency is a necessary requirement, but never a sufficient proof of physical truth.',
          formula: 'v = u + 2at \\quad (\\text{dimensionally valid, physically FALSE})',
          formulaLabel: 'The coefficient fallacy',
          example: 'v = u + 2at passes dimensional homogeneity, yet misses the correct physics (v = u + at).',
          examTrap: 'A student who claims an equation is correct solely because it passes dimensional analysis loses exam marks!',
          recallQuestion: 'Does dimensional consistency guarantee physical correctness?',
          recallAnswer: 'No. It is a necessary condition, but cannot detect incorrect numerical factors.',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_4_6',
        label: 'Homogeneity Trap',
        shortHint: 'Agreement is necessary, not sufficient',
        hasTrap: true,
        detail: {
          keyIdea: 'If both sides have the same dimensions, is the equation guaranteed correct? Absolutely not.',
          example: 's = 3ut + 7at² is 100% dimensionally homogeneous, but completely wrong in mechanics.',
          examTrap: 'Pure numerical coefficients (1/2, 2, 2π, etc.) are invisible to dimensional checks.',
          recallQuestion: 'Why can’t dimensional homogeneity catch an erroneous factor of 2 in s = ut + at²?',
          recallAnswer: 'Because 2 is a pure dimensionless number [M⁰L⁰T⁰]; it leaves the dimensional equation unchanged.',
          priority: 'supporting'
        }
      }
    ]
  },

  /* ── MODULE 05: DIMENSIONAL ANALYSIS ──────────────────────────────────── */
  {
    id: 'm5',
    conceptIndex: 4,
    moduleNumber: 5,
    title: 'Dimensional Analysis & Applications',
    shortTitle: 'Dimensional Analysis',
    subtitle: 'Predict Relationships Without Full Derivations',
    highYieldKeyword: 'SCALING LAWS & CONVERSIONS',
    color: 'rose',
    side: 'right',
    iconName: 'FlaskConical',
    keywords: [
      {
        id: 'kw_5_1',
        label: 'Power Matching',
        shortHint: 'Q ∝ Aᵃ Bᵇ Cᶜ, equate M, L, T exponents',
        hasFormula: true,
        detail: {
          keyIdea: 'Deduce proportional relations by equating powers of fundamental dimensions M, L, T across assumed variables.',
          formula: 'Q \\propto A^a B^b C^c \\implies [\\mathrm{M}^x \\mathrm{L}^y \\mathrm{T}^z] = [A]^a [B]^b [C]^c',
          formulaLabel: "Rayleigh's method of powers",
          example: '3-step visual: 1. Assume relationship → 2. Substitute dimensions → 3. Equate exponents for M, L, T.',
          examTrap: 'Fails if the number of unknown variables exceeds the number of independent fundamental dimensions (usually 3: M, L, T).',
          recallQuestion: 'How many independent scalar equations does dimensional matching give for mechanics (M, L, T)?',
          recallAnswer: 'Three equations (one each for exponents of M, L, and T).',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_5_2',
        label: 'Pendulum Formula',
        shortHint: 'T = C √(ℓ/g), misses numerical factor 2π',
        hasTrap: true,
        hasFormula: true,
        detail: {
          keyIdea: 'Assuming period T depends on length ℓ and gravity g yields T ∝ √(ℓ/g); mass m drops out because [M⁰].',
          formula: 'T = C \\, \\ell^{1/2} g^{-1/2} = C \\sqrt{\\frac{\\ell}{g}} \\quad (C = 2\\pi \\text{ by experiment})',
          formulaLabel: 'Simple pendulum scaling law',
          example: 'Dimensional analysis establishes T ∝ √(ℓ/g). Full dynamic derivation or experiment supplies C = 2π.',
          examTrap: 'Dimensional analysis CANNOT determine 2π! Never claim dimensional analysis proves T = 2π√(ℓ/g).',
          recallQuestion: 'Why can’t dimensional analysis determine the constant 2π in T = 2π√(ℓ/g)?',
          recallAnswer: 'Because 2π is a dimensionless numerical constant [M⁰L⁰T⁰]; dimensional analysis cannot detect pure numbers.',
          isHighYield: true,
          priority: 'essential',
          showPendulumSvg: true
        }
      },
      {
        id: 'kw_5_3',
        label: 'Scaling Laws',
        shortHint: '4× length → 2× period; 4× g → period/2',
        hasFormula: true,
        detail: {
          keyIdea: 'Directly predict changes in physical systems from square root and power proportionalities without full equations.',
          formula: 'T \\propto \\sqrt{\\ell} \\implies \\ell \\to 4\\ell \\implies T \\to 2T, \\quad T \\propto \\frac{1}{\\sqrt{g}} \\implies g \\to 4g \\implies T \\to \\frac{T}{2}',
          formulaLabel: 'Proportional scaling relations',
          example: 'If pendulum length increases by a factor of 9, period increases by √9 = 3 times.',
          examTrap: 'Students often forget the square root and predict 4x length gives 4x period. It gives √4 = 2x!',
          recallQuestion: 'If pendulum length becomes 9 times larger while g remains constant, what happens to the period?',
          recallAnswer: 'The period becomes 3 times larger (T ∝ √9 = 3).',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_5_4',
        label: 'Unit Systems',
        shortHint: '1 N = 10⁵ dyne, 1 J = 10⁷ erg',
        hasFormula: true,
        detail: {
          keyIdea: 'Magnitude n changes inversely with unit size: n₂ = n₁ [M₁/M₂]ᵃ [L₁/L₂]ᵇ [T₁/T₂]ᶜ.',
          formula: '1\\,\\mathrm{N} = 1\\,\\mathrm{kg}\\cdot\\mathrm{m}\\cdot\\mathrm{s}^{-2} = (10^3\\,\\mathrm{g})(10^2\\,\\mathrm{cm})\\mathrm{s}^{-2} = 10^5\\,\\mathrm{dyn}',
          formulaLabel: 'SI to CGS conversion derivation',
          example: '1 Joule = 1 kg·m²·s⁻² = (10³ g)(10² cm)² s⁻² = 10⁷ g·cm²·s⁻² = 10⁷ erg.',
          examTrap: 'Always verify powers of conversion factors: in energy, length is squared, so (10² cm)² = 10⁴ cm², giving 10³ × 10⁴ = 10⁷ erg!',
          recallQuestion: 'How many dynes are in 1 Newton, and how many ergs in 1 Joule?',
          recallAnswer: '1 N = 10⁵ dyne; 1 J = 10⁷ erg.',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_5_5',
        label: 'What It Cannot Do',
        shortHint: '4 Critical Method Limitations',
        hasTrap: true,
        detail: {
          keyIdea: '1. Cannot find dimensionless constants (2π). 2. Cannot derive multi-term sums (s = ut + 1/2at²). 3. Cannot handle trig/exp/log. 4. Fails if variables > base dimensions.',
          example: 'Cannot derive v² = u² + 2as because it contains an additive sum of terms.',
          examTrap: 'Never present a dimensional derivation as complete: it cannot detect pure constants or additive terms.',
          recallQuestion: 'State two major limitations of dimensional analysis.',
          recallAnswer: '1. Cannot determine dimensionless constants (like 2π). 2. Cannot derive equations with additive terms (like s = ut + 1/2at²).',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_5_6',
        label: '2π Trap',
        shortHint: 'Dimensional analysis gives scaling only',
        hasTrap: true,
        detail: {
          keyIdea: 'Can dimensional analysis derive 2π in T = 2π√(ℓ/g)? No! It only establishes proportionality T ∝ √(ℓ/g).',
          example: 'A question asking "derive the formula for T using dimensional analysis" expects T = C√(ℓ/g) with C stated as undetermined.',
          examTrap: 'Writing T = 2π√(ℓ/g) as the final step of a dimensional derivation is mathematically invalid unless explicitly stating 2π is from experiment.',
          recallQuestion: 'Can dimensional analysis prove that a dimensionally consistent physical equation is correct?',
          recallAnswer: 'No.',
          priority: 'supporting'
        }
      }
    ]
  },
  /* ── MODULE 06: MEASUREMENT ERRORS & PROPAGATION ───────────────────────── */
  {
    id: 'm6',
    conceptIndex: 5,
    moduleNumber: 6,
    title: 'Measurement Errors & Error Propagation',
    shortTitle: 'Measurement Errors',
    subtitle: 'Uncertainties & Propagation Rules',
    highYieldKeyword: 'ADDITIVE & POWER-LAW ERRORS',
    color: 'rose',
    side: 'left',
    iconName: 'AlertTriangle',
    keywords: [
      {
        id: 'kw_6_1',
        label: 'Accuracy vs Precision',
        shortHint: 'True closeness vs repeatability/LC',
        hasTrap: true,
        detail: {
          keyIdea: 'Accuracy measures closeness to true value; precision tracks instrument resolution and spread across trials.',
          examTrap: 'Zero error ruins accuracy while leaving precision completely high.',
          recallQuestion: 'Which property improves by using a finer least-count tool?',
          recallAnswer: 'Precision.',
          priority: 'essential'
        }
      },
      {
        id: 'kw_6_2',
        label: 'Sum & Difference Rule',
        shortHint: 'Δ(A ± B) = ΔA + ΔB',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Absolute uncertainties add regardless of whether physical quantities add or subtract.',
          formula: 'Z = A \\pm B \\implies \\Delta Z = \\Delta A + \\Delta B',
          recallQuestion: 'When subtracting two measurements, do absolute errors subtract?',
          recallAnswer: 'Never — maximum absolute errors always add.',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_6_3',
        label: 'Product, Quotient & Powers',
        shortHint: '%ΔX = p(%A) + q(%B) + r(%C)',
        hasFormula: true,
        detail: {
          keyIdea: 'Multiply each input percentage error by its exponent magnitude and sum every term positively.',
          formula: 'X = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta X}{X} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}',
          recallQuestion: 'In density ρ = M / L³, how does percentage error in L scale?',
          recallAnswer: 'By factor 3: %Δρ = %ΔM + 3(%ΔL).',
          isHighYield: true,
          priority: 'essential'
        }
      }
    ]
  },
  /* ── MODULE 07: MEASURING INSTRUMENTS ──────────────────────────────────── */
  {
    id: 'm7',
    conceptIndex: 6,
    moduleNumber: 7,
    title: 'Measuring Instruments & Calibration',
    shortTitle: 'Measuring Instruments',
    subtitle: 'Vernier & Screw Gauge',
    highYieldKeyword: 'LEAST COUNT & ZERO ERROR',
    color: 'cyan',
    side: 'right',
    iconName: 'Compass',
    keywords: [
      {
        id: 'kw_7_1',
        label: 'Vernier Least Count',
        shortHint: 'LC = 1 MSD − 1 VSD',
        hasFormula: true,
        detail: {
          keyIdea: 'For N VSD = (N − k) MSD, LC = (k/N) × MSD. Total observed = MSR + VSC × LC.',
          formula: '\\text{LC} = 1\\,\\text{MSD} - 1\\,\\text{VSD} = \\frac{k}{N}\\,\\text{MSD}',
          recallQuestion: 'What is LC if 10 VSD = 9 MSD with 1 MSD = 1 mm?',
          recallAnswer: '0.1 mm = 0.01 cm.',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_7_2',
        label: 'Screw Gauge LC & MSD',
        shortHint: 'LC = Pitch / N_CSD',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Divide pitch by circular divisions N; check 1 MSD value (0.5 mm or 1 mm) explicitly before converting MSR.',
          formula: '\\text{LC} = \\frac{\\text{Pitch}}{N_{\\text{CSD}}}',
          examTrap: 'Never assume 1 MSD = 1 mm without reading problem specs.',
          recallQuestion: 'If pitch = 0.5 mm and N = 100 divisions, what is LC?',
          recallAnswer: '0.005 mm.',
          isHighYield: true,
          priority: 'essential'
        }
      },
      {
        id: 'kw_7_3',
        label: 'Negative Zero Error',
        shortHint: 'ZE = −(N − n) × LC',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea: 'Count backwards from N to aligned mark n: ZE = −(N − n) × LC, then subtract signed ZE from observed.',
          formula: '\\text{ZE}_{\\text{neg}} = -(N - n)\\times \\text{LC}, \\qquad R_{\\text{true}} = R_{\\text{obs}} - \\text{ZE}',
          recallQuestion: '95th mark on a 100-div screw gauge (LC = 0.005 mm) aligns when closed. True correction?',
          recallAnswer: 'Add +0.025 mm (since ZE = −0.025 mm).',
          isHighYield: true,
          priority: 'essential'
        }
      }
    ]
  }
];

/* ── Cross-Links (Concept Connections) ──────────────────────────────────── */

export const CROSS_LINKS: ConceptRelation[] = [
  {
    id: 'cl_1_3',
    source: 'm1',
    target: 'm3',
    label: 'Units define Dimensions',
    rationale: 'SI base quantities dictate fundamental dimensions M, L, T, I, Θ, N, J.'
  },
  {
    id: 'cl_3_4',
    source: 'm3',
    target: 'm4',
    label: 'Dimensions form Equations',
    rationale: 'Dimensional powers combine into expressions checked by Fourier homogeneity.'
  },
  {
    id: 'cl_4_5',
    source: 'm4',
    target: 'm5',
    label: 'Homogeneity yields Scaling',
    rationale: 'Equating powers across terms yields physical proportionalities and scaling laws.'
  },
  {
    id: 'cl_2_5',
    source: 'm2',
    target: 'm5',
    label: 'Precision limits Answers',
    rationale: 'Reporting answers from dimensional conversions requires correct significant figures.'
  },
  {
    id: 'cl_1_2',
    source: 'm1',
    target: 'm2',
    label: 'Measurement Reporting',
    rationale: 'Experimental measurements with SI instruments must be reported with appropriate precision.'
  }
];

/* ── Interactive Micro-Numericals / Challenges (5 Challenges) ───────────── */

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 1,
    title: 'Challenge 1 — Unit Conversion',
    question: 'Convert 1 cubic centimetre (1 cm³) to cubic metres (m³).',
    answer: '1 cm³ = 10⁻⁶ m³',
    explanation: 'Since 1 cm = 10⁻² m, cubing both sides gives (10⁻² m)³ = 10⁻⁶ m³.',
    category: 'Units'
  },
  {
    id: 2,
    title: 'Challenge 2 — Significant Figures',
    question: 'How many significant figures are in the measurement 0.00450 s?',
    answer: '3 significant figures',
    explanation: 'Leading zeros (0.00) locate the decimal and are not significant. 4, 5, and the trailing zero count.',
    category: 'Precision'
  },
  {
    id: 3,
    title: 'Challenge 3 — Dimensions of Pressure',
    question: 'Find the dimensional formula of Pressure (p = Force / Area).',
    answer: '[ML⁻¹T⁻²]',
    explanation: '[p] = [Force]/[Area] = [MLT⁻²] / [L²] = [ML⁻¹T⁻²].',
    category: 'Dimensions'
  },
  {
    id: 4,
    title: 'Challenge 4 — Equation Homogeneity',
    question: 'Is the kinematic relation v = u + at² dimensionally valid?',
    answer: 'No. Dimensionally inconsistent.',
    explanation: '[v] = LT⁻¹, [u] = LT⁻¹, but [at²] = (LT⁻²)(T²) = L. Terms cannot be added!',
    category: 'Homogeneity'
  },
  {
    id: 5,
    title: 'Challenge 5 — Pendulum Scaling',
    question: 'If pendulum length becomes 4 times larger with constant g, how does period T change?',
    answer: 'Period doubles (T_new = 2 × T_old)',
    explanation: 'T ∝ √ℓ. When ℓ increases by a factor of 4, T increases by √4 = 2.',
    category: 'Scaling'
  }
];

/* ── Formula Snapshot Quick Sheet ───────────────────────────────────────── */

export interface FormulaSnapshotCategory {
  category: string;
  items: { name: string; latex: string; note?: string }[];
}

export const FORMULA_SNAPSHOT_DATA: FormulaSnapshotCategory[] = [
  {
    category: 'SI Derived Base Combinations',
    items: [
      { name: 'Force (Newton)', latex: '1\\,\\mathrm{N} = 1\\,\\mathrm{kg}\\cdot\\mathrm{m}\\cdot\\mathrm{s}^{-2}' },
      { name: 'Energy (Joule)', latex: '1\\,\\mathrm{J} = 1\\,\\mathrm{kg}\\cdot\\mathrm{m}^2\\cdot\\mathrm{s}^{-2}' },
      { name: 'Pressure (Pascal)', latex: '1\\,\\mathrm{Pa} = 1\\,\\mathrm{kg}\\cdot\\mathrm{m}^{-1}\\cdot\\mathrm{s}^{-2}' },
      { name: 'Power (Watt)', latex: '1\\,\\mathrm{W} = 1\\,\\mathrm{kg}\\cdot\\mathrm{m}^2\\cdot\\mathrm{s}^{-3}' }
    ]
  },
  {
    category: 'Core Kinematic & Dynamic Dimensions',
    items: [
      { name: 'Velocity', latex: '[v] = \\mathrm{L}\\mathrm{T}^{-1}' },
      { name: 'Acceleration', latex: '[a] = \\mathrm{L}\\mathrm{T}^{-2}' },
      { name: 'Force', latex: '[F] = \\mathrm{M}\\mathrm{L}\\mathrm{T}^{-2}' },
      { name: 'Linear Momentum & Impulse', latex: '[p] = [J] = \\mathrm{M}\\mathrm{L}\\mathrm{T}^{-1}' },
      { name: 'Work, Kinetic & Potential Energy', latex: '[E] = [W] = [\\tau] = \\mathrm{M}\\mathrm{L}^2\\mathrm{T}^{-2}' },
      { name: 'Power', latex: '[P] = \\mathrm{M}\\mathrm{L}^2\\mathrm{T}^{-3}' },
      { name: 'Pressure & Stress', latex: '[p] = \\mathrm{M}\\mathrm{L}^{-1}\\mathrm{T}^{-2}' }
    ]
  },
  {
    category: 'Universal Physical Constants',
    items: [
      { name: 'Gravitational Constant (G)', latex: '[G] = \\mathrm{M}^{-1}\\mathrm{L}^3\\mathrm{T}^{-2}' },
      { name: 'Planck Constant (h)', latex: '[h] = \\mathrm{M}\\mathrm{L}^2\\mathrm{T}^{-1}' },
      { name: 'Speed of Light in Vacuum (c)', latex: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\implies [\\mu_0\\varepsilon_0] = \\mathrm{L}^{-2}\\mathrm{T}^2' },
      { name: 'Circuit Time Constants', latex: '[RC] = [L/R] = [\\sqrt{LC}] = [\\mathrm{T}]' }
    ]
  },
  {
    category: 'Significant Figures Rules',
    items: [
      { name: 'Multiplication & Division', latex: 'N_{\\text{sf}}(x \\cdot y) = \\min(N_{\\text{sf}}(x), N_{\\text{sf}}(y))', note: 'Fewest Significant Figures' },
      { name: 'Addition & Subtraction', latex: 'N_{\\text{dec}}(x \\pm y) = \\min(N_{\\text{dec}}(x), N_{\\text{dec}}(y))', note: 'Least Precise Decimal Place' }
    ]
  },
  {
    category: 'Dimensional Analysis & Scaling',
    items: [
      { name: 'Simple Pendulum Period', latex: 'T = C \\sqrt{\\frac{\\ell}{g}} \\quad (C = 2\\pi \\text{ undetermined by dimensions})' },
      { name: 'SI to CGS Force Conversion', latex: '1\\,\\mathrm{N} = 10^5\\,\\mathrm{dyn}' },
      { name: 'SI to CGS Energy Conversion', latex: '1\\,\\mathrm{J} = 10^7\\,\\mathrm{erg}' }
    ]
  }
];
