import {
  FARADAY_CONSTANT,
  computeStandardCellPotential,
  verifyAtomAndChargeConservation,
  computeRedoxEquivalent,
  parseRedoxFormula,
} from '../chem-redox/chemRedoxEngine';
import {
  THERMO_CONSTANTS,
  computeEquilibriumFromDeltaG0,
  computeDeltaG0FromK,
  computeReactionGibbsFromQK,
} from '../chem-thermo/chemThermoEngine';
import {
  computeWeakAcidPH,
  computeReactionQuotient,
} from '../chem-eq/chemEqEngine';
import {
  computeMolarity,
  computeDilutionMolarity,
} from '../chem-solutions/chemSolutionsEngine';

export {
  FARADAY_CONSTANT,
  computeStandardCellPotential,
  verifyAtomAndChargeConservation,
  computeRedoxEquivalent,
  parseRedoxFormula,
  THERMO_CONSTANTS,
  computeEquilibriumFromDeltaG0,
  computeDeltaG0FromK,
  computeReactionGibbsFromQK,
  computeWeakAcidPH,
  computeReactionQuotient,
  computeMolarity,
  computeDilutionMolarity,
};

// Re-export physical constants consistent with CODATA / IUPAC 298.15 K
export const ECHEM_CONSTANTS = {
  R_EXACT_J_MOL_K: 8.314462618,
  R_J_MOL_K: THERMO_CONSTANTS.R_J_MOL_K, // 8.314
  F_C_MOL: FARADAY_CONSTANT,             // 96485.33212
  F_APPROX_C_MOL: 96500,                 // Textbook rounding for reference
  T_STD_K: 298.15,
  // (ln 10 * R_exact * 298.15) / F = 0.0591593... V (~0.05916 V)
  NERNST_FACTOR_298_V: (Math.LN10 * 8.314462618 * 298.15) / FARADAY_CONSTANT,
} as const;

function normZero(x: number): number {
  return Math.abs(x) < 1e-14 ? 0 : x;
}

// ─── REFERENCE ELECTRODE DATABASE (IUPAC STANDARD REDUCTION POTENTIALS AT 298 K) ────────

export interface HalfCellEntry {
  id: string;
  label: string;
  couple: string;
  oxidizedSpecies: string;
  reducedSpecies: string;
  n: number;
  E0_V: number;
  phase: 'metal_ion' | 'gas_ion' | 'redox_ion' | 'metal_insoluble';
  ionCharge?: number;
  ionFormula?: string;
  oxidizedStateNote: string;
  reducedStateNote: string;
  color: string;
}

