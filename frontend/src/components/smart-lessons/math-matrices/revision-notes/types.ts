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

export type MatrixVisualKey =
  | 'matrix-order-explorer'
  | 'matrix-type-explorer'
  | 'matrix-operations-lab'
  | 'matrix-multiplication-lab'
  | 'matrix-transpose-explorer'
  | 'elementary-operations-lab'
  | 'invertibility-visualizer'
  | 'determinant-calculator-lab'
  | 'determinant-property-lab'
  | 'minor-cofactor-explorer'
  | 'triangle-area-lab'
  | 'adjoint-inverse-lab'
  | 'gauss-jordan-lab'
  | 'linear-system-solver-lab'
  | 'combined-matrix-lab';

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
  visualKey: MatrixVisualKey;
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

export interface ElementaryOpCheatRow {
  operation: string;
  notation: string;
  detEffect: string;
  validCondition: string;
  application: string;
}

export interface DeterminantPropertyCheatRow {
  propNum: string;
  title: string;
  latex: string;
  meaning: string;
  cautiousTrap: string;
}
