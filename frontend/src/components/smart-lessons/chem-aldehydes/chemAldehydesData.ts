export interface ChemCh17ConceptMeta {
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

export const CHEM_CH17_MODULES: ChemCh17ConceptMeta[] = [
  {
    id: 'co_structure_uses',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Carbonyl Structure & Preparations',
    title: 'Nomenclature, Carbonyl Structure & Practical Uses of Aldehydes/Ketones',
    shortTitle: 'Carbonyl & Uses',
    subtitle: 'sp² trigonal planar carbonyl (~120°), C=O dipolar resonance polarity vs C=C, IUPAC -al/-one vs formyl/oxo, and industrial uses.',
    labTitle: 'Carbonyl Geometry, Polarity & Uses Explorer',
    readTime: '11 min',
  },
  {
    id: 'co_preparations',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Carbonyl Structure & Preparations',
    title: 'Methods of Preparation of Aldehydes & Ketones',
    shortTitle: 'Prep Aldehydes/Ketones',
    subtitle: 'Rosenmund Pd–BaSO₄ reduction, Stephen & DIBAL-H nitrile reduction, Etard chromyl chloride, Gattermann–Koch, and acyl chloride + R₂Cd ketones.',
    labTitle: 'Named Carbonyl Synthesis Route Selector',
    readTime: '14 min',
  },
  {
    id: 'co_props_reactivity',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Carbonyl Structure & Preparations',
    title: 'Physical Properties & Why Aldehydes Beat Ketones in Nucleophilic Addition',
    shortTitle: 'Carbonyl Reactivity',
    subtitle: 'Dipole–dipole boiling trends vs alcohols/alkanes, and steric crowding + +I alkyl electron push slowing ketones relative to aldehydes.',
    labTitle: 'Nucleophilic Addition Reactivity Comparator',
    readTime: '12 min',
  },
  {
    id: 'co_nucleophilic_addition',
    moduleNumber: 4,
    part: 'Part B',
    partTitle: 'Carbonyl Reactions, Aldol & Cannizzaro',
    title: 'Nucleophilic Addition — HCN, NaHSO₃, Acetals & Ammonia Derivatives',
    shortTitle: 'Nucleophilic Addition',
    subtitle: 'Cyanohydrins, bisulfite purification adducts, dry HCl hemiacetals/acetals, and pH-tuned condensation with NH₂OH, hydrazine & 2,4-DNP.',
    labTitle: 'Carbonyl Adduct & pH-Optimal Condensation Lab',
    readTime: '14 min',
  },
  {
    id: 'co_redox_haloform',
    moduleNumber: 5,
    part: 'Part B',
    partTitle: 'Carbonyl Reactions, Aldol & Cannizzaro',
    title: 'Reductions (Clemmensen vs Wolff–Kishner), Tollens’, Fehling’s & Iodoform',
    shortTitle: 'Redox & Diagnostic Tests',
    subtitle: 'Acid-sensitive vs base-sensitive >C=O → >CH₂ deoxygenation, Tollens’ silver mirror, Fehling’s red Cu₂O test, and CH₃CO– iodoform test.',
    labTitle: 'Tollens / Fehling / Iodoform Diagnostic Matrix',
    readTime: '15 min',
  },
  {
    id: 'co_aldol_cannizzaro',
    moduleNumber: 6,
    part: 'Part B',
    partTitle: 'Carbonyl Reactions, Aldol & Cannizzaro',
    title: 'α-Hydrogen Acidity — Aldol vs Cannizzaro & Ring EAS',
    shortTitle: 'Aldol vs Cannizzaro',
    subtitle: 'Enolate stabilisation driving Aldol & Cross-Aldol condensation (with α-H) vs Cannizzaro self-redox disproportionation (zero α-H).',
    labTitle: 'Aldol vs Cannizzaro Predictor Studio',
    readTime: '15 min',
  },
  {
    id: 'cooh_structure_uses',
    moduleNumber: 7,
    part: 'Part C',
    partTitle: 'Carboxylic Acids — Structure, Acidity & Reactions',
    title: 'Carboxyl Group Structure, Nomenclature, Hydrogen-Bonded Dimers & Uses',
    shortTitle: 'Carboxyl & Dimers',
    subtitle: 'Carboxylic nomenclature (-oic vs carboxylic acid), planar non-ketonic carboxyl delocalisation, vapour-phase dimers, and industrial/food uses.',
    labTitle: 'Carboxylic Dimer Boiling & Nomenclature Explorer',
    readTime: '11 min',
  },
  {
    id: 'cooh_preparations',
    moduleNumber: 8,
    part: 'Part C',
    partTitle: 'Carboxylic Acids — Structure, Acidity & Reactions',
    title: 'Methods of Preparation of Carboxylic Acids',
    shortTitle: 'Prep Carboxylic Acids',
    subtitle: 'Jones/KMnO₄ oxidation, vigorous alkylbenzene side-chain cleavage, nitrile/amide/ester hydrolysis, and Grignard + CO₂ dry-ice carbonation.',
    labTitle: 'Carboxylic Synthesis Pathway Selector',
    readTime: '13 min',
  },
  {
    id: 'cooh_acidity',
    moduleNumber: 9,
    part: 'Part C',
    partTitle: 'Carboxylic Acids — Structure, Acidity & Reactions',
    title: 'Acidic Strength of Carboxylic Acids — Equivalent Resonance & Substituents',
    shortTitle: 'Carboxylic Acidity',
    subtitle: 'Why RCOOH (pKa ~4–5) beats phenols (~10) via two identical carboxylate resonance hybrids, −I/−R acceleration, +I slowdown, and pH checks.',
    labTitle: 'Carboxylic vs Phenol Substituent pKa Comparator',
    readTime: '14 min',
  },
  {
    id: 'cooh_reactions',
    moduleNumber: 10,
    part: 'Part C',
    partTitle: 'Carboxylic Acids — Structure, Acidity & Reactions',
    title: 'Chemical Reactions of Carboxylic Acids — NaHCO₃, SOCl₂, Decarboxylation & HVZ',
    shortTitle: 'Carboxylic Reactions',
    subtitle: 'Sodium bicarbonate CO₂ effervescence, acyl halide/ester/amide conversion, soda-lime/Kolbe decarboxylation, HVZ α-halogenation, and meta-EAS.',
    labTitle: 'Carboxylic Cleavage & HVZ α-Halogenation Studio',
    readTime: '15 min',
  },
];
