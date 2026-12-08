import React, { useState } from 'react';
import { SolvedExampleCard } from '../math-diff/SolvedExampleCard';
import { FloralFormulaSpec, PLANT_FAMILY_PRESETS } from './bioStructData';
import {
  ConceptualTrapCard,
  FloralDiagramSvg,
  FloralFormulaRenderer,
} from './FloralFormulaRenderer';

export const Module08FloralDescription: React.FC = () => {
  const [builderMode, setBuilderMode] = useState<'preset' | 'custom'>('preset');
  const [presetId, setPresetId] = useState<string>('solanaceae');
  const [customSpec, setCustomSpec] = useState<FloralFormulaSpec>({
    ...PLANT_FAMILY_PRESETS[0],
    id: 'custom',
    presetName: 'Schematic Exploration Configuration',
    representative: 'Custom exploratory combination (does not identify a single guaranteed family)',
  });

  const activeSpec =
    builderMode === 'preset'
      ? PLANT_FAMILY_PRESETS.find((p) => p.id === presetId) || PLANT_FAMILY_PRESETS[0]
      : customSpec;

  const symbols: [string, string][] = [
    ['Br / Ebr', 'Bracteate / Ebracteate'],
    ['⊕ / %', 'Actinomorphic (radial) / Zygomorphic (bilateral)'],
    ['⚥ / ♂ / ♀', 'Bisexual / Staminate / Pistillate'],
    ['K / C / P', 'Calyx / Corolla / Undifferentiated Perianth'],
    ['(n) vs n+n', 'Parentheses = Connation (whorl fusion) | Plus = Separate whorls/groups'],
    ['C—A / P—A', 'Overhead arc linking whorls = Adhesion (epipetalous / epiphyllous)'],
    ['G̲ / G̅', 'Line BELOW G = Superior ovary | Line ABOVE G = Inferior ovary'],
  ];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Semi-Technical Sequence &amp; Floral Formula Notation
        </h3>
        <p>
          Morphological taxonomy describes a flowering plant systematically from vegetative to reproductive organs: <strong>Habit → Root → Stem → Leaf → Inflorescence → Flower → Calyx → Corolla (or Perianth) → Androecium → Gynoecium → Fruit → Seed → Floral Formula → Floral Diagram</strong>. Unlike a vertical longitudinal section (ovary insertion), a <strong>floral diagram</strong> views the flower from <em>above</em> relative to the <strong>mother axis</strong> (black dot at 12 o’clock) and subtending bract at the bottom.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {symbols.map(([sym, desc]) => (
            <div key={sym} className="rounded-lg border border-white/10 bg-[#090E20] px-3 py-2 flex items-center gap-3">
              <span className="font-mono font-bold text-amber-300 shrink-0 min-w-[78px]">{sym}</span>
              <span className="text-slate-300">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Flagship Interactive Lab 08 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Signature Interactive Laboratory • 08
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Premium Floral Formula and Floral Diagram Builder
            </h4>
          </div>
          <div className="flex gap-1.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setBuilderMode('preset')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                builderMode === 'preset' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Verified Family Presets
            </button>
            <button
              type="button"
              onClick={() => setBuilderMode('custom')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                builderMode === 'custom' ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Schematic Explorer
            </button>
          </div>
        </div>

        {builderMode === 'preset' ? (
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {PLANT_FAMILY_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetId(p.id)}
                className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                  presetId === p.id ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {p.presetName.split(' (')[0]}
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
            <label className="text-slate-300">
              Bract:
              <select
                value={customSpec.bract}
                onChange={(e) => setCustomSpec((s) => ({ ...s, bract: e.target.value as 'Br' | 'Ebr' }))}
                className="w-full mt-1 bg-[#060916] border border-white/15 rounded-lg p-1.5 text-white"
              >
                <option value="Br">Br (Bracteate)</option>
                <option value="Ebr">Ebr (Ebracteate)</option>
              </select>
            </label>
            <label className="text-slate-300">
              Symmetry:
              <select
                value={customSpec.symmetry}
                onChange={(e) => setCustomSpec((s) => ({ ...s, symmetry: e.target.value as '⊕' | '%' }))}
                className="w-full mt-1 bg-[#060916] border border-white/15 rounded-lg p-1.5 text-white"
              >
                <option value="⊕">⊕ Actinomorphic</option>
                <option value="%">% Zygomorphic</option>
              </select>
            </label>
            <label className="text-slate-300">
              Whorl Type:
              <select
                value={customSpec.usePerianth ? 'P' : 'KC'}
                onChange={(e) => setCustomSpec((s) => ({ ...s, usePerianth: e.target.value === 'P', adhesion: 'None' }))}
                className="w-full mt-1 bg-[#060916] border border-white/15 rounded-lg p-1.5 text-white"
              >
                <option value="KC">Calyx (K) + Corolla (C)</option>
                <option value="P">Perianth (P) Only</option>
              </select>
            </label>
            <label className="text-slate-300">
              Ovary Position:
              <select
                value={customSpec.ovaryPosition}
                onChange={(e) => setCustomSpec((s) => ({ ...s, ovaryPosition: e.target.value as 'superior' | 'inferior' }))}
                className="w-full mt-1 bg-[#060916] border border-white/15 rounded-lg p-1.5 text-white"
              >
                <option value="superior">Superior (bar under G)</option>
                <option value="inferior">Inferior (bar above G)</option>
              </select>
            </label>
            <label className="text-slate-300">
              Stamens (A):
              <select
                value={customSpec.androeciumText}
                onChange={(e) => setCustomSpec((s) => ({ ...s, androeciumText: e.target.value }))}
                className="w-full mt-1 bg-[#060916] border border-white/15 rounded-lg p-1.5 text-white"
              >
                <option value="5">5 (free)</option>
                <option value="(9)+1">(9)+1 (diadelphous)</option>
                <option value="2+4">2+4 (tetradynamous)</option>
                <option value="3+3">3+3 (two trimerous whorls)</option>
              </select>
            </label>
            <label className="text-slate-300">
              Adhesion:
              <select
                value={customSpec.adhesion}
                onChange={(e) => setCustomSpec((s) => ({ ...s, adhesion: e.target.value as 'None' | 'C-A' | 'P-A' }))}
                className="w-full mt-1 bg-[#060916] border border-white/15 rounded-lg p-1.5 text-white"
              >
                <option value="None">None</option>
                <option value="C-A">C—A (Epipetalous)</option>
                <option value="P-A">P—A (Epiphyllous)</option>
              </select>
            </label>
            <label className="text-slate-300 col-span-2">
              Placentation (Diagram Core):
              <select
                value={customSpec.placentation}
                onChange={(e) => setCustomSpec((s) => ({ ...s, placentation: e.target.value as FloralFormulaSpec['placentation'] }))}
                className="w-full mt-1 bg-[#060916] border border-white/15 rounded-lg p-1.5 text-white"
              >
                <option value="Marginal">Marginal</option>
                <option value="Axile">Axile</option>
                <option value="Parietal">Parietal</option>
                <option value="Free-central">Free-central</option>
                <option value="Basal">Basal</option>
              </select>
            </label>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <div className="space-y-3">
            <div className="text-xs font-mono text-amber-300 font-bold">{activeSpec.presetName}</div>
            <FloralFormulaRenderer spec={activeSpec} />
            <div className="text-xs text-slate-300 space-y-1">
              <div><strong>Representative Taxa:</strong> {activeSpec.representative}</div>
              <div><strong>Ovary &amp; Placentation:</strong> {activeSpec.ovaryPosition.toUpperCase()} ovary · {activeSpec.placentation} placentation</div>
              <div className="text-emerald-300">{activeSpec.keyNotes}</div>
            </div>
          </div>

          <div>
            <FloralDiagramSvg spec={activeSpec} />
          </div>
        </div>
      </section>

      {/* Single Representative Worked Example (Section 17.5) */}
      <SolvedExampleCard
        title="Representative Botanical Description — Solanum nigrum (Makoi, Solanaceae)"
        principle="Follow NCERT semi-technical order: Habit → Vegetative → Inflorescence → Floral whorls → Formula & Placentation."
        problem="Interpret the floral and vegetative profile of Solanum nigrum into its semi-technical formula and structural diagnosis."
        steps={[
          {
            label: '1. Vegetative & Inflorescence',
            content: 'Herbaceous plant with taproot; herbaceous aerial hairy stem; alternate simple exstipulate leaves with reticulate venation; cymose (extra-axillary helicoid/umbellate) inflorescence.',
          },
          {
            label: '2. Floral Whorls & Adhesion',
            content: 'Ebracteate, actinomorphic (⊕), bisexual (⚥), pentamerous; K(5) persistent valvate gamosepalous calyx; C(5) valvate gamopetalous corolla; A5 epipetalous (C—A arc) free anthers; G(2) syncarpous, superior ovary placed obliquely with swollen axile placenta.',
          },
          {
            label: '3. Fruit & Seed',
            content: 'Many-seeded berry with endospermic seeds.',
          },
        ]}
        answer="Ebr ⊕ ⚥ K(5) C(5) [C—A] A5 G(2)_superior (Berry, Axile placentation)"
        insight="Notice that G(2) alone only says two fused carpels—you must state 'axile placentation' separately because formulas do NOT encode placentation!"
      />

      <ConceptualTrapCard>
        <strong>Five Formula Traps:</strong> (1) Parentheses <code>(5)</code> mean connation within ONE whorl, whereas <code>C—A</code> arcs show adhesion BETWEEN two different whorls; (2) Plus signs <code>1+2+(2)</code> denote groups or separate whorls; (3) Bar <em>under</em> G = superior ovary, bar <em>above</em> G = inferior—never flip them; (4) Carpel number inside <code>G(2)</code> does not automatically specify locule count (false septa can double locules); (5) Formulas omit placentation and aestivation!
      </ConceptualTrapCard>
    </div>
  );
};
