// Shared Redox Chemistry, Oxidation-Number, Balancing & Electrode Engine (Chemistry Ch 09)
// Reuses formula parser from chem-basic-concepts & redox conservation utilities from chem-df-block

import { parseChemicalFormula, ELEMENTS_DATA } from '../chem-basic-concepts/chemEngine';
import { REDOX_TEMPLATES, verifyReactionConservation } from '../chem-df-block/dAndFBlockEngine';

export { parseChemicalFormula, ELEMENTS_DATA, REDOX_TEMPLATES, verifyReactionConservation };

export const FARADAY_CONSTANT = 96485; // C mol^-1 (CODATA / NCERT rounded)

const ALL_IUPAC_ELEMENTS = new Set([
  'H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar',
  'K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr',
  'Rb','Sr','Y','Zr','Nb','Mo','Tc','Ru','Rh','Pd','Ag','Cd','In','Sn','Sb','Te','I','Xe',
  'Cs','Ba','La','Ce','Pr','Nd','Pm','Sm','Eu','Gd','Tb','Dy','Ho','Er','Tm','Yb','Lu',
  'Hf','Ta','W','Re','Os','Ir','Pt','Au','Hg','Tl','Pb','Bi','Po','At','Rn',
  'Fr','Ra','Ac','Th','Pa','U','Np','Pu','Am','Cm','Bk','Cf','Es','Fm','Md','No','Lr',
  'Rf','Db','Sg','Bh','Hs','Mt','Ds','Rg','Cn','Nh','Fl','Mc','Lv','Ts','Og',
]);

export function parseRedoxFormula(rawFormula: string): {
  valid: boolean;
  counts: Record<string, number>;
  error?: string;
} {
  const fast = parseChemicalFormula(rawFormula);
  if (fast.valid) return { valid: true, counts: fast.counts };

  const clean = rawFormula.trim().replace(/\s+/g, '');
  if (!clean) return { valid: false, counts: {}, error: 'Empty formula' };

  const stack: Record<string, number>[] = [{}];
  let i = 0;
  while (i < clean.length) {
    const ch = clean[i];
    if (ch === '(' || ch === '[') {
      stack.push({});
      i++;
    } else if (ch === ')' || ch === ']') {
      if (stack.length < 2) return { valid: false, counts: {}, error: 'Unbalanced brackets' };
      const top = stack.pop()!;
      i++;
      let numStr = '';
      while (i < clean.length && /\d/.test(clean[i])) numStr += clean[i++];
      const mult = numStr ? parseInt(numStr, 10) : 1;
      const cur = stack[stack.length - 1];
      for (const [k, v] of Object.entries(top)) {
        cur[k] = (cur[k] ?? 0) + v * mult;
      }
    } else if (/[A-Z]/.test(ch)) {
      let sym = ch;
      i++;
      while (i < clean.length && /[a-z]/.test(clean[i])) sym += clean[i++];
      if (!ALL_IUPAC_ELEMENTS.has(sym)) {
        return { valid: false, counts: {}, error: `Unknown element symbol '${sym}'` };
      }
      let numStr = '';
      while (i < clean.length && /\d/.test(clean[i])) numStr += clean[i++];
      const cnt = numStr ? parseInt(numStr, 10) : 1;
      const cur = stack[stack.length - 1];
      cur[sym] = (cur[sym] ?? 0) + cnt;
    } else {
      return { valid: false, counts: {}, error: `Unexpected character '${ch}' in formula` };
    }
  }
  if (stack.length !== 1) return { valid: false, counts: {}, error: 'Unclosed brackets' };
  const counts = stack[0];
  if (Object.keys(counts).length === 0) return { valid: false, counts: {}, error: 'No elements parsed' };
  return { valid: true, counts };
}

// ─── 1. OXIDATION NUMBER & EXCEPTION ENGINE ──────────────────────────────────

export type OxidationStatus =
  | 'unique'
  | 'average'
  | 'structural'
  | 'underdetermined'
  | 'invalid';

export interface OxidationResult {
  formula: string;
  charge: number;
  targetElement: string;
  status: OxidationStatus;
  oxidationNumber: number | null; // numeric value (or average if fractional/structural)
  oxidationDisplay: string;
  knownAssignments: Record<string, string>;
  equationSteps: string[];
  ruleOrExceptionNote: string;
  siteDetails?: string[];
}

