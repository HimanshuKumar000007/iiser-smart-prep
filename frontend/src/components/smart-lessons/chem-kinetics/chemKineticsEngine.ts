import { THERMO_CONSTANTS } from '../chem-thermo/chemThermoEngine';
import { computeVantHoffK2, computeReactionQuotient } from '../chem-eq/chemEqEngine';

export { THERMO_CONSTANTS, computeVantHoffK2, computeReactionQuotient };

export const KINETICS_CONSTANTS = {
  R_J_MOL_K: THERMO_CONSTANTS.R_J_MOL_K,       // 8.314 J mol^-1 K^-1
  R_KJ_MOL_K: THERMO_CONSTANTS.R_KJ_MOL_K,     // 0.008314 kJ mol^-1 K^-1
  R_EXACT_J_MOL_K: 8.314462618,
  LN_2: Math.LN2,                              // 0.693147...
  LN_10: Math.LN10,                            // 2.302585...
} as const;

function normZero(x: number): number {
  return Math.abs(x) < 1e-14 ? 0 : x;
}

// ─── MODULE 01: STOICHIOMETRIC RATES ──────────────────────────────────────────────────────

export interface ReactionStoichiometry {
  a: number;
  b: number;
  c: number;
  d: number;
  rateOverall: number;
}

export function computeStoichiometricRates(params: {
  a: number;
  b: number;
  c: number;
  d: number;
  knownRate: number;
  knownRole: 'overall' | 'A' | 'B' | 'C' | 'D';
}): {
  rateOverall: number;
  disappearanceA: number; // positive magnitude -d[A]/dt
  disappearanceB: number; // positive magnitude -d[B]/dt
  appearanceC: number;    // +d[C]/dt
  appearanceD: number;    // +d[D]/dt
} {
  const { a, b, c, d, knownRate, knownRole } = params;
  if (a <= 0 || b <= 0 || c <= 0 || d <= 0) {
    throw new Error('Stoichiometric coefficients must be positive');
  }
  if (knownRate < 0) throw new Error('Reaction rate magnitude cannot be negative');

  let rateOverall = knownRate;
  if (knownRole === 'A') rateOverall = knownRate / a;
  else if (knownRole === 'B') rateOverall = knownRate / b;
  else if (knownRole === 'C') rateOverall = knownRate / c;
  else if (knownRole === 'D') rateOverall = knownRate / d;

  return {
    rateOverall: normZero(rateOverall),
    disappearanceA: normZero(a * rateOverall),
    disappearanceB: normZero(b * rateOverall),
    appearanceC: normZero(c * rateOverall),
    appearanceD: normZero(d * rateOverall),
  };
}

export function computeAverageRate(
  conc1: number,
  conc2: number,
  t1: number,
  t2: number,
  isReactant = true
): number {
  if (t2 <= t1) throw new Error('t2 must be strictly greater than t1');
  const deltaC = conc2 - conc1;
  return normZero((isReactant ? -deltaC : deltaC) / (t2 - t1));
}

// ─── MODULE 03: RATE LAW, ORDER & UNITS OF k ──────────────────────────────────────────────

export function formatRateConstantUnit(overallOrder: number): string {
  if (Number.isInteger(overallOrder)) {
    if (overallOrder === 0) return 'mol L⁻¹ s⁻¹';
    if (overallOrder === 1) return 's⁻¹';
    const molExp = 1 - overallOrder;
    const lExp = overallOrder - 1;
    const molPart = molExp === -1 ? 'mol⁻¹' : `mol^(${molExp})`;
    const lPart = lExp === 1 ? 'L' : `L^(${lExp})`;
    return `${lPart} ${molPart} s⁻¹`;
  }
  return `mol^(${(1 - overallOrder).toFixed(2)}) L^(${(overallOrder - 1).toFixed(2)}) s⁻¹`;
}

