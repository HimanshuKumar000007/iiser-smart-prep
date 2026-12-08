import React, { useState, useMemo } from 'react';
import { RotateCcw, Sliders, Sparkles, Layers, Eye } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export const OpticalInstrumentsLab: React.FC = () => {
  const [instrumentType, setInstrumentType] = useState<'magnifier' | 'microscope' | 'telescope'>('microscope');
  const [viewingMode, setViewingMode] = useState<'nearPoint' | 'infinity'>('infinity');
  const [fo, setFo] = useState<number>(20); // objective focal length (mm / lab px scale)
  const [fe, setFe] = useState<number>(40); // eyepiece focal length
  const [tubeL, setTubeL] = useState<number>(140); // optical tube length
  const D = 250; // Near point = 25 cm = 250 mm

  // Instrument mathematical calculations
  const { magnification, tubeLength, natureStr } = useMemo(() => {
    if (instrumentType === 'magnifier') {
      const M = viewingMode === 'nearPoint' ? 1 + D / fe : D / fe;
      return {
        magnification: M,
        tubeLength: fe,
        natureStr: 'Virtual, Erect, Magnified (Single Stage)',
      };
    }

    if (instrumentType === 'microscope') {
      // Compound microscope: M_o = L / fo, M_e = D / fe (normal) or 1 + D/fe (near point)
      const mo = tubeL / fo;
      const me = viewingMode === 'nearPoint' ? 1 + D / fe : D / fe;
      const totalM = mo * me;
      const L_real = tubeL + fo + fe;
      return {
        magnification: totalM,
        tubeLength: L_real,
        natureStr: 'Virtual, Inverted with respect to object, Highly Magnified',
      };
    }

    // Telescope: |M| = fo / fe (infinity) or (fo/fe)*(1 + fe/D) (near point)
    const M_inf = fo / fe;
    const M = viewingMode === 'nearPoint' ? M_inf * (1 + fe / D) : M_inf;
    const L_tele = viewingMode === 'nearPoint' ? fo + (fe * D) / (fe + D) : fo + fe;
    return {
      magnification: M,
      tubeLength: L_tele,
      natureStr: 'Virtual, Inverted, Angularly Magnified',
    };
  }, [instrumentType, viewingMode, fo, fe, tubeL]);

  // SVG Geometry Settings
  const width = 640;
  const height = 300;
  const axisY = 150;

  return (
    <div className="rounded-2xl border border-orange-500/30 bg-[#080C1F] p-4 sm:p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Laboratory • Simulation 23.06</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Optical Instruments Simulation Engine
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Compare simple magnifiers, compound microscopes, and astronomical telescopes in relaxed vs. near-point viewing modes.
          </p>
        </div>

        <button
          onClick={() => {
            setInstrumentType('microscope');
            setViewingMode('infinity');
            setFo(20);
            setFe(40);
            setTubeL(140);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 font-mono transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Instrument Mode Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400 mr-1 flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-orange-400" /> Instrument:
          </span>
          <button
            onClick={() => {
              setInstrumentType('magnifier');
              setFe(50);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
              instrumentType === 'magnifier'
                ? 'bg-orange-500 text-black font-bold shadow-md shadow-orange-950/50'
                : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Simple Magnifier
          </button>
          <button
            onClick={() => {
              setInstrumentType('microscope');
              setFo(20);
              setFe(40);
              setTubeL(140);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
              instrumentType === 'microscope'
                ? 'bg-orange-500 text-black font-bold shadow-md shadow-orange-950/50'
                : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Compound Microscope
          </button>
          <button
            onClick={() => {
              setInstrumentType('telescope');
              setFo(120);
              setFe(30);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
              instrumentType === 'telescope'
                ? 'bg-orange-500 text-black font-bold shadow-md shadow-orange-950/50'
                : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Astronomical Telescope
          </button>
        </div>

        {/* Viewing Mode (Relaxed vs Near Point) */}
        <div className="flex items-center p-1 rounded-xl bg-black/40 border border-white/10 text-xs font-mono">
          <button
            onClick={() => setViewingMode('infinity')}
            className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
              viewingMode === 'infinity' ? 'bg-amber-500 text-black font-bold' : 'text-slate-400'
            }`}
          >
            Normal Adjustment (∞)
          </button>
          <button
            onClick={() => setViewingMode('nearPoint')}
            className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
              viewingMode === 'nearPoint' ? 'bg-amber-500 text-black font-bold' : 'text-slate-400'
            }`}
          >
            Near Point (D = 25 cm)
          </button>
        </div>
      </div>

      {/* SVG Instrument Visualizer */}
      <div className="relative rounded-xl border border-white/10 bg-slate-950 overflow-hidden shadow-inner">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none"
          style={{ maxHeight: '360px' }}
        >
          <defs>
            <linearGradient id="lensGlass" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#f97316" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.3" />
            </linearGradient>
            <marker id="orangeMarker" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#f97316" />
            </marker>
          </defs>

          {/* Optical Axis */}
          <line x1="0" y1={axisY} x2={width} y2={axisY} stroke="#334155" strokeWidth="1.5" />

          {/* MICROSCOPE RENDERING */}
          {instrumentType === 'microscope' && (
            <>
              {/* Objective Lens (Small aperture, focal length fo) */}
              <g>
                <path
                  d={`M 180 70 Q 192 ${axisY} 180 230 Q 168 ${axisY} 180 70`}
                  fill="url(#lensGlass)"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                <text x="180" y="55" fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Objective Lens (f_o)
                </text>
              </g>

              {/* Eyepiece Lens (Larger aperture, focal length fe) */}
              <g>
                <path
                  d={`M 460 40 Q 476 ${axisY} 460 260 Q 444 ${axisY} 460 40`}
                  fill="url(#lensGlass)"
                  stroke="#f97316"
                  strokeWidth="2.5"
                />
                <text x="460" y="28" fill="#f97316" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Eyepiece Lens (f_e)
                </text>
              </g>

              {/* Tiny Object in front of objective (Cyan) */}
              <g>
                <line x1="140" y1={axisY} x2="140" y2="135" stroke="#38bdf8" strokeWidth="2.5" />
                <polygon points="140,135 137,140 143,140" fill="#38bdf8" />
                <text x="140" y="128" fill="#38bdf8" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Object (AB)
                </text>
              </g>

              {/* Intermediate Inverted Real Image A'B' (Coral) */}
              <g>
                <line x1="380" y1={axisY} x2="380" y2="185" stroke="#f43f5e" strokeWidth="2.5" />
                <polygon points="380,185 377,180 383,180" fill="#f43f5e" />
                <text x="380" y="200" fill="#f43f5e" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Real Intermediate A'B'
                </text>
              </g>

              {/* Final Enlarged Virtual Image A''B'' (Amber Dashed) */}
              <g>
                <line x1="110" y1={axisY} x2="110" y2="250" stroke="#fbbf24" strokeWidth="3" strokeDasharray="4,3" />
                <polygon points="110,250 106,243 114,243" fill="#fbbf24" />
                <text x="110" y="265" fill="#fbbf24" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Final Virtual Image (A''B'')
                </text>
              </g>

              {/* Principal Rays */}
              <polyline points="140,135 180,135 380,185 460,205 530,220" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
              <polyline points="140,135 180,150 380,185 460,150 530,120" fill="none" stroke="#f97316" strokeWidth="1.5" />

              {/* Eye Observer at Eyepiece */}
              <g>
                <circle cx="540" cy={axisY} r="14" fill="#1e293b" stroke="#f97316" strokeWidth="1.5" />
                <circle cx="538" cy={axisY} r="6" fill="#f97316" />
                <text x="540" y={axisY + 30} fill="#f97316" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  Eye
                </text>
              </g>
            </>
          )}

          {/* TELESCOPE RENDERING */}
          {instrumentType === 'telescope' && (
            <>
              {/* Huge Objective Lens at Left */}
              <g>
                <path
                  d={`M 140 30 Q 160 ${axisY} 140 270 Q 120 ${axisY} 140 30`}
                  fill="url(#lensGlass)"
                  stroke="#38bdf8"
                  strokeWidth="3"
                />
                <text x="140" y="20" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Objective Lens (Large f_o &amp; Aperture)
                </text>
              </g>

              {/* Small Eyepiece Lens at Right */}
              <g>
                <path
                  d={`M 460 70 Q 472 ${axisY} 460 230 Q 448 ${axisY} 460 70`}
                  fill="url(#lensGlass)"
                  stroke="#f97316"
                  strokeWidth="2"
                />
                <text x="460" y="55" fill="#f97316" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Eyepiece (Small f_e)
                </text>
              </g>

              {/* Parallel Incoming Rays from Distant Star */}
              <line x1="20" y1="80" x2="140" y2="80" stroke="#38bdf8" strokeWidth="2" />
              <line x1="20" y1={axisY} x2="140" y2={axisY} stroke="#38bdf8" strokeWidth="2" />
              <line x1="20" y1="220" x2="140" y2="220" stroke="#38bdf8" strokeWidth="2" />
              <text x="40" y="70" fill="#38bdf8" fontSize="9" fontFamily="monospace">
                Parallel Rays from Distant Object
              </text>

              {/* Real Inverted Intermediate Image in Focal Plane */}
              <g>
                <line x1="360" y1={axisY} x2="360" y2="180" stroke="#f43f5e" strokeWidth="2.5" />
                <polygon points="360,180 357,175 363,175" fill="#f43f5e" />
                <text x="360" y="195" fill="#f43f5e" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Focal Plane Image
                </text>
              </g>

              {/* Convergence to Eyepiece */}
              <line x1="140" y1="80" x2="360" y2="180" stroke="#38bdf8" strokeWidth="1.5" />
              <line x1="140" y1="220" x2="360" y2="180" stroke="#38bdf8" strokeWidth="1.5" />
              <line x1="360" y1="180" x2="460" y2="200" stroke="#f97316" strokeWidth="1.5" />
              <line x1="460" y1="200" x2="520" y2="215" stroke="#f97316" strokeWidth="1.5" />

              {/* Eye Observer */}
              <g>
                <circle cx="530" cy={axisY} r="14" fill="#1e293b" stroke="#f97316" strokeWidth="1.5" />
                <circle cx="528" cy={axisY} r="6" fill="#f97316" />
                <text x="530" y={axisY + 30} fill="#f97316" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  Eye
                </text>
              </g>
            </>
          )}

          {/* SIMPLE MAGNIFIER RENDERING */}
          {instrumentType === 'magnifier' && (
            <>
              {/* Single Convex Lens */}
              <g>
                <path
                  d={`M 320 40 Q 338 ${axisY} 320 260 Q 302 ${axisY} 320 40`}
                  fill="url(#lensGlass)"
                  stroke="#f97316"
                  strokeWidth="3"
                />
                <text x="320" y="28" fill="#f97316" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Convex Magnifying Lens (f)
                </text>
              </g>

              {/* Small Object inside focus (Cyan) */}
              <g>
                <line x1="270" y1={axisY} x2="270" y2="120" stroke="#38bdf8" strokeWidth="2.5" />
                <polygon points="270,120 266,126 274,126" fill="#38bdf8" />
                <text x="270" y="112" fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Object (u ≤ f)
                </text>
              </g>

              {/* Magnified Virtual Erect Image (Amber) */}
              <g>
                <line x1="160" y1={axisY} x2="160" y2="60" stroke="#fbbf24" strokeWidth="3" strokeDasharray="4,3" />
                <polygon points="160,60 155,68 165,68" fill="#fbbf24" />
                <text x="160" y="50" fill="#fbbf24" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Enlarged Virtual Image (Erect)
                </text>
              </g>

              {/* Eye Observer at Right */}
              <g>
                <circle cx="420" cy={axisY} r="14" fill="#1e293b" stroke="#f97316" strokeWidth="1.5" />
                <circle cx="418" cy={axisY} r="6" fill="#f97316" />
                <text x="420" y={axisY + 30} fill="#f97316" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  Relaxed Eye
                </text>
              </g>
            </>
          )}
        </svg>

        {/* State Banner */}
        <div className="p-3 bg-slate-900/95 border-t border-white/5 flex flex-wrap items-center justify-between text-xs font-mono">
          <span className="text-slate-400">Image Characteristics:</span>
          <span className="text-orange-400 font-bold">{natureStr}</span>
          <span className="text-emerald-400 font-bold">
            Magnifying Power |M| = {magnification.toFixed(1)}×
          </span>
        </div>
      </div>

      {/* Sliders and Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sliders */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-4">
          <span className="text-xs font-mono font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" /> Optical Instrument Parameters
          </span>

          {instrumentType !== 'magnifier' && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">Objective Focal Length (f_o):</span>
                <span className="text-sky-400 font-bold">{fo} mm</span>
              </div>
              <input
                type="range"
                min={instrumentType === 'microscope' ? '10' : '80'}
                max={instrumentType === 'microscope' ? '40' : '200'}
                step="5"
                value={fo}
                onChange={(e) => setFo(Number(e.target.value))}
                className="w-full accent-orange-400 cursor-pointer"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Eyepiece Focal Length (f_e):</span>
              <span className="text-orange-400 font-bold">{fe} mm</span>
            </div>
            <input
              type="range"
              min="20"
              max="80"
              step="5"
              value={fe}
              onChange={(e) => setFe(Number(e.target.value))}
              className="w-full accent-orange-400 cursor-pointer"
            />
          </div>

          {instrumentType === 'microscope' && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">Optical Tube Length (L):</span>
                <span className="text-amber-400 font-bold">{tubeL} mm</span>
              </div>
              <input
                type="range"
                min="100"
                max="200"
                step="10"
                value={tubeL}
                onChange={(e) => setTubeL(Number(e.target.value))}
                className="w-full accent-orange-400 cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Live Mathematical Telemetry */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-3 font-mono text-xs">
          <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
            Magnifying Power &amp; Dimensions
          </span>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Magnifying Power (|M|):</span>
              <span className="text-emerald-400 font-bold text-base">
                {magnification.toFixed(1)}×
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Instrument Length:</span>
              <span className="text-white font-bold text-sm">{tubeLength.toFixed(0)} mm</span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Eyepiece Power:</span>
              <span className="text-orange-400 font-bold text-sm">
                {(1000 / fe).toFixed(1)} D
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-slate-400 text-[11px] block">Adjustment:</span>
              <span className="text-cyan-400 font-bold text-sm">
                {viewingMode === 'infinity' ? 'Normal (v=∞)' : 'Near Point (D)'}
              </span>
            </div>
          </div>

          {/* Theoretical Formula Banner */}
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
              Governing Optical Formula
            </span>
            <div className="text-slate-200 text-xs">
              {instrumentType === 'magnifier' && (
                <InlineMath math={viewingMode === 'infinity' ? 'M = \\frac{D}{f}' : 'M = 1 + \\frac{D}{f}'} />
              )}
              {instrumentType === 'microscope' && (
                <InlineMath math={viewingMode === 'infinity' ? '|M| \\approx \\frac{L}{f_o}\\frac{D}{f_e}' : '|M| \\approx \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)'} />
              )}
              {instrumentType === 'telescope' && (
                <InlineMath math={viewingMode === 'infinity' ? '|M| = \\frac{f_o}{f_e}, \\quad L = f_o + f_e' : '|M| = \\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)'} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