interface CuratedOxidationOverride {
  formulaKey: string;
  charge: number;
  targetElement: string;
  status: OxidationStatus;
  oxidationNumber: number;
  oxidationDisplay: string;
  knownAssignments: Record<string, string>;
  ruleOrExceptionNote: string;
  siteDetails?: string[];
}

const CURATED_OVERRIDES: CuratedOxidationOverride[] = [
  {
    formulaKey: 'O2',
    charge: 0,
    targetElement: 'O',
    status: 'unique',
    oxidationNumber: 0,
    oxidationDisplay: '0',
    knownAssignments: {},
    ruleOrExceptionNote: 'Elemental Rule: Free/allotropic elements always have oxidation number 0.',
  },
  {
    formulaKey: 'O3',
    charge: 0,
    targetElement: 'O',
    status: 'unique',
    oxidationNumber: 0,
    oxidationDisplay: '0',
    knownAssignments: {},
    ruleOrExceptionNote: 'Elemental Rule: Neutral allotrope O₃ (ozone) has oxidation number 0.',
  },
  {
    formulaKey: 'H2O2',
    charge: 0,
    targetElement: 'O',
    status: 'unique',
    oxidationNumber: -1,
    oxidationDisplay: '-1',
    knownAssignments: { H: '+1' },
    ruleOrExceptionNote: 'Peroxide Exception: Contains an O–O single bond, giving each O an oxidation number of −1.',
  },
  {
    formulaKey: 'Na2O2',
    charge: 0,
    targetElement: 'O',
    status: 'unique',
    oxidationNumber: -1,
    oxidationDisplay: '-1',
    knownAssignments: { Na: '+1' },
    ruleOrExceptionNote: 'Peroxide Exception (O₂²⁻): Group 1 Na (+1) forces O = −1.',
  },
  {
    formulaKey: 'KO2',
    charge: 0,
    targetElement: 'O',
    status: 'average',
    oxidationNumber: -0.5,
    oxidationDisplay: '−1/2 (average)',
    knownAssignments: { K: '+1' },
    ruleOrExceptionNote: 'Superoxide Exception (O₂⁻): Potassium is +1, so average O oxidation number is −1/2.',
  },
  {
    formulaKey: 'O3',
    charge: -1,
    targetElement: 'O',
    status: 'average',
    oxidationNumber: -1 / 3,
    oxidationDisplay: '−1/3 (average)',
    knownAssignments: {},
    ruleOrExceptionNote: 'Ozonide Ion (O₃⁻): Three oxygen atoms share net charge −1 → average −1/3.',
  },
  {
    formulaKey: 'OF2',
    charge: 0,
    targetElement: 'O',
    status: 'unique',
    oxidationNumber: 2,
    oxidationDisplay: '+2',
    knownAssignments: { F: '-1' },
    ruleOrExceptionNote: 'Oxygen Fluoride Exception: More electronegative F is always −1, forcing O = +2.',
  },
  {
    formulaKey: 'O2F2',
    charge: 0,
    targetElement: 'O',
    status: 'unique',
    oxidationNumber: 1,
    oxidationDisplay: '+1',
    knownAssignments: { F: '-1' },
    ruleOrExceptionNote: 'Dioxygen Difluoride Exception: F (−1) forces each O to +1.',
  },
  {
    formulaKey: 'NaH',
    charge: 0,
    targetElement: 'H',
    status: 'unique',
    oxidationNumber: -1,
    oxidationDisplay: '-1',
    knownAssignments: { Na: '+1' },
    ruleOrExceptionNote: 'Metal Hydride Exception: Bonded to electropositive Na (+1), H acts as hydride H⁻ (−1).',
  },
  {
    formulaKey: 'CaH2',
    charge: 0,
    targetElement: 'H',
    status: 'unique',
    oxidationNumber: -1,
    oxidationDisplay: '-1',
    knownAssignments: { Ca: '+2' },
    ruleOrExceptionNote: 'Metal Hydride Exception: Alkaline earth Ca (+2) gives H = −1.',
  },
  {
    formulaKey: 'Fe3O4',
    charge: 0,
    targetElement: 'Fe',
    status: 'average',
    oxidationNumber: 8 / 3,
    oxidationDisplay: '+8/3 (average)',
    knownAssignments: { O: '-2' },
    ruleOrExceptionNote: 'Mixed-Valence Oxide (FeO·Fe₂O₃): Formula average is +8/3 from one Fe(+2) and two Fe(+3) centres.',
    siteDetails: ['1 Fe(II) centre (+2)', '2 Fe(III) centres (+3 each)', 'Formula average = (2 + 3 + 3)/3 = +8/3'],
  },
  {
    formulaKey: 'S2O3',
    charge: -2,
    targetElement: 'S',
    status: 'structural',
    oxidationNumber: 2,
    oxidationDisplay: '+2 (avg; +5 & −1 structural)',
    knownAssignments: { O: '-2' },
    ruleOrExceptionNote: 'Average oxidation number determined (+2). Individual atomic assignments require structural information (central S = +5, terminal thiol S = −1).',
    siteDetails: ['Central S (bonded to three O atoms & terminal S): +5', 'Terminal S (bonded to central S): −1', 'Average = (+5 − 1)/2 = +2'],
  },
  {
    formulaKey: 'NH4NO3',
    charge: 0,
    targetElement: 'N',
    status: 'structural',
    oxidationNumber: 1,
    oxidationDisplay: '+1 (avg; −3 in NH₄⁺ & +5 in NO₃⁻)',
    knownAssignments: { H: '+1', O: '-2' },
    ruleOrExceptionNote: 'Average oxidation number determined (+1). Individual atomic assignments require structural information (NH₄⁺ has N = −3; NO₃⁻ has N = +5).',
    siteDetails: ['N in NH₄⁺: −3', 'N in NO₃⁻: +5', 'Formula average = (−3 + 5)/2 = +1'],
  },
];

