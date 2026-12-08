import React, { useState } from 'react';
import {
  Activity,
  Sliders,
  CheckCircle2,
  RefreshCw,
  HelpCircle,
  Eye,
  Info,
  Maximize2
} from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

type FunctionType = 'modulus' | 'signum' | 'floor' | 'fractional' | 'polynomial' | 'rational';

interface FunctionMeta {
  name: string;
  symbol: string;
  category: string;
  domain: string;
  range: string;
  parity: 'Even' | 'Odd' | 'Neither';
  continuity: string;
  description: string;
}

const FUNCTION_METAS: Record<FunctionType, FunctionMeta> = {
  modulus: {
    name: 'Modulus (Absolute Value) Function',
    symbol: 'f(x) = |x|',
    category: 'Piecewise Non-linear',
    domain: '\\mathbb{R}',
    range: '[0, \\infty)',
    parity: 'Even',
    continuity: 'Continuous everywhere on \\mathbb{R}; non-differentiable at x = 0',
    description: 'Measures the Euclidean distance of x from the origin on the real number line, always returning a non-negative magnitude.'
  },
  signum: {
    name: 'Signum (Sign) Function',
    symbol: 'f(x) = \\text{sgn}(x)',
    category: 'Piecewise Step',
    domain: '\\mathbb{R}',
    range: '\\{-1, 0, 1\\}',
    parity: 'Odd',
    continuity: 'Discontinuous at x = 0 (jump discontinuity of magnitude 2)',
    description: 'Extracts the algebraic sign of a real number: +1 for positive numbers, -1 for negative numbers, and 0 for zero.'
  },
  floor: {
    name: 'Greatest Integer (Floor / Step) Function',
    symbol: 'f(x) = [x] = \\lfloor x \\rfloor',
    category: 'Integer Step',
    domain: '\\mathbb{R}',
    range: '\\mathbb{Z}',
    parity: 'Neither',
    continuity: 'Discontinuous at every integer k \\in \\mathbb{Z} with jump = 1',
    description: 'Maps any real number x to the greatest integer less than or equal to x. Invaluable in discrete approximations and number theory.'
  },
  fractional: {
    name: 'Fractional Part Function',
    symbol: 'f(x) = \\{x\\} = x - [x]',
    category: 'Periodic Sawtooth',
    domain: '\\mathbb{R}',
    range: '[0, 1)',
    parity: 'Neither',
    continuity: 'Discontinuous at all integers k \\in \\mathbb{Z}; periodic with fundamental period T = 1',
    description: 'Extracts the non-integer residue of x. Because f(x + 1) = f(x), it produces a repeating sawtooth waveform strictly confined to [0, 1).'
  },
  polynomial: {
    name: 'Standard Quadratic Polynomial',
    symbol: 'f(x) = x^2 - 2x - 1',
    category: 'Algebraic Polynomial',
    domain: '\\mathbb{R}',
    range: '[-2, \\infty)',
    parity: 'Neither',
    continuity: 'Smooth and infinitely differentiable (C^\\infty) everywhere on \\mathbb{R}',
    description: 'A classic parabolic profile with vertex at (1, -2) and axis of symmetry x = 1.'
  },
  rational: {
    name: 'Reciprocal Rational Function',
    symbol: 'f(x) = \\frac{1}{x}',
    category: 'Rational Hyperbolic',
    domain: '\\mathbb{R} \\setminus \\{0\\}',
    range: '\\mathbb{R} \\setminus \\{0\\}',
    parity: 'Odd',
    continuity: 'Continuous on its domain; essential pole with vertical asymptote x = 0',
    description: 'A rectangular hyperbola with asymptotic decay to zero as |x| \\to \\infty and infinite divergence near the origin.'
  }
};

