import React, { useMemo, useState } from 'react';
import { Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { evaluateFiniteSetOp, FiniteSetOp } from '../../probEngine';

type ScenarioKey = 'overlap' | 'disjoint' | 'exhaustive';

const UNIVERSE = ['1', '2', '3', '4', '5', '6', '7', '8'];

const SCENARIOS: Record<ScenarioKey, { label: string; a: string[]; b: string[] }> = {
  overlap: { label: 'Overlapping Events', a: ['1', '2', '3', '4'], b: ['3', '4', '5', '6'] },
  disjoint: { label: 'Mutually Exclusive (A ∩ B = ∅)', a: ['1', '2', '3'], b: ['5', '6', '7'] },
  exhaustive: { label: 'Exhaustive (A ∪ B = S)', a: ['1', '2', '3', '4', '5'], b: ['4', '5', '6', '7', '8'] },
};

const OPS: { id: FiniteSetOp; label: string; latex: string }[] = [
  { id: 'union', label: 'A ∪ B', latex: 'A \\cup B' },
  { id: 'intersection', label: 'A ∩ B', latex: 'A \\cap B' },
  { id: 'diffAB', label: 'Only A (A \\ B)', latex: 'A \\cap B^c' },
  { id: 'complementA', label: 'Not A (Aᶜ)', latex: 'A^c = S \\setminus A' },
  { id: 'exactlyOne', label: 'Exactly One', latex: '(A \\setminus B) \\cup (B \\setminus A)' },
  { id: 'neither', label: 'Neither (De Morgan I)', latex: '(A \\cup B)^c = A^c \\cap B^c' },
  { id: 'deMorganInter', label: 'Not Both (De Morgan II)', latex: '(A \\cap B)^c = A^c \\cup B^c' },
];

export const SetEventAlgebraVennLab: React.FC = () => {
  const [scenario, setScenario] = useState<ScenarioKey>('overlap');
  const [op, setOp] = useState<FiniteSetOp>('union');

  const { a, b } = SCENARIOS[scenario];
  const evalRes = useMemo(() => evaluateFiniteSetOp(UNIVERSE, a, b, op), [a, b, op]);

  const cxA = evalRes.isMutuallyExclusive ? 116 : 148;
  const cxB = evalRes.isMutuallyExclusive ? 264 : 232;
  const cy = 102;
  const r = 58;

  // Which atomic regions of Venn are shaded for each op?
  const shadeOnlyA =
    op === 'union' || op === 'diffAB' || op === 'exactlyOne' || op === 'deMorganInter';
  const shadeOnlyB =
    op === 'union' || op === 'complementA' || op === 'exactlyOne' || op === 'deMorganInter';
  const shadeInter = op === 'union' || op === 'intersection';
  const shadeOutside =
    op === 'complementA' || op === 'neither' || op === 'deMorganUnion' || op === 'deMorganInter';

  const onlyAItems = a.filter((x) => !b.includes(x));
  const interItems = a.filter((x) => b.includes(x));
  const onlyBItems = b.filter((x) => !a.includes(x));
  const outItems = UNIVERSE.filter((x) => !a.includes(x) && !b.includes(x));

  const activeOpMeta = OPS.find((o) => o.id === op)!;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            Module 06 Lab: Set-Theoretic Event Algebra &amp; De Morgan Laws
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Interactive Venn Region Highlighter on <InlineMath math="S = \{1, 2, \dots, 8\}" />
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setScenario(key)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
                scenario === key
                  ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 font-bold'
                  : 'bg-black/40 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {SCENARIOS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox="0 0 380 205" role="img" aria-label="Interactive Event Algebra Venn Diagram" className="w-full h-auto block font-mono">
            <defs>
              <clipPath id="vennClipB">
                <circle cx={cxB} cy={cy} r={r} />
              </clipPath>
              <clipPath id="vennClipA">
                <circle cx={cxA} cy={cy} r={r} />
              </clipPath>
            </defs>

            {/* Sample Space Box */}
            <rect
              x={14}
              y={14}
              width={352}
              height={176}
              rx={14}
              fill={shadeOutside ? 'rgba(56,189,248,0.16)' : '#060A17'}
              stroke="rgba(148,163,184,0.35)"
              strokeWidth={1.4}
            />
            <text x={26} y={33} fill="#94a3b8" fontSize={11} fontWeight="bold">
              S
            </text>

            {/* Base Circle A */}
            <circle
              cx={cxA}
              cy={cy}
              r={r}
              fill={shadeOnlyA ? 'rgba(56,189,248,0.32)' : '#060A17'}
              stroke="#38bdf8"
              strokeWidth={2}
            />

            {/* Base Circle B */}
            <circle
              cx={cxB}
              cy={cy}
              r={r}
              fill={shadeOnlyB ? 'rgba(245,158,11,0.28)' : '#060A17'}
              stroke="#f59e0b"
              strokeWidth={2}
            />

            {/* If Only A is shaded & B is NOT shaded, ensure intersection is unshaded */}
            {!evalRes.isMutuallyExclusive && !shadeInter && (
              <circle cx={cxA} cy={cy} r={r} clipPath="url(#vennClipB)" fill="#060A17" />
            )}

            {/* If Intersection IS shaded */}
            {!evalRes.isMutuallyExclusive && shadeInter && (
              <circle cx={cxA} cy={cy} r={r} clipPath="url(#vennClipB)" fill="rgba(52,211,153,0.45)" />
            )}

            {/* Re-stroke circles cleanly */}
            <circle cx={cxA} cy={cy} r={r} fill="none" stroke="#38bdf8" strokeWidth={2} />
            <circle cx={cxB} cy={cy} r={r} fill="none" stroke="#f59e0b" strokeWidth={2} />

            <text x={cxA - 28} y={38} fill="#38bdf8" fontSize={12} fontWeight="bold">
              A
            </text>
            <text x={cxB + 20} y={38} fill="#f59e0b" fontSize={12} fontWeight="bold">
              B
            </text>

            {/* Elements labels inside regions */}
            <text x={cxA - 24} y={106} textAnchor="middle" fill="#e0f2fe" fontSize={10}>
              {onlyAItems.join(',') || '∅'}
            </text>
            {!evalRes.isMutuallyExclusive && (
              <text x={(cxA + cxB) / 2} y={106} textAnchor="middle" fill="#a7f3d0" fontSize={10} fontWeight="bold">
                {interItems.join(',') || '∅'}
              </text>
            )}
            <text x={cxB + 24} y={106} textAnchor="middle" fill="#fef3c7" fontSize={10}>
              {onlyBItems.join(',') || '∅'}
            </text>
            <text x={352} y={176} textAnchor="end" fill="#cbd5e1" fontSize={9.5}>
              Outside: {outItems.join(',') || '∅'}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="text-[11px] font-mono text-amber-300 font-bold">Select Set-Event Operation</div>
            <div className="flex flex-wrap gap-1.5">
              {OPS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOp(item.id)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
                    op === item.id
                      ? 'bg-amber-500 text-black border-amber-400 font-bold'
                      : 'bg-black/40 border-white/10 text-white/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1.5 text-xs font-mono">
            <div className="text-center text-cyan-200">
              <InlineMath math={activeOpMeta.latex} />
            </div>
            <div className="text-emerald-300 text-center font-bold">
              Result = {'{'}{evalRes.resultOutcomes.join(', ') || '∅'}{'}'} ({evalRes.resultOutcomes.length}/8)
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-center">
            <div
              className={`p-2 rounded-xl border ${
                evalRes.isMutuallyExclusive
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                  : 'bg-white/5 border-white/10 text-white/55'
              }`}
            >
              Mutually Exclusive: {evalRes.isMutuallyExclusive ? 'YES (A∩B=∅)' : 'NO'}
            </div>
            <div
              className={`p-2 rounded-xl border ${
                evalRes.isExhaustive
                  ? 'bg-cyan-500/15 border-cyan-500/35 text-cyan-300'
                  : 'bg-white/5 border-white/10 text-white/55'
              }`}
            >
              Exhaustive: {evalRes.isExhaustive ? 'YES (A∪B=S)' : 'NO'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
