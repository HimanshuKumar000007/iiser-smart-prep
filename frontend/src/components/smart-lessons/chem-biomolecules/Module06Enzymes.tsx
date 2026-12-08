import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

interface EnzymeCase {
  id: string;
  name: string;
  substrate: string;
  products: string;
  uncatalysedEa: number;
  catalysedEa: number;
  note: string;
}

const ENZYME_BENCHMARKS: EnzymeCase[] = [
  {
    id: 'sucrase',
    name: 'Invertase (Sucrase)',
    substrate: 'Sucrose (α-1,β-2 glycoside)',
    products: 'D-(+)-Glucose + D-(−)-Fructose',
    uncatalysedEa: 108,
    catalysedEa: 36,
    note: 'Acid hydrolysis of sucrose requires ~108 kJ/mol whereas yeast invertase drops Ea roughly threefold (~36 kJ/mol).',
  },
  {
    id: 'maltase',
    name: 'Maltase',
    substrate: 'Maltose (α-1,4 dimer)',
    products: '2 × α-D-Glucose',
    uncatalysedEa: 112,
    catalysedEa: 40,
    note: 'Strictly specific for α-1,4 linkages; completely unable to hydrolyse β-1,4 cellulose!',
  },
  {
    id: 'urease',
    name: 'Urease',
    substrate: 'Urea (NH₂CONH₂) + H₂O',
    products: '2 NH₃ + CO₂',
    uncatalysedEa: 120,
    catalysedEa: 29,
    note: 'Increases hydrolysis rate by factors exceeding 10¹⁴× near pH 7 and 310 K (normal body temperature).',
  },
];

export const Module06Enzymes: React.FC = () => {
  const [enzymeId, setEnzymeId] = useState<string>('sucrase');
  const current = ENZYME_BENCHMARKS.find((e) => e.id === enzymeId) || ENZYME_BENCHMARKS[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Enzymes as Globular Biocatalysts &amp; Specificity
        </h3>
        <p>
          Almost all enzymes are <strong>globular proteins</strong> bearing chiral 3D active sites. They accelerate physiological reactions by factors of <InlineMath math={String.raw`10^8\text{--}10^{15}`} /> at mild temperature (<InlineMath math={String.raw`310\text{ K}`} />) and near-neutral pH without shifting chemical equilibrium (<InlineMath math={String.raw`\Delta G`} /> and <InlineMath math={String.raw`K_{\text{eq}}`} /> remain unchanged).
        </p>
        <div className="rounded-xl border border-cyan-500/20 bg-[#0A1022] p-3">
          <BlockMath math={String.raw`\text{E} + \text{S} \rightleftharpoons [\text{ES}] \longrightarrow \text{E} + \text{P} \qquad (\text{Alternate low-}E_a\text{ pathway via Enzyme–Substrate complex})`} />
        </div>
        <p className="text-sm text-slate-300">
          Enzymes are remarkably specific both to the reaction type (e.g., <strong>oxidoreductases</strong> couple substrate oxidation/reduction simultaneously) and to substrate chirality/linkage (maltase hydrolyses <InlineMath math={String.raw`\alpha`} />-maltose but ignores <InlineMath math={String.raw`\beta`} />-cellobiose). Small non-protein vitamin coenzymes or metal ions (<InlineMath math={String.raw`\text{Zn}^{2+},\ \text{Mg}^{2+}`} />) often act as essential <strong>cofactors</strong>.
        </p>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 06
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Enzyme Specificity &amp; Activation Energy Comparator
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {ENZYME_BENCHMARKS.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => setEnzymeId(e.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                enzymeId === e.id
                  ? 'bg-amber-500 text-black font-bold border-amber-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {e.name.split(' (')[0]}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-3 text-sm">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-mono">
            <span className="text-cyan-300">Substrate: {current.substrate}</span>
            <span className="text-emerald-300">Products: {current.products}</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-lg bg-rose-500/10 border border-rose-500/25 p-2.5">
              <div className="text-[11px] text-rose-300 font-mono">Uncatalysed Barrier (Ea)</div>
              <div className="text-lg font-bold text-white">{current.uncatalysedEa} kJ/mol</div>
            </div>
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/25 p-2.5">
              <div className="text-[11px] text-emerald-300 font-mono">Enzyme-Catalysed (Ea)</div>
              <div className="text-lg font-bold text-white">{current.catalysedEa} kJ/mol</div>
            </div>
          </div>
          <p className="text-xs text-slate-400">{current.note}</p>
        </div>
      </section>
    </div>
  );
};
