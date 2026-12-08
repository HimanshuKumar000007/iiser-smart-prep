import React, { useState } from 'react';
import { Award, RefreshCw, Sparkles, Percent, ShieldCheck, Compass, Sliders } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

// Modular exponentiation
function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  let res = BigInt(1);
  base = base % mod;
  while (exp > 0n) {
    if (exp % 2n === 1n) res = (res * base) % mod;
    base = (base * base) % mod;
    exp = exp / 2n;
  }
  return res;
}

export function BinomialApplicationStudio() {
  const [activeTab, setActiveTab] = useState<'remainder' | 'approx' | 'synthesis'>('remainder');

  // Remainder Engine State
  const [baseA, setBaseA] = useState<number>(7);
  const [powerB, setPowerB] = useState<number>(103);
  const [divisorM, setDivisorM] = useState<number>(25);

  // Approximation State
  const [approxX, setApproxX] = useState<number>(0.002);
  const [approxN, setApproxN] = useState<number>(10);

  const handleReset = () => {
    setActiveTab('remainder');
    setBaseA(7);
    setPowerB(103);
    setDivisorM(25);
    setApproxX(0.002);
    setApproxN(10);
  };

  const applyPresetRemainder = (b: number, p: number, m: number) => {
    setBaseA(b);
    setPowerB(p);
    setDivisorM(m);
  };

  // Modular evaluation
  const remValue = divisorM > 0
    ? modPow(BigInt(baseA), BigInt(powerB), BigInt(divisorM)).toString()
    : '0';

  // Approximation calculations
  const exactVal = Math.pow(1 + approxX, approxN);
  const firstOrder = 1 + approxN * approxX;
  const secondOrder = 1 + approxN * approxX + (approxN * (approxN - 1) * Math.pow(approxX, 2)) / 2;
  const errorFirst = Math.abs((exactVal - firstOrder) / exactVal) * 100;
  const errorSecond = Math.abs((exactVal - secondOrder) / exactVal) * 100;

  return (
    <div className="my-6 rounded-2xl bg-[#090D22] border border-amber-500/20 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-cyan-500/10 to-transparent border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Synthesis & Applications Laboratory
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Binomial Remainder Arithmetic & Approximation Engine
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
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-[#060918] border border-white/10">
          <button
            onClick={() => setActiveTab('remainder')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'remainder'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            1. Divisibility & Remainder Engine
          </button>
          <button
            onClick={() => setActiveTab('approx')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'approx'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            2. Physics Small-x Approximation
          </button>
          <button
            onClick={() => setActiveTab('synthesis')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'synthesis'
                ? 'bg-emerald-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            3. Grand Chapter Master Map
          </button>
        </div>

        {/* Tab 1: Remainder Engine */}
        {activeTab === 'remainder' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-3">
              <span className="text-xs font-mono uppercase text-white/50 block font-bold">
                Find Remainder when A^B is divided by M:
              </span>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-white/70">Base A:</span>
                  <input
                    type="number"
                    min={2}
                    max={100}
                    value={baseA}
                    onChange={(e) => setBaseA(Math.max(2, parseInt(e.target.value) || 2))}
                    className="w-20 px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-white/70">Power B:</span>
                  <input
                    type="number"
                    min={1}
                    max={10000}
                    value={powerB}
                    onChange={(e) => setPowerB(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-24 px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-white/70">Divisor M:</span>
                  <input
                    type="number"
                    min={2}
                    max={1000}
                    value={divisorM}
                    onChange={(e) => setDivisorM(Math.max(2, parseInt(e.target.value) || 2))}
                    className="w-20 px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Presets */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] text-white/40 font-mono">Exam Presets:</span>
                <button
                  onClick={() => applyPresetRemainder(7, 103, 25)}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
                >
                  7¹⁰³ ÷ 25
                </button>
                <button
                  onClick={() => applyPresetRemainder(2, 2026, 7)}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
                >
                  2²⁰²⁶ ÷ 7
                </button>
                <button
                  onClick={() => applyPresetRemainder(3, 100, 8)}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
                >
                  3¹⁰⁰ ÷ 8
                </button>
              </div>
            </div>

            {/* Explanation & Result Card */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-cyan-500/5 to-transparent border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block">
                  Binomial Decomposition Principle
                </span>
                <p className="text-xs text-white/80 font-sans leading-relaxed">
                  Express the power in terms of a multiple of the divisor: <InlineMath math={`(M \\cdot k \\pm r)^n`} />. All terms in the binomial expansion contain factors of <InlineMath math="M" /> and vanish modulo <InlineMath math="M" />, leaving only the final term!
                </p>
                <div className="font-mono text-xs text-white/90">
                  Target: <InlineMath math={`${baseA}^{${powerB}} \\pmod{${divisorM}}`} />
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono uppercase text-white/40 block">Remainder</span>
                <span className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-mono">
                  {remValue}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Small-x Approximation Visualizer */}
        {activeTab === 'approx' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-white/70">Small variable (|x| ≪ 1):</span>
                    <span className="font-bold text-cyan-300">{approxX}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={Math.round(approxX * 1000)}
                    onChange={(e) => setApproxX(parseInt(e.target.value) / 1000)}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-white/70">Exponent n:</span>
                    <span className="font-bold text-amber-300">{approxN}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    value={approxN}
                    onChange={(e) => setApproxN(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Comparison Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1 font-mono">
                <span className="text-[10px] uppercase text-white/40 font-bold block">
                  Exact: (1 + x)ⁿ
                </span>
                <span className="text-base font-bold text-white">{exactVal.toFixed(6)}</span>
                <p className="text-[10px] text-white/40 font-sans">Full mathematical evaluation</p>
              </div>

              <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/25 space-y-1 font-mono">
                <span className="text-[10px] uppercase text-cyan-400 font-bold block">
                  1st Order: 1 + nx
                </span>
                <span className="text-base font-bold text-cyan-300">{firstOrder.toFixed(6)}</span>
                <p className="text-[10px] text-cyan-200/60 font-sans">
                  Error: {errorFirst.toFixed(4)}%
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-1 font-mono">
                <span className="text-[10px] uppercase text-amber-400 font-bold block">
                  2nd Order: 1 + nx + n(n-1)x²/2
                </span>
                <span className="text-base font-bold text-amber-300">{secondOrder.toFixed(6)}</span>
                <p className="text-[10px] text-amber-200/60 font-sans">
                  Error: {errorSecond.toFixed(5)}%
                </p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#050816] border border-white/10 text-xs text-white/70 font-sans">
              💡 <strong>Physics Utility:</strong> In relativity (<InlineMath math="\gamma = (1 - v^2/c^2)^{-1/2} \approx 1 + \frac{1}{2}\frac{v^2}{c^2}" />) and thermal physics, binomial approximations eliminate higher-order terms while maintaining &gt;99.9% accuracy.
            </div>
          </div>
        )}

        {/* Tab 3: Grand Chapter Master Map */}
        {activeTab === 'synthesis' && (
          <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-4">
            <span className="text-xs font-mono uppercase text-amber-400 font-bold block">
              Grand Chapter Architectural Roadmap
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                <span className="font-bold text-amber-300 font-mono block">1. Foundations</span>
                <p className="text-white/60">Product Rule (<InlineMath math="m \times n" />), Sum Rule (<InlineMath math="m + n" />), and Factorial algebra (<InlineMath math="n!" />, <InlineMath math="0! = 1" />).</p>
              </div>

              <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                <span className="font-bold text-cyan-300 font-mono block">2. Permutations</span>
                <p className="text-white/60">Linear orderings (<InlineMath math="{}^nP_r" />), identical items multinomial, and circular symmetries <InlineMath math="(n-1)!" />.</p>
              </div>

              <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                <span className="font-bold text-emerald-300 font-mono block">3. Combinations</span>
                <p className="text-white/60">Unordered subsets (<InlineMath math="{}^nC_r" />), polygon diagonals <InlineMath math="\frac{n(n-3)}{2}" />, and triangles.</p>
              </div>

              <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                <span className="font-bold text-violet-300 font-mono block">4. Advanced Partitions</span>
                <p className="text-white/60">Stars & Bars integer solutions (<InlineMath math="{}^{n+r-1}C_{r-1}" />) and derangements <InlineMath math="D_n" />.</p>
              </div>

              <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                <span className="font-bold text-amber-300 font-mono block">5. Pascal&apos;s Triangle</span>
                <p className="text-white/60">Addition rule <InlineMath math="{}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r" /> and row sums <InlineMath math="2^n" />.</p>
              </div>

              <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                <span className="font-bold text-cyan-300 font-mono block">6. Binomial Analytics</span>
                <p className="text-white/60">General term <InlineMath math="T_{r+1}" />, constant term, middle terms, and remainder arithmetic.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
