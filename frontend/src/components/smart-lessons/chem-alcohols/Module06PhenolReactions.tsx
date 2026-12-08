import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

const PHENOL_RXNS = [
  {
    id: 'br_water',
    name: 'Bromine in Water vs Bromine in CS₂',
    eq: String.raw`\text{Phenol} + 3\text{Br}_2(aq) \longrightarrow 2,4,6\text{-Tribromophenol}\downarrow\ (\text{white ppt}); \qquad \text{Br}_2/\text{CS}_2 \to o\text{ \& }p\text{-Bromophenol}`,
    note: 'In polar water, phenol ionises to the strongly activating phenoxide ArO⁻, driving instant trisubstitution; low-polarity CS₂/CHCl₃ keeps phenol neutral for clean monobromination (major para)!',
  },
  {
    id: 'kolbe',
    name: 'Kolbe–Schmitt Reaction (Salicylic Acid)',
    eq: String.raw`\text{Phenol} \xrightarrow{\text{NaOH}} \text{C}_6\text{H}_5\text{O}^-\text{Na}^+ \xrightarrow{1.\ \text{CO}_2,\ 400\text{ K};\ 2.\ \text{H}^+} 2\text{-Hydroxybenzoic acid (Salicylic acid)}`,
    note: 'Electrophilic CO₂ attacks specifically at ortho position of sodium phenoxide (salicylic acid → aspirin precursor).',
  },
  {
    id: 'reimer',
    name: 'Reimer–Tiemann Reaction (Salicylaldehyde)',
    eq: String.raw`\text{Phenol} + \text{CHCl}_3 + \text{aq. NaOH} \xrightarrow{340\text{ K},\ \text{then H}^+} 2\text{-Hydroxybenzaldehyde (Salicylaldehyde)}`,
    note: 'Key reactive electrophile is neutral dichlorocarbene (:CCl₂) attacking ortho to phenoxide!',
  },
  {
    id: 'zn_ox',
    name: 'Zn Dust Reduction & Chromic Oxidation',
    eq: String.raw`\text{Phenol} + \text{Zn dust} \xrightarrow{\Delta} \text{Benzene} + \text{ZnO}; \qquad \text{Phenol} \xrightarrow{\text{Na}_2\text{Cr}_2\text{O}_7/\text{H}_2\text{SO}_4} p\text{-Benzoquinone}`,
    note: 'Notice also: dilute HNO₃ gives o- & p-nitrophenol (separated by steam distillation!), whereas conc. HNO₃ yields 2,4,6-trinitrophenol (picric acid).',
  },
];

export const Module06PhenolReactions: React.FC = () => {
  const [rxnId, setRxnId] = useState<string>('reimer');
  const active = PHENOL_RXNS.find((r) => r.id === rxnId) || PHENOL_RXNS[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          6.1 Reactions of Phenols: Solvent-Controlled EAS &amp; Named Syntheses
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          The strongly electron-donating <InlineMath math={String.raw`\text{–OH}`} /> group activates benzene powerfully toward ortho/para electrophilic attack—even without Lewis acid catalysts (<InlineMath math={String.raw`\text{FeBr}_3`} />) needed for benzene! Neutral <InlineMath math={String.raw`\text{FeCl}_3`} /> gives a characteristic violet complex distinguishing phenols from aliphatic alcohols.
        </p>
      </section>

      {/* Interactive Lab 06 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 06
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Sparkles className="w-5 h-5 text-amber-400" />
            Phenol Named-Reaction &amp; Solvent-Control Studio
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {PHENOL_RXNS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRxnId(r.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                rxnId === r.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          <div className="font-bold text-amber-300">{active.name}</div>
          <BlockMath math={active.eq} />
          <p className="text-slate-300">{active.note}</p>
        </div>
      </section>
    </div>
  );
};
