// Shared Chemistry Calculation, Formula-Parsing, Equation-Balancing & Stoichiometry Engine
// Consistent classroom atomic-mass convention across all formulas and reaction mass balances.

export const AVOGADRO_CONSTANT = 6.02214076e23; // exact modern SI mol^-1
export const UNIFIED_ATOMIC_MASS_KG = 1.6605390666e-27; // 1 u in kg (CODATA / NCERT ~ 1.66054e-27)
export const R_LITRE_ATM = 0.082057366;
export const R_LITRE_BAR = 0.083144626;
export const R_JOULE_MOL_K = 8.3144626;

export interface ElementMeta {
  symbol: string;
  name: string;
  atomicNumber: number;
  classroomMass: number;
  color: string;
}

export const ELEMENTS_DATA: Record<string, ElementMeta> = {
  H: { symbol: 'H', name: 'Hydrogen', atomicNumber: 1, classroomMass: 1, color: '#e2e8f0' },
  He: { symbol: 'He', name: 'Helium', atomicNumber: 2, classroomMass: 4, color: '#a5f3fc' },
  Li: { symbol: 'Li', name: 'Lithium', atomicNumber: 3, classroomMass: 7, color: '#c4b5fd' },
  C: { symbol: 'C', name: 'Carbon', atomicNumber: 6, classroomMass: 12, color: '#64748b' },
  N: { symbol: 'N', name: 'Nitrogen', atomicNumber: 7, classroomMass: 14, color: '#60a5fa' },
  O: { symbol: 'O', name: 'Oxygen', atomicNumber: 8, classroomMass: 16, color: '#f87171' },
  F: { symbol: 'F', name: 'Fluorine', atomicNumber: 9, classroomMass: 19, color: '#86efac' },
  Ne: { symbol: 'Ne', name: 'Neon', atomicNumber: 10, classroomMass: 20, color: '#f9a8d4' },
  Na: { symbol: 'Na', name: 'Sodium', atomicNumber: 11, classroomMass: 23, color: '#a78bfa' },
  Mg: { symbol: 'Mg', name: 'Magnesium', atomicNumber: 12, classroomMass: 24, color: '#4ade80' },
  Al: { symbol: 'Al', name: 'Aluminium', atomicNumber: 13, classroomMass: 27, color: '#94a3b8' },
  Si: { symbol: 'Si', name: 'Silicon', atomicNumber: 14, classroomMass: 28, color: '#fbbf24' },
  P: { symbol: 'P', name: 'Phosphorus', atomicNumber: 15, classroomMass: 31, color: '#fb923c' },
  S: { symbol: 'S', name: 'Sulfur', atomicNumber: 16, classroomMass: 32, color: '#facc15' },
  Cl: { symbol: 'Cl', name: 'Chlorine', atomicNumber: 17, classroomMass: 35.5, color: '#34d399' },
  K: { symbol: 'K', name: 'Potassium', atomicNumber: 19, classroomMass: 39, color: '#c084fc' },
  Ca: { symbol: 'Ca', name: 'Calcium', atomicNumber: 20, classroomMass: 40, color: '#38bdf8' },
  Fe: { symbol: 'Fe', name: 'Iron', atomicNumber: 26, classroomMass: 56, color: '#f97316' },
  Co: { symbol: 'Co', name: 'Cobalt', atomicNumber: 27, classroomMass: 59, color: '#3b82f6' },
  Cu: { symbol: 'Cu', name: 'Copper', atomicNumber: 29, classroomMass: 63.5, color: '#fb7185' },
  Zn: { symbol: 'Zn', name: 'Zinc', atomicNumber: 30, classroomMass: 65.4, color: '#7dd3fc' },
  Br: { symbol: 'Br', name: 'Bromine', atomicNumber: 35, classroomMass: 80, color: '#b91c1c' },
  Ag: { symbol: 'Ag', name: 'Silver', atomicNumber: 47, classroomMass: 108, color: '#cbd5e1' },
  I: { symbol: 'I', name: 'Iodine', atomicNumber: 53, classroomMass: 127, color: '#a855f7' },
  B: { symbol: 'B', name: 'Boron', atomicNumber: 5, classroomMass: 10.8, color: '#f472b6' },
  Ar: { symbol: 'Ar', name: 'Argon', atomicNumber: 18, classroomMass: 40, color: '#22d3ee' },
  Cr: { symbol: 'Cr', name: 'Chromium', atomicNumber: 24, classroomMass: 52, color: '#60a5fa' },
  Mn: { symbol: 'Mn', name: 'Manganese', atomicNumber: 25, classroomMass: 55, color: '#c084fc' },
  Ba: { symbol: 'Ba', name: 'Barium', atomicNumber: 56, classroomMass: 137, color: '#34d399' },
  Pb: { symbol: 'Pb', name: 'Lead', atomicNumber: 82, classroomMass: 207, color: '#64748b' },
};

export interface ParsedFormulaResult {
  valid: boolean;
  error?: string;
  formula: string;
  counts: Record<string, number>;
  totalAtoms: number;
  hydrateWaterCount: number;
}

export interface ElementMassContribution {
  symbol: string;
  name: string;
  atomicMass: number;
  count: number;
  massContribution: number;
  massPercent: number;
  atomPercent: number;
}

export interface FormulaMassResult {
  valid: boolean;
  error?: string;
  formula: string;
  massInU: number;
  molarMassGPerMol: number;
  totalAtoms: number;
  entityKind: 'molecular' | 'formula-unit' | 'atomic';
  hydrateWaterMassPercent: number | null;
  contributions: ElementMassContribution[];
}

const IONIC_HINT_METALS = new Set(['Na', 'K', 'Mg', 'Ca', 'Al', 'Fe', 'Cu', 'Zn', 'Ag', 'Li']);

function parseGroupSegment(seg: string): { valid: boolean; counts: Record<string, number>; error?: string } {
  const s = seg.trim();
  if (!s) return { valid: false, counts: {}, error: 'Empty chemical formula segment.' };

  const stack: Record<string, number>[] = [{}];
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    if (ch === '(' || ch === '[') {
      stack.push({});
      i++;
      continue;
    }
    if (ch === ')' || ch === ']') {
      if (stack.length <= 1) {
        return { valid: false, counts: {}, error: `Unmatched closing bracket '${ch}'.` };
      }
      i++;
      let mult = 0;
      let hasDigits = false;
      while (i < s.length && /[0-9]/.test(s[i])) {
        mult = mult * 10 + Number(s[i]);
        hasDigits = true;
        i++;
      }
      const factor = hasDigits ? mult : 1;
      if (factor <= 0) return { valid: false, counts: {}, error: 'Subscript multiplier must be positive.' };
      const popped = stack.pop()!;
      const top = stack[stack.length - 1];
      for (const [el, cnt] of Object.entries(popped)) {
        top[el] = (top[el] ?? 0) + cnt * factor;
      }
      continue;
    }

    if (/[A-Z]/.test(ch)) {
      let sym = ch;
      i++;
      if (i < s.length && /[a-z]/.test(s[i])) {
        sym += s[i];
        i++;
      }
      if (!ELEMENTS_DATA[sym]) {
        return { valid: false, counts: {}, error: `Unknown or unsupported element symbol '${sym}'.` };
      }
      let num = 0;
      let hasDigits = false;
      while (i < s.length && /[0-9]/.test(s[i])) {
        num = num * 10 + Number(s[i]);
        hasDigits = true;
        i++;
      }
      const count = hasDigits ? num : 1;
      if (count <= 0) return { valid: false, counts: {}, error: `Subscript on ${sym} must be a positive integer.` };
      const top = stack[stack.length - 1];
      top[sym] = (top[sym] ?? 0) + count;
      continue;
    }

    return {
      valid: false,
      counts: {},
      error: `Invalid character or capitalization '${ch}' in formula '${seg}'. Element symbols must start uppercase.`,
    };
  }

  if (stack.length !== 1) {
    return { valid: false, counts: {}, error: 'Unclosed parenthesis or bracket in formula.' };
  }
  const finalCounts = stack[0];
  if (Object.keys(finalCounts).length === 0) {
    return { valid: false, counts: {}, error: 'No elements detected in formula.' };
  }
  return { valid: true, counts: finalCounts };
}

