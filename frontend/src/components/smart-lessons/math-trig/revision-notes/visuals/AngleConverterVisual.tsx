import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

const PRESETS = [
  { deg: 0, rad: '0', label: '0°' },
  { deg: 30, rad: '\\frac{\\pi}{6}', label: '30°' },
  { deg: 45, rad: '\\frac{\\pi}{4}', label: '45°' },
  { deg: 60, rad: '\\frac{\\pi}{3}', label: '60°' },
  { deg: 90, rad: '\\frac{\\pi}{2}', label: '90°' },
  { deg: 120, rad: '\\frac{2\\pi}{3}', label: '120°' },
  { deg: 135, rad: '\\frac{3\\pi}{4}', label: '135°' },
  { deg: 150, rad: '\\frac{5\\pi}{6}', label: '150°' },
  { deg: 180, rad: '\\pi', label: '180°' },
  { deg: 270, rad: '\\frac{3\\pi}{2}', label: '270°' },
  { deg: 360, rad: '2\\pi', label: '360°' },
  { deg: -45, rad: '-\\frac{\\pi}{4}', label: '-45°' },
];

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function getFractionPi(deg: number): string {
  if (deg === 0) return '0';
  const sign = deg < 0 ? '-' : '';
  const absDeg = Math.abs(deg);
  const common = gcd(absDeg, 180);
  const num = absDeg / common;
  const den = 180 / common;

  if (den === 1) {
    return num === 1 ? `${sign}\\pi` : `${sign}${num}\\pi`;
  }
  const numStr = num === 1 ? '\\pi' : `${num}\\pi`;
  return `${sign}\\frac{${numStr}}{${den}}`;
}

