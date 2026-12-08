import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { Atom, Sliders, RefreshCw, Info, Layers, CheckCircle } from 'lucide-react';

interface PresetNuclide {
  name: string;
  symbol: string;
  z: number;
  n: number;
  category: string;
}

const PRESET_NUCLIDES: PresetNuclide[] = [
  { name: 'Protium', symbol: 'H-1', z: 1, n: 0, category: 'Stable' },
  { name: 'Deuterium', symbol: 'H-2', z: 1, n: 1, category: 'Stable' },
  { name: 'Helium-4', symbol: 'He-4', z: 2, n: 2, category: 'Doubly Magic' },
  { name: 'Carbon-12', symbol: 'C-12', z: 6, n: 6, category: 'Reference Standard' },
  { name: 'Carbon-14', symbol: 'C-14', z: 6, n: 8, category: 'Beta Emitter' },
  { name: 'Oxygen-16', symbol: 'O-16', z: 8, n: 8, category: 'Doubly Magic' },
  { name: 'Iron-56', symbol: 'Fe-56', z: 26, n: 30, category: 'Peak Stability' },
  { name: 'Gold-197', symbol: 'Au-197', z: 79, n: 118, category: 'Stable Heavy' },
  { name: 'Uranium-235', symbol: 'U-235', z: 92, n: 143, category: 'Fissile' },
];

