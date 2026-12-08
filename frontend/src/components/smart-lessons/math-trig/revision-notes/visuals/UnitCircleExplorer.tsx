import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

interface StandardAngleData {
  deg: number;
  rad: string;
  sin: string;
  cos: string;
  tan: string;
  csc: string;
  sec: string;
  cot: string;
}

const STANDARD_VALUES: Record<number, StandardAngleData> = {
  0: { deg: 0, rad: '0', sin: '0', cos: '1', tan: '0', csc: '\\text{Undefined}', sec: '1', cot: '\\text{Undefined}' },
  30: { deg: 30, rad: '\\frac{\\pi}{6}', sin: '\\frac{1}{2}', cos: '\\frac{\\sqrt{3}}{2}', tan: '\\frac{1}{\\sqrt{3}}', csc: '2', sec: '\\frac{2}{\\sqrt{3}}', cot: '\\sqrt{3}' },
  45: { deg: 45, rad: '\\frac{\\pi}{4}', sin: '\\frac{1}{\\sqrt{2}}', cos: '\\frac{1}{\\sqrt{2}}', tan: '1', csc: '\\sqrt{2}', sec: '\\sqrt{2}', cot: '1' },
  60: { deg: 60, rad: '\\frac{\\pi}{3}', sin: '\\frac{\\sqrt{3}}{2}', cos: '\\frac{1}{2}', tan: '\\sqrt{3}', csc: '\\frac{2}{\\sqrt{3}}', sec: '2', cot: '\\frac{1}{\\sqrt{3}}' },
  90: { deg: 90, rad: '\\frac{\\pi}{2}', sin: '1', cos: '0', tan: '\\text{Undefined}', csc: '1', sec: '\\text{Undefined}', cot: '0' },
  120: { deg: 120, rad: '\\frac{2\\pi}{3}', sin: '\\frac{\\sqrt{3}}{2}', cos: '-\\frac{1}{2}', tan: '-\\sqrt{3}', csc: '\\frac{2}{\\sqrt{3}}', sec: '-2', cot: '-\\frac{1}{\\sqrt{3}}' },
  135: { deg: 135, rad: '\\frac{3\\pi}{4}', sin: '\\frac{1}{\\sqrt{2}}', cos: '-\\frac{1}{\\sqrt{2}}', tan: '-1', csc: '\\sqrt{2}', sec: '-\\sqrt{2}', cot: '-1' },
  150: { deg: 150, rad: '\\frac{5\\pi}{6}', sin: '\\frac{1}{2}', cos: '-\\frac{\\sqrt{3}}{2}', tan: '-\\frac{1}{\\sqrt{3}}', csc: '2', sec: '-\\frac{2}{\\sqrt{3}}', cot: '-\\sqrt{3}' },
  180: { deg: 180, rad: '\\pi', sin: '0', cos: '-1', tan: '0', csc: '\\text{Undefined}', sec: '-1', cot: '\\text{Undefined}' },
  210: { deg: 210, rad: '\\frac{7\\pi}{6}', sin: '-\\frac{1}{2}', cos: '-\\frac{\\sqrt{3}}{2}', tan: '\\frac{1}{\\sqrt{3}}', csc: '-2', sec: '-\\frac{2}{\\sqrt{3}}', cot: '\\sqrt{3}' },
  225: { deg: 225, rad: '\\frac{5\\pi}{4}', sin: '-\\frac{1}{\\sqrt{2}}', cos: '-\\frac{1}{\\sqrt{2}}', tan: '1', csc: '-\\sqrt{2}', sec: '-\\sqrt{2}', cot: '1' },
  240: { deg: 240, rad: '\\frac{4\\pi}{3}', sin: '-\\frac{\\sqrt{3}}{2}', cos: '-\\frac{1}{2}', tan: '\\sqrt{3}', csc: '-\\frac{2}{\\sqrt{3}}', sec: '-2', cot: '\\frac{1}{\\sqrt{3}}' },
  270: { deg: 270, rad: '\\frac{3\\pi}{2}', sin: '-1', cos: '0', tan: '\\text{Undefined}', csc: '-1', sec: '\\text{Undefined}', cot: '0' },
  300: { deg: 300, rad: '\\frac{5\\pi}{3}', sin: '-\\frac{\\sqrt{3}}{2}', cos: '\\frac{1}{2}', tan: '-\\sqrt{3}', csc: '-\\frac{2}{\\sqrt{3}}', sec: '2', cot: '-\\frac{1}{\\sqrt{3}}' },
  315: { deg: 315, rad: '\\frac{7\\pi}{4}', sin: '-\\frac{1}{\\sqrt{2}}', cos: '\\frac{1}{\\sqrt{2}}', tan: '-1', csc: '-\\sqrt{2}', sec: '\\sqrt{2}', cot: '-1' },
  330: { deg: 330, rad: '\\frac{11\\pi}{6}', sin: '-\\frac{1}{2}', cos: '\\frac{\\sqrt{3}}{2}', tan: '-\\frac{1}{\\sqrt{3}}', csc: '-2', sec: '\\frac{2}{\\sqrt{3}}', cot: '-\\sqrt{3}' },
  360: { deg: 360, rad: '2\\pi', sin: '0', cos: '1', tan: '0', csc: '\\text{Undefined}', sec: '1', cot: '\\text{Undefined}' },
};

