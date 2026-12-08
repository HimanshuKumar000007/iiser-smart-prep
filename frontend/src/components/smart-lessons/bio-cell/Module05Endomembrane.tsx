import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  BiologicalProcessStepper,
  ConceptualTrapCard,
  ProcessStage,
} from './bioComponents';

const SECRETORY_STAGES: ProcessStage[] = [
  {
    id: 'sec1',
    stageName: 'Rough ER Translation & Folding',
    structure: '80S Ribosomes docked on Rough ER Membrane',
    cellularProcess: 'Polypeptide enters ER lumen & folds (note: cytosolic proteins translate on free ribosomes!)',
    ploidy: '2n',
    explanation: 'RER is continuous with the outer nuclear envelope and synthesises most secreted, ER/Golgi/lysosomal, and integral membrane proteins.',
  },
  {
    id: 'sec2',
    stageName: 'ER-to-Golgi Transport Vesicle',
    structure: 'COP-Coated Vesicle → Golgi cis (Forming) Face',
    cellularProcess: 'Vesicle buds from ER and fuses with convex cis face',
    ploidy: '2n',
    explanation: 'The convex cis face acts as the receiving side aligned near the ER.',
  },
  {
    id: 'sec3',
    stageName: 'Golgi Cisternae Modification & Sorting',
    structure: 'Cis → Medial → Trans (Maturing) Face Stacks',
    cellularProcess: 'Glycosylation (glycoproteins/glycolipids) & sorting tags',
    ploidy: '2n',
    explanation: 'Products migrate across Golgi cisternae toward the concave trans dispatching face.',
  },
  {
    id: 'sec4',
    stageName: 'Targeted Delivery: Exocytosis OR Lysosome',
    structure: 'Secretory Vesicle → Plasma Membrane OR Acidic Lysosome',
    cellularProcess: 'Exocytic release OR regulated lysosomal intracellular recycling/autophagy',
    ploidy: '2n',
    explanation: 'Lysosomes maintain acidic pH via H⁺ pumps to activate hydrolytic lipases, proteases, and carbohydrases safely inside one membrane.',
  },
];

export const Module05Endomembrane: React.FC = () => {
  const [erFocus, setErFocus] = useState<'rer' | 'ser'>('rer');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Coordinated Endomembrane System (ER, Golgi, Lysosomes &amp; Vacuoles)
        </h3>
        <p>
          Because their functions are physically and biochemically coordinated through vesicular traffic, NCERT groups four membrane systems as the <strong>Endomembrane System</strong>: <strong>Endoplasmic Reticulum (ER)</strong>, <strong>Golgi apparatus</strong>, <strong>Lysosomes</strong>, and <strong>Vacuoles</strong>. Conversely, <strong>mitochondria, chloroplasts, and peroxisomes</strong> are NOT part of this conventional endomembrane group!
        </p>
        <p className="text-sm text-slate-300">
          Vacuoles bounded by the single selectively permeable <strong>tonoplast</strong> occupy up to 90% of mature plant cell volume for osmotic turgor and sap storage; protists use osmoregulatory <strong>contractile vacuoles</strong> (e.g., <em>Amoeba</em>) or engulfing <strong>food vacuoles</strong>.
        </p>
      </section>

      <BiologicalComparisonTable
        title="Rough ER vs Smooth ER Comparison"
        headers={['Property', 'Rough Endoplasmic Reticulum (RER)', 'Smooth Endoplasmic Reticulum (SER)']}
        rows={[
          ['Surface Ribosomes', '80S ribosomes attached on cytosolic face', 'Absent (smooth tubular network)'],
          ['Characteristic Morphology', 'Flattened stacked cisternae continuous with outer nuclear membrane', 'Branched tubules'],
          ['Principal Functions', 'Synthesis & folding of secretory, lysosomal & membrane proteins', 'Lipid & steroid-hormone synthesis, drug detoxification, Ca²⁺ storage'],
        ]}
      />

      {/* Interactive Lab 05 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
              Interactive Laboratory • 05
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Endomembrane and Protein Trafficking Studio
            </h4>
          </div>
          <div className="flex gap-1.5 text-xs font-mono">
            <button type="button" onClick={() => setErFocus('rer')} className={`px-3 py-1 rounded-lg cursor-pointer border ${erFocus === 'rer' ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10'}`}>
              RER vs Cytosolic Free
            </button>
            <button type="button" onClick={() => setErFocus('ser')} className={`px-3 py-1 rounded-lg cursor-pointer border ${erFocus === 'ser' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'}`}>
              SER &amp; Lysosomes
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-3.5 text-xs sm:text-sm text-slate-200">
          {erFocus === 'rer'
            ? 'Secretory and membrane proteins enter the RER → Golgi → vesicle pathway, whereas cytosolic, mitochondrial, and nuclear proteins synthesise on FREE cytoplasmic ribosomes and bypass the Golgi completely!'
            : 'SER builds phospholipids/steroid hormones and sequesters Ca²⁺; Lysosomes act as regulated acidic recycling & autophagy chambers degrading worn-out organelles or engulfed microbes.'}
        </div>

        <BiologicalProcessStepper
          title="Secretory Protein Pathway (RER → Golgi cis → Golgi trans → Plasma Membrane)"
          stages={SECRETORY_STAGES}
        />
      </section>

      <ConceptualTrapCard>
        <strong>Four Endomembrane Traps:</strong> (1) Ribosomes attached to RER are themselves non-membranous; (2) Not ALL cellular proteins enter RER/Golgi; (3) Mitochondria, chloroplasts &amp; peroxisomes are excluded from the conventional NCERT endomembrane system; (4) Tonoplast is specifically the vacuolar membrane!
      </ConceptualTrapCard>
    </div>
  );
};
