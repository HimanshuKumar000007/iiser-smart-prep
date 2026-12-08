// Pure mathematical & chemical thermodynamics engine for Chemistry Chapter 07
// Strictly uses IUPAC / Chemistry sign convention:
//   ΔU = q + w, where w = -∫ P_ext dV
//   Expansion (ΔV > 0) => w < 0 (work done BY system)
//   Compression (ΔV < 0) => w > 0 (work done ON system)

export const THERMO_CONSTANTS = {
  R_J_MOL_K: 8.314,
  R_KJ_MOL_K: 0.008314,
  R_L_ATM_MOL_K: 0.082057,
  R_L_BAR_MOL_K: 0.083145,
  L_ATM_TO_J: 101.325,
  L_BAR_TO_J: 100.0,
  CAL_TO_J: 4.184,
  KB_J_K: 1.380649e-23,
  NA_MOL: 6.02214076e23,
} as const;

export type WorkConvention = 'chemistry' | 'physics';

export function convertWorkSign(w_J: number, from: WorkConvention, to: WorkConvention): number {
  if (from === to) return w_J;
  return -w_J;
}

export function lAtmToJoules(lAtm: number): number {
  return lAtm * THERMO_CONSTANTS.L_ATM_TO_J;
}

export function lBarToJoules(lBar: number): number {
  return lBar * THERMO_CONSTANTS.L_BAR_TO_J;
}

export function joulesToCal(joules: number): number {
  return joules / THERMO_CONSTANTS.CAL_TO_J;
}

// ─── PART A: FIRST LAW SIGN CONVENTION ───────────────────────────────────────

export interface FirstLawResult {
  q_J: number;
  w_J: number;
  deltaU_J: number;
  deltaU_kJ: number;
  energyDirection: 'increase' | 'decrease' | 'unchanged';
}

export function computeFirstLaw(q_J: number, w_J: number): FirstLawResult {
  const deltaU_J = q_J + w_J;
  const energyDirection =
    Math.abs(deltaU_J) < 1e-9
      ? 'unchanged'
      : deltaU_J > 0
      ? 'increase'
      : 'decrease';
  return {
    q_J,
    w_J,
    deltaU_J,
    deltaU_kJ: deltaU_J / 1000,
    energyDirection,
  };
}

// ─── PART B: CONSTANT EXTERNAL PRESSURE PV WORK ──────────────────────────────

export interface ConstantPWorkResult {
  P_ext_atm: number;
  V_i_L: number;
  V_f_L: number;
  deltaV_L: number;
  w_Latm: number;
  w_J: number;
  w_kJ: number;
  processType: 'expansion' | 'compression' | 'isochoric';
}

export function computeConstantPWork(
  P_ext_atm: number,
  V_i_L: number,
  V_f_L: number
): ConstantPWorkResult {
  const safeP = Math.max(0, P_ext_atm);
  const deltaV_L = V_f_L - V_i_L;
  const w_Latm = -safeP * deltaV_L || 0;
  const w_J = lAtmToJoules(w_Latm) || 0;
  const processType =
    Math.abs(deltaV_L) < 1e-9
      ? 'isochoric'
      : deltaV_L > 0
      ? 'expansion'
      : 'compression';
  return {
    P_ext_atm: safeP,
    V_i_L,
    V_f_L,
    deltaV_L,
    w_Latm,
    w_J,
    w_kJ: w_J / 1000,
    processType,
  };
}

// Multi-step isothermal approximation for PV simulator comparison
export function computeMultiStageIsothermalWork(
  n_mol: number,
  T_K: number,
  V_i_L: number,
  V_f_L: number,
  stages: number
): { w_J: number; w_kJ: number; points: { V: number; P_atm: number }[] } {
  const R_atm = THERMO_CONSTANTS.R_L_ATM_MOL_K;
  const N = Math.max(1, Math.round(stages));
  let w_Latm = 0;
  const points: { V: number; P_atm: number }[] = [];
  const dV = (V_f_L - V_i_L) / N;

  for (let i = 0; i < N; i++) {
    const vStart = V_i_L + i * dV;
    const vEnd = V_i_L + (i + 1) * dV;
    // External pressure set to the final equilibrium pressure of that step
    const P_step = (n_mol * R_atm * T_K) / Math.max(0.05, vEnd);
    w_Latm += -P_step * (vEnd - vStart);
    points.push({ V: vStart, P_atm: P_step });
    points.push({ V: vEnd, P_atm: P_step });
  }

  const w_J = lAtmToJoules(w_Latm);
  return { w_J, w_kJ: w_J / 1000, points };
}

// ─── PART C: REVERSIBLE ISOTHERMAL IDEAL GAS WORK ────────────────────────────

