// Shared Chemical & Ionic Equilibrium Engine for Chemistry Chapter 08
// Reuses Thermodynamics Gibbs & Equilibrium core functions from ../chem-thermo/chemThermoEngine

import {
  THERMO_CONSTANTS,
  computeEquilibriumFromDeltaG0,
  computeDeltaG0FromK,
  computeReactionGibbsFromQK,
  computeIdealABGibbsRelative,
  computeIdealABEquilibriumExtent,
  generateIdealABCurve,
} from '../chem-thermo/chemThermoEngine';

export {
  THERMO_CONSTANTS,
  computeEquilibriumFromDeltaG0,
  computeDeltaG0FromK,
  computeReactionGibbsFromQK,
  computeIdealABGibbsRelative,
  computeIdealABEquilibriumExtent,
  generateIdealABCurve,
};

// ─── 1. PHYSICAL EQUILIBRIUM MODELS ──────────────────────────────────────────

// Antoine equation constants for liquid water (1 °C to 100 °C):
// log10(P_mmHg) = A - B / (C + T_C), validated NIST/CRC Water Data
export function computeWaterVapourPressure(T_C: number): {
  P_mmHg: number;
  P_bar: number;
  P_atm: number;
  boilsAt1Atm: boolean;
} {
  const clampedT = Math.max(0, Math.min(120, T_C));
  const A = 8.07131;
  const B = 1730.63;
  const C = 233.426;
  const P_mmHg = Math.pow(10, A - B / (C + clampedT));
  const P_atm = P_mmHg / 760;
  const P_bar = P_atm * 1.01325;
  return {
    P_mmHg,
    P_bar,
    P_atm,
    boilsAt1Atm: P_mmHg >= 760,
  };
}

export function computeHenrysLawMoleFraction(P_gas_bar: number, K_H_bar: number): number {
  if (P_gas_bar < 0 || K_H_bar <= 0) {
    throw new Error('Partial pressure must be >= 0 and Henry constant K_H must be > 0');
  }
  return P_gas_bar / K_H_bar;
}

// ─── 2. DYNAMIC REVERSIBLE ELEMENTARY KINETICS MODEL (A ⇌ B) ─────────────────

export interface DynamicPoint {
  t: number;
  A: number;
  B: number;
  rf: number;
  rr: number;
  netRate: number;
}

export function computeDynamicReversibleTrajectory(
  A0: number,
  B0: number,
  kf: number,
  kr: number,
  tMax = 5,
  steps = 40
): {
  points: DynamicPoint[];
  A_eq: number;
  B_eq: number;
  K_eq: number;
} {
  if (kf <= 0 || kr <= 0 || A0 < 0 || B0 < 0) {
    throw new Error('Rate constants must be positive and initial concentrations non-negative');
  }
  const C = A0 + B0;
  const B_eq = (kf / (kf + kr)) * C;
  const A_eq = C - B_eq;
  const K_eq = kf / kr;
  const points: DynamicPoint[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * tMax;
    const B = B_eq + (B0 - B_eq) * Math.exp(-(kf + kr) * t);
    const A = C - B;
    const rf = kf * A;
    const rr = kr * B;
    points.push({ t, A, B, rf, rr, netRate: rf - rr });
  }
  return { points, A_eq, B_eq, K_eq };
}

// ─── 3. LAW OF MASS ACTION, Kc, Kp & VAN'T HOFF ─────────────────────────────

export type EquilibriumPhase = 'g' | 'aq' | 's' | 'l';

export interface EquilibriumSpeciesTerm {
  formula: string;
  phase: EquilibriumPhase;
  stoichSigned: number; // negative for reactants, positive for products
  activityOrConc: number;
}

export function computeReactionQuotient(species: EquilibriumSpeciesTerm[]): {
  lnQ: number;
  Q: number | null;
  deltaNGas: number;
} {
  let lnQ = 0;
  let deltaNGas = 0;
  for (const sp of species) {
    if (sp.phase === 'g') deltaNGas += sp.stoichSigned;
    if (sp.phase === 's' || sp.phase === 'l') continue; // pure solid/liquid has unit activity
    if (sp.activityOrConc <= 0) {
      return {
        lnQ: sp.stoichSigned > 0 ? -Infinity : Infinity,
        Q: sp.stoichSigned > 0 ? 0 : Infinity,
        deltaNGas,
      };
    }
    lnQ += sp.stoichSigned * Math.log(sp.activityOrConc);
  }
  const Q = Math.abs(lnQ) <= 700 ? Math.exp(lnQ) : null;
  return { lnQ, Q, deltaNGas };
}

export function computeKpFromKc(
  Kc: number,
  deltaNGas: number,
  T_K: number,
  R_gas: number = THERMO_CONSTANTS.R_L_BAR_MOL_K
): number {
  if (Kc <= 0 || T_K <= 0) throw new Error('Kc and T_K must be positive');
  return Kc * Math.pow(R_gas * T_K, deltaNGas);
}

