import React, { useMemo, useState } from 'react';
import { Zap, ShieldAlert } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { ModuleFooter } from './ModuleFooter';
import {
  BORN_HABER_PRESETS,
  computeBornHaberLattice,
  coulombLatticeScale,
} from './bondingEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module03IonicBonding: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [presetId, setPresetId] = useState<string>('NaCl');
  const [subH, setSubH] = useState<number>(108);
  const [bondH, setBondH] = useState<number>(121);
  const [ieH, setIeH] = useState<number>(496);
  const [egH, setEgH] = useState<number>(-349);
  const [formH, setFormH] = useState<number>(-411);

  // Interactive Coulomb vs Fajans sliders
  const [qCat, setQCat] = useState<number>(1);
  const [qAn, setQAn] = useState<number>(1);
  const [r0Pm, setR0Pm] = useState<number>(282);

  const selectPreset = (id: string) => {
    const p = BORN_HABER_PRESETS.find((x) => x.id === id) ?? BORN_HABER_PRESETS[0];
    setPresetId(p.id);
    setSubH(p.sublimationKjMol);
    setBondH(p.bondHalfDissKjMol);
    setIeH(p.ionizationKjMol);
    setEgH(p.electronGainKjMol);
    setFormH(p.formationKjMol);
  };

  const presetMeta = BORN_HABER_PRESETS.find((x) => x.id === presetId);
  const bh = useMemo(
    () =>
      computeBornHaberLattice({
        sublimationKjMol: subH,
        bondHalfDissKjMol: bondH,
        ionizationKjMol: ieH,
        electronGainKjMol: egH,
        formationKjMol: formH,
      }),
    [subH, bondH, ieH, egH, formH]
  );

  const coulombScale = useMemo(() => coulombLatticeScale(qCat, qAn, r0Pm), [qCat, qAn, r0Pm]);

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Ionic bonding is often misremembered as “Na gives an electron to Cl because Cl wants it.”
          Check the gas-phase numbers! Ionizing <InlineMath math={String.raw`\text{Na}(g)`} /> costs{' '}
          <InlineMath math={String.raw`+496\text{ kJ mol}^{-1}`} />, while Cl’s electron affinity
          only pays back <InlineMath math={String.raw`-349\text{ kJ mol}^{-1}`} />—a net energy{' '}
          <em>deficit</em> of <InlineMath math={String.raw`+147\text{ kJ mol}^{-1}`} />. What makes
          solid ionic crystals extraordinarily stable is the huge exothermic{' '}
          <strong>lattice enthalpy</strong> when billions of gaseous cations and anions pack into a
          3D crystal lattice.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="rounded-xl border border-white/10 bg-[#080E22] p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1">
              1. Low Cation IE
            </div>
            <p className="text-xs text-white/75">
              Lower ionization enthalpy (<InlineMath math={String.raw`\text{M}(g)\to\text{M}^+(g)+e^-`} />)
              reduces the uphill cost of cation formation.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#080E22] p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1">
              2. Favorable Anion ΔegH
            </div>
            <p className="text-xs text-white/75">
              Halogens release substantial energy on gaining 1e⁻; note second electron gain (e.g.{' '}
              <InlineMath math={String.raw`\text{O}^-\to\text{O}^{2-}`} />) is strongly endothermic!
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#080E22] p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1">
              3. High Lattice Enthalpy
            </div>
            <p className="text-xs text-white/75">
              Higher ionic charges (<InlineMath math={String.raw`|z_+ z_-|`} />) and smaller radii
              (<InlineMath math={String.raw`r_+ + r_-`} />) deepen lattice stability.
            </p>
          </div>
        </div>

        <BlockMath
          math={String.raw`\Delta_f H^\circ = \Delta_{\text{sub}}H + \tfrac{1}{2}\Delta_{\text{bond}}H + \text{IE} + \Delta_{\text{eg}}H + \Delta_{\text{latt,form}}H`}
        />
      </section>

      {/* Interactive Lab 3 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              Interactive Laboratory 03
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Ionic Bond & Born–Haber Lattice Energy Studio
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {BORN_HABER_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => selectPreset(p.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                  presetId === p.id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {p.id}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#060916] rounded-2xl border border-white/10 p-4">
          {/* Sliders */}
          <div className="lg:col-span-6 space-y-3 text-xs">
            {[
              { label: 'ΔsubH (Atomization of metal)', val: subH, set: setSubH, min: 40, max: 300 },
              { label: '½ ΔbondH (Dissociation of nonmetal)', val: bondH, set: setBondH, min: 50, max: 350 },
              { label: 'IE (Cation ionization total)', val: ieH, set: setIeH, min: 300, max: 2400 },
              { label: 'ΔegH (Anion electron gain total)', val: egH, set: setEgH, min: -420, max: 750 },
              { label: 'ΔfH° (Standard enthalpy of formation)', val: formH, set: setFormH, min: -750, max: -150 },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-white/75">{item.label}</span>
                  <span className="font-mono font-bold text-cyan-300">
                    {item.val > 0 ? `+${item.val}` : item.val} kJ/mol
                  </span>
                </div>
                <input
                  type="range"
                  min={item.min}
                  max={item.max}
                  value={item.val}
                  onChange={(e) => item.set(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            ))}
          </div>

          {/* Born-Haber Output Readout */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">
                  Gas-Ion Prep Sum
                </div>
                <div className="text-xl font-bold font-mono text-amber-300 mt-1">
                  {bh.endothermicPrepSumKjMol > 0 ? `+${bh.endothermicPrepSumKjMol}` : bh.endothermicPrepSumKjMol}{' '}
                  <span className="text-xs font-normal text-white/50">kJ/mol</span>
                </div>
              </div>
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-3.5">
                <div className="text-[11px] uppercase tracking-wider text-emerald-300">
                  Lattice Formation ΔH
                </div>
                <div className="text-xl font-bold font-mono text-emerald-200 mt-1">
                  {bh.latticeFormationKjMol} <span className="text-xs font-normal text-emerald-200/70">kJ/mol</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-white/60">Lattice Dissociation Enthalpy (Crystal → Gas Ions):</span>
                <span className="font-mono font-bold text-cyan-300">+{bh.latticeDissociationKjMol} kJ/mol</span>
              </div>
              {presetMeta && (
                <p className="text-white/70 pt-1 border-t border-white/10">{presetMeta.note}</p>
              )}
            </div>

            {/* Electrostatic Scaling Check */}
            <div className="rounded-xl bg-indigo-500/10 border border-indigo-400/25 p-3.5 space-y-2 text-xs">
              <div className="font-bold text-indigo-200">
                Coulomb Scaling Calculator: <InlineMath math={String.raw`U \propto \frac{|z_+ z_-|}{r_0}`} />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <label className="space-y-1">
                  <span className="text-white/60">Cation z+ = {qCat}</span>
                  <input
                    type="range"
                    min={1}
                    max={3}
                    value={qCat}
                    onChange={(e) => setQCat(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-white/60">Anion |z-| = {qAn}</span>
                  <input
                    type="range"
                    min={1}
                    max={3}
                    value={qAn}
                    onChange={(e) => setQAn(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-white/60">r₀ = {r0Pm} pm</span>
                  <input
                    type="range"
                    min={180}
                    max={380}
                    value={r0Pm}
                    onChange={(e) => setR0Pm(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </label>
              </div>
              <div className="font-mono text-amber-200">
                Relative Electrostatic Magnitude ≈ {coulombScale.toFixed(0)} kJ/mol scale (vs NaCl = 787)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fajans' Rules */}
      <section className="space-y-4">
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            Fajans’ Rules: Covalent Character Inside Ionic Compounds
          </div>
          <p className="text-sm">
            No bond is 100% ionic. When a small, highly charged cation approaches a large,
            electron-rich anion, it distorts (<strong>polarizes</strong>) the anion’s electron cloud
            back into the internuclear region—introducing partial covalent character and lowering the
            melting point! Covalent character increases when:
          </p>
          <ul className="list-disc list-inside text-sm space-y-1 text-white/85">
            <li>
              <strong>Smaller cation / larger cation charge</strong> (higher charge density{' '}
              <InlineMath math={String.raw`q/r`} />): <InlineMath math={String.raw`\text{LiCl} > \text{NaCl} > \text{KCl}`} />,{' '}
              <InlineMath math={String.raw`\text{AlCl}_3 > \text{MgCl}_2 > \text{NaCl}`} />.
            </li>
            <li>
              <strong>Larger, softer anion / higher anion charge</strong>: <InlineMath math={String.raw`\text{LiI} > \text{LiBr} > \text{LiCl} > \text{LiF}`} />.
            </li>
            <li>
              <strong>Pseudo-noble-gas cation configuration</strong> (<InlineMath math={String.raw`ns^2np^6nd^{10}`} />):
              poor shielding by <InlineMath math={String.raw`d^{10}`} /> makes{' '}
              <InlineMath math={String.raw`\text{Cu}^+`} /> and <InlineMath math={String.raw`\text{Ag}^+`} />{' '}
              polarize anions more strongly than <InlineMath math={String.raw`\text{Na}^+`} /> or{' '}
              <InlineMath math={String.raw`\text{K}^+`} /> of similar size (<InlineMath math={String.raw`\text{AgCl}`} /> is insoluble while <InlineMath math={String.raw`\text{NaCl}`} /> dissolves cleanly).
            </li>
          </ul>
        </div>

        <SolvedExampleCard
          title="Worked Example 02 — Born–Haber Lattice Enthalpy of NaCl(s)"
          principle="Hess's Law thermochemical cycle"
          problem={String.raw`Given $\Delta_{\text{sub}}H(\text{Na})=+108$, $\tfrac{1}{2}\Delta_{\text{bond}}H(\text{Cl}_2)=+121$, $\text{IE}_1(\text{Na})=+496$, $\Delta_{\text{eg}}H_1(\text{Cl})=-349$, and $\Delta_f H^\circ(\text{NaCl})=-411\text{ kJ mol}^{-1}$, calculate the lattice enthalpy of $\text{NaCl}$.`}
          steps={[
            {
              label: 'Step 1 · Thermochemical Cycle',
              content: String.raw`By Hess's Law: $\Delta_f H^\circ = \Delta_{\text{sub}}H + \tfrac{1}{2}\Delta_{\text{bond}}H + \text{IE}_1 + \Delta_{\text{eg}}H_1 + \Delta_{\text{latt,form}}H$.`,
            },
            {
              label: 'Step 2 · Gas-Ion Prep Sum',
              content: String.raw`Sum all preparation steps: $(+108) + (+121) + (+496) + (-349) = +376\text{ kJ mol}^{-1}$.`,
            },
            {
              label: 'Step 3 · Lattice Formation & Dissociation',
              content: String.raw`$\Delta_{\text{latt,form}}H = -411 - 376 = -787\text{ kJ mol}^{-1} \implies U_{\text{diss}} = +787\text{ kJ mol}^{-1}$.`,
            },
          ]}
          answer={String.raw`Lattice formation $\Delta_{\text{latt,form}}H = -787\text{ kJ mol}^{-1}$ (lattice dissociation $+787\text{ kJ mol}^{-1}$).`}
        />
      </section>

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Ionic solids exist because intense 3D lattice stabilization (-ΔlattH) overwhelms endothermic cation ionization; real ionic salts lie on an ionic–covalent continuum governed by Fajans' polarization rules."
      />
    </article>
  );
};