export interface IsothermalWorkResult {
  n_mol: number;
  T_K: number;
  V_i_L: number;
  V_f_L: number;
  w_J: number;
  w_kJ: number;
  q_J: number;
  q_kJ: number;
  deltaU_J: number;
  deltaH_J: number;
}

export function computeReversibleIsothermalIdealGas(
  n_mol: number,
  T_K: number,
  V_i_L: number,
  V_f_L: number,
  R_J_molK: number = THERMO_CONSTANTS.R_J_MOL_K
): IsothermalWorkResult {
  if (n_mol <= 0 || T_K <= 0 || V_i_L <= 0 || V_f_L <= 0) {
    throw new Error('Isothermal ideal-gas parameters must be strictly positive.');
  }
  // w = -n R T ln(V_f / V_i)
  const w_J = -n_mol * R_J_molK * T_K * Math.log(V_f_L / V_i_L) || 0;
  const deltaU_J = 0;
  const deltaH_J = 0;
  const q_J = -w_J || 0;
  return {
    n_mol,
    T_K,
    V_i_L,
    V_f_L,
    w_J,
    w_kJ: w_J / 1000,
    q_J,
    q_kJ: q_J / 1000,
    deltaU_J,
    deltaH_J,
  };
}

// ─── PART D: ENTHALPY vs INTERNAL ENERGY (ΔH = ΔU + Δn_g R T) ────────────────

export interface EnthalpyInternalEnergyResult {
  deltaU_kJ: number;
  deltaH_kJ: number;
  deltaNGas: number;
  T_K: number;
  pvTerm_kJ: number;
}

export function computeEnthalpyFromInternalEnergy(
  deltaU_kJ: number,
  deltaNGas: number,
  T_K: number,
  R_kJ_molK: number = THERMO_CONSTANTS.R_KJ_MOL_K
): EnthalpyInternalEnergyResult {
  const pvTerm_kJ = deltaNGas * R_kJ_molK * T_K;
  return {
    deltaU_kJ,
    deltaH_kJ: deltaU_kJ + pvTerm_kJ,
    deltaNGas,
    T_K,
    pvTerm_kJ,
  };
}

export function computeInternalEnergyFromEnthalpy(
  deltaH_kJ: number,
  deltaNGas: number,
  T_K: number,
  R_kJ_molK: number = THERMO_CONSTANTS.R_KJ_MOL_K
): EnthalpyInternalEnergyResult {
  const pvTerm_kJ = deltaNGas * R_kJ_molK * T_K;
  return {
    deltaU_kJ: deltaH_kJ - pvTerm_kJ,
    deltaH_kJ,
    deltaNGas,
    T_K,
    pvTerm_kJ,
  };
}

// ─── PART E & F: CALORIMETRY (COFFEE-CUP & BOMB) ────────────────────────────

export interface CoffeeCupCalorimetryInput {
  m_solution_g: number;
  c_solution_J_gK: number;
  C_cal_J_K?: number;
  deltaT_K: number;
  n_extent_mol?: number;
}

export interface CoffeeCupCalorimetryResult {
  q_sol_J: number;
  q_cal_J: number;
  q_rxn_J: number;
  q_rxn_kJ: number;
  deltaH_kJ_mol: number | null;
}

export function computeCoffeeCupCalorimetry(
  input: CoffeeCupCalorimetryInput
): CoffeeCupCalorimetryResult {
  const C_cal = input.C_cal_J_K ?? 0;
  const q_sol_J = input.m_solution_g * input.c_solution_J_gK * input.deltaT_K;
  const q_cal_J = C_cal * input.deltaT_K;
  const q_rxn_J = -(q_sol_J + q_cal_J);
  const q_rxn_kJ = q_rxn_J / 1000;
  const deltaH_kJ_mol =
    input.n_extent_mol && input.n_extent_mol > 0
      ? q_rxn_kJ / input.n_extent_mol
      : null;
  return { q_sol_J, q_cal_J, q_rxn_J, q_rxn_kJ, deltaH_kJ_mol };
}

export interface BombCalorimetryInput {
  C_cal_kJ_K: number;
  m_water_g?: number;
  c_water_J_gK?: number;
  deltaT_K: number;
  n_extent_mol?: number;
  deltaNGas?: number;
  T_K?: number;
}

export interface BombCalorimetryResult {
  q_total_kJ: number;
  q_rxn_kJ: number;
  deltaU_kJ_mol: number | null;
  deltaH_kJ_mol: number | null;
}

