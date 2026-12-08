import React, { useState, useEffect, useRef } from 'react';
import { InlineMath } from '../MathView';

type IonSpecies = 'H' | 'He+' | 'Li2+' | 'Be3+';

const SPECIES_CONFIG: Record<IonSpecies, { name: string; Z: number; color: string }> = {
  H: { name: 'Hydrogen (H)', Z: 1, color: '#38bdf8' },
  'He+': { name: 'Helium Ion (He⁺)', Z: 2, color: '#4ade80' },
  'Li2+': { name: 'Lithium Ion (Li²⁺)', Z: 3, color: '#facc15' },
  'Be3+': { name: 'Beryllium Ion (Be³⁺)', Z: 4, color: '#f43f5e' },
};

export const BohrModelLab: React.FC = () => {
  const [species, setSpecies] = useState<IonSpecies>('H');
  const [n, setN] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [transitioning, setTransitioning] = useState<boolean>(false);
  const [transitionPhoton, setTransitionPhoton] = useState<{ dE: number; type: 'emit' | 'absorb' } | null>(null);

  const angleRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);
  const [electronAngle, setElectronAngle] = useState<number>(0);

  const { Z, color } = SPECIES_CONFIG[species];

  // Fundamental physical constants
  const a0 = 0.529177; // Angstroms
  const E0 = 13.606; // eV
  const c = 2.99792458e8; // m/s
  const v0 = 2.18769e6; // m/s (c / 137)

  // Derived quantum values
  const radiusA = a0 * (n * n) / Z;
  const radiusPm = radiusA * 100;
  const velocityMs = v0 * (Z / n);
  const velocityFractionC = velocityMs / c;
  const totalEnergyEV = -E0 * (Z * Z) / (n * n);
  const kineticEnergyEV = -totalEnergyEV;
  const potentialEnergyEV = 2 * totalEnergyEV;

  // Animation loop for electron revolution
  useEffect(() => {
    if (!isPlaying) return;

    let lastTime = performance.now();
    const updateMotion = (currentTime: number) => {
      const dt = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      // Angular speed proportional to v / r = (Z / n) / (n^2 / Z) = Z^2 / n^3
      // Clamped for smooth visual rendering
      const visualSpeed = Math.max(0.6, (Z * 1.8) / Math.pow(n, 1.2));
      angleRef.current = (angleRef.current + visualSpeed * dt * 2 * Math.PI) % (2 * Math.PI);
      setElectronAngle(angleRef.current);

      animationFrameRef.current = requestAnimationFrame(updateMotion);
    };

    animationFrameRef.current = requestAnimationFrame(updateMotion);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, n, Z]);

  const handleJump = (targetN: number) => {
    if (targetN === n || transitioning) return;
    const initialE = -E0 * (Z * Z) / (n * n);
    const targetE = -E0 * (Z * Z) / (targetN * targetN);
    const dE = Math.abs(targetE - initialE);
    const type = targetN < n ? 'emit' : 'absorb';

    setTransitioning(true);
    setTransitionPhoton({ dE, type });
    setN(targetN);

    setTimeout(() => {
      setTransitioning(false);
      setTransitionPhoton(null);
    }, 1200);
  };

  const handleReset = () => {
    setSpecies('H');
    setN(1);
    setIsPlaying(true);
    setTransitioning(false);
    setTransitionPhoton(null);
  };

  // Canvas visual scaling: orbit radii scaled logarithmically / proportionally for display
  const svgCenter = 160;
  // Scaled display radius between 35px and 130px
  const getDisplayRadius = (orbitN: number) => {
    return 30 + ((orbitN - 1) / 5) * 100;
  };

  const currentDisplayRadius = getDisplayRadius(n);
  const electronX = svgCenter + currentDisplayRadius * Math.cos(electronAngle);
  const electronY = svgCenter + currentDisplayRadius * Math.sin(electronAngle);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl my-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-400 border border-sky-500/30">
              Simulation 26.03
            </span>
            <span className="text-xs text-slate-400 font-mono">Bohr Quantum Orbital Simulator</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Hydrogen-like Atomic Orbits &amp; Energy Telemetry
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Explore stationary orbits, velocity scaling, and the Virial Theorem (<InlineMath math="E = -K = U/2" />).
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
            {isPlaying ? 'Pause Motion' : 'Resume Motion'}
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Control Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Species Selector */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
            1. Target Ion Species (Z)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(SPECIES_CONFIG) as IonSpecies[]).map((sp) => {
              const cfg = SPECIES_CONFIG[sp];
              return (
                <button
                  key={sp}
                  onClick={() => setSpecies(sp)}
                  className={`py-2 px-2 text-xs font-bold rounded-lg border transition-all text-left flex items-center justify-between ${
                    species === sp
                      ? 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/20'
                      : 'bg-slate-900/60 text-slate-400 border-slate-700/80 hover:bg-slate-700/50 hover:text-slate-200'
                  }`}
                >
                  <span>{sp}</span>
                  <span className="text-[10px] opacity-80">Z={cfg.Z}</span>
                </button>
              );
            })}
          </div>
          <div className="text-[11px] text-slate-400 mt-2">
            Current: <span className="text-sky-300 font-semibold">{SPECIES_CONFIG[species].name}</span> (Nuclear charge <InlineMath math={`+${Z}e`} />)
          </div>
        </div>

        {/* Principal Quantum Number Slider */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              2. Quantum Level (n)
            </label>
            <span className="text-xs font-mono font-bold text-sky-400">n = {n}</span>
          </div>
          <input
            type="range"
            min="1"
            max="6"
            step="1"
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="w-full accent-sky-500 cursor-pointer my-2"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>n=1 (Ground)</span>
            <span>n=2</span>
            <span>n=3</span>
            <span>n=4</span>
            <span>n=5</span>
            <span>n=6</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-2">
            State: {n === 1 ? <span className="text-emerald-400 font-semibold">Ground State</span> : <span className="text-amber-400 font-semibold">{n - 1}th Excited State</span>}
          </div>
        </div>

        {/* Transition Jumps Quick Trigger */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
            3. Quantum Transition Jump
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[1, 2, 3, 4, 5, 6].map((targetN) => (
              <button
                key={targetN}
                disabled={targetN === n}
                onClick={() => handleJump(targetN)}
                className={`py-1.5 text-xs font-mono font-semibold rounded-lg border transition-all ${
                  targetN === n
                    ? 'bg-slate-900/50 text-slate-600 border-slate-800 cursor-not-allowed'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
                }`}
              >
                Jump n={targetN}
              </button>
            ))}
          </div>
          {transitionPhoton && (
            <div className="mt-2 text-[11px] font-mono text-center py-1 px-2 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 animate-pulse">
              {transitionPhoton.type === 'emit' ? '⚡ Emitted' : '☀️ Absorbed'} Photon: {transitionPhoton.dE.toFixed(2)} eV ({(1240 / transitionPhoton.dE).toFixed(1)} nm)
            </div>
          )}
        </div>
      </div>

      {/* Interactive Orbit Canvas (SVG) */}
      <div className="relative bg-slate-950 border border-slate-800 rounded-xl p-4 sm:p-6 mb-6 flex flex-col items-center justify-center overflow-hidden">
        {/* Visual Background Glow */}
        <div
          className="absolute w-72 h-72 rounded-full pointer-events-none opacity-10 blur-3xl"
          style={{ backgroundColor: color }}
        />

        <svg width="320" height="320" viewBox="0 0 320 320" className="relative z-10 overflow-visible">
          <defs>
            <radialGradient id="nucleusGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="1" />
              <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="electronGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="1" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* All 6 Stationary Orbit Tracks */}
          {[1, 2, 3, 4, 5, 6].map((orbitN) => {
            const rad = getDisplayRadius(orbitN);
            const isCurrent = orbitN === n;
            return (
              <g key={orbitN}>
                <circle
                  cx={svgCenter}
                  cy={svgCenter}
                  r={rad}
                  fill="none"
                  stroke={isCurrent ? color : '#334155'}
                  strokeWidth={isCurrent ? '2' : '1'}
                  strokeDasharray={isCurrent ? 'none' : '3 3'}
                  opacity={isCurrent ? 1 : 0.4}
                />
                <text
                  x={svgCenter + rad + 4}
                  y={svgCenter - 4}
                  fill={isCurrent ? color : '#64748b'}
                  fontSize="9"
                  fontFamily="monospace"
                >
                  n={orbitN}
                </text>
              </g>
            );
          })}

          {/* Central Nucleus (+Ze) */}
          <circle cx={svgCenter} cy={svgCenter} r="18" fill="url(#nucleusGlow)" />
          <circle cx={svgCenter} cy={svgCenter} r="9" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.5" />
          <text
            x={svgCenter}
            y={svgCenter + 3}
            fill="#ffffff"
            fontSize="8"
            fontWeight="bold"
            textAnchor="middle"
            fontFamily="sans-serif"
          >
            +{Z}e
          </text>

          {/* Radius Vector Line */}
          <line
            x1={svgCenter}
            y1={svgCenter}
            x2={electronX}
            y2={electronY}
            stroke="#64748b"
            strokeWidth="1"
            strokeDasharray="2 2"
            opacity="0.6"
          />

          {/* Orbiting Electron (-e) */}
          <g>
            <circle
              cx={electronX}
              cy={electronY}
              r="12"
              fill="url(#electronGlow)"
              className="animate-pulse"
            />
            <circle
              cx={electronX}
              cy={electronY}
              r="6"
              fill="#38bdf8"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text
              x={electronX}
              y={electronY + 3}
              fill="#0f172a"
              fontSize="7"
              fontWeight="bold"
              textAnchor="middle"
              fontFamily="sans-serif"
            >
              -e
            </text>
          </g>

          {/* Photon Emission/Absorption Animation when Transitioning */}
          {transitioning && transitionPhoton && (
            <g className="animate-ping">
              <circle
                cx={svgCenter}
                cy={svgCenter}
                r={currentDisplayRadius}
                fill="none"
                stroke={transitionPhoton.type === 'emit' ? '#f59e0b' : '#38bdf8'}
                strokeWidth="2"
              />
            </g>
          )}
        </svg>

        {/* Physical Scale Info */}
        <div className="mt-3 flex items-center justify-between w-full max-w-sm text-xs font-mono text-slate-400">
          <span>Actual Radius: <strong className="text-sky-300">{radiusA.toFixed(3)} Å</strong> ({radiusPm.toFixed(1)} pm)</span>
          <span>Bohr Unit: <strong className="text-slate-300">{(n * n / Z).toFixed(2)} a₀</strong></span>
        </div>
      </div>

      {/* Physics Quantitative Telemetry Dashboard */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Orbital Radius (<InlineMath math="r_n" />)</div>
          <div className="text-lg font-bold font-mono text-sky-400 mt-1">
            {radiusA.toFixed(3)} Å
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            <InlineMath math="r_n = a_0 \frac{n^2}{Z}" />
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Orbital Speed (<InlineMath math="v_n" />)</div>
          <div className="text-lg font-bold font-mono text-emerald-400 mt-1">
            {(velocityMs / 1e6).toFixed(2)} × 10⁶ m/s
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            {(velocityFractionC * 100).toFixed(2)}% of c (<InlineMath math="c/137 \cdot Z/n" />)
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Kinetic Energy (<InlineMath math="K_n" />)</div>
          <div className="text-lg font-bold font-mono text-amber-400 mt-1">
            +{kineticEnergyEV.toFixed(2)} eV
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            <InlineMath math="K_n = \frac{1}{2}m v_n^2 = -E_n" />
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/60 rounded-xl p-3">
          <div className="text-[11px] font-medium text-slate-400">Total Bound Energy (<InlineMath math="E_n" />)</div>
          <div className="text-lg font-bold font-mono text-rose-400 mt-1">
            {totalEnergyEV.toFixed(2)} eV
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
            Potential <InlineMath math="U_n = " /> {potentialEnergyEV.toFixed(2)} eV
          </div>
        </div>
      </div>

      {/* Virial Theorem Check Card */}
      <div className="mt-4 p-3 bg-slate-800/30 border border-slate-800 rounded-xl text-xs text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <strong className="text-slate-200">Virial Theorem Proof:</strong> For any <InlineMath math="1/r" /> inverse-square central potential:
          <span className="text-emerald-400 font-mono ml-2 font-bold">
            <InlineMath math="E_n = -K_n = \frac{U_n}{2}" />
          </span>
        </div>
        <div className="text-[11px] font-mono text-slate-300">
          Check: <InlineMath math={`${totalEnergyEV.toFixed(2)} = -(${kineticEnergyEV.toFixed(2)}) = \\frac{${potentialEnergyEV.toFixed(2)}}{2}`} />
        </div>
      </div>
    </div>
  );
};