export function computeKcFromKp(
  Kp: number,
  deltaNGas: number,
  T_K: number,
  R_gas: number = THERMO_CONSTANTS.R_L_BAR_MOL_K
): number {
  if (Kp <= 0 || T_K <= 0) throw new Error('Kp and T_K must be positive');
  return Kp / Math.pow(R_gas * T_K, deltaNGas);
}

export function manipulateEquilibriumConstant(
  K1: number,
  op: 'reverse' | 'scale' | 'combine',
  param = 1
): number {
  if (K1 <= 0) throw new Error('Equilibrium constant must be positive');
  if (op === 'reverse') return 1 / K1;
  if (op === 'scale') return Math.pow(K1, param);
  if (param <= 0) throw new Error('K2 must be positive');
  return K1 * param;
}

export function computeVantHoffK2(
  K1: number,
  deltaH0_kJ_mol: number,
  T1_K: number,
  T2_K: number
): { K2: number | null; lnRatio: number } {
  if (K1 <= 0 || T1_K <= 0 || T2_K <= 0) {
    throw new Error('K1, T1_K, and T2_K must be strictly positive');
  }
  const R_kJ = THERMO_CONSTANTS.R_KJ_MOL_K;
  const lnRatio = (-deltaH0_kJ_mol / R_kJ) * (1 / T2_K - 1 / T1_K);
  const lnK2 = Math.log(K1) + lnRatio;
  return {
    K2: Math.abs(lnK2) <= 700 ? Math.exp(lnK2) : null,
    lnRatio,
  };
}

// ─── 4. ICE TABLE & GENERAL REACTION EXTENT BISECTION SOLVER ─────────────────

export interface IceSpeciesInput {
  formula: string;
  phase: EquilibriumPhase;
  stoichSigned: number; // -reactant, +product
  initialConc: number;
}

export interface IceSolutionResult {
  xi: number;
  xiMin: number;
  xiMax: number;
  equilibriumConc: Record<string, number>;
  Q_verify: number;
  maxResidual: number;
}

export function solveIceExtent(
  species: IceSpeciesInput[],
  K: number
): IceSolutionResult {
  if (K <= 0) throw new Error('Equilibrium constant K must be > 0');

  let xiMin = -Infinity;
  let xiMax = Infinity;
  for (const sp of species) {
    if (sp.phase === 's' || sp.phase === 'l') continue;
    if (sp.initialConc < 0) throw new Error('Initial concentrations cannot be negative');
    if (sp.stoichSigned < 0) {
      // initialConc + stoichSigned * xi >= 0  =>  xi <= initialConc / (-stoichSigned)
      xiMax = Math.min(xiMax, sp.initialConc / -sp.stoichSigned);
    } else if (sp.stoichSigned > 0) {
      // initialConc + stoichSigned * xi >= 0  =>  xi >= -initialConc / stoichSigned
      xiMin = Math.max(xiMin, -sp.initialConc / sp.stoichSigned);
    }
  }

  if (!(xiMax >= xiMin)) {
    throw new Error('No physically feasible reaction extent interval');
  }

  const lnK = Math.log(K);
  const evalF = (xi: number) => {
    let lnQ = 0;
    for (const sp of species) {
      if (sp.phase === 's' || sp.phase === 'l') continue;
      const c = sp.initialConc + sp.stoichSigned * xi;
      if (c <= 0) return sp.stoichSigned > 0 ? -1e6 : 1e6;
      lnQ += sp.stoichSigned * Math.log(c);
    }
    return lnQ - lnK;
  };

  // Safe interior bracket avoiding boundary singularities
  const eps = Math.max(1e-12, (xiMax - xiMin) * 1e-12);
  let lo = xiMin + eps;
  let hi = xiMax - eps;
  for (let i = 0; i < 120; i++) {
    const mid = 0.5 * (lo + hi);
    if (evalF(mid) < 0) lo = mid;
    else hi = mid;
  }
  const xi = 0.5 * (lo + hi);
  const equilibriumConc: Record<string, number> = {};
  const verifyTerms: EquilibriumSpeciesTerm[] = [];
  for (const sp of species) {
    const eqC =
      sp.phase === 's' || sp.phase === 'l'
        ? sp.initialConc
        : Math.max(0, sp.initialConc + sp.stoichSigned * xi);
    equilibriumConc[sp.formula] = eqC;
    verifyTerms.push({
      formula: sp.formula,
      phase: sp.phase,
      stoichSigned: sp.stoichSigned,
      activityOrConc: eqC,
    });
  }
  const qCheck = computeReactionQuotient(verifyTerms);
  return {
    xi,
    xiMin,
    xiMax,
    equilibriumConc,
    Q_verify: qCheck.Q ?? K,
    maxResidual: Math.abs(qCheck.lnQ - lnK),
  };
}

