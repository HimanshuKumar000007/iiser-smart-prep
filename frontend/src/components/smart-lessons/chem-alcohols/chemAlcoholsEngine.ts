import { computeWeakAcidPH } from '../chem-eq/chemEqEngine';

export { computeWeakAcidPH };

export interface FunctionalGroupGeometry {
  id: 'methanol' | 'phenol' | 'ether';
  name: string;
  formula: string;
  coBondLength_pm: number;
  angleDeg: number;
  explanation: string;
}

export const FUNCTIONAL_GROUP_GEOMETRIES: FunctionalGroupGeometry[] = [
  {
    id: 'methanol',
    name: 'Methanol (Aliphatic Alcohol)',
    formula: 'CH₃–O–H',
    coBondLength_pm: 142,
    angleDeg: 108.9,
    explanation: 'Slightly compressed below tetrahedral 109.5° by stronger lone-pair–lone-pair repulsion on sp³ oxygen.',
  },
  {
    id: 'phenol',
    name: 'Phenol',
    formula: 'C₆H₅–O–H',
    coBondLength_pm: 136,
    angleDeg: 109.0,
    explanation: 'Shorter 136 pm C–O bond (vs 142 pm) due to partial double-bond character from oxygen lone pair conjugation into the sp² benzene ring.',
  },
  {
    id: 'ether',
    name: 'Methoxymethane (Dimethyl Ether)',
    formula: 'CH₃–O–CH₃',
    coBondLength_pm: 141,
    angleDeg: 111.7,
    explanation: 'Expanded ABOVE tetrahedral 109.5° to 111.7° due to steric repulsion between the two bulky methyl/alkyl groups.',
  },
];

export interface PkaBenchmark {
  id: string;
  name: string;
  pKa: number;
  category: 'Alcohol / Water' | 'Phenol Family' | 'Carboxylic Comparison';
  driver: string;
}

export const ACIDITY_PKA_SERIES: PkaBenchmark[] = [
  { id: 'picric', name: '2,4,6-Trinitrophenol (Picric acid)', pKa: 0.38, category: 'Phenol Family', driver: 'Three o/p −NO₂ groups (−R & −I) make this phenol comparable to mineral/strong organic acids!' },
  { id: 'acetic', name: 'Acetic acid (CH₃COOH)', pKa: 4.76, category: 'Carboxylic Comparison', driver: 'Two equivalent carboxylate oxygens share negative charge identically (stronger than unsubstituted phenol).' },
  { id: 'p_nitro', name: 'p-Nitrophenol', pKa: 7.15, category: 'Phenol Family', driver: '−R + −I resonance stabilises the phenoxide anion strongly.' },
  { id: 'o_nitro', name: 'o-Nitrophenol', pKa: 7.23, category: 'Phenol Family', driver: 'Intramolecular chelated H-bonding stabilises the neutral phenol slightly, making it steam-volatile and marginally weaker than p-nitrophenol.' },
  { id: 'm_nitro', name: 'm-Nitrophenol', pKa: 8.35, category: 'Phenol Family', driver: 'Only −I operates from meta position (no −R delocalisation onto phenoxide).' },
  { id: 'phenol', name: 'Phenol (C₆H₅OH)', pKa: 10.0, category: 'Phenol Family', driver: 'Resonance-stabilised phenoxide ion beats localised alkoxides by ~10⁶×.' },
  { id: 'p_cresol', name: 'p-Cresol (4-Methylphenol)', pKa: 10.26, category: 'Phenol Family', driver: '+I / hyperconjugative methyl slightly destabilises phenoxide anion.' },
  { id: 'methanol', name: 'Methanol (CH₃OH)', pKa: 15.5, category: 'Alcohol / Water', driver: 'Slightly more acidic than water due to absence of extra +I alkyl chain and favourable methoxide solvation.' },
  { id: 'water', name: 'Water (H₂O)', pKa: 15.7, category: 'Alcohol / Water', driver: 'Baseline hydroxylic reference.' },
  { id: 'ethanol', name: 'Ethanol (1° Alcohol)', pKa: 15.9, category: 'Alcohol / Water', driver: 'Weaker acid than water because +I ethyl pushes electron density onto –O⁻.' },
  { id: 'tbutanol', name: '2-Methylpropan-2-ol (3° Alcohol)', pKa: 18.0, category: 'Alcohol / Water', driver: 'Three +I methyls intensify negative charge on t-butoxide and hinder solvation (weakest acid, strongest alkoxide base!).' },
];

