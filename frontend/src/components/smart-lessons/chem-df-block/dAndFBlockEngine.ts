// Pure TypeScript Transition-Metal & Inner-Transition Scientific Engine
// Reuses Ch 3 periodic registry (elements118Data.ts) & Ch 4 3D molecule types without duplicating data.

import { ELEMENT_BY_SYMBOL, ELEMENT_BY_Z, ElementRecord118 } from '../chem-periodic/elements118Data';
import type { Molecule3DStructure } from '../chem-bonding/bondingEngine';

// ─── 1. CLASSIFICATION & PERIODIC POSITION ──────────────────────────────────────
export interface TransitionClassificationResult {
  valid: boolean;
  error?: string;
  z: number;
  symbol: string;
  name: string;
  seriesLabel: string;
  isDBlock: boolean;
  isFBlock: boolean;
  isConventionalTransition: boolean;
  reason: string;
}

export function classifyDOrFElement(z: number): TransitionClassificationResult {
  if (!Number.isInteger(z) || z < 1 || z > 118) {
    return {
      valid: false,
      error: `Invalid atomic number ${z}: must be an integer between 1 and 118.`,
      z,
      symbol: '?',
      name: 'Invalid',
      seriesLabel: 'None',
      isDBlock: false,
      isFBlock: false,
      isConventionalTransition: false,
      reason: 'Atomic number outside Periodic Table bounds.',
    };
  }
  const el: ElementRecord118 = ELEMENT_BY_Z[z];
  const isDBlock = el.block === 'd';
  const isFBlock = el.block === 'f';

  let seriesLabel = `Period ${el.period} (${el.block}-block)`;
  if (z >= 21 && z <= 30) seriesLabel = '1st Transition Series (3d)';
  else if (z >= 39 && z <= 48) seriesLabel = '2nd Transition Series (4d)';
  else if (z === 72 || (z >= 73 && z <= 80)) seriesLabel = '3rd Transition Series (5d)';
  else if (z >= 104 && z <= 112) seriesLabel = '4th Transition Series (6d)';
  else if (z >= 57 && z <= 71) seriesLabel = 'Lanthanoid Series (4f row)';
  else if (z >= 89 && z <= 103) seriesLabel = 'Actinoid Series (5f row)';

  let isConventionalTransition = false;
  let reason = '';

  if (isDBlock) {
    if (el.group === 12) {
      isConventionalTransition = false;
      reason = `${el.symbol} (${el.config}) has a completely filled d¹⁰ subshell in both its neutral atom and common +2 ion -> d-block, but conventionally NOT a transition element.`;
    } else if (el.group === 11) {
      isConventionalTransition = true;
      reason = `${el.symbol} (${el.config}) has d¹⁰ in its ground state, yet forms common ions with an incomplete d subshell (e.g. Cu²⁺: 3d⁹, Au³⁺: 5d⁸) -> qualifies as a transition element.`;
    } else {
      isConventionalTransition = true;
      reason = `${el.symbol} (${el.config}) possesses an incomplete (n−1)d subshell in its ground state and/or common oxidation states.`;
    }
  } else if (isFBlock) {
    reason =
      z === 57 || z === 89
        ? `${el.symbol} (${el.config}) anchors the ${z === 57 ? 'lanthanoid' : 'actinoid'} row in the conventional 15-member detached strip before strict 4f/5f occupation begins.`
        : `${el.symbol} (${el.config}) is an inner transition element (${z <= 71 ? '4f' : '5f'} subshell filling).`;
  } else {
    reason = `${el.symbol} is a main-group ${el.block}-block element (Group ${el.group ?? '—'}).`;
  }

  return {
    valid: true,
    z: el.z,
    symbol: el.symbol,
    name: el.name,
    seriesLabel,
    isDBlock,
    isFBlock,
    isConventionalTransition,
    reason,
  };
}

// ─── 2. VALIDATED GROUND & IONIC ELECTRONIC CONFIGURATIONS ──────────────────────
export interface TransitionIonConfigResult {
  valid: boolean;
  error?: string;
  symbol: string;
  oxidationState: number;
  ionFormula: string;
  configuration: string;
  dElectrons: number | null;
  fElectrons: number | null;
  assumptionNote: string;
}

const VALIDATED_TRANSITION_IONS: Record<string, Record<number, { config: string; d: number | null; f: number | null; note: string }>> = {
  Sc: {
    0: { config: '[Ar] 3d¹ 4s²', d: 1, f: 0, note: 'Ground state atom' },
    3: { config: '[Ar] 3d⁰', d: 0, f: 0, note: 'Closed noble-gas core (colourless, diamagnetic)' },
  },
  Ti: {
    0: { config: '[Ar] 3d² 4s²', d: 2, f: 0, note: 'Ground state atom' },
    2: { config: '[Ar] 3d²', d: 2, f: 0, note: '4s² removed first; strong reducing agent' },
    3: { config: '[Ar] 3d¹', d: 1, f: 0, note: 'Single 3d electron -> purple aqueous [Ti(H₂O)₆]³⁺' },
    4: { config: '[Ar] 3d⁰', d: 0, f: 0, note: 'Formal d⁰ in TiCl₄ / TiO₂' },
  },
  V: {
    0: { config: '[Ar] 3d³ 4s²', d: 3, f: 0, note: 'Ground state atom' },
    2: { config: '[Ar] 3d³', d: 3, f: 0, note: 'Violet V²⁺(aq)' },
    3: { config: '[Ar] 3d²', d: 2, f: 0, note: 'Green V³⁺(aq)' },
    4: { config: '[Ar] 3d¹', d: 1, f: 0, note: 'Formal d¹ in VO²⁺ (vanadyl, blue)' },
    5: { config: '[Ar] 3d⁰', d: 0, f: 0, note: 'Formal d⁰ in V₂O₅ / VO₂⁺' },
  },
  Cr: {
    0: { config: '[Ar] 3d⁵ 4s¹', d: 5, f: 0, note: 'Exception: exchange & 3d/4s energy minimization' },
    2: { config: '[Ar] 3d⁴', d: 4, f: 0, note: 'Strong reducing agent (readily oxidized to Cr³⁺)' },
    3: { config: '[Ar] 3d³', d: 3, f: 0, note: 'Highly stable half-filled t2g³ in octahedral complexes' },
    6: { config: '[Ar] 3d⁰', d: 0, f: 0, note: 'Formal d⁰ in CrO₃, CrO₄²⁻ (yellow), Cr₂O₇²⁻ (orange)' },
  },
  Mn: {
    0: { config: '[Ar] 3d⁵ 4s²', d: 5, f: 0, note: 'Ground state atom' },
    2: { config: '[Ar] 3d⁵', d: 5, f: 0, note: 'Half-filled 3d⁵; E°(Mn²⁺/Mn) = −1.18 V; μ_so ≈ 5.92 BM' },
    3: { config: '[Ar] 3d⁴', d: 4, f: 0, note: 'Strong aqueous oxidant (disproportionates to Mn²⁺ + MnO₂)' },
    4: { config: '[Ar] 3d³', d: 3, f: 0, note: 'Formal d³ in insoluble brown MnO₂' },
    6: { config: '[Ar] 3d¹', d: 1, f: 0, note: 'Formal d¹ in green tetrahedral MnO₄²⁻' },
    7: { config: '[Ar] 3d⁰', d: 0, f: 0, note: 'Formal d⁰ in deep purple MnO₄⁻ (LMCT transition)' },
  },
  Fe: {
    0: { config: '[Ar] 3d⁶ 4s²', d: 6, f: 0, note: 'Ground state atom' },
    2: { config: '[Ar] 3d⁶', d: 6, f: 0, note: '4s² removed cleanly -> 3d⁶ (4 unpaired in high-spin aq)' },
    3: { config: '[Ar] 3d⁵', d: 5, f: 0, note: '3d⁵ half-filled subshell' },
  },
  Co: {
    0: { config: '[Ar] 3d⁷ 4s²', d: 7, f: 0, note: 'Ground state atom' },
    2: { config: '[Ar] 3d⁷', d: 7, f: 0, note: 'Pink [Co(H₂O)₆]²⁺' },
    3: { config: '[Ar] 3d⁶', d: 6, f: 0, note: 'Aqueous Co³⁺ is strongly oxidizing unless stabilized by NH₃/CN⁻ ligands' },
  },
  Ni: {
    0: { config: '[Ar] 3d⁸ 4s²', d: 8, f: 0, note: 'Ground state atom' },
    2: { config: '[Ar] 3d⁸', d: 8, f: 0, note: 'Green [Ni(H₂O)₆]²⁺; most common Ni state' },
  },
  Cu: {
    0: { config: '[Ar] 3d¹⁰ 4s¹', d: 10, f: 0, note: 'Exception: lower overall energy at 3d¹⁰ 4s¹' },
    1: { config: '[Ar] 3d¹⁰', d: 10, f: 0, note: 'Closed 3d¹⁰; disproportionates in water unless complexed/insoluble' },
    2: { config: '[Ar] 3d⁹', d: 9, f: 0, note: 'Incomplete 3d⁹ qualifies Cu as a transition element; blue [Cu(H₂O)₆]²⁺' },
  },
  Zn: {
    0: { config: '[Ar] 3d¹⁰ 4s²', d: 10, f: 0, note: 'Filled 3d¹⁰ ground state' },
    2: { config: '[Ar] 3d¹⁰', d: 10, f: 0, note: 'Filled 3d¹⁰ -> diamagnetic, colourless simple salts, non-transition' },
  },
  Pd: {
    0: { config: '[Kr] 4d¹⁰', d: 10, f: 0, note: 'Unique 5s⁰ ground state in Period 5!' },
    2: { config: '[Kr] 4d⁸', d: 8, f: 0, note: 'Square planar 4d⁸ chemistry -> transition element' },
    4: { config: '[Kr] 4d⁶', d: 6, f: 0, note: 'Stable octahedral Pd(IV) complexes' },
  },
  Ag: {
    0: { config: '[Kr] 4d¹⁰ 5s¹', d: 10, f: 0, note: 'Analogous to Cu' },
    1: { config: '[Kr] 4d¹⁰', d: 10, f: 0, note: 'Primary Ag⁺ oxidation state (d¹⁰)' },
    2: { config: '[Kr] 4d⁹', d: 9, f: 0, note: 'Formed in AgF₂; confirms transition status' },
  },
  Cd: {
    0: { config: '[Kr] 4d¹⁰ 5s²', d: 10, f: 0, note: 'Filled 4d¹⁰ ground state' },
    2: { config: '[Kr] 4d¹⁰', d: 10, f: 0, note: 'Non-transition d-block ion' },
  },
  Zr: {
    0: { config: '[Kr] 4d² 5s²', d: 2, f: 0, note: 'Period 5 Group 4' },
    4: { config: '[Kr] 4d⁰', d: 0, f: 0, note: 'Zr⁴⁺ radius (72 pm, CN=6) matches Hf⁴⁺ closely' },
  },
  Hf: {
    0: { config: '[Xe] 4f¹⁴ 5d² 6s²', d: 2, f: 14, note: 'Post-lanthanoid Period 6 Group 4' },
    4: { config: '[Xe] 4f¹⁴ 5d⁰', d: 0, f: 14, note: 'Hf⁴⁺ radius (71 pm, CN=6) matches Zr⁴⁺ due to lanthanoid contraction!' },
  },
  Hg: {
    0: { config: '[Xe] 4f¹⁴ 5d¹⁰ 6s²', d: 10, f: 14, note: 'Liquid metal at 298 K (relativistic 6s contraction)' },
    2: { config: '[Xe] 4f¹⁴ 5d¹⁰', d: 10, f: 14, note: 'Filled 5d¹⁰ -> non-transition d-block ion' },
  },
};

