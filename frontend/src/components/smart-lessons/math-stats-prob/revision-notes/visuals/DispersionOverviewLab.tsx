import React, { useMemo, useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { computeUngroupedStats } from '../../statsEngine';

type PresetKey = 'equal-mean' | 'symmetric-wide' | 'outlier-shock';

const PRESETS: Record<PresetKey, { label: string; a: number[]; b: number[] }> = {
  'equal-mean': {
    label: 'Same Mean (5), Different Spread',
    a: [4, 5, 5, 6],
    b: [0, 5, 5, 10],
  },
  'symmetric-wide': {
    label: 'Same Mean (12), Tight vs Wide',
    a: [10, 11, 13, 14],
    b: [4, 10, 14, 20],
  },
  'outlier-shock': {
    label: 'Outlier Sensitivity',
    a: [8, 10, 12, 14],
    b: [8, 10, 12, 30],
  },
};

export const DispersionOverviewLab: React.FC = () => {
  const [preset, setPreset] = useState<PresetKey>('equal-mean');
  const [dataA, setDataA] = useState<number[]>(PRESETS['equal-mean'].a);
  const [dataB, setDataB] = useState<number[]>(PRESETS['equal-mean'].b);
  const [showSignedDevs, setShowSignedDevs] = useState(true);

  const statsA = useMemo(() => computeUngroupedStats(dataA), [dataA]);
  const statsB = useMemo(() => computeUngroupedStats(dataB), [dataB]);

  const applyPreset = (key: PresetKey) => {
    setPreset(key);
    setDataA([...PRESETS[key].a]);
    setDataB([...PRESETS[key].b]);
  };

  const updateB = (idx: number, val: number) => {
    if (!Number.isFinite(val)) return;
    setDataB((prev) => prev.map((v, i) => (i === idx ? val : v)));
  };

  const sumSignedA = statsA.deviationsFromMean.reduce((s, d) => s + d, 0);
  const sumSignedB = statsB.deviationsFromMean.reduce((s, d) => s + d, 0);

  // Shared horizontal coordinate system across both datasets
  const allVals = [...dataA, ...dataB];
  const minVal = Math.min(...allVals, 0);
  const maxVal = Math.max(...allVals, 12);
  const padDomain = Math.max(2, (maxVal - minVal) * 0.14);
  const xMin = minVal - padDomain;
  const xMax = maxVal + padDomain;

  const W = 540;
  const H = 205;
  const leftPad = 42;
  const rightPad = 24;
  const toX = (x: number) =>
    leftPad + ((x - xMin) / Math.max(1e-6, xMax - xMin)) * (W - leftPad - rightPad);

  const span = xMax - xMin;
  const step = span <= 10 ? 2 : span <= 25 ? 5 : 10;
  const ticks: number[] = [];
  for (let t = Math.ceil(xMin / step) * step; t <= xMax; t += step) {
    ticks.push(Number(t.toFixed(1)));
  }

  const renderRow = (
    label: string,
    values: number[],
    mean: number,
    median: number,
    stdDev: number,
    color: string,
    baseY: number
  ) => {
    const counts = new Map<string, number>();
    return (
      <g>
        <text x={leftPad} y={baseY - 46} fill={color} fontSize={10.5} fontWeight="bold" fontFamily="monospace">
          {label}
        </text>
        {/* Mean +/- SD band */}
        <rect
          x={toX(mean - stdDev)}
          y={baseY - 34}
          width={Math.max(2, toX(mean + stdDev) - toX(mean - stdDev))}
          height={34}
          rx={4}
          fill={color}
          fillOpacity={0.1}
          stroke={color}
          strokeOpacity={0.3}
          strokeDasharray="3 3"
        />
        <line x1={leftPad} y1={baseY} x2={W - rightPad} y2={baseY} stroke="rgba(148,163,184,0.35)" strokeWidth={1.3} />
        {showSignedDevs &&
          values.map((v, idx) => {
            const dev = v - mean;
            if (Math.abs(dev) < 1e-6) return null;
            const yOff = baseY - 12 - (idx % 2) * 7;
            return (
              <line
                key={`dev-${idx}`}
                x1={toX(mean)}
                y1={yOff}
                x2={toX(v)}
                y2={yOff}
                stroke={dev >= 0 ? '#fb7185' : '#38bdf8'}
                strokeWidth={1.8}
                strokeOpacity={0.75}
              />
            );
          })}
        {values.map((v, idx) => {
          const key = v.toFixed(2);
          const lvl = counts.get(key) ?? 0;
          counts.set(key, lvl + 1);
          return (
            <circle
              key={`pt-${idx}`}
              cx={toX(v)}
              cy={baseY - 8 - lvl * 11}
              r={5}
              fill={color}
              stroke="#050814"
              strokeWidth={1.5}
            />
          );
        })}
        <line x1={toX(mean)} y1={baseY - 38} x2={toX(mean)} y2={baseY + 5} stroke="#fbbf24" strokeWidth={2} strokeDasharray="4 2" />
        <text x={toX(mean)} y={baseY - 41} textAnchor="middle" fill="#fde68a" fontSize={9} fontWeight="bold" fontFamily="monospace">
          x̄={mean.toFixed(2)}
        </text>
        <circle cx={toX(median)} cy={baseY + 9} r={3.5} fill="#34d399" />
      </g>
    );
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            Module 01 Lab: Dispersion vs Central Tendency
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Why Identical Averages Hide Radically Different Spread
          </h4>
        </div>

        <button
          type="button"
          onClick={() => applyPreset('equal-mean')}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-slate-300 cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => applyPreset(key)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition cursor-pointer border ${
              preset === key
                ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 font-bold'
                : 'bg-black/40 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {PRESETS[key].label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowSignedDevs((v) => !v)}
          className={`ml-auto px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
            showSignedDevs
              ? 'bg-amber-500/20 border-amber-400/40 text-amber-200'
              : 'bg-white/5 border-white/10 text-white/50'
          }`}
        >
          Signed Deviations: {showSignedDevs ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Shared Axis SVG */}
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Comparison of dispersion across two datasets" className="w-full h-auto block">
            {ticks.map((t) => (
              <g key={`tk-${t}`}>
                <line x1={toX(t)} y1={12} x2={toX(t)} y2={H - 22} stroke="rgba(148,163,184,0.12)" strokeWidth={1} />
                <text x={toX(t)} y={H - 7} textAnchor="middle" fill="#64748b" fontSize={9.5} fontFamily="monospace">
                  {t}
                </text>
              </g>
            ))}
            {renderRow(
              `Dataset A = [${dataA.join(', ')}]`,
              dataA,
              statsA.mean,
              statsA.median,
              statsA.stdDev,
              '#38bdf8',
              74
            )}
            {renderRow(
              `Dataset B = [${dataB.join(', ')}]`,
              dataB,
              statsB.mean,
              statsB.median,
              statsB.stdDev,
              '#f59e0b',
              164
            )}
          </svg>
        </div>

        {/* Sliders & Live Readouts */}
        <div className="lg:col-span-5 space-y-3">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="text-[11px] font-mono text-amber-300 font-bold">
              Drag Dataset B Observations
            </div>
            {dataB.map((val, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-slate-400 w-7">x{idx + 1}</span>
                <input
                  type="range"
                  min={-5}
                  max={32}
                  step={1}
                  value={val}
                  onChange={(e) => updateB(idx, Number(e.target.value))}
                  className="flex-1 accent-amber-400"
                />
                <span className="w-8 text-right text-xs font-mono text-white font-bold">{val}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-cyan-950/30 border border-cyan-500/25 space-y-1">
              <div className="text-[10px] text-cyan-300 uppercase font-bold">Dataset A</div>
              <div className="text-slate-200">Mean: {statsA.mean.toFixed(2)}</div>
              <div className="text-slate-200">Range: {statsA.range.toFixed(1)}</div>
              <div className="text-cyan-300 font-bold">σ = {statsA.stdDev.toFixed(2)}</div>
              <div className="text-[10px] text-emerald-300">Σ(x−x̄) = {sumSignedA.toFixed(2)}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/25 space-y-1">
              <div className="text-[10px] text-amber-300 uppercase font-bold">Dataset B</div>
              <div className="text-slate-200">Mean: {statsB.mean.toFixed(2)}</div>
              <div className="text-slate-200">Range: {statsB.range.toFixed(1)}</div>
              <div className="text-amber-300 font-bold">σ = {statsB.stdDev.toFixed(2)}</div>
              <div className="text-[10px] text-emerald-300">Σ(x−x̄) = {sumSignedB.toFixed(2)}</div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-center text-xs text-cyan-200">
            <InlineMath math={`\\sum_{i=1}^{n} (x_i - \\bar{x}) = 0 \\;\\text{always, but}\\; \\sigma_B = ${statsB.stdDev.toFixed(2)}`} />
          </div>
        </div>
      </div>
    </div>
  );
};
