import { useState } from 'react';
import { Layers, RotateCcw, Zap, Sparkles, Eye, Info } from 'lucide-react';

export function YoungsModulusLab() {
  const [materialKey, setMaterialKey] = useState<'steel' | 'copper' | 'aluminium' | 'glass'>('steel');
  const [lengthM, setLengthM] = useState(2.0); // m
  const [diameterMm, setDiameterMm] = useState(1.0); // mm
  const [forceN, setForceN] = useState(100); // N

  const materials = {
    steel: { name: 'Structural Steel', Y: 2.0e11, color: '#38bdf8' },
    copper: { name: 'Pure Copper', Y: 1.1e11, color: '#f97316' },
    aluminium: { name: 'Aluminium Alloy', Y: 7.0e10, color: '#a855f7' },
    glass: { name: 'Crown Glass', Y: 6.0e10, color: '#22c55e' }
  };

  const mat = materials[materialKey];
  const diameterM = diameterMm * 1e-3;
  const radiusM = diameterM / 2;
  const areaM2 = (Math.PI * diameterM * diameterM) / 4;
  const areaMm2 = areaM2 * 1e6;

  // Extension ΔL = FL / (AY) = 4FL / (π d² Y)
  const deltaLM = (forceN * lengthM) / (areaM2 * mat.Y);
  const deltaLMm = deltaLM * 1e3;
  const deltaLUum = deltaLM * 1e6; // micrometers

  // Stress & Strain
  const stressPa = forceN / areaM2;
  const stressMpa = stressPa / 1e6;
  const strain = deltaLM / lengthM;

  // Stored strain energy U = ½ F ΔL (Joules)
  const energyJoules = 0.5 * forceN * deltaLM;
  const energyMilliJoules = energyJoules * 1e3;

  // Energy density u = ½ σ ε (J/m³)
  const energyDensityJm3 = 0.5 * stressPa * strain;

  const handleReset = () => {
    setMaterialKey('steel');
    setLengthM(2.0);
    setDiameterMm(1.0);
    setForceN(100);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0A0E24] to-[#060916] border border-cyan-500/20 shadow-xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Interactive Wire Stretching &amp; Young's Modulus Simulator
            </h4>
            <p className="text-[11.5px] text-white/50">
              Calculate exact elongation ΔL = 4FL/(πd²Y) and stored elastic strain energy U = ½FΔL
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Material Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        <span className="text-[11px] font-mono text-white/40 uppercase shrink-0 mr-1">Material:</span>
        {(['steel', 'copper', 'aluminium', 'glass'] as const).map((mKey) => (
          <button
            key={mKey}
            onClick={() => setMaterialKey(mKey)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
              materialKey === mKey
                ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-600/20'
                : 'bg-[#080D20] text-white/60 hover:text-white border border-white/10'
            }`}
          >
            {materials[mKey].name} ({materials[mKey].Y / 1e9} GPa)
          </button>
        ))}
      </div>

      {/* Main Visualizer: Scaled Wire with Virtual Micrometer Vernier */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Physical Rig Simulation */}
        <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px]">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mb-1">
            <span>SEARLE'S WIRE SUSPENSION</span>
            <span className="text-violet-400 font-bold">L₀ = {lengthM.toFixed(2)} m</span>
          </div>

          <svg viewBox="0 0 240 130" className="w-full h-32 my-auto">
            {/* Top Fixed Chuck */}
            <rect x="20" y="8" width="200" height="8" fill="#475569" rx="2" />
            <line x1="10" y1="8" x2="230" y2="8" stroke="#64748b" strokeWidth="2" />

            {/* Reference Wire (Gauged zero line) */}
            <line x1="80" y1="16" x2="80" y2="90" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="3 3" />
            <rect x="70" y="90" width="20" height="15" fill="#334155" rx="2" />

            {/* Test Wire */}
            {(() => {
              const visualExtPx = Math.min(25, deltaLMm * 30);
              const testWireY2 = 90 + visualExtPx;
              return (
                <>
                  <line
                    x1="160"
                    y1="16"
                    x2="160"
                    y2={testWireY2}
                    stroke={mat.color}
                    strokeWidth={Math.max(2, diameterMm * 2)}
                    strokeLinecap="round"
                  />
                  {/* Test Pan Mass */}
                  <rect x="145" y={testWireY2} width="30" height="18" fill="#1e293b" stroke={mat.color} strokeWidth="1.5" rx="3" />
                  <text x="160" y={testWireY2 + 12} fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    {forceN} N
                  </text>

                  {/* Micrometer Spirit Level Indicator between Wires */}
                  <line x1="80" y1="95" x2="160" y2={testWireY2 + 5} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="2 2" />
                </>
              );
            })()}
          </svg>

          <div className="flex items-center justify-between text-[11px] font-mono text-white/50 pt-2 border-t border-white/5">
            <span>Diameter: <strong className="text-white">{diameterMm.toFixed(2)} mm</strong></span>
            <span>Area: <strong className="text-white">{areaMm2.toFixed(3)} mm²</strong></span>
          </div>
        </div>

        {/* High-Precision Measurement Readout Card */}
        <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px] font-mono">
          <div className="flex items-center justify-between text-[11px] text-white/40 mb-1">
            <span>METROLOGICAL READOUT</span>
            <span className="text-cyan-400">Y = {(mat.Y / 1e9).toFixed(0)} GPa</span>
          </div>

          <div className="space-y-2.5 my-auto">
            {/* Elongation Hero Output */}
            <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-950/30 to-violet-950/30 border border-cyan-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-cyan-300 uppercase block font-heading">Elongation (ΔL)</span>
                <span className="text-lg sm:text-xl font-bold text-white">
                  {deltaLMm.toFixed(4)} mm
                </span>
              </div>
              <span className="text-xs text-cyan-300/80 bg-cyan-500/10 px-2 py-1 rounded border border-cyan-500/20">
                {deltaLUum.toFixed(1)} µm
              </span>
            </div>

            {/* Stress & Strain Row */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Tensile Stress (σ)</span>
                <span className="text-amber-400 font-bold">{stressMpa.toFixed(2)} MPa</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Tensile Strain (ε)</span>
                <span className="text-emerald-400 font-bold">{strain.toExponential(3)}</span>
              </div>
            </div>

            {/* Strain Energy & Energy Density */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Stored Energy (U = ½FΔL)</span>
                <span className="text-violet-300 font-bold">{energyMilliJoules.toFixed(3)} mJ</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#080D20] border border-white/5">
                <span className="text-[10px] text-white/40 block">Energy Density (u = ½σε)</span>
                <span className="text-cyan-300 font-bold">{energyDensityJm3.toFixed(1)} J/m³</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
        {/* Load Force Slider */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Tensile Force (F):</span>
            <span className="text-cyan-300 font-bold">{forceN} N</span>
          </div>
          <input
            type="range"
            min="20"
            max="500"
            step="10"
            value={forceN}
            onChange={(e) => setForceN(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>20 N (~2 kg)</span>
            <span>500 N (~51 kg)</span>
          </div>
        </div>

        {/* Wire Length Slider */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Wire Length (L):</span>
            <span className="text-amber-300 font-bold">{lengthM.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="8.0"
            step="0.5"
            value={lengthM}
            onChange={(e) => setLengthM(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>1.0 m</span>
            <span>8.0 m</span>
          </div>
        </div>

        {/* Wire Diameter Slider */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Diameter (d):</span>
            <span className="text-emerald-300 font-bold">{diameterMm.toFixed(2)} mm</span>
          </div>
          <input
            type="range"
            min="0.4"
            max="3.0"
            step="0.1"
            value={diameterMm}
            onChange={(e) => setDiameterMm(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>0.4 mm</span>
            <span>3.0 mm</span>
          </div>
        </div>
      </div>

      {/* Physics Insight Box */}
      <div className="p-3.5 rounded-xl bg-violet-950/20 border border-violet-500/20 text-xs text-violet-200/90 flex items-start gap-2 font-sans">
        <Info className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>The Inverse Square Law of Diameter:</strong> Because <span className="font-mono text-cyan-300">ΔL = 4FL / (π d² Y)</span>, doubling the wire's diameter reduces the elongation by a factor of <strong>four</strong> (<span className="font-mono">2² = 4</span>). Stored strain energy <span className="font-mono text-amber-300">U = ½ F ΔL</span> is exactly equal to the shaded triangular area under the load-extension graph.
        </p>
      </div>
    </div>
  );
}