/**
 * Parses standard chemical formulae with nested brackets and middle-dot hydrate notation (e.g. CuSO4·5H2O).
 */
export function parseChemicalFormula(rawFormula: string): ParsedFormulaResult {
  const cleaned = rawFormula.trim().replace(/\s+/g, '');
  if (!cleaned) {
    return { valid: false, error: 'Formula cannot be empty.', formula: '', counts: {}, totalAtoms: 0, hydrateWaterCount: 0 };
  }

  const parts = cleaned.split(/[·.*]/);
  const totalCounts: Record<string, number> = {};
  let hydrateWaterCount = 0;

  for (let idx = 0; idx < parts.length; idx++) {
    let seg = parts[idx];
    if (!seg) {
      return { valid: false, error: 'Malformed hydrate separator in formula.', formula: cleaned, counts: {}, totalAtoms: 0, hydrateWaterCount: 0 };
    }
    let coeff = 1;
    const matchCoeff = seg.match(/^([0-9]+)(.+)$/);
    if (matchCoeff) {
      if (idx === 0) {
        return { valid: false, error: 'Leading stoichiometric coefficient belongs outside the species formula.', formula: cleaned, counts: {}, totalAtoms: 0, hydrateWaterCount: 0 };
      }
      coeff = Number(matchCoeff[1]);
      seg = matchCoeff[2];
      if (coeff <= 0) {
        return { valid: false, error: 'Hydrate multiplier must be positive.', formula: cleaned, counts: {}, totalAtoms: 0, hydrateWaterCount: 0 };
      }
    }

    const parsed = parseGroupSegment(seg);
    if (!parsed.valid) {
      return { valid: false, error: parsed.error, formula: cleaned, counts: {}, totalAtoms: 0, hydrateWaterCount: 0 };
    }
    if (idx > 0 && seg === 'H2O') {
      hydrateWaterCount += coeff;
    }
    for (const [el, cnt] of Object.entries(parsed.counts)) {
      totalCounts[el] = (totalCounts[el] ?? 0) + cnt * coeff;
    }
  }

  const totalAtoms = Object.values(totalCounts).reduce((a, b) => a + b, 0);
  return { valid: true, formula: cleaned, counts: totalCounts, totalAtoms, hydrateWaterCount };
}

/**
 * Calculates molecular / formula-unit mass and elemental percentage breakdown using consistent classroom masses.
 */
export function calculateFormulaMass(rawFormula: string): FormulaMassResult {
  const parsed = parseChemicalFormula(rawFormula);
  if (!parsed.valid) {
    return {
      valid: false,
      error: parsed.error,
      formula: rawFormula,
      massInU: 0,
      molarMassGPerMol: 0,
      totalAtoms: 0,
      entityKind: 'molecular',
      hydrateWaterMassPercent: null,
      contributions: [],
    };
  }

  const entries = Object.entries(parsed.counts);
  let totalMass = 0;
  for (const [sym, cnt] of entries) {
    totalMass += ELEMENTS_DATA[sym].classroomMass * cnt;
  }

  const contributions: ElementMassContribution[] = entries.map(([sym, cnt]) => {
    const el = ELEMENTS_DATA[sym];
    const mc = el.classroomMass * cnt;
    return {
      symbol: sym,
      name: el.name,
      atomicMass: el.classroomMass,
      count: cnt,
      massContribution: mc,
      massPercent: (mc / totalMass) * 100,
      atomPercent: (cnt / parsed.totalAtoms) * 100,
    };
  });

  const hasMetal = entries.some(([sym]) => IONIC_HINT_METALS.has(sym));
  const entityKind = entries.length === 1 && parsed.totalAtoms === 1 ? 'atomic' : hasMetal ? 'formula-unit' : 'molecular';
  const hydrateWaterMassPercent =
    parsed.hydrateWaterCount > 0 ? ((parsed.hydrateWaterCount * 18) / totalMass) * 100 : null;

  return {
    valid: true,
    formula: parsed.formula,
    massInU: totalMass,
    molarMassGPerMol: totalMass,
    totalAtoms: parsed.totalAtoms,
    entityKind,
    hydrateWaterMassPercent,
    contributions,
  };
}

/**
 * Computes isotope-weighted average atomic mass, requiring percentage abundances sum cleanly to 100%.
 */
export function computeIsotopeWeightedMass(
  isotopes: { label: string; massU: number; percentAbundance: number }[]
): { valid: boolean; error?: string; totalAbundance: number; avgMassU: number } {
  if (!isotopes.length) return { valid: false, error: 'At least one isotope is required.', totalAbundance: 0, avgMassU: 0 };
  let totalPct = 0;
  let weighted = 0;
  for (const iso of isotopes) {
    if (!Number.isFinite(iso.massU) || iso.massU <= 0) {
      return { valid: false, error: `Invalid positive mass for ${iso.label}.`, totalAbundance: 0, avgMassU: 0 };
    }
    if (!Number.isFinite(iso.percentAbundance) || iso.percentAbundance < 0 || iso.percentAbundance > 100) {
      return { valid: false, error: `Abundance for ${iso.label} must lie in [0%, 100%].`, totalAbundance: 0, avgMassU: 0 };
    }
    totalPct += iso.percentAbundance;
    weighted += (iso.percentAbundance / 100) * iso.massU;
  }
  if (Math.abs(totalPct - 100) > 1e-3) {
    return { valid: false, error: `Isotopic abundances sum to ${totalPct.toFixed(2)}% ≠ 100%.`, totalAbundance: totalPct, avgMassU: 0 };
  }
  return { valid: true, totalAbundance: totalPct, avgMassU: weighted };
}

/**
 * Bidirectional Mass <-> Moles <-> Particles (+ ideal gas volume under explicit T, P) converter.
 */
export function convertMoleQuantity(params: {
  formula: string;
  knownType: 'massG' | 'moles' | 'particles' | 'gasVolumeL';
  knownValue: number;
  gasTempK?: number;
  gasPressure?: number;
  pressureUnit?: 'atm' | 'bar';
}): {
  valid: boolean;
  error?: string;
  molarMass: number;
  massG: number;
  moles: number;
  particles: number;
  totalAtoms: number;
  molesAtoms: number;
  gasVolumeL: number | null;
  molarVolumeL: number | null;
  atomMolesByElement: Record<string, number>;
} {
  const emptyFail = (error: string) => ({
    valid: false,
    error,
    molarMass: 0,
    massG: 0,
    moles: 0,
    particles: 0,
    totalAtoms: 0,
    molesAtoms: 0,
    gasVolumeL: null,
    molarVolumeL: null,
    atomMolesByElement: {},
  });

  if (!Number.isFinite(params.knownValue) || params.knownValue < 0) {
    return emptyFail('Amount, mass, particles, or volume cannot be negative or non-finite.');
  }
  const fInfo = calculateFormulaMass(params.formula);
  const parsed = parseChemicalFormula(params.formula);
  if (!fInfo.valid || !parsed.valid || fInfo.molarMassGPerMol <= 0) {
    return emptyFail(fInfo.error ?? 'Invalid chemical formula.');
  }

  let molarVol: number | null = null;
  if (params.gasTempK !== undefined && params.gasPressure !== undefined) {
    if (!Number.isFinite(params.gasTempK) || params.gasTempK <= 0) return emptyFail('Absolute temperature must be > 0 K.');
    if (!Number.isFinite(params.gasPressure) || params.gasPressure <= 0) return emptyFail('Pressure must be > 0.');
    const R = params.pressureUnit === 'bar' ? R_LITRE_BAR : R_LITRE_ATM;
    molarVol = (R * params.gasTempK) / params.gasPressure;
  }

  const M = fInfo.molarMassGPerMol;
  let moles = 0;
  if (params.knownType === 'massG') moles = params.knownValue / M;
  else if (params.knownType === 'moles') moles = params.knownValue;
  else if (params.knownType === 'particles') moles = params.knownValue / AVOGADRO_CONSTANT;
  else {
    if (molarVol === null) return emptyFail('Gas volume conversion requires valid temperature (K) and pressure.');
    moles = params.knownValue / molarVol;
  }

  const massG = moles * M;
  const particles = moles * AVOGADRO_CONSTANT;
  const molesAtoms = moles * fInfo.totalAtoms;
  const totalAtoms = particles * fInfo.totalAtoms;
  const gasVolumeL = molarVol !== null ? moles * molarVol : null;
  const atomMolesByElement: Record<string, number> = {};
  for (const [el, cnt] of Object.entries(parsed.counts)) {
    atomMolesByElement[el] = moles * cnt;
  }

  return {
    valid: true,
    molarMass: M,
    massG,
    moles,
    particles,
    totalAtoms,
    molesAtoms,
    gasVolumeL,
    molarVolumeL: molarVol,
    atomMolesByElement,
  };
}

