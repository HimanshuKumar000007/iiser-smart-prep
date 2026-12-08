import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';
import { ThylakoidChemiosmosisSvg } from './diagrams/PhotosynthesisDiagrams';

export const Module05AtpSynthesis: React.FC = () => {
  const [electronFlowOn, setElectronFlowOn] = useState(true);
  const [atpSynthaseOn, setAtpSynthaseOn] = useState(true);
  const [adpPiPresent, setAdpPiPresent] = useState(true);

  const canMakeAtp = electronFlowOn && atpSynthaseOn && adpPiPresent;

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Mitchell’s Chemiosmotic Hypothesis Across the Thylakoid Membrane
        </h3>
        <p>
          Proposed by Peter Mitchell, ATP synthesis in both chloroplasts and mitochondria is powered not by a high-energy phosphorylated protein intermediate, but by an electrochemical proton gradient (proton-motive force) across an intact, proton-impermeable membrane. In chloroplasts, protons accumulate intensely inside the closed <strong>thylakoid lumen</strong> through three concerted mechanisms:
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-slate-300">
          <li><strong>Water Splitting (Lumen Side):</strong> PSII releases protons directly into the thylakoid lumen (<span className="font-mono">2H₂O → O₂ + 4H⁺ + 4e⁻</span>).</li>
          <li><strong>Plastoquinone Proton Shuttle (Across Membrane):</strong> Primary electron acceptor reduces PQ, which binds stromal H⁺ on the outer face and releases those H⁺ inside the lumen upon oxidation by Cytochrome b₆f.</li>
          <li><strong>NADP⁺ Reduction (Stromal Side):</strong> FNR consumes stromal H⁺ (<span className="font-mono">NADP⁺ + 2e⁻ + H⁺ → NADPH</span>), further depleting stromal H⁺ and widening the pH gradient!</li>
        </ol>
        <p className="text-sm text-slate-300">
          This proton gradient collapses exclusively through the membrane-embedded <strong>CF₀ channel</strong> of ATP synthase (<span className="font-mono">Lumen → CF₀ → Stroma</span>), rotating the stromal <strong>CF₁ catalytic head</strong> to drive conformational phosphorylation:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-2.5 text-center">
          <BlockMath math={String.raw`\mathrm{ADP} + \mathrm{P_i} \xrightarrow{\text{CF}_0\text{–CF}_1\text{ + H}^+\text{ efflux into stroma}} \mathrm{ATP} + \mathrm{H_2O}`} />
        </div>
      </section>

      {/* Interactive Lab 05 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 05
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Thylakoid Chemiosmosis &amp; CF₀–CF₁ ATP Synthase Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <button
            type="button"
            onClick={() => setElectronFlowOn((v) => !v)}
            className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
              electronFlowOn ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-white/5 text-slate-300 border-white/10'
            }`}
          >
            Light &amp; Electron Transport: {electronFlowOn ? 'ON' : 'DARK / BLOCKED'}
          </button>
          <button
            type="button"
            onClick={() => setAtpSynthaseOn((v) => !v)}
            className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
              atpSynthaseOn ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
            }`}
          >
            CF₀–CF₁ Channel: {atpSynthaseOn ? 'OPEN' : 'INHIBITED'}
          </button>
          <button
            type="button"
            onClick={() => setAdpPiPresent((v) => !v)}
            className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
              adpPiPresent ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
            }`}
          >
            Stromal ADP + Pᵢ: {adpPiPresent ? 'AVAILABLE' : 'DEPLETED'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <ThylakoidChemiosmosisSvg
            electronTransportOn={electronFlowOn}
            atpSynthaseActive={atpSynthaseOn && adpPiPresent}
          />
          <div className="space-y-2 text-xs sm:text-sm">
            <div className={canMakeAtp ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'}>
              {canMakeAtp
                ? 'Active Photophosphorylation: High Lumen H⁺ → CF₀ → Stromal CF₁ makes ATP!'
                : !electronFlowOn
                ? 'Halted: Without light-driven e⁻ flow, lumen H⁺ dissipates and ATP synthesis stops.'
                : !atpSynthaseOn
                ? 'Blocked CF₀ Channel: Lumen becomes hyper-acidic, inhibiting Cyt b₆f and halting ATP formation.'
                : 'Substrate Limited: Without stromal ADP or Pᵢ, ATP synthase cannot turn over.'}
            </div>
            <p className="text-slate-300 text-xs">
              Note stoichiometry caution: exact H⁺/ATP ratios depend on c-ring subunit count (~14 in plant chloroplast CF₀ → ~4.67 H⁺/ATP, though simplified models often use ~4 H⁺/ATP); no single fixed ratio holds across every species.
            </p>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="ATP vs NADPH in Photosynthesis & Chloroplast vs Mitochondrion Orientation"
        headers={['Feature', 'Chloroplast Thylakoid', 'Mitochondrial Inner Membrane (Ch 04 Unit II)']}
        rows={[
          ['Where H⁺ Accumulates', 'Thylakoid LUMEN (internal sac)', 'Intermembrane SPACE (outer chamber)'],
          ['Direction of H⁺ Return for ATP', 'Lumen → Stroma (across CF₀)', 'Intermembrane space → Matrix (across F₀)'],
          ['Where Catalytic Head (ATP Release) Faces', 'CF₁ faces STROMA', 'F₁ faces MATRIX'],
          ['Primary Role of ATP vs NADPH', 'ATP supplies bond-activation energy; NADPH supplies hydride reducing power', 'Mitochondria oxidize NADH/FADH₂ to build ATP for cellular work'],
        ]}
      />

      <ConceptualTrapCard title="ATP Synthase Faces the Stroma — Protons Accumulate in the Lumen">
        <strong>Common Trap:</strong> Reversing thylakoid proton direction, thinking CF₁ releases ATP into the lumen, or assuming ATP synthase itself absorbs photons.
        <br />
        <strong>Correction:</strong> Protons build up inside the thylakoid lumen and exit down their gradient through CF₀ into the STROMA, where CF₁ synthesizes ATP right alongside Calvin-cycle enzymes.
      </ConceptualTrapCard>
    </div>
  );
};