export function computeRateLawPower(
  k: number,
  concA: number,
  orderX: number,
  concB = 1,
  orderY = 0
): number {
  if (k < 0 || concA < 0 || concB < 0) throw new Error('k and concentrations must be non-negative');
  if (concA === 0 && orderX > 0) return 0;
  if (concB === 0 && orderY > 0) return 0;
  return normZero(k * Math.pow(concA, orderX) * Math.pow(concB, orderY));
}

export interface InitialRatesTrial {
  A0: number;
  B0: number;
  rate0: number;
}

export function solveInitialRatesOrders(
  trialRef: InitialRatesTrial,
  trialA: InitialRatesTrial, // varies A keeping B fixed
  trialB: InitialRatesTrial  // varies B keeping A fixed
): {
  orderX: number;
  orderY: number;
  overallOrder: number;
  k: number;
  unitString: string;
} {
  if (
    trialRef.A0 <= 0 ||
    trialRef.B0 <= 0 ||
    trialRef.rate0 <= 0 ||
    trialA.A0 <= 0 ||
    trialA.rate0 <= 0 ||
    trialB.B0 <= 0 ||
    trialB.rate0 <= 0
  ) {
    throw new Error('All concentrations and initial rates must be positive');
  }
  const ratioA = trialA.A0 / trialRef.A0;
  const ratioB = trialB.B0 / trialRef.B0;
  if (Math.abs(ratioA - 1) < 1e-9 || Math.abs(ratioB - 1) < 1e-9) {
    throw new Error('Trials varying A and B must change concentrations relative to reference');
  }
  const orderX = Math.log(trialA.rate0 / trialRef.rate0) / Math.log(ratioA);
  const orderY = Math.log(trialB.rate0 / trialRef.rate0) / Math.log(ratioB);
  const overallOrder = orderX + orderY;
  const k = trialRef.rate0 / (Math.pow(trialRef.A0, orderX) * Math.pow(trialRef.B0, orderY));
  return {
    orderX: normZero(orderX),
    orderY: normZero(orderY),
    overallOrder: normZero(overallOrder),
    k,
    unitString: formatRateConstantUnit(Math.round(overallOrder * 100) / 100),
  };
}

// ─── MODULES 04, 05, 06: INTEGRATED RATE EQUATIONS (0, 1, 2, n-th) ─────────────────────────

export function evaluateZeroOrder(params: {
  R0: number;
  k: number;
  t: number;
}): {
  R_t: number;
  productFormed: number;
  halfLife: number;
  completionTime: number;
  completed: boolean;
} {
  const { R0, k, t } = params;
  if (R0 <= 0 || k <= 0 || t < 0) throw new Error('R0 > 0, k > 0, t >= 0 required');
  const raw = R0 - k * t;
  const R_t = Math.max(0, raw);
  const completed = raw <= 0;
  return {
    R_t: normZero(R_t),
    productFormed: normZero(R0 - R_t),
    halfLife: R0 / (2 * k),
    completionTime: R0 / k,
    completed,
  };
}

export function evaluateFirstOrder(params: {
  R0: number;
  k: number;
  t: number;
}): {
  R_t: number;
  lnR_t: number;
  fractionRemaining: number;
  halfLife: number;
  timeForPercent: (pctReacted: number) => number;
} {
  const { R0, k, t } = params;
  if (R0 <= 0 || k <= 0 || t < 0) throw new Error('R0 > 0, k > 0, t >= 0 required');
  const R_t = R0 * Math.exp(-k * t);
  return {
    R_t,
    lnR_t: Math.log(R_t),
    fractionRemaining: R_t / R0,
    halfLife: Math.LN2 / k,
    timeForPercent: (pctReacted: number) => {
      if (pctReacted <= 0 || pctReacted >= 100) {
        throw new Error('Percent reacted must lie strictly in (0, 100)');
      }
      return -Math.log(1 - pctReacted / 100) / k;
    },
  };
}

