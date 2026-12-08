import { useState } from 'react';
import { Compass, Sparkles, RefreshCw, Calculator, Grid } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function VectorResolutionWidget() {
  const [mag, setMag] = useState<number>(6.0);
  const [angleDeg, setAngleDeg] = useState<number>(135); // Default to Q2 to show atan2 difference!

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  const rad = (angleDeg * Math.PI) / 180;
  const ax = mag * Math.cos(rad);
  const ay = mag * Math.sin(rad);

  // Quadrant determination
  let quadrant = 'Q1 (+, +)';
  if (ax < 0 && ay >= 0) quadrant = 'Q2 (−, +)';
  else if (ax < 0 && ay < 0) quadrant = 'Q3 (−, −)';
  else if (ax >= 0 && ay < 0) quadrant = 'Q4 (+, −)';

  // Blind arctan vs atan2
  const blindArctanDeg = ((Math.atan(ay / (ax === 0 ? 0.00001 : ax)) * 180) / Math.PI).toFixed(1);
  const trueAtan2Deg = ((Math.atan2(ay, ax) * 180) / Math.PI + (Math.atan2(ay, ax) < 0 ? 360 : 0)).toFixed(1);

  // SVG parameters
  const cx = 130;
  const cy = 130;
  const scale = 14;
  const px = cx + ax * scale;
  const py = cy - ay * scale;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Calculator className="w-4 h-4" />
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Interactive Cartesian Resolution & 4-Quadrant atan2 Lab
          </h4>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 w-fit">
          Decomposition Engine
        </span>
      </div>

      {/* SVG Canvas & Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* SVG Display */}
        <div className="relative w-full h-[250px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 260 260">
            <defs>
              <marker id="arr-main" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="arr-comp-x" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
              </marker>
              <marker id="arr-comp-y" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
              </marker>
            </defs>

            {/* Grid & Axes */}
            <line x1="20" y1={cy} x2="240" y2={cy} stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            <line x1={cx} y1="20" x2={cx} y2="240" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            <text x="242" y={cy + 4} fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">+x</text>
            <text x="12" y={cy + 4} fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">-x</text>
            <text x={cx - 14} y="22" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">+y</text>
            <text x={cx - 14} y="250" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">-y</text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="3" fill="#ffffff" />

            {/* Horizontal component Ax (green) */}
            {Math.abs(ax) > 0.1 && (
              <line
                x1={cx}
                y1={cy}
                x2={px}
                y2={cy}
                stroke="#34d399"
                strokeWidth="2.5"
                markerEnd="url(#arr-comp-x)"
              />
            )}

            {/* Vertical component Ay (amber) */}
            {Math.abs(ay) > 0.1 && (
              <line
                x1={cx}
                y1={cy}
                x2={cx}
                y2={py}
                stroke="#fbbf24"
                strokeWidth="2.5"
                markerEnd="url(#arr-comp-y)"
              />
            )}

            {/* Dotted bounding box */}
            <line x1={px} y1={cy} x2={px} y2={py} stroke="rgba(255,255,255,0.3)" strokeDasharray="3 3" />
            <line x1={cx} y1={py} x2={px} y2={py} stroke="rgba(255,255,255,0.3)" strokeDasharray="3 3" />

            {/* Main Vector A (blue) */}
            <line
              x1={cx}
              y1={cy}
              x2={px}
              y2={py}
              stroke="#38bdf8"
              strokeWidth="3"
              markerEnd="url(#arr-main)"
            />

            {/* Point P label */}
            <circle cx={px} cy={py} r="3.5" fill="#38bdf8" />
            <text x={px + (ax >= 0 ? 6 : -36)} y={py + (ay >= 0 ? -6 : 14)} fill="#38bdf8" fontSize="11" fontWeight="bold">
              A ({mag})
            </text>
          </svg>
        </div>

        {/* Sliders & Numeric Readouts */}
        <div className="space-y-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Angle (θ from +x):</span>
              <span className="font-mono text-cyan-300 font-bold">{angleDeg}° ({quadrant})</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="5"
              value={angleDeg}
              onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
              className="w-full accent-cyan-400"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Magnitude (|A|):</span>
              <span className="font-mono text-indigo-300 font-bold">{mag.toFixed(1)} units</span>
            </div>
            <input
              type="range"
              min="2"
              max="8"
              step="0.5"
              value={mag}
              onChange={(e) => setMag(parseFloat(e.target.value))}
              className="w-full accent-indigo-400"
            />
          </div>

          {/* Component Values */}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20">
              <span className="text-[10px] font-mono text-emerald-300 uppercase block">Ax = A cos θ</span>
              <span className="text-sm font-mono font-bold text-emerald-400">{ax.toFixed(2)} î</span>
            </div>
            <div className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/20">
              <span className="text-[10px] font-mono text-amber-300 uppercase block">Ay = A sin θ</span>
              <span className="text-sm font-mono font-bold text-amber-400">{ay.toFixed(2)} ĵ</span>
            </div>
          </div>

          {/* IISER Critical Atan2 Comparison */}
          <div className="p-2.5 rounded-lg bg-[#040611] border border-white/10 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-rose-400">Blind tan⁻¹(Ay/Ax):</span>
              <span className="text-rose-300 font-bold">{blindArctanDeg}°</span>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-emerald-400">True atan2(Ay, Ax):</span>
              <span className="text-emerald-300 font-bold">{trueAtan2Deg}°</span>
            </div>
            <p className="text-[10.5px] text-white/50 pt-1 leading-tight">
              {ax < 0
                ? '⚠️ Notice: Blind tan⁻¹ fails here because negative signs cancel out or lose quadrant orientation! True physical angle requires adding 180°.'
                : '✅ In Quadrants I & IV (Ax > 0), standard arctan matches the true orientation.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
