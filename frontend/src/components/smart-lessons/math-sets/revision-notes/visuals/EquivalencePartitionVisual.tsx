import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { InlineMath } from '../../MathView';

export const EquivalencePartitionVisual: React.FC = () => {
  const [modulus, setModulus] = useState<number>(3);
  const sampleNums = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  const classes = Array.from({ length: modulus }, (_, rem) =>
    sampleNums.filter((x) => x % modulus === rem)
  );

  const palette = [
    'border-amber-500/40 bg-amber-500/10 text-amber-200',
    'border-cyan-500/40 bg-cyan-500/10 text-cyan-200',
    'border-emerald-500/40 bg-emerald-500/10 text-emerald-200',
    'border-purple-500/40 bg-purple-500/10 text-purple-200',
    'border-rose-500/40 bg-rose-500/10 text-rose-200',
  ];

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      {/* Three-Condition Checklist */}
      <div className="p-3 rounded-xl bg-[#090D22] border border-emerald-500/25">
        <span className="text-[10.5px] font-mono uppercase text-emerald-300 font-bold block mb-2">
          Three-Condition Verification Checklist = Equivalence Relation
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="p-2.5 rounded-lg bg-[#050814] border border-white/10 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">1. Reflexive</strong>
              <InlineMath math="(a, a) \in R \;\forall a \in A" />
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#050814] border border-white/10 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">2. Symmetric</strong>
              <InlineMath math="(a,b) \in R \Rightarrow (b,a) \in R" />
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-[#050814] border border-white/10 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">3. Transitive</strong>
              <InlineMath math="(a,b), (b,c) \in R \Rightarrow (a,c) \in R" />
            </div>
          </div>
        </div>
      </div>

      {/* Congruence Modulo Partition Explorer */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
              Partition via Congruence Modulo <InlineMath math={`n = ${modulus}`} /> on{' '}
              <InlineMath math="\{0, 1, \dots, 11\}" />
            </span>
            <span className="text-[11px] text-white/60">
              <InlineMath math={`a \\sim b \\iff ${modulus} \\mid (a - b)`} /> splits the set into {modulus} disjoint blocks whose union is the whole set.
            </span>
          </div>

          <div className="flex gap-1.5">
            {[2, 3, 4, 5].map((m) => (
              <button
                key={m}
                onClick={() => setModulus(m)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                  modulus === m
                    ? 'bg-amber-500 text-black'
                    : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
                }`}
              >
                mod {m}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {classes.map((members, rem) => (
            <div
              key={rem}
              className={`p-3 rounded-xl border ${palette[rem % palette.length]}`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-xs font-bold">
                  Class [{rem}]
                </span>
                <span className="font-mono text-[10px] opacity-75">
                  x ≡ {rem} (mod {modulus})
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {members.map((num) => (
                  <span
                    key={num}
                    className="px-2 py-0.5 rounded bg-black/40 border border-white/15 font-mono text-xs"
                  >
                    {num}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
