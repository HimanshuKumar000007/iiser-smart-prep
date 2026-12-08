// Shared, Numerically Stable Statistics Engine
// Supports ungrouped data, discrete frequency distributions, continuous grouped data
// (direct, assumed mean, and step-deviation methods), affine transformations, and CV.

export interface UngroupedStatsResult {
  valid: boolean;
  error?: string;
  n: number;
  sum: number;
  mean: number;
  median: number;
  min: number;
  max: number;
  range: number;
  meanDevMean: number;
  meanDevMedian: number;
  variance: number; // Stable two-pass population variance (1/n sum (x - mean)^2)
  shortcutVariance: number; // Educational comparison: mean(x^2) - mean^2 clamped for display
  stdDev: number;
  cv: number | null; // null if mean == 0
  deviationsFromMean: number[];
}

export interface DiscreteFreqRow {
  x: number;
  f: number;
}

export interface DiscreteFreqStatsResult {
  valid: boolean;
  error?: string;
  totalFreq: number;
  mean: number;
  median: number;
  range: number;
  meanDevMean: number;
  meanDevMedian: number;
  variance: number;
  stdDev: number;
  cv: number | null;
}

export interface GroupedClassRow {
  lower: number;
  upper: number;
  f: number;
}

export interface GroupedComputedRow extends GroupedClassRow {
  width: number;
  classMark: number;
  cumulativeFreq: number;
  freqDensity: number;
  fx: number;
  fx2: number;
  absDevMean: number;
  fAbsDevMean: number;
  sqDevMean: number;
  fSqDevMean: number;
  dAssumed: number; // x_i - A
  uStep: number; // (x_i - A) / h
}

export interface GroupedStatsResult {
  valid: boolean;
  error?: string;
  totalFreq: number;
  meanDirect: number;
  meanAssumed: number;
  meanStep: number;
  medianEstimate: number | null;
  rangeEstimate: number;
  meanDevEstimate: number;
  varianceDirect: number;
  varianceAssumed: number;
  varianceStep: number;
  stdDev: number;
  cv: number | null;
  assumedMean: number;
  stepScale: number;
  rows: GroupedComputedRow[];
}

/**
 * Computes comprehensive ungrouped statistics using stable two-pass variance.
 */
export function computeUngroupedStats(rawValues: number[]): UngroupedStatsResult {
  if (!Array.isArray(rawValues) || rawValues.length === 0) {
    return {
      valid: false,
      error: 'Dataset cannot be empty.',
      n: 0,
      sum: 0,
      mean: 0,
      median: 0,
      min: 0,
      max: 0,
      range: 0,
      meanDevMean: 0,
      meanDevMedian: 0,
      variance: 0,
      shortcutVariance: 0,
      stdDev: 0,
      cv: null,
      deviationsFromMean: [],
    };
  }
  for (const v of rawValues) {
    if (typeof v !== 'number' || !Number.isFinite(v)) {
      return {
        valid: false,
        error: 'All observations must be finite real numbers.',
        n: 0,
        sum: 0,
        mean: 0,
        median: 0,
        min: 0,
        max: 0,
        range: 0,
        meanDevMean: 0,
        meanDevMedian: 0,
        variance: 0,
        shortcutVariance: 0,
        stdDev: 0,
        cv: null,
        deviationsFromMean: [],
      };
    }
  }

  const n = rawValues.length;
  const sum = rawValues.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;

  const sorted = [...rawValues].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[n - 1];
  const range = max - min;
  const median = n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;

  const deviationsFromMean = rawValues.map((x) => x - mean);
  const absMeanSum = deviationsFromMean.reduce((acc, d) => acc + Math.abs(d), 0);
  const absMedSum = rawValues.reduce((acc, x) => acc + Math.abs(x - median), 0);

  // Two-pass stable variance avoids catastrophic cancellation when x >> spread
  const sqSum = deviationsFromMean.reduce((acc, d) => acc + d * d, 0);
  const variance = sqSum / n;
  const stdDev = Math.sqrt(Math.max(0, variance));

  const meanSq = rawValues.reduce((acc, x) => acc + x * x, 0) / n;
  const rawShortcut = meanSq - mean * mean;
  const shortcutVariance = rawShortcut < 0 && rawShortcut > -1e-9 ? 0 : rawShortcut;

  const cv = Math.abs(mean) < 1e-12 ? null : (stdDev / Math.abs(mean)) * 100;

  return {
    valid: true,
    n,
    sum,
    mean,
    median,
    min,
    max,
    range,
    meanDevMean: absMeanSum / n,
    meanDevMedian: absMedSum / n,
    variance,
    shortcutVariance,
    stdDev,
    cv,
    deviationsFromMean,
  };
}

