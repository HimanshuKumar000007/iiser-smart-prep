import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, Play } from 'lucide-react';
import { BlockMath } from '../../MathView';

type ExpId = 'coin1' | 'coin2' | 'die1' | 'dice2' | 'card52' | 'urn';

export const RandomExperimentSimulatorLab: React.FC = () => {
  const [expId, setExpId] = useState<ExpId>('coin2');
  const [coinBiasP, setCoinBiasP] = useState(0.5);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [lastOutcome, setLastOutcome] = useState<string | null>(null);

  const meta = useMemo(() => {
    if (expId === 'coin1') {
      const p = coinBiasP;
      return {
        spaceTex: 'S = \\{H, T\\},\\quad |S| = 2',
        keys: ['H', 'T'],
        theory: { H: p, T: 1 - p } as Record<string, number>,
        sampleOne: () => (Math.random() < p ? 'H' : 'T'),
      };
    }
    if (expId === 'coin2') {
      const p = coinBiasP;
      return {
        spaceTex: 'S = \\{HH, HT, TH, TT\\},\\quad |S| = 4',
        keys: ['HH', 'HT', 'TH', 'TT'],
        theory: { HH: p * p, HT: p * (1 - p), TH: (1 - p) * p, TT: (1 - p) * (1 - p) } as Record<string, number>,
        sampleOne: () => (Math.random() < p ? 'H' : 'T') + (Math.random() < p ? 'H' : 'T'),
      };
    }
    if (expId === 'die1') {
      const keys = ['1', '2', '3', '4', '5', '6'];
      const theory = Object.fromEntries(keys.map((k) => [k, 1 / 6]));
      return {
        spaceTex: 'S = \\{1, 2, 3, 4, 5, 6\\},\\quad |S| = 6',
        keys,
        theory,
        sampleOne: () => String(Math.floor(Math.random() * 6) + 1),
      };
    }
    if (expId === 'dice2') {
      // Group summary by sum 2..12 while explicitly displaying |S| = 36 elementary ordered pairs!
      const keys = ['Sum 2', 'Sum 3', 'Sum 4', 'Sum 5', 'Sum 6', 'Sum 7', 'Sum 8', 'Sum 9', 'Sum 10', 'Sum 11', 'Sum 12'];
      const weights = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];
      const theory = Object.fromEntries(keys.map((k, idx) => [k, weights[idx] / 36]));
      return {
        spaceTex: 'S = \\{(i, j) : 1 \\le i, j \\le 6\\},\\quad |S| = 6^2 = 36',
        keys,
        theory,
        sampleOne: () => `Sum ${Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6) + 1}`,
      };
    }
    if (expId === 'card52') {
      const keys = ['Spades ♠', 'Hearts ♥', 'Diamonds ♦', 'Clubs ♣'];
      const theory = Object.fromEntries(keys.map((k) => [k, 13 / 52]));
      return {
        spaceTex: '|S| = 52 \\text{ cards (4 suits × 13 ranks)}',
        keys,
        theory,
        sampleOne: () => keys[Math.floor(Math.random() * 4)],
      };
    }
    // urn: 3 Red, 2 Blue
    return {
      spaceTex: 'S = \\{R_1, R_2, R_3, B_1, B_2\\},\\quad |S| = 5',
      keys: ['Red', 'Blue'],
      theory: { Red: 0.6, Blue: 0.4 } as Record<string, number>,
      sampleOne: () => (Math.random() < 0.6 ? 'Red' : 'Blue'),
    };
  }, [expId, coinBiasP]);

  const totalTrials = Object.values(counts).reduce((s, v) => s + v, 0);

  const runTrials = (batch: number) => {
    const next = { ...counts };
    let last = '';
    for (let i = 0; i < batch; i++) {
      last = meta.sampleOne();
      next[last] = (next[last] ?? 0) + 1;
    }
    setCounts(next);
    setLastOutcome(last);
  };

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 05
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Random Experiment and Sample Space Simulator
          </h3>
          <p className="text-xs text-slate-400">
            Inspect complete sample spaces and compare observed relative frequencies from repeated trials with theoretical probabilities.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setCounts({});
            setLastOutcome(null);
            setCoinBiasP(0.5);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset trials
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Random Experiment
            </label>
            <select
              value={expId}
              onChange={(e) => {
                setExpId(e.target.value as ExpId);
                setCounts({});
                setLastOutcome(null);
              }}
              className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white"
            >
              <option value="coin1">Single Coin Toss (Fair or Biased)</option>
              <option value="coin2">Two Successive Coin Tosses (HH, HT, TH, TT)</option>
              <option value="die1">Single Fair Six-Sided Die</option>
              <option value="dice2">Two Distinguishable Dice (|S| = 36 Grid)</option>
              <option value="card52">Standard 52-Card Deck (Suit Draw)</option>
              <option value="urn">Coloured Object Selection (3 Red, 2 Blue)</option>
            </select>
          </div>

          {(expId === 'coin1' || expId === 'coin2') && (
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Coin Heads Probability P(H)</span>
                <span className="font-mono text-amber-300">{coinBiasP.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={0.9}
                step={0.1}
                value={coinBiasP}
                onChange={(e) => {
                  setCoinBiasP(Number(e.target.value));
                  setCounts({});
                }}
                className="w-full accent-amber-400"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => runTrials(1)} className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-amber-500 text-black text-xs font-bold cursor-pointer">
              <Play className="w-3.5 h-3.5" /> Run 1 Trial
            </button>
            <button type="button" onClick={() => runTrials(25)} className="px-3 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/30 text-cyan-200 text-xs font-bold cursor-pointer">
              +25 Trials
            </button>
            <button type="button" onClick={() => runTrials(200)} className="px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-slate-200 text-xs font-bold cursor-pointer">
              +200 Trials
            </button>
          </div>

          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 text-xs font-mono space-y-1">
            <div className="text-slate-400">Total Trials Run: <strong className="text-white">{totalTrials}</strong></div>
            <div className="text-slate-400">Latest Observed Outcome: <strong className="text-amber-300">{lastOutcome ?? 'None yet'}</strong></div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <BlockMath math={meta.spaceTex} className="my-1 py-2.5" />

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {meta.keys.map((k) => {
              const obsCount = counts[k] ?? 0;
              const relFreq = totalTrials > 0 ? obsCount / totalTrials : 0;
              const theo = meta.theory[k] ?? 0;
              return (
                <div key={k} className="rounded-xl bg-[#070B18] border border-white/10 p-2.5 text-xs font-mono space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{k}</span>
                    <span className="text-slate-300">
                      Observed: <strong className="text-amber-300">{obsCount}</strong> ({(relFreq * 100).toFixed(1)}%) · Theoretical:{' '}
                      <strong className="text-cyan-300">{(theo * 100).toFixed(1)}%</strong>
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden relative">
                    <div className="h-full bg-amber-400/75" style={{ width: `${Math.min(100, relFreq * 100)}%` }} />
                    <div className="absolute top-0 bottom-0 w-0.5 bg-cyan-300" style={{ left: `${Math.min(100, theo * 100)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-400">
            Amber bars show empirical relative frequencies; cyan ticks mark exact theoretical probabilities.
          </p>
        </div>
      </div>
    </div>
  );
};
