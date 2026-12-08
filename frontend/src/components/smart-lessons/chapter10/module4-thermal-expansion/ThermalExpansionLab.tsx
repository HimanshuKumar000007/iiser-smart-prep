import { useState } from 'react';
import { Gauge, RotateCcw, Sliders, Activity, AlertTriangle, Droplets, ArrowRight } from 'lucide-react';

interface ExpansionMaterial {
  name: string;
  alpha: number; // K^-1
  youngsModulus: number; // Pa (N/m^2)
  color: string;
}

const EXP_MATERIALS: Record<string, ExpansionMaterial> = {
  steel: { name: 'Structural Steel', alpha: 1.2e-5, youngsModulus: 2.0e11, color: '#94a3b8' },
  brass: { name: 'Yellow Brass', alpha: 1.9e-5, youngsModulus: 1.0e11, color: '#f59e0b' },
  copper: { name: 'Pure Copper', alpha: 1.7e-5, youngsModulus: 1.2e11, color: '#ea580c' },
  aluminum: { name: 'Aluminum Alloy', alpha: 2.4e-5, youngsModulus: 0.7e11, color: '#38bdf8' },
  invar: { name: 'Invar (Fe-Ni 36%)', alpha: 0.09e-5, youngsModulus: 1.4e11, color: '#a855f7' }
};

