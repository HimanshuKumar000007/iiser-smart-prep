import React, { useState } from 'react';
import { GitMerge, AlertTriangle } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import { evaluateWilliamsonSynthesisPair } from './chemAlcoholsEngine';
import { BlockMath } from './MathView';

export const Module08PrepEthersWilliamson: React.FC = () => {
  const [alkoxideDeg, setAlkoxideDeg] = useState<'1°' | '2°' | '3°' | 'phenoxide'>('3°');
  const [halideDeg, setHalideDeg] = useState<'methyl_1°' | '2°' | '3°' | 'aryl'>('methyl_1°');

  const res = evaluateWilliamsonSynthesisPair(alkoxideDeg, halideDeg);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          8.1 Bimolecular Alcohol Dehydration (413 K) vs Williamson Ether Synthesis
        </h3>
        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5">
          <BlockMath math={String.raw`2\,\text{CH}_3\text{CH}_2\text{OH} \xrightarrow{\text{H}_2\text{SO}_4,\ 413\text{ K}} \text{CH}_3\text{CH}_2\text{–O–CH}_2\text{CH}_3 + \text{H}_2\text{O}\qquad (\text{vs } 443\text{ K} \to \text{CH}_2=\text{CH}_2)`} />
          <BlockMath math={String.raw`\text{Williamson (S}_\text{N}2\text{): } \text{R–O}^-\text{Na}^+ + \text{R}'\text{–X (1}^\circ\text{/Me)} \longrightarrow \text{R–O–R}' + \text{NaX}`} />
        </div>
        <p className="text-xs text-[#CBD5E1] leading-relaxed">
          Symmetrical primary ethers form by heating excess 1° alcohol with conc. H₂SO₄ at 413 K (2°/3° alcohols dehydrate cleanly to alkenes instead!). For unsymmetrical or tert-alkyl ethers, Williamson SN2 synthesis requires the <strong className="text-amber-300">alkyl halide to be methyl or 1°</strong>—because alkoxides are strong bases as well as nucleophiles!
        </p>
      </section>

      {/* Interactive Lab 08 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 08
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <GitMerge className="w-5 h-5 text-amber-400" />
            Williamson Ether Synthesis Pair Validator (Ether vs E2 Elimination!)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-cyan-300 font-mono uppercase block">Alkoxide Nucleophile (RO⁻ Na⁺)</span>
            <select
              value={alkoxideDeg}
              onChange={(e) => setAlkoxideDeg(e.target.value as typeof alkoxideDeg)}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1.5 text-white"
            >
              <option value="1°">1° / Methyl Alkoxide (CH₃O⁻ / EtO⁻)</option>
              <option value="2°">2° Alkoxide (i-PrO⁻)</option>
              <option value="3°">3° Alkoxide ((CH₃)₃CO⁻)</option>
              <option value="phenoxide">Sodium Phenoxide (ArO⁻ Na⁺)</option>
            </select>
          </label>

          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-amber-300 font-mono uppercase block">Halide Substrate (R′–X)</span>
            <select
              value={halideDeg}
              onChange={(e) => setHalideDeg(e.target.value as typeof halideDeg)}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1.5 text-white"
            >
              <option value="methyl_1°">Methyl / 1° Halide (CH₃Br / EtBr)</option>
              <option value="2°">2° Halide (i-PrBr)</option>
              <option value="3°">3° Halide ((CH₃)₃C–Br)</option>
              <option value="aryl">Aryl Halide (C₆H₅–Br)</option>
            </select>
          </label>
        </div>

        <div
          className={`rounded-xl p-4 border text-xs space-y-1.5 ${
            res.succeeds
              ? 'bg-emerald-500/[0.08] border-emerald-500/30'
              : 'bg-rose-500/[0.08] border-rose-500/30'
          }`}
        >
          <div className="font-bold text-base text-white flex items-center gap-2">
            {!res.succeeds && <AlertTriangle className="w-4 h-4 text-rose-400" />}
            Outcome: {res.majorProduct}
          </div>
          <p className="text-slate-200">{res.mechanismNote}</p>
        </div>
      </section>

      {/* Worked Example #3 (3 of 4 max in Chapter 16) */}
      <SolvedExampleCard
        title="Worked Example 3: Synthesising tert-Butyl Ethyl Ether & Anisole via Williamson Method"
        principle="SN2 Displacement vs E2 Elimination Competition"
        problem="Propose the correct starting reagents to prepare (a) tert-butyl ethyl ether ((CH₃)₃C–O–C₂H₅) and (b) anisole (C₆H₅–O–CH₃) via Williamson synthesis."
        steps={[
          {
            label: '(a) tert-Butyl Ethyl Ether: Choose 3° Alkoxide + 1° Halide',
            content: String.raw`(\text{CH}_3)_3\text{C–O}^-\text{Na}^+ + \text{C}_2\text{H}_5\text{Br} \xrightarrow{\text{S}_\text{N}2} (\text{CH}_3)_3\text{C–O–C}_2\text{H}_5 + \text{NaBr}. \text{ (Swapping to } (\text{CH}_3)_3\text{CBr} + \text{EtO}^- \text{ yields 2-methylpropene instead!)}`,
          },
          {
            label: '(b) Anisole: Choose Phenoxide + Methyl Halide',
            content: String.raw`\text{C}_6\text{H}_5\text{O}^-\text{Na}^+ + \text{CH}_3\text{I} \longrightarrow \text{C}_6\text{H}_5\text{OCH}_3 + \text{NaI}. \text{ (Bromobenzene + } \text{CH}_3\text{O}^- \text{ fails.)}`,
          },
        ]}
        answer="(a) (CH₃)₃CONa + C₂H₅Br; (b) C₆H₅ONa + CH₃I"
        insight="Rule of thumb: always derive the more hindered or aryl half from the ALKOXIDE/PHENOXIDE and the less hindered half from the HALIDE!"
      />
    </div>
  );
};
