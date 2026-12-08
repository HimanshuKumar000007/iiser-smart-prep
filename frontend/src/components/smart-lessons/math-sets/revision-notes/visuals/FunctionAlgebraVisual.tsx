import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type AlgOp = 'add' | 'sub' | 'mul' | 'div' | 'hole';

export const FunctionAlgebraVisual: React.FC = () => {
  const [op, setOp] = useState<AlgOp>('div');

  const svW = 480;
  const mapX = (val: number) => 40 + ((val - -2) / 8) * (svW - 80); // [-2, 6]

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
              Domain Intersection Explorer: <InlineMath math="f(x) = \sqrt{4-x}" />,{' '}
              <InlineMath math="g(x) = \sqrt{x}" />
            </span>
            <span className="text-[11px] text-white/60">
              <InlineMath math="D_f = (-\infty, 4]" /> and <InlineMath math="D_g = [0, \infty)" />. Compare common domain vs quotient zero-exclusion.
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['add', 'f + g'],
                ['sub', 'f − g'],
                ['mul', 'f · g'],
                ['div', 'f / g'],
                ['hole', 'Cancellation Trap'],
              ] as [AlgOp, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setOp(id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition cursor-pointer ${
                  op === id ? 'bg-amber-500 text-black' : 'bg-white/5 text-white/70 border border-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {op === 'hole' ? (
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-rose-500/30 space-y-2 text-xs">
            <div className="font-mono text-rose-300 font-bold">
              Removable Hole Retention: <InlineMath math="h(x) = \frac{x^2 - 1}{x - 1}" /> vs <InlineMath math="k(x) = x + 1" />
            </div>
            <p className="text-white/75 leading-relaxed">
              Cancelling <InlineMath math="(x - 1)" /> gives <InlineMath math="x + 1" /> only when <InlineMath math="x \neq 1" />.
              Thus <InlineMath math="\text{Dom}(h) = \mathbb{R} \setminus \{1\}" />, whereas <InlineMath math="\text{Dom}(k) = \mathbb{R}" /> — so <InlineMath math="h \neq k" />!
            </p>
          </div>
        ) : (
          <svg viewBox={`0 0 ${svW} 125`} role="img" aria-label="Domain intersection number lines" className="w-full h-32 rounded-xl bg-[#03050d] border border-white/10">
            {/* Axis ticks */}
            {[-1, 0, 1, 2, 3, 4, 5].map((t) => (
              <g key={t}>
                <line x1={mapX(t)} y1="16" x2={mapX(t)} y2="105" stroke="rgba(148,163,184,0.12)" />
                <text x={mapX(t)} y="118" textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  {t}
                </text>
              </g>
            ))}

            {/* Df = (-inf, 4] */}
            <text x="14" y="33" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Df</text>
            <line x1="36" y1="30" x2={mapX(4)} y2="30" stroke="#f59e0b" strokeWidth="3.5" />
            <circle cx={mapX(4)} cy="30" r="4.5" fill="#f59e0b" />

            {/* Dg = [0, inf) */}
            <text x="14" y="59" fill="#bae6fd" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Dg</text>
            <line x1={mapX(0)} y1="56" x2={svW - 22} y2="56" stroke="#38bdf8" strokeWidth="3.5" />
            <circle cx={mapX(0)} cy="56" r="4.5" fill="#38bdf8" />

            {/* Result Domain */}
            <text x="14" y="88" fill="#6ee7b7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              {op === 'div' ? 'f/g' : 'Res'}
            </text>
            <line x1={mapX(0)} y1="84" x2={mapX(4)} y2="84" stroke="#10b981" strokeWidth="4.5" />
            <circle
              cx={mapX(0)}
              cy="84"
              r="5"
              fill={op === 'div' ? '#03050d' : '#10b981'}
              stroke={op === 'div' ? '#fb7185' : '#10b981'}
              strokeWidth="2"
            />
            <circle cx={mapX(4)} cy="84" r="5" fill="#10b981" />
            <text x={mapX(4) + 12} y="88" fill={op === 'div' ? '#fda4af' : '#6ee7b7'} fontSize="10" fontFamily="JetBrains Mono, monospace">
              {op === 'div' ? '(0, 4] — excludes x=0 where g(0)=0' : '[0, 4] — intersection D_f ∩ D_g'}
            </text>
          </svg>
        )}
      </div>

      {/* Parity Combination Grid */}
      <div className="p-4 rounded-xl bg-[#050814] border border-white/10 overflow-x-auto">
        <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block mb-2">
          Parity Algebra (On Symmetric Intersection Domain)
        </span>
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-white/15 text-white/55 font-mono">
              <th className="py-1.5 px-2.5">f(x)</th>
              <th className="py-1.5 px-2.5">g(x)</th>
              <th className="py-1.5 px-2.5">f ± g</th>
              <th className="py-1.5 px-2.5">f · g &amp; f / g (g≠0)</th>
              <th className="py-1.5 px-2.5">f(g(x))</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 font-mono">
            <tr>
              <td className="py-1.5 px-2.5 text-amber-300">Even</td>
              <td className="py-1.5 px-2.5 text-amber-300">Even</td>
              <td className="py-1.5 px-2.5 text-emerald-300">Even</td>
              <td className="py-1.5 px-2.5 text-emerald-300">Even</td>
              <td className="py-1.5 px-2.5 text-emerald-300">Even</td>
            </tr>
            <tr>
              <td className="py-1.5 px-2.5 text-cyan-300">Odd</td>
              <td className="py-1.5 px-2.5 text-cyan-300">Odd</td>
              <td className="py-1.5 px-2.5 text-cyan-300">Odd</td>
              <td className="py-1.5 px-2.5 text-emerald-300">Even</td>
              <td className="py-1.5 px-2.5 text-cyan-300">Odd</td>
            </tr>
            <tr>
              <td className="py-1.5 px-2.5 text-amber-300">Even</td>
              <td className="py-1.5 px-2.5 text-cyan-300">Odd</td>
              <td className="py-1.5 px-2.5 text-white/55">Neither (unless 0)</td>
              <td className="py-1.5 px-2.5 text-cyan-300">Odd</td>
              <td className="py-1.5 px-2.5 text-emerald-300">Even</td>
            </tr>
            <tr>
              <td className="py-1.5 px-2.5 text-cyan-300">Odd</td>
              <td className="py-1.5 px-2.5 text-amber-300">Even</td>
              <td className="py-1.5 px-2.5 text-white/55">Neither (unless 0)</td>
              <td className="py-1.5 px-2.5 text-cyan-300">Odd</td>
              <td className="py-1.5 px-2.5 text-emerald-300">Even</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
