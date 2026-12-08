import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { DiffEqGraphSVG } from '../../DiffEqGraphSVG';
import { computeSlopeField, solveSeparablePreset } from '../../diffEqEngine';

const SEP_PRESETS = [
  { id: 'dy_xy', label: "y' = xy" },
  { id: 'dy_x_1py2', label: "y' = x(1 + y²)" },
  { id: 'dy_ky', label: "y' = ky" },
  { id: 'dy_x_over_y', label: "y' = x/y" },
  { id: 'dy_y_y_minus_1', label: "y' = y(y − 1) (2 equilibria!)" },
];

export const SeparationStudioLab: React.FC = () => {
  const [presetId, setPresetId] = useState('dy_y_y_minus_1');
  const [kVal, setKVal] = useState(0.8);
  const [x0, setX0] = useState(0);
  const [y0, setY0] = useState(0.5);
  const [showSteps, setShowSteps] = useState(true);
  const [showCurves, setShowCurves] = useState(true);

  const sol = useMemo(
    () => solveSeparablePreset(presetId, { x0, y0, kVal }),
    [presetId, x0, y0, kVal]
  );

  const ivpC = useMemo(() => sol.cFromInitial(x0, y0, kVal), [sol, x0, y0, kVal]);

  const slopeSegments = useMemo(
    () => computeSlopeField((x, y) => sol.slopeFn(x, y, kVal), -3.6, 3.6, -2.2, 2.2, 'dy_dx', 14, 10),
    [sol, kVal]
  );

  const curves = useMemo(() => {
    if (!showCurves) return [];
    const out = [];
    if (ivpC.valid) {
      out.push({
        fn: (x: number) => sol.evalGeneral(x, ivpC.cVal, kVal),
        color: '#f59e0b',
        width: 2.8,
        breaks: sol.breaksForC(ivpC.cVal, -5, 5),
      });
    }
    if (presetId === 'dy_y_y_minus_1') {
      out.push({ fn: () => 0, color: '#34d399', width: 1.8, dashed: true });
      out.push({ fn: () => 1, color: '#34d399', width: 1.8, dashed: true });
    } else if (presetId === 'dy_xy' || presetId === 'dy_ky') {
      out.push({ fn: () => 0, color: '#34d399', width: 1.5, dashed: true });
    }
    return out;
  }, [showCurves, ivpC, sol, kVal, presetId]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 04
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Separation of Variables Studio
          </h3>
          <p className="text-xs text-slate-400">
            Factor f(x)g(y), detect lost zero-factor equilibria BEFORE dividing, combine constants, and inspect valid intervals.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPresetId('dy_y_y_minus_1');
            setKVal(0.8);
            setX0(0);
            setY0(0.5);
            setShowSteps(true);
            setShowCurves(true);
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
              Separable Equation
            </label>
            <select
              value={presetId}
              onChange={(e) => setPresetId(e.target.value)}
              className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white"
            >
              {SEP_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {presetId === 'dy_ky' && (
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Parameter k</span>
                <span className="font-mono text-cyan-300">{kVal.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-1.5}
                max={1.5}
                step={0.1}
                value={kVal}
                onChange={(e) => setKVal(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>x₀</span>
                <span className="font-mono text-amber-300">{x0.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={-1.5}
                max={1.5}
                step={0.25}
                value={x0}
                onChange={(e) => setX0(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>y₀</span>
                <span className="font-mono text-amber-300">{y0.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={-1}
                max={2}
                step={0.25}
                value={y0}
                onChange={(e) => setY0(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>

          <div className="flex gap-3 text-xs text-slate-200">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showSteps} onChange={(e) => setShowSteps(e.target.checked)} className="accent-cyan-400" />
              Show steps
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showCurves} onChange={(e) => setShowCurves(e.target.checked)} className="accent-amber-400" />
              Show curves
            </label>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3 text-xs space-y-1">
            <div className="font-semibold uppercase tracking-wider text-emerald-300 text-[10px]">
              Constant / Equilibrium Check Before Division
            </div>
            {sol.constantSolutions.map((cs, i) => (
              <div key={i} className="text-emerald-100">{cs}</div>
            ))}
          </div>

          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 text-xs text-slate-300 space-y-1">
            <div className="text-[10px] font-mono uppercase text-amber-300">IVP &amp; Domain</div>
            <div>{ivpC.message}</div>
            <div className="text-slate-400">{sol.domainRestriction}</div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {showSteps && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
                <div className="text-[10px] uppercase text-slate-400 font-mono">1. Factor &amp; Separate</div>
                <div className="text-cyan-300 font-mono mt-1">{sol.xFactorTex} · {sol.yFactorTex}</div>
                <BlockMath math={sol.separatedTex} className="my-1.5 py-2" />
              </div>
              <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
                <div className="text-[10px] uppercase text-slate-400 font-mono">2. Integrate &amp; Solve</div>
                <BlockMath math={sol.integratedTex} className="my-1.5 py-2" />
                <div className="text-emerald-300 font-mono">{sol.generalSolutionTex}</div>
              </div>
            </div>
          )}

          <DiffEqGraphSVG
            curves={curves}
            slopeSegments={slopeSegments}
            markers={ivpC.valid ? [{ x: x0, y: y0, kind: 'filled', color: '#f59e0b', label: `(${x0}, ${y0})` }] : []}
            initialHalfSpan={3.6}
            viewKey={`${presetId}-${kVal}`}
          />
          <BlockMath math={String.raw`\text{Selected Curve: } ${sol.particularSolutionTex}`} />
        </div>
      </div>
    </div>
  );
};