// First-order constant-volume gas-phase reaction A(g) -> B(g) + C(g) (Δν_g = +1)
// or generalized A(g) -> nu_products Gases: p_t = p_i + (nu - 1)*x => x = (p_t - p_i)/(nu - 1), p_A = p_i - x
export function computeGasPhaseFirstOrderK(params: {
  pInitial: number;
  pTotalAtT: number;
  t: number;
  productGasCoeffSum?: number; // default 2 for A(g) -> B(g) + C(g) (2 moles gas per 1 mol A)
}): {
  pA_at_t: number;
  k: number;
  halfLife: number;
} {
  const { pInitial, pTotalAtT, t, productGasCoeffSum = 2 } = params;
  if (pInitial <= 0 || t <= 0) throw new Error('Initial pressure and time must be positive');
  const deltaNu = productGasCoeffSum - 1;
  if (deltaNu <= 0) throw new Error('Product gas stoichiometric sum must exceed 1');

  const pMax = pInitial * productGasCoeffSum;
  if (pTotalAtT < pInitial || pTotalAtT >= pMax) {
    throw new Error(`Total pressure p_t must satisfy p_i <= p_t < ${pMax.toFixed(4)}`);
  }
  const extentP = (pTotalAtT - pInitial) / deltaNu;
  const pA_at_t = pInitial - extentP;
  const k = Math.log(pInitial / pA_at_t) / t;
  return {
    pA_at_t,
    k: normZero(k),
    halfLife: k > 0 ? Math.LN2 / k : Infinity,
  };
}

export function evaluateSecondOrder(params: {
  R0: number;
  k: number;
  t: number;
}): {
  R_t: number;
  invR_t: number;
  halfLife: number;
} {
  const { R0, k, t } = params;
  if (R0 <= 0 || k <= 0 || t < 0) throw new Error('R0 > 0, k > 0, t >= 0 required');
  const invR_t = 1 / R0 + k * t;
  const R_t = 1 / invR_t;
  return {
    R_t,
    invR_t,
    halfLife: 1 / (k * R0),
  };
}

// General n-th order integrated law & half-life scaling (works cleanly for n != 1, delegates n = 1)
export function evaluateNthOrder(params: {
  orderN: number;
  R0: number;
  k: number;
  t: number;
}): {
  R_t: number;
  halfLife: number;
} {
  const { orderN, R0, k, t } = params;
  if (R0 <= 0 || k <= 0 || t < 0) throw new Error('R0 > 0, k > 0, t >= 0 required');

  if (Math.abs(orderN - 1) < 1e-6) {
    const f = evaluateFirstOrder({ R0, k, t });
    return { R_t: f.R_t, halfLife: f.halfLife };
  }
  if (Math.abs(orderN) < 1e-6) {
    const z = evaluateZeroOrder({ R0, k, t });
    return { R_t: z.R_t, halfLife: z.halfLife };
  }

  // [R]^(1-n) = [R]_0^(1-n) + (n - 1)*k*t
  const term = Math.pow(R0, 1 - orderN) + (orderN - 1) * k * t;
  const R_t = term <= 0 ? 0 : Math.pow(term, 1 / (1 - orderN));
  const halfLife = (Math.pow(2, orderN - 1) - 1) / ((orderN - 1) * k * Math.pow(R0, orderN - 1));
  return { R_t: normZero(R_t), halfLife };
}

// Determine reaction order from half-lives at two initial concentrations: t1/2 ∝ [R]0^(1 - n)
export function inferOrderFromHalfLives(params: {
  R0_1: number;
  tHalf_1: number;
  R0_2: number;
  tHalf_2: number;
}): {
  orderN: number;
} {
  const { R0_1, tHalf_1, R0_2, tHalf_2 } = params;
  if (R0_1 <= 0 || R0_2 <= 0 || tHalf_1 <= 0 || tHalf_2 <= 0) {
    throw new Error('Concentrations and half-lives must be positive');
  }
  if (Math.abs(R0_1 - R0_2) < 1e-12) {
    throw new Error('Initial concentrations must differ to infer order');
  }
  // ln(t2/t1) / ln(R2/R1) = 1 - n => n = 1 - ln(t2/t1) / ln(R2/R1)
  const oneMinusN = Math.log(tHalf_2 / tHalf_1) / Math.log(R0_2 / R0_1);
  return { orderN: normZero(1 - oneMinusN) };
}

