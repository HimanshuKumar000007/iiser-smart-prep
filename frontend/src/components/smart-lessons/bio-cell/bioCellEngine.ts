// ── Module 01: Cell Geometry (SA/V) ─────────────────────────────────────────
export function computeCellGeometry(
  shape: 'cube' | 'sphere',
  dimensionUm: number
): { saUm2: number; volumeUm3: number; saToVolPerUm: number } {
  const d = Math.max(0.1, dimensionUm);
  if (shape === 'cube') {
    const sa = 6 * d * d;
    const vol = d * d * d;
    return { saUm2: sa, volumeUm3: vol, saToVolPerUm: 6 / d };
  }
  const sa = 4 * Math.PI * d * d;
  const vol = (4 / 3) * Math.PI * d * d * d;
  return { saUm2: sa, volumeUm3: vol, saToVolPerUm: 3 / d };
}

// ── Module 12: Linear Polypeptide Bond Counter ──────────────────────────────
export function computePeptideBondCount(residueCount: number): number {
  const n = Math.floor(residueCount);
  return n > 1 ? n - 1 : 0;
}

// ── Module 14: DNA Complementary & Chargaff Calculator ───────────────────────
export function analyzeDnaStrand(input: string): {
  valid: boolean;
  cleaned5to3: string;
  alignedComplement3to5: string;
  reverseComplement5to3: string;
  nAT: number;
  nGC: number;
  gcPercent: number;
  hBonds: number;
} {
  const trimmed = input.trim().toUpperCase();
  const invalidMatch = /[^ATGC\s\-53′']/i.test(trimmed);
  const cleaned = trimmed.replace(/[^ATGC]/g, '');
  if (!cleaned || invalidMatch) {
    const fallback = 'ATGCC';
    return analyzeDnaStrand(fallback);
  }
  const map: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };
  let alignedComplement3to5 = '';
  let nAT = 0;
  let nGC = 0;
  for (const base of cleaned) {
    alignedComplement3to5 += map[base];
    if (base === 'A' || base === 'T') nAT++;
    else nGC++;
  }
  const reverseComplement5to3 = alignedComplement3to5.split('').reverse().join('');
  return {
    valid: true,
    cleaned5to3: cleaned,
    alignedComplement3to5,
    reverseComplement5to3,
    nAT,
    nGC,
    gcPercent: (nGC / cleaned.length) * 100,
    hBonds: 2 * nAT + 3 * nGC,
  };
}

export function computeChargaffPercentages(percentA: number): {
  A: number;
  T: number;
  G: number;
  C: number;
} {
  const A = Math.min(50, Math.max(0, percentA));
  const T = A;
  const remaining = Math.max(0, 100 - (A + T));
  return { A, T, G: remaining / 2, C: remaining / 2 };
}

// ── Module 15: Michaelis–Menten & Reversible Inhibition Kinetics Engine ─────
export type InhibitionMode = 'none' | 'competitive' | 'noncompetitive' | 'uncompetitive';

export function computeInhibitionParams(
  mode: InhibitionMode,
  alphaFactor = 2
): { alpha: number; alphaPrime: number } {
  const f = Math.max(1, alphaFactor);
  switch (mode) {
    case 'competitive':
      return { alpha: f, alphaPrime: 1 };
    case 'noncompetitive':
      return { alpha: f, alphaPrime: f };
    case 'uncompetitive':
      return { alpha: 1, alphaPrime: f };
    case 'none':
    default:
      return { alpha: 1, alphaPrime: 1 };
  }
}

