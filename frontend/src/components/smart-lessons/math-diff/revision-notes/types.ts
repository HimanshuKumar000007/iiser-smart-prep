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

export type DiffVisualKey =
  | 'secant-tangent-limit-lab'
  | 'differentiability-corner-cusp-lab'
  | 'product-quotient-rules-lab'
  | 'standard-functions-deriv-lab'
  | 'inverse-trig-principal-deriv-lab'
  | 'chain-rule-pipeline-lab'
  | 'implicit-parametric-diff-lab'
  | 'second-order-concavity-lab'
  | 'related-rates-geometry-lab'
  | 'monotonicity-sign-chart-lab'
  | 'tangent-normal-geometry-lab'
  | 'extrema-tests-optimization-lab';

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
  visualKey: DiffVisualKey;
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

export interface StandardDerivativeRow {
  id: string;
  category: string;
  fnLatex: string;
  derivLatex: string;
  domainCondition: string;
  specialNote: string;
}

export interface DerivativeTestRow {
  topic: string;
  conditionLatex: string;
  geometricOutcome: string;
  edgeCaseWarning: string;
  canonicalExampleLatex: string;
}
