// Pure TypeScript Chemical Bonding, Geometry, Hybridisation, MOT & H-Bonding Engine
// Reuses Ch 1 element colors & Ch 3 electronegativities without fabricating data.

import { ELEMENTS_DATA } from '../chem-basic-concepts/chemEngine';
import { ELEMENT_BY_SYMBOL } from '../chem-periodic/elements118Data';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export const COULOMB_METER_PER_DEBYE = 3.33564e-30;
export const ELEMENTARY_CHARGE_C = 1.602176634e-19;

// ─── ELEMENT VISUALS & VALENCE METADATA ─────────────────────────────────────────
const EXTRA_ELEMENT_COLORS: Record<string, string> = {
  Be: '#bef264',
  B: '#fda4af',
  P: '#fb923c',
  S: '#facc15',
  Cl: '#34d399',
  Br: '#e11d48',
  I: '#a855f7',
  Xe: '#38bdf8',
  Sn: '#94a3b8',
  Sb: '#c084fc',
  Te: '#fbbf24',
  Se: '#f97316',
  As: '#a78bfa',
  Ge: '#94a3b8',
};

export function getAtomVisualColor(symbol: string): string {
  const fromCh1 = ELEMENTS_DATA[symbol]?.color;
  if (fromCh1) return fromCh1;
  return EXTRA_ELEMENT_COLORS[symbol] ?? '#cbd5e1';
}

export function getAtomVisualRadiusScale(symbol: string): number {
  const covPm = ELEMENT_BY_SYMBOL[symbol]?.covRadiusPm;
  if (!covPm) return 1.0;
  // Map ~31 pm (H) -> 0.56, ~76 pm (C) -> 0.92, ~140 pm (Xe) -> 1.25
  return Math.max(0.54, Math.min(1.32, 0.34 + (covPm / 150) * 0.98));
}

export function getMainGroupValenceElectrons(symbol: string): number {
  const el = ELEMENT_BY_SYMBOL[symbol];
  if (!el) {
    throw new Error(`Unknown element symbol: ${symbol}`);
  }
  if (el.symbol === 'He') return 2;
  if (el.group >= 1 && el.group <= 2) return el.group;
  if (el.group >= 13 && el.group <= 18) return el.group - 10;
  throw new Error(`Main-group valence electron count undefined for group ${el.group} (${symbol})`);
}

export function getPaulingEN(symbol: string): number | null {
  return ELEMENT_BY_SYMBOL[symbol]?.paulingEN ?? null;
}

// ─── 1. LEWIS ELECTRON COUNTING, FORMAL CHARGE & OCTET CATALOG ──────────────────
export function countTotalValenceElectrons(
  atomCounts: Record<string, number>,
  netCharge = 0
): number {
  let sum = 0;
  for (const [sym, count] of Object.entries(atomCounts)) {
    if (count < 0) throw new Error(`Negative atom count for ${sym}`);
    sum += getMainGroupValenceElectrons(sym) * count;
  }
  // Subtract charge: +1 means 1 fewer electron, -2 means 2 more electrons
  return sum - netCharge;
}

export function computeFormalCharge(
  valenceElectrons: number,
  nonBondingElectrons: number,
  bondingElectrons: number
): number {
  return valenceElectrons - nonBondingElectrons - bondingElectrons / 2;
}

export interface LewisAtomDiagram {
  id: string;
  symbol: string;
  x: number;
  y: number;
  lonePairs: number; // number of electron pairs
  unpairedDots?: number; // e.g. 1 for NO
  valenceElectrons: number;
  bondingElectrons: number;
  nonBondingElectrons: number;
  formalCharge: number;
}

export interface LewisBondDiagram {
  from: string;
  to: string;
  order: 1 | 2 | 3;
}

export interface ResonanceContributor {
  label: string;
  atoms: LewisAtomDiagram[];
  bonds: LewisBondDiagram[];
  weightNote: string;
}

export type OctetStatus = 'complete-octet' | 'duplet' | 'incomplete-octet' | 'expanded-valence' | 'odd-electron';

export interface LewisSpeciesEntry {
  id: string;
  formula: string;
  name: string;
  atomCounts: Record<string, number>;
  netCharge: number;
  totalValenceElectrons: number;
  octetStatus: OctetStatus;
  octetSummary: string;
  averageBondOrder?: string;
  resonanceContributors: ResonanceContributor[];
  examNote: string;
}

function mkAtom(
  id: string,
  symbol: string,
  x: number,
  y: number,
  lonePairs: number,
  bondingElectrons: number,
  unpairedDots = 0
): LewisAtomDiagram {
  const v = getMainGroupValenceElectrons(symbol);
  const nonBondingElectrons = lonePairs * 2 + unpairedDots;
  return {
    id,
    symbol,
    x,
    y,
    lonePairs,
    unpairedDots,
    valenceElectrons: v,
    bondingElectrons,
    nonBondingElectrons,
    formalCharge: computeFormalCharge(v, nonBondingElectrons, bondingElectrons),
  };
}

