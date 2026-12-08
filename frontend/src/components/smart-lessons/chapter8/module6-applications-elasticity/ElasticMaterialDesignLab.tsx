import { useState } from 'react';
import { Anchor, RotateCcw, ShieldCheck, AlertTriangle, AlertOctagon, Info } from 'lucide-react';

export function ElasticMaterialDesignLab() {
  const [materialKey, setMaterialKey] = useState<'hss' | 'mild' | 'titanium' | 'bronze'>('hss');
  const [massKg, setMassKg] = useState(10000); // 10 metric tons default
  const [lengthM, setLengthM] = useState(30); // 30 m hoist cable
  const [diameterMm, setDiameterMm] = useState(25); // 25 mm diameter
  const [factorOfSafety, setFactorOfSafety] = useState(4.0); // standard safety factor

  const materials = {
    hss: { name: 'High-Tensile Steel Rope', yieldMpa: 800, utsMpa: 1200, Y: 200e9, color: '#38bdf8' },
    mild: { name: 'Mild Structural Steel', yieldMpa: 250, utsMpa: 450, Y: 200e9, color: '#94a3b8' },
    titanium: { name: 'Titanium Ti-6Al-4V', yieldMpa: 880, utsMpa: 950, Y: 114e9, color: '#a78bfa' },
    bronze: { name: 'Aluminium Bronze', yieldMpa: 350, utsMpa: 600, Y: 110e9, color: '#f59e0b' }
  };

  const mat = materials[materialKey];
  const g = 9.8; // m/s²
  const forceN = massKg * g;
  const diameterM = diameterMm * 1e-3;
  const areaM2 = (Math.PI * diameterM * diameterM) / 4;
  const areaMm2 = areaM2 * 1e6;

  // Working Stress & Safety
  const appliedStressPa = forceN / areaM2;
  const appliedStressMpa = appliedStressPa / 1e6;
  const allowableStressMpa = mat.yieldMpa / factorOfSafety;

  const actualFos = mat.yieldMpa / appliedStressMpa;

  // Extension ΔL = FL / (AY)
  const deltaLM = (forceN * lengthM) / (areaM2 * mat.Y);
  const deltaLMm = deltaLM * 1e3;

  // Stored strain energy U = ½ F ΔL
  const storedEnergyJ = 0.5 * forceN * deltaLM;

  // Design Status
  const isSafe = appliedStressMpa <= allowableStressMpa;
  const isYielded = appliedStressMpa >= mat.yieldMpa;

  const handleReset = () => {
    setMaterialKey('hss');
    setMassKg(10000);
    setLengthM(30);
    setDiameterMm(25);
    setFactorOfSafety(4.0);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0A0E24] to-[#060916] border border-cyan-500/20 shadow-xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Anchor className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Interactive Elastic Material Design Laboratory (Simplified Model)
            </h4>
            <p className="text-[11.5px] text-white/50">
              Idealized axial tensile stress check &amp; factor-of-safety demonstration for load-bearing members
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

      {/* Material Selector Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        <span className="text-[11px] font-mono text-white/40 uppercase shrink-0 mr-1">Material:</span>
        {(['hss', 'mild', 'titanium', 'bronze'] as const).map((mKey) => (
          <button
            key={mKey}
            onClick={() => setMaterialKey(mKey)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
              materialKey === mKey
                ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                : 'bg-[#080D20] text-white/60 hover:text-white border border-white/10'
            }`}
          >
            {materials[mKey].name} (σ_y = {materials[mKey].yieldMpa} MPa)
          </button>
        ))}
      </div>

      {/* Main Structural Simulation Rig */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* SVG Cable Rig View */}
        <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px]">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mb-1">
            <span>IDEALIZED TENSION MEMBER RIG</span>
            <span className={isYielded ? 'text-rose-400 font-bold' : isSafe ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
              {isYielded ? '● DANGER: PLASTIC YIELD' : isSafe ? '● Within illustrative stress limit' : '▲ OVERSTRESSED'}
            </span>
          </div>

          <svg viewBox="0 0 280 130" className="w-full h-32 my-auto">
            {/* Hoist Overhead Pulley Drum */}
            <circle cx="140" cy="15" r="12" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
            <circle cx="140" cy="15" r="4" fill="#94a3b8" />

            {/* Suspended Braided Cable */}
            {(() => {
              const visualExt = Math.min(25, deltaLMm * 0.4);
              const cableEndY = 80 + visualExt;
              const cableColor = isYielded ? '#ef4444' : isSafe ? '#38bdf8' : '#f59e0b';
              return (
                <>
                  <line
                    x1="140"
                    y1="27"
                    x2="140"
                    y2={cableEndY}
                    stroke={cableColor}
                    strokeWidth={Math.max(2, diameterMm * 0.15)}
                    strokeDasharray={isYielded ? '4 2' : 'none'}
                  />
                  {/* Heavy Payload Crate */}
                  <rect
                    x="110"
                    y={cableEndY}
                    width="60"
                    height="28"
                    fill="#0f172a"
                    stroke={cableColor}
                    strokeWidth="1.5"
                    rx="3"
                  />
                  <text x="140" y={cableEndY + 17} fill="#f1f5f9" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    {(massKg / 1000).toFixed(1)} T
                  </text>
                </>
              );
            })()}
          </svg>

          {/* Quick Diagnostics */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-center font-mono text-xs">
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Total Load Force</span>
              <span className="text-cyan-300 font-bold">{(forceN / 1000).toFixed(1)} kN</span>
            </div>
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Cable Extension</span>
              <span className="text-amber-300 font-bold">{deltaLMm.toFixed(1)} mm</span>
            </div>
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Strain Energy (U)</span>
              <span className="text-violet-300 font-bold">{storedEnergyJ.toFixed(1)} J</span>
            </div>
          </div>
        </div>

        {/* Structural Safety & Margin Calculation Card */}
        <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px] font-mono">
          <div className="flex items-center justify-between text-[11px] text-white/40 mb-1">
            <span>ENGINEERING DESIGN AUDIT</span>
            <span className="text-amber-400 font-bold">Target FoS: {factorOfSafety.toFixed(1)}×</span>
          </div>

          <div className="space-y-2.5 my-auto">
            {/* Status Hero Card */}
            <div className={`p-3 rounded-xl border flex items-center justify-between ${
              isYielded
                ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                : isSafe
                ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                : 'bg-amber-950/30 border-amber-500/40 text-amber-200'
            }`}>
              <div className="flex items-center gap-2.5">
                {isYielded ? (
                  <AlertOctagon className="w-5 h-5 text-rose-400 shrink-0" />
                ) : isSafe ? (
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                )}
                <div>
                  <span className="text-[10px] uppercase font-bold block">
                    {isYielded ? 'CRITICAL STRUCTURAL FAILURE' : isSafe ? 'ILLUSTRATIVE ALLOWABLE STRESS' : 'EXCEEDS FACTOR OF SAFETY'}
                  </span>
                  <span className="text-sm sm:text-base font-bold font-sans">
                    {isYielded
                      ? 'Yield Exceeded (Plastic Deformation)'
                      : isSafe
                      ? 'Passes simplified axial-stress check'
                      : 'High Stress (Increase Member Diameter)'}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-white/40 block">Operating FoS</span>
                <span className="text-base font-bold">{actualFos.toFixed(2)}×</span>
              </div>
            </div>

            {/* Stress Comparison Row */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Applied Working Stress</span>
                <span className={`font-bold ${isYielded ? 'text-rose-400' : isSafe ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {appliedStressMpa.toFixed(1)} MPa
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Allowable Limit (σ_y / FoS)</span>
                <span className="text-cyan-300 font-bold">{allowableStressMpa.toFixed(1)} MPa</span>
              </div>
            </div>

            {/* Material Yield & Area */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Material Yield Strength</span>
                <span className="text-white/80">{mat.yieldMpa} MPa</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Cable Cross-Section</span>
                <span className="text-white/80">{areaMm2.toFixed(1)} mm²</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-sans">
        {/* Payload Mass Slider */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Payload Mass (M):</span>
            <span className="text-cyan-300 font-bold">{(massKg / 1000).toFixed(1)} Tons</span>
          </div>
          <input
            type="range"
            min="1000"
            max="30000"
            step="1000"
            value={massKg}
            onChange={(e) => setMassKg(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>1 T</span>
            <span>30 T</span>
          </div>
        </div>

        {/* Cable Diameter Slider */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Cable Diameter (d):</span>
            <span className="text-amber-300 font-bold">{diameterMm} mm</span>
          </div>
          <input
            type="range"
            min="10"
            max="50"
            step="1"
            value={diameterMm}
            onChange={(e) => setDiameterMm(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>10 mm</span>
            <span>50 mm</span>
          </div>
        </div>

        {/* Cable Length Slider */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Length (L):</span>
            <span className="text-violet-300 font-bold">{lengthM} m</span>
          </div>
          <input
            type="range"
            min="10"
            max="80"
            step="5"
            value={lengthM}
            onChange={(e) => setLengthM(Number(e.target.value))}
            className="w-full accent-violet-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>10 m</span>
            <span>80 m</span>
          </div>
        </div>

        {/* Factor of Safety Slider */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Design FoS:</span>
            <span className="text-emerald-300 font-bold">{factorOfSafety.toFixed(1)}×</span>
          </div>
          <input
            type="range"
            min="2.0"
            max="6.0"
            step="0.5"
            value={factorOfSafety}
            onChange={(e) => setFactorOfSafety(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>2.0×</span>
            <span>6.0×</span>
          </div>
        </div>
      </div>

      {/* Engineering Caveats & Disclaimer */}
      <div className="space-y-2">
        <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200/90 flex items-start gap-2.5 font-sans">
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-amber-300">
              Educational model only. Not a lifting-system certification or professional engineering design.
            </p>
            <p className="leading-relaxed text-white/70">
              This interactive demonstration models an idealized solid circular tension rod under quasi-static axial load. In industrial crane and rigging applications, actual stranded wire ropes comprise dozens of cold-drawn steel wires wrapped around a core with metallic fill factors of only 50%–65% (meaning nominal cross-sectional area overstates the load-bearing steel area). Practical lifting design strictly governs by Minimum Breaking Force (MBF), bending fatigue over sheaves, dynamic acceleration g-factors, terminations, and statutory standards (e.g., ISO 4309, ASME B30).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