/**
 * Derives Empirical and (optional) Molecular Formulae from elemental mass/percentage inputs,
 * detecting clean fractional scaling (×2, ×3, ×4...) without blindly rounding 1.5 to 2.
 */
export function deriveEmpiricalAndMolecular(
  rows: { symbol: string; value: number }[],
  inputMode: 'percent' | 'mass',
  molecularMolarMass?: number
): {
  valid: boolean;
  error?: string;
  warning?: string;
  empiricalFormula: string;
  empiricalSubscripts: Record<string, number>;
  empiricalMass: number;
  molecularFormula: string | null;
  molecularMultiplierK: number | null;
  steps: { symbol: string; value: number; moles: number; normalized: number; wholeSubscript: number }[];
} {
  const fail = (error: string) => ({
    valid: false,
    error,
    empiricalFormula: '',
    empiricalSubscripts: {},
    empiricalMass: 0,
    molecularFormula: null,
    molecularMultiplierK: null,
    steps: [],
  });

  if (!rows.length) return fail('Provide at least one element.');
  let total = 0;
  for (const r of rows) {
    if (!ELEMENTS_DATA[r.symbol]) return fail(`Unknown element '${r.symbol}'.`);
    if (!Number.isFinite(r.value) || r.value < 0) return fail(`Invalid negative quantity for ${r.symbol}.`);
    total += r.value;
  }
  if (total <= 0) return fail('Total composition must be strictly positive.');

  let warning: string | undefined;
  if (inputMode === 'percent' && Math.abs(total - 100) > 1.5) {
    return fail(`Percentages sum to ${total.toFixed(2)}% (too far from 100%). Check composition data.`);
  }
  if (inputMode === 'percent' && Math.abs(total - 100) > 0.05) {
    warning = `Input percentages sum to ${total.toFixed(2)}% (minor experimental rounding difference noted).`;
  }

  const positiveRows = rows.filter((r) => r.value > 0);
  const moleRows = positiveRows.map((r) => ({
    symbol: r.symbol,
    value: r.value,
    moles: r.value / ELEMENTS_DATA[r.symbol].classroomMass,
  }));
  const minMole = Math.min(...moleRows.map((m) => m.moles));
  const normalized = moleRows.map((m) => ({ ...m, normalized: m.moles / minMole }));

  // Search smallest integer multiplier mult = 1..12 giving near-integers (tol 0.06)
  let bestMult: number | null = null;
  for (let mult = 1; mult <= 12; mult++) {
    const allNear = normalized.every((r) => {
      const scaled = r.normalized * mult;
      return Math.abs(scaled - Math.round(scaled)) <= 0.06;
    });
    if (allNear) {
      bestMult = mult;
      break;
    }
  }

  if (bestMult === null) {
    return fail('Mole ratios are too noisy to yield a clean small whole-number empirical formula.');
  }

  // Compute GCD to reduce to simplest ratio
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const rawInts = normalized.map((r) => Math.max(1, Math.round(r.normalized * bestMult!)));
  const g = rawInts.reduce((acc, v) => gcd(acc, v));
  const steps = normalized.map((r, i) => ({
    symbol: r.symbol,
    value: r.value,
    moles: r.moles,
    normalized: r.normalized,
    wholeSubscript: rawInts[i] / g,
  }));

  const empiricalSubscripts: Record<string, number> = {};
  let empiricalMass = 0;
  let empiricalFormula = '';
  for (const st of steps) {
    empiricalSubscripts[st.symbol] = st.wholeSubscript;
    empiricalMass += st.wholeSubscript * ELEMENTS_DATA[st.symbol].classroomMass;
    empiricalFormula += `${st.symbol}${st.wholeSubscript > 1 ? st.wholeSubscript : ''}`;
  }

  let molecularFormula: string | null = null;
  let molecularMultiplierK: number | null = null;
  if (molecularMolarMass !== undefined) {
    if (!Number.isFinite(molecularMolarMass) || molecularMolarMass <= 0) {
      return fail('Molecular molar mass must be strictly positive.');
    }
    const rawK = molecularMolarMass / empiricalMass;
    const roundedK = Math.round(rawK);
    if (roundedK < 1 || Math.abs(rawK - roundedK) > Math.max(0.08, 0.04 * roundedK)) {
      return fail(
        `Inconsistent molecular multiplier: M_M / M_E = ${rawK.toFixed(3)} is not close to any positive integer.`
      );
    }
    molecularMultiplierK = roundedK;
    molecularFormula = steps
      .map((st) => {
        const sub = st.wholeSubscript * roundedK;
        return `${st.symbol}${sub > 1 ? sub : ''}`;
      })
      .join('');
  }

  return {
    valid: true,
    warning,
    empiricalFormula,
    empiricalSubscripts,
    empiricalMass,
    molecularFormula,
    molecularMultiplierK,
    steps,
  };
}

/**
 * Checks whether user-chosen stoichiometric coefficients conserve every element
 * AND computes exact smallest positive integer balanced coefficients via exact BigInt/rational Gauss elimination.
 */
