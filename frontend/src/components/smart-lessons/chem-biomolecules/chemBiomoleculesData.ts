export interface ChemCh19ConceptMeta {
  id: string;
  moduleNumber: number;
  part: 'Part A' | 'Part B' | 'Part C';
  partTitle: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  labTitle: string;
  readTime: string;
}

export const CHEM_CH19_MODULES: ChemCh19ConceptMeta[] = [
  {
    id: 'carb_classification',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Carbohydrates — Monosaccharides to Polysaccharides',
    title: 'Carbohydrates — Classification, Aldoses vs Ketoses & Reducing Sugars',
    shortTitle: 'Carbohydrate Class',
    subtitle: 'Hydrates of carbon rule vs exceptions (CH₃COOH, rhamnose), monosaccharides/oligosaccharides/polysaccharides, and Tollens’ reducing definition.',
    labTitle: 'Sugar Classification & Reducing Status Lab',
    readTime: '11 min',
  },
  {
    id: 'glucose_structure',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Carbohydrates — Monosaccharides to Polysaccharides',
    title: 'Glucose Structure — Open-Chain Chemical Proofs, Pyranose Anomers & Mutarotation',
    shortTitle: 'Glucose & Anomers',
    subtitle: 'HI/red P, NH₂OH, HCN, Br₂ water (gluconic) vs conc. HNO₃ (saccharic), Ac₂O (5 –OH), Schiff/NaHSO₃ failure, and α/β C-1 anomers.',
    labTitle: 'Glucose Structural Proof & Mutarotation Studio',
    readTime: '15 min',
  },
  {
    id: 'fructose_poly',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Carbohydrates — Monosaccharides to Polysaccharides',
    title: 'Fructose, Disaccharides (Invert Sugar) & Polysaccharides (Starch, Cellulose, Glycogen)',
    shortTitle: 'Disaccharides & Poly',
    subtitle: 'Sucrose C1–C2 non-reducing linkage & invert sugar sign reversal (+66.5° → −20°), maltose, lactose, amylose vs amylopectin, and β-1,4 cellulose.',
    labTitle: 'Glycosidic Linkage & Invert Sugar Optical Explorer',
    readTime: '14 min',
  },
  {
    id: 'amino_acids',
    moduleNumber: 4,
    part: 'Part B',
    partTitle: 'Proteins, Enzymes & Vitamins',
    title: 'α-Amino Acids — Classification, Essential List, Zwitterions & Isoelectric Point',
    shortTitle: 'Amino Acids & pI',
    subtitle: 'Neutral/acidic/basic side chains, L-configuration stereochemistry (glycine achiral exception), dipolar zwitterion pH shifts, and pI calculations.',
    labTitle: 'Zwitterion Charge State & Isoelectric Point (pI) Calculator',
    readTime: '14 min',
  },
  {
    id: 'proteins_structure',
    moduleNumber: 5,
    part: 'Part B',
    partTitle: 'Proteins, Enzymes & Vitamins',
    title: 'Peptide Bonds, Fibrous vs Globular Proteins, 1°–4° Structure & Denaturation',
    shortTitle: 'Protein Architecture',
    subtitle: 'Planar –CONH– amide linkages, α-helix (intramolecular H-bond) vs β-pleated sheet, disulphide/H-bond 3° folding, and irreversible coagulation.',
    labTitle: 'Protein Structural Hierarchy & Denaturation Explorer',
    readTime: '12 min',
  },
  {
    id: 'enzymes_biocatalysis',
    moduleNumber: 6,
    part: 'Part B',
    partTitle: 'Proteins, Enzymes & Vitamins',
    title: 'Enzymes — Biocatalytic Specificity, Cofactors & Activation Energy Mechanism',
    shortTitle: 'Enzymes',
    subtitle: 'Globular protein catalysts lowering Ea enormously (maltase, invertase, urease), enzyme-substrate lock-and-key complementarity, and pH/T optima.',
    labTitle: 'Enzyme Specificity & Activation Energy Comparator',
    readTime: '10 min',
  },
  {
    id: 'vitamins',
    moduleNumber: 7,
    part: 'Part B',
    partTitle: 'Proteins, Enzymes & Vitamins',
    title: 'Vitamins — Fat-Soluble vs Water-Soluble Storage & Deficiency Diseases',
    shortTitle: 'Vitamins & Diseases',
    subtitle: 'Lipophilic A, D, E, K stored in liver/adipose vs B-complex & C excreted in urine (plus Cobalt-bearing B₁₂ storage exception) and exam deficiency tables.',
    labTitle: 'Vitamin Solubility & Deficiency Diagnostic Matrix',
    readTime: '11 min',
  },
  {
    id: 'nucleic_acids_units',
    moduleNumber: 8,
    part: 'Part C',
    partTitle: 'Nucleic Acids & Hormones',
    title: 'Nucleic Acids — Pentose Sugars, Purines/Pyrimidines, Nucleosides & Nucleotides',
    shortTitle: 'Nucleic Units',
    subtitle: 'β-D-Ribose vs 2-deoxy-D-ribose, Adenine/Guanine vs Cytosine/Thymine/Uracil, 1′-N-glycosidic nucleosides, and 3′→5′ phosphodiester nucleotides.',
    labTitle: 'Nucleoside vs Nucleotide & DNA/RNA Component Builder',
    readTime: '13 min',
  },
  {
    id: 'dna_rna_functions',
    moduleNumber: 9,
    part: 'Part C',
    partTitle: 'Nucleic Acids & Hormones',
    title: 'DNA Double Helix, Chargaff Pairing (A=T, G≡C), RNA Types & Biological Functions',
    shortTitle: 'DNA & RNA Helix',
    subtitle: 'Watson–Crick antiparallel H-bonded strands (2 vs 3 H-bonds), Chargaff molar ratios, mRNA/rRNA/tRNA roles, replication, and DNA fingerprinting.',
    labTitle: 'DNA Chargaff Base-Pair & H-Bond Counter Lab',
    readTime: '12 min',
  },
  {
    id: 'hormones',
    moduleNumber: 10,
    part: 'Part C',
    partTitle: 'Nucleic Acids & Hormones',
    title: 'Hormones — Chemical Classification (Steroids, Polypeptides, Amino Derivatives) & Roles',
    shortTitle: 'Hormones',
    subtitle: 'Intercellular endocrine messengers: insulin/glucagon glucose homeostasis, thyroxine (iodine metabolic regulator), adrenaline, and sex/adrenal steroids.',
    labTitle: 'Endocrine Hormone Class & Disorder Explorer',
    readTime: '11 min',
  },
];
