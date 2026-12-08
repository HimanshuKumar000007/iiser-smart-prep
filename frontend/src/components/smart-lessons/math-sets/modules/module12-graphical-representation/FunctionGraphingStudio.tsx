import React, { useState } from 'react';
import {
  Sliders,
  RefreshCw,
  Eye,
  CheckCircle2,
  Maximize2,
  Info,
  Layers,
  HelpCircle,
  TrendingUp,
  Compass
} from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

type BaseFuncType = 'quadratic' | 'cubic' | 'reciprocal' | 'sqrt' | 'modulus' | 'floor' | 'sine';

interface BaseFuncConfig {
  name: string;
  latexBase: string;
  evalRaw: (x: number) => number;
  domainStr: string;
  isContinuous: boolean;
  baseEvenOdd: 'Even' | 'Odd' | 'Neither';
}

const BASE_FUNCS: Record<BaseFuncType, BaseFuncConfig> = {
  quadratic: {
    name: 'Quadratic f(x) = x²',
    latexBase: 'x^2',
    evalRaw: (x) => x * x,
    domainStr: '\\mathbb{R}',
    isContinuous: true,
    baseEvenOdd: 'Even'
  },
  cubic: {
    name: 'Cubic f(x) = x³',
    latexBase: 'x^3',
    evalRaw: (x) => x * x * x,
    domainStr: '\\mathbb{R}',
    isContinuous: true,
    baseEvenOdd: 'Odd'
  },
  reciprocal: {
    name: 'Reciprocal f(x) = 1/x',
    latexBase: '\\frac{1}{x}',
    evalRaw: (x) => (Math.abs(x) < 0.04 ? NaN : 1 / x),
    domainStr: '\\mathbb{R} \\setminus \\{0\\}',
    isContinuous: false,
    baseEvenOdd: 'Odd'
  },
  sqrt: {
    name: 'Square Root f(x) = √x',
    latexBase: '\\sqrt{x}',
    evalRaw: (x) => (x < 0 ? NaN : Math.sqrt(x)),
    domainStr: '[0, \\infty)',
    isContinuous: true,
    baseEvenOdd: 'Neither'
  },
  modulus: {
    name: 'Modulus f(x) = |x|',
    latexBase: '|x|',
    evalRaw: (x) => Math.abs(x),
    domainStr: '\\mathbb{R}',
    isContinuous: true,
    baseEvenOdd: 'Even'
  },
  floor: {
    name: 'Floor f(x) = ⌊x⌋',
    latexBase: '\\lfloor x \\rfloor',
    evalRaw: (x) => Math.floor(x),
    domainStr: '\\mathbb{R}',
    isContinuous: false,
    baseEvenOdd: 'Neither'
  },
  sine: {
    name: 'Sine Wave f(x) = sin(x)',
    latexBase: '\\sin(x)',
    evalRaw: (x) => Math.sin(x),
    domainStr: '\\mathbb{R}',
    isContinuous: true,
    baseEvenOdd: 'Odd'
  }
};

