import { getElectronicConfiguration } from '../chem-atom-structure/atomEngine';
import {
  ELEMENTS_118,
  ELEMENT_BY_Z,
  ELEMENT_BY_SYMBOL,
  ElementRecord118,
  PERIOD_LENGTHS,
  PeriodicBlock,
  SUCCESSIVE_IE_DATA,
} from './elements118Data';

export {
  ELEMENTS_118,
  ELEMENT_BY_Z,
  ELEMENT_BY_SYMBOL,
  PERIOD_LENGTHS,
  SUCCESSIVE_IE_DATA,
  getElectronicConfiguration,
};
export type { PeriodicBlock };

// ── 1. Historical Periodic Classification Data ─────────────────────────────
export interface TriadSpec {
  id: string;
  label: string;
  elements: { symbol: string; name: string; approxMass: number }[];
  notes: string;
}

export const DOBEREINER_TRIADS: TriadSpec[] = [
  {
    id: 'alkali',
    label: 'Alkali Metal Triad (Li, Na, K)',
    elements: [
      { symbol: 'Li', name: 'Lithium', approxMass: 7 },
      { symbol: 'Na', name: 'Sodium', approxMass: 23 },
      { symbol: 'K', name: 'Potassium', approxMass: 39 },
    ],
    notes: 'Arithmetic mean (7 + 39) / 2 = 23 matches Na closely.',
  },
  {
    id: 'alkaline_earth',
    label: 'Alkaline Earth Triad (Ca, Sr, Ba)',
    elements: [
      { symbol: 'Ca', name: 'Calcium', approxMass: 40 },
      { symbol: 'Sr', name: 'Strontium', approxMass: 88 },
      { symbol: 'Ba', name: 'Barium', approxMass: 137 },
    ],
    notes: 'Arithmetic mean (40 + 137) / 2 = 88.5 matches Sr (~87.6–88) closely.',
  },
  {
    id: 'halogen',
    label: 'Halogen Triad (Cl, Br, I)',
    elements: [
      { symbol: 'Cl', name: 'Chlorine', approxMass: 35.5 },
      { symbol: 'Br', name: 'Bromine', approxMass: 80 },
      { symbol: 'I', name: 'Iodine', approxMass: 127 },
    ],
    notes: 'Arithmetic mean (35.5 + 127) / 2 = 81.25 approximates Br (80).',
  },
];

export const MENDELEEV_PREDICTIONS = [
  { historicalName: 'Eka-boron', discoveredElement: 'Scandium', symbol: 'Sc', z: 21 },
  { historicalName: 'Eka-aluminium', discoveredElement: 'Gallium', symbol: 'Ga', z: 31 },
  { historicalName: 'Eka-silicon', discoveredElement: 'Germanium', symbol: 'Ge', z: 32 },
];

export const MENDELEEV_ANOMALOUS_PAIRS = [
  {
    pair: 'Ar → K',
    first: { symbol: 'Ar', z: 18, mass: 39.95 },
    second: { symbol: 'K', z: 19, mass: 39.10 },
    explanation: 'Ar (39.95) is heavier than K (39.10), yet modern Z ordering (18 → 19) places inert Ar in Group 18 and reactive K in Group 1.',
  },
  {
    pair: 'Co → Ni',
    first: { symbol: 'Co', z: 27, mass: 58.93 },
    second: { symbol: 'Ni', z: 28, mass: 58.69 },
    explanation: 'Co (58.93) exceeds Ni (58.69) in average atomic weight, yet Z = 27 precedes Z = 28 cleanly in Moseley X-ray order.',
  },
  {
    pair: 'Te → I',
    first: { symbol: 'Te', z: 52, mass: 127.60 },
    second: { symbol: 'I', z: 53, mass: 126.90 },
    explanation: 'Te (127.60) is heavier than I (126.90); chemical similarity and atomic number (52 → 53) place Te in Group 16 and I in Group 17.',
  },
];

