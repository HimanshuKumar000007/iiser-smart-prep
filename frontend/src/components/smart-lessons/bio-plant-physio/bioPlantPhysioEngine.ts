import { GLYCOLYSIS_STEPS, KREBS_STEPS } from './bioPlantPhysioData';

// ── Module 03: Water-Splitting Accounting (2H2O -> O2 + 4H+ + 4e-) ────────────
export function computeWaterSplitting(h2oCount: number): {
  valid: boolean;
  h2o: number;
  o2: number;
  protons: number;
  electrons: number;
} {
  const n = Math.max(0, h2oCount);
  if (n === 0 || !Number.isFinite(n)) {
    return { valid: false, h2o: 0, o2: 0, protons: 0, electrons: 0 };
  }
  return {
    valid: true,
    h2o: n,
    o2: n / 2,
    protons: 2 * n,
    electrons: 2 * n,
  };
}

// ── Modules 06 & 07: Calvin Cycle (C3) & C4 Energy Accounting ───────────────
export interface CalvinAccountingResult {
  valid: boolean;
  co2Fixed: number;
  rubpParticipating: number;
  pgaFormed: number;
  triosePhosphatesTotal: number;
  trioseAllocatedToRegen: number;
  netTriosePhosphateEquivalents: number;
  hexoseEquivalents: number;
  calvinAtp: number;
  c4ConcentratingAtp: number;
  totalAtpEquivalents: number;
  nadphConsumed: number;
  note: string;
}

export function computeCalvinAccounting(
  co2Fixed: number,
  isC4 = false
): CalvinAccountingResult {
  const co2 = Math.floor(co2Fixed);
  if (!Number.isFinite(co2) || co2 <= 0) {
    return {
      valid: false,
      co2Fixed: 0,
      rubpParticipating: 0,
      pgaFormed: 0,
      triosePhosphatesTotal: 0,
      trioseAllocatedToRegen: 0,
      netTriosePhosphateEquivalents: 0,
      hexoseEquivalents: 0,
      calvinAtp: 0,
      c4ConcentratingAtp: 0,
      totalAtpEquivalents: 0,
      nadphConsumed: 0,
      note: 'Select a positive multiple of 3 CO₂ (3, 6, 9, 12...) for whole net triose-phosphate output.',
    };
  }

  const isWholeTrioseMultiple = co2 % 3 === 0;
  const calvinAtp = 3 * co2;
  const c4ConcentratingAtp = isC4 ? 2 * co2 : 0;
  const nadphConsumed = 2 * co2;

  return {
    valid: isWholeTrioseMultiple,
    co2Fixed: co2,
    rubpParticipating: co2,
    pgaFormed: 2 * co2,
    triosePhosphatesTotal: 2 * co2,
    trioseAllocatedToRegen: (5 / 3) * co2,
    netTriosePhosphateEquivalents: co2 / 3,
    hexoseEquivalents: co2 / 6,
    calvinAtp,
    c4ConcentratingAtp,
    totalAtpEquivalents: calvinAtp + c4ConcentratingAtp,
    nadphConsumed,
    note: isWholeTrioseMultiple
      ? `Carbon conserved: ${co2} CO₂ + ${co2} RuBP (${5 * co2}C) → ${2 * co2} triose phosphates → ${Math.round((5 / 3) * co2)} regenerate RuBP (${5 * co2}C) + ${co2 / 3} net G3P eq (${co2}C).`
      : 'Partial triose accounting: fractional G3P output because whole net G3P export requires multiples of 3 CO₂.',
  };
}

