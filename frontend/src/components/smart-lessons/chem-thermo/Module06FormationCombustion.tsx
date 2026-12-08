import React, { useState } from 'react';
import { Sliders, Flame, AlertTriangle, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { computeReactionEnthalpyFromFormation, FormationTerm } from './chemThermoEngine';

interface FormationPreset {
  id: string;
  label: string;
  equation: string;
  molarMassFuel?: number;
  reactants: FormationTerm[];
  products: FormationTerm[];
  note: string;
}

const FORMATION_PRESETS: FormationPreset[] = [
  {
    id: 'ch4_comb',
    label: 'Methane Combustion',
    equation: 'CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)',
    molarMassFuel: 16.04,
    reactants: [
      { formula: 'CH₄(g)', coeff: 1, deltaHf_kJ_mol: -74.8 },
      { formula: 'O₂(g)', coeff: 2, deltaHf_kJ_mol: 0.0 },
    ],
    products: [
      { formula: 'CO₂(g)', coeff: 1, deltaHf_kJ_mol: -393.5 },
      { formula: 'H₂O(l)', coeff: 2, deltaHf_kJ_mol: -285.8 },
    ],
    note: 'Standard benchmark: Δ_r H° = [-393.5 + 2(-285.8)] - [-74.8 + 0] = -890.3 kJ/mol',
  },
  {
    id: 'c2h6_comb',
    label: 'Ethane Combustion',
    equation: 'C₂H₆(g) + 7/2 O₂(g) → 2 CO₂(g) + 3 H₂O(l)',
    molarMassFuel: 30.07,
    reactants: [
      { formula: 'C₂H₆(g)', coeff: 1, deltaHf_kJ_mol: -84.7 },
      { formula: 'O₂(g)', coeff: 3.5, deltaHf_kJ_mol: 0.0 },
    ],
    products: [
      { formula: 'CO₂(g)', coeff: 2, deltaHf_kJ_mol: -393.5 },
      { formula: 'H₂O(l)', coeff: 3, deltaHf_kJ_mol: -285.8 },
    ],
    note: 'Combustion of 1 mol C₂H₆(g) yields liquid water and gaseous CO₂.',
  },
  {
    id: 'fe2o3_thermite',
    label: 'Thermite Reduction',
    equation: 'Fe₂O₃(s) + 2 Al(s) → Al₂O₃(s) + 2 Fe(s)',
    reactants: [
      { formula: 'Fe₂O₃(s)', coeff: 1, deltaHf_kJ_mol: -824.2 },
      { formula: 'Al(s)', coeff: 2, deltaHf_kJ_mol: 0.0 },
    ],
    products: [
      { formula: 'Al₂O₃(s)', coeff: 1, deltaHf_kJ_mol: -1675.7 },
      { formula: 'Fe(s)', coeff: 2, deltaHf_kJ_mol: 0.0 },
    ],
    note: 'Pure metallic elements Al(s) and Fe(s) sit at reference Δ_f H° = 0.',
  },
];

export const Module06FormationCombustion: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('ch4_comb');
  const [fuelHfShift, setFuelHfShift] = useState<number>(0);

  const preset = FORMATION_PRESETS.find((p) => p.id === presetId) ?? FORMATION_PRESETS[0];
  const adjustedReactants = preset.reactants.map((r, idx) =>
    idx === 0 ? { ...r, deltaHf_kJ_mol: r.deltaHf_kJ_mol + fuelHfShift } : r
  );
  const res = computeReactionEnthalpyFromFormation(adjustedReactants, preset.products);
  const calorificValue = preset.molarMassFuel
    ? Math.abs(res.deltaHr_kJ_mol) / preset.molarMassFuel
    : null;

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Flame className="w-4 h-4" />
          6.1 Standard Enthalpy of Formation (<InlineMath math="\Delta_f H^\circ" />) &amp; Reference States
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          The <strong className="text-white">standard enthalpy of formation (<InlineMath math="\Delta_f H^\circ" />)</strong>{' '}
          is the enthalpy change for forming <strong className="text-amber-300">exactly 1 mole</strong> of a
          substance from its constituent elements in their <strong className="text-cyan-300">reference states</strong>{' '}
          (most stable allotropes/phases at <InlineMath math="1\text{ bar}" /> and{' '}
          <InlineMath math="298.15\text{ K}" />):
        </p>
        <BlockMath math={String.raw`\Delta_f H^\circ(\text{element in reference state}) \equiv 0`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Key IUPAC/NCERT reference states: <InlineMath math={String.raw`\text{C(graphite)}`} /> (not
          diamond), <InlineMath math={String.raw`\text{S}_8\text{(rhombic)}`} /> (not monoclinic),{' '}
          <InlineMath math={String.raw`\text{Br}_2(l)`} />, <InlineMath math={String.raw`\text{I}_2(s)`} />,{' '}
          <InlineMath math={String.raw`\text{H}_2(g), \text{O}_2(g), \text{N}_2(g), \text{Cl}_2(g)`} />, and{' '}
          <InlineMath math={String.raw`\text{P}_4\text{(white)}`} /> (NCERT standard thermochemical table).
        </p>
        <BlockMath math={String.raw`\Delta_r H^\circ = \sum \nu_p \Delta_f H^\circ(\text{products}) - \sum \nu_r \Delta_f H^\circ(\text{reactants})`} />
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-3">
        <div className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">
          6.2 Standard Enthalpy of Combustion (<InlineMath math="\Delta_c H^\circ" />) &amp; Calorific Value
        </div>
        <p className="text-[14px] leading-relaxed">
          <strong className="text-white">Standard enthalpy of combustion (<InlineMath math="\Delta_c H^\circ" />)</strong>{' '}
          is the enthalpy change when <strong className="text-amber-300">1 mole</strong> of a substance
          completely oxidizes in excess oxygen (producing <InlineMath math="\text{CO}_2(g)" /> and{' '}
          <InlineMath math="\text{H}_2\text{O}(l)" /> at 298 K). Combustion is always exothermic (
          <InlineMath math="\Delta_c H^\circ < 0" />). Fuel efficiency is measured by the{' '}
          <strong className="text-white">calorific value</strong>: heat released per gram (<InlineMath math="\text{kJ g}^{-1}" />).
        </p>
      </section>

      {/* Lab 06: Formation & Combustion Calculator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 06 · Formation &amp; Combustion Energy Calculator
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Evaluate <InlineMath math="\Delta_r H^\circ = \sum \nu_p \Delta_f H^\circ - \sum \nu_r \Delta_f H^\circ" />
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FORMATION_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPresetId(p.id);
                  setFuelHfShift(0);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  presetId === p.id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-4">
          <div className="text-sm sm:text-base font-mono font-bold text-white">{preset.equation}</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-lg border border-amber-500/20 bg-amber-500/[0.04] p-3 space-y-1.5">
              <div className="font-bold uppercase tracking-wider text-amber-300 text-[10.5px]">
                Reactants (<InlineMath math="\sum \nu_r \Delta_f H^\circ" />)
              </div>
              {adjustedReactants.map((r) => (
                <div key={r.formula} className="flex justify-between font-mono">
                  <span>{r.coeff} × {r.formula}</span>
                  <span>{(r.coeff * r.deltaHf_kJ_mol).toFixed(1)} kJ</span>
                </div>
              ))}
              <div className="pt-1 border-t border-white/10 flex justify-between font-mono font-bold text-amber-200">
                <span>Total Reactants:</span>
                <span>{res.sumReactants.toFixed(1)} kJ</span>
              </div>
            </div>

            <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/[0.04] p-3 space-y-1.5">
              <div className="font-bold uppercase tracking-wider text-cyan-300 text-[10.5px]">
                Products (<InlineMath math="\sum \nu_p \Delta_f H^\circ" />)
              </div>
              {preset.products.map((p) => (
                <div key={p.formula} className="flex justify-between font-mono">
                  <span>{p.coeff} × {p.formula}</span>
                  <span>{(p.coeff * p.deltaHf_kJ_mol).toFixed(1)} kJ</span>
                </div>
              ))}
              <div className="pt-1 border-t border-white/10 flex justify-between font-mono font-bold text-cyan-200">
                <span>Total Products:</span>
                <span>{res.sumProducts.toFixed(1)} kJ</span>
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span>Perturb First Reactant <InlineMath math="\Delta_f H^\circ" /> (e.g., fuel destabilization)</span>
              <span className="font-mono text-amber-300 font-bold">
                {fuelHfShift >= 0 ? '+' : ''}
                {fuelHfShift} kJ/mol
              </span>
            </div>
            <input
              type="range"
              min={-100}
              max={100}
              step={10}
              value={fuelHfShift}
              onChange={(e) => setFuelHfShift(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3">
              <div className="text-[10px] uppercase text-emerald-300">Standard Reaction Enthalpy</div>
              <div className="text-lg font-extrabold text-white mt-0.5">
                Δ_r H° = {res.deltaHr_kJ_mol.toFixed(1)} kJ/mol
              </div>
            </div>
            {calorificValue !== null && (
              <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3">
                <div className="text-[10px] uppercase text-cyan-300">Specific Calorific Value</div>
                <div className="text-lg font-extrabold text-white mt-0.5">
                  {calorificValue.toFixed(2)} kJ/g
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
          <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-rose-300">Exam Trap · Reactants Minus Products Mix-Up:</strong>{' '}
            With <InlineMath math="\Delta_f H^\circ" />, ALWAYS subtract{' '}
            <strong className="text-white">Products − Reactants</strong>. Only with{' '}
            <strong className="text-white">bond enthalpies</strong> do you subtract{' '}
            <strong className="text-white">Broken (Reactants) − Formed (Products)</strong>!
          </p>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-4 flex gap-3 items-start">
          <Zap className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-amber-300">Isomer Stability Shortcut:</strong> Between two isomers, the one
            with the <strong className="text-white">less negative (smaller magnitude) <InlineMath math="\Delta_c H^\circ" /></strong>{' '}
            already sits lower in enthalpy and is therefore thermodynamically more stable!
          </p>
        </div>
      </div>
    </div>
  );
};