// ── 2. Electronic Configuration -> Periodic Position Parser ────────────────
const NOBLE_CORE_E: Record<string, number> = {
  HE: 2,
  NE: 10,
  AR: 18,
  KR: 36,
  XE: 54,
  RN: 86,
};

const SUBSHELL_MAX: Record<string, number> = { s: 2, p: 6, d: 10, f: 14 };
const SUP_MAP: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
};

export function parseConfigurationToPosition(rawConfig: string): {
  valid: boolean;
  error?: string;
  totalElectrons?: number;
  element?: ElementRecord118;
  period?: number;
  group?: number | null;
  block?: PeriodicBlock;
  isGroundStateMatch?: boolean;
  reasoning?: string;
} {
  let clean = rawConfig.trim();
  if (!clean) return { valid: false, error: 'Configuration string cannot be empty.' };
  clean = clean.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (ch) => SUP_MAP[ch] ?? ch);

  let totalE = 0;
  // Optional leading noble-gas bracket e.g. [Ne]
  const coreMatch = clean.match(/^\[(He|Ne|Ar|Kr|Xe|Rn)\]\s*/i);
  if (coreMatch) {
    totalE += NOBLE_CORE_E[coreMatch[1].toUpperCase()];
    clean = clean.slice(coreMatch[0].length);
  }

  const tokens = clean.split(/[\s,]+/).filter(Boolean);
  if (tokens.length === 0 && !coreMatch) {
    return { valid: false, error: 'No orbital terms found.' };
  }

  const termRe = /^([1-7])([spdf])(\d{1,2})$/i;
  let lastSubshell: PeriodicBlock = 'p';
  for (const tok of tokens) {
    const m = tok.match(termRe);
    if (!m) {
      return { valid: false, error: `Invalid orbital term "${tok}". Use formats like [Ne] 3s2 3p4 or 1s2 2s2 2p6.` };
    }
    const n = Number(m[1]);
    const sub = m[2].toLowerCase() as PeriodicBlock;
    const occ = Number(m[3]);
    const l = sub === 's' ? 0 : sub === 'p' ? 1 : sub === 'd' ? 2 : 3;
    if (l >= n) {
      return { valid: false, error: `Subshell ${n}${sub} does not exist (l must be < n).` };
    }
    if (occ < 1 || occ > SUBSHELL_MAX[sub]) {
      return { valid: false, error: `Subshell ${n}${sub} holds at most ${SUBSHELL_MAX[sub]} electrons (got ${occ}).` };
    }
    totalE += occ;
    lastSubshell = sub;
  }

  if (totalE < 1 || totalE > 118) {
    return { valid: false, error: `Total electrons (${totalE}) outside validated 1–118 neutral atom range.` };
  }

  const el = ELEMENT_BY_Z[totalE];
  const normalizedInput = rawConfig.replace(/\s+/g, ' ').trim();
  const matchesGround =
    normalizedInput === el.config ||
    normalizedInput.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => SUP_MAP[c] ?? c) ===
      el.config.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => SUP_MAP[c] ?? c);

  let reasoning = `Neutral atom Z = ${el.z} is ${el.name} (${el.symbol}) located in Period ${el.period}, ${
    el.group !== null ? `Group ${el.group}` : 'detached f-block series'
  }, ${el.block}-block.`;
  if (el.z === 2) {
    reasoning = 'He (1s², Z=2) fills its 1s shell: electronically s-type, chemically Group 18 (Noble gas).';
  } else if (el.z === 46) {
    reasoning = 'Pd ([Kr] 4d¹⁰, Z=46) has an exceptional 5s⁰ ground state yet resides in Period 5, Group 10, d-block.';
  } else if (!matchesGround) {
    reasoning += ` Note: Input occupancy differs from ground-state ${el.config} (could represent an excited-state ordering; block/position follows neutral Z=${el.z} element identity).`;
  } else if (lastSubshell && el.block !== lastSubshell) {
    reasoning += ` Note: Classification uses validated elemental subshell differentiation (${el.block}-block).`;
  }

  return {
    valid: true,
    totalElectrons: totalE,
    element: el,
    period: el.period,
    group: el.group,
    block: el.block,
    isGroundStateMatch: matchesGround,
    reasoning,
  };
}

