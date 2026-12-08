/**
 * SmartPrep Premium Detailed Read Content
 * Chapter 01: Units and Measurements
 * Topic: The International System of Units (SI)
 *
 * Authored strictly in accordance with BIPM 9th SI Brochure, NIST Special Publication 330/811,
 * and the latest IISER Aptitude Test (IAT) syllabus.
 */

export interface BaseUnitProfile {
  id: string;
  name: string;
  symbol: string;
  quantity: string;
  dimensionSymbol: string;
  meaning: string;
  scientificExplanation: string;
  definingConstant: string;
  constantSymbol: string;
  constantValueLatex: string;
  constantExactValue: string;
  practicalExample: string;
  historicalEvolution: string;
  importantFact: string;
  commonMisconception: {
    myth: string;
    reality: string;
    explanation: string;
  };
}

export interface DerivedUnitItem {
  quantity: string;
  unitName: string;
  symbol: string;
  baseUnitExpression: string;
  baseLatex: string;
  definingRelation: string;
  relationLatex: string;
  physicalSignificance: string;
}

export interface PrefixItem {
  prefix: string;
  symbol: string;
  factor: number | string;
  factorLatex: string;
  meaningWord: string;
  example: string;
  isExtended?: boolean;
}

export interface SolvedExampleDetailed {
  id: string;
  number: number;
  level: 'Level 1: Foundation' | 'Level 2: IISER IAT Standard' | 'Level 3: Conceptual Challenger';
  title: string;
  problem: string;
  given: string[];
  concept: string;
  formulaLatex: string;
  substitutionLatex: string;
  solutionSteps: {
    stepNumber: number;
    stepTitle: string;
    explanation: string;
    mathLatex?: string;
  }[];
  finalAnswer: string;
  finalAnswerLatex?: string;
  examInsight: string;
}

export interface MisconceptionItem {
  id: number;
  incorrectBelief: string;
  correctUnderstanding: string;
  oneLineExplanation: string;
  detailedAnalysis: string;
}

export interface ConceptCheckMCQ {
  id: string;
  questionNumber: number;
  question: string;
  questionLatex?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  distractorNotes: string[];
}