export function analyzeAndBalanceEquation(
  reactants: { formula: string; coeff: number }[],
  products: { formula: string; coeff: number }[]
): {
  validFormulae: boolean;
  error?: string;
  isBalanced: boolean;
  isSimplestRatio: boolean;
  elementAudit: { symbol: string; lhs: number; rhs: number; balanced: boolean }[];
  solvedReactantCoeffs: number[] | null;
  solvedProductCoeffs: number[] | null;
} {
  const parsedR = reactants.map((r) => parseChemicalFormula(r.formula));
  const parsedP = products.map((p) => parseChemicalFormula(p.formula));
  const invalidItem = [...parsedR, ...parsedP].find((x) => !x.valid);
  if (invalidItem) {
    return { validFormulae: false, error: invalidItem.error, isBalanced: false, isSimplestRatio: false, elementAudit: [], solvedReactantCoeffs: null, solvedProductCoeffs: null };
  }

  const allElements = Array.from(
    new Set([...parsedR, ...parsedP].flatMap((x) => Object.keys(x.counts)))
  );

  const elementAudit = allElements.map((sym) => {
    const lhs = parsedR.reduce((s, p, idx) => s + (p.counts[sym] ?? 0) * Math.max(0, reactants[idx].coeff), 0);
    const rhs = parsedP.reduce((s, p, idx) => s + (p.counts[sym] ?? 0) * Math.max(0, products[idx].coeff), 0);
    return { symbol: sym, lhs, rhs, balanced: lhs === rhs };
  });

  const positiveAll = [...reactants, ...products].every((s) => Number.isInteger(s.coeff) && s.coeff >= 1);
  const isBalanced = positiveAll && elementAudit.every((a) => a.balanced);
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const allC = [...reactants, ...products].map((s) => Math.max(1, Math.round(s.coeff)));
  const gVal = allC.reduce((acc, v) => gcd(acc, v));
  const isSimplestRatio = isBalanced && gVal === 1;

  // Solve nullspace of M * x = 0 with exact rational arithmetic for nCols <= 6
  const nR = reactants.length;
  const nCols = nR + products.length;
  const mat: { num: number; den: number }[][] = allElements.map((sym) => [
    ...parsedR.map((p) => ({ num: p.counts[sym] ?? 0, den: 1 })),
    ...parsedP.map((p) => ({ num: -(p.counts[sym] ?? 0), den: 1 })),
  ]);

  const reduceFrac = (n: number, d: number) => {
    if (n === 0) return { num: 0, den: 1 };
    const sign = d < 0 ? -1 : 1;
    const g = gcd(Math.abs(n), Math.abs(d));
    return { num: (sign * n) / g, den: Math.abs(d) / g };
  };
  const subFrac = (a: { num: number; den: number }, b: { num: number; den: number }) =>
    reduceFrac(a.num * b.den - b.num * a.den, a.den * b.den);
  const mulFrac = (a: { num: number; den: number }, b: { num: number; den: number }) =>
    reduceFrac(a.num * b.num, a.den * b.den);
  const divFrac = (a: { num: number; den: number }, b: { num: number; den: number }) =>
    reduceFrac(a.num * b.den, a.den * b.num);

  // RREF
  let pivotRow = 0;
  const pivotCols: number[] = [];
  for (let col = 0; col < nCols && pivotRow < mat.length; col++) {
    let sel = pivotRow;
    while (sel < mat.length && mat[sel][col].num === 0) sel++;
    if (sel === mat.length) continue;
    [mat[pivotRow], mat[sel]] = [mat[sel], mat[pivotRow]];
    const piv = mat[pivotRow][col];
    for (let c = col; c < nCols; c++) mat[pivotRow][c] = divFrac(mat[pivotRow][c], piv);
    for (let r = 0; r < mat.length; r++) {
      if (r !== pivotRow && mat[r][col].num !== 0) {
        const fac = mat[r][col];
        for (let c = col; c < nCols; c++) {
          mat[r][c] = subFrac(mat[r][c], mulFrac(fac, mat[pivotRow][c]));
        }
      }
    }
    pivotCols.push(col);
    pivotRow++;
  }

  let solvedReactantCoeffs: number[] | null = null;
  let solvedProductCoeffs: number[] | null = null;
  if (pivotCols.length === nCols - 1) {
    const freeCol = Array.from({ length: nCols }, (_, i) => i).find((c) => !pivotCols.includes(c))!;
    const solFrac = Array.from({ length: nCols }, () => ({ num: 0, den: 1 }));
    solFrac[freeCol] = { num: 1, den: 1 };
    pivotCols.forEach((pCol, rIdx) => {
      solFrac[pCol] = { num: -mat[rIdx][freeCol].num, den: mat[rIdx][freeCol].den };
    });
    const lcm = (a: number, b: number) => (a * b) / gcd(a, b);
    const commonDen = solFrac.reduce((acc, f) => lcm(acc, f.den), 1);
    const ints = solFrac.map((f) => (f.num * commonDen) / f.den);
    if (ints.every((v) => v > 0) || ints.every((v) => v < 0)) {
      const pos = ints.map((v) => Math.abs(v));
      const divG = pos.reduce((a, b) => gcd(a, b));
      const reduced = pos.map((v) => v / divG);
      solvedReactantCoeffs = reduced.slice(0, nR);
      solvedProductCoeffs = reduced.slice(nR);
    }
  }

  return {
    validFormulae: true,
    isBalanced,
    isSimplestRatio,
    elementAudit,
    solvedReactantCoeffs,
    solvedProductCoeffs,
  };
}

/**
 * Full limiting reagent, reaction extent ξ_max, excess remaining, mass balance, and yield engine.
 */
export function computeLimitingReaction(params: {
  reactants: { formula: string; coeff: number; initialQty: number }[];
  products: { formula: string; coeff: number }[];
  inputUnit: 'mol' | 'g';
  progressFraction?: number; // 0..1
  actualYieldMassG?: number;
}): {
  valid: boolean;
  error?: string;
  limitingStatus: 'first' | 'second' | 'stoichiometric_exact' | 'absent_reactant';
  limitingLabel: string;
  xiMax: number;
  xiCurrent: number;
  initialTotalMassG: number;
  currentTotalMassG: number;
  reactantStates: {
    formula: string;
    coeff: number;
    molarMass: number;
    initialMol: number;
    ratioNOverNu: number;
    consumedMol: number;
    remainingMol: number;
    remainingMassG: number;
  }[];
  productStates: {
    formula: string;
    coeff: number;
    molarMass: number;
    formedMol: number;
    theoreticalMaxMol: number;
    formedMassG: number;
    theoreticalMaxMassG: number;
    percentYield: number | null;
    yieldWarning?: string;
  }[];
} {
  const fail = (error: string) => ({
    valid: false,
    error,
    limitingStatus: 'absent_reactant' as const,
    limitingLabel: 'Invalid',
    xiMax: 0,
    xiCurrent: 0,
    initialTotalMassG: 0,
    currentTotalMassG: 0,
    reactantStates: [],
    productStates: [],
  });

  const prog = Math.max(0, Math.min(1, params.progressFraction ?? 1));
  const rMeta = params.reactants.map((r) => ({ ...r, massInfo: calculateFormulaMass(r.formula) }));
  const pMeta = params.products.map((p) => ({ ...p, massInfo: calculateFormulaMass(p.formula) }));
  if ([...rMeta, ...pMeta].some((x) => !x.massInfo.valid || x.coeff <= 0)) {
    return fail('All reaction species and positive coefficients must be valid.');
  }
  if (rMeta.some((r) => !Number.isFinite(r.initialQty) || r.initialQty < 0)) {
    return fail('Initial reactant quantities must be finite and nonnegative.');
  }

  const initialMolList = rMeta.map((r) =>
    params.inputUnit === 'mol' ? r.initialQty : r.initialQty / r.massInfo.molarMassGPerMol
  );
  const ratios = rMeta.map((r, i) => initialMolList[i] / r.coeff);
  const xiMax = Math.min(...ratios);
  const xiCurrent = xiMax * prog;

  let limitingStatus: 'first' | 'second' | 'stoichiometric_exact' | 'absent_reactant' = 'stoichiometric_exact';
  let limitingLabel = 'Exact Stoichiometric Mixture';
  if (xiMax <= 1e-12) {
    limitingStatus = 'absent_reactant';
    limitingLabel = 'No Reaction (Zero Limiting Reactant Present)';
  } else if (ratios.length >= 2) {
    if (Math.abs(ratios[0] - ratios[1]) <= 1e-7) {
      limitingStatus = 'stoichiometric_exact';
      limitingLabel = 'Co-Limiting (Exact Stoichiometric Proportions)';
    } else if (ratios[0] < ratios[1]) {
      limitingStatus = 'first';
      limitingLabel = `${rMeta[0].formula} (Limiting Reagent)`;
    } else {
      limitingStatus = 'second';
      limitingLabel = `${rMeta[1].formula} (Limiting Reagent)`;
    }
  }

  const reactantStates = rMeta.map((r, i) => {
    const initialMol = initialMolList[i];
    const consumedMol = r.coeff * xiCurrent;
    const remainingMol = Math.max(0, initialMol - consumedMol);
    const M = r.massInfo.molarMassGPerMol;
    return {
      formula: r.formula,
      coeff: r.coeff,
      molarMass: M,
      initialMol,
      ratioNOverNu: ratios[i],
      consumedMol,
      remainingMol,
      remainingMassG: remainingMol * M,
    };
  });

  const productStates = pMeta.map((p, idx) => {
    const M = p.massInfo.molarMassGPerMol;
    const theoreticalMaxMol = p.coeff * xiMax;
    const theoreticalMaxMassG = theoreticalMaxMol * M;
    const formedMol = p.coeff * xiCurrent;
    const formedMassG = formedMol * M;
    let percentYield: number | null = null;
    let yieldWarning: string | undefined;
    if (idx === 0 && params.actualYieldMassG !== undefined) {
      if (params.actualYieldMassG < 0) yieldWarning = 'Actual yield cannot be negative.';
      else if (theoreticalMaxMassG <= 1e-12) yieldWarning = 'Percentage yield is undefined when theoretical yield is zero.';
      else {
        percentYield = (params.actualYieldMassG / theoreticalMaxMassG) * 100;
        if (percentYield > 100 + 1e-6) {
          yieldWarning = 'Apparent yield > 100% indicates product impurities/moisture or measurement error.';
        }
      }
    }
    return {
      formula: p.formula,
      coeff: p.coeff,
      molarMass: M,
      formedMol,
      theoreticalMaxMol,
      formedMassG,
      theoreticalMaxMassG,
      percentYield,
      yieldWarning,
    };
  });

  const initialTotalMassG = reactantStates.reduce((s, r) => s + r.initialMol * r.molarMass, 0);
  const currentTotalMassG =
    reactantStates.reduce((s, r) => s + r.remainingMassG, 0) +
    productStates.reduce((s, p) => s + p.formedMassG, 0);

  return {
    valid: true,
    limitingStatus,
    limitingLabel,
    xiMax,
    xiCurrent,
    initialTotalMassG,
    currentTotalMassG,
    reactantStates,
    productStates,
  };
}