export function computeGasDissociationAlpha(Kp: number, P_total: number): number {
  if (Kp < 0 || P_total <= 0) throw new Error('Kp >= 0 and P_total > 0 required');
  // PCl5(g) ⇌ PCl3(g) + Cl2(g): Kp = alpha^2 P / (1 - alpha^2)
  return Math.sqrt(Kp / (Kp + P_total));
}

// ─── 5. LE CHATELIER'S PRINCIPLE HELPER ──────────────────────────────────────

export function evaluatePressureShiftQ(
  Q_old: number,
  compressionFactor: number,
  deltaNGas: number
): { Q_new: number; direction: 'forward' | 'reverse' | 'none' } {
  const Q_new = Q_old * Math.pow(compressionFactor, deltaNGas);
  const diff = Math.log(Q_new) - Math.log(Q_old);
  const direction =
    Math.abs(diff) < 1e-9 ? 'none' : diff < 0 ? 'forward' : 'reverse';
  return { Q_new, direction };
}

// ─── 6. WATER IONIZATION & VALIDATED EXPERIMENTAL Kw REGISTRY ────────────────

export interface ValidatedKwEntry {
  tempC: number;
  Kw: number;
  pKw: number;
  neutralPH: number;
  source: string;
}

export const VALIDATED_KW_TABLE: ValidatedKwEntry[] = [
  { tempC: 0, Kw: 0.114e-14, pKw: 14.943, neutralPH: 7.472, source: 'IUPAC/CRC Pure Water' },
  { tempC: 10, Kw: 0.292e-14, pKw: 14.535, neutralPH: 7.267, source: 'IUPAC/CRC Pure Water' },
  { tempC: 25, Kw: 1.0e-14, pKw: 14.0, neutralPH: 7.0, source: 'NCERT 25 °C Standard' },
  { tempC: 37, Kw: 2.4e-14, pKw: 13.62, neutralPH: 6.81, source: 'Physiological 37 °C' },
  { tempC: 50, Kw: 5.48e-14, pKw: 13.261, neutralPH: 6.631, source: 'IUPAC/CRC Pure Water' },
  { tempC: 60, Kw: 9.61e-14, pKw: 13.017, neutralPH: 6.509, source: 'IUPAC/CRC Pure Water' },
  { tempC: 100, Kw: 51.3e-14, pKw: 12.29, neutralPH: 6.145, source: 'IUPAC/CRC Pure Water' },
];

// ─── 7. ACID–BASE pH & IONIZATION ENGINE ─────────────────────────────────────

export function computeStrongAcidPH(C_M: number, Kw = 1e-14): { H: number; OH: number; pH: number; pOH: number } {
  if (C_M < 0 || Kw <= 0) throw new Error('Concentration >= 0 and Kw > 0 required');
  // [H+]^2 - C [H+] - Kw = 0 -> exact root [H+] = (C + sqrt(C^2 + 4 Kw)) / 2
  const H = 0.5 * (C_M + Math.sqrt(C_M * C_M + 4 * Kw));
  const OH = Kw / H;
  return { H, OH, pH: -Math.log10(H), pOH: -Math.log10(OH) };
}

export function computeStrongBasePH(
  C_M: number,
  nu_OH = 1,
  Kw = 1e-14
): { H: number; OH: number; pH: number; pOH: number } {
  if (C_M < 0 || nu_OH <= 0 || Kw <= 0) throw new Error('Valid base inputs required');
  const Ceff = nu_OH * C_M;
  const OH = 0.5 * (Ceff + Math.sqrt(Ceff * Ceff + 4 * Kw));
  const H = Kw / OH;
  return { H, OH, pH: -Math.log10(H), pOH: -Math.log10(OH) };
}

export interface WeakAcidResult {
  approxH: number;
  approxPH: number;
  exactQuadH: number;
  exactQuadPH: number;
  exactWithWaterH: number;
  exactWithWaterPH: number;
  alpha: number;
  alphaPct: number;
  relApproxErrorPct: number;
  fivePercentValid: boolean;
}

export function solveWeakAcidExactWithWater(C_M: number, Ka: number, Kw = 1e-14): number {
  if (C_M <= 0) return Math.sqrt(Kw);
  // Solve f(logH) = h - Kw/h - C*Ka/(Ka + h) = 0 cleanly in log10 space
  let loLog = -10;
  let hiLog = 1;
  const f = (logH: number) => {
    const h = Math.pow(10, logH);
    return h - Kw / h - (C_M * Ka) / (Ka + h);
  };
  for (let i = 0; i < 100; i++) {
    const mid = 0.5 * (loLog + hiLog);
    if (f(mid) < 0) loLog = mid;
    else hiLog = mid;
  }
  return Math.pow(10, 0.5 * (loLog + hiLog));
}

