import React, { useMemo, useState } from 'react';
import { Cpu, AlertTriangle } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { VSEPR_3D_STRUCTURES, getHybridComposition } from './bondingEngine';
import { Molecule3DViewport } from './Molecule3DViewport';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

const HYPERVALENT_IDS = ['PCl5', 'SF4', 'ClF3', 'XeF2', 'SF6', 'BrF5', 'XeF4'];

export const Module11HybridDOrbitals: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>('PCl5');

  const speciesList = useMemo(
    () => VSEPR_3D_STRUCTURES.filter((s) => HYPERVALENT_IDS.includes(s.id)),
    []
  );
  const active = useMemo(
    () => speciesList.find((s) => s.id === selectedId) ?? speciesList[0],
    [speciesList, selectedId]
  );

  const comp = useMemo(
    () => getHybridComposition(active.stericNumber === 5 ? 'sp3d' : 'sp3d2'),
    [active.stericNumber]
  );

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Elements from Period 3 onward (<InlineMath math={String.raw`\text{P}, \text{S}, \text{Cl}, \text{Br}, \text{Xe}`} />)
          frequently bind 5 or 6 electron pairs around the central atom (steric numbers 5 and 6).
          Classical Valence Bond textbooks label these geometries{' '}
          <strong><InlineMath math={String.raw`sp^3d`} /></strong> (trigonal bipyramidal, mixing{' '}
          <InlineMath math={String.raw`s + p_x + p_y + p_z + d_{z^2}`} />) and{' '}
          <strong><InlineMath math={String.raw`sp^3d^2`} /></strong> (octahedral, adding{' '}
          <InlineMath math={String.raw`d_{x^2-y^2}`} /> and <InlineMath math={String.raw`d_{z^2}`} />).
          At the IISER level, you need both mastery of these classical labels and the real quantum
          physics behind them!
        </p>

        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.05] p-5 space-y-2 text-sm">
          <div className="flex items-center gap-2 font-bold text-amber-300">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            Modern Quantum Chemistry vs Textbook d-Orbital Promotion
          </div>
          <p>
            In main-group Period-3+ molecules like <InlineMath math={String.raw`\text{PCl}_5`} />{' '}
            and <InlineMath math={String.raw`\text{SF}_6`} />, outer <InlineMath math={String.raw`3d`} />{' '}
            orbitals lie much higher in energy than <InlineMath math={String.raw`3s/3p`} />. High-accuracy
            ab initio calculations show minimal <InlineMath math={String.raw`3d`} /> bonding participation!
            Instead:
          </p>
          <ul className="list-disc list-inside space-y-1 text-white/85">
            <li>
              <strong>Equatorial plane (<InlineMath math={String.raw`\text{PCl}_5`} />):</strong>{' '}
              three normal <InlineMath math={String.raw`sp^2`} /> <InlineMath math={String.raw`2c\text{-}2e`} />{' '}
              bonds (<InlineMath math={String.raw`204\text{ pm}`} />).
            </li>
            <li>
              <strong>Axial spine:</strong> an unhybridized <InlineMath math={String.raw`3p_z`} />{' '}
              orbital forms a <strong>three-center four-electron (<InlineMath math={String.raw`3c\text{-}4e`} />)</strong>{' '}
              delocalized bond with two axial <InlineMath math={String.raw`\text{Cl}`} /> ligands—giving
              each axial bond a formal bond order of <InlineMath math={String.raw`0.5`} /> and neatly
              explaining why axial bonds (<InlineMath math={String.raw`219\text{ pm}`} />) are longer
              and weaker!
            </li>
          </ul>
          <p className="text-xs text-amber-200/80 pt-1">
            Exam rule: use <code>sp³d</code> / <code>sp³d²</code> whenever a question asks for the
            NCERT/VBT hybridisation label of SN = 5 or SN = 6 main-group species, while remembering
            the 3c-4e MO explanation for conceptual IISER questions. (Note: true <InlineMath math={String.raw`d`} />{' '}
            orbital participation IS crucial in transition-metal complexes like <InlineMath math={String.raw`[\text{Fe(CN)}_6]^{4-}`} />!)
          </p>
        </div>
      </section>

      {/* Interactive Lab 11 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            Interactive Laboratory 11
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            SN = 5 & SN = 6 Expanded-Valence Geometry Simulator
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {speciesList.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => setSelectedId(sp.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                selectedId === sp.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {sp.formula} (SN={sp.stericNumber})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <Molecule3DViewport
              structure={active}
              initialShowLonePairs={true}
              highlightAxialEquatorial={true}
              heightClass="h-[330px]"
            />
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#060916] border border-white/10 p-4 space-y-2">
              <div className="text-base font-bold text-white">{active.name}</div>
              <div className="flex justify-between">
                <span className="text-slate-400">Textbook Label:</span>
                <span className="font-mono text-amber-300 font-bold">{comp.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Molecular Shape:</span>
                <span className="font-semibold text-cyan-300">{active.molecularShape}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Angles:</span>
                <span className="font-mono text-white">{active.measuredAngles}</span>
              </div>
              <p className="text-white/75 pt-2 border-t border-white/10">{comp.modernNote}</p>
            </div>

            <div className="rounded-xl bg-cyan-500/[0.06] border border-cyan-400/25 p-4 space-y-1.5">
              <div className="font-bold text-cyan-300">Bent’s Rule in Trigonal Bipyramids</div>
              <p className="text-white/80">
                In mixed TBP molecules like <InlineMath math={String.raw`\text{PCl}_3\text{F}_2`} />,
                more electronegative substituents (<InlineMath math={String.raw`\text{F}`} />) occupy
                the <InlineMath math={String.raw`p`} />-rich <strong>axial sites</strong> (yellow rim),
                leaving less electronegative groups (<InlineMath math={String.raw`\text{Cl}`} />) and
                lone pairs in the <InlineMath math={String.raw`s`} />-rich <strong>equatorial plane</strong> (cyan rim).
              </p>
            </div>
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Steric-number-5 and -6 species form trigonal bipyramidal and octahedral frameworks; axial/equatorial nonequivalence in TBP drives Bent’s rule and reflects 3c-4e bonding more closely than literal 3d promotion."
      />
    </article>
  );
};