// ── 3. Conceptual & Optional Slater Z_eff Model ────────────────────────────
export function computeConceptualZeff(Z: number, S: number) {
  if (!Number.isFinite(Z) || Z < 1 || !Number.isFinite(S) || S < 0) {
    return { valid: false as const, error: 'Z must be ≥ 1 and shielding S ≥ 0.' };
  }
  const zeff = Math.max(0, Z - S);
  return { valid: true as const, Z, S, zeff };
}

/** Optional empirical Slater estimate for the outermost occupied valence orbital (elements 1..36 cleanly grouped). */
export function computeSlaterValenceEstimate(Z: number): {
  valid: boolean;
  error?: string;
  S?: number;
  zeff?: number;
  targetGroup?: string;
} {
  if (!Number.isInteger(Z) || Z < 1 || Z > 36) {
    return { valid: false, error: 'Optional Slater estimate provided for Z = 1..36 main-series orbitals.' };
  }
  if (Z === 1) return { valid: true, S: 0, zeff: 1, targetGroup: '(1s)' };
  if (Z === 2) return { valid: true, S: 0.30, zeff: 1.70, targetGroup: '(1s)' };

  const cfg = getElectronicConfiguration({ Z, charge: 0 });
  if (!cfg.valid) return { valid: false, error: cfg.error };

  const bySub: Record<string, number> = {};
  for (const s of cfg.subshells) bySub[s.label] = s.electrons;

  // Valence target: highest n, and within same n highest s/p if present else d
  const nMax = Math.max(...cfg.subshells.map((s) => s.n));
  let S = 0;
  let groupLabel = '';

  if (nMax === 2) {
    const n2Count = (bySub['2s'] ?? 0) + (bySub['2p'] ?? 0);
    S = (n2Count - 1) * 0.35 + (bySub['1s'] ?? 0) * 0.85;
    groupLabel = '(2s, 2p)';
  } else if (nMax === 3) {
    const n3sp = (bySub['3s'] ?? 0) + (bySub['3p'] ?? 0);
    S = (n3sp - 1) * 0.35 + ((bySub['2s'] ?? 0) + (bySub['2p'] ?? 0)) * 0.85 + (bySub['1s'] ?? 0) * 1.0;
    groupLabel = '(3s, 3p)';
  } else {
    // nMax === 4 (4s or 4p)
    const n4sp = (bySub['4s'] ?? 0) + (bySub['4p'] ?? 0);
    const n3all = (bySub['3s'] ?? 0) + (bySub['3p'] ?? 0) + (bySub['3d'] ?? 0);
    const inner = (bySub['1s'] ?? 0) + (bySub['2s'] ?? 0) + (bySub['2p'] ?? 0);
    S = (n4sp - 1) * 0.35 + n3all * 0.85 + inner * 1.0;
    groupLabel = '(4s, 4p)';
  }

  return {
    valid: true,
    S: Number(S.toFixed(2)),
    zeff: Number((Z - S).toFixed(2)),
    targetGroup: groupLabel,
  };
}

// ── 4. Isoelectronic Species Comparison ────────────────────────────────────
export interface IsoSpeciesInput {
  label: string;
  z: number;
  charge: number;
}

export const TEN_ELECTRON_ISO_SERIES: IsoSpeciesInput[] = [
  { label: 'N³⁻', z: 7, charge: -3 },
  { label: 'O²⁻', z: 8, charge: -2 },
  { label: 'F⁻', z: 9, charge: -1 },
  { label: 'Ne', z: 10, charge: 0 },
  { label: 'Na⁺', z: 11, charge: 1 },
  { label: 'Mg²⁺', z: 12, charge: 2 },
  { label: 'Al³⁺', z: 13, charge: 3 },
];

