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

export type DiffEqVisualKey =
  | 'order-degree-classifier-lab'
  | 'solution-family-slope-field-lab'
  | 'ode-formation-eliminator-lab'
  | 'variable-separable-lab'
  | 'homogeneous-scaling-lab'
  | 'linear-y-integrating-factor-lab'
  | 'linear-x-role-reversal-lab'
  | 'method-recognition-models-lab';

export interface RevisionModuleData {
  id: string;
  number: number; // 1 to 8
  title: string;
  shortTitle: string;
  priority: ModulePriority;
  category: string;
  estimatedMinutes: number;
  conceptSnapshot: string;
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  visualKey: DiffEqVisualKey;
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

export interface ODEMethodRow {
  method: string;
  canonicalForm: string;
  integratingFactorOrSub: string;
  solutionFormula: string;
  keyGuard: string;
}

export interface OrderDegreeDiagnosticRow {
  equationLatex: string;
  order: number;
  degreeLabel: string;
  linearity: string;
  whyRuleApplies: string;
}
