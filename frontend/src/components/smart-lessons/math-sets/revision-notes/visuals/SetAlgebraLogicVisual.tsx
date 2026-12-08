import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type OpId = 'union' | 'intersection' | 'complement' | 'difference' | 'symdiff';

interface OpLogicMeta {
  id: OpId;
  setOp: string;
  logicOp: string;
  rule: string;
  evalRow: (p: boolean, q: boolean) => boolean;
}

const OP_BRIDGE: OpLogicMeta[] = [
  {
    id: 'union',
    setOp: 'A \\cup B',
    logicOp: 'p \\lor q \\; (\\text{OR})',
    rule: 'x \\in A \\text{ or } x \\in B',
    evalRow: (p, q) => p || q,
  },
  {
    id: 'intersection',
    setOp: 'A \\cap B',
    logicOp: 'p \\land q \\; (\\text{AND})',
    rule: 'x \\in A \\text{ and } x \\in B',
    evalRow: (p, q) => p && q,
  },
  {
    id: 'complement',
    setOp: 'A^c',
    logicOp: '\\neg p \\; (\\text{NOT})',
    rule: 'x \\in U \\text{ and } x \\notin A',
    evalRow: (p) => !p,
  },
  {
    id: 'difference',
    setOp: 'A - B',
    logicOp: 'p \\land \\neg q',
    rule: 'x \\in A \\text{ and } x \\notin B',
    evalRow: (p, q) => p && !q,
  },
  {
    id: 'symdiff',
    setOp: 'A \\Delta B',
    logicOp: 'p \\oplus q \\; (\\text{XOR})',
    rule: 'x \\in A \\text{ or } x \\in B, \\text{ not both}',
    evalRow: (p, q) => p !== q,
  },
];

const ROWS: Array<[boolean, boolean, string]> = [
  [true, true, 'Region A ∩ B'],
  [true, false, 'Region A − B (only A)'],
  [false, true, 'Region B − A (only B)'],
  [false, false, 'Region (A ∪ B)ᶜ (outside both)'],
];

export const SetAlgebraLogicVisual: React.FC = () => {
  const [activeId, setActiveId] = useState<OpId>('union');
  const active = OP_BRIDGE.find((o) => o.id === activeId) || OP_BRIDGE[0];

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Set Operations ↔ Propositional Logic Truth Table
          </span>
          <span className="text-[11px] text-white/60">
            Let <InlineMath math="p: (x \in A)" /> and <InlineMath math="q: (x \in B)" />. Membership matches Boolean truth!
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {OP_BRIDGE.map((op) => (
            <button
              key={op.id}
              onClick={() => setActiveId(op.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                activeId === op.id
                  ? 'bg-cyan-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              <InlineMath math={op.setOp} className={activeId === op.id ? '!text-black' : ''} />
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-lg bg-[#090D22] border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div>
          <span className="text-white/50 mr-2">Set Expression:</span>
          <InlineMath math={active.setOp} />
        </div>
        <div>
          <span className="text-white/50 mr-2">Logical Equivalent:</span>
          <InlineMath math={active.logicOp} />
        </div>
        <div>
          <span className="text-white/50 mr-2">Condition:</span>
          <InlineMath math={active.rule} />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs font-mono">
          <thead>
            <tr className="border-b border-white/15 text-white/60">
              <th className="py-2 px-3">p (x ∈ A)</th>
              <th className="py-2 px-3">q (x ∈ B)</th>
              <th className="py-2 px-3">Venn Region</th>
              <th className="py-2 px-3 text-amber-300">
                <InlineMath math={active.setOp} />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {ROWS.map(([p, q, region], idx) => {
              const included = active.evalRow(p, q);
              return (
                <tr key={idx} className={included ? 'bg-emerald-500/10' : ''}>
                  <td className="py-2 px-3">{p ? 'T (∈ A)' : 'F (∉ A)'}</td>
                  <td className="py-2 px-3">{q ? 'T (∈ B)' : 'F (∉ B)'}</td>
                  <td className="py-2 px-3 text-white/70 font-sans">{region}</td>
                  <td className="py-2 px-3 font-bold">
                    <span className={included ? 'text-emerald-300' : 'text-white/40'}>
                      {included ? 'T (Included)' : 'F (Excluded)'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
