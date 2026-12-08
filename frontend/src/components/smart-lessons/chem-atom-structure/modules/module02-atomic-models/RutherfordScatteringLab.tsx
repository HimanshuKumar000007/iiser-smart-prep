import React, { useState, useEffect } from 'react';
import { Target, RotateCcw, Play, Pause } from 'lucide-react';
import { computeRutherfordScattering, formatSci } from '../../atomEngine';

const TARGETS = [
  { name: 'Gold (Au)', symbol: 'Au', Z: 79, color: '#f59e0b' },
  { name: 'Silver (Ag)', symbol: 'Ag', Z: 47, color: '#cbd5e1' },
  { name: 'Copper (Cu)', symbol: 'Cu', Z: 29, color: '#f97316' },
  { name: 'Aluminium (Al)', symbol: 'Al', Z: 13, color: '#38bdf8' },
];

export const RutherfordScatteringLab: React.FC = () => {
  const [modelMode, setModelMode] = useState<'rutherford' | 'thomson'>('rutherford');
  const [targetIdx, setTargetIdx] = useState(0);
  const [energyMeV, setEnergyMeV] = useState(5.5);
  const [impactB, setImpactB] = useState(18);
  const [multiBeam, setMultiBeam] = useState(true);
  const [showForce, setShowForce] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0.55);

  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => setProgress((p) => (p >= 1 ? 0.05 : p + 0.02)), 40);
    return () => clearInterval(t);
  }, [isPlaying]);

  const target = TARGETS[targetIdx];
  const calc = computeRutherfordScattering({
    targetZ: target.Z,
    alphaEnergyMeV: energyMeV,
    impactParamFm: impactB,
  });

  // Nucleus center in SVG
  const cx = 290;
  const cy = 140;

  // Build trajectory points from hyperbola/deflected asymptotes driven by exact Rutherford angle
  const buildTrajectory = (bFm: number, isThomsonMode: boolean) => {
    const res = computeRutherfordScattering({
      targetZ: target.Z,
      alphaEnergyMeV: energyMeV,
      impactParamFm: bFm,
    });
    const bPx = bFm * 1.35;
    const yIn = cy - bPx;
    if (isThomsonMode) {
      // Historical schematic: diffuse positive sphere yields tiny (<2 deg) deflection
      const tinyAngle = (1.5 * Math.PI) / 180;
      return {
        pts: [
          { x: 25, y: yIn },
          { x: cx, y: yIn },
          { x: 465, y: yIn - Math.tan(tinyAngle) * (465 - cx) },
        ],
        thetaDeg: 1.5,
        turnPt: { x: cx, y: yIn },
      };
    }

    const thetaRad = (res.thetaDeg * Math.PI) / 180;
    // Outgoing asymptote rotated by +thetaDeg upward (-y direction in SVG)
    const turnX = cx - Math.min(48, res.rClosestFm * 0.45);
    const turnY = cy - bPx * 0.65;
    const endDist = 190;
    const outX = turnX + Math.cos(-thetaRad) * endDist;
    const outY = turnY + Math.sin(-thetaRad) * endDist;

    // Sample quadratic Bezier approximating hyperbolic turning
    const pts: { x: number; y: number }[] = [{ x: 25, y: yIn }];
    const approachX = Math.max(85, turnX - 75);
    pts.push({ x: approachX, y: yIn });
    const steps = 20;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const omt = 1 - t;
      const pEndX = Math.min(460, Math.max(35, turnX + Math.cos(-thetaRad) * 90));
      const pEndY = turnY + Math.sin(-thetaRad) * 90;
      const px = omt * omt * approachX + 2 * omt * t * turnX + t * t * pEndX;
      const py = omt * omt * yIn + 2 * omt * t * turnY + t * t * pEndY;
      pts.push({ x: px, y: py });
    }
    pts.push({ x: Math.min(470, Math.max(25, outX)), y: Math.min(265, Math.max(15, outY)) });
    return { pts, thetaDeg: res.thetaDeg, turnPt: { x: turnX, y: turnY } };
  };

  const mainTraj = buildTrajectory(impactB, modelMode === 'thomson');
  const beamOffsets = multiBeam ? [55, 32, impactB, 8] : [impactB];

  const polyStr = (pts: { x: number; y: number }[]) =>
    pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  const animIdx = Math.min(mainTraj.pts.length - 1, Math.floor(progress * (mainTraj.pts.length - 1)));
  const animPt = mainTraj.pts[animIdx];

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Target className="w-4 h-4" />
            Interactive Lab 02 · Rutherford Alpha-Particle Scattering Simulator
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Compare quantitative Coulomb nuclear deflection against Thomson’s diffuse positive-sphere model across impact parameter b, nuclear charge Z, and kinetic energy K.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setModelMode('rutherford');
            setTargetIdx(0);
            setEnergyMeV(5.5);
            setImpactB(18);
            setMultiBeam(true);
            setIsPlaying(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Model Switch */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          onClick={() => setModelMode('rutherford')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
            modelMode === 'rutherford'
              ? 'bg-amber-500 text-black font-bold'
              : 'bg-white/5 text-slate-300 border border-white/10'
          }`}
        >
          Rutherford Nuclear Coulomb Scattering (Exact)
        </button>
        <button
          type="button"
          onClick={() => setModelMode('thomson')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
            modelMode === 'thomson'
              ? 'bg-violet-500 text-white font-bold'
              : 'bg-white/5 text-slate-300 border border-white/10'
          }`}
        >
          Thomson Plum-Pudding Comparison (Schematic Historical Model)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#050914] p-3">
          <svg viewBox="0 0 480 280" className="w-full h-auto block" role="img" aria-label="Alpha particle scattering diagram">
            {/* Circular ZnS Detector Arc */}
            <path d="M 290 25 A 135 115 0 1 1 290 255" fill="none" stroke="rgba(74,222,128,0.28)" strokeWidth="5" strokeDasharray="6 4" />
            <text x="415" y="25" fill="#4ade80" fontSize="9" fontFamily="monospace" textAnchor="end">
              ZnS Detector Screen
            </text>

            {/* Target Atom / Diffuse Sphere */}
            <circle
              cx={cx}
              cy={cy}
              r="76"
              fill={modelMode === 'thomson' ? 'rgba(139,92,246,0.16)' : 'rgba(56,189,248,0.04)'}
              stroke={modelMode === 'thomson' ? '#a78bfa' : 'rgba(148,163,184,0.25)'}
              strokeDasharray={modelMode === 'thomson' ? undefined : '3 3'}
            />
            {modelMode === 'thomson' ? (
              <>
                <text x={cx} y={cy + 62} fill="#c4b5fd" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
                  Diffuse +Ze sphere (schematic)
                </text>
                {[[-30, -25], [22, -32], [-25, 28], [30, 20], [5, 0]].map(([ex, ey], i) => (
                  <circle key={i} cx={cx + ex} cy={cy + ey} r="3.5" fill="#38bdf8" />
                ))}
              </>
            ) : (
              <>
                <circle cx={cx} cy={cy} r="7" fill={target.color} stroke="#fef08a" strokeWidth="1.5" />
                <text x={cx} y={cy + 18} fill={target.color} fontSize="9" textAnchor="middle" fontFamily="monospace">
                  +{target.Z}e Nucleus (exaggerated vs 10⁻¹⁰ m atom)
                </text>
              </>
            )}

            {/* Beam trajectories */}
            {beamOffsets.map((bVal, idx) => {
              const isPrimary = idx === beamOffsets.indexOf(impactB);
              const t = buildTrajectory(bVal, modelMode === 'thomson');
              return (
                <polyline
                  key={`${bVal}-${idx}`}
                  points={polyStr(t.pts)}
                  fill="none"
                  stroke={isPrimary ? '#22d3ee' : 'rgba(56,189,248,0.28)'}
                  strokeWidth={isPrimary ? 2.4 : 1.2}
                />
              );
            })}

            {/* Impact parameter brace */}
            <line x1="65" y1={cy} x2="290" y2={cy} stroke="rgba(255,255,255,0.18)" strokeDasharray="3 3" />
            <line x1="85" y1={cy} x2="85" y2={cy - impactB * 1.35} stroke="#fbbf24" strokeWidth="1.4" />
            <text x="90" y={cy - (impactB * 1.35) / 2 + 3} fill="#fbbf24" fontSize="8.5" fontFamily="monospace">
              b = {impactB} fm
            </text>

            {/* Electrostatic force vector at closest turn */}
            {showForce && modelMode === 'rutherford' && (
              <line
                x1={cx}
                y1={cy}
                x2={mainTraj.turnPt.x}
                y2={mainTraj.turnPt.y}
                stroke="#f43f5e"
                strokeWidth="1.3"
                strokeDasharray="3 2"
              />
            )}

            {/* Moving Alpha Particle */}
            <circle cx={animPt.x} cy={animPt.y} r="4.5" fill="#f43f5e" stroke="#fff" strokeWidth="1" />
          </svg>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 px-1 pt-2">
            <span>R_atom (~10⁻¹⁰ m) ≈ 10⁵ × R_nucleus (~10⁻¹⁵ m)</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMultiBeam((v) => !v)}
                className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-200 cursor-pointer"
              >
                {multiBeam ? 'Multi-Beam On' : 'Single Alpha'}
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-200 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
            <div>
              <div className="text-xs text-slate-300 mb-1.5">Target Foil Nucleus (Z)</div>
              <div className="grid grid-cols-4 gap-1.5">
                {TARGETS.map((t, i) => (
                  <button
                    key={t.symbol}
                    type="button"
                    onClick={() => setTargetIdx(i)}
                    className={`py-1.5 rounded-lg text-xs font-mono cursor-pointer border ${
                      targetIdx === i
                        ? 'bg-amber-500/20 text-amber-200 border-amber-400/50 font-bold'
                        : 'bg-white/5 text-slate-300 border-white/10'
                    }`}
                  >
                    {t.symbol} ({t.Z})
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Impact Parameter b</span>
                <span className="font-mono text-amber-300">{impactB} fm</span>
              </div>
              <input
                type="range"
                min={0}
                max={75}
                step={1}
                value={impactB}
                onChange={(e) => setImpactB(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Alpha Kinetic Energy K</span>
                <span className="font-mono text-cyan-300">{energyMeV.toFixed(1)} MeV</span>
              </div>
              <input
                type="range"
                min={2.0}
                max={12.0}
                step={0.5}
                value={energyMeV}
                onChange={(e) => setEnergyMeV(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showForce}
                onChange={(e) => setShowForce(e.target.checked)}
                className="accent-rose-400"
              />
              Show closest-approach Coulomb vector
            </label>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 font-mono text-xs space-y-1.5">
            {modelMode === 'rutherford' && calc.valid ? (
              <>
                <div className="text-amber-300 font-bold">Coulomb Scattering Readout</div>
                <div className="text-white">Scattering angle θ = {calc.thetaDeg.toFixed(1)}°</div>
                <div className="text-cyan-300">Head-on closest approach r_min = {calc.rMinHeadOnFm.toFixed(1)} fm</div>
                <div className="text-slate-300">Closest distance at b: {calc.rClosestFm.toFixed(1)} fm</div>
                <div className="text-slate-400">
                  Relative N(θ) weight 1/sin⁴(θ/2) = {formatSci(calc.relativeDifferentialCrossSection, 3)}
                </div>
              </>
            ) : (
              <div className="text-violet-200 font-sans leading-relaxed">
                Thomson schematic mode: diffuse positive sphere lacks a compact nuclear core, producing only negligible sub-degree deflections (&lt; 2°) even at small impact parameters — contradicted by Rutherford’s rare back-scattering.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
