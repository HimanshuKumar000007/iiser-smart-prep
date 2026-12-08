import React, { useState, useMemo } from 'react';
import { RotateCcw, Sliders, Sparkles, Layers, Eye, ShieldCheck } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export const TotalInternalReflectionLab: React.FC = () => {
  const [labMode, setLabMode] = useState<'interface' | 'fibre'>('interface');
  const [n1, setN1] = useState<number>(1.50); // Denser medium (Core)
  const [n2, setN2] = useState<number>(1.00); // Rarer medium (Cladding)
  const [incidentAngleDeg, setIncidentAngleDeg] = useState<number>(45);

  // Critical angle: sin(C) = n2 / n1
  const { criticalAngleDeg, canHaveTIR } = useMemo(() => {
    if (n1 <= n2) {
      return { criticalAngleDeg: 90, canHaveTIR: false };
    }
    const ratio = n2 / n1;
    const cRad = Math.asin(ratio);
    return {
      criticalAngleDeg: (cRad * 180) / Math.PI,
      canHaveTIR: true,
    };
  }, [n1, n2]);

  // Numerical Aperture: NA = sqrt(n1^2 - n2^2)
  const { numericalAperture, acceptanceAngleDeg } = useMemo(() => {
    if (n1 <= n2) return { numericalAperture: 0, acceptanceAngleDeg: 0 };
    const na = Math.sqrt(Math.max(0, n1 * n1 - n2 * n2));
    const thetaMaxRad = Math.asin(Math.min(1.0, na));
    return {
      numericalAperture: na,
      acceptanceAngleDeg: (thetaMaxRad * 180) / Math.PI,
    };
  }, [n1, n2]);

  const iRad = (incidentAngleDeg * Math.PI) / 180;
  const sinR = (n1 / n2) * Math.sin(iRad);
  const isTIR = sinR >= 1.0;
  const isCritical = Math.abs(incidentAngleDeg - criticalAngleDeg) < 0.5;

  let stateLabel = 'Refraction with Weak Partial Reflection';
  let stateColor = 'text-cyan-400';
  if (isCritical) {
    stateLabel = 'Critical Incidence (Grazing Refraction at 90°)';
    stateColor = 'text-amber-400';
  } else if (isTIR) {
    stateLabel = 'TOTAL INTERNAL REFLECTION (100% Reflectance)';
    stateColor = 'text-emerald-400 font-bold';
  }

  // Canvas Geometry
  const width = 640;
  const height = 320;
  const boundaryY = 160;
  const normalX = 320;

  // Single interface ray positions
  const rayLen = 130;
  const incStartX = normalX - rayLen * Math.sin(iRad);
  const incStartY = boundaryY + rayLen * Math.cos(iRad); // comes from bottom (denser)

  const reflEndX = normalX + rayLen * Math.sin(iRad);
  const reflEndY = boundaryY + rayLen * Math.cos(iRad);

  const rRad = isTIR ? Math.PI / 2 : Math.asin(sinR);
  const refrEndX = normalX + rayLen * Math.sin(rRad);
  const refrEndY = boundaryY - rayLen * Math.cos(rRad);

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-[#080C1F] p-4 sm:p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Laboratory • Simulation 23.03</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Total Internal Reflection & Optical Fibre Simulator
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Explore critical angle transitions, 100% lossless optical trapping, and multi-bounce waveguide propagation.
          </p>
        </div>

        <button
          onClick={() => {
            setN1(1.50);
            setN2(1.00);
            setIncidentAngleDeg(45);
            setLabMode('interface');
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
          <Eye className="w-3.5 h-3.5 text-emerald-400" /> Mode:
        </span>
        <button
          onClick={() => setLabMode('interface')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
            labMode === 'interface'
              ? 'bg-emerald-500 text-black font-bold shadow-md shadow-emerald-950/50'
              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          Interface Dynamics (Denser to Rarer)
        </button>
        <button
          onClick={() => setLabMode('fibre')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
            labMode === 'fibre'
              ? 'bg-emerald-500 text-black font-bold shadow-md shadow-emerald-950/50'
              : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          Step-Index Optical Fibre Waveguide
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
            <linearGradient id="denserGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#065f46" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="coreGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#059669" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
            </linearGradient>
            <marker id="emeraldRayMarker" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#10b981" />
            </marker>
            <marker id="cyanRayMarker" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#38bdf8" />
            </marker>
          </defs>

          {/* MODE 1: INTERFACE DYNAMICS */}
          {labMode === 'interface' && (
            <>
              {/* Top: Rarer Medium */}
              <rect x="0" y="0" width={width} height={boundaryY} fill="#0b1120" />
              <text x="30" y="40" fill="#94a3b8" fontSize="11" fontFamily="monospace">
                Rarer Medium (n₂ = {n2.toFixed(2)})
              </text>

              {/* Bottom: Denser Medium */}
              <rect x="0" y={boundaryY} width={width} height={height - boundaryY} fill="url(#denserGrad)" />
              <text x="30" y={boundaryY + 40} fill="#34d399" fontSize="11" fontWeight="bold" fontFamily="monospace">
                Denser Medium (n₁ = {n1.toFixed(2)})
              </text>

              {/* Boundary Line */}
              <line x1="0" y1={boundaryY} x2={width} y2={boundaryY} stroke="#10b981" strokeWidth="2" />

              {/* Normal */}
              <line x1={normalX} y1="20" x2={normalX} y2="300" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4,4" />
              <text x={normalX + 8} y="35" fill="#64748b" fontSize="10" fontFamily="monospace">
                Normal (N)
              </text>

              {/* Incident Ray (Coming from bottom left) */}
              <line x1={incStartX} y1={incStartY} x2={normalX} y2={boundaryY} stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#cyanRayMarker)" />
              {/* Incident Angle Arc */}
              <path
                d={`M ${normalX} ${boundaryY + 40} A 40 40 0 0 1 ${normalX - 40 * Math.sin(iRad)} ${boundaryY + 40 * Math.cos(iRad)}`}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />
              <text
                x={normalX - 25 * Math.sin(iRad / 2) - 12}
                y={boundaryY + 25 * Math.cos(iRad / 2) + 14}
                fill="#38bdf8"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
              >
                i = {incidentAngleDeg}°
              </text>

              {/* Reflected Ray (Obeys i = r) */}
              <line
                x1={normalX}
                y1={boundaryY}
                x2={reflEndX}
                y2={reflEndY}
                stroke={isTIR ? '#10b981' : '#64748b'}
                strokeWidth={isTIR ? 3.0 : 1.5}
                strokeDasharray={isTIR ? 'none' : '4,3'}
                markerEnd={isTIR ? 'url(#emeraldRayMarker)' : undefined}
              />
              <text
                x={reflEndX - 10}
                y={reflEndY + 15}
                fill={isTIR ? '#10b981' : '#64748b'}
                fontSize="10"
                fontFamily="monospace"
                fontWeight={isTIR ? 'bold' : 'normal'}
              >
                {isTIR ? '100% Total Internal Reflection' : 'Weak Partial Reflection'}
              </text>

              {/* Refracted Ray in Rarer Medium */}
              {!isTIR ? (
                <>
                  <line
                    x1={normalX}
                    y1={boundaryY}
                    x2={refrEndX}
                    y2={refrEndY}
                    stroke="#fbbf24"
                    strokeWidth="2.5"
                  />
                  <text
                    x={refrEndX + 8}
                    y={refrEndY}
                    fill="#fbbf24"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    Refracted (r = {((rRad * 180) / Math.PI).toFixed(1)}°)
                  </text>
                </>
              ) : (
                <text x={normalX + 20} y={boundaryY - 40} fill="#10b981" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  No transmitted wave enters rarer medium!
                </text>
              )}
            </>
          )}

          {/* MODE 2: OPTICAL FIBRE WAVEGUIDE */}
          {labMode === 'fibre' && (
            <>
              {/* Cladding Top */}
              <rect x="60" y="40" width="520" height="40" fill="#1e293b" stroke="#334155" strokeWidth="1" />
              <text x="80" y="65" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Cladding (n_clad = {n2.toFixed(2)})
              </text>

              {/* Core (Middle) */}
              <rect x="60" y="80" width="520" height="160" fill="url(#coreGrad)" stroke="#10b981" strokeWidth="2" />
              <text x="80" y="165" fill="#34d399" fontSize="13" fontWeight="bold" fontFamily="monospace">
                Glass Core (n_core = {n1.toFixed(2)})
              </text>

              {/* Cladding Bottom */}
              <rect x="60" y="240" width="520" height="40" fill="#1e293b" stroke="#334155" strokeWidth="1" />
              <text x="80" y="265" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Cladding (n_clad = {n2.toFixed(2)})
              </text>

              {/* Core Axis (Dashed Centerline) */}
              <line x1="60" y1="160" x2="580" y2="160" stroke="#475569" strokeWidth="1" strokeDasharray="4,4" />

              {/* Multi-Bounce Zigzag Ray inside core */}
              <polyline
                points="20,160 60,160 140,80 230,240 320,80 410,240 500,80 580,160 620,160"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
              />

              {/* Entrance Acceptance Cone */}
              <path
                d="M 60 160 L 20 130 M 60 160 L 20 190"
                stroke="#fbbf24"
                strokeWidth="1.5"
                strokeDasharray="3,2"
              />
              <text x="15" y="120" fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
                Acceptance Cone: θ_max ≈ {acceptanceAngleDeg.toFixed(1)}°
              </text>

              {/* Bounce Labels */}
              <circle cx="140" cy="80" r="3" fill="#38bdf8" />
              <circle cx="230" cy="240" r="3" fill="#38bdf8" />
              <circle cx="320" cy="80" r="3" fill="#38bdf8" />
              <text x="240" y="225" fill="#38bdf8" fontSize="9" fontFamily="monospace">
                TIR Bounce (i &gt; C)
              </text>
            </>
          )}
        </svg>

        {/* State Banner */}
        <div className="p-3 bg-slate-900/95 border-t border-white/5 flex flex-wrap items-center justify-between text-xs font-mono">
          <span className="text-slate-400">Current Optical State:</span>
          <span className={stateColor}>{stateLabel}</span>
          <span className="text-amber-400">Critical Angle C = {criticalAngleDeg.toFixed(2)}°</span>
        </div>
      </div>

      {/* Sliders and Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sliders */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-4">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" /> Waveguide & Interface Controls
          </span>

          {/* Incident Angle Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Angle of Incidence (i):</span>
              <span className="text-sky-400 font-bold">{incidentAngleDeg}°</span>
            </div>
            <input
              type="range"
              min="10"
              max="89"
              step="1"
              value={incidentAngleDeg}
              onChange={(e) => setIncidentAngleDeg(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          {/* n1 (Denser / Core) Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Denser Medium / Core (n₁):</span>
              <span className="text-emerald-400 font-bold">{n1.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="1.30"
              max="2.42"
              step="0.02"
              value={n1}
              onChange={(e) => setN1(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          {/* n2 (Rarer / Cladding) Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Rarer Medium / Cladding (n₂):</span>
              <span className="text-slate-300 font-bold">{n2.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="1.00"
              max="1.70"
              step="0.02"
              value={n2}
              onChange={(e) => setN2(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Live Mathematical Telemetry */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-3 font-mono text-xs">
          <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
            Critical Parameters & Telemetry
          </span>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Critical Angle (C):</span>
              <span className="text-amber-400 font-bold text-sm">
                {canHaveTIR ? `${criticalAngleDeg.toFixed(2)}°` : 'None (n₁ ≤ n₂)'}
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Current Margin (i - C):</span>
              <span className={`font-bold text-sm ${incidentAngleDeg >= criticalAngleDeg ? 'text-emerald-400' : 'text-rose-400'}`}>
                {incidentAngleDeg >= criticalAngleDeg ? `+${(incidentAngleDeg - criticalAngleDeg).toFixed(2)}°` : `${(incidentAngleDeg - criticalAngleDeg).toFixed(2)}°`}
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Numerical Aperture (NA):</span>
              <span className="text-cyan-400 font-bold text-sm">{numericalAperture.toFixed(3)}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Acceptance Angle (θ_max):</span>
              <span className="text-purple-400 font-bold text-sm">{acceptanceAngleDeg.toFixed(2)}°</span>
            </div>
          </div>

          {/* Condition Check */}
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-1 text-xs">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
              TIR Verification Criteria
            </span>
            <div className="text-slate-300">
              Condition 1: <InlineMath math="n_1 > n_2" /> —{' '}
              <span className={n1 > n2 ? 'text-emerald-400 font-bold' : 'text-rose-400'}>
                {n1 > n2 ? 'SATISFIED' : 'VIOLATED'}
              </span>
            </div>
            <div className="text-slate-300">
              Condition 2: <InlineMath math="i > C" /> —{' '}
              <span className={incidentAngleDeg > criticalAngleDeg ? 'text-emerald-400 font-bold' : 'text-rose-400'}>
                {incidentAngleDeg > criticalAngleDeg ? 'SATISFIED (TIR Active)' : 'NOT MET (Refraction Active)'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
