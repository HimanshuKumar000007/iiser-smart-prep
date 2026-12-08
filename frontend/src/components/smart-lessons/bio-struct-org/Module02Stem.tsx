import React, { useState } from 'react';
import { BiologicalComparisonTable, ConceptualTrapCard, ScientificName } from './FloralFormulaRenderer';

type StemModKey = 'rhizome' | 'tuber' | 'corm' | 'bulb' | 'subaerial' | 'aerial';

const STEM_MODS: Record<
  StemModKey,
  { title: string; role: string; anatomy: string; examples: string }
> = {
  rhizome: {
    title: 'Rhizome (Horizontal Underground Stem)',
    role: 'Food storage, perennation through unfavourable drought/winter, vegetative propagation.',
    anatomy: 'Horizontal thick subterranean axis showing clear nodes, short internodes, scaly brown leaves & axillary/terminal buds.',
    examples: 'Ginger, Turmeric, Banana',
  },
  tuber: {
    title: 'Stem Tuber (Swollen Tip of Underground Branch)',
    role: 'Starchy storage + clonal propagation via "eyes".',
    anatomy: 'Swollen terminal underground stolon tip bearing sunken nodes called "eyes", each holding a bud in a tiny scale-leaf axil!',
    examples: 'Potato (Solanum tuberosum)',
  },
  corm: {
    title: 'Corm (Vertical Condensed Underground Stem)',
    role: 'Vertical food storage & seasonal perennation.',
    anatomy: 'Short thick vertical underground axis bearing circular nodes, dry scale leaves & contractile adventitious roots.',
    examples: 'Colocasia (Zaminkand / Amorphophallus)',
  },
  bulb: {
    title: 'Bulb (Discoid Stem + Fleshy Storage Leaves)',
    role: 'Overwintering food storage inside concentric fleshy leaf bases.',
    anatomy: 'Reduced flattened conical stem disc at base bearing fibrous roots downward and overlapping fleshy leaf bases upward!',
    examples: 'Onion (Allium cepa), Garlic',
  },
  subaerial: {
    title: 'Subaerial Creeping Stems (Runner, Stolon, Sucker, Offset)',
    role: 'Rapid horizontal clonal spread across soil or water surface.',
    anatomy: 'Runner (Slender creeping stem in grasses/strawberry); Stolon (slender lateral arch rooting back to ground, e.g. jasmine); Sucker (oblique basal shoot emerging upward, e.g. Mint, Chrysanthemum); Offset (short thick aquatic internode rosette in Pistia & Eichhornia).',
    examples: 'Grasses, Mint, Chrysanthemum, Pistia, Eichhornia',
  },
  aerial: {
    title: 'Aerial Stem Modifications (Tendrils, Thorns, Phylloclades)',
    role: 'Climbing support, herbivore defence, or xerophytic stem photosynthesis.',
    anatomy: 'Axillary buds convert into spirally coiled tendrils (Grapevine, Gourds/Cucurbits) or hard woody pointed thorns (Citrus, Bougainvillea); flattened/cylindrical fleshy green stems (Opuntia, Euphorbia phylloclades) take over photosynthesis while leaves drop or turn into spines.',
    examples: 'Grapevine, Cucumber/Pumpkin, Citrus, Bougainvillea, Opuntia, Euphorbia',
  },
};

export const Module02Stem: React.FC = () => {
  const [modKey, setModKey] = useState<StemModKey>('bulb');
  const current = STEM_MODS[modKey];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Shoot Axis Traits &amp; Classification of Stem Modifications
        </h3>
        <p>
          Developing from the embryonic <strong>plumule</strong>, the stem forms the ascending shoot axis carrying <strong>nodes</strong> (where leaves and branches originate), intervening <strong>internodes</strong>, and terminal/axillary buds. Beyond conducting water, minerals, and photosynthates, stems undergo remarkable underground, subaerial, and aerial modifications for storage, perennation, vegetative spread, climbing, defence, and photosynthesis.
        </p>
      </section>

      {/* Interactive Lab 02 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 02
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Stem Modification and Vegetative Propagation Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ['rhizome', 'Rhizome (Ginger)'],
              ['tuber', 'Tuber (Potato)'],
              ['corm', 'Corm (Colocasia)'],
              ['bulb', 'Bulb (Onion)'],
              ['subaerial', 'Subaerial (Runner / Offset)'],
              ['aerial', 'Aerial (Tendril / Thorn / Opuntia)'],
            ] as const
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setModKey(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border ${
                modKey === k
                  ? 'bg-amber-500 text-black font-bold border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2 text-xs sm:text-sm">
          <div className="font-bold text-amber-300 text-base">{current.title}</div>
          <div><strong>Diagnostic Organ Indicators (Nodes / Buds):</strong> {current.anatomy}</div>
          <div className="text-cyan-200"><strong>Adaptive Function:</strong> {current.role}</div>
          <div className="text-emerald-300 font-mono text-xs">Representative Examples: {current.examples}</div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Convergent Organ Comparisons: Same Function, Different Morphological Origin"
        headers={['Comparison Pair', 'Stem-Derived Structure', 'Leaf- or Root-Derived Counterpart']}
        rows={[
          ['Thorns vs Spines', 'Bougainvillea & Citrus THORNS arise from axillary buds (deep vascularised stem)', 'Cactus / Opuntia SPINES are modified leaves (no axillary buds inside spine)'],
          ['Tendrils', 'Grapevine & Pumpkin/Cucumber/Watermelon tendrils arise from axillary buds', 'Garden Pea (Pisum) upper leaflets transform into leaf tendrils'],
          ['Fleshy Storage Swellings', 'Potato tuber has nodal eyes/buds (modified stem); Ginger rhizome has nodes & scales', 'Sweet potato is an adventitious storage root (zero nodes)'],
          ['Green Photosynthesis', 'Opuntia flattened stem (phylloclade) / Euphorbia fleshy cylindrical stem', 'Australian Acacia flattened petiole (phyllode) vs typical lamina'],
        ]}
      />

      <ConceptualTrapCard>
        In an <strong>Onion bulb</strong>, almost all the edible fleshy white rings are swollen <strong>leaf bases</strong>—the actual stem is merely the tiny flattened basal disc! Similarly, never treat all tendrils or thorns as homologous: <em>Bougainvillea</em> thorns are stem-derived, whereas <em>Opuntia</em> spines are leaf-derived; <ScientificName genus="Pisum" /> tendrils are leaf-derived, whereas gourd tendrils are stem-derived!
      </ConceptualTrapCard>
    </div>
  );
};
