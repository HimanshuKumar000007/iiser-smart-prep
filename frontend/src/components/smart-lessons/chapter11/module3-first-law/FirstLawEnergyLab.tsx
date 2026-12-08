import { useState } from 'react';
import { RotateCcw, Flame, ShieldCheck, Zap, ArrowRight, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { InlineMath } from '../MathView';

export function FirstLawEnergyLab() {
  const [preset, setPreset] = useState<'custom' | 'isochoric' | 'adiabatic' | 'isothermal' | 'cyclic'>('custom');
  const [qInputJ, setQInputJ] = useState<number>(500); // Heat added to system (J)
  const [wOutputJ, setWOutputJ] = useState<number>(200); // Work done by system (J)
  const [uInitialJ, setUInitialJ] = useState<number>(1000); // Initial internal energy (J)

  // Presets handler
  const handlePresetSelect = (p: 'custom' | 'isochoric' | 'adiabatic' | 'isothermal' | 'cyclic') => {
    setPreset(p);
    if (p === 'isochoric') {
      // W = 0, Q = deltaU
      setWOutputJ(0);
      setQInputJ(450);
    } else if (p === 'adiabatic') {
      // Q = 0, deltaU = -W
      setQInputJ(0);
      setWOutputJ(350);
    } else if (p === 'isothermal') {
      // deltaU = 0, Q = W
      setQInputJ(600);
      setWOutputJ(600);
    } else if (p === 'cyclic') {
      // deltaU = 0, Q_net = W_net
      setQInputJ(800);
      setWOutputJ(800);
    }
  };

  // First Law calculations:
  // Q = Delta U + W => Delta U = Q - W
  const deltaUJ = qInputJ - wOutputJ;
  const uFinalJ = uInitialJ + deltaUJ;

  // Energy audit check
  const energyBalanceValid = Math.abs(qInputJ - (deltaUJ + wOutputJ)) < 0.001;

  const handleReset = () => {
    setPreset('custom');
    setQInputJ(500);
    setWOutputJ(200);
    setUInitialJ(1000);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              First Law Energy Accounting Simulator
            </h4>
            <p className="text-[11.5px] text-white/50 flex flex-wrap items-center gap-1.5">
              Interactive energy balance (<InlineMath math="Q = \Delta U + W" />) with live thermodynamic boundary flow
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex flex-wrap rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
            {(['custom', 'isochoric', 'adiabatic', 'isothermal', 'cyclic'] as const).map((p) => (
              <button
                key={p}
                onClick={() => handlePresetSelect(p)}
                className={`px-2.5 py-1 rounded-lg capitalize transition-all cursor-pointer ${
                  preset === p
                    ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {p}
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

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Dynamic Energy Flow Visualizer */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold uppercase tracking-wider text-amber-400">
              Thermodynamic Boundary Energy Ledger
            </span>
            <span className="font-mono text-cyan-300 font-bold">
              U_final = {uFinalJ.toFixed(0)} J
            </span>
          </div>

          {/* Graphical Sankey/Flow Diagram */}
          <div className="w-full h-44 rounded-xl border border-white/10 bg-black/60 relative p-3 flex items-center justify-between select-none">
            {/* Heat Input Arrow (Left to Center) */}
            <div className="flex flex-col items-center justify-center w-28 text-center space-y-1">
              <span className="text-[10px] font-mono text-amber-300 font-bold uppercase">
                {qInputJ >= 0 ? 'Heat Absorbed (Q > 0)' : 'Heat Expelled (Q < 0)'}
              </span>
              <div
                className={`p-2.5 rounded-xl border flex items-center gap-1 font-mono text-xs font-bold transition-all ${
                  qInputJ >= 0
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                    : 'bg-blue-500/20 border-blue-500/50 text-blue-300'
                }`}
              >
                <Flame className="w-4 h-4 shrink-0" />
                <span>{qInputJ >= 0 ? `+${qInputJ} J` : `${qInputJ} J`}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Central System Boundary Chamber */}
            <div className="flex-1 mx-2 h-36 rounded-2xl bg-gradient-to-b from-[#16122d] to-[#0a0818] border-2 border-cyan-500/40 p-3 flex flex-col items-center justify-between relative shadow-lg shadow-cyan-500/10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold">
                Thermodynamic System
              </span>

              {/* Internal Energy Meter */}
              <div className="w-full bg-black/50 border border-white/10 rounded-xl p-2 text-center space-y-0.5">
                <span className="text-[9px] font-mono text-white/50 block">Internal Energy State U</span>
                <span className="text-base font-extrabold font-mono text-white">
                  {uInitialJ} J <span className="text-cyan-400">→ {uFinalJ} J</span>
                </span>
                <span className={`text-[11px] font-mono font-bold block ${deltaUJ >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  ΔU = {deltaUJ >= 0 ? `+${deltaUJ} J` : `${deltaUJ} J`}
                </span>
              </div>

              <span className="text-[9px] font-mono text-white/40">
                ΔU = Q - W
              </span>
            </div>

            {/* Work Output Arrow (Center to Right) */}
            <div className="flex flex-col items-center justify-center w-28 text-center space-y-1">
              <span className="text-[10px] font-mono text-purple-300 font-bold uppercase">
                {wOutputJ >= 0 ? 'Work Done BY (W > 0)' : 'Work Done ON (W < 0)'}
              </span>
              <div
                className={`p-2.5 rounded-xl border flex items-center gap-1 font-mono text-xs font-bold transition-all ${
                  wOutputJ >= 0
                    ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                    : 'bg-rose-500/20 border-rose-500/50 text-rose-300'
                }`}
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>{wOutputJ >= 0 ? `+${wOutputJ} J` : `${wOutputJ} J`}</span>
              </div>
            </div>
          </div>

          <div className="text-center font-mono text-xs text-white/60">
            Energy Conservation Balance: <span className="text-amber-300 font-bold">{qInputJ} J (Q)</span> = <span className="text-cyan-300 font-bold">{deltaUJ} J (ΔU)</span> + <span className="text-purple-300 font-bold">{wOutputJ} J (W)</span>
          </div>
        </div>

        {/* Controls Column */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-sans text-xs">
          {/* Heat Slider Q */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Heat Added (Q):</span>
              <span className="font-mono text-amber-300 font-bold">{qInputJ >= 0 ? `+${qInputJ} J` : `${qInputJ} J`}</span>
            </div>
            <input
              type="range"
              min="-500"
              max="1500"
              step="25"
              value={qInputJ}
              onChange={(e) => {
                setPreset('custom');
                setQInputJ(parseInt(e.target.value, 10));
              }}
              disabled={preset === 'adiabatic'}
              className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer disabled:opacity-30"
            />
          </div>

          {/* Work Slider W */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Work Done by Gas (W):</span>
              <span className="font-mono text-purple-300 font-bold">{wOutputJ >= 0 ? `+${wOutputJ} J` : `${wOutputJ} J`}</span>
            </div>
            <input
              type="range"
              min="-500"
              max="1500"
              step="25"
              value={wOutputJ}
              onChange={(e) => {
                setPreset('custom');
                setWOutputJ(parseInt(e.target.value, 10));
              }}
              disabled={preset === 'isochoric'}
              className="w-full accent-purple-500 h-1.5 bg-white/10 rounded cursor-pointer disabled:opacity-30"
            />
          </div>

          {/* Initial Internal Energy U_i */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Initial Internal Energy (U_i):</span>
              <span className="font-mono text-cyan-300 font-bold">{uInitialJ} J</span>
            </div>
            <input
              type="range"
              min="500"
              max="3000"
              step="100"
              value={uInitialJ}
              onChange={(e) => setUInitialJ(parseInt(e.target.value, 10))}
              className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1 text-[11px] text-white/70 font-sans">
            <span className="font-bold text-amber-300 block font-heading">Constraint Rules:</span>
            {preset === 'isochoric' && <p>Isochoric process (dV = 0): No boundary motion means W = 0, so Q = ΔU.</p>}
            {preset === 'adiabatic' && <p>Adiabatic process (Q = 0): Perfect insulation means ΔU = -W.</p>}
            {preset === 'isothermal' && <p>Isothermal ideal gas (ΔT = 0): Internal energy is constant (ΔU = 0), so Q = W.</p>}
            {preset === 'cyclic' && <p>Cyclic process: State restored (ΔU = 0), so net heat Q_net = net work W_net.</p>}
            {preset === 'custom' && <p>General path: Heat and work independently determine the change in state ΔU.</p>}
          </div>
        </div>
      </div>

      {/* Results Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Heat Added Q</span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {qInputJ >= 0 ? `+${qInputJ} J` : `${qInputJ} J`}
          </span>
          <span className="text-[10px] text-white/40 block">Boundary thermal flow</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Work Done W</span>
          <span className="text-base sm:text-lg font-bold font-mono text-purple-300">
            {wOutputJ >= 0 ? `+${wOutputJ} J` : `${wOutputJ} J`}
          </span>
          <span className="text-[10px] text-white/40 block">{wOutputJ >= 0 ? 'Work by gas' : 'Work on gas'}</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Internal Energy Change ΔU</span>
          <span className={`text-base sm:text-lg font-bold font-mono ${deltaUJ >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {deltaUJ >= 0 ? `+${deltaUJ} J` : `${deltaUJ} J`}
          </span>
          <span className="text-[10px] text-white/40 block">State variable shift</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-emerald-500/30 text-center">
          <span className="text-[10px] font-mono text-emerald-400/80 block flex items-center justify-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            First Law Integrity
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">
            {energyBalanceValid ? 'VERIFIED' : 'ERROR'}
          </span>
          <span className="text-[10px] text-white/40 block">Q = ΔU + W</span>
        </div>
      </div>
    </div>
  );
}
