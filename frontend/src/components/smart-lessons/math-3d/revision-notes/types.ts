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

export type ThreeDVisualKey =
  | 'octant-axes-proj-lab'
  | 'distance-cuboid-3d-lab'
  | 'section-centroid-3d-lab'
  | 'direction-cosines-unit-lab'
  | 'line-vector-cartesian-lab'
  | 'angle-between-lines-lab'
  | 'coplanar-skew-classifier-lab'
  | 'skew-parallel-distance-lab'
  | 'plane-construction-3d-lab'
  | 'plane-forms-pencil-lab'
  | 'dihedral-line-plane-angle-lab'
  | 'point-plane-foot-image-lab';

export interface RevisionModuleData {
  id: string;
  number: number; // 1 to 12
  title: string;
  shortTitle: string;
  priority: ModulePriority;
  category: string;
  estimatedMinutes: number;
  conceptSnapshot: string;
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  visualKey: ThreeDVisualKey;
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

export interface LineVsPlaneDualityRow {
  property: string;
  lineIn3D: string;
  planeIn3D: string;
  dualityTrap: string;
}

export interface MetricFormulaComparisonRow {
  configuration: string;
  vectorFormula: string;
  cartesianFormula: string;
  parallelOrZeroCondition: string;
  orthogonalCondition: string;
}

export interface HighYieldArchetype {
  title: string;
  description: string;
  technique: string;
  formula: string;
  frequency: string;
}
