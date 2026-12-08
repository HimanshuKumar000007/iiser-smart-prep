import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Play, Pause, RotateCcw, Sliders, Activity, Eye, Zap, Compass, MoveRight } from 'lucide-react';
import { InlineMath } from '../MathView';

export const EmWavesLab: React.FC = () => {
  // Input parameters
  const [e0, setE0] = useState<number>(120); // Electric field amplitude (V/m)
  const [freqMhz, setFreqMhz] = useState<number>(300); // Frequency in MHz
  const [showE, setShowE] = useState<boolean>(true);
  const [showB, setShowB] = useState<boolean>(true);
  const [showPoynting, setShowPoynting] = useState<boolean>(true);
  const [viewAngle, setViewAngle] = useState<'3d' | 'side' | 'top'>('3d');
  const [animSpeed, setAnimSpeed] = useState<number>(1.0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [phaseTime, setPhaseTime] = useState<number>(0);

  const requestRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(performance.now());

  // Physical constants
  const c = 2.99792458e8; // m/s
  const eps0 = 8.854187817e-12; // F/m
  const mu0 = 4 * Math.PI * 1e-7; // T*m/A

  // Derived wave parameters
  const metrics = useMemo(() => {
    const f = freqMhz * 1e6; // Hz
    const lambda = c / f; // wavelength in meters
    const omega = 2 * Math.PI * f;
    const k = (2 * Math.PI) / lambda;

    // B-field amplitude: B0 = E0 / c
    const b0 = e0 / c; // Tesla

    // Energy densities
    const uE_avg = 0.25 * eps0 * e0 * e0; // Average electric energy density (J/m^3)
    const uB_avg = (b0 * b0) / (4 * mu0); // Average magnetic energy density (J/m^3)
    const uTotal_avg = 0.5 * eps0 * e0 * e0; // Total average energy density

    // Intensity: I = c * uTotal_avg = 0.5 * eps0 * c * E0^2
    const intensity = 0.5 * eps0 * c * e0 * e0; // W/m^2

    // Radiation pressure on absorbing surface: Prad = I / c
    const pRadAbsorb = intensity / c; // N/m^2 (Pascals)
    const pRadReflect = 2 * pRadAbsorb;

    return {
      f,
      lambda,
      omega,
      k,
      b0,
      uE_avg,
      uB_avg,
      uTotal_avg,
      intensity,
      pRadAbsorb,
      pRadReflect
    };
  }, [e0, freqMhz, c, eps0, mu0]);

  // Animation loop
  useEffect(() => {
    const animate = (now: number) => {
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isPlaying) {
        setPhaseTime((prev) => prev + dt * animSpeed * 3.0);
      }
      requestRef.current = requestAnimationFrame(animate);
    };

    lastTimeRef.current = performance.now();
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isPlaying, animSpeed]);

  // Generate 3D SVG Projection points
  const wavePoints = useMemo(() => {
    const numPoints = 60;
    const width = 440;
    const originX = 40;
    const centerY = 110;
    const cycles = 2;

    const eVectors: { x: number; y: number; x1: number; y1: number; mag: number }[] = [];
    const bVectors: { x: number; y: number; x1: number; y1: number; mag: number }[] = [];
    const eCurvePoints: string[] = [];
    const bCurvePoints: string[] = [];

    // Projection angles for 3D isometric view:
    // X axis: horizontal
    // Y axis (Electric): vertical
    // Z axis (Magnetic): tilted by 45 degrees into screen
    const zProjX = viewAngle === '3d' ? 0.707 : viewAngle === 'top' ? 1.0 : 0.0;
    const zProjY = viewAngle === '3d' ? 0.45 : viewAngle === 'top' ? 0.0 : 0.0;
    const yProjY = viewAngle === 'top' ? 0.0 : 1.0;

    const eMaxPx = 55;
    const bMaxPx = 45;

    for (let i = 0; i <= numPoints; i++) {
      const frac = i / numPoints;
      const x = originX + frac * width;
      const phase = frac * cycles * 2 * Math.PI - phaseTime;

      const sinVal = Math.sin(phase);

      // E-field is along Y axis
      const ePx = sinVal * eMaxPx;
      const eEndY = centerY - ePx * yProjY;
      const eEndX = x;

      // B-field is along Z axis (projected diagonally)
      const bPx = sinVal * bMaxPx;
      const bEndX = x + bPx * zProjX;
      const bEndY = centerY + bPx * zProjY;

      eCurvePoints.push(`${eEndX.toFixed(1)},${eEndY.toFixed(1)}`);
      bCurvePoints.push(`${bEndX.toFixed(1)},${bEndY.toFixed(1)}`);

      if (i % 4 === 0) {
        eVectors.push({ x, y: centerY, x1: eEndX, y1: eEndY, mag: sinVal });
        bVectors.push({ x, y: centerY, x1: bEndX, y1: bEndY, mag: sinVal });
      }
    }

    return {
      ePath: eCurvePoints.join(' '),
      bPath: bCurvePoints.join(' '),
      eVectors,
      bVectors,
      originX,
      centerY,
      axisEndX: originX + width
    };
  }, [phaseTime, viewAngle]);

  return (
    <div className="bg-[#0b1021] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full">
              Virtual Physics Laboratory
            </span>
            <span className="text-xs text-slate-400">Simulation 22.02</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1 flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            3D Electromagnetic Wave & Poynting Flux Visualizer
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Explore mutually perpendicular electric (<InlineMath math="\vec{E}" />) and magnetic (<InlineMath math="\vec{B}" />) oscillating fields, verify in-phase propagation at speed <InlineMath math="c" />, and track Poynting energy transport.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition cursor-pointer shadow-md shadow-amber-950/40"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Propagate'}</span>
          </button>
          <button
            onClick={() => {
              setPhaseTime(0);
              setIsPlaying(false);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-cyan-400" />
                Wave Field Controls
              </span>
            </div>

            {/* Electric Field Amplitude Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Electric Amplitude (<InlineMath math="E_0" />)</span>
                <span className="font-mono text-cyan-300 font-semibold">{e0} V/m</span>
              </div>
              <input
                type="range"
                min="10"
                max="300"
                step="5"
                value={e0}
                onChange={(e) => setE0(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Coupled <InlineMath math="B_0 = E_0/c" />:</span>
                <span className="font-mono text-amber-300 font-bold">{(metrics.b0 * 1e9).toFixed(1)} nT</span>
              </div>
            </div>

            {/* Frequency Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Wave Frequency (<InlineMath math="f" />)</span>
                <span className="font-mono text-purple-300 font-semibold">{freqMhz} MHz</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="25"
                value={freqMhz}
                onChange={(e) => setFreqMhz(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Wavelength <InlineMath math="\lambda = c/f" />:</span>
                <span className="font-mono text-white font-bold">{metrics.lambda.toFixed(2)} m</span>
              </div>
            </div>

            {/* Animation Speed Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Phase Propagation Speed</span>
                <span className="font-mono text-amber-300 font-semibold">{animSpeed.toFixed(1)}×</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="3.0"
                step="0.2"
                value={animSpeed}
                onChange={(e) => setAnimSpeed(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Viewpoint Angle Selector */}
            <div className="pt-2 border-t border-slate-800 space-y-2">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                <Eye className="w-3.5 h-3.5 text-amber-400" />
                Projection Viewpoint
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  onClick={() => setViewAngle('3d')}
                  className={`py-1 text-xs font-semibold rounded-lg border transition ${
                    viewAngle === '3d'
                      ? 'bg-amber-500 text-black border-amber-400'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  3D Iso
                </button>
                <button
                  onClick={() => setViewAngle('side')}
                  className={`py-1 text-xs font-semibold rounded-lg border transition ${
                    viewAngle === 'side'
                      ? 'bg-cyan-500 text-black border-cyan-400'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  E-Plane (Side)
                </button>
                <button
                  onClick={() => setViewAngle('top')}
                  className={`py-1 text-xs font-semibold rounded-lg border transition ${
                    viewAngle === 'top'
                      ? 'bg-amber-500 text-black border-amber-400'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  B-Plane (Top)
                </button>
              </div>
            </div>

            {/* Field Toggles */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
              <label className="flex items-center gap-1.5 cursor-pointer text-cyan-300">
                <input
                  type="checkbox"
                  checked={showE}
                  onChange={(e) => setShowE(e.target.checked)}
                  className="accent-cyan-400 rounded"
                />
                <span>E-Field (<InlineMath math="\hat{j}" />)</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer text-amber-300">
                <input
                  type="checkbox"
                  checked={showB}
                  onChange={(e) => setShowB(e.target.checked)}
                  className="accent-amber-400 rounded"
                />
                <span>B-Field (<InlineMath math="\hat{k}" />)</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer text-emerald-300">
                <input
                  type="checkbox"
                  checked={showPoynting}
                  onChange={(e) => setShowPoynting(e.target.checked)}
                  className="accent-emerald-400 rounded"
                />
                <span>Poynting <InlineMath math="\vec{S}" /></span>
              </label>
            </div>
          </div>
        </div>

        {/* Visualizer & Plots (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* 3D Wave Projection SVG Card */}
          <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                Orthogonal Transverse Wave: <span className="text-cyan-400 font-bold">E(y)</span> ⊥ <span className="text-amber-400 font-bold">B(z)</span> ⊥ <span className="text-emerald-400 font-bold">k(x)</span>
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                <InlineMath math="c = 3.0 \times 10^8\text{ m/s}" />
              </span>
            </div>

            <div className="w-full flex justify-center py-2">
              <svg width="480" height="210" viewBox="0 0 500 210" className="overflow-visible w-full h-auto">
                {/* Central Propagation Axis (X-axis) */}
                <line
                  x1={wavePoints.originX}
                  y1={wavePoints.centerY}
                  x2={wavePoints.axisEndX + 20}
                  y2={wavePoints.centerY}
                  stroke="#475569"
                  strokeWidth="2"
                />
                <polygon
                  points={`${wavePoints.axisEndX + 25},${wavePoints.centerY} ${wavePoints.axisEndX + 17},${wavePoints.centerY - 4} ${wavePoints.axisEndX + 17},${wavePoints.centerY + 4}`}
                  fill="#475569"
                />
                <text x={wavePoints.axisEndX + 30} y={wavePoints.centerY + 4} fill="#94a3b8" fontSize="10" fontWeight="bold">
                  +x
                </text>

                {/* Vertical Axis Reference (Y-axis, Electric) */}
                {viewAngle !== 'top' && (
                  <g>
                    <line x1={wavePoints.originX} y1="30" x2={wavePoints.originX} y2="180" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                    <text x={wavePoints.originX - 6} y="25" fill="#38bdf8" fontSize="10" textAnchor="end" fontWeight="bold">
                      +y (E)
                    </text>
                  </g>
                )}

                {/* Depth Axis Reference (Z-axis, Magnetic) */}
                {viewAngle === '3d' && (
                  <g>
                    <line x1={wavePoints.originX} y1={wavePoints.centerY} x2={wavePoints.originX + 45} y2={wavePoints.centerY + 30} stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
                    <text x={wavePoints.originX + 50} y={wavePoints.centerY + 35} fill="#fbbf24" fontSize="10" fontWeight="bold">
                      +z (B)
                    </text>
                  </g>
                )}

                {/* B-field vectors (Amber) */}
                {showB &&
                  wavePoints.bVectors.map((v, i) => (
                    <line
                      key={`b-vec-${i}`}
                      x1={v.x}
                      y1={v.y}
                      x2={v.x1}
                      y2={v.y1}
                      stroke="#fbbf24"
                      strokeWidth="1.5"
                      strokeOpacity="0.8"
                    />
                  ))}

                {/* B-field sinusoidal envelope curve */}
                {showB && (
                  <path
                    d={`M ${wavePoints.bPath}`}
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="2.5"
                    strokeOpacity="0.9"
                  />
                )}

                {/* E-field vectors (Cyan) */}
                {showE &&
                  wavePoints.eVectors.map((v, i) => (
                    <line
                      key={`e-vec-${i}`}
                      x1={v.x}
                      y1={v.y}
                      x2={v.x1}
                      y2={v.y1}
                      stroke="#38bdf8"
                      strokeWidth="1.5"
                      strokeOpacity="0.8"
                    />
                  ))}

                {/* E-field sinusoidal envelope curve */}
                {showE && (
                  <path
                    d={`M ${wavePoints.ePath}`}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.5"
                    strokeOpacity="0.9"
                  />
                )}

                {/* Poynting Vector Arrow along +x */}
                {showPoynting && (
                  <g transform={`translate(${wavePoints.originX + 180}, ${wavePoints.centerY - 65})`}>
                    <line x1="0" y1="0" x2="60" y2="0" stroke="#10b981" strokeWidth="3" />
                    <polygon points="60,-4 68,0 60,4" fill="#10b981" />
                    <text x="30" y="-8" fill="#10b981" fontSize="10" textAnchor="middle" fontWeight="bold">
                      Poynting S = (E × B)/μ₀
                    </text>
                  </g>
                )}

                {/* Wavelength span indicator */}
                <g transform={`translate(${wavePoints.originX}, 190)`}>
                  <line x1="0" y1="0" x2="220" y2="0" stroke="#a855f7" strokeWidth="1.5" />
                  <line x1="0" y1="-5" x2="0" y2="5" stroke="#a855f7" strokeWidth="1.5" />
                  <line x1="220" y1="-5" x2="220" y2="5" stroke="#a855f7" strokeWidth="1.5" />
                  <text x="110" y="14" fill="#c084fc" fontSize="10" textAnchor="middle" fontWeight="bold">
                    One Wavelength λ = {metrics.lambda.toFixed(2)} m
                  </text>
                </g>
              </svg>
            </div>

            <div className="w-full flex items-center justify-around text-xs text-slate-400 border-t border-slate-800 pt-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"></span>
                <span>Electric: <InlineMath math="E_0 = 120\text{ V/m}" /></span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
                <span>Magnetic: <InlineMath math="B_0 = 400\text{ nT}" /></span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
                <span>Direction: <InlineMath math="\hat{E} \times \hat{B} = \hat{k}" /></span>
              </div>
            </div>
          </div>

          {/* Quantitative Real-Time Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Wave Intensity</span>
              <div className="text-base font-mono font-bold text-emerald-300 mt-0.5">
                {metrics.intensity.toFixed(2)} W/m²
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="I = \frac{1}{2}\varepsilon_0 c E_0^2" /></span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Energy Density</span>
              <div className="text-base font-mono font-bold text-cyan-300 mt-0.5">
                {(metrics.uTotal_avg * 1e9).toFixed(2)} nJ/m³
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="\langle u \rangle = u_E + u_B" /></span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Magnetic Amplitude</span>
              <div className="text-base font-mono font-bold text-amber-300 mt-0.5">
                {(metrics.b0 * 1e9).toFixed(1)} nT
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="B_0 = E_0 / c" /></span>
            </div>

            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Radiation Pressure</span>
              <div className="text-base font-mono font-bold text-purple-300 mt-0.5">
                {(metrics.pRadAbsorb * 1e9).toFixed(2)} nPa
              </div>
              <span className="text-[10px] text-slate-500"><InlineMath math="P_{\text{rad}} = I / c" /></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
