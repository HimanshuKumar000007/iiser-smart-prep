import React, { useState, useMemo } from 'react';
import { RotateCcw, Sparkles, Sliders, Info, Eye, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export const PolarisationMalusLab: React.FC = () => {
  const [labMode, setLabMode] = useState<'single' | 'two' | 'three' | 'brewster'>('two');
  const [initialIntensity, setInitialIntensity] = useState<number>(100); // 100%
  const [theta1Deg, setTheta1Deg] = useState<number>(0); // First polariser
  const [theta2Deg, setTheta2Deg] = useState<number>(45); // Second polariser (Analyser)
  const [thetaMiddleDeg, setThetaMiddleDeg] = useState<number>(45); // Middle polariser for 3-polariser mode

  // Brewster mode parameters
  const [n1, setN1] = useState<number>(1.00); // Air
  const [n2, setN2] = useState<number>(1.50); // Glass
  const [incidenceAngleDeg, setIncidenceAngleDeg] = useState<number>(56.3); // i

  // Physics Calculations
  const calculations = useMemo(() => {
    // Mode 1: Single polariser
    // Unpolarised light passes through ideal polariser => I1 = I0 / 2
    const I1 = initialIntensity / 2;

    // Mode 2: Two polarisers (Polariser at theta1, Analyser at theta2)
    const angleDiffRad = ((theta2Deg - theta1Deg) * Math.PI) / 180;
    const cosVal = Math.cos(angleDiffRad);
    const I2 = I1 * cosVal * cosVal;

    // Mode 3: Three polarisers
    // Pol 1 at 0 deg => I_1 = I0/2 at 0 deg
    // Pol 2 (middle) at thetaMiddleDeg => I_mid = I_1 * cos^2(thetaMiddle)
    // Pol 3 (analyser) at 90 deg => I_final = I_mid * cos^2(90 - thetaMiddle) = I_mid * sin^2(thetaMiddle)
    const midAngleRad = (thetaMiddleDeg * Math.PI) / 180;
    const I_mid = I1 * Math.cos(midAngleRad) * Math.cos(midAngleRad);
    const I3 = I_mid * Math.sin(midAngleRad) * Math.sin(midAngleRad);

    // Mode 4: Brewster Angle
    // tan(i_B) = n2 / n1
    const brewsterRad = Math.atan(n2 / n1);
    const brewsterDeg = (brewsterRad * 180) / Math.PI;

    // Refraction angle via Snell's Law
    const incRad = (incidenceAngleDeg * Math.PI) / 180;
    const sinR = (n1 * Math.sin(incRad)) / n2;
    const refrDeg = Math.asin(Math.min(1.0, sinR)) * (180 / Math.PI);
    const sumAngles = incidenceAngleDeg + refrDeg;
    const isAtBrewster = Math.abs(incidenceAngleDeg - brewsterDeg) < 0.5;

    // Degree of polarization of reflected ray (approximate)
    const degPolPercent = Math.max(0, 100 - Math.abs(incidenceAngleDeg - brewsterDeg) * 4.5);

    return {
      I1,
      I2,
      I_mid,
      I3,
      brewsterDeg,
      refrDeg,
      sumAngles,
      isAtBrewster,
      degPolPercent
    };
  }, [initialIntensity, theta1Deg, theta2Deg, thetaMiddleDeg, n1, n2, incidenceAngleDeg]);

  const handleReset = () => {
    setInitialIntensity(100);
    setTheta1Deg(0);
    setTheta2Deg(45);
    setThetaMiddleDeg(45);
    setN1(1.00);
    setN2(1.50);
    setIncidenceAngleDeg(56.3);
  };

  const svgWidth = 640;
  const svgHeight = 280;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-fuchsia-500/20 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-fuchsia-400 font-mono text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Lab • Simulation 24.06</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
            Polarisation, Malus' Law & Brewster's Angle Bench
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Test one, two, and three polaroid transmission cascades, verify Malus' law (<InlineMath math="I = I_0\cos^2\theta" />), and examine complete polarization by reflection at Brewster's angle.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono">
          <button
            onClick={() => setLabMode('two')}
            className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
              labMode === 'two' ? 'bg-fuchsia-500 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            2 Polarisers (Malus)
          </button>
          <button
            onClick={() => setLabMode('three')}
            className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
              labMode === 'three' ? 'bg-fuchsia-500 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            3-Polaroid Paradox
          </button>
          <button
            onClick={() => setLabMode('brewster')}
            className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
              labMode === 'brewster' ? 'bg-amber-500 text-black font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Brewster's Law
          </button>
        </div>
      </div>

      {/* Control Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 rounded-xl bg-black/40 border border-white/5 text-xs">
        {/* Controls for Mode 2: Two Polarisers */}
        {labMode === 'two' && (
          <>
            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300 font-mono">
                <span>Polariser 1 Axis (θ₁):</span>
                <span className="text-cyan-400 font-bold">{theta1Deg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={180}
                step={5}
                value={theta1Deg}
                onChange={(e) => setTheta1Deg(parseInt(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300 font-mono">
                <span>Analyser Axis (θ₂):</span>
                <span className="text-fuchsia-400 font-bold">{theta2Deg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={180}
                step={5}
                value={theta2Deg}
                onChange={(e) => setTheta2Deg(parseInt(e.target.value))}
                className="w-full accent-fuchsia-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-slate-400 block font-mono">Quick Orientations:</span>
              <div className="flex items-center gap-1.5 pt-1 font-mono">
                <button
                  onClick={() => { setTheta1Deg(0); setTheta2Deg(0); }}
                  className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-emerald-300 border border-emerald-500/30 text-[10px]"
                >
                  Parallel (0°)
                </button>
                <button
                  onClick={() => { setTheta1Deg(0); setTheta2Deg(45); }}
                  className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-amber-300 border border-amber-500/30 text-[10px]"
                >
                  45°
                </button>
                <button
                  onClick={() => { setTheta1Deg(0); setTheta2Deg(90); }}
                  className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-rose-300 border border-rose-500/30 text-[10px]"
                >
                  Crossed (90°)
                </button>
              </div>
            </div>
          </>
        )}

        {/* Controls for Mode 3: Three Polarisers */}
        {labMode === 'three' && (
          <>
            <div className="space-y-1.5">
              <span className="text-slate-400 block font-mono">Polariser 1 (Fixed):</span>
              <span className="text-cyan-400 font-bold block pt-1 font-mono">θ₁ = 0° (Vertical)</span>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300 font-mono">
                <span>Middle Polariser (θ_mid):</span>
                <span className="text-fuchsia-400 font-bold">{thetaMiddleDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={90}
                step={5}
                value={thetaMiddleDeg}
                onChange={(e) => setThetaMiddleDeg(parseInt(e.target.value))}
                className="w-full accent-fuchsia-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-slate-400 block font-mono">Analyser 3 (Crossed):</span>
              <span className="text-rose-400 font-bold block pt-1 font-mono">θ₃ = 90° (Horizontal)</span>
            </div>
          </>
        )}

        {/* Controls for Mode 4: Brewster Mode */}
        {labMode === 'brewster' && (
          <>
            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300 font-mono">
                <span>Angle of Incidence (i):</span>
                <span className="text-amber-400 font-bold">{incidenceAngleDeg.toFixed(1)}°</span>
              </div>
              <input
                type="range"
                min={20}
                max={80}
                step={0.5}
                value={incidenceAngleDeg}
                onChange={(e) => setIncidenceAngleDeg(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300 font-mono">
                <span>Medium 2 Index (n₂):</span>
                <span className="text-cyan-400 font-bold">{n2.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={1.20}
                max={2.42}
                step={0.05}
                value={n2}
                onChange={(e) => setN2(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-slate-400 block font-mono">Snap to Brewster Angle:</span>
              <button
                onClick={() => setIncidenceAngleDeg(calculations.brewsterDeg)}
                className="px-3 py-1 mt-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold cursor-pointer"
              >
                Set i = i_B ({calculations.brewsterDeg.toFixed(1)}°)
              </button>
            </div>
          </>
        )}
      </div>

      {/* SVG Canvas Simulator */}
      <div className="relative rounded-2xl overflow-hidden bg-[#030616] border border-white/10 p-2 sm:p-4">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto max-h-[360px] select-none"
        >
          {/* ────────────────── TWO POLARISERS MODE ────────────────── */}
          {labMode === 'two' && (() => {
            const beamY = 140;
            const pol1_X = 220;
            const pol2_X = 420;
            const radius = 55;

            const t1Rad = (theta1Deg * Math.PI) / 180;
            const t2Rad = (theta2Deg * Math.PI) / 180;

            return (
              <g>
                {/* Central Optical Ray */}
                <line x1="20" y1={beamY} x2="620" y2={beamY} stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeDasharray="3,3" />

                {/* 1. Unpolarised Light Section (Left) */}
                <g transform={`translate(100, ${beamY})`}>
                  <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(255,255,255,0.08)" strokeDasharray="2,2" />
                  {/* Starburst of random E-field vectors */}
                  {[0, 45, 90, 135].map((ang, i) => (
                    <line
                      key={i}
                      x1={-25 * Math.cos((ang * Math.PI) / 180)}
                      y1={-25 * Math.sin((ang * Math.PI) / 180)}
                      x2={25 * Math.cos((ang * Math.PI) / 180)}
                      y2={25 * Math.sin((ang * Math.PI) / 180)}
                      stroke="#38bdf8"
                      strokeWidth="2"
                    />
                  ))}
                  <text x="0" y="45" fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    Unpolarised Light (I₀)
                  </text>
                </g>

                {/* 2. Polariser 1 Disc */}
                <g transform={`translate(${pol1_X}, ${beamY})`}>
                  <circle cx="0" cy="0" r={radius} fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
                  {/* Transmission Axis Slits */}
                  {[-25, -12, 0, 12, 25].map((offset, i) => {
                    const perpX = -offset * Math.sin(t1Rad);
                    const perpY = offset * Math.cos(t1Rad);
                    const halfLen = Math.sqrt(Math.max(0, radius * radius - offset * offset)) * 0.9;
                    return (
                      <line
                        key={i}
                        x1={perpX - halfLen * Math.cos(t1Rad)}
                        y1={perpY - halfLen * Math.sin(t1Rad)}
                        x2={perpX + halfLen * Math.cos(t1Rad)}
                        y2={perpY + halfLen * Math.sin(t1Rad)}
                        stroke="#38bdf8"
                        strokeWidth="1.5"
                        strokeOpacity="0.7"
                      />
                    );
                  })}
                  <text x="0" y={radius + 20} fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    Polariser (θ₁ = {theta1Deg}°)
                  </text>
                </g>

                {/* Light between P1 and P2 (Linear Polarised, Intensity I0/2) */}
                <g transform={`translate(${320}, ${beamY})`}>
                  <line
                    x1={-25 * Math.cos(t1Rad)}
                    y1={-25 * Math.sin(t1Rad)}
                    x2={25 * Math.cos(t1Rad)}
                    y2={25 * Math.sin(t1Rad)}
                    stroke="#a78bfa"
                    strokeWidth="3"
                  />
                  <text x="0" y="45" fill="#a78bfa" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    I₁ = I₀/2 (50%)
                  </text>
                </g>

                {/* 3. Analyser (Polariser 2) Disc */}
                <g transform={`translate(${pol2_X}, ${beamY})`}>
                  <circle cx="0" cy="0" r={radius} fill="#0f172a" stroke="#e879f9" strokeWidth="2.5" />
                  {/* Transmission Axis Slits */}
                  {[-25, -12, 0, 12, 25].map((offset, i) => {
                    const perpX = -offset * Math.sin(t2Rad);
                    const perpY = offset * Math.cos(t2Rad);
                    const halfLen = Math.sqrt(Math.max(0, radius * radius - offset * offset)) * 0.9;
                    return (
                      <line
                        key={i}
                        x1={perpX - halfLen * Math.cos(t2Rad)}
                        y1={perpY - halfLen * Math.sin(t2Rad)}
                        x2={perpX + halfLen * Math.cos(t2Rad)}
                        y2={perpY + halfLen * Math.sin(t2Rad)}
                        stroke="#e879f9"
                        strokeWidth="1.5"
                        strokeOpacity="0.7"
                      />
                    );
                  })}
                  <text x="0" y={radius + 20} fill="#e879f9" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    Analyser (θ₂ = {theta2Deg}°)
                  </text>
                </g>

                {/* 4. Transmitted Light (Right) */}
                <g transform={`translate(540, ${beamY})`}>
                  {calculations.I2 > 0.5 ? (
                    <line
                      x1={(-25 * (calculations.I2 / 50)) * Math.cos(t2Rad)}
                      y1={(-25 * (calculations.I2 / 50)) * Math.sin(t2Rad)}
                      x2={(25 * (calculations.I2 / 50)) * Math.cos(t2Rad)}
                      y2={(25 * (calculations.I2 / 50)) * Math.sin(t2Rad)}
                      stroke="#34d399"
                      strokeWidth="3.5"
                    />
                  ) : (
                    <circle cx="0" cy="0" r="4" fill="#f43f5e" />
                  )}
                  <text x="0" y="45" fill="#34d399" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    I = {calculations.I2.toFixed(1)}%
                  </text>
                </g>
              </g>
            );
          })()}

          {/* ────────────────── THREE POLARISERS MODE ────────────────── */}
          {labMode === 'three' && (() => {
            const beamY = 140;
            const pol1_X = 160;
            const polMid_X = 320;
            const pol3_X = 480;
            const radius = 48;

            const tMidRad = (thetaMiddleDeg * Math.PI) / 180;

            return (
              <g>
                <line x1="20" y1={beamY} x2="620" y2={beamY} stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeDasharray="3,3" />

                {/* P1: Vertical (0 deg) */}
                <g transform={`translate(${pol1_X}, ${beamY})`}>
                  <circle cx="0" cy="0" r={radius} fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
                  <line x1="0" y1={-radius + 4} x2="0" y2={radius - 4} stroke="#38bdf8" strokeWidth="2.5" />
                  <text x="0" y={radius + 18} fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    Pol 1 (0°)
                  </text>
                </g>

                {/* P_mid: Rotated at thetaMiddleDeg */}
                <g transform={`translate(${polMid_X}, ${beamY})`}>
                  <circle cx="0" cy="0" r={radius} fill="#0f172a" stroke="#e879f9" strokeWidth="2.5" />
                  <line
                    x1={-radius * Math.sin(tMidRad)}
                    y1={-radius * Math.cos(tMidRad)}
                    x2={radius * Math.sin(tMidRad)}
                    y2={radius * Math.cos(tMidRad)}
                    stroke="#e879f9"
                    strokeWidth="3"
                  />
                  <text x="0" y={radius + 18} fill="#e879f9" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    Pol 2 ({thetaMiddleDeg}°)
                  </text>
                </g>

                {/* P3: Horizontal (90 deg) */}
                <g transform={`translate(${pol3_X}, ${beamY})`}>
                  <circle cx="0" cy="0" r={radius} fill="#0f172a" stroke="#f43f5e" strokeWidth="2.5" />
                  <line x1={-radius + 4} y1="0" x2={radius - 4} y2="0" stroke="#f43f5e" strokeWidth="2.5" />
                  <text x="0" y={radius + 18} fill="#f43f5e" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    Pol 3 (90° Crossed)
                  </text>
                </g>

                {/* Transmitted Output (Far Right) */}
                <g transform={`translate(580, ${beamY})`}>
                  {calculations.I3 > 0.1 ? (
                    <line x1="-16" y1="0" x2="16" y2="0" stroke="#34d399" strokeWidth="3" />
                  ) : (
                    <circle cx="0" cy="0" r="4" fill="#f43f5e" />
                  )}
                  <text x="0" y="35" fill="#34d399" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    I₃ = {calculations.I3.toFixed(1)}%
                  </text>
                  <text x="0" y="48" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    (Max 12.5% at 45°)
                  </text>
                </g>
              </g>
            );
          })()}

          {/* ────────────────── BREWSTER'S ANGLE MODE ────────────────── */}
          {labMode === 'brewster' && (() => {
            const originX = 320;
            const originY = 140;
            const incRad = (incidenceAngleDeg * Math.PI) / 180;
            const refrRad = (calculations.refrDeg * Math.PI) / 180;
            const rayLen = 140;

            // Incident ray from top left to origin
            const inX = originX - rayLen * Math.sin(incRad);
            const inY = originY - rayLen * Math.cos(incRad);

            // Reflected ray from origin to top right
            const refX = originX + rayLen * Math.sin(incRad);
            const refY = originY - rayLen * Math.cos(incRad);

            // Refracted ray from origin to bottom right
            const transX = originX + rayLen * Math.sin(refrRad);
            const transY = originY + rayLen * Math.cos(refrRad);

            return (
              <g>
                {/* Interface line */}
                <line x1="80" y1={originY} x2="560" y2={originY} stroke="#94a3b8" strokeWidth="2.5" />
                <rect x="80" y={originY} width="480" height="120" fill="rgba(6, 182, 212, 0.08)" />

                <text x="95" y="40" fill="#38bdf8" fontSize="11" fontFamily="monospace">Air: n₁ = {n1.toFixed(2)}</text>
                <text x="95" y={originY + 30} fill="#34d399" fontSize="11" fontFamily="monospace">Glass: n₂ = {n2.toFixed(2)}</text>

                {/* Normal */}
                <line x1={originX} y1="30" x2={originX} y2="250" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3,3" />

                {/* Incident Ray */}
                <line x1={inX} y1={inY} x2={originX} y2={originY} stroke="#f59e0b" strokeWidth="2.5" />
                <text x={originX - 45} y={originY - 30} fill="#f59e0b" fontSize="11" fontFamily="monospace">
                  i = {incidenceAngleDeg.toFixed(1)}°
                </text>

                {/* Reflected Ray */}
                <line x1={originX} y1={originY} x2={refX} y2={refY} stroke={calculations.isAtBrewster ? '#10b981' : '#f59e0b'} strokeWidth="2.5" />
                {/* Dots along reflected ray showing s-polarization perpendicular to page */}
                <circle cx={(originX + refX) / 2} cy={(originY + refY) / 2} r="4" fill="#10b981" />
                <text x={refX + 10} y={refY} fill="#10b981" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  {calculations.isAtBrewster ? '100% Polarised (Dots ⊥ plane)' : `Pol: ${calculations.degPolPercent.toFixed(0)}%`}
                </text>

                {/* Refracted Ray */}
                <line x1={originX} y1={originY} x2={transX} y2={transY} stroke="#38bdf8" strokeWidth="2.5" />
                <text x={transX + 10} y={transY} fill="#38bdf8" fontSize="11" fontFamily="monospace">
                  r = {calculations.refrDeg.toFixed(1)}°
                </text>

                {/* 90 degree perpendicular indicator when at Brewster */}
                {calculations.isAtBrewster && (
                  <g>
                    <rect x="200" y="210" width="240" height="40" rx="8" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="320" y="235" fill="#10b981" fontSize="12" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                      Brewster Condition: Reflected Ray ⊥ Refracted Ray (i_B + r = 90°)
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
            <span className="text-slate-400 block">Incident Intensity:</span>
            <span className="text-cyan-400 font-bold">{initialIntensity}% (Unpolarised)</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">After Polariser 1:</span>
            <span className="text-amber-400 font-bold">50.0% (I₀ / 2)</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">
              {labMode === 'brewster' ? "Brewster Angle i_B:" : "Final Transmitted:"}
            </span>
            <span className="text-emerald-400 font-bold">
              {labMode === 'brewster'
                ? `${calculations.brewsterDeg.toFixed(1)}°`
                : labMode === 'three'
                ? `${calculations.I3.toFixed(2)}%`
                : `${calculations.I2.toFixed(1)}%`}
            </span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">
              {labMode === 'brewster' ? "Angle Sum i + r:" : "Malus Verification:"}
            </span>
            <span className="text-fuchsia-400 font-bold">
              {labMode === 'brewster' ? `${calculations.sumAngles.toFixed(1)}°` : 'I = I₁ cos²(θ₂ - θ₁)'}
            </span>
          </div>
        </div>
      </div>

      {/* Epistemological Summary Callout */}
      <div className="p-4 rounded-xl bg-fuchsia-950/20 border border-fuchsia-500/20 text-xs text-slate-300 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-fuchsia-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white block mb-0.5 font-heading">
            Crucial Physical Takeaways of Polarisation:
          </span>
          1. <strong>Transverse Proof:</strong> Polarisation proves that light is a transverse electromagnetic wave (<InlineMath math="\vec{E} \perp \vec{k}" />). Longitudinal sound waves can NEVER be polarised.
          <br />2. <strong>Malus' Law:</strong> <InlineMath math="I = I_0 \cos^2\theta" /> applies strictly to linearly polarised light entering an analyser.
          <br />3. <strong>Three-Polaroid Quantum Paradox:</strong> Crossed polaroids block 100% of light (<InlineMath math="I = 0" />). But inserting a middle polaroid at <InlineMath math="45^\circ" /> rotates the electric field vector in two successive projections, allowing <InlineMath math="12.5\%" /> (<InlineMath math="I_0/8" />) of the original light to pass through!
        </div>
      </div>
    </div>
  );
};
