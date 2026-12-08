import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyDOrFElement,
  getTransitionIonConfiguration,
  computeFormalDCount,
  computeSpinOnlyMagneticMoment,
  fillDOrbitals,
  evaluateManualDOrbitalBoxes,
  FIRST_SERIES_PHYSICAL_DATA,
  CONGENERS_4D_5D_COMPARE,
  TRANSITION_COLOUR_CATALOG,
  photonEnergyFromWavelengthNm,
  REDOX_TEMPLATES,
  verifyReactionConservation,
  computeEquivalentMass,
  OXIDATION_STATE_REGISTRY,
  LANTHANOID_SERIES,
  ACTINOID_SERIES,
  OXOANION_3D_STRUCTURES,
  evaluateChromateDichromatePh,
  evaluateKMnO4MediumEquivalent,
  INDUSTRIAL_APPLICATIONS_CATALOG,
} from '../dAndFBlockEngine';

test('Chapter 5 Engine: transition element classification distinguishes Cu vs Zn/Cd/Hg and f-block', () => {
  const cu = classifyDOrFElement(29);
  assert.equal(cu.isDBlock, true);
  assert.equal(cu.isConventionalTransition, true);

  for (const z of [30, 48, 80]) {
    const grp12 = classifyDOrFElement(z);
    assert.equal(grp12.isDBlock, true);
    assert.equal(grp12.isConventionalTransition, false);
  }

  const gd = classifyDOrFElement(64);
  assert.equal(gd.isFBlock, true);
  assert.equal(gd.isConventionalTransition, false);
});

test('Chapter 5 Engine: 4s before 3d ionization & anomalous Ln +2/+4 configurations', () => {
  const cu2 = getTransitionIonConfiguration('Cu', 2);
  assert.equal(cu2.valid, true);
  assert.equal(cu2.dElectrons, 9);
  assert.ok(cu2.configuration.includes('3d⁹'));

  const mn2 = getTransitionIonConfiguration('Mn', 2);
  assert.equal(mn2.valid, true);
  assert.equal(mn2.dElectrons, 5);

  const cr0 = getTransitionIonConfiguration('Cr', 0);
  assert.equal(cr0.valid, true);
  assert.ok(cr0.configuration.includes('3d⁵ 4s¹'));

  const ce4 = getTransitionIonConfiguration('Ce', 4);
  assert.equal(ce4.valid, true);
  assert.equal(ce4.fElectrons, 0);

  const eu2 = getTransitionIonConfiguration('Eu', 2);
  assert.equal(eu2.valid, true);
  assert.equal(eu2.fElectrons, 7);

  const yb2 = getTransitionIonConfiguration('Yb', 2);
  assert.equal(yb2.valid, true);
  assert.equal(yb2.fElectrons, 14);

  const invalid = getTransitionIonConfiguration('Sc', 9);
  assert.equal(invalid.valid, false);
});

test('Chapter 5 Engine: formal d-count rule (Group - OxState) and magnetic moments', () => {
  const mn7 = computeFormalDCount(7, 7);
  assert.equal(mn7.valid, true);
  assert.equal(mn7.formalD, 0);

  const cr6 = computeFormalDCount(6, 6);
  assert.equal(cr6.valid, true);
  assert.equal(cr6.formalD, 0);

  const mn2 = computeFormalDCount(7, 2);
  assert.equal(mn2.valid, true);
  assert.equal(mn2.formalD, 5);

  const mu5 = computeSpinOnlyMagneticMoment(5);
  assert.equal(mu5.valid, true);
  assert.ok(Math.abs(mu5.muBM - Math.sqrt(35)) < 1e-6);
  assert.equal(mu5.classification, 'Paramagnetic');

  const mu0 = computeSpinOnlyMagneticMoment(0);
  assert.equal(mu0.muBM, 0);
  assert.equal(mu0.classification, 'Diamagnetic');

  const lowSpinD6 = fillDOrbitals(6, 'low-spin-octahedral');
  assert.equal(lowSpinD6.unpaired, 0);
  assert.equal(lowSpinD6.magnetism, 'Diamagnetic');

  const badManual = evaluateManualDOrbitalBoxes([3, 1, 1, 0, 0]);
  assert.equal(badManual.valid, false);
});

