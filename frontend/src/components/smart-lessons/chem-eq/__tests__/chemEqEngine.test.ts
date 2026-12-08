import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeWaterVapourPressure,
  computeHenrysLawMoleFraction,
  computeDynamicReversibleTrajectory,
  computeKpFromKc,
  computeKcFromKp,
  manipulateEquilibriumConstant,
  computeVantHoffK2,
  solveIceExtent,
  computeGasDissociationAlpha,
  evaluatePressureShiftQ,
  VALIDATED_KW_TABLE,
  computeStrongAcidPH,
  computeWeakAcidPH,
  computeWeakBasePH,
  computeDiproticFractions,
  computeSaltHydrolysisPH,
  computeBufferState,
  computePureWaterMolarSolubility,
  computeCommonIonSolubility,
  predictSymmetricABPrecipitation,
  computeHydroxideThresholdPH,
  COMMON_ACID_BASE_BENCHMARKS,
  SPARINGLY_SOLUBLE_SALTS_BENCHMARKS,
  INDICATOR_PH_RANGES,
} from '../chemEqEngine';

test('Chapter 8 Engine: Physical vapour pressure, Henry law & Dynamic reversible trajectory', () => {
  const vp100 = computeWaterVapourPressure(100);
  assert.ok(Math.abs(vp100.P_mmHg - 760) < 2, `Expected ~760 mmHg at 100 C, got ${vp100.P_mmHg}`);
  assert.equal(vp100.boilsAt1Atm, true);

  const vp25 = computeWaterVapourPressure(25);
  assert.ok(vp25.P_mmHg > 22 && vp25.P_mmHg < 25, `Expected ~23.8 mmHg at 25 C, got ${vp25.P_mmHg}`);
  assert.equal(vp25.boilsAt1Atm, false);

  const xO2 = computeHenrysLawMoleFraction(0.21, 34860);
  assert.ok(Math.abs(xO2 - 0.21 / 34860) < 1e-12);

  const traj = computeDynamicReversibleTrajectory(1.0, 0.0, 0.8, 0.2, 10, 40);
  assert.ok(Math.abs(traj.K_eq - 4.0) < 1e-12);
  assert.ok(Math.abs(traj.A_eq - 0.2) < 1e-12);
  assert.ok(Math.abs(traj.B_eq - 0.8) < 1e-12);
  const last = traj.points[traj.points.length - 1];
  assert.ok(Math.abs(last.rf - last.rr) < 1e-3);
});

test('Chapter 8 Engine: Kc/Kp bridges, K algebra, ICE solver, Van t Hoff & Le Chatelier pressure shift', () => {
  const kp = computeKpFromKc(0.5, -2, 500, 0.08314);
  const kcBack = computeKcFromKp(kp, -2, 500, 0.08314);
  assert.ok(Math.abs(kcBack - 0.5) < 1e-12);

  assert.ok(Math.abs(manipulateEquilibriumConstant(4, 'reverse') - 0.25) < 1e-12);
  assert.ok(Math.abs(manipulateEquilibriumConstant(4, 'scale', 0.5) - 2.0) < 1e-12);
  assert.ok(Math.abs(manipulateEquilibriumConstant(4, 'combine', 3) - 12.0) < 1e-12);

  // H2 + I2 <=> 2HI with initial [H2]=[I2]=1 M, K=49 -> x = 7/9 = 0.7778
  const ice = solveIceExtent(
    [
      { formula: 'H2', phase: 'g', stoichSigned: -1, initialConc: 1.0 },
      { formula: 'I2', phase: 'g', stoichSigned: -1, initialConc: 1.0 },
      { formula: 'HI', phase: 'g', stoichSigned: 2, initialConc: 0.0 },
    ],
    49
  );
  assert.ok(Math.abs(ice.xi - 7 / 9) < 1e-7);
  assert.ok(ice.maxResidual < 1e-9);

  // PCl5 dissociation alpha at Kp = 3, P = 1 -> sqrt(3/4) = sqrt(3)/2
  assert.ok(Math.abs(computeGasDissociationAlpha(3, 1) - Math.sqrt(3) / 2) < 1e-12);

  // Compressing volume 2x when deltaN_g = -2 decreases Q/K? CompressionFactor=2 -> Q_new = 2^(-2) Q_old -> forward shift!
  const shift = evaluatePressureShiftQ(1.0, 2, -2);
  assert.equal(shift.direction, 'forward');

  const vh = computeVantHoffK2(1.0, -50, 300, 350);
  assert.ok(vh.K2 !== null && vh.K2 < 1.0, 'Exothermic reaction K drops on heating');
});