export function computeWeakAcidPH(C_M: number, Ka: number, Kw = 1e-14): WeakAcidResult {
  if (C_M < 0 || Ka <= 0 || Kw <= 0) throw new Error('Invalid weak acid parameters');
  if (C_M === 0) {
    const h0 = Math.sqrt(Kw);
    const pH0 = -Math.log10(h0);
    return {
      approxH: h0,
      approxPH: pH0,
      exactQuadH: h0,
      exactQuadPH: pH0,
      exactWithWaterH: h0,
      exactWithWaterPH: pH0,
      alpha: 0,
      alphaPct: 0,
      relApproxErrorPct: 0,
      fivePercentValid: true,
    };
  }
  const approxH = Math.sqrt(Ka * C_M);
  // Catastrophic-cancellation-safe quadratic root: x = 2 Ka C / (Ka + sqrt(Ka^2 + 4 Ka C))
  const exactQuadH = (2 * Ka * C_M) / (Ka + Math.sqrt(Ka * Ka + 4 * Ka * C_M));
  const exactWithWaterH = solveWeakAcidExactWithWater(C_M, Ka, Kw);
  const alpha = exactQuadH / C_M;
  const alphaPct = alpha * 100;
  const relApproxErrorPct = Math.abs(approxH - exactQuadH) / exactQuadH * 100;

  return {
    approxH,
    approxPH: -Math.log10(approxH),
    exactQuadH,
    exactQuadPH: -Math.log10(exactQuadH),
    exactWithWaterH,
    exactWithWaterPH: -Math.log10(exactWithWaterH),
    alpha,
    alphaPct,
    relApproxErrorPct,
    fivePercentValid: alphaPct <= 5,
  };
}

export function computeWeakBasePH(C_M: number, Kb: number, Kw = 1e-14) {
  const acidSym = computeWeakAcidPH(C_M, Kb, Kw);
  const pKw = -Math.log10(Kw);
  return {
    approxOH: acidSym.approxH,
    approxPOH: acidSym.approxPH,
    approxPH: pKw - acidSym.approxPH,
    exactQuadOH: acidSym.exactQuadH,
    exactQuadPOH: acidSym.exactQuadPH,
    exactQuadPH: pKw - acidSym.exactQuadPH,
    exactWithWaterOH: acidSym.exactWithWaterH,
    exactWithWaterPH: pKw - acidSym.exactWithWaterPH,
    alpha: acidSym.alpha,
    alphaPct: acidSym.alphaPct,
    fivePercentValid: acidSym.fivePercentValid,
  };
}

export function computeDiproticFractions(pH: number, pKa1: number, pKa2: number) {
  const h = Math.pow(10, -pH);
  const Ka1 = Math.pow(10, -pKa1);
  const Ka2 = Math.pow(10, -pKa2);
  const D = h * h + Ka1 * h + Ka1 * Ka2;
  return {
    alpha0: (h * h) / D,
    alpha1: (Ka1 * h) / D,
    alpha2: (Ka1 * Ka2) / D,
  };
}

// ─── 8. SALT HYDROLYSIS ENGINE ───────────────────────────────────────────────

export type SaltClass = 'SASB' | 'WASB' | 'SAWB' | 'WAWB' | 'AMPHIPROTIC';

export interface SaltHydrolysisResult {
  Kh: number | null;
  degreeHydrolysisPct: number | null;
  pH: number;
  approxPH: number;
  classification: 'acidic' | 'basic' | 'neutral';
  equation: string;
}

