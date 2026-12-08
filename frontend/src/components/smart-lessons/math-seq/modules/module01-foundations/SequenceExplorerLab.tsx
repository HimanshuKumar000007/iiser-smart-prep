import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { DiscreteSeqPlotSVG } from '../../DiscreteSeqPlotSVG';
import { SequencePresetKind, fmtNum, generateSequence } from '../../seqEngine';
import { InlineMath } from '../../MathView';

const PRESET_LABELS: { id: SequencePresetKind; label: string; formula: string; sigma: string }[] = [
  { id: 'ap', label: 'Arithmetic', formula: String.raw`a_k = a + (k-1)d`, sigma: String.raw`\sum_{k=1}^{n} [a+(k-1)d]` },
  { id: 'gp', label: 'Geometric', formula: String.raw`a_k = ar^{k-1}`, sigma: String.raw`\sum_{k=1}^{n} ar^{k-1}` },
  { id: 'natural', label: 'Natural (k)', formula: String.raw`a_k = k`, sigma: String.raw`\sum_{k=1}^{n} k` },
  { id: 'squares', label: 'Squares (k²)', formula: String.raw`a_k = k^2`, sigma: String.raw`\sum_{k=1}^{n} k^2` },
  { id: 'cubes', label: 'Cubes (k³)', formula: String.raw`a_k = k^3`, sigma: String.raw`\sum_{k=1}^{n} k^3` },
  { id: 'alternating', label: 'Alternating (-1)ᵏ', formula: String.raw`a_k = (-1)^k`, sigma: String.raw`\sum_{k=1}^{n} (-1)^k` },
  { id: 'reciprocal', label: 'Reciprocal (1/k)', formula: String.raw`a_k = \frac{1}{k}`, sigma: String.raw`\sum_{k=1}^{n} \frac{1}{k}` },
];

export const SequenceExplorerLab: React.FC = () => {
  const [preset, setPreset] = useState<SequencePresetKind>('ap');
  const [count, setCount] = useState(8);
  const [selIndex, setSelIndex] = useState(5);
  const [a0, setA0] = useState(2);
  const [d0, setD0] = useState(3);
  const [r0, setR0] = useState(0.5);
  const [showSeq, setShowSeq] = useState(true);
  const [showSum, setShowSum] = useState(true);
  const [showGuide, setShowGuide] = useState(false);

  const pts = generateSequence(preset, count, { a: a0, d: d0, r: r0 });
  const clampedIdx = Math.max(1, Math.min(pts.length, selIndex));
  const selected = pts[clampedIdx - 1];
  const prevSum = clampedIdx > 1 ? pts[clampedIdx - 2].S : 0;
  const meta = PRESET_LABELS.find((p) => p.id === preset)!;
  const mode: 'term' | 'partial_sum' | 'both' =
    showSeq && showSum ? 'both' : showSum ? 'partial_sum' : 'term';

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 01 · Sequence and Partial Sum Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect discrete integer-indexed terms aₖ alongside cumulative partial sums Sₖ = Sₖ₋₁ + aₖ.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPreset('ap'); setCount(8); setSelIndex(5); setA0(2); setD0(3); setR0(0.5); setShowSeq(true); setShowSum(true); setShowGuide(false);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {PRESET_LABELS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPreset(p.id)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              preset === p.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <DiscreteSeqPlotSVG
            points={pts}
            valueMode={mode}
            showGuideLine={showGuide}
            selectedIndex={clampedIdx}
            ariaLabel="Discrete sequence terms and partial sums at integer indices"
          />
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/25 p-2.5">
            <div className="flex items-center gap-2 min-w-max text-[11px] font-mono">
              {pts.slice(0, 10).map((p) => (
                <button
                  key={p.n}
                  type="button"
                  onClick={() => setSelIndex(p.n)}
                  className={`px-2.5 py-1.5 rounded-lg border text-left transition-colors ${
                    p.n === clampedIdx
                      ? 'bg-fuchsia-500/20 border-fuchsia-400/40 text-fuchsia-200'
                      : 'bg-white/[0.03] border-white/10 text-slate-300'
                  }`}
                >
                  <div>a_{p.n} = {fmtNum(p.a, 3)}</div>
                  <div className="text-amber-300">S_{p.n} = {fmtNum(p.S, 3)}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">
              Displayed terms n = {count}
              <input type="range" min={4} max={16} step={1} value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="block text-fuchsia-300">
              Inspect index k = {clampedIdx}
              <input type="range" min={1} max={count} step={1} value={clampedIdx} onChange={(e) => setSelIndex(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>

            {(preset === 'ap' || preset === 'gp') && (
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/10">
                <label className="text-slate-300">
                  a₁ = {a0}
                  <input type="range" min={-4} max={6} step={1} value={a0} onChange={(e) => setA0(Number(e.target.value))} className="w-full accent-sky-400" />
                </label>
                {preset === 'ap' ? (
                  <label className="text-slate-300">
                    d = {d0}
                    <input type="range" min={-4} max={5} step={1} value={d0} onChange={(e) => setD0(Number(e.target.value))} className="w-full accent-sky-400" />
                  </label>
                ) : (
                  <label className="text-slate-300">
                    r = {r0}
                    <input type="range" min={-1.5} max={2} step={0.25} value={r0} onChange={(e) => setR0(Number(e.target.value))} className="w-full accent-sky-400" />
                  </label>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-1 border-t border-white/10 text-slate-300">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showSeq} onChange={(e) => setShowSeq(e.target.checked || !showSum ? e.target.checked : true)} className="accent-sky-400" />
                Sequence aₙ
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showSum} onChange={(e) => setShowSum(e.target.checked)} className="accent-amber-400" />
                Partial Sums Sₙ
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showGuide} onChange={(e) => setShowGuide(e.target.checked)} className="accent-slate-400" />
                Visual guide
              </label>
            </div>
          </div>

          {selected && (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
              <div className="uppercase tracking-wider font-semibold text-cyan-300">Formula &amp; Recovery Check</div>
              <div className="text-slate-200"><InlineMath math={meta.formula} /> &nbsp;|&nbsp; <InlineMath math={meta.sigma} /></div>
              <div className="text-white font-mono text-sm">
                a_{clampedIdx} = {fmtNum(selected.a, 4)} &nbsp;|&nbsp; S_{clampedIdx} = {fmtNum(selected.S, 4)}
              </div>
              <div className="text-emerald-200">
                Recovery: <InlineMath math={`S_{${clampedIdx}} - S_{${clampedIdx - 1}} = ${fmtNum(selected.S, 3)} - (${fmtNum(prevSum, 3)}) = ${fmtNum(selected.S - prevSum, 3)} = a_{${clampedIdx}}`} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
