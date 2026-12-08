import React, { useMemo, useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { evalPolyWithDerivatives, diffQuotientDiagnostic } from '../../diffEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

type PresetId = 'parabola' | 'cubic' | 'sine' | 'sqrt' | 'mvt';

interface PresetDef {
  id: PresetId;
  label: string;
  tex: string;
  derivTex: string;
  fn: (x: number) => number | null;
  df: (x: number) => number | null;
  xRange: [number, number];
  yRange: [number, number];
  defaultX0: number;
}

const PRESETS: PresetDef[] = [
  {
    id: 'parabola',
    label: '0.5x²',
    tex: String.raw`f(x) = \frac{1}{2}x^2`,
    derivTex: String.raw`f'(x) = x`,
    fn: (x) => evalPolyWithDerivatives([0, 0, 0.5], x).f,
    df: (x) => evalPolyWithDerivatives([0, 0, 0.5], x).f1,
    xRange: [-2.5, 3.5],
    yRange: [-0.8, 5.2],
    defaultX0: 1.2,
  },
  {
    id: 'cubic',
    label: '0.35x³ - x',
    tex: String.raw`f(x) = 0.35x^3 - x`,
    derivTex: String.raw`f'(x) = 1.05x^2 - 1`,
    fn: (x) => evalPolyWithDerivatives([0, -1, 0, 0.35], x).f,
    df: (x) => evalPolyWithDerivatives([0, -1, 0, 0.35], x).f1,
    xRange: [-2.6, 2.8],
    yRange: [-2.2, 3.4],
    defaultX0: 1.0,
  },
  {
    id: 'sine',
    label: '2 sin(x)',
    tex: String.raw`f(x) = 2\sin(x)`,
    derivTex: String.raw`f'(x) = 2\cos(x)`,
    fn: (x) => 2 * Math.sin(x),
    df: (x) => 2 * Math.cos(x),
    xRange: [-2.8, 3.6],
    yRange: [-2.6, 2.8],
    defaultX0: 0.6,
  },
  {
    id: 'sqrt',
    label: '2√(x + 2)',
    tex: String.raw`f(x) = 2\sqrt{x + 2}`,
    derivTex: String.raw`f'(x) = \frac{1}{\sqrt{x + 2}}`,
    fn: (x) => (x + 2 >= 0 ? 2 * Math.sqrt(x + 2) : null),
    df: (x) => (x + 2 > 1e-6 ? 1 / Math.sqrt(x + 2) : null),
    xRange: [-2.2, 3.8],
    yRange: [-0.5, 5.2],
    defaultX0: 0.5,
  },
  {
    id: 'mvt',
    label: 'LMVT Chord',
    tex: String.raw`f(x) = 0.5x^3 - 1.5x + 1.5 \text{ on } [-1.5, 2.0]`,
    derivTex: String.raw`f'(c) = \frac{f(b)-f(a)}{b-a}`,
    fn: (x) => evalPolyWithDerivatives([1.5, -1.5, 0, 0.5], x).f,
    df: (x) => evalPolyWithDerivatives([1.5, -1.5, 0, 0.5], x).f1,
    xRange: [-2.2, 2.8],
    yRange: [-0.5, 4.0],
    defaultX0: 1.15,
  },
];

export const SecantTangentLimitLab: React.FC<{ defaultPreset?: PresetId }> = ({
  defaultPreset = 'parabola',
}) => {
  const [presetId, setPresetId] = useState<PresetId>(defaultPreset);
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const [x0, setX0] = useState<number>(preset.defaultX0);
  const [hRaw, setHRaw] = useState<number>(1.0);
  const [showTangent, setShowTangent] = useState<boolean>(true);
  const [showTriangle, setShowTriangle] = useState<boolean>(true);

  // Prevent exact h = 0
  const h = Math.abs(hRaw) < 0.01 ? (hRaw >= 0 ? 0.01 : -0.01) : hRaw;

  // MVT fixed endpoints
  const mvtA = -1.5;
  const mvtB = 2.0;
  const isMvt = presetId === 'mvt';

  const calc = useMemo(() => {
    if (isMvt) {
      const fa = preset.fn(mvtA) ?? 0;
      const fb = preset.fn(mvtB) ?? 0;
      const secSlope = (fb - fa) / (mvtB - mvtA);
      // 1.5 c^2 - 1.5 = secSlope => c^2 = (secSlope + 1.5)/1.5
      const exactC = Math.sqrt(Math.max(0, (secSlope + 1.5) / 1.5));
      const fc = preset.fn(x0);
      const tanSlope = preset.df(x0);
      return {
        pX: mvtA,
        pY: fa,
        qX: mvtB,
        qY: fb,
        secSlope,
        tanSlope,
        cX: x0,
        cY: fc,
        exactC,
        diag: diffQuotientDiagnostic(preset.fn, x0, 1e-4),
      };
    }

    const pY = preset.fn(x0);
    const qX = x0 + h;
    const qY = preset.fn(qX);
    const secSlope = pY !== null && qY !== null ? (qY - pY) / h : null;
    const tanSlope = preset.df(x0);
    return {
      pX: x0,
      pY,
      qX,
      qY,
      secSlope,
      tanSlope,
      cX: x0,
      cY: pY,
      exactC: null as number | null,
      diag: diffQuotientDiagnostic(preset.fn, x0, 1e-4),
    };
  }, [preset, isMvt, x0, h]);

  const W = 460;
  const H = 260;
  const pad = { l: 40, r: 20, t: 20, b: 30 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const [xMin, xMax] = preset.xRange;
  const [yMin, yMax] = preset.yRange;

  const toSx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * plotW;
  const toSy = (y: number) => pad.t + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  const curvePath = useMemo(() => {
    const segs: string[] = [];
    const steps = 140;
    let started = false;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const y = preset.fn(x);
      if (y === null || !Number.isFinite(y) || y < yMin - 2 || y > yMax + 2) {
        started = false;
        continue;
      }
      segs.push(`${started ? 'L' : 'M'} ${toSx(x).toFixed(1)} ${toSy(y).toFixed(1)}`);
      started = true;
    }
    return segs.join(' ');
  }, [preset, xMin, xMax, yMin, yMax]);

  const makeLineSegment = (px: number, py: number, m: number | null) => {
    if (m === null || !Number.isFinite(m)) return null;
    const xl = xMin;
    const xr = xMax;
    return {
      x1: toSx(xl),
      y1: toSy(py + m * (xl - px)),
      x2: toSx(xr),
      y2: toSy(py + m * (xr - px)),
    };
  };

  const secLine =
    calc.pY !== null && calc.secSlope !== null
      ? makeLineSegment(calc.pX, calc.pY, calc.secSlope)
      : null;
  const tanLine =
    showTangent && calc.cY !== null && calc.tanSlope !== null
      ? makeLineSegment(calc.cX, calc.cY, calc.tanSlope)
      : null;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            {isMvt ? 'Module 10 Lab · Lagrange Mean Value Theorem' : 'Module 01 Lab · Secant-to-Tangent Convergence'}
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            {isMvt
              ? 'Chord Slope Equal to Instantaneous Tangent Slope'
              : 'Difference Quotient Limit as Step h → 0'}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPresetId(p.id);
                setX0(p.defaultX0);
              }}
              className={`px-2 py-1 rounded-lg text-[11px] font-mono transition cursor-pointer ${
                presetId === p.id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono">
            <defs>
              <clipPath id="secant-plot-clip">
                <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
              </clipPath>
            </defs>

            {/* Axes */}
            {yMin <= 0 && yMax >= 0 && (
              <line x1={pad.l} y1={toSy(0)} x2={pad.l + plotW} y2={toSy(0)} stroke="#334155" strokeWidth={1.2} />
            )}
            {xMin <= 0 && xMax >= 0 && (
              <line x1={toSx(0)} y1={pad.t} x2={toSx(0)} y2={pad.t + plotH} stroke="#334155" strokeWidth={1.2} />
            )}
            <rect x={pad.l} y={pad.t} width={plotW} height={plotH} fill="none" stroke="rgba(255,255,255,0.08)" />

            <g clipPath="url(#secant-plot-clip)">
              {/* Curve */}
              <path d={curvePath} fill="none" stroke="#38bdf8" strokeWidth={2.5} />

              {/* Rise / Run triangle */}
              {showTriangle && calc.pY !== null && calc.qY !== null && (
                <>
                  <line
                    x1={toSx(calc.pX)}
                    y1={toSy(calc.pY)}
                    x2={toSx(calc.qX)}
                    y2={toSy(calc.pY)}
                    stroke="#10b981"
                    strokeWidth={1.5}
                    strokeDasharray="4 3"
                  />
                  <line
                    x1={toSx(calc.qX)}
                    y1={toSy(calc.pY)}
                    x2={toSx(calc.qX)}
                    y2={toSy(calc.qY)}
                    stroke="#ec4899"
                    strokeWidth={1.5}
                    strokeDasharray="4 3"
                  />
                </>
              )}

              {/* True Tangent Line */}
              {tanLine && (
                <line
                  x1={tanLine.x1}
                  y1={tanLine.y1}
                  x2={tanLine.x2}
                  y2={tanLine.y2}
                  stroke="#f59e0b"
                  strokeWidth={2}
                  strokeDasharray="6 3"
                />
              )}

              {/* Secant Chord Line */}
              {secLine && (
                <line
                  x1={secLine.x1}
                  y1={secLine.y1}
                  x2={secLine.x2}
                  y2={secLine.y2}
                  stroke="#22d3ee"
                  strokeWidth={2}
                />
              )}
            </g>

            {/* Points P, Q, and C */}
            {calc.pY !== null && (
              <>
                <circle cx={toSx(calc.pX)} cy={toSy(calc.pY)} r={5} fill="#fbbf24" stroke="#070A18" strokeWidth={1.5} />
                <text x={toSx(calc.pX) - 10} y={toSy(calc.pY) - 9} fill="#fbbf24" fontSize="10" fontWeight="bold">
                  {isMvt ? 'A' : 'P'}
                </text>
              </>
            )}
            {calc.qY !== null && (
              <>
                <circle cx={toSx(calc.qX)} cy={toSy(calc.qY)} r={4.5} fill="#22d3ee" stroke="#070A18" strokeWidth={1.5} />
                <text x={toSx(calc.qX) + 6} y={toSy(calc.qY) - 6} fill="#22d3ee" fontSize="10" fontWeight="bold">
                  {isMvt ? 'B' : 'Q'}
                </text>
              </>
            )}
            {isMvt && calc.cY !== null && (
              <>
                <circle cx={toSx(calc.cX)} cy={toSy(calc.cY)} r={5} fill="#f43f5e" stroke="#ffffff" strokeWidth={1.5} />
                <text x={toSx(calc.cX) + 7} y={toSy(calc.cY) + 12} fill="#fb7185" fontSize="10" fontWeight="bold">
                  c
                </text>
              </>
            )}

            {/* Legend */}
            <text x={pad.l + 8} y={pad.t + 14} fill="#22d3ee" fontSize="9.5">
              {isMvt ? '— Secant AB' : '— Secant PQ'}
            </text>
            {showTangent && (
              <text x={pad.l + 96} y={pad.t + 14} fill="#f59e0b" fontSize="9.5">
                -- Tangent at {isMvt ? 'c' : 'x₀'}
              </text>
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-center">
            <BlockMath math={`${preset.tex}, \\quad ${preset.derivTex}`} className="!my-1 !py-2" />
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-amber-300 font-bold">{isMvt ? 'Test Point c:' : 'Base Point x₀:'}</span>
                <span className="text-white font-bold">{fmtNum(x0, 2)}</span>
              </div>
              <input
                type="range"
                min={isMvt ? mvtA + 0.1 : preset.id === 'sqrt' ? -1.4 : -1.8}
                max={isMvt ? mvtB - 0.1 : 2.2}
                step="0.05"
                value={x0}
                onChange={(e) => setX0(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            {!isMvt ? (
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-cyan-300 font-bold">Step Offset h:</span>
                  <span className="text-white font-bold">h = {fmtNum(h, 3)}</span>
                </div>
                <input
                  type="range"
                  min="-1.2"
                  max="1.2"
                  step="0.02"
                  value={hRaw}
                  onChange={(e) => setHRaw(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
                <div className="flex flex-wrap gap-1 pt-1">
                  {[-0.5, -0.1, -0.01, 0.01, 0.1, 0.5, 1.0].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setHRaw(val)}
                      className={`px-2 py-0.5 rounded text-[10px] border cursor-pointer ${
                        Math.abs(h - val) < 0.005
                          ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                          : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                      }`}
                    >
                      {val > 0 ? `+${val}` : val}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              calc.exactC !== null && (
                <button
                  type="button"
                  onClick={() => setX0(Number(calc.exactC!.toFixed(3)))}
                  className="w-full py-1.5 px-3 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 font-semibold cursor-pointer transition"
                >
                  Snap c to Exact LMVT Point (c ≈ {fmtNum(calc.exactC, 3)})
                </button>
              )
            )}

            <div className="flex gap-3 pt-1 text-[11px] font-sans">
              <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTangent}
                  onChange={(e) => setShowTangent(e.target.checked)}
                  className="accent-amber-400"
                />
                Show Tangent
              </label>
              <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTriangle}
                  onChange={(e) => setShowTriangle(e.target.checked)}
                  className="accent-emerald-400"
                />
                Show Δx, Δy
              </label>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/25 space-y-1.5 text-[11px]">
            <div className="flex justify-between text-cyan-300">
              <span>{isMvt ? 'Secant Slope [f(b)-f(a)]/(b-a):' : 'Secant Slope [f(x₀+h)-f(x₀)]/h:'}</span>
              <span className="font-bold">{calc.secSlope !== null ? fmtNum(calc.secSlope, 5) : 'undef'}</span>
            </div>
            <div className="flex justify-between text-amber-300">
              <span>Tangent Slope <InlineMath math={isMvt ? "f'(c)" : "f'(x_0)"} />:</span>
              <span className="font-bold">{calc.tanSlope !== null ? fmtNum(calc.tanSlope, 5) : 'undef'}</span>
            </div>
            {calc.secSlope !== null && calc.tanSlope !== null && (
              <div className="flex justify-between text-emerald-300 border-t border-white/10 pt-1">
                <span>Slope Gap |m_sec - m_tan|:</span>
                <span className="font-bold">{fmtNum(Math.abs(calc.secSlope - calc.tanSlope), 5)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
