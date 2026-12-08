import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  BiologicalProcessStepper,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ProcessStage,
} from './FloralFormulaRenderer';
import {
  FROG_SYSTEM_HOTSPOTS,
  FrogInternalSystemSvg,
  FrogSystemMode,
} from './diagrams/FrogAnatomyDiagrams';

const SYSTEM_TABS: { id: FrogSystemMode; label: string }[] = [
  { id: 'complete', label: '1. Complete Coelom' },
  { id: 'digestive', label: '2. Digestive' },
  { id: 'respiratory', label: '3. Respiratory' },
  { id: 'circulatory', label: '4. Circulatory' },
  { id: 'excretory', label: '5. Excretory' },
  { id: 'nervous', label: '6. Nervous / Brain' },
  { id: 'endocrine', label: '7. Endocrine' },
  { id: 'male_repro', label: '8. Male Repro' },
  { id: 'female_repro', label: '9. Female Repro' },
  { id: 'metamorphosis', label: '10. Metamorphosis' },
];

const FROG_FLOW_PATHS: Partial<Record<FrogSystemMode, { title: string; stages: ProcessStage[] }>> = {
  digestive: {
    title: 'Alimentary Canal Digestive Flow',
    stages: [
      { id: 'fd1', stageName: 'Capture (Bilobed Sticky Tongue)', structure: 'Buccal Cavity + Maxillary/Vomerine Teeth', cellularProcess: 'Prey swallowed whole', ploidy: '2n', explanation: 'Short gut matches strictly carnivorous insect/worm diet.' },
      { id: 'fd2', stageName: 'Gastric Breakdown', structure: 'Oesophagus → Stomach', cellularProcess: 'HCl & gastric enzymes digest proteins into chyme', ploidy: '2n', explanation: 'Chyme exits pyloric sphincter into U-shaped duodenum.' },
      { id: 'fd3', stageName: 'Intestinal Absorption & Cloaca', structure: 'Duodenum (Bile from Gall Bladder + Pancreatic Juice) → Coiled Ileum → Rectum → Cloaca', cellularProcess: 'Microvilli/villi absorb digested nutrients', ploidy: '2n', explanation: 'Remember: Liver MAKES bile; Gall bladder STORES bile!' },
    ],
  },
  circulatory: {
    title: 'Incomplete Double Circulation & Portal Shunts',
    stages: [
      { id: 'fc1', stageName: 'Atrial Filling', structure: 'Sinus Venosus → Right Atrium (Deoxy) | Pulmonary Vein → Left Atrium (Oxy)', cellularProcess: 'Venous return + pulmonary/cutaneous inflow', ploidy: '2n', explanation: 'Notice sinus venosus is an accessory venous chamber, NOT counted as a 4th heart chamber!' },
      { id: 'fc2', stageName: 'Single Ventricle → Conus Arteriosus', structure: 'Single Muscular Ventricle → Spiral-valved Conus Arteriosus', cellularProcess: 'Mixed blood pumped to both pulmocutaneous & systemic arches', ploidy: '2n', explanation: 'Nucleated oval biconvex RBCs carry haemoglobin throughout.' },
    ],
  },
  excretory: {
    title: 'Ureotelic Renal Pathway',
    stages: [
      { id: 'fe1', stageName: 'Renal Ultrafiltration', structure: 'Paired Kidneys (Nephrons)', cellularProcess: 'Blood filtered to urea (ureotelic)', ploidy: '2n', explanation: 'Adult frogs excrete urea rather than toxic ammonia (typical of many aquatic larvae).' },
      { id: 'fe2', stageName: 'Ureters → Cloaca ↔ Ventral Bladder', structure: 'Ureters enter Cloaca directly; Bilobed Bladder stores backwards from Cloaca', cellularProcess: 'Temporary storage then cloacal expulsion', ploidy: '2n', explanation: 'Crucial check: ureters open into the CLOACA, NOT straight into the urinary bladder!' },
    ],
  },
};

export const Module17FrogAnatomy: React.FC = () => {
  const [sysMode, setSysMode] = useState<FrogSystemMode>('circulatory');
  const hotspots = FROG_SYSTEM_HOTSPOTS[sysMode] || FROG_SYSTEM_HOTSPOTS.complete;
  const activeFlow = FROG_FLOW_PATHS[sysMode];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Flagship Lab 17 (Loads only the active selected organ-system section for optimal performance!) */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Flagship Interactive Laboratory • 17
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Frog Internal Anatomy Studio (10 Organ-System Views)
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {SYSTEM_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSysMode(tab.id)}
              className={`px-2.5 py-1.5 rounded-xl cursor-pointer border transition-all ${
                sysMode === tab.id
                  ? 'bg-amber-500 text-black font-bold border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <InteractiveAnatomyDiagram
          title={`Frog Internal System: ${SYSTEM_TABS.find((t) => t.id === sysMode)?.label}`}
          hotspots={hotspots}
          renderSvg={(sel, _show, onSel) => (
            <FrogInternalSystemSvg mode={sysMode} selectedId={sel} onSelect={onSel} />
          )}
        />

        {activeFlow && <BiologicalProcessStepper title={activeFlow.title} stages={activeFlow.stages} />}
      </section>

      <BiologicalComparisonTable
        title="Frog Respiratory Modes Across Habitats & Life Stages"
        headers={['Respiratory Mode', 'Organ / Surface', 'When Predominantly Active']}
        rows={[
          ['Cutaneous', 'Smooth vascular moist skin', 'In water AND exclusively during summer aestivation & winter hibernation!'],
          ['Buccopharyngeal', 'Moist vascular roof of mouth cavity', 'On land between lung inhalations'],
          ['Pulmonary', 'Paired thin pink sac lungs (buccal positive-pressure pump; no diaphragm!)', 'Active terrestrial hopping/metabolism'],
          ['Branchial (Larval)', 'External → internal gills', 'Aquatic tadpole larval stage'],
        ]}
      />

      <BiologicalComparisonTable
        title="Tadpole Larva vs Adult Frog Comparison"
        headers={['Trait', 'Tadpole Stage', 'Adult Rana tigrina']}
        rows={[
          ['Body Plan & Tail', 'Fish-like tail-bearing aquatic larva', 'Tailless terrestrial/amphibious tetrapod'],
          ['Respiration', 'Mainly gills during aquatic larval phase', 'Cutaneous + buccopharyngeal + lungs'],
          ['Nitrogenous Waste', 'Typically ammonotelic in water', 'Ureotelic (excretes urea)'],
          ['Feeding', 'Species-dependent larval diet (many feed on algae/detritus)', 'Strictly carnivorous adult (short gut)'],
        ]}
      />

      <ConceptualTrapCard>
        <strong>Six High-Yield Frog Anatomy Traps:</strong> (1) Adult frog heart has <strong>3 principal chambers</strong> (2 atria + 1 ventricle; sinus venosus &amp; conus arteriosus are accessory structures)—resulting in <strong>incomplete double circulation</strong>; (2) Frog RBCs are <strong>nucleated</strong> unlike enucleated mature mammalian RBCs; (3) Liver synthesises bile, gall bladder merely stores it; (4) Ureters empty into the <strong>cloaca</strong>, NOT straight into the urinary bladder; (5) Male ureters act as <strong>urinogenital ducts</strong> receiving vasa efferentia via Bidder’s canal inside kidneys; (6) Female <strong>ovaries have NO direct ductal link to oviducts</strong>—ova drop into the coelom before ciliated oviducal funnels sweep them in for external fertilisation during amplexus!
      </ConceptualTrapCard>
    </div>
  );
};
