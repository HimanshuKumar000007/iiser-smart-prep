import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';

const TOPICS = [
  {
    id: 'indivisible',
    title: 'Postulate: Indivisibility of Atoms',
    dalton: 'Atoms are solid, indivisible ultimate particles that cannot be broken down further.',
    modern: 'Atoms consist of protons, neutrons, and electrons; chemical reactions rearrange valence electrons while preserving nuclei.',
  },
  {
    id: 'isotopes',
    title: 'Postulate: Atoms of Same Element Have Identical Mass',
    dalton: 'Every atom of a given element has the exact same mass and properties.',
    modern: 'Isotopes of the same element share proton number Z (= 17 for Cl) but differ in neutrons (³⁵Cl: 18n vs. ³⁷Cl: 20n) and mass!',
  },
  {
    id: 'isobars',
    title: 'Postulate: Atoms of Different Elements Differ Completely',
    dalton: 'Atoms of different elements always differ in all masses and characteristics.',
    modern: 'Isobars belong to different elements (different Z, e.g., ¹⁸Ar vs. ²⁰Ca) yet share the same integer mass number A = 40.',
  },
  {
    id: 'compounds',
    title: 'Postulate: Whole-Number Compound Combinations',
    dalton: 'Compounds form when atoms of elements combine in fixed small whole-number ratios (explained CO & CO₂).',
    modern: 'Confirmed for ordinary stoichiometric compounds; modern solid-state chemistry also recognizes rare nonstoichiometric crystals (e.g., Fe₀.₉₅O).',
  },
];

export const DaltonTheoryExplorerLab: React.FC = () => {
  const [topicId, setTopicId] = useState('isotopes');
  const active = TOPICS.find((t) => t.id === topicId) ?? TOPICS[0];

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 04
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Dalton&apos;s Atomic Theory and Atomic Combination Explorer
          </h3>
          <p className="text-xs text-slate-400">
            Contrast Dalton&apos;s original postulates side-by-side against modern isotopic, isobaric, and subatomic understanding.
          </p>
        </div>
        <button type="button" onClick={() => setTopicId('isotopes')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer">
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {TOPICS.map((t) => (
          <button key={t.id} type="button" onClick={() => setTopicId(t.id)} className={`px-3 py-1.5 rounded-xl font-semibold border cursor-pointer ${t.id === topicId ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
            {t.title.replace('Postulate: ', '')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
        <div className="rounded-2xl bg-[#070B18] border border-amber-500/25 p-4 space-y-2">
          <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-amber-300">
            Dalton&apos;s Original Model (1808)
          </div>
          <p className="text-[#CAD4E5] leading-relaxed">{active.dalton}</p>
        </div>
        <div className="rounded-2xl bg-[#070B18] border border-emerald-500/25 p-4 space-y-2">
          <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-emerald-300">
            Modern Scientific Interpretation
          </div>
          <p className="text-[#CAD4E5] leading-relaxed">{active.modern}</p>
        </div>
      </div>

      {topicId === 'isotopes' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex items-center justify-between">
            <span><strong>³⁵Cl</strong> (Chlorine-35)</span>
            <span className="text-cyan-300">Z = 17p · 18n · ~35 u</span>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex items-center justify-between">
            <span><strong>³⁷Cl</strong> (Chlorine-37)</span>
            <span className="text-amber-300">Z = 17p · 20n · ~37 u</span>
          </div>
        </div>
      )}
    </div>
  );
};
