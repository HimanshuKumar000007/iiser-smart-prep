import React, { useState, useEffect, useRef } from 'react';
import { Compass, Play, Pause, RotateCcw, Zap, Flame, ShieldAlert } from 'lucide-react';
import { InlineMath } from '../MathView';

export const MotionalEmfLab: React.FC = () => {
  // Controls
  const [bField, setBField] = useState<number>(0.8); // Tesla
  const [fieldDir, setFieldDir] = useState<'into' | 'out'>('into'); // Into screen (X) vs Out (dot)
  const [rodLength, setRodLength] = useState<number>(0.5); // meters
  const [velocity, setVelocity] = useState<number>(4.0); // m/s
  const [resistance, setResistance] = useState<number>(2.0); // Ohms
  const [isCircuitClosed, setIsCircuitClosed] = useState<boolean>(true);
  const [isAutoMoving, setIsAutoMoving] = useState<boolean>(false);
  const [rodX, setRodX] = useState<number>(100); // pixels on canvas

  const animRef = useRef<number | null>(null);

  // Auto-move animation
  useEffect(() => {
    if (!isAutoMoving) return;

    let pos = rodX;
    let dir = 1;
    const animate = () => {
      pos += dir * (velocity * 0.4);
      if (pos > 220) dir = -1;
      if (pos < 50) dir = 1;
      setRodX(pos);
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isAutoMoving, velocity, rodX]);

  // Physics Calculations
  const motionalEmf = bField * rodLength * Math.abs(velocity);
  const current = isCircuitClosed ? motionalEmf / resistance : 0;
  const magneticForce = isCircuitClosed ? current * rodLength * bField : 0;
  const mechPower = magneticForce * Math.abs(velocity);
  const elecPower = isCircuitClosed ? Math.pow(current, 2) * resistance : 0;

  // Directions
  // If B into screen and v to right: v x B is UPWARD -> Top end of rod is positive (+)
  const isTopPositive = fieldDir === 'into' ? velocity >= 0 : velocity < 0;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 shadow-xl my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
            <Compass className="w-4 h-4 text-amber-400" />
            <span>Interactive Rails Laboratory • Lorentz Force &amp; Power Balance</span>
          </div>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Sliding Conducting Rod on Rails Simulator
          </h3>
        </div>

        {/* Toggles */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCircuitClosed(!isCircuitClosed)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              isCircuitClosed
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                : 'bg-rose-500/20 text-rose-300 border-rose-500/50'
            }`}
          >
            Switch: {isCircuitClosed ? 'Closed Loop (Current Flows)' : 'Open Circuit (I = 0)'}
          </button>

          <button
            onClick={() => setFieldDir(fieldDir === 'into' ? 'out' : 'into')}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
          >
            Field: {fieldDir === 'into' ? 'Into Page (⊗)' : 'Out of Page (⊙)'}
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG Rails System */}
        <div className="lg:col-span-8 bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[300px] relative select-none">
          <svg viewBox="0 0 320 200" className="w-full h-auto max-h-[260px]">
            <defs>
              <marker id="currentArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M 0 0 L 6 3 L 0 6 z" fill="#facc15" />
              </marker>
              <marker id="forceDragArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M 0 0 L 6 3 L 0 6 z" fill="#ef4444" />
              </marker>
            </defs>

            {/* Background Magnetic Field Grid */}
            {Array.from({ length: 7 }).map((_, col) =>
              Array.from({ length: 4 }).map((_, row) => {
                const x = 35 + col * 40;
                const y = 30 + row * 45;
                return (
                  <text
                    key={`${col}-${row}`}
                    x={x}
                    y={y}
                    fill="#38bdf8"
                    fontSize="13"
                    fontWeight="bold"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fillOpacity="0.4"
                  >
                    {fieldDir === 'into' ? '⊗' : '⊙'}
                  </text>
                );
              })
            )}

            {/* Left Vertical Resistor Load */}
            <g transform="translate(30, 40)">
              {/* Resistor symbol */}
              <line x1="0" y1="0" x2="0" y2="35" stroke="#94a3b8" strokeWidth="3" />
              <rect x="-8" y="35" width="16" height="50" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" rx="2" />
              <text x="0" y="63" fill="#f59e0b" fontSize="9" fontWeight="bold" textAnchor="middle">
                R={resistance}Ω
              </text>
              <line x1="0" y1="85" x2="0" y2="120" stroke="#94a3b8" strokeWidth="3" />

              {/* Open Switch Gap if Open */}
              {!isCircuitClosed && (
                <g transform="translate(0, 15)">
                  <circle cx="0" cy="0" r="3" fill="#ef4444" />
                  <circle cx="0" cy="18" r="3" fill="#ef4444" />
                  <line x1="0" y1="0" x2="8" y2="-12" stroke="#ef4444" strokeWidth="2" />
                  <text x="14" y="10" fill="#ef4444" fontSize="8" fontWeight="bold">SWITCH OPEN</text>
                </g>
              )}
            </g>

            {/* Top Conducting Rail */}
            <line x1="30" y1="40" x2="280" y2="40" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />

            {/* Bottom Conducting Rail */}
            <line x1="30" y1="160" x2="280" y2="160" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />

            {/* Current Flow Arrows along Rails if Closed */}
            {isCircuitClosed && current > 0.05 && (
              <>
                {/* Top rail current arrow (moving left to resistor) */}
                <line x1={rodX - 10} y1="40" x2={rodX - 40} y2="40" stroke="#facc15" strokeWidth="2.5" markerEnd="url(#currentArrow)" />
                {/* Bottom rail current arrow (moving right from resistor to rod) */}
                <line x1="60" y1="160" x2="90" y2="160" stroke="#facc15" strokeWidth="2.5" markerEnd="url(#currentArrow)" />
                {/* Resistor downward arrow */}
                <line x1="30" y1="20" x2="30" y2="35" stroke="#facc15" strokeWidth="2" markerEnd="url(#currentArrow)" />
              </>
            )}

            {/* Sliding Conducting Rod at rodX */}
            <g transform={`translate(${rodX}, 0)`}>
              {/* Rod Body */}
              <rect
                x="-5"
                y="30"
                width="10"
                height="140"
                rx="3"
                fill="#f97316"
                stroke="#ea580c"
                strokeWidth="1.5"
              />

              {/* Polarity Badges on Rod Ends */}
              <circle cx="0" cy="24" r="7" fill={isTopPositive ? '#ef4444' : '#3b82f6'} />
              <text x="0" y="27" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">
                {isTopPositive ? '+' : '-'}
              </text>

              <circle cx="0" cy="176" r="7" fill={isTopPositive ? '#3b82f6' : '#ef4444'} />
              <text x="0" y="179" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">
                {isTopPositive ? '-' : '+'}
              </text>

              {/* Velocity Arrow */}
              <g transform="translate(0, 100)">
                <line x1="0" y1="0" x2="40" y2="0" stroke="#10b981" strokeWidth="3" />
                <polygon points="40,0 32,-4 32,4" fill="#10b981" />
                <text x="20" y="-7" fill="#10b981" fontSize="11" fontWeight="bold" textAnchor="middle">
                  v = {velocity.toFixed(1)} m/s
                </text>
              </g>

              {/* Opposing Magnetic Drag Force Arrow (Points Left) */}
              {isCircuitClosed && magneticForce > 0.01 && (
                <g transform="translate(0, 100)">
                  <line x1="0" y1="0" x2="-45" y2="0" stroke="#ef4444" strokeWidth="2.5" markerEnd="url(#forceDragArrow)" />
                  <text x="-25" y="14" fill="#ef4444" fontSize="9" fontWeight="bold" textAnchor="middle">
                    F_B (drag)
                  </text>
                </g>
              )}

              {/* Electron Drift Arrow Inside Rod */}
              <g transform="translate(-16, 100)">
                <line x1="0" y1="15" x2="0" y2="-15" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="2 2" />
                <text x="-8" y="3" fill="#38bdf8" fontSize="8" fontWeight="bold">e⁻ drift</text>
              </g>
            </g>
          </svg>

          {/* Quick HUD */}
          <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[11px] font-mono bg-slate-900/90 px-3 py-1 rounded border border-slate-800">
            <span className="text-slate-300">
              Motional EMF: <strong className="text-amber-300">{motionalEmf.toFixed(3)} V</strong>
            </span>
            <span className="text-emerald-400 font-semibold">
              {isCircuitClosed ? `Current I = ${current.toFixed(3)} A` : 'Open Circuit (I = 0)'}
            </span>
          </div>
        </div>

        {/* Real-time Math & Energy Balance Readout */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5 text-xs">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Quantitative Physical Readouts
            </span>

            <div className="flex items-center justify-between py-1 border-b border-slate-850">
              <span className="text-slate-400">Motional EMF (<InlineMath math="\mathcal{E} = B\ell v" />):</span>
              <span className="font-mono text-amber-300 font-bold">{motionalEmf.toFixed(3)} V</span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-slate-850">
              <span className="text-slate-400">Circuit Current (<InlineMath math="I = \mathcal{E}/R" />):</span>
              <span className="font-mono text-cyan-300 font-bold">{current.toFixed(3)} A</span>
            </div>

            <div className="flex items-center justify-between py-1 border-b border-slate-850">
              <span className="text-slate-400">Magnetic Retarding Force (<InlineMath math="F_B" />):</span>
              <span className="font-mono text-rose-400 font-bold">{magneticForce.toFixed(3)} N</span>
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="text-slate-400">Top Terminal Polarity:</span>
              <span className="font-mono text-white font-bold">
                {isTopPositive ? 'Positive (+)' : 'Negative (-)'}
              </span>
            </div>
          </div>

          {/* Master Power Balance Card */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-emerald-500/30 space-y-2 text-xs">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-[11px] uppercase font-mono">
              <Flame className="w-3.5 h-3.5" />
              <span>Conservation of Power Balance</span>
            </div>
            <div className="space-y-1 font-mono text-[11px] text-slate-300">
              <div className="flex justify-between">
                <span>Mechanical Input Power (<InlineMath math="P_{\text{mech}} = F_{\text{ext}}v" />):</span>
                <strong className="text-amber-300">{mechPower.toFixed(3)} W</strong>
              </div>
              <div className="flex justify-between">
                <span>Electrical Joule Dissipation (<InlineMath math="P_{\text{elec}} = I^2 R" />):</span>
                <strong className="text-emerald-400">{elecPower.toFixed(3)} W</strong>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 pt-1 border-t border-slate-850 leading-relaxed">
              {isCircuitClosed
                ? 'Exact numerical equality verified: all external mechanical power is converted into electrical heating!'
                : 'With the switch open, no current flows, magnetic drag is zero, and mechanical power required is zero.'}
            </p>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Rod Position */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Rod Position on Rails:</span>
            <span className="font-mono text-amber-400">{rodX.toFixed(0)} px</span>
          </div>
          <input
            type="range"
            min="45"
            max="260"
            step="1"
            disabled={isAutoMoving}
            value={rodX}
            onChange={(e) => setRodX(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Velocity */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Rod Velocity (<InlineMath math="v" />):</span>
            <span className="font-mono text-amber-400">{velocity.toFixed(1)} m/s</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="8.0"
            step="0.5"
            value={velocity}
            onChange={(e) => setVelocity(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Magnetic Field */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Magnetic Field (<InlineMath math="B" />):</span>
            <span className="font-mono text-cyan-300">{bField.toFixed(2)} T</span>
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

        {/* Resistance R */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Circuit Resistance (<InlineMath math="R" />):</span>
            <span className="font-mono text-emerald-300">{resistance.toFixed(1)} Ω</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="8.0"
            step="0.5"
            value={resistance}
            onChange={(e) => setResistance(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
