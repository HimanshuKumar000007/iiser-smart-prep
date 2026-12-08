import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Layers, Thermometer, Info, CheckCircle, Zap } from 'lucide-react';

interface MaterialType {
  id: string;
  name: string;
  category: 'Metal' | 'Semiconductor' | 'Insulator';
  egEv: number;
  resistivityStr: string;
  color: string;
  description: string;
}

const MATERIALS: MaterialType[] = [
  {
    id: 'copper',
    name: 'Copper (Metal)',
    category: 'Metal',
    egEv: 0,
    resistivityStr: '~1.7 × 10⁻⁸ Ω·m',
    color: '#f97316',
    description: 'Conduction and valence bands overlap; massive density of free electrons available even at 0 K.',
  },
  {
    id: 'silicon',
    name: 'Silicon (Semiconductor)',
    category: 'Semiconductor',
    egEv: 1.12,
    resistivityStr: '~2.3 × 10³ Ω·m (pure at 300 K)',
    color: '#38bdf8',
    description: 'Moderate band gap of 1.12 eV at 300 K. Thermal energy excites electron-hole pairs across the gap.',
  },
  {
    id: 'germanium',
    name: 'Germanium (Semiconductor)',
    category: 'Semiconductor',
    egEv: 0.66,
    resistivityStr: '~0.46 Ω·m (pure at 300 K)',
    color: '#a78bfa',
    description: 'Smaller band gap of 0.66 eV yields higher intrinsic conductivity at room temperature than Silicon.',
  },
  {
    id: 'diamond',
    name: 'Diamond (Insulator)',
    category: 'Insulator',
    egEv: 5.4,
    resistivityStr: '> 10¹¹ Ω·m',
    color: '#e2e8f0',
    description: 'Huge band gap of 5.4 eV (> 3 eV). Thermal energy at 300 K is completely inadequate to promote electrons.',
  },
];

