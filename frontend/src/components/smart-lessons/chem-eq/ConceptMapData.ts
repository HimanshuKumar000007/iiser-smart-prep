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
  iconName: 'layers' | 'scale' | 'compare' | 'droplets' | 'flask' | 'sparkles';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH8_MODULES (0..13)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'PhysicalAndChemEqVisualizer'
    | 'AcidBaseAndWaterPhVisualizer'
    | 'HydrolysisAndBufferVisualizer'
    | 'SolubilityKspAndCommonIonVisualizer';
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
    title: 'Stream A: Physical & Chemical Equilibria, K_c/K_p, Q/ΔG & Le Chatelier',
    shortDesc: 'Physical phase equilibria, dynamic r_f = r_r balance, Kc/Kp rules, ICE α, Δ_r G° = −RT ln K & perturbations',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Ionic Equilibrium, Acids/Bases, Buffers & Solubility (Ksp)',
    shortDesc: 'Kw(T), Brønsted/Lewis/Arrhenius, Ostwald/dilute pH, salt hydrolysis, H–H buffers & common-ion precipitation',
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
    title: 'Physical Equilibria & Dynamic Chemical Balance',
    shortTitle: 'Physical & Dynamic Eq',
    streamId: 'stream-a',
    streamTitle: 'Chemical Equilibrium Foundations',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 0,
    keyFormula: 'r_f = r_r > 0, \\qquad P_{\\text{vap}} = f(T)\\;\\text{only}, \\qquad p_{\\text{gas}} = K_H \\cdot x_{\\text{gas}}',
    description:
      'Covers solid–liquid, liquid–vapour, solid–vapour, and Henry’s law gas dissolution equilibria alongside the dynamic molecular equality of forward and reverse chemical rates.',
    visualizerKey: 'PhysicalAndChemEqVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Phase Transitions & Henry’s Law (P = K_H x)',
        shortCue: 'Normal m.p./b.p. sit at 1 atm (standard 1 bar); dissolved gas mass ∝ pressure at fixed T.',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'Dynamic Chemical Equilibrium (r_f = r_r)',
        shortCue: 'Observable pressures/concentrations plateau in closed vessels while opposing microscopic rates run continuously.',
        isHighYield: true,
      },
      {
        id: 'm1-s3',
        title: 'Closed-Vessel & Temperature Requirements',
        shortCue: 'Equilibrium cannot establish for gaseous systems in open vessels; radioactive isotope scrambling proves dynamic turnover.',
        keyTrap: 'Claiming [Reactants] MUST equal [Products] at equilibrium (their RATES are equal; concentrations are merely constant!).',
      },
    ],
    pitfalls: [
      'Believing forward reaction stops once equilibrium concentration plateaus.',
      'Assuming vapour pressure increases when more liquid water is poured into the same closed flask at fixed T.',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
    position: { x: 80, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Law of Equilibrium (Kc, Kp), Heterogeneous & Applications',
    shortTitle: 'Kc, Kp & ICE Extent',
    streamId: 'stream-a',
    streamTitle: 'Chemical Equilibrium Foundations',
    streamColor: '#38BDF8',
    iconName: 'scale',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: 'K_p = K_c(RT)^{\\Delta n_g}, \\qquad K_{\\text{rev}} = \\frac{1}{K}, \\qquad K_{n\\text{-scaled}} = K^n, \\qquad \\alpha = \\sqrt{\\frac{K_p}{K_p + P}}',
    description:
      'Constructs Kc/Kp across homogeneous and pure-solid/liquid heterogeneous systems (unit activity = 1), algebraic equilibrium constant manipulations, and ICE degree-of-dissociation equations.',
    visualizerKey: 'PhysicalAndChemEqVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Kp = Kc(RT)^Δn_g & Algebraic Manipulation',
        shortCue: 'Reversing flips to 1/K; multiplying equation by n raises Kⁿ; adding equations multiplies K₁·K₂.',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Homogeneous vs Heterogeneous Unit Activity',
        shortCue: 'Pure solids and pure liquids have constant density/activity = 1 (so CaCO₃(s) ⇌ CaO(s) + CO₂(g) gives Kp = p_CO2).',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: 'Magnitude of K & PCl₅ Dissociation α',
        shortCue: 'K > 10³ favours products, K < 10⁻³ favours reactants; for PCl₅ ⇌ PCl₃ + Cl₂, α = √(Kp/(Kp + P)).',
        keyTrap: 'Putting solid CaCO₃ concentration inside K expression or taking R = 8.314 when pressures are in bar/atm!',
      },
    ],
    pitfalls: [
      'Including pure solids (s) or pure liquid solvent H₂O(l) in Kc or Δn_g calculations.',
      'Doubling K instead of squaring K² when stoichiometric coefficients of an equation are doubled.',
    ],
    prerequisites: ['m1'],
    enables: ['m3'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Q vs K, Gibbs Energy (Δ_r G°) & Le Chatelier’s Principle',
    shortTitle: 'Q/K, ΔG & Shifts',
    streamId: 'stream-a',
    streamTitle: 'Chemical Equilibrium Foundations',
    streamColor: '#38BDF8',
    iconName: 'compare',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: '\\Delta_r G = \\Delta_r G^\\circ + RT\\ln Q = RT\\ln\\!\\left(\\frac{Q}{K}\\right), \\qquad \\ln\\!\\left(\\frac{K_2}{K_1}\\right) = -\\frac{\\Delta H^\\circ}{R}\\!\\left(\\frac{1}{T_2}-\\frac{1}{T_1}\\right)',
    description:
      'Predicts direction via Q vs K and Gibbs free energy Δ_r G, and resolves Le Chatelier responses to concentration, compression, temperature, catalysts, and inert gas at constant V vs constant P.',
    visualizerKey: 'PhysicalAndChemEqVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Reaction Quotient Q vs K & Gibbs Δ_r G°',
        shortCue: 'Q < K → Forward (ΔG < 0); Q = K → Equilibrium; Q > K → Reverse (ΔG > 0); Δ_r G° = −RT ln K.',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 'Concentration, Pressure & Inert Gas Rules',
        shortCue: 'Adding inert gas at constant V changes ZERO partial pressures (NO shift!); at constant P it expands V, shifting toward MORE gas moles!',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'Temperature (Only Factor Changing K) & Catalysts',
        shortCue: 'Heating raises K for endothermic (ΔH > 0) and lowers K for exothermic (ΔH < 0); catalysts speed up reaching eq without altering K.',
        keyTrap: 'Claiming adding solid reactant/product or adding inert gas at constant volume shifts heterogeneous equilibrium!',
      },
    ],
    pitfalls: [
      'Confusing inert gas addition at constant V (NO effect) vs constant P (acts like lowering pressure/expanding volume!).',
      'Thinking a catalyst changes equilibrium yield or equilibrium constant K.',
    ],
    prerequisites: ['m2'],
    enables: ['m4', 'm6'],
    position: { x: 760, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Ionic Equilibrium, Kw(T), Acid–Base Theories & Weak Ionization',
    shortTitle: 'Acids, Bases & pH',
    streamId: 'stream-b',
    streamTitle: 'Ionic Equilibrium & Solubility',
    streamColor: '#A855F7',
    iconName: 'droplets',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: 'K_w = [\\mathrm{H^+}][\\mathrm{OH^-}] = K_a K_b\\;(\\text{conjugate}), \\qquad K_a = \\frac{C\\alpha^2}{1-\\alpha}, \\qquad \\mathrm{pH}_{\\text{neutral}} = \\frac{1}{2}\\mathrm{p}K_w',
    description:
      'Establishes strong vs weak electrolytes, temperature variation of water’s Kw, Arrhenius/Brønsted–Lowry/Lewis definitions, polyprotic acids, and exact quadratic/dilute pH calculations.',
    visualizerKey: 'AcidBaseAndWaterPhVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Kw(T) Endothermic Shift & Neutral pH Scale',
        shortCue: 'At 25 °C Kw = 10⁻¹⁴ (neutral pH 7); heating to 100 °C gives Kw = 5.13×10⁻¹³ so neutral water has pH = 6.15!',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'Brønsted Conjugates, Amphiprotic & Lewis Pairs',
        shortCue: 'Stronger acid ↔ weaker conjugate base (pKa + pKb = pKw); BF₃, AlCl₃, transition cations = Lewis acids; NH₃, CO = Lewis bases.',
        isHighYield: true,
      },
      {
        id: 'm4-s3',
        title: 'Ostwald Dilution & 10⁻⁸ M Strong-Acid Trap',
        shortCue: 'When α > 5% solve quadratic; for 10⁻⁸ M HCl solve [H⁺]² − 10⁻⁸[H⁺] − 10⁻¹⁴ = 0 → pH = 6.98 (acidic, NOT 8!).',
        keyTrap: 'Calculating −log(10⁻⁸) = 8.0 for ultra-dilute strong HCl without including water’s 10⁻⁷ M H⁺ contribution!',
      },
    ],
    pitfalls: [
      'Calling neutral hot water at pH 6.5 acidic (since [H⁺] = [OH⁻] = √Kw, it is strictly neutral!).',
      'Dropping (1 − α) in Ostwald’s formula when C is dilute and α exceeds 5%.',
    ],
    prerequisites: ['m3'],
    enables: ['m5', 'm6'],
    position: { x: 80, y: 420 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Salt Hydrolysis, Buffer Solutions & Henderson–Hasselbalch',
    shortTitle: 'Hydrolysis & Buffers',
    streamId: 'stream-b',
    streamTitle: 'Ionic Equilibrium & Solubility',
    streamColor: '#A855F7',
    iconName: 'flask',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 10,
    keyFormula: '\\mathrm{pH} = \\mathrm{p}K_a + \\log_{10}\\!\\left(\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]}\\right), \\qquad \\mathrm{pOH} = \\mathrm{p}K_b + \\log_{10}\\!\\left(\\frac{[\\mathrm{BH^+}]}{[\\mathrm{B}]}\\right)',
    description:
      'Solves hydrolysis pH across WASB, SAWB, WAWB, and amphiprotic salts alongside acidic/basic buffer design, half-equivalence point (pH = pKa), dilution resistance, and buffer exhaustion limits.',
    visualizerKey: 'HydrolysisAndBufferVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Salt Hydrolysis Categories (WASB, SAWB, WAWB)',
        shortCue: 'WAWB like CH₃COONH₄ has pH = ½(pKw + pKa − pKb) INDEPENDENT of concentration; amphiprotic NaHCO₃ has ½(pKa1 + pKa2).',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Acidic/Basic Buffers & Neutralization Mixing',
        shortCue: 'Buffer forms when weak acid/base is in excess against limiting strong base/acid; best buffer zone sits at pKa ± 1.',
        formula: '\\mathrm{pH}_{\\text{WAWB}} = \\frac{1}{2}(\\mathrm{p}K_w + \\mathrm{p}K_a - \\mathrm{p}K_b)',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'Buffer Capacity β & Dilution Invariance',
        shortCue: 'Moderately diluting a buffer keeps [A⁻]/[HA] constant (minimal ΔpH), whereas total moles dictate resistance β against added H⁺/OH⁻.',
        keyTrap: 'Using pH = pKa + log([Salt]/[Acid]) after added strong acid has completely consumed all conjugate base A⁻ (exhausted buffer)!',
      },
    ],
    pitfalls: [
      'Applying Henderson–Hasselbalch for a mixture containing equal moles of CH₃COOH and NaOH (at equivalence point, ONLY CH₃COO⁻ salt remains → use salt hydrolysis!).',
      'Reversing pKa and pKb inside the basic buffer equation (pOH uses pKb + log([BH⁺]/[B])).',
    ],
    prerequisites: ['m4'],
    enables: ['m6'],
    position: { x: 420, y: 420 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Solubility Product (Ksp), Common-Ion Effect & Precipitation',
    shortTitle: 'Solubility & Ksp',
    streamId: 'stream-b',
    streamTitle: 'Ionic Equilibrium & Solubility',
    streamColor: '#A855F7',
    iconName: 'sparkles',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 12,
    keyFormula: 'K_{sp}(\\mathrm{A_mB_n}) = m^m n^n s^{m+n}, \\qquad Q_{sp} > K_{sp} \\implies \\text{Precipitation}',
    description:
      'Relates molar solubility s to Ksp across salt stoichiometries, quantifies common-ion suppression and acid pH enhancement for weak-acid anions, and predicts Qsp vs Ksp selective precipitation.',
    visualizerKey: 'SolubilityKspAndCommonIonVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Ksp vs Molar Solubility Across Stoichiometries',
        shortCue: '1:1 → s²; 1:2/2:1 → 4s³; 1:3 → 27s⁴; thus Ag₂CrO₄ (Ksp=1.1×10⁻¹²) is MORE soluble in pure water than AgCl (Ksp=1.8×10⁻¹⁰)!',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'Common-Ion Suppression & Acid Solubilization',
        shortCue: 'Adding 0.1 M NaCl cuts AgCl solubility ~7400×; salts of weak bases/acids (CaF₂, BaCO₃, CH₃COOAg) dissolve MORE in acid!',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'Mixing Dilution, Qsp vs Ksp & Group Analysis',
        shortCue: 'ALWAYS halve/recompute concentrations for V_total = V₁ + V₂ before evaluating Qsp; NH₄Cl suppresses OH⁻ from NH₄OH to precipitate only Group III.',
        keyTrap: 'Claiming larger Ksp ALWAYS guarantees larger molar solubility (only valid when comparing salts of identical cation:anion stoichiometry!).',
      },
    ],
    pitfalls: [
      'Forgetting mixing dilution (C_mix = C₁V₁/(V₁+V₂)) before testing whether Qsp exceeds Ksp.',
      'Forgetting stoichiometric exponents in common-ion solver: for PbCl₂ in 0.1 M NaCl, Ksp = s(0.1 + 2s)² ≈ 0.01 s (NOT 4s·0.01!).',
    ],
    prerequisites: ['m3', 'm4', 'm5'],
    enables: [],
    position: { x: 760, y: 420 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Kp–Kc Relation & Constant Manipulations',
    category: 'Chemical Equilibrium',
    latex: 'K_p = K_c(RT)^{\\Delta n_g}, \\qquad K_{\\text{rev}} = \\frac{1}{K}, \\qquad K_{\\text{scaled }n} = K^n',
    variables: 'Δn_g = gaseous product moles − gaseous reactant moles; R = 0.08314 L·bar/(mol·K)',
    conditions: 'Pure solids and pure liquids are excluded from K and Δn_g.',
    trap: 'Use 0.08314 for bar-standard Kp and 0.0821 for atm-standard Kp!',
  },
  {
    id: 'mf2',
    name: 'Gibbs Energy, Q/K Driving Force & van ’t Hoff',
    category: 'Thermodynamics of Eq',
    latex: '\\Delta_r G^\\circ = -RT\\ln K, \\qquad \\Delta_r G = RT\\ln\\!\\left(\\frac{Q}{K}\\right), \\qquad \\ln\\!\\left(\\frac{K_2}{K_1}\\right) = -\\frac{\\Delta H^\\circ}{R}\\!\\left(\\frac{1}{T_2}-\\frac{1}{T_1}\\right)',
    variables: 'Q = reaction quotient; ΔH° = standard reaction enthalpy (J/mol when R = 8.314)',
    conditions: 'Equilibrium satisfies Q = K and Δ_r G = 0 (NOT Δ_r G° = 0).',
    trap: 'Temperature is the ONLY disturbance that changes the numerical value of K!',
  },
  {
    id: 'mf3',
    name: 'Water Ionic Product & Neutrality Definition',
    category: 'Ionic Equilibrium',
    latex: 'K_w = [\\mathrm{H^+}][\\mathrm{OH^-}] = 10^{-14}\\;(25\\,^\\circ\\mathrm{C}), \\qquad \\mathrm{pH} + \\mathrm{pOH} = \\mathrm{p}K_w(T)',
    variables: 'Kw rises endothermically with temperature T.',
    conditions: 'Solution neutrality strictly means [H⁺] = [OH⁻] ⇔ pH = ½ pKw(T).',
    trap: 'At 100 °C, pure water has pH ≈ 6.15 yet is still 100% neutral!',
  },
  {
    id: 'mf4',
    name: 'Ostwald Dilution Law & Conjugate Acid–Base Pair',
    category: 'Weak Ionization',
    latex: 'K_a = \\frac{C\\alpha^2}{1 - \\alpha} \\approx C\\alpha^2\\;(\\alpha \\le 0.05), \\qquad K_a \\cdot K_b = K_w, \\qquad \\mathrm{p}K_a + \\mathrm{p}K_b = \\mathrm{p}K_w',
    variables: 'C = formal molar concentration; α = fractional ionization',
    conditions: 'Solve exact quadratic [H⁺]² + Ka[H⁺] − KaC = 0 when α > 5%.',
    trap: 'Ka·Kb = Kw applies ONLY to a conjugate acid–base pair (like NH₄⁺ and NH₃), NEVER to an arbitrary pair!',
  },
  {
    id: 'mf5',
    name: 'Exact Charge Balance for Ultra-Dilute Strong Acid',
    category: 'Dilute pH',
    latex: '[\\mathrm{H^+}] = C + \\frac{K_w}{[\\mathrm{H^+}]} \\;\\implies\\; [\\mathrm{H^+}] = \\frac{C + \\sqrt{C^2 + 4K_w}}{2}',
    variables: 'C = analytical HCl concentration (mol/L)',
    conditions: 'Mandatory whenever C ≤ 10⁻⁶ M.',
    trap: '10⁻⁸ M HCl has pH ≈ 6.98 (acidic), NEVER pH = 8.00!',
  },
  {
    id: 'mf6',
    name: 'Salt Hydrolysis Equations (WASB, SAWB, WAWB)',
    category: 'Salt Hydrolysis',
    latex: '\\mathrm{pH}_{\\text{WASB}} = \\frac{1}{2}(\\mathrm{p}K_w + \\mathrm{p}K_a + \\log_{10}C), \\qquad \\mathrm{pH}_{\\text{SAWB}} = \\frac{1}{2}(\\mathrm{p}K_w - \\mathrm{p}K_b - \\log_{10}C), \\qquad \\mathrm{pH}_{\\text{WAWB}} = \\frac{1}{2}(\\mathrm{p}K_w + \\mathrm{p}K_a - \\mathrm{p}K_b)',
    variables: 'WASB = CH₃COONa; SAWB = NH₄Cl; WAWB = CH₃COONH₄; Kh = Kw/Ka (or Kw/Kb)',
    conditions: 'Approximation assumes hydrolysis h << 1.',
    trap: 'Only WAWB salt pH is concentration-independent!',
  },
  {
    id: 'mf7',
    name: 'Henderson–Hasselbalch Buffer Equations',
    category: 'Buffer Solutions',
    latex: '\\mathrm{pH} = \\mathrm{p}K_a + \\log_{10}\\!\\left(\\frac{[\\mathrm{Conj\\;Base}]}{[\\mathrm{Weak\\;Acid}]}\\right), \\qquad \\mathrm{pOH} = \\mathrm{p}K_b + \\log_{10}\\!\\left(\\frac{[\\mathrm{Conj\\;Acid}]}{[\\mathrm{Weak\\;Base}]}\\right)',
    variables: 'Use mole ratio n_salt / n_acid directly since total volume cancels.',
    conditions: 'Valid when both conjugate species remain appreciably > 0.',
    trap: 'Equal moles of HA + OH⁻ puts you at equivalence (use hydrolysis), whereas half-neutralization gives pH = pKa!',
  },
  {
    id: 'mf8',
    name: 'Solubility Product & Pure-Water Molar Solubility',
    category: 'Solubility',
    latex: 'K_{sp}(\\mathrm{A_mB_n}) = [\\mathrm{A^{n+}}]^m[\\mathrm{B^{m-}}]^n = m^m n^n s^{m+n}',
    variables: 's = molar solubility (mol/L); multiply by molar mass for g/L',
    conditions: 'Compare salts directly via Ksp ONLY when m and n match!',
    trap: 'Ag₂CrO₄ (4s³, Ksp = 1.1×10⁻¹²) dissolves to higher molarity s than AgCl (s², Ksp = 1.8×10⁻¹⁰)!',
  },
  {
    id: 'mf9',
    name: 'Common-Ion Solubility & Ionic Product Qsp',
    category: 'Precipitation',
    latex: 's_{\\mathrm{AB}} \\approx \\frac{K_{sp}}{C_{\\text{common}}}, \\qquad s_{\\mathrm{AB_2}} \\approx \\frac{K_{sp}}{C_{\\text{B}}^2}, \\qquad Q_{sp} > K_{sp} \\implies \\text{Precipitate}',
    variables: 'C_common = external strong electrolyte ion molarity after mixing dilution',
    conditions: 'Recalculate mixed concentrations C₁V₁/(V₁+V₂) before finding Qsp.',
    trap: 'In PbCl₂ + NaCl, [Cl⁻] = C_NaCl + 2s ≈ C_NaCl is squared (NOT 2 C_NaCl)!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'M1 (Henry’s Law & Vapour Eq)',
    targetChapter: 'Solutions (Colligative & Raoult)',
    relationship: 'Closed liquid–vapour equilibrium and Henry’s P = K_H x bridge physical gas/liquid phase equilibrium directly to Raoult’s law.',
    takeaway: 'Pure water equilibrium P_vap° drops when non-volatile solute lowers solvent mole fraction.',
  },
  {
    id: 'b2',
    sourceModule: 'M2 (r_f = r_r & K)',
    targetChapter: 'Chemical Kinetics',
    relationship: 'At chemical equilibrium, kinetic rate constants relate via Kc = k_f / k_r (ratio of forward and reverse rate constants).',
    takeaway: 'A catalyst lowers activation energy E_a identically for both directions, boosting k_f and k_r equally so K stays fixed.',
  },
  {
    id: 'b3',
    sourceModule: 'M3 (Q/K & Δ_r G°)',
    targetChapter: 'Ch 07: Thermodynamics',
    relationship: 'Equilibrium constant K is anchored thermodynamically by Δ_r G° = −RT ln K and forward/reverse criterion Δ_r G = RT ln(Q/K).',
    takeaway: 'van ’t Hoff T-dependence of K comes straight from differentiating ΔG°/T with ΔH°.',
  },
  {
    id: 'b4',
    sourceModule: 'M4 (Lewis & Brønsted)',
    targetChapter: 'Ch 06: Coordination Compounds & GOC',
    relationship: 'Metal–ligand dative bonding is Lewis acid–base coordination; organic carboxylic pKa trends depend on inductive & resonance conjugate stabilization.',
    takeaway: 'Stronger electron withdrawal spreads negative charge on A⁻, lowering pKa (HCOOH stronger than CH₃COOH).',
  },
  {
    id: 'b5',
    sourceModule: 'M5–M6 (Buffers & Ksp)',
    targetChapter: 'Qualitative Salt & Physiological Analysis',
    relationship: 'NH₄OH + NH₄Cl buffers Group III cations at low [OH⁻], while acidic HCl + H₂S cuts [S²⁻] via common-ion H⁺ to precipitate only Group II sulphides.',
    takeaway: 'Common-ion buffering tunes selective precipitation across inorganic qualitative analysis and blood pH (H₂CO₃/HCO₃⁻ = 7.4).',
  },
  {
    id: 'b6',
    sourceModule: 'M6 (Ksp & Q/E°)',
    targetChapter: 'Electrochemistry (Nernst Equation)',
    relationship: 'Combining Ag⁺/Ag and AgCl/Cl⁻/Ag half-cells solves tiny AgCl Ksp directly from standard electrode potentials ΔE°.',
    takeaway: '0.0591 log₁₀(Ksp) = n ΔE° links potentiometry directly to sparingly soluble salt equilibria!',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M2 • Heterogeneous Kp & Unit Activity',
    question: 'For the decomposition NH₄HS(s) ⇌ NH₃(g) + H₂S(g) starting with solid NH₄HS in an evacuated vessel, total equilibrium pressure is 1.2 atm. What is Kp?',
    options: ['1.44 atm²', '0.36 atm²', '0.60 atm²', 'Depends on the initial mass of NH₄HS(s)'],
    correctIndex: 1,
    explanation: 'Solid NH₄HS(s) has unit activity = 1. Equimolar NH₃ and H₂S gas each contribute half of total pressure: p(NH₃) = p(H₂S) = 0.6 atm. Therefore Kp = 0.6 × 0.6 = 0.36 atm².',
  },
  {
    id: 'mc2',
    topicTag: 'M3 • Inert Gas at Constant V vs P',
    question: 'Helium gas is injected into an equilibrium mixture of PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) at constant temperature. What happens under constant-V vs constant-P conditions?',
    options: [
      'Both constant-V and constant-P shift the equilibrium forward',
      'Constant-V causes NO shift; constant-P expands total volume and shifts forward toward PCl₃ + Cl₂',
      'Constant-V shifts forward; constant-P causes NO shift',
      'Both constant-V and constant-P shift backward toward PCl₅',
    ],
    correctIndex: 1,
    explanation: 'At constant volume, adding inert He leaves individual molar concentrations [PCl₅], [PCl₃], [Cl₂] unchanged so Q = Kc (no shift). At constant total pressure, volume expands, lowering partial pressures and shifting toward MORE gas moles (Δn_g = +1, forward).',
  },
  {
    id: 'mc3',
    topicTag: 'M4 • Ultra-Dilute Acid & Kw(T)',
    question: 'What is the approximate pH of an aqueous 1.0 × 10⁻⁸ M HCl solution at 25 °C?',
    options: ['8.00', '7.00', '6.98', '6.00'],
    correctIndex: 2,
    explanation: 'You cannot ignore autoionization of water ([H⁺]_w ≈ 10⁻⁷ M) when adding 10⁻⁸ M HCl. Solving exact charge balance [H⁺]² − 10⁻⁸[H⁺] − 10⁻¹⁴ = 0 yields [H⁺] = 1.051 × 10⁻⁷ M → pH = 6.98 (< 7, weakly acidic).',
  },
  {
    id: 'mc4',
    topicTag: 'M5 • Buffers & Mixing Neutralization',
    question: '100 mL of 0.20 M CH₃COOH (pKa = 4.74) is mixed with 100 mL of 0.10 M NaOH. What is the pH of the resulting mixture?',
    options: ['pH = 7.00', 'pH = 4.74', 'pH = 5.74', 'pH = 3.74'],
    correctIndex: 1,
    explanation: 'Initial mmol CH₃COOH = 20 mmol; added OH⁻ = 10 mmol. Neutralization leaves 10 mmol CH₃COOH and produces 10 mmol CH₃COO⁻ — an equimolar acidic buffer at the half-equivalence point, where pH = pKa + log(10/10) = 4.74!',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • Stoichiometry Ksp vs Molar Solubility',
    question: 'In pure water at 298 K, compare molar solubility of AgCl (Ksp = 1.8 × 10⁻¹⁰) with Ag₂CrO₄ (Ksp = 1.1 × 10⁻¹²):',
    options: [
      'AgCl has higher molar solubility because 1.8×10⁻¹⁰ > 1.1×10⁻¹²',
      'Ag₂CrO₄ has higher molar solubility (~6.5×10⁻⁵ M) than AgCl (~1.34×10⁻⁵ M)',
      'Both have identical molar solubility in 0.1 M NaCl',
      'Ag₂CrO₄ is completely insoluble unless acid is added',
    ],
    correctIndex: 1,
    explanation: 'Because stoichiometries differ, s(AgCl) = √Ksp ≈ 1.34 × 10⁻⁵ M whereas s(Ag₂CrO₄) = (Ksp / 4)^(1/3) ≈ 6.5 × 10⁻⁵ M — nearly 5× MORE soluble in pure water despite having a 100× smaller Ksp!',
  },
];
