import { useState, useMemo } from 'react';
import { Play, RotateCcw, Zap, TrendingUp, Gauge } from 'lucide-react';

export function VariableWorkEnergyLabWidget() {
  const [mass, setMass] = useState<number>(1.5); // kg
  const [initialSpeed, setInitialSpeed] = useState<number>(2.0); // m/s
  const [alpha, setAlpha] = useState<number>(3.0); // N/m (F(x) = alpha * x)
  const [currentX, setCurrentX] = useState<number>(4.0); // m (0 to 6)
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // Initial kinetic energy
  const Ki = 0.5 * mass * initialSpeed * initialSpeed;

  // Work done by F(x) = alpha * x from 0 to currentX:
  // W(x) = \int_0^x alpha * x' dx' = 0.5 * alpha * x^2
  const W_accumulated = 0.5 * alpha * currentX * currentX;
  const Kf = Ki + W_accumulated;
  const currentSpeed = Math.sqrt((2 * Kf) / mass);

  const handleStartSim = () => {
    setIsSimulating(true);
    setCurrentX(0);
    let x = 0;
    const interval = setInterval(() => {
      x += 0.15;
      if (x >= 6.0) {
        setCurrentX(6.0);
        setIsSimulating(false);
        clearInterval(interval);
      } else {
        setCurrentX(x);
      }
    }, 40);
  };

  const handleReset = () => {
    setIsSimulating(false);
    setCurrentX(0);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400">
            Calculus Dynamic Lab
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Variable Force Work Accumulation: F(x) = {alpha}x
          </h3>
          <p className="text-xs text-white/60 font-heading">
            Verify differential energy conversion dW = F dx = d(½mv²) along the spatial trajectory.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleStartSim}
            disabled={isSimulating}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-bold font-heading flex items-center gap-1.5 shadow-lg shadow-amber-500/20 disabled:opacity-50 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isSimulating ? 'Accumulating...' : 'Run Acceleration'}</span>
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

      {/* Visual Progress Monitor */}
      <div className="relative w-full h-44 rounded-xl bg-[#030612] border border-white/10 overflow-hidden p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] font-mono text-white/60 z-10">
          <span>Position x = 0.0 m</span>
          <span className="text-amber-400 font-bold">
            Current x = {currentX.toFixed(2)} m
          </span>
          <span>x = 6.0 m</span>
        </div>

        {/* Visual Force Intensity Gradient & Cart */}
        <div className="relative w-full h-16 flex items-center">
          {/* Surface showing increasing force intensity */}
          <div className="absolute inset-x-0 bottom-2 h-1.5 bg-gradient-to-r from-white/10 via-amber-500/40 to-emerald-500/60 rounded-full" />

          {/* Cart with dynamic force vector arrow */}
          <div
            className="absolute bottom-3.5 transition-all duration-75 flex flex-col items-center"
            style={{
              left: `calc(${(currentX / 6.0) * 85}% + 10px)`
            }}
          >
            <div className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-black/90 border border-emerald-400/50 text-emerald-300 mb-1">
              v(x) = {currentSpeed.toFixed(2)} m/s
            </div>

            <div className="w-12 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 border border-amber-300 shadow-lg shadow-amber-500/30 flex items-center justify-center font-mono font-bold text-xs text-black">
              {mass} kg
            </div>

            <div className="w-10 flex justify-between px-0.5 -mt-1">
              <div className="w-2.5 h-2.5 rounded-full bg-white/60 border border-black" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/60 border border-black" />
            </div>
          </div>
        </div>

        {/* Live Calculus Readouts */}
        <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono pt-1 border-t border-white/5">
          <div className="p-1 rounded bg-white/[0.02]">
            <span className="text-[9px] text-white/50 block">Instant F(x)</span>
            <span className="text-amber-300 font-bold">{(alpha * currentX).toFixed(1)} N</span>
          </div>
          <div className="p-1 rounded bg-white/[0.02]">
            <span className="text-[9px] text-white/50 block">Integral W(x)</span>
            <span className="text-cyan-300 font-bold">{W_accumulated.toFixed(1)} J</span>
          </div>
          <div className="p-1 rounded bg-white/[0.02]">
            <span className="text-[9px] text-white/50 block">Total K(x)</span>
            <span className="text-emerald-300 font-bold">{Kf.toFixed(1)} J</span>
          </div>
          <div className="p-1 rounded bg-white/[0.02]">
            <span className="text-[9px] text-white/50 block">Current Speed</span>
            <span className="text-purple-300 font-bold">{currentSpeed.toFixed(2)} m/s</span>
          </div>
        </div>
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Mass */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Mass (m):</span>
            <span className="text-amber-300 font-bold">{mass.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="5.0"
            step="0.5"
            value={mass}
            onChange={(e) => setMass(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        {/* Initial Speed */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Initial Speed (u):</span>
            <span className="text-cyan-300 font-bold">{initialSpeed.toFixed(1)} m/s</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="8.0"
            step="0.5"
            value={initialSpeed}
            onChange={(e) => setInitialSpeed(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Force Constant alpha */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Slope α in F=αx:</span>
            <span className="text-amber-300 font-bold">{alpha.toFixed(1)} N/m</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="10.0"
            step="0.5"
            value={alpha}
            onChange={(e) => setAlpha(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        {/* Position x */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Position (x):</span>
            <span className="text-emerald-300 font-bold">{currentX.toFixed(2)} m</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="6.0"
            step="0.1"
            value={currentX}
            onChange={(e) => setCurrentX(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Calculus Formula Verification */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-amber-500/10 to-transparent border border-emerald-500/30 font-mono text-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-emerald-300 font-bold">Calculus Proof Verification:</span>
          <span className="text-amber-300 font-bold">W = ½ α x² = ½ ({alpha})({currentX.toFixed(2)})² = {W_accumulated.toFixed(2)} J</span>
        </div>
        <p className="text-[11px] text-white/70 font-heading">
          v(x) = √[ u² + (2 W / m) ] = √[ ({initialSpeed})² + (2 × {W_accumulated.toFixed(2)} / {mass}) ] = <strong>{currentSpeed.toFixed(2)} m/s</strong>.
          Every infinitesimal increment dW = F(x) dx directly equals dK = mv dv.
        </p>
      </div>
    </div>
  );
}
