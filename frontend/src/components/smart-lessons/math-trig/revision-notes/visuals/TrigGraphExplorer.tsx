import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type TrigFunc = 'sin' | 'cos' | 'tan' | 'cot' | 'sec' | 'csc';

interface FuncMeta {
  title: string;
  latex: string;
  domain: string;
  range: string;
  period: string;
  parity: string;
  zeros: string;
  asymptotes: string;
  evalFn: (x: number) => number | null;
  intervals: [number, number][]; // safe plotting intervals
}

const META: Record<TrigFunc, FuncMeta> = {
  sin: {
    title: 'Sine Function',
    latex: 'y = \\sin x',
    domain: '\\mathbb{R}',
    range: '[-1, 1]',
    period: '2\\pi',
    parity: 'Odd (\\sin(-x) = -\\sin x)',
    zeros: 'x = n\\pi, \\; n \\in \\mathbb{Z}',
    asymptotes: 'None',
    evalFn: (x) => Math.sin(x),
    intervals: [[-2 * Math.PI, 2 * Math.PI]],
  },
  cos: {
    title: 'Cosine Function',
    latex: 'y = \\cos x',
    domain: '\\mathbb{R}',
    range: '[-1, 1]',
    period: '2\\pi',
    parity: 'Even (\\cos(-x) = \\cos x)',
    zeros: 'x = (2n+1)\\frac{\\pi}{2}, \\; n \\in \\mathbb{Z}',
    asymptotes: 'None',
    evalFn: (x) => Math.cos(x),
    intervals: [[-2 * Math.PI, 2 * Math.PI]],
  },
  tan: {
    title: 'Tangent Function',
    latex: 'y = \\tan x',
    domain: '\\mathbb{R} \\setminus \\{(2n+1)\\frac{\\pi}{2}\\}',
    range: '\\mathbb{R}',
    period: '\\pi',
    parity: 'Odd (\\tan(-x) = -\\tan x)',
    zeros: 'x = n\\pi',
    asymptotes: 'x = (2n+1)\\frac{\\pi}{2} \\; (\\pm\\frac{\\pi}{2}, \\pm\\frac{3\\pi}{2})',
    evalFn: (x) => {
      const v = Math.tan(x);
      return Math.abs(v) > 4 ? null : v;
    },
    intervals: [
      [-2 * Math.PI + 0.05, -1.5 * Math.PI - 0.05],
      [-1.5 * Math.PI + 0.05, -0.5 * Math.PI - 0.05],
      [-0.5 * Math.PI + 0.05, 0.5 * Math.PI - 0.05],
      [0.5 * Math.PI + 0.05, 1.5 * Math.PI - 0.05],
      [1.5 * Math.PI + 0.05, 2 * Math.PI - 0.05],
    ],
  },
  cot: {
    title: 'Cotangent Function',
    latex: 'y = \\cot x',
    domain: '\\mathbb{R} \\setminus \\{n\\pi\\}',
    range: '\\mathbb{R}',
    period: '\\pi',
    parity: 'Odd (\\cot(-x) = -\\cot x)',
    zeros: 'x = (2n+1)\\frac{\\pi}{2}',
    asymptotes: 'x = n\\pi \\; (0, \\pm\\pi, \\pm 2\\pi)',
    evalFn: (x) => {
      const s = Math.sin(x);
      if (Math.abs(s) < 1e-4) return null;
      const v = Math.cos(x) / s;
      return Math.abs(v) > 4 ? null : v;
    },
    intervals: [
      [-2 * Math.PI + 0.05, -Math.PI - 0.05],
      [-Math.PI + 0.05, -0.05],
      [0.05, Math.PI - 0.05],
      [Math.PI + 0.05, 2 * Math.PI - 0.05],
    ],
  },
  sec: {
    title: 'Secant Function',
    latex: 'y = \\sec x',
    domain: '\\mathbb{R} \\setminus \\{(2n+1)\\frac{\\pi}{2}\\}',
    range: '(-\\infty, -1] \\cup [1, \\infty)',
    period: '2\\pi',
    parity: 'Even (\\sec(-x) = \\sec x)',
    zeros: 'None',
    asymptotes: 'x = (2n+1)\\frac{\\pi}{2} \\; (\\pm\\frac{\\pi}{2}, \\pm\\frac{3\\pi}{2})',
    evalFn: (x) => {
      const c = Math.cos(x);
      if (Math.abs(c) < 1e-4) return null;
      const v = 1 / c;
      return Math.abs(v) > 4 ? null : v;
    },
    intervals: [
      [-2 * Math.PI, -1.5 * Math.PI - 0.05],
      [-1.5 * Math.PI + 0.05, -0.5 * Math.PI - 0.05],
      [-0.5 * Math.PI + 0.05, 0.5 * Math.PI - 0.05],
      [0.5 * Math.PI + 0.05, 1.5 * Math.PI - 0.05],
      [1.5 * Math.PI + 0.05, 2 * Math.PI],
    ],
  },
  csc: {
    title: 'Cosecant Function',
    latex: 'y = \\csc x',
    domain: '\\mathbb{R} \\setminus \\{n\\pi\\}',
    range: '(-\\infty, -1] \\cup [1, \\infty)',
    period: '2\\pi',
    parity: 'Odd (\\csc(-x) = -\\csc x)',
    zeros: 'None',
    asymptotes: 'x = n\\pi \\; (0, \\pm\\pi, \\pm 2\\pi)',
    evalFn: (x) => {
      const s = Math.sin(x);
      if (Math.abs(s) < 1e-4) return null;
      const v = 1 / s;
      return Math.abs(v) > 4 ? null : v;
    },
    intervals: [
      [-2 * Math.PI + 0.05, -Math.PI - 0.05],
      [-Math.PI + 0.05, -0.05],
      [0.05, Math.PI - 0.05],
      [Math.PI + 0.05, 2 * Math.PI - 0.05],
    ],
  },
};

