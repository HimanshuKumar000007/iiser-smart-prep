import React, { useState, useEffect } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, Play, Pause, AlertOctagon, CheckCircle2, Clock, Zap } from 'lucide-react';

export const ClassicalVsQuantumLab: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [intensity, setIntensity] = useState<number>(10); // W/m^2
  const [phi, setPhi] = useState<number>(2.3); // eV (Potassium ~ 2.3 eV)
  const [frequency, setFrequency] = useState<number>(7.5); // x 10^14 Hz
  const [simTick, setSimTick] = useState<number>(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setSimTick((t) => (t + 1) % 1000);
    }, 40);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const resetLab = () => {
    setIntensity(10);
    setPhi(2.3);
    setFrequency(7.5);
    setIsPlaying(true);
    setSimTick(0);
  };

  // Calculations
  const r_atom = 1.0e-10; // 1 Angstrom
  const area_atom = Math.PI * r_atom * r_atom; // m^2
  const power_atom = intensity * area_atom; // Watts
  const phi_joules = phi * 1.602e-19; // Joules
  const classical_tau_sec = phi_joules / (power_atom || 1e-30); // Seconds
  const classical_tau_hours = (classical_tau_sec / 3600).toFixed(1);

  // Quantum calculations
  const h_ev = 4.135667e-15;
  const photon_energy_ev = h_ev * (frequency * 1e14);
  const isAboveThreshold = photon_energy_ev >= phi;
  const k_max_ev = Math.max(0, photon_energy_ev - phi);

  return (
    <div className="my-8 rounded-2xl border border-sky-500/30 bg-slate-950/80 p-5 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-amber-500/20 px-2.5 py-1 text-xs font-bold tracking-wider text-amber-400 uppercase">
              Simulation 25.04
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-sky-400">
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
              Epistemological Dual-Panel Comparator
            </span>
          </div>
          <h3 className="mt-1 text-lg font-bold text-white">
            Classical Wave Spreading vs. Quantum Discrete Photon Collision
          </h3>
          <p className="text-xs text-slate-400">
            Side-by-side visual and mathematical demonstration of why Maxwellian wave theory broke down
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause' : 'Resume'}
          </button>
          <button
            onClick={resetLab}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Dual Panel Comparison View */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* PANEL 1: Classical Continuous Wave Model */}
        <div className="rounded-xl border border-rose-500/30 bg-slate-900/60 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-rose-500/20 pb-2">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
                <AlertOctagon className="h-4 w-4" />
                <span>Classical Wave Prediction</span>
              </div>
              <span className="text-[10px] rounded bg-rose-500/10 px-2 py-0.5 text-rose-300 font-mono">
                Maxwell (Continuous)
              </span>
            </div>

            {/* Classical Visual Canvas */}
            <div className="mt-3 relative h-48 w-full rounded-lg bg-slate-950 border border-slate-800 overflow-hidden">
              <svg viewBox="0 0 300 180" className="w-full h-full select-none">
                {/* Spreading Continuous Wavefronts */}
                {[1, 2, 3, 4, 5].map((waveIdx) => {
                  const phase = ((simTick * 2 + waveIdx * 40) % 200) - 20;
                  return (
                    <path
                      key={waveIdx}
                      d={`M ${phase} 10 Q ${phase + 20} 50, ${phase} 90 T ${phase} 170`}
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="2"
                      opacity={Math.max(0, 1 - phase / 240)}
                    />
                  );
                })}

                {/* Metal surface lattice atoms */}
                <rect x="230" y="10" width="60" height="160" rx="4" fill="#1e293b" stroke="#334155" />
                <text x="260" y="24" fill="#94a3b8" fontSize="8" textAnchor="middle" fontWeight="bold">
                  Metal Lattice
                </text>

                {/* 4 surface atoms distributing energy */}
                {[45, 80, 115, 150].map((atomY, idx) => {
                  return (
                    <g key={idx}>
                      <circle cx="245" cy={atomY} r="12" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
                      {/* Energy accumulation ring */}
                      <circle
                        cx="245"
                        cy={atomY}
                        r="10"
                        fill="none"
                        stroke="#f43f5e"
                        strokeWidth="2"
                        strokeDasharray="62.8"
                        strokeDashoffset={62.8 * (1 - 0.08)} // Only 8% accumulated even after simulation running
                      />
                      <circle cx="245" cy={atomY} r="3" fill="#38bdf8" />
                      <text x="272" y={atomY + 3} fill="#64748b" fontSize="7" fontFamily="monospace">
                        atom #{idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-3 space-y-1 text-xs text-slate-300">
              <p>• Radiant wave energy spreads uniformly over <InlineMath math="\sim 10^{15}\text{ atoms/cm}^2" />.</p>
              <p>• Power incident per atomic cross-section: <span className="font-mono text-rose-400">{power_atom.toExponential(2)} W</span>.</p>
              <p className="flex items-center gap-1.5 font-bold text-rose-400 pt-1">
                <Clock className="h-4 w-4" />
                <span>Calculated Classical Delay: ~{classical_tau_hours} hours ({Math.round(classical_tau_sec).toLocaleString()} s)</span>
              </p>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-rose-950/20 border border-rose-500/20 p-2.5 text-[11px] text-rose-200">
            <strong>Classical Fallacy:</strong> If wave theory held, illuminated solar cells would take hours or days to produce a single microampere of current.
          </div>
        </div>

        {/* PANEL 2: Quantum Discrete Photon Model */}
        <div className="rounded-xl border border-emerald-500/30 bg-slate-900/60 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <CheckCircle2 className="h-4 w-4" />
                <span>Quantum Photon Reality</span>
              </div>
              <span className="text-[10px] rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-300 font-mono">
                Einstein (Quanta)
              </span>
            </div>

            {/* Quantum Visual Canvas */}
            <div className="mt-3 relative h-48 w-full rounded-lg bg-slate-950 border border-slate-800 overflow-hidden">
              <svg viewBox="0 0 300 180" className="w-full h-full select-none">
                {/* Discrete Photon Quanta traveling */}
                {[0, 1, 2].map((pIdx) => {
                  const pX = ((simTick * 4 + pIdx * 90) % 240);
                  const pY = 45 + pIdx * 45;
                  return (
                    <g key={pIdx}>
                      {/* Localized wave packet */}
                      <circle cx={pX} cy={pY} r="5" fill="#38bdf8" />
                      <path
                        d={`M ${pX - 12} ${pY} Q ${pX - 6} ${pY - 5}, ${pX} ${pY} T ${pX + 12} ${pY}`}
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}

                {/* Metal surface lattice */}
                <rect x="230" y="10" width="60" height="160" rx="4" fill="#1e293b" stroke="#334155" />
                <text x="260" y="24" fill="#94a3b8" fontSize="8" textAnchor="middle" fontWeight="bold">
                  Metal Lattice
                </text>

                {/* Single target electron with 1-to-1 impact */}
                <circle cx="245" cy="90" r="14" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
                <circle cx="245" cy="90" r="4" fill="#38bdf8" />
                <text x="245" y="93" fill="#ffffff" fontSize="7" textAnchor="middle" fontWeight="bold">e⁻</text>

                {/* Instantaneous ejection arc if above threshold */}
                {isAboveThreshold && (
                  <g>
                    <path
                      d="M 245 90 Q 220 60, 170 50"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeDasharray="4,2"
                    />
                    <circle cx="170" cy="50" r="3.5" fill="#10b981" />
                    <text x="160" y="45" fill="#10b981" fontSize="8" fontWeight="bold">Ejected!</text>
                  </g>
                )}
              </svg>
            </div>

            <div className="mt-3 space-y-1 text-xs text-slate-300">
              <p>• Photon bundles all energy <InlineMath math="E = h\nu" /> into a single localized packet.</p>
              <p>
                • Energy per packet: <span className="font-mono text-emerald-400">{photon_energy_ev.toFixed(2)} eV</span>{' '}
                {isAboveThreshold ? (
                  <span className="text-emerald-400 font-bold">(≥ {phi.toFixed(2)} eV required)</span>
                ) : (
                  <span className="text-rose-400 font-bold">(&lt; {phi.toFixed(2)} eV, NO emission)</span>
                )}
              </p>
              <p className="flex items-center gap-1.5 font-bold text-emerald-400 pt-1">
                <Zap className="h-4 w-4" />
                <span>Observed Emission Time Lag: &lt; 10⁻⁹ seconds (Instantaneous)</span>
              </p>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 p-2.5 text-[11px] text-emerald-200">
            <strong>Quantum Truth:</strong> Energy exchange is an indivisible one-to-one collision. If one photon carries <InlineMath math="h\nu \ge \phi" />, electron ejection is immediate.
          </div>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <div>
          <div className="flex justify-between text-xs">
            <span className="font-medium text-slate-300">Light Intensity (I)</span>
            <span className="font-mono font-bold text-sky-400">{intensity} W/m²</span>
          </div>
          <input
            type="range"
            min="1"
            max="50"
            step="1"
            value={intensity}
            onChange={(e) => setIntensity(parseFloat(e.target.value))}
            className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-400"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>1 W/m² (Dim)</span>
            <span>50 W/m² (Bright)</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs">
            <span className="font-medium text-slate-300">Work Function (φ)</span>
            <span className="font-mono font-bold text-amber-400">{phi.toFixed(2)} eV</span>
          </div>
          <input
            type="range"
            min="2.0"
            max="4.5"
            step="0.1"
            value={phi}
            onChange={(e) => setPhi(parseFloat(e.target.value))}
            className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-amber-400"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>2.0 eV (Alkali)</span>
            <span>4.5 eV (Transition)</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs">
            <span className="font-medium text-slate-300">Radiation Frequency (f)</span>
            <span className="font-mono font-bold text-purple-400">{frequency.toFixed(1)} × 10¹⁴ Hz</span>
          </div>
          <input
            type="range"
            min="4.0"
            max="11.0"
            step="0.1"
            value={frequency}
            onChange={(e) => setFrequency(parseFloat(e.target.value))}
            className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-purple-400"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>4.0 × 10¹⁴ Hz (Red)</span>
            <span>11.0 × 10¹⁴ Hz (UV)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ClassicalVsQuantumLab;
