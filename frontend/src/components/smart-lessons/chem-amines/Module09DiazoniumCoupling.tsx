import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

interface CouplingPartner {
  id: string;
  label: string;
  optimalPH: string;
  productName: string;
  dyeColor: string;
  colorClass: string;
  equation: string;
  whyThisPH: string;
}

const COUPLING_PARTNERS: CouplingPartner[] = [
  {
    id: 'phenol',
    label: 'Phenol (C₆H₅OH)',
    optimalPH: 'Mildly Alkaline (pH 9–10, NaOH)',
    productName: 'p-Hydroxyazobenzene',
    dyeColor: 'Orange Dye',
    colorClass: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    equation: String.raw`\text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^- + \text{C}_6\text{H}_5\text{OH} \xrightarrow{\text{OH}^-\ (\text{pH 9--10})} p\text{-HO–C}_6\text{H}_4\text{–N}=\text{N–C}_6\text{H}_5 + \text{Cl}^- + \text{H}_2\text{O}`,
    whyThisPH: 'At pH 9–10, phenol converts to strongly activating phenoxide (C₆H₅O⁻). Too high pH (>11) destroys ArN₂⁺ as diazohydroxide/diazotate!',
  },
  {
    id: 'aniline',
    label: 'Aniline (C₆H₅NH₂)',
    optimalPH: 'Mildly Acidic (pH 4–5)',
    productName: 'p-Aminoazobenzene',
    dyeColor: 'Yellow Dye',
    colorClass: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
    equation: String.raw`\text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^- + \text{C}_6\text{H}_5\text{NH}_2 \xrightarrow{\text{H}^+\ (\text{pH 4--5})} p\text{-H}_2\text{N–C}_6\text{H}_4\text{–N}=\text{N–C}_6\text{H}_5 + \text{HCl}`,
    whyThisPH: 'pH 4–5 keeps enough free unprotonated aniline (strong activator) available while preventing over-acidification to meta-directing anilinium (ArNH₃⁺)!',
  },
];

export const Module09DiazoniumCoupling: React.FC = () => {
  const [partnerId, setPartnerId] = useState<string>('phenol');
  const current =
    COUPLING_PARTNERS.find((p) => p.id === partnerId) || COUPLING_PARTNERS[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Electrophilic Substitution Retaining <InlineMath math={String.raw`\text{–N}=\text{N–}`} /> (Azo Dyes)
        </h3>
        <p>
          In azo coupling, the diazonium cation (<InlineMath math={String.raw`\text{Ar–N}\equiv\text{N}^+`} />) acts as a <strong>weak electrophile</strong> that retains its nitrogen bridge (<InlineMath math={String.raw`\text{–N}=\text{N–}`} />) and attacks only strongly activated benzene rings (phenols and aromatic amines) exclusively at the less-hindered <strong>para</strong> position (or <em>ortho</em> if <em>para</em> is blocked). The extended conjugated{' '}
          <InlineMath math={String.raw`\pi`} />-system spanning both rings across the <InlineMath math={String.raw`\text{–N}=\text{N–}`} /> chromophore shifts absorption into the visible spectrum, producing vivid azo dyes!
        </p>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 09
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Azo Coupling pH Window &amp; Dye Color Lab
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {COUPLING_PARTNERS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPartnerId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                partnerId === p.id
                  ? 'bg-cyan-500 text-black font-bold border-cyan-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2.5 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-cyan-300">Optimal Window: {current.optimalPH}</span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${current.colorClass}`}>
              {current.productName} ({current.dyeColor})
            </span>
          </div>
          <BlockMath math={current.equation} />
          <p className="text-xs text-slate-400">{current.whyThisPH}</p>
        </div>
      </section>
    </div>
  );
};
