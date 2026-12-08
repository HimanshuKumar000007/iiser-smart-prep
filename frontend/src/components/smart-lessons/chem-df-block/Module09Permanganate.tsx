import React, { useMemo, useState } from 'react';
import { FlaskConical } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { ModuleFooter } from './ModuleFooter';
import { ReactionVisualizer } from './ReactionVisualizer';
import { Molecule3DViewport } from '../chem-bonding/Molecule3DViewport';
import {
  OXOANION_3D_STRUCTURES,
  REDOX_TEMPLATES,
  computeEquivalentMass,
} from './dAndFBlockEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

type MediumKey = 'acidic' | 'neutral' | 'alkaline';

const MEDIUM_META: Record<
  MediumKey,
  {
    label: string;
    product: string;
    finalOx: number;
    nFactor: number;
    productColour: string;
    swatchHex: string;
    halfId: string;
    note: string;
  }
> = {
  acidic: {
    label: 'Acidic Medium (e.g. dil. H₂SO₄)',
    product: 'Mn²⁺ (aq)',
    finalOx: 2,
    nFactor: 5,
    productColour: 'Very pale pink (appears colourless at dilute endpoints)',
    swatchHex: '#fce7f3',
    halfId: 'permanganate_acidic_half',
    note: 'Five electrons transferred (+7 → +2). Self-indicating: the first excess drop of purple MnO₄⁻ signals stoichiometric endpoint.',
  },
  neutral: {
    label: 'Neutral / Mildly Alkaline Medium',
    product: 'MnO₂ (s)',
    finalOx: 4,
    nFactor: 3,
    productColour: 'Dark brown MnO₂ precipitate',
    swatchHex: '#78350f',
    halfId: 'permanganate_neutral_half',
    note: 'Three electrons transferred (+7 → +4). Note: oxidizes I⁻ to iodate IO₃⁻ in neutral/alkaline water (contrast with I₂ in acid!).',
  },
  alkaline: {
    label: 'Strongly Alkaline Textbook Pathway',
    product: 'MnO₄²⁻ (aq)',
    finalOx: 6,
    nFactor: 1,
    productColour: 'Dark green manganate(VI)',
    swatchHex: '#15803d',
    halfId: 'permanganate_alkaline_half',
    note: 'One electron gained (+7 → +6). Actual outcome always depends on reducing agent strength and excess alkali concentration.',
  },
};

