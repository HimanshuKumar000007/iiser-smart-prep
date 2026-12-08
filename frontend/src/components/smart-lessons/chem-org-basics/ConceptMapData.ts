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
  iconName: 'layers' | 'atom' | 'tag' | 'branch' | 'filter' | 'flask';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH13_MODULES (0..11)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'HybridisationAndIhdVisualizer'
    | 'IsomerismAndElectronicEffectsVisualizer'
    | 'PurificationAndChromatographyVisualizer'
    | 'QualitativeAndQuantitativeAnalysisVisualizer';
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
    title: 'Stream A: Tetravalence, Classification, IUPAC Naming & Isomerism',
    shortDesc: 'sp³/sp²/sp shapes & %s, bond-line/IHD, functional priority hierarchy, structural & stereo isomerism',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Reaction Mechanisms, Purification & Elemental Analysis',
    shortDesc: 'Homolytic/heterolytic fission, +I/+R/+H stability, distillation & TLC Rf, Lassaigne & Liebig/Dumas/Kjeldahl',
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
    title: 'Tetravalence of Carbon, Structural Formats & IHD',
    shortTitle: 'Tetravalence & IHD',
    streamId: 'stream-a',
    streamTitle: 'Structure, Naming & Isomerism',
    streamColor: '#38BDF8',
    iconName: 'atom',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'border-cyan-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 0,
    keyFormula: '\\mathrm{IHD} = C + 1 - \\frac{H + X - N}{2}, \\qquad \\%s:\\;sp\\,(50\\%) > sp^2\\,(33.3\\%) > sp^3\\,(25\\%)',
    description:
      'Connects carbon catenation & hybridisation (%s vs electronegativity & bond length) with condensed/bond-line/3D wedge-dash formulas and Index of Hydrogen Deficiency.',
    visualizerKey: 'HybridisationAndIhdVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Hybridisation vs %s, EN & Bond Lengths',
        shortCue: 'Higher % s-character pulls electrons closer to nucleus: sp C (EN 3.29) is acidic in HC≡CH and forms shortest C–H/C–C bonds!',
        isHighYield: true,
      },
      {
        id: 'm1-s2',
        title: 'σ & π Bond Counting & Representations',
        shortCue: 'Every single bond = 1σ; double = 1σ+1π; triple = 1σ+2π; read skeletal bond-line vertices carefully with implicit H to satisfy 4 bonds!',
        isHighYield: true,
      },
      {
        id: 'm1-s3',
        title: 'Degree of Unsaturation (IHD = Rings + π)',
        shortCue: 'Divalent O & S drop out of IHD formula; add X (+1 H eq) and subtract N (−1 H eq); Benzene IHD = 4 (1 ring + 3 π).',
        keyTrap: 'Counting divalent oxygen inside IHD formula or forgetting hydrogens bonded to ring junctions in bond-line drawings!',
      },
    ],
    pitfalls: [
      'Forgetting implicit hydrogens on sp³/sp² carbons when counting total σ bonds in condensed or skeletal diagrams.',
      'Assuming all heteroatoms change IHD equally (only monovalent halogens and trivalent N/P shift hydrogen count!).',
    ],
    prerequisites: [],
    enables: ['m2', 'm3'],
    position: { x: 80, y: 120 },
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Classification & IUPAC Nomenclature of Organic Compounds',
    shortTitle: 'Classification & IUPAC',
    streamId: 'stream-a',
    streamTitle: 'Structure, Naming & Isomerism',
    streamColor: '#38BDF8',
    iconName: 'tag',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    textColor: 'text-emerald-300',
    borderColor: 'border-emerald-500/30',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: '-\\mathrm{COOH} > -\\mathrm{SO_3H} > -\\mathrm{COOR} > -\\mathrm{COCl} > -\\mathrm{CONH_2} > -\\mathrm{CN} > -\\mathrm{CHO} > >\\mathrm{C=O} > -\\mathrm{OH} > -\\mathrm{NH_2}',
    description:
      'Organizes acyclic, alicyclic, aromatic (Hückel (4n+2)π), and heterocyclic skeletons alongside polyfunctional IUPAC longest-chain selection, lowest point-of-difference locants, and alphabetical prefixes.',
    visualizerKey: 'HybridisationAndIhdVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Skeleton Classification & Homologous Series',
        shortCue: 'Adjacent homologs differ by –CH₂– (14 u); tropolone is non-benzenoid aromatic; THF/furan/pyridine are heterocycles.',
        isHighYield: true,
      },
      {
        id: 'm2-s2',
        title: 'Polyfunctional Priority Suffix vs Prefix',
        shortCue: 'Highest priority gets suffix (-oic acid, -one, -ol); nitrile carbon C≡N & aldehyde –CHO carbon count INSIDE parent chain unless cyclic (-carbonitrile/-carbaldehyde)!',
        isHighYield: true,
      },
      {
        id: 'm2-s3',
        title: 'Lowest Locant Rule vs Alphabetical Tie-Break',
        shortCue: 'Compare locants at the FIRST point of difference (2,7,8 beats 3,4,9!); if locant sets are identical, lower number goes to alphabetically first substituent!',
        keyTrap: 'Giving double/triple bonds or –OH higher numbering priority than a carboxylic acid or ketone suffix!',
      },
    ],
    pitfalls: [
      'Using sum-of-locants rule instead of IUPAC first-point-of-difference comparison rule.',
      'Excluding the –CN or –CHO carbon from the root alkane chain when numbering acyclic chains (e.g. CH₃CN is ethanenitrile, NOT methylnitrile!).',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm4'],
    position: { x: 420, y: 120 },
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Isomerism — Constitutional & Stereochemical Principles',
    shortTitle: 'Isomerism',
    streamId: 'stream-a',
    streamTitle: 'Structure, Naming & Isomerism',
    streamColor: '#38BDF8',
    iconName: 'branch',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'border-amber-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 4,
    keyFormula: '\\text{Enolizable } \\alpha\\text{-H} \\implies \\text{Keto} \\rightleftharpoons \\text{Enol Tautomerism}; \\qquad \\mathrm{E/Z}\\text{ uses CIP atomic number priority}',
    description:
      'Maps all five structural isomer subclasses (chain, position, functional, metamerism, ring–chain), keto–enol dynamic tautomerism, and stereochemical cis/trans, E/Z, and optical chirality basics.',
    visualizerKey: 'IsomerismAndElectronicEffectsVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Chain, Position, Functional & Metamerism',
        shortCue: 'Metamers differ in alkyl chains flanking a polyvalent group (–O–, –CO–, –COO–, –NH–); functional isomers share formula but differ in group (alcohol vs ether; 1°/2°/3° amines!).',
        isHighYield: true,
      },
      {
        id: 'm3-s2',
        title: 'Keto–Enol Tautomerism & β-Diketone Enol Stability',
        shortCue: 'Requires sp³ α-C–H next to C=O (PhCHO lacks α-H → no enol!); acetylacetone reaches ~76% enol due to conjugation + intramolecular H-bond!',
        isHighYield: true,
      },
      {
        id: 'm3-s3',
        title: 'Geometrical (cis/trans, E/Z) & Optical Centers',
        shortCue: 'Restricted C=C rotation with a ≠ b on BOTH sp² carbons gives cis/trans or CIP E/Z; chiral sp³ carbon with 4 different groups confers optical activity.',
        keyTrap: 'Claiming two resonance structures are "tautomers" (tautomers are real equilibrating isomers via H⁺ shift, NOT canonical wavefunctions!).',
      },
    ],
    pitfalls: [
      'Calling CH₃–CH=C(CH₃)₂ capable of geometrical isomerism (identical CH₃ groups on right carbon eliminate cis/trans!).',
      'Counting 1° vs 2° amine isomers as position isomers instead of FUNCTIONAL isomers (–NH₂ vs –NH– behave differently chemically!).',
    ],
    prerequisites: ['m1', 'm2'],
    enables: ['m4'],
    position: { x: 760, y: 120 },
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Reaction Mechanisms: Bond Fission, Intermediates & Electronic Effects',
    shortTitle: 'Mechanisms & Effects',
    streamId: 'stream-b',
    streamTitle: 'Mechanisms, Purification & Analysis',
    streamColor: '#A855F7',
    iconName: 'layers',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-500/30',
    difficulty: 'Advanced',
    examFrequency: 'Very High',
    readTabConceptIndex: 5,
    keyFormula: '+R/+M > +H\\;(\\alpha\\text{-H}) > +I, \\qquad \\text{Carbocation/Radical: } 3^\\circ > 2^\\circ > 1^\\circ > \\mathrm{CH_3}',
    description:
      'Covers homolytic vs heterolytic cleavage, electrophiles/nucleophiles, carbocation vs carbanion geometries, inductive/electromeric/resonance/hyperconjugation effects, reaction types, and pKa substituent shifts.',
    visualizerKey: 'IsomerismAndElectronicEffectsVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Bond Fission, Reagents & Intermediates',
        shortCue: 'Heterolytic cleavage yields sextet sp² planar C⁺ (3°>2°>1°>CH₃⁺) and octet sp³ pyramidal C⁻ (CH₃⁻>1°>2°>3°); homolytic yields C• radicals.',
        isHighYield: true,
      },
      {
        id: 'm4-s2',
        title: 'Inductive (±I), Resonance (±R), Electromeric (±E) & Hyperconjugation',
        shortCue: '+I/-I decays cleanly by distance; ±R propagates constantly across conjugated π networks; halogens show −I > +R deactivation while remaining o/p directors!',
        isHighYield: true,
      },
      {
        id: 'm4-s3',
        title: 'Substitution, Addition, Elimination & Substituent pKa',
        shortCue: '–NO₂/–CN (−R, −I) stabilize phenoxide & carboxylate lowering pKa (p-nitrophenol acidic!); –OCH₃ (+R) strengthens base / lowers carboxylic acidity.',
        keyTrap: 'Comparing carbanion stability with carbocation order (carbanions REJECT +I electron-pushing alkyl groups, reversing order to CH₃⁻ > 1° > 2° > 3°)!',
      },
    ],
    pitfalls: [
      'Thinking –NH₃⁺ or BF₃ is a nucleophile because they react strongly (six-electron B or positively charged N lacks an available donor lone pair!).',
      'Applying +I order without checking if conjugation/resonance (+R/aromaticity) dominates.',
    ],
    prerequisites: ['m1', 'm3'],
    enables: ['m6'],
    position: { x: 80, y: 420 },
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Purification Methods & Chromatography (R_f)',
    shortTitle: 'Purification & TLC',
    streamId: 'stream-b',
    streamTitle: 'Mechanisms, Purification & Analysis',
    streamColor: '#A855F7',
    iconName: 'filter',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'border-pink-500/30',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 8,
    keyFormula: 'R_f = \\frac{\\text{Distance moved by substance from baseline}}{\\text{Distance moved by solvent front}} \\in [0, 1]',
    description:
      'Matches physical separation methods (sublimation, crystallisation, simple/fractional/vacuum/steam distillation, solvent extraction) and adsorption/partition chromatography polarity elution.',
    visualizerKey: 'PurificationAndChromatographyVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Distillation Variants (Simple, Fractional, Vacuum, Steam)',
        shortCue: 'CHCl₃+Aniline → Simple; crude oil → Fractional; Glycerol decomposition → Vacuum distillation; o- & p-Nitrophenol → Steam distillation!',
        isHighYield: true,
      },
      {
        id: 'm5-s2',
        title: 'Crystallisation, Sublimation & Differential Extraction',
        shortCue: 'Benzoic acid/camphor/naphthalene sublimate cleanly; insoluble-vs-soluble aqueous/organic shake extracts solute by partition ratio.',
        isHighYield: true,
      },
      {
        id: 'm5-s3',
        title: 'Adsorption (Column / TLC) vs Partition Chromatography',
        shortCue: 'On polar silica gel (TLC), LESS polar component travels fastest (highest R_f) while polar solutes adsorb tightly (lowest R_f); Paper uses trapped water!',
        keyTrap: 'Claiming the most polar component on silica TLC has the largest R_f (polar OH/COOH groups stick tightest to polar SiO₂ → smallest R_f)!',
      },
    ],
    pitfalls: [
      'Using steam distillation when components are miscible with steam or water-reactive.',
      'Reversing stationary vs mobile phases between Silica TLC (adsorption) and Cellulose Paper (liquid–liquid partition).',
    ],
    prerequisites: ['m1'],
    enables: ['m6'],
    position: { x: 420, y: 420 },
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Qualitative (Lassaigne) & Quantitative Elemental Analysis',
    shortTitle: 'Elemental Analysis',
    streamId: 'stream-b',
    streamTitle: 'Mechanisms, Purification & Analysis',
    streamColor: '#A855F7',
    iconName: 'flask',
    accentHex: '#6366F1',
    accentBg: 'rgba(99, 102, 241, 0.14)',
    textColor: 'text-indigo-300',
    borderColor: 'border-indigo-500/30',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 10,
    keyFormula: '\\%\\mathrm{C} = \\frac{12}{44}\\frac{m_{\\mathrm{CO_2}}}{m}\\times 100, \\qquad \\%\\mathrm{H} = \\frac{2}{18}\\frac{m_{\\mathrm{H_2O}}}{m}\\times 100, \\qquad \\%\\mathrm{N}_{\\text{Kjeldahl}} = \\frac{1.4\\,N\\,V_{\\mathrm{mL}}}{m}',
    description:
      'Executes sodium fusion Lassaigne tests (with HNO₃ cyanide/sulphide removal) and quantitative Liebig C/H, Dumas vs Kjeldahl N (with nitro/azo/ring-N boundaries), Carius X/S, and empirical formula calculations.',
    visualizerKey: 'QualitativeAndQuantitativeAnalysisVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Lassaigne Sodium Fusion Test Chemistry',
        shortCue: 'Converts covalent N, S, X → ionic NaCN, Na₂S, NaSCN, NaX; boil with conc. HNO₃ BEFORE adding AgNO₃ to decompose NaCN/Na₂S interferences!',
        isHighYield: true,
      },
      {
        id: 'm6-s2',
        title: 'Dumas (Universal N₂) vs Kjeldahl (NH₃ Exclusion Scope)',
        shortCue: 'Dumas works for ALL N compounds (uses dry P = P_total − P_aq!); Kjeldahl FAILS for nitro (–NO₂), azo (–N=N–), and ring N (pyridine) which don’t form (NH₄)₂SO₄!',
        isHighYield: true,
      },
      {
        id: 'm6-s3',
        title: 'Liebig C/H, Carius X/S & Oxygen by Difference',
        shortCue: 'CO₂ absorbed in KOH pellet tube, H₂O in anhydrous CaCl₂; %S = (32/233)(m_BaSO₄/m)×100; %O = 100 − Σ(%C+%H+%N+%X+%S).',
        keyTrap: 'Using Kjeldahl method on nitrobenzene or azobenzene, OR skipping aqueous vapour tension subtraction in Dumas gas volume!',
      },
    ],
    pitfalls: [
      'Forgetting Normality N = Molarity × Basicity (= 2 M for H₂SO₄!) inside Kjeldahl %N = (1.4 × N × V) / m.',
      'Reversing KOH (CO₂) and CaCl₂ (H₂O) absorption U-tubes in Liebig’s apparatus (KOH also absorbs water, so water MUST be caught first by CaCl₂!).',
    ],
    prerequisites: ['m5'],
    enables: [],
    position: { x: 760, y: 420 },
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Degree of Unsaturation / Index of Hydrogen Deficiency (IHD)',
    category: 'Structure',
    latex: '\\mathrm{IHD} = C + 1 - \\frac{H + X - N}{2}',
    variables: 'C, H, N = atom counts; X = halogens (F, Cl, Br, I); ignore O and S',
    conditions: 'Each IHD unit = 1 ring OR 1 double bond (triple bond = 2 IHD; benzene ring = 4).',
    trap: 'Never subtract Oxygen or add Sulfur into the IHD expression!',
  },
  {
    id: 'mf2',
    name: 'Sigma & Pi Bond Counter (Acyclic & Polyatomic)',
    category: 'Bonding',
    latex: '\\sigma_{\\text{total}} = n_{\\text{single}} + n_{\\text{double}} + n_{\\text{triple}}, \\qquad \\pi_{\\text{total}} = n_{\\text{double}} + 2\\,n_{\\text{triple}}',
    variables: 'Every covalent link contains one axial σ bond plus 0, 1, or 2 π overlaps.',
    conditions: 'Expand condensed C–H, O–H, C≡N groups before tallying.',
    trap: 'In benzene C₆H₆, total is 12 σ + 3 π (many students forget the 6 C–H σ bonds!).',
  },
  {
    id: 'mf3',
    name: 'Hyperconjugation α-Hydrogen Counter',
    category: 'Mechanism Stability',
    latex: '\\text{Canonical Forms} = n_{\\alpha\\text{-H}} = 3n_{\\mathrm{CH_3}} + 2n_{\\mathrm{CH_2}} + n_{\\mathrm{CH}}',
    variables: 'Count sp³ C–H bonds immediately adjacent to sp² C=C or empty C⁺ p-orbital.',
    conditions: 'Vinylic H attached directly to C=C does NOT count as α-H.',
    trap: 'In CH₂=CH–CH₂⁺, allyl stabilization is π-RESONANCE, NOT α-H hyperconjugation!',
  },
  {
    id: 'mf4',
    name: 'Chromatographic Retention Factor',
    category: 'Purification',
    latex: 'R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent front}}}',
    variables: 'Both distances measured from baseline origin line (0 ≤ R_f ≤ 1)',
    conditions: 'On polar silica TLC, less polar solutes move higher (larger R_f).',
    trap: 'Measure distances from the penciled starting baseline, NOT from the bottom dipped edge of the plate!',
  },
  {
    id: 'mf5',
    name: 'Liebig Quantitative %C & %H Equations',
    category: 'Quantitative C, H',
    latex: '\\%\\mathrm{C} = \\frac{12}{44}\\cdot\\frac{m_{\\mathrm{CO_2}}}{m_{\\text{sample}}}\\times 100, \\qquad \\%\\mathrm{H} = \\frac{2}{18}\\cdot\\frac{m_{\\mathrm{H_2O}}}{m_{\\text{sample}}}\\times 100',
    variables: 'Sample oxidized over CuO; H₂O absorbed by anhyd. CaCl₂ first, CO₂ by conc. KOH second.',
    conditions: 'Reversing U-tubes invalidates separation because KOH absorbs both CO₂ and H₂O.',
    trap: 'Denominator in %H is 18 for H₂O containing 2 g H (factor 2/18 = 1/9), NOT 1/18!',
  },
  {
    id: 'mf6',
    name: 'Dumas Dry Nitrogen Gas Volume Method',
    category: 'Quantitative N (Dumas)',
    latex: 'P_{\\text{dry}} = P_{\\text{total}} - f_{\\text{aq}}, \\qquad V_{\\text{STP}} = \\frac{P_{\\text{dry}} V_1 \\cdot 273}{760\\,T_1}, \\qquad \\%\\mathrm{N} = \\frac{28\\,V_{\\text{STP}}}{22400\\,m}\\times 100',
    variables: '22400 mL N₂ at 760 mmHg, 273 K weighs 28 g.',
    conditions: 'Applicable universally to ALL nitrogenous organic compounds.',
    trap: 'Subtract aqueous vapour tension f_aq BEFORE converting collected volume to STP!',
  },
  {
    id: 'mf7',
    name: 'Kjeldahl Nitrogen Acid-Titration Formula',
    category: 'Quantitative N (Kjeldahl)',
    latex: '\\%\\mathrm{N} = \\frac{1.4\\times N\\times V_{\\text{mL}}}{m_{\\text{sample}}} = \\frac{1.4\\times (b\\,M)\\times V_{\\text{mL}}}{m_{\\text{sample}}}',
    variables: 'b = acid basicity (2 for H₂SO₄, 1 for HCl); V = net mL acid neutralized by evolved NH₃',
    conditions: 'Fails for nitro (–NO₂), azo (–N=N–), and ring-heterocyclic nitrogen (e.g. pyridine)!',
    trap: 'For 10 mL of 0.5 M H₂SO₄ consumed, Normality N = 2 × 0.5 = 1.0 N (don’t forget basicity = 2!).',
  },
  {
    id: 'mf8',
    name: 'Carius Halogen & Sulfur Gravimetric Formulas',
    category: 'Quantitative X, S',
    latex: '\\%X = \\frac{M_X}{108 + M_X}\\cdot\\frac{m_{\\mathrm{AgX}}}{m}\\times 100, \\qquad \\%S = \\frac{32}{233}\\cdot\\frac{m_{\\mathrm{BaSO_4}}}{m}\\times 100',
    variables: 'M_X = 35.5 (Cl), 80 (Br), 127 (I); M(BaSO₄) = 233 g/mol',
    conditions: 'Halogen heated with fuming HNO₃ + AgNO₃; Sulfur oxidized then precipitated with BaCl₂.',
    trap: 'Use 108 + 35.5 = 143.5 for AgCl, 188 for AgBr, 235 for AgI, and 233 for BaSO₄.',
  },
  {
    id: 'mf9',
    name: 'Oxygen by Difference & Empirical/Molecular Multiplier',
    category: 'Formula Inference',
    latex: '\\%\\mathrm{O} = 100 - \\sum(\\text{other }\\%), \\qquad n = \\frac{M_{\\text{molecular}}}{M_{\\text{empirical}}}, \\qquad \\text{Mol} = (\\text{Emp})_n',
    variables: 'Divide each % by atomic weight, normalize by smallest mole ratio, scale cleanly to whole integers.',
    conditions: 'Only compute %O by difference after verifying all other elements are accounted for.',
    trap: 'Stopping at C₁H₂O (30 g/mol) when molar mass M = 180 g/mol requires n = 6 → C₆H₁₂O₆!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'M1 (sp/sp²/sp³ Electronegativity)',
    targetChapter: 'Ch 04: Chemical Bonding & VSEPR',
    relationship: 'Organic sp³ tetrahedral, sp² trigonal planar, and sp linear frameworks directly operationalize VSEPR and valence-bond hybridisation on carbon.',
    takeaway: 'Terminal alkyne sp carbon (50% s) has high EN (3.29), letting NaNH₂ deprotonate RC≡CH cleanly unlike alkanes/alkenes!',
  },
  {
    id: 'b2',
    sourceModule: 'M4 (pKa, +R/−R & Intermediates)',
    targetChapter: 'Ch 08: Ionic Equilibrium (Acids/Bases)',
    relationship: 'Brønsted conjugate-base stabilization via resonance & inductive effects quantitatively drives organic acid pKa and amine basicity rankings.',
    takeaway: 'Comparing phenol vs ethanol or chloroacetic vs acetic acid turns electronic arrows directly into equilibrium Ka ratios.',
  },
  {
    id: 'b3',
    sourceModule: 'M5 (Raoult Vapor Distillation)',
    targetChapter: 'Ch 10: Solutions & Phase Equilibria',
    relationship: 'Simple & fractional distillation physically execute Raoult bubble/dew enrichment curves (y₁ > x₁) across theoretical plates.',
    takeaway: 'Azeotropes like 95.6% ethanol–water halt fractional distillation cleanly at minimum boiling point because x₁ = y₁.',
  },
  {
    id: 'b4',
    sourceModule: 'M6 (Lassaigne Prussian Blue)',
    targetChapter: 'Ch 06: Coordination Compounds',
    relationship: 'Lassaigne nitrogen test synthesizes hexacyanidoferrate(II) [Fe(CN)₆]⁴⁻ complex in situ before yielding deep Prussian Blue Fe₄[Fe(CN)₆]₃.',
    takeaway: 'Cyanide’s ultra-strong field coordination explains why Lassaigne reliably traps organic N into an unmistakable iron pigment.',
  },
  {
    id: 'b5',
    sourceModule: 'M6 (Liebig & Empirical Formulas)',
    targetChapter: 'Ch 01: Basic Concepts (Mole/Combustion)',
    relationship: 'Liebig combustion C_x H_y analysis scales stoichiometry mole-for-mole directly from Chapter 01 eudiometry and empirical formulas.',
    takeaway: '1 mol CO₂ tracks 1 mol C and 1 mol H₂O tracks 2 mol H independently of original molecule complexity.',
  },
  {
    id: 'b6',
    sourceModule: 'M3–M4 (SN2 / Electrophiles & Tautomers)',
    targetChapter: 'Next: Hydrocarbons & Haloalkanes',
    relationship: 'Every reaction in Hydrocarbons, Haloalkanes, Alcohols, and Carbonyls builds directly upon curly-arrow electrophiles, carbocations, +R/+I, and E/Z rules.',
    takeaway: 'Master alpha-H carbocation rearrangements & resonance directing right here before attacking full organic synthesis.',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M1 • Bond Counting & Hybridisation in Benzene / Acrylonitrile',
    question: 'In CH₂=CH–C≡N (acrylonitrile), what are the carbon hybridisations from left to right and how many σ and π bonds exist overall?',
    options: [
      'sp³, sp², sp; 5 σ and 2 π bonds',
      'sp², sp², sp; 6 σ and 3 π bonds',
      'sp², sp², sp²; 6 σ and 3 π bonds',
      'sp³, sp³, sp; 7 σ and 2 π bonds',
    ],
    correctIndex: 1,
    explanation: 'CH₂= (sp²), =CH– (sp²), –C≡N (sp). Expanding every bond gives 2(C–H) + 1(C=C) + 1(C–H) + 1(C–C) + 1(C≡N) = 6 σ bonds, plus 1 π in C=C and 2 π in C≡N = 3 π bonds!',
  },
  {
    id: 'mc2',
    topicTag: 'M2 • Polyfunctional IUPAC Nomenclature',
    question: 'What is the correct IUPAC name of HO–CH₂–CH₂–CH(CH₃)–CHO?',
    options: [
      '3-Methyl-4-hydroxybutanal',
      '4-Hydroxy-2-methylbutanal',
      '3-Hydroxy-2-methylbutanol',
      '1-Oxo-2-methylbutan-4-ol',
    ],
    correctIndex: 1,
    explanation: 'Aldehyde (–CHO) outranks Alcohol (–OH) in the IUPAC priority table, so it takes C1 inside the 4-carbon principal chain (-butanal): C1(CHO)–C2(CH–CH₃)–C3(CH₂)–C4(CH₂–OH). Listing substituents alphabetically gives 4-hydroxy-2-methylbutanal.',
  },
  {
    id: 'mc3',
    topicTag: 'M4 • Carbocation Stability & Electronic Effects',
    question: 'Arrange these species in DECREASING order of carbocation stability: (I) (CH₃)₃C⁺, (II) CH₃⁺, (III) CH₂=CH–CH₂⁺, (IV) (CH₃)₂CH⁺:',
    options: [
      '(I) > (III) > (IV) > (II) (or III ≈ I > IV > II — among resonance/3° above 2° > CH₃⁺)',
      '(II) > (IV) > (I) > (III)',
      '(IV) > (I) > (II) > (III)',
      '(II) > (I) > (III) > (IV)',
    ],
    correctIndex: 0,
    explanation: 'Delocalized π resonance in allyl cation (III) and 9 α-H hyperconjugation in tert-butyl cation (I) far exceed 2° isopropyl (6 α-H, IV), with methyl cation (II, 0 α-H) least stable.',
  },
  {
    id: 'mc4',
    topicTag: 'M5 • Purification Method & TLC Elution',
    question: 'On a silica-gel TLC plate developed with hexane/ethyl acetate, Mixture Spot A travels 2.0 cm and Spot B travels 6.0 cm when the solvent front reaches 8.0 cm. Which spot is MORE polar?',
    options: [
      'Spot B (Rf = 0.75) because it moves faster with the solvent',
      'Spot A (Rf = 0.25) because polar solutes adsorb more strongly onto polar silica gel',
      'Both have identical polarity since Rf values add to 1.00',
      'Cannot compare without reducing the pressure first',
    ],
    correctIndex: 1,
    explanation: 'Silica gel stationary phase is highly polar. Spot A (Rf = 2.0/8.0 = 0.25) binds tightly to polar Si–OH surface sites and lags behind less polar Spot B (Rf = 0.75).',
  },
  {
    id: 'mc5',
    topicTag: 'M6 • Kjeldahl vs Dumas Scope Limit',
    question: 'For which compound does the Kjeldahl method FAIL to give accurate percentage nitrogen, requiring the Dumas method instead?',
    options: [
      'Aniline (C₆H₅NH₂)',
      'Urea (NH₂CONH₂)',
      'Nitrobenzene (C₆H₅NO₂) and Pyridine',
      'Alanine amino acid',
    ],
    correctIndex: 2,
    explanation: 'During concentrated H₂SO₄ Kjeldahl digestion, nitrogen inside nitro (–NO₂), azo (–N=N–), and aromatic ring heterocycles (pyridine) does not convert quantitatively into ammonium sulfate (NH₄)₂SO₄; Dumas combustion works universally.',
  },
];
