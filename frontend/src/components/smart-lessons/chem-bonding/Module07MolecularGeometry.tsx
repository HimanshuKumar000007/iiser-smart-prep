import React, { useMemo, useState } from 'react';
import { Box } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import {
  VSEPR_3D_STRUCTURES,
  angleBetweenVectorsDeg,
} from './bondingEngine';
import { Molecule3DViewport } from './Molecule3DViewport';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module07MolecularGeometry: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>('CH4');

  const active = useMemo(
    () => VSEPR_3D_STRUCTURES.find((s) => s.id === selectedId) ?? VSEPR_3D_STRUCTURES[3],
    [selectedId]
  );

  // Live geometric verification: compute exact angle from central atom to first two bonded atoms
  const computedFirstAngle = useMemo(() => {
    if (active.atoms.length < 3) return null;
    const c = active.atoms[0].pos;
    const a1 = active.atoms[1].pos;
    const a2 = active.atoms[2].pos;
    return angleBetweenVectorsDeg(
      { x: a1.x - c.x, y: a1.y - c.y, z: a1.z - c.z },
      { x: a2.x - c.x, y: a2.y - c.y, z: a2.z - c.z }
    );
  }, [active]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Let’s translate VSEPR into the complete 3D geometry atlas of all{' '}
          <strong>13 fundamental molecular shapes</strong> (<InlineMath math={String.raw`\text{SN}=2\text{ to }6`} />).
          Orbit each molecule below in 3D, toggle lone-pair clouds on and off, inspect bond dipoles,
          and compare <strong>ideal polyhedral angles</strong> against <strong>measured bond angles</strong>.
        </p>
      </section>

      {/* Interactive Lab 7: Full 13-Shape 3D Molecular Geometry Viewer */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <Box className="w-3.5 h-3.5" />
            Interactive Laboratory 07
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            Complete 13-Species 3D Molecular Geometry Viewer
          </h3>
        </div>

        {/* Grouped 13-molecule picker */}
        <div className="flex flex-wrap gap-1.5">
          {VSEPR_3D_STRUCTURES.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => setSelectedId(sp.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                selectedId === sp.id
                  ? 'bg-amber-500 text-black border-amber-400 shadow'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {sp.formula} <span className="opacity-65 font-normal">({sp.vseprClass})</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <Molecule3DViewport
              structure={active}
              initialShowLonePairs={true}
              initialShowDipoles={false}
              highlightAxialEquatorial={active.stericNumber === 5}
              heightClass="h-[340px] sm:h-[380px]"
            />
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-2xl bg-[#060916] border border-white/10 p-4 space-y-2.5">
              <div className="text-base font-bold text-white">{active.name}</div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Steric Formula</div>
                  <div className="font-mono font-bold text-cyan-300 mt-0.5">
                    {active.vseprClass} (SN={active.stericNumber})
                  </div>
                </div>
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Textbook Hybrid Label</div>
                  <div className="font-mono font-bold text-amber-300 mt-0.5">
                    {active.hybridisationLabel}
                  </div>
                </div>
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Electron Domain</div>
                  <div className="font-semibold text-white mt-0.5">{active.electronGeometry}</div>
                </div>
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Molecular Shape</div>
                  <div className="font-semibold text-emerald-300 mt-0.5">{active.molecularShape}</div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">Ideal Polyhedral Angle:</span>
                  <span className="font-mono text-white">{active.idealAngles}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Experimental Angle:</span>
                  <span className="font-mono text-amber-200">{active.measuredAngles}</span>
                </div>
                {computedFirstAngle !== null && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">3D Vector Model Check (∠1–C–2):</span>
                    <span className="font-mono text-cyan-300">{computedFirstAngle.toFixed(2)}°</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-400">Molecular Dipole Moment:</span>
                  <span className="font-mono font-bold text-white">
                    {active.dipoleDebye === 0 ? '0.00 D (Non-polar)' : `${active.dipoleDebye.toFixed(2)} D (Polar)`}
                  </span>
                </div>
              </div>
            </div>

            <p className="rounded-xl bg-white/[0.025] border border-white/10 p-3.5 text-white/80">
              {active.repulsionNote}
            </p>
          </div>
        </div>

        {/* Complete Quick-Reference Atlas Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-xs text-left">
            <thead className="bg-white/[0.04] text-slate-400 font-mono">
              <tr>
                <th className="py-2 px-3">Class</th>
                <th className="py-2 px-3">bp / lp</th>
                <th className="py-2 px-3">Electron Geometry</th>
                <th className="py-2 px-3">Molecular Shape</th>
                <th className="py-2 px-3">Example & Angles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {VSEPR_3D_STRUCTURES.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => setSelectedId(row.id)}
                  className={`cursor-pointer transition-colors ${
                    selectedId === row.id ? 'bg-amber-500/15' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <td className="py-1.5 px-3 font-mono font-bold text-cyan-300">{row.vseprClass}</td>
                  <td className="py-1.5 px-3 font-mono">{row.bpCount} / {row.lpCount}</td>
                  <td className="py-1.5 px-3 text-white/75">{row.electronGeometry}</td>
                  <td className="py-1.5 px-3 font-semibold text-white">{row.molecularShape}</td>
                  <td className="py-1.5 px-3 font-mono text-amber-200">{row.formula} ({row.measuredAngles})</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="All 13 core VSEPR shapes follow deterministically from counting central bp + lp domains, placing lone pairs in the lowest-repulsion positions (equatorial in TBP, trans in AB₄E₂), and observing only nuclear positions."
      />
    </article>
  );
};
