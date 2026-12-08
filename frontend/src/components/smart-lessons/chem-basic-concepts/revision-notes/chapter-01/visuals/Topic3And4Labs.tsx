import React, { useMemo, useState } from 'react';
import { RotateCcw, Sliders, AlertTriangle } from 'lucide-react';
import {
  CONSERVATION_PRESETS,
  GAS_VOLUME_PRESETS,
  computeReactionBalanceScale,
  computeGasVolumeReaction,
  computeIsotopeWeightedMass,
  calculateFormulaMass,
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
  };
}

// ============================================================================
// 5. CONSERVATION OF MASS SIMULATOR (Topic 3 · Mod 3.1)
// ============================================================================
export const ConservationOfMassSimulator: React.FC = () => {
  const st = useLabStyles();
  const [presetId, setPresetId] = useState(CONSERVATION_PRESETS[0].id);
  const [massesG, setMassesG] = useState<number[]>(CONSERVATION_PRESETS[0].reactants.map((r) => r.defaultG));

  const activePreset = CONSERVATION_PRESETS.find((p) => p.id === presetId) ?? CONSERVATION_PRESETS[0];
  const sim = useMemo(
    () => computeReactionBalanceScale({ reactionId: presetId, reactantMassesG: massesG }),
    [presetId, massesG]
  );

  const selectPreset = (id: string) => {
    const p = CONSERVATION_PRESETS.find((x) => x.id === id) ?? CONSERVATION_PRESETS[0];
    setPresetId(id);
    setMassesG(p.reactants.map((r) => r.defaultG));
  };

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            <Sliders className="w-3.5 h-3.5" /> Interactive Lab 05 · Lavoisier Closed-Vessel Balance
          </span>
          <h4 className="text-base font-bold font-heading">Conservation of Mass Simulator</h4>
        </div>
        <button
          type="button"
          onClick={() => selectPreset(presetId)}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {CONSERVATION_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPreset(p.id)}
            className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
              presetId === p.id ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <BlockMath math={activePreset.eqTex} className="my-1 py-2" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5">
          {activePreset.reactants.map((r, idx) => (
            <div key={r.formula} className={`p-3 space-y-1 ${st.inset}`}>
              <div className="flex justify-between font-mono">
                <span className="font-bold">Initial {r.formula} Mass (g)</span>
                <span className="text-amber-400 font-bold">{massesG[idx] ?? 0} g</span>
              </div>
              <input
                type="number"
                min={0}
                step={1}
                value={massesG[idx] ?? 0}
                onChange={(e) => {
                  const val = Math.max(0, Number(e.target.value));
                  setMassesG((prev) => prev.map((x, j) => (j === idx ? val : x)));
                }}
                className={`w-full px-2.5 py-1.5 rounded-lg border font-mono ${
                  st.isLight ? 'bg-white border-slate-300 text-slate-900' : 'bg-[#050814] border-white/15 text-white'
                }`}
              />
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          {!sim.valid ? (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300">{sim.error}</div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2.5 font-mono">
                <div className={`p-3 border-cyan-500/30 ${st.inset}`}>
                  <div className="text-[10px] uppercase opacity-70">Total Before Reaction</div>
                  <div className="text-lg font-extrabold text-cyan-400">{sim.initialTotalMassG.toFixed(2)} g</div>
                </div>
                <div className={`p-3 border-emerald-500/30 ${st.inset}`}>
                  <div className="text-[10px] uppercase opacity-70">Total After (Products + Excess)</div>
                  <div className="text-lg font-extrabold text-emerald-400">{sim.finalTotalMassG.toFixed(2)} g</div>
                </div>
              </div>

              <div className={`p-3 space-y-1 font-mono text-[11px] ${st.inset}`}>
                <div className="text-amber-400 font-bold">Outcome: {sim.limitingLabel}</div>
                {sim.productStates.map((p) => (
                  <div key={p.formula}>
                    Formed {p.formula}: <strong>{p.formedMassG.toFixed(2)} g</strong> ({p.formedMol.toFixed(3)} mol)
                  </div>
                ))}
                {sim.reactantStates.map((r) => (
                  <div key={r.formula} className="opacity-80">
                    Remaining unreacted {r.formula}: <strong>{r.remainingMassG.toFixed(2)} g</strong>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. GAS-VOLUME RELATIONSHIP EXPLORER (Topic 3 · Mod 3.4 & 3.5)
// ============================================================================
export const GasVolumeExplorer: React.FC = () => {
  const st = useLabStyles();
  const [rxId, setRxId] = useState(GAS_VOLUME_PRESETS[0].id);
  const [vols, setVols] = useState<number[]>(GAS_VOLUME_PRESETS[0].reactants.map((r) => r.defaultVolML));
  const [waterAsLiquid, setWaterAsLiquid] = useState(false);

  const preset = GAS_VOLUME_PRESETS.find((p) => p.id === rxId) ?? GAS_VOLUME_PRESETS[0];
  const res = useMemo(
    () => computeGasVolumeReaction({ reactionId: rxId, reactantVolumesML: vols, waterAsLiquid }),
    [rxId, vols, waterAsLiquid]
  );

  const selectRx = (id: string) => {
    const next = GAS_VOLUME_PRESETS.find((x) => x.id === id) ?? GAS_VOLUME_PRESETS[0];
    setRxId(id);
    setVols(next.reactants.map((r) => r.defaultVolML));
  };

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 06 · Constant T &amp; P (Gay-Lussac + Avogadro)
          </span>
          <h4 className="text-base font-bold font-heading">Gaseous Volume Relationship Explorer</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            selectRx(GAS_VOLUME_PRESETS[0].id);
            setWaterAsLiquid(false);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {GAS_VOLUME_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectRx(p.id)}
            className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
              rxId === p.id ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5">
          {preset.reactants.map((r, idx) => (
            <div key={r.formula} className={`p-3 space-y-1 ${st.inset}`}>
              <div className="flex justify-between font-mono">
                <span>Initial {r.formula}(g) Volume</span>
                <span className="text-amber-400 font-bold">{vols[idx] ?? 0} mL</span>
              </div>
              <input
                type="range"
                min={0}
                max={200}
                step={5}
                value={vols[idx] ?? 0}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setVols((prev) => prev.map((x, j) => (j === idx ? v : x)));
                }}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          ))}

          {preset.products.some((p) => p.canCondenseWater) && (
            <label className={`flex items-center gap-2 p-2.5 cursor-pointer ${st.inset}`}>
              <input
                type="checkbox"
                checked={waterAsLiquid}
                onChange={(e) => setWaterAsLiquid(e.target.checked)}
                className="accent-cyan-400"
              />
              <span>Cool to 298 K so H₂O condenses to liquid H₂O(l)</span>
            </label>
          )}
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          {res.valid && (
            <>
              <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 font-mono">
                <div className={`p-2.5 ${st.inset}`}>
                  <div className="text-[10px] opacity-65">Initial Gas Vol.</div>
                  <div className="text-base font-bold text-cyan-400">{res.initialTotalGasML.toFixed(1)} mL</div>
                </div>
                <div className={`p-2.5 ${st.inset}`}>
                  <div className="text-[10px] opacity-65">Final Gas Vol.</div>
                  <div className="text-base font-bold text-emerald-400">{res.finalGasTotalML.toFixed(1)} mL</div>
                </div>
                <div className={`p-2.5 ${st.inset}`}>
                  <div className="text-[10px] opacity-65">Contraction</div>
                  <div className="text-base font-bold text-amber-400">{res.volumeContractionML.toFixed(1)} mL</div>
                </div>
              </div>

              <div className={`p-3 space-y-1 font-mono text-[11px] ${st.inset}`}>
                <div>Limiting Gas: <strong className="text-amber-400">{res.limitingReactant}</strong></div>
                {res.productResults.map((p) => (
                  <div key={p.formula}>
                    {p.formula}({p.state}): <strong className="text-cyan-400">{p.gasVolumeML.toFixed(1)} mL gas</strong>
                    {p.state === 'l' && ' (liquid H₂O occupies negligible volume ~0.08% of steam!)'}
                  </div>
                ))}
                {res.reactantResults.map((r) => (
                  <div key={r.formula} className="opacity-80">
                    Unreacted {r.formula}(g): {r.remainingML.toFixed(1)} mL
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 7. ISOTOPIC ABUNDANCE CALCULATOR (Topic 4 · Mod 4.3)
// ============================================================================
export const IsotopicAbundanceCalculator: React.FC = () => {
  const st = useLabStyles();
  const [name1, setName1] = useState('³⁵Cl');
  const [m1, setM1] = useState(35);
  const [p1, setP1] = useState(75);
  const [name2, setName2] = useState('³⁷Cl');
  const [m2, setM2] = useState(37);
  const p2 = Number((100 - p1).toFixed(2));

  const res = useMemo(
    () =>
      computeIsotopeWeightedMass([
        { label: name1, massU: m1, percentAbundance: p1 },
        { label: name2, massU: m2, percentAbundance: p2 },
      ]),
    [name1, m1, p1, name2, m2, p2]
  );

  const loadPreset = (n1: string, mass1: number, pct1: number, n2: string, mass2: number) => {
    setName1(n1);
    setM1(mass1);
    setP1(pct1);
    setName2(n2);
    setM2(mass2);
  };

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 07 · Abundance Locked to 100%
          </span>
          <h4 className="text-base font-bold font-heading">Isotopic Abundance &amp; Weighted Average Mass Calculator</h4>
        </div>
        <button
          type="button"
          onClick={() => loadPreset('³⁵Cl', 35, 75, '³⁷Cl', 37)}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        <button type="button" onClick={() => loadPreset('³⁵Cl', 35, 75, '³⁷Cl', 37)} className={`px-2.5 py-1 rounded-lg border cursor-pointer ${st.btnNeutral}`}>
          Chlorine (75% ³⁵Cl / 25% ³⁷Cl)
        </button>
        <button type="button" onClick={() => loadPreset('⁷⁹Br', 79, 50, '⁸¹Br', 81)} className={`px-2.5 py-1 rounded-lg border cursor-pointer ${st.btnNeutral}`}>
          Bromine (50% ⁷⁹Br / 50% ⁸¹Br)
        </button>
        <button type="button" onClick={() => loadPreset('¹⁰B', 10, 20, '¹¹B', 11)} className={`px-2.5 py-1 rounded-lg border cursor-pointer ${st.btnNeutral}`}>
          Boron (20% ¹⁰B / 80% ¹¹B)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-3">
          <div className={`p-3 space-y-2 font-mono ${st.inset}`}>
            <div className="flex justify-between">
              <span>{name1} Abundance:</span>
              <strong className="text-cyan-400">{p1.toFixed(1)}%</strong>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={p1}
              onChange={(e) => setP1(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between opacity-80">
              <span>{name2} Auto-Complement (100% − %₁):</span>
              <strong className="text-amber-400">{p2.toFixed(1)}%</strong>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <span className="text-[10px] opacity-70">{name1} Mass (u)</span>
                <input type="number" step={0.1} value={m1} onChange={(e) => setM1(Number(e.target.value))} className="w-full mt-0.5 rounded px-2 py-1 border border-white/15 bg-black/20" />
              </div>
              <div>
                <span className="text-[10px] opacity-70">{name2} Mass (u)</span>
                <input type="number" step={0.1} value={m2} onChange={(e) => setM2(Number(e.target.value))} className="w-full mt-0.5 rounded px-2 py-1 border border-white/15 bg-black/20" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          {!res.valid ? (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 flex gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              {res.error}
            </div>
          ) : (
            <>
              <BlockMath math={String.raw`\bar{A} = (${m1})\frac{${p1}}{100} + (${m2})\frac{${p2}}{100} = \boxed{${res.avgMassU.toFixed(3)}\,\mathrm{u}}`} className="my-1 py-2" />
              {/* SVG Abundance Chart */}
              <svg viewBox="0 0 360 116" className={`w-full h-auto rounded-xl border ${st.isLight ? 'bg-slate-50 border-slate-200' : 'bg-[#050814] border-white/10'}`} role="img" aria-label="Isotopic abundance bar chart">
                <text x="180" y="18" textAnchor="middle" fill="#94a3b8" fontSize="11.5" fontFamily="monospace">Relative Isotopic Abundance (Total = 100%)</text>
                <rect x="64" y={90 - p1 * 0.52} width="46" height={Math.max(3, p1 * 0.52)} fill="#38bdf8" rx="4" />
                <text x="87" y="108" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="bold" fontFamily="monospace">{name1} ({p1}%)</text>
                <rect x="240" y={90 - p2 * 0.52} width="46" height={Math.max(3, p2 * 0.52)} fill="#fbbf24" rx="4" />
                <text x="263" y="108" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="bold" fontFamily="monospace">{name2} ({p2}%)</text>
              </svg>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 8. CHEMICAL FORMULA MASS CALCULATOR (Topic 4 · Mod 4.5)
// ============================================================================
export const ChemicalFormulaMassCalculator: React.FC = () => {
  const st = useLabStyles();
  const [formula, setFormula] = useState('Al2(SO4)3');
  const res = useMemo(() => calculateFormulaMass(formula), [formula]);

  const presets = ['H2O', 'NaCl', 'CaCO3', 'Na2CO3', 'Al2(SO4)3', 'H2SO4', 'C6H12O6', 'CuSO4·5H2O'];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 08 · Nested Brackets &amp; Hydrates Parser
          </span>
          <h4 className="text-base font-bold font-heading">Chemical Formula &amp; Molecular Mass Calculator</h4>
        </div>
        <button
          type="button"
          onClick={() => setFormula('Al2(SO4)3')}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="space-y-3 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setFormula(p)}
              className={`px-2.5 py-1 rounded-lg font-mono border cursor-pointer ${
                formula === p ? 'bg-amber-500 text-black border-amber-400 font-bold' : st.btnNeutral
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={formula}
          onChange={(e) => setFormula(e.target.value)}
          placeholder="Type any supported formula e.g. Al2(SO4)3 or CuSO4·5H2O"
          className={`w-full px-3 py-2 rounded-xl border font-mono text-sm ${
            st.isLight ? 'bg-slate-50 border-slate-300 text-slate-900' : 'bg-[#050814] border-white/15 text-white'
          }`}
        />

        {!res.valid ? (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{res.error}</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-4 space-y-2 font-mono">
              <div className={`p-3 ${st.inset}`}>
                <div className="text-[10px] opacity-65 uppercase">Single Entity Mass</div>
                <div className="text-lg font-extrabold text-amber-400">{res.massInU} u</div>
              </div>
              <div className={`p-3 ${st.inset}`}>
                <div className="text-[10px] opacity-65 uppercase">Molar Mass</div>
                <div className="text-lg font-extrabold text-cyan-400">{res.molarMassGPerMol} g/mol</div>
              </div>
              <div className={`p-3 ${st.inset}`}>
                <div className="text-[10px] opacity-65 uppercase">Entity Class</div>
                <div className="font-bold capitalize text-emerald-400">{res.entityKind}</div>
              </div>
            </div>

            <div className={`md:col-span-8 overflow-x-auto ${st.inset}`}>
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-cyan-400">
                    <th className="p-2.5">Element</th>
                    <th className="p-2.5 text-right">Count</th>
                    <th className="p-2.5 text-right">Mass/atom</th>
                    <th className="p-2.5 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {res.contributions.map((c) => (
                    <tr key={c.symbol}>
                      <td className="p-2.5 font-bold">{c.symbol} ({c.name})</td>
                      <td className="p-2.5 text-right">{c.count}</td>
                      <td className="p-2.5 text-right">{c.atomicMass}</td>
                      <td className="p-2.5 text-right text-amber-400 font-bold">{c.massContribution} u</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
