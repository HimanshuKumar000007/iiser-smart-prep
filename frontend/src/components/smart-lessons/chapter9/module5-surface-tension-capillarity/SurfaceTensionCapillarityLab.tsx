import { useState } from 'react';
import { Activity, RotateCcw, Droplets, Info, Sparkles, Scale, Gauge } from 'lucide-react';

interface PresetLiquid {
  name: string;
  gamma: number; // N/m
  density: number; // kg/m³
  contactAngleDeg: number;
  color: string;
  isDepression?: boolean;
}

const PRESET_LIQUIDS: Record<string, PresetLiquid> = {
  water: {
    name: 'Pure Water (Glass)',
    gamma: 0.0728,
    density: 1000,
    contactAngleDeg: 0,
    color: '#38bdf8'
  },
  mercury: {
    name: 'Mercury (Glass)',
    gamma: 0.465,
    density: 13600,
    contactAngleDeg: 138,
    color: '#94a3b8',
    isDepression: true
  },
  soapSolution: {
    name: 'Soap Solution',
    gamma: 0.025,
    density: 1000,
    contactAngleDeg: 10,
    color: '#a78bfa'
  },
  ethanol: {
    name: 'Ethanol (Alcohol)',
    gamma: 0.0223,
    density: 789,
    contactAngleDeg: 0,
    color: '#34d399'
  }
};

