import { THERMO_CONSTANTS } from '../chem-thermo/chemThermoEngine';

export { THERMO_CONSTANTS };

export const ORG_ATOMIC_MASSES = {
  C: 12.011,
  H: 1.008,
  N: 14.007,
  O: 15.999,
  S: 32.06,
  Cl: 35.45,
  Br: 79.904,
  I: 126.904,
  Ag: 107.868,
  Ba: 137.327,
  // Integer atomic weights frequently used in NCERT quantitative problems
  C_INT: 12,
  H_INT: 1,
  N_INT: 14,
  O_INT: 16,
  S_INT: 32,
  Cl_INT: 35.5,
  Br_INT: 80,
  I_INT: 127,
  Ag_INT: 108,
  Ba_INT: 137,
} as const;

function normZero(x: number): number {
  return Math.abs(x) < 1e-12 ? 0 : x;
}

// ─── MODULE 01: HYBRIDISATION & CARBON GEOMETRY ───────────────────────────────────────────

export interface HybridisationSpec {
  id: 'sp3' | 'sp2' | 'sp';
  label: string;
  sCharacterPct: number;
  pCharacterPct: number;
  geometry: string;
  bondAngleDeg: number;
  sigmaCount: number;
  piCount: number;
  ccBondLengthPm: number;
  chBondLengthPm: number;
  relativeElectronegativity: number;
  exampleFormula: string;
}

export const CARBON_HYBRIDISATIONS: HybridisationSpec[] = [
  {
    id: 'sp3',
    label: 'sp³ (Alkane / Saturated)',
    sCharacterPct: 25,
    pCharacterPct: 75,
    geometry: 'Tetrahedral',
    bondAngleDeg: 109.5,
    sigmaCount: 4,
    piCount: 0,
    ccBondLengthPm: 154,
    chBondLengthPm: 109,
    relativeElectronegativity: 2.48,
    exampleFormula: 'CH₄, C₂H₆',
  },
  {
    id: 'sp2',
    label: 'sp² (Alkene / Carbonyl / Benzene)',
    sCharacterPct: 33.3,
    pCharacterPct: 66.7,
    geometry: 'Trigonal Planar',
    bondAngleDeg: 120.0,
    sigmaCount: 3,
    piCount: 1,
    ccBondLengthPm: 134,
    chBondLengthPm: 108,
    relativeElectronegativity: 2.75,
    exampleFormula: 'H₂C=CH₂, C₆H₆',
  },
  {
    id: 'sp',
    label: 'sp (Alkyne / Nitrile)',
    sCharacterPct: 50,
    pCharacterPct: 50,
    geometry: 'Linear',
    bondAngleDeg: 180.0,
    sigmaCount: 2,
    piCount: 2,
    ccBondLengthPm: 120,
    chBondLengthPm: 106,
    relativeElectronegativity: 3.29,
    exampleFormula: 'HC≡CH, CH₃C≡N',
  },
];

// Acyclic/polyatomic molecule σ and π bond counter helper
export function countSigmaPiBonds(params: {
  singleBonds: number;
  doubleBonds: number;
  tripleBonds: number;
}): {
  totalSigma: number;
  totalPi: number;
} {
  const { singleBonds, doubleBonds, tripleBonds } = params;
  if (singleBonds < 0 || doubleBonds < 0 || tripleBonds < 0) {
    throw new Error('Bond counts cannot be negative');
  }
  return {
    totalSigma: singleBonds + doubleBonds + tripleBonds,
    totalPi: doubleBonds + 2 * tripleBonds,
  };
}

// ─── MODULE 02: DEGREE OF UNSATURATION / IHD ──────────────────────────────────────────────

export function computeIHD(params: {
  C: number;
  H: number;
  X?: number; // Halogens F, Cl, Br, I
  N?: number; // Nitrogen (trivalent)
}): {
  ihd: number;
  validEvenParity: boolean;
} {
  const { C, H, X = 0, N = 0 } = params;
  if (C < 0 || H < 0 || X < 0 || N < 0) throw new Error('Atom counts cannot be negative');
  const raw = C + 1 - (H + X - N) / 2;
  return {
    ihd: normZero(raw),
    validEvenParity: Number.isInteger(raw) && raw >= 0,
  };
}

