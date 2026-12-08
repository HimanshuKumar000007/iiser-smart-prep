export interface ChemCh14ConceptMeta {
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

export const CHEM_CH14_MODULES: ChemCh14ConceptMeta[] = [
  {
    id: 'hc_classification',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Classification & Alkanes',
    title: 'Classification of Hydrocarbons & Saturated vs Unsaturated Frameworks',
    shortTitle: 'Classification',
    subtitle: 'Aliphatic saturated alkanes, unsaturated alkenes & alkynes, cycloalkanes, benzenoid/non-benzenoid aromatics, and IHD checks.',
    labTitle: 'Hydrocarbon Family & Unsaturation Explorer',
    readTime: '11 min',
  },
  {
    id: 'hc_alkanes_prep_props',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Classification & Alkanes',
    title: 'Alkanes — Preparations, Boiling/Melting Alternation & Combustion',
    shortTitle: 'Alkanes Prep & Props',
    subtitle: 'Sabatier–Senderens hydrogenation, Wurtz C–C coupling (with odd-alkane limitation), decarboxylation, Kolbe electrolysis, and surface-area branching trends.',
    labTitle: 'Alkane Synthesis & Physical Trend Simulator',
    readTime: '14 min',
  },
  {
    id: 'hc_alkanes_reactions',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Classification & Alkanes',
    title: 'Free-Radical Halogenation Selectivity, Cracking & Aromatisation',
    shortTitle: 'Alkane Reactions',
    subtitle: 'Chain initiation/propagation/termination, why chlorination is faster/less selective (1:3.8:5) vs bromination (1:82:1600), isomerisation, and pyrolysis.',
    labTitle: 'Halogenation Selectivity & Product Yield Calculator',
    readTime: '15 min',
  },
  {
    id: 'hc_conformations',
    moduleNumber: 4,
    part: 'Part A',
    partTitle: 'Classification & Alkanes',
    title: 'Conformations of Ethane & n-Butane — Torsional & Steric Strain',
    shortTitle: 'Conformations',
    subtitle: 'Sawhorse & Newman projections, eclipsed vs staggered ethane (12.5 kJ/mol barrier), and anti vs gauche vs eclipsed n-butane energy landscape.',
    labTitle: 'Interactive Newman Dihedral Energy Explorer',
    readTime: '13 min',
  },
  {
    id: 'hc_alkenes_prep_geom',
    moduleNumber: 5,
    part: 'Part B',
    partTitle: 'Alkenes & Alkynes',
    title: 'Alkenes — Geometrical Isomerism, Lindlar/Birch Reductions & Eliminations',
    shortTitle: 'Alkenes Prep & cis/trans',
    subtitle: 'cis vs trans alkene dipole/boiling/melting contrasts, partial reduction of alkynes (cis-Lindlar vs trans-Na/NH₃), dehydrohalogenation & dehydration.',
    labTitle: 'Alkene Stereoisomer & Preparation Studio',
    readTime: '14 min',
  },
  {
    id: 'hc_alkenes_reactions',
    moduleNumber: 6,
    part: 'Part B',
    partTitle: 'Alkenes & Alkynes',
    title: 'Alkenes — Markovnikov, Peroxide (Kharasch) Effect, Baeyer’s & Ozonolysis',
    shortTitle: 'Alkene Reactions',
    subtitle: 'Carbocation vs radical addition regioselectivity (why HBr ONLY shows peroxide shift), Br₂/CCl₄ test, cold KMnO₄ dihydroxylation, and reductive ozonolysis.',
    labTitle: 'Markovnikov / Peroxide & Ozonolysis Predictor',
    readTime: '16 min',
  },
  {
    id: 'hc_alkynes',
    moduleNumber: 7,
    part: 'Part B',
    partTitle: 'Alkenes & Alkynes',
    title: 'Alkynes — Terminal Acidity, Kucherov Hydration & Cyclic Polymerisation',
    shortTitle: 'Alkynes',
    subtitle: 'Why HC≡CH > CH₂=CH₂ > CH₃–CH₃ acidity (sp 50% s-character), CaC₂ hydrolysis, Hg²⁺/H⁺ keto–enol tautomerisation, and red-hot Fe benzene trimerisation.',
    labTitle: 'Alkyne Acidity & Reaction Pathway Simulator',
    readTime: '14 min',
  },
  {
    id: 'hc_aromatic_huckel',
    moduleNumber: 8,
    part: 'Part C',
    partTitle: 'Aromatic Hydrocarbons & Toxicity',
    title: 'Aromaticity — Benzene Kekulé/Resonance Structure & Hückel (4n+2)π Rule',
    shortTitle: 'Aromaticity & Hückel',
    subtitle: 'Planar conjugated cyclic delocalisation, 139 pm equal C–C bonds, resonance stabilisation (150 kJ/mol), and aromatic vs anti-aromatic vs non-aromatic.',
    labTitle: 'Hückel (4n+2)π Aromaticity Classifier',
    readTime: '14 min',
  },
  {
    id: 'hc_eas_directing',
    moduleNumber: 9,
    part: 'Part C',
    partTitle: 'Aromatic Hydrocarbons & Toxicity',
    title: 'Electrophilic Aromatic Substitution (EAS) & Substituent Directing Effects',
    shortTitle: 'EAS & Directing Effects',
    subtitle: 'σ-complex (arenium ion) mechanism for nitration, halogenation, sulfonation, Friedel–Crafts alkylation/acylation (rearrangement & AlCl₃ traps), and o/p vs m control.',
    labTitle: 'Benzene EAS & Ring-Directing Studio',
    readTime: '16 min',
  },
  {
    id: 'hc_toxicity',
    moduleNumber: 10,
    part: 'Part C',
    partTitle: 'Aromatic Hydrocarbons & Toxicity',
    title: 'Polycyclic Aromatic Hydrocarbons — Carcinogenicity & Toxicity',
    shortTitle: 'Toxicity & PAHs',
    subtitle: 'Sources (incomplete tobacco/coal/diesel combustion), metabolic epoxidation & DNA intercalation of benzo[a]pyrene, benzene hematotoxicity, and safer replacements.',
    labTitle: 'PAH Structure & Bioactivation Toxicity Explorer',
    readTime: '10 min',
  },
];