export const STANDARD_REDUCTION_POTENTIALS: HalfCellEntry[] = [
  {
    id: 'Li',
    label: 'Lithium',
    couple: 'Li⁺ / Li',
    oxidizedSpecies: 'Li⁺(aq)',
    reducedSpecies: 'Li(s)',
    n: 1,
    E0_V: -3.05,
    phase: 'metal_ion',
    ionCharge: 1,
    ionFormula: 'Li⁺',
    oxidizedStateNote: 'Strongest standard reducing agent (Li(s) oxidises most readily)',
    reducedStateNote: 'Very weak oxidising agent (Li⁺)',
    color: '#c084fc',
  },
  {
    id: 'K',
    label: 'Potassium',
    couple: 'K⁺ / K',
    oxidizedSpecies: 'K⁺(aq)',
    reducedSpecies: 'K(s)',
    n: 1,
    E0_V: -2.93,
    phase: 'metal_ion',
    ionCharge: 1,
    ionFormula: 'K⁺',
    oxidizedStateNote: 'Extremely strong reducing metal',
    reducedStateNote: 'Weakest oxidising cation',
    color: '#e879f9',
  },
  {
    id: 'Mg',
    label: 'Magnesium',
    couple: 'Mg²⁺ / Mg',
    oxidizedSpecies: 'Mg²⁺(aq)',
    reducedSpecies: 'Mg(s)',
    n: 2,
    E0_V: -2.36,
    phase: 'metal_ion',
    ionCharge: 2,
    ionFormula: 'Mg²⁺',
    oxidizedStateNote: 'Used in sacrificial anodes for underground steel pipes',
    reducedStateNote: 'Negligible oxidising tendency',
    color: '#34d399',
  },
  {
    id: 'Al',
    label: 'Aluminium',
    couple: 'Al³⁺ / Al',
    oxidizedSpecies: 'Al³⁺(aq)',
    reducedSpecies: 'Al(s)',
    n: 3,
    E0_V: -1.66,
    phase: 'metal_ion',
    ionCharge: 3,
    ionFormula: 'Al³⁺',
    oxidizedStateNote: 'Passivated by Al₂O₃ surface film in air/water',
    reducedStateNote: 'Weak oxidising ion',
    color: '#38bdf8',
  },
  {
    id: 'Zn',
    label: 'Zinc',
    couple: 'Zn²⁺ / Zn',
    oxidizedSpecies: 'Zn²⁺(aq)',
    reducedSpecies: 'Zn(s)',
    n: 2,
    E0_V: -0.76,
    phase: 'metal_ion',
    ionCharge: 2,
    ionFormula: 'Zn²⁺',
    oxidizedStateNote: 'Classic Daniell cell anode; sacrificial galvanising metal',
    reducedStateNote: 'Weak oxidising ion',
    color: '#60a5fa',
  },
  {
    id: 'Fe',
    label: 'Iron',
    couple: 'Fe²⁺ / Fe',
    oxidizedSpecies: 'Fe²⁺(aq)',
    reducedSpecies: 'Fe(s)',
    n: 2,
    E0_V: -0.44,
    phase: 'metal_ion',
    ionCharge: 2,
    ionFormula: 'Fe²⁺',
    oxidizedStateNote: 'Corrodes in aerated moisture or acidic water',
    reducedStateNote: 'Moderately weak oxidising ion',
    color: '#fb923c',
  },
  {
    id: 'Ni',
    label: 'Nickel',
    couple: 'Ni²⁺ / Ni',
    oxidizedSpecies: 'Ni²⁺(aq)',
    reducedSpecies: 'Ni(s)',
    n: 2,
    E0_V: -0.25,
    phase: 'metal_ion',
    ionCharge: 2,
    ionFormula: 'Ni²⁺',
    oxidizedStateNote: 'Displaces H₂ slowly from dilute strong acids',
    reducedStateNote: 'Moderate reducing metal',
    color: '#fbbf24',
  },
  {
    id: 'Sn',
    label: 'Tin',
    couple: 'Sn²⁺ / Sn',
    oxidizedSpecies: 'Sn²⁺(aq)',
    reducedSpecies: 'Sn(s)',
    n: 2,
    E0_V: -0.14,
    phase: 'metal_ion',
    ionCharge: 2,
    ionFormula: 'Sn²⁺',
    oxidizedStateNote: 'Protective coating unless scratched (cathodic to Fe)',
    reducedStateNote: 'Weak acid-displacing metal',
    color: '#94a3b8',
  },
  {
    id: 'H2',
    label: 'Hydrogen (SHE)',
    couple: '2H⁺ / H₂',
    oxidizedSpecies: '2H⁺(aq)',
    reducedSpecies: 'H₂(g)',
    n: 2,
    E0_V: 0.0,
    phase: 'gas_ion',
    ionCharge: 1,
    ionFormula: 'H⁺',
    oxidizedStateNote: 'Primary reference half-cell (defined 0.000 V at all temperatures)',
    reducedStateNote: 'Reference reducing gas at 1 bar',
    color: '#a78bfa',
  },
  {
    id: 'Cu',
    label: 'Copper',
    couple: 'Cu²⁺ / Cu',
    oxidizedSpecies: 'Cu²⁺(aq)',
    reducedSpecies: 'Cu(s)',
    n: 2,
    E0_V: 0.34,
    phase: 'metal_ion',
    ionCharge: 2,
    ionFormula: 'Cu²⁺',
    oxidizedStateNote: 'Classic Daniell cell cathode; does not displace H₂ from HCl',
    reducedStateNote: 'Moderate oxidising ion Cu²⁺',
    color: '#f59e0b',
  },
  {
    id: 'I2',
    label: 'Iodine',
    couple: 'I₂ / I⁻',
    oxidizedSpecies: 'I₂(s)',
    reducedSpecies: '2I⁻(aq)',
    n: 2,
    E0_V: 0.54,
    phase: 'redox_ion',
    oxidizedStateNote: 'Mild oxidising halogen',
    reducedStateNote: 'I⁻ is easily oxidised by Fe³⁺, Br₂, Cl₂',
    color: '#a855f7',
  },
  {
    id: 'Fe3_Fe2',
    label: 'Iron(III)/(II)',
    couple: 'Fe³⁺ / Fe²⁺',
    oxidizedSpecies: 'Fe³⁺(aq)',
    reducedSpecies: 'Fe²⁺(aq)',
    n: 1,
    E0_V: 0.77,
    phase: 'redox_ion',
    oxidizedStateNote: 'Oxidises I⁻ to I₂ and Cu(s) to Cu²⁺',
    reducedStateNote: 'Used with Pt inert electrode',
    color: '#f97316',
  },
  {
    id: 'Ag',
    label: 'Silver',
    couple: 'Ag⁺ / Ag',
    oxidizedSpecies: 'Ag⁺(aq)',
    reducedSpecies: 'Ag(s)',
    n: 1,
    E0_V: 0.80,
    phase: 'metal_ion',
    ionCharge: 1,
    ionFormula: 'Ag⁺',
    oxidizedStateNote: 'Noble coinage metal; Ag⁺ is a strong oxidising cation',
    reducedStateNote: 'High standard reduction potential',
    color: '#cbd5e1',
  },
  {
    id: 'Br2',
    label: 'Bromine',
    couple: 'Br₂ / Br⁻',
    oxidizedSpecies: 'Br₂(l)',
    reducedSpecies: '2Br⁻(aq)',
    n: 2,
    E0_V: 1.09,
    phase: 'redox_ion',
    oxidizedStateNote: 'Oxidises I⁻ to I₂ spontaneously',
    reducedStateNote: 'Oxidisable by Cl₂ and MnO₄⁻',
    color: '#ea580c',
  },
  {
    id: 'O2_acid',
    label: 'Oxygen (acidic)',
    couple: 'O₂, 4H⁺ / 2H₂O',
    oxidizedSpecies: 'O₂(g)+4H⁺',
    reducedSpecies: '2H₂O(l)',
    n: 4,
    E0_V: 1.23,
    phase: 'gas_ion',
    oxidizedStateNote: 'Drives rusting/corrosion of iron and hydrogen-oxygen fuel cell cathode',
    reducedStateNote: 'Water oxidises only above +1.23 V (+ overpotential)',
    color: '#06b6d4',
  },
  {
    id: 'Cl2',
    label: 'Chlorine',
    couple: 'Cl₂ / Cl⁻',
    oxidizedSpecies: 'Cl₂(g)',
    reducedSpecies: '2Cl⁻(aq)',
    n: 2,
    E0_V: 1.36,
    phase: 'gas_ion',
    oxidizedStateNote: 'Strong oxidising halogen; evolved in concentrated brine via O₂ overpotential',
    reducedStateNote: 'High discharge resistance except concentrated NaCl',
    color: '#84cc16',
  },
  {
    id: 'MnO4',
    label: 'Permanganate (acidic)',
    couple: 'MnO₄⁻, 8H⁺ / Mn²⁺',
    oxidizedSpecies: 'MnO₄⁻ + 8H⁺',
    reducedSpecies: 'Mn²⁺ + 4H₂O',
    n: 5,
    E0_V: 1.51,
    phase: 'redox_ion',
    oxidizedStateNote: 'Very strong analytical oxidising agent in acid medium',
    reducedStateNote: 'Colourless pale pink Mn²⁺',
    color: '#ec4899',
  },
  {
    id: 'F2',
    label: 'Fluorine',
    couple: 'F₂ / F⁻',
    oxidizedSpecies: 'F₂(g)',
    reducedSpecies: '2F⁻(aq)',
    n: 2,
    E0_V: 2.87,
    phase: 'gas_ion',
    oxidizedStateNote: 'Strongest standard oxidising agent; F⁻ cannot be oxidised in aqueous solution',
    reducedStateNote: 'Weakest reducing anion',
    color: '#fde047',
  },
];

export function getHalfCellById(id: string): HalfCellEntry {
  return (
    STANDARD_REDUCTION_POTENTIALS.find((entry) => entry.id === id) ||
    STANDARD_REDUCTION_POTENTIALS[4]
  );
}

// ─── PART A & B: STANDARD CELL POTENTIAL, DANIELL & OPPOSING VOLTAGE ──────────────────────

