import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { computeOverallFormationConstant } from './coordinationEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

type AppTab = 'chelate' | 'stability' | 'bio' | 'tech';

export const Module12Applications: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [tab, setTab] = useState<AppTab>('stability');
  const [exp1, setExp1] = useState<number>(5);
  const [exp2, setExp2] = useState<number>(4);
  const [exp3, setExp3] = useState<number>(3);

  const betaRes = useMemo(
    () =>
      computeOverallFormationConstant([
        Math.pow(10, exp1),
        Math.pow(10, exp2),
        Math.pow(10, exp3),
      ]),
    [exp1, exp2, exp3]
  );

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          In solution, ligands displace coordinated solvent molecules stepwise. Distinguishing{' '}
          <strong>thermodynamic stability</strong> (large formation constant{' '}
          <InlineMath math={String.raw`\beta_n`} />) from <strong>kinetic inertness</strong> (slow
          ligand-exchange rate) is vital: <InlineMath math={String.raw`[\text{Ni(CN)}_4]^{2-}`} />{' '}
          is thermodynamically huge yet exchanges <InlineMath math={String.raw`^{14}\text{CN}^-`} />{' '}
          rapidly, whereas <InlineMath math={String.raw`[\text{Co(NH}_3)_6]^{3+}`} /> survives
          briefly in acid only because it is kinetically inert!
        </p>

        <BlockMath
          math={String.raw`\beta_n = K_1 K_2 \cdots K_n = \frac{a_{ML_n}}{a_M a_L^n},\qquad \log_{10}\beta_n = \sum_{i=1}^n \log_{10} K_i`}
        />
      </section>

      {/* Interactive Lab 12 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              Interactive Laboratory 12
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Stability Constants, Chelate Effect &amp; Applications Explorer
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {(
              [
                ['stability', 'Formation Constant β₃'],
                ['chelate', 'Chelate Effect'],
                ['bio', 'Bioinorganic Centres'],
                ['tech', 'Medicine, Analysis & Catalysis'],
              ] as [AppTab, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  tab === k ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#060916] rounded-2xl border border-white/10 p-4 sm:p-5 text-xs sm:text-sm">
          {tab === 'stability' && (
            <div className="space-y-4">
              <p className="text-white/80 text-xs">
                Hypothetical stepwise model: adjust <InlineMath math={String.raw`\log_{10} K_i`} />{' '}
                values (<InlineMath math={String.raw`10^5, 10^4, 10^3`} /> gives <InlineMath math={String.raw`\beta_3 = 10^{12}`} />):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="font-mono text-cyan-300">K₁ = 10^{exp1}</span>
                  <input type="range" min={1} max={8} value={exp1} onChange={(e) => setExp1(Number(e.target.value))} className="w-full accent-cyan-400" />
                </label>
                <label className="space-y-1">
                  <span className="font-mono text-cyan-300">K₂ = 10^{exp2}</span>
                  <input type="range" min={1} max={8} value={exp2} onChange={(e) => setExp2(Number(e.target.value))} className="w-full accent-cyan-400" />
                </label>
                <label className="space-y-1">
                  <span className="font-mono text-cyan-300">K₃ = 10^{exp3}</span>
                  <input type="range" min={1} max={8} value={exp3} onChange={(e) => setExp3(Number(e.target.value))} className="w-full accent-cyan-400" />
                </label>
              </div>
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-3.5 font-mono flex flex-wrap justify-between gap-2 text-xs">
                <span className="text-emerald-200 font-bold">
                  Overall β₃ = 10^{betaRes.log10Beta.toFixed(0)} ({betaRes.beta.toExponential(2)})
                </span>
                <span className="text-white font-bold">log₁₀(β₃) = {betaRes.log10Beta.toFixed(1)}</span>
              </div>
            </div>
          )}

          {tab === 'chelate' && (
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="font-bold text-amber-300">Why Multidentate Ligands Outcompete Monodentate Analogs</div>
              <p className="text-white/85">
                Replacing 6 monodentate <InlineMath math={String.raw`\text{H}_2\text{O}`} /> or{' '}
                <InlineMath math={String.raw`\text{NH}_3`} /> ligands around <InlineMath math={String.raw`\text{Ni}^{2+}`} />{' '}
                with 3 bidentate <code>en</code> molecules (<InlineMath math={String.raw`[\text{Ni(H}_2\text{O)}_6]^{2+} + 3\text{en} \rightleftharpoons [\text{Ni(en)}_3]^{2+} + 6\text{H}_2\text{O}`} />)
                turns 4 particles into 7 independent molecules in solution—driving a large favorable{' '}
                <strong>entropy increase (<InlineMath math={String.raw`\Delta S > 0`} />)</strong> alongside
                ring enthalpy stabilization (<InlineMath math={String.raw`\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ`} />)!
              </p>
            </div>
          )}

          {tab === 'bio' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <div className="font-bold text-rose-300">Haemoglobin — Fe²⁺ Porphyrin</div>
                <p className="text-white/75 mt-1">Reversibly coordinates O₂ without irreversibly oxidizing to Fe³⁺ in the hydrophobic pocket.</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <div className="font-bold text-emerald-300">Chlorophyll — Mg²⁺ Chlorin</div>
                <p className="text-white/75 mt-1">Organizes the planar tetrapyrrole ring that captures solar photons in photosynthesis.</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <div className="font-bold text-cyan-300">Vitamin B₁₂ — Co(III) Corrin</div>
                <p className="text-white/75 mt-1">Rare biological organometallic Co–C bond supporting isomerase and methyltransferase enzymes.</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <div className="font-bold text-amber-300">Carboxypeptidase A / Carbonic Anhydrase — Zn²⁺</div>
                <p className="text-white/75 mt-1">Tetrahedral Zn²⁺ polarizes water into a potent Zn–OH⁻ nucleophile.</p>
              </div>
            </div>
          )}

          {tab === 'tech' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <div className="font-bold text-cyan-300">Analytical &amp; Water Hardness (EDTA⁴⁻)</div>
                <p className="text-white/75 mt-1">Ca²⁺ and Mg²⁺ form 1:1 hexadentate chelates with EDTA⁴⁻ (differential stability with pH).</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <div className="font-bold text-amber-300">Medicinal Chelation &amp; Cisplatin</div>
                <p className="text-white/75 mt-1"><em>cis</em>-[Pt(NH₃)₂Cl₂] cross-links DNA strands; BAL / D-penicillamine / desferrioxamine B chelate heavy metals; Gd(III) macrocycles provide MRI contrast.</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <div className="font-bold text-emerald-300">Catalysis (Wilkinson’s &amp; Ziegler–Natta)</div>
                <p className="text-white/75 mt-1">[(PPh₃)₃RhCl] homogenously hydrogenates alkenes; TiCl₄/AlR₃ polymerizes ethene.</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <div className="font-bold text-violet-300">Metallurgy &amp; Photography</div>
                <p className="text-white/75 mt-1">Selective [Ag(CN)₂]⁻ / [Au(CN)₂]⁻ dissolution; [Ag(S₂O₃)₂]³⁻ dissolves unexposed AgBr in film fixing.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4 text-xs sm:text-sm flex items-center gap-2.5">
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>
          <strong>Unified 14-Step Coordination Checklist:</strong> Metal → Ligands/Donor Atoms →
          Denticity &amp; Charge → Sphere &amp; CN → Oxidation State &amp; dⁿ → Geometry → IUPAC
          Name → Structural &amp; Stereoisomerism (cis/trans/fac/mer/Δ/Λ) → Spin State &amp; CFSE →
          Magnetism, Colour &amp; Applications.
        </span>
      </section>

      <ModuleFooter
        currentIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Coordination stability reflects cumulative stepwise equilibria (βₙ = ∏ Kᵢ) amplified by the thermodynamic chelate effect, powering essential life processes (haem, chlorophyll, B₁₂), analytical EDTA titrations, cisplatin chemotherapy, catalysis, and metallurgy."
      />
    </article>
  );
};
