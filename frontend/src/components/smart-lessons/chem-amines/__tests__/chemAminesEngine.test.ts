import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AMINE_PKB_BENCHMARKS,
  computeAmineSolutionPH,
} from '../chemAminesEngine';

test('Amine pKb benchmarks preserve ethyl 2°>3°>1° and methyl 2°>1°>3° solvation crossovers', () => {
  const byId = Object.fromEntries(AMINE_PKB_BENCHMARKS.map((x) => [x.id, x]));
  // Ethyl aqueous series: Et2NH < Et3N < EtNH2 (lower pKb = stronger base)
  assert.ok(byId.et2nh.pKb < byId.et3n.pKb);
  assert.ok(byId.et3n.pKb < byId.etnh2.pKb);

  // Methyl aqueous series flips 1° above 3°: Me2NH < MeNH2 < Me3N
  assert.ok(byId.me2nh.pKb < byId.menh2.pKb);
  assert.ok(byId.menh2.pKb < byId.me3n.pKb);

  // All aliphatic amines beat Ammonia (4.75) which cleanly beats Aniline (9.38)
  assert.ok(byId.me3n.pKb < byId.nh3.pKb);
  assert.ok(byId.nh3.pKb < byId.aniline.pKb);
});

test('computeAmineSolutionPH returns basic aqueous pH consistent with pKb', () => {
  const dea = computeAmineSolutionPH(0.1, 3.00);
  const anl = computeAmineSolutionPH(0.1, 9.38);

  assert.ok(dea.pH > 11 && dea.pH < 12.5);
  assert.ok(anl.pH > 7.5 && anl.pH < 9.5);
  assert.ok(dea.pH > anl.pH);
  assert.ok(dea.percentIonised > anl.percentIonised);
});