export function evaluateIsoelectronicSeries(species: IsoSpeciesInput[]) {
  if (species.length < 2) {
    return { valid: false as const, error: 'Select at least two species to compare.' };
  }
  const withCounts = species.map((s) => ({
    ...s,
    electrons: s.z - s.charge,
  }));
  if (withCounts.some((s) => s.z < 1 || s.electrons < 0)) {
    return { valid: false as const, error: 'Invalid atomic number or negative electron count.' };
  }
  const refE = withCounts[0].electrons;
  const allEqual = withCounts.every((s) => s.electrons === refE);
  if (!allEqual) {
    return {
      valid: false as const,
      error: `Species are NOT isoelectronic (electron counts differ: ${withCounts.map((s) => `${s.label}=${s.electrons}e⁻`).join(', ')}).`,
    };
  }
  // Qualitative ordering: smaller nuclear charge Z -> larger electron cloud radius
  const orderedLargestToSmallest = [...withCounts].sort((a, b) => a.z - b.z);
  return {
    valid: true as const,
    electronCount: refE,
    orderedLargestToSmallest,
    orderNotation: orderedLargestToSmallest.map((s) => s.label).join(' > '),
  };
}

// ── 5. Electron Gain Enthalpy <-> Affinity Sign Convention ─────────────────
export function convertEgHConvention(
  signedEgHKjMol: number | null,
  mode: 'signed_enthalpy' | 'energy_released_ea'
): { value: number | null; display: string; interpretation: string } {
  if (signedEgHKjMol === null) {
    return { value: null, display: 'Data unavailable', interpretation: 'No consistent verified gas-phase value.' };
  }
  if (mode === 'signed_enthalpy') {
    return {
      value: signedEgHKjMol,
      display: `${signedEgHKjMol > 0 ? '+' : ''}${signedEgHKjMol} kJ/mol`,
      interpretation:
        signedEgHKjMol < 0
          ? 'Exothermic electron addition (Δ_egH < 0)'
          : signedEgHKjMol > 0
          ? 'Endothermic / energy-absorbing electron addition (Δ_egH > 0)'
          : 'Near thermoneutral attachment threshold',
    };
  }
  // Energy-released convention: EA ≈ -Δ_egH (positive = exothermic release)
  const ea = -signedEgHKjMol;
  return {
    value: ea,
    display: `${ea > 0 ? '+' : ''}${ea} kJ/mol`,
    interpretation:
      ea > 0
        ? 'Energy released on electron attachment (positive EA convention)'
        : ea < 0
        ? 'Unfavourable / energy required (negative EA under release convention)'
        : 'Near zero release threshold',
  };
}

// ── 6. Verified Oxide Character & Oxidation State Compounds ────────────────
export interface OxideRecord {
  formula: string;
  elementSymbol: string;
  elementOxState: number;
  nature: 'Basic' | 'Amphoteric' | 'Acidic' | 'Neutral';
  reactionHint: string;
}

