import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Play, Pause, RotateCcw, Zap, Sliders, ShieldCheck, Activity, Compass, Info } from 'lucide-react';
import { InlineMath } from '../MathView';

export const DisplacementCurrentLab: React.FC = () => {
  // Input parameters
  const [v0, setV0] = useState<number>(20); // Volts
  const [cMicro, setCMicro] = useState<number>(50); // microFarads
  const [rKilo, setRKilo] = useState<number>(10); // kiloOhms
  const [plateRadiusCm, setPlateRadiusCm] = useState<number>(10); // cm
  const [radialDistanceCm, setRadialDistanceCm] = useState<number>(5); // cm inside gap
  const [mode, setMode] = useState<'charging' | 'discharging'>('charging');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simTime, setSimTime] = useState<number>(0); // seconds

  const requestRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(performance.now());

  // Derived constants
  const C = cMicro * 1e-6; // Farads
  const R = rKilo * 1e3; // Ohms
  const tau = R * C; // Time constant in seconds (e.g. 10k * 50u = 0.5s)
  const plateRadius = plateRadiusCm * 1e-2; // meters
  const plateArea = Math.PI * plateRadius * plateRadius; // m^2
  const plateSeparation = 0.01; // 1 cm = 0.01 m
  const eps0 = 8.854187817e-12; // F/m
  const mu0 = 4 * Math.PI * 1e-7; // T*m/A

  // Time evolution loop
  useEffect(() => {
    const animate = (now: number) => {
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isPlaying) {
        setSimTime((prev) => {
          const next = prev + dt * 0.8; // slightly slowed for visualization
          if (next > tau * 5) return 0; // loop after 5 time constants
          return next;
        });
      }
      requestRef.current = requestAnimationFrame(animate);
    };

    lastTimeRef.current = performance.now();
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isPlaying, tau]);

  // Real-time calculations
  const metrics = useMemo(() => {
    const expTerm = Math.exp(-simTime / tau);
    const qMax = C * v0;

    let q = 0;
    let vc = 0;
    let ic = 0;

    if (mode === 'charging') {
      q = qMax * (1 - expTerm);
      vc = v0 * (1 - expTerm);
      ic = (v0 / R) * expTerm;
    } else {
      q = qMax * expTerm;
      vc = v0 * expTerm;
      ic = (v0 / R) * expTerm;
    }

    const E = vc / plateSeparation; // Electric field between plates (V/m)
    const fluxE = E * plateArea; // Electric flux (V*m)

    // Displacement current Id = eps0 * dPhiE/dt
    // Since PhiE = E * A = (Q / (eps0 * A)) * A = Q / eps0, eps0 * dPhiE/dt = dQ/dt = ic
    const id = ic;

    // Inside gap at radial distance r
    const r = radialDistanceCm * 1e-2;
    const rClamped = Math.min(r, plateRadius);
    const fractionArea = (rClamped * rClamped) / (plateRadius * plateRadius);
    const idEnclosed = id * fractionArea;

    // Magnetic field at radius r: B(2*pi*r) = mu0 * idEnclosed
    const bFieldAtR = rClamped > 0 ? (mu0 * idEnclosed) / (2 * Math.PI * rClamped) : 0;

    return {
      q,
      qMax,
      vc,
      ic,
      id,
      E,
      fluxE,
      idEnclosed,
      bFieldAtR,
      fractionArea
    };
  }, [simTime, tau, C, R, v0, plateArea, plateSeparation, mode, radialDistanceCm, plateRadius]);

  const handleReset = () => {
    setSimTime(0);
    setIsPlaying(false);
  };

  return (
    <div className="bg-[#0b1021] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
              Virtual Physics Laboratory
            </span>
            <span className="text-xs text-slate-400">Simulation 22.01</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            Charging Capacitor & Displacement Current Simulator
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Observe the time-varying electric flux <InlineMath math="\Phi_E(t)" /> in the capacitor gap, verify that <InlineMath math="I_c(t) \equiv I_d(t)" />, and measure the induced magnetic circulation <InlineMath math="B(r)" />.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition cursor-pointer shadow-md shadow-amber-950/40"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Simulate'}</span>
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-amber-400" />
                RC Circuit & Gap Parameters
              </span>
              <button
                onClick={() => setMode(mode === 'charging' ? 'discharging' : 'charging')}
                className={`text-[11px] font-bold px-2 py-0.5 rounded cursor-pointer transition ${
                  mode === 'charging'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                }`}
              >
                {mode === 'charging' ? 'CHARGING' : 'DISCHARGING'}
              </button>
            </div>

            {/* Applied Voltage Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Battery EMF (<InlineMath math="V_0" />)</span>
                <span className="font-mono text-amber-300 font-semibold">{v0} V</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="1"
                value={v0}
                onChange={(e) => setV0(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Capacitance Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Capacitance (<InlineMath math="C" />)</span>
                <span className="font-mono text-cyan-300 font-semibold">{cMicro} μF</span>
              </div>
              <input
                type="range"
                min="10"
                max="200"
                step="5"
                value={cMicro}
                onChange={(e) => setCMicro(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Resistance Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Series Resistor (<InlineMath math="R" />)</span>
                <span className="font-mono text-emerald-300 font-semibold">{rKilo} kΩ</span>
              </div>
              <input
                type="range"
                min="2"
                max="30"
                step="1"
                value={rKilo}
                onChange={(e) => setRKilo(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Time constant <InlineMath math="\tau = RC" />:</span>
                <span className="font-mono text-white font-bold">{tau.toFixed(2)} s</span>
              </div>
            </div>

            {/* Amperian Loop Radial Distance Slider */}
            <div className="pt-2 border-t border-slate-800 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-purple-400" />
                  Radial Position (<InlineMath math="r" />)
                </span>
                <span className="font-mono text-purple-300 font-semibold">{radialDistanceCm} cm</span>
              </div>
              <input
                type="range"
                min="1"
                max={plateRadiusCm}
                step="0.5"
                value={radialDistanceCm}
                onChange={(e) => setRadialDistanceCm(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Center (<InlineMath math="r=0" />)</span>
                <span>Plate Edge (<InlineMath math="R=10\text{ cm}" />)</span>
              </div>
            </div>

            {/* Time Scrubber */}
            <div className="pt-2 border-t border-slate-800 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Simulation Time (<InlineMath math="t" />)</span>
                <span className="font-mono text-amber-300 font-semibold">
                  {simTime.toFixed(3)} s ({(simTime / tau).toFixed(1)} <InlineMath math="\tau" />)
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={tau * 4}
                step={tau / 100}
                value={simTime}
                onChange={(e) => {
                  setSimTime(Number(e.target.value));
                  setIsPlaying(false);
                }}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>
          </div>
        </div>

        {/* Visualizer & Plots (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Circuit & Capacitor Gap SVG */}
          <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-amber-400" />
                Charging Circuit & Induced Magnetic Circulation in Gap
              </span>
              <span className="text-[11px] font-mono text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/40">
                <InlineMath math="I_c(t) \equiv I_d(t)" />
              </span>
            </div>

            <div className="w-full flex justify-center py-2">
              <svg width="420" height="200" viewBox="0 0 420 200" className="overflow-visible">
                {/* Circuit Wires */}
                <path
                  d="M 60 100 L 140 100 M 280 100 L 360 100 L 360 170 L 60 170 Z"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="2.5"
                />

                {/* Battery Symbol */}
                <g transform="translate(180, 170)">
                  <line x1="-15" y1="-12" x2="-15" y2="12" stroke="#fbbf24" strokeWidth="3" />
                  <line x1="-5" y1="-20" x2="-5" y2="20" stroke="#fbbf24" strokeWidth="4" />
                  <line x1="5" y1="-12" x2="5" y2="12" stroke="#64748b" strokeWidth="3" />
                  <line x1="15" y1="-20" x2="15" y2="20" stroke="#64748b" strokeWidth="4" />
                  <text x="0" y="32" fill="#fbbf24" fontSize="10" textAnchor="middle" fontWeight="bold">
                    V₀ = {v0}V
                  </text>
                </g>

                {/* Resistor Graphic on bottom wire */}
                <path
                  d="M 270 170 L 275 162 L 285 178 L 295 162 L 305 178 L 315 162 L 320 170"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                />
                <text x="295" y="154" fill="#10b981" fontSize="9" textAnchor="middle" fontWeight="bold">
                  R = {rKilo}kΩ
                </text>

                {/* Conduction Current Direction Arrows */}
                {metrics.ic > 0.05 && (
                  <g fill="#38bdf8">
                    <polygon points="100,97 108,100 100,103" />
                    <text x="100" y="90" fill="#38bdf8" fontSize="9" textAnchor="middle" fontWeight="bold">
                      Ic = {(metrics.ic * 1000).toFixed(2)} mA
                    </text>
                    <polygon points="320,97 328,100 320,103" />
                    <text x="320" y="90" fill="#38bdf8" fontSize="9" textAnchor="middle" fontWeight="bold">
                      Ic
                    </text>
                  </g>
                )}

                {/* Left Capacitor Plate (+) */}
                <rect
                  x="140"
                  y="40"
                  width="12"
                  height="120"
                  rx="3"
                  fill="#0284c7"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                />
                {/* Charge indicators on Left Plate */}
                {[55, 75, 95, 115, 135].map((y, i) => (
                  <text key={`plus-${i}`} x="146" y={y} fill="#ffffff" fontSize="10" textAnchor="middle" fontWeight="bold">
                    +
                  </text>
                ))}
                <text x="146" y="30" fill="#38bdf8" fontSize="10" textAnchor="middle" fontWeight="bold">
                  +Q
                </text>

                {/* Right Capacitor Plate (-) */}
                <rect
                  x="268"
                  y="40"
                  width="12"
                  height="120"
                  rx="3"
                  fill="#991b1b"
                  stroke="#f87171"
                  strokeWidth="1.5"
                />
                {/* Charge indicators on Right Plate */}
                {[55, 75, 95, 115, 135].map((y, i) => (
                  <text key={`minus-${i}`} x="274" y={y} fill="#ffffff" fontSize="10" textAnchor="middle" fontWeight="bold">
                    −
                  </text>
                ))}
                <text x="274" y="30" fill="#f87171" fontSize="10" textAnchor="middle" fontWeight="bold">
                  −Q
                </text>

                {/* Electric Field Lines in the gap (Left to Right) */}
                <g stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3">
                  {[55, 75, 95, 115, 135].map((y, i) => (
                    <g key={`efield-${i}`}>
                      <line x1="154" y1={y} x2="266" y2={y} />
                      <polygon points={`214,${y} 208,${y - 3} 208,${y + 3}`} fill="#38bdf8" />
                    </g>
                  ))}
                </g>
                <text x="210" y="48" fill="#38bdf8" fontSize="10" textAnchor="middle" fontWeight="bold">
                  Time-Varying E(t)
                </text>

                {/* Amperian Loop in Gap of radius r (dashed purple ellipse) */}
                <ellipse
                  cx="210"
                  cy="100"
                  rx={Math.max(12, radialDistanceCm * 4.5)}
                  ry={Math.max(12, radialDistanceCm * 4.5)}
                  fill="none"
                  stroke="#c084fc"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
                {/* Magnetic Field Vector tangent to loop */}
                {metrics.bFieldAtR > 0 && (
                  <g>
                    <path
                      d={`M 210 ${100 - radialDistanceCm * 4.5} A ${radialDistanceCm * 4.5} ${radialDistanceCm * 4.5} 0 0 1 ${210 + radialDistanceCm * 4.5} 100`}
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="2"
                    />
                    <polygon
                      points={`${210 + radialDistanceCm * 4.5},95 ${210 + radialDistanceCm * 4.5 + 4},105 ${210 + radialDistanceCm * 4.5 - 4},105`}
                      fill="#fbbf24"
                    />
                    <text
                      x={210 + radialDistanceCm * 4.5 + 10}
                      y="104"
                      fill="#fbbf24"
                      fontSize="9"
                      fontWeight="bold"
                    >
                      B(r)
                    </text>
                  </g>
                )}
                <text x="210" y="104" fill="#c084fc" fontSize="9" textAnchor="middle">
                  Id(gap) = {(metrics.id * 1000).toFixed(2)} mA
                </text>
              </svg>
            </div>

            <div className="w-full flex items-center justify-around text-xs text-slate-400 border-t border-slate-800 pt-2">
              <div>
                Capacitor Voltage: <span className="font-mono text-cyan-300 font-bold">{metrics.vc.toFixed(2)} V</span>
              </div>
              <div>
                Accumulated Charge: <span className="font-mono text-amber-300 font-bold">{(metrics.q * 1e6).toFixed(1)} μC</span>
              </div>
              <div>
                Gap Electric Field: <span className="font-mono text-purple-300 font-bold">{(metrics.E / 1000).toFixed(1)} kV/m</span>
              </div>
            </div>
          </div>

          {/* Quantitative Real-Time Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Conduction Current</span>
              <div className="text-base font-mono font-bold text-cyan-300 mt-0.5">
                {(metrics.ic * 1000).toFixed(2)} mA
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="I_c = dQ/dt" /></span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Displacement Current</span>
              <div className="text-base font-mono font-bold text-emerald-300 mt-0.5">
                {(metrics.id * 1000).toFixed(2)} mA
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="I_d = \varepsilon_0 \frac{d\Phi_E}{dt}" /></span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Enclosed <InlineMath math="I_d" /> at <InlineMath math="r" /></span>
              <div className="text-base font-mono font-bold text-purple-300 mt-0.5">
                {(metrics.idEnclosed * 1000).toFixed(2)} mA
              </div>
              <span className="text-[10px] text-slate-500">
                {(metrics.fractionArea * 100).toFixed(0)}% of gap area
              </span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Magnetic Field <InlineMath math="B(r)" /></span>
              <div className="text-base font-mono font-bold text-amber-300 mt-0.5">
                {(metrics.bFieldAtR * 1e9).toFixed(1)} nT
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="B = \frac{\mu_0 I_d r}{2\pi R^2}" /></span>
            </div>
          </div>

          {/* Maxwell's Continuity Law Banner */}
          <div className="bg-gradient-to-r from-emerald-950/40 to-slate-900 rounded-xl p-3.5 border border-emerald-500/40 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <div className="font-semibold text-emerald-300">
                Maxwell's Current Continuity Verified:
              </div>
              <p className="text-slate-300">
                At every single point in time, the conduction current <InlineMath math="I_c(t)" /> flowing in the copper leads identically equals the displacement current <InlineMath math="I_d(t)" /> flowing across the dielectric gap (<InlineMath math="I_c = I_d = \frac{V_0}{R}e^{-t/\tau}" />). The total current <InlineMath math="I_c + I_d" /> possesses non-zero divergence nowhere!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
