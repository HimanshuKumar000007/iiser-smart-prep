import React, { useState } from 'react';
import { FUNGAL_CLASSES_TABLE } from './bioDiversityData';
import {
  BiologicalComparisonTable,
  BiologicalProcessStepper,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ProcessStage,
  ScientificName,
} from './bioComponents';
import { FUNGAL_HYPHAE_HOTSPOTS, FungalStructuresSvg } from './diagrams/MicrobiologyDiagrams';

const FUNGAL_SEXUAL_STAGES: ProcessStage[] = [
  {
    id: 'f1',
    stageName: 'Haploid Mycelium & Gametangia',
    structure: 'Compatible Hyphae (+ / − strains)',
    cellularProcess: 'Chemotropic recognition',
    ploidy: 'n',
    explanation: 'Vegetative mycelia of compatible mating strains grow toward one another.',
  },
  {
    id: 'f2',
    stageName: 'Plasmogamy (Cytoplasm Fusion)',
    structure: 'Binucleate Cell',
    cellularProcess: 'Fusion of protoplasms WITHOUT nuclear fusion',
    ploidy: 'n + n',
    explanation: 'Unlike Phycomycetes (immediate nuclear fusion), Ascomycetes & Basidiomycetes pause here in a distinct DIKARYOTIC (n + n) phase!',
    condition: 'n + n means two separate unfused haploid nuclei per cell — NOT 2n!',
  },
  {
    id: 'f3',
    stageName: 'Karyogamy (Nuclear Fusion)',
    structure: 'Young Ascus / Young Basidium / Zygospore',
    cellularProcess: 'Two haploid nuclei fuse → 1 diploid nucleus',
    ploidy: '2n',
    explanation: 'Brief diploid zygote nucleus forms immediately prior to reduction division.',
  },
  {
    id: 'f4',
    stageName: 'Meiosis → Haploid Sexual Spores',
    structure: 'Ascospores (inside Ascus) or Basidiospores (on Basidium)',
    cellularProcess: 'Meiotic spore formation',
    ploidy: 'n',
    explanation: 'Meiosis restores haploidy inside fruiting bodies (ascocarp/basidiocarp), dispersing genetically recombined haploid spores.',
  },
];

interface FungalGroupCard {
  id: 'phyco' | 'asco' | 'basidio' | 'deutero';
  name: string;
  mycelium: string;
  asexual: string;
  sexual: string;
  examples: string;
  keyNote: string;
}

const FUNGAL_GROUP_CARDS: FungalGroupCard[] = [
  {
    id: 'phyco',
    name: 'Phycomycetes',
    mycelium: 'Aseptate and coenocytic (multinucleate tube)',
    asexual: 'Motile zoospores or non-motile aplanospores produced endogenously inside sporangium',
    sexual: 'Isogamous, anisogamous, or oogamous fusion yielding zygospore',
    examples: 'Mucor, Rhizopus (bread mould), Albugo*',
    keyNote: '*Traditional NCERT placement: modern systematics classifies oomycetes like Albugo outside true Fungi (Stramenopiles).',
  },
  {
    id: 'asco',
    name: 'Ascomycetes (Sac Fungi)',
    mycelium: 'Branched and septate (Saccharomyces yeast is unicellular exception)',
    asexual: 'Conidia produced exogenously in chains on conidiophores',
    sexual: '4–8 endogenous ascospores inside sac-like ascus housed in ascocarps',
    examples: 'Saccharomyces, Penicillium, Aspergillus, Claviceps, Neurospora (genetics model), Morels & Truffles',
    keyNote: 'Exhibits a brief n + n dikaryotic phase inside ascogenous hyphae.',
  },
  {
    id: 'basidio',
    name: 'Basidiomycetes (Club Fungi)',
    mycelium: 'Branched, septate, prominent long-lived dikaryotic secondary mycelium',
    asexual: 'Asexual spores generally ABSENT; vegetative fragmentation common',
    sexual: 'No specialised sex organs; somatogamy → plasmogamy → basidium bearing 4 exogenous basidiospores',
    examples: 'Agaricus (mushroom), Ustilago (smut), Puccinia (wheat rust)',
    keyNote: 'Karyogamy and meiosis occur inside the club-shaped basidium inside basidiocarps.',
  },
  {
    id: 'deutero',
    name: 'Deuteromycetes (Imperfect Fungi)',
    mycelium: 'Branched and septate',
    asexual: 'Exogenous conidia ONLY',
    sexual: 'Sexual stage NOT discovered (hence imperfect!)',
    examples: 'Alternaria, Colletotrichum, Trichoderma',
    keyNote: 'Artificial grouping: whenever the sexual (perfect) stage is later discovered, the species is moved into Ascomycetes or Basidiomycetes!',
  },
];

