import React, { useState, useMemo } from 'react';
import {
  Activity,
  RotateCcw,
  Sliders,
  Compass,
  Info,
  Layers,
  ArrowRight,
  Maximize2,
  TrendingUp,
  CircleDot
} from 'lucide-react';
import { InlineMath } from './MathView';

type VisualizerTab = 'vectors' | 'projectile' | 'circular' | 'accel2d';

export function InteractivePlaneMotionVisualizer() {
  const [tab, setTab] = useState<VisualizerTab>('projectile');

  // ── Mode 1: Vectors State ──────────────────────────────────────────────────
  const [vecA, setVecA] = useState<number>(4);
  const [angleA, setAngleA] = useState<number>(30); // degrees
  const [vecB, setVecB] = useState<number>(3);
  const [angleB, setAngleB] = useState<number>(120); // degrees

  // ── Mode 2: Projectile Motion State ────────────────────────────────────────
  const [projU, setProjU] = useState<number>(20); // m/s
  const [projAngle, setProjAngle] = useState<number>(30); // degrees
  const [projH0, setProjH0] = useState<number>(0); // m
  const [projG, setProjG] = useState<number>(10); // m/s^2
  const [projTime, setProjTime] = useState<number>(1.5); // s

  // ── Mode 3: Circular Motion State ──────────────────────────────────────────
  const [circRadius, setCircRadius] = useState<number>(2); // m
  const [circOmega, setCircOmega] = useState<number>(1.57); // rad/s (~ pi/2)
  const [circAngleDeg, setCircAngleDeg] = useState<number>(60); // current position angle

  // ── Mode 4: 2D General Acceleration State ──────────────────────────────────
  const [ux, setUx] = useState<number>(3);
  const [uy, setUy] = useState<number>(4);
  const [ax, setAx] = useState<number>(2);
  const [ay, setAy] = useState<number>(-1);
  const [evalT, setEvalT] = useState<number>(2);

  // Quick Preset Actions
  const applyPreset = (presetName: string) => {
    if (presetName === 'proj_30') {
      setTab('projectile');
      setProjU(20);
      setProjAngle(30);
      setProjH0(0);
      setProjG(10);
      setProjTime(1.0);
    } else if (presetName === 'proj_45') {
      setTab('projectile');
      setProjU(20);
      setProjAngle(45);
      setProjH0(0);
      setProjG(10);
      setProjTime(1.41);
    } else if (presetName === 'cliff_horiz') {
      setTab('projectile');
      setProjU(10);
      setProjAngle(0);
      setProjH0(20);
      setProjG(10);
      setProjTime(1.5);
    } else if (presetName === 'vectors_perp') {
      setTab('vectors');
      setVecA(4);
      setAngleA(0);
      setVecB(3);
      setAngleB(90);
    } else if (presetName === 'vectors_120') {
      setTab('vectors');
      setVecA(5);
      setAngleA(0);
      setVecB(5);
      setAngleB(120);
    } else if (presetName === 'circular_orbit') {
      setTab('circular');
      setCircRadius(2);
      setCircOmega(1.5708); // pi / 2
      setCircAngleDeg(90);
    }
  };

  // ── Vector Calculations ────────────────────────────────────────────────────
  const vectorMetrics = useMemo(() => {
    const radA = (angleA * Math.PI) / 180;
    const radB = (angleB * Math.PI) / 180;
    const Ax = vecA * Math.cos(radA);
    const Ay = vecA * Math.sin(radA);
    const Bx = vecB * Math.cos(radB);
    const By = vecB * Math.sin(radB);
    const Rx = Ax + Bx;
    const Ry = Ay + By;
    const R = Math.sqrt(Rx * Rx + Ry * Ry);
    const angleRRad = Math.atan2(Ry, Rx);
    const angleR = (angleRRad * 180) / Math.PI;

    // Vector difference D = A - B
    const Dx = Ax - Bx;
    const Dy = Ay - By;
    const D = Math.sqrt(Dx * Dx + Dy * Dy);

    const includedAngleDeg = Math.abs(angleB - angleA) % 360;
    const includedAngle = includedAngleDeg > 180 ? 360 - includedAngleDeg : includedAngleDeg;

    return {
      Ax,
      Ay,
      Bx,
      By,
      Rx,
      Ry,
      R,
      angleR,
      Dx,
      Dy,
      D,
      includedAngle
    };
  }, [vecA, angleA, vecB, angleB]);

  // ── Projectile Calculations ────────────────────────────────────────────────
  const projMetrics = useMemo(() => {
    const rad = (projAngle * Math.PI) / 180;
    const uxVal = projU * Math.cos(rad);
    const uyVal = projU * Math.sin(rad);

    // Apex time and maximum height
    const tApex = uyVal > 0 ? uyVal / projG : 0;
    const H = (uyVal * uyVal) / (2 * projG);
    const yMax = projH0 + H;

    // General flight time until y = 0
    // 0 = h0 + uy*t - 0.5*g*t^2 => 0.5*g*t^2 - uy*t - h0 = 0
    const disc = uyVal * uyVal + 2 * projG * projH0;
    const tFlight = disc >= 0 ? (uyVal + Math.sqrt(disc)) / projG : 0;
    const range = uxVal * tFlight;

    // Current time evaluation clamped to flight time
    const tEval = Math.min(Math.max(0, projTime), tFlight);
    const curX = uxVal * tEval;
    const curY = Math.max(0, projH0 + uyVal * tEval - 0.5 * projG * tEval * tEval);
    const curVx = uxVal;
    const curVy = uyVal - projG * tEval;
    const curSpeed = Math.sqrt(curVx * curVx + curVy * curVy);
    const curAngle = (Math.atan2(curVy, curVx) * 180) / Math.PI;

    return {
      ux: uxVal,
      uy: uyVal,
      tApex,
      H,
      yMax,
      tFlight,
      range,
      tEval,
      curX,
      curY,
      curVx,
      curVy,
      curSpeed,
      curAngle
    };
  }, [projU, projAngle, projH0, projG, projTime]);

  // ── Circular Calculations ──────────────────────────────────────────────────
  const circMetrics = useMemo(() => {
    const omega = Math.abs(circOmega);
    const T = omega > 0 ? (2 * Math.PI) / omega : 0;
    const f = T > 0 ? 1 / T : 0;
    const v = circRadius * omega;
    const ac = omega > 0 ? (v * v) / circRadius : 0;

    const rad = (circAngleDeg * Math.PI) / 180;
    const posX = circRadius * Math.cos(rad);
    const posY = circRadius * Math.sin(rad);

    // Tangential velocity vector (-sin, cos)
    const vx = -v * Math.sin(rad);
    const vy = v * Math.cos(rad);

    // Inward centripetal acceleration vector (-cos, -sin)
    const ax = -ac * Math.cos(rad);
    const ay = -ac * Math.sin(rad);

    // Chord displacement from theta = 0 to current angle
    const chordDisp = 2 * circRadius * Math.abs(Math.sin(rad / 2));
    const arcDist = circRadius * Math.abs(rad);

    return {
      omega,
      T,
      f,
      v,
      ac,
      posX,
      posY,
      vx,
      vy,
      ax,
      ay,
      chordDisp,
      arcDist
    };
  }, [circRadius, circOmega, circAngleDeg]);

  // ── SVG Constants ──────────────────────────────────────────────────────────
  const svgWidth = 640;
  const svgHeight = 320;

  return (
    <div className="rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-5 shadow-2xl font-heading">
      {/* ── Visualizer Header ────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-base sm:text-lg">Interactive 2D Motion Engine</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Vector & Kinematics Lab
              </span>
            </div>
            <p className="text-xs text-white/50 font-sans">
              Dynamic physical simulations for vector resolution, projectile parabolic trajectories, and uniform circular motion
            </p>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#040611] border border-white/10">
          <button
            onClick={() => setTab('projectile')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              tab === 'projectile'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Projectile Motion
          </button>
          <button
            onClick={() => setTab('vectors')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              tab === 'vectors'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Vector Addition
          </button>
          <button
            onClick={() => setTab('circular')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              tab === 'circular'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Circular Motion
          </button>
        </div>
      </div>

      {/* ── Quick Preset Chips ────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-sans">
        <span className="text-white/40 font-mono text-[11px] uppercase tracking-wider flex items-center gap-1">
          <Activity className="w-3.5 h-3.5 text-amber-400" /> Presets:
        </span>
        <button
          onClick={() => applyPreset('proj_30')}
          className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 font-medium transition-all"
        >
          u=20, θ=30° (H=5m, R=34.6m)
        </button>
        <button
          onClick={() => applyPreset('proj_45')}
          className="px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-medium transition-all"
        >
          u=20, θ=45° (Max Range 40m)
        </button>
        <button
          onClick={() => applyPreset('cliff_horiz')}
          className="px-2.5 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 font-medium transition-all"
        >
          Cliff Throw (h=20m, u=10)
        </button>
        <button
          onClick={() => applyPreset('vectors_perp')}
          className="px-2.5 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 font-medium transition-all"
        >
          3-4-5 Perpendicular Vectors
        </button>
        <button
          onClick={() => applyPreset('vectors_120')}
          className="px-2.5 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 font-medium transition-all"
        >
          Equal Vectors at 120° (R=A)
        </button>
        <button
          onClick={() => applyPreset('circular_orbit')}
          className="px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-medium transition-all"
        >
          UCM (r=2m, T=4s)
        </button>
      </div>

      {/* ── Main Canvas & Parameter Dashboard ─────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* SVG Simulation Screen */}
        <div className="lg:col-span-8 bg-[#040611] rounded-xl border border-white/10 p-3 sm:p-4 flex flex-col justify-between overflow-hidden relative">
          <div className="flex items-center justify-between text-xs text-white/60 mb-1 z-10 font-sans">
            <span className="flex items-center gap-1.5 font-bold text-amber-400 font-heading">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
              {tab === 'projectile' && 'Parabolic Trajectory & Velocity Decomposition'}
              {tab === 'vectors' && 'Parallelogram & Head-to-Tail Resolution'}
              {tab === 'circular' && 'Uniform Circular Motion: Tangential Velocity & Centripetal Acceleration'}
            </span>
            <span className="text-[11px] font-mono text-white/40">Scale Synchronized</span>
          </div>

          {/* SVG Canvas */}
          <div className="w-full aspect-[2/1] min-h-[240px] sm:min-h-[290px]">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-full select-none"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <marker id="arrowAmber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
                </marker>
                <marker id="arrowCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
                </marker>
                <marker id="arrowRose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#F43F5E" />
                </marker>
                <marker id="arrowEmerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#10B981" />
                </marker>
              </defs>

              {/* ── PROJECTILE TAB SVG ────────────────────────────────────── */}
              {tab === 'projectile' && (
                (() => {
                  const padX = 50;
                  const padY = 40;
                  const maxRange = Math.max(projMetrics.range * 1.15, 30);
                  const maxY = Math.max(projMetrics.yMax * 1.35, 15);

                  const toPxX = (x: number) => padX + (x / maxRange) * (svgWidth - padX - 40);
                  const toPxY = (y: number) => svgHeight - padY - (y / maxY) * (svgHeight - padY - 30);

                  // Sample trajectory points
                  const pointsCount = 60;
                  const pts: string[] = [];
                  for (let i = 0; i <= pointsCount; i++) {
                    const t = (i / pointsCount) * projMetrics.tFlight;
                    const x = projMetrics.ux * t;
                    const y = Math.max(0, projH0 + projMetrics.uy * t - 0.5 * projG * t * t);
                    pts.push(`${toPxX(x).toFixed(1)},${toPxY(y).toFixed(1)}`);
                  }

                  const curPxX = toPxX(projMetrics.curX);
                  const curPxY = toPxY(projMetrics.curY);
                  const apexPxX = toPxX(projMetrics.ux * projMetrics.tApex);
                  const apexPxY = toPxY(projMetrics.yMax);
                  const landPxX = toPxX(projMetrics.range);

                  // Velocity vector arrow scaling
                  const vScale = 2.0;
                  const vxEnd = curPxX + projMetrics.curVx * vScale;
                  const vyEnd = curPxY - projMetrics.curVy * vScale;

                  return (
                    <g>
                      {/* Axes */}
                      <line x1={padX} y1={svgHeight - padY} x2={svgWidth - 20} y2={svgHeight - padY} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                      <line x1={padX} y1={svgHeight - padY} x2={padX} y2={20} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                      <text x={svgWidth - 25} y={svgHeight - padY + 16} fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="monospace">x (m)</text>
                      <text x={padX - 25} y={25} fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="monospace">y (m)</text>

                      {/* Launch elevation tower if h0 > 0 */}
                      {projH0 > 0 && (
                        <g>
                          <rect x={padX - 8} y={toPxY(projH0)} width="8" height={svgHeight - padY - toPxY(projH0)} fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" />
                          <line x1={padX - 15} y1={toPxY(projH0)} x2={padX} y2={toPxY(projH0)} stroke="#38BDF8" strokeDasharray="2 2" />
                          <text x={padX - 20} y={toPxY(projH0) + 4} fill="#38BDF8" fontSize="9" fontFamily="monospace" textAnchor="end">h₀={projH0}m</text>
                        </g>
                      )}

                      {/* Parabola Trajectory Line */}
                      <polyline points={pts.join(' ')} fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="none" />

                      {/* Apex Height Marker */}
                      {projMetrics.uy > 0 && (
                        <g>
                          <line x1={apexPxX} y1={svgHeight - padY} x2={apexPxX} y2={apexPxY} stroke="#F43F5E" strokeDasharray="3 3" />
                          <circle cx={apexPxX} cy={apexPxY} r="4" fill="#F43F5E" />
                          <text x={apexPxX} y={apexPxY - 8} fill="#F43F5E" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                            Apex H={projMetrics.H.toFixed(1)}m (t={projMetrics.tApex.toFixed(1)}s)
                          </text>
                        </g>
                      )}

                      {/* Landing Point Marker */}
                      <circle cx={landPxX} cy={svgHeight - padY} r="4" fill="#10B981" />
                      <text x={landPxX} y={svgHeight - padY + 16} fill="#10B981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                        R={projMetrics.range.toFixed(1)}m
                      </text>

                      {/* Current Particle Position & Velocity Vectors */}
                      <circle cx={curPxX} cy={curPxY} r="6" fill="#FBBF24" stroke="#040611" strokeWidth="2" />

                      {/* Resultant velocity arrow */}
                      <line x1={curPxX} y1={curPxY} x2={vxEnd} y2={vyEnd} stroke="#F59E0B" strokeWidth="2" markerEnd="url(#arrowAmber)" />
                      {/* Horizontal vx component */}
                      <line x1={curPxX} y1={curPxY} x2={vxEnd} y2={curPxY} stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrowCyan)" />
                      {/* Vertical vy component */}
                      <line x1={curPxX} y1={curPxY} x2={curPxX} y2={vyEnd} stroke="#F43F5E" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#arrowRose)" />

                      <text x={vxEnd + 6} y={vyEnd} fill="#FBBF24" fontSize="10" fontWeight="bold" fontFamily="monospace">
                        v={projMetrics.curSpeed.toFixed(1)} m/s
                      </text>
                    </g>
                  );
                })()
              )}

              {/* ── VECTOR ADDITION TAB SVG ──────────────────────────────── */}
              {tab === 'vectors' && (
                (() => {
                  const ox = svgWidth / 2 - 20;
                  const oy = svgHeight / 2 + 30;
                  const scale = 22;

                  const axPx = ox + vectorMetrics.Ax * scale;
                  const ayPx = oy - vectorMetrics.Ay * scale;

                  const bxPx = ox + vectorMetrics.Bx * scale;
                  const byPx = oy - vectorMetrics.By * scale;

                  const rxPx = ox + vectorMetrics.Rx * scale;
                  const ryPx = oy - vectorMetrics.Ry * scale;

                  return (
                    <g>
                      {/* Cartesian Grid Axes */}
                      <line x1={20} y1={oy} x2={svgWidth - 20} y2={oy} stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3" />
                      <line x1={ox} y1={20} x2={ox} y2={svgHeight - 20} stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3" />
                      <text x={svgWidth - 25} y={oy - 8} fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">+x</text>
                      <text x={ox + 8} y={30} fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">+y</text>

                      {/* Parallelogram Ghost Lines */}
                      <line x1={axPx} y1={ayPx} x2={rxPx} y2={ryPx} stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1" strokeDasharray="3 3" />
                      <line x1={bxPx} y1={byPx} x2={rxPx} y2={ryPx} stroke="rgba(244, 63, 94, 0.4)" strokeWidth="1" strokeDasharray="3 3" />

                      {/* Vector A (Cyan) */}
                      <line x1={ox} y1={oy} x2={axPx} y2={ayPx} stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#arrowCyan)" />
                      <text x={(ox + axPx) / 2 - 8} y={(oy + ayPx) / 2 - 8} fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">
                        A={vecA}
                      </text>

                      {/* Vector B (Rose) */}
                      <line x1={ox} y1={oy} x2={bxPx} y2={byPx} stroke="#F43F5E" strokeWidth="2.5" markerEnd="url(#arrowRose)" />
                      <text x={(ox + bxPx) / 2 - 8} y={(oy + byPx) / 2 - 8} fill="#F43F5E" fontSize="11" fontWeight="bold" fontFamily="monospace">
                        B={vecB}
                      </text>

                      {/* Resultant Vector R = A + B (Amber Gold) */}
                      <line x1={ox} y1={oy} x2={rxPx} y2={ryPx} stroke="#F59E0B" strokeWidth="3.5" markerEnd="url(#arrowAmber)" />
                      <text x={rxPx + 8} y={ryPx} fill="#F59E0B" fontSize="12" fontWeight="bold" fontFamily="monospace">
                        R={vectorMetrics.R.toFixed(2)} (θ={vectorMetrics.angleR.toFixed(1)}°)
                      </text>

                      {/* Origin Dot */}
                      <circle cx={ox} cy={oy} r="4" fill="#FFFFFF" />
                    </g>
                  );
                })()
              )}

              {/* ── CIRCULAR MOTION TAB SVG ──────────────────────────────── */}
              {tab === 'circular' && (
                (() => {
                  const cx = svgWidth / 2;
                  const cy = svgHeight / 2;
                  const pxRadius = 100; // mapped visual radius

                  const rad = (circAngleDeg * Math.PI) / 180;
                  const pxX = cx + pxRadius * Math.cos(rad);
                  const pxY = cy - pxRadius * Math.sin(rad);

                  // Tangential velocity vector endpoints
                  const vLen = 45;
                  const vxEnd = pxX - vLen * Math.sin(rad);
                  const vyEnd = pxY - vLen * Math.cos(rad);

                  // Centripetal acceleration vector endpoints (towards center)
                  const aLen = 50;
                  const axEnd = pxX - aLen * Math.cos(rad);
                  const ayEnd = pxY + aLen * Math.sin(rad);

                  return (
                    <g>
                      {/* Circular Orbit Path */}
                      <circle cx={cx} cy={cy} r={pxRadius} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeDasharray="4 4" />

                      {/* Axes */}
                      <line x1={cx - pxRadius - 25} y1={cy} x2={cx + pxRadius + 25} y2={cy} stroke="rgba(255,255,255,0.1)" />
                      <line x1={cx} y1={cy - pxRadius - 25} x2={cx} y2={cy + pxRadius + 25} stroke="rgba(255,255,255,0.1)" />

                      {/* Radius Vector r (Cyan) */}
                      <line x1={cx} y1={cy} x2={pxX} y2={pxY} stroke="#38BDF8" strokeWidth="2" markerEnd="url(#arrowCyan)" />
                      <text x={(cx + pxX) / 2 + 6} y={(cy + pxY) / 2 - 4} fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">
                        r={circRadius}m
                      </text>

                      {/* Inward Centripetal Acceleration Vector a_c (Rose) */}
                      <line x1={pxX} y1={pxY} x2={axEnd} y2={ayEnd} stroke="#F43F5E" strokeWidth="2.5" markerEnd="url(#arrowRose)" />
                      <text x={axEnd - 6} y={ayEnd + 14} fill="#F43F5E" fontSize="10" fontWeight="bold" fontFamily="monospace">
                        a_c = {circMetrics.ac.toFixed(1)} m/s²
                      </text>

                      {/* Tangential Velocity Vector v (Amber) */}
                      <line x1={pxX} y1={pxY} x2={vxEnd} y2={vyEnd} stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arrowAmber)" />
                      <text x={vxEnd + 6} y={vyEnd} fill="#FBBF24" fontSize="10" fontWeight="bold" fontFamily="monospace">
                        v={circMetrics.v.toFixed(1)} m/s
                      </text>

                      {/* Orbiting Particle */}
                      <circle cx={pxX} cy={pxY} r="7" fill="#FBBF24" stroke="#040611" strokeWidth="2" />

                      {/* Center of Circle */}
                      <circle cx={cx} cy={cy} r="4" fill="#FFFFFF" />
                      <text x={cx - 10} y={cy + 18} fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="monospace">Center</text>
                    </g>
                  );
                })()
              )}
            </svg>
          </div>

          {/* Educational Caption */}
          <div className="mt-2 text-xs text-white/70 bg-white/5 rounded-lg p-2.5 border border-white/10 flex items-start gap-2 font-sans">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-[11px] leading-relaxed">
              {tab === 'projectile' && (
                <span>
                  <strong>Parabolic Trajectory Insights:</strong> Horizontal velocity (<InlineMath math="v_x = u\cos\theta" />)
                  remains constant throughout flight. Vertical velocity (<InlineMath math="v_y = u\sin\theta - gt" />)
                  vanishes at apex (<InlineMath math="t_H = \frac{u\sin\theta}{g}" />), where overall speed reaches its minimum{' '}
                  <InlineMath math="v_{\min} = u\cos\theta" />.
                </span>
              )}
              {tab === 'vectors' && (
                <span>
                  <strong>Parallelogram Addition Law:</strong> Resultant <InlineMath math="\vec R = \vec A + \vec B" /> forms the
                  co-initial diagonal. Magnitude obeys <InlineMath math="R = \sqrt{A^2 + B^2 + 2AB\cos\theta}" />, while the cross
                  diagonal represents vector difference <InlineMath math="\vec D = \vec A - \vec B" />.
                </span>
              )}
              {tab === 'circular' && (
                <span>
                  <strong>Perpendicularity in Circular Motion:</strong> Tangential velocity vector{' '}
                  <InlineMath math="\vec v = r\omega\hat\theta" /> is strictly perpendicular to radius vector{' '}
                  <InlineMath math="\vec r" /> (<InlineMath math="\vec v \cdot \vec r = 0" />). Centripetal acceleration{' '}
                  <InlineMath math="\vec a_c = -\omega^2\vec r" /> points directly inward to center, making{' '}
                  <InlineMath math="\vec a_c \perp \vec v" />.
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── Dynamic Metrics & Controls Dashboard ────────────────────────── */}
        <div className="lg:col-span-4 space-y-3 font-sans">
          {/* Readout Metrics Panel */}
          <div className="p-3.5 rounded-xl bg-[#040611] border border-amber-500/20 space-y-3">
            <span className="text-white/60 font-mono text-[11px] uppercase tracking-wider font-bold block">
              Real-Time Dynamic Metrics
            </span>

            {/* Projectile Metrics Grid */}
            {tab === 'projectile' && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Flight Time (T)</span>
                  <span className="text-sm font-bold font-mono text-amber-300">
                    {projMetrics.tFlight.toFixed(2)} <span className="text-[10px] text-white/50">s</span>
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Horizontal Range (R)</span>
                  <span className="text-sm font-bold font-mono text-emerald-400">
                    {projMetrics.range.toFixed(2)} <span className="text-[10px] text-white/50">m</span>
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Max Rise (H)</span>
                  <span className="text-sm font-bold font-mono text-rose-300">
                    {projMetrics.H.toFixed(2)} <span className="text-[10px] text-white/50">m</span>
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Speed at t={projMetrics.tEval.toFixed(1)}s</span>
                  <span className="text-sm font-bold font-mono text-sky-400">
                    {projMetrics.curSpeed.toFixed(2)} <span className="text-[10px] text-white/50">m/s</span>
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Horiz Velocity (vx)</span>
                  <span className="text-xs font-bold font-mono text-white/90">
                    {projMetrics.ux.toFixed(2)} m/s
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Vert Velocity (vy)</span>
                  <span className="text-xs font-bold font-mono text-white/90">
                    {projMetrics.curVy.toFixed(2)} m/s
                  </span>
                </div>
              </div>
            )}

            {/* Vector Metrics Grid */}
            {tab === 'vectors' && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Resultant Mag (R)</span>
                  <span className="text-sm font-bold font-mono text-amber-300">
                    {vectorMetrics.R.toFixed(2)}
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Resultant Angle (φ)</span>
                  <span className="text-sm font-bold font-mono text-sky-400">
                    {vectorMetrics.angleR.toFixed(1)}°
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Difference Mag |A-B|</span>
                  <span className="text-sm font-bold font-mono text-rose-300">
                    {vectorMetrics.D.toFixed(2)}
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Included Angle (θ)</span>
                  <span className="text-sm font-bold font-mono text-emerald-400">
                    {vectorMetrics.includedAngle.toFixed(1)}°
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Components of A</span>
                  <span className="text-[11px] font-mono text-white/80">
                    ({vectorMetrics.Ax.toFixed(1)}, {vectorMetrics.Ay.toFixed(1)})
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Components of B</span>
                  <span className="text-[11px] font-mono text-white/80">
                    ({vectorMetrics.Bx.toFixed(1)}, {vectorMetrics.By.toFixed(1)})
                  </span>
                </div>
              </div>
            )}

            {/* Circular Metrics Grid */}
            {tab === 'circular' && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Linear Speed (v = rω)</span>
                  <span className="text-sm font-bold font-mono text-amber-300">
                    {circMetrics.v.toFixed(2)} <span className="text-[10px] text-white/50">m/s</span>
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Centripetal Accel (ac)</span>
                  <span className="text-sm font-bold font-mono text-rose-300">
                    {circMetrics.ac.toFixed(2)} <span className="text-[10px] text-white/50">m/s²</span>
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Time Period (T)</span>
                  <span className="text-sm font-bold font-mono text-sky-400">
                    {circMetrics.T.toFixed(2)} <span className="text-[10px] text-white/50">s</span>
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Frequency (f)</span>
                  <span className="text-sm font-bold font-mono text-emerald-400">
                    {circMetrics.f.toFixed(2)} <span className="text-[10px] text-white/50">Hz</span>
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Chord Displacement</span>
                  <span className="text-[11px] font-mono text-white/80">
                    {circMetrics.chordDisp.toFixed(2)} m
                  </span>
                </div>

                <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/40 block text-[10px]">Arc Path Length</span>
                  <span className="text-[11px] font-mono text-white/80">
                    {circMetrics.arcDist.toFixed(2)} m
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Sliders Panel */}
          <div className="p-3.5 rounded-xl bg-[#040611] border border-white/10 space-y-3">
            <span className="text-white/60 font-mono text-[11px] uppercase tracking-wider font-bold block">
              Parameter Controls
            </span>

            {/* Projectile Controls */}
            {tab === 'projectile' && (
              <div className="space-y-2.5">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Launch Speed (u)</span>
                    <span className="text-amber-400 font-bold">{projU} m/s</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="40"
                    step="1"
                    value={projU}
                    onChange={(e) => setProjU(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Launch Angle (θ)</span>
                    <span className="text-amber-400 font-bold">{projAngle}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    step="1"
                    value={projAngle}
                    onChange={(e) => setProjAngle(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Launch Height (h₀)</span>
                    <span className="text-sky-400 font-bold">{projH0} m</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="30"
                    step="2"
                    value={projH0}
                    onChange={(e) => setProjH0(parseFloat(e.target.value))}
                    className="w-full accent-sky-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Evaluation Time (t)</span>
                    <span className="text-emerald-400 font-bold">{projMetrics.tEval.toFixed(2)} s</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={Math.max(projMetrics.tFlight, 0.5)}
                    step="0.05"
                    value={projTime}
                    onChange={(e) => setProjTime(parseFloat(e.target.value))}
                    className="w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Vector Controls */}
            {tab === 'vectors' && (
              <div className="space-y-2.5">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Magnitude A</span>
                    <span className="text-sky-400 font-bold">{vecA}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.5"
                    value={vecA}
                    onChange={(e) => setVecA(parseFloat(e.target.value))}
                    className="w-full accent-sky-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Angle A (θ_A)</span>
                    <span className="text-sky-400 font-bold">{angleA}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    step="5"
                    value={angleA}
                    onChange={(e) => setAngleA(parseFloat(e.target.value))}
                    className="w-full accent-sky-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Magnitude B</span>
                    <span className="text-rose-400 font-bold">{vecB}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.5"
                    value={vecB}
                    onChange={(e) => setVecB(parseFloat(e.target.value))}
                    className="w-full accent-rose-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Angle B (θ_B)</span>
                    <span className="text-rose-400 font-bold">{angleB}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    step="5"
                    value={angleB}
                    onChange={(e) => setAngleB(parseFloat(e.target.value))}
                    className="w-full accent-rose-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Circular Controls */}
            {tab === 'circular' && (
              <div className="space-y-2.5">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Radius (r)</span>
                    <span className="text-sky-400 font-bold">{circRadius} m</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.25"
                    value={circRadius}
                    onChange={(e) => setCircRadius(parseFloat(e.target.value))}
                    className="w-full accent-sky-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Angular Speed (ω)</span>
                    <span className="text-amber-400 font-bold">{circOmega.toFixed(2)} rad/s</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="5"
                    step="0.1"
                    value={circOmega}
                    onChange={(e) => setCircOmega(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/70">Orbit Position (Angle θ)</span>
                    <span className="text-emerald-400 font-bold">{circAngleDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    step="5"
                    value={circAngleDeg}
                    onChange={(e) => setCircAngleDeg(parseFloat(e.target.value))}
                    className="w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
