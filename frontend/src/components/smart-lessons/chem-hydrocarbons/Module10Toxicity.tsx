import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle } from 'lucide-react';
import { InlineMath } from './MathView';

interface PahEntry {
  id: string;
  name: string;
  rings: string;
  mechanism: string;
  exposureSource: string;
}

const PAH_DB: PahEntry[] = [
  {
    id: 'benzene',
    name: 'Benzene (C₆H₆)',
    rings: 'Single 6-membered aromatic ring',
    mechanism: 'Hepatic cytochrome P450 metabolism forms benzene oxide & hydroquinone/benzoquinone metabolites damaging bone marrow stem cells (aplastic anaemia & leukaemia).',
    exposureSource: 'Industrial solvent fumes, petrol vapour, tobacco smoke.',
  },
  {
    id: 'bap',
    name: 'Benzo[a]pyrene',
    rings: '5 fused aromatic rings (Potent PAH carcinogen)',
    mechanism: 'CYP450 + epoxide hydrolase convert it to (+)-anti-benzo[a]pyrene-7,8-dihydrodiol-9,10-epoxide (BPDE), which covalently alkylates guanine DNA bases and causes G→T transversion mutations!',
    exposureSource: 'Incomplete combustion of tobacco, coal tar, wood smoke, charred grilled meat, and diesel exhaust.',
  },
  {
    id: 'dba',
    name: '1,2,5,6-Dibenzanthracene & 3-Methylcholanthrene',
    rings: '5 fused / methylated PAH frames',
    mechanism: 'High hydrophobicity promotes cellular uptake and bay-region epoxide formation that intercalates into DNA helices and triggers carcinogenesis.',
    exposureSource: 'Coal-tar pitch, soot, unburnt fossil fuel particulates.',
  },
];

export const Module10Toxicity: React.FC = () => {
  const [pahId, setPahId] = useState<string>('bap');
  const active = PAH_DB.find((p) => p.id === pahId) || PAH_DB[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          10.1 Carcinogenicity &amp; Toxicity of Benzene and Polynuclear Hydrocarbons (PAHs)
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Fused multi-ring aromatic hydrocarbons containing two or more fused benzene rings—known as <strong className="text-amber-300">polynuclear aromatic hydrocarbons (PAHs)</strong>—arise whenever carbon-rich organic matter (tobacco, petroleum, coal, wood) undergoes <strong className="text-white">incomplete combustion</strong>. Although PAHs themselves are chemically inert, human liver enzymes bioactivate them into reactive <strong className="text-rose-300">diol-epoxides</strong> that bind covalently to cellular DNA and initiate malignant mutations.
        </p>

        <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.05] p-3.5 flex items-start gap-2.5 text-xs text-slate-300">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">Laboratory Safety Note:</strong> Because chronic inhalation of benzene (<InlineMath math={String.raw`\text{C}_6\text{H}_6`} />) damages bone marrow and is carcinogenic, modern teaching and industrial labs substitute <strong className="text-emerald-300">toluene</strong> or <strong className="text-emerald-300">cyclohexane</strong> whenever feasible (toluene oxidises cleanly to excretable benzoic/hippuric acid via its <InlineMath math={String.raw`-\text{CH}_3`} /> side chain!).
          </span>
        </div>
      </section>

      {/* Interactive Lab 10 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 10
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            PAH Structure &amp; Metabolic Bioactivation Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {PAH_DB.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPahId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                pahId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-base font-bold text-rose-300">{active.name}</span>
            <span className="font-mono text-cyan-300">{active.rings}</span>
          </div>
          <p className="text-white leading-relaxed">
            <strong>Biochemical Damage Pathway:</strong> {active.mechanism}
          </p>
          <p className="text-slate-400">
            <strong>Common Environmental Sources:</strong> {active.exposureSource}
          </p>
        </div>
      </section>
    </div>
  );
};
