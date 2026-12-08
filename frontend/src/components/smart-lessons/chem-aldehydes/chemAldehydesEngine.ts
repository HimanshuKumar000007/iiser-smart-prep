import { computeWeakAcidPH } from '../chem-eq/chemEqEngine';

export { computeWeakAcidPH };

export interface DiagnosticCarbonylSubstrate {
  id: string;
  name: string;
  formula: string;
  tollens: boolean;
  fehling: boolean;
  iodoform: boolean;
  reason: string;
}

export const CARBONYL_DIAGNOSTICS: DiagnosticCarbonylSubstrate[] = [
  {
    id: 'ethanal',
    name: 'Ethanal (Acetaldehyde)',
    formula: 'CH₃CHO',
    tollens: true,
    fehling: true,
    iodoform: true,
    reason: 'The ONLY aldehyde giving positive Tollens’, Fehling’s, AND Iodoform (has both –CHO and CH₃–CO– group!).',
  },
  {
    id: 'propanal',
    name: 'Propanal',
    formula: 'CH₃CH₂CHO',
    tollens: true,
    fehling: true,
    iodoform: false,
    reason: 'Aliphatic aldehyde reduces both Tollens’ and Fehling’s, but lacks CH₃–CO– for iodoform.',
  },
  {
    id: 'benzaldehyde',
    name: 'Benzaldehyde',
    formula: 'C₆H₅CHO',
    tollens: true,
    fehling: false,
    iodoform: false,
    reason: 'Aromatic aldehydes reduce Tollens’ silver mirror cleanly but FAIL mild Fehling’s Cu²⁺ reduction!',
  },
  {
    id: 'propanone',
    name: 'Propanone (Acetone)',
    formula: 'CH₃COCH₃',
    tollens: false,
    fehling: false,
    iodoform: true,
    reason: 'Ketone resists Tollens’ and Fehling’s, yet CH₃CO– gives bright yellow CHI₃ precipitate with NaOI.',
  },
  {
    id: 'pentan3one',
    name: 'Pentan-3-one',
    formula: 'CH₃CH₂COCH₂CH₃',
    tollens: false,
    fehling: false,
    iodoform: false,
    reason: 'Symmetrical non-methyl ketone fails all three tests (still forms 2,4-DNP orange-red hydrazone!).',
  },
];

export interface CarboxylicPkaEntry {
  id: string;
  name: string;
  pKa: number;
  note: string;
}

export const CARBOXYLIC_PKA_BENCHMARKS: CarboxylicPkaEntry[] = [
  { id: 'cf3cooh', name: 'Trifluoroacetic acid (CF₃COOH)', pKa: 0.23, note: 'Extreme −I pull from three fluorines makes CF₃COO⁻ extraordinarily stable.' },
  { id: 'ccl3cooh', name: 'Trichloroacetic acid (CCl₃COOH)', pKa: 0.65, note: 'Three −I chlorines yield nearly mineral-level organic acidity.' },
  { id: 'ch2fcooh', name: 'Fluoroacetic acid (FCH₂COOH)', pKa: 2.59, note: '−I strength follows F > Cl > Br > I (FCH₂COOH > ClCH₂COOH).' },
  { id: 'ch2clcooh', name: 'Chloroacetic acid (ClCH₂COOH)', pKa: 2.86, note: 'Strong single-chlorine −I effect (nearly 100× stronger than acetic acid!).' },
  { id: 'hcooh', name: 'Formic acid (HCOOH)', pKa: 3.75, note: 'Stronger than acetic AND benzoic acid in water (zero +I methyl push; H has no +I).' },
  { id: 'benzoic', name: 'Benzoic acid (C₆H₅COOH)', pKa: 4.19, note: 'sp² phenyl ring carbon is more electronegative (−I) than sp³ CH₃, making benzoic > acetic.' },
  { id: 'acetic', name: 'Acetic acid (CH₃COOH)', pKa: 4.76, note: 'Classic weak acid reference; +I CH₃ slightly destabilises carboxylate vs HCOOH.' },
  { id: 'propanoic', name: 'Propanoic acid (CH₃CH₂COOH)', pKa: 4.87, note: 'Longer +I ethyl tail weakens acidity slightly further.' },
];

export function classifyAlphaReaction(alphaHCount: number, strongBaseHot = true): {
  pathway: 'Aldol Condensation' | 'Cannizzaro Disproportionation' | 'Mixed / No Simple Path';
  productsSummary: string;
} {
  if (alphaHCount >= 1) {
    return {
      pathway: 'Aldol Condensation',
      productsSummary: strongBaseHot
        ? 'Forms β-hydroxy aldehyde/ketone (aldol/ketol), which dehydrates cleanly on warming to α,β-unsaturated carbonyl!'
        : 'Dilute NaOH generates enolate → β-hydroxy aldehyde/ketone (aldol).',
    };
  }
  return {
    pathway: 'Cannizzaro Disproportionation',
    productsSummary:
      'Lacks α-H (e.g. HCHO, C₆H₅CHO, (CH₃)₃CCHO); 50% KOH triggers hydride transfer yielding 1:1 Alcohol + Carboxylate Salt!',
  };
}
