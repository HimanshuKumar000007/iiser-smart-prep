import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, RotateCcw, Compass, CheckCircle2, Sliders } from 'lucide-react';

export const WheatstoneBridgeLab: React.FC = () => {
  type BridgeMode = 'wheatstone' | 'metre';
  const [bridgeMode, setBridgeMode] = useState<BridgeMode>('wheatstone');

  // Wheatstone Mode State: P/Q = R/S
  const [p, setP] = useState<number>(100); // Ohms
  const [q, setQ] = useState<number>(200); // Ohms
  const [r, setR] = useState<number>(50); // Ohms
  const [s, setS] = useState<number>(90); // Ohms (balance is at S = 100)

  // Metre Bridge State: S = R * (100 - L) / L
  const [knownR, setKnownR] = useState<number>(10); // Ohms
  const [jockeyPosCm, setJockeyPosCm] = useState<number>(40); // cm along 100 cm wire
  const [trueUnknownS] = useState<number>(15); // Ohms (actual unknown to be found)

  // Computations for Wheatstone Mode
  // Cross multiplication: P*S - Q*R
  const crossImbalance = p * s - q * r;
  const balancedS = (q * r) / p;
  const isWheatstoneBalanced = Math.abs(crossImbalance) < 0.1;
  // Normalized galvanometer deflection: from -1.0 to +1.0
  const galvoDeflection = Math.max(-1, Math.min(1, crossImbalance / 20000));

  // Computations for Metre Bridge Mode
  // Balance condition: knownR / trueUnknownS = L / (100 - L) => L_balance = 100 * R / (R + S)
  const lBalanceCm = (100 * knownR) / (knownR + trueUnknownS);
  const metreImbalance = jockeyPosCm - lBalanceCm;
  const isMetreBalanced = Math.abs(metreImbalance) < 0.5;
  const metreGalvoDeflection = Math.max(-1, Math.min(1, metreImbalance / 30));
  const measuredS = (knownR * (100 - jockeyPosCm)) / Math.max(0.1, jockeyPosCm);

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-amber-500/30 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-bold font-mono text-amber-400 tracking-wider uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Interactive Physics Laboratory • Module 12
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Wheatstone Bridge & Metre Bridge Null-Deflection Simulator
          </h3>
        </div>
        <button
          onClick={() => {
            setBridgeMode('wheatstone');
            setP(100);
            setQ(200);
            setR(50);
            setS(100);
            setJockeyPosCm(40);
          }}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset to Balance
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400 font-medium">Instrumentation Mode:</span>
        <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
          <button
            onClick={() => setBridgeMode('wheatstone')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              bridgeMode === 'wheatstone'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Four-Arm Wheatstone Bridge (\(P/Q = R/S\))
          </button>
          <button
            onClick={() => setBridgeMode('metre')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              bridgeMode === 'metre'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Metre Bridge (Slide-Wire Potentiometry)
          </button>
        </div>
      </div>

      {/* Grid: Controls and Interactive Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-3.5">
          {bridgeMode === 'wheatstone' ? (
            <>
              {/* Ratio Arms P and Q */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block font-mono">
                  Ratio Arms: P and Q
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>Arm P:</span>
                      <span className="font-mono text-amber-300 font-bold">{p} Ω</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="500"
                      step="25"
                      value={p}
                      onChange={(e) => setP(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>Arm Q:</span>
                      <span className="font-mono text-amber-300 font-bold">{q} Ω</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="500"
                      step="25"
                      value={q}
                      onChange={(e) => setQ(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  Ratio <InlineMath math="P/Q" /> = {(p / q).toFixed(3)}
                </div>
              </div>

              {/* Standard Arm R */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-semibold font-mono">Known Arm R:</span>
                  <span className="font-mono text-cyan-400 font-bold text-sm">{r} Ω</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="200"
                  step="5"
                  value={r}
                  onChange={(e) => setR(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              {/* Adjustable Resistance S (Potentiometer) */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-semibold font-mono">Tuning Arm S (Variable):</span>
                  <span className="font-mono text-emerald-400 font-bold text-sm">{s} Ω</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="300"
                  step="1"
                  value={s}
                  onChange={(e) => setS(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <button
                    onClick={() => setS(Math.round(balancedS))}
                    className="text-amber-400 font-bold hover:underline"
                  >
                    Auto-Tune to Null ({balancedS.toFixed(1)} Ω)
                  </button>
                  <span>300 Ω</span>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Metre Bridge Controls */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-semibold font-mono">Resistance Box (R):</span>
                  <span className="font-mono text-amber-400 font-bold text-sm">{knownR} Ω</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="50"
                  step="1"
                  value={knownR}
                  onChange={(e) => setKnownR(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Sliding Jockey Position */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-semibold font-mono">Jockey Position (\(\ell\)):</span>
                  <span className="font-mono text-cyan-400 font-bold text-sm">{jockeyPosCm.toFixed(1)} cm</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="95"
                  step="0.5"
                  value={jockeyPosCm}
                  onChange={(e) => setJockeyPosCm(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>0 cm (Left end)</span>
                  <button
                    onClick={() => setJockeyPosCm(parseFloat(lBalanceCm.toFixed(1)))}
                    className="text-amber-400 font-bold hover:underline"
                  >
                    Null Point (ℓ = {lBalanceCm.toFixed(1)} cm)
                  </button>
                  <span>100 cm (Right end)</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Visualizer Column: Galvanometer Deflection Needle */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative h-56 rounded-xl bg-slate-950 border border-slate-800 p-4 flex flex-col justify-between items-center">
            <div className="w-full flex justify-between items-center text-xs text-slate-400 border-b border-slate-900 pb-1.5">
              <span className="font-mono text-amber-400 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5" /> High-Sensitivity Center-Zero Galvanometer
              </span>
              <span
                className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                  (bridgeMode === 'wheatstone' ? isWheatstoneBalanced : isMetreBalanced)
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                }`}
              >
                {(bridgeMode === 'wheatstone' ? isWheatstoneBalanced : isMetreBalanced)
                  ? 'NULL DEFLECTION (I_G = 0)'
                  : 'UNBALANCED DEFLECTION'}
              </span>
            </div>

            {/* SVG Center-Zero Galvanometer Dial */}
            <svg viewBox="0 0 280 120" className="w-64 h-32 my-auto">
              {/* Dial arc */}
              <path
                d="M 40 100 A 100 100 0 0 1 240 100"
                fill="none"
                stroke="#334155"
                strokeWidth="4"
              />

              {/* Tick marks */}
              {[-30, -20, -10, 0, 10, 20, 30].map((deg) => {
                const rad = ((-90 + deg) * Math.PI) / 180;
                const x1 = 140 + 90 * Math.cos(rad);
                const y1 = 110 + 90 * Math.sin(rad);
                const x2 = 140 + 100 * Math.cos(rad);
                const y2 = 110 + 100 * Math.sin(rad);
                return (
                  <line
                    key={deg}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={deg === 0 ? '#10B981' : '#94A3B8'}
                    strokeWidth={deg === 0 ? 3 : 1.5}
                  />
                );
              })}

              {/* Zero label */}
              <text x="140" y="16" fill="#10B981" fontSize="10" textAnchor="middle" fontWeight="bold">0</text>
              <text x="50" y="105" fill="#64748B" fontSize="8" textAnchor="middle">-30</text>
              <text x="230" y="105" fill="#64748B" fontSize="8" textAnchor="middle">+30</text>

              {/* Needle pivoting from center bottom (140, 110) */}
              <g
                style={{
                  transform: `rotate(${
                    (bridgeMode === 'wheatstone' ? galvoDeflection : metreGalvoDeflection) * 35
                  }deg)`,
                  transformOrigin: '140px 110px',
                  transition: 'transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1)'
                }}
              >
                <line x1="140" y1="110" x2="140" y2="20" stroke="#F43F5E" strokeWidth="2.5" />
                <circle cx="140" cy="20" r="3" fill="#F43F5E" />
              </g>

              {/* Pivot pivot cap */}
              <circle cx="140" cy="110" r="6" fill="#0F172A" stroke="#94A3B8" strokeWidth="2" />
            </svg>

            <div className="w-full text-[11px] text-center font-mono text-slate-400 border-t border-slate-900 pt-1">
              {bridgeMode === 'wheatstone' ? (
                <span>
                  Condition: <InlineMath math="\frac{P}{Q} = \frac{R}{S}" /> ⇒ <InlineMath math={`\\frac{${p}}{${q}} = ${(p / q).toFixed(2)}`} /> vs <InlineMath math={`\\frac{${r}}{${s}} = ${(r / s).toFixed(2)}`} />
                </span>
              ) : (
                <span>
                  Measured <InlineMath math="S = R \frac{100 - \ell}{\ell}" /> = <strong className="text-white">{measuredS.toFixed(2)} Ω</strong> (True: {trueUnknownS} Ω)
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
