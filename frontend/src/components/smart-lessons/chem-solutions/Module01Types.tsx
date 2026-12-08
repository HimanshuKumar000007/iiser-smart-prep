import React, { useState } from 'react';
import { Sliders, Atom, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

interface CuratedSolution {
  id: string;
  label: string;
  soluteState: string;
  solventState: string;
  interaction: string;
  particles: string;
  explanation: string;
}

const SOLUTIONS_GALLERY: CuratedSolution[] = [
  {
    id: 'glucose_water',
    label: 'Glucose + Water',
    soluteState: 'Solid',
    solventState: 'Liquid',
    interaction: 'Hydrogen bonding (–OH···H₂O)',
    particles: 'Molecular (1 molecule → 1 hydrated particle, i ≈ 1)',
    explanation: 'Non-electrolyte molecular solid dissolves via extensive H-bonding without ionic dissociation.',
  },
  {
    id: 'nacl_water',
    label: 'NaCl + Water',
    soluteState: 'Solid',
    solventState: 'Liquid',
    interaction: 'Ion–dipole hydration (Na⁺···δ⁻O, Cl⁻···δ⁺H)',
    particles: 'Ionic (1 NaCl unit → 2 hydrated ions, i_ideal = 2)',
    explanation: 'Exothermic ion–dipole hydration compensates crystal lattice enthalpy, doubling dissolved particle count.',
  },
  {
    id: 'etoh_water',
    label: 'Ethanol + Water',
    soluteState: 'Liquid',
    solventState: 'Liquid',
    interaction: 'Hydrogen bonding (partially disrupted)',
    particles: 'Completely miscible liquid–liquid mixture',
    explanation: 'Intermolecular H-bonding promotes complete miscibility yet introduces positive Raoult deviation.',
  },
  {
    id: 'o2_water',
    label: 'O₂ + Water',
    soluteState: 'Gas',
    solventState: 'Liquid',
    interaction: 'Weak dipole–induced dipole',
    particles: 'Sparingly soluble dissolved O₂(aq)',
    explanation: 'Nonpolar O₂ exhibits small aqueous solubility governed by Henry’s law, sustaining aquatic life.',
  },
  {
    id: 'h2_pd',
    label: 'H₂ in Palladium',
    soluteState: 'Gas',
    solventState: 'Solid',
    interaction: 'Interstitial metal–H absorption',
    particles: 'Gas-in-solid interstitial solution',
    explanation: 'Demonstrates that solvents can be solids rather than liquid water.',
  },
  {
    id: 'brass',
    label: 'Cu–Zn Brass',
    soluteState: 'Solid',
    solventState: 'Solid',
    interaction: 'Substitutional metallic bonding',
    particles: 'Single-phase solid–solid substitutional solution',
    explanation: 'Substitutional alloy when Cu and Zn occupy a uniform single crystalline phase.',
  },
];

const NINE_TYPES = [
  ['Gas', 'Gas', 'O₂ in N₂ (air)'],
  ['Liquid', 'Gas', 'Chloroform vapour in N₂'],
  ['Solid', 'Gas', 'Camphor vapour in N₂'],
  ['Gas', 'Liquid', 'O₂ dissolved in water'],
  ['Liquid', 'Liquid', 'Ethanol dissolved in water'],
  ['Solid', 'Liquid', 'Glucose or NaCl in water'],
  ['Gas', 'Solid', 'H₂ in palladium'],
  ['Liquid', 'Solid', 'Hg amalgam with Na'],
  ['Solid', 'Solid', 'Single-phase Cu–Zn alloy'],
];

export const Module01Types: React.FC = () => {
  const [solId, setSolId] = useState<string>('nacl_water');
  const cur = SOLUTIONS_GALLERY.find((s) => s.id === solId) ?? SOLUTIONS_GALLERY[0];

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Atom className="w-4 h-4" />
          1.1 Binary Solutions, Standard Notation &amp; All Nine Physical Categories
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          A <strong className="text-white">true solution</strong> is a single-phase, macroscopically homogeneous
          mixture of two or more substances whose properties remain uniform throughout. Throughout this chapter,
          component <strong className="text-cyan-300">1</strong> denotes the{' '}
          <strong className="text-white">solvent</strong> (masses <InlineMath math="w_1" />, molar mass{' '}
          <InlineMath math="M_1" />, moles <InlineMath math="n_1" />, liquid/vapour mole fractions{' '}
          <InlineMath math="x_1, y_1" />) and component <strong className="text-amber-300">2</strong> denotes the{' '}
          <strong className="text-white">solute</strong> (<InlineMath math="w_2, M_2, n_2, x_2, y_2" />).
        </p>
        <BlockMath math={String.raw`\Delta H_{\text{sol}} = \Delta H_{\text{solute sep}} + \Delta H_{\text{solvent sep}} + \Delta H_{\text{interaction}}, \qquad \Delta G_{\text{sol}} = \Delta H_{\text{sol}} - T\Delta S_{\text{sol}}`} />

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase text-[10.5px]">
                <th className="py-1.5 pr-3">Solute</th>
                <th className="py-1.5 pr-3">Solvent</th>
                <th className="py-1.5">Representative Homogeneous Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-200">
              {NINE_TYPES.map(([a, b, ex], i) => (
                <tr key={i}>
                  <td className="py-1.5 pr-3 text-amber-300 font-semibold">{a}</td>
                  <td className="py-1.5 pr-3 text-cyan-300 font-semibold">{b}</td>
                  <td className="py-1.5">{ex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Lab 01: Molecular Solution Explorer */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 01 · Molecular Solution Explorer
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Compare Solvation Mechanisms, Phase States &amp; Effective Particle Splitting
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SOLUTIONS_GALLERY.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSolId(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                solId === s.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase">Classification</div>
            <div className="text-white font-bold mt-1">{cur.soluteState} in {cur.solventState}</div>
          </div>
          <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/25">
            <div className="text-[10px] text-cyan-300 uppercase">Dominant Force</div>
            <div className="text-white font-bold mt-1">{cur.interaction}</div>
          </div>
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25">
            <div className="text-[10px] text-amber-300 uppercase">Particle Nature</div>
            <div className="text-white font-bold mt-1">{cur.particles}</div>
          </div>
        </div>
        <p className="text-xs text-slate-300">{cur.explanation}</p>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Homogeneous Gas Solutions Have No Droplets or Dust:</strong>{' '}
          Fog or smoke are heterogeneous aerosols/colloids, NOT gaseous solutions—only molecular vapours like{' '}
          <InlineMath math="\text{CHCl}_3(g)" /> or <InlineMath math="\text{camphor}(g)" /> dispersed in{' '}
          <InlineMath math="\text{N}_2(g)" /> form true single-phase gaseous solutions!
        </p>
      </div>
    </div>
  );
};
