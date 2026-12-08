import React, { useState } from 'react';
import { Waves, RotateCcw } from 'lucide-react';
import {
  ATOM_CONSTANTS,
  computeDeBroglie,
  computeUncertaintyBound,
  formatSci,
} from '../../atomEngine';

const PARTICLES = [
  { label: 'Electron (e⁻)', massKg: ATOM_CONSTANTS.m_e, chargeC: ATOM_CONSTANTS.e },
  { label: 'Proton (p⁺)', massKg: ATOM_CONSTANTS.m_p, chargeC: ATOM_CONSTANTS.e },
  { label: 'Alpha (⁴He²⁺)', massKg: 4 * ATOM_CONSTANTS.m_p, chargeC: 2 * ATOM_CONSTANTS.e },
  { label: 'Macro Ball (0.1 kg)', massKg: 0.1, chargeC: 0 },
];

export const MatterWaveUncertaintyLab: React.FC = () => {
  const [mode, setMode] = useState<'debroglie' | 'uncertainty'>('debroglie');

  // Mode A: De Broglie
  const [partIdx, setPartIdx] = useState(0);
  const [voltageV, setVoltageV] = useState(150);
  const [speedExp, setSpeedExp] = useState(6.86); // used when uncharged macro ball or velocity slider
  const [bohrN, setBohrN] = useState(4);

  // Mode B: Gaussian Uncertainty Wave-Packet
  const [deltaXPm, setDeltaXPm] = useState(100); // 100 pm = 1.00 Å

  const part = PARTICLES[partIdx];
  const deb =
    part.chargeC > 0
      ? computeDeBroglie({
          massKg: part.massKg,
          chargeCoulombs: part.chargeC,
          acceleratingVoltageV: voltageV,
        })
      : computeDeBroglie({
          massKg: part.massKg,
          speedMPerS: Math.pow(10, speedExp),
        });

  const unc = computeUncertaintyBound({
    deltaXMeters: deltaXPm * 1e-12,
    massKg: ATOM_CONSTANTS.m_e,
  });

  // Build standing wave ring coordinates for 2*pi*r = n*lambda illustration
  const buildStandingWaveRing = (nWaves: number) => {
    const pts: string[] = [];
    const baseR = 64;
    const amp = 10;
    for (let i = 0; i <= 180; i++) {
      const th = (i / 180) * Math.PI * 2;
      const r = baseR + amp * Math.sin(nWaves * th);
      const x = 95 + r * Math.cos(th);
      const y = 95 + r * Math.sin(th);
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ') + ' Z';
  };

  // Gaussian curve SVG builder
  const buildGaussianPath = (sigmaNorm: number) => {
    const pts: string[] = [];
    const peak = 82 / Math.max(0.25, sigmaNorm * 2.1);
    const clampedPeak = Math.min(82, peak);
    for (let i = 0; i <= 100; i++) {
      const u = (i - 50) / 14; // -3.57 .. 3.57
      const val = clampedPeak * Math.exp(-(u * u) / (2 * sigmaNorm * sigmaNorm));
      const x = 15 + (i / 100) * 190;
      const y = 105 - val;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const normSigX = Math.max(0.18, Math.min(1.6, deltaXPm / 220));
  const normSigP = Math.max(0.18, Math.min(1.6, 0.28 / normSigX));

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Waves className="w-4 h-4" />
            Interactive Lab 08 · Matter Wave &amp; Heisenberg Uncertainty Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Calculate de Broglie matter wavelengths, Bohr standing waves 2πr = nλ, and inverse Gaussian wave-packet spread Δx · Δp = ħ/2.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPartIdx(0);
            setVoltageV(150);
            setBohrN(4);
            setDeltaXPm(100);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          onClick={() => setMode('debroglie')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
            mode === 'debroglie' ? 'bg-cyan-500 text-black font-bold' : 'bg-white/5 text-slate-300 border border-white/10'
          }`}
        >
          Mode A · de Broglie Wavelength &amp; Standing Waves
        </button>
        <button
          type="button"
          onClick={() => setMode('uncertainty')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
            mode === 'uncertainty' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-slate-300 border border-white/10'
          }`}
        >
          Mode B · Gaussian Wave-Packet Uncertainty (Δx·Δp ≥ ħ/2)
        </button>
      </div>

      {mode === 'debroglie' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#050914] p-3">
            <svg viewBox="0 0 190 190" className="w-full max-w-[230px] mx-auto block" role="img" aria-label="de Broglie circular standing wave">
              <circle cx="95" cy="95" r="64" fill="none" stroke="rgba(148,163,184,0.22)" strokeDasharray="3 3" />
              <path d={buildStandingWaveRing(bohrN)} fill="none" stroke="#22d3ee" strokeWidth="2.2" />
              <circle cx="95" cy="95" r="5" fill="#f59e0b" />
              <text x="95" y="180" fill="#cbd5e1" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
                Standing Wave: 2πr = {bohrN}λ
              </text>
            </svg>
            <div className="pt-2 px-2">
              <div className="flex justify-between text-[11px] text-slate-400 font-mono mb-1">
                <span>Harmonic nodes (n):</span>
                <span className="text-cyan-300 font-bold">n = {bohrN}</span>
              </div>
              <input type="range" min={1} max={7} value={bohrN} onChange={(e) => setBohrN(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {PARTICLES.map((p, i) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setPartIdx(i);
                      if (p.chargeC === 0) setSpeedExp(1.3);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer border ${
                      partIdx === i ? 'bg-amber-500/20 text-amber-200 border-amber-400/50 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {part.chargeC > 0 ? (
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Accelerating Potential V</span>
                    <span className="font-mono text-cyan-300">{voltageV} V</span>
                  </div>
                  <input type="range" min={10} max={2000} step={10} value={voltageV} onChange={(e) => setVoltageV(Number(e.target.value))} className="w-full accent-cyan-400" />
                </div>
              ) : (
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Speed v (log₁₀ m/s)</span>
                    <span className="font-mono text-cyan-300">{Math.pow(10, speedExp).toFixed(1)} m/s</span>
                  </div>
                  <input type="range" min={0} max={3} step={0.1} value={speedExp} onChange={(e) => setSpeedExp(Number(e.target.value))} className="w-full accent-cyan-400" />
                </div>
              )}
            </div>

            {deb.valid && (
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 font-mono text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">Momentum p = mv:</span>
                  <span className="text-white">{formatSci(deb.momentumKgMPerS, 4)} kg·m/s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">de Broglie λ = h/p:</span>
                  <span className="text-cyan-300 font-bold">
                    {formatSci(deb.wavelengthM, 4)} m ({deb.wavelengthAngstrom >= 0.001 ? `${deb.wavelengthAngstrom.toFixed(3)} Å` : `${formatSci(deb.wavelengthAngstrom, 3)} Å`})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Speed Ratio v/c:</span>
                  <span className="text-slate-300">{(deb.beta * 100).toExponential(2)}%</span>
                </div>
                {deb.relativisticWarning && (
                  <div className="text-amber-300 text-[11px] font-sans">{deb.relativisticWarning}</div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/10 bg-[#050914] p-3">
              <div className="text-xs font-mono text-cyan-300 mb-1">Position Probability Density |ψ(x)|²</div>
              <svg viewBox="0 0 220 120" className="w-full h-auto block">
                <line x1="15" y1="105" x2="205" y2="105" stroke="#475569" strokeWidth="1" />
                <path d={buildGaussianPath(normSigX)} fill="none" stroke="#22d3ee" strokeWidth="2.4" />
                <text x="110" y="117" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">Δx = {deltaXPm} pm</text>
              </svg>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#050914] p-3">
              <div className="text-xs font-mono text-amber-300 mb-1">Momentum Probability Density |φ(p)|²</div>
              <svg viewBox="0 0 220 120" className="w-full h-auto block">
                <line x1="15" y1="105" x2="205" y2="105" stroke="#475569" strokeWidth="1" />
                <path d={buildGaussianPath(normSigP)} fill="none" stroke="#fbbf24" strokeWidth="2.4" />
                <text x="110" y="117" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">
                  Δp_min = {unc.valid ? formatSci(unc.minDeltaP, 4) : '—'} kg·m/s
                </text>
              </svg>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-6">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Electron Localization Δx (pm = 10⁻¹² m)</span>
                <span className="font-mono text-cyan-300">{deltaXPm} pm ({(deltaXPm / 100).toFixed(2)} Å)</span>
              </div>
              <input type="range" min={10} max={500} step={5} value={deltaXPm} onChange={(e) => setDeltaXPm(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            {unc.valid && (
              <div className="sm:col-span-6 font-mono text-xs space-y-1">
                <div className="text-white">Min Δp_x = {formatSci(unc.minDeltaP, 4)} kg·m/s</div>
                <div className="text-amber-300">Min electron Δv_x = {formatSci(unc.minDeltaV, 3)} m/s</div>
                <div className="text-[11px] text-slate-400 font-sans">Model: Minimum-uncertainty Gaussian state (Δx·Δp = ħ/2 lower bound).</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
