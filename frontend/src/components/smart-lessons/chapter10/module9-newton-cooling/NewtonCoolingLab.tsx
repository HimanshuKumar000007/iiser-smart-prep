import { useState, useEffect } from 'react';
import { RotateCcw, Play, Pause, Activity, TrendingDown, Clock, Info } from 'lucide-react';

export function NewtonCoolingLab() {
  const [t0, setT0] = useState<number>(85.0); // 85°C initial
  const [tS, setTS] = useState<number>(25.0); // 25°C ambient
  const [kRate, setKRate] = useState<number>(0.015); // s^-1 cooling constant
  const [elapsedTimeS, setElapsedTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showApproximation, setShowApproximation] = useState<boolean>(true);

  // Time constant and half-life:
  const tauSec = 1 / kRate;
  const halfLifeSec = Math.log(2) / kRate;

  // Exact Temperature at elapsed time t:
  // T(t) = T_s + (T_0 - T_s) * exp(-k * t)
  const currentTempC = tS + (t0 - tS) * Math.exp(-kRate * elapsedTimeS);
  const currentExcessC = currentTempC - tS;
  const instantaneousCoolingRate = -kRate * currentExcessC; // °C/s

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setElapsedTimeS((prev) => {
          if (prev >= 200) {
            setIsPlaying(false);
            return 200;
          }
          return prev + 1;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Generate SVG curve points for T(t) from t = 0 to 200 s
  // t: 0 to 200 s -> X: 40 to 360
  // T: 20 to 90°C -> Y: 180 to 20
  const mapTimeX = (t: number) => 40 + (t / 200) * 320;
  const mapTempY = (tVal: number) => 180 - ((tVal - 20) / 70) * 160;

  const curvePoints = Array.from({ length: 41 }, (_, i) => {
    const t = i * 5;
    const temp = tS + (t0 - tS) * Math.exp(-kRate * t);
    return { t, temp };
  });

  const pathD = curvePoints.reduce((acc, pt, idx) => {
    const x = mapTimeX(pt.t);
    const y = mapTempY(pt.temp);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  const currentX = mapTimeX(elapsedTimeS);
  const currentY = mapTempY(currentTempC);
  const ambientY = mapTempY(tS);

  const handleReset = () => {
    setIsPlaying(false);
    setElapsedTimeS(0);
    setT0(85.0);
    setTS(25.0);
    setKRate(0.015);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <TrendingDown className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Newton&apos;s Law of Cooling &amp; Exponential Decay Lab
            </h4>
            <p className="text-[11.5px] text-white/50">
              Interactive cooling curves: {'T(t) = T_s + (T_0 - T_s)e^{-kt}'} with instantaneous rate tangent {'\\frac{dT}{dt} = -k(T - T_s)'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 text-black text-xs font-bold hover:bg-amber-400 transition-all cursor-pointer shadow-md shadow-amber-500/20"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : elapsedTimeS >= 200 ? 'Replay' : 'Run Cooling'}</span>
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

      {/* Main SVG Curve Plot */}
      <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
          <span className="font-mono font-bold uppercase tracking-wider text-amber-400">
            Real-Time Temperature vs Elapsed Time Curve
          </span>
          <div className="flex items-center gap-2 font-mono">
            <span className="text-white/60">Current Temp:</span>
            <span className="text-base font-extrabold text-amber-300">
              {currentTempC.toFixed(2)}°C
            </span>
            <span className="text-white/40 text-[11px]">
              (Excess: +{currentExcessC.toFixed(2)}°C)
            </span>
          </div>
        </div>

        {/* SVG Curve Canvas */}
        <div className="w-full flex justify-center py-2 bg-black/40 rounded-xl border border-white/5">
          <svg viewBox="0 0 380 200" className="w-full max-w-xl h-52 select-none">
            {/* Ambient Temperature Horizontal Asymptote Line */}
            <line x1="40" y1={ambientY} x2="360" y2={ambientY} stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 2" />
            <text x="260" y={ambientY - 5} fill="#3b82f6" fontSize="8" fontFamily="monospace">
              Ambient T_s = {tS}°C
            </text>

            {/* Axes */}
            <line x1="40" y1="180" x2="360" y2="180" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="40" y1="20" x2="40" y2="180" stroke="#94a3b8" strokeWidth="1.5" />

            {/* Labels */}
            <text x="330" y="195" fill="#94a3b8" fontSize="9" fontFamily="monospace">Time (s)</text>
            <text x="12" y="25" fill="#94a3b8" fontSize="9" fontFamily="monospace">T (°C)</text>

            {/* Axis Ticks */}
            <text x="38" y="192" fill="#64748b" fontSize="8" fontFamily="monospace">0</text>
            <text x="115" y="192" fill="#64748b" fontSize="8" fontFamily="monospace">50</text>
            <text x="195" y="192" fill="#64748b" fontSize="8" fontFamily="monospace">100</text>
            <text x="275" y="192" fill="#64748b" fontSize="8" fontFamily="monospace">150</text>
            <text x="350" y="192" fill="#64748b" fontSize="8" fontFamily="monospace">200</text>

            <text x="22" y="182" fill="#64748b" fontSize="8" fontFamily="monospace">20°</text>
            <text x="22" y="136" fill="#64748b" fontSize="8" fontFamily="monospace">40°</text>
            <text x="22" y="90" fill="#64748b" fontSize="8" fontFamily="monospace">60°</text>
            <text x="22" y="44" fill="#64748b" fontSize="8" fontFamily="monospace">80°</text>

            {/* Exponential Curve Path */}
            <path d={pathD} fill="none" stroke="#f59e0b" strokeWidth="2.5" />

            {/* Active Moving Point */}
            <circle cx={currentX} cy={currentY} r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
            <line x1={currentX} y1="180" x2={currentX} y2={currentY} stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="40" y1={currentY} x2={currentX} y2={currentY} stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" />
          </svg>
        </div>

        {/* Time Scrubber */}
        <div className="space-y-1.5 font-sans text-xs">
          <div className="flex justify-between items-center text-white/80">
            <span className="font-bold">Elapsed Cooling Time (t):</span>
            <span className="font-mono text-amber-300 font-bold text-sm">{elapsedTimeS} s / 200 s</span>
          </div>
          <input
            type="range"
            min="0"
            max="200"
            step="1"
            value={elapsedTimeS}
            onChange={(e) => setElapsedTimeS(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 h-2 bg-white/10 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* Parameter Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-white/5 border border-white/10 font-sans text-xs">
        <div className="space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Initial Temperature (T₀):</span>
            <span className="font-mono text-amber-300 font-bold">{t0}°C</span>
          </div>
          <input
            type="range"
            min="50"
            max="100"
            step="1"
            value={t0}
            onChange={(e) => setT0(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Surroundings Temp (T_s):</span>
            <span className="font-mono text-blue-300 font-bold">{tS}°C</span>
          </div>
          <input
            type="range"
            min="10"
            max="35"
            step="1"
            value={tS}
            onChange={(e) => setTS(parseInt(e.target.value, 10))}
            className="w-full accent-blue-500 h-1.5 bg-white/10 rounded cursor-pointer"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Cooling Constant (k):</span>
            <span className="font-mono text-purple-300 font-bold">{kRate.toFixed(3)} s⁻¹</span>
          </div>
          <input
            type="range"
            min="0.005"
            max="0.040"
            step="0.001"
            value={kRate}
            onChange={(e) => setKRate(parseFloat(e.target.value))}
            className="w-full accent-purple-500 h-1.5 bg-white/10 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* Calculated Results Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Instantaneous dT/dt</span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {instantaneousCoolingRate.toFixed(3)} °C/s
          </span>
          <span className="text-[10px] text-white/40 block">{(instantaneousCoolingRate * 60).toFixed(2)} °C/min</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Thermal Half-Life t_1/2</span>
          <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {halfLifeSec.toFixed(1)} s
          </span>
          <span className="text-[10px] text-white/40 block">t_1/2 = ln(2)/k</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Time Constant τ = 1/k</span>
          <span className="text-base sm:text-lg font-bold font-mono text-purple-300">
            {tauSec.toFixed(1)} s
          </span>
          <span className="text-[10px] text-white/40 block">Cools by 63.2%</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Excess Remaining</span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">
            {(((currentTempC - tS) / (t0 - tS)) * 100).toFixed(1)}%
          </span>
          <span className="text-[10px] text-white/40 block">exp(-kt) factor</span>
        </div>
      </div>
    </div>
  );
}
