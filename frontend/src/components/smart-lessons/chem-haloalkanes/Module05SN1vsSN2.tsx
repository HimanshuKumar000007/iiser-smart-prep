import React, { useState } from 'react';
import { GitCompare, AlertTriangle } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import { evaluateSubstitutionMechanism } from './chemHaloalkanesEngine';
import { BlockMath, InlineMath } from './MathView';

export const Module05SN1vsSN2: React.FC = () => {
  const [substrate, setSubstrate] = useState<'methyl' | 'primary' | 'secondary' | 'tertiary' | 'allylic_benzylic' | 'aryl_vinyl'>('secondary');
  const [nuStrength, setNuStrength] = useState<'strong_anionic' | 'weak_neutral'>('strong_anionic');
  const [solvent, setSolvent] = useState<'polar_aprotic' | 'polar_protic'>('polar_aprotic');
  const [ambidentRxn, setAmbidentRxn] = useState<'KCN' | 'AgCN' | 'KNO2' | 'AgNO2'>('AgCN');

  const outcome = evaluateSubstitutionMechanism({
    substrate,
    nucleophileStrength: nuStrength,
    solvent,
  });

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          5.1 Bimolecular (<InlineMath math={String.raw`\text{S}_\text{N}2`} />) vs Unimolecular (<InlineMath math={String.raw`\text{S}_\text{N}1`} />) Kinetics &amp; Ambident Nucleophiles
        </h3>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs border-collapse bg-[#050916]">
            <thead className="bg-[#0B1124] text-amber-300 font-mono uppercase">
              <tr>
                <th className="p-2.5">Property</th>
                <th className="p-2.5">SN2 Mechanism</th>
                <th className="p-2.5">SN1 Mechanism</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              <tr>
                <td className="p-2.5 font-semibold text-white">Rate Law &amp; Steps</td>
                <td className="p-2.5 font-mono">Rate = k[RX][Nu] (1 concerted step)</td>
                <td className="p-2.5 font-mono">Rate = k[RX] (2 steps, carbocation RDS)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Alkyl Reactivity Order</td>
                <td className="p-2.5 text-cyan-300 font-mono">CH₃X &gt; 1° &gt; 2° &gt; 3° (sterics!)</td>
                <td className="p-2.5 text-emerald-300 font-mono">3° &gt; 2° &gt; 1° &gt; CH₃X (R⁺ stability!)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Stereochemistry</td>
                <td className="p-2.5">100% Walden Inversion</td>
                <td className="p-2.5">Racemisation (planar sp² cation)</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Ideal Solvent</td>
                <td className="p-2.5">Polar aprotic (acetone, DMSO, DMF)</td>
                <td className="p-2.5">Polar protic (H₂O, ROH, HCOOH)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Lab 05 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 05
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <GitCompare className="w-5 h-5 text-amber-400" />
            SN1 vs SN2 Mechanism &amp; Ambident Nucleophile Predictor
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-amber-300 font-mono uppercase block">Substrate Class</span>
            <select
              value={substrate}
              onChange={(e) => setSubstrate(e.target.value as typeof substrate)}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1.5 text-white"
            >
              <option value="methyl">Methyl (CH₃X)</option>
              <option value="primary">Primary (1° RX)</option>
              <option value="secondary">Secondary (2° RX)</option>
              <option value="tertiary">Tertiary (3° RX)</option>
              <option value="allylic_benzylic">Allylic / Benzylic Halide</option>
              <option value="aryl_vinyl">Aryl / Vinylic Halide</option>
            </select>
          </label>

          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-cyan-300 font-mono uppercase block">Nucleophile Strength</span>
            <select
              value={nuStrength}
              onChange={(e) => setNuStrength(e.target.value as typeof nuStrength)}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1.5 text-white"
            >
              <option value="strong_anionic">Strong Anion (OH⁻, CN⁻, RO⁻)</option>
              <option value="weak_neutral">Weak / Neutral (H₂O, EtOH)</option>
            </select>
          </label>

          <label className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <span className="text-emerald-300 font-mono uppercase block">Solvent Medium</span>
            <select
              value={solvent}
              onChange={(e) => setSolvent(e.target.value as typeof solvent)}
              className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1.5 text-white"
            >
              <option value="polar_aprotic">Polar Aprotic (Acetone / DMSO)</option>
              <option value="polar_protic">Polar Protic (Water / Alcohol)</option>
            </select>
          </label>
        </div>

        <div className="rounded-xl bg-[#040711] border border-amber-500/25 p-4 space-y-1.5 text-xs">
          <div className="text-base font-bold text-amber-300">{outcome.dominantMechanism}</div>
          <div className="font-mono text-cyan-300">Stereochemical Outcome: {outcome.stereochemistry}</div>
          <p className="text-slate-300 pt-0.5">{outcome.rationale}</p>
        </div>

        {/* Ambident Nucleophile Switcher */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-cyan-300 font-bold">
            Ambident Nucleophile Regioselectivity (K⁺ Ionic vs Ag⁺ Covalent Reagents)
          </div>
          <div className="flex flex-wrap gap-2">
            {(['KCN', 'AgCN', 'KNO2', 'AgNO2'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setAmbidentRxn(r)}
                className={`px-3 py-1.5 rounded-lg font-mono font-bold border cursor-pointer ${
                  ambidentRxn === r ? 'bg-cyan-500 text-black border-cyan-400' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                R–X + {r}
              </button>
            ))}
          </div>
          <div className="rounded-lg bg-[#040711] p-3 border border-white/10">
            {ambidentRxn === 'KCN' && (
              <BlockMath math={String.raw`\text{R–X} + \text{K}^+\text{CN}^- \text{ (ionic)} \longrightarrow \text{R–C}\equiv\text{N}\ \text{(Alkyl cyanide via C-attack, stronger C–C bond)}`} />
            )}
            {ambidentRxn === 'AgCN' && (
              <BlockMath math={String.raw`\text{R–X} + \text{Ag–C}\equiv\text{N} \text{ (covalent)} \longrightarrow \text{R–N}\equiv\text{C}\ \text{(Alkyl isocyanide via N lone pair!)}`} />
            )}
            {ambidentRxn === 'KNO2' && (
              <BlockMath math={String.raw`\text{R–X} + \text{K}^+\text{O–N=O}^- \text{ (ionic)} \longrightarrow \text{R–O–N=O}\ \text{(Alkyl nitrite via O^- attack)}`} />
            )}
            {ambidentRxn === 'AgNO2' && (
              <BlockMath math={String.raw`\text{R–X} + \text{Ag–O–N=O} \text{ (covalent)} \longrightarrow \text{R–NO}_2\ \text{(Nitroalkane via N lone pair!)}`} />
            )}
          </div>
        </div>
      </section>

      {/* Worked Example #2 (2 of 3 in Chapter 15) */}
      <SolvedExampleCard
        title="Worked Example 2: Predicting Relative SN1 and SN2 Rates Across Substrates"
        principle="Carbocation Stability vs Steric Hindrance"
        problem="Which reacts faster: (a) CH₃CH₂Br or (CH₃)₃CBr in SN2? (b) 3-Bromoprop-1-ene or 1-bromopropane in SN1? (c) C₆H₅CH₂Cl or CH₃Cl in SN1?"
        steps={[
          {
            label: '(a) Steric Access for Backside Attack (SN2)',
            content: String.raw`\text{CH}_3\text{CH}_2\text{Br} (1^\circ) \gg (\text{CH}_3)_3\text{CBr} (3^\circ) \text{ because three methyls shield the } \sigma^* \text{ lobe.}`,
          },
          {
            label: '(b) Allylic Resonance Stabilisation (SN1)',
            content: String.raw`\text{CH}_2=\text{CH–CH}_2^+ \text{ spreads positive charge over two terminal carbons} \implies \text{3-bromoprop-1-ene reacts far faster.}`,
          },
          {
            label: '(c) Benzylic Conjugation (SN1)',
            content: String.raw`\text{C}_6\text{H}_5\text{CH}_2^+ \text{ is resonance-stabilised vs unstable primary } \text{CH}_3^+ \implies \text{C}_6\text{H}_5\text{CH}_2\text{Cl is far faster.}`,
          },
        ]}
        answer="(a) CH₃CH₂Br; (b) 3-bromoprop-1-ene; (c) C₆H₅CH₂Cl"
        insight="Both allylic and benzylic halides appear 1° at first glance, yet behave faster than 2° or even 3° alkyl halides in SN1!"
      />
    </div>
  );
};