/**
 * Calculates pure reactant mass from % purity and percentage yield cleanly.
 */
export function computePurityAndYield(params: {
  sampleMassG: number;
  purityPercent: number;
  reactantFormula: string;
  reactantCoeff: number;
  productFormula: string;
  productCoeff: number;
  actualProductMassG?: number;
}): {
  valid: boolean;
  error?: string;
  pureReactantMassG: number;
  theoreticalProductMassG: number;
  percentYield: number | null;
} {
  if (params.sampleMassG < 0 || params.purityPercent < 0 || params.purityPercent > 100) {
    return { valid: false, error: 'Sample mass must be ≥ 0 and purity in [0%, 100%].', pureReactantMassG: 0, theoreticalProductMassG: 0, percentYield: null };
  }
  const rInfo = calculateFormulaMass(params.reactantFormula);
  const pInfo = calculateFormulaMass(params.productFormula);
  if (!rInfo.valid || !pInfo.valid || params.reactantCoeff <= 0 || params.productCoeff <= 0) {
    return { valid: false, error: 'Invalid reaction species or coefficients.', pureReactantMassG: 0, theoreticalProductMassG: 0, percentYield: null };
  }
  const pureReactantMassG = params.sampleMassG * (params.purityPercent / 100);
  const nReact = pureReactantMassG / rInfo.molarMassGPerMol;
  const nProd = (params.productCoeff / params.reactantCoeff) * nReact;
  const theoreticalProductMassG = nProd * pInfo.molarMassGPerMol;
  const percentYield =
    params.actualProductMassG !== undefined && theoreticalProductMassG > 1e-12
      ? (params.actualProductMassG / theoreticalProductMassG) * 100
      : null;

  return { valid: true, pureReactantMassG, theoreticalProductMassG, percentYield };
}

/**
 * Ideal-gas volume calculator converting pressures consistently using SI / L·atm / L·bar conventions.
 */
export function computeIdealGasVolume(params: {
  moles: number;
  tempK: number;
  pressure: number;
  pressureUnit: 'atm' | 'bar' | 'kPa';
}): {
  valid: boolean;
  error?: string;
  volumeL: number;
  volumeM3: number;
  molarVolumeL: number;
  pressureAtm: number;
  pressureBar: number;
} {
  const fail = (error: string) => ({
    valid: false,
    error,
    volumeL: 0,
    volumeM3: 0,
    molarVolumeL: 0,
    pressureAtm: 0,
    pressureBar: 0,
  });

  if (!Number.isFinite(params.moles) || params.moles < 0) return fail('Moles must be finite and ≥ 0.');
  if (!Number.isFinite(params.tempK) || params.tempK <= 0) return fail('Absolute temperature must be > 0 K.');
  if (!Number.isFinite(params.pressure) || params.pressure <= 0) return fail('Pressure must be strictly positive.');

  let pressurePa: number;
  if (params.pressureUnit === 'atm') pressurePa = params.pressure * 101325;
  else if (params.pressureUnit === 'bar') pressurePa = params.pressure * 100000;
  else pressurePa = params.pressure * 1000;

  const pressureAtm = pressurePa / 101325;
  const pressureBar = pressurePa / 100000;
  // PV = nRT -> V (m^3) = n * R_JOULE_MOL_K * T / P(Pa)
  const volumeM3 = (params.moles * R_JOULE_MOL_K * params.tempK) / pressurePa;
  const volumeL = volumeM3 * 1000;
  const molarVolumeL = ((R_JOULE_MOL_K * params.tempK) / pressurePa) * 1000;

  return {
    valid: true,
    volumeL,
    volumeM3,
    molarVolumeL,
    pressureAtm,
    pressureBar,
  };
}

export interface ConservationReactionPreset {
  id: string;
  label: string;
  eqTex: string;
  reactants: { formula: string; coeff: number; defaultG: number }[];
  products: { formula: string; coeff: number }[];
}

export const CONSERVATION_PRESETS: ConservationReactionPreset[] = [
  {
    id: 'carbon_burn',
    label: 'C + O₂ → CO₂',
    eqTex: String.raw`\ce{C(s) + O2(g) -> CO2(g)}`,
    reactants: [
      { formula: 'C', coeff: 1, defaultG: 12 },
      { formula: 'O2', coeff: 1, defaultG: 32 },
    ],
    products: [{ formula: 'CO2', coeff: 1 }],
  },
  {
    id: 'water_synth',
    label: '2H₂ + O₂ → 2H₂O',
    eqTex: String.raw`\ce{2H2(g) + O2(g) -> 2H2O(l)}`,
    reactants: [
      { formula: 'H2', coeff: 2, defaultG: 4 },
      { formula: 'O2', coeff: 1, defaultG: 32 },
    ],
    products: [{ formula: 'H2O', coeff: 2 }],
  },
  {
    id: 'caco3_decomp',
    label: 'CaCO₃ → CaO + CO₂',
    eqTex: String.raw`\ce{CaCO3(s) -> CaO(s) + CO2(g)}`,
    reactants: [{ formula: 'CaCO3', coeff: 1, defaultG: 100 }],
    products: [
      { formula: 'CaO', coeff: 1 },
      { formula: 'CO2', coeff: 1 },
    ],
  },
  {
    id: 'iron_sulfide',
    label: 'Fe + S → FeS',
    eqTex: String.raw`\ce{Fe(s) + S(s) -> FeS(s)}`,
    reactants: [
      { formula: 'Fe', coeff: 1, defaultG: 56 },
      { formula: 'S', coeff: 1, defaultG: 32 },
    ],
    products: [{ formula: 'FeS', coeff: 1 }],
  },
];

