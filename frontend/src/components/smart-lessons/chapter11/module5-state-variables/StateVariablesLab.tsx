import { useState } from 'react';
import { RotateCcw, Activity, Split, Gauge, Wind } from 'lucide-react';

export function StateVariablesLab() {
  const [tempK, setTempK] = useState<number>(300); // K
  const [volumeL, setVolumeL] = useState<number>(20.0); // L
  const [moles, setMoles] = useState<number>(1.0); // mol
  const [isHalved, setIsHalved] = useState<boolean>(false);
  const [isVdwMode, setIsVdwMode] = useState<boolean>(false);

  const R = 8.314462; // J/(mol·K)

  // System partition scaling factor:
  const scale = isHalved ? 0.5 : 1.0;
  const activeMoles = moles * scale;
  const activeVolL = volumeL * scale;
  const activeVolM3 = activeVolL * 1e-3;

  // Ideal Gas Pressure: P = n R T / V
  const pressurePaIdeal = (activeMoles * R * tempK) / activeVolM3;
  const pressureKPaIdeal = pressurePaIdeal / 1000;
  const pressureAtmIdeal = pressurePaIdeal / 101325;

  // Van der Waals parameters for CO2 (typical illustrative real gas):
  // a = 0.364 Pa·m^6/mol^2, b = 4.27e-5 m^3/mol
  const vdwA = 0.364;
  const vdwB = 4.27e-5;
  const vdwVolM3 = Math.max(activeMoles * vdwB * 1.05, activeVolM3);
  const pressurePaVdw = (activeMoles * R * tempK) / (vdwVolM3 - activeMoles * vdwB) - (vdwA * Math.pow(activeMoles, 2)) / Math.pow(vdwVolM3, 2);
  const pressureKPaVdw = pressurePaVdw / 1000;

  // Density (assuming N2 gas, molar mass M = 0.028 kg/mol):
  const massKg = activeMoles * 0.028;
  const densityKgPerM3 = massKg / activeVolM3;

  const handleReset = () => {
    setTempK(300);
    setVolumeL(20.0);
    setMoles(1.0);
    setIsHalved(false);
    setIsVdwMode(false);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Gauge className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              P-V-T State Explorer &amp; Property Scaling Laboratory
            </h4>
            <p className="text-[11.5px] text-white/50">
              Thermodynamic state determination, intensive/extensive partitioning test, and real-gas van der Waals deviations
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsHalved(!isHalved)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
              isHalved
                ? 'bg-purple-500/20 border-purple-500/50 text-purple-300 font-bold'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            <Split className="w-3.5 h-3.5" />
            <span>{isHalved ? 'System Halved (1/2)' : 'Full System'}</span>
          </button>
          <button
            onClick={() => setIsVdwMode(!isVdwMode)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-mono transition-all cursor-pointer ${
              isVdwMode
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {isVdwMode ? 'Van der Waals' : 'Ideal Gas'}
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-all cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Visual Chamber Container */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold uppercase tracking-wider text-amber-400">
              Thermodynamic State Coordinates
            </span>
            <span className="font-mono text-cyan-300 font-bold">
              {isVdwMode ? `P_vdW: ${pressureKPaVdw.toFixed(1)} kPa` : `P_ideal: ${pressureKPaIdeal.toFixed(1)} kPa`}
            </span>
          </div>

          {/* Chamber Illustration */}
          <div className="w-full h-44 rounded-xl border border-white/10 bg-black/60 relative p-4 flex flex-col justify-between overflow-hidden select-none">
            {/* Piston head */}
            <div
              className="absolute left-0 right-0 h-4 bg-gradient-to-r from-amber-600 to-amber-400 border-y border-white/40 shadow-lg transition-all duration-300"
              style={{
                top: `${Math.max(15, Math.min(75, 100 - (activeVolL / 40) * 100))}%`
              }}
            />

            <div className="z-10 flex justify-between items-start text-xs font-mono">
              <span className="p-1.5 rounded bg-black/70 border border-white/10 text-amber-300">
                P = {pressureAtmIdeal.toFixed(2)} atm ({pressureKPaIdeal.toFixed(1)} kPa)
              </span>
              <span className="p-1.5 rounded bg-black/70 border border-white/10 text-cyan-300">
                T = {tempK} K ({(tempK - 273.15).toFixed(1)}°C)
              </span>
            </div>

            {/* Middle partition line if system is halved */}
            {isHalved && (
              <div className="absolute inset-y-0 left-1/2 w-0.5 border-r-2 border-dashed border-purple-400/80 z-20 flex items-center justify-center">
                <span className="bg-purple-950 px-2 py-0.5 rounded text-[9px] font-mono text-purple-300 -rotate-90">
                  PARTITION (1/2)
                </span>
              </div>
            )}

            <div className="z-10 flex justify-between items-end text-xs font-mono">
              <span className="p-1.5 rounded bg-black/70 border border-white/10 text-white/80">
                V = {activeVolL.toFixed(1)} L {isHalved && '(Halved)'}
              </span>
              <span className="p-1.5 rounded bg-black/70 border border-white/10 text-emerald-400">
                n = {activeMoles.toFixed(2)} mol {isHalved && '(Halved)'}
              </span>
            </div>
          </div>

          {/* Intensive vs Extensive Audit Card */}
          <div className="p-3 rounded-lg bg-white/5 border border-white/10 grid grid-cols-2 gap-3 text-xs font-sans">
            <div>
              <span className="font-bold text-cyan-300 block font-mono text-[11px] uppercase">
                Intensive (Scale-Invariant):
              </span>
              <p className="text-white/70 font-mono text-[11px] pt-1">
                Pressure P = {pressureKPaIdeal.toFixed(1)} kPa<br />
                Temperature T = {tempK} K<br />
                Density ρ = {densityKgPerM3.toFixed(2)} kg/m³
              </p>
              <span className="text-[10px] text-white/40 block pt-0.5">Unchanged when system is divided!</span>
            </div>
            <div>
              <span className="font-bold text-amber-300 block font-mono text-[11px] uppercase">
                Extensive (Size-Dependent):
              </span>
              <p className="text-white/70 font-mono text-[11px] pt-1">
                Volume V = {activeVolL.toFixed(1)} L<br />
                Quantity n = {activeMoles.toFixed(2)} mol<br />
                Mass m = {(massKg * 1000).toFixed(1)} g
              </p>
              <span className="text-[10px] text-white/40 block pt-0.5">Halves exactly when divided!</span>
            </div>
          </div>
        </div>

        {/* Sliders Column */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-sans text-xs">
          {/* Temperature Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Temperature (T):</span>
              <span className="font-mono text-cyan-300 font-bold">{tempK} K ({(tempK - 273.15).toFixed(1)}°C)</span>
            </div>
            <input
              type="range"
              min="100"
              max="600"
              step="5"
              value={tempK}
              onChange={(e) => setTempK(parseInt(e.target.value, 10))}
              className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Volume Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Chamber Base Volume (V):</span>
              <span className="font-mono text-amber-300 font-bold">{volumeL.toFixed(1)} L</span>
            </div>
            <input
              type="range"
              min="5"
              max="40"
              step="0.5"
              value={volumeL}
              onChange={(e) => setVolumeL(parseFloat(e.target.value))}
              className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Moles Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Gas Amount (n):</span>
              <span className="font-mono text-emerald-300 font-bold">{moles.toFixed(2)} mol</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="3.0"
              step="0.1"
              value={moles}
              onChange={(e) => setMoles(parseFloat(e.target.value))}
              className="w-full accent-emerald-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Van der Waals Info Callout */}
          {isVdwMode && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1 text-[11px] font-mono">
              <span className="text-amber-300 font-bold block">Real Gas Corrections (CO₂ model):</span>
              <p className="text-white/70">Intermolecular attraction reduces pressure by: {((pressurePaIdeal - pressurePaVdw) / 1000).toFixed(1)} kPa ({(((pressurePaIdeal - pressurePaVdw) / pressurePaIdeal) * 100).toFixed(1)}%).</p>
              <p className="text-cyan-300">P_vdw = {pressureKPaVdw.toFixed(1)} kPa vs P_ideal = {pressureKPaIdeal.toFixed(1)} kPa</p>
            </div>
          )}
        </div>
      </div>

      {/* Results Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Pressure P</span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {pressureKPaIdeal.toFixed(1)} kPa
          </span>
          <span className="text-[10px] text-white/40 block">{pressureAtmIdeal.toFixed(3)} atm</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Active Volume V</span>
          <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {activeVolL.toFixed(1)} L
          </span>
          <span className="text-[10px] text-white/40 block">{(activeVolM3 * 1000).toFixed(1)} dm³</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Temperature T</span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">
            {tempK} K
          </span>
          <span className="text-[10px] text-white/40 block">{(tempK - 273.15).toFixed(1)}°C</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Gas Density ρ</span>
          <span className="text-base sm:text-lg font-bold font-mono text-purple-300">
            {densityKgPerM3.toFixed(2)} kg/m³
          </span>
          <span className="text-[10px] text-white/40 block">ρ = m / V (Intensive)</span>
        </div>
      </div>
    </div>
  );
}
