import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Play, Pause, Sparkles, Sliders, Info, Eye, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export const HuygensWavefrontLab: React.FC = () => {
  const [mode, setMode] = useState<'plane' | 'spherical' | 'cylindrical'>('plane');
  const [waveSpeed, setWaveSpeed] = useState<number>(2.5); // pixels per tick
  const [elapsedTime, setElapsedTime] = useState<number>(25); // 0 to 60
  const [waveletCount, setWaveletCount] = useState<number>(7); // number of secondary sources
  const [wavelength, setWavelength] = useState<number>(40); // px
  const [showWavelets, setShowWavelets] = useState<boolean>(true);
  const [showRays, setShowRays] = useState<boolean>(true);
  const [showEnvelope, setShowEnvelope] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }

    const step = () => {
      setElapsedTime((prev) => {
        if (prev >= 60) return 0;
        return prev + 0.35;
      });
      animRef.current = requestAnimationFrame(step);
    };

    animRef.current = requestAnimationFrame(step);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setElapsedTime(25);
    setWaveSpeed(2.5);
    setWaveletCount(7);
    setWavelength(40);
    setShowWavelets(true);
    setShowRays(true);
    setShowEnvelope(true);
  };

  // Wavelet radius
  const waveletRadius = waveSpeed * elapsedTime;
  const frequency = (waveSpeed * 10 / (wavelength / 10)).toFixed(2);

  // SVG dimensions
  const svgWidth = 640;
  const svgHeight = 320;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-cyan-500/20 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Lab • Simulation 24.01</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
            Huygens' Wavefront & Secondary Wavelet Simulator
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Visualize how secondary spherical wavelets expand and synthesize the forward envelope wavefront in real time.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-white/10">
          <button
            onClick={() => { setMode('plane'); setElapsedTime(25); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
              mode === 'plane'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Plane Wavefront
          </button>
          <button
            onClick={() => { setMode('spherical'); setElapsedTime(25); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
              mode === 'spherical'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Spherical
          </button>
          <button
            onClick={() => { setMode('cylindrical'); setElapsedTime(25); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
              mode === 'cylindrical'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Cylindrical
          </button>
        </div>
      </div>

      {/* Interactive Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-black/40 border border-white/5 text-xs">
        {/* Elapsed Time Control */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Elapsed Time (Δt):</span>
            <span className="text-cyan-400 font-bold">{elapsedTime.toFixed(1)} ps</span>
          </div>
          <input
            type="range"
            min={0}
            max={60}
            step={0.5}
            value={elapsedTime}
            onChange={(e) => setElapsedTime(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Wave Speed Control */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Wave Speed (v):</span>
            <span className="text-amber-400 font-bold">{waveSpeed.toFixed(1)} × 10⁸ m/s</span>
          </div>
          <input
            type="range"
            min={1.0}
            max={4.0}
            step={0.1}
            value={waveSpeed}
            onChange={(e) => setWaveSpeed(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        {/* Wavelet Density */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Wavelet Sources (N):</span>
            <span className="text-emerald-400 font-bold">{waveletCount}</span>
          </div>
          <input
            type="range"
            min={5}
            max={13}
            step={2}
            value={waveletCount}
            onChange={(e) => setWaveletCount(parseInt(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>

        {/* Wavelength */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Wavelength (λ):</span>
            <span className="text-violet-400 font-bold">{wavelength * 12.5} nm</span>
          </div>
          <input
            type="range"
            min={30}
            max={60}
            step={5}
            value={wavelength}
            onChange={(e) => setWavelength(parseInt(e.target.value))}
            className="w-full accent-violet-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Toggle Switches & Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-4 py-2 rounded-xl font-mono font-bold flex items-center gap-2 transition cursor-pointer shadow-lg ${
              isPlaying
                ? 'bg-rose-500 hover:bg-rose-400 text-white'
                : 'bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-black'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause' : 'Animate Wavelet Envelope'}</span>
          </button>

          <button
            onClick={handleReset}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer flex items-center gap-1.5 font-mono"
            title="Reset Simulator"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Visual Layer Toggles */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <button
            onClick={() => setShowWavelets(!showWavelets)}
            className={`px-2.5 py-1.5 rounded-lg border transition cursor-pointer ${
              showWavelets
                ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                : 'bg-white/5 border-white/5 text-slate-500'
            }`}
          >
            Wavelets: {showWavelets ? 'ON' : 'OFF'}
          </button>
          <button
            onClick={() => setShowEnvelope(!showEnvelope)}
            className={`px-2.5 py-1.5 rounded-lg border transition cursor-pointer ${
              showEnvelope
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                : 'bg-white/5 border-white/5 text-slate-500'
            }`}
          >
            Envelope: {showEnvelope ? 'ON' : 'OFF'}
          </button>
          <button
            onClick={() => setShowRays(!showRays)}
            className={`px-2.5 py-1.5 rounded-lg border transition cursor-pointer ${
              showRays
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                : 'bg-white/5 border-white/5 text-slate-500'
            }`}
          >
            Rays: {showRays ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* SVG Canvas Simulator */}
      <div className="relative rounded-2xl overflow-hidden bg-[#030616] border border-white/10 p-2 sm:p-4">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto max-h-[360px] select-none"
        >
          {/* Subtle Background Grid */}
          <defs>
            <pattern id="grid24" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            </pattern>
            {/* Linear gradient for forward envelope */}
            <linearGradient id="envelopeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
            </linearGradient>
            <marker id="arrowCyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#06b6d4" />
            </marker>
            <marker id="arrowAmber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#f59e0b" />
            </marker>
          </defs>
          <rect width={svgWidth} height={svgHeight} fill="url(#grid24)" />

          {/* ────────────────── MODE 1: PLANE WAVEFRONT ────────────────── */}
          {mode === 'plane' && (() => {
            const initialX = 140;
            const finalX = initialX + waveletRadius;
            const pointsY: number[] = [];
            const stepY = (svgHeight - 80) / (waveletCount - 1);
            for (let i = 0; i < waveletCount; i++) {
              pointsY.push(40 + i * stepY);
            }

            return (
              <g>
                {/* Initial Plane Wavefront */}
                <line
                  x1={initialX}
                  y1={30}
                  x2={initialX}
                  y2={svgHeight - 30}
                  stroke="#38bdf8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <text x={initialX} y={22} fill="#38bdf8" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  Primary Wavefront W₁ (t = 0)
                </text>

                {/* Secondary Sources & Wavelets */}
                {pointsY.map((y, idx) => (
                  <g key={idx}>
                    {/* Secondary Wavelet Arc (Forward semicircle) */}
                    {showWavelets && (
                      <path
                        d={`M ${initialX} ${y - waveletRadius} A ${waveletRadius} ${waveletRadius} 0 0 1 ${initialX} ${y + waveletRadius}`}
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="1.2"
                        strokeDasharray={waveletRadius > 0 ? '4,3' : 'none'}
                        strokeOpacity="0.65"
                      />
                    )}

                    {/* Rays (Wavefront Normals) */}
                    {showRays && (
                      <line
                        x1={initialX}
                        y1={y}
                        x2={finalX}
                        y2={y}
                        stroke="#f59e0b"
                        strokeWidth="1.5"
                        strokeDasharray="3,3"
                        markerEnd="url(#arrowAmber)"
                      />
                    )}

                    {/* Secondary Source Point */}
                    <circle cx={initialX} cy={y} r="3.5" fill="#f43f5e" />
                  </g>
                ))}

                {/* Forward Tangent Envelope (New Wavefront) */}
                {showEnvelope && waveletRadius > 2 && (
                  <g>
                    <line
                      x1={finalX}
                      y1={30}
                      x2={finalX}
                      y2={svgHeight - 30}
                      stroke="url(#envelopeGrad)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <text x={finalX} y={22} fill="#10b981" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                      Forward Envelope W₂ (t = Δt)
                    </text>
                  </g>
                )}

                {/* Radius Annotation */}
                {waveletRadius > 10 && (
                  <g>
                    <line
                      x1={initialX}
                      y1={svgHeight - 20}
                      x2={finalX}
                      y2={svgHeight - 20}
                      stroke="#06b6d4"
                      strokeWidth="1.5"
                    />
                    <circle cx={initialX} cy={svgHeight - 20} r="2" fill="#06b6d4" />
                    <circle cx={finalX} cy={svgHeight - 20} r="2" fill="#06b6d4" />
                    <text
                      x={(initialX + finalX) / 2}
                      y={svgHeight - 7}
                      fill="#06b6d4"
                      fontSize="11"
                      fontFamily="monospace"
                      textAnchor="middle"
                      fontWeight="bold"
                    >
                      r = vΔt = {waveletRadius.toFixed(1)} px
                    </text>
                  </g>
                )}
              </g>
            );
          })()}

          {/* ────────────────── MODE 2: SPHERICAL WAVEFRONT ────────────────── */}
          {mode === 'spherical' && (() => {
            const centerX = 120;
            const centerY = svgHeight / 2;
            const rPrimary = 60;
            const rEnvelope = rPrimary + waveletRadius;

            // Generate source points along primary circular arc
            const angles: number[] = [];
            const sweep = Math.PI * 0.7; // -0.35pi to +0.35pi
            for (let i = 0; i < waveletCount; i++) {
              angles.push(-sweep / 2 + (i / (waveletCount - 1)) * sweep);
            }

            return (
              <g>
                {/* Central Point Source */}
                <circle cx={centerX} cy={centerY} r="5" fill="#f43f5e" />
                <text x={centerX} y={centerY - 10} fill="#f43f5e" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  Point Source S
                </text>

                {/* Primary Spherical Wavefront W1 */}
                <path
                  d={`M ${centerX + rPrimary * Math.cos(-sweep/2)} ${centerY + rPrimary * Math.sin(-sweep/2)} A ${rPrimary} ${rPrimary} 0 0 1 ${centerX + rPrimary * Math.cos(sweep/2)} ${centerY + rPrimary * Math.sin(sweep/2)}`}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="3.5"
                />
                <text x={centerX + rPrimary + 10} y={centerY - 65} fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  Primary Arc W₁
                </text>

                {/* Secondary Sources on Primary Arc */}
                {angles.map((ang, idx) => {
                  const px = centerX + rPrimary * Math.cos(ang);
                  const py = centerY + rPrimary * Math.sin(ang);
                  const endX = centerX + rEnvelope * Math.cos(ang);
                  const endY = centerY + rEnvelope * Math.sin(ang);

                  return (
                    <g key={idx}>
                      {/* Secondary spherical wavelet */}
                      {showWavelets && (
                        <circle
                          cx={px}
                          cy={py}
                          r={waveletRadius}
                          fill="none"
                          stroke="#06b6d4"
                          strokeWidth="1.2"
                          strokeDasharray="4,3"
                          strokeOpacity="0.6"
                        />
                      )}

                      {/* Radial Ray */}
                      {showRays && (
                        <line
                          x1={px}
                          y1={py}
                          x2={endX}
                          y2={endY}
                          stroke="#f59e0b"
                          strokeWidth="1.5"
                          strokeDasharray="3,3"
                          markerEnd="url(#arrowAmber)"
                        />
                      )}

                      {/* Source Point */}
                      <circle cx={px} cy={py} r="3.5" fill="#f43f5e" />
                    </g>
                  );
                })}

                {/* Forward Envelope W2 */}
                {showEnvelope && waveletRadius > 2 && (
                  <g>
                    <path
                      d={`M ${centerX + rEnvelope * Math.cos(-sweep/2)} ${centerY + rEnvelope * Math.sin(-sweep/2)} A ${rEnvelope} ${rEnvelope} 0 0 1 ${centerX + rEnvelope * Math.cos(sweep/2)} ${centerY + rEnvelope * Math.sin(sweep/2)}`}
                      fill="none"
                      stroke="url(#envelopeGrad)"
                      strokeWidth="3.5"
                    />
                    <text x={centerX + rEnvelope + 10} y={centerY + 65} fill="#10b981" fontSize="11" fontFamily="monospace" fontWeight="bold">
                      Concentric Envelope W₂
                    </text>
                  </g>
                )}
              </g>
            );
          })()}

          {/* ────────────────── MODE 3: CYLINDRICAL WAVEFRONT ────────────────── */}
          {mode === 'cylindrical' && (() => {
            const lineX = 140;
            const rPrimary = 50;
            const rEnvelope = rPrimary + waveletRadius;
            const stepY = 30;
            const sourcePoints = [80, 110, 140, 170, 200, 230];

            return (
              <g>
                {/* Linear Source Filament */}
                <line x1={lineX} y1={50} x2={lineX} y2={svgHeight - 50} stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />
                <text x={lineX} y={40} fill="#f43f5e" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  Extended Linear Source
                </text>

                {/* Primary Cylindrical Boundary */}
                <line x1={lineX + rPrimary} y1={50} x2={lineX + rPrimary} y2={svgHeight - 50} stroke="#38bdf8" strokeWidth="3" />
                <text x={lineX + rPrimary} y={40} fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle">
                  Cylinder Profile W₁
                </text>

                {/* Wavelets from line */}
                {sourcePoints.map((y, idx) => (
                  <g key={idx}>
                    {showWavelets && (
                      <circle
                        cx={lineX + rPrimary}
                        cy={y}
                        r={waveletRadius}
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="1.2"
                        strokeDasharray="4,3"
                        strokeOpacity="0.6"
                      />
                    )}
                    {showRays && (
                      <line
                        x1={lineX + rPrimary}
                        y1={y}
                        x2={lineX + rEnvelope}
                        y2={y}
                        stroke="#f59e0b"
                        strokeWidth="1.5"
                        strokeDasharray="3,3"
                        markerEnd="url(#arrowAmber)"
                      />
                    )}
                    <circle cx={lineX + rPrimary} cy={y} r="3" fill="#f43f5e" />
                  </g>
                ))}

                {/* Cylindrical Envelope */}
                {showEnvelope && waveletRadius > 2 && (
                  <g>
                    <line x1={lineX + rEnvelope} y1={50} x2={lineX + rEnvelope} y2={svgHeight - 50} stroke="url(#envelopeGrad)" strokeWidth="3" />
                    <text x={lineX + rEnvelope} y={svgHeight - 35} fill="#10b981" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                      Expanded Cylindrical Envelope W₂
                    </text>
                  </g>
                )}
              </g>
            );
          })()}
        </svg>

        {/* Real-Time Telemetry Bar */}
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-white/10 text-[11px] font-mono">
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Wavelet Radius r:</span>
            <span className="text-cyan-400 font-bold">{waveletRadius.toFixed(1)} px (vΔt)</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Frequency f = v/λ:</span>
            <span className="text-amber-400 font-bold">{frequency} × 10¹⁴ Hz</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Wavefront Form:</span>
            <span className="text-emerald-400 font-bold capitalize">{mode} Wave</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Rays to Wavefront:</span>
            <span className="text-violet-400 font-bold">Orthogonal (90°)</span>
          </div>
        </div>
      </div>

      {/* Explanatory Takeaway Card */}
      <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-slate-300 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white block mb-0.5 font-heading">
            Huygens' Envelope Construction Principle:
          </span>
          Every point on a primary wavefront acts as a new center of disturbance emitting secondary spherical wavelets. The common tangential forward surface enveloping all these wavelets at time <InlineMath math="\Delta t" /> gives the new wavefront. Notice that the rays (amber dashed lines) are everywhere locally normal to both the primary wavefront and the resulting envelope in an isotropic medium.
        </div>
      </div>
    </div>
  );
};
