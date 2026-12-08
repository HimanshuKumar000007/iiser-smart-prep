import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';
import { KREBS_STEPS } from './bioPlantPhysioData';
import { computePyruvateOxidationTotals, computeKrebsTotals } from './bioPlantPhysioEngine';
import { MetabolicPathwayViewer } from './MetabolicPathwayViewer';

export const Module13KrebsCycle: React.FC = () => {
  const [basis, setBasis] = useState<'acetyl' | 'glucose'>('glucose');
  const multiplier = basis === 'glucose' ? 2 : 1;
  const link = computePyruvateOxidationTotals(1);
  const krebs = computeKrebsTotals(multiplier);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Link Reaction (Pyruvate Oxidation) vs Mitochondrial 8-Step Krebs (TCA) Cycle
        </h3>
        <p>
          Once cytosolic pyruvate crosses into the <strong>mitochondrial matrix</strong>, it must first pass an oxidative decarboxylation gate—the <strong>Link Reaction</strong> catalysed by the multi-enzyme <strong>Pyruvate Dehydrogenase (PDH) complex</strong>—before entering the cyclic phase:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`\text{Link Reaction (}\times 2\text{/Glu): } \mathrm{Pyruvate\;(3C)} + \mathrm{CoA} + \mathrm{NAD^+} \xrightarrow{\text{PDH (Mg}^{2+}\text{)}} \mathrm{Acetyl\text{-}CoA\;(2C)} + \mathrm{CO_2} + \mathrm{NADH} + \mathrm{H^+}`} />
          <BlockMath math={String.raw`\text{1 Krebs Turn (1 Acetyl-CoA): } \longrightarrow \mathbf{3\;\mathrm{NADH} + 1\;\mathrm{FADH_2\;eq.} + 1\;\mathrm{ATP/GTP} + 2\;\mathrm{CO_2}}`} />
        </div>
        <p className="text-sm text-slate-300">
          Hans Krebs elucidated the circular <strong>Tricarboxylic Acid (TCA / Citric Acid) cycle</strong>: 2C Acetyl-CoA condenses with 4C <strong>oxaloacetate (OAA)</strong> to form 6C <strong>citrate</strong>, then decarboxylates step-by-step (<span className="font-mono">6C → 6C → 5C → 4C</span>) back to regenerated OAA! Note two critical subtleties: (a) the two carbons leaving as CO₂ in one turn are NOT necessarily the exact two acetyl carbons that just entered during that turn (due to citrate asymmetry/symmetry shifts downstream), and (b) Step 6 (<strong>succinate dehydrogenase</strong>) sits embedded directly in the <strong>inner mitochondrial membrane</strong> (Complex II), whereas Steps 1–5 and 7–8 reside soluble in the matrix.
        </p>
      </section>

      {/* Interactive Lab 13 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 13
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Link Reaction &amp; 8-Step Krebs Cycle Carbon–Energy Studio
            </h4>
          </div>
          <div className="flex gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => setBasis('acetyl')}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                basis === 'acetyl' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Per 1 Acetyl-CoA (1 Turn)
            </button>
            <button
              type="button"
              onClick={() => setBasis('glucose')}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                basis === 'glucose' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Per 1 Glucose (2 Turns!)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-center text-xs">
          <div className="rounded-lg bg-black/40 p-2 border border-white/10">
            <div className="text-slate-400">TCA NADH ({basis})</div>
            <strong className="text-sky-300">{krebs.nadhMito}</strong>
            {basis === 'glucose' && <div className="text-[10px] text-slate-500">+ {link.nadhMito} from PDH Link!</div>}
          </div>
          <div className="rounded-lg bg-black/40 p-2 border border-white/10">
            <div className="text-slate-400">FADH₂ eq. (Complex II)</div>
            <strong className="text-amber-300">{krebs.fadh2Eq}</strong>
          </div>
          <div className="rounded-lg bg-black/40 p-2 border border-white/10">
            <div className="text-slate-400">Direct ATP/GTP</div>
            <strong className="text-emerald-300">{krebs.directAtpGtp}</strong>
          </div>
          <div className="rounded-lg bg-black/40 p-2 border border-white/10">
            <div className="text-slate-400">TCA CO₂</div>
            <strong className="text-rose-300">{krebs.co2}</strong>
            {basis === 'glucose' && <div className="text-[10px] text-slate-500">+ {link.co2} from PDH = 6 Total</div>}
          </div>
        </div>

        <MetabolicPathwayViewer
          title={`Link + Krebs Cycle (${basis === 'glucose' ? 'Per Glucose = ×2 Multiplicity' : 'Per Acetyl-CoA = ×1 Turn'})`}
          steps={KREBS_STEPS}
          cycleMultiplier={multiplier}
          badgeLabel="Unified Matrix Pathway Stepper"
        />
      </section>

      <BiologicalComparisonTable
        title="Pyruvate Oxidation (Link) vs Krebs Cycle (per 1 Glucose = 2 Pyruvate)"
        headers={['Metric', 'Pyruvate Oxidation (PDH Link ×2)', 'Krebs Cycle Proper (2 Turns)']}
        rows={[
          ['CO₂ Released', '2 CO₂', '4 CO₂'],
          ['NADH Generated', '2 NADH + 2 H⁺', '6 NADH + 6 H⁺'],
          ['FADH₂ / Succinate eq.', '0', '2 FADH₂ eq. (Step 6 Succinate dehydrogenase)'],
          ['Direct Substrate-Level ATP/GTP', '0', '2 ATP/GTP eq. (Step 5 Succinyl-CoA synthetase)'],
          ['Direct O₂ Consumed?', 'No', 'No (yet halts immediately if ETS lacks O₂ to recycle NAD⁺/FAD!)'],
        ]}
      />

      <ConceptualTrapCard title="OAA Regenerates; 1 Glucose = TWO Cycle Turns; Krebs Uses Zero Direct O₂">
        <strong>Common Trap:</strong> Forgetting to double 1-turn TCA yields per glucose, treating PDH as inside the cycle, or thinking O₂ enters the TCA reactions directly.
        <br />
        <strong>Correction:</strong> One glucose creates TWO pyruvates → TWO acetyl-CoAs → TWO cycle turns (6 NADH + 2 FADH₂ eq + 2 ATP/GTP + 4 CO₂ from the cycle itself, PLUS 2 NADH + 2 CO₂ from PDH!).
      </ConceptualTrapCard>
    </div>
  );
};
