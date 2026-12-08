import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';

interface GlucoseProbe {
  id: string;
  reagent: string;
  observation: string;
  inference: string;
  supportsOpenOrRing: 'Open-Chain Proof' | 'Cyclic Pyranose Proof';
}

const GLUCOSE_PROBES: GlucoseProbe[] = [
  {
    id: 'hi_redp',
    reagent: 'HI + Red P, prolonged Δ',
    observation: 'Produces n-hexane cleanly',
    inference: 'All 6 carbons in glucose are linked in an unbranched straight chain!',
    supportsOpenOrRing: 'Open-Chain Proof',
  },
  {
    id: 'hcn_nh2oh',
    reagent: 'NH₂OH (Oxime) & HCN (Cyanohydrin)',
    observation: 'Forms glucose oxime and glucose cyanohydrin',
    inference: 'Confirms presence of ONE free carbonyl (>C=O) group.',
    supportsOpenOrRing: 'Open-Chain Proof',
  },
  {
    id: 'br2_h2o',
    reagent: 'Br₂ water (mild oxidant)',
    observation: 'Yields Gluconic acid (C₆ monocarboxylic acid)',
    inference: 'Proves the carbonyl group is specifically an ALDEHYDE (–CHO) at C-1!',
    supportsOpenOrRing: 'Open-Chain Proof',
  },
  {
    id: 'ac2o',
    reagent: 'Acetic anhydride ((CH₃CO)₂O)',
    observation: 'Forms Glucose pentaacetate',
    inference: 'Confirms 5 –OH groups attached to 5 different carbon atoms (glucose is stable).',
    supportsOpenOrRing: 'Open-Chain Proof',
  },
  {
    id: 'conc_hno3',
    reagent: 'Conc. HNO₃ oxidation',
    observation: 'Yields Saccharic acid (dicarboxylic acid) — also from gluconic acid',
    inference: 'Proves a terminal primary alcohol (–CH₂OH) sits at C-6!',
    supportsOpenOrRing: 'Open-Chain Proof',
  },
  {
    id: 'cyclic_fail',
    reagent: 'Schiff’s reagent / NaHSO₃ / Pentaacetate + NH₂OH',
    observation: 'NO Schiff colour, NO bisulfite adduct, pentaacetate does NOT form oxime!',
    inference: 'C-1 –CHO is locked intramolecularly with C-5 –OH into a 6-membered PYRANOSE hemiacetal ring!',
    supportsOpenOrRing: 'Cyclic Pyranose Proof',
  },
];

