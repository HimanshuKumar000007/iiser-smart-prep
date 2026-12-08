import React, { useState } from 'react';
import { BiologicalComparisonTable, ConceptualTrapCard } from './FloralFormulaRenderer';

export const Module06Fruit: React.FC = () => {
  const [drupeKind, setDrupeKind] = useState<'mango' | 'coconut'>('coconut');
  const [layerFocus, setLayerFocus] = useState<'epicarp' | 'mesocarp' | 'endocarp' | 'endosperm'>('mesocarp');

  const layerDescriptions: Record<typeof drupeKind, Record<typeof layerFocus, string>> = {
    mango: {
      epicarp: 'Thin outer peel/skin (protective exocarp).',
      mesocarp: 'Thick, fleshy, juicy EDIBLE yellow pulp!',
      endocarp: 'Hard stony inner pit enclosing a single non-endospermic seed.',
      endosperm: 'Consumed during seed development inside the stony endocarp pit (cotyledons store food).',
    },
    coconut: {
      epicarp: 'Smooth tough outer green/brown husk skin.',
      mesocarp: 'Dry, thick FIBROUS coir husk (NOT the edible white flesh!).',
      endocarp: 'Hard brown woody shell surrounding the seed inside.',
      endosperm: 'EDIBLE white solid cellular endosperm + milky nuclear liquid coconut water!',
    },
  };

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Fruit Origins, Parthenocarpy, Pericarp &amp; Drupe Cross-Sections
        </h3>
        <p>
          A fruit is typically a mature or ripened ovary developed after fertilisation; when formed <strong>without fertilisation</strong>, it is a <strong>parthenocarpic fruit</strong> (e.g., cultivated seedless banana). Fruits developing strictly from the ovary wall (<strong>pericarp</strong>: outer epicarp, middle mesocarp, inner endocarp) are <strong>true fruits</strong> (mango, tomato, pea), whereas fruits incorporating the floral thalamus or receptacle are <strong>accessory / false fruits</strong> (apple, strawberry, cashew).
        </p>
      </section>

      {/* Interactive Lab 06 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 06
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Fruit Development &amp; Drupe Cross-Section Explorer (Mango vs Coconut)
            </h4>
          </div>
          <div className="flex gap-1.5 text-xs font-mono">
            {(['mango', 'coconut'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setDrupeKind(k)}
                className={`px-3 py-1 rounded-lg capitalize cursor-pointer border ${
                  drupeKind === k ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {k} Drupe
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {(['epicarp', 'mesocarp', 'endocarp', 'endosperm'] as const).map((layer) => (
            <button
              key={layer}
              type="button"
              onClick={() => setLayerFocus(layer)}
              className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer border ${
                layerFocus === layer ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              {layer}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2 text-xs sm:text-sm">
          <div className="font-bold text-cyan-300 capitalize">
            {drupeKind} — {layerFocus}
          </div>
          <p className="text-white">{layerDescriptions[drupeKind][layerFocus]}</p>
          <p className="text-xs text-slate-400">
            Notice that both Mango and Coconut develop from monocarpellary superior ovaries into 1-seeded <strong>drupes</strong>—yet the edible portion differs completely (mesocarp in mango vs cellular/nuclear endosperm in coconut)!
          </p>
        </div>
      </section>

      <BiologicalComparisonTable
        title="True vs Accessory & Supporting Fruit Classifications"
        headers={['Fruit Category', 'Developmental Origin', 'Representative Examples']}
        rows={[
          ['True Simple Fruit', 'Single ovary of one flower (fleshy or dry)', 'Mango (drupe), Tomato (berry), Pea (legume), Mustard (siliqua)'],
          ['Accessory (False) Fruit', 'Ovary + enlarged fleshy thalamus or perianth', 'Apple (thalamus), Cashew, Pear'],
          ['Aggregate Fruit (Etaerio)', 'Multiple free apocarpous carpels of ONE flower', 'Strawberry (aggregate + accessory thalamus), Custard apple'],
          ['Multiple / Composite Fruit', 'Entire compact inflorescence fused into one structure', 'Pineapple, Jackfruit, Mulberry'],
        ]}
      />

      <ConceptualTrapCard>
        <strong>Coconut Edible Part Trap:</strong> In coconut (<em>Cocos nucifera</em>), the outer husky fibre used for coir is the <strong>fibrous mesocarp</strong>, the hard shell is the <strong>endocarp</strong>, and what we eat and drink is strictly the <strong>endosperm</strong> (NOT the mesocarp)!
      </ConceptualTrapCard>
    </div>
  );
};
