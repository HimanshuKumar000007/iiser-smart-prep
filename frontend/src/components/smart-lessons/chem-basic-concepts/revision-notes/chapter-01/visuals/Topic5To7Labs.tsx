import React, { useMemo, useState } from 'react';
import { RotateCcw, Plus, Trash2, AlertTriangle } from 'lucide-react';
import {
  ELEMENTS_DATA,
  IONIC_DISSOCIATION_CATALOG,
  convertMoleQuantity,
  analyzeIonicDissociation,
  computeIdealGasVolume,
  calculateFormulaMass,
  deriveEmpiricalAndMolecular,
  analyzeCombustionEmpirical,
  analyzeHydrateHeating,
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
// 9. MOLE CONVERSION CALCULATOR + IONIC DISSOCIATION (Topic 5 · Mod 5.4 & 5.7)
// ============================================================================
export const MoleConversionCalculator: React.FC = () => {
  const st = useLabStyles();
  const [tab, setTab] = useState<'bridge' | 'ions'>('bridge');
  const [formula, setFormula] = useState('H2O');
  const [knownType, setKnownType] = useState<'massG' | 'moles' | 'particles' | 'gasVolumeL'>('massG');
  const [knownValue, setKnownValue] = useState(9);
  const [tempK, setTempK] = useState(273.15);
  const [pressure, setPressure] = useState(1);
  const [pUnit, setPUnit] = useState<'atm' | 'bar'>('atm');

  const [ionFormula, setIonFormula] = useState('Al2(SO4)3');
  const [ionMoles, setIonMoles] = useState(0.5);

  const res = useMemo(
    () =>
      convertMoleQuantity({
        formula,
        knownType,
        knownValue,
        gasTempK: tempK,
        gasPressure: pressure,
        pressureUnit: pUnit,
      }),
    [formula, knownType, knownValue, tempK, pressure, pUnit]
  );

  const ionRes = useMemo(
    () => analyzeIonicDissociation({ formula: ionFormula, moles: ionMoles }),
    [ionFormula, ionMoles]
  );

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 09 · Universal Bidirectional Hub
          </span>
          <h4 className="text-base font-bold font-heading">Mole Conversion Triangle &amp; Ionic Entity Calculator</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormula('H2O');
            setKnownType('massG');
            setKnownValue(9);
            setTempK(273.15);
            setPressure(1);
            setPUnit('atm');
            setIonFormula('Al2(SO4)3');
            setIonMoles(0.5);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="flex gap-2 text-xs">
        <button
          type="button"
          onClick={() => setTab('bridge')}
          className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
            tab === 'bridge' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral
          }`}
        >
          Mass ↔ Moles ↔ Particles ↔ Gas Vol
        </button>
        <button
          type="button"
          onClick={() => setTab('ions')}
          className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
            tab === 'ions' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral
          }`}
        >
          Ionic Formula Units &amp; Ion Counts
        </button>
      </div>

      {tab === 'bridge' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {['H2O', 'CO2', 'H2SO4', 'CaCO3', 'NH3', 'C6H12O6'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFormula(f)}
                  className={`px-2 py-1 rounded font-mono border cursor-pointer ${
                    formula === f ? 'bg-cyan-500 text-black font-bold border-cyan-400' : st.btnNeutral
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['massG', 'Mass (g)'],
                  ['moles', 'Moles (mol)'],
                  ['particles', 'Entities (N)'],
                  ['gasVolumeL', 'Gas Vol (L)'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setKnownType(k);
                    setKnownValue(k === 'massG' ? 18 : k === 'moles' ? 1 : k === 'particles' ? 6.022e23 : 22.414);
                  }}
                  className={`py-1.5 rounded-lg font-bold border cursor-pointer ${
                    knownType === k ? 'bg-cyan-500 text-black border-cyan-400' : st.btnNeutral
                  }`}
                >
                  Known: {label}
                </button>
              ))}
            </div>

            <input
              type="number"
              value={knownValue}
              onChange={(e) => setKnownValue(Number(e.target.value))}
              className={`w-full ${st.input}`}
            />

            <div className={`p-2.5 grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 ${st.inset}`}>
              <div>
                <span className="text-[11px] opacity-75 block">T (K)</span>
                <input type="number" value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className={`w-full ${st.input}`} />
              </div>
              <div>
                <span className="text-[11px] opacity-75 block">P</span>
                <input type="number" step={0.1} value={pressure} onChange={(e) => setPressure(Number(e.target.value))} className={`w-full ${st.input}`} />
              </div>
              <div>
                <span className="text-[11px] opacity-75 block">Unit</span>
                <select value={pUnit} onChange={(e) => setPUnit(e.target.value as 'atm' | 'bar')} className={`w-full ${st.input}`}>
                  <option value="atm">atm</option>
                  <option value="bar">bar</option>
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
            {!res.valid ? (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 flex gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" /> {res.error}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
                  <div className={`p-2.5 ${st.inset}`}>
                    <div className="text-[10px] opacity-65">Mass (g)</div>
                    <div className="font-bold text-cyan-400">{res.massG.toFixed(3)} g</div>
                  </div>
                  <div className={`p-2.5 ${st.inset}`}>
                    <div className="text-[10px] opacity-65">Moles (n)</div>
                    <div className="font-bold text-amber-400">{res.moles.toFixed(4)}</div>
                  </div>
                  <div className={`p-2.5 ${st.inset}`}>
                    <div className="text-[10px] opacity-65">Entities (N)</div>
                    <div className="font-bold text-emerald-400">{res.particles.toExponential(3)}</div>
                  </div>
                  <div className={`p-2.5 ${st.inset}`}>
                    <div className="text-[10px] opacity-65">Gas Vol</div>
                    <div className="font-bold text-rose-400">{res.gasVolumeL?.toFixed(2)} L</div>
                  </div>
                </div>

                <div className={`p-3 font-mono text-[11px] space-y-1 ${st.inset}`}>
                  <div>
                    Total Constituent Atoms: <strong className="text-amber-400">{res.molesAtoms.toFixed(3)} mol atoms</strong> ({res.totalAtoms.toExponential(3)} atoms)
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    {Object.entries(res.atomMolesByElement).map(([el, m]) => (
                      <span key={el}>
                        {el}: <strong className="text-cyan-400">{m.toFixed(3)} mol</strong>
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5">
            <select
              value={ionFormula}
              onChange={(e) => setIonFormula(e.target.value)}
              className={`w-full ${st.input}`}
            >
              {Object.values(IONIC_DISSOCIATION_CATALOG).map((item) => (
                <option key={item.formula} value={item.formula}>
                  {item.formula} · {item.label}
                </option>
              ))}
            </select>
            <div>
              <div className="flex justify-between font-mono mb-1">
                <span>Moles of Formula Units</span>
                <strong className="text-amber-400">{ionMoles.toFixed(2)} mol</strong>
              </div>
              <input
                type="range"
                min={0.25}
                max={3}
                step={0.25}
                value={ionMoles}
                onChange={(e) => setIonMoles(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-2">
            {ionRes.valid && (
              <>
                <BlockMath math={ionRes.descriptor.equation} className="my-1 py-2" />
                <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 font-mono">
                  <div className={`p-2.5 ${st.inset}`}>
                    <div className="text-[10px] opacity-65">Cations ({ionRes.descriptor.cationSymbol})</div>
                    <div className="font-bold text-cyan-400">{ionRes.cationMoles.toFixed(2)} mol</div>
                  </div>
                  <div className={`p-2.5 ${st.inset}`}>
                    <div className="text-[10px] opacity-65">Anions ({ionRes.descriptor.anionSymbol})</div>
                    <div className="font-bold text-rose-400">{ionRes.anionMoles.toFixed(2)} mol</div>
                  </div>
                  <div className={`p-2.5 ${st.inset}`}>
                    <div className="text-[10px] opacity-65">Total Ions</div>
                    <div className="font-bold text-emerald-400">{ionRes.totalIonMoles.toFixed(2)} mol</div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 10. IDEAL-GAS VOLUME CALCULATOR (Topic 5 · Mod 5.5)
// ============================================================================
export const IdealGasVolumeCalculator: React.FC = () => {
  const st = useLabStyles();
  const [moles, setMoles] = useState(1);
  const [tempK, setTempK] = useState(273.15);
  const [pressure, setPressure] = useState(1);
  const [unit, setUnit] = useState<'atm' | 'bar' | 'kPa'>('bar');

  const res = useMemo(
    () => computeIdealGasVolume({ moles, tempK, pressure, pressureUnit: unit }),
    [moles, tempK, pressure, unit]
  );

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 10 · 1 bar vs. 1 atm Convention
          </span>
          <h4 className="text-base font-bold font-heading">Ideal-Gas Molar Volume Calculator (PV = nRT)</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setMoles(1);
            setTempK(273.15);
            setPressure(1);
            setUnit('bar');
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        <button type="button" onClick={() => { setTempK(273.15); setPressure(1); setUnit('atm'); }} className={`px-2.5 py-1 rounded-lg border cursor-pointer ${st.btnNeutral}`}>
          Classical STP (273.15 K, 1 atm → 22.414 L/mol)
        </button>
        <button type="button" onClick={() => { setTempK(273.15); setPressure(1); setUnit('bar'); }} className={`px-2.5 py-1 rounded-lg border cursor-pointer ${st.btnNeutral}`}>
          Modern IUPAC STP (273.15 K, 1 bar → 22.711 L/mol)
        </button>
        <button type="button" onClick={() => { setTempK(298.15); setPressure(1); setUnit('bar'); }} className={`px-2.5 py-1 rounded-lg border cursor-pointer ${st.btnNeutral}`}>
          SATP (298.15 K, 1 bar → 24.789 L/mol)
        </button>
      </div>

      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-4 gap-2.5 text-sm font-mono">
        <div>
          <span className="text-[10px] opacity-70 block">Moles n (mol)</span>
          <input type="number" step={0.5} min={0} value={moles} onChange={(e) => setMoles(Number(e.target.value))} className={`w-full mt-1 ${st.input}`} />
        </div>
        <div>
          <span className="text-[10px] opacity-70 block">Temperature T (K)</span>
          <input type="number" step={5} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className={`w-full mt-1 ${st.input}`} />
        </div>
        <div>
          <span className="text-[10px] opacity-70 block">Pressure P</span>
          <input type="number" step={0.1} value={pressure} onChange={(e) => setPressure(Number(e.target.value))} className={`w-full mt-1 ${st.input}`} />
        </div>
        <div>
          <span className="text-[10px] opacity-70 block">Pressure Unit</span>
          <select value={unit} onChange={(e) => setUnit(e.target.value as 'atm' | 'bar' | 'kPa')} className={`w-full mt-1 ${st.input}`}>
            <option value="atm">atm</option>
            <option value="bar">bar</option>
            <option value="kPa">kPa</option>
          </select>
        </div>
      </div>

      {!res.valid ? (
        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs">{res.error}</div>
      ) : (
        <BlockMath
          math={String.raw`V_m = \frac{RT}{P} = ${res.molarVolumeL.toFixed(3)}\,\mathrm{L\,mol^{-1}} \implies V = n V_m = \boxed{${res.volumeL.toFixed(3)}\,\mathrm{L}}`}
          className="my-1 py-2"
        />
      )}
    </div>
  );
};

// ============================================================================
// 11. ELEMENTAL COMPOSITION ANALYZER (Topic 6 · Mod 6.6)
// ============================================================================
export const ElementalCompositionAnalyzer: React.FC = () => {
  const st = useLabStyles();
  const [formula, setFormula] = useState('C6H12O6');
  const [sampleG, setSampleG] = useState(90);

  const res = useMemo(() => calculateFormulaMass(formula), [formula]);
  const presets = ['H2O', 'CO2', 'C6H12O6', 'CaCO3', 'H2SO4', 'Al2(SO4)3', 'CuSO4·5H2O'];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 11 · Validated Composition Parser
          </span>
          <h4 className="text-base font-bold font-heading">Elemental Percentage Composition Analyzer</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormula('C6H12O6');
            setSampleG(90);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setFormula(p)}
                className={`px-2 py-1 rounded font-mono border cursor-pointer ${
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
            placeholder="Formula e.g. CuSO4·5H2O"
            className={`w-full ${st.input}`}
          />
          <div>
            <div className="flex justify-between font-mono mb-1">
              <span>Sample Mass (g)</span>
              <strong className="text-cyan-400">{sampleG} g</strong>
            </div>
            <input type="range" min={10} max={500} step={5} value={sampleG} onChange={(e) => setSampleG(Number(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
          </div>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          {!res.valid ? (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 flex gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" /> {res.error}
            </div>
          ) : (
            <>
              <div className={`p-3 space-y-2 font-mono ${st.inset}`}>
                <div className="flex justify-between text-[11px]">
                  <span>Molar Mass: <strong className="text-amber-400">{res.molarMassGPerMol} g/mol</strong></span>
                  <span>Class: <strong className="capitalize text-cyan-400">{res.entityKind}</strong></span>
                </div>
                {res.contributions.map((c) => {
                  const elemInSample = (c.massPercent / 100) * sampleG;
                  return (
                    <div key={c.symbol} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span>
                          <strong>{c.symbol}</strong> ({c.count} atoms, {c.massContribution} g/mol)
                        </span>
                        <span className="text-amber-400 font-bold">
                          {c.massPercent.toFixed(2)}% mass · {elemInSample.toFixed(2)} g in {sampleG} g
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full bg-cyan-400" style={{ width: `${c.massPercent}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              {res.hydrateWaterMassPercent !== null && (
                <BlockMath
                  math={String.raw`\%\,\ce{H2O}\text{ of crystallization} = \boxed{${res.hydrateWaterMassPercent.toFixed(2)}\%}`}
                  className="my-1 py-1.5"
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 12. EMPIRICAL & MOLECULAR FORMULA SOLVER (Topic 7 · Mod 7.8)
// ============================================================================
export const EmpiricalMolecularSolver: React.FC = () => {
  const st = useLabStyles();
  const [solverMode, setSolverMode] = useState<'comp' | 'combustion' | 'hydrate'>('comp');

  // Composition state
  const [rows, setRows] = useState<{ symbol: string; value: number }[]>([
    { symbol: 'C', value: 40 },
    { symbol: 'H', value: 6.67 },
    { symbol: 'O', value: 53.33 },
  ]);
  const [inputMode, setInputMode] = useState<'percent' | 'mass'>('percent');
  const [useMolMass, setUseMolMass] = useState(true);
  const [molMass, setMolMass] = useState(180);

  // Combustion state
  const [sampleMassG, setSampleMassG] = useState(3.0);
  const [co2MassG, setCo2MassG] = useState(4.4);
  const [h2oMassG, setH2oMassG] = useState(1.8);
  const [hasO, setHasO] = useState(true);
  const [combMolM, setCombMolM] = useState(60);

  // Hydrate state
  const [saltFormula, setSaltFormula] = useState('CuSO4');
  const [hydratedG, setHydratedG] = useState(24.95);
  const [anhydrousG, setAnhydrousG] = useState(15.95);

  const compRes = useMemo(
    () => deriveEmpiricalAndMolecular(rows, inputMode, useMolMass ? molMass : undefined),
    [rows, inputMode, useMolMass, molMass]
  );

  const combRes = useMemo(
    () =>
      analyzeCombustionEmpirical({
        sampleMassG,
        co2MassG,
        h2oMassG,
        hasOxygen: hasO,
        molecularMolarMass: combMolM > 0 ? combMolM : undefined,
      }),
    [sampleMassG, co2MassG, h2oMassG, hasO, combMolM]
  );

  const hydRes = useMemo(
    () =>
      analyzeHydrateHeating({
        anhydrousFormula: saltFormula,
        hydratedSampleG: hydratedG,
        anhydrousResidueG: anhydrousG,
      }),
    [saltFormula, hydratedG, anhydrousG]
  );

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 12 · Composition, Combustion &amp; Hydrates
          </span>
          <h4 className="text-base font-bold font-heading">Empirical &amp; Molecular Formula Solver</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setRows([{ symbol: 'C', value: 40 }, { symbol: 'H', value: 6.67 }, { symbol: 'O', value: 53.33 }]);
            setInputMode('percent');
            setUseMolMass(true);
            setMolMass(180);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        <button type="button" onClick={() => setSolverMode('comp')} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${solverMode === 'comp' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral}`}>
          % / Mass Composition
        </button>
        <button type="button" onClick={() => setSolverMode('combustion')} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${solverMode === 'combustion' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral}`}>
          Combustion Analysis (CO₂ + H₂O)
        </button>
        <button type="button" onClick={() => setSolverMode('hydrate')} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${solverMode === 'hydrate' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral}`}>
          Hydrate Loss on Heating
        </button>
      </div>

      {solverMode === 'comp' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              <button type="button" onClick={() => { setRows([{ symbol: 'Fe', value: 70 }, { symbol: 'O', value: 30 }]); setInputMode('percent'); setUseMolMass(false); }} className={`px-2 py-1 rounded border cursor-pointer ${st.btnNeutral}`}>
                Fe₂O₃ (1:1.5)
              </button>
              <button type="button" onClick={() => { setRows([{ symbol: 'C', value: 40 }, { symbol: 'H', value: 6.67 }, { symbol: 'O', value: 53.33 }]); setInputMode('percent'); setUseMolMass(true); setMolMass(180); }} className={`px-2 py-1 rounded border cursor-pointer ${st.btnNeutral}`}>
                Glucose (CH₂O)₆
              </button>
            </div>

            {rows.map((r, i) => (
              <div key={i} className="flex items-center gap-2">
                <select value={r.symbol} onChange={(e) => setRows((p) => p.map((x, j) => (j === i ? { ...x, symbol: e.target.value } : x)))} className={st.input}>
                  {Object.keys(ELEMENTS_DATA).slice(0, 18).map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <input type="number" step={0.1} value={r.value} onChange={(e) => setRows((p) => p.map((x, j) => (j === i ? { ...x, value: Number(e.target.value) } : x)))} className={`flex-1 ${st.input}`} />
                {rows.length > 2 && (
                  <button type="button" onClick={() => setRows((p) => p.filter((_, j) => j !== i))} className="text-rose-400 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                )}
              </div>
            ))}

            {rows.length < 4 && (
              <button type="button" onClick={() => setRows((p) => [...p, { symbol: 'N', value: 0 }])} className={`px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}>
                <Plus className="w-3 h-3" /> Add Element
              </button>
            )}

            <div className={`p-2.5 space-y-1.5 ${st.inset}`}>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={useMolMass} onChange={(e) => setUseMolMass(e.target.checked)} className="accent-cyan-400" />
                Include Molecular Molar Mass (g/mol)
              </label>
              {useMolMass && <input type="number" value={molMass} onChange={(e) => setMolMass(Number(e.target.value))} className={`w-full ${st.input}`} />}
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
            {!compRes.valid ? (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 flex gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" /> {compRes.error}
              </div>
            ) : (
              <>
                <div className={`overflow-x-auto ${st.inset}`}>
                  <table className="w-full text-left font-mono text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-cyan-400">
                        <th className="p-2">Element</th>
                        <th className="p-2 text-right">Mass</th>
                        <th className="p-2 text-right">Moles</th>
                        <th className="p-2 text-right">÷ Min</th>
                        <th className="p-2 text-right">Whole Ratio</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {compRes.steps.map((s) => (
                        <tr key={s.symbol}>
                          <td className="p-2 font-bold">{s.symbol}</td>
                          <td className="p-2 text-right">{s.value.toFixed(2)}</td>
                          <td className="p-2 text-right">{s.moles.toFixed(3)}</td>
                          <td className="p-2 text-right text-cyan-400">{s.normalized.toFixed(3)}</td>
                          <td className="p-2 text-right text-amber-400 font-bold">{s.wholeSubscript}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <BlockMath
                  math={
                    compRes.molecularFormula
                      ? String.raw`\text{EF} = \boxed{\ce{${compRes.empiricalFormula}}} \; (M_E=${compRes.empiricalMass}) \implies k=\frac{${molMass}}{${compRes.empiricalMass}}=${compRes.molecularMultiplierK} \implies \text{MF} = \boxed{\ce{${compRes.molecularFormula}}}`
                      : String.raw`\text{Empirical Formula} = \boxed{\ce{${compRes.empiricalFormula}}} \; (M_E=${compRes.empiricalMass}\,\mathrm{g\,mol^{-1}})`
                  }
                  className="my-1 py-2"
                />
              </>
            )}
          </div>
        </div>
      )}

      {solverMode === 'combustion' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-2">
            <div><span className="opacity-70 block">Sample Mass (g)</span><input type="number" step={0.1} value={sampleMassG} onChange={(e) => setSampleMassG(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
            <div><span className="opacity-70 block">CO₂ Produced (g)</span><input type="number" step={0.1} value={co2MassG} onChange={(e) => setCo2MassG(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
            <div><span className="opacity-70 block">H₂O Produced (g)</span><input type="number" step={0.1} value={h2oMassG} onChange={(e) => setH2oMassG(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
            <label className="flex items-center gap-2 cursor-pointer pt-1"><input type="checkbox" checked={hasO} onChange={(e) => setHasO(e.target.checked)} /> Compound contains C, H, and O (O by mass difference)</label>
            <div><span className="opacity-70 block">Optional Molecular Molar Mass (0 to skip)</span><input type="number" value={combMolM} onChange={(e) => setCombMolM(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-2">
            {!combRes.valid ? (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300">{combRes.error}</div>
            ) : (
              <div className={`p-3 space-y-2 font-mono ${st.inset}`}>
                <div>C Mass: {combRes.massC.toFixed(3)} g ({combRes.pctC.toFixed(1)}%) · H Mass: {combRes.massH.toFixed(3)} g ({combRes.pctH.toFixed(1)}%) · O Mass: {combRes.massO.toFixed(3)} g</div>
                <BlockMath
                  math={
                    combRes.molecularFormula
                      ? String.raw`\text{EF} = \boxed{\ce{${combRes.empiricalFormula}}}, \quad \text{MF} = \boxed{\ce{${combRes.molecularFormula}}}`
                      : String.raw`\text{EF} = \boxed{\ce{${combRes.empiricalFormula}}}`
                  }
                  className="my-1 py-2"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {solverMode === 'hydrate' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <div><span className="opacity-70 block">Anhydrous Salt Formula</span><input type="text" value={saltFormula} onChange={(e) => setSaltFormula(e.target.value)} className={`w-full ${st.input}`} /></div>
            <div><span className="opacity-70 block">Hydrated Salt Mass (g)</span><input type="number" step={0.1} value={hydratedG} onChange={(e) => setHydratedG(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
            <div><span className="opacity-70 block">Dry Anhydrous Residue Mass (g)</span><input type="number" step={0.1} value={anhydrousG} onChange={(e) => setAnhydrousG(Number(e.target.value))} className={`w-full ${st.input}`} /></div>
          </div>
          <div>
            {!hydRes.valid ? (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300">{hydRes.error}</div>
            ) : (
              <div className={`p-3 space-y-2 font-mono ${st.inset}`}>
                <div>Water lost: {hydRes.waterLostG.toFixed(2)} g ({hydRes.percentWater.toFixed(2)}%)</div>
                <div>Mole ratio n(H₂O) : n(salt) = {hydRes.exactRatioX.toFixed(2)} ≈ {hydRes.nearestIntX}</div>
                <BlockMath math={String.raw`\boxed{\text{${hydRes.hydratedFormula}}}`} className="my-1 py-1.5" />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
