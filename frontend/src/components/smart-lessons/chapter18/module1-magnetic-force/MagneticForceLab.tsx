import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, Compass, ArrowUpRight, ShieldAlert, Zap } from 'lucide-react';

export const MagneticForceLab: React.FC = () => {
  const [chargeSign, setChargeSign] = useState<number>(1); // +1 or -1
  const [chargeMagnitude, setChargeMagnitude] = useState<number>(2); // in microCoulombs
  const [velocity, setVelocity] = useState<number>(4); // in 10^5 m/s
  const [fieldB, setFieldB] = useState<number>(0.8); // in Tesla
  const [angleDeg, setAngleDeg] = useState<number>(90); // in degrees

  const qSI = chargeSign * chargeMagnitude * 1e-6; // C
  const vSI = velocity * 1e5; // m/s
  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad);
  const forceMagnitude = Math.abs(qSI) * vSI * fieldB * sinTheta; // N

  const handleReset = () => {
    setChargeSign(1);
    setChargeMagnitude(2);
    setVelocity(4);
    setFieldB(0.8);
    setAngleDeg(90);
  };

  // SVG Diagram Coordinates
  // Origin at (150, 140)
  const ox = 150;
  const oy = 140;

  // B vector fixed along +x axis (horizontal right)
  const bLength = 100 * (fieldB / 2);
  const bx = ox + bLength;
  const by = oy;

  // v vector at angle theta relative to B (counterclockwise)
  const vLength = 90 * (velocity / 10);
  const vx = ox + vLength * Math.cos(-thetaRad);
  const vy = oy + vLength * Math.sin(-thetaRad);

  // F vector: along z axis (perpendicular to plane of v and B).
  // In our 2D projection, if v is tilted up and B is right:
  // v x B points into or out of page.
  // We draw F along vertical y-axis or perpendicular projection:
  const forceDirSign = chargeSign * (sinTheta >= 0 ? 1 : -1);
  const fVisualLength = Math.min(80, Math.max(15, 60 * (forceMagnitude / 1.6)));
  const fx = ox;
  const fy = oy - (forceDirSign > 0 ? fVisualLength : -fVisualLength);

  return (
    <div className="my-8 rounded-2xl bg-[#090D24] border border-[#272B4B] p-5 sm:p-7 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            <Compass className="w-4 h-4" />
            <span>Interactive Physics Laboratory • Module 01</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading mt-1">
            3D Lorentz Magnetic Force Explorer
          </h3>
          <p className="text-xs text-slate-300">
            Manipulate charge sign, velocity vector, magnetic field strength, and angle to observe cross-product dynamics and verify the zero-work theorem.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 border border-slate-700 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Simulation</span>
        </button>
      </div>

      {/* Main Grid: Controls + Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Controls Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4 bg-slate-950/70 p-4 sm:p-5 rounded-xl border border-white/5">
          {/* Charge Sign Selector */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Charge Sign (<InlineMath math="q" />):
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setChargeSign(1)}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  chargeSign > 0
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50 shadow-sm'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-850'
                }`}
              >
                <span>Positive (+q, e.g. Proton)</span>
              </button>
              <button
                onClick={() => setChargeSign(-1)}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  chargeSign < 0
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-850'
                }`}
              >
                <span>Negative (−q, e.g. Electron)</span>
              </button>
            </div>
          </div>

          {/* Charge Magnitude Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Charge Magnitude (<InlineMath math="|q|" />):</span>
              <span className="font-mono text-amber-300 font-bold">{chargeMagnitude} μC</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={chargeMagnitude}
              onChange={(e) => setChargeMagnitude(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Velocity Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Speed (<InlineMath math="v" />):</span>
              <span className="font-mono text-amber-300 font-bold">{velocity} × 10⁵ m/s</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="0.5"
              value={velocity}
              onChange={(e) => setVelocity(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Magnetic Field Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Magnetic Field (<InlineMath math="B" />):</span>
              <span className="font-mono text-amber-300 font-bold">{fieldB.toFixed(1)} T</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="2.0"
              step="0.1"
              value={fieldB}
              onChange={(e) => setFieldB(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Angle Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Angle between <InlineMath math="\vec{v}" /> and <InlineMath math="\vec{B}" /> (<InlineMath math="\theta" />):</span>
              <span className="font-mono text-amber-300 font-bold">{angleDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              step="5"
              value={angleDeg}
              onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Visualizer & Vector Graph (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#050716] rounded-xl border border-white/10 p-4 overflow-hidden flex flex-col items-center">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 self-start mb-2">
              Vector Geometry & Right-Hand Orientation
            </span>

            {/* SVG Vector Stage */}
            <svg viewBox="0 0 320 240" className="w-full max-w-[340px] h-52">
              <defs>
                <marker id="arrowB" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#a78bfa" />
                </marker>
                <marker id="arrowV" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#38bdf8" />
                </marker>
                <marker id="arrowF" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#34d399" />
                </marker>
                <marker id="arrowFneg" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#f43f5e" />
                </marker>
              </defs>

              {/* Grid background reference lines */}
              <line x1="30" y1={oy} x2="290" y2={oy} stroke="#272b4b" strokeWidth="1" strokeDasharray="3 3" />
              <line x1={ox} y1="30" x2={ox} y2="210" stroke="#272b4b" strokeWidth="1" strokeDasharray="3 3" />

              {/* Angle arc between B (right) and v */}
              {angleDeg > 0 && angleDeg < 180 && (
                <path
                  d={`M ${ox + 35} ${oy} A 35 35 0 0 0 ${ox + 35 * Math.cos(-thetaRad)} ${oy + 35 * Math.sin(-thetaRad)}`}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                />
              )}
              <text x={ox + 42} y={oy - 12} fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
                θ={angleDeg}°
              </text>

              {/* Vector B (Purple) along +x */}
              <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#a78bfa" strokeWidth="3" markerEnd="url(#arrowB)" />
              <text x={bx + 8} y={by + 4} fill="#a78bfa" fontSize="12" fontFamily="monospace" fontWeight="bold">
                B
              </text>

              {/* Vector v (Sky Blue) */}
              <line x1={ox} y1={oy} x2={vx} y2={vy} stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arrowV)" />
              <text x={vx + 6} y={vy - 6} fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">
                v
              </text>

              {/* Vector F (Emerald for +q, Rose for -q) */}
              {forceMagnitude > 0.001 ? (
                <>
                  <line
                    x1={ox}
                    y1={oy}
                    x2={fx}
                    y2={fy}
                    stroke={chargeSign > 0 ? '#34d399' : '#f43f5e'}
                    strokeWidth="3.5"
                    markerEnd={chargeSign > 0 ? 'url(#arrowF)' : 'url(#arrowFneg)'}
                  />
                  <text
                    x={fx + 8}
                    y={fy + (chargeSign > 0 ? 0 : 12)}
                    fill={chargeSign > 0 ? '#34d399' : '#f43f5e'}
                    fontSize="12"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    F_B {chargeSign < 0 ? '(reversed)' : ''}
                  </text>
                </>
              ) : (
                <text x={ox - 35} y={oy + 25} fill="#94a3b8" fontSize="10" fontFamily="monospace">
                  F_B = 0 (Parallel/Antiparallel)
                </text>
              )}

              {/* Charged Particle at Origin */}
              <circle
                cx={ox}
                cy={oy}
                r="7"
                fill={chargeSign > 0 ? '#f43f5e' : '#06b6d4'}
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <text
                x={ox - 3}
                y={oy + 3.5}
                fill="#ffffff"
                fontSize="9"
                fontFamily="sans-serif"
                fontWeight="bold"
              >
                {chargeSign > 0 ? '+' : '−'}
              </text>
            </svg>

            {/* Right Hand Rule Banner */}
            <div className="w-full mt-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-between text-xs">
              <span className="text-slate-300">
                Orientation: <strong className="text-amber-400 font-mono">{chargeSign > 0 ? 'Right-Hand Rule (v × B)' : 'Opposite to Right-Hand Rule'}</strong>
              </span>
              <span className="text-[11px] font-mono text-emerald-400 font-bold">
                {sinTheta === 0 ? 'Collinear (Zero Force)' : sinTheta === 1 ? 'Maximum Force (Perpendicular)' : 'Oblique Angle'}
              </span>
            </div>
          </div>

          {/* Live Mathematical Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Magnetic Force</span>
              <span className="text-sm sm:text-base font-mono font-bold text-amber-400">
                {forceMagnitude.toFixed(3)} N
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">sin(θ) Factor</span>
              <span className="text-sm sm:text-base font-mono font-bold text-sky-400">
                {sinTheta.toFixed(3)}
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Mechanical Work</span>
              <span className="text-sm sm:text-base font-mono font-bold text-emerald-400">
                0.000 J
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Δ Kinetic Energy</span>
              <span className="text-sm sm:text-base font-mono font-bold text-emerald-400">
                0.000 J
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
