import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { analyzeDnaSequence } from './chemBiomoleculesEngine';

export const Module09DnaRnaHelix: React.FC = () => {
  const [seqInput, setSeqInput] = useState<string>('ATGGCTAGC');
  const analysis = analyzeDnaSequence(seqInput);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Double-Stranded DNA Helix, Hydrogen Bonding &amp; Chargaff’s Rules
        </h3>
        <p>
          In Watson and Crick’s B-DNA double helix, two right-handed polynucleotide chains coil antiparallel (<InlineMath math={String.raw`5’\to 3’`} /> opposite <InlineMath math={String.raw`3’\leftarrow 5’`} />). Purines always pair selectively with complementary pyrimidines inside the core via specific hydrogen bonds:
        </p>
        <div className="rounded-xl border border-cyan-500/20 bg-[#0A1022] p-3 space-y-1.5">
          <BlockMath math={String.raw`\text{A} = \text{T}\ (2\text{ H-bonds}),\qquad \text{G} \equiv \text{C}\ (3\text{ H-bonds}) \implies [\text{A}] = [\text{T}],\ [\text{G}] = [\text{C}],\ [\text{A}]+[\text{G}] = [\text{T}]+[\text{C}]`} />
        </div>
        <p className="text-sm text-slate-300">
          RNA molecules are usually single-stranded (sometimes folding back on themselves) and come in three functional classes: <strong>messenger RNA (mRNA)</strong> carrying codon instructions, <strong>ribosomal RNA (rRNA)</strong> forming catalytic ribosome scaffolds, and <strong>transfer RNA (tRNA)</strong> delivering specific amino acids. DNA serves as the stable hereditary archive (replication + forensic DNA fingerprinting via unique VNTR sequences) while RNA executes protein synthesis.
        </p>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 09
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            DNA Chargaff Base-Pair &amp; Hydrogen-Bond Counter Lab
          </h4>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 block">
            Enter 5′ → 3′ DNA Coding Strand (A, T, G, C — up to 24 bases):
          </label>
          <input
            type="text"
            value={seqInput}
            onChange={(e) => setSeqInput(e.target.value)}
            placeholder="ATGGCTAGC"
            className="w-full rounded-xl bg-[#060916] border border-white/15 px-3 py-2 font-mono text-sm text-amber-300 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2 text-xs font-mono">
          <div>
            <span className="text-slate-400">5′-Strand: </span>
            <span className="text-amber-300 tracking-widest">{analysis.cleaned}</span>
          </div>
          <div>
            <span className="text-slate-400">3′-Compl.: </span>
            <span className="text-cyan-300 tracking-widest">{analysis.complement3to5}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 text-center">
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-slate-400">A–T Pairs</div>
              <div className="text-sm font-bold text-white">{analysis.aCount + analysis.tCount}</div>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-slate-400">G≡C Content</div>
              <div className="text-sm font-bold text-emerald-300">{analysis.gcPercent.toFixed(1)}%</div>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-slate-400">Total H-Bonds</div>
              <div className="text-sm font-bold text-amber-300">{analysis.totalHBonds}</div>
            </div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 4 — Applying Chargaff’s Base-Pairing Ratio & Strand Complementarity"
        principle="In dsDNA, %A = %T and %G = %C, summing to 100%, with G≡C carrying 3 H-bonds vs 2 for A=T."
        problem="A double-stranded DNA sample contains 18% Adenine bases. Calculate the percentages of T, G, and C, and write the strand complementary to 5′-ATGCA-3′."
        steps={[
          {
            label: '1. Base Composition',
            content: String.raw`[\text{T}] = [\text{A}] = 18\% \implies [\text{G}] + [\text{C}] = 100\% - 36\% = 64\% \implies [\text{G}] = [\text{C}] = 32\%.`,
          },
          {
            label: '2. Antiparallel Complement',
            content: String.raw`5’\text{-ATGCA-}3’ \text{ pairs with } 3’\text{-TACGT-}5’ \ (2\text{ H-bonds per A–T},\ 3\text{ per G–C} \implies 2+2+3+3+2 = 12\text{ H-bonds}).`,
          },
        ]}
        answer="T = 18%, G = 32%, C = 32%; complement 3′-TACGT-5′ (12 H-bonds)"
        insight="Higher G≡C percentage raises DNA melting temperature (Tm) because every G≡C pair contributes three hydrogen bonds rather than two!"
      />
    </div>
  );
};
