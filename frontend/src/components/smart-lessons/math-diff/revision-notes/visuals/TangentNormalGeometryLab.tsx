import React, { useMemo, useState } from 'react';
import { BlockMath } from '../../MathView';
import { DiffGraphSVG } from '../../DiffGraphSVG';
import { constructExplicitTangentNormal } from '../../aodEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

type CurveKey = 'parabola' | 'cubic' | 'reciprocal' | 'semicircle';

interface CurveSpec {
  id: CurveKey;
  label: string;
  tex: string;
  fn: (x: number) => number | null;
  df: (x: number) => number | null;
  breaks?: number[];
  xRange: [number, number];
  defaultX: number;
}

const CURVE_SPECS: CurveSpec[] = [
  {
    id: 'parabola',
    label: 'y = 0.5x²',
    tex: String.raw`y = \frac{1}{2}x^2, \quad m_T = x_0`,
    fn: (x) => 0.5 * x * x,
    df: (x) => x,
    xRange: [-2.6, 2.6],
    defaultX: 1.5,
  },
  {
    id: 'cubic',
    label: 'y = 0.25x³ − x',
    tex: String.raw`y = \frac{1}{4}x^3 - x, \quad m_T = \frac{3}{4}x_0^2 - 1`,
    fn: (x) => 0.25 * x * x * x - x,
    df: (x) => 0.75 * x * x - 1,
    xRange: [-2.6, 2.6],
    defaultX: 1.4,
  },
  {
    id: 'reciprocal',
    label: 'y = 2/x',
    tex: String.raw`xy = 2, \quad m_T = -\frac{2}{x_0^2}`,
    fn: (x) => (Math.abs(x) > 0.12 ? 2 / x : null),
    df: (x) => (Math.abs(x) > 0.12 ? -2 / (x * x) : null),
    breaks: [0],
    xRange: [-3.0, 3.0],
    defaultX: 1.2,
  },
  {
    id: 'semicircle',
    label: 'y = √(9−x²)',
    tex: String.raw`x^2 + y^2 = 9 \; (y \ge 0), \quad m_T = -\frac{x_0}{y_0}`,
    fn: (x) => (x * x <= 9 ? Math.sqrt(Math.max(0, 9 - x * x)) : null),
    df: (x) => (x * x < 8.92 ? -x / Math.sqrt(9 - x * x) : null),
    xRange: [-2.8, 2.8],
    defaultX: 1.8,
  },
];

