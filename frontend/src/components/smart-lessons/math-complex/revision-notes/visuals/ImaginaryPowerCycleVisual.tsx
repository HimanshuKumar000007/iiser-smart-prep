import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const ImaginaryPowerCycleVisual: React.FC = () => {
  const [power, setPower] = useState<number>(27);

  // Modulo 4 for negative and positive integers:
  const mod4 = ((power % 4) + 4) % 4;
  const q = Math.floor(power / 4);

  const cycleData = [
    { r: 0, val: '1', latex: '1', angle: 0, label: 'i^0 = i^4 = 1' },
    { r: 1, val: 'i', latex: 'i', angle: 90, label: 'i^1 = i' },
    { r: 2, val: '-1', latex: '-1', angle: 180, label: 'i^2 = -1' },
    { r: 3, val: '-i', latex: '-i', angle: 270, label: 'i^3 = -i' },
  ];

  const activeStage = cycleData.find((d) => d.r === mod4) || cycleData[0];

  const presets = [0, 1, 2, 3, 4, 15, 27, 42, 100, 2023, -1, -3];

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Powers of i: 4-Stage Rotational Cycle
          </span>
          <span className="text-[11px] text-white/60">
            Every multiplication by <InlineMath math="i" /> rotates by <InlineMath math="+90^\circ" /> in the complex plane: <InlineMath math="i^{4q+r} = i^r" />
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {presets.slice(0, 7).map((p) => (
            <button
              key={p}
              onClick={() => setPower(p)}
              className={`px-2 py-0.5 rounded font-mono text-xs transition cursor-pointer ${
                power === p
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              i^{p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Interactive SVG Circular Rotor */}
        <div className="md:col-span-5 flex justify-center py-2">
          <svg viewBox="0 0 240 240" className="w-56 h-56 select-none font-mono">
            {/* Background circle track */}
            <circle cx="120" cy="120" r="85" fill="none" stroke="#ffffff10" strokeWidth="8" />

            {/* Connecting circular quadrant arcs */}
            <path
              d="M 120 35 A 85 85 0 0 1 205 120 A 85 85 0 0 1 120 205 A 85 85 0 0 1 35 120 A 85 85 0 0 1 120 35"
              fill="none"
              stroke="#6366F130"
              strokeWidth="2"
              strokeDasharray="4 4"
            />

            {/* Coordinate crosshairs */}
            <line x1="20" y1="120" x2="220" y2="120" stroke="#ffffff20" strokeWidth="1" />
            <line x1="120" y1="20" x2="120" y2="220" stroke="#ffffff20" strokeWidth="1" />

            {/* Center origin */}
            <circle cx="120" cy="120" r="4" fill="#6366F1" />
            <text x="126" y="115" fill="#ffffff40" fontSize="9">
              0
            </text>

            {/* 4 Nodes:
                r=0 (1): (205, 120) [East]
                r=1 (i): (120, 35) [North]
                r=2 (-1): (35, 120) [West]
                r=3 (-i): (120, 205) [South]
            */}
            {/* r=0: +1 (East) */}
            <g
              transform="translate(205, 120)"
              onClick={() => setPower(4)}
              className="cursor-pointer"
            >
              <circle
                r={mod4 === 0 ? '20' : '16'}
                fill={mod4 === 0 ? '#F59E0B' : '#090D22'}
                stroke={mod4 === 0 ? '#FDE68A' : '#ffffff25'}
                strokeWidth={mod4 === 0 ? '3' : '1.5'}
                className="transition-all duration-300"
              />
              <text
                textAnchor="middle"
                dy="4"
                fill={mod4 === 0 ? '#000000' : '#ffffff'}
                fontWeight="bold"
                fontSize="12"
              >
                1
              </text>
              <text textAnchor="middle" dy="32" fill="#ffffff50" fontSize="8.5">
                r = 0
              </text>
            </g>

            {/* r=1: +i (North) */}
            <g transform="translate(120, 35)" onClick={() => setPower(1)} className="cursor-pointer">
              <circle
                r={mod4 === 1 ? '20' : '16'}
                fill={mod4 === 1 ? '#06B6D4' : '#090D22'}
                stroke={mod4 === 1 ? '#A5F3FC' : '#ffffff25'}
                strokeWidth={mod4 === 1 ? '3' : '1.5'}
                className="transition-all duration-300"
              />
              <text
                textAnchor="middle"
                dy="4"
                fill={mod4 === 1 ? '#000000' : '#ffffff'}
                fontWeight="bold"
                fontSize="12"
              >
                i
              </text>
              <text textAnchor="middle" dy="-24" fill="#ffffff50" fontSize="8.5">
                r = 1 (+90°)
              </text>
            </g>

            {/* r=2: -1 (West) */}
            <g transform="translate(35, 120)" onClick={() => setPower(2)} className="cursor-pointer">
              <circle
                r={mod4 === 2 ? '20' : '16'}
                fill={mod4 === 2 ? '#EF4444' : '#090D22'}
                stroke={mod4 === 2 ? '#FECACA' : '#ffffff25'}
                strokeWidth={mod4 === 2 ? '3' : '1.5'}
                className="transition-all duration-300"
              />
              <text
                textAnchor="middle"
                dy="4"
                fill={mod4 === 2 ? '#000000' : '#ffffff'}
                fontWeight="bold"
                fontSize="12"
              >
                -1
              </text>
              <text textAnchor="middle" dy="32" fill="#ffffff50" fontSize="8.5">
                r = 2 (180°)
              </text>
            </g>

            {/* r=3: -i (South) */}
            <g
              transform="translate(120, 205)"
              onClick={() => setPower(3)}
              className="cursor-pointer"
            >
              <circle
                r={mod4 === 3 ? '20' : '16'}
                fill={mod4 === 3 ? '#A855F7' : '#090D22'}
                stroke={mod4 === 3 ? '#E9D5FF' : '#ffffff25'}
                strokeWidth={mod4 === 3 ? '3' : '1.5'}
                className="transition-all duration-300"
              />
              <text
                textAnchor="middle"
                dy="4"
                fill={mod4 === 3 ? '#000000' : '#ffffff'}
                fontWeight="bold"
                fontSize="12"
              >
                -i
              </text>
              <text textAnchor="middle" dy="32" fill="#ffffff50" fontSize="8.5">
                r = 3 (270°)
              </text>
            </g>

            {/* Rotation pointer arrow */}
            <line
              x1="120"
              y1="120"
              x2={
                mod4 === 0
                  ? 185
                  : mod4 === 1
                  ? 120
                  : mod4 === 2
                  ? 55
                  : 120
              }
              y2={
                mod4 === 0
                  ? 120
                  : mod4 === 1
                  ? 55
                  : mod4 === 2
                  ? 120
                  : 185
              }
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="transition-all duration-300"
            />
          </svg>
        </div>

        {/* Input & Step Breakdown Column */}
        <div className="md:col-span-7 space-y-3">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-white/60">Enter Any Exponent n:</span>
              <span className="font-mono font-bold text-amber-300 text-sm">n = {power}</span>
            </div>
            <input
              type="number"
              value={power}
              onChange={(e) => setPower(parseInt(e.target.value, 10) || 0)}
              className="w-full px-3 py-1.5 rounded-lg bg-[#050814] border border-white/15 text-xs text-white font-mono focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Division Algorithm Breakdown */}
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase text-cyan-300 block font-bold">
              Modular Decomposition:
            </span>
            <div className="p-2 rounded bg-[#050814] overflow-x-auto text-center font-mono">
              <BlockMath
                math={`${power} = 4(${q}) + ${mod4} \\implies i^{${power}} = (i^4)^{${q}} \\cdot i^{${mod4}} = 1 \\cdot i^{${mod4}} = ${activeStage.latex}`}
              />
            </div>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-sans">
              Since <InlineMath math="i^4 = 1" />, all complete cycles of 4 vanish. The remainder{' '}
              <strong className="text-amber-300 font-mono">r = {mod4}</strong> determines the position in the cycle.
            </p>
          </div>

          {/* Important Simplification Pairs */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            <div className="p-2 rounded-lg bg-[#050814] border border-white/5 text-white/75">
              <span>(1 + i)² = </span>
              <strong className="text-cyan-300">2i</strong>
            </div>
            <div className="p-2 rounded-lg bg-[#050814] border border-white/5 text-white/75">
              <span>(1 - i)² = </span>
              <strong className="text-rose-300">-2i</strong>
            </div>
            <div className="p-2 rounded-lg bg-[#050814] border border-white/5 text-white/75">
              <span>(1 + i)⁴ = </span>
              <strong className="text-amber-300">-4</strong>
            </div>
            <div className="p-2 rounded-lg bg-[#050814] border border-white/5 text-white/75">
              <span>1 / i = </span>
              <strong className="text-purple-300">-i</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
