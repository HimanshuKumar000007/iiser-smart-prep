import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CX_BOND_SERIES,
  evaluateSubstitutionMechanism,
  computeSpecificRotation,
  computeEnantiomericExcessPct,
} from '../chemHaloalkanesEngine';

test('CX bond trends capture peak CH3Cl dipole anomaly and weakest C–I enthalpy', () => {
  assert.equal(CX_BOND_SERIES.length, 4);
  const f = CX_BOND_SERIES.find((x) => x.halogen === 'F')!;
  const cl = CX_BOND_SERIES.find((x) => x.halogen === 'Cl')!;
  const i = CX_BOND_SERIES.find((x) => x.halogen === 'I')!;

  // CH3Cl dipole (1.860 D) peaks slightly above CH3F (1.847 D)
  assert.ok(cl.dipoleMoment_D > f.dipoleMoment_D);
  assert.ok(f.bondEnthalpy_kJ_mol > cl.bondEnthalpy_kJ_mol && cl.bondEnthalpy_kJ_mol > i.bondEnthalpy_kJ_mol);
  assert.ok(i.bondLength_pm > cl.bondLength_pm && cl.bondLength_pm > f.bondLength_pm);
});

test('SN1 vs SN2 selector, polarimetry specific rotation, and enantiomeric excess', () => {
  const sn2 = evaluateSubstitutionMechanism({
    substrate: 'primary',
    nucleophileStrength: 'strong_anionic',
    solvent: 'polar_aprotic',
  });
  assert.ok(sn2.dominantMechanism.includes('SN2'));
  assert.ok(sn2.stereochemistry.includes('Inversion'));

  const sn1 = evaluateSubstitutionMechanism({
    substrate: 'tertiary',
    nucleophileStrength: 'weak_neutral',
    solvent: 'polar_protic',
  });
  assert.ok(sn1.dominantMechanism.includes('SN1'));
  assert.ok(sn1.stereochemistry.includes('Racemisation'));

  const aryl = evaluateSubstitutionMechanism({
    substrate: 'aryl_vinyl',
    nucleophileStrength: 'strong_anionic',
    solvent: 'polar_aprotic',
  });
  assert.ok(aryl.dominantMechanism.includes('No SN1 or SN2'));

  // Specific rotation: observed = +12 deg, l = 2 dm, c = 0.2 g/mL => +30 deg
  const alpha = computeSpecificRotation({ observedDeg: 12, pathLength_dm: 2, concentration_g_mL: 0.2 });
  assert.ok(Math.abs(alpha - 30) < 1e-9);

  // ee% = 30 / 60 * 100 = 50% => major 75%, minor 25%
  const ee = computeEnantiomericExcessPct(30, 60);
  assert.ok(Math.abs(ee.eePct - 50) < 1e-9);
  assert.ok(Math.abs(ee.majorPct - 75) < 1e-9);
  assert.ok(Math.abs(ee.minorPct - 25) < 1e-9);
});
