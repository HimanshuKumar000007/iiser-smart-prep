import React, { useState, useMemo } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum } from '../../limitsEngine';

export const EpsilonDeltaApproachLab: React.FC = () => {
  const [funcKey, setFuncKey] = useState<'linear' | 'hole' | 'parabola'>('hole');
  const [epsilon, setEpsilon] = useState<number>(0.4);
  const [xVal, setXVal] = useState<number>(1.85);

  const config = useMemo(() => {
    switch (funcKey) {
      case 'linear':
        return {
          title: 'f(x) = 2x + 1',
          a: 2,
          L: 5,
          fn: (x: number) => 2 * x + 1,
          hasHole: false,
          calcDelta: (eps: number) => eps / 2,
          formula: 'f(x) = 2x + 1',
          xDomain: [0, 4] as [number, number],
          yDomain: [1, 9] as [number, number],
        };
      case 'hole':
        return {
          title: 'f(x) = (x^2 - 4)/(x - 2)',
          a: 2,
          L: 4,
          fn: (x: number) => (Math.abs(x - 2) < 1e-12 ? null : (x * x - 4) / (x - 2)),
          hasHole: true,
          calcDelta: (eps: number) => eps,
          formula: 'f(x) = \\frac{x^2 - 4}{x - 2} = x + 2 \\; (x \\neq 2)',
          xDomain: [0, 4] as [number, number],
          yDomain: [1, 7] as [number, number],
        };
      case 'parabola':
        return {
          title: 'f(x) = x^2',
          a: 2,
          L: 4,
          fn: (x: number) => x * x,
          hasHole: false,
          calcDelta: (eps: number) => Math.min(Math.sqrt(4 + eps) - 2, 2 - Math.sqrt(Math.max(0, 4 - eps))),
          formula: 'f(x) = x^2',
          xDomain: [0, 4] as [number, number],
          yDomain: [0, 10] as [number, number],
        };
    }
  }, [funcKey]);

  const delta = config.calcDelta(epsilon);
  const currentFx = config.fn(xVal);
  const isInsideEps = currentFx !== null && Math.abs(currentFx - config.L) < epsilon;
  const isInsideDelta = Math.abs(xVal - config.a) < delta && Math.abs(xVal - config.a) > 1e-12;

  // SVG coordinate projection
  const svgWidth = 460;
  const svgHeight = 240;
  const pad = { left: 45, right: 25, top: 25, bottom: 35 };
  const plotW = svgWidth - pad.left - pad.right;
  const plotH = svgHeight - pad.top - pad.bottom;

  const toSvgX = (x: number) => {
    const [minX, maxX] = config.xDomain;
    return pad.left + ((x - minX) / (maxX - minX)) * plotW;
  };

  const toSvgY = (y: number) => {
    const [minY, maxY] = config.yDomain;
    return pad.top + plotH - ((y - minY) / (maxY - minY)) * plotH;
  };

  // Generate SVG curve
  const curvePath = useMemo(() => {
    const pts: string[] = [];
    const steps = 80;
    const [minX, maxX] = config.xDomain;
    for (let i = 0; i <= steps; i++) {
      const x = minX + (i / steps) * (maxX - minX);
      const y = config.fn(x);
      if (y !== null) {
        const sx = toSvgX(x);
        const sy = toSvgY(y);
        pts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
      }
    }
    return pts.join(' ');
  }, [config]);

  // Numerical table approach points
  const approachPoints = useMemo(() => {
    const leftOffsets = [-0.1, -0.01, -0.001];
    const rightOffsets = [0.001, 0.01, 0.1];
    return {
      left: leftOffsets.map((off) => {
        const x = config.a + off;
        return { x, fx: config.fn(x) };
      }),
      right: rightOffsets.map((off) => {
        const x = config.a + off;
        return { x, fx: config.fn(x) };
      }),
    };
  }, [config]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      {/* Header & Function Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 01 Lab: Epsilon-Delta Limit Explorer
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Rigorous Limit &amp; Target Band Architecture
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          {(['hole', 'linear', 'parabola'] as const).map((key) => (
            <button
              key={key}
              onClick={() => {
                setFuncKey(key);
                setXVal(1.85);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                funcKey === key
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {key === 'hole' ? 'Removable Hole' : key === 'linear' ? 'Linear 2x+1' : 'Parabola x²'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive SVG Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2 rounded-xl border border-white/10 relative overflow-hidden flex flex-col items-center">
          <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-auto select-none font-mono">
            {/* Grid Lines */}
            <line
              x1={pad.left}
              y1={toSvgY(0)}
              x2={pad.left + plotW}
              y2={toSvgY(0)}
              stroke="#334155"
              strokeWidth={1}
            />
            <line
              x1={toSvgX(0)}
              y1={pad.top}
              x2={toSvgX(0)}
              y2={pad.top + plotH}
              stroke="#334155"
              strokeWidth={1}
            />

            {/* Epsilon band around L (horizontal strip) */}
            <rect
              x={pad.left}
              y={toSvgY(config.L + epsilon)}
              width={plotW}
              height={Math.abs(toSvgY(config.L - epsilon) - toSvgY(config.L + epsilon))}
              fill="#06b6d4"
              fillOpacity={0.12}
            />
            {/* L and L ± eps lines */}
            <line
              x1={pad.left}
              y1={toSvgY(config.L)}
              x2={pad.left + plotW}
              y2={toSvgY(config.L)}
              stroke="#06b6d4"
              strokeWidth={1.5}
              strokeDasharray="4 3"
            />
            <line
              x1={pad.left}
              y1={toSvgY(config.L + epsilon)}
              x2={pad.left + plotW}
              y2={toSvgY(config.L + epsilon)}
              stroke="#06b6d4"
              strokeWidth={1}
              strokeDasharray="2 2"
              opacity={0.6}
            />
            <line
              x1={pad.left}
              y1={toSvgY(config.L - epsilon)}
              x2={pad.left + plotW}
              y2={toSvgY(config.L - epsilon)}
              stroke="#06b6d4"
              strokeWidth={1}
              strokeDasharray="2 2"
              opacity={0.6}
            />

            {/* Delta band around a (vertical strip) */}
            <rect
              x={toSvgX(config.a - delta)}
              y={pad.top}
              width={Math.abs(toSvgX(config.a + delta) - toSvgX(config.a - delta))}
              height={plotH}
              fill="#10b981"
              fillOpacity={0.1}
            />
            <line
              x1={toSvgX(config.a)}
              y1={pad.top}
              x2={toSvgX(config.a)}
              y2={pad.top + plotH}
              stroke="#10b981"
              strokeWidth={1.5}
              strokeDasharray="4 3"
            />

            {/* Function Curve */}
            <path d={curvePath} fill="none" stroke="#f59e0b" strokeWidth={2.5} />

            {/* Hole or Point at (a, L) */}
            {config.hasHole ? (
              <circle
                cx={toSvgX(config.a)}
                cy={toSvgY(config.L)}
                r={4.5}
                fill="#070A18"
                stroke="#f59e0b"
                strokeWidth={2}
              />
            ) : (
              <circle cx={toSvgX(config.a)} cy={toSvgY(config.L)} r={4} fill="#f59e0b" />
            )}

            {/* Active Moving Point x on axis and curve */}
            {currentFx !== null && (
              <>
                {/* Vertical guide from xVal to curve */}
                <line
                  x1={toSvgX(xVal)}
                  y1={pad.top + plotH}
                  x2={toSvgX(xVal)}
                  y2={toSvgY(currentFx)}
                  stroke="#ec4899"
                  strokeWidth={1.5}
                  strokeDasharray="3 2"
                />
                {/* Horizontal guide from curve to y-axis */}
                <line
                  x1={pad.left}
                  y1={toSvgY(currentFx)}
                  x2={toSvgX(xVal)}
                  y2={toSvgY(currentFx)}
                  stroke="#ec4899"
                  strokeWidth={1.5}
                  strokeDasharray="3 2"
                />
                <circle
                  cx={toSvgX(xVal)}
                  cy={toSvgY(currentFx)}
                  r={5}
                  fill={isInsideEps ? '#10b981' : '#ec4899'}
                  stroke="#ffffff"
                  strokeWidth={1.5}
                />
              </>
            )}

            {/* Labels */}
            <text x={pad.left + 5} y={toSvgY(config.L) - 5} fill="#06b6d4" fontSize="10">
              L = {config.L}
            </text>
            <text x={toSvgX(config.a) + 4} y={pad.top + plotH - 6} fill="#10b981" fontSize="10">
              a = {config.a}
            </text>
            <text x={pad.left - 30} y={toSvgY(config.L + epsilon) + 3} fill="#06b6d4" fontSize="9">
              L+ε
            </text>
            <text x={pad.left - 30} y={toSvgY(config.L - epsilon) + 3} fill="#06b6d4" fontSize="9">
              L-ε
            </text>
          </svg>

          <div className="text-[10px] text-white/50 font-mono mt-1 text-center">
            Green band: (a - δ, a + δ) | Cyan band: (L - ε, L + ε)
          </div>
        </div>

        {/* Controls & Diagnostics Panel */}
        <div className="lg:col-span-5 space-y-3 text-xs">
          {/* Target Epsilon Slider */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <div className="flex items-center justify-between font-mono">
              <span className="text-cyan-300 font-bold">Target Error Window (ε):</span>
              <span className="text-white font-bold bg-cyan-500/20 px-2 py-0.5 rounded">
                ±{epsilon.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={epsilon}
              onChange={(e) => setEpsilon(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="text-[11px] text-slate-400 font-mono flex items-center justify-between">
              <span>Required δ:</span>
              <span className="text-emerald-300 font-bold">δ = {delta.toFixed(3)}</span>
            </div>
          </div>

          {/* Test Point Slider x */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <div className="flex items-center justify-between font-mono">
              <span className="text-pink-300 font-bold">Probe Point (x):</span>
              <span className="text-white font-bold bg-pink-500/20 px-2 py-0.5 rounded">
                x = {xVal.toFixed(3)}
              </span>
            </div>
            <input
              type="range"
              min="1.0"
              max="3.0"
              step="0.01"
              value={xVal}
              onChange={(e) => setXVal(parseFloat(e.target.value))}
              className="w-full accent-pink-400 cursor-pointer"
            />
            <div className="text-[11px] font-mono flex items-center justify-between pt-1">
              <span className="text-white/60">Distance |x - a|:</span>
              <span className="text-white font-bold">{Math.abs(xVal - config.a).toFixed(3)}</span>
            </div>
            <div className="text-[11px] font-mono flex items-center justify-between">
              <span className="text-white/60">Value f(x):</span>
              <span className="text-amber-300 font-bold">{currentFx !== null ? currentFx.toFixed(3) : 'undefined (hole)'}</span>
            </div>
          </div>

          {/* Condition Status */}
          <div
            className={`p-2.5 rounded-xl border text-xs font-mono space-y-1 ${
              isInsideEps
                ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
            }`}
          >
            <div className="font-bold flex items-center justify-between">
              <span>Epsilon Condition:</span>
              <span>{isInsideEps ? '✓ |f(x) - L| < ε MET' : '✗ OUTSIDE TARGET'}</span>
            </div>
            <div className="text-[10px] text-white/70">
              {isInsideDelta
                ? 'x is strictly within the delta neighborhood of a.'
                : 'x is outside delta window; adjust probe point closer to a.'}
            </div>
          </div>
        </div>
      </div>

      {/* Numerical Approach Table */}
      <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-2">
        <div className="text-xs font-mono text-cyan-300 font-bold flex items-center justify-between">
          <span>Numerical Limit Approach Table: x → {config.a}</span>
          <span className="text-[10px] text-white/40">Notice f(x) converges to {config.L} regardless of hole</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
          <div className="p-2 rounded bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-cyan-400 font-bold block border-b border-white/5 pb-1">Left-Hand Approach (x → a⁻)</span>
            {approachPoints.left.map((pt, i) => (
              <div key={i} className="flex justify-between text-slate-300">
                <span>x = {pt.x.toFixed(3)}</span>
                <span className="text-amber-300">f(x) = {fmtNum(pt.fx ?? 0)}</span>
              </div>
            ))}
          </div>
          <div className="p-2 rounded bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-emerald-400 font-bold block border-b border-white/5 pb-1">Right-Hand Approach (x → a⁺)</span>
            {approachPoints.right.map((pt, i) => (
              <div key={i} className="flex justify-between text-slate-300">
                <span>x = {pt.x.toFixed(3)}</span>
                <span className="text-amber-300">f(x) = {fmtNum(pt.fx ?? 0)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
