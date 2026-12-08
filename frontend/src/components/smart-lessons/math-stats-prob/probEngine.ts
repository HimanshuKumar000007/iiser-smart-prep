// Shared Set-Theoretic & Bayesian Probability Engine
// Reuses factorial & binomial logic aligned with math-counting and set operations aligned with math-sets.

export type FiniteSetOp =
  | 'union'
  | 'intersection'
  | 'complementA'
  | 'diffAB'
  | 'exactlyOne'
  | 'neither'
  | 'deMorganUnion'
  | 'deMorganInter';

export interface FiniteSetOpResult {
  valid: boolean;
  error?: string;
  resultOutcomes: string[];
  excludedOutcomes: string[];
  isMutuallyExclusive: boolean;
  isExhaustive: boolean;
}

export interface CombinedProbResult {
  valid: boolean;
  error?: string;
  pA: number;
  pB: number;
  pAB: number;
  pUnion: number;
  pNotA: number;
  pNotB: number;
  pOnlyA: number;
  pOnlyB: number;
  pExactlyOne: number;
  pNeither: number;
  atomicSum: number;
  pAGivenB: number | null;
  pBGivenA: number | null;
  pNotAGivenB: number | null;
  isIndependent: boolean;
  isMutuallyExclusive: boolean;
}

export interface TreePathItem {
  id: string;
  labels: string[];
  branchProbs: number[];
  jointProb: number;
}

export interface SequentialUrnResult {
  valid: boolean;
  error?: string;
  paths: TreePathItem[];
  totalTerminalProb: number;
  probAllRed: number;
  probAllBlue: number;
  probMixed: number;
}

export interface BayesCategoryInput {
  id: string;
  label: string;
  prior: number;
  likelihood: number;
}

export interface BayesCategoryOutput extends BayesCategoryInput {
  jointProb: number;
  posterior: number | null;
  deltaFromPrior: number | null;
}

export interface BayesResult {
  valid: boolean;
  error?: string;
  priorSum: number;
  totalEvidenceProb: number;
  posteriorSum: number | null;
  categories: BayesCategoryOutput[];
}

const EPS = 1e-9;

export function factorial(num: number): number {
  if (num < 0 || !Number.isInteger(num)) return 0;
  let f = 1;
  for (let i = 2; i <= num; i++) f *= i;
  return f;
}

export function nCr(n: number, r: number): number {
  if (r < 0 || r > n || !Number.isInteger(n) || !Number.isInteger(r)) return 0;
  if (r === 0 || r === n) return 1;
  const k = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - i + 1)) / i;
  }
  return Math.round(res);
}

/**
 * Evaluates finite event set operations over sample space S = universe.
 */
export function evaluateFiniteSetOp(
  universe: string[],
  setA: string[],
  setB: string[],
  op: FiniteSetOp
): FiniteSetOpResult {
  if (universe.length === 0) {
    return { valid: false, error: 'Sample space S cannot be empty.', resultOutcomes: [], excludedOutcomes: [], isMutuallyExclusive: false, isExhaustive: false };
  }
  const uSet = new Set(universe);
  const aSet = new Set(setA.filter((x) => uSet.has(x)));
  const bSet = new Set(setB.filter((x) => uSet.has(x)));

  const intersection = universe.filter((x) => aSet.has(x) && bSet.has(x));
  const union = universe.filter((x) => aSet.has(x) || bSet.has(x));
  const isMutuallyExclusive = intersection.length === 0;
  const isExhaustive = union.length === universe.length;

  let resultOutcomes: string[] = [];
  switch (op) {
    case 'union':
      resultOutcomes = union;
      break;
    case 'intersection':
      resultOutcomes = intersection;
      break;
    case 'complementA':
      resultOutcomes = universe.filter((x) => !aSet.has(x));
      break;
    case 'diffAB':
      resultOutcomes = universe.filter((x) => aSet.has(x) && !bSet.has(x));
      break;
    case 'exactlyOne':
      resultOutcomes = universe.filter((x) => (aSet.has(x) && !bSet.has(x)) || (!aSet.has(x) && bSet.has(x)));
      break;
    case 'neither':
    case 'deMorganUnion':
      resultOutcomes = universe.filter((x) => !aSet.has(x) && !bSet.has(x));
      break;
    case 'deMorganInter':
      resultOutcomes = universe.filter((x) => !aSet.has(x) || !bSet.has(x));
      break;
  }

  const rSet = new Set(resultOutcomes);
  const excludedOutcomes = universe.filter((x) => !rSet.has(x));

  return {
    valid: true,
    resultOutcomes,
    excludedOutcomes,
    isMutuallyExclusive,
    isExhaustive,
  };
}

/**
 * Validates finite outcome probability weights without silently fixing invalid distributions.
 */
