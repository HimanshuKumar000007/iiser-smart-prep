import { useState } from 'react';
import { RotateCcw, Flame, ShieldAlert, ShieldCheck, ArrowDown, ArrowUp, ArrowRight, Zap } from 'lucide-react';

export function HeatEngineLab() {
  const [deviceMode, setDeviceMode] = useState<'engine' | 'refrigerator'>('engine');
  const [tempHK, setTempHK] = useState<number>(600); // Hot reservoir (K)
  const [tempCK, setTempCK] = useState<number>(300); // Cold reservoir (K)
  const [heatInputJ, setHeatInputJ] = useState<number>(1000); // Heat absorbed (J)
  const [actualEffPct, setActualEffPct] = useState<number>(35); // User selected operating efficiency (%)

  // Enforce T_H > T_C
  const validTemp = tempHK > tempCK;

  // Carnot theoretical maximum efficiency:
  const carnotEff = validTemp ? 1 - tempCK / tempHK : 0;
  const carnotEffPct = carnotEff * 100;

  // Check for Second Law violation:
  const isSecondLawViolated = actualEffPct > carnotEffPct;

  // Actual Engine calculations:
  const actualEff = actualEffPct / 100;
  const workOutputJ = heatInputJ * actualEff;
  const heatRejectedJ = heatInputJ - workOutputJ;

  // Refrigerator calculations:
  // COP_carnot = T_C / (T_H - T_C)
  const carnotCopRef = validTemp ? tempCK / (tempHK - tempCK) : 0;
  const carnotCopHp = carnotCopRef + 1;
  const actualCopRef = carnotCopRef * 0.65; // realistic real-world refrigerator
  const workInputRefJ = heatInputJ / Math.max(0.1, actualCopRef);
  const heatExpelledHpJ = heatInputJ + workInputRefJ;

  const handleReset = () => {
    setDeviceMode('engine');
    setTempHK(600);
    setTempCK(300);
    setHeatInputJ(1000);
    setActualEffPct(35);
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
              Cyclic Heat Engine &amp; Refrigerator Laboratory
            </h4>
            <p className="text-[11.5px] text-white/50">
              Kelvin-Planck &amp; Clausius Second Law boundaries with Carnot efficiency limit verification
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
            <button
              onClick={() => setDeviceMode('engine')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                deviceMode === 'engine'
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Heat Engine
            </button>
            <button
              onClick={() => setDeviceMode('refrigerator')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                deviceMode === 'refrigerator'
                  ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Refrigerator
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

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Visual Engine/Reservoir Diagram */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold uppercase tracking-wider text-amber-400">
              Thermal Reservoirs &amp; Cyclic Working Substance
            </span>
            <span className="font-mono text-cyan-300 font-bold">
              Carnot Bound: η_max = {carnotEffPct.toFixed(1)}%
            </span>
          </div>

          {/* Visual Reservoirs and Engine Flow */}
          <div className="w-full h-52 rounded-xl border border-white/10 bg-black/60 relative p-3 flex flex-col justify-between items-center select-none">
            {/* Hot Reservoir Top */}
            <div className="w-full py-1.5 px-4 rounded-lg bg-red-950/70 border border-red-500/50 flex justify-between items-center text-xs font-mono text-red-300">
              <span className="font-bold flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-red-400" />
                HOT RESERVOIR (SOURCE)
              </span>
              <span className="font-bold text-white">{tempHK} K ({(tempHK - 273.15).toFixed(0)}°C)</span>
            </div>

            {/* Heat Flow & Engine Core Middle */}
            <div className="w-full flex items-center justify-between px-4 my-1">
              {/* Heat flow arrow (downward for engine, upward for fridge) */}
              <div className="flex flex-col items-center justify-center font-mono text-[10px] text-amber-300">
                <span>{deviceMode === 'engine' ? `Q_H = ${heatInputJ} J ↓` : `Q_H = ${heatExpelledHpJ.toFixed(0)} J ↑`}</span>
                <div className="w-1.5 h-10 bg-gradient-to-b from-red-500 to-amber-400 rounded-full animate-pulse" />
              </div>

              {/* Engine Cyclic Core */}
              <div
                className={`w-28 h-20 rounded-2xl border-2 flex flex-col items-center justify-center p-2 text-center transition-all ${
                  isSecondLawViolated
                    ? 'bg-rose-950/80 border-rose-500 shadow-lg shadow-rose-500/30'
                    : 'bg-gradient-to-br from-[#181533] to-[#0e0a24] border-cyan-400/50 shadow-lg shadow-cyan-500/10'
                }`}
              >
                <span className="text-[10px] font-mono font-bold text-white uppercase">
                  {deviceMode === 'engine' ? 'Engine (Cycle)' : 'Refrigerator'}
                </span>
                <span className="text-sm font-extrabold font-mono text-cyan-300">
                  {deviceMode === 'engine' ? `η = ${actualEffPct}%` : `COP = ${actualCopRef.toFixed(1)}`}
                </span>
                <span className="text-[9px] text-white/50">ΔU_cycle = 0</span>
              </div>

              {/* Work arrow (outward for engine, inward for fridge) */}
              <div className="flex flex-col items-center justify-center font-mono text-[10px] text-purple-300">
                <span className="text-center font-bold">
                  {deviceMode === 'engine' ? `W_out = ${workOutputJ.toFixed(0)} J →` : `← W_in = ${workInputRefJ.toFixed(0)} J`}
                </span>
                <div className="flex items-center gap-1 pt-1 text-purple-400">
                  <Zap className="w-4 h-4 animate-bounce" />
                </div>
              </div>
            </div>

            {/* Cold Reservoir Bottom */}
            <div className="w-full py-1.5 px-4 rounded-lg bg-blue-950/70 border border-blue-500/50 flex justify-between items-center text-xs font-mono text-blue-300">
              <span className="font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                COLD RESERVOIR (SINK)
              </span>
              <span className="font-bold text-white">{tempCK} K ({(tempCK - 273.15).toFixed(0)}°C)</span>
            </div>
          </div>

          {/* Second Law Alert Banner */}
          {isSecondLawViolated && deviceMode === 'engine' && (
            <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500 flex items-center gap-2.5 text-xs text-rose-300 font-sans">
              <ShieldAlert className="w-5 h-5 shrink-0 text-rose-400" />
              <div>
                <strong className="block font-heading text-rose-200">SECOND LAW (KELVIN-PLANCK) VIOLATION!</strong>
                Operating efficiency ({actualEffPct}%) cannot exceed the Carnot limit ({carnotEffPct.toFixed(1)}%) for reservoirs at {tempHK} K and {tempCK} K.
              </div>
            </div>
          )}
        </div>

        {/* Sliders Column */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-sans text-xs">
          {/* Hot Temp Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Hot Reservoir Temp (T_H):</span>
              <span className="font-mono text-red-400 font-bold">{tempHK} K ({(tempHK - 273.15).toFixed(0)}°C)</span>
            </div>
            <input
              type="range"
              min="350"
              max="1000"
              step="25"
              value={tempHK}
              onChange={(e) => setTempHK(parseInt(e.target.value, 10))}
              className="w-full accent-red-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Cold Temp Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Cold Reservoir Temp (T_C):</span>
              <span className="font-mono text-blue-400 font-bold">{tempCK} K ({(tempCK - 273.15).toFixed(0)}°C)</span>
            </div>
            <input
              type="range"
              min="200"
              max="450"
              step="10"
              value={tempCK}
              onChange={(e) => setTempCK(parseInt(e.target.value, 10))}
              className="w-full accent-blue-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Heat Input Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Heat Absorbed (Q_H):</span>
              <span className="font-mono text-amber-300 font-bold">{heatInputJ} J</span>
            </div>
            <input
              type="range"
              min="200"
              max="3000"
              step="100"
              value={heatInputJ}
              onChange={(e) => setHeatInputJ(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Operating Efficiency Slider (for Engine mode) */}
          {deviceMode === 'engine' && (
            <div className="space-y-1">
              <div className="flex justify-between text-white/80">
                <span>Proposed Operating Efficiency (η):</span>
                <span className={`font-mono font-bold ${isSecondLawViolated ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {actualEffPct}%
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="80"
                step="1"
                value={actualEffPct}
                onChange={(e) => setActualEffPct(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-500 h-1.5 bg-white/10 rounded cursor-pointer"
              />
            </div>
          )}
        </div>
      </div>

      {/* Results Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Carnot Efficiency Ceiling</span>
          <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {carnotEffPct.toFixed(1)}%
          </span>
          <span className="text-[10px] text-white/40 block">1 - T_C / T_H</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Work Delivered W</span>
          <span className="text-base sm:text-lg font-bold font-mono text-purple-300">
            {deviceMode === 'engine' ? `${workOutputJ.toFixed(0)} J` : `${workInputRefJ.toFixed(0)} J (In)`}
          </span>
          <span className="text-[10px] text-white/40 block">Net mechanical output</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Rejected Heat Q_C</span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {deviceMode === 'engine' ? `${heatRejectedJ.toFixed(0)} J` : `${heatInputJ} J (From cold)`}
          </span>
          <span className="text-[10px] text-white/40 block">Cannot be 0 J (Kelvin-Planck)</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-emerald-500/30 text-center">
          <span className="text-[10px] font-mono text-emerald-400/80 block flex items-center justify-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            Second Law Status
          </span>
          <span className={`text-base sm:text-lg font-bold font-mono ${isSecondLawViolated ? 'text-rose-400' : 'text-emerald-400'}`}>
            {isSecondLawViolated ? 'VIOLATED' : 'PHYSICALLY VALID'}
          </span>
          <span className="text-[10px] text-white/40 block">η ≤ η_Carnot</span>
        </div>
      </div>
    </div>
  );
}
