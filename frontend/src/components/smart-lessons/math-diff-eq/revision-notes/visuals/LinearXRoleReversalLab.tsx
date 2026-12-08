import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, RotateCcw, XCircle, CheckCircle2 } from 'lucide-react';
import { BlockMath, InlineMath } from '../../MathView';
import { DiffEqGraphSVG } from '../../DiffEqGraphSVG';
import { computeSlopeField, solveLinearX } from '../../diffEqEngine';

type LinearXPresetId = 'dxdy_minus_x_eq_y' | 'dxdy_plus_x_eq_y' | 'dxdy_x_over_y_eq_y2';

const PRESET_META: Record<
  LinearXPresetId,
  {
    label: string;
    asDyDxTex: string;
    whyFailsInY: string;
  }
> = {
  dxdy_minus_x_eq_y: {
    label: "y' = 1/(x + y)",
    asDyDxTex: String.raw`\frac{dy}{dx} = \frac{1}{x + y}`,
    whyFailsInY: 'Neither separable, nor degree-0 homogeneous, nor linear in y (y appears inside denominator x + y).',
  },
  dxdy_plus_x_eq_y: {
    label: "dx/dy + x = y",
    asDyDxTex: String.raw`\frac{dy}{dx} = \frac{1}{y - x}`,
    whyFailsInY: 'Nonlinear in y (1/(y − x)) and non-homogeneous; impossible to isolate y linearly.',
  },
  dxdy_x_over_y_eq_y2: {
    label: "y dx + (x − y³) dy = 0",
    asDyDxTex: String.raw`\frac{dy}{dx} = \frac{y}{y^3 - x}`,
    whyFailsInY: 'Contains y³ and x coupled in denominator; non-separable, non-homogeneous, and cubic in y.',
  },
};

export const LinearXRoleReversalLab: React.FC = () => {
  const [presetId, setPresetId] = useState<LinearXPresetId>('dxdy_minus_x_eq_y');
  const [cVal, setCVal] = useState<number>(0.5);

  const meta = PRESET_META[presetId];
  const sol = useMemo(() => solveLinearX(presetId, { cVal }), [presetId, cVal]);

  const slopeSegments = useMemo(
    () => computeSlopeField(sol.dxDyFn, -3.5, 3.5, -2.5, 2.5, 'dx_dy', 11, 9),
    [sol]
  );

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 07 Lab: Variable-Role Reversal x(y) &amp; Parametric (g(y), y) Plotter
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Side-by-Side: Nonlinear in y → Clean Linear ODE in x: dx/dy + P(y)x = Q(y)
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setPresetId('dxdy_minus_x_eq_y');
            setCVal(0.5);
          }}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(PRESET_META) as LinearXPresetId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setPresetId(id)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer border ${
              presetId === id
                ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400/50 font-bold'
                : 'bg-[#090D22] text-white/60 border-white/10 hover:text-white'
            }`}
          >
            {PRESET_META[id].label}
          </button>
        ))}
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/35 space-y-2">
          <div className="text-[10px] font-mono uppercase text-rose-300 font-bold flex items-center gap-1.5">
            <XCircle className="w-3.5 h-3.5 text-rose-400" />
            Attempt A: Standard Form for y(x) (Fails!)
          </div>
          <div className="p-2 rounded bg-black/50 border border-white/5 text-center text-rose-200">
            <InlineMath math={meta.asDyDxTex} />
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">{meta.whyFailsInY}</p>
        </div>

        <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/35 space-y-2">
          <div className="text-[10px] font-mono uppercase text-emerald-300 font-bold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Attempt B: Invert to dx/dy + P(y)x = Q(y) (Linear!)
          </div>
          <div className="p-2 rounded bg-black/50 border border-white/5 text-center text-emerald-200">
            <InlineMath math={sol.standardFormTex} />
          </div>
          <div className="text-[11px] text-slate-300 flex items-center gap-1.5">
            <ArrowLeftRight className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
            <span>
              Independent var: <strong className="text-amber-300">y</strong> · Dependent var: <strong className="text-cyan-300">x</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Graph + Solution Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-6 space-y-2.5">
          <DiffEqGraphSVG
            viewKey={`${presetId}-${cVal}`}
            initialHalfSpan={3.2}
            initialCenterX={0}
            initialCenterY={0}
            slopeSegments={slopeSegments}
            lines={sol.yBreaks.map((by) => ({
              x1: -10,
              y1: by,
              x2: 10,
              y2: by,
              color: '#fb7185',
              width: 1.6,
              dashed: true,
              label: `pole y=${by}`,
            }))}
            parametricXYCurves={[
              {
                fn: (y) => sol.evalXOfY(y, cVal),
                color: '#22d3ee',
                yBreaks: sol.yBreaks,
                width: 2.6,
              },
              {
                fn: (y) => sol.evalXOfY(y, cVal + 1),
                color: '#38bdf8',
                yBreaks: sol.yBreaks,
                width: 1.2,
                opacity: 0.3,
              },
              {
                fn: (y) => sol.evalXOfY(y, cVal - 1),
                color: '#38bdf8',
                yBreaks: sol.yBreaks,
                width: 1.2,
                opacity: 0.3,
              },
            ]}
          />

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Constant <InlineMath math="C" /> (plots <InlineMath math="(x(y), y)" />)</span>
              <span className="font-mono text-amber-300 font-bold">{cVal.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={-2.5}
              max={2.5}
              step={0.25}
              value={cVal}
              onChange={(e) => setCVal(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-2.5 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold">
              1. Identify P(y), Q(y) &amp; Integrating Factor μ(y)
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="p-1.5 rounded bg-black/50 border border-white/5 text-center text-cyan-200">
                P(y) = <InlineMath math={sol.pTex} />
              </div>
              <div className="p-1.5 rounded bg-black/50 border border-white/5 text-center text-amber-200">
                Q(y) = <InlineMath math={sol.qTex} />
              </div>
            </div>
            <div className="p-2 rounded bg-black/50 border border-white/5 text-center text-amber-300 overflow-x-auto">
              <InlineMath math={`\\mu(y) = e^{\\int P(y)\\,dy} = ${sol.muTex}`} />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-amber-300 font-bold">
              2. Collapse Product Derivative in y
            </div>
            <div className="p-2 rounded bg-black/50 border border-white/5 text-center text-cyan-200">
              <InlineMath math={sol.productDerivTex} />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-emerald-300 font-bold">
              3. General Solution x(y) &amp; Reversal Guard
            </div>
            <BlockMath math={sol.generalSolutionTex} className="!my-0 !py-2 border-emerald-500/30" />
            <p className="text-[11px] text-slate-400">{sol.reversalCondition}</p>
            <p className="text-[11px] text-cyan-300/90 font-mono">{sol.domainRestriction}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
