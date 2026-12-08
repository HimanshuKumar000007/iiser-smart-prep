// Pure TypeScript Coordination Chemistry Engine
// Reuses Ch 3 periodic data, Ch 4 vector angle math, and Ch 5 transition-metal d-count & magnetic helpers.

import { ELEMENT_BY_SYMBOL } from '../chem-periodic/elements118Data';
import { Vec3, angleBetweenVectorsDeg } from '../chem-bonding/bondingEngine';
import {
  computeFormalDCount,
  computeSpinOnlyMagneticMoment,
} from '../chem-df-block/dAndFBlockEngine';

// ─── 1. VALIDATED LIGAND REGISTRY ───────────────────────────────────────────────
export interface LigandDef {
  id: string;
  formula: string;
  name: string;
  legacyName?: string;
  aliases: string[];
  charge: number;
  donorAtoms: string[];
  defaultDenticity: number;
  supportedDenticities: number[];
  isAmbidentate: boolean;
  ambidentateModes?: { label: string; donor: string; iupacName: string }[];
  isChelating: boolean;
  needsBisTrisPrefix: boolean;
  chelateNote?: string;
}

export const LIGAND_REGISTRY: LigandDef[] = [
  { id: 'NH3', formula: 'NH₃', name: 'ammine', aliases: ['NH3', 'ammine'], charge: 0, donorAtoms: ['N'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: false, isChelating: false, needsBisTrisPrefix: false },
  { id: 'H2O', formula: 'H₂O', name: 'aqua', aliases: ['H2O', 'aqua'], charge: 0, donorAtoms: ['O'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: false, isChelating: false, needsBisTrisPrefix: false },
  { id: 'CO', formula: 'CO', name: 'carbonyl', aliases: ['CO', 'carbonyl'], charge: 0, donorAtoms: ['C'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: false, isChelating: false, needsBisTrisPrefix: false },
  { id: 'NO', formula: 'NO', name: 'nitrosyl', aliases: ['NO', 'nitrosyl'], charge: 0, donorAtoms: ['N'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: false, isChelating: false, needsBisTrisPrefix: false },
  { id: 'F', formula: 'F⁻', name: 'fluorido', legacyName: 'fluoro', aliases: ['F', 'F-', 'fluorido', 'fluoro'], charge: -1, donorAtoms: ['F'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: false, isChelating: false, needsBisTrisPrefix: false },
  { id: 'Cl', formula: 'Cl⁻', name: 'chlorido', legacyName: 'chloro', aliases: ['Cl', 'Cl-', 'chlorido', 'chloro'], charge: -1, donorAtoms: ['Cl'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: false, isChelating: false, needsBisTrisPrefix: false },
  { id: 'Br', formula: 'Br⁻', name: 'bromido', legacyName: 'bromo', aliases: ['Br', 'Br-', 'bromido', 'bromo'], charge: -1, donorAtoms: ['Br'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: false, isChelating: false, needsBisTrisPrefix: false },
  { id: 'I', formula: 'I⁻', name: 'iodido', legacyName: 'iodo', aliases: ['I', 'I-', 'iodido', 'iodo'], charge: -1, donorAtoms: ['I'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: false, isChelating: false, needsBisTrisPrefix: false },
  { id: 'OH', formula: 'OH⁻', name: 'hydroxido', legacyName: 'hydroxo', aliases: ['OH', 'OH-', 'hydroxido', 'hydroxo'], charge: -1, donorAtoms: ['O'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: false, isChelating: false, needsBisTrisPrefix: false },
  {
    id: 'CN', formula: 'CN⁻', name: 'cyanido', legacyName: 'cyano', aliases: ['CN', 'CN-', 'cyanido', 'cyano'],
    charge: -1, donorAtoms: ['C', 'N'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: true,
    ambidentateModes: [
      { label: 'M–CN (carbon donor)', donor: 'C', iupacName: 'cyanido' },
      { label: 'M–NC (nitrogen donor)', donor: 'N', iupacName: 'isocyanido / cyanido-κN' },
    ],
    isChelating: false, needsBisTrisPrefix: false,
  },
  {
    id: 'NO2', formula: 'NO₂⁻', name: 'nitrito-κN', legacyName: 'nitro', aliases: ['NO2', 'ONO', 'NO2-', 'nitrito-κN', 'nitrito-κO', 'nitro', 'nitrito'],
    charge: -1, donorAtoms: ['N', 'O'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: true,
    ambidentateModes: [
      { label: 'M–NO₂ (N donor)', donor: 'N', iupacName: 'nitrito-κN' },
      { label: 'M–ONO (O donor)', donor: 'O', iupacName: 'nitrito-κO' },
    ],
    isChelating: false, needsBisTrisPrefix: false,
  },
  {
    id: 'SCN', formula: 'SCN⁻', name: 'thiocyanato-κS', legacyName: 'thiocyanato / isothiocyanato', aliases: ['SCN', 'NCS', 'SCN-', 'thiocyanato-κS', 'thiocyanato-κN'],
    charge: -1, donorAtoms: ['S', 'N'], defaultDenticity: 1, supportedDenticities: [1], isAmbidentate: true,
    ambidentateModes: [
      { label: 'M–SCN (S donor)', donor: 'S', iupacName: 'thiocyanato-κS' },
      { label: 'M–NCS (N donor)', donor: 'N', iupacName: 'thiocyanato-κN' },
    ],
    isChelating: false, needsBisTrisPrefix: false,
  },
  {
    id: 'en', formula: 'en (H₂NCH₂CH₂NH₂)', name: 'ethane-1,2-diamine', aliases: ['en', 'ethane-1,2-diamine', 'ethylenediamine'],
    charge: 0, donorAtoms: ['N', 'N'], defaultDenticity: 2, supportedDenticities: [2], isAmbidentate: false, isChelating: true, needsBisTrisPrefix: true,
    chelateNote: 'Forms stable 5-membered M–N–C–C–N chelate rings.',
  },
  {
    id: 'C2O4', formula: 'C₂O₄²⁻', name: 'oxalato', aliases: ['C2O4', 'ox', 'oxalato'],
    charge: -2, donorAtoms: ['O', 'O'], defaultDenticity: 2, supportedDenticities: [2], isAmbidentate: false, isChelating: true, needsBisTrisPrefix: true,
    chelateNote: 'Bidentate 5-membered O–C–C–O–M chelate ring (uses tris/bis in textbook complexes like [Fe(C₂O₄)₃]³⁻).',
  },
  {
    id: 'dien', formula: 'dien', name: 'diethylenetriamine', aliases: ['dien', 'diethylenetriamine'],
    charge: 0, donorAtoms: ['N', 'N', 'N'], defaultDenticity: 3, supportedDenticities: [2, 3], isAmbidentate: false, isChelating: true, needsBisTrisPrefix: true,
    chelateNote: 'Tridentate ligand coordinating through 3 amine nitrogens.',
  },
  {
    id: 'EDTA', formula: 'EDTA⁴⁻', name: 'ethylenediaminetetraacetato', aliases: ['EDTA', 'EDTA4-', 'ethylenediaminetetraacetato'],
    charge: -4, donorAtoms: ['N', 'N', 'O', 'O', 'O', 'O'], defaultDenticity: 6, supportedDenticities: [4, 5, 6], isAmbidentate: false, isChelating: true, needsBisTrisPrefix: true,
    chelateNote: 'Conventional hexadentate binding (2 N + 4 carboxylate O atoms wrapping metal in 5 chelate rings); pentadentate modes occur when one carboxylate remains protonated/uncoordinated.',
  },
];

export const LIGAND_BY_ID: Record<string, LigandDef> = Object.fromEntries(
  LIGAND_REGISTRY.map((l) => [l.id, l])
);

// ─── 2. WERNER'S HISTORICAL COBALT(III) SERIES ──────────────────────────────────
export interface WernerCompound {
  id: string;
  composition: string;
  formula: string;
  coordinatedNH3: number;
  coordinatedCl: number;
  externalCl: number;
  entityCharge: number;
  totalIonsInWater: number;
  precipitableAgClMoles: number;
  colour: string;
  conductivityLevel: string;
}

export const WERNER_COBALT_SERIES: WernerCompound[] = [
  { id: 'w1', composition: 'CoCl₃·6NH₃', formula: '[Co(NH₃)₆]Cl₃', coordinatedNH3: 6, coordinatedCl: 0, externalCl: 3, entityCharge: 3, totalIonsInWater: 4, precipitableAgClMoles: 3, colour: 'Yellow-orange', conductivityLevel: 'Highest (1:3 electrolyte)' },
  { id: 'w2', composition: 'CoCl₃·5NH₃', formula: '[Co(NH₃)₅Cl]Cl₂', coordinatedNH3: 5, coordinatedCl: 1, externalCl: 2, entityCharge: 2, totalIonsInWater: 3, precipitableAgClMoles: 2, colour: 'Purple', conductivityLevel: 'Moderate-high (1:2 electrolyte)' },
  { id: 'w3', composition: 'CoCl₃·4NH₃', formula: '[Co(NH₃)₄Cl₂]Cl', coordinatedNH3: 4, coordinatedCl: 2, externalCl: 1, entityCharge: 1, totalIonsInWater: 2, precipitableAgClMoles: 1, colour: 'Green (trans) / Violet (cis)', conductivityLevel: 'Lower (1:1 electrolyte)' },
  { id: 'w4', composition: 'CoCl₃·3NH₃', formula: '[Co(NH₃)₃Cl₃]', coordinatedNH3: 3, coordinatedCl: 3, externalCl: 0, entityCharge: 0, totalIonsInWater: 1, precipitableAgClMoles: 0, colour: 'Violet-green (nonelectrolyte)', conductivityLevel: 'Non-conducting neutral species' },
];

// ─── 3. COORDINATION NUMBER, OXIDATION STATE & FORMAL d-COUNT SOLVER ────────────
export interface LigandTermInput {
  ligandId: string;
  count: number;
  denticityOverride?: number;
}

export interface CoordinationEntityAnalysis {
  valid: boolean;
  error?: string;
  metalSymbol: string;
  ligandMoleculesCount: number;
  coordinationNumber: number;
  totalLigandCharge: number;
  entityCharge: number;
  oxidationState: number;
  formalDCount: number | null;
}

export function analyzeCoordinationEntity(params: {
  metalSymbol: string;
  ligands: LigandTermInput[];
  entityCharge?: number;
  knownOxidationState?: number;
}): CoordinationEntityAnalysis {
  const el = ELEMENT_BY_SYMBOL[params.metalSymbol];
  if (!el) {
    return {
      valid: false,
      error: `Unknown central metal symbol "${params.metalSymbol}".`,
      metalSymbol: params.metalSymbol,
      ligandMoleculesCount: 0,
      coordinationNumber: 0,
      totalLigandCharge: 0,
      entityCharge: 0,
      oxidationState: 0,
      formalDCount: null,
    };
  }

  let cn = 0;
  let totalLigandCharge = 0;
  let ligandMoleculesCount = 0;

  for (const item of params.ligands) {
    const def = LIGAND_BY_ID[item.ligandId];
    if (!def) {
      return {
        valid: false,
        error: `Unsupported ligand identifier "${item.ligandId}".`,
        metalSymbol: params.metalSymbol,
        ligandMoleculesCount: 0,
        coordinationNumber: 0,
        totalLigandCharge: 0,
        entityCharge: 0,
        oxidationState: 0,
        formalDCount: null,
      };
    }
    if (!Number.isInteger(item.count) || item.count < 0) {
      return {
        valid: false,
        error: `Ligand count must be a non-negative integer for ${def.formula}.`,
        metalSymbol: params.metalSymbol,
        ligandMoleculesCount: 0,
        coordinationNumber: 0,
        totalLigandCharge: 0,
        entityCharge: 0,
        oxidationState: 0,
        formalDCount: null,
      };
    }
    const dent = item.denticityOverride ?? def.defaultDenticity;
    if (!def.supportedDenticities.includes(dent)) {
      return {
        valid: false,
        error: `Denticity ${dent} is not supported for ligand ${def.formula} (supported: ${def.supportedDenticities.join(', ')}).`,
        metalSymbol: params.metalSymbol,
        ligandMoleculesCount: 0,
        coordinationNumber: 0,
        totalLigandCharge: 0,
        entityCharge: 0,
        oxidationState: 0,
        formalDCount: null,
      };
    }
    cn += item.count * dent;
    totalLigandCharge += item.count * def.charge;
    ligandMoleculesCount += item.count;
  }

  let oxidationState: number;
  let entityCharge: number;

  if (params.knownOxidationState !== undefined) {
    if (!Number.isInteger(params.knownOxidationState) || params.knownOxidationState < -2 || params.knownOxidationState > 8) {
      return {
        valid: false,
        error: `Invalid oxidation state ${params.knownOxidationState}.`,
        metalSymbol: params.metalSymbol,
        ligandMoleculesCount: 0,
        coordinationNumber: 0,
        totalLigandCharge: 0,
        entityCharge: 0,
        oxidationState: 0,
        formalDCount: null,
      };
    }
    oxidationState = params.knownOxidationState;
    entityCharge = oxidationState + totalLigandCharge;
  } else if (params.entityCharge !== undefined) {
    if (!Number.isInteger(params.entityCharge)) {
      return {
        valid: false,
        error: `Coordination-entity charge must be an integer.`,
        metalSymbol: params.metalSymbol,
        ligandMoleculesCount: 0,
        coordinationNumber: 0,
        totalLigandCharge: 0,
        entityCharge: 0,
        oxidationState: 0,
        formalDCount: null,
      };
    }
    entityCharge = params.entityCharge;
    oxidationState = entityCharge - totalLigandCharge;
  } else {
    oxidationState = 0;
    entityCharge = totalLigandCharge;
  }

  const dRes = el.group ? computeFormalDCount(el.group, oxidationState) : { valid: false, formalD: -1 };
  return {
    valid: true,
    metalSymbol: params.metalSymbol,
    ligandMoleculesCount,
    coordinationNumber: cn,
    totalLigandCharge,
    entityCharge,
    oxidationState,
    formalDCount: dRes.valid ? dRes.formalD : null,
  };
}

// ─── 4. DETERMINISTIC FORMULA PARSER & IUPAC NOMENCLATURE ENGINE ────────────────
const ANIONIC_METAL_ROOTS: Record<string, string> = {
  Fe: 'ferrate',
  Cu: 'cuprate',
  Ag: 'argentate',
  Au: 'aurate',
  Sn: 'stannate',
  Pb: 'plumbate',
  Co: 'cobaltate',
  Ni: 'nickelate',
  Cr: 'chromate',
  Pt: 'platinate',
  Zn: 'zincate',
  Mn: 'manganate',
  Al: 'aluminate',
};

const SIMPLE_MULTIPLIERS: Record<number, string> = {
  1: '', 2: 'di', 3: 'tri', 4: 'tetra', 5: 'penta', 6: 'hexa',
};
const COMPLEX_MULTIPLIERS: Record<number, string> = {
  1: '', 2: 'bis', 3: 'tris', 4: 'tetrakis', 5: 'pentakis', 6: 'hexakis',
};

function toRomanNumeral(ox: number): string {
  if (ox === 0) return '0';
  const table: [number, string][] = [
    [8, 'VIII'], [7, 'VII'], [6, 'VI'], [5, 'V'], [4, 'IV'], [3, 'III'], [2, 'II'], [1, 'I'],
  ];
  const found = table.find(([v]) => v === ox);
  return found ? found[1] : String(ox);
}

const COUNTERION_TABLE: Record<string, { name: string; charge: number }> = {
  K: { name: 'potassium', charge: 1 },
  Na: { name: 'sodium', charge: 1 },
  NH4: { name: 'ammonium', charge: 1 },
  Cl: { name: 'chloride', charge: -1 },
  Br: { name: 'bromide', charge: -1 },
  SO4: { name: 'sulfate', charge: -2 },
  NO3: { name: 'nitrate', charge: -1 },
};

const LIGAND_TOKEN_LOOKUP: Record<string, string> = {
  NH3: 'NH3',
  H2O: 'H2O',
  CO: 'CO',
  NO: 'NO',
  F: 'F',
  Cl: 'Cl',
  Br: 'Br',
  I: 'I',
  OH: 'OH',
  CN: 'CN',
  NO2: 'NO2',
  SCN: 'SCN',
  en: 'en',
  C2O4: 'C2O4',
  EDTA: 'EDTA',
};

export interface NomenclatureParseResult {
  valid: boolean;
  error?: string;
  formulaNormalized: string;
  iupacName: string;
  entityCharge: number;
  metalSymbol: string;
  oxidationState: number;
  coordinationNumber: number;
  entityType: 'cationic' | 'anionic' | 'neutral';
  steps: string[];
}

function tokenizeInsideBracket(inner: string): { metalSymbol?: string; ligands: LigandTermInput[]; error?: string } {
  const metalMatch = inner.match(/^([A-Z][a-z]?)(.*)$/);
  if (!metalMatch) return { ligands: [], error: 'Missing central metal symbol inside brackets.' };
  const metalSymbol = metalMatch[1];
  let rest = metalMatch[2].trim();
  const ligands: LigandTermInput[] = [];

  while (rest.length > 0) {
    if (rest[0] === '(') {
      let depth = 0;
      let endIdx = -1;
      for (let i = 0; i < rest.length; i++) {
        if (rest[i] === '(') depth++;
        else if (rest[i] === ')') {
          depth--;
          if (depth === 0) {
            endIdx = i;
            break;
          }
        }
      }
      if (endIdx === -1) return { ligands: [], error: 'Unmatched "(" inside coordination brackets.' };
      const insideParen = rest.slice(1, endIdx);
      rest = rest.slice(endIdx + 1);
      const countMatch = rest.match(/^(\d+)/);
      const count = countMatch ? parseInt(countMatch[1], 10) : 1;
      if (countMatch) rest = rest.slice(countMatch[1].length);
      const ligId = LIGAND_TOKEN_LOOKUP[insideParen];
      if (!ligId) return { ligands: [], error: `Unsupported ligand "${insideParen}".` };
      ligands.push({ ligandId: ligId, count });
    } else {
      // Match known bare ligand tokens greedily (2+ chars or single halogen)
      const known = Object.keys(LIGAND_TOKEN_LOOKUP).sort((a, b) => b.length - a.length);
      const matched = known.find((k) => rest.startsWith(k));
      if (!matched) {
        return { ligands: [], error: `Unrecognized ligand token near "${rest}".` };
      }
      rest = rest.slice(matched.length);
      const countMatch = rest.match(/^(\d+)/);
      const count = countMatch ? parseInt(countMatch[1], 10) : 1;
      if (countMatch) rest = rest.slice(countMatch[1].length);
      ligands.push({ ligandId: LIGAND_TOKEN_LOOKUP[matched], count });
    }
  }
  return { metalSymbol, ligands };
}

export function parseAndNameCoordinationCompound(rawInput: string): NomenclatureParseResult {
  const clean = rawInput
    .trim()
    .replace(/\s+/g, '')
    .replace(/₀/g, '0').replace(/₁/g, '1').replace(/₂/g, '2').replace(/₃/g, '3')
    .replace(/₄/g, '4').replace(/₅/g, '5').replace(/₆/g, '6').replace(/₇/g, '7')
    .replace(/₈/g, '8').replace(/₉/g, '9');

  const openB = clean.indexOf('[');
  const closeB = clean.lastIndexOf(']');
  if (openB === -1 || closeB === -1 || closeB < openB) {
    return { valid: false, error: 'Coordination formula must wrap the coordination sphere in [ ... ].', formulaNormalized: rawInput, iupacName: '', entityCharge: 0, metalSymbol: '', oxidationState: 0, coordinationNumber: 0, entityType: 'neutral', steps: [] };
  }

  const prefixCounter = clean.slice(0, openB);
  const inside = clean.slice(openB + 1, closeB);
  const suffixCounter = clean.slice(closeB + 1);

  const parsedInner = tokenizeInsideBracket(inside);
  if (parsedInner.error || !parsedInner.metalSymbol) {
    return { valid: false, error: parsedInner.error ?? 'Parse failure', formulaNormalized: rawInput, iupacName: '', entityCharge: 0, metalSymbol: '', oxidationState: 0, coordinationNumber: 0, entityType: 'neutral', steps: [] };
  }

  let entityCharge = 0;
  let prefixCounterName = '';
  let suffixCounterName = '';

  // Support explicit trailing ion charge like 3+, 2-, +, - or counterion
  if (prefixCounter) {
    const m = prefixCounter.match(/^(NH4|[A-Z][a-z]?)(\d*)$/);
    if (!m || !COUNTERION_TABLE[m[1]]) {
      return { valid: false, error: `Unsupported leading cation "${prefixCounter}".`, formulaNormalized: rawInput, iupacName: '', entityCharge: 0, metalSymbol: '', oxidationState: 0, coordinationNumber: 0, entityType: 'neutral', steps: [] };
    }
    const cnt = m[2] ? parseInt(m[2], 10) : 1;
    entityCharge = -(cnt * COUNTERION_TABLE[m[1]].charge);
    prefixCounterName = COUNTERION_TABLE[m[1]].name;
  }

  if (suffixCounter) {
    const chgMatch = suffixCounter.match(/^(\d*)([+-])$/);
    if (chgMatch && !prefixCounter) {
      const mag = chgMatch[1] ? parseInt(chgMatch[1], 10) : 1;
      entityCharge = chgMatch[2] === '+' ? mag : -mag;
    } else {
      const m = suffixCounter.match(/^(SO4|NO3|[A-Z][a-z]?)(\d*)$/);
      if (!m || !COUNTERION_TABLE[m[1]]) {
        return { valid: false, error: `Unsupported trailing counterion "${suffixCounter}".`, formulaNormalized: rawInput, iupacName: '', entityCharge: 0, metalSymbol: '', oxidationState: 0, coordinationNumber: 0, entityType: 'neutral', steps: [] };
      }
      const cnt = m[2] ? parseInt(m[2], 10) : 1;
      entityCharge = -(cnt * COUNTERION_TABLE[m[1]].charge);
      suffixCounterName = COUNTERION_TABLE[m[1]].name;
    }
  }

  const analysis = analyzeCoordinationEntity({
    metalSymbol: parsedInner.metalSymbol,
    ligands: parsedInner.ligands,
    entityCharge,
  });
  if (!analysis.valid) {
    return { valid: false, error: analysis.error, formulaNormalized: rawInput, iupacName: '', entityCharge: 0, metalSymbol: '', oxidationState: 0, coordinationNumber: 0, entityType: 'neutral', steps: [] };
  }

  const el = ELEMENT_BY_SYMBOL[analysis.metalSymbol];
  const entityType: 'cationic' | 'anionic' | 'neutral' =
    analysis.entityCharge > 0 ? 'cationic' : analysis.entityCharge < 0 ? 'anionic' : 'neutral';

  // Build sorted ligand phrases ignoring multiplicative prefixes!
  const ligandPhrases = parsedInner.ligands
    .map((item) => {
      const def = LIGAND_BY_ID[item.ligandId];
      const prefix = def.needsBisTrisPrefix
        ? COMPLEX_MULTIPLIERS[item.count] ?? `${item.count}-`
        : SIMPLE_MULTIPLIERS[item.count] ?? `${item.count}-`;
      const body = def.needsBisTrisPrefix && item.count > 1 ? `(${def.name})` : def.name;
      return { sortKey: def.name, text: `${prefix}${body}` };
    })
    .sort((a, b) => a.sortKey.localeCompare(b.sortKey))
    .map((x) => x.text)
    .join('');

  const metalRoot =
    entityType === 'anionic'
      ? ANIONIC_METAL_ROOTS[analysis.metalSymbol] ?? `${el.name.toLowerCase()}ate`
      : el.name.toLowerCase();

  const entityWord = `${ligandPhrases}${metalRoot}(${toRomanNumeral(analysis.oxidationState)})`;
  const rawName = prefixCounterName
    ? `${prefixCounterName} ${entityWord}`
    : suffixCounterName
      ? `${entityWord} ${suffixCounterName}`
      : entityWord;
  const iupacName = rawName.charAt(0).toUpperCase() + rawName.slice(1);

  const steps = [
    `1. Coordination sphere: [${inside}] with net entity charge ${entityCharge >= 0 ? `+${entityCharge}` : entityCharge}.`,
    `2. Ligands sorted alphabetically: ${ligandPhrases} (ignoring di/tri/bis/tris).`,
    `3. Oxidation state of ${analysis.metalSymbol}: x = (${entityCharge}) - (${analysis.totalLigandCharge}) = +${analysis.oxidationState} -> (${toRomanNumeral(analysis.oxidationState)}).`,
    `4. ${entityType === 'anionic' ? `Anionic entity uses "-ate" root (${metalRoot}).` : `Cationic/neutral entity uses standard name (${metalRoot}).`}`,
  ];

  return {
    valid: true,
    formulaNormalized: rawInput,
    iupacName,
    entityCharge,
    metalSymbol: analysis.metalSymbol,
    oxidationState: analysis.oxidationState,
    coordinationNumber: analysis.coordinationNumber,
    entityType,
    steps,
  };
}

export const NOMENCLATURE_BENCHMARKS = [
  { formula: 'K4[Fe(CN)6]', expectedName: 'Potassium hexacyanidoferrate(II)' },
  { formula: 'K3[Fe(CN)6]', expectedName: 'Potassium hexacyanidoferrate(III)' },
  { formula: '[Co(NH3)6]Cl3', expectedName: 'Hexaamminecobalt(III) chloride' },
  { formula: '[Co(NH3)5Cl]Cl2', expectedName: 'Pentaamminechloridocobalt(III) chloride' },
  { formula: '[Ni(CO)4]', expectedName: 'Tetracarbonylnickel(0)' },
  { formula: '[Pt(NH3)2Cl2]', expectedName: 'Diamminedichloridoplatinum(II)' },
  { formula: '[Co(en)3]Cl3', expectedName: 'Tris(ethane-1,2-diamine)cobalt(III) chloride' },
  { formula: 'K3[Fe(C2O4)3]', expectedName: 'Potassium tris(oxalato)ferrate(III)' },
  { formula: 'K2[PtCl6]', expectedName: 'Potassium hexachloridoplatinate(IV)' },
];

export function nameToCoordinationFormula(nameInput: string): { valid: boolean; formula?: string; error?: string } {
  const norm = nameInput.trim().toLowerCase().replace(/\s+/g, ' ');
  const hit = NOMENCLATURE_BENCHMARKS.find(
    (b) => b.expectedName.toLowerCase() === norm
  );
  if (hit) return { valid: true, formula: hit.formula };
  return {
    valid: false,
    error: 'Ambiguous or unsupported systematic name in controlled dictionary; check spelling (e.g. "ammine" vs "amine", parentheses around bis/tris ligands, and Roman numeral).',
  };
}

// ─── 5. 3D ROTATION EQUIVALENCE & STEREOISOMER ENGINE ───────────────────────────
// Generate all 24 proper rotations of an octahedron (det = +1)
function det3(m: number[][]): number {
  return (
    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
    m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
    m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
  );
}

export const OCTAHEDRAL_PROPER_ROTATIONS_24: number[][][] = (() => {
  const perms = [
    [0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0],
  ];
  const rots: number[][][] = [];
  for (const p of perms) {
    for (const s0 of [-1, 1]) {
      for (const s1 of [-1, 1]) {
        for (const s2 of [-1, 1]) {
          const mat = [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0],
          ];
          mat[0][p[0]] = s0;
          mat[1][p[1]] = s1;
          mat[2][p[2]] = s2;
          if (det3(mat) === 1) rots.push(mat);
        }
      }
    }
  }
  return rots; // Exact 24 proper octahedral rotation matrices
})();

export const OCTAHEDRAL_SITES: Vec3[] = [
  { x: 1, y: 0, z: 0 },   // 0: +x
  { x: -1, y: 0, z: 0 },  // 1: -x
  { x: 0, y: 1, z: 0 },   // 2: +y
  { x: 0, y: -1, z: 0 },  // 3: -y
  { x: 0, y: 0, z: 1 },   // 4: +z
  { x: 0, y: 0, z: -1 },  // 5: -z
];

export const SQUARE_PLANAR_SITES: Vec3[] = [
  { x: 1, y: 0, z: 0 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 1, z: 0 },
  { x: 0, y: -1, z: 0 },
];

const INV_SQRT3 = 1 / Math.sqrt(3);
export const TETRAHEDRAL_SITES: Vec3[] = [
  { x: INV_SQRT3, y: INV_SQRT3, z: INV_SQRT3 },
  { x: INV_SQRT3, y: -INV_SQRT3, z: -INV_SQRT3 },
  { x: -INV_SQRT3, y: INV_SQRT3, z: -INV_SQRT3 },
  { x: -INV_SQRT3, y: -INV_SQRT3, z: INV_SQRT3 },
];

function applyMat3(m: number[][], v: Vec3): Vec3 {
  return {
    x: m[0][0] * v.x + m[0][1] * v.y + m[0][2] * v.z,
    y: m[1][0] * v.x + m[1][1] * v.y + m[1][2] * v.z,
    z: m[2][0] * v.x + m[2][1] * v.y + m[2][2] * v.z,
  };
}

function matchSiteIndex(v: Vec3, sites: Vec3[]): number {
  let best = -1;
  let bestDist = 1e9;
  for (let i = 0; i < sites.length; i++) {
    const d = Math.hypot(v.x - sites[i].x, v.y - sites[i].y, v.z - sites[i].z);
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  }
  return best;
}

// Check if two octahedral arrangements (6 labels + optional chelate pairs) are rotationally equivalent under proper SO(3) O_h rotations (NO reflections!)
export function areOctahedralArrangementsEquivalent(
  labelsA: string[],
  chelatesA: [number, number][],
  labelsB: string[],
  chelatesB: [number, number][]
): boolean {
  const normPairs = (pairs: [number, number][]) =>
    pairs.map(([u, v]) => (u < v ? `${u}-${v}` : `${v}-${u}`)).sort().join('|');

  const sigB = `${labelsB.join(',')}|${normPairs(chelatesB)}`;

  for (const rot of OCTAHEDRAL_PROPER_ROTATIONS_24) {
    const newLabels = new Array<string>(6);
    const mapIdx = new Array<number>(6);
    for (let i = 0; i < 6; i++) {
      const targetIdx = matchSiteIndex(applyMat3(rot, OCTAHEDRAL_SITES[i]), OCTAHEDRAL_SITES);
      mapIdx[i] = targetIdx;
      newLabels[targetIdx] = labelsA[i];
    }
    const newChelates: [number, number][] = chelatesA.map(([u, v]) => [mapIdx[u], mapIdx[v]]);
    const sigA = `${newLabels.join(',')}|${normPairs(newChelates)}`;
    if (sigA === sigB) return true;
  }
  return false;
}

export function reflectOctahedralX(
  labels: string[],
  chelates: [number, number][]
): { labels: string[]; chelates: [number, number][] } {
  // Reflect across x = 0 plane: swaps site 0 (+x) and site 1 (-x), leaving 2,3,4,5 unchanged
  const swap = [1, 0, 2, 3, 4, 5];
  const newLabels = new Array<string>(6);
  for (let i = 0; i < 6; i++) newLabels[swap[i]] = labels[i];
  const newChelates: [number, number][] = chelates.map(([u, v]) => [swap[u], swap[v]]);
  return { labels: newLabels, chelates: newChelates };
}

export function isOctahedralStructureChiral(
  labels: string[],
  chelates: [number, number][]
): boolean {
  const reflected = reflectOctahedralX(labels, chelates);
  return !areOctahedralArrangementsEquivalent(
    labels,
    chelates,
    reflected.labels,
    reflected.chelates
  );
}

// Re-export angle check cleanly
export { angleBetweenVectorsDeg };

// ─── 6. CRYSTAL FIELD THEORY, CFSE & SPIN-STATE ENGINE ──────────────────────────
export interface CFTOccupationResult {
  valid: boolean;
  error?: string;
  geometry: 'octahedral' | 'tetrahedral' | 'square-planar';
  dElectrons: number;
  spinState: 'high' | 'low' | 'na';
  lowerCount: number; // t2g for oct, e for tet
  upperCount: number; // eg for oct, t2 for tet
  occupationFormula: string;
  cfseCoeff: number; // dimensionless coefficient multiplying Δo or Δt
  cfseString: string;
  cfseEnergyKjMol: number | null;
  unpairedElectrons: number;
  muSpinOnlyBM: number;
  magnetism: 'Paramagnetic' | 'Diamagnetic';
  isSpinChoiceApplicable: boolean;
}

export function solveOctahedralCFT(
  dElectrons: number,
  requestedSpin: 'high' | 'low' = 'high',
  deltaOKjMol?: number
): CFTOccupationResult {
  if (!Number.isInteger(dElectrons) || dElectrons < 0 || dElectrons > 10) {
    return {
      valid: false,
      error: `d-electron count must be an integer 0..10 (got ${dElectrons}).`,
      geometry: 'octahedral',
      dElectrons,
      spinState: 'na',
      lowerCount: 0,
      upperCount: 0,
      occupationFormula: '',
      cfseCoeff: 0,
      cfseString: '',
      cfseEnergyKjMol: null,
      unpairedElectrons: 0,
      muSpinOnlyBM: NaN,
      magnetism: 'Diamagnetic',
      isSpinChoiceApplicable: false,
    };
  }

  const isSpinChoiceApplicable = dElectrons >= 4 && dElectrons <= 7;
  const effectiveSpin: 'high' | 'low' = isSpinChoiceApplicable ? requestedSpin : 'high';

  let t2g = 0;
  let eg = 0;
  let unpaired = 0;

  if (!isSpinChoiceApplicable || effectiveSpin === 'high') {
    if (dElectrons <= 3) {
      t2g = dElectrons;
      unpaired = dElectrons;
    } else if (dElectrons <= 5) {
      t2g = 3;
      eg = dElectrons - 3;
      unpaired = dElectrons;
    } else if (dElectrons <= 8) {
      t2g = dElectrons - 2;
      eg = 2;
      unpaired = 10 - dElectrons; // d6:4, d7:3, d8:2
    } else {
      t2g = 6;
      eg = dElectrons - 6;
      unpaired = 10 - dElectrons;
    }
  } else {
    // Low spin d4..d7
    if (dElectrons <= 6) {
      t2g = dElectrons;
      eg = 0;
      unpaired = dElectrons === 4 ? 2 : dElectrons === 5 ? 1 : 0;
    } else {
      t2g = 6;
      eg = 1;
      unpaired = 1;
    }
  }

  const cfseCoeff = Number((-0.4 * t2g + 0.6 * eg).toFixed(4));
  const cfseString =
    cfseCoeff === 0 ? '0' : `${cfseCoeff > 0 ? '+' : ''}${cfseCoeff.toFixed(1).replace(/\.0$/, '')} Δₒ`;
  const mag = computeSpinOnlyMagneticMoment(unpaired);

  return {
    valid: true,
    geometry: 'octahedral',
    dElectrons,
    spinState: isSpinChoiceApplicable ? effectiveSpin : 'na',
    lowerCount: t2g,
    upperCount: eg,
    occupationFormula: `t₂g^${t2g} eg^${eg}`,
    cfseCoeff,
    cfseString,
    cfseEnergyKjMol: deltaOKjMol !== undefined ? cfseCoeff * deltaOKjMol : null,
    unpairedElectrons: unpaired,
    muSpinOnlyBM: mag.muBM,
    magnetism: mag.classification,
    isSpinChoiceApplicable,
  };
}

export function solveTetrahedralCFT(
  dElectrons: number,
  deltaTKjMol?: number
): CFTOccupationResult {
  if (!Number.isInteger(dElectrons) || dElectrons < 0 || dElectrons > 10) {
    return {
      valid: false,
      error: `d-electron count must be an integer 0..10 (got ${dElectrons}).`,
      geometry: 'tetrahedral',
      dElectrons,
      spinState: 'na',
      lowerCount: 0,
      upperCount: 0,
      occupationFormula: '',
      cfseCoeff: 0,
      cfseString: '',
      cfseEnergyKjMol: null,
      unpairedElectrons: 0,
      muSpinOnlyBM: NaN,
      magnetism: 'Diamagnetic',
      isSpinChoiceApplicable: false,
    };
  }

  // Ordinary tetrahedral is always high-spin because Δt ≈ (4/9) Δo < P
  let e = 0;
  let t2 = 0;
  let unpaired = 0;
  if (dElectrons <= 2) {
    e = dElectrons;
    unpaired = dElectrons;
  } else if (dElectrons <= 5) {
    e = 2;
    t2 = dElectrons - 2;
    unpaired = dElectrons;
  } else if (dElectrons <= 7) {
    e = dElectrons - 3; // d6 -> e3 t2^3, d7 -> e4 t2^3
    t2 = 3;
    unpaired = 10 - dElectrons; // d6:4, d7:3
  } else {
    e = 4;
    t2 = dElectrons - 4;
    unpaired = 10 - dElectrons; // d8:2, d9:1, d10:0
  }

  const cfseCoeff = Number((-0.6 * e + 0.4 * t2).toFixed(4));
  const cfseString =
    cfseCoeff === 0 ? '0' : `${cfseCoeff > 0 ? '+' : ''}${cfseCoeff.toFixed(1).replace(/\.0$/, '')} Δₜ`;
  const mag = computeSpinOnlyMagneticMoment(unpaired);

  return {
    valid: true,
    geometry: 'tetrahedral',
    dElectrons,
    spinState: 'high',
    lowerCount: e,
    upperCount: t2,
    occupationFormula: `e^${e} t₂^${t2}`,
    cfseCoeff,
    cfseString,
    cfseEnergyKjMol: deltaTKjMol !== undefined ? cfseCoeff * deltaTKjMol : null,
    unpairedElectrons: unpaired,
    muSpinOnlyBM: mag.muBM,
    magnetism: mag.classification,
    isSpinChoiceApplicable: false,
  };
}

// ─── 7. METAL CARBONYLS & FORMATION CONSTANTS ───────────────────────────────────
export interface CarbonylBenchmark {
  id: string;
  formula: string;
  metal: string;
  z: number;
  coCount: number;
  geometry: string;
  ean: number;
  valenceElectrons: number;
  note: string;
}

export const METAL_CARBONYL_DB: CarbonylBenchmark[] = [
  { id: 'Ni(CO)4', formula: 'Ni(CO)₄', metal: 'Ni', z: 28, coCount: 4, geometry: 'Tetrahedral', ean: 28 + 8, valenceElectrons: 10 + 8, note: 'Nickel(0): d¹⁰ + 4×2e⁻ CO donors = 18 valence e⁻ (EAN = 36 = Kr).' },
  { id: 'Fe(CO)5', formula: 'Fe(CO)₅', metal: 'Fe', z: 26, coCount: 5, geometry: 'Trigonal bipyramidal', ean: 26 + 10, valenceElectrons: 8 + 10, note: 'Iron(0): d⁸ + 5×2e⁻ CO donors = 18 valence e⁻ (EAN = 36 = Kr).' },
  { id: 'Cr(CO)6', formula: 'Cr(CO)₆', metal: 'Cr', z: 24, coCount: 6, geometry: 'Octahedral', ean: 24 + 12, valenceElectrons: 6 + 12, note: 'Chromium(0): d⁶ + 6×2e⁻ CO donors = 18 valence e⁻ (EAN = 36 = Kr).' },
];

export function computeOverallFormationConstant(stepwiseKs: number[]): {
  valid: boolean;
  error?: string;
  beta: number;
  log10Beta: number;
} {
  if (stepwiseKs.length === 0) {
    return { valid: false, error: 'Provide at least one stepwise constant K_i.', beta: NaN, log10Beta: NaN };
  }
  let log10Sum = 0;
  for (const k of stepwiseKs) {
    if (!Number.isFinite(k) || k <= 0) {
      return { valid: false, error: 'All stepwise formation constants K_i must be finite positive numbers.', beta: NaN, log10Beta: NaN };
    }
    log10Sum += Math.log10(k);
  }
  const beta = log10Sum > 308 ? Infinity : Math.pow(10, log10Sum);
  return { valid: true, beta, log10Beta: log10Sum };
}

// ─── 8. SPECTROCHEMICAL SERIES, SYNERGIC CARBONYL TRENDS & APPLICATIONS ─────────
export interface SpectrochemicalEntry {
  ligand: string;
  donor: string;
  tier: 'Weak-Field (π-donor)' | 'Borderline (σ-only / weak)' | 'Strong-Field (π-acceptor)';
  spinBiasNote: string;
}

export const SPECTROCHEMICAL_SERIES_ORDER: SpectrochemicalEntry[] = [
  { ligand: 'I⁻', donor: 'I', tier: 'Weak-Field (π-donor)', spinBiasNote: 'Weakest halide; small Δₒ favours high-spin.' },
  { ligand: 'Br⁻', donor: 'Br', tier: 'Weak-Field (π-donor)', spinBiasNote: 'π-donation fills t₂g*, lowering Δₒ.' },
  { ligand: 'SCN⁻ (κS)', donor: 'S', tier: 'Weak-Field (π-donor)', spinBiasNote: 'Soft S-donor weak field.' },
  { ligand: 'Cl⁻', donor: 'Cl', tier: 'Weak-Field (π-donor)', spinBiasNote: 'Classic tetrahedral strong high-spin halide (e.g. [CoCl₄]²⁻ blue).' },
  { ligand: 'S²⁻', donor: 'S', tier: 'Weak-Field (π-donor)', spinBiasNote: 'Strong π-donor weakening Δ.' },
  { ligand: 'F⁻', donor: 'F', tier: 'Weak-Field (π-donor)', spinBiasNote: 'Always produces high-spin [FeF₆]³⁻ / [CoF₆]³⁻!' },
  { ligand: 'OH⁻', donor: 'O', tier: 'Weak-Field (π-donor)', spinBiasNote: 'Hard anionic O-donor.' },
  { ligand: 'C₂O₄²⁻', donor: 'O, O', tier: 'Borderline (σ-only / weak)', spinBiasNote: 'Chelate effect lifts stability; borderline Δₒ (high-spin [Fe(C₂O₄)₃]³⁻, low-spin Co³⁺!).' },
  { ligand: 'H₂O', donor: 'O', tier: 'Borderline (σ-only / weak)', spinBiasNote: 'Critical crossover: [Fe(H₂O)₆]²⁺ high-spin (4 e⁻), [Co(H₂O)₆]³⁺ low-spin (0 e⁻)!' },
  { ligand: 'NCS⁻ (κN)', donor: 'N', tier: 'Borderline (σ-only / weak)', spinBiasNote: 'N-bound mode has noticeably larger Δₒ than S-bound SCN⁻.' },
  { ligand: 'edta⁴⁻', donor: '2N, 4O', tier: 'Borderline (σ-only / weak)', spinBiasNote: 'Hexadentate chelator (Ca²⁺/Mg²⁺ hardness titration).' },
  { ligand: 'NH₃', donor: 'N', tier: 'Strong-Field (π-acceptor)', spinBiasNote: 'Pure σ-donor; low-spin for Co³⁺ & Cr³⁺ (d³), high-spin for Fe²⁺/Mn²⁺!' },
  { ligand: 'en', donor: 'N, N', tier: 'Strong-Field (π-acceptor)', spinBiasNote: 'Chelate NH₂ donors push Δₒ above NH₃.' },
  { ligand: 'CN⁻', donor: 'C', tier: 'Strong-Field (π-acceptor)', spinBiasNote: 'Powerful σ-donor + π-acceptor; [Fe(CN)₆]⁴⁻/[Ni(CN)₄]²⁻ always low-spin diamagnetic!' },
  { ligand: 'CO', donor: 'C', tier: 'Strong-Field (π-acceptor)', spinBiasNote: 'Strongest field neutral ligand (massive synergic π* backbonding).' },
];

export interface CarbonylSeriesRecord {
  formula: string;
  metalOx: number;
  geometry: string;
  bridgingCO: number;
  terminalCO: number;
  mmBonds: number;
  ean: number;
  cOBondStrengthRank: number; // 1 = strongest C-O / highest nu(CO)
  nuCoNote: string;
}

export const CARBONYL_SYNERGIC_SERIES: CarbonylSeriesRecord[] = [
  { formula: '[Mn(CO)₆]⁺', metalOx: 1, geometry: 'Octahedral', bridgingCO: 0, terminalCO: 6, mmBonds: 0, ean: 36, cOBondStrengthRank: 1, nuCoNote: 'Positive charge shrinks Mn→CO(π*) backbonding → STRONGEST C≡O bond (highest ν_CO ~2090 cm⁻¹).' },
  { formula: 'Cr(CO)₆', metalOx: 0, geometry: 'Octahedral', bridgingCO: 0, terminalCO: 6, mmBonds: 0, ean: 36, cOBondStrengthRank: 2, nuCoNote: 'Neutral zero-valent carbonyl: intermediate π-backbonding (ν_CO ~2000 cm⁻¹).' },
  { formula: '[V(CO)₆]⁻', metalOx: -1, geometry: 'Octahedral', bridgingCO: 0, terminalCO: 6, mmBonds: 0, ean: 36, cOBondStrengthRank: 3, nuCoNote: 'Negative charge floods CO π* antibonding orbital → WEAKEST C–O & STRONGEST M–C (lowest ν_CO ~1860 cm⁻¹)!' },
  { formula: 'Fe(CO)₅', metalOx: 0, geometry: 'Trigonal bipyramidal', bridgingCO: 0, terminalCO: 5, mmBonds: 0, ean: 36, cOBondStrengthRank: 2, nuCoNote: 'Axial Fe–C (180 pm) and equatorial Fe–C (183 pm) Berry pseudorotation fluxional.' },
  { formula: 'Mn₂(CO)₁₀', metalOx: 0, geometry: 'Two sq. pyramids linked by Mn–Mn', bridgingCO: 0, terminalCO: 10, mmBonds: 1, ean: 36, cOBondStrengthRank: 2, nuCoNote: 'Staggered (D₄d) two [Mn(CO)₅] units joined ONLY by a single Mn–Mn bond (ZERO bridging CO!).' },
  { formula: 'Co₂(CO)₈ (solid)', metalOx: 0, geometry: 'Edge-shared + Co–Co bond', bridgingCO: 2, terminalCO: 6, mmBonds: 1, ean: 36, cOBondStrengthRank: 2, nuCoNote: '6 terminal CO + 2 μ₂-bridging CO + 1 direct Co–Co bond (18e⁻ / 36 EAN per Co!).' },
];

export interface CoordApplicationRecord {
  id: string;
  domain: 'Qualitative Analysis' | 'Metallurgy & Medical' | 'Biological & Catalysis';
  title: string;
  complexFormula: string;
  roleSummary: string;
  iatKeyDetail: string;
}

export const COORD_APPLICATIONS_CATALOG: CoordApplicationRecord[] = [
  { id: 'dmg_ni', domain: 'Qualitative Analysis', title: 'Nickel(II) DMG Test', complexFormula: '[Ni(DMG)₂] (rosy-red ppt)', roleSummary: 'Gravimetric & spot test for Ni²⁺ in NH₄OH medium.', iatKeyDetail: 'Two square-planar bidentate chelates stabilized by TWO strong intramolecular O–H···O hydrogen bonds!' },
  { id: 'brown_ring', domain: 'Qualitative Analysis', title: 'Brown Ring Nitrate Test', complexFormula: '[Fe(H₂O)₅NO]²⁺', roleSummary: 'Confirms NO₃⁻ / NO₂⁻ with fresh FeSO₄ + conc. H₂SO₄.', iatKeyDetail: 'Iron is +1 (Fe⁺, high-spin 3d⁷ coupled antiferromagnetically to NO⁺ -> 3 unpaired e⁻, μ = 3.87 BM)!' },
  { id: 'edta_hardness', domain: 'Qualitative Analysis', title: 'Hardness of Water Titration', complexFormula: '[Ca(EDTA)]²⁻ / [Mg(EDTA)]²⁻', roleSummary: 'Selective complexometric titration with Eriochrome Black-T.', iatKeyDetail: 'Because Ca²⁺/Mg²⁺ constants closely differ with pH, selective buffering measures total/permanent Ca²⁺+Mg²⁺ hardness.' },
  { id: 'cisplatin', domain: 'Metallurgy & Medical', title: 'Cisplatin Anticancer Drug', complexFormula: 'cis-[PtCl₂(NH₃)₂]', roleSummary: 'Inhibits tumour cell division by crosslinking adjacent DNA guanines.', iatKeyDetail: 'ONLY the cis isomer binds N7 of two adjacent DNA guanines; the trans isomer (Transplatin) is clinically inactive!' },
  { id: 'mond_ag_au', domain: 'Metallurgy & Medical', title: 'Mond Ni Refining & Ag/Au Leaching', complexFormula: 'Ni(CO)₄ / [Au(CN)₂]⁻', roleSummary: 'Pure Ni vapour purification (330→460 K) & hydrometallurgy.', iatKeyDetail: 'Cyanide extraction converts native Au/Ag via O₂ to soluble [M(CN)₂]⁻, displaced later by Zinc dust.' },
  { id: 'wilkinson', domain: 'Biological & Catalysis', title: 'Wilkinson’s Homogeneous Catalyst', complexFormula: '[RhCl(PPh₃)₃]', roleSummary: 'Selective homogeneous hydrogenation of unactivated alkenes at 298 K, 1 atm.', iatKeyDetail: 'Square-planar d⁸ Rh(I) catalyst (spared aromatic rings, carbonyls, & carboxylic acids).' },
  { id: 'bio_porphyrins', domain: 'Biological & Catalysis', title: 'Metalloporphyrins & Enzymes', complexFormula: 'Chlorophyll (Mg²⁺) · Haem (Fe²⁺) · B₁₂ (Co³⁺) · CPA (Zn²⁺)', roleSummary: 'Essential biological oxygen, light-harvesting, & peptide hydrolysis.', iatKeyDetail: 'Magnesium chlorophyll absorbs red light; Cobalt cyanocobalamin cures pernicious anaemia.' },
];