export const LEWIS_SPECIES_CATALOG: LewisSpeciesEntry[] = [
  {
    id: 'CO3_2minus',
    formula: 'CO₃²⁻',
    name: 'Carbonate ion',
    atomCounts: { C: 1, O: 3 },
    netCharge: -2,
    totalValenceElectrons: countTotalValenceElectrons({ C: 1, O: 3 }, -2),
    octetStatus: 'complete-octet',
    octetSummary: 'All four atoms obey the octet rule (C: 8e⁻, each O: 8e⁻).',
    averageBondOrder: '4/3 ≈ 1.33',
    resonanceContributors: [
      {
        label: 'Contributor I (C=O1)',
        weightNote: 'Equivalent (1/3 weight)',
        atoms: [
          mkAtom('C', 'C', 150, 105, 0, 8),
          mkAtom('O1', 'O', 150, 38, 2, 4),
          mkAtom('O2', 'O', 86, 152, 3, 2),
          mkAtom('O3', 'O', 214, 152, 3, 2),
        ],
        bonds: [
          { from: 'C', to: 'O1', order: 2 },
          { from: 'C', to: 'O2', order: 1 },
          { from: 'C', to: 'O3', order: 1 },
        ],
      },
      {
        label: 'Contributor II (C=O2)',
        weightNote: 'Equivalent (1/3 weight)',
        atoms: [
          mkAtom('C', 'C', 150, 105, 0, 8),
          mkAtom('O1', 'O', 150, 38, 3, 2),
          mkAtom('O2', 'O', 86, 152, 2, 4),
          mkAtom('O3', 'O', 214, 152, 3, 2),
        ],
        bonds: [
          { from: 'C', to: 'O1', order: 1 },
          { from: 'C', to: 'O2', order: 2 },
          { from: 'C', to: 'O3', order: 1 },
        ],
      },
      {
        label: 'Contributor III (C=O3)',
        weightNote: 'Equivalent (1/3 weight)',
        atoms: [
          mkAtom('C', 'C', 150, 105, 0, 8),
          mkAtom('O1', 'O', 150, 38, 3, 2),
          mkAtom('O2', 'O', 86, 152, 3, 2),
          mkAtom('O3', 'O', 214, 152, 2, 4),
        ],
        bonds: [
          { from: 'C', to: 'O1', order: 1 },
          { from: 'C', to: 'O2', order: 1 },
          { from: 'C', to: 'O3', order: 2 },
        ],
      },
    ],
    examNote:
      'All three C–O bonds are experimentally identical (128 pm) with bond order (2 + 1 + 1)/3 = 4/3 and -2/3 partial charge on each oxygen.',
  },
  {
    id: 'O3',
    formula: 'O₃',
    name: 'Ozone',
    atomCounts: { O: 3 },
    netCharge: 0,
    totalValenceElectrons: countTotalValenceElectrons({ O: 3 }, 0),
    octetStatus: 'complete-octet',
    octetSummary: 'Every O atom has a complete octet (8e⁻), with non-zero formal charges (+1 on central, -1 on single-bonded terminal O).',
    averageBondOrder: '3/2 = 1.50',
    resonanceContributors: [
      {
        label: 'Contributor I (Left O=O)',
        weightNote: 'Equivalent (1/2 weight)',
        atoms: [
          mkAtom('O1', 'O', 76, 136, 2, 4),
          mkAtom('Oc', 'O', 150, 74, 1, 6),
          mkAtom('O2', 'O', 224, 136, 3, 2),
        ],
        bonds: [
          { from: 'O1', to: 'Oc', order: 2 },
          { from: 'Oc', to: 'O2', order: 1 },
        ],
      },
      {
        label: 'Contributor II (Right O=O)',
        weightNote: 'Equivalent (1/2 weight)',
        atoms: [
          mkAtom('O1', 'O', 76, 136, 3, 2),
          mkAtom('Oc', 'O', 150, 74, 1, 6),
          mkAtom('O2', 'O', 224, 136, 2, 4),
        ],
        bonds: [
          { from: 'O1', to: 'Oc', order: 1 },
          { from: 'Oc', to: 'O2', order: 2 },
        ],
      },
    ],
    examNote:
      'O₃ has equal O–O bond lengths (127.8 pm, intermediate between 148 pm O–O and 121 pm O=O) and a small non-zero dipole (0.53 D) because the central O bears +1 FC while terminal O atoms share -1.',
  },
  {
    id: 'NO3_minus',
    formula: 'NO₃⁻',
    name: 'Nitrate ion',
    atomCounts: { N: 1, O: 3 },
    netCharge: -1,
    totalValenceElectrons: countTotalValenceElectrons({ N: 1, O: 3 }, -1),
    octetStatus: 'complete-octet',
    octetSummary: 'Nitrogen cannot expand beyond an octet (Period 2); central N has FC = +1, one O has FC = 0, two O atoms have FC = -1.',
    averageBondOrder: '4/3 ≈ 1.33',
    resonanceContributors: [
      {
        label: 'Contributor I (N=O1)',
        weightNote: 'Equivalent (1/3 weight)',
        atoms: [
          mkAtom('N', 'N', 150, 105, 0, 8),
          mkAtom('O1', 'O', 150, 38, 2, 4),
          mkAtom('O2', 'O', 86, 152, 3, 2),
          mkAtom('O3', 'O', 214, 152, 3, 2),
        ],
        bonds: [
          { from: 'N', to: 'O1', order: 2 },
          { from: 'N', to: 'O2', order: 1 },
          { from: 'N', to: 'O3', order: 1 },
        ],
      },
      {
        label: 'Contributor II (N=O2)',
        weightNote: 'Equivalent (1/3 weight)',
        atoms: [
          mkAtom('N', 'N', 150, 105, 0, 8),
          mkAtom('O1', 'O', 150, 38, 3, 2),
          mkAtom('O2', 'O', 86, 152, 2, 4),
          mkAtom('O3', 'O', 214, 152, 3, 2),
        ],
        bonds: [
          { from: 'N', to: 'O1', order: 1 },
          { from: 'N', to: 'O2', order: 2 },
          { from: 'N', to: 'O3', order: 1 },
        ],
      },
      {
        label: 'Contributor III (N=O3)',
        weightNote: 'Equivalent (1/3 weight)',
        atoms: [
          mkAtom('N', 'N', 150, 105, 0, 8),
          mkAtom('O1', 'O', 150, 38, 3, 2),
          mkAtom('O2', 'O', 86, 152, 3, 2),
          mkAtom('O3', 'O', 214, 152, 2, 4),
        ],
        bonds: [
          { from: 'N', to: 'O1', order: 1 },
          { from: 'N', to: 'O2', order: 1 },
          { from: 'N', to: 'O3', order: 2 },
        ],
      },
    ],
    examNote:
      'Isoelectronic with CO₃²⁻ (both have 24 valence e⁻ and 4/3 bond order), but central N carries +1 formal charge so N never forms 5 covalent bonds.',
  },
  {
    id: 'NO2_minus',
    formula: 'NO₂⁻',
    name: 'Nitrite ion',
    atomCounts: { N: 1, O: 2 },
    netCharge: -1,
    totalValenceElectrons: countTotalValenceElectrons({ N: 1, O: 2 }, -1),
    octetStatus: 'complete-octet',
    octetSummary: 'Central N has 1 lone pair + 3 bonding pairs (8e⁻, FC = 0); O atoms share the -1 charge equally.',
    averageBondOrder: '3/2 = 1.50',
    resonanceContributors: [
      {
        label: 'Contributor I (Left N=O)',
        weightNote: 'Equivalent (1/2 weight)',
        atoms: [
          mkAtom('O1', 'O', 76, 136, 2, 4),
          mkAtom('N', 'N', 150, 74, 1, 6),
          mkAtom('O2', 'O', 224, 136, 3, 2),
        ],
        bonds: [
          { from: 'O1', to: 'N', order: 2 },
          { from: 'N', to: 'O2', order: 1 },
        ],
      },
      {
        label: 'Contributor II (Right N=O)',
        weightNote: 'Equivalent (1/2 weight)',
        atoms: [
          mkAtom('O1', 'O', 76, 136, 3, 2),
          mkAtom('N', 'N', 150, 74, 1, 6),
          mkAtom('O2', 'O', 224, 136, 2, 4),
        ],
        bonds: [
          { from: 'O1', to: 'N', order: 1 },
          { from: 'N', to: 'O2', order: 2 },
        ],
      },
    ],
    examNote: 'Isoelectronic with O₃ (18 valence e⁻, bent, 115° bond angle).',
  },
  {
    id: 'NH4_plus',
    formula: 'NH₄⁺',
    name: 'Ammonium ion',
    atomCounts: { N: 1, H: 4 },
    netCharge: 1,
    totalValenceElectrons: countTotalValenceElectrons({ N: 1, H: 4 }, 1),
    octetStatus: 'complete-octet',
    octetSummary: 'N has 8e⁻ (FC = +1) and every H has a He duplet (2e⁻, FC = 0). Sum of FCs = +1.',
    averageBondOrder: '1.00',
    resonanceContributors: [
      {
        label: 'Single Lewis Structure',
        weightNote: '100% (tetrahedral cation)',
        atoms: [
          mkAtom('N', 'N', 150, 102, 0, 8),
          mkAtom('H1', 'H', 150, 36, 0, 2),
          mkAtom('H2', 'H', 84, 102, 0, 2),
          mkAtom('H3', 'H', 216, 102, 0, 2),
          mkAtom('H4', 'H', 150, 168, 0, 2),
        ],
        bonds: [
          { from: 'N', to: 'H1', order: 1 },
          { from: 'N', to: 'H2', order: 1 },
          { from: 'N', to: 'H3', order: 1 },
          { from: 'N', to: 'H4', order: 1 },
        ],
      },
    ],
    examNote:
      'Once NH₃ donates its lone pair to H⁺ (coordinate step), all four N–H bonds in NH₄⁺ become completely indistinguishable.',
  },
  {
    id: 'CO2',
    formula: 'CO₂',
    name: 'Carbon dioxide',
    atomCounts: { C: 1, O: 2 },
    netCharge: 0,
    totalValenceElectrons: countTotalValenceElectrons({ C: 1, O: 2 }, 0),
    octetStatus: 'complete-octet',
    octetSummary: 'Zero formal charge on every atom in O=C=O (dominant contributor).',
    averageBondOrder: '2.00',
    resonanceContributors: [
      {
        label: 'Major Contributor (O=C=O, all FC = 0)',
        weightNote: 'Dominant (~90%+)',
        atoms: [
          mkAtom('O1', 'O', 65, 102, 2, 4),
          mkAtom('C', 'C', 150, 102, 0, 8),
          mkAtom('O2', 'O', 235, 102, 2, 4),
        ],
        bonds: [
          { from: 'O1', to: 'C', order: 2 },
          { from: 'C', to: 'O2', order: 2 },
        ],
      },
      {
        label: 'Minor Charge-Separated (⁻O–C≡O⁺)',
        weightNote: 'Minor (explains 116 pm short C=O)',
        atoms: [
          mkAtom('O1', 'O', 65, 102, 3, 2),
          mkAtom('C', 'C', 150, 102, 0, 8),
          mkAtom('O2', 'O', 235, 102, 1, 6),
        ],
        bonds: [
          { from: 'O1', to: 'C', order: 1 },
          { from: 'C', to: 'O2', order: 3 },
        ],
      },
    ],
    examNote:
      'Why O=C=O beats ⁻O–C≡O⁺ as the main structure: minimizing formal charges (all 0) makes the symmetrical double-bonded structure far more stable.',
  },
  {
    id: 'BF3',
    formula: 'BF₃',
    name: 'Boron trifluoride',
    atomCounts: { B: 1, F: 3 },
    netCharge: 0,
    totalValenceElectrons: countTotalValenceElectrons({ B: 1, F: 3 }, 0),
    octetStatus: 'incomplete-octet',
    octetSummary: 'Electron-deficient central Boron has only 6 valence electrons (3 bond pairs); all FCs = 0.',
    averageBondOrder: '1.00 (minor B=F pπ–pπ back-bonding)',
    resonanceContributors: [
      {
        label: 'Neutral Incomplete-Octet Structure',
        weightNote: 'Major (zero formal charges)',
        atoms: [
          mkAtom('B', 'B', 150, 105, 0, 6),
          mkAtom('F1', 'F', 150, 38, 3, 2),
          mkAtom('F2', 'F', 86, 152, 3, 2),
          mkAtom('F3', 'F', 214, 152, 3, 2),
        ],
        bonds: [
          { from: 'B', to: 'F1', order: 1 },
          { from: 'B', to: 'F2', order: 1 },
          { from: 'B', to: 'F3', order: 1 },
        ],
      },
    ],
    examNote:
      'Classic Lewis acid / electron-deficient octet exception (BeCl₂ has 4e⁻ on Be; BF₃ has 6e⁻ on B; accepts e⁻ pair from NH₃ to form H₃N→BF₃).',
  },
  {
    id: 'SF6',
    formula: 'SF₆',
    name: 'Sulfur hexafluoride',
    atomCounts: { S: 1, F: 6 },
    netCharge: 0,
    totalValenceElectrons: countTotalValenceElectrons({ S: 1, F: 6 }, 0),
    octetStatus: 'expanded-valence',
    octetSummary: 'Period-3 Sulfur accommodates 12 electrons (6 bond pairs) in the traditional Lewis model (FC = 0 on S and all F).',
    averageBondOrder: '1.00',
    resonanceContributors: [
      {
        label: '6-Coordinate Lewis Diagram',
        weightNote: 'Traditional hypervalent Lewis representation',
        atoms: [
          mkAtom('S', 'S', 150, 102, 0, 12),
          mkAtom('F1', 'F', 150, 34, 3, 2),
          mkAtom('F2', 'F', 150, 170, 3, 2),
          mkAtom('F3', 'F', 76, 72, 3, 2),
          mkAtom('F4', 'F', 224, 72, 3, 2),
          mkAtom('F5', 'F', 76, 134, 3, 2),
          mkAtom('F6', 'F', 224, 134, 3, 2),
        ],
        bonds: [
          { from: 'S', to: 'F1', order: 1 },
          { from: 'S', to: 'F2', order: 1 },
          { from: 'S', to: 'F3', order: 1 },
          { from: 'S', to: 'F4', order: 1 },
          { from: 'S', to: 'F5', order: 1 },
          { from: 'S', to: 'F6', order: 1 },
        ],
      },
    ],
    examNote:
      'Modern chemistry note: expanded valence in SF₆ works without significant 3d orbital participation—instead it relies on highly polar S–F bonds and three-center four-electron (3c-4e) delocalized bonding.',
  },
  {
    id: 'NO',
    formula: 'NO',
    name: 'Nitric oxide',
    atomCounts: { N: 1, O: 1 },
    netCharge: 0,
    totalValenceElectrons: countTotalValenceElectrons({ N: 1, O: 1 }, 0),
    octetStatus: 'odd-electron',
    octetSummary: '11 valence electrons -> odd-electron radical (N has 7e⁻, O has 8e⁻; all FCs = 0).',
    averageBondOrder: '2.50 (MOT confirms 1 unpaired π* electron)',
    resonanceContributors: [
      {
        label: 'Odd-Electron Double Bond (FC = 0, radical on N)',
        weightNote: 'Paramagnetic 11-e⁻ species',
        atoms: [
          mkAtom('N', 'N', 102, 102, 1, 4, 1),
          mkAtom('O', 'O', 198, 102, 2, 4, 0),
        ],
        bonds: [{ from: 'N', to: 'O', order: 2 }],
      },
    ],
    examNote:
      'No Lewis structure with only paired electrons can satisfy the octet rule for odd-electron molecules like NO (11e⁻) and NO₂ (17e⁻).',
  },
  {
    id: 'H2O',
    formula: 'H₂O',
    name: 'Water',
    atomCounts: { H: 2, O: 1 },
    netCharge: 0,
    totalValenceElectrons: countTotalValenceElectrons({ H: 2, O: 1 }, 0),
    octetStatus: 'complete-octet',
    octetSummary: 'Oxygen completes its octet with 2 bond pairs + 2 lone pairs; each H gets a duplet.',
    averageBondOrder: '1.00',
    resonanceContributors: [
      {
        label: 'Neutral Covalent Lewis Structure',
        weightNote: '100% (all FCs = 0)',
        atoms: [
          mkAtom('O', 'O', 150, 86, 2, 4),
          mkAtom('H1', 'H', 90, 146, 0, 2),
          mkAtom('H2', 'H', 210, 146, 0, 2),
        ],
        bonds: [
          { from: 'O', to: 'H1', order: 1 },
          { from: 'O', to: 'H2', order: 1 },
        ],
      },
    ],
    examNote: 'Total valence electrons = 2(1) + 6 = 8 (4 electron pairs: 2 bp + 2 lp).',
  },
];