// ── Module 09: Normalized Blackman Limiting-Factor Model ────────────────────
export function computeLimitingPhotosynthesis(params: {
  light: number;     // 0 to 100
  co2: number;       // 0 to 100 (relative scale)
  tempC: number;     // 5 to 48 C
  water: number;     // 0 to 100
  isC4: boolean;
}): {
  relativeRate: number;
  limitingFactor: 'Light' | 'CO₂ Availability' | 'Temperature' | 'Water / Stomata' | 'Balanced Optimal';
  factors: { light: number; co2: number; temp: number; water: number };
} {
  const lightFrac = Math.min(1, Math.max(0, params.light / (params.isC4 ? 85 : 65)));
  const co2Frac = Math.min(1, Math.max(0, params.co2 / (params.isC4 ? 42 : 75)));
  const waterFrac = Math.min(1, Math.max(0, params.water / 75));

  const optTemp = params.isC4 ? 36 : 24;
  const spread = params.isC4 ? 14 : 13;
  const tempDiff = (params.tempC - optTemp) / spread;
  const tempFrac = Math.max(0, Math.min(1, Math.exp(-tempDiff * tempDiff)));

  const entries: { key: 'Light' | 'CO₂ Availability' | 'Temperature' | 'Water / Stomata'; val: number }[] = [
    { key: 'Light', val: lightFrac },
    { key: 'CO₂ Availability', val: co2Frac },
    { key: 'Temperature', val: tempFrac },
    { key: 'Water / Stomata', val: waterFrac },
  ];

  let minEntry = entries[0];
  for (const e of entries) {
    if (e.val < minEntry.val) minEntry = e;
  }

  return {
    relativeRate: minEntry.val * 100,
    limitingFactor: minEntry.val > 0.94 ? 'Balanced Optimal' : minEntry.key,
    factors: {
      light: lightFrac * 100,
      co2: co2Frac * 100,
      temp: tempFrac * 100,
      water: waterFrac * 100,
    },
  };
}

// ── Modules 11–15: Shared Pathway & Respiratory ATP Balance Engine ──────────
export function computeGlycolysisTotals(glucoseCount: number): {
  valid: boolean;
  glucose: number;
  atpInvested: number;
  atpGross: number;
  netAtp: number;
  nadhCyto: number;
  pyruvate: number;
  co2: number;
} {
  const n = Math.max(0, glucoseCount);
  if (n === 0 || !Number.isFinite(n)) {
    return { valid: false, glucose: 0, atpInvested: 0, atpGross: 0, netAtp: 0, nadhCyto: 0, pyruvate: 0, co2: 0 };
  }
  let atpInvested = 0;
  let atpGross = 0;
  let nadhCyto = 0;
  let co2 = 0;
  for (const s of GLYCOLYSIS_STEPS) {
    const delta = s.atpDelta * s.multiplicity;
    if (delta < 0) atpInvested += -delta;
    else atpGross += delta;
    nadhCyto += s.nadhDelta * s.multiplicity;
    co2 += s.co2Delta * s.multiplicity;
  }
  return {
    valid: true,
    glucose: n,
    atpInvested: atpInvested * n,
    atpGross: atpGross * n,
    netAtp: (atpGross - atpInvested) * n,
    nadhCyto: nadhCyto * n,
    pyruvate: 2 * n,
    co2: co2 * n,
  };
}

export function computeFermentationTotals(
  glucoseCount: number,
  mode: 'alcoholic' | 'lactate'
): {
  valid: boolean;
  glucose: number;
  netAtp: number;
  finalProductCount: number;
  finalProductLabel: string;
  co2: number;
  netNadhAccumulation: number;
} {
  const gly = computeGlycolysisTotals(glucoseCount);
  if (!gly.valid) {
    return {
      valid: false,
      glucose: 0,
      netAtp: 0,
      finalProductCount: 0,
      finalProductLabel: mode === 'alcoholic' ? 'Ethanol' : 'Lactate',
      co2: 0,
      netNadhAccumulation: 0,
    };
  }
  return {
    valid: true,
    glucose: gly.glucose,
    netAtp: gly.netAtp,
    finalProductCount: gly.pyruvate,
    finalProductLabel: mode === 'alcoholic' ? 'Ethanol' : 'Lactate',
    co2: mode === 'alcoholic' ? gly.pyruvate : 0,
    netNadhAccumulation: 0,
  };
}

export function computePyruvateOxidationTotals(glucoseCount: number): {
  acetylCoA: number;
  nadhMito: number;
  co2: number;
  directAtp: number;
} {
  const n = Math.max(0, glucoseCount);
  const link = KREBS_STEPS[0];
  return {
    acetylCoA: 2 * n,
    nadhMito: link.nadhDelta * 2 * n,
    co2: link.co2Delta * 2 * n,
    directAtp: link.atpDelta * 2 * n,
  };
}

