export interface ChemCh5ConceptMeta {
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

export const CHEM_CH5_MODULES: ChemCh5ConceptMeta[] = [
  {
    id: 'df_position_classification',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Classification, Electronic Structure & Physical Properties',
    title: 'Position of d- and f-Block Elements',
    shortTitle: 'Position & Class',
    subtitle: 'Groups 3–12, four transition series, f-block rows, and why Zn/Cd/Hg differ from Cu.',
    labTitle: 'Transition and Inner Transition Element Periodic Table',
    readTime: '11 min',
  },
  {
    id: 'df_electronic_config',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Classification, Electronic Structure & Physical Properties',
    title: 'Electronic Configurations of Transition Elements',
    shortTitle: 'Electronic Config',
    subtitle: '(n−1)d¹⁻¹⁰ ns⁰⁻² ground states, Cr/Cu/Pd exceptions, ns removal in ions, and formal d counts.',
    labTitle: 'Transition Metal Electronic Configuration Builder',
    readTime: '14 min',
  },
  {
    id: 'df_physical_properties',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Classification, Electronic Structure & Physical Properties',
    title: 'General Physical Properties and Periodic Trends',
    shortTitle: 'Physical Trends',
    subtitle: 'Metallic bonding, atomization enthalpies, melting points, densities, radii, and Zr–Hf parity.',
    labTitle: 'Transition Metal Physical Property Explorer',
    readTime: '14 min',
  },
  {
    id: 'df_oxidation_states',
    moduleNumber: 4,
    part: 'Part A',
    partTitle: 'Classification, Electronic Structure & Physical Properties',
    title: 'Variable Oxidation States, Stability and Reactivity',
    shortTitle: 'Oxidation States',
    subtitle: 'Why Mn reaches +7, Ru/Os reach +8, E° thermodynamics, Cu²⁺ vs Cu⁺ disproportionation.',
    labTitle: 'Oxidation State and Stability Studio',
    readTime: '15 min',
  },
  {
    id: 'df_magnetic_properties',
    moduleNumber: 5,
    part: 'Part B',
    partTitle: 'Magnetism, Colour, Catalysis & Key Compounds',
    title: 'Unpaired Electrons and Magnetic Moment',
    shortTitle: 'Magnetic Moment',
    subtitle: 'Orbital occupation boxes, spin-only μ_so = √(n(n+2)) BM derivation, high/low spin, and limits.',
    labTitle: 'd-Orbital Occupation and Magnetic Moment Calculator',
    readTime: '13 min',
  },
  {
    id: 'df_coloured_ions',
    moduleNumber: 6,
    part: 'Part B',
    partTitle: 'Magnetism, Colour, Catalysis & Key Compounds',
    title: 'Origin of Colour in Transition-Metal Compounds',
    shortTitle: 'Coloured Ions',
    subtitle: 'Crystal-field d–d splitting, complementary absorption, d⁰/d¹⁰ cases, and LMCT oxoanion colour.',
    labTitle: 'Transition Metal Colour and Electronic Transition Explorer',
    readTime: '13 min',
  },
  {
    id: 'df_general_chemistry',
    moduleNumber: 7,
    part: 'Part B',
    partTitle: 'Magnetism, Colour, Catalysis & Key Compounds',
    title: 'Complexes, Catalysis, Alloys and Interstitial Compounds',
    shortTitle: 'Complexes & Alloys',
    subtitle: 'Coordination affinity, variable-valence catalysis pathways, interstitial carbides/nitrides, and alloys.',
    labTitle: 'Transition Metal Chemistry and Materials Laboratory',
    readTime: '13 min',
  },
  {
    id: 'df_oxides_dichromate',
    moduleNumber: 8,
    part: 'Part B',
    partTitle: 'Magnetism, Colour, Catalysis & Key Compounds',
    title: 'Transition-Metal Oxides and Potassium Dichromate',
    shortTitle: 'Dichromate (Cr)',
    subtitle: 'CrO→Cr₂O₃→CrO₃ acid-base trend, chromate–dichromate equilibrium, 3D structures, and 6e⁻ oxidations.',
    labTitle: 'Chromate–Dichromate and Redox Chemistry Studio',
    readTime: '15 min',
  },
  {
    id: 'df_permanganate',
    moduleNumber: 9,
    part: 'Part B',
    partTitle: 'Magnetism, Colour, Catalysis & Key Compounds',
    title: 'Potassium Permanganate and Redox Chemistry',
    shortTitle: 'Permanganate (Mn)',
    subtitle: 'MnO₄²⁻ disproportionation, 5e⁻/3e⁻/1e⁻ medium-dependent reductions, equivalent mass, and oxidations.',
    labTitle: 'Permanganate Medium and Redox Reaction Laboratory',
    readTime: '16 min',
  },
  {
    id: 'df_lanthanoids',
    moduleNumber: 10,
    part: 'Part C',
    partTitle: 'Inner Transition Elements & Integrated Chemistry',
    title: 'Lanthanoid Configurations, Properties and Contraction',
    shortTitle: 'Lanthanoids (4f)',
    subtitle: 'Systematic Ln³⁺ 4f⁰→4f¹⁴ filling, Ce⁴⁺/Eu²⁺/Yb²⁺ states, 4f shielding, contraction, and Zr–Hf impact.',
    labTitle: 'Lanthanoid Electronic Configuration and Contraction Explorer',
    readTime: '15 min',
  },
  {
    id: 'df_actinoids',
    moduleNumber: 11,
    part: 'Part C',
    partTitle: 'Inner Transition Elements & Integrated Chemistry',
    title: 'Actinoid Configurations and General Properties',
    shortTitle: 'Actinoids (5f)',
    subtitle: '5f/6d/7s degeneracy, wider oxidation states, greater covalent bonding, contraction, and radioactivity.',
    labTitle: 'Lanthanoid–Actinoid Comparison Studio',
    readTime: '13 min',
  },
  {
    id: 'df_applications_integrated',
    moduleNumber: 12,
    part: 'Part C',
    partTitle: 'Inner Transition Elements & Integrated Chemistry',
    title: 'Applications and Integrated d- and f-Block Chemistry',
    shortTitle: 'Applications & Synth',
    subtitle: 'Metallurgy, catalysts, NdFeB magnets, phosphors, bio-metals, and 11-step structure-to-property reasoning.',
    labTitle: 'Advanced d- and f-Block Element Comparison Laboratory',
    readTime: '14 min',
  },
];

export const CONCEPTS = CHEM_CH5_MODULES;
export type ConceptMeta = ChemCh5ConceptMeta;
