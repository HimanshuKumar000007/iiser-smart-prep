import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, AlertTriangle } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { calculateFormulaMass, computeIsotopeWeightedMass } from '../../chemEngine';

const FORMULA_PRESETS = ['H2O', 'NaCl', 'H2SO4', 'Ca(OH)2', 'Al2(SO4)3', 'CuSO4·5H2O'];

export const MolecularMassStudioLab: React.FC = () => {
  const [mode, setMode] = useState<'formula' | 'isotope'>('formula');
  const [formulaInput, setFormulaInput] = useState('CuSO4·5H2O');

  const [m1, setM1] = useState(35);
  const [p1, setP1] = useState(75);
  const [m2, setM2] = useState(37);
  const [p2, setP2] = useState(25);

  const fRes = useMemo(() => calculateFormulaMass(formulaInput), [formulaInput]);
  const isoRes = useMemo(
    () => computeIsotopeWeightedMass([{ label: 'Isotope 1', massU: m1, percentAbundance: p1 }, { label: 'Isotope 2', massU: m2, percentAbundance: p2 }]),
    [m1, p1, m2, p2]
  );

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 05
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Atomic and Molecular Mass Studio
          </h3>
          <p className="text-xs text-slate-400">
            Parse complex parentheses &amp; hydrates under consistent classroom atomic masses, or compute isotope-weighted atomic mass.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormulaInput('CuSO4·5H2O');
            setM1(35); setP1(75); setM2(37); setP2(25);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex gap-2 text-xs">
        <button type="button" onClick={() => setMode('formula')} className={`px-3.5 py-2 rounded-xl font-bold border cursor-pointer ${mode === 'formula' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
          Molecular / Formula-Unit Mass Parser
        </button>
        <button type="button" onClick={() => setMode('isotope')} className={`px-3.5 py-2 rounded-xl font-bold border cursor-pointer ${mode === 'isotope' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
          Isotope Abundance Mode
        </button>
      </div>

      {mode === 'formula' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Chemical Formula</label>
              <input
                type="text"
                value={formulaInput}
                onChange={(e) => setFormulaInput(e.target.value)}
                placeholder="e.g. Al2(SO4)3 or CuSO4·5H2O"
                className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-sm font-mono text-white"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {FORMULA_PRESETS.map((p) => (
                <button key={p} type="button" onClick={() => setFormulaInput(p)} className={`px-2.5 py-1 rounded-lg text-xs font-mono border cursor-pointer ${formulaInput === p ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>
                  {p}
                </button>
              ))}
            </div>
            {!fRes.valid && (
              <div className="flex items-start gap-2 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-200">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{fRes.error}</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-3">
            {fRes.valid && (
              <>
                <div className="grid grid-cols-3 gap-2.5 text-xs">
                  <div className="rounded-xl bg-[#070B18] border border-amber-500/25 p-3">
                    <div className="text-[10px] font-mono text-amber-300 uppercase">Entity Mass (u)</div>
                    <div className="text-lg font-extrabold text-white font-mono">{fRes.massInU} u</div>
                  </div>
                  <div className="rounded-xl bg-[#070B18] border border-cyan-500/25 p-3">
                    <div className="text-[10px] font-mono text-cyan-300 uppercase">Molar Mass</div>
                    <div className="text-lg font-extrabold text-cyan-300 font-mono">{fRes.molarMassGPerMol} g/mol</div>
                  </div>
                  <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Terminology</div>
                    <div className="text-sm font-bold text-emerald-300 capitalize mt-0.5">{fRes.entityKind}</div>
                  </div>
                </div>
                <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#070B18]">
                  <table className="w-full text-left text-xs font-mono border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-cyan-300">
                        <th className="p-2.5">Element</th>
                        <th className="p-2.5 text-right">Count</th>
                        <th className="p-2.5 text-right">Atomic Mass (u)</th>
                        <th className="p-2.5 text-right">Contribution</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-slate-200">
                      {fRes.contributions.map((c) => (
                        <tr key={c.symbol}>
                          <td className="p-2.5 font-bold">{c.symbol} ({c.name})</td>
                          <td className="p-2.5 text-right">{c.count}</td>
                          <td className="p-2.5 text-right">{c.atomicMass}</td>
                          <td className="p-2.5 text-right text-amber-300">{c.massContribution} u ({c.massPercent.toFixed(1)}%)</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-3 rounded-xl bg-[#070B18] border border-white/10 p-4 font-mono">
            <div className="grid grid-cols-2 gap-2">
              <div><span className="text-slate-400">Mass 1 (u)</span><input type="number" value={m1} onChange={(e) => setM1(Number(e.target.value))} className="w-full mt-1 rounded bg-[#050814] border border-white/15 px-2 py-1 text-white" /></div>
              <div><span className="text-slate-400">Abundance 1 (%)</span><input type="number" value={p1} onChange={(e) => setP1(Number(e.target.value))} className="w-full mt-1 rounded bg-[#050814] border border-white/15 px-2 py-1 text-cyan-300" /></div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div><span className="text-slate-400">Mass 2 (u)</span><input type="number" value={m2} onChange={(e) => setM2(Number(e.target.value))} className="w-full mt-1 rounded bg-[#050814] border border-white/15 px-2 py-1 text-white" /></div>
              <div><span className="text-slate-400">Abundance 2 (%)</span><input type="number" value={p2} onChange={(e) => setP2(Number(e.target.value))} className="w-full mt-1 rounded bg-[#050814] border border-white/15 px-2 py-1 text-amber-300" /></div>
            </div>
          </div>
          <div className="space-y-2">
            {!isoRes.valid ? (
              <div className="rounded-xl bg-rose-500/15 border border-rose-400/30 p-3 text-rose-200">{isoRes.error}</div>
            ) : (
              <BlockMath math={String.raw`\bar{m} = \frac{${p1}(${m1}) + ${p2}(${m2})}{100} = \boxed{${isoRes.avgMassU.toFixed(3)}\,\mathrm{u}}`} />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