/**
 * Computes closed-vessel reaction mass conservation including unreacted excess species.
 */
export function computeReactionBalanceScale(params: {
  reactionId: string;
  reactantMassesG: number[];
}) {
  const preset = CONSERVATION_PRESETS.find((p) => p.id === params.reactionId);
  if (!preset) {
    return { valid: false as const, error: 'Unknown reaction preset.' };
  }
  const res = computeLimitingReaction({
    reactants: preset.reactants.map((r, i) => ({
      formula: r.formula,
      coeff: r.coeff,
      initialQty: params.reactantMassesG[i] ?? 0,
    })),
    products: preset.products,
    inputUnit: 'g',
    progressFraction: 1,
  });
  if (!res.valid) {
    return { valid: false as const, error: res.error ?? 'Invalid mass input.' };
  }
  const massDiscrepancy = Math.abs(res.initialTotalMassG - res.currentTotalMassG);
  return {
    valid: true as const,
    preset,
    limitingLabel: res.limitingLabel,
    xiMax: res.xiMax,
    initialTotalMassG: res.initialTotalMassG,
    finalTotalMassG: res.currentTotalMassG,
    massDiscrepancy,
    conserved: massDiscrepancy < 1e-6,
    reactantStates: res.reactantStates,
    productStates: res.productStates,
  };
}

export interface GasVolumePreset {
  id: string;
  label: string;
  reactants: { formula: string; coeff: number; defaultVolML: number }[];
  products: { formula: string; coeff: number; canCondenseWater?: boolean }[];
}

export const GAS_VOLUME_PRESETS: GasVolumePreset[] = [
  {
    id: 'h2_o2',
    label: '2H₂(g) + O₂(g) → 2H₂O',
    reactants: [
      { formula: 'H2', coeff: 2, defaultVolML: 100 },
      { formula: 'O2', coeff: 1, defaultVolML: 50 },
    ],
    products: [{ formula: 'H2O', coeff: 2, canCondenseWater: true }],
  },
  {
    id: 'h2_cl2',
    label: 'H₂(g) + Cl₂(g) → 2HCl(g)',
    reactants: [
      { formula: 'H2', coeff: 1, defaultVolML: 40 },
      { formula: 'Cl2', coeff: 1, defaultVolML: 40 },
    ],
    products: [{ formula: 'HCl', coeff: 2 }],
  },
  {
    id: 'n2_h2',
    label: 'N₂(g) + 3H₂(g) → 2NH₃(g)',
    reactants: [
      { formula: 'N2', coeff: 1, defaultVolML: 30 },
      { formula: 'H2', coeff: 3, defaultVolML: 90 },
    ],
    products: [{ formula: 'NH3', coeff: 2 }],
  },
  {
    id: 'ch4_comb',
    label: 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O',
    reactants: [
      { formula: 'CH4', coeff: 1, defaultVolML: 25 },
      { formula: 'O2', coeff: 2, defaultVolML: 50 },
    ],
    products: [
      { formula: 'CO2', coeff: 1 },
      { formula: 'H2O', coeff: 2, canCondenseWater: true },
    ],
  },
];

/**
 * Evaluates Gay-Lussac gaseous volume ratios at constant T & P,
 * explicitly accounting for whether H2O product remains gaseous or condenses to liquid (~0 gas volume).
 */
export function computeGasVolumeReaction(params: {
  reactionId: string;
  reactantVolumesML: number[];
  waterAsLiquid?: boolean;
}) {
  const preset = GAS_VOLUME_PRESETS.find((p) => p.id === params.reactionId);
  if (!preset) return { valid: false as const, error: 'Unknown gas reaction.' };

  if (params.reactantVolumesML.some((v) => !Number.isFinite(v) || v < 0)) {
    return { valid: false as const, error: 'Gas volumes must be finite and ≥ 0 mL.' };
  }

  const ratios = preset.reactants.map((r, i) => (params.reactantVolumesML[i] ?? 0) / r.coeff);
  const extentV = Math.min(...ratios);
  const initialTotalGasML = preset.reactants.reduce((s, _, i) => s + (params.reactantVolumesML[i] ?? 0), 0);

  let limitingIndex = -1;
  if (extentV > 1e-12 && ratios.length >= 2) {
    if (Math.abs(ratios[0] - ratios[1]) > 1e-6) {
      limitingIndex = ratios[0] < ratios[1] ? 0 : 1;
    }
  }

  const reactantResults = preset.reactants.map((r, i) => {
    const initV = params.reactantVolumesML[i] ?? 0;
    const consumedV = r.coeff * extentV;
    const remainingV = Math.max(0, initV - consumedV);
    return { formula: r.formula, coeff: r.coeff, initialML: initV, consumedML: consumedV, remainingML: remainingV };
  });

  const productResults = preset.products.map((p) => {
    const stoichGasML = p.coeff * extentV;
    const isCondensed = Boolean(p.canCondenseWater && params.waterAsLiquid);
    return {
      formula: p.formula,
      coeff: p.coeff,
      state: isCondensed ? ('l' as const) : ('g' as const),
      gasVolumeML: isCondensed ? 0 : stoichGasML,
      stoichEquivalentGasML: stoichGasML,
    };
  });

  const finalGasTotalML =
    reactantResults.reduce((s, r) => s + r.remainingML, 0) +
    productResults.reduce((s, p) => s + p.gasVolumeML, 0);

  return {
    valid: true as const,
    preset,
    extentVolumeML: extentV,
    limitingReactant: limitingIndex === -1 ? (extentV <= 1e-12 ? 'None (0 reactant)' : 'Exact Stoichiometric Mixture') : preset.reactants[limitingIndex].formula,
    initialTotalGasML,
    finalGasTotalML,
    volumeContractionML: initialTotalGasML - finalGasTotalML,
    reactantResults,
    productResults,
  };
}

/**
 * Derives C, H, (optional O by difference) empirical & molecular formula from complete combustion CO2 & H2O masses.
 */
export function analyzeCombustionEmpirical(params: {
  sampleMassG: number;
  co2MassG: number;
  h2oMassG: number;
  hasOxygen: boolean;
  molecularMolarMass?: number;
}) {
  if (!Number.isFinite(params.sampleMassG) || params.sampleMassG <= 0) {
    return { valid: false as const, error: 'Sample mass must be > 0 g.' };
  }
  if (!Number.isFinite(params.co2MassG) || params.co2MassG < 0 || !Number.isFinite(params.h2oMassG) || params.h2oMassG < 0) {
    return { valid: false as const, error: 'CO₂ and H₂O masses must be ≥ 0 g.' };
  }

  const mC = (12 / 44) * params.co2MassG;
  const mH = (2 / 18) * params.h2oMassG;
  const rows: { symbol: string; value: number }[] = [
    { symbol: 'C', value: mC },
    { symbol: 'H', value: mH },
  ];

  let mO = 0;
  if (params.hasOxygen) {
    mO = params.sampleMassG - (mC + mH);
    if (mO < -0.02 * params.sampleMassG) {
      return {
        valid: false as const,
        error: `Calculated mass of C + H (${(mC + mH).toFixed(3)} g) exceeds sample mass (${params.sampleMassG.toFixed(3)} g). Check combustion measurements.`,
      };
    }
    mO = Math.max(0, mO);
    if (mO > 1e-5) rows.push({ symbol: 'O', value: mO });
  } else if (Math.abs(mC + mH - params.sampleMassG) > 0.05 * params.sampleMassG) {
    return {
      valid: false as const,
      error: `For pure hydrocarbon CₓHᵧ, m_C + m_H = ${(mC + mH).toFixed(3)} g differs significantly from sample mass ${params.sampleMassG.toFixed(3)} g (may contain O or other heteroatoms).`,
    };
  }

  const efRes = deriveEmpiricalAndMolecular(rows, 'mass', params.molecularMolarMass);
  if (!efRes.valid) {
    return { valid: false as const, error: efRes.error ?? 'Could not resolve empirical formula from combustion masses.' };
  }

  return {
    valid: true as const,
    massC: mC,
    massH: mH,
    massO: mO,
    pctC: (mC / params.sampleMassG) * 100,
    pctH: (mH / params.sampleMassG) * 100,
    pctO: (mO / params.sampleMassG) * 100,
    ...efRes,
  };
}

