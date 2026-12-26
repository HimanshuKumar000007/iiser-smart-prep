import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  BiologicalProcessStepper,
  ConceptualTrapCard,
  ProcessStage,
  ScientificName,
} from './bioComponents';

const GYMNOSPERM_STAGES: ProcessStage[] = [
  {
    id: 'g1',
    stageName: 'Heterosporous Strobili / Cones',
    structure: 'Male Microsporangiate Strobilus & Female Megasporangiate Strobilus (on same Pinus OR separate Cycas)',
    cellularProcess: 'Diploid Sporophyte produces Microsporophylls & Megasporophylls',
    ploidy: '2n',
    explanation: 'Pinus bears BOTH male and female cones on the same tree (monoecious); Cycas bears male cones and loose female megasporophylls on separate plants (dioecious)!',
  },
  {
    id: 'g2',
    stageName: 'Meiosis → Microspores & Megaspore',
    structure: 'Pollen Grain (reduced ♂ gametophyte) & Ovule Nucellus → Functional Megaspore',
    cellularProcess: 'Meiosis forms haploid spores retained inside sporangia',
    ploidy: 'n',
    explanation: 'Functional megaspore stays permanently enclosed inside the megasporangium (ovule) and divides mitotically into a multicellular female gametophyte bearing ≥2 archegonia.',
  },
  {
    id: 'g3',
    stageName: 'Wind Pollination & Pollen Tube Growth',
    structure: 'Exposed Naked Ovule Micropyle',
    cellularProcess: 'Air currents carry pollen straight to ovule (NO free water needed!)',
    ploidy: 'n',
    explanation: 'Pollen tube grows through the nucellus toward the archegonia and discharges male gametes near the egg.',
  },
  {
    id: 'g4',
    stageName: 'Naked Seed Formation',
    structure: 'Diploid Embryo embedded inside Haploid (n) Female Gametophyte',
    cellularProcess: 'Fertilisation without ovary wall → Naked Seed (NO Fruit!)',
    ploidy: '2n',
    explanation: 'Crucial difference: gymnosperm seed nutritive tissue is HAPLOID (n) pre-fertilisation female gametophyte, NOT triploid angiosperm endosperm!',
  },
];

export const Module12Gymnosperms: React.FC = () => {
  const [genusTab, setGenusTab] = useState<'cycas' | 'pinus'>('cycas');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod12-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Exposed Ovules, Seed Evolution &amp; Representative Conifers / Cycads
        </h3>
        <p>
          <em>Gymnosperms</em> (<em>gymnos</em> = naked, <em>sperma</em> = seed) carry ovules that are <strong>not enclosed by any ovary wall</strong>—remaining exposed both before and after fertilisation. Thus their seeds develop uncovered, and <strong>true fruits are completely absent</strong>. Representative members span medium shrubs, tall conifers like the giant redwood <ScientificName genus="Sequoia" />, <ScientificName genus="Pinus" />, <ScientificName genus="Cedrus" />, <ScientificName genus="Cycas" />, and the living fossil <ScientificName genus="Ginkgo" />.
        </p>
        <p className="text-sm text-slate-300">
          Gametophytes no longer live independently in soil; they remain reduced and retained within sporangia on the parent sporophyte, while air-borne <strong>pollen grains</strong> eliminate dependence on external free water for fertilisation.
        </p>
      </section>

      <BiologicalComparisonTable
        title="Gymnosperm Benchmarks: Cycas vs Pinus (+ Comparative Check vs Angiosperms)"
        headers={['Trait', 'Cycas', 'Pinus', 'Note for Angiosperms']}
        rows={[
          ['Stem Habit', 'Unbranched columnar caudex', 'Branched tree trunk', 'Highly diverse herbs, shrubs & trees'],
          ['Root Symbiosis', 'Specialised CORALLOID roots hosting N₂-fixing cyanobacteria', 'Fungal MYCORRHIZAL association', 'Various (legume root nodules, mycorrhizae)'],
          ['Leaf Adaptations', 'Pinnate compound leaves persisting for years', 'Needle-like leaves, thick cuticle, sunken stomata (reduce water loss)', 'Broad net-veined (dicot) or parallel-veined (monocot)'],
          ['Sex Distribution & Cones', 'Dioecious (male cone on 1 tree; loose female megasporophylls on another)', 'Monoecious (both male & female compact cones on same tree)', 'True flowers enclosing carpels'],
          ['Nutritive Seed Tissue', 'Haploid (n) female gametophyte (formed BEFORE fertilisation)', 'Haploid (n) female gametophyte', 'Triploid (3n) endosperm (Triple Fusion AFTER fertilisation)'],
        ]}
        enablePairCompare
      />

      {/* Interactive Lab 12 */}
      <section className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-[#0B1722] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
              Interactive Laboratory • 12
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Gymnosperm Cone &amp; Cycas vs Pinus Studio
            </h4>
          </div>
          <div className="flex gap-1.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setGenusTab('cycas')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                genusTab === 'cycas'
                  ? 'bg-emerald-500 text-black font-bold border-emerald-300'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Cycas Profile
            </button>
            <button
              type="button"
              onClick={() => setGenusTab('pinus')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                genusTab === 'pinus'
                  ? 'bg-amber-500 text-black font-bold border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Pinus Cone Profile
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 text-xs sm:text-sm space-y-1.5">
          {genusTab === 'cycas' ? (
            <>
              <div className="font-bold text-emerald-300">Cycas — Unbranched Stem, Coralloid Roots &amp; Loose Megasporophylls</div>
              <p className="text-slate-300">
                Unlike conifers, female plants of <ScientificName genus="Cycas" /> do NOT form a compact female strobilus; instead, leaf-like megasporophylls bearing naked reddish ovules form an open crown. Its apogeotropic <strong>coralloid roots</strong> partner with <ScientificName genus="Anabaena" />/<ScientificName genus="Nostoc" /> to fix nitrogen.
              </p>
            </>
          ) : (
            <>
              <div className="font-bold text-amber-300">Pinus — Branched Conifer, Mycorrhizae &amp; Compact Male/Female Cones</div>
              <p className="text-slate-300">
                <ScientificName genus="Pinus" /> roots form mutualistic ectomycorrhizal fungal associations that greatly enhance mineral nutrient absorption, water uptake, and seedling establishment. Both pollen-bearing male cones and woody ovulate female cones develop on the same branched sporophyte, releasing winged pollen grains dispersed by wind.
              </p>
            </>
          )}
        </div>
      </section>

      <BiologicalProcessStepper
        title="Gymnosperm Reproductive Sequence (Pinus Reference Pathway)"
        stages={GYMNOSPERM_STAGES}
      />

      <ConceptualTrapCard>
        <strong>Two Non-Negotiable Facts:</strong> (1) Gymnosperms lack ovaries and therefore <strong>never form true fruits</strong>; (2) Gymnosperm nutritive seed tissue is <strong>haploid (n)</strong> female gametophyte, NOT the triploid (3n) endosperm created by double fertilisation in angiosperms!
      </ConceptualTrapCard>
    </div>
  );
};
