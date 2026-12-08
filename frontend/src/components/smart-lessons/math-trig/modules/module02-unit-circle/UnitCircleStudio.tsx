import { useState } from 'react';
import { Compass, RefreshCw } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function UnitCircleStudio() {
  const [angleDeg, setAngleDeg] = useState<number>(45);

  const angleRad = (angleDeg * Math.PI) / 180;
  const cosVal = Math.cos(angleRad);
  const sinVal = Math.sin(angleRad);
  const isCosZero = Math.abs(cosVal) < 1e-6;
  const isSinZero = Math.abs(sinVal) < 1e-6;
  const tanVal = isCosZero ? undefined : sinVal / cosVal;
  const cotVal = isSinZero ? undefined : cosVal / sinVal;
  const secVal = isCosZero ? undefined : 1 / cosVal;
  const cscVal = isSinZero ? undefined : 1 / sinVal;

  // Quadrant detection
  const normalizedDeg = ((angleDeg % 360) + 360) % 360;
  let quadrant = 'Quadrant I';
  if (normalizedDeg > 90 && normalizedDeg < 180) quadrant = 'Quadrant II';
  else if (normalizedDeg > 180 && normalizedDeg < 270) quadrant = 'Quadrant III';
  else if (normalizedDeg > 270 && normalizedDeg < 360) quadrant = 'Quadrant IV';
  else if (normalizedDeg === 0 || normalizedDeg === 360) quadrant = '+x Axis';
  else if (normalizedDeg === 90) quadrant = '+y Axis';
  else if (normalizedDeg === 180) quadrant = '-x Axis';
  else if (normalizedDeg === 270) quadrant = '-y Axis';

  // SVG coordinate transformation
  const cx = 130;
  const cy = 130;
  const rViz = 90;
  const ptX = cx + rViz * cosVal;
  const ptY = cy - rViz * sinVal;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 02 • Core Coordinate Trigonometry
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Premium Interactive Unit Circle — All Six Ratios
          </h4>
        </div>
        <button
          onClick={() => setAngleDeg(45)}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset 45°</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Unit Circle Graphic */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-3 rounded-xl bg-black/40 border border-white/5">
          <svg viewBox="0 0 260 260" className="w-full max-w-[250px] aspect-square">
            {/* Unit circle radius 1 */}
            <circle cx={cx} cy={cy} r={rViz} fill="none" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1.8" />
            
            {/* Grid axes */}
            <line x1={15} y1={cy} x2={245} y2={cy} stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            <line x1={cx} y1={15} x2={cx} y2={245} stroke="rgba(255,255,255,0.25)" strokeWidth="1" />

            {/* Projections: horizontal (cos) and vertical (sin) */}
            <line x1={cx} y1={cy} x2={ptX} y2={cy} stroke="#38bdf8" strokeWidth="2.5" />
            <line x1={ptX} y1={cy} x2={ptX} y2={ptY} stroke="#34d399" strokeWidth="2.5" strokeDasharray="3 3" />

            {/* Radius vector */}
            <line x1={cx} y1={cy} x2={ptX} y2={ptY} stroke="#f59e0b" strokeWidth="2.5" />
            <circle cx={ptX} cy={ptY} r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />

            {/* Labels on SVG */}
            <text x={ptX + (cosVal >= 0 ? 8 : -65)} y={ptY + (sinVal >= 0 ? -8 : 15)} fill="#fde68a" fontSize="9" fontFamily="monospace" fontWeight="bold">
              P({cosVal.toFixed(2)}, {sinVal.toFixed(2)})
            </text>
            <text x={(cx + ptX) / 2 - 10} y={cy + (sinVal >= 0 ? 14 : -6)} fill="#38bdf8" fontSize="8" fontFamily="monospace">
              cos: {cosVal.toFixed(2)}
            </text>
            <text x={ptX + (cosVal >= 0 ? 4 : -45)} y={(cy + ptY) / 2} fill="#34d399" fontSize="8" fontFamily="monospace">
              sin: {sinVal.toFixed(2)}
            </text>
          </svg>

          <div className="flex items-center justify-between w-full text-[11px] font-mono text-white/50 px-2 pt-2 border-t border-white/5">
            <span className="text-cyan-400 font-bold">x = cos θ</span>
            <span className="text-emerald-400 font-bold">y = sin θ</span>
            <span className="text-amber-400 font-bold">P(cos θ, sin θ)</span>
          </div>
        </div>

        {/* Dynamic Controls & Ratio Grid */}
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Terminal Arm Angle:</span>
              <span className="text-amber-300 font-bold font-heading">{normalizedDeg}° ({angleRad.toFixed(3)} rad) • <span className="text-cyan-300">{quadrant}</span></span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="1"
              value={normalizedDeg}
              onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
            <div className="flex gap-1.5 pt-1 overflow-x-auto no-scrollbar">
              {[0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360].map((deg) => (
                <button
                  key={deg}
                  onClick={() => setAngleDeg(deg)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all shrink-0 cursor-pointer ${
                    normalizedDeg === deg ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60 hover:text-white'
                  }`}
                >
                  {deg}°
                </button>
              ))}
            </div>
          </div>

          {/* All 6 Functions Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono text-xs">
            <div className="p-2.5 rounded-xl bg-[#060916] border border-cyan-500/20 space-y-0.5">
              <span className="text-[10px] text-cyan-400 font-bold block">sin θ (Vertical y)</span>
              <span className="text-sm font-bold text-white">{sinVal.toFixed(4)}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#060916] border border-cyan-500/20 space-y-0.5">
              <span className="text-[10px] text-cyan-400 font-bold block">cos θ (Horizontal x)</span>
              <span className="text-sm font-bold text-white">{cosVal.toFixed(4)}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#060916] border border-amber-500/20 space-y-0.5">
              <span className="text-[10px] text-amber-400 font-bold block">tan θ (y / x)</span>
              <span className="text-sm font-bold text-amber-300">
                {tanVal !== undefined ? tanVal.toFixed(4) : <span className="text-rose-400 text-xs">Undefined</span>}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#060916] border border-emerald-500/20 space-y-0.5">
              <span className="text-[10px] text-emerald-400 font-bold block">csc θ (1 / sin θ)</span>
              <span className="text-sm font-bold text-emerald-300">
                {cscVal !== undefined ? cscVal.toFixed(4) : <span className="text-rose-400 text-xs">Undefined</span>}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#060916] border border-emerald-500/20 space-y-0.5">
              <span className="text-[10px] text-emerald-400 font-bold block">sec θ (1 / cos θ)</span>
              <span className="text-sm font-bold text-emerald-300">
                {secVal !== undefined ? secVal.toFixed(4) : <span className="text-rose-400 text-xs">Undefined</span>}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#060916] border border-purple-500/20 space-y-0.5">
              <span className="text-[10px] text-purple-400 font-bold block">cot θ (x / y)</span>
              <span className="text-sm font-bold text-purple-300">
                {cotVal !== undefined ? cotVal.toFixed(4) : <span className="text-rose-400 text-xs">Undefined</span>}
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-[11px] text-white/70">
            <strong>Pythagorean Invariant:</strong> <InlineMath math="\sin^2\theta + \cos^2\theta = x^2 + y^2 = 1.0000" /> holds for every point on the unit circle! Notice that when <InlineMath math="\cos\theta = 0" /> (at 90°, 270°), tangent and secant blow up to infinity and are strictly undefined.
          </div>
        </div>
      </div>
    </div>
  );
}