export const NuclearCompositionLab: React.FC = () => {
  const [z, setZ] = useState<number>(6);
  const [n, setN] = useState<number>(6);

  const a = z + n;
  const nzRatio = z > 0 ? (n / z).toFixed(3) : '0';
  const nuclearChargeCoulomb = (z * 1.602176634e-19).toExponential(3);
  const approxMassKg = (a * 1.660539e-27).toExponential(4);

  const applyPreset = (preset: PresetNuclide) => {
    setZ(preset.z);
    setN(preset.n);
  };

  const getElementSymbol = (atomicZ: number): string => {
    const symbols = [
      '', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne',
      'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca',
      'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn',
      'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr', 'Rb', 'Sr', 'Y', 'Zr',
      'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn',
      'Sb', 'Te', 'I', 'Xe', 'Cs', 'Ba', 'La', 'Ce', 'Pr', 'Nd',
      'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb',
      'Lu', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg',
      'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th',
      'Pa', 'U'
    ];
    return symbols[atomicZ] || `Z${atomicZ}`;
  };

  const symbol = getElementSymbol(z);

  // Generate visual nucleons (subsampled if A is large for clean responsive rendering)
  const displayProtons = Math.min(z, 28);
  const displayNeutrons = Math.min(n, 32);

  // Stability assessment
  let stabilityStatus = 'Stable Valley Nucli';
  let badgeColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
  const ratioNum = parseFloat(nzRatio);

  if (z <= 20) {
    if (Math.abs(ratioNum - 1.0) < 0.15) {
      stabilityStatus = 'Highly Stable (N ≈ Z)';
      badgeColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    } else if (ratioNum > 1.2) {
      stabilityStatus = 'Neutron-Rich (β⁻ Emitter)';
      badgeColor = 'text-sky-400 bg-sky-500/10 border-sky-500/30';
    } else {
      stabilityStatus = 'Proton-Rich (β⁺ / EC Emitter)';
      badgeColor = 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    }
  } else if (z <= 82) {
    if (ratioNum >= 1.2 && ratioNum <= 1.55) {
      stabilityStatus = 'Stable Valley of Stability';
      badgeColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    } else if (ratioNum > 1.55) {
      stabilityStatus = 'Neutron-Rich (β⁻ Emitter)';
      badgeColor = 'text-sky-400 bg-sky-500/10 border-sky-500/30';
    } else {
      stabilityStatus = 'Proton-Rich (β⁺ / EC Emitter)';
      badgeColor = 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    }
  } else {
    stabilityStatus = 'Superheavy Alpha / Fission Unstable';
    badgeColor = 'text-amber-400 bg-amber-500/10 border-amber-500/30';
  }

  return (
    <div className="rounded-2xl border border-sky-500/30 bg-[#080C1F] p-5 sm:p-6 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-sky-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-400 uppercase">
              Simulation 27.01
            </span>
            <span className="text-xs font-semibold text-slate-300">
              Interactive Nuclear Composition &amp; Nuclide Explorer
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1">
            Nucleon Configuration &amp; Species Classification
          </h3>
        </div>

        {/* Status Badge */}
        <div className={`px-3 py-1 rounded-xl text-xs font-mono font-bold border ${badgeColor} self-start sm:self-auto`}>
          {stabilityStatus}
        </div>
      </div>

      {/* Preset Quick Selectors */}
      <div className="space-y-1.5">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-sky-400" />
          Benchmark IISER Nuclide Presets:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PRESET_NUCLIDES.map((preset) => {
            const isSelected = preset.z === z && preset.n === n;
            return (
              <button
                key={preset.symbol}
                onClick={() => applyPreset(preset)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
                  isSelected
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30 border border-sky-400'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                {preset.symbol}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Sliders & Canvas Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-5 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
          {/* Z Slider (Protons) */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-rose-400 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block shadow-sm shadow-rose-500" />
                Atomic Number (Protons, Z):
              </span>
              <span className="font-mono font-extrabold text-white text-sm bg-rose-950/40 px-2 py-0.5 rounded border border-rose-500/30">
                {z}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="92"
              value={z}
              onChange={(e) => setZ(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>Z = 1 (H)</span>
              <span>Z = 26 (Fe)</span>
              <span>Z = 92 (U)</span>
            </div>
          </div>

          {/* N Slider (Neutrons) */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-sky-400 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block shadow-sm shadow-sky-400" />
                Neutron Number (Neutrons, N):
              </span>
              <span className="font-mono font-extrabold text-white text-sm bg-sky-950/40 px-2 py-0.5 rounded border border-sky-500/30">
                {n}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="146"
              value={n}
              onChange={(e) => setN(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>N = 0 (Protium)</span>
              <span>N = 30 (Fe-56)</span>
              <span>N = 146 (U-238)</span>
            </div>
          </div>

          {/* Live Mathematical Summary */}
          <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Mass Number (<InlineMath math="A = Z + N" />):</span>
              <span className="font-mono font-bold text-amber-300">{a} nucleons</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Neutron-to-Proton Ratio (<InlineMath math="N/Z" />):</span>
              <span className="font-mono font-bold text-sky-300">{nzRatio}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Net Nuclear Charge:</span>
              <span className="font-mono font-bold text-rose-300">+{z}e ({nuclearChargeCoulomb} C)</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Nominal Mass:</span>
              <span className="font-mono font-bold text-emerald-300">~{a} u ({approxMassKg} kg)</span>
            </div>
          </div>
        </div>

        {/* Visual Nuclear Cluster Canvas */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center p-4 rounded-xl bg-slate-950/80 border border-slate-800 min-h-[300px] relative overflow-hidden">
          {/* Background Grid & Central Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-950/30 via-slate-950/80 to-slate-950 -z-10" />

          {/* Standard Nuclear Notation Stamp */}
          <div className="absolute top-3 left-4 flex items-center gap-1 font-mono">
            <div className="flex flex-col text-right text-xs font-bold leading-tight">
              <span className="text-amber-400">{a}</span>
              <span className="text-rose-400">{z}</span>
            </div>
            <span className="text-3xl font-black text-white ml-0.5 tracking-tight">{symbol}</span>
            <span className="text-xs font-bold text-sky-400 self-end ml-1.5 pb-0.5">
              ({n} neutrons)
            </span>
          </div>

          {/* Simulated Nucleon Cluster */}
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center mt-6">
            {/* Strong Nuclear Force Binding Aura */}
            <div
              className="absolute rounded-full border border-sky-500/20 bg-sky-500/5 animate-pulse"
              style={{
                width: `${Math.min(220, 80 + a * 1.1)}px`,
                height: `${Math.min(220, 80 + a * 1.1)}px`,
              }}
            />

            {/* Repulsive Coulomb Electric Field Rings */}
            <div
              className="absolute rounded-full border border-dashed border-rose-500/20"
              style={{
                width: `${Math.min(240, 100 + z * 1.3)}px`,
                height: `${Math.min(240, 100 + z * 1.3)}px`,
              }}
            />

            {/* Nucleon Cluster Points */}
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-1 max-w-[190px]">
              {Array.from({ length: displayProtons }).map((_, i) => (
                <div
                  key={`p-${i}`}
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-tr from-rose-600 to-rose-400 shadow-md shadow-rose-600/50 flex items-center justify-center text-[8px] font-bold font-mono text-white select-none transition-all duration-300"
                  title={`Proton #${i + 1} (Charge: +1e)`}
                >
                  +
                </div>
              ))}
              {Array.from({ length: displayNeutrons }).map((_, i) => (
                <div
                  key={`n-${i}`}
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-tr from-sky-600 to-sky-400 shadow-md shadow-sky-600/50 flex items-center justify-center text-[7px] font-bold font-mono text-slate-100 select-none transition-all duration-300"
                  title={`Neutron #${i + 1} (Charge: 0)`}
                >
                  n
                </div>
              ))}
            </div>
          </div>

          {/* Canvas Subtitle / Legend */}
          <div className="flex items-center gap-4 text-[11px] font-mono mt-3 text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              Proton (<InlineMath math="p, +1e" />)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              Neutron (<InlineMath math="n, 0" />)
            </span>
            <span className="text-[10px] text-slate-400">
              {a > 60 ? `(Cluster scaled for visibility)` : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Physics Insights Callout */}
      <div className="rounded-xl border border-sky-500/20 bg-sky-950/20 p-4 text-xs text-sky-200 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white">IISER Concept Connection: </span>
          Notice that for light stable nuclei (<InlineMath math="Z \le 20" />), the stable ratio is almost strictly <InlineMath math="N/Z \approx 1" /> (e.g. <InlineMath math="{}^4_2\text{He}, {}^{12}_6\text{C}, {}^{16}_8\text{O}, {}^{40}_{20}\text{Ca}" />). As <InlineMath math="Z" /> grows past 20, the cumulative long-range Coulomb repulsion between all pairs of protons (<InlineMath math="\sim Z(Z-1)/2" /> pairs) grows quadratically. To dilute this electrostatic repulsion and maintain binding, the nucleus requires excess neutrons, pushing the stable ratio toward <InlineMath math="N/Z \approx 1.5 - 1.6" /> for heavy elements like Gold (<InlineMath math="{}^{197}_{79}\text{Au}" />) and Lead (<InlineMath math="{}^{208}_{82}\text{Pb}" />).
        </div>
      </div>
    </div>
  );
};
export default NuclearCompositionLab;
