import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  BiologicalProcessStepper,
  ConceptualTrapCard,
  ProcessStage,
} from './bioComponents';

const CYCLES: Record<'haplontic' | 'diplontic' | 'haplodiplontic', ProcessStage[]> = {
  haplontic: [
    {
      id: 'h1',
      stageName: 'Dominant Free-Living Gametophyte',
      structure: 'Main Plant Body (Spirogyra, Volvox, Chlamydomonas)',
      cellularProcess: 'Mitosis produces haploid gametes',
      ploidy: 'n',
      explanation: 'No multicellular diploid sporophyte generation exists!',
    },
    {
      id: 'h2',
      stageName: 'Single-Cell Zygote + Zygotic Meiosis',
      structure: 'Zygote / Zygospore ONLY',
      cellularProcess: 'Syngamy → immediate Zygotic Meiosis (2n → n)',
      ploidy: '2n',
      explanation: 'The diploid phase is represented solely by the one-celled zygote, which divides meiotically into haploid spores → new gametophytes.',
    },
  ],
  diplontic: [
    {
      id: 'd1',
      stageName: 'Dominant Photosynthetic Body',
      structure: 'Main Sporophyte (Fucus, Gymnosperms, Angiosperms)',
      cellularProcess: 'Diploid vegetative & reproductive growth',
      ploidy: '2n',
      explanation: 'In Fucus, gametes form directly via gametic meiosis; in seed plants, sporic meiosis first makes tiny retained few-celled gametophytes!',
    },
    {
      id: 'd2',
      stageName: 'Reduced Gametes / Few-Celled Gametophyte',
      structure: 'Gametes (Fucus) OR Pollen / Embryo Sac (Seed Plants)',
      cellularProcess: 'Gametic meiosis (Fucus) / Retained sporic gametophytes (Seed plants) → Fertilisation',
      ploidy: 'n',
      explanation: 'Seed plants still retain a true reduced multicellular haploid gametophyte generation—do NOT imagine them without gametophytes!',
    },
  ],
  haplodiplontic: [
    {
      id: 'hd1',
      stageName: 'Multicellular Haploid Gametophyte',
      structure: 'Independent Thallus/Moss (Bryophytes) OR Prothallus (Ferns) / Ectocarpus / Polysiphonia',
      cellularProcess: 'Mitosis produces gametes → Syngamy',
      ploidy: 'n',
      explanation: 'Dominant & long-lived in Bryophytes; short-lived free-living prothallus in Pteridophytes.',
    },
    {
      id: 'hd2',
      stageName: 'Multicellular Diploid Sporophyte',
      structure: 'Dependent Sporophyte (Bryophytes) OR Dominant Fern Frond (Pteridophytes)',
      cellularProcess: 'Sporic Meiosis → Haploid Spores (2n → n)',
      ploidy: '2n',
      explanation: 'Both haploid AND diploid phases are genuinely multicellular, with meiosis producing spores rather than gametes.',
    },
  ],
};

export const Module14PlantLifeCycles: React.FC = () => {
  const [pattern, setPattern] = useState<'haplontic' | 'diplontic' | 'haplodiplontic'>('haplodiplontic');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod14-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Unifying the Plant Kingdom — Alternation of Generations &amp; Ploidy Logic
        </h3>
        <p>
          In plants, both haploid (<span className="font-mono text-cyan-300">n</span>) and diploid (<span className="font-mono text-amber-300">2n</span>) cells can divide by mitosis, creating distinct multicellular bodies: the haploid <strong>gametophyte</strong> produces gametes by <strong>mitosis</strong>, whereas the diploid <strong>sporophyte</strong> produces haploid <strong>spores</strong> by <strong>meiosis</strong>. Gamete fusion (fertilisation/syngamy) restores <span className="font-mono">2n</span> zygotes, creating an alternating rhythm across the five major plant groups.
        </p>
      </section>

      <BiologicalComparisonTable
        title="Master Comparison of Plant Life-Cycle Patterns"
        headers={['Life-Cycle Pattern', 'Dominant Phase', 'Timing of Meiosis', 'Gametophyte Fate', 'Key Plant Examples']}
        rows={[
          ['Haplontic', 'Haploid Gametophyte (n)', 'Zygotic meiosis (in 1-cell zygote)', 'Independent free-living main body', 'Volvox, Spirogyra, some Chlamydomonas'],
          ['Diplontic (Algal)', 'Diploid body (2n)', 'Gametic meiosis', 'Unicellular gametes only (no free gametophyte)', 'Fucus (brown alga exception!)'],
          ['Diplontic (Seed Plants)', 'Diploid Sporophyte (2n)', 'Sporic meiosis inside cones/flowers', 'Highly reduced few-celled pollen & embryo sac retained on 2n', 'All Gymnosperms & Angiosperms'],
          ['Haplodiplontic (Bryophyte)', 'Haploid Gametophyte (n)', 'Sporic meiosis inside attached capsule', 'Independent leafy/thalloid plant; 2n attached', 'Marchantia, Funaria, Sphagnum'],
          ['Haplodiplontic (Pteridophyte / Algal)', 'Diploid Sporophyte (2n) (isomorphic in some algae)', 'Sporic meiosis in sporangia', 'Independent small photosynthetic prothallus', 'Pteris, Selaginella, Ectocarpus, Polysiphonia, Kelps'],
        ]}
        enablePairCompare
      />

      {/* Interactive Lab 14 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
              Interactive Laboratory • 14
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Premium Plant Life-Cycle Comparison Studio
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs font-mono">
            {(
              [
                ['haplontic', 'Haplontic (Spirogyra)'],
                ['haplodiplontic', 'Haplodiplontic (Moss / Fern)'],
                ['diplontic', 'Diplontic (Fucus / Seed Plants)'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setPattern(k)}
                className={`px-3 py-1 rounded-lg cursor-pointer border ${
                  pattern === k
                    ? 'bg-cyan-500 text-black font-bold border-cyan-300'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <BiologicalProcessStepper
          title={`Stage Player: ${pattern.charAt(0).toUpperCase() + pattern.slice(1)} Cycle`}
          stages={CYCLES[pattern]}
        />
      </section>

      <ConceptualTrapCard>
        <strong>Never confuse Spores vs Gametes, or Algae vs Uniform Haplontic:</strong> In plants, gametophytes make gametes by <strong>mitosis</strong> (NOT meiosis!), and sporophytes make spores by <strong>meiosis</strong>! Furthermore, NOT all algae are haplontic: <em>Ectocarpus, Polysiphonia,</em> and kelps are haplodiplontic, while brown alga <em>Fucus</em> is strictly <strong>diplontic</strong>!
      </ConceptualTrapCard>
    </div>
  );
};
