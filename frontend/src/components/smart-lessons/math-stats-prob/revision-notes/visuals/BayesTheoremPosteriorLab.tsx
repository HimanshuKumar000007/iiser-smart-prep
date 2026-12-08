import React, { useMemo, useState } from 'react';
import { Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { computeBayesPartition } from '../../probEngine';

type BayesPreset = 'medical' | 'factory';

export const BayesTheoremPosteriorLab: React.FC = () => {
  const [preset, setPreset] = useState<BayesPreset>('medical');
  const [priorH1, setPriorH1] = useState<number>(0.02); // Base rate / Machine 1 share
  const [lik1, setLik1] = useState<number>(0.98); // P(E | H1)
  const [lik2, setLik2] = useState<number>(0.05); // P(E | H2)

  const applyPreset = (p: BayesPreset) => {
    setPreset(p);
    if (p === 'medical') {
      setPriorH1(0.02);
      setLik1(0.98);
      setLik2(0.05);
    } else {
      setPriorH1(0.6);
      setLik1(0.02);
      setLik2(0.05);
    }
  };

  const labels =
    preset === 'medical'
      ? { h1: 'Disease (D)', h2: 'Healthy (Dᶜ)', ev: 'Positive (+)' }
      : { h1: 'Machine M₁', h2: 'Machine M₂', ev: 'Defective (A)' };

  const bayes = useMemo(
    () =>
      computeBayesPartition([
        { id: 'H1', label: labels.h1, prior: priorH1, likelihood: lik1 },
        { id: 'H2', label: labels.h2, prior: Number((1 - priorH1).toFixed(4)), likelihood: lik2 },
      ]),
    [priorH1, lik1, lik2, labels.h1, labels.h2]
  );

  const c1 = bayes.categories[0];
  const c2 = bayes.categories[1];
  const postH1 = c1?.posterior ?? 0;

  // Natural frequency out of 1000
  const pop = 1000;
  const tpCount = Math.round(pop * (c1?.jointProb ?? 0));
  const fpCount = Math.round(pop * (c2?.jointProb ?? 0));
  const totalPosCount = Math.max(1, tpCount + fpCount);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            Module 13 Lab: Bayes&apos; Posterior &amp; Base-Rate Fallacy
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Prior Belief <InlineMath math="P(H_1)" /> vs Posterior <InlineMath math="P(H_1 \mid E)" /> via Natural Frequencies
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => applyPreset('medical')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              preset === 'medical'
                ? 'bg-rose-500/25 text-rose-200 border border-rose-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Medical Base-Rate Trap
          </button>
          <button
            type="button"
            onClick={() => applyPreset('factory')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              preset === 'factory'
                ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            2-Machine Factory
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* SVG Prior vs Posterior & Natural Frequency Visual */}
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox="0 0 500 200" role="img" aria-label="Bayesian prior versus posterior update and natural frequency breakdown" className="w-full h-auto block font-mono">
            {/* Bar 1: Prior P(H1) */}
            <text x={24} y={24} fill="#94a3b8" fontSize={10} fontWeight="bold">
              1. Prior Probability P({labels.h1}) = {(priorH1 * 100).toFixed(1)}%
            </text>
            <rect x={24} y={32} width={452} height={22} rx={6} fill="rgba(255,255,255,0.06)" />
            <rect x={24} y={32} width={Math.max(4, priorH1 * 452)} height={22} rx={6} fill="#38bdf8" fillOpacity={0.75} />

            {/* Bar 2: Posterior P(H1 | E) */}
            <text x={24} y={80} fill="#fde68a" fontSize={10} fontWeight="bold">
              2. Posterior P({labels.h1} | {labels.ev}) = {(postH1 * 100).toFixed(1)}%
            </text>
            <rect x={24} y={88} width={452} height={22} rx={6} fill="rgba(255,255,255,0.06)" />
            <rect x={24} y={88} width={Math.max(4, postH1 * 452)} height={22} rx={6} fill="#f59e0b" fillOpacity={0.85} />

            {/* Natural Frequency Box out of 1000 */}
            <text x={24} y={136} fill="#cbd5e1" fontSize={10} fontWeight="bold">
              3. Natural Frequency Lens (Out of N = 1,000 Cases):
            </text>
            <rect x={24} y={144} width={218} height={40} rx={8} fill="rgba(16,185,129,0.16)" stroke="#10b981" strokeWidth={1.3} />
            <text x={133} y={161} textAnchor="middle" fill="#6ee7b7" fontSize={9.5} fontWeight="bold">
              True {labels.h1} &amp; {labels.ev}: {tpCount}
            </text>
            <text x={133} y={175} textAnchor="middle" fill="#a7f3d0" fontSize={8.5}>
              1000 × {priorH1.toFixed(2)} × {lik1.toFixed(2)}
            </text>

            <rect x={258} y={144} width={218} height={40} rx={8} fill="rgba(244,63,94,0.16)" stroke="#f43f5e" strokeWidth={1.3} />
            <text x={367} y={161} textAnchor="middle" fill="#fda4af" fontSize={9.5} fontWeight="bold">
              {labels.h2} &amp; {labels.ev}: {fpCount}
            </text>
            <text x={367} y={175} textAnchor="middle" fill="#fecdd3" fontSize={8.5}>
              1000 × {(1 - priorH1).toFixed(2)} × {lik2.toFixed(2)}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-24 text-cyan-300 truncate">P({labels.h1})</span>
              <input type="range" min={0.01} max={0.95} step={0.01} value={priorH1} onChange={(e) => setPriorH1(Number(e.target.value))} className="flex-1 accent-cyan-400" />
              <span className="w-11 text-right font-bold">{priorH1.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-24 text-emerald-300 truncate">P(E | H₁)</span>
              <input type="range" min={0.01} max={0.99} step={0.01} value={lik1} onChange={(e) => setLik1(Number(e.target.value))} className="flex-1 accent-emerald-400" />
              <span className="w-11 text-right font-bold">{lik1.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-24 text-rose-300 truncate">P(E | H₂)</span>
              <input type="range" min={0.01} max={0.99} step={0.01} value={lik2} onChange={(e) => setLik2(Number(e.target.value))} className="flex-1 accent-rose-400" />
              <span className="w-11 text-right font-bold">{lik2.toFixed(2)}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-amber-950/25 border border-amber-500/35 text-center space-y-1">
            <div className="text-[11px] font-mono text-amber-300">
              {tpCount} / ({tpCount} + {fpCount}) = {tpCount} / {totalPosCount} positives are genuine!
            </div>
            <div className="text-xs text-cyan-200">
              <InlineMath
                math={`P(H_1 \\mid E) = \\frac{(${priorH1.toFixed(2)})(${lik1.toFixed(2)})}{${bayes.totalEvidenceProb.toFixed(4)}} = ${(postH1 * 100).toFixed(1)}\\%`}
              />
            </div>
          </div>

          {preset === 'medical' && lik1 > 0.9 && postH1 < 0.5 && (
            <div className="p-2 rounded-xl bg-rose-950/30 border border-rose-500/35 text-[11px] font-mono text-rose-300">
              Base-Rate Alert: Even with {(lik1 * 100).toFixed(0)}% test sensitivity, a rare {(priorH1 * 100).toFixed(1)}% prevalence leaves P(D|+) = {(postH1 * 100).toFixed(1)}% &lt; 50%!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