/**
 * Computes exact weighted statistics for discrete frequency distributions.
 */
export function computeDiscreteFreqStats(rows: DiscreteFreqRow[]): DiscreteFreqStatsResult {
  if (!Array.isArray(rows) || rows.length === 0) {
    return { valid: false, error: 'Frequency table is empty.', totalFreq: 0, mean: 0, median: 0, range: 0, meanDevMean: 0, meanDevMedian: 0, variance: 0, stdDev: 0, cv: null };
  }
  let totalFreq = 0;
  for (const r of rows) {
    if (!Number.isFinite(r.x) || !Number.isFinite(r.f) || r.f < 0) {
      return { valid: false, error: 'Values must be finite and frequencies must be nonnegative.', totalFreq: 0, mean: 0, median: 0, range: 0, meanDevMean: 0, meanDevMedian: 0, variance: 0, stdDev: 0, cv: null };
    }
    totalFreq += r.f;
  }
  if (totalFreq <= 0) {
    return { valid: false, error: 'Total frequency N must be strictly positive.', totalFreq: 0, mean: 0, median: 0, range: 0, meanDevMean: 0, meanDevMedian: 0, variance: 0, stdDev: 0, cv: null };
  }

  const positiveRows = rows.filter((r) => r.f > 0).sort((a, b) => a.x - b.x);
  const min = positiveRows[0].x;
  const max = positiveRows[positiveRows.length - 1].x;
  const mean = positiveRows.reduce((s, r) => s + r.f * r.x, 0) / totalFreq;

  // Weighted median at N/2
  let cum = 0;
  let median = positiveRows[0].x;
  const half = totalFreq / 2;
  for (let i = 0; i < positiveRows.length; i++) {
    cum += positiveRows[i].f;
    if (cum > half || Math.abs(cum - half) < 1e-12) {
      if (Math.abs(cum - half) < 1e-12 && i + 1 < positiveRows.length && Number.isInteger(totalFreq) && totalFreq % 2 === 0) {
        median = (positiveRows[i].x + positiveRows[i + 1].x) / 2;
      } else {
        median = positiveRows[i].x;
      }
      break;
    }
  }

  const meanDevMean = positiveRows.reduce((s, r) => s + r.f * Math.abs(r.x - mean), 0) / totalFreq;
  const meanDevMedian = positiveRows.reduce((s, r) => s + r.f * Math.abs(r.x - median), 0) / totalFreq;
  const variance = positiveRows.reduce((s, r) => s + r.f * (r.x - mean) ** 2, 0) / totalFreq;
  const stdDev = Math.sqrt(Math.max(0, variance));
  const cv = Math.abs(mean) < 1e-12 ? null : (stdDev / Math.abs(mean)) * 100;

  return {
    valid: true,
    totalFreq,
    mean,
    median,
    range: max - min,
    meanDevMean,
    meanDevMedian,
    variance,
    stdDev,
    cv,
  };
}

/**
 * Computes continuous grouped-data estimates using Direct, Assumed Mean, and Step-Deviation methods,
 * validating nonoverlapping ordered boundaries, nonnegative frequencies, and valid step scaling h > 0.
 */
