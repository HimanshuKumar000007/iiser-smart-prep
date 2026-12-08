import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AVOGADRO_CONSTANT,
  parseChemicalFormula,
  calculateFormulaMass,
  computeIsotopeWeightedMass,
  convertMoleQuantity,
  deriveEmpiricalAndMolecular,
  analyzeAndBalanceEquation,
  computeLimitingReaction,
  computePurityAndYield,
  computeIdealGasVolume,
  computeReactionBalanceScale,
  computeGasVolumeReaction,
  analyzeCombustionEmpirical,
  analyzeHydrateHeating,
  parseCustomEquationString,
  analyzeIonicDissociation,
  computeSolutionStoichiometry,
  computeBinaryMixture,
} from '../chemEngine';

test('Formula parser handles nested brackets and hydrates', () => {
  const al = parseChemicalFormula('Al2(SO4)3');
  assert.equal(al.valid, true);
  assert.deepEqual(al.counts, { Al: 2, S: 3, O: 12 });
  assert.equal(al.totalAtoms, 17);

  const hyd = parseChemicalFormula('CuSO4·5H2O');
  assert.equal(hyd.valid, true);
  assert.equal(hyd.hydrateWaterCount, 5);
  assert.deepEqual(hyd.counts, { Cu: 1, S: 1, O: 9, H: 10 });

  const bad = parseChemicalFormula('h2o');
  assert.equal(bad.valid, false);
});

test('Formula mass & percentage composition calculations', () => {
  const h2o = calculateFormulaMass('H2O');
  assert.equal(h2o.massInU, 18);
  const al2 = calculateFormulaMass('Al2(SO4)3');
  assert.equal(al2.massInU, 342);
  const cuso4 = calculateFormulaMass('CuSO4·5H2O');
  assert.equal(cuso4.massInU, 249.5);
  assert.ok(Math.abs((cuso4.hydrateWaterMassPercent ?? 0) - (90 / 249.5) * 100) < 1e-6);
});

test('Isotope abundance average validates 100% sum', () => {
  const cl = computeIsotopeWeightedMass([
    { label: '35Cl', massU: 35, percentAbundance: 75 },
    { label: '37Cl', massU: 37, percentAbundance: 25 },
  ]);
  assert.equal(cl.valid, true);
  assert.equal(cl.avgMassU, 35.5);

  const bad = computeIsotopeWeightedMass([
    { label: 'A', massU: 35, percentAbundance: 70 },
    { label: 'B', massU: 37, percentAbundance: 25 },
  ]);
  assert.equal(bad.valid, false);
});

test('Mole conversions & ideal gas molar volumes (1 atm vs 1 bar)', () => {
  const water = convertMoleQuantity({ formula: 'H2O', knownType: 'massG', knownValue: 9 });
  assert.equal(water.valid, true);
  assert.equal(water.moles, 0.5);
  assert.ok(Math.abs(water.particles - 0.5 * AVOGADRO_CONSTANT) < 1e10);
  assert.ok(Math.abs(water.totalAtoms - 1.5 * AVOGADRO_CONSTANT) < 1e10);

  const gasAtm = computeIdealGasVolume({ moles: 1, tempK: 273.15, pressure: 1, pressureUnit: 'atm' });
  assert.equal(gasAtm.valid, true);
  assert.ok(Math.abs(gasAtm.molarVolumeL - 22.414) < 0.01);

  const gasBar = computeIdealGasVolume({ moles: 1, tempK: 273.15, pressure: 1, pressureUnit: 'bar' });
  assert.equal(gasBar.valid, true);
  assert.ok(Math.abs(gasBar.molarVolumeL - 22.711) < 0.01);
});

test('Conservation of mass and Gay-Lussac gaseous volume ratios', () => {
  const cMass = computeReactionBalanceScale({ reactionId: 'carbon_burn', reactantMassesG: [12, 32] });
  assert.equal(cMass.valid, true);
  if (cMass.valid) {
    assert.equal(cMass.conserved, true);
    assert.equal(cMass.productStates[0].formedMassG, 44);
  }

  const gasVapor = computeGasVolumeReaction({
    reactionId: 'h2_o2',
    reactantVolumesML: [100, 50],
    waterAsLiquid: false,
  });
  assert.equal(gasVapor.valid, true);
  if (gasVapor.valid) {
    assert.equal(gasVapor.productResults[0].gasVolumeML, 100);
    assert.equal(gasVapor.finalGasTotalML, 100);
  }

  const gasLiquid = computeGasVolumeReaction({
    reactionId: 'h2_o2',
    reactantVolumesML: [100, 50],
    waterAsLiquid: true,
  });
  assert.equal(gasLiquid.valid, true);
  if (gasLiquid.valid) {
    assert.equal(gasLiquid.productResults[0].gasVolumeML, 0);
    assert.equal(gasLiquid.finalGasTotalML, 0);
  }
});

