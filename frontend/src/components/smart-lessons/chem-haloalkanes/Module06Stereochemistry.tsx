import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  computeSpecificRotation,
  computeEnantiomericExcessPct,
} from './chemHaloalkanesEngine';

export const Module06Stereochemistry: React.FC = () => {
  const [obsDeg, setObsDeg] = useState<number>(6.6);
  const [pathDm, setPathDm] = useState<number>(1.0);
  const [concGMl, setConcGMl] = useState<number>(0.20);
  const [pureRot, setPureRot] = useState<number>(66.0);

  const specRot = computeSpecificRotation({
    observedDeg: obsDeg,
    pathLength_dm: pathDm,
    concentration_g_mL: concGMl,
  });
  const ee = computeEnantiomericExcessPct(specRot, pureRot);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          6.1 Optical Activity, Chirality, Inversion, Retention &amp; Racemisation
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          An <InlineMath math="sp^3" /> carbon bonded to four <strong className="text-white">different</strong> atoms or groups is an <strong className="text-amber-300">asymmetric (chiral) carbon</strong>, rendering its mirror image non-superimposable (<strong className="text-cyan-300">enantiomers</strong>: equal magnitude but opposite signs of rotation of plane-polarised light, <InlineMath math="(d/+)" /> dextrorotatory vs <InlineMath math="(l/-)" /> laevorotatory). An equimolar 50:50 mixture of enantiomers is optically inactive by external compensation (<strong className="text-white">racemic mixture <InlineMath math={String.raw`\text{dl}`} /> or <InlineMath math={String.raw`\pm`} /></strong>).
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5">
          <BlockMath math={String.raw`[\alpha]_\lambda^T = \frac{\alpha_{\text{observed}}}{l\ (\text{dm}) \times c\ (\text{g mL}^{-1})}, \qquad \%\text{ee} = \frac{|[\alpha]_{\text{obs}}|}{|[\alpha]_{\text{pure}}|} \times 100`} />
        </div>
      </section>

      {/* Interactive Lab 06 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 06
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <RefreshCw className="w-5 h-5 text-amber-400" />
            Polarimetry Specific Rotation &amp; Enantiomeric Excess Calculator
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 block">Observed α (°)</span>
            <input type="number" step="0.5" value={obsDeg} onChange={(e) => setObsDeg(parseFloat(e.target.value) || 0)} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
          </label>
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 block">Tube Length l (dm)</span>
            <input type="number" step="0.5" min={0.1} value={pathDm} onChange={(e) => setPathDm(Math.max(0.1, parseFloat(e.target.value) || 0.1))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
          </label>
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 block">Conc c (g/mL)</span>
            <input type="number" step="0.05" min={0.01} value={concGMl} onChange={(e) => setConcGMl(Math.max(0.01, parseFloat(e.target.value) || 0.01))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
          </label>
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-400 block">Pure [α] (°)</span>
            <input type="number" step="5" value={pureRot} onChange={(e) => setPureRot(parseFloat(e.target.value) || 1)} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-amber-500/30 p-3.5">
            <span className="text-amber-300 font-mono">Specific Rotation [α]</span>
            <div className="text-xl font-bold font-mono text-white mt-0.5">{specRot.toFixed(1)}°</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-cyan-500/25 p-3.5">
            <span className="text-cyan-300 font-mono">Optical Purity (% ee)</span>
            <div className="text-xl font-bold font-mono text-cyan-300 mt-0.5">{ee.eePct.toFixed(1)}%</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-emerald-500/25 p-3.5">
            <span className="text-emerald-300 font-mono">Enantiomer Composition</span>
            <div className="text-base font-bold font-mono text-white mt-0.5">
              {ee.majorPct.toFixed(1)}% : {ee.minorPct.toFixed(1)}%
            </div>
          </div>
        </div>
      </section>

      {/* Worked Example #3 (3 of 3 in Chapter 15) */}
      <SolvedExampleCard
        title="Worked Example 3: Enantiomeric Excess from Polarimetry Measurement"
        principle="Specific Rotation & Optical Purity"
        problem="Pure (+)-2-bromobutane has specific rotation [α] = +23.1°. A partially racemised SN1 product mixture shows [α] = +11.55°. Calculate the enantiomeric excess (% ee) and the percentages of (+)- and (−)-isomers."
        steps={[
          {
            label: 'Calculate Enantiomeric Excess',
            content: String.raw`\%\text{ee} = \frac{11.55}{23.1} \times 100 = 50.0\%`,
          },
          {
            label: 'Split Remaining 50.0% Racemate Equally',
            content: String.raw`\%(+) = 50 + \frac{50}{2} = 75.0\%, \qquad \%(-) = \frac{50}{2} = 25.0\%`,
          },
        ]}
        answer="50.0% ee (75% (+)-enantiomer and 25% (−)-enantiomer)"
        insight="In SN1 solvolysis of chiral halides, the leaving group briefly shields the front face (ion-pair), giving partial inversion (net >50% inverted) superimposed on racemisation!"
      />
    </div>
  );
};
