import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { Layers, ArrowDown, Sparkles, Zap, Flame, Info } from 'lucide-react';

interface SeriesDefinition {
  name: string;
  n1: number;
  region: string;
  badgeColor: string;
  maxWavelengthNm: number; // first line (n2 = n1 + 1)
  minWavelengthNm: number; // series limit (n2 = infinity)
}

const SERIES_LIST: SeriesDefinition[] = [
  {
    name: 'Lyman',
    n1: 1,
    region: 'Ultraviolet (UV)',
    badgeColor: 'border-violet-500/40 text-violet-300 bg-violet-500/10',
    maxWavelengthNm: 121.6, // 4 / (3R)
    minWavelengthNm: 91.2,  // 1 / R
  },
  {
    name: 'Balmer',
    n1: 2,
    region: 'Visible (380-700 nm) & Near UV',
    badgeColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10',
    maxWavelengthNm: 656.3, // 36 / (5R)
    minWavelengthNm: 364.6, // 4 / R
  },
  {
    name: 'Paschen',
    n1: 3,
    region: 'Infrared (IR)',
    badgeColor: 'border-rose-500/40 text-rose-300 bg-rose-500/10',
    maxWavelengthNm: 1875.1, // 144 / (7R)
    minWavelengthNm: 820.4,  // 9 / R
  },
  {
    name: 'Brackett',
    n1: 4,
    region: 'Far Infrared (IR)',
    badgeColor: 'border-amber-500/40 text-amber-300 bg-amber-500/10',
    maxWavelengthNm: 4051.2, // 400 / (9R)
    minWavelengthNm: 1458.4, // 16 / R
  },
  {
    name: 'Pfund',
    n1: 5,
    region: 'Far Infrared (IR)',
    badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10',
    maxWavelengthNm: 7457.8, // 900 / (11R)
    minWavelengthNm: 2278.9, // 25 / R
  },
];

