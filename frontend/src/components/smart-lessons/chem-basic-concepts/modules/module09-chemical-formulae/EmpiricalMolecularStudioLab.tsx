import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, Plus, Trash2, AlertTriangle } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { deriveEmpiricalAndMolecular, ELEMENTS_DATA } from '../../chemEngine';

interface CompRow {
  symbol: string;
  value: number;
}

const DEFAULT_ROWS: CompRow[] = [
  { symbol: 'C', value: 40.0 },
  { symbol: 'H', value: 6.67 },
  { symbol: 'O', value: 53.33 },
];

export const EmpiricalMolecularStudioLab: React.FC = () => {
  const [rows, setRows] = useState<CompRow[]>(DEFAULT_ROWS);
  const [inputMode, setInputMode] = useState<'percent' | 'mass'>('percent');
  const [useMolMass, setUseMolMass] = useState(true);
  const [molMass, setMolMass] = useState(180);

  const res = useMemo(
    () => deriveEmpiricalAndMolecular(rows, inputMode, useMolMass ? molMass : undefined),
    [rows, inputMode, useMolMass, molMass]
  );

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 09
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Empirical and Molecular Formula Derivation Studio
          </h3>
          <p className="text-xs text-slate-400">
            Convert elemental % or mass into moles, scale fractional ratios cleanly (×2, ×3, ×4), and solve molecular multiplier k = M_M / M_E.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setRows(DEFAULT_ROWS);
            setInputMode('percent');
            setUseMolMass(true);
            setMolMass(180);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <button type="button" onClick={() => { setRows(DEFAULT_ROWS); setInputMode('percent'); setUseMolMass(true); setMolMass(180); }} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 cursor-pointer">
          Glucose (C 40%, H 6.67%, O 53.33%)
        </button>
        <button type="button" onClick={() => { setRows([{ symbol: 'C', value: 92.31 }, { symbol: 'H', value: 7.69 }]); setInputMode('percent'); setUseMolMass(true); setMolMass(78); }} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 cursor-pointer">
          Benzene (1:1 CH, M=78)
        </button>
        <button type="button" onClick={() => { setRows([{ symbol: 'Fe', value: 70 }, { symbol: 'O', value: 30 }]); setInputMode('percent'); setUseMolMass(false); }} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 cursor-pointer">
          Iron Oxide (Fe 70%, O 30% → 1:1.5 → Fe₂O₃)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3">
          <div className="flex gap-2 text-xs">
            <button type="button" onClick={() => setInputMode('percent')} className={`flex-1 py-1.5 rounded-lg font-bold border cursor-pointer ${inputMode === 'percent' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
              % Mass
            </button>
            <button type="button" onClick={() => setInputMode('mass')} className={`flex-1 py-1.5 rounded-lg font-bold border cursor-pointer ${inputMode === 'mass' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
              Direct Mass (g)
            </button>
          </div>

          <div className="space-y-1.5">
            {rows.map((r, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs font-mono">
                <select value={r.symbol} onChange={(e) => setRows((p) => p.map((x, j) => (j === idx ? { ...x, symbol: e.target.value } : x)))} className="rounded-lg bg-[#070B18] border border-white/15 px-2 py-1.5 text-white">
                  {Object.keys(ELEMENTS_DATA).slice(0, 18).map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <input type="number" step={0.1} value={r.value} onChange={(e) => setRows((p) => p.map((x, j) => (j === idx ? { ...x, value: Number(e.target.value) } : x)))} className="flex-1 rounded-lg bg-[#070B18] border border-white/15 px-2.5 py-1.5 text-amber-300" />
                {rows.length > 2 && (
                  <button type="button" onClick={() => setRows((p) => p.filter((_, j) => j !== idx))} className="p-1.5 text-rose-300 cursor-pointer" aria-label="Remove element">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {rows.length < 4 && (
            <button type="button" onClick={() => setRows((p) => [...p, { symbol: 'N', value: 0 }])} className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-200 cursor-pointer">
              <Plus className="w-3.5 h-3.5" /> Add element
            </button>
          )}

          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 space-y-2 text-xs">
            <label className="flex items-center gap-2 text-slate-200 cursor-pointer">
              <input type="checkbox" checked={useMolMass} onChange={(e) => setUseMolMass(e.target.checked)} className="accent-cyan-400" />
              Derive Molecular Formula from M_M (g/mol)
            </label>
            {useMolMass && (
              <input type="number" value={molMass} onChange={(e) => setMolMass(Number(e.target.value))} className="w-full rounded-lg bg-[#050814] border border-white/15 px-2.5 py-1.5 font-mono text-cyan-300" />
            )}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {!res.valid ? (
            <div className="flex items-start gap-2 rounded-xl bg-rose-500/15 border border-rose-400/30 p-4 text-xs text-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{res.error}</span>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#070B18]">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-cyan-300">
                      <th className="p-2.5">Element</th>
                      <th className="p-2.5 text-right">{inputMode === 'percent' ? 'Mass in 100g' : 'Mass (g)'}</th>
                      <th className="p-2.5 text-right">Moles (n)</th>
                      <th className="p-2.5 text-right">÷ Min Mole</th>
                      <th className="p-2.5 text-right">Whole Ratio</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-slate-200">
                    {res.steps.map((st) => (
                      <tr key={st.symbol}>
                        <td className="p-2.5 font-bold text-white">{st.symbol}</td>
                        <td className="p-2.5 text-right">{st.value.toFixed(2)}</td>
                        <td className="p-2.5 text-right">{st.moles.toFixed(3)}</td>
                        <td className="p-2.5 text-right text-cyan-300">{st.normalized.toFixed(3)}</td>
                        <td className="p-2.5 text-right text-amber-300 font-bold">{st.wholeSubscript}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <BlockMath
                math={
                  res.molecularFormula
                    ? String.raw`\text{Empirical: }\boxed{\mathrm{${res.empiricalFormula}}}\; (M_E=${res.empiricalMass}) \implies k = \frac{${molMass}}{${res.empiricalMass}} = ${res.molecularMultiplierK} \implies \text{Molecular: }\boxed{\mathrm{${res.molecularFormula}}}`
                    : String.raw`\text{Empirical Formula: }\boxed{\mathrm{${res.empiricalFormula}}}\quad (M_E = ${res.empiricalMass}\,\mathrm{g\,mol^{-1}})`
                }
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};