export const MODULE1_OCTET_QUIZ_SPECIES = [
  { formula: 'BeCl₂', central: 'Be', valenceCount: 4, category: 'incomplete-octet' as OctetStatus, note: '4e⁻ around Be' },
  { formula: 'BF₃', central: 'B', valenceCount: 6, category: 'incomplete-octet' as OctetStatus, note: '6e⁻ around B' },
  { formula: 'CH₄', central: 'C', valenceCount: 8, category: 'complete-octet' as OctetStatus, note: 'Exact 8e⁻ octet' },
  { formula: 'NH₃', central: 'N', valenceCount: 8, category: 'complete-octet' as OctetStatus, note: '3 bp + 1 lp = 8e⁻' },
  { formula: 'NO', central: 'N', valenceCount: 7, category: 'odd-electron' as OctetStatus, note: '11 total e⁻ radical' },
  { formula: 'NO₂', central: 'N', valenceCount: 7, category: 'odd-electron' as OctetStatus, note: '17 total e⁻ radical' },
  { formula: 'PCl₅', central: 'P', valenceCount: 10, category: 'expanded-valence' as OctetStatus, note: '10e⁻ in Lewis diagram' },
  { formula: 'SF₆', central: 'S', valenceCount: 12, category: 'expanded-valence' as OctetStatus, note: '12e⁻ in Lewis diagram' },
  { formula: 'XeF₂', central: 'Xe', valenceCount: 10, category: 'expanded-valence' as OctetStatus, note: '22 total e⁻ (noble gas)' },
];

// ─── 2. BORN–HABER CYCLE & IONIC / FAJANS UTILITIES ──────────────────────────────
export interface BornHaberPreset {
  id: string;
  formula: string;
  name: string;
  sublimationKjMol: number; // M(s) -> M(g)
  bondHalfDissKjMol: number; // 1/2 X2(g) -> X(g) or full X2 if 1:1 divalent
  ionizationKjMol: number; // M(g) -> M+(g) [or M2+(g)]
  electronGainKjMol: number; // X(g) -> X-(g) [negative if exothermic]
  formationKjMol: number; // standard ΔfH°
  note: string;
}

export const BORN_HABER_PRESETS: BornHaberPreset[] = [
  {
    id: 'NaCl',
    formula: 'NaCl(s)',
    name: 'Sodium Chloride',
    sublimationKjMol: 108,
    bondHalfDissKjMol: 121,
    ionizationKjMol: 496,
    electronGainKjMol: -349,
    formationKjMol: -411,
    note: 'Classic NCERT/IAT benchmark: endothermic steps sum to +376 kJ/mol, overcome by -787 kJ/mol lattice formation.',
  },
  {
    id: 'KCl',
    formula: 'KCl(s)',
    name: 'Potassium Chloride',
    sublimationKjMol: 89,
    bondHalfDissKjMol: 121,
    ionizationKjMol: 419,
    electronGainKjMol: -349,
    formationKjMol: -437,
    note: 'Larger K⁺ increases r₀ (315 pm vs 282 pm in NaCl), lowering lattice energy magnitude (~717 kJ/mol).',
  },
  {
    id: 'LiF',
    formula: 'LiF(s)',
    name: 'Lithium Fluoride',
    sublimationKjMol: 159,
    bondHalfDissKjMol: 79,
    ionizationKjMol: 520,
    electronGainKjMol: -328,
    formationKjMol: -616,
    note: 'Tiny Li⁺ and F⁻ ions create an intense lattice enthalpy (-1046 kJ/mol).',
  },
  {
    id: 'MgO',
    formula: 'MgO(s)',
    name: 'Magnesium Oxide',
    sublimationKjMol: 147,
    bondHalfDissKjMol: 249,
    ionizationKjMol: 2188, // IE1 + IE2 (737 + 1451)
    electronGainKjMol: 603, // ΔegH1 (-141) + ΔegH2 (+744)
    formationKjMol: -602,
    note: 'Note (+2)(-2) charges quadruples Coulomb attraction, compensating the strongly endothermic O⁻ -> O²⁻ step (+744 kJ/mol)!',
  },
];

export interface BornHaberResult {
  endothermicPrepSumKjMol: number;
  latticeFormationKjMol: number;
  latticeDissociationKjMol: number;
}

export function computeBornHaberLattice(input: {
  sublimationKjMol: number;
  bondHalfDissKjMol: number;
  ionizationKjMol: number;
  electronGainKjMol: number;
  formationKjMol: number;
}): BornHaberResult {
  const prep =
    input.sublimationKjMol +
    input.bondHalfDissKjMol +
    input.ionizationKjMol +
    input.electronGainKjMol;
  const latticeFormationKjMol = input.formationKjMol - prep;
  return {
    endothermicPrepSumKjMol: prep,
    latticeFormationKjMol,
    latticeDissociationKjMol: -latticeFormationKjMol,
  };
}

export function coulombLatticeScale(q1: number, q2: number, r0Pm: number): number {
  if (r0Pm <= 0) throw new Error('Internuclear distance r0Pm must be positive');
  // Illustrative relative electrostatic scale normalized so |1*1| / 282 pm matches ~787 scale units
  const K_SCALE = 221934;
  return (Math.abs(q1 * q2) / r0Pm) * K_SCALE;
}

// ─── 3. MORSE POTENTIAL & BOND PARAMETERS ───────────────────────────────────────
export function morsePotentialKjMol(
  rPm: number,
  r0Pm: number,
  deKjMol: number,
  alphaPmInv = 0.019
): number {
  const exponent = -alphaPmInv * (rPm - r0Pm);
  const term = 1 - Math.exp(exponent);
  return deKjMol * term * term - deKjMol;
}

export interface BondParameterRow {
  bond: string;
  order: 1 | 2 | 3 | 1.5;
  lengthPm: number;
  enthalpyKjMol: number;
  note: string;
}

export const BOND_PARAMETER_TABLE: BondParameterRow[] = [
  { bond: 'H–H', order: 1, lengthPm: 74, enthalpyKjMol: 436, note: 'Shortest 1s–1s σ bond' },
  { bond: 'C–C', order: 1, lengthPm: 154, enthalpyKjMol: 348, note: 'Alkanes (ethane)' },
  { bond: 'C=C', order: 2, lengthPm: 134, enthalpyKjMol: 614, note: 'Alkenes (ethene): 1σ + 1π' },
  { bond: 'C≡C', order: 3, lengthPm: 120, enthalpyKjMol: 839, note: 'Alkynes (ethyne): 1σ + 2π' },
  { bond: 'N–N', order: 1, lengthPm: 145, enthalpyKjMol: 163, note: 'Weak due to lp–lp repulsion' },
  { bond: 'N≡N', order: 3, lengthPm: 110, enthalpyKjMol: 945, note: 'One of the strongest covalent bonds' },
  { bond: 'O–O', order: 1, lengthPm: 148, enthalpyKjMol: 146, note: 'Peroxides (weak due to lp–lp clash)' },
  { bond: 'O=O', order: 2, lengthPm: 121, enthalpyKjMol: 498, note: 'Dioxygen ground state' },
  { bond: 'F–F', order: 1, lengthPm: 142, enthalpyKjMol: 158, note: 'Weaker than Cl–Cl (243) due to small-radius lp repulsion' },
  { bond: 'Cl–Cl', order: 1, lengthPm: 199, enthalpyKjMol: 243, note: 'Stronger single bond than F–F' },
  { bond: 'H–F', order: 1, lengthPm: 92, enthalpyKjMol: 567, note: 'Strongest hydrogen halide bond' },
  { bond: 'H–I', order: 1, lengthPm: 161, enthalpyKjMol: 298, note: 'Longest & weakest HX bond' },
];

// ─── 4. DIPOLE MOMENT & POLARITY ────────────────────────────────────────────────
export function debyeFromChargeSeparation(deltaChargeE: number, distancePm: number): {
  debye: number;
  coulombMeter: number;
} {
  const qCoulomb = deltaChargeE * ELEMENTARY_CHARGE_C;
  const rMeter = distancePm * 1e-12;
  const coulombMeter = qCoulomb * rMeter;
  return {
    coulombMeter,
    debye: coulombMeter / COULOMB_METER_PER_DEBYE,
  };
}

export function computeTwoBondResultantDipole(
  mu1Debye: number,
  mu2Debye: number,
  angleDeg: number
): number {
  const rad = (angleDeg * Math.PI) / 180;
  const sq = Math.max(0, mu1Debye * mu1Debye + mu2Debye * mu2Debye + 2 * mu1Debye * mu2Debye * Math.cos(rad));
  return Math.sqrt(sq);
}

export function percentIonicCharacterFromDipole(
  observedDebye: number,
  bondLengthPm: number
): number {
  const theoreticalIonicDebye = debyeFromChargeSeparation(1, bondLengthPm).debye;
  if (theoreticalIonicDebye <= 0) return 0;
  return (observedDebye / theoreticalIonicDebye) * 100;
}

export interface DipoleComparisonMolecule {
  id: string;
  formula: string;
  name: string;
  geometry: string;
  dipoleDebye: number;
  hasPolarBonds: boolean;
  reason: string;
}

export const DIPOLE_COMPARISON_SPECIES: DipoleComparisonMolecule[] = [
  { id: 'CO2', formula: 'CO₂', name: 'Carbon dioxide', geometry: 'Linear (180°)', dipoleDebye: 0.0, hasPolarBonds: true, reason: 'Two equal C=O dipoles point 180° apart and cancel identically.' },
  { id: 'BF3', formula: 'BF₃', name: 'Boron trifluoride', geometry: 'Trigonal planar (120°)', dipoleDebye: 0.0, hasPolarBonds: true, reason: 'Resultant of any two B–F bonds (at 120°) equals the third and opposes it.' },
  { id: 'CCl4', formula: 'CCl₄', name: 'Tetrachloromethane', geometry: 'Tetrahedral (109.5°)', dipoleDebye: 0.0, hasPolarBonds: true, reason: '4 symmetrical C–Cl vectors cancel to zero in Td symmetry.' },
  { id: 'NH3', formula: 'NH₃', name: 'Ammonia', geometry: 'Trigonal pyramidal (107°)', dipoleDebye: 1.47, hasPolarBonds: true, reason: 'Orbital lone-pair dipole points upward WITH the resultant of three N–H bond dipoles -> reinforces!' },
  { id: 'NF3', formula: 'NF₃', name: 'Nitrogen trifluoride', geometry: 'Trigonal pyramidal (102.5°)', dipoleDebye: 0.23, hasPolarBonds: true, reason: 'Orbital lone-pair dipole points upward AGAINST the downward resultant of three polar N–F bonds -> partial cancellation!' },
  { id: 'H2O', formula: 'H₂O', name: 'Water', geometry: 'Bent (104.5°)', dipoleDebye: 1.85, hasPolarBonds: true, reason: 'Two O–H dipoles + two oxygen lone pairs combine cleanly in the molecular bisector.' },
  { id: 'BeF2', formula: 'BeF₂', name: 'Beryllium difluoride', geometry: 'Linear (180°)', dipoleDebye: 0.0, hasPolarBonds: true, reason: 'Equal & opposite Be–F dipoles cancel.' },
];

// ─── 5. 3D VSEPR GEOMETRY COORDINATES & VECTOR ANGLE ENGINE ─────────────────────
export interface Atom3D {
  id: string;
  symbol: string;
  pos: Vec3; // position in Ångström-like scene units (1 unit ~ 1.4 Å)
  role?: 'central' | 'axial' | 'equatorial' | 'terminal';
  partialCharge?: number;
}

export interface Bond3D {
  from: number; // atom index
  to: number;
  order: 1 | 2 | 3;
  polarToIndex?: number; // direction of dipole arrow (to electronegative atom)
}

export interface LonePair3D {
  originAtomIndex: number;
  dir: Vec3; // unit vector pointing outward from central atom
  role?: 'equatorial' | 'axial';
}

export interface HydrogenBridge3D {
  from: number;
  to: number;
  label?: string;
}

