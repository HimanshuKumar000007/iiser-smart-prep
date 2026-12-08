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
  iconName: 'layers' | 'gauge' | 'flame' | 'flask' | 'sparkles' | 'scale';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH7_MODULES (0..11)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'FirstLawWorkAndCalorimetryVisualizer'
    | 'ReactionAndHessEnthalpyVisualizer'
    | 'EntropyAndGibbsRegimeVisualizer'
    | 'GibbsEquilibriumAndQKVisualizer';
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
    title: 'Stream A: Terms, ΔU / ΔH Measurement, Calorimetry & Reaction Enthalpies',
    shortDesc: 'State/path terms, First Law work, Bomb/Coffee-cup calorimetry, Mayer’s Cp−Cv, Δ_r H°, Hess cycles',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Special Reaction Enthalpies, Spontaneity, Gibbs Energy & Equilibrium',
    shortDesc: 'Phase changes, bond energies, Born–Haber & solution cycles, ΔS_univ, 4 ΔG regimes & Δ_r G° = −RT ln K',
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
    title: 'Thermodynamic Terms, PV Work, Heat & First Law (ΔU)',
    shortTitle: 'Terms, Work & ΔU',
    streamId: 'stream-a',
    streamTitle: 'Terms, Calorimetry & Enthalpy',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 0,
    keyFormula: '\\Delta U = q + w, \\qquad w_{\\text{irrev}} = -P_{\\text{ext}}\\Delta V, \\qquad w_{\\text{rev,iso}} = -nRT\\ln\\!\\left(\\frac{V_f}{V_i}\\right)',
    description:
      'Establishes open/closed/isolated systems, intensive vs extensive variables, state vs path functions, and First Law energy conservation using IUPAC signs across reversible, irreversible, and free expansions.',
    visualizerKey: 'FirstLawWorkAndCalorimetryVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Systems, Intensive vs Extensive & State Functions',
        shortCue: 'U, H, S, G, T, P are state functions; heat q and work w depend on the path, while q+w = ΔU does NOT!',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'Reversible vs Irreversible Expansion Work',
        shortCue: 'Free expansion into vacuum (P_ext=0) gives w=0; magnitude |w_rev| > |w_irrev| for expansion, reverse for compression.',
        formula: '|w_{\\text{rev}}| > |w_{\\text{irrev}}| \\;(\\text{expansion})',
        isHighYield: true,
      },
      {
        id: 'm1-s3',
        title: 'Adiabatic vs Isothermal Ideal-Gas ΔU',
        shortCue: 'For ideal gas, U depends ONLY on T: isothermal ΔT=0 forces ΔU=0 (q=−w); adiabatic q=0 forces ΔU = w = nC_v ΔT.',
        keyTrap: 'Treating heat capacity C (extensive) as intensive, or forgetting IUPAC work of expansion is NEGATIVE (w = −PΔV)!',
      },
    ],
    pitfalls: [
      'Using physics convention (ΔU = Q − W) inside an IUPAC chemistry problem (ΔU = q + w, 1 L·atm = 101.325 J).',
      'Assuming ΔU = 0 during isothermal expansion of a real interacting gas or phase transition (valid strictly for ideal gases!).',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
    position: { x: 80, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Measurement of ΔU & ΔH, Calorimetry & Heat Capacities',
    shortTitle: 'Calorimetry & Cp−Cv',
    streamId: 'stream-a',
    streamTitle: 'Terms, Calorimetry & Enthalpy',
    streamColor: '#38BDF8',
    iconName: 'gauge',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: '\\Delta H = \\Delta U + \\Delta n_g RT, \\qquad q_v = \\Delta U, \\qquad q_p = \\Delta H, \\qquad C_p - C_v = R',
    description:
      'Connects constant-volume bomb calorimetry (ΔU) to constant-pressure coffee-cup enthalpy (ΔH) via gaseous stoichiometric difference Δn_g, alongside Mayer’s relation and Kirchhoff temperature variation.',
    visualizerKey: 'FirstLawWorkAndCalorimetryVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Bomb (q_v = ΔU) vs Coffee-Cup (q_p = ΔH)',
        shortCue: 'Rigid sealed bomb keeps ΔV=0 → measures ΔU; open constant-P calorimeter measures ΔH; q_rxn = −C_total ΔT.',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Enthalpy–Internal Energy Conversion (Δn_g RT)',
        shortCue: 'Δn_g counts ONLY gaseous moles (products − reactants); solids and liquids contribute zero to Δn_g!',
        formula: '\\Delta n_g = \\sum n_{\\text{gas, prod}} - \\sum n_{\\text{gas, react}}',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: 'Mayer’s C_p − C_v = R & Kirchhoff’s Equation',
        shortCue: 'C_p − C_v = R per mole; C_p/C_v = γ (1.67 monatomic, 1.40 diatomic); ΔH(T₂) − ΔH(T₁) = ΔC_p(T₂−T₁).',
        keyTrap: 'Counting liquid H₂O(l) at 298 K inside Δn_g, or using R = 8.314 J without converting ΔU (kJ) into the same unit!',
      },
    ],
    pitfalls: [
      'Forgetting H₂O(l) in combustion at 298 K is a liquid (only H₂O(g) above 373 K enters Δn_g!).',
      'Mixing J and kJ when evaluating Δn_g RT (R = 8.314 × 10⁻³ kJ mol⁻¹ K⁻¹).',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm4'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Reaction Enthalpy (Δ_r H°), Formation, Combustion & Hess’s Law',
    shortTitle: 'Δ_r H° & Hess’s Law',
    streamId: 'stream-a',
    streamTitle: 'Terms, Calorimetry & Enthalpy',
    streamColor: '#38BDF8',
    iconName: 'flame',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 4,
    keyFormula: '\\Delta_r H^\\circ = \\sum \\nu_P \\Delta_f H^\\circ(\\text{P}) - \\sum \\nu_R \\Delta_f H^\\circ(\\text{R})',
    description:
      'Applies standard reference-state zero conventions (C(graphite), O₂(g), Br₂(l), I₂(s)), stoichiometric thermochemical algebra, combustion calorific values, and Hess path summation.',
    visualizerKey: 'ReactionAndHessEnthalpyVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Standard Enthalpy of Formation (Δ_f H° = 0 Elements)',
        shortCue: 'Form 1 mole compound from standard stable elements at 298 K, 1 bar: Δ_f H° = 0 for C(graphite), NOT diamond!',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 'Enthalpy of Combustion (Δ_c H°) & Scaling',
        shortCue: 'Complete oxidation of 1 mole substance in O₂ (always exothermic Δ_c H° < 0); Δ_r H° scales linearly with n and flips sign on reversal.',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'Hess’s Law of Constant Heat Summation',
        shortCue: 'Enthalpy H is a state function, so multi-step reaction paths sum algebraically with exact phase matching.',
        keyTrap: 'Cancelling H₂O(g) against H₂O(l) in Hess’s cycle without adding Δ_vap H°, or taking Δ_f H° of diamond/white O₃ as zero!',
      },
    ],
    pitfalls: [
      'Calling 2 H₂ + O₂ → 2 H₂O the standard enthalpy of formation of H₂O (definition strictly specifies 1 mole of product formed!).',
      'Ignoring physical state labels when adding/subtracting Hess thermochemical equations.',
    ],
    prerequisites: ['m2'],
    enables: ['m4', 'm5'],
    position: { x: 760, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Phase, Bond, Born–Haber Lattice, Neutralization & Solution Enthalpies',
    shortTitle: 'Bonds & Cycles',
    streamId: 'stream-b',
    streamTitle: 'Special Enthalpies, Entropy & Gibbs',
    streamColor: '#A855F7',
    iconName: 'flask',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: '\\Delta_{\\text{sub}}H^\\circ = \\Delta_{\\text{fus}}H^\\circ + \\Delta_{\\text{vap}}H^\\circ, \\qquad \\Delta_r H^\\circ \\approx \\sum \\mathrm{BE}_{\\text{react}} - \\sum \\mathrm{BE}_{\\text{prod}}',
    description:
      'Quantifies fusion/vaporization/sublimation enthalpies, gas-phase bond-dissociation estimates, Born–Haber ionic lattice cycles, aqueous dissolution balance, and strong/weak neutralization anomalies.',
    visualizerKey: 'ReactionAndHessEnthalpyVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Phase Transitions & Born–Haber Cycle',
        shortCue: 'Δ_sub H = Δ_fus H + Δ_vap H; Born–Haber relates Δ_f H° to sublimation + IE + ½ BDE + EA + (−Δ_lattice H°).',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'Mean Bond Enthalpies & Resonance Correction',
        shortCue: 'Δ_r H° ≈ ΣBE(bonds broken) − ΣBE(bonds formed) [REACTANTS − PRODUCTS!]; valid ONLY when all species are gaseous.',
        formula: '\\Delta_{\\text{sol}}H^\\circ = \\Delta_{\\text{lattice}}H^\\circ + \\Delta_{\\text{hyd}}H^\\circ',
        isHighYield: true,
      },
      {
        id: 'm4-s3',
        title: 'Neutralization Enthalpy & HF Hydration Anomaly',
        shortCue: 'Strong acid + base = −57.1 kJ/eq; weak acids drop below 57.1 (e.g. HCN −12.1), EXCEPT HF (−68.6 kJ/eq) due to extreme F⁻ hydration!',
        keyTrap: 'Computing Δ_r H° from bond energies using (Products − Reactants), which flips the entire reaction sign!',
      },
    ],
    pitfalls: [
      'Applying bond enthalpy tables directly to solids/liquids without first adding atomization/vaporization enthalpies.',
      'Assuming weak acid HF gives less heat than −57.1 kJ/eq on neutralization (F⁻ hydration pushes it to −68.6 kJ/eq!).',
    ],
    prerequisites: ['m3'],
    enables: ['m5'],
    position: { x: 80, y: 420 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Spontaneity, Entropy (2nd & 3rd Law) & Gibbs Free Energy',
    shortTitle: 'Entropy & ΔG',
    streamId: 'stream-b',
    streamTitle: 'Special Enthalpies, Entropy & Gibbs',
    streamColor: '#A855F7',
    iconName: 'sparkles',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 9,
    keyFormula: '\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0, \\qquad \\Delta G = \\Delta H - T\\Delta S < 0',
    description:
      'Links Boltzmann disorder (S = k_B ln Ω) and isothermal/thermal/phase entropy formulas to the Second Law total-universe criterion and the four ΔH/ΔS Gibbs feasibility regimes with crossover temperature T = ΔH/ΔS.',
    visualizerKey: 'EntropyAndGibbsRegimeVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Second Law, Reversible Entropy & Gas Mixing',
        shortCue: 'ΔS = q_rev / T; ideal gas ΔS = nC_v ln(T₂/T₁) + nR ln(V₂/V₁); ideal mixing increases entropy (except identical gases: Gibbs paradox ΔS = 0).',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Third Law & Four ΔG Sign Regimes',
        shortCue: 'Pure crystalline S°(0 K) = 0; (−ΔH,+ΔS) always spontaneous; (+ΔH,−ΔS) never; (+ΔH,+ΔS) high-T only; (−ΔH,−ΔS) low-T only.',
        formula: 'T_{\\text{crossover}} = \\frac{\\Delta H}{\\Delta S}\\;\\text{K}',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'Carnot Efficiency & Surr Entropy Sign Trap',
        shortCue: 'ΔS_surr = −ΔH_sys / T (only T of surroundings enters!); endothermic dissolution like NaCl proceeds because TΔS_sys > +ΔH_sol.',
        keyTrap: 'Claiming ΔS_sys > 0 alone guarantees spontaneity (must check ΔS_univ > 0 or ΔG < 0 at constant T, P)!',
      },
    ],
    pitfalls: [
      'Forgetting to convert ΔS from J mol⁻¹ K⁻¹ to kJ mol⁻¹ K⁻¹ (÷ 1000) when computing ΔG = ΔH − TΔS or T_eq = ΔH/ΔS.',
      'Assuming ΔH < 0 always makes a reaction spontaneous (if ΔS < 0, high T makes −TΔS > 0 so ΔG turns positive!).',
    ],
    prerequisites: ['m3', 'm4'],
    enables: ['m6'],
    position: { x: 420, y: 420 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Gibbs Energy Change & Chemical Equilibrium (Δ_r G° and K)',
    shortTitle: 'Δ_r G & Equilibrium',
    streamId: 'stream-b',
    streamTitle: 'Special Enthalpies, Entropy & Gibbs',
    streamColor: '#A855F7',
    iconName: 'scale',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 11,
    keyFormula: '\\Delta_r G^\\circ = -RT\\ln K = -2.303\\,RT\\log_{10}K, \\qquad \\Delta_r G = RT\\ln\\!\\left(\\frac{Q}{K}\\right)',
    description:
      'Relates standard free-energy change Δ_r G° to equilibrium constant K and explains instantaneous reaction driving force Δ_r G = Δ_r G° + RT ln Q along equilibrium curves.',
    visualizerKey: 'GibbsEquilibriumAndQKVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Standard Δ_r G° vs Equilibrium Constant K',
        shortCue: 'Δ_r G° < 0 ⇔ K > 1 (product-favoured at eq); Δ_r G° > 0 ⇔ K < 1; Δ_r G° = 0 ⇔ K = 1.',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'Reaction Quotient Q/K & Instantaneous Δ_r G',
        shortCue: 'At any composition Q: Q < K gives Δ_r G < 0 (forward); Q = K gives Δ_r G = 0 (equilibrium minimum); Q > K gives Δ_r G > 0 (reverse).',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'van ’t Hoff & Temperature Dependence of K',
        shortCue: 'ln(K₂/K₁) = (−ΔH°/R)(1/T₂ − 1/T₁); endothermic reactions increase K when heated, exothermic decrease K.',
        keyTrap: 'Claiming Δ_r G° = 0 at equilibrium! At equilibrium Δ_r G = 0, NOT Δ_r G° (standard state Q=1 usually differs from K)!',
      },
    ],
    pitfalls: [
      'Writing ΔG° = 0 at equilibrium instead of ΔG = 0 (ΔG° = −RT ln K is a non-zero constant at fixed T unless K = 1!).',
      'Confusing K_p vs K_c in Δ_r G° (standard pressure 1 bar requires Q_p / K_p for gases and molarities for solutions).',
    ],
    prerequisites: ['m5'],
    enables: [],
    position: { x: 760, y: 420 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'First Law & Expansion Work (IUPAC)',
    category: 'First Law',
    latex: '\\Delta U = q + w, \\qquad w_{\\text{irrev}} = -P_{\\text{ext}}(V_f - V_i), \\qquad w_{\\text{rev,iso}} = -2.303\\,nRT\\log_{10}\\!\\left(\\frac{V_f}{V_i}\\right)',
    variables: 'q = heat into system; w = work done ON system (1 L·atm = 101.325 J)',
    conditions: 'Isothermal reversible formula assumes ideal gas (ΔU = 0, q = −w).',
    trap: 'Expanding into vacuum gives P_ext = 0 ⇒ w = 0 even when ΔV ≠ 0!',
  },
  {
    id: 'mf2',
    name: 'Enthalpy–Internal Energy & Calorimetry',
    category: 'Calorimetry',
    latex: '\\Delta H = \\Delta U + \\Delta n_g RT, \\qquad q_v = \\Delta U = -C_{\\text{bomb}}\\Delta T, \\qquad q_p = \\Delta H = -mc\\Delta T',
    variables: 'Δn_g = n_gas(products) − n_gas(reactants); R = 8.314 × 10⁻³ kJ mol⁻¹ K⁻¹',
    conditions: 'Condensed phases (s, l, aq) have negligible volume change and are omitted from Δn_g.',
    trap: 'Use 8.314 × 10⁻³ when ΔU and ΔH are in kJ/mol!',
  },
  {
    id: 'mf3',
    name: 'Mayer’s Relation & Kirchhoff’s Equation',
    category: 'Heat Capacity',
    latex: 'C_p - C_v = R, \\qquad \\gamma = \\frac{C_p}{C_v}, \\qquad \\Delta_r H(T_2) = \\Delta_r H(T_1) + \\Delta C_p (T_2 - T_1)',
    variables: 'ΔC_p = ΣνC_p(prod) − ΣνC_p(react); γ = 5/3 (monatomic), 7/5 (diatomic)',
    conditions: 'Assumes constant heat capacities across [T₁, T₂].',
    trap: 'C (heat capacity) is EXTENSIVE, whereas molar C_p / C_v and specific heat c are INTENSIVE!',
  },
  {
    id: 'mf4',
    name: 'Reversible Adiabatic Ideal-Gas Relations',
    category: 'First Law',
    latex: 'TV^{\\gamma - 1} = \\text{const}, \\qquad PV^\\gamma = \\text{const}, \\qquad w = \\Delta U = nC_v(T_2 - T_1)',
    variables: 'q = 0 (adiabatic)',
    conditions: 'Reversible adiabatic ideal gas expansion cools the gas (T₂ < T₁, w < 0).',
    trap: 'Isothermal work exceeds adiabatic work on expansion to the same final volume because T drops in adiabatic!',
  },
  {
    id: 'mf5',
    name: 'Enthalpy from Formation vs Bond Enthalpies',
    category: 'Thermochemistry',
    latex: '\\Delta_r H^\\circ = \\sum \\nu_P\\Delta_f H^\\circ(P) - \\sum \\nu_R\\Delta_f H^\\circ(R) \\;\\approx\\; \\sum \\mathrm{BE}_{\\text{react}} - \\sum \\mathrm{BE}_{\\text{prod}}',
    variables: 'BE = mean gas-phase bond dissociation enthalpy (> 0)',
    conditions: 'Formation works for all phases; bond enthalpy requires strictly gaseous reactants/products.',
    trap: 'Formation is Products − Reactants; Bond Enthalpy is Reactants − Products!',
  },
  {
    id: 'mf6',
    name: 'Phase Sublimation & Ionic Solution Cycle',
    category: 'Special Enthalpies',
    latex: '\\Delta_{\\text{sub}}H^\\circ = \\Delta_{\\text{fus}}H^\\circ + \\Delta_{\\text{vap}}H^\\circ, \\qquad \\Delta_{\\text{sol}}H^\\circ = \\Delta_{\\text{lattice}}H^\\circ + \\Delta_{\\text{hyd}}H^\\circ',
    variables: 'Δ_lattice H° > 0 (endothermic crystal separation); Δ_hyd H° < 0 (exothermic hydration)',
    conditions: 'Applies Hess’s path independence to physical state & dissolution.',
    trap: 'Even if Δ_sol H° > 0 (slightly endothermic), high positive ΔS_sol can still make salt soluble!',
  },
  {
    id: 'mf7',
    name: 'Entropy Change (Phase, Thermal & Isothermal Expansion)',
    category: 'Second Law',
    latex: '\\Delta S_{\\text{rev}} = nC_v\\ln\\!\\left(\\frac{T_2}{T_1}\\right) + nR\\ln\\!\\left(\\frac{V_2}{V_1}\\right), \\qquad \\Delta S_{\\text{trans}} = \\frac{\\Delta H_{\\text{trans}}}{T_{\\text{trans}}}',
    variables: 'T in Kelvin; S = k_B ln Ω (Boltzmann statistical entropy)',
    conditions: 'Use Trouton’s rule estimate Δ_vap H / T_b ≈ 88 J K⁻¹ mol⁻¹ for non-H-bonded liquids.',
    trap: 'Because entropy S is a state function, compute ΔS using any convenient reversible path between the same two states!',
  },
  {
    id: 'mf8',
    name: 'Gibbs Free Energy & Crossover Threshold',
    category: 'Spontaneity',
    latex: '\\Delta G = \\Delta H - T\\Delta S = -T\\Delta S_{\\text{univ}}, \\qquad T_{\\text{eq}} = \\frac{\\Delta H}{\\Delta S}',
    variables: 'Spontaneous at const T, P iff ΔG < 0 (equiv. ΔS_univ > 0)',
    conditions: 'Same-sign ΔH and ΔS switch spontaneity across T_eq.',
    trap: 'Unit mismatch trap: ΔH is usually kJ/mol while ΔS is J/(mol·K) — multiply ΔS by 10⁻³ or ΔH by 1000!',
  },
  {
    id: 'mf9',
    name: 'Gibbs Energy, Q/K Driving Force & Equilibrium Constant',
    category: 'Equilibrium',
    latex: '\\Delta_r G^\\circ = -RT\\ln K, \\qquad \\Delta_r G = \\Delta_r G^\\circ + RT\\ln Q = RT\\ln\\!\\left(\\frac{Q}{K}\\right)',
    variables: 'Q = reaction quotient; K = thermodynamic equilibrium constant',
    conditions: 'Equilibrium occurs when Δ_r G = 0 (so Q = K), NOT when Δ_r G° = 0.',
    trap: 'Using 2.303 RT log₁₀ K at 298 K gives 5.708 kJ/mol per decade of K!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'M1 (First Law & Work)',
    targetChapter: 'Physics: Laws of Thermodynamics',
    relationship: 'Both share ΔU = q + w / Q − W energy conservation; only the algebraic sign assigned to expansion work flips.',
    takeaway: 'Physics defines W_by > 0 (dU = dQ − PdV); IUPAC Chemistry defines w_on > 0 (ΔU = q + w, w = −P_ext ΔV).',
  },
  {
    id: 'b2',
    sourceModule: 'M2 (Δn_g RT & Bomb Calorimeter)',
    targetChapter: 'States of Matter / Ideal Gas Law',
    relationship: 'H = U + PV transforms into H = U + n_g RT for ideal gaseous products/reactants at constant T.',
    takeaway: 'At constant T, Δ(PV) = Δn_g RT bridges rigid-vessel ΔU directly to open-flask ΔH.',
  },
  {
    id: 'b3',
    sourceModule: 'M4 (Born–Haber & Hydration)',
    targetChapter: 'Ch 04: Chemical Bonding (Lattice)',
    relationship: 'Born–Haber thermodynamic cycle solves unmeasurable ionic crystal lattice enthalpy from Hess steps.',
    takeaway: 'Smaller, higher-charged ions boost |Δ_hyd H°| faster than lattice energy for salts like MgSO₄ vs BaSO₄.',
  },
  {
    id: 'b4',
    sourceModule: 'M4 (Bond Enthalpies)',
    targetChapter: 'Chemical Kinetics / Reaction Profiles',
    relationship: 'Overall reaction enthalpy Δ_r H equals E_a(forward) − E_a(reverse) alongside net bond energy difference.',
    takeaway: 'Resonance stabilization makes observed benzene hydrogenation less exothermic than Kekulé bond-energy sum by 150 kJ/mol.',
  },
  {
    id: 'b5',
    sourceModule: 'M5–M6 (ΔG° = −RT ln K)',
    targetChapter: 'Chemical & Ionic Equilibrium',
    relationship: 'Macroscopic thermodynamic equilibrium constant K = exp(−Δ_r G° / RT) provides the exact thermodynamic foundation for Le Chatelier shifts.',
    takeaway: 'Coupling ΔG° = ΔH° − TΔS° = −RT ln K directly derives the van ’t Hoff equation.',
  },
  {
    id: 'b6',
    sourceModule: 'M6 (ΔG & Useful Work)',
    targetChapter: 'Electrochemistry (Galvanic Cells)',
    relationship: 'Free energy change equals maximum non-PV electrical work: Δ_r G = −nFE_cell and Δ_r G° = −nFE°_cell.',
    takeaway: 'Simultaneously connects E°_cell = (RT/nF) ln K across Nernst, equilibrium, and thermodynamics!',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M1 • First Law & Free Expansion',
    question: 'One mole of an ideal gas undergoes isothermal free expansion from 2 L to 10 L into vacuum against zero external pressure at 300 K. What are q, w, ΔU, and ΔH?',
    options: [
      'w = −4.0 kJ, q = +4.0 kJ, ΔU = 0, ΔH = 0',
      'w = 0, q = 0, ΔU = 0, ΔH = 0',
      'w = −2.49 kJ, q = 0, ΔU = −2.49 kJ, ΔH = 0',
      'w = 0, q = +4.0 kJ, ΔU = +4.0 kJ, ΔH = +4.0 kJ',
    ],
    correctIndex: 1,
    explanation: 'Because P_ext = 0, expansion work w = −P_ext ΔV = 0. Because the gas is ideal and expansion is isothermal (ΔT = 0), ΔU = 0 and ΔH = 0. By the First Law (ΔU = q + w), q = ΔU − w = 0 as well!',
  },
  {
    id: 'mc2',
    topicTag: 'M2 • ΔH vs ΔU at 298 K',
    question: 'For complete combustion of liquid benzene at 298 K: C₆H₆(l) + 15/2 O₂(g) → 6 CO₂(g) + 3 H₂O(l), what is (ΔH − ΔU) in terms of RT?',
    options: ['+1.5 RT', '−1.5 RT', '+0.5 RT', '−0.5 RT'],
    correctIndex: 1,
    explanation: 'At 298 K, both C₆H₆(l) and H₂O(l) are liquids, so Δn_g = n_gas(prod) − n_gas(react) = 6 − 7.5 = −1.5 mol. Therefore ΔH − ΔU = Δn_g RT = −1.5 RT.',
  },
  {
    id: 'mc3',
    topicTag: 'M4 • Neutralization Enthalpy Anomaly',
    question: 'Why does the enthalpy of neutralization of weak hydrofluoric acid (HF) with NaOH (−68.6 kJ/eq) EXCEED the standard strong-acid value (−57.1 kJ/eq)?',
    options: [
      'HF is stronger than HCl in water',
      'F⁻ forms an exceptionally high exothermic hydration shell due to its tiny ionic radius',
      'HF decomposes into H₂ and F₂ releasing extra heat',
      'NaOH absorbs carbon dioxide from air during titration',
    ],
    correctIndex: 1,
    explanation: 'Although HF ionization requires some endothermic energy, the exceptionally small F⁻ ion has an ultra-exothermic hydration enthalpy (~−515 kJ/mol) that overcompensates and raises total heat released to −68.6 kJ/eq.',
  },
  {
    id: 'mc4',
    topicTag: 'M5 • Gibbs Spontaneity Regimes',
    question: 'A decomposition reaction has ΔH° = +178 kJ/mol and ΔS° = +160 J/(mol·K). Above approximately what temperature does this reaction become spontaneous under standard conditions?',
    options: ['Spontaneous at all temperatures', 'Above 1112.5 K', 'Below 1112.5 K', 'Never spontaneous at any temperature'],
    correctIndex: 1,
    explanation: 'With ΔH > 0 and ΔS > 0, ΔG = ΔH − TΔS turns negative only at HIGH temperatures above T_eq = ΔH / ΔS = (178,000 J/mol) / (160 J/mol·K) = 1112.5 K.',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • Gibbs Energy & Equilibrium',
    question: 'Which statement correctly distinguishes Δ_r G and Δ_r G° at chemical equilibrium (at constant T and P)?',
    options: [
      'Both Δ_r G = 0 and Δ_r G° = 0 for every equilibrium reaction',
      'Δ_r G = 0 at equilibrium, whereas Δ_r G° = −RT ln K need not be zero unless K = 1',
      'Δ_r G° = 0 while Δ_r G = +RT ln Q',
      'K > 1 guarantees the reaction must run forward regardless of initial Q',
    ],
    correctIndex: 1,
    explanation: 'At equilibrium, Q = K so instantaneous Δ_r G = RT ln(Q/K) = RT ln(1) = 0 (free-energy minimum). Standard Δ_r G° equals −RT ln K, which is only zero in the special case K = 1.',
  },
];
