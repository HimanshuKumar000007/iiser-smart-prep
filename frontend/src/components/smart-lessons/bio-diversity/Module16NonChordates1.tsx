import React, { useState } from 'react';
import { NON_CHORDATE_PHYLA } from './bioDiversityData';
import {
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ScientificName,
} from './bioComponents';
import {
  HYDRA_HOTSPOTS,
  NonChordateAtlasISvg,
  SYCON_HOTSPOTS,
} from './diagrams/ZoologyDiagrams';

export const Module16NonChordates1: React.FC = () => {
  const [atlasOrg, setAtlasOrg] = useState<'sycon' | 'hydra' | 'planaria' | 'ascaris'>('sycon');
  const firstFive = NON_CHORDATE_PHYLA.slice(0, 5);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod16-sec-01" className="space-y-4 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Porifera, Cnidaria, Ctenophora, Platyhelminthes &amp; Aschelminthes (Nematoda)
        </h3>
        <div className="space-y-3 text-sm text-slate-300">
          {firstFive.map((ph, i) => (
            <div key={ph.id} className="rounded-xl border border-white/10 bg-[#090E20] p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-white text-sm sm:text-base">
                  {i + 1}. Phylum {ph.name}
                </span>
                <span className="text-[11px] font-mono text-cyan-300">
                  {ph.organization} · {ph.symmetry} · {ph.coelom}
                </span>
              </div>
              <p>{ph.diagnostic}</p>
              <div className="text-xs text-emerald-300">
                Examples: <em>{ph.examples}</em>
              </div>
              <div className="text-xs text-amber-300/90">
                Key Caveat / Note: {ph.exception}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Lab 16 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 16
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Non-Chordate Anatomy Atlas I (Porifera to Aschelminthes)
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs font-mono">
            {(
              [
                ['sycon', 'Sycon (Porifera)'],
                ['hydra', 'Hydra (Cnidaria)'],
                ['planaria', 'Planaria (Flatworm)'],
                ['ascaris', 'Ascaris (Roundworm)'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setAtlasOrg(k)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                  atlasOrg === k
                    ? 'bg-amber-500 text-black font-bold border-amber-300'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {atlasOrg === 'sycon' && (
          <InteractiveAnatomyDiagram
            title="Sycon Canal System (Ostia → Spongocoel → Osculum)"
            subtitle="Simplest sponge canal pattern shown; more complex leuconoid foldings occur in other sponges."
            hotspots={SYCON_HOTSPOTS}
            renderSvg={(sel, _show, onSel) => (
              <NonChordateAtlasISvg organism="sycon" selectedId={sel} onSelect={onSel} />
            )}
          />
        )}
        {atlasOrg === 'hydra' && (
          <InteractiveAnatomyDiagram
            title="Hydra Polyp Body & Cnidocyte Tentacles"
            hotspots={HYDRA_HOTSPOTS}
            renderSvg={(sel, _show, onSel) => (
              <NonChordateAtlasISvg organism="hydra" selectedId={sel} onSelect={onSel} />
            )}
          />
        )}
        {(atlasOrg === 'planaria' || atlasOrg === 'ascaris') && (
          <div className="rounded-xl border border-white/10 bg-[#050814] overflow-hidden">
            <NonChordateAtlasISvg organism={atlasOrg} selectedId="" onSelect={() => {}} />
          </div>
        )}
      </section>

      <ConceptualTrapCard>
        <strong>Distinguish Carefully:</strong> (1) Cnidarian <strong>cnidocytes / nematocysts</strong> (stinging) vs Ctenophore <strong>colloblasts</strong> (sticky non-stinging adhesive cells); (2) <ScientificName genus="Taenia" /> (tapeworm) completely lacks a digestive tract despite belonging to Platyhelminthes; (3) Modern classification names Aschelminthes roundworms as <strong>Phylum Nematoda</strong>!
      </ConceptualTrapCard>
    </div>
  );
};