export function computeEnzymeVelocity(params: {
  substrateS: number;
  vmax: number;
  km: number;
  alpha?: number;
  alphaPrime?: number;
}): {
  velocity: number;
  apparentVmax: number;
  apparentKm: number;
} {
  const S = Math.max(0, params.substrateS);
  const Vmax = Math.max(0, params.vmax);
  const Km = Math.max(1e-6, params.km);
  const alpha = Math.max(1, params.alpha ?? 1);
  const alphaPrime = Math.max(1, params.alphaPrime ?? 1);

  const velocity = S === 0 ? 0 : (Vmax * S) / (alpha * Km + alphaPrime * S);
  return {
    velocity,
    apparentVmax: Vmax / alphaPrime,
    apparentKm: (alpha * Km) / alphaPrime,
  };
}

// ── Modules 16–18: Shared Chromosome & Cell-Division State Engine ────────────
export interface SimulatedChromosome {
  id: string;
  pairId: number;
  parental: 'maternal' | 'paternal';
  replicated: boolean; // false = 1 chromatid, true = 2 sister chromatids
  crossingOver: boolean;
}

export type MitosisStageKey =
  | 'g1'
  | 's'
  | 'g2'
  | 'prophase'
  | 'metaphase'
  | 'anaphase'
  | 'telophase'
  | 'cytokinesis';

export type MeiosisStageKey =
  | 'g1'
  | 's'
  | 'leptotene'
  | 'zygotene'
  | 'pachytene'
  | 'diplotene'
  | 'diakinesis'
  | 'metaphase_1'
  | 'anaphase_1'
  | 'telophase_1'
  | 'interkinesis'
  | 'metaphase_2'
  | 'anaphase_2'
  | 'telophase_2';

export interface DivisionStateSnapshot {
  stageLabel: string;
  chromosomes: SimulatedChromosome[];
  chromosomeCount: number;
  chromatidOrUnitCount: number;
  dnaContent: '1C' | '2C' | '2C → 4C' | '4C';
  ploidy: '2n — Diploid' | 'n — Haploid';
  countingBoundary: string;
  nuclearEnvelope: 'Intact' | 'Breaking down' | 'Absent' | 'Reforming';
  notes: string;
}

function makeChromosomes(pairs: number, replicated: boolean, splitToHaploid = false, crossingOver = false): SimulatedChromosome[] {
  const list: SimulatedChromosome[] = [];
  for (let p = 1; p <= pairs; p++) {
    list.push({
      id: `chr-p${p}-m`,
      pairId: p,
      parental: 'maternal',
      replicated,
      crossingOver,
    });
    if (!splitToHaploid) {
      list.push({
        id: `chr-p${p}-p`,
        pairId: p,
        parental: 'paternal',
        replicated,
        crossingOver,
      });
    }
  }
  return list;
}

