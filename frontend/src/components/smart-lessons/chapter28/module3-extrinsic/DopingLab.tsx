import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { 
  Atom, 
  Zap, 
  Flame, 
  Sliders, 
  Layers, 
  ShieldCheck, 
  TrendingUp, 
  RefreshCw,
  Info,
  Scale
} from 'lucide-react';

const Q = 1.602e-19; // C
const KB = 8.617333e-5; // eV/K

export const DopingLab: React.FC = () => {
  const [dopingType, setDopingType] = useState<'n-type' | 'p-type'>('n-type');
  const [logDopingConc, setLogDopingConc] = useState<number>(16); // 10^16 cm^-3
  const [temperature, setTemperature] = useState<number>(300); // Kelvin

  // Physics calculations
  const metrics = useMemo(() => {
    const Eg = 1.12; // Si band gap in eV
    const ni300 = 1.5e10; // cm^-3

    // ni(T) in cm^-3
    const tempRatio = temperature / 300;
    const exponent = -(Eg / (2 * KB)) * ((1 / temperature) - (1 / 300));
    const ni = ni300 * Math.pow(tempRatio, 1.5) * Math.exp(exponent);

    // Doping density N in cm^-3
    const N_dopant = Math.pow(10, logDopingConc);

    let n: number;
    let p: number;
    let majorityCarrier: string;
    let minorityCarrier: string;
    let majorityConc: number;
    let minorityConc: number;
    let mu_maj: number;
    let mu_min: number;

    // Electron and hole mobilities in Si at 300 K (cm^2 / V s) with slight temperature & doping degradation
    const mu_e = 1350 * Math.pow(300 / temperature, 1.5);
    const mu_h = 480 * Math.pow(300 / temperature, 1.5);

    if (dopingType === 'n-type') {
      // n^2 - N_D*n - ni^2 = 0 => n = (N_D + sqrt(N_D^2 + 4ni^2))/2
      n = (N_dopant + Math.sqrt(N_dopant * N_dopant + 4 * ni * ni)) / 2;
      p = (ni * ni) / n;
      majorityCarrier = 'Electrons';
      minorityCarrier = 'Holes';
      majorityConc = n;
      minorityConc = p;
      mu_maj = mu_e;
      mu_min = mu_h;
    } else {
      // p^2 - N_A*p - ni^2 = 0 => p = (N_A + sqrt(N_A^2 + 4ni^2))/2
      p = (N_dopant + Math.sqrt(N_dopant * N_dopant + 4 * ni * ni)) / 2;
      n = (ni * ni) / p;
      majorityCarrier = 'Holes';
      minorityCarrier = 'Electrons';
      majorityConc = p;
      minorityConc = n;
      mu_maj = mu_h;
      mu_min = mu_e;
    }

    // Conductivity sigma = q * (n*mu_e + p*mu_h) in (Omega^-1 cm^-1)
    const sigma_cm = Q * (n * mu_e + p * mu_h);
    const sigma_m = sigma_cm * 100; // S/m
    const rho_m = 1 / sigma_m;

    // Intrinsic conductivity at this T for comparison
    const sigma_intrinsic_cm = Q * ni * (mu_e + mu_h);
    const enhancementFactor = sigma_cm / sigma_intrinsic_cm;

    // Carrier ratio
    const carrierRatio = majorityConc / Math.max(1e-10, minorityConc);

    // Regime detection
    let regime = 'Extrinsic (Exhaustion)';
    if (temperature < 150) {
      regime = 'Freeze-Out (Incomplete Ionization)';
    } else if (ni > N_dopant * 0.5) {
      regime = 'Intrinsic (Thermal Dominance)';
    }

    return {
      ni,
      N_dopant,
      n,
      p,
      majorityCarrier,
      minorityCarrier,
      majorityConc,
      minorityConc,
      sigma_m,
      rho_m,
      enhancementFactor,
      carrierRatio,
      regime
    };
  }, [dopingType, logDopingConc, temperature]);

  return (
    <div className="my-8 rounded-2xl bg-[#090D1A] border border-amber-500/30 shadow-2xl shadow-amber-950/20 overflow-hidden">
      {/* Simulation Header */}
      <div className="bg-gradient-to-r from-amber-950/60 via-[#0E1528] to-slate-900 px-6 py-4 border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold shadow-inner">
            <Zap className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Interactive Physics Lab 28.03
              </span>
              <span className="text-xs text-slate-400 font-mono">Doping & Carrier Concentration Rig</span>
            </div>
            <h3 className="text-lg font-bold text-white tracking-wide">
              Extrinsic Semiconductor Doping & Carrier Explorer
            </h3>
          </div>
        </div>

        {/* Doping Type Selector Buttons */}
        <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-700/60">
          <button
            onClick={() => setDopingType('n-type')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              dopingType === 'n-type'
                ? 'bg-amber-400 text-slate-950 font-bold shadow-md shadow-amber-400/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            n-type (Phosphorus in Si)
          </button>
          <button
            onClick={() => setDopingType('p-type')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              dopingType === 'p-type'
                ? 'bg-emerald-400 text-slate-950 font-bold shadow-md shadow-emerald-400/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Atom className="w-3.5 h-3.5" />
            p-type (Boron in Si)
          </button>
        </div>
      </div>

      {/* Main Grid: Visual Diagrams + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
        {/* Left Visualization Panel (7 Cols) */}
        <div className="lg:col-span-7 p-6 flex flex-col justify-between bg-gradient-to-b from-[#0B1021] to-[#070A14]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {dopingType === 'n-type' ? 'Donor Level & Pentavalent Doping' : 'Acceptor Level & Trivalent Doping'}
            </span>
            <span className={`text-[10px] px-2 py-0.5 rounded font-mono border ${
              metrics.regime.includes('Extrinsic')
                ? 'bg-emerald-950/40 text-emerald-300 border-emerald-800/50'
                : metrics.regime.includes('Freeze')
                ? 'bg-sky-950/40 text-sky-300 border-sky-800/50'
                : 'bg-rose-950/40 text-rose-300 border-rose-800/50'
            }`}>
              {metrics.regime}
            </span>
          </div>

          {/* Atomic / Energy Band Diagram Container */}
          <div className="relative w-full aspect-[16/10] bg-[#050811] rounded-xl border border-slate-800/80 p-5 flex flex-col justify-between overflow-hidden">
            {/* Top: Conduction Band */}
            <div className="p-3 rounded-lg bg-sky-950/30 border border-sky-600/40">
              <div className="flex items-center justify-between text-xs text-sky-300 font-mono mb-1.5">
                <span>Conduction Band Edge (<InlineMath math="E_C" />)</span>
                <span>Electrons <InlineMath math="n = " /> {metrics.n.toExponential(2)} cm⁻³</span>
              </div>
              <div className="h-8 bg-slate-900/60 rounded flex items-center gap-2 px-3 overflow-hidden">
                {Array.from({ length: dopingType === 'n-type' ? 14 : 2 }).map((_, i) => (
                  <div key={`cb-dot-${i}`} className="w-2.5 h-2.5 rounded-full bg-sky-400 border border-white flex items-center justify-center text-[6px] font-black text-slate-950 shadow-sm shadow-sky-400/50 animate-pulse">
                    -
                  </div>
                ))}
                {dopingType === 'n-type' && (
                  <span className="text-[10px] text-sky-300 ml-auto font-mono">Majority Carrier Swarm</span>
                )}
                {dopingType === 'p-type' && (
                  <span className="text-[10px] text-slate-500 ml-auto font-mono">Minority Carriers only</span>
                )}
              </div>
            </div>

            {/* Middle: Impurity Level (Donor Ed or Acceptor Ea) */}
            <div className="my-2 p-2.5 rounded-lg border border-dashed border-amber-500/50 bg-amber-950/20 flex items-center justify-between">
              {dopingType === 'n-type' ? (
                <>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-amber-400 border border-white flex items-center justify-center text-[7px] text-slate-950 font-bold">+</span>
                    <span className="text-xs text-amber-300 font-mono">Donor Energy Level (<InlineMath math="E_d" />)</span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">
                    <InlineMath math="\Delta E_d \approx 0.05\text{ eV}" /> below <InlineMath math="E_C" /> (Easily ionized at 300 K)
                  </span>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 border border-white flex items-center justify-center text-[7px] text-slate-950 font-bold">-</span>
                    <span className="text-xs text-emerald-300 font-mono">Acceptor Energy Level (<InlineMath math="E_a" />)</span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">
                    <InlineMath math="\Delta E_a \approx 0.05\text{ eV}" /> above <InlineMath math="E_V" /> (Easily accepts electrons)
                  </span>
                </>
              )}
            </div>

            {/* Bottom: Valence Band */}
            <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-600/40">
              <div className="flex items-center justify-between text-xs text-rose-300 font-mono mb-1.5">
                <span>Valence Band Edge (<InlineMath math="E_V" />)</span>
                <span>Holes <InlineMath math="p = " /> {metrics.p.toExponential(2)} cm⁻³</span>
              </div>
              <div className="h-8 bg-slate-900/60 rounded flex items-center gap-2 px-3 overflow-hidden">
                {Array.from({ length: dopingType === 'p-type' ? 14 : 2 }).map((_, i) => (
                  <div key={`vb-dot-${i}`} className="w-2.5 h-2.5 rounded-full border-2 border-rose-500 bg-rose-500/20 flex items-center justify-center text-[6px] font-bold text-rose-300 shadow-sm shadow-rose-500/50">
                    +
                  </div>
                ))}
                {dopingType === 'p-type' && (
                  <span className="text-[10px] text-rose-300 ml-auto font-mono">Majority Carrier Swarm</span>
                )}
                {dopingType === 'n-type' && (
                  <span className="text-[10px] text-slate-500 ml-auto font-mono">Minority Carriers suppressed</span>
                )}
              </div>
            </div>
          </div>

          {/* Electrical Neutrality Card */}
          <div className="mt-4 p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <div>
                <span className="text-xs font-semibold text-white block">Bulk Electrical Neutrality Condition:</span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {dopingType === 'n-type' ? 'n + N_A^- = p + N_D^+  (Bulk charge = 0)' : 'p + N_D^+ = n + N_A^-  (Bulk charge = 0)'}
                </span>
              </div>
            </div>
            <div className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
              Net Q = 0 C
            </div>
          </div>
        </div>

        {/* Right Controls & Quantitative Readouts (5 Cols) */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-[#080C1B]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4">
              <Sliders className="w-4 h-4 text-amber-400" />
              <span>Doping & Thermal Controls</span>
            </div>

            {/* Slider 1: Dopant Concentration (Log scale 10^14 to 10^18 cm^-3) */}
            <div className="mb-5 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs text-slate-300 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-amber-400" />
                  Dopant Density (<InlineMath math={dopingType === 'n-type' ? 'N_D' : 'N_A'} />)
                </label>
                <span className="text-xs font-mono font-bold text-amber-300">
                  10^{logDopingConc} cm⁻³
                </span>
              </div>
              <input
                type="range"
                min="14"
                max="18"
                step="0.5"
                value={logDopingConc}
                onChange={(e) => setLogDopingConc(Number(e.target.value))}
                className="w-full accent-amber-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>10¹⁴ (Light)</span>
                <span>10¹⁶ (Moderate)</span>
                <span>10¹⁸ (Heavy)</span>
              </div>
            </div>

            {/* Slider 2: Temperature */}
            <div className="mb-5 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs text-slate-300 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-rose-400" />
                  Temperature (<InlineMath math="T" />)
                </label>
                <span className="text-xs font-mono font-bold text-rose-300">{temperature} K</span>
              </div>
              <input
                type="range"
                min="100"
                max="600"
                step="10"
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="w-full accent-rose-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>100 K (Freeze-out)</span>
                <span>300 K (Room)</span>
                <span>600 K (Intrinsic Reversion)</span>
              </div>
            </div>

            {/* Live Metrics Grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Majority ({metrics.majorityCarrier})
                </span>
                <span className="text-sm font-mono font-bold text-amber-300">
                  {metrics.majorityConc.toExponential(2)} cm⁻³
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  {dopingType === 'n-type' ? 'n ≈ N_D' : 'p ≈ N_A'}
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Minority ({metrics.minorityCarrier})
                </span>
                <span className="text-sm font-mono font-bold text-cyan-300">
                  {metrics.minorityConc.toExponential(2)} cm⁻³
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  via Law of Mass Action
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Extrinsic Conductivity (<InlineMath math="\sigma" />)
                </span>
                <span className="text-sm font-mono font-bold text-emerald-300">
                  {metrics.sigma_m.toFixed(1)} S/m
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  ρ = {metrics.rho_m.toExponential(2)} Ω·m
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Conductivity Boost Factor
                </span>
                <span className="text-sm font-mono font-bold text-purple-300">
                  {metrics.enhancementFactor.toExponential(1)}×
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  over pure intrinsic Si
                </span>
              </div>
            </div>

            {/* Carrier Contrast Bar */}
            <div className="bg-gradient-to-r from-amber-950/30 via-slate-900 to-cyan-950/30 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">Majority to Minority Ratio:</span>
              <span className="font-mono font-bold text-white">
                {metrics.carrierRatio.toExponential(1)} : 1
              </span>
            </div>
          </div>

          {/* IISER Key Insight Box */}
          <div className="mt-4 p-3 rounded-lg bg-amber-950/30 border border-amber-800/40 text-[11px] text-slate-300 leading-relaxed">
            <strong className="text-amber-300 flex items-center gap-1 mb-1 font-semibold">
              <Info className="w-3.5 h-3.5 text-amber-400" />
              IISER Aptitude Test Trap: Bulk Electrical Neutrality
            </strong>
            Even though an n-type semiconductor is dominated by negative electrons, the piece of semiconductor has <strong>zero net electric charge</strong>! Every donor atom that donates an electron becomes a positive ion (<InlineMath math="N_D^+" />) fixed in the lattice. The free negative charge is exactly balanced by the immobile positive ionic charge.
          </div>
        </div>
      </div>
    </div>
  );
};
