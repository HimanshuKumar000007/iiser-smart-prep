import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FUNCTIONAL_GROUP_GEOMETRIES,
  ACIDITY_PKA_SERIES,
  evaluateWilliamsonSynthesisPair,
  predictEtherHICleavage,
} from '../chemAlcoholsEngine';

test('Functional group geometries capture Phenol 136 pm shortening and Ether 111.7° steric widening', () => {
  assert.equal(FUNCTIONAL_GROUP_GEOMETRIES.length, 3);
  const meoh = FUNCTIONAL_GROUP_GEOMETRIES.find((g) => g.id === 'methanol')!;
  const phoh = FUNCTIONAL_GROUP_GEOMETRIES.find((g) => g.id === 'phenol')!;
  const ether = FUNCTIONAL_GROUP_GEOMETRIES.find((g) => g.id === 'ether')!;

  assert.ok(phoh.coBondLength_pm < meoh.coBondLength_pm);
  assert.ok(ether.angleDeg > 109.5 && meoh.angleDeg < 109.5);
});

test('Acidity pKa series preserves Picric < Phenol < MeOH < H2O < EtOH < t-BuOH order', () => {
  const byId = Object.fromEntries(ACIDITY_PKA_SERIES.map((x) => [x.id, x]));
  assert.ok(byId.picric.pKa < byId.p_nitro.pKa);
  assert.ok(byId.p_nitro.pKa < byId.o_nitro.pKa);
  assert.ok(byId.o_nitro.pKa < byId.m_nitro.pKa);
  assert.ok(byId.m_nitro.pKa < byId.phenol.pKa);
  assert.ok(byId.phenol.pKa < byId.p_cresol.pKa);
  assert.ok(byId.methanol.pKa < byId.water.pKa);
  assert.ok(byId.water.pKa < byId.ethanol.pKa);
  assert.ok(byId.ethanol.pKa < byId.tbutanol.pKa);
});

test('Williamson ether selector & Hot Conc. HI cleavage predictor enforce SN2 vs SN1 vs Ar-O rules', () => {
  const validPair = evaluateWilliamsonSynthesisPair('3°', 'methyl_1°');
  assert.equal(validPair.succeeds, true);

  const elimTrap = evaluateWilliamsonSynthesisPair('1°', '3°');
  assert.equal(elimTrap.succeeds, false);
  assert.ok(elimTrap.majorProduct.includes('E2 Elimination'));

  const arylFail = evaluateWilliamsonSynthesisPair('1°', 'aryl');
  assert.equal(arylFail.succeeds, false);

  const sn2Ether = predictEtherHICleavage('CH3_1°', 'CH3_1°');
  assert.ok(sn2Ether.pathway.includes('SN2'));

  const sn1Ether = predictEtherHICleavage('CH3_1°', '3°_benzyl_allyl');
  assert.ok(sn1Ether.pathway.includes('SN1'));
  assert.ok(sn1Ether.products.includes('3° / Benzylic Iodide'));

  const anisole = predictEtherHICleavage('aryl', 'CH3_1°');
  assert.ok(anisole.products.includes('Phenol'));
  assert.ok(anisole.products.includes('Primary Alkyl Iodide'));
});
