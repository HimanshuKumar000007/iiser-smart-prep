import React, { useState } from 'react';
import { Scale, Zap } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { computeFaradayDeposition, computeSeriesDepositionPair } from './chemElectrochemistryEngine';

interface MetalDepositionPreset {
  id: string;
  label: string;
  reaction: string;
  M: number;
  z: number;
}

const DEPOSITION_METALS: MetalDepositionPreset[] = [
  { id: 'Ag', label: 'Silver (Ag⁺ + e⁻ → Ag)', reaction: 'Ag⁺ + e⁻ → Ag', M: 107.87, z: 1 },
  { id: 'Cu', label: 'Copper (Cu²⁺ + 2e⁻ → Cu)', reaction: 'Cu²⁺ + 2e⁻ → Cu', M: 63.55, z: 2 },
  { id: 'Al', label: 'Aluminium (Al³⁺ + 3e⁻ → Al)', reaction: 'Al³⁺ + 3e⁻ → Al', M: 26.98, z: 3 },
  { id: 'Zn', label: 'Zinc (Zn²⁺ + 2e⁻ → Zn)', reaction: 'Zn²⁺ + 2e⁻ → Zn', M: 65.38, z: 2 },
];

export const Module10FaradayLaws: React.FC = () => {
  const [metalId, setMetalId] = useState<string>('Cu');
  const [currentA, setCurrentA] = useState<number>(2.0);
  const [timeS, setTimeS] = useState<number>(965);
  const [efficiencyPct, setEfficiencyPct] = useState<number>(100);

  const metal = DEPOSITION_METALS.find((m) => m.id === metalId) || DEPOSITION_METALS[1];
  const dep = computeFaradayDeposition({
    current_A: currentA,
    time_s: timeS,
    molarMass_g_mol: metal.M,
    z_electrons: metal.z,
    efficiency: efficiencyPct / 100,
  });

  const seriesPair = computeSeriesDepositionPair({
    charge_C: dep.charge_C * (efficiencyPct / 100),
    molarMass1_g_mol: 107.87,
    z1: 1,
    molarMass2_g_mol: 63.55,
    z2: 2,
  });

  return (
    <div className="space-y-6">
      {/* First and Second Laws */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          10.1 Quantitative Electrolysis: Faraday’s First &amp; Second Laws
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Because every mole of singly charged ions requires exactly <InlineMath math={String.raw`1\ \text{mol}\ e^-`} />, Michael Faraday’s two laws collapse into simple electron stoichiometry once we define the Faraday constant{' '}
          <InlineMath math={String.raw`F = N_A e = 96485\ \text{C mol}^{-1}`} />:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`Q = I \cdot t, \qquad n_{\text{moles deposited}} = \frac{Q_{\text{eff}}}{z\,F}, \qquad m = \frac{M}{z\,F} I t = Z\,I\,t`} />
          <p className="text-xs text-slate-400 text-center">
            <strong className="text-white">First Law:</strong> Mass <InlineMath math={String.raw`m \propto Q`} />.{' '}
            <strong className="text-white">Second Law:</strong> For the same charge <InlineMath math="Q" /> passed through cells in series,{' '}
            <InlineMath math={String.raw`\frac{m_1}{m_2} = \frac{E_1}{E_2} = \frac{M_1/z_1}{M_2/z_2}`} />.
          </p>
        </div>
      </section>

      {/* Interactive Lab 10: Faraday's Laws Mass Deposition Calculator */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 10
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Scale className="w-5 h-5 text-amber-400" />
            Faraday’s Laws Mass Deposition &amp; Series Cell Simulator
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-amber-300 font-mono uppercase block">Cathode Reaction</span>
            <select
              value={metalId}
              onChange={(e) => setMetalId(e.target.value)}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1.5 text-white"
            >
              {DEPOSITION_METALS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-300">Current I (A)</span>
              <span className="font-mono font-bold text-cyan-300">{currentA.toFixed(1)} A</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={15}
              step={0.5}
              value={currentA}
              onChange={(e) => setCurrentA(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-300">Time t (s)</span>
              <span className="font-mono font-bold text-emerald-300">{timeS} s</span>
            </div>
            <input
              type="range"
              min={60}
              max={7200}
              step={5}
              value={timeS}
              onChange={(e) => setTimeS(parseInt(e.target.value, 10))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-300">Current Efficiency</span>
              <span className="font-mono font-bold text-amber-300">{efficiencyPct}%</span>
            </div>
            <input
              type="range"
              min={20}
              max={100}
              step={5}
              value={efficiencyPct}
              onChange={(e) => setEfficiencyPct(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <div className="text-slate-400 font-mono">Total Charge Q = It</div>
            <div className="text-lg font-bold font-mono text-white mt-1">
              {dep.charge_C.toFixed(1)} C
            </div>
            <div className="text-[11px] text-cyan-300 font-mono">
              {dep.faradays_F.toFixed(4)} F passed
            </div>
          </div>

          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <div className="text-slate-400 font-mono">Equivalent Wt (M/z)</div>
            <div className="text-lg font-bold font-mono text-amber-300 mt-1">
              {dep.equivalentWeight_g_eq.toFixed(2)} g/eq
            </div>
            <div className="text-[11px] text-slate-400 font-mono">z = {metal.z} e⁻</div>
          </div>

          <div className="rounded-xl bg-[#040711] border border-emerald-500/25 p-3.5">
            <div className="text-emerald-300 font-mono">Moles Deposited</div>
            <div className="text-lg font-bold font-mono text-emerald-300 mt-1">
              {dep.molesDeposited.toFixed(5)} mol
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              {efficiencyPct}% effective
            </div>
          </div>

          <div className="rounded-xl bg-[#040711] border border-amber-500/35 p-3.5">
            <div className="text-amber-300 font-mono">Mass Plated (m)</div>
            <div className="text-xl font-extrabold font-mono text-white mt-1">
              {dep.massDeposited_g.toFixed(4)} g
            </div>
            <div className="text-[11px] text-slate-400 font-mono">{metal.id}(s)</div>
          </div>
        </div>

        {/* Series Comparison Banner */}
        <div className="rounded-xl bg-[#050916] border border-cyan-500/20 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-300 flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-cyan-300" />
            <strong className="text-white">Series Check (Ag⁺/Ag vs Cu²⁺/Cu at {dep.effectiveFaradays_F.toFixed(4)} F):</strong>{' '}
            m(Ag) = {seriesPair.mass1_g.toFixed(4)} g vs m(Cu) = {seriesPair.mass2_g.toFixed(4)} g
          </span>
          <span className="font-mono text-cyan-300 font-bold">
            m(Ag)/m(Cu) = {seriesPair.massRatio_1_over_2.toFixed(3)} = E(Ag)/E(Cu)
          </span>
        </div>
      </section>

      {/* Worked Example #4 (4 of 4 max in Chapter 11) */}
      <SolvedExampleCard
        title="Worked Example 4: Mass of Copper Plated by Steady Electrolysis Current"
        principle="Faraday’s First Law of Electrolysis"
        problem="A CuSO₄ solution is electrolysed for 965 s using a steady current of 2.0 A. Calculate the mass of copper deposited at the cathode (M_Cu = 63.55 g mol⁻¹, F = 96485 C mol⁻¹)."
        steps={[
          {
            label: 'Total Charge Passed',
            content: String.raw`Q = I \cdot t = 2.0\ \text{A} \times 965\ \text{s} = 1930\ \text{C}`,
          },
          {
            label: 'Moles of Copper Reduced (z = 2 for Cu²⁺ + 2e⁻ → Cu)',
            content: String.raw`n_{\text{Cu}} = \frac{Q}{z\,F} = \frac{1930}{2 \times 96485} = 0.01000\ \text{mol}`,
          },
          {
            label: 'Mass Deposited',
            content: String.raw`m_{\text{Cu}} = n_{\text{Cu}} \times M_{\text{Cu}} = 0.01000 \times 63.55 = 0.6356\ \text{g}`,
          },
        ]}
        answer="0.6356 g of copper plated at the cathode"
        insight="Notice that 1 F (= 96485 C) deposits 1 mol Ag, 0.5 mol Cu, or 1/3 mol Al—always one gram-equivalent of substance."
      />
    </div>
  );
};