export const HydrogenLineSeriesLab: React.FC = () => {
  const [selectedSeriesIdx, setSelectedSeriesIdx] = useState<number>(1); // Balmer by default
  const [n2, setN2] = useState<number>(3); // n2 = 3 by default (H_alpha)
  const [sampleN, setSampleN] = useState<number>(4); // for multi-line calculator

  const curSeries = SERIES_LIST[selectedSeriesIdx];
  const n1 = curSeries.n1;

  // Ensure n2 > n1
  const validN2 = Math.max(n1 + 1, n2);

  // Rydberg calculations:
  // 1/lambda = R * (1/n1^2 - 1/n2^2)
  // R ≈ 1.09737e7 m^-1 => 1/R ≈ 91.16 nm
  const invR_nm = 91.16;
  const factor = 1 / Math.pow(n1, 2) - 1 / Math.pow(validN2, 2);
  const lambdaNm = factor > 0 ? invR_nm / factor : 0;
  const lambdaAngstrom = lambdaNm * 10;

  // Energy difference:
  const E1 = -13.6 / Math.pow(n1, 2);
  const E2 = -13.6 / Math.pow(validN2, 2);
  const deltaEEv = E2 - E1;

  // Total lines in sample excited to sampleN:
  // N = sampleN * (sampleN - 1) / 2
  const totalSampleLines = (sampleN * (sampleN - 1)) / 2;

  // SVG Energy Diagram coordinates
  const svgW = 480;
  const svgH = 310;
  // Non-linear mapping of energy to Y coordinate
  // E = -13.6 is at y = 280, E = 0 is at y = 30
  const getYForEnergy = (eEv: number) => {
    // Map -13.6 -> 275, 0 -> 40
    // Use logarithmic or scaled power for visual aesthetic
    const fraction = (eEv - (-13.6)) / 13.6; // 0 to 1
    return 275 - Math.pow(fraction, 0.45) * 235;
  };

  const levels = [
    { n: 1, e: -13.6, label: 'n = 1 (-13.60 eV)' },
    { n: 2, e: -3.4, label: 'n = 2 (-3.40 eV)' },
    { n: 3, e: -1.51, label: 'n = 3 (-1.51 eV)' },
    { n: 4, e: -0.85, label: 'n = 4 (-0.85 eV)' },
    { n: 5, e: -0.54, label: 'n = 5 (-0.54 eV)' },
    { n: 6, e: -0.38, label: 'n = 6 (-0.38 eV)' },
    { n: 999, e: 0.0, label: 'n = ∞ (0.00 eV, Free)' },
  ];

  const yN1 = getYForEnergy(E1);
  const yN2 = getYForEnergy(E2);

  return (
    <div className="p-5 rounded-2xl bg-[#070B1E] border border-cyan-500/20 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            Interactive Hydrogen Line Series &amp; Rydberg Transition Lab
          </span>
          <h4 className="text-base font-bold text-white mt-0.5">
            Quantum Energy Ladders, Photon Emission &amp; Series Limits
          </h4>
        </div>

        {/* Series Tabs */}
        <div className="flex flex-wrap gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
          {SERIES_LIST.map((s, idx) => (
            <button
              key={s.name}
              onClick={() => {
                setSelectedSeriesIdx(idx);
                setN2(idx + 2); // default to first line
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                selectedSeriesIdx === idx
                  ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {s.name} (n₁={s.n1})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left: SVG Energy Ladder Diagram (6 cols) */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative rounded-2xl bg-[#040612] border border-white/10 p-2 shadow-inner w-full max-w-[420px]">
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto select-none">
              <defs>
                <marker
                  id="arrow-down"
                  viewBox="0 0 10 10"
                  refX="5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#F43F5E" />
                </marker>
              </defs>

              {/* Energy Level Horizontal Lines */}
              {levels.map((lvl) => {
                const y = getYForEnergy(lvl.e);
                const isN1 = lvl.n === n1;
                const isN2 = lvl.n === validN2;
                return (
                  <g key={lvl.n}>
                    <line
                      x1="60"
                      y1={y}
                      x2={svgW - 20}
                      y2={y}
                      stroke={isN1 ? '#38BDF8' : isN2 ? '#F43F5E' : '#FFFFFF'}
                      strokeOpacity={isN1 || isN2 ? 0.9 : 0.25}
                      strokeWidth={isN1 || isN2 ? 2.5 : 1}
                      strokeDasharray={lvl.n === 999 ? '3 3' : 'none'}
                    />
                    <text
                      x="55"
                      y={y + 3}
                      textAnchor="end"
                      fill={isN1 ? '#38BDF8' : isN2 ? '#F43F5E' : '#94A3B8'}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight={isN1 || isN2 ? 'bold' : 'normal'}
                    >
                      {lvl.n === 999 ? '∞' : `n=${lvl.n}`}
                    </text>
                    <text
                      x={svgW - 25}
                      y={y - 3}
                      textAnchor="end"
                      fill="#64748B"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {lvl.e.toFixed(2)} eV
                    </text>
                  </g>
                );
              })}

              {/* Vertical Transition Down-Arrow (n2 -> n1) */}
              <line
                x1={svgW / 2 + 10}
                y1={yN2 + 4}
                x2={svgW / 2 + 10}
                y2={yN1 - 4}
                stroke="#F43F5E"
                strokeWidth="3"
                markerEnd="url(#arrow-down)"
              />

              {/* Emitted Photon Wave Packet Representation */}
              <g transform={`translate(${svgW / 2 + 35}, ${(yN1 + yN2) / 2})`}>
                <path
                  d="M 0 0 Q 10 -10, 20 0 T 40 0 T 60 0"
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="2.5"
                  className="animate-pulse"
                />
                <circle cx="65" cy="0" r="4" fill="#FBBF24" />
                <text x="75" y="4" fill="#FBBF24" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  hν (ΔE = {deltaEEv.toFixed(2)} eV)
                </text>
              </g>

              {/* Series Bracket on Left */}
              <rect
                x="65"
                y={yN1 - 8}
                width="8"
                height="16"
                fill="#38BDF8"
                rx="2"
              />
              <text x="80" y={yN1 + 4} fill="#38BDF8" fontSize="11" fontFamily="monospace" fontWeight="bold">
                {curSeries.name} Base Level (n₁ = {n1})
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Interactive Transition Parameters & Calculations (6 cols) */}
        <div className="lg:col-span-6 space-y-3">
          {/* Upper Level Slider */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex justify-between items-center font-mono">
              <span className="text-xs text-slate-300 font-semibold">
                Initial Excited Level (<InlineMath math="n_2" />):
              </span>
              <span className="text-sm font-bold text-rose-400 bg-rose-400/10 px-2.5 py-0.5 rounded border border-rose-400/30">
                n₂ = {validN2} &rarr; n₁ = {n1}
              </span>
            </div>
            <input
              type="range"
              min={n1 + 1}
              max="7"
              step="1"
              value={validN2}
              onChange={(e) => setN2(Number(e.target.value))}
              className="w-full accent-rose-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>n₂={n1 + 1} (First Line, λ_max)</span>
              <span>n₂={n1 + 2}</span>
              <span>n₂=7</span>
              <span>n₂&rarr;∞ (Series Limit, λ_min)</span>
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            {/* Wavelength */}
            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5">
              <div className="text-[10px] text-slate-400 font-mono uppercase">Emitted Photon Wavelength</div>
              <div className="text-base font-bold text-cyan-300 font-mono">{lambdaNm.toFixed(1)} nm</div>
              <div className="text-[10px] text-slate-400 font-mono">{lambdaAngstrom.toFixed(1)} Å</div>
            </div>

            {/* Photon Energy */}
            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5">
              <div className="text-[10px] text-slate-400 font-mono uppercase">Photon Energy (ΔE)</div>
              <div className="text-base font-bold text-amber-300 font-mono">ΔE = {deltaEEv.toFixed(2)} eV</div>
              <div className="text-[10px] text-slate-400 font-mono">ν = {(deltaEEv / 4.135e-15 / 1e12).toFixed(1)} THz</div>
            </div>

            {/* First Line */}
            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5">
              <div className="text-[10px] text-slate-400 font-mono uppercase">First Line (λ_max, n₂ = n₁+1)</div>
              <div className="text-sm font-bold text-emerald-300 font-mono">{curSeries.maxWavelengthNm.toFixed(1)} nm</div>
              <div className="text-[10px] text-slate-400 font-mono">Minimum photon energy</div>
            </div>

            {/* Series Limit */}
            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 space-y-0.5">
              <div className="text-[10px] text-slate-400 font-mono uppercase">Series Limit (λ_min, n₂ = ∞)</div>
              <div className="text-sm font-bold text-violet-300 font-mono">{curSeries.minWavelengthNm.toFixed(1)} nm</div>
              <div className="text-[10px] text-slate-400 font-mono">Max energy = {(13.6 / (n1 * n1)).toFixed(2)} eV</div>
            </div>
          </div>

          {/* Multi-Atom Sample Emitted Lines Calculator */}
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Excited Gas Sample Line Calculator:
              </span>
              <span className="text-white font-bold bg-cyan-500/20 px-2 py-0.5 rounded border border-cyan-500/30">
                Sample n = {sampleN}
              </span>
            </div>
            <input
              type="range"
              min="2"
              max="7"
              step="1"
              value={sampleN}
              onChange={(e) => setSampleN(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between items-center text-xs font-mono pt-1 text-slate-300">
              <div>
                Total Spectral Lines: <InlineMath math={`N = \\frac{n(n-1)}{2} = `} /><strong className="text-amber-400 text-sm">{totalSampleLines}</strong>
              </div>
              <div className="text-[11px] text-slate-400">
                (Single isolated atom: max <strong className="text-rose-400">{sampleN - 1}</strong> photons)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Series Ratio Trap Callout */}
      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed flex items-start gap-2.5">
        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong>IISER Standard Ratio Shortcut:</strong> The ratio of longest wavelength (<InlineMath math="\lambda_{\max}" />) to series limit (<InlineMath math="\lambda_{\min}" />) for any series starting at <InlineMath math="n_1" /> is given by:
          <InlineMath math="\frac{\lambda_{\max}}{\lambda_{\min}} = \frac{(n_1 + 1)^2}{(n_1 + 1)^2 - n_1^2} = \frac{(n_1 + 1)^2}{2n_1 + 1}" />.
          For Lyman (<InlineMath math="n_1=1" />): <InlineMath math="\frac{\lambda_{\max}}{\lambda_{\min}} = \frac{4}{3}" />.
          For Balmer (<InlineMath math="n_1=2" />): <InlineMath math="\frac{\lambda_{\max}}{\lambda_{\min}} = \frac{9}{5}" />!
        </div>
      </div>
    </div>
  );
};
