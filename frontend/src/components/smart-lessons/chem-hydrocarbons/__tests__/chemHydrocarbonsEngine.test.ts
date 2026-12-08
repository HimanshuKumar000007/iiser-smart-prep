import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeIHD,
  computeHalogenationProductDistribution,
  computeEthaneTorsionalEnergy_kJ,
  computeButaneConformationalEnergy_kJ,
  OZONOLYSIS_PRESETS,
  classifyHuckelAromaticity,
  EAS_SUBSTITUENTS,
} from '../chemHydrocarbonsEngine';

test('Hydrocarbon IHD, halogenation selectivity (Cl2 vs Br2), and ethane/butane conformational energies', () => {
  assert.equal(computeIHD({ C: 6, H: 14 }).ihd, 0);
  assert.equal(computeIHD({ C: 6, H: 6 }).ihd, 4);

  // Isobutane (CH3)3CH has 9 x 1° H and 1 x 3° H:
  // Cl2 (1 : 5.0) => 9*1 / (9 + 5) = 64.29% 1°, 35.71% 3° (1° wins by statistical factor!)
  // Br2 (1 : 1600) => 1*1600 / (9 + 1600) = 99.44% 3° (3° wins overwhelmingly!)
  const cl = computeHalogenationProductDistribution({ nPrimaryH: 9, nSecondaryH: 0, nTertiaryH: 1, halogen: 'Cl2' });
  const br = computeHalogenationProductDistribution({ nPrimaryH: 9, nSecondaryH: 0, nTertiaryH: 1, halogen: 'Br2' });
  assert.ok(cl.pctPrimary > 64 && cl.pctPrimary < 65);
  assert.ok(br.pctTertiary > 99);

  assert.ok(Math.abs(computeEthaneTorsionalEnergy_kJ(0) - 12.5) < 1e-9);
  assert.ok(Math.abs(computeEthaneTorsionalEnergy_kJ(60) - 0) < 1e-9);

  assert.equal(computeButaneConformationalEnergy_kJ(180).energy_kJ_mol, 0);
  assert.equal(computeButaneConformationalEnergy_kJ(60).energy_kJ_mol, 3.8);
  assert.equal(computeButaneConformationalEnergy_kJ(120).energy_kJ_mol, 16);
  assert.equal(computeButaneConformationalEnergy_kJ(0).energy_kJ_mol, 19);
});

test('Ozonolysis presets, Huckel (4n+2)pi classification, and EAS directing specs', () => {
  assert.equal(OZONOLYSIS_PRESETS.length, 4);
  assert.equal(EAS_SUBSTITUENTS.length, 5);

  const benz = classifyHuckelAromaticity({ piElectrons: 6, isCyclic: true, isPlanar: true, isFullyConjugated: true });
  assert.equal(benz.classification, 'Aromatic');
  assert.equal(benz.nValue, 1);

  const cycBut = classifyHuckelAromaticity({ piElectrons: 4, isCyclic: true, isPlanar: true, isFullyConjugated: true });
  assert.equal(cycBut.classification, 'Anti-Aromatic');

  // Cyclooctatetraene adopts a non-planar tub geometry -> Non-Aromatic
  const cot = classifyHuckelAromaticity({ piElectrons: 8, isCyclic: true, isPlanar: false, isFullyConjugated: true });
  assert.equal(cot.classification, 'Non-Aromatic');

  const cl = EAS_SUBSTITUENTS.find((s) => s.id === 'Cl');
  assert.equal(cl?.effect, 'Weakly Deactivating');
  assert.equal(cl?.orientation, 'ortho / para');
});