export const RealFunctionFamilyExplorer: React.FC = () => {
  const [selectedFunc, setSelectedFunc] = useState<FunctionType>('modulus');
  const [probeX, setProbeX] = useState<number>(1.5);
  const [scaleA, setScaleA] = useState<number>(1);
  const [shiftK, setShiftK] = useState<number>(0);

  const meta = FUNCTION_METAS[selectedFunc];

  // Helper to evaluate f(x)
  const evaluateF = (x: number): { y: number; displayMath: string; note: string } => {
    switch (selectedFunc) {
      case 'modulus': {
        const rawY = Math.abs(x);
        const y = scaleA * rawY + shiftK;
        return {
          y,
          displayMath: `f(${x.toFixed(2)}) = ${scaleA !== 1 ? `${scaleA} \\cdot ` : ''}|${x.toFixed(2)}|${shiftK !== 0 ? ` + (${shiftK})` : ''} = ${y.toFixed(2)}`,
          note: x >= 0 ? 'Since x ≥ 0, |x| = x' : 'Since x < 0, |x| = -x = -(' + x.toFixed(2) + ')'
        };
      }
      case 'signum': {
        const rawY = x > 0.0001 ? 1 : x < -0.0001 ? -1 : 0;
        const y = scaleA * rawY + shiftK;
        return {
          y,
          displayMath: `\\text{sgn}(${x.toFixed(2)}) = ${rawY}`,
          note: x > 0 ? 'Positive input yields +1' : x < 0 ? 'Negative input yields -1' : 'Zero input yields 0'
        };
      }
      case 'floor': {
        const rawY = Math.floor(x);
        const y = scaleA * rawY + shiftK;
        return {
          y,
          displayMath: `[${x.toFixed(2)}] = \\lfloor ${x.toFixed(2)} \\rfloor = ${rawY}`,
          note: `The greatest integer ≤ ${x.toFixed(2)} is ${rawY} (Notice: for negative numbers, floor rounds leftward towards -∞!)`
        };
      }
      case 'fractional': {
        const floorVal = Math.floor(x);
        const rawY = x - floorVal;
        const y = scaleA * rawY + shiftK;
        return {
          y,
          displayMath: `\\{${x.toFixed(2)}\\} = ${x.toFixed(2)} - [${x.toFixed(2)}] = ${x.toFixed(2)} - (${floorVal}) = ${rawY.toFixed(2)}`,
          note: `Always satisfies 0 ≤ {x} < 1. Here {${x.toFixed(2)}} = ${rawY.toFixed(2)}`
        };
      }
      case 'polynomial': {
        const rawY = x * x - 2 * x - 1;
        const y = scaleA * rawY + shiftK;
        return {
          y,
          displayMath: `f(${x.toFixed(2)}) = (${x.toFixed(2)})^2 - 2(${x.toFixed(2)}) - 1 = ${rawY.toFixed(2)}`,
          note: `Parabola: vertex at (1, -2). Here y = ${rawY.toFixed(2)}`
        };
      }
      case 'rational': {
        if (Math.abs(x) < 0.05) {
          return {
            y: NaN,
            displayMath: `f(${x.toFixed(2)}) = \\frac{1}{${x.toFixed(2)}} \\implies \\text{UNDEFINED}`,
            note: 'Division by zero! Vertical asymptote at x = 0.'
          };
        }
        const rawY = 1 / x;
        const y = scaleA * rawY + shiftK;
        return {
          y,
          displayMath: `f(${x.toFixed(2)}) = \\frac{1}{${x.toFixed(2)}} = ${rawY.toFixed(2)}`,
          note: `Hyperbola: reciprocal value`
        };
      }
    }
  };

  const probeEval = evaluateF(probeX);

  // SVG coordinate system mapping: x in [-4, 4], y in [-4, 4]
  // SVG viewBox: 0 0 500 320
  const svgW = 500;
  const svgH = 320;
  const minX = -4;
  const maxX = 4;
  const minY = -3.5;
  const maxY = 4.5;

  const toSvgX = (x: number) => ((x - minX) / (maxX - minX)) * svgW;
  const toSvgY = (y: number) => svgH - ((y - minY) / (maxY - minY)) * svgH;

  // Generate SVG path for the selected function
  const renderCurve = () => {
    switch (selectedFunc) {
      case 'modulus': {
        const p1 = `${toSvgX(-4)},${toSvgY(scaleA * 4 + shiftK)}`;
        const p2 = `${toSvgX(0)},${toSvgY(shiftK)}`;
        const p3 = `${toSvgX(4)},${toSvgY(scaleA * 4 + shiftK)}`;
        return (
          <polyline
            points={`${p1} ${p2} ${p3}`}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      }
      case 'signum': {
        return (
          <g>
            {/* x < 0 ray */}
            <line
              x1={toSvgX(-4)}
              y1={toSvgY(-1 * scaleA + shiftK)}
              x2={toSvgX(0)}
              y2={toSvgY(-1 * scaleA + shiftK)}
              stroke="#38bdf8"
              strokeWidth="3"
            />
            {/* Open dot at (0, -1) */}
            <circle
              cx={toSvgX(0)}
              cy={toSvgY(-1 * scaleA + shiftK)}
              r="4.5"
              fill="#0b0f19"
              stroke="#38bdf8"
              strokeWidth="2"
            />
            {/* Closed dot at (0, 0) */}
            <circle
              cx={toSvgX(0)}
              cy={toSvgY(shiftK)}
              r="4.5"
              fill="#38bdf8"
            />
            {/* x > 0 ray */}
            <line
              x1={toSvgX(0)}
              y1={toSvgY(1 * scaleA + shiftK)}
              x2={toSvgX(4)}
              y2={toSvgY(1 * scaleA + shiftK)}
              stroke="#38bdf8"
              strokeWidth="3"
            />
            {/* Open dot at (0, 1) */}
            <circle
              cx={toSvgX(0)}
              cy={toSvgY(1 * scaleA + shiftK)}
              r="4.5"
              fill="#0b0f19"
              stroke="#38bdf8"
              strokeWidth="2"
            />
          </g>
        );
      }
      case 'floor': {
        const segments: React.ReactNode[] = [];
        for (let k = -4; k <= 3; k++) {
          const yVal = scaleA * k + shiftK;
          if (yVal >= minY - 1 && yVal <= maxY + 1) {
            segments.push(
              <g key={`step-${k}`}>
                <line
                  x1={toSvgX(k)}
                  y1={toSvgY(yVal)}
                  x2={toSvgX(k + 1)}
                  y2={toSvgY(yVal)}
                  stroke="#38bdf8"
                  strokeWidth="3"
                />
                <circle
                  cx={toSvgX(k)}
                  cy={toSvgY(yVal)}
                  r="4"
                  fill="#38bdf8"
                />
                <circle
                  cx={toSvgX(k + 1)}
                  cy={toSvgY(yVal)}
                  r="4"
                  fill="#0b0f19"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
              </g>
            );
          }
        }
        return <g>{segments}</g>;
      }
      case 'fractional': {
        const segments: React.ReactNode[] = [];
        for (let k = -4; k <= 3; k++) {
          segments.push(
            <g key={`frac-${k}`}>
              <line
                x1={toSvgX(k)}
                y1={toSvgY(shiftK)}
                x2={toSvgX(k + 1)}
                y2={toSvgY(scaleA * 1 + shiftK)}
                stroke="#38bdf8"
                strokeWidth="3"
              />
              <circle
                cx={toSvgX(k)}
                cy={toSvgY(shiftK)}
                r="4"
                fill="#38bdf8"
              />
              <circle
                cx={toSvgX(k + 1)}
                cy={toSvgY(scaleA * 1 + shiftK)}
                r="4"
                fill="#0b0f19"
                stroke="#38bdf8"
                strokeWidth="2"
              />
            </g>
          );
        }
        return <g>{segments}</g>;
      }
      case 'polynomial': {
        let d = '';
        for (let px = -3.5; px <= 4.0; px += 0.05) {
          const py = scaleA * (px * px - 2 * px - 1) + shiftK;
          const sx = toSvgX(px);
          const sy = toSvgY(py);
          if (d === '') d += `M ${sx} ${sy}`;
          else d += ` L ${sx} ${sy}`;
        }
        return <path d={d} fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />;
      }
      case 'rational': {
        let dLeft = '';
        for (let px = -4.0; px <= -0.15; px += 0.05) {
          const py = scaleA * (1 / px) + shiftK;
          const sx = toSvgX(px);
          const sy = toSvgY(py);
          if (dLeft === '') dLeft += `M ${sx} ${sy}`;
          else dLeft += ` L ${sx} ${sy}`;
        }
        let dRight = '';
        for (let px = 0.15; px <= 4.0; px += 0.05) {
          const py = scaleA * (1 / px) + shiftK;
          const sx = toSvgX(px);
          const sy = toSvgY(py);
          if (dRight === '') dRight += `M ${sx} ${sy}`;
          else dRight += ` L ${sx} ${sy}`;
        }
        return (
          <g>
            <path d={dLeft} fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
            <path d={dRight} fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      }
    }
  };

  return (
    <div className="bg-[#0b0f19] border border-cyan-900/40 rounded-2xl p-4 sm:p-6 shadow-2xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-gray-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              Interactive Mathematical Laboratory 11
            </span>
            <span className="text-xs text-gray-400 font-mono">Real Analysis Core</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1 flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            Special Real-Valued Function Family Explorer
          </h3>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Probe piecewise, step, periodic, and rational functions with live parameter transformations and jump-discontinuity inspections.
          </p>
        </div>

        <button
          onClick={() => {
            setProbeX(1.5);
            setScaleA(1);
            setShiftK(0);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-700/80 text-gray-300 text-xs transition border border-gray-700 self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reset Parameters
        </button>
      </div>

      {/* Function Family Selector Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {(
          [
            { id: 'modulus', label: 'Modulus |x|' },
            { id: 'signum', label: 'Signum sgn(x)' },
            { id: 'floor', label: 'Floor [x]' },
            { id: 'fractional', label: 'Fractional {x}' },
            { id: 'polynomial', label: 'Quadratic x²-2x-1' },
            { id: 'rational', label: 'Hyperbolic 1/x' }
          ] as const
        ).map((f) => (
          <button
            key={f.id}
            onClick={() => setSelectedFunc(f.id)}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition ${
              selectedFunc === f.id
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400/30'
                : 'bg-gray-800/60 text-gray-400 hover:text-gray-200 hover:bg-gray-800 border border-gray-700/50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Main Grid: Interactive Canvas & Analysis Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        {/* SVG Graph Canvas (7 cols) */}
        <div className="lg:col-span-7 bg-[#070b13] border border-gray-800/80 rounded-xl p-4 flex flex-col justify-between relative">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
            <span className="font-mono text-cyan-300">
              Graph of <InlineMath math={meta.symbol} />
            </span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" /> Curve
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Probe Point
              </span>
            </div>
          </div>

          <div className="relative w-full aspect-[500/320] bg-[#050811] rounded-lg overflow-hidden border border-gray-900">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-full select-none"
            >
              {/* Grid Lines */}
              {[-3, -2, -1, 1, 2, 3].map((val) => (
                <g key={`grid-x-${val}`}>
                  <line
                    x1={toSvgX(val)}
                    y1={0}
                    x2={toSvgX(val)}
                    y2={svgH}
                    stroke="#1e293b"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                  <text
                    x={toSvgX(val)}
                    y={toSvgY(0) + 14}
                    fill="#64748b"
                    fontSize="10"
                    textAnchor="middle"
                    fontFamily="monospace"
                  >
                    {val}
                  </text>
                </g>
              ))}

              {[-3, -2, -1, 1, 2, 3].map((val) => (
                <g key={`grid-y-${val}`}>
                  <line
                    x1={0}
                    y1={toSvgY(val)}
                    x2={svgW}
                    y2={toSvgY(val)}
                    stroke="#1e293b"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                  <text
                    x={toSvgX(0) - 8}
                    y={toSvgY(val) + 3}
                    fill="#64748b"
                    fontSize="10"
                    textAnchor="end"
                    fontFamily="monospace"
                  >
                    {val}
                  </text>
                </g>
              ))}

              {/* Main Axes */}
              <line
                x1={0}
                y1={toSvgY(0)}
                x2={svgW}
                y2={toSvgY(0)}
                stroke="#475569"
                strokeWidth="1.5"
              />
              <line
                x1={toSvgX(0)}
                y1={0}
                x2={toSvgX(0)}
                y2={svgH}
                stroke="#475569"
                strokeWidth="1.5"
              />

              {/* Origin Label */}
              <text
                x={toSvgX(0) - 6}
                y={toSvgY(0) + 14}
                fill="#94a3b8"
                fontSize="10"
                fontFamily="monospace"
              >
                0
              </text>

              {/* Function Curve */}
              {renderCurve()}

              {/* Probe Point and Droplines */}
              {!isNaN(probeEval.y) && (
                <g>
                  {/* Vertical drop */}
                  <line
                    x1={toSvgX(probeX)}
                    y1={toSvgY(0)}
                    x2={toSvgX(probeX)}
                    y2={toSvgY(probeEval.y)}
                    stroke="#fbbf24"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  {/* Horizontal drop */}
                  <line
                    x1={toSvgX(0)}
                    y1={toSvgY(probeEval.y)}
                    x2={toSvgX(probeX)}
                    y2={toSvgY(probeEval.y)}
                    stroke="#fbbf24"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  {/* Point */}
                  <circle
                    cx={toSvgX(probeX)}
                    cy={toSvgY(probeEval.y)}
                    r="6"
                    fill="#fbbf24"
                    stroke="#0b0f19"
                    strokeWidth="2"
                    className="filter drop-shadow(0 0 6px rgba(251, 191, 36, 0.6))"
                  />
                </g>
              )}
            </svg>
          </div>

          {/* Interactive Sliders */}
          <div className="mt-4 space-y-3 pt-3 border-t border-gray-800/80">
            <div>
              <div className="flex justify-between text-xs text-gray-300 mb-1">
                <span className="flex items-center gap-1">
                  <Sliders className="w-3.5 h-3.5 text-amber-400" />
                  Probe Value <InlineMath math="x" />:
                </span>
                <span className="font-mono text-amber-300 font-semibold">{probeX.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="-3.5"
                max="3.5"
                step="0.1"
                value={probeX}
                onChange={(e) => setProbeX(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-1.5 bg-gray-700 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-0.5">
                <span>-3.5</span>
                <span>0.0</span>
                <span>+3.5</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Scale Factor <InlineMath math="a" />:</span>
                  <span className="font-mono text-cyan-300">{scaleA.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.5"
                  value={scaleA}
                  onChange={(e) => setScaleA(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-gray-700 rounded-lg"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Vertical Shift <InlineMath math="k" />:</span>
                  <span className="font-mono text-cyan-300">{shiftK.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="-2"
                  max="2"
                  step="0.5"
                  value={shiftK}
                  onChange={(e) => setShiftK(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-gray-700 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Evaluation & Analytical Properties (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          {/* Probe Evaluation Box */}
          <div className="bg-[#0e1626] border border-amber-500/30 rounded-xl p-4 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 px-2.5 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] font-mono rounded-bl-lg font-semibold border-b border-l border-amber-500/30">
              LIVE PROBE POINT
            </div>
            <h4 className="text-xs uppercase font-bold text-amber-400 tracking-wider">
              Evaluated Value at <InlineMath math={`x = ${probeX.toFixed(2)}`} />
            </h4>

            <div className="mt-2 text-center py-2 px-3 bg-[#070b13] rounded-lg border border-gray-800">
              <span className="text-sm font-mono text-white">
                <InlineMath math={probeEval.displayMath} />
              </span>
            </div>

            <p className="text-xs text-gray-300 mt-2 flex items-start gap-1.5">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{probeEval.note}</span>
            </p>
          </div>

          {/* Properties Sheet */}
          <div className="bg-[#070b13] border border-gray-800 rounded-xl p-4 space-y-3">
            <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              Theoretical Attributes
            </h4>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-gray-800">
                <span className="text-gray-400">Natural Domain:</span>
                <span className="font-mono text-cyan-300">
                  <InlineMath math={meta.domain} />
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-gray-800">
                <span className="text-gray-400">Theoretical Range:</span>
                <span className="font-mono text-cyan-300">
                  <InlineMath math={meta.range} />
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-gray-800">
                <span className="text-gray-400">Symmetry / Parity:</span>
                <span className={`font-semibold px-2 py-0.5 rounded text-[11px] ${
                  meta.parity === 'Even'
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    : meta.parity === 'Odd'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                    : 'bg-gray-800 text-gray-400'
                }`}>
                  {meta.parity}
                </span>
              </div>

              <div className="pt-1">
                <span className="text-gray-400 block mb-1">Continuity & Singularities:</span>
                <p className="text-gray-300 bg-gray-900/60 p-2 rounded text-[11px] leading-relaxed border border-gray-800">
                  {meta.continuity}
                </p>
              </div>
            </div>
          </div>

          {/* IISER Concept Tip */}
          <div className="bg-cyan-950/30 border border-cyan-800/40 rounded-xl p-3 text-xs text-cyan-200/90 leading-relaxed">
            <span className="font-semibold text-cyan-300 block mb-1 flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
              Key IISER IAT Observation:
            </span>
            {selectedFunc === 'floor' && 'Beware of negative inputs! Many students calculate [-1.2] = -1 instead of the correct value -2. The floor function always moves to the left on the number line.'}
            {selectedFunc === 'fractional' && 'Since {x} = x - [x], the fractional part is strictly confined to [0, 1). It is strictly periodic with fundamental period T = 1.'}
            {selectedFunc === 'modulus' && 'The derivative of |x| is sgn(x) for x ≠ 0. At x = 0, the function has a sharp sharp corner (cusp) and is strictly non-differentiable.'}
            {selectedFunc === 'signum' && 'Can also be represented algebraically as |x|/x for x ≠ 0, with f(0) defined separately as 0.'}
            {selectedFunc === 'polynomial' && 'All real polynomial functions have domain (-∞, ∞) and are continuously differentiable of all orders.'}
            {selectedFunc === 'rational' && 'Vertical asymptotes occur precisely at the isolated zeros of the irreducible denominator.'}
          </div>
        </div>
      </div>
    </div>
  );
};
