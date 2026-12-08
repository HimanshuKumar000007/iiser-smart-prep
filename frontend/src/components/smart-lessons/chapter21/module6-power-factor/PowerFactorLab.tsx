import React, { useState, useMemo } from 'react';
import { Zap, RotateCcw, Sliders, Activity, ShieldCheck, Flame } from 'lucide-react';
import { InlineMath } from '../MathView';

export const PowerFactorLab: React.FC = () => {
  // Input parameters
  const [vRms, setVRms] = useState<number>(230); // Volts
  const [iRms, setIRms] = useState<number>(10); // Amperes
  const [phiDeg, setPhiDeg] = useState<number>(53.13); // Phase lag in degrees (cos phi = 0.60)
  const [applyCorrection, setApplyCorrection] = useState<boolean>(false);
  const [targetPf, setTargetPf] = useState<number>(0.95);

  const freq = 50; // Hz
  const omega = 2 * Math.PI * freq;

  // Calculations
  const metrics = useMemo(() => {
    const phiRad = (phiDeg * Math.PI) / 180;
    const initialPf = Math.cos(phiRad);
    const initialP = vRms * iRms * initialPf; // Watts
    const initialQ = vRms * iRms * Math.sin(phiRad); // VAR
    const initialS = vRms * iRms; // VA
    const initialIw = iRms * Math.abs(Math.sin(phiRad)); // Wattless current

    // Power factor correction calculation
    let effectivePf = initialPf;
    let effectiveQ = initialQ;
    let effectiveS = initialS;
    let effectiveI = iRms;
    let effectiveIw = initialIw;
    let reqC_uF = 0;

    if (applyCorrection && Math.abs(phiDeg) > 5) {
      const targetPhiRad = Math.acos(targetPf);
      const targetQ = initialP * Math.tan(targetPhiRad);
      const qCap = Math.max(0, initialQ - targetQ); // VAR provided by capacitor
      reqC_uF = (qCap / (omega * vRms * vRms)) * 1e6;

      effectivePf = targetPf;
      effectiveQ = targetQ;
      effectiveS = initialP / targetPf;
      effectiveI = effectiveS / vRms;
      effectiveIw = effectiveI * Math.sin(targetPhiRad);
    }

    // Transmission cable loss comparison (assuming R_line = 0.5 ohm)
    const rLine = 0.5;
    const initialLoss = iRms * iRms * rLine;
    const correctedLoss = effectiveI * effectiveI * rLine;
    const lossSavedPercent = initialLoss > 0 ? ((initialLoss - correctedLoss) / initialLoss) * 100 : 0;

    return {
      phiRad,
      initialPf,
      initialP,
      initialQ,
      initialS,
      initialIw,
      effectivePf,
      effectiveQ,
      effectiveS,
      effectiveI,
      effectiveIw,
      reqC_uF,
      initialLoss,
      correctedLoss,
      lossSavedPercent
    };
  }, [vRms, iRms, phiDeg, applyCorrection, targetPf, omega]);

  // Waveform points for SVG plotting
  const wavePoints = useMemo(() => {
    const pointsV: string[] = [];
    const pointsI: string[] = [];
    const pointsP: string[] = [];
    const width = 480;
    const height = 180;
    const centerY = height / 2;
    const cycles = 2;

    const vPeak = vRms * Math.sqrt(2);
    const iPeak = metrics.effectiveI * Math.sqrt(2);
    const vScale = 60 / vPeak;
    const iScale = 60 / (iPeak > 0 ? iPeak : 1);
    const effPhiRad = Math.acos(Math.min(1, Math.max(0, metrics.effectivePf)));

    for (let x = 0; x <= width; x += 4) {
      const tNorm = (x / width) * cycles * 2 * Math.PI;
      const valV = vPeak * Math.sin(tNorm);
      const valI = iPeak * Math.sin(tNorm - effPhiRad);
      const valP = (valV * valI) / (vPeak * iPeak || 1); // Normalized instantaneous power

      const yV = centerY - valV * vScale;
      const yI = centerY - valI * iScale;
      const yP = centerY - valP * 55;

      pointsV.push(`${x},${yV.toFixed(1)}`);
      pointsI.push(`${x},${yI.toFixed(1)}`);
      pointsP.push(`${x},${yP.toFixed(1)}`);
    }

    return {
      vPath: pointsV.join(' '),
      iPath: pointsI.join(' '),
      pPath: pointsP.join(' ')
    };
  }, [vRms, metrics.effectiveI, metrics.effectivePf]);

  return (
    <div className="bg-[#0b1021] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
              Virtual Physics Laboratory
            </span>
            <span className="text-xs text-slate-400">Simulation 21.06</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            AC Power Triangle & Power Factor Correction Simulator
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Analyze active, reactive, and apparent power, watch the alternating power waveform <InlineMath math="p(t)" />, and eliminate industrial cable heating with parallel shunt capacitance.
          </p>
        </div>

        <button
          onClick={() => {
            setVRms(230);
            setIRms(10);
            setPhiDeg(53.13);
            setApplyCorrection(false);
            setTargetPf(0.95);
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
                AC Source & Load Parameters
              </span>
            </div>

            {/* V_rms Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Source Voltage (<InlineMath math="V_{\text{rms}}" />)</span>
                <span className="font-mono text-amber-300 font-semibold">{vRms} V</span>
              </div>
              <input
                type="range"
                min="50"
                max="400"
                step="5"
                value={vRms}
                onChange={(e) => setVRms(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* I_rms Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Total Current (<InlineMath math="I_{\text{rms}}" />)</span>
                <span className="font-mono text-cyan-300 font-semibold">{iRms} A</span>
              </div>
              <input
                type="range"
                min="1"
                max="25"
                step="0.5"
                value={iRms}
                onChange={(e) => setIRms(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Phase Angle Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Phase Lag Angle (<InlineMath math="\phi" />)</span>
                <span className="font-mono text-emerald-300 font-semibold">
                  {phiDeg.toFixed(1)}° (<InlineMath math="\cos\phi=" /> {Math.cos((phiDeg * Math.PI) / 180).toFixed(2)})
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="85"
                step="1"
                value={phiDeg}
                onChange={(e) => setPhiDeg(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>0° (Resistive)</span>
                <span>45°</span>
                <span>85° (Inductive)</span>
              </div>
            </div>

            {/* Industrial Power Factor Correction Module */}
            <div className="pt-3 border-t border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Industrial PF Correction
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyCorrection}
                    onChange={(e) => setApplyCorrection(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                </label>
              </div>

              {applyCorrection && (
                <div className="bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-500/30 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Target Power Factor:</span>
                    <span className="font-mono text-emerald-300 font-bold">{targetPf.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.80"
                    max="0.99"
                    step="0.01"
                    value={targetPf}
                    onChange={(e) => setTargetPf(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                  />
                  <div className="text-[11px] text-emerald-400 flex items-center justify-between pt-1">
                    <span>Required Parallel <InlineMath math="C" />:</span>
                    <span className="font-mono font-bold text-white bg-emerald-900/60 px-1.5 py-0.5 rounded border border-emerald-500/40">
                      {metrics.reqC_uF.toFixed(1)} μF
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => {
                setPhiDeg(0);
                setApplyCorrection(false);
              }}
              className="px-2 py-1.5 text-[11px] font-medium bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-center"
            >
              Pure R (pf = 1.0)
            </button>
            <button
              onClick={() => {
                setPhiDeg(53.13);
                setApplyCorrection(false);
              }}
              className="px-2 py-1.5 text-[11px] font-medium bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-center"
            >
              Motor (pf = 0.60)
            </button>
            <button
              onClick={() => {
                setPhiDeg(84.26);
                setApplyCorrection(false);
              }}
              className="px-2 py-1.5 text-[11px] font-medium bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-center"
            >
              Choke (pf = 0.10)
            </button>
          </div>
        </div>

        {/* Visualizer & Plots (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Power Triangle SVG Card */}
            <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-amber-400" />
                  Power Triangle (<InlineMath math="\vec{S} = P + jQ" />)
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  <InlineMath math="S^2 = P^2 + Q^2" />
                </span>
              </div>

              <div className="w-full flex justify-center py-2">
                <svg width="280" height="180" viewBox="0 0 280 180" className="overflow-visible">
                  {/* Grid / Axis reference */}
                  <line x1="20" y1="150" x2="270" y2="150" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="40" y1="20" x2="40" y2="170" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Horizontal Base: Active Power P */}
                  <line
                    x1="40"
                    y1="150"
                    x2={40 + Math.min(200, (metrics.initialP / 3000) * 160 + 50)}
                    y2="150"
                    stroke="#fbbf24"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <text
                    x={40 + Math.min(200, (metrics.initialP / 3000) * 160 + 50) / 2}
                    y="166"
                    fill="#fbbf24"
                    fontSize="11"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    P = {(metrics.initialP / 1000).toFixed(2)} kW
                  </text>

                  {/* Vertical Side: Reactive Power Q */}
                  <line
                    x1={40 + Math.min(200, (metrics.initialP / 3000) * 160 + 50)}
                    y1="150"
                    x2={40 + Math.min(200, (metrics.initialP / 3000) * 160 + 50)}
                    y2={150 - Math.min(120, (metrics.effectiveQ / 3000) * 130 + 10)}
                    stroke="#ef4444"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <text
                    x={40 + Math.min(200, (metrics.initialP / 3000) * 160 + 50) + 8}
                    y={150 - Math.min(120, (metrics.effectiveQ / 3000) * 130 + 10) / 2}
                    fill="#ef4444"
                    fontSize="11"
                    fontWeight="bold"
                  >
                    Q = {(metrics.effectiveQ / 1000).toFixed(2)} kVAR
                  </text>

                  {/* Hypotenuse: Apparent Power S */}
                  <line
                    x1="40"
                    y1="150"
                    x2={40 + Math.min(200, (metrics.initialP / 3000) * 160 + 50)}
                    y2={150 - Math.min(120, (metrics.effectiveQ / 3000) * 130 + 10)}
                    stroke="#38bdf8"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <text
                    x={20 + Math.min(200, (metrics.initialP / 3000) * 160 + 50) / 2}
                    y={140 - Math.min(120, (metrics.effectiveQ / 3000) * 130 + 10) / 2}
                    fill="#38bdf8"
                    fontSize="11"
                    fontWeight="bold"
                  >
                    S = {(metrics.effectiveS / 1000).toFixed(2)} kVA
                  </text>

                  {/* Angle Arc */}
                  <path
                    d="M 75 150 A 35 35 0 0 0 65 135"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="1.5"
                  />
                  <text x="82" y="145" fill="#10b981" fontSize="10" fontWeight="bold">
                    φ
                  </text>
                </svg>
              </div>

              <div className="w-full text-center text-xs text-slate-400 mt-1">
                Power Factor <InlineMath math="\cos\phi = P/S" /> ={' '}
                <span className="font-mono text-emerald-400 font-bold">
                  {metrics.effectivePf.toFixed(3)}
                </span>
              </div>
            </div>

            {/* Instantaneous Power Waveform p(t) */}
            <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-cyan-400" />
                    Waveforms: <span className="text-amber-400">v(t)</span>, <span className="text-cyan-400">i(t)</span>, & <span className="text-emerald-400">p(t)</span>
                  </span>
                </div>
                <div className="text-[10px] text-slate-400">
                  Notice that <InlineMath math="p(t)" /> oscillates at <InlineMath math="2\omega = 100\text{ Hz}" />! Shaded negative lobes represent energy returned to source.
                </div>
              </div>

              <div className="w-full flex justify-center py-2">
                <svg width="280" height="120" viewBox="0 0 480 180" className="w-full h-auto">
                  {/* Zero line */}
                  <line x1="0" y1="90" x2="480" y2="90" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
                  
                  {/* Voltage curve */}
                  <path d={`M ${wavePoints.vPath}`} fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeOpacity="0.6" />
                  
                  {/* Current curve */}
                  <path d={`M ${wavePoints.iPath}`} fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.6" />
                  
                  {/* Instantaneous Power Curve */}
                  <path d={`M ${wavePoints.pPath}`} fill="none" stroke="#10b981" strokeWidth="2.5" />
                </svg>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-around text-[10px] text-slate-400 pt-1 border-t border-slate-800">
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-1 bg-amber-400 rounded-full inline-block"></span>
                  <span><InlineMath math="v(t)" /> (V)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-1 bg-cyan-400 rounded-full inline-block"></span>
                  <span><InlineMath math="i(t)" /> (A)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-1 bg-emerald-400 rounded-full inline-block"></span>
                  <span className="font-semibold text-emerald-300"><InlineMath math="p(t)" /> (W)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quantitative Real-Time Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Active Power (True)</span>
              <div className="text-base font-mono font-bold text-amber-300 mt-0.5">
                {(metrics.initialP / 1000).toFixed(2)} kW
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="P = V I \cos\phi" /></span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Reactive Power (Wattless)</span>
              <div className="text-base font-mono font-bold text-red-400 mt-0.5">
                {(metrics.effectiveQ / 1000).toFixed(2)} kVAR
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="Q = V I \sin\phi" /></span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Apparent Power</span>
              <div className="text-base font-mono font-bold text-sky-400 mt-0.5">
                {(metrics.effectiveS / 1000).toFixed(2)} kVA
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="S = V_{\text{rms}} I_{\text{rms}}" /></span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Line Current</span>
              <div className="text-base font-mono font-bold text-emerald-300 mt-0.5">
                {metrics.effectiveI.toFixed(1)} A
              </div>
              <span className="text-[10px] text-slate-500">
                {applyCorrection ? `Down from ${iRms} A!` : 'Uncorrected'}
              </span>
            </div>
          </div>

          {/* Industrial Transmission Efficiency Alert */}
          <div className="bg-gradient-to-r from-amber-950/30 to-red-950/20 rounded-xl p-3.5 border border-amber-500/30 flex items-start gap-3">
            <Flame className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <div className="font-semibold text-amber-300 flex items-center justify-between">
                <span>Transmission Cable Joule Heating (<InlineMath math="P_{\text{loss}} = I^2 R_{\text{line}}" />):</span>
                {applyCorrection && (
                  <span className="text-emerald-400 font-bold bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-500/40">
                    Saved {metrics.lossSavedPercent.toFixed(1)}% Line Losses!
                  </span>
                )}
              </div>
              <p className="text-slate-300">
                Line loss with <InlineMath math="R_{\text{line}} = 0.5\,\Omega" />:{' '}
                <span className="font-mono text-red-300 font-bold">{metrics.correctedLoss.toFixed(1)} W</span>{' '}
                {applyCorrection && (
                  <span className="text-slate-400">(reduced from {metrics.initialLoss.toFixed(1)} W before power factor correction)</span>
                )}. This is why electric utilities penalize industrial customers with low power factors!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
