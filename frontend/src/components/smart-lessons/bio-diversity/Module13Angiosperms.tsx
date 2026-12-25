import React from 'react';
import {
  BiologicalComparisonTable,
  BiologicalProcessStepper,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ProcessStage,
  ScientificName,
} from './bioComponents';
import { FLOWER_DOUBLE_FERT_HOTSPOTS, FlowerCrossSectionSvg } from './diagrams/BotanyDiagrams';

const DOUBLE_FERT_STAGES: ProcessStage[] = [
  {
    id: 'ang1',
    stageName: 'Pollen Grain Germination on Stigma',
    structure: 'Stamen Anther → Pollen (2–3 celled reduced ♂ gametophyte)',
    cellularProcess: 'Pollen tube carries two non-motile male gametes down style',
    ploidy: 'n',
    explanation: 'Pollen enters ovule micropyle into the 7-celled, 8-nucleate embryo sac (typical Polygonum pattern; variations exist).',
  },
  {
    id: 'ang2',
    stageName: 'Syngamy (First Fertilisation)',
    structure: 'Male Gamete (n) + Egg Cell (n)',
    cellularProcess: 'True gametic fusion → Diploid Zygote → Embryo',
    ploidy: '2n',
    explanation: 'One male gamete fuses with the haploid egg cell at the micropylar egg apparatus.',
  },
  {
    id: 'ang3',
    stageName: 'Triple Fusion (Second Fertilisation)',
    structure: '2nd Male Gamete (n) + Two Polar Nuclei (n + n) [or 2n Secondary Nucleus]',
    cellularProcess: 'Three haploid nuclei fuse → Primary Endosperm Nucleus (PEN)',
    ploidy: '3n',
    explanation: 'Syngamy + Triple Fusion together constitute Double Fertilisation—unique to flowering plants!',
  },
  {
    id: 'ang4',
    stageName: 'Seed & Fruit Maturation',
    structure: 'Ovule → Seed (Integuments → Coat); Ovary → Fruit',
    cellularProcess: '3n PEN divides into nutritive endosperm; synergids & antipodals degenerate',
    ploidy: '2n',
    explanation: 'Most fruits develop from ovary alone; occasional accessory ("false") fruits like apple or strawberry incorporate the floral thalamus too.',
  },
];

export const Module13Angiosperms: React.FC = () => {
  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod13-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Enclosed Ovules, Embryo Sac &amp; Unique Double Fertilisation
        </h3>
        <p>
          In <strong>Angiosperms</strong> (from tiny aquatic <ScientificName genus="Wolffia" /> to towering 100 m <ScientificName genus="Eucalyptus" />), pollen grains and ovules develop inside specialised reproductive structures called <strong>flowers</strong>, and ovules remain enclosed within an <strong>ovary</strong>. Each ovule typically contains a reduced haploid female gametophyte (<strong>embryo sac</strong>) composed of <strong>7 cells and 8 nuclei</strong>: a 3-celled egg apparatus (1 egg + 2 synergids), 3 antipodal cells, and 1 central cell containing 2 polar nuclei.
        </p>
        <p className="text-sm text-slate-300">
          Upon pollen-tube entry, two male gametes discharge inside the embryo sac causing <strong>Double Fertilisation</strong>: <strong>syngamy</strong> produces the <span className="font-mono text-amber-300">2n</span> zygote (→ embryo), while <strong>triple fusion</strong> forms the typically <span className="font-mono text-emerald-300">3n</span> primary endosperm nucleus (→ nutritive endosperm).
        </p>
      </section>

      {/* Interactive Lab 13 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 13
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Flower Anatomy and Double Fertilization Studio
          </h4>
        </div>

        <InteractiveAnatomyDiagram
          title="Angiosperm Bisexual Flower Cross-Section"
          hotspots={FLOWER_DOUBLE_FERT_HOTSPOTS}
          renderSvg={(sel, _show, onSel) => (
            <FlowerCrossSectionSvg selectedId={sel} onSelect={onSel} />
          )}
        />
      </section>

      <BiologicalProcessStepper title="Double Fertilisation: Syngamy (2n) + Triple Fusion (3n)" stages={DOUBLE_FERT_STAGES} />

      <BiologicalComparisonTable
        title="Traditional Monocotyledons vs Dicotyledons Comparison"
        headers={['Trait (Common Tendency)', 'Dicotyledons', 'Monocotyledons']}
        rows={[
          ['Seed Cotyledons', 'Two cotyledons', 'Single cotyledon (scutellum in grasses)'],
          ['Leaf Venation', 'Reticulate (net-like) venation', 'Parallel venation'],
          ['Root System', 'Tap root system', 'Fibrous adventitious roots'],
          ['Floral Symmetry / Parts', 'Tetramerous or pentamerous (4s or 5s)', 'Trimerous (multiples of 3)'],
          ['Stem Vascular Bundles', 'Arranged in a ring; open with cambium (secondary growth)', 'Scattered closed bundles; typically no secondary cambium'],
        ]}
      />

      <ConceptualTrapCard>
        <strong>Modern Systematics &amp; Exceptions:</strong> Traditional "dicots" are paraphyletic; modern APG classification distinguishes true <strong>Eudicots</strong> (tricolpate pollen) from early-diverging angiosperms. Also remember <em>monocot vs dicot rules show natural exceptions</em> (e.g., reticulate venation in <em>Smilax</em> or parallel venation in <em>Calophyllum</em>)!
      </ConceptualTrapCard>
    </div>
  );
};
