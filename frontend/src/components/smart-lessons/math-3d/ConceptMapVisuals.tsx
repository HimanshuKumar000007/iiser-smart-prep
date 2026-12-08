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
// 1. Octants & 3D Signs Visualizer
// -----------------------------------------------------------------------------
export function OctantSignConventionVisualizer() {
  const [selectedOctant, setSelectedOctant] = useState<number>(1);

  const OCTANTS = [
    { num: 1, name: 'I (X Y Z)', x: '+', y: '+', z: '+', desc: 'Positive octant (front-right-top)' },
    { num: 2, name: 'II (X\' Y Z)', x: '-', y: '+', z: '+', desc: 'Back-right-top' },
    { num: 3, name: 'III (X\' Y\' Z)', x: '-', y: '-', z: '+', desc: 'Back-left-top' },
    { num: 4, name: 'IV (X Y\' Z)', x: '+', y: '-', z: '+', desc: 'Front-left-top' },
    { num: 5, name: 'V (X Y Z\')', x: '+', y: '+', z: '-', desc: 'Positive xy bottom' },
    { num: 6, name: 'VI (X\' Y Z\')', x: '-', y: '+', z: '-', desc: 'Negative x bottom' },
    { num: 7, name: 'VII (X\' Y\' Z\')', x: '-', y: '-', z: '-', desc: 'All negative bottom' },
    { num: 8, name: 'VIII (X Y\' Z\')', x: '+', y: '-', z: '-', desc: 'Negative y bottom' }
  ];

  const current = OCTANTS[selectedOctant - 1];

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Compass className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              3D Octants &amp; Spatial Coordinate Sign Conventions
            </h4>
            <p className="text-[11px] text-white/50">
              Three mutually perpendicular coordinate planes (XY, YZ, ZX) partition ℝ³ into 8 octants.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* Octant Selector Grid */}
        <div className="space-y-2">
          <span className="text-xs font-mono text-cyan-300 font-bold block">
            Select Octant (I through VIII):
          </span>
          <div className="grid grid-cols-4 gap-2">
            {OCTANTS.map((oct) => (
              <button
                key={oct.num}
                onClick={() => setSelectedOctant(oct.num)}
                className={`p-2 rounded-xl border text-center font-mono text-xs transition cursor-pointer ${
                  selectedOctant === oct.num
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold shadow-md'
                    : 'bg-[#080C1F] border-white/10 text-white/70 hover:text-white hover:border-white/20'
                }`}
              >
                <div>Oct {oct.num}</div>
                <div className="text-[10px] text-white/40">({oct.x},{oct.y},{oct.z})</div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Octant Details Card */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3 font-mono text-xs">
          <div className="flex justify-between items-center border-b border-white/10 pb-2">
            <span className="text-white/60">Octant Name:</span>
            <span className="text-cyan-300 font-bold">{current.name}</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-sm font-bold">
            <div className="p-2 rounded bg-black/40 border border-white/10">
              <span className="text-[10px] text-white/40 block">X Sign</span>
              <span className={current.x === '+' ? 'text-emerald-400' : 'text-red-400'}>
                x {current.x === '+' ? '> 0' : '< 0'}
              </span>
            </div>
            <div className="p-2 rounded bg-black/40 border border-white/10">
              <span className="text-[10px] text-white/40 block">Y Sign</span>
              <span className={current.y === '+' ? 'text-emerald-400' : 'text-red-400'}>
                y {current.y === '+' ? '> 0' : '< 0'}
              </span>
            </div>
            <div className="p-2 rounded bg-black/40 border border-white/10">
              <span className="text-[10px] text-white/40 block">Z Sign</span>
              <span className={current.z === '+' ? 'text-emerald-400' : 'text-red-400'}>
                z {current.z === '+' ? '> 0' : '< 0'}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-white/50 leading-relaxed pt-1">
            Spatial location: {current.desc}. The XY plane equation is z = 0; YZ plane is x = 0; ZX plane is y = 0.
          </p>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 2. 3D Line Parametric Equations Visualizer
// -----------------------------------------------------------------------------
export function Line3DParametricVisualizer() {
  const [lambda, setLambda] = useState(2);
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [c, setC] = useState(1);

  const x0 = 1;
  const y0 = 2;
  const z0 = 3;

  const currentX = x0 + lambda * a;
  const currentY = y0 + lambda * b;
  const currentZ = z0 + lambda * c;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Layers className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Vector &amp; Cartesian Parametric Line in Space
            </h4>
            <p className="text-[11px] text-white/50">
              Equation: <InlineMath math="\vec{r} = \vec{a} + \lambda\vec{b} \iff \frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c} = \lambda" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center text-xs">
        {/* Sliders for direction and lambda */}
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Scalar Parameter (λ):</span>
              <span className="font-mono text-cyan-300 font-bold">{lambda}</span>
            </div>
            <input
              type="range"
              min="-4"
              max="5"
              step="1"
              value={lambda}
              onChange={(e) => setLambda(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Direction Ratio a:</span>
              <span className="font-mono text-purple-300 font-bold">{a}</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={a}
              onChange={(e) => setA(parseInt(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Direction Ratio b:</span>
              <span className="font-mono text-purple-300 font-bold">{b}</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={b}
              onChange={(e) => setB(parseInt(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Dynamic Point Calculation Box */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3 font-mono">
          <div className="text-[11px] text-white/50">
            Anchor point: A({x0}, {y0}, {z0}) · Direction vector: b⃗ = {a}î + {b}ĵ + {c}k̂
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1 text-cyan-300 text-xs">
            <div>x = {x0} + ({lambda})({a}) = <strong>{currentX}</strong></div>
            <div>y = {y0} + ({lambda})({b}) = <strong>{currentY}</strong></div>
            <div>z = {z0} + ({lambda})({c}) = <strong>{currentZ}</strong></div>
          </div>

          <div className="pt-2 border-t border-white/10 flex justify-between items-center text-sm font-bold">
            <span className="text-white/60">Current Point P(λ):</span>
            <span className="text-emerald-400 font-mono">({currentX}, {currentY}, {currentZ})</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 3. Skew Lines & Shortest Distance Visualizer
// -----------------------------------------------------------------------------
export function SkewLinesDistanceVisualizer() {
  const [gap, setGap] = useState(4);

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Shortest Distance Between Skew Lines in Space
            </h4>
            <p className="text-[11px] text-white/50">
              Formula: <InlineMath math="d = \frac{|(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)|}{|\vec{b}_1 \times \vec{b}_2|}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* SVG Skew Lines 3D Representation */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="280" height="200" viewBox="0 0 280 200" className="overflow-visible">
            {/* Top Plane Line 1 (cyan) */}
            <line x1="30" y1="40" x2="250" y2="70" stroke="#06B6D4" strokeWidth="3" />
            <circle cx="90" cy="48" r="4" fill="#06B6D4" />
            <text x="96" y="44" fill="#06B6D4" fontSize="10" fontFamily="monospace">
              Line L₁ (r⃗ = a⃗₁ + λb⃗₁)
            </text>

            {/* Bottom Plane Line 2 (purple - tilted) */}
            <line x1="70" y1="160" x2="230" y2="120" stroke="#A855F7" strokeWidth="3" />
            <circle cx="150" cy="140" r="4" fill="#A855F7" />
            <text x="156" y="156" fill="#A855F7" fontSize="10" fontFamily="monospace">
              Line L₂ (r⃗ = a⃗₂ + μb⃗₂)
            </text>

            {/* Common Perpendicular Segment */}
            <line
              x1="140"
              y1="56"
              x2="140"
              y2="142"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeDasharray="4,4"
            />
            <circle cx="140" cy="56" r="3" fill="#F59E0B" />
            <circle cx="140" cy="142" r="3" fill="#F59E0B" />
            <text x="146" y="100" fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold">
              d (SD)
            </text>
          </svg>
        </div>

        {/* Explanation & Coplanarity Test */}
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <span className="font-mono text-cyan-300 font-bold block">Skew Lines Geometric Criteria:</span>
            <ul className="text-white/70 space-y-1 list-disc list-inside text-[11px] leading-relaxed">
              <li>Non-parallel (b⃗₁ ∦ b⃗₂) and non-intersecting in 3D space.</li>
              <li>The shortest distance vector lies along the mutual cross-product normal: n⃗ = b⃗₁ × b⃗₂.</li>
              <li>Coplanarity condition: d = 0 ⟺ (a⃗₂ - a⃗₁) · (b⃗₁ × b⃗₂) = 0 (scalar triple product vanishes).</li>
            </ul>
          </div>

          <div className="p-3 rounded-xl bg-[#080C1F] border border-cyan-500/20 text-cyan-200 text-[11px]">
            <strong>IISER Tip:</strong> If two lines are parallel (b⃗₁ = b⃗₂ = b⃗), the shortest distance simplifies to d = |(a⃗₂ - a⃗₁) × b⃗| / |b⃗|.
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 4. Point-to-Plane Distance Visualizer
// -----------------------------------------------------------------------------
export function PlaneNormalDistanceVisualizer() {
  const [px, setPx] = useState(1);
  const [py, setPy] = useState(2);
  const [pz, setPz] = useState(3);

  // Plane: 2x - 2y + z + 12 = 0
  const A = 2;
  const B = -2;
  const C = 1;
  const D = 12;

  const num = Math.abs(A * px + B * py + C * pz + D);
  const den = Math.sqrt(A * A + B * B + C * C);
  const distance = den > 0 ? (num / den).toFixed(2) : '0';

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Compass className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Perpendicular Distance of Point from 3D Plane
            </h4>
            <p className="text-[11px] text-white/50">
              Formula: <InlineMath math="d = \frac{|Ax_1 + By_1 + Cz_1 + D|}{\sqrt{A^2 + B^2 + C^2}}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center text-xs">
        {/* Sliders */}
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Point X (x₁):</span>
              <span className="font-mono text-cyan-300 font-bold">{px}</span>
            </div>
            <input
              type="range"
              min="-4"
              max="5"
              step="1"
              value={px}
              onChange={(e) => setPx(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Point Y (y₁):</span>
              <span className="font-mono text-cyan-300 font-bold">{py}</span>
            </div>
            <input
              type="range"
              min="-4"
              max="5"
              step="1"
              value={py}
              onChange={(e) => setPy(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Point Z (z₁):</span>
              <span className="font-mono text-cyan-300 font-bold">{pz}</span>
            </div>
            <input
              type="range"
              min="-4"
              max="5"
              step="1"
              value={pz}
              onChange={(e) => setPz(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Calculation Box */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2.5 font-mono">
          <div className="text-[11px] text-white/60">
            Target Plane: {A}x + ({B})y + {C}z + ({D}) = 0
            <br />
            Normal vector: n⃗ = ({A}, {B}, {C})
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1.5 text-[11px]">
            <div className="text-white/80">
              |A x₁ + B y₁ + C z₁ + D| = |{A}({px}) + ({B})({py}) + {C}({pz}) + {D}| = <strong className="text-amber-300">{num}</strong>
            </div>
            <div className="text-white/80">
              √(A² + B² + C²) = √({A}² + ({B})² + {C}²) = √9 = <strong className="text-cyan-300">{den}</strong>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex justify-between items-center text-sm font-bold">
            <span className="text-white/60">Perpendicular Distance:</span>
            <span className="text-emerald-400 font-mono">d = {distance} units</span>
          </div>
        </div>
      </div>
    </div>
  );
}
