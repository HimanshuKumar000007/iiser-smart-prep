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

export type ComplexVisualKey =
  | 'number-hierarchy'
  | 'complex-arithmetic'
  | 'imaginary-power-cycle'
  | 'modulus-conjugate'
  | 'argand-plane-explorer'
  | 'polar-conversion-lab'
  | 'complex-transformations'
  | 'complex-locus'
  | 'fundamental-algebra'
  | 'quadratic-methods'
  | 'discriminant-graph'
  | 'root-coefficient-explorer'
  | 'quadratic-formation'
  | 'linear-inequality-solver'
  | 'combined-inequality-line';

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
  visualKey: ComplexVisualKey;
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

export interface GeometryMasterRow {
  expression: string;
  meaning: string;
  transformation: string;
  modulusImpact: string;
  argumentImpact: string;
}
