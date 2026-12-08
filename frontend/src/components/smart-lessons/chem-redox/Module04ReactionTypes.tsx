import React, { useState } from 'react';
import { Sliders, GitBranch, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { VERIFIED_REDOX_CLASSIFICATIONS } from './chemRedoxEngine';

export const Module04ReactionTypes: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('h2o2_decomp');
  const rxn =
    VERIFIED_REDOX_CLASSIFICATIONS.find((r) => r.id === selectedId) ??
    VERIFIED_REDOX_CLASSIFICATIONS[0];

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <GitBranch className="w-4 h-4" />
          4.1 Six Key Reaction Classes &amp; Redox vs Non-Redox Verification
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1">
            <div className="font-bold text-amber-300">Disproportionation (Same Intermediate State)</div>
            <BlockMath math={String.raw`2\,\text{H}_2\text{O}_2 \longrightarrow 2\,\text{H}_2\text{O} + \text{O}_2 \qquad (\text{O: }-1 \to -2\ \&\ 0)`} />
            <p className="text-slate-300">
              Same initial oxidation state is both oxidized and reduced (also{' '}
              <InlineMath math="\text{Cl}_2 + 2\text{OH}^- \to \text{Cl}^- + \text{ClO}^- + \text{H}_2\text{O}" />).
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1">
            <div className="font-bold text-cyan-300">Comproportionation (Reverse of Disproportionation)</div>
            <BlockMath math={String.raw`\text{Fe}(s) + 2\,\text{Fe}^{3+}(aq) \longrightarrow 3\,\text{Fe}^{2+}(aq) \qquad (0\ \&\ +3 \to +2)`} />
            <p className="text-slate-300">
              Two different oxidation states of the same element converge to a single intermediate oxidation state.
            </p>
          </div>
        </div>
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Always check actual oxidation numbers before classifying: <InlineMath math="\text{CaCO}_3 \to \text{CaO} + \text{CO}_2" />,{' '}
          <InlineMath math="\text{Ag}^+ + \text{Cl}^- \to \text{AgCl}(s)" />, and{' '}
          <InlineMath math="\text{H}^+ + \text{OH}^- \to \text{H}_2\text{O}" /> show{' '}
          <strong className="text-white">zero oxidation-number change</strong> and are strictly non-redox,
          whereas categories can overlap (e.g., <InlineMath math="\text{H}_2\text{O}_2" /> decomposition is both
          decomposition and disproportionation).
        </p>
      </section>

      {/* Lab 04: Redox Reaction Classification Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 04 · Redox Reaction Classification Studio
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Test Overlapping Categories, Disproportionation, Comproportionation &amp; Non-Redox Traps
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {VERIFIED_REDOX_CLASSIFICATIONS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedId(r.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                selectedId === r.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {r.equation}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-base font-mono font-bold text-white">{rxn.equation}</span>
            <div className="flex flex-wrap gap-1.5">
              {rxn.categories.map((cat) => (
                <span
                  key={cat}
                  className={`px-2.5 py-1 rounded-lg font-bold border ${
                    rxn.isRedox
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-200'
                      : 'bg-slate-700/40 border-slate-500/30 text-slate-200'
                  }`}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono">
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-slate-400 uppercase">Oxidized</div>
              <div className="text-amber-300 font-bold mt-0.5">{rxn.oxidizedSpecies}</div>
            </div>
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-slate-400 uppercase">Reduced</div>
              <div className="text-cyan-300 font-bold mt-0.5">{rxn.reducedSpecies}</div>
            </div>
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-slate-400 uppercase">Electrons Transferred</div>
              <div className="text-emerald-300 font-bold mt-0.5">{rxn.electronsTransferred} e⁻</div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Fluorine Cannot Disproportionate:</strong> Because{' '}
          <InlineMath math="\text{F}_2" /> (<InlineMath math="0" />) can only drop to <InlineMath math="-1" />{' '}
          (it exhibits no positive oxidation states), fluorine never undergoes disproportionation!
        </p>
      </div>
    </div>
  );
};