const METAL_HYDRIDE_METALS = new Set(['Li', 'Na', 'K', 'Rb', 'Cs', 'Be', 'Mg', 'Ca', 'Sr', 'Ba', 'Al']);
const GROUP1 = new Set(['Li', 'Na', 'K', 'Rb', 'Cs', 'Fr']);
const GROUP2 = new Set(['Be', 'Mg', 'Ca', 'Sr', 'Ba', 'Ra']);

function formatSigned(val: number): string {
  if (Math.abs(val) < 1e-9) return '0';
  const rounded = Math.round(val * 1000) / 1000;
  return rounded > 0 ? `+${rounded}` : `${rounded}`;
}

export function assignOxidationNumber(
  rawFormula: string,
  targetElement: string,
  charge = 0
): OxidationResult {
  const cleanFormula = rawFormula.trim();
  const parsed = parseRedoxFormula(cleanFormula);
  if (!parsed.valid || Object.keys(parsed.counts).length === 0) {
    return {
      formula: cleanFormula,
      charge,
      targetElement,
      status: 'invalid',
      oxidationNumber: null,
      oxidationDisplay: 'Invalid formula',
      knownAssignments: {},
      equationSteps: [parsed.error || 'Malformed chemical formula'],
      ruleOrExceptionNote: parsed.error || 'Formula could not be parsed.',
    };
  }

  // Check curated exact/exception overrides first
  const ov = CURATED_OVERRIDES.find(
    (c) => c.formulaKey === cleanFormula && c.charge === charge && c.targetElement === targetElement
  );
  if (ov) {
    const countTarget = parsed.counts[targetElement] ?? 1;
    const knownParts = Object.entries(ov.knownAssignments)
      .map(([el, ox]) => `${parsed.counts[el] ?? ''}(${ox})`)
      .join(' + ');
    return {
      formula: cleanFormula,
      charge,
      targetElement,
      status: ov.status,
      oxidationNumber: ov.oxidationNumber,
      oxidationDisplay: ov.oxidationDisplay,
      knownAssignments: ov.knownAssignments,
      equationSteps: [
        knownParts
          ? `${countTarget}x + ${knownParts} = ${charge}`
          : `${countTarget}x = ${charge}`,
        `x(${targetElement}) = ${ov.oxidationDisplay}`,
      ],
      ruleOrExceptionNote: ov.ruleOrExceptionNote,
      siteDetails: ov.siteDetails,
    };
  }

  const elements = Object.keys(parsed.counts);
  if (!parsed.counts[targetElement]) {
    return {
      formula: cleanFormula,
      charge,
      targetElement,
      status: 'invalid',
      oxidationNumber: null,
      oxidationDisplay: 'Element absent',
      knownAssignments: {},
      equationSteps: [`Element ${targetElement} is not present in ${cleanFormula}`],
      ruleOrExceptionNote: `Choose one of the present elements: ${elements.join(', ')}`,
    };
  }

  // Pure element or monatomic homonuclear ion
  if (elements.length === 1) {
    const cnt = parsed.counts[targetElement];
    const ox = charge / cnt;
    return {
      formula: cleanFormula,
      charge,
      targetElement,
      status: Number.isInteger(ox) ? 'unique' : 'average',
      oxidationNumber: ox,
      oxidationDisplay: formatSigned(ox),
      knownAssignments: {},
      equationSteps: [`${cnt}x = ${charge}  ⇒  x = ${formatSigned(ox)}`],
      ruleOrExceptionNote:
        charge === 0
          ? 'Elemental Rule: Uncombined element has oxidation number 0.'
          : 'Single-element ion: total charge divided among identical atoms.',
    };
  }

  // Standard priority rules for unknown targetElement
  const known: Record<string, number> = {};
  const isMetalHydride =
    elements.includes('H') && elements.some((e) => METAL_HYDRIDE_METALS.has(e)) && !elements.includes('O');
  const hasOorF = elements.includes('O') || elements.includes('F');
  const HALIDES = new Set(['Cl', 'Br', 'I']);

  for (const el of elements) {
    if (el === targetElement) continue;
    if (el === 'F') known[el] = -1;
    else if (GROUP1.has(el)) known[el] = 1;
    else if (GROUP2.has(el)) known[el] = 2;
    else if (el === 'Al') known[el] = 3;
    else if (el === 'H') known[el] = isMetalHydride ? -1 : 1;
    else if (el === 'O') known[el] = -2;
    else if (HALIDES.has(el) && !hasOorF) known[el] = -1;
  }

  const unassignedOthers = elements.filter((e) => e !== targetElement && known[e] === undefined);
  if (unassignedOthers.length > 0) {
    return {
      formula: cleanFormula,
      charge,
      targetElement,
      status: 'underdetermined',
      oxidationNumber: null,
      oxidationDisplay: 'Underdetermined',
      knownAssignments: Object.fromEntries(Object.entries(known).map(([k, v]) => [k, formatSigned(v)])),
      equationSteps: [
        `Unknowns remaining: ${[targetElement, ...unassignedOthers].join(', ')} (structural rules required)`,
      ],
      ruleOrExceptionNote:
        'Multiple unassigned elements exist; supply additional oxidation numbers or molecular structure.',
    };
  }

  let knownSum = 0;
  const knownStr: Record<string, string> = {};
  const lhsTerms: string[] = [`${parsed.counts[targetElement] === 1 ? '' : parsed.counts[targetElement]}x`];
  for (const [el, val] of Object.entries(known)) {
    const cnt = parsed.counts[el];
    knownSum += cnt * val;
    knownStr[el] = formatSigned(val);
    lhsTerms.push(`${cnt}(${formatSigned(val)})`);
  }

  const targetCount = parsed.counts[targetElement];
  const oxVal = (charge - knownSum) / targetCount;
  const isInt = Math.abs(oxVal - Math.round(oxVal)) < 1e-9;

  return {
    formula: cleanFormula,
    charge,
    targetElement,
    status: isInt ? 'unique' : 'average',
    oxidationNumber: oxVal,
    oxidationDisplay: formatSigned(oxVal),
    knownAssignments: knownStr,
    equationSteps: [
      `${lhsTerms.join(' + ')} = ${charge}`,
      `${targetCount}x = ${charge - knownSum}  ⇒  x = ${formatSigned(oxVal)}`,
    ],
    ruleOrExceptionNote: isInt
      ? `Solved via charge-balance Σ nᵢ xᵢ = ${charge}.`
      : 'Fractional result represents an average oxidation state across multiple atoms.',
  };
}