export function ThermalExpansionLab() {
  const [labMode, setLabMode] = useState<'rod' | 'bimetallic' | 'water'>('rod');

  // Mode 1: Rod & Clamped Stress State
  const [selectedMat, setSelectedMat] = useState<string>('steel');
  const [initialLengthM, setInitialLengthM] = useState<number>(2.0); // 2 meters
  const [crossSectionCm2, setCrossSectionCm2] = useState<number>(20.0); // 20 cm²
  const [deltaTemp, setDeltaTemp] = useState<number>(50); // ΔT = +50°C
  const [isClamped, setIsClamped] = useState<boolean>(false);

  // Mode 2: Bimetallic Strip State
  const [bimetalDeltaT, setBimetalDeltaT] = useState<number>(40); // -50 to +100°C

  // Mode 3: Water Anomaly Temperature
  const [waterTempC, setWaterTempC] = useState<number>(4.0); // 0 to 20°C

  const mat = EXP_MATERIALS[selectedMat];
  const areaM2 = crossSectionCm2 * 1e-4;

  // Free expansion: ΔL = L₀ α ΔT (in mm)
  const deltaLMeters = initialLengthM * mat.alpha * deltaTemp;
  const deltaLMm = deltaLMeters * 1000;
  const newLengthM = initialLengthM + deltaLMeters;

  // Clamped stress: σ = Y α ΔT (in MPa)
  const thermalStressPa = isClamped ? mat.youngsModulus * mat.alpha * Math.abs(deltaTemp) : 0;
  const thermalStressMpa = thermalStressPa / 1e6;
  const thermalForceN = thermalStressPa * areaM2;

  // Bimetallic strip curvature: Brass (α₁) vs Steel (α₂)
  const alpha1 = EXP_MATERIALS.brass.alpha;
  const alpha2 = EXP_MATERIALS.steel.alpha;
  const stripThicknessM = 0.002; // 2 mm
  const diffAlpha = alpha1 - alpha2;
  const curvatureK = bimetalDeltaT !== 0 ? (1.5 * diffAlpha * bimetalDeltaT) / stripThicknessM : 0;
  const deflectionMm = (curvatureK * Math.pow(0.1, 2) * 1000) / 2; // for 10 cm strip

  // Water density empirical polynomial near 4°C
  // ρ(T) ≈ 1000 * (1 - (T - 3.98)² / 508929 * ((T + 283) / (T + 68)))
  const waterDensity = 1000 * (1 - (Math.pow(waterTempC - 3.98, 2) / 508929) * ((waterTempC + 283) / (waterTempC + 68)));

  const handleReset = () => {
    setSelectedMat('steel');
    setInitialLengthM(2.0);
    setCrossSectionCm2(20.0);
    setDeltaTemp(50);
    setIsClamped(false);
    setBimetalDeltaT(40);
    setWaterTempC(4.0);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Thermal Expansion &amp; Thermal Stress Laboratory
            </h4>
            <p className="text-[11.5px] text-white/50">
              Interactive physics of linear expansion, constrained thermal stress, bimetallic bending &amp; water anomaly
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
            <button
              onClick={() => setLabMode('rod')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                labMode === 'rod'
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Solid Rod &amp; Stress
            </button>
            <button
              onClick={() => setLabMode('bimetallic')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                labMode === 'bimetallic'
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Bimetallic Strip
            </button>
            <button
              onClick={() => setLabMode('water')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                labMode === 'water'
                  ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Water Anomaly (4°C)
            </button>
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

      {/* ── MODE 1: SOLID ROD & THERMAL STRESS ───────────────────────────────── */}
      {labMode === 'rod' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Visualizer */}
            <div className="lg:col-span-7 p-4 rounded-xl bg-[#090D22]/90 border border-white/10 flex flex-col items-center justify-between space-y-4">
              <div className="w-full flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                  {isClamped ? 'Rigidly Constrained (Thermal Stress Mode)' : 'Unconstrained (Free Elongation Mode)'}
                </span>
                <span className="text-[11px] font-mono text-white/60">
                  {mat.name}
                </span>
              </div>

              {/* Rod Visual Canvas */}
              <div className="relative w-full h-32 flex items-center justify-center px-4">
                {/* Abutments if clamped */}
                {isClamped && (
                  <>
                    <div className="absolute left-2 top-4 bottom-4 w-5 bg-gradient-to-r from-red-800 to-red-600 rounded border-2 border-red-400/60 shadow-lg flex items-center justify-center z-20">
                      <span className="text-[8px] font-mono font-bold text-white -rotate-90">WALL</span>
                    </div>
                    <div className="absolute right-2 top-4 bottom-4 w-5 bg-gradient-to-l from-red-800 to-red-600 rounded border-2 border-red-400/60 shadow-lg flex items-center justify-center z-20">
                      <span className="text-[8px] font-mono font-bold text-white 90">WALL</span>
                    </div>
                  </>
                )}

                {/* Expanding Metal Rod */}
                <div
                  className="h-10 rounded transition-all duration-200 shadow-md relative flex items-center justify-center border"
                  style={{
                    backgroundColor: mat.color,
                    borderColor: '#ffffff30',
                    width: isClamped ? '85%' : `${Math.min(95, 75 + deltaLMm * 2)}%`
                  }}
                >
                  <span className="text-xs font-mono font-bold text-black drop-shadow-sm px-2 truncate">
                    {isClamped ? `L₀ = ${initialLengthM.toFixed(2)} m (Constrained)` : `L = ${newLengthM.toFixed(4)} m (+${deltaLMm.toFixed(2)} mm)`}
                  </span>
                  {/* Internal Stress Warning Pattern if clamped */}
                  {isClamped && thermalStressMpa > 0 && (
                    <div className="absolute inset-0 bg-red-600/30 animate-pulse rounded pointer-events-none" />
                  )}
                </div>
              </div>

              {/* Toggle Clamped / Free */}
              <div className="flex items-center gap-3 font-sans text-xs">
                <button
                  onClick={() => setIsClamped(false)}
                  className={`px-3 py-1.5 rounded-lg border font-mono transition-all cursor-pointer ${
                    !isClamped ? 'bg-amber-500 text-black font-bold border-amber-400' : 'bg-white/5 text-white/60 border-white/10'
                  }`}
                >
                  Free Expansion (ΔL &gt; 0, σ = 0)
                </button>
                <button
                  onClick={() => setIsClamped(true)}
                  className={`px-3 py-1.5 rounded-lg border font-mono transition-all cursor-pointer ${
                    isClamped ? 'bg-red-500 text-white font-bold border-red-400 shadow-lg shadow-red-500/20' : 'bg-white/5 text-white/60 border-white/10'
                  }`}
                >
                  Rigidly Clamped (ΔL = 0, σ = YαΔT)
                </button>
              </div>
            </div>

            {/* Controls */}
            <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22]/90 border border-white/10 space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <span className="text-white/80 font-bold">Select Material:</span>
                <select
                  value={selectedMat}
                  onChange={(e) => setSelectedMat(e.target.value)}
                  className="w-full bg-white/10 text-white border border-white/10 rounded px-2.5 py-1.5 text-xs font-mono"
                >
                  {Object.entries(EXP_MATERIALS).map(([key, m]) => (
                    <option key={key} value={key} className="bg-[#090D22] text-white">
                      {m.name} (α = {(m.alpha * 1e6).toFixed(2)} × 10⁻⁶ K⁻¹, Y = {(m.youngsModulus / 1e9).toFixed(0)} GPa)
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Temperature Change (ΔT):</span>
                  <span className="font-mono text-amber-300 font-bold">+{deltaTemp}°C</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="150"
                  step="5"
                  value={deltaTemp}
                  onChange={(e) => setDeltaTemp(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Initial Length (L₀):</span>
                  <span className="font-mono text-cyan-300 font-bold">{initialLengthM.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10.0"
                  step="0.5"
                  value={initialLengthM}
                  onChange={(e) => setInitialLengthM(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Cross-Section Area (A):</span>
                  <span className="font-mono text-emerald-300 font-bold">{crossSectionCm2} cm²</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={crossSectionCm2}
                  onChange={(e) => setCrossSectionCm2(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Readout Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Linear Elongation ΔL</span>
              <span className="text-sm sm:text-base font-bold font-mono text-amber-300">
                {isClamped ? '0.00 mm (Restrained)' : `+${deltaLMm.toFixed(2)} mm`}
              </span>
              <span className="text-[10px] text-white/40 block">Fractional: {(mat.alpha * deltaTemp * 1e4).toFixed(2)} × 10⁻⁴</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Induced Thermal Stress σ</span>
              <span className={`text-sm sm:text-base font-bold font-mono ${isClamped ? 'text-red-400' : 'text-emerald-400'}`}>
                {isClamped ? `${thermalStressMpa.toFixed(1)} MPa` : '0 MPa (Free)'}
              </span>
              <span className="text-[10px] text-white/40 block">{isClamped ? 'Compressive' : 'Unstressed'}</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Abutment Thrust Force F</span>
              <span className={`text-sm sm:text-base font-bold font-mono ${isClamped ? 'text-purple-300' : 'text-white/40'}`}>
                {isClamped ? `${(thermalForceN / 1000).toFixed(1)} kN` : '0 kN'}
              </span>
              <span className="text-[10px] text-white/40 block">{isClamped ? `~${(thermalForceN / 9800).toFixed(1)} metric tons` : 'No reaction'}</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-[10px] font-mono text-white/50 block">Cubical Expansion γ ≈ 3α</span>
              <span className="text-sm sm:text-base font-bold font-mono text-cyan-300">
                {(mat.alpha * 3 * 1e6).toFixed(2)} × 10⁻⁶ K⁻¹
              </span>
              <span className="text-[10px] text-white/40 block">Area β ≈ 2α = {(mat.alpha * 2 * 1e6).toFixed(1)} × 10⁻⁶</span>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 2: BIMETALLIC STRIP ────────────────────────────────────────── */}
      {labMode === 'bimetallic' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                Bimetallic Strip Deflection: Brass (α = 19 × 10⁻⁶) &amp; Steel (α = 12 × 10⁻⁶)
              </span>
              <span className="text-xs font-mono text-amber-300">
                ΔT = {bimetalDeltaT > 0 ? `+${bimetalDeltaT}` : bimetalDeltaT}°C
              </span>
            </div>

            {/* Bimetallic Strip Curved SVG Display */}
            <div className="w-full flex justify-center py-4 bg-black/40 rounded-xl border border-white/5">
              <svg viewBox="0 0 400 120" className="w-full max-w-md h-32 select-none">
                {/* Fixed support base at left */}
                <rect x="20" y="20" width="16" height="80" fill="#475569" stroke="#94a3b8" />
                <text x="24" y="65" fill="#ffffff" fontSize="9" fontFamily="monospace" transform="rotate(-90 24 65)">FIXED</text>

                {/* Curved Upper Layer: Brass (Orange) */}
                <path
                  d={`M 36 56 Q 200 ${56 + deflectionMm * 1.8} 360 ${56 + deflectionMm * 3.5}`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Curved Lower Layer: Steel (Silver) */}
                <path
                  d={`M 36 64 Q 200 ${64 + deflectionMm * 1.8} 360 ${64 + deflectionMm * 3.5}`}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* Tip contact marker */}
                <circle cx="360" cy={60 + deflectionMm * 3.5} r="4" fill="#38bdf8" />
              </svg>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-white/80">
                <span>Adjust Temperature Deviation (ΔT from 20°C):</span>
                <span className="font-mono text-amber-300 font-bold">{bimetalDeltaT}°C</span>
              </div>
              <input
                type="range"
                min="-50"
                max="100"
                step="2"
                value={bimetalDeltaT}
                onChange={(e) => setBimetalDeltaT(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-white/40">
                <span>-50°C (Cools: curves toward Brass)</span>
                <span>0°C (Straight)</span>
                <span>+100°C (Heats: curves toward Steel)</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-sans text-white/80 space-y-1">
              <span className="font-bold text-amber-300 font-mono">Deflection Mechanics:</span>
              <p className="text-white/70">
                Because brass expands more than steel (<span className="font-mono text-amber-300">α_brass &gt; α_steel</span>), heating makes the brass layer longer, forcing the composite strip to curl into an arc with <strong>brass on the outside (convex side)</strong> and steel on the inside (concave side). Upon cooling, the opposite curvature occurs! This differential expansion powers thermostats, fire alarms, and bimetallic dial thermometers.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 3: ANOMALOUS EXPANSION OF WATER ───────────────────────────── */}
      {labMode === 'water' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                Anomalous Expansion of Water: Maximum Density at 3.98°C (~4°C)
              </span>
              <span className="text-xs font-mono text-cyan-300 font-bold">
                T = {waterTempC.toFixed(1)}°C | ρ = {waterDensity.toFixed(3)} kg/m³
              </span>
            </div>

            {/* Lake Cross-Section Profile Visualizer */}
            <div className="relative w-full h-44 rounded-xl border border-white/10 bg-gradient-to-b from-[#0284c7]/20 via-[#0369a1]/40 to-[#082f49] overflow-hidden flex flex-col justify-between p-3 font-sans">
              {/* Frozen surface layer if below 0 */}
              <div className="flex items-center justify-between bg-cyan-200/20 border border-cyan-200/40 rounded px-2.5 py-1 text-xs font-mono text-cyan-200">
                <span>Surface Layer (Freezing Atmosphere)</span>
                <span>0.0°C Ice (ρ ≈ 917 kg/m³ — Floats!)</span>
              </div>

              {/* Water Column Inversion Profile */}
              <div className="text-center text-xs space-y-0.5">
                <span className="text-[11px] font-mono text-white/60">Selected Water Packet:</span>
                <span className="font-mono font-bold text-cyan-300 text-sm block">
                  {waterTempC.toFixed(1)}°C ⟹ {waterDensity.toFixed(2)} kg/m³
                </span>
                <span className="text-[10px] text-white/40">
                  {waterTempC < 4 ? 'Negative Expansion (γ < 0): expands as cooled!' : 'Normal Expansion (γ > 0): expands as heated!'}
                </span>
              </div>

              {/* Lake Bottom Layer */}
              <div className="flex items-center justify-between bg-blue-950/80 border border-blue-500/30 rounded px-2.5 py-1 text-xs font-mono text-cyan-300">
                <span>Lake Bed Deep Basin (Aquatic Haven)</span>
                <span>4.0°C Heaviest Water (ρ = 1000.00 kg/m³)</span>
              </div>
            </div>

            {/* Water Temp Slider */}
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-white/80">
                <span>Probe Water Temperature:</span>
                <span className="font-mono text-cyan-300 font-bold">{waterTempC.toFixed(1)}°C</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                step="0.2"
                value={waterTempC}
                onChange={(e) => setWaterTempC(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-white/40">
                <span>0°C (Ice/Water)</span>
                <span className="text-cyan-300 font-bold">3.98°C (Peak Density)</span>
                <span>10°C</span>
                <span>20°C (Normal Liquid)</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs font-sans text-white/80 space-y-1">
              <span className="font-bold text-cyan-300 font-mono">Crucial Ecological Significance:</span>
              <p className="text-white/70">
                Between 0°C and 4°C, water contracts upon heating (<span className="font-mono text-cyan-300">γ &lt; 0</span>) and expands upon cooling! As autumn lakes cool, water reaches maximum density at 4°C and sinks to the bottom. Water colder than 4°C is lighter, so it floats to the surface and freezes into ice at 0°C. Because ice has low thermal conductivity and floats, it insulates the liquid water beneath at 4°C, allowing fish and aquatic ecosystems to survive harsh subzero winters!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
