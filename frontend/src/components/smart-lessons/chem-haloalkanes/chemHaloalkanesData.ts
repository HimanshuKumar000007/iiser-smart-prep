export interface ChemCh15ConceptMeta {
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

export const CHEM_CH15_MODULES: ChemCh15ConceptMeta[] = [
  {
    id: 'hx_classification_naming',
    moduleNumber: 1,
    part: 'Part A',
    partTitle: 'Classification, C–X Bond & Preparations',
    title: 'Classification & Nomenclature of Haloalkanes and Haloarenes',
    shortTitle: 'Classification & Naming',
    subtitle: 'Monohalides vs dihalides (geminal/vicinal), sp³ alkyl/allylic/benzylic vs sp² vinylic/aryl carbons, and common vs IUPAC names.',
    labTitle: 'Halide Class & Carbon Environment Explorer',
    readTime: '11 min',
  },
  {
    id: 'hx_cx_bond',
    moduleNumber: 2,
    part: 'Part A',
    partTitle: 'Classification, C–X Bond & Preparations',
    title: 'Nature of the C–X Bond — Polarity, Length, Enthalpy & Dipole Trends',
    shortTitle: 'Nature of C–X Bond',
    subtitle: 'Electronegativity polarisation C(δ+)–X(δ−), why CH₃Cl has higher dipole moment than CH₃F, and bond strength C–F > C–Cl > C–Br > C–I.',
    labTitle: 'C–X Bond Metrics & Dipole Comparator',
    readTime: '12 min',
  },
  {
    id: 'hx_prep_haloalkanes',
    moduleNumber: 3,
    part: 'Part A',
    partTitle: 'Classification, C–X Bond & Preparations',
    title: 'Methods of Preparation of Haloalkanes',
    shortTitle: 'Prep Haloalkanes',
    subtitle: 'Alcohols with HX/ZnCl₂, PX₃, PCl₅, Darzens SOCl₂, alkane/alkene routes, Finkelstein iodination, and Swarts fluorination.',
    labTitle: 'Haloalkane Synthetic Route Selector',
    readTime: '14 min',
  },
  {
    id: 'hx_prep_haloarenes_props',
    moduleNumber: 4,
    part: 'Part A',
    partTitle: 'Classification, C–X Bond & Preparations',
    title: 'Preparation of Haloarenes & Physical Properties',
    shortTitle: 'Prep Haloarenes & Props',
    subtitle: 'Electrophilic aromatic halogenation, Sandmeyer & diazonium routes, and boiling/melting symmetry (p- vs o/m-dichlorobenzene) & insolubility.',
    labTitle: 'Diazonium Sandmeyer & Physical Trend Studio',
    readTime: '13 min',
  },
  {
    id: 'hx_sn1_sn2',
    moduleNumber: 5,
    part: 'Part B',
    partTitle: 'Substitution, Stereochemistry & Eliminations',
    title: 'Nucleophilic Substitution — SN1 vs SN2 & Ambident Nucleophiles',
    shortTitle: 'SN1 vs SN2',
    subtitle: 'Second-order backside inversion vs first-order carbocation kinetics, substrate/solvent/leaving-group controls, and KCN vs AgCN ambident regioselectivity.',
    labTitle: 'SN1 vs SN2 & Ambident Outcome Predictor',
    readTime: '16 min',
  },
  {
    id: 'hx_stereochemistry',
    moduleNumber: 6,
    part: 'Part B',
    partTitle: 'Substitution, Stereochemistry & Eliminations',
    title: 'Optical Activity, Chirality, Retention, Inversion & Racemisation',
    shortTitle: 'Stereochemistry',
    subtitle: 'Asymmetric carbons, plane-polarised light rotation, enantiomers vs diastereomers vs meso forms, Walden inversion (SN2), and racemisation (SN1).',
    labTitle: 'Chirality & Specific Rotation Calculator',
    readTime: '15 min',
  },
  {
    id: 'hx_elimination_grignard',
    moduleNumber: 7,
    part: 'Part B',
    partTitle: 'Substitution, Stereochemistry & Eliminations',
    title: 'Dehydrohalogenation (Elimination), Grignard Reagents & Metal Couplings',
    shortTitle: 'Elimination & Grignard',
    subtitle: 'β-Elimination Zaitsev rule, substitution vs elimination competition, moisture-sensitive R–Mg–X Grignard preparation, and Wurtz–Fittig / Fittig.',
    labTitle: 'Zaitsev Elimination & Grignard Reactivity Lab',
    readTime: '14 min',
  },
  {
    id: 'hx_haloarene_reactions',
    moduleNumber: 8,
    part: 'Part B',
    partTitle: 'Substitution, Stereochemistry & Eliminations',
    title: 'Chemical Reactions of Haloarenes — Low Reactivity, SNAr & EAS',
    shortTitle: 'Haloarene Reactions',
    subtitle: 'Four reasons aryl halides resist mild SN reactions, Dow process harsh conditions, −NO₂ ortho/para activation, and o/p-directing EAS.',
    labTitle: 'Haloarene Reactivity & SNAr Activator Studio',
    readTime: '14 min',
  },
  {
    id: 'hx_polyhalogen_halomethanes',
    moduleNumber: 9,
    part: 'Part C',
    partTitle: 'Polyhalogen Compounds',
    title: 'Polyhalogen Compounds I — CH₂Cl₂, CHCl₃, CHI₃ & CCl₄',
    shortTitle: 'Halomethanes',
    subtitle: 'Solvent toxicity, chloroform photo-oxidation to lethal phosgene (COCl₂) prevented by dark amber bottles + ethanol, iodoform antiseptic, and CCl₄.',
    labTitle: 'Chloroform–Phosgene Preservation & Halomethane Lab',
    readTime: '11 min',
  },
  {
    id: 'hx_freons_ddt',
    moduleNumber: 10,
    part: 'Part C',
    partTitle: 'Polyhalogen Compounds',
    title: 'Polyhalogen Compounds II — Freons (CFCs) & DDT',
    shortTitle: 'Freons & DDT',
    subtitle: 'Freon-12 synthesis via Swarts reaction, stratospheric Cl• catalytic ozone destruction chain, and DDT structure, persistence & bioaccumulation.',
    labTitle: 'Stratospheric Ozone Depletion & Polyhalogen Matrix',
    readTime: '11 min',
  },
];
