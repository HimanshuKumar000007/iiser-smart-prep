import React, { useState } from 'react';
import { Target, RefreshCw, Sparkles, Check, Sliders, Calculator, Hash } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

function computeNCr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  if (r === 0 || r === n) return 1;
  const k = Math.min(r, n - r);
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - i + 1)) / i;
  return Math.round(c);
}

export function BinomialGeneralTermFinder() {
  const [n, setN] = useState<number>(9);
  const [p, setP] = useState<number>(2); // power of x in 1st term
  const [q, setQ] = useState<number>(1); // power of x in denominator of 2nd term
  const [coeffA, setCoeffA] = useState<number>(3);
  const [coeffB, setCoeffB] = useState<number>(-1);
  const [targetPower, setTargetPower] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'independent' | 'middle' | 'target'>('independent');

  const handleReset = () => {
    setN(9);
    setP(2);
    setQ(1);
    setCoeffA(3);
    setCoeffB(-1);
    setTargetPower(0);
    setActiveTab('independent');
  };

  // Term Independent of x: p(n - r) - q*r = 0 => pn = (p + q)r => r = pn / (p + q)
  const indepNumerator = p * n;
  const indepDenominator = p + q;
  const indepR = indepNumerator % indepDenominator === 0 ? indepNumerator / indepDenominator : null;
  const indepValid = indepR !== null && indepR >= 0 && indepR <= n;

  // Middle Terms
  const isEven = n % 2 === 0;
  const middleTermIndices = isEven
    ? [{ termNum: n / 2 + 1, r: n / 2 }]
    : [
        { termNum: (n + 1) / 2, r: (n - 1) / 2 },
        { termNum: (n + 3) / 2, r: (n + 1) / 2 },
      ];

  // Target Exponent Solver: p(n - r) - q*r = target => pn - target = (p + q)r
  const targetNumerator = p * n - targetPower;
  const targetR = targetNumerator % indepDenominator === 0 ? targetNumerator / indepDenominator : null;
  const targetValid = targetR !== null && targetR >= 0 && targetR <= n;

  // Preset Configurations
  const applyPreset = (preset: 'ncert' | 'even' | 'cube') => {
    if (preset === 'ncert') {
      // (3x^2 - 1/3x)^9
      setN(9);
      setP(2);
      setQ(1);
      setCoeffA(3);
      setCoeffB(-1);
      setTargetPower(0);
    } else if (preset === 'even') {
      // (x^2 + 1/x)^6
      setN(6);
      setP(2);
      setQ(1);
      setCoeffA(1);
      setCoeffB(1);
      setTargetPower(0);
    } else {
      // (2x - 1/x^2)^10
      setN(10);
      setP(1);
      setQ(2);
      setCoeffA(2);
      setCoeffB(-1);
      setTargetPower(4);
    }
  };

  return (
    <div className="my-6 rounded-2xl bg-[#090D22] border border-amber-500/20 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-cyan-500/10 to-transparent border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              High-Yield Priority Laboratory
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              General Term & Independent / Middle Terms Solver
            </h4>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
          title="Reset"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Expression Badge */}
        <div className="p-3.5 rounded-xl bg-[#060918] border border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase text-white/40 block">Current Binomial Expression</span>
            <div className="text-sm sm:text-base font-mono text-amber-300 font-bold">
              <InlineMath
                math={`\\left( ${coeffA} x^{${p}} ${coeffB < 0 ? '-' : '+'} \\frac{${Math.abs(coeffB)}}{x^{${q}}} \\right)^{${n}}`}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-white/40 font-mono">Presets:</span>
            <button
              onClick={() => applyPreset('ncert')}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
            >
              (3x² − 1/x)⁹
            </button>
            <button
              onClick={() => applyPreset('even')}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
            >
              (x² + 1/x)⁶
            </button>
            <button
              onClick={() => applyPreset('cube')}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
            >
              (2x − 1/x²)¹⁰
            </button>
          </div>
        </div>

        {/* Sliders for Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-[#060918] border border-white/5 space-y-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/60">Power n:</span>
              <span className="font-bold text-amber-300">{n}</span>
            </div>
            <input
              type="range"
              min={1}
              max={15}
              value={n}
              onChange={(e) => setN(parseInt(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#060918] border border-white/5 space-y-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/60">Power p (x^p):</span>
              <span className="font-bold text-cyan-300">{p}</span>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              value={p}
              onChange={(e) => setP(parseInt(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#060918] border border-white/5 space-y-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/60">Power q (1/x^q):</span>
              <span className="font-bold text-emerald-300">{q}</span>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              value={q}
              onChange={(e) => setQ(parseInt(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#060918] border border-white/5 space-y-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/60">Coeff A:</span>
              <span className="font-bold text-violet-300">{coeffA}</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={coeffA}
              onChange={(e) => setCoeffA(parseInt(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-[#060918] border border-white/10">
          <button
            onClick={() => setActiveTab('independent')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'independent'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            1. Term Independent of x (x⁰)
          </button>
          <button
            onClick={() => setActiveTab('middle')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'middle'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            2. Middle Term(s) Finder
          </button>
          <button
            onClick={() => setActiveTab('target')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'target'
                ? 'bg-emerald-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            3. Arbitrary Exponent Solver (xᵏ)
          </button>
        </div>

        {/* Tab 1: Term Independent of x */}
        {activeTab === 'independent' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
              <span className="text-xs font-mono uppercase text-amber-400 font-bold block">
                Algebraic Derivation for Exponent = 0
              </span>
              <div className="space-y-1 font-mono text-xs sm:text-sm text-white/80">
                <p>
                  General Term: <InlineMath math="T_{r+1} = {}^n C_r (A x^p)^{n-r} (B x^{-q})^r" />
                </p>
                <p className="pt-1">
                  Power of <InlineMath math="x" />: <InlineMath math="p(n - r) - q r = pn - (p + q)r = 0" />
                </p>
                <p className="text-amber-300 font-bold pt-1">
                  Solving for r: <InlineMath math={`r = \\frac{p \\cdot n}{p + q} = \\frac{${p} \\times ${n}}{${p} + ${q}} = \\frac{${indepNumerator}}{${indepDenominator}}`} />
                </p>
              </div>

              {indepValid ? (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Independent Term Exists at r = {indepR}!</span>
                  </div>
                  <div className="space-y-1 font-mono text-xs sm:text-sm text-white/90">
                    <p>
                      This is the <strong className="text-amber-300">{(indepR ?? 0) + 1}-th term</strong>: <InlineMath math={`T_{${(indepR ?? 0) + 1}}`} />.
                    </p>
                    <p>
                      Coefficient: <InlineMath math={`{}^{${n}}C_{${indepR}} \\times (${coeffA})^{${n - (indepR ?? 0)}} \\times (${coeffB})^{${indepR}}`} />
                    </p>
                    <p className="text-base font-bold text-amber-300 pt-1">
                      Numerical Value = {computeNCr(n, indepR ?? 0) * Math.pow(coeffA, n - (indepR ?? 0)) * Math.pow(coeffB, indepR ?? 0)}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-300 font-sans space-y-1">
                  <span className="font-bold font-mono">No Term Independent of x Exists!</span>
                  <p>
                    Since <InlineMath math={`\\frac{${indepNumerator}}{${indepDenominator}} = ${(indepNumerator / indepDenominator).toFixed(2)}`} /> is not an integer in the range <InlineMath math={`0 \\le r \\le ${n}`} />, no term has an exponent of zero.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Middle Term Finder */}
        {activeTab === 'middle' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-xs font-mono uppercase text-cyan-400 font-bold">
                  Parity Analysis at n = {n} ({isEven ? 'EVEN' : 'ODD'})
                </span>
                <span className="text-xs font-mono text-white/60">
                  Total Terms = n + 1 = {n + 1}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-white/70 font-sans">
                  {isEven ? (
                    <span>Since <InlineMath math="n" /> is even, there is <strong>exactly 1 middle term</strong> at position <InlineMath math="\frac{n}{2} + 1" />.</span>
                  ) : (
                    <span>Since <InlineMath math="n" /> is odd, there are <strong>exactly 2 middle terms</strong> at positions <InlineMath math="\frac{n+1}{2}" /> and <InlineMath math="\frac{n+3}{2}" />.</span>
                  )}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {middleTermIndices.map((item, idx) => {
                    const nCr = computeNCr(n, item.r);
                    const powerA = n - item.r;
                    const powerB = item.r;
                    const val = nCr * Math.pow(coeffA, powerA) * Math.pow(coeffB, powerB);
                    const netPowerX = p * powerA - q * powerB;

                    return (
                      <div key={idx} className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/25 space-y-1.5 font-mono">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-cyan-300">
                            Middle Term {idx + 1}: T_{item.termNum} (r = {item.r})
                          </span>
                          <span className="text-xs text-white/40">ⁿC_{item.r} = {nCr}</span>
                        </div>
                        <p className="text-xs text-white/80">
                          Formula: <InlineMath math={`{}^{${n}}C_{${item.r}} a^{${powerA}} b^{${powerB}}`} />
                        </p>
                        <p className="text-xs text-amber-300 font-bold">
                          Term = {val} x^{netPowerX}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Arbitrary Exponent Solver */}
        {activeTab === 'target' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-white/70">Target Power of x (k):</span>
                <span className="font-bold text-emerald-300 text-sm">x^{targetPower}</span>
              </div>
              <input
                type="range"
                min={-10}
                max={20}
                value={targetPower}
                onChange={(e) => setTargetPower(parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono text-xs sm:text-sm">
              <p className="text-white/70">
                Equation:{' '}
                <InlineMath
                  math={`pn - (p + q)r = ${targetPower} \\implies r = \\frac{${p * n} - (${targetPower})}{${p + q}} = \\frac{${targetNumerator}}{${indepDenominator}}`}
                />
              </p>
              {targetValid ? (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-sans space-y-1">
                  <p className="font-bold font-mono">
                    Term with <InlineMath math={`x^{${targetPower}}`} /> found at r = {targetR} (Term T_{targetR !== null ? targetR + 1 : 1})!
                  </p>
                  <p className="text-xs text-white/80 font-mono">
                    Coefficient = {computeNCr(n, targetR ?? 0) * Math.pow(coeffA, n - (targetR ?? 0)) * Math.pow(coeffB, targetR ?? 0)}
                  </p>
                </div>
              ) : (
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs font-sans">
                  No term containing <InlineMath math={`x^{${targetPower}}`} /> exists in this expansion.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
