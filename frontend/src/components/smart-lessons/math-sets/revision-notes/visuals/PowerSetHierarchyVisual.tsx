import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

function nCr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  let num = 1;
  let den = 1;
  for (let i = 0; i < r; i++) {
    num *= n - i;
    den *= i + 1;
  }
  return Math.round(num / den);
}

export const PowerSetHierarchyVisual: React.FC = () => {
  const [n, setN] = useState<number>(3);
  const [k, setK] = useState<number>(1);
  const [highlightMode, setHighlightMode] = useState<'all' | 'proper' | 'nonempty'>('all');

  const safeK = Math.min(k, n);
  const total = 2 ** n;
  const proper = total - 1;
  const nonEmptyProper = n >= 1 ? total - 2 : 0;
  const fixedK = 2 ** (n - safeK);
  const powerOfPowerExp = total;

  return (
    <div className="space-y-4">
      {/* Power Set Hasse Lattice SVG for {a, b, c} */}
      <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold">
            Subset Inclusion Lattice for A = {'{a, b, c}'} — <InlineMath math="|\mathcal{P}(A)| = 2^3 = 8" />
          </span>
          <div className="flex gap-1.5">
            {(
              [
                { id: 'all', label: 'All Subsets (8)' },
                { id: 'proper', label: 'Proper (7)' },
                { id: 'nonempty', label: 'Non-empty Proper (6)' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                onClick={() => setHighlightMode(m.id)}
                className={`px-2 py-1 rounded-lg text-[10.5px] font-mono font-semibold transition cursor-pointer ${
                  highlightMode === m.id
                    ? 'bg-cyan-500 text-black'
                    : 'bg-white/5 text-white/65 hover:text-white border border-white/10'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <svg
          viewBox="0 0 520 210"
          role="img"
          aria-label="Hasse diagram of power set of a 3-element set {a, b, c}"
          className="w-full max-h-52 mx-auto"
        >
          {/* Edges */}
          <g stroke="rgba(148,163,184,0.28)" strokeWidth="1.2">
            {/* Level 3 -> Level 2 */}
            <line x1="260" y1="30" x2="115" y2="80" />
            <line x1="260" y1="30" x2="260" y2="80" />
            <line x1="260" y1="30" x2="405" y2="80" />
            {/* Level 2 -> Level 1 */}
            <line x1="115" y1="80" x2="115" y2="132" />
            <line x1="115" y1="80" x2="260" y2="132" />
            <line x1="260" y1="80" x2="115" y2="132" />
            <line x1="260" y1="80" x2="405" y2="132" />
            <line x1="405" y1="80" x2="260" y2="132" />
            <line x1="405" y1="80" x2="405" y2="132" />
            {/* Level 1 -> Level 0 */}
            <line x1="115" y1="132" x2="260" y2="182" />
            <line x1="260" y1="132" x2="260" y2="182" />
            <line x1="405" y1="132" x2="260" y2="182" />
          </g>

          {/* Row Labels */}
          <g fill="#64748b" fontSize="10" fontFamily="JetBrains Mono, monospace">
            <text x="12" y="34">r = 3 (³C₃=1)</text>
            <text x="12" y="84">r = 2 (³C₂=3)</text>
            <text x="12" y="136">r = 1 (³C₁=3)</text>
            <text x="12" y="186">r = 0 (³C₀=1)</text>
          </g>

          {/* Top node {a,b,c} */}
          <g opacity={highlightMode === 'all' ? 1 : 0.32}>
            <rect x="215" y="14" width="90" height="28" rx="8" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="260" y="32" textAnchor="middle" fill="#fde68a" fontSize="12" fontFamily="JetBrains Mono, monospace">
              {'{a, b, c}'}
            </text>
          </g>

          {/* Level 2 */}
          {[
            { x: 115, label: '{a, b}' },
            { x: 260, label: '{a, c}' },
            { x: 405, label: '{b, c}' },
          ].map((node) => (
            <g key={node.label}>
              <rect x={node.x - 42} y="66" width="84" height="26" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
              <text x={node.x} y="83" textAnchor="middle" fill="#bae6fd" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
                {node.label}
              </text>
            </g>
          ))}

          {/* Level 1 */}
          {[
            { x: 115, label: '{a}' },
            { x: 260, label: '{b}' },
            { x: 405, label: '{c}' },
          ].map((node) => (
            <g key={node.label}>
              <rect x={node.x - 36} y="119" width="72" height="26" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.4" />
              <text x={node.x} y="136" textAnchor="middle" fill="#a7f3d0" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
                {node.label}
              </text>
            </g>
          ))}

          {/* Level 0: Empty set */}
          <g opacity={highlightMode === 'nonempty' ? 0.32 : 1}>
            <rect x="220" y="169" width="80" height="26" rx="8" fill="#0f172a" stroke="#a855f7" strokeWidth="1.5" />
            <text x="260" y="186" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontFamily="JetBrains Mono, monospace">
              ∅
            </text>
          </g>
        </svg>
      </div>

      {/* Interactive Subset Combinatorial Calculator + Empty Set Distinction */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold">
              Fast Subset Counter (<InlineMath math="n = |A|" />)
            </span>
            <span className="text-xs font-mono text-amber-300 font-bold">n = {n}</span>
          </div>

          <div className="space-y-2 text-xs">
            <label className="flex items-center justify-between gap-3">
              <span className="text-white/70">Set Size <InlineMath math="n" />:</span>
              <input
                type="range"
                min={0}
                max={6}
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
                className="w-40 accent-amber-400"
              />
            </label>
            <label className="flex items-center justify-between gap-3">
              <span className="text-white/70">Specified Elements <InlineMath math="k" /> ({safeK}):</span>
              <input
                type="range"
                min={0}
                max={Math.max(0, n)}
                value={safeK}
                onChange={(e) => setK(Number(e.target.value))}
                className="w-40 accent-cyan-400"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/10">
              <span className="text-[10px] text-white/50 block">Total Subsets = 2ⁿ</span>
              <span className="text-sm font-bold text-amber-300">{total}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/10">
              <span className="text-[10px] text-white/50 block">Proper = 2ⁿ − 1</span>
              <span className="text-sm font-bold text-cyan-300">{proper}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/10">
              <span className="text-[10px] text-white/50 block">Non-empty Proper</span>
              <span className="text-sm font-bold text-emerald-300">{nonEmptyProper}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/10">
              <span className="text-[10px] text-white/50 block">Fix {safeK} elem = 2ⁿ⁻ᵏ</span>
              <span className="text-sm font-bold text-purple-300">{fixedK}</span>
            </div>
          </div>

          <div className="text-[11px] text-white/65 font-mono flex flex-wrap gap-x-3 gap-y-1">
            <span>Size distribution: {Array.from({ length: n + 1 }, (_, r) => `C(${n},${r})=${nCr(n, r)}`).join(' · ')}</span>
            <span className="text-amber-300/90">
              <InlineMath math={`|\\mathcal{P}(\\mathcal{P}(A))| = 2^{${powerOfPowerExp}}`} />
            </span>
          </div>
        </div>

        {/* Visual Contrast: Empty Set vs Set Containing Empty Set */}
        <div className="p-4 rounded-xl bg-[#050814] border border-white/10 flex flex-col justify-between space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-wider text-rose-300 font-bold">
            Critical Contrast: ∅ vs {'{∅}'} vs {'{0}'}
          </span>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-3 rounded-lg bg-[#090D22] border border-purple-500/30">
              <div className="text-base font-mono font-bold text-purple-300 mb-1">∅</div>
              <div className="text-[10px] text-white/60">Empty box</div>
              <div className="mt-2 font-mono text-[11px] text-white/85">n(∅) = 0</div>
              <div className="font-mono text-[10px] text-cyan-300">|P(∅)| = 1</div>
            </div>
            <div className="p-3 rounded-lg bg-[#090D22] border border-amber-500/30">
              <div className="text-base font-mono font-bold text-amber-300 mb-1">{'{∅}'}</div>
              <div className="text-[10px] text-white/60">Box holding empty box</div>
              <div className="mt-2 font-mono text-[11px] text-white/85">n({'{∅}'}) = 1</div>
              <div className="font-mono text-[10px] text-cyan-300">|P({'{∅}'})| = 2</div>
            </div>
            <div className="p-3 rounded-lg bg-[#090D22] border border-emerald-500/30">
              <div className="text-base font-mono font-bold text-emerald-300 mb-1">{'{0}'}</div>
              <div className="text-[10px] text-white/60">Box holding number 0</div>
              <div className="mt-2 font-mono text-[11px] text-white/85">n({'{0}'}) = 1</div>
              <div className="font-mono text-[10px] text-cyan-300">0 ∈ {'{0}'}, 0 ∉ ∅</div>
            </div>
          </div>
          <p className="text-[11px] text-white/65 leading-relaxed">
            For every set <InlineMath math="S" />, <InlineMath math="\emptyset \subseteq S" /> holds universally, while{' '}
            <InlineMath math="\emptyset \in S" /> only holds if the empty set itself is explicitly listed as an element of <InlineMath math="S" />.
          </p>
        </div>
      </div>
    </div>
  );
};
