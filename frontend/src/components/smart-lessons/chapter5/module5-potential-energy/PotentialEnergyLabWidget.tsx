import { useState, useMemo } from 'react';
import { RotateCcw, Compass, ArrowDownRight, Anchor } from 'lucide-react';

type WellType = 'harmonic' | 'double_well' | 'asymmetric';

export function PotentialEnergyLabWidget() {
  const [wellType, setWellType] = useState<WellType>('double_well');
  const [xPos, setXPos] = useState<number>(1.4); // position x (-2.5 to +2.5)

  // Potential function U(x) and analytical force F(x) = -dU/dx
  const { U, F, d2U, wellDescription } = useMemo(() => {
    let uVal = 0;
    let fVal = 0;
    let curv = 0;
    let desc = '';

    if (wellType === 'harmonic') {
      // U(x) = 4 * x^2  => F(x) = -8x
      uVal = 4 * xPos * xPos;
      fVal = -8 * xPos;
      curv = 8;
      desc = 'Single Harmonic Well: U(x) = 4x². Unique stable equilibrium at x = 0.';
    } else if (wellType === 'double_well') {
      // U(x) = 2 * x^4 - 6 * x^2 + 6 => dU/dx = 8x^3 - 12x => F(x) = -(8x^3 - 12x) = 12x - 8x^3
      // d2U/dx2 = 24x^2 - 12
      // Minima at x = ±√(1.5) ≈ ±1.225. Local maximum at x = 0.
      uVal = 2 * Math.pow(xPos, 4) - 6 * Math.pow(xPos, 2) + 6;
      fVal = -(8 * Math.pow(xPos, 3) - 12 * xPos);
      curv = 24 * Math.pow(xPos, 2) - 12;
      desc = 'Double-Well Potential: Stable minima at x = ±1.22 m; Unstable maximum at x = 0.';
    } else {
      // Asymmetric: U(x) = x^3 - 3x + 4 => dU/dx = 3x^2 - 3 => F = -(3x^2 - 3) = 3 - 3x^2
      // Min at x = +1, Max at x = -1
      uVal = Math.pow(xPos, 3) - 3 * xPos + 4;
      fVal = -(3 * Math.pow(xPos, 2) - 3);
      curv = 6 * xPos;
      desc = 'Asymmetric Well: U(x) = x³ - 3x + 4. Stable minimum at x = +1; Unstable at x = -1.';
    }

    return { U: uVal, F: fVal, d2U: curv, wellDescription: desc };
  }, [wellType, xPos]);

  // Determine equilibrium status
  const isEquilibrium = Math.abs(F) < 0.25;
  const equilibriumType = isEquilibrium
    ? d2U > 0.5
      ? 'Stable Equilibrium (d²U/dx² > 0, Local Minimum)'
      : d2U < -0.5
      ? 'Unstable Equilibrium (d²U/dx² < 0, Local Maximum)'
      : 'Inflection / Inconclusive 2nd Derivative'
    : 'Not at Equilibrium (Net Force Exerted)';

  // SVG coordinates: Width 400, Height 200
  // Domain x: -2.5 to +2.5 -> 30 to 370
  // Range U: 0 to 12 -> 180 to 20
  const toSvgX = (x: number) => 200 + (x / 2.5) * 170;
  const toSvgY = (u: number) => 180 - (Math.max(0, Math.min(12, u)) / 12) * 150;

  // Generate curve path
  const curvePts: string[] = [];
  for (let x = -2.5; x <= 2.5; x += 0.05) {
    let u = 0;
    if (wellType === 'harmonic') u = 4 * x * x;
    else if (wellType === 'double_well') u = 2 * Math.pow(x, 4) - 6 * Math.pow(x, 2) + 6;
    else u = Math.pow(x, 3) - 3 * x + 4;
    curvePts.push(`${toSvgX(x).toFixed(1)},${toSvgY(u).toFixed(1)}`);
  }
  const curvePath = 'M ' + curvePts.join(' L ');

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400">
            Interactive Potential Landscape
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Potential Well & Gradient Force: F_x = -dU/dx
          </h3>
          <p className="text-xs text-white/60 font-heading">
            Slide the particle along the energy landscape. Observe how force is directed downhill along the negative slope.
          </p>
        </div>

        {/* Well Type Selector */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10 text-xs font-mono">
          <button
            onClick={() => setWellType('double_well')}
            className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
              wellType === 'double_well' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Double Well
          </button>
          <button
            onClick={() => setWellType('harmonic')}
            className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
              wellType === 'harmonic' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Harmonic
          </button>
          <button
            onClick={() => setWellType('asymmetric')}
            className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
              wellType === 'asymmetric' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Asymmetric
          </button>
        </div>
      </div>

      {/* SVG Canvas for U(x) Landscape */}
      <div className="relative w-full h-56 rounded-xl bg-[#030612] border border-white/10 overflow-hidden p-2 flex flex-col justify-between">
        <svg viewBox="0 0 400 200" className="w-full h-full">
          {/* Grid lines */}
          <line x1="30" y1="30" x2="370" y2="30" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <line x1="30" y1="80" x2="370" y2="80" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <line x1="30" y1="130" x2="370" y2="130" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />

          {/* Axes */}
          <line x1="30" y1="180" x2="385" y2="180" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <line x1="200" y1="15" x2="200" y2="185" stroke="rgba(255,255,255,0.3)" strokeDasharray="2 2" />

          <text x="385" y="176" fill="#818cf8" fontSize="10" fontFamily="monospace" textAnchor="end">x (m)</text>
          <text x="34" y="22" fill="#fbbf24" fontSize="10" fontFamily="monospace">U(x) (J)</text>
          <text x="200" y="195" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace" textAnchor="middle">0</text>
          <text x="30" y="195" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace">-2.5</text>
          <text x="370" y="195" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace">+2.5</text>

          {/* Potential Curve U(x) */}
          <path d={curvePath} fill="none" stroke="#fbbf24" strokeWidth="2.5" />

          {/* Shaded Area under U(x) */}
          <path
            d={`${curvePath} L ${toSvgX(2.5)} 180 L ${toSvgX(-2.5)} 180 Z`}
            fill="url(#uGrad)"
            opacity="0.15"
          />

          <defs>
            <linearGradient id="uGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>

          {/* Current Particle on Curve */}
          <circle
            cx={toSvgX(xPos)}
            cy={toSvgY(U)}
            r="7"
            fill="#38bdf8"
            stroke="#ffffff"
            strokeWidth="2"
          />

          {/* Force Vector Arrow showing downhill direction */}
          {Math.abs(F) > 0.3 && (
            <line
              x1={toSvgX(xPos)}
              y1={toSvgY(U)}
              x2={toSvgX(xPos) + Math.max(-45, Math.min(45, F * 3.5))}
              y2={toSvgY(U)}
              stroke="#f43f5e"
              strokeWidth="2.5"
              markerEnd="url(#forceArrow)"
            />
          )}

          <defs>
            <marker id="forceArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#f43f5e" />
            </marker>
          </defs>
        </svg>

        {/* Legend */}
        <div className="flex items-center justify-between text-[11px] font-mono text-white/60 px-2 pt-1 border-t border-white/5">
          <span className="text-white/70">{wellDescription}</span>
          <span className="text-rose-400 font-bold">Red Arrow: Force F_x = -dU/dx</span>
        </div>
      </div>

      {/* Position Slider */}
      <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-white/60">Position on Energy Curve (x):</span>
          <span className="text-cyan-300 font-bold text-sm">{xPos.toFixed(2)} m</span>
        </div>
        <input
          type="range"
          min="-2.2"
          max="2.2"
          step="0.05"
          value={xPos}
          onChange={(e) => setXPos(parseFloat(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] font-mono text-white/40">
          <span>-2.2 m</span>
          <span>x = 0.0 m</span>
          <span>+2.2 m</span>
        </div>
      </div>

      {/* Numerical Landscape Readouts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs text-center">
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="text-white/50 text-[10px] block">Potential Energy U(x)</span>
          <span className="text-amber-300 font-bold text-sm sm:text-base">{U.toFixed(2)} Joules</span>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="text-white/50 text-[10px] block">Conservative Force F = -dU/dx</span>
          <span className={`font-bold text-sm sm:text-base ${Math.abs(F) < 0.2 ? 'text-emerald-300' : 'text-rose-300'}`}>
            {F >= 0 ? `+${F.toFixed(2)}` : F.toFixed(2)} N
          </span>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="text-white/50 text-[10px] block">Curvature d²U/dx²</span>
          <span className="text-purple-300 font-bold text-sm sm:text-base">{d2U.toFixed(2)} N/m</span>
        </div>
      </div>

      {/* Equilibrium Status Banner */}
      <div className={`p-3.5 rounded-xl border flex items-center justify-between text-xs font-mono ${
        isEquilibrium
          ? d2U > 0
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
            : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          : 'bg-white/[0.02] border-white/10 text-white/70'
      }`}>
        <div className="flex items-center gap-2">
          <Anchor className="w-4 h-4 shrink-0" />
          <span className="font-bold">{equilibriumType}</span>
        </div>
        <span className="text-[11px] font-heading hidden sm:inline">
          {d2U > 0 ? 'Restoring force points back to center' : d2U < 0 ? 'Repelling force drives particle away' : ''}
        </span>
      </div>
    </div>
  );
}
