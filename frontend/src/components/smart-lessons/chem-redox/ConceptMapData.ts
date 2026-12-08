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
  iconName: 'layers' | 'calc' | 'branch' | 'scale' | 'zap' | 'battery';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH9_MODULES (0..7)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'OxidationNumberAndExceptionVisualizer'
    | 'RedoxTypesAndBalancingVisualizer'
    | 'RedoxStoichiometryNfactorVisualizer'
    | 'ElectrodeProcessAndDaniellVisualizer';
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
    title: 'Stream A: Classical Redox, Electron Transfer & Oxidation Numbers',
    shortDesc: 'OIL RIG electron exchange, IUPAC charge-balance rules, O/H exceptions, structural averages & types',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Redox Balancing, Stoichiometry & Electrode Processes',
    shortDesc: 'Oxidation-number & ion–electron half-reaction balancing, n-factors, Daniell cell & E°_cell = E°_cath − E°_an',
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
    title: 'Classical Concept & Electronic Transfer (OIL RIG)',
    shortTitle: 'Classical & e⁻ Transfer',
    streamId: 'stream-a',
    streamTitle: 'Foundations & Oxidation Numbers',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 0,
    keyFormula: '\\text{Oxidation: loss of } e^-\\;(\\mathrm{O.N.}\\uparrow), \\qquad \\text{Reduction: gain of } e^-\\;(\\mathrm{O.N.}\\downarrow)',
    description:
      'Transitions from classical oxygen/hydrogen addition-removal criteria to microscopic electron loss/gain, simultaneous redox coupling, and competitive metal/halogen electron-transfer ordering.',
    visualizerKey: 'OxidationNumberAndExceptionVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Classical Definition & Limits',
        shortCue: 'Adding O/electronegative atoms or removing H/electropositive metals is oxidation; opposite is reduction.',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'Electron Transfer (OIL RIG) & Redox Agents',
        shortCue: 'Species that loses e⁻ is oxidized → acts as REDUCING agent; species that gains e⁻ is reduced → acts as OXIDIZING agent.',
        isHighYield: true,
      },
      {
        id: 'm1-s3',
        title: 'Competitive Displacement Series',
        shortCue: 'Zn > Cu > Ag for releasing electrons into aqueous M²⁺/M⁺ ions; F₂ > Cl₂ > Br₂ > I₂ for accepting electrons.',
        keyTrap: 'Calling the substance that gets oxidized the "oxidizing agent" (reductant loses e⁻, oxidant steals e⁻!).',
      },
    ],
    pitfalls: [
      'Trying to observe oxidation in isolation without an accompanying reduction half-process (total electrons lost = gained!).',
      'Assuming a classical displacement occurs without checking metal/halogen electron-transfer tendency (Cu cannot displace Zn²⁺!).',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
    position: { x: 80, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Oxidation Numbers, Exception Rules & Structural Averages',
    shortTitle: 'Oxidation Numbers',
    streamId: 'stream-a',
    streamTitle: 'Foundations & Oxidation Numbers',
    streamColor: '#38BDF8',
    iconName: 'calc',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: '\\sum n_i x_i = Q_{\\text{ion}}, \\qquad \\mathrm{O.N.}(\\mathrm{O})\\in\\{-2,-1,-\\tfrac{1}{2},+1,+2\\}, \\qquad \\mathrm{O.N.}(\\mathrm{F}) = -1\\;\\text{always in compounds}',
    description:
      'Applies electronegativity bond-cleavage formalism and algebraic charge sums across standard compounds, peroxides/superoxides/OF₂/hydrides, Stock notation, and chemically distinct sites (Fe₃O₄, S₂O₃²⁻, CrO₅, NH₄NO₃).',
    visualizerKey: 'OxidationNumberAndExceptionVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Algebraic Rules & Oxygen/Hydrogen Exceptions',
        shortCue: 'O is −1 in peroxides (H₂O₂, BaO₂), −½ in KO₂, +2 in OF₂; H is −1 in NaH/CaH₂ hydrides; Group 1 = +1, Group 2 = +2.',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Fractional Averages & True Structural Values',
        shortCue: 'Fe₃O₄ (+8/3 avg = +2,+3,+3); S₂O₃²⁻ (+2 avg = −1,+5); S₄O₆²⁻ (+2.5 avg = 0,0,+5,+5); NH₄NO₃ (+1 avg = −3 in NH₄⁺, +5 in NO₃⁻).',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: 'Peroxy Acids (CrO₅, H₂SO₅) & Stock Notation',
        shortCue: 'Never exceed group valency: CrO₅ has two O–O peroxy bridges → Cr = +6 (NOT +10!); H₂SO₅ → S = +6; Au(III)Cl₃ is Stock naming.',
        keyTrap: 'Calculating x + 5(−2) = 0 ⇒ Cr = +10 in CrO₅ or S = +8 in Caro’s acid H₂SO₅ instead of accounting for peroxy (−1) O–O linkages!',
      },
    ],
    pitfalls: [
      'Exceeding the maximum periodic group valence (Cr > +6, S > +6, N > +5) by assuming all O atoms are −2 oxide instead of −1 peroxide.',
      'Confusing average oxidation number of S in S₄O₆²⁻ (+2.5) with a physically fractional electron on any individual atom.',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm4'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Classification of Redox vs Non-Redox Reactions',
    shortTitle: 'Reaction Classification',
    streamId: 'stream-a',
    streamTitle: 'Foundations & Oxidation Numbers',
    streamColor: '#38BDF8',
    iconName: 'branch',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 3,
    keyFormula: '\\text{Disproportionation: same } X\\;\\longrightarrow\\; X_{\\text{higher}} + X_{\\text{lower}}, \\qquad \\text{Non-Redox: } \\Delta(\\mathrm{O.N.}) = 0\\;\\text{everywhere}',
    description:
      'Sorts combination, decomposition, metal/nonmetal displacement, disproportionation, comproportionation, and non-redox precipitation/acid-base/carbonate decomposition steps.',
    visualizerKey: 'RedoxTypesAndBalancingVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Combination, Decomposition & Displacement',
        shortCue: 'CaCO₃ → CaO + CO₂ is NON-redox decomposition, whereas 2KClO₃ → 2KCl + 3O₂ IS redox; only alkali/alkaline-earth/active metals displace H₂ from cold water/acids.',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 'Disproportionation & Intermediate-O.S. Rule',
        shortCue: 'Species must lie at an INTERMEDIATE oxidation state (e.g. H₂O₂ O(−1), Cl₂(0), P₄(0)) to oxidize AND reduce simultaneously; F₂ NEVER disproportionates cleanly!',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'Comproportionation (Symproportionation)',
        shortCue: 'Two different oxidation states of the same element converge: Fe + 2Fe³⁺ → 3Fe²⁺, or IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O.',
        keyTrap: 'Classifying neutralization (H⁺ + OH⁻), Ag⁺ + Cl⁻ precipitation, or CaCO₃ thermal decomposition as redox reactions!',
      },
    ],
    pitfalls: [
      'Predicting F₂ undergoes Cl₂-like disproportionation to F⁻ and FO⁻ in NaOH (F has no positive oxidation state → oxidizes water to O₂ instead!).',
      'Assuming MnO₄⁻ (+7) can disproportionate (it sits at maximum group +7 O.S. so it can only reduce!).',
    ],
    prerequisites: ['m2'],
    enables: ['m4', 'm5'],
    position: { x: 760, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Balancing by Oxidation Number & Ion–Electron Methods',
    shortTitle: 'Redox Balancing',
    streamId: 'stream-b',
    streamTitle: 'Balancing, Stoichiometry & Electrodes',
    streamColor: '#A855F7',
    iconName: 'scale',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 4,
    keyFormula: '\\sum_{\\text{ox}} N|\\Delta x| = \\sum_{\\text{red}} N|\\Delta x|, \\qquad \\text{Acidic: }+\\mathrm{H_2O}/\\mathrm{H^+}, \\qquad \\text{Basic: neutralize } \\mathrm{H^+}\\text{ with } \\mathrm{OH^-}',
    description:
      'Executes systematic electron-change cross-multiplication and half-reaction ion–electron splitting across acidic and alkaline media with strict atom and net ionic charge conservation.',
    visualizerKey: 'RedoxTypesAndBalancingVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Oxidation Number Cross-Scaling Method',
        shortCue: 'Match total electron increase per formula unit to total decrease, balance non-H/O atoms, then fix O with H₂O and H with H⁺/OH⁻.',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'Ion–Electron Half-Reaction Method (Acidic → Basic)',
        shortCue: 'Split ox & red halves; balance core atoms → +H₂O for O → +H⁺ for H → +e⁻ for charge → scale & sum; in basic medium add equal OH⁻ to both sides.',
        isHighYield: true,
      },
      {
        id: 'm4-s3',
        title: 'Permanganate Medium Pathways & Spectator Check',
        shortCue: 'MnO₄⁻ → Mn²⁺ (acidic, 5e⁻), MnO₂ (neutral/faint alkaline, 3e⁻), MnO₄²⁻ (strong alkaline, 1e⁻); double-check net ionic charge equality!',
        keyTrap: 'Balancing atoms accurately while forgetting to verify that Left Net Ionic Charge == Right Net Ionic Charge!',
      },
    ],
    pitfalls: [
      'Forgetting coefficient stoichiometry inside |Δx|: for Cr₂O₇²⁻ → 2 Cr³⁺, total decrease per dichromate is 2 × 3 = 6 e⁻, NOT 3 e⁻!',
      'Using H⁺ inside final balanced basic-medium equations instead of converting every H⁺ + OH⁻ → H₂O.',
    ],
    prerequisites: ['m2', 'm3'],
    enables: ['m5', 'm6'],
    position: { x: 80, y: 420 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Electron Equivalents, n-Factor & Redox Titrations',
    shortTitle: 'n-Factor & Titrations',
    streamId: 'stream-b',
    streamTitle: 'Balancing, Stoichiometry & Electrodes',
    streamColor: '#A855F7',
    iconName: 'zap',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 6,
    keyFormula: 'E = \\frac{M}{n_f}, \\qquad M_1 V_1 n_{f,1} = M_2 V_2 n_{f,2}, \\qquad n_{f,\\text{disp}} = \\frac{n_1 n_2}{n_1 + n_2}',
    description:
      'Computes reaction-specific equivalent masses and volumetric titration stoichiometries using electron equivalents without always writing full balanced equations.',
    visualizerKey: 'RedoxStoichiometryNfactorVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Reaction-Dependent n-Factor & Equivalent Mass',
        shortCue: 'K₂Cr₂O₇ has n_f = 6 (E = M/6); C₂O₄²⁻ → 2CO₂ has n_f = 2; FeC₂O₄ → Fe³⁺ + 2CO₂ combines Fe(+1) + C₂(+2) = total n_f = 3!',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Volumetric Titration Law (meq_ox = meq_red)',
        shortCue: 'M_ox V_ox n_f(ox) = M_red V_red n_f(red); KMnO₄ acts as its own self-indicator in dilute H₂SO₄ (do NOT use HCl for KMnO₄ titrations!).',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'Disproportionation & Back-Titration (Iodometry)',
        shortCue: 'For Cl₂ → Cl⁻ + ClO₃⁻, E = M/n₁ + M/n₂ gives n_f = (2×10)/(2+10) = 5/3; I₂ + 2S₂O₃²⁻ → S₄O₆²⁻ + 2I⁻ (n_f(S₂O₃²⁻) = 1).',
        keyTrap: 'Acidifying KMnO₄ with HCl instead of dil. H₂SO₄ (KMnO₄ oxidizes Cl⁻ to Cl₂ gas!), or taking n_f(FeC₂O₄) = 2 instead of 3!',
      },
    ],
    pitfalls: [
      'Treating equivalent mass of KMnO₄ as fixed M/5 even in neutral/alkaline reaction problems (n_f = 3 or 1 there!).',
      'Confusing Na₂S₂O₃ n_f (= 1 per S₂O₃²⁻ because two S atoms change +2 → +2.5: Δ = 2×0.5 = 1) with 2!',
    ],
    prerequisites: ['m4'],
    enables: ['m6'],
    position: { x: 420, y: 420 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Redox Reactions & Electrode Processes (Daniell Cell)',
    shortTitle: 'Electrode Processes',
    streamId: 'stream-b',
    streamTitle: 'Balancing, Stoichiometry & Electrodes',
    streamColor: '#A855F7',
    iconName: 'battery',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}, \\qquad \\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}}, \\qquad \\mathrm{LOAN}',
    description:
      'Separates redox half-reactions spatially across electrodes bridged by KNO₃/KCl salt bridges, relates standard reduction potentials E° to oxidizing/reducing power, and establishes cell notation and spontaneity.',
    visualizerKey: 'ElectrodeProcessAndDaniellVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Anode vs Cathode Rules (LOAN) & Salt Bridge',
        shortCue: 'Galvanic Left = Oxidation = Anode = Negative; external electrons flow Anode → Cathode; salt-bridge ions close internal circuit neutrally.',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'Standard Electrode Potential E° & SHE (0.00 V)',
        shortCue: 'More negative E° means stronger REDUCING agent (Zn −0.76 V); more positive E° means stronger OXIDIZING agent (F₂ +2.87 V).',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'Cell Potential & Spontaneity Criterion',
        shortCue: 'E°_cell = E°_cathode(red) − E°_anode(red) > 0 ⇔ ΔG° < 0 (spontaneous); E° is INTENSIVE (independent of doubling the equation!).',
        keyTrap: 'Multiplying E° by 2 when scaling a half-reaction (ΔG° scales with n, NOT intensive potential E°)!',
      },
    ],
    pitfalls: [
      'Plugging standard OXIDATION potential into E°_cath − E°_an without keeping both as IUPAC standard REDUCTION potentials.',
      'Reversing anode/cathode sign when switching between Galvanic cells (anode −) and Electrolytic cells (oxidation still anode, but connected to + terminal!).',
    ],
    prerequisites: ['m1', 'm4', 'm5'],
    enables: [],
    position: { x: 760, y: 420 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Charge Conservation Sum Rule',
    category: 'Oxidation Number',
    latex: '\\sum_{i} n_i x_i = Q_{\\text{species}}',
    variables: 'n_i = atom count; x_i = formal oxidation state; Q = net ion/molecule charge (0 if neutral)',
    conditions: 'Fluorine in compounds = −1; free elements = 0; alkali +1; alkaline earth +2.',
    trap: 'Never allow an atom’s assigned O.S. to exceed its periodic maximum (check for O–O peroxo bridges in CrO₅, H₂SO₅)!',
  },
  {
    id: 'mf2',
    name: 'Oxygen & Hydrogen Special Oxidation States',
    category: 'Exceptions',
    latex: '\\mathrm{H_2O_2}:\\;\\mathrm{O}=-1, \\quad \\mathrm{KO_2}:\\;\\mathrm{O}=-\\tfrac{1}{2}, \\quad \\mathrm{OF_2}:\\;\\mathrm{O}=+2, \\quad \\mathrm{NaH}:\\;\\mathrm{H}=-1',
    variables: 'Bond-pair electronegativity difference assigns shared electrons to the more electronegative partner.',
    conditions: 'Use O–O single bond rules for peroxides and superoxides.',
    trap: 'In KO₂, K is strictly +1 (never +2!), forcing each O in O₂⁻ to carry −1/2 average!',
  },
  {
    id: 'mf3',
    name: 'Electron Conservation Law (Oxidation Number Balancing)',
    category: 'Balancing',
    latex: '\\nu_{\\text{red}}\\,(N\\,|\\Delta x|)_{\\text{ox}} = \\nu_{\\text{ox}}\\,(N\\,|\\Delta x|)_{\\text{red}}',
    variables: 'N = atoms changing O.S. per formula unit; Δx = oxidation number shift per atom',
    conditions: 'Works in molecular or net ionic form prior to H₂O/H⁺/OH⁻ completion.',
    trap: 'Multiply Δx by the subscript N in species like Cr₂O₇²⁻ (2 Cr atoms → total 6 e⁻!) or C₂O₄²⁻ (2 C atoms → 2 e⁻).',
  },
  {
    id: 'mf4',
    name: 'Acidic vs Basic Medium Interconversion',
    category: 'Ion-Electron Method',
    latex: '\\text{Every } \\mathrm{H^+} + \\mathrm{OH^-} \\longrightarrow \\mathrm{H_2O}, \\qquad \\Delta q_{\\text{LHS}} = \\Delta q_{\\text{RHS}}',
    variables: 'Balance O with H₂O, then H with H⁺, then charge with e⁻; finally neutralize each H⁺ with OH⁻ on both sides.',
    conditions: 'Final net ionic equation must conserve every element AND net electric charge.',
    trap: 'Never leave free H⁺ ions inside an alkaline-medium final balanced equation!',
  },
  {
    id: 'mf5',
    name: 'n-Factor & Equivalent Mass',
    category: 'Redox Stoichiometry',
    latex: 'E_{\\text{eq}} = \\frac{M}{n_f}, \\qquad n_f = \\text{electrons exchanged per formula unit}',
    variables: 'M = molar mass (g/mol); n_f = total |ΔO.S.| per reactant formula unit in the specific reaction',
    conditions: 'Same reagent can have different equivalent masses across reactions (e.g. KMnO₄: M/5, M/3, M/1).',
    trap: 'In FeC₂O₄ → Fe³⁺ + 2CO₂, both Fe (+2→+3) and C₂ (+3→+4 ×2) oxidize, giving combined n_f = 1 + 2 = 3!',
  },
  {
    id: 'mf6',
    name: 'Disproportionation Equivalent Factor',
    category: 'Advanced Equivalents',
    latex: 'n_{f,\\text{disp}} = \\frac{n_1 \\cdot n_2}{n_1 + n_2}, \\qquad E_{\\text{disp}} = \\frac{M}{n_1} + \\frac{M}{n_2}',
    variables: 'n₁ = electrons lost per mole reactant in ox branch; n₂ = electrons gained per mole reactant in red branch',
    conditions: 'Used when one species acts simultaneously as both oxidant and reductant.',
    trap: 'For 3Cl₂ + 6OH⁻ → 5Cl⁻ + ClO₃⁻ + 3H₂O: n₁ = 10 (to ClO₃⁻ per Cl₂? NO: 2×5 = 10 electrons per 1 Cl₂? Wait: per Cl₂ molecule: 2 for 2Cl⁻, 10 for 2ClO₃⁻ → n_f = 5/3)!',
  },
  {
    id: 'mf7',
    name: 'Volumetric Redox Equivalence',
    category: 'Titrations',
    latex: 'N_1 V_1 = N_2 V_2 \\;\\Longleftrightarrow\\; M_1 V_1 n_{f,1} = M_2 V_2 n_{f,2}',
    variables: 'N = Normality = M × n_f; V in identical volume units (mL or L)',
    conditions: 'Valid regardless of reaction coefficients because electron equivalents cancel stoichiometry.',
    trap: 'Always titrate KMnO₄ in dil. H₂SO₄, NEVER HCl (Cl⁻ oxidizes to Cl₂ consuming extra KMnO₄)!',
  },
  {
    id: 'mf8',
    name: 'Standard Cell Potential (IUPAC Reduction Scale)',
    category: 'Electrode Processes',
    latex: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode (red)}} - E^\\circ_{\\text{anode (red)}}',
    variables: 'E° = standard reduction potential at 298 K, 1 M, 1 bar vs SHE (0.00 V)',
    conditions: 'E° is INTENSIVE: independent of multiplying reaction coefficients.',
    trap: 'NEVER negate E° before substituting into (E°_cathode − E°_anode) if both values are standard reduction potentials!',
  },
  {
    id: 'mf9',
    name: 'Electrochemical Free Energy & Faraday Coupling',
    category: 'Thermodynamics & Cells',
    latex: '\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}}, \\qquad F = 96485\\;\\mathrm{C\\,mol^{-1}}',
    variables: 'n = moles of electrons transferred per balanced cell equation; E°_cell > 0 ⇔ ΔG° < 0',
    conditions: 'Bridges cell voltage directly to equilibrium K via nFE° = RT ln K.',
    trap: 'When adding two half-cells to get a third half-cell E₃°, you MUST add ΔG° (= −nFE°) values, NEVER raw E° voltages!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'M2 (Oxidation Numbers)',
    targetChapter: 'Ch 04: Chemical Bonding (EN)',
    relationship: 'Formal oxidation number pushes ionic-limit electronegativity winner-takes-all electron assignment along covalent bonds.',
    takeaway: 'C–C or O–O homonuclear bonds split electrons 50:50 (0 contribution), explaining peroxide O = −1 and S₂O₃²⁻ −1/+5 sites.',
  },
  {
    id: 'b2',
    sourceModule: 'M4–M5 (MnO₄⁻ & Cr₂O₇²⁻)',
    targetChapter: 'Ch 05: d- & f-Block Elements',
    relationship: 'The hallmark transition-metal oxidants KMnO₄ and K₂Cr₂O₇ derive exact pH-tuned equivalent masses directly from ion–electron balancing.',
    takeaway: 'In acid, Cr₂O₇²⁻ (n_f = 6) and MnO₄⁻ (n_f = 5) cleanly oxidize Fe²⁺, SO₃²⁻, C₂O₄²⁻, and I⁻.',
  },
  {
    id: 'b3',
    sourceModule: 'M5 (Redox Titrations)',
    targetChapter: 'Ch 01: Mole Concept & Stoichiometry',
    relationship: 'Normality equivalence (meq_ox = meq_red) generalizes limiting-reactant stoichiometry cleanly to multi-electron redox reactions.',
    takeaway: 'Equal electron equivalents replace the need to re-derive whole mole ratios during fast IAT volumetric checks.',
  },
  {
    id: 'b4',
    sourceModule: 'M6 (E°_cell & ΔG°)',
    targetChapter: 'Ch 07–08: Thermodynamics & Equilibrium',
    relationship: 'Electrical cell work −nFE°_cell equals standard Gibbs energy Δ_r G° = −RT ln K, uniting redox spontaneity with equilibrium constants.',
    takeaway: 'Daniell cell E° = +1.10 V corresponds to ΔG° ≈ −212 kJ/mol and huge K ≈ 10³⁷ at 298 K!',
  },
  {
    id: 'b5',
    sourceModule: 'M6 (Half-Cell E° Addition)',
    targetChapter: 'Electrochemistry (Latimer & Frost)',
    relationship: 'Non-cancelable half-reactions cannot add E° directly because potential is intensive while nFE° (ΔG°) is extensive.',
    takeaway: 'Always compute E₃° = (n₁E₁° + n₂E₂°) / n₃ for multi-step redox state combinations (e.g. Fe³⁺ → Fe from Fe³⁺/Fe²⁺ and Fe²⁺/Fe)!',
  },
  {
    id: 'b6',
    sourceModule: 'M3 (Disproportionation)',
    targetChapter: 'p-Block Halogens & Phosphorus',
    relationship: 'Cl₂/Br₂/I₂ + OH⁻ and P₄ + NaOH industrially apply redox disproportionation rules across cold vs hot alkali.',
    takeaway: 'Cold dil. NaOH gives Cl⁻ + ClO⁻ (+1), whereas hot conc. NaOH accelerates disproportionation to Cl⁻ + ClO₃⁻ (+5).',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M2 • Structural Oxidation Numbers',
    question: 'In blue chromium pentoxide (CrO₅) stabilized in ether, what is the true oxidation number of Chromium and why?',
    options: [
      '+10, because 5 oxide ions give x + 5(−2) = 0',
      '+6, because CrO₅ has a butterfly structure with one =O (−2) and four peroxy O atoms (−1 each)',
      '+4, because two O₂ molecules coordinate neutrally',
      '+5, matching the formula ratio',
    ],
    correctIndex: 1,
    explanation: 'Cr sits in Group 6 so its maximum oxidation state cannot exceed +6. In butterfly CrO₅, Cr forms one double bond to oxo O (−2) and two peroxy O–O rings (4 O atoms at −1 each): x + 1(−2) + 4(−1) = 0 ⇒ x = +6.',
  },
  {
    id: 'mc2',
    topicTag: 'M3 • Disproportionation Eligibility',
    question: 'Which of the following species CANNOT undergo disproportionation under any condition?',
    options: ['ClO₂⁻ (Cl = +3)', 'H₂O₂ (O = −1)', 'MnO₄⁻ (Mn = +7)', 'P₄ (P = 0)'],
    correctIndex: 2,
    explanation: 'Disproportionation requires an atom to simultaneously increase AND decrease its oxidation number. In MnO₄⁻, Mn (+7) is already at its highest possible group oxidation state and can only decrease.',
  },
  {
    id: 'mc3',
    topicTag: 'M4 • Basic Medium Balancing',
    question: 'In the balanced equation for hot alkali disproportionation of chlorine: a Cl₂ + b OH⁻ → c Cl⁻ + d ClO₃⁻ + e H₂O, what are (a, b, c, d)?',
    options: ['(3, 6, 5, 1)', '(2, 4, 3, 1)', '(3, 4, 2, 1)', '(1, 2, 1, 1)'],
    correctIndex: 0,
    explanation: 'Oxidation (0 → +5) requires 5 e⁻ per Cl atom; reduction (0 → −1) absorbs 1 e⁻ per Cl atom. Five Cl reduced per one Cl oxidized gives ratio 5 Cl⁻ : 1 ClO₃⁻ → 3 Cl₂ + 6 OH⁻ → 5 Cl⁻ + ClO₃⁻ + 3 H₂O.',
  },
  {
    id: 'mc4',
    topicTag: 'M5 • n-Factor of Mixed Reductant FeC₂O₄',
    question: 'How many moles of KMnO₄ in acidic medium (MnO₄⁻ → Mn²⁺) are required to completely oxidize 1 mole of ferrous oxalate (FeC₂O₄) to Fe³⁺ and CO₂?',
    options: ['0.20 mol', '0.40 mol', '0.60 mol', '1.00 mol'],
    correctIndex: 2,
    explanation: 'Per mole of FeC₂O₄: Fe²⁺ → Fe³⁺ loses 1 e⁻ and C₂O₄²⁻ → 2 CO₂ loses 2 e⁻, so total n_f(FeC₂O₄) = 3! Meanwhile n_f(MnO₄⁻) = 5. By equivalence (n_Mn × 5 = 1 × 3), n_Mn = 3/5 = 0.60 mol.',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • Electrode Processes & Standard E°',
    question: 'Given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V, what happens inside the Daniell galvanic cell when operating?',
    options: [
      'E°_cell = −0.42 V; Cu dissolves at the anode and electrons flow Cu → Zn',
      'E°_cell = +1.10 V; Zn oxidizes at the negative anode and electrons flow Zn → Cu externally',
      'E°_cell = +0.42 V; cations migrate toward Zn half-cell through salt bridge',
      'E°_cell doubles to +2.20 V if the half-cell equations are doubled',
    ],
    correctIndex: 1,
    explanation: 'Cathode Cu (+0.34 V) reduces while Anode Zn (−0.76 V) oxidizes: E°_cell = 0.34 − (−0.76) = +1.10 V (> 0, ΔG° < 0). Electrons travel through external wire Zn(anode −) → Cu(cathode +) while salt-bridge anions balance Zn²⁺ buildup at the anode.',
  },
];
