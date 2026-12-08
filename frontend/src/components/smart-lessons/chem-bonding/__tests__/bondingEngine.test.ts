import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countTotalValenceElectrons,
  computeFormalCharge,
  computeBornHaberLattice,
  BORN_HABER_PRESETS,
  computeTwoBondResultantDipole,
  percentIonicCharacterFromDipole,
  getHybridComposition,
  solveMOSpecies,
  computeStericAndVsepr,
  computeCoulsonSFraction,
  HETERO_MO_SPECIES,
} from '../bondingEngine';

test('Formal charge, Born-Haber lattice cycle, and dipole vector equations are exact', () => {
  assert.equal(countTotalValenceElectrons({ C: 1, O: 3 }, -2), 24);
  assert.equal(computeFormalCharge(6, 4, 4), 0); // double-bonded O
  assert.equal(computeFormalCharge(5, 0, 8), 1); // N in NH4+ / NO3-

  const nacl = BORN_HABER_PRESETS[0];
  const res = computeBornHaberLattice(nacl);
  assert.equal(res.endothermicPrepSumKjMol, 376);
  assert.equal(res.latticeFormationKjMol, -787);
  assert.equal(res.latticeDissociationKjMol, 787);

  // Two equal 1.0 D dipoles at 120 deg -> resultant 1.0 D
  const r120 = computeTwoBondResultantDipole(1.0, 1.0, 120);
  assert.ok(Math.abs(r120 - 1.0) < 1e-6);

  // HCl: mu_obs = 1.03 D, d = 127.4 pm -> ~16.8% ionic
  const pct = percentIonicCharacterFromDipole(1.03, 127.4);
  assert.ok(pct > 16 && pct < 18);
});

test('VSEPR steric predictor, Coulson s-character, and MO bond order solver agree with NCERT/IAT', () => {
  // XeF4: 8 + 4 - 0 = 12 -> SN = 6, bp=4, lp=2 -> Square planar sp3d2
  const xef4 = computeStericAndVsepr(8, 4, 0, 4);
  assert.equal(xef4.valid, true);
  assert.equal(xef4.stericNumber, 6);
  assert.equal(xef4.lonePairs, 2);
  assert.equal(xef4.molecularShape, 'Square planar');

  // I3- (central I, 2 monovalent I, -1 charge): 7 + 2 + 1 = 10 -> SN=5, bp=2, lp=3 -> Linear sp3d
  const i3minus = computeStericAndVsepr(7, 2, -1, 2);
  assert.equal(i3minus.stericNumber, 5);
  assert.equal(i3minus.lonePairs, 3);
  assert.equal(i3minus.molecularShape, 'Linear (3 eq lp)');

  // SO4^2- (S=6 valence, divalent O gives 0 monovalent): 6 + 0 + 2 = 8 -> SN=4, bp=4 -> Tetrahedral sp3
  const so4 = computeStericAndVsepr(6, 0, -2, 4);
  assert.equal(so4.stericNumber, 4);
  assert.equal(so4.lonePairs, 0);
  assert.equal(so4.molecularShape, 'Tetrahedral');

  // Coulson 120 deg -> exact 33.3% s-character (sp^2, index n=2)
  const sp2Check = computeCoulsonSFraction(120);
  assert.equal(sp2Check.valid, true);
  assert.equal(sp2Check.hybridIndexN, 2);

  // Hybrid % check
  assert.equal(getHybridComposition('sp').sPercent, 50);

  // Homonuclear MOT critical species
  const b2 = solveMOSpecies('B2');
  assert.equal(b2.bondOrder, 1);
  assert.equal(b2.unpairedElectrons, 2);
  assert.equal(b2.magnetism, 'Paramagnetic');

  const c2 = solveMOSpecies('C2');
  assert.equal(c2.bondOrder, 2);
  assert.equal(c2.magnetism, 'Diamagnetic');

  const o2 = solveMOSpecies('O2');
  assert.equal(o2.bondOrder, 2);
  assert.equal(o2.unpairedElectrons, 2);

  const o2Plus = solveMOSpecies('O2+');
  assert.equal(o2Plus.bondOrder, 2.5);

  const he2 = solveMOSpecies('He2');
  assert.equal(he2.bondOrder, 0);

  // Check CO+ bond order anomaly included cleanly
  const coPlus = HETERO_MO_SPECIES.find((s) => s.id === 'CO+');
  assert.equal(coPlus?.bondOrder, 3.5);
});
