import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  BiologicalProcessStepper,
  ConceptualTrapCard,
  ProcessStage,
} from './FloralFormulaRenderer';

const RACEMOSE_TIMELINE: ProcessStage[] = [
  {
    id: 'r1',
    stageName: 'Lower Flowers Open First (Age 1)',
    structure: 'Basal Flower on Unlimited Indeterminate Peduncle',
    cellularProcess: 'Apical meristem stays active',
    ploidy: '2n',
    explanation: 'Oldest flowers mature at the base (or outer periphery in flattened umbels/capitula).',
  },
  {
    id: 'r2',
    stageName: 'Middle Region Buds Open (Age 2)',
    structure: 'Mid-Axis Pedicellate Flowers',
    cellularProcess: 'Continuous acropetal upward progression',
    ploidy: '2n',
    explanation: 'Newer lateral buds open sequentially moving upward toward the growing tip.',
  },
  {
    id: 'r3',
    stageName: 'Youngest Apical Buds at Top (Age 3)',
    structure: 'Apex Continues Elongating',
    cellularProcess: 'Indefinite axis growth',
    ploidy: '2n',
    explanation: 'No terminal flower caps the main axis—defining racemose acropetal succession.',
  },
];

const CYMOSE_TIMELINE: ProcessStage[] = [
  {
    id: 'c1',
    stageName: 'Terminal Flower Opens First (Oldest = Top/Centre)',
    structure: 'Main Axis Terminates in Flower #1',
    cellularProcess: 'Apical growth arrested (definite axis)',
    ploidy: '2n',
    explanation: 'Because the shoot apex converts directly into the FIRST flower, upward extension of that axis stops.',
  },
  {
    id: 'c2',
    stageName: 'Lateral Buds Bloom Sequentially Downward (Age 2–3)',
    structure: 'Basipetal / Centrifugal Side Branches',
    cellularProcess: 'Younger flowers appear below or outward',
    ploidy: '2n',
    explanation: 'Younger lateral flowers develop below the terminal flower (basipetal) or outward (centrifugal).',
  },
];

export const Module04Inflorescence: React.FC = () => {
  const [mode, setMode] = useState<'racemose' | 'cymose'>('racemose');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Floral Axis Terminology, Racemose vs Cymose &amp; Representative Subtypes
        </h3>
        <p>
          An <strong>inflorescence</strong> is the arrangement of flowers on a specialised floral axis called the <strong>peduncle</strong> (each individual flower stalk is a <strong>pedicel</strong>; stalkless flowers are <strong>sessile</strong>; small subtending leaves are <strong>bracts</strong>). Whether the shoot apex differentiates into a flower separates the two primary classes:
        </p>
        <p className="text-sm text-slate-300">
          <em>Supporting Subtypes:</em> Racemose includes <strong>raceme</strong> (mustard/radish, pedicellate), <strong>spike</strong> (sessile), <strong>panicle</strong> (branched), <strong>corymb</strong> (flat-topped via unequal pedicels), <strong>umbel</strong> (pedicels radiate from one point), <strong>spadix</strong> (fleshy axis + spathe, banana/maize cob), and <strong>capitulum/head</strong> (sunflower disc/ray florets). Cymose includes <strong>monochasial</strong> (single lateral branch), <strong>dichasial</strong> (paired opposite branches, jasmine), and <strong>polychasial</strong>. Special forms like <em>cyathium</em> (Euphorbia), <em>hypanthodium</em> (fig), and <em>verticillaster</em> (Ocimum) are distinct specialised cymose condensations.
        </p>
      </section>

      <BiologicalComparisonTable
        title="Racemose vs Cymose Inflorescence"
        headers={['Characteristic', 'Racemose (Indeterminate)', 'Cymose (Determinate)']}
        rows={[
          ['Main Axis Growth', 'Continues growing indefinitely (no terminal flower)', 'Limited; apex terminates directly in a flower'],
          ['Maturation Sequence', 'Acropetal (oldest at base → youngest at apex) / Centripetal in capitula', 'Basipetal (oldest terminal at apex → younger below) / Centrifugal'],
          ['Examples', 'Mustard, Radish, Pea, Sunflower (capitulum)', 'Solanum nigrum, Jasmine, Calotropis, Lily (often solitary/umbellate cyme)'],
        ]}
      />

      {/* Interactive Lab 04 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 04
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Inflorescence Development Studio
            </h4>
          </div>
          <div className="flex gap-1.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setMode('racemose')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                mode === 'racemose' ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Racemose (Acropetal)
            </button>
            <button
              type="button"
              onClick={() => setMode('cymose')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                mode === 'cymose' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Cymose (Basipetal)
            </button>
          </div>
        </div>

        <BiologicalProcessStepper
          title={`Developmental Timeline: ${mode === 'racemose' ? 'Racemose (Oldest at Base)' : 'Cymose (Oldest Terminal Flower)'}`}
          stages={mode === 'racemose' ? RACEMOSE_TIMELINE : CYMOSE_TIMELINE}
        />
      </section>

      <ConceptualTrapCard>
        Never confuse <strong>axis growth direction</strong> with <strong>flower blooming order</strong>: in <em>cymose</em> inflorescences, the terminal flower on top is the <strong>oldest</strong> flower (#1), blooming BEFORE the lateral flowers below it!
      </ConceptualTrapCard>
    </div>
  );
};
