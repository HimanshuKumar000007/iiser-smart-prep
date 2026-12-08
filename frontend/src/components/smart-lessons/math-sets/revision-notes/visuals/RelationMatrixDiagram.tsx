import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type RelPresetId =
  | 'reflexive'
  | 'symmetric'
  | 'transitive'
  | 'antisymmetric'
  | 'identity'
  | 'universal'
  | 'empty';

interface RelPreset {
  id: RelPresetId;
  label: string;
  pairs: Array<[number, number]>;
  ref: boolean;
  sym: boolean;
  trans: boolean;
  anti: boolean;
  note: string;
}

const ELEMENTS = [1, 2, 3];

const PRESETS: RelPreset[] = [
  {
    id: 'identity',
    label: 'Identity I_A',
    pairs: [[1, 1], [2, 2], [3, 3]],
    ref: true,
    sym: true,
    trans: true,
    anti: true,
    note: 'Diagonal only: simultaneously Reflexive, Symmetric, Antisymmetric, and Transitive.',
  },
  {
    id: 'reflexive',
    label: 'Reflexive (Not Sym)',
    pairs: [[1, 1], [2, 2], [3, 3], [1, 2]],
    ref: true,
    sym: false,
    trans: true,
    anti: true,
    note: 'All self-loops present, (1,2) present without (2,1) so not symmetric, vacuously antisymmetric.',
  },
  {
    id: 'symmetric',
    label: 'Symmetric (Not Ref)',
    pairs: [[1, 2], [2, 1], [2, 3], [3, 2]],
    ref: false,
    sym: true,
    trans: false,
    anti: false,
    note: 'Matrix equals its transpose M = Mᵀ, yet missing self-loops (1,1) breaks reflexivity & transitivity.',
  },
  {
    id: 'transitive',
    label: 'Strict Order (Trans & Anti)',
    pairs: [[1, 2], [2, 3], [1, 3]],
    ref: false,
    sym: false,
    trans: true,
    anti: true,
    note: 'If (1,2) & (2,3) then (1,3). No opposite pairs exist so antisymmetric holds.',
  },
  {
    id: 'antisymmetric',
    label: 'Divisibility on {1,2,3}',
    pairs: [[1, 1], [2, 2], [3, 3], [1, 2], [1, 3]],
    ref: true,
    sym: false,
    trans: true,
    anti: true,
    note: 'Partial order: Reflexive + Antisymmetric + Transitive.',
  },
  {
    id: 'universal',
    label: 'Universal A × A',
    pairs: [
      [1, 1], [1, 2], [1, 3],
      [2, 1], [2, 2], [2, 3],
      [3, 1], [3, 2], [3, 3],
    ],
    ref: true,
    sym: true,
    trans: true,
    anti: false,
    note: 'Every pair is included; all-1s boolean matrix. Equivalence relation with 1 single class.',
  },
  {
    id: 'empty',
    label: 'Empty ∅',
    pairs: [],
    ref: false,
    sym: true,
    trans: true,
    anti: true,
    note: 'No pairs exist: NOT reflexive (since A ≠ ∅), yet vacuously Symmetric, Transitive & Antisymmetric!',
  },
];

