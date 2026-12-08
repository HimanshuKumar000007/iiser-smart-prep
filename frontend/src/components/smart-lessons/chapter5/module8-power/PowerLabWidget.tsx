import { useState } from 'react';
import { Gauge, Zap, TrendingUp, Cpu } from 'lucide-react';

export function PowerLabWidget() {
  const [mass, setMass] = useState<number>(1200); // kg (elevator or car)
  const [speed, setSpeed] = useState<number>(15.0); // m/s (1 to 30)
  const [inclineDeg, setInclineDeg] = useState<number>(10.0); // degrees (0 = flat, 90 = vertical lift)
  const [frictionDrag, setFrictionDrag] = useState<number>(400); // N
  const [efficiency, setEfficiency] = useState<number>(80); // percent (40 to 95)

  const g = 9.8; // m/s²
  const thetaRad = (inclineDeg * Math.PI) / 180;

  // Total resisting force F_res = mg sin(theta) + frictionDrag
  const F_gravity_parallel = mass * g * Math.sin(thetaRad);
  const totalResistingForce = F_gravity_parallel + frictionDrag;

  // Instantaneous useful mechanical power P_useful = F_res * v
  const P_useful_watts = totalResistingForce * speed; // Watts
  const P_useful_kW = P_useful_watts / 1000;
  const P_useful_hp = P_useful_watts / 746;

  // Electrical input power required = P_useful / (efficiency / 100)
  const P_input_watts = P_useful_watts / (efficiency / 100);
  const P_input_kW = P_input_watts / 1000;

  // 1-hour energy consumption in kWh
  const energyConsumed_1hr_kWh = P_input_kW * 1.0;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400">
            Interactive Vehicle & Hoist Simulator
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Instantaneous Power Lab: P = F · v
          </h3>
          <p className="text-xs text-white/60 font-heading">
            Calculate the mechanical power output and electrical input required to sustain motion at steady velocity against gravity and resistive drag.
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-black/40 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold flex items-center gap-1.5 shrink-0">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>1 hp = 746 Watts</span>
        </div>
      </div>

      {/* Visual Power Gauge Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* Useful Output Power */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-950/30 to-black/60 border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[10px] font-mono text-cyan-300 font-bold uppercase tracking-wider block">
            Useful Mechanical Output (P_out)
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
            {P_useful_kW.toFixed(2)} <span className="text-sm text-cyan-300">kW</span>
          </div>
          <p className="text-xs font-mono text-cyan-200/80">
            = {P_useful_hp.toFixed(1)} Horsepower (hp)
          </p>
          <div className="text-[10px] font-mono text-white/50 pt-1 border-t border-white/5">
            P = F_res · v = ({totalResistingForce.toFixed(0)} N) × ({speed.toFixed(1)} m/s)
          </div>
        </div>

        {/* Input Electrical Power */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/30 to-black/60 border border-amber-500/30 space-y-2 text-center">
          <span className="text-[10px] font-mono text-amber-300 font-bold uppercase tracking-wider block">
            Electrical / Fuel Input (P_in)
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
            {P_input_kW.toFixed(2)} <span className="text-sm text-amber-300">kW</span>
          </div>
          <p className="text-xs font-mono text-amber-200/80">
            At {efficiency}% mechanical efficiency
          </p>
          <div className="text-[10px] font-mono text-white/50 pt-1 border-t border-white/5">
            Waste Heat Dissipation: {(P_input_kW - P_useful_kW).toFixed(2)} kW
          </div>
        </div>

        {/* Energy Consumption per Hour */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-purple-950/30 to-black/60 border border-purple-500/30 space-y-2 text-center">
          <span className="text-[10px] font-mono text-purple-300 font-bold uppercase tracking-wider block">
            1-Hour Energy Consumption
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
            {energyConsumed_1hr_kWh.toFixed(2)} <span className="text-sm text-purple-300">kWh</span>
          </div>
          <p className="text-xs font-mono text-purple-200/80">
            = {(energyConsumed_1hr_kWh * 3.6).toFixed(1)} Megajoules (MJ)
          </p>
          <div className="text-[10px] font-mono text-white/50 pt-1 border-t border-white/5">
            1 kWh = 3.6 × 10⁶ Joules
          </div>
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {/* Mass */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Mass (M):</span>
            <span className="text-amber-300 font-bold">{mass} kg</span>
          </div>
          <input
            type="range"
            min="500"
            max="3000"
            step="100"
            value={mass}
            onChange={(e) => setMass(parseInt(e.target.value, 10))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        {/* Velocity */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Speed (v):</span>
            <span className="text-cyan-300 font-bold">{speed.toFixed(1)} m/s</span>
          </div>
          <input
            type="range"
            min="2.0"
            max="35.0"
            step="1.0"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <span className="text-[10px] text-white/40 block text-right">{(speed * 3.6).toFixed(0)} km/h</span>
        </div>

        {/* Incline Angle */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Slope (θ):</span>
            <span className="text-purple-300 font-bold">{inclineDeg.toFixed(0)}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="90"
            step="5"
            value={inclineDeg}
            onChange={(e) => setInclineDeg(parseFloat(e.target.value))}
            className="w-full accent-purple-400 cursor-pointer"
          />
          <span className="text-[10px] text-white/40 block text-right">{inclineDeg === 90 ? 'Vertical Lift' : inclineDeg === 0 ? 'Flat Road' : 'Incline'}</span>
        </div>

        {/* Drag Force */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Friction & Drag:</span>
            <span className="text-rose-300 font-bold">{frictionDrag} N</span>
          </div>
          <input
            type="range"
            min="100"
            max="1500"
            step="50"
            value={frictionDrag}
            onChange={(e) => setFrictionDrag(parseInt(e.target.value, 10))}
            className="w-full accent-rose-400 cursor-pointer"
          />
        </div>

        {/* Efficiency */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Efficiency (η):</span>
            <span className="text-emerald-300 font-bold">{efficiency}%</span>
          </div>
          <input
            type="range"
            min="40"
            max="95"
            step="5"
            value={efficiency}
            onChange={(e) => setEfficiency(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Force Breakdown Details */}
      <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-white/70">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span>Gravity Component mg sin(θ): <strong>{F_gravity_parallel.toFixed(0)} N</strong></span>
          <span className="text-white/40">•</span>
          <span>Friction Drag: <strong>{frictionDrag} N</strong></span>
        </div>
        <div className="text-amber-300 font-bold">
          Total Thrust Needed: {totalResistingForce.toFixed(0)} N
        </div>
      </div>
    </div>
  );
}
