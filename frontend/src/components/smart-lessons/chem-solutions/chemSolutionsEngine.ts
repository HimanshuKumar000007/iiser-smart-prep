// Shared Solution Chemistry Calculation Engine (Chemistry Chapter 10)
// Reuses Thermodynamics (THERMO_CONSTANTS, entropy of mixing) & Equilibrium (Henry's law, water P_vap)

import { THERMO_CONSTANTS, computeIdealMixingEntropy } from '../chem-thermo/chemThermoEngine';
import { computeHenrysLawMoleFraction, computeWaterVapourPressure } from '../chem-eq/chemEqEngine';

export {
  THERMO_CONSTANTS,
  computeIdealMixingEntropy,
  computeHenrysLawMoleFraction,
  computeWaterVapourPressure,
};

// ─── 1. UNIVERSAL CONCENTRATION & CONVERSION SUITE ───────────────────────────

export function computeMassPercent(wSolute_g: number, wSolvent_g: number): number {
  const total = wSolute_g + wSolvent_g;
  if (wSolute_g < 0 || wSolvent_g < 0 || total <= 0) {
    throw new Error('Non-negative masses with positive total required');
  }
  return (wSolute_g / total) * 100;
}

export function computeMolarity(nSolute_mol: number, VSolution_mL: number): number {
  if (nSolute_mol < 0 || VSolution_mL <= 0) {
    throw new Error('Non-negative moles and positive solution volume required');
  }
  return (nSolute_mol * 1000) / VSolution_mL;
}

export function computeMolality(nSolute_mol: number, wSolvent_g: number): number {
  if (nSolute_mol < 0 || wSolvent_g <= 0) {
    throw new Error('Non-negative moles and positive solvent mass required');
  }
  return (nSolute_mol * 1000) / wSolvent_g;
}

export function computeMoleFractions(n1: number, n2: number): { x1: number; x2: number } {
  const tot = n1 + n2;
  if (n1 < 0 || n2 < 0 || tot <= 0) {
    throw new Error('Non-negative moles with positive total required');
  }
  return { x1: n1 / tot, x2: n2 / tot };
}

export function computePpmMass(wSolute_mg: number, wSolution_kg: number): number {
  if (wSolute_mg < 0 || wSolution_kg <= 0) throw new Error('Invalid ppm inputs');
  return wSolute_mg / wSolution_kg;
}

export function computeDilutionMolarity(C1: number, V1: number, V2: number): number {
  if (C1 < 0 || V1 < 0 || V2 <= 0) throw new Error('Valid non-negative C1/V1 and V2 > 0 required');
  return (C1 * V1) / V2;
}

export function computeMixingMolarity(C1: number, V1: number, C2: number, V2: number): number {
  const Vf = V1 + V2;
  if (Vf <= 0) throw new Error('Total mixed volume must be positive');
  return (C1 * V1 + C2 * V2) / Vf;
}

export function convertFromMassPercent(params: {
  massPct: number;
  density_g_mL: number;
  M_solute_g_mol: number;
  M_solvent_g_mol: number;
}): {
  molality: number;
  molarity: number;
  xSolute: number;
  xSolvent: number;
  ppm: number;
} {
  const { massPct: p, density_g_mL: d, M_solute_g_mol: M2, M_solvent_g_mol: M1 } = params;
  if (p < 0 || p >= 100 || d <= 0 || M2 <= 0 || M1 <= 0) {
    throw new Error('Requires 0 <= mass% < 100, positive density, and positive molar masses');
  }
  // 100 g solution basis: p g solute, (100 - p) g solvent
  const n2 = p / M2;
  const n1 = (100 - p) / M1;
  const molality = (1000 * p) / (M2 * (100 - p));
  const molarity = (10 * d * p) / M2;
  const xSolute = n2 / (n1 + n2);
  const xSolvent = 1 - xSolute;
  return {
    molality,
    molarity,
    xSolute,
    xSolvent,
    ppm: p * 1e4,
  };
}

export function convertMolarityToMolality(
  C: number,
  density_g_mL: number,
  M_solute_g_mol: number
): number {
  const solventMass_g = 1000 * density_g_mL - C * M_solute_g_mol;
  if (C < 0 || density_g_mL <= 0 || solventMass_g <= 0) {
    throw new Error('Invalid solution density/molarity yielding non-positive solvent mass');
  }
  return (1000 * C) / solventMass_g;
}

export function convertMolalityToMoleFraction(molality: number, M_solvent_g_mol: number): number {
  if (molality < 0 || M_solvent_g_mol <= 0) throw new Error('Invalid molality or molar mass');
  return (molality * M_solvent_g_mol) / (1000 + molality * M_solvent_g_mol);
}

// ─── 2. RAOULT'S LAW & NON-IDEAL MARGULES VLE ENGINE ─────────────────────────

export interface IdealVLEResult {
  x1: number;
  x2: number;
  p1: number;
  p2: number;
  P_total: number;
  y1: number;
  y2: number;
}