export const UnitCircleExplorer: React.FC = () => {
  const [angleDeg, setAngleDeg] = useState<number>(45);

  const rad = (angleDeg * Math.PI) / 180;
  const sinVal = Math.sin(rad);
  const cosVal = Math.cos(rad);
  const isCosZero = Math.abs(cosVal) < 1e-7;
  const isSinZero = Math.abs(sinVal) < 1e-7;

  // Reference angle θ_ref
  const normDeg = ((angleDeg % 360) + 360) % 360;
  let refAngle = 0;
  let quadrantName = '';
  if (normDeg >= 0 && normDeg <= 90) {
    refAngle = normDeg;
    quadrantName = normDeg === 0 ? 'X-Axis (+)' : normDeg === 90 ? 'Y-Axis (+)' : 'Quadrant I';
  } else if (normDeg > 90 && normDeg <= 180) {
    refAngle = 180 - normDeg;
    quadrantName = normDeg === 180 ? 'X-Axis (-)' : 'Quadrant II';
  } else if (normDeg > 180 && normDeg <= 270) {
    refAngle = normDeg - 180;
    quadrantName = normDeg === 270 ? 'Y-Axis (-)' : 'Quadrant III';
  } else {
    refAngle = 360 - normDeg;
    quadrantName = 'Quadrant IV';
  }

  // Exact data if standard
  const exact = STANDARD_VALUES[normDeg];

  // SVG Geometry (Center 160, 160, Scale R = 110)
  const cx = 160;
  const cy = 160;
  const R = 110;

  const px = cx + R * cosVal;
  const py = cy - R * sinVal;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Visual Exploration Lab
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Unit Circle: Projections, Coordinates & 6 Trigonometric Functions
          </h4>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/70">
            {quadrantName}
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 font-bold">
            θ_ref = {refAngle}°
          </span>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center gap-1">
        <span className="text-[10.5px] font-mono text-white/50 mr-1">Angles:</span>
        {[0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360].map((d) => (
          <button
            key={d}
            onClick={() => setAngleDeg(d)}
            className={`px-1.5 py-0.5 rounded text-[10.5px] font-mono transition-all ${
              angleDeg === d
                ? 'bg-amber-500 text-black font-bold'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            {d}°
          </button>
        ))}
      </div>

      {/* Slider */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-white/70">Continuous Angle (θ):</span>
          <span className="text-amber-300 font-bold">
            {angleDeg}° ({((angleDeg * Math.PI) / 180).toFixed(3)} rad)
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="360"
          step="1"
          value={angleDeg}
          onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
          className="w-full accent-amber-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
        />
      </div>

      {/* Canvas + Values Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Unit Circle SVG */}
        <div className="md:col-span-6 flex justify-center bg-[#090D22] p-4 rounded-xl border border-white/10 relative">
          <svg viewBox="0 0 320 320" className="w-full max-w-[280px] sm:max-w-[310px] h-auto select-none">
            {/* Grid Axes */}
            <line x1="20" y1={cy} x2="300" y2={cy} stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />
            <line x1={cx} y1="20" x2={cx} y2="300" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />

            {/* Axis labels */}
            <text x="302" y={cy + 4} fill="#ffffff" fillOpacity="0.5" fontSize="10" fontFamily="monospace">x</text>
            <text x={cx + 4} y="16" fill="#ffffff" fillOpacity="0.5" fontSize="10" fontFamily="monospace">y</text>

            {/* Unit Circle (R = 1) */}
            <circle cx={cx} cy={cy} r={R} fill="none" stroke="#38BDF8" strokeWidth="1.8" />

            {/* Quadrant Markers */}
            <text x="250" y="70" fill="#ffffff" fillOpacity="0.2" fontSize="11" fontWeight="bold">I (+,+)</text>
            <text x="40" y="70" fill="#ffffff" fillOpacity="0.2" fontSize="11" fontWeight="bold">II (-,+)</text>
            <text x="40" y="270" fill="#ffffff" fillOpacity="0.2" fontSize="11" fontWeight="bold">III (-,-)</text>
            <text x="250" y="270" fill="#ffffff" fillOpacity="0.2" fontSize="11" fontWeight="bold">IV (+,-)</text>

            {/* Reference Triangle Fill */}
            <polygon
              points={`${cx},${cy} ${px},${cy} ${px},${py}`}
              fill="#F59E0B"
              fillOpacity="0.15"
              stroke="#F59E0B"
              strokeDasharray="2 2"
              strokeWidth="1"
            />

            {/* Cosine Projection (Horizontal base) */}
            <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#06B6D4" strokeWidth="2.5" />

            {/* Sine Projection (Vertical altitude) */}
            <line x1={px} y1={cy} x2={px} y2={py} stroke="#EC4899" strokeWidth="2.5" />

            {/* Hypotenuse Vector (Radius = 1) */}
            <line x1={cx} y1={cy} x2={px} y2={py} stroke="#F59E0B" strokeWidth="2.5" />

            {/* Point P(cos θ, sin θ) */}
            <circle cx={px} cy={py} r="5" fill="#FBBF24" stroke="#ffffff" strokeWidth="1.5" />

            {/* Point coordinates label */}
            <text
              x={px + (cosVal >= 0 ? 8 : -75)}
              y={py + (sinVal >= 0 ? -10 : 18)}
              fill="#FDE68A"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="bold"
            >
              P({cosVal.toFixed(2)}, {sinVal.toFixed(2)})
            </text>

            {/* Labels on triangle sides */}
            <text
              x={cx + (px - cx) / 2}
              y={cy + (sinVal >= 0 ? 13 : -6)}
              fill="#22D3EE"
              fontSize="9"
              textAnchor="middle"
              fontFamily="monospace"
            >
              cos θ
            </text>
            <text
              x={px + (cosVal >= 0 ? 6 : -28)}
              y={cy - (cy - py) / 2}
              fill="#F472B6"
              fontSize="9"
              fontFamily="monospace"
            >
              sin θ
            </text>
          </svg>
        </div>

        {/* 6 Trigonometric Function Cards */}
        <div className="md:col-span-6 space-y-2.5">
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            {/* Sine */}
            <div className="p-2.5 rounded-xl bg-[#090D22] border border-pink-500/30">
              <span className="text-[10px] text-pink-400 block font-bold">sin θ (Vertical y)</span>
              <div className="text-base font-bold text-white mt-0.5">
                {exact ? <InlineMath math={exact.sin} /> : sinVal.toFixed(4)}
              </div>
              <span className="text-[10px] text-white/50 block">y-coordinate</span>
            </div>

            {/* Cosine */}
            <div className="p-2.5 rounded-xl bg-[#090D22] border border-cyan-500/30">
              <span className="text-[10px] text-cyan-400 block font-bold">cos θ (Horizontal x)</span>
              <div className="text-base font-bold text-white mt-0.5">
                {exact ? <InlineMath math={exact.cos} /> : cosVal.toFixed(4)}
              </div>
              <span className="text-[10px] text-white/50 block">x-coordinate</span>
            </div>

            {/* Tangent */}
            <div className="p-2.5 rounded-xl bg-[#090D22] border border-amber-500/30">
              <span className="text-[10px] text-amber-400 block font-bold">tan θ (Ratio y/x)</span>
              <div className="text-base font-bold text-white mt-0.5">
                {isCosZero ? (
                  <span className="text-rose-400 text-xs font-bold">Undefined (x=0)</span>
                ) : exact ? (
                  <InlineMath math={exact.tan} />
                ) : (
                  (sinVal / cosVal).toFixed(4)
                )}
              </div>
              <span className="text-[10px] text-white/50 block">Slope of radius</span>
            </div>

            {/* Cosecant */}
            <div className="p-2.5 rounded-xl bg-[#090D22] border border-purple-500/30">
              <span className="text-[10px] text-purple-400 block font-bold">cosec θ (1/y)</span>
              <div className="text-base font-bold text-white mt-0.5">
                {isSinZero ? (
                  <span className="text-rose-400 text-xs font-bold">Undefined (y=0)</span>
                ) : exact ? (
                  <InlineMath math={exact.csc} />
                ) : (
                  (1 / sinVal).toFixed(4)
                )}
              </div>
              <span className="text-[10px] text-white/50 block">Reciprocal of sin</span>
            </div>

            {/* Secant */}
            <div className="p-2.5 rounded-xl bg-[#090D22] border border-emerald-500/30">
              <span className="text-[10px] text-emerald-400 block font-bold">sec θ (1/x)</span>
              <div className="text-base font-bold text-white mt-0.5">
                {isCosZero ? (
                  <span className="text-rose-400 text-xs font-bold">Undefined (x=0)</span>
                ) : exact ? (
                  <InlineMath math={exact.sec} />
                ) : (
                  (1 / cosVal).toFixed(4)
                )}
              </div>
              <span className="text-[10px] text-white/50 block">Reciprocal of cos</span>
            </div>

            {/* Cotangent */}
            <div className="p-2.5 rounded-xl bg-[#090D22] border border-teal-500/30">
              <span className="text-[10px] text-teal-400 block font-bold">cot θ (x/y)</span>
              <div className="text-base font-bold text-white mt-0.5">
                {isSinZero ? (
                  <span className="text-rose-400 text-xs font-bold">Undefined (y=0)</span>
                ) : exact ? (
                  <InlineMath math={exact.cot} />
                ) : (
                  (cosVal / sinVal).toFixed(4)
                )}
              </div>
              <span className="text-[10px] text-white/50 block">Reciprocal of tan</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-center">
            <span className="text-amber-300 font-bold">Fundamental Circle Identity: </span>
            <InlineMath math="x^2 + y^2 = \cos^2\theta + \sin^2\theta = 1" />
          </div>
        </div>
      </div>
    </div>
  );
};
