import React, { useState } from 'react';
import { ConceptualTrapCard, ScientificName } from './bioComponents';

interface SpecimenProfile {
  id: string;
  label: string;
  cellularOrg: string;
  growthMechanism: string;
  metabolism: string;
  reproduction: string;
  stimuliResponse: string;
  hostDependence: string;
  verdict: string;
}

const SPECIMEN_PROFILES: SpecimenProfile[] = [
  {
    id: 'bacterium',
    label: 'Bacterium',
    cellularOrg: 'Prokaryotic unicellular (peptidoglycan wall, 70S ribosomes)',
    growthMechanism: 'Intrinsic cell elongation + mass increase prior to fission',
    metabolism: 'Intrinsic enzyme-driven anabolism & catabolism inside membrane',
    reproduction: 'Binary fission (~20 min in E. coli); synonymous with growth',
    stimuliResponse: 'Chemotaxis toward nutrients or away from toxins',
    hostDependence: 'Free-living (most) or host-associated pathogens/symbionts',
    verdict: 'Unambiguously living cellular organism.',
  },
  {
    id: 'amoeba',
    label: 'Amoeba',
    cellularOrg: 'Eukaryotic unicellular (membrane-bound nucleus & organelles)',
    growthMechanism: 'Intrinsic cytoplasmic synthesis increasing cell volume',
    metabolism: 'Active intracellular phagocytosis & cellular respiration',
    reproduction: 'Mitotic binary fission / multiple fission',
    stimuliResponse: 'Taxis toward prey via pseudopodia; avoidance of harsh chemicals',
    hostDependence: 'Free-living freshwater / moist soil (Entamoeba is parasitic)',
    verdict: 'Living unicellular eukaryote; growth & reproduction overlap.',
  },
  {
    id: 'plant',
    label: 'Flowering Plant',
    cellularOrg: 'Multicellular eukaryotic with cellulose walls & plastids',
    growthMechanism: 'Indeterminate intrinsic meristematic cell division throughout life',
    metabolism: 'Photosynthetic carbon fixation + aerobic cellular respiration',
    reproduction: 'Vegetative propagation & sexual alternation of generations',
    stimuliResponse: 'Phototropism, gravitropism, photoperiodism, stomatal closure',
    hostDependence: 'Autotrophic independent producer',
    verdict: 'Living multicellular autotroph with open-ended indeterminate growth.',
  },
  {
    id: 'animal',
    label: 'Animal (e.g. Worker Bee / Mule)',
    cellularOrg: 'Multicellular eukaryotic without cell walls',
    growthMechanism: 'Determinate intrinsic growth up to maturity, then tissue repair',
    metabolism: 'Holozoic digestion + mitochondrial ATP synthesis',
    reproduction: 'Sexual generally — YET mules & worker bees are sterile!',
    stimuliResponse: 'Rapid nervous & endocrine sensing; self-consciousness in humans',
    hostDependence: 'Free-living heterotroph',
    verdict: 'Proves reproduction cannot be an all-inclusive defining trait of every living individual!',
  },
  {
    id: 'fungus',
    label: 'Fungus',
    cellularOrg: 'Eukaryotic hyphae with chitin walls (yeast unicellular)',
    growthMechanism: 'Apical hyphal extension & branching mycelium',
    metabolism: 'Extracellular enzyme secretion + absorptive heterotrophy',
    reproduction: 'Fragmentation, spores (conidia/zoospores) & sexual plasmogamy',
    stimuliResponse: 'Chemotropism toward substrates & mating pheromones',
    hostDependence: 'Saprophytic, parasitic, or mycorrhizal/lichen symbiont',
    verdict: 'Living eukaryotic absorber.',
  },
  {
    id: 'virus',
    label: 'Virus (e.g. TMV)',
    cellularOrg: 'ACELLULAR — DNA or RNA core wrapped in protein capsid',
    growthMechanism: 'No intrinsic growth; assembled from host precursors inside cell',
    metabolism: 'Inert outside host; zero autonomous ATP or enzyme synthesis',
    reproduction: 'Obligate intracellular replication hijacking host ribosomes',
    stimuliResponse: 'Passive receptor binding on host surface',
    hostDependence: '100% host-dependent obligate intracellular entity',
    verdict: 'Borderline acellular entity — inert crystal outside, replicates inside a living host.',
  },
  {
    id: 'crystal',
    label: 'Non-Living Mineral Crystal',
    cellularOrg: 'No cells, no protoplasm, no membrane boundary',
    growthMechanism: 'EXTRINSIC surface accretion (material deposited externally)',
    metabolism: 'Absent (zero coordinated biochemical reaction networks)',
    reproduction: 'Absent (fragmentation does not replicate genetic information)',
    stimuliResponse: 'Purely passive physicochemical phase changes only',
    hostDependence: 'Inanimate physical matter',
    verdict: 'Non-living: mass increases purely externally by accretion, NOT intrinsic protoplasmic synthesis.',
  },
];

