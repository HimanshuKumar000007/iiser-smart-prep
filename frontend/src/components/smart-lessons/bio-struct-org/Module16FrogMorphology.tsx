import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ScientificName,
} from './FloralFormulaRenderer';
import { FROG_EXTERNAL_HOTSPOTS, FrogExternalSvg } from './diagrams/FrogAnatomyDiagrams';

export const Module16FrogMorphology: React.FC = () => {
  const [showMaleTraits, setShowMaleTraits] = useState<boolean>(true);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. <ScientificName genus="Rana" species="tigrina" /> — Amphibian Adaptations, Skin &amp; Sexual Dimorphism
        </h3>
        <p>
          India’s common green bullfrog is traditionally taught in NCERT as <ScientificName genus="Rana" species="tigrina" /> (classified currently in zoology as <ScientificName genus="Hoplobatrachus" species="tigerinus" />). As <strong>poikilotherms (cold-blooded)</strong>, frogs cannot hold constant internal temperature and shelter in deep burrows during extreme summer (<strong>aestivation / summer sleep</strong>) and extreme winter (<strong>hibernation / winter sleep</strong>). Their olive-green dorsally spotted and pale-yellow ventrally camouflaged skin (<strong>mimicry</strong>) stays smooth, moist, and slippery via <strong>mucus glands</strong>—acting as a vital cutaneous respiratory organ.
        </p>
        <p className="text-sm text-slate-300">
          The body divides strictly into <strong>Head and Trunk</strong> (adult frogs lack a distinct neck and tail!). Notice the locomotion asymmetry: shorter anterior <strong>forelimbs end in 4 digits</strong>, whereas muscular longer <strong>hindlimbs end in 5 webbed digits</strong> specialised for both leaping on land and swimming underwater.
        </p>
      </section>

      {/* Interactive Lab 16 */}
      <section className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-[#0B1722] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
              Interactive Laboratory • 16
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Frog External Anatomy &amp; Sexual Dimorphism Explorer
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setShowMaleTraits((m) => !m)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border ${
              showMaleTraits ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-cyan-500 text-black font-bold border-cyan-300'
            }`}
          >
            {showMaleTraits ? 'Showing: Male Frog (Vocal Sacs + Nuptial Pad)' : 'Showing: Female Frog (Absent Vocal Sacs/Pad)'}
          </button>
        </div>

        <InteractiveAnatomyDiagram
          title={`External Morphology of ${showMaleTraits ? 'Male' : 'Female'} Rana tigrina`}
          hotspots={FROG_EXTERNAL_HOTSPOTS}
          renderSvg={(sel, _show, onSel) => (
            <FrogExternalSvg selectedId={sel} onSelect={onSel} showMaleTraits={showMaleTraits} />
          )}
        />
      </section>

      <BiologicalComparisonTable
        title="Male vs Female Frog External & Limbs Comparison"
        headers={['Trait', 'Male Rana tigrina', 'Female Rana tigrina']}
        rows={[
          ['Vocal Sacs', 'Present (paired sound-amplifying throat sacs for croaking)', 'Absent'],
          ['Copulatory (Nuptial) Pad', 'Present on first digit (thumb) of each forelimb during breeding', 'Absent'],
          ['Forelimbs vs Hindlimbs', '4 digits anteriorly / 5 webbed digits posteriorly', '4 digits anteriorly / 5 webbed digits posteriorly'],
          ['External Ear & Eyes', 'Tympanum membrane behind eyes; nictitating membrane protects eyes underwater', 'Identical'],
        ]}
      />

      <ConceptualTrapCard>
        <strong>Do Not Mix Digit Counts or Water Drinking:</strong> Adult frogs possess <strong>4 digits</strong> on forelimbs and <strong>5 webbed digits</strong> on hindlimbs; they NEVER drink water through the mouth—instead absorbing water continuously through permeable moist skin!
      </ConceptualTrapCard>
    </div>
  );
};