export function computeIdealBinaryVLE(
  p1Deg: number,
  p2Deg: number,
  x2: number
): IdealVLEResult {
  if (p1Deg < 0 || p2Deg < 0 || x2 < 0 || x2 > 1) {
    throw new Error('Pressures must be >= 0 and mole fraction x2 in [0, 1]');
  }
  const x1 = 1 - x2;
  const p1 = x1 * p1Deg;
  const p2 = x2 * p2Deg;
  const P_total = p1 + p2;
  const y1 = P_total > 0 ? p1 / P_total : x1;
  const y2 = P_total > 0 ? p2 / P_total : x2;
  return { x1, x2, p1, p2, P_total, y1, y2 };
}

export function computeIdealDewPressure(p1Deg: number, p2Deg: number, y2: number): number {
  if (p1Deg <= 0 || p2Deg <= 0 || y2 < 0 || y2 > 1) throw new Error('Invalid dew inputs');
  const y1 = 1 - y2;
  return 1 / (y1 / p1Deg + y2 / p2Deg);
}

export interface MargulesPoint {
  x1: number;
  x2: number;
  gamma1: number;
  gamma2: number;
  p1: number;
  p2: number;
  P_total: number;
  y1: number;
  y2: number;
}

export function computeSymmetricMargulesPoint(
  p1Deg: number,
  p2Deg: number,
  x1: number,
  A: number
): MargulesPoint {
  const clampedX1 = Math.max(0, Math.min(1, x1));
  const x2 = 1 - clampedX1;
  const gamma1 = Math.exp(A * x2 * x2);
  const gamma2 = Math.exp(A * clampedX1 * clampedX1);
  const p1 = clampedX1 * gamma1 * p1Deg;
  const p2 = x2 * gamma2 * p2Deg;
  const P_total = p1 + p2;
  const y1 = P_total > 0 ? p1 / P_total : clampedX1;
  const y2 = 1 - y1;
  return { x1: clampedX1, x2, gamma1, gamma2, p1, p2, P_total, y1, y2 };
}

export interface MargulesAzeotropeResult {
  exists: boolean;
  x1?: number;
  y1?: number;
  P_az?: number;
  type?: 'minimum_boiling' | 'maximum_boiling';
}

export function findSymmetricMargulesAzeotrope(
  p1Deg: number,
  p2Deg: number,
  A: number
): MargulesAzeotropeResult {
  if (p1Deg <= 0 || p2Deg <= 0 || Math.abs(A) < 1e-6) {
    return { exists: false };
  }
  const x1Cand = 0.5 * (1 + Math.log(p1Deg / p2Deg) / A);
  if (!(x1Cand > 1e-4 && x1Cand < 1 - 1e-4)) {
    return { exists: false };
  }
  const pt = computeSymmetricMargulesPoint(p1Deg, p2Deg, x1Cand, A);
  if (Math.abs(pt.y1 - pt.x1) > 1e-4) {
    return { exists: false };
  }
  return {
    exists: true,
    x1: pt.x1,
    y1: pt.y1,
    P_az: pt.P_total,
    type: A > 0 ? 'minimum_boiling' : 'maximum_boiling',
  };
}

// ─── 3. SOLVENT CONSTANTS & COLLIGATIVE PROPERTIES ───────────────────────────

export interface SolventReference {
  id: string;
  name: string;
  formula: string;
  molarMass_g_mol: number;
  Tb_K: number;
  Kb_K_kg_mol: number;
  Tf_K: number;
  Kf_K_kg_mol: number;
  source: string;
}

export const SOLVENT_DATABASE: SolventReference[] = [
  {
    id: 'water',
    name: 'Water',
    formula: 'H₂O',
    molarMass_g_mol: 18.015,
    Tb_K: 373.15,
    Kb_K_kg_mol: 0.512,
    Tf_K: 273.15,
    Kf_K_kg_mol: 1.86,
    source: 'NCERT Class 12 Rounded Standard',
  },
  {
    id: 'benzene',
    name: 'Benzene',
    formula: 'C₆H₆',
    molarMass_g_mol: 78.11,
    Tb_K: 353.25,
    Kb_K_kg_mol: 2.53,
    Tf_K: 278.65,
    Kf_K_kg_mol: 5.12,
    source: 'NCERT / CRC Reference',
  },
  {
    id: 'camphor',
    name: 'Camphor (Cryoscopy)',
    formula: 'C₁₀H₁₆O',
    molarMass_g_mol: 152.23,
    Tb_K: 482.2,
    Kb_K_kg_mol: 5.95,
    Tf_K: 451.5,
    Kf_K_kg_mol: 37.7,
    source: 'CRC Cryoscopic Reference',
  },
];

