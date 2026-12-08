import React, { useState } from 'react';
import { Flame, Calculator } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import { computeHalogenationProductDistribution } from './chemHydrocarbonsEngine';
import { InlineMath } from './MathView';

export const Module03AlkanesReactions: React.FC = () => {
  const [halogen, setHalogen] = useState<'Cl2' | 'Br2'>('Br2');
  const [n1, setN1] = useState<number>(9);
  const [n2, setN2] = useState<number>(0);
  const [n3, setN3] = useState<number>(1);

  const dist = computeHalogenationProductDistribution({
    nPrimaryH: n1,
    nSecondaryH: n2,
    nTertiaryH: n3,
    halogen,
  });

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          3.1 Free-Radical Halogenation Selectivity, Isomerisation, Aromatisation &amp; Pyrolysis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">
              Halogen Reactivity vs Regioselectivity
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Reactivity order: <InlineMath math={String.raw`\text{F}_2 \gg \text{Cl}_2 > \text{Br}_2 > \text{I}_2`} /> (<InlineMath math={String.raw`\text{F}_2`} /> is explosive; <InlineMath math={String.raw`\text{I}_2`} /> is reversible unless <InlineMath math={String.raw`\text{HIO}_3`} /> removes <InlineMath math={String.raw`\text{HI}`} />). By the <strong className="text-white">Hammond postulate</strong>, endothermic <InlineMath math={String.raw`\text{Br}\bullet`} /> abstraction has a late transition state strongly preferring <InlineMath math={String.raw`3^\circ > 2^\circ > 1^\circ`} /> radicals (<InlineMath math={String.raw`1600 : 82 : 1`} />), whereas exothermic <InlineMath math={String.raw`\text{Cl}\bullet`} /> is much less selective (<InlineMath math={String.raw`5.0 : 3.8 : 1`} />)!
            </p>
          </div>
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">
              Industrial C–H &amp; C–C Conversions
            </div>
            <ul className="text-[#CBD5E1] space-y-1 list-disc pl-4">
              <li><strong className="text-white">Isomerisation:</strong> <InlineMath math={String.raw`\text{Anhyd. AlCl}_3/\text{HCl}`} /> converts straight chains to branched high-octane alkanes.</li>
              <li><strong className="text-white">Aromatisation (Reforming):</strong> <InlineMath math={String.raw`\text{n-Hexane} \xrightarrow{\text{Cr}_2\text{O}_3/\text{Al}_2\text{O}_3,\ 773\text{ K}} \text{Benzene} + 4\text{H}_2`} />.</li>
              <li><strong className="text-white">Pyrolysis (Cracking):</strong> Thermal C–C cleavage splits heavy alkanes into lower alkanes + alkenes + <InlineMath math={String.raw`\text{H}_2`} />.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Lab 03 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory 03
            </span>
            <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
              <Flame className="w-5 h-5 text-amber-400" />
              Monohalogenation Regioselectivity Calculator
            </h3>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-[#050814] border border-white/10">
            {(['Cl2', 'Br2'] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHalogen(h)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                  halogen === h ? 'bg-amber-500 text-black' : 'text-slate-300'
                }`}
              >
                {h === 'Cl2' ? 'Cl₂ / hν (1 : 3.8 : 5)' : 'Br₂ / hν (1 : 82 : 1600)'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs">
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 block">Primary (1°) H count</span>
            <input type="number" min={0} max={24} value={n1} onChange={(e) => setN1(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
          </label>
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 block">Secondary (2°) H count</span>
            <input type="number" min={0} max={24} value={n2} onChange={(e) => setN2(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
          </label>
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 block">Tertiary (3°) H count</span>
            <input type="number" min={0} max={10} value={n3} onChange={(e) => setN3(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <span className="text-slate-400 font-mono">1° Product %</span>
            <div className="text-lg font-bold font-mono text-white mt-0.5">{dist.pctPrimary.toFixed(1)}%</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <span className="text-slate-400 font-mono">2° Product %</span>
            <div className="text-lg font-bold font-mono text-cyan-300 mt-0.5">{dist.pctSecondary.toFixed(1)}%</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <span className="text-slate-400 font-mono">3° Product %</span>
            <div className="text-lg font-bold font-mono text-emerald-300 mt-0.5">{dist.pctTertiary.toFixed(1)}%</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-amber-500/30 p-3.5 flex flex-col justify-center">
            <span className="text-amber-300 font-mono flex items-center gap-1">
              <Calculator className="w-3.5 h-3.5" /> Major Product
            </span>
            <div className="font-bold text-white mt-0.5">{dist.majorProduct}</div>
          </div>
        </div>
      </section>

      {/* Worked Example #1 (1 of 3 in Chapter 14) */}
      <SolvedExampleCard
        title="Worked Example 1: Predicting Major Monohalogenation Product of Isobutane"
        principle="Statistical Count × Relative Radical Selectivity"
        problem="Compare the monochlorination vs monobromination product percentages of 2-methylpropane ((CH₃)₃CH, 9 primary H and 1 tertiary H), given relative rates 1° : 3° = 1 : 5.0 (Cl₂) and 1 : 1600 (Br₂)."
        steps={[
          {
            label: 'Chlorination Statistical Weight',
            content: String.raw`W_{1^\circ} = 9 \times 1 = 9, \quad W_{3^\circ} = 1 \times 5.0 = 5.0 \implies \%\,1^\circ\text{-Cl} = \frac{9}{14} \times 100 = 64.3\%\ (\text{major!})`,
          },
          {
            label: 'Bromination Statistical Weight',
            content: String.raw`W_{1^\circ} = 9 \times 1 = 9, \quad W_{3^\circ} = 1 \times 1600 = 1600 \implies \%\,3^\circ\text{-Br} = \frac{1600}{1609} \times 100 = 99.4\%\ (\text{major!})`,
          },
        ]}
        answer="Cl₂ gives 1-chloro-2-methylpropane (64%) as major product; Br₂ gives 2-bromo-2-methylpropane (99.4%) almost exclusively."
        insight="In chlorination of isobutane, having 9 primary hydrogens outweighs the modest 5× preference for 3°, whereas bromine’s 1600× selectivity overwhelmingly isolates the 3° radical!"
      />
    </div>
  );
};
