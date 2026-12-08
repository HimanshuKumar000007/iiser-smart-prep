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

export type LimitsVisualKey =
  | 'epsilon-delta-approach-lab'
  | 'one-sided-limits-lab'
  | 'limit-laws-squeeze-lab'
  | 'algebraic-indeterminate-lab'
  | 'trig-limits-unit-circle-lab'
  | 'exponential-log-limits-lab'
  | 'continuity-criteria-lab'
  | 'intermediate-value-thm-lab'
  | 'function-continuity-atlas-lab'
  | 'discontinuity-classifier-lab';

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
  visualKey: LimitsVisualKey;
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

export interface DiscontinuityComparisonRow {
  kind: string;
  definitionLHLRHL: string;
  geometricManifestation: string;
  reparability: string;
  canonicalExample: string;
}

export interface IndeterminateFormRow {
  form: string;
  algebraicStructure: string;
  primaryReductionTechnique: string;
  standardFormula: string;
  warningPitfall: string;
}
