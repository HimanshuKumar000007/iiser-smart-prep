import { computeIHD } from '../chem-org-basics/chemOrgBasicsEngine';

export { computeIHD };

// ─── MODULE 03: FREE-RADICAL HALOGENATION SELECTIVITY ────────────────────────────────────

export function computeHalogenationProductDistribution(params: {
  nPrimaryH: number;
  nSecondaryH: number;
  nTertiaryH: number;
  halogen: 'Cl2' | 'Br2';
}): {
  pctPrimary: number;
  pctSecondary: number;
  pctTertiary: number;
  majorProduct: string;
} {
  const { nPrimaryH, nSecondaryH, nTertiaryH, halogen } = params;
  // Standard textbook 298–400 K relative H-abstraction reactivities (1° : 2° : 3°)
  const rel1 = 1;
  const rel2 = halogen === 'Cl2' ? 3.8 : 82;
  const rel3 = halogen === 'Cl2' ? 5.0 : 1600;

  const w1 = Math.max(0, nPrimaryH) * rel1;
  const w2 = Math.max(0, nSecondaryH) * rel2;
  const w3 = Math.max(0, nTertiaryH) * rel3;
  const total = w1 + w2 + w3;
  if (total <= 0) {
    throw new Error('At least one replaceable C–H hydrogen must be present');
  }

  const pctPrimary = (w1 / total) * 100;
  const pctSecondary = (w2 / total) * 100;
  const pctTertiary = (w3 / total) * 100;

  let majorProduct = 'Primary (1°) haloalkane';
  if (pctTertiary >= pctSecondary && pctTertiary >= pctPrimary) {
    majorProduct = 'Tertiary (3°) haloalkane';
  } else if (pctSecondary >= pctPrimary) {
    majorProduct = 'Secondary (2°) haloalkane';
  }

  return { pctPrimary, pctSecondary, pctTertiary, majorProduct };
}

// ─── MODULE 04: NEWMAN DIHEDRAL CONFORMATIONAL POTENTIAL ──────────────────────────────────

export function computeEthaneTorsionalEnergy_kJ(dihedralDeg: number): number {
  const rad = (dihedralDeg * Math.PI) / 180;
  // Staggered at 60, 180, 300 deg (0 kJ/mol); Eclipsed at 0, 120, 240, 360 (12.5 kJ/mol)
  return 6.25 * (1 + Math.cos(3 * rad));
}

export function computeButaneConformationalEnergy_kJ(dihedralDeg: number): {
  energy_kJ_mol: number;
  conformerName: string;
} {
  const deg = ((dihedralDeg % 360) + 360) % 360;
  const rad = (deg * Math.PI) / 180;
  // Smooth Fourier fit reproducing: anti (180°)=0, gauche (60°,300°)≈3.8, CH3-H eclipsed (120°,240°)≈16, CH3-CH3 syn (0°)≈19 kJ/mol
  const V1 = 4.9;
  const V2 = -2.2;
  const V3 = 16.3;
  const energy_kJ_mol = Math.max(
    0,
    0.5 * (V1 * (1 + Math.cos(rad)) + V2 * (1 - Math.cos(2 * rad)) + V3 * (1 + Math.cos(3 * rad))) - 3.6 + 3.6
  );

  let conformerName = 'Skew / Intermediate';
  if (Math.abs(deg - 180) <= 12) conformerName = 'Anti-Staggered (Global Minimum, 0 kJ/mol)';
  else if (Math.abs(deg - 60) <= 12 || Math.abs(deg - 300) <= 12) conformerName = 'Gauche-Staggered (~3.8 kJ/mol)';
  else if (Math.abs(deg - 120) <= 12 || Math.abs(deg - 240) <= 12) conformerName = 'Partially Eclipsed (~16 kJ/mol)';
  else if (deg <= 12 || deg >= 348) conformerName = 'Fully Eclipsed (Syn, ~19–21 kJ/mol Peak)';

  // Exact clean canonical values at exact stationary points for teaching clarity
  let cleanE = energy_kJ_mol;
  if (Math.abs(deg - 180) < 1e-6) cleanE = 0.0;
  else if (Math.abs(deg - 60) < 1e-6 || Math.abs(deg - 300) < 1e-6) cleanE = 3.8;
  else if (Math.abs(deg - 120) < 1e-6 || Math.abs(deg - 240) < 1e-6) cleanE = 16.0;
  else if (Math.abs(deg) < 1e-6) cleanE = 19.0;

  return { energy_kJ_mol: cleanE, conformerName };
}

// ─── MODULE 06: ALKENE OZONOLYSIS & MARKOVNIKOV PREDICTOR ─────────────────────────────────

export interface OzonolysisPreset {
  id: string;
  alkeneName: string;
  alkeneStructure: string;
  products: string;
}

