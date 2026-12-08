import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';
import { computeFermentationTotals } from './bioPlantPhysioEngine';

type PyruvateFate = 'aerobic' | 'alcoholic' | 'lactate';

export const Module12Fermentation: React.FC = () => {
  const [fate, setFate] = useState<PyruvateFate>('alcoholic');
  const [glucoseCount, setGlucoseCount] = useState(1);
  const ferm = computeFermentationTotals(glucoseCount, fate === 'lactate' ? 'lactate' : 'alcoholic');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Regenerating NAD⁺ Without Oxygen &amp; Alcoholic vs Lactate Fermentation
        </h3>
        <p>
          Glycolysis depends critically on oxidized <strong>NAD⁺</strong> at Step 6 (G3P dehydrogenase). Under oxygen limitation (waterlogged roots, flooded rice seedlings prior to aerenchyma growth, anaerobic yeast), mitochondrial NADH oxidation halts—so cytosolic <strong>NAD⁺ would run out within seconds</strong> and halt even glycolysis unless pyruvate itself acts as an internal electron sink to recycle <strong>NADH + H⁺ → NAD⁺</strong>!
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-2">
          <BlockMath math={String.raw`\text{Alcoholic (Yeast / Flooded Roots): } \mathrm{C_6H_{12}O_6} \longrightarrow 2\,\mathrm{C_2H_5OH} + 2\,\mathrm{CO_2} + \mathbf{2\,\mathrm{ATP\;(net)}}`} />
          <BlockMath math={String.raw`\text{Lactate (Muscle / LAB / Brief Root Hypoxia): } \mathrm{C_6H_{12}O_6} \longrightarrow 2\,\mathrm{CH_3CH(OH)COOH} + \mathbf{0\,\mathrm{CO_2}} + \mathbf{2\,\mathrm{ATP\;(net)}}`} />
        </div>
        <p className="text-sm text-slate-300">
          In yeast, <strong>pyruvate decarboxylase</strong> splits pyruvate into 2C acetaldehyde + CO₂, and <strong>alcohol dehydrogenase</strong> reduces acetaldehyde to ethanol using NADH (yeast kills itself once ethanol reaches ~13%). Note modern terminology rigor: <strong>fermentation</strong> uses endogenous organic electron acceptors with <em>no membrane ETS</em>, whereas true <strong>anaerobic respiration</strong> in certain bacteria/archaea uses an exogenous terminal electron acceptor (such as NO₃⁻ or SO₄²⁻) in a respiratory electron-transport chain!
        </p>
      </section>

      {/* Interactive Lab 12 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 12
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Pyruvate Metabolic Fate &amp; NAD⁺ Regeneration Studio
            </h4>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setGlucoseCount(n)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                  glucoseCount === n ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {n} Glu
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {([
            ['aerobic', 'Aerobic Oxidation (Mitochondria + O₂)'],
            ['alcoholic', 'Alcoholic Fermentation (No O₂)'],
            ['lactate', 'Lactate Fermentation (No O₂)'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFate(id)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                fate === id ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3 text-xs">
          {fate === 'aerobic' ? (
            <div className="space-y-2">
              <div className="text-emerald-300 font-bold text-sm">Aerobic Route: Cytosolic Pyruvate → Mitochondrial Matrix</div>
              <p className="text-slate-300">
                Pyruvate enters mitochondria for complete oxidation via PDH + Krebs cycle + ETS (O₂ accepts electrons), yielding <strong>{6 * glucoseCount} CO₂</strong> and <strong>~{30 * glucoseCount}–{38 * glucoseCount} ATP equivalents</strong> (Convention-dependent; Module 15).
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-center">
              <div className="rounded-lg bg-black/40 p-2.5 border border-white/10">
                <div className="text-slate-400">Net ATP</div>
                <strong className="text-amber-300">{ferm.netAtp} ATP</strong>
                <div className="text-[10px] text-slate-500">From glycolysis ONLY</div>
              </div>
              <div className="rounded-lg bg-black/40 p-2.5 border border-white/10">
                <div className="text-slate-400">{ferm.finalProductLabel} Formed</div>
                <strong className="text-emerald-300">{ferm.finalProductCount} mol</strong>
                <div className="text-[10px] text-slate-500">{fate === 'alcoholic' ? '2C per mol' : '3C per mol'}</div>
              </div>
              <div className="rounded-lg bg-black/40 p-2.5 border border-white/10">
                <div className="text-slate-400">CO₂ Released</div>
                <strong className={ferm.co2 > 0 ? 'text-sky-300' : 'text-rose-300'}>{ferm.co2} mol</strong>
                <div className="text-[10px] text-slate-500">{fate === 'alcoholic' ? 'Pyruvate decarboxylase' : 'None!'}</div>
              </div>
              <div className="rounded-lg bg-black/40 p-2.5 border border-white/10">
                <div className="text-slate-400">Net NADH Left</div>
                <strong className="text-emerald-300">{ferm.netNadhAccumulation}</strong>
                <div className="text-[10px] text-slate-500">All recycled to NAD⁺!</div>
              </div>
            </div>
          )}
        </div>
      </section>

      <BiologicalComparisonTable
        title="Alcoholic Fermentation vs Lactate Fermentation vs Aerobic Respiration"
        headers={['Metric (1 Glucose)', 'Alcoholic Fermentation', 'Lactate Fermentation', 'Aerobic Respiration']}
        rows={[
          ['Final Carbon Product(s)', '2 Ethanol (2C) + 2 CO₂', '2 Lactate (3C)', '6 CO₂ + 6 H₂O'],
          ['CO₂ Released?', 'Yes (2 mol)', 'NO (0 mol)', 'Yes (6 mol)'],
          ['Source of Net ATP', 'Glycolysis only (2 ATP)', 'Glycolysis only (2 ATP)', 'Glycolysis + Krebs + Oxidative Phosphorylation'],
          ['Reoxidation of Glycolytic NADH', 'Acetaldehyde reduced by alcohol dehydrogenase', 'Pyruvate reduced by lactate dehydrogenase', 'Mitochondrial Respiratory ETS (terminal O₂)'],
        ]}
      />

      <ConceptualTrapCard title="Fermentation Makes Zero Extra ATP — Its Purpose Is Regenerating NAD⁺">
        <strong>Common Trap:</strong> Thinking ethanol/lactate synthesis yields extra ATP, or writing CO₂ production in lactic acid fermentation.
        <br />
        <strong>Correction:</strong> Both fermentation steps actually CONSUME glycolytic NADH cleanly to regenerate NAD⁺ so glycolysis can continue yielding its 2 net ATP/glucose. Lactate fermentation emits ZERO CO₂!
      </ConceptualTrapCard>
    </div>
  );
};
