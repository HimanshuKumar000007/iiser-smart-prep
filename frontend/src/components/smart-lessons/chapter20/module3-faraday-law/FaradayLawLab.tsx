import React, { useState } from 'react';
import { Compass, Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { InlineMath } from '../MathView';

export const FaradayLawLab: React.FC = () => {
  // Waveform types: 'linear' | 'quadratic' | 'sinusoidal' | 'trapezoid'
  const [waveType, setWaveType] = useState<'linear' | 'quadratic' | 'sinusoidal' | 'trapezoid'>('sinusoidal');
  const [timeCursor, setTimeCursor] = useState<number>(3.5); // 0 to 10 s
  const [numTurns, setNumTurns] = useState<number>(100);
  const [amplitude, setAmplitude] = useState<number>(1.2); // Wb or scale

  // Function to compute Phi(t) and dPhi/dt(t)
  const computePhysicsAt = (t: number) => {
    let phi = 0;
    let dphidt = 0;

    if (waveType === 'linear') {
      // phi(t) = a * t - offset
      const a = (amplitude * 2) / 10;
      phi = a * t - amplitude;
      dphidt = a;
    } else if (waveType === 'quadratic') {
      // phi(t) = a * (t - 5)^2 - offset
      const a = amplitude / 25;
      phi = a * Math.pow(t - 5, 2) - amplitude / 2;
      dphidt = 2 * a * (t - 5);
    } else if (waveType === 'sinusoidal') {
      // phi(t) = A * cos(omega * t), omega = 2pi / 10
      const omega = (2 * Math.PI) / 10;
      phi = amplitude * Math.cos(omega * t);
      dphidt = -amplitude * omega * Math.sin(omega * t);
    } else if (waveType === 'trapezoid') {
      // 0-2s: flat, 2-5s: ramp up, 5-7s: flat, 7-10s: ramp down
      if (t < 2) {
        phi = -amplitude;
        dphidt = 0;
      } else if (t < 5) {
        const slope = (2 * amplitude) / 3;
        phi = -amplitude + slope * (t - 2);
        dphidt = slope;
      } else if (t < 7) {
        phi = amplitude;
        dphidt = 0;
      } else {
        const slope = -(2 * amplitude) / 3;
        phi = amplitude + slope * (t - 7);
        dphidt = slope;
      }
    }

    const emf = -numTurns * dphidt;
    return { phi, dphidt, emf };
  };

  const currentPhysics = computePhysicsAt(timeCursor);

  // Generate 100 sample points for SVG plotting
  const samplePoints = Array.from({ length: 101 }).map((_, i) => {
    const t = (i / 100) * 10;
    return { t, ...computePhysicsAt(t) };
  });

  // SVG dimensions: viewBox 0 0 300 90 for each plot
  const scaleT = (t: number) => 25 + (t / 10) * 250;
  const scalePhi = (p: number) => 45 - (p / (amplitude * 1.5)) * 35;
  const maxEmf = numTurns * amplitude * (waveType === 'sinusoidal' ? 0.65 : 0.7);
  const scaleEmf = (e: number) => 45 - (e / (maxEmf || 1)) * 35;

  const phiPath = samplePoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${scaleT(pt.t).toFixed(1)} ${scalePhi(pt.phi).toFixed(1)}`)
    .join(' ');

  const emfPath = samplePoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${scaleT(pt.t).toFixed(1)} ${scaleEmf(pt.emf).toFixed(1)}`)
    .join(' ');

  const cursorX = scaleT(timeCursor);
  const cursorYPhi = scalePhi(currentPhysics.phi);
  const cursorYEmf = scaleEmf(currentPhysics.emf);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 shadow-xl my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
            <Activity className="w-4 h-4 text-amber-400" />
            <span>Interactive Calculus Laboratory • Derivative &amp; Sign</span>
          </div>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Faraday's Law: Flux Rate vs. Induced EMF Analyzer
          </h3>
        </div>

        {/* Waveform Selector */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setWaveType('sinusoidal')}
            className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
              waveType === 'sinusoidal' ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            Harmonic (Sinusoidal)
          </button>
          <button
            onClick={() => setWaveType('quadratic')}
            className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
              waveType === 'quadratic' ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            Quadratic (<InlineMath math="t^2" />)
          </button>
          <button
            onClick={() => setWaveType('trapezoid')}
            className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
              waveType === 'trapezoid' ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            Piecewise (Trapezoid)
          </button>
          <button
            onClick={() => setWaveType('linear')}
            className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
              waveType === 'linear' ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            Linear Ramp
          </button>
        </div>
      </div>

      {/* Synchronized Dual Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-4 select-none">
          {/* Graph 1: Magnetic Flux Phi(t) */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-amber-400 font-bold">1. Magnetic Flux: <InlineMath math="\Phi_B(t)" /></span>
              <span className="text-slate-400">Value at t = {timeCursor.toFixed(2)}s: <strong className="text-amber-300 font-mono">{currentPhysics.phi.toFixed(3)} Wb</strong></span>
            </div>
            <svg viewBox="0 0 300 90" className="w-full h-auto bg-slate-900/60 rounded-lg border border-slate-850">
              {/* Grid / Zero Line */}
              <line x1="25" y1="45" x2="280" y2="45" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="25" y1="5" x2="25" y2="85" stroke="#475569" strokeWidth="1.5" />
              <text x="20" y="48" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">0</text>
              <text x="20" y="15" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">+Φ</text>
              <text x="20" y="80" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">-Φ</text>

              {/* Curve */}
              <path d={phiPath} fill="none" stroke="#f59e0b" strokeWidth="2.5" />

              {/* Tangent Slope Line at cursor */}
              <line
                x1={cursorX - 25}
                y1={cursorYPhi - (currentPhysics.dphidt / (amplitude * 1.5)) * 35 * -0.5}
                x2={cursorX + 25}
                y2={cursorYPhi + (currentPhysics.dphidt / (amplitude * 1.5)) * 35 * -0.5}
                stroke="#38bdf8"
                strokeWidth="2"
                strokeDasharray="2 2"
              />

              {/* Cursor Point */}
              <circle cx={cursorX} cy={cursorYPhi} r="4" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
              {/* Vertical Guide */}
              <line x1={cursorX} y1="5" x2={cursorX} y2="85" stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.4" />
            </svg>
          </div>

          {/* Graph 2: Induced EMF E(t) = -N * dPhi/dt */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-emerald-400 font-bold">2. Induced EMF: <InlineMath math="\mathcal{E}(t) = -N\frac{d\Phi_B}{dt}" /></span>
              <span className="text-slate-400">Value at t = {timeCursor.toFixed(2)}s: <strong className="text-emerald-300 font-mono">{currentPhysics.emf.toFixed(2)} V</strong></span>
            </div>
            <svg viewBox="0 0 300 90" className="w-full h-auto bg-slate-900/60 rounded-lg border border-slate-850">
              {/* Grid / Zero Line */}
              <line x1="25" y1="45" x2="280" y2="45" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="25" y1="5" x2="25" y2="85" stroke="#475569" strokeWidth="1.5" />
              <text x="20" y="48" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">0</text>
              <text x="20" y="15" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">+V</text>
              <text x="20" y="80" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">-V</text>

              {/* Curve */}
              <path d={emfPath} fill="none" stroke="#10b981" strokeWidth="2.5" />

              {/* Cursor Point */}
              <circle cx={cursorX} cy={cursorYEmf} r="4" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
              {/* Vertical Guide */}
              <line x1={cursorX} y1="5" x2={cursorX} y2="85" stroke="#10b981" strokeWidth="1" strokeOpacity="0.4" />
            </svg>
          </div>
        </div>

        {/* Readout Dashboard */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Calculus Derivative Readouts
            </span>

            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-850">
              <span className="text-slate-400">Instantaneous Time (<InlineMath math="t" />):</span>
              <span className="font-mono text-white font-bold">{timeCursor.toFixed(2)} s</span>
            </div>

            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-850">
              <span className="text-slate-400">Instantaneous Flux (<InlineMath math="\Phi_B" />):</span>
              <span className="font-mono text-amber-300 font-bold">{currentPhysics.phi.toFixed(3)} Wb</span>
            </div>

            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-850">
              <span className="text-slate-400">Flux Derivative (<InlineMath math="d\Phi_B/dt" />):</span>
              <span className="font-mono text-cyan-300 font-bold">
                {currentPhysics.dphidt >= 0 ? `+${currentPhysics.dphidt.toFixed(3)}` : currentPhysics.dphidt.toFixed(3)} Wb/s
              </span>
            </div>

            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-slate-400">Induced EMF (<InlineMath math="\mathcal{E} = -N\dot{\Phi}" />):</span>
              <span className="font-mono text-emerald-400 font-bold text-sm">
                {currentPhysics.emf >= 0 ? `+${currentPhysics.emf.toFixed(2)}` : currentPhysics.emf.toFixed(2)} V
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1.5">
            <span className="font-bold text-amber-400 block font-mono text-[11px] uppercase">
              Phase &amp; Slope Rule Verification:
            </span>
            <p className="leading-relaxed text-[11.5px] text-slate-400">
              • When <InlineMath math="\Phi(t)" /> reaches a local maximum or minimum (slope = 0), the induced EMF is <strong className="text-white">precisely zero</strong>!
            </p>
            <p className="leading-relaxed text-[11.5px] text-slate-400">
              • When <InlineMath math="\Phi(t)" /> rises with steepest positive slope, <InlineMath math="\mathcal{E}(t)" /> is at its <strong className="text-rose-400">maximum negative peak</strong> (due to Lenz's minus sign).
            </p>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Time Scrubber */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Time Scrubber (<InlineMath math="t" />):</span>
            <span className="font-mono text-amber-400 font-bold">{timeCursor.toFixed(2)} s</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="0.05"
            value={timeCursor}
            onChange={(e) => setTimeCursor(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Coil Turns N */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Number of Turns (<InlineMath math="N" />):</span>
            <span className="font-mono text-amber-400 font-bold">{numTurns} turns</span>
          </div>
          <input
            type="range"
            min="10"
            max="300"
            step="10"
            value={numTurns}
            onChange={(e) => setNumTurns(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Flux Amplitude */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Peak Flux Scale:</span>
            <span className="font-mono text-cyan-300 font-bold">{amplitude.toFixed(2)} Wb</span>
          </div>
          <input
            type="range"
            min="0.4"
            max="2.5"
            step="0.1"
            value={amplitude}
            onChange={(e) => setAmplitude(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
