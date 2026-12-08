import React, { useMemo, useState } from 'react';
import { FlaskConical, ShieldAlert } from 'lucide-react';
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

export const Module08Dichromate: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [mediumChoice, setMediumChoice] = useState<'acidic' | 'alkaline'>('acidic');
  const [rxnId, setRxnId] = useState<string>('dichromate_fe2');

  const eqTemplate = useMemo(
    () => REDOX_TEMPLATES.find((r) => r.id === 'chromate_dichromate_eq')!,
    []
  );
  const activeRedox = useMemo(
    () => REDOX_TEMPLATES.find((r) => r.id === rxnId) ?? REDOX_TEMPLATES[2],
    [rxnId]
  );

  const active3D =
    mediumChoice === 'acidic'
      ? OXOANION_3D_STRUCTURES['Cr2O7_2-']
      : OXOANION_3D_STRUCTURES['CrO4_2-'];

  const eqMass = computeEquivalentMass(294, 6);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Transition-metal oxides exhibit a systematic shift in acid–base character with rising
          oxidation state: low-valent ionic oxides (<InlineMath math={String.raw`\text{CrO},\ \text{MnO}`} />)
          are <strong>basic</strong>, intermediate oxides (<InlineMath math={String.raw`\text{Cr}_2\text{O}_3`} />)
          are <strong>amphoteric</strong>, and high-valent covalent oxides (<InlineMath math={String.raw`\text{CrO}_3,\ \text{Mn}_2\text{O}_7`} />)
          are strongly <strong>acidic</strong>, dissolving in alkali to form colored oxoanions.
        </p>

        <div className="rounded-2xl border border-white/10 bg-[#080E22] p-4 space-y-2 text-xs sm:text-sm">
          <div className="font-bold text-amber-300">
            Conceptual Transformation Sequence: Chromite Ore → Chromate → Dichromate
          </div>
          <BlockMath
            math={String.raw`4\text{FeCr}_2\text{O}_4 + 8\text{Na}_2\text{CO}_3 + 7\text{O}_2 \longrightarrow 8\text{Na}_2\text{CrO}_4 + 2\text{Fe}_2\text{O}_3 + 8\text{CO}_2`}
          />
          <BlockMath
            math={String.raw`2\text{Na}_2\text{CrO}_4 + 2\text{H}^+ \longrightarrow \text{Na}_2\text{Cr}_2\text{O}_7 + 2\text{Na}^+ + \text{H}_2\text{O}, \qquad \text{Na}_2\text{Cr}_2\text{O}_7 + 2\text{KCl} \longrightarrow \text{K}_2\text{Cr}_2\text{O}_7\downarrow + 2\text{NaCl}`}
          />
          <p className="text-xs text-white/70">
            Notice why <InlineMath math={String.raw`\text{K}_2\text{Cr}_2\text{O}_7`} /> precipitates
            cleanly: potassium dichromate is much less soluble in cold water than sodium dichromate.
          </p>
        </div>

        <div className="rounded-2xl border border-rose-500/25 bg-rose-500/[0.05] p-4 text-xs sm:text-sm flex items-start gap-2.5">
          <ShieldAlert className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
          <div>
            <strong className="text-rose-300">Environmental &amp; Health Hazard:</strong> Hexavalent
            chromium (<InlineMath math={String.raw`\text{Cr(VI)}`} />) salts are toxic, corrosive, and
            carcinogenic oxidizers; all reactions below are strictly conceptual and digital.
          </div>
        </div>
      </section>

      {/* Signature Interactive Lab 08 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <FlaskConical className="w-3.5 h-3.5" />
              Interactive Laboratory 08 · Signature Feature
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Chromate–Dichromate Equilibrium &amp; Redox Studio
            </h3>
          </div>
          <div className="flex gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setMediumChoice('acidic')}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                mediumChoice === 'acidic'
                  ? 'bg-orange-500 text-black border-orange-400'
                  : 'bg-white/5 text-white/75 border-white/10'
              }`}
            >
              More Acidic (Dichromate, Cr₂O₇²⁻)
            </button>
            <button
              type="button"
              onClick={() => setMediumChoice('alkaline')}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                mediumChoice === 'alkaline'
                  ? 'bg-yellow-400 text-black border-yellow-300'
                  : 'bg-white/5 text-white/75 border-white/10'
              }`}
            >
              More Basic (Chromate, CrO₄²⁻)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6">
            <Molecule3DViewport structure={active3D} heightClass="h-[290px]" />
          </div>
          <div className="lg:col-span-6 space-y-3 text-xs">
            <div className="rounded-xl bg-[#060916] border border-white/10 p-4 space-y-2">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl border border-white/25 shrink-0"
                  style={{ backgroundColor: mediumChoice === 'acidic' ? '#f97316' : '#eab308' }}
                />
                <div>
                  <div className="font-bold text-sm text-white">
                    {mediumChoice === 'acidic' ? 'Orange Solution · Dichromate (Cr₂O₇²⁻)' : 'Yellow Solution · Chromate (CrO₄²⁻)'}
                  </div>
                  <div className="font-mono text-amber-300">
                    Chromium Oxidation State = +6 (in BOTH species!)
                  </div>
                </div>
              </div>
              <p className="text-white/80">
                {mediumChoice === 'acidic'
                  ? 'Added H⁺ protonates chromate and drives condensation into corner-sharing Cr₂O₇²⁻ tetrahedra (bridge Cr–O = 179 pm, angle 126°, terminal Cr–O = 163 pm).'
                  : 'Added OH⁻ neutralizes H⁺, shifting Le Chatelier’s equilibrium left back to monomeric tetrahedral CrO₄²⁻ (all Cr–O = 166 pm).'}
              </p>
              <div className="text-[11px] text-white/55 border-t border-white/10 pt-2">
                Qualitative equilibrium illustration (actual speciation also involves HCrO₄⁻ and total Cr concentration). Both species contain Cr(+6), so this pH switch is NOT a redox process.
              </div>
            </div>

            <ReactionVisualizer
              reaction={eqTemplate}
              showSafetyNote="Theoretical equilibrium only; hexavalent Cr(VI) is toxic."
            />
          </div>
        </div>

        {/* Redox Selector */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Acidic Dichromate Oxidations (n = 6 e⁻, Eq. Mass = {eqMass.equivalentMass} g/eq)
            </span>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {[
                ['dichromate_half_acidic', 'Reduction Half (6e⁻)'],
                ['dichromate_fe2', 'Cr₂O₇²⁻ + Fe²⁺'],
                ['dichromate_iodide', 'Cr₂O₇²⁻ + I⁻'],
              ].map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setRxnId(id)}
                  className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                    rxnId === id
                      ? 'bg-cyan-500 text-black border-cyan-400 font-bold'
                      : 'bg-white/5 text-white/75 border-white/10'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <ReactionVisualizer reaction={activeRedox} />
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 03 — Balancing Cr₂O₇²⁻ + Fe²⁺ in Acid & Equivalent Mass of K₂Cr₂O₇"
        principle="6-electron Cr(VI) → Cr(III) reduction half-reaction"
        problem={String.raw`Balance the acidic net ionic reaction between dichromate ($\text{Cr}_2\text{O}_7^{2-}$) and $\text{Fe}^{2+}$, and find the equivalent mass of $\text{K}_2\text{Cr}_2\text{O}_7$ (using classroom $M = 294\text{ g mol}^{-1}$).`}
        steps={[
          {
            label: 'Step 1 · Reduction & Oxidation Halves',
            content: String.raw`Each Cr drops from $+6$ to $+3$ (two Cr atoms gain $6e^-$ total): $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \to 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$. Oxidation half: $\text{Fe}^{2+} \to \text{Fe}^{3+} + e^-$.`,
          },
          {
            label: 'Step 2 · Cancel Electrons & Verify Charge',
            content: String.raw`Multiply Fe half by $6$ and add: $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6\text{Fe}^{2+} \to 2\text{Cr}^{3+} + 7\text{H}_2\text{O} + 6\text{Fe}^{3+}$. Net charge check: $(-2 + 14 + 12) = +24 = (6 + 18)$.`,
          },
          {
            label: 'Step 3 · Equivalent Mass',
            content: String.raw`For $n=6$, $E = \frac{M}{n} = \frac{294}{6} = 49\text{ g/eq}$.`,
          },
        ]}
        answer={String.raw`1:6 mole ratio ($\text{Cr}_2\text{O}_7^{2-} : \text{Fe}^{2+}$) and equivalent mass $E(\text{K}_2\text{Cr}_2\text{O}_7) = 49\text{ g/eq}$.`}
      />

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Chromate (yellow, tetrahedral) and dichromate (orange, corner-shared dimer) interconvert reversibly with pH without changing Cr(+6), whereas acidic dichromate reduction to Cr³⁺ cleanly transfers 6 electrons (n = 6, E = 49 g/eq)."
      />
    </article>
  );
};