export interface GalvanicPairResult {
  cathode: HalfCellEntry;
  anode: HalfCellEntry;
  E0_cell_V: number;
  nLCM: number;
  deltaG0_kJ_mol: number;
  spontaneousForward: boolean;
  iupacNotation: string;
  overallBalancedText: string;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function lcm(a: number, b: number): number {
  return Math.abs(Math.round(a * b)) / gcd(a, b);
}

export function evaluateGalvanicPair(
  anodeId: string,
  cathodeId: string,
  autoOrientSpontaneous = false
): GalvanicPairResult {
  const rawAnode = getHalfCellById(anodeId);
  const rawCathode = getHalfCellById(cathodeId);

  const shouldSwap = autoOrientSpontaneous && rawCathode.E0_V < rawAnode.E0_V;
  const anode = shouldSwap ? rawCathode : rawAnode;
  const cathode = shouldSwap ? rawAnode : rawCathode;

  const nLCM = lcm(anode.n, cathode.n);
  const base = computeStandardCellPotential(cathode.E0_V, anode.E0_V, nLCM);
  const aMult = nLCM / anode.n;
  const cMult = nLCM / cathode.n;

  const aCoeff = aMult > 1 ? `${aMult} ` : '';
  const cCoeff = cMult > 1 ? `${cMult} ` : '';

  const iupacNotation = `${anode.reducedSpecies} | ${anode.oxidizedSpecies} || ${cathode.oxidizedSpecies} | ${cathode.reducedSpecies}`;
  const overallBalancedText = `${aCoeff}${anode.reducedSpecies} + ${cCoeff}${cathode.oxidizedSpecies} → ${aCoeff}${anode.oxidizedSpecies} + ${cCoeff}${cathode.reducedSpecies}`;

  return {
    cathode,
    anode,
    E0_cell_V: normZero(base.E0_cell_V),
    nLCM,
    deltaG0_kJ_mol: normZero(base.deltaG0_kJ_mol),
    spontaneousForward: base.spontaneousStandard,
    iupacNotation,
    overallBalancedText,
  };
}

export type ExternalVoltageMode = 'galvanic' | 'equilibrium_null' | 'electrolytic_reversed';

export interface DaniellOppositionResult {
  mode: ExternalVoltageMode;
  E_cell_V: number;
  V_ext_V: number;
  netDriving_V: number;
  electronFlow: 'Zn -> Cu' | 'None (Equilibrium)' | 'Cu -> Zn';
  currentDirection: 'Cu -> Zn' | 'None' | 'Zn -> Cu';
  znChange: 'Dissolving as Zn²⁺' | 'No net change' | 'Depositing Zn on electrode';
  cuChange: 'Depositing Cu on electrode' | 'No net change' | 'Dissolving as Cu²⁺';
}

export function evaluateDaniellOpposition(
  V_ext_V: number,
  E_cell_V = 1.10
): DaniellOppositionResult {
  const diff = V_ext_V - E_cell_V;
  if (Math.abs(diff) <= 0.005) {
    return {
      mode: 'equilibrium_null',
      E_cell_V,
      V_ext_V,
      netDriving_V: 0,
      electronFlow: 'None (Equilibrium)',
      currentDirection: 'None',
      znChange: 'No net change',
      cuChange: 'No net change',
    };
  }
  if (diff < 0) {
    return {
      mode: 'galvanic',
      E_cell_V,
      V_ext_V,
      netDriving_V: normZero(E_cell_V - V_ext_V),
      electronFlow: 'Zn -> Cu',
      currentDirection: 'Cu -> Zn',
      znChange: 'Dissolving as Zn²⁺',
      cuChange: 'Depositing Cu on electrode',
    };
  }
  return {
    mode: 'electrolytic_reversed',
    E_cell_V,
    V_ext_V,
    netDriving_V: normZero(V_ext_V - E_cell_V),
    electronFlow: 'Cu -> Zn',
    currentDirection: 'Zn -> Cu',
    znChange: 'Depositing Zn on electrode',
    cuChange: 'Dissolving as Cu²⁺',
  };
}

// Note: Intensive property demonstration when scaling half/full reaction by factor k
export function scaleCellReactionThermodynamics(
  E0_cell_V: number,
  nBase: number,
  scaleFactor: number
): {
  E0_scaled_V: number;
  nScaled: number;
  deltaG0_base_kJ_mol: number;
  deltaG0_scaled_kJ_mol: number;
  log10K_base: number;
  log10K_scaled: number;
} {
  if (scaleFactor <= 0) throw new Error('Scale factor must be positive');
  const nScaled = nBase * scaleFactor;
  const deltaG0_base_kJ_mol = normZero((-nBase * FARADAY_CONSTANT * E0_cell_V) / 1000);
  const deltaG0_scaled_kJ_mol = normZero((-nScaled * FARADAY_CONSTANT * E0_cell_V) / 1000);
  const slope = ECHEM_CONSTANTS.NERNST_FACTOR_298_V;
  return {
    E0_scaled_V: normZero(E0_cell_V), // Intensive! Unchanged!
    nScaled,
    deltaG0_base_kJ_mol,
    deltaG0_scaled_kJ_mol,
    log10K_base: normZero((nBase * E0_cell_V) / slope),
    log10K_scaled: normZero((nScaled * E0_cell_V) / slope),
  };
}

// Combining two reduction half-reactions of the same element via ΔG° additivity (Latimer/Frost)
export function combineHalfCellsViaGibbs(
  E0_step1_V: number,
  n1: number,
  E0_step2_V: number,
  n2: number
): {
  nTotal: number;
  E0_overall_V: number;
  deltaG0_1_kJ_mol: number;
  deltaG0_2_kJ_mol: number;
  deltaG0_total_kJ_mol: number;
  naiveSum_V: number;
} {
  const nTotal = n1 + n2;
  if (nTotal <= 0) throw new Error('Total transferred electrons must be positive');
  const deltaG0_1_kJ_mol = (-n1 * FARADAY_CONSTANT * E0_step1_V) / 1000;
  const deltaG0_2_kJ_mol = (-n2 * FARADAY_CONSTANT * E0_step2_V) / 1000;
  const deltaG0_total_kJ_mol = deltaG0_1_kJ_mol + deltaG0_2_kJ_mol;
  const E0_overall_V = (n1 * E0_step1_V + n2 * E0_step2_V) / nTotal;
  return {
    nTotal,
    E0_overall_V: normZero(E0_overall_V),
    deltaG0_1_kJ_mol: normZero(deltaG0_1_kJ_mol),
    deltaG0_2_kJ_mol: normZero(deltaG0_2_kJ_mol),
    deltaG0_total_kJ_mol: normZero(deltaG0_total_kJ_mol),
    naiveSum_V: normZero(E0_step1_V + E0_step2_V),
  };
}

// ─── PART C, D, E: NERNST EQUATION, CONCENTRATION CELLS & HYDROGEN ELECTRODE ───────────────

export function nernstSlopeV(T_K: number = ECHEM_CONSTANTS.T_STD_K, exact = true): number {
  if (T_K <= 0) throw new Error('Temperature must be positive in Kelvin');
  const R = exact ? ECHEM_CONSTANTS.R_EXACT_J_MOL_K : ECHEM_CONSTANTS.R_J_MOL_K;
  return (Math.LN10 * R * T_K) / FARADAY_CONSTANT;
}

export interface NernstCellResult {
  E_cell_V: number;
  E0_cell_V: number;
  nernstShift_V: number;
  slope_V: number;
  lnQ: number;
  log10Q: number;
  deltaG_kJ_mol: number;
  deltaG0_kJ_mol: number;
  log10K: number;
  spontaneous: boolean;
  direction: 'forward' | 'equilibrium' | 'reverse';
}

export function computeNernstCell(params: {
  E0_cell_V: number;
  n: number;
  Q: number;
  T_K?: number;
  use298Shortcut?: boolean;
}): NernstCellResult {
  const { E0_cell_V, n, Q, T_K = 298.15, use298Shortcut = false } = params;
  if (n <= 0) throw new Error('Transferred electrons n must be positive');
  if (!Number.isFinite(Q) || Q <= 0) throw new Error('Reaction quotient Q must be positive');
  if (T_K <= 0) throw new Error('Temperature T must be positive');

  const slope_V = use298Shortcut
    ? 0.05916
    : nernstSlopeV(T_K, true);
  const log10Q = Math.log10(Q);
  const lnQ = Math.log(Q);
  const nernstShift_V = -(slope_V / n) * log10Q;
  const E_cell_V = E0_cell_V + nernstShift_V;

  const deltaG0_kJ_mol = (-n * FARADAY_CONSTANT * E0_cell_V) / 1000;
  const deltaG_kJ_mol = (-n * FARADAY_CONSTANT * E_cell_V) / 1000;
  const log10K = (n * E0_cell_V) / slope_V;

  const direction: 'forward' | 'equilibrium' | 'reverse' =
    Math.abs(E_cell_V) < 1e-7 ? 'equilibrium' : E_cell_V > 0 ? 'forward' : 'reverse';

  return {
    E_cell_V: normZero(E_cell_V),
    E0_cell_V: normZero(E0_cell_V),
    nernstShift_V: normZero(nernstShift_V),
    slope_V,
    lnQ: normZero(lnQ),
    log10Q: normZero(log10Q),
    deltaG_kJ_mol: normZero(deltaG_kJ_mol),
    deltaG0_kJ_mol: normZero(deltaG0_kJ_mol),
    log10K: normZero(log10K),
    spontaneous: E_cell_V > 1e-7,
    direction,
  };
}

// Half-cell reduction potential: M^{n+}(a) + n e^- -> M(s)
export function computeReductionPotentialMetalIon(params: {
  E0_red_V: number;
  n: number;
  activityIon: number;
  T_K?: number;
}): number {
  const { E0_red_V, n, activityIon, T_K = 298.15 } = params;
  if (n <= 0 || activityIon <= 0 || T_K <= 0) {
    throw new Error('n, ion activity, and temperature must be positive');
  }
  const slope = nernstSlopeV(T_K, true);
  // Q_reduction = 1 / a_{M^{n+}} -> E = E0 + (slope/n) log10(a)
  return normZero(E0_red_V + (slope / n) * Math.log10(activityIon));
}

// Concentration cell: M | M^{z+}(a_anode) || M^{z+}(a_cathode) | M
export function computeElectrolyteConcentrationCell(params: {
  z: number;
  a_anode: number;
  a_cathode: number;
  T_K?: number;
}): {
  E_cell_V: number;
  Q: number;
  spontaneous: boolean;
  anodeLabel: string;
  cathodeLabel: string;
} {
  const { z, a_anode, a_cathode, T_K = 298.15 } = params;
  if (z <= 0 || a_anode <= 0 || a_cathode <= 0 || T_K <= 0) {
    throw new Error('Charge z, activities, and temperature must be positive');
  }
  const Q = a_anode / a_cathode;
  const slope = nernstSlopeV(T_K, true);
  const E_cell_V = normZero((slope / z) * Math.log10(a_cathode / a_anode));
  return {
    E_cell_V,
    Q,
    spontaneous: E_cell_V > 1e-9,
    anodeLabel: a_anode <= a_cathode ? 'Dilute compartment (Anode, ox.)' : 'Concentrated compartment (Anode if reversed)',
    cathodeLabel: a_cathode >= a_anode ? 'Concentrated compartment (Cathode, red.)' : 'Dilute compartment',
  };
}

// Hydrogen electrode reduction: 2H+(a) + 2e- -> H2(p_bar)
export function computeHydrogenElectrodePotential(params: {
  pH: number;
  pH2_bar?: number;
  T_K?: number;
}): number {
  const { pH, pH2_bar = 1.0, T_K = 298.15 } = params;
  if (pH2_bar <= 0 || T_K <= 0) throw new Error('pH2 and T must be positive');
  const slope = nernstSlopeV(T_K, true);
  // E = 0 - (slope/2) * log10(p_H2 / [H+]^2) = -slope*pH - (slope/2)*log10(p_H2)
  return normZero(-slope * pH - (slope / 2) * Math.log10(pH2_bar));
}

// ─── PART F & G: GIBBS ENERGY, EQUILIBRIUM CONSTANT (OVERFLOW-SAFE) ───────────────────────

export interface ElectroThermoResult {
  n: number;
  E0_cell_V: number;
  T_K: number;
  deltaG0_kJ_mol: number;
  log10K: number;
  lnK: number;
  K_display: string;
  K_numeric: number | null; // null if overflows JS float (> 1e308)
  isSpontaneousStandard: boolean;
}

export function formatPowerOf10(log10Value: number): string {
  if (!Number.isFinite(log10Value)) return '∞';
  if (Math.abs(log10Value) < 4) {
    const val = Math.pow(10, log10Value);
    return val >= 10 ? val.toFixed(2) : val.toPrecision(4);
  }
  const exp = Math.floor(log10Value);
  const mant = Math.pow(10, log10Value - exp);
  return `${mant.toFixed(2)} × 10^${exp}`;
}

export function computeElectrochemicalThermodynamics(
  E0_cell_V: number,
  n: number,
  T_K = 298.15
): ElectroThermoResult {
  if (n <= 0 || T_K <= 0) throw new Error('n and T_K must be positive');
  const slope = nernstSlopeV(T_K, true);
  const deltaG0_kJ_mol = normZero((-n * FARADAY_CONSTANT * E0_cell_V) / 1000);
  const log10K = normZero((n * E0_cell_V) / slope);
  const lnK = normZero(log10K * Math.LN10);
  const K_numeric = Math.abs(log10K) <= 300 ? Math.pow(10, log10K) : null;
  const K_display = formatPowerOf10(log10K);
  return {
    n,
    E0_cell_V: normZero(E0_cell_V),
    T_K,
    deltaG0_kJ_mol,
    log10K,
    lnK,
    K_display,
    K_numeric,
    isSpontaneousStandard: E0_cell_V > 0,
  };
}

// ─── PART H, I, J, K: CONDUCTANCE, CELL CONSTANT, CONDUCTIVITY & MOLAR CONDUCTIVITY ─────

export interface ConductanceLabResult {
  R_ohm: number;
  G_S: number;
  G_mS: number;
  cellConstant_cm_inv: number;
  cellConstant_m_inv: number;
  kappa_S_cm: number;
  kappa_S_m: number;
  lambdaM_S_cm2_mol: number | null;
  lambdaM_S_m2_mol: number | null;
}

export function computeCellConstant(l_cm: number, A_cm2: number): {
  K_cell_cm_inv: number;
  K_cell_m_inv: number;
} {
  if (l_cm <= 0 || A_cm2 <= 0) throw new Error('Distance l and area A must be positive');
  const K_cell_cm_inv = l_cm / A_cm2;
  const K_cell_m_inv = K_cell_cm_inv * 100; // 1 cm^-1 = 100 m^-1
  return { K_cell_cm_inv, K_cell_m_inv };
}

export function computeConductivityMetrics(params: {
  R_ohm: number;
  cellConstant_cm_inv: number;
  C_mol_L?: number;
}): ConductanceLabResult {
  const { R_ohm, cellConstant_cm_inv, C_mol_L } = params;
  if (R_ohm <= 0 || cellConstant_cm_inv <= 0) {
    throw new Error('Resistance R and cell constant G* must be positive');
  }
  const G_S = 1 / R_ohm;
  const G_mS = G_S * 1000;
  const cellConstant_m_inv = cellConstant_cm_inv * 100;
  const kappa_S_cm = cellConstant_cm_inv * G_S;
  const kappa_S_m = kappa_S_cm * 100; // 1 S/cm = 100 S/m

  let lambdaM_S_cm2_mol: number | null = null;
  let lambdaM_S_m2_mol: number | null = null;

  if (C_mol_L !== undefined) {
    if (C_mol_L <= 0) throw new Error('Concentration C must be positive');
    // Λ_m (S cm^2 mol^-1) = 1000 * κ(S/cm) / C(mol/L)
    lambdaM_S_cm2_mol = (1000 * kappa_S_cm) / C_mol_L;
    // Λ_m (S m^2 mol^-1) = κ(S/m) / (1000 * C(mol/L)) = 1e-4 * Λ_m(S cm^2 mol^-1)
    lambdaM_S_m2_mol = kappa_S_m / (1000 * C_mol_L);
  }

  return {
    R_ohm,
    G_S,
    G_mS,
    cellConstant_cm_inv,
    cellConstant_m_inv,
    kappa_S_cm,
    kappa_S_m,
    lambdaM_S_cm2_mol,
    lambdaM_S_m2_mol,
  };
}

// Direct conversions between cgs/practical cm units and SI m units
export function kappaCmToSi(kappa_S_cm: number): number {
  return kappa_S_cm * 100;
}
export function kappaSiToCm(kappa_S_m: number): number {
  return kappa_S_m / 100;
}
export function lambdaCm2ToSi(lambda_S_cm2_mol: number): number {
  return lambda_S_cm2_mol * 1e-4;
}
export function lambdaSiToCm2(lambda_S_m2_mol: number): number {
  return lambda_S_m2_mol * 1e4;
}

// ─── ELECTROLYTE CURVES & PART L/M: KOHLRAUSCH'S LAW, ALPHA, Ka, Ksp ───────────────────────

export interface StrongWeakCurvePoint {
  C_mol_L: number;
  sqrtC: number;
  lambdaM_S_cm2_mol: number;
  kappa_S_cm: number;
  alpha: number; // 1 for strong electrolyte
}

export interface ElectrolytePreset {
  id: string;
  formula: string;
  name: string;
  type: 'strong' | 'weak';
  lambda0_S_cm2_mol: number; // at 298 K
  onsagerA?: number;         // Debye-Huckel-Onsager slope for strong electrolytes
  Ka?: number;               // Dissociation constant for weak acid/base
  nu: number;                // total ions on dissociation
}

export const ELECTROLYTE_PRESETS: ElectrolytePreset[] = [
  {
    id: 'HCl',
    formula: 'HCl',
    name: 'Hydrochloric Acid (Strong 1:1)',
    type: 'strong',
    lambda0_S_cm2_mol: 426.1,
    onsagerA: 158.0,
    nu: 2,
  },
  {
    id: 'KCl',
    formula: 'KCl',
    name: 'Potassium Chloride (Strong 1:1)',
    type: 'strong',
    lambda0_S_cm2_mol: 149.86,
    onsagerA: 94.9,
    nu: 2,
  },
  {
    id: 'NaCl',
    formula: 'NaCl',
    name: 'Sodium Chloride (Strong 1:1)',
    type: 'strong',
    lambda0_S_cm2_mol: 126.45,
    onsagerA: 89.2,
    nu: 2,
  },
  {
    id: 'CH3COOH',
    formula: 'CH₃COOH',
    name: 'Acetic Acid (Weak 1:1)',
    type: 'weak',
    lambda0_S_cm2_mol: 390.5,
    Ka: 1.75e-5,
    nu: 2,
  },
  {
    id: 'NH4OH',
    formula: 'NH₃(aq)',
    name: 'Aqueous Ammonia (Weak 1:1)',
    type: 'weak',
    lambda0_S_cm2_mol: 271.1,
    Ka: 1.78e-5, // Kb numerically same form for 1:1
    nu: 2,
  },
];

export function computeWeakDissociationAlpha(C_mol_L: number, Ka: number): number {
  if (C_mol_L <= 0 || Ka <= 0) return 0;
  // Exact quadratic solution to Ostwald dilution law: Ka = C * alpha^2 / (1 - alpha)
  // alpha^2 + (Ka/C)*alpha - Ka/C = 0
  const r = Ka / C_mol_L;
  const alpha = (-r + Math.sqrt(r * r + 4 * r)) / 2;
  return Math.min(1, Math.max(0, alpha));
}

export function evaluateElectrolyteAtConcentration(
  preset: ElectrolytePreset,
  C_mol_L: number
): StrongWeakCurvePoint {
  if (C_mol_L <= 0) throw new Error('Concentration C must be positive');
  const sqrtC = Math.sqrt(C_mol_L);
  if (preset.type === 'strong') {
    const A = preset.onsagerA ?? 90;
    const lambdaM = Math.max(5, preset.lambda0_S_cm2_mol - A * sqrtC);
    const kappa = (lambdaM * C_mol_L) / 1000;
    return {
      C_mol_L,
      sqrtC,
      lambdaM_S_cm2_mol: lambdaM,
      kappa_S_cm: kappa,
      alpha: 1.0,
    };
  } else {
    const Ka = preset.Ka ?? 1.75e-5;
    const alpha = computeWeakDissociationAlpha(C_mol_L, Ka);
    const lambdaM = alpha * preset.lambda0_S_cm2_mol;
    const kappa = (lambdaM * C_mol_L) / 1000;
    return {
      C_mol_L,
      sqrtC,
      lambdaM_S_cm2_mol: lambdaM,
      kappa_S_cm: kappa,
      alpha,
    };
  }
}

// Reference limiting molar ionic conductivities at 298 K (S cm^2 mol^-1)
export interface LimitingIonConductivity {
  id: string;
  ion: string;
  charge: number;
  lambda0_S_cm2_mol: number;
}

export const LIMITING_IONIC_CONDUCTIVITIES: LimitingIonConductivity[] = [
  { id: 'H+', ion: 'H⁺', charge: 1, lambda0_S_cm2_mol: 349.6 },
  { id: 'OH-', ion: 'OH⁻', charge: -1, lambda0_S_cm2_mol: 199.1 },
  { id: 'K+', ion: 'K⁺', charge: 1, lambda0_S_cm2_mol: 73.5 },
  { id: 'NH4+', ion: 'NH₄⁺', charge: 1, lambda0_S_cm2_mol: 73.4 },
  { id: 'Na+', ion: 'Na⁺', charge: 1, lambda0_S_cm2_mol: 50.1 },
  { id: 'Ca2+', ion: 'Ca²⁺', charge: 2, lambda0_S_cm2_mol: 119.0 },
  { id: 'Mg2+', ion: 'Mg²⁺', charge: 2, lambda0_S_cm2_mol: 106.0 },
  { id: 'Cl-', ion: 'Cl⁻', charge: -1, lambda0_S_cm2_mol: 76.3 },
  { id: 'Br-', ion: 'Br⁻', charge: -1, lambda0_S_cm2_mol: 78.1 },
  { id: 'CH3COO-', ion: 'CH₃COO⁻', charge: -1, lambda0_S_cm2_mol: 40.9 },
  { id: 'SO42-', ion: 'SO₄²⁻', charge: -2, lambda0_S_cm2_mol: 160.0 },
];

export function computeKohlrauschFromIons(
  nuPlus: number,
  lambdaPlus0: number,
  nuMinus: number,
  lambdaMinus0: number
): number {
  if (nuPlus < 0 || nuMinus < 0) throw new Error('Stoichiometric counts cannot be negative');
  return nuPlus * lambdaPlus0 + nuMinus * lambdaMinus0;
}

export function computeKohlrauschIndirect(
  lambdaA_S_cm2_mol: number,
  lambdaB_S_cm2_mol: number,
  lambdaC_S_cm2_mol: number
): number {
  // e.g. Λ°(CH3COOH) = Λ°(HCl) + Λ°(CH3COONa) - Λ°(NaCl)
  return lambdaA_S_cm2_mol + lambdaB_S_cm2_mol - lambdaC_S_cm2_mol;
}

export function computeWeakElectrolyteParameters(params: {
  lambdaM_S_cm2_mol: number;
  lambdaM0_S_cm2_mol: number;
  C_mol_L: number;
}): {
  alpha: number;
  Ka: number;
  pH_weak_acid_approx: number;
} {
  const { lambdaM_S_cm2_mol, lambdaM0_S_cm2_mol, C_mol_L } = params;
  if (lambdaM0_S_cm2_mol <= 0 || C_mol_L <= 0) {
    throw new Error('Λ° and concentration must be positive');
  }
  const alpha = Math.min(0.999999, Math.max(0, lambdaM_S_cm2_mol / lambdaM0_S_cm2_mol));
  const Ka = (C_mol_L * alpha * alpha) / (1 - alpha);
  const weakPH = computeWeakAcidPH(C_mol_L, Math.max(1e-12, Ka));
  return {
    alpha,
    Ka,
    pH_weak_acid_approx: weakPH.exactWithWaterPH,
  };
}

export function computeSparinglySolubleKsp(params: {
  kappa_solution_S_cm: number;
  kappa_water_S_cm: number;
  lambdaM0_S_cm2_mol: number;
  nuPlus?: number;
  nuMinus?: number;
}): {
  kappa_salt_S_cm: number;
  solubility_mol_L: number;
  Ksp: number;
} {
  const { kappa_solution_S_cm, kappa_water_S_cm, lambdaM0_S_cm2_mol, nuPlus = 1, nuMinus = 1 } = params;
  const kappa_salt_S_cm = Math.max(0, kappa_solution_S_cm - kappa_water_S_cm);
  if (lambdaM0_S_cm2_mol <= 0) throw new Error('Λ° must be positive');
  const solubility_mol_L = (1000 * kappa_salt_S_cm) / lambdaM0_S_cm2_mol;
  const Ksp =
    Math.pow(nuPlus * solubility_mol_L, nuPlus) * Math.pow(nuMinus * solubility_mol_L, nuMinus);
  return { kappa_salt_S_cm, solubility_mol_L, Ksp };
}

// ─── PART I (MODULE 09): ELECTROLYTIC CELLS & PRODUCT PREDICTION ───────────────────────────

export interface ElectrolysisScenario {
  id: string;
  title: string;
  electrolyte: string;
  electrodeType: 'Inert (Pt / Graphite)' | 'Active (Same metal anode)';
  cathodeReaction: string;
  cathodeProduct: string;
  anodeReaction: string;
  anodeProduct: string;
  solutionTrend: string;
  mechanismReason: string;
}

export const ELECTROLYSIS_SCENARIOS: ElectrolysisScenario[] = [
  {
    id: 'molten_nacl',
    title: 'Molten NaCl',
    electrolyte: 'NaCl(l) — only Na⁺ and Cl⁻ present',
    electrodeType: 'Inert (Pt / Graphite)',
    cathodeReaction: 'Na⁺(l) + e⁻ → Na(l)',
    cathodeProduct: 'Liquid Sodium (Na)',
    anodeReaction: '2Cl⁻(l) → Cl₂(g) + 2e⁻',
    anodeProduct: 'Chlorine gas (Cl₂)',
    solutionTrend: 'No water present — direct molten ion discharge only',
    mechanismReason: 'Without competing water molecules, Na⁺ is the only reducible cation and Cl⁻ is the only oxidisable anion.',
  },
  {
    id: 'aq_nacl_conc',
    title: 'Concentrated Aqueous NaCl (Brine)',
    electrolyte: 'Conc. NaCl(aq) — Na⁺, Cl⁻, H₂O',
    electrodeType: 'Inert (Pt / Graphite)',
    cathodeReaction: '2H₂O(l) + 2e⁻ → H₂(g) + 2OH⁻(aq)',
    cathodeProduct: 'H₂(g) + alkaline NaOH',
    anodeReaction: '2Cl⁻(aq) → Cl₂(g) + 2e⁻',
    anodeProduct: 'Cl₂(g) (due to O₂ overpotential)',
    solutionTrend: 'Solution pH increases as OH⁻ accumulates (chlor-alkali process)',
    mechanismReason: 'At the cathode, H₂O reduction (E°_red ≈ −0.83 V at pH 7 / 0.00 V at pH 0) beats Na⁺ (−2.71 V). At the anode, although O₂ evolution has lower E° (+1.23 V) than Cl₂ (+1.36 V), slow O₂ kinetics creates high overpotential so Cl⁻ discharges preferentially in concentrated brine.',
  },
  {
    id: 'aq_cuso4_pt',
    title: 'Aqueous CuSO₄ with Inert Pt Electrodes',
    electrolyte: 'CuSO₄(aq) — Cu²⁺, SO₄²⁻, H₂O',
    electrodeType: 'Inert (Pt / Graphite)',
    cathodeReaction: 'Cu²⁺(aq) + 2e⁻ → Cu(s)',
    cathodeProduct: 'Metallic Copper deposit',
    anodeReaction: '2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻',
    anodeProduct: 'O₂(g) + acidic H⁺',
    solutionTrend: 'Blue Cu²⁺ colour fades and pH drops (H₂SO₄ forms)',
    mechanismReason: 'Cu²⁺ (+0.34 V) reduces far more easily than H₂O (−0.83 V neutral), whereas H₂O oxidises more easily than SO₄²⁻ (+2.01 V for S₂O₈²⁻/SO₄²⁻).',
  },
  {
    id: 'aq_cuso4_cu',
    title: 'Aqueous CuSO₄ with Active Cu Electrodes',
    electrolyte: 'CuSO₄(aq) — electrorefining / copper plating',
    electrodeType: 'Active (Same metal anode)',
    cathodeReaction: 'Cu²⁺(aq) + 2e⁻ → Cu(s)',
    cathodeProduct: 'Pure Copper plated on cathode',
    anodeReaction: 'Cu(s) → Cu²⁺(aq) + 2e⁻',
    anodeProduct: 'Copper anode dissolves as Cu²⁺',
    solutionTrend: '[Cu²⁺] stays constant; blue colour remains unchanged',
    mechanismReason: 'Cu metal oxidation (E°_ox = −0.34 V) requires less potential than H₂O oxidation (E°_ox = −1.23 V), so the Cu anode dissolves instead of evolving O₂.',
  },
  {
    id: 'dilute_h2so4',
    title: 'Dilute H₂SO₄ (Water Electrolysis)',
    electrolyte: 'Dilute H₂SO₄(aq)',
    electrodeType: 'Inert (Pt / Graphite)',
    cathodeReaction: '2H⁺(aq) + 2e⁻ → H₂(g)',
    cathodeProduct: 'H₂(g) — 2 volumes',
    anodeReaction: '2H₂O(l) → O₂(g) + 4H⁺(aq) + 4e⁻',
    anodeProduct: 'O₂(g) — 1 volume',
    solutionTrend: 'Water is consumed; H₂SO₄ gradually concentrates',
    mechanismReason: 'At low [SO₄²⁻], H₂O oxidation dominates cleanly over peroxydisulfate formation, giving the 2:1 H₂:O₂ stoichiometric gas ratio.',
  },
];

// ─── PART N, O, P, Q: FARADAY'S LAWS OF ELECTROLYSIS ─────────────────────────────────────

export interface FaradayDepositionResult {
  charge_C: number;
  faradays_F: number;
  effectiveFaradays_F: number;
  molesElectronsUsed: number;
  molesDeposited: number;
  massDeposited_g: number;
  equivalentWeight_g_eq: number;
  electrochemicalEquivalent_Z_g_C: number;
  limitedByReactant: boolean;
}

export function computeFaradayDeposition(params: {
  current_A: number;
  time_s: number;
  molarMass_g_mol: number;
  z_electrons: number;
  efficiency?: number;           // 0 to 1 (default 1.0)
  initialMolesIon?: number;      // Optional finite-reactant limit
}): FaradayDepositionResult {
  const {
    current_A,
    time_s,
    molarMass_g_mol,
    z_electrons,
    efficiency = 1.0,
    initialMolesIon,
  } = params;
  if (current_A < 0 || time_s < 0) throw new Error('Current and time cannot be negative');
  if (molarMass_g_mol <= 0 || z_electrons <= 0) throw new Error('Molar mass and valency factor z must be positive');
  if (efficiency <= 0 || efficiency > 1) throw new Error('Current efficiency must be in (0, 1]');

  const charge_C = current_A * time_s;
  const faradays_F = charge_C / FARADAY_CONSTANT;
  const effectiveFaradays_F = faradays_F * efficiency;

  const equivalentWeight_g_eq = molarMass_g_mol / z_electrons;
  const electrochemicalEquivalent_Z_g_C = equivalentWeight_g_eq / FARADAY_CONSTANT;

  let molesDeposited = effectiveFaradays_F / z_electrons;
  let limitedByReactant = false;

  if (initialMolesIon !== undefined && molesDeposited > initialMolesIon) {
    molesDeposited = Math.max(0, initialMolesIon);
    limitedByReactant = true;
  }

  const molesElectronsUsed = molesDeposited * z_electrons;
  const massDeposited_g = molesDeposited * molarMass_g_mol;

  return {
    charge_C: normZero(charge_C),
    faradays_F: normZero(faradays_F),
    effectiveFaradays_F: normZero(effectiveFaradays_F),
    molesElectronsUsed: normZero(molesElectronsUsed),
    molesDeposited: normZero(molesDeposited),
    massDeposited_g: normZero(massDeposited_g),
    equivalentWeight_g_eq,
    electrochemicalEquivalent_Z_g_C,
    limitedByReactant,
  };
}

export function computeSeriesDepositionPair(params: {
  charge_C: number;
  molarMass1_g_mol: number;
  z1: number;
  molarMass2_g_mol: number;
  z2: number;
}): {
  mass1_g: number;
  mass2_g: number;
  massRatio_1_over_2: number;
  eqWeightRatio_1_over_2: number;
} {
  const r1 = computeFaradayDeposition({
    current_A: 1,
    time_s: params.charge_C,
    molarMass_g_mol: params.molarMass1_g_mol,
    z_electrons: params.z1,
  });
  const r2 = computeFaradayDeposition({
    current_A: 1,
    time_s: params.charge_C,
    molarMass_g_mol: params.molarMass2_g_mol,
    z_electrons: params.z2,
  });
  return {
    mass1_g: r1.massDeposited_g,
    mass2_g: r2.massDeposited_g,
    massRatio_1_over_2: r1.massDeposited_g / r2.massDeposited_g,
    eqWeightRatio_1_over_2: r1.equivalentWeight_g_eq / r2.equivalentWeight_g_eq,
  };
}

// ─── PART R, S, T, U: BATTERIES, FUEL CELLS & CORROSION ───────────────────────────────────

export interface BatteryCapacityMetrics {
  capacity_Ah: number;
  nominalVoltage_V: number;
  charge_C: number;
  faradays_F: number;
  energy_Wh: number;
  energy_kJ: number;
}

export function computeBatteryCapacityMetrics(
  capacity_Ah: number,
  nominalVoltage_V: number
): BatteryCapacityMetrics {
  if (capacity_Ah < 0 || nominalVoltage_V < 0) {
    throw new Error('Capacity and voltage cannot be negative');
  }
  const charge_C = capacity_Ah * 3600;
  const faradays_F = charge_C / FARADAY_CONSTANT;
  const energy_Wh = capacity_Ah * nominalVoltage_V;
  const energy_kJ = (energy_Wh * 3600) / 1000;
  return {
    capacity_Ah,
    nominalVoltage_V,
    charge_C,
    faradays_F,
    energy_Wh,
    energy_kJ,
  };
}

export function computeFuelCellThermodynamicEfficiency(
  deltaH_kJ_mol: number,
  deltaG_kJ_mol: number
): {
  eta_thermo: number;
  eta_percent: number;
} {
  if (deltaH_kJ_mol === 0) throw new Error('ΔH cannot be zero');
  const eta_thermo = deltaG_kJ_mol / deltaH_kJ_mol;
  return {
    eta_thermo,
    eta_percent: eta_thermo * 100,
  };
}

export interface CorrosionDrivingResult {
  pH: number;
  pO2_bar: number;
  E_Fe_V: number;
  E_O2_cathode_V: number;
  E_cell_corrosion_V: number;
  corrosionFavourable: boolean;
  metalChosen: string;
}

export function evaluateIronCorrosionDriving(params: {
  pH: number;
  pO2_bar?: number;
  fe2Activity?: number;
  protectionMetal?: 'none' | 'Zn' | 'Mg' | 'Sn';
}): CorrosionDrivingResult {
  const { pH, pO2_bar = 0.21, fe2Activity = 1e-6, protectionMetal = 'none' } = params;
  const slope = ECHEM_CONSTANTS.NERNST_FACTOR_298_V;
  // O2 + 4H+ + 4e- -> 2H2O: E = 1.23 - 0.05916*pH + (0.05916/4)*log10(pO2)
  const E_O2_cathode_V = normZero(1.23 - slope * pH + (slope / 4) * Math.log10(Math.max(1e-6, pO2_bar)));
  const E_Fe_V = normZero(-0.44 + (slope / 2) * Math.log10(Math.max(1e-12, fe2Activity)));

  let anodeE = E_Fe_V;
  let metalChosen = 'Unprotected Iron (Fe²⁺/Fe)';
  if (protectionMetal === 'Zn') {
    anodeE = -0.76;
    metalChosen = 'Zinc Sacrificial Anode (Zn²⁺/Zn oxidises preferentially)';
  } else if (protectionMetal === 'Mg') {
    anodeE = -2.36;
    metalChosen = 'Magnesium Sacrificial Anode (Mg²⁺/Mg oxidises preferentially)';
  } else if (protectionMetal === 'Sn') {
    anodeE = -0.14;
    metalChosen = 'Tin Coating (cathodic to Fe — scratches accelerate Fe rusting!)';
  }

  const E_cell_corrosion_V = normZero(E_O2_cathode_V - (protectionMetal === 'Sn' ? E_Fe_V : anodeE));
  return {
    pH,
    pO2_bar,
    E_Fe_V,
    E_O2_cathode_V,
    E_cell_corrosion_V,
    corrosionFavourable: E_cell_corrosion_V > 0,
    metalChosen,
  };
}

export interface BatterySystemSpec {
  id: string;
  name: string;
  category: 'Primary' | 'Secondary' | 'Fuel Cell';
  nominalV: string;
  anodeReaction: string;
  cathodeReaction: string;
  overallReaction: string;
  electrolyte: string;
  keyInsight: string;
}

export const BATTERY_SYSTEMS: BatterySystemSpec[] = [
  {
    id: 'dry_cell',
    name: 'Dry Cell (Leclanché Cell)',
    category: 'Primary',
    nominalV: '~1.5 V (drops over use)',
    anodeReaction: 'Zn(s) → Zn²⁺ + 2e⁻',
    cathodeReaction: 'MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃',
    overallReaction: 'Zn(s) + 2MnO₂(s) + 2NH₄Cl → [Zn(NH₃)₂]Cl₂ + 2MnO(OH)',
    electrolyte: 'Moist paste of NH₄Cl and ZnCl₂',
    keyInsight: 'NH₃ formed at cathode is complexed by Zn²⁺ as [Zn(NH₃)₄]²⁺ to avoid gas pressure buildup; voltage drops gradually as reactant activities change.',
  },
  {
    id: 'mercury_cell',
    name: 'Mercury Button Cell',
    category: 'Primary',
    nominalV: '1.35 V (constant throughout life)',
    anodeReaction: 'Zn(Hg) + 2OH⁻ → ZnO(s) + H₂O + 2e⁻',
    cathodeReaction: 'HgO(s) + H₂O + 2e⁻ → Hg(l) + 2OH⁻',
    overallReaction: 'Zn(Hg) + HgO(s) → ZnO(s) + Hg(l)',
    electrolyte: 'KOH and ZnO paste',
    keyInsight: 'Overall reaction involves only pure solids/liquids (no net change in [OH⁻]!), so Q ≈ 1 remains fixed and cell voltage stays rock-steady at 1.35 V.',
  },
  {
    id: 'lead_acid',
    name: 'Lead Storage Battery',
    category: 'Secondary',
    nominalV: '2.0 V per cell (12 V for 6 cells)',
    anodeReaction: 'Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻',
    cathodeReaction: 'PbO₂(s) + SO₄²⁻(aq) + 4H⁺ + 2e⁻ → PbSO₄(s) + 2H₂O(l)',
    overallReaction: 'Pb(s) + PbO₂(s) + 2H₂SO₄(aq) ⇌ 2PbSO₄(s) + 2H₂O(l)',
    electrolyte: '38% aqueous H₂SO₄ (density ≈ 1.28–1.30 g cm⁻³)',
    keyInsight: 'During discharge H₂SO₄ is consumed and water forms, lowering density; recharging forces the reverse reaction because insoluble PbSO₄ adheres cleanly to both electrodes.',
  },
  {
    id: 'nicd',
    name: 'Nickel–Cadmium (Ni–Cd) Cell',
    category: 'Secondary',
    nominalV: '~1.4 V',
    anodeReaction: 'Cd(s) + 2OH⁻ → Cd(OH)₂(s) + 2e⁻',
    cathodeReaction: '2NiO(OH)(s) + 2H₂O + 2e⁻ → 2Ni(OH)₂(s) + 2OH⁻',
    overallReaction: 'Cd(s) + 2NiO(OH)(s) + 2H₂O(l) ⇌ Cd(OH)₂(s) + 2Ni(OH)₂(s)',
    electrolyte: 'Alkaline KOH(aq)',
    keyInsight: 'Longer cycle life than lead-acid and nearly constant voltage, though heavier and more expensive than modern Li-ion cells.',
  },
  {
    id: 'h2_o2_fuel',
    name: 'H₂–O₂ Alkaline Fuel Cell',
    category: 'Fuel Cell',
    nominalV: '~0.9–1.23 V (std E° = 1.23 V)',
    anodeReaction: '2H₂(g) + 4OH⁻(aq) → 4H₂O(l) + 4e⁻',
    cathodeReaction: 'O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)',
    overallReaction: '2H₂(g) + O₂(g) → 2H₂O(l)',
    electrolyte: 'Concentrated aqueous NaOH / KOH (~200 °C)',
    keyInsight: 'Continuously fed reactants give zero self-discharge and bypass Carnot thermal efficiency limits (~70% electrical efficiency vs ~40% thermal power plants), producing pure water.',
  },
];
