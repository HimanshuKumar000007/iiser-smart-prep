import { useState } from 'react';
import { RotateCcw, Compass, Flame, Play, ArrowRight, ShieldCheck } from 'lucide-react';
import { InlineMath } from '../MathView';

type GasCategory = 'monatomic' | 'diatomic' | 'polyatomic';

export function CpCvHeatingLab() {
  const [gasType, setGasType] = useState<GasCategory>('diatomic');
  const [heatInputJ, setHeatInputJ] = useState<number>(200); // Joules supplied
  const [moles, setMoles] = useState<number>(1.0);

  const R = 8.31446;

  // Degrees of freedom & Heat capacities
  const f = gasType === 'monatomic' ? 3 : gasType === 'diatomic' ? 5 : 6;
  const cv = (f / 2) * R;
  const cp = cv + R;
  const gamma = cp / cv;

  // Constant Volume calculations:
  // Q = ΔU_v + W_v (W_v = 0)
  const workV = 0;
  const deltaU_v = heatInputJ;
  const deltaT_v = heatInputJ / (moles * cv);

  // Constant Pressure calculations:
  // Q = ΔU_p + W_p where ΔT_p = Q / (n Cp)
  const deltaT_p = heatInputJ / (moles * cp);
  const deltaU_p = moles * cv * deltaT_p;
  const workP = moles * R * deltaT_p;

  const handleReset = () => {
    setGasType('diatomic');
    setHeatInputJ(200);
    setMoles(1.0);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              C_p vs C_v Dual-Chamber Heating Simulator
            </h4>
            <p className="text-[11.5px] text-white/50">
              Supply identical heat <InlineMath math="Q" /> to rigid vessel (<InlineMath math="V = \text{const}" />) vs movable piston (<InlineMath math="P = \text{const}" />)
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition cursor-pointer self-start sm:self-auto"
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Gas Type Selection */}
      <div className="space-y-1">
        <label className="text-[11px] font-mono text-white/60 uppercase tracking-wider block">
          Working Gas Type
        </label>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setGasType('monatomic')}
            className={`py-1.5 rounded-xl text-xs font-bold transition flex items-center justify-center border cursor-pointer ${
              gasType === 'monatomic'
                ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 shadow-sm'
                : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
            }`}
          >
            <span>Monatomic (γ = 1.67)</span>
          </button>
          <button
            onClick={() => setGasType('diatomic')}
            className={`py-1.5 rounded-xl text-xs font-bold transition flex items-center justify-center border cursor-pointer ${
              gasType === 'diatomic'
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm'
                : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
            }`}
          >
            <span>Diatomic (γ = 1.40)</span>
          </button>
          <button
            onClick={() => setGasType('polyatomic')}
            className={`py-1.5 rounded-xl text-xs font-bold transition flex items-center justify-center border cursor-pointer ${
              gasType === 'polyatomic'
                ? 'bg-purple-500/20 text-purple-300 border-purple-500/40 shadow-sm'
                : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
            }`}
          >
            <span>Polyatomic (γ = 1.33)</span>
          </button>
        </div>
      </div>

      {/* Heat Slider */}
      <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-white/60 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-400" /> Heat Input (Q):
          </span>
          <span className="text-amber-400 font-bold">{heatInputJ} Joules</span>
        </div>
        <input
          type="range"
          min={50}
          max={600}
          step={25}
          value={heatInputJ}
          onChange={(e) => setHeatInputJ(Number(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-white/40 font-mono">
          <span>50 J</span>
          <span>300 J</span>
          <span>600 J</span>
        </div>
      </div>

      {/* Side-by-Side Dual Chamber Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
        {/* Left: Constant Volume Chamber */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/30 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-bold text-cyan-400 font-mono text-sm">
              Chamber A: Constant Volume (V = const)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">
              Rigid Vessel
            </span>
          </div>

          {/* Temperature Rise */}
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
            <span className="text-white/50 text-[11px] block">Temperature Rise (ΔT_v = Q / nCv):</span>
            <span className="text-xl font-bold font-mono text-emerald-400 block">
              +{deltaT_v.toFixed(2)} K
            </span>
            <p className="text-[10.5px] text-white/50">Rapid heating: 100% of heat goes into internal energy!</p>
          </div>

          {/* First Law Accounting */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono text-white/70">
              <span>ΔU = {deltaU_v.toFixed(1)} J (100%)</span>
              <span>W = 0.0 J (0%)</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden flex">
              <div className="bg-emerald-500 h-full w-full" />
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-cyan-500/10 text-[11px] text-cyan-200/90 leading-relaxed">
            Because walls are rigid, the gas performs <strong>zero mechanical work</strong> (<InlineMath math="W = 0" />). Every microjoule directly elevates atomic kinetic agitation.
          </div>
        </div>

        {/* Right: Constant Pressure Chamber */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/30 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-bold text-amber-400 font-mono text-sm">
              Chamber B: Constant Pressure (P = const)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-mono">
              Movable Piston
            </span>
          </div>

          {/* Temperature Rise */}
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
            <span className="text-white/50 text-[11px] block">Temperature Rise (ΔT_p = Q / nCp):</span>
            <span className="text-xl font-bold font-mono text-amber-300 block">
              +{deltaT_p.toFixed(2)} K
            </span>
            <p className="text-[10.5px] text-white/50">
              Slower heating: <InlineMath math="\Delta T_p = \Delta T_v / \gamma" /> (only {(100 / gamma).toFixed(1)}% of Chamber A)
            </p>
          </div>

          {/* First Law Accounting */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono text-white/70">
              <span>ΔU = {deltaU_p.toFixed(1)} J ({((deltaU_p / heatInputJ) * 100).toFixed(1)}%)</span>
              <span>W = {workP.toFixed(1)} J ({((workP / heatInputJ) * 100).toFixed(1)}%)</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden flex">
              <div
                className="bg-emerald-500 h-full transition-all duration-300"
                style={{ width: `${(deltaU_p / heatInputJ) * 100}%` }}
              />
              <div
                className="bg-amber-500 h-full transition-all duration-300"
                style={{ width: `${(workP / heatInputJ) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-amber-500/10 text-[11px] text-amber-200/90 leading-relaxed">
            The expanding gas pushes the piston upward, performing <InlineMath math="W = P\Delta V = nR\Delta T" /> on the environment. The extra energy demanded is <InlineMath math="C_p - C_v = R" />!
          </div>
        </div>
      </div>
    </div>
  );
}
