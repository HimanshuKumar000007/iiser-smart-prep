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
 * Visualizer 1: Direction Field (Slope Field) & Integral Solution Trajectory
 */
export function DirectionFieldSlopeVisualizer() {
  const [cVal, setCVal] = useState<number>(0.5);

  // ODE: dy/dx = x - y
  // General solution: y = x - 1 + C * e^(-x)
  // Check: y' = 1 - C * e^(-x) = x - (x - 1 + C * e^(-x)) = x - y. (Exact match!)
  const solY = (x: number, C: number) => x - 1 + C * Math.exp(-x);

  // SVG Mapping: x in [-2, 3] -> [35, 415], y in [-2, 3] -> [240, 20]
  const mapX = (x: number) => 35 + ((x - (-2)) / 5) * 380;
  const mapY = (y: number) => 240 - ((y - (-2)) / 5) * 220;

  // Generate slope field grid segments
  const slopeSegments = [];
  for (let gx = -2; gx <= 3; gx += 0.5) {
    for (let gy = -2; gy <= 3; gy += 0.5) {
      const slope = gx - gy;
      const angle = Math.atan(slope);
      const len = 7;
      const dx = len * Math.cos(angle);
      const dy = len * Math.sin(angle);
      const cx = mapX(gx);
      const cy = mapY(gy);
      slopeSegments.push({
        x1: cx - dx,
        y1: cy + dy, // inverted y-axis in SVG
        x2: cx + dx,
        y2: cy - dy,
        gx,
        gy
      });
    }
  }

  // Generate continuous solution trajectory
  const trajectoryPoints = [];
  for (let x = -2; x <= 3; x += 0.05) {
    const y = solY(x, cVal);
    if (y >= -2.5 && y <= 3.5) {
      trajectoryPoints.push(`${mapX(x)},${mapY(y)}`);
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">
            Geometric Differential Dynamics · Tangent Vectors
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Direction Field &amp; Solution Trajectory (<InlineMath math="\frac{dy}{dx} = x - y" />)
          </h4>
        </div>
        <div className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
          Parameter C = {cVal.toFixed(2)}
        </div>
      </div>

      <div>
        <label className="text-white/60 font-mono text-xs flex justify-between mb-1">
          <span>Arbitrary Constant <InlineMath math="C" /> in <InlineMath math="y = x - 1 + C e^{-x}" />:</span>
          <span className="text-cyan-300 font-bold">{cVal.toFixed(2)}</span>
        </label>
        <input
          type="range"
          min="-2.0"
          max="3.0"
          step="0.1"
          value={cVal}
          onChange={(e) => setCVal(parseFloat(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
      </div>

      <div className="relative w-full h-[260px] bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 450 260" className="w-full h-full">
          {/* Axes */}
          <line x1="35" y1={mapY(0)} x2="415" y2={mapY(0)} stroke="#334155" strokeWidth="1" />
          <line x1={mapX(0)} y1="20" x2={mapX(0)} y2="240" stroke="#334155" strokeWidth="1" />

          {/* Direction Field Segments */}
          {slopeSegments.map((seg, idx) => (
            <line
              key={idx}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              stroke="#64748B"
              strokeWidth="1.2"
              opacity="0.5"
            />
          ))}

          {/* Solution Curve (Cyan) */}
          {trajectoryPoints.length > 1 && (
            <polyline
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2.5"
              points={trajectoryPoints.join(' ')}
            />
          )}

          {/* Asymptote line y = x - 1 */}
          <line
            x1={mapX(-1)}
            y1={mapY(-2)}
            x2={mapX(3)}
            y2={mapY(2)}
            stroke="#F59E0B"
            strokeWidth="1.5"
            strokeDasharray="4,4"
            opacity="0.6"
          />
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-white/60">
          Every solution curve is everywhere tangent to the slope field vector <InlineMath math="\frac{dy}{dx} = x - y" />.
        </span>
        <span className="text-amber-300">
          Asymptotic Line: y = x - 1
        </span>
      </div>
    </div>
  );
}

/**
 * Visualizer 2: Variable Separable Family of Curves
 */
export function VariableSeparableVisualizer() {
  const [modelType, setModelType] = useState<'concentric' | 'exponential'>('concentric');
  const [radiusC, setRadiusC] = useState<number>(2.0);

  // Concentric Circles: dy/dx = -x/y => y dy = -x dx => x^2 + y^2 = C^2
  // Exponential Decay: dy/dx = -k y => dy/y = -k dx => y = C * e^(-0.8 x)

  const mapX = (x: number) => 35 + ((x - (-3.5)) / 7) * 380;
  const mapY = (y: number) => 240 - ((y - (-3.5)) / 7) * 220;

  // Generate concentric circle path
  const circleRadiusPixels = (radiusC / 7) * 380;

  // Exponential curves for multiple C values
  const expCurves = [-2, -1, 0.5, 1.5, 2.5].map((c) => {
    const pts = [];
    for (let x = -3; x <= 3.2; x += 0.1) {
      const y = c * Math.exp(-0.8 * x);
      if (y >= -3.5 && y <= 3.5) {
        pts.push(`${mapX(x)},${mapY(y)}`);
      }
    }
    return { c, pts: pts.join(' ') };
  });

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
            Variable Separation &amp; Integral Families
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Variable Separable Integration (<InlineMath math="g(y)dy = f(x)dx" />)
          </h4>
        </div>
        <div className="flex items-center gap-1 bg-[#080C1F] p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setModelType('concentric')}
            className={`px-2.5 py-1 rounded transition font-mono ${
              modelType === 'concentric' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-white/60'
            }`}
          >
            x² + y² = C²
          </button>
          <button
            onClick={() => setModelType('exponential')}
            className={`px-2.5 py-1 rounded transition font-mono ${
              modelType === 'exponential' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-white/60'
            }`}
          >
            y = C e^(-kx)
          </button>
        </div>
      </div>

      {modelType === 'concentric' ? (
        <div>
          <label className="text-white/60 font-mono text-xs flex justify-between mb-1">
            <span>Radius Constant <InlineMath math="C" /> (<InlineMath math="x^2 + y^2 = C^2" />):</span>
            <span className="text-emerald-300 font-bold">{radiusC.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="3.2"
            step="0.1"
            value={radiusC}
            onChange={(e) => setRadiusC(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>
      ) : null}

      <div className="relative w-full h-[260px] bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 450 260" className="w-full h-full">
          {/* Axes */}
          <line x1="35" y1={mapY(0)} x2="415" y2={mapY(0)} stroke="#334155" strokeWidth="1" />
          <line x1={mapX(0)} y1="20" x2={mapX(0)} y2="240" stroke="#334155" strokeWidth="1" />

          {modelType === 'concentric' ? (
            <>
              {/* Background family circles */}
              {[1.0, 1.8, 2.6].map((r, i) => (
                <circle
                  key={i}
                  cx={mapX(0)}
                  cy={mapY(0)}
                  r={(r / 7) * 380}
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1.5"
                  strokeDasharray="3,3"
                />
              ))}
              {/* Active Circle */}
              <circle
                cx={mapX(0)}
                cy={mapY(0)}
                r={circleRadiusPixels}
                fill="rgba(16, 185, 129, 0.15)"
                stroke="#10B981"
                strokeWidth="2.5"
              />
            </>
          ) : (
            <>
              {expCurves.map((curve, idx) => (
                <polyline
                  key={idx}
                  fill="none"
                  stroke={curve.c === 1.5 ? '#06B6D4' : '#64748B'}
                  strokeWidth={curve.c === 1.5 ? 2.5 : 1.2}
                  strokeDasharray={curve.c === 1.5 ? 'none' : '2,2'}
                  points={curve.pts}
                />
              ))}
            </>
          )}
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-white/70 font-mono">
        {modelType === 'concentric'
          ? 'Separating variables y dy = -x dx leads to integration ∫ y dy = -∫ x dx => x² + y² = C².'
          : 'Separating variables dy/y = -k dx gives ln|y| = -kx + c => y = C e^(-kx) (Radioactive Decay / Cooling).'}
      </div>
    </div>
  );
}

/**
 * Visualizer 3: Integrating Factor (I.F.) Linear ODE Collapse
 */
export function IntegratingFactorLinearVisualizer() {
  const [aCoeff, setACoeff] = useState<number>(1.0);

  // Linear ODE: dy/dx + a * y = Q(x)
  // Integrating Factor: I.F. = e^(int a dx) = e^(ax)
  // Multiplying: e^(ax) dy/dx + a e^(ax) y = d/dx [y * e^(ax)]

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-400">
            First-Order Linear Differential Equations
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Integrating Factor Collapse (<InlineMath math="\text{I.F.} = e^{\int P(x)dx}" />)
          </h4>
        </div>
        <div className="text-xs font-mono px-2.5 py-1 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
          I.F. = e^({aCoeff.toFixed(1)}x)
        </div>
      </div>

      <div>
        <label className="text-white/60 font-mono text-xs flex justify-between mb-1">
          <span>Coefficient <InlineMath math="P(x) = a" /> in <InlineMath math="\frac{dy}{dx} + a y = Q(x)" />:</span>
          <span className="text-purple-300 font-bold">{aCoeff.toFixed(1)}</span>
        </label>
        <input
          type="range"
          min="0.5"
          max="3.0"
          step="0.5"
          value={aCoeff}
          onChange={(e) => setACoeff(parseFloat(e.target.value))}
          className="w-full accent-purple-400 cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Step 1 */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
          <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">Step 1: Standard Form</span>
          <div className="text-xs text-white/90 font-mono">
            dy/dx + ({aCoeff.toFixed(1)})y = Q(x)
          </div>
          <div className="text-[11px] text-white/50">
            Identify P(x) = {aCoeff.toFixed(1)} and Q(x).
          </div>
        </div>

        {/* Step 2 */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-purple-500/20 space-y-2">
          <span className="text-[10px] font-mono text-purple-400 uppercase font-bold">Step 2: Integrating Factor</span>
          <div className="text-xs text-purple-200 font-mono font-bold">
            I.F. = e^({aCoeff.toFixed(1)}x)
          </div>
          <div className="text-[11px] text-white/50">
            Computed via <InlineMath math="e^{\int P(x)dx}" />.
          </div>
        </div>

        {/* Step 3 */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
          <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">Step 3: Product Rule Collapse</span>
          <div className="text-xs text-emerald-300 font-mono font-bold">
            d/dx [y · e^({aCoeff.toFixed(1)}x)]
          </div>
          <div className="text-[11px] text-white/50">
            LHS collapses into single exact derivative!
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 text-xs font-mono space-y-1">
        <span className="font-bold text-cyan-300 block">General Closed-Form Solution:</span>
        <div className="text-white/80 overflow-x-auto py-1">
          <InlineMath math={`y \\cdot e^{${aCoeff.toFixed(1)}x} = \\int Q(x) e^{${aCoeff.toFixed(1)}x} dx + C`} />
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 4: Order & Degree Classification Diagnostic
 */
export function OrderDegreeClassificationVisualizer() {
  const [selectedEqIndex, setSelectedEqIndex] = useState<number>(0);

  const equations = [
    {
      eq: '\\left(\\frac{d^2y}{dx^2}\\right)^3 + \\left(\\frac{dy}{dx}\\right)^4 + y = 0',
      order: 2,
      degree: '3',
      isLinear: false,
      reason: 'Highest derivative is d^2y/dx^2 (Order 2). Its highest power is 3 (Degree 3). Non-linear due to powers > 1.'
    },
    {
      eq: '\\frac{d^3y}{dx^3} + x \\frac{dy}{dx} = \\sin x',
      order: 3,
      degree: '1',
      isLinear: true,
      reason: 'Highest derivative is d^3y/dx^3 (Order 3). All derivatives and y occur to degree 1 with no products of y and derivatives.'
    },
    {
      eq: '\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = k \\frac{d^2y}{dx^2}',
      order: 2,
      degree: '2',
      isLinear: false,
      reason: 'Must clear fractional power 3/2 by squaring both sides: [1 + (y\')^2]^3 = k^2 (y\'\')^2. Highest derivative is y\'\' with power 2.'
    },
    {
      eq: '\\frac{d^2y}{dx^2} + \\sin\\left(\\frac{dy}{dx}\\right) = 0',
      order: 2,
      degree: 'Not Defined',
      isLinear: false,
      reason: 'Derivative appears inside the transcendental sine function! It cannot be written as a polynomial in derivatives, so degree does not exist.'
    }
  ];

  const current = equations[selectedEqIndex];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400">
            Taxonomy &amp; Classification Engine
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Order, Degree &amp; Linearity Diagnostic
          </h4>
        </div>
        <div className="flex items-center gap-1 bg-[#080C1F] p-1 rounded-xl border border-white/10 text-xs">
          {equations.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedEqIndex(idx)}
              className={`px-2.5 py-1 rounded transition font-mono ${
                selectedEqIndex === idx ? 'bg-rose-500/20 text-rose-300 font-bold' : 'text-white/60'
              }`}
            >
              Case {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
        <div className="text-center py-2 text-cyan-300 text-sm overflow-x-auto">
          <InlineMath math={current.eq} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-lg bg-black/40 border border-white/5">
            <span className="text-[10px] font-mono text-white/40 uppercase block">Order</span>
            <span className="text-base font-bold text-cyan-300 font-mono">{current.order}</span>
          </div>
          <div className="p-3 rounded-lg bg-black/40 border border-white/5">
            <span className="text-[10px] font-mono text-white/40 uppercase block">Degree</span>
            <span className="text-base font-bold text-amber-300 font-mono">{current.degree}</span>
          </div>
          <div className="p-3 rounded-lg bg-black/40 border border-white/5">
            <span className="text-[10px] font-mono text-white/40 uppercase block">Linearity</span>
            <span className={`text-base font-bold font-mono ${current.isLinear ? 'text-emerald-300' : 'text-rose-300'}`}>
              {current.isLinear ? 'Linear' : 'Non-Linear'}
            </span>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 text-xs text-white/70 leading-relaxed font-mono">
          <span className="font-bold text-cyan-300 block mb-0.5">IISER Diagnostic Rationale:</span>
          {current.reason}
        </div>
      </div>
    </div>
  );
}
