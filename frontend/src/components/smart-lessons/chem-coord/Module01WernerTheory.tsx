import React, { useMemo, useState } from 'react';
import { Atom } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { Coordination3DViewport, CoordSiteVisual } from './Coordination3DViewport';
import { OCTAHEDRAL_SITES, WERNER_COBALT_SERIES } from './coordinationEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module01WernerTheory: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>('w2');

  const compound = useMemo(
    () => WERNER_COBALT_SERIES.find((w) => w.id === selectedId) ?? WERNER_COBALT_SERIES[0],
    [selectedId]
  );

  const sites: CoordSiteVisual[] = useMemo(() => {
    const arr: CoordSiteVisual[] = [];
    for (let i = 0; i < 6; i++) {
      const isCl = i < compound.coordinatedCl;
      arr.push({
        label: isCl ? 'Cl⁻' : 'NH₃',
        color: isCl ? '#34d399' : '#60a5fa',
        pos: {
          x: OCTAHEDRAL_SITES[i].x * 1.25,
          y: OCTAHEDRAL_SITES[i].y * 1.25,
          z: OCTAHEDRAL_SITES[i].z * 1.25,
        },
        highlight: isCl,
      });
    }
    return arr;
  }, [compound]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          In the late nineteenth century, chemists were puzzled by crystalline cobalt(III)–ammonia
          salts such as <InlineMath math={String.raw`\text{CoCl}_3\cdot 6\text{NH}_3`} /> and{' '}
          <InlineMath math={String.raw`\text{CoCl}_3\cdot 4\text{NH}_3`} />: why would neutral,
          already saturated molecules combine further—and why did cold aqueous{' '}
          <InlineMath math={String.raw`\text{AgNO}_3`} /> precipitate all 3 chlorides from one
          compound, yet only 1 chloride from another? In 1893, Alfred Werner solved this puzzle with
          a dual-valency model that earned the 1913 Nobel Prize in Chemistry.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 space-y-2">
            <div className="font-bold text-cyan-300">Double Salts vs Coordination Compounds</div>
            <p className="text-white/85">
              • <strong>Double salts</strong> like Mohr’s salt (
              <InlineMath math={String.raw`\text{FeSO}_4\cdot(\text{NH}_4)_2\text{SO}_4\cdot 6\text{H}_2\text{O}`} />
              ) or potash alum dissociate completely into simple constituent ions in water.<br />
              • <strong>Coordination compounds</strong> like{' '}
              <InlineMath math={String.raw`\text{K}_4[\text{Fe(CN)}_6]`} /> retain a distinct complex
              entity (<InlineMath math={String.raw`[\text{Fe(CN)}_6]^{4-}`} />) rather than breaking
              completely into free <InlineMath math={String.raw`\text{Fe}^{2+}`} /> and{' '}
              <InlineMath math={String.raw`\text{CN}^-`} /> ions (though weak equilibria/ligand
              substitution can still occur).
            </p>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-5 space-y-2">
            <div className="font-bold text-amber-300">Werner’s Two Valencies</div>
            <p className="text-white/85">
              1. <strong>Primary valency (= oxidation state):</strong> ionizable, non-directional,
              satisfied by negative ions (e.g. <InlineMath math={String.raw`+3`} /> in Co(III)).<br />
              2. <strong>Secondary valency (= coordination number):</strong> non-ionizable,{' '}
              <strong>directional in 3D space</strong> (<InlineMath math={String.raw`\text{CN}=6`} />{' '}
              octahedral here), satisfied by neutral molecules or anions. An inner{' '}
              <InlineMath math={String.raw`\text{Cl}^-`} /> satisfies <em>both</em>!
            </p>
          </div>
        </div>

        <BlockMath
          math={String.raw`\text{Werner Series: } \text{Primary valency (Co)} = +3,\qquad \text{Secondary valency (CN)} = 6`}
        />
      </section>

      {/* Interactive Lab 01 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Atom className="w-3.5 h-3.5" />
              Interactive Laboratory 01
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Werner Coordination Theory Explorer (Cobalt(III) Series)
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {WERNER_COBALT_SERIES.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setSelectedId(w.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                  selectedId === w.id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {w.formula}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6">
            <Coordination3DViewport
              title={`${compound.formula} — Octahedral Secondary Sphere`}
              metalSymbol="Co"
              sites={sites}
              showOctahedralFaces={true}
              heightClass="h-[290px]"
            />
          </div>

          <div className="lg:col-span-6 space-y-3 text-xs">
            <div className="rounded-xl bg-[#060916] border border-white/10 p-4 space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-base font-bold font-mono text-white">{compound.formula}</span>
                <span className="font-mono text-amber-300">{compound.composition}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono">
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Primary / Secondary</div>
                  <div className="text-cyan-300 font-bold">+3 / CN = 6</div>
                </div>
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Entity Charge</div>
                  <div className="text-white font-bold">
                    {compound.entityCharge === 0 ? '0 (Neutral)' : `+${compound.entityCharge}`}
                  </div>
                </div>
                <div className="rounded-lg bg-emerald-500/10 border border-emerald-400/30 p-2.5">
                  <div className="text-emerald-300">External Cl⁻ (AgCl ppt)</div>
                  <div className="text-lg font-bold text-white">
                    {compound.precipitableAgClMoles} mol / mol
                  </div>
                </div>
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Idealized Total Ions</div>
                  <div className="text-lg font-bold text-amber-300">
                    {compound.totalIonsInWater} ({compound.conductivityLevel})
                  </div>
                </div>
              </div>

              {/* Outer-sphere counterion schematic */}
              <div className="pt-2 border-t border-white/10">
                <span className="text-slate-400 block mb-1">
                  Conceptual Outer-Sphere Counterions (precipitated by Ag⁺ → AgCl):
                </span>
                <div className="flex flex-wrap gap-2">
                  {compound.externalCl === 0 ? (
                    <span className="px-2.5 py-1 rounded-md bg-white/5 text-white/55 font-mono">
                      None (non-electrolyte; all 3 Cl⁻ are bound inside sphere)
                    </span>
                  ) : (
                    Array.from({ length: compound.externalCl }).map((_, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 font-mono font-bold"
                      >
                        Cl⁻ (ionizable #{i + 1})
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Werner separated metal–ligand chemistry into non-directional primary valency (oxidation state) and directional secondary valency (coordination number), proving that coordinated anions stay inside the square-bracket sphere while counterions ionize outside."
      />
    </article>
  );
};
