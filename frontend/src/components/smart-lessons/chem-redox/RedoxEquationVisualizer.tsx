import React, { useState } from 'react';
import { InlineMath } from './MathView';
import { SpeciesBalanceEntry, verifyAtomAndChargeConservation } from './chemRedoxEngine';

interface RedoxEquationVisualizerProps {
  title: string;
  oxHalf: string;
  redHalf: string;
  overallBalanced: string;
  oxChangeLabel: string;
  redChangeLabel: string;
  reactants: SpeciesBalanceEntry[];
  products: SpeciesBalanceEntry[];
  medium?: string;
}

export const RedoxEquationVisualizer: React.FC<RedoxEquationVisualizerProps> = ({
  title,
  oxHalf,
  redHalf,
  overallBalanced,
  oxChangeLabel,
  redChangeLabel,
  reactants,
  products,
  medium = 'Aqueous',
}) => {
  const [viewMode, setViewMode] = useState<'ox_num' | 'half_rxn' | 'conservation'>('ox_num');
  const check = verifyAtomAndChargeConservation(reactants, products);
  const allElements = Array.from(
    new Set([...Object.keys(check.reactantAtoms), ...Object.keys(check.productAtoms)])
  );

  return (
    <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-3 text-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="font-bold text-white text-sm">{title}</div>
          <div className="text-[11px] font-mono text-cyan-300">Medium: {medium}</div>
        </div>
        <div className="flex flex-wrap gap-1">
          {(
            [
              ['ox_num', 'Oxidation No.'],
              ['half_rxn', 'Half-Reactions'],
              ['conservation', 'Atom & Charge Check'],
            ] as const
          ).map(([m, lbl]) => (
            <button
              key={m}
              type="button"
              onClick={() => setViewMode(m)}
              className={`px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${
                viewMode === m
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 font-mono text-sm text-white overflow-x-auto">
        {overallBalanced}
      </div>

      {viewMode === 'ox_num' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-200 font-mono">
            <div className="text-[10px] uppercase font-bold">Oxidation (Loss of e⁻)</div>
            <div className="mt-1">{oxChangeLabel}</div>
          </div>
          <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-200 font-mono">
            <div className="text-[10px] uppercase font-bold">Reduction (Gain of e⁻)</div>
            <div className="mt-1">{redChangeLabel}</div>
          </div>
        </div>
      )}

      {viewMode === 'half_rxn' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 font-mono">
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25">
            <div className="text-[10px] text-amber-300 uppercase font-bold mb-1">Oxidation Half</div>
            <InlineMath math={oxHalf} />
          </div>
          <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/25">
            <div className="text-[10px] text-cyan-300 uppercase font-bold mb-1">Reduction Half</div>
            <InlineMath math={redHalf} />
          </div>
        </div>
      )}

      {viewMode === 'conservation' && (
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="py-1 pr-3">Atom / Charge</th>
                <th className="py-1 pr-3">Reactants</th>
                <th className="py-1 pr-3">Products</th>
                <th className="py-1">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {allElements.map((el) => {
                const l = check.reactantAtoms[el] ?? 0;
                const r = check.productAtoms[el] ?? 0;
                return (
                  <tr key={el}>
                    <td className="py-1 pr-3 text-white font-bold">{el}</td>
                    <td className="py-1 pr-3">{l}</td>
                    <td className="py-1 pr-3">{r}</td>
                    <td className={l === r ? 'text-emerald-300' : 'text-rose-300'}>
                      {l === r ? 'Conserved' : 'Mismatch'}
                    </td>
                  </tr>
                );
              })}
              <tr>
                <td className="py-1 pr-3 text-amber-300 font-bold">Total Charge</td>
                <td className="py-1 pr-3">{check.reactantCharge >= 0 ? `+${check.reactantCharge}` : check.reactantCharge}</td>
                <td className="py-1 pr-3">{check.productCharge >= 0 ? `+${check.productCharge}` : check.productCharge}</td>
                <td className={check.chargeConserved ? 'text-emerald-300' : 'text-rose-300'}>
                  {check.chargeConserved ? 'Conserved' : 'Unbalanced'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
