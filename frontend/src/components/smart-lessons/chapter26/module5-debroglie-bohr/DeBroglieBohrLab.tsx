import React, { useState, useEffect, useRef } from 'react';
import { InlineMath } from '../MathView';

export const DeBroglieBohrLab: React.FC = () => {
  const [quantumN, setQuantumN] = useState<number>(3);
  const [isFractional, setIsFractional] = useState<boolean>(false);
  const [fractionalValue, setFractionalValue] = useState<number>(3.4);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const phaseRef = useRef<number>(0);
  const animFrameRef = useRef<number | null>(null);
  const [currentPhase, setCurrentPhase] = useState<number>(0);

  // Active wave number (can be fractional if testing mismatch)
  const activeN = isFractional ? fractionalValue : quantumN;

  // Animation loop for pulsating/rotating standing wave
  useEffect(() => {
    if (!isPlaying) return;

    let lastTime = performance.now();
    const animateWave = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      phaseRef.current = (phaseRef.current + 2 * dt) % (2 * Math.PI);
      setCurrentPhase(phaseRef.current);
      animFrameRef.current = requestAnimationFrame(animateWave);
    };

    animFrameRef.current = requestAnimationFrame(animateWave);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying]);

  // Fundamental physical values for Hydrogen
  const a0 = 0.529177; // Angstroms
  const r_A = a0 * (quantumN * quantumN);
  const circumference_A = 2 * Math.PI * r_A;
  const lambda_A = circumference_A / quantumN;

  // Angular momentum
  const hbar = 1.0545718e-34; // J s
  const L = quantumN * hbar;

  const handleReset = () => {
    setQuantumN(3);
    setIsFractional(false);
    setFractionalValue(3.4);
    setIsPlaying(true);
  };

  // Generate SVG path for circular standing wave
  const center = 150;
  const baseRadius = 85;
  const waveAmplitude = isFractional ? 16 : 14;
  const pointsCount = 360;

  // Path coordinates
  const generatePath = () => {
    const coords: string[] = [];
    for (let i = 0; i <= pointsCount; i++) {
      const angle = (i / pointsCount) * 2 * Math.PI;
      // In standing wave: R(theta, t) = R0 + A * cos(n * theta) * cos(omega * t)
      // If fractional, phase mismatch causes wave to not close smoothly
      const waveModulation = Math.cos(activeN * angle) * Math.cos(currentPhase);
      const r = baseRadius + waveAmplitude * waveModulation;
      const x = center + r * Math.cos(angle);
      const y = center + r * Math.sin(angle);
      if (i === 0) coords.push(`M ${x.toFixed(2)} ${y.toFixed(2)}`);
      else coords.push(`L ${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    if (!isFractional) coords.push('Z');
    return coords.join(' ');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl my-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              Simulation 26.05
            </span>
            <span className="text-xs text-slate-400 font-mono">Matter-Wave Standing Resonance</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            de Broglie Standing Wave Quantisation Simulator
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Verify the standing wave boundary condition <InlineMath math="2\pi r = n\lambda" /> and contrast integer phase matching with destructive wave interference.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              isPlaying
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
            }`}
          >
            {isPlaying ? 'Pause Pulse' : 'Resume Pulse'}
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          >
            Reset Lab
          </button>
        </div>
      </div>

      {/* Control Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Integer Quantum Number Selector */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
            1. Quantised Standing Modes (n)
          </label>
          <div className="grid grid-cols-5 gap-1.5">
            {[1, 2, 3, 4, 5].map((nVal) => (
              <button
                key={nVal}
                disabled={isFractional}
                onClick={() => setQuantumN(nVal)}
                className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                  !isFractional && quantumN === nVal
                    ? 'bg-emerald-500 text-white border-emerald-400 shadow-md shadow-emerald-500/20'
                    : 'bg-slate-900/60 text-slate-400 border-slate-700/80 hover:bg-slate-700/50 hover:text-slate-200'
                }`}
              >
                n={nVal}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Integer states: Exact fit of <strong className="text-emerald-300">{quantumN} complete wavelengths</strong> around the orbit.
          </p>
        </div>

        {/* Phase Mismatch Test Toggle */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
            2. Phase Mismatch Test (Non-Integer)
          </label>
          <button
            onClick={() => setIsFractional(!isFractional)}
            className={`w-full py-2 text-xs font-bold rounded-lg border transition-all ${
              isFractional
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            {isFractional ? '⚠️ Active: Non-Integer Wave (Destructive Interference)' : 'Test Non-Integer Value (e.g. n = 3.4)'}
          </button>

          {isFractional && (
            <div className="mt-2">
              <div className="flex justify-between text-xs font-mono text-rose-400 mb-1">
                <span>Value:</span>
                <span>n = {fractionalValue.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="2.2"
                max="4.8"
                step="0.1"
                value={fractionalValue}
                onChange={(e) => setFractionalValue(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>
          )}
          <p className="text-[10px] text-slate-400 mt-2">
            Non-integer waves suffer continuous phase cancellation upon each orbit, destroying the orbital wave packet!
          </p>
        </div>

        {/* Quantum Resonance Telemetry */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5 flex flex-col justify-between">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">
            3. Boundary Condition Status
          </label>
          <div className="space-y-1.5 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-slate-400">Circumference (<InlineMath math="2\pi r" />):</span>
              <span className="text-white font-semibold">{circumference_A.toFixed(2)} Å</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Wavelength (<InlineMath math="\lambda" />):</span>
              <span className="text-sky-300 font-semibold">{lambda_A.toFixed(2)} Å</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-700/50">
              <span className="text-slate-400">Interference Status:</span>
              <span className={isFractional ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>
                {isFractional ? 'Destructive (Vanishes)' : 'Constructive (Stationary)'}
              </span>
            </div>
          </div>
          <div className="text-[10px] text-slate-400 mt-2">
            Bohr Criterion: <InlineMath math="m_e v r = n \hbar" />
          </div>
        </div>
      </div>

      {/* SVG Canvas for Circular Electron Wave */}
      <div className="relative bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-6 mb-6 flex flex-col items-center justify-center overflow-hidden">
        <svg width="300" height="300" viewBox="0 0 300 300" className="overflow-visible">
          <defs>
            <radialGradient id="deBroglieNucleus" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#b91c1c" />
            </radialGradient>
          </defs>

          {/* Unperturbed Classical Bohr Circle Track */}
          <circle
            cx={center}
            cy={center}
            r={baseRadius}
            fill="none"
            stroke="#334155"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Central Nucleus */}
          <circle cx={center} cy={center} r="10" fill="url(#deBroglieNucleus)" stroke="#fca5a5" strokeWidth="1.5" />
          <text
            x={center}
            y={center + 3}
            fill="#ffffff"
            fontSize="8"
            fontWeight="bold"
            textAnchor="middle"
            fontFamily="sans-serif"
          >
            +e
          </text>

          {/* Matter Wave Oscillating Loop */}
          <path
            d={generatePath()}
            fill="none"
            stroke={isFractional ? '#f43f5e' : '#10b981'}
            strokeWidth={isFractional ? '2' : '3'}
            strokeLinejoin="round"
            style={{
              filter: isFractional ? 'none' : 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.6))'
            }}
          />

          {/* Nodes markers (only if integer) */}
          {!isFractional &&
            Array.from({ length: quantumN * 2 }).map((_, idx) => {
              const nodeAngle = (idx / (quantumN * 2)) * 2 * Math.PI;
              const nx = center + baseRadius * Math.cos(nodeAngle);
              const ny = center + baseRadius * Math.sin(nodeAngle);
              return (
                <circle
                  key={idx}
                  cx={nx}
                  cy={ny}
                  r="2.5"
                  fill="#ffffff"
                  stroke="#10b981"
                  strokeWidth="1"
                />
              );
            })}
        </svg>

        <div className="mt-2 text-center text-xs font-mono text-slate-400">
          {!isFractional ? (
            <span className="text-emerald-400 font-semibold">
              ✓ Stationary Standing Wave: Exactly {quantumN} full wavelengths fit around <InlineMath math="2\pi r" /> without destructive phase cancellation.
            </span>
          ) : (
            <span className="text-rose-400 font-semibold">
              ✕ Broken Boundary Condition: Wave ends out of phase (<InlineMath math={`n = ${fractionalValue.toFixed(1)}`} />). Destructive interference cancels electron probability amplitude!
            </span>
          )}
        </div>
      </div>

      {/* Physics Quantitative Telemetry Dashboard */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Quantum Mode (<InlineMath math="n" />)</div>
          <div className="text-lg font-bold font-mono text-emerald-400 mt-1">
            {isFractional ? `${fractionalValue.toFixed(1)} (Non-integer)` : `n = ${quantumN}`}
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            {quantumN * 2} Nodes Around Orbit
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Circumference (<InlineMath math="2\pi r_n" />)</div>
          <div className="text-lg font-bold font-mono text-sky-400 mt-1">
            {circumference_A.toFixed(2)} Å
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            <InlineMath math="r_n = " /> {r_A.toFixed(2)} Å
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">de Broglie Wavelength (<InlineMath math="\lambda" />)</div>
          <div className="text-lg font-bold font-mono text-purple-400 mt-1">
            {lambda_A.toFixed(2)} Å
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            <InlineMath math="\lambda_n = n \times 3.32\text{ \AA}" />
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Angular Momentum (<InlineMath math="L" />)</div>
          <div className="text-lg font-bold font-mono text-amber-400 mt-1">
            {quantumN} ℏ
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            {(L * 1e34).toFixed(2)} × 10⁻³⁴ J·s
          </div>
        </div>
      </div>
    </div>
  );
};
