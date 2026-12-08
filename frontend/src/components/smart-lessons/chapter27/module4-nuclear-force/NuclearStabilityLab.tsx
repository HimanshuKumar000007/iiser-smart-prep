import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { ShieldAlert, Sliders, Layers, Info, CheckCircle, Compass, Zap } from 'lucide-react';

export const NuclearStabilityLab: React.FC = () => {
  const [labMode, setLabMode] = useState<'segre_chart' | 'potential_well'>('segre_chart');
  const [nucleonSeparationFm, setNucleonSeparationFm] = useState<number>(0.9);
  const [selectedZone, setSelectedZone] = useState<'valley' | 'beta_minus' | 'beta_plus' | 'alpha'>('valley');

  // Potential well calculations for two nucleons
  // V(r) ≈ -V0 * (e^(-r/a) / (r/a)) + V_rep * e^(-r/r_c)
  // Simplified realistic phenomenological Yukawa-type model
  const r = nucleonSeparationFm;
  let potMev = 0;
  let forceDirection = 'Equilibrium Balance (Zero Force)';
  let forceColor = 'text-emerald-400';

  if (r < 0.6) {
    potMev = 300 * Math.exp(-(r - 0.3) / 0.1);
    forceDirection = 'Extremely Repulsive Hard Core (Prevents Collapse!)';
    forceColor = 'text-rose-400';
  } else if (r <= 1.4) {
    // Attractive well dipping to ~ -45 to -60 MeV
    potMev = -50 * Math.sin(((r - 0.6) / 0.8) * Math.PI);
    if (Math.abs(r - 0.9) < 0.05) {
      forceDirection = 'Equilibrium Separation (r ≈ 0.8–0.9 fm, Minimum PE)';
      forceColor = 'text-emerald-400';
    } else if (r < 0.9) {
      forceDirection = 'Repulsive Net Force pushing toward r_0';
      forceColor = 'text-amber-400';
    } else {
      forceDirection = 'Strongly Attractive Force pulling nucleons together';
      forceColor = 'text-sky-400';
    }
  } else if (r <= 2.5) {
    potMev = -50 * Math.exp(-(r - 1.4) / 0.4);
    forceDirection = 'Weakening Attractive Force (Decaying Range)';
    forceColor = 'text-indigo-300';
  } else {
    potMev = 0;
    forceDirection = 'Zero Strong Force (Beyond Nuclear Interaction Range)';
    forceColor = 'text-slate-400';
  }

  // Coulomb repulsion between two protons at distance r:
  // F_c = e^2 / (4*pi*eps0 * r^2) = (1.44 MeV*fm) / r^2
  const coulombRepulsionMevFm = (1.43996 / (r * r)).toFixed(2);

  return (
    <div className="rounded-2xl border border-sky-500/30 bg-[#080C1F] p-5 sm:p-6 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-sky-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-400 uppercase">
              Simulation 27.04
            </span>
            <span className="text-xs font-semibold text-slate-300">
              Interactive Nuclear Stability &amp; Potential Well Explorer
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1">
            Nuclear Force Dynamics &amp; The Segrè Stability Chart
          </h3>
        </div>

        {/* Mode Toggle Buttons */}
        <div className="flex rounded-lg bg-slate-900 border border-slate-800 p-1 self-start sm:self-auto font-mono text-xs">
          <button
            onClick={() => setLabMode('segre_chart')}
            className={`px-3 py-1 rounded-md transition cursor-pointer ${
              labMode === 'segre_chart' ? 'bg-sky-500 text-white shadow font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            N–Z Segrè Chart
          </button>
          <button
            onClick={() => setLabMode('potential_well')}
            className={`px-3 py-1 rounded-md transition cursor-pointer ${
              labMode === 'potential_well' ? 'bg-sky-500 text-white shadow font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Potential Well V(r)
          </button>
        </div>
      </div>

      {labMode === 'segre_chart' ? (
        /* ── SEGRÈ CHART VIEW ── */
        <div className="space-y-6">
          {/* Zone Selector Buttons */}
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <button
              onClick={() => setSelectedZone('valley')}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                selectedZone === 'valley'
                  ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              Valley of Stability (Stable Nuclides)
            </button>
            <button
              onClick={() => setSelectedZone('beta_minus')}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                selectedZone === 'beta_minus'
                  ? 'bg-sky-500/20 border-sky-500/60 text-sky-300 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              Neutron-Rich (β⁻ Decay Zone)
            </button>
            <button
              onClick={() => setSelectedZone('beta_plus')}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                selectedZone === 'beta_plus'
                  ? 'bg-rose-500/20 border-rose-500/60 text-rose-300 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              Proton-Rich (β⁺ / EC Decay Zone)
            </button>
            <button
              onClick={() => setSelectedZone('alpha')}
              className={`px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                selectedZone === 'alpha'
                  ? 'bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              Superheavy (Alpha Decay Zone)
            </button>
          </div>

          {/* SVG Segrè Chart */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 overflow-x-auto">
            <div className="min-w-[540px]">
              <svg viewBox="0 0 600 280" className="w-full h-auto select-none">
                {/* Axes */}
                <line x1="50" y1="240" x2="570" y2="240" stroke="#475569" strokeWidth="1.5" />
                <line x1="50" y1="20" x2="50" y2="240" stroke="#475569" strokeWidth="1.5" />

                {/* Grid Lines */}
                {[20, 40, 60, 80].map((zVal) => {
                  const x = 50 + (zVal / 90) * 500;
                  return (
                    <g key={`x-grid-${zVal}`}>
                      <line x1={x} y1="20" x2={x} y2="240" stroke="#1e293b" strokeDasharray="3 3" />
                      <text x={x} y="255" fill="#64748b" fontSize="10" fontFamily="monospace" textAnchor="middle">
                        Z={zVal}
                      </text>
                    </g>
                  );
                })}

                {[20, 50, 80, 110, 140].map((nVal) => {
                  const y = 240 - (nVal / 150) * 210;
                  return (
                    <g key={`y-grid-${nVal}`}>
                      <line x1="50" y1={y} x2="570" y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                      <text x="42" y={y + 4} fill="#64748b" fontSize="10" fontFamily="monospace" textAnchor="end">
                        N={nVal}
                      </text>
                    </g>
                  );
                })}

                {/* Diagonal N = Z Line */}
                <line
                  x1="50"
                  y1="240"
                  x2={50 + (90 / 90) * 500}
                  y2={240 - (90 / 150) * 210}
                  stroke="#64748b"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text x="490" y="125" fill="#64748b" fontSize="10" fontFamily="monospace">
                  N = Z line
                </text>

                {/* Stability Valley Band (Curving upwards above N=Z) */}
                <path
                  d="M 50 240 Q 200 170 320 100 T 510 35"
                  fill="none"
                  stroke={selectedZone === 'valley' ? '#10b981' : '#059669'}
                  strokeWidth={selectedZone === 'valley' ? '8' : '5'}
                  strokeLinecap="round"
                />

                {/* Zones Indicators */}
                {/* Beta-minus Zone (Above Valley) */}
                <path
                  d="M 120 140 Q 240 70 380 30"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="3"
                  strokeDasharray="5 3"
                  opacity={selectedZone === 'beta_minus' ? 1 : 0.4}
                />
                <text x="210" y="70" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  &larr; β⁻ Decay: n &rarr; p + e⁻ + ν̄_e
                </text>

                {/* Beta-plus Zone (Below Valley) */}
                <path
                  d="M 170 215 Q 310 155 460 95"
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="3"
                  strokeDasharray="5 3"
                  opacity={selectedZone === 'beta_plus' ? 1 : 0.4}
                />
                <text x="320" y="170" fill="#f43f5e" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  &larr; β⁺ / EC Decay: p &rarr; n + e⁺ + ν_e
                </text>

                {/* Alpha Zone (Top Right Z > 82) */}
                <circle
                  cx={50 + (86 / 90) * 500}
                  cy={240 - (134 / 150) * 210}
                  r={selectedZone === 'alpha' ? 24 : 16}
                  fill="#f59e0b"
                  fillOpacity="0.25"
                  stroke="#f59e0b"
                  strokeWidth="2"
                />
                <text x="460" y="45" fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  &alpha; Decay (Z &gt; 82)
                </text>

                {/* Benchmark Points on the Valley */}
                {/* He-4 (Z=2, N=2) */}
                <circle cx={50 + (2 / 90) * 500} cy={240 - (2 / 150) * 210} r="3" fill="#ffffff" />
                {/* Fe-56 (Z=26, N=30) */}
                <circle cx={50 + (26 / 90) * 500} cy={240 - (30 / 150) * 210} r="4" fill="#fbbf24" />
                <text x={50 + (26 / 90) * 500 + 8} y={240 - (30 / 150) * 210 + 3} fill="#fbbf24" fontSize="9" fontFamily="monospace">
                  ⁵⁶Fe (N/Z=1.15)
                </text>

                {/* Pb-208 (Z=82, N=126) */}
                <circle cx={50 + (82 / 90) * 500} cy={240 - (126 / 150) * 210} r="4" fill="#38bdf8" />
                <text x={50 + (82 / 90) * 500 - 90} y={240 - (126 / 150) * 210 + 3} fill="#38bdf8" fontSize="9" fontFamily="monospace">
                  ²⁰⁸Pb (N/Z=1.54)
                </text>

                {/* Axis Titles */}
                <text x="540" y="232" fill="#cbd5e1" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  Z &rarr;
                </text>
                <text x="56" y="24" fill="#cbd5e1" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  &uarr; N
                </text>
              </svg>
            </div>
          </div>

          {/* Educational Explanations for Selected Zone */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-2 text-xs">
            {selectedZone === 'valley' && (
              <div className="space-y-1.5 text-slate-300">
                <span className="font-bold text-emerald-400 block uppercase tracking-wider">
                  The Valley of Nuclear Stability
                </span>
                <p>
                  For light elements (<InlineMath math="Z \le 20" />), the stability valley hugs the line <InlineMath math="N = Z" /> because the nuclear force is symmetric between protons and neutrons, and Pauli exclusion favors filling proton and neutron quantum energy states equally. As <InlineMath math="Z" /> increases, long-range Coulomb repulsion grows as <InlineMath math="\sim Z^2" />, requiring extra neutrons to dilute the electrostatic repulsion and supply additional strong binding. At Lead (<InlineMath math="{}^{208}_{82}\text{Pb}" />), stability requires <InlineMath math="N/Z \approx 1.54" />!
                </p>
              </div>
            )}
            {selectedZone === 'beta_minus' && (
              <div className="space-y-1.5 text-slate-300">
                <span className="font-bold text-sky-400 block uppercase tracking-wider">
                  Neutron-Rich Nuclides: Beta-Minus (<InlineMath math="\beta^-" />) Decay
                </span>
                <p>
                  Nuclides positioned above the stability valley have an excess of neutrons (<InlineMath math="N/Z" /> too large). To reach stability, a neutron spontaneously converts into a proton via the weak interaction:
                  <BlockMath math="n \longrightarrow p + e^- + \bar{\nu}_e" />
                  This decreases <InlineMath math="N" /> by 1 and increases <InlineMath math="Z" /> by 1, stepping the daughter nuclide down and right directly toward the valley of stability!
                </p>
              </div>
            )}
            {selectedZone === 'beta_plus' && (
              <div className="space-y-1.5 text-slate-300">
                <span className="font-bold text-rose-400 block uppercase tracking-wider">
                  Proton-Rich Nuclides: Positron (<InlineMath math="\beta^+" />) / Electron Capture
                </span>
                <p>
                  Nuclides located below the stability valley have too many protons (<InlineMath math="Z" /> too large for the number of neutrons). To reduce Coulomb repulsion, a proton converts into a neutron:
                  <BlockMath math="p \longrightarrow n + e^+ + \nu_e \quad (\text{or } p + e^- \to n + \nu_e)" />
                  This decreases <InlineMath math="Z" /> by 1 and increases <InlineMath math="N" /> by 1, shifting the nuclide up and left toward the stability line!
                </p>
              </div>
            )}
            {selectedZone === 'alpha' && (
              <div className="space-y-1.5 text-slate-300">
                <span className="font-bold text-amber-400 block uppercase tracking-wider">
                  Superheavy Nuclides (<InlineMath math="Z > 82" />): Alpha Decay
                </span>
                <p>
                  No completely stable nuclei exist beyond Bismuth (<InlineMath math="Z = 83" />). For massive nuclei, Coulomb repulsion is so overwhelming that shedding individual nucleons is energetically less favorable than ejecting an ultra-tightly bound Helium-4 cluster (Alpha particle, <InlineMath math="{}^4_2\text{He}" />), reducing both <InlineMath math="Z" /> and <InlineMath math="N" /> by 2 simultaneously.
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ── POTENTIAL WELL VIEW ── */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-5 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            {/* Separation Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-sky-400 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block shadow-sm shadow-sky-400" />
                  Nucleon Separation Distance (r):
                </span>
                <span className="font-mono font-extrabold text-white text-sm bg-sky-950/40 px-2 py-0.5 rounded border border-sky-500/30">
                  r = {nucleonSeparationFm.toFixed(2)} fm
                </span>
              </div>
              <input
                type="range"
                min="0.3"
                max="3.5"
                step="0.05"
                value={nucleonSeparationFm}
                onChange={(e) => setNucleonSeparationFm(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>r &lt; 0.5 fm (Hard Core)</span>
                <span>r ≈ 0.8 fm (Well Min)</span>
                <span>r &gt; 2.5 fm (Zero)</span>
              </div>
            </div>

            {/* Force & Energy Readouts */}
            <div className="space-y-2 pt-2 border-t border-slate-800 text-xs font-mono">
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span className="text-slate-400">Strong Potential Energy:</span>
                <span className={`font-bold ${potMev < 0 ? 'text-sky-300' : 'text-rose-400'}`}>
                  {potMev.toFixed(1)} MeV
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span className="text-slate-400">Coulomb Repulsion (p-p):</span>
                <span className="font-bold text-amber-300">
                  +{coulombRepulsionMevFm} MeV·fm
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-400 block uppercase">Net Interaction State:</span>
                <span className={`font-extrabold text-xs block ${forceColor}`}>
                  {forceDirection}
                </span>
              </div>
            </div>
          </div>

          {/* SVG Potential Well Chart */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <svg viewBox="0 0 400 240" className="w-full h-auto select-none">
              {/* Reference Axes */}
              <line x1="40" y1="120" x2="380" y2="120" stroke="#475569" strokeWidth="1.5" />
              <line x1="60" y1="20" x2="60" y2="230" stroke="#475569" strokeWidth="1.5" />

              <text x="375" y="115" fill="#64748b" fontSize="9" fontFamily="monospace">
                r (fm) &rarr;
              </text>
              <text x="65" y="25" fill="#64748b" fontSize="9" fontFamily="monospace">
                &uarr; V(r) (MeV)
              </text>

              {/* Zero PE marker */}
              <text x="45" y="123" fill="#64748b" fontSize="9" fontFamily="monospace" textAnchor="end">
                0
              </text>

              {/* Potential Well Curve */}
              {/* Repulsive asymptote at r < 0.6 fm, dip to -50 MeV at r ≈ 0.9 fm, flattening at r > 2.5 fm */}
              <path
                d="M 65 30 Q 75 160 120 200 T 220 125 T 380 120"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />

              {/* Minimum well label */}
              <line x1="120" y1="120" x2="120" y2="200" stroke="#f59e0b" strokeDasharray="2 2" />
              <text x="120" y="215" fill="#f59e0b" fontSize="8" fontFamily="monospace" textAnchor="middle">
                r₀ ≈ 0.8–0.9 fm
              </text>

              {/* Cursor Point */}
              {(() => {
                // Map slider r (0.3 to 3.5) to SVG coordinates
                const curX = 60 + ((r - 0.3) / 3.2) * 310;
                // Simplified mapping of y based on potMev (-50 to +100)
                const curY = 120 - (potMev / 100) * 80;
                return (
                  <g>
                    <circle cx={curX} cy={curY} r="6" fill="#fbbf24" stroke="#ffffff" strokeWidth="2" />
                    <text x={curX} y={curY - 10} fill="#fbbf24" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                      {r.toFixed(2)} fm
                    </text>
                  </g>
                );
              })()}
            </svg>
            <span className="text-[10px] font-mono text-slate-400 mt-2 text-center">
              Inter-nucleon Potential: Repulsive core (<InlineMath math="r < 0.7\text{ fm}" />), Attractive well (<InlineMath math="r \approx 0.8\text{ fm}" />), Cutoff (<InlineMath math="r > 2\text{ fm}" />).
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
export default NuclearStabilityLab;
