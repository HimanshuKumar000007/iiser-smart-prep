import React, { useState, useEffect } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, Play, Pause, RotateCcw, Sliders, Layers, Info, CheckCircle } from 'lucide-react';

interface IsotopePreset {
  name: string;
  symbol: string;
  halfLifeStr: string;
  halfLifeUnits: number; // in simulation units (1 to 20)
  decayMode: string;
  daughter: string;
}

const ISOTOPE_PRESETS: IsotopePreset[] = [
  { name: 'Radon-222', symbol: '²²²Rn', halfLifeStr: '3.82 days', halfLifeUnits: 4, decayMode: 'α decay', daughter: '²¹⁸Po' },
  { name: 'Iodine-131', symbol: '¹³¹I', halfLifeStr: '8.02 days', halfLifeUnits: 8, decayMode: 'β⁻ decay', daughter: '¹³¹Xe' },
  { name: 'Cobalt-60', symbol: '⁶⁰Co', halfLifeStr: '5.27 years', halfLifeUnits: 5, decayMode: 'β⁻ / γ', daughter: '⁶⁰Ni' },
  { name: 'Carbon-14', symbol: '¹⁴C', halfLifeStr: '5,730 years', halfLifeUnits: 12, decayMode: 'β⁻ decay', daughter: '¹⁴N' },
  { name: 'Uranium-238', symbol: '²³⁸U', halfLifeStr: '4.47 × 10⁹ yr', halfLifeUnits: 15, decayMode: 'α decay', daughter: '²³⁴Th' },
];