export const OXIDE_CLASSIFICATION_DATA: OxideRecord[] = [
  { formula: 'Na₂O', elementSymbol: 'Na', elementOxState: 1, nature: 'Basic', reactionHint: 'Reacts with water to form strong alkali NaOH and neutralizes acids.' },
  { formula: 'MgO', elementSymbol: 'Mg', elementOxState: 2, nature: 'Basic', reactionHint: 'Basic ionic oxide yielding weakly alkaline Mg(OH)₂ with water and MgCl₂ with HCl.' },
  { formula: 'BeO', elementSymbol: 'Be', elementOxState: 2, nature: 'Amphoteric', reactionHint: 'Small high-charge-density Be²⁺ oxide reacts with both acids and strong alkali.' },
  { formula: 'Al₂O₃', elementSymbol: 'Al', elementOxState: 3, nature: 'Amphoteric', reactionHint: 'Reacts with HCl to form Al³⁺(aq) and with NaOH to form [Al(OH)₄]⁻.' },
  { formula: 'ZnO', elementSymbol: 'Zn', elementOxState: 2, nature: 'Amphoteric', reactionHint: 'Reacts with acids (Zn²⁺) as well as hot concentrated alkali ([Zn(OH)₄]²⁻).' },
  { formula: 'SiO₂', elementSymbol: 'Si', elementOxState: 4, nature: 'Acidic', reactionHint: 'Covalent network acidic oxide reacting with molten alkalis to form silicates.' },
  { formula: 'P₄O₁₀', elementSymbol: 'P', elementOxState: 5, nature: 'Acidic', reactionHint: 'Dissolves vigorously in water to form phosphoric acid H₃PO₄.' },
  { formula: 'SO₃', elementSymbol: 'S', elementOxState: 6, nature: 'Acidic', reactionHint: 'Acidic oxide yielding strong acid H₂SO₄ in water.' },
  { formula: 'Cl₂O₇', elementSymbol: 'Cl', elementOxState: 7, nature: 'Acidic', reactionHint: 'High +7 state covalent oxide giving perchloric acid HClO₄.' },
  { formula: 'CO', elementSymbol: 'C', elementOxState: 2, nature: 'Neutral', reactionHint: 'Low-oxidation carbon oxide showing negligible acid/base reaction in ordinary water.' },
];

export interface SupportedOxCompound {
  formula: string;
  elementSymbol: string;
  targetOxState: number;
  otherAtomsDesc: string;
  equationCheck: string;
}

export const SUPPORTED_OX_COMPOUNDS: SupportedOxCompound[] = [
  { formula: 'NaCl', elementSymbol: 'Na', targetOxState: 1, otherAtomsDesc: 'Cl = −1', equationCheck: '(+1) + (−1) = 0' },
  { formula: 'MgO', elementSymbol: 'Mg', targetOxState: 2, otherAtomsDesc: 'O = −2', equationCheck: '(+2) + (−2) = 0' },
  { formula: 'OF₂', elementSymbol: 'O', targetOxState: 2, otherAtomsDesc: 'F = −1 (most electronegative!)', equationCheck: 'x + 2(−1) = 0 ⇒ O = +2' },
  { formula: 'H₂O₂', elementSymbol: 'O', targetOxState: -1, otherAtomsDesc: 'H = +1 (peroxide O–O bond)', equationCheck: '2(+1) + 2x = 0 ⇒ O = −1' },
  { formula: 'NH₃', elementSymbol: 'N', targetOxState: -3, otherAtomsDesc: 'H = +1', equationCheck: 'x + 3(+1) = 0 ⇒ N = −3' },
  { formula: 'HNO₃', elementSymbol: 'N', targetOxState: 5, otherAtomsDesc: 'H = +1, O = −2', equationCheck: '(+1) + x + 3(−2) = 0 ⇒ N = +5' },
  { formula: 'H₂SO₄', elementSymbol: 'S', targetOxState: 6, otherAtomsDesc: 'H = +1, O = −2', equationCheck: '2(+1) + x + 4(−2) = 0 ⇒ S = +6' },
  { formula: 'K₂Cr₂O₇', elementSymbol: 'Cr', targetOxState: 6, otherAtomsDesc: 'K = +1, O = −2', equationCheck: '2(+1) + 2x + 7(−2) = 0 ⇒ Cr = +6' },
  { formula: 'KMnO₄', elementSymbol: 'Mn', targetOxState: 7, otherAtomsDesc: 'K = +1, O = −2', equationCheck: '(+1) + x + 4(−2) = 0 ⇒ Mn = +7' },
  { formula: 'PbCl₂', elementSymbol: 'Pb', targetOxState: 2, otherAtomsDesc: 'Cl = −1 (inert-pair +2 favoured)', equationCheck: 'x + 2(−1) = 0 ⇒ Pb = +2' },
  { formula: 'Fe₂O₃', elementSymbol: 'Fe', targetOxState: 3, otherAtomsDesc: 'O = −2', equationCheck: '2x + 3(−2) = 0 ⇒ Fe = +3' },
];

