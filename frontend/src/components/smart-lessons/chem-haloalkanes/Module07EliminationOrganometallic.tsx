import React, { useState } from 'react';
import { Flame, AlertTriangle } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

export const Module07EliminationOrganometallic: React.FC = () => {
  const [baseMode, setBaseMode] = useState<'zaitsev' | 'hofmann' | 'grignard'>('zaitsev');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          7.1 Dehydrohalogenation (<InlineMath math={String.raw`\beta`} />-Elimination), Grignard Reagents &amp; Wurtz–Fittig Couplings
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Heating a haloalkane bearing a <InlineMath math={String.raw`\beta`} />-hydrogen with alcoholic potassium hydroxide removes HX across adjacent carbons to form an alkene. Reaction with magnesium metal in <strong className="text-amber-300">strictly dry ether</strong> generates Victor Grignard’s extraordinarily versatile <InlineMath math={String.raw`\text{R}^{\delta-}\text{–Mg}^{\delta+}\text{–X}`} /> nucleophile/base.
        </p>

        <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.05] p-3.5 flex items-start gap-2.5 text-xs text-slate-300">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">Why Grignard Prep Demands Strictly Anhydrous Conditions:</strong> The polar C–Mg bond makes the alkyl group strongly carbanionic and basic; even traces of moisture, alcohols, or amines protonate it instantly via <InlineMath math={String.raw`\text{RMgX} + \text{H}_2\text{O} \to \text{R–H} + \text{Mg(OH)X}`} />!
          </span>
        </div>
      </section>

      {/* Interactive Lab 07 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 07
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Flame className="w-5 h-5 text-amber-400" />
            Elimination Regioselectivity &amp; Organometallic Switcher
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'zaitsev' as const, label: 'Zaitsev Elimination (alc. KOH / Δ)' },
            { id: 'hofmann' as const, label: 'Hofmann Bulky Base (t-BuO⁻ K⁺)' },
            { id: 'grignard' as const, label: 'Grignard & Wurtz–Fittig Couplings' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBaseMode(b.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                baseMode === b.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          {baseMode === 'zaitsev' && (
            <>
              <BlockMath math={String.raw`\text{CH}_3\text{CH}_2\text{CH(Br)CH}_3 \xrightarrow{\text{alc. KOH},\ \Delta} \underbrace{\text{CH}_3\text{CH=CHCH}_3\ (81\%)}_{\text{But-2-ene (more substituted)}} + \text{CH}_3\text{CH}_2\text{CH=CH}_2\ (19\%)`} />
              <p className="text-slate-300">Small unhindered base (OH⁻/EtO⁻) abstracts an internal β-H to give the hyperconjugatively stabilised internal Zaitsev alkene.</p>
            </>
          )}
          {baseMode === 'hofmann' && (
            <>
              <BlockMath math={String.raw`\text{CH}_3\text{CH}_2\text{CH(Br)CH}_3 \xrightarrow{\text{(CH}_3)_3\text{CO}^-\text{K}^+} \text{CH}_3\text{CH}_2\text{CH=CH}_2\ (\text{But-1-ene major})`} />
              <p className="text-slate-300">A bulky base cannot easily reach hindered internal β-protons, abstracting the exposed terminal β-H instead (Hofmann least-substituted alkene).</p>
            </>
          )}
          {baseMode === 'grignard' && (
            <>
              <BlockMath math={String.raw`\text{R–Br} + \text{Mg} \xrightarrow{\text{dry ether}} \text{R–Mg–Br}; \qquad \text{Ar–X} + \text{R–X} + 2\text{Na} \xrightarrow{\text{ether}} \text{Ar–R}\ (\text{Wurtz–Fittig})`} />
              <p className="text-slate-300">Replacing Ar–X + R–X with 2 Ar–X + 2 Na gives diphenyl (Fittig reaction).</p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
