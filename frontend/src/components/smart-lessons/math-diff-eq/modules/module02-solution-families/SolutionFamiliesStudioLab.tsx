import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { DiffEqGraphSVG } from '../../DiffEqGraphSVG';
import { computeSlopeField } from '../../diffEqEngine';

type PresetId = 'y1_2x' | 'y1_ky' | 'y1_neg_y' | 'y1_x_plus_y';

interface PresetDef {
  id: PresetId;
  label: string;
  eqTex: string;
  familyTex: (cVal: number, kVal: number) => string;
  generalTex: string;
  evalCurve: (x: number, cVal: number, kVal: number) => number;
  slopeFn: (x: number, y: number, kVal: number) => number;
  cFromIVP: (x0: number, y0: number, kVal: number) => number;
}

const PRESETS: PresetDef[] = [
  {
    id: 'y1_ky',
    label: "dy/dx = ky (Growth / Decay)",
    eqTex: String.raw`\frac{dy}{dx} = ky`,
    familyTex: (c, k) => String.raw`y = ${c.toFixed(2)}e^{${k.toFixed(2)}x}`,
    generalTex: String.raw`y = Ce^{kx}`,
    evalCurve: (x, c, k) => c * Math.exp(k * x),
    slopeFn: (_x, y, k) => k * y,
    cFromIVP: (x0, y0, k) => y0 * Math.exp(-k * x0),
  },
  {
    id: 'y1_2x',
    label: "dy/dx = 2x (Parabolas y = x² + C)",
    eqTex: String.raw`\frac{dy}{dx} = 2x`,
    familyTex: (c) => String.raw`y = x^2 ${c >= 0 ? `+ ${c.toFixed(2)}` : `- ${Math.abs(c).toFixed(2)}`}`,
    generalTex: String.raw`y = x^2 + C`,
    evalCurve: (x, c) => x * x + c,
    slopeFn: (x) => 2 * x,
    cFromIVP: (x0, y0) => y0 - x0 * x0,
  },
  {
    id: 'y1_neg_y',
    label: "dy/dx = -y (Exponential Decay)",
    eqTex: String.raw`\frac{dy}{dx} = -y`,
    familyTex: (c) => String.raw`y = ${c.toFixed(2)}e^{-x}`,
    generalTex: String.raw`y = Ce^{-x}`,
    evalCurve: (x, c) => c * Math.exp(-x),
    slopeFn: (_x, y) => -y,
    cFromIVP: (x0, y0) => y0 * Math.exp(x0),
  },
  {
    id: 'y1_x_plus_y',
    label: "dy/dx = x + y (Oblique Asymptote Family)",
    eqTex: String.raw`\frac{dy}{dx} = x + y`,
    familyTex: (c) => String.raw`y = -x - 1 ${c >= 0 ? `+ ${c.toFixed(2)}` : `- ${Math.abs(c).toFixed(2)}`}e^x`,
    generalTex: String.raw`y = -x - 1 + Ce^x`,
    evalCurve: (x, c) => -x - 1 + c * Math.exp(x),
    slopeFn: (x, y) => x + y,
    cFromIVP: (x0, y0) => (y0 + x0 + 1) * Math.exp(-x0),
  },
];

