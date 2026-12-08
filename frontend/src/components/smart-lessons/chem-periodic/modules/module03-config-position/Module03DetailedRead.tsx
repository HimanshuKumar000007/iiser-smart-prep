import React from 'react';
import { Clock, Crosshair, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { ElementPositionPredictorLab } from './ElementPositionPredictorLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module03DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Crosshair className="w-3.5 h-3.5" />
            Module 03 • Configuration &amp; Periodic Position
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Predicting Periodic Table Position Through Electronic Configuration
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          From Chemistry Chapter 2’s Aufbau filling, Pauli exclusion, and Hund’s rule, any neutral element’s ground-state electronic configuration immediately unlocks its Period, Group, and Block—provided known exceptions like helium and palladium are respected.
        </p>
      </div>

      {/* Section 01: Rules for Period, Block & Group */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Determining Period, Block, and Group from Configuration
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For a <strong className="text-white">neutral atom</strong>, summing all orbital exponents yields total electron count equal to atomic number <InlineMath math="Z" />. Across ordinary ground states:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-white">Period:</strong> usually matches the highest occupied principal quantum number <InlineMath math={String.raw`n_{\max}`} />. <em className="text-amber-200">Important caution:</em> <strong className="text-white">Palladium (<InlineMath math={String.raw`Z=46, [\mathrm{Kr}]\,4d^{10}`} />)</strong> has <InlineMath math="5s^0" /> in its ground state yet belongs to <strong className="text-white">Period 5, Group 10, d-block</strong>—never rely blindly on <InlineMath math={String.raw`n_{\max}`} /> without checking element identity!
            </li>
            <li>
              <strong className="text-white">Block:</strong> corresponds to the differentiating subshell (<InlineMath math="s, p, d, f" />) populated during the periodic sequence (remember <InlineMath math={String.raw`\mathrm{He}\,(1s^2)`} /> is electronically <InlineMath math="s" />-type yet placed in Group 18).
            </li>
            <li>
              <strong className="text-white">Group Number Rules (for ordinary neutral ground states):</strong>
              <BlockMath math={String.raw`\begin{aligned}
s\text{-block }(ns^{1\text{–}2}): &\quad \boxed{\text{Group} = \text{valence } s\text{ electrons } (1\text{ or }2,\text{ excl. He})}, \\
p\text{-block }(ns^2 np^x): &\quad \boxed{\text{Group} = 12 + x = 10 + (2 + x)} \quad (x = 1,\dots,6), \\
d\text{-block }((n-1)d^x ns^y): &\quad \boxed{\text{Group} = x + y} \quad (\text{conventional } 3\text{–}12).
\end{aligned}`} />
            </li>
          </ul>
          <p>
            Elements populating <InlineMath math="(n-2)f" /> subshells belong to the Period 6 lanthanoid or Period 7 actinoid inner-transition series rather than carrying independent main-group numbers.
          </p>
        </div>
      </section>

      <ElementPositionPredictorLab />

      <SolvedExampleCard
        title="Determining Period, Block, and Group of [Ne] 3s² 3p⁴"
        principle="Sum total neutral electrons to verify Z, identify the differentiating subshell for block and highest n for period, then apply Group = 12 + p-electrons."
        problem="A neutral ground-state atom has electronic configuration $[\mathrm{Ne}]\,3s^2\,3p^4$. Determine its atomic number, period, block, and group."
        steps={[
          {
            label: 'Sum total neutral electron count',
            content: String.raw`$[\mathrm{Ne}] = 10$ core electrons plus $2 + 4 = 6$ valence electrons $\implies Z = 16$ (Sulfur, $\mathrm{S}$).`,
          },
          {
            label: 'Read Period and Block',
            content: String.raw`Highest occupied shell is $n = 3 \implies \boxed{\text{Period } = 3}$. The differentiating subshell being filled is $3p \implies \boxed{\text{Block } = p}$.`,
          },
          {
            label: 'Compute Group number for p-block valence ns² np⁴',
            content: String.raw`$\text{Group} = 12 + 4 = 16$ (or $10 + 6 = \boxed{\text{Group } 16}$, chalcogen family).`,
          },
        ]}
        answer={String.raw`Element: $\mathrm{S}\,(Z=16)$, $\boxed{\text{Period } 3,\; \text{Group } 16,\; p\text{-block}}$.`}
        insight="Never set a p-block element's group equal to valence electrons (6) directly—Groups 3–12 of the d-block insert 10 columns between Group 2 and Group 13!"
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Equating outermost valence electrons with Group number in the <InlineMath math="p" />-block (e.g. assigning Group 6 instead of Group 16 for <InlineMath math="3s^2 3p^4" />).</li>
          <li>Applying the neutral-atom highest-<InlineMath math="n" /> period shortcut to Palladium (<InlineMath math={String.raw`[\mathrm{Kr}]\,4d^{10}`} /> has <InlineMath math={String.raw`n_{\max}=4`} /> yet belongs to Period 5!) or applying Group rules to ions (<InlineMath math={String.raw`\mathrm{Na^+}`} /> still occupies Group 1, Period 3 even with a <InlineMath math={String.raw`[\mathrm{Ne}]`} /> ion configuration!).</li>
          <li>Forgetting that <InlineMath math="d" />-block group counts both <InlineMath math="(n-1)d" /> and <InlineMath math="ns" /> electrons (so <InlineMath math="3d^5 4s^1" /> gives <InlineMath math="5+1 = 6" />, matching Cr’s Group 6!).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Valence configurations place elements directly across Periods 1–7, Groups 1–18, and s/p/d/f blocks, anchored by neutral Z identity when exceptions like Pd or He arise."
      />
    </div>
  );
};
