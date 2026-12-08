import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
  SolvedExampleCard,
} from './bioComponents';
import {
  computeGlycolysisTotals,
  computePyruvateOxidationTotals,
  computeKrebsTotals,
  computeRespiratoryBalanceSheet,
  RespiratoryConvention,
} from './bioPlantPhysioEngine';

export const Module15AtpBalance: React.FC = () => {
  const [convention, setConvention] = useState<RespiratoryConvention>('traditional_38');
  const [glucoseCount, setGlucoseCount] = useState(1);
  const [aerobic, setAerobic] = useState(true);
  const [customMito, setCustomMito] = useState(2.5);
  const [customCyto, setCustomCyto] = useState(1.5);
  const [customFad, setCustomFad] = useState(1.5);

  const gly = computeGlycolysisTotals(glucoseCount);
  const link = computePyruvateOxidationTotals(glucoseCount);
  const krebs = computeKrebsTotals(link.acetylCoA);
  const total = computeRespiratoryBalanceSheet({
    glucoseCount,
    convention,
    aerobic,
    mitoNadhYield: customMito,
    cytoNadhYield: customCyto,
    fadh2Yield: customFad,
  });

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Traditional 38 ATP Textbook Ledger vs Modern ~30–32 ATP Accounting
        </h3>
        <p>
          Complete aerobic oxidation of 1 glucose yields <strong>4 direct ATP/GTP equivalents</strong> (2 net from glycolysis + 2 from Krebs Step 5), <strong>10 NADH</strong> (2 cytosolic glycolytic + 2 PDH link + 6 matrix Krebs), <strong>2 FADH₂ equivalents</strong> (Krebs Step 6), and <strong>6 CO₂</strong>. Yet converting reducing equivalents into a single grand ATP total is strictly a <strong>model-dependent theoretical calculation</strong> assuming zero intermediate diversion, zero membrane H⁺ leakage, zero AOX bypass, and complete NADH shuttle transfer:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`\text{Total Theoretical ATP} = \mathrm{ATP_{\text{direct}}} + \mathrm{NADH_{\text{mito}}}\,p_N + \mathrm{NADH_{\text{cyto}}}\,p_C + \mathrm{FAD_{\text{eq}}}\,p_F`} />
          <p className="text-[11px] text-slate-400">
            <strong>Traditional NCERT Integer Convention (3 / 2):</strong> <span className="font-mono">4 + 10(3) + 2(2) = 38 ATP</span>.{' '}
            <strong>Modern Biochemical Effective Estimates (2.5 / 1.5):</strong> <span className="font-mono">4 + 8(2.5) + 2(2.5) + 2(1.5) = 32 ATP</span> (malate–aspartate shuttle) or <span className="font-mono">30 ATP</span> (when cytosolic NADH enters via glycerol-3-phosphate shuttle giving 1.5 ATP)!
          </p>
        </div>
      </section>

      {/* Flagship Lab 15: Cellular Respiration ATP Balance Calculator */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Flagship Interactive Laboratory • 15
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Cellular Respiration ATP Balance Sheet Calculator
            </h4>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {[1, 2, 3].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGlucoseCount(g)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                  glucoseCount === g ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {g} Glu
              </button>
            ))}
            <button
              type="button"
              onClick={() => setAerobic((a) => !a)}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                aerobic ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-rose-500 text-white font-bold border-rose-300'
              }`}
            >
              {aerobic ? 'Aerobic Mode' : 'Fermentation Mode'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {([
            ['traditional_38', 'Traditional NCERT (38 ATP/Glu)'],
            ['modern_32', 'Modern Idealized (32 ATP/Glu)'],
            ['modern_30', 'Modern Cytosolic Cost (30 ATP/Glu)'],
            ['custom', 'Custom Convention'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setConvention(id)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                convention === id ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        {convention === 'custom' && aerobic && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono rounded-xl border border-white/10 bg-black/30 p-3">
            <label className="space-y-1">
              <span>Mito NADH yield (p_N): {customMito}</span>
              <input type="range" min={1} max={3.5} step={0.25} value={customMito} onChange={(e) => setCustomMito(Number(e.target.value))} className="w-full accent-sky-400" />
            </label>
            <label className="space-y-1">
              <span>Cyto NADH yield (p_C): {customCyto}</span>
              <input type="range" min={0} max={3} step={0.25} value={customCyto} onChange={(e) => setCustomCyto(Number(e.target.value))} className="w-full accent-sky-400" />
            </label>
            <label className="space-y-1">
              <span>FADH₂ eq. yield (p_F): {customFad}</span>
              <input type="range" min={0.5} max={2.5} step={0.25} value={customFad} onChange={(e) => setCustomFad(Number(e.target.value))} className="w-full accent-amber-400" />
            </label>
          </div>
        )}

        <BiologicalComparisonTable
          title={`Stage-by-Stage Unified Ledger (${glucoseCount} × Glucose)`}
          headers={['Stage', 'Direct ATP/GTP (Net)', 'NADH Produced', 'FADH₂ Eq.', 'CO₂ Released']}
          rows={[
            ['Glycolysis (Cytosol)', `${gly.netAtp}`, `${gly.nadhCyto} (cyto)`, '0', `${gly.co2}`],
            ['Pyruvate Oxidation (PDH)', `${aerobic ? link.directAtp : 0}`, `${aerobic ? link.nadhMito : 0} (mito)`, '0', `${aerobic ? link.co2 : 0}`],
            ['Krebs Cycle (2 Turns/Glu)', `${aerobic ? krebs.directAtpGtp : 0}`, `${aerobic ? krebs.nadhMito : 0} (mito)`, `${aerobic ? krebs.fadh2Eq : 0}`, `${aerobic ? krebs.co2 : 0}`],
            ['Total Entering ETS', `${total.directAtp}`, `${total.mitoNadhCount + total.cytoNadhCount}`, `${total.fadh2Count}`, `${total.co2}`],
          ]}
        />

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center font-mono text-xs">
          <div className="rounded-lg bg-black/40 p-2.5 border border-white/10"><div className="text-slate-400">Direct ATP</div><strong className="text-emerald-300">{total.directAtp}</strong></div>
          <div className="rounded-lg bg-black/40 p-2.5 border border-white/10"><div className="text-slate-400">Mito NADH ATP</div><strong className="text-sky-300">{total.mitoNadhAtp}</strong></div>
          <div className="rounded-lg bg-black/40 p-2.5 border border-white/10"><div className="text-slate-400">Cyto NADH ATP</div><strong className="text-sky-300">{total.cytoNadhAtp}</strong></div>
          <div className="rounded-lg bg-black/40 p-2.5 border border-white/10"><div className="text-slate-400">FADH₂ ATP</div><strong className="text-amber-300">{total.fadh2Atp}</strong></div>
          <div className="rounded-lg bg-amber-500/20 p-2.5 border border-amber-400/40"><div className="text-amber-200">Total Theo. ATP</div><strong className="text-lg text-amber-300">{total.totalAtpEquivalents}</strong></div>
        </div>

        <p className="text-[11px] text-slate-300 font-mono">
          Active Model Assumption: {total.assumptionLabel}. Note: Theoretical model estimates, NOT directly measured in-vivo cellular rates.
        </p>
      </section>

      <SolvedExampleCard
        title="Reconciling 38 ATP (Traditional) vs 30–32 ATP (Modern Biochemical Estimates)"
        principle="Stage Ledger Consistency Across Phosphorylation Conventions"
        problem="Why does 1 glucose yield 38 ATP equivalents under the classic integer convention yet ~30–32 ATP equivalents under modern chemiosmotic stoichiometry?"
        steps={[
          {
            label: 'Invariant Reducing-Equivalent & Direct Tally',
            content: 'Complete oxidation of 1 glucose yields 4 direct ATP/GTP + 2 cytosolic NADH + 8 mitochondrial NADH + 2 FADH₂ eq. (succinate-derived).',
          },
          {
            label: 'Classic Integer Model (3 ATP / NADH, 2 ATP / FADH₂)',
            content: String.raw`$$4 + 10(3) + 2(2) = 4 + 30 + 4 = \mathbf{38\;\mathrm{ATP\;equivalents}}$$`,
          },
          {
            label: 'Modern Proton-Cost Model (2.5 / NADH, 1.5 / FADH₂)',
            content: String.raw`$$4 + 8(2.5) + 2(2.5\;\text{or}\;1.5) + 2(1.5) = \mathbf{32\;\text{or}\;30\;\mathrm{ATP\;equivalents}}$$`,
          },
        ]}
        answer="38 ATP vs 30–32 ATP reflect different theoretical H⁺/ATP coupling and NADH-shuttle cost assumptions on the EXACT same NADH/FADH₂ ledger!"
        insight="Three distinct mechanisms produce ATP: substrate-level phosphorylation, oxidative phosphorylation, and photophosphorylation."
      />

      <ConceptualTrapCard title="Use NET Glycolytic ATP (2, Not 4); PDH Makes Zero Direct ATP">
        <strong>Common Trap:</strong> Adding gross 4 glycolytic ATP to yield 40 ATP, or crediting pyruvate oxidation with substrate-level ATP.
        <br />
        <strong>Correction:</strong> Always use NET glycolytic ATP (2) because 2 ATP were invested in Steps 1 &amp; 3. Pyruvate dehydrogenase makes NADH and CO₂ with ZERO direct ATP.
      </ConceptualTrapCard>
    </div>
  );
};