export const SolutionFamiliesStudioLab: React.FC = () => {
  const [presetId, setPresetId] = useState<PresetId>('y1_ky');
  const [kVal, setKVal] = useState(0.7);
  const [x0, setX0] = useState(0);
  const [y0, setY0] = useState(1.0);
  const [showFamily, setShowFamily] = useState(true);
  const [showSlopeField, setShowSlopeField] = useState(true);
  const [showParticular, setShowParticular] = useState(true);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const cParticular = useMemo(() => preset.cFromIVP(x0, y0, kVal), [preset, x0, y0, kVal]);
  const slopeAtPoint = preset.slopeFn(x0, y0, kVal);

  const slopeSegments = useMemo(
    () =>
      showSlopeField
        ? computeSlopeField((x, y) => preset.slopeFn(x, y, kVal), -3.8, 3.8, -2.2, 2.2, 'dy_dx', 15, 11)
        : [],
    [showSlopeField, preset, kVal]
  );

  const familyOffsets = [-2, -1, -0.4, 0, 0.4, 1, 2];
  const curves = useMemo(() => {
    const out = [];
    if (showFamily) {
      for (const cv of familyOffsets) {
        out.push({
          fn: (x: number) => preset.evalCurve(x, cv, kVal),
          color: '#38bdf8',
          width: 1.3,
          opacity: 0.35,
        });
      }
    }
    if (showParticular) {
      out.push({
        fn: (x: number) => preset.evalCurve(x, cParticular, kVal),
        color: '#f59e0b',
        width: 2.8,
      });
    }
    return out;
  }, [showFamily, showParticular, preset, cParticular, kVal]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 02
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            General and Particular Solution Studio
          </h3>
          <p className="text-xs text-slate-400">
            Adjust the initial condition (x₀, y₀) or constant C to pin down a unique curve inside the slope field.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPresetId('y1_ky');
            setKVal(0.7);
            setX0(0);
            setY0(1.0);
            setShowFamily(true);
            setShowSlopeField(true);
            setShowParticular(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Differential Equation
            </label>
            <select
              value={presetId}
              onChange={(e) => setPresetId(e.target.value as PresetId)}
              className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white"
            >
              {PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {presetId === 'y1_ky' && (
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Rate Constant k</span>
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
                <span>Initial x₀</span>
                <span className="font-mono text-amber-300">{x0.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={-2}
                max={2}
                step={0.2}
                value={x0}
                onChange={(e) => setX0(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Initial y₀</span>
                <span className="font-mono text-amber-300">{y0.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={-1.8}
                max={1.8}
                step={0.2}
                value={y0}
                onChange={(e) => setY0(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-slate-200 rounded-xl bg-white/[0.03] border border-white/10 p-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showFamily} onChange={(e) => setShowFamily(e.target.checked)} className="accent-cyan-400" />
              Show solution family (multiple C)
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showSlopeField} onChange={(e) => setShowSlopeField(e.target.checked)} className="accent-cyan-400" />
              Show normalized slope field
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showParticular} onChange={(e) => setShowParticular(e.target.checked)} className="accent-amber-400" />
              Highlight particular solution & tangent
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono uppercase text-slate-400">Matched Constant C</div>
              <div className="text-base font-bold text-amber-300 font-mono">{cParticular.toFixed(3)}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono uppercase text-slate-400">Slope at (x₀, y₀)</div>
              <div className="text-base font-bold text-cyan-300 font-mono">{slopeAtPoint.toFixed(3)}</div>
            </div>
          </div>

          <BlockMath math={String.raw`${preset.eqTex} \implies ${preset.familyTex(cParticular, kVal)}`} />
        </div>

        <div className="lg:col-span-7 space-y-3">
          <DiffEqGraphSVG
            curves={curves}
            slopeSegments={slopeSegments}
            lines={
              showParticular
                ? [
                    {
                      x1: x0 - 0.55,
                      y1: y0 - 0.55 * slopeAtPoint,
                      x2: x0 + 0.55,
                      y2: y0 + 0.55 * slopeAtPoint,
                      color: '#34d399',
                      width: 2.2,
                      label: `slope ${slopeAtPoint.toFixed(2)}`,
                    },
                  ]
                : []
            }
            markers={
              showParticular
                ? [{ x: x0, y: y0, kind: 'filled', color: '#f59e0b', label: `(${x0.toFixed(1)}, ${y0.toFixed(1)})` }]
                : []
            }
            initialHalfSpan={3.8}
            viewKey={`${presetId}-${kVal}`}
          />
          <p className="text-xs text-slate-300 leading-relaxed">
            General family: <strong className="text-cyan-300 font-mono">{preset.generalTex}</strong>. At{' '}
            <span className="font-mono text-amber-300">({x0.toFixed(1)}, {y0.toFixed(1)})</span>, the local slope is{' '}
            <span className="font-mono text-emerald-300">{slopeAtPoint.toFixed(3)}</span>, verified identically by the amber particular curve.
          </p>
        </div>
      </div>
    </div>
  );
};
