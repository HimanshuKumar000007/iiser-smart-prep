import React, { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { Coordination3DViewport, CoordSiteVisual } from './Coordination3DViewport';
import { CrystalFieldDiagram } from './CrystalFieldDiagram';
import { Orbital3DViewport } from '../chem-atom-structure/Orbital3DViewport';
import { OrbitalId } from '../chem-atom-structure/orbitalMathEngine';
import {
  OCTAHEDRAL_SITES,
  SQUARE_PLANAR_SITES,
  TETRAHEDRAL_SITES,
} from './coordinationEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

const D_ORBITAL_CHOICES: { id: OrbitalId; label: string; octRole: string }[] = [
  { id: '3dx2-y2', label: 'd_x²−y²', octRole: 'Points DIRECTLY along ±x, ±y ligands (eg, +0.6 Δₒ)' },
  { id: '3dz2', label: 'd_z²', octRole: 'Points DIRECTLY along ±z ligands (eg, +0.6 Δₒ)' },
  { id: '3dxy', label: 'd_xy', octRole: 'Lobes sit BETWEEN x and y axes (t₂g, −0.4 Δₒ)' },
  { id: '3dxz', label: 'd_xz', octRole: 'Lobes sit BETWEEN x and z axes (t₂g, −0.4 Δₒ)' },
  { id: '3dyz', label: 'd_yz', octRole: 'Lobes sit BETWEEN y and z axes (t₂g, −0.4 Δₒ)' },
];

export const Module09CrystalField: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [geom, setGeom] = useState<'octahedral' | 'tetrahedral' | 'square-planar'>('octahedral');
  const [orbitalId, setOrbitalId] = useState<OrbitalId>('3dx2-y2');
  const [hypotheticalDelta, setHypotheticalDelta] = useState<number>(150);

  const sites: CoordSiteVisual[] = useMemo(() => {
    const arr =
      geom === 'octahedral'
        ? OCTAHEDRAL_SITES
        : geom === 'tetrahedral'
          ? TETRAHEDRAL_SITES
          : SQUARE_PLANAR_SITES;
    return arr.map((p) => ({
      label: 'L',
      color: '#38bdf8',
      pos: { x: p.x * 1.28, y: p.y * 1.28, z: p.z * 1.28 },
    }));
  }, [geom]);

  const orbMeta = D_ORBITAL_CHOICES.find((o) => o.id === orbitalId) ?? D_ORBITAL_CHOICES[0];

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          <strong>Crystal Field Theory (CFT)</strong> models ligands as negative point charges or
          dipoles creating an electrostatic field around the central metal ion. In a spherically
          uniform field, all five <InlineMath math={String.raw`d`} /> orbitals stay degenerate at
          the average <strong>barycentre</strong>. When discrete ligands approach along specific
          geometries, orbitals pointing directly toward ligands experience stronger electrostatic
          repulsion and rise above the barycentre, while orbitals pointing between ligands stabilize
          below it!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 space-y-2">
            <div className="font-bold text-cyan-300">Barycentre Derivation: Octahedral (−0.4 / +0.6 Δₒ)</div>
            <p className="text-white/85">
              Six ligands sit on <InlineMath math={String.raw`\pm x, \pm y, \pm z`} />, destabilizing{' '}
              <InlineMath math={String.raw`e_g\ (d_{x^2-y^2}, d_{z^2})`} /> relative to{' '}
              <InlineMath math={String.raw`t_{2g}\ (d_{xy}, d_{xz}, d_{yz})`} /> by{' '}
              <InlineMath math={String.raw`E_e - E_t = \Delta_o`} />. Barycentre conservation requires{' '}
              <InlineMath math={String.raw`3E_t + 2E_e = 0 \implies 3E_t + 2(E_t + \Delta_o) = 0`} />:
            </p>
            <BlockMath math={String.raw`E_{t_{2g}} = -0.4\,\Delta_o,\qquad E_{e_g} = +0.6\,\Delta_o`} />
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-5 space-y-2">
            <div className="font-bold text-amber-300">Tetrahedral Inversion (Δₜ ≈ 4/9 Δₒ)</div>
            <p className="text-white/85">
              Four tetrahedral ligands approach closer to <InlineMath math={String.raw`t_2\ (d_{xy}, d_{xz}, d_{yz})`} />{' '}
              than <InlineMath math={String.raw`e\ (d_{z^2}, d_{x^2-y^2})`} />—inverting the order!
              Notice: tetrahedral complexes lack an inversion center, so there is{' '}
              <strong>NO subscript g</strong>! With only 4 ligands and off-axis geometry:
            </p>
            <BlockMath math={String.raw`E_e = -0.6\,\Delta_t,\quad E_{t_2} = +0.4\,\Delta_t,\quad \Delta_t \approx \frac{4}{9}\Delta_o`} />
          </div>
        </div>

        {/* Spectrochemical Series */}
        <div className="rounded-2xl border border-white/10 bg-[#080E22] p-4 space-y-2 text-xs">
          <div className="font-bold text-white">Representative Spectrochemical Series (Weak-Field → Strong-Field Ligands)</div>
          <div className="overflow-x-auto">
            <BlockMath
              math={String.raw`\text{I}^- < \text{Br}^- < \text{SCN}^- < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{C}_2\text{O}_4^{2-} < \text{H}_2\text{O} < \text{NCS}^- < \text{EDTA}^{4-} < \text{NH}_3 < \text{en} < \text{CN}^- < \text{CO}`}
            />
          </div>
          <p className="text-white/60">
            Empirical sequence reflecting metal–ligand orbital interactions (note π-donor halides at
            left vs π-acceptor <InlineMath math={String.raw`\text{CN}^-, \text{CO}`} /> at right);
            exact positions can shift slightly with metal identity and oxidation state.
          </p>
        </div>
      </section>

      {/* Reusable Interactive Lab 09 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Laboratory 09 · Reusable Three-View CFT Lab
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Three-Dimensional Crystal Field Splitting Laboratory
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {(
              [
                ['octahedral', 'Octahedral (6)'],
                ['tetrahedral', 'Tetrahedral (4)'],
                ['square-planar', 'Square Planar (4)'],
              ] as const
            ).map(([g, lbl]) => (
              <button
                key={g}
                type="button"
                onClick={() => setGeom(g)}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  geom === g
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* View A: Ligand Approach 3D */}
          <div className="lg:col-span-4">
            <Coordination3DViewport
              title="View A · Ligand Axes"
              metalSymbol="M"
              sites={sites}
              showCoordinateAxes={true}
              showOctahedralFaces={geom === 'octahedral'}
              heightClass="h-[250px]"
            />
          </div>

          {/* View B: 3D Metal d Orbital */}
          <div className="lg:col-span-4 space-y-2">
            <div className="flex flex-wrap gap-1">
              {D_ORBITAL_CHOICES.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setOrbitalId(o.id)}
                  className={`px-2 py-0.5 rounded text-[11px] font-mono border cursor-pointer ${
                    orbitalId === o.id ? 'bg-cyan-500 text-black border-cyan-400 font-bold' : 'bg-white/5 text-white/75 border-white/10'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <Orbital3DViewport
              orbitalId={orbitalId}
              showAxes={true}
              showPhase={true}
              showIsosurface={true}
              showProbabilityCloud={false}
              heightClass="h-[235px]"
            />
            <div className="text-[11px] text-cyan-200 px-1">{orbMeta.octRole}</div>
          </div>

          {/* View C: Splitting Diagram */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-3">
            <CrystalFieldDiagram
              geometry={geom}
              dElectrons={6}
              spinState="high"
              deltaLabel={
                geom === 'tetrahedral'
                  ? `Model Δₜ ≈ ${(hypotheticalDelta * 4 / 9).toFixed(0)} kJ/mol`
                  : `Model Δ ≈ ${hypotheticalDelta} kJ/mol`
              }
            />
            <div className="rounded-xl bg-[#060916] border border-white/10 p-3 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-white/70">Hypothetical Δ Input:</span>
                <span className="font-mono text-amber-300 font-bold">{hypotheticalDelta} kJ/mol</span>
              </div>
              <input
                type="range"
                min={60}
                max={320}
                step={10}
                value={hypotheticalDelta}
                onChange={(e) => setHypotheticalDelta(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Crystal Field Theory resolves 5-fold d degeneracy around a conserved barycentre: octahedral ligands push axial eg orbitals to +0.6Δₒ and drop t2g to −0.4Δₒ, whereas tetrahedral ligands invert the order at roughly 4/9 the splitting (Δₜ)."
      />
    </article>
  );
};
