import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  ScientificName,
} from './FloralFormulaRenderer';
import { AestivationSvg, PlacentationSvg } from './diagrams/PlantMorphologyDiagrams';

export const Module05Flower: React.FC = () => {
  const [aest, setAest] = useState<'valvate' | 'twisted' | 'imbricate' | 'vexillary'>('vexillary');
  const [plac, setPlac] = useState<'marginal' | 'axile' | 'parietal' | 'free-central' | 'basal'>('axile');
  const [ovaryPos, setOvaryPos] = useState<'hypogynous' | 'perigynous' | 'epigynous'>('hypogynous');

  const ovaryNotes: Record<typeof ovaryPos, { title: string; ovary: string; note: string; ex: string }> = {
    hypogynous: {
      title: 'Hypogynous Flower (Superior Ovary)',
      ovary: 'SUPERIOR ovary (whorls inserted BELOW ovary base)',
      note: 'Gynoecium occupies highest apex of conical/convex thalamus; calyx, corolla & stamens attach underneath.',
      ex: 'Mustard, China rose, Brinjal (Solanum)',
    },
    perigynous: {
      title: 'Perigynous Flower (Hypanthium Cup)',
      ovary: 'Often called "half-inferior" in NCERT; anatomically ovary sits free inside a cup-shaped hypanthium rim',
      note: 'Sepals, petals & stamens attach along the rim of a floral cup surrounding the ovary without fusing fully to the ovary wall.',
      ex: 'Plum, Rose, Peach',
    },
    epigynous: {
      title: 'Epigynous Flower (Inferior Ovary)',
      ovary: 'INFERIOR ovary (thalamus margin grows upward enclosing & fusing with ovary)',
      note: 'Sepals, petals & stamens emerge cleanly ABOVE the fused ovary apex.',
      ex: 'Guava, Cucumber, Ray florets of Sunflower',
    },
  };

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Quick-jump pills for long module */}
      <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
        <a href="#flower-whorls" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-cyan-300">1. Whorls, Sex &amp; Symmetry</a>
        <a href="#flower-ovary" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-amber-300">2. Ovary Position &amp; Aestivation</a>
        <a href="#flower-stamen-placentation" className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-emerald-300">3. Stamens &amp; Placentation</a>
      </div>

      {/* 14.1–14.4 */}
      <section id="flower-whorls" className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Floral Whorls, Sexuality, Merosity &amp; Symmetry
        </h3>
        <p>
          A flower is a condensed reproductive shoot borne on a <strong>thalamus/receptacle</strong> in four concentric whorls: outer accessory <strong>Calyx</strong> (sepals: <em>gamosepalous</em> fused vs <em>polysepalous</em> free) &amp; <strong>Corolla</strong> (petals: <em>gamopetalous</em> vs <em>polypetalous</em>)—or an undifferentiated <strong>Perianth</strong> of tepals (e.g., lily)—and inner reproductive <strong>Androecium</strong> (stamens) &amp; <strong>Gynoecium</strong> (carpels).
        </p>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-300">
          <li><strong>Sexuality:</strong> Individual flower with both androecium &amp; gynoecium is <strong>bisexual</strong>; having only stamens (staminate) or only carpels (pistillate) is <strong>unisexual</strong>. Separate from plant distribution: <strong>monoecious</strong> plants bear both unisexual flower types on one individual (maize, castor), whereas <strong>dioecious</strong> plants separate sexes onto distinct trees (papaya, date palm).</li>
          <li><strong>Symmetry:</strong> <strong>Actinomorphic</strong> (radial, any median plane halves flower: Mustard, <ScientificName genus="Datura" />, Chilli); <strong>Zygomorphic</strong> (bilateral, single plane: Pea, Gulmohar, Bean, <ScientificName genus="Cassia" />); <strong>Asymmetric</strong> (irregular: <ScientificName genus="Canna" />).</li>
          <li><strong>Merosity:</strong> Floral appendices in multiples of 3 (trimerous), 4 (tetramerous), or 5 (pentamerous) represent typical patterns rather than universal constants across whorls.</li>
        </ul>
      </section>

      {/* Flagship Lab 05 */}
      <section id="flower-ovary" className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Flagship Interactive Laboratory • 05
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Flower Anatomy, Aestivation &amp; Placentation Studio
          </h4>
        </div>

        {/* Ovary Position Selector */}
        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2.5 text-xs sm:text-sm">
          <div className="font-mono text-amber-300 text-xs">1) Position of Floral Whorls Relative to Ovary:</div>
          <div className="flex flex-wrap gap-1.5">
            {(['hypogynous', 'perigynous', 'epigynous'] as const).map((pos) => (
              <button
                key={pos}
                type="button"
                onClick={() => setOvaryPos(pos)}
                className={`px-3 py-1 rounded-lg capitalize font-mono text-xs cursor-pointer border ${
                  ovaryPos === pos ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
          <div className="font-bold text-white">{ovaryNotes[ovaryPos].title}</div>
          <div className="text-cyan-200 font-semibold text-xs">{ovaryNotes[ovaryPos].ovary}</div>
          <p className="text-slate-300 text-xs">{ovaryNotes[ovaryPos].note}</p>
          <div className="text-emerald-300 font-mono text-xs">Examples: {ovaryNotes[ovaryPos].ex}</div>
        </div>

        {/* Side-by-side Aestivation & Placentation Viewers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3">
            <div className="font-mono text-pink-300 text-xs font-bold">2) Aestivation (Floral Bud Petal Overlap):</div>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {(['valvate', 'twisted', 'imbricate', 'vexillary'] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAest(a)}
                  className={`px-2.5 py-1 rounded-lg capitalize font-mono cursor-pointer border ${
                    aest === a ? 'bg-pink-500 text-black font-bold border-pink-300' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
            <AestivationSvg type={aest} />
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3">
            <div className="font-mono text-emerald-300 text-xs font-bold">3) Placentation (Ovary Cross-Section Ovules):</div>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {(['marginal', 'axile', 'parietal', 'free-central', 'basal'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlac(p)}
                  className={`px-2.5 py-1 rounded-lg capitalize font-mono cursor-pointer border ${
                    plac === p ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <PlacentationSvg type={plac} />
          </div>
        </div>
      </section>

      {/* 14.8–14.10 Stamens & Gynoecium */}
      <section id="flower-stamen-placentation" className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Stamen Attachment, Filament Cohesion &amp; Carpel Fusion
        </h3>
        <BiologicalComparisonTable
          title="Androecium & Gynoecium Terminology Summary"
          headers={['Term', 'Biological Meaning', 'Representative Example']}
          rows={[
            ['Epipetalous / Epiphyllous', 'Stamen filaments adhere to Petals (epipetalous) or Perianth tepals (epiphyllous)', 'Brinjal (epipetalous); Lily (epiphyllous)'],
            ['Monadelphous', 'All filaments united into ONE staminal bundle (anthers remain free)', 'China rose (Hibiscus)'],
            ['Diadelphous / Polyadelphous', 'Filaments grouped into TWO bundles (9+1) or >2 bundles', 'Pea (diadelphous); Citrus (polyadelphous)'],
            ['Syngenesious', 'Anthers fused together into a ring while filaments stay free', 'Sunflower (Asteraceae)'],
            ['Didynamous / Tetradynamous', '4 stamens (2 long + 2 short) vs 6 stamens (4 inner long + 2 outer short)', 'Salvia (didynamous); Mustard (tetradynamous)'],
            ['Apocarpous vs Syncarpous', 'Multiple carpels completely FREE vs FUSED into one compound ovary', 'Lotus & Rose (apocarpous); Mustard & Tomato (syncarpous)'],
          ]}
        />
      </section>

      <ConceptualTrapCard>
        <strong>Never Confuse These Six Pairs:</strong> (1) <strong>Aestivation</strong> = bud petal/sepal edge overlap, whereas <strong>Placentation</strong> = ovule arrangement inside the ovary; (2) A flower can be simultaneously bisexual AND zygomorphic (e.g., Pea); (3) False septa (<em>replum</em> in Mustard) turn a unilocular ovary two-chambered while remaining fundamentally <strong>parietal</strong>; (4) Monoecious describes plant flower distribution, NOT a single bisexual flower!
      </ConceptualTrapCard>
    </div>
  );
};