export function formatIonFormula(symbol: string, oxState: number): string {
  if (oxState === 0) return symbol;
  const mag = Math.abs(oxState) === 1 ? '' : String(Math.abs(oxState));
  return `${symbol}${mag}${oxState > 0 ? '⁺' : '⁻'}`;
}

export function getTransitionIonConfiguration(
  symbol: string,
  oxidationState: number
): TransitionIonConfigResult {
  const el = ELEMENT_BY_SYMBOL[symbol];
  if (!el) {
    return {
      valid: false,
      error: `Unknown element symbol "${symbol}".`,
      symbol,
      oxidationState,
      ionFormula: symbol,
      configuration: '',
      dElectrons: null,
      fElectrons: null,
      assumptionNote: '',
    };
  }
  if (!Number.isInteger(oxidationState)) {
    return {
      valid: false,
      error: `Oxidation state must be an integer (received ${oxidationState}).`,
      symbol,
      oxidationState,
      ionFormula: symbol,
      configuration: '',
      dElectrons: null,
      fElectrons: null,
      assumptionNote: '',
    };
  }

  // Lanthanoid +3 systematic check (Z = 57..71) and special validated Ln ions
  if (el.z >= 57 && el.z <= 71) {
    if (oxidationState === 0) {
      const fMatch = el.config.match(/4f(\d+|⁰|¹|²|³|⁴|⁵|⁶|⁷|⁸|⁹|¹⁰|¹¹|¹²|¹³|¹⁴)/);
      return {
        valid: true,
        symbol,
        oxidationState: 0,
        ionFormula: symbol,
        configuration: el.config,
        dElectrons: el.config.includes('5d¹') ? 1 : 0,
        fElectrons: null,
        assumptionNote: 'Observed neutral lanthanoid ground state',
      };
    }
    if (oxidationState === 3) {
      const fOcc = el.z - 57;
      return {
        valid: true,
        symbol,
        oxidationState: 3,
        ionFormula: formatIonFormula(symbol, 3),
        configuration: `[Xe] 4f${toSuperscript(fOcc)}`,
        dElectrons: 0,
        fElectrons: fOcc,
        assumptionNote: 'Universal Ln³⁺ formula: 4f occupancy = Z − 57',
      };
    }
    const specialLn: Record<string, Record<number, number>> = {
      Ce: { 4: 0 },
      Eu: { 2: 7 },
      Tb: { 4: 7 },
      Yb: { 2: 14 },
      Sm: { 2: 6 },
    };
    const fVal = specialLn[symbol]?.[oxidationState];
    if (fVal !== undefined) {
      return {
        valid: true,
        symbol,
        oxidationState,
        ionFormula: formatIonFormula(symbol, oxidationState),
        configuration: `[Xe] 4f${toSuperscript(fVal)}`,
        dElectrons: 0,
        fElectrons: fVal,
        assumptionNote: 'Established anomalous +2/+4 lanthanoid oxidation state',
      };
    }
    return {
      valid: false,
      error: `${symbol} in oxidation state ${oxidationState > 0 ? `+${oxidationState}` : oxidationState} is not a standard supported lanthanoid ion.`,
      symbol,
      oxidationState,
      ionFormula: formatIonFormula(symbol, oxidationState),
      configuration: '',
      dElectrons: null,
      fElectrons: null,
      assumptionNote: '',
    };
  }

  const entry = VALIDATED_TRANSITION_IONS[symbol]?.[oxidationState];
  if (!entry) {
    return {
      valid: false,
      error: `Oxidation state ${oxidationState > 0 ? `+${oxidationState}` : oxidationState} for ${symbol} is unsupported in the validated simple-ion registry.`,
      symbol,
      oxidationState,
      ionFormula: formatIonFormula(symbol, oxidationState),
      configuration: '',
      dElectrons: null,
      fElectrons: null,
      assumptionNote: '',
    };
  }

  return {
    valid: true,
    symbol,
    oxidationState,
    ionFormula: formatIonFormula(symbol, oxidationState),
    configuration: entry.config,
    dElectrons: entry.d,
    fElectrons: entry.f,
    assumptionNote: entry.note,
  };
}

export function getSupportedOxStatesForElement(symbol: string): number[] {
  const entry = VALIDATED_TRANSITION_IONS[symbol];
  if (!entry) return [];
  return Object.keys(entry)
    .map((k) => Number(k))
    .sort((a, b) => a - b);
}

export function computeFormalDCount(
  groupNumber: number,
  oxidationState: number
): { valid: boolean; formalD: number; error?: string } {
  if (!Number.isInteger(groupNumber) || groupNumber < 3 || groupNumber > 12) {
    return { valid: false, formalD: -1, error: 'Formal d-count rule applies only to d-block Groups 3–12.' };
  }
  const formalD = groupNumber - oxidationState;
  if (formalD < 0 || formalD > 10) {
    return { valid: false, formalD: -1, error: `Impossible formal d count (${formalD}) for Group ${groupNumber}, ox ${oxidationState}.` };
  }
  return { valid: true, formalD };
}

function toSuperscript(n: number): string {
  const map: Record<string, string> = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  };
  return String(n).split('').map((c) => map[c] ?? c).join('');
}

// ─── 3. D-ORBITAL OCCUPATION & SPIN-ONLY MAGNETIC MOMENT ────────────────────────
export type SpinOccupationModel = 'max-spin' | 'low-spin-octahedral';

export interface DOrbitalOccupancyResult {
  valid: boolean;
  error?: string;
  dElectrons: number;
  boxes: (0 | 1 | 2)[]; // 5 boxes: dxy, dyz, dxz, dx2-y2, dz2
  unpaired: number;
  paired: number;
  totalSpinS: number;
  muSpinOnlyBM: number;
  magnetism: 'Paramagnetic' | 'Diamagnetic';
  modelLabel: string;
  isGroundStateForModel: boolean;
  diagnosticNote: string;
}

export function computeSpinOnlyMagneticMoment(unpairedElectrons: number): {
  valid: boolean;
  error?: string;
  muBM: number;
  classification: 'Paramagnetic' | 'Diamagnetic';
} {
  if (!Number.isInteger(unpairedElectrons) || unpairedElectrons < 0 || unpairedElectrons > 7) {
    return {
      valid: false,
      error: `Unpaired electron count must be an integer between 0 and 7 (got ${unpairedElectrons}).`,
      muBM: NaN,
      classification: 'Diamagnetic',
    };
  }
  const muBM = Math.sqrt(unpairedElectrons * (unpairedElectrons + 2));
  return {
    valid: true,
    muBM,
    classification: unpairedElectrons > 0 ? 'Paramagnetic' : 'Diamagnetic',
  };
}

export function fillDOrbitals(
  dElectrons: number,
  model: SpinOccupationModel = 'max-spin'
): DOrbitalOccupancyResult {
  if (!Number.isInteger(dElectrons) || dElectrons < 0 || dElectrons > 10) {
    return {
      valid: false,
      error: `d-electron count must be an integer from 0 to 10 (got ${dElectrons}).`,
      dElectrons,
      boxes: [0, 0, 0, 0, 0],
      unpaired: 0,
      paired: 0,
      totalSpinS: 0,
      muSpinOnlyBM: NaN,
      magnetism: 'Diamagnetic',
      modelLabel: model,
      isGroundStateForModel: false,
      diagnosticNote: 'Invalid d count.',
    };
  }

  const boxes: (0 | 1 | 2)[] = [0, 0, 0, 0, 0];
  let rem = dElectrons;

  if (model === 'max-spin') {
    for (let i = 0; i < 5 && rem > 0; i++) {
      boxes[i] = 1;
      rem--;
    }
    for (let i = 0; i < 5 && rem > 0; i++) {
      boxes[i] = 2;
      rem--;
    }
  } else {
    // Low-spin octahedral: fill t2g (indices 0,1,2) with Hund then pair before eg (3,4)
    for (let i = 0; i < 3 && rem > 0; i++) {
      boxes[i] = 1;
      rem--;
    }
    for (let i = 0; i < 3 && rem > 0; i++) {
      boxes[i] = 2;
      rem--;
    }
    for (let i = 3; i < 5 && rem > 0; i++) {
      boxes[i] = 1;
      rem--;
    }
    for (let i = 3; i < 5 && rem > 0; i++) {
      boxes[i] = 2;
      rem--;
    }
  }

  const unpaired = boxes.filter((b) => b === 1).length;
  const paired = dElectrons - unpaired;
  const muBM = Math.sqrt(unpaired * (unpaired + 2));

  return {
    valid: true,
    dElectrons,
    boxes,
    unpaired,
    paired,
    totalSpinS: unpaired / 2,
    muSpinOnlyBM: muBM,
    magnetism: unpaired > 0 ? 'Paramagnetic' : 'Diamagnetic',
    modelLabel:
      model === 'max-spin'
        ? 'Maximum-spin (Hund’s rule over 5 degenerate/weak-field d orbitals)'
        : 'Low-spin octahedral (t₂g pairs before eg)',
    isGroundStateForModel: true,
    diagnosticNote:
      unpaired > 0
        ? `${unpaired} unpaired electron(s) → μ_so = √(${unpaired}×${unpaired + 2}) = ${muBM.toFixed(2)} BM (Paramagnetic under selected model).`
        : 'All electrons paired → μ_so = 0 BM (Diamagnetic under selected model).',
  };
}

export function evaluateManualDOrbitalBoxes(
  boxes: number[],
  referenceModel: SpinOccupationModel = 'max-spin'
): DOrbitalOccupancyResult {
  if (boxes.length !== 5 || boxes.some((v) => !Number.isInteger(v) || v < 0 || v > 2)) {
    return {
      valid: false,
      error: 'Pauli exclusion violation: each of the 5 d orbitals must contain 0, 1, or 2 electrons.',
      dElectrons: 0,
      boxes: [0, 0, 0, 0, 0],
      unpaired: 0,
      paired: 0,
      totalSpinS: 0,
      muSpinOnlyBM: NaN,
      magnetism: 'Diamagnetic',
      modelLabel: referenceModel,
      isGroundStateForModel: false,
      diagnosticNote: 'Pauli exclusion violation (>2 or <0 electrons in an orbital).',
    };
  }
  const typed = boxes as (0 | 1 | 2)[];
  const dElectrons = typed.reduce((acc, v) => acc + v, 0);
  const expected = fillDOrbitals(dElectrons, referenceModel);
  const unpaired = typed.filter((b) => b === 1).length;
  const paired = dElectrons - unpaired;
  const muBM = Math.sqrt(unpaired * (unpaired + 2));
  const isGround = unpaired === expected.unpaired;

  return {
    valid: true,
    dElectrons,
    boxes: typed,
    unpaired,
    paired,
    totalSpinS: unpaired / 2,
    muSpinOnlyBM: muBM,
    magnetism: unpaired > 0 ? 'Paramagnetic' : 'Diamagnetic',
    modelLabel: 'Custom Manual Occupation',
    isGroundStateForModel: isGround,
    diagnosticNote: isGround
      ? `Matches ground-state unpaired count for ${referenceModel} (${unpaired} unpaired, ${muBM.toFixed(2)} BM).`
      : `Valid quantum-mechanical state (Pauli satisfied), but higher energy / spin-paired relative to ${referenceModel} ground state.`,
  };
}

