import React, { useState, useMemo } from 'react';
import { RotateCcw, Sliders, Sparkles, Layers, Eye } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export const RefractionLab: React.FC = () => {
  const [labMode, setLabMode] = useState<'interface' | 'slab' | 'depth'>('interface');
  const [n1, setN1] = useState<number>(1.0); // Medium 1
  const [n2, setN2] = useState<number>(1.5); // Medium 2
  const [incidentAngleDeg, setIncidentAngleDeg] = useState<number>(45);
  const [slabThickness, setSlabThickness] = useState<number>(60); // px scale (e.g. 6.0 cm)
  const [realDepth, setRealDepth] = useState<number>(80); // px scale

  const iRad = (incidentAngleDeg * Math.PI) / 180;

  // Snell's Law: n1 * sin(i) = n2 * sin(r) => sin(r) = (n1 / n2) * sin(i)
  const sinR = (n1 / n2) * Math.sin(iRad);
  const isTIR = sinR > 1.0;
  const rRad = isTIR ? Math.PI / 2 : Math.asin(sinR);
  const rDeg = (rRad * 180) / Math.PI;

  // Lateral shift in slab: d = t * sin(i - r) / cos(r)
  const lateralShift = useMemo(() => {
    if (isTIR || Math.cos(rRad) < 1e-4) return 0;
    return (slabThickness * Math.sin(iRad - rRad)) / Math.cos(rRad);
  }, [slabThickness, iRad, rRad, isTIR]);

  // Apparent depth: h_app = h_real / (n2 / n1)
  const apparentDepth = realDepth / (n2 / n1);
  const apparentShift = realDepth - apparentDepth;

  // Speeds in media
  const v1 = 3.0 / n1; // in units of 10^8 m/s
  const v2 = 3.0 / n2;

  // SVG Geometry
  const width = 640;
  const height = 320;
  const boundaryY = 160;
  const normalX = 320;

  // Ray coordinates for single interface
  const incidentRayLen = 130;
  const incStartX = normalX - incidentRayLen * Math.sin(iRad);
  const incStartY = boundaryY - incidentRayLen * Math.cos(iRad);

  const refractedRayLen = 130;
  const refrEndX = normalX + refractedRayLen * Math.sin(rRad);
  const refrEndY = boundaryY + refractedRayLen * Math.cos(rRad);

  // Slab geometry
  const slabBottomY = boundaryY + slabThickness;
  const slabShiftX = slabThickness * Math.tan(rRad);
  const slabExitX = normalX + slabShiftX;
  const emergentEndX = slabExitX + 110 * Math.sin(iRad);
  const emergentEndY = slabBottomY + 110 * Math.cos(iRad);

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-[#080C1F] p-4 sm:p-6 shadow-2xl space-y-6">
      {/* Lab Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Laboratory • Simulation 23.02</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Snell’s Law, Glass Slab & Apparent Depth Simulator
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Visualize interface refraction, wavefront velocity changes, parallel slab lateral shift, and paraxial depth elevation.
          </p>
        </div>

        <button
          onClick={() => {
            setLabMode('interface');
            setN1(1.0);
            setN2(1.5);
            setIncidentAngleDeg(45);
            setSlabThickness(60);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 font-mono transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Lab Mode Toggle */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-slate-400 mr-1 flex items-center gap-1">
          <Eye className="w-3.5 h-3.5 text-cyan-400" /> Mode:
        </span>
        <button
          onClick={() => setLabMode('interface')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
            labMode === 'interface'
              ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-950/50'
              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          Single Interface Refraction
        </button>
        <button
          onClick={() => setLabMode('slab')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
            labMode === 'slab'
              ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-950/50'
              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          Parallel Glass Slab (Lateral Shift)
        </button>
        <button
          onClick={() => setLabMode('depth')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
            labMode === 'depth'
              ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-950/50'
              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          Apparent Depth & Normal Shift
        </button>
      </div>

      {/* Interactive Ray Canvas */}
      <div className="relative rounded-xl border border-white/10 bg-slate-950 overflow-hidden shadow-inner">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none"
          style={{ maxHeight: '360px' }}
        >
          <defs>
            <linearGradient id="medium2Grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0.1" />
            </linearGradient>
            <marker id="cyanArrow" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#38bdf8" />
            </marker>
            <marker id="emeraldArrow" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#34d399" />
            </marker>
          </defs>

          {/* BACKGROUND MEDIA REGIONS */}
          {labMode === 'slab' ? (
            <>
              {/* Slab block */}
              <rect
                x="60"
                y={boundaryY}
                width={width - 120}
                height={slabThickness}
                fill="url(#medium2Grad)"
                stroke="#38bdf8"
                strokeWidth="1.5"
                rx="4"
              />
              <text x="80" y={boundaryY - 10} fill="#94a3b8" fontSize="11" fontFamily="monospace">
                Air (n₁ = {n1.toFixed(2)})
              </text>
              <text x="80" y={boundaryY + slabThickness / 2 + 4} fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">
                Glass Slab (n₂ = {n2.toFixed(2)}, t = {slabThickness} mm)
              </text>
              <text x="80" y={boundaryY + slabThickness + 20} fill="#94a3b8" fontSize="11" fontFamily="monospace">
                Air (n₁ = {n1.toFixed(2)})
              </text>
            </>
          ) : (
            <>
              {/* Medium 1 (Top) */}
              <rect x="0" y="0" width={width} height={boundaryY} fill="#090d1f" />
              {/* Medium 2 (Bottom) */}
              <rect x="0" y={boundaryY} width={width} height={height - boundaryY} fill="url(#medium2Grad)" />
              {/* Boundary Line */}
              <line x1="0" y1={boundaryY} x2={width} y2={boundaryY} stroke="#38bdf8" strokeWidth="2" />
              <text x="30" y={boundaryY - 12} fill="#94a3b8" fontSize="11" fontFamily="monospace">
                Medium 1 (n₁ = {n1.toFixed(2)})
              </text>
              <text x="30" y={boundaryY + 22} fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">
                Medium 2 (n₂ = {n2.toFixed(2)})
              </text>
            </>
          )}

          {/* NORMAL LINE */}
          <line
            x1={normalX}
            y1={boundaryY - 140}
            x2={normalX}
            y2={labMode === 'slab' ? slabBottomY + 60 : boundaryY + 140}
            stroke="#64748b"
            strokeWidth="1.2"
            strokeDasharray="4,4"
          />
          <text x={normalX + 6} y={boundaryY - 125} fill="#64748b" fontSize="10" fontFamily="monospace">
            Normal (N)
          </text>

          {/* MODE 1: SINGLE INTERFACE RENDERING */}
          {labMode === 'interface' && (
            <>
              {/* Incident Ray */}
              <line
                x1={incStartX}
                y1={incStartY}
                x2={normalX}
                y2={boundaryY}
                stroke="#38bdf8"
                strokeWidth="2.5"
                markerEnd="url(#cyanArrow)"
              />
              {/* Incident Angle Arc */}
              <path
                d={`M ${normalX} ${boundaryY - 40} A 40 40 0 0 0 ${normalX - 40 * Math.sin(iRad)} ${boundaryY - 40 * Math.cos(iRad)}`}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />
              <text
                x={normalX - 25 * Math.sin(iRad / 2) - 10}
                y={boundaryY - 25 * Math.cos(iRad / 2) - 5}
                fill="#38bdf8"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
              >
                i = {incidentAngleDeg}°
              </text>

              {!isTIR ? (
                <>
                  {/* Refracted Ray */}
                  <line
                    x1={normalX}
                    y1={boundaryY}
                    x2={refrEndX}
                    y2={refrEndY}
                    stroke="#34d399"
                    strokeWidth="2.5"
                    markerEnd="url(#emeraldArrow)"
                  />
                  {/* Refracted Angle Arc */}
                  <path
                    d={`M ${normalX} ${boundaryY + 40} A 40 40 0 0 0 ${normalX + 40 * Math.sin(rRad)} ${boundaryY + 40 * Math.cos(rRad)}`}
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="1.5"
                  />
                  <text
                    x={normalX + 25 * Math.sin(rRad / 2) + 8}
                    y={boundaryY + 25 * Math.cos(rRad / 2) + 12}
                    fill="#34d399"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    r = {rDeg.toFixed(1)}°
                  </text>
                </>
              ) : (
                <text x={normalX + 20} y={boundaryY + 40} fill="#f43f5e" fontSize="13" fontWeight="bold" fontFamily="monospace">
                  TIR! No refracted ray exists (i &gt; C).
                </text>
              )}
            </>
          )}

          {/* MODE 2: SLAB LATERAL SHIFT RENDERING */}
          {labMode === 'slab' && (
            <>
              {/* Incident Ray */}
              <line x1={incStartX} y1={incStartY} x2={normalX} y2={boundaryY} stroke="#38bdf8" strokeWidth="2.5" />
              {/* Ray inside slab */}
              <line x1={normalX} y1={boundaryY} x2={slabExitX} y2={slabBottomY} stroke="#34d399" strokeWidth="2.5" />
              {/* Normal at second boundary */}
              <line x1={slabExitX} y1={slabBottomY - 20} x2={slabExitX} y2={slabBottomY + 70} stroke="#64748b" strokeWidth="1" strokeDasharray="3,3" />
              {/* Emergent Ray */}
              <line x1={slabExitX} y1={slabBottomY} x2={emergentEndX} y2={emergentEndY} stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#cyanArrow)" />

              {/* Undeviated dashed original ray extension */}
              <line
                x1={normalX}
                y1={boundaryY}
                x2={normalX + (slabThickness + 110) * Math.tan(iRad)}
                y2={slabBottomY + 110}
                stroke="#64748b"
                strokeWidth="1.2"
                strokeDasharray="4,4"
              />

              {/* Lateral Shift Dimension Line */}
              <line
                x1={slabExitX + 60 * Math.sin(iRad)}
                y1={slabBottomY + 60 * Math.cos(iRad)}
                x2={normalX + (slabThickness + 60) * Math.tan(iRad)}
                y2={slabBottomY + 60 * Math.cos(iRad)}
                stroke="#fbbf24"
                strokeWidth="1.8"
              />
              <text
                x={slabExitX + 15}
                y={slabBottomY + 50}
                fill="#fbbf24"
                fontSize="10"
                fontFamily="monospace"
                fontWeight="bold"
              >
                Lateral Shift d = {lateralShift.toFixed(1)} mm
              </text>
            </>
          )}

          {/* MODE 3: APPARENT DEPTH RENDERING */}
          {labMode === 'depth' && (
            <>
              {/* Real Object (Submerged Coin) */}
              <circle cx={normalX} cy={boundaryY + realDepth} r="7" fill="#f59e0b" />
              <text x={normalX + 14} y={boundaryY + realDepth + 4} fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace">
                Real Object (h = {realDepth} mm)
              </text>

              {/* Apparent Image (Elevated Coin) */}
              <circle cx={normalX} cy={boundaryY + apparentDepth} r="7" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2,2" opacity="0.85" />
              <text x={normalX + 14} y={boundaryY + apparentDepth + 4} fill="#fbbf24" fontSize="11" fontWeight="bold" fontFamily="monospace">
                Apparent Image (h' = {apparentDepth.toFixed(1)} mm)
              </text>

              {/* Depth dimension lines */}
              <line x1={normalX - 60} y1={boundaryY} x2={normalX - 60} y2={boundaryY + realDepth} stroke="#f59e0b" strokeWidth="1.5" />
              <text x={normalX - 115} y={boundaryY + realDepth / 2 + 4} fill="#f59e0b" fontSize="10" fontFamily="monospace">
                Real Depth
              </text>

              <line x1={normalX - 35} y1={boundaryY} x2={normalX - 35} y2={boundaryY + apparentDepth} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3,2" />
              <text x={normalX - 45} y={boundaryY + apparentDepth / 2 + 4} fill="#fbbf24" fontSize="10" fontFamily="monospace" textAnchor="end">
                App. Depth
              </text>

              {/* Apparent Shift Δs indicator */}
              <line x1={normalX + 8} y1={boundaryY + apparentDepth + 8} x2={normalX + 8} y2={boundaryY + realDepth - 8} stroke="#34d399" strokeWidth="2" />
              <text x={normalX + 18} y={boundaryY + (apparentDepth + realDepth) / 2 + 4} fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="bold">
                Shift Δs = {apparentShift.toFixed(1)} mm
              </text>
            </>
          )}
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-slate-900/90 border-t border-white/5 text-[11px] font-mono">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-sky-400">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" /> Incident Ray
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Refracted Ray
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Shift / Apparent Position
            </span>
          </div>
          <span className="text-slate-400 font-mono">Snell: n₁ sin i = n₂ sin r</span>
        </div>
      </div>

      {/* Sliders and Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sliders */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-4">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" /> Optical Parameters
          </span>

          {/* Incident Angle Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Angle of Incidence (i):</span>
              <span className="text-sky-400 font-bold">{incidentAngleDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="85"
              step="1"
              value={incidentAngleDeg}
              onChange={(e) => setIncidentAngleDeg(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Refractive Index n1 Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Medium 1 Refractive Index (n₁):</span>
              <span className="text-slate-200 font-bold">{n1.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="2.4"
              step="0.05"
              value={n1}
              onChange={(e) => setN1(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Refractive Index n2 Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Medium 2 Refractive Index (n₂):</span>
              <span className="text-cyan-400 font-bold">{n2.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="2.5"
              step="0.05"
              value={n2}
              onChange={(e) => setN2(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {labMode === 'slab' && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">Slab Thickness (t):</span>
                <span className="text-amber-400 font-bold">{slabThickness} mm</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                step="5"
                value={slabThickness}
                onChange={(e) => setSlabThickness(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Live Mathematical Telemetry */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-3 font-mono text-xs">
          <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
            Quantitative Telemetry
          </span>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Relative Index (n₂₁):</span>
              <span className="text-white font-bold text-sm">{(n2 / n1).toFixed(3)}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Angle of Refraction (r):</span>
              <span className="text-emerald-400 font-bold text-sm">
                {isTIR ? 'No Refraction' : `${rDeg.toFixed(2)}°`}
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Speed in Medium 1:</span>
              <span className="text-sky-400 font-bold text-sm">{v1.toFixed(2)} × 10⁸ m/s</span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Speed in Medium 2:</span>
              <span className="text-cyan-400 font-bold text-sm">{v2.toFixed(2)} × 10⁸ m/s</span>
            </div>
          </div>

          {/* Mode-specific metrics */}
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
              Derived Physical Observable
            </span>
            {labMode === 'slab' && (
              <div className="text-amber-300 font-bold text-xs sm:text-sm">
                Lateral Shift: <InlineMath math={`d = ${lateralShift.toFixed(2)}\\text{ mm}`} />
              </div>
            )}
            {labMode === 'depth' && (
              <div className="text-emerald-300 font-bold text-xs sm:text-sm">
                Apparent Depth: <InlineMath math={`h' = ${apparentDepth.toFixed(1)}\\text{ mm}`} /> • Upward Shift: <InlineMath math={`\\Delta s = ${apparentShift.toFixed(1)}\\text{ mm}`} />
              </div>
            )}
            {labMode === 'interface' && (
              <div className="text-slate-200 text-xs">
                Light bends {n2 > n1 ? 'TOWARDS normal (speeds down)' : 'AWAY from normal (speeds up)'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
