import React, { useState } from 'react';
import { VERTEBRATE_CLASSES } from './bioDiversityData';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ScientificName,
} from './bioComponents';
import { CHORDATE_HOTSPOTS, ChordatePlanSvg } from './diagrams/ZoologyDiagrams';

export const Module18Chordates: React.FC = () => {
  const [selectedClassId, setSelectedClassId] = useState<string>('reptilia');
  const activeClass =
    VERTEBRATE_CLASSES.find((v) => v.id === selectedClassId) || VERTEBRATE_CLASSES[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Compact in-module quick jump */}
      <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
        <a href="#chordate-hallmarks" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-cyan-300 hover:bg-white/10">1. Hallmarks &amp; Protochordates</a>
        <a href="#vertebrate-fishes" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-amber-300 hover:bg-white/10">2. Agnatha &amp; Fishes</a>
        <a href="#tetrapoda-classes" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-emerald-300 hover:bg-white/10">3. Tetrapoda &amp; Atlas</a>
      </div>

      {/* 27.1 & 27.2 */}
      <section id="chordate-hallmarks" className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Four Chordate Hallmarks, Protochordates &amp; Vertebrata Subphyla
        </h3>
        <p>
          Chordates possess (at least during embryonic/larval stages) four signature characters: (1) a dorsal supporting <strong>notochord</strong>, (2) a single <strong>dorsal hollow nerve cord</strong>, (3) paired <strong>pharyngeal gill slits</strong>, and (4) a <strong>post-anal tail</strong> (plus a ventral heart and mucoprotein-secreting <strong>endostyle</strong> homologous to the vertebrate thyroid gland!).
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="rounded-xl border border-white/10 bg-[#090E20] p-3.5 space-y-1">
            <div className="font-bold text-cyan-300">Subphylum Urochordata (Tunicata)</div>
            <p className="text-slate-300">
              Marine tunicates; notochord occurs <strong>only in the larval tail</strong> and degenerates on metamorphosis. Examples: <ScientificName genus="Ascidia" />, <ScientificName genus="Salpa" />, <ScientificName genus="Doliolum" />.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#090E20] p-3.5 space-y-1">
            <div className="font-bold text-emerald-300">Subphylum Cephalochordata</div>
            <p className="text-slate-300">
              Notochord extends persistently from <strong>head to tail throughout entire life</strong>! Example: <ScientificName genus="Branchiostoma" /> (Amphioxus / Lancelet).
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#090E20] p-3.5 space-y-1">
            <div className="font-bold text-amber-300">Subphylum Vertebrata (Craniata)</div>
            <p className="text-slate-300">
              Embryonic notochord is modified into cartilaginous or bony vertebral elements around the spinal cord (all vertebrates are chordates, but not all chordates are vertebrates!).
            </p>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Chordates vs Non-Chordates Summary"
        headers={['Character', 'Chordates', 'Non-Chordates']}
        rows={[
          ['Notochord', 'Present (embryonic, larval, or lifelong)', 'Absent'],
          ['Central Nervous System', 'Dorsal, hollow, single tubular', 'Absent in sponges; nerve net in cnidarians; ventral, solid, double in annelids & arthropods'],
          ['Pharyngeal Gill Slits', 'Perforated pharynx at least in development', 'Absent (except hemichordates as non-chordate slits)'],
          ['Heart Position', 'Ventral heart (when present)', 'Dorsal (if present)'],
          ['Post-anal Tail', 'Present', 'Absent'],
        ]}
      />

      {/* 27.3–27.5 Fishes */}
      <section id="vertebrate-fishes" className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Jawless Cyclostomes vs Cartilaginous (Chondrichthyes) &amp; Bony Fishes (Osteichthyes)
        </h3>
        <BiologicalComparisonTable
          title="Chondrichthyes vs Osteichthyes Comparison"
          headers={['Feature', 'Chondrichthyes (Scoliodon, Pristis, Trygon)', 'Osteichthyes (Labeo, Catla, Hippocampus)']}
          rows={[
            ['Endoskeleton', 'Cartilaginous', 'Bony'],
            ['Mouth & Scales', 'Ventral mouth; tough Placoid scales (backward teeth)', 'Terminal mouth mostly; Cycloid or Ctenoid scales'],
            ['Operculum & Swim Bladder', 'No operculum over gill slits; NO air/swim bladder (must keep swimming!)', '4 pairs of gills covered by OPERCULUM; swim bladder present in many'],
            ['Fertilisation & Reproduction', 'Internal fertilisation via male pelvic claspers; many viviparous', 'Mostly external fertilisation & oviparous (with exceptions)'],
          ]}
        />
      </section>

      {/* Interactive Lab 18 & Tetrapoda */}
      <section id="tetrapoda-classes" className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 18
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Chordate Body Plan &amp; Vertebrate Classification Atlas
          </h4>
        </div>

        <InteractiveAnatomyDiagram
          title="Generalised Chordate Diagnostic Architecture"
          hotspots={CHORDATE_HOTSPOTS}
          renderSvg={(sel, _show, onSel) => (
            <ChordatePlanSvg selectedId={sel} onSelect={onSel} />
          )}
        />

        <div className="space-y-3 pt-2">
          <div className="text-xs font-mono text-cyan-300">Select Any Vertebrate Class to Inspect Heart, Skin, Respiration &amp; Exceptions:</div>
          <div className="flex flex-wrap gap-1.5 text-xs font-mono">
            {VERTEBRATE_CLASSES.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedClassId(v.id)}
                className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                  selectedClassId === v.id
                    ? 'bg-amber-500 text-black font-bold border-amber-300'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {v.name.split(' (')[0]}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2 text-xs sm:text-sm">
            <div className="flex flex-wrap justify-between gap-2">
              <span className="font-bold text-amber-300 text-base">{activeClass.name}</span>
              <span className="font-mono text-cyan-300">
                Heart: {activeClass.heart} · {activeClass.thermoregulation}
              </span>
            </div>
            <div><strong>Skeleton / Integument:</strong> {activeClass.skeletonOrSkin}</div>
            <div><strong>Respiration:</strong> {activeClass.respiration}</div>
            <div><strong>Reproduction:</strong> {activeClass.reproduction}</div>
            <div className="text-emerald-300">Representative Examples: <em>{activeClass.examples}</em></div>
            <div className="text-rose-300 text-xs">Exam Highlight / Exception: {activeClass.trapNote}</div>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Master Vertebrate Classes Comparison (Standard NCERT Framework)"
        headers={['Class', 'Heart Chambers', 'Thermoregulation', 'Key Diagnostic Character', 'Representative Genera']}
        rows={VERTEBRATE_CLASSES.map((v) => [
          v.name,
          v.heart,
          v.thermoregulation,
          v.skeletonOrSkin,
          v.examples,
        ])}
        enablePairCompare
      />

      <ConceptualTrapCard>
        <strong>Classic Vertebrate Exceptions Never to Miss:</strong> (1) Crocodilians (<ScientificName genus="Crocodilus" />, <ScientificName genus="Alligator" />) possess a <strong>four-chambered heart</strong> despite belonging to Reptilia; (2) <ScientificName genus="Ichthyophis" /> is a limbless amphibian; (3) Flightless ostriches (<ScientificName genus="Struthio" />) &amp; penguins (<ScientificName genus="Aptenodytes" />) remain true birds; (4) Platypus (<ScientificName genus="Ornithorhynchus" />) is an <strong>oviparous (egg-laying) mammal</strong>, while <ScientificName genus="Balaenoptera" /> (blue whale) &amp; <ScientificName genus="Delphinus" /> (dolphin) are aquatic mammals!
      </ConceptualTrapCard>
    </div>
  );
};
