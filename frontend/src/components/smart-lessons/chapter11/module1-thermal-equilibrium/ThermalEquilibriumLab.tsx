import { useState } from 'react';
import { RotateCcw, Play, Pause, Flame, ShieldCheck, Thermometer } from 'lucide-react';

interface MaterialOption {
  name: string;
  specificHeat: number; // J/(kg·K)
  color: string;
}

const MATERIALS: Record<'copper' | 'iron' | 'aluminum' | 'water', MaterialOption> = {
  copper: { name: 'Copper', specificHeat: 385, color: '#f97316' },
  iron: { name: 'Iron / Steel', specificHeat: 450, color: '#94a3b8' },
  aluminum: { name: 'Aluminum', specificHeat: 900, color: '#38bdf8' },
  water: { name: 'Liquid Water', specificHeat: 4184, color: '#06b6d4' }
};

export function ThermalEquilibriumLab() {
  const [t1Initial, setT1Initial] = useState<number>(90.0); // °C
  const [t2Initial, setT2Initial] = useState<number>(20.0); // °C
  const [m1, setM1] = useState<number>(1.0); // kg
  const [m2, setM2] = useState<number>(2.0); // kg
  const [mat1, setMat1] = useState<'copper' | 'iron' | 'aluminum' | 'water'>('copper');
  const [mat2, setMat2] = useState<'copper' | 'iron' | 'aluminum' | 'water'>('water');
  const [conductanceK, setConductanceK] = useState<number>(15.0); // W/K
  const [elapsedSec, setElapsedSec] = useState<number>(120); // current time in seconds
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const c1 = MATERIALS[mat1].specificHeat;
  const c2 = MATERIALS[mat2].specificHeat;

  const c1Total = m1 * c1; // J/K
  const c2Total = m2 * c2; // J/K

  // Final theoretical equilibrium temperature:
  // T_f = (C1*T1 + C2*T2) / (C1 + C2)
  const tFinal = (c1Total * t1Initial + c2Total * t2Initial) / (c1Total + c2Total);

  // Time constant tau for Newton relaxation between two finite bodies:
  // 1/tau = K * (1/C1 + 1/C2)
  const tau = (c1Total * c2Total) / (conductanceK * (c1Total + c2Total));

  // Current temperatures at elapsedSec:
  // T1(t) = T_f + (T10 - T_f) * exp(-t / tau)
  // T2(t) = T_f + (T20 - T_f) * exp(-t / tau)
  const expFactor = Math.exp(-elapsedSec / Math.max(1, tau));
  const t1Current = tFinal + (t1Initial - tFinal) * expFactor;
  const t2Current = tFinal + (t2Initial - tFinal) * expFactor;

  // Energy transferred: Q = C1 * (T10 - T1(t)) = C2 * (T2(t) - T20)
  const heatTransferredJ = c1Total * (t1Initial - t1Current);
  const totalInternalEnergyChange = c1Total * (t1Current - t1Initial) + c2Total * (t2Current - t2Initial);

  // Time curve points for SVG graph (0 to 600s)
  const graphPointsCount = 30;
  const maxTime = 600; // seconds
  const curve1 = Array.from({ length: graphPointsCount }, (_, i) => {
    const t = (i / (graphPointsCount - 1)) * maxTime;
    const ef = Math.exp(-t / Math.max(1, tau));
    const temp = tFinal + (t1Initial - tFinal) * ef;
    return { t, temp };
  });

  const curve2 = Array.from({ length: graphPointsCount }, (_, i) => {
    const t = (i / (graphPointsCount - 1)) * maxTime;
    const ef = Math.exp(-t / Math.max(1, tau));
    const temp = tFinal + (t2Initial - tFinal) * ef;
    return { t, temp };
  });

  // SVG dimensions: 320x160.
  // X: 0 to 600s -> 35 to 295
  // Y: 0 to 100°C -> 140 to 20
  const mapX = (t: number) => 35 + (t / maxTime) * 260;
  const mapY = (temp: number) => 140 - (Math.max(0, Math.min(100, temp)) / 100) * 120;

  const pathD1 = curve1.reduce((acc, pt, idx) => {
    const x = mapX(pt.t);
    const y = mapY(pt.temp);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  const pathD2 = curve2.reduce((acc, pt, idx) => {
    const x = mapX(pt.t);
    const y = mapY(pt.temp);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  const currX = mapX(elapsedSec);
  const currY1 = mapY(t1Current);
  const currY2 = mapY(t2Current);
  const finalY = mapY(tFinal);

  const handleReset = () => {
    setT1Initial(90.0);
    setT2Initial(20.0);
    setM1(1.0);
    setM2(2.0);
    setMat1('copper');
    setMat2('water');
    setConductanceK(15.0);
    setElapsedSec(120);
    setIsPlaying(false);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Thermometer className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Thermal Relaxation &amp; Equilibrium Simulator
            </h4>
            <p className="text-[11.5px] text-white/50">
              Interactive Zeroth Law two-body heat exchange with verified energy conservation check
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Animate'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-all cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Simulation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Visual Blocks & SVG Graph */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold uppercase tracking-wider text-amber-400">
              Dynamic Temperature Relaxation Curves
            </span>
            <span className="font-mono text-cyan-300 font-bold">
              Shared T_f = {tFinal.toFixed(2)}°C
            </span>
          </div>

          {/* Graphical Two-Block Interface */}
          <div className="w-full h-24 rounded-xl border border-white/10 bg-black/50 flex items-center justify-between p-3 select-none">
            {/* Body 1 */}
            <div
              className="flex-1 h-full rounded-lg border flex flex-col items-center justify-center p-2 font-mono transition-colors"
              style={{
                backgroundColor: `${MATERIALS[mat1].color}20`,
                borderColor: `${MATERIALS[mat1].color}60`
              }}
            >
              <span className="text-[10px] text-white/60 font-sans">Body A: {MATERIALS[mat1].name}</span>
              <span className="text-base font-bold" style={{ color: MATERIALS[mat1].color }}>
                {t1Current.toFixed(1)}°C
              </span>
              <span className="text-[9px] text-white/40">{m1.toFixed(1)} kg | C₁ = {c1Total.toFixed(0)} J/K</span>
            </div>

            {/* Diathermic Interface Wall */}
            <div className="w-8 flex flex-col items-center justify-center gap-1 font-mono text-[9px] text-amber-400 text-center px-1">
              <div className="w-1.5 h-12 rounded-full bg-gradient-to-b from-red-500 via-amber-400 to-blue-500 animate-pulse" />
              <span>K={conductanceK}</span>
            </div>

            {/* Body 2 */}
            <div
              className="flex-1 h-full rounded-lg border flex flex-col items-center justify-center p-2 font-mono transition-colors"
              style={{
                backgroundColor: `${MATERIALS[mat2].color}20`,
                borderColor: `${MATERIALS[mat2].color}60`
              }}
            >
              <span className="text-[10px] text-white/60 font-sans">Body B: {MATERIALS[mat2].name}</span>
              <span className="text-base font-bold" style={{ color: MATERIALS[mat2].color }}>
                {t2Current.toFixed(1)}°C
              </span>
              <span className="text-[9px] text-white/40">{m2.toFixed(1)} kg | C₂ = {c2Total.toFixed(0)} J/K</span>
            </div>
          </div>

          {/* SVG Graph Canvas */}
          <div className="w-full flex justify-center">
            <svg viewBox="0 0 320 160" className="w-full max-w-sm h-36 select-none">
              {/* Axes */}
              <line x1="35" y1="140" x2="295" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="35" y1="20" x2="35" y2="140" stroke="#94a3b8" strokeWidth="1.5" />

              {/* Ticks */}
              <text x="30" y="143" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">0°</text>
              <text x="30" y="83" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">50°</text>
              <text x="30" y="23" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="monospace">100°</text>

              <text x="35" y="152" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="monospace">0s</text>
              <text x="165" y="152" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="monospace">300s</text>
              <text x="295" y="152" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="monospace">600s</text>

              {/* Asymptotic Final Temperature Line */}
              <line x1="35" y1={finalY} x2="295" y2={finalY} stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
              <text x="290" y={finalY - 3} fill="#38bdf8" fontSize="8" textAnchor="end" fontFamily="monospace">
                T_f={tFinal.toFixed(1)}°C
              </text>

              {/* Body 1 Curve (Red/Orange) */}
              <path d={pathD1} fill="none" stroke="#f97316" strokeWidth="2" />
              {/* Body 2 Curve (Blue/Cyan) */}
              <path d={pathD2} fill="none" stroke="#06b6d4" strokeWidth="2" />

              {/* Current Elapsed Time Vertical Marker */}
              <line x1={currX} y1="20" x2={currX} y2="140" stroke="#e2e8f0" strokeWidth="1.2" strokeDasharray="2 2" />

              {/* Current Points */}
              <circle cx={currX} cy={currY1} r="4" fill="#f97316" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx={currX} cy={currY2} r="4" fill="#06b6d4" stroke="#ffffff" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="flex justify-between items-center text-[11px] font-mono text-white/50 px-2">
            <span>Relaxation Time Constant: <span className="text-amber-300 font-bold">τ = {tau.toFixed(1)} s</span></span>
            <span>Elapsed: <span className="text-white font-bold">{elapsedSec} s</span></span>
          </div>
        </div>

        {/* Controls Column */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-sans text-xs">
          {/* Material Selectors */}
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <span className="text-white/80 font-bold block">Body A Material:</span>
              <select
                value={mat1}
                onChange={(e) => setMat1(e.target.value as any)}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-1.5 text-white font-mono text-xs cursor-pointer"
              >
                {Object.entries(MATERIALS).map(([key, val]) => (
                  <option key={key} value={key} className="bg-[#090D22] text-white">
                    {val.name} ({val.specificHeat} J/kg·K)
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <span className="text-white/80 font-bold block">Body B Material:</span>
              <select
                value={mat2}
                onChange={(e) => setMat2(e.target.value as any)}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-1.5 text-white font-mono text-xs cursor-pointer"
              >
                {Object.entries(MATERIALS).map(([key, val]) => (
                  <option key={key} value={key} className="bg-[#090D22] text-white">
                    {val.name} ({val.specificHeat} J/kg·K)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Initial Temperatures */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Body A Initial Temp (T₁):</span>
              <span className="font-mono text-orange-400 font-bold">{t1Initial}°C</span>
            </div>
            <input
              type="range"
              min="30"
              max="100"
              step="1"
              value={t1Initial}
              onChange={(e) => setT1Initial(parseFloat(e.target.value))}
              className="w-full accent-orange-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Body B Initial Temp (T₂):</span>
              <span className="font-mono text-cyan-400 font-bold">{t2Initial}°C</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="1"
              value={t2Initial}
              onChange={(e) => setT2Initial(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>

          {/* Masses */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between text-white/80 text-[11px]">
                <span>Mass A (m₁):</span>
                <span className="font-mono text-amber-300 font-bold">{m1} kg</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="5.0"
                step="0.2"
                value={m1}
                onChange={(e) => setM1(parseFloat(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-white/80 text-[11px]">
                <span>Mass B (m₂):</span>
                <span className="font-mono text-amber-300 font-bold">{m2} kg</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="5.0"
                step="0.2"
                value={m2}
                onChange={(e) => setM2(parseFloat(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
              />
            </div>
          </div>

          {/* Time Slider */}
          <div className="space-y-1 pt-1">
            <div className="flex justify-between text-white/80">
              <span>Elapsed Interaction Time:</span>
              <span className="font-mono text-emerald-400 font-bold">{elapsedSec} s</span>
            </div>
            <input
              type="range"
              min="0"
              max="600"
              step="5"
              value={elapsedSec}
              onChange={(e) => setElapsedSec(parseInt(e.target.value, 10))}
              className="w-full accent-emerald-500 h-1.5 bg-white/10 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Results Readout Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Shared T_equilibrium</span>
          <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {tFinal.toFixed(2)}°C
          </span>
          <span className="text-[10px] text-white/40 block">{(tFinal + 273.15).toFixed(2)} K</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Instantaneous ΔT</span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {Math.abs(t1Current - t2Current).toFixed(2)}°C
          </span>
          <span className="text-[10px] text-white/40 block">{elapsedSec > 4 * tau ? 'Equilibrium reached' : 'Relaxing'}</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Heat Exchanged Q</span>
          <span className="text-base sm:text-lg font-bold font-mono text-orange-400">
            {(heatTransferredJ / 1000).toFixed(2)} kJ
          </span>
          <span className="text-[10px] text-white/40 block">Body A → Body B</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-emerald-500/30 text-center">
          <span className="text-[10px] font-mono text-emerald-400/80 block flex items-center justify-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            Energy Audit (ΔE)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">
            {Math.abs(totalInternalEnergyChange) < 0.01 ? '0.00 J' : `${totalInternalEnergyChange.toFixed(2)} J`}
          </span>
          <span className="text-[10px] text-white/40 block">Strictly Conserved</span>
        </div>
      </div>
    </div>
  );
}
