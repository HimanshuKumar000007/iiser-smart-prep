import React, { useState } from 'react';
import { Gauge, ArrowUpDown, AlertTriangle } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import {
  STANDARD_REDUCTION_POTENTIALS,
  evaluateGalvanicPair,
  scaleCellReactionThermodynamics,
} from './chemElectrochemistryEngine';

export const Module03ElectrodePotential: React.FC = () => {
  const [anodeId, setAnodeId] = useState<string>('Zn');
  const [cathodeId, setCathodeId] = useState<string>('Cu');
  const [autoOrient, setAutoOrient] = useState<boolean>(true);
  const [scaleMultiplier, setScaleMultiplier] = useState<number>(1);

  const pair = evaluateGalvanicPair(anodeId, cathodeId, autoOrient);
  const scaled = scaleCellReactionThermodynamics(pair.E0_cell_V, pair.nLCM, scaleMultiplier);

  return (
    <div className="space-y-6">
      {/* Section 3.1: Origin & SHE */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          3.1 Electrode Potential, Standard Hydrogen Electrode (SHE) &amp; IUPAC Convention
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          When a metal touches a solution of its ions, charge separation across the electrode–electrolyte interface (electrical double layer) creates a <strong className="text-white">single-electrode potential</strong>. An isolated half-cell cannot be measured alone—only a potential <em>difference</em> between two electrodes is observable.
        </p>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          IUPAC fixes a universal zero point using the <strong className="text-cyan-300">Standard Hydrogen Electrode (SHE)</strong>: platinum black foil dipping in <InlineMath math={String.raw`a_{\text{H}^+} = 1\ (1\ \text{M}\ \text{HCl})`} /> bubbled with <InlineMath math={String.raw`\text{H}_2(g)`} /> at <InlineMath math={String.raw`1\ \text{bar}`} />:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4">
          <BlockMath math={String.raw`\text{Pt}(s) \mid \text{H}_2(g, 1\ \text{bar}) \mid \text{H}^+(aq, a=1) \qquad E^\circ_{\text{H}^+/\text{H}_2} \equiv 0.000\ \text{V}\ (\text{all } T)`} />
          <BlockMath math={String.raw`E^\circ_{\text{cell}} = E^\circ_{\text{cathode (right)}} - E^\circ_{\text{anode (left)}}`} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 space-y-1.5">
            <div className="text-xs font-mono uppercase font-bold text-emerald-300">
              Intensive Property Rule (Crucial!)
            </div>
            <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
              Electrode potential <InlineMath math={String.raw`E^\circ`} /> is an <strong className="text-white">intensive energy-per-charge</strong> (<InlineMath math={String.raw`\text{J C}^{-1}`} />). Multiplying a half-reaction by 2 doubles <InlineMath math="n" /> and <InlineMath math={String.raw`\Delta_r G^\circ`} />, leaving <InlineMath math={String.raw`E^\circ = -\Delta_r G^\circ/(nF)`} /> completely unchanged.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="text-xs font-mono uppercase font-bold text-amber-300">
              Electrochemical Series Trend
            </div>
            <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
              More positive <InlineMath math={String.raw`E^\circ_{\text{red}}`} /> <InlineMath math={String.raw`\implies`} /> oxidized species (<InlineMath math={String.raw`\text{F}_2, \text{MnO}_4^-, \text{Ag}^+`} />) is a stronger <strong className="text-white">oxidising agent</strong>. More negative <InlineMath math={String.raw`E^\circ_{\text{red}}`} /> <InlineMath math={String.raw`\implies`} /> reduced species (<InlineMath math={String.raw`\text{Li}, \text{K}, \text{Zn}`} />) is a stronger <strong className="text-white">reducing agent</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 03: Standard Electrode Potential Studio */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory 03
            </span>
            <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
              <Gauge className="w-5 h-5 text-amber-400" />
              Standard Electrode Potential Studio (Electrochemical Series)
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setAutoOrient(!autoOrient)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
              autoOrient
                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                : 'bg-white/5 border-white/15 text-slate-300'
            }`}
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            {autoOrient ? 'Auto-Orient Spontaneous Pair: ON' : 'Fixed Left=Anode / Right=Cathode'}
          </button>
        </div>

        {/* Selector Pair + Reaction Multiplier */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-2">
            <label className="text-xs font-mono uppercase text-rose-300 block">
              Electrode 1 (Default Anode)
            </label>
            <select
              value={anodeId}
              onChange={(e) => setAnodeId(e.target.value)}
              className="w-full bg-[#0B1124] border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
            >
              {STANDARD_REDUCTION_POTENTIALS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.couple} ({item.E0_V >= 0 ? '+' : ''}
                  {item.E0_V.toFixed(2)} V)
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-2">
            <label className="text-xs font-mono uppercase text-emerald-300 block">
              Electrode 2 (Default Cathode)
            </label>
            <select
              value={cathodeId}
              onChange={(e) => setCathodeId(e.target.value)}
              className="w-full bg-[#0B1124] border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
            >
              {STANDARD_REDUCTION_POTENTIALS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.couple} ({item.E0_V >= 0 ? '+' : ''}
                  {item.E0_V.toFixed(2)} V)
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-2">
            <div className="text-xs font-mono uppercase text-cyan-300">
              Stoichiometric Multiplier (k)
            </div>
            <div className="flex gap-2">
              {[1, 2, 3].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setScaleMultiplier(k)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                    scaleMultiplier === k
                      ? 'bg-cyan-500 text-black border-cyan-400'
                      : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  ×{k}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Readout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5">
            <div className="text-[11px] font-mono text-slate-400">Anode (Lower E°)</div>
            <div className="text-sm font-bold text-rose-300 mt-0.5">{pair.anode.couple}</div>
            <div className="text-xs font-mono text-slate-300">
              E° = {pair.anode.E0_V >= 0 ? '+' : ''}
              {pair.anode.E0_V.toFixed(2)} V
            </div>
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5">
            <div className="text-[11px] font-mono text-slate-400">Cathode (Higher E°)</div>
            <div className="text-sm font-bold text-emerald-300 mt-0.5">{pair.cathode.couple}</div>
            <div className="text-xs font-mono text-slate-300">
              E° = {pair.cathode.E0_V >= 0 ? '+' : ''}
              {pair.cathode.E0_V.toFixed(2)} V
            </div>
          </div>

          <div className="rounded-xl bg-[#050916] border border-amber-500/25 p-3.5">
            <div className="text-[11px] font-mono text-amber-300">
              E°_cell (Intensive, ×{scaleMultiplier})
            </div>
            <div
              className={`text-xl font-bold font-mono mt-0.5 ${
                scaled.E0_scaled_V > 0
                  ? 'text-emerald-300'
                  : scaled.E0_scaled_V < 0
                  ? 'text-rose-300'
                  : 'text-slate-300'
              }`}
            >
              {scaled.E0_scaled_V >= 0 ? '+' : ''}
              {scaled.E0_scaled_V.toFixed(2)} V
            </div>
            <div className="text-[11px] text-slate-400">
              Unchanged when scaled by ×{scaleMultiplier}
            </div>
          </div>

          <div className="rounded-xl bg-[#050916] border border-cyan-500/25 p-3.5">
            <div className="text-[11px] font-mono text-cyan-300">
              Δ_rG° (Extensive, n = {scaled.nScaled})
            </div>
            <div className="text-xl font-bold font-mono text-white mt-0.5">
              {scaled.deltaG0_scaled_kJ_mol.toFixed(1)} kJ/mol
            </div>
            <div className="text-[11px] text-slate-400">
              Base (n={pair.nLCM}): {scaled.deltaG0_base_kJ_mol.toFixed(1)} kJ/mol
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5 text-xs">
          <div className="font-mono text-slate-400">
            IUPAC Cell: <span className="text-amber-300">{pair.iupacNotation}</span>
          </div>
          <div className="font-mono text-slate-200">
            Overall Balanced Equation: <span className="text-cyan-300">{pair.overallBalancedText}</span>
          </div>
          <div className="text-slate-400 pt-1">
            {pair.spontaneousForward
              ? `${pair.cathode.oxidizedSpecies} can spontaneously oxidise ${pair.anode.reducedSpecies}.`
              : anodeId === cathodeId
              ? 'Identical standard half-cells give E°_cell = 0.00 V (a concentration difference is required for a non-zero EMF).'
              : 'Written in reverse of spontaneous direction (E°_cell < 0). Enable Auto-Orient or swap electrodes.'}
          </div>
        </div>

        <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.05] p-3 flex items-start gap-2.5 text-xs text-slate-300">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>
            Remember: <InlineMath math={String.raw`\text{Cu}(s)`} /> has <InlineMath math={String.raw`E^\circ = +0.34\ \text{V} > 0`} />, so copper <strong className="text-white">cannot displace H₂</strong> from dilute HCl, whereas metals with <InlineMath math={String.raw`E^\circ < 0`} /> (Zn, Fe, Mg) readily liberate <InlineMath math={String.raw`\text{H}_2`} />.
          </span>
        </div>
      </section>
    </div>
  );
};