// ─── 4. VALIDATED PHYSICAL & ELECTRODE DATA (3d SERIES + Zr/Hf) ────────────────
export interface DSeriesPhysicalRecord {
  z: number;
  symbol: string;
  name: string;
  metallicRadiusPm: number; // Greenwood & Earnshaw / NCERT Fig metallic radii (CN=12)
  m2IonicRadiusPm: number | null; // Shannon CN=6 HS M2+
  atomizationKjMol: number; // NCERT standard Δ_a H° (kJ/mol)
  meltingPointK: number; // K
  densityGCm3: number; // g/cm³
  ie1KjMol: number;
  ie2KjMol: number; // NCERT/NIST 2nd ionization enthalpy (kJ/mol)
  e0M2ToMV: number | null; // Standard E°(M2+/M) in V vs SHE (NCERT table)
  note: string;
}

export const FIRST_SERIES_PHYSICAL_DATA: DSeriesPhysicalRecord[] = [
  { z: 21, symbol: 'Sc', name: 'Scandium', metallicRadiusPm: 164, m2IonicRadiusPm: null, atomizationKjMol: 326, meltingPointK: 1814, densityGCm3: 2.99, ie1KjMol: 633, ie2KjMol: 1235, e0M2ToMV: null, note: 'Sc forms only +3 in aqueous solution (no stable Sc²⁺).' },
  { z: 22, symbol: 'Ti', name: 'Titanium', metallicRadiusPm: 147, m2IonicRadiusPm: 86, atomizationKjMol: 473, meltingPointK: 1941, densityGCm3: 4.51, ie1KjMol: 659, ie2KjMol: 1310, e0M2ToMV: -1.63, note: 'Strong metallic cohesion raises ΔaH and mp sharply.' },
  { z: 23, symbol: 'V', name: 'Vanadium', metallicRadiusPm: 135, m2IonicRadiusPm: 79, atomizationKjMol: 515, meltingPointK: 2183, densityGCm3: 6.11, ie1KjMol: 651, ie2KjMol: 1414, e0M2ToMV: -1.18, note: 'High enthalpy of atomization (3d³ 4s²).' },
  { z: 24, symbol: 'Cr', name: 'Chromium', metallicRadiusPm: 129, m2IonicRadiusPm: 80, atomizationKjMol: 397, meltingPointK: 2180, densityGCm3: 7.15, ie1KjMol: 653, ie2KjMol: 1592, e0M2ToMV: -0.91, note: 'High IE₂ (removing from half-filled 3d⁵); BCC lattice.' },
  { z: 25, symbol: 'Mn', name: 'Manganese', metallicRadiusPm: 137, m2IonicRadiusPm: 83, atomizationKjMol: 281, meltingPointK: 1519, densityGCm3: 7.44, ie1KjMol: 717, ie2KjMol: 1509, e0M2ToMV: -1.18, note: 'Dip in mp and ΔaH: stable 3d⁵ weakens metallic delocalization; complex crystal structure.' },
  { z: 26, symbol: 'Fe', name: 'Iron', metallicRadiusPm: 126, m2IonicRadiusPm: 78, atomizationKjMol: 416, meltingPointK: 1811, densityGCm3: 7.87, ie1KjMol: 762, ie2KjMol: 1562, e0M2ToMV: -0.44, note: 'Ferromagnetic bulk metal; ΔaH rises after Mn.' },
  { z: 27, symbol: 'Co', name: 'Cobalt', metallicRadiusPm: 125, m2IonicRadiusPm: 74.5, atomizationKjMol: 425, meltingPointK: 1768, densityGCm3: 8.86, ie1KjMol: 760, ie2KjMol: 1648, e0M2ToMV: -0.28, note: 'Dense HCP/FCC cobalt metal.' },
  { z: 28, symbol: 'Ni', name: 'Nickel', metallicRadiusPm: 125, m2IonicRadiusPm: 69, atomizationKjMol: 430, meltingPointK: 1728, densityGCm3: 8.91, ie1KjMol: 737, ie2KjMol: 1753, e0M2ToMV: -0.25, note: 'High Δ_hyd H makes E°(Ni²⁺/Ni) less positive than expected from IE.' },
  { z: 29, symbol: 'Cu', name: 'Copper', metallicRadiusPm: 128, m2IonicRadiusPm: 73, atomizationKjMol: 338, meltingPointK: 1358, densityGCm3: 8.96, ie1KjMol: 745, ie2KjMol: 1958, e0M2ToMV: 0.34, note: 'Positive E° (+0.34 V): high ΔaH + very high IE₂ (3d¹⁰) are NOT offset by hydration!' },
  { z: 30, symbol: 'Zn', name: 'Zinc', metallicRadiusPm: 137, m2IonicRadiusPm: 74, atomizationKjMol: 130, meltingPointK: 693, densityGCm3: 7.14, ie1KjMol: 906, ie2KjMol: 1733, e0M2ToMV: -0.76, note: 'Filled 3d¹⁰ gives weak metallic bonding -> very low ΔaH (130 kJ/mol) and mp (693 K)!' },
];

export const CONGENERS_4D_5D_COMPARE = [
  { label: 'Group 4: Zr vs Hf', el4d: 'Zr', r4dPm: 160, ion4d: 'Zr⁴⁺ (72 pm)', el5d: 'Hf', r5dPm: 159, ion5d: 'Hf⁴⁺ (71 pm)', note: 'Metallic radii (160 vs 159 pm) and CN=6 +4 ionic radii (72 vs 71 pm) are nearly identical due to lanthanoid contraction.' },
  { label: 'Group 5: Nb vs Ta', el4d: 'Nb', r4dPm: 146, ion4d: 'Nb⁵⁺ (64 pm)', el5d: 'Ta', r5dPm: 146, ion5d: 'Ta⁵⁺ (64 pm)', note: 'Virtual size twin pair despite 32 extra protons and an extra 6s shell!' },
  { label: 'Group 6: Mo vs W', el4d: 'Mo', r4dPm: 139, ion4d: 'Mo⁶⁺ (59 pm)', el5d: 'W', r5dPm: 139, ion5d: 'W⁶⁺ (60 pm)', note: 'Nearly identical sizes cause 5d W to have ~2× the density of Mo (19.3 vs 10.2 g/cm³).' },
];

// ─── 5. COLOUR & ELECTRONIC TRANSITION ENGINE ───────────────────────────────────
export interface ColouredSpeciesRecord {
  id: string;
  species: string;
  metal: string;
  oxState: number;
  dCount: number;
  representativeColour: string;
  swatchHex: string;
  environment: string;
  mechanism: 'd-d transition' | 'Charge Transfer (LMCT)' | 'No d-d transition (d⁰/d¹⁰)';
  lambdaApproxNm: number | null;
  explanation: string;
}

export const TRANSITION_COLOUR_CATALOG: ColouredSpeciesRecord[] = [
  { id: 'Sc3+', species: '[Sc(H₂O)₆]³⁺', metal: 'Sc', oxState: 3, dCount: 0, representativeColour: 'Colourless', swatchHex: '#e2e8f0', environment: 'Aqueous solution', mechanism: 'No d-d transition (d⁰/d¹⁰)', lambdaApproxNm: null, explanation: 'Zero 3d electrons -> no d–d excitation possible.' },
  { id: 'Ti3+', species: '[Ti(H₂O)₆]³⁺', metal: 'Ti', oxState: 3, dCount: 1, representativeColour: 'Violet / Purple', swatchHex: '#9333ea', environment: 'Aqueous solution', mechanism: 'd-d transition', lambdaApproxNm: 500, explanation: 'Single t2g¹ electron absorbs ~500 nm green-yellow light to enter eg¹, transmitting violet.' },
  { id: 'V3+', species: '[V(H₂O)₆]³⁺', metal: 'V', oxState: 3, dCount: 2, representativeColour: 'Green', swatchHex: '#16a34a', environment: 'Aqueous solution', mechanism: 'd-d transition', lambdaApproxNm: 580, explanation: 'Two 3d electrons undergo spin-allowed d–d transitions in octahedral water.' },
  { id: 'Cr3+', species: '[Cr(H₂O)₆]³⁺', metal: 'Cr', oxState: 3, dCount: 3, representativeColour: 'Violet (or Green with Cl⁻)', swatchHex: '#7c3aed', environment: 'Pure H₂O (or green chloro complex)', mechanism: 'd-d transition', lambdaApproxNm: 575, explanation: 'Ligand identity shifts Δ_oct: water complex looks violet while [CrCl₂(H₂O)₄]⁺ looks green!' },
  { id: 'Mn2+', species: '[Mn(H₂O)₆]²⁺', metal: 'Mn', oxState: 2, dCount: 5, representativeColour: 'Very pale pink', swatchHex: '#fbcfe8', environment: 'Aqueous solution', mechanism: 'd-d transition', lambdaApproxNm: 530, explanation: 'High-spin d⁵: ALL d–d excitations require flipping a spin (spin-forbidden) -> ultra-weak pale pink!' },
  { id: 'Fe2+', species: '[Fe(H₂O)₆]²⁺', metal: 'Fe', oxState: 2, dCount: 6, representativeColour: 'Pale green', swatchHex: '#86efac', environment: 'Aqueous solution', mechanism: 'd-d transition', lambdaApproxNm: 960, explanation: 'Weak NIR/red tail absorption gives aqueous Fe²⁺ its characteristic pale green hue.' },
  { id: 'Fe3+', species: '[Fe(H₂O)₆]³⁺ / hydrolyzed', metal: 'Fe', oxState: 3, dCount: 5, representativeColour: 'Yellow to brown (aq)', swatchHex: '#d97706', environment: 'Unacidified aqueous Fe³⁺', mechanism: 'Charge Transfer (LMCT)', lambdaApproxNm: 410, explanation: 'Strictly [Fe(H₂O)₆]³⁺ is nearly colourless/pale violet, but hydrolysis forms hydroxo complexes with strong LMCT yellow-brown colour.' },
  { id: 'Co2+', species: '[Co(H₂O)₆]²⁺', metal: 'Co', oxState: 2, dCount: 7, representativeColour: 'Pink (Blue in Cl⁻)', swatchHex: '#f472b6', environment: 'Aqueous solution', mechanism: 'd-d transition', lambdaApproxNm: 515, explanation: 'Octahedral Co²⁺(aq) is pink; tetrahedral [CoCl₄]²⁻ turns deep blue because tetrahedral Δ_t < Δ_o!' },
  { id: 'Ni2+', species: '[Ni(H₂O)₆]²⁺', metal: 'Ni', oxState: 2, dCount: 8, representativeColour: 'Green', swatchHex: '#22c55e', environment: 'Aqueous solution', mechanism: 'd-d transition', lambdaApproxNm: 690, explanation: 'Absorbs in red and violet windows, transmitting green light cleanly.' },
  { id: 'Cu2+', species: '[Cu(H₂O)₆]²⁺', metal: 'Cu', oxState: 2, dCount: 9, representativeColour: 'Blue', swatchHex: '#2563eb', environment: 'Aqueous solution', mechanism: 'd-d transition', lambdaApproxNm: 790, explanation: 'd⁹ single-hole transition absorbs orange-red light, leaving vivid cyan-blue.' },
  { id: 'Zn2+', species: '[Zn(H₂O)₆]²⁺ / Cu⁺', metal: 'Zn', oxState: 2, dCount: 10, representativeColour: 'Colourless', swatchHex: '#e2e8f0', environment: 'Aqueous solution', mechanism: 'No d-d transition (d⁰/d¹⁰)', lambdaApproxNm: null, explanation: 'Completely filled d¹⁰ leaves no empty d orbital for d–d promotion.' },
  { id: 'CrO4_2-', species: 'CrO₄²⁻', metal: 'Cr', oxState: 6, dCount: 0, representativeColour: 'Bright Yellow', swatchHex: '#eab308', environment: 'Alkaline aqueous', mechanism: 'Charge Transfer (LMCT)', lambdaApproxNm: 373, explanation: 'Formal d⁰ Cr(VI)! Intense colour arises from Oxygen(2p) → Chromium(3d) Ligand-to-Metal Charge Transfer.' },
  { id: 'Cr2O7_2-', species: 'Cr₂O₇²⁻', metal: 'Cr', oxState: 6, dCount: 0, representativeColour: 'Deep Orange', swatchHex: '#f97316', environment: 'Acidic aqueous', mechanism: 'Charge Transfer (LMCT)', lambdaApproxNm: 440, explanation: 'Bridged tetrahedral d⁰ Cr(VI) shifts LMCT absorption slightly into blue-violet -> orange solution.' },
  { id: 'MnO4_2-', species: 'MnO₄²⁻', metal: 'Mn', oxState: 6, dCount: 1, representativeColour: 'Dark Green', swatchHex: '#15803d', environment: 'Strongly alkaline aqueous', mechanism: 'Charge Transfer (LMCT)', lambdaApproxNm: 606, explanation: 'Formal d¹ tetrahedral manganate ion exhibits strong LMCT + d–d bands yielding dark green.' },
  { id: 'MnO4_-', species: 'MnO₄⁻', metal: 'Mn', oxState: 7, dCount: 0, representativeColour: 'Deep Purple', swatchHex: '#a21caf', environment: 'Aqueous solution', mechanism: 'Charge Transfer (LMCT)', lambdaApproxNm: 525, explanation: 'MANDATORY EXCEPTION: Mn(VII) is formal d⁰, yet dipole-allowed O(2p) → Mn(3d) LMCT makes it intensely purple!' },
];

