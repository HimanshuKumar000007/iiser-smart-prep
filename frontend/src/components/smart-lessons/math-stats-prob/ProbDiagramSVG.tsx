import React from 'react';
import { TreePathItem } from './probEngine';

interface TwoEventVennProps {
  highlightMode: 'union' | 'intersection' | 'complementA' | 'onlyA' | 'exactlyOne' | 'neither' | 'conditionalB' | 'allRegions';
  pAB?: number;
  pOnlyA?: number;
  pOnlyB?: number;
  pNeither?: number;
  labelA?: string;
  labelB?: string;
  isMutuallyExclusive?: boolean;
}

/**
 * Schematic two-event SVG Venn diagram over Sample Space S.
 * Explicitly annotated as schematic (circle areas are illustrative, not probability-proportional).
 */
export const TwoEventVennSVG: React.FC<TwoEventVennProps> = ({
  highlightMode,
  pAB,
  pOnlyA,
  pOnlyB,
  pNeither,
  labelA = 'A',
  labelB = 'B',
  isMutuallyExclusive = false,
}) => {
  const cxA = isMutuallyExclusive ? 112 : 138;
  const cxB = isMutuallyExclusive ? 228 : 202;
  const cy = 92;
  const r = 52;

  const showOnlyA = highlightMode === 'union' || highlightMode === 'onlyA' || highlightMode === 'exactlyOne';
  const showOnlyB = highlightMode === 'union' || highlightMode === 'exactlyOne' || highlightMode === 'conditionalB';
  const showInter = highlightMode === 'union' || highlightMode === 'intersection' || highlightMode === 'conditionalB';
  const showOut = highlightMode === 'complementA' || highlightMode === 'neither';

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050814] p-3 space-y-1.5">
      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span>Sample Space S (Schematic Venn Diagram)</span>
        <span>Not area-scaled</span>
      </div>
      <svg viewBox="0 0 340 185" role="img" aria-label="Interactive two-event Venn diagram" className="w-full h-auto block">
        <defs>
          <clipPath id="clipCircleB"><circle cx={cxB} cy={cy} r={r} /></clipPath>
        </defs>

        {/* Outer Sample Space S */}
        <rect
          x={12}
          y={12}
          width={316}
          height={160}
          rx={14}
          fill={showOut ? 'rgba(56,189,248,0.14)' : '#070B18'}
          stroke="rgba(148,163,184,0.35)"
          strokeWidth={1.4}
        />
        <text x={24} y={30} fill="#94a3b8" fontSize={11} fontWeight="bold" fontFamily="monospace">S</text>

        {/* Circle A */}
        <circle
          cx={cxA}
          cy={cy}
          r={r}
          fill={showOnlyA ? 'rgba(56,189,248,0.3)' : highlightMode === 'complementA' ? '#070B18' : 'rgba(56,189,248,0.08)'}
          stroke="#38bdf8"
          strokeWidth={2}
        />

        {/* Circle B */}
        <circle
          cx={cxB}
          cy={cy}
          r={r}
          fill={showOnlyB ? 'rgba(245,158,11,0.28)' : 'rgba(245,158,11,0.08)'}
          stroke="#f59e0b"
          strokeWidth={2}
        />

        {/* Intersection Highlight Overlay (clipped A inside B) */}
        {!isMutuallyExclusive && showInter && (
          <circle cx={cxA} cy={cy} r={r} clipPath="url(#clipCircleB)" fill="rgba(52,211,153,0.42)" />
        )}

        <text x={cxA - 22} y={36} fill="#38bdf8" fontSize={12} fontWeight="bold" fontFamily="monospace">{labelA}</text>
        <text x={cxB + 14} y={36} fill="#f59e0b" fontSize={12} fontWeight="bold" fontFamily="monospace">{labelB}</text>

        {pOnlyA !== undefined && (
          <text x={cxA - 24} y={96} textAnchor="middle" fill="#e0f2fe" fontSize={10.5} fontWeight="bold" fontFamily="monospace">
            {pOnlyA.toFixed(2)}
          </text>
        )}
        {!isMutuallyExclusive && pAB !== undefined && (
          <text x={(cxA + cxB) / 2} y={96} textAnchor="middle" fill="#a7f3d0" fontSize={10.5} fontWeight="bold" fontFamily="monospace">
            {pAB.toFixed(2)}
          </text>
        )}
        {pOnlyB !== undefined && (
          <text x={cxB + 24} y={96} textAnchor="middle" fill="#fef3c7" fontSize={10.5} fontWeight="bold" fontFamily="monospace">
            {pOnlyB.toFixed(2)}
          </text>
        )}
        {pNeither !== undefined && (
          <text x={300} y={156} textAnchor="end" fill="#cbd5e1" fontSize={10} fontFamily="monospace">
            Neither: {pNeither.toFixed(2)}
          </text>
        )}
      </svg>
    </div>
  );
};

interface ProbabilityTreeCardProps {
  paths: TreePathItem[];
  highlightIds?: string[];
  title?: string;
}

/**
 * Responsive horizontal/stacked Probability Tree showing conditional branch probabilities and joint products.
 */
export const ProbabilityTreeCardList: React.FC<ProbabilityTreeCardProps> = ({
  paths,
  highlightIds = [],
  title = 'Probability Tree Branches & Terminal Joint Probabilities',
}) => {
  const hl = new Set(highlightIds);
  const sumAll = paths.reduce((s, p) => s + p.jointProb, 0);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050814] p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono text-slate-400">
        <span>{title}</span>
        <span>Σ Terminal = {sumAll.toFixed(4)}</span>
      </div>
      <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
        {paths.map((p) => {
          const isMatch = hl.has(p.id);
          return (
            <div
              key={p.id}
              className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs font-mono ${
                isMatch ? 'bg-amber-500/15 border-amber-400/40 text-amber-100' : 'bg-[#080D20] border-white/10 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-white">{p.labels.join(' → ')}</span>
                <span className="text-slate-400">
                  ({p.branchProbs.map((bp) => bp.toFixed(3)).join(' × ')})
                </span>
              </div>
              <span className={isMatch ? 'text-amber-300 font-extrabold' : 'text-cyan-300 font-bold'}>
                P = {p.jointProb.toFixed(4)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
