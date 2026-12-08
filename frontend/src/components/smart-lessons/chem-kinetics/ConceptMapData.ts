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
  iconName: 'layers' | 'activity' | 'gauge' | 'clock' | 'flame' | 'atom';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH12_MODULES (0..9)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'RatesAndOrderSolverVisualizer'
    | 'IntegratedRateLawsVisualizer'
    | 'ArrheniusAndBoltzmannVisualizer'
    | 'CatalysisAndCollisionTheoryVisualizer';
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
    title: 'Stream A: Rates, Factors, Differential Rate Laws & 0th/1st Integration',
    shortDesc: 'Average vs instantaneous rate stoichiometry, order vs molecularity, k units, zero- & first-order decay',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: n-th / Pseudo-1st Order, Arrhenius T-Dependence & Collision Theory',
    shortDesc: 't₁/₂ ∝ [R]₀^(1−n) scaling, Maxwell–Boltzmann tail, Arrhenius E_a, catalysis invariance & steric factor P',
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
    title: 'Reaction Rates (r_avg, r_inst) & Factors Influencing Rate',
    shortTitle: 'Rates & Factors',
    streamId: 'stream-a',
    streamTitle: 'Rates & Differential Laws',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 0,
    keyFormula: 'r = -\\frac{1}{a}\\frac{d[\\mathrm{A}]}{dt} = -\\frac{1}{b}\\frac{d[\\mathrm{B}]}{dt} = +\\frac{1}{c}\\frac{d[\\mathrm{C}]}{dt}',
    description:
      'Distinguishes average chord slopes from tangent instantaneous rates normalized by stoichiometric coefficients alongside concentration, surface area, light intensity, temperature, and catalyst effects.',
    visualizerKey: 'RatesAndOrderSolverVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Disappearance vs Appearance Stoichiometric Ratios',
        shortCue: 'In 5Br⁻ + BrO₃⁻ + 6H⁺ → 3Br₂ + 3H₂O: rate of appearance of Br₂ = 3/5 rate of disappearance of Br⁻!',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'Average Rate vs Tangent Instantaneous Rate',
        shortCue: 'As Δt → 0, average chord −Δ[R]/Δt becomes derivative slope −d[R]/dt; rates stay strictly positive by sign.',
        isHighYield: true,
      },
      {
        id: 'm1-s3',
        title: 'Concentration, Surface Area & Physical State Factors',
        shortCue: 'Powdered solids, higher pressure/concentration, photons (hν photochemical), T↑, and catalysts accelerate collisions/pathways.',
        keyTrap: 'Confusing the overall normalized reaction rate with a single species’ −d[A]/dt without dividing by stoichiometric coefficient a!',
      },
    ],
    pitfalls: [
      'Omitting stoichiometric division (giving rate = −d[N₂]/dt = −d[H₂]/dt instead of −(1/3)d[H₂]/dt!).',
      'Reporting a negative reaction rate because reactant concentration drops over time.',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
    position: { x: 80, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Rate Law, Order vs Molecularity & Units of k',
    shortTitle: 'Rate Law & Order',
    streamId: 'stream-a',
    streamTitle: 'Rates & Differential Laws',
    streamColor: '#38BDF8',
    iconName: 'activity',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: 'r = k[\\mathrm{A}]^x[\\mathrm{B}]^y, \\qquad [k] = \\mathrm{mol^{1-n}\\,L^{n-1}\\,s^{-1}} = \\mathrm{atm^{1-n}\\,s^{-1}}',
    description:
      'Establishes empirical rate expressions from Initial-Rates trials and multistep slow Rate-Determining Steps (RDS), showing how order n determines k’s units cleanly.',
    visualizerKey: 'RatesAndOrderSolverVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Order of Reaction (Experimental) vs Molecularity',
        shortCue: 'Order n can be 0, fractional (1.5 for CH₃CHO pyrolysis), or negative; Molecularity applies ONLY to elementary steps (1, 2, or rarely 3)!',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Deduction of Order from k Units & Initial Rates',
        shortCue: 'mol L⁻¹ s⁻¹ ⇒ 0th order; s⁻¹ ⇒ 1st order; L mol⁻¹ s⁻¹ ⇒ 2nd order! Check ratios carefully across two trials.',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: 'Complex Mechanism Slowest Step (RDS)',
        shortCue: 'Overall rate follows slowest step; eliminate unstable intermediates using fast prior equilibrium constant K_eq!',
        keyTrap: 'Writing rate law coefficients straight from the overall balanced chemical equation when the reaction is multi-step!',
      },
    ],
    pitfalls: [
      'Calling a reaction’s molecularity zero, fractional, or greater than 3 (trimolecular collisions are already ultra-rare!).',
      'Leaving an unstable reaction intermediate inside the final macroscopic rate law expression.',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm4'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Zero-Order & First-Order Integrated Rate Laws',
    shortTitle: '0th & 1st Order',
    streamId: 'stream-a',
    streamTitle: 'Rates & Differential Laws',
    streamColor: '#38BDF8',
    iconName: 'gauge',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 3,
    keyFormula: '\\text{0th: } [R] = [R]_0 - kt\\;\\Big(t_{1/2}=\\frac{[R]_0}{2k}\\Big), \\qquad \\text{1st: } k = \\frac{2.303}{t}\\log_{10}\\!\\left(\\frac{[R]_0}{[R]}\\right)\\;\\Big(t_{1/2}=\\frac{0.693}{k}\\Big)',
    description:
      'Derives constant-rate heterogeneous catalysis (0th order) and exponential radioactive/molecular first-order decay, gas-pressure formulas, and parallel k₁ + k₂ pathways.',
    visualizerKey: 'IntegratedRateLawsVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Zero-Order Finite Completion & Catalysts',
        shortCue: 'Rate is independent of [R] (e.g. NH₃ decomposition on hot Pt at high P, HI on Au); reaches 100% completion in t = [R]₀/k = 2 t₁/₂.',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 'First-Order Landmark Percentages & Radioactivity',
        shortCue: 't₁/₂ = ln 2 / k is STRICTLY independent of [R]₀; t₇₅% = 2 t₁/₂; t₉₉.₉% = 10 t₁/₂; equal time fractions drop by identical factors!',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'Gas-Phase First-Order Total Pressure Law',
        shortCue: 'For A(g) → B(g) + C(g): p_t = p_i + x ⇒ p_A = 2 p_i − p_t, giving k = (2.303/t) log(p_i / (2 p_i − p_t))!',
        keyTrap: 'Plugging total pressure p_t directly as p_A inside k = (2.303/t) log(p_i / p_t) instead of subtracting produced gas pressure!',
      },
    ],
    pitfalls: [
      'Thinking first-order reactions reach 100% completion in finite time (exponential decay approaches 0 asymptotically: t₉₉.₉% ≈ 10 t₁/₂).',
      'Forgetting factor 2 in parallel pathways k_eff = k₁ + k₂ (product fraction = k₁ / (k₁ + k₂)).',
    ],
    prerequisites: ['m2'],
    enables: ['m4', 'm5'],
    position: { x: 760, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Second-Order, General n-th Order & Pseudo-First Order',
    shortTitle: 'nth & Pseudo-1st',
    streamId: 'stream-b',
    streamTitle: 'nth-Order, Arrhenius & Collision',
    streamColor: '#A855F7',
    iconName: 'clock',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: '\\frac{1}{[R]^{n-1}} - \\frac{1}{[R]_0^{n-1}} = (n-1)kt\\;(n\\neq 1), \\qquad t_{1/2} \\propto \\frac{1}{[R]_0^{n-1}}',
    description:
      'Unifies half-life concentration dependence t₁/₂ ∝ [R]₀^(1−n) to diagnose any order n, alongside Ostwald excess-solvent pseudo-first-order kinetics (ester hydrolysis & cane-sugar inversion).',
    visualizerKey: 'IntegratedRateLawsVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Universal Half-Life Scaling Rule (t₁/₂ ∝ [R]₀^(1−n))',
        shortCue: 'Zero order: t₁/₂ ∝ [R]₀; 1st order: t₁/₂ constant; 2nd order: t₁/₂ ∝ 1/[R]₀ (halving [R]₀ DOUBLES second-order half-life!).',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'Pseudo-First-Order Kinetics (Water in Large Excess)',
        shortCue: 'True second-order CH₃COOC₂H₅ + H₂O has excess [H₂O] ≈ 55.5 M constant → apparent k′ = k [H₂O] gives first-order decay!',
        isHighYield: true,
      },
      {
        id: 'm4-s3',
        title: 'Linear Graph Diagnostic Guide across Orders',
        shortCue: 'Plot straight lines: 0th order ([R] vs t, slope −k); 1st order (ln[R] vs t, slope −k); 2nd order (1/[R] vs t, slope +k)!',
        keyTrap: 'Claiming ester hydrolysis molecularity is 1 just because its observed kinetic order is pseudo-first order (molecularity stays 2)!',
      },
    ],
    pitfalls: [
      'Applying general n-th order formula at n = 1 (division by n−1 = 0 fails; must switch to ln form!).',
      'Forgetting slope of 1/[R] vs t for 2nd order is POSITIVE (+k), whereas 0th and 1st order linear plots have NEGATIVE slopes (−k)!',
    ],
    prerequisites: ['m3'],
    enables: ['m5'],
    position: { x: 80, y: 420 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Temperature Dependence, Boltzmann Tail & Arrhenius Equation',
    shortTitle: 'Arrhenius & Boltzmann',
    streamId: 'stream-b',
    streamTitle: 'nth-Order, Arrhenius & Collision',
    streamColor: '#A855F7',
    iconName: 'flame',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 6,
    keyFormula: 'k = A\\,e^{-E_a / RT}, \\qquad \\log_{10}\\!\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{2.303\\,R}\\!\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right), \\qquad \\Delta_r H = E_{a,f} - E_{a,b}',
    description:
      'Explains why the high-energy Maxwell–Boltzmann area above threshold E_a surges exponentially on +10 K warming (~2–3× k), maps ln k vs 1/T lines, and links forward/reverse barriers to enthalpy Δ_r H.',
    visualizerKey: 'ArrheniusAndBoltzmannVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Maxwell–Boltzmann Curve & Threshold Area ≥ E_a',
        shortCue: 'Warming flattens the peak slightly to the right while dramatically multiplying the high-energy fraction exp(−E_a/RT) above E_a!',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Arrhenius Graph (ln k vs 1/T) & Two-Temperature Formula',
        shortCue: 'Slope = −E_a / R (in ln plot) or −E_a / (2.303 R) (in log₁₀ plot); intercept at 1/T = 0 yields ln A (value of k as T → ∞)!',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'Barrier Difference Relationship (Δ_r H = E_a,f − E_a,b)',
        shortCue: 'Endothermic reaction has ΔH > 0 so E_a,f ALWAYS > ΔH and E_a,f > E_a,b; exothermic has E_a,f < E_a,b.',
        keyTrap: 'Entering E_a in kJ/mol directly alongside R = 8.314 J/(mol·K) without multiplying E_a by 1000!',
      },
    ],
    pitfalls: [
      'Explaining the 10 K rule-of-thumb doubling via higher collision speed √T (< 2% change!) instead of the Boltzmann exponential fraction e^(−E_a/RT).',
      'Assuming an endothermic reaction can ever have activation energy smaller than ΔH (minimum threshold is at least ΔH!).',
    ],
    prerequisites: ['m3', 'm4'],
    enables: ['m6'],
    position: { x: 420, y: 420 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Catalysis, Activated Complex & Collision Theory (P Z_AB)',
    shortTitle: 'Catalysis & Collisions',
    streamId: 'stream-b',
    streamTitle: 'nth-Order, Arrhenius & Collision',
    streamColor: '#A855F7',
    iconName: 'atom',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 8,
    keyFormula: 'k = P\\,Z_{\\mathrm{AB}}\\,e^{-E_a / RT}, \\qquad K = \\frac{k_f}{k_b}\\;\\text{invariant under catalyst}',
    description:
      'Demonstrates alternate lower-E_a catalytic pathways preserving ΔH, ΔG, and K, and develops hard-sphere Collision Theory requiring BOTH threshold kinetic energy AND steric orientation factor P.',
    visualizerKey: 'CatalysisAndCollisionTheoryVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Positive Catalysis & Thermodynamic Invariance',
        shortCue: 'Catalyst provides an alternate pathway lowering BOTH E_a,f and E_a,b by equal ΔE_a ⇒ boosts k_f & k_b identically so K & ΔG stay untouched!',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'Collision Frequency Z_AB & Steric Orientation Factor P',
        shortCue: 'Not all collisions with E ≥ E_a form products! Complex/polar organic molecules require proper angle/geometry (P < 1, e.g. backside SN2 attack).',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'Kinetic vs Thermodynamic Control & Heterogeneous Ads',
        shortCue: 'Low T traps kinetic product (smallest E_a); high T equilibrates to thermodynamic product (lowest G°); catalysts cannot launch non-spontaneous ΔG > 0 reactions.',
        keyTrap: 'Claiming a catalyst shifts equilibrium toward products or changes reaction enthalpy ΔH!',
      },
    ],
    pitfalls: [
      'Saying a catalyst increases activation energy of the backward reaction while lowering the forward barrier.',
      'Treating hard-sphere collision factor P as strictly 1 for polyatomic organic molecules.',
    ],
    prerequisites: ['m5'],
    enables: [],
    position: { x: 760, y: 420 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Normalized Rate & Stoichiometric Equivalence',
    category: 'Rate Definitions',
    latex: 'r = -\\frac{1}{a}\\frac{d[\\mathrm{A}]}{dt} = +\\frac{1}{c}\\frac{d[\\mathrm{C}]}{dt} = k[\\mathrm{A}]^x[\\mathrm{B}]^y',
    variables: 'r = positive overall rate (mol L⁻¹ s⁻¹); x, y = experimental partial orders',
    conditions: 'Divide individual derivative rates by stoichiometric coefficient.',
    trap: 'Stoichiometric coefficient a ≠ experimental partial order x unless single elementary step!',
  },
  {
    id: 'mf2',
    name: 'Units of Rate Constant k (Any Order n)',
    category: 'Rate Law',
    latex: '\\mathrm{Units\\;of\\;} k = (\\mathrm{mol\\,L^{-1}})^{1-n}\\,\\mathrm{s^{-1}} = \\mathrm{L^{n-1}\\,mol^{1-n}\\,s^{-1}}',
    variables: 'n = overall reaction order (x + y + …)',
    conditions: 'Replace mol/L with atm/bar if gas-phase rate constant k_p uses pressures.',
    trap: 'Memorize landmark triad: n=0 (mol L⁻¹ s⁻¹), n=1 (s⁻¹), n=2 (L mol⁻¹ s⁻¹)!',
  },
  {
    id: 'mf3',
    name: 'Zero-Order Integrated Law & Half-Life',
    category: 'Zero Order',
    latex: '[\\mathrm{R}]_t = [\\mathrm{R}]_0 - k t, \\qquad t_{1/2} = \\frac{[\\mathrm{R}]_0}{2k}, \\qquad t_{100\\%} = \\frac{[\\mathrm{R}]_0}{k}',
    variables: 'Rate stays constant regardless of [R] until total exhaustion.',
    conditions: 'Linear [R] vs t graph has slope −k and y-intercept [R]₀.',
    trap: 'Doubling initial concentration DOUBLES zero-order half-life!',
  },
  {
    id: 'mf4',
    name: 'First-Order Integrated Law & Constant Half-Life',
    category: 'First Order',
    latex: 'k = \\frac{2.303}{t}\\log_{10}\\!\\left(\\frac{[\\mathrm{R}]_0}{[\\mathrm{R}]_t}\\right), \\qquad t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}, \\qquad t_{99.9\\%} = 10\\,t_{1/2}',
    variables: '[R]_t = [R]₀ e^(−kt); t₁/₂ is strictly independent of [R]₀',
    conditions: 'Equal time intervals multiply [R] by identical constant factor e^(−kΔt).',
    trap: 'Use remaining reactant fraction [R]_t = [R]₀ − x inside log([R]₀/[R]_t), NEVER reacted amount x!',
  },
  {
    id: 'mf5',
    name: 'Gas-Phase First-Order Total Pressure Relation',
    category: 'Gas Kinetics',
    latex: 'k = \\frac{2.303}{t}\\log_{10}\\!\\left(\\frac{p_i}{2p_i - p_t}\\right)\\quad(\\text{for }\\mathrm{A}(g)\\to \\mathrm{B}(g)+\\mathrm{C}(g))',
    variables: 'p_i = initial pressure at t=0; p_t = total pressure at time t',
    conditions: 'Constant volume and temperature; generalized p_A = p_i − (p_t − p_i)/(Σν_gas,prod − 1).',
    trap: 'For A(g) → 2B(g) + C(g) (3 moles gas produced per A), p_A = (3p_i − p_t)/2, NOT 2p_i − p_t!',
  },
  {
    id: 'mf6',
    name: 'General n-th Order Integration & Half-Life Scaling',
    category: 'n-th Order',
    latex: '\\frac{1}{[\\mathrm{R}]^{n-1}} - \\frac{1}{[\\mathrm{R}]_0^{n-1}} = (n-1)kt\\;(n\\neq 1), \\qquad \\frac{(t_{1/2})_2}{(t_{1/2})_1} = \\left(\\frac{[\\mathrm{R}]_{0,2}}{[\\mathrm{R}]_{0,1}}\\right)^{1-n}',
    variables: 'For 2nd order (n=2): 1/[R] − 1/[R]₀ = kt and t₁/₂ = 1/(k[R]₀)',
    conditions: 'Works smoothly to solve unknown fractional/integer order n from two initial concentrations.',
    trap: 'For n=1, n−1 = 0 makes half-life ratio 1 independent of [R]₀!',
  },
  {
    id: 'mf7',
    name: 'Arrhenius Equation & Linear Regression Slope',
    category: 'Temperature Dependence',
    latex: 'k = A\\,e^{-E_a / RT}, \\qquad \\ln k = \\ln A - \\frac{E_a}{RT}, \\qquad \\text{slope}(\\log_{10}k\\text{ vs }1/T) = -\\frac{E_a}{2.303\\,R}',
    variables: 'A = frequency factor (same units as k); E_a = activation energy (J/mol when R = 8.314)',
    conditions: 'As E_a → 0 or T → ∞, rate constant k approaches ceiling A.',
    trap: 'Log base 10 slope includes factor 2.303 in denominator, whereas natural ln k plot slope is purely −E_a/R!',
  },
  {
    id: 'mf8',
    name: 'Arrhenius Two-Temperature Solver & Enthalpy Link',
    category: 'Arrhenius / Thermochemistry',
    latex: '\\log_{10}\\!\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{2.303\\,R}\\!\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right), \\qquad \\Delta_r H = E_{a,f} - E_{a,b}',
    variables: 'E_a,f, E_a,b = forward and backward activation barriers (both ≥ 0)',
    conditions: 'Assumes A and E_a stay nearly constant across [T₁, T₂].',
    trap: 'Notice order: (T₂ − T₁)/(T₁T₂) equals (1/T₁ − 1/T₂), pairing T₂ rate k₂ inside log(k₂/k₁)!',
  },
  {
    id: 'mf9',
    name: 'Collision Theory Rate Expression & Catalyst Speedup',
    category: 'Collision Theory',
    latex: 'k = P\\,Z_{\\mathrm{AB}}\\,e^{-E_a / RT}, \\qquad \\frac{k_{\\text{cat}}}{k_{\\text{uncat}}} = e^{\\Delta E_a / RT}',
    variables: 'Z_AB = bimolecular collision frequency; P = steric probability orientation factor (≤ 1)',
    conditions: 'Assumes A ≈ P·Z_AB at comparable pre-exponential collision geometry.',
    trap: 'Catalyst raises BOTH k_f and k_b by identical exp(ΔE_a/RT) leaving K = k_f/k_b constant!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'M3–M4 (First-Order Decay)',
    targetChapter: 'Nuclear Physics (Radioactive Decay)',
    relationship: 'Radioactive nuclear disintegration N = N₀ e^(−λt) follows exact first-order chemical kinetics with τ = 1/λ.',
    takeaway: 'Identical laws govern N₂O₅ decomposition, C-14 dating, and therapeutic radiotracer half-lives.',
  },
  {
    id: 'b2',
    sourceModule: 'M5 (E_a,f − E_a,b = ΔH)',
    targetChapter: 'Ch 07: Chemical Thermodynamics',
    relationship: 'Potential-energy reaction coordinate diagrams connect kinetic transition barriers straight to state enthalpy Δ_r H.',
    takeaway: 'Every endothermic reaction must have activation threshold E_a,f ≥ Δ_r H > 0.',
  },
  {
    id: 'b3',
    sourceModule: 'M5–M6 (Catalyst & K = k_f/k_b)',
    targetChapter: 'Ch 08: Chemical Equilibrium',
    relationship: 'Comparing Arrhenius log ratio ln(k₂/k₁) alongside E_a,f − E_a,b = ΔH° rigorously derives the thermodynamic van ’t Hoff equation!',
    takeaway: 'Equilibrium constant K = k_f/k_b never changes under catalysis because transition state drop affects both barriers symmetrically.',
  },
  {
    id: 'b4',
    sourceModule: 'M5 (Maxwell–Boltzmann Curve)',
    targetChapter: 'Physics: Kinetic Theory of Gases',
    relationship: 'Molecular kinetic energy distribution 2√(E/π)(1/k_B T)^(3/2)e^(−E/k_B T) explains chemical rate acceleration.',
    takeaway: 'Even though mean speed v_rms grows slowly with √T, the exponential tail beyond E_a surges 200–300% per 10 K.',
  },
  {
    id: 'b5',
    sourceModule: 'M6 (Steric Factor P)',
    targetChapter: 'Organic Chemistry: SN1 vs SN2',
    relationship: 'Nucleophilic backside attack OH⁻ + CH₃Br cleanly illustrates collision orientation constraint P < 1 inside reaction rates.',
    takeaway: 'Frontside or off-angle collisions with E ≥ E_a bounce back without bond inversion unless steric trajectory aligns.',
  },
  {
    id: 'b6',
    sourceModule: 'M3 (Zero-Order Saturation)',
    targetChapter: 'Surface Chemistry / Enzyme Kinetics',
    relationship: 'High-pressure Pt decomposition (NH₃ on W/Pt) mirrors saturated enzyme Michaelis–Menten zero-order limit V_max.',
    takeaway: 'Once catalyst active sites are 100% saturated, adding bulk reactant no longer increases rate (order drops 1 → 0!).',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M2 • Rate Constant Units & Order',
    question: 'A chemical reaction has rate constant k = 2.4 × 10⁻⁴ L mol⁻¹ s⁻¹ at 300 K. What is the overall order of this reaction?',
    options: ['Zero order', 'First order', 'Second order', 'Third order'],
    correctIndex: 2,
    explanation: 'Using [k] = mol^(1−n) L^(n−1) s⁻¹: setting L¹ mol⁻¹ s⁻¹ matches n − 1 = 1 ⇒ n = 2 (Second order reaction).',
  },
  {
    id: 'mc2',
    topicTag: 'M3 • First-Order Landmark Completion',
    question: 'For a first-order reaction with half-life t₁/₂ = 20 min, approximately how much time is required for 99.9% completion?',
    options: ['40 min', '100 min', '200 min', '1000 min'],
    correctIndex: 2,
    explanation: 'For 99.9% completion, remaining [R]/[R]₀ = 0.001 = 10⁻³. Since (½)¹⁰ = 1/1024 ≈ 10⁻³, t₉₉.₉% = (ln 1000 / ln 2) t₁/₂ ≈ 9.966 × 20 ≈ 200 min (literally 10 half-lives!).',
  },
  {
    id: 'mc3',
    topicTag: 'M4 • Half-Life Scaling vs Order',
    question: 'When initial reactant concentration is DOUBLED, the half-life of a reaction halves (cuts by a factor of 2). What is its reaction order?',
    options: ['Zero order (n = 0)', 'First order (n = 1)', 'Second order (n = 2)', 'Negative first order'],
    correctIndex: 2,
    explanation: 'Universal scaling follows t₁/₂ ∝ [R]₀^(1−n). Doubling [R]₀ divides t₁/₂ by 2 only when 1 − n = −1 ⇒ n = 2 (Second order: t₁/₂ = 1/(k[R]₀)).',
  },
  {
    id: 'mc4',
    topicTag: 'M5 • Arrhenius Slope & Boltzmann Tail',
    question: 'An uncatalysed reaction gives a straight line on plotting log₁₀(k) vs (1/T) with slope = −4000 K. Approximately what is its activation energy E_a? (Use R = 8.314 J/mol·K, ln 10 = 2.303)',
    options: ['33.3 kJ/mol', '76.6 kJ/mol', '17.4 kJ/mol', '4000 kJ/mol'],
    correctIndex: 1,
    explanation: 'For a log₁₀(k) vs 1/T plot, slope = −E_a / (2.303 R). Thus E_a = −(−4000) × 2.303 × 8.314 ≈ 76,589 J/mol ≈ 76.6 kJ/mol.',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • Catalysis & Collision Factor',
    question: 'Adding a homogeneous catalyst lowers activation energy E_a of a reversible exothermic reaction from 80 kJ/mol to 60 kJ/mol. Which statement is true?',
    options: [
      'Equilibrium shifts strongly toward products since E_a,f dropped',
      'Only the forward rate constant k_f increases; backward k_r stays unchanged',
      'Both forward and reverse barriers drop by 20 kJ/mol so K = k_f/k_r and ΔH stay strictly unchanged',
      'Reaction enthalpy ΔH becomes 20 kJ/mol more negative',
    ],
    correctIndex: 2,
    explanation: 'Catalysts stabilize the alternate transition state complex equally for forward and reverse directions (lowering both E_a,f and E_a,b by ΔE_a = 20 kJ/mol). Forward and reverse rates speed up by the exact same factor, leaving K and ΔH unchanged.',
  },
];
