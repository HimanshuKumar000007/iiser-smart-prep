import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { DiffEqGraphSVG, DiffEqCurveSpec } from '../../DiffEqGraphSVG';
import { analyzeHomogeneousPreset, computeSlopeField } from '../../diffEqEngine';

const HOMOG_PRESETS = [
  { id: '1_plus_y_over_x', label: "dy/dx = 1 + y/x (Homogeneous & Linear)" },
  { id: 'v_plus_v2', label: "dy/dx = y/x + (y/x)² (Lost y=0 ray)" },
  { id: 'y_over_x', label: "dy/dx = y/x (Degenerate F(v)−v ≡ 0)" },
  { id: 'x_plus_y_nonhomog', label: "dy/dx = x + y (NOT degree-0 ratio!)" },
];

export const HomogeneousRatioLab: React.FC = () => {
  const [presetId, setPresetId] = useState('v_plus_v2');
  const [scaleT, setScaleT] = useState(2.0);
  const [raySlopeV, setRaySlopeV] = useState(1.0);
  const [cVal, setCVal] = useState(0.5);
  const [showSubSteps, setShowSubSteps] = useState(true);
  const [showSlopeField, setShowSlopeField] = useState(true);
  const [showConstRatio, setShowConstRatio] = useState(true);

  const info = useMemo(() => analyzeHomogeneousPreset(presetId, scaleT), [presetId, scaleT]);

  const sampleX = 1.1;
  const sampleY = raySlopeV * sampleX;
  const scaledX = scaleT * sampleX;
  const scaledY = scaleT * sampleY;
  const f1 = info.slopeFn(sampleX, sampleY);
  const f2 = info.slopeFn(scaledX, scaledY);

  const slopeSegments = useMemo(
    () =>
      showSlopeField
        ? computeSlopeField(info.slopeFn, -3.6, 3.6, -2.2, 2.2, 'dy_dx', 14, 10)
        : [],
    [showSlopeField, info]
  );

  const curves = useMemo<DiffEqCurveSpec[]>(() => {
    const out: DiffEqCurveSpec[] = [
      {
        fn: (x: number) => info.evalCurve(x, cVal),
        color: '#f59e0b',
        width: 2.7,
        breaks: presetId === 'x_plus_y_nonhomog' ? [] : presetId === 'v_plus_v2' ? [0, Math.exp(-cVal), -Math.exp(-cVal)] : [0],
      },
      {
        fn: (x: number) => raySlopeV * x,
        color: '#38bdf8',
        width: 1.5,
        dashed: true,
      },
    ];
    if (showConstRatio && presetId === 'v_plus_v2') {
      out.push({ fn: () => 0, color: '#34d399', width: 2.0, dashed: true, breaks: [0] });
    }
    return out;
  }, [info, cVal, raySlopeV, showConstRatio, presetId]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 05
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Homogeneous Equation and Ratio Substitution Studio
          </h3>
          <p className="text-xs text-slate-400">
            Verify scaling invariance F(tx, ty) = F(x, y) along a radial ray y = vx and track y = vx reduction.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPresetId('v_plus_v2');
            setScaleT(2.0);
            setRaySlopeV(1.0);
            setCVal(0.5);
            setShowSubSteps(true);
            setShowSlopeField(true);
            setShowConstRatio(true);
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
              Differential Equation
            </label>
            <select
              value={presetId}
              onChange={(e) => setPresetId(e.target.value)}
              className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white"
            >
              {HOMOG_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Ray Ratio v = y/x</span>
                <span className="font-mono text-cyan-300">{raySlopeV.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={-1.5}
                max={1.5}
                step={0.25}
                value={raySlopeV}
                onChange={(e) => setRaySlopeV(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Scaling Factor t</span>
                <span className="font-mono text-emerald-300">{scaleT.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.5}
                value={scaleT}
                onChange={(e) => setScaleT(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Solution Parameter C</span>
              <span className="font-mono text-amber-300">{cVal.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={-2}
              max={2}
              step={0.25}
              value={cVal}
              onChange={(e) => setCVal(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>

          <div className="space-y-1.5 text-xs text-slate-200 rounded-xl bg-white/[0.03] border border-white/10 p-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showSubSteps} onChange={(e) => setShowSubSteps(e.target.checked)} className="accent-cyan-400" />
              Show y = vx reduction steps
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showSlopeField} onChange={(e) => setShowSlopeField(e.target.checked)} className="accent-cyan-400" />
              Show slope field
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showConstRatio} onChange={(e) => setShowConstRatio(e.target.checked)} className="accent-emerald-400" />
              Highlight F(v) = v straight-line solution
            </label>
          </div>

          <div className={`rounded-xl border p-3 text-xs space-y-1 ${info.isHomogeneousRatioType ? 'bg-emerald-500/10 border-emerald-400/25' : 'bg-rose-500/10 border-rose-400/25'}`}>
            <div className={`text-[10px] font-bold uppercase tracking-wider ${info.isHomogeneousRatioType ? 'text-emerald-300' : 'text-rose-300'}`}>
              {info.isHomogeneousRatioType ? 'Homogeneous Ratio Type (Deg 0)' : 'NOT Homogeneous Ratio Type'}
            </div>
            <div className="text-slate-200 font-mono text-[11px]">
              F({sampleX.toFixed(1)}, {sampleY.toFixed(2)}) = {f1 !== null ? f1.toFixed(3) : '—'} vs. F({scaledX.toFixed(1)}, {scaledY.toFixed(2)}) = {f2 !== null ? f2.toFixed(3) : '—'}
            </div>
            <p className="text-slate-300 text-[11px]">{info.domainRestriction}</p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <DiffEqGraphSVG
            curves={curves}
            slopeSegments={slopeSegments}
            markers={[
              { x: sampleX, y: sampleY, kind: 'filled', color: '#38bdf8', label: '(x, vx)' },
              { x: scaledX, y: scaledY, kind: 'filled', color: '#34d399', label: '(tx, tvx)' },
            ]}
            initialHalfSpan={3.6}
            viewKey={presetId}
          />

          {showSubSteps && (
            <div className="space-y-2 text-xs">
              <BlockMath math={info.scalingCheckTex} className="my-2 py-2.5" />
              <BlockMath math={info.reducedSeparableTex} className="my-2 py-2.5" />
              <BlockMath math={String.raw`\boxed{${info.generalSolutionTex}}`} className="my-2 py-2.5" />
              {info.constantRatioSolutions.length > 0 && (
                <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-3 text-amber-200">
                  <strong className="uppercase text-[10px] tracking-wider block mb-0.5">Constant-Ratio Check (F(v) = v)</strong>
                  {info.constantRatioSolutions[0]}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
