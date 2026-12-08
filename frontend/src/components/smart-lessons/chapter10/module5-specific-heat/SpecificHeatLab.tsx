import { useState, useEffect } from 'react';
import { Flame, RotateCcw, Play, Pause, Activity, TrendingUp, Sliders } from 'lucide-react';

interface HeatMaterial {
  name: string;
  specificHeat: number; // J/(kg*K)
  molarMass: number; // g/mol
  color: string;
}

const HEAT_MATERIALS: Record<string, HeatMaterial> = {
  water: { name: 'Water (Liquid)', specificHeat: 4184, molarMass: 18.015, color: '#06b6d4' },
  aluminum: { name: 'Aluminum (Al)', specificHeat: 900, molarMass: 26.98, color: '#38bdf8' },
  iron: { name: 'Iron (Fe)', specificHeat: 450, molarMass: 55.85, color: '#94a3b8' },
  copper: { name: 'Copper (Cu)', specificHeat: 385, molarMass: 63.55, color: '#f59e0b' },
  lead: { name: 'Lead (Pb)', specificHeat: 128, molarMass: 207.2, color: '#a855f7' },
  ethanol: { name: 'Ethanol', specificHeat: 2440, molarMass: 46.07, color: '#ec4899' }
};

export function SpecificHeatLab() {
  const [matA, setMatA] = useState<string>('water');
  const [matB, setMatB] = useState<string>('copper');
  const [sampleMassKg, setSampleMassKg] = useState<number>(0.5); // 500 g
  const [heaterPowerW, setHeaterPowerW] = useState<number>(500); // 500 Watts
  const [initialTempC, setInitialTempC] = useState<number>(20.0); // 20°C

  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const R = 8.314462; // J/(mol*K)

  const sA = HEAT_MATERIALS[matA].specificHeat;
  const sB = HEAT_MATERIALS[matB].specificHeat;

  // dT/dt = P / (m * c)
  const rateA = heaterPowerW / (sampleMassKg * sA); // °C / s
  const rateB = heaterPowerW / (sampleMassKg * sB); // °C / s

  const currentTempA = initialTempC + rateA * elapsedSec;
  const currentTempB = initialTempC + rateB * elapsedSec;
  const heatSuppliedJoules = heaterPowerW * elapsedSec;

  // Molar heat capacities
  const molarHeatA = sA * (HEAT_MATERIALS[matA].molarMass * 1e-3);
  const molarHeatB = sB * (HEAT_MATERIALS[matB].molarMass * 1e-3);
  const dulongPetitTheoretical = 3 * R; // ~24.94 J/(mol*K)

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setElapsedSec((prev) => {
          if (prev >= 60) {
            setIsRunning(false);
            return 60;
          }
          return prev + 1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const handleReset = () => {
    setIsRunning(false);
    setElapsedSec(0);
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
              Dual-Heater Specific Heat Capacity Comparison Lab
            </h4>
            <p className="text-[11.5px] text-white/50">
              Observe how thermal inertia governs heating rate: <span className="text-amber-300 font-mono">dT/dt = P / (m·c)</span> and test Dulong-Petit Law (<span className="text-amber-300 font-mono">C_m ≈ 3R</span>)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 text-black text-xs font-bold hover:bg-amber-400 transition-all cursor-pointer shadow-md shadow-amber-500/20"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? 'Pause' : elapsedSec >= 60 ? 'Restart' : 'Heat Samples'}</span>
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

      {/* Dual Material Visual Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* Vessel A */}
        <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
              Channel A (Reference)
            </span>
            <select
              value={matA}
              onChange={(e) => { setMatA(e.target.value); setElapsedSec(0); }}
              className="bg-white/10 text-white border border-white/10 rounded px-2 py-0.5 text-xs font-mono"
            >
              {Object.entries(HEAT_MATERIALS).map(([key, m]) => (
                <option key={key} value={key} className="bg-[#090D22] text-white">{m.name}</option>
              ))}
            </select>
          </div>

          {/* Temperature Thermometer Dial */}
          <div className="flex items-center justify-around py-3 bg-black/40 rounded-xl border border-white/5">
            <div className="text-center font-mono">
              <span className="text-2xl font-extrabold text-white">{currentTempA.toFixed(1)}°C</span>
              <span className="text-[10px] text-cyan-300 block">ΔT = +{(currentTempA - initialTempC).toFixed(1)}°C</span>
            </div>
            <div className="text-right text-xs font-mono space-y-0.5 text-white/70">
              <div>c = <span className="text-cyan-300 font-bold">{sA}</span> J/(kg·K)</div>
              <div>C_m = <span className="text-white font-bold">{molarHeatA.toFixed(1)}</span> J/(mol·K)</div>
              <div>dT/dt = <span className="text-amber-400 font-bold">{rateA.toFixed(2)}</span> °C/s</div>
            </div>
          </div>
        </div>

        {/* Vessel B */}
        <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
              Channel B (Test Sample)
            </span>
            <select
              value={matB}
              onChange={(e) => { setMatB(e.target.value); setElapsedSec(0); }}
              className="bg-white/10 text-white border border-white/10 rounded px-2 py-0.5 text-xs font-mono"
            >
              {Object.entries(HEAT_MATERIALS).map(([key, m]) => (
                <option key={key} value={key} className="bg-[#090D22] text-white">{m.name}</option>
              ))}
            </select>
          </div>

          {/* Temperature Thermometer Dial */}
          <div className="flex items-center justify-around py-3 bg-black/40 rounded-xl border border-white/5">
            <div className="text-center font-mono">
              <span className="text-2xl font-extrabold text-white">{currentTempB.toFixed(1)}°C</span>
              <span className="text-[10px] text-amber-300 block">ΔT = +{(currentTempB - initialTempC).toFixed(1)}°C</span>
            </div>
            <div className="text-right text-xs font-mono space-y-0.5 text-white/70">
              <div>c = <span className="text-amber-300 font-bold">{sB}</span> J/(kg·K)</div>
              <div>C_m = <span className="text-white font-bold">{molarHeatB.toFixed(1)}</span> J/(mol·K)</div>
              <div>dT/dt = <span className="text-amber-400 font-bold">{rateB.toFixed(2)}</span> °C/s</div>
            </div>
          </div>
        </div>
      </div>

      {/* Heating Progress & Controls */}
      <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 font-sans text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">Elapsed Heating Time:</span>
            <span className="font-mono text-amber-300 font-bold text-sm">{elapsedSec} s / 60 s</span>
          </div>
          <span className="font-mono text-cyan-300 text-xs">
            Heat Input: {(heatSuppliedJoules / 1000).toFixed(1)} kJ per sample
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-black/50 h-2 rounded-full overflow-hidden border border-white/10">
          <div
            className="bg-gradient-to-r from-amber-500 to-red-500 h-full transition-all duration-100"
            style={{ width: `${(elapsedSec / 60) * 100}%` }}
          />
        </div>

        {/* Adjustable Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Heater Power per Channel (P):</span>
              <span className="font-mono text-amber-300 font-bold">{heaterPowerW} W</span>
            </div>
            <input
              type="range"
              min="100"
              max="1500"
              step="50"
              value={heaterPowerW}
              onChange={(e) => { setHeaterPowerW(parseInt(e.target.value, 10)); setElapsedSec(0); }}
              className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Sample Mass (m):</span>
              <span className="font-mono text-cyan-300 font-bold">{sampleMassKg.toFixed(2)} kg</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="2.0"
              step="0.1"
              value={sampleMassKg}
              onChange={(e) => { setSampleMassKg(parseFloat(e.target.value)); setElapsedSec(0); }}
              className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Physics Insight & Dulong-Petit Comparison */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center font-mono">
          <span className="text-[10px] text-white/50 block">Heating Rate Ratio (B / A)</span>
          <span className="text-base font-bold text-amber-300">
            {(rateB / rateA).toFixed(2)}×
          </span>
          <span className="text-[10px] text-white/40 block">Channel B heats faster</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center font-mono">
          <span className="text-[10px] text-white/50 block">Dulong-Petit Benchmark (3R)</span>
          <span className="text-base font-bold text-cyan-300">
            {dulongPetitTheoretical.toFixed(2)} J/(mol·K)
          </span>
          <span className="text-[10px] text-white/40 block">High-T solid atomic limit</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center font-mono">
          <span className="text-[10px] text-white/50 block">Molar Heat Capacity B</span>
          <span className="text-base font-bold text-emerald-300">
            {molarHeatB.toFixed(1)} J/(mol·K)
          </span>
          <span className="text-[10px] text-white/40 block">{HEAT_MATERIALS[matB].name}</span>
        </div>
      </div>
    </div>
  );
}
