import React, { useState } from 'react';
import { Compass, RotateCcw, ArrowRight, ShieldAlert, Zap, Flame } from 'lucide-react';
import { InlineMath } from '../MathView';

export const LenzLawLab: React.FC = () => {
  // Scenario:
  // 1. 'n-approach': North pole moving toward coil
  // 2. 'n-recede': North pole moving away from coil
  // 3. 's-approach': South pole moving toward coil
  // 4. 's-recede': South pole moving away from coil
  // 5. 'field-in-inc': Field into page (X) increasing
  // 6. 'field-in-dec': Field into page (X) decreasing
  const [scenario, setScenario] = useState<string>('n-approach');
  const [coilResistance, setCoilResistance] = useState<number>(2.0); // Ohms
  const [motionSpeed, setMotionSpeed] = useState<number>(3.0); // m/s
  const [showPredictionCheck, setShowPredictionCheck] = useState<boolean>(false);
  const [userGuess, setUserGuess] = useState<'CW' | 'CCW' | null>(null);

  // Determine physics based on scenario
  let extFieldDir = 'Toward Coil (Right)';
  let fluxTrend = 'Increasing';
  let inducedFieldDir = 'Opposing (Left)';
  let currentDir: 'CCW' | 'CW' = 'CCW'; // Looking from magnet side
  let magneticForce = 'Repulsive (Opposes approach)';

  if (scenario === 'n-approach') {
    extFieldDir = 'Pointing Right (towards loop)';
    fluxTrend = 'Increasing (dΦ/dt > 0)';
    inducedFieldDir = 'Points Left (opposes incoming N-pole)';
    currentDir = 'CCW'; // Front face becomes N pole
    magneticForce = 'Repulsion (Opposes magnet advance)';
  } else if (scenario === 'n-recede') {
    extFieldDir = 'Pointing Right (towards loop)';
    fluxTrend = 'Decreasing (dΦ/dt < 0)';
    inducedFieldDir = 'Points Right (attracts receding N-pole)';
    currentDir = 'CW'; // Front face becomes S pole
    magneticForce = 'Attraction (Drags receding magnet back)';
  } else if (scenario === 's-approach') {
    extFieldDir = 'Pointing Left (into S-pole)';
    fluxTrend = 'Increasing (dΦ/dt > 0)';
    inducedFieldDir = 'Points Right (creates S-pole to repel)';
    currentDir = 'CW'; // Front face becomes S pole
    magneticForce = 'Repulsion (Opposes S-pole approach)';
  } else if (scenario === 's-recede') {
    extFieldDir = 'Pointing Left (into S-pole)';
    fluxTrend = 'Decreasing (dΦ/dt < 0)';
    inducedFieldDir = 'Points Left (creates N-pole to attract)';
    currentDir = 'CCW'; // Front face becomes N pole
    magneticForce = 'Attraction (Drags receding S-pole back)';
  } else if (scenario === 'field-in-inc') {
    extFieldDir = 'Into Screen (⊗)';
    fluxTrend = 'Increasing';
    inducedFieldDir = 'Out of Screen (⊙)';
    currentDir = 'CCW';
    magneticForce = 'Radial inward mechanical compression';
  } else if (scenario === 'field-in-dec') {
    extFieldDir = 'Into Screen (⊗)';
    fluxTrend = 'Decreasing';
    inducedFieldDir = 'Into Screen (⊗) to sustain field';
    currentDir = 'CW';
    magneticForce = 'Radial outward mechanical expansion';
  }

  // Estimated physical values
  const inducedVoltage = (motionSpeed * 0.8).toFixed(2);
  const inducedCurrentVal = (parseFloat(inducedVoltage) / coilResistance).toFixed(2);
  const joulePower = (Math.pow(parseFloat(inducedCurrentVal), 2) * coilResistance).toFixed(2);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 shadow-xl my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
            <Compass className="w-4 h-4 text-amber-400" />
            <span>Interactive Vector Explorer • Lenz's Law &amp; Energy Balance</span>
          </div>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Lenz's Law Direction &amp; Magnetic Opposing Force Simulator
          </h3>
        </div>

        {/* Quick Scenario Selector */}
        <select
          value={scenario}
          onChange={(e) => {
            setScenario(e.target.value);
            setUserGuess(null);
          }}
          className="bg-slate-950 border border-slate-800 text-xs text-amber-400 font-semibold rounded-xl px-3 py-2 cursor-pointer focus:outline-none focus:border-amber-500"
        >
          <option value="n-approach">North Pole Approaching Coil</option>
          <option value="n-recede">North Pole Receding from Coil</option>
          <option value="s-approach">South Pole Approaching Coil</option>
          <option value="s-recede">South Pole Receding from Coil</option>
          <option value="field-in-inc">External Field Into Page (⊗) Increasing</option>
          <option value="field-in-dec">External Field Into Page (⊗) Decreasing</option>
        </select>
      </div>

      {/* Main Simulation Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG Visualization Canvas */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex flex-col items-center justify-center min-h-[300px] relative select-none">
          <svg viewBox="-150 -100 300 200" className="w-full h-auto max-h-[260px]">
            <defs>
              <marker id="forceArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M 0 0 L 6 3 L 0 6 z" fill="#ef4444" />
              </marker>
              <marker id="indFieldArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M 0 0 L 6 3 L 0 6 z" fill="#10b981" />
              </marker>
            </defs>

            {/* If Magnet Scenarios */}
            {scenario.startsWith('n-') || scenario.startsWith('s-') ? (
              <>
                {/* Moving Magnet on Left */}
                <g transform="translate(-85, 0)">
                  {scenario.startsWith('n-') ? (
                    <>
                      <rect x="-35" y="-18" width="35" height="36" fill="#2563eb" rx="2" />
                      <rect x="0" y="-18" width="35" height="36" fill="#dc2626" rx="2" />
                      <text x="-17" y="5" fill="#ffffff" fontWeight="bold" fontSize="12" textAnchor="middle">S</text>
                      <text x="17" y="5" fill="#ffffff" fontWeight="bold" fontSize="12" textAnchor="middle">N</text>
                    </>
                  ) : (
                    <>
                      <rect x="-35" y="-18" width="35" height="36" fill="#dc2626" rx="2" />
                      <rect x="0" y="-18" width="35" height="36" fill="#2563eb" rx="2" />
                      <text x="-17" y="5" fill="#ffffff" fontWeight="bold" fontSize="12" textAnchor="middle">N</text>
                      <text x="17" y="5" fill="#ffffff" fontWeight="bold" fontSize="12" textAnchor="middle">S</text>
                    </>
                  )}

                  {/* Velocity Arrow */}
                  <g transform="translate(0, -28)">
                    {scenario.includes('approach') ? (
                      <>
                        <line x1="-15" y1="0" x2="25" y2="0" stroke="#f59e0b" strokeWidth="2.5" />
                        <polygon points="25,0 18,-3.5 18,3.5" fill="#f59e0b" />
                        <text x="5" y="-5" fill="#f59e0b" fontSize="10" textAnchor="middle" fontWeight="bold">v →</text>
                      </>
                    ) : (
                      <>
                        <line x1="25" y1="0" x2="-15" y2="0" stroke="#f59e0b" strokeWidth="2.5" />
                        <polygon points="-15,0 -8,-3.5 -8,3.5" fill="#f59e0b" />
                        <text x="5" y="-5" fill="#f59e0b" fontSize="10" textAnchor="middle" fontWeight="bold">← v</text>
                      </>
                    )}
                  </g>

                  {/* Opposing Force on Magnet */}
                  <g transform="translate(0, 32)">
                    {scenario.includes('approach') ? (
                      <>
                        <line x1="20" y1="0" x2="-20" y2="0" stroke="#ef4444" strokeWidth="2" />
                        <polygon points="-20,0 -14,-3 -14,3" fill="#ef4444" />
                        <text x="0" y="12" fill="#ef4444" fontSize="9" textAnchor="middle" fontWeight="bold">F_repulsion (drag)</text>
                      </>
                    ) : (
                      <>
                        <line x1="-20" y1="0" x2="20" y2="0" stroke="#ef4444" strokeWidth="2" />
                        <polygon points="20,0 14,-3 14,3" fill="#ef4444" />
                        <text x="0" y="12" fill="#ef4444" fontSize="9" textAnchor="middle" fontWeight="bold">F_attraction (drag)</text>
                      </>
                    )}
                  </g>
                </g>

                {/* Conducting Ring on Right (Viewed obliquely as an ellipse) */}
                <g transform="translate(45, 0)">
                  {/* Back half of ring */}
                  <path d="M 0 -55 A 18 55 0 0 1 0 55" fill="none" stroke="#64748b" strokeWidth="3" strokeDasharray="4 3" />
                  {/* Front half of ring */}
                  <path d="M 0 -55 A 18 55 0 0 0 0 55" fill="none" stroke="#f97316" strokeWidth="4" />

                  {/* Current direction indicator arrows on front face */}
                  {currentDir === 'CCW' ? (
                    /* CCW looking from left: upwards on front face */
                    <polygon points="-18,-5 -14,5 -22,5" fill="#f97316" />
                  ) : (
                    /* CW looking from left: downwards on front face */
                    <polygon points="-18,5 -14,-5 -22,-5" fill="#f97316" />
                  )}

                  {/* Induced Magnetic Field Vector B_ind */}
                  {currentDir === 'CCW' ? (
                    /* Points Left (towards incoming magnet) */
                    <g>
                      <line x1="0" y1="0" x2="-55" y2="0" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#indFieldArrow)" />
                      <text x="-65" y="-6" fill="#10b981" fontSize="10" fontWeight="bold">B_ind</text>
                      <text x="-25" y="-30" fill="#f97316" fontSize="11" fontWeight="bold">N-Pole Face</text>
                    </g>
                  ) : (
                    /* Points Right (away from receding magnet) */
                    <g>
                      <line x1="0" y1="0" x2="55" y2="0" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#indFieldArrow)" />
                      <text x="65" y="-6" fill="#10b981" fontSize="10" fontWeight="bold">B_ind</text>
                      <text x="-25" y="-30" fill="#3b82f6" fontSize="11" fontWeight="bold">S-Pole Face</text>
                    </g>
                  )}
                </g>
              </>
            ) : (
              /* Field into page scenarios (X) */
              <g>
                {/* 2D Circular Loop */}
                <circle cx="0" cy="0" r="55" fill="#f97316" fillOpacity="0.1" stroke="#f97316" strokeWidth="3.5" />

                {/* External B symbols inside */}
                {[-30, 0, 30].map((x) =>
                  [-30, 0, 30].map((y) => (
                    <text key={`${x}-${y}`} x={x} y={y} fill="#38bdf8" fontSize="14" fontWeight="bold" textAnchor="middle" dominantBaseline="central">
                      ⊗
                    </text>
                  ))
                )}

                {/* Current Arrows on circle */}
                {currentDir === 'CCW' ? (
                  <path d="M 0 -55 A 55 55 0 0 0 -55 0" fill="none" stroke="#facc15" strokeWidth="3" markerEnd="url(#forceArrow)" />
                ) : (
                  <path d="M 0 -55 A 55 55 0 0 1 55 0" fill="none" stroke="#facc15" strokeWidth="3" markerEnd="url(#forceArrow)" />
                )}

                <text x="0" y="75" fill="#facc15" fontSize="11" fontWeight="bold" textAnchor="middle">
                  {currentDir === 'CCW' ? 'Counter-Clockwise (Produces ⊙ to oppose increase)' : 'Clockwise (Produces ⊗ to sustain decrease)'}
                </text>
              </g>
            )}
          </svg>

          {/* Quick HUD */}
          <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[11px] font-mono bg-slate-900/90 px-3 py-1 rounded border border-slate-800">
            <span className="text-slate-300">
              Induced Current:{' '}
              <strong className="text-amber-400 font-bold">{currentDir}</strong>
            </span>
            <span className="text-emerald-400 font-semibold">{magneticForce}</span>
          </div>
        </div>

        {/* 4-Step Analysis & Live Power Balance */}
        <div className="lg:col-span-5 space-y-3">
          {/* Step-by-Step Lenz Verification Card */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block mb-1">
              The Universal 4-Step Lenz Procedure
            </span>

            <div className="py-1 border-b border-slate-850">
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Step 1 • External Field (B_ext):</span>
              <span className="text-white font-medium">{extFieldDir}</span>
            </div>

            <div className="py-1 border-b border-slate-850">
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Step 2 • Flux Rate Trend:</span>
              <span className="text-amber-300 font-medium">{fluxTrend}</span>
            </div>

            <div className="py-1 border-b border-slate-850">
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Step 3 • Induced Field Required (B_ind):</span>
              <span className="text-emerald-300 font-medium">{inducedFieldDir}</span>
            </div>

            <div className="py-1">
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Step 4 • Right-Hand Grip Result:</span>
              <span className="text-amber-400 font-bold">{currentDir} Current</span>
            </div>
          </div>

          {/* Energy Conservation Balance */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-[11px] uppercase font-mono">
              <Flame className="w-3.5 h-3.5" />
              <span>Energy Conservation Audit</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-slate-300 font-mono text-[11px]">
              <div>Induced EMF: <strong className="text-white">{inducedVoltage} V</strong></div>
              <div>Current: <strong className="text-white">{inducedCurrentVal} A</strong></div>
              <div className="col-span-2 pt-1 border-t border-slate-850 text-slate-400">
                Work Done by Agent = Joule Thermal Dissipation: <strong className="text-amber-300">{joulePower} W</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Relative Velocity */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Relative Speed (<InlineMath math="v" />):</span>
            <span className="font-mono text-amber-400 font-bold">{motionSpeed.toFixed(1)} m/s</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="8.0"
            step="0.5"
            value={motionSpeed}
            onChange={(e) => setMotionSpeed(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Coil Resistance R */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Coil Resistance (<InlineMath math="R" />):</span>
            <span className="font-mono text-cyan-300 font-bold">{coilResistance.toFixed(1)} Ω</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="10.0"
            step="0.5"
            value={coilResistance}
            onChange={(e) => setCoilResistance(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