export const RadioactivityLab: React.FC = () => {
  const [selectedIsotopeIdx, setSelectedIsotopeIdx] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const isotope = ISOTOPE_PRESETS[selectedIsotopeIdx];
  const halfLife = isotope.halfLifeUnits;
  const maxTime = halfLife * 4.5;

  const lambda = Math.LN2 / halfLife;
  const meanLife = 1 / lambda;
  const nHalfLives = elapsedTime / halfLife;
  const remainingFraction = Math.pow(0.5, nHalfLives);
  const decayedFraction = 1 - remainingFraction;
  const initialCount = 100;
  const remainingCount = Math.round(initialCount * remainingFraction);
  const decayedCount = initialCount - remainingCount;

  // Animation stepping
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setElapsedTime((prev) => {
        if (prev >= maxTime) {
          setIsPlaying(false);
          return maxTime;
        }
        return prev + 0.15;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [isPlaying, maxTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setElapsedTime(0);
  };

  // SVG Chart points
  const svgWidth = 400;
  const svgHeight = 180;
  const curvePoints = Array.from({ length: 41 }).map((_, i) => {
    const t = (i / 40) * maxTime;
    const frac = Math.exp(-lambda * t);
    const x = 40 + (t / maxTime) * (svgWidth - 60);
    const y = 150 - frac * 120;
    return { x, y };
  });

  const currentX = 40 + (elapsedTime / maxTime) * (svgWidth - 60);
  const currentY = 150 - remainingFraction * 120;

  return (
    <div className="rounded-2xl border border-sky-500/30 bg-[#080C1F] p-5 sm:p-6 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-sky-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-400 uppercase">
              Simulation 27.05
            </span>
            <span className="text-xs font-semibold text-slate-300">
              Interactive Radioactive Decay &amp; Half-Life Simulator
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1">
            Exponential Law: <InlineMath math="N(t) = N_0 e^{-\lambda t} = N_0 (1/2)^{t/T_{1/2}}" />
          </h3>
        </div>

        {/* Live Disintegration Progress Badge */}
        <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3 self-start sm:self-auto font-mono text-xs">
          <span className="text-slate-400">Elapsed:</span>
          <span className="font-extrabold text-amber-300">{nHalfLives.toFixed(2)} Half-Lives</span>
        </div>
      </div>

      {/* Preset Radioisotope Selector */}
      <div className="space-y-1.5">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-sky-400" />
          Select Benchmark Radionuclide:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {ISOTOPE_PRESETS.map((iso, idx) => {
            const isSelected = idx === selectedIsotopeIdx;
            return (
              <button
                key={iso.symbol}
                onClick={() => {
                  setSelectedIsotopeIdx(idx);
                  handleReset();
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
                  isSelected
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30 border border-sky-400'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                {iso.symbol} ({iso.halfLifeStr})
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls & Metrics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
          {/* Time Elapsed Slider & Playback */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-amber-400">Elapsed Time (t):</span>
              <span className="font-mono font-extrabold text-white text-xs bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                {elapsedTime.toFixed(2)} units ({nHalfLives.toFixed(2)} T½)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max={maxTime}
              step="0.05"
              value={elapsedTime}
              onChange={(e) => {
                setIsPlaying(false);
                setElapsedTime(parseFloat(e.target.value));
              }}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex-1 py-2 px-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-sky-500/20 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause Decay' : 'Simulate Decay'}</span>
            </button>
            <button
              onClick={handleReset}
              className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Mathematical Outputs */}
          <div className="space-y-1.5 pt-2 border-t border-slate-800 text-xs font-mono">
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Undecayed Remaining (<InlineMath math="N/N_0" />):</span>
              <span className="font-bold text-emerald-400">{(remainingFraction * 100).toFixed(2)}%</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Disintegrated Daughter:</span>
              <span className="font-bold text-purple-400">{(decayedFraction * 100).toFixed(2)}%</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Instantaneous Activity (<InlineMath math="\mathcal{A}/\mathcal{A}_0" />):</span>
              <span className="font-bold text-amber-300">{(remainingFraction * 100).toFixed(2)}%</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Mean Life (<InlineMath math="\tau = 1/\lambda" />):</span>
              <span className="font-bold text-sky-300">{meanLife.toFixed(2)} units (1.44 T½)</span>
            </div>
          </div>
        </div>

        {/* Visual Stochastic Grid & Exponential Chart */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-4">
          {/* Stochastic 100-Particle Visualizer */}
          <div className="w-full">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-2">
              <span className="flex items-center gap-1 text-emerald-300 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                Active Parent ({remainingCount})
              </span>
              <span className="flex items-center gap-1 text-purple-300 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block" />
                Decayed Daughter {isotope.daughter} ({decayedCount})
              </span>
            </div>

            {/* 10x10 Particle Grid */}
            <div className="grid grid-cols-10 gap-1 p-2 rounded-lg bg-slate-900/90 border border-slate-800">
              {Array.from({ length: initialCount }).map((_, i) => {
                const isDecayed = i < decayedCount;
                return (
                  <div
                    key={`part-${i}`}
                    className={`h-2.5 rounded-sm transition-all duration-300 ${
                      isDecayed
                        ? 'bg-purple-900/60 border border-purple-500/20'
                        : 'bg-emerald-400 shadow-sm shadow-emerald-400/50'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* SVG Exponential Decay Curve */}
          <div className="w-full">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-auto select-none">
              {/* Axes */}
              <line x1="40" y1="150" x2={svgWidth - 10} y2="150" stroke="#475569" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="150" stroke="#475569" strokeWidth="1.5" />

              {/* T1/2, 2T1/2, 3T1/2 Grid Markers */}
              {[1, 2, 3].map((mult) => {
                const tVal = mult * halfLife;
                const xVal = 40 + (tVal / maxTime) * (svgWidth - 60);
                const fracVal = Math.pow(0.5, mult);
                const yVal = 150 - fracVal * 120;
                return (
                  <g key={`t-marker-${mult}`}>
                    <line x1={xVal} y1="20" x2={xVal} y2="150" stroke="#1e293b" strokeDasharray="2 2" />
                    <line x1="40" y1={yVal} x2={xVal} y2={yVal} stroke="#1e293b" strokeDasharray="2 2" />
                    <circle cx={xVal} cy={yVal} r="3" fill="#64748b" />
                    <text x={xVal} y="162" fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="middle">
                      {mult} T½
                    </text>
                    <text x="36" y={yVal + 3} fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="end">
                      {Math.round(fracVal * 100)}%
                    </text>
                  </g>
                );
              })}

              {/* Exponential Curve Path */}
              <path
                d={curvePoints.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`, '')}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />

              {/* Current Cursor Marker */}
              <line x1={currentX} y1="20" x2={currentX} y2="150" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 2" />
              <circle cx={currentX} cy={currentY} r="5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />

              {/* Axis Labels */}
              <text x={svgWidth - 10} y="165" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="end">
                Time t &rarr;
              </text>
              <text x="45" y="20" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                &uarr; N(t) / N₀
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Concept Callout */}
      <div className="rounded-xl border border-sky-500/20 bg-sky-950/20 p-4 text-xs text-sky-200 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white">Statistical Independence of Decay: </span>
          The decay constant <InlineMath math="\lambda" /> represents the probability of disintegration per unit time for a single nucleus. It is completely independent of the age of the nucleus: an unstable <InlineMath math="{}^{14}\text{C}" /> atom that has survived for 20,000 years has the exact same probability of decaying in the next second as an atom forged milliseconds ago!
        </div>
      </div>
    </div>
  );
};
export default RadioactivityLab;
