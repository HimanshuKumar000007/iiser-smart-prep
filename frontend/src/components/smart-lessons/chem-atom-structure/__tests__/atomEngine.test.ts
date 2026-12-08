import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ATOM_CONSTANTS,
  computeAtomComposition,
  computeBlackbodySpectrum,
  computeBohrExtendedMetrics,
  computeBohrOrbitState,
  computeDeBroglie,
  computeEMWaveFromWavelength,
  computeHydrogenicTransition,
  computeMillikanDropBalance,
  computePhotoelectricEffect,
  computeRutherfordScattering,
  computeSpinOnlyMagneticMoment,
  computeUncertaintyBound,
  countPossibleDownwardPairs,
  getElectronicConfiguration,
  validateQuantumNumbers,
} from '../atomEngine';
import { generateRadialCurves, getOrbitalMeta } from '../orbitalMathEngine';

function assertClose(actual: number, expected: number, relTol = 0.01, label = '') {
  const relErr = Math.abs(actual - expected) / Math.max(1e-30, Math.abs(expected));
  assert.ok(
    relErr <= relTol,
    `${label}: expected ~${expected}, got ${actual} (relErr=${(relErr * 100).toFixed(3)}%)`
  );
}

test('Bohr ground-state and excited-state radii and energies for H and He+', () => {
  const h1 = computeBohrOrbitState({ Z: 1, n: 1 });
  assert.equal(h1.valid, true);
  if (h1.valid) {
    assertClose(h1.radiusAngstrom, 0.529, 0.005, 'H ground radius');
    assertClose(h1.totalEnergyEv, -13.6, 0.005, 'H ground energy');
    assertClose(h1.kineticEnergyEv, 13.6, 0.005, 'H ground KE');
    assertClose(h1.potentialEnergyEv, -27.2, 0.005, 'H ground PE');
  }

  const h2 = computeBohrOrbitState({ Z: 1, n: 2 });
  assert.equal(h2.valid, true);
  if (h2.valid) {
    assertClose(h2.totalEnergyEv, -3.4, 0.005, 'H n=2 energy');
    assertClose(h2.radiusAngstrom, 4 * 0.5292, 0.005, 'H n=2 radius');
  }

  const he1 = computeBohrOrbitState({ Z: 2, n: 1 });
  assert.equal(he1.valid, true);
  if (he1.valid) {
    assertClose(he1.totalEnergyEv, -54.4, 0.005, 'He+ ground energy');
  }

  const ext = computeBohrExtendedMetrics({ Z: 1, n: 1 });
  assert.equal(ext.valid, true);
  if (ext.valid) {
    assert.ok(ext.orbitalPeriodS > 1e-16 && ext.orbitalPeriodS < 2e-16, 'H ground period order ~1.5e-16 s');
    assert.ok(ext.muRatio > 0.999 && ext.muRatio < 1.0, 'Reduced mass slightly < m_e');
  }
});

test('Hydrogen Lyman-alpha (121.6 nm) and Balmer-alpha (656.3 nm) wavelengths & pair count', () => {
  const lyAlpha = computeHydrogenicTransition({ Z: 1, ni: 2, nf: 1 });
  assert.equal(lyAlpha.valid, true);
  if (lyAlpha.valid) {
    assertClose(lyAlpha.wavelengthNm, 121.6, 0.005, 'Lyman-alpha');
    assert.equal(lyAlpha.series.name, 'Lyman');
  }

  const baAlpha = computeHydrogenicTransition({ Z: 1, ni: 3, nf: 2 });
  assert.equal(baAlpha.valid, true);
  if (baAlpha.valid) {
    assertClose(baAlpha.wavelengthNm, 656.3, 0.005, 'Balmer-alpha');
    assert.equal(baAlpha.series.name, 'Balmer');
  }

  assert.equal(countPossibleDownwardPairs(4).count, 6);
  assert.equal(countPossibleDownwardPairs(5).count, 10);
});

test('Photon energy at 620 nm, Planck Wien peak, and Photoelectric cutoff', () => {
  const p620 = computeEMWaveFromWavelength(620e-9);
  assert.equal(p620.valid, true);
  if (p620.valid) {
    assertClose(p620.photonEnergyEv, 2.0, 0.005, 'Photon energy at 620 nm');
  }

  const bb = computeBlackbodySpectrum({ tempKelvin: 5796 });
  assert.equal(bb.valid, true);
  if (bb.valid) {
    assertClose(bb.lambdaPeakNm, 500, 0.005, 'Wien displacement peak at 5796 K');
  }

  const peSub = computePhotoelectricEffect({ wavelengthNm: 620, workFunctionEv: 2.75 });
  assert.equal(peSub.valid, true);
  if (peSub.valid) {
    assert.equal(peSub.emitted, false);
    assert.equal(peSub.kMaxEv, 0);
  }

  const peAbove = computePhotoelectricEffect({ wavelengthNm: 310, workFunctionEv: 2.75 });
  assert.equal(peAbove.valid, true);
  if (peAbove.valid) {
    assert.equal(peAbove.emitted, true);
    assertClose(peAbove.kMaxEv, 1.25, 0.01, 'Sodium 310nm K_max');
  }
});

