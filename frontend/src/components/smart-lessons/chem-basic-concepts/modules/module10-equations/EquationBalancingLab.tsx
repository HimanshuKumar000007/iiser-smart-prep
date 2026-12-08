import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { analyzeAndBalanceEquation } from '../../chemEngine';

interface EquationPreset {
  id: string;
  label: string;
  reactants: string[];
  products: string[];
}

const EQ_PRESETS: EquationPreset[] = [
  { id: 'water', label: 'H₂ + O₂ → H₂O', reactants: ['H2', 'O2'], products: ['H2O'] },
  { id: 'ammonia', label: 'N₂ + H₂ → NH₃', reactants: ['N2', 'H2'], products: ['NH3'] },
  { id: 'methane', label: 'CH₄ + O₂ → CO₂ + H₂O', reactants: ['CH4', 'O2'], products: ['CO2', 'H2O'] },
  { id: 'rust', label: 'Fe + O₂ → Fe₂O₃', reactants: ['Fe', 'O2'], products: ['Fe2O3'] },
  { id: 'al_hcl', label: 'Al + HCl → AlCl₃ + H₂', reactants: ['Al', 'HCl'], products: ['AlCl3', 'H2'] },
];

export const EquationBalancingLab: React.FC = () => {
  const [presetId, setPresetId] = useState('water');
  const preset = EQ_PRESETS.find((e) => e.id === presetId) ?? EQ_PRESETS[0];

  const [rCoeffs, setRCoeffs] = useState<number[]>([1, 1]);
  const [pCoeffs, setPCoeffs] = useState<number[]>([1]);

  const selectPreset = (id: string) => {
    const next = EQ_PRESETS.find((e) => e.id === id) ?? EQ_PRESETS[0];
    setPresetId(id);
    setRCoeffs(new Array(next.reactants.length).fill(1));
    setPCoeffs(new Array(next.products.length).fill(1));
  };

  const audit = useMemo(
    () =>
      analyzeAndBalanceEquation(
        preset.reactants.map((f, i) => ({ formula: f, coeff: rCoeffs[i] ?? 1 })),
        preset.products.map((f, i) => ({ formula: f, coeff: pCoeffs[i] ?? 1 }))
      ),
    [preset, rCoeffs, pCoeffs]
  );

  const revealBalanced = () => {
    if (audit.solvedReactantCoeffs && audit.solvedProductCoeffs) {
      setRCoeffs(audit.solvedReactantCoeffs);
      setPCoeffs(audit.solvedProductCoeffs);
    }
  };

  const eqTex =
    preset.reactants.map((f, i) => `${rCoeffs[i] ?? 1}\\mathrm{${f}}`).join(' + ') +
    ' \\longrightarrow ' +
    preset.products.map((f, i) => `${pCoeffs[i] ?? 1}\\mathrm{${f}}`).join(' + ');

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 10
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Chemical Equation Balancing Laboratory
          </h3>
          <p className="text-xs text-slate-400">
            Adjust stoichiometric coefficients without altering subscripts — elemental atom conservation is audited live.
          </p>
        </div>
        <button
          type="button"
          onClick={() => selectPreset(presetId)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset to 1s
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {EQ_PRESETS.map((p) => (
          <button key={p.id} type="button" onClick={() => selectPreset(p.id)} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${p.id === presetId ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
            {p.label}
          </button>
        ))}
      </div>

      <BlockMath math={eqTex} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Reactant Coefficients</div>
          {preset.reactants.map((f, idx) => (
            <div key={f} className="flex items-center justify-between rounded-xl bg-[#070B18] border border-white/10 p-2.5 text-xs font-mono">
              <span className="text-white font-bold">{f}</span>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setRCoeffs((p) => p.map((c, j) => (j === idx ? Math.max(1, c - 1) : c)))} className="w-7 h-7 rounded-lg bg-white/10 font-bold text-white cursor-pointer">−</button>
                <span className="w-6 text-center font-bold text-amber-300">{rCoeffs[idx]}</span>
                <button type="button" onClick={() => setRCoeffs((p) => p.map((c, j) => (j === idx ? Math.min(12, c + 1) : c)))} className="w-7 h-7 rounded-lg bg-white/10 font-bold text-white cursor-pointer">+</button>
              </div>
            </div>
          ))}

          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300 pt-1">Product Coefficients</div>
          {preset.products.map((f, idx) => (
            <div key={f} className="flex items-center justify-between rounded-xl bg-[#070B18] border border-white/10 p-2.5 text-xs font-mono">
              <span className="text-white font-bold">{f}</span>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setPCoeffs((p) => p.map((c, j) => (j === idx ? Math.max(1, c - 1) : c)))} className="w-7 h-7 rounded-lg bg-white/10 font-bold text-white cursor-pointer">−</button>
                <span className="w-6 text-center font-bold text-amber-300">{pCoeffs[idx]}</span>
                <button type="button" onClick={() => setPCoeffs((p) => p.map((c, j) => (j === idx ? Math.min(12, c + 1) : c)))} className="w-7 h-7 rounded-lg bg-white/10 font-bold text-white cursor-pointer">+</button>
              </div>
            </div>
          ))}

          <button type="button" onClick={revealBalanced} className="w-full py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/35 text-xs font-bold text-cyan-200 cursor-pointer">
            Show Balanced Equation (Algebraic Solver)
          </button>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#070B18]">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300">
                  <th className="p-2.5">Element</th>
                  <th className="p-2.5 text-right">Reactants</th>
                  <th className="p-2.5 text-right">Products</th>
                  <th className="p-2.5 text-center">Check</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-200">
                {audit.elementAudit.map((row) => (
                  <tr key={row.symbol}>
                    <td className="p-2.5 font-bold text-white">{row.symbol}</td>
                    <td className="p-2.5 text-right">{row.lhs}</td>
                    <td className="p-2.5 text-right">{row.rhs}</td>
                    <td className={`p-2.5 text-center font-bold ${row.balanced ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {row.balanced ? 'OK' : '≠'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {audit.isBalanced ? (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-500/15 border border-emerald-400/35 p-3.5 text-xs text-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                <strong>Equation is balanced!</strong>{' '}
                {audit.isSimplestRatio ? 'Coefficients are in simplest whole-number ratio.' : 'Valid balanced multiple (can be simplified further).'}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-xl bg-rose-500/15 border border-rose-400/35 p-3.5 text-xs text-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Equation is not balanced yet — adjust coefficients so every element matches on both sides.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
