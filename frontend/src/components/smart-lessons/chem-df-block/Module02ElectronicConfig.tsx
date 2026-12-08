import React, { useMemo, useState } from 'react';
import { Cpu } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { ModuleFooter } from './ModuleFooter';
import { ELEMENT_BY_SYMBOL } from '../chem-periodic/elements118Data';
import {
  fillDOrbitals,
  getSupportedOxStatesForElement,
  getTransitionIonConfiguration,
} from './dAndFBlockEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

const CONFIG_ELEMENTS = ['Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Pd', 'Ag', 'Zr', 'Hf'];

function renderBoxArrows(val: 0 | 1 | 2) {
  if (val === 0) return '—';
  if (val === 1) return '↑';
  return '↑↓';
}

export const Module02ElectronicConfig: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [symbol, setSymbol] = useState<string>('Cr');
  const [oxState, setOxState] = useState<number>(0);
  const [compareSymbol, setCompareSymbol] = useState<string>('Fe');
  const [compareOx, setCompareOx] = useState<number>(3);

  const validStates = useMemo(() => getSupportedOxStatesForElement(symbol), [symbol]);
  const compareStates = useMemo(() => getSupportedOxStatesForElement(compareSymbol), [compareSymbol]);

  const primary = useMemo(() => getTransitionIonConfiguration(symbol, oxState), [symbol, oxState]);
  const secondary = useMemo(
    () => getTransitionIonConfiguration(compareSymbol, compareOx),
    [compareSymbol, compareOx]
  );

  const dOcc = useMemo(() => {
    if (!primary.valid || primary.dElectrons === null) return null;
    return fillDOrbitals(primary.dElectrons, 'max-spin');
  }, [primary]);

  const elMeta = ELEMENT_BY_SYMBOL[symbol];

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Nearly every magnetic, optical, and redox anomaly in transition-metal chemistry flows from
          one algebraic fact: the outer <InlineMath math={String.raw`ns`} /> and inner{' '}
          <InlineMath math={String.raw`(n-1)d`} /> subshells sit within a narrow energy window. Across
          most transition elements, neutral ground-state configurations follow the broad pattern:
        </p>
        <BlockMath math={String.raw`(n-1)d^{1\text{–}10}\,ns^{0\text{–}2}`} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-5 space-y-2">
            <div className="font-bold text-amber-300">Why Cr (3d⁵ 4s¹), Cu (3d¹⁰ 4s¹) &amp; Pd (4d¹⁰ 5s⁰) Deviate</div>
            <p className="text-white/85">
              The simple Aufbau sequence is only an orbital-energy mnemonic! When two configurations
              like <InlineMath math={String.raw`3d^4 4s^2`} /> vs <InlineMath math={String.raw`3d^5 4s^1`} />{' '}
              compete, total electronic energy is governed by <strong>interelectronic repulsion</strong>{' '}
              (pairing two electrons in <InlineMath math={String.raw`4s^2`} /> costs Coulomb energy),{' '}
              <strong>stabilizing exchange interactions</strong> among parallel-spin{' '}
              <InlineMath math={String.raw`d`} /> electrons, and <InlineMath math={String.raw`s/d`} />{' '}
              nuclear shielding—giving <InlineMath math={String.raw`\text{Cr}`} />,{' '}
              <InlineMath math={String.raw`\text{Cu}`} />, and <InlineMath math={String.raw`\text{Pd}\ ([\text{Kr}]4d^{10})`} />{' '}
              their experimental ground states.
            </p>
          </div>
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 space-y-2">
            <div className="font-bold text-cyan-300">Ion Formation: Why ns Leaves BEFORE (n−1)d!</div>
            <p className="text-white/85">
              As nuclear charge increases across the 3d series and electrons are ionized, the more
              penetrating <InlineMath math={String.raw`3d`} /> orbitals drop sharply in energy{' '}
              <strong>below</strong> the diffuse outer <InlineMath math={String.raw`4s`} /> orbital!
              Consequently, in ordinary cation formation,{' '}
              <strong><InlineMath math={String.raw`4s`} /> electrons are ALWAYS removed before <InlineMath math={String.raw`3d`} /> electrons</strong>.
            </p>
            <div className="font-mono text-xs text-cyan-200 pt-1">
              Formal bookkeeping: d count ≈ (Group Number) − (Oxidation State)
            </div>
          </div>
        </div>
      </section>

      {/* Complete 3d Series Table */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold text-white font-heading">
          Ground-State Configurations of the First Transition Series (Sc → Zn)
        </h3>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-xs text-left">
            <thead className="bg-white/[0.04] text-slate-400 font-mono">
              <tr>
                <th className="py-2 px-2.5">Element (Z)</th>
                <th className="py-2 px-2.5">Sc (21)</th>
                <th className="py-2 px-2.5">Ti (22)</th>
                <th className="py-2 px-2.5">V (23)</th>
                <th className="py-2 px-2.5 text-amber-300">Cr (24)*</th>
                <th className="py-2 px-2.5">Mn (25)</th>
                <th className="py-2 px-2.5">Fe (26)</th>
                <th className="py-2 px-2.5">Co (27)</th>
                <th className="py-2 px-2.5">Ni (28)</th>
                <th className="py-2 px-2.5 text-amber-300">Cu (29)*</th>
                <th className="py-2 px-2.5">Zn (30)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              <tr>
                <td className="py-2 px-2.5 text-slate-400">Ground State</td>
                <td className="py-2 px-2.5">3d¹ 4s²</td>
                <td className="py-2 px-2.5">3d² 4s²</td>
                <td className="py-2 px-2.5">3d³ 4s²</td>
                <td className="py-2 px-2.5 text-amber-300 font-bold">3d⁵ 4s¹</td>
                <td className="py-2 px-2.5">3d⁵ 4s²</td>
                <td className="py-2 px-2.5">3d⁶ 4s²</td>
                <td className="py-2 px-2.5">3d⁷ 4s²</td>
                <td className="py-2 px-2.5">3d⁸ 4s²</td>
                <td className="py-2 px-2.5 text-amber-300 font-bold">3d¹⁰ 4s¹</td>
                <td className="py-2 px-2.5">3d¹⁰ 4s²</td>
              </tr>
              <tr>
                <td className="py-2 px-2.5 text-slate-400">M²⁺ Ion</td>
                <td className="py-2 px-2.5 text-white/40">(Sc³⁺: d⁰)</td>
                <td className="py-2 px-2.5 text-cyan-300">3d²</td>
                <td className="py-2 px-2.5 text-cyan-300">3d³</td>
                <td className="py-2 px-2.5 text-cyan-300">3d⁴</td>
                <td className="py-2 px-2.5 text-cyan-300">3d⁵</td>
                <td className="py-2 px-2.5 text-cyan-300">3d⁶</td>
                <td className="py-2 px-2.5 text-cyan-300">3d⁷</td>
                <td className="py-2 px-2.5 text-cyan-300">3d⁸</td>
                <td className="py-2 px-2.5 text-cyan-300">3d⁹</td>
                <td className="py-2 px-2.5 text-cyan-300">3d¹⁰</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Lab 02 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            Interactive Laboratory 02
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            Transition Metal Electronic Configuration Builder
          </h3>
        </div>

        {/* Primary Element + Oxidation Selector */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {CONFIG_ELEMENTS.map((sym) => (
              <button
                key={sym}
                type="button"
                onClick={() => {
                  setSymbol(sym);
                  setOxState(0);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                  symbol === sym
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {sym}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-white/60 mr-1">Select Ion State:</span>
            {validStates.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setOxState(st)}
                className={`px-3 py-1 rounded-lg font-mono font-bold border cursor-pointer ${
                  oxState === st
                    ? 'bg-cyan-500 text-black border-cyan-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {st === 0 ? `${symbol} (0)` : `${symbol}${st === 1 ? '' : st}+`}
              </button>
            ))}
          </div>
        </div>

        {/* Live Orbital Display + Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#060916] rounded-2xl border border-white/10 p-4">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-bold font-mono text-white">
                  {primary.ionFormula}{' '}
                  <span className="text-xs font-normal text-white/50">
                    ({elMeta?.name}, Z={elMeta?.z})
                  </span>
                </div>
                <div className="text-base font-mono font-bold text-cyan-300 mt-0.5">
                  {primary.configuration}
                </div>
              </div>
              <span className="px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-400/35 text-xs font-mono font-bold text-amber-200">
                d-electrons: {primary.dElectrons ?? '—'}
              </span>
            </div>

            {dOcc && (
              <div className="space-y-1.5">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-mono">
                  (n−1)d Subshell Boxes (Maximum-Spin Hund Model)
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {dOcc.boxes.map((val, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-cyan-500/30 bg-cyan-500/[0.06] py-2.5 text-center font-mono text-base font-bold text-amber-300"
                    >
                      {renderBoxArrows(val)}
                    </div>
                  ))}
                </div>
                <div className="text-xs text-white/75">{dOcc.diagnosticNote}</div>
              </div>
            )}

            <p className="text-xs text-white/70 bg-white/[0.025] border border-white/10 rounded-xl p-3">
              {primary.assumptionNote}
            </p>
          </div>

          {/* Side-by-side comparison slot */}
          <div className="lg:col-span-5 rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-2.5 text-xs">
            <div className="font-bold text-indigo-300 uppercase tracking-wider text-[11px]">
              Compare With Another Species
            </div>
            <div className="flex gap-2">
              <select
                aria-label="Compare element"
                value={compareSymbol}
                onChange={(e) => {
                  const nextSym = e.target.value;
                  setCompareSymbol(nextSym);
                  const states = getSupportedOxStatesForElement(nextSym);
                  setCompareOx(states.includes(2) ? 2 : states[0] ?? 0);
                }}
                className="bg-[#090D22] border border-white/15 rounded-lg px-2 py-1 text-white font-mono"
              >
                {CONFIG_ELEMENTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                aria-label="Compare oxidation state"
                value={compareOx}
                onChange={(e) => setCompareOx(Number(e.target.value))}
                className="bg-[#090D22] border border-white/15 rounded-lg px-2 py-1 text-white font-mono"
              >
                {compareStates.map((st) => (
                  <option key={st} value={st}>
                    {st === 0 ? 'Neutral (0)' : `+${st}`}
                  </option>
                ))}
              </select>
            </div>
            <div className="rounded-lg bg-black/40 p-3 space-y-1 font-mono">
              <div className="text-sm font-bold text-white">{secondary.ionFormula}</div>
              <div className="text-cyan-300">{secondary.configuration}</div>
              <div className="text-white/65">d count: {secondary.dElectrons}</div>
            </div>
            <div className="text-white/65">
              Compare Δd ={' '}
              <span className="font-mono text-amber-300 font-bold">
                {(primary.dElectrons ?? 0) - (secondary.dElectrons ?? 0)}
              </span>{' '}
              electrons between {primary.ionFormula} and {secondary.ionFormula}.
            </div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 01 — Electronic Configurations of Fe, Fe²⁺, Fe³⁺ and Cr³⁺"
        principle="Outer ns electrons ionize before inner (n−1)d electrons"
        problem={String.raw`Write the noble-gas ground-state configuration of $\text{Fe}\ (Z=26)$ and deduce the configurations and $d$-electron counts of $\text{Fe}^{2+}$, $\text{Fe}^{3+}$, and $\text{Cr}^{3+}\ (Z=24)$.`}
        steps={[
          {
            label: 'Step 1 · Neutral Atoms',
            content: String.raw`$\text{Fe}\ (Z=26): [\text{Ar}]\,3d^6 4s^2$. Remember $\text{Cr}\ (Z=24)$ is an exception: $[\text{Ar}]\,3d^5 4s^1$.`,
          },
          {
            label: 'Step 2 · Remove 4s First',
            content: String.raw`Forming $\text{Fe}^{2+}$ removes the two outer $4s$ electrons first, leaving $[\text{Ar}]\,3d^6$ ($d^6$). Removing one more electron from $3d$ gives $\text{Fe}^{3+}: [\text{Ar}]\,3d^5$ ($d^5$).`,
          },
          {
            label: 'Step 3 · Apply to Cr³⁺',
            content: String.raw`From $\text{Cr}\ ([\text{Ar}]\,3d^5 4s^1)$, remove one $4s$ electron and two $3d$ electrons: $\text{Cr}^{3+}: [\text{Ar}]\,3d^3$ ($d^3$).`,
          },
        ]}
        answer={String.raw`$\text{Fe}^{2+}: [\text{Ar}]\,3d^6$, $\text{Fe}^{3+}: [\text{Ar}]\,3d^5$, and $\text{Cr}^{3+}: [\text{Ar}]\,3d^3$.`}
      />

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Although 4s fills before 3d in building neutral atoms across K–Ca, 3d becomes lower in energy inside ions so 4s always ionizes first; subtle Cr (3d⁵4s¹), Cu (3d¹⁰4s¹), and Pd (4d¹⁰) exceptions reflect total electron-interaction energetics."
      />
    </article>
  );
};
