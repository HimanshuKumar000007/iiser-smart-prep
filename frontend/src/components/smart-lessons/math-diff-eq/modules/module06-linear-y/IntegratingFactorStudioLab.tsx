import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { DiffEqGraphSVG } from '../../DiffEqGraphSVG';
import { computeSlopeField, solveLinearY } from '../../diffEqEngine';

const LINEAR_Y_PRESETS = [
  { id: 'y1_plus_py_eq_q', label: "y' + Py = Q (Constant Coefficients, tunable)" },
  { id: 'y1_plus_y_eq_x', label: "y' + y = x" },
  { id: 'y1_2_over_x_y_eq_x', label: "xy' + 2y = x²  ⇒  y' + (2/x)y = x" },
  { id: 'y1_1_over_x_y_eq_x2', label: "y' + (1/x)y = x²" },
  { id: 'y1_minus_2xy_eq_0', label: "y' − 2xy = 0 (Homogeneous Linear Q = 0)" },
];

export const IntegratingFactorStudioLab: React.FC = () => {
  const [presetId, setPresetId] = useState('y1_plus_py_eq_q');
  const [pCoeff, setPCoeff] = useState(2);
  const [qCoeff, setQCoeff] = useState(6);
  const [x0, setX0] = useState(0);
  const [y0, setY0] = useState(1.0);
  const [showDeriv, setShowDeriv] = useState(true);
  const [showGraph, setShowGraph] = useState(true);

  const sol = useMemo(
    () => solveLinearY(presetId, { x0, y0, pCoeff, qCoeff }),
    [presetId, x0, y0, pCoeff, qCoeff]
  );

  const slopeSegments = useMemo(
    () =>
      showGraph
        ? computeSlopeField(sol.slopeFn, -3.6, 3.6, -2.2, 2.2, 'dy_dx', 14, 10)
        : [],
    [showGraph, sol]
  );

  const curves = useMemo(() => {
    if (!showGraph) return [];
    const out = [];
    for (const cv of [-2, -0.5, 0.5, 2]) {
      out.push({
        fn: (x: number) => sol.evalSolution(x, cv),
        color: '#38bdf8',
        width: 1.2,
        opacity: 0.3,
        breaks: sol.breaks,
      });
    }
    if (sol.ivValid && sol.cVal !== null) {
      out.push({
        fn: (x: number) => sol.evalSolution(x, sol.cVal as number),
        color: '#f59e0b',
        width: 2.8,
        breaks: sol.breaks,
      });
    }
    return out;
  }, [showGraph, sol]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 06
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Integrating Factor and Linear Differential Equation Studio
          </h3>
          <p className="text-xs text-slate-400">
            Normalize into dy/dx + P(x)y = Q(x), derive μ = e^(∫P dx), collapse d/dx(μy) = μQ, and verify the IVP solution.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPresetId('y1_plus_py_eq_q');
            setPCoeff(2);
            setQCoeff(6);
            setX0(0);
            setY0(1.0);
            setShowDeriv(true);
            setShowGraph(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Linear ODE Preset
            </label>
            <select
              value={presetId}
              onChange={(e) => {
                const next = e.target.value;
                setPresetId(next);
                if ((next === 'y1_2_over_x_y_eq_x' || next === 'y1_1_over_x_y_eq_x2') && Math.abs(x0) < 1e-6) {
                  setX0(1);
                }
              }}
              className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white"
            >
              {LINEAR_Y_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {presetId === 'y1_plus_py_eq_q' && (
            <div className="grid grid-cols-2 gap-3 rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Coefficient P</span>
                  <span className="font-mono text-cyan-300">{pCoeff}</span>
                </div>
                <input type="range" min={-3} max={4} step={1} value={pCoeff} onChange={(e) => setPCoeff(Number(e.target.value))} className="w-full accent-cyan-400" />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Forcing Q</span>
                  <span className="font-mono text-emerald-300">{qCoeff}</span>
                </div>
                <input type="range" min={-4} max={8} step={1} value={qCoeff} onChange={(e) => setQCoeff(Number(e.target.value))} className="w-full accent-emerald-400" />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Initial x₀</span>
                <span className="font-mono text-amber-300">{x0.toFixed(1)}</span>
              </div>
              <input type="range" min={-2} max={2} step={0.5} value={x0} onChange={(e) => setX0(Number(e.target.value))} className="w-full accent-amber-400" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Initial y₀</span>
                <span className="font-mono text-amber-300">{y0.toFixed(1)}</span>
              </div>
              <input type="range" min={-2} max={4} step={0.5} value={y0} onChange={(e) => setY0(Number(e.target.value))} className="w-full accent-amber-400" />
            </div>
          </div>

          <div className="flex gap-4 text-xs text-slate-200">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showDeriv} onChange={(e) => setShowDeriv(e.target.checked)} className="accent-cyan-400" />
              Show I.F. derivation
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showGraph} onChange={(e) => setShowGraph(e.target.checked)} className="accent-amber-400" />
              Show graph
            </label>
          </div>

          {!sol.ivValid ? (
            <div className="flex items-start gap-2 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <strong>Singularity at Initial Condition:</strong> {sol.ivError}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3 text-xs text-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Residual check R(x) = y&apos; + P(x)y − Q(x): max |R| = <strong className="font-mono">{(sol.residualMax ?? 0).toExponential(1)}</strong>
              </span>
            </div>
          )}

          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 text-xs text-slate-400">
            {sol.domainRestriction}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {showDeriv && (
            <div className="space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div className="rounded-xl bg-[#070B18] border border-white/10 p-2.5">
                  <div className="text-[10px] font-mono uppercase text-slate-400">1. Standard P, Q</div>
                  <div className="font-mono text-cyan-300 mt-1">P = {sol.pTex}, Q = {sol.qTex}</div>
                </div>
                <div className="rounded-xl bg-[#070B18] border border-amber-500/25 p-2.5">
                  <div className="text-[10px] font-mono uppercase text-amber-300">2. ∫ P(x) dx</div>
                  <div className="font-mono text-amber-200 mt-1">{sol.intPTex}</div>
                </div>
                <div className="rounded-xl bg-[#070B18] border border-emerald-500/25 p-2.5">
                  <div className="text-[10px] font-mono uppercase text-emerald-300">3. Integrating Factor</div>
                  <div className="font-mono text-emerald-200 mt-1">μ = {sol.muTex}</div>
                </div>
              </div>
              <BlockMath math={String.raw`${sol.productDerivTex} \implies ${sol.integratedTex} \implies \boxed{${sol.generalSolutionTex}}`} className="my-2 py-2.5" />
            </div>
          )}

          {showGraph && (
            <DiffEqGraphSVG
              curves={curves}
              slopeSegments={slopeSegments}
              markers={sol.ivValid ? [{ x: x0, y: y0, kind: 'filled', color: '#f59e0b', label: `(${x0}, ${y0})` }] : []}
              initialHalfSpan={3.6}
              viewKey={`${presetId}-${pCoeff}-${qCoeff}`}
            />
          )}

          <BlockMath math={String.raw`\text{Particular Solution at } (${x0}, ${y0}): \quad ${sol.particularSolutionTex}`} />
        </div>
      </div>
    </div>
  );
};
