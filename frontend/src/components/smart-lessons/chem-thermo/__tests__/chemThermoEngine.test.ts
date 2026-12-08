import test from 'node:test';
import assert from 'node:assert/strict';
import {
  THERMO_CONSTANTS,
  convertWorkSign,
  lAtmToJoules,
  computeFirstLaw,
  computeConstantPWork,
  computeMultiStageIsothermalWork,
  computeReversibleIsothermalIdealGas,
  computeReversibleAdiabaticIdealGas,
  computeEnthalpyFromInternalEnergy,
  computeInternalEnergyFromEnthalpy,
  computeCoffeeCupCalorimetry,
  computeBombCalorimetry,
  getIdealGasHeatCapacities,
  computeKirchhoffEnthalpy,
  combineHessSteps,
  computeReactionEnthalpyFromFormation,
  computeReactionEnthalpyFromBonds,
  computeEnthalpyOfSolution,
  computeGasExpansionEntropy,
  computePhaseTransitionEntropy,
  computeUniverseEntropy,
  computeGibbsEnergy,
  computeEquilibriumFromDeltaG0,
  computeDeltaG0FromK,
  computeReactionGibbsFromQK,
  computeIdealABEquilibriumExtent,
  NEUTRALIZATION_ENTHALPY_BENCHMARKS,
  THERMO_PROPERTY_BENCHMARKS,
} from '../chemThermoEngine';

test('Chapter 7 Engine: IUPAC First Law, unit conversions & isothermal/adiabatic work', () => {
  assert.equal(convertWorkSign(-250, 'chemistry', 'physics'), 250);
  assert.ok(Math.abs(lAtmToJoules(2) - 202.65) < 1e-6);

  const first = computeFirstLaw(500, -200);
  assert.equal(first.deltaU_J, 300);
  assert.equal(first.energyDirection, 'increase');

  const irrev = computeConstantPWork(2, 1, 5);
  assert.equal(irrev.w_Latm, -8);
  assert.equal(irrev.processType, 'expansion');

  const multi = computeMultiStageIsothermalWork(1, 300, 1, 5, 4);
  const rev = computeReversibleIsothermalIdealGas(1, 300, 1, 5);
  assert.ok(Math.abs(rev.w_J) > Math.abs(irrev.w_J));
  assert.ok(Math.abs(rev.w_J) > Math.abs(multi.w_J));
  assert.equal(rev.deltaU_J, 0);
  assert.ok(Math.abs(rev.q_J + rev.w_J) < 1e-9);

  const adiab = computeReversibleAdiabaticIdealGas(1, 300, 1, 4, 'monatomic');
  assert.ok(adiab.T2_K < 300);
  assert.equal(adiab.w_J, adiab.deltaU_J);
});

test('Chapter 7 Engine: ΔH = ΔU + Δn_g RT, Bomb & Coffee-cup calorimetry, Mayer & Kirchhoff', () => {
  // N2 + 3H2 -> 2NH3: Δn_g = 2 - 4 = -2
  const rel = computeEnthalpyFromInternalEnergy(-87.4, -2, 298.15);
  assert.ok(rel.deltaH_kJ < rel.deltaU_kJ);
  const back = computeInternalEnergyFromEnthalpy(rel.deltaH_kJ, -2, 298.15);
  assert.ok(Math.abs(back.deltaU_kJ - -87.4) < 1e-9);

  const bomb = computeBombCalorimetry({ C_cal_kJ_K: 10.5, deltaT_K: 2.0, n_extent_mol: 0.05, deltaNGas: -1, T_K: 298.15 });
  assert.ok(Math.abs(bomb.deltaU_kJ_mol! - -420) < 1e-6);

  const cup = computeCoffeeCupCalorimetry({ m_solution_g: 200, c_solution_J_gK: 4.184, deltaT_K: 6.82, n_extent_mol: 0.1 });
  assert.ok(Math.abs(cup.deltaH_kJ_mol! - -57.07) < 0.15);

  const mono = getIdealGasHeatCapacities('monatomic');
  assert.ok(Math.abs(mono.difference_J_molK - THERMO_CONSTANTS.R_J_MOL_K) < 1e-9);
  assert.ok(Math.abs(mono.gamma - 5 / 3) < 1e-6);

  const kirch = computeKirchhoffEnthalpy(-92.0, -40, 298, 498);
  assert.ok(Math.abs(kirch.deltaH_T2_kJ_mol - -100.0) < 1e-9);
});

