import React, { useMemo, useState } from 'react';
import { Magnet } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { Coordination3DViewport, CoordSiteVisual } from './Coordination3DViewport';
import {
  OCTAHEDRAL_SITES,
  SQUARE_PLANAR_SITES,
  TETRAHEDRAL_SITES,
} from './coordinationEngine';
import { computeSpinOnlyMagneticMoment } from '../chem-df-block/dAndFBlockEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

interface VBTComplexSpec {
  id: string;
  formula: string;
  metal: string;
  oxState: number;
  dCount: number;
  hybridisation: string;
  orbitalType: 'Inner-Orbital' | 'Outer-Orbital' | 'CN=4 Tetrahedral' | 'CN=4 Square Planar' | 'CN=2 Linear';
  geometry: 'octahedral' | 'tetrahedral' | 'square-planar' | 'linear';
  dBoxes: (0 | 1 | 2)[]; // 5 valence (n-1)d boxes
  acceptedPairsInD: number; // how many d boxes used for hybridisation (2 for d2sp3, 1 for dsp2, 0 otherwise)
  unpaired: number;
  ligandLabel: string;
  ligandCol: string;
  explanation: string;
}

const VBT_COMPLEXES: VBTComplexSpec[] = [
  {
    id: 'Co(CN)6_3-',
    formula: '[Co(CN)₆]³⁻',
    metal: 'Co',
    oxState: 3,
    dCount: 6,
    hybridisation: 'd²sp³',
    orbitalType: 'Inner-Orbital',
    geometry: 'octahedral',
    dBoxes: [2, 2, 2, 0, 0],
    acceptedPairsInD: 2,
    unpaired: 0,
    ligandLabel: 'CN⁻',
    ligandCol: '#22d3ee',
    explanation: 'Strong-field CN⁻ induces pairing of all six Co³⁺ (d⁶) electrons into 3 d orbitals, vacating two inner 3d orbitals for d²sp³ inner-orbital octahedral hybridisation → diamagnetic.',
  },
  {
    id: 'CoF6_3-',
    formula: '[CoF₆]³⁻',
    metal: 'Co',
    oxState: 3,
    dCount: 6,
    hybridisation: 'sp³d²',
    orbitalType: 'Outer-Orbital',
    geometry: 'octahedral',
    dBoxes: [2, 1, 1, 1, 1],
    acceptedPairsInD: 0,
    unpaired: 4,
    ligandLabel: 'F⁻',
    ligandCol: '#86efac',
    explanation: 'Weak-field F⁻ leaves Co³⁺ (d⁶) unpaired (n=4), forcing ligands to use outer 4d orbitals → sp³d² outer-orbital paramagnetic (μ_so ≈ 4.90 BM).',
  },
  {
    id: 'NiCl4_2-',
    formula: '[NiCl₄]²⁻',
    metal: 'Ni',
    oxState: 2,
    dCount: 8,
    hybridisation: 'sp³',
    orbitalType: 'CN=4 Tetrahedral',
    geometry: 'tetrahedral',
    dBoxes: [2, 2, 2, 1, 1],
    acceptedPairsInD: 0,
    unpaired: 2,
    ligandLabel: 'Cl⁻',
    ligandCol: '#34d399',
    explanation: 'Weak-field Cl⁻ keeps Ni²⁺ (d⁸) unpaired in 2 d orbitals → uses one 4s + three 4p orbitals for sp³ tetrahedral geometry (μ_so ≈ 2.83 BM).',
  },
  {
    id: 'Ni(CN)4_2-',
    formula: '[Ni(CN)₄]²⁻',
    metal: 'Ni',
    oxState: 2,
    dCount: 8,
    hybridisation: 'dsp²',
    orbitalType: 'CN=4 Square Planar',
    geometry: 'square-planar',
    dBoxes: [2, 2, 2, 2, 0],
    acceptedPairsInD: 1,
    unpaired: 0,
    ligandLabel: 'CN⁻',
    ligandCol: '#22d3ee',
    explanation: 'Strong-field CN⁻ pairs all eight Ni²⁺ (d⁸) electrons into four 3d orbitals, vacating one 3d orbital for dsp² square-planar geometry → diamagnetic!',
  },
  {
    id: 'Fe(CN)6_4-',
    formula: '[Fe(CN)₆]⁴⁻',
    metal: 'Fe',
    oxState: 2,
    dCount: 6,
    hybridisation: 'd²sp³',
    orbitalType: 'Inner-Orbital',
    geometry: 'octahedral',
    dBoxes: [2, 2, 2, 0, 0],
    acceptedPairsInD: 2,
    unpaired: 0,
    ligandLabel: 'CN⁻',
    ligandCol: '#22d3ee',
    explanation: 'Classic low-spin d⁶ Fe(II) complex: diamagnetic inner-orbital d²sp³ octahedron.',
  },
  {
    id: 'Fe(H2O)6_2+',
    formula: '[Fe(H₂O)₆]²⁺',
    metal: 'Fe',
    oxState: 2,
    dCount: 6,
    hybridisation: 'sp³d²',
    orbitalType: 'Outer-Orbital',
    geometry: 'octahedral',
    dBoxes: [2, 1, 1, 1, 1],
    acceptedPairsInD: 0,
    unpaired: 4,
    ligandLabel: 'H₂O',
    ligandCol: '#60a5fa',
    explanation: 'High-spin outer-orbital Fe(II) with 4 unpaired electrons (μ_so ≈ 4.90 BM).',
  },
  {
    id: 'Ag(NH3)2_+',
    formula: '[Ag(NH₃)₂]⁺',
    metal: 'Ag',
    oxState: 1,
    dCount: 10,
    hybridisation: 'sp',
    orbitalType: 'CN=2 Linear',
    geometry: 'linear',
    dBoxes: [2, 2, 2, 2, 2],
    acceptedPairsInD: 0,
    unpaired: 0,
    ligandLabel: 'NH₃',
    ligandCol: '#60a5fa',
    explanation: 'Closed 4d¹⁰ Ag⁺ leaves only outer 5s and 5p orbitals → sp linear complex (Tollens’ reagent ion, diamagnetic).',
  },
];

