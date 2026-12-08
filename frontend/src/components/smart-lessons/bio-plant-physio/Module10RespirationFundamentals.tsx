import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';

type OrganState = 'light_leaf' | 'dark_leaf' | 'root' | 'germinating_seed';

const ORGAN_DATA: Record<
  OrganState,
  {
    title: string;
    psRate: string;
    respRate: string;
    netExchange: string;
    route: string;
  }
> = {
  light_leaf: {
    title: 'Illuminated Green Leaf (Daytime)',
    psRate: 'HIGH (Chloroplasts fix CO₂ & release O₂)',
    respRate: 'ACTIVE continuously (Mitochondria consume O₂ & release CO₂!)',
    netExchange: 'Net CO₂ UPTAKE & O₂ RELEASE (photosynthesis masks ongoing respiration)',
    route: 'Stomatal pores + spongy mesophyll air spaces',
  },
  dark_leaf: {
    title: 'Green Leaf in Darkness (Nighttime)',
    psRate: 'ZERO (Light reactions halt)',
    respRate: 'ACTIVE continuously (Burns stored sucrose/starch → ATP)',
    netExchange: 'Net O₂ UPTAKE & CO₂ RELEASE',
    route: 'Stomata (partially open/cuticular) & intercellular spaces',
  },
  root: {
    title: 'Underground Root Tissue',
    psRate: 'ZERO (Non-green plastids / subterranean)',
    respRate: 'HIGH (Powers active mineral ion uptake across endodermis)',
    netExchange: 'Continuous O₂ UPTAKE from soil air pockets & CO₂ RELEASE',
    route: 'Root epidermal cells / root hairs; waterlogged hypoxic soils restrict diffusion!',
  },
  germinating_seed: {
    title: 'Germinating Seed (Starch / Lipid Mobilization)',
    psRate: 'ZERO until cotyledons/first leaves emerge into light',
    respRate: 'EXPLOSIVE (Fuels cell division & radicle/plumule emergence)',
    netExchange: 'Rapid O₂ UPTAKE & CO₂ RELEASE (switches from anaerobic → aerobic after testa rupture)',
    route: 'Micropyle & imbibed seed coat; woody stems respire via corky LENTICELS',
  },
};

export const Module10RespirationFundamentals: React.FC = () => {
  const [organ, setOrgan] = useState<OrganState>('light_leaf');
  const active = ORGAN_DATA[organ];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Gas Exchange Without Lungs, Day–Night Respiration &amp; Subcellular Compartments
        </h3>
        <p>
          Every living cell requires continuous ATP turnover to synthesize macromolecules, pump ions, and grow. Plants succeed without specialized breathing organs like lungs or circulatory blood-oxygen pumps for three structural reasons: (1) every plant part meets its own modest gas-exchange needs via <strong>stomata</strong> and corky stem <strong>lenticels</strong>, (2) plant organs show far lower absolute metabolic gas fluxes than homeothermic animals, and (3) living parenchymatous tissues lie close to surfaces or loose, interconnected <strong>intercellular air spaces</strong> (unlike dense inner woody heartwood xylem, which is dead!).
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`\mathrm{C_6H_{12}O_6} + 6\mathrm{O_2} \longrightarrow 6\mathrm{CO_2} + 6\mathrm{H_2O} + \text{Energy (captured partially in ATP + dissipated as heat)}`} />
          <p className="text-[11px] text-slate-400">
            Unlike single-step combustion, controlled enzymatic oxidation releases energy stepwise across dozens of coupled reactions so cells trap ~40% of standard free energy into ATP bonds without thermal incineration. Carbohydrates, fats, proteins, and organic acids all serve as <strong>respiratory substrates</strong>.
          </p>
        </div>
      </section>

      {/* Interactive Lab 10 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 10
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Plant Gas Exchange &amp; Day–Night Cellular Energy Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {([
            ['light_leaf', 'Illuminated Leaf'],
            ['dark_leaf', 'Leaf in Darkness'],
            ['root', 'Active Root'],
            ['germinating_seed', 'Germinating Seed'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setOrgan(id)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                organ === id ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2 text-xs sm:text-sm">
          <div className="text-amber-300 font-bold">{active.title}</div>
          <div><strong className="text-emerald-300">Chloroplast Photosynthesis:</strong> {active.psRate}</div>
          <div><strong className="text-orange-300">Mitochondrial Respiration:</strong> {active.respRate}</div>
          <div><strong className="text-sky-300">Observed Net Gas Exchange:</strong> {active.netExchange}</div>
          <div className="text-slate-400 text-xs"><strong>Anatomical Gas Route:</strong> {active.route}</div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Cellular Compartmentalization of Plant Respiration & Photosynthesis Contrast"
        headers={['Pathway / Stage', 'Typical Localization in Plant Cells', 'Key Enzymatic Highlight']}
        rows={[
          ['Glycolysis (EMP Pathway)', 'Cytosol (plus parallel plastidial isoforms in plants)', 'Does NOT require O₂ directly'],
          ['Pyruvate Oxidation & Krebs Cycle', 'Mitochondrial Matrix (EXCEPT Succinate Dehydrogenase)', 'Succinate dehydrogenase is embedded in the INNER mitochondrial membrane!'],
          ['Respiratory ETS & Oxidative Phosphorylation', 'Inner Mitochondrial Membrane (Cristae)', 'O₂ acts as terminal e⁻ acceptor; F₁ ATP synthase faces matrix'],
          ['Photosynthesis vs Respiration', 'Chloroplast (stores reduced C) vs Cytosol+Mitochondrion (oxidizes fuels)', 'BOTH occur simultaneously in illuminated green cells!'],
        ]}
      />

      <ConceptualTrapCard title="Plants Respire 24 Hours a Day — Daytime Net O₂ Evolution Only Masks It">
        <strong>Common Trap:</strong> Thinking green plants photosynthesize by day and respire only at night, or conflating breathing (physical diffusion) with intracellular oxidation.
        <br />
        <strong>Correction:</strong> Every living plant cell respires continuously day and night! In bright sunlight, high photosynthetic O₂ evolution &amp; CO₂ uptake simply exceed mitochondrial O₂ uptake &amp; CO₂ release on a net basis.
      </ConceptualTrapCard>
    </div>
  );
};