/**
 * Determines water of crystallization x in Salt·xH2O from mass loss on gentle heating (assuming no salt decomposition).
 */
export function analyzeHydrateHeating(params: {
  anhydrousFormula: string;
  hydratedSampleG: number;
  anhydrousResidueG: number;
}) {
  if (!Number.isFinite(params.hydratedSampleG) || params.hydratedSampleG <= 0) {
    return { valid: false as const, error: 'Hydrated sample mass must be > 0 g.' };
  }
  if (!Number.isFinite(params.anhydrousResidueG) || params.anhydrousResidueG <= 0) {
    return { valid: false as const, error: 'Anhydrous residue mass must be > 0 g.' };
  }
  if (params.anhydrousResidueG > params.hydratedSampleG) {
    return { valid: false as const, error: 'Anhydrous residue mass cannot exceed initial hydrated sample mass.' };
  }

  const saltInfo = calculateFormulaMass(params.anhydrousFormula);
  if (!saltInfo.valid) {
    return { valid: false as const, error: saltInfo.error ?? 'Invalid anhydrous salt formula.' };
  }

  const waterLostG = params.hydratedSampleG - params.anhydrousResidueG;
  const molesWater = waterLostG / 18;
  const molesSalt = params.anhydrousResidueG / saltInfo.molarMassGPerMol;
  const exactRatioX = molesWater / molesSalt;
  const nearestIntX = Math.round(exactRatioX);
  const percentWater = (waterLostG / params.hydratedSampleG) * 100;

  return {
    valid: true as const,
    anhydrousFormula: saltInfo.formula,
    anhydrousMolarMass: saltInfo.molarMassGPerMol,
    waterLostG,
    molesWater,
    molesSalt,
    exactRatioX,
    nearestIntX,
    percentWater,
    hydratedFormula: nearestIntX > 0 ? `${saltInfo.formula}·${nearestIntX}H2O` : saltInfo.formula,
  };
}

function parseSpeciesToken(tokenRaw: string): {
  valid: boolean;
  error?: string;
  coeff: number;
  formula: string;
  charge: number;
  state?: string;
} {
  let t = tokenRaw.trim();
  if (!t) return { valid: false, error: 'Empty species term in equation.', coeff: 1, formula: '', charge: 0 };

  let coeff = 1;
  const coeffMatch = t.match(/^([0-9]+)\s*(.+)$/);
  if (coeffMatch) {
    coeff = Number(coeffMatch[1]);
    t = coeffMatch[2].trim();
    if (coeff <= 0) return { valid: false, error: 'Coefficients must be positive integers.', coeff: 1, formula: '', charge: 0 };
  }

  let state: string | undefined;
  const stateMatch = t.match(/\((s|l|g|aq)\)$/);
  if (stateMatch) {
    state = stateMatch[1];
    t = t.slice(0, -stateMatch[0].length).trim();
  }

  let charge = 0;
  const caretCharge = t.match(/\^([0-9]*)([+-])$/);
  if (caretCharge) {
    const mag = caretCharge[1] ? Number(caretCharge[1]) : 1;
    charge = (caretCharge[2] === '+' ? 1 : -1) * mag;
    t = t.slice(0, -caretCharge[0].length).trim();
  } else {
    const unitCharge = t.match(/([+-])$/);
    if (unitCharge) {
      charge = unitCharge[1] === '+' ? 1 : -1;
      t = t.slice(0, -1).trim();
    }
  }

  const parsed = parseChemicalFormula(t);
  if (!parsed.valid) {
    return { valid: false, error: parsed.error ?? `Unsupported species '${tokenRaw}'.`, coeff, formula: t, charge };
  }

  return { valid: true, coeff, formula: parsed.formula, charge, state };
}

function splitEquationSide(sideRaw: string): string[] {
  const s = sideRaw.trim();
  if (!s) return [];
  const tokens: string[] = [];
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== '+') continue;
    const prev = i > 0 ? s[i - 1] : '';
    const nextRest = s.slice(i + 1);
    const isSpacedPlus = /\s/.test(prev) || /^\s/.test(nextRest);
    const isDirectNewSpecies = prev !== '^' && /^[0-9]*[A-Z]/.test(nextRest);
    if (isSpacedPlus || isDirectNewSpecies) {
      tokens.push(s.slice(start, i).trim());
      start = i + 1;
    }
  }
  tokens.push(s.slice(start).trim());
  return tokens.filter((x) => x.length > 0);
}

/**
 * Parses a custom user-entered equation string (e.g. "Fe + O2 -> Fe2O3" or "Ag+(aq) + Cl-(aq) -> AgCl(s)"),
 * validates notation deterministically, checks atom + charge balance, and solves smallest whole-number coefficients when balanced nullspace exists.
 */
export function parseCustomEquationString(rawEq: string) {
  const arrowParts = rawEq.split(/->|⟶|=>|=/);
  if (arrowParts.length !== 2) {
    return {
      valid: false as const,
      error: "Equation must contain exactly one reaction arrow ('->', '=>', or '=').",
    };
  }
  const rTokens = splitEquationSide(arrowParts[0]);
  const pTokens = splitEquationSide(arrowParts[1]);

  if (rTokens.length === 0 || pTokens.length === 0) {
    return { valid: false as const, error: 'Both reactant and product sides must contain at least one chemical species.' };
  }

  const rParsed = rTokens.map(parseSpeciesToken);
  const pParsed = pTokens.map(parseSpeciesToken);
  const bad = [...rParsed, ...pParsed].find((x) => !x.valid);
  if (bad) {
    return { valid: false as const, error: bad.error ?? 'Unsupported chemical notation.' };
  }

  const audit = analyzeAndBalanceEquation(
    rParsed.map((r) => ({ formula: r.formula, coeff: r.coeff })),
    pParsed.map((p) => ({ formula: p.formula, coeff: p.coeff }))
  );

  const lhsCharge = rParsed.reduce((s, r) => s + r.coeff * r.charge, 0);
  const rhsCharge = pParsed.reduce((s, p) => s + p.coeff * p.charge, 0);
  const hasCharge = [...rParsed, ...pParsed].some((x) => x.charge !== 0);
  const chargeBalanced = lhsCharge === rhsCharge;

  return {
    valid: true as const,
    reactants: rParsed,
    products: pParsed,
    elementAudit: audit.elementAudit,
    atomsBalanced: audit.isBalanced,
    chargeBalanced,
    hasCharge,
    lhsCharge,
    rhsCharge,
    isFullyBalanced: audit.isBalanced && chargeBalanced,
    isSimplestRatio: audit.isSimplestRatio && chargeBalanced,
    solvedReactantCoeffs: hasCharge ? null : audit.solvedReactantCoeffs,
    solvedProductCoeffs: hasCharge ? null : audit.solvedProductCoeffs,
  };
}

export interface IonicSpeciesDescriptor {
  formula: string;
  label: string;
  cationSymbol: string;
  cationCount: number;
  anionSymbol: string;
  anionCount: number;
  equation: string;
}