export function computePseudoFirstOrder(
  kTrueSecondOrder: number,
  excessSpeciesConc: number
): {
  kPrime: number;
  tHalf_s: number;
} {
  if (kTrueSecondOrder <= 0 || excessSpeciesConc <= 0) {
    throw new Error('k and excess concentration must be positive');
  }
  const kPrime = kTrueSecondOrder * excessSpeciesConc;
  return { kPrime, tHalf_s: Math.LN2 / kPrime };
}

// Sequential/Parallel First-Order utility: A -> B & A -> C (overall k_eff = k1 + k2)
export function computeParallelFirstOrder(
  k1: number,
  k2: number,
  t: number,
  A0 = 1
): {
  kTotal: number;
  tHalfOverall: number;
  yieldFractionB: number;
  yieldFractionC: number;
  A_t: number;
  B_t: number;
  C_t: number;
} {
  if (k1 < 0 || k2 < 0 || k1 + k2 <= 0 || t < 0 || A0 <= 0) {
    throw new Error('Invalid parallel reaction parameters');
  }
  const kTotal = k1 + k2;
  const A_t = A0 * Math.exp(-kTotal * t);
  const reacted = A0 - A_t;
  const yieldFractionB = k1 / kTotal;
  const yieldFractionC = k2 / kTotal;
  return {
    kTotal,
    tHalfOverall: Math.LN2 / kTotal,
    yieldFractionB,
    yieldFractionC,
    A_t,
    B_t: reacted * yieldFractionB,
    C_t: reacted * yieldFractionC,
  };
}

// ─── MODULES 07, 08, 09, 10: ARRHENIUS, BOLTZMANN, CATALYSIS & COLLISION THEORY ──────────

export function computeBoltzmannActivationFraction(
  Ea_kJ_mol: number,
  T_K: number,
  R_J_mol_K: number = KINETICS_CONSTANTS.R_J_MOL_K
): number {
  if (Ea_kJ_mol < 0 || T_K <= 0) throw new Error('Ea >= 0 and T > 0 required');
  const exponent = -(Ea_kJ_mol * 1000) / (R_J_mol_K * T_K);
  return Math.exp(exponent);
}

// 3D Maxwell-Boltzmann kinetic energy distribution density f(E) = 2*sqrt(E/pi)*(1/RT)^(3/2)*exp(-E/RT)
// with E in kJ/mol, RT in kJ/mol
export function maxwellBoltzmannEnergyDensity(
  E_kJ_mol: number,
  T_K: number
): number {
  if (E_kJ_mol <= 0 || T_K <= 0) return 0;
  const RT_kJ = (KINETICS_CONSTANTS.R_J_MOL_K * T_K) / 1000;
  return (
    2 *
    Math.sqrt(E_kJ_mol / Math.PI) *
    Math.pow(1 / RT_kJ, 1.5) *
    Math.exp(-E_kJ_mol / RT_kJ)
  );
}

export function computeArrheniusK(params: {
  A: number;
  Ea_kJ_mol: number;
  T_K: number;
  R_J_mol_K?: number;
}): {
  k: number;
  lnK: number;
  boltzmannFraction: number;
} {
  const { A, Ea_kJ_mol, T_K, R_J_mol_K = KINETICS_CONSTANTS.R_J_MOL_K } = params;
  if (A <= 0 || Ea_kJ_mol < 0 || T_K <= 0) throw new Error('A > 0, Ea >= 0, T > 0 required');
  const boltzmannFraction = computeBoltzmannActivationFraction(Ea_kJ_mol, T_K, R_J_mol_K);
  const k = A * boltzmannFraction;
  const lnK = Math.log(A) - (Ea_kJ_mol * 1000) / (R_J_mol_K * T_K);
  return { k, lnK, boltzmannFraction };
}