export const Module06Fungi: React.FC = () => {
  const [groupId, setGroupId] = useState<FungalGroupCard['id']>('asco');
  const current = FUNGAL_GROUP_CARDS.find((g) => g.id === groupId) || FUNGAL_GROUP_CARDS[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod06-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Chitinous Cell Walls, Hyphal Architecture &amp; Three-Step Sexual Cycle
        </h3>
        <p>
          Fungi are heterotrophic <strong>absorptive</strong> eukaryotes whose cell walls contain <strong>chitin and polysaccharides</strong>. Except for unicellular yeast (<ScientificName genus="Saccharomyces" />), fungal bodies consist of slender filaments called <strong>hyphae</strong> interwoven into a <strong>mycelium</strong>. They thrive as decomposers, plant/animal parasites, or beneficial symbionts in <strong>lichens</strong> and vascular-plant <strong>mycorrhizae</strong>.
        </p>
        <p className="text-sm text-slate-300">
          Sexual reproduction proceeds in three conserved steps: <strong>Plasmogamy</strong> (fusion of motile/non-motile protoplasms), <strong>Karyogamy</strong> (fusion of nuclei), and <strong>Meiosis</strong> in the zygote yielding haploid spores. In Ascomycetes and Basidiomycetes, plasmogamy is separated in time from karyogamy by an intervening <strong>dikaryophase (<span className="font-mono text-purple-300">n + n</span>)</strong>.
        </p>
      </section>

      <BiologicalComparisonTable
        title={FUNGAL_CLASSES_TABLE.title}
        headers={FUNGAL_CLASSES_TABLE.headers}
        rows={FUNGAL_CLASSES_TABLE.rows}
        enablePairCompare
      />

      {/* Interactive Lab 06 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 06
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Fungal Structure and Reproductive Cycle Studio
          </h4>
        </div>

        <InteractiveAnatomyDiagram
          title="Coenocytic (Aseptate) vs Septate Fungal Hyphae"
          hotspots={FUNGAL_HYPHAE_HOTSPOTS}
          renderSvg={(sel, _show, onSel) => (
            <FungalStructuresSvg selectedId={sel} onSelect={onSel} />
          )}
        />

        <div className="space-y-2 pt-2">
          <div className="flex flex-wrap gap-2">
            {FUNGAL_GROUP_CARDS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroupId(g.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border transition-all ${
                  groupId === g.id
                    ? 'bg-cyan-500 text-black font-bold border-cyan-300'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {g.name.split(' (')[0]}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2 text-xs sm:text-sm">
            <div className="font-bold text-amber-300">{current.name}</div>
            <div><strong>Mycelium:</strong> {current.mycelium}</div>
            <div><strong>Asexual Reproduction:</strong> {current.asexual}</div>
            <div><strong>Sexual Phase:</strong> {current.sexual}</div>
            <div className="text-emerald-300">Examples: <em>{current.examples}</em></div>
            <p className="text-xs text-slate-400">{current.keyNote}</p>
          </div>
        </div>
      </section>

      <BiologicalProcessStepper
        title="Sexual Cycle: Plasmogamy → Dikaryophase (n + n) → Karyogamy → Meiosis"
        stages={FUNGAL_SEXUAL_STAGES}
      />

      <ConceptualTrapCard>
        <strong>Dikaryotic (<span className="font-mono">n + n</span>) ≠ Diploid (<span className="font-mono">2n</span>):</strong> A dikaryotic fungal cell carries two unfused haploid nuclei sharing one cytoplasm, NOT one fused diploid nucleus! Also note: <em>Basidiomycetes</em> generally lack asexual spores yet reproduce vigorously by vegetative fragmentation and sexual basidiospores; <em>Ascomycetes</em> produce asexual conidia exogenously yet sexual ascospores endogenously inside an ascus.
      </ConceptualTrapCard>
    </div>
  );
};
