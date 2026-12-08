import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';

type LawId = 'conservation' | 'definite' | 'multiple' | 'gay_lussac' | 'avogadro';

export const ChemicalCombinationLawsLab: React.FC = () => {
  const [law, setLaw] = useState<LawId>('conservation');
  const [scaleMol, setScaleMol] = useState(1);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 03
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Chemical Combination Laws Laboratory
          </h3>
          <p className="text-xs text-slate-400">
            Switch between all five classical laws and scale reaction quantities to verify mass, proportion, and gas-volume invariance.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setLaw('conservation');
            setScaleMol(1);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {[
          { id: 'conservation', label: 'A · Conservation of Mass' },
          { id: 'definite', label: 'B · Definite Proportions' },
          { id: 'multiple', label: 'C · Multiple Proportions' },
          { id: 'gay_lussac', label: 'D · Gay-Lussac Volumes' },
          { id: 'avogadro', label: "E · Avogadro's Law" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLaw(item.id as LawId)}
            className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${law === item.id ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div>
        <div className="flex justify-between text-xs text-slate-300 mb-1">
          <span>Quantity Scale Factor</span>
          <span className="font-mono text-cyan-300">{scaleMol}×</span>
        </div>
        <input type="range" min={1} max={5} step={1} value={scaleMol} onChange={(e) => setScaleMol(Number(e.target.value))} className="w-full accent-cyan-400" />
      </div>

      {law === 'conservation' && (
        <div className="space-y-3">
          <BlockMath math={String.raw`\mathrm{2H_2 + O_2 \rightarrow 2H_2O}: \quad \text{Before: } ${(4 * scaleMol)}g\ \mathrm{H_2} + ${(32 * scaleMol)}g\ \mathrm{O_2} = \boxed{${(36 * scaleMol)}g} \quad\text{After: } \boxed{${(36 * scaleMol)}g\ \mathrm{H_2O}}`} />
          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="rounded-xl bg-[#070B18] border border-cyan-500/25 p-3">Reactants: {(2 * scaleMol)} mol H₂ + {scaleMol} mol O₂ ({3 * scaleMol} molecules)</div>
            <div className="rounded-xl bg-[#070B18] border border-emerald-500/25 p-3">Products: {(2 * scaleMol)} mol H₂O ({2 * scaleMol} molecules — atom count conserved, molecule count changed!)</div>
          </div>
        </div>
      )}

      {law === 'definite' && (
        <div className="space-y-3">
          <BlockMath math={String.raw`\mathrm{H_2O}\text{ Sample Mass } = ${(18 * scaleMol)}g \implies m_{\mathrm{H}} : m_{\mathrm{O}} = ${(2 * scaleMol)} : ${(16 * scaleMol)} = \boxed{1 : 8}`} />
          <p className="text-xs text-slate-300">Changing the total sample size from 18 g to {18 * scaleMol} g scales H and O masses identically, preserving the fixed 1:8 mass ratio.</p>
        </div>
      )}

      {law === 'multiple' && (
        <div className="space-y-3">
          <BlockMath math={String.raw`\text{Fixed } m_{\mathrm{C}} = ${(12 * scaleMol)}g \implies \mathrm{CO}: ${(16 * scaleMol)}g\ \mathrm{O}, \quad \mathrm{CO_2}: ${(32 * scaleMol)}g\ \mathrm{O} \implies \text{Ratio} = \boxed{1 : 2}`} />
          <p className="text-xs text-slate-300">For any fixed carbon mass, the oxygen masses combining with it in CO and CO₂ stand strictly in the simple whole-number ratio 1 : 2.</p>
        </div>
      )}

      {law === 'gay_lussac' && (
        <div className="space-y-3">
          <BlockMath math={String.raw`\mathrm{H_2(g) + Cl_2(g) \rightarrow 2HCl(g)} \implies ${(10 * scaleMol)}\text{ mL } \mathrm{H_2} + ${(10 * scaleMol)}\text{ mL } \mathrm{Cl_2} \rightarrow ${(20 * scaleMol)}\text{ mL } \mathrm{HCl}\;\; (\boxed{1:1:2}\text{ at const }T, P)`} />
        </div>
      )}

      {law === 'avogadro' && (
        <div className="space-y-3">
          <BlockMath math={String.raw`T = 273.15\text{ K}, P = 1\text{ atm}, n = ${scaleMol}\text{ mol} \implies V \approx ${(22.414 * scaleMol).toFixed(2)}\text{ L}, \quad N = ${scaleMol}N_A`} />
          <p className="text-xs text-slate-300">At constant T and P, volume V is directly proportional to gas particle count n (even though {scaleMol} mol H₂ weighs {2 * scaleMol} g while {scaleMol} mol O₂ weighs {32 * scaleMol} g).</p>
        </div>
      )}
    </div>
  );
};