// ── 7. IUPAC Systematic Nomenclature (Z >= 101) ───────────────────────────
export const IUPAC_DIGIT_ROOTS: Record<string, { digit: string; root: string; abbr: string }> = {
  '0': { digit: '0', root: 'nil', abbr: 'n' },
  '1': { digit: '1', root: 'un', abbr: 'u' },
  '2': { digit: '2', root: 'bi', abbr: 'b' },
  '3': { digit: '3', root: 'tri', abbr: 't' },
  '4': { digit: '4', root: 'quad', abbr: 'q' },
  '5': { digit: '5', root: 'pent', abbr: 'p' },
  '6': { digit: '6', root: 'hex', abbr: 'h' },
  '7': { digit: '7', root: 'sept', abbr: 's' },
  '8': { digit: '8', root: 'oct', abbr: 'o' },
  '9': { digit: '9', root: 'enn', abbr: 'e' },
};

export function generateIupacSystematicName(z: number): {
  valid: boolean;
  error?: string;
  z?: number;
  parts?: string[];
  systematicName?: string;
  systematicSymbol?: string;
  officialElement?: ElementRecord118;
  elisionApplied?: string[];
} {
  if (!Number.isInteger(z) || z < 101 || z > 999) {
    return { valid: false, error: 'IUPAC systematic naming applies cleanly to atomic numbers Z = 101 to 999.' };
  }
  const digits = String(z).split('');
  const roots = digits.map((d) => IUPAC_DIGIT_ROOTS[d].root);
  const symbolChars = digits.map((d) => IUPAC_DIGIT_ROOTS[d].abbr);
  const elisions: string[] = [];

  // Rule 1: Final 'n' of 'enn' is dropped when followed by 'nil'
  const joinedRoots: string[] = [];
  for (let i = 0; i < roots.length; i++) {
    let r = roots[i];
    if (r === 'enn' && roots[i + 1] === 'nil') {
      r = 'en';
      elisions.push("Dropped trailing 'n' from 'enn' before 'nil' (enn + nil → ennil)");
    }
    joinedRoots.push(r);
  }

  // Rule 2: Final 'i' of 'bi' or 'tri' is dropped when suffix '-ium' is added
  const lastIdx = joinedRoots.length - 1;
  let ending = 'ium';
  if (joinedRoots[lastIdx] === 'bi' || joinedRoots[lastIdx] === 'tri') {
    ending = 'um';
    elisions.push(`Elided double 'i' at ending (${joinedRoots[lastIdx]} + ium → ${joinedRoots[lastIdx]}um)`);
  }

  const rawWord = `${joinedRoots.join('')}${ending}`;
  const systematicName = rawWord.charAt(0).toUpperCase() + rawWord.slice(1);
  const rawSym = symbolChars.join('');
  const systematicSymbol = rawSym.charAt(0).toUpperCase() + rawSym.slice(1);

  return {
    valid: true,
    z,
    parts: roots,
    systematicName,
    systematicSymbol,
    officialElement: ELEMENT_BY_Z[z],
    elisionApplied: elisions,
  };
}

