import React, { useMemo, useState } from 'react';
import { RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';
import {
  analyzeAndBalanceEquation,
  parseCustomEquationString,
  computeLimitingReaction,
  computePurityAndYield,
  computeSolutionStoichiometry,
  computeBinaryMixture,
} from '../../../chemEngine';
import { BlockMath, useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

function useLabStyles() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    shell: isLight
      ? 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-200 bg-white p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-sm text-slate-900'
      : 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-xl text-white',
    inset: isLight
      ? 'rounded-xl bg-slate-50 border border-slate-200 text-slate-800'
      : 'rounded-xl bg-[#070B18] border border-white/10 text-slate-200',
    btnNeutral: isLight
      ? 'min-h-[38px] bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800'
      : 'min-h-[38px] bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200',
    input: isLight
      ? 'min-h-[40px] bg-white border border-slate-300 text-slate-900 rounded-lg px-2.5 py-1.5 font-mono text-sm'
      : 'min-h-[40px] bg-[#050814] border border-white/15 text-white rounded-lg px-2.5 py-1.5 font-mono text-sm',
  };
}

// ============================================================================
// 13. CHEMICAL EQUATION BALANCER (Topic 8 · Mod 8.7)
// ============================================================================
const EQ_PRESETS = [
  { id: 'h2o', label: 'H₂ + O₂ → H₂O', r: ['H2', 'O2'], p: ['H2O'] },
  { id: 'nh3', label: 'N₂ + H₂ → NH₃', r: ['N2', 'H2'], p: ['NH3'] },
  { id: 'ch4', label: 'CH₄ + O₂ → CO₂ + H₂O', r: ['CH4', 'O2'], p: ['CO2', 'H2O'] },
  { id: 'fe2o3', label: 'Fe + O₂ → Fe₂O₃', r: ['Fe', 'O2'], p: ['Fe2O3'] },
  { id: 'al2o3', label: 'Al + O₂ → Al₂O₃', r: ['Al', 'O2'], p: ['Al2O3'] },
  { id: 'caco3', label: 'CaCO₃ → CaO + CO₂', r: ['CaCO3'], p: ['CaO', 'CO2'] },
];