// ─── 2. HALF-REACTION & CONSERVATION VERIFICATION ENGINE ─────────────────────

export interface RedoxReactionClassificationInput {
  id: string;
  equation: string;
  categories: string[];
  isRedox: boolean;
  oxidizedSpecies: string;
  reducedSpecies: string;
  oxidizingAgent: string;
  reducingAgent: string;
  electronsTransferred: number;
}

export const VERIFIED_REDOX_CLASSIFICATIONS: RedoxReactionClassificationInput[] = [
  {
    id: 'mg_o2',
    equation: '2 Mg + O₂ → 2 MgO',
    categories: ['Combination', 'Redox'],
    isRedox: true,
    oxidizedSpecies: 'Mg (0 → +2)',
    reducedSpecies: 'O₂ (0 → −2)',
    oxidizingAgent: 'O₂',
    reducingAgent: 'Mg',
    electronsTransferred: 4,
  },
  {
    id: 'h2o2_decomp',
    equation: '2 H₂O₂ → 2 H₂O + O₂',
    categories: ['Decomposition', 'Disproportionation', 'Redox'],
    isRedox: true,
    oxidizedSpecies: 'H₂O₂ (O: −1 → 0)',
    reducedSpecies: 'H₂O₂ (O: −1 → −2)',
    oxidizingAgent: 'H₂O₂',
    reducingAgent: 'H₂O₂',
    electronsTransferred: 2,
  },
  {
    id: 'zn_cu',
    equation: 'Zn + Cu²⁺ → Zn²⁺ + Cu',
    categories: ['Metal Displacement', 'Redox'],
    isRedox: true,
    oxidizedSpecies: 'Zn (0 → +2)',
    reducedSpecies: 'Cu²⁺ (+2 → 0)',
    oxidizingAgent: 'Cu²⁺',
    reducingAgent: 'Zn',
    electronsTransferred: 2,
  },
  {
    id: 'cl2_br',
    equation: 'Cl₂ + 2 Br⁻ → 2 Cl⁻ + Br₂',
    categories: ['Nonmetal Displacement', 'Redox'],
    isRedox: true,
    oxidizedSpecies: 'Br⁻ (−1 → 0)',
    reducedSpecies: 'Cl₂ (0 → −1)',
    oxidizingAgent: 'Cl₂',
    reducingAgent: 'Br⁻',
    electronsTransferred: 2,
  },
  {
    id: 'fe_fe3',
    equation: 'Fe + 2 Fe³⁺ → 3 Fe²⁺',
    categories: ['Comproportionation', 'Redox'],
    isRedox: true,
    oxidizedSpecies: 'Fe (0 → +2)',
    reducedSpecies: 'Fe³⁺ (+3 → +2)',
    oxidizingAgent: 'Fe³⁺',
    reducingAgent: 'Fe',
    electronsTransferred: 2,
  },
  {
    id: 'caco3',
    equation: 'CaCO₃ → CaO + CO₂',
    categories: ['Non-Redox Decomposition'],
    isRedox: false,
    oxidizedSpecies: 'None (Ca +2, C +4, O −2 unchanged)',
    reducedSpecies: 'None',
    oxidizingAgent: 'None',
    reducingAgent: 'None',
    electronsTransferred: 0,
  },
  {
    id: 'agcl',
    equation: 'Ag⁺ + Cl⁻ → AgCl',
    categories: ['Non-Redox Precipitation'],
    isRedox: false,
    oxidizedSpecies: 'None',
    reducedSpecies: 'None',
    oxidizingAgent: 'None',
    reducingAgent: 'None',
    electronsTransferred: 0,
  },
  {
    id: 'neut',
    equation: 'H⁺ + OH⁻ → H₂O',
    categories: ['Non-Redox Neutralization'],
    isRedox: false,
    oxidizedSpecies: 'None',
    reducedSpecies: 'None',
    oxidizingAgent: 'None',
    reducingAgent: 'None',
    electronsTransferred: 0,
  },
];

