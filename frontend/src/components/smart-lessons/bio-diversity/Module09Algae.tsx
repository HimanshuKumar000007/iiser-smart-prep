import React, { useState } from 'react';
import { ALGAL_CLASSES_TABLE } from './bioDiversityData';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ScientificName,
} from './bioComponents';
import { BROWN_ALGA_HOTSPOTS, BrownAlgaSvg } from './diagrams/BotanyDiagrams';

type GameteMode = 'isogamy' | 'anisogamy' | 'oogamy';

export const Module09Algae: React.FC = () => {
  const [gameteMode, setGameteMode] = useState<GameteMode>('oogamy');

  const gameteDescriptions: Record<GameteMode, { title: string; detail: string; examples: string }> = {
    isogamy: {
      title: 'Isogamy (Similar Gametes)',
      detail: 'Fusion of two morphologically similar gametes—either both flagellated (motile) or both non-flagellated (non-motile).',
      examples: 'Ulothrix (flagellated), Spirogyra (non-flagellated)',
    },
    anisogamy: {
      title: 'Anisogamy (Dissimilar Size)',
      detail: 'Fusion of two gametes dissimilar in size (smaller more active, larger slower).',
      examples: 'Eudorina, certain species of Chlamydomonas',
    },
    oogamy: {
      title: 'Oogamy (Large Non-Motile Egg + Small Motile/Non-Motile Sperm)',
      detail: 'Fusion between one large static female egg and a smaller male gamete.',
      examples: 'Volvox, Fucus (flagellated male), Polysiphonia (non-motile red algal gametes!)',
    },
  };

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod09-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Thalloid Form, Aquatic Ecology &amp; Three Major Algal Classes
        </h3>
        <p>
          Algae are simple chlorophyll-bearing autotrophic thallophytes spanning microscopic unicells (<ScientificName genus="Chlamydomonas" />), colonial spheres (<ScientificName genus="Volvox" />), unbranched filaments (<ScientificName genus="Ulothrix" />, <ScientificName genus="Spirogyra" />), and massive marine kelps reaching 100 metres. Over half of global photosynthetic <span className="font-mono text-cyan-300">CO₂</span> fixation is performed by marine algae!
        </p>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-300">
          <li><strong>Chlorophyceae (Green Algae):</strong> Grass-green from Chl <em>a, b</em>; store <strong>starch</strong> in pyrenoids (<ScientificName genus="Volvox" />, <ScientificName genus="Spirogyra" />, <ScientificName genus="Chara" />).</li>
          <li><strong>Phaeophyceae (Brown Algae):</strong> Shade ranges olive-green to dark brown depending on <strong>fucoxanthin</strong>; body differentiated into holdfast, stipe, frond (<ScientificName genus="Laminaria" />, <ScientificName genus="Fucus" />, <ScientificName genus="Sargassum" />).</li>
          <li><strong>Rhodophyceae (Red Algae):</strong> Red pigment <strong>r-phycoerythrin</strong> lets them thrive in deep oceans; store <strong>floridean starch</strong>; <strong>ZERO flagellated motile stages</strong> (<ScientificName genus="Polysiphonia" />, <ScientificName genus="Gelidium" />, <ScientificName genus="Gracilaria" />).</li>
          <li><strong>Economic Uses:</strong> <strong>Agar</strong> (from <ScientificName genus="Gelidium" /> &amp; <ScientificName genus="Gracilaria" /> for microbial plates/ice cream), <strong>Algin</strong> (brown algae) and <strong>Carrageenan</strong> (red algae) hydrocolloids; protein-rich <ScientificName genus="Chlorella" /> food supplement; edible <ScientificName genus="Porphyra" />, <ScientificName genus="Laminaria" />, <ScientificName genus="Sargassum" />.</li>
        </ul>
      </section>

      <BiologicalComparisonTable
        title={ALGAL_CLASSES_TABLE.title}
        headers={ALGAL_CLASSES_TABLE.headers}
        rows={ALGAL_CLASSES_TABLE.rows}
      />

      {/* Interactive Lab 09 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 09
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Algal Morphology &amp; Sexual Gamete Strategy Studio
          </h4>
        </div>

        <InteractiveAnatomyDiagram
          title="Brown Alga (Laminaria-type) Thallus Anatomy"
          hotspots={BROWN_ALGA_HOTSPOTS}
          renderSvg={(sel, _show, onSel) => (
            <BrownAlgaSvg selectedId={sel} onSelect={onSel} />
          )}
        />

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2.5">
          <div className="flex flex-wrap gap-2">
            {(['isogamy', 'anisogamy', 'oogamy'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setGameteMode(m)}
                className={`px-3 py-1 rounded-lg text-xs font-mono capitalize cursor-pointer border ${
                  gameteMode === m
                    ? 'bg-amber-500 text-black font-bold border-amber-300'
                    : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="text-sm font-bold text-white">{gameteDescriptions[gameteMode].title}</div>
          <p className="text-xs text-slate-300">{gameteDescriptions[gameteMode].detail}</p>
          <div className="text-xs text-emerald-300 font-mono">
            Examples: {gameteDescriptions[gameteMode].examples}
          </div>
        </div>
      </section>

      <ConceptualTrapCard>
        <strong>Three Classic Algal Traps:</strong> (1) <strong>Red algae completely lack flagellated motile stages</strong> (neither zoospores nor gametes swim); (2) <em>Spirogyra</em> gametes are non-flagellated yet equal in size (isogamy), NOT oogamy; (3) Floridean starch resembles amylopectin and glycogen chemically, distinct from true green-algal pyrenoid starch!
      </ConceptualTrapCard>
    </div>
  );
};
