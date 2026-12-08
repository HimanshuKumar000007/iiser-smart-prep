import React, { useMemo, useState } from 'react';
import { Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { computeUngroupedStats } from '../../statsEngine';

type DatasetKey = 'skewed' | 'odd-gap' | 'symmetric';

const DATASETS: Record<DatasetKey, { label: string; values: number[] }> = {
  skewed: { label: 'Skewed [1, 2, 3, 7, 17]', values: [1, 2, 3, 7, 17] },
  'odd-gap': { label: 'Clustered [2, 4, 5, 9, 20]', values: [2, 4, 5, 9, 20] },
  symmetric: { label: 'Symmetric [2, 4, 6, 8, 10]', values: [2, 4, 6, 8, 10] },
};

export const MeanDeviationMedianLab: React.FC = () => {
  const [dsKey, setDsKey] = useState<DatasetKey>('skewed');
  const values = DATASETS[dsKey].values;
  const stats = useMemo(() => computeUngroupedStats(values), [values]);

  const minX = values[0];
  const maxX = values[values.length - 1];
  const [pivotA, setPivotA] = useState<number>(stats.mean);

  const mdAtA = useMemo(
    () => values.reduce((acc, x) => acc + Math.abs(x - pivotA), 0) / values.length,
    [values, pivotA]
  );

  // SVG setup for convex objective curve F(a) = (1/n) sum |x_i - a|
  const W = 540;
  const H = 215;
  const pad = { left: 48, right: 24, top: 24, bottom: 38 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const domMin = minX - 1.5;
  const domMax = maxX + 1.5;
  const evalMD = (a: number) => values.reduce((acc, x) => acc + Math.abs(x - a), 0) / values.length;

  const sampleAs = useMemo(() => {
    const pts: number[] = [];
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      pts.push(domMin + (i / steps) * (domMax - domMin));
    }
    values.forEach((v) => pts.push(v));
    pts.sort((x, y) => x - y);
    return pts;
  }, [domMin, domMax, values]);

  const maxY = useMemo(
    () => Math.max(...sampleAs.map((a) => evalMD(a))) * 1.12,
    [sampleAs, values]
  );

  const toX = (a: number) => pad.left + ((a - domMin) / (domMax - domMin)) * plotW;
  const toY = (y: number) => pad.top + plotH - (y / Math.max(1e-6, maxY)) * plotH;

  const curvePath = sampleAs
    .map((a, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(a).toFixed(1)} ${toY(evalMD(a)).toFixed(1)}`)
    .join(' ');

  const isAtMedian = Math.abs(pivotA - stats.median) < 0.05;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            Module 02 Lab: Median Minimization Property
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Why <InlineMath math="\sum |x_i - a|" /> Achieves Its Global Minimum at the Median
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(DATASETS) as DatasetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setDsKey(key);
                const nextStats = computeUngroupedStats(DATASETS[key].values);
                setPivotA(nextStats.mean);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer border ${
                dsKey === key
                  ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 font-bold'
                  : 'bg-black/40 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {DATASETS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Mean deviation as a function of pivot a" className="w-full h-auto block">
            {/* Axes */}
            <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} stroke="rgba(148,163,184,0.4)" strokeWidth={1.2} />
            <line x1={pad.left} y1={pad.top + plotH} x2={pad.left + plotW} y2={pad.top + plotH} stroke="rgba(148,163,184,0.4)" strokeWidth={1.2} />

            {/* Curve */}
            <path d={curvePath} fill="none" stroke="#38bdf8" strokeWidth={2.4} />

            {/* Median Minimum Marker */}
            <line
              x1={toX(stats.median)}
              y1={pad.top + 8}
              x2={toX(stats.median)}
              y2={pad.top + plotH}
              stroke="#34d399"
              strokeWidth={1.5}
              strokeDasharray="4 3"
            />
            <circle cx={toX(stats.median)} cy={toY(stats.meanDevMedian)} r={5.5} fill="#34d399" stroke="#050814" strokeWidth={1.5} />
            <text x={toX(stats.median)} y={pad.top + 12} textAnchor="middle" fill="#6ee7b7" fontSize={9} fontWeight="bold" fontFamily="monospace">
              Min at M={stats.median}
            </text>

            {/* Mean Marker */}
            <circle cx={toX(stats.mean)} cy={toY(stats.meanDevMean)} r={4.5} fill="#a78bfa" stroke="#050814" strokeWidth={1.5} />
            <text x={toX(stats.mean) + 6} y={toY(stats.meanDevMean) - 6} fill="#c4b5fd" fontSize={8.5} fontFamily="monospace">
              x̄={stats.mean}
            </text>

            {/* Current Slider Pivot a */}
            <line
              x1={toX(pivotA)}
              y1={toY(mdAtA)}
              x2={toX(pivotA)}
              y2={pad.top + plotH}
              stroke="#f59e0b"
              strokeWidth={2}
            />
            <circle cx={toX(pivotA)} cy={toY(mdAtA)} r={6} fill="#f59e0b" stroke="#050814" strokeWidth={1.5} />

            {/* Data observations on baseline */}
            {values.map((v, i) => (
              <g key={`obs-${i}`}>
                <circle cx={toX(v)} cy={pad.top + plotH} r={4} fill="#e2e8f0" stroke="#0f172a" strokeWidth={1.2} />
                <text x={toX(v)} y={H - 12} textAnchor="middle" fill="#94a3b8" fontSize={9} fontFamily="monospace">
                  {v}
                </text>
              </g>
            ))}

            <text x={10} y={pad.top + 10} fill="#64748b" fontSize={9} fontFamily="monospace">
              MD(a)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-amber-300 font-bold">Pivot Point a:</span>
              <span className="text-white font-bold">{pivotA.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={minX - 1}
              max={maxX + 1}
              step={0.25}
              value={pivotA}
              onChange={(e) => setPivotA(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPivotA(stats.median)}
                className="flex-1 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 text-[11px] font-mono font-bold cursor-pointer"
              >
                Snap to Median (M={stats.median})
              </button>
              <button
                type="button"
                onClick={() => setPivotA(stats.mean)}
                className="flex-1 py-1.5 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-200 text-[11px] font-mono font-bold cursor-pointer"
              >
                Snap to Mean (x̄={stats.mean})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className={`p-2 rounded-xl border ${isAtMedian ? 'bg-emerald-500/15 border-emerald-400/40' : 'bg-amber-500/10 border-amber-500/30'}`}>
              <div className="text-[10px] text-white/50">MD(a)</div>
              <div className="text-sm font-bold text-amber-300">{mdAtA.toFixed(2)}</div>
            </div>
            <div className="p-2 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
              <div className="text-[10px] text-emerald-300">MD(Median)</div>
              <div className="text-sm font-bold text-emerald-300">{stats.meanDevMedian.toFixed(2)}</div>
            </div>
            <div className="p-2 rounded-xl bg-purple-950/30 border border-purple-500/30">
              <div className="text-[10px] text-purple-300">MD(Mean)</div>
              <div className="text-sm font-bold text-purple-200">{stats.meanDevMean.toFixed(2)}</div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-center text-xs text-cyan-200">
            <InlineMath
              math={`\\text{MD}(M) = ${stats.meanDevMedian.toFixed(2)} \\le \\text{MD}(${pivotA.toFixed(2)}) = ${mdAtA.toFixed(2)}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
