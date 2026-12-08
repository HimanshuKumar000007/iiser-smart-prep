import React, { useState, useEffect } from 'react';
import { Atom, Play, Pause, RotateCcw } from 'lucide-react';
import { computeBohrOrbitState, formatSci } from '../../atomEngine';

const SPECIES = [
  { label: 'H (Z = 1)', Z: 1 },
  { label: 'He⁺ (Z = 2)', Z: 2 },
  { label: 'Li²⁺ (Z = 3)', Z: 3 },
  { label: 'Be³⁺ (Z = 4)', Z: 4 },
];

export const BohrModelLab: React.FC = () => {
  const [Z, setZ] = useState(1);
  const [n, setN] = useState(2);
  const [scaleMode, setScaleMode] = useState<'proportional' | 'compressed'>('compressed');
  const [showVectors, setShowVectors] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => setAngle((a) => (a + 0.06 / Math.max(1, n * 0.45)) % (Math.PI * 2)), 35);
    return () => clearInterval(t);
  }, [isPlaying, n]);

  const bohr = computeBohrOrbitState({ Z, n });

  // Orbit radius in px
  const maxR = 104;
  const orbitR = (k: number) =>
    scaleMode === 'proportional'
      ? Math.max(10, (k * k) * (maxR / 25))
      : 18 + (k - 1) * 20;

  const activeR = orbitR(n);
  const ex = 135 + Math.cos(angle) * activeR;
  const ey = 135 + Math.sin(angle) * activeR;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Atom className="w-4 h-4" />
            Interactive Lab 06 · Bohr Atomic Model &amp; Quantized Energy Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Historical one-electron Bohr orbits (r_n ∝ n²/Z, v_n ∝ Z/n, E_n = −13.6 Z²/n² eV) — explicitly distinct from modern 3D quantum orbitals.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setZ(1);
            setN(2);
            setScaleMode('compressed');
            setIsPlaying(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-1.5">
          {SPECIES.map((sp) => (
            <button
              key={sp.Z}
              type="button"
              onClick={() => setZ(sp.Z)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border ${
                Z === sp.Z
                  ? 'bg-amber-500 text-black border-amber-300 font-bold'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              {sp.label}
            </button>
          ))}
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setScaleMode('compressed')}
            className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer border ${scaleMode === 'compressed' ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50' : 'bg-white/5 text-slate-300 border-white/10'}`}
          >
            Compressed Schematic View
          </button>
          <button
            type="button"
            onClick={() => setScaleMode('proportional')}
            className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer border ${scaleMode === 'proportional' ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50' : 'bg-white/5 text-slate-300 border-white/10'}`}
          >
            n²-Proportional View
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#050914] p-3">
          <svg viewBox="0 0 270 270" className="w-full max-w-[300px] mx-auto block" role="img" aria-label="Historical Bohr circular orbit model">
            {[1, 2, 3, 4, 5].map((lvl) => (
              <circle
                key={lvl}
                cx="135"
                cy="135"
                r={orbitR(lvl)}
                fill="none"
                stroke={lvl === n ? '#22d3ee' : 'rgba(148,163,184,0.22)'}
                strokeWidth={lvl === n ? 2 : 1}
                strokeDasharray={lvl === n ? undefined : '3 3'}
              />
            ))}
            <circle cx="135" cy="135" r="9" fill="#f59e0b" />
            <text x="135" y="138" fill="#000" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              +{Z}e
            </text>

            {showVectors && (
              <>
                <line x1={ex} y1={ey} x2={135 + Math.cos(angle) * (activeR * 0.45)} y2={135 + Math.sin(angle) * (activeR * 0.45)} stroke="#f43f5e" strokeWidth="1.6" />
                <line x1={135} y1={135} x2={ex} y2={ey} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 2" />
              </>
            )}

            <circle cx={ex} cy={ey} r="5" fill="#38bdf8" stroke="#fff" strokeWidth="1.2" />
            <text x="135" y="16" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
              Historical Bohr Orbit ({scaleMode === 'proportional' ? 'r_n ∝ n²' : 'Compressed'}) · L = {n}ħ
            </text>
          </svg>
          <div className="flex items-center justify-between text-xs px-2 pt-2">
            <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
              <input type="checkbox" checked={showVectors} onChange={(e) => setShowVectors(e.target.checked)} className="accent-rose-400" />
              Coulomb force &amp; radius
            </label>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-200 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-300">Principal Quantum Number n</span>
              <span className="font-mono text-cyan-300 font-bold">n = {n}</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setN(lvl)}
                  className={`py-1.5 rounded-lg text-xs font-mono cursor-pointer border ${
                    n === lvl ? 'bg-cyan-500 text-black border-cyan-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  n={lvl}
                </button>
              ))}
            </div>
          </div>

          {bohr.valid && (
            <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-slate-400">Orbit Radius r_n</div>
                <div className="text-cyan-300 font-bold text-sm mt-1">{bohr.radiusAngstrom.toFixed(4)} Å</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-slate-400">Electron Speed v_n</div>
                <div className="text-white font-bold text-sm mt-1">{formatSci(bohr.velocityMPerS, 4)} m/s</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-slate-400">Angular Momentum</div>
                <div className="text-amber-300 font-bold text-sm mt-1">{n}ħ ({formatSci(bohr.angularMomentumJs, 3)} J·s)</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-slate-400">Total Energy E_n = −K</div>
                <div className="text-emerald-300 font-bold text-sm mt-1">{bohr.totalEnergyEv.toFixed(3)} eV</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 col-span-2 flex justify-between">
                <span className="text-slate-400">Virial Breakdown: K = +{bohr.kineticEnergyEv.toFixed(3)} eV</span>
                <span className="text-rose-300">U = {bohr.potentialEnergyEv.toFixed(3)} eV</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
