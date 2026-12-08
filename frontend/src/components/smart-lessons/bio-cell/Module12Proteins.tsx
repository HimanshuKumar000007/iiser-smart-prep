import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';
import { STANDARD_AMINO_ACIDS, AminoAcidRef } from './bioCellData';
import { computePeptideBondCount } from './bioCellEngine';

type FoldLevel = 'primary' | 'secondary' | 'tertiary' | 'quaternary';

const FOLD_DESCRIPTIONS: Record<
  FoldLevel,
  { title: string; stabilizingBonds: string; geometry: string; example: string }
> = {
  primary: {
    title: 'Primary Structure (1°) — Linear Sequence',
    stabilizingBonds: 'Covalent peptide bonds (–CO–NH–) linking N-terminus to C-terminus',
    geometry: 'Unfolded positional sequence dictates every downstream folding step (Anfinsen principle).',
    example: 'Single amino-acid substitution Glu6 → Val6 in β-globin causes sickle-cell anaemia!',
  },
  secondary: {
    title: 'Secondary Structure (2°) — Local Periodic Folds',
    stabilizingBonds: 'Regular backbone C=O···H–N hydrogen bonds (NOT R-group bonds!)',
    geometry: 'Right-handed α-helix (keratin, transmembrane helices) or pleated β-sheets (silk fibroin).',
    example: 'Right-handed α-helix coil and parallel/antiparallel β-pleated sheets.',
  },
  tertiary: {
    title: 'Tertiary Structure (3°) — 3D Functional Globule',
    stabilizingBonds: 'Hydrophobic core burial, H-bonds, ionic salt bridges, van der Waals, plus covalent disulfide bridges (–S–S– between Cys)',
    geometry: 'Brings distant sequence residues together to carve out an active catalytic pocket (essential for enzyme activity!).',
    example: 'Myoglobin, globular enzymes like ribonuclease & lysozyme.',
  },
  quaternary: {
    title: 'Quaternary Structure (4°) — Multi-Subunit Assembly',
    stabilizingBonds: 'Non-covalent inter-subunit hydrophobic/ionic/H-bonds (and sometimes inter-chain –S–S–)',
    geometry: 'Spatial arrangement of 2 or more folded polypeptide subunits.',
    example: 'Adult Human Haemoglobin (HbA): 4 subunits (2 α + 2 β chains) binding 4 haem–Fe²⁺ O₂ sites.',
  },
};

