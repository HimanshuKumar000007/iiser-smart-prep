import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { 
  Activity, 
  Zap, 
  Sliders, 
  RotateCw, 
  TrendingUp, 
  CheckCircle2, 
  Info, 
  Layers,
  Cpu,
  Flame
} from 'lucide-react';

export const RectifierLab: React.FC = () => {
  const [topology, setTopology] = useState<'half' | 'bridge' | 'filter'>('bridge');
  const [peakVoltage, setPeakVoltage] = useState<number>(15); // Vm (Volts)
  const [frequency, setFrequency] = useState<number>(50); // Hz
  const [loadResistance, setLoadResistance] = useState<number>(500); // Ohms
  const [filterCapacitance, setFilterCapacitance] = useState<number>(220); // uF

  const metrics = useMemo(() => {
    const Vm = peakVoltage;
    const f = frequency;
    const R = loadResistance;
    const C_F = filterCapacitance * 1e-6; // Farads

    let Vdc = 0;
    let Vrms = 0;
    let rippleFactor = 0;
    let rippleFreq = 0;
    let efficiency = 0;
    let piv = 0;
    let peakRipple = 0;

    if (topology === 'half') {
      Vdc = Vm / Math.PI;
      Vrms = Vm / 2;
      rippleFactor = 1.21;
      rippleFreq = f;
      efficiency = 40.6;
      piv = Vm;
      peakRipple = Vm;
    } else if (topology === 'bridge') {
      Vdc = (2 * Vm) / Math.PI;
      Vrms = Vm / Math.SQRT2;
      rippleFactor = 0.482;
      rippleFreq = 2 * f;
      efficiency = 81.2;
      piv = Vm;
      peakRipple = Vm;
    } else {
      // Full-wave with Capacitor Filter
      rippleFreq = 2 * f;
      const Idc_approx = (2 * Vm / Math.PI) / R;
      // Vr(p-p) = Idc / (2*f*C)
      peakRipple = Idc_approx / (rippleFreq * C_F);
      peakRipple = Math.min(Vm * 0.9, peakRipple); // practical ceiling
      Vdc = Vm - (peakRipple / 2);
      Vrms = Math.sqrt(Vdc * Vdc + Math.pow(peakRipple / (2 * Math.sqrt(3)), 2));
      rippleFactor = 1 / (4 * Math.sqrt(3) * f * C_F * R);
      efficiency = 90.0;
      piv = Vm;
    }

    const Idc = Vdc / R;
    const Pdc = Vdc * Idc;

    return {
      Vm,
      f,
      Vdc,
      Vrms,
      Idc,
      Pdc,
      rippleFactor,
      rippleFreq,
      efficiency,
      piv,
      peakRipple
    };
  }, [topology, peakVoltage, frequency, loadResistance, filterCapacitance]);

  // Generate SVG waveform paths for dual-trace scope
  const waveformPaths = useMemo(() => {
    const width = 500;
    const height = 180;
    const midY = 90;
    const scaleY = (midY - 15) / Math.max(1, metrics.Vm);
    const periods = 2; // display 2 full AC cycles

    let inPath = `M 0 ${midY}`;
    let outPath = `M 0 ${midY}`;

    const numPoints = 250;
    for (let i = 0; i <= numPoints; i++) {
      const x = (i / numPoints) * width;
      const theta = (i / numPoints) * (periods * 2 * Math.PI);
      const v_in = metrics.Vm * Math.sin(theta);
      const y_in = midY - v_in * scaleY;
      inPath += ` L ${x.toFixed(1)} ${y_in.toFixed(1)}`;

      let v_out = 0;
      if (topology === 'half') {
        v_out = Math.max(0, v_in);
      } else if (topology === 'bridge') {
        v_out = Math.abs(v_in);
      } else {
        // Filtered: exponential decay from peak
        const cycleFraction = (theta % Math.PI) / Math.PI;
        const decay = Math.exp(-cycleFraction * (Math.PI / (2 * Math.PI * metrics.f * (filterCapacitance * 1e-6) * loadResistance)));
        v_out = Math.max(Math.abs(v_in), metrics.Vm * (1 - (metrics.peakRipple / metrics.Vm) * cycleFraction));
      }
      const y_out = midY - v_out * scaleY;
      outPath += ` L ${x.toFixed(1)} ${y_out.toFixed(1)}`;
    }

    return { inPath, outPath };
  }, [metrics, topology, filterCapacitance, loadResistance]);

  return (
    <div className="my-8 rounded-2xl bg-[#090D1A] border border-cyan-500/30 shadow-2xl shadow-cyan-950/20 overflow-hidden">
      {/* Simulation Header */}
      <div className="bg-gradient-to-r from-cyan-950/60 via-[#0E1528] to-slate-900 px-6 py-4 border-b border-cyan-500/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold shadow-inner">
            <RotateCw className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Interactive Physics Lab 28.06
              </span>
              <span className="text-xs text-slate-400 font-mono">AC-to-DC Rectifier & Filter Studio</span>
            </div>
            <h3 className="text-lg font-bold text-white tracking-wide">
              AC-to-DC Rectifier Waveforms & Smoothing Filter Laboratory
            </h3>
          </div>
        </div>

        {/* Rectifier Topology Buttons */}
        <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-700/60">
          <button
            onClick={() => setTopology('half')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              topology === 'half' ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Half-Wave (1 Diode)
          </button>
          <button
            onClick={() => setTopology('bridge')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              topology === 'bridge' ? 'bg-amber-400 text-slate-950 font-bold shadow-md shadow-amber-400/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Full-Wave Bridge (4 Diodes)
          </button>
          <button
            onClick={() => setTopology('filter')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              topology === 'filter' ? 'bg-emerald-400 text-slate-950 font-bold shadow-md shadow-emerald-400/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Bridge + Capacitor Filter
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
        {/* Left Visualization Panel (7 Cols) */}
        <div className="lg:col-span-7 p-6 flex flex-col justify-between bg-gradient-to-b from-[#0B1021] to-[#070A14]">
          <div>
            <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-300 uppercase tracking-wider">
              <span>Dual-Trace Oscilloscope (AC Input vs Rectified DC Output)</span>
              <div className="flex items-center gap-3 text-[11px] font-mono">
                <span className="flex items-center gap-1.5 text-sky-400">
                  <span className="w-2.5 h-0.5 bg-sky-400"></span> Input AC
                </span>
                <span className="flex items-center gap-1.5 text-amber-300">
                  <span className="w-2.5 h-1 bg-amber-400 rounded-sm"></span> Output DC
                </span>
              </div>
            </div>

            {/* Oscilloscope Screen Box */}
            <div className="relative w-full aspect-[16/9] bg-[#03060E] rounded-xl border border-slate-800/80 p-3 flex flex-col justify-between overflow-hidden shadow-inner">
              {/* Graticule Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:25px_25px]"></div>

              {/* Zero Volt Baseline */}
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 border-b border-slate-700/40"></div>

              {/* Waveform SVG */}
              <svg viewBox="0 0 500 180" className="w-full h-full relative z-10">
                {/* Input AC Waveform (Cyan) */}
                <path
                  d={waveformPaths.inPath}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                  className="opacity-70"
                />

                {/* Output Waveform (Amber / Emerald) */}
                <path
                  d={waveformPaths.outPath}
                  fill="none"
                  stroke={topology === 'filter' ? '#10b981' : '#f59e0b'}
                  strokeWidth="2.5"
                />

                {/* Annotation Badges on Scope */}
                <text x="15" y="25" fill="#38bdf8" fontSize="10" fontFamily="monospace">
                  CH1: {metrics.Vm.toFixed(1)} V_peak @ {metrics.f} Hz
                </text>
                <text x="15" y="42" fill={topology === 'filter' ? '#10b981' : '#fbbf24'} fontSize="10" fontFamily="monospace" fontWeight="bold">
                  CH2: V_DC = {metrics.Vdc.toFixed(2)} V (Ripple = {(metrics.rippleFactor * 100).toFixed(1)}%)
                </text>
                <text x="485" y="165" fill="#94a3b8" fontSize="9" textAnchor="end" fontFamily="monospace">
                  f_ripple = {metrics.rippleFreq} Hz
                </text>
              </svg>
            </div>
          </div>

          {/* Quick Rectifier Mode Summary Card */}
          <div className="mt-4 p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs">
            <div className="space-y-0.5">
              <span className="font-semibold text-white block">
                {topology === 'half' ? 'Half-Wave Conduction:' : topology === 'bridge' ? 'Full-Wave Bridge Conduction:' : 'Capacitor Smoothing Action:'}
              </span>
              <span className="text-[11px] text-slate-400">
                {topology === 'half'
                  ? 'Only conducts during positive half-cycle. Negative half-cycle is blocked.'
                  : topology === 'bridge'
                  ? 'D1 & D3 conduct on positive half-cycle; D2 & D4 conduct on negative half-cycle.'
                  : 'Capacitor charges at peaks and discharges slowly into load resistor during valleys.'}
              </span>
            </div>
            <span className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-cyan-300 font-mono text-[11px] shrink-0 ml-3">
              PIV = {metrics.piv.toFixed(0)} V
            </span>
          </div>
        </div>

        {/* Right Controls & Readouts (5 Cols) */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-[#080C1B]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>Input & Circuit Parameters</span>
            </div>

            {/* Slider 1: Peak AC Voltage Vm */}
            <div className="mb-4 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs text-slate-300">Peak AC Voltage (<InlineMath math="V_m" />)</label>
                <span className="text-xs font-mono font-bold text-cyan-300">{peakVoltage} V</span>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                step="1"
                value={peakVoltage}
                onChange={(e) => setPeakVoltage(Number(e.target.value))}
                className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>5 V</span>
                <span>V_RMS = {(peakVoltage / Math.SQRT2).toFixed(1)} V</span>
                <span>30 V</span>
              </div>
            </div>

            {/* Slider 2: Load Resistance R_L */}
            <div className="mb-4 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs text-slate-300">Load Resistance (<InlineMath math="R_L" />)</label>
                <span className="text-xs font-mono font-bold text-amber-300">{loadResistance} Ω</span>
              </div>
              <input
                type="range"
                min="100"
                max="2000"
                step="50"
                value={loadResistance}
                onChange={(e) => setLoadResistance(Number(e.target.value))}
                className="w-full accent-amber-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Slider 3: Filter Capacitance C (Active in filtered mode) */}
            {topology === 'filter' && (
              <div className="mb-4 bg-emerald-950/20 p-3.5 rounded-xl border border-emerald-500/30 animate-fadeIn">
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs text-emerald-300 font-medium">Filter Capacitance (<InlineMath math="C" />)</label>
                  <span className="text-xs font-mono font-bold text-emerald-300">{filterCapacitance} μF</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="1000"
                  step="20"
                  value={filterCapacitance}
                  onChange={(e) => setFilterCapacitance(Number(e.target.value))}
                  className="w-full accent-emerald-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                  <span>20 μF (High Ripple)</span>
                  <span>RC = {((filterCapacitance * 1e-6) * loadResistance * 1000).toFixed(0)} ms</span>
                  <span>1000 μF (Ultra Smooth)</span>
                </div>
              </div>
            )}

            {/* Readouts Grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Average DC Voltage (<InlineMath math="V_{\text{DC}}" />)
                </span>
                <span className="text-sm font-mono font-bold text-emerald-300">
                  {metrics.Vdc.toFixed(2)} V
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  {topology === 'half' ? 'Vm / π' : topology === 'bridge' ? '2Vm / π' : 'Filtered DC'}
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Ripple Factor (<InlineMath math="\gamma" />)
                </span>
                <span className="text-sm font-mono font-bold text-amber-300">
                  {(metrics.rippleFactor * 100).toFixed(1)}%
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  γ = {metrics.rippleFactor.toFixed(3)}
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Rectification Efficiency (<InlineMath math="\eta" />)
                </span>
                <span className="text-sm font-mono font-bold text-cyan-300">
                  {metrics.efficiency.toFixed(1)}%
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  {topology === 'half' ? 'Max 40.6%' : 'Max 81.2%'}
                </span>
              </div>

              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800/80">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                  Ripple Frequency (<InlineMath math="f_{\text{ripple}}" />)
                </span>
                <span className="text-sm font-mono font-bold text-purple-300">
                  {metrics.rippleFreq} Hz
                </span>
                <span className="text-[10px] text-slate-500 block font-mono">
                  {topology === 'half' ? 'f_in (50 Hz)' : '2 f_in (100 Hz)'}
                </span>
              </div>
            </div>
          </div>

          {/* IISER Key Insight Box */}
          <div className="mt-4 p-3 rounded-lg bg-cyan-950/30 border border-cyan-800/40 text-[11px] text-slate-300 leading-relaxed">
            <strong className="text-cyan-300 flex items-center gap-1 mb-1 font-semibold">
              <Info className="w-3.5 h-3.5 text-cyan-400" />
              IISER Aptitude Test High-Yield Rule:
            </strong>
            The ripple frequency of a <strong>Half-Wave Rectifier</strong> equals the input AC frequency (<InlineMath math="f_{\text{ripple}} = f = 50\text{ Hz}" />), whereas for a <strong>Full-Wave Rectifier</strong>, it is exactly <strong>double</strong> the input frequency (<InlineMath math="f_{\text{ripple}} = 2f = 100\text{ Hz}" />). This makes full-wave ripple twice as easy to filter out with smaller capacitors!
          </div>
        </div>
      </div>
    </div>
  );
};
