import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ECHEM_CONSTANTS,
  evaluateGalvanicPair,
  evaluateDaniellOpposition,
  scaleCellReactionThermodynamics,
  combineHalfCellsViaGibbs,
  computeNernstCell,
  computeElectrolyteConcentrationCell,
  computeHydrogenElectrodePotential,
  computeElectrochemicalThermodynamics,
  computeCellConstant,
  computeConductivityMetrics,
  kappaCmToSi,
  lambdaCm2ToSi,
  computeKohlrauschFromIons,
  computeKohlrauschIndirect,
  computeWeakElectrolyteParameters,
  computeSparinglySolubleKsp,
  computeFaradayDeposition,
  computeSeriesDepositionPair,
  computeBatteryCapacityMetrics,
  computeFuelCellThermodynamicEfficiency,
  evaluateIronCorrosionDriving,
} from '../chemElectrochemistryEngine';

test('Galvanic Daniell cell, external opposition regimes, and Gibbs Latimer additivity', () => {
  const daniell = evaluateGalvanicPair('Zn', 'Cu');
  assert.ok(Math.abs(daniell.E0_cell_V - 1.1) < 1e-9);
  assert.equal(daniell.nLCM, 2);
  assert.equal(daniell.spontaneousForward, true);
  assert.ok(daniell.deltaG0_kJ_mol < -210);

  assert.equal(evaluateDaniellOpposition(0.8).mode, 'galvanic');
  assert.equal(evaluateDaniellOpposition(1.1).mode, 'equilibrium_null');
  assert.equal(evaluateDaniellOpposition(1.4).mode, 'electrolytic_reversed');

  const scaled = scaleCellReactionThermodynamics(1.1, 2, 2);
  assert.ok(Math.abs(scaled.E0_scaled_V - 1.1) < 1e-9);
  assert.equal(scaled.nScaled, 4);
  assert.ok(Math.abs(scaled.deltaG0_scaled_kJ_mol - 2 * scaled.deltaG0_base_kJ_mol) < 1e-6);

  // Fe3+ -> Fe2+ (+0.77 V, n=1) + Fe2+ -> Fe (-0.44 V, n=2) => Fe3+ -> Fe (-0.0367 V, n=3)
  const comb = combineHalfCellsViaGibbs(0.77, 1, -0.44, 2);
  assert.equal(comb.nTotal, 3);
  assert.ok(Math.abs(comb.E0_overall_V - (0.77 - 0.88) / 3) < 1e-6);
});

test('Nernst equation, pH sensor, concentration cells, and log10K thermodynamics', () => {
  const slope = ECHEM_CONSTANTS.NERNST_FACTOR_298_V;
  assert.ok(Math.abs(slope - 0.05916) < 0.0002);

  // Daniell cell with [Zn2+] = 0.01 M, [Cu2+] = 1 M => Q = 0.01 => E = 1.10 + slope
  const res = computeNernstCell({ E0_cell_V: 1.1, n: 2, Q: 0.01 });
  assert.ok(Math.abs(res.E_cell_V - (1.1 + slope)) < 1e-4);

  const eShePh5 = computeHydrogenElectrodePotential({ pH: 5, pH2_bar: 1 });
  assert.ok(Math.abs(eShePh5 + 5 * slope) < 1e-4);

  const conc = computeElectrolyteConcentrationCell({ z: 1, a_anode: 0.01, a_cathode: 1.0 });
  assert.ok(Math.abs(conc.E_cell_V - 2 * slope) < 1e-4);
  assert.equal(conc.spontaneous, true);

  const thermo = computeElectrochemicalThermodynamics(1.1, 2);
  assert.ok(thermo.log10K > 37 && thermo.log10K < 37.5);
});

test('Conductance, SI/cgs conversions, Kohlrausch indirect law, weak Ka, and AgCl Ksp', () => {
  const gStar = computeCellConstant(1.5, 3.0);
  assert.ok(Math.abs(gStar.K_cell_cm_inv - 0.5) < 1e-9);
  assert.ok(Math.abs(gStar.K_cell_m_inv - 50) < 1e-9);

  const cond = computeConductivityMetrics({ R_ohm: 500, cellConstant_cm_inv: 1.29, C_mol_L: 0.02 });
  assert.ok(Math.abs(kappaCmToSi(cond.kappa_S_cm) - cond.kappa_S_m) < 1e-9);
  assert.ok(Math.abs(lambdaCm2ToSi(cond.lambdaM_S_cm2_mol ?? 0) - (cond.lambdaM_S_m2_mol ?? 0)) < 1e-9);

  // Λ°(CaCl2) = 119.0 + 2*76.3 = 271.6
  assert.ok(Math.abs(computeKohlrauschFromIons(1, 119.0, 2, 76.3) - 271.6) < 1e-6);

  // Λ°(HAc) = Λ°(HCl) + Λ°(NaAc) - Λ°(NaCl) = 426.1 + 91.0 - 126.5 = 390.6
  const hAc = computeKohlrauschIndirect(426.1, 91.0, 126.5);
  assert.ok(Math.abs(hAc - 390.6) < 1e-6);

  const weak = computeWeakElectrolyteParameters({ lambdaM_S_cm2_mol: 19.53, lambdaM0_S_cm2_mol: 390.6, C_mol_L: 0.01 });
  assert.ok(Math.abs(weak.alpha - 0.05) < 1e-4);
  assert.ok(weak.Ka > 2.5e-5 && weak.Ka < 2.7e-5);

  const agcl = computeSparinglySolubleKsp({
    kappa_solution_S_cm: 3.41e-6,
    kappa_water_S_cm: 1.60e-6,
    lambdaM0_S_cm2_mol: 138.3,
  });
  assert.ok(Math.abs(agcl.solubility_mol_L - 1.3087e-5) < 1e-7);
  assert.ok(agcl.Ksp > 1.7e-10 && agcl.Ksp < 1.8e-10);
});

test('Faraday deposition, series equivalent ratio, fuel cell efficiency, and corrosion drivers', () => {
  const cu = computeFaradayDeposition({
    current_A: 1.5,
    time_s: 600,
    molarMass_g_mol: 63.5,
    z_electrons: 2,
  });
  assert.ok(Math.abs(cu.charge_C - 900) < 1e-9);
  assert.ok(cu.massDeposited_g > 0.29 && cu.massDeposited_g < 0.30);

  const series = computeSeriesDepositionPair({
    charge_C: 96485.33212,
    molarMass1_g_mol: 108,
    z1: 1,
    molarMass2_g_mol: 63.5,
    z2: 2,
  });
  assert.ok(Math.abs(series.mass1_g - 108) < 0.05);
  assert.ok(Math.abs(series.massRatio_1_over_2 - series.eqWeightRatio_1_over_2) < 1e-9);

  const bat = computeBatteryCapacityMetrics(60, 12);
  assert.equal(bat.energy_Wh, 720);

  const fc = computeFuelCellThermodynamicEfficiency(-285.8, -237.1);
  assert.ok(fc.eta_percent > 82.5 && fc.eta_percent < 83.5);

  const rustAcid = evaluateIronCorrosionDriving({ pH: 4 });
  const rustBase = evaluateIronCorrosionDriving({ pH: 10 });
  assert.ok(rustAcid.E_cell_corrosion_V > rustBase.E_cell_corrosion_V);

  const znProt = evaluateIronCorrosionDriving({ pH: 7, protectionMetal: 'Zn' });
  assert.ok(znProt.E_cell_corrosion_V > rustBase.E_cell_corrosion_V);
});
