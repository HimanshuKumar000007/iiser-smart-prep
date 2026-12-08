import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Scale, Sliders, Layers, Info, CheckCircle, ZoomIn } from 'lucide-react';

interface ElementSample {
  name: string;
  symbol: string;
  a: number;
  z: number;
  color: string;
}

const ELEMENT_SAMPLES: ElementSample[] = [
  { name: 'Hydrogen-1', symbol: '¹H', a: 1, z: 1, color: '#94a3b8' },
  { name: 'Helium-4', symbol: '⁴He', a: 4, z: 2, color: '#38bdf8' },
  { name: 'Carbon-12', symbol: '¹²C', a: 12, z: 6, color: '#34d399' },
  { name: 'Aluminum-27', symbol: '²⁷Al', a: 27, z: 13, color: '#a78bfa' },
  { name: 'Iron-56', symbol: '⁵⁶Fe', a: 56, z: 26, color: '#fb923c' },
  { name: 'Silver-108', symbol: '¹⁰⁸Ag', a: 108, z: 47, color: '#cbd5e1' },
  { name: 'Gold-197', symbol: '¹⁹⁷Au', a: 197, z: 79, color: '#fbbf24' },
  { name: 'Uranium-238', symbol: '²³⁸U', a: 238, z: 92, color: '#f87171' },
];