export interface Molecule3DStructure {
  id: string;
  formula: string;
  name: string;
  vseprClass: string;
  stericNumber: number;
  bpCount: number;
  lpCount: number;
  electronGeometry: string;
  molecularShape: string;
  hybridisationLabel: string;
  idealAngles: string;
  measuredAngles: string;
  dipoleDebye: number;
  atoms: Atom3D[];
  bonds: Bond3D[];
  lonePairs: LonePair3D[];
  hBridges?: HydrogenBridge3D[];
  repulsionNote: string;
}

export function normalizeVec3(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z);
  if (len === 0) return { x: 0, y: 0, z: 0 };
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

export function angleBetweenVectorsDeg(v1: Vec3, v2: Vec3): number {
  const n1 = normalizeVec3(v1);
  const n2 = normalizeVec3(v2);
  const dot = n1.x * n2.x + n1.y * n2.y + n1.z * n2.z;
  const clamped = Math.max(-1, Math.min(1, dot));
  return (Math.acos(clamped) * 180) / Math.PI;
}

const SQRT3 = Math.sqrt(3);
const SQRT2 = Math.sqrt(2);
const INV_SQRT3 = 1 / SQRT3;

// Ideal tetrahedral vertices normalized onto unit sphere (exact cos⁻¹(-1/3) = 109.4712° between any two!)
const TET_VERTS: Vec3[] = [
  normalizeVec3({ x: 0, y: 1, z: 0 }),
  normalizeVec3({ x: (2 * SQRT2) / 3, y: -1 / 3, z: 0 }),
  normalizeVec3({ x: -SQRT2 / 3, y: -1 / 3, z: Math.sqrt(2 / 3) }),
  normalizeVec3({ x: -SQRT2 / 3, y: -1 / 3, z: -Math.sqrt(2 / 3) }),
];

function scaleVec(v: Vec3, s: number): Vec3 {
  return { x: v.x * s, y: v.y * s, z: v.z * s };
}

