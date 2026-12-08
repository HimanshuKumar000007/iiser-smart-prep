import React, { useMemo, useState } from 'react';
import { BlockMath } from '../../MathView';
import { analyzeDepressedCubic } from '../../aodEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

export const MonotonicitySignChartLab: React.FC = () => {
  const [mode, setMode] = useState<'cubic' | 'disconnected'>('cubic');
  const [paramA, setParamA] = useState<number>(3);
  const [xProbe, setXProbe] = useState<number>(0.5);

  const cubic = useMemo(() => analyzeDepressedCubic(paramA, xProbe), [paramA, xProbe]);

  // SVG setup
  const W = 450;
  const H = 265;
  const padL = 38;
  const padR = 16;
  const plotW = W - padL - padR;
  const xMin = -2.8;
  const xMax = 2.8;
  const toSx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;

  // Top panel y = f(x), Middle panel y = f'(x), Bottom strip = Sign Chart
  const topY0 = 14;
  const topH = 104;
  const midY0 = 132;
  const midH = 82;
  const barY0 = 228;

  const yMinTop = -5;
  const yMaxTop = 5;
  const yMinMid = -6;
  const yMaxMid = 12;

  const toTopY = (y: number) => topY0 + topH - ((y - yMinTop) / (yMaxTop - yMinTop)) * topH;
  const toMidY = (y: number) => midY0 + midH - ((y - yMinMid) / (yMaxMid - yMinMid)) * midH;

  const evalF = (x: number): number | null => {
    if (mode === 'disconnected') return Math.abs(x) > 0.08 ? -1 / x : null;
    return x * x * x - paramA * x;
  };
  const evalF1 = (x: number): number | null => {
    if (mode === 'disconnected') return Math.abs(x) > 0.08 ? 1 / (x * x) : null;
    return 3 * x * x - paramA;
  };

  const buildCurve = (fn: (x: number) => number | null, mapY: (y: number) => number, yLo: number, yHi: number) => {
    const segs: string[] = [];
    let started = false;
    let prevY: number | null = null;
    for (let i = 0; i <= 180; i++) {
      const x = xMin + (i / 180) * (xMax - xMin);
      const y = fn(x);
      if (y === null || !Number.isFinite(y) || y < yLo - 2 || y > yHi + 2) {
        started = false;
        prevY = null;
        continue;
      }
      if (prevY !== null && Math.abs(y - prevY) > (yHi - yLo) * 0.65) {
        started = false;
      }
      segs.push(`${started ? 'L' : 'M'} ${toSx(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
      started = true;
      prevY = y;
    }
    return segs.join(' ');
  };

  const fPath = useMemo(() => buildCurve(evalF, toTopY, yMinTop, yMaxTop), [mode, paramA]);
  const f1Path = useMemo(() => buildCurve(evalF1, toMidY, yMinMid, yMaxMid), [mode, paramA]);

  const intervals = useMemo(() => {
    if (mode === 'disconnected') {
      return [
        { label: '(-∞, 0)', xStart: null, xEnd: 0, sign: '+' as const, behaviour: 'Increasing' as const },
        { label: '(0, +∞)', xStart: 0, xEnd: null, sign: '+' as const, behaviour: 'Increasing' as const },
      ];
    }
    return cubic.intervals;
  }, [mode, cubic]);

  const probeY = evalF(xProbe);
  const probeF1 = evalF1(xProbe);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 11 Lab · First-Derivative Sign Chart &amp; Monotonicity
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Cubic Sign Transitions, Isolated Zeros &amp; Disconnected Domain Trap
          </h4>
        </div>

        <div className="flex gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            type="button"
            onClick={() => setMode('cubic')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer ${
              mode === 'cubic'
                ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Cubic x³ − ax
          </button>
          <button
            type="button"
            onClick={() => setMode('disconnected')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer ${
              mode === 'disconnected'
                ? 'bg-rose-500/25 text-rose-200 border border-rose-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Trap: −1/x (Domain Gap)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono">
            <defs>
              <clipPath id="mono-top-clip">
                <rect x={padL} y={topY0} width={plotW} height={topH} />
              </clipPath>
              <clipPath id="mono-mid-clip">
                <rect x={padL} y={midY0} width={plotW} height={midH} />
              </clipPath>
            </defs>

            {/* Shaded Monotonicity Regions on Top Panel */}
            {intervals.map((iv, idx) => {
              const x1 = iv.xStart === null ? xMin : Math.max(xMin, iv.xStart);
              const x2 = iv.xEnd === null ? xMax : Math.min(xMax, iv.xEnd);
              if (x2 <= x1) return null;
              return (
                <rect
                  key={idx}
                  x={toSx(x1)}
                  y={topY0}
                  width={toSx(x2) - toSx(x1)}
                  height={topH}
                  fill={iv.sign === '+' ? '#10b981' : '#f43f5e'}
                  fillOpacity={0.11}
                />
              );
            })}

            {/* Top Panel f(x) */}
            <rect x={padL} y={topY0} width={plotW} height={topH} fill="none" stroke="rgba(255,255,255,0.08)" />
            <line x1={padL} y1={toTopY(0)} x2={padL + plotW} y2={toTopY(0)} stroke="#334155" strokeWidth={1} />
            <line x1={toSx(0)} y1={topY0} x2={toSx(0)} y2={topY0 + topH} stroke="#334155" strokeWidth={1} />
            <g clipPath="url(#mono-top-clip)">
              <path d={fPath} fill="none" stroke="#38bdf8" strokeWidth={2.5} />
            </g>
            {mode === 'cubic' &&
              cubic.criticalPoints.map((cp, idx) => (
                <circle key={idx} cx={toSx(cp.x)} cy={toTopY(cp.y)} r={4.5} fill="#fbbf24" stroke="#070A18" strokeWidth={1.4} />
              ))}
            {probeY !== null && probeY >= yMinTop && probeY <= yMaxTop && (
              <circle cx={toSx(xProbe)} cy={toTopY(probeY)} r={4} fill="#ffffff" />
            )}
            <text x={padL + 6} y={topY0 + 13} fill="#38bdf8" fontSize="9.5" fontWeight="bold">
              f(x) (Emerald: Increasing, Rose: Decreasing)
            </text>

            {/* Middle Panel f'(x) */}
            <rect x={padL} y={midY0} width={plotW} height={midH} fill="rgba(0,0,0,0.22)" stroke="rgba(255,255,255,0.08)" />
            <line x1={padL} y1={toMidY(0)} x2={padL + plotW} y2={toMidY(0)} stroke="#94a3b8" strokeWidth={1} />
            <g clipPath="url(#mono-mid-clip)">
              <path d={f1Path} fill="none" stroke="#f59e0b" strokeWidth={2.2} />
            </g>
            {probeF1 !== null && probeF1 >= yMinMid && probeF1 <= yMaxMid && (
              <circle cx={toSx(xProbe)} cy={toMidY(probeF1)} r={4} fill="#fbbf24" />
            )}
            <text x={padL + 6} y={midY0 + 12} fill="#f59e0b" fontSize="9.5" fontWeight="bold">
              f&apos;(x) Sign Curve
            </text>

            {/* Bottom 1D Sign Chart Strip */}
            {intervals.map((iv, idx) => {
              const x1 = iv.xStart === null ? xMin : Math.max(xMin, iv.xStart);
              const x2 = iv.xEnd === null ? xMax : Math.min(xMax, iv.xEnd);
              if (x2 <= x1) return null;
              const sx1 = toSx(x1);
              const sx2 = toSx(x2);
              return (
                <g key={`bar-${idx}`}>
                  <rect
                    x={sx1 + 1}
                    y={barY0}
                    width={Math.max(2, sx2 - sx1 - 2)}
                    height={22}
                    rx={4}
                    fill={iv.sign === '+' ? 'rgba(16,185,129,0.22)' : 'rgba(244,63,94,0.22)'}
                    stroke={iv.sign === '+' ? '#10b981' : '#f43f5e'}
                    strokeWidth={1.2}
                  />
                  <text
                    x={(sx1 + sx2) / 2}
                    y={barY0 + 14}
                    textAnchor="middle"
                    fill={iv.sign === '+' ? '#6ee7b7' : '#fda4af'}
                    fontSize="10"
                    fontWeight="bold"
                  >
                    {iv.sign === '+' ? '+ (↗)' : '− (↘)'}
                  </text>
                </g>
              );
            })}

            {/* Vertical Probe Cursor */}
            <line x1={toSx(xProbe)} y1={topY0} x2={toSx(xProbe)} y2={barY0 + 22} stroke="#22d3ee" strokeDasharray="3 3" strokeWidth={1.2} />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10">
            <BlockMath
              math={
                mode === 'cubic'
                  ? `f(x) = x^3 - (${fmtNum(paramA, 1)})x, \\; f'(x) = 3x^2 - (${fmtNum(paramA, 1)})`
                  : String.raw`f(x) = -\frac{1}{x}, \quad f'(x) = \frac{1}{x^2} > 0 \; (\forall x \neq 0)`
              }
              className="!my-1 !py-2"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            {mode === 'cubic' && (
              <>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-amber-300 font-bold">Parameter a:</span>
                    <span className="text-white font-bold">a = {fmtNum(paramA, 1)}</span>
                  </div>
                  <input
                    type="range"
                    min="-3"
                    max="6"
                    step="0.5"
                    value={paramA}
                    onChange={(e) => setParamA(parseFloat(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
                <div className="flex flex-wrap gap-1">
                  {[
                    { lbl: 'a=3 (2 Extrema)', v: 3 },
                    { lbl: 'a=0 (x³ Trap)', v: 0 },
                    { lbl: 'a=-2 (Always ↗)', v: -2 },
                  ].map((b) => (
                    <button
                      key={b.lbl}
                      type="button"
                      onClick={() => setParamA(b.v)}
                      className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] text-white/75 cursor-pointer"
                    >
                      {b.lbl}
                    </button>
                  ))}
                </div>
              </>
            )}

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-cyan-300 font-bold">Probe x:</span>
                <span className="text-white font-bold">{fmtNum(xProbe, 2)}</span>
              </div>
              <input
                type="range"
                min="-2.4"
                max="2.4"
                step="0.05"
                value={xProbe}
                onChange={(e) => setXProbe(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1.5 text-[11px]">
            <div className="text-cyan-300 font-bold">Intervals &amp; Diagnostics:</div>
            {intervals.map((iv, idx) => (
              <div key={idx} className="flex justify-between">
                <span className="text-slate-300">{iv.label}:</span>
                <span className={iv.sign === '+' ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'}>
                  {iv.behaviour} ({iv.sign})
                </span>
              </div>
            ))}
            {mode === 'disconnected' && (
              <div className="pt-1 border-t border-white/10 text-rose-300 font-sans">
                Warning: f(−1) = 1 &gt; f(1) = −1! Never merge (−∞, 0) and (0, ∞) across an asymptote!
              </div>
            )}
            {mode === 'cubic' && Math.abs(paramA) < 1e-6 && (
              <div className="pt-1 border-t border-white/10 text-amber-300 font-sans">
                Note: f&apos;(0) = 0 is an isolated zero, so f(x) = x³ is STILL strictly increasing on all of ℝ!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