// ─── MODULE 04: IUPAC PRIORITY & VALIDATION DATABASE ──────────────────────────────────────

export interface IupacGroupSpec {
  priority: number;
  groupName: string;
  formula: string;
  suffix: string;
  prefix: string;
}

export const IUPAC_PRIORITY_TABLE: IupacGroupSpec[] = [
  { priority: 1, groupName: 'Carboxylic acid', formula: '–COOH', suffix: '-oic acid / carboxylic acid', prefix: 'carboxy-' },
  { priority: 2, groupName: 'Sulfonic acid', formula: '–SO₃H', suffix: '-sulfonic acid', prefix: 'sulfo-' },
  { priority: 3, groupName: 'Ester', formula: '–COOR', suffix: '-oate', prefix: 'alkoxycarbonyl-' },
  { priority: 4, groupName: 'Acyl halide', formula: '–COCl', suffix: '-oyl chloride', prefix: 'haloformyl-' },
  { priority: 5, groupName: 'Amide', formula: '–CONH₂', suffix: '-amide', prefix: 'carbamoyl-' },
  { priority: 6, groupName: 'Nitrile', formula: '–C≡N', suffix: '-nitrile', prefix: 'cyano-' },
  { priority: 7, groupName: 'Aldehyde', formula: '–CHO', suffix: '-al / carbaldehyde', prefix: 'formyl- / oxo-' },
  { priority: 8, groupName: 'Ketone', formula: '>C=O', suffix: '-one', prefix: 'oxo-' },
  { priority: 9, groupName: 'Alcohol', formula: '–OH', suffix: '-ol', prefix: 'hydroxy-' },
  { priority: 10, groupName: 'Amine', formula: '–NH₂', suffix: '-amine', prefix: 'amino-' },
];

export function resolvePolyfunctionalNameParts(
  principalPriority: number,
  secondaryPriority: number
): {
  principalSuffix: string;
  secondaryPrefix: string;
} {
  const p = IUPAC_PRIORITY_TABLE.find((g) => g.priority === principalPriority) || IUPAC_PRIORITY_TABLE[0];
  const s = IUPAC_PRIORITY_TABLE.find((g) => g.priority === secondaryPriority) || IUPAC_PRIORITY_TABLE[7];
  if (s.priority < p.priority) {
    // Swap so higher priority (smaller number) supplies suffix
    return {
      principalSuffix: s.suffix,
      secondaryPrefix: p.prefix,
    };
  }
  return {
    principalSuffix: p.suffix,
    secondaryPrefix: s.prefix,
  };
}

// ─── MODULE 07: HYPERCONJUGATION & STABILITY ──────────────────────────────────────────────

export function countAlphaHydrogensAlkeneOrCation(
  attachedMethyls: number,
  attachedCH2Groups: number,
  attachedCHGroups: number
): {
  alphaHCount: number;
  noBondCanonicalForms: number;
} {
  const alphaHCount = 3 * attachedMethyls + 2 * attachedCH2Groups + attachedCHGroups;
  return {
    alphaHCount,
    noBondCanonicalForms: alphaHCount,
  };
}

// ─── MODULE 10: CHROMATOGRAPHY Rf ──────────────────────────────────────────────────────────

export function computeRetentionFactorRf(
  distanceSolute_cm: number,
  distanceSolventFront_cm: number
): {
  rf: number;
  adsorptionStrengthNote: string;
} {
  if (distanceSolventFront_cm <= 0 || distanceSolute_cm < 0) {
    throw new Error('Distances must satisfy d_solute >= 0 and d_solvent > 0');
  }
  if (distanceSolute_cm > distanceSolventFront_cm) {
    throw new Error('Solute distance cannot exceed solvent front distance');
  }
  const rf = distanceSolute_cm / distanceSolventFront_cm;
  const adsorptionStrengthNote =
    rf < 0.3
      ? 'Low Rf: strong adsorption on polar silica gel (higher solute polarity)'
      : rf > 0.7
      ? 'High Rf: weak adsorption / travels readily with non-polar mobile phase'
      : 'Moderate Rf: balanced partition/adsorption affinity';
  return { rf: normZero(rf), adsorptionStrengthNote };
}

