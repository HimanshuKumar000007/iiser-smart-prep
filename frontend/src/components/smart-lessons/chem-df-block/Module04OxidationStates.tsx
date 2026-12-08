import React, { useMemo, useState } from 'react';
import { Layers } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { ReactionVisualizer } from './ReactionVisualizer';
import {
  FIRST_SERIES_PHYSICAL_DATA,
  REDOX_TEMPLATES,
  getTransitionIonConfiguration,
} from './dAndFBlockEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

interface OxLadderItem {
  ox: number;
  species: string;
  formalD: string;
  colour: string;
  stability: string;
}

const OX_LADDERS: Record<'Cr' | 'Mn' | 'Fe' | 'Cu', OxLadderItem[]> = {
  Cr: [
    { ox: 2, species: 'Cr²⁺ (aq)', formalD: 'd⁴', colour: 'Sky blue', stability: 'Strong reducing agent (readily oxidizes to Cr³⁺; E° = −0.41 V).' },
    { ox: 3, species: '[Cr(H₂O)₆]³⁺', formalD: 'd³', colour: 'Violet / Green', stability: 'Kinetically inert, strongly stabilized half-filled t₂g³ in water.' },
    { ox: 6, species: 'CrO₄²⁻ / Cr₂O₇²⁻', formalD: 'd⁰', colour: 'Yellow / Orange', stability: 'Stabilized by covalent oxygen π bonding; powerful acidic oxidant.' },
  ],
  Mn: [
    { ox: 2, species: '[Mn(H₂O)₆]²⁺', formalD: 'd⁵', colour: 'Very pale pink', stability: 'Most stable aqueous Mn ion (half-filled 3d⁵, high hydration + IE balance).' },
    { ox: 3, species: 'Mn³⁺ (aq)', formalD: 'd⁴', colour: 'Red-violet (unstable)', stability: 'Strong oxidant; disproportionates to Mn²⁺ + MnO₂ in water.' },
    { ox: 4, species: 'MnO₂(s)', formalD: 'd³', colour: 'Dark brown solid', stability: 'Very stable insoluble oxide; formed in neutral/alkaline MnO₄⁻ reductions.' },
    { ox: 6, species: 'MnO₄²⁻', formalD: 'd¹', colour: 'Dark green', stability: 'Stable only in strongly alkaline solution; disproportionates in acid.' },
    { ox: 7, species: 'MnO₄⁻', formalD: 'd⁰', colour: 'Deep purple', stability: 'Highest Mn oxidation state; stabilized by four π-donating O²⁻ ligands.' },
  ],
  Fe: [
    { ox: 2, species: '[Fe(H₂O)₆]²⁺', formalD: 'd⁶', colour: 'Pale green', stability: 'Mildly oxidized by air/O₂ to Fe³⁺ in neutral/alkaline water.' },
    { ox: 3, species: 'Fe³⁺ / [Fe(H₂O)₅OH]²⁺', formalD: 'd⁵', colour: 'Yellow-brown (aq)', stability: 'Favored in oxidizing water by extra exchange + higher hydration enthalpy.' },
  ],
  Cu: [
    { ox: 1, species: 'Cu⁺(aq) / CuCl(s)', formalD: 'd¹⁰', colour: 'Colourless / White', stability: 'Disproportionates in water (2Cu⁺ → Cu²⁺ + Cu) unless stabilized as insoluble CuCl/CuI or complex [Cu(CN)₂]⁻.' },
    { ox: 2, species: '[Cu(H₂O)₆]²⁺', formalD: 'd⁹', colour: 'Blue', stability: 'Overcomes high IE₂(Cu) in water thanks to intense exothermic Δ_hydH of compact Cu²⁺.' },
  ],
};

