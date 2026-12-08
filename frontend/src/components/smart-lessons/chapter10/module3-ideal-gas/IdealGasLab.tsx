import { useState } from 'react';
import { Gauge, RotateCcw, Sliders, Activity, Info, Flame, Wind } from 'lucide-react';

export function IdealGasLab() {
  const [mode, setMode] = useState<'free' | 'isothermal' | 'isobaric' | 'isochoric'>('free');
  const [moles, setMoles] = useState<number>(1.0); // mol
  const [tempK, setTempK] = useState<number>(300); // K (26.85°C)
  const [volumeL, setVolumeL] = useState<number>(25.0); // Liters (0.025 m³)

  const R = 8.314462; // J/(mol*K)
  const volumeM3 = volumeL * 1e-3;

  // Pressure: P = nRT / V in Pa
  const pressurePa = (moles * R * tempK) / volumeM3;
  const pressureAtm = pressurePa / 101325;
  const pressureBar = pressurePa / 1e5;

  // For Isothermal mode: fixed T, scrubbing V changes P
  // For Isobaric mode: fixed P, scrubbing T changes V
  // For Isochoric mode: fixed V, scrubbing T changes P

  const handleTempChange = (newT: number) => {
    setTempK(newT);
    if (mode === 'isobaric') {
      // V = nRT / P_fixed
      const fixedP = pressurePa;
      const newVolM3 = (moles * R * newT) / fixedP;
      setVolumeL(Math.min(80, Math.max(5, newVolM3 * 1000)));
    }
  };

  const handleVolumeChange = (newVolL: number) => {
    setVolumeL(newVolL);
  };

  const handleReset = () => {
    setMode('free');
    setMoles(1.0);
    setTempK(300);
    setVolumeL(25.0);
  };

  // P-V diagram curve points for isothermal reference
  const pvPoints = Array.from({ length: 25 }, (_, i) => {
    const v = 5 + i * 3; // 5 to 77 L
    const pAtm = ((moles * R * tempK) / (v * 1e-3)) / 101325;
    return { v, p: Math.min(10, pAtm) };
  });

  // SVG coordinate mapper for P-V diagram
  // V: 0 to 80 L -> X: 40 to 280
  // P: 0 to 6 atm -> Y: 180 to 20
  const mapX = (v: number) => 40 + (v / 80) * 240;
  const mapY = (p: number) => 180 - (Math.min(6, p) / 6) * 160;

  const currentX = mapX(volumeL);
  const currentY = mapY(pressureAtm);

  const pathD = pvPoints.reduce((acc, pt, idx) => {
    const x = mapX(pt.v);
    const y = mapY(pt.p);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Wind className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ideal Gas Law &amp; Thermodynamic State Simulator
            </h4>
            <p className="text-[11.5px] text-white/50">
              Live P-V-T equilibrium calculation: <span className="text-amber-300 font-mono">PV = nRT ⟺ P = nRT / V</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
            {(['free', 'isothermal', 'isobaric', 'isochoric'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-2.5 py-1 rounded-lg capitalize transition-all cursor-pointer ${
                  mode === m
                    ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-all cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid: Cylinder Chamber + P-V Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Animated Piston Cylinder Chamber */}
        <div className="lg:col-span-6 p-4 rounded-xl bg-[#090D22]/90 border border-white/10 flex flex-col items-center justify-between space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 self-start">
            Piston-Cylinder Chamber
          </span>

          {/* Chamber Box */}
          <div className="relative w-64 h-56 rounded-xl border-4 border-slate-600 bg-black/60 overflow-hidden flex flex-col justify-end p-2 shadow-2xl">
            {/* Movable Piston Head */}
            <div
              className="w-full bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 rounded border-y border-white/40 shadow-lg flex items-center justify-center transition-all duration-150 relative z-20"
              style={{
                height: '18px',
                marginBottom: `${(volumeL / 80) * 160}px`
              }}
            >
              {/* Piston Rod */}
              <div className="absolute -top-16 w-3 h-16 bg-slate-400 border border-slate-600 rounded-t" />
              <span className="text-[9px] font-mono font-bold text-slate-800">PISTON</span>
            </div>

            {/* Enclosed Gas Molecules Simulation Area */}
            <div
              className="w-full rounded-b bg-amber-500/10 border-t border-amber-500/30 flex items-center justify-center relative overflow-hidden transition-all duration-150"
              style={{ height: `${(volumeL / 80) * 160}px` }}
            >
              {/* Thermal Glow based on Temp */}
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{
                  backgroundColor: '#ea580c',
                  opacity: Math.max(0, (tempK - 200) / 450)
                }}
              />
              <div className="text-center z-10 font-mono text-xs">
                <span className="text-white font-bold block">{volumeL.toFixed(1)} L</span>
                <span className="text-[10px] text-amber-300">{tempK} K | {pressureAtm.toFixed(2)} atm</span>
              </div>
            </div>
          </div>

          <div className="w-full flex items-center justify-between text-xs font-mono text-white/60 pt-1">
            <span>Piston Height: {((volumeL / 80) * 100).toFixed(0)}%</span>
            <span>n = {moles.toFixed(2)} mol</span>
          </div>
        </div>

        {/* Live P-V Diagram */}
        <div className="lg:col-span-6 p-4 rounded-xl bg-[#090D22]/90 border border-white/10 flex flex-col items-center justify-between space-y-2">
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
              Live P-V Indicator Diagram
            </span>
            <span className="text-[10px] font-mono text-amber-300">
              Isotherm at T = {tempK} K
            </span>
          </div>

          {/* SVG Diagram Canvas */}
          <div className="w-full flex justify-center">
            <svg viewBox="0 0 300 200" className="w-full max-w-xs h-48 select-none">
              {/* Axes */}
              <line x1="40" y1="180" x2="280" y2="180" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="180" stroke="#94a3b8" strokeWidth="1.5" />

              {/* Axis Labels */}
              <text x="270" y="195" fill="#94a3b8" fontSize="10" fontFamily="monospace">V (L)</text>
              <text x="12" y="25" fill="#94a3b8" fontSize="10" fontFamily="monospace">P (atm)</text>

              {/* Ticks on V */}
              <text x="40" y="192" fill="#64748b" fontSize="8" fontFamily="monospace">0</text>
              <text x="100" y="192" fill="#64748b" fontSize="8" fontFamily="monospace">20</text>
              <text x="160" y="192" fill="#64748b" fontSize="8" fontFamily="monospace">40</text>
              <text x="220" y="192" fill="#64748b" fontSize="8" fontFamily="monospace">60</text>
              <text x="280" y="192" fill="#64748b" fontSize="8" fontFamily="monospace">80</text>

              {/* Ticks on P */}
              <text x="25" y="182" fill="#64748b" fontSize="8" fontFamily="monospace">0</text>
              <text x="25" y="128" fill="#64748b" fontSize="8" fontFamily="monospace">2</text>
              <text x="25" y="74" fill="#64748b" fontSize="8" fontFamily="monospace">4</text>
              <text x="25" y="22" fill="#64748b" fontSize="8" fontFamily="monospace">6</text>

              {/* Isothermal Hyperbola */}
              <path d={pathD} fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 2" />

              {/* Current State Point */}
              <circle cx={currentX} cy={currentY} r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
              <line x1="40" y1={currentY} x2={currentX} y2={currentY} stroke="#38bdf8" strokeWidth="1" strokeDasharray="2 2" />
              <line x1={currentX} y1="180" x2={currentX} y2={currentY} stroke="#38bdf8" strokeWidth="1" strokeDasharray="2 2" />
            </svg>
          </div>

          <span className="text-[11px] font-mono text-white/50 text-center">
            State Coordinate: ({volumeL.toFixed(1)} L, {pressureAtm.toFixed(2)} atm)
          </span>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-white/5 border border-white/10 font-sans text-xs">
        {/* Temperature Slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between">
            <span className="text-white/80 font-bold">Temperature (T):</span>
            <span className="font-mono text-amber-300 font-bold">{tempK} K ({(tempK - 273.15).toFixed(1)}°C)</span>
          </div>
          <input
            type="range"
            min="100"
            max="600"
            step="5"
            value={tempK}
            onChange={(e) => handleTempChange(parseInt(e.target.value, 10))}
            disabled={mode === 'isothermal'}
            className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer disabled:opacity-40"
          />
        </div>

        {/* Volume Slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between">
            <span className="text-white/80 font-bold">Volume (V):</span>
            <span className="font-mono text-cyan-300 font-bold">{volumeL.toFixed(1)} L</span>
          </div>
          <input
            type="range"
            min="5"
            max="80"
            step="0.5"
            value={volumeL}
            onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
            disabled={mode === 'isochoric' || mode === 'isobaric'}
            className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer disabled:opacity-40"
          />
        </div>

        {/* Moles Slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between">
            <span className="text-white/80 font-bold">Quantity (n):</span>
            <span className="font-mono text-emerald-300 font-bold">{moles.toFixed(2)} mol</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="4.0"
            step="0.1"
            value={moles}
            onChange={(e) => setMoles(parseFloat(e.target.value))}
            className="w-full accent-emerald-500 h-1.5 bg-white/10 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* Calculated Results Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Pressure P (SI)</span>
          <span className="text-sm sm:text-base font-bold font-mono text-amber-300">
            {(pressurePa / 1000).toFixed(1)} kPa
          </span>
          <span className="text-[10px] text-white/40 block">{pressureBar.toFixed(3)} bar</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Atmospheres</span>
          <span className="text-sm sm:text-base font-bold font-mono text-cyan-300">
            {pressureAtm.toFixed(3)} atm
          </span>
          <span className="text-[10px] text-white/40 block">{(pressureAtm * 760).toFixed(0)} torr</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Total Molecules N</span>
          <span className="text-sm sm:text-base font-bold font-mono text-emerald-400">
            {(moles * 6.022).toFixed(2)} × 10²³
          </span>
          <span className="text-[10px] text-white/40 block">N = n N_A</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Internal Energy U (Monatomic)</span>
          <span className="text-sm sm:text-base font-bold font-mono text-purple-300">
            {((1.5 * moles * R * tempK) / 1000).toFixed(2)} kJ
          </span>
          <span className="text-[10px] text-white/40 block">U = (3/2) n R T (f = 3, He/Ne/Ar)</span>
        </div>
      </div>
    </div>
  );
}
