import React from 'react';
import { Clock, KeyRound, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ValencyOxidationStateLab } from './ValencyOxidationStateLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module10DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <KeyRound className="w-3.5 h-3.5" />
            Module 10 • Valency &amp; Oxidation States
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Chemical Combining Capacity — Valency, Valence Electrons and Oxidation States
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Periodic periodicity reaches its most direct chemical expression in combining capacity: how many bonds or formal electrons an element exchanges across hydrides, halides, and oxides.
        </p>
      </div>

      {/* Section 01: Valence Electrons vs Valency vs Oxidation State */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Valence Electrons, Unsigned Valency &amp; Signed Oxidation States
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Distinguish three frequently confused quantities carefully: <strong className="text-white">valence electrons</strong> (outermost <InlineMath math="ns, np" /> electrons in main groups, plus active <InlineMath math="(n-1)d" /> electrons in transition metals), <strong className="text-white">valency</strong> (an unsigned combining capacity relative to H/O in a given chemical context, not an immutable constant), and <strong className="text-white">oxidation state</strong> (a <em>signed</em> formal bookkeeping charge assigned by giving shared electrons to the more electronegative partner, which is distinct from true physical atomic charge!).
          </p>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050914]">
            <table className="w-full text-center text-xs sm:text-sm font-mono">
              <thead className="bg-white/5 text-cyan-300 border-b border-white/10">
                <tr>
                  <th className="p-2.5">Main Group</th>
                  <th className="p-2.5">1</th><th className="p-2.5">2</th><th className="p-2.5">13</th><th className="p-2.5">14</th>
                  <th className="p-2.5">15</th><th className="p-2.5">16</th><th className="p-2.5">17</th><th className="p-2.5">18</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                <tr>
                  <td className="p-2 text-left font-sans text-slate-400">Valence <InlineMath math="e^-" /></td>
                  <td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8 (He: 2)</td>
                </tr>
                <tr>
                  <td className="p-2 text-left font-sans text-slate-400">Elementary Hydride Valency</td>
                  <td className="text-cyan-300">1</td><td className="text-cyan-300">2</td><td className="text-cyan-300">3</td><td className="text-cyan-300">4</td>
                  <td className="text-amber-300">3 (or 5)</td><td className="text-amber-300">2 (or 6)</td><td className="text-amber-300">1 (or 7)</td><td>0*</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400">
            *Note: Elementary valency rises 1 → 4 then falls 3 → 0 in simple hydrides, yet heavier p-block elements expand combining capacity toward oxygen/fluorine (e.g. SF₆, PCl₅), and heavier noble gases such as Xe form fluorides/oxides (XeF₂, XeO₃).
          </p>
        </div>
      </section>

      {/* Section 02: Oxidation Exceptions & Inert Pair Effect */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Special Oxidation States, Transition Multiplicity &amp; Inert Pair Effect
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Across compounds, the most electronegative element <strong className="text-white">Fluorine always adopts <InlineMath math="-1" /></strong> (forcing oxygen into <InlineMath math="+2" /> in <InlineMath math={String.raw`\mathrm{OF_2}`} /> instead of its usual <InlineMath math="-2" /> or peroxide <InlineMath math="-1" /> in <InlineMath math={String.raw`\mathrm{H_2O_2}`} />!). In <InlineMath math="d" />-block transition elements, close <InlineMath math="ns" /> and <InlineMath math="(n-1)d" /> energies create variable states such as <InlineMath math={String.raw`\mathrm{Fe^{2+}/Fe^{3+}}`} /> and <InlineMath math={String.raw`\mathrm{Cu^+/Cu^{2+}}`} />.
          </p>
          <BlockMath math={String.raw`\textbf{Inert Pair Effect (heavy } p\text{-block):}\quad \mathrm{Tl(+1) > Tl(+3)},\quad \mathrm{Pb(+2) > Pb(+4)},\quad \mathrm{Bi(+3) > Bi(+5)}.`} />
          <p>
            In Period 6 heavy <InlineMath math="p" />-block elements, the outer <InlineMath math="6s^2" /> electron pair resists participation in bonding—making an oxidation state <strong className="text-white">two units below</strong> the group valence increasingly stable. Rather than coming solely from poor <InlineMath math="d/f" /> shielding, modern chemistry attributes this trend to a combination of relativistic <InlineMath math="6s" /> orbital contraction, weaker heavier-atom bond energies, and <InlineMath math="s" />-shell stabilization.
          </p>
        </div>
      </section>

      <ValencyOxidationStateLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Equating formal oxidation state with real physical ionic charge (S is not a bare <InlineMath math={String.raw`\mathrm{S^{6+}}`} /> ion inside covalent <InlineMath math={String.raw`\mathrm{H_2SO_4}`} />).</li>
          <li>Assigning oxygen <InlineMath math="-2" /> blindly inside <InlineMath math={String.raw`\mathrm{OF_2}`} /> (<InlineMath math="+2" />) or peroxides (<InlineMath math="-1" />).</li>
          <li>Treating noble gases as universally inert (Group 18 valency 0 is an elementary baseline; Xe/Kr form stable fluorides).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Valency captures unsigned combining patterns, whereas signed oxidation states reflect electronegativity assignments—spanning variable transition metals and relativistic inert-pair stability."
      />
    </div>
  );
};
