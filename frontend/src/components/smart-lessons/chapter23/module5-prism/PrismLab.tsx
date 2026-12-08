import React, { useState, useMemo } from 'react';
import { RotateCcw, Sliders, Sparkles, Layers, Eye } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export const PrismLab: React.FC = () => {
  const [prismAngleDeg, setPrismAngleDeg] = useState<number>(60);
  const [refractiveIndex, setRefractiveIndex] = useState<number>(1.52);
  const [incidentAngleDeg, setIncidentAngleDeg] = useState<number>(48);
  const [isDispersionMode, setIsDispersionMode] = useState<boolean>(false);

  // Geometry and Snell calculations
  const { r1Deg, r2Deg, eDeg, deltaDeg, minDeltaDeg, isTIR, isAtMinDeviation } = useMemo(() => {
    const A = (prismAngleDeg * Math.PI) / 180;
    const n = refractiveIndex;
    const i = (incidentAngleDeg * Math.PI) / 180;

    // Minimum deviation: n = sin((A + delta_m)/2) / sin(A/2)
    const sinHalfA = Math.sin(A / 2);
    const argMinDelta = n * sinHalfA;
    let delta_m = 0;
    if (argMinDelta <= 1.0) {
      delta_m = (2 * Math.asin(argMinDelta) - A) * (180 / Math.PI);
    }

    // Surface 1: 1 * sin(i) = n * sin(r1) => sin(r1) = sin(i) / n
    const sinR1 = Math.sin(i) / n;
    const r1 = Math.asin(sinR1);
    const r1_deg = (r1 * 180) / Math.PI;

    // Surface 2: r2 = A - r1
    const r2 = A - r1;
    const r2_deg = (r2 * 180) / Math.PI;

    // Check TIR at Surface 2: n * sin(r2) > 1
    const sinE = n * Math.sin(r2);
    if (sinE > 1.0 || r2 < 0) {
      return {
        r1Deg: r1_deg,
        r2Deg: r2_deg,
        eDeg: 0,
        deltaDeg: 0,
        minDeltaDeg: delta_m,
        isTIR: true,
        isAtMinDeviation: false,
      };
    }

    const e = Math.asin(sinE);
    const e_deg = (e * 180) / Math.PI;
    const delta = (i + e - A) * (180 / Math.PI);

    return {
      r1Deg: r1_deg,
      r2Deg: r2_deg,
      eDeg: e_deg,
      deltaDeg: delta,
      minDeltaDeg: delta_m,
      isTIR: false,
      isAtMinDeviation: Math.abs(incidentAngleDeg - ((prismAngleDeg + delta_m) / 2)) < 0.8,
    };
  }, [prismAngleDeg, refractiveIndex, incidentAngleDeg]);

  // SVG Geometry
  const width = 640;
  const height = 300;
  const apexX = 320;
  const apexY = 50;
  const baseLen = 240;
  const baseHalf = baseLen / 2;
  const prismH = 200;

  const leftBaseX = apexX - baseHalf;
  const leftBaseY = apexY + prismH;
  const rightBaseX = apexX + baseHalf;
  const rightBaseY = apexY + prismH;

  // Face 1 entry point (approx 55% down the left slant)
  const entryX = apexX - 0.55 * baseHalf;
  const entryY = apexY + 0.55 * prismH;

  // Ray coordinates
  const incRayLen = 120;
  const incRad = (incidentAngleDeg * Math.PI) / 180;
  // Left face slant angle relative to horizontal
  const slantAngle = Math.atan2(prismH, baseHalf);
  const faceNormalAngle = slantAngle - Math.PI / 2;

  const incStartX = entryX - incRayLen * Math.cos(faceNormalAngle - incRad);
  const incStartY = entryY + incRayLen * Math.sin(faceNormalAngle - incRad);

  // Internal ray exit point on right face
  const exitX = apexX + 0.55 * baseHalf;
  const exitY = apexY + 0.55 * prismH;

  // Emergent ray
  const eRad = (eDeg * Math.PI) / 180;
  const rightNormalAngle = Math.PI - slantAngle - Math.PI / 2;
  const emRayLen = 120;
  const emEndX = exitX + emRayLen * Math.cos(rightNormalAngle + eRad);
  const emEndY = exitY + emRayLen * Math.sin(rightNormalAngle + eRad);

  return (
    <div className="rounded-2xl border border-pink-500/30 bg-[#080C1F] p-4 sm:p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-pink-400 font-mono text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Laboratory • Simulation 23.05</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Prism Deviation & Chromatic Dispersion Engine
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Trace angular deviation <InlineMath math="\delta = i + e - A" />, observe the symmetric minimum deviation condition, and visualize white light dispersion.
          </p>
        </div>

        <button
          onClick={() => {
            setPrismAngleDeg(60);
            setRefractiveIndex(1.52);
            setIncidentAngleDeg(48);
            setIsDispersionMode(false);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 font-mono transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-slate-400 mr-1 flex items-center gap-1">
          <Eye className="w-3.5 h-3.5 text-pink-400" /> Mode:
        </span>
        <button
          onClick={() => setIsDispersionMode(false)}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
            !isDispersionMode
              ? 'bg-pink-500 text-black font-bold shadow-md shadow-pink-950/50'
              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          Monochromatic Ray Path & Deviation (δ)
        </button>
        <button
          onClick={() => setIsDispersionMode(true)}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
            isDispersionMode
              ? 'bg-gradient-to-r from-rose-500 via-amber-500 to-indigo-500 text-white font-bold shadow-md'
              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          White Light Dispersion (Rainbow Fan-Out)
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative rounded-xl border border-white/10 bg-slate-950 overflow-hidden shadow-inner">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none"
          style={{ maxHeight: '360px' }}
        >
          <defs>
            <linearGradient id="prismFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
            </linearGradient>
            <marker id="pinkMarker" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#ec4899" />
            </marker>
          </defs>

          {/* Triangular Prism */}
          <polygon
            points={`${apexX},${apexY} ${leftBaseX},${leftBaseY} ${rightBaseX},${rightBaseY}`}
            fill="url(#prismFill)"
            stroke="#ec4899"
            strokeWidth="2.5"
          />

          {/* Apex Angle Label */}
          <text x={apexX} y={apexY + 28} fill="#f472b6" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            A = {prismAngleDeg}°
          </text>

          {/* Normal Lines at Faces */}
          <line
            x1={entryX - 40 * Math.sin(slantAngle)}
            y1={entryY - 40 * Math.cos(slantAngle)}
            x2={entryX + 40 * Math.sin(slantAngle)}
            y2={entryY + 40 * Math.cos(slantAngle)}
            stroke="#64748b"
            strokeWidth="1"
            strokeDasharray="3,3"
          />

          {/* MONOCHROMATIC RAY MODE */}
          {!isDispersionMode && (
            <>
              {/* Incident Ray */}
              <line x1={incStartX} y1={incStartY} x2={entryX} y2={entryY} stroke="#38bdf8" strokeWidth="2.5" />
              <text x={incStartX - 5} y={incStartY - 6} fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                i = {incidentAngleDeg}°
              </text>

              {!isTIR ? (
                <>
                  {/* Internal Ray */}
                  <line x1={entryX} y1={entryY} x2={exitX} y2={exitY} stroke="#fbbf24" strokeWidth="2.5" />

                  {/* Emergent Ray */}
                  <line x1={exitX} y1={exitY} x2={emEndX} y2={emEndY} stroke="#ec4899" strokeWidth="2.5" markerEnd="url(#pinkMarker)" />
                  <text x={emEndX + 8} y={emEndY + 4} fill="#ec4899" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    e = {eDeg.toFixed(1)}°
                  </text>

                  {/* Undeviated Incident Ray Extension (Dashed) */}
                  <line
                    x1={entryX}
                    y1={entryY}
                    x2={entryX + 180 * Math.cos(faceNormalAngle - incRad)}
                    y2={entryY - 180 * Math.sin(faceNormalAngle - incRad)}
                    stroke="#64748b"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                  />

                  {/* Backward Emergent Ray Extension (Dashed) */}
                  <line
                    x1={exitX}
                    y1={exitY}
                    x2={exitX - 100 * Math.cos(rightNormalAngle + eRad)}
                    y2={exitY - 100 * Math.sin(rightNormalAngle + eRad)}
                    stroke="#ec4899"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                  />

                  {/* Deviation Label */}
                  <text x={apexX + 80} y={apexY + 50} fill="#fbbf24" fontSize="12" fontWeight="bold" fontFamily="monospace">
                    Deviation δ = {deltaDeg.toFixed(1)}°
                  </text>
                </>
              ) : (
                <text x={exitX - 40} y={exitY + 20} fill="#f43f5e" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  TIR! Ray cannot emerge (r₂ &gt; Critical Angle)
                </text>
              )}
            </>
          )}

          {/* DISPERSION MODE */}
          {isDispersionMode && (
            <>
              {/* White Incident Beam */}
              <line x1={incStartX} y1={incStartY} x2={entryX} y2={entryY} stroke="#f8fafc" strokeWidth="3.5" />
              <text x={incStartX - 10} y={incStartY - 6} fill="#f8fafc" fontSize="10" fontFamily="monospace" fontWeight="bold">
                White Light
              </text>

              {/* Fan-Out Inside and Outside: Red (Less bent) to Violet (Most bent) */}
              {/* Red Ray */}
              <line x1={entryX} y1={entryY} x2={exitX} y2={exitY - 8} stroke="#ef4444" strokeWidth="2" />
              <line x1={exitX} y1={exitY - 8} x2={exitX + 110} y2={exitY + 20} stroke="#ef4444" strokeWidth="2" />
              <text x={exitX + 115} y={exitY + 24} fill="#ef4444" fontSize="9" fontWeight="bold" fontFamily="monospace">
                Red (Least Bent)
              </text>

              {/* Yellow Ray */}
              <line x1={entryX} y1={entryY} x2={exitX} y2={exitY} stroke="#eab308" strokeWidth="2" />
              <line x1={exitX} y1={exitY} x2={exitX + 110} y2={exitY + 36} stroke="#eab308" strokeWidth="2" />

              {/* Green Ray */}
              <line x1={entryX} y1={entryY} x2={exitX} y2={exitY + 4} stroke="#22c55e" strokeWidth="2" />
              <line x1={exitX} y1={exitY + 4} x2={exitX + 110} y2={exitY + 50} stroke="#22c55e" strokeWidth="2" />

              {/* Blue/Violet Ray */}
              <line x1={entryX} y1={entryY} x2={exitX} y2={exitY + 8} stroke="#8b5cf6" strokeWidth="2" />
              <line x1={exitX} y1={exitY + 8} x2={exitX + 110} y2={exitY + 65} stroke="#8b5cf6" strokeWidth="2" />
              <text x={exitX + 115} y={exitY + 68} fill="#a78bfa" fontSize="9" fontWeight="bold" fontFamily="monospace">
                Violet (Most Bent)
              </text>
            </>
          )}

          {/* Minimum Deviation Indicator */}
          {isAtMinDeviation && (
            <text x={width / 2} y={height - 20} fill="#34d399" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
              🌟 Minimum Deviation Achieved! (i = e, r₁ = r₂ = A/2)
            </text>
          )}
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-slate-900/90 border-t border-white/5 text-[11px] font-mono">
          <div className="flex items-center gap-3">
            <span className="text-sky-400">Incident Ray (i)</span>
            <span className="text-amber-400">Internal Ray (r₁, r₂)</span>
            <span className="text-pink-400">Emergent Ray (e, δ)</span>
          </div>
          <span className="text-slate-400 font-mono">r₁ + r₂ = A, δ = i + e - A</span>
        </div>
      </div>

      {/* Sliders and Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sliders */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-4">
          <span className="text-xs font-mono font-bold text-pink-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" /> Prism Parameters
          </span>

          {/* Incident Angle Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Angle of Incidence (i):</span>
              <span className="text-sky-400 font-bold">{incidentAngleDeg}°</span>
            </div>
            <input
              type="range"
              min="20"
              max="80"
              step="1"
              value={incidentAngleDeg}
              onChange={(e) => setIncidentAngleDeg(Number(e.target.value))}
              className="w-full accent-pink-400 cursor-pointer"
            />
          </div>

          {/* Prism Angle Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Prism Angle (A):</span>
              <span className="text-pink-400 font-bold">{prismAngleDeg}°</span>
            </div>
            <input
              type="range"
              min="30"
              max="75"
              step="5"
              value={prismAngleDeg}
              onChange={(e) => setPrismAngleDeg(Number(e.target.value))}
              className="w-full accent-pink-400 cursor-pointer"
            />
          </div>

          {/* Refractive Index Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Glass Refractive Index (n):</span>
              <span className="text-amber-400 font-bold">{refractiveIndex.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="1.33"
              max="1.75"
              step="0.01"
              value={refractiveIndex}
              onChange={(e) => setRefractiveIndex(Number(e.target.value))}
              className="w-full accent-pink-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Live Mathematical Telemetry */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-3 font-mono text-xs">
          <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
            Prism Angular Metrics
          </span>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">First Refraction (r₁):</span>
              <span className="text-white font-bold text-sm">{r1Deg.toFixed(1)}°</span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Second Incidence (r₂):</span>
              <span className="text-white font-bold text-sm">{r2Deg.toFixed(1)}°</span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Angle of Emergence (e):</span>
              <span className="text-pink-400 font-bold text-sm">
                {isTIR ? 'No Emergence (TIR)' : `${eDeg.toFixed(1)}°`}
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Net Deviation (δ):</span>
              <span className="text-amber-400 font-bold text-sm">
                {isTIR ? 'N/A' : `${deltaDeg.toFixed(1)}°`}
              </span>
            </div>
          </div>

          {/* Minimum Deviation Benchmark */}
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
              Minimum Deviation Benchmark (<InlineMath math="\delta_m" />)
            </span>
            <div className="text-emerald-300 font-bold text-xs sm:text-sm">
              <InlineMath math={`\\delta_m = ${minDeltaDeg.toFixed(2)}^\\circ`} /> (occurs at <InlineMath math={`i = ${((prismAngleDeg + minDeltaDeg) / 2).toFixed(1)}^\\circ`} />)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