export function computeGroupedStats(
  classes: GroupedClassRow[],
  assumedA?: number,
  stepH?: number
): GroupedStatsResult {
  const emptyFail = (error: string): GroupedStatsResult => ({
    valid: false,
    error,
    totalFreq: 0,
    meanDirect: 0,
    meanAssumed: 0,
    meanStep: 0,
    medianEstimate: null,
    rangeEstimate: 0,
    meanDevEstimate: 0,
    varianceDirect: 0,
    varianceAssumed: 0,
    varianceStep: 0,
    stdDev: 0,
    cv: null,
    assumedMean: 0,
    stepScale: 1,
    rows: [],
  });

  if (!Array.isArray(classes) || classes.length === 0) {
    return emptyFail('Grouped table cannot be empty.');
  }

  const sorted = [...classes].sort((a, b) => a.lower - b.lower);
  let totalFreq = 0;
  for (let i = 0; i < sorted.length; i++) {
    const c = sorted[i];
    if (!Number.isFinite(c.lower) || !Number.isFinite(c.upper) || !Number.isFinite(c.f)) {
      return emptyFail('Class boundaries and frequencies must be finite.');
    }
    if (c.upper <= c.lower) {
      return emptyFail(`Invalid class [${c.lower}, ${c.upper}]: upper boundary must exceed lower boundary.`);
    }
    if (c.f < 0) {
      return emptyFail('Frequencies cannot be negative.');
    }
    if (i > 0 && c.lower < sorted[i - 1].upper - 1e-9) {
      return emptyFail('Class intervals must not overlap.');
    }
    totalFreq += c.f;
  }

  if (totalFreq <= 0) {
    return emptyFail('Total frequency N must be positive.');
  }

  const midIdx = Math.floor(sorted.length / 2);
  const defaultA = (sorted[midIdx].lower + sorted[midIdx].upper) / 2;
  const A = assumedA !== undefined && Number.isFinite(assumedA) ? assumedA : defaultA;

  const firstWidth = sorted[0].upper - sorted[0].lower;
  const h = stepH !== undefined ? stepH : firstWidth;
  if (!Number.isFinite(h) || h <= 0) {
    return emptyFail('Step-deviation scaling factor h must be strictly positive.');
  }

  // Pass 1: class marks, cumulative frequencies, weighted mean
  let cum = 0;
  let sumFx = 0;
  let sumFd = 0;
  let sumFu = 0;
  const baseRows = sorted.map((c) => {
    const width = c.upper - c.lower;
    const classMark = (c.lower + c.upper) / 2;
    cum += c.f;
    const fx = c.f * classMark;
    const dAssumed = classMark - A;
    const uStep = dAssumed / h;
    sumFx += fx;
    sumFd += c.f * dAssumed;
    sumFu += c.f * uStep;
    return {
      ...c,
      width,
      classMark,
      cumulativeFreq: cum,
      freqDensity: c.f / width,
      fx,
      fx2: c.f * classMark * classMark,
      dAssumed,
      uStep,
    };
  });

  const meanDirect = sumFx / totalFreq;
  const meanAssumed = A + sumFd / totalFreq;
  const meanStep = A + h * (sumFu / totalFreq);

  // Median estimate via standard linear interpolation M = l + ((N/2 - F)/f) * width
  let medianEstimate: number | null = null;
  const halfN = totalFreq / 2;
  for (let i = 0; i < baseRows.length; i++) {
    if (baseRows[i].cumulativeFreq >= halfN && baseRows[i].f > 0) {
      const prevF = i > 0 ? baseRows[i - 1].cumulativeFreq : 0;
      medianEstimate = baseRows[i].lower + ((halfN - prevF) / baseRows[i].f) * baseRows[i].width;
      break;
    }
  }

  // Pass 2: deviations and stable two-pass variance + assumed mean + step-deviation verification
  let sumFAbsDev = 0;
  let sumFSqDev = 0;
  let sumFd2 = 0;
  let sumFu2 = 0;

  const rows: GroupedComputedRow[] = baseRows.map((r) => {
    const absDevMean = Math.abs(r.classMark - meanDirect);
    const fAbsDevMean = r.f * absDevMean;
    const sqDevMean = (r.classMark - meanDirect) ** 2;
    const fSqDevMean = r.f * sqDevMean;
    sumFAbsDev += fAbsDevMean;
    sumFSqDev += fSqDevMean;
    sumFd2 += r.f * r.dAssumed * r.dAssumed;
    sumFu2 += r.f * r.uStep * r.uStep;
    return { ...r, absDevMean, fAbsDevMean, sqDevMean, fSqDevMean };
  });

  const varianceDirect = sumFSqDev / totalFreq;
  const varianceAssumed = Math.max(0, sumFd2 / totalFreq - (sumFd / totalFreq) ** 2);
  const varianceStep = Math.max(0, h * h * (sumFu2 / totalFreq - (sumFu / totalFreq) ** 2));
  const stdDev = Math.sqrt(Math.max(0, varianceDirect));
  const cv = Math.abs(meanDirect) < 1e-12 ? null : (stdDev / Math.abs(meanDirect)) * 100;

  return {
    valid: true,
    totalFreq,
    meanDirect,
    meanAssumed,
    meanStep,
    medianEstimate,
    rangeEstimate: sorted[sorted.length - 1].upper - sorted[0].lower,
    meanDevEstimate: sumFAbsDev / totalFreq,
    varianceDirect,
    varianceAssumed,
    varianceStep,
    stdDev,
    cv,
    assumedMean: A,
    stepScale: h,
    rows,
  };
}

/**
 * Applies y = a*x + b to an ungrouped dataset, returning both original and transformed statistics.
 */
export function transformStatsDataset(
  values: number[],
  a: number,
  b: number
): {
  original: UngroupedStatsResult;
  transformed: UngroupedStatsResult;
  transformedValues: number[];
} {
  const original = computeUngroupedStats(values);
  const transformedValues = values.map((x) => a * x + b);
  const transformed = computeUngroupedStats(transformedValues);
  return { original, transformed, transformedValues };
}
