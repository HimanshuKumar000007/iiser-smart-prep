import React, { useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { LIGAND_REGISTRY, LigandDef } from './coordinationEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module02LigandsTerms: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [search, setSearch] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>('EDTA');
  const [ambiModeIdx, setAmbiModeIdx] = useState<number>(0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return LIGAND_REGISTRY;
    return LIGAND_REGISTRY.filter(
      (l) =>
        l.formula.toLowerCase().includes(q) ||
        l.name.toLowerCase().includes(q) ||
        l.aliases.some((a) => a.toLowerCase().includes(q))
    );
  }, [search]);

  const active: LigandDef = useMemo(
    () => LIGAND_REGISTRY.find((l) => l.id === selectedId) ?? LIGAND_REGISTRY[0],
    [selectedId]
  );

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          In any coordination complex, a central metal atom or ion acts as a Lewis acid (electron-pair
          acceptor) surrounded by molecules or ions called <strong>ligands</strong> that bind through
          specific <strong>donor atoms</strong>. Coordination entities may be cationic (
          <InlineMath math={String.raw`[\text{Co(NH}_3)_6]^{3+}`} />), anionic (
          <InlineMath math={String.raw`[\text{Fe(CN)}_6]^{4-}`} />), or neutral (
          <InlineMath math={String.raw`[\text{Ni(CO)}_4]`} />), and classified as{' '}
          <strong>homoleptic</strong> (identical ligands only) or <strong>heteroleptic</strong>{' '}
          (mixed ligands, e.g. <InlineMath math={String.raw`[\text{Co(NH}_3)_4\text{Cl}_2]^+`} />).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4 space-y-1">
            <div className="font-bold text-cyan-300">Denticity</div>
            <p className="text-white/80">
              Number of donor sites on <strong>one ligand</strong> simultaneously bound to the{' '}
              <strong>same</strong> metal atom (monodentate = 1, bidentate = 2 like{' '}
              <code>en</code> / <InlineMath math={String.raw`\text{C}_2\text{O}_4^{2-}`} />,
              hexadentate = 6 like <InlineMath math={String.raw`\text{EDTA}^{4-}`} />).
            </p>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-1">
            <div className="font-bold text-amber-300">Ambidentate ≠ Bidentate!</div>
            <p className="text-white/80">
              <InlineMath math={String.raw`\text{NO}_2^-`} /> (binds via N <em>or</em> O) and{' '}
              <InlineMath math={String.raw`\text{SCN}^-`} /> (via S <em>or</em> N) coordinate through{' '}
              <strong>one donor atom at a time</strong>—making them monodentate with two alternative
              donor atoms!
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4 space-y-1">
            <div className="font-bold text-emerald-300">Chelation vs Bridging (μ)</div>
            <p className="text-white/80">
              Polydentate ligands gripping the <em>same</em> metal close a <strong>chelate ring</strong>,
              whereas a bridging ligand (<InlineMath math={String.raw`\mu`} />) links <em>two different</em>{' '}
              metal centres.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 02 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Interactive Laboratory 02
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Interactive Ligand Library &amp; Denticity Explorer
            </h3>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter ligand (e.g. EDTA, en, SCN)..."
            className="px-3 py-1.5 rounded-xl bg-[#060916] border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-amber-400"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {filtered.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                setSelectedId(l.id);
                setAmbiModeIdx(0);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                selectedId === l.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {l.formula}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#060916] rounded-2xl border border-white/10 p-4 text-xs">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-bold font-mono text-white">{active.formula}</div>
                <div className="text-sm text-cyan-300 font-semibold">
                  IUPAC name: {active.name}
                  {active.legacyName && (
                    <span className="text-white/50 font-normal"> (older: {active.legacyName})</span>
                  )}
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 font-mono text-amber-200 font-bold">
                Charge: {active.charge > 0 ? `+${active.charge}` : active.charge}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono">
              <div className="rounded-lg bg-white/[0.03] p-2.5">
                <div className="text-slate-400">Default Denticity</div>
                <div className="text-white font-bold">{active.defaultDenticity}</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] p-2.5">
                <div className="text-slate-400">Donor Atom(s)</div>
                <div className="text-emerald-300 font-bold">{active.donorAtoms.join(', ')}</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] p-2.5">
                <div className="text-slate-400">Chelation</div>
                <div className="text-white font-bold">{active.isChelating ? 'Yes (chelate rings)' : 'No'}</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] p-2.5">
                <div className="text-slate-400">Ambidentate</div>
                <div className="text-white font-bold">{active.isAmbidentate ? 'Yes (dual donor)' : 'No'}</div>
              </div>
            </div>

            {active.chelateNote && (
              <p className="text-emerald-200/90 bg-emerald-500/[0.06] border border-emerald-400/25 rounded-xl p-3">
                {active.chelateNote}
              </p>
            )}
          </div>

          {/* Right: Donor Highlighting Schematic */}
          <div className="lg:col-span-6 rounded-xl bg-white/[0.025] border border-white/10 p-4 flex flex-col justify-between space-y-3">
            <div className="font-bold text-indigo-300 uppercase tracking-wider text-[11px]">
              Donor Attachment Mode Visualizer
            </div>

            {active.ambidentateModes ? (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {active.ambidentateModes.map((m, i) => (
                    <button
                      key={m.label}
                      type="button"
                      onClick={() => setAmbiModeIdx(i)}
                      className={`px-2.5 py-1 rounded-lg border cursor-pointer font-mono ${
                        ambiModeIdx === i
                          ? 'bg-cyan-500 text-black border-cyan-400 font-bold'
                          : 'bg-white/5 text-white/75 border-white/10'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <div className="rounded-xl bg-black/40 p-3 space-y-1 font-mono">
                  <div className="text-white font-bold">
                    Selected Mode: {active.ambidentateModes[ambiModeIdx].label}
                  </div>
                  <div className="text-amber-300">
                    Active Donor Atom: {active.ambidentateModes[ambiModeIdx].donor} (Actual Denticity = 1)
                  </div>
                  <div className="text-cyan-300">
                    Systematic κ Name: {active.ambidentateModes[ambiModeIdx].iupacName}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-black/40 p-4 space-y-2">
                <div className="font-mono text-white font-bold">
                  Coordinated Donor Sites ({active.defaultDenticity} active bond{active.defaultDenticity > 1 ? 's' : ''} → M):
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.donorAtoms.slice(0, active.defaultDenticity).map((d, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 font-mono font-bold"
                    >
                      Site {i + 1}: :{d} → M
                    </span>
                  ))}
                </div>
                <p className="text-white/65">
                  Multiplicative prefix in IUPAC names:{' '}
                  <strong className="text-amber-300">
                    {active.needsBisTrisPrefix ? 'bis / tris / tetrakis (with parentheses)' : 'di / tri / tetra'}
                  </strong>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Ligand charge and denticity are independent variables: neutral ethylenediamine (en, charge 0) occupies 2 coordination sites while anionic chloride (Cl⁻, charge −1) occupies 1, and ambidentate ligands switch between alternative single donor atoms."
      />
    </article>
  );
};
