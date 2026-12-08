import React, { useMemo, useState } from 'react';
import { BlockMath } from '../../MathView';
import { constructVectorTangentNormal } from '../../aodEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

type ParamCurveId = 'circle' | 'ellipse' | 'cycloid' | 'astroid';

interface ParamCurveDef {
  id: ParamCurveId;
  label: string;
  paramTex: string;
  implicitTex: string;
  xFn: (t: number) => number;
  yFn: (t: number) => number;
  dxDt: (t: number) => number;
  dyDt: (t: number) => number;
  tMin: number;
  tMax: number;
  defaultT: number;
  spanX: number;
  centerX: number;
  centerY: number;
}

const CURVES: ParamCurveDef[] = [
  {
    id: 'circle',
    label: 'Circle',
    paramTex: String.raw`x = 2.5\cos t, \; y = 2.5\sin t`,
    implicitTex: String.raw`x^2 + y^2 = 6.25 \implies \frac{dy}{dx} = -\frac{x}{y}`,
    xFn: (t) => 2.5 * Math.cos(t),
    yFn: (t) => 2.5 * Math.sin(t),
    dxDt: (t) => -2.5 * Math.sin(t),
    dyDt: (t) => 2.5 * Math.cos(t),
    tMin: 0,
    tMax: 2 * Math.PI,
    defaultT: Math.PI / 4,
    spanX: 3.6,
    centerX: 0,
    centerY: 0,
  },
  {
    id: 'ellipse',
    label: 'Ellipse',
    paramTex: String.raw`x = 3\cos t, \; y = 1.8\sin t`,
    implicitTex: String.raw`\frac{x^2}{9} + \frac{y^2}{3.24} = 1 \implies \frac{dy}{dx} = -\frac{0.36x}{y}`,
    xFn: (t) => 3 * Math.cos(t),
    yFn: (t) => 1.8 * Math.sin(t),
    dxDt: (t) => -3 * Math.sin(t),
    dyDt: (t) => 1.8 * Math.cos(t),
    tMin: 0,
    tMax: 2 * Math.PI,
    defaultT: Math.PI / 3,
    spanX: 4.0,
    centerX: 0,
    centerY: 0,
  },
  {
    id: 'cycloid',
    label: 'Cycloid',
    paramTex: String.raw`x = 1.2(t - \sin t), \; y = 1.2(1 - \cos t)`,
    implicitTex: String.raw`\frac{dy}{dx} = \frac{\sin t}{1 - \cos t} = \cot\left(\frac{t}{2}\right)`,
    xFn: (t) => 1.2 * (t - Math.sin(t)),
    yFn: (t) => 1.2 * (1 - Math.cos(t)),
    dxDt: (t) => 1.2 * (1 - Math.cos(t)),
    dyDt: (t) => 1.2 * Math.sin(t),
    tMin: 0,
    tMax: 2 * Math.PI,
    defaultT: Math.PI / 2,
    spanX: 4.5,
    centerX: 3.77,
    centerY: 1.2,
  },
  {
    id: 'astroid',
    label: 'Astroid',
    paramTex: String.raw`x = 2.6\cos^3 t, \; y = 2.6\sin^3 t`,
    implicitTex: String.raw`x^{2/3} + y^{2/3} = 2.6^{2/3} \implies \frac{dy}{dx} = -\tan t`,
    xFn: (t) => 2.6 * Math.pow(Math.cos(t), 3),
    yFn: (t) => 2.6 * Math.pow(Math.sin(t), 3),
    dxDt: (t) => -7.8 * Math.cos(t) * Math.cos(t) * Math.sin(t),
    dyDt: (t) => 7.8 * Math.sin(t) * Math.sin(t) * Math.cos(t),
    tMin: 0,
    tMax: 2 * Math.PI,
    defaultT: Math.PI / 5,
    spanX: 3.6,
    centerX: 0,
    centerY: 0,
  },
];

