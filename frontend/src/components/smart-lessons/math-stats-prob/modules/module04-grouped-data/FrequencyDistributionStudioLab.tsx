import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, Plus, Trash2, AlertTriangle } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { GroupedHistogramSVG } from '../../StatsChartSVG';
import { computeDiscreteFreqStats, computeGroupedStats, GroupedClassRow } from '../../statsEngine';

const DEFAULT_CLASSES: GroupedClassRow[] = [
  { lower: 0, upper: 10, f: 2 },
  { lower: 10, upper: 20, f: 3 },
  { lower: 20, upper: 30, f: 5 },
];

export const FrequencyDistributionStudioLab: React.FC = () => {
  const [dataMode, setDataMode] = useState<'continuous' | 'discrete'>('continuous');
  const [classes, setClasses] = useState<GroupedClassRow[]>(DEFAULT_CLASSES);
  const [discRows, setDiscRows] = useState([
    { x: 1, f: 2 },
    { x: 2, f: 3 },
    { x: 3, f: 5 },
  ]);
  const [method, setMethod] = useState<'direct' | 'assumed' | 'step'>('step');
  const [assumedA, setAssumedA] = useState(15);
  const [stepH, setStepH] = useState(10);
  const [showPolygon, setShowPolygon] = useState(true);
  const [showMeanSd, setShowMeanSd] = useState(true);

  const grpStats = useMemo(() => computeGroupedStats(classes, assumedA, stepH), [classes, assumedA, stepH]);
  const discStats = useMemo(() => computeDiscreteFreqStats(discRows), [discRows]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 04
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Grouped Data and Frequency Distribution Studio
          </h3>
          <p className="text-xs text-slate-400">
            Verify Direct, Assumed Mean, and Step-Deviation equivalence with frequency-density histograms for unequal class widths.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setDataMode('continuous');
            setClasses(DEFAULT_CLASSES);
            setAssumedA(15);
            setStepH(10);
            setMethod('step');
            setShowPolygon(true);
            setShowMeanSd(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setDataMode('continuous')} className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${dataMode === 'continuous' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
          Continuous Grouped Classes
        </button>
        <button type="button" onClick={() => setDataMode('discrete')} className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${dataMode === 'discrete' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
          Discrete Frequency Values
        </button>
      </div>

      {dataMode === 'continuous' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-3">
            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              {classes.map((c, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-1.5 items-center text-xs font-mono">
                  <input type="number" value={c.lower} onChange={(e) => setClasses((p) => p.map((r, j) => (j === idx ? { ...r, lower: Number(e.target.value) } : r)))} className="col-span-3 rounded-lg bg-[#070B18] border border-white/15 px-2 py-1 text-white" aria-label="Lower boundary" />
                  <span className="col-span-1 text-center text-slate-400">–</span>
                  <input type="number" value={c.upper} onChange={(e) => setClasses((p) => p.map((r, j) => (j === idx ? { ...r, upper: Number(e.target.value) } : r)))} className="col-span-3 rounded-lg bg-[#070B18] border border-white/15 px-2 py-1 text-white" aria-label="Upper boundary" />
                  <span className="col-span-1 text-right text-slate-400">f:</span>
                  <input type="number" min={0} value={c.f} onChange={(e) => setClasses((p) => p.map((r, j) => (j === idx ? { ...r, f: Number(e.target.value) } : r)))} className="col-span-3 rounded-lg bg-[#070B18] border border-white/15 px-2 py-1 text-amber-300" aria-label="Frequency" />
                  {classes.length > 2 && (
                    <button type="button" onClick={() => setClasses((p) => p.filter((_, j) => j !== idx))} className="col-span-1 p-1 text-rose-300 hover:text-rose-200 cursor-pointer" aria-label="Remove class">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                const lastU = classes[classes.length - 1]?.upper ?? 30;
                setClasses((p) => [...p, { lower: lastU, upper: lastU + 10, f: 4 }]);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add class interval
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">Assumed Mean A</label>
                <input type="number" value={assumedA} onChange={(e) => setAssumedA(Number(e.target.value))} className="w-full rounded-lg bg-[#070B18] border border-white/15 px-2.5 py-1.5 text-xs font-mono text-cyan-300" />
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">Step Scale h (&gt;0)</label>
                <input type="number" value={stepH} onChange={(e) => setStepH(Number(e.target.value))} className="w-full rounded-lg bg-[#070B18] border border-white/15 px-2.5 py-1.5 text-xs font-mono text-amber-300" />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 text-xs">
              {[
                { id: 'direct', label: 'Direct' },
                { id: 'assumed', label: 'Assumed Mean' },
                { id: 'step', label: 'Step-Deviation' },
              ].map((m) => (
                <button key={m.id} type="button" onClick={() => setMethod(m.id as 'direct' | 'assumed' | 'step')} className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${method === m.id ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>
                  {m.label}
                </button>
              ))}
            </div>

            <div className="flex gap-4 text-xs text-slate-200">
              <label className="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={showPolygon} onChange={(e) => setShowPolygon(e.target.checked)} className="accent-emerald-400" /> Frequency polygon</label>
              <label className="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={showMeanSd} onChange={(e) => setShowMeanSd(e.target.checked)} className="accent-amber-400" /> Mean ± σ band</label>
            </div>

            {!grpStats.valid && (
              <div className="flex items-start gap-2 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-200">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{grpStats.error}</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-3">
            {grpStats.valid && (
              <>
                <GroupedHistogramSVG rows={grpStats.rows} mean={grpStats.meanDirect} stdDev={grpStats.stdDev} showPolygon={showPolygon} showMeanSd={showMeanSd} />
                <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#070B18]">
                  <table className="w-full text-left text-[11px] font-mono border-collapse min-w-[480px]">
                    <thead>
                      <tr className="border-b border-white/10 text-cyan-300">
                        <th className="p-2">Class</th>
                        <th className="p-2 text-right">fᵢ</th>
                        <th className="p-2 text-right">xᵢ</th>
                        <th className="p-2 text-right">cf</th>
                        <th className="p-2 text-right">{method === 'direct' ? 'f·xᵢ' : method === 'assumed' ? 'd=xᵢ−A' : 'u=d/h'}</th>
                        <th className="p-2 text-right">f(xᵢ−x̄)²</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-slate-200">
                      {grpStats.rows.map((r, i) => (
                        <tr key={i}>
                          <td className="p-2">{r.lower}–{r.upper}</td>
                          <td className="p-2 text-right">{r.f}</td>
                          <td className="p-2 text-right">{r.classMark}</td>
                          <td className="p-2 text-right">{r.cumulativeFreq}</td>
                          <td className="p-2 text-right">{method === 'direct' ? r.fx.toFixed(1) : method === 'assumed' ? r.dAssumed.toFixed(1) : r.uStep.toFixed(2)}</td>
                          <td className="p-2 text-right text-amber-300">{r.fSqDevMean.toFixed(1)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="rounded-xl bg-[#070B18] border border-white/10 p-2.5">
                    <div className="text-[10px] font-mono text-slate-400">N / Mean</div>
                    <div className="font-bold text-white font-mono">{grpStats.totalFreq} / {grpStats.meanDirect.toFixed(2)}</div>
                  </div>
                  <div className="rounded-xl bg-[#070B18] border border-white/10 p-2.5">
                    <div className="text-[10px] font-mono text-slate-400">Median / MD Est.</div>
                    <div className="font-bold text-emerald-300 font-mono">{grpStats.medianEstimate?.toFixed(2) ?? '—'} / {grpStats.meanDevEstimate.toFixed(2)}</div>
                  </div>
                  <div className="rounded-xl bg-[#070B18] border border-white/10 p-2.5">
                    <div className="text-[10px] font-mono text-slate-400">Variance σ²</div>
                    <div className="font-bold text-cyan-300 font-mono">{grpStats.varianceDirect.toFixed(2)}</div>
                  </div>
                  <div className="rounded-xl bg-[#070B18] border border-amber-500/25 p-2.5">
                    <div className="text-[10px] font-mono text-amber-300">SD σ / CV%</div>
                    <div className="font-bold text-white font-mono">{grpStats.stdDev.toFixed(3)} / {grpStats.cv !== null ? `${grpStats.cv.toFixed(1)}%` : 'N/A'}</div>
                  </div>
                </div>

                <BlockMath
                  math={
                    method === 'direct'
                      ? String.raw`\bar{x}_{\text{direct}} = ${grpStats.meanDirect.toFixed(3)}, \quad \sigma^2 = ${grpStats.varianceDirect.toFixed(3)}`
                      : method === 'assumed'
                      ? String.raw`\bar{x}_{\text{assumed}} = ${grpStats.meanAssumed.toFixed(3)}, \quad \sigma^2 = ${grpStats.varianceAssumed.toFixed(3)}`
                      : String.raw`\bar{x}_{\text{step}} = ${grpStats.meanStep.toFixed(3)}, \quad \sigma^2 = h^2\sigma_u^2 = ${grpStats.varianceStep.toFixed(3)}`
                  }
                />
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            {discRows.map((r, i) => (
              <div key={i} className="flex items-center gap-3 font-mono">
                <span>Value x = {r.x}</span>
                <span>f =</span>
                <input type="number" min={0} value={r.f} onChange={(e) => setDiscRows((p) => p.map((row, j) => (j === i ? { ...row, f: Math.max(0, Number(e.target.value)) } : row)))} className="w-20 rounded-lg bg-[#070B18] border border-white/15 px-2 py-1 text-white" />
              </div>
            ))}
          </div>
          {discStats.valid && (
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-4 font-mono space-y-1 text-slate-200">
              <div>Total Frequency N = <strong className="text-white">{discStats.totalFreq}</strong></div>
              <div>Mean x̄ = <strong className="text-amber-300">{discStats.mean.toFixed(3)}</strong></div>
              <div>Variance σ² = <strong className="text-cyan-300">{discStats.variance.toFixed(4)}</strong></div>
              <div>Std Dev σ = <strong className="text-emerald-300">{discStats.stdDev.toFixed(4)}</strong></div>
              <div>MD(x̄) = <strong>{discStats.meanDevMean.toFixed(3)}</strong></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
