import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeMassPercent,
  computeMolarity,
  computeMolality,
  computeMoleFractions,
  computePpmMass,
  computeDilutionMolarity,
  computeMixingMolarity,
  convertFromMassPercent,
  convertMolarityToMolality,
  convertMolalityToMoleFraction,
  computeHenrysLawMoleFraction,
  computeIdealBinaryVLE,
  computeIdealDewPressure,
  computeSymmetricMargulesPoint,
  findSymmetricMargulesAzeotrope,
  SOLVENT_DATABASE,
  computeRelativeVapourPressureLowering,
  computeBoilingPointElevation,
  computeFreezingPointDepression,
  computeOsmoticPressure,
  evaluateOsmoticFlow,
  computeMolarMassFromFreezingDepression,
  computeVantHoffDissociation,
  computeDissociationAlphaFromI,
  computeVantHoffAssociation,
  computeAssociationAlphaFromI,
  computeApparentMolarMass,
} from '../chemSolutionsEngine';

test('Concentration conversions satisfy NCERT density-linked benchmarks', () => {
  assert.ok(Math.abs(computeMassPercent(20, 80) - 20) < 1e-9);
  assert.ok(Math.abs(computeMolarity(0.5, 250) - 2) < 1e-9);
  assert.ok(Math.abs(computeMolality(0.25, 500) - 0.5) < 1e-9);

  const mf = computeMoleFractions(1, 3);
  assert.ok(Math.abs(mf.x1 - 0.25) < 1e-9);
  assert.ok(Math.abs(mf.x2 - 0.75) < 1e-9);

  assert.ok(Math.abs(computePpmMass(6, 1) - 6) < 1e-9);
  assert.ok(Math.abs(computeDilutionMolarity(2, 50, 200) - 0.5) < 1e-9);
  assert.ok(Math.abs(computeMixingMolarity(1, 100, 3, 100) - 2) < 1e-9);

  // NCERT 2.5 benchmark: 20% (w/w) KI (M = 166 g/mol, d = 1.202 g/mL, H2O M = 18.015)
  const ki = convertFromMassPercent({
    massPct: 20,
    density_g_mL: 1.202,
    M_solute_g_mol: 166,
    M_solvent_g_mol: 18,
  });
  assert.ok(Math.abs(ki.molality - 1.506) < 0.01);
  assert.ok(Math.abs(ki.molarity - 1.448) < 0.01);
  assert.ok(Math.abs(ki.xSolute - 0.0263) < 0.001);

  const mBack = convertMolarityToMolality(ki.molarity, 1.202, 166);
  assert.ok(Math.abs(mBack - ki.molality) < 1e-6);

  const xFromM = convertMolalityToMoleFraction(ki.molality, 18);
  assert.ok(Math.abs(xFromM - ki.xSolute) < 1e-6);
});

test('Henry law and Ideal/Margules VLE reproduce bubble, dew, and azeotrope limits', () => {
  // CO2 / N2 Henry fraction x = p / KH
  const xN2 = computeHenrysLawMoleFraction(0.987, 76480);
  assert.ok(Math.abs(xN2 - 1.29e-5) < 1e-7);

  const vle = computeIdealBinaryVLE(100, 300, 0.4);
  assert.ok(Math.abs(vle.p1 - 60) < 1e-9);
  assert.ok(Math.abs(vle.p2 - 120) < 1e-9);
  assert.ok(Math.abs(vle.P_total - 180) < 1e-9);
  assert.ok(Math.abs(vle.y2 - 2 / 3) < 1e-9);

  const pDew = computeIdealDewPressure(100, 300, vle.y2);
  assert.ok(Math.abs(pDew - vle.P_total) < 1e-6);

  const ptIdeal = computeSymmetricMargulesPoint(80, 40, 0.5, 0);
  assert.ok(Math.abs(ptIdeal.gamma1 - 1) < 1e-9);
  assert.ok(Math.abs(ptIdeal.P_total - 60) < 1e-9);
  assert.equal(findSymmetricMargulesAzeotrope(80, 40, 0).exists, false);

  const minAz = findSymmetricMargulesAzeotrope(80, 50, 1.5);
  assert.equal(minAz.exists, true);
  assert.equal(minAz.type, 'minimum_boiling');
  assert.ok((minAz.P_az ?? 0) > 80);

  const maxAz = findSymmetricMargulesAzeotrope(80, 50, -1.5);
  assert.equal(maxAz.exists, true);
  assert.equal(maxAz.type, 'maximum_boiling');
  assert.ok((maxAz.P_az ?? 999) < 50);
});

test('Colligative properties, osmosis flow, molar mass inversion, and van t Hoff factor work accurately', () => {
  assert.ok(SOLVENT_DATABASE.length >= 3);

  const rlvp = computeRelativeVapourPressureLowering({
    p1Deg: 100,
    n1_mol: 10,
    n2_mol: 1,
    i: 1,
  });
  assert.ok(Math.abs(rlvp.r_exact - 1 / 11) < 1e-9);
  assert.ok(Math.abs(rlvp.r_dilute - 0.1) < 1e-9);

  assert.ok(Math.abs(computeBoilingPointElevation(0.52, 0.5, 2) - 0.52) < 1e-9);
  assert.ok(Math.abs(computeFreezingPointDepression(1.86, 1, 1) - 1.86) < 1e-9);

  const pi = computeOsmoticPressure(0.1, 300, 1);
  assert.ok(pi > 2.4 && pi < 2.5);

  const roFlow = evaluateOsmoticFlow({
    iL: 1,
    CL: 0,
    iR: 2,
    CR: 0.5,
    T_K: 300,
    P_L_atm: 1,
    P_R_atm: 40,
  });
  assert.equal(roFlow.netFlowDirection, 'to_left');

  const m2 = computeMolarMassFromFreezingDepression({
    w2_g: 1.0,
    w1_g: 50,
    Kf: 5.12,
    deltaTf_K: 0.4,
    i: 1,
  });
  assert.ok(Math.abs(m2 - 256) < 1e-6);

  // KCl 80% dissociated -> i = 1.8; Benzoic acid dimerized 80% -> i = 0.6
  const iKCl = computeVantHoffDissociation(2, 0.8);
  assert.ok(Math.abs(iKCl - 1.8) < 1e-9);
  assert.ok(Math.abs(computeDissociationAlphaFromI(1.8, 2) - 0.8) < 1e-9);

  const iAc = computeVantHoffAssociation(2, 0.8);
  assert.ok(Math.abs(iAc - 0.6) < 1e-9);
  assert.ok(Math.abs(computeAssociationAlphaFromI(0.6, 2) - 0.8) < 1e-9);
  assert.ok(Math.abs(computeApparentMolarMass(122, 0.6) - 203.3333) < 0.01);
});
