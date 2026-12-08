export interface SugarEntry {
  id: string;
  name: string;
  category: 'Monosaccharide' | 'Disaccharide' | 'Polysaccharide';
  reducing: boolean;
  linkage: string;
  hydrolysisProducts: string;
  examFact: string;
}

export const SUGAR_DIAGNOSTICS: SugarEntry[] = [
  {
    id: 'glucose',
    name: 'D-(+)-Glucose',
    category: 'Monosaccharide',
    reducing: true,
    linkage: 'Free hemiacetal C-1 in α/β-D-(+)-glucopyranose',
    hydrolysisProducts: 'Does not hydrolyse further (aldohexose)',
    examFact: 'Exhibits mutarotation (+112° or +19° → +52.5°); fails Schiff & NaHSO₃ tests due to cyclic hemiacetal.',
  },
  {
    id: 'fructose',
    name: 'D-(−)-Fructose',
    category: 'Monosaccharide',
    reducing: true,
    linkage: 'Free hemiketal C-2 in five-membered furanose ring',
    hydrolysisProducts: 'Does not hydrolyse further (ketohexose, laevorotatory −92.4°)',
    examFact: 'Reduces Tollens’ & Fehling’s in alkaline medium via Lobry de Bruyn–van Ekenstein enediol tautomerism!',
  },
  {
    id: 'sucrose',
    name: 'Sucrose (Cane Sugar)',
    category: 'Disaccharide',
    reducing: false,
    linkage: 'α-D-Glucose (C-1) — O — β-D-Fructose (C-2)',
    hydrolysisProducts: 'D-(+)-Glucose (+52.5°) + D-(−)-Fructose (−92.4°)',
    examFact: 'NON-REDUCING sugar (no free C-1/C-2 hemiacetal)! Hydrolysis flips optical rotation (+66.5° → −20° net): invert sugar.',
  },
  {
    id: 'maltose',
    name: 'Maltose',
    category: 'Disaccharide',
    reducing: true,
    linkage: 'α-D-Glucose (C-1) — O — α-D-Glucose (C-4)',
    hydrolysisProducts: '2 × α-D-(+)-Glucose',
    examFact: 'Free hemiacetal C-1 remains on the second glucose ring → positive Tollens’ & Fehling’s!',
  },
  {
    id: 'lactose',
    name: 'Lactose (Milk Sugar)',
    category: 'Disaccharide',
    reducing: true,
    linkage: 'β-D-Galactose (C-1) — O — β-D-Glucose (C-4)',
    hydrolysisProducts: 'β-D-Galactose + β-D-Glucose',
    examFact: 'Free hemiacetal C-1 on the glucose unit keeps lactose reducing.',
  },
  {
    id: 'starch',
    name: 'Starch (Amylose + Amylopectin)',
    category: 'Polysaccharide',
    reducing: false,
    linkage: 'Amylose (15–20%): α-1,4 linear; Amylopectin (80–85%): α-1,4 + α-1,6 branched',
    hydrolysisProducts: 'α-D-Glucose units',
    examFact: 'Plant storage polysaccharide; amylose is water-soluble and complexes iodine deep blue.',
  },
  {
    id: 'cellulose',
    name: 'Cellulose',
    category: 'Polysaccharide',
    reducing: false,
    linkage: 'β-1,4 glycosidic linear chains of β-D-glucose',
    hydrolysisProducts: 'β-D-Glucose units',
    examFact: 'Structural plant cell-wall polymer; rigid H-bonded sheets indigestible by human α-amylases.',
  },
];

export interface AminoAcidEntry {
  id: string;
  name: string;
  symbol: string;
  category: 'Neutral' | 'Acidic' | 'Basic';
  essential: boolean;
  opticallyActive: boolean;
  pKa1: number;
  pKa2: number;
  pKR?: number;
}

export const AMINO_ACID_BENCHMARKS: AminoAcidEntry[] = [
  { id: 'gly', name: 'Glycine', symbol: 'Gly (G)', category: 'Neutral', essential: false, opticallyActive: false, pKa1: 2.34, pKa2: 9.60 },
  { id: 'ala', name: 'Alanine', symbol: 'Ala (A)', category: 'Neutral', essential: false, opticallyActive: true, pKa1: 2.34, pKa2: 9.69 },
  { id: 'val', name: 'Valine', symbol: 'Val (V)', category: 'Neutral', essential: true, opticallyActive: true, pKa1: 2.32, pKa2: 9.62 },
  { id: 'glu', name: 'Glutamic acid', symbol: 'Glu (E)', category: 'Acidic', essential: false, opticallyActive: true, pKa1: 2.19, pKa2: 9.67, pKR: 4.25 },
  { id: 'lys', name: 'Lysine', symbol: 'Lys (K)', category: 'Basic', essential: true, opticallyActive: true, pKa1: 2.18, pKa2: 8.95, pKR: 10.53 },
];

