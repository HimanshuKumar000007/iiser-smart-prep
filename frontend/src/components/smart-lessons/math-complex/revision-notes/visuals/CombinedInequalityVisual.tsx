import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

interface InequalityCaseSpec {
  title: string;
  logic: string;
  ineq1: string;
  ineq2: string;
  p1: number;
  strict1: boolean;
  dir1: string;
  p2: number;
  strict2: boolean;
  dir2: string;
  combinedLatex: string;
  resultType: 'segment' | 'disjoint-rays' | 'empty';
  resLeft?: number;
  resRight?: number;
  resStrictLeft?: boolean;
  resStrictRight?: boolean;
  explanation: string;
}

export const CombinedInequalityVisual: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<'case1' | 'case2' | 'case3' | 'modulus'>('case1');

  const cases: Record<'case1' | 'case2' | 'case3' | 'modulus', InequalityCaseSpec> = {
    case1: {
      title: 'AND (Intersection: x > 1 AND x ≤ 4)',
      logic: 'AND (\\cap)',
      ineq1: 'x > 1',
      ineq2: 'x \\le 4',
      p1: 1,
      strict1: true,
      dir1: 'right',
      p2: 4,
      strict2: false,
      dir2: 'left',
      combinedLatex: 'x \\in (1, 4]',
      resultType: 'segment',
      resLeft: 1,
      resRight: 4,
      resStrictLeft: true,
      resStrictRight: false,
      explanation: 'AND requires both conditions simultaneously: the overlapping region is the half-open interval (1, 4].',
    },
    case2: {
      title: 'OR (Union: x < -2 OR x ≥ 3)',
      logic: 'OR (\\cup)',
      ineq1: 'x < -2',
      ineq2: 'x \\ge 3',
      p1: -2,
      strict1: true,
      dir1: 'left',
      p2: 3,
      strict2: false,
      dir2: 'right',
      combinedLatex: 'x \\in (-\\infty, -2) \\cup [3, \\infty)',
      resultType: 'disjoint-rays',
      explanation: 'OR accepts points satisfying either inequality: the union of two opposing rays.',
    },
    case3: {
      title: 'Contradiction (x ≥ 2 AND x < -1)',
      logic: 'AND (\\cap)',
      ineq1: 'x \\ge 2',
      ineq2: 'x < -1',
      p1: 2,
      strict1: false,
      dir1: 'right',
      p2: -1,
      strict2: true,
      dir2: 'left',
      combinedLatex: 'x \\in \\emptyset \\quad (\\text{Empty Set})',
      resultType: 'empty',
      explanation: 'The two solution sets have zero overlap. No real number can simultaneously be ≥ 2 and < -1.',
    },
    modulus: {
      title: 'Modulus Distance: |x - 2| ≤ 3',
      logic: 'Compound',
      ineq1: '-3 \\le x - 2 \\le 3',
      ineq2: '-1 \\le x \\le 5',
      p1: -1,
      strict1: false,
      dir1: 'right',
      p2: 5,
      strict2: false,
      dir2: 'left',
      combinedLatex: 'x \\in [-1, 5]',
      resultType: 'segment',
      resLeft: -1,
      resRight: 5,
      resStrictLeft: false,
      resStrictRight: false,
      explanation: 'Points whose distance from 2 is at most 3: center at 2, radius 3, giving [-1, 5].',
    },
  };

  const active = cases[selectedCase];

  // SVG parameters for 3-tier number line (Rail 1, Rail 2, Combined)
  const svgWidth = 320;
  const svgHeight = 150;
  const midX = svgWidth / 2;
  const scale = 22;
  const lineMinX = 25;
  const lineMaxX = svgWidth - 25;

  const toX = (val: number) => midX + val * scale;

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Combined &amp; Compound Inequalities Lab
          </span>
          <span className="text-[11px] text-white/60">
            Compare individual intervals with their logical intersection (AND) or union (OR) on multi-rail number lines
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {(
            [
              ['case1', 'AND (Overlap)'],
              ['case2', 'OR (Union)'],
              ['case3', 'Empty (No Sol)'],
              ['modulus', '|x-2| ≤ 3'],
            ] as const
          ).map(([key, name]) => (
            <button
              key={key}
              onClick={() => setSelectedCase(key)}
              className={`px-2 py-1 rounded text-xs font-mono transition cursor-pointer ${
                selectedCase === key
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Multi-rail Number Line SVG */}
        <div className="lg:col-span-7 flex justify-center py-2">
          <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full max-w-sm h-auto select-none font-mono rounded-xl bg-[#090D22] p-2 border border-white/10">
            {/* Axis Rail 1 (Top: Ineq 1) */}
            <text x="12" y="28" fill="#22D3EE" fontSize="8.5" fontWeight="bold">
              1
            </text>
            <line x1={lineMinX} y1="25" x2={lineMaxX} y2="25" stroke="#ffffff20" strokeWidth="1.5" />
            {active.dir1 === 'right' ? (
              <line x1={toX(active.p1)} y1="25" x2={lineMaxX} y2="25" stroke="#06B6D4" strokeWidth="4" strokeLinecap="round" />
            ) : (
              <line x1={lineMinX} y1="25" x2={toX(active.p1)} y2="25" stroke="#06B6D4" strokeWidth="4" strokeLinecap="round" />
            )}
            <circle
              cx={toX(active.p1)}
              cy="25"
              r="4"
              fill={active.strict1 ? '#090D22' : '#06B6D4'}
              stroke="#06B6D4"
              strokeWidth="2"
            />
            <text x={toX(active.p1) - 4} y="15" fill="#A5F3FC" fontSize="8.5">
              {active.p1}
            </text>

            {/* Axis Rail 2 (Middle: Ineq 2) */}
            <text x="12" y="73" fill="#FDE68A" fontSize="8.5" fontWeight="bold">
              2
            </text>
            <line x1={lineMinX} y1="70" x2={lineMaxX} y2="70" stroke="#ffffff20" strokeWidth="1.5" />
            {active.dir2 === 'right' ? (
              <line x1={toX(active.p2)} y1="70" x2={lineMaxX} y2="70" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
            ) : (
              <line x1={lineMinX} y1="70" x2={toX(active.p2)} y2="70" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
            )}
            <circle
              cx={toX(active.p2)}
              cy="70"
              r="4"
              fill={active.strict2 ? '#090D22' : '#F59E0B'}
              stroke="#F59E0B"
              strokeWidth="2"
            />
            <text x={toX(active.p2) - 4} y="60" fill="#FDE68A" fontSize="8.5">
              {active.p2}
            </text>

            {/* Separator */}
            <line x1="20" y1="92" x2={svgWidth - 20} y2="92" stroke="#ffffff15" strokeDasharray="3 3" />

            {/* Axis Rail 3 (Bottom: Final Combined Set) */}
            <text x="10" y="128" fill="#10B981" fontSize="8.5" fontWeight="bold">
              Σ
            </text>
            <line x1={lineMinX} y1="125" x2={lineMaxX} y2="125" stroke="#ffffff30" strokeWidth="2" />

            {/* Shading based on result type */}
            {active.resultType === 'segment' && active.resLeft !== undefined && active.resRight !== undefined && (
              <>
                <line
                  x1={toX(active.resLeft)}
                  y1="125"
                  x2={toX(active.resRight)}
                  y2="125"
                  stroke="#10B981"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle
                  cx={toX(active.resLeft)}
                  cy="125"
                  r="4.5"
                  fill={active.resStrictLeft ? '#090D22' : '#10B981'}
                  stroke="#10B981"
                  strokeWidth="2"
                />
                <circle
                  cx={toX(active.resRight)}
                  cy="125"
                  r="4.5"
                  fill={active.resStrictRight ? '#090D22' : '#10B981'}
                  stroke="#10B981"
                  strokeWidth="2"
                />
              </>
            )}

            {active.resultType === 'disjoint-rays' && (
              <>
                <line x1={lineMinX} y1="125" x2={toX(-2)} y2="125" stroke="#10B981" strokeWidth="5" strokeLinecap="round" />
                <circle cx={toX(-2)} cy="125" r="4.5" fill="#090D22" stroke="#10B981" strokeWidth="2" />
                <line x1={toX(3)} y1="125" x2={lineMaxX} y2="125" stroke="#10B981" strokeWidth="5" strokeLinecap="round" />
                <circle cx={toX(3)} cy="125" r="4.5" fill="#10B981" stroke="#10B981" strokeWidth="2" />
              </>
            )}

            {active.resultType === 'empty' && (
              <text x={midX - 35} y="129" fill="#EF4444" fontSize="10" fontWeight="bold">
                ∅ (Empty Set)
              </text>
            )}
          </svg>
        </div>

        {/* Diagnostic info & interval notation */}
        <div className="lg:col-span-5 space-y-2.5 font-mono text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-1">
            <span className="text-[10px] uppercase text-cyan-300 font-bold block">
              Conditions Evaluated:
            </span>
            <div className="text-white/80">
              1: <InlineMath math={active.ineq1} />
            </div>
            <div className="text-white/80">
              2: <InlineMath math={active.ineq2} />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-emerald-500/25 space-y-1">
            <span className="text-[10px] uppercase text-emerald-300 font-bold block">
              Combined Solution ({active.logic}):
            </span>
            <div className="text-emerald-300 font-bold text-sm">
              <BlockMath math={active.combinedLatex} />
            </div>
          </div>

          <p className="text-[11.5px] font-sans text-white/70 leading-relaxed bg-[#090D22] p-2.5 rounded-xl border border-white/5">
            {active.explanation}
          </p>
        </div>
      </div>
    </div>
  );
};
