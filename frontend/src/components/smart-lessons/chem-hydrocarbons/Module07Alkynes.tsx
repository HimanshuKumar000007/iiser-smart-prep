import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

export const Module07Alkynes: React.FC = () => {
  const [rxnMode, setRxnMode] = useState<'hydration' | 'polymerisation' | 'silver'>('hydration');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          7.1 Alkynes: <InlineMath math="sp" /> Acidic Hydrogen, Kucherov Hydration &amp; Cyclic Trimerisation
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">
              Why Terminal Alkynes Are Weak Acids (pKa ≈ 25)
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Because an <InlineMath math="sp" /> carbon possesses <strong className="text-white">50% s-character</strong>, it pulls C–H bonding electrons strongly toward carbon, stabilising the <InlineMath math={String.raw`\text{RC}\equiv\text{C}:^-`} /> conjugate base enough to react with <InlineMath math={String.raw`\text{NaNH}_2`} /> or metallic <InlineMath math={String.raw`\text{Na}`} /> releasing <InlineMath math={String.raw`\text{H}_2`} /> (distinguishing terminal 1-alkynes from internal alkynes!).
            </p>
          </div>
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">
              Industrial Calcium Carbide Route
            </div>
            <BlockMath math={String.raw`\text{CaC}_2 + 2\text{H}_2\text{O} \longrightarrow \text{Ca(OH)}_2 + \text{HC}\equiv\text{CH}`} />
            <p className="text-[#CBD5E1]">
              Also prepared cleanly by two-step dehydrohalogenation of vicinal dihalides (<InlineMath math={String.raw`\text{alc. KOH}`} /> then strong base <InlineMath math={String.raw`\text{NaNH}_2`} />).
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 07 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 07
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Zap className="w-5 h-5 text-amber-400" />
            Alkyne Reactivity &amp; Distinguishing Test Bench
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'hydration' as const, label: 'Kucherov Hydration (HgSO₄ / H₂SO₄)' },
            { id: 'polymerisation' as const, label: 'Red-Hot Fe Trimerisation (873 K)' },
            { id: 'silver' as const, label: 'Tollens / Ammoniacal Cu₂Cl₂ Test' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setRxnMode(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                rxnMode === t.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          {rxnMode === 'hydration' && (
            <>
              <BlockMath math={String.raw`\text{HC}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{Hg}^{2+},\ \text{H}^+,\ 333\text{ K}} [\text{CH}_2=\text{CH–OH}] \xrightleftharpoons{\text{tautomerism}} \text{CH}_3\text{CHO}`} />
              <p className="text-slate-300">
                Ethyne is the ONLY alkyne yielding an aldehyde (ethanal); all higher terminal alkynes (e.g. propyne) add water by Markovnikov’s rule to give ketones (propanone)!
              </p>
            </>
          )}
          {rxnMode === 'polymerisation' && (
            <>
              <BlockMath math={String.raw`3\,\text{HC}\equiv\text{CH} \xrightarrow{\text{Red-hot Fe tube},\ 873\text{ K}} \text{C}_6\text{H}_6\ (\text{Benzene}); \qquad 3\,\text{CH}_3\text{C}\equiv\text{CH} \longrightarrow \text{Mesitylene}`} />
              <p className="text-slate-300">
                Bridges aliphatic chemistry straight into aromatic ring synthesis in one clean cyclotrimerisation step.
              </p>
            </>
          )}
          {rxnMode === 'silver' && (
            <>
              <BlockMath math={String.raw`\text{R–C}\equiv\text{CH} + [\text{Ag(NH}_3)_2]^+ \longrightarrow \text{R–C}\equiv\text{C}^-\text{Ag}^+\downarrow\ (\text{white})`} />
              <p className="text-slate-300">
                Terminal but-1-yne forms a white silver acetylide precipitate (and red ppt with ammoniacal Cu₂Cl₂), whereas internal but-2-yne gives zero reaction!
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
