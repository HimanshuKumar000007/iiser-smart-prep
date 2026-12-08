import React, { useState } from 'react';
import {
  ELECTROLYSIS_SCENARIOS,
  BATTERY_SYSTEMS,
  computeFaradayDeposition,
  computeSeriesDepositionPair,
  computeBatteryCapacityMetrics,
  computeFuelCellThermodynamicEfficiency,
  evaluateIronCorrosionDriving,
} from '../../../chemElectrochemistryEngine';
import { useCh11LabStyles } from './labTheme';

export const ElectrolysisProductPredictorLab: React.FC = () => {
  const s = useCh11LabStyles();
  const [selectedId, setSelectedId] = useState<string>('aq_nacl_conc');
  const scenario =
    ELECTROLYSIS_SCENARIOS.find((x) => x.id === selectedId) ?? ELECTROLYSIS_SCENARIOS[0];

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-500">Interactive Lab 5 · Topic 5</span>
          <h4 className="text-sm sm:text-base font-bold">Electrolytic Discharge &amp; Overpotential Predictor</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ELECTROLYSIS_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setSelectedId(sc.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                selectedId === sc.id ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {sc.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div className={`${s.inset} p-3 space-y-1`}>
          <div className="font-bold text-rose-400">Cathode (−) Reduction</div>
          <div className="font-mono font-bold">{scenario.cathodeReaction}</div>
          <div className="text-emerald-400 font-semibold">Product: {scenario.cathodeProduct}</div>
        </div>
        <div className={`${s.inset} p-3 space-y-1`}>
          <div className="font-bold text-cyan-400">Anode (+) Oxidation</div>
          <div className="font-mono font-bold">{scenario.anodeReaction}</div>
          <div className="text-amber-400 font-semibold">Product: {scenario.anodeProduct}</div>
        </div>
      </div>

      <div className={`${s.inset} p-3 text-xs space-y-1`}>
        <div><strong>pH / Solution Trend:</strong> {scenario.solutionTrend}</div>
        <div className="opacity-80"><strong>Discharge Mechanism:</strong> {scenario.mechanismReason}</div>
      </div>
    </div>
  );
};

interface DepositionPreset {
  id: string;
  label: string;
  molarMass: number;
  z: number;
}

const DEPOSITION_PRESETS: DepositionPreset[] = [
  { id: 'Cu', label: 'Cu (63.5, z=2)', molarMass: 63.5, z: 2 },
  { id: 'Ag', label: 'Ag (108, z=1)', molarMass: 108, z: 1 },
  { id: 'Al', label: 'Al (27, z=3)', molarMass: 27, z: 3 },
  { id: 'Ni', label: 'Ni (58.7, z=2)', molarMass: 58.7, z: 2 },
];

export const FaradayElectrolysisLab: React.FC = () => {
  const s = useCh11LabStyles();
  const [presetId, setPresetId] = useState<string>('Cu');
  const [currentA, setCurrentA] = useState<number>(2.0);
  const [minutes, setMinutes] = useState<number>(30);
  const [efficiency, setEfficiency] = useState<number>(1.0);

  const cur = DEPOSITION_PRESETS.find((x) => x.id === presetId) ?? DEPOSITION_PRESETS[0];
  const dep = computeFaradayDeposition({
    current_A: currentA,
    time_s: minutes * 60,
    molarMass_g_mol: cur.molarMass,
    z_electrons: cur.z,
    efficiency,
  });
  const series = computeSeriesDepositionPair({
    charge_C: dep.charge_C,
    molarMass1_g_mol: 108,
    z1: 1,
    molarMass2_g_mol: 63.5,
    z2: 2,
  });

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500">Interactive Lab 6 · Topic 5</span>
          <h4 className="text-sm sm:text-base font-bold">Faraday’s First &amp; Second Law Mass Deposition Calculator</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {DEPOSITION_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                presetId === p.id ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">Current I = {currentA.toFixed(1)} A</span>
          <input type="range" min={0.5} max={10} step={0.5} value={currentA} onChange={(e) => setCurrentA(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-cyan-400">Duration t = {minutes} min</span>
          <input type="range" min={5} max={120} step={5} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">Current Efficiency = {(efficiency * 100).toFixed(0)}%</span>
          <input type="range" min={0.4} max={1.0} step={0.05} value={efficiency} onChange={(e) => setEfficiency(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Charge Q = I · t</div>
          <div className="text-sm font-bold text-amber-400">{dep.charge_C.toFixed(0)} C ({dep.faradays_F.toFixed(4)} F)</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Mass Plated ({cur.id})</div>
          <div className="text-sm font-bold text-emerald-400">{dep.massDeposited_g.toFixed(3)} g</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Moles {cur.id}</div>
          <div className="text-sm font-bold text-cyan-400">{dep.molesDeposited.toFixed(4)} mol</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">2nd Law Ag : Cu Ratio</div>
          <div className="text-sm font-bold text-rose-400">{series.massRatio_1_over_2.toFixed(2)} : 1</div>
        </div>
      </div>
    </div>
  );
};

export const BatteryFuelCellExplorerLab: React.FC = () => {
  const s = useCh11LabStyles();
  const [selectedId, setSelectedId] = useState<string>('lead_acid');
  const [ah, setAh] = useState<number>(60);

  const spec = BATTERY_SYSTEMS.find((b) => b.id === selectedId) ?? BATTERY_SYSTEMS[0];
  const cap = computeBatteryCapacityMetrics(ah, 12);
  const fc = computeFuelCellThermodynamicEfficiency(-285.8, -237.1);

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-500">Interactive Lab 7 · Topics 6 &amp; 7</span>
          <h4 className="text-sm sm:text-base font-bold">Batteries, Lead-Acid Density &amp; H₂–O₂ Fuel Cell Explorer</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {BATTERY_SYSTEMS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                selectedId === b.id ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div className={`${s.inset} p-3 space-y-1`}>
          <div className="font-bold text-amber-400">Anode: <span className="font-mono">{spec.anodeReaction}</span></div>
          <div className="font-bold text-emerald-400">Cathode: <span className="font-mono">{spec.cathodeReaction}</span></div>
          <div className="font-mono text-cyan-400 font-bold">Net: {spec.overallReaction}</div>
        </div>
        <div className={`${s.inset} p-3 space-y-1`}>
          <div><strong>Type &amp; Voltage:</strong> {spec.category} · {spec.nominalV}</div>
          <div><strong>Electrolyte:</strong> {spec.electrolyte}</div>
          <div className="opacity-80">{spec.keyInsight}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">12 V Car Battery Rating: {ah} Ah = {cap.energy_Wh} Wh ({cap.faradays_F.toFixed(0)} F)</span>
          <input type="range" min={10} max={120} step={5} value={ah} onChange={(e) => setAh(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <div className={`${s.inset} p-2.5`}>
          <div className="text-[11px] opacity-70">H₂–O₂ Ideal η_thermo = ΔG° / ΔH°</div>
          <div className="text-sm font-bold text-emerald-400">{fc.eta_percent.toFixed(1)}% (Actual ~70% vs Carnot ~40%)</div>
        </div>
      </div>
    </div>
  );
};

export const IronCorrosionNernstLab: React.FC = () => {
  const s = useCh11LabStyles();
  const [ph, setPh] = useState<number>(5.5);
  const [protection, setProtection] = useState<'none' | 'Zn' | 'Mg' | 'Sn'>('none');

  const res = evaluateIronCorrosionDriving({ pH: ph, pO2_bar: 0.21, protectionMetal: protection });

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-500">Interactive Lab 8 · Topic 8</span>
          <h4 className="text-sm sm:text-base font-bold">Corrosion Nernst Driving Force &amp; Sacrificial Zn vs Tin Scratch Test</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['none', 'Bare Steel Fe'],
              ['Zn', 'Galvanized Zn'],
              ['Mg', 'Mg Pipe Anode'],
              ['Sn', 'Scratched Tin Sn'],
            ] as ['none' | 'Zn' | 'Mg' | 'Sn', string][]
          ).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setProtection(id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                protection === id ? 'bg-rose-500 text-white font-bold' : s.btnNeutral
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <label className={`${s.inset} block p-2.5 space-y-1 text-xs`}>
        <span className="font-semibold text-amber-400">Water Film pH = {ph.toFixed(1)} ({ph < 7 ? 'Acid rain CO₂ accelerates rust' : 'Alkaline inhibition'})</span>
        <input type="range" min={1} max={12} step={0.5} value={ph} onChange={(e) => setPh(Number(e.target.value))} className="w-full accent-amber-500" />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">O₂ Cathode Potential</div>
          <div className="text-sm font-bold text-cyan-400">+{res.E_O2_cathode_V.toFixed(3)} V</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Corrosion Driving EMF</div>
          <div className="text-sm font-bold text-rose-400">+{res.E_cell_corrosion_V.toFixed(3)} V</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Electrode Outcome</div>
          <div className="text-xs font-bold text-amber-400">{res.metalChosen}</div>
        </div>
      </div>
    </div>
  );
};
