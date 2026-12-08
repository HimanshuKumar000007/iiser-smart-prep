import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, Sparkles } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { ModuleFooter } from './ModuleFooter';
import {
  MO_SPECIES_CATALOG,
  MOOrderingKind,
  evaluateMOConfiguration,
  fillMOGroundState,
  getMOOrbitalSlots,
} from './bondingEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module13MolecularOrbital: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [speciesId, setSpeciesId] = useState<string>('O2');
  const [ordering, setOrdering] = useState<MOOrderingKind>('sigma-2p-below-pi');
  const [useSecondShell, setUseSecondShell] = useState<boolean>(true);
  const [slotElectrons, setSlotElectrons] = useState<Record<string, number>>(() =>
    fillMOGroundState(12, 'sigma-2p-below-pi', true)
  );
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);

  const speciesMeta = useMemo(
    () => MO_SPECIES_CATALOG.find((s) => s.id === speciesId) ?? MO_SPECIES_CATALOG[9],
    [speciesId]
  );

  const selectSpecies = (id: string) => {
    const def = MO_SPECIES_CATALOG.find((s) => s.id === id);
    if (!def) return;
    setSpeciesId(def.id);
    setOrdering(def.ordering);
    setUseSecondShell(def.useSecondShell);
    setSlotElectrons(fillMOGroundState(def.totalValenceElectrons, def.ordering, def.useSecondShell));
    setIsCustomMode(false);
  };

  const toggleOrdering = (nextOrd: MOOrderingKind) => {
    setOrdering(nextOrd);
    const total = Object.values(slotElectrons).reduce((a, b) => a + b, 0);
    setSlotElectrons(fillMOGroundState(total, nextOrd, useSecondShell));
  };

  const handleSlotStep = (slotId: string, delta: number) => {
    setIsCustomMode(true);
    setSlotElectrons((prev) => {
      const nextVal = Math.max(0, Math.min(2, (prev[slotId] ?? 0) + delta));
      return { ...prev, [slotId]: nextVal };
    });
  };

  const handleAutoFill = () => {
    setIsCustomMode(false);
    setSlotElectrons(
      fillMOGroundState(speciesMeta.totalValenceElectrons, ordering, useSecondShell)
    );
  };

  const slots = useMemo(
    () => getMOOrbitalSlots(ordering, useSecondShell),
    [ordering, useSecondShell]
  );

  const evalResult = useMemo(
    () =>
      evaluateMOConfiguration(
        slotElectrons,
        ordering,
        useSecondShell,
        isCustomMode ? undefined : speciesMeta
      ),
    [slotElectrons, ordering, useSecondShell, isCustomMode, speciesMeta]
  );

  // Group slots by energyRank descending for visual MO ladder (highest energy at top!)
  const ranksDescending = useMemo(() => {
    const byRank = new Map<number, typeof slots>();
    for (const s of slots) {
      const arr = byRank.get(s.energyRank) ?? [];
      arr.push(s);
      byRank.set(s.energyRank, arr);
    }
    return Array.from(byRank.entries()).sort((a, b) => b[0] - a[0]);
  }, [slots]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Valence Bond Theory accurately predicts shapes, yet it fails dramatically on liquid{' '}
          <InlineMath math={String.raw`\text{O}_2`} />: VBT pairs all electrons cleanly (
          <InlineMath math={String.raw`\ddot{\text{O}}=\ddot{\text{O}}`} />), predicting
          diamagnetism—whereas liquid oxygen clings strongly between magnet poles! In 1932, Hund
          and Mulliken solved this with <strong>Molecular Orbital Theory (MOT)</strong>: valence
          atomic orbitals across the <em>entire molecule</em> linearly combine (LCAO) into
          delocalized <strong>bonding (<InlineMath math={String.raw`\psi_{\text{BMO}} = \psi_A + \psi_B`} />)</strong>{' '}
          and higher-energy <strong>antibonding (<InlineMath math={String.raw`\psi_{\text{ABMO}} = \psi_A - \psi_B`} />)</strong>{' '}
          molecular orbitals.
        </p>

        <BlockMath math={String.raw`\text{Bond Order} = \frac{N_b - N_a}{2}`} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">
              s–p Mixing Regime (<InlineMath math={String.raw`\text{Li}_2 \text{ to } \text{N}_2`} />)
            </div>
            <p className="text-xs text-white/80">
              Because <InlineMath math={String.raw`2s`} /> and <InlineMath math={String.raw`2p`} />{' '}
              sit close in energy for lighter Period-2 atoms, <InlineMath math={String.raw`\sigma_{2s}`} />{' '}
              and <InlineMath math={String.raw`\sigma_{2p_z}`} /> repel each other in energy—pushing{' '}
              <InlineMath math={String.raw`\sigma_{2p_z}`} /> <strong>above</strong> the degenerate{' '}
              <InlineMath math={String.raw`\pi_{2p_x} = \pi_{2p_y}`} /> pair! That makes{' '}
              <InlineMath math={String.raw`\text{B}_2`} /> paramagnetic and{' '}
              <InlineMath math={String.raw`\text{C}_2`} /> purely <InlineMath math={String.raw`\pi`} />-bonded.
            </p>
          </div>
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">
              Weak Mixing Regime (<InlineMath math={String.raw`\text{O}_2, \text{F}_2, \text{Ne}_2`} />)
            </div>
            <p className="text-xs text-white/80">
              Higher nuclear charge lowers <InlineMath math={String.raw`2s`} /> sharply away from{' '}
              <InlineMath math={String.raw`2p`} />, shrinking <InlineMath math={String.raw`s\text{–}p`} />{' '}
              mixing so <InlineMath math={String.raw`\sigma_{2p_z}`} /> drops back <strong>below</strong>{' '}
              <InlineMath math={String.raw`\pi_{2p}`} />! Then <InlineMath math={String.raw`\text{O}_2`} />’s
              last two electrons enter degenerate <InlineMath math={String.raw`\pi^*_{2p_x}^1\,\pi^*_{2p_y}^1`} />{' '}
              with parallel spins (Hund’s rule) → paramagnetic!
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 13 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Interactive Laboratory 13
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              MO Energy Diagram, Filling Rule & Bond Order Calculator
            </h3>
          </div>
          <button
            type="button"
            onClick={handleAutoFill}
            className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-xs font-semibold text-emerald-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Auto-Fill Ground State
          </button>
        </div>

        {/* Species Selector */}
        <div className="flex flex-wrap gap-1.5">
          {MO_SPECIES_CATALOG.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => selectSpecies(sp.id)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                !isCustomMode && speciesId === sp.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {sp.formula}
            </button>
          ))}
        </div>

        {useSecondShell && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-white/60">2p Energy Ladder:</span>
            <button
              type="button"
              onClick={() => toggleOrdering('pi-2p-below-sigma')}
              className={`px-3 py-1 rounded-lg border cursor-pointer font-mono ${
                ordering === 'pi-2p-below-sigma'
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              Z ≤ 7 (π2p &lt; σ2pz)
            </button>
            <button
              type="button"
              onClick={() => toggleOrdering('sigma-2p-below-pi')}
              className={`px-3 py-1 rounded-lg border cursor-pointer font-mono ${
                ordering === 'sigma-2p-below-pi'
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              Z ≥ 8 (σ2pz &lt; π2p)
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start bg-[#060916] rounded-2xl border border-white/10 p-4">
          {/* Interactive Energy Ladder */}
          <div className="lg:col-span-7 space-y-2.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-mono flex justify-between">
              <span>Energy Ladder (click − / + to customize electrons)</span>
              <span>Total: {evalResult.totalValenceElectrons} e⁻</span>
            </div>
            <div className="space-y-2">
              {ranksDescending.map(([rank, group]) => (
                <div
                  key={rank}
                  className={`grid gap-2 ${group.length === 2 ? 'grid-cols-2' : 'grid-cols-1 max-w-[260px] mx-auto w-full'}`}
                >
                  {group.map((slot) => {
                    const count = slotElectrons[slot.id] ?? 0;
                    return (
                      <div
                        key={slot.id}
                        className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2 ${
                          slot.isBonding
                            ? 'bg-cyan-500/[0.06] border-cyan-500/25'
                            : 'bg-rose-500/[0.06] border-rose-500/25'
                        }`}
                      >
                        <div>
                          <div
                            className={`text-xs font-mono font-bold ${
                              slot.isBonding ? 'text-cyan-300' : 'text-rose-300'
                            }`}
                          >
                            {slot.label}
                          </div>
                          <div className="text-[10px] text-white/50">
                            {slot.isBonding ? 'Bonding' : 'Antibonding'}
                          </div>
                        </div>

                        <div className="text-base font-mono font-bold tracking-wider text-amber-300 min-w-[38px] text-center">
                          {count === 0 ? '—' : count === 1 ? '↑' : '↑↓'}
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleSlotStep(slot.id, -1)}
                            disabled={count <= 0}
                            className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white font-bold text-xs cursor-pointer"
                          >
                            −
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSlotStep(slot.id, 1)}
                            disabled={count >= 2}
                            className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white font-bold text-xs cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Live MO Calculation Output */}
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
                <div className="text-slate-400">Bond Order</div>
                <div className="text-2xl font-bold font-mono text-amber-300 mt-0.5">
                  {evalResult.bondOrder.toFixed(1).replace(/\.0$/, '')}
                </div>
                <div className="text-[11px] font-mono text-white/55">
                  (Nb={evalResult.bondingElectrons} − Na={evalResult.antibondingElectrons})/2
                </div>
              </div>

              <div
                className={`rounded-xl border p-3 ${
                  evalResult.unpairedElectrons > 0
                    ? 'bg-violet-500/15 border-violet-400/35 text-violet-200'
                    : 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                }`}
              >
                <div className="text-white/70">Magnetic Behavior</div>
                <div className="text-base font-bold mt-1">{evalResult.magnetism}</div>
                <div className="text-[11px] font-mono opacity-80">
                  {evalResult.unpairedElectrons} unpaired e⁻
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-1.5">
              <div className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                MO Configuration
              </div>
              <div className="font-mono text-cyan-200 break-words">{evalResult.configString}</div>
            </div>

            <div
              className={`rounded-xl border p-3.5 ${
                evalResult.isGroundStateValid
                  ? 'bg-emerald-500/[0.06] border-emerald-500/25 text-emerald-100'
                  : 'bg-amber-500/[0.08] border-amber-400/35 text-amber-100'
              }`}
            >
              <strong className="block mb-1">Diagnostics:</strong>
              {evalResult.diagnosticNote}
              {!isCustomMode && (
                <p className="mt-1.5 text-white/75 border-t border-white/10 pt-1.5">
                  {speciesMeta.note}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <SolvedExampleCard
          title="Worked Example 03 — MO Bond Order, Stability & Magnetism of O₂, O₂⁺, O₂⁻, and O₂²⁻"
          principle="BO = (Nb − Na)/2 and Hund's rule in π*2p"
          problem={String.raw`Arrange $\text{O}_2^+$, $\text{O}_2$, $\text{O}_2^-$, and $\text{O}_2^{2-}$ in decreasing order of bond dissociation energy and classify each as paramagnetic or diamagnetic.`}
          steps={[
            {
              label: 'Step 1 · Ground-State O₂ (12 valence e⁻)',
              content: String.raw`For $Z=8$, $\sigma_{2p_z}$ lies below $\pi_{2p}$. Filling 12 valence electrons ends at $\pi^*_{2p_x}{}^1\pi^*_{2p_y}{}^1$, giving $\text{BO}(\text{O}_2)=\frac{8-4}{2}=2.0$ with $2$ unpaired electrons (paramagnetic).`,
            },
            {
              label: 'Step 2 · Compare O₂⁺, O₂⁻, and O₂²⁻',
              content: String.raw`Removing $1e^-$ from $\pi^*$ gives $\text{BO}(\text{O}_2^+)=\frac{8-3}{2}=2.5$; adding $1e^-$ or $2e^-$ into $\pi^*$ gives $\text{BO}(\text{O}_2^-)=\frac{8-5}{2}=1.5$ and $\text{BO}(\text{O}_2^{2-})=\frac{8-6}{2}=1.0$.`,
            },
            {
              label: 'Step 3 · Rank Stability & Unpaired Spins',
              content: String.raw`Bond dissociation energy tracks Bond Order: $\text{O}_2^+ > \text{O}_2 > \text{O}_2^- > \text{O}_2^{2-}$. Unpaired counts are $\text{O}_2^+(1)$, $\text{O}_2(2)$, $\text{O}_2^-(1)$ (paramagnetic), and $\text{O}_2^{2-}(0)$ (diamagnetic).`,
            },
          ]}
          answer={String.raw`Stability/Energy: $\text{O}_2^+ > \text{O}_2 > \text{O}_2^- > \text{O}_2^{2-}$; only $\text{O}_2^{2-}$ is diamagnetic.`}
        />
      </section>

      <ModuleFooter
        currentIndex={12}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Molecular Orbital Theory assigns electrons to delocalized bonding and antibonding orbitals across the whole molecule; s–p mixing flips σ2pz above π2p for Li₂–N₂, cleanly predicting bond orders, fractional ions, C₂’s double π bond, and O₂’s paramagnetism."
      />
    </article>
  );
};
