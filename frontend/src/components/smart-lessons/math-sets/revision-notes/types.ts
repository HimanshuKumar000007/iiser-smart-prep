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

export type ModuleVisualKey =
  | 'set-symbols'
  | 'power-set'
  | 'intervals'
  | 'set-logic'
  | 'venn-explorer'
  | 'cartesian-grid'
  | 'relation-matrix'
  | 'equivalence-partition'
  | 'domain-toolkit'
  | 'function-mapping'
  | 'composition-inverse'
  | 'function-algebra'
  | 'standard-functions'
  | 'graph-transformations';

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
  visualKey: ModuleVisualKey;
  visualCaption?: string;
  propertiesAndPatterns: string[];
  comparisonTables?: PropertyTableData[];
  shortcuts: ShortcutItem[];
  microExamples: MicroExampleItem[];
  traps: ConceptTrapItem[];
  rapidRecall: string[];
}

export interface StandardFunctionMeta {
  id: string;
  name: string;
  isSupplementary?: boolean;
  expressionLatex: string;
  domainLatex: string;
  rangeLatex: string;
  intercepts: string;
  symmetry: 'Even' | 'Odd' | 'Neither' | 'Depends on parameters';
  monotonicity: string;
  discontinuities: string;
  asymptotes: string;
  keyProperties: string[];
  trap: string;
  /** Discontinuous branches of [x, y] points sampled for SVG graph */
  branches: Array<Array<[number, number]>>;
  /** Explicit open circles (holes / excluded endpoints) */
  openPoints?: Array<[number, number]>;
  /** Explicit closed dots (included endpoints / isolated values) */
  closedPoints?: Array<[number, number]>;
  /** Dashed asymptote lines */
  asymptoteLines?: Array<{ axis: 'x' | 'y'; value: number; label?: string }>;
  xRange?: [number, number];
  yRange?: [number, number];
}

export interface GraphTransformationRow {
  expression: string;
  effect: string;
  domainImpact: string;
  rangeImpact: string;
  mistake: string;
}