export function photonEnergyFromWavelengthNm(lambdaNm: number): {
  valid: boolean;
  error?: string;
  energyKjMol: number;
  energyEv: number;
  frequencyThz: number;
  absorbedHueLabel: string;
} {
  if (!Number.isFinite(lambdaNm) || lambdaNm <= 0) {
    return { valid: false, error: 'Wavelength must be positive.', energyKjMol: NaN, energyEv: NaN, frequencyThz: NaN, absorbedHueLabel: 'Invalid' };
  }
  const energyKjMol = 119626.6 / lambdaNm; // N_A * h * c in kJ·nm/mol
  const energyEv = 1239.842 / lambdaNm;
  const frequencyThz = 299792.458 / lambdaNm;
  let absorbedHueLabel = 'UV / Invisible';
  if (lambdaNm >= 380 && lambdaNm < 450) absorbedHueLabel = 'Violet (Transmits Yellow)';
  else if (lambdaNm >= 450 && lambdaNm < 495) absorbedHueLabel = 'Blue (Transmits Orange)';
  else if (lambdaNm >= 495 && lambdaNm < 570) absorbedHueLabel = 'Green (Transmits Purple/Red)';
  else if (lambdaNm >= 570 && lambdaNm < 590) absorbedHueLabel = 'Yellow (Transmits Violet/Blue)';
  else if (lambdaNm >= 590 && lambdaNm < 620) absorbedHueLabel = 'Orange (Transmits Blue)';
  else if (lambdaNm >= 620 && lambdaNm <= 750) absorbedHueLabel = 'Red (Transmits Green/Cyan)';
  else if (lambdaNm > 750) absorbedHueLabel = 'Near-IR';
  return { valid: true, energyKjMol, energyEv, frequencyThz, absorbedHueLabel };
}

// ─── 6. OXIDATION STATE, EQUIVALENT MASS & CONSERVED REDOX TEMPLATES ───────────
export interface SpeciesCoeff {
  formula: string;
  coeff: number;
  charge: number; // charge per formula unit
  atoms: Record<string, number>; // atom counts per formula unit
}

export interface RedoxReactionTemplate {
  id: string;
  title: string;
  category: 'equilibrium' | 'dichromate' | 'permanganate' | 'disproportionation';
  medium: 'Acidic' | 'Neutral / Mildly Alkaline' | 'Strongly Alkaline' | 'Aqueous';
  equationLatex: string;
  oxHalfLatex: string;
  redHalfLatex: string;
  electronsTransferred: number;
  oxChangeText: string;
  colourShiftText: string;
  interpretation: string;
  reactants: SpeciesCoeff[];
  products: SpeciesCoeff[];
}

