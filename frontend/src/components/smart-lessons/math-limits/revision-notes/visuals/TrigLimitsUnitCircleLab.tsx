import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { fmtNum } from '../../limitsEngine';

export const TrigLimitsUnitCircleLab: React.FC = () => {
  const [theta, setTheta] = useState<number>(0.55); // radians

  const sinVal = Math.sin(theta);
  const cosVal = Math.cos(theta);
  const tanVal = Math.tan(theta);

  const sinOverTheta = sinVal / theta;
  const oneMinusCosOverTheta2 = (1 - cosVal) / (theta * theta);

  // SVG Geometry on Unit Circle
  const svgW = 440;
  const svgH = 260;
  const ox = 70;
  const oy = 210;
  const rScale = 160; // unit radius scale in pixels

  const px = ox + rScale * cosVal;
  const py = oy - rScale * sinVal;

  const ax = ox + rScale;
  const ay = oy;

  const tx = ax;
  const ty = oy - rScale * tanVal;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 05 Lab: Unit Circle Area Inequality
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Geometric Proof Architecture for sin(x)/x → 1 &amp; (1 - cos x)/x² → 1/2
          </h4>
        </div>
        <span className="text-xs font-mono text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20">
          Strict Radian Measure
        </span>
      </div>

      {/* SVG Geometric Diagram & Real-Time Readout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto select-none font-mono">
            {/* Sector OAP (shaded cyan) */}
            <path
              d={`M ${ox} ${oy} L ${ax} ${ay} A ${rScale} ${rScale} 0 0 0 ${px} ${py} Z`}
              fill="#06b6d4"
              fillOpacity={0.18}
            />

            {/* Inner Triangle OAP (shaded amber border) */}
            <polygon
              points={`${ox},${oy} ${ax},${ay} ${px},${py}`}
              fill="#f59e0b"
              fillOpacity={0.15}
              stroke="#f59e0b"
              strokeWidth={1.5}
            />

            {/* Outer Triangle OAT (shaded emerald border) */}
            <polygon
              points={`${ox},${oy} ${ax},${ay} ${tx},${ty}`}
              fill="none"
              stroke="#10b981"
              strokeWidth={1.5}
              strokeDasharray="4 2"
            />

            {/* Unit Circle Arc */}
            <path
              d={`M ${ax} ${ay} A ${rScale} ${rScale} 0 0 0 ${ox} ${oy - rScale}`}
              fill="none"
              stroke="#475569"
              strokeWidth={1.5}
            />

            {/* Radius OA and OP */}
            <line x1={ox} y1={oy} x2={ax} y2={ay} stroke="#94a3b8" strokeWidth={1.5} />
            <line x1={ox} y1={oy} x2={tx} y2={ty} stroke="#94a3b8" strokeWidth={1} strokeDasharray="2 2" />
            <line x1={ox} y1={oy} x2={px} y2={py} stroke="#38bdf8" strokeWidth={2} />

            {/* Tangent Line AT (vertical) */}
            <line x1={ax} y1={ay} x2={tx} y2={ty} stroke="#10b981" strokeWidth={2} />

            {/* Sine Altitude P to OA */}
            <line x1={px} y1={py} x2={px} y2={oy} stroke="#ec4899" strokeWidth={1.5} strokeDasharray="3 2" />

            {/* Vertex Dots */}
            <circle cx={ox} cy={oy} r={3.5} fill="#ffffff" />
            <circle cx={ax} cy={ay} r={3.5} fill="#ffffff" />
            <circle cx={px} cy={py} r={4.5} fill="#38bdf8" />
            <circle cx={tx} cy={ty} r={4.5} fill="#10b981" />

            {/* Labels */}
            <text x={ox - 15} y={oy + 15} fill="#94a3b8" fontSize="10">O</text>
            <text x={ax + 6} y={ay + 15} fill="#94a3b8" fontSize="10">A(1,0)</text>
            <text x={px - 8} y={py - 8} fill="#38bdf8" fontSize="10">P(cos θ, sin θ)</text>
            <text x={tx + 6} y={ty} fill="#10b981" fontSize="10">T(1, tan θ)</text>

            {/* Angle θ arc */}
            <path
              d={`M ${ox + 35} ${oy} A 35 35 0 0 0 ${ox + 35 * cosVal} ${oy - 35 * sinVal}`}
              fill="none"
              stroke="#f59e0b"
              strokeWidth={1.5}
            />
            <text x={ox + 42} y={oy - 10} fill="#f59e0b" fontSize="10">θ</text>
          </svg>

          <div className="text-[10px] text-white/50 font-mono mt-1 text-center">
            Amber △OAP &lt; Cyan Sector OAP &lt; Green △OAT
          </div>
        </div>

        {/* Readout and Inequality Steps */}
        <div className="lg:col-span-5 space-y-3 font-mono text-xs">
          {/* Angle Slider θ */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-cyan-300 font-bold">Angle (θ rad):</span>
              <span className="text-white font-bold bg-cyan-500/20 px-2 py-0.5 rounded">
                θ = {theta.toFixed(3)} rad ({((theta * 180) / Math.PI).toFixed(1)}°)
              </span>
            </div>
            <input
              type="range"
              min="0.05"
              max="1.15"
              step="0.01"
              value={theta}
              onChange={(e) => setTheta(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Area Inequality Chain */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[11px]">
            <div className="text-white/60 font-sans font-semibold">Area Chain Comparison:</div>
            <div className="flex justify-between text-amber-300">
              <span>Area(△OAP) = ½ sin θ:</span>
              <span>{(0.5 * sinVal).toFixed(4)}</span>
            </div>
            <div className="flex justify-between text-cyan-300">
              <span>Area(Sector OAP) = ½ θ:</span>
              <span>{(0.5 * theta).toFixed(4)}</span>
            </div>
            <div className="flex justify-between text-emerald-300">
              <span>Area(△OAT) = ½ tan θ:</span>
              <span>{(0.5 * tanVal).toFixed(4)}</span>
            </div>
          </div>

          {/* Squeezed Ratio Values */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-white font-semibold">Ratio sin(θ)/θ:</span>
              <span className="text-cyan-300 font-bold text-sm">{sinOverTheta.toFixed(5)}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-white font-semibold">Ratio (1 - cos θ)/θ²:</span>
              <span className="text-amber-300 font-bold text-sm">{oneMinusCosOverTheta2.toFixed(5)}</span>
            </div>
            <div className="text-[10px] text-white/50 pt-1 border-t border-white/10 text-center">
              As θ → 0: sin(θ)/θ → 1 and (1 - cos θ)/θ² → 1/2
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