test('Chapter 7 Engine: Hess Law rational combiner, ΔHf°, Bond Energies & Solution Enthalpy', () => {
  const hess = combineHessSteps(
    [
      { id: '1', label: 'C+O2', reactants: [{ formula: 'C', state: 's', coeff: 1 }, { formula: 'O2', state: 'g', coeff: 1 }], products: [{ formula: 'CO2', state: 'g', coeff: 1 }], deltaH_kJ: -393.5 },
      { id: '2', label: 'CO+0.5O2', reactants: [{ formula: 'CO', state: 'g', coeff: 1 }, { formula: 'O2', state: 'g', coeff: { num: 1, den: 2 } }], products: [{ formula: 'CO2', state: 'g', coeff: 1 }], deltaH_kJ: -283.0 },
    ],
    [1, -1]
  );
  assert.ok(Math.abs(hess.totalDeltaH_kJ - -110.5) < 1e-6);
  assert.equal(hess.cancelledTerms.length, 1);

  const rxnF = computeReactionEnthalpyFromFormation(
    [{ formula: 'CH4', coeff: 1, deltaHf_kJ_mol: -74.8 }, { formula: 'O2', coeff: 2, deltaHf_kJ_mol: 0 }],
    [{ formula: 'CO2', coeff: 1, deltaHf_kJ_mol: -393.5 }, { formula: 'H2O', coeff: 2, deltaHf_kJ_mol: -285.8 }]
  );
  assert.ok(Math.abs(rxnF.deltaHr_kJ_mol - -890.3) < 1e-6);

  const rxnB = computeReactionEnthalpyFromBonds(
    [{ bond: 'H-H', count: 1, be_kJ_mol: 436 }, { bond: 'Cl-Cl', count: 1, be_kJ_mol: 243 }],
    [{ bond: 'H-Cl', count: 2, be_kJ_mol: 432 }]
  );
  assert.equal(rxnB.deltaHr_kJ_mol, -185);

  const sol = computeEnthalpyOfSolution(788, -784);
  assert.equal(sol.deltaH_sol_kJ_mol, 4);
  assert.equal(sol.thermalBehavior, 'endothermic');
});

test('Chapter 7 Engine: Entropy, Second Law, Gibbs regimes, Van t Hoff Q/K & benchmarks', () => {
  const dsExp = computeGasExpansionEntropy(1, 1, Math.E);
  assert.ok(Math.abs(dsExp - THERMO_CONSTANTS.R_J_MOL_K) < 1e-9);

  const dsVap = computePhaseTransitionEntropy(40.66, 373.15);
  assert.ok(Math.abs(dsVap - 108.96) < 0.2);

  const univ = computeUniverseEntropy(120, 30, 300); // ΔS_surr = -100 -> +20 spontaneous
  assert.equal(univ.isSpontaneous, true);

  const gibbs = computeGibbsEnergy(-50, -100, 600);
  assert.equal(gibbs.regime, 'spontaneous_low_T');
  assert.equal(gibbs.T_threshold_K, 500);
  assert.equal(gibbs.feasibility, 'nonspontaneous');

  const eq = computeEquilibriumFromDeltaG0(-11.41, 298.15);
  assert.ok(eq.log10K > 1.9 && eq.log10K < 2.1);
  assert.ok(Math.abs(computeDeltaG0FromK(100, 298.15) - -11.416) < 0.05);

  const dir = computeReactionGibbsFromQK(0, 0.5, 298.15);
  assert.equal(dir.direction, 'forward');
  assert.equal(computeIdealABEquilibriumExtent(0, 300), 0.5);

  assert.equal(NEUTRALIZATION_ENTHALPY_BENCHMARKS.length, 5);
  assert.equal(THERMO_PROPERTY_BENCHMARKS.length, 5);
});
