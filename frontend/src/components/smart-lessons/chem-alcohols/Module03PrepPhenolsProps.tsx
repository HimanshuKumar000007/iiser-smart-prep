import React, { useState } from 'react';
import { Flame } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

const PHENOL_PREPS = [
  {
    id: 'cumene',
    name: 'Cumene Hydroperoxide Process (Global Industrial)',
    eq: String.raw`\text{C}_6\text{H}_5\text{CH(CH}_3)_2 \xrightarrow{\text{O}_2} \text{C}_6\text{H}_5\text{C(CH}_3)_2\text{OOH} \xrightarrow{\text{H}_3\text{O}^+} \text{C}_6\text{H}_5\text{OH} + \text{CH}_3\text{COCH}_3`,
    note: 'Most phenol worldwide comes from air-oxidising cumene (isopropylbenzene) followed by acid cleavage—simultaneously co-producing valuable acetone!',
  },
  {
    id: 'dow',
    name: 'Dow Process (Chlorobenzene)',
    eq: String.raw`\text{C}_6\text{H}_5\text{Cl} + \text{NaOH} \xrightarrow{623\text{ K},\ 300\text{ atm}} \text{C}_6\text{H}_5\text{O}^-\text{Na}^+ \xrightarrow{\text{HCl}} \text{C}_6\text{H}_5\text{OH}`,
    note: 'Harsh conditions reflect chlorobenzene’s partial double-bond C–Cl strength.',
  },
  {
    id: 'oleum',
    name: 'Benzenesulfonic Acid Alkali Fusion',
    eq: String.raw`\text{C}_6\text{H}_6 \xrightarrow{\text{Oleum}} \text{C}_6\text{H}_5\text{SO}_3\text{H} \xrightarrow{1.\ \text{NaOH},\ 573\text{ K};\ 2.\ \text{H}^+} \text{C}_6\text{H}_5\text{OH}`,
    note: 'Molten NaOH fusion replaces the sulfonate group with phenoxide, followed by acidification.',
  },
  {
    id: 'diazonium',
    name: 'Diazonium Salt Warm Hydrolysis',
    eq: String.raw`\text{C}_6\text{H}_5\text{NH}_2 \xrightarrow{\text{NaNO}_2/\text{HCl},\ 273\text{ K}} \text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^- \xrightarrow{\text{H}_2\text{O},\ \text{warm}} \text{C}_6\text{H}_5\text{OH} + \text{N}_2\uparrow`,
    note: 'Gentle warming of aqueous benzene diazonium chloride liberates N₂ gas cleanly to yield phenol.',
  },
];

export const Module03PrepPhenolsProps: React.FC = () => {
  const [prepId, setPrepId] = useState<string>('cumene');
  const active = PHENOL_PREPS.find((p) => p.id === prepId) || PHENOL_PREPS[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          3.1 Preparations of Phenols &amp; Intermolecular Hydrogen-Bonding Trends
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Because both alcohols and phenols carry polar <InlineMath math={String.raw`\text{–OH}`} /> groups capable of strong intermolecular <strong className="text-amber-300">O–H···O hydrogen bonding</strong>, their boiling points exceed isomeric ethers and comparable hydrocarbons dramatically (e.g. ethanol <InlineMath math={String.raw`351\ \text{K}`} /> vs methoxymethane <InlineMath math={String.raw`248\ \text{K}`} /> vs propane <InlineMath math={String.raw`231\ \text{K}`} />). Lower alcohols dissolve completely in water via H-bonding, whereas solubility drops steadily as the hydrophobic alkyl tail lengthens.
        </p>
      </section>

      {/* Interactive Lab 03 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 03
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Flame className="w-5 h-5 text-amber-400" />
            Phenol Industrial &amp; Laboratory Route Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {PHENOL_PREPS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPrepId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                prepId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {p.name.split(' (')[0]}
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