test('Chapter 8 Engine: Kw(T), ultra-dilute HCl, weak acids, diprotic fractions & salt hydrolysis', () => {
  assert.equal(VALIDATED_KW_TABLE.find((r) => r.tempC === 25)?.neutralPH, 7.0);
  assert.ok((VALIDATED_KW_TABLE.find((r) => r.tempC === 100)?.neutralPH ?? 99) < 6.2);

  // Ultra-dilute 1e-8 M HCl must NEVER be pH 8! Should be ~6.979
  const ultraDilute = computeStrongAcidPH(1e-8);
  assert.ok(ultraDilute.pH > 6.95 && ultraDilute.pH < 7.0, `Expected ~6.98, got ${ultraDilute.pH}`);

  // 0.1 M acetic acid (Ka = 1.8e-5) -> ~2.87, alphaPct ~1.33% <= 5%
  const hac = computeWeakAcidPH(0.1, 1.8e-5);
  assert.ok(hac.fivePercentValid);
  assert.ok(Math.abs(hac.exactQuadPH - 2.872) < 0.02);

  // Ultra-dilute weak base parity
  const nh3 = computeWeakBasePH(0.1, 1.8e-5);
  assert.ok(Math.abs(nh3.exactQuadPH - (14 - hac.exactQuadPH)) < 1e-6);

  // Diprotic fractions at pH = pKa1 -> alpha0 == alpha1
  const fr = computeDiproticFractions(4.0, 4.0, 9.0);
  assert.ok(Math.abs(fr.alpha0 - fr.alpha1) < 1e-9);

  // WAWB salt CH3COONH4 (Ka=Kb=1.8e-5) -> neutral pH = 7.0 regardless of C
  const nh4oac = computeSaltHydrolysisPH({ saltClass: 'WAWB', C_M: 0.25, Ka: 1.8e-5, Kb: 1.8e-5 });
  assert.ok(Math.abs(nh4oac.pH - 7.0) < 1e-9);
  assert.equal(nh4oac.classification, 'neutral');

  // WASB basic (CH3COONa), SAWB acidic (NH4Cl), Amphiprotic (HCO3-)
  assert.equal(computeSaltHydrolysisPH({ saltClass: 'WASB', C_M: 0.1, Ka: 1.8e-5 }).classification, 'basic');
  assert.equal(computeSaltHydrolysisPH({ saltClass: 'SAWB', C_M: 0.1, Kb: 1.8e-5 }).classification, 'acidic');
  const hco3 = computeSaltHydrolysisPH({ saltClass: 'AMPHIPROTIC', C_M: 0.1, Ka: 4.3e-7, Ka2: 4.7e-11 });
  assert.ok(Math.abs(hco3.pH - 8.35) < 0.05);
});

test('Chapter 8 Engine: Buffers, exhaustion switch, Ksp comparisons, common-ion & precipitation', () => {
  // Equimolar acetic buffer (pKa = 4.74) -> pH = 4.74
  const eqBuf = computeBufferState({ mode: 'acidic', nWeak_mol: 0.1, nConj_mol: 0.1, pK: 4.74, volume_L: 1.0 });
  assert.equal(eqBuf.exhausted, false);
  assert.ok(Math.abs(eqBuf.pH - 4.74) < 1e-9);
  assert.ok(eqBuf.bufferCapacityBeta > 0.1);

  // Exhaustion check: adding 0.15 mol HCl destroys 0.1 mol conjugate base cleanly without NaN
  const exhausted = computeBufferState({
    mode: 'acidic',
    nWeak_mol: 0.1,
    nConj_mol: 0.1,
    pK: 4.74,
    volume_L: 1.0,
    addedStrongAcid_mol: 0.15,
  });
  assert.equal(exhausted.exhausted, true);
  assert.equal(exhausted.regime, 'excess_strong_acid');
  assert.ok(Number.isFinite(exhausted.pH) && exhausted.pH < 2.0);

  // Ag2CrO4 (1.1e-12, 2:1 -> 6.5e-5 M) is more soluble than AgCl (1.8e-10, 1:1 -> 1.34e-5 M)!
  const sAgCl = computePureWaterMolarSolubility(1.8e-10, 1, 1).s_M;
  const sAg2CrO4 = computePureWaterMolarSolubility(1.1e-12, 2, 1).s_M;
  assert.ok(sAg2CrO4 > sAgCl);

  // Common-ion AgCl in 0.1 M NaCl -> ~1.8e-9 M
  const sCommon = computeCommonIonSolubility(1.8e-10, 0.1, 1, 1);
  assert.ok(Math.abs(sCommon.s_exact_M - 1.8e-9) / 1.8e-9 < 1e-6);

  // Equal mixing of 0.002 M AgNO3 + 0.002 M NaCl -> diluted to 0.001 M each -> Qsp = 1e-6 > 1.8e-10
  const ppt = predictSymmetricABPrecipitation({ C_A: 0.002, V_A_L: 0.5, C_B: 0.002, V_B_L: 0.5, Ksp: 1.8e-10 });
  assert.equal(ppt.status, 'precipitate_favoured');
  assert.ok(Math.abs(ppt.precipitatedConc_M - 0.001) < 1e-4);

  // Fe(OH)3 (Ksp = 2.8e-39, 0.01 M Fe3+) threshold pH
  const thr = computeHydroxideThresholdPH(2.8e-39, 0.01, 3);
  assert.ok(thr.pH_crit > 1.5 && thr.pH_crit < 2.5);

  assert.ok(COMMON_ACID_BASE_BENCHMARKS.length >= 6);
  assert.ok(SPARINGLY_SOLUBLE_SALTS_BENCHMARKS.length >= 5);
  assert.equal(INDICATOR_PH_RANGES.length, 3);
});