export const REDOX_TEMPLATES: RedoxReactionTemplate[] = [
  {
    id: 'chromate_dichromate_eq',
    title: 'Chromate–Dichromate pH Equilibrium',
    category: 'equilibrium',
    medium: 'Aqueous',
    equationLatex: String.raw`2\text{CrO}_4^{2-} + 2\text{H}^+ \rightleftharpoons \text{Cr}_2\text{O}_7^{2-} + \text{H}_2\text{O}`,
    oxHalfLatex: String.raw`\text{No oxidation: } \text{Cr remains }+6`,
    redHalfLatex: String.raw`\text{No reduction: acid–base condensation}`,
    electronsTransferred: 0,
    oxChangeText: 'Cr(+6) → Cr(+6) (Not a redox reaction)',
    colourShiftText: 'Yellow (CrO₄²⁻) ⇌ Orange (Cr₂O₇²⁻)',
    interpretation: 'Adding H⁺ shifts equilibrium right toward dichromate (orange); adding OH⁻ removes H⁺ and shifts left toward chromate (yellow).',
    reactants: [
      { formula: 'CrO₄²⁻', coeff: 2, charge: -2, atoms: { Cr: 1, O: 4 } },
      { formula: 'H⁺', coeff: 2, charge: 1, atoms: { H: 1 } },
    ],
    products: [
      { formula: 'Cr₂O₇²⁻', coeff: 1, charge: -2, atoms: { Cr: 2, O: 7 } },
      { formula: 'H₂O', coeff: 1, charge: 0, atoms: { H: 2, O: 1 } },
    ],
  },
  {
    id: 'dichromate_half_acidic',
    title: 'Acidic Dichromate Reduction Half-Reaction',
    category: 'dichromate',
    medium: 'Acidic',
    equationLatex: String.raw`\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}`,
    oxHalfLatex: String.raw`\text{Half-reaction only (accepts }6e^-\text{)}`,
    redHalfLatex: String.raw`\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}`,
    electronsTransferred: 6,
    oxChangeText: 'Cr(+6) → Cr(+3) × 2 atoms (n = 6 e⁻)',
    colourShiftText: 'Orange (Cr₂O₇²⁻) → Green (Cr³⁺ aq)',
    interpretation: 'Used for K₂Cr₂O₇ equivalent mass: M/6 = 294/6 = 49 g/eq.',
    reactants: [
      { formula: 'Cr₂O₇²⁻', coeff: 1, charge: -2, atoms: { Cr: 2, O: 7 } },
      { formula: 'H⁺', coeff: 14, charge: 1, atoms: { H: 1 } },
      { formula: 'e⁻', coeff: 6, charge: -1, atoms: {} },
    ],
    products: [
      { formula: 'Cr³⁺', coeff: 2, charge: 3, atoms: { Cr: 1 } },
      { formula: 'H₂O', coeff: 7, charge: 0, atoms: { H: 2, O: 1 } },
    ],
  },
  {
    id: 'dichromate_fe2',
    title: 'Dichromate Oxidation of Fe²⁺ in Acid',
    category: 'dichromate',
    medium: 'Acidic',
    equationLatex: String.raw`\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6\text{Fe}^{2+} \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O} + 6\text{Fe}^{3+}`,
    oxHalfLatex: String.raw`6\text{Fe}^{2+} \longrightarrow 6\text{Fe}^{3+} + 6e^-`,
    redHalfLatex: String.raw`\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}`,
    electronsTransferred: 6,
    oxChangeText: 'Cr(+6 → +3); Fe(+2 → +3)',
    colourShiftText: 'Orange → Green Cr³⁺ / Yellow-brown Fe³⁺',
    interpretation: '1 mole of K₂Cr₂O₇ oxidizes exactly 6 moles of Fe²⁺ (1:6 stoichiometry).',
    reactants: [
      { formula: 'Cr₂O₇²⁻', coeff: 1, charge: -2, atoms: { Cr: 2, O: 7 } },
      { formula: 'H⁺', coeff: 14, charge: 1, atoms: { H: 1 } },
      { formula: 'Fe²⁺', coeff: 6, charge: 2, atoms: { Fe: 1 } },
    ],
    products: [
      { formula: 'Cr³⁺', coeff: 2, charge: 3, atoms: { Cr: 1 } },
      { formula: 'H₂O', coeff: 7, charge: 0, atoms: { H: 2, O: 1 } },
      { formula: 'Fe³⁺', coeff: 6, charge: 3, atoms: { Fe: 1 } },
    ],
  },
  {
    id: 'dichromate_iodide',
    title: 'Dichromate Oxidation of Iodide (I⁻ → I₂)',
    category: 'dichromate',
    medium: 'Acidic',
    equationLatex: String.raw`\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6\text{I}^- \longrightarrow 2\text{Cr}^{3+} + 3\text{I}_2 + 7\text{H}_2\text{O}`,
    oxHalfLatex: String.raw`6\text{I}^- \longrightarrow 3\text{I}_2 + 6e^-`,
    redHalfLatex: String.raw`\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}`,
    electronsTransferred: 6,
    oxChangeText: 'Cr(+6 → +3); I(−1 → 0)',
    colourShiftText: 'Orange → Green + Brown I₂',
    interpretation: 'Releases 3 moles of I₂ per mole of dichromate.',
    reactants: [
      { formula: 'Cr₂O₇²⁻', coeff: 1, charge: -2, atoms: { Cr: 2, O: 7 } },
      { formula: 'H⁺', coeff: 14, charge: 1, atoms: { H: 1 } },
      { formula: 'I⁻', coeff: 6, charge: -1, atoms: { I: 1 } },
    ],
    products: [
      { formula: 'Cr³⁺', coeff: 2, charge: 3, atoms: { Cr: 1 } },
      { formula: 'I₂', coeff: 3, charge: 0, atoms: { I: 2 } },
      { formula: 'H₂O', coeff: 7, charge: 0, atoms: { H: 2, O: 1 } },
    ],
  },
  {
    id: 'manganate_disproportionation',
    title: 'Manganate(VI) Acidic Disproportionation',
    category: 'disproportionation',
    medium: 'Acidic',
    equationLatex: String.raw`3\text{MnO}_4^{2-} + 4\text{H}^+ \longrightarrow 2\text{MnO}_4^- + \text{MnO}_2 + 2\text{H}_2\text{O}`,
    oxHalfLatex: String.raw`2\text{MnO}_4^{2-} \longrightarrow 2\text{MnO}_4^- + 2e^-`,
    redHalfLatex: String.raw`\text{MnO}_4^{2-} + 4\text{H}^+ + 2e^- \longrightarrow \text{MnO}_2 + 2\text{H}_2\text{O}`,
    electronsTransferred: 2,
    oxChangeText: 'Mn(+6) both oxidized (+7) and reduced (+4)',
    colourShiftText: 'Dark Green → Purple + Brown ppt',
    interpretation: 'Manganate(VI) is only stable in strong alkali; acidifying triggers rapid disproportionation.',
    reactants: [
      { formula: 'MnO₄²⁻', coeff: 3, charge: -2, atoms: { Mn: 1, O: 4 } },
      { formula: 'H⁺', coeff: 4, charge: 1, atoms: { H: 1 } },
    ],
    products: [
      { formula: 'MnO₄⁻', coeff: 2, charge: -1, atoms: { Mn: 1, O: 4 } },
      { formula: 'MnO₂', coeff: 1, charge: 0, atoms: { Mn: 1, O: 2 } },
      { formula: 'H₂O', coeff: 2, charge: 0, atoms: { H: 2, O: 1 } },
    ],
  },
  {
    id: 'permanganate_acidic_half',
    title: 'Permanganate Reduction in Acidic Medium',
    category: 'permanganate',
    medium: 'Acidic',
    equationLatex: String.raw`\text{MnO}_4^- + 8\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}`,
    oxHalfLatex: String.raw`\text{Half-reaction only (gains }5e^-\text{)}`,
    redHalfLatex: String.raw`\text{MnO}_4^- + 8\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}`,
    electronsTransferred: 5,
    oxChangeText: 'Mn(+7) → Mn(+2) (n = 5)',
    colourShiftText: 'Deep Purple → Very pale pink (practically colourless)',
    interpretation: 'Equivalent mass E = 158/5 = 31.6 g/eq.',
    reactants: [
      { formula: 'MnO₄⁻', coeff: 1, charge: -1, atoms: { Mn: 1, O: 4 } },
      { formula: 'H⁺', coeff: 8, charge: 1, atoms: { H: 1 } },
      { formula: 'e⁻', coeff: 5, charge: -1, atoms: {} },
    ],
    products: [
      { formula: 'Mn²⁺', coeff: 1, charge: 2, atoms: { Mn: 1 } },
      { formula: 'H₂O', coeff: 4, charge: 0, atoms: { H: 2, O: 1 } },
    ],
  },
  {
    id: 'permanganate_neutral_half',
    title: 'Permanganate Reduction in Neutral / Mild Alkali',
    category: 'permanganate',
    medium: 'Neutral / Mildly Alkaline',
    equationLatex: String.raw`\text{MnO}_4^- + 2\text{H}_2\text{O} + 3e^- \longrightarrow \text{MnO}_2 + 4\text{OH}^-`,
    oxHalfLatex: String.raw`\text{Half-reaction only (gains }3e^-\text{)}`,
    redHalfLatex: String.raw`\text{MnO}_4^- + 2\text{H}_2\text{O} + 3e^- \longrightarrow \text{MnO}_2 + 4\text{OH}^-`,
    electronsTransferred: 3,
    oxChangeText: 'Mn(+7) → Mn(+4) (n = 3)',
    colourShiftText: 'Deep Purple → Brown MnO₂ precipitate',
    interpretation: 'Equivalent mass E = 158/3 ≈ 52.67 g/eq.',
    reactants: [
      { formula: 'MnO₄⁻', coeff: 1, charge: -1, atoms: { Mn: 1, O: 4 } },
      { formula: 'H₂O', coeff: 2, charge: 0, atoms: { H: 2, O: 1 } },
      { formula: 'e⁻', coeff: 3, charge: -1, atoms: {} },
    ],
    products: [
      { formula: 'MnO₂', coeff: 1, charge: 0, atoms: { Mn: 1, O: 2 } },
      { formula: 'OH⁻', coeff: 4, charge: -1, atoms: { O: 1, H: 1 } },
    ],
  },
  {
    id: 'permanganate_alkaline_half',
    title: 'Permanganate Reduction in Strong Alkali',
    category: 'permanganate',
    medium: 'Strongly Alkaline',
    equationLatex: String.raw`\text{MnO}_4^- + e^- \longrightarrow \text{MnO}_4^{2-}`,
    oxHalfLatex: String.raw`\text{Half-reaction only (gains }1e^-\text{)}`,
    redHalfLatex: String.raw`\text{MnO}_4^- + e^- \longrightarrow \text{MnO}_4^{2-}`,
    electronsTransferred: 1,
    oxChangeText: 'Mn(+7) → Mn(+6) (n = 1)',
    colourShiftText: 'Deep Purple → Dark Green',
    interpretation: 'Equivalent mass E = 158/1 = 158 g/eq (dependent on reducing agent strength & conditions).',
    reactants: [
      { formula: 'MnO₄⁻', coeff: 1, charge: -1, atoms: { Mn: 1, O: 4 } },
      { formula: 'e⁻', coeff: 1, charge: -1, atoms: {} },
    ],
    products: [{ formula: 'MnO₄²⁻', coeff: 1, charge: -2, atoms: { Mn: 1, O: 4 } }],
  },
  {
    id: 'permanganate_fe2_acidic',
    title: 'Permanganate Oxidation of Fe²⁺ in Acid',
    category: 'permanganate',
    medium: 'Acidic',
    equationLatex: String.raw`\text{MnO}_4^- + 8\text{H}^+ + 5\text{Fe}^{2+} \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O} + 5\text{Fe}^{3+}`,
    oxHalfLatex: String.raw`5\text{Fe}^{2+} \longrightarrow 5\text{Fe}^{3+} + 5e^-`,
    redHalfLatex: String.raw`\text{MnO}_4^- + 8\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}`,
    electronsTransferred: 5,
    oxChangeText: 'Mn(+7 → +2); Fe(+2 → +3)',
    colourShiftText: 'Purple (decolorized at stoichiometry) → Faint pink',
    interpretation: '1 mole of MnO₄⁻ oxidizes 5 moles of Fe²⁺ cleanly.',
    reactants: [
      { formula: 'MnO₄⁻', coeff: 1, charge: -1, atoms: { Mn: 1, O: 4 } },
      { formula: 'H⁺', coeff: 8, charge: 1, atoms: { H: 1 } },
      { formula: 'Fe²⁺', coeff: 5, charge: 2, atoms: { Fe: 1 } },
    ],
    products: [
      { formula: 'Mn²⁺', coeff: 1, charge: 2, atoms: { Mn: 1 } },
      { formula: 'H₂O', coeff: 4, charge: 0, atoms: { H: 2, O: 1 } },
      { formula: 'Fe³⁺', coeff: 5, charge: 3, atoms: { Fe: 1 } },
    ],
  },
  {
    id: 'permanganate_oxalate_acidic',
    title: 'Permanganate Oxidation of Oxalate (C₂O₄²⁻ → CO₂)',
    category: 'permanganate',
    medium: 'Acidic',
    equationLatex: String.raw`2\text{MnO}_4^- + 16\text{H}^+ + 5\text{C}_2\text{O}_4^{2-} \longrightarrow 2\text{Mn}^{2+} + 8\text{H}_2\text{O} + 10\text{CO}_2`,
    oxHalfLatex: String.raw`5\text{C}_2\text{O}_4^{2-} \longrightarrow 10\text{CO}_2 + 10e^-`,
    redHalfLatex: String.raw`2\text{MnO}_4^- + 16\text{H}^+ + 10e^- \longrightarrow 2\text{Mn}^{2+} + 8\text{H}_2\text{O}`,
    electronsTransferred: 10,
    oxChangeText: 'Mn(+7 → +2) × 2; C(+3 → +4) × 10',
    colourShiftText: 'Purple → Decolorized (autocatalyzed by Mn²⁺)',
    interpretation: '2 moles of KMnO₄ oxidize 5 moles of oxalate ion (total 10 e⁻ transferred).',
    reactants: [
      { formula: 'MnO₄⁻', coeff: 2, charge: -1, atoms: { Mn: 1, O: 4 } },
      { formula: 'H⁺', coeff: 16, charge: 1, atoms: { H: 1 } },
      { formula: 'C₂O₄²⁻', coeff: 5, charge: -2, atoms: { C: 2, O: 4 } },
    ],
    products: [
      { formula: 'Mn²⁺', coeff: 2, charge: 2, atoms: { Mn: 1 } },
      { formula: 'H₂O', coeff: 8, charge: 0, atoms: { H: 2, O: 1 } },
      { formula: 'CO₂', coeff: 10, charge: 0, atoms: { C: 1, O: 2 } },
    ],
  },
  {
    id: 'cu1_disproportionation',
    title: 'Aqueous Copper(I) Disproportionation',
    category: 'disproportionation',
    medium: 'Aqueous',
    equationLatex: String.raw`2\text{Cu}^+(aq) \longrightarrow \text{Cu}^{2+}(aq) + \text{Cu}(s)`,
    oxHalfLatex: String.raw`\text{Cu}^+(aq) \longrightarrow \text{Cu}^{2+}(aq) + e^-`,
    redHalfLatex: String.raw`\text{Cu}^+(aq) + e^- \longrightarrow \text{Cu}(s)`,
    electronsTransferred: 1,
    oxChangeText: 'Cu(+1) → Cu(+2) & Cu(0)',
    colourShiftText: 'Colourless → Blue solution + Copper solid',
    interpretation: 'Large exothermic hydration enthalpy of compact Cu²⁺ drives aqueous Cu⁺ disproportionation.',
    reactants: [{ formula: 'Cu⁺', coeff: 2, charge: 1, atoms: { Cu: 1 } }],
    products: [
      { formula: 'Cu²⁺', coeff: 1, charge: 2, atoms: { Cu: 1 } },
      { formula: 'Cu', coeff: 1, charge: 0, atoms: { Cu: 1 } },
    ],
  },
];

export function verifyReactionConservation(rxn: RedoxReactionTemplate): {
  atomConserved: boolean;
  chargeConserved: boolean;
  reactantCharge: number;
  productCharge: number;
  reactantAtoms: Record<string, number>;
  productAtoms: Record<string, number>;
} {
  const sumSide = (side: SpeciesCoeff[]) => {
    const atoms: Record<string, number> = {};
    let charge = 0;
    for (const sp of side) {
      charge += sp.coeff * sp.charge;
      for (const [el, cnt] of Object.entries(sp.atoms)) {
        atoms[el] = (atoms[el] ?? 0) + sp.coeff * cnt;
      }
    }
    return { atoms, charge };
  };
  const lhs = sumSide(rxn.reactants);
  const rhs = sumSide(rxn.products);

  const allKeys = new Set([...Object.keys(lhs.atoms), ...Object.keys(rhs.atoms)]);
  let atomConserved = true;
  for (const k of allKeys) {
    if ((lhs.atoms[k] ?? 0) !== (rhs.atoms[k] ?? 0)) {
      atomConserved = false;
      break;
    }
  }
  return {
    atomConserved,
    chargeConserved: lhs.charge === rhs.charge,
    reactantCharge: lhs.charge,
    productCharge: rhs.charge,
    reactantAtoms: lhs.atoms,
    productAtoms: rhs.atoms,
  };
}

