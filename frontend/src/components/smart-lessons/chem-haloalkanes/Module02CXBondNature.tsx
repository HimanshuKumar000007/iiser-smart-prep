import React, { useState } from 'react';
import { Sliders } from 'lucide-react';
import { CX_BOND_SERIES } from './chemHaloalkanesEngine';
import { InlineMath } from './MathView';

export const Module02CXBondNature: React.FC = () => {
  const [selectedHal, setSelectedHal] = useState<'F' | 'Cl' | 'Br' | 'I'>('Cl');
  const active = CX_BOND_SERIES.find((c) => c.halogen === selectedHal) || CX_BOND_SERIES[1];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2.1 Polarity of the <InlineMath math={String.raw`\text{C}^{\delta+}-\text{X}^{\delta-}`} /> Bond &amp; the <InlineMath math={String.raw`\text{CH}_3\text{Cl} > \text{CH}_3\text{F}`} /> Dipole Anomaly
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Because halogens are more electronegative than carbon, the <InlineMath math={String.raw`\text{C–X}`} /> bond polarises with partial positive charge on carbon (making it susceptible to nucleophiles). Moving down Group 17 (<InlineMath math={String.raw`\text{F} \to \text{I}`} />), atomic size expands sharply so C–X <strong className="text-white">bond length increases</strong> (<InlineMath math={String.raw`139 \to 214\ \text{pm}`} />) and <strong className="text-amber-300">bond enthalpy drops</strong> (<InlineMath math={String.raw`452 \to 234\ \text{kJ mol}^{-1}`} />), making iodides the most reactive halides.
        </p>

        <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 text-xs text-slate-300">
          <strong className="text-cyan-300">Why CH₃Cl (1.860 D) &gt; CH₃F (1.847 D):</strong> Dipole moment is <InlineMath math={String.raw`\mu = q \times d`} />. Although F carries slightly larger partial charge <InlineMath math="q" />, the C–Cl bond distance <InlineMath math="d" /> (<InlineMath math={String.raw`178\ \text{pm}`} />) is substantially longer than C–F (<InlineMath math={String.raw`139\ \text{pm}`} />), giving <InlineMath math={String.raw`\text{CH}_3\text{Cl}`} /> the slightly larger overall product <InlineMath math={String.raw`q\cdot d`} />!
        </div>
      </section>

      {/* Interactive Lab 02 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 02
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Sliders className="w-5 h-5 text-amber-400" />
            Methyl Halide (CH₃–X) Bond Metric &amp; Dipole Comparator
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {CX_BOND_SERIES.map((c) => (
            <button
              key={c.halogen}
              type="button"
              onClick={() => setSelectedHal(c.halogen)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                selectedHal === c.halogen ? 'bg-amber-500 text-black border-amber-400' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {c.formula}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-white/10 p-4">
            <span className="text-slate-400 font-mono">C–X Bond Length</span>
            <div className="text-xl font-bold font-mono text-cyan-300 mt-0.5">{active.bondLength_pm} pm</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-4">
            <span className="text-slate-400 font-mono">Bond Dissociation Enthalpy</span>
            <div className="text-xl font-bold font-mono text-amber-300 mt-0.5">{active.bondEnthalpy_kJ_mol} kJ/mol</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-emerald-500/25 p-4">
            <span className="text-slate-400 font-mono">Experimental Dipole Moment μ</span>
            <div className="text-xl font-bold font-mono text-emerald-300 mt-0.5">{active.dipoleMoment_D.toFixed(3)} D</div>
          </div>
        </div>
        <p className="text-xs text-slate-300">
          <strong className="text-white">Reactivity Profile:</strong> {active.leavingGroupAbility}
        </p>
      </section>
    </div>
  );
};
