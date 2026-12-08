import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeStoichiometricRates,
  computeAverageRate,
  formatRateConstantUnit,
  solveInitialRatesOrders,
  evaluateZeroOrder,
  evaluateFirstOrder,
  computeGasPhaseFirstOrderK,
  evaluateSecondOrder,
  evaluateNthOrder,
  inferOrderFromHalfLives,
  computePseudoFirstOrder,
  computeParallelFirstOrder,
  computeBoltzmannActivationFraction,
  computeArrheniusK,
  solveArrheniusTwoTemperatures,
  computeArrheniusK2,
  computeCatalysisBoostFactor,
  computeReactionEnthalpyFromBarriers,
  computeCollisionTheoryRate,
} from '../chemKineticsEngine';

test('Stoichiometric rate normalization, initial-rates solver, and rate constant units', () => {
  // 2 N2O5 -> 4 NO2 + O2
  const r = computeStoichiometricRates({
    a: 2,
    b: 1,
    c: 4,
    d: 1,
    knownRate: 0.04,
    knownRole: 'C', // appearance NO2 = 0.04 => overall = 0.01 => N2O5 = 0.02 => O2 = 0.01
  });
  assert.ok(Math.abs(r.rateOverall - 0.01) < 1e-9);
  assert.ok(Math.abs(r.disappearanceA - 0.02) < 1e-9);
  assert.ok(Math.abs(r.appearanceD - 0.01) < 1e-9);

  assert.ok(Math.abs(computeAverageRate(0.03, 0.02, 0, 25, true) - 4e-4) < 1e-9);
  assert.equal(formatRateConstantUnit(0), 'mol L⁻¹ s⁻¹');
  assert.equal(formatRateConstantUnit(1), 's⁻¹');
  assert.equal(formatRateConstantUnit(2), 'L mol⁻¹ s⁻¹');

  const solved = solveInitialRatesOrders(
    { A0: 0.1, B0: 0.1, rate0: 0.02 },
    { A0: 0.2, B0: 0.1, rate0: 0.08 }, // double A -> 4x rate => order 2
    { A0: 0.1, B0: 0.2, rate0: 0.04 }  // double B -> 2x rate => order 1
  );
  assert.ok(Math.abs(solved.orderX - 2) < 1e-6);
  assert.ok(Math.abs(solved.orderY - 1) < 1e-6);
  assert.ok(Math.abs(solved.overallOrder - 3) < 1e-6);
});

test('Zero, First, Second, nth-order, Gas-phase pressure & Parallel integrated laws', () => {
  const z = evaluateZeroOrder({ R0: 1.0, k: 0.1, t: 4 });
  assert.ok(Math.abs(z.R_t - 0.6) < 1e-9);
  assert.ok(Math.abs(z.halfLife - 5) < 1e-9);
  assert.ok(Math.abs(z.completionTime - 10) < 1e-9);

  const f = evaluateFirstOrder({ R0: 1.0, k: Math.LN2 / 10, t: 30 });
  assert.ok(Math.abs(f.fractionRemaining - 0.125) < 1e-6);
  // t_99.9% = 10 * t_1/2 approx (ratio = log2(1000) = 9.9658)
  const ratio = f.timeForPercent(99.9) / f.halfLife;
  assert.ok(ratio > 9.95 && ratio < 10.0);

  // N2O5(g) -> N2O4(g) + 0.5 O2(g) or A -> B + C: p_i = 0.5 atm, p_t = 0.512 at t = 100 s => pA = 0.488
  const gas = computeGasPhaseFirstOrderK({ pInitial: 0.5, pTotalAtT: 0.512, t: 100, productGasCoeffSum: 2 });
  assert.ok(Math.abs(gas.pA_at_t - 0.488) < 1e-9);
  assert.ok(Math.abs(gas.k - Math.log(0.5 / 0.488) / 100) < 1e-8);

  const s = evaluateSecondOrder({ R0: 0.5, k: 0.2, t: 10 });
  assert.ok(Math.abs(s.halfLife - 10) < 1e-9);
  assert.ok(Math.abs(s.R_t - 0.25) < 1e-9);

  const nCheck = evaluateNthOrder({ orderN: 2, R0: 0.5, k: 0.2, t: 10 });
  assert.ok(Math.abs(nCheck.R_t - s.R_t) < 1e-6);

  const inf0 = inferOrderFromHalfLives({ R0_1: 1, tHalf_1: 10, R0_2: 2, tHalf_2: 20 });
  assert.ok(Math.abs(inf0.orderN - 0) < 1e-6);
  const inf2 = inferOrderFromHalfLives({ R0_1: 1, tHalf_1: 10, R0_2: 2, tHalf_2: 5 });
  assert.ok(Math.abs(inf2.orderN - 2) < 1e-6);

  const pseudo = computePseudoFirstOrder(0.002, 55.5);
  assert.ok(Math.abs(pseudo.kPrime - 0.111) < 1e-9);

  const par = computeParallelFirstOrder(0.03, 0.01, 10, 1.0);
  assert.ok(Math.abs(par.yieldFractionB - 0.75) < 1e-9);
});

test('Arrhenius temperature solver, Boltzmann fraction, catalysis speedup, and collision theory', () => {
  const fLow = computeBoltzmannActivationFraction(50, 300);
  const fHigh = computeBoltzmannActivationFraction(50, 310);
  assert.ok(fHigh / fLow > 1.8 && fHigh / fLow < 2.2);

  const arr = computeArrheniusK({ A: 1e10, Ea_kJ_mol: 50, T_K: 300 });
  const k2 = computeArrheniusK2({ k1: arr.k, T1_K: 300, T2_K: 310, Ea_kJ_mol: 50 });
  const back = solveArrheniusTwoTemperatures({ k1: arr.k, T1_K: 300, k2, T2_K: 310 });
  assert.ok(Math.abs(back.Ea_kJ_mol - 50) < 1e-6);

  const boost = computeCatalysisBoostFactor(20, 300);
  assert.ok(boost.speedupFactor > 3000 && boost.speedupFactor < 3100);

  const enth = computeReactionEnthalpyFromBarriers(45, 70);
  assert.equal(enth.deltaH_kJ_mol, -25);
  assert.equal(enth.thermicity, 'exothermic');

  const coll = computeCollisionTheoryRate({ stericP: 0.05, Z_AB: 1e11, Ea_kJ_mol: 50, T_K: 300 });
  assert.ok(Math.abs(coll.A_effective - 5e9) < 1e-6);
});
