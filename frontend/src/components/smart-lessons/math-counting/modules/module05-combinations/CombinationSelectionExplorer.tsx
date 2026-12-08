import React, { useState } from 'react';
import { Network, RefreshCw, Sparkles, Check, Eye, Sliders, Box } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

// Helper for combinations nCr
function computeNCr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  if (r === 0 || r === n) return 1;
  const k = Math.min(r, n - r);
  let c = 1;
  for (let i = 1; i <= k; i++) {
    c = (c * (n - i + 1)) / i;
  }
  return Math.round(c);
}

function computeFactorial(num: number): number {
  let f = 1;
  for (let i = 2; i <= num; i++) f *= i;
  return f;
}

export function CombinationSelectionExplorer() {
  const [activeTab, setActiveTab] = useState<'subsets' | 'geometry'>('geometry');

  // Mode 1: Subsets
  const [n, setN] = useState<number>(5);
  const [r, setR] = useState<number>(3);

  // Mode 2: Geometry (Polygon Diagonals & Triangles)
  const [polyVertices, setPolyVertices] = useState<number>(6);
  const [showDiagonals, setShowDiagonals] = useState<boolean>(true);
  const [showSides, setShowSides] = useState<boolean>(true);

  const nCrValue = computeNCr(n, r);
  const nPrValue = nCrValue * computeFactorial(r);

  // Geometric calculations
  const totalSegments = computeNCr(polyVertices, 2);
  const sidesCount = polyVertices;
  const diagonalsCount = (polyVertices * (polyVertices - 3)) / 2;
  const trianglesCount = computeNCr(polyVertices, 3);

  const handleReset = () => {
    setN(5);
    setR(3);
    setPolyVertices(6);
    setShowDiagonals(true);
    setShowSides(true);
  };

  // Generate SVG polygon vertices
  const radius = 90;
  const centerX = 120;
  const centerY = 120;
  const vertices = Array.from({ length: polyVertices }).map((_, i) => {
    const angle = (i * 2 * Math.PI) / polyVertices - Math.PI / 2;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
      id: i,
    };
  });

  return (
    <div className="my-6 rounded-2xl bg-[#090D22] border border-amber-500/20 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-cyan-500/10 to-transparent border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center">
            <Network className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Interactive Mathematical Laboratory
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Combinations & Geometric Polygons Explorer
            </h4>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
          title="Reset"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 p-1 rounded-xl bg-[#060918] border border-white/10">
            <button
              onClick={() => setActiveTab('geometry')}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                activeTab === 'geometry'
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              1. Geometry: Polygon Diagonals & Triangles
            </button>
            <button
              onClick={() => setActiveTab('subsets')}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                activeTab === 'subsets'
                  ? 'bg-cyan-500 text-black shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              2. Selection vs Arrangement (ⁿCᵣ vs ⁿPᵣ)
            </button>
          </div>

          {activeTab === 'geometry' && (
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-white/40 font-mono">Polygons:</span>
              {[4, 5, 6, 8, 10, 12].map((sides) => (
                <button
                  key={sides}
                  onClick={() => setPolyVertices(sides)}
                  className={`px-2 py-0.5 rounded text-[11px] font-mono border cursor-pointer transition-colors ${
                    polyVertices === sides
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
                  }`}
                >
                  n={sides}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tab 1: Geometric Combinatorics */}
        {activeTab === 'geometry' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
              {/* Controls */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-3">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-white/70">Number of Vertices (n):</span>
                    <span className="font-bold text-amber-300 text-base">{polyVertices}</span>
                  </div>
                  <input
                    type="range"
                    min={3}
                    max={12}
                    value={polyVertices}
                    onChange={(e) => setPolyVertices(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />

                  <div className="flex flex-wrap gap-3 pt-2">
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-cyan-300">
                      <input
                        type="checkbox"
                        checked={showSides}
                        onChange={(e) => setShowSides(e.target.checked)}
                        className="rounded accent-cyan-500 cursor-pointer"
                      />
                      <span>Show Sides ({sidesCount})</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-amber-300">
                      <input
                        type="checkbox"
                        checked={showDiagonals}
                        onChange={(e) => setShowDiagonals(e.target.checked)}
                        className="rounded accent-amber-500 cursor-pointer"
                      />
                      <span>Show Diagonals ({diagonalsCount})</span>
                    </label>
                  </div>
                </div>

                {/* Calculation Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/25 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold block">
                      Total Lines: ⁿC₂
                    </span>
                    <span className="text-xl font-bold font-mono text-cyan-300">{totalSegments}</span>
                    <p className="text-[11px] text-white/50">Lines connecting any 2 vertices</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block">
                      Diagonals: n(n-3)/2
                    </span>
                    <span className="text-xl font-bold font-mono text-amber-300">{diagonalsCount}</span>
                    <p className="text-[11px] text-white/50">Total lines minus {polyVertices} sides</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block">
                      Triangles Formed by Vertices: ⁿC₃
                    </span>
                    <span className="text-xs text-white/70">Any 3 non-collinear vertices form 1 triangle</span>
                  </div>
                  <span className="text-2xl font-bold font-mono text-emerald-300">{trianglesCount}</span>
                </div>
              </div>

              {/* Interactive SVG Canvas */}
              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#050816] border border-white/10">
                <svg width="240" height="240" className="overflow-visible">
                  {/* Diagonals */}
                  {showDiagonals &&
                    vertices.map((v1, i) =>
                      vertices.slice(i + 1).map((v2, j) => {
                        const actualJ = i + 1 + j;
                        const isAdjacent = actualJ === (i + 1) || (i === 0 && actualJ === polyVertices - 1);
                        if (isAdjacent) return null; // skip sides
                        return (
                          <line
                            key={`diag-${i}-${actualJ}`}
                            x1={v1.x}
                            y1={v1.y}
                            x2={v2.x}
                            y2={v2.y}
                            stroke="#F59E0B"
                            strokeWidth="1.2"
                            strokeDasharray="3 3"
                            opacity="0.6"
                          />
                        );
                      })
                    )}

                  {/* Sides */}
                  {showSides &&
                    vertices.map((v1, i) => {
                      const next = vertices[(i + 1) % polyVertices];
                      return (
                        <line
                          key={`side-${i}`}
                          x1={v1.x}
                          y1={v1.y}
                          x2={next.x}
                          y2={next.y}
                          stroke="#06B6D4"
                          strokeWidth="2.5"
                          opacity="0.9"
                        />
                      );
                    })}

                  {/* Vertices */}
                  {vertices.map((v) => (
                    <g key={v.id}>
                      <circle cx={v.x} cy={v.y} r="6" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
                      <text
                        x={v.x}
                        y={v.y - 10}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        V{v.id + 1}
                      </text>
                    </g>
                  ))}
                </svg>
                <div className="flex items-center gap-4 text-[11px] font-mono text-white/60 mt-2">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-0.5 bg-cyan-400" /> Cyan = Sides
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-0.5 bg-amber-400 border-dashed border-t" /> Amber = Diagonals
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Selection vs Arrangement */}
        {activeTab === 'subsets' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-[#060918] border border-white/5 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white/70">Total Available Objects (n):</span>
                  <span className="font-bold text-amber-300">{n}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={n}
                  onChange={(e) => {
                    const newN = parseInt(e.target.value);
                    setN(newN);
                    if (r > newN) setR(newN);
                  }}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-[#060918] border border-white/5 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white/70">Objects to Select (r):</span>
                  <span className="font-bold text-cyan-300">{r}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={n}
                  value={r}
                  onChange={(e) => setR(parseInt(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Comparison Panel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-amber-300 uppercase">
                    Combinations: ⁿCᵣ (Unordered Selections)
                  </span>
                  <span className="text-2xl font-bold font-mono text-amber-300">{nCrValue}</span>
                </div>
                <p className="text-xs text-white/70 font-sans leading-relaxed">
                  Choosing <InlineMath math={`${r}`} /> items without caring about the order. Notice the symmetry property:
                </p>
                <div className="font-mono text-xs text-amber-200/90 bg-black/40 p-2.5 rounded border border-amber-500/20">
                  <InlineMath math={`{}^{${n}}C_{${r}} = {}^{${n}}C_{${n - r}} = ${nCrValue}`} />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/25 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-cyan-300 uppercase">
                    Permutations: ⁿPᵣ (Ordered Arrangements)
                  </span>
                  <span className="text-2xl font-bold font-mono text-cyan-300">{nPrValue}</span>
                </div>
                <p className="text-xs text-white/70 font-sans leading-relaxed">
                  Every single combination of <InlineMath math={`${r}`} /> items can be arranged in <InlineMath math={`${r}!`} /> internal orders:
                </p>
                <div className="font-mono text-xs text-cyan-200/90 bg-black/40 p-2.5 rounded border border-cyan-500/20">
                  <InlineMath math={`{}^{${n}}P_{${r}} = {}^{${n}}C_{${r}} \\times ${r}! = ${nCrValue} \\times ${Math.round(nPrValue / (nCrValue || 1))} = ${nPrValue}`} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
