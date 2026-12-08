import React, { useState } from 'react';
import { Tags } from 'lucide-react';
import { InlineMath } from './MathView';

const HALIDE_TYPES = [
  {
    id: 'alkyl',
    name: 'Alkyl Halides (Haloalkanes)',
    carbonType: 'sp³ alkyl carbon (1°, 2°, or 3°)',
    example: 'CH₃CH₂Br (1° Bromoethane), (CH₃)₃CCl (3° 2-Chloro-2-methylpropane)',
    note: 'Classified by number of carbons attached directly to the C–X carbon.',
  },
  {
    id: 'allylic',
    name: 'Allylic Halides',
    carbonType: 'sp³ carbon adjacent to C=C double bond',
    example: 'CH₂=CH–CH₂Cl (3-Chloroprop-1-ene) or 3-Bromocyclohexene',
    note: 'Extraordinarily reactive in SN1 due to resonance-stabilised allyl carbocation CH₂=CH–CH₂⁺!',
  },
  {
    id: 'benzylic',
    name: 'Benzylic Halides',
    carbonType: 'sp³ carbon directly attached to an aromatic ring',
    example: 'C₆H₅CH₂Cl (Chlorophenylmethane / Benzyl chloride)',
    note: 'Undergoes rapid SN1 solvolysis because phenyl ring delocalises positive charge over o/p positions.',
  },
  {
    id: 'vinylic',
    name: 'Vinylic Halides',
    carbonType: 'sp² double-bonded alkene carbon',
    example: 'CH₂=CH–Cl (Chloroethene / Vinyl chloride)',
    note: 'Lone-pair resonance + shorter sp² C–X bond make vinylic halides unreactive toward mild SN1/SN2.',
  },
  {
    id: 'aryl',
    name: 'Aryl Halides (Haloarenes)',
    carbonType: 'sp² aromatic ring carbon',
    example: 'C₆H₅Br (Bromobenzene), 1-Bromo-4-methylbenzene',
    note: 'Strong C–X partial double bond character resists mild nucleophilic substitution.',
  },
  {
    id: 'gem_vic',
    name: 'Geminal vs Vicinal Dihalides',
    carbonType: 'Two halogens on same C vs adjacent C atoms',
    example: 'Geminal: CH₃CHCl₂ (Ethylidene chloride) | Vicinal: ClCH₂–CH₂Cl (Ethylene dichloride)',
    note: 'Common naming trick: "alkylidene dihalide" = same carbon (geminal); "alkylene dihalide" = adjacent carbons (vicinal).',
  },
];

export const Module01ClassificationNaming: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('allylic');
  const active = HALIDE_TYPES.find((t) => t.id === selectedId) || HALIDE_TYPES[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1.1 Classification by Halogen Count &amp; C–X Carbon Hybridisation (<InlineMath math="sp^3" /> vs <InlineMath math="sp^2" />)
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Halogen derivatives replace one or more hydrogens in aliphatic or aromatic hydrocarbons by F, Cl, Br, or I. In IUPAC nomenclature, halogens are always treated as alphabetical <strong className="text-amber-300">prefixes</strong> (<em>fluoro-, chloro-, bromo-, iodo-</em>) with equal priority to alkyl groups—never as principal suffixes.
        </p>
      </section>

      {/* Interactive Lab 01 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 01
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Tags className="w-5 h-5 text-amber-400" />
            Halide Structural Class &amp; Reactivity Environment Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {HALIDE_TYPES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                selectedId === t.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-base font-bold text-white">{active.name}</span>
            <span className="font-mono text-cyan-300">{active.carbonType}</span>
          </div>
          <div className="font-mono text-amber-300">{active.example}</div>
          <p className="text-slate-300">{active.note}</p>
        </div>
      </section>
    </div>
  );
};
