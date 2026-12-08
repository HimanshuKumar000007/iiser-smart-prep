import React, { useState } from 'react';
import { Sliders, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { RedoxEquationVisualizer } from './RedoxEquationVisualizer';
import { REDOX_TEMPLATES, SpeciesBalanceEntry } from './chemRedoxEngine';

interface HalfReactionLabCase {
  id: string;
  label: string;
  medium: 'Acidic' | 'Basic';
  oxHalf: string;
  redHalf: string;
  overall: string;
  oxChange: string;
  redChange: string;
  steps: { stage: string; detail: string }[];
  reactants: SpeciesBalanceEntry[];
  products: SpeciesBalanceEntry[];
}

const HALF_RXN_CASES: HalfReactionLabCase[] = [
  {
    id: 'mno4_fe2_acid',
    label: 'MnO₄⁻ + Fe²⁺ (Acidic)',
    medium: 'Acidic',
    oxHalf: String.raw`5\,\text{Fe}^{2+} \longrightarrow 5\,\text{Fe}^{3+} + 5e^-`,
    redHalf: String.raw`\text{MnO}_4^- + 8\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}`,
    overall: 'MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺',
    oxChange: '5 Fe²⁺(+2) → 5 Fe³⁺(+3) + 5e⁻',
    redChange: 'MnO₄⁻(+7) + 5e⁻ → Mn²⁺(+2)',
    steps: [
      { stage: '1. Split Half-Reactions', detail: 'Fe²⁺ → Fe³⁺ (ox) and MnO₄⁻ → Mn²⁺ (red)' },
      { stage: '2. Balance O with H₂O', detail: 'MnO₄⁻ → Mn²⁺ + 4 H₂O' },
      { stage: '3. Balance H with H⁺', detail: 'MnO₄⁻ + 8 H⁺ → Mn²⁺ + 4 H₂O' },
      { stage: '4. Balance Charge with e⁻', detail: 'MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O (charge +2 both sides)' },
      { stage: '5. Scale & Cancel 5 e⁻', detail: 'MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺ (net charge +17)' },
    ],
    reactants: [
      { atoms: { Mn: 1, O: 4 }, charge: -1, coeff: 1 },
      { atoms: { H: 1 }, charge: 1, coeff: 8 },
      { atoms: { Fe: 1 }, charge: 2, coeff: 5 },
    ],
    products: [
      { atoms: { Mn: 1 }, charge: 2, coeff: 1 },
      { atoms: { H: 2, O: 1 }, charge: 0, coeff: 4 },
      { atoms: { Fe: 1 }, charge: 3, coeff: 5 },
    ],
  },
  {
    id: 'cr2o7_fe2_acid',
    label: 'Cr₂O₇²⁻ + Fe²⁺ (Acidic)',
    medium: 'Acidic',
    oxHalf: String.raw`6\,\text{Fe}^{2+} \longrightarrow 6\,\text{Fe}^{3+} + 6e^-`,
    redHalf: String.raw`\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}`,
    overall: 'Cr₂O₇²⁻ + 14 H⁺ + 6 Fe²⁺ → 2 Cr³⁺ + 7 H₂O + 6 Fe³⁺',
    oxChange: '6 Fe²⁺(+2) → 6 Fe³⁺(+3) + 6e⁻',
    redChange: 'Cr₂O₇²⁻(2×+6) + 6e⁻ → 2 Cr³⁺(+3)',
    steps: [
      { stage: '1. Balance Cr atoms first', detail: 'Cr₂O₇²⁻ → 2 Cr³⁺' },
      { stage: '2. Balance 7 O with 7 H₂O', detail: 'Cr₂O₇²⁻ → 2 Cr³⁺ + 7 H₂O' },
      { stage: '3. Balance 14 H with 14 H⁺', detail: 'Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O' },
      { stage: '4. Scale Fe²⁺ oxidation ×6 & Add', detail: 'Cr₂O₇²⁻ + 14 H⁺ + 6 Fe²⁺ → 2 Cr³⁺ + 7 H₂O + 6 Fe³⁺' },
    ],
    reactants: [
      { atoms: { Cr: 2, O: 7 }, charge: -2, coeff: 1 },
      { atoms: { H: 1 }, charge: 1, coeff: 14 },
      { atoms: { Fe: 1 }, charge: 2, coeff: 6 },
    ],
    products: [
      { atoms: { Cr: 1 }, charge: 3, coeff: 2 },
      { atoms: { H: 2, O: 1 }, charge: 0, coeff: 7 },
      { atoms: { Fe: 1 }, charge: 3, coeff: 6 },
    ],
  },
  {
    id: 'mno4_so3_basic',
    label: 'MnO₄⁻ + SO₃²⁻ (Basic)',
    medium: 'Basic',
    oxHalf: String.raw`3\left(\text{SO}_3^{2-} + 2\text{OH}^- \longrightarrow \text{SO}_4^{2-} + \text{H}_2\text{O} + 2e^-\right)`,
    redHalf: String.raw`2\left(\text{MnO}_4^- + 2\text{H}_2\text{O} + 3e^- \longrightarrow \text{MnO}_2 + 4\text{OH}^-\right)`,
    overall: '2 MnO₄⁻ + 3 SO₃²⁻ + H₂O → 2 MnO₂ + 3 SO₄²⁻ + 2 OH⁻',
    oxChange: '3 SO₃²⁻(+4) → 3 SO₄²⁻(+6) + 6e⁻',
    redChange: '2 MnO₄⁻(+7) + 6e⁻ → 2 MnO₂(+4)',
    steps: [
      { stage: '1. Acidic reduction half', detail: 'MnO₄⁻ + 4 H⁺ + 3 e⁻ → MnO₂ + 2 H₂O' },
      { stage: '2. Neutralize 4 H⁺ with 4 OH⁻', detail: 'MnO₄⁻ + 2 H₂O + 3 e⁻ → MnO₂ + 4 OH⁻' },
      { stage: '3. Basic oxidation half', detail: 'SO₃²⁻ + 2 OH⁻ → SO₄²⁻ + H₂O + 2 e⁻' },
      { stage: '4. LCM(3,2) = 6 e⁻ & Cancel H₂O/OH⁻', detail: '2 MnO₄⁻ + 3 SO₃²⁻ + H₂O → 2 MnO₂ + 3 SO₄²⁻ + 2 OH⁻ (charge −8 both sides)' },
    ],
    reactants: [
      { atoms: { Mn: 1, O: 4 }, charge: -1, coeff: 2 },
      { atoms: { S: 1, O: 3 }, charge: -2, coeff: 3 },
      { atoms: { H: 2, O: 1 }, charge: 0, coeff: 1 },
    ],
    products: [
      { atoms: { Mn: 1, O: 2 }, charge: 0, coeff: 2 },
      { atoms: { S: 1, O: 4 }, charge: -2, coeff: 3 },
      { atoms: { O: 1, H: 1 }, charge: -1, coeff: 2 },
    ],
  },
];

export const Module06IonElectronBalancing: React.FC = () => {
  const [caseId, setCaseId] = useState<string>('mno4_fe2_acid');
  const [stepIdx, setStepIdx] = useState<number>(4);

  const cur = HALF_RXN_CASES.find((c) => c.id === caseId) ?? HALF_RXN_CASES[0];
  const clampedStep = Math.min(stepIdx, cur.steps.length - 1);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Layers className="w-4 h-4" />
          6.1 Systematic Ion–Electron (Half-Reaction) Procedure &amp; Medium-Dependent Reduction
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">Acidic Medium Checklist</div>
            <ol className="list-decimal list-inside space-y-1 text-slate-300">
              <li>Split into oxidation &amp; reduction half-reactions.</li>
              <li>Balance elements other than <InlineMath math="\text{O}" /> and <InlineMath math="\text{H}" />.</li>
              <li>Balance <InlineMath math="\text{O}" /> with <InlineMath math="\text{H}_2\text{O}" />, then <InlineMath math="\text{H}" /> with <InlineMath math="\text{H}^+" />.</li>
              <li>Balance charge with <InlineMath math="e^-" />, equalize LCM, add &amp; cancel.</li>
            </ol>
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-emerald-300">Acidic → Basic Conversion Shortcut</div>
            <p className="text-slate-300 leading-relaxed">
              Balance first in acidic medium, then add equal moles of <InlineMath math="\text{OH}^-" /> to both
              sides for every <InlineMath math="\text{H}^+" /> (<InlineMath math="\text{H}^+ + \text{OH}^- \to \text{H}_2\text{O}" />)
              and cancel duplicate water molecules! No <InlineMath math="\text{H}^+" /> or free{' '}
              <InlineMath math="e^-" /> should remain.
            </p>
          </div>
        </div>
        <div className="text-xs font-mono text-slate-300 bg-white/[0.02] border border-white/10 rounded-xl p-3">
          Reused from d- and f-Block registry ({REDOX_TEMPLATES.length} verified redox templates): MnO₄⁻ accepts{' '}
          <strong className="text-amber-300">5e⁻</strong> (→ Mn²⁺, acidic),{' '}
          <strong className="text-cyan-300">3e⁻</strong> (→ MnO₂, neutral/faintly alkaline), or{' '}
          <strong className="text-emerald-300">1e⁻</strong> (→ MnO₄²⁻, strongly alkaline).
        </div>
      </section>

      {/* Lab 06: Acidic and Basic Medium Half-Reaction Laboratory */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 06 · Acidic and Basic Medium Half-Reaction Laboratory
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Step Through Half-Reaction Construction, LCM Electron Scaling &amp; Atom/Charge Checks
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {HALF_RXN_CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCaseId(c.id);
                setStepIdx(c.steps.length - 1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                caseId === c.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <RedoxEquationVisualizer
          title={cur.label}
          oxHalf={cur.oxHalf}
          redHalf={cur.redHalf}
          overallBalanced={cur.overall}
          oxChangeLabel={cur.oxChange}
          redChangeLabel={cur.redChange}
          reactants={cur.reactants}
          products={cur.products}
          medium={cur.medium}
        />

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold uppercase tracking-wider text-amber-300">
              Derivation Step {clampedStep + 1} of {cur.steps.length}
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                disabled={clampedStep === 0}
                onClick={() => setStepIdx(Math.max(0, clampedStep - 1))}
                className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 disabled:opacity-40 cursor-pointer"
              >
                Prev Step
              </button>
              <button
                type="button"
                disabled={clampedStep >= cur.steps.length - 1}
                onClick={() => setStepIdx(Math.min(cur.steps.length - 1, clampedStep + 1))}
                className="px-2.5 py-1 rounded-lg bg-amber-500 text-black font-bold disabled:opacity-40 cursor-pointer"
              >
                Next Step
              </button>
            </div>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 font-mono">
            <div className="text-cyan-300 font-bold">{cur.steps[clampedStep].stage}</div>
            <div className="text-white mt-1">{cur.steps[clampedStep].detail}</div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SolvedExampleCard
          title="Worked Example · Acidic Medium (MnO₄⁻ + Fe²⁺)"
          principle="Equalize 5 e⁻ gained by Mn(+7→+2) with 1 e⁻ lost per Fe²⁺."
          problem={String.raw`Balance $\text{MnO}_4^- + \text{Fe}^{2+} \to \text{Mn}^{2+} + \text{Fe}^{3+}$ in acidic medium.`}
          steps={[
            {
              label: 'Balance reduction half-reaction',
              content: String.raw`$$\text{MnO}_4^- + 8\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}$$`,
            },
            {
              label: 'Multiply Fe²⁺ → Fe³⁺ + e⁻ by 5 and add',
              content: String.raw`$$\text{MnO}_4^- + 8\text{H}^+ + 5\text{Fe}^{2+} \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O} + 5\text{Fe}^{3+}$$`,
            },
          ]}
          answer={String.raw`Verified: charge $+17$ and all atoms match on both sides.`}
        />

        <SolvedExampleCard
          title="Worked Example · Basic Medium (MnO₄⁻ + SO₃²⁻)"
          principle="Neutralize H⁺ with OH⁻ after balancing in acidic medium, then cancel H₂O."
          problem={String.raw`Balance $\text{MnO}_4^- + \text{SO}_3^{2-} \to \text{MnO}_2 + \text{SO}_4^{2-}$ in basic medium.`}
          steps={[
            {
              label: 'Convert half-reactions to basic medium',
              content: String.raw`$$\text{Red }(\times 2):\ \text{MnO}_4^- + 2\text{H}_2\text{O} + 3e^- \to \text{MnO}_2 + 4\text{OH}^-$$
$$\text{Ox }(\times 3):\ \text{SO}_3^{2-} + 2\text{OH}^- \to \text{SO}_4^{2-} + \text{H}_2\text{O} + 2e^-$$`,
            },
            {
              label: 'Cancel 6e⁻, 3 H₂O, and 6 OH⁻',
              content: String.raw`$$2\text{MnO}_4^- + 3\text{SO}_3^{2-} + \text{H}_2\text{O} \longrightarrow 2\text{MnO}_2 + 3\text{SO}_4^{2-} + 2\text{OH}^-$$`,
            },
          ]}
          answer={String.raw`Verified: total charge $-8$ on both sides with zero residual $\text{H}^+$ or $e^-$.`}
        />
      </div>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Never Use OH⁻ First for Oxygen Without Checking H:</strong>{' '}
          The acidic-then-neutralize-with-<InlineMath math="\text{OH}^-" /> workflow eliminates sign and oxygen
          arithmetic slips reliably every time.
        </p>
      </div>
    </div>
  );
};