export function computeKrebsTotals(acetylCoACount: number): {
  acetylCoA: number;
  nadhMito: number;
  fadh2Eq: number;
  directAtpGtp: number;
  co2: number;
} {
  const turns = Math.max(0, acetylCoACount);
  let nadh = 0;
  let fadh2 = 0;
  let atp = 0;
  let co2 = 0;
  for (const s of KREBS_STEPS) {
    if (s.stepNumber === 0) continue; // link reaction counted separately
    nadh += s.nadhDelta;
    fadh2 += s.fadh2Delta;
    atp += s.atpDelta;
    co2 += s.co2Delta;
  }
  return {
    acetylCoA: turns,
    nadhMito: nadh * turns,
    fadh2Eq: fadh2 * turns,
    directAtpGtp: atp * turns,
    co2: co2 * turns,
  };
}

export type RespiratoryConvention = 'traditional_38' | 'modern_32' | 'modern_30' | 'custom';

export function computeRespiratoryBalanceSheet(params: {
  glucoseCount: number;
  convention: RespiratoryConvention;
  aerobic?: boolean;
  mitoNadhYield?: number;
  cytoNadhYield?: number;
  fadh2Yield?: number;
}): {
  valid: boolean;
  glucose: number;
  aerobic: boolean;
  directAtp: number;
  mitoNadhCount: number;
  cytoNadhCount: number;
  fadh2Count: number;
  mitoNadhAtp: number;
  cytoNadhAtp: number;
  fadh2Atp: number;
  totalAtpEquivalents: number;
  co2: number;
  assumptionLabel: string;
} {
  const aerobic = params.aerobic ?? true;
  const gly = computeGlycolysisTotals(params.glucoseCount);
  if (!gly.valid) {
    return {
      valid: false,
      glucose: 0,
      aerobic,
      directAtp: 0,
      mitoNadhCount: 0,
      cytoNadhCount: 0,
      fadh2Count: 0,
      mitoNadhAtp: 0,
      cytoNadhAtp: 0,
      fadh2Atp: 0,
      totalAtpEquivalents: 0,
      co2: 0,
      assumptionLabel: 'Enter positive glucose count (> 0).',
    };
  }

  if (!aerobic) {
    return {
      valid: true,
      glucose: gly.glucose,
      aerobic: false,
      directAtp: gly.netAtp,
      mitoNadhCount: 0,
      cytoNadhCount: 0,
      fadh2Count: 0,
      mitoNadhAtp: 0,
      cytoNadhAtp: 0,
      fadh2Atp: 0,
      totalAtpEquivalents: gly.netAtp,
      co2: gly.glucose * 2,
      assumptionLabel: 'Fermentation mode: NADH is recycled to NAD⁺; net ATP comes solely from glycolysis.',
    };
  }

  const link = computePyruvateOxidationTotals(gly.glucose);
  const krebs = computeKrebsTotals(link.acetylCoA);

  let pN = 3;
  let pC = 3;
  let pF = 2;
  let label = 'Traditional idealized textbook convention (3 ATP / NADH, 2 ATP / FADH₂ eq)';

  if (params.convention === 'modern_32') {
    pN = 2.5;
    pC = 2.5;
    pF = 1.5;
    label = 'Modern idealized yield (2.5 ATP / mito & shuttle-preserved NADH, 1.5 ATP / succinate-derived eq)';
  } else if (params.convention === 'modern_30') {
    pN = 2.5;
    pC = 1.5;
    pF = 1.5;
    label = 'Modern glycerol-3-P shuttle yield (2.5 ATP / mito NADH, 1.5 ATP / cyto NADH & FADH₂ eq)';
  } else if (params.convention === 'custom') {
    pN = Math.max(0, Math.min(4, params.mitoNadhYield ?? 2.5));
    pC = Math.max(0, Math.min(4, params.cytoNadhYield ?? 1.5));
    pF = Math.max(0, Math.min(3, params.fadh2Yield ?? 1.5));
    label = `Custom assumption (${pN} ATP/mito-NADH, ${pC} ATP/cyto-NADH, ${pF} ATP/FADH₂ eq)`;
  }

  const directAtp = gly.netAtp + krebs.directAtpGtp;
  const mitoNadhCount = link.nadhMito + krebs.nadhMito;
  const cytoNadhCount = gly.nadhCyto;
  const fadh2Count = krebs.fadh2Eq;

  const mitoNadhAtp = mitoNadhCount * pN;
  const cytoNadhAtp = cytoNadhCount * pC;
  const fadh2Atp = fadh2Count * pF;

  return {
    valid: true,
    glucose: gly.glucose,
    aerobic: true,
    directAtp,
    mitoNadhCount,
    cytoNadhCount,
    fadh2Count,
    mitoNadhAtp,
    cytoNadhAtp,
    fadh2Atp,
    totalAtpEquivalents: directAtp + mitoNadhAtp + cytoNadhAtp + fadh2Atp,
    co2: link.co2 + krebs.co2,
    assumptionLabel: label,
  };
}

