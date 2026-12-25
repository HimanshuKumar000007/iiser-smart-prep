/**
 * IISER SmartPrep — Chapter 01 Premium Formula Vault Data
 * Physics • Units and Measurements • Official IISER IAT 2026 Syllabus
 * Verified against BIPM SI Brochure (9th edition with updates) & NCERT Physics Class 11.
 */

export type EntryType = 'formula' | 'rule' | 'reference_table' | 'method' | 'demonstration';

export interface VaultVariable {
  symbol: string;
  meaning: string;
  unit?: string;
}

export interface VaultEntry {
  id: string;
  chapterId: 'phy_units';
  moduleId: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  moduleTitle: string;
  entryType: EntryType;
  title: string;
  subtitle?: string;
  latex: string;
  plainTextEquation?: string;
  searchTerms: string[];
  aliases?: string[];
  variables?: VaultVariable[];
  siUnit?: string;
  dimensionalFormula?: string;
  description: string;
  whenToUse?: string;
  validityConditions?: string;
  restrictions?: string;
  examInsight?: string;
  relatedFormulaIds?: string[];
}

export interface SiBaseQuantity {
  quantity: string;
  dimension: string;
  unit: string;
  symbol: string;
  definingConstant: string;
  definitionSummary: string;
}

export interface SiDerivedUnit {
  quantity: string;
  unitName: string;
  symbol: string;
  baseUnitEquivalent: string;
  dimensionalFormula: string;
  note?: string;
}

export interface SiPrefix {
  power: number;
  powerFormatted: string;
  prefix: string;
  symbol: string;
  factor: string;
  category: 'multiple' | 'submultiple';
  example: string;
}

export interface UnitConversionItem {
  from: string;
  to: string;
  relation: string;
  latex: string;
  isExact: boolean;
  category: 'length' | 'time' | 'speed' | 'mass_density' | 'force' | 'energy' | 'pressure' | 'temperature';
  derivationOrNote: string;
}

export interface DimensionItem {
  id: string;
  quantity: string;
  symbol: string;
  governingRelation: string;
  siUnit: string;
  dimension: string;
  dimensionPlain: string;
  category: 'Mechanics' | 'Elasticity & Fluids' | 'Thermal' | 'Electromagnetism' | 'Universal Constants' | 'Dimensionless';
  aliases: string[];
  note?: string;
}

export interface DimensionalEquivalence {
  dimension: string;
  latexDimension: string;
  quantities: string[];
  examTrapNote: string;
}

