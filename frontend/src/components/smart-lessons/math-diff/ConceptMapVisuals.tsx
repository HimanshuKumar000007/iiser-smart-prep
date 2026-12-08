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
 * Visualizer 1: Secant Line to Tangent Line Convergence as h -> 0
 */
export function SecantToTangentSlopeVisualizer() {
  const [x0, setX0] = useState<number>(1.0);
  const [h, setH] = useState<number>(1.2);

  // Curve: f(x) = 0.5 * x^2 + 0.5
  const f = (x: number) => 0.4 * x * x + 0.5;
  const df = (x: number) => 0.8 * x;

  const y0 = f(x0);
  const x1 = x0 + h;
  const y1 = f(x1);

  const secantSlope = (y1 - y0) / h;
  const tangentSlope = df(x0);

  // SVG Coordinate mapping: domain [-1, 3.5] -> [30, 420], range [0, 5] -> [240, 20]
  const mapX = (x: number) => 30 + ((x - (-1)) / 4.5) * 390;
  const mapY = (y: number) => 240 - (y / 5) * 220;

  // Generate curve path
  const curvePoints = [];
  for (let x = -1; x <= 3.5; x += 0.1) {
    curvePoints.push(`${mapX(x)},${mapY(f(x))}`);
  }

  // Secant line extended points
  const secantP1 = { x: -0.5, y: y0 + secantSlope * (-0.5 - x0) };
  const secantP2 = { x: 3.2, y: y0 + secantSlope * (3.2 - x0) };

  // Tangent line extended points
  const tangentP1 = { x: -0.5, y: y0 + tangentSlope * (-0.5 - x0) };
  const tangentP2 = { x: 3.2, y: y0 + tangentSlope * (3.2 - x0) };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">
            Geometric Foundation · Limit of Difference Quotient
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Secant Slope Convergence to Tangent Slope (<InlineMath math="h \to 0" />)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
            f'(x_0) = {tangentSlope.toFixed(3)}
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
            m_sec = {secantSlope.toFixed(3)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div>
          <label className="text-white/60 font-mono flex justify-between mb-1">
            <span>Point of Tangency <InlineMath math="x_0" />:</span>
            <span className="text-cyan-300 font-bold">{x0.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.2"
            max="2.0"
            step="0.05"
            value={x0}
            onChange={(e) => setX0(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
        <div>
          <label className="text-white/60 font-mono flex justify-between mb-1">
            <span>Secant Increment <InlineMath math="h" /> (<InlineMath math="h \to 0" />):</span>
            <span className="text-amber-300 font-bold">{h.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.05"
            max="2.0"
            step="0.05"
            value={h}
            onChange={(e) => setH(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-[260px] bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 450 260" className="w-full h-full">
          {/* Grid lines */}
          <line x1="30" y1="240" x2="420" y2="240" stroke="#334155" strokeWidth="1.5" />
          <line x1={mapX(0)} y1="10" x2={mapX(0)} y2="250" stroke="#334155" strokeWidth="1.5" />

          {/* Curve f(x) */}
          <polyline
            fill="none"
            stroke="#06B6D4"
            strokeWidth="2.5"
            points={curvePoints.join(' ')}
          />

          {/* Tangent Line (dashed cyan) */}
          <line
            x1={mapX(tangentP1.x)}
            y1={mapY(tangentP1.y)}
            x2={mapX(tangentP2.x)}
            y2={mapY(tangentP2.y)}
            stroke="#06B6D4"
            strokeWidth="1.5"
            strokeDasharray="4,4"
            opacity="0.6"
          />

          {/* Secant Line (solid amber) */}
          <line
            x1={mapX(secantP1.x)}
            y1={mapY(secantP1.y)}
            x2={mapX(secantP2.x)}
            y2={mapY(secantP2.y)}
            stroke="#F59E0B"
            strokeWidth="2"
          />

          {/* Right triangle for Delta x and Delta y */}
          <line
            x1={mapX(x0)}
            y1={mapY(y0)}
            x2={mapX(x1)}
            y2={mapY(y0)}
            stroke="#94A3B8"
            strokeWidth="1"
            strokeDasharray="2,2"
          />
          <line
            x1={mapX(x1)}
            y1={mapY(y0)}
            x2={mapX(x1)}
            y2={mapY(y1)}
            stroke="#94A3B8"
            strokeWidth="1"
            strokeDasharray="2,2"
          />

          {/* Point P(x0, y0) */}
          <circle cx={mapX(x0)} cy={mapY(y0)} r="5" fill="#06B6D4" stroke="#fff" strokeWidth="1.5" />
          <text x={mapX(x0) - 15} y={mapY(y0) - 10} fill="#06B6D4" fontSize="11" fontWeight="bold">
            P({x0.toFixed(1)}, {y0.toFixed(1)})
          </text>

          {/* Point Q(x0+h, y0+h) */}
          <circle cx={mapX(x1)} cy={mapY(y1)} r="5" fill="#F59E0B" stroke="#fff" strokeWidth="1.5" />
          <text x={mapX(x1) + 8} y={mapY(y1)} fill="#F59E0B" fontSize="11" fontWeight="bold">
            Q({x1.toFixed(1)}, {y1.toFixed(1)})
          </text>
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-white/60">
          As <InlineMath math="h \to 0" />, <InlineMath math="\frac{\Delta y}{\Delta x} = \frac{f(x_0+h)-f(x_0)}{h} \to f'(x_0)" />
        </span>
        <span className="font-mono text-cyan-300 font-bold">
          Difference: |m_sec - m_tan| = {Math.abs(secantSlope - tangentSlope).toFixed(4)}
        </span>
      </div>
    </div>
  );
}

/**
 * Visualizer 2: Chain Rule Gear / Transmission Rate Visualizer
 */
export function ChainRuleCompositionVisualizer() {
  const [x, setX] = useState<number>(0.8);

  // Composition: u = g(x) = 2x + 1, y = f(u) = u^2
  const g = (val: number) => 2 * val + 1;
  const dg = 2; // du/dx = 2

  const u = g(x);
  const f = (val: number) => val * val;
  const df_du = 2 * u; // dy/du = 2u

  const dy_dx = df_du * dg; // dy/dx = (dy/du) * (du/dx) = 4u = 4(2x+1)

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
            Composite Function Dynamics · Transmission Ratio
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Chain Rule Decomposition (<InlineMath math="\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}" />)
          </h4>
        </div>
        <div className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
          Total Rate: dy/dx = {dy_dx.toFixed(2)}
        </div>
      </div>

      <div>
        <label className="text-white/60 font-mono text-xs flex justify-between mb-1">
          <span>Primary Variable <InlineMath math="x" />:</span>
          <span className="text-emerald-300 font-bold">{x.toFixed(2)}</span>
        </label>
        <input
          type="range"
          min="-1.5"
          max="1.5"
          step="0.05"
          value={x}
          onChange={(e) => setX(parseFloat(e.target.value))}
          className="w-full accent-emerald-400 cursor-pointer"
        />
      </div>

      {/* Visual Composition Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Stage 1: x -> u */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">Inner Stage</span>
            <span className="text-xs font-mono text-white/50">u = 2x + 1</span>
          </div>
          <div className="text-lg font-bold text-cyan-200 font-mono">
            u = {u.toFixed(2)}
          </div>
          <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300 flex justify-between">
            <span>du/dx =</span>
            <span className="font-bold">2.00</span>
          </div>
        </div>

        {/* Stage 2: u -> y */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-purple-500/20 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-purple-400 uppercase font-bold">Outer Stage</span>
            <span className="text-xs font-mono text-white/50">y = u²</span>
          </div>
          <div className="text-lg font-bold text-purple-200 font-mono">
            y = {f(u).toFixed(2)}
          </div>
          <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-300 flex justify-between">
            <span>dy/du = 2u =</span>
            <span className="font-bold">{df_du.toFixed(2)}</span>
          </div>
        </div>

        {/* Stage 3: Compound dy/dx */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">Chain Result</span>
            <span className="text-xs font-mono text-white/50">dy/dx</span>
          </div>
          <div className="text-lg font-bold text-emerald-200 font-mono">
            {df_du.toFixed(2)} × 2.00
          </div>
          <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-300 flex justify-between">
            <span>Total Slope =</span>
            <span className="font-bold">{dy_dx.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 3: Tangent & Normal Orthogonal Geometry
 */
export function TangentNormalLineVisualizer() {
  const [x0, setX0] = useState<number>(0.8);

  // Curve: y = 0.5 * x^3 - x + 1
  const f = (x: number) => 0.5 * Math.pow(x, 3) - x + 1;
  const df = (x: number) => 1.5 * Math.pow(x, 2) - 1;

  const y0 = f(x0);
  const mTan = df(x0);
  const isHorizontal = Math.abs(mTan) < 0.001;
  const mNorm = isHorizontal ? 9999 : -1 / mTan;

  // Domain [-2, 2] -> [30, 420], Range [-1, 3] -> [240, 20]
  const mapX = (x: number) => 30 + ((x - (-2)) / 4) * 390;
  const mapY = (y: number) => 240 - ((y - (-1)) / 4) * 220;

  // Generate curve path
  const curvePoints = [];
  for (let x = -2; x <= 2.1; x += 0.08) {
    curvePoints.push(`${mapX(x)},${mapY(f(x))}`);
  }

  // Tangent line endpoints
  const tanP1 = { x: x0 - 1.2, y: y0 + mTan * (-1.2) };
  const tanP2 = { x: x0 + 1.2, y: y0 + mTan * 1.2 };

  // Normal line endpoints
  const normP1 = isHorizontal ? { x: x0, y: y0 - 1.5 } : { x: x0 - 0.8, y: y0 + mNorm * (-0.8) };
  const normP2 = isHorizontal ? { x: x0, y: y0 + 1.5 } : { x: x0 + 0.8, y: y0 + mNorm * 0.8 };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400">
            Differential Geometry · Orthogonality Principle
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Tangent Line &amp; Normal Line (<InlineMath math="m_T \cdot m_N = -1" />)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20">
            m_T = {mTan.toFixed(2)}
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
            m_N = {isHorizontal ? '∞' : mNorm.toFixed(2)}
          </span>
        </div>
      </div>

      <div>
        <label className="text-white/60 font-mono text-xs flex justify-between mb-1">
          <span>Point of Contact <InlineMath math="x_0" />:</span>
          <span className="text-rose-300 font-bold">{x0.toFixed(2)}</span>
        </label>
        <input
          type="range"
          min="-1.6"
          max="1.6"
          step="0.05"
          value={x0}
          onChange={(e) => setX0(parseFloat(e.target.value))}
          className="w-full accent-rose-400 cursor-pointer"
        />
      </div>

      <div className="relative w-full h-[260px] bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 450 260" className="w-full h-full">
          {/* Axis */}
          <line x1="30" y1={mapY(0)} x2="420" y2={mapY(0)} stroke="#334155" strokeWidth="1" />
          <line x1={mapX(0)} y1="10" x2={mapX(0)} y2="250" stroke="#334155" strokeWidth="1" />

          {/* Curve */}
          <polyline fill="none" stroke="#64748B" strokeWidth="2" points={curvePoints.join(' ')} />

          {/* Tangent (Rose) */}
          <line
            x1={mapX(tanP1.x)}
            y1={mapY(tanP1.y)}
            x2={mapX(tanP2.x)}
            y2={mapY(tanP2.y)}
            stroke="#F43F5E"
            strokeWidth="2.5"
          />

          {/* Normal (Purple) */}
          <line
            x1={mapX(normP1.x)}
            y1={mapY(normP1.y)}
            x2={mapX(normP2.x)}
            y2={mapY(normP2.y)}
            stroke="#A855F7"
            strokeWidth="2.5"
          />

          {/* Contact point P */}
          <circle cx={mapX(x0)} cy={mapY(y0)} r="5" fill="#fff" stroke="#F43F5E" strokeWidth="2" />
          <text x={mapX(x0) + 8} y={mapY(y0) - 8} fill="#fff" fontSize="10" fontWeight="bold">
            P({x0.toFixed(2)}, {y0.toFixed(2)})
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200">
          <span className="font-bold">Tangent Eq: </span>
          y - {y0.toFixed(2)} = {mTan.toFixed(2)}(x - {x0.toFixed(2)})
        </div>
        <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-200">
          <span className="font-bold">Normal Eq: </span>
          {isHorizontal
            ? `x = ${x0.toFixed(2)}`
            : `y - ${y0.toFixed(2)} = ${mNorm.toFixed(2)}(x - ${x0.toFixed(2)})`}
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 4: 1st and 2nd Derivative Extrema & Inflection Visualizer
 */
export function FirstSecondDerivativeExtremaVisualizer() {
  const [selectedPoint, setSelectedPoint] = useState<'min' | 'max' | 'inflection'>('max');

  // Curve: f(x) = x^3 - 3x
  // f'(x) = 3x^2 - 3 => roots at x = -1 (max), x = 1 (min)
  // f''(x) = 6x => root at x = 0 (inflection)

  const pointMap = {
    max: { x: -1, y: 2, label: 'Local Maximum', df: 0, d2f: -6, nature: 'f\' = 0, f\'\' < 0 (Concave Down)' },
    inflection: { x: 0, y: 0, label: 'Point of Inflection', df: -3, d2f: 0, nature: 'f\'\' = 0 (Concavity Flips)' },
    min: { x: 1, y: -2, label: 'Local Minimum', df: 0, d2f: 6, nature: 'f\' = 0, f\'\' > 0 (Concave Up)' }
  };

  const current = pointMap[selectedPoint];

  const mapX = (x: number) => 30 + ((x - (-2.2)) / 4.4) * 390;
  const mapY = (y: number) => 240 - ((y - (-3.2)) / 6.4) * 220;

  const fPoints = [];
  const dfPoints = [];
  for (let x = -2.1; x <= 2.1; x += 0.08) {
    const y_f = Math.pow(x, 3) - 3 * x;
    const y_df = 3 * Math.pow(x, 2) - 3;
    fPoints.push(`${mapX(x)},${mapY(y_f)}`);
    if (y_df >= -3.2 && y_df <= 3.2) {
      dfPoints.push(`${mapX(x)},${mapY(y_df)}`);
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400">
            Optimization &amp; Concavity Architecture
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            First &amp; Second Derivative Extrema Test (<InlineMath math="f'(x) = 0, \; f''(x)" />)
          </h4>
        </div>
        <div className="flex items-center gap-1 bg-[#080C1F] p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setSelectedPoint('max')}
            className={`px-2.5 py-1 rounded-lg transition font-mono ${
              selectedPoint === 'max'
                ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Max (x = -1)
          </button>
          <button
            onClick={() => setSelectedPoint('inflection')}
            className={`px-2.5 py-1 rounded-lg transition font-mono ${
              selectedPoint === 'inflection'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Inflection (x = 0)
          </button>
          <button
            onClick={() => setSelectedPoint('min')}
            className={`px-2.5 py-1 rounded-lg transition font-mono ${
              selectedPoint === 'min'
                ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Min (x = 1)
          </button>
        </div>
      </div>

      <div className="relative w-full h-[260px] bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 450 260" className="w-full h-full">
          {/* Axes */}
          <line x1="30" y1={mapY(0)} x2="420" y2={mapY(0)} stroke="#334155" strokeWidth="1" />
          <line x1={mapX(0)} y1="10" x2={mapX(0)} y2="250" stroke="#334155" strokeWidth="1" />

          {/* Curve f(x) (Cyan) */}
          <polyline fill="none" stroke="#06B6D4" strokeWidth="2.5" points={fPoints.join(' ')} />

          {/* Curve f'(x) (Dashed Amber) */}
          <polyline
            fill="none"
            stroke="#F59E0B"
            strokeWidth="1.5"
            strokeDasharray="4,4"
            points={dfPoints.join(' ')}
          />

          {/* Active Extrema Marker */}
          <circle
            cx={mapX(current.x)}
            cy={mapY(current.y)}
            r="6"
            fill="#F59E0B"
            stroke="#fff"
            strokeWidth="2"
          />

          {/* Horizontal Tangent line if max or min */}
          {(selectedPoint === 'max' || selectedPoint === 'min') && (
            <line
              x1={mapX(current.x - 0.7)}
              y1={mapY(current.y)}
              x2={mapX(current.x + 0.7)}
              y2={mapY(current.y)}
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="3,3"
            />
          )}

          <text x={mapX(current.x) + 10} y={mapY(current.y) - 5} fill="#fff" fontSize="11" fontWeight="bold">
            {current.label} ({current.x}, {current.y})
          </text>
        </svg>
      </div>

      <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-bold text-white font-heading">{current.label} Diagnostic</span>
          <span className="font-mono text-cyan-300">f'(x) = {current.df}, f''(x) = {current.d2f}</span>
        </div>
        <p className="text-white/70 leading-relaxed font-mono text-[11px]">
          {current.nature}
        </p>
      </div>
    </div>
  );
}
