import React, { useState, useMemo } from 'react';
import { RotateCcw, Eye, Sparkles, Sliders, Info } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export const SphericalMirrorLab: React.FC = () => {
  const [mirrorType, setMirrorType] = useState<'concave' | 'convex'>('concave');
  const [focalLengthAbs, setFocalLengthAbs] = useState<number>(60); // in lab units (px scale)
  const [objectDist, setObjectDist] = useState<number>(120); // positive magnitude u
  const [objectHeight, setObjectHeight] = useState<number>(40);

  // Signed parameters using Cartesian convention (light comes from left, pole at origin x=0)
  // u is negative: -objectDist
  // f is negative for concave (-focalLengthAbs), positive for convex (+focalLengthAbs)
  const fSigned = mirrorType === 'concave' ? -focalLengthAbs : focalLengthAbs;
  const uSigned = -objectDist;

  // Mirror formula: 1/v = 1/f - 1/u => v = (f * u) / (u - f)
  const { vSigned, magnification, imageType, isAtFocus } = useMemo(() => {
    const diff = uSigned - fSigned;
    if (Math.abs(diff) < 1.0) {
      return {
        vSigned: Infinity,
        magnification: Infinity,
        imageType: 'At Infinity (Parallel reflected rays)',
        isAtFocus: true,
      };
    }
    const v = (fSigned * uSigned) / diff;
    const m = -v / uSigned;
    const isReal = v < 0;
    const isInverted = m < 0;

    let typeStr = isReal ? 'Real, Inverted' : 'Virtual, Erect';
    if (Math.abs(m) > 1.02) typeStr += ', Magnified';
    else if (Math.abs(m) < 0.98) typeStr += ', Diminished';
    else typeStr += ', Same Size';

    return {
      vSigned: v,
      magnification: m,
      imageType: typeStr,
      isAtFocus: false,
    };
  }, [fSigned, uSigned]);

  const imageHeight = isAtFocus ? 0 : objectHeight * magnification;

  // SVG Geometry Settings
  const width = 640;
  const height = 300;
  const poleX = 400; // Pole is at x = 400
  const axisY = 150; // Principal axis at y = 150

  const objectX = poleX + uSigned; // uSigned is negative, so to left of pole
  const objectTopY = axisY - objectHeight;

  // Focus and Center positions
  const focusX = poleX + fSigned;
  const centerX = poleX + 2 * fSigned;

  // Image position
  const imageX = isAtFocus ? 0 : poleX + vSigned;
  const imageTopY = isAtFocus ? axisY : axisY - imageHeight;

  // Preset scenarios
  const applyPreset = (preset: 'beyondC' | 'atC' | 'betweenCF' | 'focus' | 'betweenFP' | 'convex') => {
    if (preset === 'convex') {
      setMirrorType('convex');
      setFocalLengthAbs(60);
      setObjectDist(100);
      setObjectHeight(40);
      return;
    }
    setMirrorType('concave');
    setFocalLengthAbs(60);
    setObjectHeight(40);
    switch (preset) {
      case 'beyondC':
        setObjectDist(160); // beyond 2f (120)
        break;
      case 'atC':
        setObjectDist(120); // exactly 2f
        break;
      case 'betweenCF':
        setObjectDist(90); // between 60 and 120
        break;
      case 'focus':
        setObjectDist(60); // exactly f
        break;
      case 'betweenFP':
        setObjectDist(35); // between 0 and 60
        break;
    }
  };

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-[#080C1F] p-4 sm:p-6 shadow-2xl space-y-6">
      {/* Lab Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Laboratory • Simulation 23.01</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Spherical Mirror Paraxial Ray-Tracing Engine
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Real-time optical ray construction verifying conjugate foci, sign conventions, and magnification.
          </p>
        </div>

        <button
          onClick={() => applyPreset('beyondC')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 font-mono transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-slate-400 mr-1 flex items-center gap-1">
          <Eye className="w-3.5 h-3.5 text-amber-400" /> Presets:
        </span>
        <button
          onClick={() => applyPreset('beyondC')}
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-white hover:border-amber-500/50 transition cursor-pointer"
        >
          Concave (Beyond C)
        </button>
        <button
          onClick={() => applyPreset('atC')}
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-white hover:border-amber-500/50 transition cursor-pointer"
        >
          Concave (At C)
        </button>
        <button
          onClick={() => applyPreset('betweenCF')}
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-white hover:border-amber-500/50 transition cursor-pointer"
        >
          Concave (Between C & F)
        </button>
        <button
          onClick={() => applyPreset('betweenFP')}
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-white hover:border-amber-500/50 transition cursor-pointer"
        >
          Concave (Virtual: Inside F)
        </button>
        <button
          onClick={() => applyPreset('convex')}
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-white hover:border-amber-500/50 transition cursor-pointer"
        >
          Convex Mirror (Diminished)
        </button>
      </div>

      {/* Interactive Ray Diagram Canvas */}
      <div className="relative rounded-xl border border-white/10 bg-slate-950 overflow-hidden shadow-inner">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none"
          style={{ maxHeight: '360px' }}
        >
          <defs>
            {/* Mirror Silvering Pattern */}
            <pattern id="silvering" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#475569" strokeWidth="1.2" />
            </pattern>
            {/* Arrow Marker for Rays */}
            <marker id="rayArrowCyan" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#38bdf8" />
            </marker>
            <marker id="rayArrowAmber" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#fbbf24" />
            </marker>
            <marker id="rayArrowPurple" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#c084fc" />
            </marker>
          </defs>

          {/* Grid Background */}
          <line x1="0" y1={axisY} x2={width} y2={axisY} stroke="#334155" strokeWidth="1.5" />

          {/* Principal Axis Label */}
          <text x={20} y={axisY - 8} fill="#64748b" fontSize="10" fontFamily="monospace">
            Principal Axis
          </text>

          {/* Mirror Arc & Silvering */}
          {mirrorType === 'concave' ? (
            <g>
              {/* Concave surface: curving left towards object */}
              <path
                d={`M ${poleX + 18} 30 Q ${poleX - 6} ${axisY} ${poleX + 18} 270`}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="4"
              />
              {/* Silvering behind (to right of pole) */}
              <path
                d={`M ${poleX + 22} 25 Q ${poleX - 2} ${axisY} ${poleX + 22} 275`}
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                strokeDasharray="2,3"
              />
            </g>
          ) : (
            <g>
              {/* Convex surface: bulging left towards object */}
              <path
                d={`M ${poleX - 18} 30 Q ${poleX + 6} ${axisY} ${poleX - 18} 270`}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="4"
              />
              {/* Silvering inside (to right) */}
              <path
                d={`M ${poleX - 14} 25 Q ${poleX + 10} ${axisY} ${poleX - 14} 275`}
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                strokeDasharray="2,3"
              />
            </g>
          )}

          {/* Reference Points: Pole, Focus, Center */}
          {/* Pole P */}
          <circle cx={poleX} cy={axisY} r="3.5" fill="#f8fafc" />
          <text x={poleX + (mirrorType === 'concave' ? 8 : -14)} y={axisY + 16} fill="#f8fafc" fontSize="11" fontWeight="bold" fontFamily="monospace">
            P
          </text>

          {/* Focus F */}
          <circle cx={focusX} cy={axisY} r="3.5" fill="#fbbf24" />
          <text x={focusX} y={axisY + 16} fill="#fbbf24" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            F
          </text>

          {/* Center C */}
          <circle cx={centerX} cy={axisY} r="3.5" fill="#a78bfa" />
          <text x={centerX} y={axisY + 16} fill="#a78bfa" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            C
          </text>

          {/* Focal length dimension guide */}
          <line x1={Math.min(poleX, focusX)} y1={axisY + 32} x2={Math.max(poleX, focusX)} y2={axisY + 32} stroke="#fbbf24" strokeWidth="1" strokeDasharray="3,2" />
          <text x={(poleX + focusX) / 2} y={axisY + 44} fill="#fbbf24" fontSize="9" textAnchor="middle" fontFamily="monospace">
            |f| = {focalLengthAbs} cm
          </text>

          {/* OBJECT ARROW (Cyan) */}
          <g>
            <line x1={objectX} y1={axisY} x2={objectX} y2={objectTopY} stroke="#38bdf8" strokeWidth="3" />
            <polygon
              points={`${objectX},${objectTopY} ${objectX - 4},${objectTopY + 8} ${objectX + 4},${objectTopY + 8}`}
              fill="#38bdf8"
            />
            <text x={objectX} y={objectTopY - 6} fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
              Object (u = -{objectDist})
            </text>
          </g>

          {/* RAY TRACING PATHS */}
          {!isAtFocus && (
            <g>
              {/* Ray 1 (Parallel to principal axis) -> Reflects through Focus */}
              <line
                x1={objectX}
                y1={objectTopY}
                x2={poleX}
                y2={objectTopY}
                stroke="#38bdf8"
                strokeWidth="1.6"
              />
              {/* Arrow on incident ray 1 */}
              <line
                x1={(objectX + poleX) / 2 - 10}
                y1={objectTopY}
                x2={(objectX + poleX) / 2 + 5}
                y2={objectTopY}
                stroke="#38bdf8"
                strokeWidth="1.6"
                markerEnd="url(#rayArrowCyan)"
              />

              {mirrorType === 'concave' ? (
                <>
                  {/* Reflected through Focus */}
                  <line
                    x1={poleX}
                    y1={objectTopY}
                    x2={imageX < poleX ? imageX - 40 : 20}
                    y2={imageX < poleX ? imageTopY + 20 : axisY + 80}
                    stroke="#fbbf24"
                    strokeWidth="1.6"
                  />
                  {/* If virtual image (v > 0), trace dashed backward extension */}
                  {vSigned > 0 && (
                    <line
                      x1={poleX}
                      y1={objectTopY}
                      x2={imageX}
                      y2={imageTopY}
                      stroke="#fbbf24"
                      strokeWidth="1.4"
                      strokeDasharray="4,3"
                    />
                  )}
                </>
              ) : (
                <>
                  {/* Convex: reflects diverging away from virtual focus */}
                  <line
                    x1={poleX}
                    y1={objectTopY}
                    x2={poleX - 120}
                    y2={objectTopY - 70}
                    stroke="#fbbf24"
                    strokeWidth="1.6"
                  />
                  {/* Dashed virtual line to focus behind mirror */}
                  <line
                    x1={poleX}
                    y1={objectTopY}
                    x2={focusX}
                    y2={axisY}
                    stroke="#fbbf24"
                    strokeWidth="1.4"
                    strokeDasharray="4,3"
                  />
                </>
              )}

              {/* Ray 2 (Aiming at Pole P) -> Reflects symmetrically */}
              <line
                x1={objectX}
                y1={objectTopY}
                x2={poleX}
                y2={axisY}
                stroke="#c084fc"
                strokeWidth="1.6"
              />
              <line
                x1={poleX}
                y1={axisY}
                x2={vSigned < 0 ? imageX - 30 : poleX - 100}
                y2={vSigned < 0 ? imageTopY - 20 : axisY + 100 * (objectHeight / objectDist)}
                stroke="#c084fc"
                strokeWidth="1.6"
              />
              {/* Virtual extension behind mirror for Ray 2 */}
              {vSigned > 0 && (
                <line
                  x1={poleX}
                  y1={axisY}
                  x2={imageX}
                  y2={imageTopY}
                  stroke="#c084fc"
                  strokeWidth="1.4"
                  strokeDasharray="4,3"
                />
              )}
            </g>
          )}

          {/* IMAGE ARROW (Coral for real, Amber for virtual) */}
          {!isAtFocus && Math.abs(imageX - poleX) < 300 && (
            <g>
              <line
                x1={imageX}
                y1={axisY}
                x2={imageX}
                y2={imageTopY}
                stroke={vSigned < 0 ? '#f43f5e' : '#fbbf24'}
                strokeWidth="3"
                strokeDasharray={vSigned > 0 ? '4,3' : 'none'}
              />
              <polygon
                points={
                  magnification < 0
                    ? `${imageX},${imageTopY} ${imageX - 4},${imageTopY - 7} ${imageX + 4},${imageTopY - 7}`
                    : `${imageX},${imageTopY} ${imageX - 4},${imageTopY + 7} ${imageX + 4},${imageTopY + 7}`
                }
                fill={vSigned < 0 ? '#f43f5e' : '#fbbf24'}
              />
              <text
                x={imageX}
                y={magnification < 0 ? imageTopY + 15 : imageTopY - 8}
                fill={vSigned < 0 ? '#f43f5e' : '#fbbf24'}
                fontSize="10"
                fontWeight="bold"
                fontFamily="monospace"
                textAnchor="middle"
              >
                Image (v = {vSigned > 0 ? `+${vSigned.toFixed(1)}` : vSigned.toFixed(1)})
              </text>
            </g>
          )}

          {/* Banner if Object is at Focus */}
          {isAtFocus && (
            <text x={width / 2} y={50} fill="#fbbf24" fontSize="13" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
              Reflected rays are parallel! Image is formed at infinity (±∞).
            </text>
          )}
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-slate-900/90 border-t border-white/5 text-[11px] font-mono">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-sky-400">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" /> Object
            </span>
            <span className="flex items-center gap-1.5 text-rose-400">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" /> Real Image
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Virtual Image
            </span>
          </div>
          <span className="text-slate-400">Cartesian origin at Pole P (0, 0)</span>
        </div>
      </div>

      {/* Interactive Sliders & Live Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Controls */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" /> Mirror & Object Parameters
            </span>
            {/* Mirror Type Switcher */}
            <div className="flex items-center p-0.5 rounded-lg bg-black/40 border border-white/10">
              <button
                onClick={() => setMirrorType('concave')}
                className={`px-2.5 py-1 rounded text-xs font-mono transition cursor-pointer ${
                  mirrorType === 'concave' ? 'bg-amber-500 text-black font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Concave
              </button>
              <button
                onClick={() => setMirrorType('convex')}
                className={`px-2.5 py-1 rounded text-xs font-mono transition cursor-pointer ${
                  mirrorType === 'convex' ? 'bg-amber-500 text-black font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Convex
              </button>
            </div>
          </div>

          {/* Object Distance Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Object Distance (|u|):</span>
              <span className="text-sky-400 font-bold">{objectDist} cm</span>
            </div>
            <input
              type="range"
              min="20"
              max="240"
              step="2"
              value={objectDist}
              onChange={(e) => setObjectDist(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Focal Length Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Focal Length Magnitude (|f|):</span>
              <span className="text-amber-400 font-bold">{focalLengthAbs} cm</span>
            </div>
            <input
              type="range"
              min="30"
              max="100"
              step="5"
              value={focalLengthAbs}
              onChange={(e) => setFocalLengthAbs(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Object Height Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Object Height (h_o):</span>
              <span className="text-slate-200 font-bold">{objectHeight} mm</span>
            </div>
            <input
              type="range"
              min="15"
              max="60"
              step="1"
              value={objectHeight}
              onChange={(e) => setObjectHeight(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Live Mathematical Telemetry */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-3 font-mono text-xs">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider block">
            Live Optical Telemetry
          </span>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Object Coord (u):</span>
              <span className="text-sky-400 font-bold text-sm">{uSigned.toFixed(1)} cm</span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Focal Coord (f):</span>
              <span className="text-amber-400 font-bold text-sm">
                {fSigned > 0 ? `+${fSigned}` : fSigned} cm
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Image Coord (v):</span>
              <span className="text-rose-400 font-bold text-sm">
                {isAtFocus ? '±∞' : (vSigned > 0 ? `+${vSigned.toFixed(1)}` : vSigned.toFixed(1))} cm
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Magnification (m):</span>
              <span className="text-emerald-400 font-bold text-sm">
                {isAtFocus ? 'Undefined' : magnification.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Qualitative Nature Banner */}
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-1 text-slate-300">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
              Image Classification
            </span>
            <div className="text-white font-bold text-xs sm:text-sm">{imageType}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
