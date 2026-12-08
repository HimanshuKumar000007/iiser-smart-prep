import React, { useMemo, useState } from 'react';
import { Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { nCr } from '../../probEngine';

type Mode = 'dice' | 'coins';
type DiceRule = 'sum7' | 'sumGe9' | 'primeSum' | 'doublet' | 'prod6' | 'atLeastOne6';
type CoinRule = 'allH' | 'exactK' | 'atLeast1H' | 'noAdjH';

const DICE_RULES: { id: DiceRule; label: string; expr: string }[] = [
  { id: 'sum7', label: 'Sum = 7', expr: 'i + j = 7' },
  { id: 'sumGe9', label: 'Sum ≥ 9', expr: 'i + j \\ge 9' },
  { id: 'primeSum', label: 'Prime Sum', expr: 'i + j \\in \\{2,3,5,7,11\\}' },
  { id: 'doublet', label: 'Doublets', expr: 'i = j' },
  { id: 'prod6', label: 'Product ∣ 6', expr: '6 \\mid (i \\cdot j)' },
  { id: 'atLeastOne6', label: 'At least one 6', expr: 'i = 6 \\lor j = 6' },
];

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export const SampleSpaceGridLab: React.FC = () => {
  const [mode, setMode] = useState<Mode>('dice');
  const [diceRule, setDiceRule] = useState<DiceRule>('sum7');
  const [nCoins, setNCoins] = useState<2 | 3 | 4>(3);
  const [coinRule, setCoinRule] = useState<CoinRule>('exactK');
  const [targetK, setTargetK] = useState<number>(2);

  // Two-dice 6x6 cells
  const diceCells = useMemo(() => {
    const primes = new Set([2, 3, 5, 7, 11]);
    const list: { i: number; j: number; match: boolean }[] = [];
    for (let i = 1; i <= 6; i++) {
      for (let j = 1; j <= 6; j++) {
        let match = false;
        switch (diceRule) {
          case 'sum7':
            match = i + j === 7;
            break;
          case 'sumGe9':
            match = i + j >= 9;
            break;
          case 'primeSum':
            match = primes.has(i + j);
            break;
          case 'doublet':
            match = i === j;
            break;
          case 'prod6':
            match = (i * j) % 6 === 0;
            break;
          case 'atLeastOne6':
            match = i === 6 || j === 6;
            break;
        }
        list.push({ i, j, match });
      }
    }
    return list;
  }, [diceRule]);

  const diceCount = diceCells.filter((c) => c.match).length;
  const diceGcd = gcd(diceCount, 36);

  // Coin outcomes 2^n
  const coinOutcomes = useMemo(() => {
    const total = 1 << nCoins;
    const clampedK = Math.min(targetK, nCoins);
    const items: { str: string; heads: number; match: boolean }[] = [];
    for (let mask = 0; mask < total; mask++) {
      let str = '';
      let heads = 0;
      for (let bit = nCoins - 1; bit >= 0; bit--) {
        const isH = (mask >> bit) & 1;
        str += isH ? 'H' : 'T';
        if (isH) heads++;
      }
      let match = false;
      switch (coinRule) {
        case 'allH':
          match = heads === nCoins;
          break;
        case 'exactK':
          match = heads === clampedK;
          break;
        case 'atLeast1H':
          match = heads >= 1;
          break;
        case 'noAdjH':
          match = !str.includes('HH');
          break;
      }
      items.push({ str, heads, match });
    }
    return items;
  }, [nCoins, coinRule, targetK]);

  const coinCount = coinOutcomes.filter((o) => o.match).length;
  const coinTotal = coinOutcomes.length;
  const coinGcd = gcd(coinCount, coinTotal);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            Module 05 Lab: Sample Space &amp; Ordered Counting Explorer
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Two-Dice <InlineMath math="6 \times 6" /> Ordered Grid vs Coin-Toss <InlineMath math="2^n" /> Outcome Space
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMode('dice')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              mode === 'dice'
                ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Two Dice (36)
          </button>
          <button
            type="button"
            onClick={() => setMode('coins')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              mode === 'coins'
                ? 'bg-amber-500/25 text-amber-200 border border-amber-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Coin Tosses (2ⁿ)
          </button>
        </div>
      </div>

      {mode === 'dice' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
            <svg viewBox="0 0 420 250" role="img" aria-label="Two-dice 6x6 sample space grid" className="w-full h-auto block font-mono">
              <text x={225} y={16} textAnchor="middle" fill="#94a3b8" fontSize={10}>
                Die 2 (j = 1 … 6)
              </text>
              <text x={14} y={135} textAnchor="middle" fill="#94a3b8" fontSize={10} transform="rotate(-90 14 135)">
                Die 1 (i = 1 … 6)
              </text>
              {[1, 2, 3, 4, 5, 6].map((idx) => (
                <g key={`hdr-${idx}`}>
                  <text x={58 + (idx - 1) * 56 + 24} y={32} textAnchor="middle" fill="#cbd5e1" fontSize={9.5}>
                    {idx}
                  </text>
                  <text x={42} y={42 + (idx - 1) * 33 + 19} textAnchor="middle" fill="#cbd5e1" fontSize={9.5}>
                    {idx}
                  </text>
                </g>
              ))}
              {diceCells.map(({ i, j, match }) => {
                const x = 58 + (j - 1) * 56;
                const y = 40 + (i - 1) * 33;
                return (
                  <g key={`${i}-${j}`}>
                    <rect
                      x={x}
                      y={y}
                      width={50}
                      height={27}
                      rx={5}
                      fill={match ? 'rgba(245,158,11,0.28)' : 'rgba(255,255,255,0.03)'}
                      stroke={match ? '#f59e0b' : 'rgba(148,163,184,0.18)'}
                      strokeWidth={match ? 1.6 : 1}
                    />
                    <text
                      x={x + 25}
                      y={y + 17}
                      textAnchor="middle"
                      fill={match ? '#fef3c7' : '#64748b'}
                      fontSize={9.5}
                      fontWeight={match ? 'bold' : 'normal'}
                    >
                      ({i},{j})
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div className="text-[11px] font-mono text-cyan-300 font-bold">Highlight Event E ⊆ S</div>
              <div className="flex flex-wrap gap-1.5">
                {DICE_RULES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setDiceRule(r.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
                      diceRule === r.id
                        ? 'bg-amber-500 text-black border-amber-400 font-bold'
                        : 'bg-black/40 border-white/10 text-white/70 hover:text-white'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono text-center">
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/10">
                <div className="text-[10px] text-white/50">Ordered Count n(E)</div>
                <div className="text-base font-bold text-amber-300">
                  {diceCount} / 36
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
                <div className="text-[10px] text-emerald-300">Exact P(E)</div>
                <div className="text-base font-bold text-emerald-300">
                  {diceCount / diceGcd}/{36 / diceGcd} ({((diceCount / 36) * 100).toFixed(1)}%)
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-center text-xs text-cyan-200">
              <InlineMath
                math={`E = \\{(i,j) \\in S : ${DICE_RULES.find((r) => r.id === diceRule)?.expr ?? ''}\\}`}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Sample Space S ({coinTotal} ordered tuples)</span>
              <span>Pascal count: C({nCoins},{Math.min(targetK, nCoins)}) = {nCr(nCoins, Math.min(targetK, nCoins))}</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {coinOutcomes.map((o) => (
                <div
                  key={o.str}
                  className={`px-2 py-2 rounded-lg border text-center font-mono text-xs font-bold transition ${
                    o.match
                      ? 'bg-amber-500/20 border-amber-400/50 text-amber-200 shadow-sm'
                      : 'bg-black/40 border-white/10 text-white/35'
                  }`}
                >
                  {o.str}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-cyan-300 font-bold">Number of Coins n:</span>
                <div className="flex gap-1">
                  {([2, 3, 4] as const).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setNCoins(n);
                        setTargetK((k) => Math.min(k, n));
                      }}
                      className={`px-2.5 py-0.5 rounded font-bold cursor-pointer ${
                        nCoins === n ? 'bg-cyan-500 text-black' : 'bg-white/10 text-white/60'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'exactK', label: `Exactly ${Math.min(targetK, nCoins)} Heads` },
                  { id: 'allH', label: 'All Heads' },
                  { id: 'atLeast1H', label: '≥ 1 Head' },
                  { id: 'noAdjH', label: 'No Adjacent HH' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCoinRule(opt.id as CoinRule)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
                      coinRule === opt.id
                        ? 'bg-amber-500 text-black border-amber-400 font-bold'
                        : 'bg-black/40 border-white/10 text-white/70'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {coinRule === 'exactK' && (
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="text-slate-400">k Heads:</span>
                  <input
                    type="range"
                    min={0}
                    max={nCoins}
                    step={1}
                    value={Math.min(targetK, nCoins)}
                    onChange={(e) => setTargetK(Number(e.target.value))}
                    className="flex-1 accent-amber-400"
                  />
                  <span className="text-amber-300 font-bold">{Math.min(targetK, nCoins)}</span>
                </div>
              )}
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/30 text-center font-mono text-xs">
              <InlineMath
                math={`n(E) = ${coinCount}, \\quad n(S) = 2^{${nCoins}} = ${coinTotal} \\implies P(E) = \\frac{${coinCount / coinGcd}}{${coinTotal / coinGcd}}`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
