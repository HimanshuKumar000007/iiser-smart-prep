// =======================================================================
// IISER SmartPrep — Chapter 01: Some Basic Concepts of Chemistry
// Premium Formula Vault Data Repository
// Chemistry • NCERT Class 11 Chapter 01 • IISER IAT 2026 Core Syllabus
// =======================================================================

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface VaultEntry {
  id: string;
  chapterId: number;
  moduleId: number;
  category: string;
  title: string;
  latex: string;
  description: string;
  variables: FormulaVariable[];
  validity?: string[];
  examApplication: string;
  iiserTips?: string;
  commonTrap?: string;
  crossRefs: string[];
  isHighYield: boolean;
}

export interface SyllabusModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  cardCount: number;
  icon: string;
  accent: string;
}

export interface ExamInsight {
  id: string;
  category: string;
  severity: 'critical' | 'high' | 'medium';
  title: string;
  description: string;
  wrongAssumption: string;
  correctRule: string;
  trapScenario: string;
}

export interface VerifiedTestCase {
  id: string;
  title: string;
  module: string;
  given: string;
  formula: string;
  calculation: string;
  result: string;
  unit: string;
  keyTakeaway: string;
}

export interface MasterReferenceTable {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
  keyTakeaway: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'm01',
    number: 1,
    title: 'Matter and Its Nature',
    shortTitle: 'Matter & Nature',
    cardCount: 3,
    icon: 'Layers',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: "Dalton's Theory, Atoms, Molecules & Compounds",
    shortTitle: "Dalton & Entities",
    cardCount: 4,
    icon: 'Atom',
    accent: 'amber',
  },
  {
    id: 'm03',
    number: 3,
    title: 'Laws of Chemical Combination',
    shortTitle: 'Combination Laws',
    cardCount: 5,
    icon: 'Scale',
    accent: 'emerald',
  },
  {
    id: 'm04',
    number: 4,
    title: 'Atomic and Molecular Masses',
    shortTitle: 'Atomic Masses',
    cardCount: 5,
    icon: 'Cpu',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Mole Concept and Molar Mass',
    shortTitle: 'Mole Concept',
    cardCount: 8,
    icon: 'Sigma',
    accent: 'cyan',
  },
  {
    id: 'm06',
    number: 6,
    title: 'Percentage Composition & Purity',
    shortTitle: '% Composition',
    cardCount: 4,
    icon: 'Sliders',
    accent: 'amber',
  },
  {
    id: 'm07',
    number: 7,
    title: 'Empirical and Molecular Formulae',
    shortTitle: 'Chemical Formulae',
    cardCount: 4,
    icon: 'Sparkles',
    accent: 'emerald',
  },
  {
    id: 'm08',
    number: 8,
    title: 'Chemical Equations & Gas Reactions',
    shortTitle: 'Equations',
    cardCount: 3,
    icon: 'Activity',
    accent: 'purple',
  },
  {
    id: 'm09',
    number: 9,
    title: 'Stoichiometry & Limiting Reagent',
    shortTitle: 'Stoichiometry',
    cardCount: 8,
    icon: 'Zap',
    accent: 'rose',
  },
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 01: MATTER AND ITS NATURE
  // =====================================================================
  {
    id: 'f-01',
    chapterId: 1,
    moduleId: 1,
    category: 'Matter and Its Nature',
    title: 'Classification of Matter & Purity Criterion',
    latex: String.raw`\text{Matter} = \underbrace{\text{Pure Substances}}_{\text{Elements, Compounds}} \;\oplus\; \underbrace{\text{Mixtures}}_{\text{Homogeneous, Heterogeneous}}`,
    description:
      'Macroscopic matter splits into pure substances (invariant chemical composition, sharp melting/boiling point, separable only by chemical reactions) and mixtures (variable composition separable by physical techniques).',
    variables: [
      { symbol: String.raw`\text{Element}`, meaning: String.raw`Single atomic number $Z$ species ($\ce{He, O2, P4, S8}$)`, unit: 'Pure Substance' },
      { symbol: String.raw`\text{Compound}`, meaning: String.raw`Two+ elements chemically bonded in fixed ratio ($\ce{H2O, NaCl}$)`, unit: 'Pure Substance' },
      { symbol: String.raw`\text{Mixture}`, meaning: 'Physical blend (air, brass, brine, colloids) with variable composition', unit: 'Impure Phase' },
    ],
    validity: [
      'Allotropes of the same element (diamond, graphite, $\\ce{C60}$; or $\\ce{O2}$ vs $\\ce{O3}$) remain pure elements, not compounds.',
      'Uniform optical appearance alone does NOT guarantee a pure substance (brine, clean air, and brass are homogeneous solutions/mixtures).',
    ],
    examApplication:
      'Frequently tested in IISER IAT conceptual assertion-reason questions distinguishing homogeneous alloys/solutions from fixed-stoichiometry compounds.',
    iiserTips:
      'Test sharpness of boiling/melting point: pure liquids boil at one constant $T$; mixtures boil over a temperature range (except azeotropes).',
    commonTrap:
      'Classifying clear aqueous $\\ce{NaCl}$ solution or stainless steel alloy as a pure compound merely because it looks single-phase.',
    crossRefs: ['Module 1', 'Formula 4', 'Formula 5'],
    isHighYield: true,
  },
  {
    id: 'f-02',
    chapterId: 1,
    moduleId: 1,
    category: 'Matter and Its Nature',
    title: 'Mass Density & Specific Gravity Conversion',
    latex: String.raw`d = \frac{m}{V}, \qquad 1\,\mathrm{g\,cm^{-3}} = 1\,\mathrm{g\,mL^{-1}} = 1000\,\mathrm{kg\,m^{-3}}`,
    description:
      'Links macroscopic sample volume ($V$) of liquids or solids directly to sample mass ($m$) prior to mole conversion ($n = dV/M$).',
    variables: [
      { symbol: 'd', meaning: 'Mass density of solid, liquid, or gas', unit: String.raw`\mathrm{g\,mL^{-1}} / \mathrm{kg\,m^{-3}}` },
      { symbol: 'm', meaning: 'Sample mass', unit: String.raw`\mathrm{g} / \mathrm{kg}` },
      { symbol: 'V', meaning: 'Sample volume ($1\\text{ mL} = 1\\text{ cm}^3$)', unit: String.raw`\mathrm{mL} / \mathrm{L}` },
    ],
    validity: [
      'Specific gravity is dimensionless: $\\text{SG} = d_{\\text{substance}} / d_{\\ce{H2O},\\,4^\\circ\\text{C}}$.',
      'Always verify whether density refers to a pure liquid reagent ($d_{\\text{solution}}$) when given $\\%w/w$.',
    ],
    examApplication:
      'Converting liquid ethanol/water/acid volumes in $\\text{mL}$ into grams before calculating molarity, number of molecules, or stoichiometric yield.',
    iiserTips:
      'For liquid water at $4^\\circ\\text{C}$ ($d = 1.0\\text{ g mL}^{-1}$), $1\\text{ L} = 1000\\text{ g} \\implies n = 1000/18 = 55.55\\text{ mol}$, giving pure water a molarity of $55.55\\text{ M}$.',
    commonTrap:
      'Using ideal-gas molar volume $22.4\\text{ L mol}^{-1}$ on liquid volumes instead of converting volume to mass using $m = dV$.',
    crossRefs: ['Module 1', 'Formula 15', 'Formula 43'],
    isHighYield: true,
  },
  {
    id: 'f-03',
    chapterId: 1,
    moduleId: 1,
    category: 'Matter and Its Nature',
    title: 'Temperature Scale Conversions (Kelvin, Celsius, Fahrenheit)',
    latex: String.raw`T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273.15, \qquad t(^\circ\mathrm{F}) = \frac{9}{5} t(^\circ\mathrm{C}) + 32`,
    description:
      'Exact thermodynamic Kelvin shift and Fahrenheit linear mapping used across ideal-gas calculations, STP definitions, and calorimetry.',
    variables: [
      { symbol: String.raw`T(\mathrm{K})`, meaning: 'Absolute thermodynamic temperature (SI unit)', unit: 'K' },
      { symbol: String.raw`t(^\circ\mathrm{C})`, meaning: 'Celsius temperature ($0^\\circ\\text{C} = 273.15\\text{ K}$)', unit: '°C' },
      { symbol: String.raw`t(^\circ\mathrm{F})`, meaning: 'Fahrenheit temperature', unit: '°F' },
    ],
    validity: [
      'Ideal-gas equations ($PV = nRT$) and Charles/Avogadro proportionality strictly require absolute Kelvin $T$, never Celsius.',
      'Interval differences satisfy $\\Delta T(\\mathrm{K}) = \\Delta t(^\\circ\\mathrm{C}) = \\frac{5}{9} \\Delta t(^\\circ\\mathrm{F})$.',
    ],
    examApplication:
      'Quickly converting ambient lab temperatures ($27^\\circ\\text{C} = 300.15\\text{ K} \\approx 300\\text{ K}$) before substituting into $PV = nRT$.',
    iiserTips:
      'At $-40^\\circ$, the Celsius and Fahrenheit readings coincide: $-40^\\circ\\text{C} = -40^\\circ\\text{F}$.',
    commonTrap:
      'Substituting $t(^\\circ\\text{C})$ directly into gas laws (e.g., claiming doubling $10^\\circ\\text{C}$ to $20^\\circ\\text{C}$ doubles gas volume).',
    crossRefs: ['Module 1', 'Formula 17'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 02: DALTON'S THEORY, ATOMS, MOLECULES & COMPOUNDS
  // =====================================================================
  {
    id: 'f-04',
    chapterId: 1,
    moduleId: 2,
    category: "Dalton's Theory, Atoms, Molecules & Compounds",
    title: "Dalton's Conservation of Elemental Atomic Counts",
    latex: String.raw`N_{\text{atoms}}(X)_{\text{reactants}} = N_{\text{atoms}}(X)_{\text{products}} \quad \forall \text{ elements } X`,
    description:
      'In every chemical reaction (non-nuclear), atoms are neither created nor destroyed nor transmuted; they merely rearrange bonds in whole-number ratios.',
    variables: [
      { symbol: String.raw`N_{\text{atoms}}(X)`, meaning: 'Total count (or moles) of atoms of element $X$', unit: 'Count / mol' },
    ],
    validity: [
      'Strictly valid across all chemical reactions; only nuclear fission/fusion/decay alters nuclear proton count $Z$.',
      'Explains Lavoisier Mass Conservation, Proust Definite Proportions, and Dalton Multiple Proportions simultaneously.',
    ],
    examApplication:
      'Foundation of balancing chemical equations and the Principle of Atom Conservation (POAC) in multi-step industrial problems.',
    iiserTips:
      'Even if the number of molecules changes (e.g., $\\ce{N2 + 3H2 -> 2NH3}$ drops 4 mol molecules to 2 mol), total N atoms and H atoms remain strictly invariant!',
    commonTrap:
      'Claiming "total number of moles/molecules is conserved" in a chemical reaction; only ATOMS (and total mass) are conserved, not molecules.',
    crossRefs: ['Module 2', 'Formula 8', 'Formula 40'],
    isHighYield: true,
  },
  {
    id: 'f-05',
    chapterId: 1,
    moduleId: 2,
    category: "Dalton's Theory, Atoms, Molecules & Compounds",
    title: 'Nuclide Notation & Subatomic Particle Counts',
    latex: String.raw`{}^{A}_{Z}\mathrm{X}^{q} \implies p^+ = Z, \quad n^0 = A - Z, \quad e^- = Z - q`,
    description:
      'Determines exact numbers of protons ($Z$), neutrons ($A - Z$), and electrons ($Z - q$) inside any neutral atom, monoatomic cation ($q > 0$), or anion ($q < 0$).',
    variables: [
      { symbol: 'Z', meaning: 'Atomic number (protons; defines elemental identity)', unit: 'Integer' },
      { symbol: 'A', meaning: 'Mass number (total nucleons $= p^+ + n^0$)', unit: 'Integer' },
      { symbol: 'q', meaning: 'Net ionic charge with sign (e.g. $+2, -3$)', unit: 'Elementary charges $e$' },
    ],
    validity: [
      'Modern revision to Dalton: element identity depends ONLY on proton count $Z$, NOT atomic mass number $A$.',
      'For polyatomic ions (e.g. $\\ce{NH4^+}$, $\\ce{SO4^{2-}}$), sum $Z$ across all atoms before subtracting algebraic charge $q$.',
    ],
    examApplication:
      'IISER IAT questions counting total electrons/neutrons in $1\\text{ mol}$ of polyatomic ions (like $\\ce{CH4}, \\ce{NH4^+}, \\ce{PO4^{3-}}$).',
    iiserTips:
      'Negative charge ($q = -2$) adds electrons: $e^- = Z - (-2) = Z + 2$. Never forget the double negative!',
    commonTrap:
      'Subtracting positive number when calculating electrons of anions, or assuming isotopes must differ in proton number $Z$.',
    crossRefs: ['Module 2', 'Formula 7', 'Formula 19'],
    isHighYield: true,
  },
  {
    id: 'f-06',
    chapterId: 1,
    moduleId: 2,
    category: "Dalton's Theory, Atoms, Molecules & Compounds",
    title: 'Molecular Atomicity & Bracket Subscript Expansion',
    latex: String.raw`\text{Atomicity} = \sum_{j} n_j, \qquad N_{\text{atoms}} = \nu_{\text{coeff}} \times \sum_j n_j`,
    description:
      'Atomicity counts total bonded atoms inside one discrete molecule or formula unit. Leading stoichiometric coefficients multiply every atom inside, whereas subscripts bind only the immediately preceding atom or parenthesized group.',
    variables: [
      { symbol: 'n_j', meaning: 'Cumulative count of atom $j$ in formula unit', unit: 'Integer' },
      { symbol: String.raw`\nu_{\text{coeff}}`, meaning: 'Leading stoichiometric coefficient or hydrate multiplier', unit: 'Scalar multiplier' },
    ],
    validity: [
      'Applies to homonuclear elemental molecules ($\\ce{O2}=2, \\ce{O3}=3, \\ce{P4}=4, \\ce{S8}=8$) as well as polyatomic compounds.',
      'Ionic solids like $\\ce{NaCl}$ or $\\ce{Al2(SO4)3}$ form continuous lattices represented by formula units rather than isolated molecules.',
    ],
    examApplication:
      'Calculating total atom count in nested/hydrated formulae like $2\\,\\ce{Al2(SO4)3}$ ($2 \\times 17 = 34$ atoms) or $\\ce{CuSO4.5H2O}$ ($1+1+4+5\\times 3 = 21$ atoms).',
    iiserTips:
      'Distinguish Co (Cobalt element) vs CO (Carbon monoxide compound); capitalization changes chemical identity completely!',
    commonTrap:
      'Multiplying the central atom by a trailing parenthesized subscript (e.g., reading $\\ce{Al2(SO4)3}$ as having $3$ Al atoms) or forgetting the $\\cdot 5\\ce{H2O}$ oxygen atoms.',
    crossRefs: ['Module 2', 'Formula 14', 'Formula 19'],
    isHighYield: true,
  },
  {
    id: 'f-07',
    chapterId: 1,
    moduleId: 2,
    category: "Dalton's Theory, Atoms, Molecules & Compounds",
    title: 'Isotopes, Isobars, Isotones & Isoelectronic Relations',
    latex: String.raw`\text{Isotopes: } Z_1 = Z_2 \; (A_1 \ne A_2), \quad \text{Isobars: } A_1 = A_2 \; (Z_1 \ne Z_2), \quad \text{Isotones: } (A_1 - Z_1) = (A_2 - Z_2)`,
    description:
      'Nuclear and electronic classifications that refined Dalton\'s 1808 atomic postulates into modern atomic theory.',
    variables: [
      { symbol: 'Z', meaning: 'Proton number', unit: 'Integer' },
      { symbol: 'A - Z', meaning: 'Neutron count $N$', unit: 'Integer' },
      { symbol: 'e^-', meaning: 'Total electron count (identical for isoelectronic species)', unit: 'Integer' },
    ],
    validity: [
      'Isotopes share nearly identical chemical reactivity because they possess the same electron configuration ($Z$).',
      'Isobars ($^{40}_{18}\\text{Ar}, {}^{40}_{20}\\text{Ca}$) have completely different chemical properties despite equal nucleon count $A$.',
    ],
    examApplication:
      'Identifying isoelectronic series ($\\ce{N^{3-}, O^{2-}, F^-, Ne, Na^+, Mg^{2+}, Al^{3+}}$ all with $10\\,e^-$; or $\\ce{CO, N2, CN^-, NO^+}$ with $14\\,e^-$).',
    iiserTips:
      'Mnemonic: Iso-**p**es (same **p**rotons), Iso-**b**ars (same mass **b**ulk $A$), Isoto-**n**-es (same **n**eutrons $A - Z$).',
    commonTrap:
      'Thinking isobars share identical chemical properties, or forgetting to include neutrons when checking heavy-water isotope shifts.',
    crossRefs: ['Module 2', 'Formula 5', 'Formula 13'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 03: LAWS OF CHEMICAL COMBINATION
  // =====================================================================
  {
    id: 'f-08',
    chapterId: 1,
    moduleId: 3,
    category: 'Laws of Chemical Combination',
    title: 'Law of Conservation of Mass (Lavoisier)',
    latex: String.raw`\sum m_{\text{initial}} = \sum m_{\text{final}} \implies \sum m_{\text{reactants consumed}} = \sum m_{\text{products formed}} + m_{\text{gas escaped}}`,
    description:
      'In any chemical or physical change inside a closed isolated vessel, total matter mass remains strictly invariant before and after transformation.',
    variables: [
      { symbol: String.raw`m_{\text{reactants consumed}}`, meaning: 'Only mass that actually reacts (exclude unreacted excess)', unit: 'g' },
      { symbol: String.raw`m_{\text{products formed}}`, meaning: 'Mass of solid, liquid & aqueous products captured', unit: 'g' },
      { symbol: String.raw`m_{\text{gas escaped}}`, meaning: 'Gaseous product lost if system is open to air', unit: 'g' },
    ],
    validity: [
      'Requires a closed system (or accounting for buoyant/escaped gas). Fails only in high-energy nuclear reactions via $\\Delta E = \\Delta m c^2$.',
    ],
    examApplication:
      'Calculating mass of escaped $\\ce{CO2}$ when $\\ce{CaCO3}$ is heated in an open crucible or finding unknown precipitate mass.',
    iiserTips:
      'Note: If unreacted excess reagent remains mixed with products, include excess mass on BOTH sides, or apply conservation strictly to REACTED masses.',
    commonTrap:
      'Claiming wood burning or rusting iron violates Conservation of Mass because the solid residue mass changes in an open pan.',
    crossRefs: ['Module 3', 'Formula 4', 'Formula 36'],
    isHighYield: true,
  },
  {
    id: 'f-09',
    chapterId: 1,
    moduleId: 3,
    category: 'Laws of Chemical Combination',
    title: 'Law of Definite / Constant Proportions (Proust)',
    latex: String.raw`\frac{m_A}{m_B} = \frac{\nu_A A_A}{\nu_B A_B} = \text{constant (for any pure sample of compound } \ce{A_{\nu_A}B_{\nu_B}}\text{)}`,
    description:
      'A pure chemical compound always contains the exact same elements combined together in a fixed mass ratio regardless of geographic origin or synthetic route.',
    variables: [
      { symbol: String.raw`m_A / m_B`, meaning: 'Combining mass ratio of elements $A$ and $B$', unit: 'Dimensionless ratio' },
      { symbol: String.raw`\nu_A, \nu_B`, meaning: 'Stoichiometric formula subscripts', unit: 'Integers' },
    ],
    validity: [
      'Holds strictly for pure stoichiometric compounds with uniform natural isotopic abundance.',
      'Does NOT hold for mixtures, variable-composition non-stoichiometric berthollides (e.g., $\\ce{Fe_{0.95}O}$), or artificially enriched isotopes ($\\ce{D2O}$ vs $\\ce{H2O}$).',
    ],
    examApplication:
      'Verifying purity from $\\ce{CuCO3}$ synthetic vs natural mass percentages or predicting fixed reactant consumption.',
    iiserTips:
      'Pure $\\ce{H2O}$ always has $1:8$ H:O mass ratio; pure $\\ce{CO2}$ always has $12:32 = 3:8$ C:O mass ratio.',
    commonTrap:
      'Applying definite mass ratio $1:8$ to heavy water $\\ce{D2O}$ (where $D=2$, giving $4:16 = 1:4$) — atomic count ratio ($2:1$) is more fundamental than mass ratio.',
    crossRefs: ['Module 3', 'Formula 25'],
    isHighYield: true,
  },
  {
    id: 'f-10',
    chapterId: 1,
    moduleId: 3,
    category: 'Laws of Chemical Combination',
    title: 'Law of Multiple Proportions (Dalton)',
    latex: String.raw`\text{For fixed } m_A: \qquad \left(\frac{m_B}{m_A}\right)_{\text{Compound 1}} : \left(\frac{m_B}{m_A}\right)_{\text{Compound 2}} = p : q \in \mathbb{Z}^+`,
    description:
      'When two elements combine to form two or more binary compounds, the masses of element $B$ combining with a FIXED mass of element $A$ bear a simple whole-number ratio.',
    variables: [
      { symbol: String.raw`(m_B/m_A)_i`, meaning: 'Mass of $B$ per $1\\text{ g}$ (or $1\\text{ mol}$) of $A$ in compound $i$', unit: 'Mass ratio' },
      { symbol: 'p : q', meaning: 'Small positive integers (e.g. $1:2$ in $\\ce{CO}$ vs $\\ce{CO2}$)', unit: 'Integer ratio' },
    ],
    validity: [
      'Strictly compares two or more compounds formed exclusively from the SAME two elements (e.g., $\\ce{N2O, NO, N2O3, NO2, N2O5}$).',
    ],
    examApplication:
      'Classic IISER IAT data-normalization problems: given $\\text{\\%O}$ in two metal oxides, compute mass of oxygen per $1\\text{ g}$ of metal and test integer ratio.',
    iiserTips:
      String.raw`Fastest method for data tables: calculate $\frac{\text{\%} B_1}{\text{\%} A_1} \div \frac{\text{\%} B_2}{\text{\%} A_2}$ directly; it must simplify to a small fraction like $1/2$, $2/3$, or $3/4$!`,
    commonTrap:
      'Comparing raw mass percentages directly without normalizing element $A$ to a fixed mass, OR checking Multiple Proportions across three different elements (like $\\ce{H2O, CO2, CH4}$).',
    crossRefs: ['Module 3', 'Formula 11'],
    isHighYield: true,
  },
  {
    id: 'f-11',
    chapterId: 1,
    moduleId: 3,
    category: 'Laws of Chemical Combination',
    title: 'Gay-Lussac Law of Gaseous Volumes & Avogadro Law',
    latex: String.raw`V_A : V_B : V_C = \nu_A : \nu_B : \nu_C \quad \text{and} \quad V \propto n \implies \frac{V_1}{n_1} = \frac{V_2}{n_2} \quad (\text{constant } T, P)`,
    description:
      'Gay-Lussac states reacting gases and gaseous products combine in simple integer volume ratios at constant $T, P$. Avogadro explains this microscopically: equal volumes of all ideal gases at identical $T, P$ hold equal numbers of molecules ($V \\propto n$).',
    variables: [
      { symbol: 'V_i', meaning: 'Gas volume reacted or produced at identical $T, P$', unit: String.raw`\mathrm{mL} / \mathrm{L}` },
      { symbol: 'n_i', meaning: 'Moles of gas molecules', unit: 'mol' },
      { symbol: String.raw`\nu_i`, meaning: 'Balanced stoichiometric coefficients', unit: 'Integers' },
    ],
    validity: [
      'Holds strictly ONLY for gases under identical $T$ and $P$ (never apply volume proportionality to solid reactants or condensed liquid products!).',
    ],
    examApplication:
      'Deducing unknown molecular formula of a gaseous oxide or hydrocarbon using volume contraction in eudiometry.',
    iiserTips:
      'In $\\ce{2H2(g) + O2(g) -> 2H2O}$, the $2:1:2$ volume ratio holds ONLY when water is steam ($T > 100^\\circ\\text{C}$); if cooled to $25^\\circ\\text{C}$, liquid $\\ce{H2O}$ has negligible volume!',
    commonTrap:
      'Assuming equal gas volumes at equal $T, P$ also have equal TOTAL ATOMS (wrong: $1\\text{ L } \\ce{O2}$ has $2N$, $1\\text{ L } \\ce{O3}$ has $3N$) or equal mass.',
    crossRefs: ['Module 3', 'Formula 17', 'Formula 34'],
    isHighYield: true,
  },
  {
    id: 'f-12',
    chapterId: 1,
    moduleId: 3,
    category: 'Laws of Chemical Combination',
    title: 'Law of Reciprocal Proportions (Richter Extension)',
    latex: String.raw`\text{Ratio in } \ce{A-B} \text{ combining with fixed } C \implies \left(\frac{m_A}{m_C}\right) : \left(\frac{m_B}{m_C}\right) = k \cdot \left(\frac{m_A}{m_B}\right)_{\text{in } \ce{AB}}, \quad k \in \mathbb{Q}^+`,
    description:
      'When two elements $A$ and $B$ combine separately with a fixed mass of a third element $C$, the ratio in which they do so is either identical to or a simple integer multiple of the ratio in which $A$ and $B$ combine directly with each other.',
    variables: [
      { symbol: String.raw`m_A, m_B`, meaning: 'Masses uniting with a fixed mass of third element $C$', unit: 'g' },
      { symbol: 'k', meaning: 'Simple rational multiplier ($1, 2, 1/2, \\dots$)', unit: 'Dimensionless' },
    ],
    validity: [
      'Classic triad example: $\\ce{C, H, O}$ via $\\ce{CH4}$ ($12\\text{ g C}:4\\text{ g H}$), $\\ce{CO2}$ ($12\\text{ g C}:32\\text{ g O}$) giving $\\text{H}:\\text{O} = 4:32 = 1:8$, matching $\\ce{H2O}$.',
    ],
    examApplication:
      String.raw`Identifying which chemical combination law governs a dataset involving three mutually reacting elements ($\ce{H2S, SO2, H2O}$).`,
    iiserTips:
      'Look for THREE distinct elements forming three binary compounds in the question prompt — that is the unique signature of Reciprocal Proportions!',
    commonTrap:
      'Confusing 3-element Reciprocal Proportions with 2-element Multiple Proportions.',
    crossRefs: ['Module 3', 'Formula 10'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 04: ATOMIC AND MOLECULAR MASSES
  // =====================================================================
  {
    id: 'f-13',
    chapterId: 1,
    moduleId: 4,
    category: 'Atomic and Molecular Masses',
    title: 'Unified Atomic Mass Unit ($1\\,\\mathrm{u}$) & Avogadro Link',
    latex: String.raw`1\,\mathrm{u} = \frac{1}{12} m\bigl({}^{12}\mathrm{C}\text{ atom}\bigr) \approx 1.66054 \times 10^{-27}\,\mathrm{kg} = 1.66054 \times 10^{-24}\,\mathrm{g} \approx \frac{1\,\mathrm{g}}{N_A}`,
    description:
      String.raw`Defines the Dalton ($\mathrm{u}$ / $\mathrm{Da}$ / $\mathrm{amu}$) on the IUPAC carbon-12 scale so that 1 mole of $^{12}\mathrm{C}$ weighs $12\text{ g}$ closely matching $N_A$ particles.`,
    variables: [
      { symbol: String.raw`1\,\mathrm{u}`, meaning: 'Unified atomic mass unit (1 Dalton)', unit: 'kg / g' },
      { symbol: String.raw`m({}^{12}\mathrm{C})`, meaning: 'Absolute mass of one unbound neutral carbon-12 atom', unit: String.raw`1.99265 \times 10^{-23}\,\mathrm{g}` },
    ],
    validity: [
      'Applies uniformly to electrons, protons, neutrons, atoms, and molecules.',
    ],
    examApplication:
      'High-yield conceptual & quantitative link: if an exam defines $1\\text{ amu}$ on a hypothetical scale (say $1/6$th or $1/24$th of ${}^{12}\\text{C}$), use the ratio to scale relative atomic weights.',
    iiserTips:
      'Scale Redefinition Rule: Changing the amu fraction (e.g., from $1/12$ to $1/6$) doubles the unit size, so RELATIVE atomic masses halve, yet the ACTUAL physical mass of 1 atom in grams remains completely unchanged!',
    commonTrap:
      'Claiming the actual mass of an atom in grams or $\\text{kg}$ changes if chemists redefine $1\\text{ u}$. Only relative numeric values change!',
    crossRefs: ['Module 4', 'Formula 14', 'Formula 21'],
    isHighYield: true,
  },
  {
    id: 'f-14',
    chapterId: 1,
    moduleId: 4,
    category: 'Atomic and Molecular Masses',
    title: 'Relative Atomic Mass ($A_r$) vs. Atomic Mass vs. Molar Mass',
    latex: String.raw`A_r = \frac{m_{\text{atom}}}{1\,\mathrm{u}} \quad (\text{dimensionless}); \qquad m_{\text{atom}} = A_r\,\mathrm{u}; \qquad M = A_r\,\mathrm{g\,mol^{-1}}`,
    description:
      'Distinguishes the four related mass quantities of an element: dimensionless relative ratio ($A_r$), mass of 1 atom in Daltons ($\\mathrm{u}$), physical mass of 1 atom in grams ($M/N_A$), and molar mass of $1\\text{ mol}$ ($\\mathrm{g\,mol^{-1}}$).',
    variables: [
      { symbol: 'A_r', meaning: 'Relative atomic mass (pure number, zero units)', unit: 'Dimensionless' },
      { symbol: String.raw`M`, meaning: 'Molar mass (mass of $N_A$ atoms)', unit: String.raw`\mathrm{g\,mol^{-1}}` },
    ],
    validity: [
      'After the 2019 SI redefinition of $N_A$, $1\\text{ mol}$ of ${}^{12}\\text{C}$ equals $12.000\\text{ g}$ to well over $9$ significant figures.',
    ],
    examApplication:
      'Exam multiple-choice traps comparing "atomic weight $= 16$", "$16\\text{ u}$", "$16\\text{ g}$", and "$16/N_A\\text{ g}$".',
    iiserTips:
      'Think scale: $1\\text{ single atom} \\sim 10^{-23}\\text{ g}$ (measured in $\\mathrm{u}$); $1\\text{ mole of atoms} \\sim 10^1\\text{ g}$ (measured in $\\mathrm{g\\,mol^{-1}}$).',
    commonTrap:
      'Writing "mass of 1 oxygen atom is $16\\text{ g}$" instead of $16\\text{ u}$ ($16/N_A\\text{ g} \\approx 2.66 \\times 10^{-23}\\text{ g}$).',
    crossRefs: ['Module 4', 'Formula 13', 'Formula 21'],
    isHighYield: true,
  },
  {
    id: 'f-15',
    chapterId: 1,
    moduleId: 4,
    category: 'Atomic and Molecular Masses',
    title: 'Isotope-Weighted Average Atomic Mass',
    latex: String.raw`\bar{A} = \sum_{i=1}^{k} f_i \, m_i = \frac{\sum_{i=1}^{k} (\%_i \cdot m_i)}{100}, \qquad \sum_{i=1}^{k} f_i = 1`,
    description:
      'Calculates naturally observed fractional atomic weights (such as $\\text{Cl} = 35.45\\text{ u}$ or $\\text{B} = 10.81\\text{ u}$) by weighting exact isotopic masses by fractional natural abundances.',
    variables: [
      { symbol: 'f_i', meaning: 'Fractional mole/atom-count abundance ($\\text{\\%}_i / 100$)', unit: 'Dimensionless' },
      { symbol: 'm_i', meaning: 'Exact isotopic atomic mass of isotope $i$', unit: String.raw`\mathrm{u}` },
    ],
    validity: [
      'Abundances $f_i$ represent fraction by NUMBER OF ATOMS / MOLE FRACTION, not mass fraction.',
      'Normalizing constraint $\\sum f_i = 1$ ($\\% = 100\\%$) must always hold.',
    ],
    examApplication:
      'Finding natural average mass of Cl, Mg, Ne, or reversing to solve isotopic abundance percentages from a given $\\bar{A}$.',
    iiserTips:
      '2-Isotope One-Line Shortcut: $f_{\\text{heavy}} = \\frac{\\bar{A} - m_{\\text{light}}}{m_{\\text{heavy}} - m_{\\text{light}}}$. For Boron ($m_1=10, m_2=11, \\bar{A}=10.8$): $f_2 = (10.8 - 10)/(11 - 10) = 0.80 = 80\\%$!',
    commonTrap:
      'Taking a flat unweighted arithmetic mean $(m_1 + m_2)/2$ or mistaking mole-fraction isotope abundance for mass fraction.',
    crossRefs: ['Module 4', 'Formula 16', 'Formula 24'],
    isHighYield: true,
  },
  {
    id: 'f-16',
    chapterId: 1,
    moduleId: 4,
    category: 'Atomic and Molecular Masses',
    title: '2-Isotope Reverse Abundance Exact Formula',
    latex: String.raw`\%_{\text{light}} = \frac{m_{\text{heavy}} - \bar{A}}{m_{\text{heavy}} - m_{\text{light}}} \times 100, \qquad \%_{\text{heavy}} = \frac{\bar{A} - m_{\text{light}}}{m_{\text{heavy}} - m_{\text{light}}} \times 100`,
    description:
      'Rapid lever-rule formula yielding exact percentage natural abundances of two isotopes directly from their atomic masses and the observed periodic-table average.',
    variables: [
      { symbol: String.raw`\bar{A}`, meaning: 'Observed average atomic mass ($m_{\\text{light}} \\le \\bar{A} \\le m_{\\text{heavy}}$)', unit: String.raw`\mathrm{u}` },
    ],
    validity: [
      'Requires strictly two dominant natural isotopes ($f_1 + f_2 = 1$).',
    ],
    examApplication:
      'Solves Chlorine (${}^{35}\\text{Cl}, {}^{37}\\text{Cl}$, $\\bar{A} = 35.5 \\implies 75\\% : 25\\%$) and Boron (${}^{10}\\text{B}, {}^{11}\\text{B}$) IISER questions in under 15 seconds.',
    iiserTips:
      'Think lever-arm rule: $\\bar{A}$ always sits closer to the more abundant isotope!',
    commonTrap:
      'Swapping the numerator difference so that the smaller-distance isotope receives the smaller abundance instead of the larger.',
    crossRefs: ['Module 4', 'Formula 15'],
    isHighYield: true,
  },
  {
    id: 'f-17',
    chapterId: 1,
    moduleId: 4,
    category: 'Atomic and Molecular Masses',
    title: 'Molecular Mass, Ionic Formula Mass & Hydrate Summation',
    latex: String.raw`M_{\text{entity}} = \sum_{j} n_j A_j, \qquad M_{\text{hydrate}} = M_{\text{anhydrous salt}} + 18.0\,x`,
    description:
      'Sums atomic masses across all constituent atoms respecting nested parentheses and hydrate water molecules ($\\cdot x\\ce{H2O}$). Discrete covalent species use molecular mass; ionic network lattices use formula-unit mass.',
    variables: [
      { symbol: 'n_j', meaning: 'Total stoichiometric count of element $j$ inside formula unit', unit: 'Integer' },
      { symbol: 'A_j', meaning: 'Atomic mass of element $j$', unit: String.raw`\mathrm{u} / \mathrm{g\,mol^{-1}}` },
      { symbol: 'x', meaning: 'Crystallization water count ($M_{\\ce{H2O}} = 18$)', unit: 'Integer' },
    ],
    validity: [
      'Must multiply subscripts inside parentheses by the outer subscript (e.g., $\\ce{Al2(SO4)3} \\implies 2\\text{Al} + 3\\text{S} + 12\\text{O} = 342\\text{ u}$).',
    ],
    examApplication:
      'Blue vitriol $\\ce{CuSO4.5H2O} = 159.5 + 90 = 249.5\\text{ u}$, Mohr salt $\\ce{FeSO4.(NH4)2SO4.6H2O} = 392\\text{ u}$, Glucose $= 180\\text{ u}$.',
    iiserTips:
      'Memorize benchmark masses: $\\ce{H2O}=18, \\ce{NH3}=17, \\ce{CO2}=44, \\ce{NaOH}=40, \\ce{NaCl}=58.5, \\ce{H2SO4}=98, \\ce{CaCO3}=100, \\text{Glucose}=180, \\text{Sucrose}=342$.',
    commonTrap:
      'Ignoring outer bracket multipliers or multiplying ONLY water hydrogen while ignoring the water oxygen in hydrates.',
    crossRefs: ['Module 4', 'Formula 6', 'Formula 27'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 05: MOLE CONCEPT AND MOLAR MASS
  // =====================================================================
  {
    id: 'f-18',
    chapterId: 1,
    moduleId: 5,
    category: 'Mole Concept and Molar Mass',
    title: 'Avogadro Constant & Specified Entity Counting',
    latex: String.raw`n = \frac{N}{N_A} \iff N = n N_A, \qquad N_A = 6.02214076 \times 10^{23}\,\mathrm{mol^{-1}}`,
    description:
      'Exact 2019 SI definition of the mole as a pure counting unit of $N_A$ specified elementary entities (atoms, molecules, ions, electrons, or formula units).',
    variables: [
      { symbol: 'n', meaning: 'Amount of substance', unit: 'mol' },
      { symbol: 'N', meaning: 'Number of specified elementary entities', unit: 'Count' },
      { symbol: 'N_A', meaning: 'Avogadro constant', unit: String.raw`\mathrm{mol^{-1}}` },
    ],
    validity: [
      'Entity type must ALWAYS be specified unambiguously (e.g., $1\\text{ mol O}$ vs $1\\text{ mol } \\ce{O2}$).',
    ],
    examApplication:
      'Counting molecules, atoms, valence electrons, or ions in macroscopic lab samples.',
    iiserTips:
      'Unlike the dimensionless Avogadro number $N_0$, the Avogadro constant $N_A$ strictly carries dimensions of $\\text{mol}^{-1}$.',
    commonTrap:
      'Referring to "1 mole of oxygen" ambiguously or failing to scale particle counts by molecular atomicity.',
    crossRefs: ['Module 5', 'Formula 19', 'Formula 22'],
    isHighYield: true,
  },
  {
    id: 'f-19',
    chapterId: 1,
    moduleId: 5,
    category: 'Mole Concept and Molar Mass',
    title: 'Universal 4-Corner Mole Conversion Bridge',
    latex: String.raw`n = \frac{m}{M} = \frac{N}{N_A} = \frac{V_{\text{gas}}}{V_m(T, P)} = \frac{P V_{\text{gas}}}{R T}`,
    description:
      'The master cross-domain bridge linking sample mass ($m$), entity count ($N$), ideal-gas volume ($V$), and pressure-temperature state via central amount $n$.',
    variables: [
      { symbol: 'm', meaning: 'Pure sample mass', unit: 'g' },
      { symbol: 'M', meaning: 'Molar mass', unit: String.raw`\mathrm{g\,mol^{-1}}` },
      { symbol: String.raw`V_{\text{gas}}`, meaning: 'Ideal-gas volume under $T, P$', unit: 'L' },
      { symbol: 'V_m', meaning: 'Molar gas volume ($RT/P$)', unit: String.raw`\mathrm{L\,mol^{-1}}` },
    ],
    validity: [
      'Mass & particle equalities hold for all states (solid, liquid, gas, solution); gas volume formula holds STRICTLY for ideal gases.',
    ],
    examApplication:
      'Every stoichiometry, density, gas-phase, and particle-counting numerical passes directly through $n$.',
    iiserTips:
      'Direct bypass formulas: $N = \\frac{m}{M} N_A$ and $m = \\frac{N M}{N_A}$. Always divide going IN to moles, multiply going OUT from moles.',
    commonTrap:
      'Applying gas molar volume $V_m = 22.4\\text{ L mol}^{-1}$ to liquids ($\\ce{H2O(l)}$) or solids ($\\ce{CaCO3(s)}$).',
    crossRefs: ['Module 5', 'Formula 18', 'Formula 20'],
    isHighYield: true,
  },
  {
    id: 'f-20',
    chapterId: 1,
    moduleId: 5,
    category: 'Mole Concept and Molar Mass',
    title: 'STP Dual Molar Gas Volumes (1 atm vs. 1 bar)',
    latex: String.raw`V_m = \frac{RT}{P} \implies V_m(273.15\,\mathrm{K}, 1\,\mathrm{atm}) = 22.414\,\mathrm{L\,mol^{-1}}, \quad V_m(273.15\,\mathrm{K}, 1\,\mathrm{bar}) = 22.711\,\mathrm{L\,mol^{-1}}`,
    description:
      'Ideal gas molar volume depends strictly on pressure standard: classical $1\\text{ atm}$ ($101.325\\text{ kPa}$) yields $22.414\\text{ L}$, while modern IUPAC $1\\text{ bar}$ ($100\\text{ kPa}$) yields $22.711\\text{ L}$.',
    variables: [
      { symbol: 'R', meaning: '$0.08206\\text{ L}\\cdot\\text{atm mol}^{-1}\\text{K}^{-1} = 0.08314\\text{ L}\\cdot\\text{bar mol}^{-1}\\text{K}^{-1}$', unit: 'Gas constant' },
      { symbol: 'T', meaning: 'Absolute temperature ($273.15\\text{ K}$ for STP, $298.15\\text{ K}$ for SATP)', unit: 'K' },
    ],
    validity: [
      'Gases ONLY! At SATP ($298.15\\text{ K}, 1\\text{ bar}$), $V_m = 24.789\\text{ L mol}^{-1}$.',
    ],
    examApplication:
      'Checking pressure units carefully in NCERT Class 11 (which uses IUPAC $1\\text{ bar} \\implies 22.7\\text{ L}$) vs older numeric keys ($22.4\\text{ L}$).',
    iiserTips:
      'Ratio trick: $22.711 / 22.414 = 1.01325$ (exact bar-to-atm conversion factor!). At $1\\text{ atm}, 273\\text{ K}$, use $22.4\\text{ L}$; if "1 bar STP" is stated, use $22.7\\text{ L}$.',
    commonTrap:
      'Blindly substituting $22.4\\text{ L/mol}$ at room temperature $298\\text{ K}$ ($25^\\circ\\text{C}$) or at $1\\text{ bar}$ without checking pressure.',
    crossRefs: ['Module 5', 'Formula 19', 'Formula 24'],
    isHighYield: true,
  },
  {
    id: 'f-21',
    chapterId: 1,
    moduleId: 5,
    category: 'Mole Concept and Molar Mass',
    title: 'Single Individual Atom or Molecule Mass',
    latex: String.raw`m_{\text{1 particle}} = \frac{M}{N_A} \quad (\mathrm{g}), \qquad m_{\text{1 particle (kg)}} = \frac{M \times 10^{-3}}{N_A}`,
    description:
      'Converts molar mass ($\\text{g mol}^{-1}$) of a pure substance into the exact absolute mass of one single atom, molecule, or ion in grams or kilograms.',
    variables: [
      { symbol: 'M', meaning: 'Molar mass', unit: String.raw`\mathrm{g\,mol^{-1}}` },
      { symbol: 'N_A', meaning: '$6.022 \\times 10^{23}$ particles/mol', unit: String.raw`\mathrm{mol^{-1}}` },
    ],
    validity: [
      'Valid for uniform isotropic single species or weighted average mass of natural molecules.',
    ],
    examApplication:
      'High-frequency IISER IAT question: "Find the mass of one molecule of $\\ce{CO2}$ / one atom of $\\ce{Ag}$ in grams."',
    iiserTips:
      'Never compute long division if $M/6.022$ is close: for $\\ce{CO2}$ ($M=44$), $44/6.022 \\times 10^{-23} \\approx 7.31 \\times 10^{-23}\\text{ g}$.',
    commonTrap:
      'Confusing mass of $1$ atom ($M/N_A \\sim 10^{-23}\\text{ g}$) with mass of $1$ mole ($M \\sim 10^1\\text{ g}$), or multiplying by $N_A$ instead of dividing.',
    crossRefs: ['Module 5', 'Formula 13', 'Formula 14'],
    isHighYield: true,
  },
  {
    id: 'f-22',
    chapterId: 1,
    moduleId: 5,
    category: 'Mole Concept and Molar Mass',
    title: 'Constituent Atoms, Ions & Electron Multipliers',
    latex: String.raw`n_X = n_{\text{species}} \times a_X, \qquad N_{\text{ions}} = n_{\text{salt}} \times \left(\nu_+ + \nu_-\right) N_A, \qquad N_{e^-} = n \times e^-_{\text{per entity}} \times N_A`,
    description:
      'Scales molecular/formula-unit moles by elemental subscripts ($a_X$), electrolytic stoichiometric ion counts ($\\nu_+ + \\nu_-$), or per-molecule electron counts ($\\sum Z - q$).',
    variables: [
      { symbol: 'a_X', meaning: 'Subscript of element $X$ in formula', unit: 'Integer' },
      { symbol: String.raw`\nu_+ + \nu_-`, meaning: 'Total ions yielded per dissociated salt unit ($2$ in $\\ce{NaCl}$, $3$ in $\\ce{CaCl2}$, $5$ in $\\ce{Al2(SO4)3}$)', unit: 'Integers' },
    ],
    validity: [
      'Applies total-dissociation strong-electrolyte stoichiometry unless degree of dissociation $\\alpha < 1$ is specified.',
    ],
    examApplication:
      'Comparing moles of $\\ce{O}$ atoms across glucose ($6\\text{ O}$), sucrose ($11\\text{ O}$), and $\\ce{Al2(SO4)3}$ ($12\\text{ O}$), or total electrons in $1.6\\text{ g}$ methane ($10\\,e^-$/molecule).',
    iiserTips:
      'In $1\\text{ mol}$ of $\\ce{CH4}$, $1\\text{ mol}$ of molecules holds $5\\text{ mol}$ atoms and $10\\text{ mol}$ electrons ($6 + 4\\times 1 = 10\\,e^-$)!',
    commonTrap:
      'Reporting molecule count $n N_A$ when the question explicitly asks for "total number of ATOMS" or "total IONS".',
    crossRefs: ['Module 5', 'Formula 5', 'Formula 6'],
    isHighYield: true,
  },
  {
    id: 'f-23',
    chapterId: 1,
    moduleId: 5,
    category: 'Mole Concept and Molar Mass',
    title: 'Equal-Mass vs. Equal-Mole Inverse Relations',
    latex: String.raw`m_1 = m_2 \implies \frac{n_1}{n_2} = \frac{N_1}{N_2} = \frac{M_2}{M_1}; \qquad n_1 = n_2 \implies \frac{m_1}{m_2} = \frac{M_1}{M_2}`,
    description:
      'For equal masses of different pure substances, particle and molecule counts vary INVERSELY with molar mass ($M$). For equal moles, mass varies directly with molar mass.',
    variables: [
      { symbol: 'M_1, M_2', meaning: 'Molar masses of species 1 and 2', unit: String.raw`\mathrm{g\,mol^{-1}}` },
    ],
    validity: [
      'Holds universally across solids, liquids, and gases.',
    ],
    examApplication:
      String.raw`Single-step IISER screening MCQ: "Which contains the maximum number of molecules: $1\text{ g }\ce{H2}, 1\text{ g }\ce{N2}, 1\text{ g }\ce{O2},$ or $1\text{ g }\ce{CO2}$?" — Smallest $M$ ($\ce{H2} = 2$) wins!`,
    iiserTips:
      'Allotrope Trap: Equal masses of $\\ce{O2}$ ($32\\text{ g}$) and $\\ce{O3}$ ($32\\text{ g}$) have DIFFERENT molecule counts ($1\\text{ mol}$ vs $2/3\\text{ mol}$) yet IDENTICAL oxygen atom counts ($32/16 = 2\\text{ mol}$ atoms)!',
    commonTrap:
      'Assuming equal masses contain equal particle numbers, or picking maximum molar mass instead of minimum molar mass for max molecules.',
    crossRefs: ['Module 5', 'Formula 19', 'Formula 22'],
    isHighYield: true,
  },
  {
    id: 'f-24',
    chapterId: 1,
    moduleId: 5,
    category: 'Mole Concept and Molar Mass',
    title: 'Ideal-Gas Density & Vapour Density Identity',
    latex: String.raw`P M = d R T \implies M_{\text{gas}} = \frac{d R T}{P}, \qquad M_{\text{gas}} = 2 \times \mathrm{VD} = d_{\text{STP}} \times 22.414`,
    description:
      'Links gas density ($d = m/V$) and dimensionless Vapour Density ($\\text{VD}$ relative to $\\ce{H2}$ gas at the same $T, P$) directly to molar mass $M$.',
    variables: [
      { symbol: 'd', meaning: 'Gas density at $(T, P)$', unit: String.raw`\mathrm{g\,L^{-1}}` },
      { symbol: String.raw`\mathrm{VD}`, meaning: 'Vapour density relative to $\\ce{H2}$ ($M_{\\ce{H2}} = 2.0\\text{ g mol}^{-1}$)', unit: 'Dimensionless' },
    ],
    validity: [
      'Strictly requires ideal-gas comparison at IDENTICAL temperature and pressure.',
    ],
    examApplication:
      String.raw`Converting experimental vapour density ($\text{VD} = 45$) instantly into molecular molar mass ($M = 2 \times 45 = 90\text{ g mol}^{-1}$) for molecular formula scaling.`,
    iiserTips:
      'At fixed $T, P$, density ratios of any two gases equal their molar mass ratio: $\\frac{d_1}{d_2} = \\frac{M_1}{M_2}$.',
    commonTrap:
      'Using $\\text{VD}$ directly as $M$ without multiplying by $2$ (the molar mass of $\\ce{H2}$), or applying $M = 2 \\times \\text{VD}$ when density is specified relative to $\\ce{O2}$ or air instead of $\\ce{H2}$!',
    crossRefs: ['Module 5', 'Formula 20', 'Formula 31'],
    isHighYield: true,
  },
  {
    id: 'f-25',
    chapterId: 1,
    moduleId: 5,
    category: 'Mole Concept and Molar Mass',
    title: 'Mole Fraction & Average Molar Mass of Mixtures',
    latex: String.raw`x_i = \frac{n_i}{\sum_{j} n_j}, \qquad \bar{M}_{\text{mix}} = \frac{m_{\text{total}}}{n_{\text{total}}} = \sum_{i} x_i M_i, \qquad \frac{1}{\bar{M}_{\text{mix}}} = \sum_i \frac{w_i}{M_i}`,
    description:
      'Expresses fractional mole composition ($x_i$) of non-reacting mixtures and computes effective average molar mass $\\bar{M}_{\\text{mix}}$ weighted by mole fractions (NOT mass fractions $w_i$).',
    variables: [
      { symbol: 'x_i', meaning: 'Mole fraction of component $i$ ($\\sum x_i = 1$)', unit: 'Dimensionless' },
      { symbol: 'w_i', meaning: 'Mass fraction of component $i$ ($m_i / m_{\\text{tot}}$)', unit: 'Dimensionless' },
      { symbol: String.raw`\bar{M}_{\text{mix}}`, meaning: 'Apparent / average molar mass of gas mixture (e.g. Dry air $\\approx 28.9\\text{ g mol}^{-1}$)', unit: String.raw`\mathrm{g\,mol^{-1}}` },
    ],
    validity: [
      'Non-reacting gas or homogeneous mixture components; mole fractions stay temperature-independent.',
    ],
    examApplication:
      'Calculating average molar mass of $\\ce{N2 + O2}$ air mixture ($0.79\\times 28 + 0.21\\times 32 \\approx 28.84\\text{ g/mol}$) or equilibrium $\\ce{N2O4 <=> 2NO2}$ vapour density mixtures.',
    iiserTips:
      'If mass fractions $w_i$ are given instead of mole fractions, divide mass by harmonic average: $n_{\\text{tot}} = \\sum (m_i/M_i) \\implies \\bar{M} = m_{\\text{tot}}/n_{\\text{tot}}$.',
    commonTrap:
      'Weighting $M_i$ by MASS percent instead of MOLE fraction when computing $\\bar{M} = \\sum x_i M_i$.',
    crossRefs: ['Module 5', 'Formula 24', 'Formula 42'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 06: PERCENTAGE COMPOSITION & PURITY
  // =====================================================================
  {
    id: 'f-26',
    chapterId: 1,
    moduleId: 6,
    category: 'Percentage Composition & Purity',
    title: 'Elemental Mass Percentage vs. Atom-Count Percentage',
    latex: String.raw`\%\,X_{\text{mass}} = \frac{a_X \, A_X}{M_{\text{compound}}} \times 100\%, \qquad \%\,X_{\text{atom count}} = \frac{a_X}{\sum_j a_j} \times 100\%`,
    description:
      'Measures mass proportion of element $X$ in a pure stoichiometric compound. Explicitly distinct from atom-count fraction inside the chemical formula.',
    variables: [
      { symbol: 'a_X', meaning: 'Subscript count of element $X$ in formula unit', unit: 'Integer' },
      { symbol: 'A_X', meaning: 'Atomic mass of element $X$', unit: String.raw`\mathrm{g\,mol^{-1}}` },
      { symbol: String.raw`M_{\text{compound}}`, meaning: 'Compound molar mass ($\\sum \\%_i = 100\\%$)', unit: String.raw`\mathrm{g\,mol^{-1}}` },
    ],
    validity: [
      'Pure stoichiometric compound; sum of all constituent elemental mass percentages must equal $100\\%$.',
    ],
    examApplication:
      'Finding mass of fertilizer needed to deliver $56\\text{ kg N}$ from Urea ($\\%\\text{N} = 28/60 = 46.67\\%$) or computing composition of glucose/sulfuric acid.',
    iiserTips:
      'Contrast in $\\ce{H2O}$: Hydrogen is $2/18 = 11.11\\%$ BY MASS, yet $2/3 = 66.67\\%$ BY ATOM COUNT!',
    commonTrap:
      'Treating mass percentage as equal to atom percentage, or forgetting to include subscript $a_X$ inside the numerator (using $A_X$ instead of $a_X A_X$).',
    crossRefs: ['Module 6', 'Formula 17', 'Formula 27'],
    isHighYield: true,
  },
  {
    id: 'f-27',
    chapterId: 1,
    moduleId: 6,
    category: 'Percentage Composition & Purity',
    title: 'Hydrate Crystallization Water % & Thermal Mass Loss',
    latex: String.raw`\%\,\ce{H2O} = \frac{18\,x}{M_{\text{anhydrous}} + 18\,x} \times 100\%, \qquad \Delta m_{\text{heating}} = m_{\ce{H2O\text{ lost}}}`,
    description:
      'Determines water fraction inside crystalline hydrates ($\\text{Salt}\\cdot x\\ce{H2O}$). Gentle dehydration leaves anhydrous residue whose mass gain/loss reveals hydration number $x$.',
    variables: [
      { symbol: 'x', meaning: 'Stoichiometric crystallization water count', unit: 'Integer' },
      { symbol: String.raw`M_{\text{anhydrous}}`, meaning: String.raw`Molar mass of water-free salt ($\ce{CuSO4}=159.5$, $\ce{Na2CO3}=106$)`, unit: String.raw`\mathrm{g\,mol^{-1}}` },
    ],
    validity: [
      String.raw`Assumes salt loses ONLY crystallization water without decomposing the anhydrous anion ($\ce{SO4^{2-}}$ or $\ce{CO3^{2-}}$).`,
    ],
    examApplication:
      'Blue vitriol ($\\ce{CuSO4.5H2O}$): $90 / 249.5 \\approx 36.07\\%$ water; washing soda ($\\ce{Na2CO3.10H2O}$): $180 / 286 \\approx 62.94\\%$ water.',
    iiserTips:
      'Solving reverse hydrate formula directly: $x = \\frac{m_{\\text{lost}} / 18}{m_{\\text{residue}} / M_{\\text{anhydrous}}}$.',
    commonTrap:
      'Dividing $18x$ by anhydrous mass instead of TOTAL hydrated molar mass ($M_{\\text{anhydrous}} + 18x$).',
    crossRefs: ['Module 6', 'Formula 17', 'Formula 33'],
    isHighYield: true,
  },
  {
    id: 'f-28',
    chapterId: 1,
    moduleId: 6,
    category: 'Percentage Composition & Purity',
    title: 'Minimum Molecular Mass from Trace Element',
    latex: String.raw`M_{\min} = \frac{A_{\text{trace}} \times 100}{\%_{\text{trace mass}}}, \qquad M_{\text{true}} = n \cdot M_{\min} \quad (n \in \mathbb{Z}^+)`,
    description:
      'Since a molecule cannot contain a fraction of an atom ($a_{\\text{trace}} \\ge 1$), assuming one trace atom per molecule sets the strict lower bound for macromolecular molar mass.',
    variables: [
      { symbol: String.raw`A_{\text{trace}}`, meaning: 'Atomic mass of trace atom (e.g. Fe $=56$, S $=32$, Mg $=24$, Se $=79$)', unit: String.raw`\mathrm{g\,mol^{-1}}` },
      { symbol: String.raw`\%_{\text{trace}}`, meaning: 'Measured mass percentage of that trace element', unit: '%' },
    ],
    validity: [
      'True molar mass can be $M_{\\min}, 2 M_{\\min}, 3 M_{\\min}, \\dots$ if $n$ trace atoms reside per molecule (e.g. haemoglobin carries $4\\text{ Fe}$ atoms).',
    ],
    examApplication:
      'Signature IISER biochemistry-stoichiometry question: Insulin ($3.4\\%$ S), Chlorophyll ($2.68\\%$ Mg), or Haemoglobin ($0.33\\%$ Fe).',
    iiserTips:
      'Think intuitively: if $3.4\\%$ is $32\\text{ g}$, what is $100\\%$? Answer: $32 \\times (100/3.4) \\approx 941.2\\text{ g/mol}$!',
    commonTrap:
      'Dividing by $\%_{\\text{trace}}/100$ wrongly (factor of $100$ off) or reporting $M_{\\min}/4$ instead of $4 M_{\\min}$ when told 4 Fe atoms exist.',
    crossRefs: ['Module 6', 'Formula 26'],
    isHighYield: true,
  },
  {
    id: 'f-29',
    chapterId: 1,
    moduleId: 6,
    category: 'Percentage Composition & Purity',
    title: 'Sample Percentage Purity & Active Content Extraction',
    latex: String.raw`\%\,\text{Purity} = \frac{m_{\text{pure active substance}}}{m_{\text{impure sample}}} \times 100\% \implies m_{\text{pure}} = m_{\text{sample}} \times \frac{\%\,\text{Purity}}{100}`,
    description:
      'Separates chemically inert gangue/impurities inside ores or industrial reagents from the true reactive mass available for stoichiometry.',
    variables: [
      { symbol: String.raw`m_{\text{pure}}`, meaning: 'Active substance mass used for calculating reactant moles $n = m_{\\text{pure}}/M$', unit: 'g' },
      { symbol: String.raw`m_{\text{sample}}`, meaning: 'Total weighed crude ore/mineral mass', unit: 'g' },
    ],
    validity: [
      'Assumes impurities are chemically inert under the specified reaction conditions unless stated otherwise.',
    ],
    examApplication:
      'Extracting active $\\ce{CaCO3}$ from limestone ore or active $\\ce{Fe2O3}$ from haematite before reaction extent calculations.',
    iiserTips:
      'Sequence rule: ALWAYS multiply reactant mass by $(\\%\\text{Purity}/100)$ FIRST before computing limiting reagent, and multiply product by $(\\%\\text{Yield}/100)$ LAST.',
    commonTrap:
      'Confusing % Purity (reactant sample dilution) with % Yield (incomplete reaction product recovery), or calculating LR using crude ore weight.',
    crossRefs: ['Module 6', 'Formula 39', 'Formula 40'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 07: EMPIRICAL AND MOLECULAR FORMULAE
  // =====================================================================
  {
    id: 'f-30',
    chapterId: 1,
    moduleId: 7,
    category: 'Empirical and Molecular Formulae',
    title: 'Empirical Formula Relative Mole Normalization',
    latex: String.raw`n_i = \frac{w_i\text{ (or }\%_i\text{)}}{A_i}, \qquad r_i = \frac{n_i}{\min_j(n_j)}, \qquad \text{Subscript}_i = k_{\text{clear}} \cdot r_i \in \mathbb{Z}^+`,
    description:
      'Systematic three-stage extraction of the simplest whole-number atomic formula from elemental mass or percentage composition.',
    variables: [
      { symbol: 'w_i', meaning: 'Mass of element $i$ (take $100\\text{ g}$ basis if $\\%$ given)', unit: 'g' },
      { symbol: 'r_i', meaning: 'Minimum-normalized mole ratio', unit: 'Dimensionless' },
      { symbol: String.raw`k_{\text{clear}}`, meaning: 'Fraction-clearing integer ($2$ for $.5$, $3$ for $.33/.67$, $4$ for $.25/.75$)', unit: 'Integer' },
    ],
    validity: [
      'Valid for any covalent or ionic compound once accurate elemental mass composition is known.',
    ],
    examApplication:
      'Deriving iron oxide $\\ce{Fe2O3}$ ($1 : 1.5 \\xrightarrow{\\times 2} 2 : 3$) or chromium/hydrocarbon empirical ratios.',
    iiserTips:
      'NEVER round fractional ratios like $1.5$, $1.33$, $1.25$, or $1.20$ to the nearest whole number — multiply EVERY element ratio in the compound by $2, 3, 4,$ or $5$!',
    commonTrap:
      'Dividing elemental mass by atomic number $Z$ instead of atomic mass $A_i$, or blindly rounding $1.5 \\to 2$ ($\\ce{FeO2}$ error).',
    crossRefs: ['Module 7', 'Formula 31'],
    isHighYield: true,
  },
  {
    id: 'f-31',
    chapterId: 1,
    moduleId: 7,
    category: 'Empirical and Molecular Formulae',
    title: 'Empirical ↔ Molecular Formula Scaling ($k$)',
    latex: String.raw`\text{MF} = (\text{EF})_k, \qquad k = \frac{M_{\text{molecular}}}{M_{\text{empirical formula}}} = \frac{2 \times \mathrm{VD}}{M_{\text{empirical formula}}} \in \mathbb{Z}^+`,
    description:
      'Scales the simplest empirical unit (EF) by integer multiplier $k$ using independent molar mass determination (mass spectrometry, vapour density, or colligative properties).',
    variables: [
      { symbol: 'k', meaning: 'Positive integer formula multiplier ($k = 1, 2, 3, \\dots$)', unit: 'Integer' },
      { symbol: String.raw`M_{\text{molecular}}`, meaning: 'True molar mass of isolated discrete molecule', unit: String.raw`\mathrm{g\,mol^{-1}}` },
    ],
    validity: [
      'Applies ONLY to discrete covalent molecular compounds (ionic crystal lattices like $\\ce{NaCl}$ have no molecular formula beyond EF).',
    ],
    examApplication:
      'Classic distinction across $\\ce{CH2O}$ ($M_E = 30$): Formaldehyde ($k=1, M=30$), Acetic acid ($k=2, M=60$), Lactic acid ($k=3, M=90$), Glucose ($k=6, M=180$).',
    iiserTips:
      'Compute $k$ accurately to verify $M_M / M_E$ is an integer; never assume a $\\ce{CH2O}$ empirical compound is automatically glucose!',
    commonTrap:
      'Submitting the Empirical Formula ($\\ce{CH2O}$) when Molar Mass/Vapour Density was explicitly provided to compute Molecular Formula.',
    crossRefs: ['Module 7', 'Formula 24', 'Formula 30'],
    isHighYield: true,
  },
  {
    id: 'f-32',
    chapterId: 1,
    moduleId: 7,
    category: 'Empirical and Molecular Formulae',
    title: 'Combustion Analysis C, H, O Extraction Equations',
    latex: String.raw`n_{\mathrm{C}} = n_{\ce{CO2}} = \frac{m_{\ce{CO2}}}{44}, \quad n_{\mathrm{H}} = 2 n_{\ce{H2O}} = \frac{2\,m_{\ce{H2O}}}{18}, \quad m_{\mathrm{O}} = m_{\text{sample}} - \left(12\,n_{\mathrm{C}} + 1\,n_{\mathrm{H}}\right)`,
    description:
      'Extracts elemental moles and masses inside $\\text{C}_x\\text{H}_y\\text{O}_z$ organic compounds burned completely in excess $\\ce{O2}$, obtaining oxygen strictly by difference from initial sample mass.',
    variables: [
      { symbol: String.raw`m_{\ce{CO2}}, m_{\ce{H2O}}`, meaning: 'Mass of trapped $\\ce{CO2}$ ($M=44$) and $\\ce{H2O}$ ($M=18$) products', unit: 'g' },
      { symbol: String.raw`m_{\text{sample}}`, meaning: 'Original organic compound burned', unit: 'g' },
    ],
    validity: [
      'Requires complete combustion; cannot measure oxygen from $\\ce{CO2} + \\ce{H2O}$ mass sum directly because external $\\ce{O2}$ reagent supplies extra oxygen!',
    ],
    examApplication:
      'Cornerstone IISER Organic/Physical bridge problem: deducing $\\ce{C2H4O2}$ or $\\ce{C2H6O}$ from furnace absorption tube weight gains.',
    iiserTips:
      'Shortcut mass formulas: $m_{\\mathrm{C}} = \\frac{12}{44} m_{\\ce{CO2}} = \\frac{3}{11} m_{\\ce{CO2}}$, and $m_{\\mathrm{H}} = \\frac{2}{18} m_{\\ce{H2O}} = \\frac{1}{9} m_{\\ce{H2O}}$!',
    commonTrap:
      'Forgetting factor of $2$ in $n_{\\mathrm{H}} = 2 n_{\\ce{H2O}}$ ($1\\text{ mol } \\ce{H2O}$ has TWO moles of H atoms!), or taking O from $\\ce{CO2}$ without subtracting from $m_{\\text{sample}}$.',
    crossRefs: ['Module 7', 'Formula 34'],
    isHighYield: true,
  },
  {
    id: 'f-33',
    chapterId: 1,
    moduleId: 7,
    category: 'Empirical and Molecular Formulae',
    title: 'Empirical Hydration Index ($x$) by Roasting Loss',
    latex: String.raw`x = \frac{n_{\ce{H2O\text{ lost}}}}{n_{\text{anhydrous salt}}} = \frac{(m_{\text{hydrated}} - m_{\text{anhydrous}}) / 18.0}{m_{\text{anhydrous}} / M_{\text{anhydrous}}}`,
    description:
      'Determines exact integer water molecules per formula unit ($\\text{Salt}\\cdot x\\ce{H2O}$) from gravimetric heating-loss experiments.',
    variables: [
      { symbol: String.raw`m_{\text{hydrated}}`, meaning: 'Initial hydrated crystal mass before heating', unit: 'g' },
      { symbol: String.raw`m_{\text{anhydrous}}`, meaning: 'Constant dry mass after driving off all water', unit: 'g' },
    ],
    validity: [
      'Assumes complete water removal and thermal stability of the anhydrous salt.',
    ],
    examApplication:
      'Determining $x = 10$ in washing soda $\\ce{Na2CO3.10H2O}$, $x = 7$ in Epsom salt $\\ce{MgSO4.7H2O}$, or $x = 2$ in gypsum.',
    iiserTips:
      'Use percentage water loss directly on a $100\\text{ g}$ basis: if mass loss is $62.94\\%$, anhydrous residue is $37.06\\text{ g}$.',
    commonTrap:
      'Dividing water moles by total initial hydrated moles or swapping numerator/denominator.',
    crossRefs: ['Module 7', 'Formula 27'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 08: CHEMICAL EQUATIONS & GAS REACTIONS
  // =====================================================================
  {
    id: 'f-34',
    chapterId: 1,
    moduleId: 8,
    category: 'Chemical Equations & Gas Reactions',
    title: String.raw`General Complete Combustion Equations ($\ce{C_xH_y}$ & $\ce{C_xH_yO_z}$)`,
    latex: String.raw`\ce{C_{\mathit{x}}H_{\mathit{y}} + \left(x + \frac{y}{4}\right)O2 -> xCO2 + \frac{y}{2}H2O}, \qquad \ce{C_{\mathit{x}}H_{\mathit{y}}O_{\mathit{z}} + \left(x + \frac{y}{4} - \frac{z}{2}\right)O2 -> xCO2 + \frac{y}{2}H2O}`,
    description:
      'Closed algebraic stoichiometry templates for balancing complete combustion of any saturated/unsaturated hydrocarbon or oxygen-containing organic compound (alcohol, ether, ester, acid).',
    variables: [
      { symbol: 'x, y, z', meaning: 'Carbon, Hydrogen, and Oxygen subscripts in fuel', unit: 'Integers' },
    ],
    validity: [
      'Holds strictly under complete oxidation with excess $\\ce{O2}$ yielding $\\ce{CO2}$ and $\\ce{H2O}$ (invalid for incomplete $\\ce{CO}$ soot combustion).',
    ],
    examApplication:
      'Instantaneous O₂ balancing and eudiometry volume calculations across alkenes, alkynes, alkanes, and ethanol.',
    iiserTips:
      'Notice if $y/2$ is odd (e.g. $\\ce{C2H6}$ gives $\\frac{7}{2}\\ce{O2}$), clear fractions by multiplying the entire equation by $2$.',
    commonTrap:
      'Subtracting $+z/2$ instead of $-z/2$ for fuel oxygen, or ignoring $\\ce{H2O}$ state ($\\text{g}$ vs $\\text{l}$) in gas volume change.',
    crossRefs: ['Module 8', 'Formula 32', 'Formula 35'],
    isHighYield: true,
  },
  {
    id: 'f-35',
    chapterId: 1,
    moduleId: 8,
    category: 'Chemical Equations & Gas Reactions',
    title: 'Eudiometry Volume Contraction & $\\ce{KOH}$ Absorption',
    latex: String.raw`\Delta V_{\text{comb (at } 25^\circ\mathrm{C}\text{, }\ce{H2O(l)}\text{)}} = \left(1 + \frac{y}{4}\right) V_{\text{HC}}, \qquad V_{\ce{CO2}} = V_{\text{absorbed by KOH}} = x\, V_{\text{HC}}`,
    description:
      'Used in classic gas eudiometry: firing $V_{\\text{HC}}$ of hydrocarbon gas with excess $\\ce{O2}$, cooling to room temperature ($\\ce{H2O}$ condenses to zero gas volume!), and passing remaining gas over aqueous $\\ce{KOH}$ to absorb $\\ce{CO2}$.',
    variables: [
      { symbol: String.raw`\Delta V_{\text{comb}}`, meaning: 'First volume contraction upon sparking + cooling to $25^\\circ\\text{C}$', unit: String.raw`\mathrm{mL} / \mathrm{L}` },
      { symbol: String.raw`V_{\ce{KOH}}`, meaning: 'Second contraction equal strictly to $V_{\\ce{CO2}} = x V_{\\text{HC}}$', unit: String.raw`\mathrm{mL} / \mathrm{L}` },
    ],
    validity: [
      'Valid for gaseous $\\ce{C_xH_y}$ cooled below $100^\\circ\\text{C}$ so water volume is negligible; remaining gas after $\\ce{KOH}$ is excess unreacted $\\ce{O2}$.',
    ],
    examApplication:
      'Benchmark JEE/IISER gas analysis problem: identify $x$ directly from $V_{\\text{KOH}}/V_{\\text{HC}}$ and $y$ directly from first contraction $\\Delta V_{\\text{comb}}/V_{\\text{HC}} = 1 + y/4$!',
    iiserTips:
      'Check gas volume contraction formula derivation: $(1 + x + y/4) - x = 1 + y/4$ (oxygen coeff $x$ cancels out completely!).',
    commonTrap:
      'Keeping $x$ in the volume contraction when $\\ce{H2O}$ is liquid, OR setting $\\Delta V_{\\text{comb}} = 1 - y/4$ when water remains gaseous steam!',
    crossRefs: ['Module 8', 'Formula 11', 'Formula 34'],
    isHighYield: true,
  },
  {
    id: 'f-36',
    chapterId: 1,
    moduleId: 8,
    category: 'Chemical Equations & Gas Reactions',
    title: 'Net Ionic Charge Balance & Mole-vs-Mass Decoding',
    latex: String.raw`\sum_{\text{reactants}} q_i \nu_i = \sum_{\text{products}} q_j \nu_j; \qquad \text{Mass Ratio } m_A : m_B = (\nu_A M_A) : (\nu_B M_B)`,
    description:
      'Ionic chemical equations must conserve net electric charge as well as elemental atoms. Furthermore, equation coefficients fix MOLE and gas-volume ratios — multiply by $M_i$ to get MASS ratios.',
    variables: [
      { symbol: 'q_i', meaning: 'Algebraic ionic charge of species $i$', unit: 'Charge $e$' },
      { symbol: String.raw`\nu_i M_i`, meaning: 'Stoichiometric mass weight of species $i$', unit: 'g' },
    ],
    validity: [
      'Spectator ions cancel identically on both sides of a net ionic equation.',
    ],
    examApplication:
      String.raw`Balancing aqueous precipitation/redox equations and checking Lavoisier conservation in decoded balanced equations ($\ce{N2 + 3H2 -> 2NH3} \implies 28\text{ g} + 6\text{ g} = 34\text{ g}$).`,
    iiserTips:
      'Check two things on EVERY balanced ionic equation: (1) atom balance for every element, AND (2) sum of charges on LHS $=$ sum of charges on RHS!',
    commonTrap:
      'Balancing atoms like $\\ce{Fe^{3+} + Cu -> Fe^{2+} + Cu^{2+}}$ without noticing $+3 \\ne +4$ charge violation!',
    crossRefs: ['Module 8', 'Formula 8', 'Formula 37'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 09: STOICHIOMETRY & LIMITING REAGENT
  // =====================================================================
  {
    id: 'f-37',
    chapterId: 1,
    moduleId: 9,
    category: 'Stoichiometry & Limiting Reagent',
    title: 'Stoichiometric Reacted Mole Equivalence & Mass Bridge',
    latex: String.raw`\frac{n_{\text{reacted}}(A)}{a} = \frac{n_{\text{reacted}}(B)}{b} = \frac{n_{\text{formed}}(C)}{c}, \qquad m(B) = \left(\frac{m(A)}{M(A)}\right) \times \frac{\nu_B}{\nu_A} \times M(B)`,
    description:
      'Master quantitative proportionality linking any two species in a balanced equation $aA + bB \\to cC + dD$ across reacted/formed amounts.',
    variables: [
      { symbol: 'a, b, c', meaning: 'Balanced stoichiometric coefficients $\\nu_i$', unit: 'Integers' },
      { symbol: 'm(A), m(B)', meaning: 'Pure reacted or formed masses', unit: 'g' },
    ],
    validity: [
      'Equation must be balanced first; equality holds strictly for amounts ACTUALLY reacted/formed, never initial excess amounts.',
    ],
    examApplication:
      'Universal backbone of calcination ($\\ce{CaCO3 -> CaO + CO2}$), ammonia synthesis, metal-acid $\\ce{H2}$ evolution, and precipitate gravimetry.',
    iiserTips:
      'Whenever you find moles of one reactant consumed, divide by its coefficient to get the universal scale factor $\\xi$ for EVERY species in the reaction!',
    commonTrap:
      'Using $\\frac{m_A}{a} = \\frac{m_B}{b}$ with grams instead of dividing by molar mass $M$ to get moles first.',
    crossRefs: ['Module 9', 'Formula 36', 'Formula 38'],
    isHighYield: true,
  },
  {
    id: 'f-38',
    chapterId: 1,
    moduleId: 9,
    category: 'Stoichiometry & Limiting Reagent',
    title: String.raw`Limiting Reagent Criterion & Reaction Extent ($\xi_{\max}$)`,
    latex: String.raw`\xi_{\max} = \min_{i \in \text{reactants}} \left(\frac{n_{i,0}}{|\nu_i|}\right), \qquad n_{\text{final}}(i) = \begin{cases} n_{i,0} - |\nu_i|\xi_{\max} & \text{(reactants)} \\ n_{i,0} + \nu_i \xi_{\max} & \text{(products)} \end{cases}`,
    description:
      'Identifies the unique Limiting Reagent (LR) that terminates the reaction at maximum reaction extent $\\xi_{\\max}$ and computes leftover excess reagents and product yields.',
    variables: [
      { symbol: 'n_{i,0}', meaning: 'Initial pure moles of species $i$ available', unit: 'mol' },
      { symbol: String.raw`\xi_{\max}`, meaning: 'Maximum reaction extent (moles of reaction events)', unit: 'mol' },
    ],
    validity: [
      'LR reaches $n_{\\text{final}} = 0$ (complete forward reaction); all other reactants remain in excess.',
    ],
    examApplication:
      'Guaranteed IISER IAT stoichiometry staple: mixing two reactant weights/volumes and computing product mass + remaining excess reactant mass.',
    iiserTips:
      'In $\\ce{N2 + 3H2 -> 2NH3}$ with $3\\text{ mol } \\ce{N2}$ and $7\\text{ mol } \\ce{H2}$, $\\ce{H2}$ has MORE moles ($7 > 3$) yet limits because $7/3 = 2.33 < 3/1$!',
    commonTrap:
      'Declaring whichever reactant has the smaller gram mass OR smaller un-divided mole count as the Limiting Reagent.',
    crossRefs: ['Module 9', 'Formula 37', 'Formula 39'],
    isHighYield: true,
  },
  {
    id: 'f-39',
    chapterId: 1,
    moduleId: 9,
    category: 'Stoichiometry & Limiting Reagent',
    title: 'Percentage Yield & Combined Purity–Yield Pipeline',
    latex: String.raw`\%\,\text{Yield} = \frac{\text{Actual Yield}}{\text{Theoretical Yield (from LR)}} \times 100, \qquad m_{\text{actual prod}} = \mathrm{Stoich}\!\left(m_{\text{sample}} \cdot \frac{\%\,\text{Purity}}{100}\right) \cdot \frac{\%\,\text{Yield}}{100}`,
    description:
      'Combines non-ideal industrial sample purity (input scaling) with incomplete chemical conversion (output scaling) into one cohesive end-to-end calculation.',
    variables: [
      { symbol: String.raw`\text{Theoretical Yield}`, meaning: 'Maximum product computed strictly from Limiting Reagent pure moles', unit: 'g or mol' },
      { symbol: String.raw`\text{Actual Yield}`, meaning: 'Isolated recovered product ($\\le$ Theoretical Yield)', unit: 'g or mol' },
    ],
    validity: [
      'Actual and theoretical yields must share identical units (both in grams or both in moles).',
    ],
    examApplication:
      'Solving reverse yield problems ("How many grams of $80\\%$ pure $\\ce{CaCO3}$ are required to recover $22\\text{ g } \\ce{CO2}$ at $50\\%$ yield?").',
    iiserTips:
      'Sequential Multi-Step Yield Rule: two consecutive steps with yields $Y_1\\%$ and $Y_2\\%$ yield an overall efficiency of $(Y_1/100)\\times(Y_2/100)\\times 100\\%$!',
    commonTrap:
      'Applying % yield BEFORE finding LR, or dividing by purity instead of multiplying when working forward from an impure sample.',
    crossRefs: ['Module 9', 'Formula 29', 'Formula 38'],
    isHighYield: true,
  },
  {
    id: 'f-40',
    chapterId: 1,
    moduleId: 9,
    category: 'Stoichiometry & Limiting Reagent',
    title: 'Principle of Atom Conservation (POAC Shortcut)',
    latex: String.raw`\text{On element } X: \quad a_X(R) \cdot n(R) = a_X(P) \cdot n(P) \quad \text{(valid even without full balancing)}`,
    description:
      'Conserves total moles of a single trace element $X$ directly from one key reactant $R$ into one key product $P$ across an arbitrary number of intermediate un-balanced steps.',
    variables: [
      { symbol: String.raw`a_X(R), a_X(P)`, meaning: 'Subscripts of conserved element $X$ in reactant $R$ and product $P$', unit: 'Integers' },
      { symbol: 'n(R), n(P)', meaning: 'Moles of reactant converted and product formed', unit: 'mol' },
    ],
    validity: [
      'Strictly valid ONLY when 100% of element $X$ in reactant $R$ ends up inside the SINGLE product $P$ (no split side-products containing $X$).',
    ],
    examApplication:
      'Solving complex multi-step cascades like $\\ce{KClO3 -> KCl}$ or $\\ce{FeS2 -> Fe2O3}$ or $\\ce{P4 -> H3PO4}$ in 10 seconds without writing intermediate equations!',
    iiserTips:
      'For $\\ce{KClO3 -> KCl + O2}$: conserving O atoms directly gives $3\\,n(\\ce{KClO3}) = 2\\,n(\\ce{O2})$ cleanly without balancing the equation!',
    commonTrap:
      'Applying POAC on Carbon during combustion when CO and CO₂ are BOTH formed simultaneously — X splits across multiple products!',
    crossRefs: ['Module 9', 'Formula 4', 'Formula 41'],
    isHighYield: true,
  },
  {
    id: 'f-41',
    chapterId: 1,
    moduleId: 9,
    category: 'Stoichiometry & Limiting Reagent',
    title: 'Sequential Reaction Chain & Product Transfer',
    latex: String.raw`n_{\text{final}} = n_{0} \times \left(\frac{\nu_{P_1}}{\nu_{R_1}} \cdot \frac{Y_1}{100}\right) \times \left(\frac{\nu_{P_2}}{\nu_{R_2}} \cdot \frac{Y_2}{100}\right) \times \cdots`,
    description:
      'Cascades intermediate molar outputs across multiple coupled reaction steps where the product of Step 1 becomes the reactant feed for Step 2.',
    variables: [
      { symbol: 'Y_k', meaning: 'Percentage yield of individual step $k$', unit: '%' },
      { symbol: String.raw`\nu_{P_k}/\nu_{R_k}`, meaning: 'Balanced stoichiometric mole ratio in step $k$', unit: 'Dimensionless ratio' },
    ],
    validity: [
      'Assumes 100% transfer of intermediate between steps (corrected individually by each step yield $Y_k$).',
    ],
    examApplication:
      'Industrial Ostwald ($\\ce{NH3 -> NO -> NO2 -> HNO3}$) or Contact Process ($\\ce{FeS2 -> SO2 -> SO3 -> H2SO4}$) IISER stoichiometry chains.',
    iiserTips:
      'Chain step ratios cleanly in one line; overall fraction $= \\prod_k (\\text{ratio}_k \\times Y_k/100)$.',
    commonTrap:
      'Adding step yields ($80\\% + 50\\%$) or forgetting to scale intermediate coefficients between step 1 product and step 2 reactant.',
    crossRefs: ['Module 9', 'Formula 39', 'Formula 40'],
    isHighYield: false,
  },
  {
    id: 'f-42',
    chapterId: 1,
    moduleId: 9,
    category: 'Stoichiometry & Limiting Reagent',
    title: 'Binary Mixture Simultaneous Stoichiometry',
    latex: String.raw`x + y = m_{\text{mix}}, \qquad \frac{\alpha x}{M_1} + \frac{\beta y}{M_2} = n_{\text{product (or acid/gas)}}`,
    description:
      'Solves two-component solid mixtures (such as $\\ce{CaCO3 + MgCO3}$ or $\\ce{Na2CO3 + NaHCO3}$) using total sample weight plus one stoichiometric product/gas measurement.',
    variables: [
      { symbol: 'x, y', meaning: 'Individual unknown component masses ($x + y = m_{\\text{mix}}$)', unit: 'g' },
      { symbol: String.raw`\alpha, \beta`, meaning: 'Moles of shared product per mole of component 1 and 2', unit: 'Integers' },
    ],
    validity: [
      'Requires two non-interfering components contributing additively to total mass and common measured product/titration.',
    ],
    examApplication:
      'Classic competitive chemistry problem: $1.84\\text{ g}$ mixture of $\\ce{CaCO3}$ ($M=100$) and $\\ce{MgCO3}$ ($M=84$) gives $0.96\\text{ g}$ residue or $0.448\\text{ L } \\ce{CO2}$ at STP.',
    iiserTips:
      'Divide $x/M_1$ and $y/M_2$ directly by solving $n_1 M_1 + n_2 M_2 = m_{\\text{mix}}$ and $n_1 + n_2 = n_{\\ce{CO2}}$ — solving in MOLES ($n_1, n_2$) is much cleaner algebra than solving in grams!',
    commonTrap:
      'Assuming a 50:50 mass split or assuming equimolar composition when the mixture fraction was left unknown.',
    crossRefs: ['Module 9', 'Formula 25', 'Formula 37'],
    isHighYield: true,
  },
  {
    id: 'f-43',
    chapterId: 1,
    moduleId: 9,
    category: 'Stoichiometry & Limiting Reagent',
    title: 'Solution Molarity, %w/w–Density Link & Dilution Law',
    latex: String.raw`C = \frac{n_{\text{solute}}}{V_{\text{solution (L)}}} = \frac{10\, d \, (\%w/w)}{M_{\text{solute}}}, \qquad C_1 V_1 = C_2 V_2 \quad (\text{dilution only})`,
    description:
      'Molar concentration divides solute moles by TOTAL solution volume in litres; directly bridges commercial label strength ($\\%w/w$ and density $d$ in $\\text{g/mL}$) to molarity $C$.',
    variables: [
      { symbol: 'C', meaning: 'Molarity ($\\mathrm{M} = \\mathrm{mol\\,L^{-1}}$)', unit: String.raw`\mathrm{mol\,L^{-1}}` },
      { symbol: String.raw`V_{\text{solution (L)}}`, meaning: 'Total solution volume in litres (convert $\\text{mL} \\div 1000$)', unit: 'L' },
      { symbol: 'd', meaning: 'Solution density', unit: String.raw`\mathrm{g\,mL^{-1}}` },
    ],
    validity: [
      'Molarity varies slightly with temperature due to thermal volume expansion.',
      '$C_1 V_1 = C_2 V_2$ holds ONLY for solute-conserving solvent dilution, NEVER directly for non-1:1 chemical titrations.',
    ],
    examApplication:
      'Computing molarity of commercial conc. $\\ce{H2SO4}$ ($98\\% w/w, d = 1.80\\text{ g/mL} \\implies 18.0\\text{ M}$) in 5 seconds!',
    iiserTips:
      'Notice the factor $10$: in $1\\text{ L}$ ($1000\\text{ mL}$), solution mass $= 1000 d$, solute mass $= 1000 d (\%w/w)/100 = 10 d (\%w/w)$, divide by $M_{\\text{solute}}$.',
    commonTrap:
      'Using solvent volume instead of total final solution volume, OR applying $M_1 V_1 = M_2 V_2$ instead of $\\frac{C_1 V_1}{\\nu_1} = \\frac{C_2 V_2}{\\nu_2}$ for $\\ce{H2SO4 + 2NaOH}$.',
    crossRefs: ['Module 9', 'Formula 2', 'Formula 44'],
    isHighYield: true,
  },
  {
    id: 'f-44',
    chapterId: 1,
    moduleId: 9,
    category: 'Stoichiometry & Limiting Reagent',
    title: 'Non-1:1 Aqueous Titration & Mixed Molarity Formula',
    latex: String.raw`\frac{C_A V_A}{\nu_A} = \frac{C_B V_B}{\nu_B}, \qquad C_{\text{mix (non-reacting)}} = \frac{C_1 V_1 + C_2 V_2}{V_1 + V_2}`,
    description:
      'Stoichiometric equivalence condition at titration endpoint ($\\nu_A \\ce{A} + \\nu_B \\ce{B} \\to \\text{products}$), plus final molarity upon mixing two compatible solutions of the same solute.',
    variables: [
      { symbol: 'C_A, C_B', meaning: 'Molarities of analyte A and titrant B', unit: String.raw`\mathrm{M}` },
      { symbol: 'V_A, V_B', meaning: 'Reacting solution volumes (consistent $\\text{mL}$ or $\\text{L}$ on both sides)', unit: 'mL / L' },
      { symbol: String.raw`\nu_A, \nu_B`, meaning: 'Balanced coefficients in acid-base or redox equation', unit: 'Integers' },
    ],
    validity: [
      'For diprotic $\\ce{H2SO4}$ + $\\ce{NaOH}$ ($\\nu_{\\text{acid}}=1, \\nu_{\\text{base}}=2$), $n_{\\ce{NaOH}} = 2\\,n_{\\ce{H2SO4}}$.',
    ],
    examApplication:
      'Determining neutralizing volume of $\\ce{NaOH}$ against $\\ce{H2SO4}/\\ce{H3PO4}$, or finding residual $\\text{H}^+$ / $\\text{OH}^-$ molarity when an acid and base are mixed in excess.',
    iiserTips:
      'If acid and base react partially: $C_{\\text{excess}} = \\frac{|\\nu_{\\text{eff},A} C_A V_A - \\nu_{\\text{eff},B} C_B V_B|}{V_A + V_B}$!',
    commonTrap:
      'Equating $C_A V_A = C_B V_B$ blindly for diprotic acids ($\\ce{H2SO4}$) or dibasic bases ($\\ce{Ca(OH)2}$), omitting factor $2$.',
    crossRefs: ['Module 9', 'Formula 43'],
    isHighYield: true,
  },
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 't01',
    title: 'T01: Laws of Chemical Combination Master Comparison',
    subtitle: 'Complete synthesis of Lavoisier, Proust, Dalton, Richter, Gay-Lussac, and Avogadro laws with scope and pitfalls',
    headers: ['Law', 'Scientist (Year)', 'Core Condition', 'Canonical Example', 'Critical Exam Trap'],
    rows: [
      [
        'Conservation of Mass',
        'Lavoisier (1789)',
        'Closed vessel; non-nuclear',
        String.raw`12\,\mathrm{g\;C} + 32\,\mathrm{g\;O_2} \to 44\,\mathrm{g\;CO_2}`,
        'Escaped gas in an open flask appears as false mass loss',
      ],
      [
        'Definite Proportions',
        'Proust (1799)',
        'Pure stoichiometric compound',
        String.raw`\ce{H2O}: \text{always } 1:8 \text{ H:O mass}`,
        String.raw`\text{Fails for mixtures, berthollides, \& heavy water } \ce{D2O}`,
      ],
      [
        'Multiple Proportions',
        'Dalton (1803)',
        '2 elements forming $\\ge 2$ compounds',
        String.raw`\ce{CO}\,(12:16) \text{ vs } \ce{CO2}\,(12:32) \implies 1:2`,
        'Must fix mass of 1 element before computing integer ratio',
      ],
      [
        'Reciprocal Proportions',
        'Richter (1792)',
        '3 elements forming binary pairs',
        String.raw`\ce{CH4}\,(12:4),\,\ce{CO2}\,(12:32) \implies 1:8 = \ce{H2O}`,
        'Requires 3 elements; do not confuse with 2-element Dalton law',
      ],
      [
        "Gay-Lussac's Volumes",
        'Gay-Lussac (1808)',
        'Gases ONLY at same $T, P$',
        String.raw`\ce{2H2(g) + O2(g) -> 2H2O(g)} \; (2:1:2)`,
        'Condensed liquid water does NOT obey gaseous volume ratio',
      ],
      [
        "Avogadro's Law",
        'Avogadro (1811)',
        'Ideal gases at identical $T, P$',
        String.raw`22.414\,\mathrm{L}\,(1\,\mathrm{atm}) = N_A \text{ molecules}`,
        'Equal gas volumes have equal MOLECULES, not atoms or mass',
      ],
    ],
    keyTakeaway:
      'Classical mass and volume laws stem microscopically from Daltonian atom conservation paired with Avogadro counting ($V \\propto n$).',
  },
  {
    id: 't02',
    title: 'T02: Atomic Mass Quantities & 17 Essential Rounded Masses',
    subtitle: 'Distinguishing dimensionless relative weights, Daltons, single-atom gram masses, and periodic exam values',
    headers: ['Element', 'Symbol', 'Exam Atomic Mass ($\\mathrm{u}$)', '1 Atom Mass ($\\mathrm{g}$)', 'Key Compound Benchmark'],
    rows: [
      ['Hydrogen', String.raw`\mathrm{H}`, '1', String.raw`1/N_A \approx 1.66 \times 10^{-24}`, String.raw`\ce{H2O} = 18\,\mathrm{g\,mol^{-1}}`],
      ['Carbon', String.raw`\mathrm{C}`, '12', String.raw`12/N_A \approx 1.99 \times 10^{-23}`, String.raw`\ce{CO2} = 44,\; \text{Glucose} = 180`],
      ['Nitrogen', String.raw`\mathrm{N}`, '14', String.raw`14/N_A \approx 2.32 \times 10^{-23}`, String.raw`\ce{NH3} = 17,\; \text{Urea} = 60`],
      ['Oxygen', String.raw`\mathrm{O}`, '16', String.raw`16/N_A \approx 2.66 \times 10^{-23}`, String.raw`\ce{O2} = 32,\; \ce{O3} = 48`],
      ['Sodium', String.raw`\mathrm{Na}`, '23', String.raw`23/N_A \approx 3.82 \times 10^{-23}`, String.raw`\ce{NaOH} = 40,\; \ce{NaCl} = 58.5`],
      ['Magnesium / Al', String.raw`\mathrm{Mg / Al}`, '24 / 27', String.raw`(24\text{ or }27)/N_A`, String.raw`\ce{Al2(SO4)3} = 342\,\mathrm{g\,mol^{-1}}`],
      ['Phosphorus / S', String.raw`\mathrm{P / S}`, '31 / 32', String.raw`(31\text{ or }32)/N_A`, String.raw`\ce{H2SO4} = 98,\; \ce{P4} = 124,\; \ce{S8} = 256`],
      ['Chlorine', String.raw`\mathrm{Cl}`, '35.5', String.raw`35.5/N_A \text{ (avg)}`, String.raw`\text{Weighted: } 75\%\,{}^{35}\mathrm{Cl} + 25\%\,{}^{37}\mathrm{Cl}`],
      ['Potassium / Ca', String.raw`\mathrm{K / Ca}`, '39 / 40', String.raw`(39\text{ or }40)/N_A`, String.raw`\ce{CaCO3} = 100,\; \ce{K2Cr2O7} = 294`],
      ['Iron / Copper', String.raw`\mathrm{Fe / Cu}`, '56 / 63.5', String.raw`(56\text{ or }63.5)/N_A`, String.raw`\ce{Fe2O3} = 160,\; \ce{CuSO4.5H2O} = 249.5`],
      ['Zinc / Br / Ag', String.raw`\mathrm{Zn / Br / Ag}`, '65 / 80 / 108', String.raw`(65,80,108)/N_A`, String.raw`\ce{AgNO3} = 170,\; \ce{AgCl} = 143.5`],
    ],
    keyTakeaway:
      'Never confuse Relative Atomic Mass $A_r$ (dimensionless), Atomic Mass ($\\mathrm{u}$), Single-Atom Mass ($M/N_A\\text{ g}$), and Molar Mass ($\\mathrm{g\\,mol^{-1}}$).',
  },
  {
    id: 't03',
    title: 'T03: STP Gas Volume Conventions & Universal Constants',
    subtitle: 'Official IUPAC vs classical STP definitions, SATP, and SI 2019 exact constants',
    headers: ['Standard / Constant', 'Temperature / Definition', 'Pressure / Exact Numerical Value', 'Gas Molar Volume / Units'],
    rows: [
      ['Classical STP (legacy)', String.raw`273.15\,\mathrm{K} \;(0^\circ\mathrm{C})`, String.raw`1\,\mathrm{atm} \;(101.325\,\mathrm{kPa})`, String.raw`V_m = 22.414\,\mathrm{L\,mol^{-1}}`],
      ['Modern IUPAC STP (post-1982)', String.raw`273.15\,\mathrm{K} \;(0^\circ\mathrm{C})`, String.raw`1\,\mathrm{bar} \;(100.000\,\mathrm{kPa})`, String.raw`V_m = 22.711\,\mathrm{L\,mol^{-1}}`],
      ['SATP (Ambient Condition)', String.raw`298.15\,\mathrm{K} \;(25^\circ\mathrm{C})`, String.raw`1\,\mathrm{bar}`, String.raw`V_m = 24.789\,\mathrm{L\,mol^{-1}}`],
      ['Avogadro Constant $N_A$', 'SI Exact Defining Constant (2019)', String.raw`6.02214076 \times 10^{23}`, String.raw`\mathrm{mol^{-1}}`],
      ['Unified Atomic Mass $1\\,\\mathrm{u}$', String.raw`\frac{1}{12}m({}^{12}\mathrm{C})`, String.raw`1.660539 \times 10^{-27}`, String.raw`\mathrm{kg}\; (1.6605 \times 10^{-24}\,\mathrm{g})`],
      ['Gas Constant $R$ (L·atm)', 'Energy / (mol·K) in litre-atm', String.raw`0.082057`, String.raw`\mathrm{L\cdot atm\,mol^{-1}\,K^{-1}}`],
      ['Gas Constant $R$ (L·bar / SI)', 'Energy / (mol·K) in bar / Joule', String.raw`0.083145 \; / \; 8.31446`, String.raw`\mathrm{L\cdot bar\,mol^{-1}\,K^{-1}} \; / \; \mathrm{J\,mol^{-1}\,K^{-1}}`],
    ],
    keyTakeaway:
      'Always read whether an exam question specifies $1\\text{ bar}$ ($22.71\\text{ L/mol}$) or $1\\text{ atm}$ ($22.41\\text{ L/mol}$) before calculating ideal-gas moles.',
  },
  {
    id: 't04',
    title: 'T04: Empirical vs. Molecular Pairs & Fraction Multipliers',
    subtitle: 'Rapid integer fraction-clearing multipliers and classic organic molecular scaling families',
    headers: ['Fractional Decimal Ratio', 'Exact Rational Form', 'Multiply ALL Ratios By', 'Example Empirical Pair', 'Molecular Homolog Family ($k$)'],
    rows: [
      ['$.50$ ($0.50, 1.50, 2.50$)', String.raw`1/2, \; 3/2, \; 5/2`, String.raw`\times 2`, String.raw`\ce{Fe} : \ce{O} = 1 : 1.5 \to \ce{Fe2O3}`, String.raw`\ce{CH2O}\,(M_E=30): k=2\to \ce{C2H4O2}, k=6\to \ce{C6H12O6}`],
      ['$.33$ or $.67$ ($1.33, 1.67$)', String.raw`4/3, \; 5/3`, String.raw`\times 3`, String.raw`1 : 1.33 \to 3 : 4`, String.raw`\ce{CH}\,(M_E=13): k=2\to \ce{C2H2}, k=6\to \ce{C6H6}`],
      ['$.25$ or $.75$ ($1.25, 1.75$)', String.raw`5/4, \; 7/4`, String.raw`\times 4`, String.raw`1 : 1.25 \to 4 : 5`, String.raw`\ce{CH2}\,(M_E=14): k=2\to \ce{C2H4}, k=3\to \ce{C3H6}`],
      ['$.20$ or $.40$ ($1.20, 1.40$)', String.raw`6/5, \; 7/5`, String.raw`\times 5`, String.raw`1 : 1.20 \to 5 : 6`, String.raw`\ce{NO2}\,(M_E=46): k=2\to \ce{N2O4}\,(M=92)`],
      ['Within $\\pm 0.03$ of Integer', String.raw`n \pm 0.02`, String.raw`\text{Round cleanly only here}`, String.raw`1.99 \to 2`, String.raw`\ce{H2O2} \to \ce{HO}\,(M_E=17, k=2, M=34)`],
    ],
    keyTakeaway:
      'Never round a decimal between $0.15$ and $0.85$! Identify the fractional denominator ($2, 3, 4,$ or $5$) and multiply EVERY element subscript uniformly.',
  },
  {
    id: 't05',
    title: 'T05: Matter Classification & Physical Separation Matrix',
    subtitle: 'Diagnostic properties differentiating solids/liquids/gases and laboratory separation principles',
    headers: ['Technique / State', 'Scope & Mixture Type', 'Controlling Physical Property', 'Chemical Change Status'],
    rows: [
      ['Filtration', 'Insoluble solid + liquid (sand + $\\ce{H2O}$)', 'Particle diameter vs filter pore size', 'Purely physical separation'],
      ['Simple Distillation', 'Miscible liquids (large $\\Delta T_b > 25^\\circ\\text{C}$) or salt + solvent', 'Boiling point & vapour pressure difference', 'Purely physical phase change'],
      ['Fractional Distillation', 'Close-boiling miscible liquids (crude oil, acetone + $\\ce{H2O}$)', 'Repeated condensation-vaporization plates', 'Purely physical'],
      ['Chromatography', 'Trace pigments, amino acids, isomers', 'Differential adsorption / partition coefficient', 'Purely physical'],
      ['Separating Funnel / Decantation', 'Immiscible liquids (oil + water, $\\ce{CCl4 + H2O}$)', 'Density difference & immiscibility', 'Purely physical'],
      ['Sublimation / Recrystallization', 'Camphor / $\\ce{I2}$ / $\\ce{NH4Cl}$ or soluble salt purification', 'Direct solid–vapour transition / temperature solubility curve', 'Purely physical'],
    ],
    keyTakeaway:
      'Every mixture can be separated into its pure components using differences in physical properties without breaking covalent/ionic chemical bonds.',
  },
  {
    id: 't06',
    title: 'T06: Atomicity, Dissociation & Ion-Counting Benchmarks',
    subtitle: 'Distinguishing molecule count, atom count, crystal formula-unit count, and total ion count per mole',
    headers: ['Substance (1 mol)', 'Entity Nature', 'Atoms per Unit', 'Total Constituent Atoms (1 mol)', 'Dissociated Ions (aq, 1 mol)'],
    rows: [
      [String.raw`\ce{He / Ne / Ar}`, 'Monoatomic gas', '1', String.raw`1\,N_A`, String.raw`0 \text{ (non-electrolyte)}`],
      [String.raw`\ce{H2 / N2 / O2}`, 'Diatomic element molecule', '2', String.raw`2\,N_A`, String.raw`0`],
      [String.raw`\ce{O3 / H2O / CO2}`, 'Triatomic molecule', '3', String.raw`3\,N_A`, String.raw`0 \text{ (weak/none)}`],
      [String.raw`\ce{P4 / NH3}`, 'Tetra-atomic molecule', '4', String.raw`4\,N_A`, String.raw`0 \text{ (negligible)}`],
      [String.raw`\ce{CH4}`, 'Penta-atomic molecule', '5', String.raw`5\,N_A \; (10\,N_A\; e^-)`, String.raw`0`],
      [String.raw`\ce{S8 / C6H12O6}`, String.raw`Polyatomic covalent ($\ce{S8}$ / Glucose)`, '8 / 24', String.raw`8\,N_A \; / \; 24\,N_A`, String.raw`0`],
      [String.raw`\ce{NaCl / CaCl2}`, 'Ionic crystal formula unit', '2 / 3', String.raw`2\,N_A \; / \; 3\,N_A`, String.raw`2\,N_A \; / \; 3\,N_A`],
      [String.raw`\ce{Al2(SO4)3}`, 'Complex ionic formula unit', '17', String.raw`17\,N_A \; (12\,N_A\text{ O atoms})`, String.raw`5\,N_A \; (2\,\ce{Al^{3+}} + 3\,\ce{SO4^{2-}})`],
    ],
    keyTakeaway:
      'One mole always equals $N_A$ formula entities, but total atom count multiplies by atomicity and total ion count multiplies by $(\\nu_+ + \\nu_-)$.',
  },
  {
    id: 't07',
    title: 'T07: Canonical IISER Stoichiometry Archetypes & Solvers',
    subtitle: 'Diagnostic playbook mapping question input signatures straight to optimal algebraic shortcuts',
    headers: ['Archetype', 'Signature Input Data', 'Core Mathematical Equation', 'Common Exam Pitfall'],
    rows: [
      ['1. Single-Reactant Mass', 'One pure mass $m_A$, excess $B$', String.raw`m_B = \frac{m_A}{M_A}\frac{\nu_B}{\nu_A}M_B`, 'Using mass ratio instead of mole ratio'],
      ['2. Limiting Reagent', '2+ initial reactant quantities', String.raw`\xi_{\max} = \min(n_{i,0}/|\nu_i|)`, 'Picking smallest mass in grams without dividing by $\\nu_i M_i$'],
      ['3. Ore % Purity', 'Impure mineral mass $+ \\%\\text{purity}$', String.raw`m_{\text{pure}} = m_{\text{ore}} \times (\%\\text{Purity}/100)`, 'Applying purity at the product end instead of feed'],
      ['4. Reaction % Yield', 'Actual recovered mass $+ \\%\\text{yield}$', String.raw`m_{\text{actual}} = m_{\text{theor}} \times (\%\\text{Yield}/100)`, 'Dividing instead of multiplying when computing actual product'],
      ['5. Solution Titration', 'Molarity $C$ + Volume $V(\\text{mL})$', String.raw`\frac{C_A V_A}{\nu_A} = \frac{C_B V_B}{\nu_B}`, 'Using $C_1 V_1 = C_2 V_2$ on non-1:1 reactions like $\\ce{H2SO4+2NaOH}$'],
      ['6. Multistep Sequence', 'Yields $Y_1\\%, Y_2\\%$ in series', String.raw`Y_{\text{net}} = 100 \prod_k (Y_k/100)`, 'Adding step yields instead of multiplying fractions'],
      ['7. Binary Solid Mixture', '$m_{\\text{mix}}$ total + $1$ gas/precipitate', String.raw`n_1 M_1 + n_2 M_2 = m_{\text{mix}}`, 'Assuming 50%–50% composition without solving simultaneous equations'],
      ['8. Unbalanced POAC', 'Intermediate products skipped', String.raw`a_X(R) n_R = a_X(P) n_P`, 'Applying POAC when element $X$ splits into two products'],
    ],
    keyTakeaway:
      'Isolate the pure limiting mole extent $\\xi_{\\max}$ first — every single stoichiometry variant reduces cleanly to scaling by $\\nu_{\\text{target}} \\xi_{\\max}$.',
  },
  {
    id: 't08',
    title: "T08: Dalton's 1808 Atomic Postulates vs. Modern Chemistry",
    subtitle: 'Exact demarcation of what remains strictly valid vs. what required subatomic & quantum revision',
    headers: ['Dalton Postulate (1808)', 'Modern Atomic Status', 'Scientific Discovery & Modification', 'IISER Exam Implication'],
    rows: [
      [
        'Matter consists of indivisible atoms',
        'Modified (Subatomic)',
        'Atoms contain $p^+, n^0, e^-$; quarks reside inside nucleons',
        'Atoms remain the smallest unit preserving chemical identity in reactions',
      ],
      [
        'All atoms of one element have identical mass & properties',
        'Modified (Isotopes)',
        String.raw`Isotopes ({}^{12}\mathrm{C},{}^{14}\mathrm{C}) share Z but differ in neutron mass`,
        'Atomic number $Z$, NOT atomic mass, uniquely defines an element',
      ],
      [
        'Atoms of different elements differ completely in all properties',
        'Modified (Isobars)',
        String.raw`Isobars ({}^{40}_{18}\mathrm{Ar},{}^{40}_{20}\mathrm{Ca}) share nucleon number A=40`,
        'Equal mass number does not imply identical element identity',
      ],
      [
        'Atoms combine in simple fixed whole-number ratios',
        'Largely Valid (Daltonides)',
        'Holds for molecular compounds; minor deviations in berthollides ($\\ce{Fe_{0.95}O}$)',
        'Directly underlies Definite Proportions and Multiple Proportions',
      ],
      [
        'Chemical reactions reorganize existing intact atoms',
        'Strictly Valid (Non-Nuclear)',
        'Atoms are never created or destroyed chemically ($\\Delta E \\ll m c^2$)',
        'Exact foundation of balanced chemical equations & Lavoisier conservation',
      ],
    ],
    keyTakeaway:
      "Isotopes and isobars forced chemistry to shift the definition of elemental identity from atomic mass (Dalton 1808) to nuclear proton charge $Z$ (Moseley 1913).",
  },
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    category: 'Mole Concept',
    severity: 'critical',
    title: 'Using 22.4 L/mol for Liquid Water or Non-Ideal STP Pressures',
    description:
      'Blindly multiplying by $22.4\\text{ L mol}^{-1}$ regardless of phase (liquid vs gas) or pressure standard ($1\\text{ atm}$ vs IUPAC $1\\text{ bar}$).',
    wrongAssumption: '$1\\text{ mol}$ of $\\ce{H2O}$ at $273\\text{ K}$ ($0^\\circ\\text{C}$) occupies $22.4\\text{ L}$.',
    correctRule:
      '$22.414\\text{ L mol}^{-1}$ holds ONLY for ideal GASES at $273.15\\text{ K}, 1\\text{ atm}$ ($22.711\\text{ L mol}^{-1}$ at $1\\text{ bar}$). Liquid $\\ce{H2O}$ weighs $18\\text{ g}$ with $\\rho = 1\\text{ g/mL} \\implies 18\\text{ mL}$ ($0.018\\text{ L}$)!',
    trapScenario:
      'Comparing molecules in "$22.4\\text{ L } \\ce{H2(g)}$ at STP" vs "$22.4\\text{ L } \\ce{H2O(l)}$": liquid water contains $22400/18 \\approx 1244\\text{ mol}$ ($>1000\\times$ more)!',
  },
  {
    id: 'trap-02',
    category: 'Limiting Reagent',
    severity: 'critical',
    title: 'Picking Limiting Reagent from Raw Grams or Raw Mole Count',
    description:
      'Identifying the limiting reagent simply as whichever reactant has the smallest mass or smallest raw number of moles without dividing by stoichiometric coefficient $\\nu_i$.',
    wrongAssumption:
      'In $\\ce{N2 + 3H2 -> 2NH3}$, mixing $3\\text{ mol } \\ce{N2}$ and $7\\text{ mol } \\ce{H2}$ makes $\\ce{N2}$ limiting because $3 < 7$.',
    correctRule:
      'Compare normalized extents $n_i / \\nu_i$: $\\ce{N2} \\implies 3/1 = 3.00$; $\\ce{H2} \\implies 7/3 = 2.33$. Since $2.33 < 3.00$, $\\ce{H2}$ IS the limiting reagent!',
    trapScenario:
      String.raw`Examiners intentionally supply a larger mole count for the species having a larger stoichiometric coefficient ($\ce{3H2}, \ce{5O2}$).`,
  },
  {
    id: 'trap-03',
    category: 'Mole Concept',
    severity: 'critical',
    title: 'Confusing Equal Mass vs. Equal Moles vs. Atomicity Counts',
    description:
      'Assuming equal masses contain equal particle numbers, or assuming equal gas volumes always hold equal total atom counts.',
    wrongAssumption:
      '$32\\text{ g } \\ce{O2}$ and $32\\text{ g } \\ce{O3}$ contain the same number of molecules; $1\\text{ mol } \\ce{CH4}$ has the same atoms as $1\\text{ mol } \\ce{CO2}$.',
    correctRule:
      'Equal masses obey $N_1/N_2 = M_2/M_1$ (lighter molar mass has MORE molecules). Total atoms equal $n \\times \\text{Atomicity} \\times N_A$ ($\\ce{O2}$ and $\\ce{O3}$ have equal O ATOMS for equal mass!).',
    trapScenario:
      '"Which has the maximum number of atoms among $16\\text{ g } \\ce{CH4}, 18\\text{ g } \\ce{H2O}, 16\\text{ g } \\ce{O2}$?" Answer: $16\\text{ g } \\ce{CH4} = 1 \\times 5 = 5\\,N_A$ atoms.',
  },
  {
    id: 'trap-04',
    category: 'Stoichiometry',
    severity: 'critical',
    title: 'Reversing Percentage Purity and Percentage Yield Directions',
    description:
      'Dividing instead of multiplying by purity, OR applying impurity factors after stoichiometry instead of scaling reactant feed down first.',
    wrongAssumption:
      'In reaction of $200\\text{ g}$ of $50\\%$ pure $\\ce{CaCO3}$ at $75\\%$ yield, calculate product from $200\\text{ g}$ and multiply both percentages randomly.',
    correctRule:
      'Purity reduces reactant mass BEFORE finding moles: $m_{\\text{pure}} = m_{\\text{sample}}(\\%\\text{Purity}/100)$. Yield reduces product AFTER LR calculation: $\\text{Actual} = \\text{Theor}(\\%\\text{Yield}/100)$.',
    trapScenario:
      'Ore-to-metal smelting problems where inert rock gangue inflates weighed sample mass.',
  },
  {
    id: 'trap-05',
    category: 'Empirical Formula',
    severity: 'critical',
    title: 'Blindly Rounding $1.5$, $1.33$, or $1.25$ Mole Ratios to Nearest Integer',
    description:
      'Treating normalized empirical mole decimals like $1.5$ or $1.33$ as experimental noise and rounding them directly to $2$ or $1$.',
    wrongAssumption:
      'A ratio of $\\ce{Fe}:\\ce{O} = 1 : 1.50$ rounds to $\\ce{Fe}:\\ce{O} = 1 : 2$ ($\\ce{FeO2}$).',
    correctRule:
      'Fractional parts like $.50$ ($1/2$), $.33$ ($1/3$), $.25$ ($1/4$), $.20$ ($1/5$) are exact stoichiometric fractions! Multiply EVERY subscript across the formula by $2, 3, 4,$ or $5$ ($\\ce{Fe2O3}$).',
    trapScenario:
      'Questions deliberately construct $\\ce{Fe2O3}$, $\\ce{Al2(SO4)3}$, or $\\ce{C3H8O}$ fractions ending near $.33$, $.50$, $.67$.',
  },
  {
    id: 'trap-06',
    category: 'Atomic Masses',
    severity: 'high',
    title: 'Conflating $A_r$, Atomic Mass ($\\mathrm{u}$), Single-Atom Mass ($\\mathrm{g}$), and Molar Mass',
    description:
      'Treating the number $16$ for Oxygen interchangeably as dimensionless weight, single atom mass in grams, and molar mass.',
    wrongAssumption:
      '"Mass of 1 Oxygen atom is $16\\text{ g}$" or "Relative atomic mass has unit $\\text{amu}$".',
    correctRule:
      '$A_r = 16$ is dimensionless; $1$ atom weighs $16\\text{ u} = 16/N_A \\approx 2.66 \\times 10^{-23}\\text{ g}$; $1$ mole ($N_A$ atoms) weighs $16\\text{ g mol}^{-1}$.',
    trapScenario:
      'Scale redefinition questions ("If $1\\text{ u}$ is redefined as $1/6$th of $^{12}\\text{C}$, what happens to the actual mass of 1 C atom in grams?" -> UNCHANGED!).',
  },
  {
    id: 'trap-07',
    category: 'Atomic Masses',
    severity: 'high',
    title: 'Isotopic Abundance Mass-Fraction vs. Mole-Fraction & Unweighted Mean',
    description:
      'Taking $(m_1 + m_2)/2$ instead of natural abundance weighted mean $\\sum f_i m_i$, or checking abundances that do not sum to $100\\%$.',
    wrongAssumption:
      'Natural Chlorine ($^{35}\\text{Cl}, {}^{37}\\text{Cl}$) has average atomic weight $(35 + 37)/2 = 36\\text{ u}$.',
    correctRule:
      String.raw`Weight by normalized number/mole fractions: $0.75(35) + 0.25(37) = 35.5\text{ u}$ ($\sum f_i = 1$).`,
    trapScenario:
      'Isotope abundance MCQs where one option corresponds to the naive $(A_1 + A_2)/2$ average.',
  },
  {
    id: 'trap-08',
    category: 'Empirical Formula',
    severity: 'high',
    title: 'Forgetting Factor of 2 in Combustion H-Extraction & Oxygen Difference',
    description:
      'Writing $n_{\\mathrm{H}} = n_{\\ce{H2O}}$ instead of $2\\,n_{\\ce{H2O}}$, or taking oxygen mass directly from $\\ce{CO2}$ without subtracting C+H from sample weight.',
    wrongAssumption:
      '$18\\text{ g}$ of $\\ce{H2O}$ contains $1\\text{ mol}$ of H atoms ($1\\text{ g H}$).',
    correctRule:
      '$1\\text{ mol } \\ce{H2O}$ holds TWO moles of H atoms ($2\\text{ g H}$)! Extract C via $12/44\\,m_{\\ce{CO2}}$, H via $2/18\\,m_{\\ce{H2O}}$, and O ONLY via $m_{\\text{sample}} - (m_{\\mathrm{C}} + m_{\\mathrm{H}})$.',
    trapScenario:
      'Combustion analysis furnaces burn with external excess $\\ce{O2}$, so trapped oxygen includes tank $\\ce{O2}$ — NEVER assign trapped O to the fuel!',
  },
  {
    id: 'trap-09',
    category: 'Solution Stoichiometry',
    severity: 'high',
    title: 'Applying $C_1 V_1 = C_2 V_2$ Directly to Non-1:1 Titrations & Solvent Volume',
    description:
      String.raw`Using dilution identity $M_1 V_1 = M_2 V_2$ for polyprotic acid-base reactions ($\ce{H2SO4 + 2NaOH}$) OR dividing by solvent volume instead of total solution volume.`,
    wrongAssumption:
      '$40\\text{ mL}$ of $0.5\\text{ M } \\ce{H2SO4}$ is neutralized by $40\\text{ mL}$ of $0.5\\text{ M } \\ce{NaOH}$.',
    correctRule:
      'Always use stoichiometric titration equivalence: $\\frac{C_A V_A}{\\nu_A} = \\frac{C_B V_B}{\\nu_B}$. For $\\ce{H2SO4 + 2NaOH}$, $1$ mol acid needs $2$ mol base ($80\\text{ mL}$)!',
    trapScenario:
      'Neutralization problems pairing monoprotic $\\ce{NaOH}$ with diprotic $\\ce{H2SO4}$ or triprotic $\\ce{H3PO4}$.',
  },
  {
    id: 'trap-10',
    category: 'Laws of Combination',
    severity: 'high',
    title: 'Open-Vessel Mass Loss & Non-Stoichiometric Heavy Water',
    description:
      'Concluding Conservation of Mass fails when gas escapes an open crucible, or expecting heavy water $\\ce{D2O}$ to keep the $1:8$ mass ratio of $\\ce{H2O}$.',
    wrongAssumption:
      'Heating $\\ce{CaCO3}$ in air converts $100\\text{ g}$ into $56\\text{ g}$ residue, disproving Lavoisier conservation.',
    correctRule:
      String.raw`Total mass in a closed vessel is exact ($56\text{ g }\ce{CaO} + 44\text{ g }\ce{CO2} = 100\text{ g}$). Definite Proportions assumes fixed natural isotopic composition ($\ce{D2O}$ is $4:16 = 1:4$).`,
    trapScenario:
      'Conceptual assertion-reason statements testing conditions of Lavoisier and Proust laws.',
  },
  {
    id: 'trap-11',
    category: 'Percentage Composition',
    severity: 'high',
    title: 'Confusing Mass Percentage with Atom-Count Percentage',
    description:
      'Equating element percentage by mass directly to its fractional subscript count.',
    wrongAssumption:
      'Since $\\ce{H2O}$ has $2$ H atoms and $1$ O atom, Hydrogen makes up $66.7\\%$ of water mass.',
    correctRule:
      'Atom-count % of H in $\\ce{H2O}$ is $2/3 = 66.7\\%$, but MASS % is $2/18 = 11.11\\%$ ($88.89\\%$ O by mass)!',
    trapScenario:
      String.raw`Qualitative comparisons of lightness vs population share in hydrides like $\ce{CH4}$ ($12/16 = 75\%$ mass C yet only $20\%$ atom count!).`,
  },
  {
    id: 'trap-12',
    category: 'Chemical Equations',
    severity: 'high',
    title: 'Altering Molecular Subscripts Instead of Coefficients While Balancing',
    description:
      'Changing $\\ce{H2O -> H2O2}$ or $\\ce{O2 -> O}$ in order to make atom counts match.',
    wrongAssumption:
      'Balance $\\ce{H2 + O2 -> H2O}$ by writing $\\ce{H2 + O2 -> H2O2}$.',
    correctRule:
      String.raw`NEVER touch formula subscripts (that transforms water into toxic hydrogen peroxide!). Balance ONLY using front stoichiometric coefficients ($\ce{2H2 + O2 -> 2H2O}$).`,
    trapScenario:
      'Introductory equation recognition and atom-counting error traps.',
  },
  {
    id: 'trap-13',
    category: 'Stoichiometry',
    severity: 'medium',
    title: 'Applying POAC When One Element Splits Across Multiple Products',
    description:
      'Equating $a_X(R) n_R = a_X(P) n_P$ for a single product when the target element also enters a byproduct.',
    wrongAssumption:
      'All Carbon from partial combustion of $\\ce{CH4}$ enters $\\ce{CO2}$, giving $n(\\ce{CH4}) = n(\\ce{CO2})$.',
    correctRule:
      'POAC tracks an element cleanly into a single formula ONLY if $100\\%$ of that element goes there; otherwise sum across ALL products containing $X$: $n_{\\ce{CH4}} = n_{\\ce{CO2}} + n_{\\ce{CO}}$.',
    trapScenario:
      'Incomplete combustion or disproportionation reactions producing two oxidation products of the same element.',
  },
  {
    id: 'trap-14',
    category: 'Eudiometry',
    severity: 'high',
    title: 'Ignoring $\\ce{H2O(l)}$ Condensation Volume Shrinkage in Spark Combustion',
    description:
      'Treating steam as still a gas at $25^\\circ\\text{C}$ after cooling a eudiometer spark tube.',
    wrongAssumption:
      'Burning $10\\text{ mL } \\ce{CH4} + 20\\text{ mL } \\ce{O2} \\to 10\\text{ mL } \\ce{CO2} + 20\\text{ mL } \\ce{H2O}$ leaves $30\\text{ mL}$ total gas.',
    correctRule:
      'Once cooled to room temperature ($25^\\circ\\text{C}$), $\\ce{H2O}$ condenses to liquid ($\\approx 0.01\\text{ mL}$, negligible gas volume), leaving only $10\\text{ mL } \\ce{CO2}$!',
    trapScenario:
      'Eudiometry volume-contraction numericals where $20\\text{ mL}$ condensation error throws off $y$ determination.',
  },
  {
    id: 'trap-15',
    category: 'Entities & Classification',
    severity: 'medium',
    title: 'Mistaking Homogeneous Solutions & Alloys for Pure Compounds',
    description:
      'Assuming optically uniform phase equals pure chemical compound.',
    wrongAssumption:
      'Filtered air, $22\\text{K}$ gold alloy, brass, and clear brine are pure substances.',
    correctRule:
      'Alloys and true solutions are homogeneous MIXTURES because their component proportions can vary continuously and be separated physically.',
    trapScenario:
      'NCERT classification lists testing Air, Milk, Brass, Ozone, and NaCl.',
  },
  {
    id: 'trap-16',
    category: 'Entities & Classification',
    severity: 'medium',
    title: 'Calling Ionic Lattice Solids Isolated "Molecules"',
    description:
      'Using "molecular mass" for giant 3D crystal frameworks like $\\ce{NaCl}$, $\\ce{CaCO3}$, or $\\ce{SiO2}$.',
    wrongAssumption:
      'A crystal of table salt contains discrete neutral $\\ce{NaCl}$ molecules.',
    correctRule:
      'Ionic crystals form extended $3\\text{D}$ alternating lattices with $6$-coordinated $\\ce{Na^+}$ and $\\ce{Cl^-}$ ions; quantify using **formula-unit mass** ($58.5\\text{ u}$).',
    trapScenario:
      'Conceptual distinction between molecular mass vs formula mass in ionic compounds.',
  },
  {
    id: 'trap-17',
    category: 'Mole Concept',
    severity: 'medium',
    title: 'Applying Vapour Density $\\times 2$ When Reference Gas is Not $\\ce{H2}$',
    description:
      'Using $M = 2 \\times \\text{VD}$ blindly when density is stated relative to $\\ce{CH4}$, $\\ce{O2}$, or $\\ce{He}$.',
    wrongAssumption:
      'Relative density $= 4$ with respect to $\\ce{He}$ implies $M = 2 \\times 4 = 8$.',
    correctRule:
      'Standard Vapour Density is strictly relative to $\\ce{H2}$ ($M=2$). Relative to reference gas $R$, $M_{\\text{gas}} = \\text{RD} \\times M_R$ ($4 \\times 4 = 16\\text{ g/mol}$)!',
    trapScenario:
      'Examiners specify "vapour density with respect to methane is 2" -> $M = 2 \\times 16 = 32\\text{ g/mol}$.',
  },
  {
    id: 'trap-18',
    category: 'Empirical Formula',
    severity: 'medium',
    title: 'Treating Empirical Formula as Molecular Formula Without $k$ Check',
    description:
      'Stopping once empirical formula $\\ce{CH2O}$ or $\\ce{NO2}$ is found without dividing $M_{\\text{molecular}}/M_{\\text{empirical}}$.',
    wrongAssumption:
      'Empirical formula equals molecular formula unless ions exist.',
    correctRule:
      'Compute $k = M_{\\text{molecular}} / M_{\\text{empirical}}$ ($\\ce{CH2O}$ has $M_E = 30$; if $\\text{VD} = 45 \\implies M_M = 90 \\implies k = 3 \\implies \\ce{C3H6O3}$, lactic acid!).',
    trapScenario:
      'Seeing $40\\%\\text{ C}, 6.67\\%\\text{ H}, 53.33\\%\\text{ O}$ and picking Glucose $\\ce{C6H12O6}$ from memory when $\\text{VD} = 30$ makes it Acetic Acid $\\ce{C2H4O2}$!',
  },
  {
    id: 'trap-19',
    category: 'Percentage Composition',
    severity: 'medium',
    title: 'Computing % Water of Hydration Over Anhydrous Mass',
    description:
      'Setting denominator to $M_{\\text{anhydrous}}$ instead of total hydrated salt mass $M_{\\text{anhydrous}} + 18x$.',
    wrongAssumption:
      '$\\%\\text{H}_2\\text{O}$ in $\\ce{CuSO4.5H2O} = 90 / 159.5 = 56.4\\%$.',
    correctRule:
      'Percent composition divides component mass by COMPLETE molar mass: $90 / (159.5 + 90) = 90 / 249.5 \\approx 36.07\\%$!',
    trapScenario:
      'Gravimetric hydrate loss MCQs offering both $90/159.5$ and $90/249.5$ as options.',
  },
  {
    id: 'trap-20',
    category: 'Chemical Equations',
    severity: 'medium',
    title: 'Reading Stoichiometric Coefficients Directly as Mass Ratios',
    description:
      'Assuming $\\ce{N2 + 3H2 -> 2NH3}$ reacts $1\\text{ g } \\ce{N2}$ with $3\\text{ g } \\ce{H2}$ to yield $2\\text{ g } \\ce{NH3}$.',
    wrongAssumption:
      'Coefficients tell reactant combining weights in grams.',
    correctRule:
      'Coefficients represent MOLE and ideal-gas VOLUME ratios ($1:3:2$). Multiply by molar masses ($28, 2, 17$) to obtain mass combining ratio $28 : 6 : 34 = 14 : 3 : 17$!',
    trapScenario:
      'Mixing $10\\text{ g } \\ce{N2}$ and $30\\text{ g } \\ce{H2}$ assuming $1:3$ exact reaction!',
  },
  {
    id: 'trap-21',
    category: 'Sequential Yield',
    severity: 'medium',
    title: 'Adding Sequential Yields Instead of Multiplying Efficiency Fractions',
    description:
      'Evaluating overall multi-step synthesis yield as arithmetic sum or average of step percentages.',
    wrongAssumption:
      'Two steps with $80\\%$ and $50\\%$ yield give $65\\%$ average yield.',
    correctRule:
      'Yields compound multiplicatively: $\\%Y_{\\text{net}} = 0.80 \\times 0.50 \\times 100 = 40\\%$!',
    trapScenario:
      'Two-step organic/inorganic industrial synthesis yield chains.',
  },
  {
    id: 'trap-22',
    category: 'Dalton Theory',
    severity: 'medium',
    title: 'Assuming Every Molecule Represents a Chemical Compound',
    description:
      'Equating molecular geometry ($\\ge 2$ bonded atoms) with chemical compounds.',
    wrongAssumption:
      '$\\ce{O2}$, $\\ce{O3}$, $\\ce{P4}$, and $\\ce{S8}$ are chemical compounds because they consist of molecules.',
    correctRule:
      'Molecules composed of identical atoms (same $Z$) are **molecular ELEMENTS**. A **compound** strictly requires $2$ or more DIFFERENT elements chemically bonded.',
    trapScenario:
      'Introductory classification questions distinguishing $\\ce{O3}$ (element) from $\\ce{CO}$ (compound).',
  },
  {
    id: 'trap-23',
    category: 'Mixture Composition',
    severity: 'medium',
    title: 'Averaging Mixture Molar Mass by Mass Fractions Instead of Mole Fractions',
    description:
      'Calculating $\\bar{M} = w_1 M_1 + w_2 M_2$ when mass % ($w_i$) is provided.',
    wrongAssumption:
      '$50\\%$ by mass $\\ce{H2}$ ($M=2$) + $50\\%$ by mass $\\ce{O2}$ ($M=32$) has average molar mass $0.5(2) + 0.5(32) = 17\\text{ g/mol}$.',
    correctRule:
      'Take $100\\text{ g}$ mixture: $n_{\\ce{H2}} = 50/2 = 25\\text{ mol}$, $n_{\\ce{O2}} = 50/32 = 1.56\\text{ mol}$. Total $m/n = 100 / 26.56 \\approx 3.76\\text{ g/mol}$!',
    trapScenario:
      'Distinguishing equal-mass gas mixtures (harmonic average) from equimolar gas mixtures (arithmetic average).',
  },
  {
    id: 'trap-24',
    category: 'Limiting Reagent',
    severity: 'medium',
    title: 'Assuming All Reactants Reach Zero Simultaneously When LR Stops',
    description:
      'Computing final reaction mixture ignoring unreacted leftover excess reagent.',
    wrongAssumption:
      'After reaction stops, ONLY products remain in the vessel.',
    correctRule:
      'Only the Limiting Reagent hits $0$; excess reagent mass $m_{\\text{left}} = (n_{0} - \\nu \\xi_{\\max})M$ remains physically present in the final vessel (mandatory when tracking total final pressure or mass conservation!).',
    trapScenario:
      'Total final gas pressure / volume questions after sparking non-stoichiometric gas mixtures.',
  },
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'test-01',
    title: 'Isotope Natural Abundance Reverse Calculation (Boron)',
    module: 'Atomic and Molecular Masses',
    given: String.raw`{}^{10}\mathrm{B} \; (10.0\,\mathrm{u}), \quad {}^{11}\mathrm{B} \; (11.0\,\mathrm{u}), \quad \bar{A} = 10.80\,\mathrm{u}`,
    formula: String.raw`\%_{\text{heavy}} = \frac{\bar{A} - m_{\text{light}}}{m_{\text{heavy}} - m_{\text{light}}} \times 100`,
    calculation: String.raw`f_{11} = \frac{10.80 - 10.0}{11.0 - 10.0} = 0.80 \implies 80\% \; {}^{11}\mathrm{B}, \; 20\% \; {}^{10}\mathrm{B}`,
    result: '80% (¹¹B) & 20% (¹⁰B)',
    unit: 'Atom/Mole %',
    keyTakeaway: 'Lever ratio gives immediate abundance without expanding linear simultaneous equations.',
  },
  {
    id: 'test-02',
    title: 'Chlorine Weighted-Average Atomic Weight',
    module: 'Atomic and Molecular Masses',
    given: String.raw`{}^{35}\mathrm{Cl}: \; 75.77\% \; (34.969\,\mathrm{u}), \quad {}^{37}\mathrm{Cl}: \; 24.23\% \; (36.966\,\mathrm{u})`,
    formula: String.raw`\bar{A} = f_1 m_1 + f_2 m_2`,
    calculation: String.raw`\bar{A} = 0.7577(34.969) + 0.2423(36.966) = 26.496 + 8.957 = 35.453\,\mathrm{u}`,
    result: '35.453 u',
    unit: 'u (Da)',
    keyTakeaway: 'Explains why chlorine periodic table weight is fractional (~35.5 u) despite integer nucleons.',
  },
  {
    id: 'test-03',
    title: 'Single-Entity Mass & Atom Count Comparison (CH₄ vs O₂)',
    module: 'Mole Concept and Molar Mass',
    given: String.raw`16\,\mathrm{g\;CH_4} \; (M=16) \text{ vs } 16\,\mathrm{g\;O_2} \; (M=32)`,
    formula: String.raw`N_{\text{atoms}} = \frac{m}{M} \times \text{Atomicity} \times N_A, \quad m_1 = \frac{M}{N_A}`,
    calculation: String.raw`N_{\text{atoms}}(\ce{CH4}) = \frac{16}{16}(5)N_A = 5\,N_A; \quad N_{\text{atoms}}(\ce{O2}) = \frac{16}{32}(2)N_A = 1\,N_A; \quad m_1(\ce{CO2}) = \frac{44}{6.022\times 10^{23}}`,
    result: 'CH₄ holds 5× more atoms',
    unit: 'Moles of Atoms',
    keyTakeaway: 'Always multiply entity moles by molecular atomicity before comparing total atom counts.',
  },
  {
    id: 'test-04',
    title: 'Ion & Electron Counting in Aluminium Sulfate + Methane',
    module: 'Mole Concept and Molar Mass',
    given: String.raw`0.10\,\mathrm{mol\;Al_2(SO_4)_3} \; \text{in water}; \quad 1.6\,\mathrm{g\;CH_4} \; (M=16)`,
    formula: String.raw`N_{\text{ions}} = n (\nu_+ + \nu_-) N_A, \quad N_{e^-} = n \cdot e^-_{\text{entity}} \cdot N_A`,
    calculation: String.raw`\ce{Al2(SO4)3 -> 2Al^{3+} + 3SO4^{2-}} \; (5\text{ ions}) \implies 0.10\times 5 = 0.50\,N_A\text{ ions}; \quad n_{\ce{CH4}} = 0.1\text{ mol} \times 10\,e^- = 1.0\,N_A\; e^-`,
    result: '0.50 N_A ions | 1.0 N_A electrons',
    unit: 'Entities',
    keyTakeaway: '1.6 g methane carries an entire mole of electrons (N_A) because each CH₄ carries 10 e⁻.',
  },
  {
    id: 'test-05',
    title: 'Multiple Proportions Normalization Across Tin Chlorides',
    module: 'Laws of Chemical Combination',
    given: String.raw`\ce{SnCl2}: \; 62.6\%\text{ Sn},\, 37.4\%\text{ Cl}; \qquad \ce{SnCl4}: \; 45.55\%\text{ Sn},\, 54.45\%\text{ Cl}`,
    formula: String.raw`\left(\frac{m_{\mathrm{Cl}}}{m_{\mathrm{Sn}}}\right)_1 : \left(\frac{m_{\mathrm{Cl}}}{m_{\mathrm{Sn}}}\right)_2`,
    calculation: String.raw`\text{Ratio 1} = \frac{37.4}{62.6} \approx 0.597\,\mathrm{g\;Cl/g\;Sn}; \quad \text{Ratio 2} = \frac{54.45}{45.55} \approx 1.195\,\mathrm{g\;Cl/g\;Sn} \implies 0.597 : 1.195 = 1 : 2.00`,
    result: '1 : 2 Simple Whole Ratio',
    unit: 'Ratio',
    keyTakeaway: 'Fix mass of Metal = 1.00 g first before taking the ratio of Chloride weights.',
  },
  {
    id: 'test-06',
    title: 'Minimum Molar Mass of Trace Metalloprotein / Insulin',
    module: 'Percentage Composition & Purity',
    given: String.raw`\text{Insulin contains } 3.40\%\text{ S } (A_S = 32); \quad \text{Protein Y contains } 0.40\%\text{ S}`,
    formula: String.raw`M_{\min} = \frac{A_{\text{trace}} \times 100}{\%_{\text{trace}}}`,
    calculation: String.raw`M_{\min}(\text{Insulin}) = \frac{32 \times 100}{3.40} = 941.2\,\mathrm{g\,mol^{-1}}; \quad M_{\min}(\text{Y}) = \frac{32 \times 100}{0.40} = 8000\,\mathrm{g\,mol^{-1}}`,
    result: '941.2 g/mol & 8,000 g/mol',
    unit: 'g/mol',
    keyTakeaway: 'At least 1 complete trace atom must be present per molecule to satisfy atomic indivisibility.',
  },
  {
    id: 'test-07',
    title: 'Haemoglobin Multi-Atom Trace Scaling Check',
    module: 'Percentage Composition & Purity',
    given: String.raw`M_{\text{Hb}} = 67200\,\mathrm{g\,mol^{-1}}, \; \%\,\mathrm{Fe} = 0.333\%, \; A_{\mathrm{Fe}} = 56`,
    formula: String.raw`a_{\mathrm{Fe}} = \frac{M_{\text{Hb}} \times (\%\,\mathrm{Fe}/100)}{A_{\mathrm{Fe}}}`,
    calculation: String.raw`\text{Mass Fe per mol Hb} = 67200 \times 0.003333 = 224\,\mathrm{g} \implies a_{\mathrm{Fe}} = \frac{224}{56} = 4\text{ Fe atoms}`,
    result: '4 Iron Atoms per Molecule',
    unit: 'Integer Atoms',
    keyTakeaway: 'Minimum mass gives 16,800 g/mol, while true tetrameric molar mass corresponds to k = 4.',
  },
  {
    id: 'test-08',
    title: 'Water of Crystallization in Hydrated Washing Soda',
    module: 'Empirical and Molecular Formulae',
    given: String.raw`2.86\,\mathrm{g\;Na_2CO_3\cdot\mathit{x}H_2O} \xrightarrow{\Delta} 1.06\,\mathrm{g\;Na_2CO_3} \; (M=106) + 1.80\,\mathrm{g\;H_2O}`,
    formula: String.raw`x = \frac{n_{\ce{H2O}}}{n_{\ce{Na2CO3}}}`,
    calculation: String.raw`n_{\ce{H2O}} = \frac{1.80}{18} = 0.10\,\mathrm{mol}; \quad n_{\ce{Na2CO3}} = \frac{1.06}{106} = 0.010\,\mathrm{mol} \implies x = \frac{0.10}{0.010} = 10`,
    result: 'Na₂CO₃·10H₂O (x = 10)',
    unit: 'Hydrate Integer',
    keyTakeaway: 'Compare moles of evolved steam directly against moles of remaining dry anhydrous residue.',
  },
  {
    id: 'test-09',
    title: 'Iron Oxide Empirical Formula Without Blind Rounding',
    module: 'Empirical and Molecular Formulae',
    given: String.raw`69.9\%\,\mathrm{Fe} \; (A=56), \quad 30.1\%\,\mathrm{O} \; (A=16)`,
    formula: String.raw`\text{Normalize by } \min(n_i) \implies \text{clear fraction } .50 \times 2`,
    calculation: String.raw`n_{\mathrm{Fe}} = \frac{69.9}{56} = 1.248; \; n_{\mathrm{O}} = \frac{30.1}{16} = 1.881 \implies \text{Ratio } = 1 : \frac{1.881}{1.248} = 1 : 1.507 \xrightarrow{\times 2} 2 : 3`,
    result: 'Fe₂O₃',
    unit: 'Empirical Formula',
    keyTakeaway: 'Multiply 1 : 1.50 uniformly by 2 — never round 1.50 up to 2!',
  },
  {
    id: 'test-10',
    title: 'Organic Combustion + Vapour Density Molecular Formula',
    module: 'Empirical and Molecular Formulae',
    given: String.raw`3.0\,\mathrm{g\;\text{C}_x\text{H}_y\text{O}_z} \to 4.4\,\mathrm{g\;\ce{CO2}} + 1.8\,\mathrm{g\;\ce{H2O}}; \quad \mathrm{VD} = 30`,
    formula: String.raw`n_{\mathrm{C}} = \frac{m_{\ce{CO2}}}{44}, \; n_{\mathrm{H}} = \frac{2\,m_{\ce{H2O}}}{18}, \; M = 2 \times \mathrm{VD}`,
    calculation: String.raw`n_{\mathrm{C}} = 0.10\,(1.2\,\mathrm{g}), \; n_{\mathrm{H}} = 0.20\,(0.20\,\mathrm{g}) \implies m_{\mathrm{O}} = 3.0 - 1.4 = 1.6\,\mathrm{g}\,(0.10\,\mathrm{mol}) \implies \mathrm{EF}=\ce{CH2O}\,(30); \; M=60 \implies k=2`,
    result: 'EF = CH₂O, MF = C₂H₄O₂',
    unit: 'Molecular Formula',
    keyTakeaway: 'Oxygen mass inside original organic sample MUST be computed by difference from sample mass.',
  },
  {
    id: 'test-11',
    title: 'Eudiometry Hydrocarbon Formula Identification',
    module: 'Chemical Equations & Gas Reactions',
    given: String.raw`10\,\mathrm{mL\;\ce{C_xH_y}} + \text{excess }\ce{O2} \xrightarrow{\text{spark, } 25^\circ\mathrm{C}} \Delta V_1 = 25\,\mathrm{mL}, \quad \Delta V_{\ce{KOH}} = 30\,\mathrm{mL}`,
    formula: String.raw`x = \frac{V_{\ce{CO2}}}{V_{\text{HC}}}, \qquad \frac{\Delta V_1}{V_{\text{HC}}} = 1 + \frac{y}{4}`,
    calculation: String.raw`x = \frac{30}{10} = 3; \quad 1 + \frac{y}{4} = \frac{25}{10} = 2.5 \implies \frac{y}{4} = 1.5 \implies y = 6`,
    result: 'C₃H₆ (Propene / Cyclopropane)',
    unit: 'Gas Formula',
    keyTakeaway: 'Two contraction equations isolate carbon subscript x and hydrogen subscript y independently.',
  },
  {
    id: 'test-12',
    title: 'Limiting Reagent & Excess Leftover (H₂ + O₂ & N₂ + H₂)',
    module: 'Stoichiometry & Limiting Reagent',
    given: String.raw`5.0\,\mathrm{mol\;\ce{H2}} + 2.0\,\mathrm{mol\;\ce{O2}} \; (\ce{2H2+O2->2H2O})`,
    formula: String.raw`\xi_{\max} = \min\left(\frac{n_{\ce{H2}}}{2}, \frac{n_{\ce{O2}}}{1}\right)`,
    calculation: String.raw`\frac{5.0}{2}=2.50 > \frac{2.0}{1}=2.00 \implies \mathrm{LR} = \ce{O2}, \; \xi_{\max} = 2.00\,\mathrm{mol}; \; \ce{H2O}=4.0\,\mathrm{mol}, \; \ce{H2\text{ left}} = 5.0 - 2(2.0) = 1.0\,\mathrm{mol}`,
    result: 'LR = O₂ | 4.0 mol H₂O | 1.0 mol H₂ left',
    unit: 'mol',
    keyTakeaway: 'Max extent ξ_max locks simultaneously product yield and consumed excess reagent.',
  },
  {
    id: 'test-13',
    title: 'Master Synthesis: Purity + Limiting Reagent + % Yield',
    module: 'Stoichiometry & Limiting Reagent',
    given: String.raw`200\,\mathrm{g}\; 50\%\text{ pure }\ce{CaCO3} + 100\,\mathrm{mL}\; 10\,\mathrm{M\;HCl}, \; \text{Yield} = 75\%`,
    formula: String.raw`\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}, \quad \xi_{\max} = \min(n_{\ce{CaCO3}}/1,\, n_{\ce{HCl}}/2)`,
    calculation: String.raw`m_{\text{pure}} = 100\,\mathrm{g} \implies n_{\ce{CaCO3}} = 1.0\,\mathrm{mol}; \; n_{\ce{HCl}} = 10\times 0.1 = 1.0\,\mathrm{mol} \implies \text{HCl/2} = 0.5 < 1.0 \implies \xi_{\max} = 0.50; \; \ce{CO2}=0.50\times 0.75\times 44`,
    result: '16.5 g CO₂',
    unit: 'Actual Yield (g)',
    keyTakeaway: 'Notice HCl (1.0 mol / 2) limits even though CaCO₃ had 1.0 mol; purity scales reactant down before LR check.',
  },
  {
    id: 'test-14',
    title: 'Non-1:1 Sulfuric Acid Neutralization Volume',
    module: 'Stoichiometry & Limiting Reagent',
    given: String.raw`40\,\mathrm{mL}\text{ of } 0.50\,\mathrm{M\;\ce{H2SO4}} \text{ neutralized by } 0.40\,\mathrm{M\;\ce{NaOH}}`,
    formula: String.raw`\frac{C_A V_A}{1} = \frac{C_B V_B}{2} \quad (\ce{H2SO4 + 2NaOH -> Na2SO4 + 2H2O})`,
    calculation: String.raw`n_{\text{acid}} = 0.50\times 40 = 20\,\mathrm{mmol} \implies n_{\text{base}} = 2 \times 20 = 40\,\mathrm{mmol} \implies V_{\ce{NaOH}} = \frac{40}{0.40} = 100\,\mathrm{mL}`,
    result: '100 mL NaOH',
    unit: 'mL',
    keyTakeaway: 'Stoichiometric base/acid ratio 2:1 prevents the classic C₁V₁ = C₂V₂ blunder.',
  },
  {
    id: 'test-15',
    title: 'Chained Two-Step Sequential Synthesis Efficiency',
    module: 'Stoichiometry & Limiting Reagent',
    given: String.raw`10\,\mathrm{mol\;A}: \; \ce{2A -> 3B}\,(80\%\text{ yield}), \quad \ce{B + C -> 2D}\,(50\%\text{ yield})`,
    formula: String.raw`n_D = n_A \times \frac{3}{2}(0.80) \times \frac{2}{1}(0.50)`,
    calculation: String.raw`n_B = 10 \times \frac{3}{2} \times 0.80 = 12.0\,\mathrm{mol}; \quad n_D = 12.0 \times 2 \times 0.50 = 12.0\,\mathrm{mol}`,
    result: '12.0 mol D (Net yield = 40%)',
    unit: 'mol',
    keyTakeaway: 'Propagate each step stoichiometric ratio and yield fraction consecutively.',
  },
  {
    id: 'test-16',
    title: 'POAC Shortcut on Pyrite Roasting (FeS₂ → Fe₂O₃)',
    module: 'Stoichiometry & Limiting Reagent',
    given: String.raw`240\,\mathrm{g\;\ce{FeS2}} \; (M=120) \text{ roasted completely to }\ce{Fe2O3} \; (M=160)`,
    formula: String.raw`\text{Conserve Fe atoms: } 1 \cdot n(\ce{FeS2}) = 2 \cdot n(\ce{Fe2O3})`,
    calculation: String.raw`n(\ce{FeS2}) = \frac{240}{120} = 2.0\,\mathrm{mol} \implies n(\ce{Fe2O3}) = \frac{2.0}{2} = 1.0\,\mathrm{mol} \implies m(\ce{Fe2O3}) = 160\,\mathrm{g}`,
    result: '160 g Fe₂O₃',
    unit: 'g',
    keyTakeaway: 'POAC yields the exact product mass in one line without balancing SO₂ and O₂ coefficients.',
  },
  {
    id: 'test-17',
    title: 'Binary Carbonate Mixture Simultaneous Gravimetry',
    module: 'Stoichiometry & Limiting Reagent',
    given: String.raw`1.84\,\mathrm{g}\; (\ce{CaCO3} + \ce{MgCO3}) \xrightarrow{\Delta} 0.96\,\mathrm{g\;\text{oxide residue}} + \ce{CO2}\,(0.88\,\mathrm{g})`,
    formula: String.raw`100\,n_1 + 84\,n_2 = 1.84, \qquad n_1 + n_2 = \frac{0.88}{44} = 0.020\,\mathrm{mol}`,
    calculation: String.raw`100 n_1 + 84(0.02 - n_1) = 1.84 \implies 16 n_1 = 1.84 - 1.68 = 0.16 \implies n_1 = 0.010\,\mathrm{mol}\; (1.00\,\mathrm{g\;\ce{CaCO3}}, \; 0.84\,\mathrm{g\;\ce{MgCO3}})`,
    result: '54.35% CaCO₃ & 45.65% MgCO₃',
    unit: 'Mass %',
    keyTakeaway: 'Solving simultaneous mixture equations in MOLES (n₁, n₂) simplifies coefficients cleanly.',
  },
  {
    id: 'test-18',
    title: 'Commercial Concentrated H₂SO₄ Molarity from %w/w & Density',
    module: 'Stoichiometry & Limiting Reagent',
    given: String.raw`\text{Commercial }\ce{H2SO4}: \; 98\%\text{ w/w}, \quad d = 1.80\,\mathrm{g\,mL^{-1}}, \quad M = 98\,\mathrm{g\,mol^{-1}}`,
    formula: String.raw`C = \frac{10 \, d \, (\%w/w)}{M}`,
    calculation: String.raw`C = \frac{10 \times 1.80 \times 98}{98} = 18.0\,\mathrm{mol\,L^{-1}} = 18.0\,\mathrm{M}`,
    result: '18.0 M',
    unit: 'mol/L',
    keyTakeaway: 'Memorize C = 10 d (%w/w) / M — cuts reagent bottle conversions from 3 steps down to 1 line.',
  },
  {
    id: 'test-19',
    title: 'Non-STP Magnesium + HCl Hydrogen Gas Volume',
    module: 'Mole Concept and Molar Mass',
    given: String.raw`2.4\,\mathrm{g\;Mg} \; (M=24) + \text{excess HCl at } 300\,\mathrm{K},\, 1\,\mathrm{atm} \; (R=0.0821)`,
    formula: String.raw`n_{\ce{H2}} = n_{\mathrm{Mg}}, \qquad V = \frac{n R T}{P}`,
    calculation: String.raw`n_{\mathrm{Mg}} = \frac{2.4}{24} = 0.10\,\mathrm{mol} \implies V = \frac{0.10 \times 0.0821 \times 300}{1} = 2.463\,\mathrm{L}`,
    result: '2.463 L H₂',
    unit: 'Litres',
    keyTakeaway: 'Never force 22.4 L/mol at 300 K; apply ideal-gas equation PV = nRT directly.',
  },
  {
    id: 'test-20',
    title: 'Average Molar Mass of Equal-Mass Gas Mixture Trap',
    module: 'Mole Concept and Molar Mass',
    given: String.raw`\text{Gas mixture: } 50\%\text{ mass }\ce{H2} \; (M=2) \text{ and } 50\%\text{ mass }\ce{CH4} \; (M=16)`,
    formula: String.raw`\bar{M} = \frac{m_{\text{total}}}{n_{\text{total}}} = \frac{100}{\frac{50}{2} + \frac{50}{16}}`,
    calculation: String.raw`n_{\ce{H2}} = 25\,\mathrm{mol}, \; n_{\ce{CH4}} = 3.125\,\mathrm{mol} \implies n_{\text{tot}} = 28.125\,\mathrm{mol} \implies \bar{M} = \frac{100}{28.125} \approx 3.56\,\mathrm{g\,mol^{-1}}`,
    result: '3.56 g/mol (NOT 9.0!)',
    unit: 'g/mol',
    keyTakeaway: 'Notice arithmetic mean (2+16)/2 = 9.0 is completely wrong for equal masses — H₂ contributes 8× more molecules!',
  },
];

export const SEARCH_CHIPS: string[] = [
  'mole concept',
  'Avogadro constant N_A',
  'limiting reagent',
  'reaction extent xi',
  'empirical formula',
  'molecular formula',
  'percentage composition',
  'percentage purity',
  'percentage yield',
  'isotopic average mass',
  'unified atomic mass 1 u',
  '22.4 L vs 22.71 L STP',
  'molarity 10 d %w/w / M',
  'POAC atom conservation',
  'eudiometry volume contraction',
  'combustion C H O analysis',
  'vapour density M = 2 VD',
  'Dalton multiple proportions',
  'Lavoisier conservation of mass',
  'Proust definite proportions',
  'Gay-Lussac gaseous volumes',
  'minimum molecular mass trace',
  'water of crystallization hydrate',
  'atomicity molecules vs atoms',
  'nuclide p n e count',
  'equal mass inverse relation',
  'average molar mass mixture',
  'non-1:1 titration dilution',
  'hydrocarbon combustion balancing',
  'binary carbonate mixture',
];
