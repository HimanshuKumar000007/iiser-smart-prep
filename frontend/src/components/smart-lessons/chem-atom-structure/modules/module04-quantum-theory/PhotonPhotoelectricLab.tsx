import React, { useState } from 'react';
import { Sun, RotateCcw } from 'lucide-react';
import {
  ATOM_CONSTANTS,
  computePhotoelectricEffect,
  formatSci,
  visibleWavelengthToColor,
} from '../../atomEngine';

const METALS = [
  { name: 'Cesium (Cs)', phiEv: 2.14 },
  { name: 'Potassium (K)', phiEv: 2.30 },
  { name: 'Sodium (Na)', phiEv: 2.75 },
  { name: 'Zinc (Zn)', phiEv: 4.30 },
  { name: 'Platinum (Pt)', phiEv: 5.65 },
  { name: 'Model Metal (2.0 eV)', phiEv: 2.0 },
];

export const PhotonPhotoelectricLab: React.FC = () => {
  const [wavelengthNm, setWavelengthNm] = useState(400);
  const [metalIdx, setMetalIdx] = useState(5); // 2.00 eV example default
  const [intensityPct, setIntensityPct] = useState(70);
  const [appliedVoltageV, setAppliedVoltageV] = useState(0);

  const metal = METALS[metalIdx];
  const pe = computePhotoelectricEffect({
    wavelengthNm,
    workFunctionEv: metal.phiEv,
  });

  const vis = visibleWavelengthToColor(wavelengthNm);
  const beamColor = vis.hex ?? (wavelengthNm < 380 ? '#a855f7' : '#ef4444');
  const freq14 = pe.valid ? pe.incidentFreqHz / 1e14 : 0;
  const nu0_14 = pe.valid ? pe.thresholdFreqHz / 1e14 : 0;

  // Qualitative collector photocurrent model when emitted
  const collectorRatio = !pe.valid || !pe.emitted || pe.stoppingPotentialV === null
    ? 0
    : appliedVoltageV <= -pe.stoppingPotentialV
    ? 0
    : Math.min(1, Math.max(0, (appliedVoltageV + pe.stoppingPotentialV) / (pe.stoppingPotentialV + 1.2)));
  const relCurrent = Number(((intensityPct / 100) * collectorRatio).toFixed(2));

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sun className="w-4 h-4" />
            Interactive Lab 04 · Photon Energy &amp; Photoelectric Effect Laboratory
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect threshold frequency ν₀ = φ/h, Einstein’s equation K_max = hν − φ, and the linear K_max vs ν graph (slope = h).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setWavelengthNm(400);
            setMetalIdx(5);
            setIntensityPct(70);
            setAppliedVoltageV(0);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-4">
          {/* Photoelectric Tube Apparatus */}
          <div className="rounded-xl border border-white/10 bg-[#050914] p-3">
            <svg viewBox="0 0 460 155" className="w-full h-auto block" role="img" aria-label="Photoelectric emission cell diagram">
              <rect x="30" y="25" width="400" height="105" rx="35" fill="rgba(14,165,233,0.03)" stroke="rgba(148,163,184,0.35)" strokeWidth="1.5" />
              {/* Metal Emitter */}
              <rect x="65" y="42" width="14" height="72" rx="3" fill="#94a3b8" />
              <text x="72" y="128" fill="#cbd5e1" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Metal (φ={metal.phiEv} eV)</text>

              {/* Collector */}
              <rect x="382" y="42" width="12" height="72" rx="3" fill="#fbbf24" />
              <text x="388" y="128" fill="#fbbf24" fontSize="8.5" textAnchor="middle" fontFamily="monospace">Collector ({appliedVoltageV >= 0 ? '+' : ''}{appliedVoltageV.toFixed(1)}V)</text>

              {/* Incident Photons */}
              {[45, 68, 92].map((yP, idx) => (
                <line key={idx} x1="185" y1={yP - 28} x2="82" y2={yP} stroke={beamColor} strokeWidth="2.2" strokeDasharray={vis.hex ? undefined : '4 3'} />
              ))}
              <text x="192" y="32" fill={beamColor} fontSize="9.5" fontFamily="monospace">
                λ = {wavelengthNm} nm ({pe.valid ? `${pe.photonEnergyEv.toFixed(2)} eV` : ''})
              </text>

              {/* Emitted Photoelectrons strictly only if hν >= φ */}
              {pe.valid && pe.emitted ? (
                <>
                  {[52, 76, 98].map((yE, idx) => (
                    <g key={idx}>
                      <line
                        x1="82"
                        y1={yE}
                        x2={collectorRatio > 0 ? 378 : 210}
                        y2={yE}
                        stroke="#22d3ee"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      <circle cx={collectorRatio > 0 ? 290 : 195} cy={yE} r="3.5" fill="#22d3ee" />
                    </g>
                  ))}
                  <text x="235" y="114" fill="#4ade80" fontSize="9" textAnchor="middle" fontFamily="monospace">
                    {collectorRatio > 0
                      ? `Photoelectrons emitted (K_max = ${pe.kMaxEv.toFixed(2)} eV)`
                      : 'Stopped by retarding voltage (I = 0)'}
                  </text>
                </>
              ) : (
                <text x="235" y="82" fill="#fb7185" fontSize="9.5" textAnchor="middle" fontFamily="monospace">
                  Below Threshold (hν &lt; φ): Zero Single-Photon Emission
                </text>
              )}
            </svg>
          </div>

          {/* K_max vs Frequency Graph */}
          <div className="rounded-xl border border-white/10 bg-[#050914] p-3">
            <div className="text-[11px] font-mono text-slate-400 mb-1">
              K_max (eV) vs Frequency ν (×10¹⁴ Hz) — Slope = h = 4.136 × 10⁻¹⁵ eV·s
            </div>
            <svg viewBox="0 0 420 155" className="w-full h-auto block">
              <line x1="42" y1="125" x2="395" y2="125" stroke="#64748b" strokeWidth="1.2" />
              <line x1="42" y1="15" x2="42" y2="125" stroke="#64748b" strokeWidth="1.2" />
              <text x="395" y="140" fill="#94a3b8" fontSize="8.5" textAnchor="end" fontFamily="monospace">ν (10¹⁴ Hz)</text>
              <text x="12" y="22" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">K_max</text>

              {/* Frequency axis 0 .. 20 * 10^14 Hz -> x 42..390; K axis 0..6 eV -> y 125..20 */}
              {(() => {
                const xOfNu = (nu14: number) => 42 + (Math.min(20, nu14) / 20) * 348;
                const yOfK = (k: number) => 125 - (Math.min(6, Math.max(0, k)) / 6) * 100;
                const x0 = xOfNu(nu0_14);
                const nuAtMax = nu0_14 + 6 / 0.41357;
                const xEnd = xOfNu(Math.min(20, nuAtMax));
                const kEnd = (Math.min(20, nuAtMax) - nu0_14) * 0.41357;
                const yEnd = yOfK(kEnd);
                const xCurr = xOfNu(freq14);
                const yCurr = yOfK(pe.valid ? pe.kMaxEv : 0);
                return (
                  <>
                    <line x1={x0} y1={125} x2={xEnd} y2={yEnd} stroke="#38bdf8" strokeWidth="2.2" />
                    <circle cx={x0} cy={125} r="3.5" fill="#fbbf24" />
                    <text x={x0} y={138} fill="#fbbf24" fontSize="8" textAnchor="middle" fontFamily="monospace">ν₀={nu0_14.toFixed(1)}</text>
                    <circle cx={xCurr} cy={yCurr} r="4.5" fill={pe.valid && pe.emitted ? '#4ade80' : '#fb7185'} />
                  </>
                );
              })()}
            </svg>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
            <div>
              <label className="block text-xs text-slate-300 mb-1">Metal Surface Work Function φ</label>
              <select
                value={metalIdx}
                onChange={(e) => setMetalIdx(Number(e.target.value))}
                className="w-full rounded-lg bg-[#050914] border border-white/15 px-3 py-1.5 text-xs text-white"
              >
                {METALS.map((m, i) => (
                  <option key={m.name} value={i}>
                    {m.name} — φ = {m.phiEv} eV
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Incident Wavelength λ</span>
                <span className="font-mono text-cyan-300">{wavelengthNm} nm</span>
              </div>
              <input
                type="range"
                min={160}
                max={850}
                step={5}
                value={wavelengthNm}
                onChange={(e) => setWavelengthNm(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Light Intensity</span>
                <span className="font-mono text-amber-300">{intensityPct}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                step={5}
                value={intensityPct}
                onChange={(e) => setIntensityPct(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Collector Potential V</span>
                <span className="font-mono text-slate-200">{appliedVoltageV.toFixed(1)} V</span>
              </div>
              <input
                type="range"
                min={-4.0}
                max={4.0}
                step={0.1}
                value={appliedVoltageV}
                onChange={(e) => setAppliedVoltageV(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
          </div>

          {pe.valid && (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 font-mono text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Photon Energy E = hν:</span>
                <span className="text-cyan-300 font-bold">{pe.photonEnergyEv.toFixed(3)} eV ({formatSci(pe.photonEnergyEv * ATOM_CONSTANTS.e, 3)} J)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Threshold λ₀ = hc/φ:</span>
                <span className="text-amber-300">{pe.thresholdWavelengthNm.toFixed(1)} nm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Max Kinetic Energy K_max:</span>
                <span className={pe.emitted ? 'text-emerald-300 font-bold' : 'text-rose-300'}>
                  {pe.emitted ? `${pe.kMaxEv.toFixed(3)} eV` : 'No emission (0 eV)'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Stopping Potential V_s:</span>
                <span className="text-white">
                  {pe.stoppingPotentialV !== null ? `${pe.stoppingPotentialV.toFixed(3)} V` : 'Not applicable (below threshold)'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Illustrative Current I_rel:</span>
                <span className="text-slate-300">{relCurrent.toFixed(2)} units</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
