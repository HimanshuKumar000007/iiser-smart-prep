import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { AlignedDotPlotSVG } from '../../StatsChartSVG';
import { transformStatsDataset } from '../../statsEngine';

export const VarianceExplorerLab: React.FC = () => {
  const [values, setValues] = useState<number[]>([2, 4, 6, 8, 10]);
  const [scaleA, setScaleA] = useState(1);
  const [shiftB, setShiftB] = useState(0);
  const [formulaMode, setFormulaMode] = useState<'direct' | 'shortcut'>('direct');

  const { original, transformed, transformedValues } = useMemo(
    () => transformStatsDataset(values, scaleA, shiftB),
    [values, scaleA, shiftB]
  );

  const hasTransform = scaleA !== 1 || shiftB !== 0;

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 03
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Variance and Standard Deviation Studio
          </h3>
          <p className="text-xs text-slate-400">
            Change observations or apply y = ax + b to test direct vs. shortcut variance, translation invariance, and scaling by |a|.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setValues([2, 4, 6, 8, 10]);
            setScaleA(1);
            setShiftB(0);
            setFormulaMode('direct');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset dataset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-slate-300">Observations (Editable):</div>
            <div className="grid grid-cols-5 gap-1.5">
              {values.map((v, idx) => (
                <input
                  key={idx}
                  type="number"
                  value={v}
                  onChange={(e) => {
                    const nv = Number(e.target.value);
                    if (Number.isFinite(nv)) {
                      setValues((p) => p.map((x, i) => (i === idx ? nv : x)));
                    }
                  }}
                  className="rounded-lg bg-[#070B18] border border-white/15 px-2 py-1.5 text-xs font-mono text-white text-center"
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setValues([5, 5, 5, 5, 5])}
              className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-xs text-emerald-200 cursor-pointer"
            >
              Explore zero dispersion
            </button>
            <button
              type="button"
              onClick={() => setValues([2, 4, 6, 8, 20])}
              className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-xs text-rose-200 cursor-pointer"
            >
              Test outlier (20)
            </button>
          </div>

          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 space-y-2.5">
            <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold">
              Affine Transform yᵢ = a xᵢ + b
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Scale a</span><span className="font-mono text-amber-300">{scaleA}</span></div>
                <input type="range" min={-3} max={3} step={1} value={scaleA} onChange={(e) => setScaleA(Number(e.target.value))} className="w-full accent-amber-400" />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Shift b</span><span className="font-mono text-cyan-300">{shiftB}</span></div>
                <input type="range" min={-5} max={5} step={1} value={shiftB} onChange={(e) => setShiftB(Number(e.target.value))} className="w-full accent-cyan-400" />
              </div>
            </div>
          </div>

          <div className="flex gap-2 text-xs">
            <button type="button" onClick={() => setFormulaMode('direct')} className={`flex-1 py-1.5 rounded-lg border cursor-pointer font-semibold ${formulaMode === 'direct' ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>
              Direct Formula
            </button>
            <button type="button" onClick={() => setFormulaMode('shortcut')} className={`flex-1 py-1.5 rounded-lg border cursor-pointer font-semibold ${formulaMode === 'shortcut' ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>
              Shortcut Formula
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <AlignedDotPlotSVG
            datasets={
              hasTransform
                ? [
                    { label: 'Original x (with x̄ ± σ)', values, color: '#38bdf8', mean: original.mean, stdDev: original.stdDev, showStdBand: true },
                    { label: `Transformed y = ${scaleA}x ${shiftB >= 0 ? `+ ${shiftB}` : `- ${Math.abs(shiftB)}`}`, values: transformedValues, color: '#f59e0b', mean: transformed.mean, stdDev: transformed.stdDev, showStdBand: true },
                  ]
                : [{ label: 'Dataset x (with x̄ ± σ span)', values, color: '#38bdf8', mean: original.mean, stdDev: original.stdDev, showStdBand: true, showDeviationStems: true }]
            }
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Mean x̄</div>
              <div className="text-lg font-extrabold text-amber-300 font-mono">{original.mean.toFixed(2)}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono text-slate-400 uppercase">MD(x̄)</div>
              <div className="text-lg font-extrabold text-emerald-300 font-mono">{original.meanDevMean.toFixed(2)}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Variance σ²</div>
              <div className="text-lg font-extrabold text-cyan-300 font-mono">{original.variance.toFixed(2)}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-amber-500/25 p-3">
              <div className="text-[10px] font-mono text-amber-300 uppercase">Std Dev σ</div>
              <div className="text-lg font-extrabold text-white font-mono">{original.stdDev.toFixed(3)}</div>
            </div>
          </div>

          <BlockMath
            math={
              formulaMode === 'direct'
                ? String.raw`\sigma^2 = \frac{\sum (x_i - ${original.mean.toFixed(2)})^2}{${original.n}} = ${original.variance.toFixed(3)}, \qquad \sigma = \sqrt{${original.variance.toFixed(3)}} \approx ${original.stdDev.toFixed(3)}`
                : String.raw`\sigma^2 = \frac{\sum x_i^2}{${original.n}} - (${original.mean.toFixed(2)})^2 = ${original.shortcutVariance.toFixed(3)}, \qquad \sigma \approx ${original.stdDev.toFixed(3)}`
            }
          />

          {hasTransform && (
            <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-3 text-xs font-mono text-amber-100">
              Transformed y = {scaleA}x {shiftB >= 0 ? `+ ${shiftB}` : `- ${Math.abs(shiftB)}`}:{' '}
              <strong>ȳ = {transformed.mean.toFixed(2)}</strong> · <strong>σ_y² = {transformed.variance.toFixed(2)}</strong> (= {scaleA * scaleA}·σₓ²) · <strong>σ_y = {transformed.stdDev.toFixed(3)}</strong> (= |{scaleA}|·σₓ).
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
