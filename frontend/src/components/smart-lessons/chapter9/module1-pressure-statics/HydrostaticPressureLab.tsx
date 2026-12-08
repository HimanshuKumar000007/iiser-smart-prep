import { useState } from 'react';
import { Gauge, RotateCcw, Droplets, ArrowDown, Activity, Info, Sliders } from 'lucide-react';

export function HydrostaticPressureLab() {
  const [labMode, setLabMode] = useState<'tank' | 'hydraulic'>('tank');

  // Tank State
  const [fluidType, setFluidType] = useState<'water' | 'seawater' | 'oil' | 'mercury'>('water');
  const [depthM, setDepthM] = useState(5.0); // 5 meters default
  const [atmPressureOn, setAtmPressureOn] = useState(true);
  const [gravity, setGravity] = useState(9.8); // m/s²
  const [sensorAreaCm2, setSensorAreaCm2] = useState(10); // 10 cm²

  // Hydraulic Press State
  const [piston1DiaCm, setPiston1DiaCm] = useState(5.0); // 5 cm input
  const [piston2DiaCm, setPiston2DiaCm] = useState(25.0); // 25 cm output
  const [inputForceN, setInputForceN] = useState(200); // 200 N input force

  const fluids = {
    water: { name: 'Pure Water', density: 1000, color: '#38bdf8' },
    seawater: { name: 'Ocean Seawater', density: 1025, color: '#0284c7' },
    oil: { name: 'Engine Oil', density: 850, color: '#f59e0b' },
    mercury: { name: 'Liquid Mercury', density: 13600, color: '#94a3b8' }
  };

  const selectedFluid = fluids[fluidType];
  const P_atm = atmPressureOn ? 101325 : 0; // Pa

  // Hydrostatic Tank Calculations
  const gaugePressurePa = selectedFluid.density * gravity * depthM;
  const gaugePressureKpa = gaugePressurePa / 1000;
  const absolutePressurePa = P_atm + gaugePressurePa;
  const absolutePressureKpa = absolutePressurePa / 1000;
  const pressureAtm = absolutePressurePa / 101325;
  const sensorAreaM2 = sensorAreaCm2 * 1e-4;
  const forceOnSensorN = absolutePressurePa * sensorAreaM2;

  // Hydraulic Press Calculations
  const r1 = (piston1DiaCm * 0.01) / 2;
  const r2 = (piston2DiaCm * 0.01) / 2;
  const area1 = Math.PI * r1 * r1;
  const area2 = Math.PI * r2 * r2;
  const areaRatio = area2 / area1;
  const hydraulicPressurePa = inputForceN / area1;
  const hydraulicPressureKpa = hydraulicPressurePa / 1000;
  const outputForceN = inputForceN * areaRatio;
  const liftedMassKg = outputForceN / gravity;
  const inputStrokeCm = 15; // 15 cm stroke
  const outputStrokeCm = inputStrokeCm / areaRatio;
  const inputWorkJ = inputForceN * (inputStrokeCm * 0.01);
  const outputWorkJ = outputForceN * (outputStrokeCm * 0.01);

  const handleReset = () => {
    setFluidType('water');
    setDepthM(5.0);
    setAtmPressureOn(true);
    setGravity(9.8);
    setSensorAreaCm2(10);
    setPiston1DiaCm(5.0);
    setPiston2DiaCm(25.0);
    setInputForceN(200);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0A0E24] to-[#060916] border border-cyan-500/20 shadow-xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Gauge className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Interactive Hydrostatic Pressure &amp; Pascal&apos;s Law Simulator
            </h4>
            <p className="text-[11.5px] text-white/50">
              Verify depth-dependent liquid pressure P = P₀ + ρgh and hydraulic mechanical advantage
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-1 border border-white/10">
            <button
              onClick={() => setLabMode('tank')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
                labMode === 'tank'
                  ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Depth Tank
            </button>
            <button
              onClick={() => setLabMode('hydraulic')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
                labMode === 'hydraulic'
                  ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Hydraulic Press
            </button>
          </div>

          <button
            onClick={handleReset}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {labMode === 'tank' ? (
        <>
          {/* Fluid Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <span className="text-[11px] font-mono text-white/40 uppercase shrink-0 mr-1">Liquid:</span>
            {(['water', 'seawater', 'oil', 'mercury'] as const).map((key) => (
              <button
                key={key}
                onClick={() => setFluidType(key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  fluidType === key
                    ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-[#080D20] text-white/60 hover:text-white border border-white/10'
                }`}
              >
                {fluids[key].name} ({fluids[key].density} kg/m³)
              </button>
            ))}
          </div>

          {/* Main Rig Display: SVG Tank + Live Telemetry */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* SVG Tank */}
            <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px]">
              <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mb-1">
                <span>HYDROSTATIC PRESSURE TANK</span>
                <span className="text-cyan-400 font-bold">h = {depthM.toFixed(1)} m</span>
              </div>

              <svg viewBox="0 0 280 150" className="w-full h-36 my-auto">
                {/* Tank Wall */}
                <rect x="30" y="10" width="220" height="130" rx="4" fill="#090E24" stroke="#334155" strokeWidth="2" />

                {/* Fluid Column Fill */}
                <rect
                  x="32"
                  y="25"
                  width="216"
                  height="113"
                  fill={selectedFluid.color}
                  fillOpacity="0.25"
                />

                {/* Free Surface Line */}
                <line x1="32" y1="25" x2="248" y2="25" stroke={selectedFluid.color} strokeWidth="2.5" />
                <text x="40" y="21" fill="#94a3b8" fontSize="8" fontFamily="monospace">
                  {atmPressureOn ? 'Surface: P₀ = 101.3 kPa' : 'Surface: Vacuum (P₀ = 0)'}
                </text>

                {/* Submersible Sensor Probe */}
                {(() => {
                  // Map depth (0 - 15 m) to SVG y (25 - 130)
                  const probeY = 25 + (depthM / 15) * 105;
                  return (
                    <>
                      {/* Depth line */}
                      <line x1="80" y1="25" x2="80" y2={probeY} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" />
                      <text x="85" y={(25 + probeY) / 2} fill="#f59e0b" fontSize="9" fontWeight="bold" fontFamily="monospace">
                        {depthM.toFixed(1)} m
                      </text>

                      {/* Cable */}
                      <line x1="140" y1="10" x2="140" y2={probeY - 8} stroke="#64748b" strokeWidth="2" />

                      {/* Sensor Head */}
                      <circle cx="140" cy={probeY} r="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                      <circle cx="140" cy={probeY} r="3" fill="#38bdf8" />

                      {/* Omnidirectional Pressure Arrows */}
                      <line x1="124" y1={probeY} x2="130" y2={probeY} stroke="#38bdf8" strokeWidth="1.5" />
                      <line x1="156" y1={probeY} x2="150" y2={probeY} stroke="#38bdf8" strokeWidth="1.5" />
                      <line x1="140" y1={probeY - 16} x2="140" y2={probeY - 10} stroke="#38bdf8" strokeWidth="1.5" />
                      <line x1="140" y1={probeY + 16} x2="140" y2={probeY + 10} stroke="#38bdf8" strokeWidth="1.5" />
                    </>
                  );
                })()}

                {/* Tank Depth Scale Marks */}
                <line x1="240" y1="25" x2="246" y2="25" stroke="#64748b" strokeWidth="1.5" />
                <text x="220" y="28" fill="#64748b" fontSize="7" fontFamily="monospace">0m</text>
                <line x1="240" y1="77" x2="246" y2="77" stroke="#64748b" strokeWidth="1.5" />
                <text x="215" y="80" fill="#64748b" fontSize="7" fontFamily="monospace">7.5m</text>
                <line x1="240" y1="130" x2="246" y2="130" stroke="#64748b" strokeWidth="1.5" />
                <text x="215" y="133" fill="#64748b" fontSize="7" fontFamily="monospace">15m</text>
              </svg>

              <div className="text-center font-mono text-[11px] text-white/50 pt-1">
                Pressure acts equally in all directions at depth <span className="text-cyan-300 font-bold">{depthM.toFixed(1)} m</span>
              </div>
            </div>

            {/* Live Pressure Telemetry Card */}
            <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px] font-mono">
              <div className="flex items-center justify-between text-[11px] text-white/40 mb-1">
                <span>PRESSURE SENSOR TELEMETRY</span>
                <span className="text-emerald-400 font-bold">{pressureAtm.toFixed(2)} atm</span>
              </div>

              <div className="space-y-2.5 my-auto">
                {/* Absolute Pressure Hero */}
                <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-white/40 block uppercase font-bold">Absolute Total Pressure</span>
                    <span className="text-xl sm:text-2xl font-bold text-cyan-300">
                      {absolutePressureKpa.toFixed(1)} <span className="text-xs font-normal text-white/60">kPa</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-white/40 block">In Pascals</span>
                    <span className="text-xs text-cyan-400">{absolutePressurePa.toLocaleString()} Pa</span>
                  </div>
                </div>

                {/* Gauge vs Reference Breakdown */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                    <span className="text-[10px] text-white/40 block">Liquid Gauge (ρgh)</span>
                    <span className="text-amber-400 font-bold">{gaugePressureKpa.toFixed(1)} kPa</span>
                    <span className="text-[10px] text-white/50 block font-sans">Pure liquid head</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                    <span className="text-[10px] text-white/40 block">Atmospheric Head (P₀)</span>
                    <span className="text-white/80 font-bold">{(P_atm / 1000).toFixed(1)} kPa</span>
                    <span className="text-[10px] text-white/50 block font-sans">Surface baseline</span>
                  </div>
                </div>

                {/* Normal Force on Sensor Area */}
                <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-white/40 block">Force on Sensor ({sensorAreaCm2} cm²)</span>
                    <span className="text-emerald-300 font-bold">{forceOnSensorN.toFixed(1)} N</span>
                  </div>
                  <span className="text-[10px] text-white/40 font-mono">F = P · A</span>
                </div>
              </div>
            </div>
          </div>

          {/* Controls Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-sans">
            {/* Depth Slider */}
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Submerged Depth (h):</span>
                <span className="text-cyan-300 font-bold">{depthM.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                step="0.5"
                value={depthM}
                onChange={(e) => setDepthM(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/40 font-mono">
                <span>0 m (Surface)</span>
                <span>15 m</span>
              </div>
            </div>

            {/* Atmospheric Toggle */}
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1.5 flex flex-col justify-between">
              <span className="text-white/60 font-mono">Surface Atmosphere:</span>
              <button
                onClick={() => setAtmPressureOn(!atmPressureOn)}
                className={`w-full py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  atmPressureOn
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                }`}
              >
                {atmPressureOn ? 'Open (P₀ = 101.3 kPa)' : 'Closed / Vacuum (P₀ = 0)'}
              </button>
              <span className="text-[10px] text-white/40 font-mono">Toggles Gauge vs Absolute</span>
            </div>

            {/* Gravity Slider */}
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Gravity (g):</span>
                <span className="text-amber-300 font-bold">{gravity} m/s²</span>
              </div>
              <input
                type="range"
                min="1.6"
                max="25.0"
                step="0.1"
                value={gravity}
                onChange={(e) => setGravity(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/40 font-mono">
                <span>Moon (1.6)</span>
                <span>Earth (9.8)</span>
                <span>Jupiter (24.8)</span>
              </div>
            </div>

            {/* Sensor Area Slider */}
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Sensor Area (A):</span>
                <span className="text-violet-300 font-bold">{sensorAreaCm2} cm²</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={sensorAreaCm2}
                onChange={(e) => setSensorAreaCm2(Number(e.target.value))}
                className="w-full accent-violet-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/40 font-mono">
                <span>1 cm²</span>
                <span>50 cm²</span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Hydraulic Press Simulation Rig */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* SVG Hydraulic Press Diagram */}
            <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px]">
              <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mb-1">
                <span>PASCAL HYDRAULIC RIG</span>
                <span className="text-amber-400 font-bold">Force Gain: {areaRatio.toFixed(1)}×</span>
              </div>

              <svg viewBox="0 0 280 150" className="w-full h-36 my-auto">
                {/* Connecting Hydraulic Fluid Channel (U-tube base) */}
                <path
                  d="M 40,40 L 40,120 L 240,120 L 240,50 L 210,50 L 210,105 L 70,105 L 70,40 Z"
                  fill="#0284c7"
                  fillOpacity="0.4"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />

                {/* Input Piston (Left) */}
                <rect x="42" y="55" width="26" height="12" fill="#64748b" stroke="#94a3b8" strokeWidth="1" rx="1" />
                <line x1="55" y1="20" x2="55" y2="55" stroke="#f1f5f9" strokeWidth="3" />
                {/* Input Force Arrow */}
                <line x1="55" y1="5" x2="55" y2="18" stroke="#f59e0b" strokeWidth="2.5" />
                <polygon points="51,14 55,20 59,14" fill="#f59e0b" />
                <text x="55" y="0" fill="#f59e0b" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  F₁ = {inputForceN}N
                </text>

                {/* Output Piston (Right, Wider) */}
                <rect x="180" y="45" width="60" height="15" fill="#64748b" stroke="#94a3b8" strokeWidth="1" rx="1" />
                <line x1="210" y1="15" x2="210" y2="45" stroke="#f1f5f9" strokeWidth="4" />
                {/* Heavy Load Crate */}
                <rect x="185" y="10" width="50" height="25" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" rx="3" />
                <text x="210" y="26" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  {liftedMassKg.toFixed(0)} kg
                </text>

                {/* Pressure Indicator Waves */}
                <text x="140" y="116" fill="#38bdf8" fontSize="8" textAnchor="middle" fontFamily="monospace">
                  Equal Hydrostatic Pressure: P = {hydraulicPressureKpa.toFixed(1)} kPa
                </text>
              </svg>

              <div className="grid grid-cols-2 gap-2 text-center font-mono text-[11px] pt-1 border-t border-white/5">
                <div className="p-1.5 rounded bg-[#080D20]">
                  <span className="text-[10px] text-white/40 block">Input Displacement</span>
                  <span className="text-cyan-300 font-bold">{inputStrokeCm.toFixed(1)} cm</span>
                </div>
                <div className="p-1.5 rounded bg-[#080D20]">
                  <span className="text-[10px] text-white/40 block">Output Lift Height</span>
                  <span className="text-amber-300 font-bold">{outputStrokeCm.toFixed(2)} cm</span>
                </div>
              </div>
            </div>

            {/* Hydraulic Math & Conservation Telemetry */}
            <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px] font-mono">
              <div className="flex items-center justify-between text-[11px] text-white/40 mb-1">
                <span>CONSERVATION OF WORK AUDIT</span>
                <span className="text-emerald-400 font-bold">Ideal (100% Eff.)</span>
              </div>

              <div className="space-y-2.5 my-auto">
                {/* Amplified Force Card */}
                <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-white/40 block uppercase font-bold">Amplified Output Force (F₂)</span>
                    <span className="text-xl sm:text-2xl font-bold text-amber-300">
                      {outputForceN.toFixed(1)} <span className="text-xs font-normal text-white/60">N</span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-white/40 block">Lifted Mass (M = F₂/g)</span>
                    <span className="text-sm font-bold text-emerald-400">{liftedMassKg.toFixed(1)} kg</span>
                  </div>
                </div>

                {/* Mechanical Work Balance */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                    <span className="text-[10px] text-white/40 block">Input Work (W₁ = F₁d₁)</span>
                    <span className="text-cyan-300 font-bold">{inputWorkJ.toFixed(1)} J</span>
                    <span className="text-[10px] text-white/50 block font-sans">Input effort</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                    <span className="text-[10px] text-white/40 block">Output Work (W₂ = F₂d₂)</span>
                    <span className="text-emerald-300 font-bold">{outputWorkJ.toFixed(1)} J</span>
                    <span className="text-[10px] text-white/50 block font-sans">Load work done</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5 text-[11px] text-white/70 font-sans">
                  <strong>Law of Conservation of Energy:</strong> Hydraulic lifts multiply force by <span className="font-mono text-amber-300">{areaRatio.toFixed(1)}×</span>, but require moving the input piston through <span className="font-mono text-amber-300">{areaRatio.toFixed(1)}×</span> greater distance. No free energy is created!
                </div>
              </div>
            </div>
          </div>

          {/* Hydraulic Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
            {/* Input Piston Dia */}
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Input Dia (d₁):</span>
                <span className="text-cyan-300 font-bold">{piston1DiaCm.toFixed(1)} cm</span>
              </div>
              <input
                type="range"
                min="2.0"
                max="10.0"
                step="0.5"
                value={piston1DiaCm}
                onChange={(e) => setPiston1DiaCm(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/40 font-mono">
                <span>2 cm</span>
                <span>10 cm</span>
              </div>
            </div>

            {/* Output Piston Dia */}
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Output Dia (d₂):</span>
                <span className="text-amber-300 font-bold">{piston2DiaCm.toFixed(1)} cm</span>
              </div>
              <input
                type="range"
                min="10.0"
                max="50.0"
                step="1.0"
                value={piston2DiaCm}
                onChange={(e) => setPiston2DiaCm(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/40 font-mono">
                <span>10 cm</span>
                <span>50 cm</span>
              </div>
            </div>

            {/* Input Force */}
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Input Force (F₁):</span>
                <span className="text-emerald-300 font-bold">{inputForceN} N</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="25"
                value={inputForceN}
                onChange={(e) => setInputForceN(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/40 font-mono">
                <span>50 N (~5 kg)</span>
                <span>1000 N (~100 kg)</span>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Physics Modeling Assumptions */}
      <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-200/90 flex items-start gap-2.5 font-sans">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Physical Modeling Assumptions:</strong> Liquids are modeled as ideal, incompressible fluids of uniform homogeneous density. Atmospheric pressure defaults to standard sea-level <span className="font-mono">101.325 kPa</span>. In the hydraulic press, piston seal friction and fluid inertia are assumed negligible to demonstrate exact Pascal equilibrium and energy conservation.
        </p>
      </div>
    </div>
  );
}
