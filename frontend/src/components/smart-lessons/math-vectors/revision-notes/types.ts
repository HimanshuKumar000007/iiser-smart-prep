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

export type VectorVisualKey =
  | 'vector-scalar'
  | 'vector-magnitude-explorer'
  | 'vector-types'
  | 'vector-components-3d'
  | 'direction-cosines-explorer'
  | 'vector-addition-lab'
  | 'scalar-multiplication-explorer'
  | 'section-formula-visualizer'
  | 'dot-product-explorer'
  | 'dot-product-applications'
  | 'cross-product-3d-lab'
  | 'vector-area-explorer'
  | 'vector-projection-lab'
  | 'combined-vector-lab';

export interface RevisionModuleData {
  id: string;
  number: number; // 1 to 14
  title: string;
  shortTitle: string;
  priority: ModulePriority;
  category: string;
  estimatedMinutes: number;
  conceptSnapshot: string;
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  visualKey: VectorVisualKey;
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

export interface VectorComparisonRow {
  property: string;
  dotProduct: string;
  crossProduct: string;
}