export const Module09Permanganate: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [medium, setMedium] = useState<MediumKey>('acidic');
  const [showManganate3D, setShowManganate3D] = useState<boolean>(false);
  const [rxnTab, setRxnTab] = useState<string>('permanganate_fe2_acidic');

  const mMeta = MEDIUM_META[medium];
  const eqMass = computeEquivalentMass(158, mMeta.nFactor).equivalentMass;
  const mediumRxn = useMemo(
    () => REDOX_TEMPLATES.find((r) => r.id === mMeta.halfId)!,
    [mMeta.halfId]
  );
  const selectedFullRxn = useMemo(
    () => REDOX_TEMPLATES.find((r) => r.id === rxnTab) ?? REDOX_TEMPLATES[8],
    [rxnTab]
  );

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Potassium permanganate (<InlineMath math={String.raw`\text{KMnO}_4`} />) is dark
          violet-purple, containing tetrahedral manganese(VII) with a formal{' '}
          <InlineMath math={String.raw`d^0`} /> configuration whose rich purple colour stems from{' '}
          <InlineMath math={String.raw`\text{O}(2p)\to\text{Mn}(3d)`} /> charge transfer. Unlike
          dichromate—which reduces cleanly only in acid—permanganate adjusts its reduction product{' '}
          <strong>depending on the reaction medium and reductant</strong>!
        </p>

        <div className="rounded-2xl border border-white/10 bg-[#080E22] p-4 space-y-2 text-xs sm:text-sm">
          <div className="font-bold text-cyan-300">
            Conceptual Transformation Sequence: Pyrolusite (MnO₂) → Manganate → Permanganate
          </div>
          <BlockMath
            math={String.raw`2\text{MnO}_2 + 4\text{KOH} + \text{O}_2 \longrightarrow 2\text{K}_2\text{MnO}_4 + 2\text{H}_2\text{O}, \qquad 3\text{MnO}_4^{2-} + 4\text{H}^+ \longrightarrow 2\text{MnO}_4^- + \text{MnO}_2 + 2\text{H}_2\text{O}`}
          />
          <p className="text-xs text-white/70">
            Notice that acidifying green manganate(<InlineMath math={String.raw`+6`} />) triggers{' '}
            <strong>disproportionation</strong> into purple permanganate(<InlineMath math={String.raw`+7`} />)
            and insoluble <InlineMath math={String.raw`\text{MnO}_2(+4)`} />!
          </p>
        </div>
      </section>

      {/* Signature Interactive Lab 09 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <FlaskConical className="w-3.5 h-3.5" />
              Interactive Laboratory 09 · Signature Feature
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Permanganate Medium-Dependent Redox &amp; Equivalent Mass Lab
            </h3>
          </div>
          <div className="flex gap-1.5 text-xs">
            {(
              [
                ['acidic', 'Acidic (n=5)'],
                ['neutral', 'Neutral/Mild (n=3)'],
                ['alkaline', 'Strong Alkali (n=1)'],
              ] as [MediumKey, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setMedium(k)}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  medium === k
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 space-y-2">
            <div className="flex gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => setShowManganate3D(false)}
                className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                  !showManganate3D ? 'bg-purple-500/25 border-purple-400 text-purple-200 font-bold' : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                3D MnO₄⁻ (+7, d⁰)
              </button>
              <button
                type="button"
                onClick={() => setShowManganate3D(true)}
                className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                  showManganate3D ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold' : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                3D MnO₄²⁻ (+6, d¹)
              </button>
            </div>
            <Molecule3DViewport
              structure={showManganate3D ? OXOANION_3D_STRUCTURES['MnO4_2-'] : OXOANION_3D_STRUCTURES['MnO4_-']}
              heightClass="h-[270px]"
            />
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="rounded-xl bg-[#060916] border border-white/10 p-4 space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#a21caf] border border-white/25" title="Purple MnO4-" />
                  <span className="font-mono text-white/60">→</span>
                  <div
                    className="w-8 h-8 rounded-lg border border-white/25"
                    style={{ backgroundColor: mMeta.swatchHex }}
                    title={mMeta.productColour}
                  />
                  <div>
                    <div className="font-bold text-white text-sm">
                      Mn(+7) → Mn(+{mMeta.finalOx}) in {mMeta.product}
                    </div>
                    <div className="text-white/65">{mMeta.productColour}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 font-mono">
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Ox Change (n)</div>
                  <div className="text-xl font-bold text-amber-300">{mMeta.nFactor} e⁻</div>
                </div>
                <div className="rounded-lg bg-white/[0.03] p-2.5">
                  <div className="text-slate-400">Molar Mass</div>
                  <div className="text-xl font-bold text-white">158 g</div>
                </div>
                <div className="rounded-lg bg-emerald-500/10 border border-emerald-400/30 p-2.5">
                  <div className="text-emerald-300">Eq. Mass (M/n)</div>
                  <div className="text-xl font-bold text-white">
                    {eqMass.toFixed(2).replace(/\.00$/, '')} g/eq
                  </div>
                </div>
              </div>

              <p className="text-white/80">{mMeta.note}</p>
            </div>

            <ReactionVisualizer reaction={mediumRxn} />
          </div>
        </div>

        {/* Full Balanced Equations Showcase */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Complete Balanced Permanganate &amp; Manganate Equations
            </span>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {[
                ['permanganate_fe2_acidic', 'MnO₄⁻ + Fe²⁺'],
                ['permanganate_oxalate_acidic', 'MnO₄⁻ + C₂O₄²⁻'],
                ['manganate_disproportionation', 'MnO₄²⁻ Disproportionation'],
              ].map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setRxnTab(id)}
                  className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                    rxnTab === id
                      ? 'bg-cyan-500 text-black border-cyan-400 font-bold'
                      : 'bg-white/5 text-white/75 border-white/10'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          <ReactionVisualizer reaction={selectedFullRxn} />
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 04 — Electron-Equivalent Factors & Equivalent Masses of KMnO₄ Across All 3 Media"
        principle="n = |Δ(oxidation state)| and E = M / n (M ≈ 158 g mol⁻¹)"
        problem={String.raw`Calculate the electron-equivalent factor ($n$) and equivalent mass ($E$) of $\text{KMnO}_4$ ($M = 158\text{ g mol}^{-1}$) when reduced to (a) $\text{Mn}^{2+}$ in acid, (b) $\text{MnO}_2$ in neutral/mildly alkaline medium, and (c) $\text{MnO}_4^{2-}$ in strongly alkaline medium.`}
        steps={[
          {
            label: 'Acidic Medium (→ Mn²⁺)',
            content: String.raw`$\text{Mn}(+7)\to\text{Mn}(+2) \implies n = |2 - 7| = 5 \implies E = \frac{158}{5} = 31.60\text{ g/eq}$.`,
          },
          {
            label: 'Neutral / Mildly Alkaline (→ MnO₂)',
            content: String.raw`$\text{Mn}(+7)\to\text{Mn}(+4) \implies n = |4 - 7| = 3 \implies E = \frac{158}{3} \approx 52.67\text{ g/eq}$.`,
          },
          {
            label: 'Strongly Alkaline (→ MnO₄²⁻)',
            content: String.raw`$\text{Mn}(+7)\to\text{Mn}(+6) \implies n = |6 - 7| = 1 \implies E = \frac{158}{1} = 158.00\text{ g/eq}$.`,
          },
        ]}
        answer={String.raw`$31.60\text{ g/eq}$ (acidic, $n=5$), $52.67\text{ g/eq}$ (neutral, $n=3$), and $158\text{ g/eq}$ (strongly alkaline, $n=1$).`}
      />

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Permanganate does not have a single universal equivalent mass: its electron-equivalent factor shifts across 5 (acidic Mn²⁺), 3 (neutral/mildly alkaline MnO₂), and 1 (strongly alkaline MnO₄²⁻), while manganate(VI) spontaneously disproportionates upon acidification."
      />
    </article>
  );
};
