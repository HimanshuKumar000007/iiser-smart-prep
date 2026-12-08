import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';
import { KranzAnatomySvg } from './diagrams/PhotosynthesisDiagrams';
import { computeCalvinAccounting } from './bioPlantPhysioEngine';

export const Module07C4Pathway: React.FC = () => {
  const [mode, setMode] = useState<'c3' | 'c4'>('c4');
  const [step, setStep] = useState<'fixation' | 'transport' | 'decarboxylation' | 'regen'>('fixation');

  const c3Ledger = computeCalvinAccounting(6, false);
  const c4Ledger = computeCalvinAccounting(6, true);

  const C4_STEPS: Record<typeof step, { title: string; cell: string; eq: string; note: string }> = {
    fixation: {
      title: 'Step 1 — Mesophyll Initial Fixation by PEPC (No Oxygenase Side-Reaction!)',
      cell: 'Mesophyll Cytoplasm',
      eq: 'PEP (3C) + HCO₃⁻ (1C) → Oxaloacetate (OAA, 4C) + Pᵢ',
      note: 'PEP carboxylase (PEPC) fixes bicarbonate cleanly with high affinity and ZERO affinity for O₂—functioning even when stomata partly close under tropical heat!',
    },
    transport: {
      title: 'Step 2 — 4C Acid Reduction & Plasmodesmata Export',
      cell: 'Mesophyll → Bundle Sheath via Plasmodesmata',
      eq: 'OAA (4C) + NADPH → Malate (4C) → [Diffuses into Bundle Sheath]',
      note: 'In NADP-ME species like maize and sugarcane, OAA converts to malate (other C₄ subtypes export aspartate) and diffuses inward through dense plasmodesmata.',
    },
    decarboxylation: {
      title: 'Step 3 — CO₂ Concentration & Calvin Cycle Inside Bundle Sheath',
      cell: 'Bundle Sheath Chloroplast',
      eq: 'Malate (4C) + NADP⁺ → Pyruvate (3C) + CO₂ + NADPH  →  CO₂ enters RuBisCO + Calvin Cycle!',
      note: 'Notice critically: C₄ plants STILL perform the complete Calvin cycle! Decarboxylation floods RuBisCO with elevated CO₂, strongly suppressing photorespiration.',
    },
    regen: {
      title: 'Step 4 — Pyruvate Return & PEP Regeneration (2 ATP-Equivalents Cost)',
      cell: 'Mesophyll Chloroplast',
      eq: 'Pyruvate (3C) + ATP + Pᵢ → PEP (3C) + AMP + PPᵢ (2 high-energy bond equivalents)',
      note: 'Pyruvate phosphate dikinase (PPDK) splits ATP → AMP + PPᵢ (costing 2 high-energy phosphate equivalents per CO₂), lifting total C₄ cost to ~5 ATP equivalents + 2 NADPH per CO₂.',
    },
  };

  const activeC4 = C4_STEPS[step];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Kranz Anatomy, Hatch–Slack C₄ Concentrating Pump &amp; CAM Contrast
        </h3>
        <p>
          Warm, bright tropical habitats elevate leaf temperature and promote wasteful RuBisCO oxygenation (photorespiration) in C₃ plants (wheat, rice, pea). Tropical grasses and herbs such as <strong>maize, sugarcane, and sorghum</strong> evolved the <strong>C₄ (Hatch–Slack) pathway</strong>, arranged around characteristic wreath-like <strong>Kranz anatomy</strong>: rings of thick-walled <strong>bundle sheath cells</strong> around vascular bundles wrapped externally by loose <strong>mesophyll cells</strong>. (Caution: not every monocot is C₄—wheat and rice are C₃ monocots!)
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`\mathrm{PEP\;(3C)} + \mathrm{HCO_3^-\;(1C)} \xrightarrow{\text{PEP Carboxylase (Mesophyll)}} \mathrm{OAA\;(4C)} + \mathrm{P_i}`} />
          <BlockMath math={String.raw`\text{Idealized } \mathrm{C_4}\;\text{cost per }\mathrm{CO_2}: 3\;\mathrm{ATP}_{\text{Calvin}} + 2\;\mathrm{ATP}_{\text{PPDK pump}} = \mathbf{5\;\mathrm{ATP\;eq.} + 2\;\mathrm{NADPH}}`} />
        </div>
        <p className="text-sm text-slate-300">
          Note ultrastructural diversity: in NADP-ME grasses like maize, bundle-sheath chloroplasts contain abundant RuBisCO/starch and often reduced PSII/grana stacking, whereas other C₄ biochemical subtypes retain prominent grana—do not treat agranal bundle-sheath chloroplasts as a universal law. Compare briefly with desert <strong>CAM photosynthesis</strong> (cacti, pineapple): CAM separates CO₂ uptake (nighttime stomatal opening → vacuolar malic acid storage) from Calvin fixation (daytime stomatal closure) <strong>temporally</strong> inside the same cell, whereas C₄ separates PEPC and RuBisCO <strong>spatially</strong>!
        </p>
      </section>

      {/* Flagship Lab 07 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Flagship Interactive Laboratory • 07
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              C₃ vs C₄ Photosynthesis &amp; Kranz Anatomy Studio
            </h4>
          </div>
          <div className="flex gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => setMode('c3')}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                mode === 'c3' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              C₃ Leaf (Wheat / Pea)
            </button>
            <button
              type="button"
              onClick={() => setMode('c4')}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                mode === 'c4' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              C₄ Kranz Leaf (Maize / Sugarcane)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <KranzAnatomySvg pathway={mode} />

          <div className="space-y-3 text-xs">
            <div className="flex flex-wrap gap-1.5 font-mono">
              {([
                ['fixation', '1. PEPC Fixation'],
                ['transport', '2. Malate Export'],
                ['decarboxylation', '3. Bundle Sheath Calvin'],
                ['regen', '4. PPDK Regen.'],
              ] as const).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setStep(k)}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                    step === k ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-black/40 p-3 border border-white/10 space-y-1.5">
              <div className="text-amber-300 font-bold">{activeC4.title}</div>
              <div className="text-sky-300 font-mono">Location: {activeC4.cell}</div>
              <div className="rounded bg-[#0a1024] px-2.5 py-1.5 font-mono text-emerald-300">{activeC4.eq}</div>
              <p className="text-slate-300">{activeC4.note}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-center">
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">6 CO₂ C₃ Cost</div>
                <strong className="text-sky-300">{c3Ledger.totalAtpEquivalents} ATP + {c3Ledger.nadphConsumed} NADPH</strong>
              </div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">6 CO₂ C₄ Idealized</div>
                <strong className="text-amber-300">{c4Ledger.totalAtpEquivalents} ATP eq + {c4Ledger.nadphConsumed} NADPH</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="C₃, C₄ and CAM Photosynthetic Strategies"
        headers={['Characteristic', 'C₃ Plants', 'Typical C₄ Plants', 'CAM Plants (Concise Enrichment)']}
        rows={[
          ['Initial CO₂ Acceptor & Enzyme', 'RuBP (5C) via RuBisCO', 'PEP (3C) via PEPC', 'PEP (3C) via PEPC (at night)'],
          ['First Stable Product', '3-PGA (3C)', 'OAA (4C)', 'OAA → Malate stored in vacuole'],
          ['Separation of PEPC vs Calvin', 'None (Mesophyll only)', 'Spatial (Mesophyll vs Bundle Sheath)', 'Temporal (Night vs Day in same cell)'],
          ['Calvin Cycle Present?', 'Yes', 'Yes (in Bundle Sheath)', 'Yes (daytime inside same mesophyll)'],
          ['ATP Equivalents per CO₂ Fixed', '3 ATP + 2 NADPH', '5 ATP eq. + 2 NADPH (idealized)', 'Extra vacuolar transport cost (~5.5+ eq.)'],
          ['Representative Examples', 'Wheat, Rice, Pea, Spinach', 'Maize, Sugarcane, Sorghum', 'Cacti, Pineapple, Agave'],
        ]}
      />

      <ConceptualTrapCard title="C₄ Plants DO Run the Calvin Cycle — With Extra ATP Concentrating Cost">
        <strong>Common Trap:</strong> Thinking C₄ plants replace the Calvin cycle altogether, or that C₄ photosynthesis uses less ATP per CO₂ fixed.
        <br />
        <strong>Correction:</strong> Every C₄ plant MUST still run the full RuBisCO Calvin cycle inside bundle sheath cells! They pay an extra 2 ATP equivalents/CO₂ in mesophyll cells to pump CO₂ and suppress wasteful photorespiration.
      </ConceptualTrapCard>
    </div>
  );
};
