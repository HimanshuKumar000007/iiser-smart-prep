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

export type TrigVisualKey =
  | 'angle-converter'
  | 'unit-circle-explorer'
  | 'standard-values-astc'
  | 'pythagorean-identities'
  | 'compound-angles'
  | 'double-half-angle'
  | 'product-sum'
  | 'trig-graph-explorer'
  | 'graph-transformation-lab'
  | 'trig-equation-visualizer'
  | 'auxiliary-angle-explorer'
  | 'principal-value-explorer'
  | 'inverse-trig-identities'
  | 'inverse-reflection-lab'
  | 'advanced-trig-lab';

export interface RevisionModuleData {
  id: string;
  number: number; // 1 to 15
  title: string;
  shortTitle: string;
  priority: ModulePriority;
  category: string;
  estimatedMinutes: number;
  conceptSnapshot: string;
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  visualKey: TrigVisualKey;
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

export interface TrigGraphPropertyRow {
  fn: string;
  domain: string;
  range: string;
  period: string;
  symmetry: string;
  zeros: string;
  asymptotes: string;
}

export interface InverseTrigMasterRow {
  fn: string;
  domain: string;
  range: string;
  monotonicity: string;
  oddEven: string;
  keyValues: string;
  asymptotes: string;
}
