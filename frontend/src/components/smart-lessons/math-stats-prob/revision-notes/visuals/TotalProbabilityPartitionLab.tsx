import React, { useMemo, useState } from 'react';
import { Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { computeBayesPartition } from '../../probEngine';

export const TotalProbabilityPartitionLab: React.FC = () => {
  const [pB1, setPB1] = useState<number>(0.25);
  const [pB2, setPB2] = useState<number>(0.45);
  const [l1, setL1] = useState<number>(0.1);
  const [l2, setL2] = useState<number>(0.4);
  const [l3, setL3] = useState<number>(0.7);

  const pB3 = Math.max(0, Number((1 - pB1 - pB2).toFixed(2)));
  const validPartition = pB1 + pB2 <= 1 + 1e-6;

  const res = useMemo(
    () =>
      computeBayesPartition([
        { id: 'B1', label: 'B₁', prior: pB1, likelihood: l1 },
        { id: 'B2', label: 'B₂', prior: pB2, likelihood: l2 },
        { id: 'B3', label: 'B₃', prior: pB3, likelihood: l3 },
      ]),
    [pB1, pB2, pB3, l1, l2, l3]
  );

  // Unit-area mosaic SVG dimensions
  const W = 500;
  const H = 195;
  const boxX = 38;
  const boxY = 26;
  const boxW = 436;
  const boxH = 132;

  const colors = ['#38bdf8', '#f59e0b', '#a78bfa'];

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            Module 12 Lab: Law of Total Probability Mosaic
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Partitioning <InlineMath math="S = B_1 \sqcup B_2 \sqcup B_3" /> to Sum <InlineMath math="P(A) = \sum P(B_i)P(A \mid B_i)" />
          </h4>
        </div>

        <button
          type="button"
          onClick={() => {
            setPB1(0.25);
            setPB2(0.45);
            setL1(0.1);
            setL2(0.4);
            setL3(0.7);
          }}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-slate-300 cursor-pointer self-start sm:self-auto"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Unit Square Partition Strip SVG */}
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Unit square partition diagram for Law of Total Probability" className="w-full h-auto block font-mono">
            <rect x={boxX} y={boxY} width={boxW} height={boxH} fill="#060A17" stroke="rgba(148,163,184,0.4)" strokeWidth={1.4} />
            <text x={boxX} y={17} fill="#94a3b8" fontSize={9.5}>
              Unit Sample Space S (Width = Prior P(Bᵢ), Shaded Height = P(A | Bᵢ))
            </text>

            {validPartition &&
              res.categories.reduce<{ nodes: React.ReactNode[]; curX: number }>(
                (st, cat, i) => {
                  const colW = Math.max(0, cat.prior * boxW);
                  const shadeH = Math.max(0, cat.likelihood * boxH);
                  st.nodes.push(
                    <g key={cat.id}>
                      {/* Full Partition Column */}
                      <rect
                        x={st.curX}
                        y={boxY}
                        width={colW}
                        height={boxH}
                        fill={colors[i]}
                        fillOpacity={0.07}
                        stroke="rgba(148,163,184,0.35)"
                        strokeWidth={1}
                      />
                      {/* Shaded A cap Bi slice */}
                      <rect
                        x={st.curX}
                        y={boxY + boxH - shadeH}
                        width={colW}
                        height={shadeH}
                        fill={colors[i]}
                        fillOpacity={0.45}
                        stroke={colors[i]}
                        strokeWidth={1.6}
                      />
                      {colW > 46 && (
                        <>
                          <text x={st.curX + colW / 2} y={boxY + boxH + 16} textAnchor="middle" fill={colors[i]} fontSize={9.5} fontWeight="bold">
                            {cat.label} ({cat.prior.toFixed(2)})
                          </text>
                          <text x={st.curX + colW / 2} y={boxY + boxH - Math.max(12, shadeH / 2)} textAnchor="middle" fill="#ffffff" fontSize={9} fontWeight="bold">
                            {cat.jointProb.toFixed(3)}
                          </text>
                        </>
                      )}
                    </g>
                  );
                  st.curX += colW;
                  return st;
                },
                { nodes: [], curX: boxX }
              ).nodes}

            <text x={14} y={boxY + boxH / 2} textAnchor="middle" fill="#64748b" fontSize={9} transform={`rotate(-90 14 ${boxY + boxH / 2})`}>
              P(A | Bᵢ)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-[11px] font-mono">
            <div className="text-cyan-300 font-bold">Partition Shares (Sum = 1.00)</div>
            <div className="flex items-center gap-2">
              <span className="w-14 text-sky-300">P(B₁)</span>
              <input
                type="range"
                min={0.05}
                max={0.85}
                step={0.05}
                value={pB1}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setPB1(v);
                  if (v + pB2 > 0.95) setPB2(Number(Math.max(0.05, 0.95 - v).toFixed(2)));
                }}
                className="flex-1 accent-sky-400"
              />
              <span className="w-9 text-right font-bold">{pB1.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-14 text-amber-300">P(B₂)</span>
              <input
                type="range"
                min={0.05}
                max={Number(Math.max(0.05, 0.95 - pB1).toFixed(2))}
                step={0.05}
                value={pB2}
                onChange={(e) => setPB2(Number(e.target.value))}
                className="flex-1 accent-amber-400"
              />
              <span className="w-9 text-right font-bold">{pB2.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-purple-300">
              <span>P(B₃) = 1 − P(B₁) − P(B₂)</span>
              <span className="font-bold">{pB3.toFixed(2)}</span>
            </div>

            <div className="border-t border-white/10 pt-2 text-emerald-300 font-bold">
              Conditional Event Rates P(A | Bᵢ)
            </div>
            {[
              { lbl: 'P(A|B₁)', val: l1, set: setL1, accent: 'accent-sky-400' },
              { lbl: 'P(A|B₂)', val: l2, set: setL2, accent: 'accent-amber-400' },
              { lbl: 'P(A|B₃)', val: l3, set: setL3, accent: 'accent-purple-400' },
            ].map((row) => (
              <div key={row.lbl} className="flex items-center gap-2">
                <span className="w-14 text-slate-300">{row.lbl}</span>
                <input type="range" min={0} max={1} step={0.05} value={row.val} onChange={(e) => row.set(Number(e.target.value))} className={`flex-1 ${row.accent}`} />
                <span className="w-9 text-right font-bold">{row.val.toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/35 text-center text-xs text-emerald-200">
            <InlineMath
              math={`P(A) = ${res.categories.map((c) => c.jointProb.toFixed(3)).join(' + ')} = ${res.totalEvidenceProb.toFixed(4)}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