export const Module04OxidationStates: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [metal, setMetal] = useState<'Cr' | 'Mn' | 'Fe' | 'Cu'>('Mn');
  const [selectedOx, setSelectedOx] = useState<number>(7);

  const ladder = OX_LADDERS[metal];
  const activeItem = ladder.find((x) => x.ox === selectedOx) ?? ladder[ladder.length - 1];
  const ionCfg = useMemo(
    () => getTransitionIonConfiguration(metal, activeItem.ox),
    [metal, activeItem.ox]
  );
  const cuDisprop = useMemo(
    () => REDOX_TEMPLATES.find((r) => r.id === 'cu1_disproportionation')!,
    []
  );

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Unlike <InlineMath math={String.raw`s`} />- and <InlineMath math={String.raw`p`} />-block
          metals whose oxidation states jump by two or remain fixed (e.g. Na⁺, Mg²⁺, Al³⁺),
          transition elements exhibit <strong>variable oxidation states</strong> differing by unity (such
          as <InlineMath math={String.raw`\text{V}^{2+}, \text{V}^{3+}, \text{V}^{4+}, \text{V}^{5+}`} />).
          Because the <InlineMath math={String.raw`ns`} /> and{' '}
          <InlineMath math={String.raw`(n-1)d`} /> subshells sit close in energy, electrons from
          both participate successively in ionic or covalent bonding—peaks reach{' '}
          <strong><InlineMath math={String.raw`+7`} /></strong> at Manganese (<InlineMath math={String.raw`3d^5 4s^2`} />),
          and even <strong><InlineMath math={String.raw`+8`} /></strong> in heavy{' '}
          <InlineMath math={String.raw`4d/5d`} /> oxides <InlineMath math={String.raw`\text{RuO}_4`} />{' '}
          and <InlineMath math={String.raw`\text{OsO}_4`} />!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">How Ligands Stabilize Opposite Extremes</div>
            <p className="text-white/85">
              • <strong>High oxidation states (+5, +6, +7):</strong> stabilized by small, highly
              electronegative <strong>oxygen and fluorine</strong> (<InlineMath math={String.raw`\text{MnO}_4^-, \text{Cr}_2\text{O}_7^{2-}, \text{VF}_5`} />).
              Oxygen forms stronger multiple (<InlineMath math={String.raw`p\pi\text{–}d\pi`} />)
              bonds than fluorine, allowing <InlineMath math={String.raw`\text{Mn}_2\text{O}_7`} /> (+7)
              while the highest manganese fluoride is <InlineMath math={String.raw`\text{MnF}_4`} /> (+4)!<br />
              • <strong>Zero / Low oxidation states (0, −1):</strong> stabilized by{' '}
              <InlineMath math={String.raw`\pi`} />-acceptor ligands like <InlineMath math={String.raw`\text{CO}`} />{' '}
              in <InlineMath math={String.raw`\text{Ni(CO)}_4`} /> and <InlineMath math={String.raw`\text{Fe(CO)}_5`} />.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">Thermodynamics of Electrode Potential E°</div>
            <p className="text-white/85">
              Reducing <InlineMath math={String.raw`\text{M}^{2+}(aq) + 2e^- \to \text{M}(s)`} /> depends
              on three coupled terms: atomization enthalpy (<InlineMath math={String.raw`\Delta_a H`} />),
              sum of ionization enthalpies (<InlineMath math={String.raw`\text{IE}_1 + \text{IE}_2`} />),
              and aqueous hydration enthalpy (<InlineMath math={String.raw`\Delta_{\text{hyd}}H`} />).
              Copper is the <strong>only <InlineMath math={String.raw`3d`} /> metal with a positive <InlineMath math={String.raw`E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0.34\text{ V}`} /></strong>{' '}
              because hydration energy cannot offset its huge <InlineMath math={String.raw`\Delta_a H + \text{IE}_1 + \text{IE}_2`} /> cost—explaining why Cu does not liberate <InlineMath math={String.raw`\text{H}_2`} /> from dilute acid!
            </p>
          </div>
        </div>

        <BlockMath
          math={String.raw`\Delta G^\circ = -nFE^\circ \quad\text{with}\quad \text{Oxidation state stability} = f(\Delta_a H,\ \text{IE}_i,\ \Delta_{\text{hyd}}H / \Delta_{\text{latt}}H)`}
        />
      </section>

      {/* Interactive Lab 04 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              Interactive Laboratory 04
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Oxidation State &amp; Stability Studio (Cr, Mn, Fe, Cu)
            </h3>
          </div>
          <div className="flex gap-1.5">
            {(['Cr', 'Mn', 'Fe', 'Cu'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMetal(m);
                  setSelectedOx(OX_LADDERS[m][0].ox);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                  metal === m
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#060916] rounded-2xl border border-white/10 p-4">
          <div className="lg:col-span-5 space-y-2">
            <div className="text-xs font-mono text-white/55 mb-1">
              Click any established {metal} oxidation state:
            </div>
            {ladder.map((item) => (
              <button
                key={item.ox}
                type="button"
                onClick={() => setSelectedOx(item.ox)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition-all ${
                  activeItem.ox === item.ox
                    ? 'bg-cyan-500/20 border-cyan-400 text-white font-bold'
                    : 'bg-white/[0.03] border-white/10 text-white/75 hover:bg-white/[0.06]'
                }`}
              >
                <span className="font-mono">
                  +{item.ox} · {item.species}
                </span>
                <span className="font-mono text-amber-300">{item.formalD}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-base font-bold text-white font-mono">
                {metal}(+{activeItem.ox}) → {activeItem.species}
              </div>
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-400/30 text-amber-200 font-mono">
                Formal config: {ionCfg.valid ? ionCfg.configuration : activeItem.formalD}
              </span>
            </div>
            <div className="text-cyan-300 font-medium">
              Representative Appearance: {activeItem.colour}
            </div>
            <p className="text-sm text-white/85 leading-relaxed">{activeItem.stability}</p>
            <div className="text-[11px] text-white/50 border-t border-white/10 pt-2">
              Remember: formal oxidation state (+7 in MnO₄⁻) is a bookkeeping electron count, not a
              literal +7 ionic charge! Bonds inside MnO₄⁻ are strongly polar covalent.
            </div>
          </div>
        </div>

        {/* Standard Reduction Potential Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-xs text-left">
            <thead className="bg-white/[0.04] text-slate-400 font-mono">
              <tr>
                <th className="py-2 px-2.5">Redox Couple (M²⁺/M)</th>
                {FIRST_SERIES_PHYSICAL_DATA.slice(1).map((d) => (
                  <th key={d.symbol} className="py-2 px-2">{d.symbol}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="font-mono">
                <td className="py-2 px-2.5 text-slate-400">E° (V vs SHE)</td>
                {FIRST_SERIES_PHYSICAL_DATA.slice(1).map((d) => (
                  <td
                    key={d.symbol}
                    className={`py-2 px-2 font-bold ${
                      d.e0M2ToMV !== null && d.e0M2ToMV > 0 ? 'text-amber-300' : 'text-cyan-300'
                    }`}
                  >
                    {d.e0M2ToMV !== null ? (d.e0M2ToMV > 0 ? `+${d.e0M2ToMV.toFixed(2)}` : d.e0M2ToMV.toFixed(2)) : '—'}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <ReactionVisualizer reaction={cuDisprop} />
      </section>

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Variable oxidation states arise from comparable ns and (n−1)d energies; chemical stability in water depends on the full thermodynamic balance of atomization, ionization, and hydration enthalpies (making E°(Cu²⁺/Cu) = +0.34 V and driving Cu⁺ disproportionation), rather than isolated ionization energies alone."
      />
    </article>
  );
};
