import React, { useMemo, useState } from 'react';
import { Grid, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { PeriodicTableWidget } from '../chem-periodic/PeriodicTableWidget';
import { ELEMENT_BY_Z } from '../chem-periodic/elements118Data';
import { classifyDOrFElement } from './dAndFBlockEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module01PositionClassification: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [selectedZ, setSelectedZ] = useState<number>(29); // Start on Copper (classic IAT trap!)

  const classification = useMemo(() => classifyDOrFElement(selectedZ), [selectedZ]);
  const el = ELEMENT_BY_Z[selectedZ] ?? ELEMENT_BY_Z[29];

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Sitting squarely between the reactive electropositive <InlineMath math={String.raw`s`} />-block
          metals (Groups 1–2) and the covalent/nonmetallic <InlineMath math={String.raw`p`} />-block
          (Groups 13–18), the <strong><InlineMath math={String.raw`d`} />-block elements</strong> (Groups
          3–12) form a structural and electronic bridge across Periods 4, 5, 6, and 7. Because
          their properties evolve gradually across each row rather than jumping sharply like main-group
          elements, they are historically called <strong>transition elements</strong>.
        </p>

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 space-y-2.5 text-sm">
          <div className="font-bold text-cyan-300">
            Formal IUPAC-Aligned Definition: Transition Element ≠ Every d-Block Element
          </div>
          <p>
            A <strong>transition element</strong> is defined as an element that has an{' '}
            <strong>incomplete <InlineMath math={String.raw`d`} /> subshell in its neutral atom OR
            forms at least one stable cation with an incomplete <InlineMath math={String.raw`d`} />{' '}
            subshell</strong>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3">
              <div className="font-bold text-emerald-300 text-xs uppercase">Why Copper IS Transition</div>
              <p className="text-xs text-white/85 mt-1">
                Neutral <InlineMath math={String.raw`\text{Cu}`} /> is{' '}
                <InlineMath math={String.raw`[\text{Ar}]\,3d^{10}4s^1`} />, yet its common{' '}
                <InlineMath math={String.raw`\text{Cu}^{2+}`} /> ion is{' '}
                <InlineMath math={String.raw`[\text{Ar}]\,3d^9`} /> (incomplete <InlineMath math={String.raw`3d`} />!).
              </p>
            </div>
            <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-3">
              <div className="font-bold text-amber-300 text-xs uppercase">Why Zn, Cd, Hg Are NOT Transition</div>
              <p className="text-xs text-white/85 mt-1">
                Zinc (<InlineMath math={String.raw`3d^{10}4s^2`} />), Cadmium (<InlineMath math={String.raw`4d^{10}5s^2`} />),
                and Mercury (<InlineMath math={String.raw`5d^{10}6s^2`} />) keep filled{' '}
                <InlineMath math={String.raw`d^{10}`} /> subshells in both neutral atoms and{' '}
                <InlineMath math={String.raw`+2`} /> ions!
              </p>
            </div>
          </div>
        </div>

        <BlockMath
          math={String.raw`\text{Orbitals: } d\text{-subshell} = 5\text{ orbitals } (10\,e^- \max),\qquad f\text{-subshell} = 7\text{ orbitals } (14\,e^- \max)`}
        />
      </section>

      {/* Series Summary Table */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold text-white font-heading">
          The Four Transition Series &amp; Two Inner Transition Series
        </h3>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-xs text-left">
            <thead className="bg-white/[0.04] text-slate-400 font-mono">
              <tr>
                <th className="py-2 px-3">Series</th>
                <th className="py-2 px-3">Subshell Filling</th>
                <th className="py-2 px-3">Period</th>
                <th className="py-2 px-3">Span</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr>
                <td className="py-2 px-3 font-semibold text-white">1st Transition (3d)</td>
                <td className="py-2 px-3 font-mono text-cyan-300">3d (Groups 3–12)</td>
                <td className="py-2 px-3 font-mono">Period 4</td>
                <td className="py-2 px-3 font-mono">Sc (21) → Zn (30)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">2nd Transition (4d)</td>
                <td className="py-2 px-3 font-mono text-cyan-300">4d (Groups 3–12)</td>
                <td className="py-2 px-3 font-mono">Period 5</td>
                <td className="py-2 px-3 font-mono">Y (39) → Cd (48)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">3rd Transition (5d)</td>
                <td className="py-2 px-3 font-mono text-cyan-300">5d (after 4f¹⁴)</td>
                <td className="py-2 px-3 font-mono">Period 6</td>
                <td className="py-2 px-3 font-mono">La (57)*, Hf (72) → Hg (80)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">4th Transition (6d)</td>
                <td className="py-2 px-3 font-mono text-cyan-300">6d (after 5f¹⁴)</td>
                <td className="py-2 px-3 font-mono">Period 7</td>
                <td className="py-2 px-3 font-mono">Ac (89)*, Rf (104) → Cn (112)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-fuchsia-300">Lanthanoids (Inner Transition)</td>
                <td className="py-2 px-3 font-mono text-fuchsia-300">4f (14 e⁻)</td>
                <td className="py-2 px-3 font-mono">Period 6</td>
                <td className="py-2 px-3 font-mono">Ce (58) → Lu (71) [displayed La–Lu]</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-orange-300">Actinoids (Inner Transition)</td>
                <td className="py-2 px-3 font-mono text-orange-300">5f (14 e⁻)</td>
                <td className="py-2 px-3 font-mono">Period 7</td>
                <td className="py-2 px-3 font-mono">Th (90) → Lr (103) [displayed Ac–Lr]</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Lab 01 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <Grid className="w-3.5 h-3.5" />
            Interactive Laboratory 01
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            Transition &amp; Inner Transition Element Periodic Table
          </h3>
          <p className="text-xs text-white/60 mt-1">
            Click any element in the shared interactive table (use the <code>d-Block</code>,{' '}
            <code>Lanthanoids</code>, or <code>Actinoids</code> filters) to audit its block vs
            transition-element status.
          </p>
        </div>

        {/* Selected Classification Verdict Banner */}
        <div className="rounded-2xl bg-[#060916] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-lg font-bold font-mono text-white">
                {el.z} · {el.symbol} ({el.name})
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 font-mono">
                {classification.seriesLabel}
              </span>
            </div>
            <div className="text-xs font-mono text-cyan-300">Ground State: {el.config}</div>
            <p className="text-xs text-white/80">{classification.reason}</p>
          </div>
          <div
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold shrink-0 text-center ${
              classification.isConventionalTransition
                ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                : classification.isFBlock
                  ? 'bg-fuchsia-500/15 border-fuchsia-400/35 text-fuchsia-200'
                  : 'bg-amber-500/15 border-amber-400/35 text-amber-200'
            }`}
          >
            {classification.isConventionalTransition
              ? '✓ Transition Element'
              : classification.isFBlock
                ? 'f-Block Inner Transition'
                : classification.isDBlock
                  ? 'd-Block (Non-Transition)'
                  : 'Main-Group Element'}
          </div>
        </div>

        <PeriodicTableWidget
          initialSelectedZ={selectedZ}
          initialFilter="d_block"
          onSelectElement={(picked) => setSelectedZ(picked.z)}
          title="Interactive 118-Element Classification Matrix"
          subtitle="Compare Group 11 (Cu/Ag/Au), Group 12 (Zn/Cd/Hg), and detached Periods 6 & 7 f-block strips."
        />
      </section>

      <section className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.05] p-5 text-sm space-y-2">
        <div className="flex items-center gap-2 font-bold text-amber-300">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc list-inside space-y-1 text-white/85">
          <li>
            <strong>Detached f-block illusion:</strong> Lanthanoids and actinoids are placed at the
            bottom strictly for visual compactness—they actually live inside Periods 6 and 7!
          </li>
          <li>
            <strong>La (57) &amp; Ac (89) convention:</strong> The 15-element La–Lu and Ac–Lr strips
            reflect common periodic-table layouts, while the strict 14-electron{' '}
            <InlineMath math={String.raw`4f`} /> / <InlineMath math={String.raw`5f`} /> filling
            sequences are <InlineMath math={String.raw`\text{Ce–Lu}`} /> and{' '}
            <InlineMath math={String.raw`\text{Th–Lr}`} />.
          </li>
        </ul>
      </section>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every transition element lies in the d-block, but Group 12 (Zn, Cd, Hg) are non-transition d-block elements because neither their atoms nor +2 ions leave an incomplete d subshell; meanwhile, f-block inner transition elements fill 7 inner f orbitals inside Periods 6 and 7."
      />
    </article>
  );
};
