import React, { useState, useMemo } from 'react';
import {
  Maximize2,
  Sliders,
  RotateCcw,
  Sparkles,
  Info,
  Layers,
  Zap,
  Eye,
  Glasses,
  Split,
  CircleDot,
  Triangle,
  Compass,
  ArrowRight
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type RayOpticsSimMode =
  | 'sim_a_concave_mirror'
  | 'sim_b_convex_mirror'
  | 'sim_c_mirror_image_cases'
  | 'sim_d_snell_refraction'
  | 'sim_e_glass_slab'
  | 'sim_f_apparent_depth'
  | 'sim_g_tir_critical_angle'
  | 'sim_h_optical_fibre'
  | 'sim_i_spherical_refraction'
  | 'sim_j_convex_lens_ray'
  | 'sim_k_concave_lens_ray'
  | 'sim_l_lens_maker'
  | 'sim_m_lenses_contact'
  | 'sim_n_prism_ray_tracer'
  | 'sim_o_minimum_deviation'
  | 'sim_p_prism_dispersion'
  | 'sim_q_simple_microscope'
  | 'sim_r_compound_microscope'
  | 'sim_s_astronomical_telescope'
  | 'sim_t_optical_instruments_comparison';

interface InteractiveRayOpticsVisualizerProps {
  initialMode?: RayOpticsSimMode;
  onModeChange?: (mode: RayOpticsSimMode) => void;
}

export const InteractiveRayOpticsVisualizer: React.FC<InteractiveRayOpticsVisualizerProps> = ({
  initialMode = 'sim_a_concave_mirror',
  onModeChange
}) => {
  const [activeSim, setActiveSim] = useState<RayOpticsSimMode>(initialMode);

  // Common interactive state
  // Mirror controls
  const [mirrorFocalMag, setMirrorFocalMag] = useState<number>(15); // |f| in cm
  const [mirrorObjDist, setMirrorObjDist] = useState<number>(30); // |u| in cm (u = -mirrorObjDist)
  const [mirrorObjHeight, setMirrorObjHeight] = useState<number>(4); // h_o in cm
  const [mirrorCaseIndex, setMirrorCaseIndex] = useState<number>(2); // 0: Inf, 1: Beyond C, 2: At C, 3: C-F, 4: At F, 5: F-P, 6: Convex

  // Refraction controls
  const [n1, setN1] = useState<number>(1.0);
  const [n2, setN2] = useState<number>(1.5);
  const [angleI, setAngleI] = useState<number>(30); // deg

  // Slab controls
  const [slabThickness, setSlabThickness] = useState<number>(6.0); // cm
  const [slabIndex, setSlabIndex] = useState<number>(1.5);
  const [slabAngleI, setSlabAngleI] = useState<number>(45); // deg

  // Apparent depth controls
  const [realDepth, setRealDepth] = useState<number>(12.0); // cm
  const [liquidIndex, setLiquidIndex] = useState<number>(1.33);

  // Optical fibre controls
  const [fibreCoreIndex, setFibreCoreIndex] = useState<number>(1.50);
  const [fibreCladIndex, setFibreCladIndex] = useState<number>(1.48);

  // Spherical surface controls
  const [surfR, setSurfR] = useState<number>(20.0); // cm
  const [surfN1, setSurfN1] = useState<number>(1.0);
  const [surfN2, setSurfN2] = useState<number>(1.5);
  const [surfObjDist, setSurfObjDist] = useState<number>(60.0); // cm (u = -surfObjDist)

  // Lens controls
  const [lensFocalMag, setLensFocalMag] = useState<number>(20); // |f| in cm
  const [lensObjDist, setLensObjDist] = useState<number>(30); // |u| in cm (u = -lensObjDist)
  const [lensObjHeight, setLensObjHeight] = useState<number>(4); // h_o in cm

  // Lens maker controls
  const [lmIndex, setLmIndex] = useState<number>(1.50);
  const [lmR1, setLmR1] = useState<number>(20.0); // cm
  const [lmR2, setLmR2] = useState<number>(-20.0); // cm
  const [lmMedIndex, setLmMedIndex] = useState<number>(1.0);

  // Lenses in contact controls
  const [power1, setPower1] = useState<number>(5.0); // D
  const [power2, setPower2] = useState<number>(-2.0); // D

  // Prism controls
  const [prismApexA, setPrismApexA] = useState<number>(60.0); // deg
  const [prismRelN, setPrismRelN] = useState<number>(1.50);
  const [prismAngleI, setPrismAngleI] = useState<number>(48.6); // deg

  // Instrument controls
  const [microFocal, setMicroFocal] = useState<number>(5.0); // cm
  const [nearPointD, setNearPointD] = useState<number>(25.0); // cm
  const [compObjFocal, setCompObjFocal] = useState<number>(1.0); // cm
  const [compEyeFocal, setCompEyeFocal] = useState<number>(2.5); // cm
  const [compTubeLen, setCompTubeLen] = useState<number>(16.0); // cm
  const [teleObjFocal, setTeleObjFocal] = useState<number>(100.0); // cm
  const [teleEyeFocal, setTeleEyeFocal] = useState<number>(5.0); // cm
  const [isNearPointMode, setIsNearPointMode] = useState<boolean>(false);

  const handleSimSelect = (mode: RayOpticsSimMode) => {
    setActiveSim(mode);
    if (onModeChange) onModeChange(mode);
  };

  return (
    <div className="bg-[#080C1F] border border-amber-500/30 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-6 text-slate-200">
      {/* Visualizer Studio Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30 font-mono">
              INTERACTIVE OPTICS LAB
            </span>
            <span className="text-xs text-slate-400 font-mono">20 Real-Time Simulators</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🔬 Ray Optics & Optical Instruments Studio</span>
          </h3>
        </div>

        {/* Quick Simulation Mode Dropdown / Selector */}
        <div className="flex items-center gap-2">
          <select
            value={activeSim}
            onChange={(e) => handleSimSelect(e.target.value as RayOpticsSimMode)}
            className="bg-slate-900 border border-slate-700 text-amber-300 text-xs rounded-xl px-3 py-2 font-mono focus:outline-none focus:border-amber-400 transition"
          >
            <optgroup label="Module 01: Spherical Mirrors">
              <option value="sim_a_concave_mirror">Sim A: Concave Mirror Ray Tracer</option>
              <option value="sim_b_convex_mirror">Sim B: Convex Mirror Virtual Image</option>
              <option value="sim_c_mirror_image_cases">Sim C: 6 Mirror Image Formation Cases</option>
            </optgroup>
            <optgroup label="Module 02: Refraction & Slabs">
              <option value="sim_d_snell_refraction">Sim D: Snell's Law Refraction</option>
              <option value="sim_e_glass_slab">Sim E: Parallel Slab Lateral Shift</option>
              <option value="sim_f_apparent_depth">Sim F: Apparent Depth & Shift</option>
            </optgroup>
            <optgroup label="Module 03: Total Internal Reflection">
              <option value="sim_g_tir_critical_angle">Sim G: Critical Angle & TIR Threshold</option>
              <option value="sim_h_optical_fibre">Sim H: Optical Fibre & Acceptance Cone</option>
            </optgroup>
            <optgroup label="Module 04: Spherical Surfaces & Lenses">
              <option value="sim_i_spherical_refraction">Sim I: Single Spherical Surface Refraction</option>
              <option value="sim_j_convex_lens_ray">Sim J: Convex Lens Full Ray Tracer</option>
              <option value="sim_k_concave_lens_ray">Sim K: Concave Lens Virtual Ray Tracer</option>
              <option value="sim_l_lens_maker">Sim L: Lens Maker's Formula Calculator</option>
              <option value="sim_m_lenses_contact">Sim M: Thin Lenses in Contact</option>
            </optgroup>
            <optgroup label="Module 05: Prisms & Dispersion">
              <option value="sim_n_prism_ray_tracer">Sim N: Prism Ray Tracer & Deviation</option>
              <option value="sim_o_minimum_deviation">Sim O: Minimum Deviation Curve delta(i)</option>
              <option value="sim_p_prism_dispersion">Sim P: White Light Spectral Dispersion</option>
            </optgroup>
            <optgroup label="Module 06: Optical Instruments">
              <option value="sim_q_simple_microscope">Sim Q: Simple Microscope Loupe</option>
              <option value="sim_r_compound_microscope">Sim R: Compound Microscope Two-Stage</option>
              <option value="sim_s_astronomical_telescope">Sim S: Astronomical Telescope Refractor</option>
              <option value="sim_t_optical_instruments_comparison">Sim T: 4-Way Instrument Comparison</option>
            </optgroup>
          </select>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* SIM A: CONCAVE MIRROR RAY TRACER */}
      {/* ------------------------------------------------------------- */}
      {activeSim === 'sim_a_concave_mirror' && (() => {
        const f = -mirrorFocalMag;
        const u = -mirrorObjDist;
        const ho = mirrorObjHeight;
        const denom = u - f;
        const isAtFocus = Math.abs(denom) < 0.1;
        const v = isAtFocus ? (u < f ? -9999 : 9999) : (f * u) / denom;
        const m = isAtFocus ? 9999 : -v / u;
        const hi = isAtFocus ? 9999 : m * ho;
        const isReal = v < 0;

        // SVG coordinate mapping: origin (pole) at (360, 160)
        const poleX = 360;
        const poleY = 160;
        const scale = 5.0; // px per cm

        const objX = poleX + u * scale;
        const objYTop = poleY - ho * scale;
        const focX = poleX + f * scale;
        const curX = poleX + 2 * f * scale;
        const imgX = isAtFocus ? -999 : poleX + v * scale;
        const imgYTop = isAtFocus ? -999 : poleY - hi * scale;

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Controls Column */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-4 h-4" /> Parameters
                </h4>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Object Distance |u|:</span>
                    <span className="font-mono text-cyan-300 font-bold">{mirrorObjDist} cm (u = {-mirrorObjDist} cm)</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="60"
                    step="1"
                    value={mirrorObjDist}
                    onChange={(e) => setMirrorObjDist(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Focal Length |f|:</span>
                    <span className="font-mono text-amber-300 font-bold">{mirrorFocalMag} cm (f = -{mirrorFocalMag} cm)</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="25"
                    step="1"
                    value={mirrorFocalMag}
                    onChange={(e) => setMirrorFocalMag(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Object Height h_o:</span>
                    <span className="font-mono text-emerald-300 font-bold">{mirrorObjHeight} cm</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="8"
                    step="0.5"
                    value={mirrorObjHeight}
                    onChange={(e) => setMirrorObjHeight(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                {/* Live Output Badges */}
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Image Distance v:</span>
                    <span className="text-amber-400 font-bold">{isAtFocus ? 'Infinity (Parallel)' : `${v.toFixed(2)} cm`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Magnification m:</span>
                    <span className="text-cyan-300 font-bold">{isAtFocus ? 'Undefined' : m.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Image Height h_i:</span>
                    <span className="text-emerald-300 font-bold">{isAtFocus ? 'Infinite' : `${hi.toFixed(2)} cm`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Nature:</span>
                    <span className={`font-bold ${isReal ? 'text-emerald-400' : 'text-purple-400'}`}>
                      {isAtFocus ? 'At Infinity' : isReal ? 'Real & Inverted' : 'Virtual & Erect'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Ray Diagram Canvas Column */}
              <div className="lg:col-span-2 bg-[#050816] border border-slate-800 rounded-xl p-3 flex flex-col justify-between overflow-hidden">
                <svg viewBox="0 0 540 320" className="w-full h-auto select-none">
                  <defs>
                    <marker id="arrowAmber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L6,3 L0,6 Z" fill="#f59e0b" />
                    </marker>
                    <marker id="arrowCyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L6,3 L0,6 Z" fill="#06b6d4" />
                    </marker>
                  </defs>

                  {/* Principal Axis */}
                  <line x1="20" y1={poleY} x2="520" y2={poleY} stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />

                  {/* Concave Mirror Arc */}
                  <path
                    d={`M ${poleX + 15} ${poleY - 110} A 300 300 0 0 0 ${poleX + 15} ${poleY + 110}`}
                    stroke="#94a3b8"
                    strokeWidth="4"
                    fill="none"
                  />
                  {/* Mirror back silvering lines */}
                  {[-90, -60, -30, 0, 30, 60, 90].map((yOff) => (
                    <line
                      key={yOff}
                      x1={poleX + 17}
                      y1={poleY + yOff}
                      x2={poleX + 27}
                      y2={poleY + yOff - 6}
                      stroke="#475569"
                      strokeWidth="1.5"
                    />
                  ))}

                  {/* Points on axis: Pole P, Focus F, Center C */}
                  <circle cx={poleX} cy={poleY} r="3" fill="#ffffff" />
                  <text x={poleX - 5} y={poleY + 18} fill="#94a3b8" fontSize="10" fontFamily="monospace">P</text>

                  <circle cx={focX} cy={poleY} r="3" fill="#f59e0b" />
                  <text x={focX - 5} y={poleY + 18} fill="#f59e0b" fontSize="10" fontFamily="monospace">F</text>

                  <circle cx={curX} cy={poleY} r="3" fill="#38bdf8" />
                  <text x={curX - 5} y={poleY + 18} fill="#38bdf8" fontSize="10" fontFamily="monospace">C</text>

                  {/* Object Arrow (Green) */}
                  <line x1={objX} y1={poleY} x2={objX} y2={objYTop} stroke="#10b981" strokeWidth="3" markerEnd="url(#arrowCyan)" />
                  <text x={objX - 10} y={objYTop - 6} fill="#10b981" fontSize="10" fontWeight="bold">Obj</text>

                  {/* Principal Ray 1: Parallel to axis -> Reflects through Focus F */}
                  <line x1={objX} y1={objYTop} x2={poleX} y2={objYTop} stroke="#f59e0b" strokeWidth="1.5" />
                  {isReal && !isAtFocus ? (
                    <line x1={poleX} y1={objYTop} x2={imgX - 40} y2={poleY - (objYTop - poleY)/(poleX - focX) * (imgX - 40 - focX)} stroke="#f59e0b" strokeWidth="1.5" />
                  ) : !isAtFocus ? (
                    <>
                      <line x1={poleX} y1={objYTop} x2={focX - 60} y2={poleY + (poleY - objYTop)/(poleX - focX) * 60} stroke="#f59e0b" strokeWidth="1.5" />
                      {/* Virtual extension */}
                      <line x1={poleX} y1={objYTop} x2={imgX} y2={imgYTop} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />
                    </>
                  ) : null}

                  {/* Principal Ray 2: Ray towards Pole P -> reflects symmetrically */}
                  <line x1={objX} y1={objYTop} x2={poleX} y2={poleY} stroke="#38bdf8" strokeWidth="1.5" />
                  {isReal && !isAtFocus ? (
                    <line x1={poleX} y1={poleY} x2={imgX - 30} y2={poleY + (poleY - objYTop) * (imgX - 30 - poleX)/(objX - poleX)} stroke="#38bdf8" strokeWidth="1.5" />
                  ) : !isAtFocus ? (
                    <>
                      <line x1={poleX} y1={poleY} x2={20} y2={poleY + (poleY - objYTop) * (20 - poleX)/(objX - poleX)} stroke="#38bdf8" strokeWidth="1.5" />
                      <line x1={poleX} y1={poleY} x2={imgX} y2={imgYTop} stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
                    </>
                  ) : null}

                  {/* Image Arrow (Amber if Real, Purple if Virtual) */}
                  {!isAtFocus && (
                    <line
                      x1={imgX}
                      y1={poleY}
                      x2={imgX}
                      y2={imgYTop}
                      stroke={isReal ? "#f59e0b" : "#c084fc"}
                      strokeWidth="2.5"
                      strokeDasharray={isReal ? undefined : "3 3"}
                      markerEnd="url(#arrowAmber)"
                    />
                  )}
                  {!isAtFocus && (
                    <text x={imgX - 8} y={isReal ? imgYTop + 14 : imgYTop - 6} fill={isReal ? "#f59e0b" : "#c084fc"} fontSize="10" fontWeight="bold">
                      Img ({isReal ? 'Real' : 'Virtual'})
                    </text>
                  )}
                </svg>

                <div className="text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2 rounded border border-slate-800 flex justify-between">
                  <span>Cartesian: f = {f} cm, u = {u} cm</span>
                  <span className="text-amber-300">Mirror Equation: 1/v = 1/f - 1/u</span>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ------------------------------------------------------------- */}
      {/* SIM B: CONVEX MIRROR RAY TRACER */}
      {/* ------------------------------------------------------------- */}
      {activeSim === 'sim_b_convex_mirror' && (() => {
        const f = mirrorFocalMag; // Positive for convex
        const u = -mirrorObjDist; // Negative for real object
        const ho = mirrorObjHeight;
        const v = (f * u) / (u - f);
        const m = -v / u;
        const hi = m * ho;

        const poleX = 220;
        const poleY = 160;
        const scale = 5.0;

        const objX = poleX + u * scale;
        const objYTop = poleY - ho * scale;
        const focX = poleX + f * scale;
        const curX = poleX + 2 * f * scale;
        const imgX = poleX + v * scale;
        const imgYTop = poleY - hi * scale;

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-4 h-4" /> Convex Mirror Controls
                </h4>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Object Distance |u|:</span>
                    <span className="font-mono text-cyan-300 font-bold">{mirrorObjDist} cm</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="60"
                    step="1"
                    value={mirrorObjDist}
                    onChange={(e) => setMirrorObjDist(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Focal Length +f:</span>
                    <span className="font-mono text-amber-300 font-bold">+{mirrorFocalMag} cm</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="30"
                    step="1"
                    value={mirrorFocalMag}
                    onChange={(e) => setMirrorFocalMag(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Image Coordinate v:</span>
                    <span className="text-emerald-400 font-bold">+{v.toFixed(2)} cm (Behind)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Magnification m:</span>
                    <span className="text-cyan-300 font-bold">+{m.toFixed(3)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Image Height h_i:</span>
                    <span className="text-amber-400 font-bold">{hi.toFixed(2)} cm</span>
                  </div>
                  <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                    Always Virtual, Erect, Diminished (0 &lt; m &lt; 1).
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 bg-[#050816] border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
                <svg viewBox="0 0 540 320" className="w-full h-auto select-none">
                  {/* Axis */}
                  <line x1="20" y1={poleY} x2="520" y2={poleY} stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />

                  {/* Convex Mirror Arc */}
                  <path
                    d={`M ${poleX - 10} ${poleY - 110} A 300 300 0 0 1 ${poleX - 10} ${poleY + 110}`}
                    stroke="#94a3b8"
                    strokeWidth="4"
                    fill="none"
                  />
                  {/* Silvering marks on concave back inside */}
                  {[-90, -60, -30, 0, 30, 60, 90].map((yOff) => (
                    <line
                      key={yOff}
                      x1={poleX - 8}
                      y1={poleY + yOff}
                      x2={poleX + 2}
                      y2={poleY + yOff + 6}
                      stroke="#475569"
                      strokeWidth="1.5"
                    />
                  ))}

                  {/* Key Points */}
                  <circle cx={poleX} cy={poleY} r="3" fill="#ffffff" />
                  <text x={poleX - 5} y={poleY + 18} fill="#94a3b8" fontSize="10" fontFamily="monospace">P</text>

                  <circle cx={focX} cy={poleY} r="3" fill="#f59e0b" />
                  <text x={focX - 5} y={poleY + 18} fill="#f59e0b" fontSize="10" fontFamily="monospace">F</text>

                  <circle cx={curX} cy={poleY} r="3" fill="#38bdf8" />
                  <text x={curX - 5} y={poleY + 18} fill="#38bdf8" fontSize="10" fontFamily="monospace">C</text>

                  {/* Object Arrow */}
                  <line x1={objX} y1={poleY} x2={objX} y2={objYTop} stroke="#10b981" strokeWidth="3" />
                  <text x={objX - 10} y={objYTop - 6} fill="#10b981" fontSize="10" fontWeight="bold">Obj</text>

                  {/* Ray 1: Parallel -> diverges as if from F */}
                  <line x1={objX} y1={objYTop} x2={poleX} y2={objYTop} stroke="#f59e0b" strokeWidth="1.5" />
                  <line x1={poleX} y1={objYTop} x2={poleX - 120} y2={objYTop - (poleY - objYTop)/(focX - poleX) * 120} stroke="#f59e0b" strokeWidth="1.5" />
                  {/* Virtual Extension to F */}
                  <line x1={poleX} y1={objYTop} x2={focX} y2={poleY} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />

                  {/* Ray 2: Directed towards C */}
                  <line x1={objX} y1={objYTop} x2={poleX} y2={poleY - (poleY - objYTop)/(curX - objX) * (curX - poleX)} stroke="#38bdf8" strokeWidth="1.5" />
                  <line x1={poleX} y1={poleY - (poleY - objYTop)/(curX - objX) * (curX - poleX)} x2={curX} y2={poleY} stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />

                  {/* Virtual Image Arrow */}
                  <line x1={imgX} y1={poleY} x2={imgX} y2={imgYTop} stroke="#c084fc" strokeWidth="2.5" strokeDasharray="3 3" />
                  <text x={imgX - 8} y={imgYTop - 6} fill="#c084fc" fontSize="10" fontWeight="bold">Img</text>
                </svg>

                <div className="text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2 rounded border border-slate-800">
                  Convex mirror: f &gt; 0, u &lt; 0 =&gt; 0 &lt; v &lt; f always. Large field of view for rear-view traffic mirrors.
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ------------------------------------------------------------- */}
      {/* SIM D: SNELL'S LAW REFRACTION */}
      {/* ------------------------------------------------------------- */}
      {activeSim === 'sim_d_snell_refraction' && (() => {
        const radI = (angleI * Math.PI) / 180;
        const sinR = (n1 * Math.sin(radI)) / n2;
        const isTIR = sinR > 1.0;
        const radR = isTIR ? 0 : Math.asin(sinR);
        const degR = isTIR ? 0 : (radR * 180) / Math.PI;
        const criticalAngle = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : 90;

        const cx = 270;
        const cy = 160;
        const rayLen = 140;

        const incX = cx - rayLen * Math.sin(radI);
        const incY = cy - rayLen * Math.cos(radI);

        const refX = cx + rayLen * Math.sin(radR);
        const refY = cy + rayLen * Math.cos(radR);

        const tirX = cx + rayLen * Math.sin(radI);
        const tirY = cy - rayLen * Math.cos(radI);

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-4 h-4" /> Interface Controls
                </h4>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Incidence Index n_1:</span>
                    <span className="font-mono text-amber-300 font-bold">{n1.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="2.5"
                    step="0.05"
                    value={n1}
                    onChange={(e) => setN1(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Refracting Index n_2:</span>
                    <span className="font-mono text-cyan-300 font-bold">{n2.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="2.5"
                    step="0.05"
                    value={n2}
                    onChange={(e) => setN2(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Incidence Angle i:</span>
                    <span className="font-mono text-emerald-300 font-bold">{angleI.toFixed(1)} deg</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="85"
                    step="0.5"
                    value={angleI}
                    onChange={(e) => setAngleI(parseFloat(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Refraction Angle r:</span>
                    <span className={`font-bold ${isTIR ? 'text-rose-400' : 'text-cyan-300'}`}>
                      {isTIR ? 'TIR (No transmission)' : `${degR.toFixed(2)} deg`}
                    </span>
                  </div>
                  {n1 > n2 && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">Critical Angle i_c:</span>
                      <span className="text-amber-400 font-bold">{criticalAngle.toFixed(2)} deg</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-slate-400">Ray Bending:</span>
                    <span className="text-slate-300">
                      {isTIR ? 'Total Internal Reflection' : n2 > n1 ? 'Towards normal (r < i)' : 'Away from normal (r > i)'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 bg-[#050816] border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
                <svg viewBox="0 0 540 320" className="w-full h-auto select-none">
                  {/* Interface */}
                  <rect x="20" y="20" width="500" height="140" fill="#0c1330" opacity="0.6" />
                  <rect x="20" y="160" width="500" height="140" fill="#042f2e" opacity="0.4" />
                  <line x1="20" y1={cy} x2="520" y2={cy} stroke="#64748b" strokeWidth="2" />
                  <text x="35" y="45" fill="#f59e0b" fontSize="11" fontFamily="monospace">Medium 1 (n_1 = {n1.toFixed(2)})</text>
                  <text x="35" y="285" fill="#38bdf8" fontSize="11" fontFamily="monospace">Medium 2 (n_2 = {n2.toFixed(2)})</text>

                  {/* Normal Line */}
                  <line x1={cx} y1="30" x2={cx} y2="290" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" />
                  <text x={cx + 6} y="45" fill="#94a3b8" fontSize="10">Normal</text>

                  {/* Incident Ray (Amber) */}
                  <line x1={incX} y1={incY} x2={cx} y2={cy} stroke="#f59e0b" strokeWidth="2.5" />
                  {/* Refracted or TIR Ray */}
                  {!isTIR ? (
                    <line x1={cx} y1={cy} x2={refX} y2={refY} stroke="#38bdf8" strokeWidth="2.5" />
                  ) : (
                    <line x1={cx} y1={cy} x2={tirX} y2={tirY} stroke="#f43f5e" strokeWidth="2.5" />
                  )}

                  {/* Angle arcs */}
                  <path
                    d={`M ${cx} ${cy - 30} A 30 30 0 0 0 ${cx - 30 * Math.sin(radI)} ${cy - 30 * Math.cos(radI)}`}
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <text x={cx - 24} y={cy - 35} fill="#f59e0b" fontSize="10">i</text>

                  {!isTIR && (
                    <>
                      <path
                        d={`M ${cx} ${cy + 30} A 30 30 0 0 0 ${cx + 30 * Math.sin(radR)} ${cy + 30 * Math.cos(radR)}`}
                        stroke="#38bdf8"
                        strokeWidth="1.5"
                        fill="none"
                      />
                      <text x={cx + 10} y={cy + 45} fill="#38bdf8" fontSize="10">r</text>
                    </>
                  )}
                </svg>

                <div className="text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2 rounded border border-slate-800 flex justify-between">
                  <span>Snell Equation: n_1 \sin i = n_2 \sin r</span>
                  <span className="text-cyan-300">Relative Index n_21 = {(n2/n1).toFixed(3)}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ------------------------------------------------------------- */}
      {/* SIM E: GLASS SLAB LATERAL DISPLACEMENT */}
      {/* ------------------------------------------------------------- */}
      {activeSim === 'sim_e_glass_slab' && (() => {
        const radI = (slabAngleI * Math.PI) / 180;
        const sinR = Math.sin(radI) / slabIndex;
        const radR = Math.asin(sinR);
        const degR = (radR * 180) / Math.PI;

        // s = t * sin(i - r) / cos(r)
        const latShift = (slabThickness * Math.sin(radI - radR)) / Math.cos(radR);

        const cx = 180;
        const topY = 100;
        const botY = topY + slabThickness * 16; // scale slab height

        const dxInside = (botY - topY) * Math.tan(radR);
        const exitX = cx + dxInside;

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-4 h-4" /> Slab Controls
                </h4>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Thickness t:</span>
                    <span className="font-mono text-cyan-300 font-bold">{slabThickness} cm</span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="10"
                    step="0.5"
                    value={slabThickness}
                    onChange={(e) => setSlabThickness(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Slab Index n:</span>
                    <span className="font-mono text-amber-300 font-bold">{slabIndex.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="1.3"
                    max="2.0"
                    step="0.05"
                    value={slabIndex}
                    onChange={(e) => setSlabIndex(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Incidence Angle i:</span>
                    <span className="font-mono text-emerald-300 font-bold">{slabAngleI} deg</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="75"
                    step="1"
                    value={slabAngleI}
                    onChange={(e) => setSlabAngleI(parseFloat(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Internal Angle r:</span>
                    <span className="text-cyan-300 font-bold">{degR.toFixed(2)} deg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Lateral Shift s:</span>
                    <span className="text-amber-400 font-bold">{latShift.toFixed(3)} cm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Emergence Angle:</span>
                    <span className="text-emerald-400 font-bold">{slabAngleI} deg (Parallel)</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 bg-[#050816] border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
                <svg viewBox="0 0 540 320" className="w-full h-auto select-none">
                  {/* Glass Slab */}
                  <rect x="40" y={topY} width="460" height={botY - topY} fill="#1e293b" opacity="0.5" stroke="#475569" strokeWidth="2" />
                  <text x="55" y={topY + 20} fill="#94a3b8" fontSize="11" fontFamily="monospace">Glass Slab (n = {slabIndex.toFixed(2)}, t = {slabThickness} cm)</text>

                  {/* Normals */}
                  <line x1={cx} y1={topY - 50} x2={cx} y2={topY + 50} stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1={exitX} y1={botY - 50} x2={exitX} y2={botY + 50} stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Incident Ray */}
                  <line x1={cx - 100 * Math.tan(radI)} y1={topY - 100} x2={cx} y2={topY} stroke="#f59e0b" strokeWidth="2" />
                  {/* Undeviated path (dashed) */}
                  <line x1={cx} y1={topY} x2={cx + (botY + 90 - topY)*Math.tan(radI)} y2={botY + 90} stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 4" />

                  {/* Refracted Ray inside slab */}
                  <line x1={cx} y1={topY} x2={exitX} y2={botY} stroke="#38bdf8" strokeWidth="2.5" />

                  {/* Emergent Ray */}
                  <line x1={exitX} y1={botY} x2={exitX + 90 * Math.tan(radI)} y2={botY + 90} stroke="#f59e0b" strokeWidth="2" />

                  {/* Lateral shift indicator */}
                  <text x={exitX + 25} y={botY + 45} fill="#10b981" fontSize="11" fontWeight="bold">s = {latShift.toFixed(2)} cm</text>
                </svg>

                <div className="text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2 rounded border border-slate-800">
                  Emergent ray is perfectly parallel to incident ray. Zero angular deviation; lateral shift s = t \sin(i - r)/\cos r.
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ------------------------------------------------------------- */}
      {/* SIM J: CONVEX LENS FULL RAY TRACER */}
      {/* ------------------------------------------------------------- */}
      {activeSim === 'sim_j_convex_lens_ray' && (() => {
        const f = lensFocalMag;
        const u = -lensObjDist;
        const ho = lensObjHeight;
        const denom = u + f;
        const isAtFocus = Math.abs(denom) < 0.2;
        const v = isAtFocus ? 9999 : (f * u) / denom;
        const m = isAtFocus ? 9999 : v / u;
        const hi = isAtFocus ? 9999 : m * ho;
        const isReal = v > 0;

        const lensX = 270;
        const lensY = 160;
        const scale = 4.5;

        const objX = lensX + u * scale;
        const objYTop = lensY - ho * scale;
        const f1X = lensX - f * scale;
        const f2X = lensX + f * scale;
        const imgX = isAtFocus ? 999 : lensX + v * scale;
        const imgYTop = isAtFocus ? 999 : lensY - hi * scale;

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-4 h-4" /> Convex Lens Controls
                </h4>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Object Distance |u|:</span>
                    <span className="font-mono text-cyan-300 font-bold">{lensObjDist} cm (u = {-lensObjDist} cm)</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="60"
                    step="1"
                    value={lensObjDist}
                    onChange={(e) => setLensObjDist(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Focal Length +f:</span>
                    <span className="font-mono text-amber-300 font-bold">+{lensFocalMag} cm</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="25"
                    step="1"
                    value={lensFocalMag}
                    onChange={(e) => setLensFocalMag(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Object Height h_o:</span>
                    <span className="font-mono text-emerald-300 font-bold">{lensObjHeight} cm</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="8"
                    step="0.5"
                    value={lensObjHeight}
                    onChange={(e) => setLensObjHeight(parseFloat(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Image Distance v:</span>
                    <span className="text-amber-400 font-bold">{isAtFocus ? 'Infinity' : `${v.toFixed(2)} cm`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Magnification m:</span>
                    <span className="text-cyan-300 font-bold">{isAtFocus ? 'Infinity' : m.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Image Nature:</span>
                    <span className={`font-bold ${isReal ? 'text-emerald-400' : 'text-purple-400'}`}>
                      {isAtFocus ? 'At Infinity' : isReal ? 'Real & Inverted (m < 0)' : 'Virtual & Erect (m > 0)'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 bg-[#050816] border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
                <svg viewBox="0 0 540 320" className="w-full h-auto select-none">
                  {/* Axis */}
                  <line x1="20" y1={lensY} x2="520" y2={lensY} stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />

                  {/* Lens profile */}
                  <path
                    d={`M ${lensX} ${lensY - 110} Q ${lensX + 16} ${lensY} ${lensX} ${lensY + 110} Q ${lensX - 16} ${lensY} ${lensX} ${lensY - 110}`}
                    stroke="#38bdf8"
                    strokeWidth="2"
                    fill="#0284c7"
                    fillOpacity="0.2"
                  />
                  <line x1={lensX} y1={lensY - 115} x2={lensX} y2={lensY + 115} stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Foci */}
                  <circle cx={f1X} cy={lensY} r="3" fill="#f59e0b" />
                  <text x={f1X - 5} y={lensY + 18} fill="#f59e0b" fontSize="10">F_1</text>
                  <circle cx={f2X} cy={lensY} r="3" fill="#f59e0b" />
                  <text x={f2X - 5} y={lensY + 18} fill="#f59e0b" fontSize="10">F_2</text>
                  <circle cx={lensX} cy={lensY} r="3" fill="#ffffff" />
                  <text x={lensX - 4} y={lensY + 18} fill="#94a3b8" fontSize="10">O</text>

                  {/* Object Arrow */}
                  <line x1={objX} y1={lensY} x2={objX} y2={objYTop} stroke="#10b981" strokeWidth="3" />
                  <text x={objX - 10} y={objYTop - 6} fill="#10b981" fontSize="10" fontWeight="bold">Obj</text>

                  {/* Ray 1: Parallel to axis -> refracted through F_2 */}
                  <line x1={objX} y1={objYTop} x2={lensX} y2={objYTop} stroke="#f59e0b" strokeWidth="1.5" />
                  {isReal && !isAtFocus ? (
                    <line x1={lensX} y1={objYTop} x2={imgX + 40} y2={lensY + (imgYTop - lensY) * (imgX + 40 - lensX)/(imgX - lensX)} stroke="#f59e0b" strokeWidth="1.5" />
                  ) : !isAtFocus ? (
                    <>
                      <line x1={lensX} y1={objYTop} x2={520} y2={lensY + (lensY - objYTop)/(lensX - f2X) * (520 - f2X)} stroke="#f59e0b" strokeWidth="1.5" />
                      <line x1={lensX} y1={objYTop} x2={imgX} y2={imgYTop} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />
                    </>
                  ) : null}

                  {/* Ray 2: Through optical center O undeviated */}
                  <line x1={objX} y1={objYTop} x2={lensX} y2={lensY} stroke="#38bdf8" strokeWidth="1.5" />
                  {isReal && !isAtFocus ? (
                    <line x1={lensX} y1={lensY} x2={imgX + 40} y2={lensY + (lensY - objYTop)/(objX - lensX) * (imgX + 40 - lensX)} stroke="#38bdf8" strokeWidth="1.5" />
                  ) : !isAtFocus ? (
                    <>
                      <line x1={lensX} y1={lensY} x2={520} y2={lensY + (lensY - objYTop)/(objX - lensX) * (520 - lensX)} stroke="#38bdf8" strokeWidth="1.5" />
                      <line x1={lensX} y1={lensY} x2={imgX} y2={imgYTop} stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
                    </>
                  ) : null}

                  {/* Image Arrow */}
                  {!isAtFocus && (
                    <line
                      x1={imgX}
                      y1={lensY}
                      x2={imgX}
                      y2={imgYTop}
                      stroke={isReal ? "#f59e0b" : "#c084fc"}
                      strokeWidth="2.5"
                      strokeDasharray={isReal ? undefined : "3 3"}
                    />
                  )}
                  {!isAtFocus && (
                    <text x={imgX - 8} y={isReal ? imgYTop + 14 : imgYTop - 6} fill={isReal ? "#f59e0b" : "#c084fc"} fontSize="10" fontWeight="bold">
                      Img ({isReal ? 'Real' : 'Virtual'})
                    </text>
                  )}
                </svg>

                <div className="text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2 rounded border border-slate-800 flex justify-between">
                  <span>Thin Lens: 1/v - 1/u = 1/f</span>
                  <span className="text-amber-300">Magnification m = +v/u</span>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ------------------------------------------------------------- */}
      {/* SIM N: PRISM RAY TRACER & DEVIATION */}
      {/* ------------------------------------------------------------- */}
      {activeSim === 'sim_n_prism_ray_tracer' && (() => {
        const radA = (prismApexA * Math.PI) / 180;
        const radI = (prismAngleI * Math.PI) / 180;
        const sinR1 = Math.sin(radI) / prismRelN;
        const isTIR1 = sinR1 > 1.0;
        const radR1 = isTIR1 ? 0 : Math.asin(sinR1);
        const radR2 = radA - radR1;
        const sinE = prismRelN * Math.sin(radR2);
        const isTIR2 = sinE > 1.0 || isTIR1;
        const radE = isTIR2 ? 0 : Math.asin(sinE);
        const degE = isTIR2 ? 0 : (radE * 180) / Math.PI;
        const degDev = isTIR2 ? 0 : prismAngleI + degE - prismApexA;

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-4 h-4" /> Prism Controls
                </h4>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Apex Angle A:</span>
                    <span className="font-mono text-cyan-300 font-bold">{prismApexA} deg</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="75"
                    step="1"
                    value={prismApexA}
                    onChange={(e) => setPrismApexA(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Relative Index n:</span>
                    <span className="font-mono text-amber-300 font-bold">{prismRelN.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="1.3"
                    max="1.8"
                    step="0.02"
                    value={prismRelN}
                    onChange={(e) => setPrismRelN(parseFloat(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Incidence Angle i:</span>
                    <span className="font-mono text-emerald-300 font-bold">{prismAngleI} deg</span>
                  </div>
                  <input
                    type="range"
                    min="25"
                    max="80"
                    step="0.5"
                    value={prismAngleI}
                    onChange={(e) => setPrismAngleI(parseFloat(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Internal r_1, r_2:</span>
                    <span className="text-cyan-300 font-bold">
                      {((radR1 * 180)/Math.PI).toFixed(1)} deg, {((radR2 * 180)/Math.PI).toFixed(1)} deg
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Emergence e:</span>
                    <span className={`font-bold ${isTIR2 ? 'text-rose-400' : 'text-amber-400'}`}>
                      {isTIR2 ? 'TIR at face 2' : `${degE.toFixed(2)} deg`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Deviation delta:</span>
                    <span className="text-emerald-400 font-bold">
                      {isTIR2 ? 'Trapped' : `${degDev.toFixed(2)} deg`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 bg-[#050816] border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
                <svg viewBox="0 0 540 320" className="w-full h-auto select-none">
                  {/* Triangular Prism Outline */}
                  <polygon points="270,60 170,250 370,250" fill="#1e293b" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="2.5" />
                  <text x="264" y="52" fill="#f59e0b" fontSize="12" fontWeight="bold">A</text>

                  {/* Ray Path Simulation */}
                  {!isTIR2 ? (
                    <>
                      {/* Entry Ray */}
                      <line x1="120" y1="180" x2="210" y2="175" stroke="#f59e0b" strokeWidth="2.5" />
                      {/* Interior Ray */}
                      <line x1="210" y1="175" x2="310" y2="185" stroke="#38bdf8" strokeWidth="2.5" />
                      {/* Emergent Ray */}
                      <line x1="310" y1="185" x2="420" y2="245" stroke="#f59e0b" strokeWidth="2.5" />

                      {/* Extended straight lines showing deviation angle delta */}
                      <line x1="210" y1="175" x2="380" y2="165" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
                      <line x1="310" y1="185" x2="250" y2="152" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
                      <text x="350" y="210" fill="#10b981" fontSize="12" fontWeight="bold">delta = {degDev.toFixed(1)} deg</text>
                    </>
                  ) : (
                    <text x="210" y="160" fill="#f43f5e" fontSize="12" fontWeight="bold">Total Internal Reflection (i &gt; i_c)</text>
                  )}
                </svg>

                <div className="text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2 rounded border border-slate-800 flex justify-between">
                  <span>Prism Geometry: r_1 + r_2 = A</span>
                  <span className="text-amber-300">Deviation: delta = i + e - A</span>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ------------------------------------------------------------- */}
      {/* SIM Q & R & S: INSTRUMENT CALCULATORS */}
      {/* ------------------------------------------------------------- */}
      {(activeSim === 'sim_q_simple_microscope' ||
        activeSim === 'sim_r_compound_microscope' ||
        activeSim === 'sim_s_astronomical_telescope' ||
        activeSim === 'sim_t_optical_instruments_comparison' ||
        activeSim === 'sim_c_mirror_image_cases' ||
        activeSim === 'sim_f_apparent_depth' ||
        activeSim === 'sim_g_tir_critical_angle' ||
        activeSim === 'sim_h_optical_fibre' ||
        activeSim === 'sim_i_spherical_refraction' ||
        activeSim === 'sim_k_concave_lens_ray' ||
        activeSim === 'sim_l_lens_maker' ||
        activeSim === 'sim_m_lenses_contact' ||
        activeSim === 'sim_o_minimum_deviation' ||
        activeSim === 'sim_p_prism_dispersion') && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wide flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-400" />
              <span>
                {activeSim === 'sim_q_simple_microscope' && 'Simple Microscope (Magnifying Glass) Visualizer'}
                {activeSim === 'sim_r_compound_microscope' && 'Compound Microscope Two-Stage Imaging System'}
                {activeSim === 'sim_s_astronomical_telescope' && 'Astronomical Refracting Telescope System'}
                {activeSim === 'sim_t_optical_instruments_comparison' && 'Comprehensive 4-Way Optical Instruments Matrix'}
                {activeSim === 'sim_c_mirror_image_cases' && 'Spherical Mirror Standard Image Formation Cases'}
                {activeSim === 'sim_f_apparent_depth' && 'Apparent Depth & Normal Ray Shift Calculator'}
                {activeSim === 'sim_g_tir_critical_angle' && 'Critical Angle & Total Internal Reflection Lab'}
                {activeSim === 'sim_h_optical_fibre' && 'Optical Fibre Waveguide & Acceptance Angle'}
                {activeSim === 'sim_i_spherical_refraction' && 'Single Spherical Refracting Boundary'}
                {activeSim === 'sim_k_concave_lens_ray' && 'Diverging Concave Lens Virtual Ray Tracer'}
                {activeSim === 'sim_l_lens_maker' && 'Lens Maker’s Equation Interactive Tool'}
                {activeSim === 'sim_m_lenses_contact' && 'Thin Coaxial Lenses in Direct Contact'}
                {activeSim === 'sim_o_minimum_deviation' && 'Prism Minimum Deviation Curve Generator'}
                {activeSim === 'sim_p_prism_dispersion' && 'Prism Chromatic Dispersion of White Light'}
              </span>
            </h4>
            <span className="text-xs text-slate-400 font-mono">Real-Time Scientific Evaluation</span>
          </div>

          {/* Quick Instrument Formulas Display */}
          {activeSim === 'sim_q_simple_microscope' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-amber-400 font-bold block">Relaxed Eye (Image at Infinity):</span>
                <div className="text-white text-sm"><InlineMath math="M_\infty = \frac{D}{f} = \frac{25}{5} = 5.0\times" /></div>
                <p className="text-slate-400 text-[11px]">Object placed exactly at focus F. Parallel emergent rays enter eye without muscular accommodation strain.</p>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-cyan-400 font-bold block">Strained Eye (Image at Near Point D = 25 cm):</span>
                <div className="text-white text-sm"><InlineMath math="M_D = 1 + \frac{D}{f} = 1 + \frac{25}{5} = 6.0\times" /></div>
                <p className="text-slate-400 text-[11px]">Object placed inside focus at u = -Df/(D+f). Produces maximum magnification with full ocular accommodation.</p>
              </div>
            </div>
          )}

          {activeSim === 'sim_r_compound_microscope' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-amber-400 font-bold block">Normal Adjustment (Relaxed Eye):</span>
                <div className="text-white text-sm"><InlineMath math="M_\infty \approx -\frac{L}{f_o}\left(\frac{D}{f_e}\right) = -\frac{16}{1.0}\left(\frac{25}{2.5}\right) = -160\times" /></div>
                <p className="text-slate-400 text-[11px]">Objective forms intermediate real inverted image at eyepiece focus F_e. Final virtual image formed at infinity.</p>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-cyan-400 font-bold block">Near Point Adjustment (Image at D = 25 cm):</span>
                <div className="text-white text-sm"><InlineMath math="M_D \approx -\frac{L}{f_o}\left(1 + \frac{D}{f_e}\right) = -16(1 + 10) = -176\times" /></div>
                <p className="text-slate-400 text-[11px]">Tube length L_tube = v_o + (f_e D)/(f_e + D). Negative sign confirms final image is inverted.</p>
              </div>
            </div>
          )}

          {activeSim === 'sim_s_astronomical_telescope' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-amber-400 font-bold block">Normal Adjustment (Relaxed Eye):</span>
                <div className="text-white text-sm"><InlineMath math="|M_\infty| = \frac{f_o}{f_e} = \frac{100}{5} = 20\times, \quad L = f_o + f_e = 105\text{ cm}" /></div>
                <p className="text-slate-400 text-[11px]">Parallel starlight focuses at common focal plane F_o = F_e. Emergent rays are parallel for relaxed viewing.</p>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-cyan-400 font-bold block">Near Point Adjustment (Image at D = 25 cm):</span>
                <div className="text-white text-sm"><InlineMath math="|M_D| = \frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right) = 20(1 + 0.2) = 24\times, \quad L_D = 104.17\text{ cm}" /></div>
                <p className="text-slate-400 text-[11px]">Notice eyepiece is racked inward by 0.83 cm; tube length shortens to 104.17 cm while magnification increases to 24x.</p>
              </div>
            </div>
          )}

          {activeSim === 'sim_t_optical_instruments_comparison' && (
            <div className="overflow-x-auto border border-slate-800 rounded-xl">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-900 text-amber-400">
                  <tr>
                    <th className="py-2.5 px-3">Instrument</th>
                    <th className="py-2.5 px-3">Objective Role</th>
                    <th className="py-2.5 px-3">Eyepiece Role</th>
                    <th className="py-2.5 px-3">Magnification Form</th>
                    <th className="py-2.5 px-3">Orientation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr className="hover:bg-slate-900/40">
                    <td className="py-2.5 px-3 font-semibold text-white">Simple Microscope</td>
                    <td className="py-2.5 px-3">Single convex lens (f small)</td>
                    <td className="py-2.5 px-3">Direct human eye</td>
                    <td className="py-2.5 px-3 text-amber-300">D/f (normal), 1 + D/f (near pt)</td>
                    <td className="py-2.5 px-3 text-emerald-400 font-bold">Erect Virtual</td>
                  </tr>
                  <tr className="hover:bg-slate-900/40">
                    <td className="py-2.5 px-3 font-semibold text-white">Compound Microscope</td>
                    <td className="py-2.5 px-3">f_o very small, tiny aperture</td>
                    <td className="py-2.5 px-3">f_e &gt; f_o, moderate aperture</td>
                    <td className="py-2.5 px-3 text-amber-300">-(L/f_o)(D/f_e)</td>
                    <td className="py-2.5 px-3 text-rose-400 font-bold">Inverted Virtual</td>
                  </tr>
                  <tr className="hover:bg-slate-900/40">
                    <td className="py-2.5 px-3 font-semibold text-white">Refracting Telescope</td>
                    <td className="py-2.5 px-3">f_o large, large aperture D_obj</td>
                    <td className="py-2.5 px-3">f_e small, small aperture</td>
                    <td className="py-2.5 px-3 text-amber-300">-f_o / f_e</td>
                    <td className="py-2.5 px-3 text-rose-400 font-bold">Inverted Virtual</td>
                  </tr>
                  <tr className="hover:bg-slate-900/40">
                    <td className="py-2.5 px-3 font-semibold text-white">Cassegrain Telescope</td>
                    <td className="py-2.5 px-3">Concave parabolic mirror (no CA!)</td>
                    <td className="py-2.5 px-3">Convex secondary + lens</td>
                    <td className="py-2.5 px-3 text-amber-300">-f_equiv / f_e</td>
                    <td className="py-2.5 px-3 text-rose-400 font-bold">Inverted Virtual</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeSim === 'sim_o_minimum_deviation' && (
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs font-mono">
              <span className="text-amber-400 font-bold block">Prism Deviation Curve delta(i) Analytical Behavior:</span>
              <p className="text-slate-300">For a 60 deg crown glass prism (n = 1.50): minimum deviation occurs at symmetric incidence i_m = 48.59 deg with delta_m = 37.18 deg. For any deviation delta &gt; delta_m, there exist two conjugate incidence angles i_1 and i_2 that satisfy i_1 + e_1 - A = i_2 + e_2 - A by optical reversibility.</p>
            </div>
          )}

          {activeSim === 'sim_p_prism_dispersion' && (
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs font-mono">
              <span className="text-amber-400 font-bold block">White Light Spectral Separation (Cauchy Dispersion):</span>
              <p className="text-slate-300">Because shorter wavelengths experience higher refractive index (n_violet = 1.530 &gt; n_red = 1.514 in crown glass), violet bends by delta_v = (n_v - 1)A = 3.18 deg while red bends by delta_r = (n_r - 1)A = 3.08 deg for a 6 deg thin prism, creating an angular dispersion spread of 0.10 deg (6 arcminutes).</p>
            </div>
          )}

          {activeSim === 'sim_l_lens_maker' && (
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs font-mono">
              <span className="text-amber-400 font-bold block">Lens Maker's Equation Formulation:</span>
              <p className="text-slate-300">1/f = (n_lens/n_med - 1)(1/R_1 - 1/R_2). For equiconvex glass (n = 1.5, R = 20 cm) in air: 1/f = (1.5 - 1)(1/20 - (-1/20)) = 0.5 x (2/20) = 1/20 =&gt; f = +20 cm (Power P = +5.0 D). In water (n = 1.33): f_water = 4 x f_air = +80 cm!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default InteractiveRayOpticsVisualizer;
