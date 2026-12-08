import React, { useState } from 'react';
import { FlaskConical, AlertTriangle } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import { OZONOLYSIS_PRESETS } from './chemHydrocarbonsEngine';
import { BlockMath, InlineMath } from './MathView';

export const Module06AlkenesReactions: React.FC = () => {
  const [hxChoice, setHxChoice] = useState<'HBr_dark' | 'HBr_peroxide' | 'HCl_peroxide'>('HBr_dark');
  const [ozId, setOzId] = useState<string>('2_methylpropene');

  const oz = OZONOLYSIS_PRESETS.find((o) => o.id === ozId) || OZONOLYSIS_PRESETS[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          6.1 Markovnikov vs Peroxide (Kharasch) Effect, Baeyer’s Reagent &amp; Ozonolysis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">
              Ionic Markovnikov vs Radical Peroxide Mechanism
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              In ionic <InlineMath math={String.raw`\text{HX}`} /> addition to propene, <InlineMath math={String.raw`\text{H}^+`} /> attaches to <InlineMath math={String.raw`\text{CH}_2`} /> first to generate the <strong className="text-white">more stable 2° carbocation</strong>. With benzoyl peroxide, <InlineMath math={String.raw`\text{Br}\bullet`} /> adds to <InlineMath math={String.raw`\text{CH}_2`} /> first to form the <strong className="text-white">more stable 2° carbon radical</strong>—yielding anti-Markovnikov 1-bromopropane!
            </p>
          </div>
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">
              Unsaturation Tests &amp; Oxidative Cleavage
            </div>
            <ul className="text-[#CBD5E1] space-y-1 list-disc pl-4">
              <li><strong className="text-white">Br₂ / CCl₄:</strong> reddish-brown decolourises (anti trans-dibromide).</li>
              <li><strong className="text-white">Baeyer’s Reagent:</strong> cold dilute <InlineMath math={String.raw`\text{KMnO}_4`} /> discharges purple → brown <InlineMath math={String.raw`\text{MnO}_2`} />, giving <em>syn</em> vicinal diols.</li>
              <li><strong className="text-white">Acidic/Hot KMnO₄:</strong> cleaves alkenes all the way to ketones / carboxylic acids / <InlineMath math={String.raw`\text{CO}_2`} />.</li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.05] p-3 flex items-start gap-2.5 text-xs text-slate-300">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">Why Only HBr Shows the Peroxide Effect:</strong> In HCl/HI free-radical chains, one propagation step is strongly <strong className="text-rose-300">endothermic</strong> (slow C–Cl bond breaking for HCl; slow I• radical addition to C=C for HI), whereas BOTH propagation steps of HBr are exothermic!
          </span>
        </div>
      </section>

      {/* Interactive Lab 06 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 06
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <FlaskConical className="w-5 h-5 text-amber-400" />
            Alkene Addition Regioselectivity &amp; Reductive Ozonolysis Simulator
          </h3>
        </div>

        {/* HX selector on Propene */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-cyan-300 font-bold">
            A. Propene (CH₃–CH=CH₂) + HX Reagent Outcome
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'HBr_dark' as const, label: 'HBr (No Peroxide)' },
              { id: 'HBr_peroxide' as const, label: 'HBr + (C₆H₅COO)₂' },
              { id: 'HCl_peroxide' as const, label: 'HCl + Peroxide (Trap!)' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setHxChoice(b.id)}
                className={`px-3 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  hxChoice === b.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
          <div className="rounded-lg bg-[#040711] p-3 border border-white/10 font-mono text-sm">
            {hxChoice === 'HBr_dark' && (
              <span className="text-emerald-300">2-Bromopropane (Markovnikov via 2° carbocation)</span>
            )}
            {hxChoice === 'HBr_peroxide' && (
              <span className="text-amber-300">1-Bromopropane (Anti-Markovnikov via 2° carbon radical)</span>
            )}
            {hxChoice === 'HCl_peroxide' && (
              <span className="text-rose-300">2-Chloropropane STILL dominates! (HCl ignores peroxide — ionic Markovnikov wins)</span>
            )}
          </div>
        </div>

        {/* Ozonolysis Cleaver */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-emerald-300 font-bold">
            B. Reductive Ozonolysis (1. O₃, CH₂Cl₂ / 2. Zn, H₂O) Cleaver
          </div>
          <div className="flex flex-wrap gap-2">
            {OZONOLYSIS_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setOzId(p.id)}
                className={`px-3 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  ozId === p.id ? 'bg-emerald-500 text-black border-emerald-400 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {p.alkeneName.split(' (')[0]}
              </button>
            ))}
          </div>
          <div className="rounded-lg bg-[#040711] p-3 border border-white/10 space-y-1">
            <div className="text-slate-400 font-mono">Substrate: {oz.alkeneStructure}</div>
            <div className="font-mono font-bold text-amber-300 text-sm">Carbonyl Fragments: {oz.products}</div>
          </div>
        </div>
      </section>

      {/* Worked Example #2 (2 of 3 in Chapter 14) */}
      <SolvedExampleCard
        title="Worked Example 2: Reconstructing an Unknown Alkene from Ozonolysis Products"
        principle="Reverse Reductive Ozonolysis Coupling (C=O + O=C → C=C)"
        problem="An alkene C₆H₁₂ on reductive ozonolysis yields propanal (CH₃CH₂CHO) and propanone ((CH₃)₂C=O) in equimolar ratio. Identify the alkene."
        steps={[
          {
            label: 'Align the Two Carbonyl Oxygen Atoms',
            content: String.raw`\text{CH}_3\text{CH}_2\text{CH=O} \quad + \quad \text{O=C}(\text{CH}_3)_2`,
          },
          {
            label: 'Remove Both Oxygen Atoms & Join Carbonyl Carbons with C=C',
            content: String.raw`\text{CH}_3\text{CH}_2\text{CH=C}(\text{CH}_3)_2 \implies \text{2-Methylpent-2-ene}`,
          },
        ]}
        answer="2-Methylpent-2-ene"
        insight="Working ozonolysis backward simply deletes the two =O caps and fuses the =C endpoints cleanly into one double bond!"
      />
    </div>
  );
};
