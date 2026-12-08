import React, { useState } from 'react';
import { Sliders, Gauge, AlertTriangle, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  GasAtomicity,
  getIdealGasHeatCapacities,
  computeKirchhoffEnthalpy,
} from './chemThermoEngine';

const GAS_LABELS: Record<GasAtomicity, { title: string; examples: string }> = {
  monatomic: { title: 'Monatomic Gas', examples: 'He, Ne, Ar (3 trans DOF)' },
  diatomic: { title: 'Diatomic Gas', examples: 'H₂, N₂, O₂, HCl (3 trans + 2 rot)' },
  linear_poly: { title: 'Linear Polyatomic', examples: 'CO₂, C₂H₂ (3 trans + 2 rot)' },
  nonlinear_poly: { title: 'Non-Linear Polyatomic', examples: 'H₂O(g), CH₄, NH₃ (3 trans + 3 rot)' },
};

export const Module04HeatCapacityMayer: React.FC = () => {
  const [atomicity, setAtomicity] = useState<GasAtomicity>('monatomic');
  const [nMoles, setNMoles] = useState<number>(2.0);
  const [deltaT, setDeltaT] = useState<number>(50);
  const [deltaHT1, setDeltaHT1] = useState<number>(-92.4);
  const [deltaCp, setDeltaCp] = useState<number>(-20.0);
  const [t2Kirchhoff, setT2Kirchhoff] = useState<number>(498.15);

  const hc = getIdealGasHeatCapacities(atomicity);
  const qV_kJ = (nMoles * hc.Cv_m_J_molK * deltaT) / 1000;
  const qP_kJ = (nMoles * hc.Cp_m_J_molK * deltaT) / 1000;
  const kirchhoff = computeKirchhoffEnthalpy(deltaHT1, deltaCp, 298.15, t2Kirchhoff);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      {/* Section 1: Heat Capacity & Mayer's Relation */}
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Gauge className="w-4 h-4" />
          4.1 Heat Capacity (<InlineMath math="C" />), Specific Heat (<InlineMath math="c" />) &amp; Mayer’s Relation
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          The heat required to raise a sample’s temperature by <InlineMath math="dT" /> defines its{' '}
          <strong className="text-white">heat capacity</strong> <InlineMath math="C = \delta q / dT" />.
          Dividing by mass gives specific heat <InlineMath math="c = C/m" />, and dividing by moles gives{' '}
          <strong className="text-white">molar heat capacity</strong> <InlineMath math="C_m = C/n" />.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Constant Volume vs Constant Pressure
            </div>
            <BlockMath math={String.raw`C_V = \left(\frac{\partial U}{\partial T}\right)_V \implies q_V = \Delta U = nC_{V,m}\Delta T`} />
            <BlockMath math={String.raw`C_P = \left(\frac{\partial H}{\partial T}\right)_P \implies q_P = \Delta H = nC_{P,m}\Delta T`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Proof of Mayer’s Relation (1 mol Ideal Gas)
            </div>
            <BlockMath math={String.raw`H = U + PV = U + RT \implies \frac{dH}{dT} = \frac{dU}{dT} + R`} />
            <BlockMath math={String.raw`C_{P,m} - C_{V,m} = R \approx 8.314\text{ J mol}^{-1}\text{K}^{-1}`} />
          </div>
        </div>
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Physically, <InlineMath math="C_{P,m} > C_{V,m}" /> by <InlineMath math="R" /> because at constant
          pressure the heated gas expands (<InlineMath math="w = -P\Delta V = -R\Delta T" />), requiring an
          extra <InlineMath math="R" /> joules per mole per kelvin to perform expansion work against the
          surroundings.
        </p>
      </section>

      {/* Section 2: Kirchhoff's Equation */}
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-3">
        <div className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
          4.2 Temperature Dependence of Reaction Enthalpy (Kirchhoff’s Equation)
        </div>
        <p className="text-[14px] leading-relaxed">
          When products and reactants have different total molar heat capacities (<InlineMath math={String.raw`\Delta C_P^\circ = \sum \nu_p C_{P,m}^\circ - \sum \nu_r C_{P,m}^\circ`} />),
          the reaction enthalpy shifts smoothly with temperature:
        </p>
        <BlockMath math={String.raw`\Delta_r H^\circ(T_2) = \Delta_r H^\circ(T_1) + \int_{T_1}^{T_2}\Delta C_P^\circ\,dT \approx \Delta_r H^\circ(T_1) + \Delta C_P^\circ\,(T_2 - T_1)`} />
      </section>

      {/* Section 3: Interactive Heat Capacity & Kirchhoff Explorer */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 04 · Heat Capacity &amp; Mayer–Kirchhoff Explorer
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Explore Molecular Degrees of Freedom, <InlineMath math="q_P - q_V" />, and Kirchhoff’s Law
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(Object.keys(GAS_LABELS) as GasAtomicity[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setAtomicity(g)}
              className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                atomicity === g
                  ? 'bg-amber-500/20 border-amber-400 text-white'
                  : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.06]'
              }`}
            >
              <div className="text-xs font-bold">{GAS_LABELS[g].title}</div>
              <div className="text-[10.5px] text-slate-400 mt-0.5">{GAS_LABELS[g].examples}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Moles <InlineMath math="n" /></span>
                  <span className="font-mono text-amber-300 font-bold">{nMoles.toFixed(1)} mol</span>
                </div>
                <input type="range" min={0.5} max={5} step={0.5} value={nMoles} onChange={(e) => setNMoles(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Heating <InlineMath math="\Delta T" /></span>
                  <span className="font-mono text-cyan-300 font-bold">+{deltaT} K</span>
                </div>
                <input type="range" min={10} max={200} step={10} value={deltaT} onChange={(e) => setDeltaT(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1 font-mono">
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                <div className="text-[10px] text-slate-400">C_V,m ({hc.dof}/2 R)</div>
                <div className="text-sm font-bold text-cyan-300">{hc.Cv_m_J_molK.toFixed(2)} J/mol·K</div>
                <div className="text-[11px] text-slate-300">q_V = {qV_kJ.toFixed(2)} kJ</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                <div className="text-[10px] text-slate-400">C_P,m = C_V,m + R</div>
                <div className="text-sm font-bold text-amber-300">{hc.Cp_m_J_molK.toFixed(2)} J/mol·K</div>
                <div className="text-[11px] text-slate-300">q_P = {qP_kJ.toFixed(2)} kJ</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11.5px] font-mono px-1 text-emerald-300">
              <span>C_P,m − C_V,m = {hc.difference_J_molK.toFixed(3)} J/mol·K (Exact R)</span>
              <span>γ = C_P/C_V = {hc.gamma.toFixed(3)}</span>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              Kirchhoff’s Equation Calculator (Base T₁ = 298.15 K)
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <div className="flex justify-between mb-1">
                  <span>ΔH°(T₁)</span>
                  <span className="font-mono text-amber-300">{deltaHT1.toFixed(1)}</span>
                </div>
                <input type="range" min={-200} max={200} step={5} value={deltaHT1} onChange={(e) => setDeltaHT1(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>ΔC_P</span>
                  <span className="font-mono text-cyan-300">{deltaCp.toFixed(0)} J/K</span>
                </div>
                <input type="range" min={-60} max={60} step={5} value={deltaCp} onChange={(e) => setDeltaCp(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Target T₂</span>
                  <span className="font-mono text-emerald-300">{t2Kirchhoff.toFixed(0)} K</span>
                </div>
                <input type="range" min={250} max={900} step={25} value={t2Kirchhoff} onChange={(e) => setT2Kirchhoff(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>
            </div>
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/25 p-3 font-mono flex items-center justify-between">
              <div>
                <div className="text-[10px] text-emerald-300 uppercase">Reaction Enthalpy at {t2Kirchhoff.toFixed(1)} K</div>
                <div className="text-base font-extrabold text-white mt-0.5">
                  Δ_r H°(T₂) = {kirchhoff.deltaH_T2_kJ_mol.toFixed(2)} kJ/mol
                </div>
              </div>
              <div className="text-right text-[11px] text-slate-300">
                Shift: {kirchhoff.deltaH_shift_kJ_mol >= 0 ? '+' : ''}
                {kirchhoff.deltaH_shift_kJ_mol.toFixed(2)} kJ/mol
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
          <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-rose-300">Exam Trap · ΔU = nC_V ΔT Always Holds for Ideal Gases:</strong>{' '}
            Even during an isobaric or irreversible change, <InlineMath math={String.raw`\Delta U = nC_{V,m}\Delta T`} />{' '}
            holds for ANY process of an ideal gas because <InlineMath math="U" /> depends only on{' '}
            <InlineMath math="T" />!
          </p>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-4 flex gap-3 items-start">
          <Zap className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-amber-300">Unit Alert in Kirchhoff’s Law:</strong>{' '}
            <InlineMath math={String.raw`\Delta C_P^\circ`} /> is usually given in{' '}
            <InlineMath math={String.raw`\text{J mol}^{-1}\text{K}^{-1}`} /> while{' '}
            <InlineMath math={String.raw`\Delta_r H^\circ`} /> is in <InlineMath math={String.raw`\text{kJ mol}^{-1}`} />{' '}
            — divide <InlineMath math={String.raw`\Delta C_P^\circ \Delta T`} /> by <InlineMath math="1000" />!
          </p>
        </div>
      </div>
    </div>
  );
};