export function computeBombCalorimetry(
  input: BombCalorimetryInput
): BombCalorimetryResult {
  const water_kJ_K =
    ((input.m_water_g ?? 0) * (input.c_water_J_gK ?? THERMO_CONSTANTS.CAL_TO_J)) / 1000;
  const totalCap_kJ_K = input.C_cal_kJ_K + water_kJ_K;
  const q_total_kJ = totalCap_kJ_K * input.deltaT_K;
  const q_rxn_kJ = -q_total_kJ;

  let deltaU_kJ_mol: number | null = null;
  let deltaH_kJ_mol: number | null = null;
  if (input.n_extent_mol && input.n_extent_mol > 0) {
    deltaU_kJ_mol = q_rxn_kJ / input.n_extent_mol;
    const T_K = input.T_K ?? 298.15;
    const dng = input.deltaNGas ?? 0;
    deltaH_kJ_mol = deltaU_kJ_mol + dng * THERMO_CONSTANTS.R_KJ_MOL_K * T_K;
  }

  return { q_total_kJ, q_rxn_kJ, deltaU_kJ_mol, deltaH_kJ_mol };
}

// ─── PART G: HEAT CAPACITY, MAYER'S RELATION & KIRCHHOFF'S EQUATION ──────────

export type GasAtomicity = 'monatomic' | 'diatomic' | 'linear_poly' | 'nonlinear_poly';

export interface HeatCapacityResult {
  atomicity: GasAtomicity;
  dof: number;
  Cv_m_J_molK: number;
  Cp_m_J_molK: number;
  difference_J_molK: number;
  gamma: number;
}

export function getIdealGasHeatCapacities(
  atomicity: GasAtomicity,
  R_J_molK: number = THERMO_CONSTANTS.R_J_MOL_K
): HeatCapacityResult {
  // Translational + rotational active modes near 298 K (without high-T vibrational excitation)
  const dofMap: Record<GasAtomicity, number> = {
    monatomic: 3,
    diatomic: 5,
    linear_poly: 5,
    nonlinear_poly: 6,
  };
  const dof = dofMap[atomicity];
  const Cv_m_J_molK = (dof / 2) * R_J_molK;
  const Cp_m_J_molK = Cv_m_J_molK + R_J_molK;
  return {
    atomicity,
    dof,
    Cv_m_J_molK,
    Cp_m_J_molK,
    difference_J_molK: Cp_m_J_molK - Cv_m_J_molK,
    gamma: Cp_m_J_molK / Cv_m_J_molK,
  };
}

export function computeKirchhoffEnthalpy(
  deltaH_T1_kJ_mol: number,
  deltaCp_J_molK: number,
  T1_K: number,
  T2_K: number
): { deltaH_T2_kJ_mol: number; deltaH_shift_kJ_mol: number } {
  const deltaH_shift_kJ_mol = (deltaCp_J_molK * (T2_K - T1_K)) / 1000;
  return {
    deltaH_T2_kJ_mol: deltaH_T1_kJ_mol + deltaH_shift_kJ_mol,
    deltaH_shift_kJ_mol,
  };
}

// ─── PART H: HESS'S LAW RATIONAL & STATE-PRESERVING COMBINER ─────────────────

export interface Fraction {
  num: number;
  den: number;
}

