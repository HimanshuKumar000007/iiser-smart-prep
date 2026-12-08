export interface ConceptMapSubConcept {
  id: string;
  title: string;
  shortCue: string;
  formula?: string;
  keyTrap?: string;
  isHighYield?: boolean;
  readTabSection?: string;
}

export interface ConceptMapModule {
  id: string;
  moduleNumber: string;
  title: string;
  shortTitle: string;
  streamId: 'stream-a' | 'stream-b';
  streamTitle: string;
  streamColor: string;
  iconName: 'atom' | 'scale' | 'layers' | 'sigma' | 'flask' | 'activity';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH1_MODULES (0..11)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'MatterDaltonAndLawsVisualizer'
    | 'AtomicMassAndMoleBridgeVisualizer'
    | 'CompositionAndFormulaVisualizer'
    | 'LimitingReagentStoichVisualizer';
  subConcepts: ConceptMapSubConcept[];
  pitfalls: string[];
  prerequisites: string[];
  enables: string[];
  position?: { x: number; y: number };
}

export interface MasterFormula {
  id: string;
  name: string;
  category: string;
  latex: string;
  variables: string;
  conditions: string;
  trap: string;
}

export interface ConceptBridge {
  id: string;
  sourceModule: string;
  targetChapter: string;
  relationship: string;
  takeaway: string;
}

