import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type MappingKind = 'one-one-into' | 'one-one-onto' | 'many-one-into' | 'many-one-onto';

interface MappingSpec {
  id: MappingKind;
  title: string;
  domain: string[];
  codomain: string[];
  arrows: Array<[number, number]>;
  injective: boolean;
  surjective: boolean;
  bijective: boolean;
  condition: string;
  hlineRule: string;
}

const MAPPINGS: MappingSpec[] = [
  {
    id: 'one-one-into',
    title: 'One-One & Into',
    domain: ['a₁', 'a₂', 'a₃'],
    codomain: ['b₁', 'b₂', 'b₃', 'b₄'],
    arrows: [[0, 0], [1, 1], [2, 3]],
    injective: true,
    surjective: false,
    bijective: false,
    condition: '|A| < |B| \\implies \\text{Range} \\subsetneq \\text{Codomain}',
    hlineRule: 'Every horizontal line hits at most 1 point.',
  },
  {
    id: 'one-one-onto',
    title: 'One-One & Onto (Bijective)',
    domain: ['a₁', 'a₂', 'a₃'],
    codomain: ['b₁', 'b₂', 'b₃'],
    arrows: [[0, 1], [1, 2], [2, 0]],
    injective: true,
    surjective: true,
    bijective: true,
    condition: '|A| = |B| \\implies \\text{Invertible } (n! \\text{ total})',
    hlineRule: 'Horizontal line hits each codomain y exactly once.',
  },
  {
    id: 'many-one-into',
    title: 'Many-One & Into',
    domain: ['a₁', 'a₂', 'a₃'],
    codomain: ['b₁', 'b₂', 'b₃'],
    arrows: [[0, 0], [1, 0], [2, 2]],
    injective: false,
    surjective: false,
    bijective: false,
    condition: '\\exists x_1 \\neq x_2 : f(x_1)=f(x_2) \\text{ & unused } b \\in B',
    hlineRule: 'Some horizontal line cuts graph ≥ 2 times; range misses part of B.',
  },
  {
    id: 'many-one-onto',
    title: 'Many-One & Onto',
    domain: ['a₁', 'a₂', 'a₃', 'a₄'],
    codomain: ['b₁', 'b₂', 'b₃'],
    arrows: [[0, 0], [1, 0], [2, 1], [3, 2]],
    injective: false,
    surjective: true,
    bijective: false,
    condition: '|A| > |B| \\text{ with Range}(f) = B',
    hlineRule: 'Every horizontal line in B hits at least 1 point (some ≥ 2).',
  },
];

export const FunctionMappingDiagram: React.FC = () => {
  const [selected, setSelected] = useState<MappingKind>('one-one-onto');
  const active = MAPPINGS.find((m) => m.id === selected) || MAPPINGS[0];

  const getY = (idx: number, total: number) => {
    const startY = 38;
    const endY = 148;
    if (total === 1) return (startY + endY) / 2;
    return startY + (idx * (endY - startY)) / (total - 1);
  };

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {MAPPINGS.map((m) => (
          <button
            key={m.id}
            onClick={() => setSelected(m.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition cursor-pointer ${
              selected === m.id
                ? 'bg-amber-500 text-black'
                : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
            }`}
          >
            {m.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-6 p-3 rounded-xl bg-[#03050d] border border-white/10">
          <svg
            viewBox="0 0 280 180"
            role="img"
            aria-label={`Mapping diagram for ${active.title}`}
            className="w-full max-h-48 mx-auto"
          >
            <defs>
              <marker id="map-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
            </defs>

            <ellipse cx="64" cy="92" rx="38" ry="68" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" strokeWidth="1.5" />
            <ellipse cx="216" cy="92" rx="38" ry="68" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="64" y="16" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily="JetBrains Mono, monospace">Domain A</text>
            <text x="216" y="16" textAnchor="middle" fill="#bae6fd" fontSize="10.5" fontFamily="JetBrains Mono, monospace">Codomain B</text>

            {/* Arrows */}
            {active.arrows.map(([fromIdx, toIdx], idx) => {
              const y1 = getY(fromIdx, active.domain.length);
              const y2 = getY(toIdx, active.codomain.length);
              return (
                <line
                  key={idx}
                  x1={82}
                  y1={y1}
                  x2={194}
                  y2={y2}
                  stroke="#38bdf8"
                  strokeWidth="1.7"
                  markerEnd="url(#map-arrow)"
                />
              );
            })}

            {/* Domain elements */}
            {active.domain.map((lbl, idx) => {
              const y = getY(idx, active.domain.length);
              return (
                <g key={lbl}>
                  <circle cx="64" cy={y} r="10" fill="#090D22" stroke="#f59e0b" strokeWidth="1.4" />
                  <text x="64" y={y + 3.5} textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                    {lbl}
                  </text>
                </g>
              );
            })}

            {/* Codomain elements */}
            {active.codomain.map((lbl, idx) => {
              const y = getY(idx, active.codomain.length);
              const hit = active.arrows.some(([, target]) => target === idx);
              return (
                <g key={lbl}>
                  <circle
                    cx="216"
                    cy={y}
                    r="10"
                    fill="#090D22"
                    stroke={hit ? '#10b981' : '#64748b'}
                    strokeWidth="1.4"
                  />
                  <text x="216" y={y + 3.5} textAnchor="middle" fill={hit ? '#a7f3d0' : '#94a3b8'} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                    {lbl}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="md:col-span-6 space-y-2.5 text-xs">
          <div className="grid grid-cols-3 gap-1.5 font-mono text-[11px]">
            {[
              ['One-One', active.injective],
              ['Onto', active.surjective],
              ['Bijective', active.bijective],
            ].map(([name, ok]) => (
              <div
                key={String(name)}
                className={`p-2 rounded-lg border text-center ${
                  ok
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-white/5 border-white/10 text-white/45'
                }`}
              >
                <span className="block text-[10px] opacity-75">{name}</span>
                <strong>{ok ? 'YES' : 'NO'}</strong>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-amber-300 block mb-1">Cardinality / Condition</span>
            <InlineMath math={active.condition} />
          </div>
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-cyan-300 block mb-1">Horizontal Line Test</span>
            <p className="text-white/75">{active.hlineRule}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