export const AngleConverterVisual: React.FC = () => {
  const [deg, setDeg] = useState<number>(60);
  const [radius, setRadius] = useState<number>(5);

  const rad = (deg * Math.PI) / 180;
  const radFraction = getFractionPi(deg);

  // Normalize to [0, 360) for coterminal
  const coterminal = ((deg % 360) + 360) % 360;
  const coterminalRadFrac = getFractionPi(coterminal);

  // Determine quadrant / axis
  let location = '';
  if (coterminal === 0) location = 'Positive X-Axis';
  else if (coterminal === 90) location = 'Positive Y-Axis';
  else if (coterminal === 180) location = 'Negative X-Axis';
  else if (coterminal === 270) location = 'Negative Y-Axis';
  else if (coterminal > 0 && coterminal < 90) location = 'Quadrant I (+, +)';
  else if (coterminal > 90 && coterminal < 180) location = 'Quadrant II (-, +)';
  else if (coterminal > 180 && coterminal < 270) location = 'Quadrant III (-, -)';
  else location = 'Quadrant IV (+, -)';

  const arcLen = (radius * (Math.abs(deg) * Math.PI)) / 180;
  const sectorArea = 0.5 * radius * radius * ((Math.abs(deg) * Math.PI) / 180);

  // SVG Geometry (Center 160, 140, R = 90)
  const cx = 160;
  const cy = 140;
  const R = 90;
  const targetX = cx + R * Math.cos(-rad);
  const targetY = cy + R * Math.sin(-rad);

  // Generate SVG arc path for sector
  const normRad = (coterminal * Math.PI) / 180;
  const arcX = cx + (R * 0.45) * Math.cos(-normRad);
  const arcY = cy + (R * 0.45) * Math.sin(-normRad);
  const largeArcFlag = coterminal > 180 ? 1 : 0;
  const arcPath = `M ${cx} ${cy} L ${cx + R * 0.45} ${cy} A ${R * 0.45} ${R * 0.45} 0 ${largeArcFlag} 0 ${arcX} ${arcY} Z`;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Interactive Angle Lab
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Angle Measures, Coterminal Rays & Arc Geometry
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-xs font-semibold">
            {location}
          </span>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-mono text-white/50 mr-1">Presets:</span>
        {PRESETS.map((p) => (
          <button
            key={p.deg}
            onClick={() => setDeg(p.deg)}
            className={`px-2 py-0.5 rounded text-[11px] font-mono transition-all ${
              deg === p.deg
                ? 'bg-amber-500 text-black font-bold shadow'
                : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/5'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Angle Measure (θ):</span>
            <span className="text-amber-300 font-bold">{deg}°</span>
          </div>
          <input
            type="range"
            min="-360"
            max="720"
            step="5"
            value={deg}
            onChange={(e) => setDeg(parseInt(e.target.value, 10))}
            className="w-full accent-amber-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-white/40">
            <span>-360° (Clockwise)</span>
            <span>0°</span>
            <span>+720° (2 Turns)</span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Circle Radius (r):</span>
            <span className="text-cyan-300 font-bold">{radius} cm</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            step="0.5"
            value={radius}
            onChange={(e) => setRadius(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-white/40">
            <span>1 cm</span>
            <span>5 cm</span>
            <span>10 cm</span>
          </div>
        </div>
      </div>

      {/* SVG Canvas & Realtime Diagnostics */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 flex justify-center bg-[#090D22] p-3 rounded-xl border border-white/10 relative overflow-hidden">
          <svg viewBox="0 0 320 280" className="w-full max-w-[320px] h-auto select-none">
            {/* Coordinate Grid Axes */}
            <line x1="20" y1={cy} x2="300" y2={cy} stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1.2" />
            <line x1={cx} y1="20" x2={cx} y2="260" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1.2" />

            {/* Quadrant Labels */}
            <text x="240" y="50" fill="#ffffff" fillOpacity="0.25" fontSize="12" fontWeight="bold">QI</text>
            <text x="60" y="50" fill="#ffffff" fillOpacity="0.25" fontSize="12" fontWeight="bold">QII</text>
            <text x="60" y="235" fill="#ffffff" fillOpacity="0.25" fontSize="12" fontWeight="bold">QIII</text>
            <text x="240" y="235" fill="#ffffff" fillOpacity="0.25" fontSize="12" fontWeight="bold">QIV</text>

            {/* Circle boundary */}
            <circle cx={cx} cy={cy} r={R} fill="none" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Sector Arc Highlight */}
            {coterminal > 0 && (
              <path d={arcPath} fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" strokeWidth="1.5" />
            )}

            {/* Initial Side Ray (Positive X) */}
            <line x1={cx} y1={cy} x2={cx + R + 15} y2={cy} stroke="#10B981" strokeWidth="2.5" />
            <circle cx={cx + R} cy={cy} r="3" fill="#10B981" />
            <text x={cx + R + 4} y={cy - 8} fill="#34D399" fontSize="10" fontFamily="monospace">Initial Side</text>

            {/* Terminal Side Ray */}
            <line x1={cx} y1={cy} x2={targetX} y2={targetY} stroke="#F59E0B" strokeWidth="2.5" />
            <circle cx={targetX} cy={targetY} r="4.5" fill="#F59E0B" />
            <text
              x={targetX + (targetX > cx ? 6 : -38)}
              y={targetY + (targetY > cy ? 14 : -8)}
              fill="#FBBF24"
              fontSize="10"
              fontWeight="bold"
              fontFamily="monospace"
            >
              Terminal
            </text>

            {/* Origin */}
            <circle cx={cx} cy={cy} r="3.5" fill="#ffffff" />
            <text x={cx - 14} y={cy + 15} fill="#ffffff" fillOpacity="0.5" fontSize="10">O</text>
          </svg>
        </div>

        {/* Diagnostic Calculations */}
        <div className="md:col-span-5 space-y-2.5">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-[10px] font-mono uppercase text-white/50 block">Radian Equivalent</span>
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-mono text-amber-300 font-bold">
                <InlineMath math={`\\theta = ${radFraction}\\text{ rad}`} />
              </span>
              <span className="text-xs font-mono text-white/60">
                ≈ {rad.toFixed(4)} rad
              </span>
            </div>
            <p className="text-[10px] text-white/40 font-mono">
              Formula: <InlineMath math="\text{rad} = \text{deg} \times \frac{\pi}{180}" />
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-[10px] font-mono uppercase text-white/50 block">Principal Coterminal Angle</span>
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-mono text-cyan-300 font-bold">
                {coterminal}°
              </span>
              <span className="text-xs font-mono text-white/60">
                <InlineMath math={coterminalRadFrac} />
              </span>
            </div>
            <p className="text-[10px] text-white/40 font-mono">
              Differs by <InlineMath math="2k\pi" />: <InlineMath math={`\\theta \\equiv ${coterminal}^\\circ\\pmod{360^\\circ}`} />
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-[10px] font-mono uppercase text-white/50 block">Arc Length & Sector Area</span>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-[10px] text-white/50 block">Arc Length s = rθ</span>
                <span className="text-emerald-400 font-bold">{arcLen.toFixed(2)} cm</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-[10px] text-white/50 block">Area A = ½r²θ</span>
                <span className="text-purple-400 font-bold">{sectorArea.toFixed(2)} cm²</span>
              </div>
            </div>
            <p className="text-[9.5px] text-amber-400/80 font-mono pt-1">
              *Note: θ MUST be in radians for s = rθ and A = ½r²θ.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
