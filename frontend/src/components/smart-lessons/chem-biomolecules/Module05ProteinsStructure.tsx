import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

interface ProteinLevel {
  id: string;
  title: string;
  stabilisingForces: string;
  denaturationEffect: string;
  example: string;
}

const PROTEIN_LEVELS: ProteinLevel[] = [
  {
    id: '1deg',
    title: 'Primary (1°) Structure',
    stabilisingForces: 'Covalent peptide bonds (–CO–NH–) linking α-amino acids sequentially',
    denaturationEffect: 'SURVIVES denaturation (covalent peptide bonds stay intact unless hydrolysed)!',
    example: 'Single amino acid change (Glu → Val in haemoglobin) causes sickle-cell anaemia.',
  },
  {
    id: '2deg',
    title: 'Secondary (2°) Structure',
    stabilisingForces: 'Regular backbone H-bonding: intramolecular in α-helix vs intermolecular in β-pleated sheets',
    denaturationEffect: 'DESTROYED on heating or extreme pH (uncoiling of helices & sheets).',
    example: 'Keratin (right-handed α-helix, hair/wool); Silk fibroin (β-pleated sheet).',
  },
  {
    id: '3deg',
    title: 'Tertiary (3°) Structure',
    stabilisingForces: 'Overall 3D folding via H-bonds, disulphide bridges (–S–S–), van der Waals & electrostatic attraction',
    denaturationEffect: 'DESTROYED on denaturation; globules unfold into insoluble fibrous precipitates.',
    example: 'Active folded pockets of myoglobin, insulin, and egg albumin.',
  },
  {
    id: '4deg',
    title: 'Quaternary (4°) Structure',
    stabilisingForces: 'Spatial arrangement of two or more folded polypeptide subunits',
    denaturationEffect: 'Subunits dissociate and unfold, completely abolishing biological function.',
    example: 'Haemoglobin (2 α-chains + 2 β-chains surrounding Fe²⁺-haem).',
  },
];

export const Module05ProteinsStructure: React.FC = () => {
  const [levelId, setLevelId] = useState<string>('2deg');
  const current = PROTEIN_LEVELS.find((l) => l.id === levelId) || PROTEIN_LEVELS[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Peptide Linkages &amp; Fibrous vs Globular Proteins
        </h3>
        <p>
          Condensation between the <InlineMath math={String.raw`\text{–COOH}`} /> of one <InlineMath math={String.raw`\alpha`} />-amino acid and <InlineMath math={String.raw`\text{–NH}_2`} /> of another eliminates{' '}
          <InlineMath math={String.raw`\text{H}_2\text{O}`} /> to forge a planar amide <strong>peptide bond (<InlineMath math={String.raw`\text{–CO–NH–}`} />)</strong>. A chain of{' '}
          <InlineMath math={String.raw`n`} /> amino acids contains <strong><InlineMath math={String.raw`n-1`} /> peptide linkages</strong>; polypeptides exceeding 10,000 u (or &gt;100 residues, insulin 51 is an exception) are called proteins.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="rounded-xl border border-white/10 bg-[#090E20] p-3.5">
            <div className="font-bold text-amber-300 mb-1">Fibrous Proteins (Insoluble)</div>
            <p className="text-slate-300">
              Parallel fibre-like polypeptide chains locked by strong intermolecular H-bonds &amp; disulphide bonds; water-insoluble (e.g., <strong>Keratin</strong> in hair/silk, <strong>Myosin</strong> in muscles).
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#090E20] p-3.5">
            <div className="font-bold text-cyan-300 mb-1">Globular Proteins (Water-Soluble)</div>
            <p className="text-slate-300">
              Chains coil tightly into spherical shapes exposing polar heads outward; water-soluble (e.g., <strong>Insulin</strong>, <strong>Albumin</strong>, Enzymes).
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 05
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Protein Structural Hierarchy &amp; Denaturation Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {PROTEIN_LEVELS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLevelId(l.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                levelId === l.id
                  ? 'bg-cyan-500 text-black font-bold border-cyan-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {l.title}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2 text-sm">
          <div className="text-white font-bold">{current.title}</div>
          <div className="text-cyan-200 text-xs"><strong>Stabilising Forces:</strong> {current.stabilisingForces}</div>
          <div className={`text-xs font-semibold ${current.id === '1deg' ? 'text-emerald-300' : 'text-rose-300'}`}>
            <strong>Denaturation (Heat / pH):</strong> {current.denaturationEffect}
          </div>
          <p className="text-xs text-slate-400">Benchmark Example: {current.example} (e.g., boiling an egg or curdling milk via lactic acid).</p>
        </div>
      </section>
    </div>
  );
};
