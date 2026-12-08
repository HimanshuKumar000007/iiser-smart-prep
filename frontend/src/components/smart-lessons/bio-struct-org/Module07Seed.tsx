import React, { useState } from 'react';
import { BiologicalComparisonTable, ConceptualTrapCard } from './FloralFormulaRenderer';
import { SeedAnatomySvg } from './diagrams/PlantMorphologyDiagrams';

export const Module07Seed: React.FC = () => {
  const [seedView, setSeedView] = useState<'dicot' | 'monocot'>('monocot');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Dicot Bean Seed vs Monocot Maize Caryopsis &amp; Endosperm Retention
        </h3>
        <p>
          Fertilised ovules mature into <strong>seeds</strong> enclosed by a seed coat (outer <strong>testa</strong>, inner <strong>tegmen</strong>), enclosing an embryo made of an embryonal axis (<strong>plumule</strong> shoot apex + <strong>radicle</strong> root apex) and one (monocot) or two (dicot) <strong>cotyledons</strong>. On dicot coats, the <strong>hilum</strong> scar marks funicle attachment, above which sits a tiny water/O₂-admitting pore, the <strong>micropyle</strong>.
        </p>
        <p className="text-sm text-slate-300">
          In cereal grains like <strong>maize</strong>, the fruit wall (pericarp) fuses inseparably with the seed coat—making the grain botanically a one-seeded fruit called a <strong>caryopsis</strong>. Its large starchy endosperm is bordered by a protein-rich <strong>aleurone layer</strong>, separated from a shield-shaped single cotyledon (<strong>scutellum</strong>), with protective sheaths covering the plumule (<strong>coleoptile</strong>) and radicle (<strong>coleorhiza</strong>).
        </p>
      </section>

      {/* Interactive Lab 07 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
              Interactive Laboratory • 07
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Monocot (Maize) vs Dicot (Bean) Seed Anatomy Studio
            </h4>
          </div>
          <div className="flex gap-1.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setSeedView('dicot')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                seedView === 'dicot' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Dicot Seed (Bean / Gram)
            </button>
            <button
              type="button"
              onClick={() => setSeedView('monocot')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                seedView === 'monocot' ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Monocot Grain (Maize)
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#050814] overflow-hidden max-w-lg mx-auto">
          <SeedAnatomySvg kind={seedView} />
        </div>

        <p className="text-xs text-slate-300">
          <em>Supporting Germination Note:</em> Water imbibition initiates radicle emergence; <strong>epigeal</strong> germination pushes cotyledons above soil (bean, castor), whereas <strong>hypogeal</strong> keeps cotyledons/scutellum subterranean (pea, maize).
        </p>
      </section>

      <BiologicalComparisonTable
        title="Monocot vs Dicot & Albuminous vs Exalbuminous Seeds"
        headers={['Feature', 'Dicot Example (Bean, Gram, Pea)', 'Dicot Exception (Castor)', 'Monocot Example (Maize, Wheat)', 'Non-Endospermic Monocot (Orchid)']}
        rows={[
          ['Cotyledons', 'Two fleshy cotyledons', 'Two thin cotyledons', 'One shield-shaped Scutellum', 'One reduced cotyledon'],
          ['Endosperm at Maturity', 'Exalbuminous (consumed by embryo)', 'ALBUMINOUS (persistent oily endosperm!)', 'Albuminous (bulky starchy + aleurone)', 'EXALBUMINOUS (monocot exception!)'],
          ['Special Sheaths / Fruit Coat', 'Free testa & tegmen; epicotyl/hypocotyl', 'Caruncle + testa', 'Pericarp fused with seed coat (caryopsis); Coleoptile & Coleorhiza', 'Minute dust-like seed without endosperm'],
        ]}
        enablePairCompare
      />

      <ConceptualTrapCard>
        <strong>Cotyledon Count ≠ Endosperm Persistence!</strong> Although most dicots are exalbuminous (pea, gram, bean), <strong>Castor</strong> is a <em>dicot</em> with a persistent endosperm (albuminous); conversely, although most monocots are albuminous (maize, wheat, coconut), <strong>Orchids</strong> are <em>monocots</em> whose mature seeds are non-endospermic!
      </ConceptualTrapCard>
    </div>
  );
};
