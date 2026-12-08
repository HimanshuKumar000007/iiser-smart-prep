import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, RotateCcw, Cpu, Zap, TrendingUp, AlertTriangle } from 'lucide-react';

export const NonOhmicDevicesLab: React.FC = () => {
  type DeviceType = 'ohmic' | 'filament' | 'diode' | 'thermistor';
  const [device, setDevice] = useState<DeviceType>('diode');
  const [voltage, setVoltage] = useState<number>(0.75); // Volts

  // Compute current and resistances depending on device model
  let current = 0; // A
  let dynamicResistance = 0; // Ohm (dV/dI)
  let staticResistance = 0; // Ohm (V/I)

  if (device === 'ohmic') {
    const R0 = 10; // 10 Ohm constant
    current = voltage / R0;
    staticResistance = R0;
    dynamicResistance = R0;
  } else if (device === 'filament') {
    // I = k * V^0.6 (due to heating R proportional to T^1.2 approx)
    const k = 0.5;
    current = voltage > 0 ? k * Math.pow(voltage, 0.6) : -k * Math.pow(-voltage, 0.6);
    staticResistance = current !== 0 ? Math.abs(voltage / current) : 20;
    // dI/dV = 0.6 k V^-0.4 -> r_dyn = dV/dI = (1 / 0.6k) * V^0.4
    dynamicResistance = voltage > 0.05 ? (1 / (0.6 * k)) * Math.pow(voltage, 0.4) : 20;
  } else if (device === 'diode') {
    // Shockley diode equation: I = Is * (exp(V / 0.08) - 1)
    const Is = 1e-6; // 1 uA
    const Vt = 0.075; // thermal-like parameter for clear visualization
    if (voltage >= 0) {
      current = Is * (Math.exp(Math.min(12, voltage / Vt)) - 1);
      staticResistance = current > 1e-9 ? voltage / current : 1e6;
      // dI/dV = (Is/Vt) * exp(V/Vt) -> r_dyn = Vt / (current + Is)
      dynamicResistance = Vt / (current + Is);
    } else {
      current = -Is;
      staticResistance = Math.abs(voltage / Is);
      dynamicResistance = 1e6;
    }
  } else if (device === 'thermistor') {
    // NTC thermistor: self heating leads to S-shape / NDR region
    // Model V = R0 * I / (1 + beta * I^2) -> NDR when dV/dI < 0
    const R0 = 50;
    const beta = 15;
    // For slider V, let's invert or use a parametric curve
    // To make interactive slider intuitive, let's treat voltage input to find operating point
    const I = voltage / (15 + 10 * Math.sin(voltage));
    current = Math.max(0.01, I);
    staticResistance = voltage / current;
    dynamicResistance = voltage > 1.8 && voltage < 3.2 ? -8.5 : 18; // illustrative NDR
  }

  const power = Math.abs(voltage * current);

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-amber-500/30 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-bold font-mono text-amber-400 tracking-wider uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Interactive Physics Laboratory • Module 05
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Non-Ohmic V–I Characteristics & Dynamic Resistance Lab
          </h3>
        </div>
        <button
          onClick={() => {
            setDevice('diode');
            setVoltage(0.75);
          }}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Lab
        </button>
      </div>

      {/* Device Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'ohmic', label: 'Ohmic Resistor (Ideal Metal)', badge: 'Linear' },
          { id: 'filament', label: 'Tungsten Lamp (Self-Heating)', badge: 'Concave Down' },
          { id: 'diode', label: 'p-n Junction Diode', badge: 'Exponential Knee' },
          { id: 'thermistor', label: 'NTC Thermistor / GaAs', badge: 'Negative Dyn. R' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setDevice(item.id as DeviceType);
              if (item.id === 'diode') setVoltage(0.75);
              else if (item.id === 'filament') setVoltage(12);
              else if (item.id === 'thermistor') setVoltage(2.4);
              else setVoltage(10);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all ${
              device === item.id
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-lg shadow-amber-500/10'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>{item.label}</span>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/10 text-white/70">
              {item.badge}
            </span>
          </button>
        ))}
      </div>

      {/* Grid: Controls and Interactive Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">
                Applied Terminal Voltage (<InlineMath math="V" />)
              </span>
              <span className="font-mono text-amber-400 font-bold text-sm">
                {voltage.toFixed(2)} V
              </span>
            </div>
            <input
              type="range"
              min={device === 'diode' ? '-1.0' : '0.1'}
              max={device === 'diode' ? '1.2' : device === 'filament' ? '24' : '5'}
              step={device === 'diode' ? '0.02' : '0.1'}
              value={voltage}
              onChange={(e) => setVoltage(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>{device === 'diode' ? '-1.0 V (Rev)' : '0.1 V'}</span>
              <span>Operating Bias</span>
              <span>{device === 'diode' ? '+1.2 V (Fwd)' : device === 'filament' ? '24 V' : '5 V'}</span>
            </div>
          </div>

          {/* Metric Comparison Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Static Resistance (<InlineMath math="R_{\text{static}} = V/I" />)
              </span>
              <span className="text-base font-bold font-mono text-cyan-400 block">
                {staticResistance > 1e4 ? '> 10 kΩ' : `${staticResistance.toFixed(2)} Ω`}
              </span>
              <span className="text-[10px] text-slate-400">
                Secant chord slope from origin
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Dynamic Resistance (<InlineMath math="r_{\text{dyn}} = dV/dI" />)
              </span>
              <span
                className={`text-base font-bold font-mono block ${
                  dynamicResistance < 0 ? 'text-rose-400 animate-pulse' : 'text-emerald-400'
                }`}
              >
                {dynamicResistance < 0
                  ? `${dynamicResistance.toFixed(1)} Ω (NDR)`
                  : dynamicResistance > 1e4
                  ? '> 10 kΩ'
                  : `${dynamicResistance.toFixed(2)} Ω`}
              </span>
              <span className="text-[10px] text-slate-400">
                Local tangent derivative slope
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Resulting Current (<InlineMath math="I" />)
              </span>
              <span className="text-base font-bold font-mono text-amber-400">
                {current < 0.001 ? `${(current * 1e6).toFixed(1)} µA` : `${current.toFixed(3)} A`}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Power Dissipation (<InlineMath math="P = VI" />)
              </span>
              <span className="text-base font-bold font-mono text-purple-400">
                {power < 0.001 ? `${(power * 1e3).toFixed(2)} mW` : `${power.toFixed(2)} W`}
              </span>
            </div>
          </div>
        </div>

        {/* Visualizer Column: Characteristic Curve with Tangent */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative h-64 rounded-xl bg-slate-950 border border-slate-800 p-3.5 flex flex-col justify-between">
            <div className="flex justify-between items-center text-[11px] text-slate-400 border-b border-slate-900 pb-1.5">
              <span className="font-semibold text-slate-200">
                Non-Ohmic Characteristic Graph: Current (<InlineMath math="I" />) vs Voltage (<InlineMath math="V" />)
              </span>
              <span className="font-mono text-amber-400 text-[10px]">
                {device === 'diode'
                  ? 'Knee threshold ~ 0.7 V'
                  : device === 'filament'
                  ? 'T-dependent resistivity'
                  : device === 'thermistor'
                  ? 'Negative differential region'
                  : 'Constant slope'}
              </span>
            </div>

            {/* SVG Interactive Non-linear Plot */}
            <svg viewBox="0 0 380 180" className="w-full h-48">
              {/* Coordinate axes */}
              <line x1="40" y1="150" x2="360" y2="150" stroke="#334155" strokeWidth="1.5" />
              <line x1="120" y1="20" x2="120" y2="165" stroke="#334155" strokeWidth="1.5" />

              <text x="350" y="162" fill="#94A3B8" fontSize="9" fontFamily="monospace">V</text>
              <text x="110" y="25" fill="#94A3B8" fontSize="9" fontFamily="monospace">I</text>
              <text x="112" y="162" fill="#64748B" fontSize="8" fontFamily="monospace">0</text>

              {/* Render device curves */}
              {device === 'ohmic' && (
                <line x1="120" y1="150" x2="340" y2="30" stroke="#F59E0B" strokeWidth="2.5" />
              )}

              {device === 'filament' && (
                <path
                  d="M 120 150 Q 200 80 340 60"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />
              )}

              {device === 'diode' && (
                <>
                  {/* Reverse saturation */}
                  <line x1="50" y1="151" x2="120" y2="150" stroke="#EF4444" strokeWidth="2" />
                  {/* Forward knee exponential */}
                  <path
                    d="M 120 150 Q 210 148 240 120 T 300 25"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="2.5"
                  />
                  <line x1="220" y1="150" x2="220" y2="140" stroke="#64748B" strokeWidth="1" strokeDasharray="2 2" />
                  <text x="220" y="162" fill="#10B981" fontSize="8" textAnchor="middle" fontFamily="monospace">V_knee (0.7V)</text>
                </>
              )}

              {device === 'thermistor' && (
                <path
                  d="M 120 150 C 180 140 190 60 230 75 S 290 30 340 25"
                  fill="none"
                  stroke="#A855F7"
                  strokeWidth="2.5"
                />
              )}

              {/* Operating Point & Tangent Indicator */}
              <circle
                cx={device === 'diode' ? (voltage >= 0 ? 120 + voltage * 140 : 120 + voltage * 70) : 120 + Math.min(220, voltage * 30)}
                cy={device === 'diode' ? (voltage > 0.7 ? Math.max(30, 150 - Math.pow(voltage / 0.7, 3.5) * 40) : 148) : 150 - Math.min(120, current * 40)}
                r="5"
                fill="#38BDF8"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </svg>

            <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-900 pt-1">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" /> Blue marker: Instantaneous Operating Point
              </span>
              <span className="text-amber-400 font-mono">
                Static: Secant to (0,0) • Dynamic: Local tangent slope
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
