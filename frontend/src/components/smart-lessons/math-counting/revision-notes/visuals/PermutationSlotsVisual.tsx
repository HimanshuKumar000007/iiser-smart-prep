import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const PermutationSlotsVisual: React.FC = () => {
  const [n, setN] = useState<number>(5);
  const [r, setR] = useState<number>(3);
  const [repetitionAllowed, setRepetitionAllowed] = useState<boolean>(false);

  const safeR = Math.min(r, n);

  // Compute nPr or n^r
  const computeCount = () => {
    if (repetitionAllowed) {
      return Math.pow(n, safeR);
    }
    let p = 1;
    for (let i = 0; i < safeR; i++) {
      p *= n - i;
    }
    return p;
  };

  const count = computeCount();

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
            Position-Filling Slot Model (${safeR}$ slots from ${n}$ items)
          </span>
          <span className="text-[11px] text-white/60">
            Visualizing the multiplication principle derivation: Slot 1 has n choices, Slot 2 has n−1 choices...
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-[#090D22] p-1 rounded-xl border border-white/10 text-xs font-mono">
          <button
            onClick={() => setRepetitionAllowed(false)}
            className={`px-2.5 py-1 rounded-lg transition cursor-pointer font-bold ${
              !repetitionAllowed ? 'bg-amber-500 text-black' : 'text-white/60 hover:text-white'
            }`}
          >
            No Repetition ({'^nP_r'})
          </button>
          <button
            onClick={() => setRepetitionAllowed(true)}
            className={`px-2.5 py-1 rounded-lg transition cursor-pointer font-bold ${
              repetitionAllowed ? 'bg-cyan-500 text-black' : 'text-white/60 hover:text-white'
            }`}
          >
            With Repetition ({'n^r'})
          </button>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
        <label className="flex items-center justify-between bg-[#090D22] px-3 py-2 rounded-lg border border-white/10">
          <span className="text-white/70">Total distinct items (n):</span>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={2}
              max={7}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-24 accent-amber-400"
            />
            <strong className="text-amber-300 w-4 text-right">{n}</strong>
          </div>
        </label>
        <label className="flex items-center justify-between bg-[#090D22] px-3 py-2 rounded-lg border border-white/10">
          <span className="text-white/70">Ordered slots to fill (r):</span>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={1}
              max={n}
              value={safeR}
              onChange={(e) => setR(Number(e.target.value))}
              className="w-24 accent-cyan-400"
            />
            <strong className="text-cyan-300 w-4 text-right">{safeR}</strong>
          </div>
        </label>
      </div>

      {/* Ordered Slots Box Visualization */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono uppercase text-white/50 block">Slot Choices Chain:</span>
        <div className="flex flex-wrap items-center gap-2">
          {Array.from({ length: safeR }).map((_, idx) => {
            const choices = repetitionAllowed ? n : n - idx;
            return (
              <React.Fragment key={idx}>
                <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/30 text-center min-w-[75px] space-y-1">
                  <span className="text-[10px] font-mono uppercase text-white/50 block">Slot {idx + 1}</span>
                  <div className="text-lg font-mono font-bold text-amber-300">{choices}</div>
                  <span className="text-[9.5px] font-mono text-cyan-300 block">choices</span>
                </div>
                {idx < safeR - 1 && <span className="text-white/40 font-mono font-bold text-base">×</span>}
              </React.Fragment>
            );
          })}
          <span className="text-white/40 font-mono font-bold text-base">=</span>
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/40 text-center min-w-[95px] space-y-0.5">
            <span className="text-[10px] font-mono uppercase text-amber-300 block font-bold">Total Ways</span>
            <div className="text-lg font-mono font-bold text-white">{count}</div>
          </div>
        </div>
      </div>

      {/* Formal KaTeX Derivation Summary */}
      <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div>
          <span className="text-white/50 mr-2 font-mono">Formula:</span>
          {repetitionAllowed ? (
            <InlineMath math={`n^r = ${n}^{${safeR}} = ${count}`} />
          ) : (
            <InlineMath math={`{}^n P_r = \\frac{n!}{(n-r)!} = \\frac{${n}!}{${n - safeR}!} = ${count}`} />
          )}
        </div>
        <span className="text-[11px] text-white/60">
          Special cases: <InlineMath math="{}^nP_0 = 1" />, <InlineMath math="{}^nP_n = n!" />
        </span>
      </div>
    </div>
  );
};
