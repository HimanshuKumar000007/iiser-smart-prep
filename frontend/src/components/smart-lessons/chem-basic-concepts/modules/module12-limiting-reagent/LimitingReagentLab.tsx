import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, AlertTriangle } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { computeLimitingReaction } from '../../chemEngine';

interface LRPreset {
  id: string;
  label: string;
  eqTex: string;
  r1: { formula: string; coeff: number; defMol: number };
  r2: { formula: string; coeff: number; defMol: number };
  products: { formula: string; coeff: number }[];
}

const LR_PRESETS: LRPreset[] = [
  {
    id: 'water',
    label: '2H₂ + O₂ → 2H₂O',
    eqTex: String.raw`2\mathrm{H_2} + \mathrm{O_2} \longrightarrow 2\mathrm{H_2O}`,
    r1: { formula: 'H2', coeff: 2, defMol: 3.0 },
    r2: { formula: 'O2', coeff: 1, defMol: 2.0 },
    products: [{ formula: 'H2O', coeff: 2 }],
  },
  {
    id: 'ammonia',
    label: 'N₂ + 3H₂ → 2NH₃',
    eqTex: String.raw`\mathrm{N_2} + 3\mathrm{H_2} \longrightarrow 2\mathrm{NH_3}`,
    r1: { formula: 'N2', coeff: 1, defMol: 2.0 },
    r2: { formula: 'H2', coeff: 3, defMol: 4.5 },
    products: [{ formula: 'NH3', coeff: 2 }],
  },
  {
    id: 'methane',
    label: 'CH₄ + 2O₂ → CO₂ + 2H₂O',
    eqTex: String.raw`\mathrm{CH_4} + 2\mathrm{O_2} \longrightarrow \mathrm{CO_2} + 2\mathrm{H_2O}`,
    r1: { formula: 'CH4', coeff: 1, defMol: 1.0 },
    r2: { formula: 'O2', coeff: 2, defMol: 3.0 },
    products: [{ formula: 'CO2', coeff: 1 }, { formula: 'H2O', coeff: 2 }],
  },
];

