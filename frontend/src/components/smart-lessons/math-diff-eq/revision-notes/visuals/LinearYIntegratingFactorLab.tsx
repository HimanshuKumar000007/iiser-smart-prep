import React, { useMemo, useState } from 'react';
import { Zap, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BlockMath, InlineMath } from '../../MathView';
import { DiffEqGraphSVG } from '../../DiffEqGraphSVG';
import { computeSlopeField, solveLinearY } from '../../diffEqEngine';

type LinearYPresetId =
  | 'y1_2_over_x_y_eq_x'
  | 'y1_plus_y_eq_x'
  | 'y1_1_over_x_y_eq_x2'
  | 'y1_plus_py_eq_q'
  | 'y1_minus_2xy_eq_0';

const PRESETS: { id: LinearYPresetId; label: string; needsNorm: boolean }[] = [
  { id: 'y1_2_over_x_y_eq_x', label: "xy' + 2y = x²", needsNorm: true },
  { id: 'y1_plus_y_eq_x', label: "y' + y = x", needsNorm: false },
  { id: 'y1_1_over_x_y_eq_x2', label: "y' + (1/x)y = x²", needsNorm: false },
  { id: 'y1_plus_py_eq_q', label: "y' + Py = Q (Sliders)", needsNorm: false },
  { id: 'y1_minus_2xy_eq_0', label: "y' − 2xy = 0", needsNorm: false },
];

export const LinearYIntegratingFactorLab: React.FC = () => {
  const [presetId, setPresetId] = useState<LinearYPresetId>('y1_2_over_x_y_eq_x');
  const [cVal, setCVal] = useState<number>(1);
  const [pCoeff, setPCoeff] = useState<number>(2);
  const [qCoeff, setQCoeff] = useState<number>(4);

  const sol = useMemo(
    () => solveLinearY(presetId, { cVal, pCoeff, qCoeff }),
    [presetId, cVal, pCoeff, qCoeff]
  );

  const slopeSegments = useMemo(
    () => computeSlopeField(sol.slopeFn, -3.5, 3.5, -2.5, 3.5, 'dy_dx', 11, 9),
    [sol]
  );

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 06 Lab: Normalize → Integrating Factor → Collapse Product Derivative
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            First-Order Linear ODE in y: <InlineMath math="y' + P(x)y = Q(x)" />
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setPresetId('y1_2_over_x_y_eq_x');
            setCVal(1);
            setPCoeff(2);
            setQCoeff(4);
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
                ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400/50 font-bold'
                : 'bg-[#090D22] text-white/60 border-white/10 hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left: Graph + Sliders */}
        <div className="lg:col-span-6 space-y-3">
          <DiffEqGraphSVG
            viewKey={`${presetId}-${pCoeff}-${qCoeff}`}
            initialHalfSpan={3.2}
            initialCenterX={0}
            initialCenterY={0.8}
            slopeSegments={slopeSegments}
            lines={sol.breaks.map((bx) => ({
              x1: bx,
              y1: -10,
              x2: bx,
              y2: 10,
              color: '#fb7185',
              width: 1.6,
              dashed: true,
              label: `pole x=${bx}`,
            }))}
            curves={[
              {
                fn: (x) => sol.evalSolution(x, cVal),
                color: '#22d3ee',
                breaks: sol.breaks,
                width: 2.6,
              },
              {
                fn: (x) => sol.evalSolution(x, cVal + 1.5),
                color: '#38bdf8',
                breaks: sol.breaks,
                width: 1.2,
                opacity: 0.3,
              },
              {
                fn: (x) => sol.evalSolution(x, cVal - 1.5),
                color: '#38bdf8',
                breaks: sol.breaks,
                width: 1.2,
                opacity: 0.3,
              },
            ]}
          />

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Constant of Integration <InlineMath math="C" /></span>
                <span className="font-mono text-amber-300 font-bold">{cVal.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-3}
                max={3}
                step={0.25}
                value={cVal}
                onChange={(e) => setCVal(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            {presetId === 'y1_plus_py_eq_q' && (
              <div className="grid grid-cols-2 gap-3 pt-1 border-t border-white/10">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-cyan-300">Coeff <InlineMath math="P" /></span>
                    <span className="font-mono text-cyan-300">{pCoeff}</span>
                  </div>
                  <input
                    type="range"
                    min={-2}
                    max={3}
                    step={0.5}
                    value={pCoeff}
                    onChange={(e) => setPCoeff(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-emerald-300">RHS <InlineMath math="Q" /></span>
                    <span className="font-mono text-emerald-300">{qCoeff}</span>
                  </div>
                  <input
                    type="range"
                    min={-4}
                    max={6}
                    step={1}
                    value={qCoeff}
                    onChange={(e) => setQCoeff(Number(e.target.value))}
                    className="w-full accent-emerald-400"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: 4-Stage Integrating Factor Pipeline */}
        <div className="lg:col-span-6 space-y-2.5 text-xs">
          {/* Step 1: Normalize */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold">
              Step 1: Normalize Coeff of dy/dx to 1
            </div>
            {presetId === 'y1_2_over_x_y_eq_x' && (
              <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-200 text-[11px] flex items-start gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-rose-400" />
                <span>
                  Must divide by leading coefficient <InlineMath math="A(x) = x" /> first! Never take <InlineMath math="P(x) = 2" />; true coefficient is <InlineMath math="P(x) = 2/x" /> (<InlineMath math="x \neq 0" />).
                </span>
              </div>
            )}
            <div className="p-2 rounded bg-black/50 border border-white/5 text-center">
              <InlineMath math={`${sol.originalTex} \\implies ${sol.standardFormTex}`} />
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="p-1.5 rounded bg-black/40 border border-white/5 text-center text-cyan-200">
                P(x) = <InlineMath math={sol.pTex} />
              </div>
              <div className="p-1.5 rounded bg-black/40 border border-white/5 text-center text-amber-200">
                Q(x) = <InlineMath math={sol.qTex} />
              </div>
            </div>
          </div>

          {/* Step 2: Integrating Factor */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-1">
            <div className="text-[10px] font-mono uppercase text-amber-300 font-bold flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              Step 2: Integrating Factor μ(x) = e^(∫P dx)
            </div>
            <div className="p-2 rounded bg-black/50 border border-white/5 text-center text-amber-200 overflow-x-auto">
              <InlineMath math={`\\int P(x)\\,dx = ${sol.intPTex} \\implies \\mu(x) = ${sol.muTex}`} />
            </div>
          </div>

          {/* Step 3: Collapsed Product Derivative */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/15 space-y-1">
            <div className="text-[10px] font-mono uppercase text-slate-300 font-bold">
              Step 3: Multiply &amp; Collapse Product Derivative
            </div>
            <div className="p-2 rounded bg-black/50 border border-white/5 text-center text-cyan-200">
              <InlineMath math={sol.productDerivTex} />
            </div>
          </div>

          {/* Step 4: General Solution & Residual */}
          <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/35 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-emerald-300 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Step 4: Integrate &amp; Isolate y
              </span>
              {sol.verified && (
                <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/15 px-1.5 py-0.5 rounded">
                  Residual OK
                </span>
              )}
            </div>
            <div className="p-1.5 rounded bg-black/50 border border-white/5 text-center text-slate-200">
              <InlineMath math={sol.integratedTex} />
            </div>
            <BlockMath math={sol.generalSolutionTex} className="!my-0 !py-2 border-emerald-500/30" />
            <p className="text-[11px] text-slate-400">{sol.domainRestriction}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
