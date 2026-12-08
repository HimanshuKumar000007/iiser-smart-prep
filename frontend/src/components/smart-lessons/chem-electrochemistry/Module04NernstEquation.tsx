import React, { useState } from 'react';
import { Sliders, Compass, Sparkles } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  computeNernstCell,
  computeElectrolyteConcentrationCell,
  computeHydrogenElectrodePotential,
  nernstSlopeV,
} from './chemElectrochemistryEngine';

type NernstLabTab = 'daniell' | 'concentration' | 'hydrogen';

export const Module04NernstEquation: React.FC = () => {
  const [labTab, setLabTab] = useState<NernstLabTab>('daniell');

  // Daniell / General Cell Nernst State
  const [E0Cell, setE0Cell] = useState<number>(1.10);
  const [nElectrons, setNElectrons] = useState<number>(2);
  const [concZn2, setConcZn2] = useState<number>(0.10);
  const [concCu2, setConcCu2] = useState<number>(1.00);
  const [tempK, setTempK] = useState<number>(298.15);

  // Concentration Cell State
  const [concZ, setConcZ] = useState<number>(2);
  const [aAnode, setAAnode] = useState<number>(0.001);
  const [aCathode, setACathode] = useState<number>(0.10);

  // Hydrogen Electrode State
  const [pH, setPH] = useState<number>(7.0);
  const [pH2, setPH2] = useState<number>(1.0);

  const Q_daniell = Math.max(1e-12, concZn2) / Math.max(1e-12, concCu2);
  const nernstResult = computeNernstCell({
    E0_cell_V: E0Cell,
    n: nElectrons,
    Q: Q_daniell,
    T_K: tempK,
  });

  const concResult = computeElectrolyteConcentrationCell({
    z: concZ,
    a_anode: aAnode,
    a_cathode: aCathode,
    T_K: tempK,
  });

  const E_H2 = computeHydrogenElectrodePotential({ pH, pH2_bar: pH2, T_K: tempK });
  const slopeV = nernstSlopeV(tempK);

  return (
    <div className="space-y-6">
      {/* Derivation from Thermodynamics */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Sparkles className="w-4 h-4" />
          4.1 Thermodynamic Derivation of the Nernst Equation
        </div>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Standard potentials apply strictly when all dissolved ions have unit activity (<InlineMath math="a = 1" />) and gases sit at <InlineMath math={String.raw`1\ \text{bar}`} />. Combining the reaction isotherm from Thermodynamics (Chapter 07) with{' '}
          <InlineMath math={String.raw`\Delta_r G = -nFE_{\text{cell}}`} /> gives the exact Nernst equation immediately:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`\Delta_r G = \Delta_r G^\circ + RT\ln Q \implies -nFE_{\text{cell}} = -nFE^\circ_{\text{cell}} + RT\ln Q`} />
          <BlockMath math={String.raw`E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{RT}{nF}\ln Q = E^\circ_{\text{cell}} - \frac{2.303\,RT}{nF}\log_{10} Q`} />
          <p className="text-xs text-cyan-300 text-center font-mono">
            At 298.15 K: 2.303 RT / F = 0.05916 V (often rounded to 0.059 V or 0.0591 V)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-[#050916] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-amber-300">
              Pure Solids &amp; Liquids in Q
            </div>
            <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
              Activities of pure solid electrodes (<InlineMath math={String.raw`\text{Zn}(s), \text{Cu}(s)`} />) and pure solvent water (<InlineMath math={String.raw`\text{H}_2\text{O}(l)`} />) equal <InlineMath math="1" /> and are omitted from <InlineMath math="Q" />. For the Daniell cell,{' '}
              <InlineMath math={String.raw`Q = [\text{Zn}^{2+}] / [\text{Cu}^{2+}]`} />.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#050916] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-cyan-300">
              Concentration Cells (E°_cell = 0)
            </div>
            <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
              Two identical electrodes in solutions of different activity give <InlineMath math={String.raw`E^\circ_{\text{cell}} = 0`} />, yet spontaneous mixing drives current from the dilute anode compartment (<InlineMath math={String.raw`a_{\text{dil}}`} />) to the concentrated cathode compartment (<InlineMath math={String.raw`a_{\text{conc}}`} />):{' '}
              <InlineMath math={String.raw`E_{\text{cell}} = \frac{0.05916}{n}\log_{10}\!\left(\frac{a_{\text{conc}}}{a_{\text{dil}}}\right)`} />.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 04: Dynamic Nernst Equation & Concentration Cell Studio */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory 04
            </span>
            <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
              <Sliders className="w-5 h-5 text-amber-400" />
              Dynamic Nernst Equation &amp; Concentration Cell Calculator
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#050814] border border-white/10">
            {[
              { id: 'daniell' as NernstLabTab, label: 'General / Daniell Cell' },
              { id: 'concentration' as NernstLabTab, label: 'Concentration Cell' },
              { id: 'hydrogen' as NernstLabTab, label: 'H₂ / pH Electrode' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setLabTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  labTab === t.id ? 'bg-amber-500 text-black' : 'text-white/65 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Temperature bar shared */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-300">
            Temperature <InlineMath math="T" />: <strong className="font-mono text-cyan-300">{tempK.toFixed(2)} K</strong>{' '}
            <span className="text-slate-500">| Nernst slope 2.303 RT/F = {slopeV.toFixed(5)} V</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={273.15}
              max={373.15}
              step={1}
              value={tempK}
              onChange={(e) => setTempK(parseFloat(e.target.value))}
              className="w-36 accent-cyan-400 cursor-pointer"
            />
            <button
              type="button"
              onClick={() => setTempK(298.15)}
              className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-[11px] font-mono text-slate-300 cursor-pointer"
            >
              298.15 K
            </button>
          </div>
        </div>

        {labTab === 'daniell' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="text-slate-400 block">Standard E°_cell (V)</span>
                  <input
                    type="number"
                    step="0.05"
                    value={E0Cell}
                    onChange={(e) => setE0Cell(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 font-mono text-white"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-slate-400 block">Electrons n</span>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    step={1}
                    value={nElectrons}
                    onChange={(e) => setNElectrons(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 font-mono text-white"
                  />
                </label>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-rose-300">Anode Product [Zn²⁺] (M)</span>
                  <span className="font-mono text-white">{concZn2.toFixed(4)} M</span>
                </div>
                <input
                  type="range"
                  min={-4}
                  max={1}
                  step={0.1}
                  value={Math.log10(concZn2)}
                  onChange={(e) => setConcZn2(Math.pow(10, parseFloat(e.target.value)))}
                  className="w-full accent-rose-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-emerald-300">Cathode Reactant [Cu²⁺] (M)</span>
                  <span className="font-mono text-white">{concCu2.toFixed(4)} M</span>
                </div>
                <input
                  type="range"
                  min={-4}
                  max={1}
                  step={0.1}
                  value={Math.log10(concCu2)}
                  onChange={(e) => setConcCu2(Math.pow(10, parseFloat(e.target.value)))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="rounded-xl bg-[#040711] border border-amber-500/25 p-4 flex flex-col justify-between space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-[11px] font-mono text-slate-400">Reaction Quotient Q</div>
                  <div className="text-lg font-bold font-mono text-cyan-300">
                    {Q_daniell < 0.01 || Q_daniell > 1000
                      ? Q_daniell.toExponential(2)
                      : Q_daniell.toFixed(3)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-400">Nernst Shift</div>
                  <div className="text-lg font-bold font-mono text-amber-300">
                    {nernstResult.nernstShift_V >= 0 ? '+' : ''}
                    {nernstResult.nernstShift_V.toFixed(5)} V
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10">
                <div className="text-[11px] font-mono uppercase text-slate-400">
                  Live Nonstandard Cell Potential E_cell
                </div>
                <div
                  className={`text-2xl font-extrabold font-mono mt-0.5 ${
                    nernstResult.spontaneous ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {nernstResult.E_cell_V >= 0 ? '+' : ''}
                  {nernstResult.E_cell_V.toFixed(5)} V
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Δ_rG = {nernstResult.deltaG_kJ_mol.toFixed(2)} kJ/mol ({nernstResult.direction})
                </div>
              </div>
            </div>
          </div>
        )}

        {labTab === 'concentration' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Ion valency z (M^z+/M)</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setConcZ(val)}
                      className={`px-2.5 py-1 rounded font-mono cursor-pointer border ${
                        concZ === val
                          ? 'bg-amber-500 text-black border-amber-400 font-bold'
                          : 'bg-white/5 text-slate-300 border-white/10'
                      }`}
                    >
                      z={val}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-slate-400">Anode activity a_anode (M): {aAnode}</span>
                <input
                  type="range"
                  min={-4}
                  max={0}
                  step={0.1}
                  value={Math.log10(aAnode)}
                  onChange={(e) => setAAnode(Number(Math.pow(10, parseFloat(e.target.value)).toPrecision(3)))}
                  className="w-full accent-rose-400 cursor-pointer"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-slate-400">Cathode activity a_cathode (M): {aCathode}</span>
                <input
                  type="range"
                  min={-4}
                  max={0}
                  step={0.1}
                  value={Math.log10(aCathode)}
                  onChange={(e) => setACathode(Number(Math.pow(10, parseFloat(e.target.value)).toPrecision(3)))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </label>
            </div>

            <div className="rounded-xl bg-[#040711] border border-cyan-500/25 p-4 flex flex-col justify-between space-y-2">
              <div className="text-xs font-mono text-slate-400">
                M | M^{concZ}+ ({aAnode} M) || M^{concZ}+ ({aCathode} M) | M
              </div>
              <div className="text-2xl font-extrabold font-mono text-emerald-300">
                E_cell = {concResult.E_cell_V >= 0 ? '+' : ''}
                {concResult.E_cell_V.toFixed(5)} V
              </div>
              <div className="text-xs text-slate-300">
                {concResult.spontaneous
                  ? 'Spontaneous forward because a_cathode > a_anode: dilution equilibrium drives ions from cathode to anode.'
                  : Math.abs(concResult.E_cell_V) < 1e-7
                  ? 'Equal activities give E_cell = 0.00000 V (already at equilibrium).'
                  : 'Negative EMF: reverse roles so the more dilute compartment is the anode.'}
              </div>
            </div>
          </div>
        )}

        {labTab === 'hydrogen' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-300">Solution pH</span>
                  <span className="font-mono font-bold text-amber-300">pH = {pH.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={14}
                  step={0.5}
                  value={pH}
                  onChange={(e) => setPH(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-300">Hydrogen Gas Pressure p(H₂) (bar)</span>
                  <span className="font-mono font-bold text-cyan-300">{pH2.toFixed(2)} bar</span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={5.0}
                  step={0.1}
                  value={pH2}
                  onChange={(e) => setPH2(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="rounded-xl bg-[#040711] border border-amber-500/25 p-4 flex flex-col justify-between space-y-2">
              <div className="text-xs font-mono text-slate-400">
                2H⁺(aq) + 2e⁻ → H₂(g, {pH2.toFixed(2)} bar)
              </div>
              <div className="text-2xl font-extrabold font-mono text-cyan-300">
                E(H⁺/H₂) = {E_H2 >= 0 ? '+' : ''}
                {E_H2.toFixed(5)} V
              </div>
              <div className="text-xs text-slate-300 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-amber-300 shrink-0" />
                At neutral water (pH 7, 1 bar H₂, 298.15 K), E(H⁺/H₂) ≈ −0.414 V — demonstrating how pH meters measure hydrogen activity potentiometrically.
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Worked Example #1 (1 of 4 max in Chapter 11) */}
      <SolvedExampleCard
        title="Worked Example 1: Nonstandard Daniell Cell Potential via Nernst Equation"
        principle="Nernst Equation at 298.15 K"
        problem="Calculate the EMF of the cell Zn(s) | Zn²⁺ (0.001 M) || Cu²⁺ (0.10 M) | Cu(s) at 298.15 K, given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V."
        steps={[
          {
            label: 'Standard Cell Potential',
            content: String.raw`E^\circ_{\text{cell}} = E^\circ_{\text{Cu}^{2+}/\text{Cu}} - E^\circ_{\text{Zn}^{2+}/\text{Zn}} = 0.34 - (-0.76) = +1.10\ \text{V}, \quad n = 2`,
          },
          {
            label: 'Reaction Quotient Q',
            content: String.raw`\text{Zn}(s) + \text{Cu}^{2+}(aq) \longrightarrow \text{Zn}^{2+}(aq) + \text{Cu}(s) \implies Q = \frac{[\text{Zn}^{2+}]}{[\text{Cu}^{2+}]} = \frac{10^{-3}}{10^{-1}} = 10^{-2}`,
          },
          {
            label: 'Apply Nernst Equation at 298.15 K',
            content: String.raw`E_{\text{cell}} = 1.10 - \frac{0.05916}{2}\log_{10}(10^{-2}) = 1.10 - (0.02958)(-2) = 1.10 + 0.05916 = +1.1592\ \text{V}`,
          },
        ]}
        answer="+1.159 V (higher than E° because [Cu²⁺] exceeds [Zn²⁺] by 100×, pushing equilibrium forward)"
        insight="Lowering product ion [Zn²⁺] or raising reactant ion [Cu²⁺] decreases Q < 1, making log₁₀ Q negative and boosting E_cell above E°."
      />
    </div>
  );
};
