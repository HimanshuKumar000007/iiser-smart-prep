import { useState, useMemo } from 'react';
import { Layers, Activity, Compass, ArrowUp, ArrowDown, Eye, CheckCircle2 } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function KinematicDerivationGraphWidget() {
  const [activeTab, setActiveTab] = useState<'derivation' | 'gravity'>('derivation');

  // Derivation Tab State
  const [uVal, setUVal] = useState<number>(4);
  const [aVal, setAVal] = useState<number>(2);
  const [tVal, setTVal] = useState<number>(4);

  // Free Fall Tab State
  const [launchU, setLaunchU] = useState<number>(20);
  const [fallTime, setFallTime] = useState<number>(2.0);
  const g = 10; // m/s² for clean educational numbers

  // Derivation calculations
  const vFinal = uVal + aVal * tVal;
  const rectArea = uVal * tVal;
  const triArea = 0.5 * aVal * tVal * tVal;
  const totalDisplacement = rectArea + triArea;

  // Free Fall calculations
  const tApex = launchU / g;
  const hMax = (launchU * launchU) / (2 * g);
  const totalFlight = (2 * launchU) / g;

  const currentFallV = launchU - g * fallTime;
  const currentFallY = Math.max(0, launchU * fallTime - 0.5 * g * fallTime * fallTime);

  // SVG parameters for Derivation Graph
  const svgW = 500;
  const svgH = 220;
  const margin = { top: 20, right: 25, bottom: 35, left: 45 };
  const pW = svgW - margin.left - margin.right;
  const pH = svgH - margin.top - margin.bottom;

  const maxT = 6;
  const maxV = 20;

  const sT = (t: number) => margin.left + (t / maxT) * pW;
  const sV = (v: number) => margin.top + pH - (v / maxV) * pH;

  const rectPath = `M ${sT(0)} ${sV(0)} L ${sT(0)} ${sV(uVal)} L ${sT(tVal)} ${sV(uVal)} L ${sT(tVal)} ${sV(0)} Z`;
  const triPath = `M ${sT(0)} ${sV(uVal)} L ${sT(tVal)} ${sV(vFinal)} L ${sT(tVal)} ${sV(uVal)} Z`;

  return (
    <div className="p-3 sm:p-6 rounded-2xl bg-[#090D1E] border border-cyan-500/25 space-y-3.5 sm:space-y-5 shadow-xl">
      {/* Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 shrink-0" />
          <h4 className="text-sm sm:text-[15px] font-bold text-white font-heading">
            Interactive Kinematics Laboratory
          </h4>
        </div>
        <div className="grid grid-cols-2 gap-1 p-1 bg-[#060914] rounded-xl border border-white/10 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('derivation')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all cursor-pointer text-center ${
              activeTab === 'derivation'
                ? 'bg-cyan-500 text-black shadow-md font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <span className="hidden xs:inline">v–t Trapezoid Decomposer</span>
            <span className="xs:hidden">v–t Decomposer</span>
          </button>
          <button
            onClick={() => setActiveTab('gravity')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all cursor-pointer text-center ${
              activeTab === 'gravity'
                ? 'bg-violet-500 text-white shadow-md font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <span className="hidden xs:inline">Vertical Free Fall Apex</span>
            <span className="xs:hidden">Free Fall Apex</span>
          </button>
        </div>
      </div>

      {activeTab === 'derivation' ? (
        /* ── VIEW 1: v-t TRAPEZOID DECOMPOSER ── */
        <div className="space-y-4">
          <div className="text-xs sm:text-[13px] text-white/70 leading-relaxed">
            This geometric proof shows how displacement <span className="font-mono text-cyan-300">s = ut + ½at²</span> emerges directly from decomposing the area under the linear velocity curve into a constant-velocity rectangle (<span className="font-mono text-cyan-300">u·t</span>) and an accelerated triangle (<span className="font-mono text-violet-300">½a·t²</span>).
          </div>

          {/* SVG Graph */}
          <div className="w-full overflow-x-auto bg-[#060914] rounded-xl border border-white/5 p-2">
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full max-w-[540px] mx-auto select-none">
              {/* Axes */}
              <line x1={margin.left} y1={margin.top + pH} x2={margin.left + pW + 10} y2={margin.top + pH} stroke="#94a3b8" strokeWidth="1.5" />
              <line x1={margin.left} y1={margin.top - 5} x2={margin.left} y2={margin.top + pH} stroke="#94a3b8" strokeWidth="1.5" />

              {/* Shaded Rectangle (u · t) */}
              <path d={rectPath} fill="#06b6d4" fillOpacity="0.25" stroke="#06b6d4" strokeWidth="1" strokeDasharray="3 3" />

              {/* Shaded Triangle (½ a · t²) */}
              <path d={triPath} fill="#8b5cf6" fillOpacity="0.28" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3 3" />

              {/* Linear Velocity Line */}
              <line
                x1={sT(0)}
                y1={sV(uVal)}
                x2={sT(tVal)}
                y2={sV(vFinal)}
                stroke="#38bdf8"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Droplines */}
              <line x1={sT(tVal)} y1={sV(vFinal)} x2={sT(tVal)} y2={margin.top + pH} stroke="#ffffff" strokeOpacity="0.3" strokeDasharray="2 2" />
              <line x1={margin.left} y1={sV(uVal)} x2={sT(tVal)} y2={sV(uVal)} stroke="#06b6d4" strokeOpacity="0.4" strokeDasharray="2 2" />
              <line x1={margin.left} y1={sV(vFinal)} x2={sT(tVal)} y2={sV(vFinal)} stroke="#8b5cf6" strokeOpacity="0.4" strokeDasharray="2 2" />

              {/* Area Labels inside shapes */}
              <text x={sT(tVal * 0.45)} y={sV(uVal * 0.5) + 4} fill="#22d3ee" fontSize="12" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                Area 1: u · t ({rectArea.toFixed(1)} m)
              </text>
              <text x={sT(tVal * 0.65)} y={sV(uVal + (vFinal - uVal) * 0.35)} fill="#c084fc" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                Area 2: ½at² ({triArea.toFixed(1)} m)
              </text>

              {/* Axis labels */}
              <text x={margin.left + pW + 12} y={margin.top + pH + 4} fill="#94a3b8" fontSize="10.5" fontFamily="monospace">t (s)</text>
              <text x={margin.left - 5} y={margin.top - 8} fill="#94a3b8" fontSize="10.5" fontFamily="monospace" textAnchor="end">v (m/s)</text>

              {/* Coordinate readouts on axes */}
              <text x={sT(0) - 6} y={sV(uVal) + 4} fill="#22d3ee" fontSize="10" fontFamily="monospace" textAnchor="end">u = {uVal}</text>
              <text x={sT(0) - 6} y={sV(vFinal) + 4} fill="#c084fc" fontSize="10" fontFamily="monospace" textAnchor="end">v = {vFinal}</text>
              <text x={sT(tVal)} y={margin.top + pH + 15} fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle">t = {tVal} s</text>
            </svg>
          </div>

          {/* Controls Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-1">
              <div className="flex justify-between text-xs text-white/70">
                <span>Initial Velocity u:</span>
                <span className="font-mono text-cyan-300 font-bold">{uVal} m/s</span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                step="1"
                value={uVal}
                onChange={(e) => setUVal(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-400 h-2 sm:h-1.5 bg-white/10 rounded cursor-pointer touch-pan-x py-1"
              />
            </div>
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-1">
              <div className="flex justify-between text-xs text-white/70">
                <span>Acceleration a:</span>
                <span className="font-mono text-violet-300 font-bold">{aVal} m/s²</span>
              </div>
              <input
                type="range"
                min="1"
                max="4"
                step="1"
                value={aVal}
                onChange={(e) => setAVal(parseInt(e.target.value, 10))}
                className="w-full accent-violet-400 h-2 sm:h-1.5 bg-white/10 rounded cursor-pointer touch-pan-x py-1"
              />
            </div>
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-1">
              <div className="flex justify-between text-xs text-white/70">
                <span>Time Interval t:</span>
                <span className="font-mono text-emerald-400 font-bold">{tVal} s</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={tVal}
                onChange={(e) => setTVal(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-400 h-2 sm:h-1.5 bg-white/10 rounded cursor-pointer touch-pan-x py-1"
              />
            </div>
          </div>

          {/* Summation Result Card */}
          <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-r from-cyan-950/20 via-[#070A18] to-violet-950/20 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 text-center sm:text-left">
            <div>
              <span className="text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-white/50 block font-heading">
                Total Displacement s = ut + ½at²
              </span>
              <span className="text-[15px] sm:text-[17px] font-mono font-bold text-white">
                s = {rectArea.toFixed(1)}m + {triArea.toFixed(1)}m = <span className="text-emerald-400">{totalDisplacement.toFixed(1)} m</span>
              </span>
            </div>
            <div className="text-xs font-mono text-white/70 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
              Final Velocity v = <span className="text-cyan-300 font-bold">{vFinal} m/s</span>
            </div>
          </div>
        </div>
      ) : (
        /* ── VIEW 2: VERTICAL FREE FALL APEX EXPLORER ── */
        <div className="space-y-4">
          <div className="text-xs sm:text-[13px] text-white/70 leading-relaxed">
            A stone is tossed straight upward with initial velocity <span className="font-mono text-cyan-300">u</span>. Notice what happens at the very peak of the trajectory: <span className="font-mono text-amber-300">v = 0</span>, but the acceleration is <strong>STILL a = -g = -10 m/s² downward!</strong>
          </div>

          {/* Telemetry Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 text-center">
            <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
              <span className="text-[10px] sm:text-[10.5px] text-white/50 block font-heading uppercase truncate">Launch Speed u</span>
              <span className="text-[15px] sm:text-[16px] font-mono font-bold text-cyan-300">{launchU} m/s</span>
            </div>
            <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
              <span className="text-[10px] sm:text-[10.5px] text-white/50 block font-heading uppercase truncate">Max Height H</span>
              <span className="text-[15px] sm:text-[16px] font-mono font-bold text-emerald-400">{hMax.toFixed(1)} m</span>
            </div>
            <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
              <span className="text-[10px] sm:text-[10.5px] text-white/50 block font-heading uppercase truncate">Apex Time t_up</span>
              <span className="text-[15px] sm:text-[16px] font-mono font-bold text-amber-300">{tApex.toFixed(1)} s</span>
            </div>
            <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
              <span className="text-[10px] sm:text-[10.5px] text-white/50 block font-heading uppercase truncate">Total Flight T</span>
              <span className="text-[15px] sm:text-[16px] font-mono font-bold text-violet-300">{totalFlight.toFixed(1)} s</span>
            </div>
          </div>

          {/* Current State Indicator */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-[#070A18] border border-white/10 space-y-2.5 sm:space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/70">Elapsed Time:</span>
              <span className="font-mono font-bold text-cyan-300">{fallTime.toFixed(2)}s (Max: {totalFlight.toFixed(1)}s)</span>
            </div>
            <input
              type="range"
              min="0"
              max={totalFlight}
              step="0.05"
              value={fallTime}
              onChange={(e) => setFallTime(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 h-2 sm:h-1.5 bg-white/10 rounded cursor-pointer touch-pan-x py-1"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5 pt-1 text-center font-mono text-xs sm:text-sm">
              <div className="p-2 sm:p-2.5 rounded-lg bg-[#050712] border border-white/5">
                <span className="text-[10.5px] sm:text-[11px] text-white/50 block font-sans">Current Height y(t):</span>
                <span className="text-emerald-300 font-bold">{currentFallY.toFixed(2)} m</span>
              </div>
              <div className="p-2 sm:p-2.5 rounded-lg bg-[#050712] border border-white/5">
                <span className="text-[10.5px] sm:text-[11px] text-white/50 block font-sans">Velocity v(t):</span>
                <span className={`font-bold ${
                  Math.abs(currentFallV) < 0.2 ? 'text-amber-400' : currentFallV > 0 ? 'text-cyan-300' : 'text-rose-400'
                }`}>
                  {currentFallV > 0.05 ? `+${currentFallV.toFixed(2)}` : currentFallV.toFixed(2)} m/s
                </span>
              </div>
              <div className="p-2 sm:p-2.5 rounded-lg bg-[#050712] border border-white/5">
                <span className="text-[10.5px] sm:text-[11px] text-white/50 block font-sans">Acceleration a:</span>
                <span className="text-rose-400 font-bold">-10.0 m/s² (Constant!)</span>
              </div>
            </div>
          </div>

          {/* Apex Insight Alert */}
          <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs sm:text-[12.5px] leading-relaxed text-amber-200/90 flex items-start gap-2.5">
            <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0 mt-1" />
            <p>
              <strong>Classic IISER IAT Trap:</strong> When the stone reaches its highest altitude (<span className="font-mono text-white">{hMax.toFixed(1)} m</span> at <span className="font-mono text-white">{tApex.toFixed(1)} s</span>), its velocity is zero (<span className="font-mono text-white">v = 0</span>). Many students incorrectly choose "a = 0". The gravitational attraction does not vanish! The acceleration remains strictly <span className="font-mono text-rose-300">a = -g = -9.8 m/s²</span> downward at the apex.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
