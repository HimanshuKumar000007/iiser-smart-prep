import React, { useState } from 'react';
import { Gauge } from 'lucide-react';
import { InlineMath } from './MathView';

const SUBSTRATES = [
  { id: 'hcho', name: 'Methanal (HCHO)', rank: '#1 (Fastest)', sterics: 'Zero alkyl groups (tiny H, H)', electronics: 'Maximum δ+ carbonyl carbon' },
  { id: 'ch3cho', name: 'Ethanal (CH₃CHO)', rank: '#2', sterics: 'One CH₃ vs tiny H (open approach)', electronics: 'Moderate δ+ (one +I methyl)' },
  { id: 'acetone', name: 'Propanone (CH₃COCH₃)', rank: '#3', sterics: 'Two CH₃ groups crowd 109.5° tetrahedral adduct', electronics: 'Two +I groups quench δ+ on carbonyl C' },
  { id: 'benzaldehyde', name: 'Benzaldehyde (C₆H₅CHO)', rank: '#3–4 (Slower than ethanal)', sterics: 'Planar phenyl + H', electronics: '+R phenyl π-conjugation delocalises δ+ away from C=O carbon!' },
];

export const Module03CarbonylPropsReactivity: React.FC = () => {
  const [subId, setSubId] = useState<string>('hcho');
  const active = SUBSTRATES.find((s) => s.id === subId) || SUBSTRATES[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          3.1 Boiling Points &amp; Why Aldehydes Beat Ketones in Nucleophilic Addition
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">Boiling Point Order (Similar Molar Mass ~58–60)</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Propan-1-ol (<InlineMath math={String.raw`370\ \text{K}`} />, intermolecular H-bond) &gt; Propanone (<InlineMath math={String.raw`329\ \text{K}`} />) &gt; Propanal (<InlineMath math={String.raw`322\ \text{K}`} />, strong C=O dipole) &gt; Methoxyethane (<InlineMath math={String.raw`281\ \text{K}`} />) &gt; Butane (<InlineMath math={String.raw`273\ \text{K}`} />). Lower aldehydes/ketones dissolve in water via <InlineMath math={String.raw`\text{C=O}\cdots\text{H–O}`} /> H-bond acceptance.
            </p>
          </div>
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">Two-Fold Reactivity Advantage of Aldehydes</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              (1) <strong className="text-white">Steric:</strong> Nucleophilic Burgi–Dunitz ~107° attack hits 1° aldehyde cleanly, whereas two ketone R-groups crowd the tetrahedral alkoxide transition state. (2) <strong className="text-white">Electronic:</strong> Two <InlineMath math="+I" /> alkyl groups reduce electrophilic <InlineMath math={String.raw`\delta^+`} /> charge on ketone C=O far more than one.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 03 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 03
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Gauge className="w-5 h-5 text-amber-400" />
            Nucleophilic Addition Reactivity Comparator
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {SUBSTRATES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSubId(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                subId === s.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-amber-500/30 p-3.5">
            <span className="text-amber-300 font-mono">Reactivity Rank</span>
            <div className="text-lg font-bold text-white mt-0.5">{active.rank}</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <span className="text-cyan-300 font-mono">Steric Access</span>
            <div className="text-slate-200 mt-0.5">{active.sterics}</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <span className="text-emerald-300 font-mono">Electronic Electrophilicity</span>
            <div className="text-slate-200 mt-0.5">{active.electronics}</div>
          </div>
        </div>
      </section>
    </div>
  );
};
