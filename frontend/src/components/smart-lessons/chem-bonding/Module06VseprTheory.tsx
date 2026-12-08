import React, { useMemo, useState } from 'react';
import { Orbit } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { VSEPR_3D_STRUCTURES } from './bondingEngine';
import { Molecule3DViewport } from './Molecule3DViewport';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module06VseprTheory: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [stericNumber, setStericNumber] = useState<number>(5);
  const [lpCount, setLpCount] = useState<number>(1);

  const validForSN = useMemo(
    () => VSEPR_3D_STRUCTURES.filter((m) => m.stericNumber === stericNumber),
    [stericNumber]
  );

  const selectedStruct = useMemo(() => {
    const match = validForSN.find((m) => m.lpCount === lpCount);
    return match ?? validForSN[0];
  }, [validForSN, lpCount]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Lewis structures are flat 2D electron maps—they cannot tell you why{' '}
          <InlineMath math={String.raw`\text{CO}_2`} /> is straight (<InlineMath math={String.raw`180^\circ`} />)
          while <InlineMath math={String.raw`\text{H}_2\text{O}`} /> is bent (<InlineMath math={String.raw`104.5^\circ`} />).
          Sidgwick–Powell (1940) and Gillespie–Nyholm (1957) solved this with{' '}
          <strong>VSEPR Theory</strong> (Valence Shell Electron Pair Repulsion): electron domains
          around a central atom repel one another and automatically settle into the 3D arrangement
          that minimizes total electrostatic and Pauli repulsion.
        </p>

        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.05] p-5 space-y-2.5 text-sm">
          <div className="font-bold text-amber-300">The 4 Core Postulates of VSEPR</div>
          <ol className="list-decimal list-inside space-y-1.5">
            <li>
              <strong>Steric Number sets the Electron-Domain Geometry:</strong> Both bond pairs (bp)
              and lone pairs (lp) on the central atom determine the base framework.
            </li>
            <li>
              <strong>Repulsion Hierarchy:</strong> A lone pair is held by only one nucleus, so its
              electron cloud swells angularly wider than a bond pair pinched between two nuclei:
              <span className="block font-mono text-amber-200 mt-1">
                lp–lp repulsion &gt; lp–bp repulsion &gt; bp–bp repulsion
              </span>
            </li>
            <li>
              <strong>Multiple Bonds = 1 Steric Domain:</strong> A double or triple bond occupies
              a single directional domain (though with slightly higher electron density than a single
              bond, widening adjacent angles as in <InlineMath math={String.raw`\text{H}_2\text{C=O}`} />).
            </li>
            <li>
              <strong>Electron Geometry ≠ Molecular Shape when lp &gt; 0:</strong> Molecular shape
              describes only the positions of <em>nuclei</em>, never the invisible lone pairs!
            </li>
          </ol>
        </div>
      </section>

      {/* Interactive Lab 6 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Orbit className="w-3.5 h-3.5" />
              Interactive Laboratory 06
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Electron Pair Repulsion Sandbox (SN = 2 to 6)
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-white/60 block">
              Steric Number (Total e⁻ Domains)
            </span>
            <div className="flex gap-1.5">
              {[2, 3, 4, 5, 6].map((sn) => (
                <button
                  key={sn}
                  type="button"
                  onClick={() => {
                    setStericNumber(sn);
                    setLpCount(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                    stericNumber === sn
                      ? 'bg-amber-500 text-black border-amber-400'
                      : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                  }`}
                >
                  SN = {sn}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-white/60 block">
              Replace Bond Pair with Lone Pair (lp)
            </span>
            <div className="flex gap-1.5">
              {validForSN.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => setLpCount(sp.lpCount)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                    selectedStruct.lpCount === sp.lpCount
                      ? 'bg-cyan-500 text-black border-cyan-400'
                      : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                  }`}
                >
                  {sp.lpCount} lp ({sp.vseprClass})
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <Molecule3DViewport
              structure={selectedStruct}
              initialShowLonePairs={true}
              highlightAxialEquatorial={stericNumber === 5}
              heightClass="h-[310px]"
            />
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#060916] border border-white/10 p-3.5 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Benchmark Example:</span>
                <span className="font-mono font-bold text-white">{selectedStruct.formula}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Electron Geometry:</span>
                <span className="font-semibold text-cyan-300">{selectedStruct.electronGeometry}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Molecular Shape:</span>
                <span className="font-semibold text-amber-300">{selectedStruct.molecularShape}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Ideal / Actual Angle:</span>
                <span className="font-mono text-white">{selectedStruct.measuredAngles}</span>
              </div>
            </div>

            <div className="rounded-xl bg-amber-500/[0.06] border border-amber-400/25 p-3.5 text-white/85 leading-relaxed">
              <strong className="text-amber-300 block mb-1">Repulsion Mechanism:</strong>
              {selectedStruct.repulsionNote}
            </div>

            {stericNumber === 5 && (
              <div className="rounded-xl bg-cyan-500/[0.06] border border-cyan-400/25 p-3.5 text-white/85 space-y-1">
                <strong className="text-cyan-300 block">Why TBP Lone Pairs Are ALWAYS Equatorial:</strong>
                <p>
                  • Equatorial site: only <strong>two</strong> strong 90° interactions (plus two 120°).<br />
                  • Axial site: <strong>three</strong> strong 90° interactions.<br />
                  Minimizing 90° clashes places every lone pair in the equatorial plane!
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Steric number fixes the base electron-domain polyhedron, while the lp–lp > lp–bp > bp–bp repulsion hierarchy compresses bond angles and dictates site preferences (such as equatorial lone pairs in trigonal bipyramids)."
      />
    </article>
  );
};
