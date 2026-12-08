import React, { useState, useMemo } from 'react';
import {
  Activity,
  RotateCcw,
  Sliders,
  Play,
  Pause,
  Info,
  TrendingUp,
  Compass,
  ArrowRight,
  Maximize2
} from 'lucide-react';
import { InlineMath } from './MathView';

type GraphMode = 'xt' | 'vt' | 'at' | 'reversal';

export function InteractiveMotionGraph() {
  const [mode, setMode] = useState<GraphMode>('vt');
  const [u, setU] = useState<number>(10); // m/s
  const [a, setA] = useState<number>(-5); // m/s^2
  const [tMax, setTMax] = useState<number>(4); // s
  const [x0, setX0] = useState<number>(0); // m
  const [curT, setCurT] = useState<number>(4); // current evaluation time

  // Quick Presets
  const applyPreset = (presetName: string) => {
    switch (presetName) {
      case 'reversal':
        setU(10);
        setA(-5);
        setTMax(4);
        setCurT(4);
        setX0(0);
        break;
      case 'accel':
        setU(2);
        setA(3);
        setTMax(4);
        setCurT(4);
        setX0(0);
        break;
      case 'uniform':
        setU(6);
        setA(0);
        setTMax(5);
        setCurT(5);
        setX0(0);
        break;
      case 'gravity':
        setU(19.6);
        setA(-9.8);
        setTMax(4);
        setCurT(4);
        setX0(0);
        break;
      case 'braking':
        setU(20);
        setA(-4);
        setTMax(6);
        setCurT(5);
        setX0(0);
        break;
    }
  };

  // Kinematic calculations at evaluation time curT
  const metrics = useMemo(() => {
    const t = curT;
    const v = u + a * t;
    const s = u * t + 0.5 * a * t * t;
    const x = x0 + s;

    // Turning point analysis
    let tTurn: number | null = null;
    let hasTurned = false;
    let distance = 0;

    if (a !== 0 && u * a < 0) {
      tTurn = -u / a;
      if (tTurn > 0 && tTurn < t) {
        hasTurned = true;
        const sTurn = u * tTurn + 0.5 * a * tTurn * tTurn;
        distance = Math.abs(sTurn) + Math.abs(s - sTurn);
      } else {
        distance = Math.abs(s);
      }
    } else {
      distance = Math.abs(s);
    }

    const stoppingDistance = a !== 0 && u * a < 0 ? (u * u) / (2 * Math.abs(a)) : null;
    const stoppingTime = a !== 0 && u * a < 0 ? Math.abs(u / a) : null;
    const avgVelocity = t > 0 ? s / t : u;
    const avgSpeed = t > 0 ? distance / t : Math.abs(u);

    return {
      v,
      s,
      x,
      tTurn,
      hasTurned,
      distance,
      stoppingDistance,
      stoppingTime,
      avgVelocity,
      avgSpeed
    };
  }, [u, a, curT, x0]);

  // SVG coordinate system mapping
  const svgWidth = 640;
  const svgHeight = 320;
  const padLeft = 60;
  const padRight = 30;
  const padTop = 30;
  const padBottom = 45;

  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;

  // Compute domain & range for plotting
  const plotData = useMemo(() => {
    const steps = 100;
    const times: number[] = [];
    const values: number[] = [];

    const duration = Math.max(tMax, curT, 1);

    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * duration;
      times.push(t);

      if (mode === 'xt') {
        values.push(x0 + u * t + 0.5 * a * t * t);
      } else if (mode === 'vt' || mode === 'reversal') {
        values.push(u + a * t);
      } else if (mode === 'at') {
        values.push(a);
      }
    }

    let minVal = Math.min(0, ...values);
    let maxVal = Math.max(0, ...values);

    // Padding range to avoid edge clipping
    const rangeSpan = maxVal - minVal || 10;
    minVal -= rangeSpan * 0.15;
    maxVal += rangeSpan * 0.15;

    // Coordinate converters
    const toSvgX = (t: number) => padLeft + (t / duration) * plotWidth;
    const toSvgY = (val: number) => padTop + plotHeight - ((val - minVal) / (maxVal - minVal)) * plotHeight;
    const yZero = toSvgY(0);

    // SVG path string for the curve
    const pathD = times
      .map((t, idx) => {
        const sx = toSvgX(t);
        const sy = toSvgY(values[idx]);
        return `${idx === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(' ');

    return {
      times,
      values,
      minVal,
      maxVal,
      duration,
      toSvgX,
      toSvgY,
      yZero,
      pathD
    };
  }, [mode, u, a, tMax, curT, x0, plotWidth, plotHeight]);

  return (
    <div className="rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-5 shadow-2xl">
      {/* ── Visualizer Header ────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-base sm:text-lg">Interactive Kinematics Visualizer</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                1D Real-Time Engine
              </span>
            </div>
            <p className="text-xs text-white/50">
              Live mathematical simulation of position, velocity, signed area, turning points, and acceleration
            </p>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#040611] border border-white/10">
          <button
            onClick={() => setMode('vt')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'vt'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            v-t (Area & Slope)
          </button>
          <button
            onClick={() => setMode('xt')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'xt'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            x-t (Position & Tangent)
          </button>
          <button
            onClick={() => setMode('at')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'at'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            a-t (Accel & Jerk)
          </button>
          <button
            onClick={() => setMode('reversal')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mode === 'reversal'
                ? 'bg-rose-500 text-white shadow-md'
                : 'text-rose-400/80 hover:text-rose-300 hover:bg-rose-500/10'
            }`}
          >
            Turnaround & Braking
          </button>
        </div>
      </div>

      {/* ── Preset Bar ───────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-white/40 font-mono text-[11px] uppercase tracking-wider flex items-center gap-1">
          <Compass className="w-3.5 h-3.5 text-amber-400" /> Presets:
        </span>
        <button
          onClick={() => applyPreset('reversal')}
          className="px-2.5 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 font-medium transition-all"
        >
          u=10, a=-5 (Turn at 2s)
        </button>
        <button
          onClick={() => applyPreset('accel')}
          className="px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-medium transition-all"
        >
          u=2, a=3 (Standard Accelerate)
        </button>
        <button
          onClick={() => applyPreset('uniform')}
          className="px-2.5 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 font-medium transition-all"
        >
          u=6, a=0 (Uniform Speed)
        </button>
        <button
          onClick={() => applyPreset('gravity')}
          className="px-2.5 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 font-medium transition-all"
        >
          u=19.6, g=9.8 (Upward Throw)
        </button>
        <button
          onClick={() => applyPreset('braking')}
          className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 font-medium transition-all"
        >
          u=20, a=-4 (Car Stopping)
        </button>
      </div>

      {/* ── Main Graph Plot + Live Data Display ─────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* SVG Plot Container */}
        <div className="lg:col-span-8 bg-[#040611] rounded-xl border border-white/10 p-3 sm:p-4 flex flex-col justify-between overflow-hidden relative">
          {/* Graph Legend & Status */}
          <div className="flex items-center justify-between text-xs text-white/60 mb-1 z-10">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 font-bold text-amber-400">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                {mode === 'xt' && 'x(t) Curve [m]'}
                {mode === 'vt' && 'v(t) Curve [m/s]'}
                {mode === 'at' && 'a(t) Curve [m/s²]'}
                {mode === 'reversal' && 'v(t) with Turning Point'}
              </span>

              {mode === 'vt' && (
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-emerald-400">
                  <span className="w-2 h-2 rounded bg-emerald-500/40 border border-emerald-400"></span>
                  Area = Displacement Δx
                </span>
              )}
            </div>

            <span className="text-[11px] font-mono text-white/40">
              Evaluated at t = {curT.toFixed(1)} s
            </span>
          </div>

          {/* SVG Render */}
          <div className="w-full aspect-[2/1] min-h-[220px] sm:min-h-[280px]">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-full select-none"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="positiveAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="negativeAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity="0.45" />
                </linearGradient>
                <linearGradient id="curveGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              {[-30, -20, -10, 0, 10, 20, 30, 40].map((val) => {
                if (val < plotData.minVal || val > plotData.maxVal) return null;
                const sy = plotData.toSvgY(val);
                return (
                  <g key={`grid-y-${val}`}>
                    <line
                      x1={padLeft}
                      y1={sy}
                      x2={svgWidth - padRight}
                      y2={sy}
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray={val === 0 ? 'none' : '3 3'}
                    />
                    <text
                      x={padLeft - 8}
                      y={sy + 4}
                      fill="rgba(255,255,255,0.4)"
                      fontSize="10"
                      fontFamily="monospace"
                      textAnchor="end"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Time Grid Lines */}
              {[1, 2, 3, 4, 5, 6, 7, 8].map((t) => {
                if (t > plotData.duration) return null;
                const sx = plotData.toSvgX(t);
                return (
                  <g key={`grid-x-${t}`}>
                    <line
                      x1={sx}
                      y1={padTop}
                      x2={sx}
                      y2={svgHeight - padBottom}
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={sx}
                      y={svgHeight - padBottom + 16}
                      fill="rgba(255,255,255,0.4)"
                      fontSize="10"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {t}s
                    </text>
                  </g>
                );
              })}

              {/* Zero Y Axis line */}
              <line
                x1={padLeft}
                y1={plotData.yZero}
                x2={svgWidth - padRight}
                y2={plotData.yZero}
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1.5"
              />

              {/* Shaded Areas for Velocity–Time mode */}
              {(mode === 'vt' || mode === 'reversal') && (
                <>
                  {/* Shaded area from t=0 to curT */}
                  {(() => {
                    const tEval = curT;
                    const xStart = plotData.toSvgX(0);
                    const xEnd = plotData.toSvgX(tEval);
                    const yStart = plotData.toSvgY(u);
                    const yEnd = plotData.toSvgY(u + a * tEval);
                    const y0 = plotData.yZero;

                    if (metrics.tTurn && metrics.tTurn > 0 && metrics.tTurn < tEval) {
                      // Two distinct triangles: Positive (above 0) and Negative (below 0)
                      const xTurn = plotData.toSvgX(metrics.tTurn);
                      return (
                        <g>
                          {/* Positive Region Triangle */}
                          <polygon
                            points={`${xStart},${y0} ${xStart},${yStart} ${xTurn},${y0}`}
                            fill="url(#positiveAreaGrad)"
                            stroke="#10B981"
                            strokeWidth="1"
                            strokeDasharray="2 2"
                          />
                          <text
                            x={(xStart + xTurn) / 2}
                            y={Math.min(yStart, y0) + Math.abs(yStart - y0) / 2}
                            fill="#34D399"
                            fontSize="10"
                            fontWeight="bold"
                            textAnchor="middle"
                          >
                            +Area (Forward)
                          </text>

                          {/* Negative Region Triangle */}
                          <polygon
                            points={`${xTurn},${y0} ${xEnd},${yEnd} ${xEnd},${y0}`}
                            fill="url(#negativeAreaGrad)"
                            stroke="#EF4444"
                            strokeWidth="1"
                            strokeDasharray="2 2"
                          />
                          <text
                            x={(xTurn + xEnd) / 2}
                            y={Math.max(yEnd, y0) - Math.abs(yEnd - y0) / 2}
                            fill="#F87171"
                            fontSize="10"
                            fontWeight="bold"
                            textAnchor="middle"
                          >
                            -Area (Backward)
                          </text>
                        </g>
                      );
                    } else {
                      // Single trapezoid / triangle
                      const isAbove = u + a * (tEval / 2) >= 0;
                      return (
                        <polygon
                          points={`${xStart},${y0} ${xStart},${yStart} ${xEnd},${yEnd} ${xEnd},${y0}`}
                          fill={isAbove ? 'url(#positiveAreaGrad)' : 'url(#negativeAreaGrad)'}
                          stroke={isAbove ? '#10B981' : '#EF4444'}
                          strokeWidth="1"
                          strokeDasharray="2 2"
                        />
                      );
                    }
                  })()}
                </>
              )}

              {/* Main Curve Path */}
              <path
                d={plotData.pathD}
                fill="none"
                stroke="url(#curveGrad)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Tangent Line for x-t mode at curT */}
              {mode === 'xt' && (
                (() => {
                  const t = curT;
                  const curVal = x0 + u * t + 0.5 * a * t * t;
                  const slopeVal = u + a * t; // dx/dt
                  const px = plotData.toSvgX(t);
                  const py = plotData.toSvgY(curVal);

                  // Tangent segment
                  const dtSpan = 1.0;
                  const t1 = Math.max(0, t - dtSpan);
                  const t2 = Math.min(plotData.duration, t + dtSpan);
                  const val1 = curVal + slopeVal * (t1 - t);
                  const val2 = curVal + slopeVal * (t2 - t);

                  return (
                    <g>
                      <line
                        x1={plotData.toSvgX(t1)}
                        y1={plotData.toSvgY(val1)}
                        x2={plotData.toSvgX(t2)}
                        y2={plotData.toSvgY(val2)}
                        stroke="#38BDF8"
                        strokeWidth="2"
                        strokeDasharray="4 2"
                      />
                      <text
                        x={px + 10}
                        y={py - 10}
                        fill="#38BDF8"
                        fontSize="10"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        Slope v = {slopeVal.toFixed(1)} m/s
                      </text>
                    </g>
                  );
                })()
              )}

              {/* Turning Point Marker (when v=0) */}
              {metrics.tTurn && metrics.tTurn <= plotData.duration && (
                (() => {
                  const tx = plotData.toSvgX(metrics.tTurn);
                  const ty = mode === 'xt'
                    ? plotData.toSvgY(x0 + u * metrics.tTurn + 0.5 * a * metrics.tTurn * metrics.tTurn)
                    : plotData.yZero;
                  return (
                    <g>
                      <line
                        x1={tx}
                        y1={padTop}
                        x2={tx}
                        y2={svgHeight - padBottom}
                        stroke="#F43F5E"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                      />
                      <circle cx={tx} cy={ty} r="5" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1.5" />
                      <text
                        x={tx}
                        y={padTop + 14}
                        fill="#F43F5E"
                        fontSize="10"
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        v = 0 (t = {metrics.tTurn.toFixed(2)}s)
                      </text>
                    </g>
                  );
                })()
              )}

              {/* Current Evaluation Point Indicator */}
              {(() => {
                const evalX = plotData.toSvgX(curT);
                let evalYVal = 0;
                if (mode === 'xt') evalYVal = metrics.x;
                else if (mode === 'vt' || mode === 'reversal') evalYVal = metrics.v;
                else if (mode === 'at') evalYVal = a;

                const evalY = plotData.toSvgY(evalYVal);

                return (
                  <g>
                    <line
                      x1={evalX}
                      y1={padTop}
                      x2={evalX}
                      y2={svgHeight - padBottom}
                      stroke="rgba(245, 158, 11, 0.6)"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <circle cx={evalX} cy={evalY} r="6" fill="#F59E0B" stroke="#040611" strokeWidth="2" />
                  </g>
                );
              })()}

              {/* Axis Labels */}
              <text
                x={svgWidth - padRight + 5}
                y={plotData.yZero + 4}
                fill="rgba(255,255,255,0.7)"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
              >
                t (s)
              </text>
              <text
                x={padLeft}
                y={padTop - 12}
                fill="rgba(255,255,255,0.7)"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {mode === 'xt' && 'x (m)'}
                {mode === 'vt' && 'v (m/s)'}
                {mode === 'at' && 'a (m/s²)'}
                {mode === 'reversal' && 'v (m/s)'}
              </text>
            </svg>
          </div>

          {/* Graphical Lesson Note */}
          <div className="mt-2 text-xs text-white/70 bg-white/5 rounded-lg p-2.5 border border-white/10 flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-[11px] leading-relaxed">
              {mode === 'vt' && (
                <span>
                  <strong>Velocity-Time Graph:</strong> The slope equals instantaneous acceleration (
                  <InlineMath math="a = \frac{dv}{dt}" /> = {a.toFixed(1)} m/s²). The signed area equals net
                  displacement (<InlineMath math="\Delta x = \int v\,dt" /> = {metrics.s.toFixed(1)} m), while the total
                  unsigned area gives total distance (<InlineMath math="D = \int |v|\,dt" /> = {metrics.distance.toFixed(1)} m).
                </span>
              )}
              {mode === 'xt' && (
                <span>
                  <strong>Position-Time Graph:</strong> The tangent slope equals instantaneous velocity (
                  <InlineMath math="v = \frac{dx}{dt}" /> = {metrics.v.toFixed(1)} m/s). Curvature indicates acceleration:
                  {a > 0 ? ' concave upward (smile) indicates a > 0.' : a < 0 ? ' concave downward (frown) indicates a < 0.' : ' straight line indicates zero acceleration.'}
                </span>
              )}
              {mode === 'at' && (
                <span>
                  <strong>Acceleration-Time Graph:</strong> For uniform acceleration, the graph is a horizontal line with zero
                  slope (<InlineMath math="\frac{da}{dt} = 0" />). The shaded area under the curve represents velocity change (
                  <InlineMath math="\Delta v = v - u" /> = {(metrics.v - u).toFixed(1)} m/s).
                </span>
              )}
              {mode === 'reversal' && (
                <span>
                  <strong>Direction Reversal & Divergence:</strong> Because initial velocity (<InlineMath math="u" /> = {u} m/s)
                  and acceleration (<InlineMath math="a" /> = {a} m/s²) have opposing signs, the particle stops at{' '}
                  <InlineMath math="t_{\text{turn}} = -\frac{u}{a}" /> = {metrics.tTurn?.toFixed(2)} s. After this instant,
                  displacement drops towards zero or negative, while total distance continues to rise monotonically!
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── Numeric Values & Live Dashboard Readouts ──────────────────── */}
        <div className="lg:col-span-4 space-y-3">
          <div className="p-3.5 rounded-xl bg-[#040611] border border-amber-500/20 space-y-3">
            <span className="text-white/60 font-mono text-[11px] uppercase tracking-wider font-bold">
              Dynamic Kinematic Metrics
            </span>

            {/* Computed Variables Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-white/40 block text-[10px]">Instantaneous Velocity (v)</span>
                <span className="text-base font-bold font-mono text-amber-300">
                  {metrics.v.toFixed(2)} <span className="text-xs text-white/50">m/s</span>
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-white/40 block text-[10px]">Net Displacement (Δx)</span>
                <span className="text-base font-bold font-mono text-sky-400">
                  {metrics.s.toFixed(2)} <span className="text-xs text-white/50">m</span>
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-white/40 block text-[10px]">Total Distance (D)</span>
                <span className="text-base font-bold font-mono text-emerald-400">
                  {metrics.distance.toFixed(2)} <span className="text-xs text-white/50">m</span>
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-white/40 block text-[10px]">Position Coordinate (x)</span>
                <span className="text-base font-bold font-mono text-purple-300">
                  {metrics.x.toFixed(2)} <span className="text-xs text-white/50">m</span>
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-white/40 block text-[10px]">Average Velocity (v_avg)</span>
                <span className="text-sm font-bold font-mono text-white/90">
                  {metrics.avgVelocity.toFixed(2)} <span className="text-[10px] text-white/50">m/s</span>
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-white/40 block text-[10px]">Average Speed (v_speed)</span>
                <span className="text-sm font-bold font-mono text-white/90">
                  {metrics.avgSpeed.toFixed(2)} <span className="text-[10px] text-white/50">m/s</span>
                </span>
              </div>
            </div>

            {/* Turning Point / Stopping Alert */}
            {metrics.tTurn !== null && metrics.tTurn > 0 && (
              <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-[11px] space-y-1">
                <div className="flex items-center justify-between text-rose-300 font-bold">
                  <span>Direction Reversal Instant</span>
                  <span className="font-mono">{metrics.tTurn.toFixed(2)} s</span>
                </div>
                <div className="text-white/60">
                  Stopping Distance:{' '}
                  <span className="text-white font-mono font-bold">
                    {metrics.stoppingDistance?.toFixed(2)} m
                  </span>
                </div>
                {metrics.hasTurned && (
                  <div className="text-rose-400 font-bold text-[10px] pt-0.5">
                    ⚠️ Turnaround occurred! Distance ({metrics.distance.toFixed(1)}m) exceeds displacement magnitude (|Δx| = {Math.abs(metrics.s).toFixed(1)}m).
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Sliders & Controls ────────────────────────────────────────── */}
          <div className="p-3.5 rounded-xl bg-[#040611] border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white/60 font-mono text-[11px] uppercase tracking-wider font-bold flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-amber-400" /> Parameter Controls
              </span>
              <button
                onClick={() => applyPreset('reversal')}
                className="text-[10px] text-amber-400/80 hover:text-amber-300 flex items-center gap-1 font-mono"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Initial Velocity Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/70">Initial Velocity (u)</span>
                <span className="text-amber-400 font-bold">{u} m/s</span>
              </div>
              <input
                type="range"
                min="-20"
                max="25"
                step="0.5"
                value={u}
                onChange={(e) => setU(parseFloat(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>

            {/* Acceleration Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/70">Acceleration (a)</span>
                <span className="text-amber-400 font-bold">{a} m/s²</span>
              </div>
              <input
                type="range"
                min="-12"
                max="12"
                step="0.5"
                value={a}
                onChange={(e) => setA(parseFloat(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>

            {/* Evaluation Time Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/70">Evaluation Time (t)</span>
                <span className="text-sky-400 font-bold">{curT.toFixed(1)} s</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="8"
                step="0.1"
                value={curT}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setCurT(val);
                  if (val > tMax) setTMax(Math.ceil(val));
                }}
                className="w-full accent-sky-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