// ─── MODULE 12: QUANTITATIVE ELEMENTAL ANALYSIS (LIEBIG, DUMAS, KJELDAHL, CARIUS) ──────────

export function computeLiebigCHPercent(params: {
  sampleMass_g: number;
  co2Mass_g: number;
  h2oMass_g: number;
}): {
  pctC: number;
  pctH: number;
} {
  const { sampleMass_g, co2Mass_g, h2oMass_g } = params;
  if (sampleMass_g <= 0 || co2Mass_g < 0 || h2oMass_g < 0) {
    throw new Error('Sample mass > 0 and product masses >= 0 required');
  }
  // %C = (12/44) * (m_CO2 / m_sample) * 100
  // %H = (2/18) * (m_H2O / m_sample) * 100
  const pctC = (12 / 44) * (co2Mass_g / sampleMass_g) * 100;
  const pctH = (2 / 18) * (h2oMass_g / sampleMass_g) * 100;
  return { pctC: normZero(pctC), pctH: normZero(pctH) };
}

export function computeDumasNitrogenPercent(params: {
  sampleMass_g: number;
  collectedVolume_mL: number;
  totalPressure_mmHg: number;
  aqueousTension_mmHg: number;
  temp_K: number;
}): {
  dryNitrogenPressure_mmHg: number;
  stpVolume_mL: number;
  pctN: number;
} {
  const {
    sampleMass_g,
    collectedVolume_mL,
    totalPressure_mmHg,
    aqueousTension_mmHg,
    temp_K,
  } = params;
  if (sampleMass_g <= 0 || collectedVolume_mL <= 0 || temp_K <= 0) {
    throw new Error('Mass, volume, and temperature must be positive');
  }
  const dryNitrogenPressure_mmHg = totalPressure_mmHg - aqueousTension_mmHg;
  if (dryNitrogenPressure_mmHg <= 0) {
    throw new Error('Dry N2 pressure must be positive (P_total > aqueous tension)');
  }
  // STP textbook standard (760 mmHg, 273 K): 22400 mL N2 = 28 g N
  const stpVolume_mL =
    (dryNitrogenPressure_mmHg * collectedVolume_mL * 273) / (760 * temp_K);
  const pctN = ((28 * stpVolume_mL) / (22400 * sampleMass_g)) * 100;
  return { dryNitrogenPressure_mmHg, stpVolume_mL, pctN };
}

export function computeKjeldahlNitrogenPercent(params: {
  sampleMass_g: number;
  acidMolarity_M: number;
  acidVolumeConsumed_mL: number;
  acidBasicity?: number; // 1 for HCl, 2 for H2SO4
}): {
  millimolesNH3: number;
  pctN: number;
} {
  const {
    sampleMass_g,
    acidMolarity_M,
    acidVolumeConsumed_mL,
    acidBasicity = 2, // standard H2SO4 default
  } = params;
  if (sampleMass_g <= 0 || acidMolarity_M < 0 || acidVolumeConsumed_mL < 0 || acidBasicity <= 0) {
    throw new Error('Invalid Kjeldahl parameters');
  }
  // Normality N = M * basicity -> %N = (1.4 * N * V_mL) / m_sample
  const normality = acidMolarity_M * acidBasicity;
  const millimolesNH3 = normality * acidVolumeConsumed_mL;
  const pctN = (1.4 * normality * acidVolumeConsumed_mL) / sampleMass_g;
  return { millimolesNH3, pctN };
}