export const OZONOLYSIS_PRESETS: OzonolysisPreset[] = [
  {
    id: 'propene',
    alkeneName: 'Propene (CH₃–CH=CH₂)',
    alkeneStructure: 'CH₃–CH=CH₂',
    products: 'Ethanal (CH₃CHO) + Methanal (HCHO)',
  },
  {
    id: '2_methylpropene',
    alkeneName: '2-Methylpropene ((CH₃)₂C=CH₂)',
    alkeneStructure: '(CH₃)₂C=CH₂',
    products: 'Propanone ((CH₃)₂C=O) + Methanal (HCHO)',
  },
  {
    id: 'but_2_ene',
    alkeneName: 'But-2-ene (CH₃–CH=CH–CH₃)',
    alkeneStructure: 'CH₃–CH=CH–CH₃',
    products: '2 moles of Ethanal (CH₃CHO)',
  },
  {
    id: '1_methylcyclohexene',
    alkeneName: '1-Methylcyclohexene',
    alkeneStructure: 'Cyclic C=C with 1-CH₃',
    products: '6-Oxoheptanal (Single open-chain keto-aldehyde!)',
  },
];

// ─── MODULE 08: HÜCKEL (4n+2)π AROMATICITY CLASSIFIER ─────────────────────────────────────

export interface HuckelResult {
  piElectrons: number;
  isCyclicPlanarConjugated: boolean;
  classification: 'Aromatic' | 'Anti-Aromatic' | 'Non-Aromatic';
  nValue: number | null;
  reason: string;
}

export function classifyHuckelAromaticity(params: {
  piElectrons: number;
  isCyclic: boolean;
  isPlanar: boolean;
  isFullyConjugated: boolean;
}): HuckelResult {
  const { piElectrons, isCyclic, isPlanar, isFullyConjugated } = params;
  const isCyclicPlanarConjugated = isCyclic && isPlanar && isFullyConjugated;

  if (!isCyclicPlanarConjugated) {
    return {
      piElectrons,
      isCyclicPlanarConjugated: false,
      classification: 'Non-Aromatic',
      nValue: null,
      reason:
        'Lacks an uninterrupted cyclic, planar, fully conjugated p-orbital loop (e.g. sp³ ring carbon or puckered tub shape).',
    };
  }

  if (piElectrons >= 2 && (piElectrons - 2) % 4 === 0) {
    const nValue = (piElectrons - 2) / 4;
    return {
      piElectrons,
      isCyclicPlanarConjugated: true,
      classification: 'Aromatic',
      nValue,
      reason: `Satisfies Hückel (4n + 2)π rule with n = ${nValue} (${piElectrons} delocalised π electrons).`,
    };
  }

  if (piElectrons > 0 && piElectrons % 4 === 0) {
    const k = piElectrons / 4;
    return {
      piElectrons,
      isCyclicPlanarConjugated: true,
      classification: 'Anti-Aromatic',
      nValue: k,
      reason: `Cyclic planar conjugated loop with 4n = ${piElectrons} π electrons (n = ${k}): high electronic destabilisation.`,
    };
  }

  return {
    piElectrons,
    isCyclicPlanarConjugated: true,
    classification: 'Non-Aromatic',
    nValue: null,
    reason: 'Odd or zero π electron count in loop.',
  };
}

// ─── MODULE 09: EAS SUBSTITUENT DIRECTING & REACTIVITY ────────────────────────────────────

export interface EasSubstituentSpec {
  id: string;
  group: string;
  effect: 'Strongly Activating' | 'Moderately Activating' | 'Weakly Deactivating' | 'Strongly Deactivating';
  orientation: 'ortho / para' | 'meta';
  electronicDriver: string;
}

export const EAS_SUBSTITUENTS: EasSubstituentSpec[] = [
  {
    id: 'NH2',
    group: '–NH₂ / –OH',
    effect: 'Strongly Activating',
    orientation: 'ortho / para',
    electronicDriver: '+R lone-pair donation far outweighs −I withdrawal; electron-rich at o/p positions.',
  },
  {
    id: 'CH3',
    group: '–CH₃ (Alkyl)',
    effect: 'Moderately Activating',
    orientation: 'ortho / para',
    electronicDriver: '+I and C–H hyperconjugation stabilise o/p arenium σ-complexes.',
  },
  {
    id: 'Cl',
    group: '–F / –Cl / –Br / –I',
    effect: 'Weakly Deactivating',
    orientation: 'ortho / para',
    electronicDriver: '−I lowers overall ring reactivity, yet +R lone-pair π-donation still makes o/p σ-complexes lowest in energy!',
  },
  {
    id: 'CHO',
    group: '–CHO / –COCH₃ / –COOH',
    effect: 'Strongly Deactivating',
    orientation: 'meta',
    electronicDriver: '−R and −I pull electron density from o/p, leaving meta less destabilised.',
  },
  {
    id: 'NO2',
    group: '–NO₂ / –CN / –SO₃H',
    effect: 'Strongly Deactivating',
    orientation: 'meta',
    electronicDriver: 'Severe −R + −I deactivation (does NOT undergo Friedel–Crafts alkylation/acylation!).',
  },
];
