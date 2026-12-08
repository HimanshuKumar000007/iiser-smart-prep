import React, { useState } from 'react';
import { InlineMath } from './MathView';
import { VITAMIN_BENCHMARKS } from './chemBiomoleculesEngine';

export const Module07Vitamins: React.FC = () => {
  const [filterMode, setFilterMode] = useState<'all' | 'Fat-Soluble' | 'Water-Soluble'>('all');

  const rows =
    filterMode === 'all'
      ? VITAMIN_BENCHMARKS
      : VITAMIN_BENCHMARKS.filter((v) => v.solubility === filterMode);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Classification, Storage &amp; the Vitamin <InlineMath math={String.raw`\text{B}_{12}`} /> Exception
        </h3>
        <p>
          Vitamins are essential organic micronutrients required in tiny quantities (not synthesised sufficiently in human cells). They divide cleanly into two solubility groups:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
          <li>
            <strong>Fat-Soluble Vitamins (<InlineMath math={String.raw`\text{A, D, E, K}`} />):</strong> Soluble in fats/oils, stored in <strong>liver and adipose tissue</strong>; excess intake can cause hypervitaminosis.
          </li>
          <li>
            <strong>Water-Soluble Vitamins (<InlineMath math={String.raw`\text{B-complex, C}`} />):</strong> Supplied regularly in diet because excess dissolves in water and is excreted in urine — <strong>EXCEPT Vitamin <InlineMath math={String.raw`\text{B}_{12}`} /></strong> (cyanocobalamin, containing Cobalt!), which IS stored in the human liver!
          </li>
        </ul>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
              Interactive Laboratory • 07
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Vitamin Solubility &amp; Deficiency Diagnostic Matrix
            </h4>
          </div>

          <div className="flex gap-1.5">
            {(['all', 'Fat-Soluble', 'Water-Soluble'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilterMode(mode)}
                className={`px-3 py-1 rounded-xl text-xs font-mono cursor-pointer border ${
                  filterMode === mode
                    ? 'bg-cyan-500 text-black font-bold border-cyan-400'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {mode === 'all' ? 'All (9)' : mode}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/5 text-amber-300 font-mono uppercase">
              <tr>
                <th className="p-2.5">Vitamin</th>
                <th className="p-2.5">Class &amp; Storage</th>
                <th className="p-2.5">Deficiency Disease / Symptoms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300">
              {rows.map((v) => (
                <tr key={v.id}>
                  <td className="p-2.5 font-semibold text-white">
                    {v.name} <span className="text-xs text-slate-400 font-normal">({v.chemicalName})</span>
                  </td>
                  <td className="p-2.5 font-mono text-xs">
                    <span className={v.solubility === 'Fat-Soluble' ? 'text-amber-300' : 'text-cyan-300'}>
                      {v.solubility}
                    </span>
                    <div className="text-[11px] text-slate-400">
                      {v.storedInLiver ? 'Stored in body' : 'Excreted in urine'}
                    </div>
                  </td>
                  <td className="p-2.5 text-slate-200">{v.deficiency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