export function computeCariusHalogenPercent(params: {
  sampleMass_g: number;
  agXMass_g: number;
  halogen: 'Cl' | 'Br' | 'I';
}): {
  pctHalogen: number;
} {
  const { sampleMass_g, agXMass_g, halogen } = params;
  if (sampleMass_g <= 0 || agXMass_g < 0) throw new Error('Invalid Carius masses');
  const mX =
    halogen === 'Cl' ? ORG_ATOMIC_MASSES.Cl_INT : halogen === 'Br' ? ORG_ATOMIC_MASSES.Br_INT : ORG_ATOMIC_MASSES.I_INT;
  const mAgX = ORG_ATOMIC_MASSES.Ag_INT + mX;
  const pctHalogen = (mX / mAgX) * (agXMass_g / sampleMass_g) * 100;
  return { pctHalogen: normZero(pctHalogen) };
}

export function computeCariusSulfurPercent(params: {
  sampleMass_g: number;
  baSO4Mass_g: number;
}): {
  pctSulfur: number;
} {
  const { sampleMass_g, baSO4Mass_g } = params;
  if (sampleMass_g <= 0 || baSO4Mass_g < 0) throw new Error('Invalid Carius sulfur masses');
  // Molar mass BaSO4 = 137 + 32 + 64 = 233 g/mol
  const pctSulfur = (32 / 233) * (baSO4Mass_g / sampleMass_g) * 100;
  return { pctSulfur: normZero(pctSulfur) };
}

export function computeEmpiricalFormulaFromPercents(params: {
  pctC: number;
  pctH: number;
  pctN?: number;
  pctO?: number;
  molecularMass_g_mol?: number;
}): {
  pctO_used: number;
  empiricalRatio: { C: number; H: number; N: number; O: number };
  empiricalFormulaString: string;
  empiricalMass: number;
  multiplierN: number | null;
  molecularFormulaString: string | null;
} {
  const { pctC, pctH, pctN = 0, pctO, molecularMass_g_mol } = params;
  const inferredO = Math.max(0, 100 - (pctC + pctH + pctN));
  const pctO_used = pctO !== undefined ? pctO : inferredO;

  const moles = [
    pctC / 12,
    pctH / 1,
    pctN / 14,
    pctO_used / 16,
  ];
  const nonZero = moles.filter((m) => m > 1e-4);
  if (nonZero.length === 0) throw new Error('At least one non-zero element percentage required');
  const minMol = Math.min(...nonZero);

  const rawRatios = moles.map((m) => (m > 1e-4 ? m / minMol : 0));
  // Scale by smallest multiplier 1..4 so all non-zero entries sit close to integers
  let bestScale = 1;
  for (const k of [1, 2, 3, 4]) {
    if (rawRatios.every((r) => r === 0 || Math.abs(r * k - Math.round(r * k)) < 0.12)) {
      bestScale = k;
      break;
    }
  }
  const intC = Math.round(rawRatios[0] * bestScale);
  const intH = Math.round(rawRatios[1] * bestScale);
  const intN = Math.round(rawRatios[2] * bestScale);
  const intO = Math.round(rawRatios[3] * bestScale);

  const fmt = (sym: string, n: number) => (n === 0 ? '' : n === 1 ? sym : `${sym}${n}`);
  const empiricalFormulaString =
    fmt('C', intC) + fmt('H', intH) + fmt('N', intN) + fmt('O', intO);
  const empiricalMass = intC * 12 + intH * 1 + intN * 14 + intO * 16;

  let multiplierN: number | null = null;
  let molecularFormulaString: string | null = null;
  if (molecularMass_g_mol && molecularMass_g_mol > 0 && empiricalMass > 0) {
    multiplierN = Math.max(1, Math.round(molecularMass_g_mol / empiricalMass));
    molecularFormulaString =
      fmt('C', intC * multiplierN) +
      fmt('H', intH * multiplierN) +
      fmt('N', intN * multiplierN) +
      fmt('O', intO * multiplierN);
  }

  return {
    pctO_used,
    empiricalRatio: { C: intC, H: intH, N: intN, O: intO },
    empiricalFormulaString,
    empiricalMass,
    multiplierN,
    molecularFormulaString,
  };
}
