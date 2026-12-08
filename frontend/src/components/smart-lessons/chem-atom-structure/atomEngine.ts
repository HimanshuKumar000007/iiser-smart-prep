import {
  AVOGADRO_CONSTANT,
  ELEMENTS_DATA,
  computeIsotopeWeightedMass,
} from '../chem-basic-concepts/chemEngine';

export { ELEMENTS_DATA, computeIsotopeWeightedMass };

// ── Exact SI & Verified Experimental / Classroom Constants ───────────────────
export const ATOM_CONSTANTS = {
  c: 299792458, // exact SI m/s
  h: 6.62607015e-34, // exact SI J*s
  hbar: 6.62607015e-34 / (2 * Math.PI), // J*s
  e: 1.602176634e-19, // exact SI C
  NA: AVOGADRO_CONSTANT, // exact SI 6.02214076e23 mol^-1
  m_e: 9.1093837015e-31, // kg
  m_p: 1.67262192369e-27, // kg
  m_n: 1.67492749804e-27, // kg
  e_over_m_e: 1.75882001076e11, // C/kg
  a0_m: 5.29177210903e-11, // m
  a0_angstrom_classroom: 0.5292, // Å (classroom rounded)
  R_inf: 1.097373156816e7, // m^-1
  R_H_exact: 1.09677583e7, // m^-1
  R_H_classroom: 1.097e7, // m^-1
  BOHR_E1_CLASSROOM_EV: 13.6, // eV
  BOHR_E1_CLASSROOM_J: 2.18e-18, // J
  HC_EV_NM: (6.62607015e-34 * 299792458) / 1.602176634e-19 * 1e9, // ~1239.84198 eV*nm
  COULOMB_KE_MEV_FM: 1.4399645, // e^2/(4*pi*eps0) in MeV*fm
  k_B: 1.380649e-23, // exact SI J/K (Boltzmann constant)
  wien_b: 2.897771955e-3, // m*K (Wien displacement constant ≈ 2.898e-3)
  eps0: 8.8541878128e-12, // F/m
  k_coulomb: 8.9875517923e9, // N*m^2/C^2 (1/(4*pi*eps0))
} as const;

export interface AtomElementEntry {
  z: number;
  symbol: string;
  name: string;
  massNumberTypical: number;
  standardConfig: string;
  nobleGasShorthand: string;
  category: string;
  exceptionNote?: string;
}

