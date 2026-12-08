import React, { useState } from 'react';
import { BiologicalComparisonTable, ConceptualTrapCard } from './FloralFormulaRenderer';
import { StemAnatomyComparisonSvg } from './diagrams/PlantAnatomyDiagrams';

export const Module13StemAnatomy: React.FC = () => {
  const [showSecondaryGrowth, setShowSecondaryGrowth] = useState<boolean>(false);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Ringed Open Bundles (Dicot) vs Scattered Closed Bundles (Monocot)
        </h3>
        <p>
          In a typical <strong>dicot stem</strong> (e.g., sunflower), epidermis bears cuticle and multicellular trichomes, followed by a <strong>collenchymatous hypodermis</strong>, parenchymatous cortex, starch-rich endodermis (<strong>starch sheath</strong>), semilunar sclerenchymatous pericycle patches, a distinct <strong>ring of conjoint collateral open endarch vascular bundles</strong>, medullary rays, and central pith.
        </p>
        <p className="text-sm text-slate-300">
          In a typical <strong>monocot stem</strong> (e.g., maize), a rigid <strong>sclerenchymatous hypodermis</strong> encloses continuous undifferentiated parenchymatous ground tissue packed with numerous <strong>scattered, conjoint collateral closed endarch bundles</strong> wrapped in sclerenchymatous bundle sheaths (peripheral bundles smaller and denser; mature bundles often contain a water-filled <strong>protoxylem lacuna</strong>, though lacunae are not universal across all monocots).
        </p>
      </section>

      {/* Interactive Lab 13 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
              Interactive Laboratory • 13
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Monocot–Dicot Stem Anatomy Studio
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setShowSecondaryGrowth((s) => !s)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border ${
              showSecondaryGrowth ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
            }`}
          >
            {showSecondaryGrowth ? 'Hide Secondary Growth Note' : 'Inspect Dicot Cambial Ring'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <StemAnatomyComparisonSvg kind="dicot" />
          <StemAnatomyComparisonSvg kind="monocot" />
        </div>

        {showSecondaryGrowth && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs sm:text-sm space-y-1.5">
            <div className="font-bold text-amber-300">Supporting Concept: How Dicot Stems Grow Wider (Cambial Ring)</div>
            <p className="text-slate-200">
              Strips of <strong>intrafascicular cambium</strong> inside open vascular bundles join strips of dedifferentiated medullary-ray cells (<strong>interfascicular cambium</strong>) to form a complete cylindrical <strong>cambial ring</strong>. Dividing inward produces bulky <strong>secondary xylem</strong> (wood) while outward division produces <strong>secondary phloem</strong>, increasing stem girth.
            </p>
          </div>
        )}
      </section>

      <BiologicalComparisonTable
        title="Typical Dicot Stem vs Typical Monocot Stem (Maize)"
        headers={['Characteristic', 'Typical Dicot Stem', 'Typical Monocot Stem (Maize)']}
        rows={[
          ['Hypodermis', 'Collenchymatous (living)', 'Sclerenchymatous (dead)'],
          ['Ground Tissue', 'Differentiated (cortex, endodermis, pericycle, pith)', 'Undifferentiated continuous ground tissue (no cortex/pith boundary)'],
          ['Vascular Bundle Arrangement', 'Conjoint, arranged in a neat RING', 'Conjoint, SCATTERED throughout ground tissue'],
          ['Cambium & Bundle State', 'OPEN (fascicular cambium present)', 'CLOSED (cambium absent; protoxylem lacuna in maize)'],
          ['Xylem Maturation', 'Endarch (protoxylem inward)', 'Endarch (protoxylem inward)'],
        ]}
      />

      <ConceptualTrapCard>
        <strong>Four Common Stem Traps:</strong> (1) Both dicot AND monocot stems have <strong>endarch xylem</strong> (protoxylem facing centre); (2) "Open" vs "Closed" refers strictly to cambium presence—not outer epidermis openings; (3) Typical maize stems lack distinct cortex and pith; (4) Rare woody monocots like <em>Dracaena/Yucca</em> undergo anomalous thickening, so state "conventional vascular-cambium secondary growth is generally absent".
      </ConceptualTrapCard>
    </div>
  );
};
