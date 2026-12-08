import React, { useMemo, useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { computeGroupedStats, GroupedClassRow } from '../../statsEngine';

const DEFAULT_CLASSES: GroupedClassRow[] = [
  { lower: 0, upper: 10, f: 4 },
  { lower: 10, upper: 20, f: 8 },
  { lower: 20, upper: 30, f: 14 },
  { lower: 30, upper: 40, f: 9 },
  { lower: 40, upper: 50, f: 5 },
];

export const GroupedDataStepDevLab: React.FC = () => {
  const [classes, setClasses] = useState<GroupedClassRow[]>(DEFAULT_CLASSES);
  const [assumedA, setAssumedA] = useState<number>(25);
  const [stepH, setStepH] = useState<number>(10);

  const grouped = useMemo(
    () => computeGroupedStats(classes, assumedA, stepH),
    [classes, assumedA, stepH]
  );

  // Reference comparison dataset for CV consistency contrast
  const refMean = 30;
  const refSd = 6;
  const refCv = (refSd / refMean) * 100; // 20%

  const updateFreq = (idx: number, val: number) => {
    setClasses((prev) => prev.map((row, i) => (i === idx ? { ...row, f: val } : row)));
  };

  // Histogram SVG geometry
  const W = 540;
  const H = 205;
  const pad = { left: 42, right: 20, top: 26, bottom: 32 };
  const minBound = 0;
  const maxBound = 50;
  const maxDensity = Math.max(0.2, ...grouped.rows.map((r) => r.freqDensity)) * 1.25;

  const toX = (x: number) => pad.left + ((x - minBound) / (maxBound - minBound)) * (W - pad.left - pad.right);
  const toY = (d: number) => H - pad.bottom - (d / maxDensity) * (H - pad.top - pad.bottom);

  const polygonPts = grouped.rows
    .map((r) => `${toX(r.classMark).toFixed(1)},${toY(r.freqDensity).toFixed(1)}`)
    .join(' ');

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            Module 04 Lab: Step-Deviation &amp; Coefficient of Variation
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Frequency-Density Histogram, <InlineMath math="h^2" /> Scaling Invariance &amp; Consistency (CV)
          </h4>
        </div>

        <button
          type="button"
          onClick={() => {
            setClasses(DEFAULT_CLASSES);
            setAssumedA(25);
            setStepH(10);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-slate-300 cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Grouped frequency density histogram and mean-SD band" className="w-full h-auto block">
            <line x1={pad.left} y1={pad.top} x2={pad.left} y2={H - pad.bottom} stroke="rgba(148,163,184,0.45)" strokeWidth={1.2} />
            <line x1={pad.left} y1={H - pad.bottom} x2={W - pad.right} y2={H - pad.bottom} stroke="rgba(148,163,184,0.45)" strokeWidth={1.2} />

            {/* Mean +/- SD band */}
            {grouped.valid && (
              <>
                <rect
                  x={Math.max(pad.left, toX(grouped.meanDirect - grouped.stdDev))}
                  y={pad.top}
                  width={Math.max(
                    2,
                    Math.min(W - pad.right, toX(grouped.meanDirect + grouped.stdDev)) -
                      Math.max(pad.left, toX(grouped.meanDirect - grouped.stdDev))
                  )}
                  height={H - pad.top - pad.bottom}
                  fill="#f59e0b"
                  fillOpacity={0.09}
                />
                <line
                  x1={toX(grouped.meanDirect)}
                  y1={pad.top}
                  x2={toX(grouped.meanDirect)}
                  y2={H - pad.bottom}
                  stroke="#f59e0b"
                  strokeWidth={2}
                  strokeDasharray="4 2"
                />
                <text x={toX(grouped.meanDirect)} y={pad.top - 8} textAnchor="middle" fill="#fde68a" fontSize={9.5} fontWeight="bold" fontFamily="monospace">
                  x̄={grouped.meanDirect.toFixed(2)} (±σ={grouped.stdDev.toFixed(2)})
                </text>
              </>
            )}

            {/* Bars */}
            {grouped.rows.map((r, i) => {
              const rx = toX(r.lower);
              const rw = Math.max(2, toX(r.upper) - rx);
              const ry = toY(r.freqDensity);
              const rh = H - pad.bottom - ry;
              return (
                <g key={i}>
                  <rect x={rx} y={ry} width={rw} height={rh} fill="#38bdf8" fillOpacity={0.28} stroke="#38bdf8" strokeWidth={1.3} />
                  <text x={rx + rw / 2} y={Math.max(pad.top + 10, ry - 4)} textAnchor="middle" fill="#bae6fd" fontSize={8.5} fontFamily="monospace">
                    f={r.f}
                  </text>
                  <text x={rx} y={H - 12} textAnchor="middle" fill="#64748b" fontSize={8.5} fontFamily="monospace">
                    {r.lower}
                  </text>
                </g>
              );
            })}
            <text x={toX(maxBound)} y={H - 12} textAnchor="middle" fill="#64748b" fontSize={8.5} fontFamily="monospace">
              {maxBound}
            </text>

            {/* Assumed Mean A Marker */}
            <line
              x1={toX(assumedA)}
              y1={H - pad.bottom - 14}
              x2={toX(assumedA)}
              y2={H - pad.bottom + 4}
              stroke="#a78bfa"
              strokeWidth={2.5}
            />
            <text x={toX(assumedA)} y={H - 2} textAnchor="middle" fill="#c4b5fd" fontSize={8} fontFamily="monospace">
              A={assumedA}
            </text>

            {/* Frequency Polygon */}
            {grouped.rows.length >= 2 && (
              <polyline fill="none" stroke="#34d399" strokeWidth={2} points={polygonPts} />
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          {/* Class Frequencies */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <div className="text-[11px] font-mono text-cyan-300 font-bold">
              Class Frequencies (N = {grouped.totalFreq})
            </div>
            {classes.map((c, idx) => (
              <div key={idx} className="flex items-center gap-2 text-[11px] font-mono">
                <span className="w-12 text-slate-400">
                  {c.lower}-{c.upper}
                </span>
                <input
                  type="range"
                  min={1}
                  max={25}
                  step={1}
                  value={c.f}
                  onChange={(e) => updateFreq(idx, Number(e.target.value))}
                  className="flex-1 accent-cyan-400"
                />
                <span className="w-6 text-right text-white font-bold">{c.f}</span>
              </div>
            ))}
          </div>

          {/* Assumed Mean A & Step Scale h Controls */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            <div className="p-2 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <div className="text-purple-300 font-bold">Assumed Mean A</div>
              <div className="flex flex-wrap gap-1">
                {[5, 15, 25, 35, 45].map((aVal) => (
                  <button
                    key={aVal}
                    type="button"
                    onClick={() => setAssumedA(aVal)}
                    className={`px-1.5 py-0.5 rounded cursor-pointer ${
                      assumedA === aVal
                        ? 'bg-purple-500 text-white font-bold'
                        : 'bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    {aVal}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-2 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <div className="text-amber-300 font-bold">Step Scale h</div>
              <div className="flex flex-wrap gap-1">
                {[5, 10, 20].map((hVal) => (
                  <button
                    key={hVal}
                    type="button"
                    onClick={() => setStepH(hVal)}
                    className={`px-2 py-0.5 rounded cursor-pointer ${
                      stepH === hVal
                        ? 'bg-amber-500 text-black font-bold'
                        : 'bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    h={hVal}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3-Method Equivalence & CV Meter */}
          <div className="p-2.5 rounded-xl bg-emerald-950/25 border border-emerald-500/30 text-[11px] font-mono space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-300">Direct / Assumed / Step σ²:</span>
              <span className="text-emerald-300 font-bold">
                {grouped.varianceStep.toFixed(2)} (identical!)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Series CV = (σ / x̄) × 100%:</span>
              <span className="text-amber-300 font-bold">
                {grouped.cv !== null ? `${grouped.cv.toFixed(1)}%` : '—'}
              </span>
            </div>
            <div className="text-[10px] text-slate-400">
              vs Benchmark Series B (CV = {refCv.toFixed(1)}%):{' '}
              <span className="text-cyan-300 font-bold">
                {grouped.cv !== null && grouped.cv < refCv ? 'Current Series is MORE consistent' : 'Benchmark B is MORE consistent'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
