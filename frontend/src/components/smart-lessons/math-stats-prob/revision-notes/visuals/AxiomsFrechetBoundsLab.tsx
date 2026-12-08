import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { evaluateCombinedEvents, evaluateOutcomeDistribution } from '../../probEngine';

interface AxiomsFrechetBoundsLabProps {
  initialMode?: 'axioms' | 'frechet';
}

export const AxiomsFrechetBoundsLab: React.FC<AxiomsFrechetBoundsLabProps> = ({
  initialMode = 'axioms',
}) => {
  const [mode, setMode] = useState<'axioms' | 'frechet'>(initialMode);

  // Mode 1: Kolmogorov elementary outcome weights
  const [weights, setWeights] = useState<number[]>([0.15, 0.35, 0.25, 0.25]);
  const distCheck = useMemo(() => evaluateOutcomeDistribution(weights), [weights]);

  // Mode 2: Addition Theorem & Frechet bounds
  const [pA, setPA] = useState<number>(0.6);
  const [pB, setPB] = useState<number>(0.5);
  const [pAB, setPAB] = useState<number>(0.25);

  const frechetMin = Number(Math.max(0, pA + pB - 1).toFixed(2));
  const frechetMax = Number(Math.min(pA, pB).toFixed(2));
  const combined = useMemo(() => evaluateCombinedEvents(pA, pB, pAB), [pA, pB, pAB]);

  const normalizeWeights = () => {
    const pos = weights.map((w) => Math.max(0, w));
    const sum = pos.reduce((s, v) => s + v, 0);
    if (sum <= 1e-6) {
      setWeights([0.25, 0.25, 0.25, 0.25]);
      return;
    }
    const scaled = pos.map((w) => Number((w / sum).toFixed(2)));
    const diff = Number((1 - scaled.reduce((s, v) => s + v, 0)).toFixed(2));
    scaled[0] = Number((scaled[0] + diff).toFixed(2));
    setWeights(scaled);
  };

  // Frechet gauge SVG geometry
  const W = 480;
  const H = 180;
  const gaugeLeft = 48;
  const gaugeRight = W - 48;
  const toGaugeX = (p: number) => gaugeLeft + Math.max(0, Math.min(1, p)) * (gaugeRight - gaugeLeft);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            {mode === 'axioms' ? 'Module 07 Lab: Kolmogorov Axioms' : 'Module 08 Lab: Addition Theorem & Fréchet Bounds'}
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            {mode === 'axioms'
              ? 'Elementary Probability Simplex & Normalization Auditor'
              : 'Tight Probability Bounds on P(A ∩ B) and P(A ∪ B)'}
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMode('axioms')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              mode === 'axioms'
                ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Kolmogorov Axioms
          </button>
          <button
            type="button"
            onClick={() => setMode('frechet')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              mode === 'frechet'
                ? 'bg-amber-500/25 text-amber-200 border border-amber-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Fréchet Bounds
          </button>
        </div>
      </div>

      {mode === 'axioms' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Probability mass bars and normalization total" className="w-full h-auto block font-mono">
              <line x1={40} y1={142} x2={W - 30} y2={142} stroke="rgba(148,163,184,0.4)" strokeWidth={1.2} />
              {weights.map((w, i) => {
                const bx = 68 + i * 88;
                const bh = Math.max(0, Math.min(1, w)) * 100;
                const colors = ['#38bdf8', '#f59e0b', '#34d399', '#a78bfa'];
                return (
                  <g key={i}>
                    <rect
                      x={bx}
                      y={142 - bh}
                      width={52}
                      height={bh}
                      rx={5}
                      fill={w < 0 ? '#ef4444' : colors[i]}
                      fillOpacity={0.38}
                      stroke={w < 0 ? '#ef4444' : colors[i]}
                      strokeWidth={1.6}
                    />
                    <text x={bx + 26} y={136 - bh} textAnchor="middle" fill="#e2e8f0" fontSize={10} fontWeight="bold">
                      {w.toFixed(2)}
                    </text>
                    <text x={bx + 26} y={160} textAnchor="middle" fill="#94a3b8" fontSize={10}>
                      ω{i + 1}
                    </text>
                  </g>
                );
              })}
              {/* Sum indicator bar at top */}
              <rect x={48} y={16} width={W - 96} height={14} rx={7} fill="rgba(255,255,255,0.06)" />
              <rect
                x={48}
                y={16}
                width={Math.max(0, Math.min(1.1, distCheck.sum)) * (W - 96)}
                height={14}
                rx={7}
                fill={distCheck.valid ? '#10b981' : '#f43f5e'}
                fillOpacity={0.75}
              />
              <text x={W / 2} y={26} textAnchor="middle" fill="#ffffff" fontSize={9.5} fontWeight="bold">
                Σ pᵢ = {weights.reduce((s, v) => s + v, 0).toFixed(2)} (Target = 1.00)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              {weights.map((w, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-mono">
                  <span className="w-10 text-cyan-300">P(ω{idx + 1})</span>
                  <input
                    type="range"
                    min={-0.1}
                    max={0.8}
                    step={0.05}
                    value={w}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setWeights((prev) => prev.map((x, i) => (i === idx ? val : x)));
                    }}
                    className="flex-1 accent-cyan-400"
                  />
                  <span className={`w-11 text-right font-bold ${w < 0 ? 'text-rose-400' : 'text-white'}`}>
                    {w.toFixed(2)}
                  </span>
                </div>
              ))}
              <button
                type="button"
                onClick={normalizeWeights}
                className="w-full py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 text-xs font-mono font-bold cursor-pointer"
              >
                Normalize Weights to Σ pᵢ = 1.00
              </button>
            </div>

            <div
              className={`p-3 rounded-xl border text-xs font-mono flex items-start gap-2 ${
                distCheck.valid
                  ? 'bg-emerald-950/30 border-emerald-500/35 text-emerald-300'
                  : 'bg-rose-950/30 border-rose-500/35 text-rose-300'
              }`}
            >
              {distCheck.valid ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>
                {distCheck.valid
                  ? 'All 3 Kolmogorov Axioms satisfied! Valid discrete probability space.'
                  : distCheck.error}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Frechet intersection bounds gauge" className="w-full h-auto block font-mono">
              <text x={W / 2} y={24} textAnchor="middle" fill="#94a3b8" fontSize={10.5}>
                Feasible Window for P(A ∩ B) inside [0, 1]
              </text>

              {/* Base [0,1] bar */}
              <rect x={gaugeLeft} y={56} width={gaugeRight - gaugeLeft} height={18} rx={9} fill="rgba(255,255,255,0.06)" stroke="rgba(148,163,184,0.25)" />

              {/* Valid Frechet Window */}
              <rect
                x={toGaugeX(frechetMin)}
                y={56}
                width={Math.max(4, toGaugeX(frechetMax) - toGaugeX(frechetMin))}
                height={18}
                rx={4}
                fill="rgba(52,211,153,0.35)"
                stroke="#34d399"
                strokeWidth={1.8}
              />

              {/* Lower & Upper markers */}
              <line x1={toGaugeX(frechetMin)} y1={46} x2={toGaugeX(frechetMin)} y2={84} stroke="#34d399" strokeWidth={1.8} />
              <text x={toGaugeX(frechetMin)} y={42} textAnchor="middle" fill="#6ee7b7" fontSize={9.5}>
                min={frechetMin.toFixed(2)}
              </text>
              <line x1={toGaugeX(frechetMax)} y1={46} x2={toGaugeX(frechetMax)} y2={84} stroke="#34d399" strokeWidth={1.8} />
              <text x={toGaugeX(frechetMax)} y={98} textAnchor="middle" fill="#6ee7b7" fontSize={9.5}>
                max={frechetMax.toFixed(2)}
              </text>

              {/* Current P(AB) pin */}
              <circle
                cx={toGaugeX(pAB)}
                cy={65}
                r={7}
                fill={combined.valid ? '#f59e0b' : '#ef4444'}
                stroke="#050814"
                strokeWidth={2}
              />

              {/* Stacked probability partition bar of S = P(AB) + P(onlyA) + P(onlyB) + P(neither) */}
              <text x={gaugeLeft} y={124} fill="#94a3b8" fontSize={9.5}>
                Universe S Decomposition (Total = 1.00):
              </text>
              {combined.valid ? (
                <g>
                  {[
                    { val: combined.pAB, color: '#34d399', lbl: 'A∩B' },
                    { val: combined.pOnlyA, color: '#38bdf8', lbl: 'Only A' },
                    { val: combined.pOnlyB, color: '#f59e0b', lbl: 'Only B' },
                    { val: combined.pNeither, color: '#64748b', lbl: 'Neither' },
                  ].reduce<{ elems: React.ReactNode[]; acc: number }>(
                    (st, seg, idx) => {
                      const x0 = toGaugeX(st.acc);
                      const w = Math.max(0, toGaugeX(st.acc + seg.val) - x0);
                      st.elems.push(
                        <g key={idx}>
                          <rect x={x0} y={134} width={w} height={24} fill={seg.color} fillOpacity={0.45} stroke="#050814" strokeWidth={1} />
                          {w > 34 && (
                            <text x={x0 + w / 2} y={149} textAnchor="middle" fill="#ffffff" fontSize={8.5} fontWeight="bold">
                              {seg.lbl}
                            </text>
                          )}
                        </g>
                      );
                      st.acc += seg.val;
                      return st;
                    },
                    { elems: [], acc: 0 }
                  ).elems}
                </g>
              ) : (
                <text x={W / 2} y={150} textAnchor="middle" fill="#fb7185" fontSize={10.5} fontWeight="bold">
                  IMPOSSIBLE INTERSECTION! Violates Fréchet Bounds.
                </text>
              )}
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-16 text-cyan-300">P(A)</span>
                <input
                  type="range"
                  min={0.05}
                  max={0.95}
                  step={0.05}
                  value={pA}
                  onChange={(e) => setPA(Number(e.target.value))}
                  className="flex-1 accent-cyan-400"
                />
                <span className="w-10 text-right font-bold">{pA.toFixed(2)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-16 text-amber-300">P(B)</span>
                <input
                  type="range"
                  min={0.05}
                  max={0.95}
                  step={0.05}
                  value={pB}
                  onChange={(e) => setPB(Number(e.target.value))}
                  className="flex-1 accent-amber-400"
                />
                <span className="w-10 text-right font-bold">{pB.toFixed(2)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-16 text-emerald-300">P(A∩B)</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={pAB}
                  onChange={(e) => setPAB(Number(e.target.value))}
                  className="flex-1 accent-emerald-400"
                />
                <span className={`w-10 text-right font-bold ${combined.valid ? 'text-white' : 'text-rose-400'}`}>
                  {pAB.toFixed(2)}
                </span>
              </div>
            </div>

            {combined.valid ? (
              <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-center text-xs text-cyan-200 space-y-1">
                <InlineMath
                  math={`P(A \\cup B) = ${pA.toFixed(2)} + ${pB.toFixed(2)} - ${combined.pAB.toFixed(2)} = ${combined.pUnion.toFixed(2)}`}
                />
                <div className="text-[11px] font-mono text-slate-400">
                  Exactly one = {combined.pExactlyOne.toFixed(2)} · Neither = {combined.pNeither.toFixed(2)}
                </div>
              </div>
            ) : (
              <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/35 text-[11px] font-mono text-rose-300">
                {combined.error}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