export function evaluateWilliamsonSynthesisPair(
  alkoxideDegree: '1°' | '2°' | '3°' | 'phenoxide',
  halideDegree: 'methyl_1°' | '2°' | '3°' | 'aryl'
): {
  succeeds: boolean;
  majorProduct: string;
  mechanismNote: string;
} {
  if (halideDegree === 'aryl') {
    return {
      succeeds: false,
      majorProduct: 'No Reaction (fails under standard Williamson conditions)',
      mechanismNote: 'Aryl halides resist backside SN2 displacement; use sodium phenoxide (ArO⁻) + alkyl halide instead!',
    };
  }
  if (halideDegree === '3°') {
    return {
      succeeds: false,
      majorProduct: 'Alkene (E2 Elimination Major! e.g. 2-methylpropene)',
      mechanismNote: 'Strong alkoxide base abstracts a β-H from the hindered 3° alkyl halide cleanly via E2 instead of SN2.',
    };
  }
  if (halideDegree === '2°' && alkoxideDegree === '3°') {
    return {
      succeeds: false,
      majorProduct: 'Predominantly Alkene (steric crowding favours E2)',
      mechanismNote: 'Both partners are hindered; always pair 3°/2° alkoxide with unhindered methyl/1° halide.',
    };
  }
  return {
    succeeds: true,
    majorProduct: 'Target Ether in high yield (Clean SN2)',
    mechanismNote:
      alkoxideDegree === '3°'
        ? 'Optimal pairing: bulky 3° alkoxide displaces unhindered methyl/1° halide smoothly via SN2!'
        : alkoxideDegree === 'phenoxide'
        ? 'Optimal synthesis of aryl alkyl ether (e.g. C₆H₅ONa + CH₃I → Anisole).'
        : 'Clean concerted SN2 nucleophilic displacement.',
  };
}

export function predictEtherHICleavage(
  groupLeft: 'CH3_1°' | '3°_benzyl_allyl' | 'aryl',
  groupRight: 'CH3_1°' | '3°_benzyl_allyl' | 'aryl'
): {
  products: string;
  pathway: string;
} {
  if (groupLeft === 'aryl' && groupRight === 'aryl') {
    return {
      products: 'No Cleavage (Diphenyl ether resists HI)',
      pathway: 'Both C(sp²)–O bonds possess partial double-bond strength.',
    };
  }
  if (groupLeft === 'aryl' || groupRight === 'aryl') {
    const other = groupLeft === 'aryl' ? groupRight : groupLeft;
    return {
      products:
        other === '3°_benzyl_allyl'
          ? 'Phenol (ArOH) + 3°/Benzylic Iodide (R–I via SN1)'
          : 'Phenol (ArOH) + Primary Alkyl Iodide (CH₃I / R–I via SN2)',
      pathway:
        'Aryl C(sp²)–O bond NEVER breaks with HI; protonated phenoxy oxygen leaves cleanly as Phenol!',
    };
  }
  if (groupLeft === '3°_benzyl_allyl' || groupRight === '3°_benzyl_allyl') {
    return {
      products: '3° / Benzylic Iodide (R–I) + Alcohol (R′–OH)',
      pathway:
        'SN1 mechanism! Protonated ether cleaves into the most stable 3°/benzylic carbocation, which traps I⁻ (even though 3° is bulkier!).',
    };
  }
  return {
    products: 'Smaller Alkyl Iodide (less hindered R–I via SN2) + Larger Alcohol (R′–OH)',
    pathway:
      'SN2 mechanism: I⁻ attacks the LESS sterically hindered 1°/methyl carbon (with excess hot HI, the alcohol converts further to R′–I + H₂O).',
  };
}
