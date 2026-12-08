import React, { useState, useMemo } from 'react';
import { RotateCcw, Sparkles, Sliders, Info, Eye, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export const HuygensReflectionRefractionLab: React.FC = () => {
  const [labMode, setLabMode] = useState<'reflection' | 'refraction'>('refraction');
  const [angleIncidenceDeg, setAngleIncidenceDeg] = useState<number>(45); // i in degrees
  const [n1, setN1] = useState<number>(1.00); // Medium 1
  const [n2, setN2] = useState<number>(1.50); // Medium 2
  const [waveletProgress, setWaveletProgress] = useState<number>(1.0); // 0.0 to 1.0 (phase of completion)
  const [showConstructionLines, setShowConstructionLines] = useState<boolean>(true);
  const [showRays, setShowRays] = useState<boolean>(true);

  // Angle in radians
  const iRad = (angleIncidenceDeg * Math.PI) / 180;

  // Snell's Law calculation
  const { rDeg, isTIR, criticalAngleDeg, vRatio, lambdaRatio } = useMemo(() => {
    if (labMode === 'reflection') {
      return {
        rDeg: angleIncidenceDeg,
        isTIR: false,
        criticalAngleDeg: null,
        vRatio: 1.0,
        lambdaRatio: 1.0
      };
    }

    // Refraction
    const ratio = n1 / n2;
    const sinR = (n1 * Math.sin(iRad)) / n2;

    if (sinR > 1.0) {
      const critAngle = Math.asin(n2 / n1) * (180 / Math.PI);
      return {
        rDeg: 90,
        isTIR: true,
        criticalAngleDeg: critAngle,
        vRatio: n2 / n1,
        lambdaRatio: n1 / n2
      };
    }

    const rRad = Math.asin(sinR);
    const rCalculatedDeg = (rRad * 180) / Math.PI;

    return {
      rDeg: rCalculatedDeg,
      isTIR: false,
      criticalAngleDeg: n1 > n2 ? Math.asin(n2 / n1) * (180 / Math.PI) : null,
      vRatio: n2 / n1, // v1 / v2 = n2 / n1
      lambdaRatio: n1 / n2 // lambda2 / lambda1 = n1 / n2
    };
  }, [labMode, angleIncidenceDeg, n1, n2, iRad]);

  const handleReset = () => {
    setAngleIncidenceDeg(45);
    setN1(1.00);
    setN2(1.50);
    setWaveletProgress(1.0);
    setShowConstructionLines(true);
    setShowRays(true);
  };

  // SVG Geometry
  const svgWidth = 640;
  const svgHeight = 340;
  const interfaceY = 170; // Horizontal interface line
  const originX = 260; // Point A where incident ray hits interface
  const baseLength = 120; // Length AC along interface
  const pointCX = originX + baseLength; // Point C

  // Geometry calculations:
  // In right triangle ABC: AC is hypotenuse, angle BAC = 90 - i, angle BCA = i
  // BC = AC * sin(i)
  const distBC = baseLength * Math.sin(iRad);

  // In medium 2: AE = AC * sin(r)
  const rRad = (rDeg * Math.PI) / 180;
  const distAE = baseLength * Math.sin(rRad);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Lab • Simulation 24.02</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
            Huygens' Reflection & Refraction Wavefront Bench
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Derive the law of reflection (<InlineMath math="i = r" />) and Snell's law (<InlineMath math="n_1\sin i = n_2\sin r" />) geometrically using equal-time secondary wavelets.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-white/10">
          <button
            onClick={() => setLabMode('refraction')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
              labMode === 'refraction'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Refraction (Snell's Law)
          </button>
          <button
            onClick={() => setLabMode('reflection')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
              labMode === 'reflection'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Reflection (i = r)
          </button>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-black/40 border border-white/5 text-xs">
        {/* Angle of Incidence */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Angle of Incidence (i):</span>
            <span className="text-amber-400 font-bold">{angleIncidenceDeg}°</span>
          </div>
          <input
            type="range"
            min={15}
            max={75}
            step={1}
            value={angleIncidenceDeg}
            onChange={(e) => setAngleIncidenceDeg(parseInt(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        {/* Medium 1 Index */}
        {labMode === 'refraction' ? (
          <div className="space-y-1.5">
            <div className="flex justify-between text-slate-300 font-mono">
              <span>Medium 1 Index (n₁):</span>
              <span className="text-cyan-400 font-bold">{n1.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={1.00}
              max={2.00}
              step={0.05}
              value={n1}
              onChange={(e) => setN1(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        ) : (
          <div className="space-y-1.5">
            <span className="text-slate-400 block font-mono">Reflecting Surface:</span>
            <span className="text-slate-200 font-bold block pt-1">Ideal Planar Mirror (100% Reflectance)</span>
          </div>
        )}

        {/* Medium 2 Index */}
        {labMode === 'refraction' ? (
          <div className="space-y-1.5">
            <div className="flex justify-between text-slate-300 font-mono">
              <span>Medium 2 Index (n₂):</span>
              <span className="text-emerald-400 font-bold">{n2.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={1.00}
              max={2.00}
              step={0.05}
              value={n2}
              onChange={(e) => setN2(parseFloat(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>
        ) : (
          <div className="space-y-1.5">
            <span className="text-slate-400 block font-mono">Reflected Angle (r):</span>
            <span className="text-amber-400 font-bold block pt-1">{angleIncidenceDeg}° (i = r)</span>
          </div>
        )}

        {/* Wavelet Growth Progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Wavelet Traversal (τ):</span>
            <span className="text-violet-400 font-bold">{(waveletProgress * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min={0.1}
            max={1.0}
            step={0.05}
            value={waveletProgress}
            onChange={(e) => setWaveletProgress(parseFloat(e.target.value))}
            className="w-full accent-violet-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Action Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowConstructionLines(!showConstructionLines)}
            className={`px-3 py-1.5 rounded-lg border transition cursor-pointer font-mono ${
              showConstructionLines
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                : 'bg-white/5 border-white/5 text-slate-500'
            }`}
          >
            Huygens Triangles: {showConstructionLines ? 'ON' : 'OFF'}
          </button>
          <button
            onClick={() => setShowRays(!showRays)}
            className={`px-3 py-1.5 rounded-lg border transition cursor-pointer font-mono ${
              showRays
                ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                : 'bg-white/5 border-white/5 text-slate-500'
            }`}
          >
            Wavefront Normals: {showRays ? 'ON' : 'OFF'}
          </button>
        </div>

        <button
          onClick={handleReset}
          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer flex items-center gap-1.5 font-mono"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* SVG Canvas Simulator */}
      <div className="relative rounded-2xl overflow-hidden bg-[#030616] border border-white/10 p-2 sm:p-4">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto max-h-[380px] select-none"
        >
          <defs>
            <marker id="arrAmber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#f59e0b" />
            </marker>
            <marker id="arrCyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#06b6d4" />
            </marker>
            <marker id="arrEmerald" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#10b981" />
            </marker>
          </defs>

          {/* Medium 1 & Medium 2 Backgrounds */}
          <rect x="0" y="0" width={svgWidth} height={interfaceY} fill="rgba(6, 182, 212, 0.05)" />
          {labMode === 'refraction' ? (
            <rect x="0" y={interfaceY} width={svgWidth} height={svgHeight - interfaceY} fill="rgba(16, 185, 129, 0.07)" />
          ) : (
            <rect x="0" y={interfaceY} width={svgWidth} height={svgHeight - interfaceY} fill="rgba(15, 23, 42, 0.8)" />
          )}

          {/* Interface Line */}
          <line x1="30" y1={interfaceY} x2={svgWidth - 30} y2={interfaceY} stroke="#94a3b8" strokeWidth="2.5" />
          {labMode === 'reflection' && (
            // Hash marks for mirror
            <g stroke="#64748b" strokeWidth="1">
              {Array.from({ length: 30 }).map((_, i) => (
                <line key={i} x1={40 + i * 18} y1={interfaceY} x2={30 + i * 18} y2={interfaceY + 10} />
              ))}
            </g>
          )}

          {/* Labels for Media */}
          <text x="50" y="40" fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">
            Medium 1: n₁ = {n1.toFixed(2)} (v₁ = c/n₁)
          </text>
          {labMode === 'refraction' ? (
            <text x="50" y={interfaceY + 40} fill="#34d399" fontSize="12" fontFamily="monospace" fontWeight="bold">
              Medium 2: n₂ = {n2.toFixed(2)} (v₂ = c/n₂)
            </text>
          ) : (
            <text x="50" y={interfaceY + 40} fill="#cbd5e1" fontSize="12" fontFamily="monospace" fontWeight="bold">
              Reflecting Plane (Silvered)
            </text>
          )}

          {/* Surface Normals */}
          <line x1={originX} y1={interfaceY - 100} x2={originX} y2={interfaceY + 100} stroke="#64748b" strokeWidth="1.2" strokeDasharray="4,4" />
          <line x1={pointCX} y1={interfaceY - 100} x2={pointCX} y2={interfaceY + 100} stroke="#64748b" strokeWidth="1.2" strokeDasharray="4,4" />
          <text x={originX - 18} y={interfaceY - 85} fill="#94a3b8" fontSize="10" fontFamily="monospace">Normal N₁</text>
          <text x={pointCX + 8} y={interfaceY - 85} fill="#94a3b8" fontSize="10" fontFamily="monospace">Normal N₂</text>

          {/* ────────────────── REFRACTION HUYGENS GEOMETRY ────────────────── */}
          {labMode === 'refraction' && !isTIR && (() => {
            // Point B: on incident wavefront such that ABC is right angled at B
            // Vector from A to C is (baseLength, 0)
            // Triangle ABC: AC = baseLength, angle BAC = 90 - i
            // Vector from C to B: length distBC, perpendicular to incident ray
            // Incident ray direction is (sin i, cos i) downward-right
            // Wavefront AB is perpendicular to ray, direction (cos i, -sin i)
            const ptBX = originX + distAE * 0; // standard triangle projection
            const ptB_X = originX + baseLength * Math.cos(iRad) * Math.cos(iRad);
            const ptB_Y = interfaceY - baseLength * Math.sin(iRad) * Math.cos(iRad);

            // Secondary wavelet from point A into medium 2
            const currentRadius = distAE * waveletProgress;

            // Point E on refracted wavefront where tangent from C touches circle around A
            // Angle of AE is 90 + r (measured from interface normal)
            const ptEX = originX + currentRadius * Math.cos(rRad);
            const ptEY = interfaceY + currentRadius * Math.sin(rRad);

            return (
              <g>
                {/* Incident Wavefront AB */}
                <line x1={originX} y1={interfaceY} x2={ptB_X} y2={ptB_Y} stroke="#38bdf8" strokeWidth="3" />
                <circle cx={originX} cy={interfaceY} r="4" fill="#38bdf8" />
                <circle cx={ptB_X} cy={ptB_Y} r="4" fill="#38bdf8" />
                <text x={originX - 16} y={interfaceY - 8} fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">A</text>
                <text x={ptB_X - 10} y={ptB_Y - 8} fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">B</text>
                <text x={pointCX + 6} y={interfaceY - 8} fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">C</text>
                <circle cx={pointCX} cy={interfaceY} r="4" fill="#38bdf8" />

                {/* Ray from B to C (distance v1 * tau) */}
                {showRays && (
                  <line
                    x1={ptB_X}
                    y1={ptB_Y}
                    x2={pointCX}
                    y2={interfaceY}
                    stroke="#f59e0b"
                    strokeWidth="1.8"
                    markerEnd="url(#arrAmber)"
                  />
                )}

                {/* Ray through A */}
                {showRays && (
                  <line
                    x1={originX - 100 * Math.sin(iRad)}
                    y1={interfaceY - 100 * Math.cos(iRad)}
                    x2={originX}
                    y2={interfaceY}
                    stroke="#f59e0b"
                    strokeWidth="1.8"
                    markerEnd="url(#arrAmber)"
                  />
                )}

                {/* Huygens Secondary Wavelet Circle in Medium 2 */}
                <circle
                  cx={originX}
                  cy={interfaceY}
                  r={currentRadius}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="1.8"
                  strokeDasharray="4,3"
                />

                {/* Tangent Refracted Wavefront CE */}
                {waveletProgress > 0.3 && (
                  <g>
                    <line x1={pointCX} y1={interfaceY} x2={ptEX} y2={ptEY} stroke="#10b981" strokeWidth="3" />
                    <circle cx={ptEX} cy={ptEY} r="4" fill="#10b981" />
                    <text x={ptEX - 16} y={ptEY + 14} fill="#10b981" fontSize="12" fontFamily="monospace" fontWeight="bold">E</text>

                    {/* Refracted Ray through A perpendicular to CE */}
                    {showRays && (
                      <line
                        x1={originX}
                        y1={interfaceY}
                        x2={originX + 110 * Math.sin(rRad)}
                        y2={interfaceY + 110 * Math.cos(rRad)}
                        stroke="#10b981"
                        strokeWidth="1.8"
                        markerEnd="url(#arrEmerald)"
                      />
                    )}

                    {/* Radius AE Annotation */}
                    {showConstructionLines && (
                      <line x1={originX} y1={interfaceY} x2={ptEX} y2={ptEY} stroke="#34d399" strokeWidth="1.5" strokeDasharray="3,3" />
                    )}
                  </g>
                )}

                {/* Angle arcs and text */}
                <text x={originX + 14} y={interfaceY - 30} fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  i = {angleIncidenceDeg}°
                </text>
                <text x={originX + 14} y={interfaceY + 45} fill="#10b981" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  r = {rDeg.toFixed(1)}°
                </text>

                {/* Triangles callout */}
                <text x={pointCX - 50} y={interfaceY - 15} fill="#f59e0b" fontSize="10" fontFamily="monospace">
                  BC = v₁τ
                </text>
                <text x={originX + 10} y={interfaceY + 95} fill="#10b981" fontSize="10" fontFamily="monospace">
                  AE = v₂τ
                </text>
              </g>
            );
          })()}

          {/* ────────────────── TOTAL INTERNAL REFLECTION (TIR) ────────────────── */}
          {labMode === 'refraction' && isTIR && (
            <g>
              <rect x="140" y="80" width="360" height="90" rx="12" fill="rgba(244, 63, 94, 0.15)" stroke="#f43f5e" strokeWidth="1.5" />
              <text x="320" y="115" fill="#f43f5e" fontSize="14" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                TOTAL INTERNAL REFLECTION (TIR)
              </text>
              <text x="320" y="138" fill="#fda4af" fontSize="11" fontFamily="monospace" textAnchor="middle">
                Incidence angle i = {angleIncidenceDeg}° exceeds critical angle θ_c = {criticalAngleDeg?.toFixed(1)}°
              </text>
              <text x="320" y="156" fill="#cbd5e1" fontSize="10" fontFamily="monospace" textAnchor="middle">
                No propagating refracted wave exists in Medium 2. 100% of energy reflects back into Medium 1.
              </text>
            </g>
          )}

          {/* ────────────────── REFLECTION HUYGENS GEOMETRY ────────────────── */}
          {labMode === 'reflection' && (() => {
            const currentRadius = distBC * waveletProgress;
            // In reflection, reflected wavefront tangent from C to circle of radius BC centered at A
            const ptDX = originX + currentRadius * Math.sin(iRad);
            const ptDY = interfaceY - currentRadius * Math.cos(iRad);

            const ptB_X = originX + baseLength * Math.cos(iRad) * Math.cos(iRad);
            const ptB_Y = interfaceY - baseLength * Math.sin(iRad) * Math.cos(iRad);

            return (
              <g>
                {/* Incident Wavefront AB */}
                <line x1={originX} y1={interfaceY} x2={ptB_X} y2={ptB_Y} stroke="#38bdf8" strokeWidth="3" />
                <circle cx={originX} cy={interfaceY} r="4" fill="#38bdf8" />
                <circle cx={ptB_X} cy={ptB_Y} r="4" fill="#38bdf8" />
                <circle cx={pointCX} cy={interfaceY} r="4" fill="#38bdf8" />
                <text x={originX - 16} y={interfaceY - 8} fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">A</text>
                <text x={ptB_X - 10} y={ptB_Y - 8} fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">B</text>
                <text x={pointCX + 6} y={interfaceY - 8} fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">C</text>

                {/* Ray from B to C (v * tau) */}
                <line x1={ptB_X} y1={ptB_Y} x2={pointCX} y2={interfaceY} stroke="#f59e0b" strokeWidth="1.8" markerEnd="url(#arrAmber)" />

                {/* Secondary Wavelet Arc from A back into Medium 1 */}
                <path
                  d={`M ${originX - currentRadius} ${interfaceY} A ${currentRadius} ${currentRadius} 0 0 1 ${originX + currentRadius} ${interfaceY}`}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.8"
                  strokeDasharray="4,3"
                />

                {/* Reflected Wavefront CD */}
                <line x1={pointCX} y1={interfaceY} x2={ptDX} y2={ptDY} stroke="#38bdf8" strokeWidth="3" />
                <circle cx={ptDX} cy={ptDY} r="4" fill="#38bdf8" />
                <text x={ptDX - 16} y={ptDY - 6} fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">D</text>

                {/* Reflected Ray from A through D */}
                <line
                  x1={originX}
                  y1={interfaceY}
                  x2={originX + 110 * Math.sin(iRad)}
                  y2={interfaceY - 110 * Math.cos(iRad)}
                  stroke="#f59e0b"
                  strokeWidth="1.8"
                  markerEnd="url(#arrAmber)"
                />

                {/* Triangles comparison */}
                <text x={originX + 20} y={interfaceY - 50} fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  i = {angleIncidenceDeg}°
                </text>
                <text x={pointCX - 60} y={interfaceY - 50} fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  r = {angleIncidenceDeg}° (i = r)
                </text>

                <text x={260} y={interfaceY + 50} fill="#94a3b8" fontSize="11" fontFamily="monospace" textAnchor="middle">
                  ΔABC ≅ ΔCDA (Right hypotenuse-side congruence ⇒ i = r)
                </text>
              </g>
            );
          })()}
        </svg>

        {/* Live Mathematical Telemetry */}
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-white/10 text-[11px] font-mono">
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Angle of Incidence i:</span>
            <span className="text-amber-400 font-bold">{angleIncidenceDeg}°</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">{labMode === 'refraction' ? 'Refracted Angle r:' : 'Reflected Angle r:'}</span>
            <span className="text-emerald-400 font-bold">{isTIR ? 'TIR (No Ray)' : `${rDeg.toFixed(1)}°`}</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Speed Ratio v₁/v₂:</span>
            <span className="text-cyan-400 font-bold">{labMode === 'reflection' ? '1.000' : (n2 / n1).toFixed(3)}</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Wavelength Ratio λ₂/λ₁:</span>
            <span className="text-violet-400 font-bold">{labMode === 'reflection' ? '1.000' : (n1 / n2).toFixed(3)}</span>
          </div>
        </div>
      </div>

      {/* Epistemological Summary Callout */}
      <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/20 text-xs text-slate-300 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white block mb-0.5 font-heading">
            Equal-Time Wavefront Construction Takeaway:
          </span>
          The mathematical beauty of Huygens' construction lies in equal traversal time <InlineMath math="\tau" />. While point <InlineMath math="B" /> travels through medium 1 distance <InlineMath math="v_1\tau = BC" />, point <InlineMath math="A" /> simultaneously spreads into medium 2 by distance <InlineMath math="v_2\tau = AE" />. Because both triangles share the identical interface hypotenuse <InlineMath math="AC" />, <InlineMath math="\frac{\sin i}{\sin r} = \frac{BC/AC}{AE/AC} = \frac{v_1}{v_2} = \frac{n_2}{n_1}" />, deriving Snell's law directly from wave geometry without invoking Fermat's principle!
        </div>
      </div>
    </div>
  );
};