function gcdInt(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function makeFraction(num: number, den = 1): Fraction {
  if (den === 0) throw new Error('Denominator cannot be zero');
  const sign = den < 0 ? -1 : 1;
  const n = Math.round(num * sign);
  const d = Math.round(Math.abs(den));
  const g = gcdInt(n, d);
  return { num: n / g, den: d / g };
}

export function toFraction(val: Fraction | number): Fraction {
  if (typeof val !== 'number') return makeFraction(val.num, val.den);
  // Exact support for integers, halves, thirds, quarters, sixths, eighths
  const commonDens = [1, 2, 3, 4, 6, 8, 12];
  for (const d of commonDens) {
    const scaled = val * d;
    if (Math.abs(scaled - Math.round(scaled)) < 1e-6) {
      return makeFraction(Math.round(scaled), d);
    }
  }
  return makeFraction(Math.round(val * 1000), 1000);
}

export function addFraction(a: Fraction, b: Fraction): Fraction {
  return makeFraction(a.num * b.den + b.num * a.den, a.den * b.den);
}

export function mulFraction(a: Fraction, b: Fraction): Fraction {
  return makeFraction(a.num * b.num, a.den * b.den);
}

export function formatFraction(f: Fraction): string {
  const norm = makeFraction(f.num, f.den);
  if (norm.num === 0) return '0';
  if (norm.den === 1) return `${norm.num}`;
  return `${norm.num}/${norm.den}`;
}

export type PhysicalState = 's' | 'l' | 'g' | 'aq';

export interface SpeciesTerm {
  formula: string;
  state: PhysicalState;
  coeff: Fraction | number;
}

export interface ThermochemicalStep {
  id: string;
  label: string;
  reactants: SpeciesTerm[];
  products: SpeciesTerm[];
  deltaH_kJ: number;
}

export interface CombinedSpeciesEntry {
  key: string; // e.g., "H2O(l)" — state-sensitive!
  formula: string;
  state: PhysicalState;
  coeff: Fraction;
}

export interface HessCombineResult {
  netReactants: CombinedSpeciesEntry[];
  netProducts: CombinedSpeciesEntry[];
  cancelledTerms: CombinedSpeciesEntry[];
  stateMismatchWarnings: string[];
  totalDeltaH_kJ: number;
  netEquationText: string;
}

export function combineHessSteps(
  steps: ThermochemicalStep[],
  multipliers: (Fraction | number)[]
): HessCombineResult {
  const netMap = new Map<string, { formula: string; state: PhysicalState; net: Fraction; totalAppeared: number }>();

  steps.forEach((step, idx) => {
    const mult = toFraction(multipliers[idx] ?? 0);
    if (mult.num === 0) return;

    // If mult < 0, reactants and products swap roles automatically via signed net accumulation!
    const addSide = (terms: SpeciesTerm[], sideSign: 1 | -1) => {
      terms.forEach((t) => {
        const c = toFraction(t.coeff);
        const signedDelta = mulFraction(mulFraction(c, mult), makeFraction(sideSign, 1));
        const key = `${t.formula}(${t.state})`;
        const existing = netMap.get(key);
        if (existing) {
          existing.net = addFraction(existing.net, signedDelta);
          existing.totalAppeared += Math.abs(signedDelta.num / signedDelta.den);
        } else {
          netMap.set(key, {
            formula: t.formula,
            state: t.state,
            net: signedDelta,
            totalAppeared: Math.abs(signedDelta.num / signedDelta.den),
          });
        }
      });
    };

    // Reactants contribute -1, Products contribute +1 (so net < 0 stays on reactant side, net > 0 on product side)
    addSide(step.reactants, -1);
    addSide(step.products, 1);
  });

  const netReactants: CombinedSpeciesEntry[] = [];
  const netProducts: CombinedSpeciesEntry[] = [];
  const cancelledTerms: CombinedSpeciesEntry[] = [];

  // Track formulas appearing with multiple distinct physical states to warn learners!
  const statesByFormula = new Map<string, Set<PhysicalState>>();

  netMap.forEach((entry, key) => {
    if (entry.net.num !== 0) {
      const set = statesByFormula.get(entry.formula) ?? new Set<PhysicalState>();
      set.add(entry.state);
      statesByFormula.set(entry.formula, set);
    }
    if (entry.net.num === 0) {
      cancelledTerms.push({
        key,
        formula: entry.formula,
        state: entry.state,
        coeff: makeFraction(0, 1),
      });
    } else if (entry.net.num < 0) {
      netReactants.push({
        key,
        formula: entry.formula,
        state: entry.state,
        coeff: makeFraction(-entry.net.num, entry.net.den),
      });
    } else {
      netProducts.push({
        key,
        formula: entry.formula,
        state: entry.state,
        coeff: entry.net,
      });
    }
  });

  const stateMismatchWarnings: string[] = [];
  statesByFormula.forEach((states, formula) => {
    if (states.size > 1) {
      stateMismatchWarnings.push(
        `${formula} appears in multiple physical states (${Array.from(states)
          .map((s) => `(${s})`)
          .join(', ')}); differing phases cannot cancel without an explicit phase-transition enthalpy!`
      );
    }
  });

  const totalDeltaH_kJ = steps.reduce((acc, step, idx) => {
    const m = toFraction(multipliers[idx] ?? 0);
    return acc + step.deltaH_kJ * (m.num / m.den);
  }, 0);

  const fmtSide = (list: CombinedSpeciesEntry[]) =>
    list.length === 0
      ? '—'
      : list
          .map((item) => {
            const cStr =
              item.coeff.num === 1 && item.coeff.den === 1
                ? ''
                : `${formatFraction(item.coeff)} `;
            return `${cStr}${item.formula}(${item.state})`;
          })
          .join(' + ');

  return {
    netReactants,
    netProducts,
    cancelledTerms,
    stateMismatchWarnings,
    totalDeltaH_kJ,
    netEquationText: `${fmtSide(netReactants)} -> ${fmtSide(netProducts)}`,
  };
}

// ─── PART I: STANDARD ENTHALPY OF REACTION FROM FORMATION ENTHALPIES ─────────

export interface FormationTerm {
  formula: string;
  coeff: number;
  deltaHf_kJ_mol: number;
}

export function computeReactionEnthalpyFromFormation(
  reactants: FormationTerm[],
  products: FormationTerm[]
): { deltaHr_kJ_mol: number; sumProducts: number; sumReactants: number } {
  const sumProducts = products.reduce((s, p) => s + p.coeff * p.deltaHf_kJ_mol, 0);
  const sumReactants = reactants.reduce((s, r) => s + r.coeff * r.deltaHf_kJ_mol, 0);
  return {
    deltaHr_kJ_mol: sumProducts - sumReactants,
    sumProducts,
    sumReactants,
  };
}

// ─── PART J: BOND ENTHALPY REACTION ESTIMATOR ────────────────────────────────

export interface BondTerm {
  bond: string;
  count: number;
  be_kJ_mol: number;
}

export function computeReactionEnthalpyFromBonds(
  broken: BondTerm[],
  formed: BondTerm[]
): { deltaHr_kJ_mol: number; energyBroken: number; energyFormed: number } {
  const energyBroken = broken.reduce((s, b) => s + b.count * b.be_kJ_mol, 0);
  const energyFormed = formed.reduce((s, b) => s + b.count * b.be_kJ_mol, 0);
  return {
    deltaHr_kJ_mol: energyBroken - energyFormed,
    energyBroken,
    energyFormed,
  };
}

// ─── PART K: ENTHALPY OF SOLUTION (LATTICE + HYDRATION) ──────────────────────

export interface SolutionEnthalpyResult {
  deltaH_lattice_kJ_mol: number; // Endothermic (+) for MX(s) -> M+(g) + X-(g)
  deltaH_hyd_kJ_mol: number; // Exothermic (-) for gaseous ions -> aq ions
  deltaH_sol_kJ_mol: number;
  thermalBehavior: 'endothermic' | 'exothermic' | 'thermoneutral';
}

export function computeEnthalpyOfSolution(
  deltaH_lattice_kJ_mol: number,
  deltaH_hyd_kJ_mol: number
): SolutionEnthalpyResult {
  const deltaH_sol_kJ_mol = deltaH_lattice_kJ_mol + deltaH_hyd_kJ_mol;
  const thermalBehavior =
    Math.abs(deltaH_sol_kJ_mol) < 1e-6
      ? 'thermoneutral'
      : deltaH_sol_kJ_mol > 0
      ? 'endothermic'
      : 'exothermic';
  return {
    deltaH_lattice_kJ_mol,
    deltaH_hyd_kJ_mol,
    deltaH_sol_kJ_mol,
    thermalBehavior,
  };
}

// ─── PART L & M: ENTROPY, MICROSTATES & SECOND LAW ───────────────────────────

export function computeGasExpansionEntropy(
  n_mol: number,
  V_i_L: number,
  V_f_L: number,
  R_J_molK: number = THERMO_CONSTANTS.R_J_MOL_K
): number {
  if (n_mol <= 0 || V_i_L <= 0 || V_f_L <= 0) {
    throw new Error('Moles and volumes must be positive');
  }
  return n_mol * R_J_molK * Math.log(V_f_L / V_i_L);
}

export function computeTemperatureEntropyChange(
  n_mol: number,
  C_m_J_molK: number,
  T_i_K: number,
  T_f_K: number
): number {
  if (n_mol <= 0 || T_i_K <= 0 || T_f_K <= 0) {
    throw new Error('Moles and temperatures must be positive');
  }
  return n_mol * C_m_J_molK * Math.log(T_f_K / T_i_K);
}

export function computePhaseTransitionEntropy(
  deltaH_trans_kJ_mol: number,
  T_trans_K: number
): number {
  if (T_trans_K <= 0) throw new Error('Transition temperature must be > 0 K');
  return (deltaH_trans_kJ_mol * 1000) / T_trans_K;
}

export function computeIdealMixingEntropy(
  nA: number,
  nB: number,
  identicalSpecies = false,
  R_J_molK: number = THERMO_CONSTANTS.R_J_MOL_K
): number {
  if (identicalSpecies || nA <= 0 || nB <= 0) return 0; // Gibbs paradox & pure limits
  const nTot = nA + nB;
  const xA = nA / nTot;
  const xB = nB / nTot;
  return -nTot * R_J_molK * (xA * Math.log(xA) + xB * Math.log(xB));
}

function nChooseKBigInt(n: number, k: number): bigint {
  if (k < 0 || k > n) return 0n;
  const r = Math.min(k, n - k);
  let res = 1n;
  for (let i = 1; i <= r; i++) {
    res = (res * BigInt(n - r + i)) / BigInt(i);
  }
  return res;
}

export function computeMicrostates(
  totalSites: number,
  particlesA: number,
  particlesB = 0
): { omega: bigint; lnOmega: number; molarEntropyEquiv_J_molK: number } {
  const M = Math.max(0, Math.round(totalSites));
  const nA = Math.max(0, Math.round(particlesA));
  const nB = Math.max(0, Math.round(particlesB));
  if (nA + nB > M) {
    return { omega: 0n, lnOmega: 0, molarEntropyEquiv_J_molK: 0 };
  }
  const omega = nChooseKBigInt(M, nA) * nChooseKBigInt(M - nA, nB);
  // Accurate ln(Omega) via BigInt bit-length/log approximation when Omega is huge
  const str = omega.toString();
  let lnOmega = 0;
  if (omega <= BigInt(Number.MAX_SAFE_INTEGER)) {
    lnOmega = Math.log(Number(omega));
  } else {
    const head = Number(str.slice(0, 15));
    const power10 = str.length - 15;
    lnOmega = Math.log(head) + power10 * Math.LN10;
  }
  const nTotal = Math.max(1, nA + nB);
  const molarEntropyEquiv_J_molK = (THERMO_CONSTANTS.R_J_MOL_K * lnOmega) / nTotal;
  return { omega, lnOmega, molarEntropyEquiv_J_molK };
}

export function computeUniverseEntropy(
  deltaS_sys_J_K: number,
  deltaH_sys_kJ: number,
  T_surr_K: number
): { deltaS_surr_J_K: number; deltaS_univ_J_K: number; isSpontaneous: boolean } {
  if (T_surr_K <= 0) throw new Error('Temperature must be positive');
  const deltaS_surr_J_K = (-deltaH_sys_kJ * 1000) / T_surr_K;
  const deltaS_univ_J_K = deltaS_sys_J_K + deltaS_surr_J_K;
  return {
    deltaS_surr_J_K,
    deltaS_univ_J_K,
    isSpontaneous: deltaS_univ_J_K > 1e-9,
  };
}

// ─── PART N: GIBBS FREE ENERGY & CROSSOVER TEMPERATURE VALIDATOR ──────────────

export type GibbsRegime =
  | 'spontaneous_all_T'
  | 'nonspontaneous_all_T'
  | 'spontaneous_low_T'
  | 'spontaneous_high_T'
  | 'constant_deltaG';

export interface GibbsEnergyResult {
  deltaH_kJ_mol: number;
  deltaS_J_molK: number;
  T_K: number;
  T_deltaS_kJ_mol: number;
  deltaG_kJ_mol: number;
  T_threshold_K: number | null;
  thresholdIsPhysical: boolean;
  regime: GibbsRegime;
  feasibility: 'spontaneous' | 'equilibrium' | 'nonspontaneous';
}

export function computeGibbsEnergy(
  deltaH_kJ_mol: number,
  deltaS_J_molK: number,
  T_K: number
): GibbsEnergyResult {
  if (T_K < 0) throw new Error('Kelvin temperature cannot be negative');
  const T_deltaS_kJ_mol = (T_K * deltaS_J_molK) / 1000;
  const deltaG_kJ_mol = deltaH_kJ_mol - T_deltaS_kJ_mol;

  let T_threshold_K: number | null = null;
  let thresholdIsPhysical = false;
  let regime: GibbsRegime = 'constant_deltaG';

  if (Math.abs(deltaS_J_molK) < 1e-12) {
    T_threshold_K = null;
    thresholdIsPhysical = false;
    regime = 'constant_deltaG';
  } else {
    const rawT = (deltaH_kJ_mol * 1000) / deltaS_J_molK;
    if (deltaH_kJ_mol < 0 && deltaS_J_molK > 0) {
      regime = 'spontaneous_all_T';
      T_threshold_K = null;
      thresholdIsPhysical = false;
    } else if (deltaH_kJ_mol > 0 && deltaS_J_molK < 0) {
      regime = 'nonspontaneous_all_T';
      T_threshold_K = null;
      thresholdIsPhysical = false;
    } else if (deltaH_kJ_mol < 0 && deltaS_J_molK < 0) {
      regime = 'spontaneous_low_T';
      T_threshold_K = rawT;
      thresholdIsPhysical = rawT > 0;
    } else if (deltaH_kJ_mol > 0 && deltaS_J_molK > 0) {
      regime = 'spontaneous_high_T';
      T_threshold_K = rawT;
      thresholdIsPhysical = rawT > 0;
    } else {
      // deltaH === 0, deltaS !== 0 -> threshold at 0 K
      T_threshold_K = 0;
      thresholdIsPhysical = false;
      regime = deltaS_J_molK > 0 ? 'spontaneous_all_T' : 'nonspontaneous_all_T';
    }
  }

  const feasibility =
    Math.abs(deltaG_kJ_mol) < 1e-9
      ? 'equilibrium'
      : deltaG_kJ_mol < 0
      ? 'spontaneous'
      : 'nonspontaneous';

  return {
    deltaH_kJ_mol,
    deltaS_J_molK,
    T_K,
    T_deltaS_kJ_mol,
    deltaG_kJ_mol,
    T_threshold_K,
    thresholdIsPhysical,
    regime,
    feasibility,
  };
}

// ─── PART O, P, Q: GIBBS ENERGY & CHEMICAL EQUILIBRIUM ENGINE ────────────────

export interface EquilibriumConstantResult {
  deltaG0_kJ_mol: number;
  T_K: number;
  lnK: number;
  log10K: number;
  K: number | null; // null if overflows standard IEEE-754 float (|lnK| > 700)
  scientificK: string;
}

export function computeEquilibriumFromDeltaG0(
  deltaG0_kJ_mol: number,
  T_K: number,
  R_J_molK: number = THERMO_CONSTANTS.R_J_MOL_K
): EquilibriumConstantResult {
  if (T_K <= 0) throw new Error('Temperature must be > 0 K');
  const R_kJ = R_J_molK / 1000;
  const lnK = -deltaG0_kJ_mol / (R_kJ * T_K);
  const log10K = lnK / Math.LN10;

  let K: number | null = null;
  if (Math.abs(lnK) <= 700) {
    K = Math.exp(lnK);
  }

  const exp10 = Math.floor(log10K);
  const mantissa = Math.pow(10, log10K - exp10);
  const scientificK =
    Math.abs(log10K) < 4
      ? Number(Math.pow(10, log10K)).toPrecision(4)
      : `${mantissa.toFixed(2)} × 10^${exp10}`;

  return { deltaG0_kJ_mol, T_K, lnK, log10K, K, scientificK };
}

export function computeDeltaG0FromK(
  K: number,
  T_K: number,
  R_J_molK: number = THERMO_CONSTANTS.R_J_MOL_K
): number {
  if (K <= 0 || T_K <= 0) throw new Error('K and T must be positive');
  return -(R_J_molK / 1000) * T_K * Math.log(K);
}

export interface ReactionDirectionResult {
  deltaG_kJ_mol: number;
  lnQOverK: number;
  direction: 'forward' | 'equilibrium' | 'reverse';
}

export function computeReactionGibbsFromQK(
  deltaG0_kJ_mol: number,
  Q: number,
  T_K: number,
  R_J_molK: number = THERMO_CONSTANTS.R_J_MOL_K
): ReactionDirectionResult {
  if (Q <= 0 || T_K <= 0) throw new Error('Reaction quotient Q and T must be > 0');
  const R_kJ = R_J_molK / 1000;
  const eq = computeEquilibriumFromDeltaG0(deltaG0_kJ_mol, T_K, R_J_molK);
  const lnQ = Math.log(Q);
  const lnQOverK = lnQ - eq.lnK;
  const deltaG_kJ_mol = R_kJ * T_K * lnQOverK;
  const direction =
    Math.abs(deltaG_kJ_mol) < 1e-6
      ? 'equilibrium'
      : deltaG_kJ_mol < 0
      ? 'forward'
      : 'reverse';
  return { deltaG_kJ_mol, lnQOverK, direction };
}

export interface IdealABCurvePoint {
  x: number; // extent fraction x = n_B / n_total in [0, 1]
  G_rel_kJ: number; // G(x) - G(0) relative to pure A
  Q: number; // x / (1 - x)
}

export function computeIdealABGibbsRelative(
  n_mol: number,
  deltaG0_kJ_mol: number,
  T_K: number,
  x: number,
  R_J_molK: number = THERMO_CONSTANTS.R_J_MOL_K
): number {
  const clampedX = Math.max(0, Math.min(1, x));
  const R_kJ = R_J_molK / 1000;
  // Use exact 0 ln 0 = 0 endpoint limit!
  const mixA = clampedX >= 1 ? 0 : (1 - clampedX) * Math.log(1 - clampedX);
  const mixB = clampedX <= 0 ? 0 : clampedX * Math.log(clampedX);
  return n_mol * (clampedX * deltaG0_kJ_mol + R_kJ * T_K * (mixA + mixB));
}

export function computeIdealABEquilibriumExtent(
  deltaG0_kJ_mol: number,
  T_K: number,
  R_J_molK: number = THERMO_CONSTANTS.R_J_MOL_K
): number {
  const R_kJ = R_J_molK / 1000;
  const z = deltaG0_kJ_mol / (R_kJ * T_K);
  // x_eq = K / (1 + K) = 1 / (1 + exp(deltaG0 / RT)), overflow-safe!
  if (z > 100) return 0;
  if (z < -100) return 1;
  return 1 / (1 + Math.exp(z));
}

export function generateIdealABCurve(
  n_mol: number,
  deltaG0_kJ_mol: number,
  T_K: number,
  steps = 50,
  R_J_molK: number = THERMO_CONSTANTS.R_J_MOL_K
): IdealABCurvePoint[] {
  const pts: IdealABCurvePoint[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = i / steps;
    pts.push({
      x,
      G_rel_kJ: computeIdealABGibbsRelative(n_mol, deltaG0_kJ_mol, T_K, x, R_J_molK),
      Q: x >= 1 ? Infinity : x / (1 - x),
    });
  }
  return pts;
}

// ─── PART R: ADIABATIC IDEAL GAS SOLVER & SYSTEM / NEUTRALIZATION TABLES ─────

export interface AdiabaticIdealGasResult {
  n_mol: number;
  atomicity: GasAtomicity;
  gamma: number;
  T1_K: number;
  T2_K: number;
  V1_L: number;
  V2_L: number;
  w_J: number;
  deltaU_J: number;
  deltaH_J: number;
}

export function computeReversibleAdiabaticIdealGas(
  n_mol: number,
  T1_K: number,
  V1_L: number,
  V2_L: number,
  atomicity: GasAtomicity = 'monatomic'
): AdiabaticIdealGasResult {
  if (n_mol <= 0 || T1_K <= 0 || V1_L <= 0 || V2_L <= 0) {
    throw new Error('Adiabatic ideal gas parameters must be strictly positive.');
  }
  const caps = getIdealGasHeatCapacities(atomicity);
  const T2_K = T1_K * Math.pow(V1_L / V2_L, caps.gamma - 1);
  const deltaU_J = n_mol * caps.Cv_m_J_molK * (T2_K - T1_K);
  const deltaH_J = n_mol * caps.Cp_m_J_molK * (T2_K - T1_K);
  // Adiabatic: q = 0 => w = deltaU (chemistry IUPAC sign)
  return {
    n_mol,
    atomicity,
    gamma: caps.gamma,
    T1_K,
    T2_K,
    V1_L,
    V2_L,
    w_J: deltaU_J,
    deltaU_J,
    deltaH_J,
  };
}

export interface NeutralizationBenchmark {
  id: string;
  acid: string;
  base: string;
  deltaHNeutKjEq: number;
  reason: string;
}

export const NEUTRALIZATION_ENTHALPY_BENCHMARKS: NeutralizationBenchmark[] = [
  { id: 'hcl_naoh', acid: 'HCl (Strong)', base: 'NaOH (Strong)', deltaHNeutKjEq: -57.1, reason: 'Complete dissociation → pure H⁺(aq) + OH⁻(aq) → H₂O(l) heat (-57.1 kJ/eq / -13.7 kcal/eq).' },
  { id: 'hno3_koh', acid: 'HNO₃ (Strong)', base: 'KOH (Strong)', deltaHNeutKjEq: -57.3, reason: 'Standard strong acid + strong base constant heat.' },
  { id: 'ch3cooh_naoh', acid: 'CH₃COOH (Weak)', base: 'NaOH (Strong)', deltaHNeutKjEq: -55.2, reason: 'Endothermic dissociation of weak CH₃COOH (~+1.9 kJ/eq) consumes part of the -57.1 kJ!' },
  { id: 'hcn_naoh', acid: 'HCN (Very Weak)', base: 'NaOH (Strong)', deltaHNeutKjEq: -12.1, reason: 'Very small Ka requires ~+45 kJ/eq to ionize HCN before neutralization.' },
  { id: 'hf_naoh', acid: 'HF (Weak — Anomaly!)', base: 'NaOH (Strong)', deltaHNeutKjEq: -68.6, reason: 'EXCEEDS -57.1! High exothermic hydration enthalpy of tiny F⁻ overrides HF ionization endothermicity!' },
];

export const THERMO_PROPERTY_BENCHMARKS = [
  { property: 'Temperature (T), Pressure (P), Density (ρ)', kind: 'Intensive', stateOrPath: 'State Function', note: 'Independent of system mass; additive ratio of two extensive quantities (m/V) becomes intensive.' },
  { property: 'Enthalpy (H), Internal Energy (U), Entropy (S), Gibbs (G)', kind: 'Extensive', stateOrPath: 'State Function', note: 'Depends linearly on moles n; dividing by n (H_m, U_m, S_m, G_m) yields INTENSIVE molar properties!' },
  { property: 'Heat Capacity (C) vs Specific/Molar Capacity (c, C_m)', kind: 'Extensive (C) vs Intensive (c, C_m)', stateOrPath: 'Path-coupled q/ΔT', note: 'Exam favorite: Heat capacity C = n C_m is EXTENSIVE, whereas molar C_m & specific heat c are INTENSIVE!' },
  { property: 'Work (w) & Heat (q)', kind: 'Path Quantities', stateOrPath: 'Path Function (not state!)', note: 'Depend on reversible vs irreversible route, YET sum (q + w = ΔU) is strictly a State Function!' },
  { property: 'EMF (E°_cell), Refractive Index, Mole Fraction, Boiling Pt', kind: 'Intensive', stateOrPath: 'State Function', note: 'Invariable when cutting sample or equilibrium mixture in half.' },
];
