import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type IntervalMode =
  | 'open'
  | 'closed'
  | 'left-closed'
  | 'right-closed'
  | 'unbounded-right'
  | 'unbounded-left'
  | 'union-disjoint'
  | 'singleton-intersect'
  | 'complement';

interface IntervalSpec {
  label: string;
  intervalLatex: string;
  inequalityLatex: string;
  setBuilderLatex: string;
  segments: Array<{
    start: number | '-inf';
    end: number | '+inf';
    includeStart: boolean;
    includeEnd: boolean;
  }>;
  isolatedPoints?: number[];
  note: string;
}

export const IntervalNumberLine: React.FC = () => {
  const [mode, setMode] = useState<IntervalMode>('left-closed');
  const [a, setA] = useState<number>(-2);
  const [b, setB] = useState<number>(3);

  const low = Math.min(a, b - 1);
  const high = Math.max(a + 1, b);

  const getSpec = (): IntervalSpec => {
    switch (mode) {
      case 'open':
        return {
          label: 'Open Interval',
          intervalLatex: `(${low}, ${high})`,
          inequalityLatex: `${low} < x < ${high}`,
          setBuilderLatex: `\\{x \\in \\mathbb{R} : ${low} < x < ${high}\\}`,
          segments: [{ start: low, end: high, includeStart: false, includeEnd: false }],
          note: 'Both endpoints are excluded (hollow circles).',
        };
      case 'closed':
        return {
          label: 'Closed Interval',
          intervalLatex: `[${low}, ${high}]`,
          inequalityLatex: `${low} \\le x \\le ${high}`,
          setBuilderLatex: `\\{x \\in \\mathbb{R} : ${low} \\le x \\le ${high}\\}`,
          segments: [{ start: low, end: high, includeStart: true, includeEnd: true }],
          note: 'Both endpoints are included (solid dots).',
        };
      case 'left-closed':
        return {
          label: 'Half-Open [a, b)',
          intervalLatex: `[${low}, ${high})`,
          inequalityLatex: `${low} \\le x < ${high}`,
          setBuilderLatex: `\\{x \\in \\mathbb{R} : ${low} \\le x < ${high}\\}`,
          segments: [{ start: low, end: high, includeStart: true, includeEnd: false }],
          note: `Includes ${low} (solid dot), excludes ${high} (hollow circle).`,
        };
      case 'right-closed':
        return {
          label: 'Half-Open (a, b]',
          intervalLatex: `(${low}, ${high}]`,
          inequalityLatex: `${low} < x \\le ${high}`,
          setBuilderLatex: `\\{x \\in \\mathbb{R} : ${low} < x \\le ${high}\\}`,
          segments: [{ start: low, end: high, includeStart: false, includeEnd: true }],
          note: `Excludes ${low} (hollow circle), includes ${high} (solid dot).`,
        };
      case 'unbounded-right':
        return {
          label: 'Unbounded [a, ∞)',
          intervalLatex: `[${low}, \\infty)`,
          inequalityLatex: `x \\ge ${low}`,
          setBuilderLatex: `\\{x \\in \\mathbb{R} : x \\ge ${low}\\}`,
          segments: [{ start: low, end: '+inf', includeStart: true, includeEnd: false }],
          note: 'Infinity is NEVER enclosed with a square bracket.',
        };
      case 'unbounded-left':
        return {
          label: 'Unbounded (-∞, b)',
          intervalLatex: `(-\\infty, ${high})`,
          inequalityLatex: `x < ${high}`,
          setBuilderLatex: `\\{x \\in \\mathbb{R} : x < ${high}\\}`,
          segments: [{ start: '-inf', end: high, includeStart: false, includeEnd: false }],
          note: 'Minus infinity is always open; arrow continues leftward indefinitely.',
        };
      case 'union-disjoint':
        return {
          label: 'Complement of [a, b]',
          intervalLatex: `(-\\infty, ${low}) \\cup (${high}, \\infty)`,
          inequalityLatex: `x < ${low} \\text{ or } x > ${high}`,
          setBuilderLatex: `\\mathbb{R} \\setminus [${low}, ${high}]`,
          segments: [
            { start: '-inf', end: low, includeStart: false, includeEnd: false },
            { start: high, end: '+inf', includeStart: false, includeEnd: false },
          ],
          note: 'Complement flips closed endpoints into open endpoints (and vice versa).',
        };
      case 'singleton-intersect':
        return {
          label: 'Touching Intersection',
          intervalLatex: `[${low}, ${low + 2}] \\cap [${low + 2}, ${low + 5}] = \\{${low + 2}\\}`,
          inequalityLatex: `x = ${low + 2}`,
          setBuilderLatex: `\\{x \\in \\mathbb{R} : x = ${low + 2}\\}`,
          segments: [],
          isolatedPoints: [low + 2],
          note: 'Two closed intervals sharing only one boundary intersect in a single-point set.',
        };
      case 'complement':
        return {
          label: 'Complement of [a, ∞)',
          intervalLatex: `\\left([${low}, \\infty)\\right)^c = (-\\infty, ${low})`,
          inequalityLatex: `x < ${low}`,
          setBuilderLatex: `\\{x \\in \\mathbb{R} : x < ${low}\\}`,
          segments: [{ start: '-inf', end: low, includeStart: false, includeEnd: false }],
          note: 'Every real point lies either in the interval or in its complement, never both.',
        };
    }
  };

  const spec = getSpec();
  const minVal = -7;
  const maxVal = 7;
  const svgW = 540;
  const padX = 36;
  const mapX = (val: number) =>
    padX + ((val - minVal) / (maxVal - minVal)) * (svgW - 2 * padX);

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            ['open', '(a, b)'],
            ['closed', '[a, b]'],
            ['left-closed', '[a, b)'],
            ['right-closed', '(a, b]'],
            ['unbounded-right', '[a, ∞)'],
            ['unbounded-left', '(-∞, b)'],
            ['union-disjoint', '([a,b])ᶜ'],
            ['singleton-intersect', '[a,c] ∩ [c,d]'],
          ] as [IntervalMode, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setMode(id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition cursor-pointer ${
              mode === id
                ? 'bg-amber-500 text-black'
                : 'bg-white/5 text-white/65 hover:text-white border border-white/10'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Parameter sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="flex items-center justify-between gap-3 bg-[#090D22] px-3 py-2 rounded-lg border border-white/10">
          <span className="font-mono text-white/70">Left bound a = {low}</span>
          <input
            type="range"
            min={-5}
            max={2}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="w-32 accent-amber-400"
          />
        </label>
        <label className="flex items-center justify-between gap-3 bg-[#090D22] px-3 py-2 rounded-lg border border-white/10">
          <span className="font-mono text-white/70">Right bound b = {high}</span>
          <input
            type="range"
            min={-1}
            max={5}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            className="w-32 accent-cyan-400"
          />
        </label>
      </div>

      {/* Four Synchronized Representations */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
          <span className="text-[10px] font-mono uppercase text-amber-300 block mb-1">1. Inequality Form</span>
          <div className="overflow-x-auto">
            <InlineMath math={spec.inequalityLatex} />
          </div>
        </div>
        <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
          <span className="text-[10px] font-mono uppercase text-cyan-300 block mb-1">2. Interval Notation</span>
          <div className="overflow-x-auto">
            <InlineMath math={spec.intervalLatex} />
          </div>
        </div>
        <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
          <span className="text-[10px] font-mono uppercase text-emerald-300 block mb-1">3. Set-Builder Notation</span>
          <div className="overflow-x-auto">
            <InlineMath math={spec.setBuilderLatex} />
          </div>
        </div>
      </div>

      {/* 4. Number-line SVG */}
      <div>
        <span className="text-[10px] font-mono uppercase text-white/50 block mb-1.5">
          4. Real Number-Line Representation
        </span>
        <svg
          viewBox={`0 0 ${svgW} 82`}
          role="img"
          aria-label={`Number line displaying ${spec.label}`}
          className="w-full h-24 rounded-xl bg-[#03050d] border border-white/10"
        >
          {/* Base Axis */}
          <line x1={18} y1={42} x2={svgW - 18} y2={42} stroke="rgba(148,163,184,0.45)" strokeWidth="1.5" />
          <polygon points={`${svgW - 18},38 ${svgW - 10},42 ${svgW - 18},46`} fill="rgba(148,163,184,0.55)" />
          <polygon points="18,38 10,42 18,46" fill="rgba(148,163,184,0.55)" />
          <text x="14" y="68" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono, monospace">−∞</text>
          <text x={svgW - 26} y="68" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono, monospace">+∞</text>

          {/* Integer ticks */}
          {Array.from({ length: 13 }, (_, idx) => -6 + idx).map((tick) => {
            const x = mapX(tick);
            return (
              <g key={tick}>
                <line x1={x} y1={37} x2={x} y2={47} stroke="rgba(148,163,184,0.4)" strokeWidth="1" />
                <text x={x} y={62} textAnchor="middle" fill={tick === 0 ? '#cbd5e1' : '#64748b'} fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Highlighted segments */}
          {spec.segments.map((seg, i) => {
            const x1 = seg.start === '-inf' ? 20 : mapX(seg.start);
            const x2 = seg.end === '+inf' ? svgW - 20 : mapX(seg.end);
            return (
              <g key={i}>
                <line x1={x1} y1={42} x2={x2} y2={42} stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
                {seg.start === '-inf' && (
                  <polygon points="20,36 9,42 20,48" fill="#f59e0b" />
                )}
                {seg.end === '+inf' && (
                  <polygon points={`${svgW - 20},36 ${svgW - 9},42 ${svgW - 20},48`} fill="#f59e0b" />
                )}
                {seg.start !== '-inf' && (
                  <circle
                    cx={x1}
                    cy={42}
                    r={5.5}
                    fill={seg.includeStart ? '#f59e0b' : '#03050d'}
                    stroke="#f59e0b"
                    strokeWidth="2.2"
                  />
                )}
                {seg.end !== '+inf' && (
                  <circle
                    cx={x2}
                    cy={42}
                    r={5.5}
                    fill={seg.includeEnd ? '#f59e0b' : '#03050d'}
                    stroke="#f59e0b"
                    strokeWidth="2.2"
                  />
                )}
              </g>
            );
          })}

          {/* Isolated points (singleton intersection) */}
          {spec.isolatedPoints?.map((pt) => (
            <circle
              key={`iso-${pt}`}
              cx={mapX(pt)}
              cy={42}
              r={6}
              fill="#38bdf8"
              stroke="#03050d"
              strokeWidth="1.5"
            />
          ))}
        </svg>
        <p className="text-[11px] text-white/65 mt-2">{spec.note}</p>
      </div>
    </div>
  );
};