export const EnergyBandLab: React.FC = () => {
  const [selectedMatId, setSelectedMatId] = useState<string>('silicon');
  const [temperatureK, setTemperatureK] = useState<number>(300);

  const mat = MATERIALS.find((m) => m.id === selectedMatId) || MATERIALS[1];

  // Thermal energy k_B * T in eV
  // k_B = 8.617333262e-5 eV/K
  const kbTEv = 8.61733e-5 * temperatureK;

  // Approximate relative carrier generation factor: exp(-Eg / (2 * k_B * T))
  let carrierFactor = 0;
  if (mat.egEv === 0) {
    carrierFactor = 1.0;
  } else if (temperatureK === 0) {
    carrierFactor = 0;
  } else {
    carrierFactor = Math.min(1.0, Math.exp(-mat.egEv / (2 * kbTEv)));
  }

  // Visual promoted electrons count in conduction band (out of 14)
  const promotedCount = mat.egEv === 0
    ? 14
    : temperatureK === 0
    ? 0
    : Math.max(0, Math.min(14, Math.round(14 * Math.pow(carrierFactor / 0.05, 0.4))));

  // Cutoff wavelength in nm for absorption
  const lambdaThresholdNm = mat.egEv > 0 ? (1239.84 / mat.egEv).toFixed(1) : 'Continuous';

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-[#080C1F] p-5 sm:p-6 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-400 uppercase">
              Simulation 28.01
            </span>
            <span className="text-xs font-semibold text-slate-300">
              Interactive Energy Band &amp; Conductivity Explorer
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1">
            Energy Bands, Forbidden Gap (<InlineMath math="E_g" />) &amp; Thermal Excitation
          </h3>
        </div>

        {/* Category Badge */}
        <div className="px-3 py-1 rounded-xl text-xs font-mono font-bold bg-slate-900 border border-slate-800 self-start sm:self-auto text-amber-300">
          {mat.category}: <InlineMath math={mat.egEv === 0 ? "E_g = 0\\text{ eV}" : `E_g = ${mat.egEv}\\text{ eV}`} />
        </div>
      </div>

      {/* Preset Material Selector */}
      <div className="space-y-1.5">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          Select Material Category:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {MATERIALS.map((m) => {
            const isSelected = m.id === selectedMatId;
            return (
              <button
                key={m.id}
                onClick={() => setSelectedMatId(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/30 border border-amber-400'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                {m.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls & Interactive Visualization Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
          {/* Temperature Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-amber-400 flex items-center gap-1.5">
                <Thermometer className="w-4 h-4 text-amber-400" />
                Lattice Temperature (T):
              </span>
              <span className="font-mono font-extrabold text-white text-xs bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                {temperatureK} K ({temperatureK - 273}°C)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="500"
              step="10"
              value={temperatureK}
              onChange={(e) => setTemperatureK(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>0 K (Absolute Zero)</span>
              <span>300 K (Room Temp)</span>
              <span>500 K (Heated)</span>
            </div>
          </div>

          {/* Quick Temperature Presets */}
          <div className="flex gap-2 text-[11px] font-mono">
            <button
              onClick={() => setTemperatureK(0)}
              className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 cursor-pointer"
            >
              0 K (Pure Insulator)
            </button>
            <button
              onClick={() => setTemperatureK(300)}
              className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-amber-300 cursor-pointer"
            >
              300 K (Standard)
            </button>
            <button
              onClick={() => setTemperatureK(450)}
              className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-rose-300 cursor-pointer"
            >
              450 K (High Thermal)
            </button>
          </div>

          {/* Live Physics Parameters */}
          <div className="space-y-2 pt-2 border-t border-slate-800 text-xs font-mono">
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Band Gap (<InlineMath math="E_g" />):</span>
              <span className="font-bold text-amber-300">
                {mat.egEv === 0 ? '0 eV (Overlap)' : `${mat.egEv} eV`}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Thermal Energy (<InlineMath math="k_B T" />):</span>
              <span className="font-bold text-sky-300">
                {kbTEv.toFixed(4)} eV (~{(kbTEv * 1000).toFixed(1)} meV)
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Optical Absorption Cutoff:</span>
              <span className="font-bold text-purple-300">
                {mat.egEv > 0 ? `${lambdaThresholdNm} nm` : 'All Wavelengths'}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Nominal Resistivity:</span>
              <span className="font-bold text-emerald-300">{mat.resistivityStr}</span>
            </div>
          </div>
        </div>

        {/* Visual Energy Band Diagram Canvas */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-4">
          <div className="w-full max-w-[380px] space-y-2">
            {/* Conduction Band (Top) */}
            <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-500/40 relative">
              <div className="flex justify-between items-center text-xs font-mono mb-2">
                <span className="font-bold text-sky-300">CONDUCTION BAND (<InlineMath math="E \ge E_C" />)</span>
                <span className="text-[10px] text-sky-400">
                  {promotedCount} Mobile Electrons
                </span>
              </div>
              <div className="min-h-[38px] flex flex-wrap items-center gap-2 p-1.5 rounded-lg bg-slate-950/80 border border-slate-800">
                {Array.from({ length: promotedCount }).map((_, i) => (
                  <div
                    key={`cb-e-${i}`}
                    className="w-3.5 h-3.5 rounded-full bg-sky-400 shadow-md shadow-sky-400/80 animate-pulse"
                    title="Conduction Band Free Electron"
                  />
                ))}
                {promotedCount === 0 && (
                  <span className="text-[10px] font-mono text-slate-400 italic">
                    Empty at 0 K (Zero mobile electrons)
                  </span>
                )}
              </div>
            </div>

            {/* Forbidden Energy Gap (Middle) */}
            <div className="py-2 px-3 rounded-xl bg-slate-900/60 border border-dashed border-amber-500/40 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-amber-300 font-bold">
                  {mat.egEv === 0 ? 'BANDS OVERLAP (E_g = 0 eV)' : `FORBIDDEN GAP: E_g = ${mat.egEv} eV`}
                </span>
              </div>
              {mat.egEv > 0 && (
                <span className="text-[10px] text-slate-400">
                  {temperatureK === 0 ? 'Impasse at 0 K' : `${(mat.egEv / Math.max(0.001, kbTEv)).toFixed(0)} × k_B T`}
                </span>
              )}
            </div>

            {/* Valence Band (Bottom) */}
            <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/40 relative">
              <div className="flex justify-between items-center text-xs font-mono mb-2">
                <span className="font-bold text-indigo-300">VALENCE BAND (<InlineMath math="E \le E_V" />)</span>
                <span className="text-[10px] text-indigo-400">
                  {mat.egEv === 0 ? 'Partially Full' : `${14 - promotedCount} Bound Electrons, ${promotedCount} Holes`}
                </span>
              </div>
              <div className="min-h-[38px] flex flex-wrap items-center gap-2 p-1.5 rounded-lg bg-slate-950/80 border border-slate-800">
                {/* Bound electrons */}
                {Array.from({ length: Math.max(0, 14 - promotedCount) }).map((_, i) => (
                  <div
                    key={`vb-e-${i}`}
                    className="w-3.5 h-3.5 rounded-full bg-indigo-500 shadow-sm shadow-indigo-500"
                    title="Valence Band Bound Electron"
                  />
                ))}
                {/* Left-behind holes */}
                {Array.from({ length: promotedCount }).map((_, i) => (
                  <div
                    key={`vb-h-${i}`}
                    className="w-3.5 h-3.5 rounded-full border-2 border-rose-400 bg-rose-950/40"
                    title="Valence Band Positive Hole"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="text-[11px] font-mono text-slate-400 flex items-center justify-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              Electron (<InlineMath math="e^-" />)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border border-rose-400" />
              Hole (<InlineMath math="h^+" />)
            </span>
          </div>
        </div>
      </div>

      {/* Physics Concept Takeaways */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-950/20 p-4 text-xs text-amber-200 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white">The Crucial Contrast in Temperature Coefficients: </span>
          In metals (Copper), the density of free conduction electrons is already fixed and huge (<InlineMath math="\sim 10^{28}\text{ m}^{-3}" />). Increasing temperature simply increases thermal lattice vibrations (phonons), which impedes electron drift and causes resistance to rise (<strong>positive temperature coefficient</strong>, <InlineMath math="\alpha > 0" />). In semiconductors (Silicon, Germanium), raising temperature exponentially generates new electron-hole pairs, which drastically increases conductivity and causes resistance to drop (<strong>negative temperature coefficient</strong>, <InlineMath math="\alpha < 0" />).
        </div>
      </div>
    </div>
  );
};
export default EnergyBandLab;
