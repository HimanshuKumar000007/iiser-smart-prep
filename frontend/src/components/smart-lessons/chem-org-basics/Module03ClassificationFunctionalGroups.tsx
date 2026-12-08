import React, { useState } from 'react';
import { Network } from 'lucide-react';
import { InlineMath } from './MathView';

interface ClassificationExample {
  id: string;
  name: string;
  formula: string;
  skeletonClass: 'Acyclic (Open-chain)' | 'Alicyclic (Homocyclic)' | 'Benzenoid Aromatic' | 'Non-Benzenoid Aromatic' | 'Heterocyclic';
  note: string;
}

const CLASSIFICATION_EXAMPLES: ClassificationExample[] = [
  {
    id: 'isobutane',
    name: 'Isobutane / 2-Methylpropane',
    formula: 'CH₃CH(CH₃)CH₃',
    skeletonClass: 'Acyclic (Open-chain)',
    note: 'Branched open aliphatic carbon skeleton with no rings.',
  },
  {
    id: 'cyclohexene',
    name: 'Cyclohexene',
    formula: 'C₆H₁₀ (6-membered carbocycle)',
    skeletonClass: 'Alicyclic (Homocyclic)',
    note: 'Carbon-only ring exhibiting aliphatic alkene properties rather than aromaticity.',
  },
  {
    id: 'naphthalene',
    name: 'Naphthalene',
    formula: 'C₁₀H₈ (fused two-ring)',
    skeletonClass: 'Benzenoid Aromatic',
    note: 'Contains fused planar benzene-like 6-membered rings with 10π electrons (4n+2, n=2).',
  },
  {
    id: 'tropone',
    name: 'Tropone / Tropylium Cation',
    formula: 'C₇H₆O / C₇H₇⁺',
    skeletonClass: 'Non-Benzenoid Aromatic',
    note: 'Aromatic 7-membered conjugated ring possessing 6π delocalised electrons without a 6-membered benzene ring!',
  },
  {
    id: 'pyridine',
    name: 'Pyridine & Furan',
    formula: 'C₅H₅N / C₄H₄O',
    skeletonClass: 'Heterocyclic',
    note: 'Ring framework contains at least one heteroatom (N, O, or S) alongside ring carbons.',
  },
];

export const Module03ClassificationFunctionalGroups: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('tropone');
  const item =
    CLASSIFICATION_EXAMPLES.find((e) => e.id === selectedId) || CLASSIFICATION_EXAMPLES[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          3.1 Classification by Carbon Skeleton &amp; Homologous Series
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">
              Acyclic vs Cyclic Divisions
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Organic compounds split into <strong className="text-white">acyclic (open-chain / aliphatic)</strong> and{' '}
              <strong className="text-white">cyclic (closed-ring)</strong>. Cyclic molecules split further into{' '}
              <strong className="text-cyan-300">homocyclic</strong> (all ring atoms are C: alicyclic vs benzenoid/non-benzenoid aromatic) and{' '}
              <strong className="text-emerald-300">heterocyclic</strong> (ring includes O, N, S: e.g. THF, furan, pyridine, thiophene).
            </p>
          </div>
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">
              Functional Groups &amp; Homologous Series
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              A <strong className="text-white">functional group</strong> (–OH, –CHO, –COOH) dictates characteristic chemical reactivity. Members sharing the same functional group and differing successively by a <InlineMath math={String.raw`-\text{CH}_2-`} /> unit (<InlineMath math={String.raw`\Delta M = 14\ \text{u}`} />) form a <strong className="text-white">homologous series</strong> with smooth physical trends and similar chemistry.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 03 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 03
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Network className="w-5 h-5 text-amber-400" />
            Organic Skeleton &amp; Aromatic Class Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {CLASSIFICATION_EXAMPLES.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => setSelectedId(ex.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
                selectedId === ex.id
                  ? 'bg-amber-500 text-black border-amber-400 font-bold'
                  : 'bg-[#050916] text-slate-300 border-white/10 hover:bg-white/5'
              }`}
            >
              {ex.name}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-5 space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-base font-bold text-white">{item.name}</span>
            <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono font-bold">
              {item.skeletonClass}
            </span>
          </div>
          <div className="font-mono text-amber-300 text-sm">{item.formula}</div>
          <p className="text-slate-300 leading-relaxed pt-1">{item.note}</p>
        </div>
      </section>
    </div>
  );
};
