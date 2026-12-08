import React, { useState } from 'react';
import { Layers, RotateCcw } from 'lucide-react';
import {
  computeBohrOrbitState,
  computeHydrogenicTransition,
  countPossibleDownwardPairs,
  formatSci,
} from '../../atomEngine';

const SPECIES = [
  { label: 'H (Z=1)', Z: 1 },
  { label: 'He⁺ (Z=2)', Z: 2 },
  { label: 'Li²⁺ (Z=3)', Z: 3 },
];

export const AtomicTransitionLab: React.FC = () => {
  const [Z, setZ] = useState(1);
  const [ni, setNi] = useState(3);
  const [nf, setNf] = useState(2);
  const [mode, setMode] = useState<'transition' | 'ionization'>('transition');
  const [showAllPairs, setShowAllPairs] = useState(false);

  const trans = computeHydrogenicTransition({
    Z,
    ni: mode === 'ionization' ? 999 : ni,
    nf,
    isSeriesLimit: mode === 'ionization',
  });
  const initState = computeBohrOrbitState({ Z, n: ni });
  const finalState = computeBohrOrbitState({ Z, n: nf });

  // True mathematical y-position in energy ladder: E_n = -13.6 Z^2 / n^2
  // Map 0 eV -> y=22, E_1 -> y=236
  const yOfLevel = (lvl: number) => 22 + (1 / (lvl * lvl)) * 214;
  const maxPairCheck = Math.max(ni, nf, 2);
  const pairRes = countPossibleDownwardPairs(maxPairCheck);

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Layers className="w-4 h-4" />
            Interactive Lab 07 · Atomic Energy-Level &amp; Transition Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Mathematically 1/n²-scaled energy ladder showing absorption, emission, continuum ionization, and downward pair counting.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setZ(1);
            setNi(3);
            setNf(2);
            setMode('transition');
            setShowAllPairs(false);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#050914] p-3">
          <svg viewBox="0 0 380 265" className="w-full h-auto block" role="img" aria-label="Hydrogen-like quantized energy level diagram">
            {/* Continuum Zone (E >= 0) */}
            <rect x="40" y="6" width="280" height="16" fill="rgba(244,63,94,0.12)" />
            <line x1="40" y1="22" x2="320" y2="22" stroke="#f43f5e" strokeWidth="1.3" strokeDasharray="4 3" />
            <text x="326" y="25" fill="#fda4af" fontSize="8.5" fontFamily="monospace">n=∞ (0 eV)</text>

            {[1, 2, 3, 4, 5, 6].map((lvl) => {
              const y = yOfLevel(lvl);
              const en = (-13.6 * Z * Z) / (lvl * lvl);
              const isHighlighted = lvl === nf || (mode === 'transition' && lvl === ni);
              return (
                <g key={lvl}>
                  <line
                    x1="45"
                    y1={y}
                    x2="315"
                    y2={y}
                    stroke={isHighlighted ? '#22d3ee' : 'rgba(148,163,184,0.4)'}
                    strokeWidth={isHighlighted ? 2.2 : 1.1}
                  />
                  <text x="38" y={y + 3} fill="#cbd5e1" fontSize="8.5" textAnchor="end" fontFamily="monospace">
                    n={lvl}
                  </text>
                  {lvl <= 4 && (
                    <text x="322" y={y + 3} fill="#94a3b8" fontSize="8" fontFamily="monospace">
                      {en.toFixed(1)} eV
                    </text>
                  )}
                </g>
              );
            })}

            {/* Optional all downward transition pairs */}
            {showAllPairs &&
              (() => {
                const arcs: React.ReactNode[] = [];
                let col = 70;
                for (let hi = maxPairCheck; hi >= 2; hi--) {
                  for (let lo = hi - 1; lo >= 1; lo--) {
                    arcs.push(
                      <line
                        key={`${hi}-${lo}`}
                        x1={col}
                        y1={yOfLevel(hi)}
                        x2={col}
                        y2={yOfLevel(lo)}
                        stroke="rgba(167,139,250,0.45)"
                        strokeWidth="1.2"
                      />
                    );
                    col += 14;
                  }
                }
                return arcs;
              })()}

            {/* Primary Transition Arrow */}
            {mode === 'ionization' ? (
              <>
                <line x1="185" y1={yOfLevel(nf)} x2="185" y2="24" stroke="#f59e0b" strokeWidth="2.6" />
                <polygon points="181,28 185,18 189,28" fill="#f59e0b" />
                <text x="194" y={(yOfLevel(nf) + 22) / 2} fill="#fbbf24" fontSize="9" fontFamily="monospace">
                  Ionize from n={nf}
                </text>
              </>
            ) : (
              ni !== nf && (
                <>
                  <line
                    x1="185"
                    y1={yOfLevel(ni)}
                    x2="185"
                    y2={yOfLevel(nf)}
                    stroke={ni > nf ? '#4ade80' : '#f59e0b'}
                    strokeWidth="2.8"
                  />
                  <circle cx="185" cy={yOfLevel(ni)} r="3.5" fill="#fff" />
                  <polygon
                    points={
                      ni > nf
                        ? `180,${yOfLevel(nf) - 7} 185,${yOfLevel(nf)} 190,${yOfLevel(nf) - 7}`
                        : `180,${yOfLevel(nf) + 7} 185,${yOfLevel(nf)} 190,${yOfLevel(nf) + 7}`
                    }
                    fill={ni > nf ? '#4ade80' : '#f59e0b'}
                  />
                </>
              )
            )}
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {SPECIES.map((sp) => (
                <button
                  key={sp.Z}
                  type="button"
                  onClick={() => setZ(sp.Z)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    Z === sp.Z ? 'bg-amber-500 text-black border-amber-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setMode((m) => (m === 'transition' ? 'ionization' : 'transition'))}
                className={`ml-auto px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
                  mode === 'ionization' ? 'bg-rose-500/20 text-rose-200 border-rose-400/50' : 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50'
                }`}
              >
                {mode === 'ionization' ? 'Ionization Mode' : 'Bound Transition'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {mode === 'transition' && (
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Initial n_i</span>
                    <span className="font-mono text-cyan-300">n_i = {ni}</span>
                  </div>
                  <input type="range" min={1} max={6} value={ni} onChange={(e) => setNi(Number(e.target.value))} className="w-full accent-cyan-400" />
                </div>
              )}
              <div className={mode === 'ionization' ? 'col-span-2' : ''}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">{mode === 'ionization' ? 'Starting Level n' : 'Final n_f'}</span>
                  <span className="font-mono text-amber-300">n_f = {nf}</span>
                </div>
                <input type="range" min={1} max={6} value={nf} onChange={(e) => setNf(Number(e.target.value))} className="w-full accent-amber-400" />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input type="checkbox" checked={showAllPairs} onChange={(e) => setShowAllPairs(e.target.checked)} className="accent-violet-400" />
              Show possible downward pair count N = n(n−1)/2 (for n = {maxPairCheck}: {pairRes.count} lines)
            </label>
          </div>

          {trans.valid ? (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 font-mono text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Process:</span>
                <span className="text-amber-300 font-bold uppercase">
                  {trans.direction === 'emission'
                    ? `Emission (${ni} → ${nf}) · ${trans.series.name}`
                    : trans.direction === 'absorption'
                    ? `Absorption (${ni} → ${nf}) · ${trans.series.name}`
                    : `Ionization / Series Limit (n=${nf} → ∞)`}
                </span>
              </div>
              {initState.valid && finalState.valid && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Atom ΔE = E_f − E_i:</span>
                  <span className={trans.deltaEAtomEv >= 0 ? 'text-amber-300' : 'text-emerald-300'}>
                    {trans.deltaEAtomEv >= 0 ? '+' : ''}
                    {trans.deltaEAtomEv.toFixed(3)} eV
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-400">Photon Energy |ΔE|:</span>
                <span className="text-white font-bold">{trans.photonEnergyEv.toFixed(3)} eV</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Wavelength λ:</span>
                <span className="text-cyan-300 font-bold">{trans.wavelengthNm.toFixed(2)} nm ({trans.visibleColor.label})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Frequency ν:</span>
                <span className="text-slate-300">{formatSci(trans.frequencyHz, 4)} Hz</span>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-200">
              {trans.error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