export const Module02GlucoseStructure: React.FC = () => {
  const [probeId, setProbeId] = useState<string>('cyclic_fail');
  const [anomerFractionAlpha, setAnomerFractionAlpha] = useState<number>(36);

  const probe = GLUCOSE_PROBES.find((p) => p.id === probeId) || GLUCOSE_PROBES[0];
  // Equilibrium mixture: ~36% alpha (+112°) and ~64% beta (+19°) => +52.5°
  const specificRotation = (anomerFractionAlpha / 100) * 112 + ((100 - anomerFractionAlpha) / 100) * 19;

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Chemical Elucidation of <InlineMath math={String.raw`\text{D-(+)-Glucose}`} /> &amp; D/L Notation
        </h3>
        <p>
          Note carefully: <strong>‘D’</strong> denotes relative configuration matching <InlineMath math={String.raw`\text{D-(+)-glyceraldehyde}`} /> (the bottom-most asymmetric <InlineMath math={String.raw`\text{C-5}`} /> <InlineMath math={String.raw`\text{–OH}`} /> sits on the <strong>right</strong> in Fischer projection), whereas <strong>‘(+)’</strong> denotes physical dextrorotation (<InlineMath math={String.raw`+52.5^\circ`} />). Thus{' '}
          <InlineMath math={String.raw`\text{D-(–)-fructose}`} /> is D-family yet laevorotatory!
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Cyclic Hemiacetal Pyranose Ring, Anomers &amp; Mutarotation
        </h3>
        <p>
          Because glucose fails Schiff’s test, resists <InlineMath math={String.raw`\text{NaHSO}_3`} />, and its pentaacetate fails to react with{' '}
          <InlineMath math={String.raw`\text{NH}_2\text{OH}`} />, the <InlineMath math={String.raw`\text{C-1}`} /> aldehyde cyclises with the{' '}
          <InlineMath math={String.raw`\text{C-5 –OH}`} /> to form two diastereomeric cyclic hemiacetals differing ONLY in configuration at <InlineMath math={String.raw`\text{C-1}`} /> (<strong>anomeric carbon</strong>):{' '}
          <strong><InlineMath math={String.raw`\alpha`} />-D-(+)-glucose</strong> (<InlineMath math={String.raw`[\alpha] = +112^\circ`} />, m.p. <InlineMath math={String.raw`419\text{ K}`} />) and{' '}
          <strong><InlineMath math={String.raw`\beta`} />-D-(+)-glucose</strong> (<InlineMath math={String.raw`[\alpha] = +19^\circ`} />, m.p. <InlineMath math={String.raw`423\text{ K}`} />).
        </p>
        <div className="rounded-xl border border-cyan-500/20 bg-[#0A1022] p-3">
          <BlockMath math={String.raw`\alpha\text{-D-(+)-Glucopyranose}\ (+112^\circ,\,36\%) \rightleftharpoons \text{Open-Chain}\ (0.02\%) \rightleftharpoons \beta\text{-D-(+)-Glucopyranose}\ (+19^\circ,\,64\%)\ \Longrightarrow [\alpha]_{\text{eq}} = +52.5^\circ`} />
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 02
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Glucose Structural Proof &amp; Mutarotation Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {GLUCOSE_PROBES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setProbeId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                probeId === p.id
                  ? 'bg-cyan-500 text-black font-bold border-cyan-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {p.reagent.split(' (')[0]}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2 text-sm">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-mono">
            <span className="text-amber-300">{probe.reagent}</span>
            <span className="text-emerald-300">{probe.supportsOpenOrRing}</span>
          </div>
          <div className="text-white font-semibold">Observation: {probe.observation}</div>
          <p className="text-xs text-slate-300">Inference: {probe.inference}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-300">
              Anomer Mix: <strong className="text-amber-300">{anomerFractionAlpha}% α</strong> /{' '}
              <strong className="text-cyan-300">{100 - anomerFractionAlpha}% β</strong>
            </span>
            <span className="text-emerald-300 font-bold">
              Net [α]D = +{specificRotation.toFixed(1)}° {anomerFractionAlpha === 36 ? '(Equilibrium!)' : ''}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={anomerFractionAlpha}
            onChange={(e) => setAnomerFractionAlpha(parseInt(e.target.value, 10))}
            className="w-full accent-amber-400"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400">
            <button type="button" onClick={() => setAnomerFractionAlpha(0)} className="underline cursor-pointer">Pure β (+19°)</button>
            <button type="button" onClick={() => setAnomerFractionAlpha(36)} className="underline text-emerald-300 cursor-pointer">Equilibrium (36% α / 64% β → +52.5°)</button>
            <button type="button" onClick={() => setAnomerFractionAlpha(100)} className="underline cursor-pointer">Pure α (+112°)</button>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 1 — Distinguishing Anomers vs Epimers & Interpreting Glucose Pentaacetate"
        principle="Anomers differ ONLY at the cyclic hemiacetal/hemiketal carbon (C-1 in aldoses); pentaacetate locks the ring."
        problem="Why does glucose pentaacetate fail to react with NH₂OH even though free D-glucose forms glucose oxime cleanly?"
        steps={[
          {
            label: 'Free D-Glucose in Water',
            content: String.raw`\text{Trace open-chain –CHO }(\approx 0.02\%)\text{ reacts with }\text{NH}_2\text{OH},\text{ pulling ring-chain equilibrium forward until all becomes oxime.}`,
          },
          {
            label: 'Glucose Pentaacetate',
            content: String.raw`\text{Acetylating the C-1 hemiacetal –OH forms an acetal/glycosidic ester incapable of opening back to free –CHO.}`,
          },
        ]}
        answer="C-1 is locked in cyclic pentaacetate with zero free hemiacetal –OH to equilibrate to an open aldehyde."
        insight="α-D-Glucose and β-D-glucose are C-1 ANOMERS (and diastereomers), NOT enantiomers!"
      />
    </div>
  );
};
