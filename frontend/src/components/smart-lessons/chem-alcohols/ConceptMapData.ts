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
  iconName: 'compass' | 'flask' | 'scale' | 'flame' | 'sparkles' | 'scissors';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH16_MODULES (0..9)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'StructureAndAcidityVisualizer'
    | 'AlcoholReactionsAndCommercialVisualizer'
    | 'PhenolNamedReactionsVisualizer'
    | 'WilliamsonAndEtherHIVisualizer';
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
    title: 'Stream A: Structures, Preps & Acidity of Alcohols and Phenols',
    shortDesc: 'C–O–H/C–O–C angles & bond lengths, hydroboration vs hydration, cumene process, H-bonding trends, and exact pKa acidity ladder',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Alcohol/Phenol Reactivity, Commercial Alcohols & Ethers',
    shortDesc: 'Lucas test, PCC vs Cu 573 K, Kolbe & Reimer–Tiemann, wood spirit & fermentation, Williamson SN2 pairs, and hot HI ether cleavage',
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
    title: 'Classification, Nomenclature & Functional Group Structures',
    shortTitle: 'Structures & Bond Angles',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Structures, Preps & Acidity',
    streamColor: '#38BDF8',
    iconName: 'compass',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-sky-300',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 0,
    keyFormula: '\\angle\\text{CH}_3\\text{OH } (108.9^\\circ) < \\angle\\text{PhOH } (109.0^\\circ) < \\angle\\text{CH}_3\\text{OCH}_3\\ (111.7^\\circ);\\quad d(\\text{Ar–O}) = 136\\text{ pm} < 142\\text{ pm}',
    description:
      'Classifies 1°/2°/3°, allylic/benzylic/vinylic alcohols, mono/di/trihydric phenols (catechol, resorcinol, hydroquinone), symmetrical vs mixed ethers, and compares sp³ oxygen geometry and partial C=O conjugation.',
    visualizerKey: 'StructureAndAcidityVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Alcohol, Phenol & Ether Bond Geometries',
        shortCue: 'Methanol compresses to 108.9° from lp–lp repulsion; dimethyl ether expands to 111.7° from CH₃/CH₃ steric repulsion; phenol C–O contracts to 136 pm by ring resonance.',
        isHighYield: true,
        readTabSection: 'Module 01',
      },
      {
        id: 'm1-s2',
        title: 'Allylic, Benzylic vs Vinylic & Cresols',
        shortCue: 'OH on sp³ C adjacent to C=C or Ar gives allylic/benzylic alcohols (reactive); OH directly on sp² benzene ring defines phenol (p-cresol = 4-methylphenol).',
        readTabSection: 'Module 01',
      },
      {
        id: 'm1-s3',
        title: 'IUPAC Priority & Dihydric Benzenes',
        shortCue: 'Alcohol suffix (-ol) takes highest priority among hydrocarbons/halides/ethers: ethoxyethane, catechol (benzene-1,2-diol), resorcinol (1,3-), quinol (1,4-).',
        readTabSection: 'Module 01',
      },
    ],
    pitfalls: [
      'Do not classify benzyl alcohol (C₆H₅CH₂OH) as a phenol! It does NOT give neutral FeCl₃ violet colour and does NOT dissolve in dilute aqueous NaOH.',
      'In ethers, the sp³ C–O–C bond angle (111.7°) exceeds tetrahedral 109.5° because alkyl–alkyl bulk repulsion dominates over lone-pair compression.',
    ],
    prerequisites: [],
    enables: ['m2', 'm3', 'm6'],
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Preparations of Alcohols & Phenols (Hydroboration, Grignard & Cumene)',
    shortTitle: 'Alcohol & Phenol Preps',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Structures, Preps & Acidity',
    streamColor: '#38BDF8',
    iconName: 'flask',
    accentHex: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'rgba(14, 165, 233, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 1,
    keyFormula: 'R\\text{CH}=\\text{CH}_2 \\xrightarrow{\\text{(1) B}_2\\text{H}_6,\\ \\text{(2) H}_2\\text{O}_2/\\text{OH}^-} R\\text{CH}_2\\text{CH}_2\\text{OH};\\qquad \\text{Cumene} + \\text{O}_2 \\xrightarrow{\\text{H}^+,\\ \\text{H}_2\\text{O}} \\text{PhOH} + \\text{CH}_3\\text{COCH}_3',
    description:
      'Contrasts acid-catalysed Markovnikov hydration vs concerted syn Anti-Markovnikov hydroboration–oxidation, NaBH₄/LiAlH₄ carbonyl reductions, Grignard addition, and the four classic phenol syntheses including Cumene hydroperoxide.',
    visualizerKey: 'StructureAndAcidityVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Hydroboration–Oxidation vs Acid Hydration',
        shortCue: 'B₂H₆/THF + H₂O₂/OH⁻ adds H and OH syn to the less hindered carbon WITHOUT any carbocation rearrangement (yields Anti-Markovnikov 1° alcohol from terminal alkene).',
        isHighYield: true,
        readTabSection: 'Module 02',
      },
      {
        id: 'm2-s2',
        title: 'Grignard Carbonyl Addition Ladder',
        shortCue: 'Methanal (HCHO) + RMgX → 1° alcohol; any other Aldehyde (R′CHO) + RMgX → 2° alcohol; Ketone (R′₂CO) + RMgX → 3° alcohol after H₃O⁺ workup.',
        formula: '\\text{HCHO} \\rightarrow 1^\\circ\\text{ ROH},\\qquad R^{\\prime}\\text{CHO} \\rightarrow 2^\\circ\\text{ ROH},\\qquad R^{\\prime}_2\\text{CO} \\rightarrow 3^\\circ\\text{ ROH}',
        isHighYield: true,
        readTabSection: 'Module 02',
      },
      {
        id: 'm2-s3',
        title: 'Cumene Hydroperoxide & Lab Phenol Routes',
        shortCue: 'Isopropylbenzene (cumene) oxidises with air/O₂ to cumene hydroperoxide, then acidic cleavage produces BOTH Phenol and Acetone (major industrial co-product).',
        keyTrap: 'NaBH₄ reduces aldehydes/ketones selectively and CANNOT reduce esters or carboxylic acids — only LiAlH₄ reduces acids/esters cleanly.',
        isHighYield: true,
        readTabSection: 'Module 03',
      },
    ],
    pitfalls: [
      'Acid-catalysed hydration of 3-methylbut-1-ene undergoes 1,2-hydride shift to form 2-methylbutan-2-ol (3°), whereas hydroboration–oxidation gives clean unrearranged 3-methylbutan-1-ol!',
      'Using 1 equivalent of Grignard reagent on an acid chloride or ester stops only if you control stoichiometry; with excess RMgX, esters form 3° alcohols directly.',
    ],
    prerequisites: ['m1'],
    enables: ['m4', 'm5'],
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Physical H-Bonding & Acidic Strength (Alcohols vs Water vs Phenols)',
    shortTitle: 'Acidity, pKa & H-Bonds',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Structures, Preps & Acidity',
    streamColor: '#38BDF8',
    iconName: 'scale',
    accentHex: '#2DD4BF',
    accentBg: 'rgba(45, 212, 191, 0.14)',
    textColor: 'text-teal-300',
    borderColor: 'rgba(45, 212, 191, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 3,
    keyFormula: '\\text{Picric } (0.38) > p\\text{-NO}_2\\ (7.15) > o\\text{-NO}_2\\ (7.23) > m\\text{-NO}_2\\ (8.35) > \\text{PhOH } (10.0) > \\text{MeOH } (15.5) > \\text{H}_2\\text{O } (15.7) > \\text{EtOH } (15.9) > t\\text{-BuOH } (18.0)',
    description:
      'Explains high boiling points of alcohols/phenols via intermolecular O–H···O networks, why CH₃OH beats H₂O while other alcohols lose to water, and why resonance stabilisation makes phenoxides 10⁶× stronger acids than alcohols.',
    visualizerKey: 'StructureAndAcidityVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Alcohols vs Water Acidity Paradox',
        shortCue: 'Electron-donating +I alkyl groups destabilise RO⁻ (1° > 2° > 3° alcohol acidity). Therefore H₂O is STRONGER than EtOH and tert-butanol (explaining why NaOH deprotonates Phenol but NOT Ethanol!).',
        keyTrap: 'Ethoxide ion (RO⁻) reacts quantitatively with H₂O to regenerate ROH + OH⁻ because RO⁻ is a stronger base than OH⁻ (only CH₃OH sits slightly below H₂O at pKa 15.5).',
        isHighYield: true,
        readTabSection: 'Module 04',
      },
      {
        id: 'm3-s2',
        title: 'Phenoxide Resonance & −NO₂ Substituent Boost',
        shortCue: 'Phenoxide spreads negative charge over ortho/para ring carbons; o/p −NO₂ (−R & −I) drops pKa to 7.15 (and 2,4,6-trinitrophenol / picric acid down to 0.38!).',
        isHighYield: true,
        readTabSection: 'Module 04',
      },
      {
        id: 'm3-s3',
        title: 'o-Nitrophenol vs p-Nitrophenol Steam Volatility',
        shortCue: 'o-Nitrophenol forms an internal 6-membered chelated H-bond so molecules do not aggregate → low bp, steam volatile; p-nitrophenol forms intermolecular H-bonds → higher bp.',
        readTabSection: 'Module 03',
      },
    ],
    pitfalls: [
      'Test comparison: NaHCO₃ effervesces CO₂ ONLY with carboxylic acids and strongly acidic 2,4,6-trinitrophenol (picric acid), NOT with plain phenol (pKa 10.0)!',
      'Phenols react readily with aq. NaOH to form soluble sodium phenoxide, whereas ordinary aliphatic alcohols do NOT dissolve in NaOH beyond water solubility.',
    ],
    prerequisites: ['m1'],
    enables: ['m4', 'm5'],
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Reactions of Alcohols & Commercial Alcohols (CH₃OH & C₂H₅OH)',
    shortTitle: 'Alcohol Rxns & Fermentation',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Reactions, Commercial Alcohols & Ethers',
    streamColor: '#A855F7',
    iconName: 'flame',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'rgba(168, 85, 247, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 4,
    keyFormula: '\\text{Lucas (conc. HCl/ZnCl}_2):\\ 3^\\circ\\ (\\text{instant}) > 2^\\circ\\ (5\\text{ min}) > 1^\\circ\\ (\\Delta);\\qquad \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{H}_2\\text{SO}_4,\\ 443\\text{ K}} \\text{C}_2\\text{H}_4 + \\text{H}_2\\text{O}',
    description:
      'Covers O–H vs C–O cleavage (esterification, aspirin, Lucas test, temperature-controlled dehydration 413 vs 443 K, PCC vs KMnO₄, heated Cu/573 K), alongside industrial syngas methanol and enzymatic ethanol fermentation.',
    visualizerKey: 'AlcoholReactionsAndCommercialVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Lucas Test & Dehydration (413 K vs 443 K)',
        shortCue: 'Carbocation stability drives both: 3° ROH clouds conc. HCl/ZnCl₂ immediately and dehydrates with 20% H₃PO₄ at 358 K; 1° ethanol gives ether at 413 K vs ethene at 443 K.',
        isHighYield: true,
        readTabSection: 'Module 05',
      },
      {
        id: 'm4-s2',
        title: 'PCC Selective Oxidation vs Heated Cu (573 K)',
        shortCue: 'PCC (pyridinium chlorochromate) stops 1° alcohol at Aldehyde; over hot Cu (573 K), 1° → Aldehyde, 2° → Ketone, and 3° undergoes DEHYDRATION to Alkene!',
        formula: '3^\\circ\\text{ }R_3\\text{COH} \\xrightarrow{\\text{Cu},\\ 573\\text{ K}} \\text{Alkene} + \\text{H}_2\\text{O}\\ (\\text{No }\\alpha\\text{-H for oxidation!})',
        keyTrap: 'Exam favourite: tertiary alcohols lack an α-C–H hydrogen, so hot Cu at 573 K dehydrates tert-butanol into 2-methylpropene instead of oxidising it!',
        isHighYield: true,
        readTabSection: 'Module 05',
      },
      {
        id: 'm4-s3',
        title: 'Commercial Methanol (Syngas) & Fermentation Ethanol',
        shortCue: 'Wood spirit CH₃OH from CO + 2 H₂ (ZnO–Cr₂O₃, 200–300 atm) causes blindness; molasses sucrose cleaves via invertase → glucose/fructose → zymase → EtOH + 2 CO₂ (inhibited above ~14%).',
        formula: '\\text{CO} + 2\\text{H}_2 \\xrightarrow{\\text{ZnO–Cr}_2\\text{O}_3,\\ 573{-}673\\text{ K}} \\text{CH}_3\\text{OH};\\qquad \\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{zymase}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2',
        readTabSection: 'Module 07',
      },
    ],
    pitfalls: [
      'Aspirin (acetylsalicylic acid) forms by acylating the PHENOLIC –OH of salicylic acid using acetic anhydride ((CH₃CO)₂O / H⁺), leaving –COOH free.',
      'Industrial alcohol is denatured (unfit for drinking) by blending in copper sulfate (blue colour) and pyridine (foul smell).',
    ],
    prerequisites: ['m2', 'm3'],
    enables: ['m6'],
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Reactions of Phenols: Bromination, Nitration, Kolbe & Reimer–Tiemann',
    shortTitle: 'Phenol Named Reactions',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Reactions, Commercial Alcohols & Ethers',
    streamColor: '#A855F7',
    iconName: 'sparkles',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: '\\text{PhOH} \\xrightarrow{\\text{Br}_2/\\text{H}_2\\text{O}} \\text{2,4,6-Tribromophenol}\\downarrow;\\qquad \\text{PhOH} + \\text{CHCl}_3 + \\text{NaOH} \\xrightarrow{\\text{H}^+} \\text{Salicylaldehyde}',
    description:
      'Explores extreme +R activation of phenols in solvent-tuned bromination (CS₂ vs H₂O), steam separation of o/p-nitrophenol, Kolbe–Schmitt carboxylation, Reimer–Tiemann dichlorocarbene formylation, Zn reduction, and quinone oxidation.',
    visualizerKey: 'PhenolNamedReactionsVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Solvent Control: Br₂/CS₂ vs Br₂/H₂O & Nitration',
        shortCue: 'Polar H₂O ionises PhOH to phenoxide (PhO⁻), tri-brominating cleanly to white 2,4,6-tribromophenol; low-polarity CS₂ (273 K) stops at monobromo p-bromophenol major!',
        isHighYield: true,
        readTabSection: 'Module 06',
      },
      {
        id: 'm5-s2',
        title: 'Kolbe’s Reaction (→ Salicylic Acid)',
        shortCue: 'Sodium phenoxide (more nucleophilic than PhOH!) attacks weak electrophile CO₂ at 400 K, 4–7 atm → 2-hydroxybenzoic acid (salicylic acid) after H⁺.',
        formula: '\\text{PhONa} + \\text{CO}_2 \\xrightarrow{400\\text{ K},\\ 4{-}7\\text{ atm},\\ \\text{H}^+} \\text{Salicylic Acid}',
        isHighYield: true,
        readTabSection: 'Module 06',
      },
      {
        id: 'm5-s3',
        title: 'Reimer–Tiemann (:CCl₂) vs Zn Dust & Chromic Oxidation',
        shortCue: 'CHCl₃ + aq. NaOH generates neutral singlet dichlorocarbene (:CCl₂) which attacks phenoxide ortho to give Salicylaldehyde; Zn dust Δ reduces PhOH → Benzene; Na₂Cr₂O₇/H₂SO₄ oxidises → Benzoquinone.',
        keyTrap: 'Question Favourite: Name the neutral electrophile in Reimer–Tiemann reaction → Dichlorocarbene (:CCl₂)! And using CCl₄ instead of CHCl₃ gives Salicylic acid!',
        isHighYield: true,
        readTabSection: 'Module 06',
      },
    ],
    pitfalls: [
      'Conc. HNO₃ + PhOH directly oxidises part of the ring giving poor yield of picric acid; modern synthesis first sulfonates phenol with conc. H₂SO₄ then nitrates phenol-2,4-disulfonic acid.',
      'Reimer–Tiemann gives predominantly the ortho isomer (salicylaldehyde) stabilised by chelated six-membered transition interaction with –O⁻Na⁺.',
    ],
    prerequisites: ['m2', 'm3'],
    enables: ['m6'],
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Ethers: Williamson SN2 Synthesis, Hot HI Cleavage & Anisole EAS',
    shortTitle: 'Williamson, HI & Anisole',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Reactions, Commercial Alcohols & Ethers',
    streamColor: '#A855F7',
    iconName: 'scissors',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: 't\\text{-BuO}^-\\text{Na}^+ + \\text{CH}_3\\text{Br} \\xrightarrow{\\text{SN2}} t\\text{-BuOCH}_3,\\qquad \\text{ArOCH}_3 + \\text{HI} \\xrightarrow{\\Delta} \\text{ArOH} + \\text{CH}_3\\text{I}',
    description:
      'Covers 413 K alcohol dehydration vs Williamson SN2 steric pairing rule, hot concentrated HI cleavage switching from SN2 (1° smaller R–I) to SN1 (3°/benzyl R–I!), unbreakable Ar–O cleavage rule in anisole, and +R o/p anisole EAS.',
    visualizerKey: 'WilliamsonAndEtherHIVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Williamson SN2 Rule: 3° Alkoxide + 1° Halide',
        shortCue: 'Never take a 3° alkyl halide! Always put steric bulk on the alkoxide (Me₃C–O⁻Na⁺) and keep the alkyl halide methyl or primary (CH₃Br) so SN2 beats E2.',
        keyTrap: '(CH₃)₃C–Br + CH₃O⁻Na⁺ gives ALMOST EXCLUSIVELY 2-methylpropene (E2 alkene), NOT tert-butyl methyl ether!',
        isHighYield: true,
        readTabSection: 'Module 08',
      },
      {
        id: 'm6-s2',
        title: 'Hot Conc. HI Cleavage: SN2 vs SN1 & Ar–O Rule',
        shortCue: 'Two 1° alkyl groups cleave by SN2 giving the SMALLER alkyl iodide; if one group is 3°/benzyl/allyl, SN1 forms 3° R⁺ giving 3° R–I; aryl ethers ALWAYS leave Ar–O intact → Phenol + R–I!',
        formula: '(\\text{CH}_3)_3\\text{C–O–CH}_3 + \\text{HI} \\xrightarrow{\\text{SN1}} (\\text{CH}_3)_3\\text{C–I} + \\text{CH}_3\\text{OH}',
        keyTrap: 'Two top traps: (1) tert-butyl methyl ether + HI yields tert-butyl IODIDE + methanol (SN1!), NOT CH₃I; (2) anisole + HI yields Phenol + CH₃I, NEVER iodobenzene!',
        isHighYield: true,
        readTabSection: 'Module 09',
      },
      {
        id: 'm6-s3',
        title: 'Anisole EAS (+R o/p Directing)',
        shortCue: '–OCH₃ activates the benzene ring strongly (+R > −I), undergoing Br₂ in ethanoic acid without FeBr₃ (90% p-bromoanisole), nitration, and Friedel–Crafts alkylation/acylation cleanly.',
        readTabSection: 'Module 10',
      },
    ],
    pitfalls: [
      'Acid-catalysed dehydration of secondary/tertiary alcohols fails to make ethers because E1 elimination to alkenes dominates completely over SN2 displacement.',
      'In contrast to haloarenes and acyl chlorides, anisole’s low boiling point and absence of H-bonding make ethers miscible with water only when low-mass (like alcohols) yet dramatically more volatile (dimethyl ether bp 248 K vs ethanol 351 K).',
    ],
    prerequisites: ['m1', 'm4'],
    enables: [],
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'O–C–H vs C–O–C Geometry & Bond Length Comparison',
    category: 'Structures',
    latex: '\\angle_{\\text{CH}_3\\text{OH}} = 108.9^\\circ,\\quad \\angle_{\\text{PhOH}} = 109.0^\\circ\\ (d_{\\text{C–O}} = 136\\text{ pm}),\\quad \\angle_{\\text{Me}_2\\text{O}} = 111.7^\\circ',
    variables: 'd(C–O) = 142 pm (methanol), 141 pm (ether), 136 pm (phenol partial double bond)',
    conditions: 'Equilibrium gas/crystal structural parameters for sp³ oxygen compounds',
    trap: 'Dimethyl ether bond angle opens wider than tetrahedral 109.5° (111.7°), whereas methanol closes slightly below 109.5° (108.9°).',
  },
  {
    id: 'mf2',
    name: 'Phenol, Water & Alcohol Acidity Order (pKa)',
    category: 'Acidity',
    latex: '\\text{Picric } (0.38) > p\\text{-NO}_2\\text{PhOH } (7.15) > \\text{PhOH } (10.0) > \\text{MeOH } (15.5) > \\text{H}_2\\text{O } (15.7) > \\text{EtOH } (15.9) > t\\text{-BuOH } (18.0)',
    variables: 'Smaller pKa = stronger Brønsted acid (conjugate base more stabilised)',
    conditions: 'Aqueous dilution at 298 K',
    trap: 'CH₃OH is marginally stronger than H₂O, whereas ALL other 1°/2°/3° aliphatic alcohols are weaker acids than H₂O (so RO⁻ is stronger base than OH⁻).',
  },
  {
    id: 'mf3',
    name: 'Hydroboration–Oxidation of Alkenes',
    category: 'Alcohol Prep',
    latex: '3R\\text{CH}=\\text{CH}_2 + \\frac{1}{2}\\text{B}_2\\text{H}_6 \\xrightarrow{\\text{THF}} (R\\text{CH}_2\\text{CH}_2)_3\\text{B} \\xrightarrow{\\text{H}_2\\text{O}_2,\\ \\text{OH}^-} 3R\\text{CH}_2\\text{CH}_2\\text{OH}',
    variables: 'Boron adds to less sterically hindered alkene carbon; H₂O₂ oxidises C–B with retention',
    conditions: 'Anti-Markovnikov stereospecific SYN addition without carbocation rearrangement',
    trap: 'Notice H₂O₂/OH⁻ replaces B cleanly with –OH at the SAME carbon with zero hydride/methyl shifts.',
  },
  {
    id: 'mf4',
    name: 'Cumene Hydroperoxide Industrial Phenol Route',
    category: 'Phenol Prep',
    latex: '\\text{C}_6\\text{H}_5\\text{CH(CH}_3)_2 + \\text{O}_2 \\xrightarrow{368{-}408\\text{ K}} \\text{Cumene Hydroperoxide} \\xrightarrow{\\text{aq. H}_2\\text{SO}_4} \\text{C}_6\\text{H}_5\\text{OH} + (\\text{CH}_3)_2\\text{CO}',
    variables: 'Cumene = isopropylbenzene (made by Friedel–Crafts benzene + propene)',
    conditions: 'Global #1 commercial synthesis yielding both Phenol and Acetone simultaneously',
    trap: 'Oxidises exclusively at the tertiary benzylic C–H bond to insert O₂ before acid-catalysed phenyl migration.',
  },
  {
    id: 'mf5',
    name: 'Temperature Control in Acid Dehydration of Ethanol',
    category: 'Alcohol Rxns',
    latex: '\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{H}_2\\text{SO}_4,\\ 443\\text{ K}} \\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O},\\qquad 2\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{H}_2\\text{SO}_4,\\ 413\\text{ K}} \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5 + \\text{H}_2\\text{O}',
    variables: 'Higher temp (443 K) favours intramolecular E1/E2 elimination; lower temp (413 K) favours bimolecular SN2 etherification',
    conditions: 'Concentrated H₂SO₄ (or Al₂O₃); works cleanly for etherification ONLY with 1° alcohols',
    trap: 'Temperature selectivity (443 K vs 413 K) works cleanly ONLY for 1° alcohols — 2° and 3° alcohols dehydrate almost purely to alkenes even at milder temperatures (358–440 K).',
  },
  {
    id: 'mf6',
    name: 'Heated Copper (573 K) Oxidation vs Dehydration',
    category: 'Alcohol Rxns',
    latex: '1^\\circ\\ R\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Cu},\\ 573\\text{ K}} R\\text{CHO},\\qquad 2^\\circ\\ \\rightarrow R_2\\text{CO},\\qquad 3^\\circ\\ R_3\\text{COH} \\xrightarrow{\\text{Cu},\\ 573\\text{ K}} \\text{Alkene} + \\text{H}_2\\text{O}',
    variables: 'Cu acts as catalytic dehydrogenation surface when α-H exists',
    conditions: 'Vapour-phase alcohol passed over heated copper at 573 K',
    trap: '3° alcohols have NO α-hydrogen on carbinol carbon → cannot dehydrogenate → dehydrate strictly to alkene!',
  },
  {
    id: 'mf7',
    name: 'Kolbe–Schmitt & Reimer–Tiemann Phenol Reactions',
    category: 'Phenol Rxns',
    latex: '\\text{PhONa} \\xrightarrow{\\text{CO}_2,\\ 400\\text{ K},\\ \\text{H}^+} o\\text{-HO-Ar-COOH},\\qquad \\text{PhOH} \\xrightarrow{\\text{CHCl}_3/\\text{NaOH},\\ \\text{H}^+} o\\text{-HO-Ar-CHO}',
    variables: 'Kolbe electrophile = CO₂; Reimer–Tiemann electrophile = singlet dichlorocarbene (:CCl₂)',
    conditions: 'Basic phenoxide generation converts weak phenol into potent π nucleophile',
    trap: 'Replacing CHCl₃ with CCl₄ in Reimer–Tiemann yields Salicylic Acid instead of Salicylaldehyde!',
  },
  {
    id: 'mf8',
    name: 'Ethanol Fermentation Enzymes (Molasses)',
    category: 'Commercial',
    latex: '\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{Invertase}} \\text{C}_6\\text{H}_{12}\\text{O}_6\\ (\\text{Glu}) + \\text{C}_6\\text{H}_{12}\\text{O}_6\\ (\\text{Fru}) \\xrightarrow{\\text{Zymase}} 4\\text{C}_2\\text{H}_5\\text{OH} + 4\\text{CO}_2',
    variables: 'Anaerobic yeast enzymes Invertase (sucrose hydrolysis) and Zymase (glycolysis/fermentation)',
    conditions: 'Conducted anaerobically (<14% alcohol kills yeast automatically!)',
    trap: 'Air oxidises ethanol further into ethanoic acid via Acetobacter, destroying fermentation taste and yield.',
  },
  {
    id: 'mf9',
    name: 'Hot Concentrated HI Cleavage of Unsymmetrical Ethers',
    category: 'Ethers',
    latex: 'R{-}\\text{O}{-}R^{\\prime} + \\text{HI} \\xrightarrow{\\text{SN2 }(1^\\circ/1^\\circ)} \\text{smaller } R\\text{I} + R^{\\prime}\\text{OH},\\qquad \\text{ArOCH}_3 + \\text{HI} \\rightarrow \\text{ArOH} + \\text{CH}_3\\text{I}',
    variables: 'If either R is 3° or benzylic/allylic, pathway flips to SN1 giving 3° R–I instead of smaller iodide!',
    conditions: 'Concentrated HI heated (excess HI converts aliphatic alcohol cleanly to 2nd R–I; phenol NEVER reacts)',
    trap: 'Anisole + excess HI ALWAYS gives Phenol + CH₃I (never iodobenzene), and tert-butyl methyl ether + HI gives (CH₃)₃CI + CH₃OH!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'cb1',
    sourceModule: 'M2 • Grignard & PCC / KMnO₄',
    targetChapter: 'Aldehydes, Ketones & Carboxylic Acids',
    relationship: 'Direct oxidation and carbon-chain interconversion between C–OH and C=O',
    takeaway: 'NaBH₄/LiAlH₄ and RMgX walk downward from carbonyls to alcohols, while PCC, CrO₃, and KMnO₄ climb back upward selectively.',
  },
  {
    id: 'cb2',
    sourceModule: 'M3 • Phenols vs Carboxylic Acids pKa',
    targetChapter: 'Acid–Base & Equilibrium (Ch 8 / Carboxylics)',
    relationship: 'NaOH vs NaHCO₃ wet-chemical differentiation test',
    takeaway: 'Aliphatic alcohols (<H₂O) fail NaOH; phenols dissolve in NaOH yet fail NaHCO₃; carboxylic acids & picric acid dissolve with brisk CO₂ in NaHCO₃.',
  },
  {
    id: 'cb3',
    sourceModule: 'M4 • Salicylic Acid Acetylation',
    targetChapter: 'Chemistry in Everyday Life / Esters',
    relationship: 'Kolbe reaction produces salicylic acid precursor to Aspirin',
    takeaway: 'Phenol → Kolbe salicylic acid → acetic anhydride gives aspirin (analgesic/antipyretic ester).',
  },
  {
    id: 'cb4',
    sourceModule: 'M5 • Phenol Bromination & Diazonium Coupling',
    targetChapter: 'Amines & Diazonium Salts',
    relationship: 'Phenols undergo azo dye coupling alongside +R electrophilic substitution',
    takeaway: 'Benzenediazonium chloride couples at para position of ice-cold alkaline phenol to give bright orange p-hydroxyazobenzene dye.',
  },
  {
    id: 'cb5',
    sourceModule: 'M6 • Williamson SN2 Pairing Rule',
    targetChapter: 'Haloalkanes & Haloarenes (Ch 15)',
    relationship: 'Practical application of SN2 vs E2 sterics on 1° vs 3° substrates',
    takeaway: 'Always verify that the C–X electrophile in ether synthesis is methyl or 1° while placing tert-butyl bulk safely inside R–O⁻.',
  },
  {
    id: 'cb6',
    sourceModule: 'M4 • Inverted Fermentation Kinetics',
    targetChapter: 'Biomolecules (Carbohydrates)',
    relationship: 'Sucrose hydrolysis to invert sugar prior to zymase ethanol production',
    takeaway: 'Sucrose (+66.5°) cleaves via invertase to equimolar D-(+)-glucose (+52.5°) and D-(−)-fructose (−92.4°), inverting net optical sign.',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M1 • Oxygen Geometry & Bond Angles',
    question: 'Arrange methanol (CH₃OH), phenol (C₆H₅OH), and methoxymethane (CH₃OCH₃) in INCREASING order of C–O–H / C–O–C bond angle:',
    options: [
      'Methoxymethane < Phenol < Methanol',
      'Methanol (108.9°) < Phenol (109.0°) < Methoxymethane (111.7°)',
      'Phenol < Methoxymethane < Methanol',
      'All three share an exact 109.5° tetrahedral angle',
    ],
    correctIndex: 1,
    explanation: 'Methanol compresses below 109.5° to 108.9° due to lone pair repulsion; phenol sits at 109.0° (with short 136 pm C–O partial double bond); dimethyl ether opens out to 111.7° because two methyl groups sterically repel.',
  },
  {
    id: 'mc2',
    topicTag: 'M3 • Alcohol–Water–Phenol Acidity Ladder',
    question: 'Which compound is a STRONGER Brønsted acid than water (pKa 15.7) yet WEAKER than acetic acid (pKa 4.76)?',
    options: [
      'Ethanol (CH₃CH₂OH, pKa 15.9)',
      'tert-Butanol ((CH₃)₃COH, pKa 18.0)',
      'o-Nitrophenol (pKa 7.23) and Phenol (pKa 10.0)',
      '2,4,6-Trinitrophenol (picric acid, pKa 0.38)',
    ],
    correctIndex: 2,
    explanation: 'Phenol (10.0) and mononitrophenols (7.15–8.35) sit squarely between water (15.7) and acetic acid (4.76); ethanol and tert-butanol are weaker acids than water, whereas picric acid (0.38) exceeds acetic acid!',
  },
  {
    id: 'mc3',
    topicTag: 'M4 • Heated Cu at 573 K Selectivity',
    question: 'Passing vapours of 2-methylpropan-2-ol (tert-butyl alcohol) over heated copper at 573 K yields predominantly:',
    options: [
      '2-Methylpropanal',
      'Propanone (acetone)',
      '2-Methylpropene (an alkene, via dehydration)',
      'Di-tert-butyl ether',
    ],
    correctIndex: 2,
    explanation: 'Tertiary alcohols have zero α-hydrogen atoms on the C–OH carbon, so catalytic copper at 573 K cannot dehydrogenate them and instead drives β-dehydration into 2-methylpropene.',
  },
  {
    id: 'mc4',
    topicTag: 'M5 • Reimer–Tiemann Reaction Intermediate',
    question: 'In the Reimer–Tiemann conversion of phenol (CHCl₃ + aq. NaOH) to salicylaldehyde, what is the active attacking electrophile?',
    options: [
      'Formyl cation (HCO⁺)',
      'Neutral dichlorocarbene (:CCl₂)',
      'Trichloromethyl carbanion (CCl₃⁻)',
      'Carbon dioxide (CO₂)',
    ],
    correctIndex: 1,
    explanation: 'Base deprotonates CHCl₃ and eliminates Cl⁻ to generate neutral electron-deficient singlet dichlorocarbene (:CCl₂), which attacks the electron-rich ortho position of phenoxide.',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • Williamson Pairing & Hot HI Ether Cleavage',
    question: 'Heating tert-butyl methyl ether ((CH₃)₃C–O–CH₃) with 1 equivalent of concentrated HI yields:',
    options: [
      'tert-Butyl alcohol + Methyl iodide (via SN2)',
      'tert-Butyl iodide + Methanol (via SN1)',
      'Isobutylene + Methanoic acid',
      'No reaction occurs at the C–O bond',
    ],
    correctIndex: 1,
    explanation: 'Protonated tert-butyl methyl ether undergoes rapid C–O cleavage via SN1 to yield the highly stable 3° carbocation (CH₃)₃C⁺ (leaving CH₃OH cleanly), which immediately traps I⁻ to form tert-butyl iodide!',
  },
];
