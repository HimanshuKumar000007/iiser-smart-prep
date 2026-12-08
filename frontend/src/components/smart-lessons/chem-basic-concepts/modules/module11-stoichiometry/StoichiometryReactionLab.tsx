import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { AVOGADRO_CONSTANT, calculateFormulaMass, computePurityAndYield } from '../../chemEngine';

const STOICH_REACTIONS = [
  {
    id: 'ch4',
    label: 'CH₄ + 2O₂ → CO₂ + 2H₂O',
    reactant: 'CH4',
    rCoeff: 1,
    product: 'CO2',
    pCoeff: 1,
    extraProduct: 'H2O',
    epCoeff: 2,
    coReactant: 'O2',
    crCoeff: 2,
    defaultMass: 16,
  },
  {
    id: 'caco3',
    label: 'CaCO₃ → CaO + CO₂',
    reactant: 'CaCO3',
    rCoeff: 1,
    product: 'CO2',
    pCoeff: 1,
    extraProduct: 'CaO',
    epCoeff: 1,
    coReactant: null,
    crCoeff: 0,
    defaultMass: 100,
  },
  {
    id: 'water',
    label: '2H₂ + O₂ → 2H₂O',
    reactant: 'H2',
    rCoeff: 2,
    product: 'H2O',
    pCoeff: 2,
    extraProduct: null,
    epCoeff: 0,
    coReactant: 'O2',
    crCoeff: 1,
    defaultMass: 4,
  },
];

export const StoichiometryReactionLab: React.FC = () => {
  const [rxId, setRxId] = useState('ch4');
  const [sampleMassG, setSampleMassG] = useState(16);
  const [purityPct, setPurityPct] = useState(100);
  const [extentFrac, setExtentFrac] = useState(1.0);

  const rx = STOICH_REACTIONS.find((r) => r.id === rxId) ?? STOICH_REACTIONS[0];
  const rMassInfo = calculateFormulaMass(rx.reactant);
  const pMassInfo = calculateFormulaMass(rx.product);

  const calc = useMemo(
    () =>
      computePurityAndYield({
        sampleMassG,
        purityPercent: purityPct,
        reactantFormula: rx.reactant,
        reactantCoeff: rx.rCoeff,
        productFormula: rx.product,
        productCoeff: rx.pCoeff,
      }),
    [sampleMassG, purityPct, rx]
  );

  const pureReactMol = calc.pureReactantMassG / rMassInfo.molarMassGPerMol;
  const formedMol = (rx.pCoeff / rx.rCoeff) * pureReactMol * extentFrac;
  const formedMassG = formedMol * pMassInfo.molarMassGPerMol;
  const formedParticles = formedMol * AVOGADRO_CONSTANT;

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 11
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Stoichiometric Reaction and Mole Ratio Simulator
          </h3>
          <p className="text-xs text-slate-400">
            Convert reactive pure mass to moles, apply balanced stoichiometric ratios, and inspect product mass, particle counts, and extent ξ.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setRxId('ch4');
            setSampleMassG(16);
            setPurityPct(100);
            setExtentFrac(1.0);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Balanced Reaction</label>
            <select
              value={rxId}
              onChange={(e) => {
                const next = STOICH_REACTIONS.find((r) => r.id === e.target.value) ?? STOICH_REACTIONS[0];
                setRxId(next.id);
                setSampleMassG(next.defaultMass);
              }}
              className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white"
            >
              {STOICH_REACTIONS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Sample {rx.reactant} Mass (g)</span><span className="font-mono text-amber-300">{sampleMassG} g</span></div>
            <input type="range" min={1} max={150} step={1} value={sampleMassG} onChange={(e) => setSampleMassG(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Sample % Purity</span><span className="font-mono text-cyan-300">{purityPct}%</span></div>
            <input type="range" min={10} max={100} step={5} value={purityPct} onChange={(e) => setPurityPct(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Reaction Progress (ξ / ξ_max)</span><span className="font-mono text-emerald-300">{(extentFrac * 100).toFixed(0)}%</span></div>
            <input type="range" min={0} max={1} step={0.1} value={extentFrac} onChange={(e) => setExtentFrac(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Pure {rx.reactant}</div>
              <div className="text-base font-extrabold text-amber-300 font-mono">{pureReactMol.toFixed(3)} mol</div>
              <div className="text-[10px] text-slate-400 font-mono">({calc.pureReactantMassG.toFixed(1)} g)</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-cyan-500/25 p-3">
              <div className="text-[10px] font-mono text-cyan-300 uppercase">Formed {rx.product}</div>
              <div className="text-base font-extrabold text-white font-mono">{formedMassG.toFixed(2)} g</div>
              <div className="text-[10px] text-slate-400 font-mono">({formedMol.toFixed(3)} mol)</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-emerald-500/25 p-3">
              <div className="text-[10px] font-mono text-emerald-300 uppercase">Molecules Formed</div>
              <div className="text-sm font-extrabold text-emerald-300 font-mono mt-0.5">{formedParticles.toExponential(2)}</div>
            </div>
          </div>

          <BlockMath math={String.raw`\text{Pure } m_{\mathrm{${rx.reactant}}} = ${calc.pureReactantMassG.toFixed(1)}\,\mathrm{g} \implies n_{\mathrm{${rx.product}}} = \frac{${rx.pCoeff}}{${rx.rCoeff}}(${pureReactMol.toFixed(2)}\,\mathrm{mol}) \times ${extentFrac.toFixed(1)} = ${formedMol.toFixed(2)}\,\mathrm{mol} \implies \boxed{${formedMassG.toFixed(2)}\,\mathrm{g}}`} />
          <p className="text-[11px] text-slate-400">Assumes inert impurities and sufficient co-reactants for the specified extent.</p>
        </div>
      </div>
    </div>
  );
};
