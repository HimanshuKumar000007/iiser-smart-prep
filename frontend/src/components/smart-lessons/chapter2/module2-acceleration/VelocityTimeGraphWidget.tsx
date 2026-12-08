import { useState, useMemo } from 'react';
import { Activity, Eye, TrendingUp, AlertTriangle } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function VelocityTimeGraphWidget() {
  const [time, setTime] = useState<number>(3.0);

  // Velocity function: v(t) = 8 - 2t  (constant acceleration a = -2 m/s²)
  // Crosses v = 0 at t = 4.0 s.
  // For t < 4: v > 0 (positive direction)
  // For t > 4: v < 0 (negative direction)
  // a = dv/dt = -2 m/s² (constant negative acceleration)
  const computeState = (t: number) => {
    const v = 8 - 2 * t;
    const a = -2;
    const speed = Math.abs(v);

    // Displacement = integral from 0 to t of (8 - 2τ) dτ = 8t - t²
    const displacement = 8 * t - t * t;

    // Total distance = integral of |v|
    let distance = 0;
    if (t <= 4) {
      distance = 8 * t - t * t;
    } else {
      const distTo4 = 8 * 4 - 16; // 16 m
      const distFrom4 = Math.abs(8 * (t - 4) - (t * t - 16)); // or 0.5 * 2 * (t - 4)^2 = (t - 4)^2
      distance = distTo4 + (t - 4) * (t - 4);
    }

    const isSpeedingUp = (v * a) > 0.05;
    const isSlowingDown = (v * a) < -0.05;
    const isStationary = Math.abs(v) <= 0.05;

    return { v, a, speed, displacement, distance, isSpeedingUp, isSlowingDown, isStationary };
  };

  const { v, a, speed, displacement, distance, isSpeedingUp, isSlowingDown, isStationary } = useMemo(
    () => computeState(time),
    [time]
  );

  // SVG parameters
  const svgWidth = 520;
  const svgHeight = 240;
  const margin = { top: 25, right: 30, bottom: 40, left: 45 };
  const plotWidth = svgWidth - margin.left - margin.right;
  const plotHeight = svgHeight - margin.top - margin.bottom;

  // Domain: t in [0, 6] s; v in [-6, +10] m/s
  const tMax = 6;
  const vMin = -6;
  const vMax = 10;
  const vRange = vMax - vMin;

  const scaleT = (tVal: number) => margin.left + (tVal / tMax) * plotWidth;
  const scaleV = (vVal: number) => margin.top + ((vMax - vVal) / vRange) * plotHeight;
  const zeroV_Y = scaleV(0);

  // Line points
  const lineP1 = { x: scaleT(0), y: scaleV(8) };
  const lineP2 = { x: scaleT(6), y: scaleV(-4) };

  // Shaded area path from 0 to time
  const areaPath = useMemo(() => {
    if (time <= 4) {
      // Single triangle/trapezoid above axis
      const pStart = `${scaleT(0)} ${zeroV_Y}`;
      const pTopLeft = `${scaleT(0)} ${scaleV(8)}`;
      const pTopRight = `${scaleT(time)} ${scaleV(8 - 2 * time)}`;
      const pEnd = `${scaleT(time)} ${zeroV_Y}`;
      return `M ${pStart} L ${pTopLeft} L ${pTopRight} L ${pEnd} Z`;
    } else {
      // Positive triangle (0 to 4) plus negative triangle (4 to time)
      const posTri = `M ${scaleT(0)} ${zeroV_Y} L ${scaleT(0)} ${scaleV(8)} L ${scaleT(4)} ${zeroV_Y} Z`;
      const negTri = `M ${scaleT(4)} ${zeroV_Y} L ${scaleT(time)} ${scaleV(8 - 2 * time)} L ${scaleT(time)} ${zeroV_Y} Z`;
      return { posTri, negTri };
    }
  }, [time]);

  return (
    <div className="p-3 sm:p-6 rounded-2xl bg-[#090D1E] border border-cyan-500/25 space-y-3.5 sm:space-y-5 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-violet-500/20 border border-violet-500/40 flex items-center justify-center text-violet-300 shrink-0">
            <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-[15px] font-bold text-white font-heading leading-tight">
              Interactive Velocity–Time Graph: Slope & Signed Area
            </h4>
            <p className="text-[11px] sm:text-[12px] text-white/50 leading-tight">
              Observe how slope determines acceleration while signed area determines displacement
            </p>
          </div>
        </div>
        <span className="text-[10.5px] sm:text-[11px] font-mono text-violet-300 bg-violet-950/40 px-2.5 py-0.5 sm:py-1 rounded-full border border-violet-500/30 self-start sm:self-auto shrink-0">
          v(t) = 8 - 2t m/s
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="w-full overflow-x-auto bg-[#060914] rounded-xl border border-white/5 p-2">
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full max-w-[560px] mx-auto select-none">
          {/* Zero velocity axis line (highlighted) */}
          <line
            x1={margin.left}
            y1={zeroV_Y}
            x2={margin.left + plotWidth}
            y2={zeroV_Y}
            stroke="#ffffff"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />

          {/* Grid lines */}
          {[-4, 0, 4, 8].map((vVal) => (
            <line
              key={vVal}
              x1={margin.left}
              y1={scaleV(vVal)}
              x2={margin.left + plotWidth}
              y2={scaleV(vVal)}
              stroke="#ffffff"
              strokeOpacity="0.05"
              strokeDasharray="3 3"
            />
          ))}
          {[1, 2, 3, 4, 5, 6].map((tVal) => (
            <line
              key={tVal}
              x1={scaleT(tVal)}
              y1={margin.top}
              x2={scaleT(tVal)}
              y2={margin.top + plotHeight}
              stroke="#ffffff"
              strokeOpacity="0.05"
              strokeDasharray="3 3"
            />
          ))}

          {/* Shaded Areas */}
          {typeof areaPath === 'string' ? (
            <path d={areaPath} fill="#10b981" fillOpacity="0.25" />
          ) : (
            <>
              <path d={areaPath.posTri} fill="#10b981" fillOpacity="0.25" />
              <path d={areaPath.negTri} fill="#f43f5e" fillOpacity="0.25" />
            </>
          )}

          {/* Axes */}
          <line
            x1={margin.left}
            y1={margin.top + plotHeight}
            x2={margin.left + plotWidth + 10}
            y2={margin.top + plotHeight}
            stroke="#94a3b8"
            strokeWidth="1.5"
          />
          <line
            x1={margin.left}
            y1={margin.top - 5}
            x2={margin.left}
            y2={margin.top + plotHeight}
            stroke="#94a3b8"
            strokeWidth="1.5"
          />

          {/* Labels */}
          <text
            x={margin.left + plotWidth + 12}
            y={margin.top + plotHeight + 4}
            fill="#94a3b8"
            fontSize="11"
            fontFamily="monospace"
          >
            t (s)
          </text>
          <text
            x={margin.left - 5}
            y={margin.top - 10}
            fill="#94a3b8"
            fontSize="11"
            fontFamily="monospace"
            textAnchor="end"
          >
            v (m/s)
          </text>

          {/* Ticks */}
          {[0, 2, 4, 6].map((tVal) => (
            <text
              key={tVal}
              x={scaleT(tVal)}
              y={margin.top + plotHeight + 16}
              fill="#64748b"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="middle"
            >
              {tVal}
            </text>
          ))}
          {[-4, 0, 4, 8].map((vVal) => (
            <text
              key={vVal}
              x={margin.left - 8}
              y={scaleV(vVal) + 3}
              fill="#64748b"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="end"
            >
              {vVal}
            </text>
          ))}

          {/* Velocity line */}
          <line
            x1={lineP1.x}
            y1={lineP1.y}
            x2={lineP2.x}
            y2={lineP2.y}
            stroke="#818cf8"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Current point P */}
          <circle
            cx={scaleT(time)}
            cy={scaleV(v)}
            r="6"
            fill="#38bdf8"
            stroke="#060914"
            strokeWidth="2"
          />

          {/* Turning point marker at t = 4 s */}
          <circle cx={scaleT(4)} cy={zeroV_Y} r="3.5" fill="#f59e0b" />
          <text
            x={scaleT(4)}
            y={zeroV_Y - 8}
            fill="#f59e0b"
            fontSize="9.5"
            fontFamily="sans-serif"
            fontWeight="bold"
            textAnchor="middle"
          >
            v = 0 (Turning Point)
          </text>

          {/* Annotations for areas */}
          <text
            x={scaleT(1.8)}
            y={zeroV_Y - 18}
            fill="#34d399"
            fontSize="11"
            fontFamily="sans-serif"
            fontWeight="bold"
          >
            + Area (Displacement &gt; 0)
          </text>
          {time > 4.2 && (
            <text
              x={scaleT(4.5)}
              y={zeroV_Y + 22}
              fill="#fb7185"
              fontSize="11"
              fontFamily="sans-serif"
              fontWeight="bold"
            >
              - Area (Displacement &lt; 0)
            </text>
          )}
        </svg>
      </div>

      {/* Numerical Telemetry */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 text-center">
        <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
          <span className="text-[10px] sm:text-[11px] text-white/50 block font-heading uppercase truncate">Velocity v(t)</span>
          <span className={`text-[15px] sm:text-[17px] font-mono font-bold ${v >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {v >= 0 ? `+${v.toFixed(1)}` : v.toFixed(1)} m/s
          </span>
        </div>
        <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
          <span className="text-[10px] sm:text-[11px] text-white/50 block font-heading uppercase truncate">Acceleration a</span>
          <span className="text-[15px] sm:text-[17px] font-mono font-bold text-rose-400">-2.0 m/s²</span>
        </div>
        <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
          <span className="text-[10px] sm:text-[11px] text-white/50 block font-heading uppercase truncate">Net Displacement Δx</span>
          <span className="text-[15px] sm:text-[17px] font-mono font-bold text-cyan-300">
            {displacement >= 0 ? `+${displacement.toFixed(1)}` : displacement.toFixed(1)} m
          </span>
        </div>
        <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
          <span className="text-[10px] sm:text-[11px] text-white/50 block font-heading uppercase truncate">Total Distance d</span>
          <span className="text-[15px] sm:text-[17px] font-mono font-bold text-amber-300">{distance.toFixed(1)} m</span>
        </div>
      </div>

      {/* Dynamic 4-Case Speed Status Badge */}
      <div className={`p-3.5 sm:p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 ${
        isStationary
          ? 'bg-amber-950/20 border-amber-500/30 text-amber-300'
          : isSlowingDown
          ? 'bg-rose-950/20 border-rose-500/30 text-rose-300'
          : 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
      }`}>
        <div className="flex items-start sm:items-center gap-2 sm:gap-2.5">
          <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5 sm:mt-0" />
          <div className="space-y-0.5 text-xs sm:text-sm">
            <span className="font-bold uppercase tracking-wide block leading-snug">
              {isStationary
                ? 'Case: Momentary Rest at Turning Point (v = 0)'
                : isSlowingDown
                ? 'Case: Slowing Down (v & a have OPPOSITE signs)'
                : 'Case: Speeding Up (v & a have SAME sign!)'}
            </span>
            <span className="text-white/70 block text-[11px] sm:text-xs leading-relaxed">
              {time < 4
                ? 'v > 0 (right) and a < 0 (left) ⟹ Speed drops from 8 m/s toward 0.'
                : time === 4
                ? 'Car reaches furthest point (+16 m). Instantaneous speed is 0.'
                : 'v < 0 (left) and a < 0 (left) ⟹ SPEED INCREASES from 0 toward 4 m/s in negative direction!'}
            </span>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold self-start sm:self-auto shrink-0 bg-white/10 text-white">
          Speed = {speed.toFixed(1)} m/s
        </span>
      </div>

      {/* Slider */}
      <div className="space-y-1.5 sm:space-y-2 pt-1">
        <div className="flex items-center justify-between text-[11px] sm:text-[12px] font-medium text-white/70">
          <span className="flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Select Time t:</span>
          </span>
          <span className="font-mono text-cyan-300 font-bold">{time.toFixed(1)} s</span>
        </div>
        <input
          type="range"
          min="0"
          max="6.0"
          step="0.1"
          value={time}
          onChange={(e) => setTime(parseFloat(e.target.value))}
          className="w-full accent-violet-400 h-2 sm:h-1.5 bg-white/10 rounded-lg cursor-pointer touch-pan-x py-1"
        />
        <div className="flex justify-between text-[9.5px] sm:text-[10px] font-mono text-white/40">
          <span>t = 0.0s (+8 m/s)</span>
          <span>
            <span className="hidden sm:inline">t = 4.0 s (Turning point, v = 0)</span>
            <span className="sm:hidden">t = 4s (Turn, v=0)</span>
          </span>
          <span>t = 6.0s (-4 m/s)</span>
        </div>
      </div>
    </div>
  );
}
