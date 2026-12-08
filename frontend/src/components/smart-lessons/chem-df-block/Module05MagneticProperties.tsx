import React, { useMemo, useState } from 'react';
import { Magnet, RotateCcw } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { ModuleFooter } from './ModuleFooter';
import {
  SpinOccupationModel,
  evaluateManualDOrbitalBoxes,
  fillDOrbitals,
} from './dAndFBlockEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

const PRESET_IONS = [
  { id: 'Sc3+', label: 'Sc³⁺ (d⁰)', d: 0 },
  { id: 'Ti3+', label: 'Ti³⁺ (d¹)', d: 1 },
  { id: 'V3+', label: 'V³⁺ (d²)', d: 2 },
  { id: 'Cr3+', label: 'Cr³⁺ (d³)', d: 3 },
  { id: 'Cr2+', label: 'Cr²⁺ (d⁴)', d: 4 },
  { id: 'Mn2+', label: 'Mn²⁺ (d⁵)', d: 5 },
  { id: 'Fe2+', label: 'Fe²⁺ (d⁶)', d: 6 },
  { id: 'Co2+', label: 'Co²⁺ (d⁷)', d: 7 },
  { id: 'Ni2+', label: 'Ni²⁺ (d⁸)', d: 8 },
  { id: 'Cu2+', label: 'Cu²⁺ (d⁹)', d: 9 },
  { id: 'Zn2+', label: 'Zn²⁺ (d¹⁰)', d: 10 },
];

const ORBITAL_NAMES = ['d_xy', 'd_yz', 'd_xz', 'd_x²−y²', 'd_z²'];

