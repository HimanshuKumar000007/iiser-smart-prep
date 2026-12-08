import { useState } from 'react';
import { Gauge, RotateCcw, Sliders, Check, Sparkles } from 'lucide-react';

export function TemperatureScaleLab() {
  // Master temperature stored in Celsius
  const [celsius, setCelsius] = useState<number>(25.0);
  const [customLFP, setCustomLFP] = useState<number>(10); // Custom scale X LFP
  const [customUFP, setCustomUFP] = useState<number>(110); // Custom scale X UFP

  // Standard conversions
  const kelvin = celsius + 273.15;
  const fahrenheit = (celsius * 9) / 5 + 32;
  const rankine = (celsius + 273.15) * 1.8;

  // Custom scale X: (X - LFP)/(UFP - LFP) = C / 100
  const customSpan = customUFP - customLFP;
  const customX = customLFP + (celsius / 100) * customSpan;

  // Presets
  const presets = [
    { label: 'Absolute Zero', c: -273.15, desc: 'All classical motion ceases' },
    { label: 'Liquid N₂', c: -195.79, desc: 'Cryogenic boiling point' },
    { label: 'Dry Ice (CO₂)', c: -78.5, desc: 'Sublimation point at 1 atm' },
    { label: 'Coincidence (C=F)', c: -40.0, desc: '-40°C = -40°F' },
    { label: 'Ice Point', c: 0.0, desc: 'Standard ice-water equilibrium' },
    { label: 'Triple Point', c: 0.01, desc: 'Modern SI standard (273.16 K)' },
    { label: 'Room Temp', c: 25.0, desc: 'Standard lab ambient' },
    { label: 'Human Body', c: 37.0, desc: 'Core body temperature' },
    { label: 'Boiling Water', c: 100.0, desc: 'Steam point at 1 atm' },
    { label: 'Gold Melting', c: 1064.18, desc: 'High-temperature calibration' }
  ];

  // Visual column height: 0% at -273.15°C, 100% at +300°C
  const columnPercent = Math.min(100, Math.max(0, ((celsius + 273.15) / (300 + 273.15)) * 100));

  const handleReset = () => {
    setCelsius(25.0);
    setCustomLFP(10);
    setCustomUFP(110);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Gauge className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Universal Thermometry &amp; Temperature Scale Simulator
            </h4>
            <p className="text-[11.5px] text-white/50">
              Synchronized multi-scale conversion: <span className="text-amber-300 font-mono">C/100 = (F - 32)/180 = (K - 273.15)/100 = (X - LFP)/(UFP - LFP)</span>
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-all cursor-pointer self-start sm:self-auto"
          title="Reset to 25°C"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Preset Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider shrink-0 mr-1">
          Key Benchmarks:
        </span>
        {presets.map((p) => (
          <button
            key={p.label}
            onClick={() => setCelsius(p.c)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer border ${
              Math.abs(celsius - p.c) < 0.1
                ? 'bg-amber-500 text-black font-bold border-amber-400 shadow-md'
                : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
            }`}
          >
            {p.label} ({p.c}°C)
          </button>
        ))}
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Thermometer Visualizer Column */}
        <div className="lg:col-span-4 p-4 rounded-xl bg-[#090D22]/80 border border-white/10 flex flex-col items-center justify-center space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
            Physical Liquid-in-Glass Column
          </span>

          <div className="flex items-center gap-6 h-60 py-2">
            {/* Scale Markings */}
            <div className="flex flex-col justify-between h-full text-[10px] font-mono text-white/40 text-right">
              <span>+300°C</span>
              <span>+200°C</span>
              <span>+100°C (Steam)</span>
              <span>0°C (Ice)</span>
              <span>-100°C</span>
              <span>-200°C</span>
              <span>-273.15°C (0 K)</span>
            </div>

            {/* Glass Tube */}
            <div className="relative w-7 h-full rounded-full bg-white/5 border-2 border-white/20 p-1 flex flex-col justify-end overflow-hidden shadow-inner">
              {/* Mercury liquid column */}
              <div
                className="w-full rounded-b-full bg-gradient-to-t from-red-600 via-amber-500 to-amber-300 transition-all duration-150 shadow-lg shadow-amber-500/30"
                style={{ height: `${columnPercent}%` }}
              />
              {/* Bulb at bottom */}
              <div className="absolute -bottom-2 -left-1 w-9 h-9 rounded-full bg-red-600 border border-red-400/50 -z-10 shadow-md" />
            </div>

            {/* Readout at level */}
            <div className="flex flex-col justify-center text-xs font-mono text-amber-300">
              <span className="text-[10px] text-white/40">Active Height:</span>
              <span className="text-base font-bold">{columnPercent.toFixed(1)}%</span>
              <span className="text-[10px] text-white/50">Above Abs Zero</span>
            </div>
          </div>
        </div>

        {/* Master Slider & Live Scale Cards */}
        <div className="lg:col-span-8 space-y-4">
          {/* Main Slider */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-white font-sans">Set Absolute Temperature:</span>
              <span className="font-mono text-amber-300 text-sm font-bold">
                {celsius.toFixed(2)}°C | {kelvin.toFixed(2)} K
              </span>
            </div>
            <input
              type="range"
              min="-273.15"
              max="300"
              step="0.5"
              value={celsius}
              onChange={(e) => setCelsius(parseFloat(e.target.value))}
              className="w-full accent-amber-500 h-2 bg-white/10 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-white/40">
              <span>-273.15°C (Abs Zero)</span>
              <span>0°C (Ice)</span>
              <span>100°C (Boiling)</span>
              <span>+300°C</span>
            </div>
          </div>

          {/* Synchronized 4-Scale Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/30 text-center">
              <span className="text-[10px] font-mono font-bold text-amber-400 block uppercase">Celsius (°C)</span>
              <span className="text-base sm:text-lg font-bold font-mono text-white">{celsius.toFixed(2)}°</span>
              <span className="text-[10px] text-white/40 block">LFP: 0° | UFP: 100°</span>
            </div>
            <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/30 text-center">
              <span className="text-[10px] font-mono font-bold text-cyan-400 block uppercase">Kelvin (K)</span>
              <span className="text-base sm:text-lg font-bold font-mono text-white">{kelvin.toFixed(2)} K</span>
              <span className="text-[10px] text-white/40 block">LFP: 273.15 | UFP: 373.15</span>
            </div>
            <div className="p-3 rounded-xl bg-[#090D22] border border-purple-500/30 text-center">
              <span className="text-[10px] font-mono font-bold text-purple-400 block uppercase">Fahrenheit (°F)</span>
              <span className="text-base sm:text-lg font-bold font-mono text-white">{fahrenheit.toFixed(2)}°</span>
              <span className="text-[10px] text-white/40 block">LFP: 32° | UFP: 212°</span>
            </div>
            <div className="p-3 rounded-xl bg-[#090D22] border border-emerald-500/30 text-center">
              <span className="text-[10px] font-mono font-bold text-emerald-400 block uppercase">Rankine (°R)</span>
              <span className="text-base sm:text-lg font-bold font-mono text-white">{rankine.toFixed(2)}°</span>
              <span className="text-[10px] text-white/40 block">LFP: 491.67° | UFP: 671.67°</span>
            </div>
          </div>

          {/* Custom Arbitrary Scale X Configurator */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs font-sans">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-400 font-mono">Arbitrary Faulty / Custom Scale (°X):</span>
              <span className="font-mono text-emerald-300 font-bold text-sm">
                Reading = {customX.toFixed(2)}°X
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-white/70">
              <div>
                <span className="text-[11px] block">Lower Fixed Point (LFP): {customLFP}°X</span>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={customLFP}
                  onChange={(e) => setCustomLFP(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>
              <div>
                <span className="text-[11px] block">Upper Fixed Point (UFP): {customUFP}°X</span>
                <input
                  type="range"
                  min="60"
                  max="250"
                  value={customUFP}
                  onChange={(e) => setCustomUFP(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Numerical Ratio Verification Box */}
      <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-white/80 space-y-1">
        <span className="text-amber-400 font-bold block">Live Linear Calibration Ratio Verification:</span>
        <div className="flex flex-wrap items-center gap-3 text-white/70">
          <span>C/100 = {((celsius - 0) / 100).toFixed(4)}</span>
          <span>=</span>
          <span>(F - 32)/180 = {((fahrenheit - 32) / 180).toFixed(4)}</span>
          <span>=</span>
          <span>(K - 273.15)/100 = {((kelvin - 273.15) / 100).toFixed(4)}</span>
          <span>=</span>
          <span>(X - {customLFP})/{customSpan} = {((customX - customLFP) / customSpan).toFixed(4)}</span>
        </div>
      </div>
    </div>
  );
}
