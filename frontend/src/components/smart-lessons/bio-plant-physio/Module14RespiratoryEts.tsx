import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  EnergyOrganelleSvg,
  ENERGY_ORGANELLE_HOTSPOTS,
  BlockMath,
} from './bioComponents';
import { RespiratoryEtsSvg } from './diagrams/RespirationGrowthDiagrams';

export const Module14RespiratoryEts: React.FC = () => {
  const [pathway, setPathway] = useState<'nadh' | 'succinate'>('nadh');
  const [oxygenPresent, setOxygenPresent] = useState(true);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Mitochondrial Inner-Membrane Complexes I–IV, Terminal O₂ Reduction &amp; F₀F₁ ATP Synthase
        </h3>
        <p>
          Most respiratory energy sits locked inside mitochondrial <strong>NADH</strong> and succinate-derived reducing equivalents (<strong>FADH₂ eq.</strong>). Along the folded <strong>inner mitochondrial membrane (cristae)</strong>, electrons cascade exergonically down four membrane-bound multiprotein complexes linked by two mobile carriers—lipid-soluble <strong>Ubiquinone (UQ / CoQ)</strong> and peripheral intermembrane-face <strong>Cytochrome c</strong>—until molecular oxygen acts as the indispensable <strong>terminal electron acceptor</strong>:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`\text{Complex I path: } \mathrm{NADH} \to \mathbf{I} \to \mathrm{UQ} \to \mathbf{III} \to \mathrm{Cyt\;c} \to \mathbf{IV} \to \mathrm{O_2}`} />
          <BlockMath math={String.raw`\text{Complex II path: } \mathrm{Succinate} \to \mathbf{II} \to \mathrm{UQ} \to \mathbf{III} \to \mathrm{Cyt\;c} \to \mathbf{IV} \to \frac{1}{2}\mathrm{O_2} + 2\mathrm{H^+} \longrightarrow \mathrm{H_2O}`} />
        </div>
        <p className="text-sm text-slate-300">
          Notice why NADH yields more ATP than succinate/FADH₂ eq.: <strong>Complexes I, III, and IV</strong> pump protons from the <strong>matrix into the intermembrane space</strong> (idealized accounting per electron pair: Complex I ~4H⁺, Complex III ~4H⁺, Complex IV ~2 pumped H⁺ = ~10H⁺ for NADH), whereas <strong>Complex II (succinate dehydrogenase) pumps ZERO protons</strong> (skipping Complex I → ~6H⁺ total)! Protons then flow back through membrane <strong>F₀</strong> into the matrix, spinning catalytic <strong>F₁</strong> to drive <strong>oxidative phosphorylation</strong>.
        </p>
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs text-emerald-200">
          <strong>Supporting Plant Enrichment (Alternative Oxidase — AOX):</strong> Plant mitochondria also carry non-proton-pumping alternative NAD(P)H dehydrogenases and a cyanide-resistant <strong>Alternative Oxidase (AOX)</strong> that passes electrons straight from UQ to O₂, bypassing Complexes III and IV—lowering ATP yield while preventing ROS overload or generating thermogenic heat (e.g., arum lilies)!
        </div>
      </section>

      {/* Flagship Lab 14 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Flagship Interactive Laboratory • 14
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Mitochondrial Electron Transport &amp; F₀F₁ ATP Synthase Simulator
            </h4>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => setPathway('nadh')}
              className={`px-3 py-1 rounded-xl cursor-pointer border ${
                pathway === 'nadh' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              NADH Entry (Complex I → III → IV)
            </button>
            <button
              type="button"
              onClick={() => setPathway('succinate')}
              className={`px-3 py-1 rounded-xl cursor-pointer border ${
                pathway === 'succinate' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Succinate Entry (Complex II → III → IV)
            </button>
            <button
              type="button"
              onClick={() => setOxygenPresent((o) => !o)}
              className={`px-3 py-1 rounded-xl cursor-pointer border ${
                oxygenPresent ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-rose-500 text-white font-bold border-rose-300'
              }`}
            >
              Terminal O₂: {oxygenPresent ? 'PRESENT' : 'ABSENT (Blocked)'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <RespiratoryEtsSvg pathway={pathway} oxygenPresent={oxygenPresent} />

          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2 font-mono text-center">
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">Proton Pumps Engaged</div>
                <strong className="text-sky-300">{pathway === 'nadh' ? 'I, III, IV (~10 H⁺/2e⁻)' : 'III, IV ONLY (~6 H⁺/2e⁻)'}</strong>
              </div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">Est. Effective ATP Convention</div>
                <strong className="text-amber-300">
                  {!oxygenPresent ? '0 (ETS halted!)' : pathway === 'nadh' ? '~2.5 mod. (3 trad.)' : '~1.5 mod. (2 trad.)'}
                </strong>
              </div>
            </div>
            <p className="text-slate-300">
              {oxygenPresent
                ? 'Chemical protons (2H⁺ + 2e⁻ + ½O₂ → H₂O inside matrix) are distinct from protons translocated outward into the intermembrane space.'
                : 'Without O₂ (or if blocked by cyanide/CO at Complex IV), electrons back up through all upstream carriers → NADH stops oxidizing → Krebs cycle halts!'}
            </p>
            <InteractiveAnatomyDiagram
              title="Mitochondrion Architecture (Reused Ch 3 Viewer)"
              hotspots={ENERGY_ORGANELLE_HOTSPOTS.mitochondria}
              renderSvg={(sel, _show, onSel) => (
                <EnergyOrganelleSvg kind="mitochondria" selectedId={sel} onSelect={onSel} />
              )}
            />
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Respiratory Electron Transport Complexes (Inner Mitochondrial Membrane)"
        headers={['Complex', 'Classic Name', 'Direct H⁺ Pumped?', 'Electron Acceptor / Donor Link']}
        rows={[
          ['Complex I', 'NADH dehydrogenase', 'Yes (~4H⁺ / 2e⁻)', 'NADH → Ubiquinone (UQ)'],
          ['Complex II', 'Succinate dehydrogenase', 'NO (0 H⁺ pumped)', 'Succinate (Krebs Step 6) → UQ'],
          ['Complex III', 'Cytochrome bc₁ complex', 'Yes (~4H⁺ / 2e⁻)', 'UQH₂ → Cytochrome c (mobile intermembrane carrier)'],
          ['Complex IV', 'Cytochrome c oxidase (Cu + haem a/a₃)', 'Yes (~2H⁺ pumped)', 'Cytochrome c → Terminal O₂ forming H₂O'],
        ]}
      />

      <ConceptualTrapCard title="Complex II Does NOT Pump Protons; Mitochondrial F₁ Faces Matrix">
        <strong>Common Trap:</strong> Counting Complex II as a proton pump, or orienting mitochondrial F₁ toward the intermembrane space like chloroplast stroma confusion.
        <br />
        <strong>Correction:</strong> Protons accumulate in the intermembrane space and return inward through F₀ to matrix-facing F₁, releasing ATP directly inside the mitochondrial matrix.
      </ConceptualTrapCard>
    </div>
  );
};
