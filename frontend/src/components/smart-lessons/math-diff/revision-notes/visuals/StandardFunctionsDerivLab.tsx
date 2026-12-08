import React, { useMemo, useState } from 'react';
import { BlockMath } from '../../MathView';
import { differentiateAst, evalAst, powC, expB, unary, X } from '../../diffEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

type StdFnId = 'power' | 'exp' | 'lnabs' | 'sin' | 'cos' | 'tan';

export const StandardFunctionsDerivLab: React.FC = () => {
  const [fnId, setFnId] = useState<StdFnId>('power');
  const [powerN, setPowerN] = useState<number>(2);
  const [expA, setExpA] = useState<number>(2);
  const [x0, setX0] = useState<number>(1.0);

  const config = useMemo(() => {
    switch (fnId) {
      case 'power': {
        const ast = powC(X, powerN);
        const diff = differentiateAst(ast);
        return {
          title: `Power Rule: x^(${fmtNum(powerN, 1)})`,
          fxTex: `f(x) = x^{${fmtNum(powerN, 1)}}`,
          dfTex: `f'(x) = ${diff.derivativeTex}`,
          fn: (x: number) => evalAst(ast, x).value,
          df: (x: number) => (diff.derivativeAst ? evalAst(diff.derivativeAst, x).value : null),
          xDomain: (Number.isInteger(powerN) && powerN >= 0 ? [-2.6, 2.6] : [0.2, 3.2]) as [number, number],
          yRange: [-4, 6] as [number, number],
          domainLabel: Number.isInteger(powerN) && powerN >= 0 ? 'ℝ' : 'x > 0 (for real non-integer / negative power)',
        };
      }
      case 'exp': {
        const isE = Math.abs(expA - Math.E) < 0.03;
        const base = isE ? Math.E : expA;
        const ast = isE ? unary('exp', X) : expB(base, X);
        const diff = differentiateAst(ast);
        return {
          title: isE ? 'Natural Exponential e^x' : `General Exponential ${fmtNum(base, 2)}^x`,
          fxTex: isE ? 'f(x) = e^x' : `f(x) = ${fmtNum(base, 2)}^x`,
          dfTex: `f'(x) = ${diff.derivativeTex}`,
          fn: (x: number) => evalAst(ast, x).value,
          df: (x: number) => (diff.derivativeAst ? evalAst(diff.derivativeAst, x).value : null),
          xDomain: [-2.4, 2.4] as [number, number],
          yRange: [-2, 6] as [number, number],
          domainLabel: 'ℝ (slope scales by ln a; negative if 0 < a < 1!)',
        };
      }
      case 'lnabs': {
        const ast = unary('ln', unary('abs', X));
        return {
          title: 'Logarithm ln|x|',
          fxTex: String.raw`f(x) = \ln|x|`,
          dfTex: String.raw`f'(x) = \frac{1}{x}`,
          fn: (x: number) => evalAst(ast, x).value,
          df: (x: number) => (Math.abs(x) > 0.08 ? 1 / x : null),
          xDomain: [-3.2, 3.2] as [number, number],
          yRange: [-3.5, 3.5] as [number, number],
          domainLabel: 'x ≠ 0 (defined for BOTH x > 0 and x < 0)',
        };
      }
      case 'sin': {
        const ast = unary('sin', X);
        const diff = differentiateAst(ast);
        return {
          title: 'Sine',
          fxTex: String.raw`f(x) = \sin x`,
          dfTex: `f'(x) = ${diff.derivativeTex}`,
          fn: (x: number) => Math.sin(x),
          df: (x: number) => Math.cos(x),
          xDomain: [-3.5, 3.5] as [number, number],
          yRange: [-1.6, 1.6] as [number, number],
          domainLabel: 'ℝ (radian measure mandatory)',
        };
      }
      case 'cos': {
        const ast = unary('cos', X);
        const diff = differentiateAst(ast);
        return {
          title: 'Cosine',
          fxTex: String.raw`f(x) = \cos x`,
          dfTex: `f'(x) = ${diff.derivativeTex}`,
          fn: (x: number) => Math.cos(x),
          df: (x: number) => -Math.sin(x),
          xDomain: [-3.5, 3.5] as [number, number],
          yRange: [-1.6, 1.6] as [number, number],
          domainLabel: 'ℝ (co-function picks up negative sign)',
        };
      }
      case 'tan': {
        return {
          title: 'Tangent',
          fxTex: String.raw`f(x) = \tan x`,
          dfTex: String.raw`f'(x) = \sec^2 x`,
          fn: (x: number) => (Math.abs(Math.cos(x)) > 0.08 ? Math.tan(x) : null),
          df: (x: number) => (Math.abs(Math.cos(x)) > 0.08 ? 1 / (Math.cos(x) * Math.cos(x)) : null),
          xDomain: [-2.8, 2.8] as [number, number],
          yRange: [-4, 5] as [number, number],
          domainLabel: 'x ≠ (2k+1)π/2 (always strictly increasing on each branch)',
        };
      }
    }
  }, [fnId, powerN, expA]);

  // Clamp x0 inside domain safely
  const safeX0 = useMemo(() => {
    let x = Math.min(config.xDomain[1] - 0.1, Math.max(config.xDomain[0] + 0.1, x0));
    if (fnId === 'lnabs' && Math.abs(x) < 0.2) x = x >= 0 ? 0.25 : -0.25;
    if (fnId === 'tan' && Math.abs(Math.cos(x)) < 0.2) x = 0.8;
    return x;
  }, [x0, config.xDomain, fnId]);

  const y0 = config.fn(safeX0);
  const m0 = config.df(safeX0);

  const W = 450;
  const H = 260;
  const padL = 38;
  const padR = 16;
  const plotW = W - padL - padR;

  const [xMin, xMax] = config.xDomain;
  const [yMin, yMax] = config.yRange;
  const toSx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;

  // Stacked panels: top 110px for f(x), bottom 110px for f'(x)
  const topY0 = 14;
  const panelH = 104;
  const botY0 = 142;

  const toTopY = (y: number) => topY0 + panelH - ((y - yMin) / (yMax - yMin)) * panelH;
  const toBotY = (y: number) => botY0 + panelH - ((y - yMin) / (yMax - yMin)) * panelH;

  const buildPath = (fn: (x: number) => number | null, mapY: (y: number) => number) => {
    const segs: string[] = [];
    const steps = 180;
    let started = false;
    let prevY: number | null = null;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const y = fn(x);
      if (y === null || !Number.isFinite(y) || y < yMin - 1 || y > yMax + 1) {
        started = false;
        prevY = null;
        continue;
      }
      if (prevY !== null && Math.abs(y - prevY) > (yMax - yMin) * 0.65) {
        started = false;
      }
      segs.push(`${started ? 'L' : 'M'} ${toSx(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
      started = true;
      prevY = y;
    }
    return segs.join(' ');
  };

  const fPath = useMemo(() => buildPath(config.fn, toTopY), [config]);
  const dfPath = useMemo(() => buildPath(config.df, toBotY), [config]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 04 Lab · Synchronized f(x) vs f&apos;(x) Plotter
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Standard Algebraic, Trigonometric, Exponential &amp; Logarithmic Derivatives
          </h4>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {(
            [
              ['power', 'xⁿ'],
              ['exp', 'aˣ / eˣ'],
              ['lnabs', 'ln|x|'],
              ['sin', 'sin x'],
              ['cos', 'cos x'],
              ['tan', 'tan x'],
            ] as const
          ).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFnId(id)}
              className={`px-2 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition ${
                fnId === id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono">
            <defs>
              <clipPath id="std-top-clip">
                <rect x={padL} y={topY0} width={plotW} height={panelH} />
              </clipPath>
              <clipPath id="std-bot-clip">
                <rect x={padL} y={botY0} width={plotW} height={panelH} />
              </clipPath>
            </defs>

            {/* Top Panel f(x) */}
            <rect x={padL} y={topY0} width={plotW} height={panelH} fill="rgba(0,0,0,0.25)" stroke="rgba(255,255,255,0.08)" />
            <line x1={padL} y1={toTopY(0)} x2={padL + plotW} y2={toTopY(0)} stroke="#334155" strokeWidth={1} />
            <g clipPath="url(#std-top-clip)">
              <path d={fPath} fill="none" stroke="#38bdf8" strokeWidth={2.3} />
              {y0 !== null && m0 !== null && (
                <line
                  x1={toSx(safeX0 - 0.8)}
                  y1={toTopY(y0 - m0 * 0.8)}
                  x2={toSx(safeX0 + 0.8)}
                  y2={toTopY(y0 + m0 * 0.8)}
                  stroke="#fbbf24"
                  strokeWidth={2}
                />
              )}
            </g>
            {y0 !== null && (
              <circle cx={toSx(safeX0)} cy={toTopY(y0)} r={4} fill="#38bdf8" stroke="#fff" strokeWidth={1.2} />
            )}
            <text x={padL + 8} y={topY0 + 13} fill="#38bdf8" fontSize="10" fontWeight="bold">
              f(x) — Curve &amp; Slope Tangent
            </text>

            {/* Bottom Panel f'(x) */}
            <rect x={padL} y={botY0} width={plotW} height={panelH} fill="rgba(0,0,0,0.25)" stroke="rgba(255,255,255,0.08)" />
            <line x1={padL} y1={toBotY(0)} x2={padL + plotW} y2={toBotY(0)} stroke="#334155" strokeWidth={1} />
            <g clipPath="url(#std-bot-clip)">
              <path d={dfPath} fill="none" stroke="#f59e0b" strokeWidth={2.3} />
            </g>
            {m0 !== null && m0 >= yMin - 1 && m0 <= yMax + 1 && (
              <circle cx={toSx(safeX0)} cy={toBotY(m0)} r={4} fill="#f59e0b" stroke="#fff" strokeWidth={1.2} />
            )}
            <text x={padL + 8} y={botY0 + 13} fill="#f59e0b" fontSize="10" fontWeight="bold">
              f&apos;(x) — Height = Tangent Slope Above
            </text>

            {/* Shared vertical probe line */}
            <line
              x1={toSx(safeX0)}
              y1={topY0}
              x2={toSx(safeX0)}
              y2={botY0 + panelH}
              stroke="#10b981"
              strokeWidth={1.2}
              strokeDasharray="3 3"
            />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-center">
            <BlockMath math={`${config.fxTex} \\implies ${config.dfTex}`} className="!my-1 !py-2" />
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-emerald-300 font-bold">Probe x₀:</span>
                <span className="text-white font-bold">{fmtNum(safeX0, 2)}</span>
              </div>
              <input
                type="range"
                min={config.xDomain[0] + 0.15}
                max={config.xDomain[1] - 0.15}
                step="0.05"
                value={safeX0}
                onChange={(e) => setX0(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            {fnId === 'power' && (
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-cyan-300 font-bold">Exponent n:</span>
                  <span className="text-white font-bold">n = {fmtNum(powerN, 1)}</span>
                </div>
                <input
                  type="range"
                  min="-2"
                  max="4"
                  step="0.5"
                  value={powerN}
                  onChange={(e) => setPowerN(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            )}

            {fnId === 'exp' && (
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-cyan-300 font-bold">Base a:</span>
                  <span className="text-white font-bold">a = {fmtNum(expA, 2)}</span>
                </div>
                <input
                  type="range"
                  min="0.3"
                  max="4"
                  step="0.05"
                  value={expA}
                  onChange={(e) => setExpA(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => setExpA(Number(Math.E.toFixed(2)))}
                  className="w-full py-1 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-[11px] cursor-pointer"
                >
                  Set Base a = e ≈ 2.72 (where ln a = 1)
                </button>
              </div>
            )}
          </div>

          <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1.5 text-[11px]">
            <div className="flex justify-between text-cyan-300">
              <span>Function Value f(x₀):</span>
              <span className="font-bold">{y0 !== null ? fmtNum(y0, 4) : 'undef'}</span>
            </div>
            <div className="flex justify-between text-amber-300">
              <span>Derivative Slope f&apos;(x₀):</span>
              <span className="font-bold">{m0 !== null ? fmtNum(m0, 4) : 'undef'}</span>
            </div>
            <div className="pt-1 border-t border-white/10 text-emerald-300 font-sans">
              Domain: <span className="font-mono">{config.domainLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
