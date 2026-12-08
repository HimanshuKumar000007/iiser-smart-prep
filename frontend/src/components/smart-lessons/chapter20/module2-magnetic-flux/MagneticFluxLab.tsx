import React, { useState } from 'react';
import { Compass, RotateCw, Eye, Grid } from 'lucide-react';
import { InlineMath } from '../MathView';

export const MagneticFluxLab: React.FC = () => {
  // Controls
  const [bField, setBField] = useState<number>(0.8); // Tesla
  const [area, setArea] = useState<number>(0.12); // m^2
  const [angleDeg, setAngleDeg] = useState<number>(0); // 0 to 360 deg
  const [numTurns, setNumTurns] = useState<number>(50);

  // Computed values
  const angleRad = (angleDeg * Math.PI) / 180;
  const singleTurnFlux = bField * area * Math.cos(angleRad); // Wb
  const totalFluxLinkage = numTurns * singleTurnFlux; // Wb
  const effectiveArea = area * Math.abs(Math.cos(angleRad)); // m^2

  // Quick preset angles
  const setPreset = (deg: number) => {
    setAngleDeg(deg);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 shadow-xl my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
            <Compass className="w-4 h-4 text-amber-400" />
            <span>Interactive 3D Flux Explorer • Surface Vector Projection</span>
          </div>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Magnetic Flux &amp; Flux Linkage Simulator
          </h3>
        </div>

        {/* Quick Presets */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setPreset(0)}
            className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
              angleDeg === 0 ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            0° (Max +)
          </button>
          <button
            onClick={() => setPreset(60)}
            className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
              angleDeg === 60 ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            60° (Half)
          </button>
          <button
            onClick={() => setPreset(90)}
            className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
              angleDeg === 90 ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            90° (Zero)
          </button>
          <button
            onClick={() => setPreset(180)}
            className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
              angleDeg === 180 ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            180° (Max -)
          </button>
        </div>
      </div>

      {/* Main Viewport & Readout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG Projection Canvas */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[300px] relative select-none">
          <svg viewBox="-140 -100 280 200" className="w-full h-auto max-h-[260px]">
            <defs>
              <marker id="bArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M 0 0 L 6 3 L 0 6 z" fill="#38bdf8" />
              </marker>
              <marker id="nArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M 0 0 L 6 3 L 0 6 z" fill="#f59e0b" />
              </marker>
            </defs>

            {/* Parallel Magnetic Field Lines (Entering from left to right) */}
            {[-60, -35, -10, 15, 40, 65].map((y, idx) => (
              <g key={idx}>
                <line
                  x1="-120"
                  y1={y}
                  x2="110"
                  y2={y}
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  strokeOpacity="0.4"
                  markerEnd="url(#bArrow)"
                />
              </g>
            ))}
            <text x="115" y="-55" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
              B
            </text>

            {/* Rotating Loop: center at (0, 0), rotated by angleDeg */}
            {/* Loop geometry: ellipse in 2D representing circle rotated in 3D */}
            {/* The tilt angle with the y-axis is angleDeg */}
            <g transform={`rotate(${angleDeg})`}>
              {/* Back half of loop */}
              <ellipse
                cx="0"
                cy="0"
                rx="18"
                ry="55"
                fill="#f97316"
                fillOpacity="0.15"
                stroke="#f97316"
                strokeWidth="2.5"
              />

              {/* Loop Area Center Point */}
              <circle cx="0" cy="0" r="3" fill="#f59e0b" />

              {/* Area Normal Vector n̂ (perpendicular to loop plane) */}
              <line
                x1="0"
                y1="0"
                x2="65"
                y2="0"
                stroke="#f59e0b"
                strokeWidth="2.5"
                markerEnd="url(#nArrow)"
              />
              <text x="72" y="4" fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
                n̂
              </text>
            </g>

            {/* Reference Axis for Field B (horizontal line through center) */}
            <line x1="0" y1="0" x2="60" y2="0" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />

            {/* Angle Arc between B and n̂ */}
            {angleDeg > 2 && angleDeg < 178 && (
              <path
                d={`M 25 0 A 25 25 0 0 1 ${25 * Math.cos(angleRad)} ${25 * Math.sin(angleRad)}`}
                fill="none"
                stroke="#facc15"
                strokeWidth="1.5"
              />
            )}
            <text x="32" y="14" fill="#facc15" fontSize="10" fontWeight="bold">
              θ = {angleDeg}°
            </text>
          </svg>

          {/* Quick HUD Label */}
          <div className="absolute bottom-2 left-3 text-[11px] font-mono text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded border border-slate-800">
            Orientation:{' '}
            <span className="text-amber-400 font-bold">
              {angleDeg === 0
                ? 'Parallel (Maximum Flux)'
                : angleDeg === 90 || angleDeg === 270
                ? 'In-Plane / Edge-On (Zero Flux)'
                : angleDeg === 180
                ? 'Antiparallel (Maximum Negative Flux)'
                : `${angleDeg}° to field normal`}
            </span>
          </div>
        </div>

        {/* Real-time Math & Waveform Plot */}
        <div className="lg:col-span-5 space-y-3">
          {/* Readout Card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Quantitative Flux Readouts
            </span>

            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-850">
              <span className="text-slate-400">Single-Turn Flux (<InlineMath math="\Phi_B" />):</span>
              <span className={`font-mono font-bold ${singleTurnFlux >= 0 ? 'text-amber-300' : 'text-rose-400'}`}>
                {singleTurnFlux.toFixed(4)} Wb
              </span>
            </div>

            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-850">
              <span className="text-slate-400">Total Flux Linkage (<InlineMath math="\lambda = N\Phi_B" />):</span>
              <span className="font-mono text-emerald-400 font-bold">
                {totalFluxLinkage.toFixed(3)} Wb-turns
              </span>
            </div>

            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-850">
              <span className="text-slate-400">Effective Projected Area:</span>
              <span className="font-mono text-cyan-300 font-bold">
                {effectiveArea.toFixed(4)} m²
              </span>
            </div>

            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-slate-400">Flux Sign / Phase:</span>
              <span className="font-mono text-slate-300 font-bold">
                {singleTurnFlux > 0.0001 ? '+ Positive (Entering Front)' : singleTurnFlux < -0.0001 ? '- Negative (Entering Back)' : '0 Null Flux'}
              </span>
            </div>
          </div>

          {/* Mini Waveform Plot: Phi versus Theta */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
              <span>Flux Curve: <InlineMath math="\Phi_B(\theta) = BA\cos\theta" /></span>
              <span className="font-mono text-amber-400">{angleDeg}°</span>
            </div>
            <svg viewBox="0 0 200 65" className="w-full h-auto select-none">
              {/* Zero Line */}
              <line x1="10" y1="32.5" x2="190" y2="32.5" stroke="#334155" strokeWidth="1" strokeDasharray="2 2" />
              {/* Cosine Curve */}
              <path
                d="M 10 10 Q 55 10 100 32.5 T 190 55"
                fill="none"
                stroke="#64748b"
                strokeWidth="1.5"
              />
              {/* Exact plotted path */}
              <path
                d={Array.from({ length: 37 }).map((_, i) => {
                  const deg = i * 10;
                  const x = 10 + (deg / 360) * 180;
                  const y = 32.5 - Math.cos((deg * Math.PI) / 180) * 22;
                  return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                }).join(' ')}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
              />
              {/* Current Angle Indicator Dot */}
              <circle
                cx={10 + (angleDeg / 360) * 180}
                cy={32.5 - Math.cos(angleRad) * 22}
                r="4.5"
                fill="#ef4444"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            </svg>
            <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-0.5">
              <span>0° (+max)</span>
              <span>90° (0)</span>
              <span>180° (-max)</span>
              <span>270° (0)</span>
              <span>360° (+max)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Controls Sliders */}
      <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Angle Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Orientation Angle (<InlineMath math="\theta" />):</span>
            <span className="font-mono text-amber-400 font-bold">{angleDeg}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="360"
            step="1"
            value={angleDeg}
            onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Magnetic Field B */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Magnetic Field (<InlineMath math="B" />):</span>
            <span className="font-mono text-cyan-300 font-bold">{bField.toFixed(2)} T</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="2.5"
            step="0.05"
            value={bField}
            onChange={(e) => setBField(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Loop Area A */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Loop Area (<InlineMath math="A" />):</span>
            <span className="font-mono text-emerald-300 font-bold">{area.toFixed(2)} m²</span>
          </div>
          <input
            type="range"
            min="0.02"
            max="0.40"
            step="0.01"
            value={area}
            onChange={(e) => setArea(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>

        {/* Number of Turns N */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Coil Turns (<InlineMath math="N" />):</span>
            <span className="font-mono text-amber-400 font-bold">{numTurns} turns</span>
          </div>
          <input
            type="range"
            min="1"
            max="200"
            step="1"
            value={numTurns}
            onChange={(e) => setNumTurns(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
