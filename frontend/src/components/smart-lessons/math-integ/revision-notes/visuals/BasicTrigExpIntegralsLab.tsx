import React, { useMemo, useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { integrateExponentialBase, integratePowerTerm } from '../../integEngine';

type PairCategory = 'all' | 'algebraic' | 'trig-exp';

interface ReversalPair {
  id: string;
  cat: 'algebraic' | 'trig-exp';
  label: string;
  fLatex: string;
  FLatex: string;
  domain: string;
  note: string;
}

const REVERSAL_PAIRS: ReversalPair[] = [
  {
    id: 'pow',
    cat: 'algebraic',
    label: 'Power Rule (n ≠ −1)',
    fLatex: String.raw`x^n`,
    FLatex: String.raw`\frac{x^{n+1}}{n+1} + C`,
    domain: String.raw`n \neq -1`,
    note: 'Add 1 to exponent and divide by new exponent.',
  },
  {
    id: 'inv',
    cat: 'algebraic',
    label: 'Reciprocal (n = −1)',
    fLatex: String.raw`\frac{1}{x}`,
    FLatex: String.raw`\ln|x| + C`,
    domain: String.raw`x \in \mathbb{R}\setminus\{0\}`,
    note: 'Absolute value |x| covers both (-∞, 0) and (0, ∞) connected branches!',
  },
  {
    id: 'sin',
    cat: 'trig-exp',
    label: 'Sine ↔ −Cosine',
    fLatex: String.raw`\sin x`,
    FLatex: String.raw`-\cos x + C`,
    domain: String.raw`x \in \mathbb{R}`,
    note: 'Mind the MINUS sign: d/dx[-cos x] = +sin x.',
  },
  {
    id: 'cos',
    cat: 'trig-exp',
    label: 'Cosine ↔ Sine',
    fLatex: String.raw`\cos x`,
    FLatex: String.raw`\sin x + C`,
    domain: String.raw`x \in \mathbb{R}`,
    note: 'Direct reversal of d/dx[sin x] = cos x.',
  },
  {
    id: 'sec2',
    cat: 'trig-exp',
    label: 'Secant² ↔ Tangent',
    fLatex: String.raw`\sec^2 x`,
    FLatex: String.raw`\tan x + C`,
    domain: String.raw`x \neq (2k+1)\frac{\pi}{2}`,
    note: 'Never confuse ∫sec² x dx = tan x with ∫sec x dx = ln|sec x + tan x|.',
  },
  {
    id: 'tan',
    cat: 'trig-exp',
    label: 'Tangent (Log Form)',
    fLatex: String.raw`\tan x`,
    FLatex: String.raw`\ln|\sec x| + C = -\ln|\cos x| + C`,
    domain: String.raw`\cos x \neq 0`,
    note: 'Derived via u = cos x, du = -sin x dx.',
  },
  {
    id: 'sec',
    cat: 'trig-exp',
    label: 'Secant (Log Form)',
    fLatex: String.raw`\sec x`,
    FLatex: String.raw`\ln|\sec x + \tan x| + C`,
    domain: String.raw`\cos x \neq 0`,
    note: 'Multiply top & bottom by (sec x + tan x), or tan(π/4 + x/2).',
  },
  {
    id: 'expa',
    cat: 'trig-exp',
    label: 'General Exponential aˣ',
    fLatex: String.raw`a^x`,
    FLatex: String.raw`\frac{a^x}{\ln a} + C`,
    domain: String.raw`a > 0, \; a \neq 1`,
    note: 'Divide by ln a (unlike differentiation which multiplies by ln a).',
  },
  {
    id: 'lnx',
    cat: 'trig-exp',
    label: 'Natural Log ln x',
    fLatex: String.raw`\ln x`,
    FLatex: String.raw`x\ln x - x + C`,
    domain: String.raw`x > 0`,
    note: 'Standard IBP result (u = ln x, dv = dx) — memorize for speed!',
  },
];

export const BasicTrigExpIntegralsLab: React.FC<{ initialCategory?: PairCategory }> = ({
  initialCategory = 'all',
}) => {
  const [cat, setCat] = useState<PairCategory>(initialCategory);
  const [selectedId, setSelectedId] = useState<string>(initialCategory === 'trig-exp' ? 'sec' : 'inv');
  const [powerN, setPowerN] = useState<number>(-1);
  const [expBase, setExpBase] = useState<number>(2);

  const visiblePairs = useMemo(
    () => (cat === 'all' ? REVERSAL_PAIRS : REVERSAL_PAIRS.filter((p) => p.cat === cat)),
    [cat]
  );

  const activePair = REVERSAL_PAIRS.find((p) => p.id === selectedId) ?? visiblePairs[0];
  const powerRes = useMemo(() => integratePowerTerm(powerN), [powerN]);
  const expRes = useMemo(() => integrateExponentialBase(expBase), [expBase]);

  // Small SVG plot of 1/x vs ln|x| domain split
  const W = 380;
  const H = 190;
  const sx = (x: number) => 190 + x * 50;
  const sy = (y: number) => 95 - y * 24;

  const buildPlot = (fn: (x: number) => number | null, xLo: number, xHi: number) => {
    const pts: string[] = [];
    let up = true;
    for (let i = 0; i <= 80; i++) {
      const x = xLo + (i / 80) * (xHi - xLo);
      const y = fn(x);
      if (y === null || !Number.isFinite(y) || Math.abs(y) > 3.6) {
        up = true;
        continue;
      }
      pts.push(`${up ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`);
      up = false;
    }
    return pts.join(' ');
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Basic Integrals Lab · Derivative Reversal &amp; Domain Guard
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Power Exponent Exception (n = −1), ln|x| Domain Split &amp; Trig/Exp Reversal Pairs
          </h4>
        </div>
        <div className="flex items-center gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {([
            { id: 'all', label: 'All Pairs' },
            { id: 'algebraic', label: 'Algebraic & ln|x|' },
            { id: 'trig-exp', label: 'Trig & Exp' },
          ] as const).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCat(t.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                cat === t.id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Reversal Pair Cards + Engine Explorers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 space-y-2 max-h-72 overflow-y-auto pr-1">
          {visiblePairs.map((pair) => (
            <button
              key={pair.id}
              type="button"
              onClick={() => setSelectedId(pair.id)}
              className={`w-full text-left p-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2 ${
                activePair.id === pair.id
                  ? 'bg-cyan-950/50 border-cyan-400/50 text-white'
                  : 'bg-[#090D22] border-white/5 text-slate-300 hover:border-white/15'
              }`}
            >
              <span className="text-xs font-semibold font-heading">{pair.label}</span>
              <span className="text-xs font-mono text-amber-300">
                <InlineMath math={pair.fLatex} />
              </span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 space-y-3">
          {/* Selected Reversal Pair Card */}
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-white font-heading">{activePair.label}</span>
              <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded">
                Domain: <InlineMath math={activePair.domain} />
              </span>
            </div>
            <div className="bg-black/50 rounded-lg p-2.5 border border-white/5 text-center overflow-x-auto">
              <BlockMath math={String.raw`\int ${activePair.fLatex}\,dx = ${activePair.FLatex} \quad\Longleftrightarrow\quad \frac{d}{dx}\left[${activePair.FLatex.replace(/ \+ C.*/, '')}\right] = ${activePair.fLatex}`} />
            </div>
            <p className="text-xs text-slate-300">{activePair.note}</p>
          </div>

          {/* Live Power & Exponential Engine Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between">
                <span className="text-cyan-300 font-bold">Power Rule n: {powerN.toFixed(1)}</span>
                <button
                  type="button"
                  onClick={() => setPowerN(-1)}
                  className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[10px] cursor-pointer"
                >
                  Snap n = −1
                </button>
              </div>
              <input
                type="range"
                min={-2.5}
                max={3}
                step={0.5}
                value={powerN}
                onChange={(e) => setPowerN(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div className="p-2 rounded bg-black/50 text-center text-amber-300">
                <InlineMath math={String.raw`\int ${powerRes.integrandTex}\,dx = ${powerRes.antiderivativeTex}`} />
              </div>
              <p className="text-[10px] font-sans text-slate-400">{powerRes.domainCondition}</p>
            </div>

            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between">
                <span className="text-emerald-300 font-bold">Base a: {expBase.toFixed(2)}</span>
                <button
                  type="button"
                  onClick={() => setExpBase(1)}
                  className="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/30 text-rose-300 text-[10px] cursor-pointer"
                >
                  Test a = 1
                </button>
              </div>
              <input
                type="range"
                min={0.5}
                max={4}
                step={0.25}
                value={expBase}
                onChange={(e) => setExpBase(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
              <div className="p-2 rounded bg-black/50 text-center text-emerald-300">
                <InlineMath math={String.raw`\int ${expRes.integrandTex}\,dx = ${expRes.antiderivativeTex}`} />
              </div>
              <p className="text-[10px] font-sans text-slate-400">{expRes.domainCondition}</p>
            </div>
          </div>

          {/* Domain Split SVG for Power vs ln|x| */}
          <div className="p-2.5 rounded-xl bg-[#090D22] border border-white/10">
            <div className="flex items-center justify-between px-1 mb-1">
              <span className="text-[10px] font-mono text-slate-400">
                Live Graph: Cyan = Integrand <InlineMath math={powerRes.integrandTex} /> · Amber = Antiderivative
              </span>
              {Math.abs(powerN + 1) < 1e-9 && (
                <span className="text-[10px] font-mono text-amber-300">Both x &lt; 0 and x &gt; 0 valid via ln|x|</span>
              )}
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono" role="img" aria-label="Power rule and ln|x| domain split">
              <line x1={12} y1={sy(0)} x2={W - 12} y2={sy(0)} stroke="#334155" strokeWidth={1} />
              <line x1={sx(0)} y1={10} x2={sx(0)} y2={H - 10} stroke="#334155" strokeWidth={1} />
              {powerRes.fn && (
                <path d={buildPlot(powerRes.fn, -3.4, 3.4)} fill="none" stroke="#22d3ee" strokeWidth={2} />
              )}
              {powerRes.antiderivFn && (
                <path d={buildPlot(powerRes.antiderivFn, -3.4, 3.4)} fill="none" stroke="#f59e0b" strokeWidth={2.2} strokeDasharray="5 3" />
              )}
              <text x={sx(0) + 6} y={20} fill="#f43f5e" fontSize={9}>
                {Math.abs(powerN + 1) < 1e-9 ? 'x = 0 vertical pole (ln|x| defined on x ≠ 0)' : 'y'}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
