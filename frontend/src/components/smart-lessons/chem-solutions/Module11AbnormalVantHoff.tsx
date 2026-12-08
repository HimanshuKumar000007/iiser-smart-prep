import React, { useState } from 'react';
import { Sliders, Sparkles, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  computeVantHoffDissociation,
  computeVantHoffAssociation,
  computeApparentMolarMass,
} from './chemSolutionsEngine';

type VantHoffMode = 'none' | 'dissociation' | 'association';

export const Module11AbnormalVantHoff: React.FC = () => {
  const [mode, setMode] = useState<VantHoffMode>('association');
  const [nuProducts, setNuProducts] = useState<number>(3);
  const [nMer, setNMer] = useState<number>(2);
  const [alpha, setAlpha] = useState<number>(0.4);
  const [mNormal, setMNormal] = useState<number>(120);

  const i =
    mode === 'none'
      ? 1
      : mode === 'dissociation'
      ? computeVantHoffDissociation(nuProducts, alpha)
      : computeVantHoffAssociation(nMer, alpha);

  const mApparent = computeApparentMolarMass(mNormal, i);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Sparkles className="w-4 h-4" />
          11.1 Abnormal Molar Masses &amp; Exact van’t Hoff Factor (<InlineMath math="i" />) Derivations
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          When solutes dissociate into multiple ions (raising particle count) or associate via H-bonding into
          dimers/trimers (lowering particle count), observed colligative effects differ from uncorrected formula
          predictions by the <strong className="text-white">van’t Hoff factor (<InlineMath math="i" />)</strong>:
        </p>
        <BlockMath math={String.raw`i = \frac{\text{Observed colligative effect}}{\text{Normal ideal prediction}} = \frac{M_{\text{normal}}}{M_{\text{apparent}}}`} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4 space-y-1">
            <div className="font-bold text-emerald-300">Dissociation into <InlineMath math="\nu" /> Ions (<InlineMath math="i > 1" />)</div>
            <BlockMath math={String.raw`i = 1 + \alpha(\nu - 1) \implies \alpha = \frac{i - 1}{\nu - 1}`} />
            <p className="text-slate-300">Limits: NaCl (<InlineMath math="2" />), CaCl₂ (<InlineMath math="3" />), AlCl₃ (<InlineMath math="4" />).</p>
          </div>
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-1">
            <div className="font-bold text-amber-300">Association <InlineMath math="nA \rightleftharpoons A_n" /> (<InlineMath math="i < 1" />)</div>
            <BlockMath math={String.raw`i = 1 - \alpha\left(1 - \frac{1}{n}\right) \implies \alpha = \frac{n(1-i)}{n-1}`} />
            <p className="text-slate-300">For dimerization (<InlineMath math="n=2" />): <InlineMath math="i = 1 - \alpha/2" />, equilibrium <InlineMath math="K_c = \alpha/[2C(1-\alpha)^2]" />.</p>
          </div>
        </div>
      </section>

      {/* Lab 11: van't Hoff Factor Laboratory */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 11 · van’t Hoff Factor Laboratory
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Simulate Molecular Dissociation, Association &amp; Apparent Molar Mass Inversion
            </h3>
          </div>
          <div className="flex gap-1.5">
            {(
              [
                ['none', 'Ideal (i=1)'],
                ['dissociation', 'Dissociation'],
                ['association', 'Association'],
              ] as [VantHoffMode, string][]
            ).map(([m, lbl]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  mode === m
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          {mode !== 'none' && (
            <div>
              <div className="flex justify-between mb-1"><span>Degree α ({mode})</span><span className="font-mono text-amber-300 font-bold">{(alpha * 100).toFixed(0)}%</span></div>
              <input type="range" min={0} max={1} step={0.05} value={alpha} onChange={(e) => setAlpha(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
            </div>
          )}
          {mode === 'dissociation' && (
            <div>
              <div className="flex justify-between mb-1"><span>Ions per unit ν</span><span className="font-mono text-cyan-300 font-bold">{nuProducts}</span></div>
              <input type="range" min={2} max={5} step={1} value={nuProducts} onChange={(e) => setNuProducts(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
            </div>
          )}
          {mode === 'association' && (
            <div>
              <div className="flex justify-between mb-1"><span>Aggregate size n (Aₙ)</span><span className="font-mono text-cyan-300 font-bold">{nMer}-mer</span></div>
              <input type="range" min={2} max={4} step={1} value={nMer} onChange={(e) => setNMer(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
            </div>
          )}
          <div>
            <div className="flex justify-between mb-1"><span>Normal M_normal</span><span className="font-mono text-emerald-300 font-bold">{mNormal} g/mol</span></div>
            <input type="range" min={60} max={240} step={20} value={mNormal} onChange={(e) => setMNormal(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
          <div className="p-3.5 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">van’t Hoff i</div>
            <div className="text-lg font-extrabold text-amber-300 mt-0.5">{i.toFixed(3)}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Apparent Molar Mass</div>
            <div className="text-lg font-extrabold text-cyan-300 mt-0.5">{mApparent.toFixed(1)} g/mol</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">0.1 m Aqueous ΔT_f</div>
            <div className="text-lg font-extrabold text-emerald-300 mt-0.5">{(i * 1.86 * 0.1).toFixed(3)} K</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#060916] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Colligative Multiplier</div>
            <div className="text-sm font-bold text-white mt-1">{i.toFixed(2)}× ideal effect</div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example · Dimerization Degree from Apparent Molar Mass"
        principle="Relate M_normal / M_apparent = i = 1 − α/2 for 2A ⇌ A₂ dimerization."
        problem={String.raw`A solute of normal molar mass $M_{\text{normal}} = 120\text{ g mol}^{-1}$ gives an apparent molar mass of $150\text{ g mol}^{-1}$ in a nonpolar solvent due to dimerization ($2A \rightleftharpoons A_2$). Find $i$ and degree of association $\alpha$.`}
        steps={[
          {
            label: 'Calculate van’t Hoff factor i',
            content: String.raw`$$i = \frac{M_{\text{normal}}}{M_{\text{apparent}}} = \frac{120}{150} = 0.80$$`,
          },
          {
            label: 'Solve dimerization relation i = 1 − α/2',
            content: String.raw`$$0.80 = 1 - \frac{\alpha}{2} \implies \alpha = 0.40 = 40\%$$`,
          },
        ]}
        answer={String.raw`$i = 0.80$ and degree of dimerization $\alpha = 40\%$.`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · <InlineMath math="i" /> vs <InlineMath math="\alpha" /> Are Different:</strong>{' '}
          Complete dimerization (<InlineMath math="\alpha = 1" />) gives <InlineMath math="i = 0.5" />, NOT{' '}
          <InlineMath math="1" />! Also never double-count <InlineMath math="i" /> when effective ion molality is
          already entered!
        </p>
      </div>
    </div>
  );
};
