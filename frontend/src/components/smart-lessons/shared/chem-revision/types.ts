export type TopicPriority = 'Medium' | 'High' | 'Very High';
export type ModulePriority = 'Core' | 'High' | 'Very High';
export type RevisionMode = 'quick' | 'complete' | 'recall';

export type ActiveRecallCategory =
  | 'Definition'
  | 'Law'
  | 'Formula'
  | 'Distinction'
  | 'Atomic Mass'
  | 'Mole Conversion'
  | 'Balancing'
  | 'Limiting Reagent'
  | 'Stoichiometry'
  | 'Subatomic Particles'
  | 'Atomic Models'
  | 'Radiation & Quanta'
  | 'Photoelectric Effect'
  | 'Bohr Model'
  | 'Spectral Series'
  | 'Matter Waves'
  | 'Uncertainty'
  | 'Quantum Numbers'
  | 'Orbitals & Nodes'
  | 'Electronic Configuration'
  | 'Physical Constants'
  | 'Periodic History'
  | 'Modern Table & IUPAC'
  | 'Config & Position'
  | 's/p/d/f Blocks'
  | 'Shielding & Zeff'
  | 'Atomic & Ionic Radii'
  | 'Ionization Enthalpy'
  | 'Electron Gain Enthalpy'
  | 'Electronegativity'
  | 'Valency & Oxides'
  | 'Lewis & Formal Charge'
  | 'Ionic & Fajans'
  | 'Bond Parameters & Dipole'
  | 'VSEPR Geometry'
  | 'Valence Bond & Overlap'
  | 'Hybridisation'
  | 'Molecular Orbital Theory'
  | 'Homonuclear Diatomics'
  | 'Hydrogen Bonding'
  | 'd/f Position & Config'
  | 'Transition Properties'
  | 'Oxidation & Redox'
  | 'Magnetism & Colour'
  | 'K₂Cr₂O₇ & KMnO₄'
  | 'Lanthanoids & Contraction'
  | 'Actinoids & Applications'
  | 'Werner & Terminology'
  | 'IUPAC Nomenclature'
  | 'Coordination Isomerism'
  | 'VBT & CFT Bonding'
  | 'Metal Carbonyls'
  | 'Coordination Applications'
  | 'Thermodynamic Terms'
  | 'ΔU, ΔH & Calorimetry'
  | 'Reaction & Bond Enthalpies'
  | 'Hess & Born–Haber'
  | 'Entropy & Spontaneity'
  | 'Gibbs Energy & Equilibrium'
  | 'Physical & Dynamic Equilibrium'
  | 'Kc, Kp & Thermodynamics'
  | 'ICE & Le Chatelier'
  | 'Acids, Bases & Kw'
  | 'Weak Ionization & Hydrolysis'
  | 'Buffers & Titrations'
  | 'Solubility Product & Ksp'
  | 'Classical & Electronic Redox'
  | 'Oxidation Number & Exceptions'
  | 'Redox Types & Balancing'
  | 'n-Factor & Redox Titration'
  | 'Electrode Processes & E°'
  | 'Solution Types & Enthalpy'
  | 'Concentration & Conversions'
  | 'Solubility & Henry’s Law'
  | 'Raoult’s Law & VLE'
  | 'Ideal & Non-Ideal Azeotropes'
  | 'Colligative Properties & M₂'
  | 'Osmosis & Reverse Osmosis'
  | 'Abnormal Molar Mass & van’t Hoff i'
  | 'Cells & Sign Conventions'
  | 'Galvanic & Electrochemical Series'
  | 'Nernst Equation & K_eq'
  | 'Conductance & Kohlrausch’s Law'
  | 'Electrolysis & Faraday’s Laws'
  | 'Primary & Secondary Batteries'
  | 'Batteries & Fuel Cells'
  | 'Primary & Secondary Batteries'
  | 'Fuel Cells & Efficiency'
  | 'Corrosion & Protection'
  | 'Rate & Stoichiometry'
  | 'Rate Law, Order & Units'
  | 'Integrated Rate & Half-Life'
  | 'Arrhenius & Boltzmann Shift'
  | 'Catalysis & Collision Theory'
  | 'Tetravalence & Carbon Shapes'
  | 'Structural Formulas & IHD'
  | 'Organic Classification & Series'
  | 'IUPAC Nomenclature'
  | 'Structural & Stereoisomerism'
  | 'Bond Fission & Intermediates'
  | 'Electronic Effects (I, E, R, H)'
  | 'Purification & Chromatography'
  | 'Qualitative Lassaigne Tests'
  | 'Quantitative Elemental Analysis'
  | 'Hydrocarbon Classification'
  | 'Alkanes & Conformations'
  | 'Alkenes, Peroxide & Ozonolysis'
  | 'Alkynes & Terminal Acidity'
  | 'Hückel Aromaticity & EAS'
  | 'PAHs & Carcinogenicity'
  | 'Halide Classification & C–X'
  | 'Haloalkane & Haloarene Preps'
  | 'Physical Trends & Symmetries'
  | 'SN1, SN2 & Ambident Nu'
  | 'Chirality & Polarimetry'
  | 'Grignard, E2 & Haloarenes'
  | 'Polyhalogens, Freons & DDT'
  | 'Alcohol, Phenol & Ether Structures'
  | 'Alcohol & Phenol Preparations'
  | 'Acidity, pKa & H-Bonding'
  | 'Alcohol & Phenol Reactions'
  | 'Commercial Alcohols (MeOH/EtOH)'
  | 'Ethers, Williamson & HI Cleavage'
  | 'Carbonyl Structure & Naming'
  | 'Aldehyde & Ketone Preps'
  | 'Nucleophilic Addn & pH'
  | 'Tollens, Aldol & Cannizzaro'
  | 'Carboxylic Preps & Acidity'
  | 'Carboxylic Acyl, HVZ & Decarboxylation'
  | 'Amine Structure, Naming & Preps'
  | 'Amine Physical & Basicity Trends'
  | 'Hinsberg, Carbylamine & HNO2'
  | 'Aniline EAS & Protection'
  | 'Diazonium Prep & Displacements'
  | 'Azo Dyes & Aromatic Synthesis'
  | 'Carbohydrates & Glycosides'
  | 'Amino Acids, Zwitterions & pI'
  | 'Proteins & Enzymes'
  | 'Vitamins & Deficiency Diseases'
  | 'Nucleic Acids, DNA & RNA'
  | 'Endocrine Hormones';