export function computeSaltHydrolysisPH(params: {
  saltClass: SaltClass;
  C_M: number;
  Ka?: number;
  Kb?: number;
  Ka2?: number;
  Kw?: number;
}): SaltHydrolysisResult {
  const Kw = params.Kw ?? 1e-14;
  const pKw = -Math.log10(Kw);
  const C = Math.max(1e-12, params.C_M);
  const Ka = params.Ka ?? 1.8e-5;
  const Kb = params.Kb ?? 1.8e-5;
  const Ka2 = params.Ka2 ?? 4.7e-11;

  if (params.saltClass === 'SASB') {
    const pH = 0.5 * pKw;
    return {
      Kh: null,
      degreeHydrolysisPct: 0,
      pH,
      approxPH: pH,
      classification: 'neutral',
      equation: 'Na⁺(aq) + Cl⁻(aq) + H₂O(l) → Negligible Hydrolysis',
    };
  }

  if (params.saltClass === 'WASB') {
    const Kh = Kw / Ka;
    const baseExact = computeWeakBasePH(C, Kh, Kw);
    const pKa = -Math.log10(Ka);
    const approxPH = 0.5 * (pKw + pKa + Math.log10(C));
    return {
      Kh,
      degreeHydrolysisPct: baseExact.alphaPct,
      pH: baseExact.exactWithWaterPH,
      approxPH,
      classification: baseExact.exactWithWaterPH > 0.5 * pKw + 1e-4 ? 'basic' : 'neutral',
      equation: 'A⁻(aq) + H₂O(l) ⇌ HA(aq) + OH⁻(aq)',
    };
  }

  if (params.saltClass === 'SAWB') {
    const Kh = Kw / Kb;
    const acidExact = computeWeakAcidPH(C, Kh, Kw);
    const pKb = -Math.log10(Kb);
    const approxPH = 0.5 * (pKw - pKb - Math.log10(C));
    return {
      Kh,
      degreeHydrolysisPct: acidExact.alphaPct,
      pH: acidExact.exactWithWaterPH,
      approxPH,
      classification: acidExact.exactWithWaterPH < 0.5 * pKw - 1e-4 ? 'acidic' : 'neutral',
      equation: 'BH⁺(aq) + H₂O(l) ⇌ B(aq) + H₃O⁺(aq)',
    };
  }

  if (params.saltClass === 'WAWB') {
    const Kh = Kw / (Ka * Kb);
    const hf = Math.sqrt(Kh) / (1 + Math.sqrt(Kh));
    const pKa = -Math.log10(Ka);
    const pKb = -Math.log10(Kb);
    const pH = 0.5 * (pKw + pKa - pKb);
    const neutral = 0.5 * pKw;
    return {
      Kh,
      degreeHydrolysisPct: hf * 100,
      pH,
      approxPH: pH,
      classification: Math.abs(pH - neutral) < 1e-3 ? 'neutral' : pH < neutral ? 'acidic' : 'basic',
      equation: 'BH⁺(aq) + A⁻(aq) ⇌ B(aq) + HA(aq)',
    };
  }

  // AMPHIPROTIC (e.g., HCO3- where Ka = Ka1 and Ka2 = Ka2)
  const pKa1 = -Math.log10(Ka);
  const pKa2Val = -Math.log10(Ka2);
  const approxPH = 0.5 * (pKa1 + pKa2Val);
  // Exact amphiprotic [H+] ≈ sqrt((Ka1*Ka2*C + Ka1*Kw) / (Ka1 + C))
  const exactH = Math.sqrt((Ka * Ka2 * C + Ka * Kw) / (Ka + C));
  const exactPH = -Math.log10(exactH);
  const neutral = 0.5 * pKw;
  return {
    Kh: Kw / Ka,
    degreeHydrolysisPct: null,
    pH: exactPH,
    approxPH,
    classification: Math.abs(exactPH - neutral) < 1e-3 ? 'neutral' : exactPH < neutral ? 'acidic' : 'basic',
    equation: '2 HA⁻(aq) ⇌ H₂A(aq) + A²⁻(aq)',
  };
}

// ─── 9. BUFFER SOLUTION & BUFFER CAPACITY ENGINE ─────────────────────────────

export interface BufferStateResult {
  regime: 'buffer' | 'exhausted_to_weak_acid' | 'exhausted_to_weak_base' | 'excess_strong_acid' | 'excess_strong_base' | 'pure_water';
  exhausted: boolean;
  remainingWeak_mol: number;
  remainingConj_mol: number;
  pH: number;
  pOH: number;
  bufferCapacityBeta: number;
  message: string;
}

