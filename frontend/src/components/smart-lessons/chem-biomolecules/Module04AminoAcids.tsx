import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { AMINO_ACID_BENCHMARKS, computeIsoelectricPoint } from './chemBiomoleculesEngine';

export const Module04AminoAcids: React.FC = () => {
  const [aaId, setAaId] = useState<string>('glu');
  const [pH, setPH] = useState<number>(7.0);

  const selected =
    AMINO_ACID_BENCHMARKS.find((a) => a.id === aaId) || AMINO_ACID_BENCHMARKS[0];
  const pI = computeIsoelectricPoint(selected);

  const netChargeLabel =
    Math.abs(pH - pI) < 0.45
      ? 'Zwitterion (Net Charge ≈ 0 → NO migration in electric field!)'
      : pH < pI
      ? 'Cationic Form (+1 → migrates toward Cathode!)'
      : 'Anionic Form (−1 → migrates toward Anode!)';

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. <InlineMath math={String.raw`\alpha`} />-Amino Acids: Classification, Chirality &amp; Essential Amino Acids
        </h3>
        <p>
          Naturally occurring proteins yield strictly <strong><InlineMath math={String.raw`\alpha`} />-amino acids</strong> of the <strong>L-configuration</strong> (<InlineMath math={String.raw`\text{–NH}_2`} /> on the left in Fischer projection). Every natural amino acid is optically active EXCEPT <strong>Glycine</strong> (<InlineMath math={String.raw`\text{H}_2\text{N–CH}_2\text{–COOH}`} />, achiral!). Based on carboxyl vs amino balance:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-300">
          <li><strong>Neutral (<InlineMath math={String.raw`1\text{ –NH}_2,\ 1\text{ –COOH}`} />):</strong> Glycine, Alanine, Valine, Leucine.</li>
          <li><strong>Acidic (<InlineMath math={String.raw`2\text{ –COOH}`} />):</strong> Aspartic acid, Glutamic acid.</li>
          <li><strong>Basic (<InlineMath math={String.raw`2+\text{ –NH}_2`} /> / N):</strong> Lysine, Arginine, Histidine.</li>
          <li><strong>Essential (10, must come from diet):</strong> Valine, Leucine, Isoleucine, Arginine, Lysine, Threonine, Methionine, Phenylalanine, Tryptophan, Histidine (<em>PVT TIM HALL</em>).</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Zwitterion Equilibrium &amp; Isoelectric Point (<InlineMath math={String.raw`\text{pI}`} />)
        </h3>
        <p>
          In crystalline state and neutral water, an internal acid–base proton transfer converts the <InlineMath math={String.raw`\alpha`} />-amino acid into a high-melting, water-soluble dipolar <strong>zwitterion</strong> (<InlineMath math={String.raw`\text{H}_3\overset{\oplus}{\text{N}}\text{–CH(R)–COO}^\ominus`} />), which is <em>amphoteric</em>. The specific pH at which the molecule carries zero net charge and does not migrate toward either electrode is the <strong>isoelectric point (<InlineMath math={String.raw`\text{pI}`} />)</strong>:
        </p>
        <div className="rounded-xl border border-cyan-500/20 bg-[#0A1022] p-3">
          <BlockMath math={String.raw`\text{H}_3\overset{\oplus}{\text{N}}\text{–CH(R)–COOH} \underset{\text{H}^+\ (\text{low pH})}{\xrightleftharpoons{\ \text{OH}^-\ }} \text{H}_3\overset{\oplus}{\text{N}}\text{–CH(R)–COO}^\ominus \ (\text{pI}) \underset{\text{H}^+}{\xrightleftharpoons{\ \text{OH}^-\ (\text{high pH})\ }} \text{H}_2\text{N–CH(R)–COO}^\ominus`} />
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 04
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Zwitterion Charge State &amp; Isoelectric Point (<InlineMath math={String.raw`\text{pI}`} />) Calculator
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {AMINO_ACID_BENCHMARKS.map((aa) => (
            <button
              key={aa.id}
              type="button"
              onClick={() => setAaId(aa.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                aaId === aa.id
                  ? 'bg-amber-500 text-black font-bold border-amber-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {aa.name} ({aa.category})
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-300">Buffer pH Setting:</span>
            <span className="text-cyan-300 font-bold">pH {pH.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={1.0}
            max={12.0}
            step={0.1}
            value={pH}
            onChange={(e) => setPH(parseFloat(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2 text-sm">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-mono">
            <span className="text-amber-300 font-bold">Calculated pI = {pI.toFixed(2)}</span>
            <span className="text-cyan-300">
              {selected.essential ? 'Essential (Diet)' : 'Non-Essential'} ·{' '}
              {selected.opticallyActive ? 'Optically Active (L)' : 'Achiral Exception'}
            </span>
          </div>
          <div className="text-white font-semibold">{netChargeLabel}</div>
          <div className="text-xs text-slate-400 font-mono">
            pKa₁ = {selected.pKa1}, pKa₂ = {selected.pKa2}
            {selected.pKR !== undefined ? `, Side-chain pKR = ${selected.pKR}` : ''}
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 3 — Computing Isoelectric Point (pI) of Glutamic Acid & Lysine"
        principle="Average the TWO pKa values that bracket the neutral zwitterion state."
        problem="Given pKa₁ = 2.19, pKR = 4.25, pKa₂ = 9.67 for Glutamic acid (acidic) and pKa₁ = 2.18, pKa₂ = 8.95, pKR = 10.53 for Lysine (basic), find both pI values."
        steps={[
          {
            label: 'Glutamic Acid (Acidic Side Chain)',
            content: String.raw`\text{Neutral zwitterion sits between } \text{p}K_{a1} \text{ and } \text{p}K_R:\ \text{pI} = \frac{2.19 + 4.25}{2} = 3.22.`,
          },
          {
            label: 'Lysine (Basic Side Chain)',
            content: String.raw`\text{Neutral zwitterion sits between } \text{p}K_{a2} \text{ and } \text{p}K_R:\ \text{pI} = \frac{8.95 + 10.53}{2} = 9.74.`,
          },
        ]}
        answer="Glutamic acid pI = 3.22; Lysine pI = 9.74"
        insight="Acidic amino acids always have low pI (~3), neutral ~6, and basic amino acids high pI (~9–11)!"
      />
    </div>
  );
};
