import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CARBONYL_DIAGNOSTICS,
  CARBOXYLIC_PKA_BENCHMARKS,
  classifyAlphaReaction,
} from '../chemAldehydesEngine';

test('Diagnostic table captures Ethanal triple positive & Benzaldehyde Fehling negative', () => {
  const byId = Object.fromEntries(CARBONYL_DIAGNOSTICS.map((x) => [x.id, x]));
  assert.equal(byId.ethanal.tollens && byId.ethanal.fehling && byId.ethanal.iodoform, true);
  assert.equal(byId.benzaldehyde.tollens, true);
  assert.equal(byId.benzaldehyde.fehling, false);
  assert.equal(byId.propanone.tollens, false);
  assert.equal(byId.propanone.iodoform, true);
  assert.equal(byId.pentan3one.iodoform, false);
});

test('Carboxylic pKa series preserves CF3 > CCl3 > FCH2 > ClCH2 > Formic > Benzoic > Acetic order', () => {
  const byId = Object.fromEntries(CARBOXYLIC_PKA_BENCHMARKS.map((x) => [x.id, x]));
  assert.ok(byId.cf3cooh.pKa < byId.ccl3cooh.pKa);
  assert.ok(byId.ccl3cooh.pKa < byId.ch2fcooh.pKa);
  assert.ok(byId.ch2fcooh.pKa < byId.ch2clcooh.pKa);
  assert.ok(byId.ch2clcooh.pKa < byId.hcooh.pKa);
  assert.ok(byId.hcooh.pKa < byId.benzoic.pKa);
  assert.ok(byId.benzoic.pKa < byId.acetic.pKa);
  assert.ok(byId.acetic.pKa < byId.propanoic.pKa);
});

test('Aldol vs Cannizzaro selector separates alpha-H substrates from alpha-H-free aldehydes', () => {
  const aldol = classifyAlphaReaction(3, true);
  assert.equal(aldol.pathway, 'Aldol Condensation');

  const cannizzaro = classifyAlphaReaction(0, true);
  assert.equal(cannizzaro.pathway, 'Cannizzaro Disproportionation');
  assert.ok(cannizzaro.productsSummary.includes('Alcohol + Carboxylate'));
});
