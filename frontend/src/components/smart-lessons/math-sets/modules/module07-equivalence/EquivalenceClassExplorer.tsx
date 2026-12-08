import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, Layers, Grid } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export const EquivalenceClassExplorer: React.FC = () => {
  const [modN, setModN] = useState<number>(3);
  const [testNum, setTestNum] = useState<number>(11);

  // Set of sample integers 0 to 17
  const numbers = Array.from({ length: 18 }, (_, i) => i);

  // Color palette for equivalence classes
  const classColors = [
    'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
    'border-amber-500/40 bg-amber-500/10 text-amber-300',
    'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    'border-violet-500/40 bg-violet-500/10 text-violet-300',
    'border-rose-500/40 bg-rose-500/10 text-rose-300',
  ];

  // Group into equivalence classes
  const classes: number[][] = Array.from({ length: modN }, () => []);
  numbers.forEach((num) => {
    const rem = ((num % modN) + modN) % modN;
    classes[rem].push(num);
  });

  const testRem = ((testNum % modN) + modN) % modN;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Lab 07 • Equivalence Classes &amp; Partition Explorer
            </h4>
          </div>
          <p className="text-xs sm:text-[13px] text-white/70">
            Explore congruence modulo n (a ≡ b mod n), observe color-coded disjoint equivalence classes [r], and verify the Fundamental Partition Theorem.
          </p>
        </div>

        <button
          onClick={() => {
            setModN(3);
            setTestNum(11);
          }}
          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          Reset Modulo 3
        </button>
      </div>

      {/* Modulo Selector */}
      <div className="space-y-2">
        <label className="text-xs font-mono text-white/50 uppercase block">
          Select Modulus n: Relation a ≡ b (mod n) ⟺ n | (a - b)
        </label>
        <div className="flex flex-wrap gap-2">
          {[2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setModN(n)}
              className={`px-4 py-2 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer ${
                modN === n
                  ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
                  : 'bg-[#060814] text-white/70 hover:text-white border border-white/10'
              }`}
            >
              Modulo {n} ({n} Equivalence Classes)
            </button>
          ))}
        </div>
      </div>

      {/* Visual Partition Bubbles */}
      <div className="space-y-3">
        <div className="flex justify-between items-center text-xs">
          <span className="font-heading font-bold text-white/80">
            Disjoint Equivalence Classes Partitioning the Set S = {"{0, 1, 2, ..., 17}"}:
          </span>
          <span className="font-mono text-white/40 text-[11px]">{modN} Disjoint Blocks</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {classes.map((members, rem) => (
            <div
              key={rem}
              className={`p-4 rounded-xl border space-y-2 ${classColors[rem % classColors.length]}`}
            >
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold text-sm">
                  Class [{rem}] = {`{ x | x ≡ ${rem} (mod ${modN}) }`}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40">
                  rem = {rem}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                {members.map((m) => (
                  <span
                    key={m}
                    className={`px-2 py-0.5 rounded ${
                      m === testNum
                        ? 'bg-white text-black font-extrabold ring-2 ring-white scale-110 shadow'
                        : 'bg-black/30 text-white'
                    }`}
                  >
                    {m}
                  </span>
                ))}
              </div>

              <p className="text-[11px] opacity-80 pt-1 font-sans">
                Any two members in this bubble differ by an exact multiple of {modN}.
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Test Element Membership Finder */}
      <div className="p-4 rounded-xl bg-[#060814] border border-white/5 space-y-2 text-xs">
        <span className="text-white/40 uppercase font-mono text-[10.5px] block font-bold">
          Equivalence Class Lookup Probe
        </span>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-white/70">Test Integer x =</span>
            <input
              type="number"
              value={testNum}
              onChange={(e) => setTestNum(Number(e.target.value))}
              className="w-20 px-2.5 py-1 bg-white/5 border border-white/10 rounded font-mono text-cyan-300 font-bold focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="font-mono text-xs text-white/90">
            {testNum} mod {modN} = <span className="text-amber-400 font-bold">{testRem}</span> &implies;{' '}
            <span className="text-emerald-400 font-bold">
              {testNum} ∈ [{testRem}]
            </span>
          </div>
        </div>
      </div>

      {/* Fundamental Partition Theorem Verification */}
      <div className="p-4 rounded-xl bg-[#070B1A] border border-cyan-500/20 space-y-2 text-xs">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-cyan-300 font-bold font-heading">
            Fundamental Theorem of Equivalence Relations Verified:
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11.5px] text-white/70 pt-1">
          <div className="p-2.5 rounded bg-[#04060E] border border-white/5">
            <strong className="text-white block mb-0.5">1. Non-Empty:</strong>
            Every equivalence class contains at least its representative: [a] ≠ ∅.
          </div>
          <div className="p-2.5 rounded bg-[#04060E] border border-white/5">
            <strong className="text-white block mb-0.5">2. Pairwise Disjoint:</strong>
            For any i ≠ j, [i] ∩ [j] = ∅. No element belongs to two different classes.
          </div>
          <div className="p-2.5 rounded bg-[#04060E] border border-white/5">
            <strong className="text-white block mb-0.5">3. Exhaustive Union:</strong>
            The union of all classes [0] ∪ [1] ∪ ... exactly equals the entire base set S.
          </div>
        </div>
      </div>
    </div>
  );
};