export const FunctionGraphingStudio: React.FC = () => {
  const [selectedBase, setSelectedBase] = useState<BaseFuncType>('quadratic');
  const [paramA, setParamA] = useState<number>(1); // vertical scale
  const [paramB, setParamB] = useState<number>(1); // horizontal scale
  const [paramH, setParamH] = useState<number>(0); // horizontal shift
  const [paramK, setParamK] = useState<number>(0); // vertical shift
  const [applyAbsWhole, setApplyAbsWhole] = useState<boolean>(false); // y = |f(x)|
  const [applyAbsArg, setApplyAbsArg] = useState<boolean>(false); // y = f(|x|)

  // Diagnostic line test toggles
  const [vLineTestX, setVLineTestX] = useState<number | null>(null);
  const [hLineTestY, setHLineTestY] = useState<number | null>(null);

  const baseConfig = BASE_FUNCS[selectedBase];

  // Helper to evaluate transformed y
  const evaluateTransformed = (x: number): number => {
    // Effective input to base function:
    const effectiveX = applyAbsArg ? Math.abs(paramB * (x - paramH)) : paramB * (x - paramH);
    const rawVal = baseConfig.evalRaw(effectiveX);
    if (isNaN(rawVal)) return NaN;

    let y = paramA * rawVal + paramK;
    if (applyAbsWhole) {
      y = Math.abs(y);
    }
    return y;
  };

  // SVG coordinate transformation
  const svgW = 540;
  const svgH = 340;
  const minX = -5;
  const maxX = 5;
  const minY = -4;
  const maxY = 5;

  const toSvgX = (x: number) => ((x - minX) / (maxX - minX)) * svgW;
  const toSvgY = (y: number) => svgH - ((y - minY) / (maxY - minY)) * svgH;

  // Build LaTeX formula string for transformed function
  const buildFormulaLatex = (): string => {
    let inner = baseConfig.latexBase;
    if (paramB !== 1 || paramH !== 0 || applyAbsArg) {
      const argSign = paramH > 0 ? ` - ${paramH}` : paramH < 0 ? ` + ${Math.abs(paramH)}` : '';
      const bPrefix = paramB !== 1 ? `${paramB}` : '';
      const rawArg = `${bPrefix}(x${argSign})`;
      const finalArg = applyAbsArg ? `|${rawArg}|` : rawArg;
      if (selectedBase === 'quadratic') inner = `(${finalArg})^2`;
      else if (selectedBase === 'cubic') inner = `(${finalArg})^3`;
      else if (selectedBase === 'reciprocal') inner = `\\frac{1}{${finalArg}}`;
      else if (selectedBase === 'sqrt') inner = `\\sqrt{${finalArg}}`;
      else if (selectedBase === 'modulus') inner = `|${finalArg}|`;
      else if (selectedBase === 'floor') inner = `\\lfloor ${finalArg} \\rfloor`;
      else if (selectedBase === 'sine') inner = `\\sin(${finalArg})`;
    }
    let res = inner;
    if (paramA !== 1) {
      res = `${paramA === -1 ? '-' : paramA} \\cdot ${res}`;
    }
    if (paramK !== 0) {
      res = `${res} ${paramK > 0 ? `+ ${paramK}` : `- ${Math.abs(paramK)}`}`;
    }
    if (applyAbsWhole) {
      res = `\\left| ${res} \\right|`;
    }
    return `y = ${res}`;
  };

  // Generate paths for curves
  const generateCurvePath = (isBase: boolean): string => {
    let d = '';
    const step = 0.04;
    let prevValid = false;

    for (let px = minX; px <= maxX; px += step) {
      const py = isBase ? baseConfig.evalRaw(px) : evaluateTransformed(px);
      if (isNaN(py) || py < minY - 5 || py > maxY + 5) {
        prevValid = false;
        continue;
      }
      const sx = toSvgX(px);
      const sy = toSvgY(py);

      if (!prevValid) {
        d += ` M ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      } else {
        d += ` L ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      }
      prevValid = true;
    }
    return d;
  };

  // Count intersections for H-Line Test
  const countHLineIntersections = (testY: number): number => {
    let count = 0;
    const step = 0.05;
    for (let px = minX; px < maxX; px += step) {
      const y1 = evaluateTransformed(px);
      const y2 = evaluateTransformed(px + step);
      if (isNaN(y1) || isNaN(y2)) continue;
      if ((y1 - testY) * (y2 - testY) <= 0 && Math.abs(y1 - y2) < 2) {
        count++;
      }
    }
    return count;
  };

  const hLineCount = hLineTestY !== null ? countHLineIntersections(hLineTestY) : 0;

  return (
    <div className="bg-[#0b0f19] border border-cyan-900/40 rounded-2xl p-4 sm:p-6 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-gray-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              Interactive Mathematical Laboratory 12
            </span>
            <span className="text-xs text-gray-400 font-mono">Cartesian Graphing Studio</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            Function Graphing & Transformation Studio
          </h3>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Test shifts, dilations, reflections, absolute value operators, and horizontal/vertical line tests in real time.
          </p>
        </div>

        <button
          onClick={() => {
            setParamA(1);
            setParamB(1);
            setParamH(0);
            setParamK(0);
            setApplyAbsWhole(false);
            setApplyAbsArg(false);
            setVLineTestX(null);
            setHLineTestY(null);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-700/80 text-gray-300 text-xs transition border border-gray-700 self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reset Transformations
        </button>
      </div>

      {/* Base Function Selector */}
      <div className="mt-4 flex flex-wrap gap-2">
        {(Object.keys(BASE_FUNCS) as BaseFuncType[]).map((type) => (
          <button
            key={type}
            onClick={() => setSelectedBase(type)}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition ${
              selectedBase === type
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400/30'
                : 'bg-gray-800/60 text-gray-400 hover:text-gray-200 hover:bg-gray-800 border border-gray-700/50'
            }`}
          >
            {BASE_FUNCS[type].name}
          </button>
        ))}
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        {/* SVG Graphing Canvas (7 cols) */}
        <div className="lg:col-span-7 bg-[#070b13] border border-gray-800/80 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-gray-400 mb-2">
            <span className="font-mono text-cyan-300 font-semibold">
              <InlineMath math={buildFormulaLatex()} />
            </span>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1">
                <span className="w-3 h-0.5 bg-gray-500 border-b border-dashed inline-block" /> Base f(x)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-0.5 bg-cyan-400 inline-block" /> Transformed Curve
              </span>
            </div>
          </div>

          <div className="relative w-full aspect-[540/340] bg-[#050811] rounded-lg overflow-hidden border border-gray-900">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-full select-none"
            >
              {/* Grid Lines */}
              {[-4, -3, -2, -1, 1, 2, 3, 4].map((gx) => (
                <g key={`gx-${gx}`}>
                  <line
                    x1={toSvgX(gx)}
                    y1={0}
                    x2={toSvgX(gx)}
                    y2={svgH}
                    stroke="#1e293b"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                  <text
                    x={toSvgX(gx)}
                    y={toSvgY(0) + 14}
                    fill="#64748b"
                    fontSize="10"
                    textAnchor="middle"
                    fontFamily="monospace"
                  >
                    {gx}
                  </text>
                </g>
              ))}

              {[-3, -2, -1, 1, 2, 3, 4].map((gy) => (
                <g key={`gy-${gy}`}>
                  <line
                    x1={0}
                    y1={toSvgY(gy)}
                    x2={svgW}
                    y2={toSvgY(gy)}
                    stroke="#1e293b"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                  <text
                    x={toSvgX(0) - 8}
                    y={toSvgY(gy) + 3}
                    fill="#64748b"
                    fontSize="10"
                    textAnchor="end"
                    fontFamily="monospace"
                  >
                    {gy}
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

              {/* Origin */}
              <text
                x={toSvgX(0) - 6}
                y={toSvgY(0) + 14}
                fill="#94a3b8"
                fontSize="10"
                fontFamily="monospace"
              >
                0
              </text>

              {/* Base Curve (Ghost Dashed) */}
              <path
                d={generateCurvePath(true)}
                fill="none"
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Transformed Curve */}
              <path
                d={generateCurvePath(false)}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3"
                strokeLinecap="round"
                className="filter drop-shadow(0 0 6px rgba(56, 189, 248, 0.4))"
              />

              {/* Vertical Line Test Overlay */}
              {vLineTestX !== null && (
                <g>
                  <line
                    x1={toSvgX(vLineTestX)}
                    y1={0}
                    x2={toSvgX(vLineTestX)}
                    y2={svgH}
                    stroke="#f43f5e"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                  <circle
                    cx={toSvgX(vLineTestX)}
                    cy={toSvgY(evaluateTransformed(vLineTestX))}
                    r="5"
                    fill="#f43f5e"
                  />
                  <text
                    x={toSvgX(vLineTestX) + 6}
                    y={30}
                    fill="#fda4af"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    x = {vLineTestX.toFixed(1)} (Passes V-Test: ≤ 1 point)
                  </text>
                </g>
              )}

              {/* Horizontal Line Test Overlay */}
              {hLineTestY !== null && (
                <g>
                  <line
                    x1={0}
                    y1={toSvgY(hLineTestY)}
                    x2={svgW}
                    y2={toSvgY(hLineTestY)}
                    stroke="#fbbf24"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                  <text
                    x={svgW - 12}
                    y={toSvgY(hLineTestY) - 6}
                    fill="#fde68a"
                    fontSize="10"
                    textAnchor="end"
                    fontFamily="monospace"
                  >
                    y = {hLineTestY.toFixed(1)} ({hLineCount} {hLineCount === 1 ? 'intersection' : 'intersections'})
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Transformation Sliders (2x2 grid) */}
          <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-gray-800">
            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Vertical Shift <InlineMath math="k" /> (Up/Down):</span>
                <span className="font-mono text-cyan-300 font-semibold">{paramK > 0 ? `+${paramK}` : paramK}</span>
              </div>
              <input
                type="range"
                min="-3"
                max="3"
                step="0.5"
                value={paramK}
                onChange={(e) => setParamK(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-gray-700 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Horizontal Shift <InlineMath math="h" /> (Right/Left):</span>
                <span className="font-mono text-cyan-300 font-semibold">{paramH > 0 ? `+${paramH}` : paramH}</span>
              </div>
              <input
                type="range"
                min="-3"
                max="3"
                step="0.5"
                value={paramH}
                onChange={(e) => setParamH(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-gray-700 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Vertical Scale <InlineMath math="a" /> (Stretch/Flip):</span>
                <span className="font-mono text-cyan-300 font-semibold">{paramA}</span>
              </div>
              <input
                type="range"
                min="-2"
                max="2"
                step="0.5"
                value={paramA}
                onChange={(e) => setParamA(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-gray-700 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Horizontal Scale <InlineMath math="b" />:</span>
                <span className="font-mono text-cyan-300 font-semibold">{paramB}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.5"
                value={paramB}
                onChange={(e) => setParamB(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-gray-700 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Transformation Operators & Geometric Diagnostics (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          {/* Absolute Value Transformation Switches */}
          <div className="bg-[#0e1626] border border-cyan-800/40 rounded-xl p-4 space-y-3">
            <h4 className="text-xs uppercase font-bold text-cyan-300 tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              Absolute Value Graph Operators
            </h4>

            <div className="space-y-2">
              <label className="flex items-center justify-between p-2.5 rounded-lg bg-[#070b13] border border-gray-800 cursor-pointer hover:border-gray-700 transition">
                <div>
                  <span className="text-xs font-semibold text-white block">
                    <InlineMath math="y = |f(x)|" /> (Upward Fold)
                  </span>
                  <span className="text-[11px] text-gray-400">
                    Reflects any portion below the x-axis upward into y ≥ 0.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={applyAbsWhole}
                  onChange={(e) => setApplyAbsWhole(e.target.checked)}
                  className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-lg bg-[#070b13] border border-gray-800 cursor-pointer hover:border-gray-700 transition">
                <div>
                  <span className="text-xs font-semibold text-white block">
                    <InlineMath math="y = f(|x|)" /> (Even Mirror)
                  </span>
                  <span className="text-[11px] text-gray-400">
                    Erases x &lt; 0 and mirrors the right half (x ≥ 0) across the y-axis.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={applyAbsArg}
                  onChange={(e) => setApplyAbsArg(e.target.checked)}
                  className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Geometric Tests Console */}
          <div className="bg-[#070b13] border border-gray-800 rounded-xl p-4 space-y-3">
            <h4 className="text-xs uppercase font-bold text-amber-400 tracking-wider flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Geometric Line Tests
            </h4>

            {/* Vertical Line Test Toggle */}
            <div>
              <div className="flex items-center justify-between text-xs text-gray-300 mb-1">
                <span>Vertical Line Test (Function Verification):</span>
                <button
                  onClick={() => setVLineTestX(vLineTestX === null ? 1.0 : null)}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                    vLineTestX !== null
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  {vLineTestX !== null ? 'Active' : 'Enable'}
                </button>
              </div>
              {vLineTestX !== null && (
                <div className="mt-1">
                  <input
                    type="range"
                    min="-4"
                    max="4"
                    step="0.2"
                    value={vLineTestX}
                    onChange={(e) => setVLineTestX(parseFloat(e.target.value))}
                    className="w-full accent-rose-400 cursor-pointer h-1.5 bg-gray-700 rounded-lg"
                  />
                  <span className="text-[10px] text-rose-300 block mt-0.5">
                    Result: Single intersection per x-value → Valid single-valued function.
                  </span>
                </div>
              )}
            </div>

            {/* Horizontal Line Test Toggle */}
            <div className="pt-2 border-t border-gray-800/80">
              <div className="flex items-center justify-between text-xs text-gray-300 mb-1">
                <span>Horizontal Line Test (Injectivity / Invertibility):</span>
                <button
                  onClick={() => setHLineTestY(hLineTestY === null ? 1.0 : null)}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                    hLineTestY !== null
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  {hLineTestY !== null ? 'Active' : 'Enable'}
                </button>
              </div>
              {hLineTestY !== null && (
                <div className="mt-1">
                  <input
                    type="range"
                    min="-3"
                    max="4"
                    step="0.2"
                    value={hLineTestY}
                    onChange={(e) => setHLineTestY(parseFloat(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer h-1.5 bg-gray-700 rounded-lg"
                  />
                  <div className="flex items-center gap-1.5 mt-1 text-[11px]">
                    <span className={`px-2 py-0.5 rounded font-semibold ${
                      hLineCount <= 1
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}>
                      {hLineCount <= 1 ? 'One-to-One (Injective)' : 'Many-to-One (Non-Injective)'}
                    </span>
                    <span className="text-gray-400">
                      ({hLineCount} {hLineCount === 1 ? 'hit' : 'hits'})
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* IISER Exam Master Takeaway */}
          <div className="bg-cyan-950/30 border border-cyan-800/40 rounded-xl p-3 text-xs text-cyan-200/90 leading-relaxed">
            <span className="font-semibold text-cyan-300 block mb-1 flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
              IISER IAT Transformation Theorem:
            </span>
            Graph of <InlineMath math="y = f(x - h)" /> translates the curve <span className="text-cyan-300 font-semibold">RIGHT</span> by <InlineMath math="h" /> units if <InlineMath math="h > 0" />, because each <InlineMath math="x" /> must be larger to feed the same value into <InlineMath math="f" />.
          </div>
        </div>
      </div>
    </div>
  );
};
