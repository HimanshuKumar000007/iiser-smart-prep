import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { 
  Layers, 
  Zap, 
  ArrowRight, 
  ShieldCheck, 
  Sliders, 
  TrendingUp, 
  RefreshCw,
  Info,
  Scale,
  Compass
} from 'lucide-react';

const Q = 1.602e-19; // C
const VT = 0.02586; // Thermal voltage at 300K in Volts (~25.9 mV)
const EPSILON_0 = 8.854e-12; // F/m
const EPSILON_R_SI = 11.7; // Si relative permittivity
const EPSILON_R_GE = 16.0; // Ge relative permittivity

export const PnJunctionLab: React.FC = () => {
  const [material, setMaterial] = useState<'Si' | 'Ge'>('Si');
  const [stage, setStage] = useState<'initial' | 'forming' | 'equilibrium'>('equilibrium');
  const [logNA, setLogNA] = useState<number>(17); // 10^17 cm^-3
  const [logND, setLogND] = useState<number>(16); // 10^16 cm^-3

  const metrics = useMemo(() => {
    const ni = material === 'Si' ? 1.5e10 : 2.4e13; // cm^-3
    const eps_r = material === 'Si' ? EPSILON_R_SI : EPSILON_R_GE;
    const eps_s = eps_r * EPSILON_0; // F/m

    const NA_cm = Math.pow(10, logNA);
    const ND_cm = Math.pow(10, logND);

    // Convert to m^-3 for SI calculations
    const NA_m = NA_cm * 1e6;
    const ND_m = ND_cm * 1e6;
    const ni_m = ni * 1e6;

    // Built-in potential V0 = VT * ln(NA * ND / ni^2)
    const ratio = (NA_m * ND_m) / (ni_m * ni_m);
    const V0 = VT * Math.log(ratio);

    // Depletion width W = sqrt( (2 * eps_s * V0 / q) * (1/NA + 1/ND) )
    const invN = (1 / NA_m) + (1 / ND_m);
    const W_m = Math.sqrt((2 * eps_s * V0 / Q) * invN);
    const W_um = W_m * 1e6;
    const W_nm = W_m * 1e9;

    // Width penetrations: xp * NA = xn * ND => xp = W * (ND / (NA + ND))
    const xp_m = W_m * (ND_m / (NA_m + ND_m));
    const xn_m = W_m * (NA_m / (NA_m + ND_m));
    const xp_um = xp_m * 1e6;
    const xn_um = xn_m * 1e6;

    // Peak electric field Emax = 2 * V0 / W (V/m)
    const Emax_Vm = (2 * V0) / W_m;
    const Emax_kVcm = (Emax_Vm / 100) / 1000;

    // Stage scaling for animation/visuals
    let visualWFactor = 1.0;
    let diffCurrent = 100; // a.u.
    let driftCurrent = 100; // a.u.

    if (stage === 'initial') {
      visualWFactor = 0.2;
      diffCurrent = 180;
      driftCurrent = 15;
    } else if (stage === 'forming') {
      visualWFactor = 0.6;
      diffCurrent = 130;
      driftCurrent = 70;
    } else {
      visualWFactor = 1.0;
      diffCurrent = 100;
      driftCurrent = 100;
    }

    return {
      V0,
      W_um,
      W_nm,
      xp_um,
      xn_um,
      Emax_Vm,
      Emax_kVcm,
      diffCurrent,
      driftCurrent,
      visualWFactor
    };
  }, [material, stage, logNA, logND]);

  return (
    <div className="my-8 rounded-2xl bg-[#090D1A] border border-cyan-500/30 shadow-2xl shadow-cyan-950/20 overflow-hidden">
      {/* Simulation Header */}
      <div className="bg-gradient-to-r from-cyan-950/60 via-[#0E1528] to-slate-900 px-6 py-4 border-b border-cyan-500/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold shadow-inner">
            <Layers className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Interactive Physics Lab 28.04
              </span>
              <span className="text-xs text-slate-400 font-mono">p–n Junction Simulator</span>
            </div>
            <h3 className="text-lg font-bold text-white tracking-wide">
              p–n Junction Formation, Depletion Region & Equilibrium
            </h3>
          </div>
        </div>

        {/* Material Selection */}
        <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-700/60">
          <button
            onClick={() => setMaterial('Si')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              material === 'Si'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Silicon (Si, V₀ ≈ 0.7 V)
          </button>
          <button
            onClick={() => setMaterial('Ge')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              material === 'Ge'
                ? 'bg-purple-500 text-slate-950 font-bold shadow-md shadow-purple-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Germanium (Ge, V₀ ≈ 0.3 V)
          </button>
        </div>
      </div>

      {/* Stage Selector Bar */}
      <div className="bg-slate-950/80 px-6 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-slate-400 font-medium">Evolution Stage:</span>
        <div className="flex items-center gap-2">
          {(['initial', 'forming', 'equilibrium'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStage(s)}
              className={`px-3 py-1 rounded-lg font-mono capitalize transition-all ${
                stage === s
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              {s === 'initial' ? '1. Carrier Diffusion' : s === 'forming' ? '2. Depletion Growth' : '3. Dynamic Equilibrium'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Visual Junction + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
        {/* Left Visualization Panel (7 Cols) */}
        <div className="lg:col-span-7 p-6 flex flex-col justify-between bg-gradient-to-b from-[#0B1021] to-[#070A14]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Space Charge & Band Profile
            </span>
            <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40">
              Metallurgical Interface (x = 0)
            </span>
          </div>

          {/* SVG Diagram: p-side, Depletion Layer, n-side */}
          <div className="relative w-full aspect-[16/10] bg-[#050811] rounded-xl border border-slate-800/80 p-4 flex flex-col justify-between overflow-hidden">
            {/* Top labels */}
            <div className="flex justify-between items-center text-xs font-mono px-2">
              <span className="text-rose-400 font-bold">p-region (Holes Majority)</span>
              <span className="text-amber-300 font-bold">Depletion Zone (W)</span>
              <span className="text-sky-400 font-bold">n-region (Electrons Majority)</span>
            </div>

            {/* Junction Physical Bar Representation */}
            <div className="relative h-28 my-auto w-full rounded-xl border border-slate-700/80 bg-slate-900/40 flex overflow-hidden">
              {/* Left: p-region neutral bulk */}
              <div className="w-[35%] bg-rose-950/20 p-2 flex flex-col justify-between border-r border-rose-800/30">
                <div className="text-[10px] text-rose-300/80 font-mono">Mobile Holes (+q)</div>
                <div className="flex flex-wrap gap-1.5 p-1">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={`p-hole-${i}`} className="w-3.5 h-3.5 rounded-full border-2 border-rose-500 bg-rose-500/20 flex items-center justify-center text-[8px] font-bold text-rose-300 shadow-sm shadow-rose-500/30">
                      +
                    </div>
                  ))}
                </div>
                <div className="text-[9px] text-slate-500 font-mono">Neutral bulk (Q=0)</div>
              </div>

              {/* Middle: Depletion Layer with immobile space charge ions */}
              <div className="w-[30%] bg-amber-950/20 border-x-2 border-dashed border-amber-500/40 flex flex-col justify-between p-2 relative">
                {/* Immobile ions */}
                <div className="flex justify-between h-full items-center px-1">
                  {/* Left half: Immobile Acceptor Ions (circled minus) */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[8px] text-rose-400 font-mono">x_p</span>
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={`ion-neg-${i}`} className="w-4 h-4 rounded-full bg-rose-950 border border-rose-500 flex items-center justify-center text-[9px] font-black text-rose-400 shadow-sm shadow-rose-900/40">
                        -
                      </div>
                    ))}
                  </div>

                  {/* Built-in Field Arrow (n to p) */}
                  <div className="flex flex-col items-center justify-center text-center px-1">
                    <div className="text-[10px] font-mono text-cyan-400 font-bold mb-0.5">
                      <InlineMath math="\vec{E}_{\text{bi}} \leftarrow" />
                    </div>
                    <div className="w-12 h-1 bg-gradient-to-l from-sky-400 to-rose-400 rounded-full animate-pulse"></div>
                    <span className="text-[8px] text-slate-400 font-mono mt-1">{metrics.Emax_kVcm.toFixed(1)} kV/cm</span>
                  </div>

                  {/* Right half: Immobile Donor Ions (circled plus) */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[8px] text-sky-400 font-mono">x_n</span>
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={`ion-pos-${i}`} className="w-4 h-4 rounded-full bg-sky-950 border border-sky-400 flex items-center justify-center text-[9px] font-black text-sky-300 shadow-sm shadow-sky-900/40">
                        +
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Depletion Width Label */}
                <div className="text-center text-[9px] font-mono text-amber-300 font-bold border-t border-amber-500/30 pt-0.5">
                  W ≈ {metrics.W_nm.toFixed(0)} nm ({metrics.W_um.toFixed(2)} μm)
                </div>
              </div>

              {/* Right: n-region neutral bulk */}
              <div className="w-[35%] bg-sky-950/20 p-2 flex flex-col justify-between border-l border-sky-800/30">
                <div className="text-[10px] text-sky-300/80 font-mono text-right">Mobile Electrons (-q)</div>
                <div className="flex flex-wrap gap-1.5 p-1 justify-end">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={`n-elec-${i}`} className="w-3.5 h-3.5 rounded-full bg-sky-400 border border-white flex items-center justify-center text-[8px] font-black text-slate-950 shadow-sm shadow-sky-400/50">
                      -
                    </div>
                  ))}
                </div>
                <div className="text-[9px] text-slate-500 font-mono text-right">Neutral bulk (Q=0)</div>
              </div>
            </div>

            {/* Current Balance Indicator */}
            <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-1.5 text-rose-400">
                <ArrowRight className="w-3.5 h-3.5" />
                <span>Diffusion (<InlineMath math="I_{\text{diff}}" />): {metrics.diffCurrent}</span>
              </div>
              <div className="text-center">
                <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  stage === 'equilibrium'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                }`}>
                  {stage === 'equilibrium' ? 'Net I = 0 (Equilibrium)' : 'Net I > 0 (Transient)'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-sky-400">
                <span>Drift (<InlineMath math="I_{\text{drift}}" />): {metrics.driftCurrent}</span>
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              </div>
            </div>
          </div>

          {/* Quick Carrier Split Info */}
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>p-side penetration (<InlineMath math="x_p" />): <strong className="text-rose-300">{metrics.xp_um.toFixed(3)} μm</strong></span>
            <span>n-side penetration (<InlineMath math="x_n" />): <strong className="text-sky-300">{metrics.xn_um.toFixed(3)} μm</strong></span>
          </div>
        </div>

        {/* Right Controls & Readouts (5 Cols) */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-[#080C1B]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>Doping Concentration Controls</span>
            </div>

            {/* Slider 1: NA */}
            <div className="mb-4 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs text-slate-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                  Acceptor Doping (<InlineMath math="N_A" />)
                </label>
                <span className="text-xs font-mono font-bold text-rose-300">10^{logNA} cm⁻³</span>
              </div>
              <input
                type="range"
                min="15"
                max="18"
                step="0.2"
                value={logNA}
                onChange={(e) => setLogNA(Number(e.target.value))}
                className="w-full accent-rose-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Slider 2: ND */}
            <div className="mb-5 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs text-slate-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                  Donor Doping (<InlineMath math="N_D" />)
                </label>
                <span className="text-xs font-mono font-bold text-sky-300">10^{logND} cm⁻³</span>
              </div>
              <input
                type="range"
                min="15"
                max="18"
                step="0.2"
                value={logND}
                onChange={(e) => setLogND(Number(e.target.value))}
                className="w-full accent-sky-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Live Metrics Grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Barrier Potential (<InlineMath math="V_0" />)
                </span>
                <span className="text-base font-mono font-bold text-cyan-300">
                  {metrics.V0.toFixed(3)} V
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  Built-in contact potential
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Depletion Width (<InlineMath math="W" />)
                </span>
                <span className="text-base font-mono font-bold text-amber-300">
                  {metrics.W_um.toFixed(3)} μm
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  {metrics.W_nm.toFixed(0)} nm
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Peak Electric Field
                </span>
                <span className="text-sm font-mono font-bold text-rose-300">
                  {metrics.Emax_kVcm.toFixed(1)} kV/cm
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  {(metrics.Emax_Vm / 1e6).toFixed(2)} MV/m
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Width Penetration Ratio
                </span>
                <span className="text-sm font-mono font-bold text-emerald-300">
                  {(metrics.xn_um / Math.max(0.001, metrics.xp_um)).toFixed(1)} : 1
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  xₙ / xₚ = Nₐ / N_d
                </span>
              </div>
            </div>
          </div>

          {/* IISER Key Insight Box */}
          <div className="mt-4 p-3 rounded-lg bg-cyan-950/30 border border-cyan-800/40 text-[11px] text-slate-300 leading-relaxed">
            <strong className="text-cyan-300 flex items-center gap-1 mb-1 font-semibold">
              <Info className="w-3.5 h-3.5 text-cyan-400" />
              IISER Aptitude Test High-Yield Takeaway:
            </strong>
            The depletion region always penetrates deeper into the <strong>more lightly doped</strong> side! Because the total uncompensated negative charge must equal the positive charge (<InlineMath math="q N_A x_p A = q N_D x_n A" />), the penetration depths satisfy <InlineMath math="x_p N_A = x_n N_D" />. If <InlineMath math="N_A \gg N_D" />, then <InlineMath math="x_n \gg x_p" /> and <InlineMath math="W \approx x_n" />.
          </div>
        </div>
      </div>
    </div>
  );
};
