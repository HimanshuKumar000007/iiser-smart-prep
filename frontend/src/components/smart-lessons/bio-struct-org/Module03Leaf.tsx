import React, { useState } from 'react';
import { BiologicalComparisonTable, ConceptualTrapCard, ScientificName } from './FloralFormulaRenderer';

type PhyllotaxyMode = 'alternate' | 'opposite' | 'whorled';
type LeafModMode = 'tendril' | 'spine' | 'phyllode' | 'insectivorous';

export const Module03Leaf: React.FC = () => {
  const [phyllo, setPhyllo] = useState<PhyllotaxyMode>('alternate');
  const [leafMod, setLeafMod] = useState<LeafModMode>('phyllode');

  const phylloData: Record<PhyllotaxyMode, { title: string; layout: string; examples: string }> = {
    alternate: {
      title: 'Alternate Phyllotaxy (1 Leaf per Node)',
      layout: 'Single leaf arises spirally at each node in alternating fashion, avoiding mutual shading.',
      examples: 'China rose (Hibiscus), Mustard, Sunflower',
    },
    opposite: {
      title: 'Opposite Phyllotaxy (2 Leaves per Node)',
      layout: 'A pair of leaves arise directly opposite each other at every node.',
      examples: 'Calotropis, Guava',
    },
    whorled: {
      title: 'Whorled Phyllotaxy (>2 Leaves per Node)',
      layout: 'Three or more leaves radiate symmetrically from a single stem node.',
      examples: 'Alstonia',
    },
  };

  const leafModDetails: Record<LeafModMode, { title: string; origin: string; example: string }> = {
    tendril: {
      title: 'Leaf Tendrils (Climbing)',
      origin: 'Whole leaf or terminal leaflets twist into slender climbing tendrils (stipules often enlarge to compensate photosynthesis).',
      example: 'Pea (Pisum sativum)',
    },
    spine: {
      title: 'Leaf Spines (Water Conservation & Defence)',
      origin: 'Entire leaves reduce to sharp spines drastically curbing transpiration while stem becomes green phylloclade.',
      example: 'Cacti (Opuntia)',
    },
    phyllode: {
      title: 'Phyllode (Flattened Photosynthetic Petiole)',
      origin: 'Short-lived bipinnate leaflets drop early; the PETIOLE flattens vertically into a leathery green blade!',
      example: 'Australian Acacia',
    },
    insectivorous: {
      title: 'Insectivorous Leaves (Nitrogen Supplement)',
      origin: 'Modified lamina traps insects (pitcher or hinged jaw trap) to supplement scarce soil nitrogen—plant remains photosynthetic!',
      example: 'Pitcher plant (Nepenthes), Venus flytrap',
    },
  };

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Leaf Parts, Venation &amp; Simple vs Compound Leaves (The Axillary Bud Rule)
        </h3>
        <p>
          A lateral flattened shoot organ originating at a node and invariably carrying a <strong>bud in its axil</strong>, the leaf consists of three regions: <strong>leaf base</strong> (sheathing in monocots; swollen <strong>pulvinus</strong> in legumes; optional paired stipules), <strong>petiole</strong> (absent in sessile leaves), and green expanded <strong>lamina</strong> traversed by midrib, veins, and veinlets.
        </p>
        <p className="text-sm text-slate-300">
          <strong>Simple vs Compound Test:</strong> An undivided lamina—or an incised lamina whose incisions do NOT reach the midrib—is a <strong>simple leaf</strong>. When incisions reach the midrib/common point breaking the blade into distinct <strong>leaflets</strong>, the leaf is <strong>compound</strong>: <strong>pinnately compound</strong> along a central <strong>rachis</strong> (<ScientificName genus="Neem" />) vs <strong>palmately compound</strong> radiating from one petiole tip (<ScientificName genus="Silk cotton" />). Crucially, <strong>a bud sits in the axil of the entire petiole, NEVER in the axil of individual leaflets!</strong>
        </p>
      </section>

      <BiologicalComparisonTable
        title="Reticulate vs Parallel Venation & Simple vs Compound Leaves"
        headers={['Category', 'Pattern A', 'Pattern B']}
        rows={[
          ['Venation Pattern', 'Reticulate (net-like veinlets; pinnate or palmate) — typical of dicots', 'Parallel (veins run roughly parallel) — typical of monocots (exceptions exist!)'],
          ['Blade Incision', 'Simple leaf: blade continuous or lobed short of midrib/petiole tip', 'Compound leaf: leaflets reach rachis (Pinnate: Neem) or petiole apex (Palmate: Silk cotton)'],
          ['Axillary Bud Check', 'Axillary bud sits right in leaf axil', 'Axillary bud sits ONLY at base of common petiole — ABSENT at leaflet bases!'],
        ]}
      />

      {/* Interactive Lab 03 */}
      <section className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-[#0B1722] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
            Interactive Laboratory • 03
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Leaf Phyllotaxy &amp; Modification Atlas
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3 text-xs">
            <div className="font-mono text-amber-300 font-bold">Stem Node Phyllotaxy Visualizer:</div>
            <div className="flex gap-1.5">
              {(['alternate', 'opposite', 'whorled'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPhyllo(p)}
                  className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer border ${
                    phyllo === p ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <svg viewBox="0 0 220 130" className="w-full max-w-[210px] mx-auto block" role="img" aria-label={`${phyllo} phyllotaxy diagram`}>
              <rect width="220" height="130" rx="10" fill="#050814" />
              <line x1="110" y1="12" x2="110" y2="118" stroke="#64748b" strokeWidth="5" />
              {phyllo === 'alternate' && (
                <>
                  <ellipse cx="78" cy="36" rx="24" ry="8" fill="#22c55e" />
                  <ellipse cx="142" cy="64" rx="24" ry="8" fill="#22c55e" />
                  <ellipse cx="78" cy="92" rx="24" ry="8" fill="#22c55e" />
                </>
              )}
              {phyllo === 'opposite' && (
                <>
                  {[42, 86].map((y) => (
                    <g key={y}>
                      <ellipse cx="78" cy={y} rx="24" ry="8" fill="#22c55e" />
                      <ellipse cx="142" cy={y} rx="24" ry="8" fill="#22c55e" />
                    </g>
                  ))}
                </>
              )}
              {phyllo === 'whorled' && (
                <>
                  {[0, 90, 180, 270].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return <ellipse key={deg} cx={110 + 30 * Math.cos(rad)} cy={65 + 16 * Math.sin(rad)} rx="18" ry="6" fill="#22c55e" />;
                  })}
                </>
              )}
            </svg>
            <div className="font-semibold text-white">{phylloData[phyllo].title}</div>
            <p className="text-slate-300">{phylloData[phyllo].layout}</p>
            <div className="text-emerald-300 font-mono">Examples: {phylloData[phyllo].examples}</div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3 text-xs">
            <div className="font-mono text-cyan-300 font-bold">Leaf Modification Selector:</div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['tendril', 'Leaf Tendril'],
                  ['spine', 'Leaf Spine'],
                  ['phyllode', 'Phyllode'],
                  ['insectivorous', 'Insectivorous'],
                ] as const
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setLeafMod(m)}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                    leafMod === m ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <div className="font-bold text-white text-sm pt-2">{leafModDetails[leafMod].title}</div>
            <p className="text-slate-300">{leafModDetails[leafMod].origin}</p>
            <div className="text-emerald-300 font-mono">Example: {leafModDetails[leafMod].example}</div>
          </div>
        </div>
      </section>

      <ConceptualTrapCard>
        <strong>Three Crucial Leaf Rules:</strong> (1) Leaflets lack axillary buds at their individual bases; (2) Venation is a useful clue, not infallible (some dicots have parallel veins, some monocots reticulate); (3) Australian <em>Acacia</em> <strong>phyllode</strong> is a modified photosynthetic <strong>petiole</strong>, NOT an ordinary leaf lamina!
      </ConceptualTrapCard>
    </div>
  );
};
