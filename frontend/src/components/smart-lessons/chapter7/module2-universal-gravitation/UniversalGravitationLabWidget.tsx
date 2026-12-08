import { useState } from 'react';
import { Scale, RotateCcw } from 'lucide-react';

export function UniversalGravitationLabWidget() {
  const [m1, setM1] = useState<number>(50); // kg
  const [m2, setM2] = useState<number>(20); // kg
  const [r, setR] = useState<number>(0.8); // meters

  const G = 6.674e-11;
  const F = (G * m1 * m2) / (r * r);

  // SVG scaling
  const width = 560;
  const height = 240;
  const cy = height / 2;

  // Visual sphere sizes proportional to cube root of mass
  const r1_pix = Math.max(14, Math.cbrt(m1) * 7.5);
  const r2_pix = Math.max(14, Math.cbrt(m2) * 7.5);

  // Pixel distance between centers: 0.2m -> 120px, 2.0m -> 420px
  const centerDistance = 120 + ((r - 0.2) / (2.0 - 0.2)) * 300;
  const x1 = width / 2 - centerDistance / 2;
  const x2 = width / 2 + centerDistance / 2;

  // Arrow length proportional to log of force or scaled magnitude
  const arrowLen = Math.min(65, Math.max(20, Math.sqrt(F * 1e8) * 18));

  return (
    <div className="w-full p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Universal Gravitational Attraction Laboratory
            </h3>
            <p className="text-[11px] text-white/50">
              Interactive inverse-square central force demonstration with mutual action–reaction pair verification
            </p>
          </div>
        </div>

        <button
          onClick={() => { setM1(50); setM2(20); setR(0.8); }}
          className="p-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs flex items-center gap-1 cursor-pointer transition-colors"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-[240px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="select-none">
          {/* Center line */}
          <line x1={x1} y1={cy} x2={x2} y2={cy} stroke="rgba(255,255,255,0.15)" strokeDasharray="4 3" />

          {/* Mass 1 Sphere */}
          <circle cx={x1} cy={cy} r={r1_pix} fill="#0ea5e9" filter="drop-shadow(0 0 10px rgba(14,165,233,0.5))" />
          <text x={x1} y={cy + 4} fill="#ffffff" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
            m₁
          </text>
          <text x={x1} y={cy - r1_pix - 8} fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle">
            {m1} kg
          </text>

          {/* Mass 2 Sphere */}
          <circle cx={x2} cy={cy} r={r2_pix} fill="#8b5cf6" filter="drop-shadow(0 0 10px rgba(139,92,246,0.5))" />
          <text x={x2} y={cy + 4} fill="#ffffff" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
            m₂
          </text>
          <text x={x2} y={cy - r2_pix - 8} fill="#c084fc" fontSize="10" fontFamily="monospace" textAnchor="middle">
            {m2} kg
          </text>

          {/* Force Vector F_21 on m1 (points right toward m2) */}
          <line
            x1={x1 + r1_pix + 4}
            y1={cy}
            x2={x1 + r1_pix + 4 + arrowLen}
            y2={cy}
            stroke="#fbbf24"
            strokeWidth="2.5"
          />
          <polygon
            points={`${x1 + r1_pix + 4 + arrowLen},${cy - 5} ${x1 + r1_pix + 4 + arrowLen + 8},${cy} ${x1 + r1_pix + 4 + arrowLen},${cy + 5}`}
            fill="#fbbf24"
          />
          <text x={x1 + r1_pix + 12} y={cy - 10} fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
            +F₂₁
          </text>

          {/* Force Vector F_12 on m2 (points left toward m1) */}
          <line
            x1={x2 - r2_pix - 4}
            y1={cy}
            x2={x2 - r2_pix - 4 - arrowLen}
            y2={cy}
            stroke="#fbbf24"
            strokeWidth="2.5"
          />
          <polygon
            points={`${x2 - r2_pix - 4 - arrowLen},${cy - 5} ${x2 - r2_pix - 4 - arrowLen - 8},${cy} ${x2 - r2_pix - 4 - arrowLen},${cy + 5}`}
            fill="#fbbf24"
          />
          <text x={x2 - r2_pix - 38} y={cy - 10} fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
            -F₁₂
          </text>

          {/* Distance r Dimension Arrow */}
          <line x1={x1} y1={cy + 55} x2={x2} y2={cy + 55} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1={x1} y1={cy + 48} x2={x1} y2={cy + 62} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1={x2} y1={cy + 48} x2={x2} y2={cy + 62} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <text x={(x1 + x2) / 2} y={cy + 70} fill="#ffffff" fontSize="11" fontFamily="monospace" textAnchor="middle">
            r = {r.toFixed(2)} m
          </text>
        </svg>

        {/* Real-time Force Banner */}
        <div className="absolute top-2.5 right-2.5 p-2.5 rounded-xl bg-[#080C1F]/90 backdrop-blur border border-white/10 text-right font-mono">
          <span className="text-[10px] text-white/40 uppercase block">Gravitational Force |F|</span>
          <span className="text-sm sm:text-base font-bold text-amber-300">
            {F.toExponential(4)} N
          </span>
          <span className="text-[10px] text-emerald-400 block mt-0.5">
            ({(F * 1e9).toFixed(2)} nN)
          </span>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Mass m₁:</span>
            <span className="text-cyan-400 font-bold">{m1} kg</span>
          </div>
          <input
            type="range"
            min="5"
            max="120"
            step="5"
            value={m1}
            onChange={(e) => setM1(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Mass m₂:</span>
            <span className="text-purple-400 font-bold">{m2} kg</span>
          </div>
          <input
            type="range"
            min="5"
            max="120"
            step="5"
            value={m2}
            onChange={(e) => setM2(parseFloat(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Separation r:</span>
            <span className="text-amber-400 font-bold">{r.toFixed(2)} m</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="2.0"
            step="0.05"
            value={r}
            onChange={(e) => setR(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Newton's Third Law Verification Statement */}
      <div className="p-3 rounded-xl bg-cyan-500/[0.04] border border-cyan-500/20 text-xs font-mono text-cyan-200/90 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <span>F₁₂ = F₂₁ = G m₁m₂ / r² = ({G.toExponential(3)} × {m1} × {m2}) / ({r.toFixed(2)})²</span>
        <span className="text-emerald-400 font-bold shrink-0">Third-Law Pair: F₁₂ = -F₂₁ ✓</span>
      </div>
    </div>
  );
}
