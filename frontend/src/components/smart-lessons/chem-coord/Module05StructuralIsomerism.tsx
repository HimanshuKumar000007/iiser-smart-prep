import React, { useState } from 'react';
import { Split } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

type StructIsoId = 'ionization' | 'hydrate' | 'linkage' | 'coordination';

const STRUCT_CASES: Record<
  StructIsoId,
  {
    title: string;
    principle: string;
    variants: {
      formula: string;
      iupac: string;
      insideSphere: string;
      outsideSphere: string;
      observation: string;
      badgeCol: string;
    }[];
    trapNote: string;
  }
> = {
  ionization: {
    title: 'Ionization Isomerism',
    principle: 'Exchange between an anionic ligand inside the coordination sphere and a counterion outside it.',
    variants: [
      {
        formula: '[Co(NH₃)₅Br]SO₄',
        iupac: 'Pentaamminebromidocobalt(III) sulfate',
        insideSphere: '5 NH₃ + 1 Br⁻',
        outsideSphere: 'SO₄²⁻',
        observation: 'Forms white BaSO₄ precipitate with BaCl₂ (negative AgBr test).',
        badgeCol: 'text-cyan-300',
      },
      {
        formula: '[Co(NH₃)₅(SO₄)]Br',
        iupac: 'Pentaamminesulfatocobalt(III) bromide',
        insideSphere: '5 NH₃ + 1 SO₄²⁻',
        outsideSphere: 'Br⁻',
        observation: 'Forms pale yellow AgBr precipitate with AgNO₃ (negative BaSO₄ test).',
        badgeCol: 'text-amber-300',
      },
    ],
    trapNote: 'Same empirical formula (CoBrSO₄·5NH₃), yet completely different free ions in water.',
  },
  hydrate: {
    title: 'Solvate (Hydrate) Isomerism',
    principle: 'Solvent H₂O differs in how many molecules act as aqua ligands vs free lattice crystal water.',
    variants: [
      {
        formula: '[Cr(H₂O)₆]Cl₃',
        iupac: 'Hexaaquachromium(III) chloride (Violet)',
        insideSphere: '6 H₂O',
        outsideSphere: '3 Cl⁻, 0 crystal H₂O',
        observation: 'Precipitates 3 moles of AgCl immediately with cold AgNO₃.',
        badgeCol: 'text-violet-300',
      },
      {
        formula: '[Cr(H₂O)₅Cl]Cl₂·H₂O',
        iupac: 'Pentaaquachloridochromium(III) chloride hydrate (Blue-green)',
        insideSphere: '5 H₂O + 1 Cl⁻',
        outsideSphere: '2 Cl⁻ + 1 lattice H₂O',
        observation: 'Precipitates 2 mol AgCl; loses 1 mol H₂O over conc. H₂SO₄.',
        badgeCol: 'text-emerald-300',
      },
      {
        formula: '[Cr(H₂O)₄Cl₂]Cl·2H₂O',
        iupac: 'Tetraaquadichloridochromium(III) chloride dihydrate (Dark green)',
        insideSphere: '4 H₂O + 2 Cl⁻ (exhibits cis/trans too!)',
        outsideSphere: '1 Cl⁻ + 2 lattice H₂O',
        observation: 'Precipitates only 1 mol AgCl.',
        badgeCol: 'text-cyan-300',
      },
    ],
    trapNote: 'Notice that [Cr(H₂O)₄Cl₂]⁺ also permits cis/trans stereoisomerism in addition to hydrate isomerism!',
  },
  linkage: {
    title: 'Linkage Isomerism',
    principle: 'An ambidentate ligand attaches through two different donor atoms.',
    variants: [
      {
        formula: '[Co(NH₃)₅(NO₂)]Cl₂  (Co–NO₂)',
        iupac: 'Pentaamminenitrito-κN-cobalt(III) chloride (Yellow)',
        insideSphere: '5 NH₃ + N-bound NO₂⁻',
        outsideSphere: '2 Cl⁻',
        observation: 'Nitrogen lone pair coordinates directly to Co(III).',
        badgeCol: 'text-amber-300',
      },
      {
        formula: '[Co(NH₃)₅(ONO)]Cl₂  (Co–ONO)',
        iupac: 'Pentaamminenitrito-κO-cobalt(III) chloride (Red)',
        insideSphere: '5 NH₃ + O-bound NO₂⁻',
        outsideSphere: '2 Cl⁻',
        observation: 'Oxygen donor atom binds Co(III) (Jørgensen’s classic red/yellow pair).',
        badgeCol: 'text-rose-300',
      },
    ],
    trapNote: 'Also seen cleanly with M–SCN (thiocyanato-κS) vs M–NCS (thiocyanato-κN). Linkage isomerism is structural connectivity—NOT cis/trans!',
  },
  coordination: {
    title: 'Coordination Isomerism',
    principle: 'Interchange of ligands between cationic and anionic complex entities.',
    variants: [
      {
        formula: '[Co(NH₃)₆][Cr(CN)₆]',
        iupac: 'Hexaamminecobalt(III) hexacyanidochromate(III)',
        insideSphere: 'Co³⁺ carries NH₃; Cr³⁺ carries CN⁻',
        outsideSphere: 'Both ions are coordination spheres!',
        observation: 'Overall composition: CoCr(NH₃)₆(CN)₆.',
        badgeCol: 'text-cyan-300',
      },
      {
        formula: '[Cr(NH₃)₆][Co(CN)₆]',
        iupac: 'Hexaamminechromium(III) hexacyanidocobaltate(III)',
        insideSphere: 'Cr³⁺ carries NH₃; Co³⁺ carries CN⁻',
        outsideSphere: 'Swapped ligand sets between the two metals',
        observation: 'Identical elemental composition, completely reversed metal–ligand pairs!',
        badgeCol: 'text-amber-300',
      },
    ],
    trapNote: 'Requires BOTH a complex cation and a complex anion in the same compound.',
  },
};

