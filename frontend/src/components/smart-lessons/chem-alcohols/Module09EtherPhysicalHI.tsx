import React, { useState } from 'react';
import { Scissors } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import { predictEtherHICleavage } from './chemAlcoholsEngine';
import { InlineMath } from './MathView';

export const Module09EtherPhysicalHI: React.FC = () => {
  const [leftGrp, setLeftGrp] = useState<'CH3_1°' | '3°_benzyl_allyl' | 'aryl'>('aryl');
  const [rightGrp, setRightGrp] = useState<'CH3_1°' | '3°_benzyl_allyl' | 'aryl'>('CH3_1°');

  const cleavage = predictEtherHICleavage(leftGrp, rightGrp);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          9.1 Cleavage of Ethers by Hot Concentrated HI / HBr (<InlineMath math={String.raw`\text{S}_\text{N}2`} /> vs <InlineMath math={String.raw`\text{S}_\text{N}1`} />)
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Ethers are largely inert toward bases, cold acids, and mild oxidants—making diethyl ether and THF premier solvents. Only heating with concentrated <strong className="text-amber-300">HI or HBr</strong> (<InlineMath math={String.raw`\text{HI} > \text{HBr} > \text{HCl}`} />) protonates the ether oxygen (<InlineMath math={String.raw`\text{R–OH}^+\text{–R}'`} />) and cleaves a C–O bond by two distinct pathways:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1">
            <div className="font-mono font-bold text-cyan-300 uppercase">SN2 Cleavage (1°/Me + 1°/2°)</div>
            <p className="text-slate-300">I⁻ attacks the less sterically hindered carbon: the smaller alkyl chain gives R–I and the larger gives alcohol R′–OH.</p>
          </div>
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1">
            <div className="font-mono font-bold text-amber-300 uppercase">SN1 Cleavage (3° / Benzyl / Allyl Present)</div>
            <p className="text-slate-300">Leaving step creates the most stable 3° or benzylic carbocation, so the TERTIARY/BENZYL group picks up I⁻ while the smaller 1° group becomes CH₃OH!</p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 09 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 09
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Scissors className="w-5 h-5 text-amber-400" />
            Hot Concentrated HI Ether Cleavage Predictor (R–O–R′ + HI)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-cyan-300 font-mono uppercase block">Left Substituent (R–O–)</span>
            <select
              value={leftGrp}
              onChange={(e) => setLeftGrp(e.target.value as typeof leftGrp)}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1.5 text-white"
            >
              <option value="CH3_1°">Methyl / Primary Alkyl (CH₃–, Et–)</option>
              <option value="3°_benzyl_allyl">3° / Benzylic / Allylic ((CH₃)₃C–, PhCH₂–)</option>
              <option value="aryl">Aryl Ring (C₆H₅–)</option>
            </select>
          </label>

          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-amber-300 font-mono uppercase block">Right Substituent (–O–R′)</span>
            <select
              value={rightGrp}
              onChange={(e) => setRightGrp(e.target.value as typeof rightGrp)}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1.5 text-white"
            >
              <option value="CH3_1°">Methyl / Primary Alkyl (CH₃–, Et–)</option>
              <option value="3°_benzyl_allyl">3° / Benzylic / Allylic ((CH₃)₃C–, PhCH₂–)</option>
              <option value="aryl">Aryl Ring (C₆H₅–)</option>
            </select>
          </label>
        </div>

        <div className="rounded-xl bg-[#040711] border border-amber-500/30 p-4 space-y-1.5 text-xs">
          <div className="text-base font-bold text-amber-300">{cleavage.products}</div>
          <p className="text-slate-300">{cleavage.pathway}</p>
        </div>
      </section>

      {/* Worked Example #4 (4 of 4 max in Chapter 16) */}
      <SolvedExampleCard
        title="Worked Example 4: Products of Hot Concentrated HI Cleavage Across Three Ethers"
        principle="SN2 Steric Control vs SN1 Carbocation Control vs Aryl C(sp²)–O Strength"
        problem="Predict the major cleavage products with 1 eq hot conc. HI for: (a) CH₃–O–C₂H₅, (b) (CH₃)₃C–O–CH₃, and (c) C₆H₅–O–CH₃ (anisole)."
        steps={[
          {
            label: '(a) Ethyl Methyl Ether (1°/Me → SN2)',
            content: String.raw`\text{I}^- \text{ attacks less hindered methyl carbon} \implies \text{CH}_3\text{I} + \text{C}_2\text{H}_5\text{OH}.`,
          },
          {
            label: '(b) tert-Butyl Methyl Ether (3° present → SN1)',
            content: String.raw`\text{Step 1 gives stable } (\text{CH}_3)_3\text{C}^+ \implies (\text{CH}_3)_3\text{C–I} + \text{CH}_3\text{OH}!`,
          },
          {
            label: '(c) Anisole (Aryl–O partial double bond resists cleavage)',
            content: String.raw`\text{I}^- \text{ attacks } \text{CH}_3 \text{ solely} \implies \text{C}_6\text{H}_5\text{OH (Phenol)} + \text{CH}_3\text{I}.`,
          },
        ]}
        answer="(a) CH₃I + C₂H₅OH; (b) (CH₃)₃CI + CH₃OH; (c) Phenol + CH₃I"
        insight="Contrast (a) and (b) carefully: in (a) the SMALLER group takes iodide (SN2), whereas in (b) the BULKIER 3° group takes iodide because it forms a stable 3° carbocation (SN1)!"
      />
    </div>
  );
};

export const _CLEAN_MODULE_09 = true;
