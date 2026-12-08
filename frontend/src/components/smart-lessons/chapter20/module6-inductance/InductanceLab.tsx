import React, { useState } from 'react';
import { Compass, Layers, Zap, Flame, Activity, RefreshCw } from 'lucide-react';
import { InlineMath } from '../MathView';

export const InductanceLab: React.FC = () => {
  // Modes: 'self' | 'mutual' | 'rl-transient'
  const [labMode, setLabMode] = useState<'self' | 'mutual' | 'rl-transient'>('self');

  // Controls for Self-Inductance
  const [turnsN, setTurnsN] = useState<number>(600);
  const [solLength, setSolLength] = useState<number>(0.5); // meters
  const [solRadius, setSolRadius] = useState<number>(0.03); // meters
  const [coreMaterial, setCoreMaterial] = useState<'air' | 'iron' | 'ferrite'>('air');
  const [currentI, setCurrentI] = useState<number>(3.0); // Amperes

  // Controls for Mutual Inductance
  const [couplingK, setCouplingK] = useState<number>(0.85); // 0 to 1
  const [turnsN2, setTurnsN2] = useState<number>(400);

  // Controls for RL Transient
  const [rlVoltage, setRlVoltage] = useState<number>(24); // Volts
  const [rlResistance, setRlResistance] = useState<number>(8.0); // Ohms
  const [transientTime, setTransientTime] = useState<number>(0.05); // seconds

  // Relative permeability
  const mu_r = coreMaterial === 'air' ? 1.0 : coreMaterial === 'ferrite' ? 650.0 : 1800.0;
  const mu_0 = 4 * Math.PI * 1e-7;

  // Self Inductance Calculation
  const area = Math.PI * Math.pow(solRadius, 2);
  const selfL = (mu_0 * mu_r * Math.pow(turnsN, 2) * area) / solLength; // Henries
  const bInternal = (mu_0 * mu_r * turnsN * currentI) / solLength; // Tesla
  const storedEnergy = 0.5 * selfL * Math.pow(currentI, 2); // Joules
  const energyDensity = Math.pow(bInternal, 2) / (2 * mu_0 * mu_r); // J/m^3

  // Mutual Inductance Calculation
  const selfL2 = (mu_0 * mu_r * Math.pow(turnsN2, 2) * area) / solLength;
  const mutualM = couplingK * Math.sqrt(selfL * selfL2);

  // RL Transient Calculation
  const tau = selfL / rlResistance; // seconds
  const iSteady = rlVoltage / rlResistance;
  const iTransient = iSteady * (1 - Math.exp(-transientTime / tau));
  const vInductor = rlVoltage * Math.exp(-transientTime / tau);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 shadow-xl my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
            <Layers className="w-4 h-4 text-amber-400" />
            <span>Interactive Inductance Suite • L, M, and Transients</span>
          </div>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Inductor, Mutual Coupling &amp; RL Transient Simulator
          </h3>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setLabMode('self')}
            className={`px-2.5 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              labMode === 'self' ? 'bg-amber-500 text-black shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Self-Inductance (L)
          </button>
          <button
            onClick={() => setLabMode('mutual')}
            className={`px-2.5 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              labMode === 'mutual' ? 'bg-amber-500 text-black shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Mutual Coupling (M)
          </button>
          <button
            onClick={() => setLabMode('rl-transient')}
            className={`px-2.5 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              labMode === 'rl-transient' ? 'bg-amber-500 text-black shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            RL Circuit Transient
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG / Graph Display */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[300px] relative select-none">
          {labMode === 'self' ? (
            /* Solenoid SVG */
            <svg viewBox="-140 -80 280 160" className="w-full h-auto max-h-[250px]">
              {/* Core Cylinder */}
              <rect
                x="-100"
                y="-30"
                width="200"
                height="60"
                rx="6"
                fill={coreMaterial === 'air' ? '#0f172a' : coreMaterial === 'ferrite' ? '#334155' : '#475569'}
                stroke="#64748b"
                strokeWidth="1.5"
                strokeDasharray={coreMaterial === 'air' ? '4 4' : 'none'}
              />
              <text x="0" y="4" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="sans-serif">
                {coreMaterial === 'air' ? 'Air Core (μ_r = 1)' : coreMaterial === 'ferrite' ? 'Ferrite Core (μ_r = 650)' : 'Soft Iron Core (μ_r = 1800)'}
              </text>

              {/* Solenoid Turns */}
              {[-80, -60, -40, -20, 0, 20, 40, 60, 80].map((x, idx) => (
                <g key={idx}>
                  <ellipse cx={x} cy="0" rx="6" ry="38" fill="none" stroke="#f97316" strokeWidth="3" />
                  <ellipse cx={x} cy="0" rx="3" ry="36" fill="none" stroke="#fdba74" strokeWidth="1" strokeOpacity="0.4" />
                </g>
              ))}

              {/* Magnetic Field Vector inside Solenoid */}
              <line x1="-70" y1="0" x2="70" y2="0" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="3 3" />
              <polygon points="70,0 62,-4 62,4" fill="#38bdf8" />
              <text x="0" y="-12" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">
                Internal Field B = {bInternal > 0.01 ? bInternal.toFixed(3) : (bInternal * 1000).toFixed(2) + ' m'}T
              </text>

              {/* Dimension Labels */}
              <text x="0" y="52" fill="#cbd5e1" fontSize="9" textAnchor="middle" fontFamily="monospace">
                ℓ = {solLength}m, r = {(solRadius * 100).toFixed(1)}cm, N = {turnsN} turns
              </text>
            </svg>
          ) : labMode === 'mutual' ? (
            /* Coaxial Solenoids SVG */
            <svg viewBox="-140 -80 280 160" className="w-full h-auto max-h-[250px]">
              {/* Outer Solenoid (Coil 2) */}
              <rect x="-95" y="-45" width="190" height="90" rx="4" fill="#1e293b" fillOpacity="0.3" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 4" />
              <text x="0" y="-52" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">
                Outer Secondary Coil: N₂ = {turnsN2} turns (L₂ = {(selfL2 * 1000).toFixed(2)} mH)
              </text>

              {/* Inner Solenoid (Coil 1) */}
              <rect x="-85" y="-25" width="170" height="50" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
              <text x="0" y="4" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">
                Inner Primary Coil: N₁ = {turnsN} turns (L₁ = {(selfL * 1000).toFixed(2)} mH)
              </text>

              {/* Coupling Flux Arcs */}
              <path d="M -70 -25 C -70 -60, 70 -60, 70 -25" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="3 3" />
              <text x="0" y="-32" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle">
                Mutual Coupling: k = {couplingK.toFixed(2)}
              </text>
            </svg>
          ) : (
            /* RL Circuit Transient Graph */
            <div className="w-full h-full p-2 flex flex-col justify-between">
              <div className="flex justify-between text-xs font-mono text-slate-300">
                <span>Current Growth: <InlineMath math="I(t) = I_0(1 - e^{-t/\tau})" /></span>
                <span className="text-amber-400 font-bold">τ = {(tau * 1000).toFixed(2)} ms</span>
              </div>
              <svg viewBox="0 0 240 100" className="w-full h-auto bg-slate-900/60 rounded-lg border border-slate-850">
                {/* Axes */}
                <line x1="25" y1="85" x2="230" y2="85" stroke="#475569" strokeWidth="1.5" />
                <line x1="25" y1="10" x2="25" y2="85" stroke="#475569" strokeWidth="1.5" />
                {/* Steady state dotted line */}
                <line x1="25" y1="25" x2="230" y2="25" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
                <text x="232" y="28" fill="#64748b" fontSize="8" fontFamily="monospace">I_max</text>
                {/* Exponential Growth Curve */}
                <path
                  d={Array.from({ length: 41 }).map((_, i) => {
                    const t = (i / 40) * (5 * tau);
                    const cur = iSteady * (1 - Math.exp(-t / tau));
                    const x = 25 + (i / 40) * 190;
                    const y = 85 - (cur / iSteady) * 60;
                    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                />
                {/* Cursor at current time */}
                <circle
                  cx={Math.min(215, 25 + (transientTime / (5 * tau)) * 190)}
                  cy={85 - (iTransient / iSteady) * 60}
                  r="4"
                  fill="#f59e0b"
                />
              </svg>
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>t = 0 (I = 0)</span>
                <span>t = τ (63.2% I_0)</span>
                <span>t = 3τ (95.0%)</span>
                <span>t = 5τ (99.3%)</span>
              </div>
            </div>
          )}

          {/* Quick HUD */}
          <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[11px] font-mono bg-slate-900/90 px-3 py-1 rounded border border-slate-800">
            <span className="text-slate-300">
              {labMode === 'self'
                ? `Inductance L = ${(selfL * 1000).toFixed(2)} mH`
                : labMode === 'mutual'
                ? `Mutual Inductance M = ${(mutualM * 1000).toFixed(2)} mH`
                : `Instantaneous Current I = ${iTransient.toFixed(3)} A`}
            </span>
            <span className="text-emerald-400 font-semibold">
              {labMode === 'self'
                ? `Stored Energy = ${(storedEnergy * 1000).toFixed(3)} mJ`
                : labMode === 'mutual'
                ? `Coupling Factor k = ${couplingK.toFixed(2)}`
                : `Inductor Voltage = ${vInductor.toFixed(2)} V`}
            </span>
          </div>
        </div>

        {/* Dashboard Readouts */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block mb-1">
              {labMode === 'self'
                ? 'Self-Inductance & Field Metrics'
                : labMode === 'mutual'
                ? 'Mutual Inductive Coupling Metrics'
                : 'RL Transient Exact Metrics'}
            </span>

            {labMode === 'self' && (
              <>
                <div className="flex items-center justify-between py-1 border-b border-slate-850">
                  <span className="text-slate-400">Self-Inductance (<InlineMath math="L" />):</span>
                  <span className="font-mono text-amber-300 font-bold">
                    {(selfL * 1000).toFixed(3)} mH
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-850">
                  <span className="text-slate-400">Internal Magnetic Field (<InlineMath math="B" />):</span>
                  <span className="font-mono text-cyan-300 font-bold">
                    {bInternal > 0.01 ? bInternal.toFixed(4) + ' T' : (bInternal * 1000).toFixed(2) + ' mT'}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-850">
                  <span className="text-slate-400">Stored Magnetic Energy (<InlineMath math="U_B = \frac{1}{2}LI^2" />):</span>
                  <span className="font-mono text-emerald-400 font-bold">
                    {(storedEnergy * 1000).toFixed(3)} mJ
                  </span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-400">Magnetic Energy Density (<InlineMath math="u_B" />):</span>
                  <span className="font-mono text-slate-300 font-bold">
                    {energyDensity.toFixed(2)} J/m³
                  </span>
                </div>
              </>
            )}

            {labMode === 'mutual' && (
              <>
                <div className="flex items-center justify-between py-1 border-b border-slate-850">
                  <span className="text-slate-400">Primary Inductance (<InlineMath math="L_1" />):</span>
                  <span className="font-mono text-amber-300 font-bold">{(selfL * 1000).toFixed(2)} mH</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-850">
                  <span className="text-slate-400">Secondary Inductance (<InlineMath math="L_2" />):</span>
                  <span className="font-mono text-amber-300 font-bold">{(selfL2 * 1000).toFixed(2)} mH</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-850">
                  <span className="text-slate-400">Mutual Inductance (<InlineMath math="M = k\sqrt{L_1 L_2}" />):</span>
                  <span className="font-mono text-emerald-400 font-bold text-sm">{(mutualM * 1000).toFixed(3)} mH</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-400">Secondary Back-EMF at dI₁/dt = 100 A/s:</span>
                  <span className="font-mono text-cyan-300 font-bold">{(mutualM * 100).toFixed(2)} V</span>
                </div>
              </>
            )}

            {labMode === 'rl-transient' && (
              <>
                <div className="flex items-center justify-between py-1 border-b border-slate-850">
                  <span className="text-slate-400">RL Time Constant (<InlineMath math="\tau = L/R" />):</span>
                  <span className="font-mono text-amber-400 font-bold">{(tau * 1000).toFixed(2)} ms</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-850">
                  <span className="text-slate-400">Steady-State Current (<InlineMath math="I_0 = V/R" />):</span>
                  <span className="font-mono text-cyan-300 font-bold">{iSteady.toFixed(2)} A</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-850">
                  <span className="text-slate-400">Current at time t (<InlineMath math="I(t)" />):</span>
                  <span className="font-mono text-emerald-400 font-bold">{iTransient.toFixed(3)} A</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-400">Back-EMF Across Inductor (<InlineMath math="V_L(t)" />):</span>
                  <span className="font-mono text-rose-400 font-bold">{vInductor.toFixed(2)} V</span>
                </div>
              </>
            )}
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1">
            <span className="font-bold text-amber-400 block font-mono text-[11px] uppercase">
              IISER IAT High-Yield Principle:
            </span>
            <p className="text-[11.5px] text-slate-400 leading-relaxed">
              {labMode === 'self' && 'Notice that inductance scales with N²! Doubling the turns on the same core increases the self-inductance four-fold.'}
              {labMode === 'mutual' && 'The mutual inductance of coaxial coils is strictly dictated by the cross-sectional area of the INNER coil, where the flux is confined!'}
              {labMode === 'rl-transient' && 'At t = 0, the inductor acts as an OPEN CIRCUIT (infinite opposition). At t → ∞, the inductor behaves as a ZERO-RESISTANCE SHORT-CIRCUIT wire!'}
            </p>
          </div>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {labMode === 'self' ? (
          <>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Turns (<InlineMath math="N" />):</span>
                <span className="font-mono text-amber-400 font-bold">{turnsN} turns</span>
              </div>
              <input
                type="range"
                min="100"
                max="1500"
                step="50"
                value={turnsN}
                onChange={(e) => setTurnsN(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Current (<InlineMath math="I" />):</span>
                <span className="font-mono text-cyan-300 font-bold">{currentI.toFixed(1)} A</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="10.0"
                step="0.5"
                value={currentI}
                onChange={(e) => setCurrentI(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Solenoid Length (<InlineMath math="\ell" />):</span>
                <span className="font-mono text-emerald-300 font-bold">{solLength.toFixed(2)} m</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="1.0"
                step="0.05"
                value={solLength}
                onChange={(e) => setSolLength(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <span className="text-xs text-slate-400 block">Core Material:</span>
              <select
                value={coreMaterial}
                onChange={(e) => setCoreMaterial(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 text-xs text-amber-300 font-semibold rounded-lg p-2 cursor-pointer"
              >
                <option value="air">Air Core (μ_r = 1)</option>
                <option value="ferrite">Ferrite Core (μ_r = 650)</option>
                <option value="iron">Soft Iron (μ_r = 1800)</option>
              </select>
            </div>
          </>
        ) : labMode === 'mutual' ? (
          <>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Primary Turns (<InlineMath math="N_1" />):</span>
                <span className="font-mono text-amber-400 font-bold">{turnsN}</span>
              </div>
              <input
                type="range"
                min="100"
                max="1200"
                step="50"
                value={turnsN}
                onChange={(e) => setTurnsN(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Secondary Turns (<InlineMath math="N_2" />):</span>
                <span className="font-mono text-amber-400 font-bold">{turnsN2}</span>
              </div>
              <input
                type="range"
                min="100"
                max="1200"
                step="50"
                value={turnsN2}
                onChange={(e) => setTurnsN2(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Coupling Coefficient (<InlineMath math="k" />):</span>
                <span className="font-mono text-emerald-300 font-bold">{couplingK.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={couplingK}
                onChange={(e) => setCouplingK(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </>
        ) : (
          <>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">DC Voltage (<InlineMath math="V_0" />):</span>
                <span className="font-mono text-amber-400 font-bold">{rlVoltage} V</span>
              </div>
              <input
                type="range"
                min="6"
                max="48"
                step="6"
                value={rlVoltage}
                onChange={(e) => setRlVoltage(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Resistance (<InlineMath math="R" />):</span>
                <span className="font-mono text-cyan-300 font-bold">{rlResistance.toFixed(1)} Ω</span>
              </div>
              <input
                type="range"
                min="2.0"
                max="20.0"
                step="1.0"
                value={rlResistance}
                onChange={(e) => setRlResistance(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Time Scrubber (<InlineMath math="t" />):</span>
                <span className="font-mono text-emerald-300 font-bold">{(transientTime * 1000).toFixed(1)} ms</span>
              </div>
              <input
                type="range"
                min="0.001"
                max={Math.max(0.1, 5 * tau)}
                step="0.001"
                value={transientTime}
                onChange={(e) => setTransientTime(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