export function evaluateOutcomeDistribution(weights: number[]): {
  valid: boolean;
  sum: number;
  error?: string;
} {
  if (weights.length === 0) return { valid: false, sum: 0, error: 'Sample space cannot be empty.' };
  let sum = 0;
  for (const w of weights) {
    if (!Number.isFinite(w) || w < -EPS) {
      return { valid: false, sum: 0, error: 'Every probability weight must satisfy pᵢ ≥ 0.' };
    }
    if (w > 1 + 1e-6) {
      return { valid: false, sum: 0, error: 'No individual probability may exceed 1.' };
    }
    sum += w;
  }
  if (Math.abs(sum - 1) > 1e-4) {
    return {
      valid: false,
      sum,
      error: `Assigned weights sum to ${sum.toFixed(4)} ≠ 1.0000. Normalization is required for a valid probability space.`,
    };
  }
  return { valid: true, sum };
}

/**
 * Computes combined probabilities, Fréchet bounds check, and conditional probabilities.
 */
export function evaluateCombinedEvents(pA: number, pB: number, pAB: number): CombinedProbResult {
  const emptyFail = (error: string): CombinedProbResult => ({
    valid: false,
    error,
    pA,
    pB,
    pAB,
    pUnion: 0,
    pNotA: 0,
    pNotB: 0,
    pOnlyA: 0,
    pOnlyB: 0,
    pExactlyOne: 0,
    pNeither: 0,
    atomicSum: 0,
    pAGivenB: null,
    pBGivenA: null,
    pNotAGivenB: null,
    isIndependent: false,
    isMutuallyExclusive: false,
  });

  if (pA < -EPS || pA > 1 + EPS || pB < -EPS || pB > 1 + EPS) {
    return emptyFail('Individual probabilities P(A) and P(B) must lie in [0, 1].');
  }
  const minAB = Math.max(0, pA + pB - 1);
  const maxAB = Math.min(pA, pB);
  if (pAB < minAB - 1e-6 || pAB > maxAB + 1e-6) {
    return emptyFail(
      `Impossible intersection P(A ∩ B) = ${pAB.toFixed(3)}: must satisfy ${minAB.toFixed(3)} ≤ P(A ∩ B) ≤ ${maxAB.toFixed(3)}.`
    );
  }

  const cAB = Math.max(0, Math.min(maxAB, pAB));
  const pUnion = Math.min(1, pA + pB - cAB);
  const pNotA = 1 - pA;
  const pNotB = 1 - pB;
  const pOnlyA = Math.max(0, pA - cAB);
  const pOnlyB = Math.max(0, pB - cAB);
  const pExactlyOne = pOnlyA + pOnlyB;
  const pNeither = Math.max(0, 1 - pUnion);
  const atomicSum = cAB + pOnlyA + pOnlyB + pNeither;

  const pAGivenB = pB > EPS ? cAB / pB : null;
  const pBGivenA = pA > EPS ? cAB / pA : null;
  const pNotAGivenB = pAGivenB !== null ? 1 - pAGivenB : null;

  return {
    valid: true,
    pA,
    pB,
    pAB: cAB,
    pUnion,
    pNotA,
    pNotB,
    pOnlyA,
    pOnlyB,
    pExactlyOne,
    pNeither,
    atomicSum,
    pAGivenB,
    pBGivenA,
    pNotAGivenB,
    isIndependent: Math.abs(cAB - pA * pB) < 1e-6,
    isMutuallyExclusive: Math.abs(cAB) < 1e-9,
  };
}

/**
 * Three-event inclusion-exclusion check from valid atomic regions or inputs.
 */
export function evaluateThreeEventUnion(
  pA: number,
  pB: number,
  pC: number,
  pAB: number,
  pBC: number,
  pCA: number,
  pABC: number
): number {
  return pA + pB + pC - pAB - pBC - pCA + pABC;
}

/**
 * Builds an exact 2-draw or 3-draw sequential urn probability tree with/without replacement.
 */
