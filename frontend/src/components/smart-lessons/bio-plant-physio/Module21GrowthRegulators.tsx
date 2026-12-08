import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';
import { PLANT_GROWTH_REGULATORS, GrowthRegulatorInfo } from './bioPlantPhysioData';
import { HormoneResponseSvg } from './diagrams/RespirationGrowthDiagrams';

type LabMode =
  | 'auxin_phototropism'
  | 'apical_dominance'
  | 'gibberellin_barley'
  | 'auxin_cytokinin'
  | 'ethylene_ripening'
  | 'aba_stomata';

export const Module21GrowthRegulators: React.FC = () => {
  const [activeHormone, setActiveHormone] = useState<GrowthRegulatorInfo['id']>('auxin');
  const [labMode, setLabMode] = useState<LabMode>('auxin_phototropism');
  const [subOpt, setSubOpt] = useState('intact');

  const hInfo = PLANT_GROWTH_REGULATORS.find((h) => h.id === activeHormone) || PLANT_GROWTH_REGULATORS[0];

  const handleLabSwitch = (m: LabMode) => {
    setLabMode(m);
    const defaults: Record<LabMode, string> = {
      auxin_phototropism: 'intact',
      apical_dominance: 'intact',
      gibberellin_barley: 'ga_active',
      auxin_cytokinin: 'high_cytokinin',
      ethylene_ripening: 'ripe',
      aba_stomata: 'closed',
    };
    setSubOpt(defaults[m]);
  };

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Five Classical Plant Growth Regulators (PGRs): Synergism, Antagonism &amp; Context
        </h3>
        <p>
          Unlike animals with specialized endocrine glands, plant cells synthesize small, mobile chemical messengers—<strong>Plant Growth Regulators (phytohormones)</strong>—acting across short distances or phloem/xylem sap at minute concentrations. Textbook shorthand splits them into predominantly growth-promoting signals (<strong>Auxins, Gibberellins, Cytokinins</strong>) and stress/senescence/dormancy signals (<strong>Abscisic Acid</strong>, plus <strong>Ethylene</strong> spanning both!). <strong>Crucial caveat:</strong> whether a hormone promotes or inhibits growth depends critically on <strong>concentration, target tissue, species, and hormonal crosstalk</strong>—none acts exclusively as a pure promoter or pure inhibitor everywhere!
        </p>

        {/* Sub-navigator inside Module 21 for the 5 classical PGRs */}
        <div className="rounded-xl border border-white/10 bg-[#080D1B] p-4 space-y-3">
          <div className="flex flex-wrap gap-1.5 text-xs font-mono">
            {PLANT_GROWTH_REGULATORS.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setActiveHormone(h.id)}
                className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                  activeHormone === h.id ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {h.name}
              </button>
            ))}
          </div>

          <div className="space-y-1.5 text-xs sm:text-sm">
            <div className="text-amber-300 font-bold text-base">{hInfo.name}</div>
            <div><strong className="text-sky-300">Chemistry:</strong> {hInfo.chemicalExamples}</div>
            <div><strong className="text-emerald-300">Discovery:</strong> {hInfo.discovery}</div>
            <ul className="list-disc pl-5 text-slate-200 space-y-0.5 pt-1">
              {hInfo.keyFunctions.map((fn) => (
                <li key={fn}>{fn}</li>
              ))}
            </ul>
            <div className="text-slate-300 pt-1">
              <strong>Key Applications:</strong> {hInfo.applications.join(' · ')}
            </div>
            <div className="rounded-lg bg-rose-950/35 border border-rose-500/20 px-3 py-2 text-rose-200 text-xs">
              <strong>Context &amp; Exceptions:</strong> {hInfo.exceptionsAndContext}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#050814] p-2.5 text-center space-y-1">
          <BlockMath math={String.raw`\text{Gaseous Ethylene Formula: } \mathrm{C_2H_4} \qquad (\text{Ethephon slowly releases }\mathrm{C_2H_4}\text{ in aqueous solution})`} />
          <p className="text-[11px] text-emerald-300">
            <strong>Brief Enrichment Beyond Classical 5:</strong> Modern plant biology also recognizes steroidal <strong>Brassinosteroids</strong> (cell elongation/vascular development), <strong>Jasmonates</strong> (herbivory wound defence), <strong>Salicylic acid</strong> (systemic acquired pathogen immunity), and <strong>Strigolactones</strong> (root mycorrhizal symbiosis + repression of lateral branching).
          </p>
        </div>
      </section>

      {/* Flagship Lab 21: 6-Mode Plant Hormone & Interaction Studio */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Flagship Interactive Laboratory • 21
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Plant Growth Regulator &amp; 6-Mode Hormonal Interaction Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {([
            ['auxin_phototropism', 'A: Auxin Phototropism'],
            ['apical_dominance', 'B: Apical Dominance'],
            ['gibberellin_barley', 'C: GA₃ Barley α-Amylase'],
            ['auxin_cytokinin', 'D: Auxin–Cytokinin Tissue'],
            ['ethylene_ripening', 'E: Ethylene Ripening'],
            ['aba_stomata', 'F: ABA Stomatal Closure'],
          ] as const).map(([m, lbl]) => (
            <button
              key={m}
              type="button"
              onClick={() => handleLabSwitch(m)}
              className={`px-2.5 py-1.5 rounded-xl cursor-pointer border ${
                labMode === m ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <HormoneResponseSvg mode={labMode} subOption={subOpt} />

          <div className="space-y-3 text-xs">
            <div className="text-sky-300 font-mono uppercase">Select Qualitative Experimental Condition</div>
            <div className="flex flex-wrap gap-2 font-mono">
              {labMode === 'auxin_phototropism' && (
                <>
                  <button type="button" onClick={() => setSubOpt('intact')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'intact' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Intact Coleoptile Tip</button>
                  <button type="button" onClick={() => setSubOpt('decapitated')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'decapitated' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Tip Removed</button>
                  <button type="button" onClick={() => setSubOpt('capped')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'capped' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Opaque Foil Cap on Tip</button>
                </>
              )}
              {labMode === 'apical_dominance' && (
                <>
                  <button type="button" onClick={() => setSubOpt('intact')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'intact' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Shoot Apex Intact</button>
                  <button type="button" onClick={() => setSubOpt('decapitated')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'decapitated' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Apex Decapitated (Tea Hedge Pruning!)</button>
                </>
              )}
              {labMode === 'gibberellin_barley' && (
                <>
                  <button type="button" onClick={() => setSubOpt('ga_active')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'ga_active' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Embryo / GA₃ Active</button>
                  <button type="button" onClick={() => setSubOpt('no_ga')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'no_ga' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Embryoless Endosperm (No GA)</button>
                </>
              )}
              {labMode === 'auxin_cytokinin' && (
                <>
                  <button type="button" onClick={() => setSubOpt('high_auxin')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'high_auxin' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Root-Favouring Auxin</button>
                  <button type="button" onClick={() => setSubOpt('balanced')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'balanced' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Callus Balance</button>
                  <button type="button" onClick={() => setSubOpt('high_cytokinin')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'high_cytokinin' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Shoot-Favouring Cytokinin</button>
                </>
              )}
              {labMode === 'ethylene_ripening' && (
                <>
                  <button type="button" onClick={() => setSubOpt('unripe')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'unripe' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Green Unripe Fruit</button>
                  <button type="button" onClick={() => setSubOpt('turning')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'turning' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Climacteric Turning</button>
                  <button type="button" onClick={() => setSubOpt('ripe')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'ripe' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Ripe Climacteric Peak</button>
                </>
              )}
              {labMode === 'aba_stomata' && (
                <>
                  <button type="button" onClick={() => setSubOpt('open')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'open' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Well-Watered (Low ABA)</button>
                  <button type="button" onClick={() => setSubOpt('closed')} className={`px-3 py-1 rounded-lg border cursor-pointer ${subOpt === 'closed' ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 border-white/10'}`}>Water Stress (High ABA)</button>
                </>
              )}
            </div>

            <p className="text-slate-300">
              Qualitative verified preset model: real tissue outcomes depend on species, developmental competence, and endogenous hormone pools rather than a universal numeric dose.
            </p>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Master Comparison of the Five Classical Plant Growth Regulators"
        headers={['PGR', 'Key Precursor / Chemistry', 'Signature Functions', 'Classic Antagonist / Partner']}
        rows={[
          ['Auxin (IAA, IBA, NAA, 2,4-D)', 'Indole (Tryptophan-derived)', 'Phototropism, apical dominance, stem cutting rooting, parthenocarpy', 'Balances Cytokinin in tissue culture & apical dominance'],
          ['Gibberellins (GA₃)', 'Terpenoid diterpene acids', 'Internode elongation (sugarcane), bolting, barley α-amylase germination', 'Antagonized by ABA during seed dormancy vs germination'],
          ['Cytokinins (Zeatin, Kinetin)', 'Adenine derivatives', 'Cell division, lateral shoot outgrowth, delays senescence (Richmond–Lang)', 'Balances Auxin to specify shoot vs root morphogenesis'],
          ['Ethylene (C₂H₄)', 'Gaseous hydrocarbon (from methionine)', 'Climacteric ripening, senescence/abscission, seedling triple response', 'Often induced downstream of high auxin'],
          ['Abscisic Acid (ABA)', 'Sesquiterpene (carotenoid cleavage)', 'Drought stomatal closure, seed maturation & dormancy ("stress hormone")', 'Antagonizes GA in many dormant seeds'],
        ]}
      />

      <ConceptualTrapCard title="ABA's Name vs Ethylene Abscission; Auxin–Cytokinin Ratio Caution">
        <strong>Common Trap:</strong> Treating ABA as the sole primary regulator of leaf/fruit abscission, assuming all fruits ripen identically with ethylene, or quoting one fixed numerical auxin:cytokinin ratio as universal.
        <br />
        <strong>Correction:</strong> Despite its historical name, ethylene drives organ abscission directly in many species; non-climacteric fruits (citrus/strawberry) diverge from climacteric bursts; and tissue-culture morphogenesis depends on species &amp; endogenous pools.
      </ConceptualTrapCard>
    </div>
  );
};
