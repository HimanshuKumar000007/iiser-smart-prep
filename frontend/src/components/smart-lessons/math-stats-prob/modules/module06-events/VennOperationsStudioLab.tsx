import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { TwoEventVennSVG } from '../../ProbDiagramSVG';
import { evaluateFiniteSetOp, FiniteSetOp } from '../../probEngine';

const UNIVERSE = ['1', '2', '3', '4', '5', '6'];

const OPS: { id: FiniteSetOp; label: string; tex: string; vennMode: 'union' | 'intersection' | 'complementA' | 'onlyA' | 'exactlyOne' | 'neither' }[] = [
  { id: 'union', label: 'OR (A ∪ B)', tex: 'A \\cup B', vennMode: 'union' },
  { id: 'intersection', label: 'AND (A ∩ B)', tex: 'A \\cap B', vennMode: 'intersection' },
  { id: 'complementA', label: 'NOT A (Aᶜ)', tex: 'A^c = S \\setminus A', vennMode: 'complementA' },
  { id: 'diffAB', label: 'A only (A \\ B)', tex: 'A \\setminus B = A \\cap B^c', vennMode: 'onlyA' },
  { id: 'exactlyOne', label: 'Exactly One', tex: '(A \\cap B^c) \\cup (A^c \\cap B)', vennMode: 'exactlyOne' },
  { id: 'neither', label: 'Neither / (A ∪ B)ᶜ', tex: '(A \\cup B)^c = A^c \\cap B^c', vennMode: 'neither' },
  { id: 'deMorganInter', label: "De Morgan (A ∩ B)ᶜ", tex: '(A \\cap B)^c = A^c \\cup B^c', vennMode: 'complementA' },
];

export const VennOperationsStudioLab: React.FC = () => {
  const [setA, setSetA] = useState<string[]>(['4', '5', '6']);
  const [setB, setSetB] = useState<string[]>(['2', '4', '6']);
  const [op, setOp] = useState<FiniteSetOp>('union');

  const toggleItem = (which: 'A' | 'B', val: string) => {
    const updater = (prev: string[]) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val].sort());
    if (which === 'A') setSetA(updater);
    else setSetB(updater);
  };

  const res = useMemo(() => evaluateFiniteSetOp(UNIVERSE, setA, setB, op), [setA, setB, op]);
  const activeOpMeta = OPS.find((o) => o.id === op) ?? OPS[0];

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 06
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Venn Diagram and Event Operation Studio
          </h3>
          <p className="text-xs text-slate-400">
            Assign finite die outcomes to events A and B inside S = &#123;1..6&#125; and inspect unions, intersections, complements, and De Morgan laws.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSetA(['4', '5', '6']);
            setSetB(['2', '4', '6']);
            setOp('union');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          <div className="space-y-2 rounded-xl bg-[#070B18] border border-white/10 p-3 text-xs">
            <div className="font-bold text-cyan-300">Event A Outcomes:</div>
            <div className="flex flex-wrap gap-1.5">
              {UNIVERSE.map((u) => (
                <button key={`A-${u}`} type="button" onClick={() => toggleItem('A', u)} className={`w-8 h-8 rounded-lg font-mono font-bold border cursor-pointer ${setA.includes(u) ? 'bg-cyan-500 text-black border-cyan-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                  {u}
                </button>
              ))}
            </div>
            <div className="font-bold text-amber-300 pt-1">Event B Outcomes:</div>
            <div className="flex flex-wrap gap-1.5">
              {UNIVERSE.map((u) => (
                <button key={`B-${u}`} type="button" onClick={() => toggleItem('B', u)} className={`w-8 h-8 rounded-lg font-mono font-bold border cursor-pointer ${setB.includes(u) ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                  {u}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {OPS.map((o) => (
              <button key={o.id} type="button" onClick={() => setOp(o.id)} className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${op === o.id ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                {o.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className={`px-2.5 py-1 rounded-full border font-semibold ${res.isMutuallyExclusive ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300' : 'bg-white/5 border-white/10 text-slate-400'}`}>
              {res.isMutuallyExclusive ? 'Mutually Exclusive (A ∩ B = ∅)' : 'Not Mutually Exclusive'}
            </span>
            <span className={`px-2.5 py-1 rounded-full border font-semibold ${res.isExhaustive ? 'bg-cyan-500/15 border-cyan-400/30 text-cyan-300' : 'bg-white/5 border-white/10 text-slate-400'}`}>
              {res.isExhaustive ? 'Exhaustive (A ∪ B = S)' : 'Not Exhaustive'}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <TwoEventVennSVG
            highlightMode={activeOpMeta.vennMode}
            isMutuallyExclusive={res.isMutuallyExclusive}
            pAB={setA.filter((x) => setB.includes(x)).length}
            pOnlyA={setA.filter((x) => !setB.includes(x)).length}
            pOnlyB={setB.filter((x) => !setA.includes(x)).length}
            pNeither={UNIVERSE.filter((x) => !setA.includes(x) && !setB.includes(x)).length}
          />
          <BlockMath math={String.raw`${activeOpMeta.tex} = \{${res.resultOutcomes.join(', ') || '\\varnothing'}\}`} />
          <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] text-emerald-300 uppercase">Included ({res.resultOutcomes.length})</div>
              <div className="text-white mt-0.5">&#123;{res.resultOutcomes.join(', ') || '∅'}&#125;</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] text-slate-400 uppercase">Excluded ({res.excludedOutcomes.length})</div>
              <div className="text-slate-300 mt-0.5">&#123;{res.excludedOutcomes.join(', ') || '∅'}&#125;</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