export const IONIC_DISSOCIATION_CATALOG: Record<string, IonicSpeciesDescriptor> = {
  NaCl: { formula: 'NaCl', label: 'Sodium chloride', cationSymbol: 'Na⁺', cationCount: 1, anionSymbol: 'Cl⁻', anionCount: 1, equation: '\\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}' },
  CaCl2: { formula: 'CaCl2', label: 'Calcium chloride', cationSymbol: 'Ca²⁺', cationCount: 1, anionSymbol: 'Cl⁻', anionCount: 2, equation: '\\ce{CaCl2(s) -> Ca^2+(aq) + 2Cl-(aq)}' },
  Na2CO3: { formula: 'Na2CO3', label: 'Sodium carbonate', cationSymbol: 'Na⁺', cationCount: 2, anionSymbol: 'CO₃²⁻', anionCount: 1, equation: '\\ce{Na2CO3(s) -> 2Na+(aq) + CO3^2-(aq)}' },
  'Ca(OH)2': { formula: 'Ca(OH)2', label: 'Calcium hydroxide', cationSymbol: 'Ca²⁺', cationCount: 1, anionSymbol: 'OH⁻', anionCount: 2, equation: '\\ce{Ca(OH)2(aq) -> Ca^2+(aq) + 2OH-(aq)}' },
  'Al2(SO4)3': { formula: 'Al2(SO4)3', label: 'Aluminium sulfate', cationSymbol: 'Al³⁺', cationCount: 2, anionSymbol: 'SO₄²⁻', anionCount: 3, equation: '\\ce{Al2(SO4)3(aq) -> 2Al^3+(aq) + 3SO4^2-(aq)}' },
};

/**
 * Computes formula units, cation/anion moles, and total ion count assuming 100% dissociation.
 */
export function analyzeIonicDissociation(params: { formula: string; moles: number }) {
  const desc = IONIC_DISSOCIATION_CATALOG[params.formula];
  if (!desc) return { valid: false as const, error: 'Unsupported ionic preset.' };
  if (!Number.isFinite(params.moles) || params.moles < 0) return { valid: false as const, error: 'Moles must be ≥ 0.' };

  const fInfo = calculateFormulaMass(desc.formula);
  const formulaUnits = params.moles * AVOGADRO_CONSTANT;
  const cationMoles = params.moles * desc.cationCount;
  const anionMoles = params.moles * desc.anionCount;
  const totalIonMoles = cationMoles + anionMoles;
  const totalIonsCount = totalIonMoles * AVOGADRO_CONSTANT;

  return {
    valid: true as const,
    descriptor: desc,
    molarMass: fInfo.molarMassGPerMol,
    massG: params.moles * fInfo.molarMassGPerMol,
    formulaUnits,
    cationMoles,
    anionMoles,
    totalIonMoles,
    totalIonsCount,
  };
}

/**
 * Computes Solution Molarity, Dilution (C1V1 = C2V2), and Acid-Base Stoichiometric Titration.
 */
export function computeSolutionStoichiometry(
  params:
    | { mode: 'molarity'; soluteFormula: string; soluteMassG: number; solutionVolML: number }
    | { mode: 'dilution'; c1Molar: number; v1ML: number; v2ML: number }
    | { mode: 'titration'; acidFormula: 'HCl' | 'H2SO4'; acidMolarity: number; acidVolML: number; baseMolarity: number }
) {
  if (params.mode === 'molarity') {
    const fInfo = calculateFormulaMass(params.soluteFormula);
    if (!fInfo.valid) return { valid: false as const, error: fInfo.error ?? 'Invalid solute formula.' };
    if (params.soluteMassG < 0 || params.solutionVolML <= 0) {
      return { valid: false as const, error: 'Solute mass must be ≥ 0 g and solution volume > 0 mL.' };
    }
    const moles = params.soluteMassG / fInfo.molarMassGPerMol;
    const volL = params.solutionVolML / 1000;
    const molarity = moles / volL;
    return { valid: true as const, mode: 'molarity' as const, molarMass: fInfo.molarMassGPerMol, moles, volL, molarity };
  }

  if (params.mode === 'dilution') {
    if (params.c1Molar < 0 || params.v1ML <= 0 || params.v2ML < params.v1ML) {
      return { valid: false as const, error: 'For valid dilution, require C₁ ≥ 0, V₁ > 0, and V₂ ≥ V₁.' };
    }
    const nSolute = params.c1Molar * (params.v1ML / 1000);
    const c2Molar = (params.c1Molar * params.v1ML) / params.v2ML;
    const solventAddedML = params.v2ML - params.v1ML;
    return { valid: true as const, mode: 'dilution' as const, nSolute, c2Molar, solventAddedML };
  }

  // Titration: HCl + NaOH (1:1) or H2SO4 + 2 NaOH (1:2)
  if (params.acidMolarity < 0 || params.acidVolML <= 0 || params.baseMolarity <= 0) {
    return { valid: false as const, error: 'Acid/base molarity and volumes must be positive.' };
  }
  const nAcid = params.acidMolarity * (params.acidVolML / 1000);
  const stoichNaOHPerAcid = params.acidFormula === 'H2SO4' ? 2 : 1;
  const nNaOHRequired = nAcid * stoichNaOHPerAcid;
  const requiredBaseVolL = nNaOHRequired / params.baseMolarity;
  const requiredBaseVolML = requiredBaseVolL * 1000;
  return {
    valid: true as const,
    mode: 'titration' as const,
    nAcid,
    stoichNaOHPerAcid,
    nNaOHRequired,
    requiredBaseVolML,
  };
}

/**
 * Solves 2x2 simultaneous mass-stoichiometry equations for a binary mixture yielding a common product (e.g. CO2 from CaCO3 + MgCO3).
 */
export function computeBinaryMixture(params: {
  formula1: string;
  formula2: string;
  prodPerMol1: number;
  prodPerMol2: number;
  productFormula: string;
  totalMixtureMassG: number;
  measuredProductMassG: number;
}) {
  const f1 = calculateFormulaMass(params.formula1);
  const f2 = calculateFormulaMass(params.formula2);
  const fp = calculateFormulaMass(params.productFormula);
  if (!f1.valid || !f2.valid || !fp.valid) {
    return { valid: false as const, error: 'Invalid component or product chemical formula.' };
  }
  if (params.totalMixtureMassG <= 0 || params.measuredProductMassG < 0) {
    return { valid: false as const, error: 'Mixture mass must be > 0 and product mass ≥ 0.' };
  }
  const M1 = f1.molarMassGPerMol;
  const M2 = f2.molarMassGPerMol;
  const nProd = params.measuredProductMassG / fp.molarMassGPerMol;

  // x + y = totalMixtureMassG
  // (prodPerMol1 / M1)*x + (prodPerMol2 / M2)*y = nProd
  const a = params.prodPerMol1 / M1;
  const b = params.prodPerMol2 / M2;
  const det = a - b;
  if (Math.abs(det) < 1e-12) {
    return { valid: false as const, error: 'Both components yield identical product per gram; composition is indeterminate.' };
  }

  const mass1 = (nProd - b * params.totalMixtureMassG) / det;
  const mass2 = params.totalMixtureMassG - mass1;
  if (mass1 < -1e-4 || mass2 < -1e-4) {
    const minProd = Math.min(a, b) * params.totalMixtureMassG * fp.molarMassGPerMol;
    const maxProd = Math.max(a, b) * params.totalMixtureMassG * fp.molarMassGPerMol;
    return {
      valid: false as const,
      error: `Measured ${params.productFormula} (${params.measuredProductMassG.toFixed(2)} g) lies outside the physical range [${minProd.toFixed(2)} g, ${maxProd.toFixed(2)} g] for this mixture.`,
    };
  }

  const m1Clean = Math.max(0, mass1);
  const m2Clean = Math.max(0, mass2);
  return {
    valid: true as const,
    M1,
    M2,
    molesProduct: nProd,
    mass1G: m1Clean,
    mass2G: m2Clean,
    pct1: (m1Clean / params.totalMixtureMassG) * 100,
    pct2: (m2Clean / params.totalMixtureMassG) * 100,
  };
}