export interface WritingRuleItem {
  ruleNumber: number;
  ruleTitle: string;
  bipmGuideline: string;
  correct: string;
  incorrect: string;
  explanation: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 05: SEVEN SI BASE UNITS (BIPM 2019 OFFICIAL)
// ─────────────────────────────────────────────────────────────────────────────
export const SEVEN_BASE_UNITS: BaseUnitProfile[] = [
  {
    id: 'metre',
    name: 'metre',
    symbol: 'm',
    quantity: 'Length',
    dimensionSymbol: 'L',
    meaning: 'The measure of one-dimensional spatial extent, distance, displacement, or wavelength between two points in space.',
    scientificExplanation: 'The metre is defined by taking the fixed numerical value of the speed of light in vacuum, c, to be 299 792 458 when expressed in the unit m s⁻¹, where the second is defined in terms of the caesium hyperfine transition frequency Δν_Cs.',
    definingConstant: 'Speed of light in vacuum',
    constantSymbol: 'c',
    constantValueLatex: 'c = 299\\,792\\,458\\text{ m}\\cdot\\text{s}^{-1}',
    constantExactValue: '299 792 458 m/s (exact by definition)',
    practicalExample: 'Wavelength of green visible light emitted by a 532 nm laser pointer is 5.32 × 10⁻⁷ m. The average human step length is approximately 0.75 m.',
    historicalEvolution: 'Originally intended in 1791 to be one ten-millionth of the distance from the equator to the North Pole along the Paris meridian. Later materialized as a platinum-iridium bar (1889), then 1 650 763.73 vacuum wavelengths of krypton-86 orange emission (1960), and finally tied to the invariant speed of light in 1983.',
    importantFact: 'Because the speed of light c is fixed as an exact constant, any future advancement in the accuracy of optical atomic clocks automatically makes our measurement of the metre more precise without changing the numerical value of c.',
    commonMisconception: {
      myth: 'The speed of light c was measured experimentally to be exactly 299,792,458 m/s with zero margin of error.',
      reality: 'c is defined, not measured. It has an exact assigned integer value with zero uncertainty.',
      explanation: 'Experimentalists measure time and frequency to extraordinary precision; the length of 1 metre is then calculated as the distance light travels in 1/299,792,458 of a second.'
    }
  },
  {
    id: 'kilogram',
    name: 'kilogram',
    symbol: 'kg',
    quantity: 'Mass',
    dimensionSymbol: 'M',
    meaning: 'The quantitative measure of an object\'s inertia (resistance to acceleration) and gravitational attraction.',
    scientificExplanation: 'The kilogram is defined by taking the fixed numerical value of the Planck constant, h, to be 6.626 070 15 × 10⁻³⁴ when expressed in the unit J s, which is equal to kg m² s⁻¹, where the metre and the second are defined in terms of c and Δν_Cs.',
    definingConstant: 'Planck constant',
    constantSymbol: 'h',
    constantValueLatex: 'h = 6.626\\,070\\,15 \\times 10^{-34}\\text{ J}\\cdot\\text{s}',
    constantExactValue: '6.626 070 15 × 10⁻³⁴ kg m² s⁻¹ (exact)',
    practicalExample: 'One litre (1 dm³) of pure water at its maximum density (3.98 °C) has a mass of almost exactly 1 kg. The rest mass of an electron is 9.109 × 10⁻³¹ kg.',
    historicalEvolution: 'For 130 years (1889–2019), the kilogram was the only SI unit still defined by a physical man-made artifact: the International Prototype of the Kilogram (IPK, nicknamed "Le Grand K"), a cylinder of 90% platinum and 10% iridium kept under three bell jars in Sèvres, France. It was retired on 20 May 2019.',
    importantFact: 'The kilogram is the ONLY SI base unit whose coherent name and symbol historically contain a decimal prefix ("kilo-"). However, decimal prefixes for mass are always applied to the gram (e.g., milligram, microgram), never to the kilogram (no "microkilogram").',
    commonMisconception: {
      myth: 'The kilogram is still defined by a metal cylinder in France, and weight is the same as mass.',
      reality: 'The cylinder was retired in 2019 in favor of Planck\'s constant h, and weight is a gravitational force vector (N), not mass (kg).',
      explanation: 'Mass is an invariant intrinsic scalar measured in kg. Weight is W = mg, a downward gravitational force measured in newtons (N) that varies depending on local gravitational acceleration g.'
    }
  },
  {
    id: 'second',
    name: 'second',
    symbol: 's',
    quantity: 'Time',
    dimensionSymbol: 'T',
    meaning: 'The continuous sequence of existence and events taking place in apparently irreversible succession.',
    scientificExplanation: 'The second is defined by taking the fixed numerical value of the caesium frequency, Δν_Cs, the unperturbed ground-state hyperfine transition frequency of the caesium-133 atom, to be 9 192 631 770 when expressed in the unit Hz, which is equal to s⁻¹.',
    definingConstant: 'Caesium-133 hyperfine transition frequency',
    constantSymbol: 'Δν_Cs',
    constantValueLatex: '\\Delta\\nu_{\\text{Cs}} = 9\\,192\\,631\\,770\\text{ s}^{-1}',
    constantExactValue: '9 192 631 770 Hz (exact)',
    practicalExample: 'A healthy human resting heart beats approximately once every 0.8 s. In global positioning systems (GPS), satellite clocks must be accurate to within nanoseconds (10⁻⁹ s) to triangulate position within a few metres.',
    historicalEvolution: 'Originally defined as 1/86 400 of a mean solar day. In 1956, defined as a fraction of the tropical year 1900 (Ephemeris time). In 1967, the 13th CGPM adopted the quantum atomic transition of caesium-133.',
    importantFact: 'The second is the most accurately reproducible and precisely measurable unit in all of modern science. State-of-the-art optical lattice clocks achieve a fractional frequency uncertainty of less than 1 part in 10¹⁸.',
    commonMisconception: {
      myth: 'The second is defined by the rotation of the Earth on its axis.',
      reality: 'Earth\'s rotation is irregular and steadily slowing due to lunar tidal friction; astronomical time is insufficient for precision physics.',
      explanation: 'If we still relied on Earth\'s rotation, the duration of a second would stretch over centuries. Atomic time provides an immutable quantum reference.'
    }
  },
  {
    id: 'ampere',
    name: 'ampere',
    symbol: 'A',
    quantity: 'Electric current',
    dimensionSymbol: 'I',
    meaning: 'The time rate of flow of electric charge through a cross-sectional area of a conductor.',
    scientificExplanation: 'The ampere is defined by taking the fixed numerical value of the elementary charge, e, to be 1.602 176 634 × 10⁻¹⁹ when expressed in the unit C, which is equal to A s, where the second is defined in terms of Δν_Cs.',
    definingConstant: 'Elementary charge',
    constantSymbol: 'e',
    constantValueLatex: 'e = 1.602\\,176\\,634 \\times 10^{-19}\\text{ A}\\cdot\\text{s}',
    constantExactValue: '1.602 176 634 × 10⁻¹⁹ C (exact)',
    practicalExample: 'A typical smartphone screen operating on battery draws about 0.2 A to 0.5 A. A current of 1 A corresponds to approximately 6.2415 × 10¹⁸ electrons passing through a wire cross-section per second.',
    historicalEvolution: 'From 1948 to 2019, defined mechanically: the constant current that, if maintained in two straight parallel conductors of infinite length and negligible circular cross-section placed 1 metre apart in vacuum, would produce a force of 2 × 10⁻⁷ N/m. This hypothetical apparatus was physically impossible to realize.',
    importantFact: 'Under the 2019 SI redefinition, the permeability of free space μ₀ and permittivity ε₀ are no longer exact mathematical values (like 4π × 10⁻⁷ N/A²); they are now subject to experimental determination with tiny uncertainties.',
    commonMisconception: {
      myth: 'The coulomb is the fundamental SI base unit of electricity because charge is more fundamental in electrostatics.',
      reality: 'The ampere is the base unit in SI; the coulomb is a derived unit (1 C = 1 A · s).',
      explanation: 'In 1960, electric current was chosen as the base quantity because current can be directly, stably, and continuously measured in laboratories via electromagnetic forces and electrical standards.'
    }
  },
  {
    id: 'kelvin',
    name: 'kelvin',
    symbol: 'K',
    quantity: 'Thermodynamic temperature',
    dimensionSymbol: 'Θ',
    meaning: 'The macroscopic thermodynamic measure of the average microscopic translational kinetic energy of atoms or molecules in a system.',
    scientificExplanation: 'The kelvin is defined by taking the fixed numerical value of the Boltzmann constant, k, to be 1.380 649 × 10⁻²³ when expressed in the unit J K⁻¹, which is equal to kg m² s⁻² K⁻¹, where the kilogram, metre, and second are defined in terms of h, c, and Δν_Cs.',
    definingConstant: 'Boltzmann constant',
    constantSymbol: 'k',
    constantValueLatex: 'k = 1.380\\,649 \\times 10^{-23}\\text{ J}\\cdot\\text{K}^{-1}',
    constantExactValue: '1.380 649 × 10⁻²³ kg m² s⁻² K⁻¹ (exact)',
    practicalExample: 'Absolute zero (0 K) is -273.15 °C. The triple point of water is 273.16 K (0.01 °C). Room temperature (20 °C) is 293.15 K. The cosmic microwave background radiation is 2.725 K.',
    historicalEvolution: 'Prior to 2019, the kelvin was defined as exactly 1/273.16 of the thermodynamic temperature of the triple point of Vienna Standard Mean Ocean Water (VSMOW). The new definition ties temperature directly to thermal energy through E = kT.',
    importantFact: 'The symbol for kelvin is an uppercase K without any degree circle (write 300 K, never 300 °K). The degree symbol is reserved for degree Celsius (°C), degree Fahrenheit (°F), and angle measures.',
    commonMisconception: {
      myth: 'When converting a temperature difference Δt of 20 °C to kelvin, one must add 273.15 to get ΔT = 293.15 K.',
      reality: 'The degree Celsius and kelvin have identical step sizes: ΔT = 1 K corresponds exactly to Δt = 1 °C. Thus, ΔT = 20 K!',
      explanation: 'Absolute temperature uses T(K) = t(°C) + 273.15. But for differences, ΔT = (t₂ + 273.15) - (t₁ + 273.15) = t₂ - t₁ = Δt. A temperature rise of 20 °C is a rise of exactly 20 K.'
    }
  },
  {
    id: 'mole',
    name: 'mole',
    symbol: 'mol',
    quantity: 'Amount of substance',
    dimensionSymbol: 'N',
    meaning: 'A quantitative measure of the number of specified elementary entities (atoms, molecules, ions, electrons, or other particles).',
    scientificExplanation: 'One mole contains exactly 6.022 140 76 × 10²³ elementary entities. This number is the fixed numerical value of the Avogadro constant, N_A, when expressed in the unit mol⁻¹.',
    definingConstant: 'Avogadro constant',
    constantSymbol: 'N_A',
    constantValueLatex: 'N_A = 6.022\\,140\\,76 \\times 10^{23}\\text{ mol}^{-1}',
    constantExactValue: '6.022 140 76 × 10²³ mol⁻¹ (exact)',
    practicalExample: '1 mole of carbon-12 atoms has a mass of approximately 0.012 kg (12 g). 1 mole of water molecules (H₂O) contains 6.022 × 10²³ water molecules and has a mass of approximately 18.015 g.',
    historicalEvolution: 'Previously defined as the amount of substance of a system that contains as many elementary entities as there are atoms in 0.012 kg of carbon-12. This bound the mole directly to the definition of the kilogram. The 2019 redefinition completely uncoupled the mole, making it an exact counting number.',
    importantFact: 'When using the mole, the elementary entities must always be explicitly stated (e.g., moles of atoms, moles of molecules, moles of electrons, or moles of ions) because 1 mole of oxygen molecules (O₂) contains 2 moles of oxygen atoms (O).',
    commonMisconception: {
      myth: 'The mole is a unit of mass, equal to 12 grams of carbon.',
      reality: 'The mole is a dimensionless counting number for elementary entities, like a "dozen", not a unit of mass.',
      explanation: 'Mass is measured in kilograms. 1 mole of helium has a mass of ~4 g, while 1 mole of lead has a mass of ~207 g. The amount of substance is identical (1 mol), but their masses differ by a factor of 50.'
    }
  },
  {
    id: 'candela',
    name: 'candela',
    symbol: 'cd',
    quantity: 'Luminous intensity',
    dimensionSymbol: 'J',
    meaning: 'The luminous power emitted by a light source in a particular direction per unit solid angle, weighted by the spectral sensitivity of the human eye.',
    scientificExplanation: 'The candela is defined by taking the fixed numerical value of the luminous efficacy of monochromatic radiation of frequency 540 × 10¹² Hz, K_cd, to be 683 when expressed in the unit lm W⁻¹, which is equal to cd sr W⁻¹ or cd sr kg⁻¹ m⁻² s³.',
    definingConstant: 'Luminous efficacy of 540 THz monochromatic radiation',
    constantSymbol: 'K_cd',
    constantValueLatex: 'K_{\\text{cd}} = 683\\text{ cd}\\cdot\\text{sr}\\cdot\\text{W}^{-1}',
    constantExactValue: '683 lm/W (exact at 540 × 10¹² Hz)',
    practicalExample: 'A common wax candle emits light with a luminous intensity of roughly 1 cd in the horizontal direction. A modern 1000-lumen household LED bulb radiates roughly 80 cd evenly distributed across a sphere.',
    historicalEvolution: 'Originally based on physical flame standards (such as the British Parliamentary Candle or Carcel lamp), then the brightness of a platinum blackbody radiator at its freezing temperature (2045 K) under 1 atmosphere (1948). In 1979, the current radiometric definition based on 540 THz monochromatic radiation was adopted.',
    importantFact: 'The chosen reference frequency, 540 × 10¹² Hz (green light with wavelength ~555 nm in air), corresponds exactly to the peak sensitivity of the human photopic eye response curve V(λ).',
    commonMisconception: {
      myth: 'Luminous intensity in candelas is simply another name for radiant power measured in watts.',
      reality: 'Radiant power (watts) is objective physical energy flux; candela is psychophysical, measuring biological human eye perception.',
      explanation: 'A 100-watt infrared lamp or ultraviolet emitter produces 100 W of physical radiant flux, but zero candelas of luminous intensity, because human eyes cannot see infrared or ultraviolet radiation.'
    }
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 03: COMPARISON OF HISTORICAL UNIT SYSTEMS
// ─────────────────────────────────────────────────────────────────────────────
export const HISTORICAL_SYSTEMS = [
  {
    system: 'CGS (Centimetre-Gram-Second)',
    origin: 'Proposed by the British Association for the Advancement of Science (1874), championed by Gauss and Maxwell.',
    length: 'centimetre (cm)',
    mass: 'gram (g)',
    time: 'second (s)',
    force: 'dyne (1 dyn = 10⁻⁵ N)',
    energy: 'erg (1 erg = 10⁻⁷ J)',
    strengths: 'Very convenient for small-scale benchtop physics, atomic dimensions, and fluid mechanics.',
    drawbacks: 'Electromagnetic units fractured into two separate, conflicting systems (electrostatic cgs-esu and electromagnetic cgs-emu) with awkward 4π and speed-of-light factors.'
  },
  {
    system: 'FPS (Foot-Pound-Second)',
    origin: 'Traditional British Imperial and US Customary engineering system.',
    length: 'foot (ft = 0.3048 m)',
    mass: 'pound-mass (lb ≈ 0.45359 kg) or slug (≈ 14.5939 kg when using coherent force convention)',
    time: 'second (s)',
    force: 'poundal (pdl) or pound-force (lbf = 32.174 pdl)',
    energy: 'foot-pound (ft·lbf ≈ 1.3558 J)',
    strengths: 'Deep historical roots in civil, structural, and mechanical engineering in English-speaking nations.',
    drawbacks: 'Severely ambiguous distinction between pound as a unit of force versus mass; non-decimal conversion factors (12 inches/ft, 3 ft/yd, 16 oz/lb, 5280 ft/mile) cause widespread mathematical errors.'
  },
  {
    system: 'MKS (Metre-Kilogram-Second)',
    origin: 'Proposed by Italian physicist Giovanni Giorgi in 1901 to unify mechanical and electrical systems.',
    length: 'metre (m)',
    mass: 'kilogram (kg)',
    time: 'second (s)',
    force: 'newton (N = 1 kg·m/s²)',
    energy: 'joule (J = 1 N·m)',
    strengths: 'Units had practical, human-scale magnitudes; unified mechanical joules with electrical watts seamlessly.',
    drawbacks: 'Limited to mechanics until Giorgi added the ampere in 1935 (MKSA system); still lacked thermal, chemical, and optical standards.'
  },
  {
    system: 'SI (Système International d\'Unités)',
    origin: 'Formally established in 1960 by the 11th CGPM with 6 base units; the mole was added as the 7th base unit in 1971 by the 14th CGPM. Comprehensively overhauled in 2019 by anchoring all seven base units to exact numerical values of fundamental physical constants.',
    length: 'metre (m)',
    mass: 'kilogram (kg)',
    time: 'second (s)',
    force: 'newton (N)',
    energy: 'joule (J)',
    strengths: 'Globally coherent, decimal-prefixed, covers mechanics, electromagnetism, thermodynamics, chemistry, and optics with 7 universal base units.',
    drawbacks: 'None for scientific work; universally mandated in international research, industry, and commerce.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 06: BEYOND NCERT — THE SEVEN 2019 DEFINING CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────
export const DEFINING_CONSTANTS = [
  {
    symbol: 'Δν_Cs',
    name: 'Caesium-133 hyperfine transition frequency',
    exactValue: '9 192 631 770',
    unit: 'Hz (s⁻¹)',
    anchorsUnit: 'second (s)',
    significance: 'Governs the fundamental quantum tick of universal time.'
  },
  {
    symbol: 'c',
    name: 'Speed of light in vacuum',
    exactValue: '299 792 458',
    unit: 'm s⁻¹',
    anchorsUnit: 'metre (m)',
    significance: 'Links spatial distance directly to the flow of time.'
  },
  {
    symbol: 'h',
    name: 'Planck constant',
    exactValue: '6.626 070 15 × 10⁻³⁴',
    unit: 'J s (kg m² s⁻¹)',
    anchorsUnit: 'kilogram (kg)',
    significance: 'Quantum of action connecting mechanical mass to electromagnetic radiation.'
  },
  {
    symbol: 'e',
    name: 'Elementary charge',
    exactValue: '1.602 176 634 × 10⁻¹⁹',
    unit: 'C (A s)',
    anchorsUnit: 'ampere (A)',
    significance: 'Fundamental quantum unit of electric charge carried by a proton.'
  },
  {
    symbol: 'k',
    name: 'Boltzmann constant',
    exactValue: '1.380 649 × 10⁻²³',
    unit: 'J K⁻¹ (kg m² s⁻² K⁻¹)',
    anchorsUnit: 'kelvin (K)',
    significance: 'Bridges thermal kinetic energy with macroscopic temperature.'
  },
  {
    symbol: 'N_A',
    name: 'Avogadro constant',
    exactValue: '6.022 140 76 × 10²³',
    unit: 'mol⁻¹',
    anchorsUnit: 'mole (mol)',
    significance: 'Exact scale factor bridging atomic counting to macroscopic bulk quantities.'
  },
  {
    symbol: 'K_cd',
    name: 'Luminous efficacy of 540 THz radiation',
    exactValue: '683',
    unit: 'lm W⁻¹ (cd sr kg⁻¹ m⁻² s³)',
    anchorsUnit: 'candela (cd)',
    significance: 'Converts objective electromagnetic power into human visual perception.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 07: SI DERIVED UNITS WITH SPECIAL NAMES
// ─────────────────────────────────────────────────────────────────────────────
export const DERIVED_UNITS: DerivedUnitItem[] = [
  {
    quantity: 'Area',
    unitName: 'square metre',
    symbol: 'm²',
    baseUnitExpression: 'm²',
    baseLatex: '\\text{m}^2',
    definingRelation: 'length × breadth',
    relationLatex: 'A = l \\cdot b',
    physicalSignificance: 'Two-dimensional spatial surface extent.'
  },
  {
    quantity: 'Volume',
    unitName: 'cubic metre',
    symbol: 'm³',
    baseUnitExpression: 'm³',
    baseLatex: '\\text{m}^3',
    definingRelation: 'length × breadth × height',
    relationLatex: 'V = l \\cdot b \\cdot h',
    physicalSignificance: 'Three-dimensional spatial capacity.'
  },
  {
    quantity: 'Speed, Velocity',
    unitName: 'metre per second',
    symbol: 'm/s',
    baseUnitExpression: 'm s⁻¹',
    baseLatex: '\\text{m}\\cdot\\text{s}^{-1}',
    definingRelation: 'displacement / time',
    relationLatex: 'v = \\frac{\\Delta x}{\\Delta t}',
    physicalSignificance: 'Time rate of change of position.'
  },
  {
    quantity: 'Acceleration',
    unitName: 'metre per second squared',
    symbol: 'm/s²',
    baseUnitExpression: 'm s⁻²',
    baseLatex: '\\text{m}\\cdot\\text{s}^{-2}',
    definingRelation: 'velocity change / time',
    relationLatex: 'a = \\frac{\\Delta v}{\\Delta t}',
    physicalSignificance: 'Time rate of change of velocity.'
  },
  {
    quantity: 'Force, Weight',
    unitName: 'newton',
    symbol: 'N',
    baseUnitExpression: 'kg m s⁻²',
    baseLatex: '\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}',
    definingRelation: 'mass × acceleration',
    relationLatex: 'F = m \\cdot a',
    physicalSignificance: '1 N accelerates a 1 kg mass at 1 m/s².'
  },
  {
    quantity: 'Pressure, Stress',
    unitName: 'pascal',
    symbol: 'Pa',
    baseUnitExpression: 'kg m⁻¹ s⁻²',
    baseLatex: '\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}',
    definingRelation: 'force / area',
    relationLatex: 'P = \\frac{F}{A}',
    physicalSignificance: '1 Pa is 1 N perpendicular force applied per 1 m².'
  },
  {
    quantity: 'Energy, Work, Heat',
    unitName: 'joule',
    symbol: 'J',
    baseUnitExpression: 'kg m² s⁻²',
    baseLatex: '\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}',
    definingRelation: 'force × displacement',
    relationLatex: 'W = F \\cdot d',
    physicalSignificance: '1 J is the work done by 1 N moving through 1 m.'
  },
  {
    quantity: 'Power, Radiant Flux',
    unitName: 'watt',
    symbol: 'W',
    baseUnitExpression: 'kg m² s⁻³',
    baseLatex: '\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}',
    definingRelation: 'energy / time',
    relationLatex: 'P = \\frac{\\Delta E}{\\Delta t}',
    physicalSignificance: '1 W is the rate of energy transfer of 1 J per second.'
  },
  {
    quantity: 'Frequency',
    unitName: 'hertz',
    symbol: 'Hz',
    baseUnitExpression: 's⁻¹',
    baseLatex: '\\text{s}^{-1}',
    definingRelation: '1 / period',
    relationLatex: 'f = \\frac{1}{T}',
    physicalSignificance: '1 Hz is one complete cycle of a periodic event per second.'
  },
  {
    quantity: 'Electric Charge',
    unitName: 'coulomb',
    symbol: 'C',
    baseUnitExpression: 'A s',
    baseLatex: '\\text{A}\\cdot\\text{s}',
    definingRelation: 'current × time',
    relationLatex: 'q = I \\cdot t',
    physicalSignificance: '1 C is the electric charge transported by 1 A in 1 s.'
  },
  {
    quantity: 'Electric Potential, EMF',
    unitName: 'volt',
    symbol: 'V',
    baseUnitExpression: 'kg m² s⁻³ A⁻¹',
    baseLatex: '\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-1}',
    definingRelation: 'work / charge',
    relationLatex: 'V = \\frac{W}{q}',
    physicalSignificance: '1 V is the potential difference requiring 1 J to move 1 C.'
  },
  {
    quantity: 'Electric Resistance',
    unitName: 'ohm',
    symbol: 'Ω',
    baseUnitExpression: 'kg m² s⁻³ A⁻²',
    baseLatex: '\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-2}',
    definingRelation: 'potential difference / current',
    relationLatex: 'R = \\frac{V}{I}',
    physicalSignificance: '1 Ω produces a 1 V drop when conducting 1 A.'
  },
  {
    quantity: 'Capacitance',
    unitName: 'farad',
    symbol: 'F',
    baseUnitExpression: 'kg⁻¹ m⁻² s⁴ A²',
    baseLatex: '\\text{kg}^{-1}\\cdot\\text{m}^{-2}\\cdot\\text{s}^4\\cdot\\text{A}^2',
    definingRelation: 'charge / potential difference',
    relationLatex: 'C = \\frac{q}{V}',
    physicalSignificance: '1 F stores 1 C of charge when charged to 1 V.'
  },
  {
    quantity: 'Magnetic Flux',
    unitName: 'weber',
    symbol: 'Wb',
    baseUnitExpression: 'kg m² s⁻² A⁻¹',
    baseLatex: '\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}\\cdot\\text{A}^{-1}',
    definingRelation: 'induced voltage × time',
    relationLatex: '\\Phi_B = \\int V \\, dt',
    physicalSignificance: '1 Wb flux change in 1 s produces an EMF of 1 V.'
  },
  {
    quantity: 'Magnetic Flux Density',
    unitName: 'tesla',
    symbol: 'T',
    baseUnitExpression: 'kg s⁻² A⁻¹',
    baseLatex: '\\text{kg}\\cdot\\text{s}^{-2}\\cdot\\text{A}^{-1}',
    definingRelation: 'force / (current × length)',
    relationLatex: 'B = \\frac{F}{I \\cdot l}',
    physicalSignificance: '1 T exerts 1 N on a 1 m wire carrying 1 A.'
  }
];

// Dimensionless Named SI Derived Units
export const DIMENSIONLESS_NAMED_UNITS = [
  {
    quantity: 'Plane Angle',
    unit: 'radian',
    symbol: 'rad',
    ratio: 'arc length / radius',
    ratioLatex: '\\theta = \\frac{s}{r}',
    baseUnit: 'm / m = 1 (dimensionless)',
    notes: 'Full circle = 2π rad ≈ 6.283 rad. Reclassified in 1995 as a dimensionless derived unit.'
  },
  {
    quantity: 'Solid Angle',
    unit: 'steradian',
    symbol: 'sr',
    ratio: 'spherical surface area / radius²',
    ratioLatex: '\\Omega = \\frac{A}{r^2}',
    baseUnit: 'm² / m² = 1 (dimensionless)',
    notes: 'Full sphere = 4π sr ≈ 12.566 sr. Essential in Gauss\'s Law flux and photometric calculations.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 08: SI PREFIXES TABLE
// ─────────────────────────────────────────────────────────────────────────────
export const COMMON_SI_PREFIXES: PrefixItem[] = [
  { prefix: 'tera', symbol: 'T', factor: 1e12, factorLatex: '10^{12}', meaningWord: 'trillion', example: '1 TB = 10¹² bytes' },
  { prefix: 'giga', symbol: 'G', factor: 1e9, factorLatex: '10^{9}', meaningWord: 'billion', example: '1 GHz = 10⁹ Hz' },
  { prefix: 'mega', symbol: 'M', factor: 1e6, factorLatex: '10^{6}', meaningWord: 'million', example: '1 MW = 10⁶ W' },
  { prefix: 'kilo', symbol: 'k', factor: 1e3, factorLatex: '10^{3}', meaningWord: 'thousand', example: '1 km = 1000 m' },
  { prefix: 'hecto', symbol: 'h', factor: 1e2, factorLatex: '10^{2}', meaningWord: 'hundred', example: '1 hPa = 100 Pa' },
  { prefix: 'deca', symbol: 'da', factor: 1e1, factorLatex: '10^{1}', meaningWord: 'ten', example: '1 dam = 10 m' },
  { prefix: 'deci', symbol: 'd', factor: 1e-1, factorLatex: '10^{-1}', meaningWord: 'tenth', example: '1 dm = 0.1 m' },
  { prefix: 'centi', symbol: 'c', factor: 1e-2, factorLatex: '10^{-2}', meaningWord: 'hundredth', example: '1 cm = 0.01 m' },
  { prefix: 'milli', symbol: 'm', factor: 1e-3, factorLatex: '10^{-3}', meaningWord: 'thousandth', example: '1 mm = 0.001 m' },
  { prefix: 'micro', symbol: 'μ', factor: 1e-6, factorLatex: '10^{-6}', meaningWord: 'millionth', example: '1 μm = 10⁻⁶ m' },
  { prefix: 'nano', symbol: 'n', factor: 1e-9, factorLatex: '10^{-9}', meaningWord: 'billionth', example: '1 nm = 10⁻⁹ m' },
  { prefix: 'pico', symbol: 'p', factor: 1e-12, factorLatex: '10^{-12}', meaningWord: 'trillionth', example: '1 pF = 10⁻¹² F' },
  { prefix: 'femto', symbol: 'f', factor: 1e-15, factorLatex: '10^{-15}', meaningWord: 'quadrillionth', example: '1 fm = 10⁻¹⁵ m (fermi)' },
];

export const EXTENDED_SI_PREFIXES: PrefixItem[] = [
  { prefix: 'quetta', symbol: 'Q', factor: '10³⁰', factorLatex: '10^{30}', meaningWord: 'nonillion (adopted 2022)', example: 'Mass of Jupiter ≈ 1.9 Qkg', isExtended: true },
  { prefix: 'ronna', symbol: 'R', factor: '10²⁷', factorLatex: '10^{27}', meaningWord: 'octillion (adopted 2022)', example: 'Mass of Earth ≈ 6 Rg', isExtended: true },
  { prefix: 'yotta', symbol: 'Y', factor: '10²⁴', factorLatex: '10^{24}', meaningWord: 'septillion', example: '1 Ym = 10²⁴ m', isExtended: true },
  { prefix: 'zetta', symbol: 'Z', factor: '10²¹', factorLatex: '10^{21}', meaningWord: 'sextillion', example: '1 ZB = 10²¹ bytes', isExtended: true },
  { prefix: 'exa', symbol: 'E', factor: '10¹⁸', factorLatex: '10^{18}', meaningWord: 'quintillion', example: '1 Em = 10¹⁸ m', isExtended: true },
  { prefix: 'peta', symbol: 'P', factor: '10¹⁵', factorLatex: '10^{15}', meaningWord: 'quadrillion', example: '1 PB = 10¹⁵ bytes', isExtended: true },
  { prefix: 'atto', symbol: 'a', factor: '10⁻¹⁸', factorLatex: '10^{-18}', meaningWord: 'quintillionth', example: 'Attosecond laser physics', isExtended: true },
  { prefix: 'zepto', symbol: 'z', factor: '10⁻²¹', factorLatex: '10^{-21}', meaningWord: 'sextillionth', example: '1 zC = 10⁻²¹ C', isExtended: true },
  { prefix: 'yocto', symbol: 'y', factor: '10⁻²⁴', factorLatex: '10^{-24}', meaningWord: 'septillionth', example: '1 ykg = 10⁻²⁴ kg', isExtended: true },
  { prefix: 'ronto', symbol: 'r', factor: '10⁻²⁷', factorLatex: '10^{-27}', meaningWord: 'octillionth (adopted 2022)', example: 'Mass of electron ≈ 0.91 rkg', isExtended: true },
  { prefix: 'quecto', symbol: 'q', factor: '10⁻³⁰', factorLatex: '10^{-30}', meaningWord: 'nonillionth (adopted 2022)', example: '1 qg = 10⁻³⁰ g', isExtended: true },
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 09: BIPM/NIST SI WRITING & NOMENCLATURE RULES
// ─────────────────────────────────────────────────────────────────────────────
export const WRITING_RULES: WritingRuleItem[] = [
  {
    ruleNumber: 1,
    ruleTitle: 'Case Sensitivity of Symbols',
    bipmGuideline: 'Unit symbols are case-sensitive mathematical symbols, never interchangeable abbreviations.',
    correct: 's (second), m (metre), k (kilo)',
    incorrect: 'S (which means siemens!), M (which means mega!), K (which means kelvin!)',
    explanation: 'Case carries unambiguous mathematical distinction: "10 ms" means 10 milliseconds, but "10 Ms" means 10 megaseconds (a factor difference of 10⁹!).'
  },
  {
    ruleNumber: 2,
    ruleTitle: 'No Ordinary Abbreviations or Periods',
    bipmGuideline: 'Unit symbols must not be followed by a period, unless at the very end of a grammatical sentence.',
    correct: '15 cm, 25 s, 50 kg',
    incorrect: '15 cm., 25 sec., 50 kgs.',
    explanation: 'Symbols are mathematical operators, not truncated words. "sec" is not an SI symbol; the symbol for second is strictly "s".'
  },
  {
    ruleNumber: 3,
    ruleTitle: 'Symbols Never Take Plural Endings',
    bipmGuideline: 'Unit symbols remain invariant in the singular and plural.',
    correct: '20 kg, 75 m, 100 N',
    incorrect: '20 kgs, 75 ms, 100 Ns',
    explanation: 'Adding "s" alters the physical meaning entirely. "75 ms" is mathematically interpreted as 75 millisecond-seconds or milliseconds, and "100 Ns" is 100 newton-seconds (impulse)!'
  },
  {
    ruleNumber: 4,
    ruleTitle: 'Mandatory Space Between Number and Unit',
    bipmGuideline: 'Always leave a single non-breaking space between the numerical value and the unit symbol.',
    correct: '15 m, 293 K, 50 °C, 100 N',
    incorrect: '15m, 293K, 50°C (without space)',
    explanation: 'The space visually and logically represents the multiplication sign in Q = n × u. (The only official exceptions are superscript symbols for plane angle: 25°, 30\', 45").'
  },
  {
    ruleNumber: 5,
    ruleTitle: 'Prefixes Attach Directly to Units',
    bipmGuideline: 'Prefix symbols attach directly to the unit symbol without any space or hyphen.',
    correct: '5 km, 20 μm, 100 pF',
    incorrect: '5 k m, 5 k-m, 20 μ m',
    explanation: 'The prefix and unit together form a single, inseparable new unit symbol.'
  },
  {
    ruleNumber: 6,
    ruleTitle: 'Capitalization of Scientist-Derived Units',
    bipmGuideline: 'Symbols named after scientists are capitalized; full unit names are always written entirely in lowercase.',
    correct: '10 newtons (10 N), 5 joules (5 J), 2 pascals (2 Pa), 300 kelvins (300 K)',
    incorrect: '10 Newtons, 10 n, 5 Joules, 5 j, 300 Kelvins',
    explanation: 'Full unit names are common nouns in English grammar. Capitalizing "Newton" refers to Sir Isaac Newton the human being, while lowercase "newton" refers to the physical unit of force.'
  },
  {
    ruleNumber: 7,
    ruleTitle: 'Unambiguous Compound Units & Division',
    bipmGuideline: 'Never use more than one solidus (slash) in a compound unit expression without parentheses.',
    correct: 'm/s², m·s⁻², J/(kg·K), or J·kg⁻¹·K⁻¹',
    incorrect: 'm/s/s, J/kg/K',
    explanation: 'Division operators are non-associative in mathematics: J/kg/K is mathematically ambiguous as to whether K is in the numerator or denominator.'
  },
  {
    ruleNumber: 8,
    ruleTitle: 'Distinguishing Quantity Symbols from Unit Symbols',
    bipmGuideline: 'Quantity symbols are italicized; unit symbols are strictly printed in upright roman type.',
    correct: 'm = 5 kg (where italic m is mass, upright kg is kilogram); v = 12 m/s',
    incorrect: 'm = 5 kg (confusing mass with metre when neither is italicized)',
    explanation: 'This prevents disastrous confusion between physical variables and their measuring standards: m represents mass, whereas m represents metre.'
  },
  {
    ruleNumber: 9,
    ruleTitle: 'Base Unit of Mass Contains a Historical Prefix',
    bipmGuideline: 'The kilogram (kg) is the base unit of mass in SI, not the gram.',
    correct: '1 kg is the SI base unit',
    incorrect: 'Assuming gram (g) is the base unit because it lacks a prefix',
    explanation: 'For historical reasons dating back to the French Revolution, the kilogram was adopted as the reference prototype mass. SI adopted it as the coherent base unit.'
  },
  {
    ruleNumber: 10,
    ruleTitle: 'Compound/Double Prefixes Are Strictly Prohibited',
    bipmGuideline: 'Prefixes for mass are formed by attaching the prefix to the word "gram", never to "kilogram".',
    correct: '1 mg (milligram = 10⁻⁶ kg), 1 μg (microgram = 10⁻⁹ kg)',
    incorrect: '1 μkg (microkilogram), 1 mkg (millikilogram), 1 kkg (kilokilogram)',
    explanation: 'Double prefixes like "μμm" or "mμs" are completely illegal in BIPM convention. Write 1 pm, not 1 μμm.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 10: NON-SI UNITS ACCEPTED FOR USE WITH SI
// ─────────────────────────────────────────────────────────────────────────────
export const NON_SI_ACCEPTED_UNITS = [
  {
    quantity: 'Time',
    name: 'minute',
    symbol: 'min',
    siValue: '60 s',
    exactness: 'Exact by definition'
  },
  {
    quantity: 'Time',
    name: 'hour',
    symbol: 'h',
    siValue: '3 600 s',
    exactness: 'Exact by definition'
  },
  {
    quantity: 'Time',
    name: 'day',
    symbol: 'd',
    siValue: '86 400 s',
    exactness: 'Exact by definition'
  },
  {
    quantity: 'Plane Angle',
    name: 'degree',
    symbol: '°',
    siValue: '(π / 180) rad ≈ 1.745 329 × 10⁻² rad',
    exactness: 'Exact fractional relationship'
  },
  {
    quantity: 'Plane Angle',
    name: 'minute of arc',
    symbol: '\'',
    siValue: '(π / 10 800) rad ≈ 2.908 882 × 10⁻⁴ rad',
    exactness: 'Exact fractional relationship'
  },
  {
    quantity: 'Plane Angle',
    name: 'second of arc',
    symbol: '\'\'',
    siValue: '(π / 648 000) rad ≈ 4.848 137 × 10⁻⁶ rad',
    exactness: 'Exact fractional relationship'
  },
  {
    quantity: 'Volume',
    name: 'litre',
    symbol: 'L or l',
    siValue: '1 dm³ = 10⁻³ m³ = 1000 cm³',
    exactness: 'Exact by definition'
  },
  {
    quantity: 'Mass',
    name: 'tonne (metric ton)',
    symbol: 't',
    siValue: '10³ kg = 1 Mg = 1 000 kg',
    exactness: 'Exact by definition'
  },
  {
    quantity: 'Mass',
    name: 'dalton / atomic mass unit',
    symbol: 'Da or u',
    siValue: '1.660 539 066 60(50) × 10⁻²⁷ kg',
    exactness: 'Experimental (1/12th mass of ¹²C atom)'
  },
  {
    quantity: 'Energy',
    name: 'electronvolt',
    symbol: 'eV',
    siValue: '1.602 176 634 × 10⁻¹⁹ J',
    exactness: 'Exact by definition (tied to fixed e)'
  },
  {
    quantity: 'Pressure',
    name: 'standard atmosphere',
    symbol: 'atm',
    siValue: '101 325 Pa = 1.013 25 × 10⁵ Pa',
    exactness: 'Exact standard conventional constant'
  },
  {
    quantity: 'Pressure',
    name: 'bar',
    symbol: 'bar',
    siValue: '10⁵ Pa = 100 kPa',
    exactness: 'Exact decimal multiple'
  },
  {
    quantity: 'Length',
    name: 'angstrom',
    symbol: 'Å',
    siValue: '10⁻¹⁰ m = 0.1 nm = 100 pm',
    exactness: 'Exact decimal submultiple'
  },
  {
    quantity: 'Astronomical distance',
    name: 'astronomical unit',
    symbol: 'au',
    siValue: '149 597 870 700 m (exact by IAU 2012)',
    exactness: 'Exact defined distance'
  },
  {
    quantity: 'Astronomical distance',
    name: 'light-year',
    symbol: 'ly',
    siValue: 'c × (365.25 d) ≈ 9.460 730 472 × 10¹⁵ m',
    exactness: 'Exact calculation based on Julian year'
  },
  {
    quantity: 'Astronomical distance',
    name: 'parsec',
    symbol: 'pc',
    siValue: '1 au / tan(1\'\') ≈ 3.085 677 581 × 10¹⁶ m ≈ 3.2616 ly',
    exactness: 'Derived trigonometric standard'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 11: 10 FULLY SOLVED ORIGINAL NUMERICAL & CONCEPTUAL EXAMPLES
// ─────────────────────────────────────────────────────────────────────────────
export const SOLVED_EXAMPLES_DETAILED: SolvedExampleDetailed[] = [
  {
    id: 'ex-01',
    number: 1,
    level: 'Level 1: Foundation',
    title: 'Speed Conversion: From km/h to SI Base Units (m/s)',
    problem: 'An express train is travelling at a uniform cruising speed of 90 km/h. (a) Derive the fundamental conversion multiplier between km/h and m/s. (b) Calculate the train\'s speed in SI coherent units.',
    given: [
      'Cruising speed v = 90 km/h',
      '1 km = 10³ m = 1000 m (by definition of kilo prefix)',
      '1 h = 60 min = 60 × 60 s = 3600 s'
    ],
    concept: 'Direct application of the physical invariance principle: Q = n₁u₁ = n₂u₂. Substituting the base equivalents for length and time yields the conversion factor.',
    formulaLatex: 'v\\text{ [m/s]} = v\\text{ [km/h]} \\times \\left(\\frac{1000\\text{ m}}{3600\\text{ s}}\\right) = v\\text{ [km/h]} \\times \\frac{5}{18}',
    substitutionLatex: 'v = 90 \\times \\frac{5}{18}\\text{ m/s} = 5 \\times 5\\text{ m/s} = 25\\text{ m/s}',
    solutionSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Deriving the Conversion Ratio',
        explanation: 'Replace each prefixed or non-SI unit in the expression by its exact SI base definition:',
        mathLatex: '1\\text{ km/h} = \\frac{1\\text{ km}}{1\\text{ h}} = \\frac{1000\\text{ m}}{3600\\text{ s}} = \\frac{10}{36}\\text{ m/s} = \\frac{5}{18}\\text{ m/s}'
      },
      {
        stepNumber: 2,
        stepTitle: 'Substituting Given Numerical Value',
        explanation: 'Multiply the speed in km/h by the simplified fraction 5/18:',
        mathLatex: 'v = 90 \\times \\frac{5}{18} = 5 \\times 5 = 25\\text{ m/s}'
      }
    ],
    finalAnswer: '25 m/s',
    finalAnswerLatex: 'v = 25\\text{ m}\\cdot\\text{s}^{-1}',
    examInsight: 'Never re-derive 5/18 in timed IISER IAT tests. Memorize the bidirectional pair: multiply by 5/18 to convert km/h → m/s; multiply by 18/5 to convert m/s → km/h.'
  },
  {
    id: 'ex-02',
    number: 2,
    level: 'Level 1: Foundation',
    title: 'Expressing the Newton (N) in Terms of SI Base Units',
    problem: 'Using Newton\'s second law of motion, determine the explicit representation of the SI derived unit of force (the newton, N) exclusively in terms of the fundamental SI base units (kg, m, s).',
    given: [
      'Governing physical law: F = m · a',
      'Base unit of mass [m] = kg',
      'Acceleration [a] = rate of change of velocity = m/s² = m · s⁻²'
    ],
    concept: 'Coherence of the SI system: A derived unit has no numerical proportionality coefficient other than unity when expressed in base units.',
    formulaLatex: '[F] = [m] \\cdot [a] \\implies 1\\text{ N} = 1\\text{ kg} \\times 1\\text{ m}\\cdot\\text{s}^{-2}',
    substitutionLatex: '1\\text{ N} = 1\\text{ kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}',
    solutionSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Write the Defining Physical Law',
        explanation: 'Force is defined as the product of mass and acceleration: F = m · a.'
      },
      {
        stepNumber: 2,
        stepTitle: 'Substitute Base Units',
        explanation: 'Mass is measured in kilograms (kg) and acceleration is measured in metres per second squared (m s⁻²):',
        mathLatex: '1\\text{ N} = 1\\text{ kg} \\times \\left(1\\text{ m/s}^2\\right) = 1\\text{ kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}'
      }
    ],
    finalAnswer: '1 kg m s⁻²',
    finalAnswerLatex: '1\\text{ N} = 1\\text{ kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}',
    examInsight: 'The newton is a derived unit, not an independent base unit. Whenever you see a newton in complex unit simplifications (like N/m² for pressure or N·m for work), instantly replace it with kg m s⁻².'
  },
  {
    id: 'ex-03',
    number: 3,
    level: 'Level 1: Foundation',
    title: 'Absolute Temperature vs. Temperature Change in Kelvin',
    problem: 'An ideal gas in a thermal cylinder is heated from an initial temperature t₁ = 25 °C to a final temperature t₂ = 75 °C. Calculate: (a) The initial and final temperatures in kelvin (T₁ and T₂). (b) The temperature increase in kelvin (ΔT).',
    given: [
      'Initial temperature t₁ = 25 °C',
      'Final temperature t₂ = 75 °C',
      'Conversion relationship: T(K) = t(°C) + 273.15'
    ],
    concept: 'The kelvin and degree Celsius share identical incremental unit sizes (1 K = 1 °C), but have different reference zero points.',
    formulaLatex: 'T = t + 273.15 \\quad \\text{and} \\quad \\Delta T = T_2 - T_1 = t_2 - t_1 = \\Delta t',
    substitutionLatex: 'T_1 = 25 + 273.15 = 298.15\\text{ K}, \\quad T_2 = 75 + 273.15 = 348.15\\text{ K}',
    solutionSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Calculate Absolute Temperatures',
        explanation: 'Add 273.15 to each Celsius temperature:',
        mathLatex: 'T_1 = 25 + 273.15 = 298.15\\text{ K}, \\quad T_2 = 75 + 273.15 = 348.15\\text{ K}'
      },
      {
        stepNumber: 2,
        stepTitle: 'Calculate Temperature Difference',
        explanation: 'Subtract initial temperature from final temperature:',
        mathLatex: '\\Delta T = T_2 - T_1 = 348.15\\text{ K} - 298.15\\text{ K} = 50.00\\text{ K}'
      },
      {
        stepNumber: 3,
        stepTitle: 'Verify with Celsius Interval',
        explanation: 'Notice that Δt = 75 °C - 25 °C = 50 °C. Because the interval sizes are identical, ΔT in kelvins equals Δt in Celsius directly without adding 273.15!'
      }
    ],
    finalAnswer: 'T₁ = 298.15 K, T₂ = 348.15 K, ΔT = 50 K',
    finalAnswerLatex: '\\Delta T = 50\\text{ K} \\quad (\\text{NOT } 50 + 273.15 = 323.15\\text{ K}!)',
    examInsight: 'Important Exam Trap: When calculating heat absorbed via Q = mcΔT, students erroneously compute ΔT = 50 + 273.15 = 323.15 K! Remember: For temperature changes, ΔT(K) = Δt(°C).'
  },
  {
    id: 'ex-04',
    number: 4,
    level: 'Level 1: Foundation',
    title: 'Expressing the Joule (J) and Watt (W) in SI Base Units',
    problem: 'Deconstruct the SI unit of energy (joule, J) and the SI unit of power (watt, W) into products and quotients of the base units kg, m, and s.',
    given: [
      'Work W = Force × Displacement = F · d',
      'Power P = Work / Time = W / t',
      '1 N = 1 kg · m · s⁻²'
    ],
    concept: 'Hierarchical construction of SI derived units through physical relations.',
    formulaLatex: '1\\text{ J} = 1\\text{ N}\\cdot\\text{m} \\quad \\text{and} \\quad 1\\text{ W} = \\frac{1\\text{ J}}{1\\text{ s}}',
    substitutionLatex: '1\\text{ J} = (\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}) \\cdot \\text{m} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}',
    solutionSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Deconstruct the Joule',
        explanation: 'Since Work = Force × distance, 1 J = 1 N × 1 m. Substituting 1 N = 1 kg m s⁻²:',
        mathLatex: '1\\text{ J} = (1\\text{ kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}) \\times 1\\text{ m} = 1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}'
      },
      {
        stepNumber: 2,
        stepTitle: 'Deconstruct the Watt',
        explanation: 'Since Power = Energy / time, 1 W = 1 J / 1 s:',
        mathLatex: '1\\text{ W} = \\frac{1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}}{1\\text{ s}} = 1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}'
      }
    ],
    finalAnswer: 'Joule = kg m² s⁻²; Watt = kg m² s⁻³',
    finalAnswerLatex: '1\\text{ J} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}, \\quad 1\\text{ W} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}',
    examInsight: 'Notice the progressive powers of time: Velocity (s⁻¹), Acceleration (s⁻²), Force (s⁻²), Energy (s⁻²), Power (s⁻³). Tracking exponents of time prevents algebraic slips.'
  },
  {
    id: 'ex-05',
    number: 5,
    level: 'Level 2: IISER IAT Standard',
    title: 'Density Conversion: From CGS (g/cm³) to SI Coherent Units (kg/m³)',
    problem: 'The density of elemental mercury at 20 °C is 13.6 g/cm³. Determine its density in coherent SI base units (kg/m³).',
    given: [
      'Density ρ = 13.6 g/cm³',
      '1 kg = 1000 g = 10³ g ⟹ 1 g = 10⁻³ kg',
      '1 m = 100 cm = 10² cm ⟹ 1 cm = 10⁻² m'
    ],
    concept: 'Prefix powers rule: An exponent attached to a prefixed unit applies to the ENTIRE unit, prefix included: (1 cm)³ = (10⁻² m)³ = 10⁻⁶ m³.',
    formulaLatex: '\\rho\\text{ [kg/m}^3\\text{]} = \\rho\\text{ [g/cm}^3\\text{]} \\times \\left(\\frac{10^{-3}\\text{ kg}}{1\\text{ g}}\\right) \\times \\left(\\frac{1\\text{ cm}}{10^{-2}\\text{ m}}\\right)^3',
    substitutionLatex: '\\rho = 13.6 \\times \\frac{10^{-3}\\text{ kg}}{(10^{-2}\\text{ m})^3} = 13.6 \\times \\frac{10^{-3}\\text{ kg}}{10^{-6}\\text{ m}^3} = 13.6 \\times 10^3\\text{ kg/m}^3',
    solutionSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Convert the Mass Component',
        explanation: 'Convert grams to kilograms using 1 g = 10⁻³ kg.',
        mathLatex: '13.6\\text{ g} = 13.6 \\times 10^{-3}\\text{ kg}'
      },
      {
        stepNumber: 2,
        stepTitle: 'Convert the Cubed Volume Component',
        explanation: 'Cube the conversion factor for centimetres:',
        mathLatex: '1\\text{ cm}^3 = (10^{-2}\\text{ m})^3 = 10^{-6}\\text{ m}^3'
      },
      {
        stepNumber: 3,
        stepTitle: 'Combine and Simplify',
        explanation: 'Divide mass by volume in SI base units:',
        mathLatex: '\\rho = \\frac{13.6 \\times 10^{-3}\\text{ kg}}{10^{-6}\\text{ m}^3} = 13.6 \\times 10^{(-3 - (-6))}\\text{ kg/m}^3 = 13.6 \\times 10^3\\text{ kg/m}^3 = 13\\,600\\text{ kg/m}^3'
      }
    ],
    finalAnswer: '1.36 × 10⁴ kg/m³ (or 13 600 kg/m³)',
    finalAnswerLatex: '\\rho = 1.36 \\times 10^4\\text{ kg}\\cdot\\text{m}^{-3}',
    examInsight: 'Golden rule for density: 1 g/cm³ = 1000 kg/m³. Therefore, to go from g/cm³ to kg/m³, simply multiply by 1000 (10³). Water density is 1.0 g/cm³ = 1000 kg/m³.'
  },
  {
    id: 'ex-06',
    number: 6,
    level: 'Level 2: IISER IAT Standard',
    title: 'Expressing Pressure (Pascal) in SI Base Units & Atmospheric Conversion',
    problem: 'Standard atmospheric pressure at sea level is 1.01325 × 10⁵ Pa. (a) Express the pascal (Pa) exclusively in SI base units. (b) Write standard atmospheric pressure explicitly in base units.',
    given: [
      'Pressure P = 1.01325 × 10⁵ Pa',
      'Pressure definition: P = Force / Area = F / A',
      '1 N = 1 kg · m · s⁻²',
      'Area A = m²'
    ],
    concept: 'Substitution of force in base units into the definition of pressure.',
    formulaLatex: '1\\text{ Pa} = \\frac{1\\text{ N}}{1\\text{ m}^2} = \\frac{1\\text{ kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}}{1\\text{ m}^2} = 1\\text{ kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}',
    substitutionLatex: 'P_0 = 1.01325 \\times 10^5\\text{ kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}',
    solutionSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Express Pascal in Base Units',
        explanation: 'Substitute 1 N = 1 kg m s⁻² into 1 Pa = 1 N / 1 m²:',
        mathLatex: '1\\text{ Pa} = \\frac{\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}}{\\text{m}^2} = \\text{kg}\\cdot\\text{m}^{1 - 2}\\cdot\\text{s}^{-2} = \\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}'
      },
      {
        stepNumber: 2,
        stepTitle: 'Write Atmospheric Pressure',
        explanation: 'Replace Pa with base units directly:',
        mathLatex: '1\\text{ atm} = 1.01325 \\times 10^5\\text{ Pa} = 1.01325 \\times 10^5\\text{ kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}'
      }
    ],
    finalAnswer: '1 Pa = 1 kg m⁻¹ s⁻²; 1 atm = 1.01325 × 10⁵ kg m⁻¹ s⁻²',
    finalAnswerLatex: '1\\text{ Pa} = 1\\text{ kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}',
    examInsight: 'Notice the difference between Force (kg m s⁻²) and Pressure (kg m⁻¹ s⁻²). Pressure has m⁻¹ because dividing force by area cancels one metre in the numerator and leaves one metre in the denominator.'
  },
  {
    id: 'ex-07',
    number: 7,
    level: 'Level 2: IISER IAT Standard',
    title: 'Multi-Scale Prefix Conversion: Volume and Area Scaling',
    problem: 'A chemical reaction vessel has a volume of 2500 cm³ and a nozzle cross-sectional area of 0.05 mm². Express: (a) The volume in coherent SI units (m³) and in litres (L). (b) The nozzle area in coherent SI units (m²).',
    given: [
      'Volume V = 2500 cm³',
      'Nozzle area A = 0.05 mm²',
      '1 cm = 10⁻² m ⟹ 1 cm³ = 10⁻⁶ m³',
      '1 mm = 10⁻³ m ⟹ 1 mm² = 10⁻⁶ m²',
      '1 L = 10⁻³ m³ = 1000 cm³'
    ],
    concept: 'Exponential scaling of prefixed units: (10ᵃ unit)ᵇ = 10ᵃᵇ (unit)ᵇ.',
    formulaLatex: 'V\\text{ [m}^3\\text{]} = V\\text{ [cm}^3\\text{]} \\times 10^{-6}, \\quad A\\text{ [m}^2\\text{]} = A\\text{ [mm}^2\\text{]} \\times 10^{-6}',
    substitutionLatex: 'V = 2500 \\times 10^{-6}\\text{ m}^3 = 2.5 \\times 10^{-3}\\text{ m}^3, \\quad A = 0.05 \\times 10^{-6}\\text{ m}^2 = 5 \\times 10^{-8}\\text{ m}^2',
    solutionSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Volume in Cubic Metres',
        explanation: 'Multiply by 10⁻⁶:',
        mathLatex: 'V = 2500\\text{ cm}^3 = 2500 \\times (10^{-2}\\text{ m})^3 = 2500 \\times 10^{-6}\\text{ m}^3 = 2.5 \\times 10^{-3}\\text{ m}^3'
      },
      {
        stepNumber: 2,
        stepTitle: 'Volume in Litres',
        explanation: 'Since 1 L = 1000 cm³ = 10⁻³ m³:',
        mathLatex: 'V = \\frac{2500\\text{ cm}^3}{1000\\text{ cm}^3/\\text{L}} = 2.5\\text{ L}'
      },
      {
        stepNumber: 3,
        stepTitle: 'Area in Square Metres',
        explanation: 'Square the milli prefix: (10⁻³ m)² = 10⁻⁶ m²:',
        mathLatex: 'A = 0.05\\text{ mm}^2 = 0.05 \\times (10^{-3}\\text{ m})^2 = 0.05 \\times 10^{-6}\\text{ m}^2 = 5.0 \\times 10^{-8}\\text{ m}^2'
      }
    ],
    finalAnswer: 'V = 2.5 × 10⁻³ m³ = 2.5 L; A = 5.0 × 10⁻⁸ m²',
    finalAnswerLatex: 'V = 2.5 \\times 10^{-3}\\text{ m}^3 = 2.5\\text{ L}, \\quad A = 5.0 \\times 10^{-8}\\text{ m}^2',
    examInsight: 'Do not confuse 1 mm² with 10⁻³ m². Squaring is mandatory: (10⁻³)² = 10⁻⁶. This single arithmetic omission is the most frequent source of negative marks in fluid flow and stress numericals.'
  },
  {
    id: 'ex-08',
    number: 8,
    level: 'Level 2: IISER IAT Standard',
    title: 'Deconstructing Electrical Units: The Volt (V) and Ohm (Ω)',
    problem: 'Using Joule heating (P = I²R) and electrical work (W = qV), express: (a) The SI unit of electric potential (volt, V) in base units. (b) The SI unit of electric resistance (ohm, Ω) in base units.',
    given: [
      'Potential: V = W / q',
      'Work: 1 J = 1 kg · m² · s⁻²',
      'Charge: q = I · t ⟹ 1 C = 1 A · s',
      'Resistance: R = V / I or R = P / I²'
    ],
    concept: 'Step-by-step reduction of electrodynamic units into the four SI base units: kg, m, s, A.',
    formulaLatex: '1\\text{ V} = \\frac{1\\text{ J}}{1\\text{ C}} = \\frac{\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}}{\\text{A}\\cdot\\text{s}} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-1}',
    substitutionLatex: '1\\ \\Omega = \\frac{1\\text{ V}}{1\\text{ A}} = \\frac{\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-1}}{\\text{A}} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-2}',
    solutionSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Base Units of the Volt',
        explanation: 'Potential is energy per unit charge: V = W / q = J / C:',
        mathLatex: '1\\text{ V} = \\frac{1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}}{1\\text{ A}\\cdot\\text{s}} = 1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-1}'
      },
      {
        stepNumber: 2,
        stepTitle: 'Base Units of the Ohm',
        explanation: 'Resistance is potential per unit current: R = V / I = V / A:',
        mathLatex: '1\\ \\Omega = \\frac{1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-1}}{1\\text{ A}} = 1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-2}'
      }
    ],
    finalAnswer: 'Volt = kg m² s⁻³ A⁻¹; Ohm = kg m² s⁻³ A⁻²',
    finalAnswerLatex: '1\\text{ V} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-1}, \\quad 1\\ \\Omega = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-2}',
    examInsight: 'Memorize the power pattern: [kg m² s⁻³ A⁻¹] for volt, and an additional A⁻¹ giving [kg m² s⁻³ A⁻²] for ohm. Capacitance farad (F = C/V) is the exact algebraic inverse inverted by charge: [kg⁻¹ m⁻² s⁴ A²].'
  },
  {
    id: 'ex-09',
    number: 9,
    level: 'Level 3: Conceptual Challenger',
    title: 'Unit Conversion to a Non-Standard Hypothetical System of Units',
    problem: 'In a hypothetical newly proposed measurement system, the fundamental unit of length is chosen as L₀ = 10 m, the unit of mass as M₀ = 100 kg, and the unit of time as T₀ = 1 min = 60 s. In SI units, the universal gravitational constant is G = 6.674 × 10⁻¹¹ N·m²/kg². What is the numerical magnitude of G in this new hypothetical system of units?',
    given: [
      'Numerical value in SI: n₁ = 6.674 × 10⁻¹¹',
      'SI base units: M₁ = 1 kg, L₁ = 1 m, T₁ = 1 s',
      'Hypothetical units: M₂ = 100 kg, L₂ = 10 m, T₂ = 60 s',
      'Newton\'s law: F = G · m₁m₂ / r² ⟹ G = F · r² / m²'
    ],
    concept: 'General invariance equation: n₁u₁ = n₂u₂ ⟹ n₂ = n₁ · [M₁/M₂]ᵃ · [L₁/L₂]ᵇ · [T₁/T₂]ᶜ, where a, b, c are the dimensional exponents of G in base units.',
    formulaLatex: '[G] = \\frac{[F][r^2]}{[m^2]} = \\frac{(\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}) \\cdot \\text{m}^2}{\\text{kg}^2} = \\text{kg}^{-1}\\cdot\\text{m}^3\\cdot\\text{s}^{-2} \\implies a = -1, \\, b = 3, \\, c = -2',
    substitutionLatex: 'n_2 = 6.674 \\times 10^{-11} \\times \\left[\\frac{1\\text{ kg}}{100\\text{ kg}}\\right]^{-1} \\times \\left[\\frac{1\\text{ m}}{10\\text{ m}}\\right]^3 \\times \\left[\\frac{1\\text{ s}}{60\\text{ s}}\\right]^{-2}',
    solutionSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Determine Base Unit Exponents of G',
        explanation: 'Express G in fundamental base quantities:',
        mathLatex: 'G = \\frac{F \\cdot r^2}{m_1 m_2} = \\frac{(\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}) \\cdot \\text{m}^2}{\\text{kg}^2} = \\text{kg}^{-1}\\cdot\\text{m}^3\\cdot\\text{s}^{-2} \\quad \\implies \\text{ exponents: } (-1, +3, -2)'
      },
      {
        stepNumber: 2,
        stepTitle: 'Apply the Two-System Transformation Law',
        explanation: 'Set up n₂ = n₁ · (M₁/M₂)⁻¹ · (L₁/L₂)³ · (T₁/T₂)⁻²:',
        mathLatex: 'n_2 = 6.674 \\times 10^{-11} \\times \\left(\\frac{1}{100}\\right)^{-1} \\times \\left(\\frac{1}{10}\\right)^3 \\times \\left(\\frac{1}{60}\\right)^{-2}'
      },
      {
        stepNumber: 3,
        stepTitle: 'Evaluate the Ratio Powers Step-by-Step',
        explanation: 'Compute each term separately:\n(1/100)⁻¹ = 100 = 10²\n(1/10)³ = 1/1000 = 10⁻³\n(1/60)⁻² = 60² = 3600 = 3.6 × 10³',
        mathLatex: 'n_2 = 6.674 \\times 10^{-11} \\times 10^2 \\times 10^{-3} \\times (3.6 \\times 10^3) = 6.674 \\times 3.6 \\times 10^{(-11 + 2 - 3 + 3)} = 24.0264 \\times 10^{-9} = 2.403 \\times 10^{-8}'
      }
    ],
    finalAnswer: '2.403 × 10⁻⁸ [new units]',
    finalAnswerLatex: 'n_2 \\approx 2.403 \\times 10^{-8}',
    examInsight: 'Exam-Style Application: Notice that because the mass unit became larger (100×) and has power -1, it amplified the numerical value by 100. Always isolate dimensional powers before multiplying!'
  },
  {
    id: 'ex-10',
    number: 10,
    level: 'Level 3: Conceptual Challenger',
    title: 'Spotting and Correcting Multiple SI Writing and Nomenclature Violations',
    problem: 'A student records the following four experimental observations in a lab report:\n(A) "The kinetic energy was 50 mμJ."\n(B) "The gravitational force was 12 kgs."\n(C) "Cruising velocity was measured as 30 Kmh⁻¹."\n(D) "The thermal gradient was 2.5 K/m/s."\nIdentify every specific violation of official BIPM SI rules in each statement and provide the fully corrected scientific expression.',
    given: [
      'Statement A: compound prefix "mμJ"',
      'Statement B: pluralized symbol "kgs"',
      'Statement C: uppercase K for kilo, uppercase Kmh⁻¹ compound without space',
      'Statement D: double solidus "K/m/s"'
    ],
    concept: 'Official BIPM / NIST SI publication rules regarding compound prefixes, pluralization, case sensitivity, spacing, and compound division.',
    formulaLatex: '\\text{BIPM Rulebook Conventions on Prefixes, Case, and Division}',
    substitutionLatex: '\\text{Evaluated statement by statement}',
    solutionSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Analysis of Statement A',
        explanation: 'Violation: "mμJ" uses two consecutive prefixes (milli and micro). Compound prefixes are strictly forbidden by BIPM Rule 10.\nCorrection: 1 mμJ = 10⁻³ × 10⁻⁶ J = 10⁻⁹ J = 1 nJ (nanojoule). Thus, the correct expression is "50 nJ".'
      },
      {
        stepNumber: 2,
        stepTitle: 'Analysis of Statement B',
        explanation: 'Violation 1: Unit symbols never take an "s" in the plural (Rule 3).\nViolation 2: Force cannot be measured in kilograms (confusing mass with force).\nCorrection: If force is intended, it must be newtons: "12 N". If mass is intended, it must be "12 kg".'
      },
      {
        stepNumber: 3,
        stepTitle: 'Analysis of Statement C',
        explanation: 'Violation 1: Uppercase "K" is kelvin, not kilo (lowercase "k", Rule 1).\nViolation 2: Missing space between number and unit (Rule 4).\nViolation 3: "Kmh⁻¹" combines prefix, length, and time without separation.\nCorrection: "30 km·h⁻¹" or "30 km/h".'
      },
      {
        stepNumber: 4,
        stepTitle: 'Analysis of Statement D',
        explanation: 'Violation: "K/m/s" uses two consecutive solidus signs (slashes), creating mathematical ambiguity (Rule 7).\nCorrection: Use parentheses or negative exponents: "2.5 K/(m·s)" or "2.5 K·m⁻¹·s⁻¹".'
      }
    ],
    finalAnswer: '(A) 50 nJ; (B) 12 N (or 12 kg for mass); (C) 30 km·h⁻¹; (D) 2.5 K·m⁻¹·s⁻¹',
    finalAnswerLatex: '\\text{(A) } 50\\text{ nJ}, \\quad \\text{(B) } 12\\text{ N}, \\quad \\text{(C) } 30\\text{ km}\\cdot\\text{h}^{-1}, \\quad \\text{(D) } 2.5\\text{ K}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-1}',
    examInsight: 'Examination questions regularly test subtle typographical conventions like avoiding "50 kgs" or "100 m/s/s". Familiarity with standard BIPM rules allows rapid and confident identification of valid expressions.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 12: 10 SCIENTIFICALLY ACCURATE MISCONCEPTION CARDS
