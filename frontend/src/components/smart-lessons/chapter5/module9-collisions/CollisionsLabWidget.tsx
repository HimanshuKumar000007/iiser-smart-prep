import { useState, useEffect } from 'react';
import { Play, RotateCcw, Zap, ShieldCheck, Scale } from 'lucide-react';

export function CollisionsLabWidget() {
  const [m1, setM1] = useState<number>(2.0); // kg
  const [m2, setM2] = useState<number>(2.0); // kg
  const [u1, setU1] = useState<number>(5.0); // m/s
  const [u2, setU2] = useState<number>(-3.0); // m/s
  const [eCoeff, setECoeff] = useState<number>(1.0); // coefficient of restitution (0 to 1)

  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [animTime, setAnimTime] = useState<number>(0); // 0 (start) to 1 (post-collision)

  // Collision Kinematics
  // Momentum conservation: m1*u1 + m2*u2 = m1*v1 + m2*v2
  // Restitution equation: v2 - v1 = e * (u1 - u2)
  // v1 = [ (m1 - e*m2)*u1 + (1 + e)*m2*u2 ] / (m1 + m2)
  // v2 = [ (1 + e)*m1*u1 + (m2 - e*m1)*u2 ] / (m1 + m2)
  const totalMass = m1 + m2;
  const v1 = ((m1 - eCoeff * m2) * u1 + (1 + eCoeff) * m2 * u2) / totalMass;
  const v2 = ((1 + eCoeff) * m1 * u1 + (m2 - eCoeff * m1) * u2) / totalMass;

  // Energetics
  const P_initial = m1 * u1 + m2 * u2;
  const P_final = m1 * v1 + m2 * v2;
  const Ki = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
  const Kf = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const deltaK_loss = Math.max(0, Ki - Kf);
  const percentLoss = Ki > 0 ? (deltaK_loss / Ki) * 100 : 0;

  // Animation controller: collision occurs at animTime = 0.5
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulating) {
      interval = setInterval(() => {
        setAnimTime((t) => {
          if (t >= 1.0) {
            setIsSimulating(false);
            return 1.0;
          }
          return t + 0.02;
        });
      }, 35);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  const handleStart = () => {
    setAnimTime(0);
    setIsSimulating(true);
  };

  const handleReset = () => {
    setIsSimulating(false);
    setAnimTime(0);
  };

  // Positions on SVG canvas (width 400, track center x = 200)
  // Carts meet at center x = 200 at animTime = 0.5
  let cart1X = 0;
  let cart2X = 0;

  if (animTime <= 0.5) {
    // Before collision: moves from initial position toward center
    const progress = animTime / 0.5; // 0 to 1
    cart1X = 60 + progress * (180 - 60);
    cart2X = 340 - progress * (340 - 220);
  } else {
    // After collision: moves outward according to velocities v1 and v2
    const progress = (animTime - 0.5) / 0.5; // 0 to 1
    // scale motion by velocities
    cart1X = 180 + progress * v1 * 16;
    cart2X = 220 + progress * v2 * 16;
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400">
            Interactive Collisions Laboratory
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            1-Dimensional Collision Simulator: Restitution e ∈ [0, 1]
          </h3>
          <p className="text-xs text-white/60 font-heading">
            Witness strict momentum conservation alongside elastic vs inelastic kinetic energy transformation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleStart}
            disabled={isSimulating}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-bold font-heading flex items-center gap-1.5 shadow-lg shadow-amber-500/20 disabled:opacity-50 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isSimulating ? 'Colliding...' : 'Trigger Collision'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs transition-colors cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Visual Canvas Track */}
      <div className="relative w-full h-48 rounded-xl bg-[#030612] border border-white/10 overflow-hidden p-3 flex flex-col justify-between">
        <svg viewBox="0 0 400 160" className="w-full h-full">
          {/* Track Surface */}
          <line x1="20" y1="120" x2="380" y2="120" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <line x1="200" y1="115" x2="200" y2="125" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="200" y="140" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace" textAnchor="middle">Impact Zone</text>

          {/* Cart 1 (Cyan) */}
          <g transform={`translate(${cart1X - 25}, 80)`}>
            <rect x="0" y="0" width="50" height="35" rx="4" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="25" y="18" fill="#ffffff" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              m₁={m1}kg
            </text>
            <text x="25" y="29" fill="#7dd3fc" fontSize="8" fontFamily="monospace" textAnchor="middle">
              {animTime < 0.5 ? `u₁=${u1}m/s` : `v₁=${v1.toFixed(1)}m/s`}
            </text>
            {/* Wheels */}
            <circle cx="12" cy="38" r="4" fill="#ffffff" />
            <circle cx="38" cy="38" r="4" fill="#ffffff" />
          </g>

          {/* Cart 2 (Purple) */}
          <g transform={`translate(${cart2X - 25}, 80)`}>
            <rect x="0" y="0" width="50" height="35" rx="4" fill="#7e22ce" stroke="#c084fc" strokeWidth="1.5" />
            <text x="25" y="18" fill="#ffffff" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              m₂={m2}kg
            </text>
            <text x="25" y="29" fill="#e9d5ff" fontSize="8" fontFamily="monospace" textAnchor="middle">
              {animTime < 0.5 ? `u₂=${u2}m/s` : `v₂=${v2.toFixed(1)}m/s`}
            </text>
            {/* Wheels */}
            <circle cx="12" cy="38" r="4" fill="#ffffff" />
            <circle cx="38" cy="38" r="4" fill="#ffffff" />
          </g>
        </svg>

        {/* Live Status Banner */}
        <div className="flex items-center justify-between text-[11px] font-mono px-2 py-1 bg-black/60 rounded-lg border border-white/5">
          <span className="text-white/60">
            {animTime < 0.5 ? 'Phase: Approaching Impact' : 'Phase: Post-Collision Separation'}
          </span>
          <span className={`font-bold ${eCoeff === 1.0 ? 'text-emerald-300' : eCoeff === 0 ? 'text-rose-300' : 'text-amber-300'}`}>
            {eCoeff === 1.0 ? 'Perfect Elastic (e = 1.0)' : eCoeff === 0 ? 'Perfect Inelastic (e = 0.0)' : `Inelastic (e = ${eCoeff.toFixed(2)})`}
          </span>
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {/* Mass 1 */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Mass 1 (m₁):</span>
            <span className="text-cyan-300 font-bold">{m1.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="6.0"
            step="0.5"
            value={m1}
            onChange={(e) => setM1(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Mass 2 */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Mass 2 (m₂):</span>
            <span className="text-purple-300 font-bold">{m2.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="6.0"
            step="0.5"
            value={m2}
            onChange={(e) => setM2(parseFloat(e.target.value))}
            className="w-full accent-purple-400 cursor-pointer"
          />
        </div>

        {/* Speed 1 */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Velocity 1 (u₁):</span>
            <span className="text-cyan-300 font-bold">+{u1.toFixed(1)} m/s</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="10.0"
            step="0.5"
            value={u1}
            onChange={(e) => setU1(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Speed 2 */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Velocity 2 (u₂):</span>
            <span className="text-purple-300 font-bold">{u2.toFixed(1)} m/s</span>
          </div>
          <input
            type="range"
            min="-10.0"
            max="0.0"
            step="0.5"
            value={u2}
            onChange={(e) => setU2(parseFloat(e.target.value))}
            className="w-full accent-purple-400 cursor-pointer"
          />
        </div>

        {/* Coefficient of Restitution */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Restitution (e):</span>
            <span className="text-amber-300 font-bold">{eCoeff.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="1.0"
            step="0.05"
            value={eCoeff}
            onChange={(e) => setECoeff(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Before / After Comparison Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs text-center">
        {/* Momentum Check */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-emerald-500/30 space-y-1">
          <span className="text-emerald-300 font-bold flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Total Momentum P_sys</span>
          </span>
          <div className="text-white font-bold text-sm">
            {P_initial.toFixed(2)} kg·m/s
          </div>
          <p className="text-[10px] text-emerald-200/80">
            P_initial = P_final (100% Conserved)
          </p>
        </div>

        {/* Kinetic Energy Change */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-amber-500/30 space-y-1">
          <span className="text-amber-300 font-bold block">System Kinetic Energy</span>
          <div className="text-white font-bold text-sm">
            {Ki.toFixed(1)} J → {Kf.toFixed(1)} J
          </div>
          <p className="text-[10px] text-amber-200/80">
            {eCoeff === 1.0 ? 'K is Conserved (ΔK = 0)' : `Energy Loss: -${deltaK_loss.toFixed(1)} J (${percentLoss.toFixed(1)}%)`}
          </p>
        </div>

        {/* Post-Collision Velocities */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-cyan-500/30 space-y-1">
          <span className="text-cyan-300 font-bold block">Final Velocities</span>
          <div className="text-white font-bold text-sm">
            v₁ = {v1.toFixed(2)} m/s, &nbsp; v₂ = {v2.toFixed(2)} m/s
          </div>
          <p className="text-[10px] text-cyan-200/80">
            Separation speed = {(v2 - v1).toFixed(2)} m/s
          </p>
        </div>
      </div>
    </div>
  );
}
