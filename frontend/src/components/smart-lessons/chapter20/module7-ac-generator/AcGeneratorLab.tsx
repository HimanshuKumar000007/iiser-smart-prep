import React, { useState, useEffect, useRef } from 'react';
import { Compass, Play, Pause, RotateCcw, Zap, Activity } from 'lucide-react';
import { InlineMath } from '../MathView';

export const AcGeneratorLab: React.FC = () => {
  // Controls
  const [bField, setBField] = useState<number>(0.6); // Tesla
  const [numTurns, setNumTurns] = useState<number>(200);
  const [coilArea, setCoilArea] = useState<number>(0.05); // m^2
  const [rpm, setRpm] = useState<number>(120); // revolutions per minute
  const [loadResistance, setLoadResistance] = useState<number>(20.0); // Ohms
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [angleDeg, setAngleDeg] = useState<number>(45); // Current angle of rotation

  const animRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  // Physical calculations
  const omega = (2 * Math.PI * rpm) / 60; // rad/s
  const freqHz = rpm / 60;
  const peakEmf = numTurns * bField * coilArea * omega; // Volts
  const rmsEmf = peakEmf / Math.SQRT2;
  const peakCurrent = peakEmf / loadResistance;
  const rmsCurrent = peakCurrent / Math.SQRT2;
  const avgPower = rmsEmf * rmsCurrent;

  const angleRad = (angleDeg * Math.PI) / 180;
  const instantFlux = numTurns * bField * coilArea * Math.cos(angleRad);
  const instantEmf = peakEmf * Math.sin(angleRad);
  const instantCurrent = instantEmf / loadResistance;

  // Animation Loop
  useEffect(() => {
    if (!isRunning) return;

    const animate = (now: number) => {
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setAngleDeg((prev) => {
        const next = (prev + ((omega * 180) / Math.PI) * dt) % 360;
        return next;
      });

      animRef.current = requestAnimationFrame(animate);
    };

    lastTimeRef.current = performance.now();
    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isRunning, omega]);

  const handleReset = () => {
    setIsRunning(false);
    setAngleDeg(0);
  };

  // Generate 72 points for waveform plots (from 0 to 360 deg)
  const fluxWave = Array.from({ length: 73 }).map((_, i) => {
    const deg = i * 5;
    const rad = (deg * Math.PI) / 180;
    const x = 25 + (deg / 360) * 230;
    const y = 45 - Math.cos(rad) * 32;
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');

  const emfWave = Array.from({ length: 73 }).map((_, i) => {
    const deg = i * 5;
    const rad = (deg * Math.PI) / 180;
    const x = 25 + (deg / 360) * 230;
    const y = 45 - Math.sin(rad) * 32;
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');

  const cursorX = 25 + (angleDeg / 360) * 230;
  const cursorFluxY = 45 - Math.cos(angleRad) * 32;
  const cursorEmfY = 45 - Math.sin(angleRad) * 32;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 shadow-xl my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Interactive Armature Laboratory • AC Generation &amp; Waveforms</span>
          </div>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Rotating Armature AC Generator Simulator
          </h3>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
              isRunning
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
            }`}
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? 'Pause Rotation' : 'Resume'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl text-xs font-semibold bg-slate-950 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
            title="Reset to 0°"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Armature Visualizer */}
        <div className="lg:col-span-6 bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[300px] relative select-none">
          <svg viewBox="-140 -90 280 180" className="w-full h-auto max-h-[260px]">
            {/* North Pole (Left) */}
            <rect x="-135" y="-50" width="35" height="100" fill="#dc2626" rx="3" />
            <text x="-117" y="5" fill="#ffffff" fontWeight="bold" fontSize="14" textAnchor="middle">N</text>

            {/* South Pole (Right) */}
            <rect x="100" y="-50" width="35" height="100" fill="#2563eb" rx="3" />
            <text x="117" y="5" fill="#ffffff" fontWeight="bold" fontSize="14" textAnchor="middle">S</text>

            {/* Magnetic Field Lines B (Left to Right) */}
            {[-35, -15, 5, 25].map((y, idx) => (
              <g key={idx}>
                <line x1="-100" y1={y} x2="100" y2={y} stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 3" />
                <polygon points="20,0 14,-2.5 14,2.5" fill="#38bdf8" transform={`translate(0, ${y})`} />
              </g>
            ))}

            {/* Rotating Armature Coil (Rotated around central vertical/horizontal axis) */}
            {/* We rotate by angleDeg in 3D projection */}
            <g transform={`rotate(${angleDeg})`}>
              {/* Rectangular loop projection */}
              <rect
                x="-40"
                y="-35"
                width="80"
                height="70"
                fill="#f97316"
                fillOpacity="0.2"
                stroke="#f97316"
                strokeWidth="3.5"
                rx="2"
              />
              {/* Coil Axis Line */}
              <line x1="0" y1="-45" x2="0" y2="45" stroke="#facc15" strokeWidth="1.5" strokeDasharray="2 2" />

              {/* Area Normal Vector n̂ */}
              <line x1="0" y1="0" x2="0" y2="-55" stroke="#f59e0b" strokeWidth="2" />
              <polygon points="0,-55 -3,-48 3,-48" fill="#f59e0b" />
              <text x="6" y="-50" fill="#f59e0b" fontSize="9" fontWeight="bold">n̂</text>
            </g>

            {/* Slip Rings & Brushes at bottom */}
            <g transform="translate(0, 58)">
              {/* Slip Ring 1 */}
              <circle cx="-12" cy="0" r="8" fill="none" stroke="#d97706" strokeWidth="2.5" />
              {/* Carbon Brush 1 */}
              <rect x="-24" y="-3" width="5" height="6" fill="#64748b" />

              {/* Slip Ring 2 */}
              <circle cx="12" cy="0" r="8" fill="none" stroke="#d97706" strokeWidth="2.5" />
              {/* Carbon Brush 2 */}
              <rect x="19" y="-3" width="5" height="6" fill="#64748b" />

              <text x="0" y="18" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">
                Continuous Slip Rings &amp; Carbon Brushes
              </text>
            </g>
          </svg>

          {/* HUD Badge */}
          <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[11px] font-mono bg-slate-900/90 px-3 py-1 rounded border border-slate-800">
            <span className="text-slate-300">
              Coil Angle: <strong className="text-amber-300 font-bold">{angleDeg.toFixed(1)}°</strong>
            </span>
            <span className="text-emerald-400 font-semibold">
              Instantaneous EMF: {instantEmf.toFixed(2)} V
            </span>
          </div>
        </div>

        {/* Dual Synchronized Waveforms */}
        <div className="lg:col-span-6 bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-3 select-none">
          {/* Waveform 1: Flux Phi(t) */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-amber-400 font-bold">Flux Linkage: <InlineMath math="\lambda(t) = \lambda_0\cos(\omega t)" /></span>
              <span className="text-slate-400 font-mono text-[11px]">
                {instantFlux.toFixed(3)} Wb
              </span>
            </div>
            <svg viewBox="0 0 280 90" className="w-full h-auto bg-slate-900/60 rounded-lg border border-slate-850">
              <line x1="25" y1="45" x2="265" y2="45" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="25" y1="8" x2="25" y2="82" stroke="#475569" strokeWidth="1.5" />
              <path d={fluxWave} fill="none" stroke="#f59e0b" strokeWidth="2" />
              <circle cx={cursorX} cy={cursorFluxY} r="4" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
              <line x1={cursorX} y1="8" x2={cursorX} y2="82" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.4" />
            </svg>
          </div>

          {/* Waveform 2: Induced EMF E(t) */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-emerald-400 font-bold">Induced EMF: <InlineMath math="\mathcal{E}(t) = \mathcal{E}_0\sin(\omega t)" /></span>
              <span className="text-emerald-300 font-mono text-[11px] font-bold">
                {instantEmf.toFixed(2)} V
              </span>
            </div>
            <svg viewBox="0 0 280 90" className="w-full h-auto bg-slate-900/60 rounded-lg border border-slate-850">
              <line x1="25" y1="45" x2="265" y2="45" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="25" y1="8" x2="25" y2="82" stroke="#475569" strokeWidth="1.5" />
              <path d={emfWave} fill="none" stroke="#10b981" strokeWidth="2" />
              <circle cx={cursorX} cy={cursorEmfY} r="4" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
              <line x1={cursorX} y1="8" x2={cursorX} y2="82" stroke="#10b981" strokeWidth="1" strokeOpacity="0.4" />
            </svg>
          </div>

          <div className="flex justify-between text-[10px] font-mono text-slate-500 pt-0.5">
            <span>0° (Flux Max, EMF 0)</span>
            <span>90° (Flux 0, EMF +Max)</span>
            <span>180° (Flux -Max, EMF 0)</span>
            <span>270° (EMF -Max)</span>
            <span>360°</span>
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-mono">Peak Voltage (<InlineMath math="\mathcal{E}_0" />):</span>
          <span className="font-mono text-amber-300 font-bold text-sm">{peakEmf.toFixed(2)} V</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-mono">RMS Voltage (<InlineMath math="\mathcal{E}_{\text{rms}}" />):</span>
          <span className="font-mono text-emerald-400 font-bold text-sm">{rmsEmf.toFixed(2)} V</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-mono">Frequency (<InlineMath math="f" />):</span>
          <span className="font-mono text-cyan-300 font-bold text-sm">{freqHz.toFixed(1)} Hz</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px] uppercase font-mono">Average Power (<InlineMath math="\langle P \rangle" />):</span>
          <span className="font-mono text-white font-bold text-sm">{avgPower.toFixed(2)} W</span>
        </div>
      </div>

      {/* Sliders */}
      <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* RPM */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Rotation Speed (RPM):</span>
            <span className="font-mono text-amber-400 font-bold">{rpm} RPM</span>
          </div>
          <input
            type="range"
            min="30"
            max="600"
            step="30"
            value={rpm}
            onChange={(e) => setRpm(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Turns N */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Armature Turns (<InlineMath math="N" />):</span>
            <span className="font-mono text-amber-400 font-bold">{numTurns}</span>
          </div>
          <input
            type="range"
            min="50"
            max="500"
            step="25"
            value={numTurns}
            onChange={(e) => setNumTurns(parseInt(e.target.value, 10))}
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
            max="2.0"
            step="0.1"
            value={bField}
            onChange={(e) => setBField(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Load Resistance */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Load Resistance (<InlineMath math="R" />):</span>
            <span className="font-mono text-emerald-300 font-bold">{loadResistance.toFixed(1)} Ω</span>
          </div>
          <input
            type="range"
            min="5.0"
            max="100.0"
            step="5.0"
            value={loadResistance}
            onChange={(e) => setLoadResistance(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