export const Module05MagneticProperties: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [selectedIonId, setSelectedIonId] = useState<string>('Mn2+');
  const [spinModel, setSpinModel] = useState<SpinOccupationModel>('max-spin');
  const [manualBoxes, setManualBoxes] = useState<number[]>([1, 1, 1, 1, 1]);
  const [isManual, setIsManual] = useState<boolean>(false);

  const selectPreset = (ion: (typeof PRESET_IONS)[number], nextModel = spinModel) => {
    setSelectedIonId(ion.id);
    setIsManual(false);
    const filled = fillDOrbitals(ion.d, nextModel);
    setManualBoxes(filled.boxes);
  };

  const switchModel = (nextModel: SpinOccupationModel) => {
    setSpinModel(nextModel);
    const ion = PRESET_IONS.find((p) => p.id === selectedIonId) ?? PRESET_IONS[5];
    setIsManual(false);
    setManualBoxes(fillDOrbitals(ion.d, nextModel).boxes);
  };

  const stepBox = (idx: number) => {
    setIsManual(true);
    setManualBoxes((prev) => prev.map((v, i) => (i === idx ? (v + 1) % 3 : v)));
  };

  const occ = useMemo(() => {
    if (isManual) return evaluateManualDOrbitalBoxes(manualBoxes, spinModel);
    const ion = PRESET_IONS.find((p) => p.id === selectedIonId) ?? PRESET_IONS[5];
    return fillDOrbitals(ion.d, spinModel);
  }, [isManual, manualBoxes, selectedIonId, spinModel]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Most transition-metal compounds are attracted into an external magnetic field (
          <strong>paramagnetism</strong>) because they contain <strong>unpaired electrons</strong> in
          partially filled <InlineMath math={String.raw`(n-1)d`} /> orbitals. Species in which every
          electron is spin-paired (<InlineMath math={String.raw`d^0`} /> or <InlineMath math={String.raw`d^{10}`} />{' '}
          in free/weak-field ions, or low-spin <InlineMath math={String.raw`d^6`} />) are weakly
          repelled (<strong>diamagnetism</strong>).
        </p>

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 space-y-2 text-sm">
          <div className="font-bold text-cyan-300">Derivation of the Spin-Only Formula</div>
          <p>
            In <InlineMath math={String.raw`3d`} /> ions, surrounding ligands strongly quench
            (average out) the orbital angular momentum contribution (<InlineMath math={String.raw`L\approx 0`} />),
            leaving electron spin <InlineMath math={String.raw`S`} /> dominant. For{' '}
            <InlineMath math={String.raw`n`} /> parallel unpaired electrons,{' '}
            <InlineMath math={String.raw`S = n/2`} />:
          </p>
          <BlockMath
            math={String.raw`\mu_{\text{so}} \approx 2\sqrt{S(S+1)}\,\mu_B = 2\sqrt{\frac{n}{2}\left(\frac{n}{2}+1\right)}\,\mu_B = \sqrt{n(n+2)}\,\text{BM}`}
          />
          <p className="text-xs text-white/70">
            Notice the caveats: spin-only values are approximations! Actual complexes can vary due to
            orbital contributions (<InlineMath math={String.raw`\text{Co}^{2+}`} />), spin–orbit coupling,
            strong-field ligand pairing (low-spin <InlineMath math={String.raw`[\text{Fe(CN)}_6]^{4-}`} />{' '}
            has <InlineMath math={String.raw`n=0`} />), or collective ferromagnetism in metallic Fe, Co, Ni.
          </p>
        </div>
      </section>

      {/* Signature Interactive Lab 05 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Magnet className="w-3.5 h-3.5" />
              Interactive Laboratory 05 · Signature Feature
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              d-Orbital Occupation &amp; Spin-Only Magnetic Moment Calculator
            </h3>
          </div>
          <button
            type="button"
            onClick={() => selectPreset(PRESET_IONS[5], 'max-spin')}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-white/80 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to Mn²⁺
          </button>
        </div>

        {/* Ion & Model Selectors */}
        <div className="flex flex-wrap gap-1.5">
          {PRESET_IONS.map((ion) => (
            <button
              key={ion.id}
              type="button"
              onClick={() => selectPreset(ion)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                !isManual && selectedIonId === ion.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {ion.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-white/60">Occupation Model:</span>
          <button
            type="button"
            onClick={() => switchModel('max-spin')}
            className={`px-3 py-1 rounded-lg border cursor-pointer ${
              spinModel === 'max-spin'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            Maximum-Spin (Weak Field / Free Ion)
          </button>
          <button
            type="button"
            onClick={() => switchModel('low-spin-octahedral')}
            className={`px-3 py-1 rounded-lg border cursor-pointer ${
              spinModel === 'low-spin-octahedral'
                ? 'bg-violet-500/20 border-violet-400 text-violet-200 font-bold'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            Low-Spin Octahedral (Strong Field t₂g first)
          </button>
        </div>

        {/* 5 Orbital Boxes + Live Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#060916] rounded-2xl border border-white/10 p-4 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex justify-between text-xs font-mono text-white/60">
              <span>Click any d-orbital box to cycle (0 → ↑ → ↑↓)</span>
              <span>Total d: {occ.dElectrons} e⁻</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {occ.boxes.map((val, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => stepBox(idx)}
                  className={`rounded-xl border py-3.5 px-1 text-center cursor-pointer transition-all ${
                    val === 1
                      ? 'bg-amber-500/15 border-amber-400/50 text-amber-300'
                      : val === 2
                        ? 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200'
                        : 'bg-white/[0.03] border-white/10 text-white/35'
                  }`}
                >
                  <div className="text-xl font-mono font-bold leading-none">
                    {val === 0 ? '—' : val === 1 ? '↑' : '↑↓'}
                  </div>
                  <div className="text-[10px] font-mono mt-1.5 opacity-75">
                    {ORBITAL_NAMES[idx]}
                  </div>
                </button>
              ))}
            </div>
            <p className="text-xs text-white/75">{occ.diagnosticNote}</p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-slate-400">Unpaired (n)</div>
              <div className="text-2xl font-bold font-mono text-amber-300">{occ.unpaired}</div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="text-slate-400">Total Spin (S)</div>
              <div className="text-2xl font-bold font-mono text-cyan-300">{occ.totalSpinS}</div>
            </div>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/35 p-3 col-span-2">
              <div className="flex justify-between items-center">
                <span className="text-emerald-200 font-semibold">Spin-Only Moment μ_so</span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-black/30 text-white">
                  {occ.magnetism}
                </span>
              </div>
              <div className="text-2xl font-bold font-mono text-white mt-1">
                {occ.muSpinOnlyBM.toFixed(2)} BM
              </div>
              <div className="text-[11px] font-mono text-emerald-200/75">
                √({occ.unpaired} × {occ.unpaired + 2}) = {occ.muSpinOnlyBM.toFixed(4)} μ_B
              </div>
            </div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 02 — Spin-Only Magnetic Moment of Aqueous Mn²⁺"
        principle="Maximum-spin Hund occupation of 3d orbitals + μ_so = √(n(n+2)) BM"
        problem={String.raw`Calculate the spin-only magnetic moment ($\mu_{\text{so}}$) of $\text{Mn}^{2+}\ (Z=25)$ in its maximum-spin $3d$ description and state its magnetic classification.`}
        steps={[
          {
            label: 'Step 1 · Electronic Configuration',
            content: String.raw`Neutral $\text{Mn}$ is $[\text{Ar}]\,3d^5 4s^2$. Removing the two outer $4s$ electrons leaves $\text{Mn}^{2+}: [\text{Ar}]\,3d^5$.`,
          },
          {
            label: 'Step 2 · Count Unpaired Electrons',
            content: String.raw`Under Hund's rule across five nearly degenerate $3d$ orbitals, all $5$ electrons occupy separate orbitals with parallel spins: $n = 5$, total spin $S = 5/2$.`,
          },
          {
            label: 'Step 3 · Apply Spin-Only Formula',
            content: String.raw`$\mu_{\text{so}} = \sqrt{5(5+2)} = \sqrt{35} \approx 5.92\ \text{BM}$ (Paramagnetic).`,
          },
        ]}
        answer={String.raw`$\mu_{\text{so}} \approx 5.92\ \text{BM}$ (Paramagnetic, $n=5$).`}
      />

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="For 3d ions where ligands quench orbital angular momentum, μ_so = √(n(n+2)) BM maps unpaired electrons directly to magnetic susceptibility—ranging from 0 BM (d⁰, d¹⁰, low-spin d⁶) up to 5.92 BM (high-spin d⁵); lanthanoids, however, retain unquenched orbital momentum and require spin–orbit coupling."
      />
    </article>
  );
};
