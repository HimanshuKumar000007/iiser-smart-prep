import React, { useState } from 'react';
import { Battery, Fuel } from 'lucide-react';
import {
  BATTERY_SYSTEMS,
  computeBatteryCapacityMetrics,
  computeFuelCellThermodynamicEfficiency,
} from './chemElectrochemistryEngine';
import { BlockMath, InlineMath } from './MathView';

export const Module11BatteriesFuelCells: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('lead_acid');
  const [capacityAh, setCapacityAh] = useState<number>(2.0);
  const [nominalV, setNominalV] = useState<number>(3.7);

  const activeBattery =
    BATTERY_SYSTEMS.find((b) => b.id === selectedId) || BATTERY_SYSTEMS[2];
  const capMetrics = computeBatteryCapacityMetrics(capacityAh, nominalV);
  const fuelEff = computeFuelCellThermodynamicEfficiency(-285.8, -237.1);

  return (
    <div className="space-y-6">
      {/* Classification Theory */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          11.1 Commercial Batteries &amp; Hydrogen–Oxygen Fuel Cells
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">Primary Batteries</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Reaction proceeds only once; cannot be economically recharged because electrode products disperse or irreversibly react (e.g. Dry cell, Mercury cell).
            </p>
          </div>
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">Secondary Batteries</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Insoluble discharge solids remain adherent on electrodes so passing an external reverse current restores the original reactants over hundreds of cycles (Lead-acid, Ni–Cd, Li-ion).
            </p>
          </div>
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-emerald-300">Fuel Cells</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Reactants (<InlineMath math={String.raw`\text{H}_2`} />, <InlineMath math={String.raw`\text{O}_2`} />) are fed continuously and products removed continuously, achieving thermodynamic efficiency{' '}
              <InlineMath math={String.raw`\eta = \Delta G/\Delta H \approx ${(fuelEff.eta_percent).toFixed(1)}\%`} /> without Carnot heat-engine losses.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4">
          <BlockMath math={String.raw`1\ \text{Ah} = 3600\ \text{C} \approx 0.0373\ \text{F}, \qquad E_{\text{Wh}} = \text{Capacity (Ah)} \times V_{\text{nominal}}`} />
        </div>
      </section>

      {/* Interactive Lab 11: Battery & Fuel Cell Explorer */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 11
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Battery className="w-5 h-5 text-amber-400" />
            Commercial Battery &amp; Fuel Cell Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {BATTERY_SYSTEMS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
                selectedId === b.id
                  ? 'bg-amber-500 text-black border-amber-400 font-bold'
                  : 'bg-[#050916] text-slate-300 border-white/10 hover:bg-white/5'
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                {activeBattery.category}
              </span>
              <h4 className="text-base font-bold text-white mt-1.5">{activeBattery.name}</h4>
            </div>
            <div className="text-xs font-mono text-amber-300 font-bold">
              Voltage: {activeBattery.nominalV}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg bg-[#090F22] border border-white/10 p-3 space-y-1">
              <div className="text-rose-300 font-mono font-bold">Anode (Oxidation)</div>
              <div className="font-mono text-white">{activeBattery.anodeReaction}</div>
            </div>
            <div className="rounded-lg bg-[#090F22] border border-white/10 p-3 space-y-1">
              <div className="text-emerald-300 font-mono font-bold">Cathode (Reduction)</div>
              <div className="font-mono text-white">{activeBattery.cathodeReaction}</div>
            </div>
          </div>

          <div className="rounded-lg bg-[#090F22] border border-amber-500/20 p-3 text-xs space-y-1">
            <div className="text-amber-300 font-mono font-bold">
              Net Reaction (Electrolyte: {activeBattery.electrolyte})
            </div>
            <div className="font-mono text-white text-sm">{activeBattery.overallReaction}</div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
            <Fuel className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
            <span>{activeBattery.keyInsight}</span>
          </p>
        </div>

        {/* Battery Charge & Energy Calculator */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-cyan-300 font-bold">
            Battery Charge &amp; Energy Capacity Calculator (Ah ↔ C ↔ Wh)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="text-slate-400 block">Capacity (Ah)</span>
              <input
                type="number"
                step="0.5"
                min={0}
                value={capacityAh}
                onChange={(e) => setCapacityAh(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Nominal Voltage (V)</span>
              <input
                type="number"
                step="0.1"
                min={0}
                value={nominalV}
                onChange={(e) => setNominalV(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2.5 py-1.5 font-mono text-white"
              />
            </label>
          </div>
          <div className="grid grid-cols-3 gap-3 pt-1">
            <div className="rounded-lg bg-[#040711] p-2.5 border border-white/10">
              <span className="text-slate-400 block">Charge</span>
              <span className="font-mono font-bold text-white">{capMetrics.charge_C.toFixed(0)} C</span>
            </div>
            <div className="rounded-lg bg-[#040711] p-2.5 border border-white/10">
              <span className="text-slate-400 block">Moles e⁻</span>
              <span className="font-mono font-bold text-cyan-300">{capMetrics.faradays_F.toFixed(4)} F</span>
            </div>
            <div className="rounded-lg bg-[#040711] p-2.5 border border-white/10">
              <span className="text-slate-400 block">Stored Energy</span>
              <span className="font-mono font-bold text-emerald-300">{capMetrics.energy_Wh.toFixed(2)} Wh ({capMetrics.energy_kJ.toFixed(1)} kJ)</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
