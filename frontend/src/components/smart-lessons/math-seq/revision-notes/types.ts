export type ModulePriority = 'High' | 'Very High';

export interface DefinitionItem {
  term: string;
  symbol?: string;
  definition: string;
  condition?: string;
}

export interface FormulaItem {
  id: string;
  title: string;
  latex: string;
  condition?: string;
  meaning?: string;
  commonMistake?: string;
}

export interface PropertyTableData {
  title?: string;
  headers: string[];
  rows: {
    cells: string[];
    isLatexCell?: boolean[];
  }[];
}

export interface ShortcutItem {
  title: string;
  technique: string;
  latex?: string;
}

export interface MicroExampleItem {
  prompt: string;
  steps: string[];
  takeaway: string;
}

export interface ConceptTrapItem {
  id: string;
  trap: string;
  whyWrong?: string;
  correction: string;
  latex?: string;
}

export type SeqVisualKey =
  | 'sequence-plotter-lab'
  | 'ap-explorer-lab'
  | 'ap-sum-staircase-lab'
  | 'gp-explorer-lab'
  | 'gp-sum-lab'
  | 'infinite-gp-convergence-lab'
  | 'am-gm-means-insertion-lab'
  | 'am-gm-geometric-proof-lab'
  | 'special-series-cube-square-lab'
  | 'agp-and-master-series-lab';

export interface RevisionModuleData {
  id: string;
  number: number; // 1 to 10
  title: string;
  shortTitle: string;
  priority: ModulePriority;
  category: string;
  estimatedMinutes: number;
  conceptSnapshot: string;
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  visualKey: SeqVisualKey;
  visualCaption?: string;
  propertiesAndPatterns: string[];
  comparisonTables?: PropertyTableData[];
  shortcuts: ShortcutItem[];
  microExamples: MicroExampleItem[];
  traps: ConceptTrapItem[];
  rapidRecall: string[];
}

export interface DecisionTreeNode {
  id: string;
  question: string;
  detail: string;
  yesNext?: string;
  noNext?: string;
  recommendation?: {
    technique: string;
    formulaLatex: string;
    example: string;
  };
}

export interface ProgressionComparisonRow {
  aspect: string;
  apDetails: string;
  gpDetails: string;
  hpDetails: string;
  agpDetails: string;
}

export interface SpecialSeriesFormulaRow {
  seriesName: string;
  sigmaNotation: string;
  closedFormFormula: string;
  geometricProofIdea: string;
  highYieldApplication: string;
}
