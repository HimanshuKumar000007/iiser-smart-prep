import React, { useMemo, useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import { BlockMath, InlineMath } from '../../MathView';
import { computeSlopeField } from '../../diffEqEngine';

type FamilyPresetId = 'logistic' | 'exp_decay' | 'parabola' | 'hyperbola';

interface FamilyConfig {
  id: FamilyPresetId;
  label: string;
  odeTex: string;
  generalTex: string;
  equilibria: { y: number; label: string }[];
  xRange: [number, number];
  yRange: [number, number];
  siblingCs: number[];
  cBounds: { min: number; max: number; step: number; defaultC: number };
  ivpBounds: { xMin: number; xMax: number; yMin: number; yMax: number; defaultX0: number; defaultY0: number };
  slopeFn: (x: number, y: number) => number | null;
  evalY: (x: number, cVal: number) => number | null;
  cFromPoint: (x0: number, y0: number) => { cVal: number; isEquilibrium: boolean; eqLabel?: string; particularTex: string };
}

const PRESETS: Record<FamilyPresetId, FamilyConfig> = {
  logistic: {
    id: 'logistic',
    label: "y' = y(1 − y)",
    odeTex: String.raw`\frac{dy}{dx} = y(1 - y)`,
    generalTex: String.raw`y(x) = \frac{1}{1 + C e^{-x}}, \quad \text{and } y = 0,\; y = 1`,
    equilibria: [
      { y: 0, label: 'y = 0 (equilibrium)' },
      { y: 1, label: 'y = 1 (equilibrium)' },
    ],
    xRange: [-3, 3],
    yRange: [-1.2, 2.2],
    siblingCs: [-1.5, -0.5, 0.4, 1.2, 2.5],
    cBounds: { min: -2.5, max: 3, step: 0.25, defaultC: 1 },
    ivpBounds: { xMin: -2, xMax: 2, yMin: -0.5, yMax: 1.8, defaultX0: 0, defaultY0: 0.5 },
    slopeFn: (_x, y) => y * (1 - y),
    evalY: (x, cVal) => {
      const den = 1 + cVal * Math.exp(-x);
      if (Math.abs(den) < 0.04) return null;
      const val = 1 / den;
      return Math.abs(val) > 6 ? null : val;
    },
    cFromPoint: (x0, y0) => {
      if (Math.abs(y0) < 0.04) {
        return { cVal: 0, isEquilibrium: true, eqLabel: 'y = 0', particularTex: 'y(x) \\equiv 0 \\text{ (Equilibrium)}' };
      }
      if (Math.abs(y0 - 1) < 0.04) {
        return { cVal: 0, isEquilibrium: true, eqLabel: 'y = 1', particularTex: 'y(x) \\equiv 1 \\text{ (Equilibrium)}' };
      }
      const cVal = ((1 - y0) / y0) * Math.exp(x0);
      return {
        cVal,
        isEquilibrium: false,
        particularTex: String.raw`y(x) = \frac{1}{1 ${cVal >= 0 ? `+ ${cVal.toFixed(2)}` : `- ${Math.abs(cVal).toFixed(2)}`} e^{-x}}`,
      };
    },
  },
  exp_decay: {
    id: 'exp_decay',
    label: "y' = −y",
    odeTex: String.raw`\frac{dy}{dx} = -y`,
    generalTex: String.raw`y(x) = C e^{-x}, \quad C \in \mathbb{R}`,
    equilibria: [{ y: 0, label: 'y = 0 (C = 0 equilibrium)' }],
    xRange: [-2.5, 2.5],
    yRange: [-2.5, 2.5],
    siblingCs: [-1.5, -0.5, 0.5, 1.5],
    cBounds: { min: -2, max: 2, step: 0.25, defaultC: 1 },
    ivpBounds: { xMin: -1.5, xMax: 1.5, yMin: -2, yMax: 2, defaultX0: 0, defaultY0: 1.5 },
    slopeFn: (_x, y) => -y,
    evalY: (x, cVal) => {
      const val = cVal * Math.exp(-x);
      return Math.abs(val) > 6 ? null : val;
    },
    cFromPoint: (x0, y0) => {
      if (Math.abs(y0) < 0.04) {
        return { cVal: 0, isEquilibrium: true, eqLabel: 'y = 0', particularTex: 'y(x) \\equiv 0 \\text{ (Equilibrium)}' };
      }
      const cVal = y0 * Math.exp(x0);
      return {
        cVal,
        isEquilibrium: false,
        particularTex: String.raw`y(x) = ${cVal.toFixed(2)} e^{-x}`,
      };
    },
  },
  parabola: {
    id: 'parabola',
    label: "y' = 2x",
    odeTex: String.raw`\frac{dy}{dx} = 2x`,
    generalTex: String.raw`y(x) = x^2 + C, \quad C \in \mathbb{R}`,
    equilibria: [],
    xRange: [-2.5, 2.5],
    yRange: [-2, 4.5],
    siblingCs: [-1.5, -0.5, 0.5, 1.5],
    cBounds: { min: -2, max: 2.5, step: 0.25, defaultC: 0.5 },
    ivpBounds: { xMin: -1.8, xMax: 1.8, yMin: -1.5, yMax: 3.5, defaultX0: 1, defaultY0: 2 },
    slopeFn: (x) => 2 * x,
    evalY: (x, cVal) => x * x + cVal,
    cFromPoint: (x0, y0) => {
      const cVal = y0 - x0 * x0;
      return {
        cVal,
        isEquilibrium: false,
        particularTex: String.raw`y(x) = x^2 ${cVal >= 0 ? `+ ${cVal.toFixed(2)}` : `- ${Math.abs(cVal).toFixed(2)}`}`,
      };
    },
  },
  hyperbola: {
    id: 'hyperbola',
    label: "y' = x / y",
    odeTex: String.raw`\frac{dy}{dx} = \frac{x}{y} \quad (y \neq 0)`,
    generalTex: String.raw`y^2 - x^2 = C \quad (y \neq 0)`,
    equilibria: [],
    xRange: [-2.6, 2.6],
    yRange: [-2.6, 2.6],
    siblingCs: [-1.5, 0.5, 1.5, -0.5],
    cBounds: { min: -2, max: 2.5, step: 0.25, defaultC: 1 },
    ivpBounds: { xMin: -1.8, xMax: 1.8, yMin: -2, yMax: 2, defaultX0: 0, defaultY0: 1.2 },
    slopeFn: (x, y) => (Math.abs(y) < 0.08 ? null : x / y),
    evalY: (x, cVal) => {
      const inside = x * x + cVal;
      if (inside <= 0.01) return null;
      return Math.sqrt(inside);
    },
    cFromPoint: (x0, y0) => {
      const safeY = Math.abs(y0) < 0.15 ? 0.5 : y0;
      const cVal = safeY * safeY - x0 * x0;
      return {
        cVal,
        isEquilibrium: false,
        particularTex: String.raw`y(x) = ${safeY >= 0 ? '' : '-'}\sqrt{x^2 ${cVal >= 0 ? `+ ${cVal.toFixed(2)}` : `- ${Math.abs(cVal).toFixed(2)}`}}`,
      };
    },
  },
};

function buildPolylinePaths(
  evalFn: (x: number) => number | null,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  toSx: (x: number) => number,
  toSy: (y: number) => number
): string[] {
  const paths: string[] = [];
  let current: string[] = [];
  let prevY: number | null = null;
  const steps = 140;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + (i / steps) * (xMax - xMin);
    const y = evalFn(x);
    if (y === null || !Number.isFinite(y) || y < yMin - 1.2 || y > yMax + 1.2) {
      if (current.length > 1) paths.push(current.join(' '));
      current = [];
      prevY = null;
      continue;
    }
    if (prevY !== null && Math.abs(y - prevY) > (yMax - yMin) * 0.5) {
      if (current.length > 1) paths.push(current.join(' '));
      current = [];
    }
    current.push(`${toSx(x).toFixed(1)},${toSy(y).toFixed(1)}`);
    prevY = y;
  }
  if (current.length > 1) paths.push(current.join(' '));
  return paths;
}