export function simulateMitosisState(pairs: number, stage: MitosisStageKey): DivisionStateSnapshot {
  const n = Math.max(1, Math.min(4, Math.floor(pairs)));
  switch (stage) {
    case 'g1': {
      const chrs = makeChromosomes(n, false);
      return {
        stageLabel: 'G1 Interphase',
        chromosomes: chrs,
        chromosomeCount: chrs.length,
        chromatidOrUnitCount: chrs.length,
        dnaContent: '2C',
        ploidy: '2n — Diploid',
        countingBoundary: 'Per Undivided Cell',
        nuclearEnvelope: 'Intact',
        notes: 'Cell grows metabolically; each chromosome consists of 1 unreplicated chromatid.',
      };
    }
    case 's': {
      const chrs = makeChromosomes(n, true);
      return {
        stageLabel: 'S Phase (DNA Synthesis)',
        chromosomes: chrs,
        chromosomeCount: chrs.length,
        chromatidOrUnitCount: chrs.length * 2,
        dnaContent: '2C → 4C',
        ploidy: '2n — Diploid',
        countingBoundary: 'Per Undivided Cell',
        nuclearEnvelope: 'Intact',
        notes: 'DNA duplicates from 2C to 4C, forming sister chromatids held at ONE centromere — chromosome number stays 2n!',
      };
    }
    case 'g2':
    case 'prophase':
    case 'metaphase': {
      const chrs = makeChromosomes(n, true);
      const labelMap = {
        g2: 'G2 Interphase',
        prophase: 'Prophase / Prometaphase',
        metaphase: 'Metaphase',
      };
      return {
        stageLabel: labelMap[stage],
        chromosomes: chrs,
        chromosomeCount: chrs.length,
        chromatidOrUnitCount: chrs.length * 2,
        dnaContent: '4C',
        ploidy: '2n — Diploid',
        countingBoundary: 'Per Undivided Cell',
        nuclearEnvelope: stage === 'g2' ? 'Intact' : stage === 'prophase' ? 'Breaking down' : 'Absent',
        notes:
          stage === 'metaphase'
            ? 'All replicated chromosomes align independently along the equatorial metaphase plate; bipolar kinetochore fibres attach sister kinetochores.'
            : 'Chromatin condenses into visible sister-chromatid chromosomes.',
      };
    }
    case 'anaphase': {
      // Centromeres split: each sister chromatid becomes an independent daughter chromosome in the undivided cell!
      const doubleSet = [...makeChromosomes(n, false), ...makeChromosomes(n, false)];
      return {
        stageLabel: 'Anaphase',
        chromosomes: doubleSet,
        chromosomeCount: doubleSet.length,
        chromatidOrUnitCount: doubleSet.length,
        dnaContent: '4C',
        ploidy: '2n — Diploid',
        countingBoundary: `Entire Undivided Cell (${n * 2} daughter chromosomes moving toward EACH pole)`,
        nuclearEnvelope: 'Absent',
        notes: 'Sister chromatids separate at centromeres → counted as independent daughter chromosomes! Do NOT label the transient cell tetraploid.',
      };
    }
    case 'telophase':
    case 'cytokinesis': {
      const chrs = makeChromosomes(n, false);
      return {
        stageLabel: stage === 'telophase' ? 'Telophase (Per New Nucleus)' : 'Completed Daughter Cell (After Cytokinesis)',
        chromosomes: chrs,
        chromosomeCount: chrs.length,
        chromatidOrUnitCount: chrs.length,
        dnaContent: '2C',
        ploidy: '2n — Diploid',
        countingBoundary: 'Per Completed Daughter Nucleus / Cell',
        nuclearEnvelope: 'Reforming',
        notes: 'Animal cells divide centripetally by cleavage furrow; walled plant cells build a centrifugal cell plate via phragmoplast.',
      };
    }
  }
}