export const VSEPR_3D_STRUCTURES: Molecule3DStructure[] = [
  {
    id: 'CO2',
    formula: 'CO₂',
    name: 'Carbon dioxide (AB₂)',
    vseprClass: 'AB₂',
    stericNumber: 2,
    bpCount: 2,
    lpCount: 0,
    electronGeometry: 'Linear',
    molecularShape: 'Linear',
    hybridisationLabel: 'sp',
    idealAngles: '180°',
    measuredAngles: '180.0°',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'C', symbol: 'C', pos: { x: 0, y: 0, z: 0 }, role: 'central', partialCharge: 0.7 },
      { id: 'O1', symbol: 'O', pos: { x: -1.45, y: 0, z: 0 }, role: 'terminal', partialCharge: -0.35 },
      { id: 'O2', symbol: 'O', pos: { x: 1.45, y: 0, z: 0 }, role: 'terminal', partialCharge: -0.35 },
    ],
    bonds: [
      { from: 0, to: 1, order: 2, polarToIndex: 1 },
      { from: 0, to: 2, order: 2, polarToIndex: 2 },
    ],
    lonePairs: [],
    repulsionNote: 'Two electron domains maximize separation at 180°.',
  },
  {
    id: 'BF3',
    formula: 'BF₃',
    name: 'Boron trifluoride (AB₃)',
    vseprClass: 'AB₃',
    stericNumber: 3,
    bpCount: 3,
    lpCount: 0,
    electronGeometry: 'Trigonal planar',
    molecularShape: 'Trigonal planar',
    hybridisationLabel: 'sp²',
    idealAngles: '120°',
    measuredAngles: '120.0°',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'B', symbol: 'B', pos: { x: 0, y: 0, z: 0 }, role: 'central', partialCharge: 0.9 },
      { id: 'F1', symbol: 'F', pos: { x: 0, y: 1.4, z: 0 }, role: 'terminal', partialCharge: -0.3 },
      { id: 'F2', symbol: 'F', pos: { x: -1.4 * (SQRT3 / 2), y: -0.7, z: 0 }, role: 'terminal', partialCharge: -0.3 },
      { id: 'F3', symbol: 'F', pos: { x: 1.4 * (SQRT3 / 2), y: -0.7, z: 0 }, role: 'terminal', partialCharge: -0.3 },
    ],
    bonds: [
      { from: 0, to: 1, order: 1, polarToIndex: 1 },
      { from: 0, to: 2, order: 1, polarToIndex: 2 },
      { from: 0, to: 3, order: 1, polarToIndex: 3 },
    ],
    lonePairs: [],
    repulsionNote: 'All three B–F domains lie coplanar at 120°.',
  },
  {
    id: 'SO2',
    formula: 'SO₂',
    name: 'Sulfur dioxide (AB₂E)',
    vseprClass: 'AB₂E',
    stericNumber: 3,
    bpCount: 2,
    lpCount: 1,
    electronGeometry: 'Trigonal planar',
    molecularShape: 'Bent (Angular)',
    hybridisationLabel: 'sp²',
    idealAngles: '120°',
    measuredAngles: '119.5°',
    dipoleDebye: 1.63,
    atoms: [
      { id: 'S', symbol: 'S', pos: { x: 0, y: 0.15, z: 0 }, role: 'central', partialCharge: 0.5 },
      { id: 'O1', symbol: 'O', pos: { x: -1.24, y: -0.58, z: 0 }, role: 'terminal', partialCharge: -0.25 },
      { id: 'O2', symbol: 'O', pos: { x: 1.24, y: -0.58, z: 0 }, role: 'terminal', partialCharge: -0.25 },
    ],
    bonds: [
      { from: 0, to: 1, order: 2, polarToIndex: 1 },
      { from: 0, to: 2, order: 2, polarToIndex: 2 },
    ],
    lonePairs: [{ originAtomIndex: 0, dir: { x: 0, y: 1, z: 0 } }],
    repulsionNote: '1 lone pair on S compresses O–S–O slightly below 120° (119.5°).',
  },
  {
    id: 'CH4',
    formula: 'CH₄',
    name: 'Methane (AB₄)',
    vseprClass: 'AB₄',
    stericNumber: 4,
    bpCount: 4,
    lpCount: 0,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Tetrahedral',
    hybridisationLabel: 'sp³',
    idealAngles: '109.47° (109°28′)',
    measuredAngles: '109.5°',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'C', symbol: 'C', pos: { x: 0, y: 0, z: 0 }, role: 'central' },
      { id: 'H1', symbol: 'H', pos: scaleVec(TET_VERTS[0], 1.38) },
      { id: 'H2', symbol: 'H', pos: scaleVec(TET_VERTS[1], 1.38) },
      { id: 'H3', symbol: 'H', pos: scaleVec(TET_VERTS[2], 1.38) },
      { id: 'H4', symbol: 'H', pos: scaleVec(TET_VERTS[3], 1.38) },
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
      { from: 0, to: 4, order: 1 },
    ],
    lonePairs: [],
    repulsionNote: 'Ideal tetrahedron: every H–C–H angle is cos⁻¹(-1/3) = 109.47°.',
  },
  {
    id: 'NH3',
    formula: 'NH₃',
    name: 'Ammonia (AB₃E)',
    vseprClass: 'AB₃E',
    stericNumber: 4,
    bpCount: 3,
    lpCount: 1,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Trigonal pyramidal',
    hybridisationLabel: 'sp³',
    idealAngles: '109.5°',
    measuredAngles: '107.0°',
    dipoleDebye: 1.47,
    atoms: [
      { id: 'N', symbol: 'N', pos: { x: 0, y: 0.25, z: 0 }, role: 'central', partialCharge: -0.6 },
      { id: 'H1', symbol: 'H', pos: { x: 1.18, y: -0.15, z: 0 }, partialCharge: 0.2 },
      { id: 'H2', symbol: 'H', pos: { x: -0.59, y: -0.15, z: 1.02 }, partialCharge: 0.2 },
      { id: 'H3', symbol: 'H', pos: { x: -0.59, y: -0.15, z: -1.02 }, partialCharge: 0.2 },
    ],
    bonds: [
      { from: 0, to: 1, order: 1, polarToIndex: 0 },
      { from: 0, to: 2, order: 1, polarToIndex: 0 },
      { from: 0, to: 3, order: 1, polarToIndex: 0 },
    ],
    lonePairs: [{ originAtomIndex: 0, dir: { x: 0, y: 1, z: 0 } }],
    repulsionNote: 'One lone pair compresses H–N–H from 109.5° down to 107.0°.',
  },
  {
    id: 'H2O',
    formula: 'H₂O',
    name: 'Water (AB₂E₂)',
    vseprClass: 'AB₂E₂',
    stericNumber: 4,
    bpCount: 2,
    lpCount: 2,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Bent (V-shaped)',
    hybridisationLabel: 'sp³',
    idealAngles: '109.5°',
    measuredAngles: '104.5°',
    dipoleDebye: 1.85,
    atoms: [
      { id: 'O', symbol: 'O', pos: { x: 0, y: 0.22, z: 0 }, role: 'central', partialCharge: -0.7 },
      { id: 'H1', symbol: 'H', pos: { x: -0.98, y: -0.55, z: 0 }, partialCharge: 0.35 },
      { id: 'H2', symbol: 'H', pos: { x: 0.98, y: -0.55, z: 0 }, partialCharge: 0.35 },
    ],
    bonds: [
      { from: 0, to: 1, order: 1, polarToIndex: 0 },
      { from: 0, to: 2, order: 1, polarToIndex: 0 },
    ],
    lonePairs: [
      { originAtomIndex: 0, dir: normalizeVec3({ x: 0, y: 0.55, z: 0.83 }) },
      { originAtomIndex: 0, dir: normalizeVec3({ x: 0, y: 0.55, z: -0.83 }) },
    ],
    repulsionNote: 'Two lone pairs (lp–lp > lp–bp > bp–bp) squeeze H–O–H further down to 104.5°.',
  },
  {
    id: 'PCl5',
    formula: 'PCl₅',
    name: 'Phosphorus pentachloride (AB₅)',
    vseprClass: 'AB₅',
    stericNumber: 5,
    bpCount: 5,
    lpCount: 0,
    electronGeometry: 'Trigonal bipyramidal',
    molecularShape: 'Trigonal bipyramidal',
    hybridisationLabel: 'sp³d (textbook label; 3c-4e axial)',
    idealAngles: '90° (ax–eq), 120° (eq–eq), 180° (ax–ax)',
    measuredAngles: '90.0°, 120.0°, 180.0° (axial 219 pm > eq 204 pm)',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'P', symbol: 'P', pos: { x: 0, y: 0, z: 0 }, role: 'central' },
      { id: 'Cl_ax1', symbol: 'Cl', pos: { x: 0, y: 1.62, z: 0 }, role: 'axial' },
      { id: 'Cl_ax2', symbol: 'Cl', pos: { x: 0, y: -1.62, z: 0 }, role: 'axial' },
      { id: 'Cl_eq1', symbol: 'Cl', pos: { x: 1.46, y: 0, z: 0 }, role: 'equatorial' },
      { id: 'Cl_eq2', symbol: 'Cl', pos: { x: -0.73, y: 0, z: 1.264 }, role: 'equatorial' },
      { id: 'Cl_eq3', symbol: 'Cl', pos: { x: -0.73, y: 0, z: -1.264 }, role: 'equatorial' },
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
      { from: 0, to: 4, order: 1 },
      { from: 0, to: 5, order: 1 },
    ],
    lonePairs: [],
    repulsionNote:
      'Axial positions experience three 90° repulsions (longer 219 pm bonds); equatorial positions have only two 90° neighbors (204 pm).',
  },
  {
    id: 'SF4',
    formula: 'SF₄',
    name: 'Sulfur tetrafluoride (AB₄E)',
    vseprClass: 'AB₄E',
    stericNumber: 5,
    bpCount: 4,
    lpCount: 1,
    electronGeometry: 'Trigonal bipyramidal',
    molecularShape: 'Seesaw',
    hybridisationLabel: 'sp³d',
    idealAngles: '90°, 120°, 180°',
    measuredAngles: '173° (ax–S–ax), 101.6° (eq–S–eq)',
    dipoleDebye: 0.63,
    atoms: [
      { id: 'S', symbol: 'S', pos: { x: 0, y: 0, z: 0 }, role: 'central' },
      { id: 'F_ax1', symbol: 'F', pos: { x: -0.1, y: 1.54, z: 0 }, role: 'axial' },
      { id: 'F_ax2', symbol: 'F', pos: { x: -0.1, y: -1.54, z: 0 }, role: 'axial' },
      { id: 'F_eq1', symbol: 'F', pos: { x: -0.88, y: 0, z: 1.12 }, role: 'equatorial' },
      { id: 'F_eq2', symbol: 'F', pos: { x: -0.88, y: 0, z: -1.12 }, role: 'equatorial' },
    ],
    bonds: [
      { from: 0, to: 1, order: 1, polarToIndex: 1 },
      { from: 0, to: 2, order: 1, polarToIndex: 2 },
      { from: 0, to: 3, order: 1, polarToIndex: 3 },
      { from: 0, to: 4, order: 1, polarToIndex: 4 },
    ],
    lonePairs: [{ originAtomIndex: 0, dir: { x: 1, y: 0, z: 0 }, role: 'equatorial' }],
    repulsionNote: 'Lone pair ALWAYS chooses the spacious equatorial site in TBP (only 2 ninety-degree clashes instead of 3).',
  },
  {
    id: 'ClF3',
    formula: 'ClF₃',
    name: 'Chlorine trifluoride (AB₃E₂)',
    vseprClass: 'AB₃E₂',
    stericNumber: 5,
    bpCount: 3,
    lpCount: 2,
    electronGeometry: 'Trigonal bipyramidal',
    molecularShape: 'T-shaped',
    hybridisationLabel: 'sp³d',
    idealAngles: '90°, 180°',
    measuredAngles: '87.5° (bent-T)',
    dipoleDebye: 0.56,
    atoms: [
      { id: 'Cl', symbol: 'Cl', pos: { x: 0, y: 0, z: 0 }, role: 'central' },
      { id: 'F_ax1', symbol: 'F', pos: { x: -0.07, y: 1.54, z: 0 }, role: 'axial' },
      { id: 'F_ax2', symbol: 'F', pos: { x: -0.07, y: -1.54, z: 0 }, role: 'axial' },
      { id: 'F_eq', symbol: 'F', pos: { x: -1.42, y: 0, z: 0 }, role: 'equatorial' },
    ],
    bonds: [
      { from: 0, to: 1, order: 1, polarToIndex: 1 },
      { from: 0, to: 2, order: 1, polarToIndex: 2 },
      { from: 0, to: 3, order: 1, polarToIndex: 3 },
    ],
    lonePairs: [
      { originAtomIndex: 0, dir: normalizeVec3({ x: 0.5, y: 0, z: 0.866 }), role: 'equatorial' },
      { originAtomIndex: 0, dir: normalizeVec3({ x: 0.5, y: 0, z: -0.866 }), role: 'equatorial' },
    ],
    repulsionNote: 'Both lone pairs occupy equatorial sites; they tilt the axial F–Cl–F spine inward to 175° (87.5° F_ax–Cl–F_eq).',
  },
  {
    id: 'XeF2',
    formula: 'XeF₂',
    name: 'Xenon difluoride (AB₂E₃)',
    vseprClass: 'AB₂E₃',
    stericNumber: 5,
    bpCount: 2,
    lpCount: 3,
    electronGeometry: 'Trigonal bipyramidal',
    molecularShape: 'Linear',
    hybridisationLabel: 'sp³d',
    idealAngles: '180°',
    measuredAngles: '180.0°',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'Xe', symbol: 'Xe', pos: { x: 0, y: 0, z: 0 }, role: 'central' },
      { id: 'F_ax1', symbol: 'F', pos: { x: 0, y: 1.6, z: 0 }, role: 'axial' },
      { id: 'F_ax2', symbol: 'F', pos: { x: 0, y: -1.6, z: 0 }, role: 'axial' },
    ],
    bonds: [
      { from: 0, to: 1, order: 1, polarToIndex: 1 },
      { from: 0, to: 2, order: 1, polarToIndex: 2 },
    ],
    lonePairs: [
      { originAtomIndex: 0, dir: { x: 1, y: 0, z: 0 }, role: 'equatorial' },
      { originAtomIndex: 0, dir: normalizeVec3({ x: -0.5, y: 0, z: 0.866 }), role: 'equatorial' },
      { originAtomIndex: 0, dir: normalizeVec3({ x: -0.5, y: 0, z: -0.866 }), role: 'equatorial' },
    ],
    repulsionNote: 'Three lone pairs occupy the entire equatorial triangle, leaving the two fluorines 180° linear -> μ = 0.',
  },
  {
    id: 'SF6',
    formula: 'SF₆',
    name: 'Sulfur hexafluoride (AB₆)',
    vseprClass: 'AB₆',
    stericNumber: 6,
    bpCount: 6,
    lpCount: 0,
    electronGeometry: 'Octahedral',
    molecularShape: 'Octahedral',
    hybridisationLabel: 'sp³d² (textbook label; polar 3c-4e)',
    idealAngles: '90°, 180°',
    measuredAngles: '90.0°, 180.0° (all 6 bonds equal at 156 pm)',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'S', symbol: 'S', pos: { x: 0, y: 0, z: 0 }, role: 'central' },
      { id: 'F1', symbol: 'F', pos: { x: 0, y: 1.5, z: 0 } },
      { id: 'F2', symbol: 'F', pos: { x: 0, y: -1.5, z: 0 } },
      { id: 'F3', symbol: 'F', pos: { x: 1.5, y: 0, z: 0 } },
      { id: 'F4', symbol: 'F', pos: { x: -1.5, y: 0, z: 0 } },
      { id: 'F5', symbol: 'F', pos: { x: 0, y: 0, z: 1.5 } },
      { id: 'F6', symbol: 'F', pos: { x: 0, y: 0, z: -1.5 } },
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
      { from: 0, to: 4, order: 1 },
      { from: 0, to: 5, order: 1 },
      { from: 0, to: 6, order: 1 },
    ],
    lonePairs: [],
    repulsionNote: 'All 6 octahedral positions are geometrically equivalent with 90° adjacent and 180° opposite angles.',
  },
  {
    id: 'BrF5',
    formula: 'BrF₅',
    name: 'Bromine pentafluoride (AB₅E)',
    vseprClass: 'AB₅E',
    stericNumber: 6,
    bpCount: 5,
    lpCount: 1,
    electronGeometry: 'Octahedral',
    molecularShape: 'Square pyramidal',
    hybridisationLabel: 'sp³d²',
    idealAngles: '90°, 180°',
    measuredAngles: '84.8° (F_ax–Br–F_eq)',
    dipoleDebye: 1.51,
    atoms: [
      { id: 'Br', symbol: 'Br', pos: { x: 0, y: 0, z: 0 }, role: 'central' },
      { id: 'F_ap', symbol: 'F', pos: { x: 0, y: 1.5, z: 0 }, role: 'axial' },
      { id: 'F_b1', symbol: 'F', pos: { x: 1.48, y: 0.14, z: 0 }, role: 'equatorial' },
      { id: 'F_b2', symbol: 'F', pos: { x: -1.48, y: 0.14, z: 0 }, role: 'equatorial' },
      { id: 'F_b3', symbol: 'F', pos: { x: 0, y: 0.14, z: 1.48 }, role: 'equatorial' },
      { id: 'F_b4', symbol: 'F', pos: { x: 0, y: 0.14, z: -1.48 }, role: 'equatorial' },
    ],
    bonds: [
      { from: 0, to: 1, order: 1, polarToIndex: 1 },
      { from: 0, to: 2, order: 1, polarToIndex: 2 },
      { from: 0, to: 3, order: 1, polarToIndex: 3 },
      { from: 0, to: 4, order: 1, polarToIndex: 4 },
      { from: 0, to: 5, order: 1, polarToIndex: 5 },
    ],
    lonePairs: [{ originAtomIndex: 0, dir: { x: 0, y: -1, z: 0 } }],
    repulsionNote: 'Bottom lone pair pushes the 4 basal fluorines slightly upward above the Br plane (~84.8°).',
  },
  {
    id: 'XeF4',
    formula: 'XeF₄',
    name: 'Xenon tetrafluoride (AB₄E₂)',
    vseprClass: 'AB₄E₂',
    stericNumber: 6,
    bpCount: 4,
    lpCount: 2,
    electronGeometry: 'Octahedral',
    molecularShape: 'Square planar',
    hybridisationLabel: 'sp³d²',
    idealAngles: '90°, 180°',
    measuredAngles: '90.0°, 180.0°',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'Xe', symbol: 'Xe', pos: { x: 0, y: 0, z: 0 }, role: 'central' },
      { id: 'F1', symbol: 'F', pos: { x: 1.5, y: 0, z: 0 } },
      { id: 'F2', symbol: 'F', pos: { x: -1.5, y: 0, z: 0 } },
      { id: 'F3', symbol: 'F', pos: { x: 0, y: 0, z: 1.5 } },
      { id: 'F4', symbol: 'F', pos: { x: 0, y: 0, z: -1.5 } },
    ],
    bonds: [
      { from: 0, to: 1, order: 1, polarToIndex: 1 },
      { from: 0, to: 2, order: 1, polarToIndex: 2 },
      { from: 0, to: 3, order: 1, polarToIndex: 3 },
      { from: 0, to: 4, order: 1, polarToIndex: 4 },
    ],
    lonePairs: [
      { originAtomIndex: 0, dir: { x: 0, y: 1, z: 0 } },
      { originAtomIndex: 0, dir: { x: 0, y: -1, z: 0 } },
    ],
    repulsionNote: 'Two lone pairs sit trans (180° apart) to eliminate 90° lp–lp repulsion, leaving a flat square planar XeF₄ (μ = 0).',
  },
];

