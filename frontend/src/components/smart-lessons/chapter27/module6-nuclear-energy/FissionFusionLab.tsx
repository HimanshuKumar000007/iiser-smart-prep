import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Flame, Split, Sliders, Layers, Info, CheckCircle, ShieldAlert, Zap } from 'lucide-react';

export const FissionFusionLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chain_reaction' | 'energy_comparison'>('chain_reaction');
  const [kFactor, setKFactor] = useState<number>(1.0);
  const [controlRodInsertion, setControlRodInsertion] = useState<number>(50); // percentage

  // Reactions generations for chain reaction
  // Gen 0: 1 fission
  // Gen 1: round(1 * k)
  // Gen 2: round(k^2)
  // Gen 3: round(k^3)
  // Gen 4: round(k^4)
  const gen0 = 1;
  const gen1 = Math.max(0, Math.round(gen0 * kFactor));
  const gen2 = Math.max(0, Math.round(gen1 * kFactor));
  const gen3 = Math.max(0, Math.round(gen2 * kFactor));
  const gen4 = Math.max(0, Math.round(gen3 * kFactor));
  const totalFissions = gen0 + gen1 + gen2 + gen3 + gen4;
  const totalEnergyMev = totalFissions * 200;

  // Reactor state
  let reactorState = 'Critical (Steady Power State)';
  let reactorBadge = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
  if (kFactor < 0.98) {
    reactorState = 'Subcritical (Dying Chain Reaction)';
    reactorBadge = 'text-sky-400 bg-sky-500/10 border-sky-500/30';
  } else if (kFactor > 1.02) {
    reactorState = 'Supercritical (Exponential Runaway)';
    reactorBadge = 'text-rose-400 bg-rose-500/10 border-rose-500/30';
  }

  // Auto-sync control rod insertion with k-factor for realism
  const handleControlRodChange = (val: number) => {
    setControlRodInsertion(val);
    // 0% rod insertion (withdrawn) -> k = 1.35
    // 50% rod insertion -> k = 1.00
    // 100% rod insertion (fully inserted) -> k = 0.70
    const calculatedK = 1.35 - (val / 100) * 0.65;
    setKFactor(parseFloat(calculatedK.toFixed(2)));
  };

  return (
    <div className="rounded-2xl border border-sky-500/30 bg-[#080C1F] p-5 sm:p-6 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-sky-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-400 uppercase">
              Simulation 27.06
            </span>
            <span className="text-xs font-semibold text-slate-300">
              Interactive Nuclear Energy &amp; Chain Reaction Lab
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1">
            Fission Chain Reactions vs. Thermonuclear Fusion
          </h3>
        </div>

        {/* View Mode Toggle */}
        <div className="flex rounded-lg bg-slate-900 border border-slate-800 p-1 self-start sm:self-auto font-mono text-xs">
          <button
            onClick={() => setActiveTab('chain_reaction')}
            className={`px-3 py-1 rounded-md transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'chain_reaction'
                ? 'bg-sky-500 text-white shadow font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Split className="w-3.5 h-3.5" />
            <span>Chain Reaction (k)</span>
          </button>
          <button
            onClick={() => setActiveTab('energy_comparison')}
            className={`px-3 py-1 rounded-md transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'energy_comparison'
                ? 'bg-sky-500 text-white shadow font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Fission vs. Fusion</span>
          </button>
        </div>
      </div>

      {activeTab === 'chain_reaction' ? (
        /* ── CHAIN REACTION & MULTIPLICATION FACTOR VIEW ── */
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Controls */}
            <div className="lg:col-span-5 space-y-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
              {/* Control Rod Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-amber-400 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    Cadmium / Boron Control Rod Insertion:
                  </span>
                  <span className="font-mono font-extrabold text-white text-xs bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    {controlRodInsertion}% Inserted
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={controlRodInsertion}
                  onChange={(e) => handleControlRodChange(parseInt(e.target.value, 10))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>0% (Withdrawn)</span>
                  <span>50% (Critical)</span>
                  <span>100% (SCRAM Shutdown)</span>
                </div>
              </div>

              {/* k Factor Readout */}
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400">Neutron Multiplication Factor (k):</span>
                  <span className="text-lg font-black text-white">{kFactor.toFixed(2)}</span>
                </div>
                <div className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold text-center border ${reactorBadge}`}>
                  {reactorState}
                </div>
              </div>

              {/* Mathematical Metrics */}
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Total Fissions (5 Gens):</span>
                  <span className="font-bold text-white">{totalFissions} nuclei</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Total Energy Released:</span>
                  <span className="font-bold text-amber-300">{totalEnergyMev} MeV</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Energy in Joules:</span>
                  <span className="font-bold text-emerald-300">
                    {(totalEnergyMev * 1.602e-13).toExponential(3)} J
                  </span>
                </div>
              </div>
            </div>

            {/* Visual Generational Growth Canvas */}
            <div className="lg:col-span-7 p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between min-h-[260px] space-y-3">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                Generational Neutron Tree Progression:
              </span>

              {/* Generations Display */}
              <div className="space-y-2.5">
                {[
                  { gen: 'Gen 0 (Trigger Neutron)', count: gen0, color: 'bg-sky-400' },
                  { gen: 'Gen 1', count: gen1, color: 'bg-indigo-400' },
                  { gen: 'Gen 2', count: gen2, color: 'bg-purple-400' },
                  { gen: 'Gen 3', count: gen3, color: 'bg-amber-400' },
                  { gen: 'Gen 4', count: gen4, color: 'bg-rose-500' },
                ].map((row, idx) => (
                  <div key={row.gen} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-slate-300">
                      <span>{row.gen}</span>
                      <span className="font-bold text-white">{row.count} fissions</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className={`h-full ${row.color} rounded-full transition-all duration-300`}
                        style={{ width: `${Math.min(100, (row.count / Math.max(1, gen4, 10)) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800 text-center">
                Formula: <InlineMath math="N_g = N_0 \cdot k^g" />. For commercial nuclear power, <InlineMath math="k = 1.0000" /> is meticulously maintained using delayed neutrons.
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ── FISSION VS FUSION COMPARISON VIEW ── */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            {/* Fission Card */}
            <div className="rounded-xl border border-sky-500/30 bg-slate-950/70 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                  <Split className="w-4 h-4" />
                  <span>Uranium-235 Fission</span>
                </span>
                <span className="text-[10px] rounded bg-sky-500/10 text-sky-300 px-2 py-0.5">
                  Heavy Splitting
                </span>
              </div>

              <div className="p-2.5 rounded bg-slate-900 border border-slate-800 text-[11px] text-center text-sky-200">
                <BlockMath math="{}^{235}_{92}\text{U} + {}^1_0\text{n} \longrightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3 \, {}^1_0\text{n} + 200\text{ MeV}" />
              </div>

              <div className="space-y-1.5 text-slate-300">
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Energy per Event:</span>
                  <span className="text-white font-bold">~200 MeV</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Mass of Reactant:</span>
                  <span className="text-white font-bold">236 u</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Energy Yield per amu:</span>
                  <span className="text-sky-300 font-bold">~0.85 MeV / amu</span>
                </div>
                <div className="flex justify-between py-1 bg-sky-950/30 p-2 rounded text-sky-200 font-bold">
                  <span>Energy per 1 kg Fuel:</span>
                  <span>~8.2 × 10¹³ J (20,000 tonnes Coal!)</span>
                </div>
              </div>
            </div>

            {/* Fusion Card */}
            <div className="rounded-xl border border-amber-500/30 bg-slate-950/70 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5 font-sans">
                  <Flame className="w-4 h-4" />
                  <span>Deuterium–Tritium Fusion</span>
                </span>
                <span className="text-[10px] rounded bg-amber-500/10 text-amber-300 px-2 py-0.5">
                  Light Coalescing
                </span>
              </div>

              <div className="p-2.5 rounded bg-slate-900 border border-slate-800 text-[11px] text-center text-amber-200">
                <BlockMath math="{}^2_1\text{H} + {}^3_1\text{H} \longrightarrow {}^4_2\text{He} + {}^1_0\text{n} + 17.6\text{ MeV}" />
              </div>

              <div className="space-y-1.5 text-slate-300">
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Energy per Event:</span>
                  <span className="text-white font-bold">~17.6 MeV</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Mass of Reactant:</span>
                  <span className="text-white font-bold">5 u</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Energy Yield per amu:</span>
                  <span className="text-amber-300 font-bold">~3.52 MeV / amu (4× Fission!)</span>
                </div>
                <div className="flex justify-between py-1 bg-amber-950/30 p-2 rounded text-amber-200 font-bold">
                  <span>Energy per 1 kg Fuel:</span>
                  <span>~3.4 × 10¹⁴ J (80,000 tonnes Coal!)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Physics Insight */}
      <div className="rounded-xl border border-sky-500/20 bg-sky-950/20 p-4 text-xs text-sky-200 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white">The Decisive Advantage of Fusion: </span>
          Although a single fission reaction produces much more absolute energy (<InlineMath math="\sim 200\text{ MeV}" />) than a single fusion reaction (<InlineMath math="17.6\text{ MeV}" />), fusion reactants are vastly lighter (<InlineMath math="5\text{ u}" /> vs <InlineMath math="236\text{ u}" />). Per unit mass of fuel consumed, <strong>fusion produces over four times more energy than fission</strong>, with no long-lived radioactive actinide waste and inexhaustible ocean-water fuel supplies!
        </div>
      </div>
    </div>
  );
};
export default FissionFusionLab;
