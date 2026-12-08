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

export type CoordVisualKey =
  | 'cartesian-plane-explorer'
  | 'origin-shifting-lab'
  | 'slope-inclination-lab'
  | 'line-angle-explorer'
  | 'line-equation-builder'
  | 'line-relationships-lab'
  | 'point-line-distance-lab'
  | 'conic-section-generator'
  | 'circle-equation-lab'
  | 'circle-properties-lab'
  | 'parabola-lab'
  | 'parabola-properties-lab'
  | 'ellipse-lab'
  | 'hyperbola-lab'
  | 'conic-comparison-lab';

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
  visualKey: CoordVisualKey;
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

export interface LineFormCheatRow {
  formName: string;
  equationLatex: string;
  parametersLatex: string;
  bestUsedWhen: string;
  caution: string;
}

export interface ConicParametersMasterRow {
  conic: string;
  standardEquation: string;
  eccentricity: string;
  foci: string;
  directrices: string;
  latusRectumLength: string;
  focalDistanceProperty: string;
}

export interface GeneralEquationClassRow {
  discriminantDelta: string;
  secondInvariant: string;
  additionalCondition: string;
  conicNature: string;
  realWorldExample: string;
}