// ── 8. Extended Slater Shielding, Electronegativity Scales & Trends ─────────
export function computeDetailedSlaterBreakdown(
  z: number,
  target: 'valence_sp' | '3d' = 'valence_sp'
): {
  valid: boolean;
  error?: string;
  z?: number;
  targetLabel?: string;
  sameGroupElectrons?: number;
  sameGroupWeight?: number;
  nMinus1Electrons?: number;
  nMinus1Weight?: number;
  innerCoreElectrons?: number;
  innerCoreWeight?: number;
  sigma?: number;
  zeff?: number;
  configText?: string;
} {
  if (!Number.isInteger(z) || z < 1 || z > 36) {
    return { valid: false, error: 'Detailed Slater calculator supports Z = 1 to 36.' };
  }
  const cfg = getElectronicConfiguration({ Z: z, charge: 0 });
  if (!cfg.valid) return { valid: false, error: cfg.error };
  const bySub: Record<string, number> = {};
  for (const s of cfg.subshells) bySub[s.label] = s.electrons;

  if (target === '3d') {
    const n3d = bySub['3d'] ?? 0;
    if (n3d === 0) {
      return { valid: false, error: `Element Z=${z} (${ELEMENT_BY_Z[z].symbol}) has no 3d electrons.` };
    }
    const sameGroupElectrons = n3d - 1;
    const innerAll =
      (bySub['1s'] ?? 0) +
      (bySub['2s'] ?? 0) +
      (bySub['2p'] ?? 0) +
      (bySub['3s'] ?? 0) +
      (bySub['3p'] ?? 0);
    const sigma = Number((sameGroupElectrons * 0.35 + innerAll * 1.0).toFixed(2));
    return {
      valid: true,
      z,
      targetLabel: '(3d) valence d-electron',
      sameGroupElectrons,
      sameGroupWeight: 0.35,
      nMinus1Electrons: 0,
      nMinus1Weight: 0,
      innerCoreElectrons: innerAll,
      innerCoreWeight: 1.0,
      sigma,
      zeff: Number((z - sigma).toFixed(2)),
      configText: cfg.shorthandConfig,
    };
  }

  const base = computeSlaterValenceEstimate(z);
  if (!base.valid) return { valid: false, error: base.error };

  const nMax = Math.max(...cfg.subshells.map((s) => s.n));
  if (nMax === 1) {
    const sameGroupElectrons = (bySub['1s'] ?? 1) - 1;
    return {
      valid: true,
      z,
      targetLabel: '(1s)',
      sameGroupElectrons,
      sameGroupWeight: 0.30,
      nMinus1Electrons: 0,
      nMinus1Weight: 0,
      innerCoreElectrons: 0,
      innerCoreWeight: 0,
      sigma: base.S,
      zeff: base.zeff,
      configText: cfg.shorthandConfig,
    };
  }
  if (nMax === 2) {
    const sameGroupElectrons = (bySub['2s'] ?? 0) + (bySub['2p'] ?? 0) - 1;
    const nMinus1Electrons = bySub['1s'] ?? 0;
    return {
      valid: true,
      z,
      targetLabel: '(2s, 2p)',
      sameGroupElectrons,
      sameGroupWeight: 0.35,
      nMinus1Electrons,
      nMinus1Weight: 0.85,
      innerCoreElectrons: 0,
      innerCoreWeight: 1.0,
      sigma: base.S,
      zeff: base.zeff,
      configText: cfg.shorthandConfig,
    };
  }
  if (nMax === 3) {
    const sameGroupElectrons = (bySub['3s'] ?? 0) + (bySub['3p'] ?? 0) - 1;
    const nMinus1Electrons = (bySub['2s'] ?? 0) + (bySub['2p'] ?? 0);
    const innerCoreElectrons = bySub['1s'] ?? 0;
    return {
      valid: true,
      z,
      targetLabel: '(3s, 3p)',
      sameGroupElectrons,
      sameGroupWeight: 0.35,
      nMinus1Electrons,
      nMinus1Weight: 0.85,
      innerCoreElectrons,
      innerCoreWeight: 1.0,
      sigma: base.S,
      zeff: base.zeff,
      configText: cfg.shorthandConfig,
    };
  }
  const sameGroupElectrons = (bySub['4s'] ?? 0) + (bySub['4p'] ?? 0) - 1;
  const nMinus1Electrons = (bySub['3s'] ?? 0) + (bySub['3p'] ?? 0) + (bySub['3d'] ?? 0);
  const innerCoreElectrons = (bySub['1s'] ?? 0) + (bySub['2s'] ?? 0) + (bySub['2p'] ?? 0);
  return {
    valid: true,
    z,
    targetLabel: '(4s, 4p)',
    sameGroupElectrons,
    sameGroupWeight: 0.35,
    nMinus1Electrons,
    nMinus1Weight: 0.85,
    innerCoreElectrons,
    innerCoreWeight: 1.0,
    sigma: base.S,
    zeff: base.zeff,
    configText: cfg.shorthandConfig,
  };
}

