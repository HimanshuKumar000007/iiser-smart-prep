import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG, DiffSegmentSpec, RightAngleSpec } from '../../DiffGraphSVG';
import { constructExplicitTangentNormal, constructVectorTangentNormal } from '../../aodEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type CurveId = 'parabola' | 'cubic' | 'sine' | 'circle' | 'ellipse';

export const TangentNormalStudioLab: React.FC = () => {
  const [curveId, setCurveId] = useState<CurveId>('parabola');
  const [paramVal, setParamVal] = useState<number>(1.0);
  const [showTangent, setShowTangent] = useState<boolean>(true);
  const [showNormal, setShowNormal] = useState<boolean>(true);
  const [showTriangle, setShowTriangle] = useState<boolean>(false);
  const [showRightAngle, setShowRightAngle] = useState<boolean>(true);

  const computed = useMemo(() => {
    if (curveId === 'parabola') {
      const a = paramVal;
      const y0 = a * a;
      const m = 2 * a;
      const tn = constructExplicitTangentNormal(a, y0, m);
      return {
        headerTex: String.raw`y = x^2,\qquad P = (a, a^2)`,
        derivTex: String.raw`f'(a) = 2a = ${fmtNum(m, 2)}`,
        x0: a,
        y0,
        tn,
        curves: [{ fn: (x: number) => x * x, color: '#38BDF8', width: 2.6 }],
        pCurves: [],
        sliderMin: -2.2,
        sliderMax: 2.2,
        sliderStep: 0.05,
        sliderLabel: 'Point of tangency: x = a',
        halfSpan: 4.5,
        cx: 0,
        cy: 2,
      };
    }

    if (curveId === 'cubic') {
      const a = paramVal;
      const y0 = a * a * a - 3 * a;
      const m = 3 * a * a - 3;
      const tn = constructExplicitTangentNormal(a, y0, m);
      return {
        headerTex: String.raw`y = x^3 - 3x,\qquad f'(x) = 3x^2 - 3`,
        derivTex: String.raw`f'(a) = ${fmtNum(m, 2)}`,
        x0: a,
        y0,
        tn,
        curves: [{ fn: (x: number) => x ** 3 - 3 * x, color: '#38BDF8', width: 2.6 }],
        pCurves: [],
        sliderMin: -2.0,
        sliderMax: 2.0,
        sliderStep: 0.05,
        sliderLabel: 'Point x = a',
        halfSpan: 4.5,
        cx: 0,
        cy: 0,
      };
    }

    if (curveId === 'sine') {
      const a = paramVal;
      const y0 = Math.sin(a);
      const m = Math.cos(a);
      const tn = constructExplicitTangentNormal(a, y0, m);
      return {
        headerTex: String.raw`y = \sin x,\qquad f'(x) = \cos x`,
        derivTex: String.raw`f'(a) = ${fmtNum(m, 3)}`,
        x0: a,
        y0,
        tn,
        curves: [{ fn: (x: number) => Math.sin(x), color: '#38BDF8', width: 2.6 }],
        pCurves: [],
        sliderMin: -3.1,
        sliderMax: 3.1,
        sliderStep: 0.05,
        sliderLabel: 'Angle x = a (rad)',
        halfSpan: 3.8,
        cx: 0,
        cy: 0,
      };
    }

    if (curveId === 'circle') {
      const t = paramVal;
      const r = 5;
      const x0 = r * Math.cos(t);
      const y0 = r * Math.sin(t);
      const tn = constructVectorTangentNormal(x0, y0, -r * Math.sin(t), r * Math.cos(t));
      return {
        headerTex: String.raw`x^2 + y^2 = 25,\qquad P = (5\cos t, 5\sin t)`,
        derivTex: String.raw`m_T = -\frac{x}{y},\quad \text{Normal passes through }(0,0)`,
        x0,
        y0,
        tn,
        curves: [],
        pCurves: [{ xFn: (u: number) => r * Math.cos(u), yFn: (u: number) => r * Math.sin(u), tMin: 0, tMax: 2 * Math.PI, color: '#38BDF8', width: 2.6 }],
        sliderMin: -Math.PI,
        sliderMax: Math.PI,
        sliderStep: 0.04,
        sliderLabel: 'Circle angle t (rad)',
        halfSpan: 6.5,
        cx: 0,
        cy: 0,
      };
    }

    // Ellipse (5 cos t, 3 sin t)
    const t = paramVal;
    const x0 = 5 * Math.cos(t);
    const y0 = 3 * Math.sin(t);
    const tn = constructVectorTangentNormal(x0, y0, -5 * Math.sin(t), 3 * Math.cos(t));
    return {
      headerTex: String.raw`\frac{x^2}{25} + \frac{y^2}{9} = 1,\qquad P = (5\cos t, 3\sin t)`,
      derivTex: String.raw`\text{Direction vector } (-5\sin t,\, 3\cos t)`,
      x0,
      y0,
      tn,
      curves: [],
      pCurves: [{ xFn: (u: number) => 5 * Math.cos(u), yFn: (u: number) => 3 * Math.sin(u), tMin: 0, tMax: 2 * Math.PI, color: '#38BDF8', width: 2.6 }],
      sliderMin: -Math.PI,
      sliderMax: Math.PI,
      sliderStep: 0.04,
      sliderLabel: 'Ellipse parameter t (rad)',
      halfSpan: 6.5,
      cx: 0,
      cy: 0,
    };
  }, [curveId, paramVal]);

  const segments: DiffSegmentSpec[] = [];
  const rightAngles: RightAngleSpec[] = [];
  if (computed.tn.tangentDir && computed.tn.normalDir) {
    const tLen = Math.hypot(computed.tn.tangentDir.dx, computed.tn.tangentDir.dy);
    const ux = computed.tn.tangentDir.dx / tLen;
    const uy = computed.tn.tangentDir.dy / tLen;
    const nLen = Math.hypot(computed.tn.normalDir.dx, computed.tn.normalDir.dy);
    const wx = computed.tn.normalDir.dx / nLen;
    const wy = computed.tn.normalDir.dy / nLen;

    const span = computed.halfSpan * 1.1;
    if (showTangent) {
      segments.push({
        x1: computed.x0 - ux * span,
        y1: computed.y0 - uy * span,
        x2: computed.x0 + ux * span,
        y2: computed.y0 + uy * span,
        color: '#FBBF24',
        width: 2.2,
      });
    }
    if (showNormal) {
      segments.push({
        x1: computed.x0 - wx * span,
        y1: computed.y0 - wy * span,
        x2: computed.x0 + wx * span,
        y2: computed.y0 + wy * span,
        color: '#34D399',
        width: 2.0,
        dashed: true,
      });
    }
    if (showTriangle && computed.tn.tangentSlope !== null && Math.abs(computed.tn.tangentSlope) > 1e-4) {
      const m = computed.tn.tangentSlope;
      segments.push(
        { x1: computed.x0, y1: computed.y0, x2: computed.x0 + 1, y2: computed.y0, color: '#94A3B8', width: 1.5, dashed: true, label: '1' },
        { x1: computed.x0 + 1, y1: computed.y0, x2: computed.x0 + 1, y2: computed.y0 + m, color: '#94A3B8', width: 1.5, dashed: true, label: fmtNum(m, 2) }
      );
    }
    if (showRightAngle && showTangent && showNormal) {
      rightAngles.push({ vx: computed.x0, vy: computed.y0, ux, uy, wx, wy, color: '#FBBF24' });
    }
  }

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 15 • Signature Geometry Studio
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Tangent and Normal Geometry Studio (1:1 Metric Scale)
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setParamVal(curveId === 'circle' ? Math.atan2(4, 3) : 1.0)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['parabola', 'y = x²'],
            ['cubic', 'y = x³ − 3x'],
            ['sine', 'y = sin(x)'],
            ['circle', 'Circle x²+y²=25'],
            ['ellipse', 'Ellipse'],
          ] as [CurveId, string][]
        ).map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setCurveId(id);
              setParamVal(id === 'circle' ? Math.atan2(4, 3) : 1.0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              curveId === id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <DiffGraphSVG
            curves={computed.curves}
            parametricCurves={computed.pCurves}
            segments={segments}
            rightAngles={rightAngles}
            markers={[{ x: computed.x0, y: computed.y0, kind: 'filled', color: '#FBBF24', label: `P(${fmtNum(computed.x0, 2)}, ${fmtNum(computed.y0, 2)})` }]}
            initialHalfSpan={computed.halfSpan}
            initialCenterX={computed.cx}
            initialCenterY={computed.cy}
            viewKey={curveId}
            ariaLabel="Equal-scale tangent and normal geometry"
          />
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 mt-2">
            <span className="text-cyan-300">■ Curve</span>
            <span className="text-amber-300">■ Tangent</span>
            <span className="text-emerald-300">- - Normal (90° square verified under 1:1 axis scale)</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-1 text-white overflow-x-auto">
            <InlineMath math={computed.headerTex} />
            <div className="text-cyan-300 pt-1"><InlineMath math={computed.derivTex} /></div>
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2.5">
            <div className="flex justify-between">
              <span className="text-slate-300">{computed.sliderLabel}</span>
              <span className="font-mono font-bold text-amber-300">{fmtNum(paramVal, 2)}</span>
            </div>
            <input
              type="range"
              min={computed.sliderMin}
              max={computed.sliderMax}
              step={computed.sliderStep}
              value={paramVal}
              onChange={(e) => setParamVal(parseFloat(e.target.value))}
              className="w-full accent-amber-400"
            />
            {curveId === 'parabola' && (
              <button
                type="button"
                onClick={() => setParamVal(0)}
                className="w-full py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-200 font-semibold cursor-pointer"
              >
                Explore Horizontal Tangent Case (a = 0)
              </button>
            )}
            {curveId === 'circle' && (
              <button
                type="button"
                onClick={() => setParamVal(0)}
                className="w-full py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-200 font-semibold cursor-pointer"
              >
                Explore Vertical Tangent Case at (5, 0)
              </button>
            )}
            <div className="flex flex-wrap gap-3 pt-1">
              <label className="inline-flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showTangent} onChange={(e) => setShowTangent(e.target.checked)} />Tangent</label>
              <label className="inline-flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showNormal} onChange={(e) => setShowNormal(e.target.checked)} />Normal</label>
              <label className="inline-flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showRightAngle} onChange={(e) => setShowRightAngle(e.target.checked)} />90° Box</label>
              <label className="inline-flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showTriangle} onChange={(e) => setShowTriangle(e.target.checked)} />Slope Δ</label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 font-mono">
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3">
              <span className="text-slate-400 block text-[10px]">Tangent slope m_T</span>
              <strong className="text-amber-300 text-sm">
                {computed.tn.status === 'vertical_tangent'
                  ? 'Vertical (∞)'
                  : computed.tn.tangentSlope !== null
                  ? fmtNum(computed.tn.tangentSlope, 2)
                  : '—'}
              </strong>
            </div>
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3">
              <span className="text-slate-400 block text-[10px]">Normal slope m_N</span>
              <strong className="text-emerald-300 text-sm">
                {computed.tn.status === 'horizontal_tangent'
                  ? 'Vertical (∞)'
                  : computed.tn.normalSlope !== null
                  ? fmtNum(computed.tn.normalSlope, 3)
                  : '—'}
              </strong>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3.5 space-y-1 text-emerald-100">
            <div><strong>Tangent Eq:</strong> <span className="font-mono text-white">{computed.tn.tangentEq}</span></div>
            <div><strong>Normal Eq:</strong> <span className="font-mono text-white">{computed.tn.normalEq}</span></div>
            {computed.tn.inclinationDeg !== null && (
              <div className="text-[11px] opacity-90">Inclination θ ≈ {fmtNum(computed.tn.inclinationDeg, 1)}° · {computed.tn.note}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
