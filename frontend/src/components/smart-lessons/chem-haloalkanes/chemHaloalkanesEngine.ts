export interface CXBondData {
  halogen: 'F' | 'Cl' | 'Br' | 'I';
  formula: string;
  bondLength_pm: number;
  bondEnthalpy_kJ_mol: number;
  dipoleMoment_D: number;
  leavingGroupAbility: string;
}

export const CX_BOND_SERIES: CXBondData[] = [
  {
    halogen: 'F',
    formula: 'CH₃–F',
    bondLength_pm: 139,
    bondEnthalpy_kJ_mol: 452,
    dipoleMoment_D: 1.847,
    leavingGroupAbility: 'Very poor (strongest C–F bond, least polarisable)',
  },
  {
    halogen: 'Cl',
    formula: 'CH₃–Cl',
    bondLength_pm: 178,
    bondEnthalpy_kJ_mol: 351,
    dipoleMoment_D: 1.860,
    leavingGroupAbility: 'Moderate leaving group (note peak μ = q·d because larger d outweighs smaller q!)',
  },
  {
    halogen: 'Br',
    formula: 'CH₃–Br',
    bondLength_pm: 193,
    bondEnthalpy_kJ_mol: 293,
    dipoleMoment_D: 1.830,
    leavingGroupAbility: 'Good leaving group',
  },
  {
    halogen: 'I',
    formula: 'CH₃–I',
    bondLength_pm: 214,
    bondEnthalpy_kJ_mol: 234,
    dipoleMoment_D: 1.636,
    leavingGroupAbility: 'Best leaving group among halogens (weakest C–I bond & soft polarisable I⁻)',
  },
];

export function evaluateSubstitutionMechanism(params: {
  substrate: 'methyl' | 'primary' | 'secondary' | 'tertiary' | 'allylic_benzylic' | 'aryl_vinyl';
  nucleophileStrength: 'strong_anionic' | 'weak_neutral';
  solvent: 'polar_aprotic' | 'polar_protic';
}): {
  dominantMechanism: string;
  stereochemistry: string;
  rationale: string;
} {
  const { substrate, nucleophileStrength, solvent } = params;

  if (substrate === 'aryl_vinyl') {
    return {
      dominantMechanism: 'No SN1 or SN2 under mild conditions',
      stereochemistry: 'C–X sp² / resonance partial double bond resists cleavage',
      rationale: 'Phenyl/vinyl cations are unstable and sp² carbon blocks backside SN2 attack; requires harsh SNAr (with o/p −NO₂) or Dow conditions.',
    };
  }
  if (substrate === 'methyl' || substrate === 'primary') {
    return {
      dominantMechanism: 'SN2 Strongly Favoured',
      stereochemistry: '100% Walden Inversion of configuration (if chiral center)',
      rationale: 'Minimal steric crowding enables concerted backside nucleophilic attack; enhanced further in polar aprotic solvents (acetone/DMSO) with strong Nu:⁻.',
    };
  }
  if (substrate === 'tertiary') {
    return {
      dominantMechanism: nucleophileStrength === 'strong_anionic' ? 'E2 Elimination (or SN1 in weak/protic)' : 'SN1 Strongly Favoured',
      stereochemistry: 'Racemisation (planar sp² 3° carbocation attacked from both faces)',
      rationale: 'Three alkyl groups completely block backside SN2 attack while stabilising the 3° carbocation in polar protic solvents (or undergoing E2 if a strong hot base/Nu attacks).',
    };
  }
  if (substrate === 'allylic_benzylic') {
    return {
      dominantMechanism: 'Both SN1 (fast!) & SN2 (fast!) accessible',
      stereochemistry: 'Inversion (SN2 with strong Nu) or Racemisation (SN1 in protic H₂O/EtOH)',
      rationale: 'Allylic/benzylic π conjugation stabilises BOTH the carbocation (SN1) AND the pentacoordinate SN2 transition state.',
    };
  }
  // Secondary
  if (nucleophileStrength === 'strong_anionic' && solvent === 'polar_aprotic') {
    return {
      dominantMechanism: 'SN2 Favoured',
      stereochemistry: 'Complete Inversion',
      rationale: 'Unencumbered naked anion in polar aprotic solvent drives bimolecular backside displacement.',
    };
  }
  return {
    dominantMechanism: 'SN1 Favoured (slow solvolysis)',
    stereochemistry: 'Predominant Racemisation (partial inversion bias)',
    rationale: 'Weak neutral nucleophile + polar protic solvent favours unimolecular ionisation over bimolecular attack.',
  };
}

// Polarimetry specific rotation [α] = α_obs / (l_dm * c_g_mL)
export function computeSpecificRotation(params: {
  observedDeg: number;
  pathLength_dm: number;
  concentration_g_mL: number;
}): number {
  const { observedDeg, pathLength_dm, concentration_g_mL } = params;
  if (pathLength_dm <= 0 || concentration_g_mL <= 0) {
    throw new Error('Path length (dm) and concentration (g/mL) must be positive');
  }
  return observedDeg / (pathLength_dm * concentration_g_mL);
}

export function computeEnantiomericExcessPct(
  observedSpecificRotation: number,
  pureEnantiomerSpecificRotation: number
): {
  eePct: number;
  majorPct: number;
  minorPct: number;
} {
  if (pureEnantiomerSpecificRotation === 0) throw new Error('Pure specific rotation cannot be zero');
  const eePct = Math.min(100, Math.abs(observedSpecificRotation / pureEnantiomerSpecificRotation) * 100);
  const majorPct = 50 + eePct / 2;
  const minorPct = 50 - eePct / 2;
  return { eePct, majorPct, minorPct };
}
