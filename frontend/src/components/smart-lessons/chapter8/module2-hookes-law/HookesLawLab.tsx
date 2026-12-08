import { useState } from 'react';
import { Sliders, RotateCcw, AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react';

export function HookesLawLab() {
  const [force, setForce] = useState(250); // N
  const [youngsModulusGpa, setYoungsModulusGpa] = useState(200); // GPa (Steel default)
  const [lengthM, setLengthM] = useState(2.0); // meters
  const [radiusMm, setRadiusMm] = useState(1.0); // mm

  const Y = youngsModulusGpa * 1e9; // Pa
  const radiusM = radiusMm * 1e-3; // m
  const areaM2 = Math.PI * radiusM * radiusM; // m²
  const areaMm2 = areaM2 * 1e6;

  // Axial stiffness k = YA / L
  const kAxial = (Y * areaM2) / lengthM; // N/m

  // Extension ΔL = FL / (AY) = F / k
  const extensionM = force / kAxial;
  const extensionMm = extensionM * 1e3;

  // Stress & Strain
  const stressPa = force / areaM2;
  const stressMpa = stressPa / 1e6;
  const strain = extensionM / lengthM;

  // Representative proportional limit for engineering steel is ~250 MPa
  const proportionalLimitMpa = 250;
  const isWithinProportional = stressMpa <= proportionalLimitMpa;

  const handleReset = () => {
    setForce(250);
    setYoungsModulusGpa(200);
    setLengthM(2.0);
    setRadiusMm(1.0);
  };

  // Graphical points for mini stress-strain plot
  const graphWidth = 260;
  const graphHeight = 110;
  const maxStressPlot = 350; // MPa
  const maxStrainPlot = 0.002;

  const currentX = Math.min(graphWidth - 20, Math.max(30, 30 + (strain / maxStrainPlot) * (graphWidth - 50)));
  const currentY = Math.min(graphHeight - 15, Math.max(15, (graphHeight - 20) - (stressMpa / maxStressPlot) * (graphHeight - 35)));

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0A0E24] to-[#060916] border border-cyan-500/20 shadow-xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Interactive Hooke's Law &amp; Wire Stiffness Simulator
            </h4>
            <p className="text-[11.5px] text-white/50">
              Verify F = k ΔL, axial stiffness scaling k = YA/L, and linear proportional limits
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

      {/* Main Physics Visualization Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Wire Physical Elongation Visualizer */}
        <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px]">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mb-2">
            <span>AXIAL WIRE TENSION</span>
            <span className={isWithinProportional ? 'text-emerald-400' : 'text-amber-400'}>
              {isWithinProportional ? '● Linear Hookean Range' : '▲ Near Elastic Boundary'}
            </span>
          </div>

          <svg viewBox="0 0 280 120" className="w-full h-28 my-auto">
            {/* Rigid Ceiling Clamp */}
            <rect x="30" y="8" width="220" height="8" fill="#334155" rx="2" />
            <line x1="20" y1="8" x2="260" y2="8" stroke="#64748b" strokeWidth="2" />

            {/* Undeformed Wire Reference (Ghost) */}
            <line x1="140" y1="16" x2="140" y2="80" stroke="rgba(255,255,255,0.15)" strokeWidth="3" strokeDasharray="3 3" />

            {/* Dynamic Stretched Wire */}
            {/* Visual extension clamped for display */}
            {(() => {
              const visualExt = Math.min(30, (extensionMm * 15));
              const wireY2 = 80 + visualExt;
              return (
                <>
                  <line
                    x1="140"
                    y1="16"
                    x2="140"
                    y2={wireY2}
                    stroke="#38bdf8"
                    strokeWidth={Math.max(2, radiusMm * 2.5)}
                    strokeLinecap="round"
                  />
                  {/* Suspended Mass / Load Block */}
                  <rect
                    x="115"
                    y={wireY2}
                    width="50"
                    height="20"
                    fill="#1e293b"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    rx="3"
                  />
                  <text x="140" y={wireY2 + 13} fill="#f1f5f9" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    {force} N
                  </text>
                  {/* Extension Indicator */}
                  <line x1="180" y1="80" x2="180" y2={wireY2} stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="188" y={80 + visualExt / 2 + 3} fill="#f59e0b" fontSize="8.5" fontFamily="monospace">
                    ΔL = {extensionMm.toFixed(3)} mm
                  </text>
                </>
              );
            })()}
          </svg>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-center text-xs font-mono">
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Axial Stiffness (k)</span>
              <span className="text-cyan-300 font-bold">{(kAxial / 1000).toFixed(1)} kN/m</span>
            </div>
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Extension (ΔL)</span>
              <span className="text-amber-300 font-bold">{extensionMm.toFixed(3)} mm</span>
            </div>
            <div className="p-1.5 rounded bg-[#080D20]">
              <span className="text-[10px] text-white/40 block">Stress (σ)</span>
              <span className="text-emerald-300 font-bold">{stressMpa.toFixed(1)} MPa</span>
            </div>
          </div>
        </div>

        {/* Live Stress-Strain Linear Curve */}
        <div className="bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-between min-h-[220px]">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mb-2">
            <span>CONSTITUTIVE GRAPH: σ = Y ε</span>
            <span className="text-cyan-300">Slope Y = {youngsModulusGpa} GPa</span>
          </div>

          <svg viewBox="0 0 260 110" className="w-full h-28 my-auto">
            {/* Grid & Axes */}
            <line x1="30" y1="95" x2="245" y2="95" stroke="#334155" strokeWidth="1.5" />
            <line x1="30" y1="95" x2="30" y2="10" stroke="#334155" strokeWidth="1.5" />
            <text x="245" y="105" fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="end">Strain (ε)</text>
            <text x="25" y="12" fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="end">σ (MPa)</text>

            {/* Proportional Limit Region (Linear Line) */}
            <line x1="30" y1="95" x2="200" y2="25" stroke="#38bdf8" strokeWidth="2" strokeDasharray="none" />
            {/* Beyond proportional limit (Nonlinear bend preview) */}
            <path d="M 200,25 Q 220,18 240,16" fill="none" stroke="rgba(244,63,94,0.6)" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Proportional Limit Threshold Marker */}
            <circle cx="200" cy="25" r="3" fill="#f59e0b" />
            <text x="200" y="18" fill="#f59e0b" fontSize="7.5" fontFamily="monospace" textAnchor="middle">P-Limit</text>

            {/* Dynamic Current Operating Point */}
            <circle cx={currentX} cy={currentY} r="5" fill="#22c55e" stroke="#ffffff" strokeWidth="1.5" />
            <line x1="30" y1={currentY} x2={currentX} y2={currentY} stroke="rgba(34,197,94,0.3)" strokeDasharray="2 2" />
            <line x1={currentX} y1="95" x2={currentX} y2={currentY} stroke="rgba(34,197,94,0.3)" strokeDasharray="2 2" />
          </svg>

          <div className="flex items-center justify-between text-[11px] font-mono text-white/50 pt-2 border-t border-white/5">
            <span>Current Strain: <strong className="text-emerald-400">{strain.toExponential(2)}</strong></span>
            <span>Current Stress: <strong className="text-cyan-400">{stressMpa.toFixed(1)} MPa</strong></span>
          </div>
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-sans">
        {/* Force Slider */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Load (F):</span>
            <span className="text-cyan-300 font-bold">{force} N</span>
          </div>
          <input
            type="range"
            min="10"
            max="1000"
            step="10"
            value={force}
            onChange={(e) => setForce(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>10 N</span>
            <span>1000 N</span>
          </div>
        </div>

        {/* Young's Modulus Slider */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Modulus (Y):</span>
            <span className="text-violet-300 font-bold">{youngsModulusGpa} GPa</span>
          </div>
          <input
            type="range"
            min="50"
            max="220"
            step="5"
            value={youngsModulusGpa}
            onChange={(e) => setYoungsModulusGpa(Number(e.target.value))}
            className="w-full accent-violet-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>50 GPa</span>
            <span>220 GPa</span>
          </div>
        </div>

        {/* Wire Length Slider */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Length (L):</span>
            <span className="text-amber-300 font-bold">{lengthM.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="5.0"
            step="0.1"
            value={lengthM}
            onChange={(e) => setLengthM(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>0.5 m</span>
            <span>5.0 m</span>
          </div>
        </div>

        {/* Wire Radius Slider */}
        <div className="p-3 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
          <div className="flex justify-between font-mono">
            <span className="text-white/60">Radius (r):</span>
            <span className="text-emerald-300 font-bold">{radiusMm.toFixed(2)} mm</span>
          </div>
          <input
            type="range"
            min="0.25"
            max="3.0"
            step="0.05"
            value={radiusMm}
            onChange={(e) => setRadiusMm(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>0.25 mm</span>
            <span>3.00 mm</span>
          </div>
        </div>
      </div>

      {/* Physical Insight Callout */}
      <div className="p-3.5 rounded-xl bg-[#080D20] border border-cyan-500/20 text-xs text-white/80 space-y-1 font-sans">
        <div className="flex items-center gap-1.5 text-cyan-300 font-bold font-heading">
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          <span>Core Mathematical Takeaway:</span>
        </div>
        <p className="leading-relaxed">
          The effective stiffness is <span className="font-mono text-cyan-300">k = YA/L</span>. Because area scales as <span className="font-mono text-emerald-300">r²</span>, doubling the radius quadruples the stiffness and cuts extension to one-fourth. Doubling the length halves the stiffness and doubles the extension.
        </p>
      </div>
    </div>
  );
}