// Additional 3D structures for hydrocarbons (Module 12) and H-bonding (Module 14)
export const HYDROCARBON_3D_STRUCTURES: Record<'ethane' | 'ethene' | 'ethyne', Molecule3DStructure> = {
  ethane: {
    id: 'C2H6',
    formula: 'C₂H₆',
    name: 'Ethane (sp³–sp³)',
    vseprClass: 'sp³ tetrahedral carbons',
    stericNumber: 4,
    bpCount: 4,
    lpCount: 0,
    electronGeometry: 'Tetrahedral at each C',
    molecularShape: 'Staggered 3D conformation',
    hybridisationLabel: 'sp³',
    idealAngles: '109.5°',
    measuredAngles: '109.5° (C–C = 154 pm)',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'C1', symbol: 'C', pos: { x: -0.77, y: 0, z: 0 } },
      { id: 'C2', symbol: 'C', pos: { x: 0.77, y: 0, z: 0 } },
      { id: 'H1', symbol: 'H', pos: { x: -1.16, y: 1.03, z: 0 } },
      { id: 'H2', symbol: 'H', pos: { x: -1.16, y: -0.51, z: 0.89 } },
      { id: 'H3', symbol: 'H', pos: { x: -1.16, y: -0.51, z: -0.89 } },
      { id: 'H4', symbol: 'H', pos: { x: 1.16, y: -1.03, z: 0 } },
      { id: 'H5', symbol: 'H', pos: { x: 1.16, y: 0.51, z: 0.89 } },
      { id: 'H6', symbol: 'H', pos: { x: 1.16, y: 0.51, z: -0.89 } },
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
      { from: 0, to: 4, order: 1 },
      { from: 1, to: 5, order: 1 },
      { from: 1, to: 6, order: 1 },
      { from: 1, to: 7, order: 1 },
    ],
    lonePairs: [],
    repulsionNote: '7 σ bonds, 0 π bonds. Cylindrically symmetric C–C σ bond permits nearly free rotation.',
  },
  ethene: {
    id: 'C2H4',
    formula: 'C₂H₄',
    name: 'Ethene (sp²=sp²)',
    vseprClass: 'sp² trigonal carbons',
    stericNumber: 3,
    bpCount: 3,
    lpCount: 0,
    electronGeometry: 'Trigonal planar at each C',
    molecularShape: 'Coplanar molecule',
    hybridisationLabel: 'sp²',
    idealAngles: '120°',
    measuredAngles: '121.3° (H–C=C), 117.4° (H–C–H), C=C = 134 pm',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'C1', symbol: 'C', pos: { x: -0.67, y: 0, z: 0 } },
      { id: 'C2', symbol: 'C', pos: { x: 0.67, y: 0, z: 0 } },
      { id: 'H1', symbol: 'H', pos: { x: -1.24, y: 0.93, z: 0 } },
      { id: 'H2', symbol: 'H', pos: { x: -1.24, y: -0.93, z: 0 } },
      { id: 'H3', symbol: 'H', pos: { x: 1.24, y: 0.93, z: 0 } },
      { id: 'H4', symbol: 'H', pos: { x: 1.24, y: -0.93, z: 0 } },
    ],
    bonds: [
      { from: 0, to: 1, order: 2 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
      { from: 1, to: 4, order: 1 },
      { from: 1, to: 5, order: 1 },
    ],
    lonePairs: [],
    repulsionNote: '5 σ bonds + 1 π bond. Unhybridized perpendicular 2p orbitals lock the molecule planar.',
  },
  ethyne: {
    id: 'C2H2',
    formula: 'C₂H₂',
    name: 'Ethyne (sp≡sp)',
    vseprClass: 'sp linear carbons',
    stericNumber: 2,
    bpCount: 2,
    lpCount: 0,
    electronGeometry: 'Linear at each C',
    molecularShape: 'Linear molecule',
    hybridisationLabel: 'sp',
    idealAngles: '180°',
    measuredAngles: '180.0° (C≡C = 120 pm)',
    dipoleDebye: 0.0,
    atoms: [
      { id: 'H1', symbol: 'H', pos: { x: -1.66, y: 0, z: 0 } },
      { id: 'C1', symbol: 'C', pos: { x: -0.6, y: 0, z: 0 } },
      { id: 'C2', symbol: 'C', pos: { x: 0.6, y: 0, z: 0 } },
      { id: 'H2', symbol: 'H', pos: { x: 1.66, y: 0, z: 0 } },
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 1, to: 2, order: 3 },
      { from: 2, to: 3, order: 1 },
    ],
    lonePairs: [],
    repulsionNote: '3 σ bonds + 2 orthogonal π bonds (50% s-character -> shortest, most electronegative C–H carbon).',
  },
};

// ─── 6. HYBRIDISATION & SIGMA/PI BOND COUNTERS ──────────────────────────────────
export type HybridType = 'sp' | 'sp2' | 'sp3' | 'sp3d' | 'sp3d2';

export interface HybridComposition {
  type: HybridType;
  label: string;
  stericNumber: number;
  sPercent: number;
  pPercent: number;
  dPercent: number;
  idealAngle: string;
  geometry: string;
  modernNote: string;
}

export function getHybridComposition(type: HybridType): HybridComposition {
  switch (type) {
    case 'sp':
      return {
        type,
        label: 'sp',
        stericNumber: 2,
        sPercent: 50,
        pPercent: 50,
        dPercent: 0,
        idealAngle: '180°',
        geometry: 'Linear',
        modernNote: 'Maximum s-character (50%) draws bonding e⁻ closest to the nucleus -> highest effective EN & shortest bonds.',
      };
    case 'sp2':
      return {
        type,
        label: 'sp²',
        stericNumber: 3,
        sPercent: 100 / 3,
        pPercent: 200 / 3,
        dPercent: 0,
        idealAngle: '120°',
        geometry: 'Trigonal planar',
        modernNote: '33.3% s, 66.7% p in-plane; 1 unhybridized p orbital remains perpendicular for π overlap.',
      };
    case 'sp3':
      return {
        type,
        label: 'sp³',
        stericNumber: 4,
        sPercent: 25,
        pPercent: 75,
        dPercent: 0,
        idealAngle: '109.5° (109°28′)',
        geometry: 'Tetrahedral',
        modernNote: '25% s, 75% p yields 4 equivalent tetrahedral lobes maximizing spatial separation.',
      };
    case 'sp3d':
      return {
        type,
        label: 'sp³d (5 steric domains)',
        stericNumber: 5,
        sPercent: 20,
        pPercent: 60,
        dPercent: 20,
        idealAngle: '90° & 120°',
        geometry: 'Trigonal bipyramidal',
        modernNote: 'Textbook steric label (1s+3p+1d). Modern MO theory explains axial PCl₅/SF₄ via 3-center 4-electron bonding without major 3d promotion.',
      };
    case 'sp3d2':
      return {
        type,
        label: 'sp³d² (6 steric domains)',
        stericNumber: 6,
        sPercent: 100 / 6,
        pPercent: 50,
        dPercent: 100 / 3,
        idealAngle: '90° & 180°',
        geometry: 'Octahedral',
        modernNote: 'Textbook steric label (1s+3p+2d). Modern quantum chemistry shows polar S–F ionic + 3c-4e MO contributions dominate.',
      };
  }
}

export interface SigmaPiEntry {
  id: string;
  formula: string;
  name: string;
  sigmaCount: number;
  piCount: number;
  hybridSummary: string;
}

export const LOCALIZED_SIGMA_PI_DB: SigmaPiEntry[] = [
  { id: 'H2', formula: 'H₂', name: 'Dihydrogen', sigmaCount: 1, piCount: 0, hybridSummary: '1s–1s σ' },
  { id: 'N2', formula: 'N₂', name: 'Dinitrogen', sigmaCount: 1, piCount: 2, hybridSummary: 'sp–sp σ + two pπ–pπ' },
  { id: 'O2', formula: 'O₂', name: 'Dioxygen', sigmaCount: 1, piCount: 1, hybridSummary: '1σ + 1π (MOT explains unpaired e⁻)' },
  { id: 'CO2', formula: 'CO₂', name: 'Carbon dioxide', sigmaCount: 2, piCount: 2, hybridSummary: 'C is sp; each O is sp²' },
  { id: 'C2H6', formula: 'C₂H₆', name: 'Ethane', sigmaCount: 7, piCount: 0, hybridSummary: 'Both C are sp³' },
  { id: 'C2H4', formula: 'C₂H₄', name: 'Ethene', sigmaCount: 5, piCount: 1, hybridSummary: 'Both C are sp²' },
  { id: 'C2H2', formula: 'C₂H₂', name: 'Ethyne', sigmaCount: 3, piCount: 2, hybridSummary: 'Both C are sp' },
  { id: 'HCN', formula: 'HCN', name: 'Hydrogen cyanide', sigmaCount: 2, piCount: 2, hybridSummary: 'C and N are sp' },
  { id: 'C6H6', formula: 'C₆H₆', name: 'Benzene', sigmaCount: 12, piCount: 3, hybridSummary: 'All 6 C atoms are sp²' },
];

// ─── 7. MOLECULAR ORBITAL THEORY (MOT) SOLVER ───────────────────────────────────
export type MOOrderingKind = 'sigma-2p-below-pi' | 'pi-2p-below-sigma';

export interface MOOrbitalSlot {
  id: string;
  label: string;
  isBonding: boolean;
  capacity: 2;
  energyRank: number;
  pairGroup: string; // degenerate pair id if degenerate
}

export interface MODiagramOccupancy {
  speciesId: string;
  formula: string;
  name: string;
  totalValenceElectrons: number;
  ordering: MOOrderingKind;
  slotElectrons: Record<string, number>;
  bondingElectrons: number;
  antibondingElectrons: number;
  bondOrder: number;
  unpairedElectrons: number;
  magnetism: 'Paramagnetic' | 'Diamagnetic';
  configString: string;
  isGroundStateValid: boolean;
  diagnosticNote: string;
}

export function getMOOrbitalSlots(ordering: MOOrderingKind, useSecondShell = true): MOOrbitalSlot[] {
  if (!useSecondShell) {
    // 1s shell only: H2, H2+, He2, He2+
    return [
      { id: 'sigma1s', label: 'σ1s', isBonding: true, capacity: 2, energyRank: 1, pairGroup: 's1' },
      { id: 'sigma*1s', label: 'σ*1s', isBonding: false, capacity: 2, energyRank: 2, pairGroup: 's1*' },
    ];
  }
  if (ordering === 'pi-2p-below-sigma') {
    // Z <= 7: Li2 .. N2 (includes B2, C2, N2, N2+, CO, NO+ if applicable; note NO/O2 use Z>=8)
    return [
      { id: 'sigma2s', label: 'σ2s', isBonding: true, capacity: 2, energyRank: 1, pairGroup: 's2' },
      { id: 'sigma*2s', label: 'σ*2s', isBonding: false, capacity: 2, energyRank: 2, pairGroup: 's2*' },
      { id: 'pi2px', label: 'π2px', isBonding: true, capacity: 2, energyRank: 3, pairGroup: 'pi2p' },
      { id: 'pi2py', label: 'π2py', isBonding: true, capacity: 2, energyRank: 3, pairGroup: 'pi2p' },
      { id: 'sigma2pz', label: 'σ2pz', isBonding: true, capacity: 2, energyRank: 4, pairGroup: 'sig2p' },
      { id: 'pi*2px', label: 'π*2px', isBonding: false, capacity: 2, energyRank: 5, pairGroup: 'pi2p*' },
      { id: 'pi*2py', label: 'π*2py', isBonding: false, capacity: 2, energyRank: 5, pairGroup: 'pi2p*' },
      { id: 'sigma*2pz', label: 'σ*2pz', isBonding: false, capacity: 2, energyRank: 6, pairGroup: 'sig2p*' },
    ];
  }
  // Z >= 8: O2, O2+, O2-, O2^2-, F2, Ne2
  return [
    { id: 'sigma2s', label: 'σ2s', isBonding: true, capacity: 2, energyRank: 1, pairGroup: 's2' },
    { id: 'sigma*2s', label: 'σ*2s', isBonding: false, capacity: 2, energyRank: 2, pairGroup: 's2*' },
    { id: 'sigma2pz', label: 'σ2pz', isBonding: true, capacity: 2, energyRank: 3, pairGroup: 'sig2p' },
    { id: 'pi2px', label: 'π2px', isBonding: true, capacity: 2, energyRank: 4, pairGroup: 'pi2p' },
    { id: 'pi2py', label: 'π2py', isBonding: true, capacity: 2, energyRank: 4, pairGroup: 'pi2p' },
    { id: 'pi*2px', label: 'π*2px', isBonding: false, capacity: 2, energyRank: 5, pairGroup: 'pi2p*' },
    { id: 'pi*2py', label: 'π*2py', isBonding: false, capacity: 2, energyRank: 5, pairGroup: 'pi2p*' },
    { id: 'sigma*2pz', label: 'σ*2pz', isBonding: false, capacity: 2, energyRank: 6, pairGroup: 'sig2p*' },
  ];
}

