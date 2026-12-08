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

export type StatsProbVisualKey =
  | 'dispersion-overview-lab'
  | 'mean-deviation-median-lab'
  | 'variance-scale-shift-lab'
  | 'grouped-data-step-dev-lab'
  | 'sample-space-grid-lab'
  | 'set-event-algebra-venn-lab'
  | 'axioms-prob-lab'
  | 'frechet-bounds-lab'
  | 'conditional-sample-shrink-lab'
  | 'sequential-tree-replacement-lab'
  | 'independence-vs-disjoint-lab'
  | 'total-probability-partition-lab'
  | 'bayes-theorem-posterior-lab';

export interface RevisionModuleData {
  id: string;
  number: number; // 1 to 13
  title: string;
  shortTitle: string;
  priority: ModulePriority;
  category: string;
  estimatedMinutes: number;
  conceptSnapshot: string;
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  visualKey: StatsProbVisualKey;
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

export interface DispersionTransformRow {
  measure: string;
  symbol: string;
  transformedFormula: string;
  shiftEffectPlusB: string;
  scaleEffectTimesA: string;
  examPitfall: string;
}

export interface EventTranslationRow {
  verbalPhrase: string;
  setNotation: string;
  probabilityFormula: string;
  vennMeaning: string;
  canonicalNote: string;
}

export interface HighYieldArchetype {
  title: string;
  description: string;
  technique: string;
  formula: string;
  frequency: string;
}