export function computeRelativeVapourPressureLowering(params: {
  p1Deg: number;
  n1_mol: number;
  n2_mol: number;
  i?: number;
}): {
  r_exact: number;
  r_dilute: number;
  deltaP_exact: number;
  deltaP_dilute: number;
  pSolution_exact: number;
} {
  const i = params.i ?? 1;
  const effN2 = i * params.n2_mol;
  if (params.p1Deg < 0 || params.n1_mol <= 0 || params.n2_mol < 0 || i <= 0) {
    throw new Error('Invalid vapour pressure lowering inputs');
  }
  const r_exact = effN2 / (params.n1_mol + effN2);
  const r_dilute = effN2 / params.n1_mol;
  return {
    r_exact,
    r_dilute,
    deltaP_exact: params.p1Deg * r_exact,
    deltaP_dilute: params.p1Deg * r_dilute,
    pSolution_exact: params.p1Deg * (1 - r_exact),
  };
}

export function computeBoilingPointElevation(Kb: number, molality: number, i = 1): number {
  if (Kb <= 0 || molality < 0 || i <= 0) throw new Error('Invalid boiling elevation inputs');
  return i * Kb * molality;
}

export function computeFreezingPointDepression(Kf: number, molality: number, i = 1): number {
  if (Kf <= 0 || molality < 0 || i <= 0) throw new Error('Invalid freezing depression inputs');
  return i * Kf * molality;
}

export function computeOsmoticPressure(
  molarity_mol_L: number,
  T_K: number,
  i = 1,
  R_L_atm: number = THERMO_CONSTANTS.R_L_ATM_MOL_K
): number {
  if (molarity_mol_L < 0 || T_K <= 0 || i <= 0) {
    throw new Error('Molarity >= 0, T > 0 K, and i > 0 required');
  }
  return i * molarity_mol_L * R_L_atm * T_K;
}

export function evaluateOsmoticFlow(params: {
  iL: number;
  CL: number;
  iR: number;
  CR: number;
  T_K: number;
  P_L_atm: number;
  P_R_atm: number;
}): {
  piL_atm: number;
  piR_atm: number;
  deltaPi_atm: number;
  deltaP_atm: number;
  netFlowDirection: 'to_right' | 'equilibrium' | 'to_left';
} {
  const piL_atm = computeOsmoticPressure(params.CL, params.T_K, params.iL);
  const piR_atm = computeOsmoticPressure(params.CR, params.T_K, params.iR);
  const deltaPi_atm = piR_atm - piL_atm;
  const deltaP_atm = params.P_R_atm - params.P_L_atm;
  const netDriving = deltaPi_atm - deltaP_atm;
  const netFlowDirection =
    Math.abs(netDriving) < 1e-6
      ? 'equilibrium'
      : netDriving > 0
      ? 'to_right'
      : 'to_left';
  return { piL_atm, piR_atm, deltaPi_atm, deltaP_atm, netFlowDirection };
}

export function computeMolarMassFromFreezingDepression(params: {
  w2_g: number;
  w1_g: number;
  Kf: number;
  deltaTf_K: number;
  i?: number;
}): number {
  const i = params.i ?? 1;
  if (params.w2_g <= 0 || params.w1_g <= 0 || params.Kf <= 0 || params.deltaTf_K <= 0 || i <= 0) {
    throw new Error('Positive solute mass, solvent mass, Kf, ΔTf, and i required');
  }
  return (1000 * i * params.Kf * params.w2_g) / (params.deltaTf_K * params.w1_g);
}

// ─── 4. ABNORMAL MOLAR MASSES & VAN'T HOFF FACTOR ────────────────────────────

export function computeVantHoffDissociation(nu: number, alpha: number): number {
  if (nu < 2 || alpha < 0 || alpha > 1) {
    throw new Error('Requires nu >= 2 and 0 <= alpha <= 1');
  }
  return 1 + alpha * (nu - 1);
}

export function computeDissociationAlphaFromI(i: number, nu: number): number {
  if (nu < 2 || i < 1 || i > nu) {
    throw new Error('Requires nu >= 2 and 1 <= i <= nu');
  }
  return (i - 1) / (nu - 1);
}

export function computeVantHoffAssociation(nMer: number, alpha: number): number {
  if (nMer < 2 || alpha < 0 || alpha > 1) {
    throw new Error('Requires nMer >= 2 and 0 <= alpha <= 1');
  }
  return 1 - alpha * (1 - 1 / nMer);
}

export function computeAssociationAlphaFromI(i: number, nMer: number): number {
  if (nMer < 2 || i < 1 / nMer - 1e-9 || i > 1 + 1e-9) {
    throw new Error('Requires nMer >= 2 and 1/n <= i <= 1');
  }
  const clamped = Math.max(1 / nMer, Math.min(1, i));
  return (nMer * (1 - clamped)) / (nMer - 1);
}

export function computeApparentMolarMass(M_normal: number, i: number): number {
  if (M_normal <= 0 || i <= 0) throw new Error('Normal molar mass and i must be positive');
  return M_normal / i;
}
