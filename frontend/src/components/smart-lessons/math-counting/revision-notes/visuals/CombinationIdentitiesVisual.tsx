import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

type IdentityTab = 'symmetry' | 'pascal' | 'absorption' | 'sums' | 'vandermonde';

export const CombinationIdentitiesVisual: React.FC = () => {
  const [activeTab, setActiveTab] = useState<IdentityTab>('pascal');
  const [testN, setTestN] = useState<number>(6);
  const [testR, setTestR] = useState<number>(3);

  // Helper nCr
  const nCr = (n: number, r: number): number => {
    if (r < 0 || r > n) return 0;
    let num = 1;
    let den = 1;
    for (let i = 0; i < r; i++) {
      num *= n - i;
      den *= i + 1;
    }
    return Math.round(num / den);
  };

  const safeR = Math.min(testR, testN);

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      {/* Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Combination Identities &amp; Verification Studio
          </span>
          <span className="text-[11px] text-white/60">
            Interactive proofs and numerical confirmation of classical combinatorial identities.
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['pascal', "Pascal's Identity"],
              ['symmetry', 'Symmetry (nCr = nCn-r)'],
              ['absorption', 'Absorption (r·nCr = n·n-1Cr-1)'],
              ['sums', 'Row Sums (2ⁿ & 2ⁿ⁻¹)'],
              ['vandermonde', "Vandermonde's"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition cursor-pointer ${
                activeTab === id
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Sliders for N and R */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
        <label className="flex items-center justify-between bg-[#090D22] px-3 py-2 rounded-lg border border-white/10">
          <span className="text-white/70">Parameter n = {testN}</span>
          <input
            type="range"
            min={2}
            max={8}
            value={testN}
            onChange={(e) => setTestN(Number(e.target.value))}
            className="w-28 accent-amber-400"
          />
        </label>
        <label className="flex items-center justify-between bg-[#090D22] px-3 py-2 rounded-lg border border-white/10">
          <span className="text-white/70">Parameter r = {safeR}</span>
          <input
            type="range"
            min={1}
            max={testN}
            value={safeR}
            onChange={(e) => setTestR(Number(e.target.value))}
            className="w-28 accent-cyan-400"
          />
        </label>
      </div>

      {/* Identity Panels */}
      {activeTab === 'pascal' && (
        <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2.5 text-xs font-mono">
          <span className="text-[10px] uppercase text-cyan-300 block font-bold">Pascal's Recursive Identity</span>
          <BlockMath math={`{}^nC_r = {}^{n-1}C_r + {}^{n-1}C_{r-1}`} />
          <div className="p-3 rounded-lg bg-[#050814] border border-white/10 text-center text-sm font-bold text-white">
            <InlineMath
              math={`{}^{${testN}}C_{${safeR}} = {}^{${testN - 1}}C_{${safeR}} + {}^{${testN - 1}}C_{${safeR - 1}} \\implies ${nCr(testN, safeR)} = ${nCr(testN - 1, safeR)} + ${nCr(testN - 1, safeR - 1)}`}
            />
          </div>
          <p className="text-[11px] text-white/70 font-sans leading-relaxed">
            <strong>Combinatorial Logic:</strong> Consider a designated person $X$. Subsets either exclude $X$ (choose all $r$ from the other $n-1$) or include $X$ (choose remaining $r-1$ from the other $n-1$).
          </p>
        </div>
      )}

      {activeTab === 'symmetry' && (
        <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/25 space-y-2.5 text-xs font-mono">
          <span className="text-[10px] uppercase text-amber-300 block font-bold">Complementary Selection / Symmetry</span>
          <BlockMath math={`{}^nC_r = {}^nC_{n-r}`} />
          <div className="p-3 rounded-lg bg-[#050814] border border-white/10 text-center text-sm font-bold text-white">
            <InlineMath math={`{}^{${testN}}C_{${safeR}} = {}^{${testN}}C_{${testN - safeR}} = ${nCr(testN, safeR)}`} />
          </div>
          <p className="text-[11px] text-white/70 font-sans leading-relaxed">
            <strong>Selection vs Rejection:</strong> Choosing <InlineMath math="r" /> objects to include in your team is logically identical to choosing <InlineMath math="n - r" /> objects to leave behind.
          </p>
        </div>
      )}

      {activeTab === 'absorption' && (
        <div className="p-4 rounded-xl bg-[#090D22] border border-emerald-500/25 space-y-2.5 text-xs font-mono">
          <span className="text-[10px] uppercase text-emerald-300 block font-bold">Absorption / Committee Chair Identity</span>
          <BlockMath math={`r \\cdot {}^nC_r = n \\cdot {}^{n-1}C_{r-1}`} />
          <div className="p-3 rounded-lg bg-[#050814] border border-white/10 text-center text-sm font-bold text-white">
            <InlineMath
              math={`${safeR} \\times {}^{${testN}}C_{${safeR}} = ${testN} \\times {}^{${testN - 1}}C_{${safeR - 1}} \\implies ${safeR * nCr(testN, safeR)} = ${testN * nCr(testN - 1, safeR - 1)}`}
            />
          </div>
          <p className="text-[11px] text-white/70 font-sans leading-relaxed">
            <strong>Two Perspectives:</strong> Form an <InlineMath math="r" />-person committee and pick 1 chair (<InlineMath math={String.raw`r \cdot {}^nC_r`} />), or choose the chair first from <InlineMath math="n" /> and fill remaining <InlineMath math="r-1" /> seats (<InlineMath math={String.raw`n \cdot {}^{n-1}C_{r-1}`} />).
          </p>
        </div>
      )}

      {activeTab === 'sums' && (
        <div className="p-4 rounded-xl bg-[#090D22] border border-purple-500/25 space-y-2.5 text-xs font-mono">
          <span className="text-[10px] uppercase text-purple-300 block font-bold">Total &amp; Even/Odd Indexed Subsets Sum</span>
          <BlockMath math={`\\sum_{r=0}^n {}^nC_r = 2^n, \\qquad \\sum_{\\text{even}} {}^nC_r = \\sum_{\\text{odd}} {}^nC_r = 2^{n-1} \\; (n \\ge 1)`} />
          <div className="p-3 rounded-lg bg-[#050814] border border-white/10 text-center text-sm font-bold text-white">
            <InlineMath math={`n = ${testN} \\implies \\text{Total} = 2^{${testN}} = ${Math.pow(2, testN)}, \\quad \\text{Even sum} = \\text{Odd sum} = 2^{${testN - 1}} = ${Math.pow(2, testN - 1)}`} />
          </div>
        </div>
      )}

      {activeTab === 'vandermonde' && (
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5 text-xs font-mono">
          <span className="text-[10px] uppercase text-cyan-300 block font-bold">Vandermonde&apos;s Convolution Identity</span>
          <BlockMath math={`\\sum_{k=0}^r {}^mC_k \\cdot {}^nC_{r-k} = {}^{m+n}C_r`} />
          <p className="text-[11px] text-white/70 font-sans leading-relaxed">
            <strong>Group Selection:</strong> Choosing a committee of <InlineMath math="r" /> people from two separate pools (<InlineMath math="m" /> men and <InlineMath math="n" /> women) by summing over all possible counts <InlineMath math="k" /> of men selected.
          </p>
        </div>
      )}
    </div>
  );
};
