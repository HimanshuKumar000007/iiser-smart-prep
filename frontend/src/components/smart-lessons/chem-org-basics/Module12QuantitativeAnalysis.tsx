import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  computeLiebigCHPercent,
  computeDumasNitrogenPercent,
  computeKjeldahlNitrogenPercent,
  computeCariusHalogenPercent,
  computeCariusSulfurPercent,
  computeEmpiricalFormulaFromPercents,
} from './chemOrgBasicsEngine';

export const Module12QuantitativeAnalysis: React.FC = () => {
  // Liebig C/H
  const [sampleMassCH, setSampleMassCH] = useState<number>(0.246);
  const [massCO2, setMassCO2] = useState<number>(0.198);
  const [massH2O, setMassH2O] = useState<number>(0.1014);

  // Kjeldahl N
  const [kjMass, setKjMass] = useState<number>(0.50);
  const [kjM, setKjM] = useState<number>(1.0);
  const [kjVol, setKjVol] = useState<number>(10.0);

  // Empirical Formula
  const [pctCInput, setPctCInput] = useState<number>(40.0);
  const [pctHInput, setPctHInput] = useState<number>(6.67);
  const [pctNInput, setPctNInput] = useState<number>(0);
  const [molarMassTarget, setMolarMassTarget] = useState<number>(180);

  const ch = computeLiebigCHPercent({
    sampleMass_g: sampleMassCH,
    co2Mass_g: massCO2,
    h2oMass_g: massH2O,
  });
  const kj = computeKjeldahlNitrogenPercent({
    sampleMass_g: kjMass,
    acidMolarity_M: kjM,
    acidVolumeConsumed_mL: kjVol,
    acidBasicity: 1, // e.g. M HCl or 1 N acid equivalent slider
  });
  const emp = computeEmpiricalFormulaFromPercents({
    pctC: pctCInput,
    pctH: pctHInput,
    pctN: pctNInput,
    molecularMass_g_mol: molarMassTarget,
  });

  // Check Dumas & Carius inline summaries
  const dumasRef = computeDumasNitrogenPercent({
    sampleMass_g: 0.30,
    collectedVolume_mL: 50,
    totalPressure_mmHg: 715,
    aqueousTension_mmHg: 15,
    temp_K: 300,
  });
  const cariusClRef = computeCariusHalogenPercent({
    sampleMass_g: 0.15,
    agXMass_g: 0.12,
    halogen: 'Br',
  });
  const cariusSRef = computeCariusSulfurPercent({
    sampleMass_g: 0.157,
    baSO4Mass_g: 0.4813,
  });

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          12.1 Classical Quantitative Elemental Methods &amp; Scope Limitations
        </h3>
        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`\%\text{C} = \frac{12}{44}\frac{m_{\text{CO}_2}}{m_{\text{sample}}}\times 100, \qquad \%\text{H} = \frac{2}{18}\frac{m_{\text{H}_2\text{O}}}{m_{\text{sample}}}\times 100`} />
          <BlockMath math={String.raw`\%\text{N (Kjeldahl)} = \frac{1.4 \times M_{\text{acid}} \times \text{basicity} \times V_{\text{mL}}}{m_{\text{sample}}}, \qquad \%\text{Cl} = \frac{35.5}{143.5}\frac{m_{\text{AgCl}}}{m_{\text{sample}}}\times 100, \qquad \%\text{S} = \frac{32}{233}\frac{m_{\text{BaSO}_4}}{m_{\text{sample}}}\times 100`} />
        </div>

        <p className="text-xs text-[#CBD5E1] leading-relaxed">
          <strong className="text-rose-300">Crucial Kjeldahl Limitation:</strong> Kjeldahl’s digestion (<InlineMath math={String.raw`\text{H}_2\text{SO}_4 \to (\text{NH}_4)_2\text{SO}_4`} />) fails for compounds carrying nitro (<InlineMath math={String.raw`-\text{NO}_2`} />), azo (<InlineMath math={String.raw`-\text{N}=\text{N}-`} />), or ring nitrogen (pyridine) because these groups do not convert quantitatively to <InlineMath math={String.raw`\text{NH}_4^+`} />; use <strong className="text-cyan-300">Dumas’s CuO combustion</strong> instead!
          (Reference checks: Dumas sample = {dumasRef.pctN.toFixed(2)}% N; Carius Br = {cariusClRef.pctHalogen.toFixed(2)}% Br; Carius S = {cariusSRef.pctSulfur.toFixed(2)}% S.)
        </p>
      </section>

      {/* Interactive Lab 12 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 12
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Calculator className="w-5 h-5 text-amber-400" />
            Liebig, Kjeldahl &amp; Empirical Formula Analyzer
          </h3>
        </div>

        {/* Liebig + Kjeldahl */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2.5">
            <div className="font-mono uppercase text-cyan-300 font-bold">A. Liebig Combustion (%C, %H)</div>
            <div className="grid grid-cols-3 gap-2">
              <label className="space-y-1">
                <span className="text-slate-400 block">Sample (g)</span>
                <input type="number" step="0.01" value={sampleMassCH} onChange={(e) => setSampleMassCH(Math.max(0.01, parseFloat(e.target.value) || 0.01))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
              </label>
              <label className="space-y-1">
                <span className="text-slate-400 block">CO₂ (g)</span>
                <input type="number" step="0.01" value={massCO2} onChange={(e) => setMassCO2(Math.max(0, parseFloat(e.target.value) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
              </label>
              <label className="space-y-1">
                <span className="text-slate-400 block">H₂O (g)</span>
                <input type="number" step="0.01" value={massH2O} onChange={(e) => setMassH2O(Math.max(0, parseFloat(e.target.value) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
              </label>
            </div>
            <div className="font-mono text-slate-200">
              %C = <strong className="text-amber-300">{ch.pctC.toFixed(2)}%</strong> | %H ={' '}
              <strong className="text-cyan-300">{ch.pctH.toFixed(2)}%</strong>
            </div>
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2.5">
            <div className="font-mono uppercase text-emerald-300 font-bold">B. Kjeldahl Nitrogen (%N)</div>
            <div className="grid grid-cols-3 gap-2">
              <label className="space-y-1">
                <span className="text-slate-400 block">Sample (g)</span>
                <input type="number" step="0.05" value={kjMass} onChange={(e) => setKjMass(Math.max(0.01, parseFloat(e.target.value) || 0.01))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
              </label>
              <label className="space-y-1">
                <span className="text-slate-400 block">N_acid (eq/L)</span>
                <input type="number" step="0.1" value={kjM} onChange={(e) => setKjM(Math.max(0.01, parseFloat(e.target.value) || 0.01))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
              </label>
              <label className="space-y-1">
                <span className="text-slate-400 block">V_eq (mL)</span>
                <input type="number" step="1" value={kjVol} onChange={(e) => setKjVol(Math.max(0, parseFloat(e.target.value) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
              </label>
            </div>
            <div className="font-mono text-slate-200">
              %N = <strong className="text-emerald-300">{kj.pctN.toFixed(2)}%</strong> (NH₃ = {kj.millimolesNH3.toFixed(2)} mmol)
            </div>
          </div>
        </div>

        {/* Empirical & Molecular Formula Solver */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-amber-300 font-bold">
            C. Empirical &amp; Molecular Formula Solver (%O = 100 − %C − %H − %N)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <label className="space-y-1">
              <span className="text-slate-400 block">%C</span>
              <input type="number" step="1" value={pctCInput} onChange={(e) => setPctCInput(Math.max(0, parseFloat(e.target.value) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">%H</span>
              <input type="number" step="0.5" value={pctHInput} onChange={(e) => setPctHInput(Math.max(0, parseFloat(e.target.value) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">%N</span>
              <input type="number" step="1" value={pctNInput} onChange={(e) => setPctNInput(Math.max(0, parseFloat(e.target.value) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Molar Mass (g/mol)</span>
              <input type="number" step="1" value={molarMassTarget} onChange={(e) => setMolarMassTarget(Math.max(1, parseFloat(e.target.value) || 1))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
          </div>
          <div className="flex flex-wrap gap-4 font-mono text-sm pt-1 text-slate-200">
            <span>%O = <strong className="text-slate-300">{emp.pctO_used.toFixed(2)}%</strong></span>
            <span>Empirical: <strong className="text-cyan-300">{emp.empiricalFormulaString}</strong> (M_e = {emp.empiricalMass})</span>
            {emp.molecularFormulaString && (
              <span>Molecular (n={emp.multiplierN}): <strong className="text-amber-300">{emp.molecularFormulaString}</strong></span>
            )}
          </div>
        </div>
      </section>

      {/* Worked Example #3 & #4 (3 & 4 of 4 max in Chapter 13) */}
      <SolvedExampleCard
        title="Worked Example 3: Nitrogen Percentage by Kjeldahl’s Method"
        principle="Back-Titration Stoichiometry"
        problem="Ammonia evolved from 0.50 g of an organic compound in Kjeldahl estimation neutralised 10 mL of 1.0 M HCl (or 10 mL of 0.50 M H₂SO₄). Calculate the percentage of nitrogen in the compound."
        steps={[
          {
            label: 'Milliequivalents of Acid Consumed',
            content: String.raw`N \times V_{\text{mL}} = 1.0\ \text{N} \times 10\ \text{mL} = 10\ \text{meq NH}_3 = 10\ \text{mmol N}`,
          },
          {
            label: 'Apply Kjeldahl Percentage Formula',
            content: String.raw`\%\text{N} = \frac{1.4 \times N \times V_{\text{mL}}}{m_{\text{sample}}} = \frac{1.4 \times 1.0 \times 10}{0.50} = 28.0\%`,
          },
        ]}
        answer="28.0% N"
        insight="Remember the 1.4 factor comes directly from (14 g N / 1000 mmol) × 100%!"
      />

      <SolvedExampleCard
        title="Worked Example 4: Empirical & Molecular Formula from Combustion Percentages"
        principle="Mole-Ratio Normalization & Molar Mass Scaling"
        problem="An organic compound contains 40.0% C and 6.67% H, with the remainder oxygen. Its molar mass is 180 g mol⁻¹. Find its empirical and molecular formulas."
        steps={[
          {
            label: 'Find Oxygen by Difference',
            content: String.raw`\%\text{O} = 100 - (40.0 + 6.67) = 53.33\%`,
          },
          {
            label: 'Compute Atomic Mole Ratios',
            content: String.raw`\text{C}:\frac{40.0}{12}=3.33, \quad \text{H}:\frac{6.67}{1}=6.67, \quad \text{O}:\frac{53.33}{16}=3.33 \implies \text{Ratio } 1:2:1\ (\text{CH}_2\text{O})`,
          },
          {
            label: 'Scale by Multiplier n',
            content: String.raw`n = \frac{M}{M_{\text{emp}}} = \frac{180}{12 + 2 + 16} = \frac{180}{30} = 6 \implies \text{C}_6\text{H}_{12}\text{O}_6`,
          },
        ]}
        answer="Empirical formula CH₂O, Molecular formula C₆H₁₂O₆"
        insight="Always convert Liebig/Dumas/Kjeldahl mass percentages into molar ratios before dividing by the smallest non-zero mole count."
      />
    </div>
  );
};
