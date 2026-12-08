'use client';

import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Sparkles, RefreshCw, Layers, Compass, ArrowRight } from 'lucide-react';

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
// 1. Vector 3D Coordinate & Direction Cosines Visualizer
// -----------------------------------------------------------------------------
export function Vector3DCoordinateVisualizer() {
  const [x, setX] = useState<number>(3);
  const [y, setY] = useState<number>(4);
  const [z, setZ] = useState<number>(5);

  const magnitude = Math.sqrt(x * x + y * y + z * z);
  const l = magnitude > 0 ? (x / magnitude).toFixed(3) : '0';
  const m = magnitude > 0 ? (y / magnitude).toFixed(3) : '0';
  const n = magnitude > 0 ? (z / magnitude).toFixed(3) : '0';

  // Isometric projection coordinates for SVG
  const originX = 160;
  const originY = 160;
  // Basis vectors for isometric 3D projection
  // x-axis: 210 deg, y-axis: 330 deg, z-axis: 90 deg (upwards)
  const scale = 16;
  const px = originX - x * scale * 0.866 + y * scale * 0.866;
  const py = originY + x * scale * 0.5 + y * scale * 0.5 - z * scale;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Compass className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              3D Vector Components &amp; Direction Cosines Simulator
            </h4>
            <p className="text-[11px] text-white/50">
              Interactive Cartesian spatial frame: <InlineMath math="\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}" />
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setX(3);
            setY(4);
            setZ(5);
          }}
          className="p-1 rounded-lg text-white/40 hover:text-white bg-white/5"
          title="Reset"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* Isometric SVG Canvas */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="320" height="260" viewBox="0 0 320 260" className="overflow-visible">
            {/* Coordinate Axes */}
            {/* X-axis (down-left) */}
            <line
              x1={originX}
              y1={originY}
              x2={originX - 100 * 0.866}
              y2={originY + 100 * 0.5}
              stroke="#64748B"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
            <text x={originX - 105 * 0.866} y={originY + 105 * 0.5} fill="#94A3B8" fontSize="10" fontFamily="monospace">
              +X (i)
            </text>

            {/* Y-axis (down-right) */}
            <line
              x1={originX}
              y1={originY}
              x2={originX + 100 * 0.866}
              y2={originY + 100 * 0.5}
              stroke="#64748B"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
            <text x={originX + 105 * 0.866} y={originY + 105 * 0.5} fill="#94A3B8" fontSize="10" fontFamily="monospace">
              +Y (j)
            </text>

            {/* Z-axis (upwards) */}
            <line
              x1={originX}
              y1={originY}
              x2={originX}
              y2={originY - 110}
              stroke="#64748B"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
            <text x={originX + 5} y={originY - 115} fill="#94A3B8" fontSize="10" fontFamily="monospace">
              +Z (k)
            </text>

            {/* Origin node */}
            <circle cx={originX} cy={originY} r="3" fill="#FFFFFF" />
            <text x={originX - 12} y={originY + 14} fill="#FFFFFF" fontSize="10" fontFamily="monospace">
              O
            </text>

            {/* 3D Box shadow projection on XY plane */}
            <line
              x1={originX}
              y1={originY}
              x2={originX - x * scale * 0.866}
              y2={originY + x * scale * 0.5}
              stroke="#06B6D4"
              strokeWidth="1"
              strokeOpacity="0.4"
            />
            <line
              x1={originX - x * scale * 0.866}
              y1={originY + x * scale * 0.5}
              x2={originX - x * scale * 0.866 + y * scale * 0.866}
              y2={originY + x * scale * 0.5 + y * scale * 0.5}
              stroke="#06B6D4"
              strokeWidth="1"
              strokeOpacity="0.4"
            />
            {/* Vertical drop from P to XY plane */}
            <line
              x1={originX - x * scale * 0.866 + y * scale * 0.866}
              y1={originY + x * scale * 0.5 + y * scale * 0.5}
              x2={px}
              y2={py}
              stroke="#06B6D4"
              strokeWidth="1.5"
              strokeDasharray="2,2"
              strokeOpacity="0.7"
            />

            {/* Position Vector Arrow */}
            <line
              x1={originX}
              y1={originY}
              x2={px}
              y2={py}
              stroke="#38BDF8"
              strokeWidth="3"
            />
            <circle cx={px} cy={py} r="5" fill="#38BDF8" className="animate-pulse" />
            <text x={px + 8} y={py - 4} fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">
              P({x}, {y}, {z})
            </text>
          </svg>
        </div>

        {/* Sliders & Numerical Analytics */}
        <div className="space-y-3.5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>X-Component (i):</span>
              <span className="font-mono text-cyan-300 font-bold">{x}</span>
            </div>
            <input
              type="range"
              min="-6"
              max="6"
              step="1"
              value={x}
              onChange={(e) => setX(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Y-Component (j):</span>
              <span className="font-mono text-cyan-300 font-bold">{y}</span>
            </div>
            <input
              type="range"
              min="-6"
              max="6"
              step="1"
              value={y}
              onChange={(e) => setY(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Z-Component (k):</span>
              <span className="font-mono text-cyan-300 font-bold">{z}</span>
            </div>
            <input
              type="range"
              min="0"
              max="8"
              step="1"
              value={z}
              onChange={(e) => setZ(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Quantitative Display Card */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <div className="flex justify-between items-center text-white/80">
              <span className="text-[11px] font-mono">Magnitude |r|:</span>
              <span className="font-mono font-bold text-cyan-300">
                √({x}² + {y}² + {z}²) = {magnitude.toFixed(3)}
              </span>
            </div>
            <div className="flex justify-between items-center text-white/80">
              <span className="text-[11px] font-mono">Unit Vector r̂:</span>
              <span className="font-mono text-[11px] text-purple-300">
                ({l})î + ({m})ĵ + ({n})k̂
              </span>
            </div>
            <div className="pt-1 border-t border-white/10 flex justify-between text-[11px] text-amber-300">
              <span>Direction Cosines (l, m, n):</span>
              <span className="font-mono font-bold">
                l² + m² + n² = 1.000
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 2. Dot Product & Angle Visualizer
// -----------------------------------------------------------------------------
export function DotProductAngleVisualizer() {
  const [magA, setMagA] = useState<number>(4);
  const [magB, setMagB] = useState<number>(5);
  const [angleDeg, setAngleDeg] = useState<number>(60);

  const angleRad = (angleDeg * Math.PI) / 180;
  const dotProduct = magA * magB * Math.cos(angleRad);
  const scalarProj = magA > 0 ? (dotProduct / magA).toFixed(2) : '0';

  const originX = 140;
  const originY = 170;
  const scale = 22;

  // Vector A lies along the horizontal positive x axis
  const ax = originX + magA * scale;
  const ay = originY;

  // Vector B rotated by angleDeg counterclockwise
  const bx = originX + magB * scale * Math.cos(angleRad);
  const by = originY - magB * scale * Math.sin(angleRad);

  // Projection foot on vector A's line
  const projX = originX + (dotProduct / magA) * scale;
  const projY = originY;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Layers className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Dot Product &amp; Orthogonality Geometric Simulator
            </h4>
            <p className="text-[11px] text-white/50">
              Formula: <InlineMath math="\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* SVG Drawing Canvas */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="280" height="230" viewBox="0 0 280 230" className="overflow-visible">
            {/* Extended horizontal line for projection */}
            <line
              x1={originX - 60}
              y1={originY}
              x2={originX + 130}
              y2={originY}
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="4,4"
            />

            {/* Projection line from B to vector A */}
            <line
              x1={bx}
              y1={by}
              x2={projX}
              y2={projY}
              stroke="#F59E0B"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
            {/* Projection vector highlight along line */}
            <line
              x1={originX}
              y1={originY}
              x2={projX}
              y2={projY}
              stroke="#F59E0B"
              strokeWidth="4"
              strokeOpacity="0.7"
            />

            {/* Angle arc */}
            <path
              d={`M ${originX + 30} ${originY} A 30 30 0 0 0 ${
                originX + 30 * Math.cos(angleRad)
              } ${originY - 30 * Math.sin(angleRad)}`}
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2"
            />
            <text
              x={originX + 36 * Math.cos(angleRad / 2)}
              y={originY - 36 * Math.sin(angleRad / 2)}
              fill="#06B6D4"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="bold"
            >
              {angleDeg}°
            </text>

            {/* Vector A (cyan) */}
            <line
              x1={originX}
              y1={originY}
              x2={ax}
              y2={ay}
              stroke="#06B6D4"
              strokeWidth="3.5"
            />
            <circle cx={ax} cy={ay} r="4" fill="#06B6D4" />
            <text x={ax + 6} y={ay + 4} fill="#06B6D4" fontSize="12" fontWeight="bold">
              a⃗ ({magA})
            </text>

            {/* Vector B (purple) */}
            <line
              x1={originX}
              y1={originY}
              x2={bx}
              y2={by}
              stroke="#A855F7"
              strokeWidth="3.5"
            />
            <circle cx={bx} cy={by} r="4" fill="#A855F7" />
            <text x={bx + 6} y={by - 4} fill="#A855F7" fontSize="12" fontWeight="bold">
              b⃗ ({magB})
            </text>

            {/* Origin dot */}
            <circle cx={originX} cy={originY} r="4" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Interactive Controls & Analytics */}
        <div className="space-y-3.5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Angle θ between Vectors:</span>
              <span className="font-mono text-cyan-300 font-bold">{angleDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              step="5"
              value={angleDeg}
              onChange={(e) => setAngleDeg(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Magnitude |a⃗|:</span>
              <span className="font-mono text-cyan-300 font-bold">{magA}</span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={magA}
              onChange={(e) => setMagA(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Magnitude |b⃗|:</span>
              <span className="font-mono text-purple-300 font-bold">{magB}</span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={magB}
              onChange={(e) => setMagB(parseInt(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>

          {/* Qualitative Status Badge */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-white/60">Scalar Product Value:</span>
              <span
                className={`font-mono font-bold text-sm ${
                  dotProduct > 0.01
                    ? 'text-emerald-400'
                    : Math.abs(dotProduct) <= 0.01
                    ? 'text-cyan-400'
                    : 'text-red-400'
                }`}
              >
                a⃗ · b⃗ = {dotProduct.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center text-[11px] text-white/70">
              <span>Scalar Projection of b⃗ on a⃗:</span>
              <span className="font-mono text-amber-300 font-bold">{scalarProj}</span>
            </div>
            <div className="pt-1 border-t border-white/10 text-[11px]">
              {angleDeg === 90 ? (
                <span className="text-cyan-300 font-bold">
                  ★ Orthogonal Condition: cos(90°) = 0 ⟹ a⃗ ⊥ b⃗
                </span>
              ) : angleDeg < 90 ? (
                <span className="text-emerald-300">
                  Acute Angle: cos θ &gt; 0 ⟹ Positive Work / Proj
                </span>
              ) : (
                <span className="text-red-300">
                  Obtuse Angle: cos θ &lt; 0 ⟹ Negative Dot Product
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 3. Cross Product & Right-Hand Rule Visualizer
// -----------------------------------------------------------------------------
export function CrossProductRightHandVisualizer() {
  const [angleDeg, setAngleDeg] = useState<number>(45);
  const [magA, setMagA] = useState<number>(4);
  const [magB, setMagB] = useState<number>(4);

  const angleRad = (angleDeg * Math.PI) / 180;
  const crossMagnitude = magA * magB * Math.sin(angleRad);
  const parallelogramArea = crossMagnitude;

  const originX = 120;
  const originY = 170;
  const scale = 20;

  // 2.5D pseudo-isometric skewing
  const ax = originX + magA * scale;
  const ay = originY;

  const bx = originX + magB * scale * Math.cos(angleRad) * 0.8;
  const by = originY - magB * scale * Math.sin(angleRad) * 0.7;

  // 4th vertex of parallelogram
  const cx = ax + magB * scale * Math.cos(angleRad) * 0.8;
  const cy = ay - magB * scale * Math.sin(angleRad) * 0.7;

  // Normal vector arrow (a x b) perpendicular upwards
  const normalLen = Math.min(100, Math.max(15, crossMagnitude * 6));
  const nx = originX;
  const ny = originY - normalLen;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Cross Product, Normal Vector &amp; Parallelogram Area
            </h4>
            <p className="text-[11px] text-white/50">
              Formula: <InlineMath math="\vec{a} \times \vec{b} = |\vec{a}||\vec{b}|\sin\theta\,\hat{n}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* SVG Drawing Canvas */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="280" height="230" viewBox="0 0 280 230" className="overflow-visible">
            {/* Shaded Parallelogram */}
            <polygon
              points={`${originX},${originY} ${ax},${ay} ${cx},${cy} ${bx},${by}`}
              fill="#A855F7"
              fillOpacity="0.15"
              stroke="#A855F7"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />

            {/* Vector A (cyan) */}
            <line
              x1={originX}
              y1={originY}
              x2={ax}
              y2={ay}
              stroke="#06B6D4"
              strokeWidth="3.5"
            />
            <circle cx={ax} cy={ay} r="3" fill="#06B6D4" />
            <text x={ax + 6} y={ay + 4} fill="#06B6D4" fontSize="11" fontWeight="bold">
              a⃗
            </text>

            {/* Vector B (purple) */}
            <line
              x1={originX}
              y1={originY}
              x2={bx}
              y2={by}
              stroke="#A855F7"
              strokeWidth="3.5"
            />
            <circle cx={bx} cy={by} r="3" fill="#A855F7" />
            <text x={bx - 12} y={by - 6} fill="#A855F7" fontSize="11" fontWeight="bold">
              b⃗
            </text>

            {/* Normal Vector Arrow: a x b (magenta/pink) */}
            <line
              x1={originX}
              y1={originY}
              x2={nx}
              y2={ny}
              stroke="#EC4899"
              strokeWidth="4"
            />
            <circle cx={nx} cy={ny} r="4" fill="#EC4899" className="animate-pulse" />
            <text x={nx + 6} y={ny + 2} fill="#EC4899" fontSize="11" fontWeight="bold" fontFamily="monospace">
              n̂ (a⃗ × b⃗)
            </text>

            {/* Right hand thumb indicator */}
            <text
              x={originX + 15}
              y={originY - normalLen / 2}
              fill="#F472B6"
              fontSize="9"
              fontFamily="monospace"
            >
              Right-Hand Thumb ⇑
            </text>

            {/* Origin node */}
            <circle cx={originX} cy={originY} r="4" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Controls & Metrics */}
        <div className="space-y-3.5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Angle θ between Vectors:</span>
              <span className="font-mono text-cyan-300 font-bold">{angleDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              step="5"
              value={angleDeg}
              onChange={(e) => setAngleDeg(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Magnitude |a⃗|:</span>
              <span className="font-mono text-cyan-300 font-bold">{magA}</span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={magA}
              onChange={(e) => setMagA(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Magnitude |b⃗|:</span>
              <span className="font-mono text-purple-300 font-bold">{magB}</span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={magB}
              onChange={(e) => setMagB(parseInt(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>

          {/* Analytics Box */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <div className="flex justify-between items-center text-white/80">
              <span className="text-white/60">Cross Product Magnitude:</span>
              <span className="font-mono font-bold text-pink-400">
                |a⃗ × b⃗| = {crossMagnitude.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center text-white/80 text-[11px]">
              <span>Parallelogram Area:</span>
              <span className="font-mono text-purple-300 font-bold">{parallelogramArea.toFixed(2)} sq. units</span>
            </div>
            <div className="flex justify-between items-center text-white/80 text-[11px]">
              <span>Triangle Area (½|a⃗ × b⃗|):</span>
              <span className="font-mono text-cyan-300 font-bold">{(parallelogramArea / 2).toFixed(2)} sq. units</span>
            </div>
            <div className="pt-1 border-t border-white/10 text-[11px] text-amber-300">
              {angleDeg === 0 || angleDeg === 180 ? (
                <span className="font-bold">Collinear: a⃗ ∥ b⃗ ⟹ a⃗ × b⃗ = 0⃗</span>
              ) : (
                <span>Anticommutative: b⃗ × a⃗ = -(a⃗ × b⃗)</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 4. Section Formula (Internal & External Division) Visualizer
// -----------------------------------------------------------------------------
export function SectionFormulaVisualizer() {
  const [ratioM, setRatioM] = useState<number>(2);
  const [ratioN, setRatioN] = useState<number>(1);
  const [isExternal, setIsExternal] = useState<boolean>(false);

  const ax = 50;
  const bx = 220;
  const y = 80;

  // Calculate position of P
  // Internal: r = (m*b + n*a)/(m + n)
  // External: r = (m*b - n*a)/(m - n) (assuming m != n)
  let px = 0;
  if (!isExternal) {
    px = (ratioM * bx + ratioN * ax) / (ratioM + ratioN);
  } else {
    if (ratioM !== ratioN) {
      px = (ratioM * bx - ratioN * ax) / (ratioM - ratioN);
    } else {
      px = 280; // asymptotic
    }
  }

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Compass className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Section Formula &amp; Division of Line Segments
            </h4>
            <p className="text-[11px] text-white/50">
              Position vector of point P dividing AB in ratio <InlineMath math="m : n" />
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-[#080C1F] p-1 rounded-lg border border-white/10 text-xs">
          <button
            onClick={() => setIsExternal(false)}
            className={`px-2.5 py-1 rounded cursor-pointer transition ${
              !isExternal ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Internal
          </button>
          <button
            onClick={() => setIsExternal(true)}
            className={`px-2.5 py-1 rounded cursor-pointer transition ${
              isExternal ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            External
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* SVG Drawing Canvas */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="290" height="160" viewBox="0 0 290 160" className="overflow-visible">
            {/* Extended Line */}
            <line
              x1="20"
              y1={y}
              x2="270"
              y2={y}
              stroke="#334155"
              strokeWidth="2"
              strokeDasharray="4,4"
            />

            {/* Segment AB */}
            <line
              x1={ax}
              y1={y}
              x2={bx}
              y2={y}
              stroke="#06B6D4"
              strokeWidth="4"
            />

            {/* Point A */}
            <circle cx={ax} cy={y} r="5" fill="#06B6D4" />
            <text x={ax - 6} y={y - 12} fill="#06B6D4" fontSize="12" fontWeight="bold">
              A(a⃗)
            </text>

            {/* Point B */}
            <circle cx={bx} cy={y} r="5" fill="#06B6D4" />
            <text x={bx - 6} y={y - 12} fill="#06B6D4" fontSize="12" fontWeight="bold">
              B(b⃗)
            </text>

            {/* Point P */}
            {px >= 10 && px <= 280 && (
              <>
                <line
                  x1={ax}
                  y1={y + 18}
                  x2={px}
                  y2={y + 18}
                  stroke="#F59E0B"
                  strokeWidth="2"
                />
                <text x={(ax + px) / 2 - 8} y={y + 32} fill="#F59E0B" fontSize="10" fontFamily="monospace">
                  m ({ratioM})
                </text>

                <circle cx={px} cy={y} r="6" fill="#F59E0B" className="animate-pulse" />
                <text x={px - 8} y={y - 12} fill="#F59E0B" fontSize="12" fontWeight="bold">
                  P(r⃗)
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Controls & Equation Formula */}
        <div className="space-y-3.5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Ratio m:</span>
              <span className="font-mono text-amber-300 font-bold">{ratioM}</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={ratioM}
              onChange={(e) => setRatioM(parseInt(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Ratio n:</span>
              <span className="font-mono text-amber-300 font-bold">{ratioN}</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={ratioN}
              onChange={(e) => setRatioN(parseInt(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
            <span className="text-[10px] font-mono text-white/50 uppercase">
              Resultant Position Vector Equation:
            </span>
            <div className="text-amber-200 text-xs py-1">
              {!isExternal ? (
                <InlineMath math={`\\vec{r} = \\frac{${ratioM}\\vec{b} + ${ratioN}\\vec{a}}{${ratioM + ratioN}}`} />
              ) : ratioM !== ratioN ? (
                <InlineMath math={`\\vec{r} = \\frac{${ratioM}\\vec{b} - ${ratioN}\\vec{a}}{${ratioM - ratioN}}`} />
              ) : (
                <span className="text-red-400">Undefined when m = n (parallel rays)</span>
              )}
            </div>
            <p className="text-[10px] text-white/40">
              {!isExternal
                ? 'Internal division: P lies strictly between A and B on segment AB.'
                : 'External division: P lies on extension of line AB outside segment AB.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