export interface SpeciesBalanceEntry {
  atoms: Record<string, number>;
  charge: number;
  coeff: number;
}

export function verifyAtomAndChargeConservation(
  reactants: SpeciesBalanceEntry[],
  products: SpeciesBalanceEntry[]
): {
  atomConserved: boolean;
  chargeConserved: boolean;
  reactantAtoms: Record<string, number>;
  productAtoms: Record<string, number>;
  reactantCharge: number;
  productCharge: number;
} {
  const sum = (list: SpeciesBalanceEntry[]) => {
    const atoms: Record<string, number> = {};
    let charge = 0;
    for (const sp of list) {
      charge += sp.coeff * sp.charge;
      for (const [el, cnt] of Object.entries(sp.atoms)) {
        atoms[el] = (atoms[el] ?? 0) + sp.coeff * cnt;
      }
    }
    return { atoms, charge };
  };
  const lhs = sum(reactants);
  const rhs = sum(products);
  const keys = new Set([...Object.keys(lhs.atoms), ...Object.keys(rhs.atoms)]);
  let atomConserved = true;
  for (const k of keys) {
    if ((lhs.atoms[k] ?? 0) !== (rhs.atoms[k] ?? 0)) {
      atomConserved = false;
      break;
    }
  }
  return {
    atomConserved,
    chargeConserved: lhs.charge === rhs.charge,
    reactantAtoms: lhs.atoms,
    productAtoms: rhs.atoms,
    reactantCharge: lhs.charge,
    productCharge: rhs.charge,
  };
}