// ─────────────────────────────────────────────────────────────────────────────
export const MISCONCEPTIONS_LIST: MisconceptionItem[] = [
  {
    id: 1,
    incorrectBelief: 'Mass and weight are two interchangeable words for the same physical quantity.',
    correctUnderstanding: 'Mass is an invariant scalar property (measured in kg); weight is a gravitational vector force (measured in N, where W = mg).',
    oneLineExplanation: 'Your mass is identical on the Earth and the Moon (~70 kg), but your weight on the Moon is only 1/6th of your weight on Earth (~114 N vs ~686 N).',
    detailedAnalysis: 'Because everyday bathroom scales are calibrated in kilograms under Earth\'s normal gravity, people casually speak of "weighing 60 kg". In physics, mass is quantitative inertia [M], whereas weight is the downward gravitational pull [M L T⁻²].'
  },
  {
    id: 2,
    incorrectBelief: 'The gram (g) is the SI base unit of mass because it has no prefix.',
    correctUnderstanding: 'The kilogram (kg) is the unique SI base unit of mass; the gram is a decimal submultiple (10⁻³ kg).',
    oneLineExplanation: 'The kilogram is the only SI base unit whose coherent name historically incorporates a prefix.',
    detailedAnalysis: 'When substituting mass into dynamical formulas such as kinetic energy (½mv²) or Newton\'s law (F = ma), you must ALWAYS convert grams to kilograms first, otherwise your calculated energy will be off by a factor of 1000!'
  },
  {
    id: 3,
    incorrectBelief: 'Degree Celsius (°C) is the SI base unit of temperature because daily thermometers read in °C.',
    correctUnderstanding: 'The kelvin (K) is the SI base unit of thermodynamic temperature; the degree Celsius (°C) is an official SI derived unit with a special name and symbol.',
    oneLineExplanation: 'Degree Celsius is an SI derived unit defined by t / °C = T / K - 273.15, sharing the exact same scale interval as the kelvin.',
    detailedAnalysis: 'Thermodynamics requires an absolute scale where 0 corresponds to minimum thermal kinetic energy. In formulas like PV = nRT or gas laws, you must always convert to kelvins: T = t + 273.15. However, because 1 °C = 1 K in scale interval, for temperature differences ΔT = Δt.'
  },
  {
    id: 4,
    incorrectBelief: 'Uppercase and lowercase unit symbols are completely interchangeable (e.g., m and M, k and K).',
    correctUnderstanding: 'SI unit symbols are strictly case-sensitive mathematical operators.',
    oneLineExplanation: 'm = milli (10⁻³) or metre, while M = mega (10⁶); k = kilo (10³), while K = kelvin (temperature).',
    detailedAnalysis: 'Writing "10 Ms" represents 10 megaseconds (10,000,000 seconds), whereas "10 ms" is 10 milliseconds (0.01 seconds) — an astronomical error of 10⁹! Always respect exact capitalization.'
  },
  {
    id: 5,
    incorrectBelief: 'The radian (rad) and steradian (sr) are additional base units in the SI system.',
    correctUnderstanding: 'Radian and steradian are named dimensionless derived units ([M⁰ L⁰ T⁰]), not base units.',
    oneLineExplanation: 'In 1995, the 20th CGPM formally abolished the separate class of "supplementary units" and designated radian and steradian as dimensionless derived units.',
    detailedAnalysis: 'Angle is defined as arc length divided by radius (θ = s/r), which has units of m/m = 1. It is dimensionless, but possesses a named SI unit to convey physical context and prevent confusion between angular and linear velocities.'
  },
  {
    id: 6,
    incorrectBelief: 'Because 1 m = 100 cm, 1 m² = 100 cm² and 1 m³ = 100 cm³.',
    correctUnderstanding: 'Prefix factors must be raised to the exact power of the dimension: 1 m² = 10⁴ cm² and 1 m³ = 10⁶ cm³.',
    oneLineExplanation: '(1 m)² = (100 cm)² = 10,000 cm²; (1 m)³ = (100 cm)³ = 1,000,000 cm³.',
    detailedAnalysis: 'When transforming area and volume, students regularly forget to square or cube the numerical scaling factor. 1 cubic centimetre (1 cm³) is 10⁻⁶ m³, NOT 10⁻² m³!'
  },
  {
    id: 7,
    incorrectBelief: 'Any unit named after a celebrated physicist (Newton, Joule, Pascal, Watt) is an SI base unit.',
    correctUnderstanding: 'Two SI base units are named after scientists (ampere and kelvin); all other units named after scientists (newton, joule, pascal, watt, volt, ohm) are SI derived units.',
    oneLineExplanation: 'Ampere (A) and kelvin (K) are base units; newton (N), joule (J), and pascal (Pa) are derived units.',
    detailedAnalysis: 'Students often either assume all famous names are base units, or swing to the opposite error of assuming all scientist-named units are derived. In the 7 SI base units, André-Marie Ampère (current, A) and Lord Kelvin (temperature, K) are base units. Mechanical, electrical, and thermal units like N, J, W, Pa, V, and Ω are derived from the base units.'
  },
  {
    id: 8,
    incorrectBelief: 'When writing the full names of units honoring scientists, they should be capitalized (e.g., "10 Newtons").',
    correctUnderstanding: 'Full names of units are common nouns in English and are always written entirely in lowercase (e.g., "10 newtons").',
    oneLineExplanation: 'Only the symbol is capitalized (10 N); the written word is lowercase ("10 newtons").',
    detailedAnalysis: 'The only exception is "degree Celsius" where "degree" is lowercase and "Celsius" retains a capital initial. Writing "50 Joules" incorrectly refers to the person James Prescott Joule rather than the unit of work.'
  },
  {
    id: 9,
    incorrectBelief: 'Physical quantity and unit are two interchangeable terms for the same concept.',
    correctUnderstanding: 'A physical quantity is the measurable characteristic; the unit is the chosen reference standard used to quantify it.',
    oneLineExplanation: 'Length is the physical quantity; metre is its unit. Electric current is the quantity; ampere is its unit.',
    detailedAnalysis: 'Confusing the quantity with its unit leads to severe category errors in dimensional analysis. A quantity (like speed v) can be expressed in dozens of different units (m/s, km/h, ft/s, knots), but the underlying physical property remains identical.'
  },
  {
    id: 10,
    incorrectBelief: 'Converting a measurement from 5 m to 500 cm changes the physical quantity.',
    correctUnderstanding: 'The physical quantity Q is strictly invariant under any unit change: Q = n₁u₁ = n₂u₂ = constant.',
    oneLineExplanation: 'Changing the unit merely alters the numerical coefficient n inversely (n ∝ 1/u); the physical distance in reality is completely unaltered.',
    detailedAnalysis: 'When you change to a smaller unit (cm is 100 times smaller than m), you need 100 times more of them to span the same physical distance. The quantity itself does not shrink or stretch.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 13: 10 ORIGINAL ACTIVE RECALL CONCEPT-CHECK MCQS
// ─────────────────────────────────────────────────────────────────────────────
export const CONCEPT_CHECK_MCQS: ConceptCheckMCQ[] = [
  {
    id: 'mcq-01',
    questionNumber: 1,
    question: 'A physical quantity Q is measured in two different unit systems as Q = n₁u₁ = n₂u₂. If the magnitude of the unit in system 2 is five times larger than in system 1 (u₂ = 5u₁), what is the relationship between their numerical values?',
    options: [
      'n₂ = 5 n₁',
      'n₂ = n₁ / 5',
      'n₂ = 25 n₁',
      'n₂ = n₁'
    ],
    correctIndex: 1,
    explanation: 'Because the physical reality Q remains constant (Q = n₁u₁ = n₂u₂), the numerical value is inversely proportional to the magnitude of the chosen unit: n ∝ 1/u. If u₂ = 5u₁, then n₂ = n₁(u₁/u₂) = n₁ / 5.',
    distractorNotes: [
      'Option A incorrectly assumes direct proportionality (thinking larger unit gives larger number).',
      'Option C mistakenly squares the ratio (relevant only for area, not scalar magnitude).',
      'Option D assumes the numerical value is invariant across different scales.'
    ]
  },
  {
    id: 'mcq-02',
    questionNumber: 2,
    question: 'Which of the following complete sets consists EXCLUSIVELY of fundamental SI base quantities?',
    options: [
      'Length, Mass, Velocity, Electric Current',
      'Mass, Thermodynamic Temperature, Electric Charge, Time',
      'Length, Time, Electric Current, Amount of Substance',
      'Force, Energy, Time, Thermodynamic Temperature'
    ],
    correctIndex: 2,
    explanation: 'The 7 SI base quantities are Length, Mass, Time, Electric current, Thermodynamic temperature, Amount of substance, and Luminous intensity. In option C, all four belong to this fundamental set.',
    distractorNotes: [
      'Option A contains Velocity, which is a derived quantity (displacement/time).',
      'Option B contains Electric Charge, which is derived in SI (Current × Time, A·s).',
      'Option D contains Force and Energy, both of which are mechanical derived quantities.'
    ]
  },
  {
    id: 'mcq-03',
    questionNumber: 3,
    question: 'Under the 2019 CIPM redefinition of the International System of Units, the kilogram (kg) is formally defined by fixing the exact numerical value of which fundamental constant of nature?',
    options: [
      'The speed of light in vacuum (c)',
      'The elementary charge (e)',
      'The Planck constant (h)',
      'The Boltzmann constant (k)'
    ],
    correctIndex: 2,
    explanation: 'The kilogram is defined by fixing the Planck constant h to exactly 6.626 070 15 × 10⁻³⁴ kg m² s⁻¹. This allows the kilogram to be realized anywhere in the universe via the Kibble balance and silicon sphere techniques without relying on a metal prototype.',
    distractorNotes: [
      'c anchors the metre (m).',
      'e anchors the ampere (A).',
      'k anchors the kelvin (K).'
    ]
  },
  {
    id: 'mcq-04',
    questionNumber: 4,
    question: 'Which of the following statements regarding the radian (rad) and steradian (sr) is scientifically accurate according to official BIPM classification?',
    options: [
      'They are the 8th and 9th SI base units, possessing independent physical dimensions.',
      'They are named dimensionless derived units possessing zero physical dimensions ([M⁰ L⁰ T⁰]).',
      'They are obsolete units that were eliminated from SI in 1995.',
      'They are coherent base units only applicable in astronomical coordinate frames.'
    ],
    correctIndex: 1,
    explanation: 'In 1995, the 20th CGPM resolved that the separate class of "supplementary units" was abolished, and radian (rad = m/m = 1) and steradian (sr = m²/m² = 1) are officially categorized as named dimensionless derived units.',
    distractorNotes: [
      'Option A is a common student trap; there are only 7 base units in SI.',
      'Option C is incorrect; they were not abolished, only reclassified as dimensionless derived units.',
      'Option D is false; they apply universally across geometry, optics, and electromagnetism.'
    ]
  },
  {
    id: 'mcq-05',
    questionNumber: 5,
    question: 'What is the coherent expression of the SI derived unit of electric resistance (the ohm, Ω) in terms of fundamental SI base units?',
    options: [
      'kg · m² · s⁻² · A⁻¹',
      'kg · m² · s⁻³ · A⁻²',
      'kg · m⁻¹ · s⁻³ · A²',
      'kg · m² · s⁻¹ · A⁻²'
    ],
    correctIndex: 1,
    explanation: 'Resistance R = P / I² = (kg m² s⁻³) / A² = kg · m² · s⁻³ · A⁻². Alternatively, R = V / I = (kg m² s⁻³ A⁻¹) / A = kg · m² · s⁻³ · A⁻².',
    distractorNotes: [
      'Option A corresponds to magnetic flux (weber, Wb).',
      'Option C is an inverted combination without physical meaning.',
      'Option D has an incorrect power of time (s⁻¹ instead of s⁻³).'
    ]
  },
  {
    id: 'mcq-06',
    questionNumber: 6,
    question: 'How many cubic millimetres (mm³) are contained in exactly one cubic metre (1 m³)?',
    options: [
      '10³ mm³',
      '10⁶ mm³',
      '10⁹ mm³',
      '10¹² mm³'
    ],
    correctIndex: 2,
    explanation: '1 m = 1000 mm = 10³ mm. Raising both sides to the third power: 1 m³ = (10³ mm)³ = 10⁹ mm³ (one billion cubic millimetres).',
    distractorNotes: [
      'Option A (10³) forgets to cube the prefix ratio and uses linear length.',
      'Option B (10⁶) squares the linear ratio (converting area, m² to mm²).',
      'Option D (10¹²) assumes a 10⁴ ratio.'
    ]
  },
  {
    id: 'mcq-07',
    questionNumber: 7,
    question: 'According to official BIPM guidelines for writing SI units, which of the following is written completely CORRECTLY?',
    options: [
      'The engine generated 45 kgs of thrust.',
      'The wavelength was measured as 632.8 nm.',
      'The temperature rose by 25° K.',
      'The vehicle speed was 120km/hr.'
    ],
    correctIndex: 1,
    explanation: '"632.8 nm" has a space between number and unit, correct lowercase prefix nano (n), lowercase metre (m), and no period or plural suffix.',
    distractorNotes: [
      'Option A adds a plural "s" to the symbol (kgs) and uses mass for thrust.',
      'Option C includes an illegal degree symbol with kelvin (°K instead of K).',
      'Option D lacks a space between 120 and km, and uses "hr" instead of official "h".'
    ]
  },
  {
    id: 'mcq-08',
    questionNumber: 8,
    question: 'A cryogenic laboratory cools a superconductor sample from -150 °C to -210 °C. What is the magnitude of this temperature drop expressed in kelvin?',
    options: [
      '60 K',
      '333.15 K',
      '-60 K',
      '213.15 K'
    ],
    correctIndex: 0,
    explanation: 'Temperature change magnitude |Δt| = |-210 - (-150)| = 60 °C. Because the size of 1 kelvin equals the size of 1 degree Celsius, the temperature drop in kelvin is identically 60 K.',
    distractorNotes: [
      'Option B mistakenly adds 273.15 to the temperature change: 60 + 273.15 = 333.15 K.',
      'Option C includes a negative sign when the question explicitly asked for the magnitude.',
      'Option D comes from computing 273.15 - 60.'
    ]
  },
  {
    id: 'mcq-09',
    questionNumber: 9,
    question: 'What defines a system of units as being "coherent"?',
    options: [
      'All unit conversions must use powers of 10 exclusively.',
      'The system is based on artifacts made of chemically inert platinum-iridium alloys.',
      'All derived units are formed by direct multiplication and division of base units with no numerical factor other than 1.',
      'All physical constants in the system have integer numerical values.'
    ],
    correctIndex: 2,
    explanation: 'A system of units is coherent if the equations relating derived units to base units contain only the proportionality factor 1 (e.g., 1 N = 1 kg · 1 m/s², 1 J = 1 N · 1 m). This ensures formulas need no arbitrary conversion factors.',
    distractorNotes: [
      'Option A defines decimal systems (metric), not coherence.',
      'Option B describes historical artifact standards.',
      'Option D is impossible since constants have irrational or diverse physical values.'
    ]
  },
  {
    id: 'mcq-10',
    questionNumber: 10,
    question: 'Which of the following units is an official prefixed SI unit, rather than an accepted non-SI unit?',
    options: [
      'Litre (L)',
      'Electronvolt (eV)',
      'Centimetre (cm)',
      'Tonne (t)'
    ],
    correctIndex: 2,
    explanation: 'Centimetre (cm) is formed by attaching the official SI prefix "centi-" (10⁻²) to the SI base unit "metre" (m). It is a bona fide prefixed SI unit. Litre, electronvolt, and tonne are non-SI units that are accepted for use with SI.',
    distractorNotes: [
      'Litre (1 dm³ = 10⁻³ m³) is a non-SI unit accepted for use with SI.',
      'Electronvolt (1.602 × 10⁻¹⁹ J) is an accepted non-SI energy unit.',
      'Tonne (1000 kg) is an accepted non-SI mass unit.'
    ]
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 14: 60-SECOND RECALL CHEAT SHEET & MASTERY CHECKLIST
// ─────────────────────────────────────────────────────────────────────────────
export const SIXTY_SECOND_RECALL = [
  { label: 'Fundamental Principle', value: 'Q = n · u (n ∝ 1/u; physical reality is invariant)' },
  { label: '7 Base Quantities & Units', value: 'Length (m), Mass (kg), Time (s), Current (A), Temperature (K), Amount (mol), Luminous Intensity (cd)' },
  { label: '2019 Defining Anchors', value: 'c (m), h (kg), Δν_Cs (s), e (A), k (K), N_A (mol), K_cd (cd) — all exact constants' },
  { label: 'Dimensionless Derived Units', value: 'Radian (rad = m/m = 1) & Steradian (sr = m²/m² = 1)' },
  { label: 'Key Derived Conversions', value: '1 N = kg·m·s⁻², 1 J = kg·m²·s⁻², 1 W = kg·m²·s⁻³, 1 Pa = kg·m⁻¹·s⁻², 1 V = kg·m²·s⁻³·A⁻¹, 1 Ω = kg·m²·s⁻³·A⁻²' },
  { label: 'Prefix Powers Golden Rule', value: '(1 cm)² = 10⁻⁴ m², (1 cm)³ = 10⁻⁶ m³, (1 mm)³ = 10⁻⁹ m³' },
  { label: 'Temperature Rule', value: 'Absolute: T(K) = t(°C) + 273.15; Interval: ΔT(K) = Δt(°C)' },
  { label: 'Density Multiplier', value: '1 g/cm³ = 1000 kg/m³; multiply by 1000 to convert g/cm³ → kg/m³' },
  { label: 'Symbol Golden Rules', value: 'No plurals (10 kg NOT 10 kgs); Space before unit (15 m NOT 15m); Lowercase full names (newton NOT Newton)' },
  { label: 'Non-SI Exact Standards', value: '1 L = 10⁻³ m³, 1 t = 10³ kg, 1 eV = 1.602 176 634 × 10⁻¹⁹ J (exact)' }
];

export const MASTERY_CHECKLIST_ITEMS = [
  'I can clearly explain the difference between a physical quantity and its measuring unit.',
  'I know all 7 SI base quantities, their base units, and their exact symbols.',
  'I understand how modern SI is anchored to 7 fundamental constants of nature (effective 2019).',
  'I know why radian and steradian are dimensionless derived units, not additional base units.',
  'I can deconstruct any derived unit (N, J, W, Pa, V, Ω, F, T) into fundamental base units (kg, m, s, A).',
  'I can convert between prefixed units and base units, correctly squaring and cubing area and volume factors.',
  'I know that for temperature intervals, ΔT in kelvin is strictly equal to Δt in Celsius.',
  'I can spot and correct all 10 common SI symbol, spacing, and capitalization violations.'
];
