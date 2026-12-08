import { useState } from 'react';
import { Wind, RotateCcw, ArrowRight, Gauge, Activity, Info, Droplet } from 'lucide-react';

export function ContinuityFlowLab() {
  const [fluidKey, setFluidKey] = useState<'water' | 'gasoline' | 'oil'>('water');
  const [d1Cm, setD1Cm] = useState(8.0); // 8 cm inlet diameter
  const [d2Cm, setD2Cm] = useState(4.0); // 4 cm throat diameter
  const [v1, setV1] = useState(1.5); // 1.5 m/s inlet velocity

  const fluids = {
    water: { name: 'Water', density: 1000, color: '#38bdf8' },
    gasoline: { name: 'Gasoline', density: 720, color: '#f59e0b' },
    oil: { name: 'Lubricating Oil', density: 880, color: '#a78bfa' }
  };

  const selectedFluid = fluids[fluidKey];

  // Mathematical Continuity Calculations
  const r1M = (d1Cm * 0.01) / 2;
  const r2M = (d2Cm * 0.01) / 2;
  const A1 = Math.PI * r1M * r1M; // m²
  const A2 = Math.PI * r2M * r2M; // m²
  const areaRatio = A1 / A2; // (d1/d2)²

  // Outlet velocity by Incompressible Continuity: A1 v1 = A2 v2
  const v2 = v1 * areaRatio;

  // Volume Flow Rate Q = A1 v1 = A2 v2
  const flowRateM3s = A1 * v1;
  const flowRateLps = flowRateM3s * 1000; // liters per second
  const flowRateCm3s = flowRateM3s * 1e6; // cm³/s

  // Mass Flow Rate m_dot = ρ Q
  const massFlowKgS = selectedFluid.density * flowRateM3s;

  const handleReset = () => {
    setFluidKey('water');
    setD1Cm(8.0);
    setD2Cm(4.0);
    setV1(1.5);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0A0E24] to-[#060916] border border-cyan-500/20 shadow-xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Wind className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Interactive Fluid Flow &amp; Continuity Laboratory
            </h4>
            <p className="text-[11.5px] text-white/50">
              Verify mass conservation in a tapering streamtube: A₁v₁ = A₂v₂ = Q (constant)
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
        {(['water', 'gasoline', 'oil'] as const).map((key) => (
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
        {/* SVG Tapering Pipe Rig */}
        <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px]">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mb-1">
            <span>CONVERGING PIPE RIG</span>
            <span className="text-cyan-400 font-bold">Velocity Gain: {areaRatio.toFixed(2)}×</span>
          </div>

          <svg viewBox="0 0 300 140" className="w-full h-36 my-auto">
            {/* Defs for Flow Particles Animation */}
            <defs>
              <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0369a1" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#0284c7" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.5" />
              </linearGradient>
            </defs>

            {/* Pipe Contour: Wide Left, Tapering Middle, Narrow Right */}
            {/* Top boundary y from 25 to 50, Bottom boundary y from 115 to 90 */}
            <path
              d="M 20,25 L 100,25 Q 160,25 180,50 L 280,50 L 280,90 L 180,90 Q 160,115 100,115 L 20,115 Z"
              fill="url(#pipeGrad)"
              stroke="#64748b"
              strokeWidth="2"
            />

            {/* Streamlines inside pipe (3 lines converging) */}
            <path
              d="M 25,45 L 100,45 Q 160,45 180,60 L 275,60"
              fill="none"
              stroke={selectedFluid.color}
              strokeWidth="1.5"
              strokeDasharray="5 3"
              opacity="0.8"
            />
            <path
              d="M 25,70 L 275,70"
              fill="none"
              stroke={selectedFluid.color}
              strokeWidth="2"
              strokeDasharray="6 3"
            />
            <path
              d="M 25,95 L 100,95 Q 160,95 180,80 L 275,80"
              fill="none"
              stroke={selectedFluid.color}
              strokeWidth="1.5"
              strokeDasharray="5 3"
              opacity="0.8"
            />

            {/* Section 1 Indicators */}
            <line x1="55" y1="27" x2="55" y2="113" stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" />
            <text x="55" y="20" fill="#f59e0b" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              d₁ = {d1Cm} cm
            </text>
            <text x="55" y="73" fill="#f8fafc" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              v₁ = {v1.toFixed(1)} m/s
            </text>

            {/* Flow Velocity Vector 1 */}
            <line x1="75" y1="70" x2={75 + Math.min(25, v1 * 8)} y2="70" stroke="#f59e0b" strokeWidth="2" />
            <polygon points={`${75 + Math.min(25, v1 * 8)},67 ${80 + Math.min(25, v1 * 8)},70 ${75 + Math.min(25, v1 * 8)},73`} fill="#f59e0b" />

            {/* Section 2 Indicators */}
            <line x1="230" y1="52" x2="230" y2="88" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2 2" />
            <text x="230" y="44" fill="#38bdf8" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              d₂ = {d2Cm} cm
            </text>
            <text x="230" y="73" fill="#f8fafc" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              v₂ = {v2.toFixed(1)} m/s
            </text>

            {/* Flow Velocity Vector 2 (Longer) */}
            <line x1="245" y1="70" x2={245 + Math.min(30, v2 * 4)} y2="70" stroke="#38bdf8" strokeWidth="2.5" />
            <polygon points={`${245 + Math.min(30, v2 * 4)},66 ${252 + Math.min(30, v2 * 4)},70 ${245 + Math.min(30, v2 * 4)},74`} fill="#38bdf8" />
          </svg>

          {/* Real-time discharge readout */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-center font-mono text-xs">
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Volume Flow Rate</span>
              <span className="text-cyan-300 font-bold">{flowRateLps.toFixed(2)} L/s</span>
            </div>
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Mass Flow Rate</span>
              <span className="text-emerald-300 font-bold">{massFlowKgS.toFixed(2)} kg/s</span>
            </div>
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Area Ratio (A₁/A₂)</span>
              <span className="text-amber-300 font-bold">{areaRatio.toFixed(2)}×</span>
            </div>
          </div>
        </div>

        {/* Telemetry & Continuity Verification Card */}
        <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px] font-mono">
          <div className="flex items-center justify-between text-[11px] text-white/40 mb-1">
            <span>CONTINUITY VERIFICATION</span>
            <span className="text-emerald-400 font-bold">Mass Conserved ✓</span>
          </div>

          <div className="space-y-2.5 my-auto">
            {/* Velocity Comparison Hero */}
            <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-white/40 block uppercase font-bold">Accelerated Throat Velocity (v₂)</span>
                <span className="text-xl sm:text-2xl font-bold text-cyan-300">
                  {v2.toFixed(2)} <span className="text-xs font-normal text-white/60">m/s</span>
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-white/40 block">Inlet Speed (v₁)</span>
                <span className="text-base font-bold text-amber-400">{v1.toFixed(2)} m/s</span>
              </div>
            </div>

            {/* Cross-Section Comparison */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Inlet Area (A₁)</span>
                <span className="text-white/90 font-bold">{(A1 * 1e4).toFixed(2)} cm²</span>
                <span className="text-[10px] text-white/50 block font-sans">Wide entrance</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Throat Area (A₂)</span>
                <span className="text-cyan-300 font-bold">{(A2 * 1e4).toFixed(2)} cm²</span>
                <span className="text-[10px] text-white/50 block font-sans">Constricted nozzle</span>
              </div>
            </div>

            {/* Mass Balance Check */}
            <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5 text-[11px] text-white/80 font-sans space-y-1">
              <div className="flex items-center justify-between font-mono text-[10px] text-emerald-400 font-bold">
                <span>Q₁ = A₁v₁ = {(A1 * v1 * 1000).toFixed(2)} L/s</span>
                <span>Q₂ = A₂v₂ = {(A2 * v2 * 1000).toFixed(2)} L/s</span>
              </div>
              <p className="text-[11px] text-white/60">
                Because density is constant, volume flow is conserved. When diameter drops from {d1Cm} cm to {d2Cm} cm (factor of {(d1Cm/d2Cm).toFixed(1)}), velocity scales by {(areaRatio).toFixed(2)}×.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
        {/* Inlet Diameter */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Inlet Diameter (d₁):</span>
            <span className="text-amber-300 font-bold">{d1Cm.toFixed(1)} cm</span>
          </div>
          <input
            type="range"
            min="5.0"
            max="15.0"
            step="0.5"
            value={d1Cm}
            onChange={(e) => setD1Cm(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>5 cm</span>
            <span>15 cm</span>
          </div>
        </div>

        {/* Throat Diameter */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Throat Diameter (d₂):</span>
            <span className="text-cyan-300 font-bold">{d2Cm.toFixed(1)} cm</span>
          </div>
          <input
            type="range"
            min="2.0"
            max="8.0"
            step="0.5"
            value={d2Cm}
            onChange={(e) => setD2Cm(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>2 cm</span>
            <span>8 cm</span>
          </div>
        </div>

        {/* Inlet Velocity */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Inlet Velocity (v₁):</span>
            <span className="text-emerald-300 font-bold">{v1.toFixed(1)} m/s</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="4.0"
            step="0.1"
            value={v1}
            onChange={(e) => setV1(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>0.5 m/s</span>
            <span>4.0 m/s</span>
          </div>
        </div>
      </div>

      {/* Engineering & Modeling Caveats */}
      <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-200/90 flex items-start gap-2.5 font-sans">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Physical Modeling Assumptions:</strong> Fluid is assumed strictly incompressible (Mach number M ≪ 0.3) in steady, laminar, non-viscous streamline flow with no boundary layer separation. Local velocity across any cross section is represented by its area-averaged mean.
        </p>
      </div>
    </div>
  );
}