export function simulateMeiosisState(pairs: number, stage: MeiosisStageKey): DivisionStateSnapshot {
  const n = Math.max(1, Math.min(4, Math.floor(pairs)));
  switch (stage) {
    case 'g1': {
      const chrs = makeChromosomes(n, false);
      return {
        stageLabel: 'Premeiotic G1',
        chromosomes: chrs,
        chromosomeCount: chrs.length,
        chromatidOrUnitCount: chrs.length,
        dnaContent: '2C',
        ploidy: '2n — Diploid',
        countingBoundary: 'Per Premeiotic Cell',
        nuclearEnvelope: 'Intact',
        notes: 'Diploid germ/spore-mother cell prior to DNA replication.',
      };
    }
    case 's':
    case 'leptotene':
    case 'zygotene':
    case 'pachytene':
    case 'diplotene':
    case 'diakinesis':
    case 'metaphase_1': {
      const chrs = makeChromosomes(n, true, false, stage === 'pachytene' || stage === 'diplotene' || stage === 'diakinesis' || stage === 'metaphase_1');
      const desc: Record<string, string> = {
        s: 'Premeiotic S doubles DNA content to 4C; no second S phase occurs after Meiosis I.',
        leptotene: 'Leptotene: Chromosomes condense as visible threads attached to nuclear lamina.',
        zygotene: 'Zygotene: Homologous chromosomes pair via Synapsis forming bivalents held by the Synaptonemal Complex.',
        pachytene: 'Pachytene: Bivalents display clear 4-chromatid Tetrads; crossing over exchanges segments between NON-SISTER chromatids.',
        diplotene: 'Diplotene: Synaptonemal complex dissolves; homologs stay linked at X-shaped Chiasmata.',
        diakinesis: 'Diakinesis: Terminalisation of chiasmata, nucleolus disappears & nuclear envelope breaks down.',
        metaphase_1: `Metaphase I: ${n} bivalents align on equatorial plates in random maternal/paternal orientations (2^${n} = ${Math.pow(2, n)} possible independent-assortment combinations).`,
      };
      return {
        stageLabel: stage.replace('_', ' ').toUpperCase(),
        chromosomes: chrs,
        chromosomeCount: chrs.length,
        chromatidOrUnitCount: chrs.length * 2,
        dnaContent: '4C',
        ploidy: '2n — Diploid',
        countingBoundary: 'Per Meiocyte (Undivided Cell)',
        nuclearEnvelope: stage === 'diakinesis' || stage === 'metaphase_1' ? 'Absent' : 'Intact',
        notes: desc[stage],
      };
    }
    case 'anaphase_1': {
      const chrs = makeChromosomes(n, true, false, true);
      return {
        stageLabel: 'Anaphase I (Reductional Segregation)',
        chromosomes: chrs,
        chromosomeCount: chrs.length,
        chromatidOrUnitCount: chrs.length * 2,
        dnaContent: '4C',
        ploidy: '2n — Diploid',
        countingBoundary: `Entire Undivided Cell (${n} replicated homologs moving to EACH pole)`,
        nuclearEnvelope: 'Absent',
        notes: 'Homologous chromosomes separate to opposite poles while sister chromatids remain attached at each centromere!',
      };
    }
    case 'telophase_1':
    case 'interkinesis':
    case 'metaphase_2': {
      const chrs = makeChromosomes(n, true, true, true);
      return {
        stageLabel: stage === 'telophase_1' ? 'Telophase I / Meiosis I Product' : stage === 'interkinesis' ? 'Interkinesis (Zero DNA Replication)' : 'Metaphase II',
        chromosomes: chrs,
        chromosomeCount: chrs.length,
        chromatidOrUnitCount: chrs.length * 2,
        dnaContent: '2C',
        ploidy: 'n — Haploid',
        countingBoundary: 'Per Daughter Nucleus / Secondary Cell',
        nuclearEnvelope: stage === 'metaphase_2' ? 'Absent' : 'Reforming',
        notes: 'Each product now holds n replicated chromosomes (2C DNA) — reductional division is complete; Interkinesis has NO S phase.',
      };
    }
    case 'anaphase_2': {
      const chrs = [...makeChromosomes(n, false, true, true), ...makeChromosomes(n, false, true, true)];
      return {
        stageLabel: 'Anaphase II (Equational Separation)',
        chromosomes: chrs,
        chromosomeCount: chrs.length,
        chromatidOrUnitCount: chrs.length,
        dnaContent: '2C',
        ploidy: 'n — Haploid',
        countingBoundary: `Per Undivided Secondary Cell (${n} unreplicated chromosomes per pole)`,
        nuclearEnvelope: 'Absent',
        notes: 'Sister chromatids finally separate at centromeres and migrate toward opposite poles.',
      };
    }
    case 'telophase_2': {
      const chrs = makeChromosomes(n, false, true, true);
      return {
        stageLabel: 'Telophase II — Each Final Haploid Product (1 of 4)',
        chromosomes: chrs,
        chromosomeCount: chrs.length,
        chromatidOrUnitCount: chrs.length,
        dnaContent: '1C',
        ploidy: 'n — Haploid',
        countingBoundary: 'Per Final Haploid Daughter Cell (4 products total)',
        nuclearEnvelope: 'Reforming',
        notes: 'Four genetically recombined haploid (n, 1C) nuclei form; animals yield gametes, whereas plants yield haploid spores.',
      };
    }
  }
}
