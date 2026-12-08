import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { fmtNum } from '../../limitsEngine';

export const AlgebraicIndeterminateLab: React.FC = () => {
  const [method, setMethod] = useState<'power-diff' | 'conjugate' | 'infinity'>('power-diff');
  const [paramN, setParamN] = useState<number>(3); // for x^n - a^n
  const [paramA, setParamA] = useState<number>(2); // base a
  const [infinityDegreeP, setInfinityDegreeP] = useState<number>(2);
  const [infinityDegreeQ, setInfinityDegreeQ] = useState<number>(2);
  const [leadP, setLeadP] = useState<number>(4);
  const [leadQ, setLeadQ] = useState<number>(2);

  // Power diff calculations
  const powerDiffResult = paramN * Math.pow(paramA, paramN - 1);

  // Conjugate calculation for sqrt(a + x) - sqrt(a) / x
  const conjugateResult = 1 / (2 * Math.sqrt(paramA));

  // Infinity degree calculation
  const infinityResult = useMemo(() => {
    if (infinityDegreeP < infinityDegreeQ) return { text: '0', val: 0 };
    if (infinityDegreeP === infinityDegreeQ) return { text: `${leadP}/${leadQ} = ${fmtNum(leadP / leadQ)}`, val: leadP / leadQ };
    return { text: leadP * leadQ > 0 ? '+∞' : '-∞', val: Infinity };
  }, [infinityDegreeP, infinityDegreeQ, leadP, leadQ]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      {/* Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 04 Lab: Algebraic Indeterminate Reduction
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Factorization, Rationalization &amp; Degrees at Infinity
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          {(['power-diff', 'conjugate', 'infinity'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMethod(m)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                method === m
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {m === 'power-diff' ? 'Power Diff xⁿ - aⁿ' : m === 'conjugate' ? 'Conjugate √' : 'Limits at ∞'}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Sub-Panel */}
      {method === 'power-diff' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-mono text-xs">
            <span className="text-cyan-300 font-bold block">Standard Power Difference Theorem:</span>
            <div className="p-3 rounded-lg bg-black/60 text-center text-amber-300 text-sm overflow-x-auto">
              <BlockMath math={`\\lim_{x \\to ${paramA}} \\frac{x^{${paramN}} - ${Math.pow(paramA, paramN)}}{x - ${paramA}} = ${paramN} \\cdot (${paramA})^{${paramN - 1}} = ${powerDiffResult}`} />
            </div>

            <div className="space-y-1.5 text-slate-300 text-[11px]">
              <span className="text-emerald-400 font-bold block">Algebraic Factor Cancellation Step:</span>
              <p className="bg-white/[0.02] p-2 rounded border border-white/5">
                x^{paramN} - {paramA}^{paramN} = (x - {paramA})(x^{paramN - 1} + x^{paramN - 2}({paramA}) + ... + {paramA}^{paramN - 1}).
                <br />
                Dividing by (x - {paramA}) eliminates the 0/0 factor. Substituting x = {paramA} yields {paramN} identical terms of {paramA}^{paramN - 1}.
              </p>
            </div>
          </div>

          <div className="md:col-span-5 space-y-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
              <div className="flex justify-between">
                <span className="text-white/70">Exponent n:</span>
                <span className="text-amber-300 font-bold">n = {paramN}</span>
              </div>
              <input
                type="range"
                min="1"
                max="6"
                step="1"
                value={paramN}
                onChange={(e) => setParamN(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
              <div className="flex justify-between">
                <span className="text-white/70">Target Base a:</span>
                <span className="text-cyan-300 font-bold">a = {paramA}</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={paramA}
                onChange={(e) => setParamA(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-center">
              <span className="text-[10px] text-cyan-300 font-bold block uppercase">Evaluated Limit:</span>
              <span className="text-lg font-bold text-white font-mono">{powerDiffResult}</span>
            </div>
          </div>
        </div>
      )}

      {method === 'conjugate' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-mono text-xs">
            <span className="text-cyan-300 font-bold block">Conjugate Radical Rationalization:</span>
            <div className="p-3 rounded-lg bg-black/60 text-center text-amber-300 text-sm overflow-x-auto">
              <BlockMath math={`\\lim_{x \\to 0} \\frac{\\sqrt{${paramA} + x} - \\sqrt{${paramA}}}{x} = \\frac{1}{2\\sqrt{${paramA}}} = ${fmtNum(conjugateResult)}`} />
            </div>

            <div className="space-y-1 text-slate-300 text-[11px]">
              <span className="text-emerald-400 font-bold block">Conjugate Multiplier Proof:</span>
              <p className="bg-white/[0.02] p-2 rounded border border-white/5">
                Multiply numerator and denominator by (√({paramA} + x) + √{paramA}):
                <br />
                Numerator becomes ({paramA} + x) - {paramA} = x.
                <br />
                The x in numerator and denominator cancels, leaving 1 / (√({paramA} + x) + √{paramA}) → 1 / (2√{paramA}).
              </p>
            </div>
          </div>

          <div className="md:col-span-5 space-y-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
              <div className="flex justify-between">
                <span className="text-white/70">Radicand a:</span>
                <span className="text-cyan-300 font-bold">a = {paramA}</span>
              </div>
              <input
                type="range"
                min="1"
                max="9"
                step="1"
                value={paramA}
                onChange={(e) => setParamA(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-center">
              <span className="text-[10px] text-cyan-300 font-bold block uppercase">Evaluated Derivative Value:</span>
              <span className="text-lg font-bold text-white font-mono">{fmtNum(conjugateResult)}</span>
            </div>
          </div>
        </div>
      )}

      {method === 'infinity' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-mono text-xs">
            <span className="text-cyan-300 font-bold block">Rational Function Limit as x → ∞:</span>
            <div className="p-3 rounded-lg bg-black/60 text-center text-amber-300 text-sm overflow-x-auto">
              <BlockMath math={`\\lim_{x \\to \\infty} \\frac{${leadP} x^{${infinityDegreeP}} + \\dots}{${leadQ} x^{${infinityDegreeQ}} + \\dots} = ${infinityResult.text}`} />
            </div>

            <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 space-y-1 text-[11px] text-slate-300">
              <span className="text-emerald-400 font-bold block">Degree Comparison Rule:</span>
              {infinityDegreeP < infinityDegreeQ && (
                <span className="text-cyan-300">deg(P) &lt; deg(Q): Denominator grows faster → Limit is 0.</span>
              )}
              {infinityDegreeP === infinityDegreeQ && (
                <span className="text-emerald-300">deg(P) = deg(Q): Leading coefficient ratio → Limit is {leadP}/{leadQ}.</span>
              )}
              {infinityDegreeP > infinityDegreeQ && (
                <span className="text-rose-300">deg(P) &gt; deg(Q): Numerator dominates → Limit diverges to {infinityResult.text}.</span>
              )}
            </div>
          </div>

          <div className="md:col-span-5 space-y-2 text-xs font-mono">
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[#090D22] border border-white/5">
                <span className="text-white/60 block text-[10px]">Numerator deg(p):</span>
                <span className="text-amber-300 font-bold">{infinityDegreeP}</span>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={infinityDegreeP}
                  onChange={(e) => setInfinityDegreeP(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-400 mt-1"
                />
              </div>
              <div className="p-2.5 rounded-xl bg-[#090D22] border border-white/5">
                <span className="text-white/60 block text-[10px]">Denominator deg(q):</span>
                <span className="text-cyan-300 font-bold">{infinityDegreeQ}</span>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={infinityDegreeQ}
                  onChange={(e) => setInfinityDegreeQ(parseInt(e.target.value, 10))}
                  className="w-full accent-cyan-400 mt-1"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-center">
              <span className="text-[10px] text-white/50 uppercase block">Result at Infinity:</span>
              <span className="text-base font-bold text-emerald-400">{infinityResult.text}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
