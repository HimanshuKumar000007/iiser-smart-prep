'use client';

import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Sparkles, RefreshCw, Layers, Compass, ArrowRight, Grid, AlertTriangle } from 'lucide-react';

export function InlineMath({ math }: { math: string }) {
  const html = katex.renderToString(math, {
    throwOnError: false,
    displayMode: false
  });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathExpression({ equation }: { equation: string }) {
  const html = katex.renderToString(equation, {
    throwOnError: false,
    displayMode: true
  });
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

// -----------------------------------------------------------------------------
// 1. Point-to-Line Perpendicular Distance Visualizer
// -----------------------------------------------------------------------------
export function LineSlopeDistanceVisualizer() {
  const [px, setPx] = useState(2);
  const [py, setPy] = useState(4);
  const [lineA, setLineA] = useState(3);
  const [lineB, setLineB] = useState(4);
  const [lineC, setLineC] = useState(-12); // Line: 3x + 4y - 12 = 0

  const numerator = Math.abs(lineA * px + lineB * py + lineC);
  const denominator = Math.sqrt(lineA * lineA + lineB * lineB);
  const distance = denominator > 0 ? (numerator / denominator).toFixed(2) : '0';

  // Foot of perpendicular
  // x_foot = px - A*(A*px + B*py + C)/(A^2 + B^2)
  const factor = (lineA * px + lineB * py + lineC) / (lineA * lineA + lineB * lineB);
  const footX = px - lineA * factor;
  const footY = py - lineB * factor;

  const originX = 140;
  const originY = 140;
  const scale = 20;

  // Screen coords of Point P
  const spx = originX + px * scale;
  const spy = originY - py * scale;

  // Screen coords of Foot F
  const sfx = originX + footX * scale;
  const sfy = originY - footY * scale;

  // Two endpoints of the line across canvas
  // When x = -5, y = (-C - A*x)/B
  const lx1 = -6;
  const ly1 = lineB !== 0 ? (-lineC - lineA * lx1) / lineB : 0;
  const lx2 = 8;
  const ly2 = lineB !== 0 ? (-lineC - lineA * lx2) / lineB : 0;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Compass className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Perpendicular Distance from Point to Straight Line
            </h4>
            <p className="text-[11px] text-white/50">
              Formula: <InlineMath math="d = \frac{|Ax_1 + By_1 + C|}{\sqrt{A^2 + B^2}}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* SVG Coordinate Grid */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="280" height="260" viewBox="0 0 280 260" className="overflow-visible">
            {/* Grid lines */}
            <line x1="20" y1={originY} x2="260" y2={originY} stroke="#334155" strokeWidth="1" />
            <line x1={originX} y1="20" x2={originX} y2="240" stroke="#334155" strokeWidth="1" />

            {/* Straight line Ax + By + C = 0 */}
            <line
              x1={originX + lx1 * scale}
              y1={originY - ly1 * scale}
              x2={originX + lx2 * scale}
              y2={originY - ly2 * scale}
              stroke="#06B6D4"
              strokeWidth="2.5"
            />
            <text x="20" y="35" fill="#06B6D4" fontSize="10" fontFamily="monospace">
              {lineA}x + {lineB}y + ({lineC}) = 0
            </text>

            {/* Perpendicular drop line */}
            <line
              x1={spx}
              y1={spy}
              x2={sfx}
              y2={sfy}
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="3,3"
            />

            {/* Foot of perpendicular */}
            <circle cx={sfx} cy={sfy} r="3" fill="#F59E0B" />
            <text x={sfx + 5} y={sfy + 12} fill="#F59E0B" fontSize="9" fontFamily="monospace">
              F({footX.toFixed(1)}, {footY.toFixed(1)})
            </text>

            {/* Point P */}
            <circle cx={spx} cy={spy} r="5" fill="#EC4899" className="animate-pulse" />
            <text x={spx + 6} y={spy - 4} fill="#EC4899" fontSize="11" fontWeight="bold" fontFamily="monospace">
              P({px}, {py})
            </text>
          </svg>
        </div>

        {/* Sliders & Math Calculations */}
        <div className="space-y-3 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Point X-Coordinate (x₁):</span>
              <span className="font-mono text-cyan-300 font-bold">{px}</span>
            </div>
            <input
              type="range"
              min="-4"
              max="6"
              step="1"
              value={px}
              onChange={(e) => setPx(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Point Y-Coordinate (y₁):</span>
              <span className="font-mono text-cyan-300 font-bold">{py}</span>
            </div>
            <input
              type="range"
              min="-3"
              max="7"
              step="1"
              value={py}
              onChange={(e) => setPy(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <div className="flex justify-between items-center text-white/80">
              <span className="text-[11px] font-mono text-white/50">Numerator |Ax₁ + By₁ + C|:</span>
              <span className="font-mono text-amber-300 font-bold">
                |{lineA}({px}) + {lineB}({py}) + ({lineC})| = {numerator}
              </span>
            </div>
            <div className="flex justify-between items-center text-white/80">
              <span className="text-[11px] font-mono text-white/50">Denominator √(A² + B²):</span>
              <span className="font-mono text-cyan-300 font-bold">
                √({lineA}² + {lineB}²) = {denominator.toFixed(1)}
              </span>
            </div>
            <div className="pt-1.5 border-t border-white/10 flex justify-between items-center font-bold text-sm">
              <span className="text-white/70">Perpendicular Distance:</span>
              <span className="font-mono text-emerald-400">d = {distance} units</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 2. Conic Sections & Eccentricity Morphing Visualizer
// -----------------------------------------------------------------------------
export function ConicEccentricityVisualizer() {
  const [eccentricity, setEccentricity] = useState<number>(0.7);

  let conicType = 'Ellipse';
  let badgeColor = 'text-purple-300 bg-purple-500/10 border-purple-500/30';
  let desc = 'Closed bounded oval: PF/PD = e < 1 with two internal foci.';

  if (eccentricity === 0) {
    conicType = 'Circle';
    badgeColor = 'text-cyan-300 bg-cyan-500/10 border-cyan-500/30';
    desc = 'Special ellipse with zero eccentricity (e = 0), foci merge at center.';
  } else if (eccentricity > 0 && eccentricity < 1) {
    conicType = 'Ellipse';
    badgeColor = 'text-purple-300 bg-purple-500/10 border-purple-500/30';
    desc = 'Closed symmetric curve: sum of focal distances PF₁ + PF₂ = 2a.';
  } else if (eccentricity === 1) {
    conicType = 'Parabola';
    badgeColor = 'text-amber-300 bg-amber-500/10 border-amber-500/30';
    desc = 'Open parabolic curve (e = 1): every point is equidistant from Focus and Directrix (PF = PD).';
  } else {
    conicType = 'Hyperbola';
    badgeColor = 'text-pink-300 bg-pink-500/10 border-pink-500/30';
    desc = 'Two unbounded branches (e > 1): difference of focal distances |PF₁ - PF₂| = 2a with asymptotes.';
  }

  const cx = 140;
  const cy = 130;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Unified Focus-Directrix Conic Section Simulator
            </h4>
            <p className="text-[11px] text-white/50">
              Definition: <InlineMath math="\frac{PF}{PD} = e \quad (\text{Eccentricity})" />
            </p>
          </div>
        </div>

        <span className={`px-2.5 py-1 rounded-lg border font-mono font-bold text-xs ${badgeColor}`}>
          {conicType} (e = {eccentricity.toFixed(2)})
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* SVG Drawing of Conic Shape */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="280" height="220" viewBox="0 0 280 220" className="overflow-visible">
            {/* Coordinate grid */}
            <line x1="20" y1={cy} x2="260" y2={cy} stroke="#334155" strokeWidth="1" />
            <line x1={cx} y1="20" x2={cx} y2="200" stroke="#334155" strokeWidth="1" />

            {/* Directrix line */}
            <line x1="60" y1="20" x2="60" y2="200" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4,4" />
            <text x="64" y="32" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              Directrix L
            </text>

            {/* Focus point F */}
            <circle cx={cx} cy={cy} r="4" fill="#38BDF8" />
            <text x={cx + 6} y={cy - 6} fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="bold">
              Focus (S)
            </text>

            {/* Render curve depending on eccentricity */}
            {eccentricity === 0 && (
              <circle cx={cx} cy={cy} r="60" fill="none" stroke="#06B6D4" strokeWidth="3" />
            )}
            {eccentricity > 0 && eccentricity < 1 && (
              <ellipse
                cx={cx}
                cy={cy}
                rx={75}
                ry={75 * Math.sqrt(Math.max(0.1, 1 - eccentricity * eccentricity))}
                fill="none"
                stroke="#A855F7"
                strokeWidth="3"
              />
            )}
            {eccentricity === 1 && (
              <path
                d={`M 240 ${cy - 85} Q 85 ${cy} 240 ${cy + 85}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3"
              />
            )}
            {eccentricity > 1 && (
              <>
                <path
                  d={`M 250 ${cy - 80} Q 180 ${cy} 250 ${cy + 80}`}
                  fill="none"
                  stroke="#EC4899"
                  strokeWidth="3"
                />
                <path
                  d={`M 30 ${cy - 80} Q 100 ${cy} 30 ${cy + 80}`}
                  fill="none"
                  stroke="#EC4899"
                  strokeWidth="3"
                />
              </>
            )}
          </svg>
        </div>

        {/* Eccentricity Slider & Conic Classification */}
        <div className="space-y-3.5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Eccentricity (e):</span>
              <span className="font-mono text-cyan-300 font-bold">{eccentricity.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="2"
              step="0.05"
              value={eccentricity}
              onChange={(e) => setEccentricity(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-4 gap-1.5 text-center text-[10px] font-mono">
            <button
              onClick={() => setEccentricity(0)}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              Circle (e=0)
            </button>
            <button
              onClick={() => setEccentricity(0.6)}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              Ellipse (e&lt;1)
            </button>
            <button
              onClick={() => setEccentricity(1)}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              Parabola (e=1)
            </button>
            <button
              onClick={() => setEccentricity(1.5)}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              Hyperbola (e&gt;1)
            </button>
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
            <span className="text-white/80 font-bold font-heading block">{conicType} Geometry:</span>
            <p className="text-white/60 leading-relaxed text-[11px]">{desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 3. Circle General & Standard Form Visualizer
// -----------------------------------------------------------------------------
export function CircleGeneralFormVisualizer() {
  const [h, setH] = useState(2);
  const [k, setK] = useState(1);
  const [r, setR] = useState(4);

  // General equation: x^2 + y^2 + 2gx + 2fy + c = 0
  // where g = -h, f = -k, c = h^2 + k^2 - r^2
  const g = -h;
  const f = -k;
  const c = h * h + k * k - r * r;

  const originX = 140;
  const originY = 130;
  const scale = 16;

  const scx = originX + h * scale;
  const scy = originY - k * scale;
  const sr = r * scale;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Compass className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Circle — Standard &amp; General Second-Degree Equations
            </h4>
            <p className="text-[11px] text-white/50">
              Center: <InlineMath math="(-g, -f)" />, Radius: <InlineMath math="r = \sqrt{g^2 + f^2 - c}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* SVG Drawing of Circle */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="280" height="220" viewBox="0 0 280 220" className="overflow-visible">
            {/* Grid Axes */}
            <line x1="20" y1={originY} x2="260" y2={originY} stroke="#334155" strokeWidth="1" />
            <line x1={originX} y1="20" x2={originX} y2="200" stroke="#334155" strokeWidth="1" />

            {/* Circle */}
            <circle cx={scx} cy={scy} r={sr} fill="#06B6D4" fillOpacity="0.1" stroke="#06B6D4" strokeWidth="2.5" />

            {/* Center */}
            <circle cx={scx} cy={scy} r="4" fill="#F59E0B" />
            <text x={scx + 6} y={scy - 6} fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold">
              C({h}, {k})
            </text>

            {/* Radius line */}
            <line x1={scx} y1={scy} x2={scx + sr} y2={scy} stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3,3" />
            <text x={scx + sr / 2 - 8} y={scy - 6} fill="#F59E0B" fontSize="10" fontFamily="monospace">
              r = {r}
            </text>
          </svg>
        </div>

        {/* Sliders & Math Formulations */}
        <div className="space-y-3.5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Center X (h):</span>
              <span className="font-mono text-cyan-300 font-bold">{h}</span>
            </div>
            <input
              type="range"
              min="-4"
              max="4"
              step="1"
              value={h}
              onChange={(e) => setH(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Center Y (k):</span>
              <span className="font-mono text-cyan-300 font-bold">{k}</span>
            </div>
            <input
              type="range"
              min="-3"
              max="3"
              step="1"
              value={k}
              onChange={(e) => setK(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Radius (r):</span>
              <span className="font-mono text-amber-300 font-bold">{r}</span>
            </div>
            <input
              type="range"
              min="2"
              max="6"
              step="1"
              value={r}
              onChange={(e) => setR(parseInt(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1.5 font-mono text-[11px]">
            <div className="text-cyan-300">
              (x - {h})² + (y - {k})² = {r * r}
            </div>
            <div className="text-white/60">
              General: x² + y² {g >= 0 ? `+ ${2 * g}x` : `- ${Math.abs(2 * g)}x`} {f >= 0 ? `+ ${2 * f}y` : `- ${Math.abs(2 * f)}y`} {c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`} = 0
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 4. Focal Distances Property Visualizer (Ellipse & Hyperbola)
// -----------------------------------------------------------------------------
export function FocalDistancesConicVisualizer() {
  const [conic, setConic] = useState<'ellipse' | 'hyperbola'>('ellipse');
  const [a, setA] = useState(5);
  const [b, setB] = useState(3);

  // Focus distance c: for ellipse c = sqrt(a^2 - b^2); for hyperbola c = sqrt(a^2 + b^2)
  const c = conic === 'ellipse' ? Math.sqrt(Math.max(0.1, a * a - b * b)) : Math.sqrt(a * a + b * b);
  const e = c / a;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Focal Distance Invariant Law — Ellipse &amp; Hyperbola
            </h4>
            <p className="text-[11px] text-white/50">
              {conic === 'ellipse' ? (
                <span>Ellipse: <InlineMath math="PF_1 + PF_2 = 2a" /></span>
              ) : (
                <span>Hyperbola: <InlineMath math="|PF_1 - PF_2| = 2a" /></span>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-[#080C1F] p-1 rounded-lg border border-white/10 text-xs">
          <button
            onClick={() => setConic('ellipse')}
            className={`px-2.5 py-1 rounded cursor-pointer transition ${
              conic === 'ellipse' ? 'bg-purple-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Ellipse
          </button>
          <button
            onClick={() => setConic('hyperbola')}
            className={`px-2.5 py-1 rounded cursor-pointer transition ${
              conic === 'hyperbola' ? 'bg-pink-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Hyperbola
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center text-xs">
        {/* Analytics Display Box */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3 font-mono">
          <div className="flex justify-between items-center text-white/80">
            <span>Semi-major axis a:</span>
            <span className="text-cyan-300 font-bold">{a}</span>
          </div>
          <div className="flex justify-between items-center text-white/80">
            <span>Semi-minor axis b:</span>
            <span className="text-purple-300 font-bold">{b}</span>
          </div>
          <div className="flex justify-between items-center text-white/80">
            <span>Focal distance c = ae:</span>
            <span className="text-pink-300 font-bold">{c.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-white/80">
            <span>Eccentricity e:</span>
            <span className="text-emerald-300 font-bold">{e.toFixed(3)}</span>
          </div>
          <div className="pt-2 border-t border-white/10 flex justify-between items-center text-sm font-bold">
            <span className="text-white/60">Constant Focal Sum/Diff:</span>
            <span className="text-amber-400 font-mono">2a = {2 * a} units</span>
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Semi-axis a:</span>
              <span className="font-mono text-cyan-300 font-bold">{a}</span>
            </div>
            <input
              type="range"
              min="4"
              max="8"
              step="1"
              value={a}
              onChange={(e) => setA(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Semi-axis b:</span>
              <span className="font-mono text-purple-300 font-bold">{b}</span>
            </div>
            <input
              type="range"
              min="2"
              max="6"
              step="1"
              value={b}
              onChange={(e) => setB(parseInt(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-[11px] text-white/60">
            {conic === 'ellipse'
              ? 'Reflector property: rays emanating from one focus F₁ reflect off the ellipse into the second focus F₂ (whispering galleries).'
              : 'Asymptotes: lines y = ±(b/a)x approach the hyperbola arbitrarily closely at infinity without intersecting.'}
          </div>
        </div>
      </div>
    </div>
  );
}
