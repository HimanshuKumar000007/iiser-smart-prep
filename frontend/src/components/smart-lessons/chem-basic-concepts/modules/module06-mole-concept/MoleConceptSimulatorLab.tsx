import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { SpeciesClusterSVG } from '../../ChemParticleSVG';
import { AVOGADRO_CONSTANT, convertMoleQuantity } from '../../chemEngine';

const SPECIES = [
  { id: 'H2O', label: 'H₂O (Water Molecules)' },
  { id: 'O2', label: 'O₂ (Oxygen Molecules)' },
  { id: 'CaCl2', label: 'Ca(OH)₂ / Ionic Unit (Ca²⁺ + 2OH⁻)' },
  { id: 'CO2', label: 'CO₂ (Carbon Dioxide)' },
  { id: 'N2', label: 'N₂ (Nitrogen Gas)' },
];

export const MoleConceptSimulatorLab: React.FC = () => {
  const [species, setSpecies] = useState('H2O');
  const [moles, setMoles] = useState(1.0);

  const formula = species === 'CaCl2' ? 'Ca(OH)2' : species;
  const res = useMemo(
    () => convertMoleQuantity({ formula, knownType: 'moles', knownValue: Math.max(0, moles) }),
    [formula, moles]
  );

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 06
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Mole Concept and Avogadro Scale Simulator
          </h3>
          <p className="text-xs text-slate-400">
            Specify entity identity and moles n to compute exact N_A entities, constituent atom moles, and total atom counts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSpecies('H2O');
            setMoles(1.0);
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
              Specified Entity Type
            </label>
            <select value={species} onChange={(e) => setSpecies(e.target.value)} className="w-full rounded-xl bg-[#070B18] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white">
              {SPECIES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Amount of Substance n (mol)</span>
              <span className="font-mono text-amber-300">{moles.toFixed(2)} mol</span>
            </div>
            <input type="range" min={0} max={3} step={0.25} value={moles} onChange={(e) => setMoles(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>

          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 text-xs space-y-1 font-mono text-slate-300">
            <div className="text-[10px] text-cyan-300 uppercase font-bold">Constituent Element Moles</div>
            {Object.entries(res.atomMolesByElement).map(([el, amt]) => (
              <div key={el}>{el} atoms: <strong className="text-white">{amt.toFixed(2)} mol</strong> ({(amt * AVOGADRO_CONSTANT).toExponential(3)} atoms)</div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {(['H2O', 'O2', 'CO2', 'N2'].includes(formula)) && (
            <SpeciesClusterSVG speciesId={formula} count={Math.max(1, Math.min(4, Math.ceil(moles)))} />
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl bg-[#070B18] border border-amber-500/25 p-3">
              <div className="text-[10px] font-mono text-amber-300 uppercase">Entities (N = n·N_A)</div>
              <div className="text-base font-extrabold text-white font-mono">{res.particles.toExponential(3)}</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-cyan-500/25 p-3">
              <div className="text-[10px] font-mono text-cyan-300 uppercase">Atom Moles Total</div>
              <div className="text-base font-extrabold text-cyan-300 font-mono">{res.molesAtoms.toFixed(2)} mol</div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-emerald-500/25 p-3">
              <div className="text-[10px] font-mono text-emerald-300 uppercase">Total Atoms</div>
              <div className="text-base font-extrabold text-emerald-300 font-mono">{res.totalAtoms.toExponential(3)}</div>
            </div>
          </div>
          <BlockMath math={String.raw`N = (${moles.toFixed(2)}\,\mathrm{mol})\bigl(6.02214076 \times 10^{23}\,\mathrm{mol^{-1}}\bigr) = \boxed{${res.particles.toExponential(3)}}`} />
          <p className="text-[11px] text-slate-400">
            Note: Schematic particles above represent entity structure; physical 1 mol samples contain 10²³-scale entities.
          </p>
        </div>
      </div>
    </div>
  );
};
