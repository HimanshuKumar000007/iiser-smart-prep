import React, { useState } from 'react';
import { Scissors, Zap } from 'lucide-react';
import { InlineMath } from './MathView';

type IntermediateType = 'carbocation' | 'carbanion' | 'radical';

const INTERMEDIATE_INFO: Record<
  IntermediateType,
  {
    title: string;
    fissionType: string;
    hybridisation: string;
    valenceElectrons: string;
    stabilityOrder: string;
    reagentRole: string;
  }
> = {
  carbocation: {
    title: 'Carbocation (R₃C⁺)',
    fissionType: 'Heterolytic cleavage (leaving group takes bonding e⁻ pair)',
    hybridisation: 'sp² (Trigonal planar, empty unhybridised p orbital)',
    valenceElectrons: '6 valence electrons (electron-deficient sextet)',
    stabilityOrder: 'Benzyl ≈ Allyl > 3° > 2° > 1° > CH₃⁺ (stabilised by +I, +R, hyperconjugation)',
    reagentRole: 'Strong Lewis acid / Electrophile (E⁺)',
  },
  carbanion: {
    title: 'Carbanion (R₃C⁻)',
    fissionType: 'Heterolytic cleavage (carbon retains bonding e⁻ pair)',
    hybridisation: 'sp³ (Trigonal pyramidal, lone pair in sp³ orbital; unless resonance-planar)',
    valenceElectrons: '8 valence electrons (electron-rich octet with negative charge)',
    stabilityOrder: 'CH₃⁻ > 1° > 2° > 3° (destabilised by +I; stabilised by −I / −R groups)',
    reagentRole: 'Strong Brønsted base / Nucleophile (Nu:⁻)',
  },
  radical: {
    title: 'Carbon Free Radical (R₃C•)',
    fissionType: 'Homolytic cleavage (light hν, heat Δ, or peroxides; 1e⁻ to each fragment)',
    hybridisation: 'sp² planar (rapidly inverting shallow pyramid with unpaired e⁻ in p)',
    valenceElectrons: '7 valence electrons (neutral, paramagnetic)',
    stabilityOrder: 'Allyl ≈ Benzyl > 3° > 2° > 1° > CH₃•',
    reagentRole: 'Neutral highly reactive chain-propagating species',
  },
};

export const Module06BondFissionIntermediates: React.FC = () => {
  const [selected, setSelected] = useState<IntermediateType>('carbocation');
  const info = INTERMEDIATE_INFO[selected];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          6.1 Homolytic vs Heterolytic Bond Cleavage &amp; Electrophiles / Nucleophiles
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">
              Electrophiles (E⁺ / Electron Lovers)
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Electron-deficient species seeking an electron pair (Lewis acids): carbocations (<InlineMath math={String.raw`\text{CH}_3^+`} />), <InlineMath math={String.raw`\text{NO}_2^+`} />, neutral incomplete-octet <InlineMath math={String.raw`\text{BF}_3, \text{AlCl}_3`} />, <InlineMath math={String.raw`\text{SO}_3`} />, and polarized <InlineMath math={String.raw`\delta^+`} /> carbonyl carbon.
            </p>
          </div>

          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">
              Nucleophiles (Nu:⁻ / Nucleus Lovers)
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Electron-rich donors supplying a lone pair or <InlineMath math={String.raw`\pi`} /> bond (Lewis bases):{' '}
              <InlineMath math={String.raw`\text{OH}^-, \text{CN}^-, \text{RO}^-`} />, neutral <InlineMath math={String.raw`\text{NH}_3, \text{H}_2\text{O}, \text{RNH}_2`} />, and alkene <InlineMath math={String.raw`\pi`} /> clouds.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 06 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 06
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Scissors className="w-5 h-5 text-amber-400" />
            Reactive Intermediate &amp; Bond Cleavage Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['carbocation', 'carbanion', 'radical'] as IntermediateType[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelected(key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                selected === key ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {INTERMEDIATE_INFO[key].title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 font-mono">Cleavage Pathway</span>
            <div className="text-white font-medium">{info.fissionType}</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 font-mono">Hybridisation &amp; Geometry</span>
            <div className="text-cyan-300 font-medium">{info.hybridisation}</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 font-mono">Valence Count &amp; Reagent Class</span>
            <div className="text-slate-200">{info.valenceElectrons} · {info.reagentRole}</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-emerald-500/30 p-3.5 space-y-1">
            <span className="text-emerald-300 font-mono flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> Thermodynamic Stability Ranking
            </span>
            <div className="text-white font-semibold">{info.stabilityOrder}</div>
          </div>
        </div>
      </section>
    </div>
  );
};