// ── Module 16: Respiratory Quotient Calculator (CxHyOz -> x CO2 + y/2 H2O) ──
export function computeRespiratoryQuotient(params: {
  x: number; // C atoms
  y: number; // H atoms
  z: number; // O atoms
}): {
  valid: boolean;
  co2: number;
  o2: number;
  h2o: number;
  rq: number | null;
  error?: string;
} {
  const { x, y, z } = params;
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z) || x <= 0 || y < 0 || z < 0) {
    return {
      valid: false,
      co2: 0,
      o2: 0,
      h2o: 0,
      rq: null,
      error: 'Carbon count must be > 0 and H/O counts non-negative.',
    };
  }

  const o2 = x + y / 4 - z / 2;
  if (o2 <= 1e-9) {
    return {
      valid: false,
      co2: x,
      o2: Math.max(0, o2),
      h2o: y / 2,
      rq: null,
      error: 'Zero or non-positive O₂ requirement: ordinary finite RQ is undefined when no external O₂ is consumed.',
    };
  }

  return {
    valid: true,
    co2: x,
    o2,
    h2o: y / 2,
    rq: x / o2,
  };
}

// ── Module 18: Quantitative Growth Curve Engine ─────────────────────────────
export type GrowthModelType = 'arithmetic' | 'exponential' | 'discrete' | 'logistic';

export function computeGrowthState(params: {
  model: GrowthModelType;
  w0: number;
  rate: number;
  time: number;
  carryingCapacityK?: number;
}): {
  valid: boolean;
  size: number;
  agr: number;
  rgr: number;
  error?: string;
} {
  const { model, w0, rate, time, carryingCapacityK = 100 } = params;
  if (!Number.isFinite(w0) || w0 <= 0 || !Number.isFinite(rate) || rate < 0 || !Number.isFinite(time) || time < 0) {
    return {
      valid: false,
      size: 0,
      agr: 0,
      rgr: 0,
      error: 'Initial size W₀ must be > 0, and growth rate & time must be non-negative.',
    };
  }

  switch (model) {
    case 'arithmetic': {
      const size = w0 + rate * time;
      return {
        valid: true,
        size,
        agr: rate,
        rgr: rate / size,
      };
    }
    case 'exponential': {
      const size = w0 * Math.exp(rate * time);
      return {
        valid: true,
        size,
        agr: rate * size,
        rgr: rate,
      };
    }
    case 'discrete': {
      // Here time = number of division cycles k
      const size = w0 * Math.pow(2, time);
      return {
        valid: true,
        size,
        agr: Math.LN2 * size,
        rgr: Math.LN2,
      };
    }
    case 'logistic': {
      const K = carryingCapacityK;
      if (!Number.isFinite(K) || K <= w0) {
        return {
          valid: false,
          size: w0,
          agr: 0,
          rgr: 0,
          error: 'Carrying capacity K must be strictly greater than initial size W₀.',
        };
      }
      const size = K / (1 + ((K - w0) / w0) * Math.exp(-rate * time));
      const agr = rate * size * (1 - size / K);
      const rgr = rate * (1 - size / K);
      return {
        valid: true,
        size,
        agr,
        rgr,
      };
    }
  }
}

export function computeFiniteGrowthRates(
  w1: number,
  w2: number,
  t1: number,
  t2: number
): { valid: boolean; agr: number; rgrLog: number; error?: string } {
  const dt = t2 - t1;
  if (!Number.isFinite(dt) || dt <= 0 || w1 <= 0 || w2 <= 0) {
    return {
      valid: false,
      agr: 0,
      rgrLog: 0,
      error: 'Requires t₂ > t₁ and positive sizes W₁, W₂ > 0.',
    };
  }
  return {
    valid: true,
    agr: (w2 - w1) / dt,
    rgrLog: (Math.log(w2) - Math.log(w1)) / dt,
  };
}
