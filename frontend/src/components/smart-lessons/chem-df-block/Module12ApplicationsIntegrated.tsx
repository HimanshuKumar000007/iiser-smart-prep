import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import {
  computeSpinOnlyMagneticMoment,
  getTransitionIonConfiguration,
} from './dAndFBlockEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

interface ComparisonPreset {
  id: string;
  label: string;
  items: {
    label: string;
    symbol: string;
    oxState: number;
    block: string;
    unpairedModel: string;
    colourNote: string;
    application: string;
  }[];
  takeaway: string;
}

const COMPARE_PRESETS: ComparisonPreset[] = [
  {
    id: 'd0_d10',
    label: 'd⁰ vs d¹⁰ & LMCT Contrast',
    items: [
      { label: 'Sc³⁺', symbol: 'Sc', oxState: 3, block: '3d (d⁰)', unpairedModel: '0 e⁻ (0 BM, Dia)', colourNote: 'Colourless (no d–d)', application: 'Al–Sc aerospace alloys' },
      { label: 'MnO₄⁻ (Mn+7)', symbol: 'Mn', oxState: 7, block: '3d (d⁰)', unpairedModel: '0 e⁻ (Dia)', colourNote: 'Deep Purple (LMCT)', application: 'Redox analytical titrations' },
      { label: 'Cu⁺', symbol: 'Cu', oxState: 1, block: '3d (d¹⁰)', unpairedModel: '0 e⁻ (0 BM, Dia)', colourNote: 'Colourless (no d–d)', application: 'Catalytic cross-coupling' },
      { label: 'Cu²⁺', symbol: 'Cu', oxState: 2, block: '3d (d⁹)', unpairedModel: '1 e⁻ (1.73 BM, Para)', colourNote: 'Blue (d–d)', application: 'Electrical alloys & enzymes' },
      { label: 'Zn²⁺', symbol: 'Zn', oxState: 2, block: '3d (d¹⁰)', unpairedModel: '0 e⁻ (0 BM, Dia)', colourNote: 'Colourless (no d–d)', application: 'Carbonic anhydrase & brass' },
    ],
    takeaway: 'Comparing Sc³⁺, Cu⁺, Zn²⁺ vs MnO₄⁻ shows why formal d⁰/d¹⁰ removes d–d bands, yet MnO₄⁻ stays intensely purple via Ligand-to-Metal Charge Transfer!',
  },
  {
    id: 'contraction',
    label: 'Lanthanoid Contraction Twins',
    items: [
      { label: 'Zr⁴⁺ (4d)', symbol: 'Zr', oxState: 4, block: '4d (4d⁰)', unpairedModel: '0 e⁻ (72 pm CN6)', colourNote: 'Colourless', application: 'Corrosion-resistant cladding' },
      { label: 'Hf⁴⁺ (5d)', symbol: 'Hf', oxState: 4, block: '5d (4f¹⁴ 5d⁰)', unpairedModel: '0 e⁻ (71 pm CN6)', colourNote: 'Colourless', application: 'High-k semiconductor dielectrics' },
      { label: 'La³⁺ (4f⁰)', symbol: 'La', oxState: 3, block: '4f⁰', unpairedModel: '0 e⁻ (103.2 pm)', colourNote: 'Colourless', application: 'High-index camera lenses' },
      { label: 'Gd³⁺ (4f⁷)', symbol: 'Gd', oxState: 3, block: '4f⁷', unpairedModel: '7 e⁻ (7.94 BM, L=0)', colourNote: 'Colourless (UV bands)', application: 'Chelated MRI contrast agents' },
      { label: 'Lu³⁺ (4f¹⁴)', symbol: 'Lu', oxState: 3, block: '4f¹⁴', unpairedModel: '0 e⁻ (86.1 pm)', colourNote: 'Colourless', application: 'PET scintillator crystals' },
    ],
    takeaway: 'Shrinking 4f radii from La³⁺ (103.2 pm) to Lu³⁺ (86.1 pm) causes 5d Hf⁴⁺ (71 pm) to match 4d Zr⁴⁺ (72 pm) in size!',
  },
  {
    id: 'bio_tech',
    label: 'Biology & Modern Technology',
    items: [
      { label: 'Fe²⁺ (Haem)', symbol: 'Fe', oxState: 2, block: '3d (d⁶)', unpairedModel: 'Reversible O₂ spin shift', colourNote: 'Red oxyhaemoglobin', application: 'Oxygen transport in blood' },
      { label: 'Co³⁺ (B₁₂)', symbol: 'Co', oxState: 3, block: '3d (d⁶)', unpairedModel: 'Low-spin corrin ring', colourNote: 'Crimson (cobalamin)', application: 'Vitamin B₁₂ cofactor' },
      { label: 'Cr³⁺ (Steels)', symbol: 'Cr', oxState: 3, block: '3d (d³)', unpairedModel: '3 e⁻ (3.87 BM)', colourNote: 'Passivating Cr₂O₃ film', application: 'Stainless steel corrosion barrier' },
      { label: 'Nd³⁺ (NdFeB)', symbol: 'Nd', oxState: 3, block: '4f³', unpairedModel: 'Strong spin–orbit L+S', colourNote: 'Violet-pink salts', application: 'EV & wind-turbine permanent magnets' },
      { label: 'Eu³⁺ (Phosphor)', symbol: 'Eu', oxState: 3, block: '4f⁶', unpairedModel: 'J-level spin-orbit', colourNote: 'Sharp red emission', application: 'LED & display phosphors' },
    ],
    takeaway: 'Every technological and biological application harnesses specific d or f subshell energies: reversible Fe²⁺ spin-pairing, Cr₂O₃ passivation, or shielded 4f optical/magnetic transitions.',
  },
];

