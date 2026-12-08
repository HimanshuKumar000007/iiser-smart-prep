import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';
import { GLYCOLYSIS_STEPS } from './bioPlantPhysioData';
import { computeGlycolysisTotals } from './bioPlantPhysioEngine';
import { MetabolicPathwayViewer } from './MetabolicPathwayViewer';

export const Module11Glycolysis: React.FC = () => {
  const [glucoseCount, setGlucoseCount] = useState(1);
  const ledger = computeGlycolysisTotals(glucoseCount);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Cytosolic EMP Pathway: 2-ATP Investment, 3C Cleavage &amp; Substrate-Level Payoff
        </h3>
        <p>
          Named for Gustav <strong>Embden</strong>, Otto <strong>Meyerhof</strong>, and Jakub <strong>Parnas</strong> (<strong>EMP pathway</strong>), <strong>glycolysis</strong> occurs inside the <strong>cytosol</strong> of all living organisms—requiring <strong>ZERO molecular oxygen</strong> directly and serving as the shared universal entry route for both aerobic respiration and anaerobic fermentation. (In plants, sucrose from phloem cleaves via invertase into glucose + fructose, which feed directly into glycolysis; plants also retain auxiliary plastidial glycolytic isoforms.)
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`\mathrm{Glucose\;(6C)} + 2\mathrm{NAD^+} + 2\mathrm{ADP} + 2\mathrm{P_i} \longrightarrow 2\;\mathrm{Pyruvate\;(3C)} + 2\mathrm{NADH} + 2\mathrm{H^+} + 2\mathrm{ATP} + 2\mathrm{H_2O}`} />
          <p className="text-[11px] text-slate-400">
            Notice the critical bifurcation at <strong>Steps 4–5</strong>: Aldolase splits 6C fructose-1,6-bisphosphate into 3C G3P + 3C DHAP, and triose-phosphate isomerase funnels DHAP into G3P—so Steps 6–10 run <strong>TWICE (multiplicity ×2)</strong> per glucose molecule! Both ATP-generating steps (Step 7 <em>phosphoglycerate kinase</em> &amp; Step 10 <em>pyruvate kinase</em>) operate by direct <strong>substrate-level phosphorylation</strong>.
          </p>
        </div>
      </section>

      {/* Flagship Lab 11 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 11
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              10-Step Glycolysis Pathway &amp; Multiplicity Accounting Studio
            </h4>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono">
            <span className="text-slate-400">Glucose Entered:</span>
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setGlucoseCount(n)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                  glucoseCount === n ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {n} Glu
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center font-mono text-xs">
          <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">ATP Invested</div><strong className="text-rose-300">−{ledger.atpInvested}</strong></div>
          <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">Gross ATP</div><strong className="text-emerald-300">+{ledger.atpGross}</strong></div>
          <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">Net ATP</div><strong className="text-amber-300">+{ledger.netAtp}</strong></div>
          <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">Cytosolic NADH</div><strong className="text-sky-300">+{ledger.nadhCyto}</strong></div>
          <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">Pyruvate / CO₂</div><strong className="text-emerald-300">{ledger.pyruvate} Pyr / {ledger.co2} CO₂</strong></div>
        </div>

        <MetabolicPathwayViewer
          title={`Interactive EMP Sequence (${glucoseCount} × Glucose)`}
          steps={GLYCOLYSIS_STEPS}
          cycleMultiplier={glucoseCount}
          badgeLabel="Reused Universal Pathway Engine • Multiplicity Aware"
        />
      </section>

      <BiologicalComparisonTable
        title="Energy-Investment Phase (Steps 1–5) vs Energy-Payoff Phase (Steps 6–10)"
        headers={['Metric (per 1 Glucose)', 'Preparatory Investment Phase (Steps 1–5)', 'Payoff Phase (Steps 6–10, runs ×2 per Glu)']}
        rows={[
          ['ATP Balance', '−2 ATP consumed (Hexokinase & PFK)', '+4 gross ATP produced (PGK ×2 & Pyruvate kinase ×2)'],
          ['Reducing Equivalents', '0 NADH', '+2 NADH + 2 H⁺ (G3P dehydrogenase ×2)'],
          ['Carbon Transformations', 'Glucose (6C) → 2 × G3P (3C)', '2 × G3P (3C) → 2 × Pyruvate (3C); 0 CO₂ released!'],
          ['Key Irreversible Regulators', 'Hexokinase (Step 1) & PFK (Step 3)', 'Pyruvate kinase (Step 10)'],
        ]}
      />

      <ConceptualTrapCard title="Zero O₂ Consumed & Zero CO₂ Released Inside Glycolysis">
        <strong>Common Trap:</strong> Assuming glycolysis releases CO₂ or subtracting NADH as cytosolic fermentation loss too early.
        <br />
        <strong>Correction:</strong> Glycolysis converts one 6-carbon glucose into TWO 3-carbon pyruvates—preserving all 6 carbons with ZERO CO₂ evolution and ZERO O₂ consumption! Gross ATP is 4; net ATP is 2.
      </ConceptualTrapCard>
    </div>
  );
};
