import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

interface TempRangeOption {
  id: string;
  tempRange: string;
  substrate: string;
  stability: string;
  outcome: string;
  mechanism: string;
}

const DIAZONIUM_RANGES: TempRangeOption[] = [
  {
    id: 'aryl_cold',
    tempRange: '273–278 K (0–5 °C)',
    substrate: 'Aniline (ArNH₂) + NaNO₂ + 2 HCl',
    stability: 'Stable in cold aqueous solution (short-lived resonance-stabilised ArN₂⁺Cl⁻)',
    outcome: 'Benzenediazonium chloride (C₆H₅N₂⁺Cl⁻) — ready for Sandmeyer or Azo Coupling!',
    mechanism: 'C–N bond gains partial double-bond character via benzene π-electron resonance into the –N≡N⁺ group.',
  },
  {
    id: 'aryl_warm',
    tempRange: 'Above 283 K (Room Temp / Warm)',
    substrate: 'Aniline + NaNO₂ + HCl (uncooled)',
    stability: 'Rapidly hydrolyses with N₂↑ evolution',
    outcome: 'Phenol (C₆H₅OH) + N₂↑ + HCl (plus unwanted azo tar!)',
    mechanism: 'Thermal energy overcomes the barrier to Ar–N₂⁺ bond cleavage; water immediately traps the intermediate.',
  },
  {
    id: 'alkyl_cold',
    tempRange: 'Even at 273–278 K (Ice Cold)',
    substrate: 'Aliphatic 1° Amine (RNH₂) + NaNO₂ + HCl',
    stability: 'Inherently UNSTABLE even in ice!',
    outcome: 'Instant N₂↑ effervescence → Carbocation → Alcohols + Alkenes!',
    mechanism: 'Alkyl groups lack π orbitals to delocalise the positive charge of RN₂⁺, so N₂ (best leaving group in chemistry) departs spontaneously.',
  },
];

export const Module07DiazoniumPrepStability: React.FC = () => {
  const [rangeId, setRangeId] = useState<string>('aryl_cold');
  const current = DIAZONIUM_RANGES.find((r) => r.id === rangeId) || DIAZONIUM_RANGES[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Diazotisation & Resonance */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Diazotisation at <InlineMath math={String.raw`273\text{--}278\text{ K}`} /> &amp; Why <InlineMath math={String.raw`\text{ArN}_2^+`} /> Survives While <InlineMath math={String.raw`\text{RN}_2^+`} /> Collapses
        </h3>
        <p>
          Primary aromatic amines react with nitrous acid (generated fresh from <InlineMath math={String.raw`\text{NaNO}_2 + 2\,\text{HCl}`} /> at{' '}
          <InlineMath math={String.raw`273\text{--}278\text{ K}`} />) to yield <strong>benzenediazonium chloride</strong> (<InlineMath math={String.raw`\text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^-`} />), a colourless water-soluble crystalline salt (and fluoroborate{' '}
          <InlineMath math={String.raw`\text{ArN}_2^+\text{BF}_4^-`} />, which is water-insoluble and stable even at room temperature!).
        </p>
        <div className="rounded-xl border border-cyan-500/20 bg-[#0A1022] p-3 space-y-2">
          <BlockMath math={String.raw`\text{C}_6\text{H}_5\text{NH}_2 + \text{NaNO}_2 + 2\,\text{HCl} \xrightarrow{273\text{--}278\text{ K}} \text{C}_6\text{H}_5\overset{\oplus}{\text{N}}_2\text{Cl}^\ominus + \text{NaCl} + 2\,\text{H}_2\text{O}`} />
        </div>
        <p className="text-sm text-slate-300">
          Why does <InlineMath math={String.raw`\text{C}_6\text{H}_5\text{N}_2^+`} /> survive at <InlineMath math={String.raw`0\text{--}5^\circ\text{C}`} /> while{' '}
          <InlineMath math={String.raw`\text{CH}_3\text{CH}_2\text{N}_2^+`} /> decomposes immediately? The arenediazonium ion disperses its positive charge onto the ortho/para ring carbons via resonance, strengthening the <InlineMath math={String.raw`\text{C–N}`} /> bond.
        </p>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 07
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Diazonium Temperature &amp; Stability Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {DIAZONIUM_RANGES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRangeId(r.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                rangeId === r.id
                  ? 'bg-cyan-500 text-black font-bold border-cyan-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {r.id === 'aryl_cold'
                ? 'ArNH₂ @ 273–278 K'
                : r.id === 'aryl_warm'
                ? 'ArNH₂ @ > 283 K'
                : 'RNH₂ @ 273–278 K'}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2 text-sm">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-mono">
            <span className="text-amber-300">Temp: {current.tempRange}</span>
            <span className="text-cyan-300">{current.substrate}</span>
          </div>
          <div className="font-semibold text-white">Verdict: {current.outcome}</div>
          <div className="text-xs text-emerald-300">Stability: {current.stability}</div>
          <p className="text-xs text-slate-400">{current.mechanism}</p>
        </div>
      </section>
    </div>
  );
};