export const NuclearSizeDensityLab: React.FC = () => {
  const [massNumber, setMassNumber] = useState<number>(56);
  const [scaleMode, setScaleMode] = useState<'nucleus' | 'atom_vs_nucleus'>('nucleus');

  const R0 = 1.2; // in fm
  const radiusFm = R0 * Math.pow(massNumber, 1 / 3);
  const volumeFm3 = (4 / 3) * Math.PI * Math.pow(radiusFm, 3);
  const volumeM3 = volumeFm3 * 1e-45;
  const massKg = massNumber * 1.660539e-27;
  const densityKgM3 = massKg / volumeM3; // ≈ 2.29e17 kg/m³

  // Nuclear sphere visual radius (px) scaled for screen
  const visualRadiusPx = Math.max(16, Math.min(95, Math.round(14 * Math.pow(massNumber, 1 / 3))));

  return (
    <div className="rounded-2xl border border-sky-500/30 bg-[#080C1F] p-5 sm:p-6 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-sky-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-400 uppercase">
              Simulation 27.02
            </span>
            <span className="text-xs font-semibold text-slate-300">
              Interactive Nuclear Radius &amp; Universal Density Visualizer
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1">
            Nuclear Dimension Scaling: <InlineMath math="R = R_0 A^{1/3}" />
          </h3>
        </div>

        {/* View Mode Toggle */}
        <div className="flex rounded-lg bg-slate-900 border border-slate-800 p-1 self-start sm:self-auto">
          <button
            onClick={() => setScaleMode('nucleus')}
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition cursor-pointer ${
              scaleMode === 'nucleus'
                ? 'bg-sky-500 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Nuclear Sphere
          </button>
          <button
            onClick={() => setScaleMode('atom_vs_nucleus')}
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition cursor-pointer flex items-center gap-1 ${
              scaleMode === 'atom_vs_nucleus'
                ? 'bg-sky-500 text-white shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ZoomIn className="w-3 h-3" />
            <span>Atom vs. Nucleus</span>
          </button>
        </div>
      </div>

      {/* Preset Elements */}
      <div className="space-y-1.5">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-sky-400" />
          Benchmark Elements Across Periodic Table:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {ELEMENT_SAMPLES.map((elem) => {
            const isSelected = elem.a === massNumber;
            return (
              <button
                key={elem.symbol}
                onClick={() => setMassNumber(elem.a)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
                  isSelected
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30 border border-sky-400'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                {elem.symbol} ({elem.name.split('-')[0]})
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid: Controls & Visual Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-5 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
          {/* Mass Number Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-amber-400 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block shadow-sm shadow-amber-400" />
                Mass Number (A):
              </span>
              <span className="font-mono font-extrabold text-white text-sm bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/30">
                A = {massNumber}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="240"
              value={massNumber}
              onChange={(e) => setMassNumber(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>A = 1 (¹H)</span>
              <span>A = 56 (Fe)</span>
              <span>A = 238 (U)</span>
            </div>
          </div>

          {/* Mathematical Computations */}
          <div className="space-y-2 pt-2 border-t border-slate-800 text-xs font-mono">
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Nuclear Radius (R):</span>
              <span className="font-bold text-sky-400">
                {radiusFm.toFixed(3)} fm ({ (radiusFm * 1e-15).toExponential(3) } m)
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Nuclear Volume (V):</span>
              <span className="font-bold text-indigo-400">
                {volumeFm3.toFixed(2)} fm³ ({ volumeM3.toExponential(3) } m³)
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Nuclear Mass (M):</span>
              <span className="font-bold text-emerald-400">
                {massKg.toExponential(4)} kg
              </span>
            </div>
            <div className="flex justify-between py-1 bg-emerald-950/30 p-2 rounded border border-emerald-500/20">
              <span className="text-emerald-300 font-bold">Nuclear Density (ρ):</span>
              <span className="font-extrabold text-emerald-200">
                ~2.29 × 10¹⁷ kg/m³
              </span>
            </div>
          </div>

          {/* Density Comparison Gauges */}
          <div className="pt-2 border-t border-slate-800 space-y-2 text-[11px]">
            <span className="font-bold text-slate-300 block uppercase tracking-wider text-[10px]">
              Macroscopic vs. Nuclear Density Ratios:
            </span>
            <div className="space-y-1.5 text-slate-400">
              <div className="flex justify-between">
                <span>Density vs. Liquid Water:</span>
                <span className="text-sky-300 font-mono font-bold">~2.3 × 10¹⁴ × denser</span>
              </div>
              <div className="flex justify-between">
                <span>Density vs. Solid Lead:</span>
                <span className="text-amber-300 font-mono font-bold">~2.0 × 10¹³ × denser</span>
              </div>
              <div className="flex justify-between">
                <span>Density vs. White Dwarf:</span>
                <span className="text-purple-300 font-mono font-bold">~10⁸ × denser</span>
              </div>
              <div className="flex justify-between">
                <span>Density vs. Neutron Star:</span>
                <span className="text-emerald-300 font-mono font-bold">Identical Order (~10¹⁷)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Canvas */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center p-4 rounded-xl bg-slate-950/80 border border-slate-800 min-h-[340px] relative overflow-hidden">
          {scaleMode === 'nucleus' ? (
            /* Nuclear Sphere View */
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="relative flex items-center justify-center w-56 h-56 sm:w-64 sm:h-64">
                {/* Radial Grid Rings */}
                <div className="absolute w-52 h-52 rounded-full border border-dashed border-slate-800" />
                <div className="absolute w-36 h-36 rounded-full border border-dashed border-slate-800/60" />
                <div className="absolute w-20 h-20 rounded-full border border-dashed border-slate-800/40" />

                {/* Nuclear Sphere */}
                <div
                  className="rounded-full bg-gradient-to-tr from-sky-600 via-indigo-600 to-amber-500 shadow-2xl shadow-sky-500/30 flex items-center justify-center transition-all duration-300 relative group"
                  style={{
                    width: `${visualRadiusPx * 2}px`,
                    height: `${visualRadiusPx * 2}px`,
                  }}
                >
                  <span className="text-[11px] font-mono font-black text-white drop-shadow">
                    A = {massNumber}
                  </span>

                  {/* Radius Arrow & Label */}
                  <div
                    className="absolute right-0 top-1/2 h-0.5 bg-amber-400 origin-left flex items-center"
                    style={{ width: `${visualRadiusPx}px` }}
                  >
                    <span className="absolute -top-4 right-0 text-[10px] font-mono font-bold text-amber-300 whitespace-nowrap">
                      R = {radiusFm.toFixed(2)} fm
                    </span>
                  </div>
                </div>
              </div>

              {/* Subtext */}
              <div className="text-center font-mono text-xs text-slate-400">
                <span>Empirical Radius: </span>
                <span className="text-sky-300 font-bold">
                  {R0} × ({massNumber})⅓ = {radiusFm.toFixed(3)} fm
                </span>
              </div>
            </div>
          ) : (
            /* Atom vs. Nucleus View */
            <div className="flex flex-col items-center justify-center space-y-4 text-center p-2">
              <div className="relative w-64 h-64 rounded-full border-2 border-dashed border-sky-500/40 flex items-center justify-center bg-sky-950/10">
                <span className="absolute top-2 text-[11px] font-mono text-sky-400 font-bold">
                  Atomic Electron Cloud Boundary (~ 1 Å = 100,000 fm)
                </span>

                {/* Nucleus at the Center (Barely a subpixel speck!) */}
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                <div className="w-2 h-2 rounded-full bg-amber-400 absolute shadow-lg shadow-amber-400" />

                <span className="absolute bottom-4 text-[10px] font-mono text-amber-300 font-bold">
                  Nucleus at Center (~ {radiusFm.toFixed(1)} fm)
                </span>
              </div>

              <div className="font-mono text-xs text-slate-300 max-w-sm">
                <span className="text-rose-400 font-bold">The Cathedral &amp; Fly Analogy: </span>
                If an atom were expanded to the size of a giant football stadium (diameter <InlineMath math="\sim 100\text{ m}" />), the nucleus would be a tiny grain of sand (<InlineMath math="\sim 1\text{ mm}" />) sitting at the center circle!
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Physics Insight Box */}
      <div className="rounded-xl border border-sky-500/20 bg-sky-950/20 p-4 text-xs text-sky-200 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white">Why Does Nuclear Density Never Change? </span>
          Notice in the formula <InlineMath math="\rho = \frac{M}{V} = \frac{A \cdot m_N}{\frac{4}{3}\pi R_0^3 A} = \frac{3 m_N}{4\pi R_0^3}" />, the mass number <InlineMath math="A" /> appears in the numerator (total mass) and in the denominator (total volume, since <InlineMath math="V \propto R^3 \propto A" />). The mass numbers cancel out identically! Consequently, nuclear matter behaves like an <strong>incompressible fluid droplet</strong>: whether you examine a light Lithium nucleus or a gargantuan Uranium nucleus, nucleons are packed with identical density!
        </div>
      </div>
    </div>
  );
};
export default NuclearSizeDensityLab;
