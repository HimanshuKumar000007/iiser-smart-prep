import { useState } from 'react';
import { Activity, RotateCcw, ArrowRight, Gauge, AlertTriangle, Info, Sparkles } from 'lucide-react';

export function BernoulliVenturiLab() {
  const [fluidKey, setFluidKey] = useState<'water' | 'kerosene' | 'glycerine'>('water');
  const [v1, setV1] = useState(2.0); // 2.0 m/s default inlet speed
  const [p1Kpa, setP1Kpa] = useState(150.0); // 150 kPa inlet pressure
  const [areaRatio, setAreaRatio] = useState(2.0); // A1/A2 = 2.0
  const [deltaHM, setDeltaHM] = useState(0.0); // Elevation difference y2 - y1

  const fluids = {
    water: { name: 'Water', density: 1000, color: '#38bdf8' },
    kerosene: { name: 'Kerosene', density: 800, color: '#f59e0b' },
    glycerine: { name: 'Glycerine', density: 1260, color: '#a78bfa' }
  };

  const selectedFluid = fluids[fluidKey];
  const g = 9.8; // m/s²

  // Incompressible Continuity: v2 = v1 * (A1 / A2)
  const v2 = v1 * areaRatio;

  // Kinetic energy densities
  const keDensity1Pa = 0.5 * selectedFluid.density * v1 * v1;
  const keDensity2Pa = 0.5 * selectedFluid.density * v2 * v2;

  // Potential energy difference: ΔPE = ρ g Δh
  const peDeltaPa = selectedFluid.density * g * deltaHM;

  // Bernoulli Equation: P1 + ½ρv1² + ρgy1 = P2 + ½ρv2² + ρgy2
  // P2 = P1 + ½ρ(v1² - v2²) - ρg(y2 - y1)
  const p1Pa = p1Kpa * 1000;
  const deltaPPa = (keDensity2Pa - keDensity1Pa) + peDeltaPa;
  const p2Pa = p1Pa - deltaPPa;
  const p2Kpa = p2Pa / 1000;

  // Piezometer height difference ΔH = ΔP / (ρ g)
  const manometerDiffM = deltaPPa / (selectedFluid.density * g);
  const isCavitationRisk = p2Kpa <= 0;

  const handleReset = () => {
    setFluidKey('water');
    setV1(2.0);
    setP1Kpa(150.0);
    setAreaRatio(2.0);
    setDeltaHM(0.0);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0A0E24] to-[#060916] border border-cyan-500/20 shadow-xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Interactive Bernoulli &amp; Venturi Tube Laboratory
            </h4>
            <p className="text-[11.5px] text-white/50">
              Energy balance in a constricted streamtube: P + ½ρv² + ρgh = constant
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Lab</span>
        </button>
      </div>

      {/* Fluid Selector Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        <span className="text-[11px] font-mono text-white/40 uppercase shrink-0 mr-1">Fluid:</span>
        {(['water', 'kerosene', 'glycerine'] as const).map((key) => (
          <button
            key={key}
            onClick={() => setFluidKey(key)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
              fluidKey === key
                ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                : 'bg-[#080D20] text-white/60 hover:text-white border border-white/10'
            }`}
          >
            {fluids[key].name} ({fluids[key].density} kg/m³)
          </button>
        ))}
      </div>

      {/* Main Structural Simulation Rig */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* SVG Venturi Meter with Vertical Manometers */}
        <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px]">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mb-1">
            <span>VENTURI TUBE &amp; PIEZOMETER MANOMETERS</span>
            <span className={isCavitationRisk ? 'text-rose-400 font-bold' : 'text-cyan-400 font-bold'}>
              {isCavitationRisk ? '● DANGER: CAVITATION (P₂ ≤ 0)' : `ΔP = ${(deltaPPa / 1000).toFixed(1)} kPa`}
            </span>
          </div>

          <svg viewBox="0 0 300 150" className="w-full h-40 my-auto">
            {/* Manometer Column 1 (Left - Higher) */}
            <rect x="50" y="10" width="16" height="50" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
            <rect
              x="52"
              y={Math.max(12, 10 + Math.min(48, 50 - (p1Kpa / 250) * 45))}
              width="12"
              height={Math.min(48, (p1Kpa / 250) * 45)}
              fill={selectedFluid.color}
              fillOpacity="0.6"
            />
            <text x="58" y="8" fill="#f59e0b" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              P₁
            </text>

            {/* Manometer Column 2 (Right / Throat - Lower due to pressure drop) */}
            <rect x="180" y="10" width="16" height="60" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
            <rect
              x="182"
              y={Math.max(12, 10 + Math.min(58, 60 - Math.max(0, (p2Kpa / 250) * 55)))}
              width="12"
              height={Math.max(2, Math.min(58, (p2Kpa / 250) * 55))}
              fill={isCavitationRisk ? '#ef4444' : selectedFluid.color}
              fillOpacity="0.6"
            />
            <text x="188" y="8" fill={isCavitationRisk ? '#ef4444' : '#38bdf8'} fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              P₂
            </text>

            {/* Liquid Level Difference Marker */}
            <line x1="68" y1="28" x2="178" y2="28" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="178" y1="28" x2="178" y2="45" stroke="#ef4444" strokeWidth="1.5" />
            <text x="120" y="24" fill="#f59e0b" fontSize="7" fontFamily="monospace" textAnchor="middle">
              Δh_col = {Math.abs(manometerDiffM).toFixed(2)} m
            </text>

            {/* Venturi Tube Body */}
            {/* Wide section (y: 60-120), Constricted throat (y: 75-105) */}
            <path
              d="M 15,60 L 90,60 Q 150,60 170,75 L 210,75 Q 230,60 285,60 L 285,120 Q 230,120 210,105 L 170,105 Q 150,120 90,120 L 15,120 Z"
              fill="#0369a1"
              fillOpacity="0.25"
              stroke="#64748b"
              strokeWidth="2"
            />

            {/* Liquid Streamlines */}
            <path
              d="M 20,75 L 90,75 Q 150,75 170,83 L 210,83 Q 230,75 280,75"
              fill="none"
              stroke={selectedFluid.color}
              strokeWidth="1.5"
              strokeDasharray="5 3"
              opacity="0.8"
            />
            <path
              d="M 20,90 L 280,90"
              fill="none"
              stroke={selectedFluid.color}
              strokeWidth="2"
              strokeDasharray="6 3"
            />
            <path
              d="M 20,105 L 90,105 Q 150,105 170,97 L 210,97 Q 230,105 280,105"
              fill="none"
              stroke={selectedFluid.color}
              strokeWidth="1.5"
              strokeDasharray="5 3"
              opacity="0.8"
            />

            {/* Velocity vectors */}
            <text x="58" y="105" fill="#f59e0b" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              v₁ = {v1.toFixed(1)} m/s
            </text>
            <text x="190" y="93" fill="#38bdf8" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              v₂ = {v2.toFixed(1)} m/s
            </text>
          </svg>

          {/* Real-time discharge readout */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-center font-mono text-xs">
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Pressure Drop</span>
              <span className="text-amber-300 font-bold">{(deltaPPa / 1000).toFixed(1)} kPa</span>
            </div>
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Speed Ratio (v₂/v₁)</span>
              <span className="text-cyan-300 font-bold">{areaRatio.toFixed(2)}×</span>
            </div>
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Liquid Head Drop</span>
              <span className="text-violet-300 font-bold">{manometerDiffM.toFixed(2)} m</span>
            </div>
          </div>
        </div>

        {/* Energy Density Telemetry & Bernoulli Balance */}
        <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px] font-mono">
          <div className="flex items-center justify-between text-[11px] text-white/40 mb-1">
            <span>BERNOULLI ENERGY BUDGET AUDIT</span>
            <span className="text-emerald-400 font-bold">Total Energy Conserved ✓</span>
          </div>

          <div className="space-y-2.5 my-auto">
            {/* Throat Pressure Hero Card */}
            <div className={`p-3 rounded-xl border flex items-center justify-between ${
              isCavitationRisk
                ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                : 'bg-cyan-950/20 border-cyan-500/30'
            }`}>
              <div>
                <span className="text-[10px] text-white/40 block uppercase font-bold">
                  {isCavitationRisk ? 'CAVITATION VAPOR PRESSURE RISK' : 'Throat Static Pressure (P₂)'}
                </span>
                <span className={`text-xl sm:text-2xl font-bold ${isCavitationRisk ? 'text-rose-400' : 'text-cyan-300'}`}>
                  {p2Kpa.toFixed(1)} <span className="text-xs font-normal text-white/60">kPa</span>
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-white/40 block">Inlet Pressure (P₁)</span>
                <span className="text-base font-bold text-amber-400">{p1Kpa.toFixed(1)} kPa</span>
              </div>
            </div>

            {/* Kinetic Energy Density Comparison */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Inlet Kinetic Density (½ρv₁²)</span>
                <span className="text-white/80 font-bold">{(keDensity1Pa / 1000).toFixed(2)} kPa</span>
                <span className="text-[10px] text-white/50 block font-sans">Low dynamic head</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Throat Kinetic Density (½ρv₂²)</span>
                <span className="text-cyan-300 font-bold">{(keDensity2Pa / 1000).toFixed(2)} kPa</span>
                <span className="text-[10px] text-white/50 block font-sans">High dynamic head</span>
              </div>
            </div>

            {/* Physical Principle Note */}
            <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5 text-[11px] text-white/70 font-sans">
              <strong>Bernoulli Law in Action:</strong> The constriction increases kinetic energy density by <span className="font-mono text-cyan-300">{((keDensity2Pa - keDensity1Pa)/1000).toFixed(1)} kPa</span>. By conservation of energy, this exact quantity is extracted directly from the static fluid pressure!
            </div>
          </div>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-sans">
        {/* Inlet Velocity */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Inlet Speed (v₁):</span>
            <span className="text-emerald-300 font-bold">{v1.toFixed(1)} m/s</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="4.0"
            step="0.2"
            value={v1}
            onChange={(e) => setV1(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>1.0 m/s</span>
            <span>4.0 m/s</span>
          </div>
        </div>

        {/* Inlet Pressure */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Inlet Pressure (P₁):</span>
            <span className="text-amber-300 font-bold">{p1Kpa.toFixed(0)} kPa</span>
          </div>
          <input
            type="range"
            min="100"
            max="250"
            step="5"
            value={p1Kpa}
            onChange={(e) => setP1Kpa(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>100 kPa (~1 atm)</span>
            <span>250 kPa</span>
          </div>
        </div>

        {/* Area Ratio */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Area Ratio (A₁/A₂):</span>
            <span className="text-cyan-300 font-bold">{areaRatio.toFixed(1)}×</span>
          </div>
          <input
            type="range"
            min="1.2"
            max="3.5"
            step="0.1"
            value={areaRatio}
            onChange={(e) => setAreaRatio(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>1.2×</span>
            <span>3.5× (Fast throat)</span>
          </div>
        </div>

        {/* Elevation Difference */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Height Diff (y₂ - y₁):</span>
            <span className="text-violet-300 font-bold">{deltaHM.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min="-2.0"
            max="2.0"
            step="0.5"
            value={deltaHM}
            onChange={(e) => setDeltaHM(Number(e.target.value))}
            className="w-full accent-violet-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>-2 m (Down)</span>
            <span>0 m (Flat)</span>
            <span>+2 m (Up)</span>
          </div>
        </div>
      </div>

      {/* Engineering Warning & Caveats */}
      <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-200/90 flex items-start gap-2.5 font-sans">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Physical Modeling Assumptions:</strong> Governed by steady, incompressible, inviscid (non-viscous), irrotational Bernoulli flow along a streamline. If local pressure drops below liquid vapor pressure, boiling occurs (cavitation), creating destructive vapor bubbles that collapse violently when reaching higher pressure regions downstream.
        </p>
      </div>
    </div>
  );
}
