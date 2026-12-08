import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';
import {
  simulateMeiosisState,
  MeiosisStageKey,
} from './bioCellEngine';
import { CellDivisionStageSvg } from './diagrams/CellDivisionDiagrams';

const PROPHASE_I_STAGES: { key: MeiosisStageKey; label: string }[] = [
  { key: 'leptotene', label: 'Leptotene' },
  { key: 'zygotene', label: 'Zygotene' },
  { key: 'pachytene', label: 'Pachytene' },
  { key: 'diplotene', label: 'Diplotene' },
  { key: 'diakinesis', label: 'Diakinesis' },
];

export const Module18Meiosis: React.FC = () => {
  const [pairs, setPairs] = useState(2); // 2n = 4
  const [stage, setStage] = useState<MeiosisStageKey>('pachytene');

  const snapshot = simulateMeiosisState(pairs, stage);
  const assortmentCombos = Math.pow(2, pairs);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Reduction Division (Meiosis I) Followed by Equational Separation (Meiosis II)
        </h3>
        <p>
          <strong>Meiosis</strong> consists of ONE round of premeiotic DNA replication (2C → 4C in S phase) followed by TWO sequential nuclear divisions—reducing chromosome number by half (<strong>2n → n</strong>) to produce 4 genetically recombined haploid products (gametes in animals; haploid spores in plants).
        </p>
        <div className="rounded-xl border border-white/10 bg-[#080D1B] p-4 space-y-1.5 text-sm">
          <div className="font-bold text-amber-300">Five Substages of Prophase I (Memorize Sequence &amp; Molecular Events!)</div>
          <p><strong>1. Leptotene:</strong> Thin chromatin threads gradually condense inside the nucleus.</p>
          <p><strong>2. Zygotene:</strong> Homologous chromosomes pair via <strong>synapsis</strong>, zipped together by the proteinaceous <strong>synaptonemal complex</strong> to form <strong>bivalents / tetrads</strong>.</p>
          <p><strong>3. Pachytene:</strong> Four chromatids of each bivalent become sharply visible; recombination nodules catalyse <strong>crossing over</strong> (recombinase-mediated reciprocal exchange between <strong>NON-SISTER chromatids</strong> of homologous chromosomes).</p>
          <p><strong>4. Diplotene:</strong> Synaptonemal complex dissolves; homologs stay linked at X-shaped crossover points called <strong>chiasmata</strong> (can arrest for months/years in vertebrate primary oocytes!).</p>
          <p><strong>5. Diakinesis:</strong> <strong>Terminalisation of chiasmata</strong>, chromosomes fully condense, nucleolus disappears, and nuclear envelope breaks down cleanly.</p>
        </div>
        <p className="text-sm text-slate-300">
          In <strong>Metaphase I</strong>, <em>bivalents</em> align across two equatorial planes independently—generating <strong>2ⁿ random parental combinations</strong> (e.g., 2²³ ≈ 8.4 × 10⁶ in humans!). In <strong>Anaphase I</strong>, whole homologous chromosomes separate to opposite poles while <strong>sister chromatids stay joined at each centromere</strong>. Brief <strong>Interkinesis</strong> involves <strong>ZERO DNA replication</strong> before <strong>Meiosis II</strong> acts like haploid mitosis, splitting sister chromatids in <strong>Anaphase II</strong>!
        </p>
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs sm:text-sm text-emerald-200">
          <strong>Supporting Genetics Bridge (Nondisjunction):</strong> Failure of homologous chromosomes to separate in Anaphase I (yielding n+1 and n−1 gametes) or sister chromatids to separate in Anaphase II causes aneuploidies such as human Trisomy 21 (Down syndrome) or Monosomy X (Turner syndrome).
        </div>
      </section>

      {/* Flagship Lab 18 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Flagship Interactive Laboratory • 18
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Meiosis I &amp; II, Prophase I Crossing-Over &amp; Independent Assortment Studio
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className="text-slate-400">Homologous Pairs (n):</span>
          {[1, 2, 3].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPairs(p)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                pairs === p ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              2n = {p * 2} (2ⁿ = {Math.pow(2, p)})
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <div className="text-[11px] font-mono text-amber-300 uppercase">Prophase I Substages (Crossing Over)</div>
          <div className="flex flex-wrap gap-1.5 text-xs font-mono">
            {PROPHASE_I_STAGES.map((sub) => (
              <button
                key={sub.key}
                type="button"
                onClick={() => setStage(sub.key)}
                className={`px-2.5 py-1.5 rounded-xl cursor-pointer border ${
                  stage === sub.key ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>

          <div className="text-[11px] font-mono text-emerald-300 uppercase pt-1">Meiosis Progression &amp; Ploidy Transitions</div>
          <div className="flex flex-wrap gap-1.5 text-xs font-mono">
            {([
              ['g1', 'Premeiotic G₁'],
              ['s', 'Premeiotic S'],
              ['metaphase_1', 'Metaphase I'],
              ['anaphase_1', 'Anaphase I (Reduct.)'],
              ['telophase_1', 'Telophase I'],
              ['interkinesis', 'Interkinesis (0 S)'],
              ['metaphase_2', 'Metaphase II'],
              ['anaphase_2', 'Anaphase II (Equat.)'],
              ['telophase_2', 'Telophase II (n, 1C)'],
            ] as const).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setStage(k)}
                className={`px-2.5 py-1.5 rounded-xl cursor-pointer border ${
                  stage === k ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <CellDivisionStageSvg mode="meiosis" snapshot={snapshot} />
          <div className="space-y-3 text-xs">
            <div className="text-amber-300 font-bold text-sm">{snapshot.stageLabel}</div>
            <div className="grid grid-cols-3 gap-2 font-mono text-center">
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">Chromosomes</div>
                <strong className="text-sky-300">{snapshot.chromosomeCount}</strong>
              </div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">Chromatids</div>
                <strong className="text-emerald-300">{snapshot.chromatidOrUnitCount}</strong>
              </div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">Ploidy &amp; DNA</div>
                <strong className="text-amber-300">{snapshot.dnaContent}</strong>
              </div>
            </div>
            <div className="rounded-lg bg-white/5 px-3 py-2 border border-white/10 text-sky-200 font-mono">
              Boundary: {snapshot.countingBoundary} · Ploidy: {snapshot.ploidy}
            </div>
            <div className="rounded-lg bg-emerald-950/35 px-3 py-2 border border-emerald-500/20 text-emerald-200 font-mono">
              Independent Assortment Combinations (without crossing over): 2^{pairs} = {assortmentCombos}
            </div>
            <p className="text-slate-300">{snapshot.notes}</p>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title={`Mitosis vs Meiosis & 2n = 4 Quantitative DNA Tracker`}
        headers={['Division / Stage', 'Chromosome Count', 'DNA Mass', 'Genetic Outcome']}
        rows={[
          ['Mitosis (G₁ → Meta → Daughter)', '4 → 4 → 4 (Anaphase cell: 8)', '2C → 4C → 2C', '2 identical diploid (2n) daughter cells'],
          ['Meiosis Pre-S / Prophase I', '4 (2 bivalents)', '2C → 4C', 'Synapsis + Pachytene crossing over between non-sister chromatids'],
          ['Meiosis I End (Telophase I)', '2 per nucleus (n = 2)', '2C per nucleus', 'Homologous chromosomes separated (Reductional!)'],
          ['Interkinesis', '2 per secondary cell (n = 2)', '2C (NO S phase)', 'Brief pause without chromosome replication'],
          ['Meiosis II End (Telophase II)', '2 per haploid cell (n = 2)', '1C per cell', '4 genetically unique haploid (n, 1C) gametes / spores'],
        ]}
      />

      <ConceptualTrapCard title="Sister Chromatids Stay Attached at Anaphase I; Crossing Over Is Non-Sister">
        <strong>Common Trap:</strong> Students split centromeres in Anaphase I, state Interkinesis replicates DNA, or think crossing over occurs between identical sister chromatids.
        <br />
        <strong>Correction:</strong> Crossing over swaps DNA between NON-SISTER chromatids of homologous pairs in Pachytene. Anaphase I segregates whole homologs (leaving centromeres intact), Interkinesis skips DNA replication, and Anaphase II finally splits sister chromatids.
      </ConceptualTrapCard>
    </div>
  );
};
