import React, { useMemo, useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { transformStatsDataset } from '../../statsEngine';

const BASE_DATASETS: { label: string; values: number[] }[] = [
  { label: '[2, 4, 6, 8, 10]', values: [2, 4, 6, 8, 10] },
  { label: '[1, 2, 3, 4, 5]', values: [1, 2, 3, 4, 5] },
  { label: '[8, 10, 14, 16]', values: [8, 10, 14, 16] },
];

export const VarianceScaleShiftLab: React.FC = () => {
  const [baseIdx, setBaseIdx] = useState(0);
  const [scaleA, setScaleA] = useState<number>(2);
  const [shiftB, setShiftB] = useState<number>(5);

  const baseValues = BASE_DATASETS[baseIdx].values;
  const result = useMemo(
    () => transformStatsDataset(baseValues, scaleA, shiftB),
    [baseValues, scaleA, shiftB]
  );

  const allVals = [...baseValues, ...result.transformedValues];
  const rawMin = Math.min(...allVals);
  const rawMax = Math.max(...allVals);
  const padDomain = Math.max(3, (rawMax - rawMin) * 0.14);
  const xMin = rawMin - padDomain;
  const xMax = rawMax + padDomain;

  const W = 540;
  const H = 200;
  const leftPad = 40;
  const rightPad = 24;
  const toX = (x: number) =>
    leftPad + ((x - xMin) / Math.max(1e-6, xMax - xMin)) * (W - leftPad - rightPad);

  const span = xMax - xMin;
  const step = span <= 15 ? 3 : span <= 35 ? 5 : 10;
  const ticks: number[] = [];
  for (let t = Math.ceil(xMin / step) * step; t <= xMax; t += step) {
    ticks.push(Number(t.toFixed(0)));
  }

  const drawTrack = (
    label: string,
    vals: number[],
    mean: number,
    stdDev: number,
    color: string,
    baseY: number
  ) => {
    const counts = new Map<string, number>();
    return (
      <g>
        <text x={leftPad} y={baseY - 40} fill={color} fontSize={10} fontWeight="bold" fontFamily="monospace">
          {label}
        </text>
        <rect
          x={toX(mean - stdDev)}
          y={baseY - 30}
          width={Math.max(2, toX(mean + stdDev) - toX(mean - stdDev))}
          height={30}
          rx={4}
          fill={color}
          fillOpacity={0.12}
          stroke={color}
          strokeOpacity={0.4}
          strokeDasharray="3 3"
        />
        <line x1={leftPad} y1={baseY} x2={W - rightPad} y2={baseY} stroke="rgba(148,163,184,0.35)" strokeWidth={1.2} />
        {vals.map((v, i) => {
          const k = v.toFixed(2);
          const lvl = counts.get(k) ?? 0;
          counts.set(k, lvl + 1);
          return (
            <circle
              key={`dot-${i}`}
              cx={toX(v)}
              cy={baseY - 8 - lvl * 10}
              r={4.8}
              fill={color}
              stroke="#050814"
              strokeWidth={1.4}
            />
          );
        })}
        <line x1={toX(mean)} y1={baseY - 34} x2={toX(mean)} y2={baseY + 4} stroke="#fbbf24" strokeWidth={2} strokeDasharray="4 2" />
        <text x={toX(mean)} y={baseY - 37} textAnchor="middle" fill="#fde68a" fontSize={9} fontWeight="bold" fontFamily="monospace">
          mean={mean.toFixed(1)}
        </text>
      </g>
    );
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            Module 03 Lab: Change of Origin &amp; Scale (<InlineMath math="y_i = ax_i + b" />)
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Shift (<InlineMath math="+b" />) Preserves Variance; Scale (<InlineMath math="\times a" />) Multiplies Variance by <InlineMath math="a^2" />
          </h4>
        </div>

        <button
          type="button"
          onClick={() => {
            setBaseIdx(0);
            setScaleA(2);
            setShiftB(5);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-slate-300 cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-1.5">
        {BASE_DATASETS.map((ds, idx) => (
          <button
            key={ds.label}
            type="button"
            onClick={() => setBaseIdx(idx)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
              baseIdx === idx
                ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 font-bold'
                : 'bg-black/40 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            X = {ds.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setScaleA(1);
            setShiftB(10);
          }}
          className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
        >
          Pure Shift (a=1, b=10)
        </button>
        <button
          type="button"
          onClick={() => {
            setScaleA(-2);
            setShiftB(0);
          }}
          className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500/25 cursor-pointer"
        >
          Negative Scale (a=-2)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Affine transformation of variance and standard deviation" className="w-full h-auto block">
            {ticks.map((t) => (
              <g key={`tk-${t}`}>
                <line x1={toX(t)} y1={10} x2={toX(t)} y2={H - 22} stroke="rgba(148,163,184,0.12)" strokeWidth={1} />
                <text x={toX(t)} y={H - 7} textAnchor="middle" fill="#64748b" fontSize={9.5} fontFamily="monospace">
                  {t}
                </text>
              </g>
            ))}
            {drawTrack(
              `Original X (σ_x = ${result.original.stdDev.toFixed(2)}, σ_x² = ${result.original.variance.toFixed(2)})`,
              baseValues,
              result.original.mean,
              result.original.stdDev,
              '#38bdf8',
              72
            )}
            {drawTrack(
              `Transformed Y = ${scaleA}X ${shiftB >= 0 ? `+ ${shiftB}` : `- ${Math.abs(shiftB)}`} (σ_y = ${result.transformed.stdDev.toFixed(2)})`,
              result.transformedValues,
              result.transformed.mean,
              result.transformed.stdDev,
              '#f59e0b',
              160
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-cyan-300 font-bold">Scale Multiplier a:</span>
                <span className="text-white font-bold">{scaleA}</span>
              </div>
              <input
                type="range"
                min={-3}
                max={3}
                step={0.5}
                value={scaleA}
                onChange={(e) => setScaleA(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-amber-300 font-bold">Origin Shift b:</span>
                <span className="text-white font-bold">{shiftB >= 0 ? `+${shiftB}` : shiftB}</span>
              </div>
              <input
                type="range"
                min={-12}
                max={12}
                step={1}
                value={shiftB}
                onChange={(e) => setShiftB(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <div className="text-[10px] text-cyan-300 uppercase font-bold">Original X</div>
              <div>x̄ = {result.original.mean.toFixed(2)}</div>
              <div>σ_x = {result.original.stdDev.toFixed(2)}</div>
              <div>σ_x² = {result.original.variance.toFixed(2)}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/30 space-y-1">
              <div className="text-[10px] text-amber-300 uppercase font-bold">Transformed Y</div>
              <div>ȳ = {result.transformed.mean.toFixed(2)}</div>
              <div className="text-emerald-300 font-bold">σ_y = {result.transformed.stdDev.toFixed(2)}</div>
              <div className="text-amber-300 font-bold">σ_y² = {result.transformed.variance.toFixed(2)}</div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-center text-xs text-emerald-300">
            <InlineMath
              math={`\\sigma_y = |${scaleA}|\\cdot ${result.original.stdDev.toFixed(2)} = ${result.transformed.stdDev.toFixed(2)}, \\quad \\sigma_y^2 = ${scaleA * scaleA}\\cdot ${result.original.variance.toFixed(2)} = ${result.transformed.variance.toFixed(2)}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