export function computeBufferState(params: {
  mode: 'acidic' | 'basic';
  nWeak_mol: number;
  nConj_mol: number;
  pK: number; // pKa for acidic buffer, pKb for basic buffer
  volume_L: number;
  addedStrongAcid_mol?: number;
  addedStrongBase_mol?: number;
  Kw?: number;
}): BufferStateResult {
  const Kw = params.Kw ?? 1e-14;
  const pKw = -Math.log10(Kw);
  const V = Math.max(1e-6, params.volume_L);
  const nH_add = params.addedStrongAcid_mol ?? 0;
  const nOH_add = params.addedStrongBase_mol ?? 0;
  const netAcidAdd = nH_add - nOH_add;

  let nW = params.nWeak_mol;
  let nC = params.nConj_mol;

  if (params.mode === 'acidic') {
    // Acidic buffer: HA (weak) + A- (conj base)
    nW = params.nWeak_mol + netAcidAdd;
    nC = params.nConj_mol - netAcidAdd;

    const Ka = Math.pow(10, -params.pK);
    if (nW > 1e-9 && nC > 1e-9) {
      // Valid Henderson-Hasselbalch domain + refined Van Slyke capacity
      const pH = params.pK + Math.log10(nC / nW);
      const h = Math.pow(10, -pH);
      const C_tot = (nW + nC) / V;
      const beta = 2.303 * ((C_tot * Ka * h) / Math.pow(Ka + h, 2) + h + Kw / h);
      return {
        regime: 'buffer',
        exhausted: false,
        remainingWeak_mol: nW,
        remainingConj_mol: nC,
        pH,
        pOH: pKw - pH,
        bufferCapacityBeta: beta,
        message: 'Active buffer regime: Henderson–Hasselbalch valid.',
      };
    }

    // Buffer exhaustion handling (never take log of <= 0!)
    if (nC <= 0 && nW > 0) {
      // All A- protonated into HA (+ possible excess H+)
      const excessH = Math.max(0, -nC) / V;
      const pH =
        excessH > 1e-9
          ? computeStrongAcidPH(excessH, Kw).pH
          : computeWeakAcidPH(nW / V, Ka, Kw).exactWithWaterPH;
      return {
        regime: excessH > 1e-9 ? 'excess_strong_acid' : 'exhausted_to_weak_acid',
        exhausted: true,
        remainingWeak_mol: Math.max(0, params.nWeak_mol + params.nConj_mol),
        remainingConj_mol: 0,
        pH,
        pOH: pKw - pH,
        bufferCapacityBeta: 0,
        message: 'Conjugate base exhausted! Switched from H–H to weak-acid / excess-H⁺ model.',
      };
    }

    if (nW <= 0 && nC > 0) {
      const excessOH = Math.max(0, -nW) / V;
      const pH =
        excessOH > 1e-9
          ? computeStrongBasePH(excessOH, 1, Kw).pH
          : computeWeakBasePH(nC / V, Kw / Ka, Kw).exactWithWaterPH;
      return {
        regime: excessOH > 1e-9 ? 'excess_strong_base' : 'exhausted_to_weak_base',
        exhausted: true,
        remainingWeak_mol: 0,
        remainingConj_mol: Math.max(0, params.nWeak_mol + params.nConj_mol),
        pH,
        pOH: pKw - pH,
        bufferCapacityBeta: 0,
        message: 'Weak acid exhausted! Switched from H–H to conjugate-base hydrolysis / excess-OH⁻ model.',
      };
    }
  } else {
    // Basic buffer: B (weak base) + BH+ (conj acid)
    // Adding H+ consumes B -> forms BH+; adding OH- consumes BH+ -> forms B
    nW = params.nWeak_mol - netAcidAdd; // B
    nC = params.nConj_mol + netAcidAdd; // BH+
    const Kb = Math.pow(10, -params.pK);
    const Ka_conj = Kw / Kb;

    if (nW > 1e-9 && nC > 1e-9) {
      const pOH = params.pK + Math.log10(nC / nW);
      const pH = pKw - pOH;
      const h = Math.pow(10, -pH);
      const C_tot = (nW + nC) / V;
      const beta = 2.303 * ((C_tot * Ka_conj * h) / Math.pow(Ka_conj + h, 2) + h + Kw / h);
      return {
        regime: 'buffer',
        exhausted: false,
        remainingWeak_mol: nW,
        remainingConj_mol: nC,
        pH,
        pOH,
        bufferCapacityBeta: beta,
        message: 'Active basic buffer regime: pOH = pKb + log([BH⁺]/[B]).',
      };
    }

    if (nW <= 0 && nC > 0) {
      const excessH = Math.max(0, -nW) / V;
      const pH =
        excessH > 1e-9
          ? computeStrongAcidPH(excessH, Kw).pH
          : computeWeakAcidPH(nC / V, Ka_conj, Kw).exactWithWaterPH;
      return {
        regime: excessH > 1e-9 ? 'excess_strong_acid' : 'exhausted_to_weak_acid',
        exhausted: true,
        remainingWeak_mol: 0,
        remainingConj_mol: Math.max(0, params.nWeak_mol + params.nConj_mol),
        pH,
        pOH: pKw - pH,
        bufferCapacityBeta: 0,
        message: 'Weak base B exhausted! Switched to conjugate acid / excess H⁺ calculation.',
      };
    }

    if (nC <= 0 && nW > 0) {
      const excessOH = Math.max(0, -nC) / V;
      const pH =
        excessOH > 1e-9
          ? computeStrongBasePH(excessOH, 1, Kw).pH
          : computeWeakBasePH(nW / V, Kb, Kw).exactWithWaterPH;
      return {
        regime: excessOH > 1e-9 ? 'excess_strong_base' : 'exhausted_to_weak_base',
        exhausted: true,
        remainingWeak_mol: Math.max(0, params.nWeak_mol + params.nConj_mol),
        remainingConj_mol: 0,
        pH,
        pOH: pKw - pH,
        bufferCapacityBeta: 0,
        message: 'Conjugate acid BH⁺ exhausted! Switched to weak base / excess OH⁻ calculation.',
      };
    }
  }

  return {
    regime: 'pure_water',
    exhausted: true,
    remainingWeak_mol: 0,
    remainingConj_mol: 0,
    pH: 0.5 * pKw,
    pOH: 0.5 * pKw,
    bufferCapacityBeta: 0,
    message: 'No buffer components remaining.',
  };
}

// ─── 10. SOLUBILITY PRODUCT, COMMON-ION & PRECIPITATION ENGINE ───────────────

