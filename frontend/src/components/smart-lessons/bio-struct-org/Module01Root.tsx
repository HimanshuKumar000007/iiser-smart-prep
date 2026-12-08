import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ScientificName,
} from './FloralFormulaRenderer';
import { ROOT_TIP_HOTSPOTS, RootTipLongitudinalSvg } from './diagrams/PlantMorphologyDiagrams';

type RootSystemType = 'taproot' | 'fibrous' | 'adventitious';

export const Module01Root: React.FC = () => {
  const [sysType, setSysType] = useState<RootSystemType>('taproot');
  const [modCategory, setModCategory] = useState<'storage' | 'support' | 'respiration' | 'supporting'>('storage');

  const systemDescriptions: Record<RootSystemType, { origin: string; examples: string; role: string }> = {
    taproot: {
      origin: 'Direct elongation of embryonic radicle → persistent Primary Root + lateral 2°/3° branches.',
      examples: 'Mustard (Brassica), Gram, Pea, Mango (typical dicot tendency)',
      role: 'Deep anchorage and taproot storage in carrot, radish, and turnip.',
    },
    fibrous: {
      origin: 'Short-lived primary root replaced early by dense tuft of thin roots arising near the stem base.',
      examples: 'Wheat, Rice, Grasses (typical monocot tendency)',
      role: 'Dense shallow soil binding preventing surface erosion and soaking topsoil rain quickly.',
    },
    adventitious: {
      origin: 'Arise from any plant organ OTHER than the radicle/embryonic root axis (stems, nodes, leaves).',
      examples: 'Banyan (prop), Maize & Sugarcane (stilt), Sweet potato (storage), Monstera, Grass',
      role: 'Mechanical propping, vegetative propagation, or specialised climbing/storage.',
    },
  };

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Root Origins, Root Systems &amp; Longitudinal Zones
        </h3>
        <p>
          In most dicotyledons, direct elongation of the embryonic <strong>radicle</strong> forms the persistent primary root, whereas in most monocotyledons the primary root dies early and is replaced by <strong>fibrous roots</strong> sprouting from the stem base. Roots arising from leaves, stem nodes, or branches (outside the radicle axis) are termed <strong>adventitious roots</strong>. Notice that monocot vs dicot associations are <em>general tendencies</em> rather than rigid laws!
        </p>
      </section>

      <BiologicalComparisonTable
        title="Comparison: Taproot vs Fibrous vs Adventitious Roots"
        headers={['Feature', 'Taproot System', 'Fibrous Root System', 'Adventitious Roots']}
        rows={[
          ['Origin', 'Direct persistence of radicle (primary root)', 'Base of stem after early loss of primary root', 'Any non-radicle site (stem nodes, branches, leaves)'],
          ['Architecture', 'Thick main axis + lateral 2°/3° roots', 'Cluster of nearly equal-diameter thin roots', 'Diverse aerial, stilt, prop, or tuberous forms'],
          ['Typical Group & Examples', 'Most dicots (Mustard, Pea, Carrot)', 'Most monocots (Wheat, Maize early stage, Grasses)', 'Banyan, Maize (stilt), Sweet potato, Monstera'],
        ]}
      />

      {/* Interactive Lab 01 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 01
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Root Morphology, Longitudinal Zones &amp; Modification Explorer
          </h4>
        </div>

        <InteractiveAnatomyDiagram
          title="Longitudinal Zones of a Typical Growing Root Tip"
          hotspots={ROOT_TIP_HOTSPOTS}
          renderSvg={(sel, _show, onSel) => (
            <RootTipLongitudinalSvg selectedId={sel} onSelect={onSel} />
          )}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-3.5 space-y-2 text-xs">
            <div className="font-mono text-amber-300 font-bold">Root System Architecture Selector:</div>
            <div className="flex flex-wrap gap-1.5">
              {(['taproot', 'fibrous', 'adventitious'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSysType(t)}
                  className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer border ${
                    sysType === t ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="text-white pt-1">{systemDescriptions[sysType].origin}</div>
            <div className="text-emerald-300">Examples: {systemDescriptions[sysType].examples}</div>
            <div className="text-slate-400">{systemDescriptions[sysType].role}</div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-3.5 space-y-2 text-xs">
            <div className="font-mono text-cyan-300 font-bold">Root Modification Atlas:</div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['storage', 'Food Storage'],
                  ['support', 'Prop & Stilt'],
                  ['respiration', 'Pneumatophores'],
                  ['supporting', 'Nodules / Epiphytic'],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setModCategory(k)}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                    modCategory === k ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            {modCategory === 'storage' && (
              <p className="text-slate-300">
                <strong>Taproots:</strong> Carrot (conical), Radish (fusiform), Turnip (napiform; note hypocotyl contributes too!). <strong>Adventitious:</strong> Sweet potato (<ScientificName genus="Ipomoea" species="batatas" />).
              </p>
            )}
            {modCategory === 'support' && (
              <p className="text-slate-300">
                <strong>Prop roots:</strong> Vertical pillars dropping from horizontal branches in Banyan (<ScientificName genus="Ficus" species="benghalensis" />). <strong>Stilt roots:</strong> Oblique braces sprouting from lower stem nodes in Maize and Sugarcane.
              </p>
            )}
            {modCategory === 'respiration' && (
              <p className="text-slate-300">
                Mangroves in oxygen-poor swampy mud (<ScientificName genus="Rhizophora" /> in NCERT; <ScientificName genus="Avicennia" /> typifies upright breathing pegs) send negatively geotropic <strong>pneumatophores</strong> skyward carrying lenticel pores for O₂ uptake.
              </p>
            )}
            {modCategory === 'supporting' && (
              <p className="text-slate-300">
                <em>Supporting examples:</em> N₂-fixing <strong>root nodules</strong> in legumes (<em>Rhizobium</em>), haustorial absorbing roots in parasitic <ScientificName genus="Cuscuta" />, and velamen-clad hanging <strong>epiphytic roots</strong> in orchids.
              </p>
            )}
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Root vs Underground Stem Distinction"
        headers={['Diagnostic Trait', 'Modified Root (e.g. Sweet Potato)', 'Underground Stem (e.g. Potato Tuber, Ginger)']}
        rows={[
          ['Nodes, Internodes & Buds', 'Absent (roots lack nodes/axillary buds; except rare adventitious buds)', 'Present (scale leaves & axillary "eyes"/buds clearly visible)'],
          ['Origin', 'Radicle or adventitious non-node origin', 'Plumule shoot axis / stem branch'],
          ['Hair vs Cuticle', 'Unicellular absorbing root hairs in maturation zone', 'Multicellular trichomes possible; no root cap'],
        ]}
      />

      <ConceptualTrapCard>
        <strong>Four High-Yield Traps:</strong> (1) <strong>Sweet potato</strong> is a modified root whereas <strong>Potato</strong> is an underground stem tuber; (2) Root hairs are unicellular epidermal extensions occurring in the <em>Region of Maturation</em>—NOT the meristematic tip or root cap; (3) Cell division and cell elongation take place predominantly in separate consecutive regions!
      </ConceptualTrapCard>
    </div>
  );
};
