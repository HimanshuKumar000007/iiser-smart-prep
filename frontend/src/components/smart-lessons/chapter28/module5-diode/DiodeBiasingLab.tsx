import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { 
  Zap, 
  Activity, 
  Sliders, 
  TrendingUp, 
  RotateCw, 
  Info, 
  Layers, 
  CheckCircle2,
  Compass
} from 'lucide-react';

const VT = 0.02586; // Volts at 300K

export const DiodeBiasingLab: React.FC = () => {
  const [material, setMaterial] = useState<'Si' | 'Ge'>('Si');
  const [biasMode, setBiasMode] = useState<'forward' | 'reverse'>('forward');
  const [appliedVoltage, setAppliedVoltage] = useState<number>(0.75); // Volts
  const [seriesResistance, setSeriesResistance] = useState<number>(330); // Ohms

  const metrics = useMemo(() => {
    const isSi = material === 'Si';
    const Vk = isSi ? 0.70 : 0.30; // Knee voltage
    const Is = isSi ? 1e-12 : 2e-6; // Saturation current (A)
    const eta = isSi ? 1.5 : 1.0;
    const V0 = isSi ? 0.75 : 0.35;
    const W0 = isSi ? 0.45 : 0.65; // microns

    let Vd = 0;
    let Id = 0;
    let Vr = 0;
    let W = W0;
    let rd = 0;

    if (biasMode === 'forward') {
      const Vs = appliedVoltage;
      // Numerical solution for Vd: Vs - Vd - R * Is * (exp(Vd / (eta * VT)) - 1) = 0
      // Iterative Newton-Raphson
      let v = Math.min(Vs, Vk);
      for (let iter = 0; iter < 12; iter++) {
        const id_est = Is * (Math.exp(Math.min(25, v / (eta * VT))) - 1);
        const f = Vs - v - seriesResistance * id_est;
        const df = -1 - seriesResistance * (Is / (eta * VT)) * Math.exp(Math.min(25, v / (eta * VT)));
        const delta = f / df;
        v -= delta;
        if (Math.abs(delta) < 1e-5) break;
      }
      Vd = Math.max(0, Math.min(Vs, v));
      Id = Math.max(0, (Vs - Vd) / seriesResistance);
      Vr = Id * seriesResistance;

      // Depletion width narrows
      W = Math.max(0.05, W0 * Math.sqrt(Math.max(0.01, 1 - (Vd / V0))));
      rd = (eta * VT) / Math.max(1e-7, Id);
    } else {
      // Reverse bias: appliedVoltage is positive slider representing magnitude of reverse voltage
      const Vr_app = appliedVoltage;
      Vd = -Vr_app;
      Id = -Is; // tiny reverse saturation current
      Vr = Math.abs(Id) * seriesResistance;

      // Depletion width widens
      W = W0 * Math.sqrt(1 + (Vr_app / V0));
      rd = 1e8; // Very high
    }

    const powerD = Math.abs(Vd * Id);

    return {
      Vk,
      Is,
      Vd,
      Id,
      Vr,
      W,
      rd,
      powerD,
      isSi
    };
  }, [material, biasMode, appliedVoltage, seriesResistance]);

  return (
    <div className="my-8 rounded-2xl bg-[#090D1A] border border-amber-500/30 shadow-2xl shadow-amber-950/20 overflow-hidden">
      {/* Simulation Header */}
      <div className="bg-gradient-to-r from-amber-950/60 via-[#0E1528] to-slate-900 px-6 py-4 border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold shadow-inner">
            <Activity className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Interactive Physics Lab 28.05
              </span>
              <span className="text-xs text-slate-400 font-mono">Biasing & V–I Characteristics Rig</span>
            </div>
            <h3 className="text-lg font-bold text-white tracking-wide">
              p–n Junction Diode Biasing & Dynamic V–I Laboratory
            </h3>
          </div>
        </div>

        {/* Material & Mode Selectors */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-700/60">
            <button
              onClick={() => { setMaterial('Si'); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                material === 'Si' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Silicon (0.7V)
            </button>
            <button
              onClick={() => { setMaterial('Ge'); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                material === 'Ge' ? 'bg-purple-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Germanium (0.3V)
            </button>
          </div>

          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-700/60">
            <button
              onClick={() => { setBiasMode('forward'); setAppliedVoltage(0.75); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                biasMode === 'forward' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Forward Bias
            </button>
            <button
              onClick={() => { setBiasMode('reverse'); setAppliedVoltage(5.0); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                biasMode === 'reverse' ? 'bg-rose-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Reverse Bias
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
        {/* Left Visualization Panel (7 Cols) */}
        <div className="lg:col-span-7 p-6 flex flex-col justify-between bg-gradient-to-b from-[#0B1021] to-[#070A14]">
          {/* Circuit View */}
          <div>
            <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-300 uppercase tracking-wider">
              <span>Live DC Circuit & Depletion Width Reaction</span>
              <span className={`px-2 py-0.5 rounded font-mono ${
                biasMode === 'forward' ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-800/50' : 'bg-rose-950/50 text-rose-300 border border-rose-800/50'
              }`}>
                {biasMode === 'forward' ? 'Conducting (Low Resistance)' : 'Blocking (High Resistance)'}
              </span>
            </div>

            {/* Circuit Diagram Box */}
            <div className="relative w-full aspect-[16/9] bg-[#050811] rounded-xl border border-slate-800/80 p-4 flex flex-col justify-between overflow-hidden">
              {/* Circuit loop SVG */}
              <svg viewBox="0 0 400 180" className="w-full h-full">
                {/* Circuit wire loop */}
                <rect x="40" y="30" width="320" height="120" rx="10" fill="none" stroke="#334155" strokeWidth="3" />

                {/* Battery Source Left */}
                <g transform="translate(40, 90)">
                  {biasMode === 'forward' ? (
                    <>
                      {/* Long plate (+) on top, short plate (-) on bottom */}
                      <line x1="-15" y1="-12" x2="15" y2="-12" stroke="#10b981" strokeWidth="4" />
                      <line x1="-8" y1="12" x2="8" y2="12" stroke="#64748b" strokeWidth="5" />
                      <text x="-25" y="-10" fill="#10b981" fontSize="10" fontWeight="bold">+</text>
                      <text x="-25" y="16" fill="#94a3b8" fontSize="10" fontWeight="bold">-</text>
                    </>
                  ) : (
                    <>
                      {/* Short plate (-) on top, long plate (+) on bottom */}
                      <line x1="-8" y1="-12" x2="8" y2="-12" stroke="#64748b" strokeWidth="5" />
                      <line x1="-15" y1="12" x2="15" y2="12" stroke="#f43f5e" strokeWidth="4" />
                      <text x="-25" y="-10" fill="#94a3b8" fontSize="10" fontWeight="bold">-</text>
                      <text x="-25" y="16" fill="#f43f5e" fontSize="10" fontWeight="bold">+</text>
                    </>
                  )}
                  <text x="-32" y="2" fill="#e2e8f0" fontSize="10" textAnchor="end" fontFamily="monospace">
                    {appliedVoltage.toFixed(2)} V
                  </text>
                </g>

                {/* Series Resistor on Top */}
                <g transform="translate(200, 30)">
                  <rect x="-30" y="-10" width="60" height="20" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" rx="4" />
                  <text x="0" y="4" fill="#fbbf24" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                    R = {seriesResistance} Ω
                  </text>
                  <text x="0" y="-14" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">
                    Vr = {metrics.Vr.toFixed(2)} V
                  </text>
                </g>

                {/* Diode Symbol on Right */}
                <g transform="translate(360, 90)">
                  {/* Triangle pointing down (Anode top, Cathode bottom) */}
                  <polygon points="-12,-15 12,-15 0,8" fill={biasMode === 'forward' ? '#10b981' : '#475569'} stroke="#e2e8f0" strokeWidth="1.5" />
                  {/* Cathode bar */}
                  <line x1="-12" y1="8" x2="12" y2="8" stroke="#e2e8f0" strokeWidth="2.5" />
                  <text x="18" y="-5" fill="#f43f5e" fontSize="9" fontWeight="bold">p (Anode)</text>
                  <text x="18" y="16" fill="#38bdf8" fontSize="9" fontWeight="bold">n (Cathode)</text>
                  <text x="35" y="4" fill="#fbbf24" fontSize="9" fontFamily="monospace">
                    Vd = {metrics.Vd.toFixed(2)} V
                  </text>
                </g>

                {/* Current Flow arrows */}
                {biasMode === 'forward' && metrics.Id > 0.0001 && (
                  <g fill="#10b981">
                    <circle cx="120" cy="30" r="3" className="animate-ping" />
                    <circle cx="280" cy="30" r="3" />
                    <circle cx="360" cy="130" r="3" />
                    <circle cx="200" cy="150" r="3" />
                    <text x="200" y="140" fill="#10b981" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                      Current I = {(metrics.Id * 1000).toFixed(1)} mA (Clockwise)
                    </text>
                  </g>
                )}

                {biasMode === 'reverse' && (
                  <text x="200" y="140" fill="#f43f5e" fontSize="9" textAnchor="middle" fontFamily="monospace">
                    Reverse Saturation I_s ≈ {metrics.isSi ? 'pA (Negligible)' : 'μA'}
                  </text>
                )}
              </svg>
            </div>
          </div>

          {/* Depletion Width Physical Bar */}
          <div className="mt-4 p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="flex justify-between items-center text-xs text-slate-300 mb-1.5">
              <span>Depletion Layer Dynamic Response:</span>
              <span className="font-mono font-bold text-amber-300">
                W ≈ {metrics.W.toFixed(3)} μm {biasMode === 'forward' ? '(Narrowed)' : '(Widened)'}
              </span>
            </div>
            <div className="h-4 bg-slate-900 rounded-full overflow-hidden flex border border-slate-800">
              <div className="bg-rose-900/60 flex-1"></div>
              <div 
                className={`transition-all duration-300 ${biasMode === 'forward' ? 'bg-amber-500/80' : 'bg-rose-500/80'}`}
                style={{ width: `${Math.min(90, Math.max(10, metrics.W * 100))}%` }}
              ></div>
              <div className="bg-sky-900/60 flex-1"></div>
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
              <span>p-bulk</span>
              <span>Depletion Barrier ({biasMode === 'forward' ? 'Lowered' : 'Elevated'})</span>
              <span>n-bulk</span>
            </div>
          </div>
        </div>

        {/* Right Controls & Readouts (5 Cols) */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-[#080C1B]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4">
              <Sliders className="w-4 h-4 text-amber-400" />
              <span>Circuit & Bias Controls</span>
            </div>

            {/* Voltage Slider */}
            <div className="mb-4 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs text-slate-300">
                  {biasMode === 'forward' ? 'Forward Voltage (V_S)' : 'Reverse Voltage (|V_R|)'}
                </label>
                <span className="text-xs font-mono font-bold text-cyan-300">
                  {appliedVoltage.toFixed(2)} V
                </span>
              </div>
              <input
                type="range"
                min={biasMode === 'forward' ? 0 : 0}
                max={biasMode === 'forward' ? 2.0 : 20.0}
                step={biasMode === 'forward' ? 0.02 : 0.5}
                value={appliedVoltage}
                onChange={(e) => setAppliedVoltage(Number(e.target.value))}
                className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>0 V</span>
                <span>{biasMode === 'forward' ? 'Knee ≈ ' + metrics.Vk + 'V' : '10 V'}</span>
                <span>{biasMode === 'forward' ? '2.0 V' : '20 V'}</span>
              </div>
            </div>

            {/* Series Resistor Slider */}
            <div className="mb-5 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs text-slate-300">Series Resistance (R)</label>
                <span className="text-xs font-mono font-bold text-amber-300">{seriesResistance} Ω</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="25"
                value={seriesResistance}
                onChange={(e) => setSeriesResistance(Number(e.target.value))}
                className="w-full accent-amber-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Readouts Grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Diode Current (<InlineMath math="I_D" />)
                </span>
                <span className="text-sm font-mono font-bold text-emerald-300">
                  {biasMode === 'forward' ? (metrics.Id * 1000).toFixed(2) + ' mA' : (metrics.Id * 1e9).toFixed(2) + ' nA'}
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  {biasMode === 'forward' ? `${(metrics.Id * 1e6).toFixed(0)} μA` : 'Reverse Saturation'}
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Diode Voltage Drop (<InlineMath math="V_D" />)
                </span>
                <span className="text-sm font-mono font-bold text-cyan-300">
                  {metrics.Vd.toFixed(3)} V
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  Knee threshold: {metrics.Vk.toFixed(2)} V
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Dynamic AC Resistance (<InlineMath math="r_d" />)
                </span>
                <span className="text-sm font-mono font-bold text-amber-300">
                  {biasMode === 'forward' ? (metrics.rd > 1000 ? (metrics.rd / 1000).toFixed(1) + ' kΩ' : metrics.rd.toFixed(1) + ' Ω') : '> 100 MΩ'}
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  dV/dI slope resistance
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Power Dissipated (<InlineMath math="P_D" />)
                </span>
                <span className="text-sm font-mono font-bold text-rose-300">
                  {(metrics.powerD * 1000).toFixed(2)} mW
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  P = V_D · I_D
                </span>
              </div>
            </div>
          </div>

          {/* Key Insight */}
          <div className="mt-4 p-3 rounded-lg bg-amber-950/30 border border-amber-800/40 text-[11px] text-slate-300 leading-relaxed">
            <strong className="text-amber-300 flex items-center gap-1 mb-1 font-semibold">
              <Info className="w-3.5 h-3.5 text-amber-400" />
              IISER IAT Practical Insight:
            </strong>
            Notice how in forward bias with <InlineMath math="V_S > 0.7\text{ V}" />, the diode voltage <InlineMath math="V_D" /> clings tightly near <InlineMath math="0.7\text{ V}" /> while almost all remaining voltage appears across the series resistor (<InlineMath math="V_R \approx V_S - 0.7" />)! A series resistor is always required to prevent catastrophic thermal destruction from overcurrent.
          </div>
        </div>
      </div>
    </div>
  );
};