export interface MicroChallenge {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export const STREAMS = [
  {
    id: 'stream-a' as const,
    title: 'Stream A: Matter, Atomic Theory & Combination Laws',
    shortDesc: 'Physical classification, Dalton postulates, classical chemical laws & atomic/isotopic mass scale',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Mole Bridge, Formulae & Stoichiometry',
    shortDesc: 'Avogadro counting, % composition, empirical-molecular scaling, limiting reagent, purity & yield',
    accentColor: '#A855F7',
    bgColor: 'rgba(168, 85, 247, 0.08)',
    borderColor: 'rgba(168, 85, 247, 0.25)',
    modules: ['m4', 'm5', 'm6'],
  },
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: "Nature of Matter & Dalton's Atomic Theory",
    shortTitle: 'Matter & Dalton',
    streamId: 'stream-a',
    streamTitle: 'Matter, Atomic Foundations & Chemical Laws',
    streamColor: '#38BDF8',
    iconName: 'atom',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Medium',
    readTabConceptIndex: 0,
    keyFormula: '\\text{Matter} = \\text{Pure (Elements, Compounds)} \\oplus \\text{Mixtures (Homogeneous, Heterogeneous)}',
    description:
      "Classifies matter physically and chemically while grounding chemical permanence in Dalton's postulates of indivisible atoms combining in fixed whole-number ratios.",
    visualizerKey: 'MatterDaltonAndLawsVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Pure Substances vs Mixtures',
        shortCue: 'Fixed mass composition & sharp m.p./b.p. vs variable composition separable physically.',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'Elements, Compounds & Atomicity',
        shortCue: 'Single Z (He, O₂, P₄, S₈) vs chemically bonded fixed-ratio compounds (H₂O, NaCl).',
        formula: '\\text{Atomicity} = \\text{Atoms per discrete molecule (e.g., } \\mathrm{O_3}=3,\\; \\mathrm{P_4}=4,\\; \\mathrm{S_8}=8\\text{)}',
      },
      {
        id: 'm1-s3',
        title: "Dalton's Theory & Modern Limits",
        shortCue: 'Explains combination laws; revised later for isotopes, isobars, subatomic particles & nuclear reactions.',
        keyTrap: 'Isotopes violate "all atoms of one element are identical in mass", NOT identity of atomic number Z.',
      },
    ],
    pitfalls: [
      'Mistaking homogeneous solutions (air, brass, brine) for pure compounds because they look uniform to the eye.',
      'Confusing diamond/graphite allotropes (pure element C) with compounds.',
    ],
    prerequisites: [],
    enables: ['m2'],
    position: { x: 100, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Laws of Chemical Combination & Gaseous Volumes',
    shortTitle: 'Combination Laws',
    streamId: 'stream-a',
    streamTitle: 'Matter, Atomic Foundations & Chemical Laws',
    streamColor: '#38BDF8',
    iconName: 'scale',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 2,
    keyFormula: '\\sum m_{\\text{reactants}} = \\sum m_{\\text{products}} \\quad \\text{\\&} \\quad V_A : V_B = \\nu_A : \\nu_B \\text{ (constant } T, P\\text{)}',
    description:
      'Quantifies chemical transformation through Lavoisier mass conservation, Proust constant proportions, Dalton multiple proportions, Gay-Lussac volumes, and Avogadro equal-volume counting.',
    visualizerKey: 'MatterDaltonAndLawsVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Law of Conservation of Mass',
        shortCue: 'Total mass stays strictly constant in closed vessels (include escaped gases in open flasks!).',
        formula: 'm_{\\text{initial}} = m_{\\text{residue}} + m_{\\text{gas escaped}}',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Definite & Multiple Proportions',
        shortCue: 'Fixed element mass ratio per compound (CO₂: 3:8); small whole-number ratio across series (CO vs CO₂: 16:32 = 1:2).',
        formula: '\\left(\\frac{m_B}{m_A}\\right)_{1} : \\left(\\frac{m_B}{m_A}\\right)_{2} = p : q \\in \\mathbb{Z}^+',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: "Gay-Lussac's & Avogadro's Laws",
        shortCue: 'Gases react in simple volume ratios at same T, P; equal gas volumes hold equal molecule counts (V ∝ n).',
        formula: '\\frac{V_1}{n_1} = \\frac{V_2}{n_2} \\quad \\text{(at fixed } T, P\\text{)}',
        keyTrap: 'Isotope-substituted compounds (D₂O vs H₂O) shift mass ratios slightly — fixed atomic count is fundamental!',
      },
    ],
    pitfalls: [
      'Comparing total weights in an OPEN combustion/calcination flask and falsely concluding mass was lost.',
      'Checking Multiple Proportions across three different elements (e.g., H₂O, CO₂, CH₄) instead of pairs of the SAME two elements.',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm4'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Atomic, Isotopic & Molecular Masses',
    shortTitle: 'Atomic & Molar Masses',
    streamId: 'stream-a',
    streamTitle: 'Matter, Atomic Foundations & Chemical Laws',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 4,
    keyFormula: '1\\,\\mathrm{u} = \\frac{1}{12}m({}^{12}\\mathrm{C}) \\approx 1.66054 \\times 10^{-27}\\,\\mathrm{kg}, \\quad \\bar{A} = \\sum_i \\frac{p_i}{100} A_i',
    description:
      'Establishes the unified C-12 mass scale (1 u / Da), natural isotopic weighted averages (like Cl = 35.45 u), molecular vs ionic formula-unit mass, and gram-molar mass correspondence.',
    visualizerKey: 'AtomicMassAndMoleBridgeVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Unified Atomic Mass Unit (1 u / amu)',
        shortCue: 'Exactly 1/12th mass of a single unbound carbon-12 atom; 1 u = (1 / N_A) g.',
        formula: '1\\,\\mathrm{u} = \\frac{1\\,\\mathrm{g\\,mol^{-1}}}{N_A} \\approx 1.6605 \\times 10^{-24}\\,\\mathrm{g}',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 'Weighted Average Isotopic Mass',
        shortCue: 'Natural atomic weight equals abundance-weighted mean across isotopes.',
        formula: '\\bar{A} = \\frac{\\sum (\\%\\text{abundance}_i \\times m_i)}{100}',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'Molecular vs Formula-Unit & Gram Mass',
        shortCue: 'Covalent molecules use molecular mass; ionic networks (NaCl) use formula mass; numeric value in u = molar mass in g/mol.',
        keyTrap: 'If relative 1 u scale is redefined (e.g., 1/6th of C-12), numeric relative atomic weight halves, but actual mass of 1 atom in grams stays unchanged!',
      },
    ],
    pitfalls: [
      'Confusing actual mass of 1 atom (~10⁻²³ g) with molar mass (mass of 1 mole = ~10¹ g).',
      'Assuming mole-fraction isotope abundance equals mass-fraction abundance.',
    ],
    prerequisites: ['m2'],
    enables: ['m4'],
    position: { x: 740, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Mole Concept, Avogadro Bridge & Gas Volume',
    shortTitle: 'Mole Concept',
    streamId: 'stream-b',
    streamTitle: 'Quantitative Mole Concept & Stoichiometric Mastery',
    streamColor: '#A855F7',
    iconName: 'sigma',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: 'n = \\frac{m}{M} = \\frac{N}{N_A} = \\frac{V_{\\text{gas}}}{V_m} = \\frac{PV}{RT}',
    description:
      'Turns counting ~10²³ invisible particles into laboratory weighing and volumetric measurement, linking moles cleanly to molecules, constituent atoms, ions, electrons, and STP/NTP gas volumes.',
    visualizerKey: 'AtomicMassAndMoleBridgeVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Mass ↔ Moles ↔ Particles Hub',
        shortCue: 'Always convert through moles first; divide by M or N_A going IN, multiply going OUT.',
        formula: 'n = \\frac{m\\,(\\mathrm{g})}{M\\,(\\mathrm{g\\,mol^{-1}})} = \\frac{N}{6.022 \\times 10^{23}}',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'STP Standards (22.4 L vs 22.7 L) & Liquids Trap',
        shortCue: 'At 273.15 K, 1 atm (legacy/many IAT numeric keys): 22.4 L; at 1 bar (modern IUPAC): 22.71 L.',
        formula: 'V_m(1\\,\\mathrm{atm}) = 22.414\\,\\mathrm{L\\,mol^{-1}}, \\quad V_m(1\\,\\mathrm{bar}) = 22.711\\,\\mathrm{L\\,mol^{-1}}',
        isHighYield: true,
        keyTrap: 'NEVER apply 22.4 L/mol to liquids/solids like H₂O(l) at STP (use density ρ = 1 g/mL → 18 mL/mol)!',
      },
      {
        id: 'm4-s3',
        title: 'Atomicity, Ions & Subatomic Particle Counts',
        shortCue: 'Multiply molecular moles by atoms/molecule (or charge carriers / valence e⁻ per unit).',
        formula: 'N_{\\text{atoms}} = n_{\\text{molecules}} \\times \\text{Atomicity} \\times N_A',
      },
    ],
    pitfalls: [
      'Applying V_m = 22.4 L to 22.4 L of liquid water or ice instead of gases.',
      'Forgetting atomicity when comparing total atoms in 1 mol O₂ (2 N_A) vs 1 mol O₃ (3 N_A) vs 1 mol CH₄ (5 N_A).',
    ],
    prerequisites: ['m3'],
    enables: ['m5', 'm6'],
    position: { x: 100, y: 480 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: '% Composition, Empirical & Molecular Formulae',
    shortTitle: 'Formula Analysis',
    streamId: 'stream-b',
    streamTitle: 'Quantitative Mole Concept & Stoichiometric Mastery',
    streamColor: '#A855F7',
    iconName: 'flask',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: '\\%E = \\frac{\\nu_E M_E}{M_{\\text{comp}}} \\times 100, \\quad k = \\frac{M_{\\text{molecular}}}{M_{\\text{empirical}}} \\in \\mathbb{Z}^+, \\quad M_{\\text{gas}} = 2 \\times \\text{VD}',
    description:
      'Extracts elemental mass %, minimum molar mass from trace atoms, simplest integer ratios from experimental % or combustion CO₂/H₂O data, and scales to true molecular formula using molar mass or vapour density.',
    visualizerKey: 'CompositionAndFormulaVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Elemental Mass % & Minimum Molar Mass',
        shortCue: 'Take 100 g compound base; minimum M occurs when the molecule contains exactly 1 atom of the trace element.',
        formula: 'M_{\\min} = \\frac{M_{\\text{trace element}} \\times 100}{\\%_{\\text{trace}}}',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Empirical Formula Workflow',
        shortCue: 'Mass % → divide by A_i for relative moles → divide all by smallest mole → multiply to clear 0.5/0.33/0.25 fractions.',
        formula: 'n_A : n_B : n_C = \\frac{w_A}{M_A} : \\frac{w_B}{M_B} : \\frac{w_C}{M_C}',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'Combustion Analysis & Vapour Density',
        shortCue: 'Find m_C from CO₂ (×12/44), m_H from H₂O (×2/18), and O by difference m_O = m_sample − (m_C + m_H).',
        formula: 'M_{\\text{molecular}} = k \\cdot M_{\\text{empirical}}, \\quad M = 2 \\times \\text{VD (vs H}_2\\text{)}',
        keyTrap: 'Never round 1.5 or 1.33 to 1 during empirical formula reduction — multiply every subscript by 2 or 3 first!',
      },
    ],
    pitfalls: [
      'Dividing mass % directly by atomic number Z instead of atomic mass A.',
      'Assuming O mass % equals remaining gas mass without subtracting C and H from the original organic sample weight.',
    ],
    prerequisites: ['m4'],
    enables: ['m6'],
    position: { x: 420, y: 480 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Balanced Equations, Limiting Reagent & Stoichiometry',
    shortTitle: 'Stoichiometry & LR',
    streamId: 'stream-b',
    streamTitle: 'Quantitative Mole Concept & Stoichiometric Mastery',
    streamColor: '#A855F7',
    iconName: 'activity',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 10,
    keyFormula: '\\xi_{\\max} = \\min_i \\left(\\frac{n_{i,0}}{\\nu_i}\\right), \\quad \\text{Mass}_{\\text{product}} = (\\nu_P \\xi_{\\max}) M_P \\times \\frac{\\%\\text{Yield}}{100}',
    description:
      'Mastery of stoichiometric reaction extent ξ: identifying the true limiting reagent via n_i/ν_i ratios, computing excess leftovers, cascading sequential/parallel reactions, % purity vs % yield, and POAC shortcuts.',
    visualizerKey: 'LimitingReagentStoichVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Balanced Equations & Reaction Extent (ξ)',
        shortCue: 'Coefficients fix mole ratios Δn_i/ν_i = ±ξ, NEVER gram-to-gram mass ratios.',
        formula: '\\frac{\\Delta n_A}{-a} = \\frac{\\Delta n_B}{-b} = \\frac{\\Delta n_C}{+c} = \\xi',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'Limiting Reagent (LR) & Excess Leftover',
        shortCue: 'Smallest (initial moles / stoichiometric coeff) is LR; excess remaining = n₀ − ν · ξ_max.',
        formula: 'n_{\\text{excess left}} = n_{\\text{excess},0} - \\nu_{\\text{excess}} \\cdot \\xi_{\\max}',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: '% Purity, % Yield & POAC Shortcut',
        shortCue: 'Apply % purity BEFORE finding LR/products; apply % yield AFTER theoretical yield; POAC conserves element moles across un-balanced multi-step chains!',
        formula: '\\%\\text{Yield} = \\frac{m_{\\text{actual}}}{m_{\\text{theoretical}}} \\times 100, \\quad m_{\\text{pure}} = m_{\\text{sample}} \\times \\frac{\\%\\text{Purity}}{100}',
        keyTrap: 'The smaller reactant mass (in grams) is often NOT the limiting reagent once divided by M and ν!',
      },
    ],
    pitfalls: [
      'Using given mass (in grams) instead of moles/coefficient to pick the limiting reagent.',
      'Multiplying % purity on the product side instead of reducing active reactant moles first.',
    ],
    prerequisites: ['m4', 'm5'],
    enables: [],
    position: { x: 740, y: 480 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Unified Atomic Mass & Avogadro Identity',
    category: 'Atomic Masses',
    latex: '1\\,\\mathrm{u} = \\frac{1}{12}m({}^{12}\\mathrm{C}) = \\frac{1\\,\\mathrm{g\\,mol^{-1}}}{N_A} \\approx 1.66054 \\times 10^{-27}\\,\\mathrm{kg}',
    variables: 'u: unified atomic mass unit (Da); N_A = 6.02214 × 10²³ mol⁻¹',
    conditions: 'Exact SI 2019 Avogadro definition fixes N_A; 1 g = N_A u exactly to molar-mass precision.',
    trap: 'Do not confuse mass of 1 atom (M/N_A g) with molar mass (M g mol⁻¹).',
  },
  {
    id: 'mf2',
    name: 'Average Isotopic Atomic Mass',
    category: 'Isotopes',
    latex: '\\bar{A} = \\sum_{i=1}^{k} f_i A_i = \\frac{\\sum_{i=1}^{k} (\\%_i \\cdot A_i)}{100}',
    variables: 'f_i: fractional mole/number abundance (Σ f_i = 1); A_i: isotopic mass (u)',
    conditions: 'Isotope abundances refer to relative atom count / mole fractions, NOT mass fractions.',
    trap: 'For 2 isotopes, %₁ = 100(A₂ − Ā)/(A₂ − A₁) solves missing abundances in one line.',
  },
  {
    id: 'mf3',
    name: 'Universal Mole Conversion Bridge',
    category: 'Mole Concept',
    latex: 'n = \\frac{m}{M} = \\frac{N}{N_A} = \\frac{V_{\\text{STP, atm}}}{22.4\\,\\mathrm{L}} = \\frac{V_{\\text{STP, bar}}}{22.71\\,\\mathrm{L}}',
    variables: 'm: mass (g); M: molar mass (g/mol); N: entities; V_STP: ideal gas volume at 273.15 K',
    conditions: 'Mass & particle relations hold for all states; molar volume 22.4/22.71 L holds strictly for ideal gases.',
    trap: 'Applying 22.4 L mol⁻¹ to liquid water, benzene, or solid Fe at STP is always wrong!',
  },
  {
    id: 'mf4',
    name: 'Elemental Percentage Composition & Hydrates',
    category: 'Composition',
    latex: '\\%E = \\frac{\\nu_E \\cdot A_E}{M_{\\text{compound}}} \\times 100\\%, \\qquad \\%\\mathrm{H_2O} = \\frac{18x}{M_{\\text{anhydrous}} + 18x} \\times 100\\%',
    variables: 'ν_E: subscript of element E; x: waters of crystallization (e.g. x=5 in CuSO₄·5H₂O)',
    conditions: 'Percent mass sum of all elements in a pure compound equals 100%.',
    trap: 'Upon heating a hydrated salt strongly without decomposition, mass lost equals ONLY H₂O.',
  },
  {
    id: 'mf5',
    name: 'Minimum Molecular Mass (Trace Atom)',
    category: 'Empirical & Molecular',
    latex: 'M_{\\min} = \\frac{A_{\\text{trace}} \\times 100}{\\%_{\\text{trace mass}}}',
    variables: 'A_trace: atomic mass of trace element (e.g. Fe = 56, Mg = 24, S = 32)',
    conditions: 'Assumes at least 1 atom of the trace element exists per molecule; true M = k · M_min.',
    trap: 'Percentage is per 100 g of compound — don’t divide by 1 instead of 100.',
  },
  {
    id: 'mf6',
    name: 'Empirical ↔ Molecular Scaling & Vapour Density',
    category: 'Empirical & Molecular',
    latex: 'k = \\frac{M_{\\text{molecular}}}{M_{\\text{empirical}}} \\in \\mathbb{Z}^+, \\qquad M_{\\text{gas}} = 2 \\times \\text{VD} = d_{\\text{STP}} \\times 22.4',
    variables: 'VD: density of gas/vapour relative to H₂ (M = 2) at identical T, P',
    conditions: 'Both gases behave ideally at identical temperature and pressure.',
    trap: 'If empirical mass = 15 (CH₃) and M = 30, then k = 2 giving C₂H₆ (never leave CH₃!).',
  },
  {
    id: 'mf7',
    name: 'Hydrocarbon Combustion Stoichiometry',
    category: 'Stoichiometry',
    latex: '\\mathrm{C}_x\\mathrm{H}_y + \\left(x + \\frac{y}{4}\\right)\\mathrm{O}_2 \\longrightarrow x\\,\\mathrm{CO}_2 + \\frac{y}{2}\\,\\mathrm{H_2O}',
    variables: 'n_C = n(CO₂); n_H = 2 × n(H₂O); mass O (if O present) = m_sample − m_C − m_H',
    conditions: 'Requires complete combustion to CO₂ and H₂O (excess O₂).',
    trap: 'Each mole of H₂O carries TWO moles of H atoms (n_H = 2 · n_H₂O), not one!',
  },
  {
    id: 'mf8',
    name: 'Reaction Extent (ξ) & Limiting Reagent Law',
    category: 'Stoichiometry',
    latex: '\\xi_{\\max} = \\min_i \\left(\\frac{n_{i,0}}{\\nu_i}\\right), \\qquad n_{i,\\text{final}} = n_{i,0} - \\nu_i\\xi_{\\max} \\; (\\text{reactants})',
    variables: 'n_{i,0}: initial moles of reactant i; ν_i: stoichiometric coefficient in balanced equation',
    conditions: 'Equation must be fully balanced by atom & charge conservation before computing n_i/ν_i.',
    trap: 'Never pick Limiting Reagent from raw grams or initial mole count without dividing by ν_i.',
  },
  {
    id: 'mf9',
    name: 'Purity, Percentage Yield & Concentration Bridge',
    category: 'Industrial Stoichiometry',
    latex: 'n_{\\text{active}} = \\frac{m_{\\text{impure}} \\cdot (\\%\\text{Purity}/100)}{M}, \\quad \\%\\text{Yield} = \\frac{m_{\\text{actual}}}{m_{\\text{theor}}} \\times 100, \\quad M_{\\text{sol}} = \\frac{10\\,d\\,(\\%w/w)}{M_{\\text{solute}}}',
    variables: 'd: solution density (g/mL); %w/w: mass percentage of solute; M_sol: molarity (mol/L)',
    conditions: 'Purity scales reactant input down; Yield scales theoretical product output down.',
    trap: 'Two consecutive steps with yields Y₁% and Y₂% give overall yield = (Y₁/100)(Y₂/100) × 100%.',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Laws of Combination & Reaction Extent (ξ)',
    targetChapter: 'Chemical Thermodynamics & Hess Law',
    relationship: 'Standard reaction enthalpy Δ_r H° is explicitly defined "per mole of reaction extent ξ = 1" written in the balanced equation.',
    takeaway: 'Doubling coefficients doubles ΔH because ξ = n_i/ν_i scales thermodynamic extensivity.',
  },
  {
    id: 'b2',
    sourceModule: 'Mole Concept & Percentage Composition',
    targetChapter: 'Solutions & Colligative Properties',
    relationship: 'Molarity (M), molality (m), mole fraction (χ), and ppm are direct ratios built atop moles n = w/M_solute.',
    takeaway: 'Every freezing-point depression and osmotic pressure question begins with an accurate mole conversion.',
  },
  {
    id: 'b3',
    sourceModule: 'Isotopic Mass & Unified C-12 Scale',
    targetChapter: 'Atomic Structure & Nuclear Chemistry',
    relationship: 'Mass defect Δm = Zm_p + Nm_n − m_nucleus explains why real isotopic masses differ slightly from whole mass numbers A.',
    takeaway: 'Binding energy connects Chemistry 1 u = 1.66 × 10⁻²⁷ kg to Einstein E = Δmc².',
  },
  {
    id: 'b4',
    sourceModule: 'Gay-Lussac & Molar Volume (22.4 vs 22.7 L)',
    targetChapter: 'States of Matter & Physics KTG',
    relationship: 'Avogadro law V/n = RT/P merges into the universal ideal gas equation PV = nRT = (m/M)RT.',
    takeaway: 'Gas density PM = dRT and vapour density M = 2 × VD share the exact same kinetic origin.',
  },
  {
    id: 'b5',
    sourceModule: 'Stoichiometric Coefficients & Limiting Reagent',
    targetChapter: 'Chemical Equilibrium & Kinetics',
    relationship: 'ICE tables (Initial − νξ, Equilibrium = C₀ − νξ) in Kc/Kp and rate-law v = −(1/ν_i)(dn_i/dt) literally generalize reaction extent ξ.',
    takeaway: 'Master ICE tables here and Equilibrium becomes effortless stoichiometry with an upper bound K.',
  },
  {
    id: 'b6',
    sourceModule: 'POAC & Charge/Atom Conservation',
    targetChapter: 'Redox Reactions & Electrochemistry',
    relationship: 'Faraday laws compute moles deposited via Q/F = n_e⁻ = n_metal × z, extending stoichiometric mole-ratio electron accounting.',
    takeaway: '1 Faraday = 1 mole of electrons (N_A e ≈ 96485 C mol⁻¹): pure Mole Concept with electrons!',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question:
      'An element X has two naturally occurring isotopes with atomic masses 10.0 u and 11.0 u. If its average atomic mass is 10.8 u, what is the percentage abundance of the heavier isotope (11.0 u)?',
    options: ['20%', '50%', '75%', '80%'],
    correctIndex: 3,
    explanation:
      'Let f be the fractional abundance of 11.0 u, so (1 − f) is the abundance of 10.0 u. Weighted mean: 10(1 − f) + 11f = 10.8 ⟹ 10 + f = 10.8 ⟹ f = 0.80 = 80%.',
    topicTag: 'Weighted Average Isotopic Mass',
  },
  {
    id: 'mc2',
    question:
      'Which of the following samples contains the maximum total number of ATOMS (C=12, H=1, O=16)?',
    options: [
      '18 g of liquid water (H₂O)',
      '16 g of oxygen gas (O₂)',
      '4.4 g of carbon dioxide (CO₂)',
      '16 g of methane gas (CH₄)',
    ],
    correctIndex: 3,
    explanation:
      'Count (n × Atomicity): (A) 18/18 × 3 = 3 N_A atoms; (B) 16/32 × 2 = 1 N_A atoms; (C) 4.4/44 × 3 = 0.3 N_A atoms; (D) 16/16 × 5 = 5 N_A atoms. Methane (CH₄) has 5 moles of atoms!',
    topicTag: 'Mole Concept & Atomicity Trap',
  },
  {
    id: 'mc3',
    question:
      'A purified metalloprotein contains 0.40% sulfur by mass (atomic mass S = 32 u). What is the MINIMUM possible molar mass of this protein?',
    options: ['800 g mol⁻¹', '3,200 g mol⁻¹', '8,000 g mol⁻¹', '16,000 g mol⁻¹'],
    correctIndex: 2,
    explanation:
      'A molecule cannot contain a fraction of an atom, so minimum molar mass corresponds to exactly 1 mole of S atoms (32 g) accounting for 0.40% of the molar mass: 0.40% of M_min = 32 ⟹ M_min = (32 × 100) / 0.40 = 8,000 g mol⁻¹.',
    topicTag: 'Minimum Molecular Mass',
  },
  {
    id: 'mc4',
    question:
      'An organic acid gives C = 40.0%, H = 6.67%, and O = 53.33% by mass. If its vapour density relative to H₂ is 45, what is its molecular formula?',
    options: ['CH₂O', 'C₂H₄O₂', 'C₃H₆O₃', 'C₆H₁₂O₆'],
    correctIndex: 2,
    explanation:
      'Relative moles: C = 40/12 = 3.33, H = 6.67/1 = 6.67, O = 53.33/16 = 3.33 ⟹ Empirical ratio 1:2:1 (CH₂O, empirical mass 30 g/mol). Vapour density 45 gives M_molecular = 2 × 45 = 90 g/mol. Multiplier k = 90/30 = 3 ⟹ C₃H₆O₃ (never blindly pick glucose C₆H₁₂O₆!).',
    topicTag: 'Empirical Formula & Vapour Density',
  },
  {
    id: 'mc5',
    question:
      '25 g of an 80% pure limestone sample (CaCO₃, M = 100 g/mol) reacts with excess HCl in an 75% efficient process: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑. What volume of CO₂ gas is collected at 1 atm, 273.15 K (V_m = 22.4 L mol⁻¹)?',
    options: ['3.36 L', '4.20 L', '4.48 L', '5.60 L'],
    correctIndex: 0,
    explanation:
      'Pure CaCO₃ mass = 25 × 0.80 = 20 g ⟹ 20/100 = 0.20 mol CaCO₃. Theoretical CO₂ = 0.20 mol. Applying 75% reaction yield gives 0.20 × 0.75 = 0.15 mol CO₂. At 1 atm, 273.15 K: V = 0.15 × 22.4 = 3.36 L.',
    topicTag: 'Limiting Reagent, % Purity & % Yield',
  },
];
