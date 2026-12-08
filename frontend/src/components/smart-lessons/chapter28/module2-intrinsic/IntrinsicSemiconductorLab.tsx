import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { 
  Atom, 
  Flame, 
  Zap, 
  Activity, 
  RefreshCw, 
  ArrowRight, 
  Info, 
  Sliders,
  TrendingUp,
  Cpu
} from 'lucide-react';

interface SemiconductorPreset {
  name: string;
  symbol: string;
  atomicNumber: number;
  Eg: number; // eV at 300K
  ni300: number; // m^-3
  mu_e: number; // m^2 / (V s)
  mu_h: number; // m^2 / (V s)
  color: string;
}

const PRESETS: Record<'Si' | 'Ge', SemiconductorPreset> = {
  Si: {
    name: 'Silicon',
    symbol: 'Si',
    atomicNumber: 14,
    Eg: 1.12,
    ni300: 1.5e16, // 1.5 x 10^10 cm^-3 = 1.5 x 10^16 m^-3
    mu_e: 0.135,
    mu_h: 0.048,
    color: '#06b6d4'
  },
  Ge: {
    name: 'Germanium',
    symbol: 'Ge',
    atomicNumber: 32,
    Eg: 0.67,
    ni300: 2.4e19, // 2.4 x 10^13 cm^-3 = 2.4 x 10^19 m^-3
    mu_e: 0.390,
    mu_h: 0.190,
    color: '#8b5cf6'
  }
};

const KB = 8.617333e-5; // eV/K
const Q = 1.602e-19; // Coulomb

