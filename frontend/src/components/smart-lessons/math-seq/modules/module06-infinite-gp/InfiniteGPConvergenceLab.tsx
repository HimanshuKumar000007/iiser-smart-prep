import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, StepForward, Sparkles } from 'lucide-react';
import { DiscreteSeqPlotSVG } from '../../DiscreteSeqPlotSVG';
import {
  analyzeInfiniteGP,
  fmtNum,
  generateSequence,
  gpRemainder,
} from '../../seqEngine';
import { InlineMath } from '../../MathView';

type VizMode = 'subdivision' | 'partial_sums' | 'remainder';

export const InfiniteGPConvergenceLab: React.FC = () => {
  const [vizMode, setVizMode] = useState<VizMode>('partial_sums');
  const [a, setA] = useState(1);
  const [r, setR] = useState(0.5);
  const [nTerms, setNTerms] = useState(8);
  const [tolerance, setTolerance] = useState(0.01);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setNTerms((prev) => {
        if (prev >= 18) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 550);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const analysis = analyzeInfiniteGP(a, r);
  const pts = generateSequence('gp', nTerms, { a, r });
  const currentPt = pts[pts.length - 1];
  const rem = gpRemainder(a, r, nTerms);

  // Required n for |R_n| <= tolerance when 0 < |r| < 1
  let reqTermsForTol: number | null = null;
  if (analysis.converges && Math.abs(r) > 1e-9 && Math.abs(a) > 1e-9 && tolerance > 0) {
    const bound = Math.abs(a) / Math.abs(1 - r);
    if (bound <= tolerance) {
      reqTermsForTol = 0;
    } else {
      reqTermsForTol = Math.ceil(Math.log(tolerance / bound) / Math.log(Math.abs(r)));
    }
  }

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/30 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Sparkles className="w-4 h-4" />
            Signature Lab 06 · Infinite Geometric Series &amp; Convergence Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Watch partial sums converge to a / (1 - r) iff |r| &lt; 1, alternate when -1 &lt; r &lt; 0, or diverge outside (-1, 1).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setIsPlaying(false); setA(1); setR(0.5); setNTerms(8); setVizMode('partial_sums');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Mode Switcher + Ratio Presets */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {([
          { id: 'partial_sums', label: 'Mode B · Partial Sums Sₙ vs S∞' },
          { id: 'subdivision', label: 'Mode A · Geometric Subdivision' },
          { id: 'remainder', label: 'Mode C · Term & Remainder |Rₙ|' },
        ] as { id: VizMode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setVizMode(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              vizMode === m.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {[
          { label: 'Classic r=0.5', a: 1, r: 0.5 },
          { label: 'Alternating r=-0.5', a: 1, r: -0.5 },
          { label: 'Slow r=0.8', a: 1, r: 0.8 },
          { label: 'Oscillating Div. r=-1', a: 1, r: -1 },
          { label: 'Linear Div. r=1', a: 1, r: 1 },
          { label: 'Unbounded r=1.25', a: 1, r: 1.25 },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setA(p.a); setR(p.r); }}
            className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] text-slate-300"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          {vizMode === 'partial_sums' && (
            <DiscreteSeqPlotSVG
              points={pts}
              valueMode="partial_sum"
              showGuideLine
              limitLine={analysis.converges ? analysis.infiniteSum : null}
              ariaLabel="Partial sums Sn approaching or diverging from infinite sum"
            />
          )}

          {vizMode === 'subdivision' && (
            <div className="rounded-2xl border border-white/10 bg-[#060A16] p-5 space-y-4">
              {r > 0 && r < 1 && a > 0 ? (
                <>
                  <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Unit-Scaled Geometric Bar Subdivision (S_{nTerms} / S_∞ = {fmtNum((currentPt?.S ?? 0) / (analysis.infiniteSum ?? 1) * 100, 2)}%)
                  </div>
                  <div className="w-full h-14 rounded-xl border border-white/15 bg-black/50 overflow-hidden flex">
                    {pts.map((pt, idx) => {
                      const fracPct = (pt.a / (analysis.infiniteSum ?? 1)) * 100;
                      const colors = ['#06b6d4', '#38bdf8', '#34d399', '#a855f7', '#f59e0b', '#ec4899'];
                      return (
                        <div
                          key={pt.n}
                          title={`Term ${pt.n}: ${fmtNum(pt.a, 4)}`}
                          style={{
                            width: `${Math.max(0.4, fracPct)}%`,
                            backgroundColor: colors[idx % colors.length],
                          }}
                          className="h-full border-r border-[#060A16] flex items-center justify-center text-[10px] font-bold text-slate-950 overflow-hidden"
                        >
                          {fracPct > 7 ? `T${pt.n}` : ''}
                        </div>
                      );
                    })}
                    <div
                      className="h-full flex-1 bg-white/[0.04] flex items-center justify-center text-[10px] text-slate-400"
                      title={`Remaining tail R_${nTerms}`}
                    >
                      Tail
                    </div>
                  </div>
                  <div className="text-xs text-slate-400">
                    Filled cumulative sum {fmtNum(currentPt?.S ?? 0, 5)} approaches total limit {fmtNum(analysis.infiniteSum ?? 0, 5)}; the unshaded tail equals remainder R_{nTerms} = {fmtNum(rem ?? 0, 5)}.
                  </div>
                </>
              ) : (
                <div className="py-10 text-center space-y-2 text-xs text-amber-200">
                  <div className="font-bold text-sm">Positive Subdivision Requires 0 &lt; r &lt; 1 and a &gt; 0</div>
                  <p className="text-slate-400 max-w-md mx-auto">
                    Area subdivision works for positive monotonic geometric fractions. Switch to Mode B to inspect negative alternating convergence (-1 &lt; r &lt; 0) or divergence (|r| ≥ 1).
                  </p>
                </div>
              )}
            </div>
          )}

          {vizMode === 'remainder' && (
            <div className="space-y-3">
              <DiscreteSeqPlotSVG
                points={pts}
                valueMode="term"
                comparisonPoints={
                  analysis.converges
                    ? pts.map((p) => ({ n: p.n, a: gpRemainder(a, r, p.n) ?? 0, S: 0 }))
                    : null
                }
                comparisonLabel="Remainder Rₙ = S∞ - Sₙ"
                ariaLabel="Individual terms an compared with remaining error Rn"
              />
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">First term a = {a}<input type="range" min={-3} max={5} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
            <label className="block text-slate-300">Common ratio r = {fmtNum(r, 2)}<input type="range" min={-1.3} max={1.3} step={0.05} value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full accent-amber-400" /></label>
            <label className="block text-slate-300">Number of terms n = {nTerms}<input type="range" min={1} max={18} step={1} value={nTerms} onChange={(e) => setNTerms(Number(e.target.value))} className="w-full accent-sky-400" /></label>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsPlaying((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400/35 text-cyan-200 hover:bg-cyan-500/30"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pause' : 'Animate n'}
              </button>
              <button
                type="button"
                onClick={() => setNTerms((v) => Math.min(18, v + 1))}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-slate-200 hover:bg-white/10"
              >
                <StepForward className="w-3.5 h-3.5" /> Step
              </button>
            </div>
          </div>

          <div
            className={`rounded-xl border p-4 space-y-2 ${
              analysis.converges
                ? 'bg-emerald-500/10 border-emerald-400/25'
                : 'bg-rose-500/10 border-rose-400/30'
            }`}
          >
            <div className="uppercase tracking-wider font-bold text-white">{analysis.statusLabel}</div>
            <div className="text-slate-300 leading-relaxed">{analysis.reason}</div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-lg bg-black/30 p-2.5">
                <div className="text-slate-400">Partial Sum S_{nTerms}</div>
                <div className="font-mono text-sm text-white font-bold">{fmtNum(currentPt?.S ?? 0, 5)}</div>
              </div>
              <div className="rounded-lg bg-black/30 p-2.5">
                <div className="text-slate-400">Infinite Sum S_∞</div>
                <div className="font-mono text-sm font-bold text-emerald-300">
                  {analysis.converges && analysis.infiniteSum !== null ? fmtNum(analysis.infiniteSum, 5) : 'Divergent'}
                </div>
              </div>
            </div>
            {analysis.converges && rem !== null && (
              <div className="space-y-1 pt-1">
                <div className="text-amber-200 font-mono">
                  Remainder |R_{nTerms}| = |S_∞ - S_{nTerms}| = {fmtNum(Math.abs(rem), 6)}
                </div>
                <div className="flex items-center justify-between gap-2 text-slate-300">
                  <span>Error tolerance ε = {tolerance}</span>
                  <select
                    value={tolerance}
                    onChange={(e) => setTolerance(Number(e.target.value))}
                    className="bg-black/40 border border-white/15 rounded px-1.5 py-0.5 text-slate-200"
                  >
                    <option value={0.1}>0.1</option>
                    <option value={0.01}>0.01</option>
                    <option value={0.001}>0.001</option>
                  </select>
                </div>
                {reqTermsForTol !== null && (
                  <div className="text-cyan-200">
                    Minimum n for |Rₙ| ≤ {tolerance}: <strong>n = {reqTermsForTol}</strong>
                  </div>
                )}
              </div>
            )}
            <div className="pt-1 text-slate-300">
              {analysis.converges ? (
                <InlineMath math={String.raw`S_\infty = \frac{${a}}{1 - (${fmtNum(r, 2)})} = ${fmtNum(analysis.infiniteSum ?? 0, 4)}`} />
              ) : (
                <span>Limit does not exist because |r| = {fmtNum(Math.abs(r), 2)} ≥ 1.</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