export const Module12Proteins: React.FC = () => {
  const [aaGroup, setAaGroup] = useState<'All' | AminoAcidRef['group']>('All');
  const [residueCount, setResidueCount] = useState(141);
  const [foldLevel, setFoldLevel] = useState<FoldLevel>('tertiary');
  const [denatured, setDenatured] = useState(false);

  const visibleAAs = aaGroup === 'All'
    ? STANDARD_AMINO_ACIDS
    : STANDARD_AMINO_ACIDS.filter((a) => a.group === aaGroup);

  const peptideBonds = computePeptideBondCount(residueCount);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. α-Amino Acids, Zwitterions, Peptide Stoichiometry &amp; Denaturation
        </h3>
        <p>
          Every standard proteinogenic amino acid is an α-amino substituted methane carrying four groups on the α-carbon: hydrogen (–H), carboxyl (–COOH), amino (–NH₂), and a variable side chain (–R). Because all four substituents differ, 19 of the 20 standard amino acids are chiral (L-configuration in proteins)—<strong>glycine (R = H) is the sole achiral exception</strong>. In aqueous cellular solutions at neutral pH, amino acids exist predominantly as electrically neutral dipolar <strong>zwitterions</strong>:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center">
          <BlockMath math={String.raw`\mathrm{H_3N^+-CH(R)-COOH} \;\xrightleftharpoons{\text{low pH} \leftrightarrow \text{neutral}}\; \mathrm{H_3N^+-CH(R)-COO^-} \;\xrightleftharpoons{\text{neutral} \leftrightarrow \text{high pH}}\; \mathrm{H_2N-CH(R)-COO^-}`} />
        </div>
        <p className="text-sm text-slate-300">
          Proteins are <strong>heteropolymers</strong> of these 20 L-amino acids (never homopolymers). <strong>Essential amino acids</strong> cannot be synthesized de novo in humans and must be supplied in the diet, whereas <strong>non-essential amino acids</strong> can be synthesized metabolically. Notice biological milestones: <strong>collagen</strong> is the most abundant protein in the animal world, while <strong>RuBisCO</strong> is the most abundant protein across the entire biosphere!
        </p>
      </section>

      {/* Flagship Lab 12: Protein Structure Studio */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Flagship Interactive Laboratory • 12
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Protein Structure Studio — Peptide Bonds, 20 Amino Acids &amp; 1°–4° Folding
          </h4>
        </div>

        {/* Sub-panel A: Folding & Denaturation */}
        <div className="space-y-3 rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5 text-xs font-mono">
              {(['primary', 'secondary', 'tertiary', 'quaternary'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setFoldLevel(lvl)}
                  className={`px-3 py-1 rounded-xl capitalize cursor-pointer border ${
                    foldLevel === lvl ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setDenatured((d) => !d)}
              className={`px-3 py-1 rounded-xl text-xs font-mono cursor-pointer border ${
                denatured ? 'bg-rose-500 text-white font-bold border-rose-300' : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
              }`}
            >
              {denatured ? 'Heat / Extreme pH: DENATURED' : 'Physiological: NATIVE FOLD'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <svg viewBox="0 0 280 150" className="w-full h-auto block" role="img" aria-label="Protein folding level visualizer">
              <rect width="280" height="150" rx="10" fill="#050814" />
              {denatured || foldLevel === 'primary' ? (
                <>
                  <path d="M25 80 Q65 40 105 80 T185 80 T255 80" fill="none" stroke="#38bdf8" strokeWidth="4" />
                  {[40, 80, 120, 160, 200, 240].map((x) => (
                    <circle key={x} cx={x} cy={76} r="5" fill="#fbbf24" />
                  ))}
                  <text x="140" y="128" textAnchor="middle" fill="#fda4af" fontSize="10">
                    {denatured ? '2°/3°/4° unfolded — 1° peptide bonds STILL INTACT!' : '1° Linear Polypeptide Chain (n−1 peptide bonds)'}
                  </text>
                </>
              ) : foldLevel === 'secondary' ? (
                <>
                  <path d="M40 95 C55 45, 75 45, 90 95 C105 45, 125 45, 140 95 C155 45, 175 45, 190 95 C205 45, 225 45, 240 95" fill="none" stroke="#a855f7" strokeWidth="4.5" />
                  <line x1="65" y1="58" x2="115" y2="58" stroke="#fde047" strokeDasharray="3 3" strokeWidth="2" />
                  <line x1="115" y1="58" x2="165" y2="58" stroke="#fde047" strokeDasharray="3 3" strokeWidth="2" />
                  <text x="140" y="130" textAnchor="middle" fill="#cbd5e1" fontSize="10">Backbone C=O···H–N H-bonds stabilize α-helix / β-sheet</text>
                </>
              ) : foldLevel === 'tertiary' ? (
                <>
                  <ellipse cx="140" cy="72" rx="68" ry="48" fill="#1e293b" stroke="#34d399" strokeWidth="3" />
                  <path d="M90 70 C105 32, 175 32, 185 75 C170 105, 110 108, 125 65" fill="none" stroke="#38bdf8" strokeWidth="4" />
                  <line x1="125" y1="65" x2="170" y2="65" stroke="#fbbf24" strokeWidth="3" />
                  <text x="148" y="57" fill="#fbbf24" fontSize="9.5">–S–S– bridge</text>
                  <text x="140" y="136" textAnchor="middle" fill="#6ee7b7" fontSize="10">3D compact globule forms enzyme active site</text>
                </>
              ) : (
                <>
                  <circle cx="110" cy="54" r="24" fill="#3b82f6" fillOpacity="0.45" stroke="#60a5fa" strokeWidth="2.5" />
                  <circle cx="170" cy="54" r="24" fill="#f43f5e" fillOpacity="0.45" stroke="#fb7185" strokeWidth="2.5" />
                  <circle cx="110" cy="96" r="24" fill="#f43f5e" fillOpacity="0.45" stroke="#fb7185" strokeWidth="2.5" />
                  <circle cx="170" cy="96" r="24" fill="#3b82f6" fillOpacity="0.45" stroke="#60a5fa" strokeWidth="2.5" />
                  <text x="140" y="138" textAnchor="middle" fill="#fde047" fontSize="10">Haemoglobin 4°: 2α + 2β subunits</text>
                </>
              )}
            </svg>

            <div className="text-xs space-y-2">
              <div className="text-amber-300 font-bold">{FOLD_DESCRIPTIONS[foldLevel].title}</div>
              <div><strong className="text-slate-200">Stabilizing Forces:</strong> {FOLD_DESCRIPTIONS[foldLevel].stabilizingBonds}</div>
              <div><strong className="text-slate-200">Architecture:</strong> {FOLD_DESCRIPTIONS[foldLevel].geometry}</div>
              <div><strong className="text-emerald-300">Classic Example:</strong> {FOLD_DESCRIPTIONS[foldLevel].example}</div>
            </div>
          </div>
        </div>

        {/* Sub-panel B: Peptide Bond Counter */}
        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
          <label className="space-y-1 flex-1 min-w-[200px]">
            <div className="flex justify-between">
              <span className="text-slate-300">Linear Chain Length (Amino Acid Residues, n)</span>
              <span className="font-mono text-amber-300 font-bold">{residueCount} aa</span>
            </div>
            <input
              type="range"
              min={2}
              max={300}
              value={residueCount}
              onChange={(e) => setResidueCount(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </label>
          <div className="flex gap-4 font-mono">
            <div className="rounded-lg bg-black/40 px-3 py-2 border border-white/10">
              Peptide Bonds: <strong className="text-emerald-300">{peptideBonds}</strong> (n − 1)
            </div>
            <div className="rounded-lg bg-black/40 px-3 py-2 border border-white/10">
              Free N / C termini: <strong className="text-sky-300">1 / 1</strong>
            </div>
          </div>
        </div>

        {/* Sub-panel C: 20 Amino Acids Explorer */}
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
            {(['All', 'Nonpolar', 'Polar Uncharged', 'Acidic', 'Basic'] as const).map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setAaGroup(grp)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                  aaGroup === grp ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1 text-[11px]">
            {visibleAAs.map((aa) => (
              <div key={aa.name} className="rounded-lg border border-white/10 bg-black/35 p-2">
                <div className="flex justify-between font-bold text-slate-200">
                  <span>{aa.name} ({aa.abbr})</span>
                  <span className={aa.essential ? 'text-amber-300' : 'text-slate-400'}>
                    {aa.essential ? 'Essential' : 'Non-ess.'}
                  </span>
                </div>
                <div className="text-slate-400">{aa.group} · {aa.specialNote}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Fibrous vs Globular Proteins"
        headers={['Property', 'Fibrous Proteins', 'Globular Proteins']}
        rows={[
          ['Overall Shape', 'Long thread-like fibres arranged in parallel bundles/sheets', 'Compact spherical / ellipsoidal 3D fold'],
          ['Water Solubility', 'Generally insoluble in water', 'Usually soluble in aqueous fluids'],
          ['Dominant Structure', 'Secondary (2°) repetitive coils/sheets', 'Tertiary (3°) / Quaternary (4°) with hydrophobic core'],
          ['Functions & Examples', 'Structural support: Keratin, Collagen, Myosin, Silk fibroin', 'Catalysis, transport, immunity: Enzymes, Haemoglobin, Insulin, Antibodies'],
        ]}
      />

      <ConceptualTrapCard title="Denaturation Destroys 2°/3°/4° Folding — NOT Peptide Bonds">
        <strong>Common Trap:</strong> Students think boiling or acid denaturation breaks peptide bonds like digestion.
        <br />
        <strong>Correction:</strong> Heat, urea, or extreme pH disrupts hydrogen bonds, ionic interactions, and hydrophobic packing (destroying biological activity), while leaving covalent primary peptide bonds intact. Complete protease digestion is required to hydrolyse peptide bonds.
      </ConceptualTrapCard>
    </div>
  );
};
