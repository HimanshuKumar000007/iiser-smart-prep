import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { fmtNum } from '../../limitsEngine';

export const IntermediateValueThmLab: React.FC = () => {
  const [isContinuousCurve, setIsContinuousCurve] = useState<boolean>(true);
  const [targetK, setTargetK] = useState<number>(0.0);

  // Interval [a, b] = [-1.5, 1.8]
  const a = -1.5;
  const b = 1.8;

  // Continuous curve: f(x) = x^3 - x - 1
  // At a = -1.5: f(-1.5) = -3.375 + 1.5 - 1 = -2.875
  // At b = 1.8: f(1.8) = 5.832 - 1.8 - 1 = 3.032
  const faCont = -2.875;
  const fbCont = 3.032;

  // Root finding for continuous f(x) = targetK via bisection
  const rootC = useMemo(() => {
    if (!isContinuousCurve) return null;
    let lo = a;
    let hi = b;
    const f = (x: number) => x * x * x - x - 1 - targetK;
    if (f(lo) * f(hi) > 0) return null;
    for (let iter = 0; iter < 40; iter++) {
      const mid = (lo + hi) / 2;
      if (Math.abs(f(mid)) < 1e-6) return mid;
      if (f(lo) * f(mid) < 0) hi = mid;
      else lo = mid;
    }
    return (lo + hi) / 2;
  }, [isContinuousCurve, targetK]);

  // SVG parameters
  const svgW = 450;
  const svgH = 220;
  const pad = { left: 45, right: 30, top: 20, bottom: 30 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const toX = (x: number) => pad.left + ((x - -2) / (2.5 - -2)) * plotW;
  const toY = (y: number) => pad.top + plotH - ((y - -3.5) / (3.5 - -3.5)) * plotH;

  // Continuous curve path
  const contPath = useMemo(() => {
    const pts: string[] = [];
    const steps = 80;
    for (let i = 0; i <= steps; i++) {
      const x = a + (i / steps) * (b - a);
      const y = x * x * x - x - 1;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      {/* Header & Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 08 Lab: Intermediate Value Theorem (IVT) Explorer
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Bolzano Root Existence &amp; Intermediate Value Attainment
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            onClick={() => setIsContinuousCurve(true)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
              isContinuousCurve
                ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Continuous Curve (IVT Holds)
          </button>
          <button
            onClick={() => setIsContinuousCurve(false)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
              !isContinuousCurve
                ? 'bg-rose-500/25 text-rose-200 border border-rose-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Discontinuous Jump (IVT Fails)
          </button>
        </div>
      </div>

      {/* SVG Canvas and Numerical Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto select-none font-mono">
            {/* Axes */}
            <line x1={pad.left} y1={toY(0)} x2={pad.left + plotW} y2={toY(0)} stroke="#334155" strokeWidth={1} />
            <line x1={toX(0)} y1={pad.top} x2={toX(0)} y2={pad.top + plotH} stroke="#334155" strokeWidth={1} />

            {/* Boundary Verticals x = a and x = b */}
            <line
              x1={toX(a)}
              y1={pad.top}
              x2={toX(a)}
              y2={pad.top + plotH}
              stroke="#64748b"
              strokeWidth={1}
              strokeDasharray="3 2"
            />
            <line
              x1={toX(b)}
              y1={pad.top}
              x2={toX(b)}
              y2={pad.top + plotH}
              stroke="#64748b"
              strokeWidth={1}
              strokeDasharray="3 2"
            />

            {/* Horizontal Target Line y = k */}
            <line
              x1={pad.left}
              y1={toY(targetK)}
              x2={pad.left + plotW}
              y2={toY(targetK)}
              stroke="#ec4899"
              strokeWidth={1.5}
              strokeDasharray="4 2"
            />
            <text x={pad.left + 5} y={toY(targetK) - 4} fill="#ec4899" fontSize="9">
              y = k ({targetK.toFixed(2)})
            </text>

            {/* Curve representation */}
            {isContinuousCurve ? (
              <>
                <path d={contPath} fill="none" stroke="#10b981" strokeWidth={2.5} />
                <circle cx={toX(a)} cy={toY(faCont)} r={4} fill="#06b6d4" />
                <circle cx={toX(b)} cy={toY(fbCont)} r={4} fill="#06b6d4" />

                {/* Point c on curve */}
                {rootC !== null && (
                  <>
                    <circle cx={toX(rootC)} cy={toY(targetK)} r={5} fill="#ec4899" stroke="#ffffff" strokeWidth={1.5} />
                    <line
                      x1={toX(rootC)}
                      y1={toY(0)}
                      x2={toX(rootC)}
                      y2={toY(targetK)}
                      stroke="#ec4899"
                      strokeWidth={1}
                      strokeDasharray="2 2"
                    />
                    <text x={toX(rootC) - 4} y={toY(0) + 14} fill="#ec4899" fontSize="9" fontWeight="bold">
                      c = {rootC.toFixed(2)}
                    </text>
                  </>
                )}
              </>
            ) : (
              <>
                {/* Discontinuous step function: jumps from -2 to +2 at x = 0 */}
                <line x1={toX(a)} y1={toY(-2)} x2={toX(0)} y2={toY(-2)} stroke="#f43f5e" strokeWidth={2.5} />
                <line x1={toX(0)} y1={toY(2)} x2={toX(b)} y2={toY(2)} stroke="#f43f5e" strokeWidth={2.5} />
                <circle cx={toX(0)} cy={toY(-2)} r={4} fill="#090D22" stroke="#f43f5e" strokeWidth={2} />
                <circle cx={toX(0)} cy={toY(2)} r={4} fill="#f43f5e" />
              </>
            )}

            <text x={toX(a) - 6} y={pad.top + plotH + 14} fill="#94a3b8" fontSize="9">
              a = -1.5
            </text>
            <text x={toX(b) - 6} y={pad.top + plotH + 14} fill="#94a3b8" fontSize="9">
              b = 1.8
            </text>
          </svg>

          <div className="text-[10px] text-white/50 font-mono mt-1 text-center">
            {isContinuousCurve
              ? 'Continuous f(x) must cross any line y = k between f(a) and f(b)'
              : 'Discontinuous curve jumps across y = k without ever touching it!'}
          </div>
        </div>

        {/* Diagnostic Panel */}
        <div className="lg:col-span-5 space-y-3 font-mono text-xs">
          {/* Target Value k Slider */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-pink-300 font-bold">Target Value (k):</span>
              <span className="text-white font-bold bg-pink-500/20 px-2 py-0.5 rounded">
                k = {targetK.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="-2.0"
              max="2.5"
              step="0.1"
              value={targetK}
              onChange={(e) => setTargetK(parseFloat(e.target.value))}
              className="w-full accent-pink-400 cursor-pointer"
            />
          </div>

          {/* Endpoints and IVT Condition */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[11px]">
            <div className="flex justify-between text-cyan-300">
              <span>f(a) at a = -1.5:</span>
              <span className="font-bold">{isContinuousCurve ? faCont.toFixed(3) : '-2.000'}</span>
            </div>
            <div className="flex justify-between text-emerald-300">
              <span>f(b) at b = 1.8:</span>
              <span className="font-bold">{isContinuousCurve ? fbCont.toFixed(3) : '+2.000'}</span>
            </div>
            <div className="flex justify-between text-amber-300 pt-1 border-t border-white/10">
              <span>Root Existence Criterion (k = 0):</span>
              <span className="font-bold">f(a)·f(b) &lt; 0 (Opposite signs)</span>
            </div>
          </div>

          {/* Verdict Box */}
          <div
            className={`p-3 rounded-xl border space-y-1 ${
              isContinuousCurve && rootC !== null
                ? 'bg-emerald-950/25 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/25 border-rose-500/40 text-rose-200'
            }`}
          >
            <div className="font-bold flex items-center justify-between">
              <span>IVT Attainment:</span>
              <span>{isContinuousCurve && rootC !== null ? '✓ ATTAINED' : '✗ NOT ATTAINED'}</span>
            </div>
            <p className="text-[11px] text-white/80 font-sans">
              {isContinuousCurve && rootC !== null
                ? `Because f is continuous on [-1.5, 1.8], there exists c = ${rootC.toFixed(3)} ∈ (-1.5, 1.8) such that f(c) = ${targetK.toFixed(2)}.`
                : 'Because f is discontinuous, it jumps from -2 to +2 without passing through k. Continuity is indispensable!'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