export function computeIsoelectricPoint(aa: AminoAcidEntry): number {
  if (aa.category === 'Acidic' && aa.pKR !== undefined) {
    return (aa.pKa1 + aa.pKR) / 2;
  }
  if (aa.category === 'Basic' && aa.pKR !== undefined) {
    return (aa.pKa2 + aa.pKR) / 2;
  }
  return (aa.pKa1 + aa.pKa2) / 2;
}

export interface VitaminEntry {
  id: string;
  name: string;
  chemicalName: string;
  solubility: 'Fat-Soluble' | 'Water-Soluble';
  storedInLiver: boolean;
  deficiency: string;
}

export const VITAMIN_BENCHMARKS: VitaminEntry[] = [
  { id: 'A', name: 'Vitamin A', chemicalName: 'Retinol', solubility: 'Fat-Soluble', storedInLiver: true, deficiency: 'Xerophthalmia (hardening of cornea) & Night blindness' },
  { id: 'B1', name: 'Vitamin B₁', chemicalName: 'Thiamine', solubility: 'Water-Soluble', storedInLiver: false, deficiency: 'Beri-beri (loss of appetite, retarded growth)' },
  { id: 'B2', name: 'Vitamin B₂', chemicalName: 'Riboflavin', solubility: 'Water-Soluble', storedInLiver: false, deficiency: 'Cheilosis (fissuring at corners of mouth/lips), digestive disorders' },
  { id: 'B6', name: 'Vitamin B₆', chemicalName: 'Pyridoxine', solubility: 'Water-Soluble', storedInLiver: false, deficiency: 'Convulsions' },
  { id: 'B12', name: 'Vitamin B₁₂', chemicalName: 'Cyanocobalamin (Co)', solubility: 'Water-Soluble', storedInLiver: true, deficiency: 'Pernicious anaemia (RBC deficiency in haemoglobin) — unique B-vitamin stored in body!' },
  { id: 'C', name: 'Vitamin C', chemicalName: 'Ascorbic acid', solubility: 'Water-Soluble', storedInLiver: false, deficiency: 'Scurvy (bleeding gums)' },
  { id: 'D', name: 'Vitamin D', chemicalName: 'Calciferol', solubility: 'Fat-Soluble', storedInLiver: true, deficiency: 'Rickets (bone deformities in children) & osteomalacia (soft bones/joint pain in adults)' },
  { id: 'E', name: 'Vitamin E', chemicalName: 'Tocopherol', solubility: 'Fat-Soluble', storedInLiver: true, deficiency: 'Increased fragility of RBCs and muscular weakness' },
  { id: 'K', name: 'Vitamin K', chemicalName: 'Phylloquinone', solubility: 'Fat-Soluble', storedInLiver: true, deficiency: 'Increased blood clotting time' },
];

export function analyzeDnaSequence(strand5to3: string): {
  cleaned: string;
  complement3to5: string;
  aCount: number;
  tCount: number;
  gCount: number;
  cCount: number;
  totalHBonds: number;
  gcPercent: number;
} {
  const cleaned = strand5to3
    .toUpperCase()
    .replace(/[^ATGC]/g, '')
    .slice(0, 24) || 'ATGCTAGC';
  const compMap: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };
  let complement3to5 = '';
  let aCount = 0;
  let tCount = 0;
  let gCount = 0;
  let cCount = 0;
  let totalHBonds = 0;
  for (const ch of cleaned) {
    complement3to5 += compMap[ch];
    if (ch === 'A') { aCount++; totalHBonds += 2; }
    else if (ch === 'T') { tCount++; totalHBonds += 2; }
    else if (ch === 'G') { gCount++; totalHBonds += 3; }
    else if (ch === 'C') { cCount++; totalHBonds += 3; }
  }
  const gcPercent = ((gCount + cCount) / cleaned.length) * 100;
  return { cleaned, complement3to5, aCount, tCount, gCount, cCount, totalHBonds, gcPercent };
}
