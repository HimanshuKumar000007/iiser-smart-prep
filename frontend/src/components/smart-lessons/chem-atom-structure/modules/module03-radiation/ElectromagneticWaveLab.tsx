import React, { useState, useEffect } from 'react';
import { Radio, Play, Pause, RotateCcw } from 'lucide-react';
import { computeEMWaveFromWavelength, formatSci } from '../../atomEngine';

const SPECTRAL_PRESETS = [
  { label: 'Gamma', nm: 0.001 },
  { label: 'X-Ray', nm: 0.2 },
  { label: 'UV', nm: 250 },
  { label: 'Violet', nm: 420 },
  { label: 'Green', nm: 532 },
  { label: 'Red', nm: 660 },
  { label: 'IR', nm: 2500 },
  { label: 'Micro', nm: 1e7 },
  { label: 'Radio', nm: 1e10 },
];

export const ElectromagneticWaveLab: React.FC = () => {
  // Logarithmic exponent log10(lambda in meters): -12 to +2
  const [logLambdaM, setLogLambdaM] = useState(-6.274); // ~532 nm green
  const [amplitude, setAmplitude] = useState(1.0);
  const [showE, setShowE] = useState(true);
  const [showB, setShowB] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => setPhase((p) => (p + 0.14) % (Math.PI * 2)), 40);
    return () => clearInterval(t);
  }, [isPlaying]);

  const lambdaM = Math.pow(10, logLambdaM);
  const wave = computeEMWaveFromWavelength(lambdaM);

  // Build normalized wave paths across 340 px
  const ampPx = 22 + amplitude * 24;
  // Spatial visual cycles mapped smoothly from logLambdaM (-12 = tight cycles, +2 = broad waves)
  const visualCycles = Math.max(1.2, Math.min(7.5, (-logLambdaM - 1) * 0.55));
  const waveColor = wave.valid && wave.visibleColor.hex ? wave.visibleColor.hex : '#38bdf8';

  const buildPath = (isB: boolean) => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const frac = i / 100;
      const x = 35 + frac * 370;
      const val = Math.sin(frac * visualCycles * Math.PI * 2 - phase);
      const px = isB ? x + val * ampPx * 0.48 : x;
      const py = isB ? 105 - val * ampPx * 0.34 : 105 - val * ampPx;
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Radio className="w-4 h-4" />
            Interactive Lab 03 · Electromagnetic Wave &amp; Spectrum Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Sweep wavelength logarithmically across 14 orders of magnitude to see synchronized frequency ν = c/λ, wave number 1/λ, and spectral domain.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setLogLambdaM(-6.274);
            setAmplitude(1.0);
            setShowE(true);
            setShowB(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Preset Bands */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {SPECTRAL_PRESETS.map((p) => {
          const logV = Math.log10(p.nm * 1e-9);
          const active = Math.abs(logLambdaM - logV) < 0.25;
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => setLogLambdaM(logV)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
                active
                  ? 'bg-cyan-500 text-black border-cyan-300 font-bold'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#050914] p-3">
          <svg viewBox="0 0 440 210" className="w-full h-auto block" role="img" aria-label="Transverse electromagnetic wave with orthogonal E and B fields">
            {/* Propagation Axis */}
            <line x1="25" y1="105" x2="418" y2="105" stroke="rgba(148,163,184,0.4)" strokeWidth="1.2" />
            <polygon points="418,101 428,105 418,109" fill="#94a3b8" />
            <text x="418" y="96" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="end">c (+x)</text>

            {/* Wavelength Bracket */}
            <line x1="35" y1="176" x2={35 + 370 / visualCycles} y2="176" stroke="#e2e8f0" strokeWidth="1.3" />
            <line x1="35" y1="171" x2="35" y2="181" stroke="#e2e8f0" />
            <line x1={35 + 370 / visualCycles} y1="171" x2={35 + 370 / visualCycles} y2="181" stroke="#e2e8f0" />
            <text x={35 + 185 / visualCycles} y="191" fill="#e2e8f0" fontSize="9.5" textAnchor="middle" fontFamily="monospace">
              λ = {wave.valid ? `${formatSci(wave.wavelengthNm, 4)} nm` : '—'}
            </text>

            {showB && <path d={buildPath(true)} fill="none" stroke="#f59e0b" strokeWidth="2" opacity="0.88" />}
            {showE && <path d={buildPath(false)} fill="none" stroke={waveColor} strokeWidth="2.4" />}

            <text x="16" y="22" fill={waveColor} fontSize="9.5" fontFamily="monospace">E-field (vertical)</text>
            <text x="16" y="36" fill="#f59e0b" fontSize="9.5" fontFamily="monospace">B-field (perpendicular)</text>
          </svg>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-slate-400 pt-2 px-1">
            <span>Display amplitudes &amp; animation speed are scaled for clarity (true speed in vacuum = c).</span>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-200 cursor-pointer font-mono"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Log₁₀ Wavelength (m)</span>
                <span className="font-mono text-cyan-300">10^({logLambdaM.toFixed(2)}) m</span>
              </div>
              <input
                type="range"
                min={-12}
                max={2}
                step={0.05}
                value={logLambdaM}
                onChange={(e) => setLogLambdaM(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Relative Amplitude E₀</span>
                <span className="font-mono text-amber-300">{amplitude.toFixed(2)} (I ∝ {(amplitude * amplitude).toFixed(2)})</span>
              </div>
              <input
                type="range"
                min={0.3}
                max={1.6}
                step={0.05}
                value={amplitude}
                onChange={(e) => setAmplitude(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <div className="flex gap-4 text-xs text-slate-300">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showE} onChange={(e) => setShowE(e.target.checked)} className="accent-cyan-400" />
                Show E-field
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showB} onChange={(e) => setShowB(e.target.checked)} className="accent-amber-400" />
                Show B-field
              </label>
            </div>
          </div>

          {wave.valid && (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 font-mono text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Region:</span>
                <span className="text-amber-300 font-bold">{wave.region}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Frequency ν = c/λ:</span>
                <span className="text-white">{formatSci(wave.frequencyHz, 4)} Hz</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Wave number 1/λ:</span>
                <span className="text-cyan-300">{formatSci(wave.waveNumberPerCm, 4)} cm⁻¹</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Period T = 1/ν:</span>
                <span className="text-slate-200">{formatSci(wave.periodS, 3)} s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Visible status:</span>
                <span className="text-emerald-300">{wave.visibleColor.label}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
