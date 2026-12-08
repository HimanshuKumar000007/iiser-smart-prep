import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';
import { analyzeDnaStrand, computeChargaffPercentages } from './bioCellEngine';

export const Module14NucleicAcids: React.FC = () => {
  const [dnaInput, setDnaInput] = useState('ATGCC');
  const [percentA, setPercentA] = useState(22);

  const strandInfo = analyzeDnaStrand(dnaInput);
  const chargaff = computeChargaffPercentages(percentA);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Nucleosides, Nucleotides, B-DNA Geometry &amp; Chargaff’s Rules
        </h3>
        <p>
          Nucleic acids are polynucleotides built from monomers carrying three parts: a heterocyclic <strong>nitrogenous base</strong>—double-ring <strong>purines</strong> (Adenine, Guanine) or single-ring <strong>pyrimidines</strong> (Cytosine, Thymine in DNA; Uracil in RNA)—linked via an N-glycosidic bond to C-1′ of a pentose sugar (<strong>ribose</strong> with reactive 2′-OH in RNA vs <strong>2′-deoxyribose</strong> with stable 2′-H in DNA). Base + sugar alone forms a <strong>nucleoside</strong>; adding one or more phosphates to the 5′-carbon yields a <strong>nucleotide</strong> (including cellular energy currency <strong>ATP</strong>).
        </p>
        <p>
          Adjacent nucleotides polymerize through <strong>3′→5′ phosphodiester bonds</strong>, while the two antiparallel strands (<strong>5′→3′</strong> paired with <strong>3′→5′</strong>) of Watson–Crick <strong>B-DNA</strong> are held together by hydrogen bonds: <strong>A=T (2 H-bonds)</strong> and <strong>G≡C (3 H-bonds)</strong>. Key B-DNA dimensions: helix diameter <strong>~2 nm (20 Å)</strong>, pitch <strong>~3.4 nm (34 Å)</strong> per turn containing <strong>~10–10.5 bp</strong> (~0.34 nm rise per base pair).
        </p>
      </section>

      {/* Interactive Lab 14 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 14
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Nucleotide &amp; DNA Complementary Sequence / Chargaff Calculator
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3">
            <label className="block space-y-1">
              <span className="font-mono text-sky-300">Enter Coding/Template Strand (5′ → 3′, A/T/G/C)</span>
              <input
                type="text"
                value={dnaInput}
                maxLength={24}
                onChange={(e) => setDnaInput(e.target.value.toUpperCase().replace(/[^ATGC]/g, ''))}
                className="w-full rounded-lg bg-black/50 border border-white/15 px-3 py-1.5 font-mono text-white tracking-widest"
                placeholder="ATGCC"
              />
            </label>
            <div className="font-mono space-y-1.5 rounded-lg bg-black/35 p-3 border border-white/10">
              <div>Input Strand: <strong className="text-amber-300">5′-{strandInfo.cleaned5to3}-3′</strong></div>
              <div>Aligned Complement: <strong className="text-sky-300">3′-{strandInfo.alignedComplement3to5}-5′</strong></div>
              <div>Reverse Complement: <strong className="text-emerald-300">5′-{strandInfo.reverseComplement5to3}-3′</strong></div>
              <div className="pt-1 border-t border-white/10 flex flex-wrap gap-3 text-slate-200">
                <span>A:T pairs = <strong>{strandInfo.nAT}</strong></span>
                <span>G:C pairs = <strong>{strandInfo.nGC}</strong> ({strandInfo.gcPercent.toFixed(1)}% GC)</span>
                <span>Total H-bonds = <strong className="text-rose-300">{strandInfo.hBonds}</strong></span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3">
            <label className="block space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-sky-300">dsDNA Chargaff Calculator: % Adenine</span>
                <span className="text-amber-300 font-bold">{chargaff.A}% A</span>
              </div>
              <input
                type="range"
                min={5}
                max={45}
                value={percentA}
                onChange={(e) => setPercentA(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
            <div className="grid grid-cols-4 gap-2 text-center font-mono">
              <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">A</div><strong className="text-amber-300">{chargaff.A}%</strong></div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">T</div><strong className="text-amber-300">{chargaff.T}%</strong></div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">G</div><strong className="text-sky-300">{chargaff.G}%</strong></div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">C</div><strong className="text-sky-300">{chargaff.C}%</strong></div>
            </div>
            <p className="text-[11px] text-slate-400">
              Purines (A+G = <strong>{chargaff.A + chargaff.G}%</strong>) equal Pyrimidines (T+C = <strong>{chargaff.T + chargaff.C}%</strong>) strictly in double-stranded DNA! Single-stranded DNA/RNA viruses violate A=T.
            </p>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="DNA vs RNA & Major RNA Classes"
        headers={['Feature', 'DNA (Deoxyribonucleic Acid)', 'RNA (Ribonucleic Acid)']}
        rows={[
          ['Pentose Sugar', '2′-Deoxyribose (no 2′-OH → stable)', 'Ribose (reactive 2′-OH → alkaline-labile)'],
          ['Pyrimidine Bases', 'Cytosine (C) and Thymine (T)', 'Cytosine (C) and Uracil (U)'],
          ['Typical Strandedness', 'Antiparallel double helix (B-DNA ~2 nm wide)', 'Usually single-stranded with internal stem-loops'],
          ['Primary Cellular Roles', 'Hereditary genome storage & replication', 'mRNA (coding template), tRNA (adaptor), rRNA (ribosomal ribozyme catalysis)'],
        ]}
      />

      <ConceptualTrapCard title="5′→3′ Reverse Complement Directionality & Single-Stranded Chargaff Trap">
        <strong>Common Trap:</strong> Students write the complementary DNA strand backward without flipping 3′→5′ to 5′→3′, or apply A=T blindly to single-stranded phages like φX174.
        <br />
        <strong>Correction:</strong> If a strand is 5′-ATGCC-3′, its aligned partner is 3′-TACGG-5′, so read in the standard 5′→3′ orientation it is 5′-GGCAT-3′! And Chargaff’s A=T, G=C parity holds ONLY for double-stranded DNA.
      </ConceptualTrapCard>
    </div>
  );
};
