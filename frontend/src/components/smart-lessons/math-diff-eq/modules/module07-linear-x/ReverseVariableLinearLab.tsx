import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { DiffEqGraphSVG } from '../../DiffEqGraphSVG';
import { computeSlopeField, solveLinearX, solveLinearY } from '../../diffEqEngine';

const LINEAR_X_PRESETS = [
  { id: 'dxdy_plus_x_eq_y', label: 'dx/dy + x = y (Linear in x)' },
  { id: 'dxdy_x_over_y_eq_y2', label: 'dx/dy + x/y = y² (Pole at y = 0)' },
  { id: 'dxdy_minus_x_eq_y', label: 'dy/dx = 1/(x + y) ⇒ dx/dy − x = y' },
];

export const ReverseVariableLinearLab: React.FC = () => {
  const [mode, setMode] = useState<'linear_x' | 'linear_y'>('linear_x');
  const [presetXId, setPresetXId] = useState('dxdy_plus_x_eq_y');
  const [x0, setX0] = useState(0);
  const [y0, setY0] = useState(1.0);

  const solX = useMemo(() => solveLinearX(presetXId, { x0, y0 }), [presetXId, x0, y0]);
  const solY = useMemo(() => solveLinearY('y1_plus_y_eq_x', { x0, y0 }), [x0, y0]);

  const slopeSegments = useMemo(() => {
    if (mode === 'linear_x') {
      return computeSlopeField(solX.dxDyFn, -3.5, 3.5, -2.2, 2.2, 'dx_dy', 14, 10);
    }
    return computeSlopeField(solY.slopeFn, -3.5, 3.5, -2.2, 2.2, 'dy_dx', 14, 10);
  }, [mode, solX, solY]);

  const parametricXYCurves = useMemo(() => {
    if (mode !== 'linear_x') return [];
    const out = [];
    for (const cv of [-1.5, -0.5, 0.5, 1.5]) {
      out.push({
        fn: (y: number) => solX.evalXOfY(y, cv),
        color: '#38bdf8',
        yBreaks: solX.yBreaks,
        width: 1.2,
        opacity: 0.3,
      });
    }
    if (solX.ivValid && solX.cVal !== null) {
      out.push({
        fn: (y: number) => solX.evalXOfY(y, solX.cVal as number),
        color: '#f59e0b',
        yBreaks: solX.yBreaks,
        width: 2.8,
      });
    }
    return out;
  }, [mode, solX]);

  const yCurves = useMemo(() => {
    if (mode !== 'linear_y') return [];
    const out = [];
    for (const cv of [-1.5, -0.5, 0.5, 1.5]) {
      out.push({
        fn: (x: number) => solY.evalSolution(x, cv),
        color: '#38bdf8',
        width: 1.2,
        opacity: 0.3,
      });
    }
    if (solY.ivValid && solY.cVal !== null) {
      out.push({
        fn: (x: number) => solY.evalSolution(x, solY.cVal as number),
        color: '#f59e0b',
        width: 2.8,
      });
    }
    return out;
  }, [mode, solY]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 07
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Reverse-Variable Linear Equation Studio
          </h3>
          <p className="text-xs text-slate-400">
            Compare Linear-in-x (y independent, plotting (g(y), y) with dx/dy slope vectors) against Linear-in-y.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('linear_x');
            setPresetXId('dxdy_plus_x_eq_y');
            setX0(0);
            setY0(1.0);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('linear_x')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer border ${mode === 'linear_x' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}
        >
          Linear in x : dx/dy + P(y)x = Q(y)
        </button>
        <button
          type="button"
          onClick={() => setMode('linear_y')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer border ${mode === 'linear_y' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}
        >
          Compare Linear in y : dy/dx + y = x
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          {mode === 'linear_x' && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Linear-in-x Equation
              </label>
              <select
                value={presetXId}
                onChange={(e) => {
                  const next = e.target.value;
                  setPresetXId(next);
                  if (next === 'dxdy_x_over_y_eq_y2' && Math.abs(y0) < 1e-6) setY0(1.0);
                }}
                className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white"
              >
                {LINEAR_X_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Point x₀</span>
                <span className="font-mono text-amber-300">{x0.toFixed(1)}</span>
              </div>
              <input type="range" min={-2} max={2} step={0.5} value={x0} onChange={(e) => setX0(Number(e.target.value))} className="w-full accent-amber-400" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Point y₀</span>
                <span className="font-mono text-amber-300">{y0.toFixed(1)}</span>
              </div>
              <input type="range" min={-1.5} max={2} step={0.5} value={y0} onChange={(e) => setY0(Number(e.target.value))} className="w-full accent-amber-400" />
            </div>
          </div>

          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 text-xs space-y-1">
            <div className="text-[10px] font-mono uppercase text-cyan-300">Variable Roles</div>
            {mode === 'linear_x' ? (
              <>
                <div className="text-slate-200">Independent variable: <strong>y</strong> (Integrating Factor uses <strong>dy</strong>!)</div>
                <div className="text-slate-300">Plotted coordinates: <strong className="font-mono text-amber-300">(g(y), y)</strong></div>
                <div className="text-slate-400 text-[11px]">{solX.reversalCondition}</div>
              </>
            ) : (
              <>
                <div className="text-slate-200">Independent variable: <strong>x</strong> (Integrating Factor uses <strong>dx</strong>)</div>
                <div className="text-slate-300">Plotted coordinates: <strong className="font-mono text-amber-300">(x, f(x))</strong></div>
              </>
            )}
          </div>

          {mode === 'linear_x' && !solX.ivValid ? (
            <div className="flex items-start gap-2 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{solX.ivError}</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3 text-xs text-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Coordinate axes strictly preserve standard horizontal x and vertical y for true curve geometry!</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 space-y-3">
          <BlockMath
            math={
              mode === 'linear_x'
                ? String.raw`\mu(y) = ${solX.muTex} \implies ${solX.productDerivTex} \implies \boxed{${solX.generalSolutionTex}}`
                : String.raw`\mu(x) = ${solY.muTex} \implies ${solY.productDerivTex} \implies \boxed{${solY.generalSolutionTex}}`
            }
            className="my-1 py-2.5"
          />

          <DiffEqGraphSVG
            curves={yCurves}
            parametricXYCurves={parametricXYCurves}
            slopeSegments={slopeSegments}
            markers={
              mode === 'linear_x'
                ? solX.ivValid
                  ? [{ x: x0, y: y0, kind: 'filled', color: '#f59e0b', label: `(${x0}, ${y0})` }]
                  : []
                : [{ x: x0, y: y0, kind: 'filled', color: '#f59e0b', label: `(${x0}, ${y0})` }]
            }
            initialHalfSpan={3.6}
            viewKey={`${mode}-${presetXId}`}
          />

          <BlockMath
            math={
              mode === 'linear_x'
                ? String.raw`\text{Selected Curve: } ${solX.particularSolutionTex}`
                : String.raw`\text{Selected Curve: } ${solY.particularSolutionTex}`
            }
          />
        </div>
      </div>
    </div>
  );
};
