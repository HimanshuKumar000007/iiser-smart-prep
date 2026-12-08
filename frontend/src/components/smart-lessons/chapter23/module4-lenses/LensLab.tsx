import React, { useState, useMemo } from 'react';
import { RotateCcw, Sliders, Sparkles, Layers, Eye } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export const LensLab: React.FC = () => {
  const [lensType, setLensType] = useState<'convex' | 'concave' | 'combination'>('convex');
  const [focalLengthAbs, setFocalLengthAbs] = useState<number>(60); // px scale
  const [f2Abs, setF2Abs] = useState<number>(100); // for combination (px scale)
  const [objectDist, setObjectDist] = useState<number>(120); // positive magnitude u
  const [objectHeight, setObjectHeight] = useState<number>(40);
  const [surroundingIndex, setSurroundingIndex] = useState<number>(1.0); // Medium index (air = 1.0)
  const [lensMaterialIndex, setLensMaterialIndex] = useState<number>(1.5); // Glass index = 1.5

  // Lens behavior inversion if surrounding medium is denser than lens!
  const mediumFactor = (lensMaterialIndex / surroundingIndex - 1) / (1.5 / 1.0 - 1);
  const effectiveF1 = (lensType === 'concave' ? -focalLengthAbs : focalLengthAbs) / (mediumFactor || 1);

  // Equivalent focal length for combination: 1/F = 1/f1 + 1/f2
  const fSigned = useMemo(() => {
    if (lensType !== 'combination') return effectiveF1;
    const invF = 1 / effectiveF1 + 1 / -f2Abs; // lens 1 (convex) + lens 2 (concave)
    return Math.abs(invF) < 1e-5 ? Infinity : 1 / invF;
  }, [lensType, effectiveF1, f2Abs]);

  const uSigned = -objectDist;

  // Thin lens formula: 1/v - 1/u = 1/f => 1/v = 1/f + 1/u => v = (f * u) / (u + f)
  const { vSigned, magnification, imageType, isAtFocus } = useMemo(() => {
    const sum = uSigned + fSigned;
    if (Math.abs(sum) < 1.0) {
      return {
        vSigned: Infinity,
        magnification: Infinity,
        imageType: 'At Infinity (Parallel emergent rays)',
        isAtFocus: true,
      };
    }
    const v = (fSigned * uSigned) / sum;
    const m = v / uSigned; // Note: +v/u for lens!
    const isReal = v > 0;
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
  const powerDioptres = fSigned !== Infinity ? (100 / fSigned).toFixed(2) : '0.00';

  // SVG Geometry
  const width = 640;
  const height = 300;
  const opticalCenterX = 320;
  const axisY = 150;

  const objectX = opticalCenterX + uSigned; // uSigned is negative
  const objectTopY = axisY - objectHeight;

  const focus1X = opticalCenterX - Math.abs(fSigned); // front focus
  const focus2X = opticalCenterX + Math.abs(fSigned); // back focus

  const imageX = isAtFocus ? 0 : opticalCenterX + vSigned;
  const imageTopY = isAtFocus ? axisY : axisY - imageHeight;

  // Presets
  const applyPreset = (preset: 'beyond2F' | 'at2F' | 'between2FF' | 'insideF' | 'concave' | 'liquidInversion') => {
    setSurroundingIndex(1.0);
    setLensMaterialIndex(1.5);
    setFocalLengthAbs(60);
    setObjectHeight(40);
    switch (preset) {
      case 'beyond2F':
        setLensType('convex');
        setObjectDist(150);
        break;
      case 'at2F':
        setLensType('convex');
        setObjectDist(120);
        break;
      case 'between2FF':
        setLensType('convex');
        setObjectDist(90);
        break;
      case 'insideF':
        setLensType('convex');
        setObjectDist(35);
        break;
      case 'concave':
        setLensType('concave');
        setObjectDist(100);
        break;
      case 'liquidInversion':
        setLensType('convex');
        setObjectDist(100);
        setSurroundingIndex(1.65); // denser liquid!
        setLensMaterialIndex(1.50);
        break;
    }
  };

  return (
    <div className="rounded-2xl border border-purple-500/30 bg-[#080C1F] p-4 sm:p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Laboratory • Simulation 23.04</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Thin Lens Ray-Tracing & Optical Power Engine
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Real-time conjugate ray tracing, Lens Maker’s medium dependency, dioptric power, and lens combinations.
          </p>
        </div>

        <button
          onClick={() => applyPreset('beyond2F')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 font-mono transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-slate-400 mr-1 flex items-center gap-1">
          <Eye className="w-3.5 h-3.5 text-purple-400" /> Presets:
        </span>
        <button
          onClick={() => applyPreset('beyond2F')}
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-white hover:border-purple-500/50 transition cursor-pointer"
        >
          Convex (Beyond 2F)
        </button>
        <button
          onClick={() => applyPreset('at2F')}
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-white hover:border-purple-500/50 transition cursor-pointer"
        >
          Convex (At 2F, m = -1)
        </button>
        <button
          onClick={() => applyPreset('between2FF')}
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-white hover:border-purple-500/50 transition cursor-pointer"
        >
          Convex (Between 2F & F)
        </button>
        <button
          onClick={() => applyPreset('insideF')}
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-white hover:border-purple-500/50 transition cursor-pointer"
        >
          Convex (Magnifier: Inside F)
        </button>
        <button
          onClick={() => applyPreset('concave')}
          className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-white hover:border-purple-500/50 transition cursor-pointer"
        >
          Concave (Diverging)
        </button>
        <button
          onClick={() => applyPreset('liquidInversion')}
          className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/50 text-[11px] text-amber-300 hover:bg-amber-500/30 transition cursor-pointer font-bold"
        >
          Submerged Inversion (n_med &gt; n_lens)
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
            <linearGradient id="lensGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#818cf8" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.3" />
            </linearGradient>
            <marker id="cyanMarker" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#38bdf8" />
            </marker>
            <marker id="purpleMarker" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#c084fc" />
            </marker>
          </defs>

          {/* Submerged Medium Tint if liquid mode */}
          {surroundingIndex > 1.05 && (
            <rect x="0" y="0" width={width} height={height} fill="#0284c7" fillOpacity="0.08" />
          )}

          {/* Principal Axis */}
          <line x1="0" y1={axisY} x2={width} y2={axisY} stroke="#334155" strokeWidth="1.5" />

          {/* LENS SHAPE */}
          {fSigned > 0 ? (
            // Converging (Biconvex outline)
            <g>
              <path
                d={`M ${opticalCenterX} 30 Q ${opticalCenterX + 16} ${axisY} ${opticalCenterX} 270 Q ${opticalCenterX - 16} ${axisY} ${opticalCenterX} 30`}
                fill="url(#lensGrad)"
                stroke="#818cf8"
                strokeWidth="2"
              />
              <line x1={opticalCenterX} y1="20" x2={opticalCenterX} y2="280" stroke="#818cf8" strokeWidth="1" strokeDasharray="2,2" />
            </g>
          ) : (
            // Diverging (Biconcave outline)
            <g>
              <path
                d={`M ${opticalCenterX - 12} 30 L ${opticalCenterX + 12} 30 Q ${opticalCenterX + 4} ${axisY} ${opticalCenterX + 12} 270 L ${opticalCenterX - 12} 270 Q ${opticalCenterX - 4} ${axisY} ${opticalCenterX - 12} 30`}
                fill="url(#lensGrad)"
                stroke="#c084fc"
                strokeWidth="2"
              />
              <line x1={opticalCenterX} y1="20" x2={opticalCenterX} y2="280" stroke="#c084fc" strokeWidth="1" strokeDasharray="2,2" />
            </g>
          )}

          {/* Optical Center O */}
          <circle cx={opticalCenterX} cy={axisY} r="3.5" fill="#f8fafc" />
          <text x={opticalCenterX + 6} y={axisY + 16} fill="#f8fafc" fontSize="11" fontWeight="bold" fontFamily="monospace">
            O
          </text>

          {/* Foci F1 and F2 */}
          <circle cx={focus1X} cy={axisY} r="3.5" fill="#fbbf24" />
          <text x={focus1X} y={axisY + 16} fill="#fbbf24" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            F₁
          </text>

          <circle cx={focus2X} cy={axisY} r="3.5" fill="#fbbf24" />
          <text x={focus2X} y={axisY + 16} fill="#fbbf24" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            F₂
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

          {/* PRINCIPAL RAYS */}
          {!isAtFocus && (
            <g>
              {/* Ray 1: Parallel to axis -> Refracts through Focus */}
              <line x1={objectX} y1={objectTopY} x2={opticalCenterX} y2={objectTopY} stroke="#38bdf8" strokeWidth="1.6" />
              {fSigned > 0 ? (
                // Converging lens
                <>
                  <line
                    x1={opticalCenterX}
                    y1={objectTopY}
                    x2={vSigned > 0 ? imageX + 30 : width}
                    y2={vSigned > 0 ? imageTopY + 15 : axisY + 120}
                    stroke="#c084fc"
                    strokeWidth="1.6"
                    markerEnd="url(#purpleMarker)"
                  />
                  {vSigned < 0 && (
                    <line
                      x1={opticalCenterX}
                      y1={objectTopY}
                      x2={imageX}
                      y2={imageTopY}
                      stroke="#c084fc"
                      strokeWidth="1.4"
                      strokeDasharray="4,3"
                    />
                  )}
                </>
              ) : (
                // Diverging lens
                <>
                  <line
                    x1={opticalCenterX}
                    y1={objectTopY}
                    x2={width}
                    y2={objectTopY - (opticalCenterX / Math.abs(fSigned)) * 40}
                    stroke="#c084fc"
                    strokeWidth="1.6"
                  />
                  <line
                    x1={opticalCenterX}
                    y1={objectTopY}
                    x2={focus1X}
                    y2={axisY}
                    stroke="#c084fc"
                    strokeWidth="1.4"
                    strokeDasharray="4,3"
                  />
                </>
              )}

              {/* Ray 2: Passing straight through Optical Center O */}
              <line
                x1={objectX}
                y1={objectTopY}
                x2={opticalCenterX}
                y2={axisY}
                stroke="#34d399"
                strokeWidth="1.6"
              />
              <line
                x1={opticalCenterX}
                y1={axisY}
                x2={vSigned > 0 ? imageX + 25 : width - 50}
                y2={vSigned > 0 ? imageTopY - 15 : axisY + (width - 50 - opticalCenterX) * (objectHeight / objectDist)}
                stroke="#34d399"
                strokeWidth="1.6"
              />
              {vSigned < 0 && (
                <line
                  x1={opticalCenterX}
                  y1={axisY}
                  x2={imageX}
                  y2={imageTopY}
                  stroke="#34d399"
                  strokeWidth="1.4"
                  strokeDasharray="4,3"
                />
              )}
            </g>
          )}

          {/* IMAGE ARROW */}
          {!isAtFocus && Math.abs(imageX - opticalCenterX) < 300 && (
            <g>
              <line
                x1={imageX}
                y1={axisY}
                x2={imageX}
                y2={imageTopY}
                stroke={vSigned > 0 ? '#f43f5e' : '#fbbf24'}
                strokeWidth="3"
                strokeDasharray={vSigned < 0 ? '4,3' : 'none'}
              />
              <polygon
                points={
                  magnification < 0
                    ? `${imageX},${imageTopY} ${imageX - 4},${imageTopY - 7} ${imageX + 4},${imageTopY - 7}`
                    : `${imageX},${imageTopY} ${imageX - 4},${imageTopY + 7} ${imageX + 4},${imageTopY + 7}`
                }
                fill={vSigned > 0 ? '#f43f5e' : '#fbbf24'}
              />
              <text
                x={imageX}
                y={magnification < 0 ? imageTopY + 15 : imageTopY - 8}
                fill={vSigned > 0 ? '#f43f5e' : '#fbbf24'}
                fontSize="10"
                fontWeight="bold"
                fontFamily="monospace"
                textAnchor="middle"
              >
                Image (v = {vSigned > 0 ? `+${vSigned.toFixed(1)}` : vSigned.toFixed(1)})
              </text>
            </g>
          )}

          {isAtFocus && (
            <text x={width / 2} y={50} fill="#fbbf24" fontSize="13" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
              Refracted rays are parallel! Image is formed at infinity (±∞).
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
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" /> Real Image (v &gt; 0)
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Virtual Image (v &lt; 0)
            </span>
          </div>
          <span className="text-slate-400 font-mono">Thin Lens: 1/v - 1/u = 1/f</span>
        </div>
      </div>

      {/* Sliders and Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sliders */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" /> Lens Controls
            </span>
            <div className="flex items-center p-0.5 rounded-lg bg-black/40 border border-white/10 text-xs font-mono">
              <button
                onClick={() => setLensType('convex')}
                className={`px-2 py-0.5 rounded transition cursor-pointer ${
                  lensType === 'convex' ? 'bg-purple-500 text-white font-bold' : 'text-slate-400'
                }`}
              >
                Convex
              </button>
              <button
                onClick={() => setLensType('concave')}
                className={`px-2 py-0.5 rounded transition cursor-pointer ${
                  lensType === 'concave' ? 'bg-purple-500 text-white font-bold' : 'text-slate-400'
                }`}
              >
                Concave
              </button>
              <button
                onClick={() => setLensType('combination')}
                className={`px-2 py-0.5 rounded transition cursor-pointer ${
                  lensType === 'combination' ? 'bg-purple-500 text-white font-bold' : 'text-slate-400'
                }`}
              >
                Double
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
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>

          {/* Focal Length Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Base Focal Length (|f₁|):</span>
              <span className="text-amber-400 font-bold">{focalLengthAbs} cm</span>
            </div>
            <input
              type="range"
              min="30"
              max="120"
              step="5"
              value={focalLengthAbs}
              onChange={(e) => setFocalLengthAbs(Number(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>

          {/* Surrounding Medium Index */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Surrounding Medium (n_m):</span>
              <span className="text-cyan-400 font-bold">{surroundingIndex.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="1.8"
              step="0.05"
              value={surroundingIndex}
              onChange={(e) => setSurroundingIndex(Number(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Live Mathematical Telemetry */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-3 font-mono text-xs">
          <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
            Analytical Output & Conjugate Foci
          </span>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Object Coord (u):</span>
              <span className="text-sky-400 font-bold text-sm">{uSigned.toFixed(1)} cm</span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Effective Focal (f):</span>
              <span className="text-amber-400 font-bold text-sm">
                {fSigned > 0 ? `+${fSigned.toFixed(1)}` : fSigned.toFixed(1)} cm
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Image Coord (v):</span>
              <span className="text-rose-400 font-bold text-sm">
                {isAtFocus ? '±∞' : (vSigned > 0 ? `+${vSigned.toFixed(1)}` : vSigned.toFixed(1))} cm
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Optical Power (P):</span>
              <span className="text-purple-400 font-bold text-sm">
                {fSigned > 0 ? `+${powerDioptres} D` : `${powerDioptres} D`}
              </span>
            </div>
          </div>

          {/* Qualitative classification */}
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-1 text-slate-300">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
              Image Classification & Magnification
            </span>
            <div className="text-white font-bold text-xs sm:text-sm">
              {imageType} (m = {isAtFocus ? 'Undefined' : magnification.toFixed(2)})
            </div>
            {surroundingIndex > lensMaterialIndex && (
              <div className="text-amber-300 font-bold text-[11px] pt-1">
                ⚠️ Inversion Alert: Lens behaves with inverted sign because n_medium &gt; n_lens!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
