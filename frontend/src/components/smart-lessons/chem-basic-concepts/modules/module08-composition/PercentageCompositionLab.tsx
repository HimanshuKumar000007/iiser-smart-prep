import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, AlertTriangle } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { calculateFormulaMass } from '../../chemEngine';

const COMP_PRESETS = ['H2O', 'CO2', 'CaCO3', 'NH3', 'H2SO4', 'CuSO4·5H2O'];

export const PercentageCompositionLab: React.FC = () => {
  const [formula, setFormula] = useState('H2O');
  const [sampleMass, setSampleMass] = useState(36);
  const [viewKind, setViewKind] = useState<'mass_pct' | 'atom_pct'>('mass_pct');

  const res = useMemo(() => calculateFormulaMass(formula), [formula]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 08
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Chemical Percentage Composition Explorer
          </h3>
          <p className="text-xs text-slate-400">
            Contrast elemental percentage by mass vs. percentage by atom count, and extract exact element masses from any sample size.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormula('H2O');
            setSampleMass(36);
            setViewKind('mass_pct');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {COMP_PRESETS.map((p) => (
              <button key={p} type="button" onClick={() => setFormula(p)} className={`px-2.5 py-1 rounded-lg text-xs font-mono border cursor-pointer ${formula === p ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-white/5 border-white/10 text-slate-300'}`}>
                {p}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Custom Formula</label>
            <input type="text" value={formula} onChange={(e) => setFormula(e.target.value)} className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-sm font-mono text-white" />
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Sample Mass (g)</span>
              <span className="font-mono text-cyan-300">{sampleMass} g</span>
            </div>
            <input type="range" min={1} max={200} step={1} value={sampleMass} onChange={(e) => setSampleMass(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>

          <div className="flex gap-2 text-xs">
            <button type="button" onClick={() => setViewKind('mass_pct')} className={`flex-1 py-2 rounded-xl font-bold border cursor-pointer ${viewKind === 'mass_pct' ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>
              Mass Percentage %
            </button>
            <button type="button" onClick={() => setViewKind('atom_pct')} className={`flex-1 py-2 rounded-xl font-bold border cursor-pointer ${viewKind === 'atom_pct' ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>
              Atom Count %
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {!res.valid ? (
            <div className="flex items-start gap-2 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{res.error}</span>
            </div>
          ) : (
            <>
              <div className="space-y-2 rounded-2xl bg-[#070B18] border border-white/10 p-4 text-xs font-mono">
                {res.contributions.map((c) => {
                  const pct = viewKind === 'mass_pct' ? c.massPercent : c.atomPercent;
                  const sampleElemG = (c.massPercent / 100) * sampleMass;
                  return (
                    <div key={c.symbol} className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-white font-bold">{c.symbol} ({c.name})</span>
                        <span className="text-amber-300">
                          {pct.toFixed(2)}% · in {sampleMass}g sample: {sampleElemG.toFixed(2)} g
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                        <div className="h-full bg-cyan-400" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {res.hydrateWaterMassPercent !== null && (
                <BlockMath math={String.raw`\%\,\mathrm{H_2O}\text{ in hydrate} = \boxed{${res.hydrateWaterMassPercent.toFixed(2)}\%}`} />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
