import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

type PolymerMode = 'DNA' | 'RNA';

export const Module08NucleicUnits: React.FC = () => {
  const [mode, setMode] = useState<PolymerMode>('DNA');
  const [unitLevel, setUnitLevel] = useState<'nucleoside' | 'nucleotide'>('nucleotide');

  const sugar = mode === 'DNA' ? 'β-D-2-Deoxyribose (no –OH at C-2′)' : 'β-D-Ribose (–OH at C-2′)';
  const pyrimidines = mode === 'DNA' ? 'Cytosine (C) & Thymine (T)' : 'Cytosine (C) & Uracil (U)';
  const assembly =
    unitLevel === 'nucleoside'
      ? `Pentose Sugar (${sugar.split(' (')[0]}) + Nitrogenous Base at C-1′`
      : `Nucleoside + Phosphoric Acid esterified at C-5′ (linked to next unit via 3′→5′ phosphodiester bridge)`;

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Three Building Blocks: Pentose Sugar, Nitrogenous Bases &amp; Phosphate
        </h3>
        <p>
          Complete hydrolysis of DNA or RNA yields three chemical components:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
          <li>
            <strong>Pentose Sugar:</strong> <InlineMath math={String.raw`\beta`} />-D-<strong>2-deoxyribose</strong> in DNA (lacks oxygen at <InlineMath math={String.raw`\text{C-2}’`} />, enhancing stability) vs <InlineMath math={String.raw`\beta`} />-D-<strong>ribose</strong> in RNA.
          </li>
          <li>
            <strong>Nitrogenous Bases:</strong> Bicyclic <strong>Purines</strong> = Adenine (A) and Guanine (G) in both; Monocyclic <strong>Pyrimidines</strong> = Cytosine (C) in both, <strong>Thymine (T) exclusively in DNA</strong>, and <strong>Uracil (U) exclusively in RNA</strong>!
          </li>
          <li>
            <strong>Nucleoside vs Nucleotide:</strong> Attaching a base to sugar <InlineMath math={String.raw`\text{C-1}’`} /> makes a <strong>nucleoside</strong>; adding phosphate at <InlineMath math={String.raw`\text{C-5}’`} /> forms a <strong>nucleotide</strong>, which polymerises via <strong><InlineMath math={String.raw`5’\to 3’`} /> phosphodiester linkages</strong>.
          </li>
        </ul>
        <div className="rounded-xl border border-white/10 bg-[#090E20] p-3">
          <BlockMath math={String.raw`\text{Base} + \text{Sugar} \xrightarrow{\text{N-glycosidic }(1’)} \text{Nucleoside} \xrightarrow{+\text{H}_3\text{PO}_4\ (5’)} \text{Nucleotide} \xrightarrow{3’\text{--}5’\text{ Phosphodiester}} \text{Polynucleotide}`} />
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 08
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Nucleoside vs Nucleotide &amp; DNA/RNA Component Builder
          </h4>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="flex rounded-xl overflow-hidden border border-white/10 text-xs">
            {(['DNA', 'RNA'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 font-mono font-bold cursor-pointer ${
                  mode === m ? 'bg-amber-500 text-black' : 'bg-white/5 text-slate-300'
                }`}
              >
                {m} Polymer
              </button>
            ))}
          </div>
          <div className="flex rounded-xl overflow-hidden border border-white/10 text-xs">
            {(['nucleoside', 'nucleotide'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnitLevel(u)}
                className={`px-3 py-1.5 font-mono cursor-pointer capitalize ${
                  unitLevel === u ? 'bg-cyan-500 text-black font-bold' : 'bg-white/5 text-slate-300'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
            <span className="text-cyan-300">Sugar: {sugar}</span>
            <span className="text-emerald-300">Purines: A, G · Pyrimidines: {pyrimidines}</span>
          </div>
          <div className="text-white font-semibold pt-1">Unit Formula: {assembly}</div>
        </div>
      </section>
    </div>
  );
};