export const Module08ValenceBond: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [complexId, setComplexId] = useState<string>('Ni(CN)4_2-');

  const spec = useMemo(
    () => VBT_COMPLEXES.find((c) => c.id === complexId) ?? VBT_COMPLEXES[0],
    [complexId]
  );

  const mag = computeSpinOnlyMagneticMoment(spec.unpaired);

  const sites: CoordSiteVisual[] = useMemo(() => {
    const vecs =
      spec.geometry === 'octahedral'
        ? OCTAHEDRAL_SITES
        : spec.geometry === 'tetrahedral'
          ? TETRAHEDRAL_SITES
          : spec.geometry === 'square-planar'
            ? SQUARE_PLANAR_SITES
            : [{ x: -1, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }];
    return vecs.map((v) => ({
      label: spec.ligandLabel,
      color: spec.ligandCol,
      pos: { x: v.x * 1.25, y: v.y * 1.25, z: v.z * 1.25 },
    }));
  }, [spec]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          To explain directional geometry and magnetic susceptibility, Linus Pauling adapted{' '}
          <strong>Valence Bond Theory (VBT)</strong> to coordination complexes: vacant metal{' '}
          <InlineMath math={String.raw`(n-1)d,\ ns,\ np,\text{ or }nd`} /> orbitals hybridize to
          receive lone pairs from ligands. Two dramatic contrasts show why ligand identity controls
          both shape and magnetism:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4 space-y-1">
            <div className="font-bold text-cyan-300">CN = 6: [Co(CN)₆]³⁻ vs [CoF₆]³⁻</div>
            <p className="text-white/85">
              Both contain <InlineMath math={String.raw`\text{Co}^{3+}\ (d^6)`} />, yet{' '}
              <InlineMath math={String.raw`[\text{Co(CN)}_6]^{3-}`} /> is{' '}
              <strong>inner-orbital (<InlineMath math={String.raw`d^2sp^3`} />)</strong> and
              diamagnetic, whereas <InlineMath math={String.raw`[\text{CoF}_6]^{3-}`} /> is{' '}
              <strong>outer-orbital (<InlineMath math={String.raw`sp^3d^2`} />)</strong> with 4
              unpaired electrons!
            </p>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-1">
            <div className="font-bold text-amber-300">CN = 4: [NiCl₄]²⁻ vs [Ni(CN)₄]²⁻</div>
            <p className="text-white/85">
              Both contain <InlineMath math={String.raw`\text{Ni}^{2+}\ (d^8)`} />, yet{' '}
              <InlineMath math={String.raw`[\text{NiCl}_4]^{2-}`} /> is{' '}
              <strong>tetrahedral (<InlineMath math={String.raw`sp^3`} />, paramagnetic, 2 e⁻)</strong>,
              while <InlineMath math={String.raw`[\text{Ni(CN)}_4]^{2-}`} /> pairs electrons into{' '}
              <strong>square planar (<InlineMath math={String.raw`dsp^2`} />, diamagnetic)</strong>!
            </p>
          </div>
        </div>

        <BlockMath math={String.raw`\mu_{\text{so}} = \sqrt{n(n+2)}\ \text{BM}`} />
      </section>

      {/* Interactive Lab 08 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <Magnet className="w-3.5 h-3.5" />
            Interactive Laboratory 08
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            Valence Bond Theory, Inner/Outer Hybridisation &amp; Magnetism Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {VBT_COMPLEXES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setComplexId(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                complexId === c.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {c.formula}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5">
            <Coordination3DViewport
              title={`${spec.formula} · ${spec.hybridisation} (${spec.geometry})`}
              metalSymbol={spec.metal}
              sites={sites}
              showOctahedralFaces={spec.geometry === 'octahedral'}
              heightClass="h-[275px]"
            />
          </div>

          <div className="lg:col-span-7 space-y-3 text-xs">
            <div className="rounded-xl bg-[#060916] border border-white/10 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-base font-bold font-mono text-white">
                  {spec.formula} · {spec.metal}(+{spec.oxState}, d^{spec.dCount})
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/20 border border-amber-400/35 text-amber-200 font-mono font-bold">
                  {spec.hybridisation} · {spec.orbitalType}
                </span>
              </div>

              {/* 5 (n-1)d boxes highlighting metal e- vs ligand pairs */}
              <div>
                <div className="text-[11px] font-mono text-slate-400 mb-1.5">
                  Valence (n−1)d Orbitals (Amber = Metal d electrons, Cyan xx = Ligand Pair Orbitals)
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {spec.dBoxes.map((v, i) => {
                    const isUsedByLigand = i >= 5 - spec.acceptedPairsInD;
                    return (
                      <div
                        key={i}
                        className={`rounded-lg border py-2.5 text-center font-mono font-bold text-sm ${
                          isUsedByLigand
                            ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                            : 'bg-white/[0.04] border-white/15 text-amber-300'
                        }`}
                      >
                        {isUsedByLigand ? '× ×' : v === 2 ? '↑↓' : v === 1 ? '↑' : '—'}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono">
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Unpaired Electrons</div>
                  <div className="text-lg font-bold text-white">{spec.unpaired}</div>
                </div>
                <div className="rounded-lg bg-emerald-500/10 border border-emerald-400/30 p-2.5">
                  <div className="text-emerald-300">Spin-Only Moment</div>
                  <div className="text-lg font-bold text-white">
                    {mag.muBM.toFixed(2)} BM ({mag.classification})
                  </div>
                </div>
              </div>

              <p className="text-white/80 leading-relaxed">{spec.explanation}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-4 text-xs sm:text-sm space-y-1">
        <div className="font-bold text-amber-300">Why Elementary VBT Must Yield to Crystal Field Theory</div>
        <p className="text-white/80">
          VBT treats hybridisation as an empirical label matched after measuring magnetism: it cannot
          quantitatively predict <em>why</em> <InlineMath math={String.raw`\text{CN}^-`} /> forces spin
          pairing while <InlineMath math={String.raw`\text{F}^-`} /> does not, nor explain electronic
          absorption colours!
        </p>
      </section>

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Traditional VBT pairs inner-orbital d²sp³ or dsp² hybrids for strong-field diamagnetic complexes against outer-orbital sp³d² or tetrahedral sp³ for weak-field high-spin complexes, while leaving ligand strength and visible spectra to Crystal Field Theory."
      />
    </article>
  );
};
