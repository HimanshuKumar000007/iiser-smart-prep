import React, { useMemo, useState } from 'react';
import { Maximize2, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { BlockMath, InlineMath } from '../../MathView';
import { analyzeHomogeneousPreset } from '../../diffEqEngine';

type HomogPresetId = '1_plus_y_over_x' | 'v_plus_v2' | 'y_over_x' | 'x_plus_y_nonhomog';

const PRESETS: { id: HomogPresetId; label: string; isHomog: boolean }[] = [
  { id: '1_plus_y_over_x', label: "y' = (x + y)/x", isHomog: true },
  { id: 'v_plus_v2', label: "y' = y/x + (y/x)²", isHomog: true },
  { id: 'y_over_x', label: "y' = y/x (Degenerate)", isHomog: true },
  { id: 'x_plus_y_nonhomog', label: "y' = x + y (Trap)", isHomog: false },
];

export const HomogeneousScalingLab: React.FC = () => {
  const [presetId, setPresetId] = useState<HomogPresetId>('1_plus_y_over_x');
  const [lambda, setLambda] = useState<number>(1.75);
  const [x0, setX0] = useState<number>(1.0);
  const [y0, setY0] = useState<number>(0.8);

  const info = useMemo(() => analyzeHomogeneousPreset(presetId, lambda), [presetId, lambda]);

  const baseSlope = useMemo(() => info.slopeFn(x0, y0), [info, x0, y0]);
  const scaledSlope = useMemo(() => info.slopeFn(lambda * x0, lambda * y0), [info, lambda, x0, y0]);
  const isInvariant =
    baseSlope !== null && scaledSlope !== null && Math.abs(baseSlope - scaledSlope) < 1e-6;

  // SVG viewport: x in [0, 3.6], y in [-2.4, 3.2]
  const W = 440;
  const H = 250;
  const pad = { l: 34, r: 16, t: 16, b: 26 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const xMin = -0.3;
  const xMax = 3.6;
  const yMin = -2.2;
  const yMax = 3.2;

  const toSx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * plotW;
  const toSy = (y: number) => pad.t + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  const drawTangentSegment = (px: number, py: number, slope: number | null, color: string) => {
    if (slope === null || !Number.isFinite(slope)) return null;
    const len = 0.42;
    const mag = Math.hypot(1, slope);
    const dx = (1 / mag) * len;
    const dy = (slope / mag) * len;
    return (
      <line
        x1={toSx(px - dx)}
        y1={toSy(py - dy)}
        x2={toSx(px + dx)}
        y2={toSy(py + dy)}
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    );
  };

  // Sample 2 curves from solution family
  const sampleCurve = (cVal: number) => {
    const pts: string[] = [];
    for (let i = 1; i <= 90; i++) {
      const x = 0.08 + (i / 90) * (xMax - 0.12);
      const y = info.evalCurve(x, cVal);
      if (y !== null && Number.isFinite(y) && y >= yMin - 0.5 && y <= yMax + 0.5) {
        pts.push(`${toSx(x).toFixed(1)},${toSy(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  };

  const sxBase = x0;
  const syBase = y0;
  const sxScaled = lambda * x0;
  const syScaled = lambda * y0;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 05 Lab: Ray Scaling Invariance &amp; y = vx Reduction
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Testing F(λx, λy) = F(x, y) Along Rays &amp; Separating F(v) − v
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setLambda(1.75);
            setX0(1.0);
            setY0(0.8);
          }}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer border ${
              presetId === p.id
                ? p.isHomog
                  ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400/50 font-bold'
                  : 'bg-rose-500/20 text-rose-200 border-rose-400/50 font-bold'
                : 'bg-[#090D22] text-white/60 border-white/10 hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left: Scaling Ray SVG + Controls */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-xl bg-[#050814] border border-white/10 p-2 overflow-hidden">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block select-none font-mono" role="img" aria-label="Homogeneous ray scaling slope invariance">
              <defs>
                <clipPath id="homog-clip">
                  <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              <line x1={toSx(0)} y1={pad.t} x2={toSx(0)} y2={pad.t + plotH} stroke="#334155" strokeWidth="1.2" />
              <line x1={pad.l} y1={toSy(0)} x2={pad.l + plotW} y2={toSy(0)} stroke="#334155" strokeWidth="1.2" />
              <rect x={pad.l} y={pad.t} width={plotW} height={plotH} fill="none" stroke="rgba(255,255,255,0.1)" />

              <g clipPath="url(#homog-clip)">
                {/* Faint Solution Curves */}
                {[-0.5, 0.5, 1.5].map((cVal, i) => (
                  <polyline
                    key={`hc-${i}`}
                    points={sampleCurve(cVal)}
                    fill="none"
                    stroke="#38bdf8"
                    strokeOpacity="0.24"
                    strokeWidth="1.3"
                  />
                ))}

                {/* Ray from origin through (x0, y0) and (lambda*x0, lambda*y0) */}
                <line
                  x1={toSx(0)}
                  y1={toSy(0)}
                  x2={toSx(3.4)}
                  y2={toSy((y0 / x0) * 3.4)}
                  stroke="#94a3b8"
                  strokeOpacity="0.45"
                  strokeWidth="1.3"
                  strokeDasharray="4 4"
                />

                {/* Tangent Bars at P and lambda*P */}
                {drawTangentSegment(sxBase, syBase, baseSlope, '#22d3ee')}
                {drawTangentSegment(sxScaled, syScaled, scaledSlope, isInvariant ? '#fbbf24' : '#fb7185')}

                {/* Points */}
                <circle cx={toSx(sxBase)} cy={toSy(syBase)} r="4.5" fill="#22d3ee" stroke="#050814" strokeWidth="1.5" />
                <text x={toSx(sxBase) + 7} y={toSy(syBase) - 7} fill="#22d3ee" fontSize="9.5" fontWeight="bold">
                  (x₀, y₀) m={baseSlope !== null ? baseSlope.toFixed(2) : '—'}
                </text>

                <circle
                  cx={toSx(sxScaled)}
                  cy={toSy(syScaled)}
                  r="4.5"
                  fill={isInvariant ? '#fbbf24' : '#fb7185'}
                  stroke="#050814"
                  strokeWidth="1.5"
                />
                <text
                  x={Math.min(pad.l + plotW - 125, toSx(sxScaled) + 7)}
                  y={Math.min(pad.t + plotH - 8, toSy(syScaled) + 14)}
                  fill={isInvariant ? '#fbbf24' : '#fb7185'}
                  fontSize="9.5"
                  fontWeight="bold"
                >
                  (λx₀, λy₀) m={scaledSlope !== null ? scaledSlope.toFixed(2) : '—'}
                </text>
              </g>

              <text x={pad.l + 6} y={pad.t + 14} fill={isInvariant ? '#34d399' : '#fb7185'} fontSize="9.5" fontWeight="bold">
                {isInvariant
                  ? `Parallel Slopes! F(λx, λy) = F(x, y) (deg 0, v = y/x = ${(y0 / x0).toFixed(2)})`
                  : `Slope Changed! F(λx, λy) ≠ F(x, y) (Not Degree-0 Homogeneous)`}
              </text>
            </svg>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 flex items-center gap-1">
                  <Maximize2 className="w-3 h-3 text-amber-400" /> Scaling Factor <InlineMath math="\lambda" />
                </span>
                <span className="font-mono text-amber-300 font-bold">{lambda.toFixed(2)}×</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.25}
                step={0.25}
                value={lambda}
                onChange={(e) => setLambda(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300"><InlineMath math="x_0" /></span>
                  <span className="font-mono text-cyan-300">{x0.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={0.6}
                  max={1.4}
                  step={0.1}
                  value={x0}
                  onChange={(e) => setX0(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300"><InlineMath math="y_0" /></span>
                  <span className="font-mono text-cyan-300">{y0.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-0.8}
                  max={1.3}
                  step={0.1}
                  value={y0}
                  onChange={(e) => setY0(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Scaling Test + y=vx Reduction Flow */}
        <div className="lg:col-span-6 space-y-2.5 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold flex items-center gap-1.5">
              {info.isHomogeneousRatioType ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <XCircle className="w-3.5 h-3.5 text-rose-400" />
              )}
              1. Degree-Zero Scaling Check
            </div>
            <BlockMath math={info.equationTex} className="!my-0 !py-1.5" />
            <div className="text-center p-1.5 rounded bg-black/50 border border-white/5 overflow-x-auto">
              <InlineMath math={info.scalingCheckTex} />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-amber-300 font-bold">
              2. Substitute y = vx (Product Rule)
            </div>
            <div className="text-center p-1.5 rounded bg-black/50 border border-white/5 text-amber-200">
              <InlineMath math={info.fOfVTex} />
            </div>
            <div className="text-center p-1.5 rounded bg-black/50 border border-white/5 text-cyan-200 overflow-x-auto">
              <InlineMath math={info.reducedSeparableTex} />
            </div>
            {info.constantRatioSolutions.length > 0 && (
              <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[11px]">
                <strong>Constant Ratio Check (F(v) = v):</strong> {info.constantRatioSolutions[0]}
              </div>
            )}
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-emerald-300 font-bold">
              3. Integrate &amp; Back-Substitute v = y/x
            </div>
            <div className="text-center p-1.5 rounded bg-black/50 border border-white/5">
              <InlineMath math={info.integratedVTex} />
            </div>
            <BlockMath math={info.generalSolutionTex} className="!my-0 !py-2 border-emerald-500/30" />
            <p className="text-[11px] text-slate-400">{info.domainRestriction}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
