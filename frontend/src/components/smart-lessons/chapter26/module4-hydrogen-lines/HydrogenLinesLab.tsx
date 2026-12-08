import React, { useState } from 'react';
import { InlineMath } from '../MathView';

type SeriesKey = 'lyman' | 'balmer' | 'paschen' | 'brackett' | 'pfund';

interface SeriesInfo {
  name: string;
  nf: number;
  region: string;
  color: string;
  maxNi: number;
}

const SERIES_CONFIG: Record<SeriesKey, SeriesInfo> = {
  lyman: { name: 'Lyman', nf: 1, region: 'Ultraviolet (UV)', color: '#818cf8', maxNi: 6 },
  balmer: { name: 'Balmer', nf: 2, region: 'Visible & Near-UV', color: '#38bdf8', maxNi: 7 },
  paschen: { name: 'Paschen', nf: 3, region: 'Near-Infrared (IR)', color: '#f87171', maxNi: 8 },
  brackett: { name: 'Brackett', nf: 4, region: 'Mid-Infrared (IR)', color: '#fb923c', maxNi: 8 },
  pfund: { name: 'Pfund', nf: 5, region: 'Far-Infrared (IR)', color: '#e879f9', maxNi: 8 },
};

export const HydrogenLinesLab: React.FC = () => {
  const [selectedSeries, setSelectedSeries] = useState<SeriesKey>('balmer');
  const [initialN, setInitialN] = useState<number>(3);
  const [isSeriesLimit, setIsSeriesLimit] = useState<boolean>(false);

  const series = SERIES_CONFIG[selectedSeries];
  const nf = series.nf;
  const ni = isSeriesLimit ? 999 : initialN;

  // Rydberg constant for hydrogen
  const RH = 1.09677576e7; // m^-1
  const c = 2.99792458e8; // m/s
  const hc_eV_nm = 1239.84193; // eV nm

  // Wavenumber and wavelength calculation
  const invLambda = isSeriesLimit
    ? RH * (1 / (nf * nf))
    : RH * (1 / (nf * nf) - 1 / (ni * ni));

  const lambdaM = 1 / invLambda;
  const lambdaNm = lambdaM * 1e9;
  const lambdaA = lambdaNm * 10;
  const wavenumber = invLambda; // m^-1

  // Energy difference in eV
  const dE = hc_eV_nm / lambdaNm;
  const frequencyHz = c / lambdaM;
  const frequencyTHz = frequencyHz / 1e12;

  // Series limit (ni -> infinity)
  const limitLambdaNm = (nf * nf / RH) * 1e9;
  // First line (ni = nf + 1)
  const firstLineInv = RH * (1 / (nf * nf) - 1 / ((nf + 1) * (nf + 1)));
  const firstLineLambdaNm = (1 / firstLineInv) * 1e9;

  const handleSeriesChange = (key: SeriesKey) => {
    setSelectedSeries(key);
    const newNf = SERIES_CONFIG[key].nf;
    setInitialN(newNf + 1);
    setIsSeriesLimit(false);
  };

  const handleReset = () => {
    setSelectedSeries('balmer');
    setInitialN(3);
    setIsSeriesLimit(false);
  };

  // Energy levels for SVG diagram (scaled to display)
  const energyLevels = [
    { n: 1, E: -13.6, y: 220 },
    { n: 2, E: -3.4, y: 150 },
    { n: 3, E: -1.51, y: 105 },
    { n: 4, E: -0.85, y: 75 },
    { n: 5, E: -0.54, y: 55 },
    { n: 6, E: -0.38, y: 40 },
    { n: 7, E: -0.28, y: 30 },
  ];

  const targetLevel = energyLevels.find((lvl) => lvl.n === nf);
  const sourceLevel = isSeriesLimit ? { y: 20, E: 0 } : energyLevels.find((lvl) => lvl.n === ni);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl my-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-400 border border-sky-500/30">
              Simulation 26.04
            </span>
            <span className="text-xs text-slate-400 font-mono">Hydrogen Spectral Line Analyzer</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Quantum Transitions &amp; Rydberg Series Simulator
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Derive spectral lines with the Rydberg formula <InlineMath math="\frac{1}{\lambda} = R_H \left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)" /> across all 5 series.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="self-start sm:self-auto px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
        >
          Reset Lab
        </button>
      </div>

      {/* Control Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Series Selector */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
            1. Select Spectral Series (<InlineMath math="n_f" />)
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {(Object.keys(SERIES_CONFIG) as SeriesKey[]).map((key) => {
              const s = SERIES_CONFIG[key];
              return (
                <button
                  key={key}
                  onClick={() => handleSeriesChange(key)}
                  className={`py-2 px-2 text-xs font-bold rounded-lg border transition-all text-left flex items-center justify-between ${
                    selectedSeries === key
                      ? 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/20'
                      : 'bg-slate-900/60 text-slate-400 border-slate-700/80 hover:bg-slate-700/50 hover:text-slate-200'
                  }`}
                >
                  <span>{s.name}</span>
                  <span className="text-[10px] opacity-80 font-mono">n={s.nf}</span>
                </button>
              );
            })}
          </div>
          <div className="text-[11px] text-slate-400 mt-2">
            Region: <span className="text-sky-300 font-semibold">{series.region}</span>
          </div>
        </div>

        {/* Initial Quantum Level Selector */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              2. Initial State (<InlineMath math="n_i" />)
            </label>
            <span className="text-xs font-mono font-bold text-sky-400">
              {isSeriesLimit ? '∞ (Limit)' : `n = ${initialN}`}
            </span>
          </div>

          <div className="flex items-center gap-2 my-2">
            <input
              type="range"
              disabled={isSeriesLimit}
              min={nf + 1}
              max={series.maxNi}
              step="1"
              value={initialN}
              onChange={(e) => setInitialN(Number(e.target.value))}
              className="w-full accent-sky-500 cursor-pointer disabled:opacity-40"
            />
          </div>

          <button
            onClick={() => setIsSeriesLimit(!isSeriesLimit)}
            className={`w-full py-1.5 text-xs font-semibold rounded-lg border transition-all mt-1 ${
              isSeriesLimit
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            {isSeriesLimit ? '✓ Series Limit Selected (n_i → ∞)' : 'Select Series Limit (n_i → ∞)'}
          </button>
          <div className="text-[10px] text-slate-400 mt-1">
            {isSeriesLimit ? 'Shortest series wavelength (maximum photon energy)' : `Transition: n = ${initialN} → ${nf}`}
          </div>
        </div>

        {/* Series Boundary Parameters */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5 flex flex-col justify-between">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">
            3. Series Limits &amp; Range
          </label>
          <div className="space-y-1.5 text-xs font-mono">
            <div className="flex justify-between text-slate-400">
              <span>First Line (<InlineMath math="\lambda_{\max}" />):</span>
              <span className="text-white font-semibold">{firstLineLambdaNm.toFixed(1)} nm</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Series Limit (<InlineMath math="\lambda_{\min}" />):</span>
              <span className="text-amber-300 font-semibold">{limitLambdaNm.toFixed(1)} nm</span>
            </div>
            <div className="flex justify-between text-slate-400 pt-1 border-t border-slate-700/50">
              <span>Ratio <InlineMath math="\lambda_{\max}/\lambda_{\min}" />:</span>
              <span className="text-emerald-400 font-semibold">
                {((2 * nf + 1) / Math.pow(nf + 1, 2) * nf * nf).toFixed(0)}? No, exact: {((firstLineLambdaNm / limitLambdaNm)).toFixed(3)}
              </span>
            </div>
          </div>
          <div className="text-[10px] text-slate-400 mt-2">
            Formula: <InlineMath math="\lambda_{\min} = \frac{n_f^2}{R_H}" />
          </div>
        </div>
      </div>

      {/* Energy Level Diagram SVG Canvas */}
      <div className="relative bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-6 mb-6">
        <div className="flex items-center justify-between mb-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
            <span className="font-semibold text-slate-300">Energy Level Diagram &amp; Transition Trajectory</span>
          </div>
          <span className="font-mono text-slate-400 text-[11px]">
            Target: {series.name} (<InlineMath math={`n_f = ${nf}`} />)
          </span>
        </div>

        <svg width="100%" height="260" viewBox="0 0 500 260" className="overflow-visible">
          {/* Continuum boundary at E = 0 */}
          <line x1="60" y1="20" x2="480" y2="20" stroke="#64748b" strokeWidth="1" strokeDasharray="4 4" />
          <text x="50" y="24" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="end">
            E=0 (n=∞)
          </text>

          {/* Energy level horizontal bars */}
          {energyLevels.map((lvl) => {
            const isTarget = lvl.n === nf;
            const isSource = !isSeriesLimit && lvl.n === ni;
            return (
              <g key={lvl.n}>
                <line
                  x1="60"
                  y1={lvl.y}
                  x2="480"
                  y2={lvl.y}
                  stroke={isTarget ? series.color : isSource ? '#fbbf24' : '#334155'}
                  strokeWidth={isTarget || isSource ? '2' : '1'}
                />
                <text
                  x="50"
                  y={lvl.y + 3}
                  fill={isTarget ? series.color : isSource ? '#fbbf24' : '#64748b'}
                  fontSize="10"
                  fontFamily="monospace"
                  textAnchor="end"
                  fontWeight={isTarget || isSource ? 'bold' : 'normal'}
                >
                  n={lvl.n} ({lvl.E} eV)
                </text>
              </g>
            );
          })}

          {/* Transition vertical arrow */}
          {targetLevel && sourceLevel && (
            <g>
              <line
                x1="260"
                y1={sourceLevel.y}
                x2="260"
                y2={targetLevel.y}
                stroke={series.color}
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Arrowhead */}
              <polygon
                points={`260,${targetLevel.y} 255,${targetLevel.y - 8} 265,${targetLevel.y - 8}`}
                fill={series.color}
              />
              {/* Label */}
              <rect
                x="270"
                y={(sourceLevel.y + targetLevel.y) / 2 - 12}
                width="140"
                height="24"
                rx="4"
                fill="#0f172a"
                stroke={series.color}
                strokeWidth="1"
              />
              <text
                x="275"
                y={(sourceLevel.y + targetLevel.y) / 2 + 4}
                fill="#ffffff"
                fontSize="10"
                fontFamily="monospace"
                fontWeight="bold"
              >
                ΔE = {dE.toFixed(2)} eV ({lambdaNm.toFixed(1)} nm)
              </text>
            </g>
          )}
        </svg>

        <div className="mt-2 text-center text-xs font-mono text-slate-400">
          Photon: <strong className="text-emerald-400">{dE.toFixed(3)} eV</strong> &bull; Wavelength: <strong className="text-purple-400">{lambdaNm.toFixed(1)} nm</strong> ({lambdaA.toFixed(0)} Å) &bull; Region: <strong className="text-sky-400">{series.region}</strong>
        </div>
      </div>

      {/* Physics Quantitative Telemetry Dashboard */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Wavelength (<InlineMath math="\lambda" />)</div>
          <div className="text-lg font-bold font-mono text-purple-400 mt-1">
            {lambdaNm.toFixed(1)} nm
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            {lambdaA.toFixed(0)} Å ({lambdaM.toExponential(2)} m)
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Wavenumber (<InlineMath math="\bar{\nu}" />)</div>
          <div className="text-lg font-bold font-mono text-sky-400 mt-1">
            {(wavenumber / 1e6).toFixed(3)} × 10⁶ m⁻¹
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            <InlineMath math="\bar{\nu} = \frac{1}{\lambda}" />
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Photon Energy (<InlineMath math="\Delta E" />)</div>
          <div className="text-lg font-bold font-mono text-emerald-400 mt-1">
            {dE.toFixed(3)} eV
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            {(dE * 1.602e-19).toExponential(3)} J
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Frequency (<InlineMath math="f" />)</div>
          <div className="text-lg font-bold font-mono text-amber-400 mt-1">
            {frequencyTHz.toFixed(1)} THz
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            {frequencyHz.toExponential(3)} Hz
          </div>
        </div>
      </div>
    </div>
  );
};
