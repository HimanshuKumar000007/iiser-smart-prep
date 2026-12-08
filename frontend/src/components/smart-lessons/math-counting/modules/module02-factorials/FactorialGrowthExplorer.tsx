import React, { useState } from 'react';
import { TrendingUp, RefreshCw, Sparkles, Hash, Calculator, HelpCircle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

// Helper for exact factorial using BigInt
function calculateFactorialBigInt(n: number): bigint {
  if (n <= 1) return BigInt(1);
  let res = BigInt(1);
  for (let i = 2; i <= n; i++) {
    res *= BigInt(i);
  }
  return res;
}

// Legendre's formula calculation: sum of floor(n / p^k)
function calculateLegendre(n: number, p: number): { total: number; steps: { power: number; term: number }[] } {
  let count = 0;
  let power = p;
  const steps: { power: number; term: number }[] = [];
  while (power <= n) {
    const term = Math.floor(n / power);
    count += term;
    steps.push({ power, term });
    power *= p;
  }
  return { total: count, steps };
}

export function FactorialGrowthExplorer() {
  const [n, setN] = useState<number>(6);
  const [activeTab, setActiveTab] = useState<'growth' | 'legendre'>('growth');
  const [primeP, setPrimeP] = useState<number>(5);

  const factValue = calculateFactorialBigInt(n);
  const factString = factValue.toString();
  const legendre = calculateLegendre(n, primeP);
  const trailingZeros = calculateLegendre(n, 5).total;

  const handleReset = () => {
    setN(6);
    setPrimeP(5);
    setActiveTab('growth');
  };

  return (
    <div className="my-6 rounded-2xl bg-[#090D22] border border-amber-500/20 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-cyan-500/10 to-transparent border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Interactive Mathematical Laboratory
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Factorial Super-Growth & Legendre Formula Studio
            </h4>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
            title="Reset"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Lab Sub-tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#060918] border border-white/10">
            <button
              onClick={() => setActiveTab('growth')}
              className={`px-3 py-1 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                activeTab === 'growth'
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Factorial Values & Super-Growth
            </button>
            <button
              onClick={() => setActiveTab('legendre')}
              className={`px-3 py-1 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                activeTab === 'legendre'
                  ? 'bg-cyan-500 text-black shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Legendre Formula & Trailing Zeros
            </button>
          </div>

          {/* Quick n presets */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-white/40 font-mono">Preset n:</span>
            {[0, 5, 10, 15, 20, 25].map((val) => (
              <button
                key={val}
                onClick={() => setN(val)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono border cursor-pointer transition-colors ${
                  n === val
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
                }`}
              >
                {val}!
              </button>
            ))}
          </div>
        </div>

        {/* Input Slider */}
        <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-2">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-white/70">
              Select <InlineMath math="n" />: <strong className="text-amber-300 font-bold text-sm">{n}</strong>
            </span>
            <span className="text-white/40 text-[11px] font-sans">
              Domain: <InlineMath math="n \in \{0, 1, \dots, 25\}" />
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={25}
            value={n}
            onChange={(e) => setN(parseInt(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {activeTab === 'growth' ? (
          /* Growth & BigInt Factorial Output */
          <div className="space-y-4">
            {/* Big Display Box */}
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-white/40 border-b border-white/5 pb-1.5">
                <span>Exact BigInt Evaluation</span>
                <span className="text-amber-400">Total Digits: {factString.length}</span>
              </div>
              <div className="py-2">
                <span className="text-xs text-white/50 font-mono mr-2">{n}! =</span>
                <div className="max-h-24 overflow-y-auto font-mono text-amber-300 text-sm sm:text-base font-bold break-all leading-relaxed bg-black/40 p-3 rounded-lg border border-amber-500/20">
                  {factString}
                </div>
              </div>
              {n === 0 && (
                <p className="text-xs text-emerald-300 font-sans">
                  💡 <strong>Empty Set Convention:</strong> <InlineMath math="0! = 1" /> because the number of ways to arrange zero items is exactly 1 (the empty arrangement).
                </p>
              )}
            </div>

            {/* Growth Comparison Table */}
            <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-3">
              <span className="text-xs font-mono uppercase text-white/50 block font-bold">
                Rate of Growth Comparison at n = {n}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-cyan-400 block font-bold">Polynomial: n³</span>
                  <span className="text-base font-mono font-bold text-white">{Math.pow(n, 3)}</span>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-cyan-400 h-full" style={{ width: `${Math.min(100, (Math.pow(n, 3) / 1000) * 100)}%` }} />
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-violet-400 block font-bold">Exponential: 2ⁿ</span>
                  <span className="text-base font-mono font-bold text-white">{Math.pow(2, n)}</span>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-violet-400 h-full" style={{ width: `${Math.min(100, (Math.pow(2, n) / 10000) * 100)}%` }} />
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-amber-300 block font-bold">Factorial: n! (Super-Exp)</span>
                  <span className="text-base font-mono font-bold text-amber-300">
                    {factString.length > 8 ? `${factString.slice(0, 4)}... × 10^${factString.length - 1}` : factString}
                  </span>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full" style={{ width: '100%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Legendre Formula & Trailing Zeros */
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2">
                <span className="text-xs font-mono text-white/50 uppercase font-bold">Select Prime Divisor (p):</span>
                <div className="flex items-center gap-1.5">
                  {[2, 3, 5, 7, 11, 13].map((p) => (
                    <button
                      key={p}
                      onClick={() => setPrimeP(p)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold border cursor-pointer transition-colors ${
                        primeP === p
                          ? 'bg-cyan-500 text-black border-cyan-400 shadow-sm'
                          : 'bg-white/5 text-white/70 border-white/10 hover:text-white'
                      }`}
                    >
                      p = {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Formula Breakdown */}
              <div className="space-y-2 pt-1">
                <span className="text-xs font-bold text-white/80">Legendre Expansion for E_{primeP}({n}!):</span>
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1.5 font-mono text-xs sm:text-sm text-cyan-300">
                  <p>
                    <InlineMath
                      math={`E_{${primeP}}(${n}!) = \\sum_{k=1}^\\infty \\left\\lfloor \\frac{${n}}{${primeP}^k} \\right\\rfloor`}
                    />
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 text-white/80 pt-1">
                    {legendre.steps.length > 0 ? (
                      legendre.steps.map((st, i) => (
                        <span key={i} className="flex items-center gap-1">
                          <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                            ⌊{n}/{st.power}⌋ = {st.term}
                          </span>
                          {i < legendre.steps.length - 1 && <span className="text-white/40">+</span>}
                        </span>
                      ))
                    ) : (
                      <span className="text-white/40">Since {n} &lt; {primeP}, exponent is 0.</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Total Exponent Result */}
              <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-500/15 via-transparent to-transparent border border-cyan-500/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold block">
                    Exponent of Prime {primeP} in {n}!
                  </span>
                  <span className="text-xs text-white/70 font-sans">
                    Largest integer <InlineMath math="k" /> such that <InlineMath math={`${primeP}^k \\mid ${n}!`} />
                  </span>
                </div>
                <span className="text-2xl font-bold font-mono text-cyan-300">{legendre.total}</span>
              </div>
            </div>

            {/* Trailing Zeros Banner */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-300 font-heading flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Number of Trailing Zeros in {n}!
                </span>
                <p className="text-xs text-white/70">
                  Every trailing zero is formed by a factor of <InlineMath math="10 = 2 \\times 5" />. Because factors of 2 are always more abundant than 5, the number of trailing zeros equals <InlineMath math={`E_5(${n}!)`} />.
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono uppercase text-white/40 block">Trailing Zeros</span>
                <span className="text-2xl sm:text-3xl font-bold font-mono text-amber-300">{trailingZeros}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
