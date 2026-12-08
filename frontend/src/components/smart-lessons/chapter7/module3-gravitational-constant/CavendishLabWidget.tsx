import { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';

export function CavendishLabWidget() {
  const [largeMassM, setLargeMassM] = useState<number>(158); // kg (standard historical Cavendish sphere ~158 kg)
  const [smallMassM, setSmallMassM] = useState<number>(0.73); // kg (small lead ball ~730 g)
  const [distanceD, setDistanceD] = useState<number>(0.23); // meters center-to-center

  const G = 6.674e-11;
  const rodLengthL = 1.8; // meters (Cavendish torsion arm)
  const kappa = 1.0e-7; // N·m/rad (quartz/wire torsion constant)

  // Gravitational force per sphere pair
  const F_sphere = (G * largeMassM * smallMassM) / (distanceD * distanceD);

  // Gravitational couple torque: τ = 2 * F * (L/2) = F * L
  const torqueGrav = F_sphere * rodLengthL;

  // Deflection angle in radians and milliradians: θ = τ / κ
  const thetaRad = torqueGrav / kappa;
  const thetaMrad = thetaRad * 1000;
  const thetaDeg = (thetaRad * 180) / Math.PI;

  // Scale angle visually for clear demonstration (exaggerated for visual observation)
  const visualAngleDeg = Math.min(24, Math.max(2, thetaDeg * 40));

  const width = 560;
  const height = 260;
  const cx = width / 2;
  const cy = height / 2;

  // Visual rod endpoints rotated by visualAngleDeg
  const rad = (visualAngleDeg * Math.PI) / 180;
  const halfRodPix = 100;
  const xLeft = cx - halfRodPix * Math.cos(rad);
  const yLeft = cy - halfRodPix * Math.sin(rad);
  const xRight = cx + halfRodPix * Math.cos(rad);
  const yRight = cy + halfRodPix * Math.sin(rad);

  // Large spheres placed adjacent to small spheres to exert couple torque
  const largeRadiusPix = 24;
  const smallRadiusPix = 9;

  // Positions of large spheres
  const largeLeftX = xLeft - 32;
  const largeLeftY = yLeft + 22;
  const largeRightX = xRight + 32;
  const largeRightY = yRight - 22;

  return (
    <div className="w-full p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-emerald-500/20 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Cavendish Torsion Balance Experiment Simulation
            </h3>
            <p className="text-[11px] text-white/50">
              Measuring the universal constant G by balancing minute gravitational couples against quartz fiber restoring torque
            </p>
          </div>
        </div>

        <button
          onClick={() => { setLargeMassM(158); setSmallMassM(0.73); setDistanceD(0.23); }}
          className="p-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs flex items-center gap-1 cursor-pointer transition-colors"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-[260px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="select-none">
          {/* Central suspension wire and mirror */}
          <line x1={cx} y1={20} x2={cx} y2={cy} stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 2" />
          <polygon points={`${cx - 5},${cy - 8} ${cx + 5},${cy - 8} ${cx + 5},${cy + 8} ${cx - 5},${cy + 8}`} fill="#38bdf8" />
          <text x={cx + 10} y={cy - 2} fill="#38bdf8" fontSize="9" fontFamily="monospace">
            Optical Mirror
          </text>

          {/* Optical laser reflected beam */}
          <line x1={cx} y1={cy} x2={cx + 140} y2={cy - 65} stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x={cx + 145} y={cy - 65} fill="#ef4444" fontSize="9" fontFamily="monospace">
            Deflected Laser Scale (2θ)
          </text>

          {/* Undeflected neutral reference line */}
          <line x1={cx - halfRodPix} y1={cy} x2={cx + halfRodPix} y2={cy} stroke="rgba(255,255,255,0.12)" strokeDasharray="2 2" />

          {/* Torsion Arm Rod */}
          <line x1={xLeft} y1={yLeft} x2={xRight} y2={yRight} stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

          {/* Small spheres on rod ends */}
          <circle cx={xLeft} cy={yLeft} r={smallRadiusPix} fill="#38bdf8" filter="drop-shadow(0 0 6px rgba(56,189,248,0.6))" />
          <text x={xLeft - 18} y={yLeft - 10} fill="#38bdf8" fontSize="9" fontFamily="monospace">
            m ({smallMassM} kg)
          </text>

          <circle cx={xRight} cy={yRight} r={smallRadiusPix} fill="#38bdf8" filter="drop-shadow(0 0 6px rgba(56,189,248,0.6))" />
          <text x={xRight + 6} y={yRight + 16} fill="#38bdf8" fontSize="9" fontFamily="monospace">
            m ({smallMassM} kg)
          </text>

          {/* Large attracting lead spheres */}
          <circle cx={largeLeftX} cy={largeLeftY} r={largeRadiusPix} fill="#475569" stroke="#64748b" strokeWidth="2" />
          <text x={largeLeftX - 35} y={largeLeftY + 36} fill="#94a3b8" fontSize="9" fontFamily="monospace">
            M ({largeMassM} kg)
          </text>

          <circle cx={largeRightX} cy={largeRightY} r={largeRadiusPix} fill="#475569" stroke="#64748b" strokeWidth="2" />
          <text x={largeRightX - 15} y={largeRightY - 30} fill="#94a3b8" fontSize="9" fontFamily="monospace">
            M ({largeMassM} kg)
          </text>

          {/* Attraction force arrows */}
          <line x1={xLeft} y1={yLeft} x2={xLeft - 16} y2={yLeft + 11} stroke="#fbbf24" strokeWidth="2" />
          <line x1={xRight} y1={yRight} x2={xRight + 16} y2={yRight - 11} stroke="#fbbf24" strokeWidth="2" />

          {/* Deflection Angle Arc */}
          <path
            d={`M ${cx + 50} ${cy} A 50 50 0 0 1 ${cx + 50 * Math.cos(rad)} ${cy + 50 * Math.sin(rad)}`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="1.5"
          />
          <text x={cx + 56} y={cy + 14} fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
            θ
          </text>
        </svg>

        {/* Telemetry Panel */}
        <div className="absolute top-2.5 left-2.5 p-2 rounded-lg bg-[#080C1F]/90 backdrop-blur border border-white/10 text-[10px] font-mono text-white/80 space-y-0.5">
          <div className="text-emerald-400 font-bold">Cavendish Measurement</div>
          <div>Force per pair F = <span className="text-white font-bold">{F_sphere.toExponential(3)} N</span></div>
          <div>Deflection θ = <span className="text-amber-400 font-bold">{thetaMrad.toFixed(3)} mrad</span></div>
          <div>Angle in deg = <span className="text-cyan-400 font-bold">{thetaDeg.toFixed(4)}°</span></div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Large Sphere Mass M:</span>
            <span className="text-emerald-400 font-bold">{largeMassM} kg</span>
          </div>
          <input
            type="range"
            min="50"
            max="300"
            step="10"
            value={largeMassM}
            onChange={(e) => setLargeMassM(parseFloat(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Small Sphere Mass m:</span>
            <span className="text-cyan-400 font-bold">{smallMassM.toFixed(2)} kg</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="2.0"
            step="0.05"
            value={smallMassM}
            onChange={(e) => setSmallMassM(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Distance d:</span>
            <span className="text-amber-400 font-bold">{distanceD.toFixed(2)} m</span>
          </div>
          <input
            type="range"
            min="0.10"
            max="0.45"
            step="0.01"
            value={distanceD}
            onChange={(e) => setDistanceD(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Torsion Formula Equilibrium Box */}
      <div className="p-3 rounded-xl bg-emerald-500/[0.04] border border-emerald-500/20 text-xs font-mono text-emerald-200/90 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <span>Torsion Equilibrium: τ_grav = τ_restoring ⟹ F · L = κ · θ ⟹ G = (κ · θ · d²) / (M · m · L)</span>
        <span className="text-amber-400 font-bold shrink-0">G = 6.674 × 10⁻¹¹ N·m²/kg² ✓</span>
      </div>
    </div>
  );
}
