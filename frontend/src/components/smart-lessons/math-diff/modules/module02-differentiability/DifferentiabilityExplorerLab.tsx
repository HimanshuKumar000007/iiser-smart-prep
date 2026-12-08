import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG, DiffMarkerSpec, DiffSegmentSpec } from '../../DiffGraphSVG';
import { diffQuotientDiagnostic } from '../../diffEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

interface DiffPreset {
  id: string;
  label: string;
  kindLabel: string;
  fn: (x: number) => number | null;
  breaks: number[];
  defaultA: number;
  xRange: [number, number];
  yCenter: number;
  halfSpan: number;
  exactNote: string;
}

const PRESETS: DiffPreset[] = [
  {
    id: 'abs_x',
    label: '|x| (Corner)',
    kindLabel: 'Corner at x = 0',
    fn: (x) => Math.abs(x),
    breaks: [],
    defaultA: 0,
    xRange: [-2.5, 2.5],
    yCenter: 1.4,
    halfSpan: 3.4,
    exactNote: 'Continuous at x = 0, but f\'₋(0) = -1 ≠ f\'₊(0) = +1.',
  },
  {
    id: 'cbrt_x',
    label: 'x^(1/3) (Vertical Tangent)',
    kindLabel: 'Vertical tangent at x = 0',
    fn: (x) => (x >= 0 ? Math.cbrt(x) : -Math.cbrt(-x)),
    breaks: [],
    defaultA: 0,
    xRange: [-2.5, 2.5],
    yCenter: 0,
    halfSpan: 3.0,
    exactNote: 'Vertical tangent x = 0 exists geometrically, yet lim h→0 (h^(1/3)/h) = +∞ ⇒ no finite derivative.',
  },
  {
    id: 'cusp',
    label: 'x^(2/3) (Cusp)',
    kindLabel: 'Sharp Cusp at x = 0',
    fn: (x) => Math.pow(Math.abs(x), 2 / 3),
    breaks: [],
    defaultA: 0,
    xRange: [-2.5, 2.5],
    yCenter: 1.0,
    halfSpan: 3.0,
    exactNote: 'Left slope → -∞ and right slope → +∞ at x = 0 (infinite opposite one-sided slopes form a cusp).',
  },
  {
    id: 'sqrt_x',
    label: '√x (Endpoint)',
    kindLabel: 'Closed domain [0, ∞)',
    fn: (x) => (x >= 0 ? Math.sqrt(x) : null),
    breaks: [0],
    defaultA: 1,
    xRange: [0, 4],
    yCenter: 1.3,
    halfSpan: 3.2,
    exactNote: 'Defined & differentiable on (0, ∞); at endpoint x = 0 only right-hand behaviour exists (slope → +∞).',
  },
  {
    id: 'step_disc',
    label: '⌊x⌋ (Discontinuity)',
    kindLabel: 'Jump Discontinuity at Z',
    fn: (x) => Math.floor(x),
    breaks: [-3, -2, -1, 0, 1, 2, 3],
    defaultA: 1,
    xRange: [-2, 2.5],
    yCenter: 0,
    halfSpan: 3.2,
    exactNote: 'Contrapositive rule: discontinuous at every integer ⇒ automatically non-differentiable there.',
  },
  {
    id: 'smooth',
    label: '0.25x³ − x',
    kindLabel: 'Smooth Cubic Everywhere',
    fn: (x) => 0.25 * x * x * x - x,
    breaks: [],
    defaultA: 1.15,
    xRange: [-2.5, 2.5],
    yCenter: 0,
    halfSpan: 3.4,
    exactNote: 'Differentiable everywhere on ℝ: f\'₋(a) = f\'₊(a) = 0.75a² - 1. Notice horizontal tangents at ±√(4/3) ≈ ±1.155.',
  },
];

export const DifferentiabilityExplorerLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('abs_x');
  const [pointA, setPointA] = useState<number>(0);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const { leftSlope, rightSlope, fa, isContinuousHere, isDiffHere, tangentSegments, statusLabel } = useMemo(() => {
    const valA = preset.fn(pointA);
    const diag = diffQuotientDiagnostic(preset.fn, pointA, 1e-4);

    // Determine analytic classification cleanly
    const lS = diag.leftSlope;
    const rS = diag.rightSlope;
    const isIntZero = preset.id === 'step_disc' && Math.abs(pointA - Math.round(pointA)) < 0.02;
    const atOriginSpecial =
      Math.abs(pointA) < 0.02 && (preset.id === 'abs_x' || preset.id === 'cbrt_x' || preset.id === 'cusp' || preset.id === 'sqrt_x');

    const contOk = valA !== null && !isIntZero;
    const diffOk =
      contOk &&
      !atOriginSpecial &&
      lS !== null &&
      rS !== null &&
      Math.abs(lS) < 500 &&
      Math.abs(rS) < 500 &&
      Math.abs(lS - rS) < 0.05;

    const segs: DiffSegmentSpec[] = [];
    if (valA !== null) {
      if (diffOk && lS !== null && rS !== null) {
        const slope = (lS + rS) / 2;
        segs.push({
          x1: pointA - 3,
          y1: valA - 3 * slope,
          x2: pointA + 3,
          y2: valA + 3 * slope,
          color: '#34D399',
          width: 2.3,
        });
      } else if (preset.id === 'cbrt_x' && Math.abs(pointA) < 0.02) {
        segs.push({ x1: 0, y1: -2.5, x2: 0, y2: 2.5, color: '#FBBF24', width: 2.2, dashed: true, label: 'Vertical Tangent x=0' });
      } else if (preset.id === 'abs_x' && Math.abs(pointA) < 0.02) {
        segs.push(
          { x1: -2.5, y1: 2.5, x2: 0, y2: 0, color: '#F43F5E', width: 2, dashed: true },
          { x1: 0, y1: 0, x2: 2.5, y2: 2.5, color: '#38BDF8', width: 2, dashed: true }
        );
      }
    }

    let lbl = 'Differentiable & Continuous';
    if (!contOk) lbl = 'Discontinuous ⇒ Not Differentiable';
    else if (preset.id === 'cbrt_x' && Math.abs(pointA) < 0.02) lbl = 'Continuous · Vertical Tangent (f′ infinite)';
    else if (!diffOk) lbl = 'Continuous · NOT Differentiable';

    return {
      leftSlope: isIntZero ? null : lS,
      rightSlope: isIntZero ? null : rS,
      fa: valA,
      isContinuousHere: contOk,
      isDiffHere: diffOk,
      tangentSegments: segs,
      statusLabel: lbl,
    };
  }, [preset, pointA]);

  const markers: DiffMarkerSpec[] =
    fa !== null
      ? [{ x: pointA, y: fa, kind: 'filled', color: isDiffHere ? '#34D399' : '#F43F5E', label: `a=${fmtNum(pointA, 2)}` }]
      : [];

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 02
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Tangent and Differentiability Explorer
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setPointA(preset.defaultA)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Point
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setPointA(p.defaultA);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              presetId === p.id
                ? 'bg-amber-500 text-black border-amber-400 font-bold'
                : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <DiffGraphSVG
            curves={[{ fn: preset.fn, color: '#38BDF8', breaks: preset.breaks, width: 2.5 }]}
            segments={tangentSegments}
            markers={markers}
            initialHalfSpan={preset.halfSpan}
            initialCenterX={0}
            initialCenterY={preset.yCenter}
            viewKey={preset.id}
            ariaLabel="Continuity and one-sided derivative explorer"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2.5">
            <div className="flex justify-between">
              <span className="text-slate-300">Probe x = a</span>
              <span className="font-mono font-bold text-cyan-300">{fmtNum(pointA, 2)}</span>
            </div>
            <input
              type="range"
              min={preset.xRange[0]}
              max={preset.xRange[1]}
              step={0.05}
              value={pointA}
              onChange={(e) => setPointA(parseFloat(e.target.value))}
              aria-label="Select point x = a"
              className="w-full accent-cyan-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3">
              <div className="text-slate-400">Left Slope <InlineMath math={String.raw`f'_-(a)`} /></div>
              <div className="font-mono font-bold text-white text-sm mt-1">
                {leftSlope !== null ? (Math.abs(leftSlope) > 200 ? (leftSlope > 0 ? '+∞' : '-∞') : fmtNum(leftSlope, 3)) : 'undefined'}
              </div>
            </div>
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3">
              <div className="text-slate-400">Right Slope <InlineMath math={String.raw`f'_+(a)`} /></div>
              <div className="font-mono font-bold text-white text-sm mt-1">
                {rightSlope !== null ? (Math.abs(rightSlope) > 200 ? (rightSlope > 0 ? '+∞' : '-∞') : fmtNum(rightSlope, 3)) : 'undefined'}
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl border p-4 space-y-1 ${
              isDiffHere
                ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-100'
                : isContinuousHere
                ? 'bg-amber-500/10 border-amber-400/30 text-amber-100'
                : 'bg-rose-500/10 border-rose-400/30 text-rose-100'
            }`}
          >
            <div className="font-bold uppercase tracking-wider">{statusLabel}</div>
            <p className="leading-relaxed opacity-90">{preset.exactNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
