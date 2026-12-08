import { useState, useEffect } from 'react';
import { Flame, RotateCcw, Activity, ArrowRight, Play, Pause } from 'lucide-react';

interface Material {
  name: string;
  specificHeat: number; // J/(kg*K)
  color: string;
}

const MATERIALS: Record<string, Material> = {
  copper: { name: 'Copper (Cu)', specificHeat: 385, color: '#f97316' },
  aluminum: { name: 'Aluminum (Al)', specificHeat: 900, color: '#38bdf8' },
  iron: { name: 'Iron (Fe)', specificHeat: 450, color: '#94a3b8' },
  water: { name: 'Water (Liquid)', specificHeat: 4184, color: '#06b6d4' },
  lead: { name: 'Lead (Pb)', specificHeat: 128, color: '#a855f7' }
};

export function ThermalEquilibriumLab() {
  const [matA, setMatA] = useState<string>('copper');
  const [massA, setMassA] = useState<number>(1.0); // kg
  const [tempA, setTempA] = useState<number>(90); // °C

  const [matB, setMatB] = useState<string>('water');
  const [massB, setMassB] = useState<number>(2.0); // kg
  const [tempB, setTempB] = useState<number>(20); // °C

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simProgress, setSimProgress] = useState<number>(0); // 0 to 1

  const cA = MATERIALS[matA].specificHeat;
  const cB = MATERIALS[matB].specificHeat;

  // Exact equilibrium temperature: T_eq = (m_A c_A T_A + m_B c_B T_B) / (m_A c_A + m_B c_B)
  const heatCapacityA = massA * cA;
  const heatCapacityB = massB * cB;
  const totalHeatCapacity = heatCapacityA + heatCapacityB;
  const equilibriumTemp = (heatCapacityA * tempA + heatCapacityB * tempB) / totalHeatCapacity;
  const totalHeatTransferredJoules = Math.abs(heatCapacityA * (tempA - equilibriumTemp));

  // Current animated temperatures
  const currentTempA = tempA + (equilibriumTemp - tempA) * simProgress;
  const currentTempB = tempB + (equilibriumTemp - tempB) * simProgress;
  const currentHeatJoules = totalHeatTransferredJoules * simProgress;

  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      const interval = setInterval(() => {
        setSimProgress((prev) => {
          if (prev >= 1) {
            setIsPlaying(false);
            return 1;
          }
          return Math.min(1, prev + 0.025);
        });
      }, 50);
      return () => clearInterval(interval);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimProgress(0);
    setTempA(90);
    setTempB(20);
    setMassA(1.0);
    setMassB(2.0);
    setMatA('copper');
    setMatB('water');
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
              Thermal Equilibrium &amp; Zeroth Law Visualizer
            </h4>
            <p className="text-[11.5px] text-white/50">
              Interactive thermal contact simulation demonstrating heat exchange and equilibrium: <span className="text-amber-300 font-mono">T_eq = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂)</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 text-black text-xs font-bold hover:bg-amber-400 transition-all cursor-pointer shadow-md shadow-amber-500/20"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : simProgress >= 1 ? 'Replay' : 'Exchange Heat'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-all cursor-pointer"
            title="Reset parameters"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Simulation Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Block A */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22]/80 border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
              System A (Source)
            </span>
            <span className="text-xs font-mono font-bold text-white">
              {currentTempA.toFixed(1)}°C / {(currentTempA + 273.15).toFixed(1)} K
            </span>
          </div>

          {/* Block Visual */}
          <div
            className="h-28 rounded-lg flex flex-col items-center justify-center p-3 relative overflow-hidden transition-all duration-300"
            style={{
              backgroundColor: `${MATERIALS[matA].color}15`,
              borderColor: MATERIALS[matA].color,
              borderWidth: 1.5
            }}
          >
            <div className="text-center z-10">
              <span className="text-sm font-bold text-white block">{MATERIALS[matA].name}</span>
              <span className="text-xs font-mono text-white/70">
                m = {massA.toFixed(2)} kg | c = {cA} J/(kg·K)
              </span>
            </div>
            {/* Heat glow indication */}
            <div
              className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
              style={{
                backgroundColor: '#ef4444',
                opacity: Math.max(0, (currentTempA - 20) / 160)
              }}
            />
          </div>

          {/* Block A Controls */}
          <div className="space-y-2 pt-1 font-sans text-xs">
            <div className="flex justify-between text-white/70">
              <span>Material:</span>
              <select
                value={matA}
                onChange={(e) => { setMatA(e.target.value); setSimProgress(0); }}
                className="bg-white/10 text-white border border-white/10 rounded px-2 py-0.5 text-xs font-mono"
              >
                {Object.entries(MATERIALS).map(([key, mat]) => (
                  <option key={key} value={key} className="bg-[#090D22] text-white">{mat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <div className="flex justify-between text-white/70">
                <span>Mass: {massA.toFixed(2)} kg</span>
                <span className="font-mono text-amber-300">{heatCapacityA.toFixed(0)} J/K</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="5.0"
                step="0.1"
                value={massA}
                onChange={(e) => { setMassA(parseFloat(e.target.value)); setSimProgress(0); }}
                className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-white/70">
                <span>Initial Temp: {tempA}°C</span>
              </div>
              <input
                type="range"
                min="30"
                max="120"
                step="1"
                value={tempA}
                onChange={(e) => { setTempA(parseInt(e.target.value, 10)); setSimProgress(0); }}
                className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Heat Flow Bridge */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/10 text-center space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400">
            Thermal Contact
          </span>
          <div className="flex items-center gap-1">
            <Flame className={`w-5 h-5 ${isPlaying ? 'text-amber-400 animate-pulse' : 'text-white/30'}`} />
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-[11px] font-mono text-white/80">
            <span className="block text-[10px] text-white/40">Heat Transferred:</span>
            <span className="font-bold text-amber-300">{(currentHeatJoules / 1000).toFixed(2)} kJ</span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-amber-500 h-full transition-all duration-75"
              style={{ width: `${simProgress * 100}%` }}
            />
          </div>
        </div>

        {/* Block B */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22]/80 border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-cyan-400">
              System B (Receiver)
            </span>
            <span className="text-xs font-mono font-bold text-white">
              {currentTempB.toFixed(1)}°C / {(currentTempB + 273.15).toFixed(1)} K
            </span>
          </div>

          {/* Block Visual */}
          <div
            className="h-28 rounded-lg flex flex-col items-center justify-center p-3 relative overflow-hidden transition-all duration-300"
            style={{
              backgroundColor: `${MATERIALS[matB].color}15`,
              borderColor: MATERIALS[matB].color,
              borderWidth: 1.5
            }}
          >
            <div className="text-center z-10">
              <span className="text-sm font-bold text-white block">{MATERIALS[matB].name}</span>
              <span className="text-xs font-mono text-white/70">
                m = {massB.toFixed(2)} kg | c = {cB} J/(kg·K)
              </span>
            </div>
            {/* Heat glow indication */}
            <div
              className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
              style={{
                backgroundColor: '#0284c7',
                opacity: Math.max(0, (40 - currentTempB) / 80)
              }}
            />
          </div>

          {/* Block B Controls */}
          <div className="space-y-2 pt-1 font-sans text-xs">
            <div className="flex justify-between text-white/70">
              <span>Material:</span>
              <select
                value={matB}
                onChange={(e) => { setMatB(e.target.value); setSimProgress(0); }}
                className="bg-white/10 text-white border border-white/10 rounded px-2 py-0.5 text-xs font-mono"
              >
                {Object.entries(MATERIALS).map(([key, mat]) => (
                  <option key={key} value={key} className="bg-[#090D22] text-white">{mat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <div className="flex justify-between text-white/70">
                <span>Mass: {massB.toFixed(2)} kg</span>
                <span className="font-mono text-cyan-300">{heatCapacityB.toFixed(0)} J/K</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="5.0"
                step="0.1"
                value={massB}
                onChange={(e) => { setMassB(parseFloat(e.target.value)); setSimProgress(0); }}
                className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-white/70">
                <span>Initial Temp: {tempB}°C</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                step="1"
                value={tempB}
                onChange={(e) => { setTempB(parseInt(e.target.value, 10)); setSimProgress(0); }}
                className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Numerical Results Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Equilibrium Temp</span>
          <span className="text-sm sm:text-base font-bold font-mono text-amber-300">
            {equilibriumTemp.toFixed(2)}°C
          </span>
          <span className="text-[10px] text-white/40 block">{(equilibriumTemp + 273.15).toFixed(2)} K</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Heat Exchanged Q</span>
          <span className="text-sm sm:text-base font-bold font-mono text-cyan-300">
            {(totalHeatTransferredJoules / 1000).toFixed(2)} kJ
          </span>
          <span className="text-[10px] text-white/40 block">{(totalHeatTransferredJoules / 4184).toFixed(1)} kcal</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Capacity Ratio C_A / C_B</span>
          <span className="text-sm sm:text-base font-bold font-mono text-emerald-400">
            {(heatCapacityA / heatCapacityB).toFixed(3)}
          </span>
          <span className="text-[10px] text-white/40 block">Thermal inertia</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Zeroth Law State</span>
          <span className="text-sm sm:text-base font-bold font-mono text-purple-300">
            {simProgress >= 1 ? 'Equilibrium Reached' : `${(simProgress * 100).toFixed(0)}% Relaxed`}
          </span>
          <span className="text-[10px] text-white/40 block">Net Flux = {simProgress >= 1 ? '0 W' : '> 0 W'}</span>
        </div>
      </div>

      {/* Physics Insight Box */}
      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-2.5 text-xs text-white/80">
        <Activity className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <span className="font-bold text-amber-300">Zeroth Law Principle:</span>
          <p className="text-white/70 leading-relaxed font-sans">
            Thermal equilibrium is a transitive state relation. If System A and System B are in thermal equilibrium with System C at temperature {equilibriumTemp.toFixed(1)}°C, then System A and System B will exchange zero net heat when placed in contact with each other. Temperature is the universal scalar identifier of thermal equilibrium.
          </p>
        </div>
      </div>
    </div>
  );
}
