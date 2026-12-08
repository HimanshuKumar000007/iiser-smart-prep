import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CARBON_HYBRIDISATIONS,
  countSigmaPiBonds,
  computeIHD,
  resolvePolyfunctionalNameParts,
  countAlphaHydrogensAlkeneOrCation,
  computeRetentionFactorRf,
  computeLiebigCHPercent,
  computeDumasNitrogenPercent,
  computeKjeldahlNitrogenPercent,
  computeCariusHalogenPercent,
  computeCariusSulfurPercent,
  computeEmpiricalFormulaFromPercents,
} from '../chemOrgBasicsEngine';

test('Tetravalence bond counts, IHD/DBE parity, IUPAC priority swap, and alpha-H hyperconjugation', () => {
  assert.equal(CARBON_HYBRIDISATIONS.length, 3);
  assert.equal(CARBON_HYBRIDISATIONS[2].sCharacterPct, 50);

  // Benzene Kekule count: 12 sigma, 3 pi (6 C-C single+double + 6 C-H single)
  const sp = countSigmaPiBonds({ singleBonds: 9, doubleBonds: 3, tripleBonds: 0 });
  assert.equal(sp.totalSigma, 12);
  assert.equal(sp.totalPi, 3);

  // Benzene C6H6 -> IHD = 4; Pyridine C5H5N -> IHD = 5 + 1 - (5 - 1)/2 = 4; Chlorocyclohexane C6H11Cl -> IHD = 1
  assert.equal(computeIHD({ C: 6, H: 6 }).ihd, 4);
  assert.equal(computeIHD({ C: 5, H: 5, N: 1 }).ihd, 4);
  assert.equal(computeIHD({ C: 6, H: 11, X: 1 }).ihd, 1);

  // Ketone (priority 8) vs Carboxylic acid (priority 1) => suffix '-oic acid', prefix 'oxo-'
  const iupac = resolvePolyfunctionalNameParts(8, 1);
  assert.ok(iupac.principalSuffix.includes('oic acid'));
  assert.ok(iupac.secondaryPrefix.includes('oxo'));

  // tert-butyl cation has 3 attached CH3 -> 9 alpha-H no-bond resonance forms
  const hyp = countAlphaHydrogensAlkeneOrCation(3, 0, 0);
  assert.equal(hyp.alphaHCount, 9);
  assert.equal(hyp.noBondCanonicalForms, 9);
});

test('Chromatography Rf and Quantitative Liebig, Dumas, Kjeldahl, Carius & Empirical derivations', () => {
  const rf = computeRetentionFactorRf(3.6, 9.0);
  assert.ok(Math.abs(rf.rf - 0.4) < 1e-9);

  // 0.246 g sample -> 0.198 g CO2 (C% = 21.95%) and 0.1014 g H2O (H% = 4.58%)
  const ch = computeLiebigCHPercent({ sampleMass_g: 0.246, co2Mass_g: 0.198, h2oMass_g: 0.1014 });
  assert.ok(Math.abs(ch.pctC - 21.9512) < 0.01);
  assert.ok(Math.abs(ch.pctH - 4.580) < 0.01);

  // Dumas NCERT benchmark: 0.3 g -> 50 mL N2 at 300 K, 715 mmHg, aq tension 15 mmHg => dry P = 700, %N ~ 17.46%
  const dumas = computeDumasNitrogenPercent({
    sampleMass_g: 0.3,
    collectedVolume_mL: 50,
    totalPressure_mmHg: 715,
    aqueousTension_mmHg: 15,
    temp_K: 300,
  });
  assert.equal(dumas.dryNitrogenPressure_mmHg, 700);
  assert.ok(Math.abs(dumas.pctN - 17.46) < 0.1);

  // Kjeldahl NCERT benchmark: 0.5 g sample neutralizes 10 mL of 1 M H2SO4 => N=2, %N = 1.4*2*10/0.5 = 56%
  const kj = computeKjeldahlNitrogenPercent({
    sampleMass_g: 0.5,
    acidMolarity_M: 1,
    acidVolumeConsumed_mL: 10,
    acidBasicity: 2,
  });
  assert.ok(Math.abs(kj.pctN - 56) < 1e-9);

  // Carius Halogen (Cl): 0.15 g -> 0.12 g AgCl => (35.5 / 143.5)*(0.12/0.15)*100 = 19.79%
  const cCl = computeCariusHalogenPercent({ sampleMass_g: 0.15, agXMass_g: 0.12, halogen: 'Cl' });
  assert.ok(Math.abs(cCl.pctHalogen - 19.7909) < 0.02);

  // Carius Sulfur: 0.157 g -> 0.4813 g BaSO4 => (32/233)*(0.4813/0.157)*100 = 42.10%
  const cS = computeCariusSulfurPercent({ sampleMass_g: 0.157, baSO4Mass_g: 0.4813 });
  assert.ok(Math.abs(cS.pctSulfur - 42.10) < 0.1);

  // Acetic acid CH2O -> C2H4O2: C=40%, H=6.67%, M=60 => Empirical CH2O, Molecular C2H4O2
  const emp = computeEmpiricalFormulaFromPercents({
    pctC: 40,
    pctH: 6.67,
    molecularMass_g_mol: 60,
  });
  assert.equal(emp.empiricalFormulaString, 'CH2O');
  assert.equal(emp.molecularFormulaString, 'C2H4O2');
});
