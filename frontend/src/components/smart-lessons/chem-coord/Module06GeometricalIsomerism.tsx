import React, { useMemo, useState } from 'react';
import { Compass } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import {
  Coordination3DViewport,
  CoordSiteVisual,
  ChelateBridgeVisual,
} from './Coordination3DViewport';
import {
  OCTAHEDRAL_SITES,
  SQUARE_PLANAR_SITES,
  TETRAHEDRAL_SITES,
  angleBetweenVectorsDeg,
  areOctahedralArrangementsEquivalent,
} from './coordinationEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

type GeomMode = 'sq_MA2B2' | 'tet_MA2B2' | 'oct_MA4B2' | 'oct_MA3B3' | 'oct_MAA2B2';

export const Module06GeometricalIsomerism: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [geomMode, setGeomMode] = useState<GeomMode>('oct_MA3B3');
  const [variant, setVariant] = useState<'a' | 'b'>('a'); // cis/fac vs trans/mer

  const {
    title,
    metal,
    sites,
    chelates,
    showFaces,
    faceIndices,
    angleText,
    rotationCheckNote,
    summaryText,
  } = useMemo(() => {
    const NH3_COL = '#60a5fa';
    const CL_COL = '#34d399';
    const EN_COL = '#fbbf24';

    if (geomMode === 'sq_MA2B2') {
      const isCis = variant === 'a';
      // Sites: 0 (+x), 1 (-x), 2 (+y), 3 (-y). cis = adjacent (0 and 2); trans = opposite (0 and 1)
      const labels = isCis ? ['Cl', 'NH₃', 'Cl', 'NH₃'] : ['Cl', 'Cl', 'NH₃', 'NH₃'];
      const clPositions = isCis ? [0, 2] : [0, 1];
      const ang = angleBetweenVectorsDeg(SQUARE_PLANAR_SITES[clPositions[0]], SQUARE_PLANAR_SITES[clPositions[1]]);
      return {
        title: `[Pt(NH₃)₂Cl₂] — ${isCis ? 'cis-isomer (Cisplatin)' : 'trans-isomer (Transplatin)'}`,
        metal: 'Pt',
        sites: SQUARE_PLANAR_SITES.map((p, i) => ({
          label: labels[i],
          color: labels[i] === 'Cl' ? CL_COL : NH3_COL,
          pos: { x: p.x * 1.25, y: p.y * 1.25, z: p.z * 1.25 },
          highlight: labels[i] === 'Cl',
        })) as CoordSiteVisual[],
        chelates: [] as ChelateBridgeVisual[],
        showFaces: false,
        faceIndices: undefined as [number, number, number] | undefined,
        angleText: `∠Cl–Pt–Cl = ${ang.toFixed(1)}°`,
        rotationCheckNote: 'Square planar MA₂B₂ produces exactly 2 rotationally distinct isomers: cis (90°) and trans (180°).',
        summaryText: isCis
          ? 'Both Cl⁻ ligands sit adjacent at 90° (polar, dipole > 0; clinically active anticancer cisplatin).'
          : 'Both Cl⁻ ligands sit opposite at 180° (zero net dipole, symmetrical transplatin).',
      };
    }

    if (geomMode === 'tet_MA2B2') {
      const swap = variant === 'b';
      const labels = swap ? ['NH₃', 'Cl', 'NH₃', 'Cl'] : ['Cl', 'Cl', 'NH₃', 'NH₃'];
      const clIdx = labels.map((l, i) => (l === 'Cl' ? i : -1)).filter((x) => x >= 0);
      const ang = angleBetweenVectorsDeg(TETRAHEDRAL_SITES[clIdx[0]], TETRAHEDRAL_SITES[clIdx[1]]);
      return {
        title: `Tetrahedral [MA₂B₂] — Swap Check (${swap ? 'Arrangement B' : 'Arrangement A'})`,
        metal: 'Zn',
        sites: TETRAHEDRAL_SITES.map((p, i) => ({
          label: labels[i],
          color: labels[i] === 'Cl' ? CL_COL : NH3_COL,
          pos: { x: p.x * 1.32, y: p.y * 1.32, z: p.z * 1.32 },
          highlight: labels[i] === 'Cl',
        })),
        chelates: [],
        showFaces: false,
        faceIndices: undefined,
        angleText: `∠Cl–M–Cl = ${ang.toFixed(2)}° (IDENTICAL!)`,
        rotationCheckNote: 'Every pair of vertices in a regular tetrahedron is at 109.47° and maps onto any other pair under SO(3) rotation → NO cis–trans isomerism!',
        summaryText: 'Notice rotating Arrangement B aligns it cleanly onto Arrangement A: tetrahedral MA₂B₂ has ONLY ONE geometrical isomer.',
      };
    }

    if (geomMode === 'oct_MA4B2') {
      const isCis = variant === 'a';
      // 0:+x, 1:-x, 2:+y, 3:-y, 4:+z, 5:-z
      const labels = isCis
        ? ['Cl', 'NH₃', 'Cl', 'NH₃', 'NH₃', 'NH₃']
        : ['NH₃', 'NH₃', 'Cl', 'Cl', 'NH₃', 'NH₃'];
      const clIdx = isCis ? [0, 2] : [2, 3];
      const ang = angleBetweenVectorsDeg(OCTAHEDRAL_SITES[clIdx[0]], OCTAHEDRAL_SITES[clIdx[1]]);
      const equiv = areOctahedralArrangementsEquivalent(
        ['Cl', 'NH₃', 'Cl', 'NH₃', 'NH₃', 'NH₃'],
        [],
        labels,
        []
      );
      return {
        title: `[Co(NH₃)₄Cl₂]⁺ — ${isCis ? 'cis-isomer' : 'trans-isomer'}`,
        metal: 'Co',
        sites: OCTAHEDRAL_SITES.map((p, i) => ({
          label: labels[i],
          color: labels[i] === 'Cl' ? CL_COL : NH3_COL,
          pos: { x: p.x * 1.25, y: p.y * 1.25, z: p.z * 1.25 },
          highlight: labels[i] === 'Cl',
        })),
        chelates: [],
        showFaces: true,
        faceIndices: undefined,
        angleText: `∠Cl–Co–Cl = ${ang.toFixed(1)}°`,
        rotationCheckNote: `24-Rotation SO(3) O_h Check vs cis: ${equiv ? 'Same isomer' : 'Distinct stereoisomer!'}`,
        summaryText: isCis
          ? 'Two Cl⁻ ligands sit adjacent at 90° (violet isomer).'
          : 'Two Cl⁻ ligands sit opposite along the vertical axis at 180° (green isomer).',
      };
    }

    if (geomMode === 'oct_MA3B3') {
      const isFac = variant === 'a';
      // fac: Cl at +x(0), +y(2), +z(4) forming a single triangular face!
      // mer: Cl at +x(0), -x(1), +y(2) (contains 180° trans pair!)
      const labels = isFac
        ? ['Cl', 'NH₃', 'Cl', 'NH₃', 'Cl', 'NH₃']
        : ['Cl', 'Cl', 'Cl', 'NH₃', 'NH₃', 'NH₃'];
      const equiv = areOctahedralArrangementsEquivalent(
        ['Cl', 'NH₃', 'Cl', 'NH₃', 'Cl', 'NH₃'],
        [],
        labels,
        []
      );
      return {
        title: `[Co(NH₃)₃Cl₃] — ${isFac ? 'fac (facial)' : 'mer (meridional)'} isomer`,
        metal: 'Co',
        sites: OCTAHEDRAL_SITES.map((p, i) => ({
          label: labels[i],
          color: labels[i] === 'Cl' ? CL_COL : NH3_COL,
          pos: { x: p.x * 1.25, y: p.y * 1.25, z: p.z * 1.25 },
          highlight: labels[i] === 'Cl',
        })),
        chelates: [],
        showFaces: true,
        faceIndices: (isFac ? [0, 2, 4] : undefined) as [number, number, number] | undefined,
        angleText: isFac ? 'All Cl–Co–Cl angles = 90°' : 'Two Cl at 180° (trans) + two at 90°',
        rotationCheckNote: `24-Rotation Group Check vs fac: ${equiv ? 'Same fac isomer' : 'Distinct mer isomer!'}`,
        summaryText: isFac
          ? 'Facial (fac): three Cl⁻ occupy one triangular octahedral face—every Cl–Cl pair is cis (90°).'
          : 'Meridional (mer): three Cl⁻ span a meridian around the equator—containing one 180° trans pair.',
      };
    }

    // oct_MAA2B2: [Co(en)2Cl2]+
    const isCis = variant === 'a';
    // trans: Cl at +y(2), -y(3); en1 bridges +x(0)-+z(4), en2 bridges -x(1)--z(5)
    // cis: Cl at +x(0), +y(2); en1 bridges -x(1)-+z(4), en2 bridges -y(3)--z(5)
    const labels = isCis
      ? ['Cl', 'en', 'Cl', 'en', 'en', 'en']
      : ['en', 'en', 'Cl', 'Cl', 'en', 'en'];
    const chelatesList: ChelateBridgeVisual[] = isCis
      ? [{ fromSite: 1, toSite: 4, color: EN_COL }, { fromSite: 3, toSite: 5, color: EN_COL }]
      : [{ fromSite: 0, toSite: 4, color: EN_COL }, { fromSite: 1, toSite: 5, color: EN_COL }];
    const clPair = isCis ? [0, 2] : [2, 3];
    const ang = angleBetweenVectorsDeg(OCTAHEDRAL_SITES[clPair[0]], OCTAHEDRAL_SITES[clPair[1]]);

    return {
      title: `[Co(en)₂Cl₂]⁺ — ${isCis ? 'cis-isomer (also chiral!)' : 'trans-isomer (achiral)'}`,
      metal: 'Co',
      sites: OCTAHEDRAL_SITES.map((p, i) => ({
        label: labels[i] === 'Cl' ? 'Cl' : 'N',
        color: labels[i] === 'Cl' ? CL_COL : EN_COL,
        pos: { x: p.x * 1.25, y: p.y * 1.25, z: p.z * 1.25 },
        highlight: labels[i] === 'Cl',
      })),
      chelates: chelatesList,
      showFaces: true,
      faceIndices: undefined,
      angleText: `∠Cl–Co–Cl = ${ang.toFixed(1)}°`,
      rotationCheckNote: 'Chelate rings retain exact adjacent (90°) donor connectivity.',
      summaryText: isCis
        ? 'Two Cl⁻ sit cis (90°); the two twisting en rings break inversion/mirror symmetry → optically active!'
        : 'Two Cl⁻ sit trans (180°); horizontal mirror plane cuts cleanly between the two flat en rings → achiral!',
    };
  }, [geomMode, variant]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Geometrical (<em>cis–trans</em> and <em>fac–mer</em>) isomerism arises in{' '}
          <strong>heteroleptic complexes</strong> when ligands can occupy non-equivalent relative
          positions (such as adjacent <InlineMath math={String.raw`90^\circ`} /> <em>cis</em> vs
          opposite <InlineMath math={String.raw`180^\circ`} /> <em>trans</em>). Rotating the entire
          molecule in 3D space <strong>never creates a new isomer</strong>—only changing the actual
          inter-ligand angles or adjacency creates a distinct stereoisomer!
        </p>
      </section>

      {/* Signature Interactive Lab 06 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            Interactive Laboratory 06 · Signature Feature
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            Three-Dimensional Geometrical Isomerism Studio (cis–trans &amp; fac–mer)
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs">
          {(
            [
              ['sq_MA2B2', 'Square Planar MA₂B₂'],
              ['tet_MA2B2', 'Tetrahedral MA₂B₂'],
              ['oct_MA4B2', 'Octahedral MA₄B₂'],
              ['oct_MA3B3', 'Octahedral MA₃B₃'],
              ['oct_MAA2B2', 'Chelate M(AA)₂B₂'],
            ] as [GeomMode, string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setGeomMode(k);
                setVariant('a');
              }}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                geomMode === k ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="flex gap-2 text-xs">
          <button
            type="button"
            onClick={() => setVariant('a')}
            className={`px-3.5 py-1.5 rounded-xl font-bold border cursor-pointer ${
              variant === 'a' ? 'bg-cyan-500 text-black border-cyan-400' : 'bg-white/5 text-white/80 border-white/10'
            }`}
          >
            {geomMode === 'oct_MA3B3' ? 'fac Isomer' : geomMode === 'tet_MA2B2' ? 'Arrangement A' : 'cis Isomer'}
          </button>
          <button
            type="button"
            onClick={() => setVariant('b')}
            className={`px-3.5 py-1.5 rounded-xl font-bold border cursor-pointer ${
              variant === 'b' ? 'bg-emerald-500 text-black border-emerald-400' : 'bg-white/5 text-white/80 border-white/10'
            }`}
          >
            {geomMode === 'oct_MA3B3' ? 'mer Isomer' : geomMode === 'tet_MA2B2' ? 'Swapped B (Equiv)' : 'trans Isomer'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <Coordination3DViewport
              title={title}
              metalSymbol={metal}
              sites={sites}
              chelates={chelates}
              showOctahedralFaces={showFaces}
              highlightFaceIndices={faceIndices}
              heightClass="h-[320px]"
            />
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#060916] border border-white/10 p-4 space-y-2">
              <div className="text-sm font-bold text-white">{title}</div>
              <div className="font-mono text-lg font-bold text-amber-300">{angleText}</div>
              <p className="text-white/85 text-xs sm:text-sm leading-relaxed">{summaryText}</p>
            </div>

            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-3.5 text-cyan-100">
              <strong className="block text-cyan-300 mb-0.5">3D Rotational Symmetry Check:</strong>
              {rotationCheckNote}
            </div>
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Tetrahedral MA₂B₂ lacks cis–trans isomerism because every pair of positions is an equivalent 109.5°, whereas square-planar MA₂B₂, octahedral MA₄B₂/M(AA)₂B₂ (cis 90° vs trans 180°), and octahedral MA₃B₃ (fac 90°-face vs mer meridian) form genuine rotationally distinct stereoisomers."
      />
    </article>
  );
};
