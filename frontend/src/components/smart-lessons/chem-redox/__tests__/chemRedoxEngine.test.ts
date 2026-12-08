import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FARADAY_CONSTANT,
  assignOxidationNumber,
  VERIFIED_REDOX_CLASSIFICATIONS,
  verifyAtomAndChargeConservation,
  computeRedoxEquivalent,
  computePermanganateFe2Stoichiometry,
  computeSolutionRedoxEquivalence,
  computeStandardCellPotential,
  REDOX_TEMPLATES,
  verifyReactionConservation,
} from '../chemRedoxEngine';

test('Chapter 9 Engine: Oxidation number rules, exceptions & mixed-valence averages', () => {
  assert.equal(assignOxidationNumber('MnO4', 'Mn', -1).oxidationNumber, 7);
  assert.equal(assignOxidationNumber('Cr2O7', 'Cr', -2).oxidationNumber, 6);
  assert.equal(assignOxidationNumber('OF2', 'O', 0).oxidationNumber, 2);
  assert.equal(assignOxidationNumber('O2F2', 'O', 0).oxidationNumber, 1);
  assert.equal(assignOxidationNumber('H2O2', 'O', 0).oxidationNumber, -1);
  assert.equal(assignOxidationNumber('KO2', 'O', 0).oxidationNumber, -0.5);
  assert.equal(assignOxidationNumber('NaH', 'H', 0).oxidationNumber, -1);
  assert.ok(Math.abs((assignOxidationNumber('Fe3O4', 'Fe', 0).oxidationNumber ?? 0) - 8 / 3) < 1e-9);
  assert.equal(assignOxidationNumber('NH4NO3', 'N', 0).status, 'structural');
  assert.equal(assignOxidationNumber('S2O3', 'S', -2).status, 'structural');
});

test('Chapter 9 Engine: Reaction types, atom/charge balance & conservation checks', () => {
  assert.ok(VERIFIED_REDOX_CLASSIFICATIONS.length >= 4);
  const nonRedox = VERIFIED_REDOX_CLASSIFICATIONS.filter((r) => !r.isRedox);
  assert.ok(nonRedox.length >= 1, 'Expected at least one non-redox comparison entry');

  // Verify MnO4- + 8H+ + 5Fe2+ -> Mn2+ + 4H2O + 5Fe3+
  const cons = verifyAtomAndChargeConservation(
    [
      { atoms: { Mn: 1, O: 4 }, charge: -1, coeff: 1 },
      { atoms: { H: 1 }, charge: 1, coeff: 8 },
      { atoms: { Fe: 1 }, charge: 2, coeff: 5 },
    ],
    [
      { atoms: { Mn: 1 }, charge: 2, coeff: 1 },
      { atoms: { H: 2, O: 1 }, charge: 0, coeff: 4 },
      { atoms: { Fe: 1 }, charge: 3, coeff: 5 },
    ]
  );
  assert.equal(cons.atomConserved, true);
  assert.equal(cons.chargeConserved, true);
  assert.equal(cons.reactantCharge, 17);

  for (const tpl of REDOX_TEMPLATES) {
    const res = verifyReactionConservation(tpl);
    assert.equal(res.atomConserved, true, `Template ${tpl.id} must conserve atoms`);
    assert.equal(res.chargeConserved, true, `Template ${tpl.id} must conserve charge`);
  }
});

test('Chapter 9 Engine: Electron equivalents, limiting reagent & standard Daniell E0_cell', () => {
  const eqKMnO4 = computeRedoxEquivalent({ moles: 0.2, nFactor: 5, molarMass_g_mol: 158 });
  assert.ok(Math.abs(eqKMnO4.electronEquivalents_mol - 1.0) < 1e-12);
  assert.ok(Math.abs(eqKMnO4.equivalentMass_g_eq - 31.6) < 1e-9);

  // 0.1 mol MnO4- needs 0.5 mol Fe2+; with 0.3 mol Fe2+, Fe2+ is limiting!
  const stoich = computePermanganateFe2Stoichiometry({ nMnO4_mol: 0.1, nFe2_mol: 0.3 });
  assert.equal(stoich.limitingReactant, 'Fe2+');
  assert.ok(Math.abs(stoich.reactedMnO4_mol - 0.06) < 1e-12);
  assert.ok(Math.abs(stoich.remainingMnO4_mol - 0.04) < 1e-12);

  // 0.02 M KMnO4 (nf=5), 0.025 L titrated against H2C2O4 (nf=2) -> requires 0.00125 mol oxalate
  const titr = computeSolutionRedoxEquivalence({ M1: 0.02, V1_L: 0.025, nf1: 5, nf2: 2 });
  assert.ok(Math.abs(titr.electronEquivalents_mol - 0.0025) < 1e-12);
  assert.ok(Math.abs(titr.requiredMolesSpecies2 - 0.00125) < 1e-12);

  // Daniell cell Zn -> Zn2+ (-0.76 V) | Cu2+ -> Cu (+0.34 V): E0 = 1.10 V, dG0 = -2 * F * 1.10 / 1000 kJ
  const daniell = computeStandardCellPotential(0.34, -0.76, 2);
  assert.ok(Math.abs(daniell.E0_cell_V - 1.1) < 1e-12);
  assert.equal(daniell.spontaneousStandard, true);
  assert.ok(Math.abs(daniell.deltaG0_kJ_mol - (-2 * FARADAY_CONSTANT * 1.1) / 1000) < 1e-9);
});