export const ImplicitParametricDiffLab: React.FC = () => {
  const [curveId, setCurveId] = useState<ParamCurveId>('circle');
  const curve = CURVES.find((c) => c.id === curveId) ?? CURVES[0];
  const [tVal, setTVal] = useState<number>(curve.defaultT);

  const px = curve.xFn(tVal);
  const py = curve.yFn(tVal);
  const vx = curve.dxDt(tVal);
  const vy = curve.dyDt(tVal);
  const tn = useMemo(() => constructVectorTangentNormal(px, py, vx, vy), [px, py, vx, vy]);

  // Equal 1:1 SVG projection
  const W = 440;
  const H = 260;
  const halfSpanX = curve.spanX;
  const halfSpanY = (halfSpanX * H) / W;
  const xMin = curve.centerX - halfSpanX;
  const xMax = curve.centerX + halfSpanX;
  const yMin = curve.centerY - halfSpanY;
  const yMax = curve.centerY + halfSpanY;

  const toSx = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
  const toSy = (y: number) => ((yMax - y) / (yMax - yMin)) * H;

  const pathD = useMemo(() => {
    const pts: string[] = [];
    const steps = 200;
    for (let i = 0; i <= steps; i++) {
      const t = curve.tMin + (i / steps) * (curve.tMax - curve.tMin);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toSx(curve.xFn(t)).toFixed(1)} ${toSy(curve.yFn(t)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [curve, xMin, xMax, yMin, yMax]);

  // Normalized tangent & velocity arrow
  const vNorm = Math.hypot(vx, vy);
  const arrowScale = vNorm > 1e-6 ? 0.48 : 0;
  const arrowEndX = px + vx * arrowScale;
  const arrowEndY = py + vy * arrowScale;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 07 Lab · Parametric Velocity &amp; Implicit Slope Studio
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Tangent Vector (x&apos;(t), y&apos;(t)), Singular Cusps &amp; Vertical Tangents
          </h4>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {CURVES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCurveId(c.id);
                setTVal(c.defaultT);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition ${
                curveId === c.id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono">
            <line x1={0} y1={toSy(0)} x2={W} y2={toSy(0)} stroke="#334155" strokeWidth={1.1} />
            <line x1={toSx(0)} y1={0} x2={toSx(0)} y2={H} stroke="#334155" strokeWidth={1.1} />

            {/* Curve */}
            <path d={pathD} fill="none" stroke="#38bdf8" strokeWidth={2.3} />

            {/* Tangent Line */}
            {tn.tangentDir && (
              <line
                x1={toSx(px - tn.tangentDir.dx * 10)}
                y1={toSy(py - tn.tangentDir.dy * 10)}
                x2={toSx(px + tn.tangentDir.dx * 10)}
                y2={toSy(py + tn.tangentDir.dy * 10)}
                stroke="#22d3ee"
                strokeWidth={1.6}
                strokeDasharray="5 3"
              />
            )}

            {/* Velocity Arrow (x'(t), y'(t)) */}
            {vNorm > 1e-4 && (
              <>
                <line
                  x1={toSx(px)}
                  y1={toSy(py)}
                  x2={toSx(arrowEndX)}
                  y2={toSy(arrowEndY)}
                  stroke="#34d399"
                  strokeWidth={2.5}
                />
                <circle cx={toSx(arrowEndX)} cy={toSy(arrowEndY)} r={3.5} fill="#34d399" />
              </>
            )}

            {/* Point P(t) */}
            <circle cx={toSx(px)} cy={toSy(py)} r={5} fill="#fbbf24" stroke="#070A18" strokeWidth={1.5} />

            <text x={10} y={16} fill="#34d399" fontSize="9.5">
              Emerald Vector: (x&apos;(t), y&apos;(t))
            </text>
            <text x={10} y={29} fill="#22d3ee" fontSize="9.5">
              Dashed Cyan: Tangent Line
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 overflow-x-auto">
            <BlockMath math={`${curve.paramTex} \\\\ ${curve.implicitTex}`} className="!my-1 !py-2" />
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="flex justify-between">
              <span className="text-amber-300 font-bold">Parameter t:</span>
              <span className="text-white font-bold">
                t = {fmtNum(tVal, 2)} rad ({fmtNum((tVal * 180) / Math.PI, 0)}°)
              </span>
            </div>
            <input
              type="range"
              min={curve.tMin}
              max={curve.tMax}
              step="0.03"
              value={tVal}
              onChange={(e) => setTVal(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex flex-wrap gap-1">
              {[
                { lbl: '0', v: 0 },
                { lbl: 'π/4', v: Math.PI / 4 },
                { lbl: 'π/2', v: Math.PI / 2 },
                { lbl: 'π', v: Math.PI },
              ].map((b) => (
                <button
                  key={b.lbl}
                  type="button"
                  onClick={() => setTVal(b.v)}
                  className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] text-white/75 cursor-pointer"
                >
                  t = {b.lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1 text-[11px]">
            <div className="flex justify-between text-slate-300">
              <span>Point (x(t), y(t)):</span>
              <span className="text-white font-bold">({fmtNum(px, 2)}, {fmtNum(py, 2)})</span>
            </div>
            <div className="flex justify-between text-emerald-300">
              <span>Velocity (x&apos;(t), y&apos;(t)):</span>
              <span className="font-bold">({fmtNum(vx, 2)}, {fmtNum(vy, 2)})</span>
            </div>
            <div className="flex justify-between text-cyan-300">
              <span>Slope dy/dx = y&apos;/x&apos;:</span>
              <span className="font-bold">
                {tn.tangentSlope !== null ? fmtNum(tn.tangentSlope, 4) : tn.status.replace('_', ' ')}
              </span>
            </div>
            <div className="pt-1 border-t border-white/10 text-amber-300 font-sans">
              {tn.note}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
