import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const SectionFormulaVisualizer: React.FC = () => {
  const [divisionType, setDivisionType] = useState<'internal' | 'external' | 'centroid'>('internal');
  const [m, setM] = useState<number>(2);
  const [n, setN] = useState<number>(1);

  // Position vectors for A and B
  // A = (1, 1), B = (7, 4) in local coords
  const ax = 1;
  const ay = 1;
  const bx = 7;
  const by = 4;
  const cx = 4;
  const cy = 7; // For triangle centroid

  // Calculated point P coordinates
  let px = 0;
  let py = 0;
  let isUndefinedExternal = false;

  if (divisionType === 'internal') {
    px = (m * bx + n * ax) / (m + n);
    py = (m * by + n * ay) / (m + n);
  } else if (divisionType === 'external') {
    if (m === n) {
      isUndefinedExternal = true;
    } else {
      px = (m * bx - n * ax) / (m - n);
      py = (m * by - n * ay) / (m - n);
    }
  } else {
    // Centroid of triangle ABC
    px = (ax + bx + cx) / 3;
    py = (ay + by + cy) / 3;
  }

  // Canvas coordinates: Origin at (40, 180), scale 28 px per unit
  const ox = 40;
  const oy = 180;
  const s = 28;

  const toSvg = (x: number, y: number) => ({
    x: ox + x * s,
    y: oy - y * s,
  });

  const pO = toSvg(0, 0);
  const pA = toSvg(ax, ay);
  const pB = toSvg(bx, by);
  const pC = toSvg(cx, cy);
  const pP = isUndefinedExternal ? { x: 0, y: 0 } : toSvg(px, py);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Section Formula &amp; Division of Segments
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Internal &amp; External Division (<InlineMath math="m:n" />) &amp; Triangle Centroid
          </h4>
        </div>
        <div className="flex items-center gap-1 font-mono text-xs">
          <button
            onClick={() => setDivisionType('internal')}
            className={`px-2.5 py-1 rounded transition-all ${
              divisionType === 'internal'
                ? 'bg-amber-500 text-black font-bold'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Internal Division
          </button>
          <button
            onClick={() => setDivisionType('external')}
            className={`px-2.5 py-1 rounded transition-all ${
              divisionType === 'external'
                ? 'bg-amber-500 text-black font-bold'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            External Division
          </button>
          <button
            onClick={() => setDivisionType('centroid')}
            className={`px-2.5 py-1 rounded transition-all ${
              divisionType === 'centroid'
                ? 'bg-emerald-500 text-black font-bold'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Centroid (G)
          </button>
        </div>
      </div>

      {/* Sliders for m and n */}
      {divisionType !== 'centroid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
          <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Ratio weight m (for AP):</span>
              <span className="text-amber-400 font-bold">{m}</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={m}
              onChange={(e) => setM(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 bg-white/10 h-1.5 rounded cursor-pointer"
            />
          </div>

          <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Ratio weight n (for PB):</span>
              <span className="text-cyan-400 font-bold">{n}</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={n}
              onChange={(e) => setN(parseInt(e.target.value, 10))}
              className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* SVG Canvas & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Canvas */}
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 320 220" className="w-full h-52 select-none">
            <defs>
              <marker id="sf-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
              </marker>
              <marker id="sf-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F59E0B" />
              </marker>
              <marker id="sf-pink" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EC4899" />
              </marker>
              <marker id="sf-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10B981" />
              </marker>
            </defs>

            {/* Position Vectors from Origin O */}
            <line x1={pO.x} y1={pO.y} x2={pA.x} y2={pA.y} stroke="#06B6D4" strokeWidth="2" markerEnd="url(#sf-cyan)" opacity="0.7" />
            <line x1={pO.x} y1={pO.y} x2={pB.x} y2={pB.y} stroke="#06B6D4" strokeWidth="2" markerEnd="url(#sf-cyan)" opacity="0.7" />

            {/* In Centroid mode, show vector c and triangle */}
            {divisionType === 'centroid' && (
              <g>
                <line x1={pO.x} y1={pO.y} x2={pC.x} y2={pC.y} stroke="#06B6D4" strokeWidth="2" markerEnd="url(#sf-cyan)" opacity="0.7" />
                <polygon
                  points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}`}
                  fill="rgba(16,185,129,0.08)"
                  stroke="#10B981"
                  strokeWidth="1.5"
                />
                <circle cx={pC.x} cy={pC.y} r="4" fill="#10B981" />
                <text x={pC.x - 5} y={pC.y - 8} fill="#10B981" fontSize="10" fontWeight="bold" fontFamily="monospace">C(c&#8407;)</text>

                {/* Medians */}
                <line x1={pA.x} y1={pA.y} x2={(pB.x + pC.x) / 2} y2={(pB.y + pC.y) / 2} stroke="#FFFFFF" strokeDasharray="3,3" opacity="0.3" />
                <line x1={pB.x} y1={pB.y} x2={(pA.x + pC.x) / 2} y2={(pA.y + pC.y) / 2} stroke="#FFFFFF" strokeDasharray="3,3" opacity="0.3" />
                <line x1={pC.x} y1={pC.y} x2={(pA.x + pB.x) / 2} y2={(pA.y + pB.y) / 2} stroke="#FFFFFF" strokeDasharray="3,3" opacity="0.3" />

                {/* Centroid G */}
                <line x1={pO.x} y1={pO.y} x2={pP.x} y2={pP.y} stroke="#F59E0B" strokeWidth="3" markerEnd="url(#sf-amber)" />
                <circle cx={pP.x} cy={pP.y} r="5" fill="#F59E0B" />
                <text x={pP.x + 8} y={pP.y + 4} fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  G(a&#8407;+b&#8407;+c&#8407;)/3
                </text>
              </g>
            )}

            {/* Line Segment AB */}
            {divisionType !== 'centroid' && (
              <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.8" />
            )}

            {/* External division extended line */}
            {divisionType === 'external' && !isUndefinedExternal && (
              <line
                x1={m > n ? pB.x : pA.x}
                y1={m > n ? pB.y : pA.y}
                x2={pP.x}
                y2={pP.y}
                stroke="#EC4899"
                strokeWidth="2"
                strokeDasharray="4,3"
              />
            )}

            {/* Dividing Point P & Position Vector OP */}
            {divisionType !== 'centroid' && !isUndefinedExternal && (
              <g>
                <line x1={pO.x} y1={pO.y} x2={pP.x} y2={pP.y} stroke="#F59E0B" strokeWidth="3" markerEnd="url(#sf-amber)" />
                <circle cx={pP.x} cy={pP.y} r="5" fill="#F59E0B" />
                <text x={pP.x - 4} y={pP.y - 10} fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  P(r&#8407;)
                </text>
              </g>
            )}

            {/* Endpoints A and B */}
            <circle cx={pA.x} cy={pA.y} r="4" fill="#06B6D4" />
            <text x={pA.x - 14} y={pA.y + 14} fill="#06B6D4" fontSize="10" fontWeight="bold" fontFamily="monospace">A(a&#8407;)</text>

            <circle cx={pB.x} cy={pB.y} r="4" fill="#06B6D4" />
            <text x={pB.x + 8} y={pB.y - 4} fill="#06B6D4" fontSize="10" fontWeight="bold" fontFamily="monospace">B(b&#8407;)</text>

            {/* Origin O */}
            <circle cx={pO.x} cy={pO.y} r="4" fill="#FFFFFF" />
            <text x={pO.x - 14} y={pO.y + 14} fill="#94A3B8" fontSize="10" fontFamily="monospace">O</text>
          </svg>
          <div className="flex items-center gap-3 text-[10px] font-mono mt-1 text-white/60">
            <span className="text-cyan-400">● <InlineMath math="\vec{a}, \vec{b}" /></span>
            <span className="text-amber-400">● Dividing Point <InlineMath math="\vec{p}" /></span>
            <span className="text-white/80">Segment <InlineMath math="AB" /></span>
          </div>
        </div>

        {/* Mathematical Readout */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Formula Breakdown &amp; Opposite Weighting
            </span>

            {divisionType === 'internal' && (
              <div className="space-y-2 font-mono text-[11px]">
                <div className="p-2 bg-white/5 rounded border border-white/5 text-amber-300">
                  <InlineMath math="\vec{r} = \frac{m\vec{b} + n\vec{a}}{m + n}" />
                </div>
                <div className="text-white/70 text-[10px]">
                  Applied: <InlineMath math={`\\vec{r} = \\frac{${m}\\vec{b} + ${n}\\vec{a}}{${m + n}}`} />
                </div>
                <div className="flex justify-between border-t border-white/5 pt-1.5 text-white/80">
                  <span>Coordinates of P:</span>
                  <span className="text-amber-400 font-bold">({px.toFixed(2)}, {py.toFixed(2)})</span>
                </div>
              </div>
            )}

            {divisionType === 'external' && (
              <div className="space-y-2 font-mono text-[11px]">
                <div className="p-2 bg-white/5 rounded border border-white/5 text-pink-300">
                  <InlineMath math="\vec{r} = \frac{m\vec{b} - n\vec{a}}{m - n} \quad (m \neq n)" />
                </div>
                {isUndefinedExternal ? (
                  <p className="text-rose-400 text-[10px]">
                    Division ratio m:n = 1:1 is undefined for external division (division by zero, point at infinity).
                  </p>
                ) : (
                  <>
                    <div className="text-white/70 text-[10px]">
                      Applied: <InlineMath math={`\\vec{r} = \\frac{${m}\\vec{b} - ${n}\\vec{a}}{${m - n}}`} />
                    </div>
                    <div className="flex justify-between border-t border-white/5 pt-1.5 text-white/80">
                      <span>Coordinates of P:</span>
                      <span className="text-pink-400 font-bold">({px.toFixed(2)}, {py.toFixed(2)})</span>
                    </div>
                  </>
                )}
              </div>
            )}

            {divisionType === 'centroid' && (
              <div className="space-y-2 font-mono text-[11px]">
                <div className="p-2 bg-white/5 rounded border border-white/5 text-emerald-300">
                  <InlineMath math="\vec{g} = \frac{\vec{a} + \vec{b} + \vec{c}}{3}" />
                </div>
                <p className="text-white/70 text-[10px] leading-relaxed">
                  Centroid divides every median in the ratio <InlineMath math="2:1" /> from vertex to opposite midpoint.
                </p>
                <div className="flex justify-between border-t border-white/5 pt-1.5 text-white/80">
                  <span>Coordinates of G:</span>
                  <span className="text-emerald-400 font-bold">({px.toFixed(2)}, {py.toFixed(2)})</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-2.5 bg-amber-950/20 rounded-xl border border-amber-800/40 text-xs text-amber-200/90 leading-relaxed">
            <span className="font-bold text-amber-300 font-mono block mb-0.5">IISER Critical Mnemonic:</span>
            Notice that <InlineMath math="m" /> (the ratio segment from <InlineMath math="A" />) multiplies vector <InlineMath math="\vec{b}" />, while <InlineMath math="n" /> (the segment from <InlineMath math="B" />) multiplies vector <InlineMath math="\vec{a}" />.
            Swapping the endpoints is the most common exam blunder!
          </div>
        </div>
      </div>
    </div>
  );
};
