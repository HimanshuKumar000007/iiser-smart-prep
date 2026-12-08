import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, Plus, Trash2 } from 'lucide-react';
import { AlignedDotPlotSVG } from '../../StatsChartSVG';
import { computeUngroupedStats } from '../../statsEngine';

export const DispersionExplorerLab: React.FC = () => {
  const [dataA, setDataA] = useState<number[]>([4, 5, 6]);
  const [dataB, setDataB] = useState<number[]>([0, 5, 10]);
  const [activeSet, setActiveSet] = useState<'A' | 'B'>('B');
  const [showMean, setShowMean] = useState(true);
  const [showMedian, setShowMedian] = useState(true);
  const [showStems, setShowStems] = useState(true);

  const statsA = useMemo(() => computeUngroupedStats(dataA), [dataA]);
  const statsB = useMemo(() => computeUngroupedStats(dataB), [dataB]);

  const activeData = activeSet === 'A' ? dataA : dataB;
  const setActiveData = activeSet === 'A' ? setDataA : setDataB;

  const updateVal = (idx: number, val: number) => {
    if (!Number.isFinite(val)) return;
    setActiveData((prev) => prev.map((v, i) => (i === idx ? val : v)));
  };

  const sumSignedB = statsB.deviationsFromMean.reduce((s, d) => s + d, 0);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 01
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Data Distribution and Dispersion Explorer
          </h3>
          <p className="text-xs text-slate-400">
            Compare two datasets on identical coordinate scales to see why equal averages can conceal wildly different spread.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setDataA([4, 5, 6]);
            setDataB([0, 5, 10]);
            setActiveSet('B');
            setShowMean(true);
            setShowMedian(true);
            setShowStems(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveSet('A')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold border cursor-pointer ${activeSet === 'A' ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}
            >
              Edit Dataset A
            </button>
            <button
              type="button"
              onClick={() => setActiveSet('B')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold border cursor-pointer ${activeSet === 'B' ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-white/5 border-white/10 text-slate-300'}`}
            >
              Edit Dataset B
            </button>
          </div>

          <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
            {activeData.map((val, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs font-mono text-slate-400 w-7">x{idx + 1}</span>
                <input
                  type="range"
                  min={-10}
                  max={25}
                  step={1}
                  value={val}
                  onChange={(e) => updateVal(idx, Number(e.target.value))}
                  className="flex-1 accent-amber-400"
                />
                <input
                  type="number"
                  value={val}
                  onChange={(e) => updateVal(idx, Number(e.target.value))}
                  className="w-16 rounded-lg bg-[#070B18] border border-white/15 px-2 py-1 text-xs font-mono text-white text-right"
                />
                {activeData.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setActiveData((prev) => prev.filter((_, i) => i !== idx))}
                    className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 cursor-pointer"
                    aria-label="Remove observation"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveData((prev) => (prev.length < 10 ? [...prev, 5] : prev))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add point
            </button>
            <button
              type="button"
              onClick={() => setActiveData((prev) => [...prev.slice(0, -1), 22])}
              className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-xs text-rose-200 cursor-pointer"
            >
              Inject extreme outlier (22)
            </button>
          </div>

          <div className="flex flex-wrap gap-3 text-xs text-slate-200">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showMean} onChange={(e) => setShowMean(e.target.checked)} className="accent-amber-400" /> Mean
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showMedian} onChange={(e) => setShowMedian(e.target.checked)} className="accent-emerald-400" /> Median
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showStems} onChange={(e) => setShowStems(e.target.checked)} className="accent-cyan-400" /> Deviation stems
            </label>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <AlignedDotPlotSVG
            datasets={[
              { label: 'Dataset A', values: dataA, color: '#38bdf8', mean: statsA.mean, median: statsA.median, showMean, showMedian, showDeviationStems: showStems },
              { label: 'Dataset B', values: dataB, color: '#f59e0b', mean: statsB.mean, median: statsB.median, showMean, showMedian, showDeviationStems: showStems },
            ]}
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono text-cyan-300 uppercase">A · Mean / Range</div>
              <div className="font-bold text-white font-mono mt-0.5">{statsA.mean.toFixed(2)} / {statsA.range.toFixed(2)}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono text-amber-300 uppercase">B · Mean / Range</div>
              <div className="font-bold text-white font-mono mt-0.5">{statsB.mean.toFixed(2)} / {statsB.range.toFixed(2)}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono text-slate-400 uppercase">B · Min / Max</div>
              <div className="font-bold text-white font-mono mt-0.5">{statsB.min} / {statsB.max}</div>
            </div>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3">
              <div className="text-[10px] font-mono text-emerald-300 uppercase">Σ(xᵢ − x̄) in B</div>
              <div className="font-bold text-emerald-200 font-mono mt-0.5">{sumSignedB.toFixed(4)}</div>
            </div>
          </div>
          <p className="text-xs text-slate-400">
            Notice that signed deviations around the mean always cancel identically to <strong>0.0000</strong> — motivating absolute deviations (Module 02) and squared deviations (Module 03).
          </p>
        </div>
      </div>
    </div>
  );
};
