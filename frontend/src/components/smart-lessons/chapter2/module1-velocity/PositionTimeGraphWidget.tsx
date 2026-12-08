import { useState, useMemo } from 'react';
import { Eye, Activity, Play, Pause, RotateCcw } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function PositionTimeGraphWidget() {
  const [time, setTime] = useState<number>(2.0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Position function: x(t) = -0.5 * t^2 + 4 * t  (a smooth concave curve)
  // v(t) = dx/dt = -t + 4
  // Turning point at t = 4 s, where v = 0 and x reaches maximum 8 m.
  const computeState = (t: number) => {
    const x = -0.5 * t * t + 4 * t;
    const v = -t + 4;
    const speed = Math.abs(v);
    return { x, v, speed };
  };

  const { x, v, speed } = useMemo(() => computeState(time), [time]);

  // Graph dimensions
  const svgWidth = 520;
  const svgHeight = 240;
  const margin = { top: 25, right: 30, bottom: 40, left: 45 };
  const plotWidth = svgWidth - margin.left - margin.right;
  const plotHeight = svgHeight - margin.top - margin.bottom;

  // Domain: t in [0, 7] s, x in [0, 9] m
  const tMax = 7;
  const xMax = 9;

  const scaleT = (tVal: number) => margin.left + (tVal / tMax) * plotWidth;
  const scaleX = (xVal: number) => margin.top + plotHeight - (xVal / xMax) * plotHeight;

  // Generate curve path
  const curvePoints = useMemo(() => {
    const pts: string[] = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const tVal = (i / steps) * tMax;
      const xVal = Math.max(0, -0.5 * tVal * tVal + 4 * tVal);
      const px = scaleT(tVal);
      const py = scaleX(xVal);
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  // Tangent line at current time
  const tangentLine = useMemo(() => {
    const pt = scaleT(time);
    const px = scaleX(x);
    // Slope in data units: m_data = v = dx/dt
    // Convert to pixel slope: dy_px/dt_data = - (plotHeight / xMax) * m_data
    // dt_px/dt_data = (plotWidth / tMax)
    // Pixel slope: m_px = dy_px / dt_px = - (plotHeight / xMax) / (plotWidth / tMax) * v
    const scaleFactor = (plotHeight / xMax) / (plotWidth / tMax);
    const mPx = -scaleFactor * v;

    const deltaT = 1.6; // extend tangent by 1.6 seconds on either side
    const x1 = pt - (deltaT / tMax) * plotWidth;
    const y1 = px - mPx * ((deltaT / tMax) * plotWidth);
    const x2 = pt + (deltaT / tMax) * plotWidth;
    const y2 = px + mPx * ((deltaT / tMax) * plotWidth);

    return { x1, y1, x2, y2, pt, px };
  }, [time, x, v]);

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { displayMode: false, throwOnError: false, output: 'html' });
    } catch {
      return latex;
    }
  };

  return (
    <div className="p-3 sm:p-6 rounded-2xl bg-[#090D1E] border border-cyan-500/25 space-y-3.5 sm:space-y-5 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 shrink-0">
            <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-[15px] font-bold text-white font-heading leading-tight">
              Interactive Position–Time Curve & Tangent Slope
            </h4>
            <p className="text-[11px] sm:text-[12px] text-white/50 leading-tight">
              Drag time slider to see instantaneous velocity <span className="font-mono text-cyan-300">v = dx/dt</span> as tangent slope
            </p>
          </div>
        </div>
        <span className="text-[10.5px] sm:text-[11px] font-mono text-cyan-400 bg-cyan-950/40 px-2.5 py-0.5 sm:py-1 rounded-full border border-cyan-500/30 self-start sm:self-auto shrink-0">
          x(t) = -0.5t² + 4t
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="w-full overflow-x-auto bg-[#060914] rounded-xl border border-white/5 p-2">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full max-w-[560px] mx-auto select-none"
        >
          {/* Grid lines */}
          {[2, 4, 6, 8].map((yVal) => (
            <line
              key={yVal}
              x1={margin.left}
              y1={scaleX(yVal)}
              x2={margin.left + plotWidth}
              y2={scaleX(yVal)}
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

          {/* Axis Labels */}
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
            x (m)
          </text>

          {/* Tick values */}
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
          {[0, 2, 4, 6, 8].map((xVal) => (
            <text
              key={xVal}
              x={margin.left - 8}
              y={scaleX(xVal) + 3}
              fill="#64748b"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="end"
            >
              {xVal}
            </text>
          ))}

          {/* Position curve x(t) */}
          <path
            d={curvePoints}
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Tangent line */}
          <line
            x1={tangentLine.x1}
            y1={tangentLine.y1}
            x2={tangentLine.x2}
            y2={tangentLine.y2}
            stroke={v > 0 ? '#10b981' : v === 0 ? '#f59e0b' : '#f43f5e'}
            strokeWidth="2"
            strokeDasharray="4 3"
          />

          {/* Drop lines for point P */}
          <line
            x1={tangentLine.pt}
            y1={tangentLine.px}
            x2={tangentLine.pt}
            y2={margin.top + plotHeight}
            stroke="#38bdf8"
            strokeOpacity="0.4"
            strokeDasharray="2 2"
          />
          <line
            x1={margin.left}
            y1={tangentLine.px}
            x2={tangentLine.pt}
            y2={tangentLine.px}
            stroke="#38bdf8"
            strokeOpacity="0.4"
            strokeDasharray="2 2"
          />

          {/* Active point P */}
          <circle
            cx={tangentLine.pt}
            cy={tangentLine.px}
            r="6"
            fill="#38bdf8"
            stroke="#060914"
            strokeWidth="2"
          />

          {/* Peak marker at t=4, x=8 */}
          <circle
            cx={scaleT(4)}
            cy={scaleX(8)}
            r="3.5"
            fill="#f59e0b"
          />
          <text
            x={scaleT(4)}
            y={scaleX(8) - 9}
            fill="#f59e0b"
            fontSize="9.5"
            fontFamily="sans-serif"
            fontWeight="bold"
            textAnchor="middle"
          >
            Apex (v = 0)
          </text>
        </svg>
      </div>

      {/* Numerical Telemetry & Slope Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 text-center">
        <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
          <span className="text-[10px] sm:text-[11px] text-white/50 block font-heading uppercase">Current Time t</span>
          <span className="text-[15px] sm:text-[17px] font-mono font-bold text-white">{time.toFixed(1)} s</span>
        </div>
        <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
          <span className="text-[10px] sm:text-[11px] text-white/50 block font-heading uppercase">Position x(t)</span>
          <span className="text-[15px] sm:text-[17px] font-mono font-bold text-cyan-300">{x.toFixed(2)} m</span>
        </div>
        <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
          <span className="text-[10px] sm:text-[11px] text-white/50 block font-heading uppercase truncate">Velocity v</span>
          <span className={`text-[15px] sm:text-[17px] font-mono font-bold ${
            v > 0.05 ? 'text-emerald-400' : v < -0.05 ? 'text-rose-400' : 'text-amber-400'
          }`}>
            {v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2)} m/s
          </span>
        </div>
        <div className="p-2 sm:p-3 rounded-xl bg-[#060914] border border-white/5 space-y-0.5">
          <span className="text-[10px] sm:text-[11px] text-white/50 block font-heading uppercase truncate">Speed |v|</span>
          <span className="text-[15px] sm:text-[17px] font-mono font-bold text-violet-300">{speed.toFixed(2)} m/s</span>
        </div>
      </div>

      {/* Interactive Time Slider */}
      <div className="space-y-1.5 sm:space-y-2 pt-1">
        <div className="flex items-center justify-between text-[11px] sm:text-[12px] font-medium text-white/70">
          <span className="flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Select Instant (t):</span>
          </span>
          <span className="font-mono text-cyan-300 font-bold">{time.toFixed(1)} s</span>
        </div>
        <input
          type="range"
          min="0"
          max="6.5"
          step="0.1"
          value={time}
          onChange={(e) => setTime(parseFloat(e.target.value))}
          className="w-full accent-cyan-400 h-2 sm:h-1.5 bg-white/10 rounded-lg cursor-pointer touch-pan-x py-1"
        />
        <div className="flex justify-between text-[9.5px] sm:text-[10px] font-mono text-white/40">
          <span>t = 0.0s (+4 m/s)</span>
          <span>
            <span className="hidden sm:inline">t = 4.0 s (v = 0, Turning Point)</span>
            <span className="sm:hidden">t = 4s (Turn, v=0)</span>
          </span>
          <span>t = 6.5s (-2.5 m/s)</span>
        </div>
      </div>

      {/* Physics Insight Callout */}
      <div className="p-3.5 rounded-xl bg-[#080D20] border border-cyan-500/20 text-[12.5px] leading-relaxed flex items-start gap-2.5">
        <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
        <p className="text-white/80">
          <strong>Physical Interpretation:</strong> For <span className="font-mono text-emerald-300">0 ≤ t &lt; 4 s</span>, the curve rises; slope is positive (<span className="font-mono text-emerald-300">v &gt; 0</span>), meaning the car moves rightward. At <span className="font-mono text-amber-300">t = 4 s</span>, the tangent is perfectly horizontal (<span className="font-mono text-amber-300">v = 0</span>), so the car stops momentarily at its furthest position (<span className="font-mono">8 m</span>). For <span className="font-mono text-rose-300">t &gt; 4 s</span>, the curve falls; slope is negative (<span className="font-mono text-rose-300">v &lt; 0</span>), meaning the car reverses and travels leftward.
        </p>
      </div>
    </div>
  );
}
