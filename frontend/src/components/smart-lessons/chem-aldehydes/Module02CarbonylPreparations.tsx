import React, { useState } from 'react';
import { FlaskConical } from 'lucide-react';
import { BlockMath } from './MathView';

const CARBONYL_PREPS = [
  {
    id: 'rosenmund',
    name: 'Rosenmund Reduction',
    eq: String.raw`\text{R–COCl} + \text{H}_2 \xrightarrow{\text{Pd / BaSO}_4\ (\text{poisoned with S})} \text{R–CHO} + \text{HCl}`,
    note: 'BaSO₄ lowers catalyst activity so reduction stops cleanly at the aldehyde without over-reducing to 1° alcohol (note: HCHO cannot be made because HCOCl is unstable).',
  },
  {
    id: 'stephen_dibal',
    name: 'Stephen & DIBAL-H Nitrile Reduction',
    eq: String.raw`\text{R–C}\equiv\text{N} \xrightarrow{1.\ \text{SnCl}_2/\text{HCl};\ 2.\ \text{H}_3\text{O}^+} \text{R–CHO}; \qquad \text{RCN / RCOOR}' \xrightarrow{1.\ \text{DIBAL-H};\ 2.\ \text{H}_2\text{O}} \text{R–CHO}`,
    note: 'Diisobutylaluminium hydride (DIBAL-H) cleanly converts both nitriles AND esters selectively to aldehydes at low temperature!',
  },
  {
    id: 'etard',
    name: 'Etard Reaction & Gattermann–Koch',
    eq: String.raw`\text{C}_6\text{H}_5\text{CH}_3 \xrightarrow{1.\ \text{CrO}_2\text{Cl}_2/\text{CS}_2;\ 2.\ \text{H}_3\text{O}^+} \text{C}_6\text{H}_5\text{CHO}; \qquad \text{C}_6\text{H}_6 \xrightarrow{\text{CO, HCl / anhyd. AlCl}_3} \text{C}_6\text{H}_5\text{CHO}`,
    note: 'Chromyl chloride stops toluene oxidation at benzaldehyde (preventing benzoic acid); CrO₃ + acetic anhydride gives the same diacetate stop.',
  },
  {
    id: 'ketone_r2cd',
    name: 'Ketones via R₂Cd, Nitriles & Friedel–Crafts',
    eq: String.raw`2\,\text{R}'\text{–COCl} + \text{R}_2\text{Cd} \longrightarrow 2\,\text{R}'\text{–CO–R} + \text{CdCl}_2; \qquad \text{RCN} + \text{R}'\text{MgX} \xrightarrow{\text{H}_3\text{O}^+} \text{R–CO–R}'`,
    note: 'Organocadmium (R₂Cd, from CdCl₂ + 2 RMgX) is mild enough to stop at ketone without adding a second time as RMgX would!',
  },
];

export const Module02CarbonylPreparations: React.FC = () => {
  const [prepId, setPrepId] = useState<string>('rosenmund');
  const active = CARBONYL_PREPS.find((p) => p.id === prepId) || CARBONYL_PREPS[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2.1 Named Selective Syntheses of Aldehydes and Ketones
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Alongside alcohol oxidation (PCC, CrO₃, Cu/573 K), alkene ozonolysis, and alkyne Kucherov hydration, controlled acyl/nitrile reductions and toluene side-chain partial oxidations isolate aldehydes and ketones without over-oxidation or over-reduction.
        </p>
      </section>

      {/* Interactive Lab 02 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 02
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <FlaskConical className="w-5 h-5 text-amber-400" />
            Named Carbonyl Synthesis Route Selector
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {CARBONYL_PREPS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPrepId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                prepId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {p.name}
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