export interface SiWritingRule {
  id: string;
  ruleTitle: string;
  requirement: string;
  correct: string;
  incorrect: string;
  explanation: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// MODULE 01: INTERNATIONAL SYSTEM OF UNITS (SI)
// ─────────────────────────────────────────────────────────────────────────────

export const SI_BASE_QUANTITIES: SiBaseQuantity[] = [
  {
    quantity: 'Length',
    dimension: 'L',
    unit: 'metre',
    symbol: 'm',
    definingConstant: 'c = 299 792 458 m s⁻¹',
    definitionSummary: 'The length of the path travelled by light in vacuum during a time interval of 1 / 299 792 458 of a second.'
  },
  {
    quantity: 'Mass',
    dimension: 'M',
    unit: 'kilogram',
    symbol: 'kg',
    definingConstant: 'h = 6.626 070 15 × 10⁻³⁴ J s',
    definitionSummary: 'Defined by taking the fixed numerical value of the Planck constant h. Note: kilogram, not gram, is the base unit of mass in SI.'
  },
  {
    quantity: 'Time',
    dimension: 'T',
    unit: 'second',
    symbol: 's',
    definingConstant: 'Δν_Cs = 9 192 631 770 Hz',
    definitionSummary: 'The duration of 9 192 631 770 periods of radiation corresponding to the transition between two hyperfine levels of caesium-133.'
  },
  {
    quantity: 'Electric Current',
    dimension: 'I',
    unit: 'ampere',
    symbol: 'A',
    definingConstant: 'e = 1.602 176 634 × 10⁻¹⁹ C',
    definitionSummary: 'Defined by taking the fixed numerical value of the elementary charge e (1 A = 1 C/s = e / (1.602 176 634 × 10⁻¹⁹ s)).'
  },
  {
    quantity: 'Thermodynamic Temperature',
    dimension: 'Θ',
    unit: 'kelvin',
    symbol: 'K',
    definingConstant: 'k_B = 1.380 649 × 10⁻²³ J K⁻¹',
    definitionSummary: 'Defined by taking the fixed numerical value of the Boltzmann constant k_B.'
  },
  {
    quantity: 'Amount of Substance',
    dimension: 'N',
    unit: 'mole',
    symbol: 'mol',
    definingConstant: 'N_A = 6.022 140 76 × 10²³ mol⁻¹',
    definitionSummary: 'One mole contains exactly 6.022 140 76 × 10²³ elementary entities (atoms, molecules, ions, electrons, etc.).'
  },
  {
    quantity: 'Luminous Intensity',
    dimension: 'J',
    unit: 'candela',
    symbol: 'cd',
    definingConstant: 'K_cd = 683 lm W⁻¹',
    definitionSummary: 'The luminous intensity in a given direction of a source that emits monochromatic radiation of frequency 540 × 10¹² Hz with radiant intensity 1/683 W/sr.'
  }
];

export const SI_DERIVED_UNITS: SiDerivedUnit[] = [
  {
    quantity: 'Plane angle',
    unitName: 'radian',
    symbol: 'rad',
    baseUnitEquivalent: 'm · m⁻¹ = 1',
    dimensionalFormula: 'M⁰ L⁰ T⁰',
    note: 'Dimensionless ratio of arc length to radius (θ = s/r). Has units but no physical dimension.'
  },
  {
    quantity: 'Solid angle',
    unitName: 'steradian',
    symbol: 'sr',
    baseUnitEquivalent: 'm² · m⁻² = 1',
    dimensionalFormula: 'M⁰ L⁰ T⁰',
    note: 'Dimensionless ratio of spherical area to radius squared (Ω = A/r²). Full sphere = 4π sr.'
  },
  {
    quantity: 'Area',
    unitName: 'square metre',
    symbol: 'm²',
    baseUnitEquivalent: 'm²',
    dimensionalFormula: 'L²'
  },
  {
    quantity: 'Volume',
    unitName: 'cubic metre',
    symbol: 'm³',
    baseUnitEquivalent: 'm³',
    dimensionalFormula: 'L³'
  },
  {
    quantity: 'Speed, velocity',
    unitName: 'metre per second',
    symbol: 'm s⁻¹',
    baseUnitEquivalent: 'm s⁻¹',
    dimensionalFormula: 'L T⁻¹'
  },
  {
    quantity: 'Acceleration',
    unitName: 'metre per second squared',
    symbol: 'm s⁻²',
    baseUnitEquivalent: 'm s⁻²',
    dimensionalFormula: 'L T⁻²'
  },
  {
    quantity: 'Frequency',
    unitName: 'hertz',
    symbol: 'Hz',
    baseUnitEquivalent: 's⁻¹',
    dimensionalFormula: 'T⁻¹'
  },
  {
    quantity: 'Force',
    unitName: 'newton',
    symbol: 'N',
    baseUnitEquivalent: 'kg m s⁻²',
    dimensionalFormula: 'M L T⁻²'
  },
  {
    quantity: 'Pressure, stress',
    unitName: 'pascal',
    symbol: 'Pa',
    baseUnitEquivalent: 'kg m⁻¹ s⁻²',
    dimensionalFormula: 'M L⁻¹ T⁻²'
  },
  {
    quantity: 'Energy, work, heat',
    unitName: 'joule',
    symbol: 'J',
    baseUnitEquivalent: 'kg m² s⁻²',
    dimensionalFormula: 'M L² T⁻²'
  },
  {
    quantity: 'Power, radiant flux',
    unitName: 'watt',
    symbol: 'W',
    baseUnitEquivalent: 'kg m² s⁻³',
    dimensionalFormula: 'M L² T⁻³'
  },
  {
    quantity: 'Electric charge',
    unitName: 'coulomb',
    symbol: 'C',
    baseUnitEquivalent: 'A s',
    dimensionalFormula: 'I T'
  },
  {
    quantity: 'Electric potential, EMF',
    unitName: 'volt',
    symbol: 'V',
    baseUnitEquivalent: 'kg m² s⁻³ A⁻¹',
    dimensionalFormula: 'M L² T⁻³ I⁻¹'
  },
  {
    quantity: 'Capacitance',
    unitName: 'farad',
    symbol: 'F',
    baseUnitEquivalent: 'kg⁻¹ m⁻² s⁴ A²',
    dimensionalFormula: 'M⁻¹ L⁻² T⁴ I²'
  },
  {
    quantity: 'Electric resistance',
    unitName: 'ohm',
    symbol: 'Ω',
    baseUnitEquivalent: 'kg m² s⁻³ A⁻²',
    dimensionalFormula: 'M L² T⁻³ I⁻²'
  },
  {
    quantity: 'Conductance',
    unitName: 'siemens',
    symbol: 'S',
    baseUnitEquivalent: 'kg⁻¹ m⁻² s³ A²',
    dimensionalFormula: 'M⁻¹ L⁻² T³ I²'
  },
  {
    quantity: 'Magnetic flux',
    unitName: 'weber',
    symbol: 'Wb',
    baseUnitEquivalent: 'kg m² s⁻² A⁻¹',
    dimensionalFormula: 'M L² T⁻² I⁻¹'
  },
  {
    quantity: 'Magnetic flux density',
    unitName: 'tesla',
    symbol: 'T',
    baseUnitEquivalent: 'kg s⁻² A⁻¹',
    dimensionalFormula: 'M T⁻² I⁻¹'
  },
  {
    quantity: 'Inductance',
    unitName: 'henry',
    symbol: 'H',
    baseUnitEquivalent: 'kg m² s⁻² A⁻²',
    dimensionalFormula: 'M L² T⁻² I⁻²'
  }
];

export const SI_PREFIXES: SiPrefix[] = [
  // Multiples (Positive powers)
  { power: 30, powerFormatted: '10³⁰', prefix: 'quetta', symbol: 'Q', factor: '1 000 000 000 000 000 000 000 000 000 000', category: 'multiple', example: 'Mass of Jupiter ≈ 1.9 Qkg' },
  { power: 27, powerFormatted: '10²⁷', prefix: 'ronna', symbol: 'R', factor: '1 000 000 000 000 000 000 000 000 000', category: 'multiple', example: 'Mass of Earth ≈ 6 Rg' },
  { power: 24, powerFormatted: '10²⁴', prefix: 'yotta', symbol: 'Y', factor: '1 000 000 000 000 000 000 000 000', category: 'multiple', example: '1 Yg = 10²⁴ g' },
  { power: 21, powerFormatted: '10²¹', prefix: 'zetta', symbol: 'Z', factor: '1 000 000 000 000 000 000 000', category: 'multiple', example: '1 Zm ≈ 100 000 light years' },
  { power: 18, powerFormatted: '10¹⁸', prefix: 'exa', symbol: 'E', factor: '1 000 000 000 000 000 000', category: 'multiple', example: '1 Em ≈ 105 light years' },
  { power: 15, powerFormatted: '10¹⁵', prefix: 'peta', symbol: 'P', factor: '1 000 000 000 000 000', category: 'multiple', example: '1 PJ = 10¹⁵ J' },
  { power: 12, powerFormatted: '10¹²', prefix: 'tera', symbol: 'T', factor: '1 000 000 000 000', category: 'multiple', example: '1 THz = 10¹² Hz (infrared/optical)' },
  { power: 9, powerFormatted: '10⁹', prefix: 'giga', symbol: 'G', factor: '1 000 000 000', category: 'multiple', example: '1 GHz = 10⁹ Hz (microwaves)' },
  { power: 6, powerFormatted: '10⁶', prefix: 'mega', symbol: 'M', factor: '1 000 000', category: 'multiple', example: '1 MW = 10⁶ W; uppercase M (distinct from milli m)' },
  { power: 3, powerFormatted: '10³', prefix: 'kilo', symbol: 'k', factor: '1 000', category: 'multiple', example: '1 km = 10³ m; lowercase k' },
  { power: 2, powerFormatted: '10²', prefix: 'hecto', symbol: 'h', factor: '100', category: 'multiple', example: '1 hPa = 100 Pa = 1 mbar' },
  { power: 1, powerFormatted: '10¹', prefix: 'deca', symbol: 'da', factor: '10', category: 'multiple', example: '1 dam = 10 m; two-letter symbol da' },

  // Submultiples (Negative powers)
  { power: -1, powerFormatted: '10⁻¹', prefix: 'deci', symbol: 'd', factor: '0.1', category: 'submultiple', example: '1 dm = 0.1 m = 10 cm' },
  { power: -2, powerFormatted: '10⁻²', prefix: 'centi', symbol: 'c', factor: '0.01', category: 'submultiple', example: '1 cm = 10⁻² m' },
  { power: -3, powerFormatted: '10⁻³', prefix: 'milli', symbol: 'm', factor: '0.001', category: 'submultiple', example: '1 mm = 10⁻³ m; lowercase m (distinct from mega M)' },
  { power: -6, powerFormatted: '10⁻⁶', prefix: 'micro', symbol: 'µ', factor: '0.000 001', category: 'submultiple', example: '1 µm = 10⁻⁶ m (micron), symbol Greek letter mu' },
  { power: -9, powerFormatted: '10⁻⁹', prefix: 'nano', symbol: 'n', factor: '0.000 000 001', category: 'submultiple', example: '1 nm = 10⁻⁹ m (nanotechnology scale)' },
  { power: -12, powerFormatted: '10⁻¹²', prefix: 'pico', symbol: 'p', factor: '0.000 000 000 001', category: 'submultiple', example: '1 pF = 10⁻¹² F (capacitance scale)' },
  { power: -15, powerFormatted: '10⁻¹⁵', prefix: 'femto', symbol: 'f', factor: '0.000 000 000 000 001', category: 'submultiple', example: '1 fm = 10⁻¹⁵ m (fermi, nuclear radius)' },
  { power: -18, powerFormatted: '10⁻¹⁸', prefix: 'atto', symbol: 'a', factor: '0.000 000 000 000 000 001', category: 'submultiple', example: '1 as = 10⁻¹⁸ s (attosecond laser pulses)' },
  { power: -21, powerFormatted: '10⁻²¹', prefix: 'zepto', symbol: 'z', factor: '0.000 000 000 000 000 000 001', category: 'submultiple', example: '1 zC = 10⁻²¹ C' },
  { power: -24, powerFormatted: '10⁻²⁴', prefix: 'yocto', symbol: 'y', factor: '0.000 000 000 000 000 000 000 001', category: 'submultiple', example: '1 yg = 10⁻²⁴ g ≈ 0.6 nucleon mass' },
  { power: -27, powerFormatted: '10⁻²⁷', prefix: 'ronto', symbol: 'r', factor: '0.000 000 000 000 000 000 000 000 001', category: 'submultiple', example: 'Mass of electron ≈ 0.911 rg' },
  { power: -30, powerFormatted: '10⁻³⁰', prefix: 'quecto', symbol: 'q', factor: '0.000 000 000 000 000 000 000 000 000 001', category: 'submultiple', example: '1 qg = 10⁻³⁰ g = 10⁻³³ kg' }
];

export const UNIT_CONVERSIONS: UnitConversionItem[] = [
  {
    from: 'Speed: km h⁻¹',
    to: 'm s⁻¹',
    relation: '1 km h⁻¹ = (1000 m) / (3600 s) = 5/18 m s⁻¹ ≈ 0.2778 m s⁻¹',
    latex: '1\\text{ km h}^{-1} = \\frac{1000\\text{ m}}{3600\\text{ s}} = \\frac{5}{18}\\text{ m s}^{-1}',
    isExact: true,
    category: 'speed',
    derivationOrNote: 'Exact rational factor 5/18. Inverse: 1 m s⁻¹ = 18/5 km h⁻¹ = 3.6 km h⁻¹.'
  },
  {
    from: 'Force: newton (N)',
    to: 'dyne (dyn, CGS)',
    relation: '1 N = 1 kg m s⁻² = (10³ g)(10² cm) s⁻² = 10⁵ dyn',
    latex: '1\\text{ N} = 1\\text{ kg}\\cdot\\text{m}\\cdot\\text{s}^{-2} = (10^3\\text{ g})(10^2\\text{ cm})\\text{s}^{-2} = 10^5\\text{ dyn}',
    isExact: true,
    category: 'force',
    derivationOrNote: 'Exact dimensional conversion: [F] = M L T⁻² → 10³ × 10² = 10⁵.'
  },
  {
    from: 'Energy: joule (J)',
    to: 'erg (CGS)',
    relation: '1 J = 1 kg m² s⁻² = (10³ g)(10² cm)² s⁻² = 10⁷ erg',
    latex: '1\\text{ J} = 1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2} = (10^3\\text{ g})(10^4\\text{ cm}^2)\\text{s}^{-2} = 10^7\\text{ erg}',
    isExact: true,
    category: 'energy',
    derivationOrNote: 'Exact dimensional conversion: [E] = M L² T⁻² → 10³ × (10²)² = 10⁷.'
  },
  {
    from: 'Density: g cm⁻³ (CGS)',
    to: 'kg m⁻³ (SI)',
    relation: '1 g cm⁻³ = (10⁻³ kg) / (10⁻² m)³ = 10⁻³ / 10⁻⁶ = 10³ kg m⁻³',
    latex: '1\\text{ g cm}^{-3} = \\frac{10^{-3}\\text{ kg}}{(10^{-2}\\text{ m})^3} = 10^3\\text{ kg m}^{-3} = 1000\\text{ kg m}^{-3}',
    isExact: true,
    category: 'mass_density',
    derivationOrNote: 'Water density at 4 °C is 1 g cm⁻³ = 1000 kg m⁻³.'
  },
  {
    from: 'Energy: electronvolt (eV)',
    to: 'joule (J)',
    relation: '1 eV = e × 1 V = 1.602 176 634 × 10⁻¹⁹ J',
    latex: '1\\text{ eV} = e \\times 1\\text{ V} = 1.602176634 \\times 10^{-19}\\text{ J}',
    isExact: true,
    category: 'energy',
    derivationOrNote: 'Exact by definition of the elementary charge e in SI 2019.'
  },
  {
    from: 'Length: ångström (Å)',
    to: 'metre (m)',
    relation: '1 Å = 10⁻¹⁰ m = 0.1 nm = 100 pm',
    latex: '1\\text{ \\AA} = 10^{-10}\\text{ m} = 0.1\\text{ nm} = 100\\text{ pm}',
    isExact: true,
    category: 'length',
    derivationOrNote: 'Atomic bond and X-ray wavelength scale. Non-SI unit accepted for use in atomic physics.'
  },
  {
    from: 'Pressure: atmospheric (atm)',
    to: 'pascal (Pa)',
    relation: '1 atm = 101 325 Pa = 1.013 25 bar = 760 torr = 760 mm Hg',
    latex: '1\\text{ atm} = 101325\\text{ Pa} = 1.01325\\text{ bar} = 760\\text{ Torr}',
    isExact: true,
    category: 'pressure',
    derivationOrNote: 'Standard atmospheric pressure defined exactly as 101 325 Pa.'
  },
  {
    from: 'Temperature: Celsius (°C)',
    to: 'kelvin (K)',
    relation: 'T/K = t/°C + 273.15  (Affine conversion with zero-point offset)',
    latex: '\\frac{T}{\\text{K}} = \\frac{t}{^\\circ\\text{C}} + 273.15 \\quad (\\Delta T = \\Delta t)',
    isExact: true,
    category: 'temperature',
    derivationOrNote: 'CRITICAL: Temperature differences are identical (1 °C = 1 K change), but absolute temperature requires adding 273.15.'
  }
];

export const SI_WRITING_RULES: SiWritingRule[] = [
  {
    id: 'rule-case',
    ruleTitle: 'Case Sensitivity of Unit Symbols',
    requirement: 'Unit symbols are written in lower case, EXCEPT when named after a scientist (first letter capitalized). The symbol for litre (L or l) is an exception to avoid confusion with digit 1.',
    correct: '5 N (newton), 10 J (joule), 20 Pa (pascal), 50 s (second), 2 kg (kilogram)',
    incorrect: '5 n, 10 j, 20 pa, 50 S (S is siemens!), 2 Kg',
    explanation: 'Capital S denotes siemens (conductance), while lowercase s denotes second (time). Capital K is kelvin, lowercase k is kilo prefix.'
  },
  {
    id: 'rule-plural',
    ruleTitle: 'No Plural Forms for Symbols',
    requirement: 'Unit symbols never take an "s" in the plural, which could be misread as the symbol for seconds.',
    correct: '15 kg, 20 m, 5 s, 100 N',
    incorrect: '15 kgs, 20 ms (ms = millisecond!), 5 sec, 100 Ns (Ns = newton-second)',
    explanation: '"kgs" has no meaning in SI; "ms" means milliseconds, not metres.'
  },
  {
    id: 'rule-space',
    ruleTitle: 'Space Between Number and Unit Symbol',
    requirement: 'A space must always be left between the numerical value and the unit symbol. The only exceptions are symbols for plane angle degrees (°), minutes (\'), and seconds (\'\').',
    correct: '25 m, 100 °C, 5.0 kg, 30° 15\' 45"',
    incorrect: '25m, 100°C (requires space before °C), 5.0kg, 30 °',
    explanation: 'Unit symbols behave algebraically like variables; omitting the space blends the number with the unit symbol.'
  },
  {
    id: 'rule-punctuation',
    ruleTitle: 'No Trailing Punctuation / Full Stops',
    requirement: 'Unit symbols do not take full stops or periods, except at the end of a sentence.',
    correct: 'The mass was 5 kg in the experiment.',
    incorrect: 'The mass was 5 kg. in the experiment.',
    explanation: 'A period can be mistaken for a multiplication dot.'
  },
  {
    id: 'rule-prefix-attach',
    ruleTitle: 'Direct Prefix Attachment & No Compound Prefixes',
    requirement: 'Prefix symbols are attached directly to the unit symbol without any space or hyphen. Compound prefix symbols are strictly prohibited.',
    correct: '1 nm (not 1 mµm), 1 pF (not 1 µµF), 1 GW (not 1 kMW)',
    incorrect: '1 n m (space makes it nano-metre or newton-metre), 1 µµF, 1 k-m',
    explanation: 'A space changes the meaning: "m s" is metre-second, while "ms" is millisecond.'
  },
  {
    id: 'rule-solidus',
    ruleTitle: 'Division & Multiple Solidus Ambiguity',
    requirement: 'In writing derived units with division, never use more than one solidus (/) unless parentheses are used to remove all ambiguity.',
    correct: 'm s⁻² or m/s²; J K⁻¹ mol⁻¹ or J/(K·mol)',
    incorrect: 'm/s/s, J/K/mol, W/m/K',
    explanation: 'Expressions like m/s/s are mathematically ambiguous: is it (m/s)/s = m/s² or m/(s/s) = m?'
  },
  {
    id: 'rule-font',
    ruleTitle: 'Upright Font for Units, Italics for Variables',
    requirement: 'Unit symbols are always printed in upright (Roman) type, while physical quantity symbols (variables) are printed in italic type.',
    correct: 'm = 5 kg (variable m is italic, unit kg is upright)',
    incorrect: 'm = 5 kg (both italic, confusing mass variable with metre unit)',
    explanation: 'Helps distinguish between variable m (mass) and unit m (metre), or variable V (potential) and unit V (volt).'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// MODULE 02: SIGNIFICANT FIGURES & ROUNDING RULES
// ─────────────────────────────────────────────────────────────────────────────

export interface SigFigRule {
  id: string;
  name: string;
  statement: string;
  examples: { value: string; count: number; explanation: string }[];
  iatTrap: string;
}

export const SIGFIG_RULES: SigFigRule[] = [
  {
    id: 'rule-nonzero',
    name: 'Rule A: All Nonzero Digits Are Significant',
    statement: 'All digits from 1 through 9 are unconditionally significant, regardless of where they appear.',
    examples: [
      { value: '347', count: 3, explanation: 'All three digits (3, 4, 7) are nonzero.' },
      { value: '82.69', count: 4, explanation: 'Four nonzero digits (8, 2, 6, 9).' },
      { value: '1.2345', count: 5, explanation: 'Five nonzero digits.' }
    ],
    iatTrap: 'Every nonzero digit contributes directly to the reported precision.'
  },
  {
    id: 'rule-leading',
    name: 'Rule B: Leading Zeros Are NEVER Significant',
    statement: 'Zeros preceding the first nonzero digit (to the left) are placeholders locating the decimal point; they never count as significant figures.',
    examples: [
      { value: '0.0045', count: 2, explanation: 'Only digits 4 and 5 are significant; the three leading zeros merely position the decimal.' },
      { value: '0.07', count: 1, explanation: 'Only 7 is significant.' },
      { value: '0.000102', count: 3, explanation: 'Leading four zeros are not significant; digits 1, 0, 2 are significant.' }
    ],
    iatTrap: 'Changing units does not change significant figures: 0.0045 m = 4.5 mm (both have exactly 2 significant figures).'
  },
  {
    id: 'rule-interior',
    name: 'Rule C: Interior / Captive Zeros Are ALWAYS Significant',
    statement: 'Zeros between two nonzero digits are captive and always significant, no matter where the decimal point is placed.',
    examples: [
      { value: '1002', count: 4, explanation: 'Both zeros are captive between 1 and 2.' },
      { value: '40.08', count: 4, explanation: 'Zeros are trapped between 4 and 8.' },
      { value: '3.0006', count: 5, explanation: 'Three zeros captive between 3 and 6.' }
    ],
    iatTrap: 'Captive zeros reflect measured digits that happened to be zero on the measuring scale.'
  },
  {
    id: 'rule-trailing-decimal',
    name: 'Rule D: Trailing Decimal Zeros Are ALWAYS Significant',
    statement: 'Zeros at the end of a number to the right of the decimal point are significant because they indicate the precision of the instrument.',
    examples: [
      { value: '2.500', count: 4, explanation: 'The two trailing zeros after the decimal show measurement precision to 0.001.' },
      { value: '40.0', count: 3, explanation: 'The zero after the decimal indicates precision to tenths.' },
      { value: '0.0500', count: 3, explanation: 'Leading zeros not significant; 5 and the two trailing zeros are significant.' }
    ],
    iatTrap: '2.5 cm (2 sig figs) vs 2.500 cm (4 sig figs): 2.500 cm implies an instrument with higher resolution (e.g. vernier caliper or micrometer).'
  },
  {
    id: 'rule-ambiguous',
    name: 'Rule E: Ambiguous Trailing Zeros in Whole Numbers',
    statement: 'In numbers without a decimal point, trailing zeros are ambiguous. Scientific notation must be used to state the exact number of significant figures.',
    examples: [
      { value: '1200 (without decimal)', count: 2, explanation: 'Ambiguous: could be 2, 3, or 4 sig figs depending on measurement precision.' },
      { value: '1.2 × 10³', count: 2, explanation: 'Unambiguously 2 significant figures.' },
      { value: '1.20 × 10³', count: 3, explanation: 'Unambiguously 3 significant figures.' },
      { value: '1.200 × 10³', count: 4, explanation: 'Unambiguously 4 significant figures.' }
    ],
    iatTrap: 'IISER IAT questions deliberately test this: never assume trailing zeros without a decimal are significant unless written in scientific notation or with an explicit terminal decimal (e.g., "1200.").'
  }
];

export const ROUNDING_RULES_NCERT = {
  rule1: {
    title: 'Discarded digit < 5',
    statement: 'If the digit to be dropped is less than 5, the preceding digit is left unchanged.',
    examples: ['3.42 rounded to 2 sig figs → 3.4', '8.943 rounded to 3 sig figs → 8.94']
  },
  rule2: {
    title: 'Discarded digit > 5',
    statement: 'If the digit to be dropped is greater than 5, the preceding digit is increased by 1.',
    examples: ['3.47 rounded to 2 sig figs → 3.5', '8.946 rounded to 3 sig figs → 8.95']
  },
  rule3: {
    title: 'Discarded digit is 5 followed by ANY non-zero digit',
    statement: 'If 5 is followed by non-zero digits (e.g., 501, 52), the preceding digit is increased by 1, regardless of whether it is even or odd.',
    examples: ['2.34501 rounded to 3 sig figs → 2.35 (since 501 > 500)', '2.3551 rounded to 3 sig figs → 2.36']
  },
  rule4: {
    title: 'Round-Half-to-Even (Exact tie: 5 or 5 followed ONLY by zeros)',
    statement: 'If the digit to be dropped is 5 (or 5 followed only by zeros), the preceding digit is left unchanged if it is even, and increased by 1 if it is odd.',
    examples: [
      '2.345 rounded to 3 sig figs → 2.34 (preceding digit 4 is even, so left unchanged)',
      '2.355 rounded to 3 sig figs → 2.36 (preceding digit 5 is odd, so increased by 1 to make it even)',
      '2.346 rounded to 3 sig figs → 2.35 (not a tie: 6 > 5)',
      '4.750 rounded to 2 sig figs → 4.8 (7 is odd → rounded up to 8)',
      '4.850 rounded to 2 sig figs → 4.8 (8 is even → left unchanged)'
    ]
  }
};

export const ARITHMETIC_PRECISION_RULES = {
  multiplicationDivision: {
    title: 'Multiplication & Division Rule (Count Significant Figures)',
    statement: 'The final reported product or quotient can have no more significant figures than the input value possessing the LEAST number of significant figures.',
    workedDemo: 'Calculate 2.5 × 3.42 = 8.55. Since 2.5 has 2 sig figs and 3.42 has 3 sig figs, the result must be rounded to 2 sig figs: 8.55 → 8.6.',
    guardDigits: 'Always retain 1-2 extra guard digits in intermediate calculations and round once at the very end.'
  },
  additionSubtraction: {
    title: 'Addition & Subtraction Rule (Count Decimal Places / Place Value)',
    statement: 'The final reported sum or difference can have no more decimal places than the input measurement with the FEWEST decimal places (least precise place value).',
    workedDemo: 'Calculate 12.11 + 0.3 = 12.41. Since 0.3 has only 1 decimal place (tenths place) while 12.11 has 2, the result is reported to 1 decimal place: 12.4.',
    keyContrast: 'CRITICAL DIFFERENCE: In 12.11 + 0.3 = 12.4, the answer has 3 sig figs even though 0.3 has only 1 sig fig! Decimal place dictates addition/subtraction, NOT count of sig figs.'
  },
  exactNumbers: {
    title: 'Exact Numbers & Conversion Factors',
    statement: 'Exact counting numbers (e.g. 2 in 2πr, 3 in average of 3 readings) and exact conversion constants have infinite significant figures (∞) and never limit calculation precision.',
    workedDemo: 'Diameter of a sphere with radius r = 3.52 cm: D = 2r = 2 × 3.52 = 7.04 cm (retains all 3 sig figs of r; factor 2 is exact).'
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// MODULE 03: DIMENSIONS OF PHYSICAL QUANTITIES
// ─────────────────────────────────────────────────────────────────────────────

export const DIMENSIONS_DATA: DimensionItem[] = [
  // Mechanics
  {
    id: 'dim-length',
    quantity: 'Length, displacement, distance, wavelength, radius',
    symbol: 'l, s, d, λ, r',
    governingRelation: 'Fundamental base dimension',
    siUnit: 'm',
    dimension: '[L]',
    dimensionPlain: 'L',
    category: 'Mechanics',
    aliases: ['displacement', 'distance', 'wavelength', 'radius', 'height', 'amplitude']
  },
  {
    id: 'dim-area',
    quantity: 'Area',
    symbol: 'A',
    governingRelation: 'A = l × b',
    siUnit: 'm²',
    dimension: '[L^2]',
    dimensionPlain: 'L2',
    category: 'Mechanics',
    aliases: ['area', 'surface area']
  },
  {
    id: 'dim-volume',
    quantity: 'Volume',
    symbol: 'V',
    governingRelation: 'V = l × b × h',
    siUnit: 'm³',
    dimension: '[L^3]',
    dimensionPlain: 'L3',
    category: 'Mechanics',
    aliases: ['volume', 'capacity']
  },
  {
    id: 'dim-velocity',
    quantity: 'Speed, velocity, speed of light, rms speed',
    symbol: 'v, u, c, v_rms',
    governingRelation: 'v = ds / dt',
    siUnit: 'm s⁻¹',
    dimension: '[L T^{-1}]',
    dimensionPlain: 'LT-1',
    category: 'Mechanics',
    aliases: ['velocity', 'speed', 'rms speed', 'terminal velocity', 'escape velocity']
  },
  {
    id: 'dim-accel',
    quantity: 'Acceleration, acceleration due to gravity',
    symbol: 'a, g',
    governingRelation: 'a = dv / dt',
    siUnit: 'm s⁻²',
    dimension: '[L T^{-2}]',
    dimensionPlain: 'LT-2',
    category: 'Mechanics',
    aliases: ['acceleration', 'gravity', 'centripetal acceleration']
  },
  {
    id: 'dim-frequency',
    quantity: 'Frequency, angular velocity, angular frequency, decay constant',
    symbol: 'f, ν, ω, λ_decay',
    governingRelation: 'f = 1 / T, \\quad \\omega = d\\theta / dt',
    siUnit: 's⁻¹ (Hz, rad s⁻¹)',
    dimension: '[T^{-1}]',
    dimensionPlain: 'T-1',
    category: 'Mechanics',
    aliases: ['frequency', 'angular velocity', 'angular frequency', 'decay constant', 'activity'],
    note: 'Angle θ is dimensionless, so angular velocity dθ/dt has dimension [T⁻¹].'
  },
  {
    id: 'dim-angular-accel',
    quantity: 'Angular acceleration',
    symbol: 'α',
    governingRelation: 'α = dω / dt',
    siUnit: 'rad s⁻²',
    dimension: '[T^{-2}]',
    dimensionPlain: 'T-2',
    category: 'Mechanics',
    aliases: ['angular acceleration', 'alpha']
  },
  {
    id: 'dim-density',
    quantity: 'Mass density',
    symbol: 'ρ',
    governingRelation: 'ρ = m / V',
    siUnit: 'kg m⁻³',
    dimension: '[M L^{-3}]',
    dimensionPlain: 'ML-3',
    category: 'Mechanics',
    aliases: ['density', 'mass density', 'rho']
  },
  {
    id: 'dim-momentum',
    quantity: 'Linear momentum',
    symbol: 'p',
    governingRelation: 'p = m v',
    siUnit: 'kg m s⁻¹',
    dimension: '[M L T^{-1}]',
    dimensionPlain: 'MLT-1',
    category: 'Mechanics',
    aliases: ['momentum', 'linear momentum'],
    note: 'Shares dimensions with impulse.'
  },
  {
    id: 'dim-impulse',
    quantity: 'Impulse',
    symbol: 'J, I_imp',
    governingRelation: 'J = \\int F \\, dt = \\Delta p',
    siUnit: 'N s = kg m s⁻¹',
    dimension: '[M L T^{-1}]',
    dimensionPlain: 'MLT-1',
    category: 'Mechanics',
    aliases: ['impulse'],
    note: 'Equal to change in linear momentum: [J] = [p].'
  },
  {
    id: 'dim-force',
    quantity: 'Force, weight, thrust, tension',
    symbol: 'F, W, T_ten',
    governingRelation: 'F = m a',
    siUnit: 'N = kg m s⁻²',
    dimension: '[M L T^{-2}]',
    dimensionPlain: 'MLT-2',
    category: 'Mechanics',
    aliases: ['force', 'weight', 'thrust', 'tension', 'normal reaction']
  },
  {
    id: 'dim-work-energy',
    quantity: 'Work, kinetic energy, potential energy, heat',
    symbol: 'W, K, U, Q',
    governingRelation: 'W = \\int F \\cdot ds',
    siUnit: 'J = kg m² s⁻²',
    dimension: '[M L^2 T^{-2}]',
    dimensionPlain: 'ML2T-2',
    category: 'Mechanics',
    aliases: ['work', 'energy', 'kinetic energy', 'potential energy', 'heat energy'],
    note: 'Scalar product F·s. Shares dimensions with torque.'
  },
  {
    id: 'dim-power',
    quantity: 'Power, radiant flux',
    symbol: 'P',
    governingRelation: 'P = dW / dt = F \\cdot v',
    siUnit: 'W = kg m² s⁻³',
    dimension: '[M L^2 T^{-3}]',
    dimensionPlain: 'ML2T-3',
    category: 'Mechanics',
    aliases: ['power', 'watt', 'radiant flux']
  },
  {
    id: 'dim-pressure',
    quantity: 'Pressure, mechanical stress, energy density',
    symbol: 'P, σ, u_E',
    governingRelation: 'P = F / A, \\quad u_E = E / V',
    siUnit: 'Pa = N m⁻²',
    dimension: '[M L^{-1} T^{-2}]',
    dimensionPlain: 'ML-1T-2',
    category: 'Mechanics',
    aliases: ['pressure', 'stress', 'energy density', 'pascal'],
    note: 'Energy density = [ML²T⁻²] / [L³] = [ML⁻¹T⁻²], identical to pressure.'
  },
  {
    id: 'dim-torque',
    quantity: 'Torque, moment of force, couple',
    symbol: 'τ',
    governingRelation: '\\tau = r \\times F',
    siUnit: 'N m',
    dimension: '[M L^2 T^{-2}]',
    dimensionPlain: 'ML2T-2',
    category: 'Mechanics',
    aliases: ['torque', 'moment of force', 'couple', 'tau'],
    note: 'Vector cross product. Dimensionally identical to work/energy, but physically distinct.'
  },
  {
    id: 'dim-angular-momentum',
    quantity: 'Angular momentum',
    symbol: 'L',
    governingRelation: 'L = r \\times p = I \\omega',
    siUnit: 'kg m² s⁻¹ = J s',
    dimension: '[M L^2 T^{-1}]',
    dimensionPlain: 'ML2T-1',
    category: 'Mechanics',
    aliases: ['angular momentum', 'orbital angular momentum'],
    note: 'Shares identical dimension with Planck constant h (from Bohr: L = nh/2π).'
  },
  {
    id: 'dim-moment-inertia',
    quantity: 'Moment of inertia',
    symbol: 'I',
    governingRelation: 'I = \\sum m r^2 = \\int r^2 \\, dm',
    siUnit: 'kg m²',
    dimension: '[M L^2]',
    dimensionPlain: 'ML2',
    category: 'Mechanics',
    aliases: ['moment of inertia', 'rotational inertia']
  },
  {
    id: 'dim-spring-constant',
    quantity: 'Spring constant, force constant, surface tension',
    symbol: 'k, S, γ',
    governingRelation: 'F = k x, \\quad S = F / l',
    siUnit: 'N m⁻¹ = kg s⁻²',
    dimension: '[M T^{-2}]',
    dimensionPlain: 'MT-2',
    category: 'Mechanics',
    aliases: ['spring constant', 'force constant', 'surface tension', 'surface energy per area'],
    note: 'Spring constant k = F/x and Surface Tension S = F/l both have dimension [MT⁻²].'
  },

  // Elasticity and Fluids
  {
    id: 'dim-strain',
    quantity: 'Strain (longitudinal, shear, volumetric)',
    symbol: 'ε',
    governingRelation: '\\varepsilon = \\Delta L / L = \\Delta V / V',
    siUnit: 'dimensionless (1)',
    dimension: '[M^0 L^0 T^0]',
    dimensionPlain: '1',
    category: 'Elasticity & Fluids',
    aliases: ['strain', 'shear strain', 'volumetric strain'],
    note: 'Ratio of two identical geometric dimensions; strictly dimensionless.'
  },
  {
    id: 'dim-modulus',
    quantity: 'Young’s modulus, bulk modulus, shear modulus (modulus of elasticity)',
    symbol: 'Y, B, η_shear, G',
    governingRelation: 'Y = \\text{Stress} / \\text{Strain}',
    siUnit: 'Pa = N m⁻²',
    dimension: '[M L^{-1} T^{-2}]',
    dimensionPlain: 'ML-1T-2',
    category: 'Elasticity & Fluids',
    aliases: ['youngs modulus', 'bulk modulus', 'shear modulus', 'elastic modulus'],
    note: 'Since strain is dimensionless, modulus of elasticity shares dimensions with stress and pressure.'
  },
  {
    id: 'dim-compressibility',
    quantity: 'Compressibility',
    symbol: 'k_comp, β',
    governingRelation: 'k = 1 / B',
    siUnit: 'Pa⁻¹ = m² N⁻¹',
    dimension: '[M^{-1} L T^2]',
    dimensionPlain: 'M-1LT2',
    category: 'Elasticity & Fluids',
    aliases: ['compressibility', 'reciprocal bulk modulus']
  },
  {
    id: 'dim-surface-tension',
    quantity: 'Surface tension, surface energy per unit area',
    symbol: 'S, T_surf',
    governingRelation: 'S = F / l = W / \\Delta A',
    siUnit: 'N m⁻¹ = J m⁻²',
    dimension: '[M T^{-2}]',
    dimensionPlain: 'MT-2',
    category: 'Elasticity & Fluids',
    aliases: ['surface tension', 'surface energy']
  },
  {
    id: 'dim-dynamic-viscosity',
    quantity: 'Coefficient of dynamic viscosity',
    symbol: 'η',
    governingRelation: 'F = \\eta A \\frac{dv}{dx} \\implies [\\eta] = \\frac{[F]}{[A][dv/dx]}',
    siUnit: 'Pa s = kg m⁻¹ s⁻¹',
    dimension: '[M L^{-1} T^{-1}]',
    dimensionPlain: 'ML-1T-1',
    category: 'Elasticity & Fluids',
    aliases: ['viscosity', 'dynamic viscosity', 'eta', 'poise']
  },
  {
    id: 'dim-kinematic-viscosity',
    quantity: 'Kinematic viscosity',
    symbol: 'ν',
    governingRelation: '\\nu = \\eta / \\rho',
    siUnit: 'm² s⁻¹',
    dimension: '[L^2 T^{-1}]',
    dimensionPlain: 'L2T-1',
    category: 'Elasticity & Fluids',
    aliases: ['kinematic viscosity', 'stokes']
  },

  // Thermal Quantities
  {
    id: 'dim-heat-capacity',
    quantity: 'Heat capacity, thermal capacity, entropy',
    symbol: 'C, S_entropy',
    governingRelation: 'C = \\Delta Q / \\Delta T, \\quad dS = dQ / T',
    siUnit: 'J K⁻¹',
    dimension: '[M L^2 T^{-2} \\Theta^{-1}]',
    dimensionPlain: 'ML2T-2Theta-1',
    category: 'Thermal',
    aliases: ['heat capacity', 'thermal capacity', 'entropy']
  },
  {
    id: 'dim-specific-heat',
    quantity: 'Specific heat capacity (per unit mass)',
    symbol: 'c, s',
    governingRelation: 'c = \\Delta Q / (m \\Delta T)',
    siUnit: 'J kg⁻¹ K⁻¹',
    dimension: '[L^2 T^{-2} \\Theta^{-1}]',
    dimensionPlain: 'L2T-2Theta-1',
    category: 'Thermal',
    aliases: ['specific heat', 'specific heat capacity'],
    note: 'Dividing heat capacity by mass removes [M]: [L²T⁻²Θ⁻¹].'
  },
  {
    id: 'dim-molar-heat',
    quantity: 'Molar heat capacity (C_p, C_v)',
    symbol: 'C_m, C_p, C_v',
    governingRelation: 'C_m = \\Delta Q / (n \\Delta T)',
    siUnit: 'J mol⁻¹ K⁻¹',
    dimension: '[M L^2 T^{-2} \\Theta^{-1} N^{-1}]',
    dimensionPlain: 'ML2T-2Theta-1N-1',
    category: 'Thermal',
    aliases: ['molar heat capacity', 'Cp', 'Cv']
  },
  {
    id: 'dim-latent-heat',
    quantity: 'Specific latent heat (fusion, vaporization)',
    symbol: 'L_lat',
    governingRelation: 'L = Q / m',
    siUnit: 'J kg⁻¹ = m² s⁻²',
    dimension: '[L^2 T^{-2}]',
    dimensionPlain: 'L2T-2',
    category: 'Thermal',
    aliases: ['latent heat', 'specific latent heat'],
    note: 'Independent of temperature dimension Θ: [L²T⁻²].'
  },
  {
    id: 'dim-thermal-conductivity',
    quantity: 'Thermal conductivity',
    symbol: 'K, k_th',
    governingRelation: '\\frac{dQ}{dt} = -K A \\frac{dT}{dx}',
    siUnit: 'W m⁻¹ K⁻¹',
    dimension: '[M L T^{-3} \\Theta^{-1}]',
    dimensionPlain: 'MLT-3Theta-1',
    category: 'Thermal',
    aliases: ['thermal conductivity', 'conductivity thermal']
  },
  {
    id: 'dim-expansion-coeff',
    quantity: 'Coefficient of thermal expansion (linear, areal, volumetric)',
    symbol: 'α, β, γ_exp',
    governingRelation: '\\alpha = \\frac{\\Delta L}{L_0 \\Delta T}',
    siUnit: 'K⁻¹',
    dimension: '[\\Theta^{-1}]',
    dimensionPlain: 'Theta-1',
    category: 'Thermal',
    aliases: ['thermal expansion', 'coefficient of expansion', 'alpha', 'beta', 'gamma']
  },
  {
    id: 'dim-stefan-boltzmann',
    quantity: 'Stefan–Boltzmann constant',
    symbol: 'σ',
    governingRelation: 'E / (A \\, t) = \\sigma T^4 \\implies [\\sigma] = \\frac{[M L^2 T^{-3}]}{[L^2][\\Theta^4]}',
    siUnit: 'W m⁻² K⁻⁴ = kg s⁻³ K⁻⁴',
    dimension: '[M T^{-3} \\Theta^{-4}]',
    dimensionPlain: 'MT-3Theta-4',
    category: 'Thermal',
    aliases: ['stefan-boltzmann constant', 'stefan constant', 'sigma constant']
  },
  {
    id: 'dim-wien-constant',
    quantity: 'Wien’s displacement constant',
    symbol: 'b',
    governingRelation: '\\lambda_{\\max} T = b',
    siUnit: 'm K',
    dimension: '[L \\Theta]',
    dimensionPlain: 'LTheta',
    category: 'Thermal',
    aliases: ['wien constant', 'wiens constant']
  },

  // Electromagnetism
  {
    id: 'dim-charge',
    quantity: 'Electric charge',
    symbol: 'q, Q',
    governingRelation: 'q = I \\, t',
    siUnit: 'C = A s',
    dimension: '[I T]',
    dimensionPlain: 'IT',
    category: 'Electromagnetism',
    aliases: ['charge', 'electric charge', 'coulomb']
  },
  {
    id: 'dim-potential',
    quantity: 'Electric potential, potential difference, EMF',
    symbol: 'V, E_emf',
    governingRelation: 'V = W / q = \\frac{[M L^2 T^{-2}]}{[I T]}',
    siUnit: 'V = kg m² s⁻³ A⁻¹',
    dimension: '[M L^2 T^{-3} I^{-1}]',
    dimensionPlain: 'ML2T-3I-1',
    category: 'Electromagnetism',
    aliases: ['potential', 'voltage', 'emf', 'electric potential']
  },
  {
    id: 'dim-electric-field',
    quantity: 'Electric field intensity',
    symbol: 'E',
    governingRelation: 'E = F / q = -dV / dr',
    siUnit: 'V m⁻¹ = N C⁻¹',
    dimension: '[M L T^{-3} I^{-1}]',
    dimensionPlain: 'MLT-3I-1',
    category: 'Electromagnetism',
    aliases: ['electric field', 'field intensity']
  },
  {
    id: 'dim-resistance',
    quantity: 'Electrical resistance, impedance, reactance',
    symbol: 'R, Z, X',
    governingRelation: 'R = V / I = \\frac{[M L^2 T^{-3} I^{-1}]}{[I]}',
    siUnit: 'Ω = kg m² s⁻³ A⁻²',
    dimension: '[M L^2 T^{-3} I^{-2}]',
    dimensionPlain: 'ML2T-3I-2',
    category: 'Electromagnetism',
    aliases: ['resistance', 'impedance', 'reactance', 'ohm']
  },
  {
    id: 'dim-resistivity',
    quantity: 'Electrical resistivity',
    symbol: 'ρ_res',
    governingRelation: '\\rho = R A / l',
    siUnit: 'Ω m',
    dimension: '[M L^3 T^{-3} I^{-2}]',
    dimensionPlain: 'ML3T-3I-2',
    category: 'Electromagnetism',
    aliases: ['resistivity', 'specific resistance']
  },
  {
    id: 'dim-conductance',
    quantity: 'Electrical conductance',
    symbol: 'G',
    governingRelation: 'G = 1 / R',
    siUnit: 'S = Ω⁻¹',
    dimension: '[M^{-1} L^{-2} T^3 I^2]',
    dimensionPlain: 'M-1L-2T3I2',
    category: 'Electromagnetism',
    aliases: ['conductance', 'siemens']
  },
  {
    id: 'dim-conductivity',
    quantity: 'Electrical conductivity',
    symbol: 'σ_cond',
    governingRelation: '\\sigma = 1 / \\rho',
    siUnit: 'S m⁻¹ = Ω⁻¹ m⁻¹',
    dimension: '[M^{-1} L^{-3} T^3 I^2]',
    dimensionPlain: 'M-1L-3T3I2',
    category: 'Electromagnetism',
    aliases: ['conductivity', 'specific conductance']
  },
  {
    id: 'dim-capacitance',
    quantity: 'Capacitance',
    symbol: 'C',
    governingRelation: 'C = q / V = \\frac{[I T]}{[M L^2 T^{-3} I^{-1}]}',
    siUnit: 'F = kg⁻¹ m⁻² s⁴ A²',
    dimension: '[M^{-1} L^{-2} T^4 I^2]',
    dimensionPlain: 'M-1L-2T4I2',
    category: 'Electromagnetism',
    aliases: ['capacitance', 'farad']
  },
  {
    id: 'dim-permittivity',
    quantity: 'Permittivity of free space (vacuum permittivity)',
    symbol: 'ε₀',
    governingRelation: 'F = \\frac{1}{4\\pi \\varepsilon_0}\\frac{q_1 q_2}{r^2} \\implies [\\varepsilon_0] = \\frac{[q^2]}{[F][r^2]}',
    siUnit: 'F m⁻¹ = C² N⁻¹ m⁻²',
    dimension: '[M^{-1} L^{-3} T^4 I^2]',
    dimensionPlain: 'M-1L-3T4I2',
    category: 'Electromagnetism',
    aliases: ['permittivity', 'epsilon0', 'dielectric permittivity']
  },
  {
    id: 'dim-magnetic-flux-density',
    quantity: 'Magnetic field, magnetic flux density, magnetic induction',
    symbol: 'B',
    governingRelation: 'F = q v B \\implies [B] = \\frac{[F]}{[q][v]} = \\frac{[M L T^{-2}]}{[I T][L T^{-1}]}',
    siUnit: 'T = N A⁻¹ m⁻¹ = kg s⁻² A⁻¹',
    dimension: '[M T^{-2} I^{-1}]',
    dimensionPlain: 'MT-2I-1',
    category: 'Electromagnetism',
    aliases: ['magnetic field', 'magnetic flux density', 'tesla', 'induction']
  },
  {
    id: 'dim-magnetic-flux',
    quantity: 'Magnetic flux',
    symbol: 'Φ_B',
    governingRelation: '\\Phi_B = B \\cdot A = [M T^{-2} I^{-1}][L^2]',
    siUnit: 'Wb = T m² = kg m² s⁻² A⁻¹',
    dimension: '[M L^2 T^{-2} I^{-1}]',
    dimensionPlain: 'ML2T-2I-1',
    category: 'Electromagnetism',
    aliases: ['magnetic flux', 'weber', 'phi']
  },
  {
    id: 'dim-inductance',
    quantity: 'Self-inductance, mutual inductance',
    symbol: 'L, M_ind',
    governingRelation: '\\mathcal{E} = -L \\frac{dI}{dt} \\implies [L] = \\frac{[V][T]}{[I]}',
    siUnit: 'H = Wb A⁻¹ = kg m² s⁻² A⁻²',
    dimension: '[M L^2 T^{-2} I^{-2}]',
    dimensionPlain: 'ML2T-2I-2',
    category: 'Electromagnetism',
    aliases: ['inductance', 'self-inductance', 'mutual inductance', 'henry']
  },
  {
    id: 'dim-permeability',
    quantity: 'Permeability of free space (vacuum permeability)',
    symbol: 'μ₀',
    governingRelation: 'B = \\frac{\\mu_0 I}{2\\pi r} \\implies [\\mu_0] = \\frac{[B][L]}{[I]}',
    siUnit: 'T m A⁻¹ = H m⁻¹ = N A⁻²',
    dimension: '[M L T^{-2} I^{-2}]',
    dimensionPlain: 'MLT-2I-2',
    category: 'Electromagnetism',
    aliases: ['permeability', 'mu0', 'magnetic permeability']
  },
  {
    id: 'dim-electric-dipole',
    quantity: 'Electric dipole moment',
    symbol: 'p_elec',
    governingRelation: 'p = q \\cdot 2a',
    siUnit: 'C m',
    dimension: '[L T I]',
    dimensionPlain: 'LTI',
    category: 'Electromagnetism',
    aliases: ['electric dipole', 'dipole moment']
  },
  {
    id: 'dim-magnetic-dipole',
    quantity: 'Magnetic dipole moment',
    symbol: 'M_mag',
    governingRelation: 'M = I \\cdot A',
    siUnit: 'A m² = J T⁻¹',
    dimension: '[L^2 I]',
    dimensionPlain: 'L2I',
    category: 'Electromagnetism',
    aliases: ['magnetic dipole', 'magnetic moment']
  },

  // Universal Constants
  {
    id: 'dim-gravitational-constant',
    quantity: 'Universal gravitational constant',
    symbol: 'G',
    governingRelation: 'F = G \\frac{m_1 m_2}{r^2} \\implies [G] = \\frac{[F][r^2]}{[m^2]}',
    siUnit: 'N m² kg⁻² = m³ kg⁻¹ s⁻²',
    dimension: '[M^{-1} L^3 T^{-2}]',
    dimensionPlain: 'M-1L3T-2',
    category: 'Universal Constants',
    aliases: ['gravitational constant', 'G constant', 'newton constant'],
    note: 'Measured experimentally: G ≈ 6.674 30 × 10⁻¹¹ N m² kg⁻².'
  },
  {
    id: 'dim-planck-constant',
    quantity: 'Planck’s constant, reduced Planck constant',
    symbol: 'h, ℏ',
    governingRelation: 'E = h \\nu \\implies [h] = \\frac{[E]}{[\\nu]}',
    siUnit: 'J s = kg m² s⁻¹',
    dimension: '[M L^2 T^{-1}]',
    dimensionPlain: 'ML2T-1',
    category: 'Universal Constants',
    aliases: ['planck constant', 'h constant', 'hbar'],
    note: 'Exact in SI 2019: h = 6.626 070 15 × 10⁻³⁴ J s. Dimensionally identical to angular momentum.'
  },
  {
    id: 'dim-boltzmann-constant',
    quantity: 'Boltzmann constant',
    symbol: 'k_B',
    governingRelation: 'E = \\frac{3}{2} k_B T \\implies [k_B] = \\frac{[E]}{[\\Theta]}',
    siUnit: 'J K⁻¹',
    dimension: '[M L^2 T^{-2} \\Theta^{-1}]',
    dimensionPlain: 'ML2T-2Theta-1',
    category: 'Universal Constants',
    aliases: ['boltzmann constant', 'kB', 'boltzmann'],
    note: 'Exact in SI 2019: k_B = 1.380 649 × 10⁻²³ J K⁻¹. Energy per degree of freedom per kelvin.'
  },
  {
    id: 'dim-gas-constant',
    quantity: 'Universal molar gas constant',
    symbol: 'R',
    governingRelation: 'P V = n R T \\implies [R] = \\frac{[P][V]}{[n][T]}',
    siUnit: 'J mol⁻¹ K⁻¹',
    dimension: '[M L^2 T^{-2} \\Theta^{-1} N^{-1}]',
    dimensionPlain: 'ML2T-2Theta-1N-1',
    category: 'Universal Constants',
    aliases: ['gas constant', 'universal gas constant', 'R constant'],
    note: 'R = N_A · k_B ≈ 8.314 462... J mol⁻¹ K⁻¹.'
  },

  // Dimensionless Quantities
  {
    id: 'dim-refractive-index',
    quantity: 'Refractive index',
    symbol: 'n',
    governingRelation: 'n = c / v',
    siUnit: 'dimensionless (1)',
    dimension: '[M^0 L^0 T^0]',
    dimensionPlain: '1',
    category: 'Dimensionless',
    aliases: ['refractive index', 'index of refraction']
  },
  {
    id: 'dim-friction-coeff',
    quantity: 'Coefficient of friction (static, kinetic)',
    symbol: 'μ_f',
    governingRelation: 'f = \\mu N \\implies \\mu = f / N',
    siUnit: 'dimensionless (1)',
    dimension: '[M^0 L^0 T^0]',
    dimensionPlain: '1',
    category: 'Dimensionless',
    aliases: ['friction coefficient', 'mu friction']
  },
  {
    id: 'dim-relative-density',
    quantity: 'Relative density (specific gravity)',
    symbol: 'RD',
    governingRelation: '\\text{RD} = \\rho_{\\text{substance}} / \\rho_{\\text{water at } 4^\\circ\\text{C}}',
    siUnit: 'dimensionless (1)',
    dimension: '[M^0 L^0 T^0]',
    dimensionPlain: '1',
    category: 'Dimensionless',
    aliases: ['relative density', 'specific gravity']
  },
  {
    id: 'dim-relative-permittivity',
    quantity: 'Relative permittivity (dielectric constant)',
    symbol: 'ε_r, K_dielec',
    governingRelation: '\\varepsilon_r = \\varepsilon / \\varepsilon_0',
    siUnit: 'dimensionless (1)',
    dimension: '[M^0 L^0 T^0]',
    dimensionPlain: '1',
    category: 'Dimensionless',
    aliases: ['dielectric constant', 'relative permittivity']
  },
  {
    id: 'dim-poisson-ratio',
    quantity: 'Poisson’s ratio',
    symbol: 'ν_p, σ_p',
    governingRelation: '\\sigma = \\frac{\\text{Lateral strain}}{\\text{Longitudinal strain}}',
    siUnit: 'dimensionless (1)',
    dimension: '[M^0 L^0 T^0]',
    dimensionPlain: '1',
    category: 'Dimensionless',
    aliases: ['poissons ratio', 'lateral strain']
  },
  {
    id: 'dim-reynolds-number',
    quantity: 'Reynolds number (fluid turbulence indicator)',
    symbol: 'Re',
    governingRelation: 'Re = \\frac{\\rho v d}{\\eta}',
    siUnit: 'dimensionless (1)',
    dimension: '[M^0 L^0 T^0]',
    dimensionPlain: '1',
    category: 'Dimensionless',
    aliases: ['reynolds number', 'turbulence number']
  }
];

export const DIMENSIONAL_EQUIVALENCES: DimensionalEquivalence[] = [
  {
    dimension: '[M L² T⁻²]',
    latexDimension: '[M L^2 T^{-2}]',
    quantities: ['Work', 'Kinetic Energy', 'Potential Energy', 'Torque', 'Moment of Force', 'Heat Energy'],
    examTrapNote: 'Torque and Work share identical dimensions [ML²T⁻²], but Torque is a vector (r × F) whereas Work is a scalar (F · s). They cannot be added.'
  },
  {
    dimension: '[M L⁻¹ T⁻²]',
    latexDimension: '[M L^{-1} T^{-2}]',
    quantities: ['Pressure', 'Stress', 'Young’s Modulus', 'Bulk Modulus', 'Shear Modulus', 'Energy Density'],
    examTrapNote: 'Energy density = Energy / Volume = [ML²T⁻²] / [L³] = [ML⁻¹T⁻²], exactly matching pressure. Energy density in B-field is B²/(2μ₀) and in E-field is ½ε₀E².'
  },
  {
    dimension: '[M L T⁻¹]',
    latexDimension: '[M L T^{-1}]',
    quantities: ['Linear Momentum (p = mv)', 'Impulse (J = F Δt)'],
    examTrapNote: 'Impulse equals the change in linear momentum: J = Δp. Their dimensions and SI units (N s = kg m s⁻¹) are completely interchangeable.'
  },
  {
    dimension: '[M T⁻²]',
    latexDimension: '[M T^{-2}]',
    quantities: ['Surface Tension (S = F/l)', 'Surface Energy per unit area (W/ΔA)', 'Spring Force Constant (k = F/x)'],
    examTrapNote: 'Surface energy per unit area = [ML²T⁻²] / [L²] = [MT⁻²]. Force constant k = [MLT⁻²] / [L] = [MT⁻²].'
  },
  {
    dimension: '[T⁻¹]',
    latexDimension: '[T^{-1}]',
    quantities: ['Frequency (f = 1/T)', 'Angular Velocity (ω = dθ/dt)', 'Angular Frequency', 'Velocity Gradient (dv/dx)', 'Radioactive Decay Constant (λ)'],
    examTrapNote: 'Very frequent IAT trap: plane angle has units (rad) but is [M⁰L⁰T⁰], making angular velocity dθ/dt dimensionally [T⁻¹].'
  },
  {
    dimension: '[M L² T⁻¹]',
    latexDimension: '[M L^2 T^{-1}]',
    quantities: ['Planck’s Constant (h = E/ν)', 'Angular Momentum (L = r × p)'],
    examTrapNote: 'Directly follows from Bohr’s quantization condition: L = n(h / 2π). Since n and 2π are dimensionless, [L] = [h].'
  },
  {
    dimension: '[T]',
    latexDimension: '[T]',
    quantities: ['RC (Capacitive Time Constant)', 'L/R (Inductive Time Constant)', '√(LC) (LC Resonant Period)', '√(m/k) (Spring-Mass Period)', '√(l/g) (Simple Pendulum Period)'],
    examTrapNote: 'In any electrical or mechanical transient system, combinations RC, L/R, and √(LC) always possess the dimension of Time [T].'
  },
  {
    dimension: '[L⁻² T²]',
    latexDimension: '[L^{-2} T^2]',
    quantities: ['μ₀ ε₀ (Permeability × Permittivity of Free Space)'],
    examTrapNote: 'From Maxwell’s wave speed c = 1 / √(μ₀ε₀), we have μ₀ε₀ = 1/c² = [L⁻² T²]. Hence 1/√(μ₀ε₀) has dimension [LT⁻¹] (speed).'
  },
  {
    dimension: '[M L² T⁻² Θ⁻¹]',
    latexDimension: '[M L^2 T^{-2} \\Theta^{-1}]',
    quantities: ['Boltzmann Constant (k_B)', 'Heat Capacity (C)', 'Entropy (S)'],
    examTrapNote: 'All three represent thermal energy per kelvin: [Energy] / [Temperature] = [ML²T⁻²Θ⁻¹]. Note: Specific heat has [M] eliminated: [L²T⁻²Θ⁻¹].'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// MASTER FORMULA VAULT CARDS (Modules 1 to 5)
// ─────────────────────────────────────────────────────────────────────────────

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // ── Module 01 Entries ──────────────────────────────────────────────────────
  {
    id: 'v1_quantity_unit',
    chapterId: 'phy_units',
    moduleId: 1,
    moduleTitle: '01. International System of Units',
    entryType: 'formula',
    title: 'Fundamental Physical Quantity Representation',
    subtitle: 'The Invariant Magnitude Principle',
    latex: 'Q = n \\cdot u',
    plainTextEquation: 'Q = n * u',
    searchTerms: ['physical quantity', 'numerical value', 'unit', 'magnitude', 'invariance', 'Q=nu'],
    aliases: ['quantity', 'numerical value', 'unit'],
    variables: [
      { symbol: 'Q', meaning: 'Physical quantity (invariant physical magnitude)' },
      { symbol: 'n', meaning: 'Numerical value (measure in chosen unit)' },
      { symbol: 'u', meaning: 'Chosen unit of measurement' }
    ],
    description: 'Any physical quantity Q is the product of a pure number n and a reference standard unit u. The magnitude Q is invariant; if a smaller unit is chosen, the numerical value n increases inversely (n ∝ 1/u).',
    whenToUse: 'Use to establish the foundation of unit conversion and dimensional reasoning.',
    validityConditions: 'Valid for all scalar and vector physical magnitudes.',
    restrictions: 'Applies to ratio-scale measurements; affine systems with zero-point offsets (such as °C to K) require translation terms.',
    examInsight: 'If unit u₁ is k times larger than u₂ (u₁ = k u₂), then the numerical value n₂ = k n₁.',
    relatedFormulaIds: ['v1_unit_conversion']
  },
  {
    id: 'v1_unit_conversion',
    chapterId: 'phy_units',
    moduleId: 1,
    moduleTitle: '01. International System of Units',
    entryType: 'method',
    title: 'Unit System Invariance & Conversion Ratio',
    subtitle: 'Relating Numerical Values in Different Unit Systems',
    latex: 'n_1 u_1 = n_2 u_2 \\implies n_2 = n_1 \\left(\\frac{u_1}{u_2}\\right)',
    plainTextEquation: 'n1 * u1 = n2 * u2 => n2 = n1 * (u1 / u2)',
    searchTerms: ['unit conversion', 'conversion factor', 'n1u1=n2u2', 'ratio of units'],
    variables: [
      { symbol: 'n₁, n₂', meaning: 'Numerical values in system 1 and system 2' },
      { symbol: 'u₁, u₂', meaning: 'Base/derived units in system 1 and system 2' }
    ],
    description: 'Since the physical magnitude is conserved across coordinate/unit changes, the numerical value in the target system equals the original value multiplied by the ratio of standard unit sizes.',
    whenToUse: 'Use when transforming a measurement between SI, CGS, FPS or arbitrary customized units.',
    validityConditions: 'Both unit systems must measure the exact same physical dimension.',
    restrictions: 'Temperature conversions involving offsets require adding/subtracting the baseline datum (e.g. 273.15).',
    examInsight: '1 N = 10⁵ dyn and 1 J = 10⁷ erg directly follow from substituting SI-to-CGS unit ratios (10³ g / 10² cm).',
    relatedFormulaIds: ['v1_quantity_unit', 'v5_unit_conversion_dimensions']
  },
  {
    id: 'v1_scientific_notation',
    chapterId: 'phy_units',
    moduleId: 1,
    moduleTitle: '01. International System of Units',
    entryType: 'rule',
    title: 'Scientific Notation Representation',
    subtitle: 'Standard Exponential Form',
    latex: 'x = a \\times 10^n, \\quad 1 \\leq |a| < 10, \\; n \\in \\mathbb{Z}',
    plainTextEquation: 'x = a * 10^n, 1 <= |a| < 10, n integer',
    searchTerms: ['scientific notation', 'order of magnitude', 'mantissa', 'exponent', 'powers of ten'],
    variables: [
      { symbol: 'a', meaning: 'Mantissa / numerical coefficient (1 ≤ |a| < 10)' },
      { symbol: 'n', meaning: 'Order of magnitude exponent (integer)' }
    ],
    description: 'Every measured number is uniquely represented as a mantissa a having exactly one non-zero digit before the decimal point, multiplied by an integer power of ten. This eliminates all ambiguity regarding significant figures.',
    whenToUse: 'Mandatory when writing measured quantities with trailing zeros or very large/small astronomical and atomic values.',
    validityConditions: 'Non-zero real numbers.',
    examInsight: '0.000560 is written as 5.60 × 10⁻⁴, explicitly demonstrating 3 significant figures without ambiguity.',
    relatedFormulaIds: ['v2_ambiguous_zeros']
  },
  {
    id: 'v1_plane_solid_angles',
    chapterId: 'phy_units',
    moduleId: 1,
    moduleTitle: '01. International System of Units',
    entryType: 'formula',
    title: 'Plane and Solid Angles (Supplementary Units)',
    subtitle: 'Dimensionless Quantities Possessing Named SI Units',
    latex: '\\theta = \\frac{s}{r} \\; [\\text{rad}], \\quad \\Omega = \\frac{A}{r^2} \\; [\\text{sr}]',
    plainTextEquation: 'theta = s / r [rad], Omega = A / r^2 [sr]',
    searchTerms: ['radian', 'steradian', 'plane angle', 'solid angle', 'supplementary units', 'theta', 'omega'],
    aliases: ['rad', 'sr', 'plane angle', 'solid angle'],
    variables: [
      { symbol: 'θ', meaning: 'Plane angle', unit: 'rad' },
      { symbol: 's', meaning: 'Arc length', unit: 'm' },
      { symbol: 'r', meaning: 'Radius', unit: 'm' },
      { symbol: 'Ω', meaning: 'Solid angle', unit: 'sr' },
      { symbol: 'A', meaning: 'Intercepted spherical surface area', unit: 'm²' }
    ],
    siUnit: 'rad, sr',
    dimensionalFormula: 'M⁰ L⁰ T⁰ (dimensionless)',
    description: 'Plane angle is the ratio of arc length to radius (θ = s/r); solid angle is the ratio of spherical area to radius squared (Ω = A/r²). Both are dimensionless ratios ([M⁰L⁰T⁰]) that nonetheless possess distinct SI unit names.',
    whenToUse: 'In circular kinematics, rotational dynamics, stellar parallax, photometry, and Gauss’s law flux.',
    validityConditions: 'Valid for Euclidean geometry on flat and spherical topologies.',
    examInsight: 'Full circle subtends 2π rad; full closed surface subtends 4π sr at any interior point. High-yield IAT question: "Can a dimensionless quantity have units?" Answer: YES (radian and steradian).',
    relatedFormulaIds: ['v3_dimensionless_quantities']
  },

  // ── Module 02 Entries ──────────────────────────────────────────────────────
  {
    id: 'v2_sigfig_counting',
    chapterId: 'phy_units',
    moduleId: 2,
    moduleTitle: '02. Significant Figures',
    entryType: 'rule',
    title: 'Master Rules for Significant Figure Counting',
    subtitle: 'Determining Reliable Measurement Precision',
    latex: '\\text{Sig Figs} = \\{\\text{All reliable digits}\\} + \\{\\text{First uncertain digit}\\}',
    plainTextEquation: 'Sig Figs = Reliable digits + 1 uncertain digit',
    searchTerms: ['significant figures', 'sig figs', 'counting rules', 'zeros', 'precision', 'uncertainty'],
    description: 'Significant figures represent all digits known with certainty from measurement plus the first estimated (uncertain) digit. Governed by 5 rules: (1) All non-zero digits are significant; (2) Leading zeros never count; (3) Captive zeros between non-zeros always count; (4) Trailing decimal zeros always count; (5) Trailing zeros without a decimal are ambiguous.',
    whenToUse: 'Whenever reporting, interpreting, or assessing experimental data and calculation results.',
    validityConditions: 'Applies to measured physical quantities, never to exact definitions or counted integers.',
    examInsight: '0.0050 has 2 sig figs (leading zeros discarded, trailing zero preserved); 500 has ambiguous sig figs (use 5.00 × 10² for 3).',
    relatedFormulaIds: ['v2_rounding_ncert', 'v2_arithmetic_precision']
  },
  {
    id: 'v2_ambiguous_zeros',
    chapterId: 'phy_units',
    moduleId: 2,
    moduleTitle: '02. Significant Figures',
    entryType: 'rule',
    title: 'Resolution of Ambiguous Trailing Zeros',
    subtitle: 'Scientific Notation as the Standard of Precision',
    latex: 'N = 1200 \\; \\longrightarrow \\; \\begin{cases} 1.2 \\times 10^3 & (2\\text{ sig figs}) \\\\ 1.20 \\times 10^3 & (3\\text{ sig figs}) \\\\ 1.200 \\times 10^3 & (4\\text{ sig figs}) \\end{cases}',
    plainTextEquation: '1200 -> 1.2e3 (2), 1.20e3 (3), 1.200e3 (4)',
    searchTerms: ['ambiguous zeros', 'scientific notation precision', 'trailing zeros', 'whole numbers'],
    description: 'In an integer without a decimal point, trailing zeros may merely serve as placeholders locating the magnitude, or they may represent measured zeros. Scientific notation is the only rigorous way to disambiguate.',
    whenToUse: 'To express numbers ending in zeros where measurement resolution must be unmistakably clear.',
    examInsight: 'If an IAT question asks for sig figs in "4700 m" without context, it is technically ambiguous (2, 3, or 4). In scientific reporting, always insist on standard exponential form.',
    relatedFormulaIds: ['v1_scientific_notation', 'v2_sigfig_counting']
  },
  {
    id: 'v2_arithmetic_precision',
    chapterId: 'phy_units',
    moduleId: 2,
    moduleTitle: '02. Significant Figures',
    entryType: 'rule',
    title: 'Significant Figures in Arithmetic Operations',
    subtitle: 'Decimal Places vs Number of Significant Figures',
    latex: '\\begin{aligned} \\text{Multiplication/Division:} &\\quad \\text{Result limited by } \\min(\\text{Sig Figs of inputs}) \\\\ \\text{Addition/Subtraction:} &\\quad \\text{Result limited by } \\min(\\text{Decimal places of inputs}) \\end{aligned}',
    plainTextEquation: 'Mult/Div: min(sig figs); Add/Sub: min(decimal places)',
    searchTerms: ['multiplication rule', 'division rule', 'addition rule', 'subtraction rule', 'arithmetic precision'],
    description: 'Multiplication/division preserves the minimum number of significant figures among inputs. Addition/subtraction preserves the minimum number of decimal places (place-value precision) after aligning decimal points.',
    whenToUse: 'When reporting intermediate or final answers to multi-step physics computations.',
    validityConditions: 'Convert all terms to the same unit before performing addition or subtraction.',
    examInsight: 'Classic IAT trap: 12.11 + 0.3 = 12.41 → reported as 12.4 (1 decimal place, giving 3 sig figs). 2.5 × 3.42 = 8.55 → reported as 8.6 (2 sig figs).',
    relatedFormulaIds: ['v2_rounding_ncert']
  },
  {
    id: 'v2_rounding_ncert',
    chapterId: 'phy_units',
    moduleId: 2,
    moduleTitle: '02. Significant Figures',
    entryType: 'rule',
    title: 'NCERT Round-Half-to-Even Convention',
    subtitle: 'Unbiased Rounding of Exact Decimal Ties',
    latex: '\\text{If discarded digit is } 5: \\quad x_{k} \\longrightarrow \\begin{cases} x_k & \\text{if } x_k \\text{ is even} \\\\ x_k + 1 & \\text{if } x_k \\text{ is odd} \\end{cases}',
    plainTextEquation: 'Drop 5: if preceding digit is even, leave unchanged; if odd, round up.',
    searchTerms: ['rounding', 'round half to even', 'ncert rounding', 'tie breaking', 'dropped digit 5'],
    description: 'When rounding to k figures and the first dropped digit is exactly 5 (followed only by zeros), the preceding retained digit is left unchanged if even, and increased by 1 if odd. If 5 is followed by ANY non-zero digit, always round up.',
    whenToUse: 'Standard rounding across NCERT, CBSE, and IISER IAT Physics examinations.',
    validityConditions: 'Only triggers when the discarded portion is exactly halfway (5000...).',
    examInsight: '2.345 rounded to 3 figures → 2.34 (4 is even). 2.355 rounded to 3 figures → 2.36 (5 is odd → rounds up to 6). 2.346 → 2.35 (6 > 5, not a tie).',
    relatedFormulaIds: ['v2_arithmetic_precision']
  },

  // ── Module 03 Entries ──────────────────────────────────────────────────────
  {
    id: 'v3_general_representation',
    chapterId: 'phy_units',
    moduleId: 3,
    moduleTitle: '03. Dimensions of Physical Quantities',
    entryType: 'formula',
    title: 'General Seven-Base Dimensional Formula',
    subtitle: 'Canonical Dimensional Exponent Vector',
    latex: '[X] = M^a \\, L^b \\, T^c \\, I^d \\, \\Theta^e \\, N^f \\, J^g',
    plainTextEquation: '[X] = M^a * L^b * T^c * I^d * Theta^e * N^f * J^g',
    searchTerms: ['dimensional formula', 'base dimensions', 'MLT', 'powers of dimensions', 'exponent vector'],
    aliases: ['dimensions', 'base dimensions', 'dimensional formula'],
    variables: [
      { symbol: 'M', meaning: 'Mass dimension' },
      { symbol: 'L', meaning: 'Length dimension' },
      { symbol: 'T', meaning: 'Time dimension' },
      { symbol: 'I', meaning: 'Electric current dimension' },
      { symbol: 'Θ', meaning: 'Thermodynamic temperature dimension' },
      { symbol: 'N', meaning: 'Amount of substance dimension' },
      { symbol: 'J', meaning: 'Luminous intensity dimension (NOT joule!)' }
    ],
    description: 'The dimensions of any physical quantity X are the powers (exponents a, b, c, d, e, f, g) to which the seven fundamental base quantities must be raised to represent it.',
    whenToUse: 'To express, classify, or check the dimensional makeup of any derived physical quantity.',
    validityConditions: 'Exponents are rational numbers (integers or fractions).',
    examInsight: 'Notice that symbol J represents the dimension of luminous intensity (candela), NOT the unit joule.',
    relatedFormulaIds: ['v4_homogeneity', 'v5_rayleigh_method']
  },
  {
    id: 'v3_dimensionless_quantities',
    chapterId: 'phy_units',
    moduleId: 3,
    moduleTitle: '03. Dimensions of Physical Quantities',
    entryType: 'rule',
    title: 'Dimensionless Physical Quantities',
    subtitle: 'Quantities with All Dimensional Exponents Equal to Zero',
    latex: '[X] = M^0 L^0 T^0 = 1',
    plainTextEquation: '[X] = M^0 L^0 T^0 = 1',
    searchTerms: ['dimensionless', 'strain', 'refractive index', 'relative density', 'friction coefficient', 'reynolds number'],
    description: 'A quantity whose dimensional formula contains zero for all base exponents is dimensionless. Includes strain (ΔL/L), Poisson’s ratio, refractive index (c/v), relative density, dielectric constant (ε/ε₀), relative permeability (μ/μ₀), coefficient of friction (f/N), and Reynolds number (ρvd/η).',
    whenToUse: 'When evaluating ratios of like quantities or arguments of transcendental functions.',
    examInsight: 'A dimensionless quantity can have a unit (e.g., radian, steradian), but a unitless quantity is ALWAYS dimensionless.',
    relatedFormulaIds: ['v1_plane_solid_angles', 'v4_transcendental_rule']
  },

  // ── Module 04 Entries ──────────────────────────────────────────────────────
  {
    id: 'v4_homogeneity',
    chapterId: 'phy_units',
    moduleId: 4,
    moduleTitle: '04. Dimensional Formulae and Equations',
    entryType: 'rule',
    title: 'Principle of Dimensional Homogeneity (Fourier’s Principle)',
    subtitle: 'Dimensional Consistency of Physical Sums and Differences',
    latex: 'A \\pm B = C \\implies [A] = [B] = [C]',
    plainTextEquation: 'A +/- B = C => [A] = [B] = [C]',
    searchTerms: ['principle of homogeneity', 'dimensional homogeneity', 'dimensional consistency', 'validity test', 'fouriers principle'],
    description: 'Only physical quantities of identical dimensions can be added, subtracted, or equated. If an equation has terms separated by plus, minus, or equality signs, every single term must possess exactly the same dimensional formula.',
    whenToUse: 'Primary test to check equation consistency, detect algebraic errors, or deduce unknown parameter dimensions.',
    validityConditions: 'Applies to every physically meaningful relation.',
    restrictions: 'Dimensional consistency is a NECESSARY condition for physical validity, but NOT a SUFFICIENT condition.',
    examInsight: 'In v = u + at, [v] = [u] = [at] = LT⁻¹. If one term had different dimensions (e.g. at²), the relation is immediately physically impossible.',
    relatedFormulaIds: ['v4_algebraic_rules', 'v4_invalid_demo', 'v4_valid_but_false_demo']
  },
  {
    id: 'v4_algebraic_rules',
    chapterId: 'phy_units',
    moduleId: 4,
    moduleTitle: '04. Dimensional Formulae and Equations',
    entryType: 'rule',
    title: 'Algebraic Operations on Dimensional Formulas',
    subtitle: 'Products, Quotients, Powers, and Function Arguments',
    latex: '[AB] = [A][B], \\quad \\left[\\frac{A}{B}\\right] = \\frac{[A]}{[B]}, \\quad [A^p] = [A]^p',
    plainTextEquation: '[AB] = [A][B], [A/B] = [A]/[B], [A^p] = [A]^p',
    searchTerms: ['algebraic operations', 'dimensional product', 'dimensional quotient', 'powers of dimensions'],
    description: 'Dimensions follow ordinary rules of algebra for multiplication, division, and powers. Addition and subtraction of dimensions are NOT defined: [A] + [A] is NOT 2[A], but simply [A].',
    whenToUse: 'To manipulate dimensions during derivations and conversions.',
    examInsight: 'Dimensions do not contain numerical multipliers: [5 m] + [3 m] = [8 m] has dimension [L], not 8[L].',
    relatedFormulaIds: ['v4_homogeneity', 'v4_transcendental_rule']
  },
  {
    id: 'v4_transcendental_rule',
    chapterId: 'phy_units',
    moduleId: 4,
    moduleTitle: '04. Dimensional Formulae and Equations',
    entryType: 'rule',
    title: 'Transcendental Functions Dimensionality Constraint',
    subtitle: 'Trigonometric, Exponential, and Logarithmic Arguments',
    latex: '\\sin(x), \\; \\cos(x), \\; e^x, \\; \\ln(x) \\implies [x] = M^0 L^0 T^0 = 1',
    plainTextEquation: 'sin(x), cos(x), exp(x), ln(x) => [x] = 1 (dimensionless)',
    searchTerms: ['transcendental functions', 'dimensionless argument', 'sin', 'cos', 'exp', 'log', 'exponential argument'],
    description: 'The argument of any trigonometric, logarithmic, or exponential function must be dimensionless. This follows from Taylor series expansions: e.g. e^x = 1 + x + x²/2! + ..., which would violate homogeneity if x had physical dimensions.',
    whenToUse: 'Extremely high-yield in IAT to find unknown coefficients in wave functions y = A sin(kx - ωt) or decay laws N = N₀ e^(-λt).',
    examInsight: 'In y = A sin(kx - ωt): [kx] = 1 → [k] = L⁻¹; [ωt] = 1 → [ω] = T⁻¹; and [y] = [A] = L.',
    relatedFormulaIds: ['v4_homogeneity', 'v5_unknown_dimensions']
  },
  {
    id: 'v4_invalid_demo',
    chapterId: 'phy_units',
    moduleId: 4,
    moduleTitle: '04. Dimensional Formulae and Equations',
    entryType: 'demonstration',
    title: 'Demonstration of a Dimensionally Inconsistent Equation',
    subtitle: 'Detecting Impossible Physical Relationships',
    latex: 'v = u + a t^2 \\implies [v] = L T^{-1}, \\quad [u] = L T^{-1}, \\quad [a t^2] = (L T^{-2})(T^2) = L',
    plainTextEquation: 'v = u + at^2 => [v]=LT^-1, [u]=LT^-1, [at^2]=L => Inconsistent!',
    searchTerms: ['invalid equation', 'dimensional inconsistency', 'homogeneity violation', 'v=u+at^2'],
    description: 'Term 1 has dimension [L T⁻¹], Term 2 has dimension [L T⁻¹], but Term 3 has dimension [L]. Since [L T⁻¹] ≠ [L], the equation violates the principle of homogeneity and is physically impossible in any universe.',
    whenToUse: 'To demonstrate how dimensional analysis serves as a quick sanity check to eliminate incorrect exam options.',
    examInsight: 'Dimensional filtering enables eliminating 1-2 incorrect options in IAT physics questions in under 10 seconds.',
    relatedFormulaIds: ['v4_homogeneity', 'v4_valid_but_false_demo']
  },
  {
    id: 'v4_valid_but_false_demo',
    chapterId: 'phy_units',
    moduleId: 4,
    moduleTitle: '04. Dimensional Formulae and Equations',
    entryType: 'demonstration',
    title: 'Dimensionally Valid but Physically Incorrect Equation',
    subtitle: 'Necessity vs Sufficiency of Dimensional Consistency',
    latex: 's = u t + a t^2 \\quad \\text{vs} \\quad s = u t + \\frac{1}{2} a t^2',
    plainTextEquation: 's = ut + at^2 has dimension [L] for all terms, but is physically incorrect (missing factor 1/2).',
    searchTerms: ['necessary not sufficient', 'valid but incorrect', 's=ut+at^2', 'kinematics counterexample'],
    description: 'In s = ut + at², every term has dimension of length [L]. Dimensional analysis certifies the equation as dimensionally consistent. However, experimental physics and calculus prove the true constant-acceleration relation is s = ut + ½at². This proves dimensional consistency does not guarantee physical correctness.',
    whenToUse: 'To remember the fundamental epistemological limitation of dimensional testing.',
    examInsight: 'Never assume that an option passing dimensional analysis is automatically correct. It only guarantees it is not dimensionally impossible.',
    relatedFormulaIds: ['v4_homogeneity', 'v5_limitations']
  },

  // ── Module 05 Entries ──────────────────────────────────────────────────────
  {
    id: 'v5_unknown_dimensions',
    chapterId: 'phy_units',
    moduleId: 5,
    moduleTitle: '05. Dimensional Analysis and Its Applications',
    entryType: 'method',
    title: 'Deducing Dimensions of Unknown Physical Constants',
    subtitle: 'Application 1: Hooke’s Law and van der Waals Equation',
    latex: '\\left(P + \\frac{a}{V^2}\\right)(V - b) = R T \\implies [a] = [P][V^2] = M L^5 T^{-2}, \\quad [b] = [V] = L^3',
    plainTextEquation: '(P + a/V^2)(V - b) = RT => [a] = ML^5T^-2, [b] = L^3',
    searchTerms: ['unknown dimensions', 'van der waals constants', 'hookes law', 'spring constant', 'deducing dimensions'],
    variables: [
      { symbol: 'a', meaning: 'van der Waals molecular attraction constant', unit: 'N m⁴ = Pa m⁶' },
      { symbol: 'b', meaning: 'van der Waals molecular co-volume constant', unit: 'm³' },
      { symbol: 'P', meaning: 'Gas pressure', unit: 'Pa' },
      { symbol: 'V', meaning: 'Molar volume', unit: 'm³' }
    ],
    description: 'By applying dimensional homogeneity, any additive term must share dimensions with its companion. Since P is added to a/V², [a/V²] = [P] → [a] = [P][V²] = [ML⁻¹T⁻²][L⁶] = ML⁵T⁻². Similarly, since b is subtracted from V, [b] = [V] = L³.',
    whenToUse: 'A staple of competitive exams (IISER IAT, JEE, NEST) to evaluate unknown parameters in real-gas and mechanical models.',
    examInsight: 'SI unit of a: N m⁴ or Pa m⁶ (or kg m⁵ s⁻²). SI unit of b: m³ (or m³ mol⁻¹ for molar volume).',
    relatedFormulaIds: ['v4_homogeneity', 'v5_rayleigh_method']
  },
  {
    id: 'v5_unit_conversion_dimensions',
    chapterId: 'phy_units',
    moduleId: 5,
    moduleTitle: '05. Dimensional Analysis and Its Applications',
    entryType: 'method',
    title: 'Systematic Unit Conversion via Dimensional Formulae',
    subtitle: 'Application 2: General Base-Unit Scaling Equation',
    latex: 'n_2 = n_1 \\left(\\frac{M_1}{M_2}\\right)^a \\left(\\frac{L_1}{L_2}\\right)^b \\left(\\frac{T_1}{T_2}\\right)^c',
    plainTextEquation: 'n2 = n1 * (M1/M2)^a * (L1/L2)^b * (T1/T2)^c',
    searchTerms: ['unit conversion dimensional', 'n2=n1(M1/M2)^a', 'cgs to si', 'si to cgs', 'dyne to newton', 'erg to joule'],
    variables: [
      { symbol: 'n₁, n₂', meaning: 'Numerical values in initial and target systems' },
      { symbol: 'M₁, M₂', meaning: 'Mass base unit magnitudes (e.g. 1 kg vs 1 g)' },
      { symbol: 'L₁, L₂', meaning: 'Length base unit magnitudes (e.g. 1 m vs 1 cm)' },
      { symbol: 'T₁, T₂', meaning: 'Time base unit magnitudes (e.g. 1 s vs 1 s)' },
      { symbol: 'a, b, c', meaning: 'Dimensional exponents of mass, length, and time' }
    ],
    description: 'Transforms a quantity [X] = Mᵃ Lᵇ Tᶜ from one measurement system to another. Works identically for systems with custom units (e.g. unit of mass = 10 kg, unit of length = 5 m).',
    whenToUse: 'Converting complex derived quantities (viscosity, force, energy, surface tension) between distinct metric or non-metric systems.',
    examInsight: 'For 1 N to dynes: [F] = M¹ L¹ T⁻² → n₂ = 1 × (1000 g/1 g)¹ × (100 cm/1 cm)¹ × (1 s/1 s)⁻² = 10³ × 10² = 10⁵ dyn.',
    relatedFormulaIds: ['v1_unit_conversion', 'v5_unknown_dimensions']
  },
  {
    id: 'v5_rayleigh_method',
    chapterId: 'phy_units',
    moduleId: 5,
    moduleTitle: '05. Dimensional Analysis and Its Applications',
    entryType: 'method',
    title: 'Rayleigh’s Method of Dimensional Analysis',
    subtitle: 'Application 3: Deducing Power-Law Dependencies',
    latex: 'Q = k \\, A^a \\, B^b \\, C^c \\implies [Q] = [A]^a [B]^b [C]^c',
    plainTextEquation: 'Q = k * A^a * B^b * C^c => equate powers of M, L, T',
    searchTerms: ['rayleigh method', 'deriving formulas', 'power law', 'equating powers', 'proportional relationships'],
    variables: [
      { symbol: 'Q', meaning: 'Target dependent physical quantity' },
      { symbol: 'A, B, C', meaning: 'Governing independent physical quantities' },
      { symbol: 'k', meaning: 'Dimensionless proportionality constant' },
      { symbol: 'a, b, c', meaning: 'Unknown rational exponents to be determined' }
    ],
    description: 'Postulates that a phenomenon is governed by a product of powers of relevant physical variables. By equating exponents of base dimensions M, L, T on both sides, a system of linear equations is solved to find powers a, b, c.',
    whenToUse: 'To deduce functional dependencies between physical parameters when governing differential equations are unknown.',
    validityConditions: 'The chosen independent variables must physically govern the phenomenon, and the relation must be a monomial power product.',
    restrictions: 'Can only solve up to 3 independent exponents in mechanics (equal to number of independent base dimensions M, L, T). Cannot determine dimensionless constant k.',
    examInsight: 'Dimensional analysis tells you how the variables scale, but cannot determine whether k is 1, ½, 2π, or 4π/3.',
    relatedFormulaIds: ['v5_pendulum_demo', 'v5_spring_mass_demo', 'v5_limitations']
  },
  {
    id: 'v5_pendulum_demo',
    chapterId: 'phy_units',
    moduleId: 5,
    moduleTitle: '05. Dimensional Analysis and Its Applications',
    entryType: 'demonstration',
    title: 'Simple Pendulum Period Derivation',
    subtitle: 'Rayleigh’s Method Worked Demonstration',
    latex: 'T = k \\, l^a g^b m^c \\implies T^1 = L^a (L T^{-2})^b M^c \\implies a = \\frac{1}{2}, \\; b = -\\frac{1}{2}, \\; c = 0 \\implies T \\propto \\sqrt{\\frac{l}{g}}',
    plainTextEquation: 'T = k * l^a * g^b * m^c => a=1/2, b=-1/2, c=0 => T = 2*pi*sqrt(l/g)',
    searchTerms: ['simple pendulum', 'pendulum derivation', 'period of pendulum', 'rayleigh pendulum demo', 'T proportional to sqrt(l/g)'],
    variables: [
      { symbol: 'T', meaning: 'Time period of oscillation', unit: 's' },
      { symbol: 'l', meaning: 'Length of pendulum', unit: 'm' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm s⁻²' },
      { symbol: 'm', meaning: 'Mass of the bob', unit: 'kg' },
      { symbol: 'k', meaning: 'Dimensionless constant (theoretically 2π for small angles)' }
    ],
    description: 'Equating powers: M: c = 0 (period is independent of bob mass); T: -2b = 1 → b = -1/2; L: a + b = 0 → a = -b = 1/2. Thus T ∝ √(l/g). Theoretical mechanics reveals k = 2π under the small-angle approximation (θ ≪ 1).',
    whenToUse: 'Canonical exam derivation showing the power and boundary of dimensional analysis.',
    examInsight: 'Dimensional analysis proves that the period of an ideal simple pendulum does not depend on the mass of the bob (exponent c = 0).',
    relatedFormulaIds: ['v5_rayleigh_method', 'v5_spring_mass_demo']
  },
  {
    id: 'v5_spring_mass_demo',
    chapterId: 'phy_units',
    moduleId: 5,
    moduleTitle: '05. Dimensional Analysis and Its Applications',
    entryType: 'demonstration',
    title: 'Spring-Mass Oscillator Period Derivation',
    subtitle: 'Rayleigh’s Method Harmonic Oscillator Demonstration',
    latex: 'T = k \\, m^a k_s^b \\implies T^1 = M^a (M T^{-2})^b \\implies a = \\frac{1}{2}, \\; b = -\\frac{1}{2} \\implies T \\propto \\sqrt{\\frac{m}{k_s}}',
    plainTextEquation: 'T = k * m^a * k_s^b => a=1/2, b=-1/2 => T = 2*pi*sqrt(m/k_s)',
    searchTerms: ['spring mass', 'oscillator period', 'harmonic oscillator', 'T=2pi*sqrt(m/k)'],
    variables: [
      { symbol: 'T', meaning: 'Period of oscillation', unit: 's' },
      { symbol: 'm', meaning: 'Oscillating mass', unit: 'kg' },
      { symbol: 'k_s', meaning: 'Spring constant ([M T⁻²])', unit: 'N m⁻¹' },
      { symbol: 'k', meaning: 'Dimensionless constant (2π for ideal SHM)' }
    ],
    description: 'Equating powers of M: a + b = 0; powers of T: -2b = 1 → b = -1/2 → a = 1/2. Yields T = k √(m/k_s). Exact mechanics gives k = 2π.',
    whenToUse: 'Demonstrating how mechanical vibration frequencies and periods scale with inertia and stiffness.',
    examInsight: 'If spring stiffness quadruples, the period halves; if mass quadruples, the period doubles.',
    relatedFormulaIds: ['v5_rayleigh_method', 'v5_pendulum_demo']
  },
  {
    id: 'v5_limitations',
    chapterId: 'phy_units',
    moduleId: 5,
    moduleTitle: '05. Dimensional Analysis and Its Applications',
    entryType: 'rule',
    title: 'The Seven Fundamental Limitations of Dimensional Analysis',
    subtitle: 'Boundary Conditions Where Dimensional Analysis Breaks Down',
    latex: '\\text{Cannot determine: } k \\in \\mathbb{R}, \\quad f(A+B), \\quad \\sin(\\theta), \\; e^x, \\; \\ln(x), \\quad N > 3 \\text{ variables}',
    plainTextEquation: 'Limitations: cannot find dimensionless constants, sum of terms, transcendental forms, or >3 variables in mechanics.',
    searchTerms: ['limitations of dimensional analysis', 'drawbacks', 'restrictions', 'where dimensional analysis fails', 'seven limitations'],
    description: 'Dimensional analysis is a powerful checking tool, but has 7 strict limitations: (1) Cannot determine dimensionless constants (like 2, π, 1/2); (2) Cannot independently identify the governing physical variables; (3) Cannot derive relations containing sums or differences (e.g. s = ut + ½at²); (4) Fails when independent variables exceed available base dimensions (> 3 in mechanics); (5) Cannot derive expressions with trigonometric, exponential, or logarithmic functions; (6) Dimensional consistency is necessary but not sufficient for physical truth; (7) Does not reveal whether domain approximations (e.g. small angles, laminar flow) are violated.',
    whenToUse: 'Must-know conceptual topic frequently tested in IISER IAT assertion-reasoning and multiple-statement questions.',
    examInsight: 'If an equation contains more than 3 variables in mechanics (e.g. period of compound pendulum depending on m, g, l, and moment of inertia I), Rayleigh’s method cannot provide a unique solution without additional physical constraints.',
    relatedFormulaIds: ['v4_valid_but_false_demo', 'v5_rayleigh_method']
  },
  {
    id: 'v6_error_mean_abs',
    chapterId: 'phy_units',
    moduleId: 6,
    moduleTitle: '06. Measurement Errors and Error Propagation',
    entryType: 'formula',
    title: 'Mean Value, Mean Absolute Error & Percentage Error',
    subtitle: 'Statistical Uncertainty of Repeated Trials',
    latex: '\\overline{\\Delta a} = \\frac{1}{n}\\sum_{i=1}^{n}|a_{\\text{mean}} - a_i|, \\qquad \\%\\Delta a = \\frac{\\overline{\\Delta a}}{a_{\\text{mean}}} \\times 100\\%',
    plainTextEquation: 'Mean Absolute Error = average of |a_mean - a_i|; % error = (Delta_a / a_mean) * 100%',
    searchTerms: ['mean absolute error', 'relative error', 'percentage error', 'random error', 'accuracy vs precision'],
    variables: [
      { symbol: 'a_mean', meaning: 'Arithmetic mean of n repeated measurements' },
      { symbol: 'Δa_i', meaning: 'Individual absolute error magnitude' }
    ],
    description: 'Random errors shrink across repeated trials as 1/√N, whereas systematic errors shift measurements consistently in one direction and require instrument calibration.',
    whenToUse: 'Whenever a problem lists multiple repeated experimental trials for a single physical quantity.',
    examInsight: 'Always take positive magnitudes |a_mean − a_i| before averaging; signed differences sum identically to zero.'
  },
  {
    id: 'v6_error_sum_diff',
    chapterId: 'phy_units',
    moduleId: 6,
    moduleTitle: '06. Measurement Errors and Error Propagation',
    entryType: 'formula',
    title: 'Error Propagation in Addition & Subtraction',
    subtitle: 'Maximum Absolute Error Combination',
    latex: 'Z = A \\pm B \\implies \\Delta Z_{\\max} = \\Delta A + \\Delta B',
    plainTextEquation: 'Z = A +/- B => Delta Z = Delta A + Delta B',
    searchTerms: ['addition error', 'subtraction error', 'sum difference uncertainty', 'series resistance error'],
    description: 'Whether quantities add or subtract, worst-case absolute uncertainties ALWAYS add constructively.',
    whenToUse: 'Sum or difference of resistances, lengths, temperatures, or time intervals.',
    examInsight: 'Subtracting two closely matched readings sharply increases relative uncertainty even though absolute error adds!'
  },
  {
    id: 'v6_error_power_law',
    chapterId: 'phy_units',
    moduleId: 6,
    moduleTitle: '06. Measurement Errors and Error Propagation',
    entryType: 'formula',
    title: 'Error Propagation in Products, Quotients & Powers',
    subtitle: 'Master Fractional Uncertainty Law',
    latex: 'X = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta X}{X} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}',
    plainTextEquation: 'X = A^p B^q / C^r => %Delta X = p(%A) + q(%B) + r(%C)',
    searchTerms: ['error propagation', 'power law', 'product quotient error', 'density error', 'pendulum g error'],
    variables: [
      { symbol: 'p, q, r', meaning: 'Absolute exponents (powers multiply relative uncertainties)' },
      { symbol: 'ΔX / X', meaning: 'Maximum relative error in X' }
    ],
    description: 'Fractional and percentage uncertainties add constructively for products and quotients, weighted by positive exponent magnitudes.',
    whenToUse: 'Calculating uncertainty in area, volume, density ρ = M/L³, resistance R = V/I, or g = 4π²L/T².',
    examInsight: 'Align final decimal places of (x̄ ± Δx) consistently — e.g. ρ = (3.07 ± 0.18) g/cm³.'
  },
  {
    id: 'v7_vernier_lc',
    chapterId: 'phy_units',
    moduleId: 7,
    moduleTitle: '07. Measuring Instruments and Experimental Measurements',
    entryType: 'formula',
    title: 'Vernier Calliper Least Count & Total Reading',
    subtitle: 'General & Standard Vernier Scales',
    latex: '\\text{LC} = 1\\,\\text{MSD} - 1\\,\\text{VSD} = \\frac{k}{N}\\,\\text{MSD}, \\qquad R_{\\text{true}} = \\text{MSR} + (\\text{VSC}\\times\\text{LC}) - \\text{ZE}',
    plainTextEquation: 'LC = 1 MSD - 1 VSD; True = MSR + VSC*LC - ZeroError',
    searchTerms: ['vernier calliper', 'least count', 'MSD', 'VSD', 'vernier zero error'],
    variables: [
      { symbol: 'k / N', meaning: 'Fraction when N VSD = (N - k) MSD' },
      { symbol: 'ZE', meaning: 'Signed zero error (+ ahead of MS zero, - behind)' }
    ],
    description: 'Generalizes both standard 10 VSD = 9 MSD callipers and exam custom-ratio callipers such as N VSD = (N − 2) MSD.',
    whenToUse: 'Whenever reading lengths with a Vernier scale or solving for N given LC and MSD.',
    examInsight: 'Never assume LC = 0.01 cm without verifying the MSD and coincidence ratio stated in the question.'
  },
  {
    id: 'v7_screw_gauge',
    chapterId: 'phy_units',
    moduleId: 7,
    moduleTitle: '07. Measuring Instruments and Experimental Measurements',
    entryType: 'formula',
    title: 'Screw Gauge Least Count & Zero Correction',
    subtitle: 'Pitch, MSD, Circular Scale & Negative Zero Error',
    latex: '\\text{LC} = \\frac{\\text{Pitch}}{N_{\\text{CSD}}}, \\qquad \\text{ZE}_{\\text{neg}} = -(N - n)\\times\\text{LC}, \\qquad R_{\\text{true}} = \\text{LSR} + (\\text{CSR}\\times\\text{LC}) - \\text{ZE}',
    plainTextEquation: 'LC = Pitch / N_CSD; Negative ZE = -(N - n)*LC; True = Obs - ZE',
    searchTerms: ['screw gauge', 'micrometer', 'pitch', 'circular scale', 'negative zero error', '95th division'],
    variables: [
      { symbol: 'Pitch', meaning: 'Linear advance in 1 full circular rotation' },
      { symbol: 'N', meaning: 'Total divisions on circular drum (e.g. 50 or 100)' }
    ],
    description: 'Always check the value of 1 main scale division (0.5 mm vs 1.0 mm) before converting PSR divisions to millimetres. Negative zero error subtracts the signed negative offset, adding |ZE|.',
    whenToUse: 'Thickness or wire diameter questions involving pitch, circular divisions, and closed zero-reference alignment.',
    examInsight: 'If circular division 95 of 100 aligns above zero when closed, ZE = −(100 − 95)×LC = −5×LC, NOT −95×LC.'
  }
];

export const SYLLABUS_MODULES = [
  { id: 'all', title: 'All Modules', shortTitle: 'All' },
  { id: 'mod1', moduleId: 1, title: 'Module 01: International System of Units', shortTitle: '01. SI System' },
  { id: 'mod2', moduleId: 2, title: 'Module 02: Significant Figures', shortTitle: '02. Sig Figs' },
  { id: 'mod3', moduleId: 3, title: 'Module 03: Dimensions of Physical Quantities', shortTitle: '03. Dimensions' },
  { id: 'mod4', moduleId: 4, title: 'Module 04: Dimensional Formulae and Equations', shortTitle: '04. Formulae & Eqns' },
  { id: 'mod5', moduleId: 5, title: 'Module 05: Dimensional Analysis and Applications', shortTitle: '05. Applications' },
  { id: 'mod6', moduleId: 6, title: 'Module 06: Measurement Errors and Propagation', shortTitle: '06. Error Analysis' },
  { id: 'mod7', moduleId: 7, title: 'Module 07: Measuring Instruments', shortTitle: '07. Instruments' }
];
