import React, { useMemo, useState } from 'react';
import { Ruler } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { BOND_PARAMETER_TABLE, morsePotentialKjMol } from './bondingEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

const MORSE_PRESETS = [
  { id: 'H2', label: 'H–H (1σ)', r0: 74, de: 436, alpha: 0.0195 },
  { id: 'CC1', label: 'C–C (Single)', r0: 154, de: 348, alpha: 0.0185 },
  { id: 'CC2', label: 'C=C (Double)', r0: 134, de: 614, alpha: 0.0205 },
  { id: 'CC3', label: 'C≡C (Triple)', r0: 120, de: 839, alpha: 0.022 },
  { id: 'N2', label: 'N≡N (Triple)', r0: 110, de: 945, alpha: 0.023 },
];

export const Module04BondParameters: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [morseId, setMorseId] = useState<string>('CC1');
  const [probePm, setProbePm] = useState<number>(154);

  const preset = useMemo(
    () => MORSE_PRESETS.find((m) => m.id === morseId) ?? MORSE_PRESETS[1],
    [morseId]
  );

  const probeEnergy = useMemo(
    () => morsePotentialKjMol(probePm, preset.r0, preset.de, preset.alpha),
    [probePm, preset]
  );

  const svgPath = useMemo(() => {
    const pts: string[] = [];
    for (let r = 45; r <= 340; r += 3) {
      const v = Math.min(450, morsePotentialKjMol(r, preset.r0, preset.de, preset.alpha));
      const x = 35 + ((r - 45) / (340 - 45)) * 410;
      const y = 95 - (v / 1000) * 145;
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [preset]);

  const probeX = 35 + ((probePm - 45) / (340 - 45)) * 410;
  const clampedProbeV = Math.min(450, probeEnergy);
  const probeY = 95 - (clampedProbeV / 1000) * 145;

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Every covalent bond is characterized quantitatively by four coupled physical observables:
          <strong> bond length</strong> (<InlineMath math={String.raw`r_0`} />),{' '}
          <strong>bond enthalpy</strong> (<InlineMath math={String.raw`\Delta_{\text{bond}}H`} />),{' '}
          <strong>bond angle</strong> (<InlineMath math={String.raw`\theta`} />), and{' '}
          <strong>bond order</strong> (<InlineMath math={String.raw`\text{BO}`} />). The equilibrium
          internuclear distance <InlineMath math={String.raw`r_0`} /> occurs cleanly at the minimum
          of the potential-energy curve where attractive electron–nucleus forces balance repulsive
          electron–electron and nucleus–nucleus repulsion.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-white/10 bg-[#080E22] p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Bond Order vs Length & Strength
            </div>
            <p>
              For a given pair of atoms, increasing bond order pulls the nuclei closer and deepens
              the potential well: <InlineMath math={String.raw`r(\text{C}\equiv\text{C}) < r(\text{C}=\text{C}) < r(\text{C–C})`} />{' '}
              (<InlineMath math={String.raw`120 < 134 < 154\text{ pm}`} />) while enthalpy rises
              (<InlineMath math={String.raw`839 > 614 > 348\text{ kJ mol}^{-1}`} />).
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#080E22] p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Isoelectronic Bond Order Rule
            </div>
            <p>
              Isoelectronic diatomic species share the same bond order! For instance,{' '}
              <InlineMath math={String.raw`\text{N}_2,\ \text{CO},\ \text{NO}^+,\ \text{CN}^-`} />{' '}
              all carry 14 total electrons and share <InlineMath math={String.raw`\text{BO} = 3`} />.
              Likewise <InlineMath math={String.raw`\text{F}_2`} /> and{' '}
              <InlineMath math={String.raw`\text{O}_2^{2-}`} /> (18 total e⁻) share{' '}
              <InlineMath math={String.raw`\text{BO} = 1`} />.
            </p>
          </div>
        </div>

        <BlockMath math={String.raw`V(r) = D_e\left(1 - e^{-\alpha(r - r_0)}\right)^2 - D_e`} />
      </section>

      {/* Interactive Lab 4 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Ruler className="w-3.5 h-3.5" />
              Interactive Laboratory 04
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Morse Potential-Energy Well & Bond Parameter Explorer
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MORSE_PRESETS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMorseId(m.id);
                  setProbePm(m.r0);
                }}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                  morseId === m.id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#060916] rounded-2xl border border-white/10 p-4 space-y-4">
          <svg viewBox="0 0 470 250" className="w-full max-w-2xl mx-auto">
            {/* Axes */}
            <line x1="35" y1="95" x2="450" y2="95" stroke="#475569" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="35" y1="20" x2="35" y2="235" stroke="#64748b" strokeWidth="1.2" />
            <text x="452" y="99" fill="#94a3b8" fontSize="10" fontFamily="monospace">V=0</text>
            <text x="10" y="28" fill="#94a3b8" fontSize="10" fontFamily="monospace">+V</text>
            <text x="8" y="232" fill="#94a3b8" fontSize="10" fontFamily="monospace">-V</text>

            {/* Morse Curve */}
            <path d={svgPath} fill="none" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />

            {/* Equilibrium vertical marker */}
            <line
              x1={35 + ((preset.r0 - 45) / (340 - 45)) * 410}
              y1={95}
              x2={35 + ((preset.r0 - 45) / (340 - 45)) * 410}
              y2={95 + (preset.de / 1000) * 145}
              stroke="#fbbf24"
              strokeDasharray="3 3"
              strokeWidth="1.5"
            />

            {/* Probe dot */}
            <circle cx={probeX} cy={probeY} r="6" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.5" />
            <text x={Math.min(370, probeX + 10)} y={Math.max(28, probeY - 6)} fill="#fda4af" fontSize="10.5" fontFamily="monospace">
              r={probePm} pm, V={probeEnergy.toFixed(0)} kJ/mol
            </text>
          </svg>

          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-white/75">Internuclear Distance Probe (r):</span>
              <span className="font-mono font-bold text-rose-300">
                {probePm} pm ({probePm < preset.r0 - 6 ? 'Repulsive Wall' : probePm > preset.r0 + 25 ? 'Stretched / Dissociating' : 'Near Equilibrium Minimum r₀'})
              </span>
            </div>
            <input
              type="range"
              min={50}
              max={330}
              value={probePm}
              onChange={(e) => setProbePm(Number(e.target.value))}
              className="w-full accent-rose-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Bond Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-xs text-left">
            <thead className="bg-white/[0.04] text-slate-400 font-mono">
              <tr>
                <th className="py-2 px-3">Bond</th>
                <th className="py-2 px-3">Order</th>
                <th className="py-2 px-3">Length (pm)</th>
                <th className="py-2 px-3">Enthalpy (kJ/mol)</th>
                <th className="py-2 px-3">Chemical Significance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {BOND_PARAMETER_TABLE.map((row) => (
                <tr key={row.bond} className="hover:bg-white/[0.02]">
                  <td className="py-1.5 px-3 font-mono font-bold text-white">{row.bond}</td>
                  <td className="py-1.5 px-3 font-mono text-cyan-300">{row.order}</td>
                  <td className="py-1.5 px-3 font-mono">{row.lengthPm}</td>
                  <td className="py-1.5 px-3 font-mono text-amber-300">{row.enthalpyKjMol}</td>
                  <td className="py-1.5 px-3 text-white/70">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 text-sm space-y-1.5">
        <div className="font-bold text-cyan-300">Why Is Mean Bond Enthalpy Used in Polyatomic Molecules?</div>
        <p>
          In water (<InlineMath math={String.raw`\text{H}_2\text{O}`} />), breaking the first O–H
          bond (<InlineMath math={String.raw`\text{H}_2\text{O}\to\text{H}+\text{OH}`} />) costs{' '}
          <InlineMath math={String.raw`502\text{ kJ mol}^{-1}`} />, whereas breaking the second
          O–H bond (<InlineMath math={String.raw`\text{OH}\to\text{H}+\text{O}`} />) costs{' '}
          <InlineMath math={String.raw`427\text{ kJ mol}^{-1}`} /> because the electronic environment
          changes. Thermochemical tables report their average,{' '}
          <InlineMath math={String.raw`464.5\text{ kJ mol}^{-1}`} />, as the mean O–H bond enthalpy.
        </p>
      </section>

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Bond lengths mark potential-energy minima while bond dissociation enthalpies measure well depth; higher bond order shortens and strengthens bonds between the same atoms, though lone-pair repulsions weaken compact single bonds like F–F, O–O, and N–N."
      />
    </article>
  );
};
