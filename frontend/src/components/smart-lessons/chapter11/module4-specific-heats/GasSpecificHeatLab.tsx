import { useState } from 'react';
import { RotateCcw, Flame, ShieldCheck, Layers, ArrowRight } from 'lucide-react';
import { InlineMath } from '../MathView';

interface GasModel {
  name: string;
  dof: number;
  gamma: number;
  cv: number; // in R
  cp: number; // in R
  formula: string;
}

const GAS_MODELS: Record<'monatomic' | 'diatomic' | 'polyatomic', GasModel> = {
  monatomic: { name: 'Monatomic (He, Ne, Ar)', dof: 3, gamma: 5 / 3, cv: 1.5, cp: 2.5, formula: 'He / Ne' },
  diatomic: { name: 'Rigid Diatomic (N₂, O₂, H₂)', dof: 5, gamma: 7 / 5, cv: 2.5, cp: 3.5, formula: 'N₂ / O₂' },
  polyatomic: { name: 'Polyatomic Non-linear (CH₄, H₂O)', dof: 6, gamma: 4 / 3, cv: 3.0, cp: 4.0, formula: 'CH₄ / NH₃' }
};

export function GasSpecificHeatLab() {
  const [gasType, setGasType] = useState<'monatomic' | 'diatomic' | 'polyatomic'>('diatomic');
  const [moles, setMoles] = useState<number>(1.0); // mol
  const [deltaTK, setDeltaTK] = useState<number>(50); // K temperature rise

  const R = 8.314462; // J/(mol·K)
  const currentGas = GAS_MODELS[gasType];

  const cvMolar = currentGas.cv * R;
  const cpMolar = currentGas.cp * R;

  // Chamber A: Constant Volume (Isochoric)
  const wVolumeJ = 0;
  const deltaUVolumeJ = moles * cvMolar * deltaTK;
  const qVolumeJ = deltaUVolumeJ; // Q_v = Delta U

  // Chamber B: Constant Pressure (Isobaric)
  const wPressureJ = moles * R * deltaTK; // W = P Delta V = n R Delta T
  const deltaUPressureJ = moles * cvMolar * deltaTK; // Delta U is identical for same Delta T!
  const qPressureJ = moles * cpMolar * deltaTK; // Q_p = Delta U + W

  // Mayer Difference Check:
  const mayerDiffJ = qPressureJ - qVolumeJ;
  const workDiffJ = wPressureJ;

  const handleReset = () => {
    setGasType('diatomic');
    setMoles(1.0);
    setDeltaTK(50);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Dual-Chamber C_p vs C_v Comparative Lab
            </h4>
            <p className="text-[11.5px] text-white/50 flex flex-wrap items-center gap-1.5">
              Direct experimental proof of Mayer&apos;s relation (<InlineMath math="C_p - C_v = R" />) &amp; adiabatic index (<InlineMath math="\gamma = C_p / C_v" />)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
            {(['monatomic', 'diatomic', 'polyatomic'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setGasType(m)}
                className={`px-2.5 py-1 rounded-lg capitalize transition-all cursor-pointer ${
                  gasType === m
                    ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-all cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Dual Chamber Comparison Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Chamber A: Constant Volume */}
        <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono font-bold text-xs uppercase tracking-wider text-cyan-400">
              Chamber A • Constant Volume (Isochoric)
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300">
              dV = 0, W = 0
            </span>
          </div>

          {/* Rigid Tank Graphic */}
          <div className="h-28 rounded-lg bg-black/50 border-2 border-cyan-500/50 flex flex-col items-center justify-center p-3 relative overflow-hidden font-mono">
            <span className="text-xs text-white/60">Rigid Welded Boundaries</span>
            <span className="text-lg font-bold text-cyan-300">Q_v = {qVolumeJ.toFixed(1)} J</span>
            <span className="text-[10px] text-white/40">All heat converts to internal energy ΔU</span>
            <div className="absolute bottom-1 w-full flex justify-center text-[10px] text-cyan-400">
              W = 0.0 J | ΔU = {deltaUVolumeJ.toFixed(1)} J
            </div>
          </div>

          <div className="space-y-1 font-mono text-xs text-white/70">
            <div className="flex justify-between">
              <span>Molar Heat Capacity C_v:</span>
              <span className="text-cyan-300 font-bold">{currentGas.cv} R = {cvMolar.toFixed(2)} J/(mol·K)</span>
            </div>
            <div className="flex justify-between">
              <span>Heat Required Q_v:</span>
              <span className="text-white font-bold">{qVolumeJ.toFixed(1)} J</span>
            </div>
            <div className="flex justify-between">
              <span>Work Done W_v:</span>
              <span className="text-white/50">0.0 J</span>
            </div>
          </div>
        </div>

        {/* Chamber B: Constant Pressure */}
        <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono font-bold text-xs uppercase tracking-wider text-amber-400">
              Chamber B • Constant Pressure (Isobaric)
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300">
              P = const, Piston Moves
            </span>
          </div>

          {/* Movable Piston Graphic */}
          <div className="h-28 rounded-lg bg-black/50 border border-white/20 flex flex-col items-center justify-center p-3 relative overflow-hidden font-mono">
            {/* Movable top piston */}
            <div className="absolute top-2 w-5/6 h-3 rounded bg-amber-400 shadow-md shadow-amber-400/40" />
            <span className="text-xs text-white/60 pt-2">Free Movable Piston</span>
            <span className="text-lg font-bold text-amber-300">Q_p = {qPressureJ.toFixed(1)} J</span>
            <span className="text-[10px] text-white/40">Heat raises ΔU AND pushes piston (W = PΔV)</span>
            <div className="absolute bottom-1 w-full flex justify-center text-[10px] text-amber-400">
              W = {wPressureJ.toFixed(1)} J | ΔU = {deltaUPressureJ.toFixed(1)} J
            </div>
          </div>

          <div className="space-y-1 font-mono text-xs text-white/70">
            <div className="flex justify-between">
              <span>Molar Heat Capacity C_p:</span>
              <span className="text-amber-300 font-bold">{currentGas.cp} R = {cpMolar.toFixed(2)} J/(mol·K)</span>
            </div>
            <div className="flex justify-between">
              <span>Heat Required Q_p:</span>
              <span className="text-white font-bold">{qPressureJ.toFixed(1)} J</span>
            </div>
            <div className="flex justify-between">
              <span>Expansion Work W_p:</span>
              <span className="text-purple-300 font-bold">{wPressureJ.toFixed(1)} J</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#090D22] border border-white/10 font-sans text-xs">
        {/* Delta T Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Target Temperature Rise (ΔT):</span>
            <span className="font-mono text-amber-300 font-bold">+{deltaTK} K (+{deltaTK}°C)</span>
          </div>
          <input
            type="range"
            min="10"
            max="150"
            step="5"
            value={deltaTK}
            onChange={(e) => setDeltaTK(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
          />
        </div>

        {/* Quantity (moles) */}
        <div className="space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Quantity of Gas (n):</span>
            <span className="font-mono text-cyan-300 font-bold">{moles.toFixed(2)} mol</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="4.0"
            step="0.1"
            value={moles}
            onChange={(e) => setMoles(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* Mathematical Proof & Mayer Verification Banner */}
      <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#120F08] to-[#0A0D1F] border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-emerald-400">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span className="font-bold">Mayer&apos;s Relation Verified:</span>
        </div>
        <div className="text-white/80">
          {'Q_p - Q_v = W_p'} ⟹ <span className="text-amber-300 font-bold">{mayerDiffJ.toFixed(1)} J</span> = <span className="text-purple-300 font-bold">{workDiffJ.toFixed(1)} J</span> (n R ΔT)
        </div>
        <div className="text-cyan-300 font-bold">
          γ = Q_p / Q_v = {(qPressureJ / qVolumeJ).toFixed(3)} (Exact: {currentGas.gamma.toFixed(3)})
        </div>
      </div>
    </div>
  );
}
