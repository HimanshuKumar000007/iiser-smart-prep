import React, { useState } from 'react';
import { PLANT_ANATOMY_COMPARISON } from './bioStructData';
import { BiologicalComparisonTable, ConceptualTrapCard } from './FloralFormulaRenderer';
import { LeafAnatomyComparisonSvg } from './diagrams/PlantAnatomyDiagrams';

export const Module14LeafAnatomy: React.FC = () => {
  const [waterStressed, setWaterStressed] = useState<boolean>(false);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Dorsiventral (Dicot) vs Isobilateral (Monocot) Leaf &amp; Bulliform Cells
        </h3>
        <p>
          In a horizontal <strong>dorsiventral dicot leaf</strong>, the upper (adaxial) epidermis usually bears thicker cuticle and fewer stomata than the lower (abaxial) surface. Photosynthetic <strong>mesophyll</strong> differentiates into tightly packed upper columnar <strong>palisade parenchyma</strong> (high light capture) and loose air-spaced lower <strong>spongy parenchyma</strong> (gas exchange). Inside vascular bundles, <strong>xylem faces adaxially (upward)</strong> and <strong>phloem faces abaxially (downward)</strong>.
        </p>
        <p className="text-sm text-slate-300">
          In a vertical <strong>isobilateral grass (monocot) leaf</strong>, stomata occur roughly equally on both surfaces and mesophyll is undifferentiated. Large, colourless, thin-walled adaxial epidermal cells called <strong>bulliform cells</strong> lose turgor under water stress, contributing to inward leaf curling that reduces exposed transpiring area. <em>Supporting note:</em> Certain C4 plants (e.g., maize, sorghum) surround veins with chloroplast-rich wreaths (<strong>Kranz anatomy</strong>)—a C4 specialisation, NOT a universal monocot trait!
        </p>
      </section>

      {/* Interactive Lab 14 */}
      <section className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-[#0B1722] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
              Interactive Laboratory • 14
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Monocot–Dicot Leaf Cross-Section &amp; Bulliform Hydration Studio
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setWaterStressed((v) => !v)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border ${
              waterStressed ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-bold' : 'bg-cyan-500 text-black font-bold border-cyan-300'
            }`}
          >
            {waterStressed ? 'Grass State: Water Stressed (Flaccid Bulliform)' : 'Grass State: Well Hydrated (Turgid Bulliform)'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <LeafAnatomyComparisonSvg kind="dicot" />
          <LeafAnatomyComparisonSvg kind="monocot" waterStressed={waterStressed} />
        </div>
      </section>

      <BiologicalComparisonTable
        title={PLANT_ANATOMY_COMPARISON.title}
        headers={PLANT_ANATOMY_COMPARISON.headers}
        rows={PLANT_ANATOMY_COMPARISON.rows}
        enablePairCompare
      />

      <ConceptualTrapCard>
        Check leaf vascular orientation carefully: in transverse leaf sections, <strong>xylem points UPWARD (adaxial surface)</strong> while <strong>phloem points DOWNWARD (abaxial surface)</strong>! Also remember Kranz anatomy occurs in both C4 monocots AND C4 dicots (not every monocot)!
      </ConceptualTrapCard>
    </div>
  );
};
