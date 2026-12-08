import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SUGAR_DIAGNOSTICS,
  AMINO_ACID_BENCHMARKS,
  computeIsoelectricPoint,
  VITAMIN_BENCHMARKS,
  analyzeDnaSequence,
} from '../chemBiomoleculesEngine';

test('SUGAR_DIAGNOSTICS correctly tags sucrose/polysaccharides non-reducing and fructose reducing', () => {
  const byId = Object.fromEntries(SUGAR_DIAGNOSTICS.map((s) => [s.id, s]));

  assert.equal(byId.glucose.reducing, true);
  assert.equal(byId.fructose.reducing, true);
  assert.equal(byId.sucrose.reducing, false);
  assert.equal(byId.maltose.reducing, true);
  assert.equal(byId.lactose.reducing, true);
  assert.equal(byId.starch.reducing, false);
  assert.equal(byId.cellulose.reducing, false);
});

test('AMINO_ACID_BENCHMARKS and computeIsoelectricPoint separate neutral, acidic, and basic amino acids', () => {
  const byId = Object.fromEntries(AMINO_ACID_BENCHMARKS.map((a) => [a.id, a]));

  assert.equal(byId.gly.opticallyActive, false);
  assert.equal(byId.ala.opticallyActive, true);
  assert.equal(byId.val.essential, true);
  assert.equal(byId.lys.essential, true);

  const pIGly = computeIsoelectricPoint(byId.gly);
  const pIGlu = computeIsoelectricPoint(byId.glu);
  const pILys = computeIsoelectricPoint(byId.lys);

  assert.ok(Math.abs(pIGly - 5.97) < 0.01);
  assert.ok(Math.abs(pIGlu - 3.22) < 0.01);
  assert.ok(Math.abs(pILys - 9.74) < 0.01);
  assert.ok(pIGlu < pIGly && pIGly < pILys);
});

test('VITAMIN_BENCHMARKS preserves B12 water-soluble liver storage exception and ADEK fat solubility', () => {
  const byId = Object.fromEntries(VITAMIN_BENCHMARKS.map((v) => [v.id, v]));

  assert.equal(byId.B12.solubility, 'Water-Soluble');
  assert.equal(byId.B12.storedInLiver, true);
  assert.equal(byId.B1.storedInLiver, false);
  assert.equal(byId.C.storedInLiver, false);

  for (const fatId of ['A', 'D', 'E', 'K']) {
    assert.equal(byId[fatId].solubility, 'Fat-Soluble');
    assert.equal(byId[fatId].storedInLiver, true);
  }
});

test('analyzeDnaSequence computes complementary strand, Chargaff totals, and H-bond count cleanly', () => {
  const res = analyzeDnaSequence('5-atg cga t-3');
  assert.equal(res.cleaned, 'ATGCGAT');
  assert.equal(res.complement3to5, 'TACGCTA');
  assert.equal(res.aCount, 2);
  assert.equal(res.tCount, 2);
  assert.equal(res.gCount, 2);
  assert.equal(res.cCount, 1);
  // 4 A/T pairs * 2 H-bonds + 3 G/C pairs * 3 H-bonds = 8 + 9 = 17
  assert.equal(res.totalHBonds, 17);
  assert.ok(Math.abs(res.gcPercent - (3 / 7) * 100) < 0.05);
});