export const ChemicalEquationBalancer: React.FC = () => {
  const st = useLabStyles();
  const [mode, setMode] = useState<'preset' | 'custom'>('preset');
  const [presetId, setPresetId] = useState('ch4');
  const preset = EQ_PRESETS.find((e) => e.id === presetId) ?? EQ_PRESETS[0];
  const [rCoeffs, setRCoeffs] = useState<number[]>([1, 1]);
  const [pCoeffs, setPCoeffs] = useState<number[]>([1, 1]);
  const [customStr, setCustomStr] = useState('Ag+(aq) + Cl-(aq) -> AgCl(s)');

  const presetAudit = useMemo(
    () =>
      analyzeAndBalanceEquation(
        preset.r.map((f, i) => ({ formula: f, coeff: rCoeffs[i] ?? 1 })),
        preset.p.map((f, i) => ({ formula: f, coeff: pCoeffs[i] ?? 1 }))
      ),
    [preset, rCoeffs, pCoeffs]
  );

  const customAudit = useMemo(() => parseCustomEquationString(customStr), [customStr]);

  const selectPreset = (id: string) => {
    const nxt = EQ_PRESETS.find((e) => e.id === id) ?? EQ_PRESETS[0];
    setPresetId(id);
    setRCoeffs(new Array(nxt.r.length).fill(1));
    setPCoeffs(new Array(nxt.p.length).fill(1));
  };

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 13 · Conservation of Atoms &amp; Charge
          </span>
          <h4 className="text-base font-bold font-heading">Chemical Equation Balancer &amp; Validator</h4>
        </div>
        <button
          type="button"
          onClick={() => selectPreset(presetId)}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="flex gap-2 text-xs">
        <button type="button" onClick={() => setMode('preset')} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${mode === 'preset' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral}`}>
          Predefined Equations
        </button>
        <button type="button" onClick={() => setMode('custom')} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${mode === 'custom' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral}`}>
          Custom / Net-Ionic Validator
        </button>
      </div>

      {mode === 'preset' ? (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {EQ_PRESETS.map((p) => (
              <button key={p.id} type="button" onClick={() => selectPreset(p.id)} className={`px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${presetId === p.id ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral}`}>
                {p.label}
              </button>
            ))}
          </div>

          <BlockMath
            math={
              preset.r.map((f, i) => `${rCoeffs[i] ?? 1}\\ce{${f}}`).join(' + ') +
              ' \\longrightarrow ' +
              preset.p.map((f, i) => `${pCoeffs[i] ?? 1}\\ce{${f}}`).join(' + ')
            }
            className="my-1 py-2"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-2">
              {preset.r.map((f, idx) => (
                <div key={`r-${f}`} className={`p-2.5 flex items-center justify-between font-mono ${st.inset}`}>
                  <span>Reactant {f}</span>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setRCoeffs((p) => p.map((c, j) => (j === idx ? Math.max(1, c - 1) : c)))} className={`w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer ${st.btnNeutral}`}>−</button>
                    <strong className="w-6 text-center text-amber-400">{rCoeffs[idx]}</strong>
                    <button type="button" onClick={() => setRCoeffs((p) => p.map((c, j) => (j === idx ? Math.min(12, c + 1) : c)))} className={`w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer ${st.btnNeutral}`}>+</button>
                  </div>
                </div>
              ))}
              {preset.p.map((f, idx) => (
                <div key={`p-${f}`} className={`p-2.5 flex items-center justify-between font-mono ${st.inset}`}>
                  <span>Product {f}</span>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setPCoeffs((p) => p.map((c, j) => (j === idx ? Math.max(1, c - 1) : c)))} className={`w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer ${st.btnNeutral}`}>−</button>
                    <strong className="w-6 text-center text-cyan-400">{pCoeffs[idx]}</strong>
                    <button type="button" onClick={() => setPCoeffs((p) => p.map((c, j) => (j === idx ? Math.min(12, c + 1) : c)))} className={`w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer ${st.btnNeutral}`}>+</button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  if (presetAudit.solvedReactantCoeffs && presetAudit.solvedProductCoeffs) {
                    setRCoeffs(presetAudit.solvedReactantCoeffs);
                    setPCoeffs(presetAudit.solvedProductCoeffs);
                  }
                }}
                className="w-full min-h-[40px] py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-bold cursor-pointer"
              >
                Reveal Algebraic Solution
              </button>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
              <div className={`overflow-x-auto ${st.inset}`}>
                <table className="w-full text-left font-mono text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-cyan-400">
                      <th className="p-2">Element</th>
                      <th className="p-2 text-right">LHS Atoms</th>
                      <th className="p-2 text-right">RHS Atoms</th>
                      <th className="p-2 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {presetAudit.elementAudit.map((row) => (
                      <tr key={row.symbol}>
                        <td className="p-2 font-bold">{row.symbol}</td>
                        <td className="p-2 text-right">{row.lhs}</td>
                        <td className="p-2 text-right">{row.rhs}</td>
                        <td className={`p-2 text-center font-bold ${row.balanced ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {row.balanced ? 'Balanced' : 'Unbalanced'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {presetAudit.isBalanced && (
                <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{presetAudit.isSimplestRatio ? 'Balanced in simplest integer ratio!' : 'Balanced (valid scaled multiple).'}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <input
            type="text"
            value={customStr}
            onChange={(e) => setCustomStr(e.target.value)}
            placeholder="e.g. Ag+(aq) + Cl-(aq) -> AgCl(s) or C2H6 + O2 -> CO2 + H2O"
            className={`w-full ${st.input}`}
          />
          {!customAudit.valid ? (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 flex gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" /> {customAudit.error}
            </div>
          ) : (
            <div className={`p-3 space-y-2 font-mono ${st.inset}`}>
              <div className="flex flex-wrap gap-3">
                <span className={customAudit.atomsBalanced ? 'text-emerald-400' : 'text-rose-400'}>
                  Atoms: {customAudit.atomsBalanced ? 'Conserved' : 'Imbalanced'}
                </span>
                {customAudit.hasCharge && (
                  <span className={customAudit.chargeBalanced ? 'text-emerald-400' : 'text-rose-400'}>
                    Net Charge: LHS ({customAudit.lhsCharge}) vs RHS ({customAudit.rhsCharge})
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 14. LIMITING REAGENT SIMULATOR (Topic 9 · Mod 9.6)
// ============================================================================
export const LimitingReagentSimulator: React.FC = () => {
  const st = useLabStyles();
  const [nH2, setNH2] = useState(5);
  const [nO2, setNO2] = useState(2);
  const [actualYieldG, setActualYieldG] = useState(57.6);

  const sim = useMemo(
    () =>
      computeLimitingReaction({
        reactants: [
          { formula: 'H2', coeff: 2, initialQty: nH2 },
          { formula: 'O2', coeff: 1, initialQty: nO2 },
        ],
        products: [{ formula: 'H2O', coeff: 2 }],
        inputUnit: 'mol',
        progressFraction: 1,
        actualYieldMassG: actualYieldG,
      }),
    [nH2, nO2, actualYieldG]
  );

  const h2RemCount = Math.min(8, Math.round(sim.reactantStates[0]?.remainingMol ?? 0));
  const o2RemCount = Math.min(8, Math.round(sim.reactantStates[1]?.remainingMol ?? 0));
  const h2oCount = Math.min(8, Math.round(sim.productStates[0]?.formedMol ?? 0));

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 14 · Particle-Level Conservation &amp; Yield
          </span>
          <h4 className="text-base font-bold font-heading">Limiting Reagent Particle Simulator</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setNH2(5);
            setNO2(2);
            setActualYieldG(57.6);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <BlockMath math={String.raw`\ce{2H2 + O2 -> 2H2O}`} className="my-1 py-2" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5">
          <div>
            <div className="flex justify-between font-mono mb-1">
              <span>Initial H₂ (mol)</span>
              <strong className="text-cyan-400">{nH2} mol (n/ν = {(nH2 / 2).toFixed(2)})</strong>
            </div>
            <input type="range" min={0} max={8} step={0.5} value={nH2} onChange={(e) => setNH2(Number(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between font-mono mb-1">
              <span>Initial O₂ (mol)</span>
              <strong className="text-rose-400">{nO2} mol (n/ν = {nO2.toFixed(2)})</strong>
            </div>
            <input type="range" min={0} max={6} step={0.5} value={nO2} onChange={(e) => setNO2(Number(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
          </div>
          <div>
            <span className="text-[10px] font-mono opacity-70 block">Actual Harvested H₂O Mass (g) for % Yield</span>
            <input type="number" step={1} min={0} value={actualYieldG} onChange={(e) => setActualYieldG(Number(e.target.value))} className={`w-full mt-1 ${st.input}`} />
          </div>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          {sim.valid && (
            <>
              <div className={`p-3 space-y-1.5 font-mono ${st.inset}`}>
                <div className="text-amber-400 font-bold">Verdict: {sim.limitingLabel} (ξ_max = {sim.xiMax.toFixed(2)} mol)</div>
                <div>
                  Formed H₂O: <strong className="text-emerald-400">{sim.productStates[0].formedMol.toFixed(2)} mol</strong> ({sim.productStates[0].theoreticalMaxMassG.toFixed(1)} g theoretical)
                </div>
                <div>
                  % Yield: <strong className="text-cyan-400">{sim.productStates[0].percentYield?.toFixed(1) ?? '—'}%</strong>
                </div>
              </div>

              {/* Molecular Cluster After Reaction SVG */}
              <svg viewBox="0 0 360 92" className={`w-full h-auto rounded-xl border ${st.isLight ? 'bg-slate-50 border-slate-300' : 'bg-[#050814] border-white/10'}`} role="img" aria-label="Post-reaction molecular particles">
                <text x="180" y="17" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">Post-Reaction Box: Formed H₂O + Excess</text>
                {Array.from({ length: h2oCount }).map((_, i) => (
                  <g key={`w${i}`} transform={`translate(${28 + i * 32}, 44)`}>
                    <circle cx="0" cy="-2" r="5.5" fill="#fb7185" />
                    <circle cx="-5.5" cy="4.5" r="3.2" fill="#e2e8f0" />
                    <circle cx="5.5" cy="4.5" r="3.2" fill="#e2e8f0" />
                  </g>
                ))}
                {Array.from({ length: h2RemCount }).map((_, i) => (
                  <g key={`h${i}`} transform={`translate(${28 + i * 26}, 74)`}>
                    <circle cx="-3.5" cy="0" r="4" fill="#38bdf8" />
                    <circle cx="3.5" cy="0" r="4" fill="#38bdf8" />
                  </g>
                ))}
                {Array.from({ length: o2RemCount }).map((_, i) => (
                  <g key={`o${i}`} transform={`translate(${220 + i * 26}, 74)`}>
                    <circle cx="-4.5" cy="0" r="4.8" fill="#fbbf24" />
                    <circle cx="4.5" cy="0" r="4.8" fill="#fbbf24" />
                  </g>
                ))}
              </svg>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 15. REACTION EXTENT (ICE) CALCULATOR (Topic 9 · Mod 9.7)
// ============================================================================
export const ReactionExtentCalculator: React.FC = () => {
  const st = useLabStyles();
  const [nN2, setNN2] = useState(2);
  const [nH2, setNH2] = useState(4.5);
  const xiMax = Math.min(nN2 / 1, nH2 / 3);
  const [prog, setProg] = useState(1.0);
  const xi = xiMax * prog;

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 15 · Signed Stoichiometric Coefficients Δnᵢ = νᵢξ
          </span>
          <h4 className="text-base font-bold font-heading">Reaction Extent (ξ) ICE Table Calculator</h4>
        </div>
        <button
          type="button"
          onClick={() => { setNN2(2); setNH2(4.5); setProg(1.0); }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <BlockMath math={String.raw`\ce{N2 + 3H2 -> 2NH3}, \quad \xi_{\max} = \min\left(\frac{n_{\mathrm{N_2}}}{1}, \frac{n_{\mathrm{H_2}}}{3}\right) = \boxed{${xiMax.toFixed(2)}\,\mathrm{mol}}`} className="my-1 py-2" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm font-mono">
        <div>
          <span>Initial n(N₂) = {nN2} mol</span>
          <input type="range" min={0} max={5} step={0.5} value={nN2} onChange={(e) => setNN2(Number(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
        </div>
        <div>
          <span>Initial n(H₂) = {nH2} mol</span>
          <input type="range" min={0} max={9} step={0.5} value={nH2} onChange={(e) => setNH2(Number(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
        </div>
        <div>
          <span>Progress ξ = {xi.toFixed(2)} mol</span>
          <input type="range" min={0} max={1} step={0.1} value={prog} onChange={(e) => setProg(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
        </div>
      </div>

      <div className={`overflow-x-auto ${st.inset}`}>
        <table className="w-full text-left font-mono text-xs border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-cyan-400">
              <th className="p-2.5">Stage</th>
              <th className="p-2.5 text-right">N₂ (ν = −1)</th>
              <th className="p-2.5 text-right">H₂ (ν = −3)</th>
              <th className="p-2.5 text-right">NH₃ (ν = +2)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            <tr>
              <td className="p-2.5 font-bold">Initial (nᵢ,₀)</td>
              <td className="p-2.5 text-right">{nN2.toFixed(2)} mol</td>
              <td className="p-2.5 text-right">{nH2.toFixed(2)} mol</td>
              <td className="p-2.5 text-right">0.00 mol</td>
            </tr>
            <tr>
              <td className="p-2.5 font-bold text-amber-400">Change (Δnᵢ = νᵢξ)</td>
              <td className="p-2.5 text-right text-rose-400">−{xi.toFixed(2)} mol</td>
              <td className="p-2.5 text-right text-rose-400">−{(3 * xi).toFixed(2)} mol</td>
              <td className="p-2.5 text-right text-emerald-400">+{(2 * xi).toFixed(2)} mol</td>
            </tr>
            <tr>
              <td className="p-2.5 font-bold text-cyan-400">Final (nᵢ)</td>
              <td className="p-2.5 text-right font-bold">{(nN2 - xi).toFixed(2)} mol</td>
              <td className="p-2.5 text-right font-bold">{(nH2 - 3 * xi).toFixed(2)} mol</td>
              <td className="p-2.5 text-right font-bold text-emerald-400">{(2 * xi).toFixed(2)} mol</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ============================================================================
// 16. STOICHIOMETRY & MIXTURE CALCULATOR (Topic 9 · Mod 9.3, 9.10 & 9.13)
// ============================================================================
export const StoichiometryCalculator: React.FC = () => {
  const st = useLabStyles();
  const [mode, setMode] = useState<'purity' | 'mixture'>('purity');
  const [sampleMass, setSampleMass] = useState(250);
  const [purity, setPurity] = useState(80);
  const [actualCO2, setActualCO2] = useState(70.4);

  const [mixTotalG, setMixTotalG] = useState(184);
  const [mixCo2G, setMixCo2G] = useState(88);

  const pRes = useMemo(
    () =>
      computePurityAndYield({
        sampleMassG: sampleMass,
        purityPercent: purity,
        reactantFormula: 'CaCO3',
        reactantCoeff: 1,
        productFormula: 'CO2',
        productCoeff: 1,
        actualProductMassG: actualCO2,
      }),
    [sampleMass, purity, actualCO2]
  );

  const mixRes = useMemo(
    () =>
      computeBinaryMixture({
        formula1: 'CaCO3',
        formula2: 'MgCO3',
        prodPerMol1: 1,
        prodPerMol2: 1,
        productFormula: 'CO2',
        totalMixtureMassG: mixTotalG,
        measuredProductMassG: mixCo2G,
      }),
    [mixTotalG, mixCo2G]
  );

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 16 · Industrial &amp; Simultaneous Mixtures
          </span>
          <h4 className="text-base font-bold font-heading">Stoichiometry Purity-Yield &amp; Mixture Calculator</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setSampleMass(250); setPurity(80); setActualCO2(70.4);
            setMixTotalG(184); setMixCo2G(88);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="flex gap-2 text-xs">
        <button type="button" onClick={() => setMode('purity')} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${mode === 'purity' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral}`}>
          Impure Limestone Purity + Yield (CaCO₃ → CaO + CO₂)
        </button>
        <button type="button" onClick={() => setMode('mixture')} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${mode === 'mixture' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral}`}>
          Binary Mixture Solver (CaCO₃ + MgCO₃)
        </button>
      </div>

      {mode === 'purity' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <div><span className="opacity-70 block">Impure Limestone Sample (g)</span><input type="number" value={sampleMass} onChange={(e) => setSampleMass(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
            <div><span className="opacity-70 block">% Purity (CaCO₃ by mass)</span><input type="number" value={purity} onChange={(e) => setPurity(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
            <div><span className="opacity-70 block">Actual CO₂ Collected (g)</span><input type="number" step={0.1} value={actualCO2} onChange={(e) => setActualCO2(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
          </div>
          <div>
            {!pRes.valid ? (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300">{pRes.error}</div>
            ) : (
              <div className={`p-3 space-y-1.5 font-mono ${st.inset}`}>
                <div>Pure CaCO₃: <strong className="text-amber-400">{pRes.pureReactantMassG.toFixed(1)} g</strong></div>
                <div>Theoretical CO₂: <strong className="text-cyan-400">{pRes.theoreticalProductMassG.toFixed(2)} g</strong></div>
                <div>Percentage Yield: <strong className="text-emerald-400">{pRes.percentYield?.toFixed(1) ?? '—'}%</strong></div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <div><span className="opacity-70 block">Total CaCO₃ + MgCO₃ Mass (g)</span><input type="number" value={mixTotalG} onChange={(e) => setMixTotalG(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
            <div><span className="opacity-70 block">Total CO₂ Evolved (g)</span><input type="number" step={0.5} value={mixCo2G} onChange={(e) => setMixCo2G(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
          </div>
          <div>
            {!mixRes.valid ? (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300">{mixRes.error}</div>
            ) : (
              <div className={`p-3 space-y-1.5 font-mono ${st.inset}`}>
                <div>CaCO₃: <strong className="text-cyan-400">{mixRes.mass1G.toFixed(2)} g</strong> ({mixRes.pct1.toFixed(1)}%)</div>
                <div>MgCO₃: <strong className="text-amber-400">{mixRes.mass2G.toFixed(2)} g</strong> ({mixRes.pct2.toFixed(1)}%)</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 17. SOLUTION STOICHIOMETRY, MOLARITY & DILUTION CALCULATOR (Topic 9 · Mod 9.11)
// ============================================================================
export const SolutionStoichiometryCalculator: React.FC = () => {
  const st = useLabStyles();
  const [subMode, setSubMode] = useState<'titration' | 'dilution' | 'molarity'>('titration');
  const [acidFormula, setAcidFormula] = useState<'HCl' | 'H2SO4'>('H2SO4');
  const [acidM, setAcidM] = useState(0.5);
  const [acidVolML, setAcidVolML] = useState(40);
  const [baseM, setBaseM] = useState(0.4);

  const [c1, setC1] = useState(2.0);
  const [v1, setV1] = useState(50);
  const [v2, setV2] = useState(250);

  const [soluteF, setSoluteF] = useState('NaOH');
  const [soluteG, setSoluteG] = useState(4.0);
  const [solVolML, setSolVolML] = useState(250);

  const res = useMemo(() => {
    if (subMode === 'titration') {
      return computeSolutionStoichiometry({ mode: 'titration', acidFormula, acidMolarity: acidM, acidVolML, baseMolarity: baseM });
    }
    if (subMode === 'dilution') {
      return computeSolutionStoichiometry({ mode: 'dilution', c1Molar: c1, v1ML: v1, v2ML: v2 });
    }
    return computeSolutionStoichiometry({ mode: 'molarity', soluteFormula: soluteF, soluteMassG: soluteG, solutionVolML: solVolML });
  }, [subMode, acidFormula, acidM, acidVolML, baseM, c1, v1, v2, soluteF, soluteG, solVolML]);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 17 · Aqueous Molarity C = n/V &amp; Dilution
          </span>
          <h4 className="text-base font-bold font-heading">Solution Stoichiometry &amp; Titration Workbench</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setAcidFormula('H2SO4'); setAcidM(0.5); setAcidVolML(40); setBaseM(0.4);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        <button type="button" onClick={() => setSubMode('titration')} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${subMode === 'titration' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral}`}>
          Acid-Base Neutralization
        </button>
        <button type="button" onClick={() => setSubMode('dilution')} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${subMode === 'dilution' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral}`}>
          Dilution (C₁V₁ = C₂V₂)
        </button>
        <button type="button" onClick={() => setSubMode('molarity')} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${subMode === 'molarity' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral}`}>
          Molarity (C = n/V)
        </button>
      </div>

      {subMode === 'titration' && (
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-4 gap-2.5 text-sm">
          <div>
            <span className="opacity-70 block">Acid</span>
            <select value={acidFormula} onChange={(e) => setAcidFormula(e.target.value as 'HCl' | 'H2SO4')} className={`w-full ${st.input}`}>
              <option value="HCl">HCl (1:1 NaOH)</option>
              <option value="H2SO4">H₂SO₄ (1:2 NaOH)</option>
            </select>
          </div>
          <div><span className="opacity-70 block">Acid M</span><input type="number" step={0.1} value={acidM} onChange={(e) => setAcidM(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
          <div><span className="opacity-70 block">Acid Vol (mL)</span><input type="number" step={5} value={acidVolML} onChange={(e) => setAcidVolML(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
          <div><span className="opacity-70 block">NaOH M</span><input type="number" step={0.1} value={baseM} onChange={(e) => setBaseM(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
        </div>
      )}

      {subMode === 'dilution' && (
        <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2.5 text-sm">
          <div><span className="opacity-70 block">C₁ (mol/L)</span><input type="number" step={0.1} value={c1} onChange={(e) => setC1(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
          <div><span className="opacity-70 block">V₁ (mL)</span><input type="number" step={5} value={v1} onChange={(e) => setV1(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
          <div><span className="opacity-70 block">Final V₂ (mL)</span><input type="number" step={10} value={v2} onChange={(e) => setV2(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
        </div>
      )}

      {subMode === 'molarity' && (
        <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2.5 text-sm">
          <div><span className="opacity-70 block">Solute Formula</span><input type="text" value={soluteF} onChange={(e) => setSoluteF(e.target.value)} className={`w-full ${st.input}`} /></div>
          <div><span className="opacity-70 block">Mass (g)</span><input type="number" step={0.5} value={soluteG} onChange={(e) => setSoluteG(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
          <div><span className="opacity-70 block">Solution Vol (mL)</span><input type="number" step={25} value={solVolML} onChange={(e) => setSolVolML(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
        </div>
      )}

      {!res.valid ? (
        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs">{res.error}</div>
      ) : res.mode === 'titration' ? (
        <BlockMath
          math={String.raw`\ce{${acidFormula} + ${res.stoichNaOHPerAcid > 1 ? res.stoichNaOHPerAcid : ''}NaOH -> Salt + H2O} \implies n_{\mathrm{NaOH}} = ${res.stoichNaOHPerAcid} \times ${res.nAcid.toFixed(4)} = ${res.nNaOHRequired.toFixed(4)}\,\mathrm{mol} \implies V_{\mathrm{NaOH}} = \boxed{${res.requiredBaseVolML.toFixed(1)}\,\mathrm{mL}}`}
          className="my-1 py-2"
        />
      ) : res.mode === 'dilution' ? (
        <BlockMath
          math={String.raw`C_2 = \frac{C_1 V_1}{V_2} = \frac{${c1}\times ${v1}}{${v2}} = \boxed{${res.c2Molar.toFixed(3)}\,\mathrm{mol\,L^{-1}}}\; (\text{Added water: } ${res.solventAddedML}\,\mathrm{mL})`}
          className="my-1 py-2"
        />
      ) : (
        <BlockMath
          math={String.raw`n = \frac{${soluteG}}{${res.molarMass}} = ${res.moles.toFixed(4)}\,\mathrm{mol} \implies C = \frac{n}{V_{\mathrm{L}}} = \boxed{${res.molarity.toFixed(3)}\,\mathrm{M}}`}
          className="my-1 py-2"
        />
      )}
    </div>
  );
};
