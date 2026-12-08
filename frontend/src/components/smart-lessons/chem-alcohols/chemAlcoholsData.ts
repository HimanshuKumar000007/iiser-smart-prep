export interface ChemCh16ConceptMeta {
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

export const CHEM_CH16_MODULES: ChemCh16ConceptMeta[] = [
  {
    id: 'alc_class_structures',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Classification, Structures, Preps & Acidity',
    title: 'Classification, Nomenclature & Structures of Alcohols, Phenols and Ethers',
    shortTitle: 'Class & Structures',
    subtitle: '1°/2°/3°, allylic/benzylic alcohols, mono/polyhydric phenols, symmetrical/mixed ethers, and sp³ O bond angles (108.9° vs 109° vs 111.7°).',
    labTitle: 'C–O–H / C–O–C Functional Group Geometry Explorer',
    readTime: '12 min',
  },
  {
    id: 'alc_prep_alcohols',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Classification, Structures, Preps & Acidity',
    title: 'Methods of Preparation of Alcohols',
    shortTitle: 'Prep Alcohols',
    subtitle: 'Acid-catalysed hydration vs hydroboration–oxidation (anti-Markovnikov syn), NaBH₄/LiAlH₄ carbonyl reduction, and Grignard addition.',
    labTitle: 'Alcohol Synthesis & Grignard Carbonyl Builder',
    readTime: '14 min',
  },
  {
    id: 'alc_prep_phenols_props',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Classification, Structures, Preps & Acidity',
    title: 'Preparation of Phenols & Physical H-Bonding Properties',
    shortTitle: 'Prep Phenols & H-Bonds',
    subtitle: 'Dow chlorobenzene hydrolysis, benzenesulfonic acid fusion, diazonium warming, Cumene hydroperoxide process, and boiling/solubility trends.',
    labTitle: 'Phenol Synthesis & H-Bonding Boiling Studio',
    readTime: '13 min',
  },
  {
    id: 'alc_acidity',
    moduleNumber: 4,
    part: 'Part A',
    partTitle: 'Classification, Structures, Preps & Acidity',
    title: 'Acidic Strength of Alcohols & Phenols — Electronic & Resonance Factors',
    shortTitle: 'Acidity & pKa',
    subtitle: 'Why ROH (pKa 16–18) < H₂O (15.7) < Phenol (10.0), 1° > 2° > 3° alcohols, −NO₂/+CH₃ substituent shifts, and o- vs p-nitrophenol H-bonding.',
    labTitle: 'Alcohol & Substituted Phenol pKa Comparator',
    readTime: '15 min',
  },
  {
    id: 'alc_alcohol_reactions',
    moduleNumber: 5,
    part: 'Part B',
    partTitle: 'Reactions & Commercial Alcohols',
    title: 'Chemical Reactions of Alcohols — Lucas Test, Dehydration & Oxidation',
    shortTitle: 'Alcohol Reactions',
    subtitle: 'Esterification & aspirin synthesis, Lucas HCl/ZnCl₂ rate (3° > 2° > 1°), 443 K vs 413 K dehydration, PCC vs KMnO₄, and Cu/573 K.',
    labTitle: 'Lucas Test, Dehydration & Oxidation Diagnostic Lab',
    readTime: '15 min',
  },
  {
    id: 'alc_phenol_reactions',
    moduleNumber: 6,
    part: 'Part B',
    partTitle: 'Reactions & Commercial Alcohols',
    title: 'Reactions of Phenols — Bromination, Nitration, Kolbe & Reimer–Tiemann',
    shortTitle: 'Phenol Reactions',
    subtitle: 'Solvent-controlled bromination (CS₂ vs H₂O), picric acid, Kolbe–Schmitt salicylate synthesis, Reimer–Tiemann (:CCl₂ carbene), Zn dust & oxidation.',
    labTitle: 'Phenol Named-Reaction & EAS Studio',
    readTime: '15 min',
  },
  {
    id: 'alc_commercial',
    moduleNumber: 7,
    part: 'Part B',
    partTitle: 'Reactions & Commercial Alcohols',
    title: 'Some Commercially Important Alcohols — Methanol & Ethanol',
    shortTitle: 'Commercial Alcohols',
    subtitle: 'Syngas methanol ("wood spirit") optic toxicity, molasses fermentation (invertase + zymase), azeotropic rectified spirit, and denaturation.',
    labTitle: 'Methanol Syngas & Ethanol Fermentation Explorer',
    readTime: '10 min',
  },
  {
    id: 'alc_williamson_ethers',
    moduleNumber: 8,
    part: 'Part C',
    partTitle: 'Ethers — Williamson Synthesis, Cleavage & Anisole',
    title: 'Preparation of Ethers & The Williamson Ether Synthesis',
    shortTitle: 'Williamson Ethers',
    subtitle: 'Dehydration of 1° alcohols at 413 K and SN2 Williamson coupling: choosing 3° alkoxide + 1° alkyl halide to avoid E2 elimination.',
    labTitle: 'Williamson Ether Synthesis Pair Validator',
    readTime: '14 min',
  },
  {
    id: 'alc_ether_hi_cleavage',
    moduleNumber: 9,
    part: 'Part C',
    partTitle: 'Ethers — Williamson Synthesis, Cleavage & Anisole',
    title: 'Physical Properties & Hot Conc. HI Cleavage of Ethers',
    shortTitle: 'Ether HI Cleavage',
    subtitle: 'Lack of intermolecular H-bonding vs alcohols, SN2 vs SN1 HI cleavage selectivity (3° R⁺ traps!), and exclusive Ar–O bond retention in anisole.',
    labTitle: 'Hot Concentrated HI Cleavage Predictor',
    readTime: '15 min',
  },
  {
    id: 'alc_anisole_eas',
    moduleNumber: 10,
    part: 'Part C',
    partTitle: 'Ethers — Williamson Synthesis, Cleavage & Anisole',
    title: 'Electrophilic Aromatic Substitution of Anisole (+R Activation)',
    shortTitle: 'Anisole EAS',
    subtitle: 'How –OCH₃ directs ortho/para (major para isomer) in mild catalyst-free bromination, Friedel–Crafts alkylation/acylation, and nitration.',
    labTitle: 'Anisole EAS Regioselectivity Studio',
    readTime: '11 min',
  },
];
