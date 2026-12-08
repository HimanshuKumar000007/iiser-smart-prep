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
  iconName: 'hexagon' | 'branch' | 'layers' | 'pill' | 'dna' | 'activity';
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  examFrequency: 'Very High' | 'High' | 'Medium';
  readTabConceptIndex: number; // maps cleanly to CHEM_CH19_MODULES (0..9)
  keyFormula: string;
  description: string;
  visualizerKey:
    | 'CarbohydrateAndGlucoseVisualizer'
    | 'AminoAcidZwitterionAndProteinVisualizer'
    | 'VitaminDeficiencyVisualizer'
    | 'DnaChargaffAndHormoneVisualizer';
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
    title: 'Stream A: Carbohydrates, Proteins & Enzymatic Biocatalysis',
    shortDesc: 'D-glucose chemical proofs & mutarotation, invert sugar & glycosidic links, zwitterions/pI, protein 1°–4° folding, and enzymes',
    accentColor: '#38BDF8',
    bgColor: 'rgba(56, 189, 248, 0.08)',
    borderColor: 'rgba(56, 189, 248, 0.25)',
    modules: ['m1', 'm2', 'm3'],
  },
  {
    id: 'stream-b' as const,
    title: 'Stream B: Vitamins, Nucleic Acids (DNA/RNA) & Endocrine Hormones',
    shortDesc: 'Fat vs water-soluble vitamin storage (B₁₂ exception), deficiency diseases, nucleotides vs nucleosides, Chargaff pairing, and hormone classes',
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
    title: 'Carbohydrates: Classification, Glucose Chemical Proofs & Pyranose Anomers',
    shortTitle: 'Glucose & Anomers',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Carbs, Proteins & Enzymes',
    streamColor: '#38BDF8',
    iconName: 'hexagon',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    textColor: 'text-sky-300',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    difficulty: 'Foundation',
    examFrequency: 'Very High',
    readTabConceptIndex: 0,
    keyFormula: '\\alpha\\text{-D-Glucose } (+112^\\circ) \\rightleftharpoons \\text{Equilibrium } (+52.5^\\circ) \\rightleftharpoons \\beta\\text{-D-Glucose } (+19^\\circ)',
    description:
      'Clarifies true optically active polyhydroxy aldehyde/ketone carbohydrates, walks through all open-chain structural reactions of D-glucose (HI/P, Br₂, HNO₃, Ac₂O), and explains α/β cyclic hemiacetal mutarotation.',
    visualizerKey: 'CarbohydrateAndGlucoseVisualizer',
    subConcepts: [
      {
        id: 'm1-s1',
        title: 'Hydrates Formula C_x(H₂O)_y Traps',
        shortCue: 'Acetic acid (C₂H₄O₂) obeys C₂(H₂O)₂ yet is NOT a carbohydrate, whereas rhamnose (C₆H₁₂O₅) breaks C_x(H₂O)_y yet IS an authentic deoxy-hexose sugar!',
        readTabSection: 'Module 01',
      },
      {
        id: 'm1-s2',
        title: 'Chemical Evidence for Glucose Chain & Groups',
        shortCue: 'HI/Red P → n-hexane (6 linear carbons); Br₂ water → gluconic acid (proves –CHO!); conc. HNO₃ → saccharic dicarboxylic acid (proves 1° –CH₂OH!); Ac₂O → pentaacetate (proves 5 –OH!).',
        isHighYield: true,
        readTabSection: 'Module 02',
      },
      {
        id: 'm1-s3',
        title: 'Schiff/NaHSO₃ Failure & α/β C-1 Anomers',
        shortCue: 'Intramolecular C5–OH attack on C1=O locks >99% glucose into 6-membered pyranose rings — hiding free –CHO from Schiff/NaHSO₃ and creating C-1 anomers (α vs β)!',
        keyTrap: 'Note that C-1 epimers of cyclic sugars are called ANOMERS, whereas open-chain D/L is set strictly by the bottommost chiral carbon (C-5 in glucose)!',
        isHighYield: true,
        readTabSection: 'Module 02',
      },
    ],
    pitfalls: [
      'Glucose pentaacetate STILL fails to react with hydroxylamine (NH₂OH) because the C-1 oxygen is acetylated into an ester without an equilibrium ring-opening path!',
      'General reducing check: Any sugar (even ketose fructose!) that opens in base/tautomerises to expose a free hemiacetal/α-hydroxycarbonyl reduces Tollens’ & Fehling’s.',
    ],
    prerequisites: [],
    enables: ['m2', 'm5'],
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Fructose, Glycosidic Disaccharides (Invert Sugar) & Polysaccharides',
    shortTitle: 'Disaccharides & Poly',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Carbs, Proteins & Enzymes',
    streamColor: '#38BDF8',
    iconName: 'branch',
    accentHex: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.14)',
    textColor: 'text-cyan-300',
    borderColor: 'rgba(14, 165, 233, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 2,
    keyFormula: '\\text{Sucrose } (+66.5^\\circ) + \\text{H}_2\\text{O} \\rightarrow \\text{D-(+)-Glucose } (+52.5^\\circ) + \\text{D-(−)-Fructose } (-92.4^\\circ)\\ (\\text{Net } -20^\\circ)',
    description:
      'Compares reducing vs non-reducing glycosidic bonds across sucrose (C1–C2), maltose (α-1,4), and lactose (β-1,4), explains sucrose optical inversion, and contrasts amylose/amylopectin vs glycogen vs cellulose.',
    visualizerKey: 'CarbohydrateAndGlucoseVisualizer',
    subConcepts: [
      {
        id: 'm2-s1',
        title: 'Sucrose (Non-Reducing C1–C2) & Invert Sugar',
        shortCue: 'Linkage between α-D-glucose C1 AND β-D-fructose C2 locks BOTH anomeric carbons, making sucrose non-reducing! Hydrolysis creates laevorotatory fructose (−92.4°) > dextrorotatory glucose (+52.5°).',
        isHighYield: true,
        readTabSection: 'Module 03',
      },
      {
        id: 'm2-s2',
        title: 'Maltose (α-1,4) & Lactose (β-1,4 Gal–Glu)',
        shortCue: 'Both retain one free hemiacetal C-1 on the second monosaccharide ring → BOTH are REDUCING sugars that exhibit mutarotation!',
        isHighYield: true,
        readTabSection: 'Module 03',
      },
      {
        id: 'm2-s3',
        title: 'Starch (Amylose/Amylopectin) vs Cellulose & Glycogen',
        shortCue: 'Amylose (15–20% water-soluble α-1,4 chains; deep blue I₂); Amylopectin (80–85% α-1,4 + α-1,6 branched); Cellulose (β-1,4 rigid plant fibres indigestible by humans).',
        readTabSection: 'Module 03',
      },
    ],
    pitfalls: [
      'Why does D-(−)-fructose reduce Fehling’s and Tollens’ despite being a KETOSE? Alkaline reagent catalyses Lobry de Bruyn–van Ekenstein enediol isomerisation into glucose/mannose!',
      'Glycogen shares α-1,4 / α-1,6 branching just like amylopectin, except it is even MORE densely branched in liver/muscle.',
    ],
    prerequisites: ['m1'],
    enables: ['m3', 'm5'],
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Amino Acids (Zwitterions & pI), Protein 1°–4° Architecture & Enzymes',
    shortTitle: 'Proteins, pI & Enzymes',
    streamId: 'stream-a',
    streamTitle: 'Stream A: Carbs, Proteins & Enzymes',
    streamColor: '#38BDF8',
    iconName: 'layers',
    accentHex: '#2DD4BF',
    accentBg: 'rgba(45, 212, 191, 0.14)',
    textColor: 'text-teal-300',
    borderColor: 'rgba(45, 212, 191, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 3,
    keyFormula: '\\text{pI}_{\\text{neutral}} = \\frac{\\text{p}K_{a1} + \\text{p}K_{a2}}{2},\\qquad \\text{pI}_{\\text{acidic}} = \\frac{\\text{p}K_{a1} + \\text{p}K_R}{2},\\qquad \\text{pI}_{\\text{basic}} = \\frac{\\text{p}K_{a2} + \\text{p}K_R}{2}',
    description:
      'Covers dipolar zwitterion equilibria and pI calculations, chiral L-amino acids (glycine exception!), fibrous vs globular proteins, α-helix/β-sheet H-bonding, heat/pH denaturation preserving 1° sequence, and enzymatic Ea reduction.',
    visualizerKey: 'AminoAcidZwitterionAndProteinVisualizer',
    subConcepts: [
      {
        id: 'm3-s1',
        title: 'Zwitterion Dipolar Ion & Isoelectric Point (pI)',
        shortCue: 'α-Amino acids exist as internal salts (⁺H₃N–CH(R)–COO⁻) → high-melting water-soluble solids! At pH = pI, net zero charge halts electrophoresis migration.',
        keyTrap: 'Glycine (R = H) is the ONLY standard proteinogenic α-amino acid without a chiral carbon (optically INACTIVE!). All chiral protein amino acids belong to the L-series.',
        isHighYield: true,
        readTabSection: 'Module 04',
      },
      {
        id: 'm3-s2',
        title: 'Fibrous vs Globular & 1°–4° Denaturation Rule',
        shortCue: 'Fibrous (keratin hair/silk, myosin, insoluble); Globular (insulin, albumins, spherical, water-soluble). Boiling/acid unfolds 2° & 3° structures (coagulation) WITHOUT breaking 1° peptide bonds!',
        isHighYield: true,
        readTabSection: 'Module 05',
      },
      {
        id: 'm3-s3',
        title: 'Enzymes: Specific Biocatalysts Lowering Ea',
        shortCue: 'Almost all enzymes are globular proteins ending in -ase (maltase, invertase, urease) lowering activation energy sharply (e.g. acid vs sucrase sucrose hydrolysis).',
        readTabSection: 'Module 06',
      },
    ],
    pitfalls: [
      'A tripeptide has 3 amino acid residues linked by 2 peptide (–CONH–) bonds; hydrolysis breaks ONLY peptide bonds during digestion, NOT simple boiling/curdling denaturation!',
      'At pH < pI an amino acid is protonated (+ cation → migrates to CATHODE); at pH > pI it is deprotonated (− anion → migrates to ANODE).',
    ],
    prerequisites: ['m2'],
    enables: ['m4', 'm6'],
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Vitamins — Fat vs Water Solubility, Liver Storage & Deficiency Matrix',
    shortTitle: 'Vitamins & Deficiencies',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Vitamins, Nucleic Acids & Hormones',
    streamColor: '#A855F7',
    iconName: 'pill',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.14)',
    textColor: 'text-purple-300',
    borderColor: 'rgba(168, 85, 247, 0.35)',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 6,
    keyFormula: '\\text{Fat-Soluble (Stored): A, D, E, K};\\qquad \\text{Water-Soluble (Excreted daily except Co-bearing B}_{12}\\text{): B-Complex, C}',
    description:
      'Organises lipophilic vs hydrophilic vitamins, liver/adipose retention vs daily urinary clearance (highlighting the Vitamin B₁₂ storage exception), chemical names, and NCERT deficiency pathologies.',
    visualizerKey: 'VitaminDeficiencyVisualizer',
    subConcepts: [
      {
        id: 'm4-s1',
        title: 'Fat-Soluble A, D, E, K & Storage Risks',
        shortCue: 'Insoluble in water yet soluble in fats/oils → stored in liver and adipose tissues: A (Xerophthalmia/night blindness), D (Rickets/osteomalacia), E (RBC fragility), K (clotting delay).',
        isHighYield: true,
        readTabSection: 'Module 07',
      },
      {
        id: 'm4-s2',
        title: 'Water-Soluble B & C + Vitamin B₁₂ Exception',
        shortCue: 'B₁ (Beri-beri), B₂ (Cheilosis), B₆ (Convulsions), C (Scurvy bleeding gums) excrete readily in urine — ONLY Cobalt-complex Vitamin B₁₂ (Cyanocobalamin, Pernicious anaemia) stores in the liver!',
        isHighYield: true,
        readTabSection: 'Module 07',
      },
    ],
    pitfalls: [
      'Exam trap: Vitamin C (ascorbic acid) is destroyed cleanly on prolonged cooking/boiling in open vessels because it is heat-sensitive and water-leachable.',
      'Cheilosis (cracking/fissuring at mouth corners) specifically maps to Vitamin B₂ (Riboflavin), NOT Vitamin C (Scurvy)!',
    ],
    prerequisites: ['m3'],
    enables: ['m6'],
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Nucleic Acids — Nucleosides, Nucleotides, Watson–Crick Helix & Chargaff Rule',
    shortTitle: 'DNA, RNA & Chargaff',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Vitamins, Nucleic Acids & Hormones',
    streamColor: '#A855F7',
    iconName: 'dna',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.14)',
    textColor: 'text-pink-300',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    difficulty: 'Intermediate',
    examFrequency: 'Very High',
    readTabConceptIndex: 7,
    keyFormula: '\\text{DNA: } A = T\\ (2\\text{ H-bonds}),\\quad G \\equiv C\\ (3\\text{ H-bonds}),\\quad [A+G] = [T+C]',
    description:
      'Differentiates pentoses (ribose vs 2-deoxyribose), purines (A, G) vs pyrimidines (C, T/U), nucleosides vs 3′→5′ phosphodiester nucleotides, Watson–Crick H-bond pairing, Chargaff composition math, and DNA/RNA roles.',
    visualizerKey: 'DnaChargaffAndHormoneVisualizer',
    subConcepts: [
      {
        id: 'm5-s1',
        title: 'Nucleoside (Base + Sugar) vs Nucleotide (+ Phosphate)',
        shortCue: 'Heterocyclic base links C-1′ via N-glycosidic bond (Nucleoside); phosphate esterifies C-5′ (Nucleotide) and bridges neighbouring monomers via 3′→5′ phosphodiester bonds.',
        isHighYield: true,
        readTabSection: 'Module 08',
      },
      {
        id: 'm5-s2',
        title: 'Chargaff Complementary Pairing & Strand Stability',
        shortCue: 'Purine always pairs opposite pyrimidine in dsDNA: A=T uses 2 H-bonds while G≡C uses 3 H-bonds — higher GC% directly raises DNA melting temperature Tm!',
        keyTrap: 'DNA contains Thymine (5-methyluracil, A, G, C, T) and lacks C-2′ –OH; RNA contains Uracil (A, G, C, U) and retains C-2′ –OH!',
        isHighYield: true,
        readTabSection: 'Module 09',
      },
      {
        id: 'm5-s3',
        title: 'Replication, Protein Synthesis (m/r/tRNA) & Fingerprinting',
        shortCue: 'DNA stores genetic code and self-replicates cleanly; mRNA carries codon copy, rRNA builds ribosomal machinery, tRNA delivers amino acids. Individual VNTR repeats enable DNA fingerprinting.',
        readTabSection: 'Module 09',
      },
    ],
    pitfalls: [
      'Complete acid hydrolysis of DNA yields β-D-2-deoxyribose, phosphoric acid, and A/G/C/T — note cytosine/thymine differ subtly in H-bonding donors vs uracil.',
      'Chargaff ratio [A]/[T] = 1 and [G]/[C] = 1 ALWAYS holds in double-stranded DNA, while ([A]+[T])/([G]+[C]) varies markedly across species!',
    ],
    prerequisites: ['m1', 'm2'],
    enables: ['m6'],
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Hormones — Chemical Classification (Steroids, Polypeptides, Amino Derivatives)',
    shortTitle: 'Hormones & Endocrine Roles',
    streamId: 'stream-b',
    streamTitle: 'Stream B: Vitamins, Nucleic Acids & Hormones',
    streamColor: '#A855F7',
    iconName: 'activity',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    textColor: 'text-amber-300',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    difficulty: 'Foundation',
    examFrequency: 'High',
    readTabConceptIndex: 9,
    keyFormula: '\\text{Classes: Steroids (Estrogen/Testosterone)} \\mid \\text{Polypeptides (Insulin/Glucagon)} \\mid \\text{Amino-Derived (Thyroxine/Adrenaline)}',
    description:
      'Distinguishes intercellular chemical messengers poured directly from endocrine ductless glands into the bloodstream, classifying steroids, peptides, and amino acid derivatives alongside clinical deficiency syndromes.',
    visualizerKey: 'DnaChargaffAndHormoneVisualizer',
    subConcepts: [
      {
        id: 'm6-s1',
        title: 'Polypeptide Pair: Insulin vs Glucagon Glucose Loop',
        shortCue: 'Secreted by pancreas: Insulin lowers raised blood sugar by promoting cellular uptake/glycogenesis; Glucagon raises falling blood sugar by glycogen breakdown.',
        isHighYield: true,
        readTabSection: 'Module 10',
      },
      {
        id: 'm6-s2',
        title: 'Amino Derivatives: Thyroxine (Iodine) & Adrenaline',
        shortCue: 'Thyroxine (iodinated tyrosine derivative from thyroid) maintains basal metabolic rate (BMR — iodine deficiency causes Goitre); Epinephrine/Adrenaline drives rapid fight-or-flight response.',
        keyTrap: 'Both epinephrine/norepinephrine and thyroxine are derived from amino acid Tyrosine — NOT steroids!',
        isHighYield: true,
        readTabSection: 'Module 10',
      },
      {
        id: 'm6-s3',
        title: 'Steroid Hormones: Adrenal Cortex & Gonadal Hormones',
        shortCue: 'Glucocorticoids (carb metabolism & inflammation control), mineralocorticoids (salt/water balance — deficit triggers Addison’s disease), Testosterone, Estradiol, and Progesterone.',
        readTabSection: 'Module 10',
      },
    ],
    pitfalls: [
      'Vitamins come primarily from external diet in trace amounts, whereas Hormones are synthesised internally by endocrine ductless glands on physiological demand.',
      'Hypothyroidism (low thyroxine/low dietary iodine) triggers thyroid enlargement (goitre) and lethargy, whereas hyperthyroidism causes tachycardia and weight loss.',
    ],
    prerequisites: ['m3', 'm4', 'm5'],
    enables: [],
  },
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'mf1',
    name: 'Glucose Mutarotation Specific Rotation Equilibrium',
    category: 'Carbohydrates',
    latex: '\\alpha\\text{-D-Glucose } ([\\alpha]_D = +112^\\circ) \\rightleftharpoons \\text{Equilibrium Mix } (+52.5^\\circ) \\rightleftharpoons \\beta\\text{-D-Glucose } (+19^\\circ)',
    variables: 'Pyranose equilibrium contains ~36% α-anomer and ~64% β-anomer (equatorial C1–OH stability)',
    conditions: 'Aqueous dilution in presence of trace acid or base (mutarotation)',
    trap: 'α-D-(+) and β-D-(+) refer to stereochemistry at anomeric carbon C-1, while (+) always refers to clockwise polarimetric sign.',
  },
  {
    id: 'mf2',
    name: 'Glucose Diagnostic Oxidation Pair (Br₂ vs conc. HNO₃)',
    category: 'Carbohydrates',
    latex: '\\text{Glucose} \\xrightarrow{\\text{Br}_2 / \\text{H}_2\\text{O}} \\text{Gluconic Acid (Monocarboxylic)};\\qquad \\xrightarrow{\\text{conc. HNO}_3} \\text{Saccharic Acid (Dicarboxylic)}',
    variables: 'Mild Br₂ selectively oxidises ONLY C-1 –CHO; strong HNO₃ oxidises BOTH C-1 –CHO and C-6 –CH₂OH',
    conditions: 'Aqueous neutral/acidic oxidation cleanly confirms aldehyde + primary alcohol terminal ends',
    trap: 'Gluconic acid + conc. HNO₃ ALSO produces Saccharic acid cleanly!',
  },
  {
    id: 'mf3',
    name: 'Sucrose Optical Inversion ("Invert Sugar")',
    category: 'Carbohydrates',
    latex: '\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}\\ (+66.5^\\circ) + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+ / \\text{Invertase}} \\text{Glucose } (+52.5^\\circ) + \\text{Fructose } (-92.4^\\circ)',
    variables: 'Equimolar average specific rotation = (+52.5 − 92.4) / 2 ≈ −20.0° (net sign flips + to −!)',
    conditions: 'Non-reducing C1–C2 linkage breaks cleanly to yield reducing D-glucose + D-fructose',
    trap: 'Sucrose itself is NON-REDUCING (fails Tollens’/Fehling’s/mutarotation), yet hydrolysed invert sugar IS REDUCING!',
  },
  {
    id: 'mf4',
    name: 'Amino Acid Zwitterion Acid–Base Equilibria & pI',
    category: 'Amino Acids',
    latex: 'R\\text{CH(NH}_3^+)\\text{COOH} \\xrightleftharpoons{\\text{p}K_{a1}} R\\text{CH(NH}_3^+)\\text{COO}^- \\xrightleftharpoons{\\text{p}K_{a2}} R\\text{CH(NH}_2)\\text{COO}^-',
    variables: 'Neutral amino acids: pI = (pKa1 + pKa2)/2 (~6.0); Acidic (Glu): average the two acidic pKa values (~3.2); Basic (Lys): average two basic pKa (~9.7)',
    conditions: 'Aqueous dipolar salt stability explains high melting points (>500 K) and water solubility',
    trap: 'Never average ALL THREE pKa values for Glutamic acid or Lysine — average ONLY the two pKa steps flanking the neutral net-zero zwitterion!',
  },
  {
    id: 'mf5',
    name: 'Polysaccharide Linkage & Digestibility Summary',
    category: 'Carbohydrates',
    latex: '\\text{Starch} = \\text{Amylose } (\\alpha\\text{-1,4}) + \\text{Amylopectin } (\\alpha\\text{-1,4, } \\alpha\\text{-1,6});\\qquad \\text{Cellulose} = \\beta\\text{-1,4 linear}',
    variables: 'Amylose helices trap I₃⁻ (blue); β-1,4 cellulose sheets pack linearly via inter-chain H-bonds',
    conditions: 'All three polymers are non-reducing (only 1 free end per thousands of residues)',
    trap: 'Cellulose and Starch BOTH hydrolyse completely to pure D-glucose — only their α vs β anomeric geometry dictates digestibility!',
  },
  {
    id: 'mf6',
    name: 'Vitamin Solubility & Liver Storage Distinction',
    category: 'Vitamins',
    latex: '\\text{Lipophilic (Stored): A, D, E, K};\\qquad \\text{Hydrophilic: B}_1,\\ \\text{B}_2,\\ \\text{B}_6,\\ \\text{C}\\ (\\text{excreted})\\ \\&\\ \\text{B}_{12}\\ (\\text{Co complex stored!})',
    variables: 'Cyanocobalamin (B₁₂) centrally coordinates Cobalt (Co) enabling hepatic storage unlike other water-soluble B vitamins',
    conditions: 'Daily dietary requirement applies strictly to B₁, B₂, B₆, and C',
    trap: 'Deficiency traps: B₁₂ → Pernicious anaemia; B₂ → Cheilosis; K → Clotting time delay.',
  },
  {
    id: 'mf7',
    name: 'Chargaff dsDNA Base-Pairing & Thermal Stability',
    category: 'Nucleic Acids',
    latex: '[\\text{A}] = [\\text{T}]\\ (2\\text{ H-bonds}),\\quad [\\text{G}] = [\\text{C}]\\ (3\\text{ H-bonds}),\\quad \\frac{[\\text{A}] + [\\text{G}]}{[\\text{T}] + [\\text{C}]} = 1',
    variables: 'Every G≡C base pair adds 3 H-bonds vs 2 H-bonds for A=T, elevating Tm proportionally to %GC',
    conditions: 'Holds universally across double-stranded genomic DNA',
    trap: 'Notice [A+G]/[T+C] = 1 universally (purines = pyrimidines), whereas [A+T]/[G+C] is species-specific!',
  },
  {
    id: 'mf8',
    name: 'Nucleoside vs Nucleotide Composition',
    category: 'Nucleic Acids',
    latex: '\\text{Nucleoside} = \\text{Base} + \\text{Pentose};\\qquad \\text{Nucleotide} = \\text{Base} + \\text{Pentose} + \\text{PO}_4^{3-}\\ (3^{\\prime}\\!\\rightarrow\\!5^{\\prime}\\text{ diester})',
    variables: 'DNA uses 2-deoxy-D-ribose + A, G, C, T; RNA uses D-ribose + A, G, C, U',
    conditions: 'Hydrolytic alkaline cleavage hits RNA preferentially at its reactive 2′–OH vicinal group',
    trap: 'Check terminology: Adenosine = nucleoside; Adenosine monophosphate (AMP) = nucleotide!',
  },
  {
    id: 'mf9',
    name: 'Endocrine Hormone Chemical Tripartition',
    category: 'Hormones',
    latex: '\\text{Tyrosine-Derived: Thyroxine (I}_4\\text{), Adrenaline} \\mid \\text{Peptides: Insulin, Glucagon} \\mid \\text{Steroids: Cortisol, Sex}',
    variables: 'Endocrine glands secrete hormones directly into circulation without ducts',
    conditions: 'Minute physiological concentration regulates homeostasis rapidly or chronically',
    trap: 'Thyroxine and Adrenaline are tyrosine amino derivatives — NOT steroid rings!',
  },
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'cb1',
    sourceModule: 'M1–M2 • Hemiacetals & Mutarotation',
    targetChapter: 'Aldehydes & Ketones (Ch 17)',
    relationship: 'Cyclic sugar anomers are intramolecular hemiacetals breaking & closing via carbonyl intermediates',
    takeaway: 'Understand dry-HCl acetal locking in Ch 17 and glycosidic non-reducing sucrose C1–C2 linkages become immediately obvious!',
  },
  {
    id: 'cb2',
    sourceModule: 'M3 • Zwitterions & pI Equilibria',
    targetChapter: 'Amines (Ch 18) & Ionic Equilibrium (Ch 8)',
    relationship: 'Internal acid–base proton transfer creates dipolar ⁺H₃N–CH(R)–COO⁻ salts',
    takeaway: 'Henderson–Hasselbalch ratios at low/neutral/high pH control amino acid charges and peptide purification by electrophoresis.',
  },
  {
    id: 'cb3',
    sourceModule: 'M3 • Enzyme Ea Reduction',
    targetChapter: 'Chemical Kinetics (Ch 12)',
    relationship: 'Biological catalysts create lower-Ea pathways without shifting ΔG or equilibrium',
    takeaway: 'Enzymes lower the activation barrier substantially compared to uncatalysed or acid-catalysed pathways, enabling rapid biochemical rates under mild physiological pH and 310 K.',
  },
  {
    id: 'cb4',
    sourceModule: 'M4 • Co-Containing Vitamin B₁₂',
    targetChapter: 'Coordination Compounds (Ch 6)',
    relationship: 'Corrin macrocycle chelates Cobalt(III) cleanly just like porphyrin in haemoglobin (Fe) or chlorophyll (Mg)',
    takeaway: 'Connect chelate macrocycles directly across bioinorganic chemistry and vitamins!',
  },
  {
    id: 'cb5',
    sourceModule: 'M5 • DNA Double Helix H-Bonding',
    targetChapter: 'Alcohols / Aldehydes & Equilibrium',
    relationship: 'Specific complementary hydrogen-bond geometry drives genetic replication fidelity',
    takeaway: 'A=T (2 H-bonds) and G≡C (3 H-bonds) dictate strand melting temperature and precise template synthesis.',
  },
  {
    id: 'cb6',
    sourceModule: 'M6 • Tyrosine & Steroid Frameworks',
    targetChapter: 'Phenols & Hydrocarbon Rings (Ch 14, 16)',
    relationship: 'Polysubstituted phenols/iodoarenes (thyroxine) and polycyclic frames (steroids) build hormones',
    takeaway: 'Hormone classification bridges functional-group synthesis straight into mammalian endocrinology.',
  },
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'M1 • Glucose Chemical Proofs & Ring Trap',
    question: 'Why does D-(+)-glucose fail to restore the pink colour of Schiff’s reagent or form a crystalline adduct with NaHSO₃ despite reacting with NH₂OH?',
    options: [
      'Glucose contains no –OH groups',
      'Over 99% of glucose exists as cyclic α/β-glucopyranose hemiacetal whose C-1 aldehyde is masked against weak nucleophiles like NaHSO₃/Schiff',
      'Glucose is actually a ketose sugar like fructose',
      'Hydroxyl groups oxidise Schiff’s reagent instantly',
    ],
    correctIndex: 1,
    explanation: 'The C-5 –OH cyclises onto C-1=O into stable 6-membered α/β hemiacetals; strong reagents like NH₂OH pull the trace open-chain equilibrium forward, whereas weak Schiff/NaHSO₃ cannot open the pyranose ring.',
  },
  {
    id: 'mc2',
    topicTag: 'M2 • Reducing Disaccharides vs Sucrose',
    question: 'Which pair lists ONLY non-reducing carbohydrates that give negative Tollens’ and Fehling’s tests?',
    options: [
      'Maltose and Lactose',
      'Sucrose and Starch (polysaccharide)',
      'D-(−)-Fructose and D-(+)-Glucose',
      'Maltose and Sucrose',
    ],
    correctIndex: 1,
    explanation: 'Sucrose joins C-1 of α-glucose to C-2 of β-fructose, locking both anomeric carbons; polysaccharides like starch/cellulose likewise tie up nearly all C-1 hemiacetals inside polymeric glycosidic chains.',
  },
  {
    id: 'mc3',
    topicTag: 'M3 • Amino Acid Chirality & Denaturation',
    question: 'During thermal denaturation (coagulation of egg-white protein on boiling), which level(s) of protein structure unfold while leaving peptide covalent chains intact?',
    options: [
      '1° primary sequence hydrolyses into free amino acids while 2° stays intact',
      '2° and 3° (and 4°) H-bonded/folded architectures unfold into random coils while 1° sequence remains unchanged',
      'Only peptide covalent ester links break',
      'Glycine becomes optically active on boiling',
    ],
    correctIndex: 1,
    explanation: 'Heat or strong pH breaks weak hydrogen bonds, hydrophobic packing, and ionic salt bridges maintaining 2° α-helix/β-sheet and 3° globular folds, without cleaving strong covalent 1° amide bonds.',
  },
  {
    id: 'mc4',
    topicTag: 'M4 • Vitamin Storage Exception & Deficiencies',
    question: 'Which water-soluble vitamin IS stored exceptionally inside the human liver (contains Cobalt), whose deficiency triggers pernicious anaemia?',
    options: [
      'Vitamin C (Ascorbic acid)',
      'Vitamin B₂ (Riboflavin)',
      'Vitamin B₁₂ (Cyanocobalamin)',
      'Vitamin K (Phylloquinone)',
    ],
    correctIndex: 2,
    explanation: 'Unlike B₁, B₂, B₆, and C (excreted continually in urine), Cobalt-bearing Vitamin B₁₂ is retained in the liver; deficiency impairs RBC haemoglobin synthesis (pernicious anaemia).',
  },
  {
    id: 'mc5',
    topicTag: 'M5–M6 • Chargaff Base Ratio & Hormones',
    question: 'If a double-stranded DNA sample contains 22% Cytosine (C) by molar fraction, what is the percentage of Adenine (A) bases, and which chemical hormone class does Thyroxine belong to?',
    options: [
      '28% Adenine; Thyroxine is an Amino Acid Derivative (iodinated tyrosine)',
      '22% Adenine; Thyroxine is a Steroid hormone',
      '56% Adenine; Thyroxine is a Polypeptide',
      '78% Adenine; Thyroxine is a Carbohydrate derivative',
    ],
    correctIndex: 0,
    explanation: 'By Chargaff rule: [G] = [C] = 22%, so [G+C] = 44%. The remaining 56% splits equally between [A] and [T] → [A] = 28%. Thyroxine is synthesised from the amino acid tyrosine + iodine.',
  },
];
