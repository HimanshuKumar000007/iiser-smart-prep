import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
  SolvedExampleCard,
} from './bioComponents';
import { computeRespiratoryQuotient } from './bioPlantPhysioEngine';

type PresetId = 'glucose' | 'palmitic' | 'malic' | 'custom';

export const Module16RespiratoryQuotient: React.FC = () => {
  const [preset, setPreset] = useState<PresetId>('glucose');
  const [customX, setCustomX] = useState(6);
  const [customY, setCustomY] = useState(12);
  const [customZ, setCustomZ] = useState(6);

  const dims =
    preset === 'glucose'
      ? { x: 6, y: 12, z: 6, name: 'Glucose (Carbohydrate)' }
      : preset === 'palmitic'
      ? { x: 16, y: 32, z: 2, name: 'Palmitic Acid (Saturated Lipid)' }
      : preset === 'malic'
      ? { x: 4, y: 6, z: 5, name: 'Malic Acid (Organic Acid)' }
      : { x: customX, y: customY, z: customZ, name: `Custom C${customX}H${customY}O${customZ}` };

  const rq = computeRespiratoryQuotient({ x: dims.x, y: dims.y, z: dims.z });

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Respiratory Quotient (RQ) &amp; Why Respiration Is Strictly an Amphibolic Pathway
        </h3>
        <p>
          Because cells respire carbohydrates, fats, proteins, and organic acids interchangeably, measuring gas exchange reveals which substrate dominates oxidation via the dimensionless <strong>Respiratory Quotient (RQ)</strong>:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`RQ = \frac{\text{Moles (or Volume) of }\mathrm{CO_2}\;\text{evolved}}{\text{Moles (or Volume) of }\mathrm{O_2}\;\text{consumed}}`} />
          <BlockMath math={String.raw`\mathrm{C_xH_yO_z} + \left(x + \frac{y}{4} - \frac{z}{2}\right)\mathrm{O_2} \longrightarrow x\mathrm{CO_2} + \frac{y}{2}\mathrm{H_2O} \implies RQ = \frac{x}{x + \frac{y}{4} - \frac{z}{2}}`} />
        </div>
        <p className="text-sm text-slate-300">
          Crucially, respiration is NOT a purely destructive catabolic incinerator! Rather, glycolysis and the Krebs cycle operate as an <strong>amphibolic pathway</strong>: catabolic breakdown fuels ATP synthesis while specific carbon intermediates—<strong>acetyl-CoA</strong> (fatty acid synthesis), <strong>α-ketoglutarate &amp; oxaloacetate</strong> (amino-acid biosynthesis), and <strong>succinyl-CoA</strong> (chlorophyll/haem porphyrins)—are withdrawn for <strong>anabolism</strong> (and replenished by anaplerotic carboxylation reactions).
        </p>
      </section>

      {/* Interactive Lab 16 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 16
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Respiratory Quotient &amp; Amphibolic Hub Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {([
            ['glucose', 'Glucose (C₆H₁₂O₆)'],
            ['palmitic', 'Palmitic Acid (C₁₆H₃₂O₂)'],
            ['malic', 'Malic Acid (C₄H₆O₅)'],
            ['custom', 'Custom CₓHᵧO_z'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setPreset(id)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                preset === id ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        {preset === 'custom' && (
          <div className="grid grid-cols-3 gap-2 text-xs font-mono rounded-xl border border-white/10 bg-black/30 p-3">
            <label className="space-y-1"><span>C (x): {customX}</span><input type="range" min={1} max={20} value={customX} onChange={(e) => setCustomX(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            <label className="space-y-1"><span>H (y): {customY}</span><input type="range" min={0} max={44} value={customY} onChange={(e) => setCustomY(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            <label className="space-y-1"><span>O (z): {customZ}</span><input type="range" min={0} max={16} value={customZ} onChange={(e) => setCustomZ(Number(e.target.value))} className="w-full accent-amber-400" /></label>
          </div>
        )}

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3 text-xs">
          <div className="text-amber-300 font-bold text-sm">{dims.name}</div>
          {rq.valid && rq.rq !== null ? (
            <>
              <div className="rounded-lg bg-black/40 p-2.5 font-mono text-sky-200 border border-white/10">
                C{dims.x}H{dims.y}O{dims.z} + {rq.o2.toFixed(2).replace(/\.00$/, '')} O₂ → {rq.co2} CO₂ + {rq.h2o} H₂O
              </div>
              <div className="grid grid-cols-3 gap-2 font-mono text-center">
                <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">CO₂ Evolved</div><strong className="text-sky-300">{rq.co2} mol</strong></div>
                <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">O₂ Consumed</div><strong className="text-emerald-300">{rq.o2.toFixed(2).replace(/\.00$/, '')} mol</strong></div>
                <div className="rounded-lg bg-black/40 p-2 border border-white/10"><div className="text-slate-400">Respiratory Quotient</div><strong className="text-lg text-amber-300">{rq.rq.toFixed(3)}</strong></div>
              </div>
            </>
          ) : (
            <div className="rounded-lg bg-rose-950/40 border border-rose-500/30 p-3 text-rose-200">
              {rq.error}
            </div>
          )}
        </div>
      </section>

      <SolvedExampleCard
        title="Computing & Interpreting RQ Across Lipid vs Organic-Acid Oxidation"
        principle="Elemental Oxygen Balance in Substrate Oxidation"
        problem="Compare complete oxidation of palmitic acid ($\mathrm{C_{16}H_{32}O_2}$) vs malic acid ($\mathrm{C_4H_6O_5}$). Why is lipid RQ strictly $< 1$ whereas organic-acid RQ exceeds $1$?"
        steps={[
          {
            label: 'Palmitic acid (oxygen-poor fat)',
            content: String.raw`$$x = 16, y = 32, z = 2 \implies \mathrm{O_2} = 16 + \frac{32}{4} - \frac{2}{2} = 23\;\mathrm{mol} \implies RQ = \frac{16}{23} \approx \mathbf{0.696}$$`,
          },
          {
            label: 'Malic acid (oxygen-rich acid)',
            content: String.raw`$$x = 4, y = 6, z = 5 \implies \mathrm{O_2} = 4 + \frac{6}{4} - \frac{5}{2} = 3\;\mathrm{mol} \implies RQ = \frac{4}{3} \approx \mathbf{1.333}$$`,
          },
        ]}
        answer="Fats have very low internal oxygen (requiring abundant external O₂ → RQ ≈ 0.7), while oxygen-rich organic acids require less external O₂ per CO₂ released (RQ > 1)."
        insight="Under pure anaerobic fermentation (zero O₂ consumed), ordinary finite RQ is undefined (sometimes written loosely as ∞ in textbooks)."
      />

      <BiologicalComparisonTable
        title="Representative Respiratory Quotients (Complete Oxidation)"
        headers={['Substrate Class', 'Example', 'Typical RQ', 'Biochemical Reason']}
        rows={[
          ['Carbohydrates', 'Glucose (C₆H₁₂O₆)', '1.00', 'H:O ratio already equals H₂O (2:1)'],
          ['Fats / Oils', 'Palmitic acid / Tripalmitin', '~0.70 (16/23 = 0.696)', 'Highly reduced hydrocarbon chains poor in O → demand high external O₂'],
          ['Proteins', 'Amino-acid reserves', '~0.8–0.9 (approx.)', 'Depends on amino composition & nitrogen excretion end-products'],
          ['Organic Acids', 'Malic / Oxalic acid', '> 1.0 (Malic = 4/3 = 1.33)', 'Already rich in internal O atoms'],
        ]}
      />

      <ConceptualTrapCard title="RQ Is a Gas Ratio (Not ATP Efficiency); Do Not Apply CxHyOz Formula Blindly to Proteins">
        <strong>Common Trap:</strong> Thinking RQ measures ATP yield or plugging nitrogenous proteins directly into the CₓHᵧO_z equation.
        <br />
        <strong>Correction:</strong> RQ simply compares molar CO₂ release to O₂ uptake (dimensionless). Protein RQ (~0.8–0.9 representative) depends on nitrogen assimilation/excretion products rather than pure C–H–O combustion.
      </ConceptualTrapCard>
    </div>
  );
};
