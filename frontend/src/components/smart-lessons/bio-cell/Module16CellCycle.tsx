import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';
import {
  simulateMitosisState,
  MitosisStageKey,
} from './bioCellEngine';
import { CellDivisionStageSvg } from './diagrams/CellDivisionDiagrams';

export const Module16CellCycle: React.FC = () => {
  const [pairs, setPairs] = useState(2); // 2n = 4 default
  const [stage, setStage] = useState<MitosisStageKey>('s');
  const [showGoView, setShowGoView] = useState(false);

  const snapshot = simulateMitosisState(pairs, stage);
  const g1 = simulateMitosisState(pairs, 'g1');
  const s = simulateMitosisState(pairs, 's');
  const g2 = simulateMitosisState(pairs, 'g2');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Interphase (G₁, S, G₂), Quiescent G₀ State &amp; Quantitative DNA Tracking
        </h3>
        <p>
          A dividing human eukaryotic cell spends &gt;95% of its roughly 24-hour cycle in <strong>Interphase</strong> (broken into <strong>G₁, S, and G₂</strong>) and only ~1 hour in <strong>M phase</strong> (nuclear karyokinesis + cytoplasmic cytokinesis; budding yeast divides rapidly in ~90 minutes).
        </p>
        <ul className="list-disc pl-5 space-y-1 text-slate-300">
          <li><strong>G₁ Phase (Gap 1):</strong> Cell grows physically and remains metabolically active, synthesizing RNA and proteins, but does <strong>NOT replicate DNA</strong> (diploid cell stays <strong>2n</strong> with <strong>2C</strong> DNA).</li>
          <li><strong>S Phase (Synthesis):</strong> Semiconservative DNA replication doubles DNA content from <strong>2C → 4C</strong>; in animal cells, centrioles also duplicate inside the centrosome cytoplasm. Yet each chromosome remains joined at <strong>ONE centromere</strong>, so <strong>chromosome count remains unchanged (2n)!</strong></li>
          <li><strong>G₂ Phase (Gap 2):</strong> Tubulin, mitotic kinases, and proteins are synthesized ahead of mitosis (<strong>2n, 4C</strong>).</li>
          <li><strong>G₀ (Quiescent Stage):</strong> Non-dividing adult heart cardiomyocytes or mature neurons exit the cell cycle into G₀—remaining <strong>metabolically active</strong> and functional without dividing unless triggered by injury/growth signals (like liver hepatocytes or cambial cells).</li>
        </ul>
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs sm:text-sm text-emerald-200">
          <strong>Supporting IISER Enrichment (Checkpoints &amp; CDKs):</strong> Three surveillance checkpoints gate transitions: <strong>G₁/S restriction checkpoint</strong> (growth factors + undamaged DNA), <strong>G₂/M checkpoint</strong> (complete replication), and <strong>Spindle Assembly Checkpoint</strong> (every kinetochore attached to bipolar microtubules). Progression is driven by fluctuating <strong>cyclins</strong> activating <strong>cyclin-dependent kinases (CDKs)</strong>.
        </div>
      </section>

      {/* Interactive Lab 16 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 16
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Cell Cycle, DNA Content (2C → 4C) &amp; Checkpoint Simulator
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setShowGoView((v) => !v)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border ${
              showGoView ? 'bg-violet-500 text-white font-bold border-violet-300' : 'bg-white/5 text-slate-300 border-white/10'
            }`}
          >
            {showGoView ? 'Exit G₀ Inspection' : 'Inspect G₀ Quiescence'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className="text-slate-400">Organism Diploid Set:</span>
          {[1, 2, 3, 4].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPairs(p)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                pairs === p ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              2n = {p * 2}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {(['g1', 's', 'g2'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setShowGoView(false);
                setStage(k);
              }}
              className={`px-3 py-1.5 rounded-xl uppercase cursor-pointer border ${
                !showGoView && stage === k
                  ? 'bg-amber-500 text-black font-bold border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {k} Phase
            </button>
          ))}
        </div>

        {showGoView ? (
          <div className="rounded-xl border border-violet-500/30 bg-violet-950/30 p-4 text-xs sm:text-sm space-y-2">
            <div className="font-bold text-violet-300">G₀ Phase — Metabolically Active Quiescence</div>
            <p className="text-slate-200">
              Cells remain at <strong>2n = {pairs * 2}</strong> chromosomes and <strong>2C DNA</strong>. Heart muscle cells and mature neurons synthesize abundant ATP, conduct impulses, and pump blood—<strong>G₀ is NOT metabolic dormancy or cell death</strong>, only withdrawal from DNA proliferation!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
            <CellDivisionStageSvg mode="mitosis" snapshot={snapshot} />
            <div className="space-y-2 text-xs">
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
                  <div className="text-slate-400">DNA Content</div>
                  <strong className="text-amber-300">{snapshot.dnaContent}</strong>
                </div>
              </div>
              <p className="text-slate-300">{snapshot.notes}</p>
            </div>
          </div>
        )}
      </section>

      <BiologicalComparisonTable
        title={`Live Interphase Tracker for 2n = ${pairs * 2} Chromosomes`}
        headers={['Interphase Substage', 'Chromosome Count (Centromeres)', 'Chromatids / DNA Molecules', 'Relative DNA Mass']}
        rows={[
          ['G₁ Phase', `${g1.chromosomeCount} (= 2n)`, `${g1.chromatidOrUnitCount}`, g1.dnaContent],
          ['S Phase', `${s.chromosomeCount} (= 2n, UNCHANGED!)`, `${s.chromatidOrUnitCount} (doubles)`, s.dnaContent],
          ['G₂ Phase', `${g2.chromosomeCount} (= 2n)`, `${g2.chromatidOrUnitCount}`, g2.dnaContent],
        ]}
      />

      <ConceptualTrapCard title="S Phase Doubles DNA (2C → 4C) — NEVER Chromosome Number!">
        <strong>Common Trap:</strong> Students see DNA double in S phase and write that 2n = 4 becomes 4n = 8.
        <br />
        <strong>Correction:</strong> Sister chromatids stay tethered at ONE shared centromere until Anaphase. Therefore 2n stays 2n through S, G₂, Prophase, and Metaphase!
      </ConceptualTrapCard>
    </div>
  );
};
