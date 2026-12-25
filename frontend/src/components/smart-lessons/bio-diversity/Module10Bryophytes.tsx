import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  BiologicalProcessStepper,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ProcessStage,
  ScientificName,
} from './bioComponents';
import { BRYOPHYTE_HOTSPOTS, MossAnatomySvg } from './diagrams/BotanyDiagrams';

const BRYOPHYTE_LIFECYCLE: ProcessStage[] = [
  {
    id: 'bryo1',
    stageName: 'Independent Gametophyte',
    structure: 'Marchantia Thallus OR Funaria Protonema → Leafy Gametophyte',
    cellularProcess: 'Mitosis produces multicellular Antheridia (♂) & Archegonia (♀)',
    ploidy: 'n',
    explanation: 'The main photosynthetic, long-lived body of every bryophyte is HAPLOID!',
  },
  {
    id: 'bryo2',
    stageName: 'Water-Dependent Fertilisation',
    structure: 'Biflagellate Antherozoid swimming to Flask-Shaped Archegonium',
    cellularProcess: 'Zooidogamous Syngamy',
    ploidy: '2n',
    explanation: 'Antherozoids must swim through external water film to reach the single egg inside the archegonium (hence "amphibians of the plant kingdom").',
  },
  {
    id: 'bryo3',
    stageName: 'Attached Dependent Sporophyte',
    structure: 'Foot + Seta + Capsule anchored onto Gametophyte',
    cellularProcess: 'Mitotic embryo growth without reduction division',
    ploidy: '2n',
    explanation: 'The diploid sporophyte is NOT free-living; it stays attached to the photosynthetic gametophyte to draw nourishment.',
  },
  {
    id: 'bryo4',
    stageName: 'Sporic Meiosis → Haploid Spores',
    structure: 'Capsule Spore Mother Cells',
    cellularProcess: 'Meiosis produces haploid spores (2n → n)',
    ploidy: 'n',
    explanation: 'Spores germinate into new thalloid liverworts or filamentous protonema → leafy moss buds.',
  },
];

export const Module10Bryophytes: React.FC = () => {
  const [groupFocus, setGroupFocus] = useState<'liverwort' | 'moss'>('moss');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod10-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Amphibians of the Plant Kingdom — Non-Vascular Gametophyte Dominance
        </h3>
        <p>
          Bryophytes colonise moist, shaded terrestrial habitats and initiate soil formation alongside lichens on bare rocks (especially peat moss <ScientificName genus="Sphagnum" />). They possess multicellular jacketed sex organs (antheridium and flask-shaped archegonium), lack true vascular xylem/phloem, anchor via <strong>rhizoids</strong>, and remain dependent on <strong>water for sexual fertilisation</strong>.
        </p>
      </section>

      <BiologicalComparisonTable
        title="Liverworts (Marchantia) vs Mosses (Funaria, Polytrichum, Sphagnum)"
        headers={['Characteristic', 'Liverworts (e.g. Marchantia)', 'Mosses (e.g. Funaria, Sphagnum)']}
        rows={[
          ['Gametophyte Body', 'Dorsiventral thallus closely appressed to substratum', 'Two stages: creeping filamentous Protonema → upright leafy axis'],
          ['Rhizoids', 'Unicellular, unbranched', 'Multicellular, branched with oblique septa'],
          ['Vegetative Multiplication', 'Thallus fragmentation OR green multicellular Gemmae inside dorsal Gemma cups', 'Fragmentation & budding directly from secondary protonema'],
          ['Sporophyte Differentiation', 'Simple foot, seta, capsule (no peristome)', 'More elaborate foot, elongated seta & spore-dispersing capsule'],
          ['Key Ecological Role', 'Moist stream-bank soil stabilisation', 'Dense mats check soil erosion; Sphagnum forms acidic water-holding Peat'],
        ]}
      />

      {/* Interactive Lab 10 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
              Interactive Laboratory • 10
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Bryophyte Anatomy and Life-Cycle Studio
            </h4>
          </div>

          <div className="flex gap-1.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setGroupFocus('liverwort')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                groupFocus === 'liverwort'
                  ? 'bg-emerald-500 text-black font-bold border-emerald-300'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Liverwort (Marchantia)
            </button>
            <button
              type="button"
              onClick={() => setGroupFocus('moss')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                groupFocus === 'moss'
                  ? 'bg-cyan-500 text-black font-bold border-cyan-300'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Moss (Funaria)
            </button>
          </div>
        </div>

        {groupFocus === 'moss' ? (
          <InteractiveAnatomyDiagram
            title="Moss Gametophyte (n) Bearing Attached Sporophyte (2n)"
            hotspots={BRYOPHYTE_HOTSPOTS}
            renderSvg={(sel, _show, onSel) => (
              <MossAnatomySvg selectedId={sel} onSelect={onSel} />
            )}
          />
        ) : (
          <div className="rounded-xl border border-emerald-500/25 bg-[#061214] p-4 space-y-2 text-xs sm:text-sm">
            <div className="font-bold text-emerald-300">Marchantia Dioecious Thallus &amp; Gemma Cups</div>
            <p className="text-slate-300">
              Flat dorsiventral green thallus bears tiny cup-like receptacles (<strong>gemma cups</strong>) housing green, multicellular, asexual buds called <strong>gemmae</strong>. When splashed out by raindrops, each gemma detaches and develops into a new haploid thallus. Male antheridiophores and female archegoniophores grow on separate thalli!
            </p>
          </div>
        )}
      </section>

      <BiologicalProcessStepper title="Bryophyte Haplodiplontic Life Cycle (Gametophyte Dominant)" stages={BRYOPHYTE_LIFECYCLE} />

      <ConceptualTrapCard>
        In every bryophyte, the main green plant body is the <strong>haploid gametophyte (n)</strong>, whereas the diploid <strong>sporophyte (2n)</strong> is permanently attached to and dependent on the gametophyte—the exact opposite dominance of ferns and seed plants!
      </ConceptualTrapCard>
    </div>
  );
};
