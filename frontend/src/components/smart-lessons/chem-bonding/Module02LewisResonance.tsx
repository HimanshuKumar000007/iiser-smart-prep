import React, { useMemo, useState } from 'react';
import { Layers, Eye } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { ModuleFooter } from './ModuleFooter';
import { LEWIS_SPECIES_CATALOG } from './bondingEngine';
import { LewisDiagramSVG } from './LewisDiagramSVG';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module02LewisResonance: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [speciesId, setSpeciesId] = useState<string>('CO3_2minus');
  const [contributorIdx, setContributorIdx] = useState<number>(0);
  const [showFC, setShowFC] = useState<boolean>(true);
  const [showLP, setShowLP] = useState<boolean>(true);

  const species = useMemo(
    () => LEWIS_SPECIES_CATALOG.find((s) => s.id === speciesId) ?? LEWIS_SPECIES_CATALOG[0],
    [speciesId]
  );

  const safeIdx = Math.min(contributorIdx, species.resonanceContributors.length - 1);
  const contributor = species.resonanceContributors[safeIdx];
  const fcSum = useMemo(
    () => contributor.atoms.reduce((acc, a) => acc + a.formalCharge, 0),
    [contributor]
  );

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          When two nonmetals with similar electronegativities bond, electron transfer is far too
          endothermic—instead they <strong>share electron pairs</strong> (Langmuir’s{' '}
          <em>covalent bond</em>). Depending on whether 1, 2, or 3 electron pairs are shared between
          two nuclei, they form a single (<InlineMath math={String.raw`\text{H–H}, \text{Cl–Cl}`} />),
          double (<InlineMath math={String.raw`\text{O=O}, \text{CO}_2`} />), or triple bond (
          <InlineMath math={String.raw`\text{N}\equiv\text{N}, \text{C}_2\text{H}_2`} />).
        </p>

        <div className="rounded-2xl border border-white/10 bg-[#080E22] p-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
            5-Step Algorithm for Any Lewis Structure
          </div>
          <ol className="list-decimal list-inside space-y-1.5 text-sm">
            <li>
              Count total valence electrons{' '}
              <InlineMath math={String.raw`N_v`} /> (add{' '}
              <InlineMath math={String.raw`|q|`} /> for anions; subtract{' '}
              <InlineMath math={String.raw`q`} /> for cations).
            </li>
            <li>
              Place the <strong>least electronegative</strong> atom (never{' '}
              <InlineMath math={String.raw`\text{H}`} />) in the center and connect skeletal single
              bonds (<InlineMath math={String.raw`2e^-`} /> each).
            </li>
            <li>Complete octets of outer atoms first using remaining electrons as lone pairs.</li>
            <li>Place leftover electrons on the central atom.</li>
            <li>
              If the central atom lacks an octet, convert terminal lone pairs into{' '}
              <InlineMath math={String.raw`\pi`} /> double/triple bonds and choose the arrangement
              minimizing <strong>formal charges</strong>.
            </li>
          </ol>
        </div>

        <BlockMath math={String.raw`\text{FC} = V - N - \frac{B}{2}`} />
        <p className="text-sm text-white/75">
          Here <InlineMath math={String.raw`V`} /> is the free atom’s valence electron count,{' '}
          <InlineMath math={String.raw`N`} /> is its non-bonding (lone-pair + radical) electrons, and{' '}
          <InlineMath math={String.raw`B`} /> is its total shared bonding electrons. For any valid
          Lewis structure, <InlineMath math={String.raw`\sum \text{FC} = \text{net charge}`} />.
        </p>
      </section>

      {/* Interactive Lab 2: Lewis Structure Builder */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              Interactive Laboratory 02
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Lewis Structure, Formal Charge & Resonance Builder
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setShowFC((v) => !v)}
              className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                showFC
                  ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              <Eye className="w-3 h-3 inline mr-1" />
              Formal Charges
            </button>
            <button
              type="button"
              onClick={() => setShowLP((v) => !v)}
              className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                showLP
                  ? 'bg-amber-500/20 border-amber-400/40 text-amber-200'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              Lone Pairs
            </button>
          </div>
        </div>

        {/* Species Pills */}
        <div className="flex flex-wrap gap-1.5">
          {LEWIS_SPECIES_CATALOG.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => {
                setSpeciesId(sp.id);
                setContributorIdx(0);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                speciesId === sp.id
                  ? 'bg-amber-500 text-black border-amber-400 shadow'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {sp.formula}
            </button>
          ))}
        </div>

        {/* Resonance Contributor Selector */}
        {species.resonanceContributors.length > 1 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-white/60">Resonance Contributors:</span>
            {species.resonanceContributors.map((c, idx) => (
              <button
                key={c.label}
                type="button"
                onClick={() => setContributorIdx(idx)}
                className={`px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                  safeIdx === idx
                    ? 'bg-indigo-500/30 border-indigo-400 text-white font-semibold'
                    : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[#060916] rounded-2xl border border-white/10 p-4">
          <div className="lg:col-span-5 flex flex-col items-center">
            <LewisDiagramSVG
              contributor={contributor}
              netCharge={species.netCharge}
              showFormalCharges={showFC}
              showLonePairs={showLP}
            />
            <span className="text-xs text-white/55 text-center mt-1">
              {contributor.weightNote}
            </span>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                <div className="text-slate-400">Valence e⁻ (Nv)</div>
                <div className="text-base font-bold font-mono text-cyan-300">
                  {species.totalValenceElectrons} e⁻
                </div>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                <div className="text-slate-400">Avg Bond Order</div>
                <div className="text-base font-bold font-mono text-amber-300">
                  {species.averageBondOrder ?? '1.00'}
                </div>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 col-span-2 sm:col-span-1">
                <div className="text-slate-400">Check ∑FC</div>
                <div className="text-base font-bold font-mono text-emerald-300">
                  {fcSum > 0 ? `+${fcSum}` : fcSum} (={species.netCharge})
                </div>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-xs text-left">
                <thead className="bg-white/[0.04] text-slate-400 font-mono">
                  <tr>
                    <th className="py-2 px-3">Atom</th>
                    <th className="py-2 px-3">V</th>
                    <th className="py-2 px-3">N (non-bond)</th>
                    <th className="py-2 px-3">B/2 (bonds)</th>
                    <th className="py-2 px-3">FC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono">
                  {contributor.atoms.map((a) => (
                    <tr key={a.id} className="hover:bg-white/[0.02]">
                      <td className="py-1.5 px-3 font-bold text-white">{a.id}</td>
                      <td className="py-1.5 px-3">{a.valenceElectrons}</td>
                      <td className="py-1.5 px-3">{a.nonBondingElectrons}</td>
                      <td className="py-1.5 px-3">{a.bondingElectrons / 2}</td>
                      <td
                        className={`py-1.5 px-3 font-bold ${
                          a.formalCharge > 0
                            ? 'text-blue-300'
                            : a.formalCharge < 0
                              ? 'text-rose-300'
                              : 'text-emerald-300'
                        }`}
                      >
                        {a.formalCharge > 0 ? `+${a.formalCharge}` : a.formalCharge}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-white/75 bg-white/[0.025] border border-white/10 rounded-xl p-3">
              <strong className="text-cyan-300">Key Structural Insight:</strong> {species.examNote}
            </p>
          </div>
        </div>
      </section>

      {/* Resonance Concepts & 1 Representative Worked Example */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-white font-heading">
          Resonance: One Real Delocalized Hybrid (Not Oscillation!)
        </h3>
        <p className="text-sm sm:text-[15px]">
          A common misconception is that <InlineMath math={String.raw`\text{O}_3`} /> or{' '}
          <InlineMath math={String.raw`\text{CO}_3^{2-}`} /> rapidly flips back and forth between
          individual double-bond structures. In reality, resonance contributors have{' '}
          <strong>no separate physical existence</strong>—the molecule lives in a single,
          lower-energy <strong>resonance hybrid</strong> whose bond order is the weighted average of
          equivalent canonical forms, stabilizing the system by the{' '}
          <strong>resonance energy</strong>.
        </p>

        <SolvedExampleCard
          title="Worked Example 01 — Lewis Structure, Formal Charges & Bond Order of CO₃²⁻"
          principle="Valence electron balance + FC = V − N − B/2"
          problem={String.raw`Determine the total valence electrons, formal charges on every atom, and average C–O bond order in the carbonate ion $\text{CO}_3^{2-}$.`}
          steps={[
            {
              label: 'Step 1 · Valence Count',
              content: String.raw`Sum valence electrons of $1\,\text{C} + 3\,\text{O}$ and add $2e^-$ for the $2-$ charge: $N_v = 4 + 3(6) + 2 = 24$.`,
            },
            {
              label: 'Step 2 · Skeleton & Double Bond',
              content: String.raw`Form three $\text{C–O}$ bonds ($6e^-$) and complete outer octets ($18e^-$). Promote one oxygen lone pair to make one $\text{C=O}$ double bond: $\text{FC}(\text{C}) = 4 - 0 - \frac{8}{2} = 0$ and $\text{FC}(\text{O}_{=}) = 6 - 4 - \frac{4}{2} = 0$.`,
            },
            {
              label: 'Step 3 · Single-Bonded Oxygens & Average BO',
              content: String.raw`Each single-bonded oxygen carries $\text{FC}(\text{O}_{-}) = 6 - 6 - \frac{2}{2} = -1$. Across 3 equivalent contributors, average $\text{BO} = \frac{2+1+1}{3} = \frac{4}{3} \approx 1.33$.`,
            },
          ]}
          answer={String.raw`$N_v = 24e^-$, $\text{FC}(\text{C})=0$, $\text{FC}(\text{O}_{=})=0$, $\text{FC}(\text{O}_{-})=-1$, and C–O bond order $= 4/3$.`}
        />
      </section>

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Formal charge selects the most stable Lewis contributor by minimizing charge separation and placing negative formal charge on the more electronegative atom, while equivalent contributors blend into a delocalized resonance hybrid with fractional bond order."
      />
    </article>
  );
};
