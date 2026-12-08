import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, AlertTriangle } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { computeBayesPartition } from '../../probEngine';

export const BayesianProbabilityStudioLab: React.FC = () => {
  const [catCount, setCatCount] = useState<2 | 3>(2);
  const [shareM1, setShareM1] = useState(0.6);
  const [shareM2, setShareM2] = useState(0.3);
  const [lik1, setLik1] = useState(0.02);
  const [lik2, setLik2] = useState(0.05);
  const [lik3, setLik3] = useState(0.30);
  const [targetIdx, setTargetIdx] = useState(1);
  const [popSize, setPopSize] = useState<100 | 1000>(1000);
  const [showTree, setShowTree] = useState(true);

  const categories = useMemo(() => {
    if (catCount === 2) {
      return [
        { id: 'M1', label: 'Machine M₁', prior: shareM1, likelihood: lik1 },
        { id: 'M2', label: 'Machine M₂', prior: Number(Math.max(0, 1 - shareM1).toFixed(4)), likelihood: lik2 },
      ];
    }
    const p3 = Number((1 - shareM1 - shareM2).toFixed(4));
    return [
      { id: 'B1', label: 'Source B₁', prior: shareM1, likelihood: lik1 },
      { id: 'B2', label: 'Source B₂', prior: shareM2, likelihood: lik2 },
      { id: 'B3', label: 'Source B₃', prior: p3, likelihood: lik3 },
    ];
  }, [catCount, shareM1, shareM2, lik1, lik2, lik3]);

  const bayes = useMemo(() => computeBayesPartition(categories), [categories]);
  const safeTarget = Math.min(targetIdx, categories.length - 1);
  const chosen = bayes.categories[safeTarget];

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 13
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Bayesian Probability and Evidence Updating Studio
          </h3>
          <p className="text-xs text-slate-400">
            Update prior source shares with conditional likelihoods across a synchronized tree, natural frequency table, and posterior bar chart.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setCatCount(2);
            setShareM1(0.6);
            setShareM2(0.3);
            setLik1(0.02);
            setLik2(0.05);
            setLik3(0.30);
            setTargetIdx(1);
            setPopSize(1000);
            setShowTree(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset standard Bayes example
        </button>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <button
          type="button"
          onClick={() => {
            setCatCount(2);
            setShareM1(0.6);
            setLik1(0.02);
            setLik2(0.05);
            setTargetIdx(1);
          }}
          className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${catCount === 2 ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}
        >
          2-Machine Factory (60% / 40%)
        </button>
        <button
          type="button"
          onClick={() => {
            setCatCount(3);
            setShareM1(0.2);
            setShareM2(0.3);
            setLik1(0.10);
            setLik2(0.20);
            setLik3(0.30);
            setTargetIdx(2);
          }}
          className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${catCount === 3 ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}
        >
          3-Source Benchmark (0.2, 0.3, 0.5)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3">
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>{categories[0].label} Share P(B₁)</span>
              <span className="font-mono text-cyan-300">{(shareM1 * 100).toFixed(0)}%</span>
            </div>
            <input type="range" min={0} max={catCount === 2 ? 1 : 0.9} step={0.05} value={shareM1} onChange={(e) => setShareM1(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>

          {catCount === 3 && (
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Source B₂ Share P(B₂)</span>
                <span className="font-mono text-cyan-300">{(shareM2 * 100).toFixed(0)}%</span>
              </div>
              <input type="range" min={0} max={Number(Math.max(0, 1 - shareM1).toFixed(2))} step={0.05} value={Math.min(shareM2, 1 - shareM1)} onChange={(e) => setShareM2(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
          )}

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Likelihood P(D | B₁)</span><span className="font-mono text-amber-300">{(lik1 * 100).toFixed(1)}%</span></div>
            <input type="range" min={0} max={0.5} step={0.01} value={lik1} onChange={(e) => setLik1(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Likelihood P(D | B₂)</span><span className="font-mono text-amber-300">{(lik2 * 100).toFixed(1)}%</span></div>
            <input type="range" min={0} max={0.5} step={0.01} value={lik2} onChange={(e) => setLik2(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          {catCount === 3 && (
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Likelihood P(D | B₃)</span><span className="font-mono text-amber-300">{(lik3 * 100).toFixed(1)}%</span></div>
              <input type="range" min={0} max={0.5} step={0.01} value={lik3} onChange={(e) => setLik3(Number(e.target.value))} className="w-full accent-amber-400" />
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">Target Category</label>
              <select value={safeTarget} onChange={(e) => setTargetIdx(Number(e.target.value))} className="w-full rounded-lg bg-[#070B18] border border-white/15 px-2 py-1.5 text-white">
                {categories.map((c, idx) => <option key={c.id} value={idx}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">Natural Freq Base</label>
              <select value={popSize} onChange={(e) => setPopSize(Number(e.target.value) as 100 | 1000)} className="w-full rounded-lg bg-[#070B18] border border-white/15 px-2 py-1.5 text-white">
                <option value={1000}>1,000 items</option>
                <option value={100}>100 items</option>
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
            <input type="checkbox" checked={showTree} onChange={(e) => setShowTree(e.target.checked)} className="accent-cyan-400" />
            Show tree &amp; joint probability branches
          </label>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {!bayes.valid ? (
            <div className="flex items-start gap-2 rounded-xl bg-rose-500/15 border border-rose-400/30 p-4 text-xs text-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{bayes.error}</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Overall Evidence P(D)</div>
                  <div className="text-xl font-extrabold text-cyan-300 font-mono">{(bayes.totalEvidenceProb * 100).toFixed(2)}%</div>
                </div>
                <div className="rounded-xl bg-[#070B18] border border-amber-500/25 p-3">
                  <div className="text-[10px] font-mono text-amber-300 uppercase">Posterior P({chosen?.id} | D)</div>
                  <div className="text-xl font-extrabold text-white font-mono">{chosen?.posterior !== null ? `${(chosen.posterior * 100).toFixed(2)}%` : 'Undef'}</div>
                </div>
              </div>

              {/* Visualization B & C: Prior vs Posterior Bars + Natural Frequency Expected Counts */}
              <div className="rounded-2xl bg-[#070B18] border border-white/10 p-4 space-y-3 text-xs font-mono">
                <div className="flex justify-between text-[10.5px] uppercase text-slate-400">
                  <span>Prior vs. Posterior Probability &amp; Natural Frequency ({popSize} items)</span>
                  <span>Σ Post = {bayes.posteriorSum?.toFixed(4)}</span>
                </div>
                {bayes.categories.map((c, idx) => {
                  const expTotal = Math.round(c.prior * popSize);
                  const expEvidence = (c.jointProb * popSize).toFixed(1);
                  const isTarget = idx === safeTarget;
                  return (
                    <div key={c.id} className={`rounded-xl p-2.5 border space-y-1.5 ${isTarget ? 'bg-amber-500/10 border-amber-400/35' : 'bg-[#050814] border-white/10'}`}>
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="font-bold text-white">{c.label}</span>
                        <span className="text-slate-300">
                          Prior {(c.prior * 100).toFixed(1)}% → Posterior{' '}
                          <strong className="text-amber-300">{c.posterior !== null ? `${(c.posterior * 100).toFixed(1)}%` : '—'}</strong>
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-2 rounded-full bg-white/5 overflow-hidden" title="Prior">
                          <div className="h-full bg-cyan-400/70" style={{ width: `${c.prior * 100}%` }} />
                        </div>
                        <div className="h-2 rounded-full bg-white/5 overflow-hidden" title="Posterior">
                          <div className="h-full bg-amber-400" style={{ width: `${(c.posterior ?? 0) * 100}%` }} />
                        </div>
                      </div>
                      {showTree && (
                        <div className="text-[11px] text-slate-400">
                          Joint P({c.id} ∩ D) = {c.prior.toFixed(2)} × {c.likelihood.toFixed(2)} = <strong className="text-emerald-300">{c.jointProb.toFixed(4)}</strong> · Expected out of {popSize}: ~{expEvidence} of {expTotal} items
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {chosen && chosen.posterior !== null && (
                <BlockMath
                  math={String.raw`P(${chosen.id} \mid D) = \frac{${chosen.jointProb.toFixed(4)}}{${bayes.totalEvidenceProb.toFixed(4)}} = \boxed{${chosen.posterior.toFixed(4)}} \quad (${(chosen.posterior * 100).toFixed(2)}\%)`}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