export const IntrinsicSemiconductorLab: React.FC = () => {
  const [material, setMaterial] = useState<'Si' | 'Ge'>('Si');
  const [temperature, setTemperature] = useState<number>(300); // Kelvin
  const [electricField, setElectricField] = useState<number>(200); // V/cm
  const [showBondView, setShowBondView] = useState<boolean>(true);

  const preset = PRESETS[material];

  // Calculations
  const metrics = useMemo(() => {
    // ni(T) = ni300 * (T/300)^1.5 * exp(-Eg/(2*kB) * (1/T - 1/300))
    const tempRatio = temperature / 300;
    const exponent = -(preset.Eg / (2 * KB)) * ((1 / temperature) - (1 / 300));
    const ni = preset.ni300 * Math.pow(tempRatio, 1.5) * Math.exp(exponent);

    // E field in V/m
    const E_Vm = electricField * 100;

    // Drift velocities (m/s)
    const v_e = preset.mu_e * E_Vm;
    const v_h = preset.mu_h * E_Vm;

    // Conductivity sigma = q * ni * (mu_e + mu_h) (S/m)
    const sigma = Q * ni * (preset.mu_e + preset.mu_h);
    const rho = 1 / sigma;

    // Current density J = sigma * E (A/m^2)
    const J = sigma * E_Vm;
    const J_e = Q * ni * preset.mu_e * E_Vm;
    const J_h = Q * ni * preset.mu_h * E_Vm;

    // Current through sample (L = 1cm = 0.01m, A = 1mm^2 = 1e-6 m^2)
    const A_sample = 1e-6; // m^2
    const L_sample = 0.01; // m
    const I_total = J * A_sample;
    const I_e = J_e * A_sample;
    const I_h = J_h * A_sample;
    const R_sample = (rho * L_sample) / A_sample;

    const electronCurrentPercent = ((preset.mu_e / (preset.mu_e + preset.mu_h)) * 100).toFixed(1);
    const holeCurrentPercent = ((preset.mu_h / (preset.mu_e + preset.mu_h)) * 100).toFixed(1);

    // Estimated thermally broken bonds / visual particles
    const visualExcitedPairs = Math.min(18, Math.max(0, Math.round((temperature - 150) / 20)));

    return {
      ni,
      v_e,
      v_h,
      sigma,
      rho,
      J,
      J_e,
      J_h,
      I_total,
      I_e,
      I_h,
      R_sample,
      electronCurrentPercent,
      holeCurrentPercent,
      visualExcitedPairs
    };
  }, [preset, temperature, electricField]);

  return (
    <div className="my-8 rounded-2xl bg-[#090D1A] border border-cyan-500/30 shadow-2xl shadow-cyan-950/20 overflow-hidden">
      {/* Simulation Header */}
      <div className="bg-gradient-to-r from-cyan-950/60 via-[#0E1528] to-slate-900 px-6 py-4 border-b border-cyan-500/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold shadow-inner">
            <Atom className="w-5 h-5 text-cyan-400 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Interactive Physics Lab 28.02
              </span>
              <span className="text-xs text-slate-400 font-mono">IISER IAT Virtual Rig</span>
            </div>
            <h3 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
              Intrinsic Semiconductor Electron-Hole Dynamics
            </h3>
          </div>
        </div>

        {/* Material Selector Buttons */}
        <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-700/60">
          {(['Si', 'Ge'] as const).map((elem) => (
            <button
              key={elem}
              onClick={() => setMaterial(elem)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                material === elem
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              {PRESETS[elem].name} ({elem})
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Visual Canvas + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
        {/* Left Visualization Panel (7 Cols) */}
        <div className="lg:col-span-7 p-6 flex flex-col justify-between bg-gradient-to-b from-[#0B1021] to-[#070A14]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Microscopic Crystal Lattice Model
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                2D Covalent Network
              </span>
            </div>
            <button
              onClick={() => setShowBondView(!showBondView)}
              className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              {showBondView ? 'View Energy Diagram' : 'View Crystal Lattice'}
            </button>
          </div>

          {/* SVG Lattice or Energy Band */}
          {showBondView ? (
            <div className="relative w-full aspect-[16/10] bg-[#050811] rounded-xl border border-slate-800/80 p-4 flex items-center justify-center overflow-hidden">
              {/* Electric Field Arrow Header */}
              {electricField > 0 && (
                <div className="absolute top-2 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-cyan-400 bg-cyan-950/40 px-3 py-1 rounded border border-cyan-800/40">
                  <div className="flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>Applied Field: <InlineMath math="\vec{E} \rightarrow" /> ({electricField} V/cm)</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px]">
                    <span className="text-sky-300">Electrons drift &larr; (Left)</span>
                    <span className="text-rose-400">Holes hop &rarr; (Right)</span>
                  </div>
                </div>
              )}

              {/* 3x3 Lattice Grid */}
              <div className="grid grid-cols-3 gap-8 mt-4">
                {[0, 1, 2].map((row) => (
                  <React.Fragment key={`row-${row}`}>
                    {[0, 1, 2].map((col) => {
                      const atomIndex = row * 3 + col;
                      const hasHole = metrics.visualExcitedPairs > 0 && (atomIndex % 2 === 1 || (atomIndex === 4 && metrics.visualExcitedPairs > 4));
                      const hasFreeElectron = metrics.visualExcitedPairs > 0 && (atomIndex % 2 === 0);

                      return (
                        <div key={`cell-${row}-${col}`} className="relative flex flex-col items-center justify-center">
                          {/* Atom Core */}
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 border-2 border-cyan-500/50 flex flex-col items-center justify-center shadow-lg shadow-cyan-900/20 z-10">
                            <span className="text-xs font-bold text-white">{preset.symbol}</span>
                            <span className="text-[9px] font-mono text-cyan-300">+4</span>
                          </div>

                          {/* Covalent bonds to neighbors */}
                          {col < 2 && (
                            <div className="absolute left-12 w-8 h-1 bg-slate-700/80 top-1/2 -translate-y-1/2 flex items-center justify-around px-0.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/90 shadow-sm shadow-cyan-300"></span>
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/90 shadow-sm shadow-cyan-300"></span>
                            </div>
                          )}

                          {row < 2 && (
                            <div className="absolute top-12 h-8 w-1 bg-slate-700/80 left-1/2 -translate-x-1/2 flex flex-col items-center justify-around py-0.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/90 shadow-sm shadow-cyan-300"></span>
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/90 shadow-sm shadow-cyan-300"></span>
                            </div>
                          )}

                          {/* Thermally broken bond / Hole */}
                          {hasHole && (
                            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-dashed border-rose-500 bg-rose-500/20 flex items-center justify-center animate-pulse z-20">
                              <span className="text-[8px] font-bold text-rose-300">+</span>
                            </div>
                          )}

                          {/* Free Electron hopping */}
                          {hasFreeElectron && (
                            <div className="absolute -bottom-2 -left-2 w-3.5 h-3.5 rounded-full bg-sky-400 border border-white flex items-center justify-center shadow-md shadow-sky-400/50 animate-bounce z-20">
                              <span className="text-[8px] font-black text-slate-950">-</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ) : (
            /* Energy Band Occupancy View */
            <div className="relative w-full aspect-[16/10] bg-[#050811] rounded-xl border border-slate-800/80 p-6 flex flex-col justify-between">
              {/* Conduction Band */}
              <div className="p-3 rounded-lg bg-sky-950/30 border border-sky-600/40">
                <div className="flex items-center justify-between text-xs text-sky-300 font-mono mb-2">
                  <span>Conduction Band (<InlineMath math="E_C" />)</span>
                  <span>Electrons: <InlineMath math="n_e = n_i" /></span>
                </div>
                <div className="h-10 bg-slate-900/60 rounded border border-slate-800 flex items-center gap-2 px-3 overflow-hidden">
                  {Array.from({ length: Math.min(20, Math.max(1, metrics.visualExcitedPairs)) }).map((_, i) => (
                    <div key={`cb-e-${i}`} className="w-3 h-3 rounded-full bg-sky-400 border border-white flex items-center justify-center text-[7px] font-bold text-slate-950 shadow-sm shadow-sky-400/50">
                      -
                    </div>
                  ))}
                  {metrics.visualExcitedPairs === 0 && (
                    <span className="text-xs text-slate-500 italic">Empty conduction band at very low T</span>
                  )}
                </div>
              </div>

              {/* Forbidden Gap */}
              <div className="my-2 py-2 px-4 rounded border border-dashed border-slate-700/70 bg-slate-950/40 flex items-center justify-between">
                <span className="text-xs text-slate-400">Forbidden Band Gap (<InlineMath math="E_g" />)</span>
                <span className="text-xs font-mono font-bold text-amber-300">{preset.Eg.toFixed(2)} eV</span>
              </div>

              {/* Valence Band */}
              <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-600/40">
                <div className="flex items-center justify-between text-xs text-rose-300 font-mono mb-2">
                  <span>Valence Band (<InlineMath math="E_V" />)</span>
                  <span>Holes: <InlineMath math="n_h = n_i" /></span>
                </div>
                <div className="h-10 bg-slate-900/60 rounded border border-slate-800 flex items-center gap-2 px-3 overflow-hidden">
                  {Array.from({ length: Math.min(20, Math.max(1, metrics.visualExcitedPairs)) }).map((_, i) => (
                    <div key={`vb-h-${i}`} className="w-3 h-3 rounded-full border-2 border-rose-500 bg-rose-500/20 flex items-center justify-center text-[7px] font-bold text-rose-300 shadow-sm shadow-rose-500/50">
                      +
                    </div>
                  ))}
                  {metrics.visualExcitedPairs === 0 && (
                    <span className="text-xs text-emerald-400 italic">Completely full valence band at 0 K</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quick Carrier Ratio Footer */}
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
              <span>Electron Current Share: <strong className="text-sky-300">{metrics.electronCurrentPercent}%</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
              <span>Hole Current Share: <strong className="text-rose-300">{metrics.holeCurrentPercent}%</strong></span>
            </div>
          </div>
        </div>

        {/* Right Controls & Quantitative Readouts (5 Cols) */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-[#080C1B]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>Experimental Parameters</span>
            </div>

            {/* Slider 1: Temperature */}
            <div className="mb-5 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs text-slate-300 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  Absolute Temperature (<InlineMath math="T" />)
                </label>
                <span className="text-xs font-mono font-bold text-amber-300">{temperature} K</span>
              </div>
              <input
                type="range"
                min="100"
                max="500"
                step="5"
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="w-full accent-amber-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>100 K (Cryogenic)</span>
                <span>300 K (Room)</span>
                <span>500 K (Heated)</span>
              </div>
            </div>

            {/* Slider 2: Electric Field */}
            <div className="mb-5 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs text-slate-300 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-cyan-400" />
                  Applied Electric Field (<InlineMath math="E" />)
                </label>
                <span className="text-xs font-mono font-bold text-cyan-300">{electricField} V/cm</span>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                step="20"
                value={electricField}
                onChange={(e) => setElectricField(Number(e.target.value))}
                className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>0 V/cm (Equilibrium)</span>
                <span>500 V/cm</span>
                <span>1000 V/cm (High Field)</span>
              </div>
            </div>

            {/* Live Metrics Grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Carrier Density (<InlineMath math="n_i = n = p" />)
                </span>
                <span className="text-sm font-mono font-bold text-cyan-300">
                  {metrics.ni.toExponential(2)} m⁻³
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  {(metrics.ni / 1e6).toExponential(2)} cm⁻³
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Conductivity (<InlineMath math="\sigma_i" />)
                </span>
                <span className="text-sm font-mono font-bold text-emerald-300">
                  {metrics.sigma.toExponential(2)} S/m
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  ρ = {metrics.rho.toExponential(2)} Ω·m
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Electron Drift Velocity
                </span>
                <span className="text-sm font-mono font-bold text-sky-300">
                  {metrics.v_e.toFixed(1)} m/s
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  μₑ = {preset.mu_e} m²/(V·s)
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Hole Drift Velocity
                </span>
                <span className="text-sm font-mono font-bold text-rose-300">
                  {metrics.v_h.toFixed(1)} m/s
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  μₕ = {preset.mu_h} m²/(V·s)
                </span>
              </div>
            </div>

            {/* Total Sample Current Card */}
            <div className="bg-gradient-to-r from-cyan-950/40 to-slate-900/60 p-3.5 rounded-xl border border-cyan-500/20 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-slate-400 block">Total Sample Current (1 cm bar):</span>
                <span className="text-base font-mono font-bold text-white">
                  {(metrics.I_total * 1e6).toFixed(3)} μA
                </span>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-slate-400 block">Sample Resistance:</span>
                <span className="text-xs font-mono font-semibold text-amber-300">
                  {(metrics.R_sample / 1e3).toFixed(1)} kΩ
                </span>
              </div>
            </div>
          </div>

          {/* IISER Key Insight Box */}
          <div className="mt-4 p-3 rounded-lg bg-cyan-950/30 border border-cyan-800/40 text-[11px] text-slate-300 leading-relaxed">
            <strong className="text-cyan-300 flex items-center gap-1 mb-1 font-semibold">
              <Info className="w-3.5 h-3.5 text-cyan-400" />
              IISER Aptitude Test Takeaway:
            </strong>
            Even though <InlineMath math="n_e = n_h = n_i" /> in an intrinsic semiconductor, the electron current is always larger than the hole current (<InlineMath math="I_e > I_h" />) because electron mobility is higher (<InlineMath math="\mu_e > \mu_h" />). Conduction electrons move freely in empty conduction states, whereas holes travel through successive valence bond replacements against ionic cores.
          </div>
        </div>
      </div>
    </div>
  );
};
