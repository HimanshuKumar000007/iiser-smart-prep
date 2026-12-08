import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  EnergyOrganelleSvg,
  ENERGY_ORGANELLE_HOTSPOTS,
  BlockMath,
} from './bioComponents';
import { PigmentSpectraSvg } from './diagrams/PhotosynthesisDiagrams';

export const Module02PigmentsLocation: React.FC = () => {
  const [selectedNm, setSelectedNm] = useState(660);
  const [visible, setVisible] = useState({
    chla: true,
    chlb: true,
    carotenoid: true,
    action: true,
  });

  const wavelengthZone =
    selectedNm < 470
      ? 'Violet–Blue Zone: Strong absorption by Chl a, Chl b AND carotenoids → High photosynthetic efficiency!'
      : selectedNm < 590
      ? 'Green–Yellow Zone: Leaves reflect/transmit more green light (~550 nm), yet accessory pigments & deep spongy mesophyll still drive real photosynthesis!'
      : selectedNm <= 685
      ? 'Red Zone (650–680 nm): Peak reaction-centre absorption of PSII (P680) & maximal action spectrum!'
      : 'Far-Red Zone (~700 nm): Absorbed by PSI (P700); linear flow efficiency drops sharply beyond 680 nm alone (Emerson red-drop!).';

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Chloroplast Compartmentalization &amp; Light-Harvesting Pigments
        </h3>
        <p>
          Inside green leaves (and any photosynthetic stems/sepals), mesophyll chloroplasts align along cell walls to optimize CO₂ diffusion from stomata and light interception (Biology Ch 2 &amp; Ch 3). Notice the strict structural division of labour:
        </p>
        <BiologicalComparisonTable
          title="Chloroplast Spatial Division of Labour"
          headers={['Compartment', 'Principal Photosynthetic Function']}
          rows={[
            ['Thylakoid Membrane (Grana + Stroma Lamellae)', 'Pigment antennas, PSII & PSI light harvesting, electron transport, proton translocation'],
            ['Thylakoid Lumen', 'Acidic proton (H⁺) reservoir built by water oxidation & plastoquinol cycling'],
            ['Chloroplast ATP Synthase (CF₀–CF₁)', 'Catalytic CF₁ head faces STROMA, releasing ATP directly where Calvin enzymes work'],
            ['Stroma', 'Houses RuBisCO & all Calvin–Benson enzymes fixing CO₂ using ATP + NADPH'],
          ]}
        />
        <p className="text-sm text-slate-300">
          Leaf extracts resolve conceptually via paper chromatography (mobile solvent differential migration quantified by <span className="font-mono">R_f = distance_pigment / distance_solvent</span>) into four primary classes: <strong>Chlorophyll a</strong> (bright/blue-green; reaction centre + antenna), <strong>Chlorophyll b</strong> (yellow-green; accessory), <strong>Xanthophylls</strong> (yellow; oxygen-containing carotenoids), and <strong>Carotenes</strong> (yellow-orange; hydrocarbon carotenoids). Accessory pigments widen the action spectrum and protect reaction centres from photo-oxidative damage.
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-2.5 text-center">
          <BlockMath math={String.raw`R_f = \frac{\text{Distance travelled by pigment}}{\text{Distance travelled by solvent front}}`} />
        </div>
      </section>

      {/* Interactive Lab 02 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 02
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Photosynthetic Pigment, Action Spectrum &amp; Chloroplast Studio
          </h4>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-3 space-y-3">
            <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
              {([
                ['chla', 'Chl a (Primary)'],
                ['chlb', 'Chl b (Accessory)'],
                ['carotenoid', 'Carotenoids'],
                ['action', 'Action Spectrum'],
              ] as const).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setVisible((v) => ({ ...v, [k]: !v[k] }))}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                    visible[k] ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-400 border-white/10'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <PigmentSpectraSvg selectedNm={selectedNm} visiblePigments={visible} />
            <label className="block space-y-1 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-300">Inspect Wavelength</span>
                <span className="text-amber-300 font-bold">{selectedNm} nm</span>
              </div>
              <input
                type="range"
                min={400}
                max={700}
                step={5}
                value={selectedNm}
                onChange={(e) => setSelectedNm(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
            <div className="rounded-lg bg-black/40 p-2.5 text-xs text-emerald-200">{wavelengthZone}</div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-3">
            <div className="text-xs font-mono text-sky-300 mb-2">Interactive Chloroplast Compartments (Reused Ch 3 Viewer)</div>
            <InteractiveAnatomyDiagram
              title="Chloroplast Membrane & Stroma Architecture"
              hotspots={ENERGY_ORGANELLE_HOTSPOTS.chloroplast}
              renderSvg={(sel, _show, onSel) => (
                <EnergyOrganelleSvg kind="chloroplast" selectedId={sel} onSelect={onSel} />
              )}
            />
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Absorption Spectrum vs Action Spectrum"
        headers={['Feature', 'Absorption Spectrum', 'Action Spectrum']}
        rows={[
          ['Definition', 'Fraction of incident light absorbed by a purified pigment vs wavelength', 'Actual physiological rate of photosynthesis (O₂ released / CO₂ fixed) vs wavelength'],
          ['Scope', 'Individual pigment molecules (e.g., Chl a alone)', 'Integrated whole-chloroplast photosynthetic response'],
          ['Why They Differ in Green/Blue', 'Chl a absorbs weakly at 470–550 nm', 'Accessory Chl b & carotenoids capture mid-band energy and transfer it to Chl a → broader peak!'],
        ]}
      />

      <ConceptualTrapCard title="Green Light Is NOT Zero Photosynthesis; Chl a Is NOT the Only Pigment">
        <strong>Common Trap:</strong> Claiming green light drives zero photosynthesis or that chlorophyll a operates alone.
        <br />
        <strong>Correction:</strong> Leaves look green because green light is reflected/transmitted more than blue/red—yet deeper spongy mesophyll tissues absorb substantial green light! Accessory pigments broaden capture and quench damaging triplet chlorophyll.
      </ConceptualTrapCard>
    </div>
  );
};