export const SolutionFamilySlopeFieldLab: React.FC = () => {
  const [presetId, setPresetId] = useState<FamilyPresetId>('logistic');
  const [mode, setMode] = useState<'general' | 'ivp'>('ivp');
  const [cParam, setCParam] = useState<number>(1);
  const [x0, setX0] = useState<number>(0);
  const [y0, setY0] = useState<number>(0.5);

  const cfg = PRESETS[presetId];

  const handleSelectPreset = (id: FamilyPresetId) => {
    const next = PRESETS[id];
    setPresetId(id);
    setCParam(next.cBounds.defaultC);
    setX0(next.ivpBounds.defaultX0);
    setY0(next.ivpBounds.defaultY0);
  };

  const ivpInfo = useMemo(() => cfg.cFromPoint(x0, y0), [cfg, x0, y0]);
  const activeC = mode === 'general' ? cParam : ivpInfo.cVal;

  const W = 460;
  const H = 264;
  const pad = { l: 38, r: 18, t: 18, b: 30 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  const [xMin, xMax] = cfg.xRange;
  const [yMin, yMax] = cfg.yRange;

  const toSx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * plotW;
  const toSy = (y: number) => pad.t + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  // Exact 6x6 direction field
  const slopeSegments = useMemo(
    () => computeSlopeField(cfg.slopeFn, xMin, xMax, yMin, yMax, 'dy_dx', 6, 6),
    [cfg, xMin, xMax, yMin, yMax]
  );

  const activeSign = presetId === 'hyperbola' && mode === 'ivp' && y0 < 0 ? -1 : 1;
  const evalActive = (x: number) => {
    if (mode === 'ivp' && ivpInfo.isEquilibrium) {
      return ivpInfo.eqLabel === 'y = 1' ? 1 : 0;
    }
    const raw = cfg.evalY(x, activeC);
    return raw === null ? null : activeSign * raw;
  };

  const activePaths = useMemo(
    () => buildPolylinePaths(evalActive, xMin, xMax, yMin, yMax, toSx, toSy),
    [cfg, activeC, activeSign, mode, ivpInfo]
  );

  const siblingPaths = useMemo(
    () =>
      cfg.siblingCs.flatMap((cSib) =>
        buildPolylinePaths((x) => cfg.evalY(x, cSib), xMin, xMax, yMin, yMax, toSx, toSy)
      ),
    [cfg, xMin, xMax, yMin, yMax]
  );

  const currentSlope = cfg.slopeFn(x0, y0);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 02 Lab: 6×6 Slope Field, General Family &amp; IVP Picker
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Direction Field Tangency, Constant C &amp; Equilibrium Curves
          </h4>
        </div>
        <button
          type="button"
          onClick={() => handleSelectPreset(presetId)}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Equation Presets & Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PRESETS) as FamilyPresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSelectPreset(id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer border ${
                presetId === id
                  ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400/50 font-bold'
                  : 'bg-[#090D22] text-white/60 border-white/10 hover:text-white'
              }`}
            >
              {PRESETS[id].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-black/40 border border-white/10">
          <button
            type="button"
            onClick={() => setMode('general')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition ${
              mode === 'general' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            General Family (C)
          </button>
          <button
            type="button"
            onClick={() => setMode('ivp')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition ${
              mode === 'ivp' ? 'bg-cyan-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Particular IVP (x₀, y₀)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* SVG 6x6 Slope Field & Curves */}
        <div className="lg:col-span-7 rounded-xl bg-[#050814] border border-white/10 p-2 overflow-hidden">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto block select-none font-mono"
            role="img"
            aria-label="6x6 slope field and solution curve family"
          >
            <defs>
              <clipPath id="sf-plot-clip">
                <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
              </clipPath>
            </defs>

            {/* Axes */}
            {xMin <= 0 && xMax >= 0 && (
              <line x1={toSx(0)} y1={pad.t} x2={toSx(0)} y2={pad.t + plotH} stroke="#334155" strokeWidth="1.2" />
            )}
            {yMin <= 0 && yMax >= 0 && (
              <line x1={pad.l} y1={toSy(0)} x2={pad.l + plotW} y2={toSy(0)} stroke="#334155" strokeWidth="1.2" />
            )}
            <rect x={pad.l} y={pad.t} width={plotW} height={plotH} fill="none" stroke="rgba(255,255,255,0.1)" />

            <g clipPath="url(#sf-plot-clip)">
              {/* Sibling Family Curves */}
              {siblingPaths.map((pts, i) => (
                <polyline
                  key={`sib-${i}`}
                  points={pts}
                  fill="none"
                  stroke="#38bdf8"
                  strokeOpacity="0.22"
                  strokeWidth="1.3"
                />
              ))}

              {/* 6x6 Direction Field Segments (36 segments) */}
              {slopeSegments.map((seg, idx) => (
                <line
                  key={`seg-${idx}`}
                  x1={toSx(seg.x1)}
                  y1={toSy(seg.y1)}
                  x2={toSx(seg.x2)}
                  y2={toSy(seg.y2)}
                  stroke="#94a3b8"
                  strokeOpacity="0.6"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              ))}

              {/* Equilibrium Solution Lines */}
              {cfg.equilibria.map((eq, idx) => (
                <g key={`eq-${idx}`}>
                  <line
                    x1={pad.l}
                    y1={toSy(eq.y)}
                    x2={pad.l + plotW}
                    y2={toSy(eq.y)}
                    stroke="#34d399"
                    strokeWidth="1.8"
                    strokeDasharray="5 4"
                  />
                  <text
                    x={pad.l + 6}
                    y={toSy(eq.y) - 5}
                    fill="#34d399"
                    fontSize="9"
                    fontWeight="bold"
                  >
                    {eq.label}
                  </text>
                </g>
              ))}

              {/* Active Highlighted Solution Curve */}
              {activePaths.map((pts, idx) => (
                <polyline
                  key={`act-${idx}`}
                  points={pts}
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2.8"
                />
              ))}

              {/* Particular IVP Anchor Point & Local Tangent */}
              {mode === 'ivp' && (
                <g>
                  {currentSlope !== null && (
                    <line
                      x1={toSx(x0 - 0.35)}
                      y1={toSy(y0 - 0.35 * currentSlope)}
                      x2={toSx(x0 + 0.35)}
                      y2={toSy(y0 + 0.35 * currentSlope)}
                      stroke="#fbbf24"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  )}
                  <circle cx={toSx(x0)} cy={toSy(y0)} r="5" fill="#fbbf24" stroke="#050814" strokeWidth="1.5" />
                  <text
                    x={Math.min(pad.l + plotW - 70, toSx(x0) + 8)}
                    y={Math.max(pad.t + 14, toSy(y0) - 8)}
                    fill="#fbbf24"
                    fontSize="9.5"
                    fontWeight="bold"
                  >
                    ({x0.toFixed(1)}, {y0.toFixed(1)})
                  </text>
                </g>
              )}
            </g>

            {/* Axis Labels */}
            <text x={pad.l + plotW - 10} y={H - 8} fill="#94a3b8" fontSize="9.5">x</text>
            <text x={12} y={pad.t + 10} fill="#94a3b8" fontSize="9.5">y</text>
            <text x={pad.l + 4} y={H - 8} fill="#64748b" fontSize="8.5">
              6×6 direction field (36 slope elements)
            </text>
          </svg>
        </div>

        {/* Right Control & Formula Panel */}
        <div className="lg:col-span-5 space-y-3">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              Equation &amp; General Family
            </div>
            <BlockMath math={`${cfg.odeTex} \\implies ${cfg.generalTex}`} className="!my-0 !py-2 text-xs" />
          </div>

          {mode === 'general' ? (
            <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Parameter Constant <InlineMath math="C" /></span>
                <span className="font-mono text-amber-300 font-bold">{cParam.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={cfg.cBounds.min}
                max={cfg.cBounds.max}
                step={cfg.cBounds.step}
                value={cParam}
                onChange={(e) => setCParam(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
              <p className="text-[11px] text-slate-400">
                Varying <InlineMath math="C" /> sweeps through the 1-parameter curve family; each curve stays tangent to every 6×6 slope segment it crosses.
              </p>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2.5">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Initial <InlineMath math="x_0" /></span>
                  <span className="font-mono text-amber-300 font-bold">{x0.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={cfg.ivpBounds.xMin}
                  max={cfg.ivpBounds.xMax}
                  step={0.1}
                  value={x0}
                  onChange={(e) => setX0(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Initial <InlineMath math="y_0" /></span>
                  <span className="font-mono text-cyan-300 font-bold">{y0.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={cfg.ivpBounds.yMin}
                  max={cfg.ivpBounds.yMax}
                  step={0.1}
                  value={y0}
                  onChange={(e) => setY0(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>

              <div className="p-2 rounded-lg bg-black/50 border border-white/10 text-xs space-y-1">
                <div className="text-[10px] font-mono text-emerald-300 uppercase font-bold">
                  Unique Particular Solution
                </div>
                <div className="text-center text-cyan-200 py-0.5">
                  <InlineMath math={ivpInfo.particularTex} />
                </div>
                <div className="text-[10px] font-mono text-slate-400">
                  Local slope at ({x0.toFixed(1)}, {y0.toFixed(1)}):{' '}
                  <span className="text-amber-300">
                    {currentSlope === null ? 'Undefined' : currentSlope.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