export const TrigGraphExplorer: React.FC = () => {
  const [selected, setSelected] = useState<TrigFunc>('sin');
  const meta = META[selected];

  // SVG parameters
  const svgW = 340;
  const svgH = 200;
  const cx = svgW / 2;
  const cy = svgH / 2;
  const scaleX = (svgW - 40) / (4 * Math.PI); // maps [-2pi, 2pi]
  const scaleY = 32; // 1 unit = 32px

  const toSvgX = (x: number) => cx + x * scaleX;
  const toSvgY = (y: number) => cy - y * scaleY;

  // Build SVG paths for branches
  const paths: string[] = [];
  meta.intervals.forEach(([xStart, xEnd]) => {
    let d = '';
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const x = xStart + (i / steps) * (xEnd - xStart);
      const y = meta.evalFn(x);
      if (y !== null) {
        const sx = toSvgX(x);
        const sy = toSvgY(y);
        d += d === '' ? `M ${sx.toFixed(1)} ${sy.toFixed(1)}` : ` L ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      }
    }
    if (d) paths.push(d);
  });

  // Asymptote lines
  const asymptotesX: number[] = [];
  if (selected === 'tan' || selected === 'sec') {
    asymptotesX.push(-1.5 * Math.PI, -0.5 * Math.PI, 0.5 * Math.PI, 1.5 * Math.PI);
  } else if (selected === 'cot' || selected === 'csc') {
    asymptotesX.push(-Math.PI, 0, Math.PI);
  }

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Interactive Trigonometric Graphs
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Waveforms, Discontinuities & Asymptotic Behavior
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-1 font-mono text-xs">
          {(['sin', 'cos', 'tan', 'cot', 'sec', 'csc'] as TrigFunc[]).map((fn) => (
            <button
              key={fn}
              onClick={() => setSelected(fn)}
              className={`px-2 py-0.5 rounded transition-all ${
                selected === fn ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              {fn}
            </button>
          ))}
        </div>
      </div>

      {/* Graph SVG Canvas */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <div className="w-full flex justify-between text-[11px] font-mono text-amber-400 font-bold px-2 pb-1">
            <span><InlineMath math={meta.latex} /></span>
            <span className="text-white/50 text-[10px]">Interval: [-2π, 2π]</span>
          </div>

          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-44 select-none">
            {/* Coordinate Grid Axes */}
            <line x1="15" y1={cy} x2={svgW - 15} y2={cy} stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />
            <line x1={cx} y1="15" x2={cx} y2={svgH - 15} stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />

            {/* Horizontal Guide Lines y = 1 and y = -1 */}
            <line x1="15" y1={toSvgY(1)} x2={svgW - 15} y2={toSvgY(1)} stroke="#ffffff" strokeOpacity="0.08" strokeDasharray="2 2" />
            <line x1="15" y1={toSvgY(-1)} x2={svgW - 15} y2={toSvgY(-1)} stroke="#ffffff" strokeOpacity="0.08" strokeDasharray="2 2" />

            {/* Radian X-Ticks */}
            {[
              { val: -2 * Math.PI, label: '-2π' },
              { val: -Math.PI, label: '-π' },
              { val: 0, label: '0' },
              { val: Math.PI, label: 'π' },
              { val: 2 * Math.PI, label: '2π' },
            ].map((t) => (
              <g key={t.val}>
                <line x1={toSvgX(t.val)} y1={cy - 3} x2={toSvgX(t.val)} y2={cy + 3} stroke="#ffffff" strokeOpacity="0.5" />
                <text x={toSvgX(t.val)} y={cy + 13} fill="#ffffff" fillOpacity="0.5" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
                  {t.label}
                </text>
              </g>
            ))}

            {/* Y-Ticks */}
            <text x={cx - 10} y={toSvgY(1) + 3} fill="#ffffff" fillOpacity="0.4" fontSize="8.5" textAnchor="end" fontFamily="monospace">+1</text>
            <text x={cx - 10} y={toSvgY(-1) + 3} fill="#ffffff" fillOpacity="0.4" fontSize="8.5" textAnchor="end" fontFamily="monospace">-1</text>

            {/* Vertical Asymptotes (Dashed Red Lines) */}
            {asymptotesX.map((ax, idx) => (
              <line
                key={idx}
                x1={toSvgX(ax)}
                y1="15"
                x2={toSvgX(ax)}
                y2={svgH - 15}
                stroke="#F43F5E"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
            ))}

            {/* Function Curves */}
            {paths.map((p, idx) => (
              <path key={idx} d={p} fill="none" stroke="#F59E0B" strokeWidth="2.2" />
            ))}
          </svg>
        </div>

        {/* Properties Matrix */}
        <div className="md:col-span-5 space-y-2 font-mono text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <span className="text-amber-400 font-bold block text-[11px] uppercase tracking-wider">
              {meta.title} Specifications
            </span>
            <div className="space-y-1 text-white/80 text-[11px]">
              <div>• <strong>Domain:</strong> <InlineMath math={meta.domain} /></div>
              <div>• <strong>Range:</strong> <InlineMath math={meta.range} /></div>
              <div>• <strong>Fundamental Period:</strong> <InlineMath math={meta.period} /></div>
              <div>• <strong>Symmetry:</strong> {meta.parity}</div>
              <div>• <strong>Zeros:</strong> <InlineMath math={meta.zeros} /></div>
              <div>• <strong>Asymptotes:</strong> <span className={meta.asymptotes === 'None' ? 'text-white/50' : 'text-rose-400'}>{meta.asymptotes}</span></div>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-[10.5px] text-white/60">
            {selected === 'sin' || selected === 'cos' ? (
              <span>Bounded between -1 and +1 with zero singularities. Maximum at derivative zeros.</span>
            ) : selected === 'tan' || selected === 'cot' ? (
              <span>Unbounded vertical range (-∞, ∞). Strictly monotonic in every open interval between asymptotes.</span>
            ) : (
              <span>Discontinuous range excluding (-1, 1). Local extrema touch the unit bounds at y = ±1.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
