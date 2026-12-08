import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { computeDiscreteFreqStats, computeGroupedStats, computeUngroupedStats } from '../../statsEngine';

export const MeanDeviationStudioLab: React.FC = () => {
  const [mode, setMode] = useState<'ungrouped' | 'discrete' | 'grouped'>('ungrouped');
  const [refChoice, setRefChoice] = useState<'mean' | 'median' | 'custom'>('median');
  const [customA, setCustomA] = useState(6.0);

  const [rawVals, setRawVals] = useState<number[]>([2, 4, 6, 8, 10]);
  const [discRows, setDiscRows] = useState<{ x: number; f: number }[]>([
    { x: 1, f: 2 },
    { x: 2, f: 3 },
    { x: 3, f: 5 },
  ]);
  const [grpRows] = useState([
    { lower: 0, upper: 10, f: 2 },
    { lower: 10, upper: 20, f: 3 },
    { lower: 20, upper: 30, f: 5 },
  ]);

  const ungrouped = useMemo(() => computeUngroupedStats(rawVals), [rawVals]);
  const discrete = useMemo(() => computeDiscreteFreqStats(discRows), [discRows]);
  const grouped = useMemo(() => computeGroupedStats(grpRows), [grpRows]);

  const activeItems = useMemo(() => {
    if (mode === 'ungrouped') {
      const refVal = refChoice === 'mean' ? ungrouped.mean : refChoice === 'median' ? ungrouped.median : customA;
      const items = rawVals.map((x, idx) => ({ label: `x${idx + 1} = ${x}`, x, f: 1, absDev: Math.abs(x - refVal) }));
      const totalF = items.length;
      const sumAbs = items.reduce((s, r) => s + r.absDev, 0);
      return { refVal, items, totalF, sumAbs, md: sumAbs / Math.max(1, totalF), minRef: ungrouped.median, mdAtMedian: ungrouped.meanDevMedian, mdAtMean: ungrouped.meanDevMean };
    }
    if (mode === 'discrete') {
      const refVal = refChoice === 'mean' ? discrete.mean : refChoice === 'median' ? discrete.median : customA;
      const items = discRows.map((r) => ({ label: `x = ${r.x}`, x: r.x, f: r.f, absDev: Math.abs(r.x - refVal) }));
      const totalF = items.reduce((s, r) => s + r.f, 0);
      const sumAbs = items.reduce((s, r) => s + r.f * r.absDev, 0);
      return { refVal, items, totalF, sumAbs, md: sumAbs / Math.max(1, totalF), minRef: discrete.median, mdAtMedian: discrete.meanDevMedian, mdAtMean: discrete.meanDevMean };
    }
    const refVal = refChoice === 'mean' ? grouped.meanDirect : refChoice === 'median' ? (grouped.medianEstimate ?? grouped.meanDirect) : customA;
    const items = grouped.rows.map((r) => ({ label: `${r.lower}–${r.upper} (x=${r.classMark})`, x: r.classMark, f: r.f, absDev: Math.abs(r.classMark - refVal) }));
    const totalF = grouped.totalFreq;
    const sumAbs = items.reduce((s, r) => s + r.f * r.absDev, 0);
    return { refVal, items, totalF, sumAbs, md: sumAbs / Math.max(1, totalF), minRef: grouped.medianEstimate ?? grouped.meanDirect, mdAtMedian: sumAbs / Math.max(1, totalF), mdAtMean: grouped.meanDevEstimate };
  }, [mode, refChoice, customA, rawVals, discRows, grouped, ungrouped, discrete]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 02
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Mean Deviation and Absolute Distance Studio
          </h3>
          <p className="text-xs text-slate-400">
            Slide the reference point a across ungrouped, discrete frequency, and grouped distributions to observe how the median minimizes MD(a).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('ungrouped');
            setRefChoice('median');
            setCustomA(6.0);
            setRawVals([2, 4, 6, 8, 10]);
            setDiscRows([{ x: 1, f: 2 }, { x: 2, f: 3 }, { x: 3, f: 5 }]);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'ungrouped', label: 'Ungrouped Data' },
          { id: 'discrete', label: 'Discrete Frequency' },
          { id: 'grouped', label: 'Continuous Grouped (Estimate)' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id as 'ungrouped' | 'discrete' | 'grouped')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${mode === m.id ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              { id: 'median', label: 'Reference: Median' },
              { id: 'mean', label: 'Reference: Mean' },
              { id: 'custom', label: 'Custom Slider a' },
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRefChoice(r.id as 'mean' | 'median' | 'custom')}
                className={`px-2.5 py-1.5 rounded-lg border font-semibold cursor-pointer ${refChoice === r.id ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}
              >
                {r.label}
              </button>
            ))}
          </div>

          {refChoice === 'custom' && (
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Custom Reference a</span>
                <span className="font-mono text-amber-300">{customA.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={mode === 'grouped' ? 0 : -2}
                max={mode === 'grouped' ? 30 : 12}
                step={0.5}
                value={customA}
                onChange={(e) => setCustomA(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          )}

          {mode === 'ungrouped' && (
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-300">Edit Observations:</div>
              <div className="grid grid-cols-5 gap-1.5">
                {rawVals.map((v, i) => (
                  <input
                    key={i}
                    type="number"
                    value={v}
                    onChange={(e) => setRawVals((p) => p.map((x, j) => (j === i ? Number(e.target.value) : x)))}
                    className="rounded-lg bg-[#070B18] border border-white/15 px-2 py-1.5 text-xs font-mono text-white text-center"
                  />
                ))}
              </div>
            </div>
          )}

          {mode === 'discrete' && (
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-300">Edit Frequencies fᵢ:</div>
              {discRows.map((row, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-mono">
                  <span className="text-slate-400 w-16">x = {row.x}</span>
                  <input
                    type="number"
                    min={0}
                    value={row.f}
                    onChange={(e) => {
                      const val = Math.max(0, Number(e.target.value));
                      setDiscRows((prev) => prev.map((r, j) => (j === idx ? { ...r, f: val } : r)));
                    }}
                    className="w-20 rounded-lg bg-[#070B18] border border-white/15 px-2 py-1 text-white"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#070B18] border border-amber-500/25 p-3">
              <div className="text-[10px] font-mono uppercase text-amber-300">MD({activeItems.refVal.toFixed(2)})</div>
              <div className="text-xl font-extrabold text-white font-mono">{activeItems.md.toFixed(3)}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-emerald-500/25 p-3">
              <div className="text-[10px] font-mono uppercase text-emerald-300">
                {mode === 'grouped' ? 'MD(x̄) Benchmark' : `Min at Median (${activeItems.minRef.toFixed(2)})`}
              </div>
              <div className="text-xl font-extrabold text-emerald-300 font-mono">
                {(mode === 'grouped' ? activeItems.mdAtMean : activeItems.mdAtMedian).toFixed(3)}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#070B18]">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300">
                  <th className="p-2.5">Observation / Class</th>
                  <th className="p-2.5 text-right">fᵢ</th>
                  <th className="p-2.5 text-right">|xᵢ − a|</th>
                  <th className="p-2.5 text-right">fᵢ|xᵢ − a|</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-200">
                {activeItems.items.map((it, i) => (
                  <tr key={i}>
                    <td className="p-2.5">{it.label}</td>
                    <td className="p-2.5 text-right">{it.f}</td>
                    <td className="p-2.5 text-right">{it.absDev.toFixed(2)}</td>
                    <td className="p-2.5 text-right text-amber-300">{(it.f * it.absDev).toFixed(2)}</td>
                  </tr>
                ))}
                <tr className="bg-white/[0.03] font-bold">
                  <td className="p-2.5 text-white">Total</td>
                  <td className="p-2.5 text-right text-white">N = {activeItems.totalF}</td>
                  <td className="p-2.5 text-right text-slate-400">—</td>
                  <td className="p-2.5 text-right text-emerald-300">{activeItems.sumAbs.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <BlockMath math={String.raw`MD(${activeItems.refVal.toFixed(2)}) = \frac{${activeItems.sumAbs.toFixed(2)}}{${activeItems.totalF}} = \boxed{${activeItems.md.toFixed(3)}}`} />
        </div>
      </div>
    </div>
  );
};
