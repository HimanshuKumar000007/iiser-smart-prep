import React, { useState } from 'react';
import { Compass, RefreshCw, Eye, ArrowRight, CircleDot } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function CartesianPolarConverter() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const [isDegrees, setIsDegrees] = useState(false);

  const isZero = a === 0 && b === 0;

  // Compute r and theta
  const r = Math.sqrt(a * a + b * b);
  // Principal argument in radians (-pi, pi]
  const thetaRad = isZero ? 0 : Math.atan2(b, a);
  const thetaDeg = (thetaRad * 180) / Math.PI;

  const displayTheta = isDegrees
    ? `${thetaDeg.toFixed(1)}°`
    : `${(thetaRad / Math.PI).toFixed(2)}π rad (${thetaRad.toFixed(2)})`;

  // Find quadrant
  const getQuadrant = () => {
    if (isZero) return 'Origin (Argument is UNDEFINED)';
    if (a > 0 && b === 0) return 'Positive Real Axis (θ = 0)';
    if (a < 0 && b === 0) return 'Negative Real Axis (θ = π)';
    if (a === 0 && b > 0) return 'Positive Imaginary Axis (θ = π/2)';
    if (a === 0 && b < 0) return 'Negative Imaginary Axis (θ = -π/2)';
    if (a > 0 && b > 0) return 'Quadrant I (0 < θ < π/2)';
    if (a < 0 && b > 0) return 'Quadrant II (π/2 < θ < π)';
    if (a < 0 && b < 0) return 'Quadrant III (-π < θ < -π/2)';
    return 'Quadrant IV (-π/2 < θ < 0)';
  };

  // SVG representation
  const size = 220;
  const center = size / 2;
  const scale = 20;

  const ptX = center + a * scale;
  const ptY = center - b * scale;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 05
            </span>
            <span className="text-xs font-mono text-white/50">Polar Form &amp; Argument</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Cartesian to Polar Conversion &amp; Principal Argument
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsDegrees(!isDegrees)}
            className="px-2.5 py-1 rounded-lg bg-white/10 text-white hover:bg-white/15 text-xs font-mono cursor-pointer"
          >
            {isDegrees ? 'Switch to Radians' : 'Switch to Degrees'}
          </button>
          <button
            onClick={() => {
              setA(1);
              setB(1);
            }}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Visual Polar Diagram */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-3 rounded-xl bg-[#060916]/90 border border-white/5">
          <div className="relative w-[210px] h-[210px]">
            <svg viewBox={`0 0 <InlineMath math="{size} " />{size}`} className="w-full h-full select-none">
              {/* Concentric radial rings */}
              {[1, 2, 3, 4].map((ring) => (
                <circle
                  key={ring}
                  cx={center}
                  cy={center}
                  r={ring * scale}
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />
              ))}

              {/* Axes */}
              <line x1={10} y1={center} x2={size - 10} y2={center} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
              <line x1={center} y1={10} x2={center} y2={size - 10} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />

              {/* Angle arc from positive real axis */}
              {!isZero && (
                <path
                  d={`M <InlineMath math="{center + 24} " />{center} A 24 24 0 <InlineMath math="{Math.abs(thetaRad) > Math.PI ? 1 : 0} " />{thetaRad < 0 ? 1 : 0} <InlineMath math="{center + 24 * Math.cos(thetaRad)} " />{center - 24 * Math.sin(thetaRad)}`}
                  fill="none"
                  stroke="#06B6D4"
                  strokeWidth="2"
                />
              )}

              {/* Radial line from origin */}
              {!isZero && (
                <line x1={center} y1={center} x2={ptX} y2={ptY} stroke="#F59E0B" strokeWidth="2.5" />
              )}

              {/* Point z */}
              <circle cx={ptX} cy={ptY} r="5" fill="#F59E0B" stroke="#ffffff" strokeWidth="1" />
              <text x={ptX + 6} y={ptY - 6} fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold">
                z({a}, {b})
              </text>
            </svg>
          </div>

          <div className="mt-2 text-center text-xs font-mono">
            <span className="text-cyan-300 font-bold block">{getQuadrant()}</span>
          </div>
        </div>

        {/* Right Column: Controls & Formulas */}
        <div className="lg:col-span-7 space-y-4">
          {/* Sliders for a and b */}
          <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-amber-400 font-bold">Cartesian Input: a + ib</span>
              <span className="text-white font-bold">{a} {b >= 0 ? `+ <InlineMath math="{b}i` : `- " />{Math.abs(b)}i`}</span>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-mono text-white/50 mb-1">
                <span>Real a = {a}</span>
              </div>
              <input
                type="range"
                min="-4"
                max="4"
                value={a}
                onChange={(e) => setA(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-mono text-white/50 mb-1">
                <span>Imaginary b = {b}</span>
              </div>
              <input
                type="range"
                min="-4"
                max="4"
                value={b}
                onChange={(e) => setB(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500"
              />
            </div>
          </div>

          {/* Polar Conversion Output */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#060916] to-[#060916] border border-amber-500/20 space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between">
              <span className="text-white/50">Modulus (r = |z|):</span>
              <span className="text-amber-300 font-bold">{r.toFixed(3)} (√{a * a + b * b})</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/50">Principal Argument (Arg z):</span>
              <span className="text-cyan-300 font-bold">
                {isZero ? 'UNDEFINED' : displayTheta}
              </span>
            </div>
            <div className="pt-2 border-t border-white/10 text-white font-sans text-xs sm:text-sm">
              <span className="text-white/50 font-mono text-xs block mb-1">Polar Form:</span>
              {isZero ? (
                <span className="text-white/70 italic">0 (origin has zero modulus and undefined argument)</span>
              ) : (
                <span className="text-amber-300 font-mono font-bold">
                  z = {r.toFixed(2)}(cos({displayTheta}) + i sin({displayTheta}))
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