export const KJ_MOL_PER_EV = 96.485;

export function computeMullikenElectronegativity(ieKjMol: number, eaKjMol: number): {
  valid: boolean;
  error?: string;
  ieEv?: number;
  eaEv?: number;
  chiMullikenEv?: number;
  chiPaulingApprox?: number;
} {
  if (!Number.isFinite(ieKjMol) || ieKjMol <= 0 || !Number.isFinite(eaKjMol)) {
    return { valid: false, error: 'Ionization energy must be > 0 kJ/mol and EA must be finite.' };
  }
  const ieEv = ieKjMol / KJ_MOL_PER_EV;
  const eaEv = eaKjMol / KJ_MOL_PER_EV;
  const chiMullikenEv = (ieEv + eaEv) / 2;
  const chiPaulingApprox = (ieEv + eaEv) / 5.6;
  return {
    valid: true,
    ieEv: Number(ieEv.toFixed(3)),
    eaEv: Number(eaEv.toFixed(3)),
    chiMullikenEv: Number(chiMullikenEv.toFixed(3)),
    chiPaulingApprox: Number(chiPaulingApprox.toFixed(3)),
  };
}

export function computeAllredRochowEN(zeff: number, covRadiusPm: number): {
  valid: boolean;
  error?: string;
  chiAR?: number;
  radiusAngstrom?: number;
} {
  if (!Number.isFinite(zeff) || zeff <= 0 || !Number.isFinite(covRadiusPm) || covRadiusPm <= 0) {
    return { valid: false, error: 'Z_eff and covalent radius (pm) must both be positive.' };
  }
  const rAng = covRadiusPm / 100;
  const chiAR = (0.359 * zeff) / (rAng * rAng) + 0.744;
  return {
    valid: true,
    radiusAngstrom: Number(rAng.toFixed(3)),
    chiAR: Number(chiAR.toFixed(3)),
  };
}

export function computeHannaySmythIonicPercent(chiA: number, chiB: number): {
  valid: boolean;
  error?: string;
  deltaChi?: number;
  ionicPercent?: number;
  characterLabel?: string;
} {
  if (!Number.isFinite(chiA) || !Number.isFinite(chiB) || chiA < 0 || chiB < 0) {
    return { valid: false, error: 'Electronegativity values must be non-negative.' };
  }
  const d = Math.abs(chiA - chiB);
  const rawPct = 16 * d + 3.5 * d * d;
  const ionicPercent = Math.min(100, Math.max(0, Number(rawPct.toFixed(1))));
  const characterLabel =
    d === 0
      ? 'Pure nonpolar covalent'
      : ionicPercent < 50
      ? 'Predominantly polar covalent (< 50% ionic)'
      : 'Predominantly ionic (>= 50% ionic; Δχ ≳ 2.1)';
  return {
    valid: true,
    deltaChi: Number(d.toFixed(2)),
    ionicPercent,
    characterLabel,
  };
}

export function getPeriodTrendRecords(period: number): ElementRecord118[] {
  return ELEMENTS_118.filter((el) => el.period === period && el.group !== null);
}

export function getGroupTrendRecords(group: number): ElementRecord118[] {
  return ELEMENTS_118.filter((el) => el.group === group);
}