export const LimitingReagentLab: React.FC = () => {
  const [presetId, setPresetId] = useState('water');
  const [inputUnit, setInputUnit] = useState<'mol' | 'g'>('mol');
  const [qty1, setQty1] = useState(3.0);
  const [qty2, setQty2] = useState(2.0);
  const [progress, setProgress] = useState(1.0);
  const [useActualYield, setUseActualYield] = useState(false);
  const [actualYieldG, setActualYieldG] = useState(43.2);

  const preset = LR_PRESETS.find((p) => p.id === presetId) ?? LR_PRESETS[0];

  const sim = useMemo(
    () =>
      computeLimitingReaction({
        reactants: [
          { formula: preset.r1.formula, coeff: preset.r1.coeff, initialQty: qty1 },
          { formula: preset.r2.formula, coeff: preset.r2.coeff, initialQty: qty2 },
        ],
        products: preset.products,
        inputUnit,
        progressFraction: progress,
        actualYieldMassG: useActualYield ? actualYieldG : undefined,
      }),
    [preset, qty1, qty2, inputUnit, progress, useActualYield, actualYieldG]
  );

  const pMain = sim.productStates[0];

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 12
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Limiting Reagent and Reaction Yield Laboratory
          </h3>
          <p className="text-xs text-slate-400">
            Identify the limiting reagent via nᵢ / νᵢ, track consumed and remaining excess amounts, and verify mass conservation &amp; % yield.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPresetId('water');
            setInputUnit('mol');
            setQty1(3.0);
            setQty2(2.0);
            setProgress(1.0);
            setUseActualYield(false);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset laboratory
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {LR_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setInputUnit('mol');
              setQty1(p.r1.defMol);
              setQty2(p.r2.defMol);
            }}
            className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${p.id === presetId ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <BlockMath math={preset.eqTex} className="my-1 py-2.5" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3">
          <div className="flex gap-2 text-xs">
            <button type="button" onClick={() => setInputUnit('mol')} className={`flex-1 py-1.5 rounded-lg font-bold border cursor-pointer ${inputUnit === 'mol' ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>Moles (mol)</button>
            <button type="button" onClick={() => setInputUnit('g')} className={`flex-1 py-1.5 rounded-lg font-bold border cursor-pointer ${inputUnit === 'g' ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>Mass (g)</button>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Initial {preset.r1.formula} ({inputUnit})</span><span className="font-mono text-amber-300">{qty1} {inputUnit}</span></div>
            <input type="range" min={0} max={inputUnit === 'mol' ? 6 : 64} step={inputUnit === 'mol' ? 0.5 : 2} value={qty1} onChange={(e) => setQty1(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Initial {preset.r2.formula} ({inputUnit})</span><span className="font-mono text-cyan-300">{qty2} {inputUnit}</span></div>
            <input type="range" min={0} max={inputUnit === 'mol' ? 6 : 64} step={inputUnit === 'mol' ? 0.5 : 2} value={qty2} onChange={(e) => setQty2(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Reaction Progress</span><span className="font-mono text-emerald-300">{(progress * 100).toFixed(0)}%</span></div>
            <input type="range" min={0} max={1} step={0.1} value={progress} onChange={(e) => setProgress(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>

          <button
            type="button"
            onClick={() => {
              setInputUnit('mol');
              setQty1(preset.r1.coeff);
              setQty2(preset.r2.coeff);
              setProgress(1.0);
            }}
            className="w-full py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-xs font-bold text-emerald-200 cursor-pointer"
          >
            Explore exact stoichiometric proportions
          </button>

          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 space-y-2 text-xs">
            <label className="flex items-center gap-2 text-slate-200 cursor-pointer">
              <input type="checkbox" checked={useActualYield} onChange={(e) => setUseActualYield(e.target.checked)} className="accent-amber-400" />
              Compute % Yield from Actual Mass (g)
            </label>
            {useActualYield && (
              <input type="number" step={0.5} value={actualYieldG} onChange={(e) => setActualYieldG(Number(e.target.value))} className="w-full rounded-lg bg-[#050814] border border-white/15 px-2.5 py-1.5 font-mono text-amber-300" />
            )}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {sim.valid && (
            <>
              <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-3 text-xs">
                <span className="text-[10px] font-mono uppercase text-amber-300 block">Limiting Reagent Verdict</span>
                <strong className="text-sm text-white font-heading">{sim.limitingLabel}</strong>
                <span className="text-slate-300 ml-2 font-mono">(ξ_max = {sim.xiMax.toFixed(2)} mol)</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                {sim.reactantStates.map((r) => (
                  <div key={r.formula} className="rounded-xl bg-[#070B18] border border-white/10 p-3 space-y-1">
                    <div className="font-bold text-cyan-300">{r.formula} (ν = {r.coeff})</div>
                    <div>n/ν ratio: <strong className="text-white">{r.ratioNOverNu.toFixed(2)}</strong></div>
                    <div>Remaining: <strong className="text-amber-300">{r.remainingMol.toFixed(2)} mol</strong></div>
                  </div>
                ))}
              </div>

              {pMain && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                  <div className="rounded-xl bg-[#070B18] border border-emerald-500/25 p-3">
                    <div className="text-[10px] text-emerald-300 uppercase">{pMain.formula} Formed</div>
                    <div className="text-base font-extrabold text-white">{pMain.formedMol.toFixed(2)} mol</div>
                    <div className="text-[10px] text-slate-400">{pMain.formedMassG.toFixed(2)} g</div>
                  </div>
                  <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
                    <div className="text-[10px] text-slate-400 uppercase">Max Theoretical</div>
                    <div className="text-base font-extrabold text-cyan-300">{pMain.theoreticalMaxMassG.toFixed(2)} g</div>
                  </div>
                  <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
                    <div className="text-[10px] text-slate-400 uppercase">Mass Balance</div>
                    <div className="text-sm font-bold text-emerald-300">{sim.initialTotalMassG.toFixed(2)}g → {sim.currentTotalMassG.toFixed(2)}g</div>
                  </div>
                </div>
              )}

              {useActualYield && pMain && (
                <div className={`rounded-xl border p-3 text-xs font-mono ${pMain.yieldWarning ? 'bg-rose-500/15 border-rose-400/30 text-rose-200' : 'bg-emerald-500/10 border-emerald-400/25 text-emerald-200'}`}>
                  {pMain.percentYield !== null && <div><strong>% Yield = {pMain.percentYield.toFixed(2)}%</strong></div>}
                  {pMain.yieldWarning && <div className="flex items-center gap-1.5 mt-1"><AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {pMain.yieldWarning}</div>}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
