import React from 'react';
import { Clock, Flame, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { IonizationEnthalpyLab } from './IonizationEnthalpyLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module07DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Flame className="w-3.5 h-3.5" />
            Module 07 • Ionization Enthalpy
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            15 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Ionization Enthalpy — Quantifying Electron Removal &amp; Electronic Exceptions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Ionization enthalpy measures how tightly an isolated gaseous atom holds its least bound electron—producing a characteristic sawtooth trend across each period whose dips reveal orbital penetration and electron pairing directly.
        </p>
      </div>

      {/* Section 01: Definition, Factors & Sawtooth Exceptions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • First Ionization Enthalpy, Trends and Orbital Exceptions (<InlineMath math={String.raw`\mathrm{Be/B,\; N/O}`} />)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            The <strong className="text-white">first ionization enthalpy (<InlineMath math={String.raw`\Delta_i H_1`} />)</strong> is the molar enthalpy change required to remove the most loosely bound electron from one mole of isolated gaseous ground-state atoms:
          </p>
          <BlockMath math={String.raw`\mathrm{X(g) \longrightarrow X^+(g) + e^-}, \qquad \Delta_i H_1 > 0\;(\mathrm{kJ\,mol^{-1}}), \qquad \boxed{1\,\mathrm{eV/particle} \approx 96.485\,\mathrm{kJ\,mol^{-1}}}.`} />
          <p>
            (Note: multiplying single-particle ionization energy in eV by <InlineMath math="N_A" /> yields <InlineMath math={String.raw`96.485\,\mathrm{kJ\,mol^{-1}}`} />, neglecting small <InlineMath math={String.raw`\frac{5}{2}RT`} /> thermal capacity terms between 0 K spectroscopy and 298 K enthalpy.)
          </p>
          <p>
            <strong className="text-white">Generally</strong>, <InlineMath math={String.raw`\Delta_i H_1`} /> rises across a period (increasing <InlineMath math={String.raw`Z_{\mathrm{eff}}`} /> and smaller size, peaking at noble gases and hitting minima at alkali metals) and decreases down a group (larger <InlineMath math="n" /> and inner screening, with mild irregularities from <InlineMath math="d/f" /> contraction). However, two systematic subshell dips appear in both Periods 2 and 3:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-white"><InlineMath math={String.raw`\boxed{\Delta_i H_1(\mathrm{Be}) > \Delta_i H_1(\mathrm{B})}`} /> (and <InlineMath math={String.raw`\mathrm{Mg > Al}`} />):</strong> <InlineMath math={String.raw`\mathrm{Be}\,(1s^2\,2s^2)`} /> loses a strongly penetrating, lower-energy <InlineMath math="2s" /> electron, whereas <InlineMath math={String.raw`\mathrm{B}\,(1s^2\,2s^2\,2p^1)`} /> loses a less penetrating <InlineMath math="2p" /> electron further screened by the filled <InlineMath math="2s^2" /> pair (<InlineMath math={String.raw`899 &gt; 801\,\mathrm{kJ\,mol^{-1}}`} />).
            </li>
            <li>
              <strong className="text-white"><InlineMath math={String.raw`\boxed{\Delta_i H_1(\mathrm{N}) > \Delta_i H_1(\mathrm{O})}`} /> (and <InlineMath math={String.raw`\mathrm{P > S}`} />):</strong> Nitrogen (<InlineMath math={String.raw`[\mathrm{He}]\,2s^2\,2p^3`} />) places one electron in each of <InlineMath math="p_x, p_y, p_z" /> (half-filled exchange stabilization without intra-orbital pairing). Oxygen (<InlineMath math="2p^4" />) forces two electrons into the same <InlineMath math="2p" /> orbital, elevating electron–electron repulsion and making removal of that paired electron slightly easier (<InlineMath math={String.raw`1402 &gt; 1314\,\mathrm{kJ\,mol^{-1}}`} />).
            </li>
          </ul>
        </div>
      </section>

      {/* Section 02: Successive Ionization Enthalpies & Reactivity Caution */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Successive Ionizations (<InlineMath math={String.raw`\Delta_i H_1 &lt; \Delta_i H_2 &lt; \cdots`} />) &amp; Core Jumps
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Removing successive electrons from increasingly positively charged cations (<InlineMath math={String.raw`\mathrm{X^+ \to X^{2+} \to X^{3+}}`} />) always demands strictly escalating energy: <InlineMath math={String.raw`\boxed{\Delta_i H_1 &lt; \Delta_i H_2 &lt; \Delta_i H_3 &lt; \cdots}`} />. Whenever all outer valence electrons are exhausted and removal strikes a tightly bound inner noble-gas core, an enormous jump erupts—after <InlineMath math={String.raw`\Delta_i H_1`} /> in Na, after <InlineMath math={String.raw`\Delta_i H_2`} /> in Mg, and after <InlineMath math={String.raw`\Delta_i H_3`} /> in Al (a diagnostic most crisp in main-group elements; <InlineMath math="d" />-series metals require care). Finally, remember gas-phase <InlineMath math={String.raw`\Delta_i H_1`} /> alone never governs condensed-phase reactivity—atomization, bond, lattice, hydration enthalpies, and kinetics all contribute!
          </p>
        </div>
      </section>

      <IonizationEnthalpyLab />

      <SolvedExampleCard
        title="Inferring Valence Count and Group from Successive Ionization Jumps"
        principle="Locate the largest multiplicative jump Δ_iH_k ≪ Δ_iH_{k+1}; removing the (k+1)-th electron breaks into a tightly bound noble-gas core, indicating k valence electrons."
        problem="A Period 3 main-group element displays verified first four ionization enthalpies (in $\mathrm{kJ\,mol^{-1}}$): $\Delta_i H_1 = 738$, $\Delta_i H_2 = 1451$, $\Delta_i H_3 = 7733$, $\Delta_i H_4 = 10543$. Identify its valence electron count, element identity, and group."
        steps={[
          {
            label: 'Scan successive ratios to locate the core jump',
            content: String.raw`$\Delta_i H_2 / \Delta_i H_1 \approx 1.97$, whereas $\Delta_i H_3 / \Delta_i H_2 = 7733 / 1451 \approx 5.33\times$ jump!`,
          },
          {
            label: 'Deduce valence count and Period 3 identity',
            content: String.raw`Because removing the 3rd electron strikes an inner $[\mathrm{Ne}]$ core, the neutral atom carries $2$ valence electrons ($3s^2$) $\implies$ Group 2 in Period 3, which is Magnesium ($\mathrm{Mg}, Z=12$).`,
          },
        ]}
        answer={String.raw`$2$ valence electrons; $\boxed{\mathrm{Mg}\;(\text{Period } 3,\; \text{Group } 2)}$.`}
        insight="Successive ionization jump analysis is one of the fastest IISER IAT diagnostic tools for assigning main-group valency without knowing atomic number directly."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Ordering Period 2 monotonically and forgetting both <InlineMath math={String.raw`\mathrm{Be &gt; B}`} /> (<InlineMath math="2s" /> penetration) and <InlineMath math={String.raw`\mathrm{N &gt; O}`} /> (<InlineMath math="2p^3" /> vs paired <InlineMath math="2p^4" />).</li>
          <li>Predicting solution reducing power (e.g. <InlineMath math={String.raw`\mathrm{Li}`} /> in water) solely from gas-phase <InlineMath math={String.raw`\Delta_i H_1`} /> while ignoring hydration enthalpy.</li>
          <li>Confusing a jump after step <InlineMath math="k" /> with having <InlineMath math="k+1" /> valence electrons instead of <InlineMath math="k" /> valence electrons.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="First ionization enthalpy generally climbs across periods and drops down groups, modulated by s > p penetration dips (Be/B, Mg/Al), pairing repulsion (N/O, P/S), and large core-removal jumps."
      />
    </div>
  );
};
