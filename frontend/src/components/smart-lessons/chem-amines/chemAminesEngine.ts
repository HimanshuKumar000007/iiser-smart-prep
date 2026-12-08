import { computeWeakAcidPH } from '../chem-eq/chemEqEngine';

export interface AmineBaseBenchmark {
  id: string;
  name: string;
  formula: string;
  degree: '1°' | '2°' | '3°' | 'Ammonia' | 'Aromatic';
  pKb: number;
  gasOrderNote: string;
  aqueousReason: string;
}

export const AMINE_PKB_BENCHMARKS: AmineBaseBenchmark[] = [
  {
    id: 'et2nh',
    name: 'N-Ethylethanamine (Diethylamine)',
    formula: '(C₂H₅)₂NH',
    degree: '2°',
    pKb: 3.00,
    gasOrderNote: 'Gas-phase basicity: 3° > 2° > 1° > NH₃',
    aqueousReason: 'Strongest aliphatic ethylamine in water: optimal balance of +I, steric accessibility, and 2 H-bonds in (C₂H₅)₂NH₂⁺.',
  },
  {
    id: 'et3n',
    name: 'N,N-Diethylethanamine (Triethylamine)',
    formula: '(C₂H₅)₃N',
    degree: '3°',
    pKb: 3.25,
    gasOrderNote: 'Strongest in gas phase among ethylamines due to three +I ethyl groups.',
    aqueousReason: 'In ethyl series, large +I boost keeps 3° slightly stronger than 1° despite only 1 solvated N–H⁺.',
  },
  {
    id: 'etnh2',
    name: 'Ethanamine (Ethylamine)',
    formula: 'C₂H₅NH₂',
    degree: '1°',
    pKb: 3.29,
    gasOrderNote: 'Weaker than 2° & 3° in gas phase.',
    aqueousReason: 'Best H-bonding (3 N–H⁺ sites), yet weakest of the three ethylamines in water because of single +I group.',
  },
  {
    id: 'me2nh',
    name: 'N-Methylmethanamine (Dimethylamine)',
    formula: '(CH₃)₂NH',
    degree: '2°',
    pKb: 3.27,
    gasOrderNote: 'Gas phase: (CH₃)₃N > (CH₃)₂NH > CH₃NH₂ > NH₃.',
    aqueousReason: 'Strongest methylamine in water! Optimal balance of +I induction and hydration.',
  },
  {
    id: 'menh2',
    name: 'Methanamine (Methylamine)',
    formula: 'CH₃NH₂',
    degree: '1°',
    pKb: 3.38,
    gasOrderNote: 'Gas phase weaker than (CH₃)₃N.',
    aqueousReason: 'Methyl series flips: 1° CH₃NH₂ BEATS 3° (CH₃)₃N in water because compact CH₃NH₃⁺ forms 3 strong H-bonds!',
  },
  {
    id: 'me3n',
    name: 'N,N-Dimethylmethanamine (Trimethylamine)',
    formula: '(CH₃)₃N',
    degree: '3°',
    pKb: 4.22,
    gasOrderNote: 'Strongest methylamine in gas phase!',
    aqueousReason: 'Drops behind 1° in water because steric hindrance + only one N–H⁺ drastically limits hydration stabilisation.',
  },
  {
    id: 'nh3',
    name: 'Ammonia',
    formula: 'NH₃',
    degree: 'Ammonia',
    pKb: 4.75,
    gasOrderNote: 'Reference baseline; zero +I alkyl groups.',
    aqueousReason: 'Weaker than ALL common aliphatic methyl/ethylamines in water (pKb 4.75).',
  },
  {
    id: 'aniline',
    name: 'Benzenamine (Aniline)',
    formula: 'C₆H₅NH₂',
    degree: 'Aromatic',
    pKb: 9.38,
    gasOrderNote: 'Far weaker than NH₃ even in gas phase.',
    aqueousReason: 'Lone pair delocalises across the benzene ring (+R, 5 resonance forms) and anilinium ion loses that resonance.',
  },
];

export function computeAmineSolutionPH(concM: number, pKb: number): {
  pOH: number;
  pH: number;
  percentIonised: number;
} {
  const kb = Math.pow(10, -pKb);
  const res = computeWeakAcidPH(concM, kb);
  const pOH = res.exactWithWaterPH;
  return {
    pOH,
    pH: 14.0 - pOH,
    percentIonised: res.alpha * 100,
  };
}
