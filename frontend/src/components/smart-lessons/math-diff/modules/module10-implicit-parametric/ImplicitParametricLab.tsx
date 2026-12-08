import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG, ParametricCurveSpec, DiffSegmentSpec, DiffMarkerSpec } from '../../DiffGraphSVG';
import { constructVectorTangentNormal } from '../../aodEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type CurveId = 'circle' | 'ellipse' | 'hyperbola' | 'cusp_param' | 'parabola_param';

export const ImplicitParametricLab: React.FC = () => {
  const [curveId, setCurveId] = useState<CurveId>('circle');
  const [paramT, setParamT] = useState<number>(Math.atan2(4, 3));

  const computed = useMemo(() => {
    if (curveId === 'circle') {
      const r = 5;
      const x = r * Math.cos(paramT);
      const y = r * Math.sin(paramT);
      const dxDt = -r * Math.sin(paramT);
      const dyDt = r * Math.cos(paramT);
      const tn = constructVectorTangentNormal(x, y, dxDt, dyDt);
      const pCurve: ParametricCurveSpec = {
        xFn: (t) => r * Math.cos(t),
        yFn: (t) => r * Math.sin(t),
        tMin: 0,
        tMax: 2 * Math.PI,
        color: '#38BDF8',
        width: 2.5,
      };
      return {
        titleTex: String.raw`x^2 + y^2 = 25 \;\Longleftrightarrow\; (5\cos t,\, 5\sin t)`,
        derivTex: String.raw`\frac{dy}{dx} = -\frac{x}{y} = -\cot t`,
        tLabel: 'Angle t (rad)',
        tMin: -Math.PI,
        tMax: Math.PI,
        tStep: 0.04,
        x,
        y,
        dxDt,
        dyDt,
        tn,
        pCurves: [pCurve],
        halfSpan: 6.5,
        cx: 0,
        cy: 0,
      };
    }

    if (curveId === 'ellipse') {
      const a = 5;
      const b = 3;
      const x = a * Math.cos(paramT);
      const y = b * Math.sin(paramT);
      const dxDt = -a * Math.sin(paramT);
      const dyDt = b * Math.cos(paramT);
      const tn = constructVectorTangentNormal(x, y, dxDt, dyDt);
      return {
        titleTex: String.raw`\frac{x^2}{25} + \frac{y^2}{9} = 1 \;\Longleftrightarrow\; (5\cos t,\, 3\sin t)`,
        derivTex: String.raw`\frac{dy}{dx} = -\frac{9x}{25y}`,
        tLabel: 'Parameter t',
        tMin: -Math.PI,
        tMax: Math.PI,
        tStep: 0.04,
        x,
        y,
        dxDt,
        dyDt,
        tn,
        pCurves: [{ xFn: (t: number) => a * Math.cos(t), yFn: (t: number) => b * Math.sin(t), tMin: 0, tMax: 2 * Math.PI, color: '#38BDF8', width: 2.5 }],
        halfSpan: 6.5,
        cx: 0,
        cy: 0,
      };
    }

    if (curveId === 'hyperbola') {
      const tSafe = Math.abs(paramT) < 0.3 ? (paramT >= 0 ? 0.5 : -0.5) : paramT;
      const x = tSafe;
      const y = 6 / tSafe;
      const dxDt = 1;
      const dyDt = -6 / (tSafe * tSafe);
      const tn = constructVectorTangentNormal(x, y, dxDt, dyDt);
      return {
        titleTex: String.raw`xy = 6`,
        derivTex: String.raw`xy' + y = 0 \implies y' = -\frac{y}{x}`,
        tLabel: 'x-coordinate',
        tMin: -4.5,
        tMax: 4.5,
        tStep: 0.1,
        x,
        y,
        dxDt,
        dyDt,
        tn,
        pCurves: [
          { xFn: (t: number) => t, yFn: (t: number) => 6 / t, tMin: 0.5, tMax: 5.5, color: '#38BDF8', width: 2.5 },
          { xFn: (t: number) => t, yFn: (t: number) => 6 / t, tMin: -5.5, tMax: -0.5, color: '#38BDF8', width: 2.5 },
        ],
        halfSpan: 6,
        cx: 0,
        cy: 0,
      };
    }

    if (curveId === 'parabola_param') {
      const x = 0.8 * paramT * paramT;
      const y = 1.6 * paramT;
      const dxDt = 1.6 * paramT;
      const dyDt = 1.6;
      const tn = constructVectorTangentNormal(x, y, dxDt, dyDt);
      return {
        titleTex: String.raw`y^2 = 3.2x \;\Longleftrightarrow\; (0.8t^2,\, 1.6t)`,
        derivTex: String.raw`\frac{dy}{dx} = \frac{1.6}{1.6t} = \frac{1}{t}`,
        tLabel: 'Parameter t',
        tMin: -2.5,
        tMax: 2.5,
        tStep: 0.05,
        x,
        y,
        dxDt,
        dyDt,
        tn,
        pCurves: [{ xFn: (t: number) => 0.8 * t * t, yFn: (t: number) => 1.6 * t, tMin: -2.5, tMax: 2.5, color: '#38BDF8', width: 2.5 }],
        halfSpan: 5.5,
        cx: 2,
        cy: 0,
      };
    }

    // Semicubical parabola parametric: x = t^2, y = t^3 (note singular point at t=0!)
    const x = paramT * paramT;
    const y = paramT * paramT * paramT;
    const dxDt = 2 * paramT;
    const dyDt = 3 * paramT * paramT;
    const tn = constructVectorTangentNormal(x, y, dxDt, dyDt);
    return {
      titleTex: String.raw`x = t^2,\; y = t^3`,
      derivTex: String.raw`\frac{dy}{dx} = \frac{3t^2}{2t} = \frac{3}{2}t\;(t\neq 0)`,
      tLabel: 'Parameter t (watch t=0!)',
      tMin: -2.2,
      tMax: 2.2,
      tStep: 0.05,
      x,
      y,
      dxDt,
      dyDt,
      tn,
      pCurves: [{ xFn: (t: number) => t * t, yFn: (t: number) => t * t * t, tMin: -2.2, tMax: 2.2, color: '#38BDF8', width: 2.5 }],
      halfSpan: 6,
      cx: 2,
      cy: 0,
    };
  }, [curveId, paramT]);

  const tangentSeg: DiffSegmentSpec[] = [];
  if (computed.tn.tangentDir) {
    const { dx, dy } = computed.tn.tangentDir;
    const len = Math.hypot(dx, dy);
    const ux = (dx / len) * 3.5;
    const uy = (dy / len) * 3.5;
    tangentSeg.push({
      x1: computed.x - ux,
      y1: computed.y - uy,
      x2: computed.x + ux,
      y2: computed.y + uy,
      color: '#FBBF24',
      width: 2.2,
    });
  }
  const markers: DiffMarkerSpec[] = [
    { x: computed.x, y: computed.y, kind: 'filled', color: computed.tn.status === 'singular' ? '#F43F5E' : '#FBBF24', label: `P(${fmtNum(computed.x, 2)}, ${fmtNum(computed.y, 2)})` },
  ];

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 10
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Implicit and Parametric Curve Differentiation Studio
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setParamT(curveId === 'circle' ? Math.atan2(4, 3) : 2)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['circle', 'Circle x²+y²=25'],
            ['ellipse', 'Ellipse (5cos t, 3sin t)'],
            ['hyperbola', 'Hyperbola xy=6'],
            ['parabola_param', 'Parabola (0.8t², 1.6t)'],
            ['cusp_param', 'Parametric (t², t³)'],
          ] as [CurveId, string][]
        ).map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setCurveId(id);
              setParamT(id === 'circle' ? Math.atan2(4, 3) : 2);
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
            parametricCurves={computed.pCurves}
            segments={tangentSeg}
            markers={markers}
            initialHalfSpan={computed.halfSpan}
            initialCenterX={computed.cx}
            initialCenterY={computed.cy}
            viewKey={curveId}
            ariaLabel="Implicit and parametric curve tangent graph"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2 text-white">
            <div className="overflow-x-auto"><InlineMath math={computed.titleTex} /></div>
            <div className="overflow-x-auto text-emerald-300"><InlineMath math={computed.derivTex} /></div>
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">{computed.tLabel}</span>
              <span className="font-mono font-bold text-amber-300">{fmtNum(paramT, 2)}</span>
            </div>
            <input
              type="range"
              min={computed.tMin}
              max={computed.tMax}
              step={computed.tStep}
              value={paramT}
              onChange={(e) => setParamT(parseFloat(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-1.5 text-cyan-100">
            <div>
              <strong>Point on Curve:</strong> ({fmtNum(computed.x, 3)}, {fmtNum(computed.y, 3)})
            </div>
            <div>
              <strong>Direction Vector (x&apos;(t), y&apos;(t)):</strong> ({fmtNum(computed.dxDt, 3)}, {fmtNum(computed.dyDt, 3)})
            </div>
            <div>
              <strong>Tangent Slope dy/dx:</strong>{' '}
              <span className="font-mono font-bold text-white">
                {computed.tn.status === 'vertical_tangent'
                  ? 'Vertical tangent (dx/dt = 0)'
                  : computed.tn.status === 'singular'
                  ? 'Singular (0, 0) — no unique slope'
                  : computed.tn.tangentSlope !== null
                  ? fmtNum(computed.tn.tangentSlope, 4)
                  : 'undefined'}
              </span>
            </div>
            <div className="text-[11px] opacity-90">{computed.tn.note}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