export function computePureWaterMolarSolubility(
  Ksp: number,
  m: number,
  n: number
): { s_M: number; cationConc_M: number; anionConc_M: number } {
  if (Ksp <= 0 || m <= 0 || n <= 0) throw new Error('Ksp, m, n must be positive');
  const coeffProd = Math.pow(m, m) * Math.pow(n, n);
  const s_M = Math.pow(Ksp / coeffProd, 1 / (m + n));
  return {
    s_M,
    cationConc_M: m * s_M,
    anionConc_M: n * s_M,
  };
}

export function computeCommonIonSolubility(
  Ksp: number,
  C_commonAnion: number,
  m = 1,
  n = 1
): { s_exact_M: number; s_approx_M: number; supersaturated: boolean } {
  if (Ksp <= 0 || C_commonAnion < 0 || m <= 0 || n <= 0) {
    throw new Error('Invalid solubility parameters');
  }
  if (C_commonAnion === 0) {
    const pure = computePureWaterMolarSolubility(Ksp, m, n);
    return { s_exact_M: pure.s_M, s_approx_M: pure.s_M, supersaturated: false };
  }
  if (m === 1 && n === 1) {
    // Stable quadratic: s = 2 Ksp / (C + sqrt(C^2 + 4 Ksp))
    const s_exact_M = (2 * Ksp) / (C_commonAnion + Math.sqrt(C_commonAnion * C_commonAnion + 4 * Ksp));
    const s_approx_M = Ksp / C_commonAnion;
    return { s_exact_M, s_approx_M, supersaturated: false };
  }
  // General bisection on (m*s)^m * (C + n*s)^n = Ksp
  let lo = 0;
  let hi = Math.pow(Ksp / (Math.pow(m, m) * Math.pow(n, n)), 1 / (m + n)) * 2 + 1;
  const evalFn = (s: number) => Math.pow(m * s, m) * Math.pow(C_commonAnion + n * s, n) - Ksp;
  for (let i = 0; i < 90; i++) {
    const mid = 0.5 * (lo + hi);
    if (evalFn(mid) < 0) lo = mid;
    else hi = mid;
  }
  const s_exact_M = 0.5 * (lo + hi);
  const s_approx_M = Math.pow(Ksp / (Math.pow(m, m) * Math.pow(C_commonAnion, n)), 1 / m);
  return { s_exact_M, s_approx_M, supersaturated: false };
}

export function predictSymmetricABPrecipitation(params: {
  C_A: number;
  V_A_L: number;
  C_B: number;
  V_B_L: number;
  Ksp: number;
}): {
  A0_mixed: number;
  B0_mixed: number;
  Qsp: number;
  status: 'unsaturated' | 'saturated' | 'precipitate_favoured';
  precipitatedConc_M: number;
  A_eq_M: number;
  B_eq_M: number;
} {
  const V_tot = params.V_A_L + params.V_B_L;
  if (V_tot <= 0 || params.Ksp <= 0) throw new Error('Total volume and Ksp must be positive');
  const A0_mixed = (params.C_A * params.V_A_L) / V_tot;
  const B0_mixed = (params.C_B * params.V_B_L) / V_tot;
  const Qsp = A0_mixed * B0_mixed;

  if (Math.abs(Qsp - params.Ksp) / params.Ksp < 1e-6) {
    return {
      A0_mixed,
      B0_mixed,
      Qsp,
      status: 'saturated',
      precipitatedConc_M: 0,
      A_eq_M: A0_mixed,
      B_eq_M: B0_mixed,
    };
  }
  if (Qsp < params.Ksp) {
    return {
      A0_mixed,
      B0_mixed,
      Qsp,
      status: 'unsaturated',
      precipitatedConc_M: 0,
      A_eq_M: A0_mixed,
      B_eq_M: B0_mixed,
    };
  }
  // Solve (A0 - x)(B0 - x) = Ksp for 0 <= x <= min(A0, B0)
  // x^2 - (A0 + B0) x + (A0 B0 - Ksp) = 0
  // Smaller physical root: x = 2(A0 B0 - Ksp) / ((A0 + B0) + sqrt((A0 - B0)^2 + 4 Ksp))
  const sum = A0_mixed + B0_mixed;
  const diff = A0_mixed - B0_mixed;
  const disc = Math.sqrt(diff * diff + 4 * params.Ksp);
  const x = (2 * (Qsp - params.Ksp)) / (sum + disc);
  return {
    A0_mixed,
    B0_mixed,
    Qsp,
    status: 'precipitate_favoured',
    precipitatedConc_M: x,
    A_eq_M: Math.max(0, A0_mixed - x),
    B_eq_M: Math.max(0, B0_mixed - x),
  };
}

