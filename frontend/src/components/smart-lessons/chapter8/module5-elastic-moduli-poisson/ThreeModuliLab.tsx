import { useState } from 'react';
import { Box, RotateCcw, Activity, ArrowRight, Layers, Sliders, CheckCircle2, Info } from 'lucide-react';

export function ThreeModuliLab() {
  const [activeTab, setActiveTab] = useState<'stretch' | 'compress' | 'shear'>('stretch');

  // 1. Stretch (Young's Modulus & Poisson's Ratio)
  const [stretchStressMpa, setStretchStressMpa] = useState(150); // MPa
  const [poissonRatio, setPoissonRatio] = useState(0.30); // nu
  const [youngsGpa, setYoungsGpa] = useState(200); // GPa

  // 2. Compress (Bulk Modulus & Compressibility)
  const [pressureMpa, setPressureMpa] = useState(20); // MPa
  const [bulkGpa, setBulkGpa] = useState(160); // GPa

  // 3. Shear (Shear Modulus)
  const [shearForceKn, setShearForceKn] = useState(50); // kN
  const [shearAreaCm2, setShearAreaCm2] = useState(100); // cm²
  const [shearGpa, setShearGpa] = useState(80); // GPa
  const [blockHeightCm, setBlockHeightCm] = useState(20); // cm

  // --- Calculations ---
  // Mode 1: Stretch
  const epsLong = (stretchStressMpa * 1e6) / (youngsGpa * 1e9);
  const epsLat = -poissonRatio * epsLong;
  const fractionalVolChange = epsLong * (1 - 2 * poissonRatio);

  // Mode 2: Compress
  const volumetricStrain = -(pressureMpa * 1e6) / (bulkGpa * 1e9);
  const compressibility = 1 / (bulkGpa * 1e9); // Pa^-1

  // Mode 3: Shear
  const shearAreaM2 = shearAreaCm2 * 1e-4; // m²
  const shearStressPa = (shearForceKn * 1e3) / shearAreaM2;
  const shearStressMpa = shearStressPa / 1e6;
  const shearStrainRad = shearStressPa / (shearGpa * 1e9);
  const lateralShiftMm = shearStrainRad * (blockHeightCm * 10);

  const handleReset = () => {
    setStretchStressMpa(150);
    setPoissonRatio(0.30);
    setYoungsGpa(200);
    setPressureMpa(20);
    setBulkGpa(160);
    setShearForceKn(50);
    setShearAreaCm2(100);
    setShearGpa(80);
    setBlockHeightCm(20);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0A0E24] to-[#060916] border border-cyan-500/20 shadow-xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <Box className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Interactive Three-Moduli &amp; Poisson's Ratio Laboratory
            </h4>
            <p className="text-[11.5px] text-white/50">
              Explore longitudinal stretching (Y, ν), hydrostatic compression (K, β), and shape shearing (G)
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

      {/* Mode Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        {[
          { id: 'stretch', label: "1. Longitudinal Stretch (Y & Poisson's ν)" },
          { id: 'compress', label: "2. Hydrostatic Bulk Compression (K & β)" },
          { id: 'shear', label: "3. Tangential Shear Distortion (G)" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-rose-500 text-white font-bold shadow-md shadow-rose-500/20'
                : 'bg-[#080D20] text-white/60 hover:text-white border border-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: STRETCH & POISSON'S RATIO */}
      {activeTab === 'stretch' && (
        <div className="space-y-4">
          <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col items-center justify-center min-h-[200px] relative">
            <div className="absolute top-3 left-3 text-[11px] font-mono text-white/40">
              UNIAXIAL TENSION + LATERAL CONTRACTION
            </div>

            {/* SVG Cylinder with Lateral Thinning */}
            <svg viewBox="0 0 320 120" className="w-full max-w-sm h-32 my-auto">
              {/* Ghost Original Cylinder */}
              <rect x="80" y="30" width="160" height="60" fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="4 4" rx="4" />

              {/* Dynamic Stretched & Thinned Cylinder */}
              {(() => {
                const visualLongPx = Math.min(60, epsLong * 20000);
                const visualLatPx = Math.min(20, Math.abs(epsLat) * 20000);
                const newW = 160 + visualLongPx;
                const newH = Math.max(20, 60 - visualLatPx);
                const newX = 80 - visualLongPx / 2;
                const newY = 30 + visualLatPx / 2;
                return (
                  <>
                    <rect x={newX} y={newY} width={newW} height={newH} fill="rgba(244, 63, 94, 0.2)" stroke="#f43f5e" strokeWidth="2" rx="4" />
                    {/* Pull Arrows */}
                    <line x1={newX - 25} y1="60" x2={newX - 5} y2="60" stroke="#f43f5e" strokeWidth="2.5" />
                    <line x1={newX + newW + 25} y1="60" x2={newX + newW + 5} y2="60" stroke="#f43f5e" strokeWidth="2.5" />
                    {/* Lateral contraction indicator */}
                    <line x1="160" y1={newY} x2="160" y2="30" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="2 2" />
                    <line x1="160" y1={newY + newH} x2="160" y2="90" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="2 2" />
                  </>
                );
              })()}
            </svg>

            {/* Live Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full pt-2 border-t border-white/5 text-center font-mono text-xs">
              <div className="p-2 rounded bg-[#080D20]">
                <span className="text-[10px] text-white/40 block">Axial Strain (ε_long)</span>
                <span className="text-emerald-400 font-bold">+{epsLong.toExponential(3)}</span>
              </div>
              <div className="p-2 rounded bg-[#080D20]">
                <span className="text-[10px] text-white/40 block">Lateral Strain (ε_lat)</span>
                <span className="text-cyan-400 font-bold">{epsLat.toExponential(3)}</span>
              </div>
              <div className="p-2 rounded bg-[#080D20]">
                <span className="text-[10px] text-white/40 block">Poisson's Ratio (ν)</span>
                <span className="text-rose-400 font-bold">{poissonRatio.toFixed(2)}</span>
              </div>
              <div className="p-2 rounded bg-[#080D20]">
                <span className="text-[10px] text-white/40 block">Vol. Change (ΔV/V₀)</span>
                <span className="text-amber-400 font-bold">{(fractionalVolChange * 100).toFixed(3)}%</span>
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Tensile Stress (σ):</span>
                <span className="text-rose-400 font-bold">{stretchStressMpa} MPa</span>
              </div>
              <input
                type="range"
                min="20"
                max="400"
                step="10"
                value={stretchStressMpa}
                onChange={(e) => setStretchStressMpa(Number(e.target.value))}
                className="w-full accent-rose-400 cursor-pointer"
              />
            </div>
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Poisson's Ratio (ν):</span>
                <span className="text-cyan-400 font-bold">{poissonRatio.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.10"
                max="0.49"
                step="0.01"
                value={poissonRatio}
                onChange={(e) => setPoissonRatio(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <span className="text-[10px] text-white/40 font-mono block">Cork ≈ 0.0, Metals ≈ 0.3, Rubber ≈ 0.49</span>
            </div>
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Young's Modulus (Y):</span>
                <span className="text-violet-400 font-bold">{youngsGpa} GPa</span>
              </div>
              <input
                type="range"
                min="50"
                max="220"
                step="10"
                value={youngsGpa}
                onChange={(e) => setYoungsGpa(Number(e.target.value))}
                className="w-full accent-violet-400 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BULK MODULUS & COMPRESSIBILITY */}
      {activeTab === 'compress' && (
        <div className="space-y-4">
          <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col items-center justify-center min-h-[200px] relative">
            <div className="absolute top-3 left-3 text-[11px] font-mono text-white/40">
              HYDROSTATIC FLUID PRESSURE CHAMBER (ΔP)
            </div>

            {/* SVG Hydrostatic Chamber */}
            <svg viewBox="0 0 320 130" className="w-full max-w-sm h-32 my-auto">
              {/* Outer Pressure Vessel Walls */}
              <circle cx="160" cy="65" r="55" fill="none" stroke="#334155" strokeWidth="3" />
              {/* Fluid tint */}
              <circle cx="160" cy="65" r="53" fill="rgba(14, 165, 233, 0.08)" />

              {/* Inward Hydrostatic Pressure Arrows */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => {
                const rad = (angle * Math.PI) / 180;
                const x1 = 160 + Math.cos(rad) * 50;
                const y1 = 65 + Math.sin(rad) * 50;
                const x2 = 160 + Math.cos(rad) * 36;
                const y2 = 65 + Math.sin(rad) * 36;
                return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#38bdf8" strokeWidth="1.5" />;
              })}

              {/* Original Uncompressed Sphere (Ghost) */}
              <circle cx="160" cy="65" r="30" fill="none" stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" />

              {/* Compressed Sphere */}
              {(() => {
                const visualShrinkPx = Math.min(18, Math.abs(volumetricStrain) * 30000);
                const r = Math.max(12, 30 - visualShrinkPx);
                return (
                  <circle cx="160" cy="65" r={r} fill="rgba(56, 189, 248, 0.25)" stroke="#38bdf8" strokeWidth="2" />
                );
              })()}
            </svg>

            {/* Live Metrics */}
            <div className="grid grid-cols-3 gap-2 w-full pt-2 border-t border-white/5 text-center font-mono text-xs">
              <div className="p-2 rounded bg-[#080D20]">
                <span className="text-[10px] text-white/40 block">Bulk Modulus (K)</span>
                <span className="text-cyan-400 font-bold">{bulkGpa} GPa</span>
              </div>
              <div className="p-2 rounded bg-[#080D20]">
                <span className="text-[10px] text-white/40 block">Vol. Strain (ΔV/V₀)</span>
                <span className="text-rose-400 font-bold">{volumetricStrain.toExponential(3)}</span>
              </div>
              <div className="p-2 rounded bg-[#080D20]">
                <span className="text-[10px] text-white/40 block">Compressibility (β = 1/K)</span>
                <span className="text-emerald-400 font-bold">{compressibility.toExponential(2)} Pa⁻¹</span>
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Excess Hydrostatic Pressure (ΔP):</span>
                <span className="text-cyan-400 font-bold">{pressureMpa} MPa</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={pressureMpa}
                onChange={(e) => setPressureMpa(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <span className="text-[10px] text-white/40 font-mono block">10 MPa ≈ 100 atm ≈ 1 km ocean depth</span>
            </div>

            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Bulk Modulus (K):</span>
                <span className="text-emerald-400 font-bold">{bulkGpa} GPa</span>
              </div>
              <input
                type="range"
                min="20"
                max="300"
                step="10"
                value={bulkGpa}
                onChange={(e) => setBulkGpa(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
              <span className="text-[10px] text-white/40 font-mono block">Water K ≈ 2.2 GPa, Steel K ≈ 160 GPa</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SHEAR MODULUS */}
      {activeTab === 'shear' && (
        <div className="space-y-4">
          <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col items-center justify-center min-h-[200px] relative">
            <div className="absolute top-3 left-3 text-[11px] font-mono text-white/40">
              TANGENTIAL SHEAR DISTORTION (G = τ/γ)
            </div>

            <svg viewBox="0 0 320 130" className="w-full max-w-sm h-32 my-auto">
              {/* Fixed Base */}
              <line x1="60" y1="100" x2="260" y2="100" stroke="#64748b" strokeWidth="3" />
              {/* Undeformed Box Ghost */}
              <rect x="90" y="30" width="140" height="70" fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" />

              {/* Deformed Parallelogram */}
              {(() => {
                const visualShiftPx = Math.min(50, shearStrainRad * 25000);
                return (
                  <>
                    <polygon
                      points={`${90 + visualShiftPx},30 ${230 + visualShiftPx},30 230,100 90,100`}
                      fill="rgba(245, 158, 11, 0.2)"
                      stroke="#f59e0b"
                      strokeWidth="2"
                    />
                    {/* Tangential Force Arrow on Top Face */}
                    <line x1="160" y1="20" x2="225" y2="20" stroke="#f59e0b" strokeWidth="2.5" />
                    <text x="235" y="24" fill="#f59e0b" fontSize="10" fontFamily="monospace">F_∥ = {shearForceKn} kN</text>
                  </>
                );
              })()}
            </svg>

            {/* Live Metrics */}
            <div className="grid grid-cols-3 gap-2 w-full pt-2 border-t border-white/5 text-center font-mono text-xs">
              <div className="p-2 rounded bg-[#080D20]">
                <span className="text-[10px] text-white/40 block">Shear Stress (τ)</span>
                <span className="text-amber-400 font-bold">{shearStressMpa.toFixed(2)} MPa</span>
              </div>
              <div className="p-2 rounded bg-[#080D20]">
                <span className="text-[10px] text-white/40 block">Shear Angle (γ)</span>
                <span className="text-cyan-400 font-bold">{shearStrainRad.toExponential(3)} rad</span>
              </div>
              <div className="p-2 rounded bg-[#080D20]">
                <span className="text-[10px] text-white/40 block">Top Shift (x = γh)</span>
                <span className="text-emerald-400 font-bold">{lateralShiftMm.toFixed(3)} mm</span>
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Tangential Force (F_∥):</span>
                <span className="text-amber-400 font-bold">{shearForceKn} kN</span>
              </div>
              <input
                type="range"
                min="10"
                max="200"
                step="10"
                value={shearForceKn}
                onChange={(e) => setShearForceKn(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Shear Modulus (G):</span>
                <span className="text-cyan-400 font-bold">{shearGpa} GPa</span>
              </div>
              <input
                type="range"
                min="20"
                max="120"
                step="5"
                value={shearGpa}
                onChange={(e) => setShearGpa(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
            <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/60">Block Height (h):</span>
                <span className="text-emerald-400 font-bold">{blockHeightCm} cm</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={blockHeightCm}
                onChange={(e) => setBlockHeightCm(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* Isotropic Elastic Constant Cross-Check Card */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-[#0E152E] to-[#090E22] border border-white/10 space-y-2 text-xs font-sans">
        <div className="flex items-center gap-1.5 text-cyan-300 font-bold font-heading">
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          <span>Isotropic Inter-Moduli Consistency Check:</span>
        </div>
        <p className="text-white/80 leading-relaxed font-mono text-[11.5px]">
          Theoretical relations for isotropic media: <span className="text-cyan-300 font-bold">Y = 2G(1 + ν) = 3K(1 - 2ν)</span>.
          <br />
          For standard steel with <span className="text-white">Y = 200 GPa</span> and <span className="text-white">ν = 0.30</span>:
          Derived <span className="text-emerald-300">G = Y / [2(1+ν)] ≈ 76.9 GPa</span> and Derived <span className="text-amber-300">K = Y / [3(1-2ν)] ≈ 166.7 GPa</span>.
        </p>
      </div>
    </div>
  );
}
