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

export type AtomsVisualKey =
  | 'alpha-scattering-impact-lab'
  | 'atomic-spectra-emission-lab'
  | 'bohr-orbits-quantization-lab'
  | 'hydrogen-line-series-lab'
  | 'de-broglie-standing-wave-lab';

export interface RevisionModuleData {
  id: string;
  number: number; // 1 to 5
  title: string;
  shortTitle: string;
  priority: ModulePriority;
  category: string;
  estimatedMinutes: number;
  conceptSnapshot: string;
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  visualKey: AtomsVisualKey;
  visualCaption?: string;
  propertiesAndPatterns: string[];
  comparisonTables?: PropertyTableData[];
  shortcuts: ShortcutItem[];
  microExamples: MicroExampleItem[];
  traps: ConceptTrapItem[];
  rapidRecall: string[];
}

export interface BohrScalingRow {
  parameter: string;
  symbol: string;
  formula: string;
  nDependence: string;
  zDependence: string;
  hGroundValue: string;
}

export interface SpectralSeriesRow {
  series: string;
  discoverer: string;
  lowerLevel: number;
  upperLevels: string;
  spectralRegion: string;
  longestWavelength: string; // nm or Å
  seriesLimit: string; // nm or Å
  energySpan: string;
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