export const RelationMatrixDiagram: React.FC = () => {
  const [selectedId, setSelectedId] = useState<RelPresetId>('identity');
  const active = PRESETS.find((p) => p.id === selectedId) || PRESETS[0];

  const hasPair = (a: number, b: number) =>
    active.pairs.some(([x, y]) => x === a && y === b);

  // Triangle coordinates for nodes 1, 2, 3
  const coords: Record<number, { x: number; y: number }> = {
    1: { x: 130, y: 36 },
    2: { x: 58, y: 146 },
    3: { x: 202, y: 146 },
  };

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelectedId(p.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition cursor-pointer ${
              selectedId === p.id
                ? 'bg-amber-500 text-black'
                : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Arrow Digraph */}
        <div className="md:col-span-6 p-3 rounded-xl bg-[#03050d] border border-white/10">
          <span className="text-[10px] font-mono uppercase text-cyan-300 block mb-1">
            Directed Graph on A = {'{1, 2, 3}'}
          </span>
          <svg viewBox="0 0 260 185" role="img" aria-label={`Directed graph of ${active.label}`} className="w-full max-h-48 mx-auto">
            <defs>
              <marker id="rel-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
            </defs>

            {/* Self loops */}
            {ELEMENTS.map((u) => {
              if (!hasPair(u, u)) return null;
              const c = coords[u];
              const loopPath =
                u === 1
                  ? `M ${c.x - 10} ${c.y - 14} C ${c.x - 18} ${c.y - 36}, ${c.x + 18} ${c.y - 36}, ${c.x + 10} ${c.y - 14}`
                  : u === 2
                  ? `M ${c.x - 15} ${c.y - 5} C ${c.x - 42} ${c.y - 10}, ${c.x - 36} ${c.y + 26}, ${c.x - 11} ${c.y + 13}`
                  : `M ${c.x + 15} ${c.y - 5} C ${c.x + 42} ${c.y - 10}, ${c.x + 36} ${c.y + 26}, ${c.x + 11} ${c.y + 13}`;
              return (
                <path
                  key={`loop-${u}`}
                  d={loopPath}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.8"
                  markerEnd="url(#rel-arrow)"
                />
              );
            })}

            {/* Directed edges u -> v */}
            {active.pairs
              .filter(([u, v]) => u !== v)
              .map(([u, v]) => {
                const c1 = coords[u];
                const c2 = coords[v];
                const dx = c2.x - c1.x;
                const dy = c2.y - c1.y;
                const len = Math.hypot(dx, dy) || 1;
                const nx = -dy / len;
                const ny = dx / len;
                const offset = hasPair(v, u) ? 10 : 0;
                const sx = c1.x + (dx / len) * 18 + nx * offset * 0.4;
                const sy = c1.y + (dy / len) * 18 + ny * offset * 0.4;
                const ex = c2.x - (dx / len) * 20 + nx * offset * 0.4;
                const ey = c2.y - (dy / len) * 20 + ny * offset * 0.4;
                const mx = (sx + ex) / 2 + nx * offset * 1.1;
                const my = (sy + ey) / 2 + ny * offset * 1.1;
                return (
                  <path
                    key={`edge-${u}-${v}`}
                    d={`M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.7"
                    markerEnd="url(#rel-arrow)"
                  />
                );
              })}

            {/* Nodes */}
            {ELEMENTS.map((u) => {
              const c = coords[u];
              return (
                <g key={`node-${u}`}>
                  <circle cx={c.x} cy={c.y} r={16} fill="#090D22" stroke="#f59e0b" strokeWidth="1.8" />
                  <text x={c.x} y={c.y + 4} textAnchor="middle" fill="#ffffff" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
                    {u}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Boolean Relation Matrix & Badges */}
        <div className="md:col-span-6 space-y-3">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-amber-300 block mb-2">
              Relation Matrix <InlineMath math="M_R" /> (<InlineMath math="1 \iff (i, j) \in R" />)
            </span>
            <table className="w-full max-w-[210px] mx-auto text-center text-xs font-mono border-collapse">
              <thead>
                <tr className="text-white/50">
                  <th className="p-1" />
                  {ELEMENTS.map((col) => (
                    <th key={col} className="p-1">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ELEMENTS.map((row) => (
                  <tr key={row}>
                    <td className="p-1 text-white/50 font-bold">{row}</td>
                    {ELEMENTS.map((col) => {
                      const on = hasPair(row, col);
                      const isDiag = row === col;
                      return (
                        <td
                          key={col}
                          className={`p-1.5 border border-white/10 ${
                            on
                              ? isDiag
                                ? 'bg-amber-500/20 text-amber-300 font-bold'
                                : 'bg-cyan-500/20 text-cyan-300 font-bold'
                              : 'text-white/30'
                          }`}
                        >
                          {on ? 1 : 0}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono">
            {[
              ['Reflexive', active.ref],
              ['Symmetric', active.sym],
              ['Transitive', active.trans],
              ['Antisymmetric', active.anti],
            ].map(([name, ok]) => (
              <div
                key={String(name)}
                className={`px-2.5 py-1.5 rounded-lg border flex items-center justify-between ${
                  ok
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
                }`}
              >
                <span>{name}</span>
                <span className="font-bold">{ok ? 'YES' : 'NO'}</span>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-white/65 leading-snug">{active.note}</p>
        </div>
      </div>
    </div>
  );
};
