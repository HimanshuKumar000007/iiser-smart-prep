import React, { useState } from 'react';
import { Activity, RotateCcw } from 'lucide-react';
import { computeHydrogenicTransition, formatSci } from '../../atomEngine';

const SERIES_LIST = [
  { name: 'Lyman', nf: 1, maxNi: 6, domain: '90–130 nm (UV)' },
  { name: 'Balmer', nf: 2, maxNi: 7, domain: '360–680 nm (Visible / Near-UV)' },
  { name: 'Paschen', nf: 3, maxNi: 8, domain: '800–1950 nm (IR)' },
  { name: 'Brackett', nf: 4, maxNi: 9, domain: '1400–4200 nm (IR)' },
  { name: 'Pfund', nf: 5, maxNi: 10, domain: '2200–7600 nm (IR)' },
];

export const HydrogenSpectrumLab: React.FC = () => {
  const [seriesIdx, setSeriesIdx] = useState(1); // Balmer default
  const [ni, setNi] = useState(3);
  const [mode, setMode] = useState<'emission' | 'absorption'>('emission');
  const [showLimit, setShowLimit] = useState(true);

  const series = SERIES_LIST[seriesIdx];
  const safeNi = Math.max(series.nf + 1, ni);

  const activeTrans = computeHydrogenicTransition({
    Z: 1,
    ni: mode === 'emission' ? safeNi : series.nf,
    nf: mode === 'emission' ? series.nf : safeNi,
  });
  const firstLine = computeHydrogenicTransition({ Z: 1, ni: series.nf + 1, nf: series.nf });
  const seriesLimit = computeHydrogenicTransition({ Z: 1, ni: 99, nf: series.nf, isSeriesLimit: true });

  const allSeriesTransitions = Array.from({ length: 6 }, (_, k) => series.nf + 1 + k).map((upper) => ({
    upper,
    data: computeHydrogenicTransition({ Z: 1, ni: upper, nf: series.nf }),
  }));

  const minPlotNm = seriesLimit.valid ? seriesLimit.wavelengthNm * 0.94 : 85;
  const maxPlotNm = firstLine.valid ? firstLine.wavelengthNm * 1.04 : 700;
  const xPos = (nm: number) => 25 + ((nm - minPlotNm) / Math.max(1, maxPlotNm - minPlotNm)) * 410;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Activity className="w-4 h-4" />
            Interactive Lab 05 · Hydrogen Spectral Series Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect calibrated hydrogen spectral series from Rydberg wavelengths, compare emission vs. absorption, and observe series-limit crowding.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSeriesIdx(1);
            setNi(3);
            setMode('emission');
            setShowLimit(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Series Selector */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {SERIES_LIST.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            onClick={() => {
              setSeriesIdx(idx);
              setNi(s.nf + 1);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border ${
              seriesIdx === idx
                ? 'bg-cyan-500 text-black border-cyan-300 font-bold'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            {s.name} (n_low={s.nf})
          </button>
        ))}
      </div>

      {/* Calibrated Spectral Strip SVG */}
      <div className="rounded-xl border border-white/10 bg-[#050914] p-4 mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
          <span className="font-mono text-slate-300">
            {series.name} Series · {series.domain} ({mode === 'emission' ? 'Bright emission lines' : 'Dark absorption lines'})
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode('emission')}
              className={`px-2.5 py-0.5 rounded text-xs cursor-pointer ${mode === 'emission' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-slate-300'}`}
            >
              Emission
            </button>
            <button
              type="button"
              onClick={() => setMode('absorption')}
              className={`px-2.5 py-0.5 rounded text-xs cursor-pointer ${mode === 'absorption' ? 'bg-violet-500 text-white font-bold' : 'bg-white/5 text-slate-300'}`}
            >
              Absorption
            </button>
          </div>
        </div>

        <svg viewBox="0 0 460 115" className="w-full h-auto block" role="img" aria-label="Hydrogen emission or absorption spectrum strip">
          <defs>
            <linearGradient id="bgSpecCont" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.65" />
              <stop offset="28%" stopColor="#38bdf8" stopOpacity="0.7" />
              <stop offset="55%" stopColor="#4ade80" stopOpacity="0.7" />
              <stop offset="78%" stopColor="#facc15" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.7" />
            </linearGradient>
          </defs>

          <rect
            x="20"
            y="18"
            width="420"
            height="58"
            rx="6"
            fill={mode === 'absorption' ? 'url(#bgSpecCont)' : '#02040b'}
            stroke="rgba(255,255,255,0.18)"
          />

          {/* Series Limit Marker */}
          {showLimit && seriesLimit.valid && (
            <>
              <line
                x1={xPos(seriesLimit.wavelengthNm)}
                y1="14"
                x2={xPos(seriesLimit.wavelengthNm)}
                y2="80"
                stroke="#f43f5e"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <text x={xPos(seriesLimit.wavelengthNm)} y="10" fill="#fda4af" fontSize="8" textAnchor="middle" fontFamily="monospace">
                Limit {seriesLimit.wavelengthNm.toFixed(1)} nm
              </text>
            </>
          )}

          {/* Individual Transition Lines */}
          {allSeriesTransitions.map(({ upper, data }) => {
            if (!data.valid) return null;
            const xp = xPos(data.wavelengthNm);
            const isSelected = upper === safeNi;
            const lineColor =
              mode === 'absorption'
                ? '#02040b'
                : data.visibleColor.hex ?? (data.wavelengthNm < 380 ? '#c084fc' : '#f87171');
            return (
              <g key={upper} className="cursor-pointer" onClick={() => setNi(upper)}>
                <line
                  x1={xp}
                  y1="19"
                  x2={xp}
                  y2="75"
                  stroke={lineColor}
                  strokeWidth={isSelected ? 3.5 : 2}
                  strokeDasharray={mode === 'emission' && !data.visibleColor.hex ? '5 2' : undefined}
                />
                <text x={xp} y="92" fill={isSelected ? '#fbbf24' : '#94a3b8'} fontSize="8" textAnchor="middle" fontFamily="monospace">
                  {upper}→{series.nf}
                </text>
              </g>
            );
          })}
          <text x="230" y="109" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="monospace">
            Wavelength λ increases → (Dashed markers = UV/IR non-visible bands; line brightness does not denote real transition intensity)
          </text>
        </svg>
      </div>

      {/* Controls & Calculated Outputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-5 rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Upper Principal Level n_upper</span>
              <span className="font-mono text-amber-300">n = {safeNi}</span>
            </div>
            <input
              type="range"
              min={series.nf + 1}
              max={series.maxNi + 2}
              value={safeNi}
              onChange={(e) => setNi(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input type="checkbox" checked={showLimit} onChange={(e) => setShowLimit(e.target.checked)} className="accent-rose-400" />
            Show Series Convergence Limit (n_upper → ∞)
          </label>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
          {activeTrans.valid && (
            <>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-slate-400">Wavelength λ</div>
                <div className="text-cyan-300 font-bold text-sm mt-1">{activeTrans.wavelengthNm.toFixed(1)} nm</div>
                <div className="text-[10px] text-slate-400">{activeTrans.visibleColor.label}</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-slate-400">Photon Energy</div>
                <div className="text-amber-300 font-bold text-sm mt-1">{activeTrans.photonEnergyEv.toFixed(3)} eV</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-slate-400">Wave Number</div>
                <div className="text-white font-bold text-sm mt-1">{formatSci(activeTrans.waveNumberPerCm, 4)} cm⁻¹</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-slate-400">Frequency ν</div>
                <div className="text-emerald-300 font-bold text-sm mt-1">{formatSci(activeTrans.frequencyHz, 4)} Hz</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
