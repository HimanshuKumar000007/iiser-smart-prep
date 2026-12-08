export interface ChemCh18ConceptMeta {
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

export const CHEM_CH18_MODULES: ChemCh18ConceptMeta[] = [
  {
    id: 'amine_structure_naming',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Structure, Preparation & Basicity of Amines',
    title: 'Structure, Classification (1°/2°/3°) & IUPAC Nomenclature of Amines',
    shortTitle: 'Structure & Naming',
    subtitle: 'Pyramidal sp³ nitrogen (~108°), simple vs mixed 2°/3° amines, chiral nitrogen inversion, and IUPAC -amine vs N-alkyl prefixes.',
    labTitle: 'Amine Degree & IUPAC Nomenclature Classifier',
    readTime: '11 min',
  },
  {
    id: 'amine_preparations',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Structure, Preparation & Basicity of Amines',
    title: 'Methods of Preparation — Gabriel Phthalimide & Hoffmann Bromamide',
    shortTitle: 'Prep of Amines',
    subtitle: 'Nitro reduction, ammonolysis polyalkylation pitfall, nitrile/amide LiAlH₄ reduction, Gabriel pure 1° aliphatic synthesis, and Hoffmann −1 C step-down.',
    labTitle: 'Amine Synthesis Strategy & Yield Selector',
    readTime: '14 min',
  },
  {
    id: 'amine_physical_basicity',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Structure, Preparation & Basicity of Amines',
    title: 'Physical Properties & Basic Character — Gas Phase vs Aqueous pKb Solvation',
    shortTitle: 'Basicity & pKb',
    subtitle: 'Hydrogen-bonded boiling order (RCOOH > ROH > 1° > 2° > 3°), why 2° > 1° > 3° (methyl) vs 2° > 3° > 1° (ethyl) in water, and arylamine resonance.',
    labTitle: 'Gas vs Aqueous Basicity & Amine pH Studio',
    readTime: '15 min',
  },
  {
    id: 'amine_reactions_tests',
    moduleNumber: 4,
    part: 'Part B',
    partTitle: 'Chemical Reactions & Aniline EAS',
    title: 'Alkylation, Acylation, Carbylamine Isocyanide Test & Nitrous Acid Reactions',
    shortTitle: 'Carbylamine & HNO₂',
    subtitle: 'Acyl chloride amide masking, chloroform + alc. KOH Carbylamine foul smell selective for 1° amines, and HNO₂ discrimination across 1°/2°/3° amines.',
    labTitle: '1°/2°/3° Chemical Reagent Diagnostic Studio',
    readTime: '13 min',
  },
  {
    id: 'amine_hinsberg_test',
    moduleNumber: 5,
    part: 'Part B',
    partTitle: 'Chemical Reactions & Aniline EAS',
    title: 'Hinsberg’s Reagent (Benzenesulfonyl Chloride) Separation & Identification',
    shortTitle: 'Hinsberg Test',
    subtitle: 'How C₆H₅SO₂Cl cleanly separates 1° (alkali-soluble sulfonamide), 2° (alkali-insoluble sulfonamide), and 3° (no reaction / dissolves in HCl) amines.',
    labTitle: 'Interactive Hinsberg Mixture Separator Lab',
    readTime: '12 min',
  },
  {
    id: 'aniline_eas',
    moduleNumber: 6,
    part: 'Part B',
    partTitle: 'Chemical Reactions & Aniline EAS',
    title: 'Electrophilic Substitution of Aniline — Tribromination, Meta Nitration & Friedel–Crafts Failure',
    shortTitle: 'Aniline EAS Traps',
    subtitle: 'Over-activation giving 2,4,6-tribromoaniline, the 47% meta-nitroaniline anilinium trap, acetanilide protection, and AlCl₃ salt stopping Friedel–Crafts.',
    labTitle: 'Aniline EAS Product & Protection Predictor',
    readTime: '14 min',
  },
  {
    id: 'diazonium_prep_stability',
    moduleNumber: 7,
    part: 'Part C',
    partTitle: 'Diazonium Salts & Aromatic Synthesis',
    title: 'Diazotisation of Aromatic Amines & Stability of Arenediazonium Salts',
    shortTitle: 'Diazonium Prep',
    subtitle: 'Cold 273–278 K NaNO₂ + HCl diazotisation, resonance stabilisation of ArN₂⁺ vs instantaneous decomposition of RN₂⁺, and physical properties.',
    labTitle: 'Diazonium Temperature & Stability Explorer',
    readTime: '11 min',
  },
  {
    id: 'diazonium_displacement',
    moduleNumber: 8,
    part: 'Part C',
    partTitle: 'Diazonium Salts & Aromatic Synthesis',
    title: 'Reactions Replacing –N₂⁺ — Sandmeyer, Gattermann, Balz–Schiemann & Deamination',
    shortTitle: 'N₂⁺ Displacement',
    subtitle: 'Replacing N₂⁺ cleanly with –Cl/–Br/–CN (Cu₂X₂ vs Cu/HX), –I (KI), –F (HBF₄/Δ), –OH (warm H₂O), –NO₂, and complete –H reduction (H₃PO₂/EtOH).',
    labTitle: 'Arenediazonium Functional Group Converter',
    readTime: '14 min',
  },
  {
    id: 'diazonium_coupling_dyes',
    moduleNumber: 9,
    part: 'Part C',
    partTitle: 'Diazonium Salts & Aromatic Synthesis',
    title: 'Azo Coupling Reactions — pH Control & Synthesis of Coloured Azo Dyes',
    shortTitle: 'Azo Dye Coupling',
    subtitle: 'Retention of N=N bond via weak ArN₂⁺ electrophilic attack at para positions: alkaline phenol (orange dye, pH 9–10) vs acidic aniline (yellow dye, pH 4–5).',
    labTitle: 'Azo Coupling pH Window & Dye Color Lab',
    readTime: '11 min',
  },
  {
    id: 'diazonium_aromatic_synthesis',
    moduleNumber: 10,
    part: 'Part C',
    partTitle: 'Diazonium Salts & Aromatic Synthesis',
    title: 'Importance of Diazonium Salts in Multi-Step Aromatic Synthesis',
    shortTitle: 'Aromatic Synthesis',
    subtitle: 'Designing indirect routes impossible by direct EAS: 1,3,5-tribromobenzene, m-bromophenol, 4-bromoaniline protection-deamination, and fluoroarenes.',
    labTitle: 'Multi-Step Arenediazonium Retrosynthesis Builder',
    readTime: '14 min',
  },
];
