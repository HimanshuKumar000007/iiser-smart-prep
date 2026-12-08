import React, { useState } from 'react';
import {
  BlockMath,
  ConceptualTrapCard,
  InlineMath,
  ScientificName,
} from './bioComponents';
import { computeCellGeometry } from './bioCellEngine';

export const Module01CellTheory: React.FC = () => {
  const [shape, setShape] = useState<'cube' | 'sphere'>('cube');
  const [sizeUm, setSizeUm] = useState<number>(10);

  const res = computeCellGeometry(shape, sizeUm);
  const doubled = computeCellGeometry(shape, sizeUm * 2);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Discovery, Cell Theory &amp; Cellular Size Diversity
        </h3>
        <p>
          In 1665, Robert Hooke coined the term <em>cell</em> observing dead cork cell walls; shortly after, <strong>Antonie van Leeuwenhoek</strong> observed living bacteria and protozoa, and <strong>Robert Brown</strong> (1831) discovered the nucleus. Combining botanical observations by <strong>Matthias Schleiden</strong> (1838) and zoological studies by <strong>Theodor Schwann</strong> (1839) with <strong>Rudolf Virchow’s</strong> crucial maxim (<em>Omnis cellula-e cellula</em>, 1855) yielded modern <strong>Cell Theory</strong>: (1) all living organisms are composed of cells and products of cells; (2) the cell is the basic structural and functional unit; (3) all new cells arise from pre-existing cells. (Acellular <strong>viruses</strong> remain outside cellular boundary criteria.)
        </p>
        <p className="text-sm text-slate-300">
          Cells range dramatically in size and shape—from smallest self-replicating <ScientificName genus="Mycoplasma" /> (<InlineMath math={String.raw`\approx 0.3\ \mu\text{m}`} />) and bacteria (<InlineMath math={String.raw`3\text{--}5\ \mu\text{m}`} />) to biconcave human RBCs (<InlineMath math={String.raw`\approx 7\ \mu\text{m}`} />), long branched nerve cells, and isolated ostrich egg cells (several cm across). Using light vs electron microscopy (<InlineMath math={String.raw`1\ \mu\text{m} = 1000\text{ nm}`} />), remember that <strong>resolving power</strong> (separating two nearby objects) is limited by wavelength, NOT mere magnification!
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Surface-Area-to-Volume Ratio &amp; Why Cells Stay Microscopic
        </h3>
        <p>
          Exchange of nutrients, <InlineMath math={String.raw`\text{O}_2`} />, and metabolic wastes occurs across the cell surface, whereas metabolic demand scales with cytoplasmic volume. As cell size doubles, volume grows faster (<InlineMath math={String.raw`\propto r^3`} />) than surface area (<InlineMath math={String.raw`\propto r^2`} />), halving the <InlineMath math={String.raw`\text{SA}/V`} /> ratio:
        </p>
        <div className="rounded-xl border border-cyan-500/20 bg-[#0A1022] p-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <BlockMath math={String.raw`\text{Cube (side }a\text{): } \frac{SA}{V} = \frac{6a^2}{a^3} = \frac{6}{a}`} />
          <BlockMath math={String.raw`\text{Sphere (radius }r\text{): } \frac{SA}{V} = \frac{4\pi r^2}{\frac{4}{3}\pi r^3} = \frac{3}{r}`} />
        </div>
      </section>

      {/* Interactive Lab 01 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
              Interactive Laboratory • 01
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Cell Size &amp; Surface-Area-to-Volume Ratio Explorer
            </h4>
          </div>
          <div className="flex gap-1.5 text-xs font-mono">
            {(['cube', 'sphere'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setShape(s)}
                className={`px-3 py-1 rounded-lg capitalize cursor-pointer border ${
                  shape === s ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {s} Model
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-300">{shape === 'cube' ? 'Side length a' : 'Radius r'}:</span>
            <span className="text-amber-300 font-bold">{sizeUm} µm</span>
          </div>
          <input
            type="range"
            min={2}
            max={40}
            step={1}
            value={sizeUm}
            onChange={(e) => setSizeUm(parseInt(e.target.value, 10))}
            className="w-full accent-amber-400"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
            <div className="text-[11px] font-mono text-slate-400">Surface Area</div>
            <div className="text-base font-bold text-cyan-300">{res.saUm2.toFixed(1)} µm²</div>
          </div>
          <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
            <div className="text-[11px] font-mono text-slate-400">Volume</div>
            <div className="text-base font-bold text-white">{res.volumeUm3.toFixed(1)} µm³</div>
          </div>
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3">
            <div className="text-[11px] font-mono text-emerald-300">SA / V Ratio</div>
            <div className="text-base font-bold text-emerald-200">{res.saToVolPerUm.toFixed(2)} µm⁻¹</div>
          </div>
          <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3">
            <div className="text-[11px] font-mono text-amber-300">If Size Doubles ({sizeUm * 2} µm)</div>
            <div className="text-base font-bold text-amber-200">{doubled.saToVolPerUm.toFixed(2)} µm⁻¹</div>
          </div>
        </div>
      </section>

      <ConceptualTrapCard>
        Mature mammalian erythrocytes (RBCs) eject their nuclei during differentiation yet remain metabolically active specialised living cells! Also remember: increasing empty magnification in a microscope cannot resolve details smaller than the physical resolution limit.
      </ConceptualTrapCard>
    </div>
  );
};
