import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LIGAND_REGISTRY,
  LIGAND_BY_ID,
  WERNER_COBALT_SERIES,
  analyzeCoordinationEntity,
  parseAndNameCoordinationCompound,
  NOMENCLATURE_BENCHMARKS,
  nameToCoordinationFormula,
  OCTAHEDRAL_PROPER_ROTATIONS_24,
  areOctahedralArrangementsEquivalent,
  isOctahedralStructureChiral,
  solveOctahedralCFT,
  solveTetrahedralCFT,
  METAL_CARBONYL_DB,
  computeOverallFormationConstant,
  SPECTROCHEMICAL_SERIES_ORDER,
  CARBONYL_SYNERGIC_SERIES,
  COORD_APPLICATIONS_CATALOG,
} from '../coordinationEngine';

test('Chapter 6 Engine: Werner cobalt series & ligand registry denticity/ambidentate rules', () => {
  assert.equal(WERNER_COBALT_SERIES.length, 4);
  assert.deepEqual(
    WERNER_COBALT_SERIES.map((w) => w.precipitableAgClMoles),
    [3, 2, 1, 0]
  );
  assert.equal(LIGAND_BY_ID['EDTA'].defaultDenticity, 6);
  assert.equal(LIGAND_BY_ID['en'].defaultDenticity, 2);
  assert.equal(LIGAND_BY_ID['NO2'].isAmbidentate, true);
  assert.equal(LIGAND_BY_ID['SCN'].isAmbidentate, true);
  assert.ok(LIGAND_REGISTRY.length >= 16);
});

test('Chapter 6 Engine: coordination number, oxidation state & formal d-count solver', () => {
  const ferrate = analyzeCoordinationEntity({
    metalSymbol: 'Fe',
    ligands: [{ ligandId: 'CN', count: 6 }],
    entityCharge: -4,
  });
  assert.equal(ferrate.valid, true);
  assert.equal(ferrate.coordinationNumber, 6);
  assert.equal(ferrate.oxidationState, 2);
  assert.equal(ferrate.formalDCount, 6);

  const trisOx = analyzeCoordinationEntity({
    metalSymbol: 'Fe',
    ligands: [{ ligandId: 'C2O4', count: 3 }],
    entityCharge: -3,
  });
  assert.equal(trisOx.coordinationNumber, 6);
  assert.equal(trisOx.oxidationState, 3);
  assert.equal(trisOx.formalDCount, 5);
});

test('Chapter 6 Engine: IUPAC nomenclature parser & reverse name dictionary', () => {
  for (const b of NOMENCLATURE_BENCHMARKS) {
    const res = parseAndNameCoordinationCompound(b.formula);
    assert.equal(res.valid, true, `Failed parsing ${b.formula}: ${res.error}`);
    assert.equal(res.iupacName, b.expectedName, `IUPAC mismatch for ${b.formula}`);
    const rev = nameToCoordinationFormula(b.expectedName);
    assert.equal(rev.valid, true);
    assert.equal(rev.formula, b.formula);
  }
});

test('Chapter 6 Engine: SO(3) octahedral rotations detect chirality & cis/trans vs fac/mer equivalence', () => {
  assert.equal(OCTAHEDRAL_PROPER_ROTATIONS_24.length, 24);
  // [M(en)3]: 3 chelates spanning cis edges -> chiral!
  const chiralTrisEn = isOctahedralStructureChiral(
    ['N', 'N', 'N', 'N', 'N', 'N'],
    [[0, 2], [1, 5], [3, 4]]
  );
  assert.equal(chiralTrisEn, true);

  // trans-[Ma2b2(en)]: (+x,-x) Cl, (+y,+z) en, (-y,-z) NH3 -> wait (+x=Cl,-x=Cl) with plane -> achiral!
  const transAchiral = isOctahedralStructureChiral(
    ['Cl', 'Cl', 'en', 'NH3', 'en', 'NH3'],
    [[2, 4]]
  );
  assert.equal(transAchiral, false);

  // Check two trans Ma4b2 orientations are rotationally equivalent (0/1 vs 4/5)
  const transA = ['b', 'b', 'a', 'a', 'a', 'a'];
  const transB = ['a', 'a', 'a', 'a', 'b', 'b'];
  assert.equal(areOctahedralArrangementsEquivalent(transA, [], transB, []), true);
});

test('Chapter 6 Engine: CFT CFSE, high/low spin states, carbonyls & beta formation constant', () => {
  const d6HS = solveOctahedralCFT(6, 'high');
  assert.equal(d6HS.unpairedElectrons, 4);
  assert.ok(Math.abs(d6HS.cfseCoeff - -0.4) < 1e-6);

  const d6LS = solveOctahedralCFT(6, 'low');
  assert.equal(d6LS.unpairedElectrons, 0);
  assert.equal(d6LS.magnetism, 'Diamagnetic');
  assert.ok(Math.abs(d6LS.cfseCoeff - -2.4) < 1e-6);

  const tetD7 = solveTetrahedralCFT(7);
  assert.equal(tetD7.unpairedElectrons, 3);
  assert.ok(Math.abs(tetD7.cfseCoeff - -1.2) < 1e-6);

  assert.equal(METAL_CARBONYL_DB.length, 3);
  assert.ok(METAL_CARBONYL_DB.every((m) => m.ean === 36 && m.valenceElectrons === 18));

  const beta = computeOverallFormationConstant([1e4, 1e3, 1e2]);
  assert.equal(beta.valid, true);
  assert.ok(Math.abs(beta.log10Beta - 9) < 1e-6);

  assert.equal(SPECTROCHEMICAL_SERIES_ORDER.length, 15);
  assert.equal(SPECTROCHEMICAL_SERIES_ORDER[0].ligand, 'I⁻');
  assert.equal(SPECTROCHEMICAL_SERIES_ORDER[14].ligand, 'CO');
  assert.ok(CARBONYL_SYNERGIC_SERIES.length >= 6);
  assert.ok(COORD_APPLICATIONS_CATALOG.length >= 6);
});
