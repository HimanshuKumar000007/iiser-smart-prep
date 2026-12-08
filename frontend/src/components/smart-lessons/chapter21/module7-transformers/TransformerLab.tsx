import React, { useState, useMemo } from 'react';
import { Zap, RotateCcw, Sliders, Activity, ShieldCheck, Flame, ArrowRightLeft } from 'lucide-react';
import { InlineMath } from '../MathView';

export const TransformerLab: React.FC = () => {
  // Input parameters
  const [np, setNp] = useState<number>(500); // Primary turns
  const [ns, setNs] = useState<number>(100); // Secondary turns
  const [vp, setVp] = useState<number>(230); // Primary RMS voltage (V)
  const [rl, setRl] = useState<number>(20); // Secondary load resistance (ohms)
  const [efficiency, setEfficiency] = useState<number>(95); // Percent efficiency
  const [isLaminated, setIsLaminated] = useState<boolean>(true); // Core lamination toggle

  // Calculations
  const metrics = useMemo(() => {
    const k = ns / np; // Turns ratio Ns / Np
    const isStepUp = ns > np;
    const isStepDown = ns < np;

    const vs = vp * k; // Secondary voltage (V)
    const is = vs / rl; // Secondary current (A)
    const ps = vs * is; // Secondary output power (W)

    // Effective efficiency considering lamination
    const effFactor = isLaminated ? efficiency / 100 : (efficiency - 20) / 100;
    const effPercent = effFactor * 100;

    const pp = effFactor > 0 ? ps / effFactor : 0; // Primary input power (W)
    const ip = pp / vp; // Primary current (A)
    const reflectedR = rl / (k * k); // Reflected impedance (ohms)
    const totalLossW = pp - ps;

    // Grid transmission demo: 100 kW power over 5 ohm line
    const pGrid = 100000; // 100 kW
    const rLine = 5; // 5 ohms
    const iLowV = pGrid / 250; // Current at 250 V = 400 A
    const lossLowV = iLowV * iLowV * rLine; // 400^2 * 5 = 800,000 W (loss exceeds power!)
    const iHighV = pGrid / 25000; // Current at 25 kV = 4 A
    const lossHighV = iHighV * iHighV * rLine; // 4^2 * 5 = 80 W

    return {
      k,
      isStepUp,
      isStepDown,
      vs,
      is,
      ps,
      pp,
      ip,
      reflectedR,
      totalLossW,
      effPercent,
      iLowV,
      lossLowV,
      iHighV,
      lossHighV
    };
  }, [np, ns, vp, rl, efficiency, isLaminated]);

  return (
    <div className="bg-[#0b1021] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
              Virtual Physics Laboratory
            </span>
            <span className="text-xs text-slate-400">Simulation 21.07</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1 flex items-center gap-2">
            <ArrowRightLeft className="w-5 h-5 text-amber-400" />
            Dual-Coil Transformer & Power Grid Transmission Simulator
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Control turns ratio <InlineMath math="N_s/N_p" />, load impedance, and core lamination to explore step-up/step-down regimes and high-voltage grid physics.
          </p>
        </div>

        <button
          onClick={() => {
            setNp(500);
            setNs(100);
            setVp(230);
            setRl(20);
            setEfficiency(95);
            setIsLaminated(true);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Defaults
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-amber-400" />
                Coil & Source Parameters
              </span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                  metrics.isStepUp
                    ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                    : metrics.isStepDown
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                {metrics.isStepUp ? 'STEP-UP' : metrics.isStepDown ? 'STEP-DOWN' : '1:1 ISOLATION'}
              </span>
            </div>

            {/* Primary Turns N_p */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Primary Turns (<InlineMath math="N_p" />)</span>
                <span className="font-mono text-amber-300 font-semibold">{np}</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="25"
                value={np}
                onChange={(e) => setNp(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Secondary Turns N_s */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Secondary Turns (<InlineMath math="N_s" />)</span>
                <span className="font-mono text-cyan-300 font-semibold">{ns}</span>
              </div>
              <input
                type="range"
                min="50"
                max="2000"
                step="25"
                value={ns}
                onChange={(e) => setNs(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Transformation ratio <InlineMath math="k = N_s/N_p" />:</span>
                <span className="font-mono text-white font-bold">{metrics.k.toFixed(3)}</span>
              </div>
            </div>

            {/* Primary Voltage V_p */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Primary Voltage (<InlineMath math="V_p" />)</span>
                <span className="font-mono text-amber-300 font-semibold">{vp} V</span>
              </div>
              <input
                type="range"
                min="50"
                max="400"
                step="5"
                value={vp}
                onChange={(e) => setVp(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Secondary Load Resistance R_L */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Secondary Load (<InlineMath math="R_L" />)</span>
                <span className="font-mono text-emerald-300 font-semibold">{rl} Ω</span>
              </div>
              <input
                type="range"
                min="5"
                max="200"
                step="5"
                value={rl}
                onChange={(e) => setRl(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
            </div>

            {/* Core Lamination Toggle */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Core Structure
                </span>
                <button
                  onClick={() => setIsLaminated(!isLaminated)}
                  className={`text-xs px-2.5 py-1 rounded-lg font-medium transition ${
                    isLaminated
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-red-500/20 text-red-300 border border-red-500/40'
                  }`}
                >
                  {isLaminated ? 'Laminated Steel' : 'Solid Iron (Eddy Losses!)'}
                </button>
              </div>
              <div className="text-[11px] text-slate-400">
                Operating Efficiency: <span className="font-mono text-white font-bold">{metrics.effPercent.toFixed(0)}%</span>
              </div>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => {
                setNp(500);
                setNs(25);
                setVp(230);
                setRl(5);
              }}
              className="px-2 py-1.5 text-[10px] font-medium bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-center"
            >
              Phone Adapter (11V)
            </button>
            <button
              onClick={() => {
                setNp(200);
                setNs(1000);
                setVp(230);
                setRl(100);
              }}
              className="px-2 py-1.5 text-[10px] font-medium bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-center"
            >
              Step-Up (1150V)
            </button>
            <button
              onClick={() => {
                setNp(400);
                setNs(400);
                setVp(230);
                setRl(50);
              }}
              className="px-2 py-1.5 text-[10px] font-medium bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-center"
            >
              1:1 Isolation
            </button>
          </div>
        </div>

        {/* Visualizer & Plots (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Transformer Core & Coils SVG Card */}
          <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-amber-400" />
                Soft-Iron Core Mutual Flux Linkage (<InlineMath math="\Phi_m" />)
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                <InlineMath math="\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s}" />
              </span>
            </div>

            <div className="w-full flex justify-center py-2">
              <svg width="420" height="200" viewBox="0 0 420 200" className="overflow-visible">
                {/* Iron Core Outer Rectangle */}
                <rect
                  x="80"
                  y="20"
                  width="260"
                  height="160"
                  rx="12"
                  fill="#1e293b"
                  stroke="#475569"
                  strokeWidth="3"
                />
                {/* Iron Core Inner Window cutout */}
                <rect
                  x="140"
                  y="60"
                  width="140"
                  height="80"
                  rx="6"
                  fill="#0b1021"
                  stroke="#334155"
                  strokeWidth="2"
                />

                {/* Core Laminations Visualization */}
                {isLaminated && (
                  <g stroke="#334155" strokeWidth="1" strokeDasharray="2 4">
                    <line x1="85" y1="40" x2="135" y2="40" />
                    <line x1="85" y1="70" x2="135" y2="70" />
                    <line x1="85" y1="100" x2="135" y2="100" />
                    <line x1="85" y1="130" x2="135" y2="130" />
                    <line x1="85" y1="160" x2="135" y2="160" />

                    <line x1="285" y1="40" x2="335" y2="40" />
                    <line x1="285" y1="70" x2="335" y2="70" />
                    <line x1="285" y1="100" x2="335" y2="100" />
                    <line x1="285" y1="130" x2="335" y2="130" />
                    <line x1="285" y1="160" x2="335" y2="160" />
                  </g>
                )}

                {/* Alternating Magnetic Flux Path in Core */}
                <rect
                  x="110"
                  y="40"
                  width="200"
                  height="120"
                  rx="8"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                <text x="210" y="47" fill="#38bdf8" fontSize="10" textAnchor="middle" fontWeight="bold">
                  Mutual Flux Φ(t)
                </text>

                {/* Primary Coil Windings (Left Limb, Amber) */}
                <g>
                  {[45, 65, 85, 105, 125, 145].map((y, i) => (
                    <rect
                      key={`p-${i}`}
                      x="70"
                      y={y}
                      width="75"
                      height="12"
                      rx="3"
                      fill="#b45309"
                      stroke="#fbbf24"
                      strokeWidth="1.5"
                    />
                  ))}
                  <text x="50" y="105" fill="#fbbf24" fontSize="11" fontWeight="bold" textAnchor="end">
                    Primary Np = {np}
                  </text>
                  <text x="50" y="120" fill="#cbd5e1" fontSize="9" textAnchor="end">
                    Vp = {vp} V
                  </text>
                  <text x="50" y="133" fill="#38bdf8" fontSize="9" textAnchor="end">
                    Ip = {metrics.ip.toFixed(2)} A
                  </text>
                </g>

                {/* Secondary Coil Windings (Right Limb, Cyan/Red) */}
                <g>
                  {[45, 65, 85, 105, 125, 145].map((y, i) => (
                    <rect
                      key={`s-${i}`}
                      x="275"
                      y={y}
                      width="75"
                      height="12"
                      rx="3"
                      fill="#0e7490"
                      stroke="#22d3ee"
                      strokeWidth="1.5"
                    />
                  ))}
                  <text x="370" y="105" fill="#22d3ee" fontSize="11" fontWeight="bold">
                    Secondary Ns = {ns}
                  </text>
                  <text x="370" y="120" fill="#cbd5e1" fontSize="9">
                    Vs = {metrics.vs.toFixed(1)} V
                  </text>
                  <text x="370" y="133" fill="#34d399" fontSize="9">
                    Is = {metrics.is.toFixed(2)} A
                  </text>
                </g>
              </svg>
            </div>

            <div className="w-full flex items-center justify-around text-xs text-slate-400 border-t border-slate-800 pt-2">
              <div>
                Input Power: <span className="font-mono text-amber-300 font-bold">{metrics.pp.toFixed(1)} W</span>
              </div>
              <div>
                Output Power: <span className="font-mono text-emerald-300 font-bold">{metrics.ps.toFixed(1)} W</span>
              </div>
              <div>
                Core/Copper Loss: <span className="font-mono text-red-400 font-bold">{metrics.totalLossW.toFixed(1)} W</span>
              </div>
            </div>
          </div>

          {/* Quantitative Real-Time Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Secondary Voltage</span>
              <div className="text-base font-mono font-bold text-cyan-300 mt-0.5">
                {metrics.vs.toFixed(1)} V
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="V_s = k V_p" /></span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Secondary Current</span>
              <div className="text-base font-mono font-bold text-emerald-300 mt-0.5">
                {metrics.is.toFixed(2)} A
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="I_s = V_s / R_L" /></span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Primary Current</span>
              <div className="text-base font-mono font-bold text-amber-300 mt-0.5">
                {metrics.ip.toFixed(2)} A
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="I_p \approx I_s \cdot (N_s/N_p)" /></span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Reflected Load</span>
              <div className="text-base font-mono font-bold text-purple-300 mt-0.5">
                {metrics.reflectedR.toFixed(1)} Ω
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="R_p = R_L / k^2" /></span>
            </div>
          </div>

          {/* High Voltage Grid Transmission Loss Benchmark */}
          <div className="bg-gradient-to-r from-indigo-950/40 to-slate-900 rounded-xl p-4 border border-indigo-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-300 uppercase flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-400" />
                Why the Electrical Grid Steps Up to 25 kV / 220 kV for Long-Distance Transmission
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-red-950/30 p-2.5 rounded-lg border border-red-500/30 space-y-1">
                <span className="text-red-300 font-semibold">Case A: Transmit 100 kW at 250 V</span>
                <p className="text-slate-300">
                  Line current: <InlineMath math="I = 100\text{ kW} / 250\text{ V} = 400\text{ A}" />.
                </p>
                <p className="text-red-400 font-bold font-mono">
                  Line Loss (<InlineMath math="R_{\text{line}} = 5\,\Omega" />): 800 kW!
                </p>
                <p className="text-[11px] text-slate-400">
                  Power loss exceeds total power transmitted! Cables melt.
                </p>
              </div>

              <div className="bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-500/30 space-y-1">
                <span className="text-emerald-300 font-semibold">Case B: Stepped-Up to 25,000 V (100×)</span>
                <p className="text-slate-300">
                  Line current drops 100×: <InlineMath math="I = 100\text{ kW} / 25\text{ kV} = 4.0\text{ A}" />.
                </p>
                <p className="text-emerald-400 font-bold font-mono">
                  Line Loss: 80 Watts (0.08% loss)!
                </p>
                <p className="text-[11px] text-slate-400">
                  Line losses reduced by a factor of <InlineMath math="100^2 = 10,000\times" />!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