export function computeHydroxideThresholdPH(
  Ksp: number,
  C_metal: number,
  n_OH: number,
  Kw = 1e-14
): { OH_crit_M: number; pOH_crit: number; pH_crit: number } {
  if (Ksp <= 0 || C_metal <= 0 || n_OH <= 0 || Kw <= 0) {
    throw new Error('Ksp, metal concentration, n_OH, and Kw must be positive');
  }
  const OH_crit_M = Math.pow(Ksp / C_metal, 1 / n_OH);
  const pOH_crit = -Math.log10(OH_crit_M);
  const pKw = -Math.log10(Kw);
  return {
    OH_crit_M,
    pOH_crit,
    pH_crit: pKw - pOH_crit,
  };
}

// ─── 11. VALIDATED NCERT / IAT CHAPTER 8 BENCHMARK REGISTRIES ──────────────────

export interface AcidBaseBenchmark {
  name: string;
  formula: string;
  kind: 'Weak Acid' | 'Weak Base';
  K_298: number;
  pK: number;
  note: string;
}

export const COMMON_ACID_BASE_BENCHMARKS: AcidBaseBenchmark[] = [
  { name: 'Hydrofluoric acid', formula: 'HF', kind: 'Weak Acid', K_298: 6.8e-4, pK: 3.17, note: 'Strongest hydrohalic weak acid in water' },
  { name: 'Formic acid', formula: 'HCOOH', kind: 'Weak Acid', K_298: 1.8e-4, pK: 3.74, note: 'No electron-donating CH₃ group -> stronger than CH₃COOH' },
  { name: 'Acetic acid', formula: 'CH₃COOH', kind: 'Weak Acid', K_298: 1.8e-5, pK: 4.74, note: 'Classic buffer partner with Na⁺ CH₃COO⁻' },
  { name: 'Hydrocyanic acid', formula: 'HCN', kind: 'Weak Acid', K_298: 4.9e-10, pK: 9.31, note: 'Ultra-weak acid; CN⁻ hydrolyses strongly (basic)' },
  { name: 'Ammonia (aq)', formula: 'NH₃ / NH₄OH', kind: 'Weak Base', K_298: 1.8e-5, pK: 4.74, note: 'Equal pKb to pKa(CH₃COOH) -> NH₄CH₃COO pH ≈ 7.00!' },
  { name: 'Pyridine', formula: 'C₅H₅N', kind: 'Weak Base', K_298: 1.7e-9, pK: 8.77, note: 'sp² N lone pair less basic than aliphatic NH₃' },
];

export interface SaltKspBenchmark {
  salt: string;
  stoichLabel: string;
  m: number;
  n: number;
  Ksp_298: number;
  note: string;
}

export const SPARINGLY_SOLUBLE_SALTS_BENCHMARKS: SaltKspBenchmark[] = [
  { salt: 'AgCl', stoichLabel: '1:1 (s²)', m: 1, n: 1, Ksp_298: 1.8e-10, note: 'Pure water s = 1.34×10⁻⁵ M; white curdy ppt' },
  { salt: 'BaSO₄', stoichLabel: '1:1 (s²)', m: 1, n: 1, Ksp_298: 1.1e-10, note: 'Insoluble in dilute mineral acids (weak-acid anion absent)' },
  { salt: 'Ag₂CrO₄', stoichLabel: '2:1 (4s³)', m: 2, n: 1, Ksp_298: 1.1e-12, note: 'Lower Ksp than AgCl yet HIGHER molar solubility (~6.5×10⁻⁵ M)!' },
  { salt: 'CaF₂', stoichLabel: '1:2 (4s³)', m: 1, n: 2, Ksp_298: 3.9e-11, note: 'Solubility increases in acid via F⁻ + H⁺ → HF' },
  { salt: 'Fe(OH)₃', stoichLabel: '1:3 (27s⁴)', m: 1, n: 3, Ksp_298: 2.8e-39, note: 'Precipitates early in NH₄OH + NH₄Cl (Group III)' },
];

export interface IndicatorBenchmark {
  indicator: string;
  pK_In: number;
  range: string;
  acidColour: string;
  baseColour: string;
  idealTitration: string;
}

export const INDICATOR_PH_RANGES: IndicatorBenchmark[] = [
  { indicator: 'Methyl Orange', pK_In: 3.7, range: '3.1 – 4.4', acidColour: 'Red', baseColour: 'Yellow', idealTitration: 'Strong Acid + Weak Base (HCl vs NH₃)' },
  { indicator: 'Bromothymol Blue', pK_In: 7.0, range: '6.0 – 7.6', acidColour: 'Yellow', baseColour: 'Blue', idealTitration: 'Strong Acid + Strong Base (HCl vs NaOH)' },
  { indicator: 'Phenolphthalein', pK_In: 9.3, range: '8.3 – 10.0', acidColour: 'Colourless', baseColour: 'Pink', idealTitration: 'Weak Acid + Strong Base (CH₃COOH vs NaOH)' },
];

