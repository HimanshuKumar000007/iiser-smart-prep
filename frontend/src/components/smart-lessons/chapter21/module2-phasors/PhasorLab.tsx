import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Compass, ArrowRight } from 'lucide-react';

export const PhasorLab: React.FC = () => {
  const [phaseDiffDeg, setPhaseDiffDeg] = useState(45); // Degrees: phi_v - phi_i
  const [voltageAmp, setVoltageAmp] = useState(80); // pixels
  const [currentAmp, setCurrentAmp] = useState(60); // pixels
  const [frequency, setFrequency] = useState(1); // Hz for smooth animation
  const [isPlaying, setIsPlaying] = useState(true);
  const [angle, setAngle] = useState(0); // current rotating angle in rad

  const requestRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(performance.now());

  const omega = 2 * Math.PI * frequency;
  const phaseDiffRad = (phaseDiffDeg * Math.PI) / 180;

  useEffect(() => {
    const animate = (now: number) => {
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isPlaying) {
        setAngle((prev) => (prev + omega * dt * 0.4) % (2 * Math.PI));
      }
      requestRef.current = requestAnimationFrame(animate);
    };

    lastTimeRef.current = performance.now();
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isPlaying, omega]);

  const handleReset = () => {
    setPhaseDiffDeg(45);
    setVoltageAmp(80);
    setCurrentAmp(60);
    setFrequency(1);
    setAngle(0);
    setIsPlaying(true);
  };

  // Phasor plane geometry
  const cx = 110;
  const cy = 110;

  // Voltage vector (at angle)
  const angleV = angle;
  const vx = cx + voltageAmp * Math.cos(angleV);
  const vy = cy - voltageAmp * Math.sin(angleV); // SVG y is inverted

  // Current vector (at angle - phaseDiffRad so voltage leads by phaseDiff)
  const angleI = angle - phaseDiffRad;
  const ix = cx + currentAmp * Math.cos(angleI);
  const iy = cy - currentAmp * Math.sin(angleI);

  // Time wave generation for right-side wave window
  const waveWidth = 260;
  const waveHeight = 220;
  const waveCy = waveHeight / 2;

  const pointsV: string[] = [];
  const pointsI: string[] = [];
  const numSamples = 60;

  for (let i = 0; i <= numSamples; i++) {
    const x = (i / numSamples) * waveWidth;
    // wave extends forward from current angle
    const thetaSample = angle + (i / numSamples) * 2 * Math.PI;
    const yV = waveCy - voltageAmp * Math.sin(thetaSample);
    const yI = waveCy - currentAmp * Math.sin(thetaSample - phaseDiffRad);
    pointsV.push(`${x.toFixed(1)},${yV.toFixed(1)}`);
    pointsI.push(`${x.toFixed(1)},${yI.toFixed(1)}`);
  }

  // Phase status classification
  const getPhaseStatus = () => {
    if (Math.abs(phaseDiffDeg) < 1) return { text: 'In Phase (Pure Resistor)', color: 'text-emerald-400', badge: 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300' };
    if (Math.abs(phaseDiffDeg - 90) < 1) return { text: 'Voltage Leads by 90° (Pure Inductor)', color: 'text-amber-400', badge: 'bg-amber-950/60 border-amber-500/40 text-amber-300' };
    if (Math.abs(phaseDiffDeg + 90) < 1) return { text: 'Current Leads by 90° (Pure Capacitor)', color: 'text-cyan-400', badge: 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300' };
    if (phaseDiffDeg > 0) return { text: `Voltage Leads Current by ${phaseDiffDeg}° (Inductive)`, color: 'text-amber-400', badge: 'bg-amber-950/60 border-amber-500/40 text-amber-300' };
    return { text: `Current Leads Voltage by ${Math.abs(phaseDiffDeg)}° (Capacitive)`, color: 'text-cyan-400', badge: 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300' };
  };

  const status = getPhaseStatus();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6 text-slate-200">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 font-bold block mb-1">
            Interactive Physics Laboratory 02
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Rotating Phasor Plane &amp; Sinusoidal Projection
          </h3>
          <p className="text-xs text-slate-400">
            Witness how counter-clockwise rotating vectors in the complex plane project onto the vertical axis to generate time-domain sinusoidal waves.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs transition cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Status Badge */}
      <div className={`p-3 rounded-xl border text-center font-mono text-xs font-bold ${status.badge}`}>
        Phase Relationship: {status.text}
      </div>

      {/* Dual Canvas: Phasor Circle (Left) & Sinusoidal Projection (Right) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-950/90 p-4 rounded-xl border border-slate-800">
        {/* Left: Phasor Circle (5 cols) */}
        <div className="md:col-span-5 flex flex-col items-center justify-center relative">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">
            ROTATING PHASORS (ω = {frequency} Hz)
          </span>

          <svg viewBox="0 0 220 220" className="w-[200px] h-[200px]">
            {/* Coordinate axes */}
            <line x1="10" y1={cy} x2="210" y2={cy} stroke="#334155" strokeWidth="1.5" />
            <line x1={cx} y1="10" x2={cx} y2="210" stroke="#334155" strokeWidth="1.5" />
            <text x="205" y={cy - 5} fill="#64748b" fontSize="9" textAnchor="end" fontFamily="monospace">Real</text>
            <text x={cx + 5} y="15" fill="#64748b" fontSize="9" fontFamily="monospace">Imag</text>

            {/* Reference Circles */}
            <circle cx={cx} cy={cy} r={voltageAmp} fill="none" stroke="#f59e0b" strokeOpacity="0.25" strokeDasharray="3 3" />
            <circle cx={cx} cy={cy} r={currentAmp} fill="none" stroke="#06b6d4" strokeOpacity="0.25" strokeDasharray="3 3" />

            {/* Current Vector (Cyan) */}
            <line x1={cx} y1={cy} x2={ix} y2={iy} stroke="#06b6d4" strokeWidth="2.5" />
            <circle cx={ix} cy={iy} r="4" fill="#06b6d4" />
            <text x={ix + 8} y={iy + 4} fill="#06b6d4" fontSize="10" fontWeight="bold" fontFamily="monospace">I₀</text>

            {/* Voltage Vector (Amber) */}
            <line x1={cx} y1={cy} x2={vx} y2={vy} stroke="#f59e0b" strokeWidth="3" />
            <circle cx={vx} cy={vy} r="4" fill="#f59e0b" />
            <text x={vx + 8} y={vy + 4} fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace">V₀</text>

            {/* Center Origin Dot */}
            <circle cx={cx} cy={cy} r="3" fill="#ffffff" />

            {/* CCW Rotation Arrow */}
            <path d="M 125,45 A 70 70 0 0 1 155,75" fill="none" stroke="#a855f7" strokeWidth="1.8" strokeDasharray="2 2" />
            <text x="145" y="55" fill="#a855f7" fontSize="9" fontFamily="monospace">ω ↺</text>
          </svg>
        </div>

        {/* Transfer connector arrow on desktop */}
        <div className="hidden md:flex md:col-span-1 items-center justify-center text-slate-600">
          <ArrowRight className="w-6 h-6 animate-pulse" />
        </div>

        {/* Right: Sinusoidal Projection Time Window (6 cols) */}
        <div className="md:col-span-6 flex flex-col justify-center">
          <div className="flex items-center justify-between text-xs mb-1 font-mono">
            <span className="text-slate-400">PROJECTED WAVEFORMS</span>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="text-amber-400 font-semibold">— v(t)</span>
              <span className="text-cyan-400 font-semibold">— i(t)</span>
            </div>
          </div>

          <div className="relative w-full h-[200px] bg-slate-950 border border-slate-900 rounded-lg overflow-hidden flex items-center justify-center">
            {/* Center Axis */}
            <svg viewBox={`0 0 ${waveWidth} ${waveHeight}`} className="w-full h-full">
              <line x1="0" y1={waveCy} x2={waveWidth} y2={waveCy} stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
              {/* Voltage Sine */}
              <polyline points={pointsV.join(' ')} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
              {/* Current Sine */}
              <polyline points={pointsI.join(' ')} fill="none" stroke="#06b6d4" strokeWidth="2" />

              {/* Instantaneous Projection Line from Left Phasor to Wave Origin */}
              <circle cx="0" cy={waveCy - voltageAmp * Math.sin(angleV)} r="4" fill="#f59e0b" />
              <circle cx="0" cy={waveCy - currentAmp * Math.sin(angleI)} r="4" fill="#06b6d4" />
            </svg>
          </div>
        </div>
      </div>

      {/* Preset Phase Selector Buttons */}
      <div className="space-y-2 pt-2 border-t border-slate-800">
        <span className="text-xs text-slate-400 block font-semibold">Canonical Circuit Phase Presets:</span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setPhaseDiffDeg(0)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              phaseDiffDeg === 0 ? 'bg-amber-500 text-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Pure Resistor (Δϕ = 0°)
          </button>
          <button
            onClick={() => setPhaseDiffDeg(90)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              phaseDiffDeg === 90 ? 'bg-amber-500 text-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Pure Inductor (V leads by +90°)
          </button>
          <button
            onClick={() => setPhaseDiffDeg(-90)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              phaseDiffDeg === -90 ? 'bg-amber-500 text-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Pure Capacitor (I leads by +90°)
          </button>
          <button
            onClick={() => setPhaseDiffDeg(45)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              phaseDiffDeg === 45 ? 'bg-amber-500 text-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Series R-L (Δϕ = +45°)
          </button>
          <button
            onClick={() => setPhaseDiffDeg(-45)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              phaseDiffDeg === -45 ? 'bg-amber-500 text-black' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Series R-C (Δϕ = -45°)
          </button>
        </div>
      </div>

      {/* Free Scrubber Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Phase Difference (Δϕ = ϕ_v - ϕ_i):</span>
            <span className={`font-mono font-bold ${status.color}`}>{phaseDiffDeg}°</span>
          </div>
          <input
            type="range"
            min="-180"
            max="180"
            step="5"
            value={phaseDiffDeg}
            onChange={(e) => setPhaseDiffDeg(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>-180° (Anti-phase)</span>
            <span>0° (In-phase)</span>
            <span>+180°</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Current Vector Length (I₀):</span>
            <span className="font-mono text-cyan-400 font-bold">{currentAmp} px</span>
          </div>
          <input
            type="range"
            min="30"
            max="95"
            step="5"
            value={currentAmp}
            onChange={(e) => setCurrentAmp(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>30 px</span>
            <span>95 px</span>
          </div>
        </div>
      </div>
    </div>
  );
};