export function computeEquivalentMass(
  molarMassGmol: number,
  nFactor: number
): { valid: boolean; error?: string; equivalentMass: number } {
  if (!Number.isFinite(molarMassGmol) || molarMassGmol <= 0) {
    return { valid: false, error: 'Molar mass must be positive.', equivalentMass: NaN };
  }
  if (!Number.isFinite(nFactor) || nFactor <= 0) {
    return { valid: false, error: 'Electron-equivalent factor n must be positive.', equivalentMass: NaN };
  }
  return { valid: true, equivalentMass: molarMassGmol / nFactor };
}

export const OXIDATION_STATE_REGISTRY: Record<string, { metal: string; oxState: number; dFormal: number; formula: string }> = {
  CrO: { metal: 'Cr', oxState: 2, dFormal: 4, formula: 'CrO' },
  Cr2O3: { metal: 'Cr', oxState: 3, dFormal: 3, formula: 'Cr₂O₃' },
  CrO3: { metal: 'Cr', oxState: 6, dFormal: 0, formula: 'CrO₃' },
  'CrO4^2-': { metal: 'Cr', oxState: 6, dFormal: 0, formula: 'CrO₄²⁻' },
  'Cr2O7^2-': { metal: 'Cr', oxState: 6, dFormal: 0, formula: 'Cr₂O₇²⁻' },
  MnO2: { metal: 'Mn', oxState: 4, dFormal: 3, formula: 'MnO₂' },
  'MnO4^2-': { metal: 'Mn', oxState: 6, dFormal: 1, formula: 'MnO₄²⁻' },
  'MnO4^-': { metal: 'Mn', oxState: 7, dFormal: 0, formula: 'MnO₄⁻' },
  Fe2O3: { metal: 'Fe', oxState: 3, dFormal: 5, formula: 'Fe₂O₃' },
  V2O5: { metal: 'V', oxState: 5, dFormal: 0, formula: 'V₂O₅' },
};

// ─── 7. LANTHANOIDS & ACTINOIDS (SHANNON CN=6 IONIC RADII) ────────────────────
export interface LanthanoidRecord {
  z: number;
  symbol: string;
  name: string;
  neutralConfig: string;
  ln3Config: string;
  fCountLn3: number;
  ln3RadiusPmCN6: number; // Shannon (1976) effective ionic radius (pm, CN=6)
  commonOxStates: number[];
  specialNote: string;
}

export const LANTHANOID_SERIES: LanthanoidRecord[] = [
  { z: 57, symbol: 'La', name: 'Lanthanum', neutralConfig: '[Xe] 5d¹ 6s²', ln3Config: '[Xe] 4f⁰', fCountLn3: 0, ln3RadiusPmCN6: 103.2, commonOxStates: [3], specialNote: 'f⁰ reference; basic hydroxide La(OH)₃ is strongest among lanthanoids.' },
  { z: 58, symbol: 'Ce', name: 'Cerium', neutralConfig: '[Xe] 4f¹ 5d¹ 6s²', ln3Config: '[Xe] 4f¹', fCountLn3: 1, ln3RadiusPmCN6: 101.0, commonOxStates: [3, 4], specialNote: 'Forms Ce⁴⁺ (4f⁰), a strong oxidizing agent (E° = +1.74 V).' },
  { z: 59, symbol: 'Pr', name: 'Praseodymium', neutralConfig: '[Xe] 4f³ 6s²', ln3Config: '[Xe] 4f²', fCountLn3: 2, ln3RadiusPmCN6: 99.0, commonOxStates: [3, 4], specialNote: 'Green salts; 4+ only in solid oxides like PrO₂.' },
  { z: 60, symbol: 'Nd', name: 'Neodymium', neutralConfig: '[Xe] 4f⁴ 6s²', ln3Config: '[Xe] 4f³', fCountLn3: 3, ln3RadiusPmCN6: 98.3, commonOxStates: [3], specialNote: 'Core of high-strength Nd₂Fe₁₄B magnets and Nd:YAG lasers.' },
  { z: 61, symbol: 'Pm', name: 'Promethium', neutralConfig: '[Xe] 4f⁵ 6s²', ln3Config: '[Xe] 4f⁴', fCountLn3: 4, ln3RadiusPmCN6: 97.0, commonOxStates: [3], specialNote: 'Only synthetic radioactive lanthanoid.' },
  { z: 62, symbol: 'Sm', name: 'Samarium', neutralConfig: '[Xe] 4f⁶ 6s²', ln3Config: '[Xe] 4f⁵', fCountLn3: 5, ln3RadiusPmCN6: 95.8, commonOxStates: [2, 3], specialNote: 'Sm²⁺ is a mild one-electron organic reductant (SmI₂).' },
  { z: 63, symbol: 'Eu', name: 'Europium', neutralConfig: '[Xe] 4f⁷ 6s²', ln3Config: '[Xe] 4f⁶', fCountLn3: 6, ln3RadiusPmCN6: 94.7, commonOxStates: [2, 3], specialNote: 'Eu²⁺ attains half-filled 4f⁷ -> strongly reducing yet well-known +2 ion.' },
  { z: 64, symbol: 'Gd', name: 'Gadolinium', neutralConfig: '[Xe] 4f⁷ 5d¹ 6s²', ln3Config: '[Xe] 4f⁷', fCountLn3: 7, ln3RadiusPmCN6: 93.8, commonOxStates: [3], specialNote: '5d¹ exception keeps half-filled 4f⁷; Gd³⁺ has 7 unpaired e⁻ (MRI chelate ligands).' },
  { z: 65, symbol: 'Tb', name: 'Terbium', neutralConfig: '[Xe] 4f⁹ 6s²', ln3Config: '[Xe] 4f⁸', fCountLn3: 8, ln3RadiusPmCN6: 92.3, commonOxStates: [3, 4], specialNote: 'Tb⁴⁺ achieves half-filled 4f⁷ (strong solid-state oxidant).' },
  { z: 66, symbol: 'Dy', name: 'Dysprosium', neutralConfig: '[Xe] 4f¹⁰ 6s²', ln3Config: '[Xe] 4f⁹', fCountLn3: 9, ln3RadiusPmCN6: 91.2, commonOxStates: [3], specialNote: 'Enhances high-temperature coercivity in NdFeB magnets.' },
  { z: 67, symbol: 'Ho', name: 'Holmium', neutralConfig: '[Xe] 4f¹¹ 6s²', ln3Config: '[Xe] 4f¹⁰', fCountLn3: 10, ln3RadiusPmCN6: 90.1, commonOxStates: [3], specialNote: 'Very high effective magnetic moment (spin + large orbital L).' },
  { z: 68, symbol: 'Er', name: 'Erbium', neutralConfig: '[Xe] 4f¹² 6s²', ln3Config: '[Xe] 4f¹¹', fCountLn3: 11, ln3RadiusPmCN6: 89.0, commonOxStates: [3], specialNote: 'Used in optical fiber amplifiers (EDFA).' },
  { z: 69, symbol: 'Tm', name: 'Thulium', neutralConfig: '[Xe] 4f¹³ 6s²', ln3Config: '[Xe] 4f¹²', fCountLn3: 12, ln3RadiusPmCN6: 88.0, commonOxStates: [3], specialNote: 'Late heavy lanthanoid.' },
  { z: 70, symbol: 'Yb', name: 'Ytterbium', neutralConfig: '[Xe] 4f¹⁴ 6s²', ln3Config: '[Xe] 4f¹³', fCountLn3: 13, ln3RadiusPmCN6: 86.8, commonOxStates: [2, 3], specialNote: 'Yb²⁺ attains closed 4f¹⁴ shell.' },
  { z: 71, symbol: 'Lu', name: 'Lutetium', neutralConfig: '[Xe] 4f¹⁴ 5d¹ 6s²', ln3Config: '[Xe] 4f¹⁴', fCountLn3: 14, ln3RadiusPmCN6: 86.1, commonOxStates: [3], specialNote: 'Full 4f¹⁴ completes contraction; Lu(OH)₃ is least basic.' },
];

export interface ActinoidRecord {
  z: number;
  symbol: string;
  name: string;
  neutralConfig: string;
  an3RadiusPmCN6: number | null; // Shannon CN=6 effective ionic radius (pm) where experimentally established
  commonOxStates: number[];
  maxEstablishedOx: number;
  radioactive: true;
  note: string;
}

