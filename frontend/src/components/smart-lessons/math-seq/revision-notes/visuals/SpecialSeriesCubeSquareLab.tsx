import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { sumNatural, sumSquares, sumCubes } from '../../seqEngine';

export const SpecialSeriesCubeSquareLab: React.FC = () => {
  const [n, setN] = useState<number>(4);
  const [activeView, setActiveView] = useState<'cubes-square' | 'staircase-linear'>('cubes-square');

  const s1 = sumNatural(n)!;
  const s2 = sumSquares(n)!;
  const s3 = sumCubes(n)!;

  // Colors for each gnomon layer 1 to n
  const colors = [
    '#38bdf8', // 1
    '#06b6d4', // 2
    '#10b981', // 3
    '#f59e0b', // 4
    '#f43f5e', // 5
    '#a855f7', // 6
    '#ec4899', // 7
    '#84cc16', // 8
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Nicomachus's Theorem &amp; Special Series Proof</h4>
          <p className="text-xs text-slate-400">
            Geometric identity: <InlineMath math="\sum_{k=1}^n k^3 = \left(\sum_{k=1}^n k\right)^2 = \left[\frac{n(n+1)}{2}\right]^2" />
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveView('cubes-square')}
            className={`px-2.5 py-1 text-xs rounded font-medium ${
              activeView === 'cubes-square'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            Nicomachus Grid (∑k³ = (∑k)²)
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/230] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3 p-2">
        <svg viewBox="0 0 400 230" className="w-full h-full select-none">
          {/* Centered big square of side S1 = n(n+1)/2 */}
          {/* We scale the square to fit inside 200x200 centered at (200, 115) */}
          {(() => {
            const side = 180;
            const startX = 110;
            const startY = 25;
            const unit = side / s1;

            // Draw nested L-shaped gnomons for k = 1 to n
            // Outer square for k has side = S1(k) = k(k+1)/2
            const rects = [];
            let prevSide = 0;
            for (let k = 1; k <= n; k++) {
              const currSide = (k * (k + 1)) / 2;
              const w = currSide * unit;
              const prevW = prevSide * unit;
              const col = colors[(k - 1) % colors.length];

              rects.push(
                <g key={`gnomon-${k}`}>
                  {/* L-shaped band: Area = currSide² - prevSide² = k³! */}
                  <rect
                    x={startX}
                    y={startY}
                    width={w}
                    height={w}
                    fill="none"
                    stroke={col}
                    strokeWidth="1.5"
                  />
                  {/* Shaded L-band */}
                  <path
                    d={`M ${startX + prevW} ${startY} L ${startX + w} ${startY} L ${startX + w} ${startY + w} L ${startX} ${startY + w} L ${startX} ${startY + prevW} L ${startX + prevW} ${startY + prevW} Z`}
                    fill={col}
                    fillOpacity="0.25"
                  />
                  <text
                    x={startX + w - 8}
                    y={startY + w - 8}
                    fill={col}
                    fontSize="10"
                    textAnchor="end"
                    fontWeight="bold"
                  >
                    k={k} (Area={k * k * k})
                  </text>
                </g>
              );
              prevSide = currSide;
            }
            return (
              <>
                {rects}
                {/* Side dimension indicator */}
                <line x1={startX} y1={startY + side + 12} x2={startX + side} y2={startY + side + 12} stroke="#fbbf24" strokeWidth="1.5" />
                <text x={startX + side / 2} y={startY + side + 24} fill="#fbbf24" fontSize="10.5" textAnchor="middle" fontWeight="bold">
                  Square Side = ∑k = n(n+1)/2 = {s1}
                </text>
              </>
            );
          })()}
        </svg>
      </div>

      {/* Sliders & Math Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Series Size (n)</div>
          <div>
            <div className="flex justify-between text-amber-400">
              <span>Upper Limit n: {n}</span>
              <span className="font-mono">Side = {s1}</span>
            </div>
            <input
              type="range"
              min="2"
              max="6"
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-full accent-amber-400 mt-1"
            />
          </div>
          <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-800">
            Each nested L-shaped layer for integer k has area <span className="text-amber-300">k³</span>.
            The total area of the large square is thus <span className="text-amber-300">1³ + 2³ + ... + n³</span>,
            which identically equals <span className="text-amber-300">(Side)² = (∑k)²</span>!
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">The 3 Standard Special Sums</div>
          <div className="flex justify-between">
            <span className="text-slate-400">∑ n = n(n+1)/2:</span>
            <span className="text-sky-300 font-bold">{s1}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">∑ n² = n(n+1)(2n+1)/6:</span>
            <span className="text-emerald-300 font-bold">{s2}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">∑ n³ = [n(n+1)/2]²:</span>
            <span className="text-amber-300 font-bold">({s1})² = {s3}</span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-slate-400">Identity:</span>
            <span className="text-cyan-300 font-bold">∑ k³ = (∑ k)² = {s3}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
