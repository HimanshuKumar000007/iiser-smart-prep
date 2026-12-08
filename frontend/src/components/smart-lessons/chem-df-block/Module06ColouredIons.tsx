import React, { useMemo, useState } from 'react';
import { Palette, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import {
  TRANSITION_COLOUR_CATALOG,
  photonEnergyFromWavelengthNm,
} from './dAndFBlockEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module06ColouredIons: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [speciesId, setSpeciesId] = useState<string>('MnO4_-');
  const [lambdaNm, setLambdaNm] = useState<number>(525);

  const selected = useMemo(
    () => TRANSITION_COLOUR_CATALOG.find((s) => s.id === speciesId) ?? TRANSITION_COLOUR_CATALOG[14],
    [speciesId]
  );

  const photon = useMemo(() => photonEnergyFromWavelengthNm(lambdaNm), [lambdaNm]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          An isolated gas-phase <InlineMath math={String.raw`\text{Ti}^{3+}`} /> ion is{' '}
          <strong>colourless</strong> because all five <InlineMath math={String.raw`3d`} /> orbitals
          have identical energy. Place six water molecules around it in solution, however, and{' '}
          <InlineMath math={String.raw`[\text{Ti}(\text{H}_2\text{O})_6]^{3+}`} /> turns vividly{' '}
          <strong>violet</strong>! Surrounding ligands break <InlineMath math={String.raw`d`} />-orbital
          degeneracy (splitting octahedral orbitals into lower <InlineMath math={String.raw`t_{2g}`} />{' '}
          and higher <InlineMath math={String.raw`e_g`} /> sets separated by{' '}
          <InlineMath math={String.raw`\Delta_o`} />), allowing electrons to absorb visible photons
          and jump between <InlineMath math={String.raw`d`} /> levels (<strong><InlineMath math={String.raw`d\text{–}d`} /> transitions</strong>).
        </p>

        <BlockMath math={String.raw`\Delta E = h\nu = \frac{hc}{\lambda} \approx \frac{119627}{\lambda\,(\text{nm})}\text{ kJ mol}^{-1}`} />

        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.05] p-5 text-sm space-y-2">
          <div className="flex items-center gap-2 font-bold text-amber-300">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            Mandatory IAT Exception: Why Is Formal d⁰ MnO₄⁻ Intensely Purple?
          </div>
          <p className="text-white/85">
            While simple <InlineMath math={String.raw`d^0`} /> (<InlineMath math={String.raw`\text{Sc}^{3+}, \text{Ti}^{4+}`} />)
            and <InlineMath math={String.raw`d^{10}`} /> (<InlineMath math={String.raw`\text{Cu}^+, \text{Zn}^{2+}`} />)
            aquated ions cannot undergo <InlineMath math={String.raw`d\text{–}d`} /> transitions and appear
            colourless, <strong>not every <InlineMath math={String.raw`d^0`} /> compound is colourless</strong>!
            In <InlineMath math={String.raw`\text{MnO}_4^-`} /> (purple, Mn +7),{' '}
            <InlineMath math={String.raw`\text{CrO}_4^{2-}`} /> (yellow, Cr +6), and{' '}
            <InlineMath math={String.raw`\text{Cr}_2\text{O}_7^{2-}`} /> (orange, Cr +6), a full{' '}
            <strong>Oxygen <InlineMath math={String.raw`2p`} /> orbital transfers electron density briefly
            into an empty Metal <InlineMath math={String.raw`3d`} /> orbital</strong> upon absorbing
            visible light—called a <strong>Ligand-to-Metal Charge Transfer (LMCT)</strong> transition!
            Because charge-transfer transitions are Laporte-allowed, they are orders of magnitude
            more intense than <InlineMath math={String.raw`d\text{–}d`} /> colours (compare faint{' '}
            <InlineMath math={String.raw`d^5`} /> spin-forbidden <InlineMath math={String.raw`\text{Mn}^{2+}`} />{' '}
            pink vs intensely dark purple <InlineMath math={String.raw`\text{MnO}_4^-`} />!).
          </p>
        </div>
      </section>

      {/* Signature Interactive Lab 06 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5" />
            Interactive Laboratory 06 · Signature Feature
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            Transition Metal Ion Colour &amp; Electronic Transition Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {TRANSITION_COLOUR_CATALOG.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSpeciesId(item.id);
                if (item.lambdaApproxNm && item.lambdaApproxNm >= 380 && item.lambdaApproxNm <= 750) {
                  setLambdaNm(item.lambdaApproxNm);
                }
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold border flex items-center gap-1.5 cursor-pointer ${
                speciesId === item.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-black/30 shrink-0"
                style={{ backgroundColor: item.swatchHex }}
              />
              {item.species.replace(' / hydrolyzed', '')} (d{item.dCount})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#060916] rounded-2xl border border-white/10 p-4 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl border-2 border-white/25 shadow-inner shrink-0"
                style={{ backgroundColor: selected.swatchHex }}
                aria-label={`Representative solution colour: ${selected.representativeColour}`}
              />
              <div>
                <div className="text-lg font-bold font-mono text-white">{selected.species}</div>
                <div className="text-sm font-semibold text-amber-300">
                  {selected.representativeColour} · ({selected.environment})
                </div>
                <div className="text-xs font-mono text-cyan-300 mt-0.5">
                  Ox: +{selected.oxState} · Formal d{selected.dCount} · {selected.mechanism}
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">{selected.explanation}</p>
            <p className="text-[11px] text-white/50">
              Swatches are illustrative solution appearances under representative laboratory conditions;
              actual colour depends on ligands, geometry, hydrolysis, and concentration.
            </p>
          </div>

          {/* Photon Energy & Complementary Absorption Mode */}
          <div className="lg:col-span-6 rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3 text-xs">
            <div className="font-bold text-indigo-300 uppercase tracking-wider text-[11px]">
              Photon Splitting Calculator (ΔE = hc / λ)
            </div>
            <div className="flex justify-between">
              <span className="text-white/75">Absorbed Wavelength (λ):</span>
              <span className="font-mono font-bold text-cyan-300">{lambdaNm} nm</span>
            </div>
            <input
              type="range"
              min={380}
              max={750}
              step={5}
              value={lambdaNm}
              onChange={(e) => setLambdaNm(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="grid grid-cols-2 gap-2 font-mono">
              <div className="rounded-lg bg-black/40 p-2.5">
                <div className="text-slate-400">Splitting Energy</div>
                <div className="text-white font-bold">{photon.energyKjMol.toFixed(1)} kJ/mol</div>
                <div className="text-white/60 text-[10px]">{photon.energyEv.toFixed(2)} eV</div>
              </div>
              <div className="rounded-lg bg-black/40 p-2.5">
                <div className="text-slate-400">Absorbed Band</div>
                <div className="text-amber-300 font-bold">{photon.absorbedHueLabel}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Visible solution colour requires an electronic excitation matching visible-photon energy: partially filled d¹–d⁹ complexes typically use ligand-split d–d transitions, whereas strongly coloured formal d⁰ oxoanions (MnO₄⁻, CrO₄²⁻, Cr₂O₇²⁻) rely on intense ligand-to-metal charge transfer."
      />
    </article>
  );
};