test('Chapter 5 Engine: physical data, 4d/5d twins, LMCT catalogue, and photon energy', () => {
  assert.equal(FIRST_SERIES_PHYSICAL_DATA.length, 10);
  const cuData = FIRST_SERIES_PHYSICAL_DATA.find((d) => d.symbol === 'Cu');
  assert.ok(cuData && cuData.e0M2ToMV === 0.34);

  const znData = FIRST_SERIES_PHYSICAL_DATA.find((d) => d.symbol === 'Zn');
  assert.ok(znData && znData.atomizationKjMol === 130);

  assert.equal(CONGENERS_4D_5D_COMPARE.length, 3);
  const mno4 = TRANSITION_COLOUR_CATALOG.find((c) => c.id === 'MnO4_-');
  assert.ok(mno4 && mno4.dCount === 0 && mno4.mechanism === 'Charge Transfer (LMCT)');

  const photon = photonEnergyFromWavelengthNm(525);
  assert.equal(photon.valid, true);
  assert.ok(photon.energyEv > 2.3 && photon.energyEv < 2.4);
});

test('Chapter 5 Engine: ALL redox templates strictly conserve atoms and net charge', () => {
  assert.ok(REDOX_TEMPLATES.length >= 8);
  for (const rxn of REDOX_TEMPLATES) {
    const check = verifyReactionConservation(rxn);
    assert.equal(check.atomConserved, true, `Atom conservation failed for ${rxn.id}`);
    assert.equal(check.chargeConserved, true, `Charge conservation failed for ${rxn.id}`);
  }
});

test('Chapter 5 Engine: pH equilibrium, KMnO4 medium n-factors, lanthanoids, actinoids & 3D oxoanions', () => {
  const acidPh = evaluateChromateDichromatePh(2);
  assert.equal(acidPh.dominantSpecies, 'Cr₂O₇²⁻ (Dichromate)');
  assert.equal(acidPh.oxStateCr, 6);

  const basePh = evaluateChromateDichromatePh(11);
  assert.equal(basePh.dominantSpecies, 'CrO₄²⁻ (Chromate)');

  const kmAcid = evaluateKMnO4MediumEquivalent('acidic', 15.8034);
  assert.equal(kmAcid.nFactor, 5);
  assert.ok(Math.abs(kmAcid.equivalentMassGeq - 31.6068) < 1e-3);
  assert.ok(Math.abs((kmAcid.equivalentsForMass ?? 0) - 0.5) < 1e-3);

  const kmNeut = evaluateKMnO4MediumEquivalent('neutral');
  assert.equal(kmNeut.nFactor, 3);
  const kmAlk = evaluateKMnO4MediumEquivalent('alkaline');
  assert.equal(kmAlk.nFactor, 1);

  assert.equal(LANTHANOID_SERIES.length, 15);
  assert.ok(LANTHANOID_SERIES[0].ln3RadiusPmCN6 > LANTHANOID_SERIES[14].ln3RadiusPmCN6);
  assert.equal(ACTINOID_SERIES.length, 15);
  assert.ok(ACTINOID_SERIES[ACTINOID_SERIES.length - 1].neutralConfig.includes('7p¹'));

  assert.ok(Object.keys(OXIDATION_STATE_REGISTRY).length >= 10);
  const dichromateEq = computeEquivalentMass(294.18, 6);
  assert.equal(dichromateEq.valid, true);
  assert.ok(Math.abs(dichromateEq.equivalentMass - 49.03) < 0.01);
  assert.equal(Object.keys(OXOANION_3D_STRUCTURES).length, 4);
  assert.ok(INDUSTRIAL_APPLICATIONS_CATALOG.length >= 8);
});
