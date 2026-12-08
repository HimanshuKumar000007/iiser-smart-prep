import React, { useMemo, useState } from 'react';
import { FlipHorizontal2 } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import {
  Coordination3DViewport,
  ChelateBridgeVisual,
  CoordSiteVisual,
} from './Coordination3DViewport';
import {
  OCTAHEDRAL_SITES,
  isOctahedralStructureChiral,
  reflectOctahedralX,
} from './coordinationEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

type OpticalSpeciesId = 'co_en3' | 'cr_ox3' | 'cis_co_en2cl2' | 'trans_co_en2cl2';

const OPTICAL_SPECIES: {
  id: OpticalSpeciesId;
  formula: string;
  metal: string;
  donorLabel: string;
  chelateColor: string;
  labels: string[];
  chelates: [number, number][];
  configNote: string;
}[] = [
  {
    id: 'co_en3',
    formula: '[Co(en)₃]³⁺',
    metal: 'Co',
    donorLabel: 'N',
    chelateColor: '#fbbf24',
    labels: ['en', 'en', 'en', 'en', 'en', 'en'],
    // (+x,+y), (-x,+z), (-y,-z) forms right/left helical propeller around (1,1,1) C3 axis!
    chelates: [[0, 2], [1, 4], [3, 5]],
    configNote: 'Three bidentate en propellers break all mirror planes and inversion centers -> exists as Δ and Λ enantiomers!',
  },
  {
    id: 'cr_ox3',
    formula: '[Cr(C₂O₄)₃]³⁻',
    metal: 'Cr',
    donorLabel: 'O',
    chelateColor: '#38bdf8',
    labels: ['ox', 'ox', 'ox', 'ox', 'ox', 'ox'],
    chelates: [[0, 2], [1, 4], [3, 5]],
    configNote: 'Tris(oxalato)chromate(III): non-superimposable Δ and Λ mirror-image pair.',
  },
  {
    id: 'cis_co_en2cl2',
    formula: 'cis-[Co(en)₂Cl₂]⁺',
    metal: 'Co',
    donorLabel: 'N',
    chelateColor: '#fbbf24',
    labels: ['Cl', 'en', 'Cl', 'en', 'en', 'en'],
    chelates: [[1, 4], [3, 5]],
    configNote: 'Because two Cl⁻ ligands sit cis (90°), the two skewed en rings cannot lie symmetrically across any mirror plane -> optically active!',
  },
  {
    id: 'trans_co_en2cl2',
    formula: 'trans-[Co(en)₂Cl₂]⁺',
    metal: 'Co',
    donorLabel: 'N',
    chelateColor: '#34d399',
    labels: ['en', 'en', 'Cl', 'Cl', 'en', 'en'],
    chelates: [[0, 4], [1, 5]],
    configNote: 'Both en rings lie in the horizontal equatorial plane perpendicular to trans Cl–Co–Cl -> mirror plane exists → ACHIRAL!',
  },
];

function makeSitesAndChelates(
  labels: string[],
  chelates: [number, number][],
  donorLabel: string,
  chelateColor: string
): { sites: CoordSiteVisual[]; chelateVisuals: ChelateBridgeVisual[] } {
  const sites: CoordSiteVisual[] = OCTAHEDRAL_SITES.map((p, i) => {
    const isCl = labels[i] === 'Cl';
    return {
      label: isCl ? 'Cl' : donorLabel,
      color: isCl ? '#34d399' : '#60a5fa',
      pos: { x: p.x * 1.25, y: p.y * 1.25, z: p.z * 1.25 },
      highlight: isCl,
    };
  });
  const colors = [chelateColor, '#a78bfa', '#38bdf8'];
  const chelateVisuals: ChelateBridgeVisual[] = chelates.map(([u, v], idx) => ({
    fromSite: u,
    toSite: v,
    color: colors[idx % colors.length],
  }));
  return { sites, chelateVisuals };
}