export function fillMOGroundState(
  totalValenceElectrons: number,
  ordering: MOOrderingKind,
  useSecondShell = true
): Record<string, number> {
  const slots = getMOOrbitalSlots(ordering, useSecondShell);
  const counts: Record<string, number> = {};
  for (const s of slots) counts[s.id] = 0;

  let rem = totalValenceElectrons;
  // Group consecutive slots sharing same energyRank to enforce Hund's rule across degenerate π / π* orbitals
  let i = 0;
  while (i < slots.length && rem > 0) {
    const rank = slots[i].energyRank;
    const degGroup: MOOrbitalSlot[] = [];
    while (i < slots.length && slots[i].energyRank === rank) {
      degGroup.push(slots[i]);
      i++;
    }
    // Pass 1: 1 electron per degenerate orbital (parallel spin)
    for (const slot of degGroup) {
      if (rem > 0) {
        counts[slot.id] += 1;
        rem -= 1;
      }
    }
    // Pass 2: pair electrons in degenerate orbitals
    for (const slot of degGroup) {
      if (rem > 0) {
        counts[slot.id] += 1;
        rem -= 1;
      }
    }
  }
  return counts;
}

export function evaluateMOConfiguration(
  slotElectrons: Record<string, number>,
  ordering: MOOrderingKind,
  useSecondShell = true,
  speciesMeta?: { id: string; formula: string; name: string }
): MODiagramOccupancy {
  const slots = getMOOrbitalSlots(ordering, useSecondShell);
  let nb = 0;
  let na = 0;
  let unpaired = 0;
  let total = 0;
  let pauliViolation = false;
  let excitedState = false;

  const expected = fillMOGroundState(
    slots.reduce((acc, s) => acc + Math.max(0, slotElectrons[s.id] ?? 0), 0),
    ordering,
    useSecondShell
  );

  const parts: string[] = [];
  for (const slot of slots) {
    const n = slotElectrons[slot.id] ?? 0;
    if (n < 0 || n > slot.capacity) pauliViolation = true;
    total += n;
    if (slot.isBonding) nb += n;
    else na += n;
    if (n === 1) unpaired += 1;
    if (n > 0) parts.push(`${slot.label}^${n}`);
    if (n !== expected[slot.id]) excitedState = true;
  }

  // Also detect Hund's violation specifically: degenerate level with 2 in one and 0 in sibling
  let hundViolation = false;
  for (let i = 0; i < slots.length; i++) {
    const rank = slots[i].energyRank;
    const group = slots.filter((s) => s.energyRank === rank);
    const vals = group.map((g) => slotElectrons[g.id] ?? 0);
    if (vals.includes(2) && vals.includes(0)) hundViolation = true;
  }

  const bondOrder = (nb - na) / 2;
  const magnetism: 'Paramagnetic' | 'Diamagnetic' =
    unpaired > 0 ? 'Paramagnetic' : 'Diamagnetic';

  let diagnosticNote = `Nb = ${nb}, Na = ${na} -> Bond Order = (${nb} - ${na})/2 = ${bondOrder.toFixed(1).replace(/\.0$/, '')}. `;
  if (pauliViolation) {
    diagnosticNote += 'Pauli violation: an MO holds > 2 or < 0 electrons.';
  } else if (hundViolation) {
    diagnosticNote += 'Hund’s rule violation: half-fill degenerate π orbitals singly before pairing.';
  } else if (excitedState) {
    diagnosticNote += 'Valid excited configuration (not lowest-energy ground state).';
  } else {
    diagnosticNote += unpaired > 0
      ? `${unpaired} unpaired electron(s) -> Paramagnetic.`
      : 'All electrons paired -> Diamagnetic.';
  }

  return {
    speciesId: speciesMeta?.id ?? 'custom',
    formula: speciesMeta?.formula ?? 'Custom MO',
    name: speciesMeta?.name ?? 'Custom Occupation',
    totalValenceElectrons: total,
    ordering,
    slotElectrons: { ...slotElectrons },
    bondingElectrons: nb,
    antibondingElectrons: na,
    bondOrder,
    unpairedElectrons: unpaired,
    magnetism,
    configString: (useSecondShell ? '(KK) ' : '') + (parts.join(' ') || 'empty'),
    isGroundStateValid: !pauliViolation && !hundViolation && !excitedState,
    diagnosticNote,
  };
}

export interface MOSpeciesDef {
  id: string;
  formula: string;
  name: string;
  totalValenceElectrons: number;
  ordering: MOOrderingKind;
  useSecondShell: boolean;
  note: string;
}

export const MO_SPECIES_CATALOG: MOSpeciesDef[] = [
  { id: 'H2', formula: 'H₂', name: 'Dihydrogen', totalValenceElectrons: 2, ordering: 'pi-2p-below-sigma', useSecondShell: false, note: 'Simplest covalent MO: (σ1s)², BO = 1, diamagnetic.' },
  { id: 'H2+', formula: 'H₂⁺', name: 'Dihydrogen cation', totalValenceElectrons: 1, ordering: 'pi-2p-below-sigma', useSecondShell: false, note: '(σ1s)¹, fractional BO = 0.5, paramagnetic (1 unpaired e⁻).' },
  { id: 'He2', formula: 'He₂', name: 'Dihelium (unstable)', totalValenceElectrons: 4, ordering: 'pi-2p-below-sigma', useSecondShell: false, note: 'BO = (2-2)/2 = 0 -> does not form a stable molecule.' },
  { id: 'He2+', formula: 'He₂⁺', name: 'Dihelium cation', totalValenceElectrons: 3, ordering: 'pi-2p-below-sigma', useSecondShell: false, note: 'BO = (2-1)/2 = 0.5 -> weak transient ion, paramagnetic.' },
  { id: 'Li2', formula: 'Li₂', name: 'Dilithium', totalValenceElectrons: 2, ordering: 'pi-2p-below-sigma', useSecondShell: true, note: 'Gas-phase Li₂ exists because (σ2s)² gives BO = 1.' },
  { id: 'Be2', formula: 'Be₂', name: 'Diberyllium (unstable)', totalValenceElectrons: 4, ordering: 'pi-2p-below-sigma', useSecondShell: true, note: 'BO = (2-2)/2 = 0 -> unstable.' },
  { id: 'B2', formula: 'B₂', name: 'Diboron', totalValenceElectrons: 6, ordering: 'pi-2p-below-sigma', useSecondShell: true, note: 'Critical s–p mixing proof: π2px¹ π2py¹ makes B₂ paramagnetic with BO = 1!' },
  { id: 'C2', formula: 'C₂', name: 'Dicarbon', totalValenceElectrons: 8, ordering: 'pi-2p-below-sigma', useSecondShell: true, note: 'C₂ has BO = 2 from TWO π bonds (π2px² π2py²) and is diamagnetic!' },
  { id: 'N2', formula: 'N₂', name: 'Dinitrogen', totalValenceElectrons: 10, ordering: 'pi-2p-below-sigma', useSecondShell: true, note: 'BO = 3, triple bond, all paired (diamagnetic), 945 kJ/mol.' },
  { id: 'O2', formula: 'O₂', name: 'Dioxygen', totalValenceElectrons: 12, ordering: 'sigma-2p-below-pi', useSecondShell: true, note: 'MOT triumph: BO = 2 AND 2 unpaired electrons in π*2px¹ π*2py¹ explain paramagnetism!' },
  { id: 'O2+', formula: 'O₂⁺', name: 'Dioxygenyl cation', totalValenceElectrons: 11, ordering: 'sigma-2p-below-pi', useSecondShell: true, note: 'Removing an antibonding π* electron INCREASES BO to 2.5 and strengthens the bond!' },
  { id: 'O2-', formula: 'O₂⁻', name: 'Superoxide ion', totalValenceElectrons: 13, ordering: 'sigma-2p-below-pi', useSecondShell: true, note: 'Adding 1 e⁻ into π* drops BO to 1.5, lengthening O–O.' },
  { id: 'O2_2-', formula: 'O₂²⁻', name: 'Peroxide ion', totalValenceElectrons: 14, ordering: 'sigma-2p-below-pi', useSecondShell: true, note: 'Filled π* pairs all electrons -> BO = 1.0, diamagnetic.' },
  { id: 'F2', formula: 'F₂', name: 'Difluorine', totalValenceElectrons: 14, ordering: 'sigma-2p-below-pi', useSecondShell: true, note: 'BO = 1.0, diamagnetic.' },
  { id: 'Ne2', formula: 'Ne₂', name: 'Dineon (unstable)', totalValenceElectrons: 16, ordering: 'sigma-2p-below-pi', useSecondShell: true, note: 'BO = (8-8)/2 = 0 -> unstable.' },
];

export function solveMOSpecies(speciesId: string): MODiagramOccupancy {
  const def = MO_SPECIES_CATALOG.find((s) => s.id === speciesId);
  if (!def) throw new Error(`Unknown MO species: ${speciesId}`);
  const counts = fillMOGroundState(def.totalValenceElectrons, def.ordering, def.useSecondShell);
  return evaluateMOConfiguration(counts, def.ordering, def.useSecondShell, def);
}

// ─── 8. HYDROGEN BONDING BOILING POINT DATASET ──────────────────────────────────
export interface HydrideBoilingPoint {
  period: 2 | 3 | 4 | 5;
  formula: string;
  boilingPointK: number;
  hBonded: boolean;
}

