import React, { useState } from 'react';
import { BiologicalComparisonTable, ConceptualTrapCard } from './FloralFormulaRenderer';

type OrgLevel = 'cell' | 'tissue' | 'organ' | 'system' | 'organism';

const HIERARCHY_LEVELS: Record<
  OrgLevel,
  { step: string; title: string; detail: string; example: string }
> = {
  cell: {
    step: '1. Cell',
    title: 'Fundamental Living Unit',
    detail: 'Basic structural and functional unit exhibiting metabolism; solitary amoebae perform all tasks in one cell, whereas multicellular metazoans divide labour.',
    example: 'Epithelial enterocyte, erythrocyte, skeletal myocyte, neuron',
  },
  tissue: {
    step: '2. Tissue',
    title: 'Coordinated Group of Similar Cells + Intercellular Matrix',
    detail: 'Cells sharing common embryonic origin perform a unified task (Four basic tissues: Epithelial, Connective, Muscular, Neural).',
    example: 'Simple columnar gut epithelium; smooth muscle layer; blood connective tissue',
  },
  organ: {
    step: '3. Organ',
    title: 'Integrated Multi-Tissue Assembly',
    detail: 'Stomach or Heart combines ALL four tissue classes: epithelial lining, connective blood/collagen framework, muscular wall contractions, and autonomic nerves.',
    example: 'Vertebrate Stomach (mucosa epithelium + submucosa connective + muscularis + nerve plexus) & Heart',
  },
  system: {
    step: '4. Organ System',
    title: 'Coordinated Organs Executing Major Homeostasis',
    detail: 'Organs cooperate via physical/chemical pathways: Digestive, Respiratory, Circulatory, Excretory, Nervous, Endocrine, Musculoskeletal, and Reproductive systems.',
    example: 'Digestive tract + liver + pancreas extracting glucose absorbed into Blood Circulatory System',
  },
  organism: {
    step: '5. Organism',
    title: 'Self-Regulating Integrated Living Whole',
    detail: 'All eight organ systems interlock via neural and hormonal feedback to sustain life and reproduction.',
    example: 'Rana tigrina (Indian Bullfrog) adapting to pond and terrestrial life',
  },
};

export const Module15AnimalOrganisation: React.FC = () => {
  const [level, setLevel] = useState<OrgLevel>('organ');
  const current = HIERARCHY_LEVELS[level];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Biological Hierarchy &amp; Supporting Overview of the Four Animal Tissues
        </h3>
        <p>
          Complex multicellular animals (as introduced in Chapter 1 from Platyhelminthes onward) achieve metabolic efficiency through <strong>division of labour</strong> across four core tissue families that assemble into organs and organ systems:
        </p>
        <BiologicalComparisonTable
          title="Four Fundamental Animal Tissues (Essential Supporting Knowledge)"
          headers={['Tissue Type', 'Cellular Organisation', 'Primary Function', 'Representative Location']}
          rows={[
            ['Epithelial', 'Compact sheets with minimal intercellular space & free outer surface', 'Protection, absorption, secretion, filtration', 'Skin epidermis, gut mucosa, kidney tubules'],
            ['Connective', 'Widely spaced cells embedded in collagen/fluid matrix (most abundant)', 'Linking, structural support, nutrient transport, insulation', 'Blood (fluid matrix), bone, cartilage, adipose, tendons'],
            ['Muscular', 'Elongated contractile myofibril fibres', 'Body locomotion, heartbeat, visceral peristalsis', 'Skeletal limb muscles, cardiac myocardium, gut smooth wall'],
            ['Neural', 'Excitable neurons + supporting neuroglia', 'Rapid electrochemical sensing, integration & motor response', 'Brain, spinal cord, cranial & peripheral nerves'],
          ]}
        />
      </section>

      {/* Interactive Lab 15 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 15
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Animal Structural Organisation Hierarchy Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {(['cell', 'tissue', 'organ', 'system', 'organism'] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => setLevel(lv)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                level === lv ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {HIERARCHY_LEVELS[lv].step}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2 text-xs sm:text-sm">
          <div className="font-bold text-amber-300 text-base">{current.title}</div>
          <p className="text-slate-200">{current.detail}</p>
          <div className="text-emerald-300 font-mono text-xs">Representative Examples: {current.example}</div>
        </div>
      </section>

      <ConceptualTrapCard>
        <strong>No single organ acts in isolation:</strong> Digestion breaks polymers inside the gut lumen, blood transports absorbed glucose + pulmonary O₂ to mitochondria, kidneys clear urea generated from amino-acid catabolism, and neural/endocrine cues synchronise heart rate and breathing continuously!
      </ConceptualTrapCard>
    </div>
  );
};
