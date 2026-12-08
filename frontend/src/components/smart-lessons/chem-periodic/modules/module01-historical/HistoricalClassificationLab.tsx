import React, { useState } from 'react';
import { History, RotateCcw, ArrowRight } from 'lucide-react';
import {
  DOBEREINER_TRIADS,
  MENDELEEV_ANOMALOUS_PAIRS,
  MENDELEEV_PREDICTIONS,
} from '../../periodicityEngine';

type HistMode = 'triads' | 'octaves' | 'mendeleev' | 'moseley';

const OCTAVES_ROWS = [
  ['Li (7)', 'Be (9)', 'B (11)', 'C (12)', 'N (14)', 'O (16)', 'F (19)'],
  ['Na (23)', 'Mg (24)', 'Al (27)', 'Si (28)', 'P (31)', 'S (32)', 'Cl (35.5)'],
  ['K (39)', 'Ca (40)', '—', '—', '—', '—', '—'],
];

export const HistoricalClassificationLab: React.FC = () => {
  const [mode, setMode] = useState<HistMode>('triads');
  const [triadIdx, setTriadIdx] = useState(0);
  const [revealedGaps, setRevealedGaps] = useState(true);
  const [anomIdx, setAnomIdx] = useState(0);

  const triad = DOBEREINER_TRIADS[triadIdx];
  const calcMiddle = (triad.elements[0].approxMass + triad.elements[2].approxMass) / 2;
  const anom = MENDELEEV_ANOMALOUS_PAIRS[anomIdx];

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <History className="w-4 h-4" />
            Interactive Lab 01 · Historical Periodic Classification Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Compare Döbereiner’s triads, Newlands’ octaves, Mendeleev’s predicted gaps &amp; mass-reversal pairs, and Moseley’s atomic-number resolution.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('triads');
            setTriadIdx(0);
            setRevealedGaps(true);
            setAnomIdx(0);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {[
          { id: 'triads' as const, label: "Döbereiner's Triads (1829)" },
          { id: 'octaves' as const, label: "Newlands' Octaves (1865)" },
          { id: 'mendeleev' as const, label: "Mendeleev's Gaps & Anomalies (1869)" },
          { id: 'moseley' as const, label: "Moseley's Atomic Number Law (1913)" },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border ${
              mode === m.id
                ? 'bg-cyan-500 text-black border-cyan-300 font-bold'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'triads' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {DOBEREINER_TRIADS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTriadIdx(i)}
                className={`px-3 py-1 rounded-lg text-xs cursor-pointer border ${
                  triadIdx === i
                    ? 'bg-amber-500/20 text-amber-200 border-amber-400/50 font-bold'
                    : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 text-center font-mono">
            {triad.elements.map((el, i) => (
              <div
                key={el.symbol}
                className={`p-4 rounded-xl border ${
                  i === 1 ? 'bg-cyan-500/15 border-cyan-400/40' : 'bg-[#050914] border-white/10'
                }`}
              >
                <div className="text-xl font-bold text-white">{el.symbol}</div>
                <div className="text-xs text-slate-400">{el.name}</div>
                <div className="text-sm text-amber-300 font-bold mt-1">≈ {el.approxMass} u</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#050914] p-4 text-xs space-y-1 font-mono">
            <div className="text-cyan-300 font-bold">
              Arithmetic Mean = ({triad.elements[0].approxMass} + {triad.elements[2].approxMass}) / 2 = {calcMiddle.toFixed(2)} u
              {' '}vs Observed {triad.elements[1].symbol} ≈ {triad.elements[1].approxMass} u
            </div>
            <div className="text-slate-300 font-sans">{triad.notes} Limitation: fails for non-triad sets like F, Cl, Br ((19+80)/2 = 49.5 ≠ 35.5).</div>
          </div>
        </div>
      )}

      {mode === 'octaves' && (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050914] p-3">
            <table className="w-full text-center text-xs font-mono">
              <thead>
                <tr className="text-amber-300 border-b border-white/10">
                  {['sa (1)', 're (2)', 'ga (3)', 'ma (4)', 'pa (5)', 'dha (6)', 'ni (7)'].map((note) => (
                    <th key={note} className="p-2">{note}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                {OCTAVES_ROWS.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="p-2.5">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Arranging lighter elements (before noble gases were discovered!) by atomic mass produced an 8th-step recurrence from Li through Ca—beyond calcium, d-block series expand periods from 8 to 18 and break the fixed octave rule.
          </p>
        </div>
      )}

      {mode === 'mendeleev' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">Mendeleev’s Predicted Missing Element Gaps</span>
            <button
              type="button"
              onClick={() => setRevealedGaps((v) => !v)}
              className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-cyan-300 cursor-pointer"
            >
              {revealedGaps ? 'Hide Discovered Matches' : 'Reveal Discovered Matches'}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {MENDELEEV_PREDICTIONS.map((p) => (
              <div key={p.historicalName} className="p-3.5 rounded-xl border border-white/10 bg-[#050914] space-y-1.5">
                <div className="text-xs font-mono text-amber-300">Gap: {p.historicalName}</div>
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                  {revealedGaps ? `${p.discoveredElement} (${p.symbol}, Z=${p.z})` : '[Predicted Undiscovered Gap]'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === 'moseley' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {MENDELEEV_ANOMALOUS_PAIRS.map((p, i) => (
              <button
                key={p.pair}
                type="button"
                onClick={() => setAnomIdx(i)}
                className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                  anomIdx === i
                    ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50 font-bold'
                    : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                Anomaly Pair: {p.pair}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            <div className="p-4 rounded-xl border border-white/10 bg-[#050914]">
              <div className="text-sm font-bold text-white">{anom.first.symbol}</div>
              <div className="text-rose-300 mt-1">Atomic Mass: {anom.first.mass} u (HEAVIER)</div>
              <div className="text-cyan-300">Atomic Number: Z = {anom.first.z} (FIRST)</div>
            </div>
            <div className="p-4 rounded-xl border border-white/10 bg-[#050914]">
              <div className="text-sm font-bold text-white">{anom.second.symbol}</div>
              <div className="text-emerald-300 mt-1">Atomic Mass: {anom.second.mass} u (LIGHTER)</div>
              <div className="text-cyan-300">Atomic Number: Z = {anom.second.z} (SECOND)</div>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            <strong className="text-white">Moseley X-ray resolution (√ν ∝ Z − b):</strong> {anom.explanation}
          </p>
        </div>
      )}
    </div>
  );
};