export interface DefinitionItem {
  term: string;
  symbol?: string;
  definition: string;
  condition?: string;
  isExtension?: boolean;
}

export interface KeyPointItem {
  id: string;
  text: string;
  isExtension?: boolean;
}

export interface DerivationItem {
  id: string;
  title: string;
  steps: string[];
  conclusionLatex: string;
  condition?: string;
  isExtension?: boolean;
}

export interface FormulaItem {
  id: string;
  title: string;
  latex: string;
  symbols?: string;
  units?: string;
  condition?: string;
  meaning?: string;
  commonMistake?: string;
  isExtension?: boolean;
}

export interface ChemicalEquationItem {
  id: string;
  title: string;
  ce: string;
  note?: string;
  isExtension?: boolean;
}

export interface PropertyTableData {
  title?: string;
  caption?: string;
  headers: string[];
  rows: {
    cells: string[];
    isLatexCell?: boolean[];
  }[];
  isExtension?: boolean;
}

export interface WorkedExampleItem {
  id: string;
  title?: string;
  prompt: string;
  assumptions?: string[];
  formulaUsed?: string;
  steps: string[];
  finalAnswerLatex: string;
  takeaway: string;
  isQuickCore?: boolean;
  isExtension?: boolean;
}

export interface ShortcutItem {
  id: string;
  title: string;
  technique: string;
  latex?: string;
}

export interface ConceptTrapItem {
  id: string;
  trap: string;
  whyWrong?: string;
  correction: string;
  latex?: string;
  isExtension?: boolean;
}

export interface ConceptualApplicationItem {
  id: string;
  prompt: string;
  explanation: string;
  isExtension?: boolean;
}

export interface ChemRevisionModule {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  priority: ModulePriority;
  estimatedMinutes: number;
  syllabusTag: 'NCERT Core' | 'IISER Extension';
  isExtension?: boolean;
  conceptSnapshot: string;
  definitions?: DefinitionItem[];
  keyPoints?: KeyPointItem[];
  formulas?: FormulaItem[];
  chemicalEquations?: ChemicalEquationItem[];
  derivations?: DerivationItem[];
  diagrams?: string[];
  diagramCaptions?: Record<string, string>;
  interactiveTool?: string;
  tables?: PropertyTableData[];
  workedExamples?: WorkedExampleItem[];
  conceptualApplications?: ConceptualApplicationItem[];
  shortcuts?: ShortcutItem[];
  memoryTechniques?: string[];
  traps?: ConceptTrapItem[];
  rapidSummary?: string[];
}

export interface ChemTopicData {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  priority: TopicPriority;
  estimatedMinutes: number;
  recommendedModulesLabel?: string;
  syllabusCoverage: string[];
  overviewSummary: string;
  modules: ChemRevisionModule[];
  masterSummary: string[];
  revisionChecklist: string[];
}

export interface ActiveRecallPrompt {
  id: string;
  topicNumber: number;
  category: ActiveRecallCategory;
  prompt: string;
  hint?: string;
  answer: string;
  answerLatex?: string;
  isExtension?: boolean;
}

export interface ChapterFormulaVaultEntry {
  id: string;
  group: string;
  title: string;
  latex: string;
  symbols: string;
  units: string;
  condition: string;
}

export interface AtomicMassRefRow {
  symbol: string;
  name: string;
  roundedMass: string;
  note?: string;
}

export interface CombinationLawRow {
  law: string;
  scientist: string;
  statement: string;
  conditions: string;
  example: string;
  commonTrap: string;
  isExtension?: boolean;
}

export interface DecisionTreeNode {
  id: string;
  question: string;
  detail: string;
  formulaLatex?: string;
  example?: string;
  actionSummary: string;
}

export interface ChapterMasterSectionLabels {
  massesTabLabel?: string;
  massesTitle?: string;
  massesBadgeUnit?: string;
  lawsTabLabel?: string;
  lawsTitle?: string;
  lawMatrixHeaders?: [string, string, string, string, string, string];
  algorithmsTabLabel?: string;
  algorithmsTitle?: string;
  moleMapTitle?: string;
  empiricalFlowTitle?: string;
  recallSubtitle?: string;
}

export interface ChapterMasterRevisionData {
  formulaVault: ChapterFormulaVaultEntry[];
  atomicMassTable: AtomicMassRefRow[];
  combinationLawsSummary: CombinationLawRow[];
  empiricalAlgorithmSteps: string[];
  stoichiometryWorkflowSteps: string[];
  stoichiometryDecisionTree: DecisionTreeNode[];
  majorTraps: ConceptTrapItem[];
  chapterChecklist: string[];
  activeRecallPrompts: ActiveRecallPrompt[];
  moleMapDiagramKey?: string;
  empiricalFlowDiagramKey?: string;
  sectionLabels?: ChapterMasterSectionLabels;
}

export interface ChemChapterData {
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  subject: string;
  description: string;
  topics: ChemTopicData[];
  masterRevision: ChapterMasterRevisionData;
}
