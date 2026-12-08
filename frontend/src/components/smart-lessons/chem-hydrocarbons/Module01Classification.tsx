import React, { useState } from 'react';
import { GitBranch, Calculator } from 'lucide-react';
import { computeIHD } from './chemHydrocarbonsEngine';
import { InlineMath } from './MathView';

export const Module01Classification: React.FC = () => {
  const [family, setFamily] = useState<'alkane' | 'alkene' | 'alkyne' | 'cycloalkane' | 'aromatic'>('alkene');
  const [nCarbons, setNCarbons] = useState<number>(6);

  const c = Math.max(1, nCarbons);
  const hMap: Record<typeof family, number> = {
    alkane: 2 * c + 2,
    alkene: 2 * c,
    alkyne: Math.max(2, 2 * c - 2),
    cycloalkane: 2 * c,
    aromatic: Math.max(6, c + 0), // illustrative benzene/toluene check at c=6 -> 6
  };
  const h = family === 'aromatic' ? (c >= 6 ? 2 * c - 6 : 6) : hMap[family];
  const cEff = family === 'aromatic' && c < 6 ? 6 : c;
  const ihd = computeIHD({ C: cEff, H: h });

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1.1 Hydrocarbon Families: Saturated, Unsaturated &amp; Aromatic Frameworks
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">Saturated (Alkanes &amp; Cycloalkanes)</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Contain only single C–C and C–H <InlineMath math={String.raw`\sigma`} /> bonds (<InlineMath math="sp^3" /> C). Acyclic alkanes follow{' '}
              <InlineMath math={String.raw`\text{C}_n\text{H}_{2n+2}`} /> (<InlineMath math={String.raw`\text{IHD}=0`} />); monocyclic cycloalkanes share{' '}
              <InlineMath math={String.raw`\text{C}_n\text{H}_{2n}`} /> with alkenes (<InlineMath math={String.raw`\text{IHD}=1`} />).
            </p>
          </div>
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">Unsaturated (Alkenes &amp; Alkynes)</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Contain at least one <InlineMath math={String.raw`\text{C}=\text{C}`} /> double bond (<InlineMath math={String.raw`\text{C}_n\text{H}_{2n}`} />) or{' '}
              <InlineMath math={String.raw`\text{C}\equiv\text{C}`} /> triple bond (<InlineMath math={String.raw`\text{C}_n\text{H}_{2n-2}`} />), making them reactive toward electrophilic additions.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-emerald-300">Aromatic Hydrocarbons (Arenes)</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Delocalised cyclic <InlineMath math={String.raw`(4n+2)\pi`} /> electron systems (benzene <InlineMath math={String.raw`\text{C}_6\text{H}_6`} />, toluene, naphthalene) favouring electrophilic substitution over addition.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 01 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 01
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <GitBranch className="w-5 h-5 text-amber-400" />
            Hydrocarbon Formula &amp; Unsaturation (IHD) Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {([
            { id: 'alkane', label: 'Alkane' },
            { id: 'alkene', label: 'Alkene' },
            { id: 'alkyne', label: 'Alkyne' },
            { id: 'cycloalkane', label: 'Cycloalkane' },
            { id: 'aromatic', label: 'Mono-Arene (C ≥ 6)' },
          ] as const).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFamily(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                family === f.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs items-center">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Carbon Count n</span>
              <span className="font-mono font-bold text-amber-300">{cEff}</span>
            </div>
            <input
              type="range"
              min={family === 'alkane' ? 1 : family === 'aromatic' ? 6 : 2}
              max={10}
              step={1}
              value={cEff}
              onChange={(e) => setNCarbons(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="rounded-xl bg-[#040711] border border-cyan-500/25 p-4 flex items-center justify-between">
            <div>
              <div className="text-slate-400 font-mono">Molecular Formula</div>
              <div className="text-xl font-extrabold font-mono text-white">
                C{cEff}H{h}
              </div>
            </div>
            <div className="text-right">
              <div className="text-slate-400 font-mono flex items-center gap-1 justify-end">
                <Calculator className="w-3.5 h-3.5 text-cyan-300" /> IHD (Rings + π)
              </div>
              <div className="text-xl font-extrabold font-mono text-cyan-300">{ihd.ihd}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
