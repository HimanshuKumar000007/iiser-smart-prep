import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';

export const Module03FructoseDisaccharidesPoly: React.FC = () => {
  const [percentHydrolysed, setPercentHydrolysed] = useState<number>(100);
  // 1 mol sucrose (+66.5°) -> 1 mol glucose (+52.5°) + 1 mol fructose (-92.4°), mean specific rotation per sugar unit ≈ (-39.9/2) ≈ -20°
  const netRotation = (1 - percentHydrolysed / 100) * 66.5 + (percentHydrolysed / 100) * (-19.95);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Fructose & Sucrose */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Fructose (Furanose), Disaccharides &amp; Invert Sugar
        </h3>
        <p>
          <strong>D-(−)-Fructose</strong> is a laevorotatory ketohexose (<InlineMath math={String.raw`[\alpha] = -92.4^\circ`} />) adopting a 5-membered <strong>furanose</strong> ring via C-2 ketone + C-5 hydroxyl attack. In <strong>Sucrose</strong>,{' '}
          <InlineMath math={String.raw`\alpha`} />-D-glucose (<InlineMath math={String.raw`\text{C-1}`} />) is linked glycosidically to{' '}
          <InlineMath math={String.raw`\beta`} />-D-fructose (<InlineMath math={String.raw`\text{C-2}`} />). Because BOTH reducing centres are tied up in the glycosidic oxygen bridge, sucrose is <strong>non-reducing</strong> and shows NO mutarotation!
        </p>
        <div className="rounded-xl border border-amber-500/25 bg-[#161020] p-3">
          <BlockMath math={String.raw`\text{Sucrose}\ (+66.5^\circ) + \text{H}_2\text{O} \xrightarrow{\text{H}^+\text{ or Invertase}} \text{D-(+)-Glucose}\ (+52.5^\circ) + \text{D-(–)-Fructose}\ (-92.4^\circ) \implies \text{Net } (-)`} />
        </div>
        <p className="text-sm text-slate-300">
          By contrast, <strong>Maltose</strong> (<InlineMath math={String.raw`\alpha\text{-D-Glc C1–C4 }\alpha\text{-D-Glc}`} />) and <strong>Lactose</strong> (<InlineMath math={String.raw`\beta\text{-D-Gal C1–C4 }\beta\text{-D-Glc}`} />) retain a free hemiacetal C-1 on the second unit, making both <strong>reducing sugars</strong>.
        </p>
      </section>

      {/* Polysaccharides */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Polysaccharides — Starch vs Glycogen vs Cellulose
        </h3>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/5 text-amber-300 font-mono uppercase">
              <tr>
                <th className="p-2.5">Polysaccharide</th>
                <th className="p-2.5">Monomer &amp; Linkage</th>
                <th className="p-2.5">Key Structure / Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300">
              <tr>
                <td className="p-2.5 font-semibold text-white">Starch (Amylose 15–20%)</td>
                <td className="p-2.5 font-mono">α-D-Glucose (C1–C4 linear)</td>
                <td className="p-2.5">Water-soluble helical polymer; blue colour with I₂.</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Starch (Amylopectin 80–85%)</td>
                <td className="p-2.5 font-mono">α-D-Glucose (C1–C4 + α-C1–C6 branches)</td>
                <td className="p-2.5">Water-insoluble branched plant energy store.</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Glycogen</td>
                <td className="p-2.5 font-mono">α-D-Glucose (C1–C4 + MORE frequent α-C1–C6)</td>
                <td className="p-2.5">“Animal starch” stored in liver, muscles &amp; brain.</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Cellulose</td>
                <td className="p-2.5 font-mono">β-D-Glucose (linear β-C1–C4 chains)</td>
                <td className="p-2.5">Predominant structural polymer in plant cell walls.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 03
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Invert Sugar Optical Sign Inversion Simulator
          </h4>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-300">Sucrose Hydrolysis Progress:</span>
            <span className="text-cyan-300 font-bold">{percentHydrolysed}% hydrolysed</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={percentHydrolysed}
            onChange={(e) => setPercentHydrolysed(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 grid grid-cols-2 gap-3 text-center">
          <div>
            <div className="text-[11px] font-mono text-slate-400">Net Optical Rotation</div>
            <div className={`text-xl font-bold ${netRotation >= 0 ? 'text-amber-300' : 'text-emerald-300'}`}>
              {netRotation >= 0 ? `+${netRotation.toFixed(1)}°` : `${netRotation.toFixed(1)}°`}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400">Optical Sign &amp; Tollens’</div>
            <div className="text-sm font-bold text-white mt-1">
              {netRotation >= 0 ? 'Dextrorotatory (+)' : 'Laevorotatory (−) Inverted!'}
            </div>
            <div className="text-[11px] text-cyan-300">
              {percentHydrolysed === 0 ? 'Non-reducing (0%)' : 'Now Reducing (free Glc/Fru)'}
            </div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 2 — Why Sucrose Hydrolysis Is Called Inversion of Cane Sugar"
        principle="Compare molar optical contribution of dextrorotatory D-(+)-glucose and strongly laevorotatory D-(−)-fructose."
        problem="Sucrose has specific rotation +66.5°. After complete hydrolysis, equimolar D-(+)-glucose (+52.5°) and D-(−)-fructose (−92.4°) form. Find the net specific rotation of invert sugar."
        steps={[
          {
            label: '1. Equal Mass Contribution',
            content: String.raw`\text{Both hexoses share identical molar mass } (180\text{ g mol}^{-1}),\text{ so their equal-mass mean rotation is:}`,
          },
          {
            label: '2. Average Net Rotation',
            content: String.raw`[\alpha]_{\text{mix}} = \frac{+52.5^\circ + (-92.4^\circ)}{2} = \frac{-39.9^\circ}{2} = -19.95^\circ \approx -20^\circ.`,
          },
        ]}
        answer="−20° (inversion from +66.5° dextrorotatory to −20° laevorotatory)"
        insight="Even though fructose is a ketone, its alkaline enediol isomerisation makes invert sugar + Tollens’ strongly positive!"
      />
    </div>
  );
};
