import { useState, useMemo } from 'react';
import { RotateCcw, Compass, Scale, Info } from 'lucide-react';

export function ComLabWidget() {
  const [m1, setM1] = useState<number>(3.0); // kg
  const [m2, setM2] = useState<number>(6.0); // kg
  const [x1, setX1] = useState<number>(-4.0); // m
  const [x2, setX2] = useState<number>(5.0); // m

  const { x_cm, totalMass, d1, d2 } = useMemo(() => {
    const M = m1 + m2;
    const xcm = (m1 * x1 + m2 * x2) / M;
    const dist1 = Math.abs(xcm - x1);
    const dist2 = Math.abs(xcm - x2);
    return {
      x_cm: xcm,
      totalMass: M,
      d1: dist1,
      d2: dist2
    };
  }, [m1, m2, x1, x2]);

  const handleReset = () => {
    setM1(3.0);
    setM2(6.0);
    setX1(-4.0);
    setX2(5.0);
  };

  // SVG coordinate mapping:
  // x domain: -8 to +8 m mapped to SVG width 400 (margin 30 to 370)
  const toSvgX = (x: number) => 200 + (x / 8.0) * 160;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400">
            Interactive Visualizer
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Centre of Mass Position Lab: x_cm = (m₁x₁ + m₂x₂) / (m₁ + m₂)
          </h3>
          <p className="text-xs text-white/60 font-heading">
            Vary masses and positions along the axis. Notice how the centre of mass shifts toward the heavier particle.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs transition-colors cursor-pointer self-start sm:self-auto"
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-48 rounded-xl bg-[#030612] border border-white/10 overflow-hidden p-3 flex flex-col justify-between">
        <svg viewBox="0 0 400 160" className="w-full h-full">
          {/* Axis line */}
          <line x1="20" y1="100" x2="380" y2="100" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />

          {/* Tick marks */}
          {[-6, -4, -2, 0, 2, 4, 6].map((tick) => {
            const sx = toSvgX(tick);
            return (
              <g key={tick}>
                <line x1={sx} y1="95" x2={sx} y2="105" stroke={tick === 0 ? '#38bdf8' : 'rgba(255,255,255,0.3)'} strokeWidth={tick === 0 ? '2' : '1'} />
                <text x={sx} y="118" fill={tick === 0 ? '#38bdf8' : 'rgba(255,255,255,0.4)'} fontSize="8" fontFamily="monospace" textAnchor="middle">
                  {tick}m
                </text>
              </g>
            );
          })}

          {/* Particle 1 (Cyan) */}
          <g transform={`translate(${toSvgX(x1)}, 100)`}>
            <circle cx="0" cy="0" r={Math.min(24, Math.max(10, 8 + m1 * 2))} fill="#0284c7" fillOpacity="0.8" stroke="#38bdf8" strokeWidth="2" />
            <text x="0" y="-18" fill="#7dd3fc" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              m₁={m1.toFixed(1)}kg
            </text>
            <text x="0" y="4" fill="#ffffff" fontSize="8" fontFamily="monospace" textAnchor="middle">
              x₁={x1.toFixed(1)}
            </text>
          </g>

          {/* Particle 2 (Purple) */}
          <g transform={`translate(${toSvgX(x2)}, 100)`}>
            <circle cx="0" cy="0" r={Math.min(24, Math.max(10, 8 + m2 * 2))} fill="#7e22ce" fillOpacity="0.8" stroke="#c084fc" strokeWidth="2" />
            <text x="0" y="-18" fill="#e9d5ff" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              m₂={m2.toFixed(1)}kg
            </text>
            <text x="0" y="4" fill="#ffffff" fontSize="8" fontFamily="monospace" textAnchor="middle">
              x₂={x2.toFixed(1)}
            </text>
          </g>

          {/* Centre of Mass Indicator (Gold Triangle / Needle) */}
          <g transform={`translate(${toSvgX(x_cm)}, 100)`}>
            <polygon points="0,-10 -6,-22 6,-22" fill="#f59e0b" stroke="#fbbf24" strokeWidth="1" />
            <line x1="0" y1="-10" x2="0" y2="15" stroke="#f59e0b" strokeWidth="2" strokeDasharray="2,2" />
            <circle cx="0" cy="0" r="3" fill="#fbbf24" />
            <text x="0" y="-26" fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              COM: {x_cm.toFixed(2)} m
            </text>
          </g>
        </svg>

        {/* Live Calculation Banner */}
        <div className="flex flex-wrap items-center justify-between text-[11px] font-mono px-3 py-1.5 bg-black/60 rounded-lg border border-white/5 gap-2">
          <span className="text-white/70">
            Total Mass M = {totalMass.toFixed(1)} kg
          </span>
          <span className="text-amber-300 font-bold">
            m₁ · d₁ = {(m1 * d1).toFixed(2)} kg·m ≈ m₂ · d₂ = {(m2 * d2).toFixed(2)} kg·m
          </span>
          <span className="text-cyan-300">
            x_cm = [{m1}×({x1}) + {m2}×({x2})] / {totalMass} = <strong className="text-amber-400">{x_cm.toFixed(2)} m</strong>
          </span>
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Mass 1 (m₁):</span>
            <span className="text-cyan-300 font-bold">{m1.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="10.0"
            step="0.5"
            value={m1}
            onChange={(e) => setM1(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Position 1 (x₁):</span>
            <span className="text-cyan-300 font-bold">{x1.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min="-7.0"
            max="1.0"
            step="0.5"
            value={x1}
            onChange={(e) => setX1(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Mass 2 (m₂):</span>
            <span className="text-purple-300 font-bold">{m2.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="10.0"
            step="0.5"
            value={m2}
            onChange={(e) => setM2(parseFloat(e.target.value))}
            className="w-full accent-purple-400 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Position 2 (x₂):</span>
            <span className="text-purple-300 font-bold">{x2.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="7.0"
            step="0.5"
            value={x2}
            onChange={(e) => setX2(parseFloat(e.target.value))}
            className="w-full accent-purple-400 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