export const HYDRIDE_BOILING_SERIES: Record<'group14' | 'group15' | 'group16' | 'group17', HydrideBoilingPoint[]> = {
  group14: [
    { period: 2, formula: 'CH₄', boilingPointK: 111.7, hBonded: false },
    { period: 3, formula: 'SiH₄', boilingPointK: 161.2, hBonded: false },
    { period: 4, formula: 'GeH₄', boilingPointK: 185.0, hBonded: false },
    { period: 5, formula: 'SnH₄', boilingPointK: 221.3, hBonded: false },
  ],
  group15: [
    { period: 2, formula: 'NH₃', boilingPointK: 239.8, hBonded: true },
    { period: 3, formula: 'PH₃', boilingPointK: 185.4, hBonded: false },
    { period: 4, formula: 'AsH₃', boilingPointK: 210.7, hBonded: false },
    { period: 5, formula: 'SbH₃', boilingPointK: 256.0, hBonded: false },
  ],
  group16: [
    { period: 2, formula: 'H₂O', boilingPointK: 373.15, hBonded: true },
    { period: 3, formula: 'H₂S', boilingPointK: 212.8, hBonded: false },
    { period: 4, formula: 'H₂Se', boilingPointK: 231.9, hBonded: false },
    { period: 5, formula: 'H₂Te', boilingPointK: 271.0, hBonded: false },
  ],
  group17: [
    { period: 2, formula: 'HF', boilingPointK: 292.7, hBonded: true },
    { period: 3, formula: 'HCl', boilingPointK: 188.1, hBonded: false },
    { period: 4, formula: 'HBr', boilingPointK: 206.8, hBonded: false },
    { period: 5, formula: 'HI', boilingPointK: 237.8, hBonded: false },
  ],
};

// ─── 9. STERIC NUMBER, COULSON ANGLE, HETERO-MO & SELF-IONIZATION HELPERS ──────
export interface StericVseprPrediction {
  valid: boolean;
  error?: string;
  stericNumber?: number;
  bondPairs?: number;
  lonePairs?: number;
  hybridLabel?: string;
  electronGeometry?: string;
  molecularShape?: string;
  idealAngle?: string;
}

const VSEPR_SHAPE_TABLE: Record<string, { eg: string; shape: string; angle: string; hyb: string }> = {
  '2-0': { hyb: 'sp', eg: 'Linear', shape: 'Linear', angle: '180°' },
  '3-0': { hyb: 'sp²', eg: 'Trigonal planar', shape: 'Trigonal planar', angle: '120°' },
  '2-1': { hyb: 'sp²', eg: 'Trigonal planar', shape: 'Bent / Angular', angle: '< 120° (~117–119°)' },
  '4-0': { hyb: 'sp³', eg: 'Tetrahedral', shape: 'Tetrahedral', angle: '109.5°' },
  '3-1': { hyb: 'sp³', eg: 'Tetrahedral', shape: 'Trigonal pyramidal', angle: '< 109.5° (~107°)' },
  '2-2': { hyb: 'sp³', eg: 'Tetrahedral', shape: 'Bent / V-shape', angle: '< 109.5° (~104.5°)' },
  '5-0': { hyb: 'sp³d', eg: 'Trigonal bipyramidal', shape: 'Trigonal bipyramidal', angle: '90° axial, 120° eq' },
  '4-1': { hyb: 'sp³d', eg: 'Trigonal bipyramidal', shape: 'Seesaw (lp equatorial)', angle: '< 90°, < 120° (~102°, 173°)' },
  '3-2': { hyb: 'sp³d', eg: 'Trigonal bipyramidal', shape: 'Bent T-shape (2 eq lp)', angle: '< 90° (~87.5°)' },
  '2-3': { hyb: 'sp³d', eg: 'Trigonal bipyramidal', shape: 'Linear (3 eq lp)', angle: '180°' },
  '6-0': { hyb: 'sp³d²', eg: 'Octahedral', shape: 'Octahedral', angle: '90° & 180°' },
  '5-1': { hyb: 'sp³d²', eg: 'Octahedral', shape: 'Square pyramidal', angle: '< 90° (~84.8°)' },
  '4-2': { hyb: 'sp³d²', eg: 'Octahedral', shape: 'Square planar', angle: '90° & 180°' },
  '7-0': { hyb: 'sp³d³', eg: 'Pentagonal bipyramidal', shape: 'Pentagonal bipyramidal', angle: '72° & 90°' },
  '6-1': { hyb: 'sp³d³', eg: 'Pentagonal bipyramidal', shape: 'Distorted / Capped octahedral', angle: 'Distorted ~90°' },
  '5-2': { hyb: 'sp³d³', eg: 'Pentagonal bipyramidal', shape: 'Pentagonal planar', angle: '72°' },
};

export function computeStericAndVsepr(
  centralValenceElectrons: number,
  monovalentCount: number,
  netCharge: number,
  totalSurroundingAtoms = monovalentCount
): StericVseprPrediction {
  const sum = centralValenceElectrons + monovalentCount - netCharge;
  if (sum < 4 || sum % 2 !== 0) {
    return { valid: false, error: 'Invalid electron parity or too few steric domains for VSEPR closed-shell formula.' };
  }
  const stericNumber = sum / 2;
  const bondPairs = totalSurroundingAtoms;
  const lonePairs = stericNumber - bondPairs;
  if (lonePairs < 0) {
    return { valid: false, error: 'Surrounding atom count exceeds computed steric number.' };
  }
  const row = VSEPR_SHAPE_TABLE[`${bondPairs}-${lonePairs}`];
  if (!row) {
    return { valid: false, error: `Unsupported VSEPR pair (${bondPairs} bp, ${lonePairs} lp).` };
  }
  return {
    valid: true,
    stericNumber,
    bondPairs,
    lonePairs,
    hybridLabel: row.hyb,
    electronGeometry: row.eg,
    molecularShape: row.shape,
    idealAngle: row.angle,
  };
}

/** Coulson relation connecting equivalent hybrid bond angle θ to fractional s-character s = cosθ / (cosθ - 1). */
export function computeCoulsonSFraction(bondAngleDeg: number): {
  valid: boolean;
  error?: string;
  sFraction?: number;
  pFraction?: number;
  sPercent?: number;
  hybridIndexN?: number;
} {
  if (!Number.isFinite(bondAngleDeg) || bondAngleDeg <= 90 || bondAngleDeg > 180) {
    return { valid: false, error: 'Equivalence formula holds for bond angles in (90°, 180°].' };
  }
  const cosTheta = Math.cos((bondAngleDeg * Math.PI) / 180);
  const sFraction = cosTheta / (cosTheta - 1);
  const pFraction = 1 - sFraction;
  const hybridIndexN = pFraction / sFraction; // sp^i
  return {
    valid: true,
    sFraction: Number(sFraction.toFixed(4)),
    pFraction: Number(pFraction.toFixed(4)),
    sPercent: Number((sFraction * 100).toFixed(1)),
    hybridIndexN: Number(hybridIndexN.toFixed(2)),
  };
}

export interface HeteroMOSummary {
  id: string;
  formula: string;
  totalElectrons: number;
  valenceElectrons: number;
  bondOrder: number;
  unpaired: number;
  magnetism: 'Paramagnetic' | 'Diamagnetic';
  note: string;
}

export const HETERO_MO_SPECIES: HeteroMOSummary[] = [
  { id: 'CO', formula: 'CO', totalElectrons: 14, valenceElectrons: 10, bondOrder: 3.0, unpaired: 0, magnetism: 'Diamagnetic', note: 'Isoelectronic with N₂ (BO = 3), strongest neutral diatomic bond (1072 kJ/mol, HOMO has slight σ* character).' },
  { id: 'CO+', formula: 'CO⁺', totalElectrons: 13, valenceElectrons: 9, bondOrder: 3.5, unpaired: 1, magnetism: 'Paramagnetic', note: 'Famous IAT anomaly: ionizing CO removes an electron from a weak C-localized σ* antibonding HOMO, INCREASING BO to ~3.5 and shortening C–O (112.8 → 111.5 pm)!' },
  { id: 'CN-', formula: 'CN⁻', totalElectrons: 14, valenceElectrons: 10, bondOrder: 3.0, unpaired: 0, magnetism: 'Diamagnetic', note: 'Isoelectronic with CO and N₂; σ₂s..π₂p⁴ σ₂p² gives BO = 3.' },
  { id: 'NO', formula: 'NO', totalElectrons: 15, valenceElectrons: 11, bondOrder: 2.5, unpaired: 1, magnetism: 'Paramagnetic', note: '11 valence electrons -> single unpaired electron in π*2p; dimerizes partly in condensed phases.' },
  { id: 'NO+', formula: 'NO⁺', totalElectrons: 14, valenceElectrons: 10, bondOrder: 3.0, unpaired: 0, magnetism: 'Diamagnetic', note: 'Loss of π* electron raises BO from 2.5 → 3.0 and sharply shortens N–O bond!' },
  { id: 'NO-', formula: 'NO⁻', totalElectrons: 16, valenceElectrons: 12, bondOrder: 2.0, unpaired: 2, magnetism: 'Paramagnetic', note: 'Isoelectronic with O₂ (2 unpaired e⁻ in π*2p, BO = 2.0).' },
];

export interface SolidSelfIonizationCase {
  id: string;
  formula: string;
  gasState: string;
  condensedState: string;
  cationPart: string;
  anionPart: string;
  reason: string;
}

export const SOLID_SELF_IONIZATION_CASES: SolidSelfIonizationCase[] = [
  { id: 'PCl5', formula: 'PCl₅', gasState: 'Trigonal bipyramidal (sp³d)', condensedState: '[PCl₄]⁺ [PCl₆]⁻', cationPart: 'PCl₄⁺: Tetrahedral (sp³)', anionPart: 'PCl₆⁻: Octahedral (sp³d²)', reason: 'Lattice energy of tetrahedral cation + octahedral anion stabilizes solid PCl₅.' },
  { id: 'PBr5', formula: 'PBr₅', gasState: 'Trigonal bipyramidal (sp³d)', condensedState: '[PBr₄]⁺ Br⁻', cationPart: 'PBr₄⁺: Tetrahedral (sp³)', anionPart: 'Br⁻ (discrete bromide!)', reason: 'Steric crowding of 6 bulky Br⁻ prevents [PBr₆]⁻ formation cleanly.' },
  { id: 'N2O5', formula: 'N₂O₅', gasState: 'Planar molecular (O₂N–O–NO₂)', condensedState: '[NO₂]⁺ [NO₃]⁻', cationPart: 'NO₂⁺ (Nitronium): Linear (sp)', anionPart: 'NO₃⁻: Trigonal planar (sp²)', reason: 'Solid forms nitronium nitrate; strong nitrating salt.' },
  { id: 'Cl2O6', formula: 'Cl₂O₆', gasState: 'Covalent dimer', condensedState: '[ClO₂]⁺ [ClO₄]⁻', cationPart: 'ClO₂⁺: Bent (sp²)', anionPart: 'ClO₄⁻: Tetrahedral (sp³)', reason: 'Disproportionates ionically in condensed crystal.' },
  { id: 'I2Cl6', formula: 'I₂Cl₆ (l/s)', gasState: 'Monomer ICl₃', condensedState: '[ICl₂]⁺ [ICl₄]⁻ / Planar dimer', cationPart: 'ICl₂⁺: Bent (sp³) in melt', anionPart: 'ICl₄⁻: Square planar (sp³d²) in melt', reason: 'Conducts electricity in molten state via self-ionization!' },
  { id: 'XeF6', formula: 'XeF₆ (s)', gasState: 'Distorted Oh (sp³d³ / 1 lp)', condensedState: '[XeF₅]⁺ F⁻ chains/tetramers', cationPart: 'XeF₅⁺: Square pyramidal (sp³d²)', anionPart: 'Bridging F⁻ fluoride ions', reason: 'Hexafluoride solid ionizes to square-pyramidal cations bridged by F⁻.' },
];
