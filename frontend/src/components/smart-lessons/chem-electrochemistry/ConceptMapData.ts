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
  iconName: 'layers' | 'battery' | 'zap' | 'activity' | 'branch' | 'shield';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH11_MODULES (0..11)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'GalvanicDaniellNernstVisualizer'
    | 'ConductanceAndKohlrauschVisualizer'
    | 'ElectrolysisAndFaradayVisualizer'
    | 'BatteriesFuelCellsCorrosionVisualizer';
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
    title: 'Stream A: Galvanic Cells, Nernst Equation & Electrolytic Conductance',
    shortDesc: 'Daniell cell opposition, SHE/E°, Nernst pH/concentration cells, Δ_r G° = −nFE°, κ vs Λ_m dilution curves',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Kohlrausch’s Law, Electrolysis, Batteries, Fuel Cells & Corrosion',
    shortDesc: 'Λ_m° independent ion migration, selective overpotential products, Faraday’s laws, batteries & rusting',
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
    title: 'Electrochemical & Galvanic Cells, SHE & E° Series',
    shortTitle: 'Cells & Standard E°',
    streamId: 'stream-a',
    streamTitle: 'Cells, Nernst & Conductance',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 0,
    keyFormula: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}, \\qquad E^\\circ(\\mathrm{SHE}) = 0.00\\,\\mathrm{V}',
    description:
      'Distinguishes Galvanic (spontaneous chemical → electrical) vs Electrolytic cells, tracks V_ext opposing regimes across 1.10 V Daniell cells, and applies IUPAC standard reduction potentials.',
    visualizerKey: 'GalvanicDaniellNernstVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Daniell Cell & External V_ext Regimes',
        shortCue: 'V_ext < 1.10 V runs galvanic (Zn → Cu e⁻); V_ext = 1.10 V halts flow; V_ext > 1.10 V reverses into electrolysis!',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'SHE (0.00 V) & Electrochemical Reducing/Oxidizing Series',
        shortCue: 'More negative E°_red means stronger reducing agent (Li −3.05 V); more positive means stronger oxidant (F₂ +2.87 V).',
        isHighYield: true,
      },
      {
        id: 'm1-s3',
        title: 'Intensive Potential Invariance & Non-Additivity',
        shortCue: 'Multiplying a half-reaction does NOT change E°! Combining half-reactions to make a third half-reaction requires n₃E₃° = n₁E₁° + n₂E₂°.',
        keyTrap: 'Adding raw reduction potentials E₁° + E₂° for Fe³⁺/Fe from Fe³⁺/Fe²⁺ (+0.77 V) and Fe²⁺/Fe (−0.44 V) instead of weighting by electrons n!',
      },
    ],
    pitfalls: [
      'Confusing anode polarity across galvanic (−) vs electrolytic (+) cells — oxidation ALWAYS occurs at the anode in both!',
      'Using an agar-agar KCl salt bridge with Ag⁺ or Pb²⁺ half-cells (Cl⁻ precipitates AgCl/PbCl₂; use KNO₃/NH₄NO₃ instead!).',
    ],
    prerequisites: [],
    enables: ['m2'],
    position: { x: 80, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Nernst Equation, Concentration Cells & Δ_r G° / K Coupling',
    shortTitle: 'Nernst, ΔG & Eq K',
    streamId: 'stream-a',
    streamTitle: 'Cells, Nernst & Conductance',
    streamColor: '#38BDF8',
    iconName: 'battery',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 3,
    keyFormula: 'E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log_{10}Q, \\qquad \\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}} = -RT\\ln K',
    description:
      'Computes non-standard cell EMFs across concentration ratios, pH-sensitive H⁺ electrodes, E°_cell = 0 electrolyte concentration cells, and thermodynamic Gibbs energy / equilibrium constants.',
    visualizerKey: 'GalvanicDaniellNernstVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: '298.15 K Nernst Equation & Pure Solids Rule',
        shortCue: 'Omit pure metals (s) and pure liquids from Q; for Cu²⁺ + 2e⁻ → Cu, raising [Cu²⁺] raises E_red.',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Concentration Cells (E°_cell = 0) & pH Electrodes',
        shortCue: 'Identical half-cells yield E°_cell = 0 so E_cell = +(0.0591/n) log(C_cathode / C_anode) > 0 when C_cathode > C_anode.',
        formula: 'E(\\mathrm{H^+/H_2}) = -0.0591\\,\\mathrm{pH}\\;\\text{at } p_{\\mathrm{H_2}} = 1\\,\\mathrm{bar}',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: 'Electrochemical Equilibrium (E_cell = 0 ⇔ Q = K)',
        shortCue: 'When a battery runs dead (E_cell = 0, ΔG = 0), E°_cell = (0.0591/n) log₁₀ K.',
        keyTrap: 'Claiming E°_cell = 0 at chemical equilibrium (instantaneous E_cell drops to 0, while standard E°_cell stays fixed!).',
      },
    ],
    pitfalls: [
      'Dividing ΔG° in Joules by 1000 cleanly to get kJ/mol when using F = 96485 C/mol.',
      'Forgetting squared stoichiometric exponents inside Q (e.g. Ag⁺ ion concentration squared when paired with Zn → Zn²⁺ + 2Ag)!',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm5'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Conductance, Cell Constant (G*), κ & Molar Conductivity (Λ_m)',
    shortTitle: 'Conductance & κ/Λ_m',
    streamId: 'stream-a',
    streamTitle: 'Cells, Nernst & Conductance',
    streamColor: '#38BDF8',
    iconName: 'activity',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: '\\kappa = G \\cdot G^* = \\frac{1}{R}\\frac{l}{A}, \\qquad \\Lambda_m\\;(\\mathrm{S\\,cm^2\\,mol^{-1}}) = \\frac{1000\\,\\kappa\\;(\\mathrm{S\\,cm^{-1}})}{M\\;(\\mathrm{mol\\,L^{-1}})}',
    description:
      'Contrasts metallic electronic conduction (falls as T rises) vs ionic conduction (rises as T rises), applies Wheatstone AC bridges with KCl cell constants, and resolves opposite dilution trends of κ vs Λ_m.',
    visualizerKey: 'ConductanceAndKohlrauschVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Resistance R, Cell Constant G* & Specific Conductivity κ',
        shortCue: 'G* = l/A is fixed by cell geometry (measured with standard KCl); AC current replaces DC inside conductivity cells to stop polarization electrolysis!',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 'Opposite Dilution Behavior of κ vs Λ_m',
        shortCue: 'On dilution, κ DECREASES (fewer ions per cm³ solution) whereas Λ_m = κ·V INCREASES (total solution volume containing 1 mole grows!).',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'Strong (DHO Linear) vs Weak Steep Λ_m Curves',
        shortCue: 'Strong electrolytes follow Λ_m = Λ_m° − A√C gently; weak electrolytes rise hyperbolically near C→0 as α surges, preventing linear y-intercept extrapolation.',
        keyTrap: 'Confusing CGS factor 1000 κ / M (S·cm²/mol) with SI κ / (1000 M) in S·m²/mol (1 S·m²/mol = 10⁴ S·cm²/mol)!',
      },
    ],
    pitfalls: [
      'Using DC voltage in an electrolyte conductance bridge (DC electrolyzes the electrodes and builds concentration polarization).',
      'Predicting weak electrolyte Λ_m° by drawing a straight tangent line on Λ_m vs √C (only Kohlrausch indirect addition works for weak acids!).',
    ],
    prerequisites: [],
    enables: ['m4'],
    position: { x: 760, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Kohlrausch’s Law & Weak-Electrolyte / Ksp Applications',
    shortTitle: 'Kohlrausch’s Law',
    streamId: 'stream-b',
    streamTitle: 'Kohlrausch, Electrolysis & Devices',
    streamColor: '#A855F7',
    iconName: 'branch',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: '\\Lambda_m^\\circ = \\nu_+ \\lambda_+^\\circ + \\nu_- \\lambda_-^\\circ, \\qquad \\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}, \\qquad K_a = \\frac{C\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}',
    description:
      'Evaluates limiting molar conductivities at infinite dilution where interionic attraction vanishes, extracts weak-acid α and Ka indirectly, and determines sparingly soluble salt solubilities.',
    visualizerKey: 'ConductanceAndKohlrauschVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Independent Migration of Ions (ν_+λ_+° + ν_-λ_-°)',
        shortCue: 'Multiply by stoichiometric ion counts (e.g. CaCl₂ uses λ°(Ca²⁺) + 2λ°(Cl⁻)); H⁺ (349.6) & OH⁻ (199.1) lead via Grotthuss proton hopping!',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'Indirect Weak-Electrolyte Λ_m°, α & Ka',
        shortCue: 'Λ°(CH₃COOH) = Λ°(HCl) + Λ°(CH₃COONa) − Λ°(NaCl); compare measured Λ_m to get α = Λ_m/Λ_m° and Ostwald Ka.',
        isHighYield: true,
      },
      {
        id: 'm4-s3',
        title: 'Solubility Ksp of Sparingly Soluble Salts',
        shortCue: 'Subtract pure water background κ_salt = κ_sol − κ_water, then find molar solubility s = 1000 κ_salt / Λ_m°.',
        keyTrap: 'Using equivalent conductivity Λ_eq° instead of molar Λ_m° stoichiometric coefficients (don’t double-count divalent charges)!',
      },
    ],
    pitfalls: [
      'Forgetting to subtract water conductivity κ(H₂O) before solving s = 1000 κ_salt / Λ_m° for AgCl or BaSO₄.',
      'Reversing signs when adding/subtracting strong electrolyte salts to construct a weak electrolyte.',
    ],
    prerequisites: ['m3'],
    enables: [],
    position: { x: 80, y: 420 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Electrolytic Cells, Overpotential & Faraday’s Laws',
    shortTitle: 'Electrolysis & Faraday',
    streamId: 'stream-b',
    streamTitle: 'Kohlrausch, Electrolysis & Devices',
    streamColor: '#A855F7',
    iconName: 'zap',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 8,
    keyFormula: 'w = Z Q = \\frac{M \\cdot I \\cdot t}{n \\cdot F}, \\qquad \\frac{w_1}{w_2} = \\frac{E_1}{E_2}\\;(\\text{series cells})',
    description:
      'Predicts selective ion discharge products across molten vs aqueous electrolytes (explaining brine Cl₂ evolution via O₂ overpotential) alongside Faraday First and Second Law stoichiometry.',
    visualizerKey: 'ElectrolysisAndFaradayVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Discharge Competition & Brine O₂ Overpotential',
        shortCue: 'Aq NaCl yields H₂ (cathode) + Cl₂ (anode, beating O₂ due to high kinetic overpotential of H₂O oxidation) + alkaline NaOH.',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Inert Pt vs Active Electrode Dissolution',
        shortCue: 'In CuSO₄(aq): Pt anode evolves O₂ (acidifying bath), whereas Cu anode dissolves as Cu²⁺ (constant blue concentration!).',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'Faraday’s First & Second Laws (1 F = 96485 C/mol)',
        shortCue: 'Same charge Q passing in series cells through Ag⁺, Cu²⁺, Al³⁺ deposits mole ratios 1 : ½ : ⅓ mol (equal equivalent ratios!).',
        keyTrap: 'Dividing by 2 instead of 4 Faradays per mole of O₂ evolved (2H₂O → O₂ + 4H⁺ + 4e⁻ requires 4 F per mol O₂)!',
      },
    ],
    pitfalls: [
      'Predicting Na metal at cathode from aqueous NaCl (water H₂O easily beats Na⁺ −2.71 V at aqueous cathodes).',
      'Ignoring current efficiency factors (%) or finite ion depletion limits in Faraday deposition problems.',
    ],
    prerequisites: ['m2'],
    enables: ['m6'],
    position: { x: 420, y: 420 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Batteries, Fuel Cells & Electrochemical Corrosion',
    shortTitle: 'Batteries & Corrosion',
    streamId: 'stream-b',
    streamTitle: 'Kohlrausch, Electrolysis & Devices',
    streamColor: '#A855F7',
    iconName: 'shield',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 10,
    keyFormula: '\\eta_{\\text{fuel}} = \\frac{\\Delta G^\\circ}{\\Delta H^\\circ} \\approx 83\\%, \\qquad \\mathrm{2Fe} + \\mathrm{O_2} + \\mathrm{4H^+} \\to \\mathrm{2Fe^{2+}} + \\mathrm{2H_2O}',
    description:
      'Compares Dry Cell & constant-voltage Mercury Button cells, reversible Lead-Acid (38% H₂SO₄) & Ni–Cd secondary batteries, pollution-free H₂–O₂ fuel cells, and iron corrosion chemistry/sacrificial protection.',
    visualizerKey: 'BatteriesFuelCellsCorrosionVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Primary (Dry & Mercury) vs Secondary (Lead-Acid & Ni–Cd)',
        shortCue: 'Mercury button cell stays constant at 1.35 V (overall solids/liquids keep Q=1); Lead-acid consumes H₂SO₄ on discharge forming adhering PbSO₄.',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'H₂–O₂ Alkaline Fuel Cell Efficiency (η = ΔG°/ΔH°)',
        shortCue: 'Porous C electrodes with Pt/Pd catalysts convert H₂ + O₂ directly to electrical power (~70–83% thermo ceiling) + drinkable H₂O byproduct.',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'Iron Rusting Cell & Sacrificial Anode (Zn/Mg vs Sn)',
        shortCue: 'Rust accelerates in acid (O₂ + 4H⁺ + 4e⁻); Zn (−0.76 V) protects scratched steel galvanically, whereas Sn (−0.14 V) makes scratched iron rust FASTER!',
        keyTrap: 'Thinking tin-plated iron remains protected when scratched (Fe −0.44 V is MORE negative than Sn −0.14 V so exposed Fe becomes the sacrificial anode!).',
      },
    ],
    pitfalls: [
      'Confusing Pb and PbO₂ roles on recharge vs discharge (during recharge both electrodes convert PbSO₄ back to Pb and PbO₂ + H₂SO₄).',
      'Predicting dry Leclanché cell produces free NH₃ gas pressure inside (Zn²⁺ complexes ammonia into [Zn(NH₃)₄]²⁺!).',
    ],
    prerequisites: ['m2', 'm5'],
    enables: [],
    position: { x: 760, y: 420 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Nernst Equation & 298 K Logarithmic Form',
    category: 'Cell EMF',
    latex: 'E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{RT}{nF}\\ln Q = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log_{10} Q',
    variables: 'n = electrons in balanced reaction; Q = reaction quotient (pure s, l omitted)',
    conditions: '0.0591 V holds specifically at T = 298.15 K.',
    trap: 'Use true concentration-activity powers inside Q: for Zn + 2Ag⁺ → Zn²⁺ + 2Ag, Q = [Zn²⁺] / [Ag⁺]²!',
  },
  {
    id: 'mf2',
    name: 'Electrochemical Free Energy & Equilibrium Constant',
    category: 'Thermodynamics',
    latex: '\\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}} = -2.303\\,RT\\log_{10}K, \\qquad E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log_{10}K\\;(298\\,\\mathrm{K})',
    variables: 'F = 96485 C/mol; Δ_r G° in J/mol when E° is in Volts',
    conditions: 'At electrochemical cell exhaustion (equilibrium), E_cell = 0 so Q = K.',
    trap: 'Do NOT write ΔG° = 0 at equilibrium; E_cell = 0 and ΔG = 0 while E°_cell remains non-zero!',
  },
  {
    id: 'mf3',
    name: 'Half-Cell E° Combination Rule (Intensive vs Extensive)',
    category: 'Electrode Potentials',
    latex: 'E_3^\\circ = \\frac{n_1 E_1^\\circ + n_2 E_2^\\circ}{n_3}',
    variables: 'Comes from adding extensive free energies: −n₃FE₃° = −n₁FE₁° − n₂FE₂°',
    conditions: 'Required whenever combining two half-reactions into a third half-reaction where e⁻ do not cancel.',
    trap: 'Never add or double E° values directly because potential (J/C) is strictly INTENSIVE!',
  },
  {
    id: 'mf4',
    name: 'Conductance, Cell Constant & Conductivity',
    category: 'Conductance',
    latex: 'G = \\frac{1}{R}, \\qquad G^* = \\frac{l}{A}, \\qquad \\kappa = G \\cdot G^* = \\frac{1}{R}\\frac{l}{A}',
    variables: 'G in Siemens (S = Ω⁻¹); κ in S cm⁻¹ or S m⁻¹ (1 S cm⁻¹ = 100 S m⁻¹)',
    conditions: 'Cell constant G* depends solely on electrode plate geometry.',
    trap: 'Specific conductivity κ drops upon dilution while molar conductivity Λ_m increases!',
  },
  {
    id: 'mf5',
    name: 'Molar Conductivity (CGS & SI Conversions)',
    category: 'Molar Conductivity',
    latex: '\\Lambda_m\\;(\\mathrm{S\\,cm^2\\,mol^{-1}}) = \\frac{1000\\,\\kappa\\;(\\mathrm{S\\,cm^{-1}})}{M\\;(\\mathrm{mol\\,L^{-1}})} = 10^4\\,\\Lambda_m\\;(\\mathrm{S\\,m^2\\,mol^{-1}})',
    variables: 'M = molarity (mol/L); 1 L = 1000 cm³',
    conditions: 'Applies identically to strong and weak electrolytes.',
    trap: 'Verify unit consistency carefully: κ in S/m with M in mol/L uses κ / (1000 M), NOT 1000κ / M!',
  },
  {
    id: 'mf6',
    name: 'Debye–Hückel–Onsager & Kohlrausch Migration Law',
    category: 'Infinite Dilution',
    latex: '\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{C}, \\qquad \\Lambda_m^\\circ = \\nu_+ \\lambda_+^\\circ + \\nu_- \\lambda_-^\\circ',
    variables: 'ν_+, ν_- = stoichiometric ion counts per formula unit (MgCl₂ has ν_+ = 1, ν_- = 2)',
    conditions: 'DHO linear extrapolation fits strong electrolytes; Kohlrausch applies universally.',
    trap: 'Do NOT double-multiply λ° when ion conductivity is already reported per mole of ions (Al₂(SO₄)₃ → 2λ°(Al³⁺) + 3λ°(SO₄²⁻))!',
  },
  {
    id: 'mf7',
    name: 'Kohlrausch Weak Dissociation α, Ka & Ksp',
    category: 'Weak Electrolytes',
    latex: '\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}, \\qquad K_a = \\frac{C\\alpha^2}{1 - \\alpha}, \\qquad s = \\frac{1000\\,\\kappa_{\\text{salt}}}{\\Lambda_m^\\circ}',
    variables: 'κ_salt = κ_solution − κ_water; Ksp follows s², 4s³, etc.',
    conditions: 'Assumes ionic mobilities vary negligibly across very low concentrations.',
    trap: 'Always subtract κ_water from solution conductivity before computing sparingly soluble salt solubility!',
  },
  {
    id: 'mf8',
    name: 'Faraday’s First & Second Laws of Electrolysis',
    category: 'Electrolysis',
    latex: 'Q = I t, \\qquad w = Z Q = \\frac{M \\cdot I \\cdot t}{n \\cdot F}, \\qquad \\frac{w_1}{w_2} = \\frac{E_1}{E_2}',
    variables: 'F ≈ 96485 C mol⁻¹; E = M/n (equivalent mass); series cells share identical charge Q',
    conditions: 'Scale moles deposited by current efficiency (%) when given.',
    trap: 'Use n = 4 per O₂ (2H₂O → O₂ + 4H⁺ + 4e⁻) and n = 2 per H₂/Cl₂ in gas volume electrolysis problems!',
  },
  {
    id: 'mf9',
    name: 'Fuel Cell Efficiency & Galvanic Work',
    category: 'Fuel Cells',
    latex: '\\eta_{\\text{thermo}} = \\frac{\\Delta G^\\circ}{\\Delta H^\\circ} = \\frac{-nFE^\\circ}{\\Delta H^\\circ}',
    variables: 'For H₂ + ½O₂ → H₂O(l): ΔG° = −237.1 kJ/mol, ΔH° = −285.8 kJ/mol ⇒ η ≈ 83%',
    conditions: 'Not restricted by Carnot T_h / T_c heat-engine limit!',
    trap: 'Use ΔH° in kJ/mol matching ΔG° in kJ/mol so η is dimensionless (< 1)!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'M1 (Oxidation/Reduction Couples)',
    targetChapter: 'Ch 09: Redox Reactions',
    relationship: 'Redox balancing splits electrons microscopically, while galvanic cells physically separate those half-reactions across wires & salt bridges.',
    takeaway: 'Identical standard reduction series predicts BOTH aqueous displacement feasibility AND galvanic cell E°_cell.',
  },
  {
    id: 'b2',
    sourceModule: 'M2 (ΔG = −nFE & RT ln K)',
    targetChapter: 'Ch 07–08: Thermodynamics & Equilibrium',
    relationship: 'Electrochemical cell potential acts as a direct high-precision voltmeter measurement of Gibbs reaction free energy and equilibrium constant K.',
    takeaway: 'Just 0.12 V difference (n=2) corresponds to a 10⁴× shift in equilibrium constant K!',
  },
  {
    id: 'b3',
    sourceModule: 'M2 (E_red vs pH)',
    targetChapter: 'Ch 08: Ionic Equilibrium (Buffers/pH)',
    relationship: 'H⁺/H₂ electrodes and corrosion O₂/H⁺ half-cells depend linearly on pH (−0.0591 pH), turning electrochemistry into exact pH sensors.',
    takeaway: 'Even solubility products like Ksp(AgCl) are measured cleanly via Ag/AgCl vs Ag⁺ half-cells at 298 K!',
  },
  {
    id: 'b4',
    sourceModule: 'M4 (Kohlrausch α & Ka)',
    targetChapter: 'Ch 08 & 10: Weak Acids & Ostwald Dilution',
    relationship: 'Electrical conductivity measures degree of dissociation α = Λ_m/Λ_m° independently of freezing-point depression (i − 1)/(ν − 1).',
    takeaway: 'Conductivity and cryoscopy agree quantitatively on weak-acid dissociation constants Ka = Cα²/(1−α)!',
  },
  {
    id: 'b5',
    sourceModule: 'M5 (Faraday Charge Q = It)',
    targetChapter: 'Physics: Current Electricity & Charge',
    relationship: 'Macroscopic current-time charge Q = It maps straight onto Avogadro’s electron mole count via Q/F = n_e.',
    takeaway: 'Passing 96,485 C transfers 1 mole of electrons (6.022 × 10²³ e⁻), precipitating 1 gram-equivalent of product.',
  },
  {
    id: 'b6',
    sourceModule: 'M6 (Overpotential & Rusting)',
    targetChapter: 'Ch 05 & Kinetics (Activation Barriers)',
    relationship: 'Overpotential is an extra kinetic activation barrier required for slow multi-electron gas evolution like 2H₂O → O₂ vs fast Cl⁻ oxidation.',
    takeaway: 'Thermodynamics predicts O₂ (+1.23 V) before Cl₂ (+1.36 V), yet kinetics (overpotential) decides brine makes Cl₂ + NaOH industrially!',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M1 • Combining Half-Cell Reduction Potentials',
    question: 'Given E°(Fe³⁺/Fe²⁺) = +0.77 V and E°(Fe²⁺/Fe) = −0.44 V, what is E°(Fe³⁺/Fe)?',
    options: ['+0.33 V', '−0.04 V', '+1.21 V', '−0.36 V'],
    correctIndex: 1,
    explanation: 'You cannot add E° directly! Sum ΔG° = −nFE°: Fe³⁺ + e⁻ → Fe²⁺ (n₁=1, +0.77) and Fe²⁺ + 2e⁻ → Fe (n₂=2, −0.44). Thus n₃E₃° = 1(0.77) + 2(−0.44) = −0.11 ⇒ E₃° = −0.11 / 3 ≈ −0.037 V (≈ −0.04 V).',
  },
  {
    id: 'mc2',
    topicTag: 'M2 • Nernst pH & Equilibrium Constants',
    question: 'What is the reduction potential of a Hydrogen electrode (p_H2 = 1 bar) dipped in pure water (pH = 7) at 298 K?',
    options: ['0.00 V', '−0.414 V', '+0.414 V', '−0.059 V'],
    correctIndex: 1,
    explanation: '2H⁺ + 2e⁻ → H₂(1 bar): E = E° − (0.0591/2) log(1/[H⁺]²) = −0.0591 × pH = −0.0591 × 7 = −0.4137 V (≈ −0.414 V).',
  },
  {
    id: 'mc3',
    topicTag: 'M3–M4 • Dilution Trend of κ vs Λ_m',
    question: 'When an aqueous solution of acetic acid (CH₃COOH) is diluted tenfold with pure water at 298 K, what happens to κ and Λ_m?',
    options: [
      'Both κ and Λ_m decrease',
      'κ decreases while Λ_m increases sharply',
      'κ increases sharply while Λ_m stays constant',
      'Both κ and Λ_m increase',
    ],
    correctIndex: 1,
    explanation: 'Dilution lowers total ions per unit volume (so specific conductivity κ ALWAYS decreases), whereas increasing degree of dissociation α causes molar conductivity Λ_m = 1000κ/C to surge dramatically for weak electrolytes.',
  },
  {
    id: 'mc4',
    topicTag: 'M5 • Selective Electrolysis & Faraday Laws',
    question: 'Equal Faradays of electricity pass in series through aqueous solutions of AgNO₃, CuSO₄, and AlCl₃ (inert Pt cathodes, assuming quantitative metal deposition). What mole ratio of Ag : Cu : Al is deposited?',
    options: ['1 : 1 : 1', '1 : 2 : 3', '6 : 3 : 2', '3 : 2 : 1'],
    correctIndex: 2,
    explanation: 'Passing 1 F deposits 1 mol Ag⁺ (n=1), 1/2 mol Cu²⁺ (n=2), and 1/3 mol Al³⁺ (n=3). Multiplying 1 : 1/2 : 1/3 by 6 gives integer mole ratio 6 : 3 : 2.',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • Galvanizing vs Tin Coating Scratch Hazard',
    question: 'Which statement explains why zinc-coated iron remains rust-free when scratched, whereas tin-coated iron rusts FASTER once scratched? (E°: Zn = −0.76 V, Fe = −0.44 V, Sn = −0.14 V)',
    options: [
      'Zinc forms an impermeable oxide faster than iron dissolves',
      'Zn oxidizes sacrificially as the anode because E°(Zn) < E°(Fe), whereas scratch-exposed Fe has lower E° than Sn so Fe becomes the corroding anode',
      'Tin reacts directly with iron to form acidic FeSn',
      'Iron spontaneously reduces Zn²⁺ back to zinc metal',
    ],
    correctIndex: 1,
    explanation: 'Among exposed metals in moisture, whichever has the MORE negative E° becomes the anode and oxidizes! Zinc (−0.76 V < −0.44 V) protects iron as a sacrificial anode, whereas tin (−0.14 V > −0.44 V) turns exposed iron into the active anode!',
  },
];
