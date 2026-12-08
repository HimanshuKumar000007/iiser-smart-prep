import React, { useState } from 'react';
import { Sliders, FlaskConical, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

type TheoryTab = 'arrhenius' | 'bronsted' | 'lewis';

const CURATED_REACTIONS: {
  id: string;
  theory: TheoryTab;
  title: string;
  equation: string;
  donorRole: string;
  acceptorRole: string;
  conjugateNote: string;
}[] = [
  {
    id: 'arr_hcl',
    theory: 'arrhenius',
    title: 'Arrhenius Acid in Water',
    equation: 'HCl(g) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq)',
    donorRole: 'Arrhenius Acid: HCl (produces H₃O⁺ in water)',
    acceptorRole: 'Medium: H₂O',
    conjugateNote: 'Limited strictly to aqueous proton/hydroxide definitions.',
  },
  {
    id: 'bl_nh3',
    theory: 'bronsted',
    title: 'Brønsted–Lowry Proton Transfer (NH₃ + H₂O)',
    equation: 'NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)',
    donorRole: 'Proton Donor (Acid): H₂O → Conjugate Base: OH⁻',
    acceptorRole: 'Proton Acceptor (Base): NH₃ → Conjugate Acid: NH₄⁺',
    conjugateNote: 'Each conjugate pair (NH₄⁺/NH₃ and H₂O/OH⁻) differs by exactly one proton (H⁺).',
  },
  {
    id: 'bl_hco3',
    theory: 'bronsted',
    title: 'Amphiprotic Behaviour of HCO₃⁻',
    equation: 'HCO₃⁻(aq) + H₂O(l) ⇌ H₂CO₃(aq) + OH⁻(aq)  |  HCO₃⁻(aq) + H₂O(l) ⇌ CO₃²⁻(aq) + H₃O⁺(aq)',
    donorRole: 'As Acid: HCO₃⁻ → CO₃²⁻ (+ H₃O⁺)',
    acceptorRole: 'As Base: HCO₃⁻ → H₂CO₃ (+ OH⁻)',
    conjugateNote: 'Species like H₂O, HCO₃⁻, and H₂PO₄⁻ act as proton donors OR acceptors.',
  },
  {
    id: 'lewis_bf3',
    theory: 'lewis',
    title: 'Lewis Coordinate Adduct (No Proton Transfer!)',
    equation: 'BF₃(g) + :NH₃(g) → F₃B←NH₃(s)',
    donorRole: 'Lewis Base (e⁻-pair donor): NH₃ lone pair on N',
    acceptorRole: 'Lewis Acid (e⁻-pair acceptor): BF₃ empty 2p orbital on B',
    conjugateNote: 'Every Brønsted base is a Lewis base, yet BF₃, AlCl₃, and transition-metal cations (Ag⁺, Fe³⁺) are Lewis acids without any H⁺.',
  },
];

export const Module09AcidsBasesSalts: React.FC = () => {
  const [theoryTab, setTheoryTab] = useState<TheoryTab>('bronsted');
  const matching = CURATED_REACTIONS.filter((r) => r.theory === theoryTab);
  const [rxnIdx, setRxnIdx] = useState<number>(0);
  const current = matching[rxnIdx] ?? matching[0] ?? CURATED_REACTIONS[0];

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <FlaskConical className="w-4 h-4" />
          9.1 Three Acid–Base Paradigms &amp; Structural Acid Strength
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">1. Arrhenius Theory</div>
            <p className="text-slate-300 leading-relaxed">
              Acids increase <InlineMath math="[\text{H}_3\text{O}^+]" /> and bases increase{' '}
              <InlineMath math="[\text{OH}^-]" /> in aqueous water solutions only.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">2. Brønsted–Lowry Theory</div>
            <p className="text-slate-300 leading-relaxed">
              Acids are <strong className="text-white">proton (<InlineMath math="\text{H}^+" />) donors</strong>;
              bases are <strong className="text-white">proton acceptors</strong>. Stronger acid gives a weaker
              conjugate base.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-emerald-300">3. Lewis Theory</div>
            <p className="text-slate-300 leading-relaxed">
              Lewis acids accept an <strong className="text-white">electron pair</strong> (<InlineMath math="\text{BF}_3, \text{AlCl}_3, \text{Co}^{3+}" />);
              Lewis bases donate a lone pair (<InlineMath math="\text{NH}_3, \text{H}_2\text{O}, \text{CN}^-" />).
            </p>
          </div>
        </div>
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          <strong className="text-white">Structural Factors Governing Acid Strength (<InlineMath math="\text{HA}" />):</strong>{' '}
          Down a group (<InlineMath math="\text{HF} < \text{HCl} < \text{HBr} < \text{HI}" />), decreasing{' '}
          <InlineMath math="\text{H–X}" /> bond strength dominates and acidity increases steeply; across a period
          (<InlineMath math="\text{CH}_4 < \text{NH}_3 < \text{H}_2\text{O} < \text{HF}" />), electronegativity
          and conjugate-base stabilization govern acidity. Resonance (<InlineMath math="\text{CH}_3\text{COO}^-" />)
          and inductive withdrawal (<InlineMath math="\text{Cl}_3\text{CCOOH}" />) stabilize the conjugate base.
        </p>
      </section>

      {/* Lab 09: Acid-Base Theory Laboratory */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 09 · Acid–Base Theory &amp; Conjugate Pair Laboratory
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Inspect Proton Transfer, Amphiprotic Reactions &amp; Lewis Coordinate Adducts
            </h3>
          </div>
          <div className="flex gap-1.5">
            {(['arrhenius', 'bronsted', 'lewis'] as TheoryTab[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTheoryTab(t);
                  setRxnIdx(0);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border cursor-pointer ${
                  theoryTab === t
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {t === 'bronsted' ? 'Brønsted–Lowry' : t}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-3 text-xs">
          {matching.length > 1 && (
            <div className="flex flex-wrap gap-1.5">
              {matching.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setRxnIdx(idx)}
                  className={`px-3 py-1 rounded-lg font-semibold border cursor-pointer ${
                    rxnIdx === idx
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-white/5 border-white/10 text-slate-300'
                  }`}
                >
                  {m.title}
                </button>
              ))}
            </div>
          )}

          <div className="text-sm sm:text-base font-mono font-bold text-white">{current.equation}</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-200 font-semibold">
              {current.donorRole}
            </div>
            <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-200 font-semibold">
              {current.acceptorRole}
            </div>
          </div>
          <p className="text-slate-300">{current.conjugateNote}</p>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Conjugate Pairs Differ by ONE Proton Only:</strong>{' '}
          The conjugate base of <InlineMath math="\text{H}_2\text{SO}_4" /> is{' '}
          <InlineMath math="\text{HSO}_4^-" /> (NOT <InlineMath math="\text{SO}_4^{2-}" />!), and the conjugate
          acid of <InlineMath math="\text{NH}_3" /> is <InlineMath math="\text{NH}_4^+" />.
        </p>
      </div>
    </div>
  );
};