// Validated dataset for Z = 1 to 36 (complete period 1..4 + common Rutherford targets above 36 handled cleanly)
export const ATOMIC_ELEMENTS_1_TO_36: AtomElementEntry[] = [
  { z: 1, symbol: 'H', name: 'Hydrogen', massNumberTypical: 1, standardConfig: '1s¹', nobleGasShorthand: '1s¹', category: 's-block' },
  { z: 2, symbol: 'He', name: 'Helium', massNumberTypical: 4, standardConfig: '1s²', nobleGasShorthand: '1s²', category: 'Noble gas' },
  { z: 3, symbol: 'Li', name: 'Lithium', massNumberTypical: 7, standardConfig: '1s² 2s¹', nobleGasShorthand: '[He] 2s¹', category: 's-block' },
  { z: 4, symbol: 'Be', name: 'Beryllium', massNumberTypical: 9, standardConfig: '1s² 2s²', nobleGasShorthand: '[He] 2s²', category: 's-block' },
  { z: 5, symbol: 'B', name: 'Boron', massNumberTypical: 11, standardConfig: '1s² 2s² 2p¹', nobleGasShorthand: '[He] 2s² 2p¹', category: 'p-block' },
  { z: 6, symbol: 'C', name: 'Carbon', massNumberTypical: 12, standardConfig: '1s² 2s² 2p²', nobleGasShorthand: '[He] 2s² 2p²', category: 'p-block' },
  { z: 7, symbol: 'N', name: 'Nitrogen', massNumberTypical: 14, standardConfig: '1s² 2s² 2p³', nobleGasShorthand: '[He] 2s² 2p³', category: 'p-block' },
  { z: 8, symbol: 'O', name: 'Oxygen', massNumberTypical: 16, standardConfig: '1s² 2s² 2p⁴', nobleGasShorthand: '[He] 2s² 2p⁴', category: 'p-block' },
  { z: 9, symbol: 'F', name: 'Fluorine', massNumberTypical: 19, standardConfig: '1s² 2s² 2p⁵', nobleGasShorthand: '[He] 2s² 2p⁵', category: 'p-block' },
  { z: 10, symbol: 'Ne', name: 'Neon', massNumberTypical: 20, standardConfig: '1s² 2s² 2p⁶', nobleGasShorthand: '[He] 2s² 2p⁶', category: 'Noble gas' },
  { z: 11, symbol: 'Na', name: 'Sodium', massNumberTypical: 23, standardConfig: '1s² 2s² 2p⁶ 3s¹', nobleGasShorthand: '[Ne] 3s¹', category: 's-block' },
  { z: 12, symbol: 'Mg', name: 'Magnesium', massNumberTypical: 24, standardConfig: '1s² 2s² 2p⁶ 3s²', nobleGasShorthand: '[Ne] 3s²', category: 's-block' },
  { z: 13, symbol: 'Al', name: 'Aluminium', massNumberTypical: 27, standardConfig: '1s² 2s² 2p⁶ 3s² 3p¹', nobleGasShorthand: '[Ne] 3s² 3p¹', category: 'p-block' },
  { z: 14, symbol: 'Si', name: 'Silicon', massNumberTypical: 28, standardConfig: '1s² 2s² 2p⁶ 3s² 3p²', nobleGasShorthand: '[Ne] 3s² 3p²', category: 'p-block' },
  { z: 15, symbol: 'P', name: 'Phosphorus', massNumberTypical: 31, standardConfig: '1s² 2s² 2p⁶ 3s² 3p³', nobleGasShorthand: '[Ne] 3s² 3p³', category: 'p-block' },
  { z: 16, symbol: 'S', name: 'Sulfur', massNumberTypical: 32, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁴', nobleGasShorthand: '[Ne] 3s² 3p⁴', category: 'p-block' },
  { z: 17, symbol: 'Cl', name: 'Chlorine', massNumberTypical: 35, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁵', nobleGasShorthand: '[Ne] 3s² 3p⁵', category: 'p-block' },
  { z: 18, symbol: 'Ar', name: 'Argon', massNumberTypical: 40, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶', nobleGasShorthand: '[Ne] 3s² 3p⁶', category: 'Noble gas' },
  { z: 19, symbol: 'K', name: 'Potassium', massNumberTypical: 39, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹', nobleGasShorthand: '[Ar] 4s¹', category: 's-block' },
  { z: 20, symbol: 'Ca', name: 'Calcium', massNumberTypical: 40, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 4s²', nobleGasShorthand: '[Ar] 4s²', category: 's-block' },
  { z: 21, symbol: 'Sc', name: 'Scandium', massNumberTypical: 45, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹ 4s²', nobleGasShorthand: '[Ar] 3d¹ 4s²', category: 'd-block' },
  { z: 22, symbol: 'Ti', name: 'Titanium', massNumberTypical: 48, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d² 4s²', nobleGasShorthand: '[Ar] 3d² 4s²', category: 'd-block' },
  { z: 23, symbol: 'V', name: 'Vanadium', massNumberTypical: 51, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d³ 4s²', nobleGasShorthand: '[Ar] 3d³ 4s²', category: 'd-block' },
  { z: 24, symbol: 'Cr', name: 'Chromium', massNumberTypical: 52, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹', nobleGasShorthand: '[Ar] 3d⁵ 4s¹', category: 'd-block', exceptionNote: 'Observed [Ar] 3d⁵ 4s¹ instead of naive 3d⁴ 4s² due to exchange stability, lower electron pairing repulsion, and near-degeneracy of 3d and 4s.' },
  { z: 25, symbol: 'Mn', name: 'Manganese', massNumberTypical: 55, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s²', nobleGasShorthand: '[Ar] 3d⁵ 4s²', category: 'd-block' },
  { z: 26, symbol: 'Fe', name: 'Iron', massNumberTypical: 56, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²', nobleGasShorthand: '[Ar] 3d⁶ 4s²', category: 'd-block' },
  { z: 27, symbol: 'Co', name: 'Cobalt', massNumberTypical: 59, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁷ 4s²', nobleGasShorthand: '[Ar] 3d⁷ 4s²', category: 'd-block' },
  { z: 28, symbol: 'Ni', name: 'Nickel', massNumberTypical: 59, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸ 4s²', nobleGasShorthand: '[Ar] 3d⁸ 4s²', category: 'd-block' },
  { z: 29, symbol: 'Cu', name: 'Copper', massNumberTypical: 63, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹', nobleGasShorthand: '[Ar] 3d¹⁰ 4s¹', category: 'd-block', exceptionNote: 'Observed [Ar] 3d¹⁰ 4s¹ instead of naive 3d⁹ 4s² due to filled-subshell exchange energy and compact 3d–4s energy balance.' },
  { z: 30, symbol: 'Zn', name: 'Zinc', massNumberTypical: 65, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s²', nobleGasShorthand: '[Ar] 3d¹⁰ 4s²', category: 'd-block' },
  { z: 31, symbol: 'Ga', name: 'Gallium', massNumberTypical: 70, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p¹', nobleGasShorthand: '[Ar] 3d¹⁰ 4s² 4p¹', category: 'p-block' },
  { z: 32, symbol: 'Ge', name: 'Germanium', massNumberTypical: 73, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p²', nobleGasShorthand: '[Ar] 3d¹⁰ 4s² 4p²', category: 'p-block' },
  { z: 33, symbol: 'As', name: 'Arsenic', massNumberTypical: 75, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p³', nobleGasShorthand: '[Ar] 3d¹⁰ 4s² 4p³', category: 'p-block' },
  { z: 34, symbol: 'Se', name: 'Selenium', massNumberTypical: 79, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁴', nobleGasShorthand: '[Ar] 3d¹⁰ 4s² 4p⁴', category: 'p-block' },
  { z: 35, symbol: 'Br', name: 'Bromine', massNumberTypical: 79, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁵', nobleGasShorthand: '[Ar] 3d¹⁰ 4s² 4p⁵', category: 'p-block' },
  { z: 36, symbol: 'Kr', name: 'Krypton', massNumberTypical: 84, standardConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶', nobleGasShorthand: '[Ar] 3d¹⁰ 4s² 4p⁶', category: 'Noble gas' },
];

export function formatSci(val: number, sigFigs = 4): string {
  if (!Number.isFinite(val)) return '—';
  if (val === 0) return '0';
  const abs = Math.abs(val);
  if (abs >= 0.001 && abs < 1e5) return Number(val.toPrecision(sigFigs)).toString();
  const exp = val.toExponential(sigFigs - 1);
  const [mant, p] = exp.split('e');
  const cleanP = p.replace(/^\+/, '');
  return `${mant} × 10^${cleanP}`;
}

// ── 1. Atomic Composition & Nuclides ───────────────────────────────────────
export interface AtomCompositionResult {
  valid: boolean;
  error?: string;
  protons: number;
  neutrons: number;
  electrons: number;
  atomicNumber: number;
  massNumber: number;
  charge: number;
  symbol: string;
  name: string;
  nuclideText: string;
}

export function computeAtomComposition(params: {
  atomicNumber: number;
  massNumber: number;
  charge?: number;
}): AtomCompositionResult {
  const { atomicNumber: Z, massNumber: A, charge = 0 } = params;
  if (!Number.isInteger(Z) || Z < 1 || Z > 118) {
    return {
      valid: false,
      error: 'Atomic number Z must be an integer between 1 and 118.',
      protons: 0,
      neutrons: 0,
      electrons: 0,
      atomicNumber: Z,
      massNumber: A,
      charge,
      symbol: '?',
      name: 'Invalid',
      nuclideText: 'Invalid',
    };
  }
  if (!Number.isInteger(A) || A < Z) {
    return {
      valid: false,
      error: 'Mass number A must be an integer ≥ Z (nonnegative neutron count).',
      protons: Z,
      neutrons: 0,
      electrons: 0,
      atomicNumber: Z,
      massNumber: A,
      charge,
      symbol: '?',
      name: 'Invalid',
      nuclideText: 'Invalid',
    };
  }
  if (!Number.isInteger(charge)) {
    return {
      valid: false,
      error: 'Ionic charge number must be an integer.',
      protons: Z,
      neutrons: A - Z,
      electrons: 0,
      atomicNumber: Z,
      massNumber: A,
      charge,
      symbol: '?',
      name: 'Invalid',
      nuclideText: 'Invalid',
    };
  }
  const electrons = Z - charge;
  if (electrons < 0) {
    return {
      valid: false,
      error: `Charge +${charge} removes more electrons than atomic number Z=${Z}.`,
      protons: Z,
      neutrons: A - Z,
      electrons,
      atomicNumber: Z,
      massNumber: A,
      charge,
      symbol: '?',
      name: 'Invalid',
      nuclideText: 'Invalid',
    };
  }
  const match = ATOMIC_ELEMENTS_1_TO_36.find((e) => e.z === Z);
  const symbol = match?.symbol ?? (Z === 47 ? 'Ag' : Z === 79 ? 'Au' : Z === 92 ? 'U' : `E${Z}`);
  const name = match?.name ?? (Z === 47 ? 'Silver' : Z === 79 ? 'Gold' : Z === 92 ? 'Uranium' : `Element ${Z}`);
  const chargeStr = charge === 0 ? '' : charge > 0 ? (charge === 1 ? '+' : `${charge}+`) : charge === -1 ? '−' : `${Math.abs(charge)}−`;

  return {
    valid: true,
    protons: Z,
    neutrons: A - Z,
    electrons,
    atomicNumber: Z,
    massNumber: A,
    charge,
    symbol,
    name,
    nuclideText: `${A}/${Z} ${symbol}${chargeStr}`,
  };
}

// ── 2. Cathode Ray & Rutherford Scattering ─────────────────────────────────
export function computeCathodeRayKinematics(params: {
  electricFieldVPerM: number; // signed E_y
  magneticFieldTesla: number; // signed B_z (into page +)
  electronSpeedFactor?: number; // multiplier on crossed-field nominal speed
}) {
  const { electricFieldVPerM: E, magneticFieldTesla: B } = params;
  // Crossed field balanced speed v_0 = |E/B| if |B| > 0
  const balancedSpeed = Math.abs(B) > 1e-9 ? Math.abs(E) / Math.abs(B) : 0;
  // Specific charge ratio e/m_e
  const eOverM = ATOM_CONSTANTS.e / ATOM_CONSTANTS.m_e;
  // Net vertical acceleration on electron (-e): a_y = (-e/m_e) * (E + v * B_eff) in simplified apparatus convention
  // Here E > 0 downward gives upward force on negative electron (+y), and +B_z bends downward (-y) for +v_x
  const v = params.electronSpeedFactor ? Math.max(1e5, params.electronSpeedFactor * 1e7) : 1.5e7;
  const fElec = -ATOM_CONSTANTS.e * E;
  const fMag = ATOM_CONSTANTS.e * v * B; // right-hand rule for negative electron moving +x in +z B gives +y/opposite to +E
  const netForceY = fElec + fMag;
  const accelY = netForceY / ATOM_CONSTANTS.m_e;
  return {
    eOverM,
    balancedSpeed,
    speed: v,
    fElec,
    fMag,
    netForceY,
    accelY,
  };
}

export function computeRutherfordScattering(params: {
  targetZ: number;
  alphaEnergyMeV: number;
  impactParamFm: number;
}) {
  const { targetZ, alphaEnergyMeV, impactParamFm } = params;
  if (targetZ < 1 || alphaEnergyMeV <= 0 || impactParamFm < 0) {
    return {
      valid: false,
      error: 'Nuclear charge Z ≥ 1, kinetic energy K > 0 MeV, and impact parameter b ≥ 0 fm are required.',
      rMinHeadOnFm: 0,
      thetaDeg: 0,
      rClosestFm: 0,
      relativeDifferentialCrossSection: 0,
    };
  }
  const factor = 2 * targetZ * ATOM_CONSTANTS.COULOMB_KE_MEV_FM; // 2 Z e^2 / (4*pi*eps0) in MeV*fm
  const rMinHeadOnFm = factor / alphaEnergyMeV;
  let thetaDeg = 180;
  if (impactParamFm > 1e-6) {
    const tanHalf = rMinHeadOnFm / (2 * impactParamFm);
    thetaDeg = (2 * Math.atan(tanHalf) * 180) / Math.PI;
  }
  const halfRad = (thetaDeg * Math.PI) / 360;
  const sinHalf = Math.max(1e-6, Math.sin(halfRad));
  const rClosestFm = (rMinHeadOnFm / 2) * (1 + 1 / sinHalf);
  const relativeDifferentialCrossSection = 1 / Math.pow(sinHalf, 4);

  return {
    valid: true,
    rMinHeadOnFm,
    thetaDeg,
    rClosestFm,
    relativeDifferentialCrossSection,
  };
}

// ── 3. Electromagnetic Radiation & Photons ─────────────────────────────────
export type SpectralRegion =
  | 'Gamma Rays'
  | 'X-rays'
  | 'Ultraviolet (UV)'
  | 'Visible Light'
  | 'Infrared (IR)'
  | 'Microwaves'
  | 'Radio Waves';

export function classifySpectralRegion(wavelengthNm: number): SpectralRegion {
  if (wavelengthNm < 0.01) return 'Gamma Rays';
  if (wavelengthNm < 10) return 'X-rays';
  if (wavelengthNm < 380) return 'Ultraviolet (UV)';
  if (wavelengthNm <= 750) return 'Visible Light';
  if (wavelengthNm <= 1e6) return 'Infrared (IR)';
  if (wavelengthNm <= 1e9) return 'Microwaves';
  return 'Radio Waves';
}

/** Returns approximate sRGB colour ONLY inside 380–750 nm; UV/IR return null with explicit label. */
export function visibleWavelengthToColor(wavelengthNm: number): { hex: string | null; label: string } {
  if (wavelengthNm < 380) return { hex: null, label: 'Invisible (Ultraviolet / Higher)' };
  if (wavelengthNm > 750) return { hex: null, label: 'Invisible (Infrared / Longer)' };
  let r = 0;
  let g = 0;
  let b = 0;
  let band = 'Visible';
  if (wavelengthNm < 440) {
    r = -(wavelengthNm - 440) / (440 - 380);
    g = 0;
    b = 1;
    band = 'Violet';
  } else if (wavelengthNm < 490) {
    r = 0;
    g = (wavelengthNm - 440) / (490 - 440);
    b = 1;
    band = wavelengthNm < 460 ? 'Indigo/Blue' : 'Blue–Cyan';
  } else if (wavelengthNm < 510) {
    r = 0;
    g = 1;
    b = -(wavelengthNm - 510) / (510 - 490);
    band = 'Cyan–Green';
  } else if (wavelengthNm < 580) {
    r = (wavelengthNm - 510) / (580 - 510);
    g = 1;
    b = 0;
    band = wavelengthNm < 560 ? 'Green' : 'Yellow–Green';
  } else if (wavelengthNm < 645) {
    r = 1;
    g = -(wavelengthNm - 645) / (645 - 580);
    b = 0;
    band = wavelengthNm < 610 ? 'Yellow–Orange' : 'Orange–Red';
  } else {
    r = 1;
    g = 0;
    b = 0;
    band = 'Red';
  }
  const factor = wavelengthNm < 420 ? 0.4 + 0.6 * ((wavelengthNm - 380) / 40) : wavelengthNm > 700 ? 0.35 + 0.65 * ((750 - wavelengthNm) / 50) : 1;
  const toHex = (c: number) =>
    Math.max(0, Math.min(255, Math.round(255 * Math.pow(c * factor, 0.85))))
      .toString(16)
      .padStart(2, '0');
  return { hex: `#${toHex(r)}${toHex(g)}${toHex(b)}`, label: `Visible (${band})` };
}

export function computeEMWaveFromWavelength(wavelengthMeters: number) {
  if (!Number.isFinite(wavelengthMeters) || wavelengthMeters <= 0) {
    return { valid: false as const, error: 'Wavelength must be strictly positive.' };
  }
  const nu = ATOM_CONSTANTS.c / wavelengthMeters;
  const period = 1 / nu;
  const waveNumPerM = 1 / wavelengthMeters;
  const waveNumPerCm = waveNumPerM / 100;
  const wavelengthNm = wavelengthMeters * 1e9;
  const region = classifySpectralRegion(wavelengthNm);
  const vis = visibleWavelengthToColor(wavelengthNm);
  const photonJ = ATOM_CONSTANTS.h * nu;
  const photonEv = photonJ / ATOM_CONSTANTS.e;
  const molarKJ = (photonJ * ATOM_CONSTANTS.NA) / 1000;

  return {
    valid: true as const,
    wavelengthM: wavelengthMeters,
    wavelengthNm,
    frequencyHz: nu,
    periodS: period,
    waveNumberPerM: waveNumPerM,
    waveNumberPerCm: waveNumPerCm,
    region,
    visibleColor: vis,
    photonEnergyJ: photonJ,
    photonEnergyEv: photonEv,
    molarEnergyKJPerMol: molarKJ,
  };
}

export function computeEMWaveFromFrequency(frequencyHz: number) {
  if (!Number.isFinite(frequencyHz) || frequencyHz <= 0) {
    return { valid: false as const, error: 'Frequency must be strictly positive.' };
  }
  return computeEMWaveFromWavelength(ATOM_CONSTANTS.c / frequencyHz);
}

// ── 4. Photoelectric Effect ────────────────────────────────────────────────
export function computePhotoelectricEffect(params: {
  photonEnergyEv?: number;
  wavelengthNm?: number;
  workFunctionEv: number;
}) {
  const { workFunctionEv } = params;
  if (!Number.isFinite(workFunctionEv) || workFunctionEv <= 0) {
    return { valid: false as const, error: 'Work function φ must be strictly positive (> 0 eV).' };
  }
  let photonEv = params.photonEnergyEv;
  if (photonEv === undefined && params.wavelengthNm !== undefined) {
    if (!Number.isFinite(params.wavelengthNm) || params.wavelengthNm <= 0) {
      return { valid: false as const, error: 'Incident wavelength must be > 0 nm.' };
    }
    photonEv = ATOM_CONSTANTS.HC_EV_NM / params.wavelengthNm;
  }
  if (photonEv === undefined || !Number.isFinite(photonEv) || photonEv <= 0) {
    return { valid: false as const, error: 'Incident photon energy must be positive.' };
  }

  const thresholdFreqHz = (workFunctionEv * ATOM_CONSTANTS.e) / ATOM_CONSTANTS.h;
  const thresholdWavelengthNm = ATOM_CONSTANTS.HC_EV_NM / workFunctionEv;
  const incidentFreqHz = (photonEv * ATOM_CONSTANTS.e) / ATOM_CONSTANTS.h;
  const incidentWavelengthNm = ATOM_CONSTANTS.HC_EV_NM / photonEv;

  const emitted = photonEv >= workFunctionEv - 1e-12;
  const kMaxEv = emitted ? Math.max(0, photonEv - workFunctionEv) : 0;
  const stoppingPotentialV = emitted ? kMaxEv : null;

  return {
    valid: true as const,
    photonEnergyEv: photonEv,
    workFunctionEv,
    incidentFreqHz,
    incidentWavelengthNm,
    thresholdFreqHz,
    thresholdWavelengthNm,
    emitted,
    kMaxEv,
    stoppingPotentialV,
  };
}

// ── 5. Bohr Model & Hydrogenic Spectral Series ─────────────────────────────
export function computeBohrOrbitState(params: { Z: number; n: number }) {
  const { Z, n } = params;
  if (!Number.isInteger(Z) || Z < 1) {
    return { valid: false as const, error: 'Nuclear charge Z must be an integer ≥ 1.' };
  }
  if (!Number.isInteger(n) || n < 1) {
    return { valid: false as const, error: 'Principal quantum number n must be an integer ≥ 1.' };
  }
  // Explicitly clarify one-electron hydrogen-like scope (does not validate multielectron neutral atoms > 1 electron)
  const radiusAngstrom = (ATOM_CONSTANTS.a0_angstrom_classroom * n * n) / Z;
  const radiusM = radiusAngstrom * 1e-10;
  const velocityMPerS = (2.18769e6 * Z) / n;
  const angularMomentumJs = n * ATOM_CONSTANTS.hbar;
  const totalEnergyEv = (-ATOM_CONSTANTS.BOHR_E1_CLASSROOM_EV * (Z * Z)) / (n * n);
  const kineticEnergyEv = -totalEnergyEv;
  const potentialEnergyEv = 2 * totalEnergyEv;
  const ionizationEnergyEv = -totalEnergyEv;

  return {
    valid: true as const,
    Z,
    n,
    radiusAngstrom,
    radiusM,
    velocityMPerS,
    relativisticBeta: velocityMPerS / ATOM_CONSTANTS.c,
    angularMomentumJs,
    totalEnergyEv,
    kineticEnergyEv,
    potentialEnergyEv,
    ionizationEnergyEv,
    speciesLabel: Z === 1 ? 'H' : Z === 2 ? 'He⁺' : Z === 3 ? 'Li²⁺' : Z === 4 ? 'Be³⁺' : `Ion (Z=${Z}, 1e⁻)`,
  };
}

export function classifyHydrogenSeries(lowerN: number): { name: string; region: string } {
  if (lowerN === 1) return { name: 'Lyman', region: 'Ultraviolet' };
  if (lowerN === 2) return { name: 'Balmer', region: 'Visible / Near-UV' };
  if (lowerN === 3) return { name: 'Paschen', region: 'Infrared' };
  if (lowerN === 4) return { name: 'Brackett', region: 'Infrared' };
  if (lowerN === 5) return { name: 'Pfund', region: 'Infrared' };
  if (lowerN === 6) return { name: 'Humphreys', region: 'Far Infrared' };
  return { name: `n_low=${lowerN} Series`, region: 'Infrared' };
}

export function computeHydrogenicTransition(params: {
  Z: number;
  ni: number;
  nf: number;
  isSeriesLimit?: boolean;
}) {
  const { Z, ni, nf, isSeriesLimit = false } = params;
  if (!Number.isInteger(Z) || Z < 1 || !Number.isInteger(nf) || nf < 1) {
    return { valid: false as const, error: 'Z and lower/final level must be integers ≥ 1.' };
  }
  if (!isSeriesLimit && (!Number.isInteger(ni) || ni < 1)) {
    return { valid: false as const, error: 'Initial level must be an integer ≥ 1.' };
  }
  if (!isSeriesLimit && ni === nf) {
    return {
      valid: false as const,
      zeroTransition: true,
      error: 'No radiative transition occurs when n_initial equals n_final (ΔE = 0, infinite wavelength not emitted).',
    };
  }

  const eUpper = isSeriesLimit ? 0 : (-ATOM_CONSTANTS.BOHR_E1_CLASSROOM_EV * Z * Z) / (ni * ni);
  const eLower = (-ATOM_CONSTANTS.BOHR_E1_CLASSROOM_EV * Z * Z) / (nf * nf);
  const signedDeltaE = isSeriesLimit ? eUpper - eLower : eLower - eUpper; // Wait: standard atom change ΔE = E_f - E_i
  // Using E_i and E_f carefully:
  const ei = isSeriesLimit ? 0 : (-ATOM_CONSTANTS.BOHR_E1_CLASSROOM_EV * Z * Z) / (ni * ni);
  const ef = (-ATOM_CONSTANTS.BOHR_E1_CLASSROOM_EV * Z * Z) / (nf * nf);
  const deltaEAtom = ef - ei; // negative for emission (ni > nf), positive for absorption (nf > ni)
  const photonEv = Math.abs(deltaEAtom);
  const direction: 'emission' | 'absorption' | 'series_limit' = isSeriesLimit
    ? 'series_limit'
    : ni > nf
    ? 'emission'
    : 'absorption';

  // Use consistent Rydberg constant 1.097e7 m^-1 so series limit 1/lambda = R*Z^2*(1/nf^2 - 1/ni^2) matches Section 28 tolerances
  const nLow = isSeriesLimit ? nf : Math.min(ni, nf);
  const nHighInvSq = isSeriesLimit ? 0 : 1 / (Math.max(ni, nf) ** 2);
  const waveNumberPerM = ATOM_CONSTANTS.R_H_classroom * Z * Z * (1 / (nLow * nLow) - nHighInvSq);
  const wavelengthM = 1 / waveNumberPerM;
  const wavelengthNm = wavelengthM * 1e9;
  const frequencyHz = ATOM_CONSTANTS.c / wavelengthM;
  const series = classifyHydrogenSeries(nLow);
  const vis = visibleWavelengthToColor(wavelengthNm);

  return {
    valid: true as const,
    direction,
    eiEv: ei,
    efEv: ef,
    deltaEAtomEv: deltaEAtom,
    photonEnergyEv: photonEv,
    wavelengthNm,
    wavelengthM,
    frequencyHz,
    waveNumberPerM,
    waveNumberPerCm: waveNumberPerM / 100,
    series,
    visibleColor: vis,
    _unusedSigned: signedDeltaE,
  };
}

export function countPossibleDownwardPairs(nMax: number): { valid: boolean; count: number; error?: string } {
  if (!Number.isInteger(nMax) || nMax < 1) {
    return { valid: false, count: 0, error: 'Highest occupied level n must be an integer ≥ 1.' };
  }
  return { valid: true, count: (nMax * (nMax - 1)) / 2 };
}

// ── 6. Matter Waves & Uncertainty Principle ────────────────────────────────
export function computeDeBroglie(params: {
  massKg: number;
  speedMPerS?: number;
  kineticEnergyJ?: number;
  chargeCoulombs?: number;
  acceleratingVoltageV?: number;
}) {
  const { massKg } = params;
  if (!Number.isFinite(massKg) || massKg <= 0) {
    return { valid: false as const, error: 'Particle mass must be strictly positive.' };
  }
  let v = 0;
  let kJ = 0;
  if (params.acceleratingVoltageV !== undefined) {
    const q = Math.abs(params.chargeCoulombs ?? ATOM_CONSTANTS.e);
    if (!Number.isFinite(params.acceleratingVoltageV) || params.acceleratingVoltageV <= 0 || q <= 0) {
      return { valid: false as const, error: 'Accelerating voltage V and charge magnitude must be > 0.' };
    }
    kJ = q * params.acceleratingVoltageV;
    v = Math.sqrt((2 * kJ) / massKg);
  } else if (params.kineticEnergyJ !== undefined) {
    if (!Number.isFinite(params.kineticEnergyJ) || params.kineticEnergyJ <= 0) {
      return { valid: false as const, error: 'Kinetic energy must be > 0.' };
    }
    kJ = params.kineticEnergyJ;
    v = Math.sqrt((2 * kJ) / massKg);
  } else if (params.speedMPerS !== undefined) {
    if (!Number.isFinite(params.speedMPerS) || params.speedMPerS <= 0) {
      return { valid: false as const, error: 'Particle speed must be > 0.' };
    }
    v = params.speedMPerS;
    kJ = 0.5 * massKg * v * v;
  } else {
    return { valid: false as const, error: 'Provide speed, kinetic energy, or accelerating voltage.' };
  }

  const beta = v / ATOM_CONSTANTS.c;
  const relativisticWarning =
    beta >= 0.1
      ? `Nonrelativistic warning: v/c = ${(beta * 100).toFixed(1)}% (relativistic corrections needed at high energies/voltages).`
      : undefined;
  const momentum = massKg * v;
  const wavelengthM = ATOM_CONSTANTS.h / momentum;
  const wavelengthAngstrom = wavelengthM * 1e10;

  return {
    valid: true as const,
    massKg,
    speedMPerS: v,
    kineticEnergyJ: kJ,
    momentumKgMPerS: momentum,
    wavelengthM,
    wavelengthAngstrom,
    beta,
    relativisticWarning,
  };
}

export function computeUncertaintyBound(params: { deltaXMeters: number; massKg?: number }) {
  const { deltaXMeters, massKg = ATOM_CONSTANTS.m_e } = params;
  if (!Number.isFinite(deltaXMeters) || deltaXMeters <= 0) {
    return { valid: false as const, error: 'Position uncertainty Δx must be strictly positive.' };
  }
  if (!Number.isFinite(massKg) || massKg <= 0) {
    return { valid: false as const, error: 'Mass must be strictly positive.' };
  }
  const minDeltaP = ATOM_CONSTANTS.hbar / (2 * deltaXMeters);
  const minDeltaV = minDeltaP / massKg;
  const minProduct = ATOM_CONSTANTS.hbar / 2;
  return {
    valid: true as const,
    deltaXMeters,
    minDeltaP,
    minDeltaV,
    minProduct,
    relativisticNote: minDeltaV >= 0.1 * ATOM_CONSTANTS.c ? 'Δv_min exceeds 0.1c; nonrelativistic velocity bound is approximate.' : undefined,
  };
}

// ── 7. Quantum Numbers & Nodes ─────────────────────────────────────────────
const SUBSHELL_LETTERS = ['s', 'p', 'd', 'f', 'g', 'h'] as const;
const SHELL_LETTERS = ['', 'K', 'L', 'M', 'N', 'O', 'P', 'Q'] as const;

export function validateQuantumNumbers(params: {
  n: number;
  l: number;
  ml: number;
  ms: number;
}) {
  const { n, l, ml, ms } = params;
  const reasons: string[] = [];
  if (!Number.isInteger(n) || n < 1) reasons.push('Principal quantum number n must be an integer ≥ 1 (n cannot be 0).');
  if (!Number.isInteger(l) || l < 0 || (Number.isInteger(n) && n >= 1 && l >= n)) {
    reasons.push(`Azimuthal quantum number l must satisfy 0 ≤ l ≤ n − 1 (a ${n}${SUBSHELL_LETTERS[l] ?? `l=${l}`} subshell does not exist).`);
  }
  if (!Number.isInteger(ml) || (Number.isInteger(l) && Math.abs(ml) > l)) {
    reasons.push(`Magnetic quantum number m_l must be an integer satisfying −l ≤ m_l ≤ +l.`);
  }
  if (Math.abs(ms - 0.5) > 1e-9 && Math.abs(ms + 0.5) > 1e-9) {
    reasons.push('Electron spin projection m_s must be +1/2 or −1/2 (0 is invalid for an electron).');
  }

  const valid = reasons.length === 0;
  const subshellLetter = SUBSHELL_LETTERS[l] ?? `l${l}`;
  const shellLetter = SHELL_LETTERS[n] ?? `Shell ${n}`;
  const orbitalsInSubshell = l >= 0 ? 2 * l + 1 : 0;
  const maxElectronsSubshell = 2 * orbitalsInSubshell;
  const orbitalsInShell = n >= 1 ? n * n : 0;
  const maxElectronsShell = 2 * orbitalsInShell;
  const angularMomentumHbar = l >= 0 ? Math.sqrt(l * (l + 1)) : 0;
  const radialNodes = valid ? n - l - 1 : 0;
  const angularNodes = valid ? l : 0;
  const totalNodes = valid ? n - 1 : 0;

  return {
    valid,
    reasons,
    shellLabel: shellLetter,
    subshellLabel: `${n}${subshellLetter}`,
    orbitalsInSubshell,
    maxElectronsSubshell,
    orbitalsInShell,
    maxElectronsShell,
    angularMomentumHbar,
    lzHbar: ml,
    radialNodes,
    angularNodes,
    totalNodes,
  };
}

// ── 8. Electronic Configurations & Orbital Boxes (Z = 1..36 + Ions) ────────
export interface SubshellOccupancy {
  label: string; // e.g. '1s', '3d'
  n: number;
  l: number;
  orbitals: number;
  electrons: number;
  boxes: { up: boolean; down: boolean }[];
}

const STANDARD_AUFBAU_SEQUENCE: { label: string; n: number; l: number; capacity: number }[] = [
  { label: '1s', n: 1, l: 0, capacity: 2 },
  { label: '2s', n: 2, l: 0, capacity: 2 },
  { label: '2p', n: 2, l: 1, capacity: 6 },
  { label: '3s', n: 3, l: 0, capacity: 2 },
  { label: '3p', n: 3, l: 1, capacity: 6 },
  { label: '4s', n: 4, l: 0, capacity: 2 },
  { label: '3d', n: 3, l: 2, capacity: 10 },
  { label: '4p', n: 4, l: 1, capacity: 6 },
];

const DISPLAY_SHELL_ORDER = ['1s', '2s', '2p', '3s', '3p', '3d', '4s', '4p'];

function buildHundBoxes(orbitals: number, electrons: number): { up: boolean; down: boolean }[] {
  const boxes = Array.from({ length: orbitals }, () => ({ up: false, down: false }));
  const e = Math.max(0, Math.min(2 * orbitals, electrons));
  for (let i = 0; i < Math.min(e, orbitals); i++) {
    boxes[i].up = true;
  }
  for (let i = 0; i < Math.max(0, e - orbitals); i++) {
    boxes[i].down = true;
  }
  return boxes;
}

function countsToSubshells(occMap: Record<string, number>): SubshellOccupancy[] {
  const metaMap = Object.fromEntries(STANDARD_AUFBAU_SEQUENCE.map((s) => [s.label, s]));
  return DISPLAY_SHELL_ORDER.filter((lbl) => (occMap[lbl] ?? 0) > 0).map((lbl) => {
    const meta = metaMap[lbl];
    const orbitals = 2 * meta.l + 1;
    const electrons = occMap[lbl];
    return {
      label: lbl,
      n: meta.n,
      l: meta.l,
      orbitals,
      electrons,
      boxes: buildHundBoxes(orbitals, electrons),
    };
  });
}

function formatConfigStrings(subshells: SubshellOccupancy[]) {
  const sup = (num: number) =>
    String(num)
      .split('')
      .map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
      .join('');
  const full = subshells.map((s) => `${s.label}${sup(s.electrons)}`).join(' ');
  const totalE = subshells.reduce((a, s) => a + s.electrons, 0);
  const byLbl = Object.fromEntries(subshells.map((s) => [s.label, s.electrons]));

  let prefix = '';
  let skipLabels: Set<string> = new Set();
  if (totalE > 18 && (byLbl['3p'] ?? 0) === 6 && (byLbl['1s'] ?? 0) === 2 && (byLbl['2s'] ?? 0) === 2 && (byLbl['2p'] ?? 0) === 6 && (byLbl['3s'] ?? 0) === 2) {
    prefix = '[Ar]';
    skipLabels = new Set(['1s', '2s', '2p', '3s', '3p']);
  } else if (totalE > 10 && (byLbl['2p'] ?? 0) === 6 && (byLbl['1s'] ?? 0) === 2 && (byLbl['2s'] ?? 0) === 2) {
    prefix = '[Ne]';
    skipLabels = new Set(['1s', '2s', '2p']);
  } else if (totalE > 2 && (byLbl['1s'] ?? 0) === 2) {
    prefix = '[He]';
    skipLabels = new Set(['1s']);
  }

  const tail = subshells
    .filter((s) => !skipLabels.has(s.label))
    .map((s) => `${s.label}${sup(s.electrons)}`)
    .join(' ');
  const shorthand = prefix ? (tail ? `${prefix} ${tail}` : prefix) : full;
  return { full, shorthand };
}

export function getElectronicConfiguration(params: { Z: number; charge?: number }) {
  const { Z, charge = 0 } = params;
  if (!Number.isInteger(Z) || Z < 1 || Z > 36) {
    return {
      valid: false as const,
      error: 'Validated element dataset supports Z = 1 (H) through Z = 36 (Kr).',
    };
  }
  const el = ATOMIC_ELEMENTS_1_TO_36[Z - 1];
  const targetElectrons = Z - charge;
  if (!Number.isInteger(charge) || targetElectrons < 0 || targetElectrons > 36) {
    return {
      valid: false as const,
      error: `Charge ${charge > 0 ? `+${charge}` : charge} gives ${targetElectrons} electrons, outside validated 0–36 range for period 1–4 configurations.`,
    };
  }

  // First build validated neutral ground-state map
  const occ: Record<string, number> = {};
  let rem = Z;
  for (const s of STANDARD_AUFBAU_SEQUENCE) {
    if (rem <= 0) break;
    const take = Math.min(rem, s.capacity);
    occ[s.label] = take;
    rem -= take;
  }
  // Known neutral ground-state exceptions: Cr (24) & Cu (29)
  if (Z === 24) {
    occ['3d'] = 5;
    occ['4s'] = 1;
  } else if (Z === 29) {
    occ['3d'] = 10;
    occ['4s'] = 1;
  }

  let ionizationNote: string | undefined;
  if (charge > 0) {
    // Remove electrons from highest principal n first (e.g., 4p -> 4s -> 3d -> 3p -> 3s -> 2p -> 2s -> 1s)
    const removalOrder = ['4p', '4s', '3d', '3p', '3s', '2p', '2s', '1s'];
    let toRemove = charge;
    const removed4sFirst = (occ['4s'] ?? 0) > 0 && (occ['3d'] ?? 0) > 0;
    for (const lbl of removalOrder) {
      if (toRemove <= 0) break;
      const have = occ[lbl] ?? 0;
      const take = Math.min(have, toRemove);
      occ[lbl] = have - take;
      toRemove -= take;
    }
    if (removed4sFirst) {
      ionizationNote = `In first-row transition metals (here Z=${Z} ${el.symbol}), 4s electrons are removed before 3d electrons during cation formation.`;
    }
  } else if (charge < 0) {
    // Add electrons following standard subshell availability up to targetElectrons
    let toAdd = -charge;
    for (const s of STANDARD_AUFBAU_SEQUENCE) {
      if (toAdd <= 0) break;
      const have = occ[s.label] ?? 0;
      const room = s.capacity - have;
      if (room > 0) {
        const add = Math.min(room, toAdd);
        occ[s.label] = have + add;
        toAdd -= add;
      }
    }
  }

  const subshells = countsToSubshells(occ);
  const { full, shorthand } = formatConfigStrings(subshells);
  let unpairedElectrons = 0;
  let pairedElectrons = 0;
  for (const s of subshells) {
    for (const box of s.boxes) {
      if (box.up && box.down) pairedElectrons += 2;
      else if (box.up || box.down) unpairedElectrons += 1;
    }
  }

  const shellDistribution = [1, 2, 3, 4].map((n) =>
    subshells.filter((s) => s.n === n).reduce((a, s) => a + s.electrons, 0)
  );

  return {
    valid: true as const,
    element: el,
    charge,
    electronCount: targetElectrons,
    subshells,
    fullConfig: full,
    shorthandConfig: shorthand,
    unpairedElectrons,
    pairedElectrons,
    magneticHint: unpairedElectrons > 0 ? `Paramagnetic (${unpairedElectrons} unpaired e⁻)` : 'Diamagnetic (all spins paired)',
    shellDistribution,
    exceptionNote: charge === 0 ? el.exceptionNote : undefined,
    ionizationNote,
  };
}

// ── 9. Millikan Oil-Drop, Blackbody Planck Curves, Bohr Period/Reduced Mass, Spin Moment & Aufbau ──
export function computeMillikanDropBalance(params: {
  dropletMassKg: number;
  chargeElectrons: number; // positive integer multiples of e (magnitude) or signed electrons attached
  electricFieldVPerM: number; // downward/magnitude opposing gravity on negatively charged droplet
}) {
  const { dropletMassKg, chargeElectrons, electricFieldVPerM } = params;
  const g = 9.80665;
  if (!Number.isFinite(dropletMassKg) || dropletMassKg <= 0 || !Number.isFinite(electricFieldVPerM) || electricFieldVPerM < 0) {
    return { valid: false as const, error: 'Droplet mass must be > 0 kg and electric field magnitude ≥ 0 V/m.' };
  }
  const qC = Math.abs(chargeElectrons) * ATOM_CONSTANTS.e;
  const fGravityN = dropletMassKg * g;
  const fElectricN = qC * electricFieldVPerM;
  const balanceFieldVPerM = qC > 0 ? fGravityN / qC : Infinity;
  const netForceUpN = fElectricN - fGravityN;
  const relDiff = fGravityN > 0 ? Math.abs(netForceUpN) / fGravityN : 0;
  return {
    valid: true as const,
    qC,
    fGravityN,
    fElectricN,
    balanceFieldVPerM,
    netForceUpN,
    isBalanced: relDiff < 0.025,
    motionState:
      relDiff < 0.025
        ? 'Stationary Equilibrium (qE = mg)'
        : netForceUpN > 0
        ? 'Accelerating Upward (qE > mg)'
        : 'Accelerating Downward (qE < mg)',
  };
}

export function computeBlackbodySpectrum(params: {
  tempKelvin: number;
  minNm?: number;
  maxNm?: number;
  points?: number;
}) {
  const { tempKelvin, minNm = 100, maxNm = 3000, points = 90 } = params;
  if (!Number.isFinite(tempKelvin) || tempKelvin <= 0) {
    return { valid: false as const, error: 'Absolute temperature T must be strictly positive (K).' };
  }
  const lambdaPeakM = ATOM_CONSTANTS.wien_b / tempKelvin;
  const lambdaPeakNm = lambdaPeakM * 1e9;
  const twoHc2 = 2 * ATOM_CONSTANTS.h * ATOM_CONSTANTS.c * ATOM_CONSTANTS.c;
  const hcOverKb = (ATOM_CONSTANTS.h * ATOM_CONSTANTS.c) / ATOM_CONSTANTS.k_B;

  const evalRadiance = (nm: number) => {
    const lam = nm * 1e-9;
    const x = hcOverKb / (lam * tempKelvin);
    if (x > 700) return 0;
    const denom = Math.exp(x) - 1;
    if (denom <= 0 || !Number.isFinite(denom)) return 0;
    return twoHc2 / (Math.pow(lam, 5) * denom);
  };

  const samples: { nm: number; radianceW: number; classicalRayleighW: number }[] = [];
  for (let i = 0; i <= points; i++) {
    const nm = minNm + ((maxNm - minNm) * i) / points;
    const lam = nm * 1e-9;
    const radianceW = evalRadiance(nm);
    const classicalRayleighW = (2 * ATOM_CONSTANTS.c * ATOM_CONSTANTS.k_B * tempKelvin) / Math.pow(lam, 4);
    samples.push({ nm, radianceW, classicalRayleighW });
  }
  const peakRadianceW = evalRadiance(lambdaPeakNm);

  return {
    valid: true as const,
    tempKelvin,
    lambdaPeakNm,
    peakRegion: classifySpectralRegion(lambdaPeakNm),
    peakRadianceW,
    samples,
  };
}

export function computeBohrExtendedMetrics(params: {
  Z: number;
  n: number;
  nuclearMassKg?: number;
}) {
  const base = computeBohrOrbitState({ Z: params.Z, n: params.n });
  if (!base.valid) return { valid: false as const, error: base.error };
  const orbitalPeriodS = (2 * Math.PI * base.radiusM) / base.velocityMPerS;
  const orbitalFreqHz = 1 / orbitalPeriodS;
  const M = params.nuclearMassKg ?? ATOM_CONSTANTS.m_p * params.Z * (params.Z === 1 ? 1 : 2);
  const reducedMassKg = (ATOM_CONSTANTS.m_e * M) / (ATOM_CONSTANTS.m_e + M);
  const muRatio = reducedMassKg / ATOM_CONSTANTS.m_e;
  return {
    ...base,
    valid: true as const,
    orbitalPeriodS,
    orbitalFreqHz,
    reducedMassKg,
    muRatio,
    reducedEnergyEv: base.totalEnergyEv * muRatio,
    reducedRadiusAngstrom: base.radiusAngstrom / muRatio,
  };
}

export function computeSpinOnlyMagneticMoment(unpairedElectrons: number): number {
  const u = Math.max(0, unpairedElectrons);
  return Math.sqrt(u * (u + 2));
}

export interface AufbauSubshellEntry {
  order: number;
  label: string;
  n: number;
  l: number;
  lLetter: 's' | 'p' | 'd' | 'f';
  nPlusL: number;
  orbitals: number;
  maxElectrons: number;
}

export const AUFBAU_SUBSHELL_ORDER: AufbauSubshellEntry[] = [
  { order: 1, label: '1s', n: 1, l: 0, lLetter: 's', nPlusL: 1, orbitals: 1, maxElectrons: 2 },
  { order: 2, label: '2s', n: 2, l: 0, lLetter: 's', nPlusL: 2, orbitals: 1, maxElectrons: 2 },
  { order: 3, label: '2p', n: 2, l: 1, lLetter: 'p', nPlusL: 3, orbitals: 3, maxElectrons: 6 },
  { order: 4, label: '3s', n: 3, l: 0, lLetter: 's', nPlusL: 3, orbitals: 1, maxElectrons: 2 },
  { order: 5, label: '3p', n: 3, l: 1, lLetter: 'p', nPlusL: 4, orbitals: 3, maxElectrons: 6 },
  { order: 6, label: '4s', n: 4, l: 0, lLetter: 's', nPlusL: 4, orbitals: 1, maxElectrons: 2 },
  { order: 7, label: '3d', n: 3, l: 2, lLetter: 'd', nPlusL: 5, orbitals: 5, maxElectrons: 10 },
  { order: 8, label: '4p', n: 4, l: 1, lLetter: 'p', nPlusL: 5, orbitals: 3, maxElectrons: 6 },
  { order: 9, label: '5s', n: 5, l: 0, lLetter: 's', nPlusL: 5, orbitals: 1, maxElectrons: 2 },
  { order: 10, label: '4d', n: 4, l: 2, lLetter: 'd', nPlusL: 6, orbitals: 5, maxElectrons: 10 },
  { order: 11, label: '5p', n: 5, l: 1, lLetter: 'p', nPlusL: 6, orbitals: 3, maxElectrons: 6 },
  { order: 12, label: '6s', n: 6, l: 0, lLetter: 's', nPlusL: 6, orbitals: 1, maxElectrons: 2 },
  { order: 13, label: '4f', n: 4, l: 3, lLetter: 'f', nPlusL: 7, orbitals: 7, maxElectrons: 14 },
  { order: 14, label: '5d', n: 5, l: 2, lLetter: 'd', nPlusL: 7, orbitals: 5, maxElectrons: 10 },
  { order: 15, label: '6p', n: 6, l: 1, lLetter: 'p', nPlusL: 7, orbitals: 3, maxElectrons: 6 },
  { order: 16, label: '7s', n: 7, l: 0, lLetter: 's', nPlusL: 7, orbitals: 1, maxElectrons: 2 },
  { order: 17, label: '5f', n: 5, l: 3, lLetter: 'f', nPlusL: 8, orbitals: 7, maxElectrons: 14 },
  { order: 18, label: '6d', n: 6, l: 2, lLetter: 'd', nPlusL: 8, orbitals: 5, maxElectrons: 10 },
  { order: 19, label: '7p', n: 7, l: 1, lLetter: 'p', nPlusL: 8, orbitals: 3, maxElectrons: 6 },
];

