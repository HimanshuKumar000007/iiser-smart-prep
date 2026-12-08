import { useState } from 'react';
import { RotateCcw, Activity, ArrowRight, ArrowDown, ArrowUp, Info } from 'lucide-react';

export function StressStrainLab() {
  const [mode, setMode] = useState<'tension' | 'compression' | 'shear'>('tension');
  const [force, setForce] = useState(5000); // Newtons
  const [areaMm2, setAreaMm2] = useState(100); // mm²
  const [lengthMm, setLengthMm] = useState(500); // mm (or height for shear)
  const [material, setMaterial] = useState<'steel' | 'aluminium' | 'rubber'>('steel');

  // Material properties (Young's modulus Y in Pa, Shear modulus G in Pa)
  const materials = {
    steel: { name: 'Structural Steel', Y: 2.0e11, G: 8.0e10, color: '#38bdf8' },
    aluminium: { name: 'Aluminium Alloy', Y: 7.0e10, G: 2.6e10, color: '#a78bfa' },
    rubber: { name: 'Industrial Rubber', Y: 5.0e6, G: 1.7e6, color: '#f59e0b' }
  };

  const mat = materials[material];
  const areaM2 = areaMm2 * 1e-6; // m²
  const lengthM = lengthMm * 1e-3; // m

  // Calculations
  const stressPa = force / areaM2;
  const stressMPa = stressPa / 1e6;

  let strain = 0;
  let deformationMm = 0;

  if (mode === 'tension') {
    strain = stressPa / mat.Y;
    deformationMm = strain * lengthMm;
  } else if (mode === 'compression') {
    strain = -stressPa / mat.Y;
    deformationMm = strain * lengthMm;
  } else {
    // Shear
    strain = stressPa / mat.G; // shear strain gamma in radians
    deformationMm = strain * lengthMm; // lateral shift x in mm
  }

  const handleReset = () => {
    setMode('tension');
    setForce(5000);
    setAreaMm2(100);
    setLengthMm(500);
    setMaterial('steel');
  };

  // Visual scaling (exaggerated for readability for metals, clamped for rubber)
  const visualExaggeration = material === 'rubber' ? 1 : 1500;
  const visualDeformPx = Math.min(60, Math.max(-40, (deformationMm * visualExaggeration) / 2));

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
              Interactive Stress &amp; Strain Laboratory
            </h4>
            <p className="text-[11.5px] text-white/50">
              Observe normal and shear deformation, force transmission, and constitutive response
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleReset}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        {(['tension', 'compression', 'shear'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              mode === m
                ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                : 'bg-[#080D20] text-white/60 hover:text-white border border-white/10'
            }`}
          >
            {m === 'tension' ? 'Tensile (Stretch)' : m === 'compression' ? 'Compressive' : 'Shear (Tangential)'}
          </button>
        ))}
      </div>

      {/* Main Visual Display (Responsive SVG) */}
      <div className="w-full bg-[#050814] rounded-xl border border-white/10 p-4 sm:p-6 flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden">
        {/* Dimension badge */}
        <div className="absolute top-3 left-3 text-[11px] font-mono text-white/40">
          Mode: <span className="text-cyan-400 font-bold uppercase">{mode}</span> | Material: <span className="text-amber-400">{mat.name}</span>
        </div>
        <div className="absolute top-3 right-3 text-[10px] font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded border border-white/5">
          {material === 'rubber' ? 'Realistic Scale' : `Visual Deflection: ${visualExaggeration}× Exaggerated`}
        </div>

        {/* SVG Deformation Render */}
        <svg viewBox="0 0 360 160" className="w-full max-w-sm h-36">
          <defs>
            <marker id="arrowHead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#38bdf8" />
            </marker>
            <marker id="arrowHeadAmber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#f59e0b" />
            </marker>
          </defs>

          {/* Neutral Reference Frame (Undeformed Outline) */}
          <rect
            x="110"
            y="40"
            width="140"
            height="80"
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeDasharray="4 4"
            rx="4"
          />

          {mode === 'tension' && (
            <>
              {/* Deformed Tensile Block */}
              <rect
                x={110 - visualDeformPx / 2}
                y={40 + visualDeformPx * 0.15}
                width={140 + visualDeformPx}
                height={Math.max(20, 80 - visualDeformPx * 0.3)}
                fill="rgba(56, 189, 248, 0.18)"
                stroke="#38bdf8"
                strokeWidth="2"
                rx="4"
              />
              {/* Force Arrows pulling outwards */}
              <line x1="80" y1="80" x2="40" y2="80" stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrowHead)" />
              <line x1="280" y1="80" x2="320" y2="80" stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrowHead)" />
              <text x="30" y="75" fill="#38bdf8" fontSize="10" fontFamily="monospace">F</text>
              <text x="325" y="75" fill="#38bdf8" fontSize="10" fontFamily="monospace">F</text>
            </>
          )}

          {mode === 'compression' && (
            <>
              {/* Deformed Compressive Block */}
              <rect
                x={110 + Math.abs(visualDeformPx) / 2}
                y={40 - Math.abs(visualDeformPx) * 0.15}
                width={Math.max(60, 140 - Math.abs(visualDeformPx))}
                height={80 + Math.abs(visualDeformPx) * 0.3}
                fill="rgba(244, 63, 94, 0.18)"
                stroke="#f43f5e"
                strokeWidth="2"
                rx="4"
              />
              {/* Force Arrows pushing inwards */}
              <line x1="40" y1="80" x2="90" y2="80" stroke="#f43f5e" strokeWidth="2.5" markerEnd="url(#arrowHead)" />
              <line x1="320" y1="80" x2="270" y2="80" stroke="#f43f5e" strokeWidth="2.5" markerEnd="url(#arrowHead)" />
              <text x="50" y="75" fill="#f43f5e" fontSize="10" fontFamily="monospace">F</text>
              <text x="300" y="75" fill="#f43f5e" fontSize="10" fontFamily="monospace">F</text>
            </>
          )}

          {mode === 'shear' && (
            <>
              {/* Rigid Base Support */}
              <line x1="90" y1="120" x2="270" y2="120" stroke="#64748b" strokeWidth="3" />
              <pattern id="hatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="6" stroke="#475569" strokeWidth="1.5" />
              </pattern>
              <rect x="90" y="120" width="180" height="12" fill="url(#hatch)" />

              {/* Parallelogram Sheared Geometry */}
              <polygon
                points={`${110 + visualDeformPx},40 ${250 + visualDeformPx},40 250,120 110,120`}
                fill="rgba(245, 158, 11, 0.18)"
                stroke="#f59e0b"
                strokeWidth="2"
              />
              {/* Shear Force Vector on top face */}
              <line x1="180" y1="28" x2="250" y2="28" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arrowHeadAmber)" />
              <text x="210" y="22" fill="#f59e0b" fontSize="10" fontFamily="monospace">F_∥</text>
            </>
          )}
        </svg>

        {/* Live deformation metrics bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full pt-3 border-t border-white/5 text-center">
          <div className="p-2 rounded-lg bg-[#080D20]">
            <span className="text-[10px] text-white/40 block font-mono">Stress (σ or τ)</span>
            <span className="text-xs sm:text-sm font-bold font-mono text-cyan-300">
              {stressMPa.toFixed(2)} MPa
            </span>
          </div>
          <div className="p-2 rounded-lg bg-[#080D20]">
            <span className="text-[10px] text-white/40 block font-mono">Strain (ε or γ)</span>
            <span className="text-xs sm:text-sm font-bold font-mono text-emerald-300">
              {strain.toExponential(3)}
            </span>
          </div>
          <div className="p-2 rounded-lg bg-[#080D20]">
            <span className="text-[10px] text-white/40 block font-mono">Deformation (ΔL or x)</span>
            <span className="text-xs sm:text-sm font-bold font-mono text-amber-300">
              {Math.abs(deformationMm) < 0.001
                ? `${(Math.abs(deformationMm) * 1000).toFixed(1)} µm`
                : `${Math.abs(deformationMm).toFixed(3)} mm`}
            </span>
          </div>
          <div className="p-2 rounded-lg bg-[#080D20]">
            <span className="text-[10px] text-white/40 block font-mono">Modulus Used</span>
            <span className="text-xs sm:text-sm font-bold font-mono text-violet-300">
              {mode === 'shear' ? `${(mat.G / 1e9).toFixed(0)} GPa (G)` : `${(mat.Y / 1e9).toFixed(0)} GPa (Y)`}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
        {/* Applied Force Slider */}
        <div className="space-y-1.5 p-3 rounded-xl bg-[#080D20] border border-white/5">
          <div className="flex justify-between font-mono">
            <span className="text-white/70">Applied Force (F):</span>
            <span className="text-cyan-300 font-bold">{force.toLocaleString()} N</span>
          </div>
          <input
            type="range"
            min="500"
            max="50000"
            step="500"
            value={force}
            onChange={(e) => setForce(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>0.5 kN</span>
            <span>25 kN</span>
            <span>50 kN</span>
          </div>
        </div>

        {/* Cross-sectional Area Slider */}
        <div className="space-y-1.5 p-3 rounded-xl bg-[#080D20] border border-white/5">
          <div className="flex justify-between font-mono">
            <span className="text-white/70">Cross-Sectional Area (A):</span>
            <span className="text-emerald-300 font-bold">{areaMm2} mm²</span>
          </div>
          <input
            type="range"
            min="10"
            max="500"
            step="10"
            value={areaMm2}
            onChange={(e) => setAreaMm2(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>10 mm²</span>
            <span>250 mm²</span>
            <span>500 mm²</span>
          </div>
        </div>

        {/* Length / Height Slider */}
        <div className="space-y-1.5 p-3 rounded-xl bg-[#080D20] border border-white/5">
          <div className="flex justify-between font-mono">
            <span className="text-white/70">Gauge Length / Height (L₀):</span>
            <span className="text-amber-300 font-bold">{lengthMm} mm</span>
          </div>
          <input
            type="range"
            min="100"
            max="2000"
            step="50"
            value={lengthMm}
            onChange={(e) => setLengthMm(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>100 mm (0.1 m)</span>
            <span>1000 mm (1.0 m)</span>
            <span>2000 mm (2.0 m)</span>
          </div>
        </div>

        {/* Material Selection */}
        <div className="space-y-1.5 p-3 rounded-xl bg-[#080D20] border border-white/5">
          <span className="text-white/70 font-mono block">Selected Material:</span>
          <div className="flex items-center gap-1.5 pt-1">
            {(['steel', 'aluminium', 'rubber'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMaterial(m)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  material === m
                    ? 'bg-white/15 text-white border border-white/30 shadow'
                    : 'bg-white/5 text-white/50 hover:text-white border border-transparent'
                }`}
              >
                {m === 'steel' ? 'Steel' : m === 'aluminium' ? 'Aluminium' : 'Rubber'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Physical Insight Callout */}
      <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-[12px] text-cyan-200/90 flex items-start gap-2 font-sans">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <span>
          <strong>Key Physical Lesson:</strong> Doubling the cross-sectional area <em>halves the stress</em> for the exact same applied force. Stress is an intensive local measure of internal force intensity, while strain measures dimensionless relative distortion.
        </span>
      </div>
    </div>
  );
}
