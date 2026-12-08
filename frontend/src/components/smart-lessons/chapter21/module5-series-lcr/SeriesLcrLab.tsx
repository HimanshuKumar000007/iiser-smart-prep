import React, { useState } from 'react';
import { RotateCcw, Zap, Compass, Activity, ArrowRight, Target } from 'lucide-react';

export const SeriesLcrLab: React.FC = () => {
  const [resistance, setResistance] = useState(25); // Ohms
  const [inductanceMilli, setInductanceMilli] = useState(100); // mH
  const [capacitanceMicro, setCapacitanceMicro] = useState(20); // uF
  const [frequency, setFrequency] = useState(112.5); // Hz (approx resonance default)
  const [vRms, setVRms] = useState(220); // V

  // Real units
  const L = inductanceMilli * 1e-3; // Henrys
  const C = capacitanceMicro * 1e-6; // Farads
  const omega = 2 * Math.PI * frequency;

  // Reactances and Impedance
  const xl = omega * L;
  const xc = 1 / (omega * C);
  const netX = xl - xc;
  const z = Math.sqrt(resistance * resistance + netX * netX);

  // Current and Voltages
  const iRms = vRms / z;
  const vR = iRms * resistance;
  const vL = iRms * xl;
  const vC = iRms * xc;

  // Phase angle
  const phaseRad = Math.atan2(netX, resistance);
  const phaseDeg = (phaseRad * 180) / Math.PI;

  // Resonant parameters
  const omega0 = 1 / Math.sqrt(L * C);
  const f0 = omega0 / (2 * Math.PI);
  const qFactor = (1 / resistance) * Math.sqrt(L / C);
  const bandwidthHz = resistance / (2 * Math.PI * L);
  const maxCurrentAtResonance = vRms / resistance;

  // Check resonance proximity (within 3% of f0)
  const isResonant = Math.abs(frequency - f0) / f0 < 0.03;

  const handleTuneToResonance = () => {
    setFrequency(Number(f0.toFixed(1)));
  };

  const handleReset = () => {
    setResistance(25);
    setInductanceMilli(100);
    setCapacitanceMicro(20);
    setFrequency(Number(f0.toFixed(1)));
    setVRms(220);
  };

  // Generate Resonance Curve points: I(f) vs f for f in range [0.2*f0, 2.5*f0]
  const curvePoints: string[] = [];
  const svgW = 460;
  const svgH = 160;
  const fMin = Math.max(10, f0 * 0.2);
  const fMax = f0 * 2.5;

  const numSamples = 70;
  for (let i = 0; i <= numSamples; i++) {
    const fSamp = fMin + (i / numSamples) * (fMax - fMin);
    const wSamp = 2 * Math.PI * fSamp;
    const xlSamp = wSamp * L;
    const xcSamp = 1 / (wSamp * C);
    const zSamp = Math.sqrt(resistance * resistance + Math.pow(xlSamp - xcSamp, 2));
    const iSamp = vRms / zSamp;

    const px = ((fSamp - fMin) / (fMax - fMin)) * (svgW - 40) + 20;
    const py = svgH - 25 - (iSamp / (maxCurrentAtResonance * 1.15)) * (svgH - 45);
    curvePoints.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }

  // Current operating point on the curve
  const currentPx = Math.min(svgW - 20, Math.max(20, ((frequency - fMin) / (fMax - fMin)) * (svgW - 40) + 20));
  const currentPy = Math.min(svgH - 25, Math.max(10, svgH - 25 - (iRms / (maxCurrentAtResonance * 1.15)) * (svgH - 45)));

  // Impedance triangle visualization
  const triangleBase = Math.min(90, Math.max(30, (resistance / 100) * 80));
  const triangleHeight = Math.min(80, Math.max(-80, (netX / 150) * 80));

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6 text-slate-200">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 font-bold block mb-1">
            Interactive Physics Laboratory 05
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Series LCR Circuit &amp; Resonance Analyzer
          </h3>
          <p className="text-xs text-slate-400">
            Tune resistance, inductance, capacitance, and frequency. Inspect the dynamic impedance triangle, explore electrical resonance, and observe voltage magnification.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleTuneToResonance}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-xs transition cursor-pointer shadow-md"
          >
            <Target className="w-3.5 h-3.5" />
            <span>Auto-Tune to Resonance ({f0.toFixed(1)} Hz)</span>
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

      {/* Resonance Alert Banner */}
      <div
        className={`p-3 rounded-xl border text-center font-mono text-xs font-bold transition-all ${
          isResonant
            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-950/50'
            : phaseDeg > 0
            ? 'bg-amber-950/40 border-amber-500/40 text-amber-300'
            : 'bg-cyan-950/40 border-cyan-500/40 text-cyan-300'
        }`}
      >
        {isResonant
          ? `★ ELECTRICAL RESONANCE ACHIEVED (f ≈ f₀ = ${f0.toFixed(1)} Hz) ★ Impedance Z = R = ${resistance} Ω is minimized; Current I = ${iRms.toFixed(2)} A is maximized!`
          : phaseDeg > 0
          ? `Inductive Circuit Regime (X_L > X_C): Voltage leads current by +${phaseDeg.toFixed(1)}°`
          : `Capacitive Circuit Regime (X_C > X_L): Current leads voltage by +${Math.abs(phaseDeg).toFixed(1)}°`}
      </div>

      {/* Grid: Impedance Triangle (Left) & Resonance Curve (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Impedance Triangle (4 cols) */}
        <div className="lg:col-span-4 bg-slate-950/90 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-between min-h-[220px]">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2">
            IMPEDANCE TRIANGLE (R, X, Z)
          </span>

          <svg viewBox="0 0 180 150" className="w-full max-w-[170px] h-auto">
            {/* Origin at cx=30, cy=75 */}
            {/* Horizontal Resistance base */}
            <line x1="30" y1="75" x2={30 + triangleBase} y2="75" stroke="#38bdf8" strokeWidth="3" />
            <text x={30 + triangleBase / 2} y="92" fill="#38bdf8" fontSize="9" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
              R={resistance}Ω
            </text>

            {/* Vertical Reactance (X_L - X_C) */}
            <line
              x1={30 + triangleBase}
              y1="75"
              x2={30 + triangleBase}
              y2={75 - triangleHeight}
              stroke={netX >= 0 ? "#f59e0b" : "#ec4899"}
              strokeWidth="2.5"
            />
            <text
              x={30 + triangleBase + 5}
              y={75 - triangleHeight / 2}
              fill={netX >= 0 ? "#f59e0b" : "#ec4899"}
              fontSize="8.5"
              fontFamily="monospace"
              dominantBaseline="middle"
            >
              X={Math.abs(netX).toFixed(0)}Ω
            </text>

            {/* Hypotenuse Total Impedance Z */}
            <line
              x1="30"
              y1="75"
              x2={30 + triangleBase}
              y2={75 - triangleHeight}
              stroke="#10b981"
              strokeWidth="3.5"
            />
            <text
              x={30 + triangleBase / 2 - 10}
              y={75 - triangleHeight / 2 - 8}
              fill="#10b981"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="bold"
            >
              Z={z.toFixed(1)}Ω
            </text>

            {/* Angle arc */}
            <circle cx="30" cy="75" r="3" fill="#ffffff" />
          </svg>

          <div className="w-full text-center text-xs font-mono pt-2 border-t border-slate-850">
            <span className="text-slate-400">Phase Angle: </span>
            <span className="text-amber-400 font-bold">{phaseDeg.toFixed(1)}°</span>
          </div>
        </div>

        {/* Current vs. Frequency Resonance Curve (8 cols) */}
        <div className="lg:col-span-8 bg-slate-950/90 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs mb-1 font-mono">
            <span className="text-slate-300 font-bold">RESONANCE CURVE: I_RMS vs. FREQUENCY</span>
            <span className="text-emerald-400 font-bold">f₀ = {f0.toFixed(1)} Hz | Q = {qFactor.toFixed(1)}</span>
          </div>

          <div className="relative w-full h-[160px] bg-slate-950 border border-slate-900 rounded-lg overflow-hidden flex items-center justify-center">
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-full">
              {/* Axes */}
              <line x1="20" y1={svgH - 25} x2={svgW - 20} y2={svgH - 25} stroke="#475569" strokeWidth="1.5" />
              <line x1="20" y1="10" x2="20" y2={svgH - 25} stroke="#475569" strokeWidth="1.5" />

              {/* Grid vertical line at resonance f0 */}
              {(() => {
                const rx = ((f0 - fMin) / (fMax - fMin)) * (svgW - 40) + 20;
                return (
                  <g>
                    <line x1={rx} y1="10" x2={rx} y2={svgH - 25} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
                    <text x={rx} y={svgH - 10} fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="monospace">f₀</text>
                  </g>
                );
              })()}

              {/* Resonance Response Curve */}
              <polyline points={curvePoints.join(' ')} fill="none" stroke="#38bdf8" strokeWidth="2.5" />

              {/* Live Current Operating Point Marker */}
              <circle cx={currentPx} cy={currentPy} r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
              <line x1={currentPx} y1={currentPy} x2={currentPx} y2={svgH - 25} stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" />
            </svg>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mt-2">
            <span>Operating f: <strong className="text-amber-400">{frequency} Hz</strong></span>
            <span>Operating Current: <strong className="text-amber-400">{iRms.toFixed(2)} A</strong></span>
            <span>Bandwidth: <strong className="text-purple-400">Δf = {bandwidthHz.toFixed(1)} Hz</strong></span>
          </div>
        </div>
      </div>

      {/* Component Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-800">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Resistance (R):</span>
            <span className="font-mono text-cyan-400 font-bold">{resistance} Ω</span>
          </div>
          <input
            type="range"
            min="5"
            max="80"
            step="1"
            value={resistance}
            onChange={(e) => setResistance(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>5 Ω</span>
            <span>80 Ω</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Inductance (L):</span>
            <span className="font-mono text-amber-400 font-bold">{inductanceMilli} mH</span>
          </div>
          <input
            type="range"
            min="20"
            max="300"
            step="10"
            value={inductanceMilli}
            onChange={(e) => setInductanceMilli(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>20 mH</span>
            <span>300 mH</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Capacitance (C):</span>
            <span className="font-mono text-purple-400 font-bold">{capacitanceMicro} μF</span>
          </div>
          <input
            type="range"
            min="5"
            max="80"
            step="1"
            value={capacitanceMicro}
            onChange={(e) => setCapacitanceMicro(Number(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>5 μF</span>
            <span>80 μF</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">AC Frequency (f):</span>
            <span className="font-mono text-emerald-400 font-bold">{frequency} Hz</span>
          </div>
          <input
            type="range"
            min="20"
            max="300"
            step="0.5"
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>20 Hz</span>
            <span>300 Hz</span>
          </div>
        </div>
      </div>

      {/* Reactive Voltage Magnification Readout Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs">
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">V_R (Resistor Voltage)</span>
          <span className="text-cyan-400 font-bold text-sm">{vR.toFixed(1)} V</span>
        </div>
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">V_L (Inductor Voltage)</span>
          <span className="text-amber-400 font-bold text-sm">{vL.toFixed(1)} V</span>
        </div>
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">V_C (Capacitor Voltage)</span>
          <span className="text-purple-400 font-bold text-sm">{vC.toFixed(1)} V</span>
        </div>
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">Q-Factor Magnification</span>
          <span className="text-emerald-400 font-bold text-sm">{qFactor.toFixed(2)}×</span>
        </div>
      </div>
    </div>
  );
};
