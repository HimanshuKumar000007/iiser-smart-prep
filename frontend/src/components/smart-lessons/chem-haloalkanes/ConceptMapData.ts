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
  iconName: 'layers' | 'wrench' | 'gauge' | 'split' | 'flame' | 'alert';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH15_MODULES (0..9)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'CXBondAndPrepVisualizer'
    | 'SN1vsSN2AndPolarimetryVisualizer'
    | 'GrignardAndHaloareneVisualizer'
    | 'PolyhalogenToxicityVisualizer';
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
    title: 'Stream A: Classification, C–X Bond Nature, Preparations & Physical Trends',
    shortDesc: 'sp³ vs sp² halides, CH₃Cl > CH₃F dipole paradox, Darzens/Finkelstein/Swarts/Sandmeyer routes, and p-dichlorobenzene crystal symmetry',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: SN1/SN2, Stereochemistry, Haloarene SNAr & Polyhalogens',
    shortDesc: 'Inversion vs racemisation, KCN/AgCN ambident selectivity, Zaitsev & Grignard traps, −NO₂ o/p SNAr activation, CHCl₃/Freon-12/DDT',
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
    title: 'Classification, Nomenclature & Nature of the C–X Bond',
    shortTitle: 'Class & C–X Bond',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Foundations & Preparations',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-sky-300',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 0,
    keyFormula: '\\mu(\\text{CH}_3\\text{Cl}) = 1.860\\text{ D} > \\mu(\\text{CH}_3\\text{F}) = 1.847\\text{ D};\\quad \\text{C–X Strength: C–F} > \\text{C–Cl} > \\text{C–Br} > \\text{C–I}',
    description:
      'Classifies sp³-bonded (alkyl, allylic, benzylic, geminal/vicinal dihalides) vs sp²-bonded (vinylic, aryl) halides and quantifies bond length, bond enthalpy, and the classic methyl chloride > methyl fluoride dipole moment paradox.',
    visualizerKey: 'CXBondAndPrepVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'sp³ vs sp² Halide Frameworks',
        shortCue: 'Allylic/benzylic X sits on sp³ C next to C=C or benzene; vinylic/aryl X attaches directly to sp² C (far less reactive!).',
        readTabSection: 'Module 01',
      },
      {
        id: 'm1-s2',
        title: 'Geminal vs Vicinal Dihalides',
        shortCue: 'Geminal (ethylidene chloride, CH₃CHCl₂) carries two halogens on the SAME carbon; vicinal (ethylene dichloride, ClCH₂CH₂Cl) on ADJACENT carbons.',
        isHighYield: true,
        readTabSection: 'Module 01',
      },
      {
        id: 'm1-s3',
        title: 'C–X Bond Polarity & CH₃Cl > CH₃F Dipole Surprise',
        shortCue: 'Although F is more electronegative (larger q), the much longer C–Cl bond (178 pm vs 139 pm) makes μ = q·d slightly larger in CH₃Cl!',
        formula: '\\mu = q \\times d:\\quad \\text{CH}_3\\text{Cl } (1.860\\text{ D}) > \\text{CH}_3\\text{F } (1.847\\text{ D}) > \\text{CH}_3\\text{Br } (1.830\\text{ D}) > \\text{CH}_3\\text{I } (1.636\\text{ D})',
        keyTrap: 'Never rank dipole moment strictly by halogen electronegativity: CH₃Cl tops CH₃F!',
        isHighYield: true,
        readTabSection: 'Module 02',
      },
      {
        id: 'm1-s4',
        title: 'Leaving Group & C–X Enthalpy Trend',
        shortCue: 'Moving down Group 17 increases atomic radius → weaker overlap → C–I (234 kJ/mol, 214 pm) cleaves far faster than C–F (452 kJ/mol, 139 pm).',
        formula: '\\text{Reactivity / LG ability: } \\text{R–I} > \\text{R–Br} > \\text{R–Cl} \\gg \\text{R–F}',
        readTabSection: 'Module 02',
      },
    ],
    pitfalls: [
      'Confusing benzyl chloride (C₆H₅–CH₂Cl, sp³ side-chain C, fast SN1/SN2) with chlorobenzene (C₆H₅–Cl, sp² ring C, unreactive toward mild AgNO₃/OH⁻).',
      'Gem-dihalides hydrolyse with aq. KOH to carbonyls (aldehydes/ketones), whereas vic-dihalides give 1,2-diols or alkenes with Zn/MeOH.',
    ],
    prerequisites: [],
    enables: ['m2', 'm3', 'm4'],
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Preparations of Haloalkanes & Haloarenes (Darzens, Finkelstein, Swarts, Sandmeyer)',
    shortTitle: 'Preparations & Name Rxns',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Foundations & Preparations',
    streamColor: '#38BDF8',
    iconName: 'wrench',
    accentHex: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'rgba(14, 165, 233, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: 'R\\text{OH} + \\text{SOCl}_2 \\rightarrow R\\text{Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow,\\qquad R\\text{X} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} R\\text{I} + \\text{NaX}\\downarrow',
    description:
      'Covers conversion of alcohols (HX/ZnCl₂, PX₃, PCl₅, SOCl₂), radical/electrophilic hydrocarbon routes, Finkelstein & Swarts halogen exchange, and electrophilic or Sandmeyer diazonium syntheses of haloarenes.',
    visualizerKey: 'CXBondAndPrepVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Darzens Thionyl Chloride (SOCl₂) & Lucas Route',
        shortCue: 'SOCl₂ is preferred for R–Cl because both coproducts (SO₂ and HCl) escape as gases; anhydrous ZnCl₂ catalyst is unneeded for 3° alcohols with conc. HCl.',
        formula: '\\text{Lucas Rate with HX: } 3^\\circ \\text{ alcohol} > 2^\\circ \\text{ alcohol} > 1^\\circ \\text{ alcohol}',
        keyTrap: 'Alcohol + HX (SN1/SN2 on R–OH₂⁺) undergoes carbocation rearrangement, whereas SOCl₂ / PX₃ cleanly preserves the skeleton.',
        isHighYield: true,
        readTabSection: 'Module 03',
      },
      {
        id: 'm2-s2',
        title: 'Finkelstein (I⁻ Exchange) & Swarts (F⁻ Exchange)',
        shortCue: 'Finkelstein precipitates NaCl/NaBr in dry acetone to drive R–I formation; Swarts heats R–Br/Cl with AgF, Hg₂F₂, CoF₂, or SbF₃ to make R–F.',
        formula: 'R\\text{–Cl} + \\text{NaI} \\xrightarrow{\\text{acetone}} R\\text{–I} + \\text{NaCl}\\downarrow',
        isHighYield: true,
        readTabSection: 'Module 03',
      },
      {
        id: 'm2-s3',
        title: 'Haloarenes: Electrophilic Halogenation & Sandmeyer',
        shortCue: 'Dark ArH + Cl₂/Fe gives o/p halides; cold (273–278 K) diazonium ArN₂⁺Cl⁻ + CuCl/CuBr (Sandmeyer) or warm KI (no Cu⁺!) yields pure Ar–X.',
        formula: '\\text{ArNH}_2 \\xrightarrow{\\text{NaNO}_2/\\text{HCl},\\ 273{-}278\\text{ K}} \\text{ArN}_2^+\\text{Cl}^- \\xrightarrow{\\text{Cu}_2\\text{Cl}_2 / \\text{HCl}} \\text{ArCl} + \\text{N}_2\\uparrow',
        keyTrap: 'Aryl iodides NEVER require a copper salt catalyst — simply shaking diazonium salt with aqueous KI yields Ar–I!',
        isHighYield: true,
        readTabSection: 'Module 04',
      },
    ],
    pitfalls: [
      'Electrophilic iodination of benzene (ArH + I₂) is reversible unless an oxidising acid (HNO₃ or HIO₃) removes HI.',
      'Free-radical halogenation of alkanes gives isomeric mixtures that are hard to separate; it is unsuitable when a single pure monohaloalkane is needed.',
    ],
    prerequisites: ['m1'],
    enables: ['m4', 'm5'],
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Physical Properties: Boiling Points, Dichlorobenzene Symmetry & Density',
    shortTitle: 'Physical Trends & Symmetry',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Foundations & Preparations',
    streamColor: '#38BDF8',
    iconName: 'gauge',
    accentHex: '#2DD4BF',
    accentBg: 'rgba(45, 212, 191, 0.14)',
    textColor: 'text-teal-300',
    borderColor: 'rgba(45, 212, 191, 0.35)',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 3,
    keyFormula: '\\text{bp: } R\\text{I} > R\\text{Br} > R\\text{Cl} > R\\text{F},\\qquad \\text{mp: } p\\text{-C}_6\\text{H}_4\\text{Cl}_2\\ (323\\text{ K}) \\gg o\\text{-}\\ (256\\text{ K}) > m\\text{-}\\ (249\\text{ K})',
    description:
      'Relates van der Waals surface area, branching, crystal lattice packing in isomeric dichlorobenzenes, water insolubility despite dipole polarity, and densities above 1 g/cm³ for polyhaloalkanes.',
    visualizerKey: 'CXBondAndPrepVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Molecular Mass & Branching Effects on bp',
        shortCue: 'Larger halogen mass/electrons raise dispersion forces (bp RI > RBr > RCl > RF); branching lowers surface contact (bp 1-bromobutane > 2-bromobutane > tert-butyl bromide).',
        readTabSection: 'Module 04',
      },
      {
        id: 'm3-s2',
        title: 'para-Dichlorobenzene Melting-Point Jump',
        shortCue: 'While o, m, p-dichlorobenzenes share similar boiling points (446–453 K), symmetric p-dichlorobenzene packs tightly into crystals, raising its melting point by ~70 K!',
        isHighYield: true,
        readTabSection: 'Module 04',
      },
      {
        id: 'm3-s3',
        title: 'Water Insolubility & Sinking Polyhalides',
        shortCue: 'Polar R–X cannot disrupt strong H₂O–H₂O hydrogen bonds cleanly; CH₂Cl₂, CHCl₃, CCl₄, and polybromo/iodo derivatives are denser than water.',
        keyTrap: 'Monochloroalkanes (CₙH₂ₙ₊₁Cl) actually FLOAT on water (density < 1 g/mL), whereas R–Br, R–I, and polychloromethanes SINK!',
        readTabSection: 'Module 04',
      },
    ],
    pitfalls: [
      'Students confuse dipole order (o-dichlorobenzene highest μ ≈ 2.5 D, p-dichlorobenzene μ = 0) with melting point order (p-highest due to solid lattice packing symmetry!).',
    ],
    prerequisites: ['m1'],
    enables: ['m6'],
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'SN1 vs SN2 Kinetics, Ambident Nucleophiles & Optical Stereochemistry',
    shortTitle: 'SN1/SN2 & Stereochem',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Reactions, Haloarenes & Polyhalogens',
    streamColor: '#A855F7',
    iconName: 'split',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'rgba(168, 85, 247, 0.35)',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 4,
    keyFormula: '[\\alpha] = \\frac{\\alpha_{\\text{obs}}}{l \\cdot c},\\qquad r_{\\text{SN2}} = k[R\\text{X}][\\text{Nu}^-],\\quad r_{\\text{SN1}} = k[R\\text{X}]',
    description:
      'Contrasts concerted backside SN2 inversion vs stepwise carbocation SN1 racemisation, resolves KCN/AgCN and KNO₂/AgNO₂ ambident regioselectivity, and computes specific rotation [α] and enantiomeric excess.',
    visualizerKey: 'SN1vsSN2AndPolarimetryVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'SN2 vs SN1 Reactivity Order',
        shortCue: 'Sterics govern SN2 (CH₃X > 1° > 2° >> 3°); carbocation stability governs SN1 (benzylic/allylic & 3° > 2° >> 1°). Both are boosted by allylic/benzylic π delocalisation!',
        formula: '\\text{SN2: } 1^\\circ > 2^\\circ > 3^\\circ;\\qquad \\text{SN1: } 3^\\circ > 2^\\circ > 1^\\circ',
        isHighYield: true,
        readTabSection: 'Module 05',
      },
      {
        id: 'm4-s2',
        title: 'Ambident Nucleophiles: KCN vs AgCN & KNO₂ vs AgNO₂',
        shortCue: 'Ionic KCN/KNO₂ expose negative C/O atoms → R–CN (nitrile) & R–ONO (alkyl nitrite); covalent AgCN/AgNO₂ block C/O and force lone-pair N attack → R–NC (isonitrile) & R–NO₂.',
        keyTrap: 'Memorise cleanly: KCN → –CN, AgCN → –NC; KNO₂ → –ONO, AgNO₂ → –NO₂.',
        isHighYield: true,
        readTabSection: 'Module 05',
      },
      {
        id: 'm4-s3',
        title: 'Chirality, Walden Inversion & Racemisation',
        shortCue: 'SN2 proceeds with 100% inversion of configuration (umbrella flip); SN1 forms a planar sp² carbocation attacked on both faces → racemisation ((±) optically inactive mixture).',
        formula: '\\%\\text{ee} = \\frac{|\\alpha_{\\text{mix}}|}{\\alpha_{\\text{pure}}} \\times 100\\%',
        keyTrap: 'If two identical groups or a symmetry plane exist (meso compound), the molecule is achiral even with asymmetric carbons!',
        isHighYield: true,
        readTabSection: 'Module 06',
      },
    ],
    pitfalls: [
      'A change in Cahn–Ingold–Prelog R/S descriptor can occur WITHOUT inversion (or inversion can retain the same letter R→R) if the incoming nucleophile changes group priorities!',
      'Bridgehead halides (like 1-bromobicyclo[2.2.2]octane) undergo NEITHER SN2 (cage blocks backside) NOR SN1 (ring strain prevents planar bridgehead carbocation).',
    ],
    prerequisites: ['m1', 'm2'],
    enables: ['m5'],
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Zaitsev Eliminations, Grignard Reagents & Haloarene SNAr / EAS',
    shortTitle: 'Elimination, Grignard & ArX',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Reactions, Haloarenes & Polyhalogens',
    streamColor: '#A855F7',
    iconName: 'flame',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 6,
    keyFormula: 'R\\text{MgX} + \\text{H}_2\\text{O} \\xrightarrow{\\text{quench}} R\\text{H} + \\text{Mg(OH)X},\\qquad \\text{ArCl} + \\text{NaOH} \\xrightarrow{623\\text{ K},\\ 300\\text{ atm}} \\text{ArOH}',
    description:
      'Covers β-elimination (Zaitsev vs bulky-base Hofmann competition with SN2), moisture-sensitive Grignard (R–Mg–X) & Wurtz–Fittig couplings, why haloarenes resist mild nucleophilic displacement, and o/p −NO₂ SNAr activation.',
    visualizerKey: 'GrignardAndHaloareneVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Zaitsev Dehydrohalogenation (alc. KOH)',
        shortCue: 'Warm alcoholic KOH removes β-H + X⁻ favouring the more alkyl-substituted (more hyperconjugated) alkene; bulky tert-butoxide reverses to less-hindered Hofmann alkene.',
        readTabSection: 'Module 07',
      },
      {
        id: 'm5-s2',
        title: 'Grignard C(δ⁻)–Mg(δ⁺)X & Wurtz–Fittig Coupling',
        shortCue: 'Prepared in dry ether; R–MgX is so strongly basic that trace H₂O, ROH, or NH₃ immediately protonates it to R–H alkane! Ar–X + R–X + Na gives Ar–R (Wurtz–Fittig).',
        formula: 'R\\text{X} + \\text{Mg} \\xrightarrow{\\text{dry ether}} R\\text{MgX} \\xrightarrow{\\text{HA (any acidic H)}} R\\text{H} + \\text{MgAX}',
        keyTrap: 'Always exclude every trace of moisture when handling RMgX — even atmospheric water converts it irreversibly to hydrocarbon.',
        isHighYield: true,
        readTabSection: 'Module 07',
      },
      {
        id: 'm5-s3',
        title: 'Why Haloarenes Resist Mild Nucleophilic Substitution',
        shortCue: '(1) +R lone-pair donation gives partial C=Cl double bond (169 pm vs 177 pm), (2) sp² carbon holds bonding e⁻ tightly, (3) phenyl cation instability, (4) π–Nu repulsion.',
        isHighYield: true,
        readTabSection: 'Module 08',
      },
      {
        id: 'm5-s4',
        title: 'SNAr Activation by o/p −NO₂ & o/p-Directing EAS',
        shortCue: 'One p-NO₂ lowers hydrolysis temp from 623 K to 443 K; two o,p-(NO₂)₂ drops to 368 K; three o,o,p-(NO₂)₃ (picryl chloride) hydrolyses in warm H₂O! Meta-NO₂ gives NO resonance boost.',
        keyTrap: 'On haloarenes, halogen itself still directs electrophilic substitution (EAS: nitration, FC acylation) ORTHO/PARA while weakening ring reactivity (−I > +R)!',
        isHighYield: true,
        readTabSection: 'Module 08',
      },
    ],
    pitfalls: [
      'Comparing Dow process (623 K, 300 atm for PhCl) vs 3-nitrochlorobenzene (almost zero resonance activation from meta −NO₂) vs 2,4,6-trinitrochlorobenzene (hydrolyses with warm water alone).',
      'Strong base + 3° R–X (e.g. CH₃CH₂O⁻ + (CH₃)₃CBr) gives almost pure E2 elimination (2-methylpropene), whereas 1° CH₃CH₂Br + (CH₃)₃CO⁻ gives the Williamson ether or E2 depending on sterics.',
    ],
    prerequisites: ['m2', 'm4'],
    enables: ['m6'],
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Polyhalogen Compounds: CH₂Cl₂, CHCl₃, CHI₃, CCl₄, Freons & DDT',
    shortTitle: 'Polyhalogens, Freons & DDT',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Reactions, Haloarenes & Polyhalogens',
    streamColor: '#A855F7',
    iconName: 'alert',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 8,
    keyFormula: '2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{\\text{light}} 2\\text{COCl}_2\\ (\\text{phosgene}) + 2\\text{HCl},\\qquad \\text{Cl}^\\bullet + \\text{O}_3 \\rightarrow \\text{ClO}^\\bullet + \\text{O}_2',
    description:
      'Summarises industrial uses and environmental hazards of halomethanes (CHCl₃ amber-bottle/1% EtOH phosgene guard, CHI₃ I₂ antiseptic action, CCl₄ liver toxicity), Swarts synthesis & stratospheric ozone catalysis of Freon-12, and DDT bioaccumulation.',
    visualizerKey: 'PolyhalogenToxicityVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Chloroform Storage: Dark Bottle + 1% Ethanol Guard',
        shortCue: 'Light + O₂ oxidises CHCl₃ into toxic phosgene gas (COCl₂); storing filled to brim in dark bottles excludes O₂/UV, while 1% EtOH traps traces into safe diethyl carbonate.',
        formula: '\\text{COCl}_2 + 2\\text{C}_2\\text{H}_5\\text{OH} \\rightarrow \\text{CO(OC}_2\\text{H}_5)_2 + 2\\text{HCl}',
        isHighYield: true,
        readTabSection: 'Module 09',
      },
      {
        id: 'm6-s2',
        title: 'Dichloromethane, Iodoform & Carbon Tetrachloride',
        shortCue: 'CH₂Cl₂ serves as paint remover/propellant (CNS/corneal toxicity); CHI₃ yellow antiseptic owes action to slow liberation of free I₂; CCl₄ damages liver cells and forms phosgene in steam fires.',
        readTabSection: 'Module 09',
      },
      {
        id: 'm6-s3',
        title: 'Freon-12 (CCl₂F₂) & Stratospheric Cl• Ozone Chain',
        shortCue: 'Made via Swarts fluorination (3 CCl₄ + 2 SbF₃ → 3 CCl₂F₂ + 2 SbCl₃); UV radiation homolyses C–Cl in the stratosphere generating catalytic Cl• radicals that destroy thousands of O₃ molecules.',
        formula: '\\text{CCl}_2\\text{F}_2 \\xrightarrow{h\\nu} \\text{Cl}^\\bullet + \\dot{\\text{C}}\\text{ClF}_2;\\qquad \\text{Cl}^\\bullet + \\text{O}_3 \\rightarrow \\text{ClO}^\\bullet + \\text{O}_2',
        isHighYield: true,
        readTabSection: 'Module 10',
      },
      {
        id: 'm6-s4',
        title: 'DDT Structure, Persistence & Biomagnification',
        shortCue: '2,2-Bis(p-chlorophenyl)-1,1,1-trichloroethane (organochlorine insecticide) is non-biodegradable and lipophilic, concentrating exponentially up trophic food webs.',
        readTabSection: 'Module 10',
      },
    ],
    pitfalls: [
      'Iodoform antiseptic activity does NOT come from CHI₃ directly — it is specifically due to the free I₂ liberated upon contact with wound moisture/skin.',
      'Freon-12 undergoes UV homolysis at the WEAKER C–Cl bond (not C–F!), initiating the stratospheric Cl• catalytic ozone depletion chain.',
    ],
    prerequisites: ['m3', 'm5'],
    enables: [],
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Methyl Halide Dipole Moment Trend',
    category: 'C–X Bond',
    latex: '\\mu(\\text{CH}_3\\text{Cl}) = 1.860\\text{ D} > \\mu(\\text{CH}_3\\text{F}) = 1.847\\text{ D} > \\mu(\\text{CH}_3\\text{Br}) > \\mu(\\text{CH}_3\\text{I})',
    variables: 'μ = q · d (partial charge q times bond length d)',
    conditions: 'Gas-phase / standard molecular dipole ordering across halomethanes',
    trap: 'Students incorrectly put CH₃F first because F is most electronegative; larger C–Cl bond distance (178 vs 139 pm) reverses the top pair.',
  },
  {
    id: 'mf2',
    name: 'Darzens Chlorination of Alcohols',
    category: 'Preparations',
    latex: 'R{-}\\text{OH} + \\text{SOCl}_2 \\xrightarrow{\\text{pyridine / }\\Delta} R{-}\\text{Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow',
    variables: 'SO₂ and HCl are gaseous byproducts',
    conditions: 'Cleanest laboratory conversion of R–OH to R–Cl without distillation contamination',
    trap: 'With pyridine present, mechanism flips from SNi (retention) to SN2 (inversion)!',
  },
  {
    id: 'mf3',
    name: 'Finkelstein & Swarts Halogen Exchange',
    category: 'Preparations',
    latex: 'R\\text{Cl/Br} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} R\\text{I} + \\text{NaX}\\downarrow,\\qquad R\\text{Cl/Br} + \\text{AgF} \\xrightarrow{\\Delta} R\\text{F} + \\text{AgX}\\downarrow',
    variables: 'Finkelstein (dry acetone precipitates NaCl/NaBr); Swarts (AgF, Hg₂F₂, CoF₂, or SbF₃)',
    conditions: 'Le Chatelier precipitation shift pulls otherwise sluggish halogen exchanges to completion',
    trap: 'Remember acetone dissolves NaI (covalent-like lattice solvation) while NaCl and NaBr remain insoluble precipitates.',
  },
  {
    id: 'mf4',
    name: 'Sandmeyer Diazonium Synthesis of Haloarenes',
    category: 'Preparations',
    latex: '\\text{ArNH}_2 \\xrightarrow{\\text{NaNO}_2 + \\text{HCl},\\ 273{-}278\\text{ K}} \\text{ArN}_2^+\\text{Cl}^- \\xrightarrow{\\text{CuCl/HCl or KI}} \\text{ArX} + \\text{N}_2\\uparrow',
    variables: 'ArN₂⁺ = benzenediazonium cation stable strictly at 0–5 °C',
    conditions: 'CuCl/CuBr needed for ArCl/ArBr; warm aqueous KI gives ArI directly without Cu⁺',
    trap: 'Exceeding 278 K during diazotisation hydrolyses ArN₂⁺ to phenol (Ar–OH)!',
  },
  {
    id: 'mf5',
    name: 'SN2 vs SN1 Rate Laws & Stereochemistry',
    category: 'Mechanisms',
    latex: 'r_{\\text{SN2}} = k[R\\text{X}][\\text{Nu}^-]\\ (\\text{Inversion}),\\qquad r_{\\text{SN1}} = k[R\\text{X}]\\ (\\text{Racemisation})',
    variables: '[RX] = substrate concentration; [Nu⁻] = nucleophile concentration',
    conditions: 'SN2: 1°/CH₃, polar aprotic; SN1: 3°/allyl/benzyl, polar protic',
    trap: 'Doubling [Nu⁻] doubles SN2 rate cleanly, whereas doubling [Nu⁻] has ZERO effect on SN1 rate.',
  },
  {
    id: 'mf6',
    name: 'Specific Optical Rotation & % Enantiomeric Excess',
    category: 'Stereochemistry',
    latex: '[\\alpha]_D^T = \\frac{\\alpha_{\\text{obs}}}{l \\cdot c},\\qquad \\%\\text{ee} = \\frac{|[\\alpha]_{\\text{mix}}|}{|[\\alpha]_{\\text{pure}}|} \\times 100\\%',
    variables: 'l = polarimeter tube path length in DECIMETRES (dm); c = concentration in g mL⁻¹',
    conditions: 'Unit conversions are critical (10 cm = 1 dm!)',
    trap: 'Students almost always plug length in cm instead of dm, causing a 10× calculation error!',
  },
  {
    id: 'mf7',
    name: 'Ambident Nucleophile Selectivity (KCN vs AgCN)',
    category: 'Mechanisms',
    latex: 'R\\text{X} + \\text{KCN} \\rightarrow R{-}\\text{CN},\\qquad R\\text{X} + \\text{AgCN} \\rightarrow R{-}\\text{NC}',
    variables: 'KNO₂ yields R–O–N=O (nitrite), whereas AgNO₂ yields R–NO₂ (nitroalkane)',
    conditions: 'Ionic K⁺ salts free the negatively charged donor; covalent Ag⁺ coordinates through the softer/anionic end forcing nitrogen lone-pair attack',
    trap: 'Never mix up KCN vs AgCN or KNO₂ vs AgNO₂ — IUPAC asks this exact reagent-pair contrast frequently.',
  },
  {
    id: 'mf8',
    name: 'Chloroform Oxidation & Ethanol Preservation',
    category: 'Polyhalogens',
    latex: '2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{h\\nu} 2\\text{COCl}_2 + 2\\text{HCl},\\qquad \\text{COCl}_2 + 2\\text{C}_2\\text{H}_5\\text{OH} \\rightarrow (\\text{C}_2\\text{H}_5\\text{O})_2\\text{CO} + 2\\text{HCl}',
    variables: 'COCl₂ = highly toxic carbonyl chloride (phosgene); diethyl carbonate = non-toxic ester trap',
    conditions: 'Occurs whenever CHCl₃ meets sunlight + atmospheric oxygen',
    trap: 'Dark amber bottles stop light, filling to the brim excludes O₂, and 1% ethanol neutralises any trace phosgene formed.',
  },
  {
    id: 'mf9',
    name: 'Stratospheric Catalytic Ozone Destruction by Freon-12',
    category: 'Polyhalogens',
    latex: '\\text{CF}_2\\text{Cl}_2 \\xrightarrow{h\\nu} \\text{Cl}^\\bullet + \\dot{\\text{C}}\\text{F}_2\\text{Cl},\\qquad \\text{Cl}^\\bullet + \\text{O}_3 \\rightarrow \\text{ClO}^\\bullet + \\text{O}_2 \\xrightarrow{\\text{O}} \\text{Cl}^\\bullet + 2\\text{O}_2',
    variables: 'Cl• radical is regenerated intact every catalytic cycle',
    conditions: 'Stratospheric UV-C cleavage of C–Cl bond',
    trap: 'One single Cl• radical catalyses breakdown of tens of thousands of O₃ molecules without being consumed.',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'cb1',
    sourceModule: 'M1–M2 • C–X Polarity & Syntheses',
    targetChapter: 'Hydrocarbons (Ch 14)',
    relationship: 'Turns alkenes/alkanes/arenes into versatile R–X electrophiles',
    takeaway: 'Markovnikov HX, Kharasch peroxide HBr, and Sandmeyer diazonium routes generate every alkyl and aryl halide starting block.',
  },
  {
    id: 'cb2',
    sourceModule: 'M4 • SN1/SN2 + Ambident Nu⁻',
    targetChapter: 'Alcohols, Phenols & Ethers',
    relationship: 'Williamson ether synthesis & alcohol displacement follow identical SN2 rules',
    takeaway: 'Never run Williamson synthesis with a 3° alkyl halide + strong alkoxide — E2 elimination wins overwhelmingly over SN2!',
  },
  {
    id: 'cb3',
    sourceModule: 'M4 • Optical Activity & % ee',
    targetChapter: 'Biomolecules (Ch 19)',
    relationship: 'Chiral D/L sugars & L-amino acids use identical polarimetry & stereocenter logic',
    takeaway: 'Asymmetric carbons, meso symmetry planes, enantiomers, and specific rotation [α] underpin carbohydrate and amino acid structure.',
  },
  {
    id: 'cb4',
    sourceModule: 'M5 • Grignard R–MgX Nucleophiles',
    targetChapter: 'Aldehydes, Ketones & Carboxylic Acids',
    relationship: 'Carbon–carbon bond construction with CO₂, HCHO, RCHO, RCOR',
    takeaway: 'RMgX attacks C=O to deliver 1°, 2°, 3° alcohols and reacts with CO₂ (dry ice) to build carboxylic acids with +1 carbon.',
  },
  {
    id: 'cb5',
    sourceModule: 'M5 • Haloarene o/p EAS & SNAr',
    targetChapter: 'Amines & Diazonium Chemistry',
    relationship: 'Diazotisation bridges Ar–NH₂ directly to Ar–Cl, Ar–Br, Ar–I & Ar–OH',
    takeaway: 'Sandmeyer chemistry turns nitro/aniline precursors into substituted haloarenes that direct subsequent EAS reactions o/p.',
  },
  {
    id: 'cb6',
    sourceModule: 'M6 • Freons & DDT Environmental Impact',
    targetChapter: 'Environmental & Atmospheric Chemistry',
    relationship: 'Radical Cl• ozone cycles & persistent organochlorines',
    takeaway: 'Contrast inert lower-atmosphere utility of CCl₂F₂ and high toxicity/bioaccumulation of DDT against green refrigerant replacements.',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M1 • Methyl Halide Dipole Moment Order',
    question: 'Arrange CH₃F, CH₃Cl, CH₃Br, and CH₃I in DECREASING order of dipole moment (μ):',
    options: [
      'CH₃F > CH₃Cl > CH₃Br > CH₃I',
      'CH₃Cl > CH₃F > CH₃Br > CH₃I',
      'CH₃I > CH₃Br > CH₃Cl > CH₃F',
      'CH₃F = CH₃Cl > CH₃Br > CH₃I',
    ],
    correctIndex: 1,
    explanation: 'Although F is more electronegative than Cl, the substantially longer C–Cl bond length (178 pm vs 139 pm) gives CH₃Cl (1.860 D) a slightly higher dipole moment (μ = q·d) than CH₃F (1.847 D).',
  },
  {
    id: 'mc2',
    topicTag: 'M3 • Dichlorobenzene Melting Point Trend',
    question: 'Among o-, m-, and p-dichlorobenzene, which isomer shows the HIGHEST melting point and why?',
    options: [
      'o-Dichlorobenzene because it has the largest molecular dipole moment',
      'm-Dichlorobenzene because of asymmetric steric relief',
      'p-Dichlorobenzene because its linear symmetry allows tighter crystal lattice packing',
      'All three melt at virtually identical temperatures (within 2 K)',
    ],
    correctIndex: 2,
    explanation: 'Symmetrical para-dichlorobenzene (mp 323 K) packs far more efficiently into a crystalline lattice than ortho- (256 K) or meta- (249 K), even though all three boil within 446–453 K.',
  },
  {
    id: 'mc3',
    topicTag: 'M4 • SN2 vs SN1 Substrate Ordering & Ambident Attack',
    question: 'Treating 1-bromopropane cleanly with alcoholic AgCN yields predominantly:',
    options: [
      'Butanenitrile (CH₃CH₂CH₂CN) via SN1 ionic attack',
      'Propyl isocyanide (CH₃CH₂CH₂NC) because AgCN is largely covalent so the N lone pair attacks',
      'Propene exclusively via E1 elimination',
      'Propan-1-ol by silver-catalysed hydrolysis',
    ],
    correctIndex: 1,
    explanation: 'AgCN is predominantly covalent in nature (Ag–C≡N), keeping carbon bound to Ag so nucleophilic attack proceeds through the nitrogen lone pair to form the isocyanide (carbylamine, R–NC).',
  },
  {
    id: 'mc4',
    topicTag: 'M5 • SNAr Activation of Chlorobenzene by −NO₂',
    question: 'Which nitrochlorobenzene undergoes nucleophilic substitution with warm aqueous OH⁻ MOST rapidly?',
    options: [
      'm-Nitrochlorobenzene (3-nitrochlorobenzene)',
      'Chlorobenzene without substituents',
      '2,4,6-Trinitrochlorobenzene (picryl chloride)',
      'p-Methylchlorobenzene',
    ],
    correctIndex: 2,
    explanation: 'Three electron-withdrawing −NO₂ groups placed at all ortho and para positions (2,4,6) intensely delocalise the negative charge of the Meisenheimer anionic intermediate, making warm water alone sufficient to form picric acid!',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • Chloroform Storage Chemistry',
    question: 'Why is 1% ethanol commonly added to commercial chloroform (CHCl₃) stored in dark amber bottles?',
    options: [
      'To catalyse gentle conversion of CHCl₃ into antiseptic CHI₃',
      'To convert traces of lethal phosgene (COCl₂) formed by O₂/light into harmless diethyl carbonate',
      'To increase chloroform’s boiling point above 373 K',
      'To act as an acid catalyst for SN1 ionisation of C–Cl bonds',
    ],
    correctIndex: 1,
    explanation: 'Any trace phosgene (COCl₂) generated if light and air contact CHCl₃ reacts instantaneously with ethanol: COCl₂ + 2 C₂H₅OH → CO(OC₂H₅)₂ (non-toxic diethyl carbonate) + 2 HCl.',
  },
];
