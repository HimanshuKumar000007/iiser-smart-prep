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

export type IntegVisualKey =
  | 'antiderivative-family-lab'
  | 'basic-trig-exp-integrals-lab'
  | 'substitution-pipeline-lab'
  | 'trig-identity-reduction-lab'
  | 'partial-fraction-decomp-lab'
  | 'integration-by-parts-ilate-lab'
  | 'quadratic-radical-forms-lab'
  | 'riemann-sum-limit-lab'
  | 'ftc-accumulation-lab'
  | 'kings-property-symmetry-lab'
  | 'definite-modulus-split-lab'
  | 'area-between-curves-lab';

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
  visualKey: IntegVisualKey;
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

export interface StandardIntegralRow {
  id: string;
  group: 'Basic & Algebraic' | 'Trig & Logarithmic' | '9 Standard Quadratic/Radical';
  integrandLatex: string;
  antiderivativeLatex: string;
  domainCondition: string;
  examTrap: string;
}

export interface DefinitePropertyRow {
  code: string;
  name: string;
  formulaLatex: string;
  condition: string;
  iiserApplication: string;
}