test('Empirical & molecular formula derivation + combustion & hydrate analysis', () => {
  const glucose = deriveEmpiricalAndMolecular(
    [
      { symbol: 'C', value: 40.0 },
      { symbol: 'H', value: 6.67 },
      { symbol: 'O', value: 53.33 },
    ],
    'percent',
    180
  );
  assert.equal(glucose.valid, true);
  assert.equal(glucose.empiricalFormula, 'CH2O');
  assert.equal(glucose.molecularFormula, 'C6H12O6');
  assert.equal(glucose.molecularMultiplierK, 6);

  const feOx = deriveEmpiricalAndMolecular(
    [
      { symbol: 'Fe', value: 70 },
      { symbol: 'O', value: 30 },
    ],
    'percent'
  );
  assert.equal(feOx.valid, true);
  assert.equal(feOx.empiricalFormula, 'Fe2O3');

  const incompatible = deriveEmpiricalAndMolecular(
    [
      { symbol: 'C', value: 40 },
      { symbol: 'H', value: 6.67 },
      { symbol: 'O', value: 53.33 },
    ],
    'percent',
    100
  );
  assert.equal(incompatible.valid, false);

  const comb = analyzeCombustionEmpirical({
    sampleMassG: 3.0,
    co2MassG: 4.4,
    h2oMassG: 1.8,
    hasOxygen: true,
    molecularMolarMass: 60,
  });
  assert.equal(comb.valid, true);
  if (comb.valid) {
    assert.equal(comb.empiricalFormula, 'CH2O');
    assert.equal(comb.molecularFormula, 'C2H4O2');
  }

  const hydLoss = analyzeHydrateHeating({
    anhydrousFormula: 'CuSO4',
    hydratedSampleG: 24.95,
    anhydrousResidueG: 15.95,
  });
  assert.equal(hydLoss.valid, true);
  if (hydLoss.valid) {
    assert.equal(hydLoss.nearestIntX, 5);
  }
});

test('Equation balancing & custom ionic equation validation', () => {
  const comb = analyzeAndBalanceEquation(
    [
      { formula: 'Fe', coeff: 1 },
      { formula: 'O2', coeff: 1 },
    ],
    [{ formula: 'Fe2O3', coeff: 1 }]
  );
  assert.equal(comb.validFormulae, true);
  assert.equal(comb.isBalanced, false);
  assert.deepEqual(comb.solvedReactantCoeffs, [4, 3]);
  assert.deepEqual(comb.solvedProductCoeffs, [2]);

  const ionicOk = parseCustomEquationString('Ag+(aq) + Cl-(aq) -> AgCl(s)');
  assert.equal(ionicOk.valid, true);
  if (ionicOk.valid) {
    assert.equal(ionicOk.isFullyBalanced, true);
    assert.equal(ionicOk.chargeBalanced, true);
  }

  const ionicBad = parseCustomEquationString('2Ag+(aq) + Cl-(aq) -> AgCl(s)');
  assert.equal(ionicBad.valid, true);
  if (ionicBad.valid) {
    assert.equal(ionicBad.isFullyBalanced, false);
  }
});

test('Limiting reagent, reaction extent, purity/yield, ionic dissociation, solutions & mixtures', () => {
  const lr = computeLimitingReaction({
    reactants: [
      { formula: 'H2', coeff: 2, initialQty: 5 },
      { formula: 'O2', coeff: 1, initialQty: 2 },
    ],
    products: [{ formula: 'H2O', coeff: 2 }],
    inputUnit: 'mol',
    progressFraction: 1,
  });
  assert.equal(lr.valid, true);
  assert.equal(lr.limitingStatus, 'second');
  assert.equal(lr.xiMax, 2);
  assert.equal(lr.reactantStates[0].remainingMol, 1);
  assert.equal(lr.productStates[0].formedMol, 4);

  const purityYield = computePurityAndYield({
    sampleMassG: 250,
    purityPercent: 80,
    reactantFormula: 'CaCO3',
    reactantCoeff: 1,
    productFormula: 'CO2',
    productCoeff: 1,
    actualProductMassG: 70.4,
  });
  assert.equal(purityYield.valid, true);
  assert.equal(purityYield.pureReactantMassG, 200);
  assert.equal(purityYield.theoreticalProductMassG, 88);
  assert.ok(Math.abs((purityYield.percentYield ?? 0) - 80) < 1e-6);

  const dissoc = analyzeIonicDissociation({ formula: 'Al2(SO4)3', moles: 0.5 });
  assert.equal(dissoc.valid, true);
  if (dissoc.valid) {
    assert.equal(dissoc.cationMoles, 1.0);
    assert.equal(dissoc.anionMoles, 1.5);
    assert.equal(dissoc.totalIonMoles, 2.5);
  }

  const titr = computeSolutionStoichiometry({
    mode: 'titration',
    acidFormula: 'H2SO4',
    acidMolarity: 0.5,
    acidVolML: 40,
    baseMolarity: 0.4,
  });
  assert.equal(titr.valid, true);
  if (titr.valid && titr.mode === 'titration') {
    assert.ok(Math.abs(titr.requiredBaseVolML - 100) < 1e-6);
  }

  // Binary mixture: 184 g mixture of CaCO3 (M=100) + MgCO3 (M=84) yielding 88 g CO2 (2 mol) => 100 g CaCO3 (1 mol) + 84 g MgCO3 (1 mol)
  const mix = computeBinaryMixture({
    formula1: 'CaCO3',
    formula2: 'MgCO3',
    prodPerMol1: 1,
    prodPerMol2: 1,
    productFormula: 'CO2',
    totalMixtureMassG: 184,
    measuredProductMassG: 88,
  });
  assert.equal(mix.valid, true);
  if (mix.valid) {
    assert.ok(Math.abs(mix.mass1G - 100) < 1e-6);
    assert.ok(Math.abs(mix.mass2G - 84) < 1e-6);
  }
});