export function SurfaceTensionCapillarityLab() {
  const [activeTab, setActiveTab] = useState<'capillary' | 'laplace'>('capillary');

  // Capillary State
  const [liquidKey, setLiquidKey] = useState<string>('water');
  const [tubeRadiusMm, setTubeRadiusMm] = useState<number>(0.50); // 0.50 mm
  const [customAngleDeg, setCustomAngleDeg] = useState<number>(0);

  // Laplace Bubble/Drop State
  const [systemType, setSystemType] = useState<'drop' | 'soapBubble'>('soapBubble');
  const [bubbleRadiusMm, setBubbleRadiusMm] = useState<number>(3.0);
  const [gammaNm, setGammaNm] = useState<number>(0.030); // 30 mN/m

  const g = 9.8; // m/s²
  const activeLiquid = PRESET_LIQUIDS[liquidKey];

  // 1. Capillary Calculations (Jurin's Law)
  const rM = tubeRadiusMm * 1e-3;
  const thetaRad = (customAngleDeg * Math.PI) / 180;
  const cosTheta = Math.cos(thetaRad);

  // h = 2 γ cosθ / (ρ g r)
  const heightM = (2 * activeLiquid.gamma * cosTheta) / (activeLiquid.density * g * rM);
  const heightCm = heightM * 100;
  const meniscusRadiusM = Math.abs(rM / (cosTheta !== 0 ? cosTheta : 1e-6));
  const liftedMassGrams = Math.abs(activeLiquid.density * Math.PI * Math.pow(rM, 2) * heightM * 1000);

  // Energy balance in capillary rise
  const peGravJ = 0.5 * (liftedMassGrams * 1e-3) * g * heightM; // U = 1/2 m g h
  const workSurfaceTensionJ = (2 * Math.PI * rM * activeLiquid.gamma * Math.abs(cosTheta)) * Math.abs(heightM);

  // 2. Laplace Pressure Calculations
  const rBubbleM = bubbleRadiusMm * 1e-3;
  // Drop: ΔP = 2γ/r. Soap bubble (2 surfaces): ΔP = 4γ/r
  const deltaPPa = systemType === 'drop' ? (2 * gammaNm) / rBubbleM : (4 * gammaNm) / rBubbleM;
  const surfaceAreaM2 = 4 * Math.PI * Math.pow(rBubbleM, 2);
  const totalSurfaceEnergyJ = systemType === 'drop' ? gammaNm * surfaceAreaM2 : 2 * gammaNm * surfaceAreaM2;

  const handleSelectLiquid = (key: string) => {
    setLiquidKey(key);
    setCustomAngleDeg(PRESET_LIQUIDS[key].contactAngleDeg);
  };

  const handleReset = () => {
    setLiquidKey('water');
    setTubeRadiusMm(0.50);
    setCustomAngleDeg(0);
    setSystemType('soapBubble');
    setBubbleRadiusMm(3.0);
    setGammaNm(0.030);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0A0E24] to-[#060916] border border-cyan-500/20 shadow-xl space-y-6 font-heading">
      {/* Lab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base sm:text-lg font-bold text-white">
              Surface Tension &amp; Capillarity Laboratory
            </h3>
          </div>
          <p className="text-xs text-white/60 font-sans mt-0.5">
            Explore Jurin's capillary rise law, contact angles, meniscus curvature, and Laplace excess pressure in bubbles and drops.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 border border-white/10 p-0.5 text-xs font-mono">
            <button
              onClick={() => setActiveTab('capillary')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'capillary'
                  ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Capillary Rise
            </button>
            <button
              onClick={() => setActiveTab('laplace')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'laplace'
                  ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Laplace Pressure
            </button>
          </div>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all cursor-pointer"
            title="Reset to Defaults"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── MODE 1: CAPILLARY RISE & JURIN'S LAW ─────────────────────────── */}
      {activeTab === 'capillary' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Visual Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="text-xs font-mono text-white/50 mb-2 flex items-center justify-between w-full px-2">
              <span>Capillary Tube Simulation</span>
              <span className="text-cyan-400 font-bold">
                h = {heightCm >= 0 ? `+${heightCm.toFixed(2)} cm` : `${heightCm.toFixed(2)} cm`}
              </span>
            </div>

            {/* Apparatus Container */}
            <div className="relative w-48 sm:w-56 h-[320px] rounded-2xl border border-white/10 bg-[#040714] overflow-hidden shadow-2xl p-3 flex flex-col justify-end items-center">
              {/* Reservoir Liquid Tank */}
              <div
                className="w-full h-24 rounded-b-xl border-t border-white/20 transition-all duration-500 relative flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: `${activeLiquid.color}25` }}
              >
                {/* Horizontal reference baseline */}
                <div className="absolute top-0 inset-x-0 h-0.5 bg-white/40" />
                <span className="text-[10px] font-mono text-white/40 z-10">Free Surface (h = 0)</span>
              </div>

              {/* Central Capillary Glass Tube */}
              <div
                className="absolute top-6 bottom-4 rounded-t-lg border-x-2 border-white/40 bg-white/[0.04] transition-all flex flex-col justify-end items-center"
                style={{
                  width: `${Math.min(50, Math.max(14, tubeRadiusMm * 40))}px`
                }}
              >
                {/* Scaled Liquid Column in Tube */}
                <div
                  className="w-full transition-all duration-500 relative"
                  style={{
                    backgroundColor: `${activeLiquid.color}80`,
                    // baseline height is at bottom: 76px (reservoir height). If heightCm > 0 it rises up; if < 0 it depresses down
                    bottom: '76px',
                    height: `${Math.min(180, Math.max(10, Math.abs(heightCm) * 25))}px`,
                    transform: heightCm >= 0 ? 'none' : 'translateY(100%)'
                  }}
                >
                  {/* Meniscus arc */}
                  <div
                    className="absolute -top-1.5 inset-x-0 h-3 rounded-full border-t border-white/80"
                    style={{
                      transform: customAngleDeg > 90 ? 'rotate(180deg)' : 'none',
                      backgroundColor: `${activeLiquid.color}aa`
                    }}
                  />
                </div>
              </div>

              {/* Height Arrow & Label */}
              <div
                className="absolute right-4 pointer-events-none flex items-center gap-1 font-mono text-xs"
                style={{
                  bottom: heightCm >= 0 ? `${76 + Math.min(170, heightCm * 24)}px` : `${76 - Math.min(60, Math.abs(heightCm) * 24)}px`
                }}
              >
                <div className="w-4 h-0.5 bg-cyan-400" />
                <span className="text-cyan-300 font-bold">{heightCm.toFixed(1)} cm</span>
              </div>
            </div>

            <div className="mt-3 text-center text-xs font-mono text-white/60">
              Meniscus Radius <code className="text-cyan-300">R = {(meniscusRadiusM * 1000).toFixed(2)} mm</code>
            </div>
          </div>

          {/* Controls & Metrics (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Liquid Presets */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white/80 uppercase tracking-wider block font-heading">
                Select Liquid (γ &amp; ρ)
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(PRESET_LIQUIDS).map(([key, liq]) => (
                  <button
                    key={key}
                    onClick={() => handleSelectLiquid(key)}
                    className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                      liquidKey === key
                        ? 'border-cyan-400 bg-cyan-950/40 text-white shadow-md shadow-cyan-500/10'
                        : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-bold text-white font-heading">{liq.name}</div>
                    <div className="text-[11px] font-mono text-cyan-300/80 mt-0.5">
                      γ = {(liq.gamma * 1000).toFixed(1)} mN/m
                    </div>
                    <div className="text-[10px] text-white/50">
                      θ = {liq.contactAngleDeg}° {liq.isDepression ? '(Depression)' : '(Rise)'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Tube Radius Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-white/80 uppercase tracking-wider font-heading">
                  Tube Internal Radius (r)
                </span>
                <span className="font-mono text-cyan-300 font-bold">{tubeRadiusMm.toFixed(2)} mm</span>
              </div>
              <input
                type="range"
                min="0.10"
                max="2.00"
                step="0.05"
                value={tubeRadiusMm}
                onChange={(e) => setTubeRadiusMm(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-white/10 rounded-lg"
              />
              <div className="flex justify-between text-[10px] font-mono text-white/40">
                <span>0.10 mm (Micro-bore)</span>
                <span>Inversely Proportional: h ∝ 1/r</span>
                <span>2.00 mm (Wide Tube)</span>
              </div>
            </div>

            {/* Contact Angle Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-white/80 uppercase tracking-wider font-heading">
                  Contact Angle (θ)
                </span>
                <span className="font-mono text-cyan-300 font-bold">{customAngleDeg}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="180"
                step="1"
                value={customAngleDeg}
                onChange={(e) => setCustomAngleDeg(parseInt(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-white/10 rounded-lg"
              />
              <div className="flex justify-between text-[10px] font-mono text-white/40">
                <span>0° (Complete Wetting)</span>
                <span>90° (Neutral h = 0)</span>
                <span>180° (Complete Non-Wetting)</span>
              </div>
            </div>

            {/* Calculated Values */}
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-bold text-white uppercase text-[11px] font-heading">
                  Jurin's Law Analytical Verification
                </span>
                <span className="text-[11px] text-cyan-400">h = 2γ cosθ / (ρgr)</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <span className="text-white/50 block text-[10px]">Capillary Elevation (h)</span>
                  <span className="text-sm font-bold text-emerald-400">
                    {heightCm.toFixed(2)} cm
                  </span>
                </div>
                <div>
                  <span className="text-white/50 block text-[10px]">Liquid Mass Lifted (m)</span>
                  <span className="text-sm font-bold text-cyan-300">
                    {liftedMassGrams < 0.001 ? (liftedMassGrams * 1e6).toFixed(1) + ' µg' : (liftedMassGrams * 1000).toFixed(1) + ' mg'}
                  </span>
                </div>
                <div>
                  <span className="text-white/50 block text-[10px]">Meniscus Curvature</span>
                  <span className="text-sm font-bold text-amber-300">
                    {customAngleDeg < 90 ? 'Concave' : customAngleDeg === 90 ? 'Flat' : 'Convex'}
                  </span>
                </div>
              </div>

              {/* 50% Energy Dissipation Principle Callout */}
              <div className="p-2.5 rounded-lg bg-cyan-950/20 border border-cyan-500/30 text-[11px] font-sans text-white/80 leading-relaxed">
                <strong className="text-cyan-300 font-heading">The 50% Energy Paradox in Capillary Rise:</strong>{' '}
                Total work performed by surface tension is{' '}
                <code className="text-cyan-300">{"W = 2\\pi r \\gamma \\cos\\theta \\cdot h = mgh"}</code>.
                The final gravitational potential energy of the column is{' '}
                <code className="text-emerald-300">{"U_g = \\frac{1}{2}mgh"}</code> (since its center of mass is at <code className="text-white">h/2</code>).
                Exactly <strong>50% of the surface energy is converted to potential energy</strong>, while the remaining 50% is dissipated as heat through viscous damping during the ascent!
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 2: LAPLACE PRESSURE IN BUBBLES & DROPS ──────────────────── */}
      {activeTab === 'laplace' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Visual Drop / Bubble (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="text-xs font-mono text-white/50 mb-2 flex items-center justify-between w-full px-2">
              <span>{systemType === 'drop' ? 'Liquid Drop (1 Surface)' : 'Soap Bubble in Air (2 Surfaces)'}</span>
              <span className="text-cyan-400 font-bold">ΔP = {deltaPPa.toFixed(1)} Pa</span>
            </div>

            {/* Bubble Canvas Preview */}
            <div className="relative w-52 sm:w-60 h-[280px] rounded-2xl border border-white/10 bg-[#040714] overflow-hidden shadow-2xl flex items-center justify-center p-4">
              {/* Outer Glow Circle */}
              <div
                className="rounded-full transition-all duration-300 relative flex items-center justify-center shadow-2xl"
                style={{
                  width: `${Math.min(190, Math.max(50, bubbleRadiusMm * 24))}px`,
                  height: `${Math.min(190, Math.max(50, bubbleRadiusMm * 24))}px`,
                  border: systemType === 'soapBubble' ? '3px solid rgba(167, 139, 250, 0.8)' : '2px solid rgba(56, 189, 248, 0.8)',
                  backgroundColor: systemType === 'drop' ? 'rgba(56, 189, 248, 0.25)' : 'rgba(167, 139, 250, 0.08)',
                  boxShadow: systemType === 'soapBubble' ? '0 0 25px rgba(167, 139, 250, 0.4)' : '0 0 25px rgba(56, 189, 248, 0.3)'
                }}
              >
                {/* Internal Pressure Indicator */}
                <div className="text-center font-mono">
                  <span className="text-[10px] text-white/50 block">P_inside</span>
                  <span className="text-xs font-bold text-white">
                    P₀ + {deltaPPa.toFixed(0)} Pa
                  </span>
                </div>

                {/* Second concentric ring for soap bubble thickness */}
                {systemType === 'soapBubble' && (
                  <div className="absolute inset-1 rounded-full border border-purple-400/40 pointer-events-none" />
                )}
              </div>
            </div>

            <div className="mt-2 text-xs font-mono text-white/50 text-center">
              Internal curvature creates compressive overpressure
            </div>
          </div>

          {/* Controls & Metrics (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* System Type Toggle */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white/80 uppercase tracking-wider block font-heading">
                System Interface Model
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSystemType('drop')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    systemType === 'drop'
                      ? 'border-cyan-400 bg-cyan-950/40 text-white shadow-md shadow-cyan-500/10'
                      : 'border-white/10 bg-white/[0.02] text-white/60 hover:text-white'
                  }`}
                >
                  <div className="text-xs font-bold font-heading">Liquid Drop / Cavity</div>
                  <div className="text-[11px] font-mono text-cyan-300 mt-0.5">ΔP = 2γ / r</div>
                  <div className="text-[10px] text-white/50">Single liquid-gas surface</div>
                </button>

                <button
                  onClick={() => setSystemType('soapBubble')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    systemType === 'soapBubble'
                      ? 'border-cyan-400 bg-cyan-950/40 text-white shadow-md shadow-cyan-500/10'
                      : 'border-white/10 bg-white/[0.02] text-white/60 hover:text-white'
                  }`}
                >
                  <div className="text-xs font-bold font-heading">Soap Bubble in Air</div>
                  <div className="text-[11px] font-mono text-purple-300 mt-0.5">ΔP = 4γ / r</div>
                  <div className="text-[10px] text-white/50">Two free liquid surfaces!</div>
                </button>
              </div>
            </div>

            {/* Bubble Radius Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-white/80 uppercase tracking-wider font-heading">
                  Sphere Radius (r)
                </span>
                <span className="font-mono text-cyan-300 font-bold">{bubbleRadiusMm.toFixed(1)} mm</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="8.0"
                step="0.5"
                value={bubbleRadiusMm}
                onChange={(e) => setBubbleRadiusMm(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-white/10 rounded-lg"
              />
              <div className="flex justify-between text-[10px] font-mono text-white/40">
                <span>0.5 mm (Tiny Bubble, Huge ΔP)</span>
                <span>8.0 mm (Large Bubble, Low ΔP)</span>
              </div>
            </div>

            {/* Surface Tension Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-white/80 uppercase tracking-wider font-heading">
                  Surface Tension (γ)
                </span>
                <span className="font-mono text-cyan-300 font-bold">{(gammaNm * 1000).toFixed(1)} mN/m</span>
              </div>
              <input
                type="range"
                min="0.015"
                max="0.080"
                step="0.005"
                value={gammaNm}
                onChange={(e) => setGammaNm(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-white/10 rounded-lg"
              />
            </div>

            {/* Laplace Calculation Metrics */}
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-bold text-white uppercase text-[11px] font-heading">
                  Laplace Excess Pressure Output
                </span>
                <span className="text-[11px] text-cyan-400">
                  {systemType === 'drop' ? 'ΔP = 2γ / r' : 'ΔP = 4γ / r'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <span className="text-white/50 block text-[10px]">Excess Pressure (ΔP)</span>
                  <span className="text-sm font-bold text-emerald-400">
                    {deltaPPa.toFixed(1)} Pa
                  </span>
                </div>
                <div>
                  <span className="text-white/50 block text-[10px]">Surface Area (A)</span>
                  <span className="text-sm font-bold text-cyan-300">
                    {(surfaceAreaM2 * 1e4).toFixed(2)} cm²
                  </span>
                </div>
                <div>
                  <span className="text-white/50 block text-[10px]">Total Surface Energy</span>
                  <span className="text-sm font-bold text-amber-300">
                    {(totalSurfaceEnergyJ * 1e6).toFixed(1)} µJ
                  </span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/30 text-[11px] font-sans text-amber-200/90 leading-relaxed">
                <strong className="text-amber-300 font-heading">Two Connected Bubbles Paradox (Classic IISER Trap):</strong>{' '}
                If a small soap bubble (<code className="text-white">{"r_1 = 1\\text{ cm}"}</code>) is connected by a valve to a larger soap bubble (<code className="text-white">{"r_2 = 3\\text{ cm}"}</code>), air flows from the <strong>smaller bubble into the larger bubble</strong> because <code className="text-amber-300">{"\\Delta P_1 &gt; \\Delta P_2"}</code>! The smaller bubble collapses and the bigger bubble grows!
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