export const Module07OpticalIsomerism: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [speciesId, setSpeciesId] = useState<OpticalSpeciesId>('co_en3');
  const [syncRotation, setSyncRotation] = useState<boolean>(true);
  const [sharedYaw, setSharedYaw] = useState<number>(0.58);
  const [sharedPitch, setSharedPitch] = useState<number>(0.32);

  const sp = useMemo(
    () => OPTICAL_SPECIES.find((s) => s.id === speciesId) ?? OPTICAL_SPECIES[0],
    [speciesId]
  );

  const isChiral = useMemo(
    () => isOctahedralStructureChiral(sp.labels, sp.chelates),
    [sp]
  );

  const reflected = useMemo(
    () => reflectOctahedralX(sp.labels, sp.chelates),
    [sp]
  );

  const origVisual = useMemo(
    () => makeSitesAndChelates(sp.labels, sp.chelates, sp.donorLabel, sp.chelateColor),
    [sp]
  );
  const mirrorVisual = useMemo(
    () => makeSitesAndChelates(reflected.labels, reflected.chelates, sp.donorLabel, sp.chelateColor),
    [reflected, sp]
  );

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Hold your left hand up to a mirror: the reflection matches your right hand, yet no 3D
          rotation in space can place your left palm cleanly over your right palm with thumb on
          thumb! In coordination chemistry, complexes whose 3D structure is{' '}
          <strong>non-superimposable on its mirror image</strong> under proper rotations are{' '}
          <strong>chiral</strong> and exist as pairs of <strong>enantiomers</strong> that rotate
          plane-polarized light equally in opposite directions (<InlineMath math={String.raw`d/+`} />{' '}
          dextrorotatory and <InlineMath math={String.raw`l/-`} /> laevorotatory).
        </p>

        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.05] p-5 text-sm space-y-2">
          <div className="font-bold text-amber-300">
            Two Crucial IISER Stereochemistry Distinctions
          </div>
          <ul className="list-disc list-inside space-y-1 text-white/85">
            <li>
              <strong><InlineMath math={String.raw`\Delta / \Lambda`} /> vs <InlineMath math={String.raw`d / l`} />:</strong>{' '}
              <InlineMath math={String.raw`\Delta`} /> (right-handed helix) and{' '}
              <InlineMath math={String.raw`\Lambda`} /> (left-handed helix) are pure{' '}
              <strong>3D structural descriptors</strong> of chelate ring twist—never infer whether a
              complex is <InlineMath math={String.raw`(+)`} /> or <InlineMath math={String.raw`(-)`} />{' '}
              optically active solely from its <InlineMath math={String.raw`\Delta/\Lambda`} /> label!
            </li>
            <li>
              <strong>Achiral vs Racemic Mixture:</strong> Individual molecules of{' '}
              <em>trans</em>-<InlineMath math={String.raw`[\text{Co(en)}_2\text{Cl}_2]^+`} /> are
              achiral (mirror superimposable), whereas an equimolar 50:50 mixture of chiral{' '}
              <InlineMath math={String.raw`\Delta`} /> and <InlineMath math={String.raw`\Lambda`} />{' '}
              <InlineMath math={String.raw`[\text{Co(en)}_3]^{3+}`} /> is a{' '}
              <strong>racemic mixture</strong> with zero net rotation by external cancellation.
            </li>
          </ul>
        </div>
      </section>

      {/* Interactive Lab 07 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <FlipHorizontal2 className="w-3.5 h-3.5" />
              Interactive Laboratory 07
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Three-Dimensional Optical Isomerism &amp; Mirror-Image Chirality Simulator
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setSyncRotation((v) => !v)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              syncRotation
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/5 border-white/10 text-white/70'
            }`}
          >
            {syncRotation ? 'Synced Orbit ON' : 'Independent Orbit'}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {OPTICAL_SPECIES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSpeciesId(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                speciesId === s.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {s.formula}
            </button>
          ))}
        </div>

        {/* Verdict Banner */}
        <div
          className={`rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${
            isChiral
              ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-100'
              : 'bg-amber-500/10 border-amber-400/35 text-amber-100'
          }`}
        >
          <span>{sp.configNote}</span>
          <span className="font-mono font-bold px-3 py-1 rounded-lg bg-black/40 shrink-0">
            {isChiral
              ? '✓ CHIRAL (24 SO(3) Rotations Cannot Superimpose!)'
              : '✕ ACHIRAL (Superimposable on Mirror Image)'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Coordination3DViewport
            title={`Original · ${sp.formula} ${isChiral ? '(Enantiomer I: Δ/Λ)' : ''}`}
            metalSymbol={sp.metal}
            sites={origVisual.sites}
            chelates={origVisual.chelateVisuals}
            showOctahedralFaces={true}
            heightClass="h-[290px]"
            externalYaw={syncRotation ? sharedYaw : undefined}
            externalPitch={syncRotation ? sharedPitch : undefined}
            onCameraChange={
              syncRotation
                ? (y, p) => {
                    setSharedYaw(y);
                    setSharedPitch(p);
                  }
                : undefined
            }
          />
          <Coordination3DViewport
            title={`Mirror Reflection Across x=0 · ${isChiral ? '(Enantiomer II)' : '(Identical After Rotation)'}`}
            metalSymbol={sp.metal}
            sites={mirrorVisual.sites}
            chelates={mirrorVisual.chelateVisuals}
            showOctahedralFaces={true}
            heightClass="h-[290px]"
            externalYaw={syncRotation ? sharedYaw : undefined}
            externalPitch={syncRotation ? sharedPitch : undefined}
            onCameraChange={
              syncRotation
                ? (y, p) => {
                    setSharedYaw(y);
                    setSharedPitch(p);
                  }
                : undefined
            }
          />
        </div>
      </section>

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Tris-bidentate [M(AA)₃] and cis-[M(AA)₂B₂] complexes lack mirror/inversion symmetry under all 24 proper octahedral rotations and form Δ/Λ enantiomers, whereas trans-[M(AA)₂B₂] retains mirror symmetry and is optically inactive (achiral)."
      />
    </article>
  );
};