export const ACTINOID_SERIES: ActinoidRecord[] = [
  { z: 89, symbol: 'Ac', name: 'Actinium', neutralConfig: '[Rn] 6d¹ 7s²', an3RadiusPmCN6: 112.0, commonOxStates: [3], maxEstablishedOx: 3, radioactive: true, note: 'Actinoid anchor; +3 only.' },
  { z: 90, symbol: 'Th', name: 'Thorium', neutralConfig: '[Rn] 6d² 7s²', an3RadiusPmCN6: null, commonOxStates: [4], maxEstablishedOx: 4, radioactive: true, note: 'Predominantly +4 (no 5f electrons in Th⁴⁺); no established Th³⁺ ionic radius at CN=6.' },
  { z: 91, symbol: 'Pa', name: 'Protactinium', neutralConfig: '[Rn] 5f² 6d¹ 7s²', an3RadiusPmCN6: 104.0, commonOxStates: [4, 5], maxEstablishedOx: 5, radioactive: true, note: '+5 dominates in solution.' },
  { z: 92, symbol: 'U', name: 'Uranium', neutralConfig: '[Rn] 5f³ 6d¹ 7s²', an3RadiusPmCN6: 102.5, commonOxStates: [3, 4, 5, 6], maxEstablishedOx: 6, radioactive: true, note: 'Forms linear uranyl UO₂²⁺ (+6); 5f/6d participation.' },
  { z: 93, symbol: 'Np', name: 'Neptunium', neutralConfig: '[Rn] 5f⁴ 6d¹ 7s²', an3RadiusPmCN6: 101.0, commonOxStates: [3, 4, 5, 6, 7], maxEstablishedOx: 7, radioactive: true, note: 'Highest actinoid oxidation states (+7).' },
  { z: 94, symbol: 'Pu', name: 'Plutonium', neutralConfig: '[Rn] 5f⁶ 7s²', an3RadiusPmCN6: 100.0, commonOxStates: [3, 4, 5, 6, 7], maxEstablishedOx: 7, radioactive: true, note: 'Multiple coexisting states (+3 to +6 in solution).' },
  { z: 95, symbol: 'Am', name: 'Americium', neutralConfig: '[Rn] 5f⁷ 7s²', an3RadiusPmCN6: 97.5, commonOxStates: [3, 4, 5, 6], maxEstablishedOx: 6, radioactive: true, note: '+3 begins dominating strongly as 5f contracts.' },
  { z: 96, symbol: 'Cm', name: 'Curium', neutralConfig: '[Rn] 5f⁷ 6d¹ 7s²', an3RadiusPmCN6: 97.0, commonOxStates: [3, 4], maxEstablishedOx: 4, radioactive: true, note: '6d¹ exception retains half-filled 5f⁷ (analogous to Gd).' },
  { z: 97, symbol: 'Bk', name: 'Berkelium', neutralConfig: '[Rn] 5f⁹ 7s²', an3RadiusPmCN6: 96.0, commonOxStates: [3, 4], maxEstablishedOx: 4, radioactive: true, note: 'Bk⁴⁺ stabilizes half-filled 5f⁷.' },
  { z: 98, symbol: 'Cf', name: 'Californium', neutralConfig: '[Rn] 5f¹⁰ 7s²', an3RadiusPmCN6: 95.0, commonOxStates: [2, 3], maxEstablishedOx: 4, radioactive: true, note: 'Predominantly +3.' },
  { z: 99, symbol: 'Es', name: 'Einsteinium', neutralConfig: '[Rn] 5f¹¹ 7s²', an3RadiusPmCN6: null, commonOxStates: [3], maxEstablishedOx: 3, radioactive: true, note: 'Short-lived synthetic actinoid.' },
  { z: 100, symbol: 'Fm', name: 'Fermium', neutralConfig: '[Rn] 5f¹² 7s²', an3RadiusPmCN6: null, commonOxStates: [3], maxEstablishedOx: 3, radioactive: true, note: 'Synthetic.' },
  { z: 101, symbol: 'Md', name: 'Mendelevium', neutralConfig: '[Rn] 5f¹³ 7s²', an3RadiusPmCN6: null, commonOxStates: [2, 3], maxEstablishedOx: 3, radioactive: true, note: 'Also forms +2 in reduction experiments.' },
  { z: 102, symbol: 'No', name: 'Nobelium', neutralConfig: '[Rn] 5f¹⁴ 7s²', an3RadiusPmCN6: null, commonOxStates: [2, 3], maxEstablishedOx: 3, radioactive: true, note: 'Closed 5f¹⁴ makes No²⁺ unusually stable in solution!' },
  { z: 103, symbol: 'Lr', name: 'Lawrencium', neutralConfig: '[Rn] 5f¹⁴ 7s² 7p¹', an3RadiusPmCN6: null, commonOxStates: [3], maxEstablishedOx: 3, radioactive: true, note: 'Relativistic effects place last electron in 7p¹ instead of 6d¹.' },
];

// ─── 8. 3D OXOANION STRUCTURES (REUSING Ch 4 Molecule3DViewport) ─────────────────
export const OXOANION_3D_STRUCTURES: Record<'CrO4_2-' | 'Cr2O7_2-' | 'MnO4_-' | 'MnO4_2-', Molecule3DStructure> = {
  'CrO4_2-': {
    id: 'CrO4_2-',
    formula: 'CrO₄²⁻',
    name: 'Chromate ion (Cr +6, Yellow)',
    vseprClass: 'AB₄ (Tetrahedral)',
    stericNumber: 4,
    bpCount: 4,
    lpCount: 0,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Tetrahedral (109.5°)',
    hybridisationLabel: 'd³s / sp³',
    idealAngles: '109.5°',
    measuredAngles: '109.5° (Cr–O = 166 pm)',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'Cr', symbol: 'Cr', pos: { x: 0, y: 0, z: 0 }, role: 'central' },
      { id: 'O1', symbol: 'O', pos: { x: 0, y: 1.45, z: 0 } },
      { id: 'O2', symbol: 'O', pos: { x: 1.37, y: -0.48, z: 0 } },
      { id: 'O3', symbol: 'O', pos: { x: -0.68, y: -0.48, z: 1.18 } },
      { id: 'O4', symbol: 'O', pos: { x: -0.68, y: -0.48, z: -1.18 } },
    ],
    bonds: [
      { from: 0, to: 1, order: 2 },
      { from: 0, to: 2, order: 2 },
      { from: 0, to: 3, order: 1 },
      { from: 0, to: 4, order: 1 },
    ],
    lonePairs: [],
    repulsionNote: 'Delocalized π bonding makes all 4 Cr–O bonds identical at 166 pm.',
  },
  'Cr2O7_2-': {
    id: 'Cr2O7_2-',
    formula: 'Cr₂O₇²⁻',
    name: 'Dichromate ion (Cr +6, Orange)',
    vseprClass: 'Two corner-shared CrO₄ tetrahedra',
    stericNumber: 4,
    bpCount: 4,
    lpCount: 0,
    electronGeometry: 'Corner-sharing tetrahedra',
    molecularShape: 'Bent Cr–O–Cr bridge (126°)',
    hybridisationLabel: 'Tetrahedral Cr(VI)',
    idealAngles: '109.5° around Cr, ~126° bridge',
    measuredAngles: '126° Cr–O–Cr (bridge 179 pm > terminal 163 pm)',
    dipoleDebye: 0.9,
    atoms: [
      { id: 'O_br', symbol: 'O', pos: { x: 0, y: 0.65, z: 0 }, role: 'central' },
      { id: 'Cr1', symbol: 'Cr', pos: { x: -1.45, y: -0.1, z: 0 } },
      { id: 'Cr2', symbol: 'Cr', pos: { x: 1.45, y: -0.1, z: 0 } },
      { id: 'O1', symbol: 'O', pos: { x: -2.55, y: 0.95, z: 0 } },
      { id: 'O2', symbol: 'O', pos: { x: -1.75, y: -0.95, z: 1.1 } },
      { id: 'O3', symbol: 'O', pos: { x: -1.75, y: -0.95, z: -1.1 } },
      { id: 'O4', symbol: 'O', pos: { x: 2.55, y: 0.95, z: 0 } },
      { id: 'O5', symbol: 'O', pos: { x: 1.75, y: -0.95, z: 1.1 } },
      { id: 'O6', symbol: 'O', pos: { x: 1.75, y: -0.95, z: -1.1 } },
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
      { from: 1, to: 3, order: 2 },
      { from: 1, to: 4, order: 1 },
      { from: 1, to: 5, order: 2 },
      { from: 2, to: 6, order: 2 },
      { from: 2, to: 7, order: 1 },
      { from: 2, to: 8, order: 2 },
    ],
    lonePairs: [],
    repulsionNote: 'Six equivalent terminal Cr–O bonds (163 pm) and two longer Cr–O_bridge bonds (179 pm) meeting at 126°.',
  },
  'MnO4_-': {
    id: 'MnO4_-',
    formula: 'MnO₄⁻',
    name: 'Permanganate ion (Mn +7, Purple)',
    vseprClass: 'AB₄ (Tetrahedral)',
    stericNumber: 4,
    bpCount: 4,
    lpCount: 0,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Tetrahedral (109.5°)',
    hybridisationLabel: 'd³s / sp³',
    idealAngles: '109.5°',
    measuredAngles: '109.5° (Mn–O = 162.9 pm)',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'Mn', symbol: 'Mn', pos: { x: 0, y: 0, z: 0 }, role: 'central' },
      { id: 'O1', symbol: 'O', pos: { x: 0, y: 1.44, z: 0 } },
      { id: 'O2', symbol: 'O', pos: { x: 1.36, y: -0.48, z: 0 } },
      { id: 'O3', symbol: 'O', pos: { x: -0.68, y: -0.48, z: 1.18 } },
      { id: 'O4', symbol: 'O', pos: { x: -0.68, y: -0.48, z: -1.18 } },
    ],
    bonds: [
      { from: 0, to: 1, order: 2 },
      { from: 0, to: 2, order: 2 },
      { from: 0, to: 3, order: 2 },
      { from: 0, to: 4, order: 1 },
    ],
    lonePairs: [],
    repulsionNote: 'O(2p) → Mn(3d) π bonding gives intense purple charge-transfer absorption despite formal d⁰ Mn(VII).',
  },
  'MnO4_2-': {
    id: 'MnO4_2-',
    formula: 'MnO₄²⁻',
    name: 'Manganate ion (Mn +6, Green)',
    vseprClass: 'AB₄ (Tetrahedral)',
    stericNumber: 4,
    bpCount: 4,
    lpCount: 0,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Tetrahedral (109.5°)',
    hybridisationLabel: 'd³s / sp³',
    idealAngles: '109.5°',
    measuredAngles: '109.5° (Mn–O = 165.9 pm, slightly longer than MnO₄⁻)',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'Mn', symbol: 'Mn', pos: { x: 0, y: 0, z: 0 }, role: 'central' },
      { id: 'O1', symbol: 'O', pos: { x: 0, y: 1.48, z: 0 } },
      { id: 'O2', symbol: 'O', pos: { x: 1.40, y: -0.49, z: 0 } },
      { id: 'O3', symbol: 'O', pos: { x: -0.70, y: -0.49, z: 1.21 } },
      { id: 'O4', symbol: 'O', pos: { x: -0.70, y: -0.49, z: -1.21 } },
    ],
    bonds: [
      { from: 0, to: 1, order: 2 },
      { from: 0, to: 2, order: 2 },
      { from: 0, to: 3, order: 1 },
      { from: 0, to: 4, order: 1 },
    ],
    lonePairs: [],
    repulsionNote: 'One antibonding/nonbonding d¹ electron lengthens Mn–O slightly (165.9 vs 162.9 pm) and turns solution green (paramagnetic, μ ≈ 1.73 BM).',
  },
};

// ─── 9. CHROMATE–DICHROMATE pH EQUILIBRIUM & KMnO4 EQUIVALENT CALCULATOR ──────
export interface ChromatePhResult {
  pH: number;
  dominantSpecies: 'Cr₂O₇²⁻ (Dichromate)' | 'Mixed Equilibrium' | 'CrO₄²⁻ (Chromate)';
  chromateFractionPct: number;
  dichromateFractionPct: number;
  swatchHex: string;
  oxStateCr: number;
  summary: string;
}

