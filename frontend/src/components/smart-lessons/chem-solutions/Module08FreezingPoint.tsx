import React, { useState } from 'react';
import { Sliders, Snowflake, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SOLVENT_DATABASE, computeFreezingPointDepression } from './chemSolutionsEngine';

export const Module08FreezingPoint: React.FC = () => {
  const [solventId, setSolventId] = useState<string>('water');
  const [molality, setMolality] = useState<number>(0.1);
  const [iFactor, setIFactor] = useState<number>(1.0);

  const solvent = SOLVENT_DATABASE.find((s) => s.id === solventId) ?? SOLVENT_DATABASE[0];
  const deltaTf = computeFreezingPointDepression(solvent.Kf_K_kg_mol, molality, iFactor);
  const tfSolK = solvent.Tf_K - deltaTf;

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Snowflake className="w-4 h-4" />
          8.1 Solid–Liquid Coexistence &amp; Cryoscopic Constant (<InlineMath math="\Delta T_f = i K_f m" />)
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          At the freezing point, pure solid solvent shares the exact same vapour pressure (and chemical potential)
          as the liquid phase. Because dissolved solute depresses the liquid solvent curve while leaving pure
          solid crystal unaffected, the intersection shifts to a lower temperature{' '}
          <InlineMath math="\Delta T_f = T_f^\circ - T_f" />:
        </p>
        <BlockMath math={String.raw`\Delta T_f = i K_f m, \qquad K_f = \frac{R(T_f^\circ)^2 M_1}{1000\,\Delta_{\text{fus}} H}`} />
        <p className="text-xs text-slate-300">
          Notice <InlineMath math="K_f > K_b" /> for almost all solvents because <InlineMath math="\Delta_{\text{fus}} H \ll \Delta_{\text{vap}} H" />{' '}
          (for water: <InlineMath math="K_f = 1.86" /> vs <InlineMath math="K_b = 0.512\text{ K kg mol}^{-1}" />).
        </p>
      </section>

      {/* Lab 08: Freezing Point Simulator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 08 · Freezing Point Depression Simulator
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Explore Cryoscopic Sensitivity Across Water, Benzene &amp; Camphor
            </h3>
          </div>
          <div className="flex gap-1.5">
            {SOLVENT_DATABASE.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSolventId(s.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  solventId === s.id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="space-y-3 font-sans">
            <div>
              <div className="flex justify-between mb-1"><span>Molality m (mol/kg)</span><span className="font-mono text-amber-300 font-bold">{molality.toFixed(2)}</span></div>
              <input type="range" min={0} max={2.0} step={0.1} value={molality} onChange={(e) => setMolality(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
            </div>
            <div>
              <div className="flex justify-between mb-1"><span>van’t Hoff i</span><span className="font-mono text-cyan-300 font-bold">{iFactor.toFixed(1)}</span></div>
              <input type="range" min={0.5} max={3.0} step={0.5} value={iFactor} onChange={(e) => setIFactor(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#060916] border border-white/10 space-y-1.5">
            <div>Solvent K_f: <strong className="text-cyan-300">{solvent.Kf_K_kg_mol} K·kg/mol</strong></div>
            <div>Positive Depression ΔT_f: <strong className="text-amber-300 text-base">{deltaTf.toFixed(3)} K</strong></div>
            <div>New Freezing Point T_f: <strong className="text-emerald-300">{tfSolK.toFixed(3)} K ({(tfSolK - 273.15).toFixed(3)} °C)</strong></div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · <InlineMath math="\Delta T_f" /> Is Defined Positively:</strong>{' '}
          Even though aqueous solutions freeze below <InlineMath math="0\,^\circ\text{C}" /> (e.g.,{' '}
          <InlineMath math="-0.186\,^\circ\text{C}" />), the depression magnitude{' '}
          <InlineMath math="\Delta T_f = T_f^\circ - T_f = +0.186\text{ K}" /> is always positive!
        </p>
      </div>
    </div>
  );
};
