import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Zap, Compass, Magnet, Layers } from 'lucide-react';
import { InlineMath } from '../MathView';

export const FaradayHenryLab: React.FC = () => {
  // Mode: 'magnet-coil' or 'two-coils'
  const [labMode, setLabMode] = useState<'magnet-coil' | 'two-coils'>('magnet-coil');

  // Controls for Mode 1 (Magnet-Coil)
  const [magnetPos, setMagnetPos] = useState<number>(-80); // -150 to +150 mm
  const [poleOrientation, setPoleOrientation] = useState<'N-in' | 'S-in'>('N-in');
  const [coilTurns, setCoilTurns] = useState<number>(100);
  const [magnetStrength, setMagnetStrength] = useState<number>(0.8); // Tesla
  const [isAutoMoving, setIsAutoMoving] = useState<boolean>(false);
  const [velocity, setVelocity] = useState<number>(0);

  // Controls for Mode 2 (Two Coils)
  const [switchState, setSwitchState] = useState<'open' | 'closed'>('open');
  const [primaryCurrent, setPrimaryCurrent] = useState<number>(0);
  const [coreType, setCoreType] = useState<'air' | 'iron'>('iron');

  // Physical outputs
  const [flux, setFlux] = useState<number>(0);
  const [rateOfChange, setRateOfChange] = useState<number>(0);
  const [inducedEmf, setInducedEmf] = useState<number>(0);
  const [galvAngle, setGalvAngle] = useState<number>(0);

  const prevPosRef = useRef<number>(magnetPos);
  const prevTimeRef = useRef<number>(performance.now());
  const animFrameRef = useRef<number | null>(null);

  // Auto-move animation loop for Mode 1
  useEffect(() => {
    if (!isAutoMoving || labMode !== 'magnet-coil') return;

    let time = 0;
    const animate = () => {
      time += 0.035;
      const newPos = Math.sin(time) * 110;
      setMagnetPos(newPos);
      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isAutoMoving, labMode]);

  // Mode 1: Compute physics when magnet moves
  useEffect(() => {
    if (labMode !== 'magnet-coil') return;

    const now = performance.now();
    const dt = Math.max(0.001, (now - prevTimeRef.current) / 1000);
    const dPos = magnetPos - prevPosRef.current;
    const v = dPos / dt; // mm/s
    setVelocity(v);

    // Magnetic field profile of bar magnet along axis: B(x) ~ B0 / (1 + (x/a)^2)^1.5
    const a = 45; // mm characteristic scale
    const dist = Math.abs(magnetPos);
    const bVal = (magnetStrength * Math.pow(a, 3)) / Math.pow(a * a + dist * dist, 1.5);
    const sign = poleOrientation === 'N-in' ? 1 : -1;
    const currentFlux = sign * bVal * 0.0025; // Wb approx

    // dPhi/dt = (dPhi/dx) * (dx/dt)
    const dBdx = -sign * (3 * magnetStrength * Math.pow(a, 3) * magnetPos) / Math.pow(a * a + dist * dist, 2.5);
    const dPhidt = dBdx * 0.0025 * (v / 1000); // Wb/s

    const emf = -coilTurns * dPhidt;
    const angle = Math.max(-50, Math.min(50, emf * 40));

    setFlux(currentFlux);
    setRateOfChange(dPhidt);
    setInducedEmf(emf);
    setGalvAngle(angle);

    prevPosRef.current = magnetPos;
    prevTimeRef.current = now;
  }, [magnetPos, poleOrientation, coilTurns, magnetStrength, labMode]);

  // Mode 2: Two Coils Transient simulation
  useEffect(() => {
    if (labMode !== 'two-coils') return;

    let timer: NodeJS.Timeout;
    if (switchState === 'closed') {
      // transient pulse on close
      const peakEmf = (coreType === 'iron' ? 8.5 : 1.2);
      setInducedEmf(-peakEmf);
      setGalvAngle(-42);
      setPrimaryCurrent(4.0);

      timer = setTimeout(() => {
        setInducedEmf(0);
        setGalvAngle(0);
      }, 450);
    } else {
      // transient pulse on open (opposite polarity)
      const peakEmf = (coreType === 'iron' ? 9.8 : 1.4);
      setInducedEmf(peakEmf);
      setGalvAngle(45);
      setPrimaryCurrent(0);

      timer = setTimeout(() => {
        setInducedEmf(0);
        setGalvAngle(0);
      }, 450);
    }

    return () => clearTimeout(timer);
  }, [switchState, coreType, labMode]);

  const handleReset = () => {
    setIsAutoMoving(false);
    setMagnetPos(-80);
    setVelocity(0);
    setInducedEmf(0);
    setGalvAngle(0);
    setSwitchState('open');
    setPrimaryCurrent(0);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 shadow-xl my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
            <Compass className="w-4 h-4 text-amber-400" />
            <span>Interactive Virtual Experiment • Faraday & Henry</span>
          </div>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Electromagnetic Induction Discovery Laboratory
          </h3>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => { setLabMode('magnet-coil'); handleReset(); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              labMode === 'magnet-coil'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Experiment 1: Magnet & Coil
          </button>
          <button
            onClick={() => { setLabMode('two-coils'); handleReset(); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              labMode === 'two-coils'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Experiment 2: Two Coupled Coils
          </button>
        </div>
      </div>

      {/* Main Simulation Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Visual Canvas Area */}
        <div className="lg:col-span-8 bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[310px] relative overflow-hidden">
          {labMode === 'magnet-coil' ? (
            <svg viewBox="-180 -100 360 200" className="w-full h-auto max-h-[260px] select-none">
              <defs>
                <linearGradient id="nGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#dc2626" />
                </linearGradient>
                <linearGradient id="sGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Magnetic Field Line Curves */}
              <g stroke="#f59e0b" strokeOpacity={Math.min(0.6, magnetStrength * 0.4)} strokeWidth="1" fill="none">
                <path d={`M ${magnetPos - 35} 0 C ${magnetPos - 60} -60, ${magnetPos + 60} -60, ${magnetPos + 35} 0`} strokeDasharray="3 3" />
                <path d={`M ${magnetPos - 35} 0 C ${magnetPos - 60} 60, ${magnetPos + 60} 60, ${magnetPos + 35} 0`} strokeDasharray="3 3" />
                <path d={`M ${magnetPos - 35} 0 C ${magnetPos - 110} -90, ${magnetPos + 110} -90, ${magnetPos + 35} 0`} strokeDasharray="4 4" />
                <path d={`M ${magnetPos - 35} 0 C ${magnetPos - 110} 90, ${magnetPos + 110} 90, ${magnetPos + 35} 0`} strokeDasharray="4 4" />
              </g>

              {/* Moving Bar Magnet */}
              <g transform={`translate(${magnetPos}, 0)`}>
                {poleOrientation === 'N-in' ? (
                  <>
                    {/* S Pole on left, N Pole on right (facing coil at origin) */}
                    <rect x="-40" y="-18" width="40" height="36" fill="url(#sGrad)" rx="3" />
                    <rect x="0" y="-18" width="40" height="36" fill="url(#nGrad)" rx="3" />
                    <text x="-20" y="5" fill="#ffffff" fontWeight="bold" fontSize="13" textAnchor="middle" fontFamily="sans-serif">S</text>
                    <text x="20" y="5" fill="#ffffff" fontWeight="bold" fontSize="13" textAnchor="middle" fontFamily="sans-serif">N</text>
                  </>
                ) : (
                  <>
                    {/* N Pole on left, S Pole on right */}
                    <rect x="-40" y="-18" width="40" height="36" fill="url(#nGrad)" rx="3" />
                    <rect x="0" y="-18" width="40" height="36" fill="url(#sGrad)" rx="3" />
                    <text x="-20" y="5" fill="#ffffff" fontWeight="bold" fontSize="13" textAnchor="middle" fontFamily="sans-serif">N</text>
                    <text x="20" y="5" fill="#ffffff" fontWeight="bold" fontSize="13" textAnchor="middle" fontFamily="sans-serif">S</text>
                  </>
                )}

                {/* Velocity Vector Arrow */}
                {Math.abs(velocity) > 5 && (
                  <g transform={`translate(0, -28)`}>
                    <line
                      x1="0"
                      y1="0"
                      x2={velocity > 0 ? 30 : -30}
                      y2="0"
                      stroke="#10b981"
                      strokeWidth="2.5"
                      markerEnd="url(#arrow)"
                    />
                    <polygon
                      points={velocity > 0 ? "30,0 22,-4 22,4" : "-30,0 -22,-4 -22,4"}
                      fill="#10b981"
                    />
                    <text x={velocity > 0 ? 15 : -15} y="-5" fill="#10b981" fontSize="10" textAnchor="middle" fontFamily="monospace">
                      v
                    </text>
                  </g>
                )}
              </g>

              {/* Stationary Solenoid / Coil at origin */}
              <g transform="translate(60, 0)">
                {/* Coil Cylinder Base */}
                <rect x="-15" y="-35" width="30" height="70" fill="#1e293b" stroke="#334155" strokeWidth="1.5" rx="4" />
                {/* Copper Turns */}
                {[-26, -18, -10, -2, 6, 14, 22].map((y, idx) => (
                  <ellipse
                    key={idx}
                    cx="0"
                    cy={y}
                    rx="18"
                    ry="5"
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="3.5"
                    filter={Math.abs(inducedEmf) > 0.1 ? "url(#glow)" : undefined}
                  />
                ))}
                <text x="0" y="48" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">
                  N = {coilTurns}
                </text>

                {/* Connecting Leads to Galvanometer */}
                <path d="M 0 35 L 0 65 L 75 65" fill="none" stroke="#64748b" strokeWidth="2" />
                <path d="M 0 -35 L 0 -65 L 75 -65" fill="none" stroke="#64748b" strokeWidth="2" />
              </g>

              {/* Analog Galvanometer Dial */}
              <g transform="translate(135, 0)">
                <circle cx="0" cy="0" r="38" fill="#0f172a" stroke="#475569" strokeWidth="2.5" />
                <circle cx="0" cy="0" r="34" fill="#020617" />
                {/* Scale Arc */}
                <path d="M -24 -10 A 28 28 0 0 1 24 -10" fill="none" stroke="#64748b" strokeWidth="1.5" />
                {/* Scale Ticks */}
                {[-40, -20, 0, 20, 40].map((deg) => {
                  const rad = ((deg - 90) * Math.PI) / 180;
                  const x1 = Math.cos(rad) * 23;
                  const y1 = Math.sin(rad) * 23;
                  const x2 = Math.cos(rad) * 28;
                  const y2 = Math.sin(rad) * 28;
                  return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="1.5" />;
                })}
                <text x="-18" y="-12" fill="#ef4444" fontSize="8" fontWeight="bold">-</text>
                <text x="0" y="-16" fill="#f8fafc" fontSize="8" fontWeight="bold" textAnchor="middle">0</text>
                <text x="14" y="-12" fill="#10b981" fontSize="8" fontWeight="bold">+</text>
                <text x="0" y="16" fill="#f59e0b" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                  G
                </text>

                {/* Galvanometer Needle */}
                <g transform={`rotate(${galvAngle})`}>
                  <line x1="0" y1="5" x2="0" y2="-27" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="0" cy="0" r="3" fill="#cbd5e1" />
                </g>
              </g>
            </svg>
          ) : (
            /* Mode 2: Two stationary coupled coils */
            <svg viewBox="-160 -90 320 180" className="w-full h-auto max-h-[250px] select-none">
              {/* Soft Iron Core or Air Core */}
              <rect
                x="-120"
                y="-30"
                width="240"
                height="60"
                rx="6"
                fill={coreType === 'iron' ? '#334155' : 'none'}
                stroke={coreType === 'iron' ? '#64748b' : '#334155'}
                strokeDasharray={coreType === 'air' ? '4 4' : 'none'}
                strokeWidth="2"
              />
              <text x="0" y="4" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="sans-serif">
                {coreType === 'iron' ? 'Soft Iron Core (High Coupling)' : 'Air Core (Loose Coupling)'}
              </text>

              {/* Primary Coil (Left) */}
              <g transform="translate(-70, 0)">
                {[-22, -14, -6, 2, 10, 18].map((y, idx) => (
                  <ellipse key={idx} cx="0" cy={y} rx="24" ry="7" fill="none" stroke="#38bdf8" strokeWidth="3" />
                ))}
                <text x="0" y="-38" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">
                  Primary Coil (P)
                </text>
                {/* Circuit Connections */}
                <path d="M -15 25 L -15 60 L 15 60 L 15 25" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
                {/* Battery & Switch */}
                <rect x="-8" y="52" width="16" height="16" fill="#0f172a" stroke="#38bdf8" />
                <text x="0" y="64" fill="#38bdf8" fontSize="9" textAnchor="middle" fontWeight="bold">DC</text>
              </g>

              {/* Secondary Coil (Right) */}
              <g transform="translate(70, 0)">
                {[-22, -14, -6, 2, 10, 18].map((y, idx) => (
                  <ellipse
                    key={idx}
                    cx="0"
                    cy={y}
                    rx="24"
                    ry="7"
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="3"
                    filter={Math.abs(inducedEmf) > 0.2 ? "url(#glow)" : undefined}
                  />
                ))}
                <text x="0" y="-38" fill="#f97316" fontSize="10" fontWeight="bold" textAnchor="middle">
                  Secondary Coil (S)
                </text>
                {/* Galvanometer */}
                <circle cx="0" cy="58" r="14" fill="#020617" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="0" y="62" fill="#f59e0b" fontSize="9" textAnchor="middle" fontWeight="bold">G</text>
                <g transform={`translate(0, 58) rotate(${galvAngle})`}>
                  <line x1="0" y1="2" x2="0" y2="-10" stroke="#ef4444" strokeWidth="1.5" />
                </g>
              </g>
            </svg>
          )}

          {/* Quick Status Pill */}
          <div className="absolute bottom-2 left-4 text-[11px] font-mono text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
            {labMode === 'magnet-coil' ? (
              <span>
                Status:{' '}
                {Math.abs(velocity) < 1
                  ? 'Magnet Stationary (Zero Induced EMF)'
                  : velocity > 0
                  ? 'Approaching Coil (Flux Increasing)'
                  : 'Receding from Coil (Flux Decreasing)'}
              </span>
            ) : (
              <span>
                Circuit:{' '}
                {switchState === 'closed'
                  ? 'Switch Closed (Steady State = Zero Induction)'
                  : 'Switch Open (Circuit Interrupted)'}
              </span>
            )}
          </div>
        </div>

        {/* Readout Dashboard */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Instantaneous Observations
            </span>

            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-850">
              <span className="text-slate-400">Magnetic Flux (<InlineMath math="\Phi_B" />):</span>
              <span className="font-mono text-amber-300 font-bold">
                {(flux * 1000).toFixed(2)} mWb
              </span>
            </div>

            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-850">
              <span className="text-slate-400">Flux Rate (<InlineMath math="d\Phi_B/dt" />):</span>
              <span className="font-mono text-cyan-300 font-bold">
                {(rateOfChange * 1000).toFixed(2)} mWb/s
              </span>
            </div>

            <div className="flex items-center justify-between text-xs py-1 border-b border-slate-850">
              <span className="text-slate-400">Induced EMF (<InlineMath math="\mathcal{E}" />):</span>
              <span className={`font-mono font-bold ${Math.abs(inducedEmf) > 0.05 ? 'text-emerald-400' : 'text-slate-400'}`}>
                {inducedEmf.toFixed(3)} V
              </span>
            </div>

            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-slate-400">Galvanometer Needle:</span>
              <span className="font-mono text-amber-400 font-bold">
                {galvAngle > 0 ? `+${galvAngle.toFixed(1)}°` : `${galvAngle.toFixed(1)}°`}
              </span>
            </div>
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-200/90 leading-relaxed">
            <span className="font-bold block text-amber-300 mb-0.5">Crucial Faraday Insight:</span>
            {labMode === 'magnet-coil'
              ? 'Notice that when the magnet stops moving (speed = 0), the needle promptly returns to zero, no matter how strong the magnet is or how close it sits to the coil!'
              : 'Notice that deflection occurs ONLY during the make or break transition. A continuous steady DC current yields exactly zero induced voltage!'}
          </div>
        </div>
      </div>

      {/* Control Panel */}
      <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {labMode === 'magnet-coil' ? (
          <>
            {/* Position Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Magnet Position:</span>
                <span className="font-mono text-amber-400">{magnetPos.toFixed(0)} mm</span>
              </div>
              <input
                type="range"
                min="-140"
                max="20"
                step="1"
                disabled={isAutoMoving}
                value={magnetPos}
                onChange={(e) => setMagnetPos(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Coil Turns Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Coil Turns (<InlineMath math="N" />):</span>
                <span className="font-mono text-amber-400">{coilTurns}</span>
              </div>
              <input
                type="range"
                min="20"
                max="300"
                step="10"
                value={coilTurns}
                onChange={(e) => setCoilTurns(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Field Strength */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Magnet Strength:</span>
                <span className="font-mono text-amber-400">{magnetStrength.toFixed(1)} T</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="1.5"
                step="0.1"
                value={magnetStrength}
                onChange={(e) => setMagnetStrength(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setIsAutoMoving(!isAutoMoving)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  isAutoMoving
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 hover:bg-emerald-500/30'
                }`}
              >
                {isAutoMoving ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isAutoMoving ? 'Stop Motion' : 'Auto Oscillate'}</span>
              </button>

              <button
                onClick={() => setPoleOrientation(poleOrientation === 'N-in' ? 'S-in' : 'N-in')}
                className="px-2.5 py-2 rounded-lg text-xs font-semibold bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
                title="Flip Magnet Poles"
              >
                Flip Poles
              </button>

              <button
                onClick={handleReset}
                className="p-2 rounded-lg text-xs font-semibold bg-slate-950 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
                title="Reset"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </>
        ) : (
          /* Controls for Mode 2 */
          <>
            <div className="space-y-1.5 sm:col-span-2">
              <span className="text-xs text-slate-400 block">Primary Circuit Switch:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSwitchState('closed')}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    switchState === 'closed'
                      ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-950/40'
                      : 'bg-slate-950 border border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  Close Switch (Make Circuit)
                </button>
                <button
                  onClick={() => setSwitchState('open')}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    switchState === 'open'
                      ? 'bg-rose-500 text-white shadow-lg shadow-rose-950/40'
                      : 'bg-slate-950 border border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  Open Switch (Break Circuit)
                </button>
              </div>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <span className="text-xs text-slate-400 block">Core Coupling Medium:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCoreType('iron')}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    coreType === 'iron'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-slate-950 border border-slate-800 text-slate-400'
                  }`}
                >
                  Soft Iron Core (High Induction)
                </button>
                <button
                  onClick={() => setCoreType('air')}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    coreType === 'air'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-slate-950 border border-slate-800 text-slate-400'
                  }`}
                >
                  Air Gap Core (Weak Coupling)
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
