import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, AlertTriangle, ArrowRight } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { convertMoleQuantity } from '../../chemEngine';

const SUBSTANCES = [
  { formula: 'H2O', label: 'Water (H₂O)' },
  { formula: 'CO2', label: 'Carbon Dioxide (CO₂)' },
  { formula: 'O2', label: 'Oxygen Gas (O₂)' },
  { formula: 'NaCl', label: 'Sodium Chloride (NaCl)' },
  { formula: 'CH4', label: 'Methane (CH₄)' },
];

export const MoleConversionStudioLab: React.FC = () => {
  const [formula, setFormula] = useState('H2O');
  const [knownType, setKnownType] = useState<'massG' | 'moles' | 'particles' | 'gasVolumeL'>('massG');
  const [knownValue, setKnownValue] = useState<number>(18);
  const [gasTempK, setGasTempK] = useState<number>(273.15);
  const [gasPressure, setGasPressure] = useState<number>(1);
  const [pressureUnit, setPressureUnit] = useState<'atm' | 'bar'>('atm');

  const res = useMemo(
    () =>
      convertMoleQuantity({
        formula,
        knownType,
        knownValue,
        gasTempK,
        gasPressure,
        pressureUnit,
      }),
    [formula, knownType, knownValue, gasTempK, gasPressure, pressureUnit]
  );

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 07
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Mass–Mole–Particle Conversion Studio
          </h3>
          <p className="text-xs text-slate-400">
            Bidirectional conversions using classroom molar masses, exact Avogadro constant N_A, and explicit ideal-gas conditions.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormula('H2O');
            setKnownType('massG');
            setKnownValue(18);
            setGasTempK(273.15);
            setGasPressure(1);
            setPressureUnit('atm');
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
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Chemical Substance</label>
            <select value={formula} onChange={(e) => setFormula(e.target.value)} className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white">
              {SUBSTANCES.map((s) => <option key={s.formula} value={s.formula}>{s.label}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-xs">
            {[
              { id: 'massG', label: 'Known: Mass (g)' },
              { id: 'moles', label: 'Known: Moles (mol)' },
              { id: 'particles', label: 'Known: Particles' },
              { id: 'gasVolumeL', label: 'Known: Gas Vol (L)' },
            ].map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => {
                  setKnownType(k.id as 'massG' | 'moles' | 'particles' | 'gasVolumeL');
                  if (k.id === 'massG') setKnownValue(18);
                  else if (k.id === 'moles') setKnownValue(1);
                  else if (k.id === 'particles') setKnownValue(6.022e23);
                  else setKnownValue(22.414);
                }}
                className={`py-2 px-2 rounded-xl font-bold border cursor-pointer ${knownType === k.id ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}
              >
                {k.label}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">Input Value ({knownType === 'massG' ? 'g' : knownType === 'moles' ? 'mol' : knownType === 'particles' ? 'entities' : 'L'})</label>
            <input
              type="number"
              value={knownValue}
              onChange={(e) => setKnownValue(Number(e.target.value))}
              className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-sm font-mono text-amber-300"
            />
          </div>

          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 space-y-2 text-xs">
            <div className="text-[10px] font-mono uppercase text-cyan-300">Ideal Gas Conditions (For Gas Volume)</div>
            <div className="grid grid-cols-3 gap-2 font-mono">
              <div>
                <span className="text-[10px] text-slate-400">T (K)</span>
                <input type="number" value={gasTempK} onChange={(e) => setGasTempK(Number(e.target.value))} className="w-full mt-0.5 rounded bg-[#050814] border border-white/15 px-2 py-1 text-white" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400">P</span>
                <input type="number" value={gasPressure} onChange={(e) => setGasPressure(Number(e.target.value))} className="w-full mt-0.5 rounded bg-[#050814] border border-white/15 px-2 py-1 text-white" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400">Unit</span>
                <select value={pressureUnit} onChange={(e) => setPressureUnit(e.target.value as 'atm' | 'bar')} className="w-full mt-0.5 rounded bg-[#050814] border border-white/15 px-1 py-1 text-white">
                  <option value="atm">atm</option>
                  <option value="bar">bar</option>
                </select>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setKnownType('moles');
              setKnownValue(1);
            }}
            className="w-full py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-xs font-bold text-cyan-200 cursor-pointer"
          >
            Show exactly 1 mole
          </button>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {!res.valid ? (
            <div className="flex items-start gap-2 rounded-xl bg-rose-500/15 border border-rose-400/30 p-4 text-xs text-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{res.error}</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-center text-xs">
                <div className="rounded-xl bg-[#070B18] border border-cyan-500/25 p-3">
                  <div className="text-[10px] font-mono text-cyan-300 uppercase">Macroscopic Mass</div>
                  <div className="text-lg font-extrabold text-white font-mono">{res.massG.toFixed(3)} g</div>
                  <div className="text-[10px] text-slate-400 font-mono">M = {res.molarMass} g/mol</div>
                </div>
                <div className="rounded-xl bg-[#070B18] border border-amber-500/35 p-3 relative">
                  <div className="text-[10px] font-mono text-amber-300 uppercase flex items-center gap-1">
                    Amount (mol) <ArrowRight className="w-3 h-3" />
                  </div>
                  <div className="text-lg font-extrabold text-amber-300 font-mono">{res.moles.toFixed(4)} mol</div>
                  <div className="text-[10px] text-slate-400 font-mono">Bridge via n = m/M</div>
                </div>
                <div className="rounded-xl bg-[#070B18] border border-emerald-500/25 p-3">
                  <div className="text-[10px] font-mono text-emerald-300 uppercase">Entities (N)</div>
                  <div className="text-base font-extrabold text-emerald-300 font-mono">{res.particles.toExponential(3)}</div>
                  <div className="text-[10px] text-slate-400 font-mono">Atoms: {res.totalAtoms.toExponential(2)}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
                  <span className="text-slate-400">Constituent Atom Moles:</span>{' '}
                  <strong className="text-white">{res.molesAtoms.toFixed(3)} mol</strong>
                </div>
                <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
                  <span className="text-slate-400">Ideal Gas Vol (Vₘ={res.molarVolumeL?.toFixed(3)} L):</span>{' '}
                  <strong className="text-cyan-300">{res.gasVolumeL?.toFixed(3)} L</strong>
                </div>
              </div>

              <BlockMath math={String.raw`n = \frac{${res.massG.toFixed(3)}\,\mathrm{g}}{${res.molarMass}\,\mathrm{g\,mol^{-1}}} = ${res.moles.toFixed(4)}\,\mathrm{mol} = \frac{${res.particles.toExponential(3)}}{6.0221\times 10^{23}}`} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};
