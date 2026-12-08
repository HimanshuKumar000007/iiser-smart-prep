import React, { useState } from 'react';
import { BookMarked, AlertTriangle } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  IUPAC_PRIORITY_TABLE,
  resolvePolyfunctionalNameParts,
} from './chemOrgBasicsEngine';

export const Module04IupacNomenclature: React.FC = () => {
  const [group1Priority, setGroup1Priority] = useState<number>(1);
  const [group2Priority, setGroup2Priority] = useState<number>(8);

  const resolved = resolvePolyfunctionalNameParts(group1Priority, group2Priority);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          4.1 Systematic IUPAC Rules &amp; Polyfunctional Priority Table
        </h3>
        <ol className="text-[14px] text-[#D8E1F0] space-y-1.5 list-decimal pl-5">
          <li>
            <strong className="text-white">Principal Functional Group:</strong> Highest-ranking group from the priority table supplies the <em>secondary suffix</em>; all lower-ranked groups become alphabetical <em>prefixes</em>.
          </li>
          <li>
            <strong className="text-white">Longest Principal Chain:</strong> Must contain the principal functional group first, then maximum multiple bonds, then longest carbon length.
          </li>
          <li>
            <strong className="text-white">Lowest Set of Locants:</strong> Number so principal functional group receives the lowest possible number; tie-break by double/triple bonds, then lowest substituent locant set at the first point of difference, and finally alphabetical order.
          </li>
        </ol>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs border-collapse bg-[#050916]">
            <thead className="bg-[#0B1124] text-amber-300 font-mono uppercase">
              <tr>
                <th className="p-2.5">Rank</th>
                <th className="p-2.5">Functional Group</th>
                <th className="p-2.5">Formula</th>
                <th className="p-2.5">Principal Suffix</th>
                <th className="p-2.5">Prefix (Subordinate)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {IUPAC_PRIORITY_TABLE.map((g) => (
                <tr key={g.priority}>
                  <td className="p-2 font-mono text-cyan-300">#{g.priority}</td>
                  <td className="p-2 font-semibold text-white">{g.groupName}</td>
                  <td className="p-2 font-mono text-amber-300">{g.formula}</td>
                  <td className="p-2 font-mono text-emerald-300">{g.suffix}</td>
                  <td className="p-2 font-mono">{g.prefix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.05] p-3 flex items-start gap-2.5 text-xs text-slate-300">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">Alphabetical Traps:</strong> Ignore multiplicative prefixes (<em>di-</em>, <em>tri-</em>, <em>tetra-</em>) when alphabetizing substituents (ethyl comes before dimethyl), whereas <em>iso-</em> and <em>neo-</em> are part of the alkyl name (isopropyl vs methyl)!
          </span>
        </div>
      </section>

      {/* Interactive Lab 04 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 04
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <BookMarked className="w-5 h-5 text-amber-400" />
            Polyfunctional IUPAC Suffix–Prefix Priority Resolver
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-cyan-300 font-mono uppercase block">Functional Group A</span>
            <select
              value={group1Priority}
              onChange={(e) => setGroup1Priority(parseInt(e.target.value, 10))}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 text-white"
            >
              {IUPAC_PRIORITY_TABLE.map((g) => (
                <option key={g.priority} value={g.priority}>
                  #{g.priority} {g.groupName} ({g.formula})
                </option>
              ))}
            </select>
          </label>

          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-amber-300 font-mono uppercase block">Functional Group B</span>
            <select
              value={group2Priority}
              onChange={(e) => setGroup2Priority(parseInt(e.target.value, 10))}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 text-white"
            >
              {IUPAC_PRIORITY_TABLE.map((g) => (
                <option key={g.priority} value={g.priority}>
                  #{g.priority} {g.groupName} ({g.formula})
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-emerald-500/30 p-4">
            <span className="text-emerald-300 font-mono">Principal Group → Suffix</span>
            <div className="text-lg font-bold font-mono text-white mt-1">{resolved.principalSuffix}</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-amber-500/30 p-4">
            <span className="text-amber-300 font-mono">Subordinate Group → Prefix</span>
            <div className="text-lg font-bold font-mono text-white mt-1">{resolved.secondaryPrefix}</div>
          </div>
        </div>
      </section>

      {/* Worked Example #1 (1 of 4 max in Chapter 13) */}
      <SolvedExampleCard
        title="Worked Example 1: Polyfunctional IUPAC Naming Step-by-Step"
        principle="Principal Functional Group Priority & Lowest Locants"
        problem="Write the IUPAC name of HO–CH₂–CH₂–CO–CH(CH₃)–COOH."
        steps={[
          {
            label: 'Rank the Functional Groups',
            content: String.raw`\text{Groups present: } -\text{COOH (Rank 1)}, \quad >\text{C=O (Rank 8)}, \quad -\text{OH (Rank 9)}. \text{ Therefore } -\text{COOH is principal (-oic acid).}`,
          },
          {
            label: 'Number Longest Carbon Chain Containing –COOH Carbon as C-1',
            content: String.raw`\text{C1(COOH)–C2(CH(CH}_3\text{))–C3(CO)–C4(CH}_2\text{)–C5(CH}_2\text{OH)} \implies \text{pentanoic acid parent.}`,
          },
          {
            label: 'Assemble Prefixes Alphabetically (hydroxy, methyl, oxo)',
            content: String.raw`\text{Locants: 5-hydroxy, 2-methyl, 3-oxo} \implies \text{h before m before o.}`,
          },
        ]}
        answer="5-Hydroxy-2-methyl-3-oxopentanoic acid"
        insight="Never start numbering from the hydroxy end; the terminal carboxylic acid carbon automatically receives locant 1 and sets the parent suffix."
      />
    </div>
  );
};