export const Module12ApplicationsIntegrated: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [presetId, setPresetId] = useState<string>('d0_d10');

  const activePreset =
    COMPARE_PRESETS.find((p) => p.id === presetId) ?? COMPARE_PRESETS[0];

  const spinRef = computeSpinOnlyMagneticMoment(5);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          To solve integrated IISER IAT questions without brute-force memorization, walk through a
          unified <strong>11-step electronic-structure-to-property pipeline</strong> connecting every
          module of this chapter:
        </p>

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 text-xs sm:text-sm">
          <div className="font-bold text-cyan-300 mb-2">
            Integrated Reasoning Chain: Configuration → Observable Properties → Applications
          </div>
          <p className="font-mono text-white/90 leading-relaxed">
            Periodic Position → Neutral Config → Ion Config (ns first) → d/f Count → Unpaired e⁻ /
            Spin Model → Magnetic Moment → d–d / f–f / LMCT Transitions → E° &amp; Redox Stoichiometry →
            Technological Role
          </p>
          <p className="text-xs text-white/70 mt-2">
            Check note: spin-only benchmark for Mn²⁺ (<InlineMath math={String.raw`n=5`} />) gives{' '}
            <InlineMath math={String.raw`\mu_{\text{so}} = ${spinRef.muBM.toFixed(2)}\text{ BM}`} />,
            while lanthanoid magnets (<InlineMath math={String.raw`\text{Nd}_2\text{Fe}_{14}\text{B}`} />)
            harness both unpaired <InlineMath math={String.raw`4f`} /> spins and large unquenched orbital
            angular momentum!
          </p>
        </div>

        {/* Biological & Industrial Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-white/10 bg-[#080E22] p-4 space-y-1.5">
            <div className="font-bold text-emerald-300">Biological Metals</div>
            <ul className="list-disc list-inside text-xs space-y-1 text-white/80">
              <li><strong>Fe²⁺/Fe³⁺:</strong> Haemoglobin &amp; cytochromes (O₂ binding &amp; e⁻ transfer).</li>
              <li><strong>Co:</strong> Corrin-chelated cobalt in Vitamin B₁₂.</li>
              <li><strong>Zn²⁺:</strong> Enzyme active site (Lewis acid without risky redox side-reactions—despite non-transition status!).</li>
              <li><strong>Mn:</strong> Water-oxidizing cluster in Photosystem II.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#080E22] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">Materials, Optics &amp; Medical Contrast</div>
            <ul className="list-disc list-inside text-xs space-y-1 text-white/80">
              <li><strong>Steels &amp; Ti:</strong> Stainless passivation (Cr), high-temp tool steels (W), lightweight aerospace Ti.</li>
              <li><strong>Mischmetal:</strong> ~95% lanthanoids + ~5% Fe + traces (pyrophoric flints &amp; Mg-alloy strengthening).</li>
              <li><strong>Phosphors &amp; Optics:</strong> Eu/Tb sharp f–f emitters; CeO₂ glass polishing.</li>
              <li><strong>Gd(III) MRI agents:</strong> Formulated macrocyclic chelates (never free Gd³⁺!).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Lab 12 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Laboratory 12
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Advanced 5-Species d- and f-Block Synthesis Comparison Lab
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {COMPARE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetId(p.id)}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  presetId === p.id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#060916]">
          <table className="w-full text-xs text-left">
            <thead className="bg-white/[0.04] text-slate-400 font-mono">
              <tr>
                <th className="py-2.5 px-3">Species</th>
                <th className="py-2.5 px-3">Validated Config</th>
                <th className="py-2.5 px-3">Subshell State</th>
                <th className="py-2.5 px-3">Magnetism</th>
                <th className="py-2.5 px-3">Colour / Film</th>
                <th className="py-2.5 px-3">Application</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {activePreset.items.map((item) => {
                const cfg = getTransitionIonConfiguration(item.symbol, item.oxState);
                return (
                  <tr key={item.label} className="hover:bg-white/[0.02]">
                    <td className="py-2 px-3 font-mono font-bold text-white">{item.label}</td>
                    <td className="py-2 px-3 font-mono text-cyan-300">
                      {cfg.valid ? cfg.configuration : item.block}
                    </td>
                    <td className="py-2 px-3 font-mono text-amber-300">{item.block}</td>
                    <td className="py-2 px-3 text-white/80">{item.unpairedModel}</td>
                    <td className="py-2 px-3 text-white/80">{item.colourNote}</td>
                    <td className="py-2 px-3 text-emerald-300">{item.application}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3.5 text-xs text-emerald-100 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{activePreset.takeaway}</span>
        </div>
      </section>

      <ModuleFooter
        currentIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Mastering the d- and f-block elements means tracing every macroscopic property—metallic cohesion, variable valency, paramagnetism, d–d/LMCT colour, K₂Cr₂O₇/KMnO₄ redox stoichiometry, Zr–Hf contraction parity, and actinoid covalency—directly back to subshell energies and nuclear shielding."
      />
    </article>
  );
};