export function evaluateChromateDichromatePh(pH: number, totalCrMolar: number = 0.1): ChromatePhResult {
  const clampedPh = Math.min(14, Math.max(0, Number.isFinite(pH) ? pH : 7));
  const hPlus = Math.pow(10, -clampedPh);
  // 2 CrO4^2- + 2 H+ <=> Cr2O7^2- + H2O, log10(K_d) ~ 14.52 -> K ~ 3.31e14 at 298 K
  // Also pKa2(H2CrO4) ~ 6.5 gives smooth titration crossover around pH 5.5–7.2 for 0.1 M Cr(VI)
  const effectiveK = 3.31e14 * hPlus * hPlus; // [Cr2O7^2-] / [CrO4^2-]^2
  // Solve 2*K*c^2 + c - C_tot = 0 for [CrO4^2-] = c
  const a = 2 * effectiveK;
  const disc = 1 + 4 * a * Math.max(1e-4, totalCrMolar);
  const cChromate = a > 1e-12 ? (-1 + Math.sqrt(disc)) / (2 * a) : totalCrMolar;
  const cDichromateCrAtoms = Math.max(0, totalCrMolar - cChromate);
  const chromateFractionPct = Math.round((cChromate / totalCrMolar) * 100);
  const dichromateFractionPct = 100 - chromateFractionPct;

  let dominantSpecies: ChromatePhResult['dominantSpecies'] = 'Mixed Equilibrium';
  let swatchHex = '#fb923c';
  let summary = 'Both yellow tetrahedral CrO₄²⁻ and orange bridged Cr₂O₇²⁻ coexist cleanly; Cr stays +6 throughout.';
  if (dichromateFractionPct >= 75) {
    dominantSpecies = 'Cr₂O₇²⁻ (Dichromate)';
    swatchHex = '#f97316';
    summary = 'Acidic H⁺ shifts equilibrium right (2 CrO₄²⁻ + 2 H⁺ → Cr₂O₇²⁻ + H₂O), favouring deep orange dichromate (Cr remains +6).';
  } else if (chromateFractionPct >= 75) {
    dominantSpecies = 'CrO₄²⁻ (Chromate)';
    swatchHex = '#eab308';
    summary = 'Alkaline OH⁻ consumes H⁺ and shifts equilibrium left (Cr₂O₇²⁻ + 2 OH⁻ → 2 CrO₄²⁻ + H₂O), giving bright yellow chromate (Cr remains +6).';
  }

  return {
    pH: clampedPh,
    dominantSpecies,
    chromateFractionPct,
    dichromateFractionPct,
    swatchHex,
    oxStateCr: 6,
    summary,
  };
}

export type PermanganateMedium = 'acidic' | 'neutral' | 'alkaline';

export interface PermanganateEquivalentResult {
  medium: PermanganateMedium;
  mediumLabel: string;
  nFactor: 5 | 3 | 1;
  productFormula: string;
  productOxState: number;
  colourShift: string;
  molarMassGmol: number;
  equivalentMassGeq: number;
  equivalentsForMass: number | null;
  molesForMass: number | null;
  halfReactionLatex: string;
}

export function evaluateKMnO4MediumEquivalent(
  medium: PermanganateMedium,
  massGrams?: number
): PermanganateEquivalentResult {
  const molarMassGmol = 158.034; // KMnO4 = 39.098 + 54.938 + 4*15.999
  const config: Record<
    PermanganateMedium,
    { label: string; n: 5 | 3 | 1; product: string; ox: number; shift: string; latex: string }
  > = {
    acidic: {
      label: 'Acidic Medium (dil. H₂SO₄)',
      n: 5,
      product: 'Mn²⁺(aq)',
      ox: 2,
      shift: 'Deep Purple → Practically Colourless (faint pink)',
      latex: String.raw`\text{MnO}_4^- + 8\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}`,
    },
    neutral: {
      label: 'Neutral / Faintly Alkaline Medium',
      n: 3,
      product: 'MnO₂(s) ↓',
      ox: 4,
      shift: 'Deep Purple → Dark Brown MnO₂ Precipitate',
      latex: String.raw`\text{MnO}_4^- + 2\text{H}_2\text{O} + 3e^- \longrightarrow \text{MnO}_2 + 4\text{OH}^-`,
    },
    alkaline: {
      label: 'Strongly Alkaline Medium (conc. OH⁻)',
      n: 1,
      product: 'MnO₄²⁻(aq)',
      ox: 6,
      shift: 'Deep Purple → Dark Green Manganate(VI)',
      latex: String.raw`\text{MnO}_4^- + e^- \longrightarrow \text{MnO}_4^{2-}`,
    },
  };
  const sel = config[medium];
  const eqMass = computeEquivalentMass(molarMassGmol, sel.n).equivalentMass;
  const hasMass = massGrams !== undefined && Number.isFinite(massGrams) && massGrams >= 0;

  return {
    medium,
    mediumLabel: sel.label,
    nFactor: sel.n,
    productFormula: sel.product,
    productOxState: sel.ox,
    colourShift: sel.shift,
    molarMassGmol,
    equivalentMassGeq: eqMass,
    equivalentsForMass: hasMass ? (massGrams as number) / eqMass : null,
    molesForMass: hasMass ? (massGrams as number) / molarMassGmol : null,
    halfReactionLatex: sel.latex,
  };
}

// ─── 10. CATALYTIC, ALLOY & F-BLOCK INDUSTRIAL APPLICATIONS CATALOG ───────────
export interface IndustrialApplicationRecord {
  id: string;
  category: 'Catalyst' | 'Alloys & Interstitials' | 'f-Block & High-Tech';
  systemName: string;
  activeSpecies: string;
  processOrUse: string;
  mechanismKey: string;
  iatTrap: string;
}

export const INDUSTRIAL_APPLICATIONS_CATALOG: IndustrialApplicationRecord[] = [
  {
    id: 'v2o5_contact',
    category: 'Catalyst',
    systemName: 'Vanadium(V) Oxide',
    activeSpecies: 'V₂O₅ (V⁵⁺ ⇌ V⁴⁺)',
    processOrUse: 'Contact Process: 2 SO₂ + O₂ → 2 SO₃',
    mechanismKey: 'V₂O₅ oxidizes SO₂ to SO₃ while dropping to V₂O₄ (+4), then O₂ re-oxidizes V⁴⁺ back to V⁵⁺ in a reversible redox loop.',
    iatTrap: 'V₂O₅ itself is diamagnetic d⁰, yet catalyzes via intermediate V⁴⁺ (d¹) formation!',
  },
  {
    id: 'fe_haber',
    category: 'Catalyst',
    systemName: 'Finely Divided Iron + Mo Promoter',
    activeSpecies: 'Fe (3d⁶ 4s²)',
    processOrUse: 'Haber–Bosch Ammonia Synthesis: N₂ + 3 H₂ ⇌ 2 NH₃',
    mechanismKey: 'Dissociative chemisorption of N≡N and H–H on surface d-orbitals lowers the huge activation barrier (~945 kJ/mol N≡N).',
    iatTrap: 'Mo is a textural/electronic promoter, NOT the main catalyst; K₂O/Al₂O₃ are structural promoters.',
  },
  {
    id: 'ziegler_natta',
    category: 'Catalyst',
    systemName: 'Ziegler–Natta Catalyst',
    activeSpecies: 'TiCl₄ + Al(C₂H₅)₃',
    processOrUse: 'Stereoregular polymerization of ethene/propene (HDPE / isotactic PP)',
    mechanismKey: 'Coordinatively unsaturated Ti–alkyl center inserts alkene via Cossee–Arlman migratory insertion at mild T, P.',
    iatTrap: 'Pairs a 3d transition halide (TiCl₄) with a main-group organometallic co-catalyst Al(C₂H₅)₃!',
  },
  {
    id: 'wacker_pdcl2',
    category: 'Catalyst',
    systemName: 'Wacker Process Catalyst',
    activeSpecies: 'PdCl₂ + CuCl₂ cocatalyst',
    processOrUse: 'Oxidation of ethyne/ethene: CH₂=CH₂ + ½O₂ → CH₃CHO',
    mechanismKey: 'Pd²⁺ oxidizes coordinated C₂H₄ to ethanal while reducing to Pd(0); Cu²⁺/O₂ cleanly regenerates Pd²⁺.',
    iatTrap: 'Produces ethanal (acetaldehyde) directly from ethene in water using PdCl₂/CuCl₂.',
  },
  {
    id: 'pt_rh_ostwald',
    category: 'Catalyst',
    systemName: 'Pt–Rh Gauze (800 K)',
    activeSpecies: 'Pt / Rh (4d/5d metals)',
    processOrUse: 'Ostwald Nitric Acid Process: 4 NH₃ + 5 O₂ → 4 NO + 6 H₂O',
    mechanismKey: 'Surface chemisorption maximizes selectivity toward NO instead of thermodynamically favoured N₂.',
    iatTrap: 'High temperature (1100 K) and ultra-short contact time prevent NO decomposition.',
  },
  {
    id: 'brass_bronze_german',
    category: 'Alloys & Interstitials',
    systemName: 'Cu Alloys: Brass, Bronze, German Silver',
    activeSpecies: 'Brass (Cu+Zn) · Bronze (Cu+Sn) · German Silver (Cu+Zn+Ni)',
    processOrUse: 'Corrosion-resistant hardware, bells/bearings, cutlery/resistors',
    mechanismKey: 'Similar atomic radii (~125–140 pm) let d-block solute atoms substitute into the Cu FCC lattice without crystal disruption.',
    iatTrap: 'German Silver contains ZERO silver (Ag = 0%) — it is Cu (~60%) + Zn (~20%) + Ni (~20%)!',
  },
  {
    id: 'interstitial_tic',
    category: 'Alloys & Interstitials',
    systemName: 'Interstitial Carbides & Nitrides',
    activeSpecies: 'TiC, Mn₄N, Fe₃H, VH₀.₅₆, TiH₁.₇',
    processOrUse: 'Cutting tools, hard coatings, ultra-high melting refractory ceramics',
    mechanismKey: 'Tiny H, B, C, N atoms fit into octahedral/tetrahedral voids of transition-metal close-packed lattices (non-stoichiometric!).',
    iatTrap: 'Interstitials remain electrically conducting and chemically inert, with higher hardness/m.p. than the pure metal!',
  },
  {
    id: 'agbr_photography',
    category: 'f-Block & High-Tech',
    systemName: 'Light-Sensitive Silver Halides',
    activeSpecies: 'AgBr + Na₂S₂O₃ (fixer)',
    processOrUse: 'Classical B&W photographic film emulsion & fixing',
    mechanismKey: 'hv reduces exposed Ag⁺ → latent Ag specks; unreacted AgBr dissolves as soluble [Ag(S₂O₃)₂]³⁻ complex.',
    iatTrap: 'Fixing uses sodium thiosulfate ("hypo"), forming [Ag(S₂O₃)₂]³⁻, NOT [Ag(CN)₂]⁻ (which is cyanide gold/silver leaching).',
  },
  {
    id: 'mischmetall',
    category: 'f-Block & High-Tech',
    systemName: 'Mischmetall Pyrophoric Alloy',
    activeSpecies: '~95% Lanthanoids (Ce ~50%, La ~25%, Nd/Pr) + ~5% Fe',
    processOrUse: 'Lighter flints, Mg-based jet/missile engine shells & tracer rounds',
    mechanismKey: 'Soft lanthanoid alloys strike sparks easily on friction and boost strength/creep resistance of magnesium.',
    iatTrap: 'Mischmetall is ~95% lanthanoid metal + ~5% Fe + traces of S, C, Ca, Al.',
  },
  {
    id: 'gd_ndfeb',
    category: 'f-Block & High-Tech',
    systemName: 'Gd³⁺ MRI Agents & Nd₂Fe₁₄B Magnets',
    activeSpecies: 'Gd³⁺ ([Xe] 4f⁷, μ = 7.94 BM) & Nd³⁺ ([Xe] 4f³)',
    processOrUse: 'Medical MRI T₁ contrast ([Gd(DTPA)]²⁻) & EV/wind permanent magnets',
    mechanismKey: 'Gd³⁺ has 7 unpaired 4f electrons maximizing proton spin-lattice relaxation; Nd–Fe–B couples high saturation flux with uniaxial anisotropy.',
    iatTrap: 'Free Gd³⁺ is toxic — only tightly chelated multidentate complexes (DTPA/DOTA) are safe in MRI.',
  },
];
