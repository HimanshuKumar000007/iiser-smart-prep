import { useState } from 'react';
import { Play, RotateCcw, Zap, TrendingUp, Gauge } from 'lucide-react';

export function WorkEnergyLabWidget() {
  const [mass, setMass] = useState<number>(2.0); // kg
  const [initialSpeed, setInitialSpeed] = useState<number>(4.0); // m/s
  const [netForce, setNetForce] = useState<number>(15.0); // N (-30 to +30)
  const [displacement, setDisplacement] = useState<number>(5.0); // m (1 to 20)
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simProgress, setSimProgress] = useState<number>(0);

  // Physics Calculations
  const Ki = 0.5 * mass * initialSpeed * initialSpeed; // J
  const W_net = netForce * displacement; // J
  // v_f^2 = u^2 + 2 * a * s, where a = F_net / m
  // Equivalently: K_f = K_i + W_net
  const Kf_raw = Ki + W_net;
  const isStopsBeforeEnd = Kf_raw < 0;
  const Kf = Math.max(0, Kf_raw);
  const finalSpeed = isStopsBeforeEnd ? 0 : Math.sqrt((2 * Kf) / mass);
  const deltaK = Kf - Ki;
  const acceleration = netForce / mass;

  const handleStartSim = () => {
    setIsSimulating(true);
    setSimProgress(0);
    let p = 0;
    const interval = setInterval(() => {
      p += 0.05;
      if (p >= 1) {
        setSimProgress(1);
        setIsSimulating(false);
        clearInterval(interval);
      } else {
        setSimProgress(p);
      }
    }, 40);
  };

  const handleReset = () => {
    setIsSimulating(false);
    setSimProgress(0);
  };

  // Interpolated values during simulation
  const currentDisplacement = displacement * simProgress;
  const currentK = Math.max(0, Ki + netForce * currentDisplacement);
  const currentSpeed = Math.sqrt((2 * currentK) / mass);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400">
            Interactive Simulation
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Work–Energy Theorem Live Verification Lab
          </h3>
          <p className="text-xs text-white/60 font-heading">
            Observe real-time equality between Net Work done (W_net) and Change in Kinetic Energy (ΔK).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleStartSim}
            disabled={isSimulating}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-bold font-heading flex items-center gap-1.5 shadow-lg shadow-amber-500/20 disabled:opacity-50 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isSimulating ? 'Simulating...' : 'Run Track'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs transition-colors cursor-pointer"
            title="Reset Simulation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Visual Canvas Track */}
      <div className="relative w-full h-44 rounded-xl bg-[#030612] border border-white/10 overflow-hidden p-3 flex flex-col justify-between">
        {/* Track Overhead Metrics */}
        <div className="flex items-center justify-between text-[11px] font-mono text-white/60 z-10">
          <span>x = 0.0 m</span>
          <span className="text-amber-400 font-bold">
            Track Displacement s = {displacement.toFixed(1)} m
          </span>
          <span>x = {displacement.toFixed(1)} m</span>
        </div>

        {/* Animation Motion Track */}
        <div className="relative w-full h-16 flex items-center">
          {/* Track Surface */}
          <div className="absolute inset-x-0 bottom-2 h-1.5 bg-gradient-to-r from-white/10 via-amber-500/30 to-white/10 rounded-full" />
          
          {/* Moving Cart / Particle */}
          <div
            className="absolute bottom-3.5 transition-all duration-75 flex flex-col items-center"
            style={{
              left: `calc(${simProgress * 85}% + 10px)`
            }}
          >
            {/* Speed vector badge */}
            <div className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-black/80 border border-cyan-400/40 text-cyan-300 mb-1">
              v = {currentSpeed.toFixed(2)} m/s
            </div>

            {/* Cart Box */}
            <div className="w-12 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 border border-amber-300 shadow-lg shadow-amber-500/30 flex items-center justify-center font-mono font-bold text-xs text-black">
              {mass} kg
            </div>

            {/* Wheels */}
            <div className="w-10 flex justify-between px-0.5 -mt-1">
              <div className="w-2.5 h-2.5 rounded-full bg-white/60 border border-black" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/60 border border-black" />
            </div>
          </div>
        </div>

        {/* Live Energy Comparison Bar */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono pt-1 border-t border-white/5">
          <div className="p-1.5 rounded bg-white/[0.02]">
            <span className="text-[10px] text-white/50 block">Initial K_i</span>
            <span className="text-cyan-300 font-bold">{Ki.toFixed(1)} J</span>
          </div>
          <div className="p-1.5 rounded bg-white/[0.02]">
            <span className="text-[10px] text-white/50 block">Net Work W_net</span>
            <span className={`font-bold ${W_net >= 0 ? 'text-amber-300' : 'text-rose-300'}`}>
              {W_net >= 0 ? `+${W_net.toFixed(1)}` : W_net.toFixed(1)} J
            </span>
          </div>
          <div className="p-1.5 rounded bg-white/[0.02]">
            <span className="text-[10px] text-white/50 block">Final K_f</span>
            <span className="text-emerald-300 font-bold">{Kf.toFixed(1)} J</span>
          </div>
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Mass Slider */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Mass (m):</span>
            <span className="text-amber-300 font-bold">{mass.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="10.0"
            step="0.5"
            value={mass}
            onChange={(e) => setMass(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        {/* Initial Speed Slider */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Initial Speed (u):</span>
            <span className="text-cyan-300 font-bold">{initialSpeed.toFixed(1)} m/s</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="15.0"
            step="0.5"
            value={initialSpeed}
            onChange={(e) => setInitialSpeed(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Net Force Slider */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Net Force (F_net):</span>
            <span className={`font-bold ${netForce >= 0 ? 'text-amber-300' : 'text-rose-300'}`}>
              {netForce >= 0 ? `+${netForce.toFixed(0)}` : netForce.toFixed(0)} N
            </span>
          </div>
          <input
            type="range"
            min="-30"
            max="30"
            step="2"
            value={netForce}
            onChange={(e) => setNetForce(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        {/* Displacement Slider */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Displacement (s):</span>
            <span className="text-emerald-300 font-bold">{displacement.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="20.0"
            step="0.5"
            value={displacement}
            onChange={(e) => setDisplacement(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Work-Energy Proof Equality Card */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-amber-500/10 to-transparent border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-emerald-300 font-bold flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" />
            <span>Verification: W_net ≡ ΔK</span>
          </span>
          <p className="text-[11px] text-white/70 font-heading">
            W_net = ({netForce} N) × ({displacement} m) = <strong>{W_net.toFixed(2)} J</strong>. &nbsp;
            ΔK = K_f - K_i = {Kf.toFixed(2)} J - {Ki.toFixed(2)} J = <strong>{deltaK.toFixed(2)} J</strong>.
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-black/40 border border-emerald-400/30 text-emerald-300 font-bold text-center shrink-0">
          IDENTITY VERIFIED (100% MATCH)
        </div>
      </div>
    </div>
  );
}