export const Module01LivingWorld: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('virus');
  const current = SPECIMEN_PROFILES.find((s) => s.id === selectedId) || SPECIMEN_PROFILES[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod01-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          What Makes an Organism Truly Living? (Defining vs Non-Defining Features)
        </h3>
        <p>
          Life manifests across extraordinary diversity in size, habitat, and organisation—from microscopic bacteria and <ScientificName genus="Amoeba" /> to towering <ScientificName genus="Sequoia" /> trees and whales. Yet no single superficial property suffices alone to define life without examining biological mechanisms:
        </p>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/5 text-amber-300 font-mono uppercase">
              <tr>
                <th className="p-2.5">Property</th>
                <th className="p-2.5">Defining Feature?</th>
                <th className="p-2.5">Biological Reasoning &amp; Exception</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300">
              <tr>
                <td className="p-2.5 font-semibold text-white">Growth (Mass &amp; Number)</td>
                <td className="p-2.5 text-rose-300 font-mono">Non-defining alone</td>
                <td className="p-2.5">
                  Plants grow continuously; animals stop at maturity. Non-living mountains, boulders, and crystals also gain mass externally (<strong>accretion</strong>). Only <em>intrinsic</em> cellular growth belongs to life.
                </td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Reproduction</td>
                <td className="p-2.5 text-rose-300 font-mono">Non-defining alone</td>
                <td className="p-2.5">
                  In unicellular microbes, growth and reproduction are mutually inclusive. Conversely, living sterile <strong>mules, worker honeybees, and infertile couples</strong> never reproduce!
                </td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Metabolism &amp; Cellular Organisation</td>
                <td className="p-2.5 text-emerald-300 font-mono">Defining Feature</td>
                <td className="p-2.5">
                  The coordinated sum of all chemical reactions inside a cell occurs universally in living organisms. Isolated cell-free test-tube reactions are “living reactions”, NOT living things!
                </td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Consciousness (Response to Stimuli)</td>
                <td className="p-2.5 text-emerald-300 font-mono">Defining Feature</td>
                <td className="p-2.5">
                  All prokaryotes and eukaryotes sense physical, chemical, or biological cues (photoperiod, toxins, temperature). Humans uniquely possess self-consciousness alongside cellular reactivity.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Why Biodiversity Demands Classification &amp; Universal Scientific Names
        </h3>
        <p>
          Earth hosts vast numbers of organisms spanning contrasting habitats, from cold alpine peaks and hot springs to deep oceans. Common vernacular names vary across regions and languages, creating ambiguity. Standardised biological nomenclature and systematic classification group organisms by observable similarities so scientists worldwide refer unambiguously to the exact same organism.
        </p>
      </section>

      {/* Interactive Lab 01 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 01
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Living Organism Characteristics Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {SPECIMEN_PROFILES.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => setSelectedId(sp.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                selectedId === sp.id
                  ? 'bg-cyan-500 text-black font-bold border-cyan-300'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {sp.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
            <span className="text-slate-400 font-mono block text-[11px]">Cellular Organisation</span>
            <span className="text-white">{current.cellularOrg}</span>
          </div>
          <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
            <span className="text-slate-400 font-mono block text-[11px]">Growth Mechanism</span>
            <span className="text-cyan-200">{current.growthMechanism}</span>
          </div>
          <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
            <span className="text-slate-400 font-mono block text-[11px]">Metabolism</span>
            <span className="text-emerald-200">{current.metabolism}</span>
          </div>
          <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
            <span className="text-slate-400 font-mono block text-[11px]">Reproduction &amp; Stimuli</span>
            <span className="text-amber-200">
              {current.reproduction} · {current.stimuliResponse}
            </span>
          </div>
        </div>
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3 text-xs text-amber-200">
          <strong>Classification Takeaway ({current.hostDependence}):</strong> {current.verdict}
        </div>
      </section>

      <ConceptualTrapCard>
        Never equate <strong>growth</strong> or <strong>reproduction</strong> individually with life: crystals grow by external surface accretion, and sterile mules or worker bees are alive yet cannot reproduce. Similarly, isolated metabolic enzymes working inside a glass beaker demonstrate biological chemistry—not a self-regulating cellular organism!
      </ConceptualTrapCard>
    </div>
  );
};
