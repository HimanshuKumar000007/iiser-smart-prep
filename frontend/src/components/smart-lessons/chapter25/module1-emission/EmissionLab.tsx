import React, { useState, useMemo } from 'react';
import { Play, Pause, RotateCcw, Zap, Sparkles, Flame, ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';
import { InlineMath } from '../MathView';

interface Material {
  name: string;
  symbol: string;
  workFunctionEV: number; // in eV
  color: string;
}

const MATERIALS: Material[] = [
  { name: 'Cesium', symbol: 'Cs', workFunctionEV: 2.14, color: '#06b6d4' },
  { name: 'Potassium', symbol: 'K', workFunctionEV: 2.30, color: '#3b82f6' },
  { name: 'Sodium', symbol: 'Na', workFunctionEV: 2.75, color: '#eab308' },
  { name: 'Copper', symbol: 'Cu', workFunctionEV: 4.65, color: '#f97316' },
  { name: 'Platinum', symbol: 'Pt', workFunctionEV: 5.65, color: '#a855f7' },
];

export const EmissionLab: React.FC = () => {
  const [selectedMaterial, setSelectedMaterial] = useState<Material>(MATERIALS[0]);
  const [emissionMode, setEmissionMode] = useState<'photo' | 'thermal' | 'field' | 'secondary'>('photo');

  // Photoelectric parameters
  const [wavelengthNM, setWavelengthNM] = useState<number>(450); // nm
  const [intensity, setIntensity] = useState<number>(50); // W/m^2

  // Thermionic parameters
  const [temperatureK, setTemperatureK] = useState<number>(1200); // K

  // Field emission parameters
  const [electricFieldMV, setElectricFieldMV] = useState<number>(150); // MV/m

  // Secondary emission parameters
  const [primaryEnergyEV, setPrimaryEnergyEV] = useState<number>(200); // eV

  // Physics calculations
  const photonEnergyEV = useMemo(() => {
    return 1240 / wavelengthNM;
  }, [wavelengthNM]);

  const photoKMaxEV = useMemo(() => {
    return Math.max(0, photonEnergyEV - selectedMaterial.workFunctionEV);
  }, [photonEnergyEV, selectedMaterial]);

  const isPhotoEmitting = photonEnergyEV >= selectedMaterial.workFunctionEV;

  // Thermal energy indicator
  const thermalEnergyEV = useMemo(() => {
    // k_B * T in eV: k_B = 8.617333e-5 eV/K
    return 8.617333e-5 * temperatureK;
  }, [temperatureK]);

  const isThermalEmitting = thermalEnergyEV >= selectedMaterial.workFunctionEV * 0.05 && temperatureK >= 900;

  // Field emission tunneling indicator (barrier thinness ~ phi / (e * E))
  const isFieldEmitting = electricFieldMV >= 250;

  // Secondary yield indicator
  const secondaryYield = useMemo(() => {
    if (primaryEnergyEV < selectedMaterial.workFunctionEV * 10) return 0.2;
    return Math.min(3.5, (primaryEnergyEV / 150) * (3.0 / selectedMaterial.workFunctionEV));
  }, [primaryEnergyEV, selectedMaterial]);

  const handleReset = () => {
    setSelectedMaterial(MATERIALS[0]);
    setWavelengthNM(450);
    setIntensity(50);
    setTemperatureK(1200);
    setElectricFieldMV(150);
    setPrimaryEnergyEV(200);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#070b19] p-5 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20">
              Simulation 25.01
            </span>
            <span className="text-xs text-white/50 font-mono">Quantum Surface Dynamics</span>
          </div>
          <h4 className="text-lg font-bold text-white mt-1">Electron Emission Mechanisms Laboratory</h4>
        </div>

        {/* Mode Selector */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            onClick={() => setEmissionMode('photo')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              emissionMode === 'photo'
                ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            Photoelectric
          </button>
          <button
            onClick={() => setEmissionMode('thermal')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              emissionMode === 'thermal'
                ? 'bg-rose-500 text-black shadow-lg shadow-rose-500/30'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            Thermionic
          </button>
          <button
            onClick={() => setEmissionMode('field')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              emissionMode === 'field'
                ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/30'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            Field Emission
          </button>
          <button
            onClick={() => setEmissionMode('secondary')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              emissionMode === 'secondary'
                ? 'bg-purple-500 text-black shadow-lg shadow-purple-500/30'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            Secondary
          </button>
        </div>
      </div>

      {/* Material Selector Row */}
      <div className="space-y-2">
        <label className="text-xs font-mono text-white/60 uppercase tracking-wider block">
          Cathode Metal Target (<InlineMath math="\phi" /> Work Function)
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {MATERIALS.map((mat) => (
            <button
              key={mat.symbol}
              onClick={() => setSelectedMaterial(mat)}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                selectedMaterial.symbol === mat.symbol
                  ? 'border-cyan-400 bg-cyan-500/10 shadow-md shadow-cyan-500/20'
                  : 'border-white/10 bg-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-bold text-sm text-white">{mat.name}</span>
                <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-black/40 text-cyan-300">
                  {mat.symbol}
                </span>
              </div>
              <div className="text-xs font-mono text-white/60 mt-1">
                <InlineMath math={`\\phi = ${mat.workFunctionEV.toFixed(2)}\\text{ eV}`} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas & Energy Barrier Visualizer */}
      <div className="relative rounded-xl border border-white/10 bg-gradient-to-b from-[#090e24] to-[#040612] p-4 overflow-hidden">
        <svg viewBox="0 0 600 240" className="w-full h-auto max-h-[240px]">
          <defs>
            {/* Gradients */}
            <linearGradient id="metalBulk" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="vacuumLevel" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heatGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Metal Cathode Slab */}
          <rect x="30" y="40" width="180" height="160" rx="8" fill="url(#metalBulk)" stroke="#475569" strokeWidth="2" />
          <text x="120" y="70" fill="#94a3b8" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            {selectedMaterial.name} ({selectedMaterial.symbol})
          </text>
          <text x="120" y="90" fill="#64748b" fontSize="11" textAnchor="middle" fontFamily="monospace">
            Conduction Sea (E_F)
          </text>

          {/* Metal Surface Boundary */}
          <line x1="210" y1="35" x2="210" y2="205" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 2" />
          <text x="210" y="25" fill="#f59e0b" fontSize="10" textAnchor="middle" fontWeight="bold">
            Surface Interface
          </text>

          {/* Vacuum Region */}
          <rect x="210" y="40" width="360" height="160" fill="#030712" fillOpacity="0.7" />
          <text x="400" y="65" fill="#38bdf8" fontSize="12" textAnchor="middle" fontFamily="monospace">
            Vacuum Level (E_vac)
          </text>

          {/* Energy Barrier Step */}
          {emissionMode === 'field' ? (
            /* Triangular tunneling barrier under external field */
            <path
              d={`M 210,130 L 210,${130 - selectedMaterial.workFunctionEV * 15} L ${
                210 + (selectedMaterial.workFunctionEV / (electricFieldMV * 0.015))
              },130 Z`}
              fill="#10b981"
              fillOpacity="0.3"
              stroke="#10b981"
              strokeWidth="2"
            />
          ) : (
            /* Standard rectangular step barrier */
            <path
              d={`M 150,130 L 210,130 L 210,${130 - selectedMaterial.workFunctionEV * 15} L 300,${
                130 - selectedMaterial.workFunctionEV * 15
              }`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
            />
          )}

          {/* Work Function phi Dimension Arrow */}
          <line
            x1="240"
            y1="130"
            x2="240"
            y2={130 - selectedMaterial.workFunctionEV * 15}
            stroke="#f43f5e"
            strokeWidth="1.8"
            markerEnd="url(#arrow)"
          />
          <text x="250" y={135 - (selectedMaterial.workFunctionEV * 15) / 2} fill="#f43f5e" fontSize="11" fontWeight="bold">
            φ = {selectedMaterial.workFunctionEV.toFixed(2)} eV
          </text>

          {/* Mode Specific Dynamic Visuals */}
          {emissionMode === 'photo' && (
            <g>
              {/* Incident Photons */}
              <path
                d="M 60,10 Q 110,40 160,80 Q 185,100 205,120"
                fill="none"
                stroke={wavelengthNM < 400 ? '#a855f7' : wavelengthNM < 500 ? '#06b6d4' : wavelengthNM < 600 ? '#10b981' : '#ef4444'}
                strokeWidth="2.5"
                strokeDasharray="6 3"
              />
              <circle cx="60" cy="10" r="4" fill="#a855f7" />
              <text x="80" y="30" fill="#38bdf8" fontSize="11" fontWeight="bold">
                λ = {wavelengthNM} nm ({photonEnergyEV.toFixed(2)} eV)
              </text>

              {/* Escaped Photoelectron or Trapped Electron */}
              {isPhotoEmitting ? (
                <g>
                  {/* Escaping trajectories */}
                  <line x1="215" y1="115" x2="480" y2="90" stroke="#06b6d4" strokeWidth="2" />
                  <circle cx="480" cy="90" r="5" fill="#22d3ee" />
                  <text x="495" y="94" fill="#22d3ee" fontSize="11" fontWeight="bold">
                    e⁻ (K_max = {photoKMaxEV.toFixed(2)} eV)
                  </text>
                  <circle cx="340" cy="103" r="3" fill="#22d3ee" opacity="0.8" />
                  <circle cx="270" cy="110" r="3" fill="#22d3ee" opacity="0.6" />
                </g>
              ) : (
                <g>
                  {/* Reflected / Trapped electron inside barrier */}
                  <path d="M 180,125 Q 208,125 180,145" fill="none" stroke="#ef4444" strokeWidth="2" />
                  <circle cx="180" cy="145" r="4" fill="#ef4444" />
                  <text x="220" y="165" fill="#ef4444" fontSize="11" fontWeight="bold">
                    Insufficient Energy (E &lt; φ)
                  </text>
                </g>
              )}
            </g>
          )}

          {emissionMode === 'thermal' && (
            <g>
              {/* Cathode heat glow */}
              <rect x="35" y="45" width="170" height="150" rx="6" fill="url(#heatGlow)" />
              <text x="120" y="125" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">
                T = {temperatureK} K
              </text>
              <text x="120" y="145" fill="#fef08a" fontSize="10" textAnchor="middle">
                k_B T = {thermalEnergyEV.toFixed(3)} eV
              </text>

              {isThermalEmitting ? (
                <g>
                  {/* Thermionic emission cloud */}
                  <circle cx="250" cy="100" r="4" fill="#f59e0b" />
                  <circle cx="300" cy="85" r="4" fill="#f59e0b" />
                  <circle cx="370" cy="110" r="4" fill="#f59e0b" />
                  <circle cx="450" cy="95" r="5" fill="#f97316" />
                  <text x="350" y="145" fill="#f59e0b" fontSize="11" fontWeight="bold">
                    Richardson Emission Active
                  </text>
                </g>
              ) : (
                <text x="320" y="145" fill="#94a3b8" fontSize="11">
                  Temperature too low for thermionic escape
                </text>
              )}
            </g>
          )}

          {emissionMode === 'field' && (
            <g>
              {/* High Electric Field Lines */}
              <line x1="210" y1="80" x2="450" y2="80" stroke="#10b981" strokeWidth="1.5" strokeDasharray="5 3" />
              <line x1="210" y1="120" x2="450" y2="120" stroke="#10b981" strokeWidth="1.5" strokeDasharray="5 3" />
              <line x1="210" y1="160" x2="450" y2="160" stroke="#10b981" strokeWidth="1.5" strokeDasharray="5 3" />
              <text x="330" y="70" fill="#10b981" fontSize="11" fontWeight="bold">
                E = {electricFieldMV} MV/m
              </text>

              {isFieldEmitting ? (
                <g>
                  {/* Quantum tunneling electron */}
                  <path d="M 190,120 L 250,120" stroke="#34d399" strokeWidth="3" strokeDasharray="2 2" />
                  <circle cx="260" cy="120" r="5" fill="#34d399" />
                  <line x1="265" y1="120" x2="500" y2="120" stroke="#34d399" strokeWidth="2" />
                  <circle cx="500" cy="120" r="5" fill="#34d399" />
                  <text x="320" y="145" fill="#34d399" fontSize="11" fontWeight="bold">
                    Fowler-Nordheim Tunneling Occurring
                  </text>
                </g>
              ) : (
                <text x="320" y="145" fill="#94a3b8" fontSize="11">
                  Barrier too thick (Increase Field to &gt; 250 MV/m)
                </text>
              )}
            </g>
          )}

          {emissionMode === 'secondary' && (
            <g>
              {/* Primary Inbound Energetic Particle */}
              <line x1="450" y1="70" x2="215" y2="120" stroke="#a855f7" strokeWidth="2.5" />
              <polygon points="215,120 228,112 225,125" fill="#a855f7" />
              <text x="360" y="60" fill="#a855f7" fontSize="11" fontWeight="bold">
                Primary e⁻ ({primaryEnergyEV} eV)
              </text>

              {/* Secondary Ejected Electrons */}
              <line x1="215" y1="120" x2="350" y2="90" stroke="#eab308" strokeWidth="1.8" />
              <circle cx="350" cy="90" r="4" fill="#eab308" />
              <line x1="215" y1="120" x2="380" y2="135" stroke="#eab308" strokeWidth="1.8" />
              <circle cx="380" cy="135" r="4" fill="#eab308" />
              <text x="300" y="180" fill="#eab308" fontSize="11" fontWeight="bold">
                Secondary Yield δ ≈ {secondaryYield.toFixed(2)} e⁻/incident
              </text>
            </g>
          )}
        </svg>

        {/* Live Telemetry Pill Overlay */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2 bg-black/80 px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono">
          <span className="text-white/60">Emission Status:</span>
          {emissionMode === 'photo' && (
            isPhotoEmitting ? (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> ACTIVE (K_max = {photoKMaxEV.toFixed(2)} eV)
              </span>
            ) : (
              <span className="text-rose-400 font-bold flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5" /> BLOCKED (E &lt; φ)
              </span>
            )
          )}
          {emissionMode === 'thermal' && (
            isThermalEmitting ? (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> ACTIVE THERMAL CURRENT
              </span>
            ) : (
              <span className="text-rose-400 font-bold flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5" /> INSUFFICIENT HEAT
              </span>
            )
          )}
          {emissionMode === 'field' && (
            isFieldEmitting ? (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> ACTIVE TUNNELING
              </span>
            ) : (
              <span className="text-rose-400 font-bold flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5" /> BARRIER TOO WIDE
              </span>
            )
          )}
          {emissionMode === 'secondary' && (
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> CASCADE ACTIVE
            </span>
          )}
        </div>
      </div>

      {/* Controls Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-black/30 p-4 rounded-xl border border-white/5">
        {emissionMode === 'photo' && (
          <>
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-white/70">Incident Wavelength (<InlineMath math="\lambda" />):</span>
                <span className="text-cyan-400 font-bold">{wavelengthNM} nm</span>
              </div>
              <input
                type="range"
                min="150"
                max="750"
                step="5"
                value={wavelengthNM}
                onChange={(e) => setWavelengthNM(Number(e.target.value))}
                className="w-full accent-cyan-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/40 mt-1 font-mono">
                <span>150 nm (Far UV)</span>
                <span>400 nm (Violet)</span>
                <span>750 nm (Near IR)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-white/70">Light Intensity:</span>
                <span className="text-amber-400 font-bold">{intensity} W/m²</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
              <p className="text-[11px] text-white/40 mt-1">
                Intensity increases photon flux (<InlineMath math="\dot{N}" />) without altering individual photon energy!
              </p>
            </div>
          </>
        )}

        {emissionMode === 'thermal' && (
          <>
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-white/70">Cathode Temperature:</span>
                <span className="text-rose-400 font-bold">{temperatureK} K ({temperatureK - 273}°C)</span>
              </div>
              <input
                type="range"
                min="300"
                max="2800"
                step="50"
                value={temperatureK}
                onChange={(e) => setTemperatureK(Number(e.target.value))}
                className="w-full accent-rose-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>
            <div className="flex items-center text-xs text-white/60 bg-white/5 p-3 rounded-lg border border-white/5">
              <span>Richardson-Dushman Law: Emission current density <InlineMath math="J = A T^2 e^{-\phi / k_B T}" /> rises exponentially with thermal energy.</span>
            </div>
          </>
        )}

        {emissionMode === 'field' && (
          <>
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-white/70">Electric Field Strength:</span>
                <span className="text-emerald-400 font-bold">{electricFieldMV} MV/m</span>
              </div>
              <input
                type="range"
                min="50"
                max="500"
                step="10"
                value={electricFieldMV}
                onChange={(e) => setElectricFieldMV(Number(e.target.value))}
                className="w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>
            <div className="flex items-center text-xs text-white/60 bg-white/5 p-3 rounded-lg border border-white/5">
              <span>Fowler-Nordheim Tunneling: Extremely intense electrostatic field slopes the surface barrier, allowing electrons to tunnel out without heating.</span>
            </div>
          </>
        )}

        {emissionMode === 'secondary' && (
          <>
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-white/70">Primary Particle Kinetic Energy:</span>
                <span className="text-purple-400 font-bold">{primaryEnergyEV} eV</span>
              </div>
              <input
                type="range"
                min="20"
                max="800"
                step="10"
                value={primaryEnergyEV}
                onChange={(e) => setPrimaryEnergyEV(Number(e.target.value))}
                className="w-full accent-purple-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>
            <div className="flex items-center text-xs text-white/60 bg-white/5 p-3 rounded-lg border border-white/5">
              <span>Secondary Emission Yield <InlineMath math="\delta = \frac{N_{\text{secondary}}}{N_{\text{primary}}}" /> depends on target atomic number and penetration depth.</span>
            </div>
          </>
        )}
      </div>

      {/* Footer controls & Reset */}
      <div className="flex justify-between items-center pt-2">
        <div className="text-xs text-white/50">
          Target Material: <strong className="text-white">{selectedMaterial.name}</strong> • Work Function: <strong className="text-amber-400">{selectedMaterial.workFunctionEV.toFixed(2)} eV</strong>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 text-xs font-mono py-1.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all active:scale-95"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Lab</span>
        </button>
      </div>
    </div>
  );
};
