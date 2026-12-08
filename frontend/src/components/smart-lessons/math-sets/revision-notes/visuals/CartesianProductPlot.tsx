import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const CartesianProductPlot: React.FC = () => {
  const [order, setOrder] = useState<'AxB' | 'BxA'>('AxB');
  const setA = [1, 2, 3];
  const setB = [2, 4];

  const xLabels = order === 'AxB' ? setA : setB;
  const yLabels = order === 'AxB' ? setB : setA;

  const mapX = (val: number) => 65 + (val - 1) * 58;
  const mapY = (val: number) => 175 - (val - 1) * 34;

  const pairs: Array<[number, number]> = [];
  for (const x of xLabels) {
    for (const y of yLabels) {
      pairs.push([x, y]);
    }
  }

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
            Cartesian Grid: <InlineMath math="A = \{1, 2, 3\}" /> and <InlineMath math="B = \{2, 4\}" />
          </span>
          <span className="text-[11px] text-white/60">
            Notice that <InlineMath math="(1, 4) \in A \times B" /> while <InlineMath math="(4, 1) \in B \times A" />. Same cardinality (6), different pairs!
          </span>
        </div>

        <div className="flex gap-1.5">
          <button
            onClick={() => setOrder('AxB')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              order === 'AxB' ? 'bg-amber-500 text-black' : 'bg-white/5 text-white/70 border border-white/10'
            }`}
          >
            A × B
          </button>
          <button
            onClick={() => setOrder('BxA')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              order === 'BxA' ? 'bg-cyan-500 text-black' : 'bg-white/5 text-white/70 border border-white/10'
            }`}
          >
            B × A
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7">
          <svg
            viewBox="0 0 340 215"
            role="img"
            aria-label={`Coordinate grid plotting ordered pairs of ${order}`}
            className="w-full max-h-56 rounded-xl bg-[#03050d] border border-white/10"
          >
            {/* Grid lines */}
            {[1, 2, 3, 4].map((x) => (
              <g key={`vx-${x}`}>
                <line x1={mapX(x)} y1={24} x2={mapX(x)} y2={182} stroke="rgba(148,163,184,0.14)" />
                <text x={mapX(x)} y={197} textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  {x}
                </text>
              </g>
            ))}
            {[1, 2, 3, 4].map((y) => (
              <g key={`hy-${y}`}>
                <line x1={48} y1={mapY(y)} x2={290} y2={mapY(y)} stroke="rgba(148,163,184,0.14)" />
                <text x={36} y={mapY(y) + 4} textAnchor="end" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  {y}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line x1={48} y1={182} x2={305} y2={182} stroke="rgba(226,232,240,0.45)" strokeWidth="1.5" />
            <line x1={48} y1={182} x2={48} y2={20} stroke="rgba(226,232,240,0.45)" strokeWidth="1.5" />
            <text x={312} y={185} fill="#cbd5e1" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              {order === 'AxB' ? 'A' : 'B'}
            </text>
            <text x={44} y={14} fill="#cbd5e1" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              {order === 'AxB' ? 'B' : 'A'}
            </text>

            {/* Plotted ordered pairs */}
            {pairs.map(([px, py]) => {
              const cx = mapX(px);
              const cy = mapY(py);
              const col = order === 'AxB' ? '#f59e0b' : '#38bdf8';
              return (
                <g key={`${px}-${py}`}>
                  <circle cx={cx} cy={cy} r={5.5} fill={col} stroke="#03050d" strokeWidth="1.5" />
                  <text
                    x={cx + 8}
                    y={cy - 6}
                    fill={order === 'AxB' ? '#fde68a' : '#bae6fd'}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    ({px},{py})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="md:col-span-5 space-y-2.5 text-xs">
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-amber-300 block mb-1">
              Roster Form ({order === 'AxB' ? 'A × B' : 'B × A'})
            </span>
            <div className="font-mono text-white/85 leading-relaxed">
              {`{${pairs.map(([x, y]) => `(${x}, ${y})`).join(', ')}}`}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10 space-y-1">
            <div className="flex justify-between font-mono">
              <span className="text-white/55">n(A) × n(B)</span>
              <span className="text-emerald-300 font-bold">3 × 2 = 6</span>
            </div>
            <div className="flex justify-between font-mono">
              <span className="text-white/55">A × ∅</span>
              <span className="text-rose-300 font-bold">∅ (n = 0)</span>
            </div>
            <div className="flex justify-between font-mono">
              <span className="text-white/55">Subsets of A × B</span>
              <span className="text-cyan-300 font-bold">2⁶ = 64</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