export const Module05StructuralIsomerism: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [isoType, setIsoType] = useState<StructIsoId>('linkage');
  const active = STRUCT_CASES[isoType];

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Isomers share the same molecular composition yet form distinct chemical substances.
          They split into two great families: <strong>structural isomers</strong> (which differ in
          bond connectivity or which groups reside inside vs outside the coordination brackets) and{' '}
          <strong>stereoisomers</strong> (which keep identical metal–ligand bonds yet differ in 3D
          spatial arrangement). Four classic structural isomerism modes appear in coordination chemistry:
        </p>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-xs text-left">
            <thead className="bg-white/[0.04] text-slate-400 font-mono">
              <tr>
                <th className="py-2 px-3">Type</th>
                <th className="py-2 px-3">What Changes?</th>
                <th className="py-2 px-3">Benchmark Pair</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr><td className="py-2 px-3 font-semibold text-white">Ionization</td><td className="py-2 px-3">Anionic ligand vs counterion swap</td><td className="py-2 px-3 font-mono text-cyan-300">[Co(NH₃)₅Br]SO₄ ↔ [Co(NH₃)₅SO₄]Br</td></tr>
              <tr><td className="py-2 px-3 font-semibold text-white">Solvate / Hydrate</td><td className="py-2 px-3">Coordinated vs crystal lattice H₂O</td><td className="py-2 px-3 font-mono text-cyan-300">[Cr(H₂O)₆]Cl₃ ↔ [Cr(H₂O)₅Cl]Cl₂·H₂O</td></tr>
              <tr><td className="py-2 px-3 font-semibold text-white">Linkage</td><td className="py-2 px-3">Donor atom of an ambidentate ligand</td><td className="py-2 px-3 font-mono text-cyan-300">[Co(NH₃)₅(NO₂)]²⁺ ↔ [Co(NH₃)₅(ONO)]²⁺</td></tr>
              <tr><td className="py-2 px-3 font-semibold text-white">Coordination</td><td className="py-2 px-3">Ligands swapped across complex cation &amp; anion</td><td className="py-2 px-3 font-mono text-cyan-300">[Co(NH₃)₆][Cr(CN)₆] ↔ [Cr(NH₃)₆][Co(CN)₆]</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Lab 05 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Split className="w-3.5 h-3.5" />
              Interactive Laboratory 05
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Structural Isomer Side-by-Side Explorer
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {(
              [
                ['ionization', 'Ionization'],
                ['hydrate', 'Hydrate'],
                ['linkage', 'Linkage'],
                ['coordination', 'Coordination'],
              ] as [StructIsoId, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setIsoType(k)}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  isoType === k
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 bg-[#060916] rounded-2xl border border-white/10 p-4">
          <div className="text-sm font-bold text-white">
            {active.title} — <span className="font-normal text-white/75">{active.principle}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {active.variants.map((v) => (
              <div key={v.formula} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
                <div className={`text-base font-mono font-bold ${v.badgeCol}`}>{v.formula}</div>
                <div className="text-white/90 font-semibold">{v.iupac}</div>
                <div className="font-mono text-white/70">Inside [ ]: {v.insideSphere}</div>
                <div className="font-mono text-amber-300">Outside [ ]: {v.outsideSphere}</div>
                <p className="text-white/75 pt-1 border-t border-white/10">{v.observation}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-amber-200/85">
            <strong>Key Distinction:</strong> {active.trapNote}
          </p>
        </div>
      </section>

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Structural isomers share composition yet differ in actual bond connectivity: ionization and hydrate isomers differ across the coordination bracket boundary, coordination isomers swap ligands between two complex ions, and linkage isomers swap donor atoms within an ambidentate ligand."
      />
    </article>
  );
};
