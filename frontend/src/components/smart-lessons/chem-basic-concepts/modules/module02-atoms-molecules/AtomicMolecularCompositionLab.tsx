import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { SpeciesClusterSVG } from '../../ChemParticleSVG';
import { ELEMENTS_DATA, parseChemicalFormula } from '../../chemEngine';

const SPECIES_PRESETS = [
  { formula: 'H2', label: 'H₂ (Diatomic element)' },
  { formula: 'O2', label: 'O₂ (Diatomic element)' },
  { formula: 'O3', label: 'O₃ (Triatomic ozone)' },
  { formula: 'N2', label: 'N₂ (Diatomic nitrogen)' },
  { formula: 'H2O', label: 'H₂O (Molecular compound)' },
  { formula: 'CO2', label: 'CO₂ (Carbon dioxide)' },
  { formula: 'NH3', label: 'NH₃ (Ammonia)' },
  { formula: 'CH4', label: 'CH₄ (Methane)' },
  { formula: 'P4', label: 'P₄ (Polyatomic phosphorus)' },
  { formula: 'S8', label: 'S₈ (Octatomic sulfur)' },
  { formula: 'NaCl', label: 'NaCl (Ionic formula unit)' },
  { formula: 'Ca(OH)2', label: 'Ca(OH)₂ (Calcium hydroxide)' },
];

export const AtomicMolecularCompositionLab: React.FC = () => {
  const [formula, setFormula] = useState('Ca(OH)2');
  const [coeff, setCoeff] = useState(2);
  const [showLabels, setShowLabels] = useState(true);

  const parsed = useMemo(() => parseChemicalFormula(formula), [formula]);
  const isIonic = formula === 'NaCl' || formula === 'Ca(OH)2';
  const distinctElements = Object.keys(parsed.counts).length;

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 02
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Atomic and Molecular Composition Explorer
          </h3>
          <p className="text-xs text-slate-400">
            Compare molecular atomicity vs. ionic formula units and see how leading coefficients multiply every constituent atom count.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFormula('Ca(OH)2');
            setCoeff(2);
            setShowLabels(true);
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
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Select Chemical Species
            </label>
            <select
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
              className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white"
            >
              {SPECIES_PRESETS.map((s) => (
                <option key={s.formula} value={s.formula}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Stoichiometric Coefficient (Entities Shown)</span>
              <span className="font-mono text-amber-300">{coeff} × {formula}</span>
            </div>
            <input type="range" min={1} max={4} step={1} value={coeff} onChange={(e) => setCoeff(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
            <input type="checkbox" checked={showLabels} onChange={(e) => setShowLabels(e.target.checked)} className="accent-cyan-400" />
            Show elemental symbol labels inside schematic diagram
          </label>

          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 text-xs space-y-1 text-slate-300">
            <div><strong className="text-cyan-300">Category:</strong> {distinctElements === 1 ? 'Molecule of an Element' : isIonic ? 'Ionic Compound (Formula Unit)' : 'Molecular Compound'}</div>
            <div><strong className="text-amber-300">Total atoms per entity:</strong> {parsed.totalAtoms} {isIonic ? '(ions/atoms per formula unit; lattice is extended)' : '(atomicity)'}</div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {(['H2', 'O2', 'O3', 'N2', 'H2O', 'CO2', 'NH3', 'CH4', 'NaCl'].includes(formula)) ? (
            <SpeciesClusterSVG speciesId={formula} count={coeff} showLabels={showLabels} />
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#050814] p-4 text-center space-y-1">
              <div className="text-xs font-mono text-slate-400 uppercase">Schematic Polyatomic / Ionic Composition</div>
              <div className="text-2xl font-extrabold font-mono text-cyan-300">{coeff > 1 ? coeff : ''}{formula}</div>
              <div className="text-xs text-slate-300">Contains {parsed.totalAtoms} atoms per entity × {coeff} = <strong>{parsed.totalAtoms * coeff} atoms total</strong>.</div>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
            {Object.entries(parsed.counts).map(([sym, cnt]) => (
              <div key={sym} className="rounded-xl bg-[#070B18] border border-white/10 p-3">
                <div className="text-[10px] text-slate-400 uppercase">{ELEMENTS_DATA[sym]?.name ?? sym} ({sym})</div>
                <div className="text-base font-bold text-white mt-0.5">
                  {cnt} / entity <span className="text-amber-300">({cnt * coeff} total)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
