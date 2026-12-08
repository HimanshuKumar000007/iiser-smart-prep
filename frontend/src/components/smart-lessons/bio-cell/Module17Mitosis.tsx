import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  SolvedExampleCard,
} from './bioComponents';
import {
  simulateMitosisState,
  MitosisStageKey,
} from './bioCellEngine';
import { CellDivisionStageSvg } from './diagrams/CellDivisionDiagrams';

const MITOSIS_ORDER: MitosisStageKey[] = [
  'prophase',
  'metaphase',
  'anaphase',
  'telophase',
  'cytokinesis',
];

export const Module17Mitosis: React.FC = () => {
  const [stage, setStage] = useState<MitosisStageKey>('metaphase');
  const [isPlant, setIsPlant] = useState(false);

  const snapshot = simulateMitosisState(2, stage); // 2n = 4 canonical tracking

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Equational Division: Karyokinesis (Prophase → Telophase) &amp; Cytokinesis
        </h3>
        <p>
          <strong>Mitosis</strong> is equational nuclear division yielding two genetically identical daughter nuclei retaining the exact parent ploidy (operating in both <strong>diploid 2n cells</strong> and <strong>haploid n cells</strong> such as male honeybee drones and plant gametophytes).
        </p>
        <ul className="list-disc pl-5 space-y-1 text-slate-300">
          <li><strong>Prophase &amp; Prometaphase:</strong> Untangled chromosomal condensation (condensin), centrosomes migrate to opposite poles radiating asters &amp; spindle microtubules, nucleolus/ER/Golgi disperse, and nuclear envelope breaks down cleanly as spindle kinetochore fibres capture each chromosome’s two opposing kinetochores.</li>
          <li><strong>Metaphase:</strong> Chromosomes reach peak condensation (best stage for <strong>karyotyping &amp; morphology study</strong>) and align on a single equatorial <strong>metaphase plate</strong>.</li>
          <li><strong>Anaphase:</strong> Cohesin cleavage splits every centromere simultaneously—converting <strong>each sister chromatid into an independent daughter chromosome</strong> pulled poleward by kinetochore microtubule shortening (centromeres lead poles; arms trail in V/L/J/i shapes).</li>
          <li><strong>Telophase &amp; Cytokinesis:</strong> Chromosomes decondense, nuclear envelopes and nucleoli reform at both poles. Cytoplasm divides centripetally by an actin–myosin <strong>cleavage furrow</strong> in animal cells, or centrifugally via a Golgi-vesicle <strong>cell plate</strong> (middle lamella precursor) in walled plant cells.</li>
        </ul>
      </section>

      {/* Flagship Lab 17 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Flagship Interactive Laboratory • 17
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Mitosis Visualizer (2n = 4 Centromere Tracking)
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setIsPlant((p) => !p)}
            className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-mono text-emerald-300 cursor-pointer hover:bg-white/15"
          >
            Cell Type: {isPlant ? 'Plant Cell (Anastral + Cell Plate)' : 'Animal Cell (Astral + Furrow)'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {MITOSIS_ORDER.map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setStage(k)}
              className={`px-3 py-1.5 rounded-xl capitalize cursor-pointer border ${
                stage === k ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {idx + 1}. {k}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <CellDivisionStageSvg mode="mitosis" snapshot={snapshot} isPlant={isPlant} />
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
                <div className="text-slate-400">DNA Content</div>
                <strong className="text-amber-300">{snapshot.dnaContent}</strong>
              </div>
            </div>
            <div className="rounded-lg bg-white/5 px-3 py-2 border border-white/10 text-sky-200 font-mono">
              Counting Boundary: {snapshot.countingBoundary}
            </div>
            <p className="text-slate-300">{snapshot.notes}</p>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Tracking Chromosome & DNA Count Through Mitosis for 2n = 4"
        principle="Centromere Counting Rule & Counting Boundary"
        problem="A diploid cell enters $G_1$ with $2n = 4$ chromosomes and $2C$ DNA. Track chromosome count, chromatid count, and DNA mass at Metaphase, Anaphase (undivided cell vs per pole), and Completed Daughter Cell."
        steps={[
          {
            label: 'G1 Interphase',
            content: '4 unreplicated chromosomes (1 chromatid each), 4 chromatids total, $2C$ DNA.',
          },
          {
            label: 'Metaphase (Equatorial Plate)',
            content: '4 replicated chromosomes joined at 4 centromeres, 8 sister chromatids total, $4C$ DNA.',
          },
          {
            label: 'Anaphase (Centromere Separation)',
            content: 'Centromeres split: 8 independent daughter chromosomes transiently coexist across the entire undivided cell (4 moving toward EACH pole), total cellular DNA remains $4C$.',
          },
          {
            label: 'Completed Daughter Cell',
            content: 'After cytokinesis finishes, each daughter cell has 4 chromosomes ($2n = 4$), 4 chromatids, and $2C$ DNA.',
          },
        ]}
        answer="Metaphase: 4 chrs / 8 chromatids / 4C; Undivided Anaphase cell: 8 daughter chrs (4 per pole) / 4C; Daughter cell: 4 chrs ($2n = 4$) / 2C."
        insight="Never call the transient anaphase cell tetraploid (4n)—sister chromatid separation simply completes nuclear segregation before cytokinesis."
      />

      <BiologicalComparisonTable
        title="Animal vs Plant Mitosis & Cytokinesis"
        headers={['Feature', 'Animal Cell Mitosis', 'Higher Plant Cell Mitosis']}
        rows={[
          ['Centrioles & Asters', 'Present — astral/amphiastral spindle', 'Absent — anastral microtubule spindle'],
          ['Cytokinesis Mechanism', 'Centripetal plasma-membrane cleavage furrow (contractile ring)', 'Centrifugal cell-plate assembly via Golgi vesicles & phragmoplast'],
          ['Post-Mitotic Syncytium Example', 'Failure of cytokinesis → multinucleate osteoclasts', 'Liquid endosperm of coconut (free-nuclear syncytium before wall formation)'],
        ]}
      />

      <ConceptualTrapCard title="Anaphase Chromosome Number & Cytokinesis Syncytium">
        <strong>Common Trap:</strong> Students either say Anaphase makes a cell permanently tetraploid (4n) or confuse telophase karyokinesis with cytoplasmic division.
        <br />
        <strong>Correction:</strong> Counting 8 daughter chromosomes in a 2n=4 mitotic anaphase cell is strictly a transient pre-cytokinesis total across one undivided cytoplasm (4 per pole); once nuclear envelopes reform and cytokinesis finishes, both daughter cells are strictly 2n = 4.
      </ConceptualTrapCard>
    </div>
  );
};
