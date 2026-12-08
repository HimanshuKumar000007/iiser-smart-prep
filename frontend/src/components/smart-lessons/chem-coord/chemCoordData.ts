export interface ChemCh6ConceptMeta {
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

export const CHEM_CH6_MODULES: ChemCh6ConceptMeta[] = [
  {
    id: 'coord_werner_theory',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Werner’s Theory, Ligands & Nomenclature',
    title: 'Werner’s Theory and Experimental Foundations',
    shortTitle: 'Werner’s Theory',
    subtitle: 'Double salts vs coordination entities, primary vs secondary valencies, and AgCl precipitation.',
    labTitle: 'Werner Coordination Theory Explorer',
    readTime: '12 min',
  },
  {
    id: 'coord_ligands_terms',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Werner’s Theory, Ligands & Nomenclature',
    title: 'Coordination Chemistry Terminology and Ligand Classification',
    shortTitle: 'Ligands & Terms',
    subtitle: 'Donor atoms, ligand charge, denticity, ambidentate vs chelating ligands, and homoleptic/heteroleptic.',
    labTitle: 'Interactive Ligand Library and Denticity Explorer',
    readTime: '14 min',
  },
  {
    id: 'coord_cn_ox_geometry',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Werner’s Theory, Ligands & Nomenclature',
    title: 'Coordination Number, Oxidation State and Geometry',
    shortTitle: 'Coordination Number',
    subtitle: 'CN = Σ nᵢdᵢ, formal charge conservation, dⁿ counts, and coordination polyhedra (CN = 2 to 6).',
    labTitle: 'Three-Dimensional Coordination Complex Builder',
    readTime: '13 min',
  },
  {
    id: 'coord_iupac_nomenclature',
    moduleNumber: 4,
    part: 'Part A',
    partTitle: 'Werner’s Theory, Ligands & Nomenclature',
    title: 'IUPAC Nomenclature of Coordination Compounds',
    shortTitle: 'Nomenclature',
    subtitle: 'Systematic ligand names, bis/tris prefixes, alphabetical order, -ate anionic roots, and κ donor notation.',
    labTitle: 'Coordination Compound IUPAC Naming Studio',
    readTime: '15 min',
  },
  {
    id: 'coord_structural_isomerism',
    moduleNumber: 5,
    part: 'Part B',
    partTitle: 'Isomerism & Valence Bond Theory',
    title: 'Structural Isomerism in Coordination Compounds',
    shortTitle: 'Structural Isomerism',
    subtitle: 'Ionization, solvate/hydrate, linkage (κN/κO, κS/κN), and coordination sphere swapping isomers.',
    labTitle: 'Structural Isomer Explorer',
    readTime: '12 min',
  },
  {
    id: 'coord_geometrical_isomerism',
    moduleNumber: 6,
    part: 'Part B',
    partTitle: 'Isomerism & Valence Bond Theory',
    title: 'cis–trans and fac–mer Isomerism',
    shortTitle: 'Geometrical Isomerism',
    subtitle: '3D spatial equivalence, square-planar MA₂B₂, why tetrahedral lacks cis–trans, and octahedral fac–mer.',
    labTitle: 'Three-Dimensional Geometrical Isomerism Studio',
    readTime: '15 min',
  },
  {
    id: 'coord_optical_isomerism',
    moduleNumber: 7,
    part: 'Part B',
    partTitle: 'Isomerism & Valence Bond Theory',
    title: 'Chirality and Optical Isomerism',
    shortTitle: 'Optical Isomerism',
    subtitle: 'Nonsuperimposable mirror images, Δ and Λ tris-chelates, cis vs trans [Co(en)₂Cl₂]⁺, and racemates.',
    labTitle: 'Optical Isomerism and Chirality Simulator',
    readTime: '14 min',
  },
  {
    id: 'coord_vbt',
    moduleNumber: 8,
    part: 'Part B',
    partTitle: 'Isomerism & Valence Bond Theory',
    title: 'VBT, Hybridisation and Magnetic Behaviour',
    shortTitle: 'Valence Bond Theory',
    subtitle: 'Inner-orbital d²sp³ vs outer-orbital sp³d², [NiCl₄]²⁻ vs [Ni(CN)₄]²⁻, spin-only μ, and VBT limits.',
    labTitle: 'Valence Bond Theory and Hybridisation Explorer',
    readTime: '13 min',
  },
  {
    id: 'coord_cft_splitting',
    moduleNumber: 9,
    part: 'Part C',
    partTitle: 'Crystal Field Theory, Carbonyls & Applications',
    title: 'Crystal Field Splitting and Ligand Strength',
    shortTitle: 'Crystal Field Theory',
    subtitle: 'Barycentre derivation (−0.4/+0.6 Δₒ), tetrahedral inversion (Δₜ ≈ 4/9 Δₒ), square planar, spectrochemical series.',
    labTitle: 'Crystal Field Splitting Laboratory',
    readTime: '15 min',
  },
  {
    id: 'coord_cfse_spin_colour',
    moduleNumber: 10,
    part: 'Part C',
    partTitle: 'Crystal Field Theory, Carbonyls & Applications',
    title: 'CFSE, Pairing Energy, Colour and Magnetism',
    shortTitle: 'CFSE & Spin States',
    subtitle: 'High-spin vs low-spin d⁴–d⁷ competition, CFSE tables, [Fe(H₂O)₆]²⁺ vs [Fe(CN)₆]⁴⁻, colour & d⁰/d¹⁰.',
    labTitle: 'CFSE and Spin-State Studio',
    readTime: '16 min',
  },
  {
    id: 'coord_metal_carbonyls',
    moduleNumber: 11,
    part: 'Part C',
    partTitle: 'Crystal Field Theory, Carbonyls & Applications',
    title: 'Sigma Donation and Pi Back-Bonding',
    shortTitle: 'Metal Carbonyls',
    subtitle: 'CO synergic bonding, π* weakening effect on C–O bonds, Ni(CO)₄/Fe(CO)₅/Cr(CO)₆, and EAN/18e⁻ enrichment.',
    labTitle: 'Metal Carbonyl Synergic Bonding Visualizer',
    readTime: '12 min',
  },
  {
    id: 'coord_applications',
    moduleNumber: 12,
    part: 'Part C',
    partTitle: 'Crystal Field Theory, Carbonyls & Applications',
    title: 'Stability, Importance and Applications',
    shortTitle: 'Applications',
    subtitle: 'Stepwise/overall βₙ constants, chelate effect, EDTA analysis, haem/chlorophyll/B₁₂, cisplatin & metallurgy.',
    labTitle: 'Stability and Application Explorer',
    readTime: '14 min',
  },
];

export const CONCEPTS = CHEM_CH6_MODULES;
export type ConceptMeta = ChemCh6ConceptMeta;