export function solveArrheniusTwoTemperatures(params: {
  k1: number;
  T1_K: number;
  k2: number;
  T2_K: number;
  R_J_mol_K?: number;
}): {
  Ea_J_mol: number;
  Ea_kJ_mol: number;
  A: number;
} {
  const { k1, T1_K, k2, T2_K, R_J_mol_K = KINETICS_CONSTANTS.R_J_MOL_K } = params;
  if (k1 <= 0 || k2 <= 0 || T1_K <= 0 || T2_K <= 0) {
    throw new Error('k and T values must be positive');
  }
  if (Math.abs(T1_K - T2_K) < 1e-9) {
    throw new Error('T1 and T2 must be distinct');
  }
  const Ea_J_mol =
    (R_J_mol_K * Math.log(k2 / k1)) / (1 / T1_K - 1 / T2_K);
  const Ea_kJ_mol = Ea_J_mol / 1000;
  const A = k1 * Math.exp(Ea_J_mol / (R_J_mol_K * T1_K));
  return {
    Ea_J_mol: normZero(Ea_J_mol),
    Ea_kJ_mol: normZero(Ea_kJ_mol),
    A,
  };
}

export function computeArrheniusK2(params: {
  k1: number;
  T1_K: number;
  T2_K: number;
  Ea_kJ_mol: number;
  R_J_mol_K?: number;
}): number {
  const { k1, T1_K, T2_K, Ea_kJ_mol, R_J_mol_K = KINETICS_CONSTANTS.R_J_MOL_K } = params;
  if (k1 <= 0 || T1_K <= 0 || T2_K <= 0 || Ea_kJ_mol < 0) {
    throw new Error('Invalid Arrhenius parameters');
  }
  // Structurally identical to Van 't Hoff equation in chemEqEngine!
  const exponent = ((Ea_kJ_mol * 1000) / R_J_mol_K) * (1 / T1_K - 1 / T2_K);
  return k1 * Math.exp(exponent);
}

export function computeCatalysisBoostFactor(
  deltaEa_kJ_mol: number,
  T_K: number,
  R_J_mol_K: number = KINETICS_CONSTANTS.R_J_MOL_K
): {
  speedupFactor: number;
  log10Speedup: number;
} {
  if (T_K <= 0) throw new Error('T must be positive');
  const exponent = (deltaEa_kJ_mol * 1000) / (R_J_mol_K * T_K);
  const log10Speedup = exponent / Math.LN10;
  const speedupFactor = Math.abs(exponent) <= 700 ? Math.exp(exponent) : Infinity;
  return { speedupFactor, log10Speedup };
}

export function computeReactionEnthalpyFromBarriers(
  Ea_forward_kJ_mol: number,
  Ea_backward_kJ_mol: number
): {
  deltaH_kJ_mol: number;
  thermicity: 'exothermic' | 'endothermic' | 'thermoneutral';
} {
  const deltaH_kJ_mol = normZero(Ea_forward_kJ_mol - Ea_backward_kJ_mol);
  const thermicity =
    Math.abs(deltaH_kJ_mol) < 1e-6
      ? 'thermoneutral'
      : deltaH_kJ_mol < 0
      ? 'exothermic'
      : 'endothermic';
  return { deltaH_kJ_mol, thermicity };
}

export function computeCollisionTheoryRate(params: {
  stericP: number;
  Z_AB: number;
  Ea_kJ_mol: number;
  T_K: number;
  R_J_mol_K?: number;
}): {
  A_effective: number;
  boltzmannFraction: number;
  k: number;
} {
  const { stericP, Z_AB, Ea_kJ_mol, T_K, R_J_mol_K = KINETICS_CONSTANTS.R_J_MOL_K } = params;
  if (stericP <= 0 || stericP > 1 || Z_AB <= 0 || Ea_kJ_mol < 0 || T_K <= 0) {
    throw new Error('Require 0 < P <= 1, Z_AB > 0, Ea >= 0, T > 0');
  }
  const A_effective = stericP * Z_AB;
  const boltzmannFraction = computeBoltzmannActivationFraction(Ea_kJ_mol, T_K, R_J_mol_K);
  return {
    A_effective,
    boltzmannFraction,
    k: A_effective * boltzmannFraction,
  };
}