test('Accelerated electron wavelength at 100 V (1.227 Å), Millikan, Rutherford, Uncertainty', () => {
  const db = computeDeBroglie({ massKg: ATOM_CONSTANTS.m_e, chargeCoulombs: ATOM_CONSTANTS.e, acceleratingVoltageV: 100 });
  assert.equal(db.valid, true);
  if (db.valid) {
    assertClose(db.wavelengthAngstrom, 1.227, 0.005, '100V electron de Broglie wavelength');
  }

  const mil = computeMillikanDropBalance({ dropletMassKg: 4.9e-15, chargeElectrons: 3, electricFieldVPerM: 1.0e5 });
  assert.equal(mil.valid, true);
  if (mil.valid) {
    assert.equal(mil.isBalanced, true);
  }

  const rth = computeRutherfordScattering({ targetZ: 79, alphaEnergyMeV: 5.5, impactParamFm: 0 });
  assert.equal(rth.valid, true);
  assertClose(rth.rMinHeadOnFm, 41.37, 0.01, 'Au head-on closest approach at 5.5 MeV');

  const unc = computeUncertaintyBound({ deltaXMeters: 1e-10 });
  assert.equal(unc.valid, true);
  if (unc.valid) {
    assertClose(unc.deltaXMeters * unc.minDeltaP, ATOM_CONSTANTS.hbar / 2, 1e-6, 'Heisenberg bound equality');
  }
});

test('Quantum numbers, shell/subshell capacities, orbital nodes, Fe3+/Cu+ configs & species', () => {
  const n4 = validateQuantumNumbers({ n: 4, l: 2, ml: 0, ms: 0.5 });
  assert.equal(n4.valid, true);
  assert.equal(n4.orbitalsInShell, 16);
  assert.equal(n4.maxElectronsShell, 32);
  assert.equal(n4.orbitalsInSubshell, 5); // d subshell has 5 orbitals

  const m3p = getOrbitalMeta('3pz');
  assert.equal(m3p.radialNodes, 1);
  assert.equal(m3p.angularNodes, 1);
  assert.equal(m3p.totalNodes, 2);

  const m4f = getOrbitalMeta('4fz3');
  assert.equal(m4f.radialNodes, 0);
  assert.equal(m4f.angularNodes, 3);
  assert.equal(m4f.totalNodes, 3);

  assert.equal(validateQuantumNumbers({ n: 2, l: 2, ml: 0, ms: 0.5 }).valid, false); // 2d invalid
  assert.equal(validateQuantumNumbers({ n: 3, l: 3, ml: 0, ms: 0.5 }).valid, false); // 3f invalid

  // Check analytic 1s radial probability peak near r = 1.0 a0
  const curve1s = generateRadialCurves('1s', 1, 80);
  let bestR = 0;
  let bestP = -1;
  for (const row of curve1s.rows) {
    if (row.radialProb > bestP) {
      bestP = row.radialProb;
      bestR = row.r;
    }
  }
  assertClose(bestR, 1.0, 0.05, '1s radial probability peak at r = a0');

  const fe3 = getElectronicConfiguration({ Z: 26, charge: 3 });
  assert.equal(fe3.valid, true);
  if (fe3.valid) {
    assert.equal(fe3.shorthandConfig, '[Ar] 3d⁵');
    assert.equal(fe3.unpairedElectrons, 5);
    assertClose(computeSpinOnlyMagneticMoment(fe3.unpairedElectrons), Math.sqrt(35), 1e-6);
  }

  const cu1 = getElectronicConfiguration({ Z: 29, charge: 1 });
  assert.equal(cu1.valid, true);
  if (cu1.valid) {
    assert.equal(cu1.shorthandConfig, '[Ar] 3d¹⁰');
    assert.equal(cu1.unpairedElectrons, 0);
  }

  const cr = getElectronicConfiguration({ Z: 24, charge: 0 });
  assert.equal(cr.valid, true);
  if (cr.valid) {
    assert.equal(cr.shorthandConfig, '[Ar] 3d⁵ 4s¹');
    assert.equal(cr.unpairedElectrons, 6);
  }

  const naPlus = computeAtomComposition({ atomicNumber: 11, massNumber: 23, charge: 1 });
  assert.equal(naPlus.electrons, 10);
  assert.equal(naPlus.neutrons, 12);
});
