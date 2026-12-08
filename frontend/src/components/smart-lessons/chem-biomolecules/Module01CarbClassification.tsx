import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';
import { SUGAR_DIAGNOSTICS } from './chemBiomoleculesEngine';

export const Module01CarbClassification: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('sucrose');
  const current = SUGAR_DIAGNOSTICS.find((s) => s.id === selectedId) || SUGAR_DIAGNOSTICS[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Modern Definition &amp; Exceptions to <InlineMath math={String.raw`\text{C}_x(\text{H}_2\text{O})_y`} />
        </h3>
        <p>
          Originally termed “hydrates of carbon” (<InlineMath math={String.raw`\text{C}_x(\text{H}_2\text{O})_y`} />), simple formula-matching fails both ways: <strong>Acetic acid</strong> (<InlineMath math={String.raw`\text{C}_2\text{H}_4\text{O}_2 = \text{C}_2(\text{H}_2\text{O})_2`} />) and formaldehyde (<InlineMath math={String.raw`\text{CH}_2\text{O}`} />) fit the formula yet are NOT carbohydrates, whereas <strong>Rhamnose</strong> (<InlineMath math={String.raw`\text{C}_6\text{H}_{12}\text{O}_5`} />) and deoxyribose (<InlineMath math={String.raw`\text{C}_5\text{H}_{10}\text{O}_4`} />) ARE carbohydrates! Chemically, carbohydrates are <strong>optically active polyhydroxy aldehydes or ketones</strong> (or compounds producing them on hydrolysis).
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Hydrolysis Classes &amp; Reducing vs Non-Reducing Sugars
        </h3>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
          <li>
            <strong>Monosaccharides:</strong> Cannot hydrolyse further (~20 natural; e.g., glucose aldohexose, fructose ketohexose, ribose aldopentose).
          </li>
          <li>
            <strong>Oligosaccharides:</strong> Yield <strong>2 to 10</strong> monosaccharide units on hydrolysis (e.g., sucrose, maltose, lactose = disaccharides).
          </li>
          <li>
            <strong>Polysaccharides:</strong> Yield huge chains of monosaccharides (starch, cellulose, glycogen); taste non-sweet (<em>non-sugars</em>).
          </li>
          <li>
            <strong>Reducing Sugars:</strong> Carbohydrates that reduce <strong>Tollens’ reagent</strong> and <strong>Fehling’s solution</strong> because they possess a free aldehyde, <InlineMath math={String.raw`\alpha`} />-hydroxy ketone, or free hemiacetal/hemiketal group. ALL monosaccharides AND disaccharides maltose &amp; lactose are reducing; <strong>Sucrose is NON-REDUCING!</strong>
          </li>
        </ul>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 01
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Sugar Classification &amp; Reducing Status Lab
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {SUGAR_DIAGNOSTICS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                selectedId === s.id
                  ? 'bg-amber-500 text-black font-bold border-amber-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {s.name.split(' (')[0]}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-cyan-300">{current.category}</span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                current.reducing
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/35'
                  : 'bg-rose-500/20 text-rose-300 border-rose-500/35'
              }`}
            >
              {current.reducing ? 'Reducing Sugar (+ Tollens’/Fehling’s)' : 'Non-Reducing Sugar (− Tollens’/Fehling’s)'}
            </span>
          </div>
          <div className="text-white"><strong>Linkage:</strong> {current.linkage}</div>
          <div className="text-slate-300 text-xs"><strong>Hydrolysis:</strong> {current.hydrolysisProducts}</div>
          <p className="text-xs text-amber-200/90">{current.examFact}</p>
        </div>
      </section>
    </div>
  );
};
