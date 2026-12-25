import React, { useState } from 'react';
import { BiologicalComparisonTable, ConceptualTrapCard } from './bioComponents';
import { BodyPlanCrossSectionsSvg } from './diagrams/ZoologyDiagrams';

export const Module15AnimalClassification: React.FC = () => {
  const [cavityMode, setCavityMode] = useState<'acoelomate' | 'pseudocoelomate' | 'coelomate'>('coelomate');
  const [symMode, setSymMode] = useState<'asymmetric' | 'radial' | 'biradial' | 'bilateral'>('bilateral');

  const symInfo: Record<typeof symMode, string> = {
    asymmetric: 'Asymmetry (Sponges mostly): No plane passing through centre divides body into two equal halves.',
    radial: 'Radial Symmetry (Cnidarians, adult Echinoderms): Any longitudinal plane passing through central axis cuts identical halves.',
    biradial: 'Biradial Symmetry (Ctenophores e.g. Pleurobrachia): Combines radial body with paired tentacle pockets leaving two planes of symmetry.',
    bilateral: 'Bilateral Symmetry (Platyhelminthes → Chordata): Single sagittal median plane divides body into identical left & right halves (larval echinoderms too!).',
  };

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod15-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Six Core Criteria Organising Animal Phyla
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="rounded-xl border border-white/10 bg-[#090E20] p-3.5 space-y-1">
            <div className="font-bold text-cyan-300">Levels of Organisation</div>
            <p className="text-slate-300">
              <strong>Cellular</strong> (Porifera — loose cell aggregates without true tissues) → <strong>Tissue</strong> (Cnidaria, Ctenophora) → <strong>Organ / Organ-system</strong> (Platyhelminthes onward).
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#090E20] p-3.5 space-y-1">
            <div className="font-bold text-amber-300">Germ Layers</div>
            <p className="text-slate-300">
              <strong>Diploblastic</strong> (ectoderm + endoderm separated by acellular <em>mesoglea</em>: Cnidaria, Ctenophora) vs <strong>Triploblastic</strong> (adds middle <em>mesoderm</em>: Platyhelminthes → Chordata). Sponges lack conventional true germ layers!
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#090E20] p-3.5 space-y-1">
            <div className="font-bold text-emerald-300">Segmentation &amp; Tagmatisation</div>
            <p className="text-slate-300">
              <strong>Metamerism</strong> repeats internal &amp; external segments serially (earthworm <em>Annelida</em>); arthropods specialise fused regions into functional tagmata (head, thorax, abdomen).
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#090E20] p-3.5 space-y-1">
            <div className="font-bold text-purple-300">Gut, Circulation &amp; Notochord</div>
            <p className="text-slate-300">
              <strong>Digestive tract:</strong> Absent (sponges/tapeworms) vs Incomplete (single opening, Cnidaria/Platyhelminthes) vs Complete (Aschelminthes onward). <strong>Circulation:</strong> Open (sinus bathing tissues) vs Closed (vessels). <strong>Notochord:</strong> Embryonic mesodermal dorsal rod—distinct from the bony vertebral column!
            </p>
          </div>
        </div>
      </section>

      {/* Flagship Interactive Lab 15 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Flagship Interactive Laboratory • 15
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Animal Body Plan Classification Studio (Coelom vs Haemocoel &amp; Symmetry)
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {(['acoelomate', 'pseudocoelomate', 'coelomate'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setCavityMode(m)}
              className={`px-3 py-1.5 rounded-xl capitalize cursor-pointer border ${
                cavityMode === m
                  ? 'bg-cyan-500 text-black font-bold border-cyan-300'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {m} Cross-Section
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#050814] overflow-hidden max-w-lg mx-auto">
          <BodyPlanCrossSectionsSvg mode={cavityMode} />
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2">
          <div className="text-xs font-mono text-amber-300">Symmetry Plane Selector:</div>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {(['asymmetric', 'radial', 'biradial', 'bilateral'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSymMode(s)}
                className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer border ${
                  symMode === s
                    ? 'bg-amber-500 text-black font-bold border-amber-300'
                    : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-300">{symInfo[symMode]}</p>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Body Cavities Compared: Acoelomate vs Pseudocoelomate vs Eucoelomate vs Haemocoel"
        headers={['Category', 'Mesoderm Lining', 'Body Cavity Nature', 'Examples']}
        rows={[
          ['Acoelomate', 'Solid mesodermal parenchyma fills gut-to-wall gap', 'Absent', 'Platyhelminthes (Planaria, Taenia)'],
          ['Pseudocoelomate', 'Scattered mesodermal pouches between ecto & endoderm', 'False cavity (blastocoel remnant, not mesoderm-lined)', 'Aschelminthes / Nematoda (Ascaris)'],
          ['True Coelomate', 'Continuous parietal + visceral mesodermal peritoneum', 'True coelom', 'Annelida, Echinodermata, Hemichordata, Chordata'],
          ['Haemocoel Distinction', 'True coelom greatly reduced around heart/gonads', 'Blood/haemolymph-filled primary cavity (not true coelom!)', 'Arthropoda & Mollusca (open vascular sinuses)'],
        ]}
      />

      <ConceptualTrapCard>
        Traditional body-plan grades (coelomates vs pseudocoelomates) help classify NCERT morphology, yet do NOT represent a single linear phylogenetic tree! Notice also: <strong>Arthropoda &amp; Mollusca</strong> are triploblastic coelomates whose main functional body space is a blood-filled <strong>haemocoel</strong>, and <strong>Echinoderms</strong> show <em>bilateral</em> larvae despite pentaradial adults.
      </ConceptualTrapCard>
    </div>
  );
};
