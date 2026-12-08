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
  iconName: 'layers' | 'droplets' | 'gauge' | 'thermo' | 'flask' | 'scale';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH10_MODULES (0..10)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'ConcentrationAndHenryVisualizer'
    | 'RaoultIdealNonIdealVisualizer'
    | 'ColligativeFourLawsVisualizer'
    | 'AbnormalMolarMassVantHoffVisualizer';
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
    title: 'Stream A: Solution Types, Concentration, Solubility & Raoult’s Law',
    shortDesc: '9 solution types, T-independent m & x₂ vs M, Henry’s p = K_H x, Raoult VLE & +/- azeotropes',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Colligative Properties, Molar Mass & Abnormal van ’t Hoff i',
    shortDesc: 'RLVP, ΔT_b, ΔT_f, osmotic π & macromolecular M₂, plus dissociation/association van ’t Hoff i',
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
    title: 'Types of Solutions & Expressing Concentration',
    shortTitle: 'Types & Concentration',
    streamId: 'stream-a',
    streamTitle: 'Composition, Solubility & Raoult',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 0,
    keyFormula: 'm = \\frac{1000\\,M}{1000\\rho - M M_2}, \\qquad M = \\frac{10\\,\\rho\\,(\\%\\,w/w)}{M_2}, \\qquad \\sum x_i = 1',
    description:
      'Classifies gaseous, liquid, and solid homogeneous solutions (alloys/amalgams/H₂-Pd) and links temperature-dependent volume terms (M, v/v%) to mass-only units (m, x₂, w/w%, ppm).',
    visualizerKey: 'ConcentrationAndHenryVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'All 9 Solution Phase Combinations',
        shortCue: 'Gas-in-solid (H₂ in Pd), liquid-in-solid (Hg-Na amalgam), solid-in-solid (brass alloy), camphor in N₂ gas.',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'Temperature Dependence vs Invariance',
        shortCue: 'Molarity M, w/v%, v/v% change with thermal expansion; molality m, mole fraction xᵢ, w/w%, ppm do NOT!',
        isHighYield: true,
      },
      {
        id: 'm1-s3',
        title: 'Density-Linked M ↔ m ↔ x₂ Conversions',
        shortCue: 'Use x₂ = (m M₁)/(1000 + m M₁) where M₁ is solvent molar mass (18.015 g/mol for water; 1 m aq ≈ x₂ = 0.0177).',
        keyTrap: 'Confusing Molarity (per L solution) with Molality (per kg SOLVENT), especially in density interconversions!',
      },
    ],
    pitfalls: [
      'Dividing by total solution mass instead of pure SOLVENT mass (w₁) when converting Molarity C to Molality m.',
      'Assuming 1 M aqueous solution is always equal to 1 m (equal only if 1000ρ − M·M₂ = 1000 g solvent!).',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
    position: { x: 80, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Solubility of Solids & Gases — Henry’s Law',
    shortTitle: 'Solubility & Henry',
    streamId: 'stream-a',
    streamTitle: 'Composition, Solubility & Raoult',
    streamColor: '#38BDF8',
    iconName: 'droplets',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 2,
    keyFormula: 'p_{\\text{gas}} = K_H \\cdot x_{\\text{gas}}, \\qquad K_H \\uparrow\\text{ with } T \\implies x_{\\text{gas}} \\downarrow',
    description:
      'Explains polar-nonpolar "like dissolves like", endothermic vs exothermic solid dissolution Le Chatelier trends (Ce₂(SO₄)₃ retrograde solubility), and Henry’s gas-in-liquid law.',
    visualizerKey: 'ConcentrationAndHenryVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Solid-in-Liquid Temperature Shifts',
        shortCue: 'Endothermic dissolution (Δ_sol H > 0: KNO₃, NaCl) rises with T; exothermic dissolution (Δ_sol H < 0: Li₂CO₃, Na₂SO₄) drops with T.',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Henry’s Law (p = K_H x) & Aquatic Oxygen',
        shortCue: 'Higher K_H means LOWER gas solubility at fixed pressure; heating water raises K_H, explaining why aquatic species prefer cold water.',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: 'Scuba Bends, High Altitude & Soft Drinks',
        shortCue: 'He-diluted diving tanks prevent toxic N₂ bends; low p_O2 aloft causes blood hypoxia (anoxia); CO₂ sealed under pressure.',
        keyTrap: 'Thinking larger Henry’s constant K_H implies HIGHER solubility (x = p/K_H → INVERSE proportionality!).',
      },
    ],
    pitfalls: [
      'Applying Henry’s law without dissociation correction to strongly reacting gases like NH₃ + H₂O or HCl + H₂O.',
      'Assuming ALL solids become more soluble upon heating (Glauber’s salt Na₂SO₄·10H₂O reverses slope at 32.4 °C!).',
    ],
    prerequisites: ['m1'],
    enables: ['m3'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Vapour Pressure, Raoult’s Law, Deviations & Azeotropes',
    shortTitle: 'Raoult & Azeotropes',
    streamId: 'stream-a',
    streamTitle: 'Composition, Solubility & Raoult',
    streamColor: '#38BDF8',
    iconName: 'gauge',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 3,
    keyFormula: 'P_{\\text{total}} = x_1 p_1^\\circ + x_2 p_2^\\circ, \\qquad y_1 = \\frac{x_1 p_1^\\circ}{P_{\\text{total}}}, \\qquad \\frac{1}{P} = \\frac{y_1}{p_1^\\circ} + \\frac{y_2}{p_2^\\circ}',
    description:
      'Relates volatile liquid mixtures via Raoult’s partial pressures and Dalton vapour composition yᵢ, then characterizes ΔH_mix/ΔV_mix positive and negative deviations forming minimum- and maximum-boiling azeotropes.',
    visualizerKey: 'RaoultIdealNonIdealVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Raoult’s Law & Vapour Enrichment (y₁)',
        shortCue: 'For ideal mixtures (n-hexane+heptane, benzene+toluene), ΔH_mix = ΔV_mix = 0 while ΔS_mix > 0, ΔG_mix < 0; vapour enriches in higher-p° component.',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 'Positive Deviation (Min-Boiling Azeotrope)',
        shortCue: 'Weaker A–B forces (ethanol+H₂O, acetone+CS₂) give P > P_ideal, ΔH_mix > 0, ΔV_mix > 0 → minimum-boiling azeotrope (95.6% ethanol!).',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'Negative Deviation (Max-Boiling Azeotrope)',
        shortCue: 'Stronger A–B H-bonds (acetone+CHCl₃, HNO₃+H₂O) give P < P_ideal, ΔH_mix < 0, ΔV_mix < 0 → maximum-boiling azeotrope (68% HNO₃).',
        keyTrap: 'Flipping positive/negative deviation boiling points: HIGHER vapour pressure (positive dev) boils at LOWER T → minimum-boiling azeotrope!',
      },
    ],
    pitfalls: [
      'Using liquid mole fraction x₁ inside Dalton’s dew-point formula 1/P = y₁/p₁° + y₂/p₂° (which uses VAPOUR mole fraction yᵢ!).',
      'Assuming ΔS_mix = 0 for an ideal solution (ΔH_mix and ΔV_mix are zero, NEVER ΔS_mix!).',
    ],
    prerequisites: ['m1', 'm2'],
    enables: ['m4', 'm5'],
    position: { x: 760, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'RLVP, Boiling Elevation (ΔT_b) & Freezing Depression (ΔT_f)',
    shortTitle: 'RLVP, ΔT_b & ΔT_f',
    streamId: 'stream-b',
    streamTitle: 'Colligative Properties & Abnormal M',
    streamColor: '#A855F7',
    iconName: 'thermo',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: '\\frac{p_1^\\circ - p}{p_1^\\circ} = x_2 = \\frac{i n_2}{n_1 + i n_2}, \\qquad \\Delta T_b = i K_b m, \\qquad \\Delta T_f = i K_f m',
    description:
      'Derives nonvolatile solute suppression of solvent chemical potential/vapour pressure across exact RLVP (Ostwald–Walker), ebullioscopic K_b, and cryoscopic K_f (de-icing & glycol antifreeze).',
    visualizerKey: 'ColligativeFourLawsVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Relative Lowering of Vapour Pressure (Exact vs Dilute)',
        shortCue: '(p₁° − p)/p₁° = x₂ (exact mole fraction), while (p₁° − p)/p = n₂/n₁ has solution pressure p in denominator!',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'Thermodynamic K_b & K_f Constants',
        shortCue: 'K_b = R M₁ (T_b°)² / (1000 Δ_vap H); for water K_b = 0.512, K_f = 1.86 K·kg/mol (solvent-only constants!).',
        formula: 'K_f = \\frac{R M_1 (T_f^\\circ)^2}{1000\\,\\Delta_{\\text{fus}} H}',
        isHighYield: true,
      },
      {
        id: 'm4-s3',
        title: 'Pure-Solvent Freezing vs Eutectic Ice',
        shortCue: 'When an aqueous solution begins freezing at T_f° − ΔT_f, ONLY pure ice crystals separate (raising remaining solution molality!).',
        keyTrap: 'Plugging K_b/K_f as solute properties instead of pure-SOLVENT constants, or omitting molar mass M₂ when switching mass vs molality!',
      },
    ],
    pitfalls: [
      'Writing Δp/p₁° = n₂/n₁ for non-dilute concentrations (>5% errors vs exact x₂ = n₂/(n₁+n₂)).',
      'Adding ΔT_f instead of subtracting from T_f° (freezing point DEPRESSES, boiling point ELEVATES!).',
    ],
    prerequisites: ['m3'],
    enables: ['m5', 'm6'],
    position: { x: 80, y: 420 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Osmotic Pressure (π), Reverse Osmosis & Molar Mass',
    shortTitle: 'Osmosis & Molar Mass',
    streamId: 'stream-b',
    streamTitle: 'Colligative Properties & Abnormal M',
    streamColor: '#A855F7',
    iconName: 'flask',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 8,
    keyFormula: '\\pi = i C R T = \\frac{i w_2 R T}{M_2 V}, \\qquad M_2 = \\frac{1000\\,K_f\\,w_2}{\\Delta T_f\\,w_1}',
    description:
      'Explains solvent diffusion across semipermeable membranes, reverse osmosis desalination (P > π), biological isotonicity (0.9% w/v NaCl), and why π yields clean macromolecular molar masses.',
    visualizerKey: 'ColligativeFourLawsVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Osmosis, Hypertonic/Hypotonic & Reverse Osmosis',
        shortCue: 'Solvent moves from dilute (low π) to concentrated (high π) until hydrostatic π balances; external P > π drives desalination Reverse Osmosis.',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Why Osmotic Pressure Excels for Polymers/Proteins',
        shortCue: 'Uses room-temperature T (avoids denaturing proteins at T_b°), uses Molarity C, and yields easily measurable mm–cm pressure differences even at 10⁻⁵ M!',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'Biological 0.9% (w/v) Saline Reference',
        shortCue: 'Red blood cells shrink (plasmolysis/crenation) in >0.9% NaCl hypertonic fluid and swell/burst in hypotonic water.',
        keyTrap: 'Mixing up gas constant R = 0.0821 L·atm/(mol·K) vs 0.08314 L·bar/(mol·K) when matching atm vs bar units in π = CRT!',
      },
    ],
    pitfalls: [
      'Ignoring total ion concentration i·C when checking whether two solutions are isotonic (0.1 M urea ≠ isotonic with 0.1 M NaCl!).',
      'Forgetting volume V must be in LITRES inside π = nRT/V.',
    ],
    prerequisites: ['m4'],
    enables: ['m6'],
    position: { x: 420, y: 420 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Abnormal Molar Masses & van ’t Hoff Factor (i)',
    shortTitle: 'Abnormal M & Factor i',
    streamId: 'stream-b',
    streamTitle: 'Colligative Properties & Abnormal M',
    streamColor: '#A855F7',
    iconName: 'scale',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 10,
    keyFormula: 'i = \\frac{\\Delta_{\\text{obs}}}{\\Delta_{\\text{calc}}} = \\frac{M_{\\text{normal}}}{M_{\\text{abnormal}}}, \\qquad \\alpha_{\\text{dis}} = \\frac{i - 1}{\\nu - 1}, \\qquad \\alpha_{\\text{assoc}} = \\frac{n(1 - i)}{n - 1}',
    description:
      'Accounts for anomalous molar masses via particle multiplicity i: electrolyte dissociation raises i > 1 (M_obs < M_true) while H-bonded benzene dimerization drops i < 1 (M_obs > M_true), plus Ka = Cα²/(1−α) coupling.',
    visualizerKey: 'AbnormalMolarMassVantHoffVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Electrolyte Dissociation (i > 1, α = (i−1)/(ν−1))',
        shortCue: 'NaCl (ν=2), CaCl₂/Na₂SO₄ (ν=3), K₄[Fe(CN)₆] (ν=5), Al₂(SO₄)₃ (ν=5); interionic attraction makes real i slightly < ν at finite concentration.',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'Dimerization / Association in Nonpolar Solvents (i < 1)',
        shortCue: 'CH₃COOH and C₆H₅COOH form H-bonded cyclic dimers (n=2) in benzene → i ≈ 0.5–0.6 so observed molar mass roughly DOUBLES (~120 / ~244)!',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'Colligative Ranking & Boiling/Freezing Ordering',
        shortCue: 'Highest boiling point & π = largest i·m; CAUTION: Highest FREEZING point & vapour pressure = SMALLEST i·m!',
        keyTrap: 'Confusing "highest ΔT_f (depression)" with "highest Freezing Point T_f": higher i·m LOWERS T_f the most!',
      },
    ],
    pitfalls: [
      'Inverting M_normal / M_abnormal inside the van ’t Hoff ratio i (memorize: i × M_abnormal = M_normal!).',
      'Counting [Fe(CN)₆]⁴⁻ ions as dissociating inside K₄[Fe(CN)₆] (the complex anion stays intact → ν = 4 K⁺ + 1 [Fe(CN)₆]⁴⁻ = 5, NOT 11!).',
    ],
    prerequisites: ['m4', 'm5'],
    enables: [],
    position: { x: 760, y: 420 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Mass % to Molarity, Molality & Mole Fraction',
    category: 'Concentration',
    latex: 'M = \\frac{10\\,\\rho\\,p}{M_2}, \\qquad m = \\frac{1000\\,p}{M_2(100 - p)}, \\qquad x_2 = \\frac{m M_1}{1000 + m M_1}',
    variables: 'p = % (w/w); ρ = density (g/mL); M₁, M₂ = solvent and solute molar mass (g/mol)',
    conditions: '100 g solution contains p g solute and (100−p) g solvent.',
    trap: 'Never mix up solute M₂ with solvent M₁ in x₂ = (m M₁)/(1000 + m M₁)!',
  },
  {
    id: 'mf2',
    name: 'Molarity ↔ Molality Density Bridge',
    category: 'Concentration',
    latex: 'm = \\frac{1000\\,M}{1000\\,\\rho - M M_2}',
    variables: 'M = molarity (mol/L); ρ = solution density (g/mL); M₂ = solute molar mass (g/mol)',
    conditions: 'Valid when 1000ρ > M·M₂ (always positive solvent mass in 1 L).',
    trap: 'Since ρ = (g/mL), 1000ρ gives grams of 1 L solution — subtract M·M₂ to isolate solvent mass!',
  },
  {
    id: 'mf3',
    name: 'Henry’s Law for Gas Solubility',
    category: 'Solubility',
    latex: 'p_{\\text{gas}} = K_H \\cdot x_{\\text{gas}}',
    variables: 'K_H = Henry’s constant (bar or atm); higher T ⇒ higher K_H ⇒ lower gas solubility',
    conditions: 'Dilute non-reacting gases at moderate pressure.',
    trap: 'Same unit as pressure applies to K_H because mole fraction x is dimensionless!',
  },
  {
    id: 'mf4',
    name: 'Raoult’s Law (Binary Volatile Liquids & Vapour Composition)',
    category: 'Liquid Vapour Pressure',
    latex: 'P = p_1^\\circ + (p_2^\\circ - p_1^\\circ)x_2, \\qquad y_1 = \\frac{x_1 p_1^\\circ}{P}, \\qquad \\frac{1}{P} = \\frac{y_1}{p_1^\\circ} + \\frac{y_2}{p_2^\\circ}',
    variables: 'xᵢ = liquid mole fraction; yᵢ = equilibrium vapour mole fraction',
    conditions: 'Ideal volatile mixtures (ΔH_mix = 0, ΔV_mix = 0).',
    trap: '1/P formula uses VAPOUR fractions yᵢ (dew curve), whereas P = Σ xᵢpᵢ° uses LIQUID fractions xᵢ (bubble curve)!',
  },
  {
    id: 'mf5',
    name: 'Relative Lowering of Vapour Pressure (Nonvolatile Solute)',
    category: 'Colligative 1',
    latex: '\\frac{p_1^\\circ - p}{p_1^\\circ} = x_2 = \\frac{i n_2}{n_1 + i n_2}, \\qquad \\frac{p_1^\\circ - p}{p} = \\frac{i n_2}{n_1}',
    variables: 'p₁° = pure solvent VP; p = solution VP',
    conditions: 'Second form is exact algebraically from Raoult’s law with p in denominator!',
    trap: 'When deriving molar mass of concentrated solute, put p (not p₁°) in the denominator of (p₁°−p)/p!',
  },
  {
    id: 'mf6',
    name: 'Boiling Point Elevation & Freezing Point Depression',
    category: 'Colligative 2 & 3',
    latex: '\\Delta T_b = i K_b m, \\qquad \\Delta T_f = i K_f m, \\qquad K_{b/f} = \\frac{R M_1 (T^\\circ)^2}{1000\\,\\Delta_{\\text{trans}} H}',
    variables: 'm = molality (mol solute / kg solvent); Water: Kb = 0.512, Kf = 1.86 K·kg/mol',
    conditions: 'T_b(sol) = T_b° + ΔT_b; T_f(sol) = T_f° − ΔT_f.',
    trap: 'Always check whether the question asks for ΔT_f (size of depression) or actual solution freezing point T_f° − ΔT_f!',
  },
  {
    id: 'mf7',
    name: 'Osmotic Pressure (van ’t Hoff Equation)',
    category: 'Colligative 4',
    latex: '\\pi = i C R T = \\frac{i w_2 R T}{M_2 V}',
    variables: 'C = Molarity (mol/L); V in Litres; R = 0.0821 L·atm/(mol·K)',
    conditions: 'Isotonic solutions at equal T satisfy i₁C₁ = i₂C₂.',
    trap: 'Mixing two isotonic or non-isotonic solutions: calculate Σ(iₙCₙVₙ) / (V₁+V₂)!',
  },
  {
    id: 'mf8',
    name: 'Abnormal Molar Mass & Dissociation Factor α',
    category: 'van ’t Hoff Dissociation',
    latex: 'i = \\frac{M_{\\text{normal}}}{M_{\\text{obs}}} = 1 + \\alpha(\\nu - 1) \\;\\implies\\; \\alpha = \\frac{i - 1}{\\nu - 1}',
    variables: 'ν = ions produced per formula unit (NaCl: 2, BaCl₂: 3, K₄[Fe(CN)₆]: 5)',
    conditions: 'Use i > 1 for electrolytes; couple with Ostwald Ka = Cα²/(1−α) for weak acids.',
    trap: 'Al₂(SO₄)₃ → 2 Al³⁺ + 3 SO₄²⁻ has ν = 5; coordination entity [Fe(CN)₆]⁴⁻ stays intact so K₄[Fe(CN)₆] also has ν = 5!',
  },
  {
    id: 'mf9',
    name: 'Association / Dimerization Factor α',
    category: 'van ’t Hoff Association',
    latex: 'i = 1 - \\alpha\\!\\left(1 - \\frac{1}{n}\\right) \\;\\implies\\; \\alpha = \\frac{n(1 - i)}{n - 1}',
    variables: 'n = number of solute monomers clustering (n=2 for acetic/benzoic acid dimers in benzene)',
    conditions: 'Yields i < 1 and observed molar mass larger than formula mass (M_obs = M_normal / i).',
    trap: 'Do NOT write α = 2(1−i) for trimerization (only for n=2 dimerization does n/(n−1) equal 2; for trimer n=3 use 3/2)!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'M2 (Henry’s Law p = K_H x)',
    targetChapter: 'Ch 08: Equilibrium (Physical Eq)',
    relationship: 'Dissolved gas saturation represents closed dynamic gas–liquid equilibrium analogous to liquid vapour pressure.',
    takeaway: 'Raising T lowers gas solubility (K_H rises) while raising pure solvent vapour pressure exponentially.',
  },
  {
    id: 'b2',
    sourceModule: 'M3 (Ideal Mixing & Non-Ideal ΔH)',
    targetChapter: 'Ch 07: Chemical Thermodynamics',
    relationship: 'Ideal mixing keeps ΔH_mix = 0 while positive ΔS_mix = −nR Σ xᵢ ln xᵢ makes ΔG_mix < 0 spontaneously.',
    takeaway: 'Positive deviations mirror endothermic ΔH_mix > 0; negative deviations reflect strong exothermic H-bonding ΔH_mix < 0.',
  },
  {
    id: 'b3',
    sourceModule: 'M3 (Negative Deviation H-Bonds)',
    targetChapter: 'Ch 04: Chemical Bonding (Hydrogen Bonding)',
    relationship: 'Intermolecular C–Cl₃δ+···O=CMe₂ H-bonding stabilizes liquid molecules, reducing escaping vapour pressure below Raoult’s line.',
    takeaway: 'Chloroform + Acetone forms a classic negative-deviation maximum-boiling azeotrope via newly created C–H···O H-bonds.',
  },
  {
    id: 'b4',
    sourceModule: 'M6 (Weak Acid/Complex i Factors)',
    targetChapter: 'Ch 06 & 08: Coordination & Ionic Eq',
    relationship: 'Cryoscopic/osmotic freezing depression distinguishes complex coordination spheres like [Co(NH₃)₅Cl]Cl₂ (i=3) cleanly, and gives weak-acid α.',
    takeaway: 'Measuring freezing point depression directly confirms Werner coordination formulas AND weak-acid Ka = Cα²/(1−α)!',
  },
  {
    id: 'b5',
    sourceModule: 'M5 (Osmotic Work πV)',
    targetChapter: 'Ch 07: Ideal Gas & Chemical Potential',
    relationship: 'van ’t Hoff πV = nRT mirrors ideal-gas thermodynamics because solute entropy gradient drives solvent across semipermeable walls.',
    takeaway: 'Reverse osmosis desalination must supply mechanical PV work exceeding π ≈ 30 atm for seawater.',
  },
  {
    id: 'b6',
    sourceModule: 'M1 (Dilution & Density Mixing)',
    targetChapter: 'Ch 01: Mole Concept & Titration',
    relationship: 'C₁V₁ = C₂V₂ and mass-percent density formulas transfer identically across acid–base titrations, redox normality, and colligative labs.',
    takeaway: 'Mass balance (moles solute conserved on dilution) holds identically even though solution volume may vary slightly in non-ideal mixing.',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M1 • Molarity vs Molality vs Temperature',
    question: 'Which concentration unit(s) remain strictly INVARIANT when the temperature of an aqueous solution increases from 20 °C to 60 °C?',
    options: [
      'Molarity and %(w/v)',
      'Molality, mole fraction, and %(w/w)',
      'Only Molarity',
      'Normality and Molarity',
    ],
    correctIndex: 1,
    explanation: 'Mass and moles do not change with thermal expansion. Therefore molality (mol/kg solvent), mole fraction, and mass % (w/w) remain temperature-independent, whereas volume-based M, N, %(v/v), and %(w/v) drop as liquid expands.',
  },
  {
    id: 'mc2',
    topicTag: 'M3 • Non-Ideal Azeotrope Identification',
    question: 'A liquid mixture of chloroform (CHCl₃) and acetone shows NEGATIVE deviation from Raoult’s law. Which pair of statements is true?',
    options: [
      'ΔH_mix > 0 and it can form a minimum-boiling azeotrope',
      'New CHCl₃···O=CMe₂ hydrogen bonds cause ΔH_mix < 0 and a maximum-boiling azeotrope',
      'Vapour pressure exceeds Raoult’s ideal line at every composition',
      'The mixture obeys ΔV_mix > 0 upon mixing',
    ],
    correctIndex: 1,
    explanation: 'New C–H···O hydrogen bonding between chloroform and acetone creates stronger A–B attractions (ΔH_mix < 0, ΔV_mix < 0). Escaping tendency drops (lower P_total), producing a maximum-boiling azeotrope.',
  },
  {
    id: 'mc3',
    topicTag: 'M4 • Freezing Point Ranking (Trap Check!)',
    question: 'Arrange 0.10 m aqueous solutions of (I) Urea, (II) NaCl, and (III) Al₂(SO₄)₃ in INCREASING order of actual FREEZING POINT T_f (lowest freezing point first):',
    options: [
      'Urea < NaCl < Al₂(SO₄)₃',
      'Al₂(SO₄)₃ < NaCl < Urea',
      'NaCl < Al₂(SO₄)₃ < Urea',
      'All freeze at identical 273.15 K',
    ],
    correctIndex: 1,
    explanation: 'Complete van ’t Hoff factors give i: Urea = 1, NaCl = 2, Al₂(SO₄)₃ = 5. Largest particle concentration (Al₂(SO₄)₃) creates the largest depression ΔT_f, giving the LOWEST freezing point T_f = 273.15 − ΔT_f: Al₂(SO₄)₃ < NaCl < Urea.',
  },
  {
    id: 'mc4',
    topicTag: 'M5 • Polymer Molar Mass Selection',
    question: 'Why is osmotic pressure (π) strongly preferred over boiling point elevation or freezing point depression for determining molar masses of proteins and polymers?',
    options: [
      'Osmotic pressure is independent of temperature T',
      'Polymers dissociate completely in boiling water',
      'Even millimolar polymer solutions yield easily measurable osmotic pressure in mmHg/kPa at 298 K without heat denaturation',
      'Osmotic pressure depends on Molarity rather than particle count',
    ],
    correctIndex: 2,
    explanation: 'Because high-M polymers have tiny molalities, ΔT_b and ΔT_f are 10⁻⁴–10⁻³ K (hard to measure accurately, plus heating denatures proteins). By contrast, π = CRT yields large, easily measurable hydrostatic columns at 298 K!',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • Dimerization in Benzene (van ’t Hoff i)',
    question: 'Ethanoic acid (M = 60 g/mol) shows an experimentally observed colligative molar mass of 115 g/mol in benzene (where it partially dimerizes). What is i and its approximate degree of dimerization α?',
    options: [
      'i ≈ 1.92; α ≈ 92% dissociated',
      'i ≈ 0.52; α ≈ 96% associated into dimers',
      'i ≈ 0.52; α ≈ 48% associated into dimers',
      'i ≈ 1.00; no dimerization occurs',
    ],
    correctIndex: 1,
    explanation: 'i = M_normal / M_obs = 60 / 115 ≈ 0.522. For dimerization (n = 2): α = 2(1 − i) = 2(1 − 0.522) ≈ 0.956 (~96% of acetic acid molecules exist as cyclic H-bonded dimers!).',
  },
];
