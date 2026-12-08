import React, { useState, useMemo } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum } from '../../limitsEngine';

export const OneSidedLimitsLab: React.FC = () => {
  const [funcChoice, setFuncChoice] = useState<'signum' | 'floor' | 'piecewise'>('signum');
  const [hOffset, setHOffset] = useState<number>(0.05);

  const model = useMemo(() => {
    switch (funcChoice) {
      case 'signum':
        return {
          title: 'Signum Function: f(x) = |x|/x',
          a: 0,
          fn: (x: number) => (Math.abs(x) < 1e-12 ? 0 : x > 0 ? 1 : -1),
          lhlExact: -1,
          rhlExact: 1,
          jump: 2,
          exists: false,
          xRange: [-2.5, 2.5] as [number, number],
          yRange: [-2, 2] as [number, number],
          formulaLatex: 'f(x) = \\frac{|x|}{x} = \\begin{cases} 1, & x > 0 \\\\ -1, & x < 0 \\end{cases}',
        };
      case 'floor':
        return {
          title: 'Greatest Integer Function: f(x) = ⌊x⌋',
          a: 2,
          fn: (x: number) => Math.floor(x),
          lhlExact: 1,
          rhlExact: 2,
          jump: 1,
          exists: false,
          xRange: [0, 4] as [number, number],
          yRange: [-0.5, 3.5] as [number, number],
          formulaLatex: 'f(x) = \\lfloor x \\rfloor \\quad (\\text{Step discontinuity at integers})',
        };
      case 'piecewise':
        return {
          title: 'Piecewise Continuous: f(x) = { x², x ≤ 1; 2 - x, x > 1 }',
          a: 1,
          fn: (x: number) => (x <= 1 ? x * x : 2 - x),
          lhlExact: 1,
          rhlExact: 1,
          jump: 0,
          exists: true,
          xRange: [-0.5, 2.5] as [number, number],
          yRange: [-0.5, 2.5] as [number, number],
          formulaLatex: 'f(x) = \\begin{cases} x^2, & x \\le 1 \\\\ 2 - x, & x > 1 \\end{cases}',
        };
    }
  }, [funcChoice]);

  const xLeft = model.a - hOffset;
  const xRight = model.a + hOffset;
  const yLeft = model.fn(xLeft);
  const yRight = model.fn(xRight);

  // SVG Coordinates
  const svgW = 460;
  const svgH = 220;
  const pad = { left: 40, right: 30, top: 20, bottom: 30 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const toX = (x: number) => {
    const [minX, maxX] = model.xRange;
    return pad.left + ((x - minX) / (maxX - minX)) * plotW;
  };

  const toY = (y: number) => {
    const [minY, maxY] = model.yRange;
    return pad.top + plotH - ((y - minY) / (maxY - minY)) * plotH;
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      {/* Function Toggle Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 02 Lab: One-Sided Limits Explorer
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Left-Hand vs Right-Hand Approach Architecture
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          {(['signum', 'floor', 'piecewise'] as const).map((key) => (
            <button
              key={key}
              onClick={() => {
                setFuncChoice(key);
                setHOffset(0.05);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                funcChoice === key
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {key === 'signum' ? 'Signum |x|/x' : key === 'floor' ? 'Floor ⌊x⌋' : 'Smooth Piecewise'}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas and Numerical Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto select-none font-mono">
            {/* Axis Lines */}
            <line
              x1={pad.left}
              y1={toY(0)}
              x2={pad.left + plotW}
              y2={toY(0)}
              stroke="#334155"
              strokeWidth={1}
            />
            <line
              x1={toX(0)}
              y1={pad.top}
              x2={toX(0)}
              y2={pad.top + plotH}
              stroke="#334155"
              strokeWidth={1}
            />

            {/* Critical Point a reference vertical */}
            <line
              x1={toX(model.a)}
              y1={pad.top}
              x2={toX(model.a)}
              y2={pad.top + plotH}
              stroke="#64748b"
              strokeWidth={1}
              strokeDasharray="4 3"
            />

            {/* Custom render based on function */}
            {funcChoice === 'signum' && (
              <>
                <line x1={toX(-2.5)} y1={toY(-1)} x2={toX(0)} y2={toY(-1)} stroke="#38bdf8" strokeWidth={2.5} />
                <line x1={toX(0)} y1={toY(1)} x2={toX(2.5)} y2={toY(1)} stroke="#10b981" strokeWidth={2.5} />
                <circle cx={toX(0)} cy={toY(-1)} r={4} fill="#090D22" stroke="#38bdf8" strokeWidth={2} />
                <circle cx={toX(0)} cy={toY(1)} r={4} fill="#090D22" stroke="#10b981" strokeWidth={2} />
                <circle cx={toX(0)} cy={toY(0)} r={3.5} fill="#f59e0b" />
              </>
            )}

            {funcChoice === 'floor' && (
              <>
                {[0, 1, 2, 3].map((k) => (
                  <React.Fragment key={k}>
                    <line x1={toX(k)} y1={toY(k)} x2={toX(k + 1)} y2={toY(k)} stroke="#38bdf8" strokeWidth={2.5} />
                    <circle cx={toX(k)} cy={toY(k)} r={3.5} fill="#10b981" />
                    <circle cx={toX(k + 1)} cy={toY(k)} r={4} fill="#090D22" stroke="#38bdf8" strokeWidth={2} />
                  </React.Fragment>
                ))}
              </>
            )}

            {funcChoice === 'piecewise' && (
              <>
                {/* Left curve: x^2 up to 1 */}
                <path
                  d={`M ${toX(-0.5)} ${toY(0.25)} Q ${toX(0)} ${toY(0)} ${toX(1)} ${toY(1)}`}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth={2.5}
                />
                {/* Right line: 2 - x from 1 to 2.5 */}
                <line x1={toX(1)} y1={toY(1)} x2={toX(2.5)} y2={toY(-0.5)} stroke="#10b981" strokeWidth={2.5} />
                <circle cx={toX(1)} cy={toY(1)} r={4} fill="#f59e0b" />
              </>
            )}

            {/* Probe Left Point (a - h) */}
            <circle cx={toX(xLeft)} cy={toY(yLeft)} r={5} fill="#38bdf8" stroke="#ffffff" strokeWidth={1.5} />
            <line
              x1={toX(xLeft)}
              y1={pad.top + plotH}
              x2={toX(xLeft)}
              y2={toY(yLeft)}
              stroke="#38bdf8"
              strokeWidth={1}
              strokeDasharray="2 2"
            />

            {/* Probe Right Point (a + h) */}
            <circle cx={toX(xRight)} cy={toY(yRight)} r={5} fill="#10b981" stroke="#ffffff" strokeWidth={1.5} />
            <line
              x1={toX(xRight)}
              y1={pad.top + plotH}
              x2={toX(xRight)}
              y2={toY(yRight)}
              stroke="#10b981"
              strokeWidth={1}
              strokeDasharray="2 2"
            />

            <text x={toX(model.a) + 4} y={pad.top + 14} fill="#94a3b8" fontSize="10">
              x = {model.a}
            </text>
          </svg>

          <div className="text-[10px] text-white/50 font-mono mt-1 text-center">
            Cyan marker: LHL probe a - h | Emerald marker: RHL probe a + h
          </div>
        </div>

        {/* Diagnostics & Comparison Cards */}
        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          {/* Approach Distance h Slider */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-cyan-300 font-bold">Approach Offset (h → 0⁺):</span>
              <span className="text-white font-bold bg-white/10 px-2 py-0.5 rounded">
                h = {hOffset.toFixed(3)}
              </span>
            </div>
            <input
              type="range"
              min="0.005"
              max="0.4"
              step="0.005"
              value={hOffset}
              onChange={(e) => setHOffset(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* LHL & RHL Readouts */}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 space-y-1">
              <span className="text-[10px] text-cyan-300 font-bold block">Left-Hand Limit (LHL)</span>
              <div className="text-sm font-bold text-white">
                <InlineMath math="\lim_{x \to a^-} f(x)" />
              </div>
              <div className="text-cyan-200 text-xs">At a - h: {yLeft.toFixed(3)}</div>
              <div className="text-[11px] text-cyan-400 font-bold">Exact: {model.lhlExact}</div>
            </div>

            <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-1">
              <span className="text-[10px] text-emerald-300 font-bold block">Right-Hand Limit (RHL)</span>
              <div className="text-sm font-bold text-white">
                <InlineMath math="\lim_{x \to a^+} f(x)" />
              </div>
              <div className="text-emerald-200 text-xs">At a + h: {yRight.toFixed(3)}</div>
              <div className="text-[11px] text-emerald-400 font-bold">Exact: {model.rhlExact}</div>
            </div>
          </div>

          {/* Two-Sided Verdict */}
          <div
            className={`p-3 rounded-xl border space-y-1 ${
              model.exists
                ? 'bg-emerald-950/25 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/25 border-rose-500/40 text-rose-200'
            }`}
          >
            <div className="font-bold flex items-center justify-between">
              <span>Two-Sided Limit Status:</span>
              <span>{model.exists ? '✓ EXISTS' : '✗ DOES NOT EXIST (DNE)'}</span>
            </div>
            <p className="text-[11px] text-white/70">
              {model.exists
                ? `LHL = RHL = ${model.lhlExact}. Since one-sided limits are finite and match, the two-sided limit is ${model.lhlExact}.`
                : `LHL (${model.lhlExact}) ≠ RHL (${model.rhlExact}). Finite jump discrepancy of ${model.jump} prevents limit existence.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