export function buildSequentialUrnTree(
  redCount: number,
  blueCount: number,
  draws: 2 | 3,
  withReplacement: boolean
): SequentialUrnResult {
  const total = redCount + blueCount;
  if (redCount < 0 || blueCount < 0 || !Number.isInteger(redCount) || !Number.isInteger(blueCount) || total <= 0) {
    return { valid: false, error: 'Collection must have positive total objects.', paths: [], totalTerminalProb: 0, probAllRed: 0, probAllBlue: 0, probMixed: 0 };
  }
  if (!withReplacement && draws > total) {
    return { valid: false, error: `Cannot draw ${draws} objects without replacement from only ${total} total objects.`, paths: [], totalTerminalProb: 0, probAllRed: 0, probAllBlue: 0, probMixed: 0 };
  }

  const paths: TreePathItem[] = [];

  const expand = (step: number, remR: number, remB: number, labels: string[], probs: number[]) => {
    const remTot = remR + remB;
    if (step === draws) {
      const jointProb = probs.reduce((a, b) => a * b, 1);
      paths.push({ id: labels.join(''), labels, branchProbs: probs, jointProb });
      return;
    }
    if (remR > 0) {
      const pR = remR / remTot;
      expand(step + 1, withReplacement ? remR : remR - 1, remB, [...labels, 'R'], [...probs, pR]);
    }
    if (remB > 0) {
      const pB = remB / remTot;
      expand(step + 1, remR, withReplacement ? remB : remB - 1, [...labels, 'B'], [...probs, pB]);
    }
  };

  expand(0, redCount, blueCount, [], []);
  const totalTerminalProb = paths.reduce((s, p) => s + p.jointProb, 0);
  const allRedId = 'R'.repeat(draws);
  const allBlueId = 'B'.repeat(draws);
  const probAllRed = paths.find((p) => p.id === allRedId)?.jointProb ?? 0;
  const probAllBlue = paths.find((p) => p.id === allBlueId)?.jointProb ?? 0;
  const probMixed = Math.max(0, totalTerminalProb - probAllRed - probAllBlue);

  return { valid: true, paths, totalTerminalProb, probAllRed, probAllBlue, probMixed };
}

/**
 * Probability of at least one occurring among independent events A_1 ... A_n.
 */
export function probAtLeastOneIndependent(probs: number[]): { valid: boolean; value: number; error?: string } {
  for (const p of probs) {
    if (!Number.isFinite(p) || p < 0 || p > 1) {
      return { valid: false, value: 0, error: 'All probabilities must be in [0, 1].' };
    }
  }
  const prodNone = probs.reduce((acc, p) => acc * (1 - p), 1);
  return { valid: true, value: 1 - prodNone };
}

/**
 * Computes Total Probability P(E) and full Bayesian Posterior updating P(B_k | E),
 * strictly guarding against non-1 prior sums and zero total evidence probability.
 */
export function computeBayesPartition(categories: BayesCategoryInput[]): BayesResult {
  if (!Array.isArray(categories) || categories.length < 2) {
    return { valid: false, error: 'A partition requires at least 2 disjoint categories.', priorSum: 0, totalEvidenceProb: 0, posteriorSum: null, categories: [] };
  }

  let priorSum = 0;
  for (const cat of categories) {
    if (!Number.isFinite(cat.prior) || cat.prior < -EPS || cat.prior > 1 + 1e-6) {
      return { valid: false, error: `Invalid prior probability for ${cat.label}.`, priorSum: 0, totalEvidenceProb: 0, posteriorSum: null, categories: [] };
    }
    if (!Number.isFinite(cat.likelihood) || cat.likelihood < -EPS || cat.likelihood > 1 + 1e-6) {
      return { valid: false, error: `Invalid conditional likelihood for ${cat.label}.`, priorSum: 0, totalEvidenceProb: 0, posteriorSum: null, categories: [] };
    }
    priorSum += cat.prior;
  }

  if (Math.abs(priorSum - 1) > 1e-4) {
    return {
      valid: false,
      error: `Partition priors sum to ${priorSum.toFixed(4)} ≠ 1.0000. Categories must be mutually exclusive and exhaustive.`,
      priorSum,
      totalEvidenceProb: 0,
      posteriorSum: null,
      categories: categories.map((c) => ({ ...c, jointProb: c.prior * c.likelihood, posterior: null, deltaFromPrior: null })),
    };
  }

  const joints = categories.map((c) => Math.max(0, c.prior) * Math.max(0, c.likelihood));
  const totalEvidenceProb = joints.reduce((s, v) => s + v, 0);

  if (totalEvidenceProb <= 1e-12) {
    return {
      valid: false,
      error: 'Total evidence probability P(A) = 0; conditional posterior probabilities are undefined.',
      priorSum,
      totalEvidenceProb: 0,
      posteriorSum: null,
      categories: categories.map((c, idx) => ({ ...c, jointProb: joints[idx], posterior: null, deltaFromPrior: null })),
    };
  }

  const outCats: BayesCategoryOutput[] = categories.map((c, idx) => {
    const post = joints[idx] / totalEvidenceProb;
    return {
      ...c,
      jointProb: joints[idx],
      posterior: post,
      deltaFromPrior: post - c.prior,
    };
  });
  const posteriorSum = outCats.reduce((s, c) => s + (c.posterior ?? 0), 0);

  return {
    valid: true,
    priorSum,
    totalEvidenceProb,
    posteriorSum,
    categories: outCats,
  };
}
