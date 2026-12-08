import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { MatterStateParticleSVG } from '../../ChemParticleSVG';

const CLASS_EXAMPLES = [
  {
    id: 'element',
    label: 'Elemental Substance (Oxygen O₂ / Iron Fe)',
    category: 'Pure Substance · Element',
    macro: 'Pure oxygen gas or pure solid iron bar; cannot be chemically broken into simpler elements.',
    micro: 'Only one kind of atom (all atoms share atomic number Z: Z=8 for O, Z=26 for Fe).',
    formula: 'O₂(g), Fe(s)',
  },
  {
    id: 'mol_comp',
    label: 'Molecular Compound (Water H₂O)',
    category: 'Pure Substance · Molecular Compound',
    macro: 'Clear liquid with fixed boiling point (373.15 K at 1 atm) and fixed 1:8 H-to-O mass ratio.',
    micro: 'Identical discrete H₂O molecules, each with 2 H atoms covalently bonded to 1 O atom.',
    formula: 'H₂O(l)',
  },
  {
    id: 'ionic_comp',
    label: 'Ionic Compound (Sodium Chloride NaCl)',
    category: 'Pure Substance · Ionic Lattice',
    macro: 'White crystalline solid; melts at high temperature (1074 K); fixed 1:1 Na⁺:Cl⁻ ratio.',
    micro: 'Extended 3D crystal lattice of alternating Na⁺ and Cl⁻ ions — no isolated NaCl molecules.',
    formula: 'NaCl(s) (formula unit)',
  },
  {
    id: 'homog_mix',
    label: 'Homogeneous Mixture (Saltwater / Clean Air)',
    category: 'Mixture · Homogeneous (Single Phase)',
    macro: 'Looks uniform throughout; variable composition (e.g., 5% or 15% NaCl in H₂O).',
    micro: 'Hydrated Na⁺, Cl⁻ ions dispersed uniformly among H₂O molecules; components keep their chemical identities.',
    formula: 'NaCl(aq) + H₂O(l)',
  },
  {
    id: 'heterog_mix',
    label: 'Heterogeneous Mixture (Oil + Water / Sand + Water)',
    category: 'Mixture · Heterogeneous (Multiple Phases)',
    macro: 'Visible boundary/layers or settled particles; non-uniform composition across regions.',
    micro: 'Distinct clustered domains/phases; easily separated via filtration or decanting.',
    formula: 'Two or more distinct phases',
  },
];

export const MatterClassificationLab: React.FC = () => {
  const [mode, setMode] = useState<'state' | 'classify'>('state');
  const [stateKind, setStateKind] = useState<'solid' | 'liquid' | 'gas'>('liquid');
  const [showMotion, setShowMotion] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [classId, setClassId] = useState('homog_mix');

  const classMeta = CLASS_EXAMPLES.find((c) => c.id === classId) ?? CLASS_EXAMPLES[0];

  const stateFacts =
    stateKind === 'solid'
      ? { shape: 'Generally fixed', volume: 'Nearly fixed', compress: 'Usually very low', note: 'Note: amorphous solids lack long-range crystalline order.' }
      : stateKind === 'liquid'
      ? { shape: 'Takes container shape', volume: 'Nearly fixed', compress: 'Usually low', note: 'Particles remain closely spaced while sliding past one another.' }
      : { shape: 'Fills container completely', volume: 'Variable', compress: 'Relatively high', note: 'Individual molecule size does NOT expand when heated into gas — only spacing grows.' };

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 01
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Matter Classification and Particle State Explorer
          </h3>
          <p className="text-xs text-slate-400">
            Inspect physical states at constant particle size, or link macroscopic samples to microscopic composition and symbols.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('state');
            setStateKind('liquid');
            setShowMotion(true);
            setShowLabels(true);
            setClassId('homog_mix');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <button type="button" onClick={() => setMode('state')} className={`px-3.5 py-2 rounded-xl font-bold border cursor-pointer ${mode === 'state' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
          Particle State Mode (Solid / Liquid / Gas)
        </button>
        <button type="button" onClick={() => setMode('classify')} className={`px-3.5 py-2 rounded-xl font-bold border cursor-pointer ${mode === 'classify' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
          Matter Classification Mode
        </button>
      </div>

      {mode === 'state' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex gap-2 text-xs">
              {(['solid', 'liquid', 'gas'] as const).map((s) => (
                <button key={s} type="button" onClick={() => setStateKind(s)} className={`flex-1 py-2 rounded-xl font-bold capitalize border cursor-pointer ${stateKind === s ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>
                  {s}
                </button>
              ))}
            </div>
            <div className="space-y-1.5 text-xs text-slate-200 rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={showMotion} onChange={(e) => setShowMotion(e.target.checked)} className="accent-cyan-400" /> Show qualitative motion indicators</label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={showLabels} onChange={(e) => setShowLabels(e.target.checked)} className="accent-amber-400" /> Show particle labels</label>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3.5 text-xs space-y-1.5 text-slate-300">
              <div><strong className="text-white">Shape:</strong> {stateFacts.shape}</div>
              <div><strong className="text-white">Volume:</strong> {stateFacts.volume}</div>
              <div><strong className="text-white">Compressibility:</strong> {stateFacts.compress}</div>
              <div className="text-amber-200/90 pt-1">{stateFacts.note}</div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <MatterStateParticleSVG stateKind={stateKind} showMotion={showMotion} showLabels={showLabels} />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-2">
            {CLASS_EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => setClassId(ex.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs cursor-pointer ${ex.id === classId ? 'bg-cyan-500/20 border-cyan-400 text-white font-semibold' : 'bg-[#070B18] border-white/10 text-slate-300 hover:bg-white/5'}`}
              >
                {ex.label}
              </button>
            ))}
          </div>
          <div className="lg:col-span-7 rounded-2xl bg-[#070B18] border border-white/10 p-4 space-y-3 text-xs sm:text-sm">
            <span className="inline-block px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 font-mono text-[11px] font-bold">
              {classMeta.category}
            </span>
            <div className="space-y-2 text-[#CAD4E5]">
              <div><strong className="text-cyan-300">Macroscopic level:</strong> {classMeta.macro}</div>
              <div><strong className="text-emerald-300">Microscopic level:</strong> {classMeta.micro}</div>
              <div><strong className="text-amber-300">Symbolic representation:</strong> <span className="font-mono text-white">{classMeta.formula}</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