// ─── 3. ELECTRON-EQUIVALENT, EQUIVALENT MASS & SOLUTION STOICHIOMETRY ─────────

export function computeRedoxEquivalent(params: {
  moles: number;
  nFactor: number;
  molarMass_g_mol: number;
}): {
  electronEquivalents_mol: number;
  equivalentMass_g_eq: number;
} {
  if (params.moles < 0 || params.nFactor <= 0 || params.molarMass_g_mol <= 0) {
    throw new Error('Moles >= 0, nFactor > 0, and molarMass > 0 required');
  }
  return {
    electronEquivalents_mol: params.moles * params.nFactor,
    equivalentMass_g_eq: params.molarMass_g_mol / params.nFactor,
  };
}

export function computePermanganateFe2Stoichiometry(params: {
  nMnO4_mol: number;
  nFe2_mol: number;
}): {
  limitingReactant: 'MnO4-' | 'Fe2+' | 'exact';
  reactedMnO4_mol: number;
  reactedFe2_mol: number;
  remainingMnO4_mol: number;
  remainingFe2_mol: number;
} {
  if (params.nMnO4_mol < 0 || params.nFe2_mol < 0) {
    throw new Error('Reactant moles cannot be negative');
  }
  // MnO4- + 8 H+ + 5 Fe2+ -> Mn2+ + 4 H2O + 5 Fe3+
  const maxExtentFromMn = params.nMnO4_mol / 1;
  const maxExtentFromFe = params.nFe2_mol / 5;
  const xi = Math.min(maxExtentFromMn, maxExtentFromFe);
  const diff = maxExtentFromMn - maxExtentFromFe;
  const limitingReactant =
    Math.abs(diff) < 1e-12 ? 'exact' : diff < 0 ? 'MnO4-' : 'Fe2+';

  return {
    limitingReactant,
    reactedMnO4_mol: xi,
    reactedFe2_mol: 5 * xi,
    remainingMnO4_mol: params.nMnO4_mol - xi,
    remainingFe2_mol: params.nFe2_mol - 5 * xi,
  };
}

export function computeSolutionRedoxEquivalence(params: {
  M1: number;
  V1_L: number;
  nf1: number;
  nf2: number;
}): {
  electronEquivalents_mol: number;
  requiredMolesSpecies2: number;
} {
  if (params.M1 < 0 || params.V1_L < 0 || params.nf1 <= 0 || params.nf2 <= 0) {
    throw new Error('Molarity/Volume >= 0 and n-factors > 0 required');
  }
  const eq = params.M1 * params.V1_L * params.nf1;
  return {
    electronEquivalents_mol: eq,
    requiredMolesSpecies2: eq / params.nf2,
  };
}

// ─── 4. ELECTRODE PROCESSES & STANDARD CELL POTENTIAL ─────────────────────────

export function computeStandardCellPotential(
  E0_cathode_V: number,
  E0_anode_V: number,
  nElectrons: number
): {
  E0_cell_V: number;
  deltaG0_kJ_mol: number;
  spontaneousStandard: boolean;
} {
  if (nElectrons <= 0) throw new Error('Transferred electrons n must be positive');
  const E0_cell_V = E0_cathode_V - E0_anode_V;
  const deltaG0_kJ_mol = (-nElectrons * FARADAY_CONSTANT * E0_cell_V) / 1000;
  return {
    E0_cell_V,
    deltaG0_kJ_mol,
    spontaneousStandard: E0_cell_V > 0,
  };
}
