import React, { useMemo, useState } from 'react';
import { Split, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BlockMath, InlineMath } from '../../MathView';
import { DiffEqGraphSVG, DiffEqLineSpec } from '../../DiffEqGraphSVG';
import { computeSlopeField, solveSeparablePreset } from '../../diffEqEngine';

type SepPresetId = 'dy_y2' | 'dy_y_y_minus_1' | 'dy_xy' | 'dy_x_1py2';

const PRESETS: { id: SepPresetId; label: string; eqRoots: number[] }[] = [
  { id: 'dy_y2', label: "y' = y²", eqRoots: [0] },
  { id: 'dy_y_y_minus_1', label: "y' = y(y − 1)", eqRoots: [0, 1] },
  { id: 'dy_xy', label: "y' = xy", eqRoots: [0] },
  { id: 'dy_x_1py2', label: "y' = x(1 + y²)", eqRoots: [] },
];

export const VariableSeparableLab: React.FC = () => {
  const [presetId, setPresetId] = useState<SepPresetId>('dy_y2');
  const [cVal, setCVal] = useState<number>(1);
  const [includeEquilibria, setIncludeEquilibria] = useState<boolean>(true);

  const presetMeta = PRESETS.find((p) => p.id === presetId)!;
  const res = useMemo(() => solveSeparablePreset(presetId, { cVal }), [presetId, cVal]);

  const xMin = -3;
  const xMax = 3;
  const yMin = -2.2;
  const yMax = 2.6;

  const slopeSegments = useMemo(
    () => computeSlopeField((x, y) => res.slopeFn(x, y), xMin, xMax, yMin, yMax, 'dy_dx', 11, 9),
    [res]
  );

  const eqLines: DiffEqLineSpec[] = presetMeta.eqRoots.map((rootY) => ({
    x1: -10,
    y1: rootY,
    x2: 10,
    y2: rootY,
    color: includeEquilibria ? '#34d399' : '#fb7185',
    width: includeEquilibria ? 2.2 : 1.5,
    dashed: !includeEquilibria,
    label: includeEquilibria ? `y = ${rootY} (recovered)` : `y = ${rootY} (LOST if divided!)`,
  }));

  const breaks = useMemo(() => res.breaksForC(cVal, -10, 10), [res, cVal]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 04 Lab: Separable Factorization &amp; Equilibrium Recovery
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Factoring dy/dx = f(x)g(y) &amp; Recovering Lost g(y) = 0 Roots
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setPresetId('dy_y2');
            setCVal(1);
            setIncludeEquilibria(true);
          }}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Preset Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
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

        <label className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#090D22] border border-white/10 text-xs cursor-pointer">
          <input
            type="checkbox"
            checked={includeEquilibria}
            onChange={(e) => setIncludeEquilibria(e.target.checked)}
            className="accent-emerald-400"
          />
          <span className={includeEquilibria ? 'text-emerald-300 font-semibold' : 'text-rose-300 font-semibold'}>
            Recover Zero-Factor Roots g(y) = 0
          </span>
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 space-y-2.5">
          <DiffEqGraphSVG
            viewKey={`${presetId}-${cVal}`}
            initialHalfSpan={3.2}
            initialCenterX={0}
            initialCenterY={0.3}
            slopeSegments={slopeSegments}
            lines={eqLines}
            curves={[
              {
                fn: (x) => res.evalGeneral(x, cVal),
                color: '#22d3ee',
                breaks,
                width: 2.6,
              },
              {
                fn: (x) => res.evalGeneral(x, cVal + 1),
                color: '#38bdf8',
                breaks: res.breaksForC(cVal + 1, -10, 10),
                width: 1.3,
                opacity: 0.3,
              },
              {
                fn: (x) => res.evalGeneral(x, cVal - 1),
                color: '#38bdf8',
                breaks: res.breaksForC(cVal - 1, -10, 10),
                width: 1.3,
                opacity: 0.3,
              },
            ]}
            markers={breaks.slice(0, 4).map((bx) => ({
              x: bx,
              y: 0,
              kind: 'open',
              color: '#fbbf24',
              label: `pole x=${bx.toFixed(2)}`,
            }))}
          />

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Integration Constant <InlineMath math="C" /></span>
              <span className="font-mono text-amber-300 font-bold">{cVal.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={-2}
              max={2.5}
              step={0.25}
              value={cVal}
              onChange={(e) => setCVal(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-2.5 text-xs">
          {/* Factorization Strip */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold flex items-center gap-1.5">
              <Split className="w-3.5 h-3.5" />
              1. Factor Product f(x) · g(y)
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="p-2 rounded bg-black/50 border border-white/5 text-center text-cyan-200">
                <InlineMath math={res.xFactorTex} />
              </div>
              <div className="p-2 rounded bg-black/50 border border-white/5 text-center text-amber-200">
                <InlineMath math={res.yFactorTex} />
              </div>
            </div>
          </div>

          {/* Equilibrium Check */}
          <div
            className={`p-3 rounded-xl border space-y-1 ${
              presetMeta.eqRoots.length === 0
                ? 'bg-[#090D22] border-white/10'
                : includeEquilibria
                ? 'bg-emerald-950/20 border-emerald-500/35'
                : 'bg-rose-950/25 border-rose-500/40'
            }`}
          >
            <div className="text-[10px] font-mono uppercase font-bold flex items-center gap-1.5">
              {presetMeta.eqRoots.length === 0 || includeEquilibria ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
              )}
              <span className={presetMeta.eqRoots.length > 0 && !includeEquilibria ? 'text-rose-300' : 'text-emerald-300'}>
                2. Zero-Factor Roots g(y) = 0
              </span>
            </div>
            {res.constantSolutions.map((cs, i) => (
              <div key={i} className="text-[11px] text-slate-200">
                • {cs}
              </div>
            ))}
            {presetMeta.eqRoots.length > 0 && !includeEquilibria && (
              <div className="text-[11px] text-rose-300 font-semibold pt-0.5">
                Warning: Dividing by g(y) silently discarded {presetMeta.eqRoots.map((r) => `y = ${r}`).join(', ')}!
              </div>
            )}
          </div>

          {/* Separated & Integrated Solution */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-amber-300 font-bold">
              3. Separate, Integrate &amp; Solve
            </div>
            <div className="text-center p-1.5 rounded bg-black/50 border border-white/5">
              <InlineMath math={res.separatedTex} />
            </div>
            <div className="text-center p-1.5 rounded bg-black/50 border border-white/5">
              <InlineMath math={res.integratedTex} />
            </div>
            <BlockMath math={res.generalSolutionTex} className="!my-0 !py-2 border-cyan-500/30" />
            <p className="text-[11px] text-slate-400 leading-relaxed">{res.domainRestriction}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
