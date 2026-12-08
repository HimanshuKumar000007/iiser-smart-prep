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
  iconName: 'atom' | 'plus' | 'flask' | 'sparkles' | 'scale' | 'hammer';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH17_MODULES (0..9)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'CarbonylPrepAndAdductVisualizer'
    | 'CarbonylDiagnosticsAndAldolVisualizer'
    | 'CarboxylicPrepAndAcidityVisualizer'
    | 'CarboxylicReactionsAndHVZVisualizer';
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
    title: 'Stream A: Aldehydes & Ketones — Carbonyl Preparations, Additions & α-H Reactions',
    shortDesc: 'Rosenmund/Stephen/Etard/Gattermann–Koch syntheses, RCHO > R₂CO nucleophilic addition, Tollens/Fehling/Iodoform, and Aldol vs Cannizzaro',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Carboxylic Acids — Dimers, Preparations, pKa Shifts & Reactions',
    shortDesc: 'Planar non-ketonic –COOH resonance, vapour-phase H-bonded dimers, KMnO₄ side-chain cleavage, RCOO⁻ equivalent resonance, and HVZ α-halogenation',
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
    title: 'Carbonyl Structure, Uses & Named Syntheses (Rosenmund, Stephen, Etard)',
    shortTitle: 'Carbonyl Prep & Structure',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Aldehydes & Ketones',
    streamColor: '#38BDF8',
    iconName: 'atom',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-sky-300',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 0,
    keyFormula: 'R\\text{COCl} \\xrightarrow{\\text{H}_2,\\ \\text{Pd–BaSO}_4} R\\text{CHO};\\qquad \\text{PhCH}_3 \\xrightarrow{\\text{CrO}_2\\text{Cl}_2,\\ \\text{H}_3\\text{O}^+} \\text{PhCHO}',
    description:
      'Explains sp² (~120°) C=O dipolar polarity, industrial applications (40% formalin, acetone, benzaldehyde), and selective routes converting acyl chlorides (Rosenmund/R₂Cd), nitriles (Stephen/DIBAL-H), and arenes (Etard/Gattermann–Koch) into aldehydes/ketones.',
    visualizerKey: 'CarbonylPrepAndAdductVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Carbonyl sp² Planarity & Polarity (2.3–2.8 D)',
        shortCue: 'C=O has one σ and one π bond with oxygen pulling π e⁻ strongly, generating a much higher dipole than ethers and higher bp than alkanes/ethers (yet below H-bonded alcohols).',
        readTabSection: 'Module 01',
      },
      {
        id: 'm1-s2',
        title: 'Rosenmund & R₂Cd Acyl Chloride Routes',
        shortCue: 'Pd supported on BaSO₄ (poisoned with S/quinoline) stops RCOCl reduction at RCHO (NEVER HCHO!). Dialkylcadmium (R′₂Cd) stops cleanly at Ketone R–CO–R′ without further 3° alcohol attack.',
        formula: '2R\\text{COCl} + R^{\\prime}_2\\text{Cd} \\rightarrow 2R\\text{COR}^{\\prime} + \\text{CdCl}_2',
        keyTrap: 'Formaldehyde (HCHO) CANNOT be prepared by Rosenmund reduction because formyl chloride (HCOCl) is unstable at room temperature!',
        isHighYield: true,
        readTabSection: 'Module 02',
      },
      {
        id: 'm1-s3',
        title: 'Stephen, DIBAL-H, Etard & Gattermann–Koch',
        shortCue: 'SnCl₂/HCl (Stephen) or low-temp DIBAL-H reduces nitriles/esters to RCHO; Etard (CrO₂Cl₂/CS₂) stops toluene cleanly at Benzaldehyde; Gattermann–Koch adds CO + HCl over AlCl₃/CuCl to benzene.',
        isHighYield: true,
        readTabSection: 'Module 02',
      },
    ],
    pitfalls: [
      'DIBAL-H at low temperature stops BOTH alkyl nitriles (RCN) AND esters (RCOOR′) cleanly at the aldehyde without reducing the product further to a primary alcohol.',
      'In Etard reaction, CrO₂Cl₂ inserts into benzylic C–H forming a brown chromium complex that protects benzaldehyde from over-oxidation to benzoic acid until hydrolysis.',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Nucleophilic Addition Reactivity, Bisulfite, Acetals & pH-Tuned Imine Condensation',
    shortTitle: 'Nucleophilic Addition',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Aldehydes & Ketones',
    streamColor: '#38BDF8',
    iconName: 'plus',
    accentHex: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'rgba(14, 165, 233, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: '\\text{Reactivity: } \\text{HCHO} > R\\text{CHO} > \\text{PhCHO} > R_2\\text{CO};\\qquad \\text{Optimal Imine Cond.: } \\text{pH} \\approx 3.5',
    description:
      'Quantifies why aldehydes beat ketones both sterically and electronically, covers reversible HCN/NaHSO₃/acetal additions, and explains why H₂N–Z condensation (oximes, 2,4-DNP, semicarbazone) peaks around pH 3.5.',
    visualizerKey: 'CarbonylPrepAndAdductVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Why Aldehydes > Ketones (Sterics + +I)',
        shortCue: 'Ketones carry two bulky alkyl groups crowding the 120° → 109.5° tetrahedral trajectory AND feeding +I electron density onto carbonyl C (less electrophilic). Benzaldehyde is slowed by ring +R resonance!',
        isHighYield: true,
        readTabSection: 'Module 03',
      },
      {
        id: 'm2-s2',
        title: 'NaHSO₃ Purification & Cyclic Ketal Protection',
        shortCue: 'NaHSO₃ forms white crystalline bisulfite adducts cleanly with aldehydes & methyl ketones (acid/alkali regenerates pure C=O); ethylene glycol + dry HCl forms cyclic ketals protecting ketones from Grignards/NaOH.',
        keyTrap: 'Acetals and ketals are stable toward STRONG BASE and nucleophiles (e.g. LiAlH₄/RMgX) and cleave ONLY under aqueous acid!',
        readTabSection: 'Module 04',
      },
      {
        id: 'm2-s3',
        title: 'NH₂–Z Condensations (2,4-DNP & Semicarbazone Trap)',
        shortCue: 'Mild acid (pH ~3.5) activates C=O without protonating all NH₂–Z. In semicarbazide (NH₂–NH–CO–NH₂), the amide –CONH₂ nitrogen is resonance-delocalised so ONLY the terminal hydrazinic –NH₂ attacks!',
        keyTrap: '2,4-DNP (Brady’s reagent) gives yellow/orange/red crystalline precipitate for BOTH aldehydes and ketones — never confuses C=O with alcohols!',
        isHighYield: true,
        readTabSection: 'Module 04',
      },
    ],
    pitfalls: [
      'Why does H₂N–Z fail at pH 1? Strongly acidic medium converts NH₂–Z into non-nucleophilic +NH₃–Z! Why does it fail at pH 9? Without H⁺, C=O is not protonated and OH⁻ leaves slowly.',
      'Dry HCl gas is used to form acetals/ketals from ROH so HCl protonates carbonyl oxygen while shifting equilibrium away from water.',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm4'],
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Clemmensen vs Wolff–Kishner, Tollens’/Fehling’s/Iodoform & Aldol vs Cannizzaro',
    shortTitle: 'Diagnostics & Aldol/Cannizzaro',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Aldehydes & Ketones',
    streamColor: '#38BDF8',
    iconName: 'flask',
    accentHex: '#2DD4BF',
    accentBg: 'rgba(45, 212, 191, 0.14)',
    textColor: 'text-teal-300',
    borderColor: 'rgba(45, 212, 191, 0.35)',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 4,
    keyFormula: '\\ge 1\\ \\alpha\\text{-H} \\xrightarrow{\\text{dil. NaOH}} \\text{Aldol};\\qquad 0\\ \\alpha\\text{-H} \\xrightarrow{50\\%\\ \\text{KOH}} R\\text{CH}_2\\text{OH} + R\\text{COO}^-\\text{K}^+\\ (\\text{Cannizzaro})',
    description:
      'Compares acidic Clemmensen vs basic Wolff–Kishner deoxygenation, resolves wet-lab differentiation (Tollens’ vs Fehling’s vs Iodoform), and predicts enolate Aldol/Cross-Aldol condensations vs zero-α-H Cannizzaro self-redox.',
    visualizerKey: 'CarbonylDiagnosticsAndAldolVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Clemmensen (Zn–Hg/HCl) vs Wolff–Kishner (NH₂NH₂/KOH)',
        shortCue: 'Both turn >C=O into >CH₂; choose Clemmensen if the molecule carries base-sensitive groups (esters/halides) and Wolff–Kishner if it carries acid-sensitive groups (–OH, C=C, acetals)!',
        isHighYield: true,
        readTabSection: 'Module 05',
      },
      {
        id: 'm3-s2',
        title: 'Tollens’, Fehling’s & Haloform (Iodoform) Contrast',
        shortCue: 'Tollens’ [Ag(NH₃)₂]⁺ oxidises ALL aldehydes (including PhCHO) to Ag⁰ mirror; Fehling’s Cu²⁺ oxidises ONLY aliphatic aldehydes to red Cu₂O; Iodoform (I₂/NaOH) flags CH₃CO– and CH₃CH(OH)–!',
        keyTrap: 'Ethanal (CH₃CHO) is the ONLY aldehyde positive for ALL THREE (Tollens’, Fehling’s, AND Iodoform). Benzaldehyde passes Tollens’ yet FAILS Fehling’s!',
        isHighYield: true,
        readTabSection: 'Module 05',
      },
      {
        id: 'm3-s3',
        title: 'Aldol / Cross-Aldol vs Cannizzaro Self-Redox',
        shortCue: 'α-H acidity (resonance-stabilised enolate C⁻) drives dil.-alkali Aldol → α,β-unsaturated carbonyl on heating; zero-α-H aldehydes (HCHO, PhCHO, Me₃CCHO) disproportionate cleanly in 50% KOH.',
        keyTrap: 'Crossed Cannizzaro between HCHO and PhCHO ALWAYS oxidises the MORE reactive HCHO cleanly to formate (HCOO⁻) while reducing PhCHO to benzyl alcohol!',
        isHighYield: true,
        readTabSection: 'Module 06',
      },
    ],
    pitfalls: [
      'Aromatic aldehydes and ketones are deactivated by meta-directing –CHO/–COR (and fail Friedel–Crafts alkylation/acylation completely!).',
      'Watch hidden Iodoform positives: Ethanol (CH₃CH₂OH) and propan-2-ol (CH₃CH(OH)CH₃) are oxidised first by hypoiodite (NaOI) into CH₃CHO / CH₃COCH₃, giving yellow CHI₃ crystals!',
    ],
    prerequisites: ['m1', 'm2'],
    enables: ['m4', 'm6'],
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Carboxyl Group Structure, Hydrogen-Bonded Dimers & Carboxylic Preparations',
    shortTitle: 'Carboxyl Structure & Preps',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Carboxylic Acids',
    streamColor: '#A855F7',
    iconName: 'sparkles',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'rgba(168, 85, 247, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'High',
    readTabConceptIndex: 6,
    keyFormula: '2R\\text{COOH} \\rightleftharpoons (R\\text{COOH})_2\\ (\\text{dimer});\\qquad \\text{Ar–CH(}R\\text{)}_2 \\xrightarrow{\\text{KMnO}_4/\\text{KOH},\\ \\Delta,\\ \\text{H}^+} \\text{Ar–COOH}',
    description:
      'Covers planar non-ketonic carboxyl delocalisation, vapour-phase cyclic H-bonded dimers causing high boiling points, Jones/KMnO₄ oxidation, nitrile/amide/ester hydrolysis, RMgX + CO₂ carbonation, and benzylic side-chain cleavage.',
    visualizerKey: 'CarboxylicPrepAndAcidityVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Planar Carboxyl Resonance & Vapour-Phase Dimers',
        shortCue: '–OH lone pair donates into C=O, reducing carbonyl electrophilicity (acids do NOT give 2,4-DNP or cyanohydrins!). Cyclic H-bonded dimers persist even in non-polar solvents and vapour phase.',
        readTabSection: 'Module 07',
      },
      {
        id: 'm4-s2',
        title: 'Alkylbenzene Side-Chain Oxidation (KMnO₄ / KOH)',
        shortCue: 'Regardless of alkyl length (methyl, ethyl, propyl, isopropyl), ANY alkylbenzene with at least ONE benzylic α-H cleaves cleanly into Benzoic acid (PhCOOH)!',
        keyTrap: 'tert-Butylbenzene (C₆H₅–C(CH₃)₃) has ZERO benzylic C–H protons → does NOT oxidise to benzoic acid with alkaline KMnO₄!',
        isHighYield: true,
        readTabSection: 'Module 08',
      },
      {
        id: 'm4-s3',
        title: 'Nitrile Hydrolysis & Grignard CO₂ Carbonation',
        shortCue: 'R–CN + H⁺/OH⁻ stops cleanly at amide (RCONH₂) under mild conditions or goes completely to RCOOH on warming; R–MgX + solid CO₂ (dry ice) builds R–COOH cleanly with +1 carbon.',
        formula: 'R\\text{MgX} + \\text{O}=\\text{C}=\\text{O} \\xrightarrow{\\text{dry ether}} R\\text{COOMgX} \\xrightarrow{\\text{H}_3\\text{O}^+} R\\text{COOH}',
        readTabSection: 'Module 08',
      },
    ],
    pitfalls: [
      'Formic acid (HCOOH) uniquely still retains an aldehydic H–C=O moiety inside its carboxyl group, so unlike acetic acid it reduces Tollens’ and Fehling’s / KMnO₄ easily!',
      'Lower aliphatic acids (up to C₄) are water-miscible through H-bonding, whereas benzoic acid is nearly insoluble in cold water (crystallises readily!).',
    ],
    prerequisites: ['m3'],
    enables: ['m5', 'm6'],
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Carboxylic Acid Strength — Equivalent Resonance & Substituent pKa Ladder',
    shortTitle: 'Carboxylic pKa & Resonance',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Carboxylic Acids',
    streamColor: '#A855F7',
    iconName: 'scale',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 8,
    keyFormula: '\\text{CF}_3\\text{COOH } (0.23) > \\text{ClCH}_2\\text{COOH } (2.86) > \\text{HCOOH } (3.75) > \\text{PhCOOH } (4.19) > \\text{CH}_3\\text{COOH } (4.76)',
    description:
      'Explains why carboxylic acids (pKa ~4–5) beat phenols (~10) via two identical degenerate carboxylate resonance forms, contrasts inductive distance attenuation (−I > +I), and resolves formic vs benzoic vs acetic ordering.',
    visualizerKey: 'CarboxylicPrepAndAcidityVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Two Equivalent Carboxylate Hybrids vs Phenoxide',
        shortCue: 'Deprotonated RCOO⁻ puts −1/2 charge identically on TWO electronegative oxygens (degenerate resonance), whereas phenoxide spreads negative charge onto less electronegative ring carbons.',
        isHighYield: true,
        readTabSection: 'Module 09',
      },
      {
        id: 'm5-s2',
        title: 'Halogen −I Cascade & Distance Decay',
        shortCue: 'F > Cl > Br > I (−I boost) drops pKa linearly with number and closeness of halogens: CF₃COOH (0.23) >> FCH₂COOH (2.59) > ClCH₂COOH (2.86) > BrCH₂COOH > CH₃COOH (4.76).',
        isHighYield: true,
        readTabSection: 'Module 09',
      },
      {
        id: 'm5-s3',
        title: 'Formic (3.75) > Benzoic (4.19) > Acetic (4.76) Rule',
        shortCue: 'Core benchmark: Benzoic is stronger than acetic because sp² phenyl C is more electronegative (−I) than sp³ CH₃ (+I), while HCOOH has zero +I push so it beats even benzoic acid in water!',
        keyTrap: 'Ortho-substituted benzoic acids are ALWAYS stronger than benzoic acid itself (Ortho Effect, regardless of +I/+R or −I/−R!) due to steric inhibition of –COOH coplanarity favouring ionisation!',
        isHighYield: true,
        readTabSection: 'Module 09',
      },
    ],
    pitfalls: [
      'Inductive effects attenuate sharply along σ chains: 2-chlorobutanoic acid >> 3-chlorobutanoic acid > 4-chlorobutanoic acid ≈ butanoic acid.',
      'Benzoic acid (Ph–COOH, pKa 4.19) is slightly stronger than phenylacetic acid (Ph–CH₂–COOH, pKa 4.31) because sp² phenyl attaches directly to –COOH.',
    ],
    prerequisites: ['m4'],
    enables: ['m6'],
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Carboxylic Reactions: NaHCO₃ Test, Derivatives, Decarboxylation & HVZ',
    shortTitle: 'Carboxylic Rxns & HVZ',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Carboxylic Acids',
    streamColor: '#A855F7',
    iconName: 'hammer',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 9,
    keyFormula: 'R\\text{CH}_2\\text{COOH} \\xrightarrow{\\text{(i) X}_2 / \\text{Red P},\\ \\text{(ii) H}_2\\text{O}} R\\text{CH(X)COOH},\\qquad R\\text{COONa} \\xrightarrow{\\text{NaOH/CaO},\\ \\Delta} R\\text{H} + \\text{Na}_2\\text{CO}_3',
    description:
      'Covers NaHCO₃ CO₂ test vs phenols, acyl derivative interconversions (SOCl₂, Fischer esterification, P₂O₅ anhydride, phthalimide), selective LiAlH₄/B₂H₆ reductions (NaBH₄ failure trap), HVZ α-halogenation, and benzoic EAS limits.',
    visualizerKey: 'CarboxylicReactionsAndHVZVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'NaHCO₃ Test, SOCl₂, Fischer Ester & Phthalimide',
        shortCue: 'COOH releases brisk CO₂ from NaHCO₃; SOCl₂ converts RCOOH cleanly to RCOCl (gaseous SO₂/HCl); refluxing phthalic acid + 2 NH₃ loses NH₃ at high Δ to ring-close into Phthalimide.',
        isHighYield: true,
        readTabSection: 'Module 10',
      },
      {
        id: 'm6-s2',
        title: 'Selective Reduction: LiAlH₄ / B₂H₆ vs NaBH₄ Trap',
        shortCue: 'B₂H₆ (diborane) and LiAlH₄ reduce carboxylic acids cleanly to 1° alcohols (RCH₂OH); NaBH₄ is TOO mild and does NOT reduce –COOH or esters!',
        keyTrap: 'If an exam substrate contains BOTH ketone (C=O) and acid (–COOH), NaBH₄ reduces ONLY the ketone, leaving –COOH completely untouched!',
        isHighYield: true,
        readTabSection: 'Module 10',
      },
      {
        id: 'm6-s3',
        title: 'HVZ α-Halogenation & Benzoic Meta-EAS / FC Trap',
        shortCue: 'Carboxylic acids with α-H react with Cl₂/Br₂ and trace Red Phosphorus (Hell–Volhard–Zelinsky) strictly at α-carbon; –COOH directs EAS meta and blocks Friedel–Crafts alkylation/acylation.',
        keyTrap: 'Formic acid (HCOOH) and 2,2-dimethylpropanoic acid ((CH₃)₃CCOOH) possess ZERO α-H atoms → FAIL HVZ α-halogenation cleanly!',
        isHighYield: true,
        readTabSection: 'Module 10',
      },
    ],
    pitfalls: [
      'Fischer esterification (RCOOH + R′OH ⇌ RCOOR′ + H₂O) uses conc. H₂SO₄ or dry HCl as BOTH catalyst and dehydrating agent; O of alcohol ends up inside the ester linkage (isotopic ¹⁸O proof)!',
      'Benzoic acid does NOT undergo Friedel–Crafts alkylation or acylation because the carboxyl oxygen ties up Lewis acid AlCl₃ into an inactive meta-deactivated salt.',
    ],
    prerequisites: ['m4', 'm5'],
    enables: [],
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Rosenmund Selective Acyl Chloride Reduction',
    category: 'Aldehyde Prep',
    latex: 'R{-}\\text{COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd–BaSO}_4,\\ \\text{S / quinoline}} R{-}\\text{CHO} + \\text{HCl}',
    variables: 'BaSO₄ + S/quinoline poisons Pd catalyst so reduction stops at Aldehyde instead of continuing to RCH₂OH',
    conditions: 'Boiling xylene solvent with H₂ bubbling over poisoned Pd',
    trap: 'Cannot prepare HCHO because HCOCl decomposes spontaneously into CO + HCl!',
  },
  {
    id: 'mf2',
    name: 'Stephen & DIBAL-H Nitrile/Ester Reductions',
    category: 'Aldehyde Prep',
    latex: 'R\\text{CN} + \\text{SnCl}_2 + 2\\text{HCl} \\rightarrow R\\text{CH}=\\text{NH}\\cdot\\text{HCl} \\xrightarrow{\\text{H}_3\\text{O}^+} R\\text{CHO};\\qquad R\\text{COOR}^{\\prime} \\xrightarrow{\\text{(1) DIBAL-H},\\ \\text{(2) H}_2\\text{O}} R\\text{CHO}',
    variables: 'DIBAL-H = diisobutylaluminium hydride',
    conditions: 'Cold (-78 °C / hexane) prevents over-reduction of aldehyde by DIBAL-H',
    trap: 'DIBAL-H uniquely stops BOTH nitriles and esters at the aldehyde oxidation state!',
  },
  {
    id: 'mf3',
    name: 'Etard Reaction & Gattermann–Koch Formylation',
    category: 'Aromatic Aldehydes',
    latex: '\\text{PhCH}_3 + 2\\text{CrO}_2\\text{Cl}_2 \\xrightarrow{\\text{CS}_2} [\\text{Cr Complex}] \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{PhCHO};\\qquad \\text{C}_6\\text{H}_6 + \\text{CO} + \\text{HCl} \\xrightarrow{\\text{AlCl}_3/\\text{CuCl}} \\text{PhCHO}',
    variables: 'CrO₂Cl₂ = chromyl chloride forming insoluble brown chromium adduct',
    conditions: 'Anhydrous conditions prior to aqueous quench preserve benzaldehyde from benzoic acid oxidation',
    trap: 'Using alkaline KMnO₄ + heat instead of mild CrO₂Cl₂ oxidises toluene straight through to benzoic acid!',
  },
  {
    id: 'mf4',
    name: 'Clemmensen vs Wolff–Kishner Carbonyl Deoxygenation',
    category: 'Reductions',
    latex: '>\\text{C}=\\text{O} \\xrightarrow{\\text{Zn–Hg / conc. HCl}} >\\text{CH}_2\\ (\\text{Clemmensen});\\qquad >\\text{C}=\\text{O} \\xrightarrow{\\text{NH}_2\\text{NH}_2,\\ \\text{KOH / glycol},\\ \\Delta} >\\text{CH}_2\\ (\\text{Wolff–Kishner})',
    variables: 'Clean 4e⁻ reduction of aldehyde/ketone methylene without affecting –COOH',
    conditions: 'Acidic vs strongly basic conditions determine chemoselective choice',
    trap: 'Alcohols or acid-labile alkenes/acetals dehydrate/hydrolyse in Clemmensen HCl → choose Wolff–Kishner!',
  },
  {
    id: 'mf5',
    name: 'Tollens’, Fehling’s & Iodoform Diagnostic Equations',
    category: 'Diagnostic Tests',
    latex: 'R\\text{CHO} + 2[\\text{Ag(NH}_3)_2]^+ + 3\\text{OH}^- \\rightarrow R\\text{COO}^- + 2\\text{Ag}\\downarrow + 4\\text{NH}_3 + 2\\text{H}_2\\text{O}',
    variables: 'Silver mirror precipitate confirms Tollens’; Fehling’s precipitates red Cu₂O; NaOI gives yellow CHI₃',
    conditions: 'Tollens’ detects all aldehydes (aliphatic & PhCHO); Fehling’s detects ONLY aliphatic aldehydes',
    trap: 'Benzaldehyde gives a clear Tollens’ silver mirror yet stays blue (NEGATIVE) with Fehling’s solution!',
  },
  {
    id: 'mf6',
    name: 'Aldol Condensation vs Cannizzaro Disproportionation',
    category: 'α-H Chemistry',
    latex: '2\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{dil. NaOH},\\ \\Delta} \\text{CH}_3\\text{CH}=\\text{CHCHO} + \\text{H}_2\\text{O};\\qquad 2\\text{HCHO} \\xrightarrow{\\text{50\\% KOH}} \\text{CH}_3\\text{OH} + \\text{HCOOK}',
    variables: 'Aldol requires ≥1 α-H; Cannizzaro requires 0 α-H and concentrated alkali',
    conditions: 'Warming the β-hydroxy aldol product readily loses H₂O via conjugated E1cb dehydration',
    trap: 'In crossed Cannizzaro (HCHO + ArCHO + 50% OH⁻), HCHO is ALWAYS oxidised to formate while ArCHO becomes ArCH₂OH!',
  },
  {
    id: 'mf7',
    name: 'Alkylbenzene Side-Chain Oxidation to Benzoic Acid',
    category: 'Carboxylic Prep',
    latex: '\\text{Ar–CH}_2\\text{R} + \\text{KMnO}_4/\\text{KOH} \\xrightarrow{\\Delta} \\text{Ar–COO}^-\\text{K}^+ \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{Ar–COOH}',
    variables: 'Entire carbon tail past benzylic C is cleaved cleanly to CO₂/carbonate regardless of chain length',
    conditions: 'Requires at least ONE benzylic C–H hydrogen atom',
    trap: 'tert-Butylbenzene has 0 benzylic H atoms and remains completely unoxidised!',
  },
  {
    id: 'mf8',
    name: 'Carboxylic Acid vs Phenol pKa Hierarchy',
    category: 'Acidity',
    latex: '\\text{CF}_3\\text{COOH } (0.23) > \\text{HCOOH } (3.75) > \\text{PhCOOH } (4.19) > \\text{CH}_3\\text{COOH } (4.76) \\gg \\text{PhOH } (10.0)',
    variables: 'Lower pKa = stronger acid (carboxylate enjoys two equivalent oxygen resonance contributors)',
    conditions: 'Only acids below H₂CO₃ (~6.3) liberate brisk CO₂ effervescence from aq. NaHCO₃',
    trap: 'Formic acid is >10× stronger than acetic acid in water and even stronger than benzoic acid!',
  },
  {
    id: 'mf9',
    name: 'Hell–Volhard–Zelinsky (HVZ) α-Halogenation',
    category: 'Carboxylic Rxns',
    latex: 'R{-}\\text{CH}_2{-}\\text{COOH} \\xrightarrow{\\text{(i) X}_2\\ (\\text{Cl}_2\\text{ or Br}_2) / \\text{Red P},\\ \\text{(ii) H}_2\\text{O}} R{-}\\text{CH(X)}{-}\\text{COOH}',
    variables: 'X = Cl or Br substituted strictly at the C2 (α) position adjacent to –COOH',
    conditions: 'Requires catalytic Red Phosphorus AND at least one α-H hydrogen',
    trap: 'Acetic acid forms CH₂(Cl)COOH readily, whereas HCOOH and (CH₃)₃CCOOH have NO α-H and fail HVZ completely!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'cb1',
    sourceModule: 'M1–M2 • Carbonyl Prep & Acetal Protection',
    targetChapter: 'Alcohols, Phenols & Ethers (Ch 16)',
    relationship: 'NaBH₄/LiAlH₄ & Grignards link >C=O ↔ >CH–OH',
    takeaway: 'Protect sensitive aldehydes/ketones as cyclic ketals while running Grignard/LiAlH₄ reactions elsewhere in the molecule.',
  },
  {
    id: 'cb2',
    sourceModule: 'M3 • Iodoform & Aldol Condensation',
    targetChapter: 'Analytical Organic Separation & Tests',
    relationship: 'Chemical wet-lab flowchart separation using NaHSO₃, 2,4-DNP, Tollens’ & I₂/NaOH',
    takeaway: 'Any pair of alcohols, aldehydes, ketones, and acids separates rapidly on exam questions via 2,4-DNP → Tollens’ → Fehling’s → NaOI → NaHCO₃.',
  },
  {
    id: 'cb3',
    sourceModule: 'M4 • Dimers & Nitrile Hydrolysis',
    targetChapter: 'Amines & Nitrogen Compounds (Ch 18)',
    relationship: 'Hoffmann bromamide & phthalimide amides link RCOOH ↔ RNH₂',
    takeaway: 'Carboxylic acids form ammonium salts that dehydrate to RCONH₂ (amides), ready for Hoffmann degradation (-1 C amine) or LiAlH₄ reduction.',
  },
  {
    id: 'cb4',
    sourceModule: 'M5 • pKa Calculation & Inductive Order',
    targetChapter: 'Ionic Equilibrium (Ch 8)',
    relationship: 'Henderson–Hasselbalch buffers & acid-strength thermodynamics',
    takeaway: 'Knowing pKa = 4.76 (CH₃COOH) vs 3.75 (HCOOH) determines buffer pH windows and degree of dissociation α.',
  },
  {
    id: 'cb5',
    sourceModule: 'M6 • HVZ α-Bromoacids',
    targetChapter: 'Biomolecules (α-Amino Acids)',
    relationship: 'Ammonolysis of HVZ α-halo acids synthesises racemic α-amino acids',
    takeaway: 'R–CH₂–COOH —(HVZ Br₂/P)→ R–CH(Br)–COOH —(excess NH₃)→ DL-α-amino acid directly!',
  },
  {
    id: 'cb6',
    sourceModule: 'M6 • Fischer Esterification ¹⁸O Tracing',
    targetChapter: 'Reaction Mechanisms & Isotope Labelling',
    relationship: 'Proves acyl C–OH cleaves cleanly under tetrahedral nucleophilic acyl substitution',
    takeaway: 'R–COOH + H¹⁸O–R′ produces R–CO–¹⁸OR′ + H₂O cleanly, proving O–H breaks on the alcohol rather than C–O!',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M1 • Rosenmund & Etard Selectivity',
    question: 'Which aldehyde CANNOT be prepared cleanly by Rosenmund reduction (H₂ / Pd–BaSO₄)?',
    options: [
      'Ethanal (CH₃CHO)',
      'Benzaldehyde (C₆H₅CHO)',
      'Methanal / Formaldehyde (HCHO)',
      'Propanal (CH₃CH₂CHO)',
    ],
    correctIndex: 2,
    explanation: 'Rosenmund reduction starts from acyl chloride RCOCl, and formyl chloride (HCOCl) is thermally unstable at ambient conditions (decomposes to CO + HCl), so HCHO cannot be prepared this way.',
  },
  {
    id: 'mc2',
    topicTag: 'M2 • Reactivity & Semicarbazide Condensation',
    question: 'When semicarbazide (H₂N–NH–CO–NH₂) reacts with propanone at pH 3.5, why does ONLY one specific –NH₂ attack C=O?',
    options: [
      'Both –NH₂ groups react at identical rates forming a bis-ketone',
      'The lone pair on the –NH₂ bonded directly to –C(=O)– is resonance-delocalised into carbonyl oxygen, leaving only the distant hydrazinic –NH₂ nucleophilic',
      'Too much steric hindrance blocks the terminal hydrazinic –NH₂',
      'High pH prevents any amide protonation',
    ],
    correctIndex: 1,
    explanation: 'In H₂N⁽ᵃ⁾–NH–C(=O)–NH₂⁽ᵇ⁾, nitrogen (b) has amide resonance with C=O making it far less basic and non-nucleophilic, so exclusively the free hydrazinic –NH₂⁽ᵃ⁾ condenses with carbonyls.',
  },
  {
    id: 'mc3',
    topicTag: 'M3 • Tollens’, Fehling’s & Iodoform Matrix',
    question: 'Which compound gives a positive silver mirror with Tollens’ reagent, fails Fehling’s solution, and undergoes Cannizzaro disproportionation in 50% KOH?',
    options: [
      'Ethanal (CH₃CHO)',
      'Propanone (CH₃COCH₃)',
      'Benzaldehyde (C₆H₅CHO)',
      'Propanal (CH₃CH₂CHO)',
    ],
    correctIndex: 2,
    explanation: 'Benzaldehyde lacks α-H (Cannizzaro positive!) and reduces Tollens’ reagent cleanly to metallic Ag, yet aromatic aldehydes are too stabilised to reduce mild Fehling’s Cu²⁺ tartrate.',
  },
  {
    id: 'mc4',
    topicTag: 'M5 • Carboxylic Acidity Ranking',
    question: 'Identify the TRUE decreasing order of Brønsted acid strength in aqueous solution:',
    options: [
      'CH₃COOH > PhCOOH > HCOOH',
      'HCOOH (pKa 3.75) > PhCOOH (4.19) > CH₃COOH (4.76) >> PhOH (10.0)',
      'PhOH > CH₃COOH > HCOOH',
      'PhCOOH > ClCH₂COOH > HCOOH',
    ],
    correctIndex: 1,
    explanation: 'HCOOH lacks any +I alkyl push (pKa 3.75), benzoic acid carries an electron-withdrawing sp² phenyl ring (4.19), acetic acid suffers a +I methyl group (4.76), and phenol lags far behind (10.0).',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • HVZ Reaction & Selective Reduction',
    question: 'Treating 4-oxopentanoic acid (CH₃–CO–CH₂–CH₂–COOH) with NaBH₄ in methanol followed by acidic workup reduces which functional group?',
    options: [
      'Reduces BOTH the ketone and the carboxylic acid to a diol',
      'Reduces ONLY the ketone to CH₃–CH(OH)–CH₂–CH₂–COOH, leaving –COOH intact',
      'Reduces ONLY the –COOH group to –CH₂OH',
      'Causes instantaneous HVZ α-bromination',
    ],
    correctIndex: 1,
    explanation: 'NaBH₄ selectively reduces aldehydes and ketones while leaving carboxylic acids and esters untouched (reducing –COOH requires stronger LiAlH₄ or B₂H₆).',
  },
];
