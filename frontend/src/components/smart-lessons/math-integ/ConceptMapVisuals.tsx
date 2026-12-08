'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function InlineMath({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, { throwOnError: false, displayMode: false });
    } catch {
      return math;
    }
  }, [math]);

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathExpression({ equation }: { equation: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(equation, { throwOnError: false, displayMode: true });
    } catch {
      return equation;
    }
  }, [equation]);

  return <div className="py-1 overflow-x-auto text-center" dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * Visualizer 1: Riemann Sum Rectangles to Definite Integral Convergence
 */
export function RiemannSumToDefiniteIntegralVisualizer() {
  const [n, setN] = useState<number>(8);
  const [sumType, setSumType] = useState<'left' | 'right' | 'mid'>('mid');

  // Curve: f(x) = 0.3 * x^2 + 0.5 on [0, 3]
  // Exact Integral: [0.1 * x^3 + 0.5 * x]_0^3 = (0.1 * 27 + 1.5) - 0 = 2.7 + 1.5 = 4.200
  const a = 0;
  const b = 3;
  const f = (x: number) => 0.3 * x * x + 0.5;
  const exactArea = 4.200;

  const dx = (b - a) / n;
  let riemannSum = 0;
  const rectangles = [];

  for (let i = 0; i < n; i++) {
    const xLeft = a + i * dx;
    const xRight = xLeft + dx;
    let evalX = xLeft;
    if (sumType === 'right') evalX = xRight;
    if (sumType === 'mid') evalX = (xLeft + xRight) / 2;

    const height = f(evalX);
    riemannSum += height * dx;
    rectangles.push({ xLeft, xRight, height });
  }

  // Coordinate mapping: [0, 3.5] -> [35, 420], [0, 4] -> [240, 20]
  const mapX = (x: number) => 35 + (x / 3.5) * 385;
  const mapY = (y: number) => 240 - (y / 4) * 220;

  const curvePoints = [];
  for (let x = 0; x <= 3.2; x += 0.05) {
    curvePoints.push(`${mapX(x)},${mapY(f(x))}`);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">
            Foundational Limit Definition · Partition Mechanics
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Riemann Sum to Definite Integral (<InlineMath math="\lim_{n \to \infty} \sum f(x_i^*) \Delta x" />)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
            Exact: {exactArea.toFixed(3)}
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
            S_{n}: {riemannSum.toFixed(3)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div>
          <label className="text-white/60 font-mono flex justify-between mb-1">
            <span>Number of Sub-intervals <InlineMath math="n" />:</span>
            <span className="text-cyan-300 font-bold">{n} rectangles</span>
          </label>
          <input
            type="range"
            min="4"
            max="40"
            step="2"
            value={n}
            onChange={(e) => setN(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
        <div>
          <label className="text-white/60 font-mono block mb-1">Sample Evaluation Point:</label>
          <div className="flex items-center gap-1 bg-[#080C1F] p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setSumType('left')}
              className={`flex-1 py-1 rounded text-xs transition ${
                sumType === 'left' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-white/60'
              }`}
            >
              Left Endpoint
            </button>
            <button
              onClick={() => setSumType('mid')}
              className={`flex-1 py-1 rounded text-xs transition ${
                sumType === 'mid' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-white/60'
              }`}
            >
              Midpoint
            </button>
            <button
              onClick={() => setSumType('right')}
              className={`flex-1 py-1 rounded text-xs transition ${
                sumType === 'right' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-white/60'
              }`}
            >
              Right Endpoint
            </button>
          </div>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-[260px] bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 450 260" className="w-full h-full">
          {/* Axis */}
          <line x1="35" y1="240" x2="420" y2="240" stroke="#334155" strokeWidth="1.5" />
          <line x1="35" y1="20" x2="35" y2="240" stroke="#334155" strokeWidth="1.5" />

          {/* Riemann Rectangles */}
          {rectangles.map((rect, idx) => {
            const rx = mapX(rect.xLeft);
            const rw = mapX(rect.xRight) - mapX(rect.xLeft);
            const ry = mapY(rect.height);
            const rh = mapY(0) - ry;
            return (
              <rect
                key={idx}
                x={rx}
                y={ry}
                width={Math.max(1, rw)}
                height={Math.max(0, rh)}
                fill="rgba(6, 182, 212, 0.2)"
                stroke="#06B6D4"
                strokeWidth="1"
                className="transition-all duration-150"
              />
            );
          })}

          {/* Smooth Continuous Curve */}
          <polyline fill="none" stroke="#F59E0B" strokeWidth="2.5" points={curvePoints.join(' ')} />

          <text x={mapX(0)} y="255" fill="#94A3B8" fontSize="10">x = 0</text>
          <text x={mapX(3)} y="255" fill="#94A3B8" fontSize="10">x = 3</text>
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-white/60">
          Partition width <InlineMath math="\Delta x = (3 - 0)/n =" /> <span className="font-mono text-cyan-300 font-bold">{dx.toFixed(3)}</span>
        </span>
        <span className="font-mono text-amber-300 font-bold">
          Approximation Error: |Exact - Sum| = {Math.abs(exactArea - riemannSum).toFixed(4)}
        </span>
      </div>
    </div>
  );
}

/**
 * Visualizer 2: Fundamental Theorem of Calculus (Accumulation Function)
 */
export function FundamentalTheoremCalculusVisualizer() {
  const [xVal, setXVal] = useState<number>(2.0);

  // f(t) = 0.5 * sin(t) + 1.0 on [0, 4]
  // Accumulation: A(x) = int_0^x (0.5 * sin(t) + 1.0) dt = [-0.5 * cos(t) + t]_0^x = -0.5 * cos(x) + x + 0.5
  const f = (t: number) => 0.5 * Math.sin(t) + 1.0;
  const A = (x: number) => -0.5 * Math.cos(x) + x + 0.5;

  const currentHeight = f(xVal);
  const currentArea = A(xVal);

  const mapX = (x: number) => 35 + (x / 4.2) * 385;
  const mapY = (y: number) => 240 - (y / 2.5) * 220;

  // Shaded polygon points under curve from 0 to xVal
  const polygonPoints = [`${mapX(0)},${mapY(0)}`];
  for (let t = 0; t <= xVal; t += 0.05) {
    polygonPoints.push(`${mapX(t)},${mapY(f(t))}`);
  }
  polygonPoints.push(`${mapX(xVal)},${mapY(f(xVal))}`);
  polygonPoints.push(`${mapX(xVal)},${mapY(0)}`);

  // Full curve points
  const curvePoints = [];
  for (let t = 0; t <= 4.2; t += 0.05) {
    curvePoints.push(`${mapX(t)},${mapY(f(t))}`);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
            Fundamental Theorem of Calculus (FTC 1)
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Area Accumulation Function (<InlineMath math="A'(x) = \frac{d}{dx}\int_a^x f(t)dt = f(x)" />)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
            A(x) = {currentArea.toFixed(3)}
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
            dA/dx = f(x) = {currentHeight.toFixed(3)}
          </span>
        </div>
      </div>

      <div>
        <label className="text-white/60 font-mono text-xs flex justify-between mb-1">
          <span>Upper Limit Variable <InlineMath math="x" />:</span>
          <span className="text-emerald-300 font-bold">{xVal.toFixed(2)}</span>
        </label>
        <input
          type="range"
          min="0.2"
          max="4.0"
          step="0.05"
          value={xVal}
          onChange={(e) => setXVal(parseFloat(e.target.value))}
          className="w-full accent-emerald-400 cursor-pointer"
        />
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-[260px] bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 450 260" className="w-full h-full">
          {/* Axis */}
          <line x1="35" y1="240" x2="420" y2="240" stroke="#334155" strokeWidth="1.5" />
          <line x1="35" y1="20" x2="35" y2="240" stroke="#334155" strokeWidth="1.5" />

          {/* Shaded Area Accumulation Polygon */}
          <polygon fill="rgba(16, 185, 129, 0.25)" stroke="none" points={polygonPoints.join(' ')} />

          {/* Full Curve */}
          <polyline fill="none" stroke="#10B981" strokeWidth="2.5" points={curvePoints.join(' ')} />

          {/* Moving Boundary line at x */}
          <line
            x1={mapX(xVal)}
            y1={mapY(0)}
            x2={mapX(xVal)}
            y2={mapY(currentHeight)}
            stroke="#A855F7"
            strokeWidth="2.5"
            strokeDasharray="3,3"
          />

          {/* Tracker dot */}
          <circle cx={mapX(xVal)} cy={mapY(currentHeight)} r="5" fill="#fff" stroke="#A855F7" strokeWidth="2" />
          <text x={mapX(xVal) - 15} y={mapY(currentHeight) - 10} fill="#A855F7" fontSize="10" fontWeight="bold">
            f({xVal.toFixed(1)}) = {currentHeight.toFixed(2)}
          </text>
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-white/70 leading-relaxed font-mono">
        Rate of change of accumulated area with respect to x equals the instantaneous height <InlineMath math="f(x)" /> of the boundary curve.
      </div>
    </div>
  );
}

/**
 * Visualizer 3: Definite Integral Symmetry & King's Property
 */
export function DefiniteIntegralSymmetryVisualizer() {
  const [property, setProperty] = useState<'kings' | 'even' | 'odd'>('kings');

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400">
            Definite Integral Symmetries &amp; Shortcuts
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            King's Rule &amp; Parity Invariance (<InlineMath math="\int_a^b f(x)dx = \int_a^b f(a+b-x)dx" />)
          </h4>
        </div>
        <div className="flex items-center gap-1 bg-[#080C1F] p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setProperty('kings')}
            className={`px-2.5 py-1 rounded transition font-mono ${
              property === 'kings' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-white/60'
            }`}
          >
            King's Rule
          </button>
          <button
            onClick={() => setProperty('even')}
            className={`px-2.5 py-1 rounded transition font-mono ${
              property === 'even' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-white/60'
            }`}
          >
            Even Parity
          </button>
          <button
            onClick={() => setProperty('odd')}
            className={`px-2.5 py-1 rounded transition font-mono ${
              property === 'odd' ? 'bg-rose-500/20 text-rose-300 font-bold' : 'text-white/60'
            }`}
          >
            Odd Parity
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase">
            {property === 'kings' && "King's Rule Mechanism"}
            {property === 'even' && 'Even Function Symmetry'}
            {property === 'odd' && 'Odd Function Cancellation'}
          </span>
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-amber-200 text-xs">
            {property === 'kings' && (
              <InlineMath math="I = \int_a^b f(x)dx = \int_a^b f(a+b-x)dx \implies 2I = \int_a^b [f(x) + f(a+b-x)]dx" />
            )}
            {property === 'even' && (
              <InlineMath math="f(-x) = f(x) \implies \int_{-a}^a f(x)dx = 2 \int_0^a f(x)dx" />
            )}
            {property === 'odd' && (
              <InlineMath math="f(-x) = -f(x) \implies \int_{-a}^a f(x)dx = 0" />
            )}
          </div>
          <p className="text-xs text-white/70 leading-relaxed">
            {property === 'kings' &&
              'Reflecting across the interval midpoint x = (a+b)/2 produces an identical area. Adding the two integrals frequently collapses complex non-integrable denominators!'}
            {property === 'even' &&
              'Symmetric reflection across the y-axis doubles the right-hand area, halving computation effort.'}
            {property === 'odd' &&
              'Antisymmetric cancellation between equal and opposite regions above and below the x-axis yields exactly 0 without evaluating any antiderivative!'}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
          <span className="text-xs font-mono font-bold text-purple-400 uppercase">
            Classic IISER IAT Benchmark
          </span>
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs text-cyan-300">
            {property === 'kings' && (
              <InlineMath math="\int_0^{\pi/2} \frac{\sin^n x}{\sin^n x + \cos^n x} dx = \frac{\pi}{4}" />
            )}
            {property === 'even' && (
              <InlineMath math="\int_{-\pi/2}^{\pi/2} \cos x \, dx = 2 \int_0^{\pi/2} \cos x \, dx = 2(1) = 2" />
            )}
            {property === 'odd' && (
              <InlineMath math="\int_{-1}^{1} x \sqrt{1 - x^2} \, dx = 0 \quad (\text{Odd Function})" />
            )}
          </div>
          <p className="text-[11px] text-white/50 leading-relaxed">
            Essential exam shortcut: recognizing parity or King substitution eliminates multi-step integration by parts instantly.
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 4: Area Enclosed Between Two Intersecting Curves
 */
export function AreaBetweenTwoCurvesVisualizer() {
  const [shift, setShift] = useState<number>(0);

  // Curve 1: y = -x^2 + 4 (Parabola)
  // Curve 2: y = x + 2 + shift (Line)
  // Intersections: -x^2 + 4 = x + 2 + shift => x^2 + x + (shift - 2) = 0
  // Roots: x = [-1 +- sqrt(1 - 4(shift - 2))] / 2 = [-1 +- sqrt(9 - 4*shift)] / 2
  const disc = 9 - 4 * shift;
  const hasIntersections = disc > 0;
  const x1 = hasIntersections ? (-1 - Math.sqrt(disc)) / 2 : 0;
  const x2 = hasIntersections ? (-1 + Math.sqrt(disc)) / 2 : 0;

  const f = (x: number) => -x * x + 4;
  const g = (x: number) => x + 2 + shift;

  // Exact enclosed area: int_{x1}^{x2} [(-x^2 + 4) - (x + 2 + shift)] dx
  // = [-x^3/3 - x^2/2 + (2 - shift)x]_{x1}^{x2}
  const antideriv = (x: number) => -Math.pow(x, 3) / 3 - Math.pow(x, 2) / 2 + (2 - shift) * x;
  const enclosedArea = hasIntersections ? antideriv(x2) - antideriv(x1) : 0;

  const mapX = (x: number) => 35 + ((x - (-3)) / 6) * 385;
  const mapY = (y: number) => 240 - ((y - (-2)) / 7.5) * 220;

  // Generate bounded polygon
  const boundedPoly = [];
  if (hasIntersections) {
    for (let x = x1; x <= x2; x += 0.05) {
      boundedPoly.push(`${mapX(x)},${mapY(f(x))}`);
    }
    for (let x = x2; x >= x1; x -= 0.05) {
      boundedPoly.push(`${mapX(x)},${mapY(g(x))}`);
    }
  }

  // Full curve points
  const fPoints = [];
  const gPoints = [];
  for (let x = -2.8; x <= 2.8; x += 0.08) {
    fPoints.push(`${mapX(x)},${mapY(f(x))}`);
    gPoints.push(`${mapX(x)},${mapY(g(x))}`);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400">
            Geometric Application of Integrals
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Area Bounded Between Two Curves (<InlineMath math="\int_a^b [f(x) - g(x)]dx" />)
          </h4>
        </div>
        <div className="text-xs font-mono px-2.5 py-1 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20">
          Enclosed Area: {enclosedArea.toFixed(3)}
        </div>
      </div>

      <div>
        <label className="text-white/60 font-mono text-xs flex justify-between mb-1">
          <span>Line Vertical Offset <InlineMath math="c" /> (y = x + 2 + c):</span>
          <span className="text-rose-300 font-bold">{shift.toFixed(2)}</span>
        </label>
        <input
          type="range"
          min="-1.0"
          max="1.5"
          step="0.05"
          value={shift}
          onChange={(e) => setShift(parseFloat(e.target.value))}
          className="w-full accent-rose-400 cursor-pointer"
        />
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-[260px] bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 450 260" className="w-full h-full">
          {/* Axes */}
          <line x1="35" y1={mapY(0)} x2="420" y2={mapY(0)} stroke="#334155" strokeWidth="1" />
          <line x1={mapX(0)} y1="10" x2={mapX(0)} y2="250" stroke="#334155" strokeWidth="1" />

          {/* Enclosed Shaded Region */}
          {hasIntersections && (
            <polygon fill="rgba(244, 63, 94, 0.3)" stroke="none" points={boundedPoly.join(' ')} />
          )}

          {/* Parabola f(x) */}
          <polyline fill="none" stroke="#06B6D4" strokeWidth="2.5" points={fPoints.join(' ')} />

          {/* Line g(x) */}
          <polyline fill="none" stroke="#F59E0B" strokeWidth="2" points={gPoints.join(' ')} />

          {/* Intersection Points */}
          {hasIntersections && (
            <>
              <circle cx={mapX(x1)} cy={mapY(f(x1))} r="5" fill="#fff" stroke="#F43F5E" strokeWidth="2" />
              <circle cx={mapX(x2)} cy={mapY(f(x2))} r="5" fill="#fff" stroke="#F43F5E" strokeWidth="2" />
              <text x={mapX(x1) - 30} y={mapY(f(x1)) - 8} fill="#fff" fontSize="10">
                ({x1.toFixed(1)}, {f(x1).toFixed(1)})
              </text>
              <text x={mapX(x2) + 5} y={mapY(f(x2)) - 8} fill="#fff" fontSize="10">
                ({x2.toFixed(1)}, {f(x2).toFixed(1)})
              </text>
            </>
          )}
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-white/60">
          Intersection limits: <InlineMath math={`a = ${x1.toFixed(2)}, \\; b = ${x2.toFixed(2)}`} />
        </span>
        <span className="text-rose-300 font-bold">
          Area = {enclosedArea.toFixed(3)} sq units
        </span>
      </div>
    </div>
  );
}
