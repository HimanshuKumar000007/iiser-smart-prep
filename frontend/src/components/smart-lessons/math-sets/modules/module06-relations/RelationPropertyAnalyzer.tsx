import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, AlertCircle, Share2 } from 'lucide-react';
import { InlineMath } from '../../MathView';

export const RelationPropertyAnalyzer: React.FC = () => {
  const elements = [1, 2, 3, 4];

  // Relation stored as a Set of string keys "a,b"
  const [pairs, setPairs] = useState<Set<string>>(
    new Set(['1,1', '2,2', '3,3', '4,4', '1,2', '2,1'])
  );

  const togglePair = (a: number, b: number) => {
    const key = `${a},${b}`;
    setPairs((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const hasPair = (a: number, b: number) => pairs.has(`${a},${b}`);

  // Presets
  const applyPreset = (preset: string) => {
    const next = new Set<string>();
    if (preset === 'identity') {
      elements.forEach((e) => next.add(`${e},${e}`));
    } else if (preset === 'universal') {
      elements.forEach((a) => elements.forEach((b) => next.add(`${a},${b}`)));
    } else if (preset === 'equivalence') {
      // {1, 2} and {3, 4}
      ['1,1', '2,2', '1,2', '2,1', '3,3', '4,4', '3,4', '4,3'].forEach((p) => next.add(p));
    } else if (preset === 'strict_less') {
      elements.forEach((a) => {
        elements.forEach((b) => {
          if (a < b) next.add(`${a},${b}`);
        });
      });
    } else if (preset === 'divisible') {
      elements.forEach((a) => {
        elements.forEach((b) => {
          if (b % a === 0) next.add(`${a},${b}`); // a divides b
        });
      });
    }
    setPairs(next);
  };

  // Property 1: Reflexive
  const missingReflexive: number[] = [];
  elements.forEach((e) => {
    if (!hasPair(e, e)) missingReflexive.push(e);
  });
  const isReflexive = missingReflexive.length === 0;

  // Property 2: Symmetric
  const missingSymmetric: [number, number][] = [];
  pairs.forEach((key) => {
    const [a, b] = key.split(',').map(Number);
    if (!hasPair(b, a)) {
      missingSymmetric.push([a, b]);
    }
  });
  const isSymmetric = missingSymmetric.length === 0;

  // Property 3: Transitive
  const missingTransitive: { a: number; b: number; c: number }[] = [];
  pairs.forEach((key1) => {
    const [a, b] = key1.split(',').map(Number);
    pairs.forEach((key2) => {
      const [c, d] = key2.split(',').map(Number);
      if (b === c) {
        if (!hasPair(a, d)) {
          missingTransitive.push({ a, b, c: d });
        }
      }
    });
  });
  const isTransitive = missingTransitive.length === 0;

  // Property 4: Antisymmetric
  const violatedAntisymmetric: [number, number][] = [];
  pairs.forEach((key) => {
    const [a, b] = key.split(',').map(Number);
    if (a !== b && hasPair(b, a)) {
      if (!violatedAntisymmetric.some(([x, y]) => (x === b && y === a) || (x === a && y === b))) {
        violatedAntisymmetric.push([a, b]);
      }
    }
  });
  const isAntisymmetric = violatedAntisymmetric.length === 0;

  const isEquivalence = isReflexive && isSymmetric && isTransitive;

  // Node coordinates on SVG circle (radius 60, center 110, 110)
  const nodeCoords = [
    { x: 110, y: 45 },  // Node 1 (top)
    { x: 175, y: 110 }, // Node 2 (right)
    { x: 110, y: 175 }, // Node 3 (bottom)
    { x: 45, y: 110 },  // Node 4 (left)
  ];

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Lab 06 • Relation Property Analyzer
            </h4>
          </div>
          <p className="text-xs sm:text-[13px] text-white/70">
            Build any binary relation on set A = {"{1, 2, 3, 4}"} by clicking matrix cells, view the live directed graph, and inspect reflexive, symmetric, transitive, and antisymmetric properties.
          </p>
        </div>

        <button
          onClick={() => applyPreset('identity')}
          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          Identity Relation
        </button>
      </div>

      {/* Preset Buttons */}
      <div className="space-y-1.5">
        <label className="text-xs font-mono text-white/50 uppercase block">Benchmark Relation Presets</label>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'identity', label: 'Identity Relation (Δ)' },
            { id: 'equivalence', label: 'Equivalence Relation' },
            { id: 'strict_less', label: 'Strict Order (a < b)' },
            { id: 'divisible', label: 'Divisibility (a | b)' },
            { id: 'universal', label: 'Universal (A × A)' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => applyPreset(item.id)}
              className="px-3 py-1.5 rounded-xl text-xs font-heading bg-[#060814] text-white/80 hover:text-white border border-white/10 hover:border-cyan-500/40 transition-all cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Matrix and Graph row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* 4x4 Interactive Matrix */}
        <div className="p-4 rounded-xl bg-[#04060E] border border-white/10 space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="text-cyan-300 font-mono font-bold">
              Relation Matrix R ⊆ A × A
            </span>
            <span className="text-white/40 font-mono text-[11px]">Click cell to toggle (a, b)</span>
          </div>

          <div className="overflow-x-auto py-1">
            <table className="border-collapse mx-auto text-xs font-mono">
              <thead>
                <tr>
                  <th className="p-2 border-b border-r border-white/20 text-white/40 font-normal">a \ b</th>
                  {elements.map((b) => (
                    <th key={b} className="p-2 border-b border-white/20 text-amber-300 font-bold text-center">
                      {b}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {elements.map((a) => (
                  <tr key={a}>
                    <th className="p-2 border-r border-white/20 text-cyan-300 font-bold text-center">
                      {a}
                    </th>
                    {elements.map((b) => {
                      const active = hasPair(a, b);
                      const isDiag = a === b;
                      return (
                        <td
                          key={b}
                          onClick={() => togglePair(a, b)}
                          className={`p-2.5 text-center border border-white/5 transition-all cursor-pointer ${
                            active
                              ? isDiag
                                ? 'bg-amber-500/30 text-amber-300 font-bold'
                                : 'bg-cyan-500/30 text-cyan-200 font-bold'
                              : 'hover:bg-white/5 text-white/30'
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center mx-auto ${
                              active ? 'bg-[#060A18] border border-white/15' : ''
                            }`}
                          >
                            {active ? '1' : '0'}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-[11px] text-white/50 text-center flex justify-center gap-4">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-amber-500/60 inline-block" /> Diagonal (Reflexive)
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-cyan-500/60 inline-block" /> Off-Diagonal
            </span>
          </div>
        </div>

        {/* Directed Graph SVG */}
        <div className="p-4 rounded-xl bg-[#04060E] border border-white/10 flex flex-col items-center justify-center space-y-2">
          <span className="text-xs font-mono text-cyan-300 font-bold">Directed Digraph Representation</span>
          <svg viewBox="0 0 220 220" className="w-full max-w-[210px]">
            {/* Draw arrows between nodes */}
            {elements.map((a) =>
              elements.map((b) => {
                if (!hasPair(a, b)) return null;
                const start = nodeCoords[a - 1];
                const end = nodeCoords[b - 1];

                if (a === b) {
                  // Self-loop
                  const r = 16;
                  const lx = start.x > 110 ? start.x + 14 : start.x < 110 ? start.x - 14 : start.x;
                  const ly = start.y > 110 ? start.y + 14 : start.y < 110 ? start.y - 14 : start.y;
                  return (
                    <circle
                      key={`self-${a}`}
                      cx={lx}
                      cy={ly}
                      r={r}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="1.5"
                      strokeDasharray="2,2"
                    />
                  );
                }

                // Directed straight or curved edge
                return (
                  <line
                    key={`line-${a}-${b}`}
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    stroke="#22d3ee"
                    strokeWidth="1.5"
                    strokeOpacity="0.75"
                  />
                );
              })
            )}

            {/* Nodes */}
            {elements.map((e, idx) => {
              const pos = nodeCoords[idx];
              return (
                <g key={e}>
                  <circle cx={pos.x} cy={pos.y} r="14" fill="#0E1428" stroke="#38bdf8" strokeWidth="2" />
                  <text
                    x={pos.x}
                    y={pos.y + 4}
                    fill="#ffffff"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {e}
                  </text>
                </g>
              );
            })}
          </svg>
          <span className="text-[11px] text-white/40 font-mono">
            Total Pairs |R| = {pairs.size} of 16
          </span>
        </div>
      </div>

      {/* Property Classifications Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {/* Reflexive */}
        <div className={`p-3.5 rounded-xl border space-y-1 ${isReflexive ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'}`}>
          <div className="flex items-center justify-between">
            <span className="font-heading font-bold text-white">Reflexive</span>
            <span className={`font-mono text-[11px] font-bold ${isReflexive ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isReflexive ? 'YES' : 'NO'}
            </span>
          </div>
          <p className="text-[11px] text-white/70 leading-relaxed">
            {isReflexive
              ? 'All (a, a) exist for every a ∈ A.'
              : `Missing diagonal pair(s): (${missingReflexive[0]}, ${missingReflexive[0]}).`}
          </p>
        </div>

        {/* Symmetric */}
        <div className={`p-3.5 rounded-xl border space-y-1 ${isSymmetric ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'}`}>
          <div className="flex items-center justify-between">
            <span className="font-heading font-bold text-white">Symmetric</span>
            <span className={`font-mono text-[11px] font-bold ${isSymmetric ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isSymmetric ? 'YES' : 'NO'}
            </span>
          </div>
          <p className="text-[11px] text-white/70 leading-relaxed">
            {isSymmetric
              ? 'Whenever (a, b) ∈ R, (b, a) ∈ R.'
              : `Has (${missingSymmetric[0]?.[0]}, ${missingSymmetric[0]?.[1]}) but missing (${missingSymmetric[0]?.[1]}, ${missingSymmetric[0]?.[0]}).`}
          </p>
        </div>

        {/* Transitive */}
        <div className={`p-3.5 rounded-xl border space-y-1 ${isTransitive ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'}`}>
          <div className="flex items-center justify-between">
            <span className="font-heading font-bold text-white">Transitive</span>
            <span className={`font-mono text-[11px] font-bold ${isTransitive ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isTransitive ? 'YES' : 'NO'}
            </span>
          </div>
          <p className="text-[11px] text-white/70 leading-relaxed">
            {isTransitive
              ? 'If (a, b) and (b, c) ∈ R, then (a, c) ∈ R.'
              : `Has (${missingTransitive[0]?.a},${missingTransitive[0]?.b}) & (${missingTransitive[0]?.b},${missingTransitive[0]?.c}) but lacks (${missingTransitive[0]?.a},${missingTransitive[0]?.c}).`}
          </p>
        </div>

        {/* Antisymmetric */}
        <div className={`p-3.5 rounded-xl border space-y-1 ${isAntisymmetric ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'}`}>
          <div className="flex items-center justify-between">
            <span className="font-heading font-bold text-white">Antisymmetric</span>
            <span className={`font-mono text-[11px] font-bold ${isAntisymmetric ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isAntisymmetric ? 'YES' : 'NO'}
            </span>
          </div>
          <p className="text-[11px] text-white/70 leading-relaxed">
            {isAntisymmetric
              ? '(a, b) and (b, a) ∈ R only when a = b.'
              : `Mutual opposite pairs exist: (${violatedAntisymmetric[0]?.[0]}, ${violatedAntisymmetric[0]?.[1]}).`}
          </p>
        </div>
      </div>

      {/* Equivalence Result Banner */}
      <div className={`p-3.5 rounded-xl border flex items-center justify-between text-xs font-heading font-bold ${
        isEquivalence
          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
          : 'bg-white/5 border-white/10 text-white/60'
      }`}>
        <div className="flex items-center gap-2">
          {isEquivalence ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-white/40" />}
          <span>Equivalence Relation Status: {isEquivalence ? 'QUALIFIED (Reflexive + Symmetric + Transitive)' : 'NOT an Equivalence Relation'}</span>
        </div>
        <span className="font-mono text-[11px] text-white/40">Total possible relations = 2¹⁶ = 65,536</span>
      </div>
    </div>
  );
};
