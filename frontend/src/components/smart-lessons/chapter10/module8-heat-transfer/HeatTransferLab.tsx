import { useState } from 'react';
import { Flame, RotateCcw, Wind, AlertTriangle } from 'lucide-react';
import { InlineMath } from '../MathView';

interface FluidConfig {
  name: string;
  beta: number; // 1/K
  rho0: number; // kg/m^3
  color: string;
}

const FLUID_PRESETS: Record<'water' | 'air' | 'oil', FluidConfig> = {
  water: { name: 'Water', beta: 0.00021, rho0: 1000, color: '#38bdf8' },
  air: { name: 'Air (1 atm)', beta: 0.0034, rho0: 1.20, color: '#a78bfa' },
  oil: { name: 'Engine / Transformer Oil', beta: 0.00070, rho0: 890, color: '#fbbf24' }
};

export function HeatTransferLab() {
  const [activeMode, setActiveMode] = useState<'conduction' | 'convection' | 'radiation'>('conduction');

  // Mode 1: Conduction State
  const [tHotC, setTHotC] = useState<number>(100.0); // 100°C
  const [tColdC, setTColdC] = useState<number>(0.0); // 0°C
  const [k1, setK1] = useState<number>(0.8); // Glass / brick ~0.8 W/(m*K)
  const [k2, setK2] = useState<number>(0.04); // Insulation foam ~0.04 W/(m*K)
  const [thick1Cm, setThick1Cm] = useState<number>(10); // 10 cm
  const [thick2Cm, setThick2Cm] = useState<number>(5); // 5 cm
  const [wallAreaM2] = useState<number>(2.0); // 2 m²

  // Mode 2: Convection State
  const [selectedFluid, setSelectedFluid] = useState<'water' | 'air' | 'oil'>('water');
  const [convDeltaT, setConvDeltaT] = useState<number>(40.0); // K (or °C rise)
  const [gravityG, setGravityG] = useState<number>(9.8); // m/s^2 (0 to 20)
  const [parcelVolL, setParcelVolL] = useState<number>(1.0); // L (0.1 to 5.0)

  // Mode 3: Radiation State
  const [radTempK, setRadTempK] = useState<number>(600); // 600 K
  const [ambientTempK, setAmbientTempK] = useState<number>(300); // 300 K
  const [emissivity, setEmissivity] = useState<number>(0.85); // 0.85
  const [radAreaM2] = useState<number>(1.0); // 1 m²

  // Constants
  const sigma = 5.670374e-8; // W/(m^2*K^4)
  const wienB = 2.89777e-3; // m*K

  // Conduction Calculations
  const l1M = thick1Cm * 1e-2;
  const l2M = thick2Cm * 1e-2;
  const r1 = l1M / (k1 * wallAreaM2); // K/W
  const r2 = l2M / (k2 * wallAreaM2); // K/W
  const rTotal = r1 + r2;
  const heatCurrentWatts = (tHotC - tColdC) / rTotal; // W
  const tInterfaceC = tHotC - heatCurrentWatts * r1;
  const heatFluxWPerM2 = heatCurrentWatts / wallAreaM2;

  // Convection Calculations
  const curFluid = FLUID_PRESETS[selectedFluid];
  const parcelVolM3 = parcelVolL * 1e-3;
  // Heated parcel expands: rho = rho0 / (1 + beta * dT)
  const rhoHot = curFluid.rho0 / (1 + curFluid.beta * convDeltaT);
  const deltaRho = curFluid.rho0 - rhoHot;
  // Archimedes buoyant net lift: F_b = (rho0 - rho_hot) * g * V
  const buoyantForceN = deltaRho * gravityG * parcelVolM3;
  // Buoyant acceleration: a = F_b / m_parcel = (deltaRho / rhoHot) * g
  const buoyantAccel = rhoHot > 0 ? (deltaRho / rhoHot) * gravityG : 0;
  // Estimated circulation convective speed (m/s) in a 0.25 m deep cell
  const estimatedSpeed = gravityG > 0 ? Math.min(3.0, Math.sqrt(2 * Math.max(0, buoyantAccel) * 0.25)) : 0;

  // Radiation Calculations
  const emittedPowerW = emissivity * sigma * radAreaM2 * Math.pow(radTempK, 4);
  const absorbedPowerW = emissivity * sigma * radAreaM2 * Math.pow(ambientTempK, 4);
  const netRadiantPowerW = emittedPowerW - absorbedPowerW;
  const peakWavelengthNm = (wienB / radTempK) * 1e9; // in nm

  const handleReset = () => {
    setTHotC(100.0);
    setTColdC(0.0);
    setK1(0.8);
    setK2(0.04);
    setThick1Cm(10);
    setThick2Cm(5);
    setSelectedFluid('water');
    setConvDeltaT(40.0);
    setGravityG(9.8);
    setParcelVolL(1.0);
    setRadTempK(600);
    setAmbientTempK(300);
    setEmissivity(0.85);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Multimodal Heat Transfer Simulator
            </h4>
            <p className="text-[11.5px] text-white/50">
              Interactive 3-Mode Laboratory: Fourier Conduction, Buoyant Convection &amp; Stefan-Boltzmann Radiation
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
            <button
              onClick={() => setActiveMode('conduction')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                activeMode === 'conduction'
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Conduction
            </button>
            <button
              onClick={() => setActiveMode('convection')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                activeMode === 'convection'
                  ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Convection
            </button>
            <button
              onClick={() => setActiveMode('radiation')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                activeMode === 'radiation'
                  ? 'bg-purple-500 text-white font-bold shadow-md shadow-purple-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Radiation
            </button>
          </div>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-all cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── MODE 1: CONDUCTION (COMPOSITE SLAB) ──────────────────────────────── */}
      {activeMode === 'conduction' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Visual Profile */}
            <div className="lg:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold uppercase tracking-wider text-amber-400">
                  Temperature Gradient Profile Across Composite Wall
                </span>
                <span className="font-mono text-cyan-300 font-bold">
                  Interface: {tInterfaceC.toFixed(1)}°C
                </span>
              </div>

              {/* Graphical Wall Diagram */}
              <div className="relative w-full h-44 rounded-xl border border-white/10 bg-black/50 overflow-hidden flex items-center justify-between p-3 select-none">
                {/* Left Hot Reservoir */}
                <div className="w-16 h-full rounded bg-red-600/30 border border-red-500/60 flex flex-col items-center justify-center font-mono">
                  <span className="text-[9px] text-red-300 font-bold">HOT FACE</span>
                  <span className="text-sm font-bold text-white">{tHotC.toFixed(0)}°C</span>
                </div>

                {/* Slab 1 (Conductive Layer) */}
                <div
                  className="h-full rounded bg-amber-500/10 border-y border-amber-500/30 flex flex-col items-center justify-center font-mono relative transition-all"
                  style={{ width: `${(thick1Cm / (thick1Cm + thick2Cm)) * 55}%` }}
                >
                  <span className="text-[10px] text-amber-400 font-bold">Slab 1</span>
                  <span className="text-[9px] text-white/60">{thick1Cm} cm</span>
                  <span className="text-[9px] text-white/40">k₁ = {k1} W/(m·K)</span>
                  <span className="text-[9px] text-amber-300 font-bold">R₁ = {r1.toFixed(3)} K/W</span>
                </div>

                {/* Junction Divider Line */}
                <div className="w-1 h-full bg-cyan-400 shadow-md shadow-cyan-400/50 z-20" />

                {/* Slab 2 (Insulating Layer) */}
                <div
                  className="h-full rounded bg-blue-500/10 border-y border-blue-500/30 flex flex-col items-center justify-center font-mono relative transition-all"
                  style={{ width: `${(thick2Cm / (thick1Cm + thick2Cm)) * 55}%` }}
                >
                  <span className="text-[10px] text-cyan-300 font-bold">Slab 2</span>
                  <span className="text-[9px] text-white/60">{thick2Cm} cm</span>
                  <span className="text-[9px] text-white/40">k₂ = {k2} W/(m·K)</span>
                  <span className="text-[9px] text-cyan-300 font-bold">R₂ = {r2.toFixed(3)} K/W</span>
                </div>

                {/* Right Cold Reservoir */}
                <div className="w-16 h-full rounded bg-blue-600/30 border border-blue-500/60 flex flex-col items-center justify-center font-mono">
                  <span className="text-[9px] text-blue-300 font-bold">COLD FACE</span>
                  <span className="text-sm font-bold text-white">{tColdC.toFixed(0)}°C</span>
                </div>
              </div>

              <div className="text-center font-mono text-xs text-white/60">
                Heat Current: <span className="text-amber-300 font-bold">{heatCurrentWatts.toFixed(1)} W</span> | Flux: <span className="text-cyan-300 font-bold">{heatFluxWPerM2.toFixed(1)} W/m²</span>
              </div>
            </div>

            {/* Controls */}
            <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Hot Face Temp (T₁):</span>
                  <span className="font-mono text-red-400 font-bold">{tHotC}°C</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="200"
                  step="5"
                  value={tHotC}
                  onChange={(e) => setTHotC(parseInt(e.target.value, 10))}
                  className="w-full accent-red-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Cold Face Temp (T₂):</span>
                  <span className="font-mono text-blue-400 font-bold">{tColdC}°C</span>
                </div>
                <input
                  type="range"
                  min="-20"
                  max="40"
                  step="2"
                  value={tColdC}
                  onChange={(e) => setTColdC(parseInt(e.target.value, 10))}
                  className="w-full accent-blue-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Conductivity k₁:</span>
                  <span className="font-mono text-amber-300 font-bold">{k1} W/(m·K)</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="2.0"
                  step="0.05"
                  value={k1}
                  onChange={(e) => setK1(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Conductivity k₂ (Insulator):</span>
                  <span className="font-mono text-cyan-300 font-bold">{k2} W/(m·K)</span>
                </div>
                <input
                  type="range"
                  min="0.01"
                  max="0.5"
                  step="0.01"
                  value={k2}
                  onChange={(e) => setK2(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Results Readout */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Interface Temperature</span>
              <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
                {tInterfaceC.toFixed(2)}°C
              </span>
              <span className="text-[10px] text-white/40 block">Junction boundary</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Thermal Resistance R_th</span>
              <span className="text-base sm:text-lg font-bold font-mono text-amber-300">
                {rTotal.toFixed(3)} K/W
              </span>
              <span className="text-[10px] text-white/40 block">R₁ = {r1.toFixed(3)} | R₂ = {r2.toFixed(3)}</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Heat Current (Power)</span>
              <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">
                {heatCurrentWatts.toFixed(1)} W
              </span>
              <span className="text-[10px] text-white/40 block">Steady-state flow</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Insulation Efficiency</span>
              <span className="text-base sm:text-lg font-bold font-mono text-purple-300">
                {((r2 / rTotal) * 100).toFixed(0)}%
              </span>
              <span className="text-[10px] text-white/40 block">Slab 2 absorbs ΔT</span>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 2: CONVECTION (BUOYANT RECIRCULATION & GRAVITY) ─────────────── */}
      {activeMode === 'convection' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Visual Convection Tank */}
            <div className="lg:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold uppercase tracking-wider text-cyan-400">
                  Rayleigh-Bénard Convective Circulation Tank
                </span>
                <span className="font-mono text-amber-300 font-bold">
                  {gravityG === 0 ? 'g = 0 (Microgravity Cessation)' : `g = ${gravityG.toFixed(1)} m/s²`}
                </span>
              </div>

              {/* Animated SVG Fluid Tank */}
              <div className="relative w-full h-52 rounded-xl border border-white/10 bg-black/60 overflow-hidden flex flex-col items-center justify-between p-2 select-none">
                {/* Cold top surface boundary */}
                <div className="w-full py-1 px-3 bg-blue-900/40 border-b border-blue-500/30 flex justify-between text-[10px] font-mono text-blue-300">
                  <span>COOL UPPER BOUNDARY (T_0)</span>
                  <span>Density: {curFluid.rho0} kg/m³</span>
                </div>

                {/* Tank Interior Canvas */}
                <div className="relative w-full flex-1 flex items-center justify-center">
                  <svg viewBox="0 0 400 160" className="w-full h-full">
                    <defs>
                      <linearGradient id="warmPlume" x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                        <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
                      </linearGradient>
                      <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
                      </marker>
                      <marker id="arrowRed" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
                      </marker>
                    </defs>

                    {/* Central rising warm buoyant plume */}
                    <path
                      d="M 170 145 C 170 80, 185 40, 200 25 C 215 40, 230 80, 230 145 Z"
                      fill="url(#warmPlume)"
                      className={gravityG > 0 ? 'animate-pulse' : 'opacity-30'}
                    />

                    {/* Left Circulation Loop */}
                    <path
                      d="M 190 28 C 110 28, 60 70, 70 110 C 80 140, 130 140, 180 140"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                      strokeDasharray={gravityG > 0 ? "6 4" : "none"}
                      opacity={gravityG > 0 ? 0.9 : 0.2}
                      markerEnd="url(#arrow)"
                    />

                    {/* Right Circulation Loop */}
                    <path
                      d="M 210 28 C 290 28, 340 70, 330 110 C 320 140, 270 140, 220 140"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                      strokeDasharray={gravityG > 0 ? "6 4" : "none"}
                      opacity={gravityG > 0 ? 0.9 : 0.2}
                      markerEnd="url(#arrow)"
                    />

                    {/* Center Plume Rising Arrow */}
                    {gravityG > 0 && (
                      <line
                        x1="200"
                        y1="130"
                        x2="200"
                        y2="45"
                        stroke="#f87171"
                        strokeWidth="3"
                        strokeDasharray="4 2"
                        markerEnd="url(#arrowRed)"
                      />
                    )}

                    {/* Text overlays in SVG */}
                    <text x="200" y="90" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="sans-serif" fontWeight="bold">
                      {gravityG === 0 ? "NO BUOYANT LIFT (F_b = 0)" : "RISING WARM PARCEL"}
                    </text>
                    <text x="95" y="85" textAnchor="middle" fill="#93c5fd" fontSize="9" fontFamily="monospace">
                      {gravityG > 0 ? "Cool Sinking" : "Static Fluid"}
                    </text>
                    <text x="305" y="85" textAnchor="middle" fill="#93c5fd" fontSize="9" fontFamily="monospace">
                      {gravityG > 0 ? "Cool Sinking" : "Static Fluid"}
                    </text>
                  </svg>

                  {/* Microgravity Warning Banner */}
                  {gravityG === 0 && (
                    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-4 text-center space-y-1">
                      <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase font-mono">
                        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>Microgravity Cessation (IISER Core Insight)</span>
                      </div>
                      <p className="text-[11px] text-white/80 max-w-sm font-sans leading-tight">
                        When <span className="font-mono text-cyan-300">g = 0</span>, buoyant force <span className="font-mono text-amber-300"><InlineMath math="F_b = \Delta\rho \cdot g \cdot V = 0\text{ N}" /></span>. Warm fluid does not rise! In orbit (ISS), natural convection is entirely absent; heat transfers solely via conduction and radiation.
                      </p>
                    </div>
                  )}
                </div>

                {/* Hot Bottom Heater Plate */}
                <div className="w-full py-1.5 px-3 bg-red-950/80 border-t border-red-500/50 flex justify-between items-center text-[10px] font-mono text-red-300">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Flame className="w-3.5 h-3.5 text-red-400" />
                    HEATED BASE (T_0 + ΔT = +{convDeltaT}°C)
                  </span>
                  <span className="text-amber-300">Heated Parcel ρ: {rhoHot.toFixed(1)} kg/m³</span>
                </div>
              </div>

              <div className="text-center font-mono text-xs text-white/60">
                Buoyant Acceleration: <span className="text-cyan-300 font-bold">{buoyantAccel.toFixed(3)} m/s²</span> | Circulation Speed: <span className="text-amber-300 font-bold">{estimatedSpeed.toFixed(2)} m/s</span>
              </div>
            </div>

            {/* Convection Controls */}
            <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-sans text-xs">
              {/* Fluid Selector */}
              <div className="space-y-1">
                <span className="text-white/80 font-bold block">Medium / Fluid Selection:</span>
                <div className="grid grid-cols-3 gap-1.5 font-mono">
                  {(['water', 'air', 'oil'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setSelectedFluid(f)}
                      className={`py-1.5 px-2 rounded-lg text-center transition-all cursor-pointer capitalize ${
                        selectedFluid === f
                          ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-300 font-bold'
                          : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-white/40 font-mono pt-0.5">
                  β = {curFluid.beta.toExponential(2)} K⁻¹ | ρ₀ = {curFluid.rho0} kg/m³
                </p>
              </div>

              {/* Temperature Difference Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Temperature Lift (ΔT):</span>
                  <span className="font-mono text-red-400 font-bold">+{convDeltaT}°C</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="80"
                  step="5"
                  value={convDeltaT}
                  onChange={(e) => setConvDeltaT(parseInt(e.target.value, 10))}
                  className="w-full accent-red-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>

              {/* Gravity Slider (Key Feature!) */}
              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Gravitational Field (g):</span>
                  <span className={`font-mono font-bold ${gravityG === 0 ? 'text-amber-400' : 'text-cyan-300'}`}>
                    {gravityG.toFixed(1)} m/s² {gravityG === 0 ? '(Space)' : gravityG === 9.8 ? '(Earth)' : ''}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20"
                  step="0.5"
                  value={gravityG}
                  onChange={(e) => setGravityG(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
                <div className="flex justify-between text-[9px] font-mono text-white/40">
                  <span onClick={() => setGravityG(0.0)} className="cursor-pointer hover:text-amber-300">0.0 (Orbit)</span>
                  <span onClick={() => setGravityG(1.6)} className="cursor-pointer hover:text-amber-300">1.6 (Moon)</span>
                  <span onClick={() => setGravityG(9.8)} className="cursor-pointer hover:text-cyan-300 font-bold">9.8 (Earth)</span>
                  <span onClick={() => setGravityG(20.0)} className="cursor-pointer hover:text-amber-300">20.0 (High-G)</span>
                </div>
              </div>

              {/* Parcel Volume Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Fluid Parcel Volume (V₀):</span>
                  <span className="font-mono text-amber-300 font-bold">{parcelVolL.toFixed(1)} L</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="5.0"
                  step="0.2"
                  value={parcelVolL}
                  onChange={(e) => setParcelVolL(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Results Readout */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Density Reduction Δρ</span>
              <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
                {deltaRho < 1 ? deltaRho.toFixed(4) : deltaRho.toFixed(2)} kg/m³
              </span>
              <span className="text-[10px] text-white/40 block">Δρ ≈ ρ₀ · β · ΔT</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Net Buoyant Lift Force</span>
              <span className="text-base sm:text-lg font-bold font-mono text-amber-300">
                {buoyantForceN < 0.01 ? (buoyantForceN * 1000).toFixed(2) + ' mN' : buoyantForceN.toFixed(3) + ' N'}
              </span>
              <span className="text-[10px] text-white/40 block">F_b = Δρ · g · V</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Buoyant Upward Accel</span>
              <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">
                {buoyantAccel.toFixed(3)} m/s²
              </span>
              <span className="text-[10px] text-white/40 block">a = (Δρ / ρ) · g</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Convective State</span>
              <span className="text-base sm:text-lg font-bold font-mono text-purple-300">
                {gravityG === 0 ? 'Pure Conduction' : estimatedSpeed > 1 ? 'Turbulent Plume' : 'Laminar Cell'}
              </span>
              <span className="text-[10px] text-white/40 block">{gravityG === 0 ? 'F_b = 0 in orbit' : 'Active circulation'}</span>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 3: RADIATION (STEFAN-BOLTZMANN) ─────────────────────────────── */}
      {activeMode === 'radiation' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Visual Radiator */}
            <div className="lg:col-span-6 p-4 rounded-xl bg-[#090D22] border border-white/10 flex flex-col items-center justify-between space-y-4">
              <div className="w-full flex items-center justify-between text-xs">
                <span className="font-mono font-bold uppercase tracking-wider text-purple-400">
                  Thermal Radiator (T⁴ Emission)
                </span>
                <span className="font-mono text-amber-300 font-bold">
                  {radTempK} K ({(radTempK - 273.15).toFixed(0)}°C)
                </span>
              </div>

              {/* Glowing Blackbody Orb */}
              <div className="relative w-40 h-40 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 border-2 border-white/20">
                {/* Glow layer */}
                <div
                  className="absolute inset-0 rounded-full blur-xl transition-all duration-300"
                  style={{
                    backgroundColor: radTempK > 800 ? '#f59e0b' : radTempK > 500 ? '#ea580c' : '#7c3aed',
                    opacity: Math.min(1, Math.max(0.2, (radTempK - 300) / 700))
                  }}
                />
                <div
                  className="w-full h-full rounded-full flex flex-col items-center justify-center font-mono text-center z-10 transition-colors"
                  style={{
                    backgroundColor: radTempK > 800 ? '#fde047' : radTempK > 600 ? '#f97316' : '#1e1b4b',
                    color: radTempK > 600 ? '#000000' : '#ffffff'
                  }}
                >
                  <span className="text-xs font-bold uppercase">{radTempK > 800 ? 'Incandescent' : radTempK > 500 ? 'Dull Red' : 'Infrared'}</span>
                  <span className="text-base font-extrabold">{radTempK} K</span>
                </div>
              </div>

              <div className="text-center font-mono text-xs text-white/60">
                Wien Peak: <span className="text-amber-300 font-bold">{peakWavelengthNm.toFixed(0)} nm</span> ({peakWavelengthNm < 750 ? 'Visible' : 'Infrared'})
              </div>
            </div>

            {/* Radiation Controls */}
            <div className="lg:col-span-6 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Radiator Temperature (T):</span>
                  <span className="font-mono text-purple-300 font-bold">{radTempK} K</span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="1200"
                  step="25"
                  value={radTempK}
                  onChange={(e) => setRadTempK(parseInt(e.target.value, 10))}
                  className="w-full accent-purple-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Surroundings Temperature (T_s):</span>
                  <span className="font-mono text-blue-300 font-bold">{ambientTempK} K</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="400"
                  step="10"
                  value={ambientTempK}
                  onChange={(e) => setAmbientTempK(parseInt(e.target.value, 10))}
                  className="w-full accent-blue-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Surface Emissivity (ε):</span>
                  <span className="font-mono text-amber-300 font-bold">{emissivity.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="1.0"
                  step="0.05"
                  value={emissivity}
                  onChange={(e) => setEmissivity(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Results Readout */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Net Radiated Power P_net</span>
              <span className="text-base sm:text-lg font-bold font-mono text-purple-300">
                {(netRadiantPowerW / 1000).toFixed(2)} kW
              </span>
              <span className="text-[10px] text-white/40 block">P = εσA(T⁴ - T_s⁴)</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Emitted vs Absorbed</span>
              <span className="text-sm font-bold font-mono text-amber-300">
                {(emittedPowerW / 1000).toFixed(1)} kW / {(absorbedPowerW / 1000).toFixed(2)} kW
              </span>
              <span className="text-[10px] text-white/40 block">Prevost balance</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">T⁴ Factor Growth</span>
              <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">
                {(Math.pow(radTempK / 300, 4)).toFixed(1)}×
              </span>
              <span className="text-[10px] text-white/40 block">vs 300 K base</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Wien Peak λ_max</span>
              <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
                {peakWavelengthNm.toFixed(0)} nm
              </span>
              <span className="text-[10px] text-white/40 block">λ_max · T = b</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
