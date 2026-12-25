import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  BiologicalProcessStepper,
  ConceptualTrapCard,
  ProcessStage,
  ScientificName,
} from './bioComponents';

const FERN_STAGES: ProcessStage[] = [
  {
    id: 'pt1',
    stageName: 'Dominant Vascular Sporophyte',
    structure: 'True Roots, Rhizome Stem & Fronds bearing Sori / Sporangia',
    cellularProcess: 'Possesses true xylem & phloem',
    ploidy: '2n',
    explanation: 'Main leafy plant is diploid (unlike mosses). Leaflets called sporophylls carry sporangia (compactly grouped into strobili/cones in Selaginella & Equisetum).',
  },
  {
    id: 'pt2',
    stageName: 'Sporic Meiosis → Spores',
    structure: 'Spore Mother Cells inside Sporangia',
    cellularProcess: 'Meiosis releases haploid spores',
    ploidy: 'n',
    explanation: 'Most pteridophytes produce uniform homospores; Selaginella & Salvinia produce two distinct spore sizes (heterospory!).',
  },
  {
    id: 'pt3',
    stageName: 'Free-Living Prothallus',
    structure: 'Small, Heart-Shaped Photosynthetic Gametophyte',
    cellularProcess: 'Bears Antheridia & Archegonia',
    ploidy: 'n',
    explanation: 'Inconspicuous thalloid prothallus grows independently ONLY in cool, damp, shady soil—explaining why pteridophytes have restricted geographical distribution!',
  },
  {
    id: 'pt4',
    stageName: 'Water-Mediated Fertilisation → Young Sporophyte',
    structure: 'Zygote develops inside Archegonium',
    cellularProcess: 'Syngamy requires free water for flagellated antherozoids',
    ploidy: '2n',
    explanation: 'Zygote grows into a well-differentiated multicellular diploid sporophyte.',
  },
];

export const Module11Pteridophytes: React.FC = () => {
  const [sporeMode, setSporeMode] = useState<'homo' | 'hetero'>('hetero');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod11-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Seedless Vascular Plants, Classes &amp; Evolutionary Precursor to the Seed Habit
        </h3>
        <p>
          Pteridophytes (horsetails and ferns) are the <strong>first terrestrial plants to possess vascular tissues (xylem and phloem)</strong> and a dominant <strong>diploid sporophyte</strong> with true roots, stems, and microphyllous (<ScientificName genus="Selaginella" />) or macrophyllous (<ScientificName genus="Pteris" />) leaves.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          {[
            ['Psilopsida', 'Psilotum'],
            ['Lycopsida', 'Selaginella, Lycopodium'],
            ['Sphenopsida', 'Equisetum (horsetail)'],
            ['Pteropsida', 'Dryopteris, Pteris, Adiantum'],
          ].map(([cls, ex]) => (
            <div key={cls} className="rounded-xl border border-white/10 bg-[#090E20] p-3">
              <div className="font-mono font-bold text-amber-300">{cls}</div>
              <div className="text-slate-300 italic mt-1">{ex}</div>
            </div>
          ))}
        </div>
      </section>

      <BiologicalComparisonTable
        title="Bryophytes vs Pteridophytes & Homospory vs Heterospory"
        headers={['Trait', 'Bryophytes', 'Pteridophytes (Homosporous)', 'Pteridophytes (Heterosporous: Selaginella, Salvinia)']}
        rows={[
          ['Dominant Plant Body', 'Gametophyte (n)', 'Sporophyte (2n)', 'Sporophyte (2n)'],
          ['Vascular Tissue', 'Absent', 'Present (true roots, stems, leaves)', 'Present'],
          ['Gametophyte Lifestyle', 'Large, dominant photosynthetic host', 'Small free-living monoecious prothallus (most ferns)', 'Dioecious: microspore → ♂; megaspore → ♀ retained briefly!'],
          ['Seed Habit Link', 'None', 'None', 'Retention of female gametophyte + embryo on parent sporophyte is an evolutionary PRECURSOR to seeds (yet NOT true seeds!)'],
        ]}
        enablePairCompare
      />

      {/* Interactive Lab 11 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 11
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Fern Life Cycle &amp; Homospory vs Heterospory Studio
            </h4>
          </div>

          <div className="flex gap-1.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setSporeMode('homo')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                sporeMode === 'homo'
                  ? 'bg-cyan-500 text-black font-bold border-cyan-300'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Homosporous (Pteris)
            </button>
            <button
              type="button"
              onClick={() => setSporeMode('hetero')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                sporeMode === 'hetero'
                  ? 'bg-amber-500 text-black font-bold border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Heterosporous (Selaginella)
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 text-xs sm:text-sm space-y-2">
          {sporeMode === 'homo' ? (
            <>
              <div className="font-bold text-cyan-300">Homospory (<ScientificName genus="Dryopteris" />, <ScientificName genus="Pteris" />, <ScientificName genus="Equisetum" />)</div>
              <p className="text-slate-300">
                All spores have uniform size and germinate into one free-living photosynthetic gametophyte (prothallus) bearing both antheridia and archegonia in most ferns.
              </p>
            </>
          ) : (
            <>
              <div className="font-bold text-amber-300">Heterospory &amp; Origin of Seed Habit (<ScientificName genus="Selaginella" />, <ScientificName genus="Salvinia" />)</div>
              <p className="text-slate-300">
                Produces small <strong>microspores</strong> (→ male gametophyte) and large <strong>megaspores</strong> (→ female gametophyte). Female gametophytes stay retained on the parent sporophyte for variable periods while zygotes form young embryos inside—the critical evolutionary step toward seeds, though integuments/ovules are still absent!
              </p>
            </>
          )}
        </div>
      </section>

      <BiologicalProcessStepper title="Representative Fern Haplodiplontic Life Cycle" stages={FERN_STAGES} />

      <ConceptualTrapCard>
        Even though <ScientificName genus="Selaginella" /> and <ScientificName genus="Salvinia" /> exhibit heterospory and zygote retention, pteridophytes <strong>do NOT produce true seeds or ovules</strong>! Both sporophyte AND gametophyte are independent free-living bodies in typical ferns.
      </ConceptualTrapCard>
    </div>
  );
};