export const TangentNormalGeometryLab: React.FC = () => {
  const [curveId, setCurveId] = useState<CurveKey>('parabola');
  const curve = CURVE_SPECS.find((c) => c.id === curveId) ?? CURVE_SPECS[0];
  const [rawX, setRawX] = useState<number>(curve.defaultX);
  const [showSubSegments, setShowSubSegments] = useState<boolean>(true);

  const x0 = useMemo(() => {
    let x = Math.min(curve.xRange[1], Math.max(curve.xRange[0], rawX));
    if (curveId === 'reciprocal' && Math.abs(x) < 0.45) x = x >= 0 ? 0.5 : -0.5;
    return x;
  }, [curve, curveId, rawX]);

  const y0 = curve.fn(x0) ?? 0;
  const slope = curve.df(x0);
  const tn = useMemo(() => constructExplicitTangentNormal(x0, y0, slope), [x0, y0, slope]);

  const subtangent =
    tn.tangentSlope !== null && Math.abs(tn.tangentSlope) > 1e-6
      ? Math.abs(y0 / tn.tangentSlope)
      : null;
  const subnormal = tn.tangentSlope !== null ? Math.abs(y0 * tn.tangentSlope) : null;

  // Build segments for DiffGraphSVG (1:1 equal scale preserves 90 deg!)
  const span = 12;
  const segments = useMemo(() => {
    const segs: {
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      color: string;
      width?: number;
      dashed?: boolean;
      label?: string;
    }[] = [];
    if (tn.tangentDir) {
      const n = Math.hypot(tn.tangentDir.dx, tn.tangentDir.dy);
      const ux = (tn.tangentDir.dx / n) * span;
      const uy = (tn.tangentDir.dy / n) * span;
      segs.push({
        x1: x0 - ux,
        y1: y0 - uy,
        x2: x0 + ux,
        y2: y0 + uy,
        color: '#22d3ee',
        width: 2.1,
        label: 'Tangent',
      });
    }
    if (tn.normalDir) {
      const n = Math.hypot(tn.normalDir.dx, tn.normalDir.dy);
      const ux = (tn.normalDir.dx / n) * span;
      const uy = (tn.normalDir.dy / n) * span;
      segs.push({
        x1: x0 - ux,
        y1: y0 - uy,
        x2: x0 + ux,
        y2: y0 + uy,
        color: '#f59e0b',
        width: 2.1,
        dashed: true,
        label: 'Normal',
      });
    }
    // Subtangent & Subnormal projection lines when finite and y0 != 0
    if (showSubSegments && tn.tangentSlope !== null && Math.abs(tn.tangentSlope) > 1e-4 && Math.abs(y0) > 1e-4) {
      const xTanInt = x0 - y0 / tn.tangentSlope;
      const xNormInt = x0 + y0 * tn.tangentSlope;
      segs.push({ x1: x0, y1: 0, x2: x0, y2: y0, color: '#94a3b8', width: 1.3, dashed: true });
      segs.push({ x1: xTanInt, y1: 0, x2: x0, y2: 0, color: '#34d399', width: 3.2, label: 'ST' });
      segs.push({ x1: x0, y1: 0, x2: xNormInt, y2: 0, color: '#fb7185', width: 3.2, label: 'SN' });
    }
    return segs;
  }, [tn, x0, y0, showSubSegments]);

  const rightAngles = useMemo(() => {
    if (!tn.tangentDir || !tn.normalDir) return [];
    return [
      {
        vx: x0,
        vy: y0,
        ux: tn.tangentDir.dx,
        uy: tn.tangentDir.dy,
        wx: tn.normalDir.dx,
        wy: tn.normalDir.dy,
        color: '#fbbf24',
      },
    ];
  }, [tn, x0, y0]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 12 Lab · Equal-Scale Tangent &amp; Normal Studio
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Perpendicularity m_T · m_N = −1, Subtangent &amp; Subnormal Lengths
          </h4>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {CURVE_SPECS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCurveId(c.id);
                setRawX(c.defaultX);
              }}
              className={`px-2 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition ${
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
        <div className="lg:col-span-7">
          <DiffGraphSVG
            viewKey={curveId}
            initialHalfSpan={4.5}
            initialCenterX={0}
            initialCenterY={curveId === 'semicircle' ? 1.5 : 0.8}
            curves={[{ fn: curve.fn, breaks: curve.breaks, color: '#38bdf8', width: 2.5 }]}
            segments={segments}
            rightAngles={rightAngles}
            markers={[{ x: x0, y: y0, kind: 'filled', color: '#fbbf24', label: `P(${fmtNum(x0, 1)}, ${fmtNum(y0, 1)})` }]}
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10">
            <BlockMath math={curve.tex} className="!my-1 !py-2" />
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-amber-300 font-bold">Tangency x₀:</span>
                <span className="text-white font-bold">x₀ = {fmtNum(x0, 2)}</span>
              </div>
              <input
                type="range"
                min={curve.xRange[0]}
                max={curve.xRange[1]}
                step="0.05"
                value={x0}
                onChange={(e) => setRawX(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            {curveId === 'parabola' && (
              <button
                type="button"
                onClick={() => setRawX(0)}
                className="w-full py-1 rounded bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-200 text-[11px] cursor-pointer"
              >
                Test Horizontal Tangent (x₀ = 0 ⇒ Normal x = 0)
              </button>
            )}

            <label className="flex items-center gap-2 text-[11px] font-sans text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showSubSegments}
                onChange={(e) => setShowSubSegments(e.target.checked)}
                className="accent-emerald-400"
              />
              Show Subtangent (Green) &amp; Subnormal (Rose) on x-axis
            </label>
          </div>

          <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1.5 text-[11px]">
            <div className="text-cyan-300">
              <span className="font-bold">Tangent: </span>
              <span>{tn.tangentEq}</span>
            </div>
            <div className="text-amber-300">
              <span className="font-bold">Normal: </span>
              <span>{tn.normalEq}</span>
            </div>
            <div className="flex justify-between text-emerald-300 border-t border-white/10 pt-1">
              <span>Subtangent |y₀/m|:</span>
              <span className="font-bold">{subtangent !== null ? fmtNum(subtangent, 3) : '—'}</span>
            </div>
            <div className="flex justify-between text-rose-300">
              <span>Subnormal |y₀·m|:</span>
              <span className="font-bold">{subnormal !== null ? fmtNum(subnormal, 3) : '—'}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Orthogonality m_T · m_N:</span>
              <span className="text-white font-bold">
                {tn.orthogonalityProduct !== null ? fmtNum(tn.orthogonalityProduct, 2) : tn.status}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
